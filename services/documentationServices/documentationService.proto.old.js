// Proto-adapted Documentation Service
// import { DocumentationServiceClient } from '../generated/documentation_service_grpc_pb.js';
import {
  InitializeTask,
  UpdateTask,
  TaskWrapper,
  TaskResult,
  TaskMetadata,
  Repository,
  DocumentationConfig,
  Installation,
  FileStructure,
  FileContent,
  FileChange,
  ReadmeFile,
  PackageInfo,
  Commit,
  OutputFormat,
  DocumentationType,
  TaskType
} from '../../generated/documentation_service_pb.js';
import { Timestamp } from 'google-protobuf/google/protobuf/timestamp_pb.js';
import githubService from '../githubService.js';
import crypto from 'crypto';
import mqService from '../mqService.js';
import Logger from '../../utils/logger.js';

class ProtoDocumentationService {
    
    // ----------------------------------------------------------------
    // PRODUCER: Convert to Protobuf and Publish
    // ----------------------------------------------------------------

    async initializeProject(octokit, repo, installationId) {
        Logger.processing(`Preparing initialization data for ${repo.full_name}`);
        
        try {
        // 1. Fetch Data
        const repoData = await githubService.getRepositoryData(octokit, repo);
        
        if (!repoData.structure || repoData.structure.length === 0) {
            Logger.warning(`Repository ${repo.full_name} is empty or has no analyzable content`);
            return false;
        }

        // 2. Create Protobuf Task
        const task = new InitializeTask();
        const metadata = new TaskMetadata();
        
        metadata.setTaskId(`init_${Date.now()}_${repo.id}`);
        metadata.setCorrelationId(crypto.randomUUID());
        metadata.setTaskType(TaskType.INITIALIZE);
        metadata.setSourceService('documentation-service');
        metadata.setCreatedAt(Timestamp.fromDate(new Date()));
        metadata.setPriority(5);
        
        task.setMetadata(metadata);
        
        // Set repository
        const repository = this.createRepositoryProto(repo);
        task.setRepository(repository);
        
        // Set installation
        const installation = new Installation();
        installation.setId(installationId);
        task.setInstallation(installation);
        
        // Set structure (convert to protobuf)
        const structureList = repoData.structure.map(file => {
            const struct = new FileStructure();
            struct.setPath(file.path);
            struct.setType(file.type === 'dir' ? FileStructure.FileType.DIRECTORY : FileStructure.FileType.FILE);
            if (file.sha) struct.setSha(file.sha);
            if (file.size) struct.setSize(file.size);
            if (file.language) struct.setLanguage(file.language);
            return struct;
        });
        task.setStructureList(structureList);
        
        // Set key files
        const keyFilesList = repoData.keyFiles.map(file => {
            const fileContent = new FileContent();
            fileContent.setPath(file.path);
            fileContent.setContent(file.content || '');
            fileContent.setEncoding('utf-8');
            return fileContent;
        });
        task.setKeyFilesList(keyFilesList);
        
        // Set package info if available
        if (repoData.packageInfo) {
          const packageInfo = this.createPackageInfoProto(repoData.packageInfo);
          if (packageInfo) {
            task.setPackageInfo(packageInfo);
          }
        }
        
        // Set default config
        const config = this.createDefaultConfig();
        task.setConfig(config);
        
        // 3. Wrap in TaskWrapper
        const wrapper = new TaskWrapper();
        wrapper.setInitializeTask(task);
        wrapper.setRetryCount(0);
        wrapper.setFirstAttemptAt(Timestamp.fromDate(new Date()));
        
        // 4. Publish to RabbitMQ
        const serialized = wrapper.serializeBinary();
        await mqService.publishTask(serialized, {
            contentType: 'application/x-protobuf',
            headers: {
            'proto-schema': 'documentation.TaskWrapper',
            'task-type': 'INITIALIZE',
            'repository': repo.full_name,
            'correlation-id': metadata.getCorrelationId()
            }
        });
        
        Logger.success(`Initialization task queued for ${repo.full_name} [${metadata.getTaskId()}]`);
        
        // Return task info for tracking
        return {
            taskId: metadata.getTaskId(),
            correlationId: metadata.getCorrelationId(),
            estimatedTime: '2-5 minutes'
        };
        
        } catch (error) {
            Logger.error(`Failed to queue initialization for ${repo.full_name}:`, error);
            throw error;
        }
    }

    async updateDocumentation(octokit, payload) {
        Logger.processing(`Preparing update data for ${payload.repository.full_name}`);
        
        try {
            // 1. Fetch Data
            const commitData = await githubService.getCommitDetails(octokit, payload);
            const currentReadmeFiles = await githubService.getCurrentReadmeFiles(octokit, payload.repository);
            
            // 2. Create Protobuf Task
            const task = new UpdateTask();
            const metadata = new TaskMetadata();
            
            metadata.setTaskId(`update_${Date.now()}_${payload.repository.id}`);
            metadata.setCorrelationId(crypto.randomUUID());
            metadata.setTaskType(TaskType.UPDATE);
            metadata.setSourceService('documentation-service');
            metadata.setCreatedAt(Timestamp.fromDate(new Date()));
            metadata.setPriority(7); // Higher priority for updates
            
            task.setMetadata(metadata);
            
            // Set repository
            const repository = this.createRepositoryProto(payload.repository);
            task.setRepository(repository);
            
            // Set installation
            const installation = new Installation();
            installation.setId(payload.installation.id);
            task.setInstallation(installation);
            
            // Set commits
            const commitsList = commitData.commits.map(commit => {
                const c = new Commit();
                c.setSha(commit.sha);
                c.setMessage(commit.commit.message);
                // ... set other commit fields
                return c;
            });
            task.setCommitsList(commitsList);
            
            // Set changed files
            const changedFilesList = commitData.changedFiles.map(file => {
                const fc = new FileChange();
                fc.setFilename(file.filename);
                fc.setStatus(this.mapChangeStatus(file.status));
                fc.setAdditions(file.additions || 0);
                fc.setDeletions(file.deletions || 0);
                if (file.patch) fc.setPatch(file.patch);
                return fc;
            });
            task.setChangedFilesList(changedFilesList);
            
            // Set file contents
            const fileContentsMap = task.getFileContentsMap();
            Object.entries(commitData.fileContents).forEach(([path, content]) => {
                const fc = new FileContent();
                fc.setPath(path);
                fc.setContent(content);
                fc.setEncoding('utf-8');
                fileContentsMap.set(path, fc);
            });
            
            // Set current readme files
            const readmeFilesList = currentReadmeFiles.map(file => {
                const rf = new ReadmeFile();
                rf.setPath(file.path);
                rf.setContent(file.content);
                rf.setLanguage('markdown');
                rf.setAutoGenerated(file.autoGenerated || false);
                return rf;
            });
            task.setCurrentReadmeFilesList(readmeFilesList);
            
            // 3. Wrap and publish
            const wrapper = new TaskWrapper();
            wrapper.setUpdateTask(task);
            wrapper.setRetryCount(0);
            
            const serialized = wrapper.serializeBinary();
            await mqService.publishTask(serialized, {
                contentType: 'application/x-protobuf',
                headers: {
                'proto-schema': 'documentation.TaskWrapper',
                'task-type': 'UPDATE',
                'repository': payload.repository.full_name,
                'commit-sha': commitData.commits[0]?.sha
                }
            });
            
            Logger.success(`Update task queued for ${payload.repository.full_name}`);
            return {
                taskId: metadata.getTaskId(),
                correlationId: metadata.getCorrelationId()
            };
        
        } catch (error) {
        Logger.error(`Failed to queue update for ${payload.repository.full_name}:`, error);
        throw error;
        }
    }

    // ----------------------------------------------------------------
    // CONSUMER: Handle Results from AI Worker
    // ----------------------------------------------------------------

    async handleTaskResult(serializedResult) {
        try {
        // Deserialize protobuf
        const result = TaskResult.deserializeBinary(serializedResult);
        
        Logger.processing(`Processing result for task ${result.getTaskId()}`);
        
        switch (result.getStatus()) {
            case TaskResult.TaskStatus.SUCCESS:
            case TaskResult.TaskStatus.PARTIAL_SUCCESS:
            await this.finalizeDocumentation(result);
            break;
            
            case TaskResult.TaskStatus.FAILED:
            await this.handleTaskFailure(result);
            break;
            
            case TaskResult.TaskStatus.TIMEOUT:
            await this.handleTaskTimeout(result);
            break;
        }
        
        // Acknowledge the message
        return true;
        
        } catch (error) {
        Logger.error('Failed to process task result:', error);
        // Don't acknowledge, let it go to DLQ
        throw error;
        }
    }

    async finalizeDocumentation(taskResult) {
        const repository = taskResult.getRepository();
        const installationId = taskResult.getInstallationId();
        const files = taskResult.getGeneratedFilesList();
        
        Logger.processing(`Finalizing documentation for ${repository.getFullName()}`);

        try {
        // 1. Get authenticated Octokit instance
        const octokit = await githubService.getOctokit(installationId);
        
        // 2. Convert protobuf files to GitHub format
        const githubFiles = files.map(file => ({
            path: file.getPath(),
            content: file.getContent(),
            encoding: 'utf-8'
        }));
        
        // 3. Commit to GitHub
        if (githubFiles.length > 0) {
            await githubService.commitDocumentationFiles(
            octokit,
            {
                owner: repository.getOwner(),
                name: repository.getName(),
                full_name: repository.getFullName()
            },
            githubFiles,
            taskResult.getCommitMessage() || '🤖 Audoclyphia: Generated Documentation'
            );
            
            Logger.success(`Successfully committed ${githubFiles.length} files for ${repository.getFullName()}`);
            
            // Log statistics
            const stats = taskResult.getStats();
            if (stats) {
            Logger.info(`Generation stats: ${stats.getTotalTokens()} tokens, ${stats.getProcessingTimeSeconds()}s`);
            }
            
        } else {
            Logger.warning(`Received empty file list for ${repository.getFullName()}`);
        }
        
        } catch (error) {
        Logger.error(`Failed to finalize documentation for ${repository.getFullName()}:`, error);
        throw error;
        }
    }

    // ----------------------------------------------------------------
    // HELPER METHODS
    // ----------------------------------------------------------------


    createRepositoryProto(repoData) {
        const repo = new Repository();
        repo.setName(repoData.name);
        repo.setOwner(repoData.owner?.login || repoData.owner);
        repo.setFullName(repoData.full_name);
        if (repoData.description) repo.setDescription(repoData.description);
        if (repoData.language) repo.setLanguage(repoData.language);
        repo.setTopicsList(repoData.topics || []);
        repo.setDefaultBranch(repoData.default_branch);
        repo.setCloneUrl(repoData.clone_url);
        repo.setHtmlUrl(repoData.html_url);
        repo.setIsPrivate(repoData.private || false);
        repo.setSize(repoData.size || 0);
        repo.setForksCount(repoData.forks_count || 0);
        repo.setStargazersCount(repoData.stargazers_count || 0);
        repo.setWatchersCount(repoData.watchers_count || 0);
        repo.setOpenIssuesCount(repoData.open_issues_count || 0);
        return repo;
    }

    createPackageInfoProto(packageData) {
        if (!packageData) return null;
        
        const packageInfo = new PackageInfo();
        
        // Simple string fields
        if (packageData.name) packageInfo.setName(packageData.name);
        if (packageData.version) packageInfo.setVersion(packageData.version);
        if (packageData.description) packageInfo.setDescription(packageData.description);
        if (packageData.main) packageInfo.setMain(packageData.main);
        if (packageData.license) packageInfo.setLicense(packageData.license);
        
        // Array field
        if (packageData.keywords && Array.isArray(packageData.keywords)) {
        packageInfo.setKeywordsList(packageData.keywords);
        }
        
        // Scripts (convert object keys to array)
        if (packageData.scripts && typeof packageData.scripts === 'object') {
        packageInfo.setScriptsList(Object.keys(packageData.scripts));
        }
        
        // Map fields (dependencies)
        if (packageData.dependencies && typeof packageData.dependencies === 'object') {
        const depsMap = packageInfo.getDependenciesMap();
        Object.entries(packageData.dependencies).forEach(([name, version]) => {
            depsMap.set(name, version);
        });
        }
        
        if (packageData.devDependencies && typeof packageData.devDependencies === 'object') {
        const devDepsMap = packageInfo.getDevDependenciesMap();
        Object.entries(packageData.devDependencies).forEach(([name, version]) => {
            devDepsMap.set(name, version);
        });
        }
        
        return packageInfo;
    }

    createDefaultConfig(repoData = {}) {
        const config = new DocumentationConfig();
        
        // Output formats
        config.setOutputFormatsList([OutputFormat.MARKDOWN]);
        config.setDocTypesList([
            DocumentationType.README,
            DocumentationType.API_REFERENCE,
            DocumentationType.GETTING_STARTED
        ]);
        
        // Content preferences
        config.setIncludeExamples(true);
        config.setIncludeDiagrams(true);
        config.setGenerateApiDocs(true);
        config.setGenerateReadme(true);
        config.setGenerateContributing(false);
        config.setGenerateChangelog(false);
        config.setIncludeTodos(false);
        
        // Style
        config.setTone('technical');
        config.setLanguage('en');
        
        // AI settings - these will be configured by AI worker based on its own settings
        config.setTemperature(0.2);
        config.setUseCache(true);
        
        // Branching strategy
        // Create docs on a separate branch, then PR to default branch
        config.setTargetBranch('audoc/update');  // Branch we commit to
        config.setCommitPrefix('📚 docs: ');
        config.setCreatePullRequest(true);
        config.setPullRequestTitle('📚 AutoDoc: Documentation Update');
        config.setPullRequestBody('This PR contains automatically generated/updated documentation.\n\nGenerated by Audoclyphia.');
        
        return config;
    }

    mapChangeStatus(status) {
        const map = {
        'added': FileChange.ChangeStatus.ADDED,
        'modified': FileChange.ChangeStatus.MODIFIED,
        'removed': FileChange.ChangeStatus.DELETED,
        'renamed': FileChange.ChangeStatus.RENAMED
        };
        return map[status] || FileChange.ChangeStatus.MODIFIED;
    }

    async handleTaskFailure(taskResult) {
        const errors = taskResult.getErrorsList();
        const repo = taskResult.getRepository();
        
        Logger.error(`Task ${taskResult.getTaskId()} failed for ${repo.getFullName()}:`);
        
        errors.forEach((error, index) => {
            Logger.error(`  Error ${index + 1}: ${error.getCode()} - ${error.getMessage()}`);
        });
        
        // TODO: Implement retry logic or notification
    }

    async handleTaskTimeout(taskResult) {
        const repo = taskResult.getRepository();
        Logger.warning(`Task ${taskResult.getTaskId()} timed out for ${repo.getFullName()}`);
        
        // TODO: Implement timeout handling (retry with longer timeout?)
    }
}

export default new ProtoDocumentationService();