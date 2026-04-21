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
  toSyncRepository(repo, installationId, userId) {
    return {
      repositoryId: repo.node_id ? String(repo.node_id) : String(repo.id || ''),
      installationId: String(installationId),
      githubRepoId: String(repo.id || ''),
      fullName: repo.full_name,
      defaultBranch: repo.default_branch || 'main',
      userId: userId ? String(userId) : ''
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

  async syncRepositories({ installationId, repositories, deliveryId, userId }) {
    const normalizedRepositories = (repositories || [])
      .map((repo) => this.toSyncRepository(repo, installationId, userId))
      .filter((repo) => repo.fullName && repo.githubRepoId);

    if (normalizedRepositories.length === 0) {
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
      repositories: normalizedRepositories
    });

    const encoded = PlatformSyncRequest.encode(payload).finish();

    await mqService.publishTask(config.queues.platformSync, encoded, {
      contentType: 'application/x-protobuf',
      headers: {
        'x-idempotency-key': idempotencyKey,
        'x-internal-service': 'audoc-github-service'
      }
    });

    Logger.success(`Published ${normalizedRepositories.length} repositories to platform sync queue`);
    return { success: true };
  }
}

const platformSyncService = new PlatformSyncService();
export default platformSyncService;
export { PlatformSyncService };
