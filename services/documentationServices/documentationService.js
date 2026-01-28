/**
 * DocumentationService - Main orchestrator for documentation generation
 * 
 * Single Responsibility: Coordinate the documentation workflow
 * - Fetches data from GitHub
 * - Delegates mapping to TaskMapperService
 * - Delegates publishing to TaskPublisherService
 * - Delegates result handling to ResultHandlerService
 */

import githubService from '../githubService.js';
import mqService from '../mqService.js';
import Logger from '../../utils/logger.js';

// Import sub-services
import taskMapperService from './taskMapperService.js';
import taskPublisherService from './taskPublisherService.js';
import resultHandlerService from './resultHandlerService.js';

// ============================================================
// DocumentationService Class
// ============================================================

class DocumentationService {

  constructor(dependencies = {}) {
    // Allow dependency injection for testing
    this.githubService = dependencies.githubService || githubService;
    this.mqService = dependencies.mqService || mqService;
    this.taskMapper = dependencies.taskMapper || taskMapperService;
    this.taskPublisher = dependencies.taskPublisher || taskPublisherService;
    this.resultHandler = dependencies.resultHandler || resultHandlerService;

    // Initialize sub-services with their dependencies
    this.taskPublisher.setMqService(this.mqService);
    this.resultHandler.setGithubService(this.githubService);
    this.resultHandler.setMqService(this.mqService);
  }

  // ----------------------------------------------------------
  // PRODUCER: Initialize Project Documentation
  // ----------------------------------------------------------

  /**
   * Initializes documentation for a newly installed repository
   * @param {Object} octokit - Authenticated Octokit instance
   * @param {Object} repo - Repository data
   * @param {string|number} installationId - GitHub App installation ID
   * @returns {Promise<{ taskId: string, correlationId: string, estimatedTime: string } | false>}
   */
  async initializeProject(octokit, repo, installationId) {
    Logger.processing(`Preparing initialization data for ${repo.full_name}`);

    try {
      // 1. Fetch repository data from GitHub
      const repoData = await this.githubService.getRepositoryData(octokit, repo);

      // 2. Validate repository has content
      if (!repoData.structure || repoData.structure.length === 0) {
        Logger.warning(`Repository ${repo.full_name} is empty or has no analyzable content`);
        return false;
      }

      // 3. Build the protobuf task (delegated to TaskMapper)
      const { task, taskId, correlationId } = this.taskMapper.buildInitializeTask({
        repo,
        repoData,
        installationId
      });

      // 4. Wrap the task
      const wrapper = this.taskMapper.wrapTask(task, 'initialize');

      // 5. Publish to queue (delegated to TaskPublisher)
      await this.taskPublisher.publishInitializeTask(wrapper, {
        correlationId,
        repoFullName: repo.full_name,
        taskId
      });

      // 6. Return tracking info
      return {
        taskId,
        correlationId,
        estimatedTime: '2-5 minutes'
      };

    } catch (error) {
      Logger.error(`Failed to queue initialization for ${repo.full_name}:`, error);
      throw error;
    }
  }

  // ----------------------------------------------------------
  // PRODUCER: Update Documentation on Push
  // ----------------------------------------------------------

  /**
   * Updates documentation based on a push event
   * @param {Object} octokit - Authenticated Octokit instance
   * @param {Object} payload - GitHub push event payload
   * @returns {Promise<{ taskId: string, correlationId: string }>}
   */
  async updateDocumentation(octokit, payload) {
    const repoFullName = payload.repository.full_name;
    Logger.processing(`Preparing update data for ${repoFullName}`);

    try {
      // 1. Fetch commit details and current README files
      const [commitData, currentReadmeFiles] = await Promise.all([
        this.githubService.getCommitDetails(octokit, payload),
        this.githubService.getCurrentReadmeFiles(octokit, payload.repository)
      ]);

      // 2. Build the protobuf task (delegated to TaskMapper)
      const { task, taskId, correlationId } = this.taskMapper.buildUpdateTask({
        payload,
        commitData,
        currentReadmeFiles
      });

      // 3. Wrap the task
      const wrapper = this.taskMapper.wrapTask(task, 'update');

      // 4. Publish to queue (delegated to TaskPublisher)
      await this.taskPublisher.publishUpdateTask(wrapper, {
        correlationId,
        repoFullName,
        commitSha: commitData.commits[0]?.sha,
        taskId
      });

      // 5. Return tracking info
      return {
        taskId,
        correlationId
      };

    } catch (error) {
      Logger.error(`Failed to queue update for ${repoFullName}:`, error);
      throw error;
    }
  }

  // ----------------------------------------------------------
  // CONSUMER: Handle Results from AI Worker
  // ----------------------------------------------------------

  /**
   * Handles a task result from the AI worker
   * @param {Uint8Array} serializedResult - Serialized protobuf result
   * @param {number} retryCount - current retry count
   * @returns {Promise<boolean>}
   */
  async handleTaskResult(serializedResult, retryCount=0) {
    return this.resultHandler.handleTaskResult(serializedResult, retryCount);
  }
}

// ============================================================
// Export
// ============================================================

// Create and export singleton instance
const documentationService = new DocumentationService();
export default documentationService;

// Also export the class for testing/DI
export { DocumentationService };
