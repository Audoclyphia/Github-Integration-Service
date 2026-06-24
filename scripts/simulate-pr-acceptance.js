#!/usr/bin/env node

/**
 * simulate-pr-acceptance.js
 * 
 * Takes a PR and inserts its documentation files into the database,
 * simulating the acceptance of the system PR.
 * 
 * Usage:
 *   node scripts/simulate-pr-acceptance.js <owner/repo> <pr_number> <installation_id>
 */

import 'dotenv/config';
import githubService from '../services/githubService.js';
import supabaseService from '../services/supabaseService.js';
import Logger from '../utils/logger.js';

async function run() {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.error('Usage: node scripts/simulate-pr-acceptance.js <owner/repo> <pr_number> <installation_id>');
    process.exit(1);
  }

  const [repoFullName, prNumberStr, installationIdStr] = args;
  const [owner, repoName] = repoFullName.split('/');
  const prNumber = parseInt(prNumberStr, 10);
  const installationId = parseInt(installationIdStr, 10);

  if (!owner || !repoName || isNaN(prNumber) || isNaN(installationId)) {
    console.error('Invalid arguments. Ensure you provide <owner/repo> <pr_number> <installation_id>.');
    process.exit(1);
  }

  Logger.info(`Starting PR acceptance simulation for ${repoFullName} PR #${prNumber}`);

  try {
    const octokit = await githubService.getOctokit(installationId);
    
    // 1. Fetch the PR data to get the right commit SHAs
    Logger.info(`Fetching PR #${prNumber} details from GitHub...`);
    const { data: prData } = await octokit.rest.pulls.get({
      owner,
      repo: repoName,
      pull_number: prNumber
    });
    
    const commitSha = prData.merge_commit_sha || prData.head.sha;

    // 2. Mock the webhook payload
    const payload = {
      repository: {
        full_name: repoFullName,
        name: repoName,
        owner: { login: owner },
        default_branch: prData.base.repo.default_branch
      },
      pull_request: {
        number: prNumber,
        merge_commit_sha: commitSha, // Use head.sha if not merged to correctly fetch PR contents
        head: { sha: prData.head.sha },
        base: { sha: prData.base.sha }
      }
    };

    // 3. Fetch documentation files from the PR using the service
    Logger.info(`Fetching documentation files from PR #${prNumber}...`);
    const docFiles = await githubService.getPullRequestDocumentationFiles(octokit, payload);

    if (!docFiles || Object.keys(docFiles).length === 0) {
      Logger.warning(`No documentation files found in PR #${prNumber}`);
      process.exit(0);
    }

    Logger.info(`Found ${Object.keys(docFiles).length} documentation files. Preparing to insert into database...`);

    // 4. Transform files and insert into DB (Simulate documentationService.reparseDocumentationAfterMerge logic)
    const documentsToInsert = Object.entries(docFiles).map(([filename, content]) => {
      let docType = 'OTHER';
      const lowerName = filename.toLowerCase();
      if (lowerName.includes('readme')) docType = 'README';
      else if (lowerName.includes('changelog')) docType = 'CHANGELOG';
      else if (lowerName.includes('api') && (lowerName.endsWith(".yaml") || lowerName.endsWith(".json"))) docType = 'API';
      else if (lowerName.endsWith('.mmd') || lowerName.endsWith('.svg') || lowerName.includes('diagram')) docType = 'DIAGRAM';

      return {
        repositoryFullName: repoFullName,
        docType: docType,
        outputFormat: filename.split('.').pop().toLowerCase(),
        path: filename,
        commitSha: commitSha,
        content: content
      };
    });

    await supabaseService.insertDocumentationFiles(documentsToInsert);
    Logger.success(`Successfully inserted ${documentsToInsert.length} documentation files for ${repoFullName}`);
    
    process.exit(0);
  } catch (error) {
    Logger.error('Simulation failed:', error);
    process.exit(1);
  }
}

run().catch(err => {
  console.error('Unhandled error:', err);
  process.exit(1);
});
