/**
 * TaskMapperService - Handles all Protobuf message creation and mapping
 * 
 * Single Responsibility: Convert JavaScript objects to Protobuf messages
 * 
 * NOTE: Uses protobufjs style (property assignment) not google-protobuf style (setters)
 */

import { createRequire } from 'module';
import crypto from 'crypto';

// Use createRequire for CommonJS modules
const require = createRequire(import.meta.url);
const protobuf = require('../../generated/documentation_service.pb.cjs');

// Extract classes from the protobuf namespace
const { documentation, google } = protobuf;
const {
  InitializeTask,
  UpdateTask,
  ProjectInitTask,
  InitRepository,
  TaskWrapper,
  TaskMetadata,
  Repository,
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
} = documentation;

// ============================================================
// Helper: Create Timestamp (protobufjs style)
// ============================================================

/**
 * Creates a protobuf Timestamp from a Date object
 * @param {Date} date 
 * @returns {Object} Timestamp-compatible object
 */
function createTimestamp(date) {
  const ms = date.getTime();
  return {
    seconds: Math.floor(ms / 1000),
    nanos: (ms % 1000) * 1000000
  };
}

// ============================================================
// Change Status Mapping
// ============================================================

const CHANGE_STATUS_MAP = {
  'added': FileChange.ChangeStatus.ADDED,
  'modified': FileChange.ChangeStatus.MODIFIED,
  'removed': FileChange.ChangeStatus.DELETED,
  'renamed': FileChange.ChangeStatus.RENAMED
};

// ============================================================
// TaskMapperService Class
// ============================================================

class TaskMapperService {

  // ----------------------------------------------------------
  // Task Metadata Creation
  // ----------------------------------------------------------

  /**
   * Creates a TaskMetadata protobuf message
   * @param {string} taskType - 'init' or 'update'
   * @param {string|number} repoId - Repository identifier
   * @param {number} priority - Task priority (0-10)
   * @returns {{ metadata: TaskMetadata, taskId: string, correlationId: string }}
   */
  createTaskMetadata(taskType, repoId, priority = 5) {
    // Use proper UUIDs - Python UUID parser requires standard format
    const taskId = crypto.randomUUID();
    const correlationId = crypto.randomUUID();

    const TASK_TYPE_MAP = {
      'init': TaskType.INITIALIZE,
      'update': TaskType.UPDATE,
      'regenerate': TaskType.REGENERATE,
      'reparse': TaskType.REPARSE,
    };

    const metadata = TaskMetadata.create({
      taskId,
      correlationId,
      taskType: TASK_TYPE_MAP[taskType] || TaskType.UNKNOWN_TASK,
      sourceService: 'documentation-service',
      createdAt: createTimestamp(new Date()),
      priority
    });

    return { metadata, taskId, correlationId };
  }

  // ----------------------------------------------------------
  // Repository & Installation Mapping
  // ----------------------------------------------------------

  /**
   * Creates a Repository protobuf message from GitHub repo data
   * @param {Object} repoData - GitHub repository data
   * @returns {Repository}
   */
  createRepository(repoData) {
    return Repository.create({
      name: repoData.name,
      owner: repoData.owner?.login || repoData.owner,
      fullName: repoData.full_name,
      description: repoData.description || undefined,
      language: repoData.language || undefined,
      topics: repoData.topics || [],
      defaultBranch: repoData.default_branch,
      cloneUrl: repoData.clone_url,
      htmlUrl: repoData.html_url,
      isPrivate: repoData.private || false,
      size: repoData.size || 0,
      forksCount: repoData.forks_count || 0,
      stargazersCount: repoData.stargazers_count || 0,
      watchersCount: repoData.watchers_count || 0,
      openIssuesCount: repoData.open_issues_count || 0
    });
  }

  /**
   * Creates an Installation protobuf message
   * @param {string|number} installationId 
   * @returns {Installation}
   */
  createInstallation(installationId) {
    return Installation.create({
      id: installationId ? String(installationId) : ''
    });
  }

  // ----------------------------------------------------------
  // File Structure & Content Mapping
  // ----------------------------------------------------------

  /**
   * Creates a FileStructure protobuf message
   * @param {Object} file - File structure data
   * @returns {FileStructure}
   */
  createFileStructure(file) {
    return FileStructure.create({
      path: file.path,
      type: file.type === 'dir' 
        ? FileStructure.FileType.DIRECTORY 
        : FileStructure.FileType.FILE,
      sha: file.sha || undefined,
      size: file.size || undefined,
      language: file.language || undefined
    });
  }

  /**
   * Creates a FileContent protobuf message
   * @param {Object} file - File content data
   * @returns {FileContent}
   */
  createFileContent(file) {
    // Extract filename from path (e.g., "src/utils/helper.js" -> "helper.js")
    const filename = file.path ? file.path.split('/').pop() : '';
    
    return FileContent.create({
      path: file.path,
      name: filename,
      content: file.content || '',
      encoding: file.encoding || 'utf-8',
      size: file.size || undefined,
      sha: file.sha || undefined
    });
  }

  /**
   * Creates a ReadmeFile protobuf message
   * @param {Object} file - Readme file data
   * @returns {ReadmeFile}
   */
  createReadmeFile(file) {
    return ReadmeFile.create({
      path: file.path,
      content: file.content || '',
      language: file.language || 'markdown',
      autoGenerated: file.autoGenerated || false
    });
  }

  /**
   * Creates a FileChange protobuf message
   * @param {Object} file - Changed file data
   * @returns {FileChange}
   */
  createFileChange(file) {
    return FileChange.create({
      filename: file.filename,
      status: this.mapChangeStatus(file.status),
      additions: file.additions || 0,
      deletions: file.deletions || 0,
      patch: file.patch || undefined,
      previousFilename: file.previous_filename || undefined
    });
  }

  /**
   * Maps string status to FileChange.ChangeStatus enum
   * @param {string} status 
   * @returns {number}
   */
  mapChangeStatus(status) {
    // Use hasOwnProperty to avoid falsy value issue with 0 (ADDED)
    return CHANGE_STATUS_MAP.hasOwnProperty(status) 
      ? CHANGE_STATUS_MAP[status] 
      : FileChange.ChangeStatus.MODIFIED;
  }

  // ----------------------------------------------------------
  // Commit Mapping
  // ----------------------------------------------------------

  /**
   * Creates a Commit protobuf message
   * @param {Object} commitData - Commit data from GitHub
   * @returns {Commit}
   */
  createCommit(commitData) {
    const commitObj = {
      sha: commitData.sha,
      message: commitData.commit?.message || commitData.message || '',
      url: commitData.url || commitData.html_url || '',
      parents: commitData.parents ? commitData.parents.map(p => p.sha || p) : []
    };
    
    // Map author and timestamp
    if (commitData.author) {
      commitObj.author = this.createUser(commitData.author);
    }
    if (commitData.committer) {
      commitObj.committer = this.createUser(commitData.committer);
    }
    if (commitData.timestamp) {
      commitObj.timestamp = createTimestamp(new Date(commitData.timestamp));
    }
    
    return Commit.create(commitObj);
  }

  // ----------------------------------------------------------
  // Package Info Mapping
  // ----------------------------------------------------------

  /**
   * Creates a PackageInfo protobuf message from package.json data
   * @param {Object} packageData - Package.json content
   * @returns {PackageInfo|null}
   */
  createPackageInfo(packageData) {
    if (!packageData) return null;

    const packageInfo = PackageInfo.create({
      name: packageData.name || undefined,
      version: packageData.version || undefined,
      description: packageData.description || undefined,
      main: packageData.main || undefined,
      license: packageData.license || undefined,
      keywords: Array.isArray(packageData.keywords) ? packageData.keywords : [],
      scripts: packageData.scripts ? Object.keys(packageData.scripts) : [],
      dependencies: packageData.dependencies || {},
      devDependencies: packageData.devDependencies || {}
    });

    return packageInfo;
  }

  // ----------------------------------------------------------
  // User
  // ----------------------------------------------------------
  createUser(userData) {
    if (!userData) return undefined;
    const { User } = documentation;
    return User.create({
      login: userData.username || userData.login || userData.name || '',
      id: String(userData.id || ''),
      name: userData.name || undefined,
      email: userData.email || undefined
    });
  }

  // ----------------------------------------------------------
  // Complete Task Building
  // ----------------------------------------------------------

  /**
   * Builds a complete InitializeTask from repository data
   * @param {Object} params
   * @param {Object} params.repo - Repository data
   * @param {Object} params.repoData - Fetched repository data (structure, keyFiles, etc.)
   * @param {string|number} params.installationId
   * @param {Object} params.configOverrides - Optional config overrides
   * @returns {{ task: InitializeTask, taskId: string, correlationId: string }}
   */
  buildInitializeTask({ repo, repoData, installationId }) {
    // Metadata
    const { metadata, taskId, correlationId } = this.createTaskMetadata('init', repo.id);

    // Build task data object
    const taskData = {
      metadata,
      repository: this.createRepository(repo),
      installation: this.createInstallation(installationId)
    };

    // File Structure
    if (repoData.structure) {
      taskData.structure = repoData.structure.map(file => this.createFileStructure(file));
    }

    // Key Files- convert object to array
    if (repoData.keyFiles && Object.keys(repoData.keyFiles).length > 0) {
      taskData.keyFiles = Object.entries(repoData.keyFiles).map(
        ([path, content]) => this.createFileContent({ path, content })
      );
    }

    // Sample Files - convert object to array if present
    if (repoData.sampleFiles && Object.keys(repoData.sampleFiles).length > 0) {
      taskData.sampleFiles = Object.entries(repoData.sampleFiles).map(
        ([path, content]) => this.createFileContent({ path, content }));
    }

    // Package Info - extract npm/python/rust from nested structure
    let packageData = null;
    if (repoData.packageInfo) {
      // githubService returns { npm: {...}, python: '...', rust: '...' }
      // Extract the first available package manager data
      packageData = repoData.packageInfo.npm || 
                    repoData.packageInfo.python || 
                    repoData.packageInfo.rust;
    }
    const packageInfo = this.createPackageInfo(packageData);
    if (packageInfo) {
      taskData.packageInfo = packageInfo;
    }

    const task = InitializeTask.create(taskData);

    return { task, taskId, correlationId };
  }

  /**
   * Builds a complete UpdateTask from push event data
   * @param {Object} params
   * @param {Object} params.payload - GitHub push event payload
   * @param {Object} params.commitData - Fetched commit data
   * @param {Array} params.currentReadmeFiles - Current README files
   * @param {Object} params.configOverrides - Optional config overrides
   * @returns {{ task: UpdateTask, taskId: string, correlationId: string }}
   */
  buildUpdateTask({ payload, commitData, currentReadmeFiles }) {
    // Metadata (higher priority for updates)
    const { metadata, taskId, correlationId } = this.createTaskMetadata(
      'update',
      payload.repository?.id || '',
      7
    );

    // Track the base commit this task is responding to
    metadata.labels = {
      base_sha: payload.after || payload.commits?.[0]?.sha || ''
    };

    // Build task data object
    const taskData = {
      metadata,
      repository: this.createRepository(payload.repository || {}),
      installation: this.createInstallation(payload.installation?.id || '')
    };

    // Commits
    if (commitData.commits) {
      taskData.commits = commitData.commits.map(commit => this.createCommit(commit));
    }

    // Changed Files
    if (commitData.changedFiles) {
      taskData.changedFiles = commitData.changedFiles.map(file => this.createFileChange(file));
    }

    // File Contents Map
    if (commitData.fileContents) {
      taskData.fileContents = {};
      for (const [path, content] of Object.entries(commitData.fileContents)) {
        taskData.fileContents[path] = this.createFileContent({ path, content });
      }
    }

    // Current README files (currentReadmeFiles is an object { path: content })
    if (currentReadmeFiles && Object.keys(currentReadmeFiles).length > 0) {
      taskData.currentReadmeFiles = Object.entries(currentReadmeFiles).map(
        ([path, content]) => this.createReadmeFile({ path, content })
      );
    }

    const task = UpdateTask.create(taskData);

    return { task, taskId, correlationId };
  }

  /**
   * Builds a reparse task that carries code files only.
   * @param {Object} params
   * @param {Object} params.repository - GitHub repository object
   * @param {string|number} params.installationId
   * @param {Object} params.fileContents - Map of path -> content
   * @returns {{ task: UpdateTask, taskId: string, correlationId: string }}
   */
  buildReparseTask({ repository, installationId, fileContents }) {
    const { metadata, taskId, correlationId } = this.createTaskMetadata(
      'reparse',
      repository.id
    );

    const taskData = {
      metadata,
      repository: this.createRepository(repository),
      installation: this.createInstallation(installationId)
    };

    if (fileContents && Object.keys(fileContents).length > 0) {
      taskData.fileContents = {};
      for (const [path, content] of Object.entries(fileContents)) {
        taskData.fileContents[path] = this.createFileContent({ path, content });
      }
    }

    const task = UpdateTask.create(taskData);
    return { task, taskId, correlationId };
  }

  // ----------------------------------------------------------
  // Task Wrapper
  // ----------------------------------------------------------

  /**
   * Wraps a task in TaskWrapper for publishing
   * @param {InitializeTask|UpdateTask} task 
   * @param {'initialize'|'update'} taskType 
   * @param {string} [projectId] - Optional explicit project identifier
   * @returns {TaskWrapper}
   */
  wrapTask(task, taskType, projectId) {
    // Prefer explicit projectId, then fall back to repository fullName/name.
    const resolvedProjectId = projectId

    const wrapperData = {
      projectId: String(resolvedProjectId),
      retryCount: 0,
      firstAttemptAt: createTimestamp(new Date())
    };

    if (taskType === 'initialize') {
      wrapperData.initializeTask = task;
    } else if (taskType === 'project_init') {
      wrapperData.projectInitTask = task;
    } else if (taskType === 'update') {
      wrapperData.updateTask = task;
    } else {
      throw new Error(`Unsupported task type for wrapping: ${taskType}`);
    }

    return TaskWrapper.create(wrapperData);
  }

  // ----------------------------------------------------------
  // Feedback / Regeneration Task Building
  // ----------------------------------------------------------

  /**
   * Builds a regeneration task from PR feedback context.
   * Reuses UpdateTask with REGENERATE task type, carrying feedback in metadata labels.
   *
   * @param {Object} retryContext
   * @param {Object} retryContext.repository - Full GitHub repository object
   * @param {string|number} retryContext.installationId - GitHub App installation ID
   * @param {string} retryContext.repoFullName
   * @param {number} retryContext.prNumber
   * @param {string} retryContext.originalCommitSha
   * @param {string} retryContext.feedback - Aggregated human feedback text
   * @param {boolean} retryContext.isRejection
   * @param {Array} [retryContext.currentReadmeFiles] - Current README files (optional)
   * @returns {{ task: UpdateTask, taskId: string, correlationId: string }}
   */
  buildFeedbackTask(retryContext) {
    // Higher priority for feedback-driven regeneration
    const { metadata, taskId, correlationId } = this.createTaskMetadata(
      'regenerate',
      retryContext.repoFullName,
      8
    );

    // Carry feedback context in metadata labels
    metadata.labels = {
      feedback: retryContext.feedback,
      prNumber: String(retryContext.prNumber),
      originalCommitSha: retryContext.originalCommitSha || '',
      isRejection: String(retryContext.isRejection || false)
    };

    // Build task data as an UpdateTask (the proto wrapper only has initialize/update)
    const taskData = {
      metadata,
      repository: this.createRepository(retryContext.repository),
      installation: this.createInstallation(retryContext.installationId),
      prReviewBody: retryContext.feedback,
      pr_review_body: retryContext.feedback
    };

    // Include projectId if available (for project-level operations in orchestrator)
    if (retryContext.projectId) {
      taskData.project_id = retryContext.projectId;
    }

    // Include current READMEs if available (helps AI worker diff against existing docs)
    if (retryContext.currentReadmeFiles && Object.keys(retryContext.currentReadmeFiles).length > 0) {
      taskData.currentReadmeFiles = Object.entries(retryContext.currentReadmeFiles).map(
        ([path, content]) => this.createReadmeFile({ path, content })
      );
    }

    // Include files mentioned in feedback (for context)
    if (retryContext.currentMentionedFiles && Object.keys(retryContext.currentMentionedFiles).length > 0) {
      taskData.currentMentionedFiles = Object.entries(retryContext.currentMentionedFiles).map(
        ([path, content]) => this.createReadmeFile({ path, content })
      );
    }

    const task = UpdateTask.create(taskData);

    return { task, taskId, correlationId };
  }
}

// Export singleton instance
const taskMapperService = new TaskMapperService();
export default taskMapperService;

// Also export the class for testing/DI
export { TaskMapperService };
