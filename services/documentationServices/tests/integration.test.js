/**
 * Integration Tests - Documentation Feedback/Regeneration Workflow
 *
 * Tests the real interplay between services with only external I/O mocked
 * (GitHub API, RabbitMQ). Real protobuf serialization/deserialization is used
 * to verify the full round-trip.
 */

import { jest } from '@jest/globals';
import { createRequire } from 'module';
import { TaskMapperService } from '../taskMapperService.js';
import { TaskPublisherService } from '../taskPublisherService.js';

// Mock githubService before importing DocumentationService
jest.unstable_mockModule('../../githubService.js', () => ({
  default: {
    getRepositoryData: jest.fn(),
    getCommitDetails: jest.fn(),
    getCurrentReadmeFiles: jest.fn()
  }
}));

const { DocumentationService } = await import('../documentationService.js');

// Load protobuf for decoding
const require = createRequire(import.meta.url);
const protobuf = require('../../../generated/documentation_service.pb.cjs');
const { TaskWrapper, TaskType } = protobuf.documentation;

// ============================================================
// Shared Fixtures
// ============================================================

function createMockOctokit({ issueComments = [], reviews = [], reviewComments = [] } = {}) {
  return {
    rest: {
      issues: {
        listComments: jest.fn().mockResolvedValue({ data: issueComments })
      },
      pulls: {
        listReviews: jest.fn().mockResolvedValue({ data: reviews }),
        listReviewComments: jest.fn().mockResolvedValue({ data: reviewComments })
      }
    }
  };
}

const MOCK_REPO = {
  name: 'my-app',
  owner: { login: 'acme' },
  full_name: 'acme/my-app',
  description: 'A sample application',
  language: 'JavaScript',
  topics: ['node', 'backend'],
  default_branch: 'main',
  clone_url: 'https://github.com/acme/my-app.git',
  html_url: 'https://github.com/acme/my-app',
  private: false,
  size: 2048,
  forks_count: 3,
  stargazers_count: 10,
  watchers_count: 10,
  open_issues_count: 2,
  id: 99999
};

function createPRPayload(overrides = {}) {
  return {
    action: 'closed',
    repository: { ...MOCK_REPO },
    installation: { id: 555 },
    pull_request: {
      number: 42,
      merged: false,
      head: { sha: 'deadbeef123' },
      ...(overrides.pull_request || {})
    },
    ...overrides
  };
}

function createPushPayload(overrides = {}) {
  return {
    ref: 'refs/heads/main',
    repository: { ...MOCK_REPO },
    installation: { id: 555 },
    ...overrides
  };
}

// ============================================================
// Integration Tests
// ============================================================

describe('Integration: Feedback/Regeneration Workflow', () => {
  let taskMapper;
  let taskPublisher;
  let documentationService;
  let mockMqService;
  let capturedPublishes;
  let mockSupabaseService;

  beforeEach(() => {
    capturedPublishes = [];

    // Real TaskMapper — no mocks
    taskMapper = new TaskMapperService();

    // Real TaskPublisher — but with a fake MQ service that captures publishes
    mockMqService = {
      publishTask: jest.fn().mockImplementation((queue, data, options) => {
        capturedPublishes.push({ queue, data, options });
        return Promise.resolve();
      })
    };

    taskPublisher = new TaskPublisherService();
    taskPublisher.setMqService(mockMqService);

    const mockResultHandler = { setGithubService: jest.fn(), setMqService: jest.fn() };
    mockSupabaseService = {
      acquireCooldown: jest.fn().mockResolvedValue(true),
      insertDocumentationFiles: jest.fn().mockResolvedValue()
    };

    documentationService = new DocumentationService({
      githubService: { getRepositoryData: jest.fn(), getCommitDetails: jest.fn(), getCurrentReadmeFiles: jest.fn() },
      mqService: mockMqService,
      taskMapper,
      taskPublisher,
      resultHandler: mockResultHandler,
      supabaseService: mockSupabaseService
    });
  });

  // ----------------------------------------------------------
  // Protobuf Serialize → Deserialize Round-Trip
  // ----------------------------------------------------------

  describe('Protobuf round-trip: buildFeedbackTask → serialize → deserialize', () => {
    it('should produce a valid TaskWrapper that survives serialization', () => {
      const retryContext = {
        repository: MOCK_REPO,
        installationId: 555,
        repoFullName: 'acme/my-app',
        prNumber: 42,
        originalCommitSha: 'deadbeef123',
        feedback: 'Please add more code examples in the Getting Started section.',
        isRejection: false
      };

      // Build + wrap (real services)
      const { task, taskId, correlationId } = taskMapper.buildFeedbackTask(retryContext);
      const wrapper = taskMapper.wrapTask(task, 'update');

      // Serialize (same path as TaskPublisherService.publish)
      const serialized = TaskWrapper.encode(wrapper).finish();
      expect(serialized).toBeInstanceOf(Uint8Array);
      expect(serialized.length).toBeGreaterThan(0);

      // Deserialize (same path an AI worker would use)
      const decoded = TaskWrapper.decode(serialized);

      // Verify the oneof resolved to updateTask
      expect(decoded.updateTask).toBeDefined();
      expect(decoded.initializeTask).toBeNull();
      expect(decoded.projectInitTask).toBeNull();

      // Verify metadata
      const meta = decoded.updateTask.metadata;
      expect(meta.taskId).toBe(taskId);
      expect(meta.correlationId).toBe(correlationId);
      expect(meta.taskType).toBe(TaskType.REGENERATE);
      expect(meta.sourceService).toBe('documentation-service');
      expect(meta.priority).toBe(8);

      // Verify feedback in labels
      expect(meta.labels.feedback).toBe('Please add more code examples in the Getting Started section.');
      expect(meta.labels.prNumber).toBe('42');
      expect(meta.labels.originalCommitSha).toBe('deadbeef123');
      expect(meta.labels.isRejection).toBe('false');

      // Verify repository
      const repo = decoded.updateTask.repository;
      expect(repo.fullName).toBe('acme/my-app');
      expect(repo.owner).toBe('acme');
      expect(repo.language).toBe('JavaScript');

      // Verify installation
      expect(decoded.updateTask.installation.id).toBe('555');

      // Verify wrapper-level fields
      expect(decoded.retryCount).toBe(0);
      expect(decoded.firstAttemptAt).toBeDefined();
    });

    it('should preserve long feedback strings through serialization', () => {
      const longFeedback = 'Fix: '.repeat(5000); // ~25KB of feedback

      const { task } = taskMapper.buildFeedbackTask({
        repository: MOCK_REPO,
        installationId: 1,
        repoFullName: 'acme/my-app',
        prNumber: 1,
        originalCommitSha: 'abc',
        feedback: longFeedback,
        isRejection: false
      });
      const wrapper = taskMapper.wrapTask(task, 'update');

      const serialized = TaskWrapper.encode(wrapper).finish();
      const decoded = TaskWrapper.decode(serialized);

      expect(decoded.updateTask.metadata.labels.feedback).toBe(longFeedback);
    });
  });

  describe('Protobuf round-trip: buildInitializeTask → serialize → deserialize', () => {
    it('should produce a valid InitializeTask without config field', () => {
      const repoData = {
        structure: [
          { path: 'src/index.js', type: 'blob', sha: 'aaa' },
          { path: 'src/utils', type: 'tree' }
        ],
        keyFiles: { 'package.json': '{"name":"my-app"}' },
        sampleFiles: { 'src/index.js': 'console.log("hello")' },
        packageInfo: { npm: { name: 'my-app', version: '1.0.0', dependencies: { express: '^5.0.0' } } }
      };

      const { task, taskId } = taskMapper.buildInitializeTask({
        repo: MOCK_REPO,
        repoData,
        installationId: 555
      });

      const wrapper = taskMapper.wrapTask(task, 'initialize');
      const serialized = TaskWrapper.encode(wrapper).finish();
      const decoded = TaskWrapper.decode(serialized);

      // Verify it's an initializeTask
      expect(decoded.initializeTask).toBeDefined();
      expect(decoded.updateTask).toBeNull();
      expect(decoded.projectInitTask).toBeNull();

      const initTask = decoded.initializeTask;
      expect(initTask.metadata.taskId).toBe(taskId);
      expect(initTask.metadata.taskType).toBe(TaskType.INITIALIZE);
      expect(initTask.repository.fullName).toBe('acme/my-app');
      expect(initTask.structure).toHaveLength(2);
      expect(initTask.keyFiles).toHaveLength(1);
      expect(initTask.sampleFiles).toHaveLength(1);
      expect(initTask.packageInfo.name).toBe('my-app');

      // config field must NOT exist (removed from proto)
      expect(initTask.config).toBeUndefined();
    });
  });

  describe('Protobuf round-trip: buildUpdateTask → serialize → deserialize', () => {
    it('should produce a valid UpdateTask without config field', () => {
      const payload = createPushPayload();
      const commitData = {
        commits: [
          {
            sha: 'commit1',
            message: 'feat: add login',
            author: { login: 'dev', id: 1 },
            committer: { login: 'dev', id: 1 },
            url: 'https://github.com/acme/my-app/commit/commit1',
            parents: [{ sha: 'parent1' }]
          }
        ],
        changedFiles: [
          { filename: 'src/auth.js', status: 'added', additions: 50, deletions: 0, patch: '+code' }
        ],
        fileContents: {
          'src/auth.js': 'export function login() {}'
        }
      };
      const readmeFiles = { 'README.md': '# My App' };

      const { task, taskId } = taskMapper.buildUpdateTask({
        payload,
        commitData,
        currentReadmeFiles: readmeFiles
      });

      const wrapper = taskMapper.wrapTask(task, 'update');
      const serialized = TaskWrapper.encode(wrapper).finish();
      const decoded = TaskWrapper.decode(serialized);

      expect(decoded.updateTask).toBeDefined();
      const upTask = decoded.updateTask;
      expect(upTask.metadata.taskId).toBe(taskId);
      expect(upTask.metadata.taskType).toBe(TaskType.UPDATE);
      expect(upTask.commits).toHaveLength(1);
      expect(upTask.commits[0].sha).toBe('commit1');
      expect(upTask.changedFiles).toHaveLength(1);
      expect(upTask.changedFiles[0].filename).toBe('src/auth.js');
      expect(upTask.currentReadmeFiles).toHaveLength(1);
      expect(upTask.currentReadmeFiles[0].path).toBe('README.md');

      // config field must NOT exist
      expect(upTask.config).toBeUndefined();
    });
  });

  // ----------------------------------------------------------
  // Full E2E: retryGenerationFromPR → MQ publish
  // ----------------------------------------------------------

  describe('E2E: retryGenerationFromPR → real mapper → real publisher → MQ', () => {
    it('should gather feedback, build task, serialize, and publish to MQ', async () => {
      const mockOctokit = createMockOctokit({
        issueComments: [
          { user: { type: 'User', login: 'reviewer' }, body: 'The API reference is incomplete.' }
        ],
        reviews: [
          { user: { type: 'User', login: 'lead' }, state: 'changes_requested', body: 'Add installation steps.' }
        ],
        reviewComments: [
          {
            user: { type: 'User', login: 'reviewer' },
            path: 'docs/README.md',
            line: 15,
            original_line: null,
            diff_hunk: '@@ -10,5 +10,7 @@\n+  env vars section',
            body: 'Missing env vars list.'
          }
        ]
      });

      const payload = createPRPayload();

      const result = await documentationService.retryGenerationFromPR(mockOctokit, payload);

      // Should return tracking info
      expect(result.taskId).toBeDefined();
      expect(result.correlationId).toBeDefined();

      // MQ should have received exactly one publish
      expect(mockMqService.publishTask).toHaveBeenCalledTimes(1);
      const [queue, data, options] = mockMqService.publishTask.mock.calls[0];

      // Verify the queue target (feedback goes to generation, not indexing)
      expect(queue).toBe('audoc_generation');

      // Verify headers
      expect(options.headers['task-type']).toBe('REGENERATE');
      expect(options.headers['repository']).toBe('acme/my-app');
      expect(options.contentType).toBe('application/x-protobuf');

      // Decode the binary that hit MQ and verify end-to-end fidelity
      const decoded = TaskWrapper.decode(data);
      const meta = decoded.updateTask.metadata;

      expect(meta.taskType).toBe(TaskType.REGENERATE);
      expect(meta.priority).toBe(8);
      expect(meta.labels.prNumber).toBe('42');
      expect(meta.labels.feedback).toContain('API reference is incomplete');
      expect(meta.labels.feedback).toContain('Add installation steps');
      expect(meta.labels.feedback).toContain('Missing env vars list');
      // Inline comment should include line context
      expect(meta.labels.feedback).toContain('[File: docs/README.md, Line: 15]');
      expect(meta.labels.feedback).toContain('Diff context:');
      expect(meta.labels.isRejection).toBe('true'); // closed without merge

      expect(decoded.updateTask.repository.fullName).toBe('acme/my-app');
      expect(decoded.updateTask.installation.id).toBe('555');

      // Verify per_page: 100 was passed to all API calls
      expect(mockOctokit.rest.issues.listComments).toHaveBeenCalledWith(
        expect.objectContaining({ per_page: 100 })
      );
      expect(mockOctokit.rest.pulls.listReviews).toHaveBeenCalledWith(
        expect.objectContaining({ per_page: 100 })
      );
      expect(mockOctokit.rest.pulls.listReviewComments).toHaveBeenCalledWith(
        expect.objectContaining({ per_page: 100 })
      );
    });

    it('should handle silent rejection (closed without comments)', async () => {
      const mockOctokit = createMockOctokit(); // No comments at all
      const payload = createPRPayload(); // action: 'closed', merged: false

      const result = await documentationService.retryGenerationFromPR(mockOctokit, payload);

      expect(result.taskId).toBeDefined();
      expect(mockMqService.publishTask).toHaveBeenCalledTimes(1);

      const decoded = TaskWrapper.decode(mockMqService.publishTask.mock.calls[0][1]);
      expect(decoded.updateTask.metadata.labels.feedback).toContain('closed the PR without merging');
      expect(decoded.updateTask.metadata.labels.isRejection).toBe('true');
    });

    it('should abort when no feedback and action is not close-without-merge', async () => {
      const mockOctokit = createMockOctokit(); // No comments
      const payload = createPRPayload({ action: 'changes_requested' });

      const result = await documentationService.retryGenerationFromPR(mockOctokit, payload);

      expect(result).toBeUndefined();
      expect(mockMqService.publishTask).not.toHaveBeenCalled();
    });

    it('should filter out bot comments from the feedback', async () => {
      const mockOctokit = createMockOctokit({
        issueComments: [
          { user: { type: 'Bot', login: 'audoclyphia[bot]' }, body: 'I generated these docs' },
          { user: { type: 'User', login: 'dev' }, body: 'Needs more diagrams' }
        ],
        reviews: [],
        reviewComments: []
      });

      const payload = createPRPayload();
      await documentationService.retryGenerationFromPR(mockOctokit, payload);

      const decoded = TaskWrapper.decode(mockMqService.publishTask.mock.calls[0][1]);
      const feedback = decoded.updateTask.metadata.labels.feedback;
      expect(feedback).toContain('Needs more diagrams');
      expect(feedback).not.toContain('I generated these docs');
    });

    it('should filter out approved reviews from the feedback', async () => {
      const mockOctokit = createMockOctokit({
        issueComments: [],
        reviews: [
          { user: { type: 'User', login: 'approver' }, state: 'approved', body: 'Looks good!' },
          { user: { type: 'User', login: 'critic' }, state: 'changes_requested', body: 'Needs work on API docs' }
        ],
        reviewComments: []
      });

      const payload = createPRPayload();
      await documentationService.retryGenerationFromPR(mockOctokit, payload);

      const decoded = TaskWrapper.decode(mockMqService.publishTask.mock.calls[0][1]);
      const feedback = decoded.updateTask.metadata.labels.feedback;
      expect(feedback).toContain('Needs work on API docs');
      expect(feedback).not.toContain('Looks good!');
    });

    it('should skip duplicate regeneration within cooldown window', async () => {
      const mockOctokit = createMockOctokit({
        issueComments: [
          { user: { type: 'User', login: 'dev' }, body: 'Fix this' }
        ]
      });
      const payload = createPRPayload();

      mockSupabaseService.acquireCooldown
        .mockResolvedValueOnce(true)
        .mockResolvedValueOnce(false);

      // First call — should publish
      const result1 = await documentationService.retryGenerationFromPR(mockOctokit, payload);
      expect(result1.taskId).toBeDefined();
      expect(mockMqService.publishTask).toHaveBeenCalledTimes(1);

      // Second call within cooldown — should be skipped
      const result2 = await documentationService.retryGenerationFromPR(mockOctokit, payload);
      expect(result2).toBeUndefined();
      expect(mockMqService.publishTask).toHaveBeenCalledTimes(1); // still 1
    });
  });

  // ----------------------------------------------------------
  // E2E: initializeProject → MQ publish
  // ----------------------------------------------------------

  describe('E2E: initializeProject → real mapper → real publisher → MQ', () => {
    it('should build, serialize, and publish an InitializeTask', async () => {
      documentationService.githubService.getRepositoryData.mockResolvedValue({
        structure: [
          { path: 'src/index.js', type: 'blob', sha: 'aaa' },
          { path: 'package.json', type: 'blob', sha: 'bbb' }
        ],
        keyFiles: { 'package.json': '{"name":"my-app","version":"1.0.0"}' },
        sampleFiles: { 'src/index.js': 'console.log("hello")' },
        packageInfo: { npm: { name: 'my-app', version: '1.0.0', dependencies: { express: '^5.0.0' } } }
      });

      const result = await documentationService.initializeProject({}, MOCK_REPO, 555);

      expect(result.taskId).toBeDefined();
      expect(result.correlationId).toBeDefined();
      expect(result.estimatedTime).toBe('2-5 minutes');
      expect(mockMqService.publishTask).toHaveBeenCalledTimes(1);

      // Verify headers
      const options = mockMqService.publishTask.mock.calls[0][2];
      expect(options.headers['task-type']).toBe('INITIALIZE');

      // Decode the binary
      const decoded = TaskWrapper.decode(mockMqService.publishTask.mock.calls[0][1]);
      expect(decoded.initializeTask).toBeDefined();
      expect(decoded.initializeTask.metadata.taskType).toBe(TaskType.INITIALIZE);
      expect(decoded.initializeTask.repository.fullName).toBe('acme/my-app');
      expect(decoded.initializeTask.structure).toHaveLength(2);
      expect(decoded.initializeTask.keyFiles).toHaveLength(1);
      expect(decoded.initializeTask.installation.id).toBe('555');
    });

    it('should return false for empty repositories without publishing', async () => {
      documentationService.githubService.getRepositoryData.mockResolvedValue({
        structure: []
      });

      const result = await documentationService.initializeProject({}, MOCK_REPO, 555);
      expect(result).toBe(false);
      expect(mockMqService.publishTask).not.toHaveBeenCalled();
    });
  });

  // ----------------------------------------------------------
  // E2E: updateDocumentation → MQ publish
  // ----------------------------------------------------------

  describe('E2E: updateDocumentation → real mapper → real publisher → MQ', () => {
    it('should build, serialize, and publish an UpdateTask', async () => {
      const payload = createPushPayload();

      documentationService.githubService.getCommitDetails.mockResolvedValue({
        commits: [
          {
            sha: 'abc123',
            message: 'feat: new feature',
            author: { login: 'dev', id: 1 },
            url: 'https://github.com/acme/my-app/commit/abc123',
            parents: []
          }
        ],
        changedFiles: [
          { filename: 'src/feature.js', status: 'added', additions: 100, deletions: 0 }
        ],
        fileContents: { 'src/feature.js': 'export default function feature() {}' }
      });
      documentationService.githubService.getCurrentReadmeFiles.mockResolvedValue({
        'README.md': '# My App\nOld readme'
      });

      const result = await documentationService.updateDocumentation({}, payload);

      expect(result.taskId).toBeDefined();
      expect(result.correlationId).toBeDefined();
      expect(mockMqService.publishTask).toHaveBeenCalledTimes(1);

      const options = mockMqService.publishTask.mock.calls[0][2];
      expect(options.headers['task-type']).toBe('UPDATE');

      const decoded = TaskWrapper.decode(mockMqService.publishTask.mock.calls[0][1]);
      expect(decoded.updateTask).toBeDefined();
      expect(decoded.updateTask.metadata.taskType).toBe(TaskType.UPDATE);
      expect(decoded.updateTask.commits).toHaveLength(1);
      expect(decoded.updateTask.changedFiles).toHaveLength(1);
      expect(decoded.updateTask.currentReadmeFiles).toHaveLength(1);
      expect(decoded.updateTask.currentReadmeFiles[0].content).toBe('# My App\nOld readme');
    });
  });
});
