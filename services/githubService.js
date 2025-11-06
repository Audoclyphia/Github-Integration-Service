import { Octokit } from '@octokit/rest';
import { createAppAuth } from '@octokit/auth-app';
import fs from 'fs';
import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';

class GitHubService {
  constructor() {
    const privateKey = fs.readFileSync(config.githubPrivateKeyPath, 'utf8');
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
      
      for (const item of tree.tree) {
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
    const changedFiles = new Set();
    const fileContents = {};
    
    for (const commit of payload.commits) {
      try {
        commits.push({
          id: commit.id,
          message: commit.message,
          author: commit.author,
          timestamp: commit.timestamp,
          added: commit.added,
          modified: commit.modified,
          removed: commit.removed
        });

        // Log commit details for debugging
        Logger.info(`Processing commit ${commit.id.substring(0, 7)}: ${commit.message}`);
        Logger.info(`  Author: ${commit.author.name} <${commit.author.email}>`);
        Logger.info(`  Timestamp: ${commit.timestamp}`);
        Logger.info(`  Added: ${commit.added.length} files - ${JSON.stringify(commit.added)}`);
        Logger.info(`  Modified: ${commit.modified.length} files - ${JSON.stringify(commit.modified)}`);
        Logger.info(`  Removed: ${commit.removed.length} files - ${JSON.stringify(commit.removed)}`);
        Logger.info(`  URL: ${commit.url || 'N/A'}`);
        
        [...commit.added, ...commit.modified].forEach(file => changedFiles.add(file));
        
        // Getting the content of all the files in the commit
        for (const filePath of [...commit.added, ...commit.modified]) {
          // if (filePath.length > 100 || changedFiles.size > 20) continue;
          
          try {
            const { data: fileData } = await octokit.rest.repos.getContent({
              owner,
              repo,
              path: filePath,
              ref: commit.id
            });
            
            Logger.info(` File: ${filePath} diff: additions: ${fileData.additions} ---- deletions: ${fileData.deletions}`);

            if (fileData.size < 50000) {
              fileContents[filePath] = Buffer.from(fileData.content, 'base64').toString('utf8');
            }
          } catch (error) {
            Logger.warning(`Could not read file ${filePath}`);
          }
        }
      } catch (error) {
        Logger.error(`Error getting commit details for ${commit.id}:`, error);
      }
    }
    
    return {
      commits,
      changedFiles: Array.from(changedFiles),
      fileContents
    };
  }


  async commitDocumentationFiles(octokit, repo, files, commitMessage) {
    const owner = repo.owner.login;
    const repoName = repo.name;
    const branch = repo.default_branch;
    
    try {
      const { data: ref } = await octokit.rest.git.getRef({
        owner,
        repo: repoName,
        ref: `heads/${branch}`
      });
      
      const { data: commit } = await octokit.rest.git.getCommit({
        owner,
        repo: repoName,
        commit_sha: ref.object.sha
      });
      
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
      
      const { data: newTree } = await octokit.rest.git.createTree({
        owner,
        repo: repoName,
        base_tree: commit.tree.sha,
        tree
      });
      
      const { data: newCommit } = await octokit.rest.git.createCommit({
        owner,
        repo: repoName,
        message: commitMessage,
        tree: newTree.sha,
        parents: [ref.object.sha]
      });
      
      await octokit.rest.git.updateRef({
        owner,
        repo: repoName,
        ref: `heads/${branch}`,
        sha: newCommit.sha
      });
      
      Logger.success(`Committed ${files.length} files: ${newCommit.sha}`);
      return newCommit.sha;
    } catch (error) {
      Logger.error('Error committing files:', error);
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
      Logger.error('Error getting current README files:', error);
      return {};
    }
  }

}

export default new GitHubService();