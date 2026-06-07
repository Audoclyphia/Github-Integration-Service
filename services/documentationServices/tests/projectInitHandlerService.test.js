/**
 * Tests for documentationServices/projectInitHandlerService.js
 *
 * Strategy: Input-Space Partitioning + Branch Coverage
 *
 * isRetryableError partitions:
 *   - error.retryable === false (explicit non-retryable)
 *   - error.retryable === true  (explicit retryable)
 *   - HTTP status in NON_RETRYABLE_STATUS_CODES set (400,401,403,404,422)
 *   - HTTP status outside set (500 → retryable)
 *   - No status at all (retryable)
 *
 * mapWithConcurrency partitions:
 *   - empty list → []
 *   - single item
 *   - concurrency > items.length (capped correctly)
 *   - many items processed correctly
 *
 * handleProjectInitTask partitions:
 *   - missing project_init_task in wrapper → throws
 *   - missing projectId → throws
 *   - empty repos list → returns true immediately
 *   - all repos succeed → returns true
 *   - some repos fail (retryable) → schedules retry
 *   - some repos fail (non-retryable) → dead-letters
 */

import { jest } from '@jest/globals';

jest.unstable_mockModule('../../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    warning: jest.fn(),
    error: jest.fn(),
    success: jest.fn(),
    processing: jest.fn(),
  },
}));

jest.unstable_mockModule('../../../utils/config.js', () => ({
  config: {
    queues: {
      indexing: 'audoc_indexing',
      generation: 'audoc_generation',
      platformSync: 'audoc_platform_sync',
      results: 'audoc_results',
      integration: 'audoc_integration',
      deadLetter: 'audoc_dead_letter',
    },
  },
}));

// Stub heavy service singletons so they aren't instantiated on import
jest.unstable_mockModule('../../githubService.js', () => ({ default: {} }));
jest.unstable_mockModule('../../mqService.js', () => ({ default: {} }));
jest.unstable_mockModule('../documentationService.js', () => ({ default: {} }));

const { ProjectInitHandlerService } = await import('../projectInitHandlerService.js');
const { createRequire } = await import('module');
const require = createRequire(import.meta.url);
const protobuf = require('../../../generated/documentation_service.pb.cjs');
const { TaskWrapper, ProjectInitTask } = protobuf.documentation;

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function makeHandler(overrides = {}) {
  const handler = new ProjectInitHandlerService({
    githubService: overrides.githubService || {},
    documentationService: overrides.documentationService || {},
    mqService: overrides.mqService || null,
  });
  return handler;
}

function buildSerializedWrapper(taskOverrides = {}) {
  const task = ProjectInitTask.create({
    projectId: 'proj-123',
    repos: [],
    ...taskOverrides,
  });
  const wrapper = TaskWrapper.create({
    projectId: 'proj-123',
    projectInitTask: task,
    retryCount: 0,
    firstAttemptAt: { seconds: Math.floor(Date.now() / 1000), nanos: 0 },
  });
  return TaskWrapper.encode(wrapper).finish();
}

// ─────────────────────────────────────────────────────────────────────────────
// isRetryableError
// ─────────────────────────────────────────────────────────────────────────────

describe('ProjectInitHandlerService - isRetryableError', () => {
  let handler;
  beforeEach(() => { handler = makeHandler(); });

  // Partition: explicit retryable = false
  it('returns false when error.retryable === false', () => {
    const err = Object.assign(new Error('non-retryable'), { retryable: false });
    expect(handler.isRetryableError(err)).toBe(false);
  });

  // Partition: explicit retryable = true
  it('returns true when error.retryable === true', () => {
    const err = Object.assign(new Error('retryable'), { retryable: true });
    expect(handler.isRetryableError(err)).toBe(true);
  });

  // Partition: HTTP status in non-retryable set
  const nonRetryableStatuses = [400, 401, 403, 404, 422];
  for (const status of nonRetryableStatuses) {
    it(`returns false for HTTP status ${status}`, () => {
      const err = Object.assign(new Error('http'), { status });
      expect(handler.isRetryableError(err)).toBe(false);
    });
  }

  // Partition: HTTP status NOT in non-retryable set (e.g. 500)
  it('returns true for HTTP 500 (server error is retryable)', () => {
    const err = Object.assign(new Error('server error'), { status: 500 });
    expect(handler.isRetryableError(err)).toBe(true);
  });

  // Partition: no status at all
  it('returns true when error has no status', () => {
    expect(handler.isRetryableError(new Error('network'))).toBe(true);
  });

  // Partition: null error
  it('returns true for null error (treated as no-status)', () => {
    expect(handler.isRetryableError(null)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// mapWithConcurrency
// ─────────────────────────────────────────────────────────────────────────────

describe('ProjectInitHandlerService - mapWithConcurrency', () => {
  let handler;
  beforeEach(() => { handler = makeHandler(); });

  // Partition: empty list
  it('returns empty array for empty items list', async () => {
    const results = await handler.mapWithConcurrency([], 4, jest.fn());
    expect(results).toEqual([]);
  });

  // Partition: single item
  it('processes a single item correctly', async () => {
    const worker = jest.fn().mockResolvedValue('done');
    const results = await handler.mapWithConcurrency(['a'], 4, worker);
    expect(results).toEqual(['done']);
    expect(worker).toHaveBeenCalledWith('a', 0);
  });

  // Partition: concurrency > items.length
  it('handles concurrency larger than items count', async () => {
    const items = [1, 2, 3];
    const worker = jest.fn((x) => Promise.resolve(x * 2));
    const results = await handler.mapWithConcurrency(items, 10, worker);
    expect(results).toEqual([2, 4, 6]);
  });

  // Partition: multiple items with limited concurrency
  it('processes all items even with concurrency=1', async () => {
    const items = [10, 20, 30, 40];
    const worker = jest.fn((x) => Promise.resolve(x + 1));
    const results = await handler.mapWithConcurrency(items, 1, worker);
    expect(results).toEqual([11, 21, 31, 41]);
  });

  // Partition: worker throws for one item → result reflects rejection behaviour
  it('propagates worker errors', async () => {
    const worker = jest.fn().mockRejectedValue(new Error('fail'));
    await expect(handler.mapWithConcurrency(['x'], 2, worker)).rejects.toThrow('fail');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// handleProjectInitTask
// ─────────────────────────────────────────────────────────────────────────────

describe('ProjectInitHandlerService - handleProjectInitTask', () => {
  // Partition: payload missing project_init_task
  it('throws when TaskWrapper has no projectInitTask', async () => {
    const handler = makeHandler();
    const emptyWrapper = TaskWrapper.create({ projectId: 'p' });
    const buf = TaskWrapper.encode(emptyWrapper).finish();
    await expect(handler.handleProjectInitTask(buf)).rejects.toThrow('missing project_init_task');
  });

  // Partition: missing projectId
  it('throws when ProjectInitTask has no projectId', async () => {
    const handler = makeHandler();
    const task = ProjectInitTask.create({ repos: [] }); // no projectId
    const wrapper = TaskWrapper.create({ projectInitTask: task });
    const buf = TaskWrapper.encode(wrapper).finish();
    await expect(handler.handleProjectInitTask(buf)).rejects.toThrow('projectId is required');
  });

  // Partition: empty repos → returns true immediately
  it('returns true immediately when repos list is empty', async () => {
    const handler = makeHandler();
    const buf = buildSerializedWrapper({ projectId: 'proj-1', repos: [] });
    const result = await handler.handleProjectInitTask(buf);
    expect(result).toBe(true);
  });

  // Partition: all repos succeed
  it('returns true when all repos initialize successfully', async () => {
    const mockGithub = {
      getOctokit: jest.fn().mockResolvedValue({
        rest: {
          repos: {
            get: jest.fn().mockResolvedValue({ data: { id: 1, full_name: 'o/r', name: 'r', owner: { login: 'o' } } }),
          },
        },
      }),
    };
    const mockDocService = {
      initializeProject: jest.fn().mockResolvedValue({ taskId: 't', correlationId: 'c' }),
    };

    const handler = makeHandler({ githubService: mockGithub, documentationService: mockDocService });

    const { InitRepository } = protobuf.documentation;
    const repo = InitRepository.create({ fullName: 'o/r', installationId: '99' });
    const buf = buildSerializedWrapper({ projectId: 'proj-1', repos: [repo] });

    const result = await handler.handleProjectInitTask(buf);
    expect(result).toBe(true);
    expect(mockDocService.initializeProject).toHaveBeenCalledTimes(1);
  });

  // Partition: some repos fail (retryable) → retry scheduled
  it('schedules retry for retryable failures', async () => {
    const mockGithub = {
      getOctokit: jest.fn().mockResolvedValue({
        rest: {
          repos: { get: jest.fn().mockRejectedValue(Object.assign(new Error('server error'), { status: 500 })) },
        },
      }),
    };
    const mockMq = {
      publishTask: jest.fn().mockResolvedValue(undefined),
    };
    const handler = makeHandler({ githubService: mockGithub, mqService: mockMq });

    const { InitRepository } = protobuf.documentation;
    const repo = InitRepository.create({ fullName: 'o/r', installationId: '99' });
    const buf = buildSerializedWrapper({ projectId: 'proj-1', repos: [repo] });

    const result = await handler.handleProjectInitTask(buf);
    expect(result).toBe(true);
    expect(mockMq.publishTask).toHaveBeenCalledTimes(1); // retry scheduled
  });

  // Partition: some repos fail (non-retryable) → dead-lettered
  it('dead-letters non-retryable failures without scheduling retry', async () => {
    const mockGithub = {
      getOctokit: jest.fn().mockResolvedValue({
        rest: {
          repos: { get: jest.fn().mockRejectedValue(Object.assign(new Error('not found'), { status: 404 })) },
        },
      }),
    };
    const mockMq = {
      publishTask: jest.fn().mockResolvedValue(undefined),
      publishToDeadLetter: jest.fn().mockResolvedValue(undefined),
    };
    const handler = makeHandler({ githubService: mockGithub, mqService: mockMq });

    const { InitRepository } = protobuf.documentation;
    const repo = InitRepository.create({ fullName: 'o/r', installationId: '99' });
    const buf = buildSerializedWrapper({ projectId: 'proj-1', repos: [repo] });

    const result = await handler.handleProjectInitTask(buf);
    expect(result).toBe(true);
    expect(mockMq.publishToDeadLetter).toHaveBeenCalledTimes(1);
    // publishTask should NOT be called for a non-retryable failure
    expect(mockMq.publishTask).not.toHaveBeenCalled();
  });

  // Partition: missing installationId or fullName in repo message
  it('classifies missing installationId/fullName as non-retryable', async () => {
    const mockMq = {
      publishTask: jest.fn().mockResolvedValue(undefined),
      publishToDeadLetter: jest.fn().mockResolvedValue(undefined),
    };
    const handler = makeHandler({ mqService: mockMq });

    // Create a repo with empty fullName
    const { InitRepository } = protobuf.documentation;
    const badRepo = InitRepository.create({ fullName: '', installationId: '' });
    const buf = buildSerializedWrapper({ projectId: 'proj-1', repos: [badRepo] });

    const result = await handler.handleProjectInitTask(buf);
    expect(result).toBe(true);
    expect(mockMq.publishToDeadLetter).toHaveBeenCalledTimes(1);
  });
});
