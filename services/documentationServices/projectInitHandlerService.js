/**
 * ProjectInitHandlerService - Consumes and executes ProjectInitTask messages.
 *
 * Single Responsibility: Process project-level repo assignments and trigger per-repo initialization.
 */

import { createRequire } from 'module';
import Logger from '../../utils/logger.js';
import { config } from '../../utils/config.js';
import githubService from '../githubService.js';
import mqService from '../mqService.js';
import documentationService from './documentationService.js';

const require = createRequire(import.meta.url);
const protobuf = require('../../generated/documentation_service.pb.cjs');

const { TaskWrapper, ProjectInitTask } = protobuf.documentation;

const MAX_PROJECT_INIT_RETRIES = 3;
const RETRY_DELAYS_MS = [2000, 10000, 30000];
const PROJECT_INIT_CONCURRENCY = 4;
const NON_RETRYABLE_STATUS_CODES = new Set([400, 401, 403, 404, 422]);

function createTimestamp(date) {
  const ms = date.getTime();
  return {
    seconds: Math.floor(ms / 1000),
    nanos: (ms % 1000) * 1000000
  };
}

function createNonRetryableError(message) {
  const error = new Error(message);
  error.retryable = false;
  return error;
}

class ProjectInitHandlerService {
  constructor(dependencies = {}) {
    this.githubService = dependencies.githubService || githubService;
    this.documentationService = dependencies.documentationService || documentationService;
    this.mqService = dependencies.mqService || mqService;
  }

  setGithubService(service) {
    this.githubService = service;
  }

  setDocumentationService(service) {
    this.documentationService = service;
  }

  setMqService(service) {
    this.mqService = service;
  }

  /**
   * Handles a serialized TaskWrapper carrying project_init_task.
   * @param {Uint8Array} serializedTask
   * @param {number} retryCount
   * @returns {Promise<boolean>}
   */
  async handleProjectInitTask(serializedTask, retryCount = 0) {
    try {
      const wrapper = TaskWrapper.decode(serializedTask);
      const task = wrapper.projectInitTask;

      if (!task) {
        throw new Error('Invalid integration payload: missing project_init_task in TaskWrapper');
      }

      const projectId = task.projectId;
      const repos = task.repos || [];

      if (!projectId) {
        throw new Error('Invalid ProjectInitTask: projectId is required');
      }

      if (repos.length === 0) {
        Logger.warning(`ProjectInitTask for project ${projectId} contains no repositories`);
        return true;
      }

      Logger.processing(
        `Processing ProjectInitTask for project ${projectId} with ${repos.length} repositories`
      );

      const perRepoResults = await this.processRepositories(repos, projectId);
      const failed = perRepoResults.filter((entry) => !entry.success);

      if (failed.length === 0) {
        Logger.success(`Project ${projectId} initialized successfully (${repos.length}/${repos.length})`);
        return true;
      }

      const retryableFailures = failed.filter((entry) => entry.retryable);
      const nonRetryableFailures = failed.filter((entry) => !entry.retryable);

      Logger.warning(
        `Project ${projectId} completed with failures (${repos.length - failed.length}/${repos.length} succeeded)`
      );

      if (nonRetryableFailures.length > 0) {
        await this.publishFailedToDeadLetter(
          task,
          nonRetryableFailures,
          retryCount,
          'non-retryable-project-init-failure',
          'PROJECT_INIT_NON_RETRYABLE'
        );
      }

      if (retryableFailures.length === 0) {
        return true;
      }

      await this.retryFailedRepositories({
        originalTask: task,
        originalWrapper: wrapper,
        failed: retryableFailures,
        retryCount
      });

      // Ack this message after scheduling targeted retries.
      return true;
    } catch (error) {
      Logger.error(`Error handling project init task: ${error.message}`);
      throw error;
    }
  }

  async processRepositories(repos, projectId) {
    const octokitByInstallation = new Map();

    const getOctokit = async (installationId) => {
      if (!octokitByInstallation.has(installationId)) {
        const octokit = await this.githubService.getOctokit(installationId);
        octokitByInstallation.set(installationId, octokit);
      }
      return octokitByInstallation.get(installationId);
    };

    return this.mapWithConcurrency(repos, PROJECT_INIT_CONCURRENCY, async (repoMessage) => {
      try {
        const installationId = repoMessage.installationId;
        const repoFullName = repoMessage.fullName;

        if (!installationId || !repoFullName) {
          throw createNonRetryableError('Missing installationId or fullName in InitRepository');
        }

        const [owner, repoName] = repoFullName.split('/');
        if (!owner || !repoName) {
          throw createNonRetryableError(`Invalid repository fullName: ${repoFullName}`);
        }

        const octokit = await getOctokit(installationId);
        const { data: repo } = await octokit.rest.repos.get({ owner, repo: repoName });

        const initializeResult = await this.documentationService.initializeProject(
          octokit,
          repo,
          installationId,
          projectId
        );

        if (initializeResult === false) {
          Logger.warning(`Skipping repository ${repoFullName}: no analyzable content`);
        }

        return {
          success: true,
          repo: repoMessage
        };
      } catch (error) {
        Logger.error(`Failed project initialization for ${repoMessage.fullName}:`, error);
        return {
          success: false,
          repo: repoMessage,
          error: error.message || String(error),
          retryable: this.isRetryableError(error)
        };
      }
    });
  }

  async retryFailedRepositories({ originalTask, originalWrapper, failed, retryCount }) {
    const nextRetryCount = retryCount + 1;

    if (nextRetryCount > MAX_PROJECT_INIT_RETRIES) {
      await this.publishFailedToDeadLetter(originalTask, failed, retryCount);
      return;
    }

    if (!this.mqService) {
      throw new Error('MQ service not available for project init retry scheduling');
    }

    const failedRepos = failed.map((entry) => entry.repo);
    if (failedRepos.length === 0) {
      return;
    }

    const retryTask = ProjectInitTask.create({
      metadata: originalTask.metadata,
      projectId: originalTask.projectId,
      ownerId: originalTask.ownerId,
      name: originalTask.name,
      repos: failedRepos
    });

    const retryWrapper = TaskWrapper.create({
      projectId: originalWrapper.projectId || originalTask.projectId,
      projectInitTask: retryTask,
      retryCount: nextRetryCount,
      firstAttemptAt: originalWrapper.firstAttemptAt || createTimestamp(new Date())
    });

    const delay = RETRY_DELAYS_MS[Math.min(retryCount, RETRY_DELAYS_MS.length - 1)];

    await this.mqService.publishTask(
      config.queues.integration,
      TaskWrapper.encode(retryWrapper).finish(),
      {
        delay,
        contentType: 'application/x-protobuf',
        headers: {
          'x-retry-count': nextRetryCount,
          'x-is-retry': 'true',
          'project-id': originalTask.projectId,
          'failed-repositories': String(failedRepos.length)
        }
      }
    );

    Logger.warning(
      `Scheduled retry ${nextRetryCount}/${MAX_PROJECT_INIT_RETRIES} for project ${originalTask.projectId} (${failedRepos.length} failed repositories)`
    );
  }

  async publishFailedToDeadLetter(
    task,
    failed,
    retryCount,
    reason = 'max-project-init-retries-exceeded',
    failureType = 'PROJECT_INIT_EXHAUSTED'
  ) {
    if (!this.mqService) {
      throw new Error('MQ service not available for dead-letter publishing');
    }

    const failedRepos = failed.map((entry) => ({
      fullName: entry.repo.fullName,
      installationId: entry.repo.installationId,
      error: entry.error
    }));

    await this.mqService.publishToDeadLetter(
      {
        type: failureType,
        projectId: task.projectId,
        retryCount,
        failedRepositories: failedRepos
      },
      {
        headers: {
          'x-retry-count': retryCount,
          'project-id': task.projectId,
          'dead-letter-reason': reason
        }
      }
    );

    Logger.error(
      `Project ${task.projectId} dead-lettered ${failedRepos.length} repositories (reason: ${reason})`
    );
  }

  isRetryableError(error) {
    if (typeof error?.retryable === 'boolean') {
      return error.retryable;
    }

    const status = Number(error?.status);
    if (!Number.isFinite(status)) {
      return true;
    }
    return !NON_RETRYABLE_STATUS_CODES.has(status);
  }

  async mapWithConcurrency(items, concurrency, worker) {
    const results = new Array(items.length);
    let currentIndex = 0;

    const runWorker = async () => {
      while (currentIndex < items.length) {
        const index = currentIndex;
        currentIndex += 1;
        results[index] = await worker(items[index], index);
      }
    };

    const workers = Array.from(
      { length: Math.min(concurrency, items.length) },
      () => runWorker()
    );

    await Promise.all(workers);
    return results;
  }
}

const projectInitHandlerService = new ProjectInitHandlerService();
export default projectInitHandlerService;
export { ProjectInitHandlerService };
