import { Octokit } from '@octokit/rest';
import { createAppAuth } from '@octokit/auth-app';
import fs from 'fs';
import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';
import { url } from 'inspector';

class GitHubService {
  constructor() {
    const privateKey = config.githubPrivateKey;
    this.auth = createAppAuth({
      appId: config.githubAppId,
      privateKey: privateKey,
    });
  }

  async getOctokit(installationId) {
    const { token } = await this.auth({
      type: 'installation',
      installationId: installationId,
    });
    return new Octokit({ 
      auth: token,
      request: {
        timeout: 30000, // Increase timeout to 30 seconds
        retries: 3      // Add retry attempts
      }
    });
  }

  async getRepositoryData(octokit, repo) {
    const owner = repo.owner.login;
    const repoName = repo.name;
    
    try {
      // Check if repository is empty
      if (!repo.default_branch) {
        Logger.warning(`Repository ${repo.full_name} has no default branch (empty repository)`);
        return { structure: [], keyFiles: {}, packageInfo: {} };
      }

      const { data: tree } = await octokit.rest.git.getTree({
        owner,
        repo: repoName,
        tree_sha: repo.default_branch,
        recursive: true
      });
      
      const structure = tree.tree.map(item => ({
        path: item.path,
        type: item.type,
        size: item.size
      }));
      
      // Code file patterns instead of just key files
      const codeFilePatterns = [
        /\.(js|jsx|ts|tsx)$/i,     // JavaScript/TypeScript
        /\.(py|pyw)$/i,            // Python
        /\.(java|kt|scala)$/i,     // JVM languages
        /\.(c|cpp|cc|cxx|h|hpp)$/i, // C/C++
        /\.(cs|vb)$/i,             // .NET
        /\.(php|rb|go|rs|swift)$/i, // Other languages
        /\.(html|css|scss|sass|less)$/i, // Web
        /\.(sql|sh|bat|ps1)$/i,    // Scripts/SQL
        /^README\.(md|txt)$/i,     // Documentation
        /^package\.json$/,         // Config files
        /^requirements\.txt$/,
        /^Cargo\.toml$/,
        /^pom\.xml$/,
        /^\.gitignore$/,
        /^LICENSE/i
      ];
      
      const keyFiles = {};
      const packageInfo = {};
      const MAX_FILES = 200; // Limit total files to prevent memory issues
      let fileCount = 0;
      
      for (const item of tree.tree) {
        if (fileCount >= MAX_FILES) {
          Logger.warning(`Reached maximum file limit (${MAX_FILES}) for ${repo.full_name}`);
          break;
        }
        
        if (item.type === 'blob' && 
            codeFilePatterns.some(pattern => pattern.test(item.path)) &&
            item.size < 100000) { // Limit to 100KB files
          try {
            const { data: fileData } = await octokit.rest.repos.getContent({
              owner,
              repo: repoName,
              path: item.path
            });
            
            const content = Buffer.from(fileData.content, 'base64').toString('utf8');
            keyFiles[item.path] = content;
            fileCount++;
            
            // Extract package info
            if (item.path === 'package.json') {
              packageInfo.npm = JSON.parse(content);
            } else if (item.path === 'requirements.txt') {
              packageInfo.python = content;
            } else if (item.path === 'Cargo.toml') {
              packageInfo.rust = content;
            }
          } catch (error) {
            Logger.warning(`Could not read file ${item.path}`);
          }
        }
      }
      
      return { structure, keyFiles, packageInfo };
    } catch (error) {
      if (error.status === 404) {
        Logger.warning(`Repository ${repo.full_name} tree not found - may be empty or have no commits`);
      }
      Logger.error('Error getting repository data:', error);
      return { structure: [], keyFiles: {}, packageInfo: {} };
    }
  }

  async getCommitDetails(octokit, payload) {
    const owner = payload.repository.owner.login;
    const repo = payload.repository.name;
    
    const commits = [];
    const changedFilesMap = new Map();
    const fileContents = {};
    
    for (const commit of payload.commits) {
      try {
        commits.push({
          sha: commit.id, // the sha is the commit id
          message: commit.message,
          url: commit.url,
          author: commit.author,
          committer: commit.committer,
          timestamp: commit.timestamp,
        });

        // Log commit details for debugging
        Logger.info(`Processing commit ${commit.id.substring(0, 7)}: ${commit.message}`);
        Logger.info(`  Author: ${commit.author.name} <${commit.author.email}>`);
        Logger.info(`  Timestamp: ${commit.timestamp}`);
        Logger.info(`  Added: ${commit.added.length} files - ${JSON.stringify(commit.added)}`);
        Logger.info(`  Modified: ${commit.modified.length} files - ${JSON.stringify(commit.modified)}`);
        Logger.info(`  Removed: ${commit.removed.length} files - ${JSON.stringify(commit.removed)}`);
        Logger.info(`  URL: ${commit.url || 'N/A'}`);
        
        // Fetch full commit details to get file stats
        const { data: commitDetails } = await octokit.rest.repos.getCommit({
          owner,
          repo,
          ref: commit.id
        });
        
        // Process files with their actual stats
        // Handle renamed files as both deleted and added
        for (const file of commitDetails.files || []) {
          if (file.status === 'renamed') {
            // Add the previous filename as deleted
            changedFilesMap.set(file.previous_filename, {
              filename: file.previous_filename,
              status: 'removed',
              additions: 0,
              deletions: file.deletions,
              patch: null
            });
            
            // Add the new filename as added
            changedFilesMap.set(file.filename, {
              filename: file.filename,
              status: 'added',
              additions: file.additions,
              deletions: 0,
              patch: file.patch,
              previous_filename: file.previous_filename
            });
            
            Logger.info(`  Renamed file: ${file.previous_filename} -> ${file.filename}`);
          } else {
            changedFilesMap.set(file.filename, {
              filename: file.filename,
              status: file.status,
              additions: file.additions,
              deletions: file.deletions,
              patch: file.patch,
              previous_filename: file.previous_filename
            });
          }
          
          // Fetch content for added/modified files
          if (file.status === 'added' || file.status === 'modified' || file.status === 'renamed') {
            try {
              const { data: fileData } = await octokit.rest.repos.getContent({
                owner,
                repo,
                path: file.filename,
                ref: commit.id
              });
              fileContents[file.filename] = Buffer.from(fileData.content, 'base64').toString('utf8');
            } catch (error) {
              Logger.warning(`Could not read file ${file.filename}`);
            }
          }
          
          // Handle file removal (including previous filename for renames)
          if (file.status === 'removed') {
            delete fileContents[file.filename];
          } else if (file.status === 'renamed' && file.previous_filename) {
            delete fileContents[file.previous_filename];
          }
        }
      } catch (error) {
        Logger.error(`Error getting commit details for ${commit.id}:`, error);
      }
    }
    
    return {
      commits,
      changedFiles: Array.from(changedFilesMap.values()),
      fileContents
    };
  }


  /**
   * Commits documentation files to a separate branch and creates a PR
   * @param {Object} octokit - Authenticated Octokit instance
   * @param {Object} repo - Repository info
   * @param {Array} files - Files to commit
   * @param {string} commitMessage - Commit message
   * @param {Object} options - Additional options
   * @returns {Object} - { commitSha, pullRequestUrl, branchName }
   */
  async commitDocumentationFiles(octokit, repo, files, commitMessage, options = {}) {
    // Handle both formats: protobuf style (owner is string) and GitHub style (owner.login)
    const owner = typeof repo.owner === 'string' ? repo.owner : repo.owner?.login;
    const repoName = repo.name;
    const defaultBranch = repo.default_branch || repo.defaultBranch;
    
    // Branch configuration
    const docsBranchName = options.targetBranch || 'autodoc/docs';
    const prTitle = options.pullRequestTitle || '📚 AutoDoc: Documentation Update';
    const prBody = options.pullRequestBody || 
      'This PR contains automatically generated/updated documentation.\n\n' +
      '## Changes\n' +
      files.map(f => `- \`${f.path}\``).join('\n') + '\n\n' +
      '---\n' +
      '_Generated by [Autodoclyphia](https://github.com/apps/autodoclyphia) 🤖_';
    
    // Validate required fields
    if (!owner) {
      throw new Error(`Missing repository owner. Received: ${JSON.stringify(repo)}`);
    }
    if (!defaultBranch) {
      throw new Error(`Missing default branch for ${owner}/${repoName}. Received: ${JSON.stringify(repo)}`);
    }
    
    try {
      // 1. Get the default branch's latest commit SHA
      const { data: defaultRef } = await octokit.rest.git.getRef({
        owner,
        repo: repoName,
        ref: `heads/${defaultBranch}`
      });
      const baseSha = defaultRef.object.sha;
      
      // 2. Create or update the docs branch
      let branchExists = false;
      try {
        await octokit.rest.git.getRef({
          owner,
          repo: repoName,
          ref: `heads/${docsBranchName}`
        });
        branchExists = true;
        Logger.info(`Branch '${docsBranchName}' already exists`);
      } catch (error) {
        if (error.status === 404) {
          // Branch doesn't exist, create it from default branch
          Logger.info(`Creating branch '${docsBranchName}' from '${defaultBranch}'`);
          await octokit.rest.git.createRef({
            owner,
            repo: repoName,
            ref: `refs/heads/${docsBranchName}`,
            sha: baseSha
          });
          Logger.success(`Created branch '${docsBranchName}'`);
        } else {
          throw error;
        }
      }
      
      // 3. If branch exists, update it to latest default branch (rebase)
      if (branchExists) {
        Logger.info(`Updating branch '${docsBranchName}' to latest '${defaultBranch}'`);
        await octokit.rest.git.updateRef({
          owner,
          repo: repoName,
          ref: `heads/${docsBranchName}`,
          sha: baseSha,
          force: true
        });
      }
      
      // 4. Get the base commit for tree creation
      const { data: baseCommit } = await octokit.rest.git.getCommit({
        owner,
        repo: repoName,
        commit_sha: baseSha
      });
      
      // 5. Create blobs for all files
      const tree = [];
      for (const file of files) {
        const { data: blob } = await octokit.rest.git.createBlob({
          owner,
          repo: repoName,
          content: file.encoding === 'base64' ? file.content : Buffer.from(file.content).toString('base64'),
          encoding: 'base64'
        });
        
        tree.push({
          path: file.path,
          mode: '100644',
          type: 'blob',
          sha: blob.sha
        });
      }
      
      // 6. Create tree with new files
      const { data: newTree } = await octokit.rest.git.createTree({
        owner,
        repo: repoName,
        base_tree: baseCommit.tree.sha,
        tree
      });
      
      // 7. Create commit on docs branch
      const { data: newCommit } = await octokit.rest.git.createCommit({
        owner,
        repo: repoName,
        message: commitMessage,
        tree: newTree.sha,
        parents: [baseSha]
      });
      
      // 8. Update docs branch to point to new commit
      await octokit.rest.git.updateRef({
        owner,
        repo: repoName,
        ref: `heads/${docsBranchName}`,
        sha: newCommit.sha
      });
      
      Logger.success(`Committed ${files.length} files to '${docsBranchName}': ${newCommit.sha}`);
      
      // 9. Create or update Pull Request
      const prResult = await this.createOrUpdatePullRequest(octokit, {
        owner,
        repo: repoName,
        head: docsBranchName,
        base: defaultBranch,
        title: prTitle,
        body: prBody
      });
      
      return {
        commitSha: newCommit.sha,
        pullRequestUrl: prResult.html_url,
        pullRequestNumber: prResult.number,
        branchName: docsBranchName
      };
      
    } catch (error) {
      Logger.error('Error committing files:', error);
      throw error;
    }
  }

  /**
   * Creates a new PR or updates existing one for the same branch
   * @param {Object} octokit - Authenticated Octokit instance
   * @param {Object} params - PR parameters
   * @returns {Object} - Pull request data
   */
  async createOrUpdatePullRequest(octokit, { owner, repo, head, base, title, body }) {
    try {
      // Check if PR already exists for this branch
      const { data: existingPRs } = await octokit.rest.pulls.list({
        owner,
        repo,
        head: `${owner}:${head}`,
        base,
        state: 'open'
      });
      
      if (existingPRs.length > 0) {
        // Update existing PR
        const existingPR = existingPRs[0];
        Logger.info(`Updating existing PR #${existingPR.number}`);
        
        const { data: updatedPR } = await octokit.rest.pulls.update({
          owner,
          repo,
          pull_number: existingPR.number,
          title,
          body
        });
        
        // Add comment about the update
        await octokit.rest.issues.createComment({
          owner,
          repo,
          issue_number: existingPR.number,
          body: '🔄 Documentation has been updated with new changes.\n\nPlease review the latest changes.'
        });
        
        Logger.success(`Updated PR #${updatedPR.number}: ${updatedPR.html_url}`);
        return updatedPR;
      }
      
      // Create new PR
      const { data: newPR } = await octokit.rest.pulls.create({
        owner,
        repo,
        head,
        base,
        title,
        body
      });
      
      // Add labels if possible
      try {
        await octokit.rest.issues.addLabels({
          owner,
          repo,
          issue_number: newPR.number,
          labels: ['documentation', 'automated']
        });
      } catch (labelError) {
        // Labels might not exist, that's okay
        Logger.warning('Could not add labels to PR (labels may not exist)');
      }
      
      Logger.success(`Created PR #${newPR.number}: ${newPR.html_url}`);
      return newPR;
      
    } catch (error) {
      Logger.error('Error creating/updating PR:', error);
      throw error;
    }
  }

  async getCurrentReadmeFiles(octokit, repository) {
    const owner = repository.owner.login;
    const repo = repository.name;
    const readmeFiles = {};
    
    const readmePatterns = [
      /^README\.(md|txt|rst)$/i,
      /^docs\/README\.(md|txt|rst)$/i,
      /^.*\/README\.(md|txt|rst)$/i
    ];
    
    try {
      const { data: tree } = await octokit.rest.git.getTree({
        owner,
        repo,
        tree_sha: repository.default_branch,
        recursive: true
      });
      
      for (const item of tree.tree) {
        if (item.type === 'blob' && readmePatterns.some(pattern => pattern.test(item.path))) {
          try {
            const { data: fileData } = await octokit.rest.repos.getContent({
              owner,
              repo,
              path: item.path
            });
            
            readmeFiles[item.path] = Buffer.from(fileData.content, 'base64').toString('utf8');
          } catch (error) {
            Logger.warning(`Could not read README file ${item.path}`);
          }
        }
      }
      
      return readmeFiles;
    } catch (error) {
      // Handle 404 when repo is empty or has no tree
      if (error.status === 404) {
        Logger.warning(`Repository ${repo} tree not found - may be empty`);
        return {};
      }
      Logger.error('Error getting current README files:', error);
      return {};
    }
  }

}

export default new GitHubService();