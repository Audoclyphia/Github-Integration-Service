import { Octokit } from '@octokit/rest';
import { createAppAuth } from '@octokit/auth-app';
import fs from 'fs';
import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';
import { url } from 'inspector';
import { createIgnoreMatcher } from './ignoreService.js';

class GitHubService {
  constructor() {
    const privateKey = config.githubPrivateKey;
    this.auth = createAppAuth({
      appId: config.githubAppId,
      privateKey: privateKey,
    });
  }

  /**
   * Helper method to retry operations with exponential backoff
   * @param {Function} operation - Async operation to retry
   * @param {Object} options - Retry options
   * @param {number} options.maxRetries - Maximum number of retries (default: 3)
   * @param {number} options.initialDelayMs - Initial delay in ms (default: 1000)
   * @param {string} options.operationName - Name of operation for logging (default: "operation")
   * @returns {Promise<any>} - Result of the operation
   */
  async retryWithBackoff(operation, { maxRetries = 3, initialDelayMs = 1000, operationName = 'operation' } = {}) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        // Check if it's a transient network error
        const isTransientError = 
          error.message?.includes('timeout') ||
          error.message?.includes('ETIMEDOUT') ||
          error.message?.includes('ECONNRESET') ||
          error.message?.includes('fetch failed') ||
          error.message?.includes('Connect Timeout') ||
          error.code === 'ETIMEDOUT' ||
          error.code === 'ECONNRESET' ||
          error.status >= 500;

        if (!isTransientError || attempt === maxRetries) {
          throw error; // Not retryable or max retries reached
        }

        const delayMs = initialDelayMs * Math.pow(2, attempt); // Exponential backoff
        Logger.warning(`${operationName} failed (attempt ${attempt + 1}/${maxRetries + 1}), retrying in ${delayMs}ms...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
  }


  async getPullRequestCodeFiles(octokit, payload, options = {}) {
    const owner = payload.repository.owner.login;
    const repo = payload.repository.name;
    const prNumber = payload.pull_request.number;
    const maxFiles = Number.isFinite(options.maxFiles) ? Number(options.maxFiles) : null;
    const ref =
      payload.pull_request.merge_commit_sha ||
      payload.pull_request.base?.sha ||
      payload.repository.default_branch;

    const codeFilePatterns = [
      /\.(js|jsx|ts|tsx|mjs|cjs)$/i,
      /\.(py|pyw)$/i,
      /\.(java|kt|scala)$/i,
      /\.(c|cpp|cc|cxx|h|hpp)$/i,
      /\.(cs|vb)$/i,
      /\.(php|rb|go|rs|swift)$/i,
      /\.(html|css|scss|sass|less)$/i,
      /\.(sql|sh|bat|ps1)$/i,
      /\.(vue|svelte)$/i,
      /\.(proto|graphql|gql)$/i
    ];

    const fileContents = {};

    try {
      const files = [];
      let page = 1;

      while (true) {
        const { data } = await octokit.rest.pulls.listFiles({
          owner,
          repo,
          pull_number: prNumber,
          per_page: 100,
          page
        });

        if (!data || data.length === 0) {
          break;
        }

        files.push(...data);
        page += 1;
      }

      const codeFileCandidates = files.filter(
        (file) =>
          file.status !== 'removed' &&
          codeFilePatterns.some((pattern) => pattern.test(file.filename))
      );

      // Ignore filter
      // Fetch .audocignore at the merge commit ref so the post-merge state applies.
      const isIgnored = await createIgnoreMatcher(octokit, owner, repo, ref);
      const candidates = codeFileCandidates.filter(
        (file) => !isIgnored(file.filename)
      );

      if (codeFileCandidates.length !== candidates.length) {
        Logger.info(
          `[ignoreService] PR #${prNumber}: excluded ${codeFileCandidates.length - candidates.length} file(s) via ignore rules`
        );
      }

      const limitedCandidates = maxFiles ? candidates.slice(0, maxFiles) : candidates;

      if (maxFiles && candidates.length > maxFiles) {
        Logger.warning(
          `PR code file scan for ${payload.repository.full_name} capped at ${maxFiles}/${candidates.length} files`
        );
      }

      const fetchTasks = limitedCandidates.map((file) => async () => {
        try {
          const { data: contentData } = await octokit.rest.repos.getContent({
            owner,
            repo,
            path: file.filename,
            ref
          });

          fileContents[file.filename] = Buffer.from(contentData.content, 'base64').toString('utf8');
        } catch (error) {
          Logger.warning(`Could not read PR code file ${file.filename}`);
        }
      });

      const concurrencyLimit = 10;
      for (let i = 0; i < fetchTasks.length; i += concurrencyLimit) {
        const batch = fetchTasks.slice(i, i + concurrencyLimit);
        await Promise.all(batch.map((task) => task()));
      }

      return fileContents;
    } catch (error) {
      Logger.error('Error getting PR code files:', error);
      return {};
    }
  }

  async getPullRequestDocumentationFiles(octokit, payload) {
    const owner = payload.repository.owner.login;
    const repo = payload.repository.name;
    const prNumber = payload.pull_request.number;
    const ref =
      payload.pull_request.merge_commit_sha ||
      payload.pull_request.base?.sha ||
      payload.repository.default_branch;

    const docFilePatterns = [
      /^README\.(md|txt|rst)$/i,
      /^CHANGELOG\.(md|txt|rst)$/i,
      /\.md$/i,
      /\.rst$/i,
      /\.txt$/i,
      /\.mdx$/i,
      /\.mmd$/i,
      /\.yaml$/i
    ];

    const fileContents = {};

    try {
      const files = [];
      let page = 1;

      while (true) {
        const { data } = await octokit.rest.pulls.listFiles({
          owner,
          repo,
          pull_number: prNumber,
          per_page: 100,
          page
        });

        if (!data || data.length === 0) {
          break;
        }

        files.push(...data);
        page += 1;
      }

      const docFileCandidates = files.filter(
        (file) =>
          file.status !== 'removed' &&
          docFilePatterns.some((pattern) => pattern.test(file.filename))
      );

      const fetchTasks = docFileCandidates.map((file) => async () => {
        try {
          const { data: contentData } = await octokit.rest.repos.getContent({
            owner,
            repo,
            path: file.filename,
            ref
          });

          fileContents[file.filename] = Buffer.from(contentData.content, 'base64').toString('utf8');
        } catch (error) {
          Logger.warning(`Could not read PR doc file ${file.filename}`);
        }
      });

      const concurrencyLimit = 10;
      for (let i = 0; i < fetchTasks.length; i += concurrencyLimit) {
        const batch = fetchTasks.slice(i, i + concurrencyLimit);
        await Promise.all(batch.map((task) => task()));
      }

      return fileContents;
    } catch (error) {
      Logger.error('Error getting PR doc files:', error);
      return {};
    }
  }

  async getOctokit(installationId) {
    return this.retryWithBackoff(async () => {
      const { token } = await this.auth({
        type: 'installation',
        installationId: installationId,
      });
      return new Octokit({ 
        auth: token,
        request: {
          timeout: 30000, // Increase timeout to 30 seconds
          retries: 3      // Add retry attempts
        },
        // Use newer API version to eliminate deprecation warnings
        version: '2022-11-28'
      });
    }, {
      maxRetries: 3,
      initialDelayMs: 1000,
      operationName: 'GitHub authentication'
    });
  }

  async getRepositoryData(octokit, repo) {
    // Installation payload repos are thin: { id, node_id, name, full_name, private }
    // Fetch full repo data if owner is missing
    if (!repo.owner?.login) {
      const [owner, repoName] = repo.full_name.split('/');
      const { data: fullRepo } = await octokit.rest.repos.get({ owner, repo: repoName });
      repo = fullRepo;
    }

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
        tree_sha: `heads/${repo.default_branch}`,
        recursive: true
      });

      // Fetch and compile .audocignore (+ defaults) once per repository.
      // Use default_branch as the ref so we always read the current ignore file.
      const isIgnored = await createIgnoreMatcher(
        octokit, owner, repoName, repo.default_branch
      );

      // Apply ignore filter to the full tree before classification.
      // structure is what gets sent to the multi-agent as FileStructure[].
      const filteredTree = tree.tree.filter((item) => !isIgnored(item.path));
      
      const structure = filteredTree.map(item => ({
        path: item.path,
        type: item.type,
        size: item.size
      }));

      // Logging the excluded ignored files
      const excludedCount = tree.tree.length - filteredTree.length;
      if (excludedCount > 0) {
        Logger.info(
          `[ignoreService] ${owner}/${repoName}: excluded ${excludedCount}/${tree.tree.length} paths via ignore rules`
        );
      }
      
      // Separate key files (configs, manifests) from sample code files
      const keyFilePatterns = [
        /(^|\/)package\.json$/,
        /(^|\/)requirements\.txt$/,
        /(^|\/)Cargo\.toml$/,
        /(^|\/)pom\.xml$/,
        /(^|\/)build\.gradle(\.kts)?$/,
        /(^|\/)\.gitignore$/,
        /(^|\/)LICENSE/i,
        /(^|\/)Dockerfile$/i,
        /(^|\/)docker-compose\.(yml|yaml)$/i
      ];
      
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
        /^.*\.(yml|yaml|json|xml)$/i, // Config files
        /^.*\.(md|markdown|rst)$/i,   // Documentation files
        /^.*\.(mdx|adoc|rst|txt|log|env|cfg|conf|config)$/i, // More documentation
      ];
      
      const keyFiles = {};
      const sampleFiles = {};
      const packageInfo = {};
      
      // Size tracking to prevent exceeding RabbitMQ's 8MB message limit
      // Use 6MB as safe limit to account for protobuf serialization overhead
      const MAX_TOTAL_SIZE_BYTES = 6 * 1024 * 1024; 
      let totalContentSize = 0;
      
      // Limit sample files to prevent excessive fetching
      const MAX_SAMPLE_FILES = 100;
      let sampleFileCount = 0;
      
      const fetchTasks = [];
      
      for (const item of filteredTree) {
        if (item.type !== 'blob' || item.size >= 100000) continue; // Skip non-blobs and files > 100KB
        
        const isKeyFile = keyFilePatterns.some(pattern => pattern.test(item.path));
        const isSampleFile = !isKeyFile && codeFilePatterns.some(pattern => pattern.test(item.path));
        
        if (isKeyFile) {
          fetchTasks.push(async () => {
            try {
              const { data: fileData } = await octokit.rest.repos.getContent({
                owner,
                repo: repoName,
                path: item.path
              });
              const content = Buffer.from(fileData.content, 'base64').toString('utf8');
              
              // Check size after fetching to ensure accuracy
              if (totalContentSize + content.length < MAX_TOTAL_SIZE_BYTES) {
                keyFiles[item.path] = content;
                totalContentSize += content.length;
              } else {
                Logger.warning(`Skipping key file ${item.path} due to size limit (${totalContentSize}/${MAX_TOTAL_SIZE_BYTES} bytes)`);
              }
            } catch (error) {
              Logger.error(`Error fetching key file ${item.path}:`, error);
            }
          });
        } else if (isSampleFile) {
          // Stop if we've hit the count limit
          if (sampleFileCount >= MAX_SAMPLE_FILES) {
            continue;
          }
          
          fetchTasks.push(async () => {
            try {
              const { data: fileData } = await octokit.rest.repos.getContent({
                owner,
                repo: repoName,
                path: item.path
              });
              const content = Buffer.from(fileData.content, 'base64').toString('utf8');
              
              // Check size after fetching to ensure accuracy
              if (totalContentSize + content.length < MAX_TOTAL_SIZE_BYTES) {
                sampleFiles[item.path] = content;
                totalContentSize += content.length;
                sampleFileCount++;
              } else {
                Logger.info(`Stopped fetching sample files at ${sampleFileCount} due to size limit (${totalContentSize}/${MAX_TOTAL_SIZE_BYTES} bytes)`);
              }
            } catch (error) {
              Logger.error(`Error fetching sample file ${item.path}:`, error);
            }
          });
        }
      }
      
      // Execute tasks with concurrency limit of 10
      const concurrencyLimit = 10;
      for (let i = 0; i < fetchTasks.length; i += concurrencyLimit) {
        const batch = fetchTasks.slice(i, i + concurrencyLimit);
        await Promise.all(batch.map(task => task()));
      }

      Logger.info(`Fetched ${Object.keys(keyFiles).length} key files and ${Object.keys(sampleFiles).length} sample files (${(totalContentSize / 1024 / 1024).toFixed(2)} MB total)`);

      // Populate packageInfo from key files (if present)
      try {
        for (const [filePath, content] of Object.entries(keyFiles)) {
          if (filePath.endsWith('package.json')) {
            try {
              packageInfo.npm = JSON.parse(content);
            } catch (parseError) {
              Logger.error(`Error parsing package.json at ${filePath}:`, parseError);
            }
          } else if (filePath.endsWith('requirements.txt')) {
            const requirements = content
              .split('\n')
              .map(line => line.trim())
              .filter(line => line && !line.startsWith('#'));
            packageInfo.pip = requirements;
          } else if (filePath.endsWith('Cargo.toml')) {
            // Store raw Cargo.toml content; parsing TOML would require an additional dependency
            packageInfo.cargo = content;
          }
        }
      } catch (infoError) {
        Logger.error('Error populating packageInfo from key files:', infoError);
      }
      return { structure, keyFiles, sampleFiles, packageInfo };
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
    const afterSha = payload.after; // The final state of the push
    
    const commits = [];
    const changedFilesMap = new Map();
    const fileContents = {};
    
    // 1. Aggregate all file changes across all commits in the push
    for (const commit of payload.commits) {
      commits.push({
        sha: commit.id,
        message: commit.message,
        url: commit.url,
        author: commit.author,
        committer: commit.committer,
        timestamp: commit.timestamp,
      });

      // Log commit details for debugging
      Logger.info(`Processing commit ${commit.id.substring(0, 7)}: ${commit.message}`);
      
      // Process added files
      for (const filename of commit.added || []) {
        changedFilesMap.set(filename, {
          filename,
          status: 'added',
          additions: 0, // We don't have exact line counts without Compare API, but that's okay for docs
          deletions: 0
        });
      }
      
      // Process modified files
      for (const filename of commit.modified || []) {
        // If it was added in a previous commit in this push, keep it as 'added'
        const existing = changedFilesMap.get(filename);
        if (!existing || existing.status !== 'added') {
          changedFilesMap.set(filename, {
            filename,
            status: 'modified',
            additions: 0,
            deletions: 0
          });
        }
      }
      
      // Process removed files
      for (const filename of commit.removed || []) {
        changedFilesMap.set(filename, {
          filename,
          status: 'removed',
          additions: 0,
          deletions: 0
        });
      }
    }

    // Ignore filter
    // Fetch .audocignore at the final commit SHA (afterSha) so that
    // if the ignore file itself was changed in this push, the new rules apply.
    const isIgnored = await createIgnoreMatcher(
      octokit, owner, repo, afterSha
    );

    // Remove ignored paths from changedFilesMap entirely.
    // They will still appear in changedFiles[] as FileChange messages
    // (so the agent knows these files changed) but their content won't be fetched.
    for (const filename of changedFilesMap.keys()) {
      if (isIgnored(filename)) {
        changedFilesMap.delete(filename);
        Logger.info(`[ignoreService] Skipping ignored changed file: ${filename}`);
      }
    }
    
    // 2. Fetch file contents concurrently for the final state
    const fetchTasks = [];
    
    for (const [filename, fileData] of changedFilesMap.entries()) {
      if (fileData.status === 'added' || fileData.status === 'modified') {
        fetchTasks.push(async () => {
          try {
            const { data: contentData } = await octokit.rest.repos.getContent({
              owner,
              repo,
              path: filename,
              ref: afterSha // Fetch the version from the final commit of the push
            });
            fileContents[filename] = Buffer.from(contentData.content, 'base64').toString('utf8');
          } catch (error) {
            Logger.warning(`Could not read file ${filename} at ${afterSha}`);
          }
        });
      }
    }
    
    // Execute tasks with concurrency limit of 10
    const concurrencyLimit = 10;
    for (let i = 0; i < fetchTasks.length; i += concurrencyLimit) {
      const batch = fetchTasks.slice(i, i + concurrencyLimit);
      await Promise.all(batch.map(task => task()));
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
    const defaultBranch = repo.default_branch;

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
      let baseSha = defaultRef.object.sha;

      // 2. Ensure docs branch exists (create if missing)
      let branchExists = false;
      try {
        const { data: branchRef } = await octokit.rest.git.getRef({
          owner,
          repo: repoName,
          ref: `heads/${docsBranchName}`
        });
        branchExists = true;
        
        if (options.appendCommit) {
          baseSha = branchRef.object.sha;
          Logger.info(`Branch '${docsBranchName}' exists. Appending to existing commit: ${baseSha}`);
        } else {
          Logger.info(`Branch '${docsBranchName}' already exists`);
        }
      } catch (error) {
        if (error.status === 404) {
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

      // 3. If branch exists and we are not appending, fast‑forward it to the latest default branch
      if (branchExists && !options.appendCommit) {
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

      // 5. Create blobs for files – skip directories or empty placeholder files
      // GitHub automatically creates parent directories when you add files with paths containing '/'
      const treeEntries = [];
      for (const file of files) {
        // Guard: only process real file blobs with valid paths
        if (!file.path || typeof file.path !== 'string') {
          Logger.warning(`Skipping file with invalid path: ${JSON.stringify(file.path)}`);
          continue;
        }
        
        // Skip entries that look like directories
        if (file.path.endsWith('/')) {
          Logger.info(`Skipping directory entry with trailing slash: '${file.path}'`);
          continue;
        }
        
        // Skip entries with no content (likely directory placeholders)
        if (file.content === undefined || file.content === null || file.content === '') {
          Logger.info(`Skipping empty file/directory placeholder: '${file.path}'`);
          continue;
        }
        
        const contentBase64 = file.encoding === 'base64'
          ? file.content
          : Buffer.from(file.content ||  '').toString('base64');
        const { data: blob } = await octokit.rest.git.createBlob({
          owner,
          repo: repoName,
          content: contentBase64,
          encoding: 'base64'
        });
        treeEntries.push({
          path: file.path,
          mode: '100644',
          type: 'blob',
          sha: blob.sha
        });
      }

      // 6. Create a new tree based on the base tree
      const { data: newTree } = await octokit.rest.git.createTree({
        owner,
        repo: repoName,
        base_tree: baseCommit.tree.sha,
        tree: treeEntries
      });
      
      // 7. Commit the new tree
      const { data: newCommit } = await octokit.rest.git.createCommit({
        owner,
        repo: repoName,
        message: commitMessage,
        tree: newTree.sha,
        parents: [baseSha]
      });

      // 8. Point docs branch at the new commit
      await octokit.rest.git.updateRef({
        owner,
        repo: repoName,
        ref: `heads/${docsBranchName}`,
        sha: newCommit.sha,
        force: true
      });

      Logger.success(`Committed ${treeEntries.length} files to '${docsBranchName}': ${newCommit.sha}`);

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

  async getCurrentReadmeFiles(octokit, repository, branch = null) {
    const owner = repository.owner.login;
    const repo = repository.name;
    const docFiles = {};
    
    // Patterns for all documentation files the agent might need for feedback
    const docPatterns = [
      // README files
      /^README\.(md|txt|rst)$/i,
      /^docs\/README\.(md|txt|rst)$/i,
      /^.*\/README\.(md|txt|rst)$/i,
      // Architecture docs
      /^ARCHITECTURE\.md$/i,
      /^docs\/ARCHITECTURE\.md$/i,
      // Contributing docs
      /^CONTRIBUTING\.md$/i,
      /^docs\/CONTRIBUTING\.md$/i,
      // API documentation
      /^(?:.*\/)?api_documentation\.yaml$/i,
      /^(?:.*\/)?openapi\.yaml$/i,
      /^(?:.*\/)?swagger\.yaml$/i,
      // Diagram files
      /^.*\.mmd$/i,
      /^.*\.puml$/i,
      /^.*\.plantuml$/i,
      // Other markdown docs in docs/
      /^docs\/.*\.md$/i
    ];
    
    try {
      const treeSha = branch ? `heads/${branch}` : `heads/${repository.default_branch}`;
      const { data: tree } = await octokit.rest.git.getTree({
        owner,
        repo,
        tree_sha: treeSha,
        recursive: true
      });
      
      for (const item of tree.tree) {
        if (item.type === 'blob' && docPatterns.some(pattern => pattern.test(item.path))) {
          try {
            const { data: fileData } = await octokit.rest.repos.getContent({
              owner,
              repo,
              path: item.path,
              ref: branch || undefined
            });
            
            docFiles[item.path] = Buffer.from(fileData.content, 'base64').toString('utf8');
          } catch (error) {
            Logger.warning(`Could not read doc file ${item.path}`);
          }
        }
      }
      
      Logger.info(`Fetched ${Object.keys(docFiles).length} documentation files from branch '${branch || repository.default_branch}'`);
      return docFiles;
    } catch (error) {
      // Handle 404 when repo is empty or has no tree
      if (error.status === 404) {
        Logger.warning(`Repository ${repo} tree not found (branch: ${branch || repository.default_branch}) - may be empty`);
        return {};
      }
      Logger.error('Error getting current documentation files:', error);
      return {};
    }
  }

}

export default new GitHubService();