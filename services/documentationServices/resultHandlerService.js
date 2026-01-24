/**
 * ResultHandlerService - Handles task results from AI Worker
 * 
 * Single Responsibility: Process and finalize task results
 */

import { createRequire } from 'module';
import Logger from '../../utils/logger.js';

// Use createRequire for CommonJS modules
const require = createRequire(import.meta.url);
const protobuf = require('../../generated/documentation_service_pb.cjs');

// Extract classes from the protobuf namespace
const { TaskResult } = protobuf.documentation;

// ============================================================
// Constants
// ============================================================

const DEFAULT_COMMIT_MESSAGE = '🤖 Autodoclyphia: Generated Documentation';

// ============================================================
// ResultHandlerService Class
// ============================================================

class ResultHandlerService {

  /**
   * @param {Object} dependencies
   * @param {Object} dependencies.githubService - GitHub service for API calls
   */
  constructor(dependencies = {}) {
    this.githubService = dependencies.githubService || null;
  }

  /**
   * Set the GitHub service (for lazy initialization)
   * @param {Object} githubService 
   */
  setGithubService(githubService) {
    this.githubService = githubService;
  }

  // ----------------------------------------------------------
  // Main Result Handler
  // ----------------------------------------------------------

  /**
   * Handles a serialized task result from the AI worker
   * @param {Uint8Array} serializedResult - Serialized protobuf result
   * @returns {Promise<boolean>} - True if handled successfully
   */
  async handleTaskResult(serializedResult) {
    try {
      const result = TaskResult.deserializeBinary(serializedResult);
      const taskId = result.getTaskId();
      const status = result.getStatus();

      Logger.processing(`Processing result for task ${taskId}`);

      switch (status) {
        case TaskResult.TaskStatus.SUCCESS:
          await this.handleSuccess(result);
          break;

        case TaskResult.TaskStatus.PARTIAL_SUCCESS:
          await this.handlePartialSuccess(result);
          break;

        case TaskResult.TaskStatus.FAILED:
          await this.handleFailure(result);
          break;

        case TaskResult.TaskStatus.TIMEOUT:
          await this.handleTimeout(result);
          break;

        case TaskResult.TaskStatus.CANCELLED:
          this.handleCancelled(result);
          break;

        default:
          Logger.warning(`Unknown task status: ${status} for task ${taskId}`);
      }

      return true;

    } catch (error) {
      Logger.error('Failed to process task result:', error);
      throw error;
    }
  }

  // ----------------------------------------------------------
  // Status-Specific Handlers
  // ----------------------------------------------------------

  /**
   * Handles successful task completion
   * @param {TaskResult} taskResult 
   */
  async handleSuccess(taskResult) {
    await this.finalizeDocumentation(taskResult);
    this.logStats(taskResult);
  }

  /**
   * Handles partial success (some files generated, some failed)
   * @param {TaskResult} taskResult 
   */
  async handlePartialSuccess(taskResult) {
    const warnings = taskResult.getWarningsList();
    const repo = taskResult.getRepository();

    Logger.warning(`Task ${taskResult.getTaskId()} partially succeeded for ${repo.getFullName()}`);
    
    if (warnings.length > 0) {
      Logger.warning(`Warnings: ${warnings.join(', ')}`);
    }

    // Still commit what we have
    await this.finalizeDocumentation(taskResult);
    this.logStats(taskResult);
  }

  /**
   * Handles task failure
   * @param {TaskResult} taskResult 
   */
  async handleFailure(taskResult) {
    const errors = taskResult.getErrorsList();
    const repo = taskResult.getRepository();
    const taskId = taskResult.getTaskId();

    Logger.error(`Task ${taskId} failed for ${repo.getFullName()}:`);

    errors.forEach((error, index) => {
      const code = error.getCode();
      const message = error.getMessage();
      const context = error.getContextMap();

      Logger.error(`  Error ${index + 1}: [${code}] ${message}`);
      
      // Log additional context if available
      if (context && context.getLength() > 0) {
        context.forEach((value, key) => {
          Logger.error(`    ${key}: ${value}`);
        });
      }
    });

    // TODO: Implement retry logic or notification
    // - Could publish to a retry queue with exponential backoff
    // - Could send notification to repository owner
    // - Could create a GitHub issue with the error details
  }

  /**
   * Handles task timeout
   * @param {TaskResult} taskResult 
   */
  async handleTimeout(taskResult) {
    const repo = taskResult.getRepository();
    const taskId = taskResult.getTaskId();

    Logger.warning(`Task ${taskId} timed out for ${repo.getFullName()}`);

    // TODO: Implement timeout handling
    // - Retry with increased timeout
    // - Split into smaller chunks
    // - Notify user
  }

  /**
   * Handles cancelled tasks
   * @param {TaskResult} taskResult 
   */
  handleCancelled(taskResult) {
    const taskId = taskResult.getTaskId();
    Logger.info(`Task ${taskId} was cancelled`);
  }

  // ----------------------------------------------------------
  // Documentation Finalization
  // ----------------------------------------------------------

  /**
   * Finalizes documentation by committing to GitHub
   * @param {TaskResult} taskResult 
   */
  async finalizeDocumentation(taskResult) {
    if (!this.githubService) {
      throw new Error('GitHub service not initialized');
    }

    const repository = taskResult.getRepository();
    const installationId = taskResult.getInstallationId();
    const files = taskResult.getGeneratedFilesList();
    const repoFullName = repository.getFullName();

    Logger.processing(`Finalizing documentation for ${repoFullName}`);

    if (!files || files.length === 0) {
      Logger.warning(`Received empty file list for ${repoFullName}`);
      return;
    }

    try {
      // Get authenticated Octokit instance
      const octokit = await this.githubService.getOctokit(installationId);

      // Convert protobuf files to GitHub format
      const githubFiles = this.convertFilesToGitHubFormat(files);

      // Get commit message
      const commitMessage = taskResult.getCommitMessage() || DEFAULT_COMMIT_MESSAGE;

      // Commit to GitHub
      await this.githubService.commitDocumentationFiles(
        octokit,
        {
          owner: repository.getOwner(),
          name: repository.getName(),
          full_name: repoFullName
        },
        githubFiles,
        commitMessage
      );

      Logger.success(`Successfully committed ${githubFiles.length} files for ${repoFullName}`);

      // Check if PR was created
      const prUrl = taskResult.getPullRequestUrl();
      if (prUrl) {
        Logger.success(`Pull request created: ${prUrl}`);
      }

    } catch (error) {
      Logger.error(`Failed to finalize documentation for ${repoFullName}:`, error);
      throw error;
    }
  }

  // ----------------------------------------------------------
  // Helper Methods
  // ----------------------------------------------------------

  /**
   * Converts protobuf DocumentationFile list to GitHub format
   * @param {Array} files - List of DocumentationFile protobuf messages
   * @returns {Array} GitHub-formatted file objects
   */
  convertFilesToGitHubFormat(files) {
    return files.map(file => ({
      path: file.getPath(),
      content: file.getContent(),
      encoding: 'utf-8'
    }));
  }

  /**
   * Logs generation statistics
   * @param {TaskResult} taskResult 
   */
  logStats(taskResult) {
    const stats = taskResult.getStats();
    
    if (!stats) return;

    const totalFiles = stats.getTotalFiles();
    const totalTokens = stats.getTotalTokens();
    const processingTime = stats.getProcessingTimeSeconds();
    const modelsUsed = stats.getModelsUsedList();
    const apiCalls = stats.getApiCalls();

    Logger.info(`Generation Statistics:`);
    Logger.info(`  Files: ${totalFiles}`);
    Logger.info(`  Tokens: ${totalTokens}`);
    Logger.info(`  Processing Time: ${processingTime.toFixed(2)}s`);
    Logger.info(`  API Calls: ${apiCalls}`);
    
    if (modelsUsed.length > 0) {
      Logger.info(`  Models: ${modelsUsed.join(', ')}`);
    }

    // Log per-model token usage if available
    const tokenUsage = stats.getTokenUsageMap();
    if (tokenUsage && tokenUsage.getLength() > 0) {
      Logger.info(`  Token Usage by Model:`);
      tokenUsage.forEach((tokens, model) => {
        Logger.info(`    ${model}: ${tokens}`);
      });
    }
  }

  /**
   * Extracts repository info from TaskResult for external use
   * @param {TaskResult} taskResult 
   * @returns {Object}
   */
  extractRepositoryInfo(taskResult) {
    const repo = taskResult.getRepository();
    
    return {
      name: repo.getName(),
      owner: repo.getOwner(),
      fullName: repo.getFullName(),
      installationId: taskResult.getInstallationId()
    };
  }
}

// Export factory function for dependency injection
export function createResultHandlerService(dependencies = {}) {
  return new ResultHandlerService(dependencies);
}

// Export singleton instance (will need githubService set later)
const resultHandlerService = new ResultHandlerService();
export default resultHandlerService;

// Also export the class for testing
export { ResultHandlerService };
