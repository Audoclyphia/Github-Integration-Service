import crypto from 'crypto';
import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';
import mqService from './mqService.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const protobuf = require('../generated/documentation_service.pb.cjs');

const { documentation } = protobuf;
const { PlatformSyncRequest } = documentation;

class PlatformSyncService {
  toSyncRepository(repo, installationId, validation = null) {
    const languagePercentages = {};
    if (validation && validation.detectedLanguages) {
      for (const dl of validation.detectedLanguages) {
        if (dl && dl.language) {
          languagePercentages[dl.language] = Number(dl.percentage) || 0;
        }
      }
    }

    return {
      repositoryId: repo.node_id ? String(repo.node_id) : String(repo.id || ''),
      installationId: String(installationId),
      githubRepoId: String(repo.id || ''),
      fullName: repo.full_name,
      defaultBranch: repo.default_branch || 'main',
      languagePercentages,
    };
  }

  buildIdempotencyKey({ installationId, repositories, deliveryId }) {
    if (deliveryId) {
      return `github-delivery:${deliveryId}`;
    }

    const reposHashInput = repositories
      .map((repo) => repo.fullName || String(repo.github_repo_id || repo.repository_id || ''))
      .sort()
      .join('|');

    const digest = crypto.createHash('sha256').update(reposHashInput).digest('hex').slice(0, 24);
    return `installation:${installationId}:${digest}`;
  }

  async syncRepositories({ installationId, repositories, deliveryId, userId, validationByRepoId, removedRepositoryIds = [] }) {
    const validationMap =
      validationByRepoId instanceof Map
        ? validationByRepoId
        : validationByRepoId && typeof validationByRepoId === 'object'
          ? new Map(Object.entries(validationByRepoId))
          : null;

    const normalizedRepositories = (repositories || [])
      .map((repo) => {
        const vid = repo.id != null ? String(repo.id) : '';
        const validation = validationMap?.get(vid) || null;
        return this.toSyncRepository(repo, installationId, validation);
      })
      .filter((repo) => repo.fullName && repo.githubRepoId);

    if (normalizedRepositories.length === 0 && removedRepositoryIds.length === 0) {
      Logger.warning('No valid repositories to sync; skipping platform sync call');
      return { success: true, skipped: true };
    }

    const idempotencyKey = this.buildIdempotencyKey({
      installationId,
      repositories: normalizedRepositories,
      deliveryId
    });

    const payload = PlatformSyncRequest.create({
      installationId: String(installationId),
      deliveryId: deliveryId || '',
      userId: userId ? String(userId) : '',
      repositories: normalizedRepositories,
      removedRepositoryIds: removedRepositoryIds
    });

    Logger.info(`[PlatformSync] Sending payload for installation ${installationId} with ${normalizedRepositories.length} added and ${removedRepositoryIds.length} removed repos.`);

    const encoded = PlatformSyncRequest.encode(payload).finish();

    await mqService.publishTaskWithRetry(config.queues.platformSync, encoded, {
      contentType: 'application/x-protobuf',
      headers: {
        'x-idempotency-key': idempotencyKey,
        'x-internal-service': 'audoc-github-service'
      }
    });

    Logger.success(`Published ${normalizedRepositories.length} added and ${removedRepositoryIds.length} removed repositories to platform sync queue`);
    return { success: true };
  }

  /**
   * Notify the platform backend that a GitHub App installation was fully deleted.
   * The backend will delete all repositories and the installation record from the DB.
   *
   * @param {{ installationId: string|number, deliveryId?: string, userId?: string|number }} params
   */
  async deleteInstallation({ installationId, deliveryId, userId }) {
    const idempotencyKey = deliveryId
      ? `github-delivery:${deliveryId}`
      : `installation-deleted:${installationId}:${Date.now()}`;

    const payload = PlatformSyncRequest.create({
      installationId: String(installationId),
      deliveryId: deliveryId || '',
      userId: userId ? String(userId) : '',
      repositories: [],
      removedRepositoryIds: [],
      installationDeleted: true,
    });

    Logger.info(`[PlatformSync] Sending installation_deleted for installation ${installationId}.`);

    const encoded = PlatformSyncRequest.encode(payload).finish();

    await mqService.publishTaskWithRetry(config.queues.platformSync, encoded, {
      contentType: 'application/x-protobuf',
      headers: {
        'x-idempotency-key': idempotencyKey,
        'x-internal-service': 'audoc-github-service',
        'x-event-action': 'installation.deleted',
      }
    });

    Logger.success(`Published installation_deleted event for installation ${installationId}`);
    return { success: true };
  }
}

const platformSyncService = new PlatformSyncService();
export default platformSyncService;
export { PlatformSyncService };
