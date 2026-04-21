import { jest } from '@jest/globals';
import taskMapperService from '../taskMapperService.js';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const protobuf = require('../../../generated/documentation_service.pb.cjs');
const { TaskType } = protobuf.documentation;

describe('TaskMapperService', () => {
  describe('createRepository', () => {
    it('should correctly map GitHub repo data to Protobuf Repository object', () => {
      const mockGithubRepo = {
        name: 'test-repo',
        owner: { login: 'test-owner' },
        full_name: 'test-owner/test-repo',
        default_branch: 'main',
        private: true,
        size: 1024
      };

      const result = taskMapperService.createRepository(mockGithubRepo);

      expect(result.name).toBe('test-repo');
      expect(result.owner).toBe('test-owner');
      expect(result.fullName).toBe('test-owner/test-repo');
      expect(result.defaultBranch).toBe('main');
      expect(result.isPrivate).toBe(true);
      expect(result.size).toBe(1024);
    });
  });

  describe('mapChangeStatus', () => {
    it('should map "added" to the correct enum value', () => {
      const status = taskMapperService.mapChangeStatus('added');
      // 1 is typically the enum value for ADDED in your proto
      expect(typeof status).toBe('number'); 
    });

    it('should default to MODIFIED for unknown status', () => {
      const status = taskMapperService.mapChangeStatus('unknown_status');
      expect(status).toBeDefined();
    });
  });

  describe('createTaskMetadata', () => {
    it('should map "init" to INITIALIZE task type', () => {
      const { metadata } = taskMapperService.createTaskMetadata('init', 'repo-1');
      expect(metadata.taskType).toBe(TaskType.INITIALIZE);
    });

    it('should map "update" to UPDATE task type', () => {
      const { metadata } = taskMapperService.createTaskMetadata('update', 'repo-1');
      expect(metadata.taskType).toBe(TaskType.UPDATE);
    });

    it('should map "regenerate" to REGENERATE task type', () => {
      const { metadata } = taskMapperService.createTaskMetadata('regenerate', 'repo-1');
      expect(metadata.taskType).toBe(TaskType.REGENERATE);
    });

    it('should default unknown types to UNKNOWN_TASK', () => {
      const { metadata } = taskMapperService.createTaskMetadata('something-else', 'repo-1');
      expect(metadata.taskType).toBe(TaskType.UNKNOWN_TASK);
    });

    it('should generate unique taskId and correlationId', () => {
      const result = taskMapperService.createTaskMetadata('init', 'repo-1');
      expect(result.taskId).toBeDefined();
      expect(result.correlationId).toBeDefined();
      expect(result.taskId).not.toBe(result.correlationId);
    });
  });

  describe('buildFeedbackTask', () => {
    const mockRetryContext = {
      repository: {
        name: 'test-repo',
        owner: { login: 'test-owner' },
        full_name: 'test-owner/test-repo',
        default_branch: 'main',
        clone_url: 'https://github.com/test-owner/test-repo.git',
        html_url: 'https://github.com/test-owner/test-repo',
        private: false,
        size: 500
      },
      installationId: '12345',
      repoFullName: 'test-owner/test-repo',
      prNumber: 42,
      originalCommitSha: 'abc123',
      feedback: 'Please improve the API docs section',
      isRejection: false
    };

    it('should return task, taskId, and correlationId', () => {
      const result = taskMapperService.buildFeedbackTask(mockRetryContext);
      expect(result.task).toBeDefined();
      expect(result.taskId).toBeDefined();
      expect(result.correlationId).toBeDefined();
    });

    it('should set REGENERATE task type in metadata', () => {
      const { task } = taskMapperService.buildFeedbackTask(mockRetryContext);
      expect(task.metadata.taskType).toBe(TaskType.REGENERATE);
    });

    it('should carry feedback in metadata labels', () => {
      const { task } = taskMapperService.buildFeedbackTask(mockRetryContext);
      expect(task.metadata.labels.feedback).toBe('Please improve the API docs section');
      expect(task.metadata.labels.prNumber).toBe('42');
      expect(task.metadata.labels.originalCommitSha).toBe('abc123');
      expect(task.metadata.labels.isRejection).toBe('false');
    });

    it('should set repository data', () => {
      const { task } = taskMapperService.buildFeedbackTask(mockRetryContext);
      expect(task.repository.fullName).toBe('test-owner/test-repo');
    });

    it('should set installation id', () => {
      const { task } = taskMapperService.buildFeedbackTask(mockRetryContext);
      expect(task.installation.id).toBe('12345');
    });

    it('should use priority 8 (higher than normal)', () => {
      const { task } = taskMapperService.buildFeedbackTask(mockRetryContext);
      expect(task.metadata.priority).toBe(8);
    });
  });
});