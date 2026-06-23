import githubService from '../services/githubService.js';
import platformSyncService from '../services/platformSyncService.js';
import { getLanguageValidator } from '../services/languageValidator.js';
import { documentationService } from '../services/documentationServices/index.js';
import supabaseService from '../services/supabaseService.js';
import Logger from '../utils/logger.js';

export async function handleInstallationEvent(payload, { deliveryId } = {}) {
  Logger.info('Processing installation event');
  
  if (payload.action === 'deleted') {
    Logger.info(`App uninstalled from: ${payload.installation.account.login} (installation ${payload.installation.id})`);
    try {
      await platformSyncService.deleteInstallation({
        installationId: payload.installation.id,
        deliveryId: deliveryId || payload.delivery_id,
        userId: payload.installation?.account?.id || payload.sender?.id,
      });
      Logger.success(`Queued installation cleanup for installation ${payload.installation.id}`);
    } catch (error) {
      Logger.error('Error queuing installation deletion:', error);
      throw error;
    }
    return;
  }

  if (payload.action !== 'created') return;
  
  Logger.success(`App installed by: ${payload.installation.account.login}`);
  
  try {
    const repositories = payload.repositories || [];

    if (repositories.length === 0) {
      Logger.info('No repositories received in installation payload; skipping sync');
      return;
    }

    const octokit = await githubService.getOctokit(payload.installation.id);
    const validator = getLanguageValidator();
    const summary = await validator.validateRepositories(octokit, repositories);

    const validationByRepoId = new Map(
      summary.results.map((r) => [r.repositoryId, r])
    );

    if (repositories.length > 0) {
      await platformSyncService.syncRepositories({
        installationId: payload.installation.id,
        repositories: repositories,
        deliveryId: deliveryId || payload.delivery_id,
        userId: payload.installation?.account?.id || payload.sender?.id || payload.installation?.target_id,
        validationByRepoId
      });
      Logger.success(
        `Synced ${repositories.length} repo(s) to platform.`
      );
    } else {
      Logger.warning('No repositories to sync; nothing sent to platform sync queue.');
    }

    // await sendLanguageValidationNotification(String(payload.installation.id), summary, { validator });
  } catch (error) {
    Logger.error('Error in installation handler:', error);
    throw error;
  }
}

export async function handleInstallationRepositoriesEvent(payload, { deliveryId } = {}) {
  Logger.info('Processing installation_repositories event');
  
  try {
    const repositoriesAdded = payload.repositories_added || [];
    const repositoriesRemoved = payload.repositories_removed || [];

    if (repositoriesAdded.length === 0 && repositoriesRemoved.length === 0) {
      Logger.info('No repositories added or removed in installation_repositories payload; skipping sync');
      return;
    }

    let validationByRepoId = new Map();
    if (repositoriesAdded.length > 0) {
      Logger.success(`App added to ${repositoriesAdded.length} new repositories by: ${payload.sender?.login}`);

      const octokit = await githubService.getOctokit(payload.installation.id);
      const validator = getLanguageValidator();
      const summary = await validator.validateRepositories(octokit, repositoriesAdded);

      validationByRepoId = new Map(
        summary.results.map((r) => [r.repositoryId, r])
      );
    }

    if (repositoriesRemoved.length > 0) {
      Logger.info(`App removed from ${repositoriesRemoved.length} repositories.`);
    }

    const removedRepositoryIds = repositoriesRemoved.map(r => String(r.id || ''));

    await platformSyncService.syncRepositories({
      installationId: payload.installation.id,
      repositories: repositoriesAdded,
      removedRepositoryIds: removedRepositoryIds,
      deliveryId: deliveryId || payload.delivery_id,
      userId: payload.installation?.account?.id || payload.sender?.id || payload.installation?.target_id,
      validationByRepoId
    });
    Logger.success(
      `Synced ${repositoriesAdded.length} added and ${repositoriesRemoved.length} removed repo(s) to platform.`
    );
  } catch (error) {
    Logger.error('Error in installation_repositories handler:', error);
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
  
  // Prevent infinite loops by skipping pushes where ALL commits are from our app
  const commits = payload.commits || [];
  if (commits.length > 0) {
    const isAppGeneratedPush = commits.every(commit => 
      (commit.author && (commit.author.name === 'audoclyphia[bot]' || commit.author.username === 'audoclyphia[bot]')) ||
      (commit.committer && (commit.committer.name === 'audoclyphia[bot]' || commit.committer.username === 'audoclyphia[bot]')) ||
      commit.message.includes('docs: auto-generate')
    );
    
    if (isAppGeneratedPush) {
      Logger.info('Skipping push containing only app-generated commits (prevents infinite loop)');
      return;
    }
  }

  // Skip repos that are not linked to a project if we have a repository ID
  let repoRecord = null;
  if (payload.repository && payload.repository.id) {
    repoRecord = await supabaseService.getRepositoryByGithubId(payload.repository.id);
    if (!repoRecord || !repoRecord.project_id) {
      Logger.info(`Skipping push event for ${payload.repository.full_name}: repository has no associated project`);
      return;
    }
    payload.projectId = repoRecord.project_id;
  
  } else {
    // No repository ID provided (e.g., tests); assume linked project
    payload.projectId = null;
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

  // Skip repos that are not linked to a project
  const repoRecord = await supabaseService.getRepositoryByGithubId(payload.repository.id);
  if (!repoRecord || !repoRecord.project_id) {
    Logger.info(`Skipping PR event for ${repoFullName}: repository has no associated project`);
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

        // Delete the docs branch after merge so the user's repo stays clean.
        // We always use the exact head branch from the PR payload rather than
        // a hardcoded name, which future-proofs against branch renames.
        try {
          await octokit.rest.git.deleteRef({
            owner: payload.repository.owner.login,
            repo: payload.repository.name,
            ref: `heads/${headBranch}`
          });
          Logger.success(`Deleted merged docs branch '${headBranch}'`);
        } catch (deleteError) {
          // Branch already deleted by GitHub's auto-delete setting, or permissions
          // issue. Either way it's non-critical — log and continue.
          Logger.warning(`Could not delete branch '${headBranch}' after merge: ${deleteError.message}`);
        }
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

  // Skip repos that are not linked to a project
  const repoRecord = await supabaseService.getRepositoryByGithubId(payload.repository.id);
  if (!repoRecord || !repoRecord.project_id) {
    Logger.info(`Skipping PR review event for ${payload.repository.full_name}: repository has no associated project`);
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

      // Add a comment to show we're working on the feedback
      try {
        const owner = payload.repository.owner.login;
        const repo = payload.repository.name;

        await octokit.rest.issues.createComment({
          owner,
          repo,
          issue_number: prNumber,
          body: '👀 Working on your feedback - regenerating documentation...'
        });
        Logger.success(`Added comment to PR #${prNumber} indicating work in progress`);
      } catch (commentError) {
        Logger.warning(`Failed to add comment to PR: ${commentError.message}`);
        // Continue with retry generation even if comment fails
      }

      await documentationService.retryGenerationFromPR(octokit, payload, repoRecord.project_id);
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
 