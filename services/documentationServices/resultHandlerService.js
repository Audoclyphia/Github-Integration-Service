/**
 * ResultHandlerService - Handles task results from AI Worker
 * 
 * Single Responsibility: Process and finalize task results
 * 
 * NOTE: Uses protobufjs style (property access) not google-protobuf style (getters)
 */

import { createRequire } from 'module';
import Logger from '../../utils/logger.js';

// Use createRequire for CommonJS modules
const require = createRequire(import.meta.url);
const protobuf = require('../../generated/documentation_service.pb.cjs');

// Extract classes from the protobuf namespace
const { TaskResult, TaskWrapper } = protobuf.documentation;

// ============================================================
// Constants
// ============================================================

const DEFAULT_COMMIT_MESSAGE = '🤖 Audoclyphia: Generated Documentation';
const MAX_RETRIES = 3;
const RETRY_DELAYS = [1000, 5000, 15000]; // Exponential backoff: 1s, 5s, 15s

// ============================================================
// ResultHandlerService Class
// ============================================================

class ResultHandlerService {

  /**
   * @param {Object} dependencies
   * @param {Object} dependencies.githubService - GitHub service for API calls
   * @param {Object} dependencies.mqService - Message queue service for retries
   */
  constructor(dependencies = {}) {
    this.githubService = dependencies.githubService || null;
    this.mqService = dependencies.mqService || null;
  }

  /**
   * Set the GitHub service (for lazy initialization)
   * @param {Object} githubService 
   */
  setGithubService(githubService) {
    this.githubService = githubService;
  }

  /**
   * Set the MQ Service for retries
   * @param {Object} mqService
   */
  setMqService(mqService) {
    this.mqService = mqService;
  }

  // ----------------------------------------------------------
  // Main Result Handler
  // ----------------------------------------------------------

  /**
   * Handles a serialized task result from the AI worker
   * @param {Uint8Array} serializedResult - Serialized protobuf result
   * @param {number} retryCount - current retry count from message headers
   * @returns {Promise<boolean>} - True if handled successfully
   */
  async handleTaskResult(serializedResult, retryCount = 0) {
    try {
      // protobufjs uses decode() not deserializeBinary()
      const result = TaskResult.decode(serializedResult);
      const taskId = result.taskId;
      const status = result.status;

      Logger.processing(`Processing result for task ${taskId}`);

      switch (status) {
        case TaskResult.TaskStatus.SUCCESS:
          await this.handleSuccess(result);
          break;

        case TaskResult.TaskStatus.PARTIAL_SUCCESS:
          await this.handlePartialSuccess(result);
          break;

        case TaskResult.TaskStatus.FAILED:
          await this.handleFailure(result, retryCount);
          break;

        case TaskResult.TaskStatus.TIMEOUT:
          await this.handleTimeout(result, retryCount);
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
    const warnings = taskResult.warnings || [];
    const repo = taskResult.repository;

    Logger.warning(`Task ${taskResult.taskId} partially succeeded for ${repo.fullName}`);
    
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
   * @param {number} currentRetryCount
   */
  async handleFailure(taskResult, currentRetryCount = 0) {
    const errors = taskResult.errors || [];
    const repo = taskResult.repository;
    const taskId = taskResult.taskId;

    Logger.error(`Task ${taskId} failed for ${repo.fullName}:`);

    errors.forEach((error, index) => {
      const code = error.code;
      const message = error.message;
      const context = error.context;

      Logger.error(`  Error ${index + 1}: [${code}] ${message}`);
      
      // Log additional context if available
      if (context && Object.keys(context).length > 0) {
        Object.entries(context).forEach(([key, value]) => {
          Logger.error(`    ${key}: ${value}`);
        });
      }
    });

    // Check if we should retry
    if (this.shouldRetry(taskResult, currentRetryCount)) {
      await this.scheduleRetry(taskResult, currentRetryCount);
    } else {
      await this.handlePermanentFailure(taskResult, currentRetryCount);
    }
  }

  /**
   * Determine if a task should be retried
   * @param {TaskResult} taskResult
   * @param {number} currentRetryCount
   * @returns {boolean}
   */
  shouldRetry(taskResult, currentRetryCount) {
    if (currentRetryCount >= MAX_RETRIES) {
      return false;
    }
    
    // Check for non-retryable errors
    const errors = taskResult.errors || [];
    const nonRetryableErrors = [
      'INVALID_REPOSITORY',
      'PERMISSION_DENIED',
      'REPOSITORY_NOT_FOUND',
      'INVALID_CONFIGURATION',
      'UNSUPPORTED_LANGUAGE'
    ];

    for (const error of errors) {
      if (nonRetryableErrors.includes(error.code)) {
        Logger.warning(`Non-retryable error detected: ${error.code}`);
        return false;
      }
    }

    return true;
  }

  /**
   * Schedules a retry for the failed task
   * @param {TaskResult} taskResult 
   * @param {number} currentRetryCount 
   */
  async scheduleRetry(taskResult, currentRetryCount) {
    const nextRetryCount = currentRetryCount + 1;
    const delay = RETRY_DELAYS[currentRetryCount] || RETRY_DELAYS[RETRY_DELAYS.length - 1];
    const taskId = taskResult.taskId;
    const repo = taskResult.repository;

    Logger.info(`Scheduling retry ${nextRetryCount}/${MAX_RETRIES} for task ${taskId} in ${delay / 1000}s`);

    if (!this.mqService) {
      Logger.error('MQ service not available for retry scheduling');
      await this.handlePermanentFailure(taskResult, currentRetryCount);
      return;
    }

    try {
      // Get the original task from TaskResult and re-publish it
      const originalTask = taskResult.originalTask;
      
      if (!originalTask) {
        Logger.error(`No original task found in TaskResult for retry`);
        await this.handlePermanentFailure(taskResult, currentRetryCount);
        return;
      }

      // Update retry count in the wrapper
      originalTask.retryCount = nextRetryCount;

      // Re-serialize and publish
      const serialized = TaskWrapper.encode(originalTask).finish();

      await this.mqService.publishToIndexing(serialized, {
        delay,
        contentType: 'application/x-protobuf',
        headers: {
          'x-retry-count': nextRetryCount,
          'x-original-task-id': taskId,
          'x-max-retries': MAX_RETRIES,
          'x-is-retry': 'true',
          'proto-schema': 'documentation.TaskWrapper',
          'repository': repo.fullName
        }
      });

      Logger.success(`Retry scheduled for ${repo.fullName} [attempt ${nextRetryCount}/${MAX_RETRIES}]`);

    } catch (error) {
      Logger.error(`Failed to schedule retry for task ${taskId}:`, error);
      await this.handlePermanentFailure(taskResult, currentRetryCount);
    }
  }

  /**
   * Handles permanent failure after all retries exhausted
   * @param {TaskResult} taskResult 
   * @param {number} totalAttempts 
   */
  async handlePermanentFailure(taskResult, totalAttempts) {
    const taskId = taskResult.taskId;
    const repo = taskResult.repository;
    const repoFullName = repo.fullName;

    Logger.error(`Task ${taskId} permanently failed after ${totalAttempts + 1} attempts`);

    // Store failure record for analysis
    const failureRecord = {
      taskId,
      correlationId: taskResult.correlationId,
      repository: repoFullName,
      installationId: taskResult.installationId,
      totalAttempts: totalAttempts + 1,
      errors: (taskResult.errors || []).map(e => ({
        code: e.code,
        message: e.message
      })),
      failedAt: new Date().toISOString()
    };

    Logger.error('Permanent failure record:', JSON.stringify(failureRecord, null, 2));

    // Send to dead letter queue for later analysis/manual intervention
    if (this.mqService) {
      try {
        await this.mqService.publishToDeadLetter(failureRecord, {
          headers: {
            'x-failure-reason': 'max-retries-exceeded',
            'x-task-id': taskId,
            'x-repository': repoFullName
          }
        });
        Logger.info(`Task ${taskId} sent to dead letter queue`);
      } catch (dlqError) {
        Logger.error('Failed to send to dead letter queue:', dlqError);
      }
    }

    // TODO: Implement additional notification/observability mechanisms
    // await this.notifyOwner(taskResult, failureRecord);
    // await this.createGitHubIssue(taskResult, failureRecord);
  }

  /**
   * Handles task timeout with retry logic
   * @param {TaskResult} taskResult 
   * @param {number} currentRetryCount 
   */
  async handleTimeout(taskResult, currentRetryCount = 0) {
    const repo = taskResult.repository;
    const taskId = taskResult.taskId;

    Logger.warning(`Task ${taskId} timed out for ${repo.fullName} (attempt ${currentRetryCount + 1})`);

    // Timeouts are generally retryable
    if (currentRetryCount < MAX_RETRIES) {
      await this.scheduleRetry(taskResult, currentRetryCount);
    } else {
      Logger.error(`Task ${taskId} exceeded max retries after timeout`);
      await this.handlePermanentFailure(taskResult, currentRetryCount);
    }
  }

  /**
   * Handles cancelled tasks
   * @param {TaskResult} taskResult 
   */
  handleCancelled(taskResult) {
    const taskId = taskResult.taskId;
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

    const repository = taskResult.repository;
    const installationId = taskResult.installationId;
    const files = taskResult.generatedFiles || [];

    // Validate repository data early
    if (!repository || !repository.owner || !repository.name) {
      Logger.error('Invalid repository data in TaskResult:', {
        hasRepository: !!repository,
        owner: repository?.owner,
        name: repository?.name,
        fullName: repository?.fullName,
        defaultBranch: repository?.defaultBranch
      });
      throw new Error(`Invalid repository data: missing owner or name`);
    }

    const repoFullName = repository.fullName;

    if (!repository.defaultBranch) {
      Logger.warning(`Missing defaultBranch in TaskResult for ${repoFullName}, will attempt to fetch from GitHub`);
    }

    Logger.processing(`Finalizing documentation for ${repoFullName}`);

    if (!files || files.length === 0) {
      Logger.warning(`Received empty file list for ${repoFullName}`);
      return;
    }

    let attempts = 0;
    const maxCommitsRetries = 3;

    while (attempts < maxCommitsRetries) {
      try {
        Logger.info(`Task Result: ${taskResult}`);
        // Get authenticated Octokit instance
        const octokit = await this.githubService.getOctokit(installationId);

        // Convert protobuf files to GitHub format
        const githubFiles = this.convertFilesToGitHubFormat(files);
        
        // Debug logging to see what files we're receiving
        Logger.info(`Received ${files.length} files from multi-agent system:`);
        files.forEach((f, idx) => {
          const hasContent = f.content && f.content.length > 0;
          Logger.info(`  [${idx}] path="${f.path}" content_length=${f.content?.length || 0} has_content=${hasContent}`);
        });
        
        // Get commit message
        const commitMessage = taskResult.commitMessage || DEFAULT_COMMIT_MESSAGE;

        // Determine default branch - fetch from GitHub if not in TaskResult
        let defaultBranch = repository.defaultBranch;
        if (!defaultBranch) {
          Logger.info(`Fetching default branch from GitHub for ${repoFullName}`);
          try {
            const { data: repoData } = await octokit.rest.repos.get({
              owner: repository.owner,
              repo: repository.name
            });
            defaultBranch = repoData.default_branch;
            Logger.info(`Fetched default branch: ${defaultBranch}`);
          } catch (fetchError) {
            Logger.error(`Failed to fetch default branch for ${repoFullName}:`, fetchError.message);
            throw new Error(`Cannot determine default branch for ${repoFullName}`);
          }
        }

        // Stale update prevention
        // If an existing PR exists, check if it's already based on a newer commit
        // We fetch it here before potentially overwriting.
        let isStale = false;
        try {
          const { data: existingPRs } = await octokit.rest.pulls.list({
            owner: repository.owner,
            repo: repository.name,
            head: `${repository.owner}:audoclyphia/docs`,
            state: 'open'
          });

          if (existingPRs.length > 0) {
            const existingPR = existingPRs[0];
            const prBody = existingPR.body || '';
            const baseShaMatch = prBody.match(/\*\*Base Commit:\*\* `([0-9a-f]+)`/i);
            const existingBaseSha = baseShaMatch ? baseShaMatch[1] : null;
            
            const currentBaseSha = taskResult.originalTask?.updateTask?.metadata?.labels?.base_sha;
            
            // If the PR already has a base SHA, and it's different from our current one,
            // it means another push has already updated this PR.
            if (existingBaseSha && currentBaseSha && existingBaseSha !== currentBaseSha) {
              Logger.warning(`Task ${taskResult.taskId} is stale (Base: ${currentBaseSha}) vs PR #${existingPR.number} (Base: ${existingBaseSha}). Skipping update.`);
              isStale = true;
            }
          }
        } catch (prError) {
          Logger.warning('Failed to check for existing PRs, proceeding anyway:', prError.message);
        }

        if (isStale) return { status: 'skipped', reason: 'stale_task' };

        // Build PR description with file list and task info
        const prBody = this.buildPullRequestBody(taskResult, githubFiles);

        // Check if this task is a rejection/feedback response
        const isFeedback = String(taskResult.originalTask?.updateTask?.metadata?.labels?.feedback) === 'true';

        // Commit to docs branch and create PR.
        // A single shared branch (audoclyphia/docs) is intentional:
        //  - One open PR per repo avoids branch proliferation.
        //  - Retry safety: commitDocumentationFiles force-resets the branch
        //    to baseSha before writing, so each retry starts from a clean state.
        //  - Concurrent-write safety: the final updateRef (step 8 in
        //    commitDocumentationFiles) has NO force flag, so a 422 is returned
        //    if another task already moved the branch. The isConflict retry
        //    loop above catches and re-attempts from the top.
        const result = await this.githubService.commitDocumentationFiles(
          octokit,
          {
            owner: repository.owner,
            name: repository.name,
            full_name: repoFullName,
            default_branch: defaultBranch
          },
          githubFiles,
          commitMessage,
          {
            targetBranch: 'audoclyphia/docs',
            pullRequestTitle: `📚 Audoclyphia: Documentation Update for ${repository.name}`,
            pullRequestBody: prBody,
            appendCommit: isFeedback
          }
        );

        Logger.success(`Successfully committed ${githubFiles.length} files to branch '${result.branchName}'`);
        Logger.success(`Pull Request #${result.pullRequestNumber}: ${result.pullRequestUrl}`);

        return result;

      } catch (error) {
        attempts++;
        const isConflict = error.status === 422 || (error.message && error.message.includes('422'));
        
        if (isConflict && attempts < maxCommitsRetries) {
          const backoff = Math.pow(2, attempts) * 1000;
          Logger.warning(`Race condition detected for ${repoFullName} (attempt ${attempts}). Retrying in ${backoff}ms...`);
          await new Promise(resolve => setTimeout(resolve, backoff));
          continue;
        }

        Logger.error(`Failed to finalize documentation for ${repoFullName} after ${attempts} attempts:`, error);
        throw error;
      }
    }
  }

  /**
   * Builds a detailed PR description
   * @param {TaskResult} taskResult 
   * @param {Array} files 
   * @returns {string}
   */
  buildPullRequestBody(taskResult, files) {
    const taskId = taskResult.taskId;
    const stats = taskResult.stats;
    
    let body = '## 📚 Automated Documentation Update\n\n';
    body += 'This PR contains automatically generated/updated documentation.\n\n';
    
    // Files changed (use the cleaned paths that are actually being committed)
    body += '### 📁 Files Changed\n\n';
    files.forEach(file => {
      body += `- \`${file.path}\`\n`;
    });
    body += '\n';
    
    // Stats if available
    if (stats) {
      body += '### 📊 Generation Stats\n\n';
      if (stats.totalFiles) body += `- **Files Generated:** ${stats.totalFiles}\n`;
      if (stats.totalTokens) body += `- **Tokens Used:** ${stats.totalTokens}\n`;
      if (stats.processingTimeSeconds) body += `- **Processing Time:** ${stats.processingTimeSeconds.toFixed(2)}s\n`;
      body += '\n';
    }
    
    // Warnings if any
    const warnings = taskResult.warnings || [];
    if (warnings.length > 0) {
      body += '### ⚠️ Warnings\n\n';
      warnings.forEach(warning => {
        body += `- ${warning}\n`;
      });
      body += '\n';
    }
    
    // Footer
    body += '---\n\n';
    
    // Include base commit for stale check
    const baseSha = taskResult.originalTask?.updateTask?.metadata?.labels?.base_sha;
    if (baseSha) {
      body += `**Base Commit:** \`${baseSha}\`\n`;
    }
    
    body += `**Task ID:** \`${taskId}\`\n\n`;
    body += '_Generated by [Autodoclyphia](https://github.com/apps/autodoclyphia) 🤖_\n\n';
    body += '> 💡 **Tip:** Review the changes and merge when ready. ';
    body += 'To request regeneration, close this PR and push a new commit.';
    
    return body;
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
    return files.map(file => {
      // Sanitize the file path to remove any URI schemes or fragments
      // Example: "repo://owner/repo/path/file.py#FILE:file.py" -> "path/file.py"
      let cleanPath = file.path;
      
      // Remove URI scheme (repo://) if present
      if (cleanPath.includes('://')) {
        const uriMatch = cleanPath.match(/^[a-z]+:\/\/[^\/]+\/[^\/]+\/(.+)$/);
        if (uriMatch) {
          cleanPath = uriMatch[1];
        }
      }
      
      // Remove fragment (#FILE:...) if present
      if (cleanPath.includes('#')) {
        cleanPath = cleanPath.split('#')[0];
      }
      
      return {
        path: cleanPath,
        content: file.content,
        encoding: 'utf-8'
      };
    });
  }

  /**
   * Logs generation statistics
   * @param {TaskResult} taskResult 
   */
  logStats(taskResult) {
    const stats = taskResult.stats;
    
    if (!stats) return;

    const totalFiles = stats.totalFiles;
    const totalTokens = stats.totalTokens;
    const processingTime = stats.processingTimeSeconds;
    const modelsUsed = stats.modelsUsed || [];
    const apiCalls = stats.apiCalls;

    Logger.info(`Generation Statistics:`);
    Logger.info(`  Files: ${totalFiles}`);
    Logger.info(`  Tokens: ${totalTokens}`);
    Logger.info(`  Processing Time: ${processingTime?.toFixed(2) || 0}s`);
    Logger.info(`  API Calls: ${apiCalls}`);
    
    if (modelsUsed.length > 0) {
      Logger.info(`  Models: ${modelsUsed.join(', ')}`);
    }

    // Log per-model token usage if available
    const tokenUsage = stats.tokenUsage;
    if (tokenUsage && Object.keys(tokenUsage).length > 0) {
      Logger.info(`  Token Usage by Model:`);
      Object.entries(tokenUsage).forEach(([model, tokens]) => {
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
    const repo = taskResult.repository;
    
    return {
      name: repo.name,
      owner: repo.owner,
      fullName: repo.fullName,
      installationId: taskResult.installationId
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
