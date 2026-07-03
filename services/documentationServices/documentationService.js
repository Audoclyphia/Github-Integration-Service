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
import supabaseService from '../supabaseService.js';
import Logger from '../../utils/logger.js';

// Import sub-services
import taskMapperService from './taskMapperService.js';
import taskPublisherService from './taskPublisherService.js';
import resultHandlerService from './resultHandlerService.js';

// ============================================================
// DocumentationService Class
// ============================================================

class DocumentationService {

  /** Cooldown window in ms — skip duplicate regenerations within this period */
  static REGEN_COOLDOWN_MS = 30_000;

  constructor(dependencies = {}) {
    // Allow dependency injection for testing
    this.githubService = dependencies.githubService || githubService;
    this.mqService = dependencies.mqService || mqService;
    this.supabaseService = dependencies.supabaseService || supabaseService;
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
   * Currently Not used at all (deprecated I think...) instead the ProjectSyncService 
   * and Sending syncing repos to the other backend
   * Initializes documentation for a newly installed repository
   * @param {Object} octokit - Authenticated Octokit instance
   * @param {Object} repo - Repository data
   * @param {string|number} installationId - GitHub App installation ID
    * @param {string} [projectId] - Optional project ID for grouped initialization
   * @returns {Promise<{ taskId: string, correlationId: string, estimatedTime: string } | false>}
   */
    async initializeProject(octokit, repo, installationId, projectId) {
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
      const wrapper = this.taskMapper.wrapTask(task, 'initialize', projectId);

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
      const wrapper = this.taskMapper.wrapTask(task, 'update', payload.projectId);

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

  async retryGenerationFromPR(octokit, payload, projectId){
    const repoFullName = payload.repository.full_name;
    const owner = payload.repository.owner.login;
    const repo = payload.repository.name;
    const prNumber = payload.pull_request.number;
    
    // --- Dedup / rate-limit ------------------------------------------------
    const cooldownKey = `${repoFullName}#${prNumber}`;
    const acquired = await this.supabaseService.acquireCooldown(cooldownKey, DocumentationService.REGEN_COOLDOWN_MS);
    if (!acquired) {
      Logger.info(`Skipping duplicate regeneration for PR #${prNumber} (cooldown active)`);
      return;
    }

    Logger.processing(`Preparing retry generation data for ${repoFullName} from PR #${prNumber}`);
    try {
      // 1. Gather all feedback from the PR (paginated, up to 100 per page)
      const [issueCommentsRes, reviewsRes, reviewCommentsRes] = await Promise.all([
        octokit.rest.issues.listComments({ owner, repo, issue_number: prNumber, per_page: 100 }),
        octokit.rest.pulls.listReviews({ owner, repo, pull_number: prNumber, per_page: 100 }),
        octokit.rest.pulls.listReviewComments({ owner, repo, pull_number: prNumber, per_page: 100 })
      ]);

      // Helper to filter out our own bot
      const isHuman = (user) => user && user.type !== 'Bot' && !user.login.toLowerCase().includes('audoc');

      // 2. Extract strictly human text — filter "approved" reviews (no actionable feedback)
      const generalComments = issueCommentsRes.data
        .filter(c => isHuman(c.user))
        .map(c => c.body);

      const reviewBodies = reviewsRes.data
        .filter(r => isHuman(r.user) && r.body && r.state !== 'approved')
        .map(r => `[Review ${r.state}]: ${r.body}`);

      // Inline comments: preserve file path, line number, and diff context
      const inlineComments = reviewCommentsRes.data
        .filter(c => isHuman(c.user))
        .map(c => {
          let prefix = `[File: ${c.path}`;
          if (c.line) prefix += `, Line: ${c.line}`;
          else if (c.original_line) prefix += `, OriginalLine: ${c.original_line}`;
          prefix += ']';

          const diffContext = c.diff_hunk ? `\nDiff context:\n${c.diff_hunk}` : '';
          return `${prefix}: ${c.body}${diffContext}`;
        });

      // 3. Consolidate into a single string
      const allFeedback = [...generalComments, ...reviewBodies, ...inlineComments];
      let finalFeedbackString = allFeedback.join('\n\n').trim();

      // 4. Handle "Silent Rejection" (Closed with no comments)
      const isClosedWithoutMerge = payload.action === 'closed' && !payload.pull_request.merged;
      
      if (!finalFeedbackString) {
        if (isClosedWithoutMerge) {
          finalFeedbackString = "User closed the PR without merging or leaving any specific feedback. Treat as a general rejection of the generated documentation.";
        } else {
          Logger.info(`No actionable human feedback found on PR #${prNumber}. Aborting retry.`);
          return;
        }
      }

      Logger.info(`Aggregated Feedback for AI: \n${finalFeedbackString}`);

      // 5. Fetch current docs from PR head branch (not DB, which is empty for unmerged PRs)
      const prBranch = payload.pull_request.head.ref;
      let currentReadmeFiles = {};
      try {
        currentReadmeFiles = await this.githubService.getCurrentReadmeFiles(
          octokit,
          payload.repository,
          prBranch
        );
        Logger.info(`Fetched ${Object.keys(currentReadmeFiles).length} current doc files from PR branch '${prBranch}'`);
      } catch (error) {
        Logger.warning(`Failed to fetch current docs from PR branch: ${error.message}`);
        // Continue without current docs - agent will regenerate from scratch
      }

      // 6. Extract files mentioned in feedback and fetch them for context
      // Use the same pattern as intent_classifier for consistency
      const filesMentioned = new Set();
      const filePattern = /\[file:\s*([^\],]+)/gi;
      let match;
      while ((match = filePattern.exec(finalFeedbackString)) !== null) {
        const filePath = match[1].trim();
        if (filePath) {
          filesMentioned.add(filePath);
        }
      }

      let currentMentionedFiles = {};
      if (filesMentioned.size > 0) {
        try {
          for (const filePath of filesMentioned) {
            try {
              const { data: fileData } = await octokit.rest.repos.getContent({
                owner,
                repo,
                path: filePath,
                ref: prBranch
              });
              currentMentionedFiles[filePath] = Buffer.from(fileData.content, 'base64').toString('utf8');
            } catch (error) {
              Logger.warning(`Could not read file ${filePath}: ${error.message}`);
            }
          }
          Logger.info(`Fetched ${Object.keys(currentMentionedFiles).length} files mentioned in feedback`);
        } catch (error) {
          Logger.warning(`Failed to fetch files: ${error.message}`);
        }
      }

      // 7. Structure payload for AI Worker
      const retryContext = {
        repository: payload.repository,
        installationId: payload.installation.id,
        repoFullName,
        prNumber,
        originalCommitSha: payload.pull_request.head.sha,
        feedback: finalFeedbackString,
        isRejection: isClosedWithoutMerge,
        projectId,
        currentReadmeFiles,
        currentMentionedFiles
      };

      // 8. Build the protobuf task (delegated to TaskMapper)
      const { task, taskId, correlationId } = this.taskMapper.buildFeedbackTask(retryContext);

      // 9. Wrap the task (reuses UpdateTask oneof in the wrapper)
      const wrapper = this.taskMapper.wrapTask(task, 'update');

      // 10. Publish to queue (delegated to TaskPublisher)
      await this.taskPublisher.publishFeedbackTask(wrapper, {
        correlationId,
        repoFullName,
        prNumber,
        taskId
      });

      // Cooldown timestamp recorded in Supabase at the start of the method

      // 11. Return tracking info
      return {
        taskId,
        correlationId
      };

    }catch(err){
      Logger.error(`Failed to queue retry generation for ${repoFullName} from PR #${prNumber}:`, err);
      throw err;
    }

  }

  // ----------------------------------------------------------
  // PRODUCER: Reparse Repository After PR Merge
  // ----------------------------------------------------------

  /**
   * Queues a reparse task that includes code files only.
   * @param {Object} octokit - Authenticated Octokit instance
   * @param {Object} payload - GitHub PR event payload
   * @returns {Promise<{ taskId: string, correlationId: string } | false>}
   */
  async reparseDocumentationAfterMerge(octokit, payload) {
    const repoFullName = payload.repository.full_name;

    Logger.processing(`Preparing reparse data for ${repoFullName}`);

    try {
      // 1. Fetch doc files to save to DB
      const docFiles = await this.githubService.getPullRequestDocumentationFiles(
        octokit,
        payload
      );

      if (docFiles && Object.keys(docFiles).length > 0) {
        const documentsToInsert = Object.entries(docFiles).map(([filename, content]) => {
          let docType = 'OTHER';
          const lowerName = filename.toLowerCase();
          if (lowerName.includes('readme')) docType = 'README';
          else if (lowerName.includes('changelog')) docType = 'CHANGELOG';
          else if (lowerName.includes('api') && (lowerName.endsWith(".yaml") || lowerName.endsWith(".json"))) docType = 'API';
          else if (lowerName.endsWith('.mmd') || lowerName.endsWith('.svg') || lowerName.includes('diagram')) docType = 'DIAGRAM';

          let outputFormat = filename.split('.').pop().toLowerCase();
          if (outputFormat === 'md' || outputFormat === 'markdown') {
            outputFormat = 'MARKDOWN';
          } else if (outputFormat === 'mmd' || outputFormat === 'mermaid') {
            outputFormat = 'mermaid';
          } else if (outputFormat === 'yaml' || outputFormat === 'yml') {
            outputFormat = 'YAML';
          }

          return {
            repositoryFullName: repoFullName,
            docType: docType,
            outputFormat: outputFormat,
            path: filename,
            commitSha: payload.pull_request.merge_commit_sha || payload.pull_request.head.sha,
            content: content
          };
        });

        await this.supabaseService.insertDocumentationFiles(documentsToInsert);
        Logger.success(`Inserted ${documentsToInsert.length} documentation files for ${repoFullName}`);
      }

      // 2. Fetch code files for reparsing
      const codeFiles = await this.githubService.getPullRequestCodeFiles(
        octokit,
        payload
      );

      if (!codeFiles || Object.keys(codeFiles).length === 0) {
        Logger.warning(`No code files found for ${repoFullName}; skipping reparse`);
        return false;
      }

      const { task, taskId, correlationId } = this.taskMapper.buildReparseTask({
        repository: payload.repository,
        installationId: payload.installation.id,
        fileContents: codeFiles
      });

      let projectId = null;
      try {
        const repoInfo = await this.supabaseService.getRepositoryByGithubId(payload.repository.id);
        projectId = repoInfo?.project_id || null;
      } catch (e) {
        Logger.error('Failed to fetch project id for repo', e);
      }

      const wrapper = this.taskMapper.wrapTask(task, 'update', projectId);

      await this.taskPublisher.publishReparseTask(wrapper, {
        correlationId,
        repoFullName,
        taskId
      });

      return { taskId, correlationId };
    } catch (error) {
      Logger.error(`Failed to queue reparse for ${repoFullName}:`, error);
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
