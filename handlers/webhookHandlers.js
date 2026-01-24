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