import githubService from '../services/githubService.js';
import { documentationService } from '../services/documentationServices/index.js';
import Logger from '../utils/logger.js';

export async function handleInstallationEvent(payload) {
  Logger.info('Processing installation event');
  
  if (payload.action !== 'created') return;
  
  Logger.success(`App installed by: ${payload.installation.account.login}`);
  
  try {
    const octokit = await githubService.getOctokit(payload.installation.id);
    const repositories = payload.repositories || [];
    
    // Process asynchronously to avoid webhook timeout; use allSettled to track individual failures
    Promise.allSettled(repositories.map(repo =>
      initializeRepository(octokit, repo, payload.installation.id)
    )).then(results => {
      const failed = results.filter(r => r.status === 'rejected');
      const succeeded = results.filter(r => r.status === 'fulfilled');
      Logger.info(`Installation processing complete: ${succeeded.length} succeeded, ${failed.length} failed`);
      failed.forEach((result, index) => {
        Logger.error(`Failed to initialize ${repositories[index]?.full_name}:`, result.reason);
      });
    });
  } catch (error) {
    Logger.error('Error in installation handler:', error);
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
        // Future: Could track successful merges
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

async function initializeRepository(octokit, repoInfo, installationId) {
  try {
    const { data: repo } = await octokit.rest.repos.get({
      owner: repoInfo.full_name.split('/')[0],
      repo: repoInfo.name,
    });

    // Skip repositories with no default branch (truly uninitialized)
    if (!repo.default_branch) {
      Logger.warning(`Skipping repository ${repo.full_name}: no default branch`);
      return;
    }
    
    const result = await documentationService.initializeProject(octokit, repo, installationId);
    
    // Check if repository has analyzable content
    if (result === false) {
      Logger.warning(`Repository ${repo.full_name} has no analyzable content`);
      return;
    }
  } catch (error) {
    Logger.error(`Error initializing repository ${repoInfo.full_name}:`, error);
  }
}