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
    
    for (const repo of repositories) {
      await initializeRepository(octokit, repo, payload.installation.id);
    }
  } catch (error) {
    Logger.error('Error in installation handler:', error);
  }
}

export async function handlePushEvent(payload) {
  Logger.info('Processing push event');
  Logger.info(`Repository: ${payload.repository.full_name}`);
  Logger.info(`Branch: ${payload.ref.replace('refs/heads/', '')}`);
  
  const branch = payload.ref.replace('refs/heads/', '');
  
  // Skip pushes to autodoc branches (our own commits)
  if (branch.startsWith('autodoc/')) {
    Logger.info('Skipping push to autodoc branch');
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
  
  // Only handle our autodoc PRs
  if (!headBranch.startsWith('autodoc/')) {
    return;
  }
  
  Logger.info(`Processing PR event: ${action} on PR #${prNumber} (${repoFullName})`);
  
  switch (action) {
    case 'closed':
      if (payload.pull_request.merged) {
        Logger.success(`AutoDoc PR #${prNumber} was merged! 🎉`);
        // Future: Could track successful merges
      } else {
        Logger.warning(`AutoDoc PR #${prNumber} was closed without merging`);
        // Future: Could trigger regeneration or cleanup
      }
      break;
      
    case 'review_requested':
      Logger.info(`Review requested on AutoDoc PR #${prNumber}`);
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
  
  // Only handle our autodoc PRs
  if (!headBranch.startsWith('autodoc/')) {
    return;
  }
  
  Logger.info(`PR Review on #${prNumber}: ${reviewState}`);
  
  switch (reviewState) {
    case 'approved':
      Logger.success(`AutoDoc PR #${prNumber} approved! Ready to merge.`);
      break;
      
    case 'changes_requested':
      Logger.warning(`Changes requested on AutoDoc PR #${prNumber}`);
      Logger.info(`Feedback: ${reviewBody.substring(0, 200)}...`);
      // Future: Parse feedback and trigger regeneration
      // await documentationService.handleRegenerationRequest(payload);
      break;
      
    case 'commented':
      Logger.info(`Comment on AutoDoc PR #${prNumber}: ${reviewBody.substring(0, 100)}...`);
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
  
  // Check for AutoDoc commands in comments
  // Future: Implement command parsing like "/autodoc regenerate"
  if (comment.toLowerCase().includes('/autodoc')) {
    Logger.info(`AutoDoc command detected in PR #${prNumber}: ${comment}`);
    // Future: Parse command and take action
  }
}

async function initializeRepository(octokit, repoInfo, installationId) {
  try {
    const { data: repo } = await octokit.rest.repos.get({
      owner: repoInfo.full_name.split('/')[0],
      repo: repoInfo.name,
    });

    // Skip empty repositories
    if (repo.size === 0 || !repo.default_branch) {
      Logger.warning(`Skipping empty repository ${repo.full_name}`);
      return;
    }
    
    await documentationService.initializeProject(octokit, repo, installationId);
  } catch (error) {
    Logger.error(`Error initializing repository ${repoInfo.full_name}:`, error);
  }
}