import githubService from '../services/githubService.js';
import { documentationService } from '../services/documentationServices/index.js';
import platformSyncService from '../services/platformSyncService.js';
import supabaseService from '../services/supabaseService.js';
import Logger from '../utils/logger.js';

// Set to true to use platform sync (waits for project assignment),
// false to directly queue an InitializeTask to RabbitMQ.
const USE_PLATFORM_SYNC = false;

export async function handleInstallationEvent(payload, { deliveryId } = {}) {
  Logger.info('Processing installation event');
  
  if (payload.action !== 'created') return;
  
  Logger.success(`App installed by: ${payload.installation.account.login}`);
  
  try {
    const repositories = payload.repositories || [];

    if (repositories.length === 0) {
      Logger.info('No repositories received in installation payload; skipping sync');
      return;
    }

    if (USE_PLATFORM_SYNC) {
      await platformSyncService.syncRepositories({
        installationId: payload.installation.id,
        repositories,
        deliveryId: deliveryId || payload.delivery_id,
        userId: payload.installation?.account?.id || payload.sender?.id || payload.installation?.target_id
      });
      Logger.success(`Installation repositories synced successfully (${repositories.length} repos). Waiting for project assignment tasks.`);
    } else {
      await supabaseService.insertGithubInstallation({
        installationId: payload.installation.id,
        accountLogin: payload.installation?.account?.login,
        accountType: 'User',
        accountAvatarUrl: payload.installation?.account?.avatar_url
      });
      await supabaseService.insertRepositories({
        repositories,
        installationId: payload.installation.id
      });
      const octokit = await githubService.getOctokit(payload.installation.id);
      await Promise.all(
        repositories.map((repo) =>
          documentationService.initializeProject(octokit, repo, payload.installation.id)
        )
      );
      Logger.success(`Queued InitializeTask for ${repositories.length} repo(s).`);
    }
  } catch (error) {
    Logger.error('Error in installation handler:', error);
    throw error;
  }
}

export async function handlePushEvent(payload) {
  Logger.info('Processing push event');
  Logger.info(`Repository: ${payload.repository.full_name}`);
  Logger.info(`Branch: ${payload.ref.replace('refs/heads/', '')}`);
  
  const branch = payload.ref.replace('refs/heads/', '');
  
  // Skip pushes to audoclyphia branches (our own commits)
  if (branch.startsWith('audoclyphia/')) {
    Logger.info('Skipping push to audoclyphia branch');
    return;
  }
  
  if (branch !== payload.repository.default_branch) {
    Logger.info('Skipping non-default branch');
    return;
  }
  
  try {
    const octokit = await githubService.getOctokit(payload.installation.id);
    await documentationService.updateDocumentation(octokit, payload);
  } catch (error) {
    Logger.error('Error processing push event:', error);
  }
}

/**
 * Handle Pull Request events (for future: feedback on docs PRs)
 * @param {Object} payload - GitHub PR event payload
 */
export async function handlePullRequestEvent(payload) {
  const prNumber = payload.pull_request.number;
  const action = payload.action;
  const repoFullName = payload.repository.full_name;
  const headBranch = payload.pull_request.head.ref;
  
  // Only handle our audoclyphia PRs
  if (!headBranch.startsWith('audoclyphia/')) {
    return;
  }
  
  Logger.info(`Processing PR event: ${action} on PR #${prNumber} (${repoFullName})`);
  
  let octokit;
  try {
    octokit = await githubService.getOctokit(payload.installation.id);
  } catch (error) {
    Logger.error(`Failed to authenticate for installation ${payload.installation.id}:`, error);
    return;
  }

  switch (action) {
    case 'closed':
      if (payload.pull_request.merged) {
        Logger.success(`Audoclyphia PR #${prNumber} was merged! 🎉`);
        await documentationService.reparseDocumentationAfterMerge(octokit, payload);
      } else {
        // Check if the PR received any comments or reviews before being closed
        const hasFeedback = payload.pull_request.comments > 0 || payload.pull_request.review_comments > 0;
        
        if (hasFeedback) {
          // Case: Reviewing/commenting on the PR and then closing it
          Logger.warning(`Audoclyphia PR #${prNumber} was closed without merging, but received feedback`);
          await documentationService.retryGenerationFromPR(octokit, payload);
        } else {
          // Case: Just closing the PR without any feedback from the user
          Logger.warning(`Audoclyphia PR #${prNumber} was closed without merging and without any feedback`);
          // retryGenerationFromPR handles silent rejection (sends a generic rejection message)
          await documentationService.retryGenerationFromPR(octokit, payload);
        }
      }
      break;
      
    default:
      Logger.info(`Unhandled PR action: ${action}`);
  }
}

/**
 * Handle Pull Request Review events (for future: regeneration on feedback)
 * @param {Object} payload - GitHub PR review event payload
 */
export async function handlePullRequestReviewEvent(payload) {
  const prNumber = payload.pull_request.number;
  const reviewState = payload.review.state;
  const reviewBody = payload.review.body || '';
  const repoFullName = payload.repository.full_name;
  const headBranch = payload.pull_request.head.ref;
  
  // Only handle our audoclyphia PRs
  if (!headBranch.startsWith('audoclyphia/')) {
    return;
  }
  
  Logger.info(`PR Review on #${prNumber}: ${reviewState}`);
  
  switch (reviewState) {
    case 'approved':
      Logger.success(`Audoclyphia PR #${prNumber} approved! Ready to merge.`);
      break;
      
    case 'changes_requested': {
      Logger.warning(`Changes requested on audoclyphia PR #${prNumber}`);
      Logger.info(`Feedback: ${reviewBody.substring(0, 200)}...`);

      let octokit;
      try {
        octokit = await githubService.getOctokit(payload.installation.id);
      } catch (error) {
        Logger.error(`Failed to authenticate for installation ${payload.installation.id}:`, error);
        return;
      }

      await documentationService.retryGenerationFromPR(octokit, payload);
      break;
    }
      
    case 'commented':
      Logger.info(`Comment on audoclyphia PR #${prNumber}: ${reviewBody.substring(0, 100)}...`);
      break;
  }
}

/**
 * Handle Issue/PR comment events (for future: command-based regeneration)
 * @param {Object} payload - GitHub issue comment event payload
 */
export async function handleIssueCommentEvent(payload) {
  // Only handle comments on PRs (not regular issues)
  if (!payload.issue.pull_request) {
    return;
  }
  
  const comment = payload.comment.body || '';
  const prNumber = payload.issue.number;
  
  // Check for audoclyphia commands in comments
  // Future: Implement command parsing like "/audoclyphia regenerate"
  if (comment.toLowerCase().includes('/audoclyphia')) {
    Logger.info(`Audoclyphia command detected in PR #${prNumber}: ${comment}`);
    // Future: Parse command and take action
  }
}
 