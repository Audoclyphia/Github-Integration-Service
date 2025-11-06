import githubService from './githubService.js';
import aiService from './aiService.js';
import Logger from '../utils/logger.js';

class DocumentationService {
  async initializeProject(octokit, repo, installationId) {
    Logger.processing(`Initializing documentation for ${repo.full_name}`);
    
    try {
      const repoData = await githubService.getRepositoryData(octokit, repo);
      
      // Check if repository has any data
      if (!repoData.structure || repoData.structure.length === 0) {
        Logger.warning(`Repository ${repo.full_name} is empty or has no analyzable content`);
        return false;
      }

      const payload = {
        event_type: 'initialization',
        repository: {
          name: repo.name,
          full_name: repo.full_name,
          description: repo.description,
          language: repo.language,
          topics: repo.topics,
          default_branch: repo.default_branch,
          size: repo.size,
          created_at: repo.created_at,
          updated_at: repo.updated_at
        },
        structure: repoData.structure,
        key_files: repoData.keyFiles,
        package_info: repoData.packageInfo,
        installation_id: installationId
      };
      
      const aiResponse = await aiService.sendToAI('/initialize', payload);
      
      if (aiResponse.success && aiResponse.files?.length > 0) {
        await githubService.commitDocumentationFiles(
          octokit, 
          repo, 
          aiResponse.files, 
          'Initialize project documentation'
        );
        Logger.success(`Documentation initialized for ${repo.full_name}`);
        return true;
      }
      
      Logger.warning(`No documentation files generated for ${repo.full_name}`);
      return false;
    } catch (error) {
      Logger.error(`Failed to initialize documentation for ${repo.full_name}:`, error);
      return false;
    }
  }

  async updateDocumentation(octokit, payload) {
    Logger.processing(`Updating documentation for ${payload.repository.full_name}`);
    
    try {
      const commitData = await githubService.getCommitDetails(octokit, payload);
      const currentReadmeFiles = await githubService.getCurrentReadmeFiles(octokit, payload.repository);
      
      const updatePayload = {
        event_type: 'push',
        repository: {
          name: payload.repository.name,
          full_name: payload.repository.full_name,
          description: payload.repository.description,
          language: payload.repository.language,
          default_branch: payload.repository.default_branch
        },
        commits: commitData.commits,
        changed_files: commitData.changedFiles,
        file_contents: commitData.fileContents,
        current_readme_files: currentReadmeFiles,
        installation_id: payload.installation.id
      };
      
      const aiResponse = await aiService.sendToAI('/update', updatePayload);
      
      if (aiResponse.success && aiResponse.files?.length > 0) {
        await githubService.commitDocumentationFiles(
          octokit,
          payload.repository,
          aiResponse.files,
          '📝 Update documentation based on recent changes'
        );
        Logger.success(`Documentation updated for ${payload.repository.full_name}`);
        return true;
      }
      
      Logger.warning(`No documentation updates generated for ${payload.repository.full_name}`);
      return false;
    } catch (error) {
      Logger.error(`Failed to update documentation for ${payload.repository.full_name}:`, error);
      return false;
    }
  }

}

export default new DocumentationService();