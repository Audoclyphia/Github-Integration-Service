/**
 * Tests for documentationServices/resultHandlerService.js
 *
 * Strategy: Input-Space Partitioning + Branch Coverage
 *
 * Key partitions:
 *   shouldRetry:
 *     - retryCount >= MAX_RETRIES
 *     - non-retryable error code present
 *     - retryable (no blocking codes, count < max)
 *
 *   handleTaskResult (dispatch):
 *     - SUCCESS, PARTIAL_SUCCESS, FAILED, TIMEOUT, CANCELLED, unknown status
 *     - decode error → rethrows
 *
 *   buildPullRequestBody:
 *     - with stats / without stats
 *     - with warnings / without warnings
 *     - with baseSha / without baseSha
 *
 *   convertFilesToGitHubFormat:
 *     - typical file list
 *     - empty list
 *
 *   logStats:
 *     - stats present / absent
 *     - tokenUsage present / absent
 *
 *   extractRepositoryInfo:
 *     - typical result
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

const { ResultHandlerService, createResultHandlerService } = await import(
  '../resultHandlerService.js'
);
const { createRequire } = await import('module');
const require = createRequire(import.meta.url);
const protobuf = require('../../../generated/documentation_service.pb.cjs');
const { TaskResult } = protobuf.documentation;

// ─────────────────────────────────────────────────────────────────────────────
// shouldRetry
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - shouldRetry', () => {
  let handler;
  beforeEach(() => { handler = new ResultHandlerService(); });

  // Partition: retry count at max
  it('returns false when currentRetryCount >= MAX_RETRIES (3)', () => {
    const taskResult = { errors: [] };
    expect(handler.shouldRetry(taskResult, 3)).toBe(false);
    expect(handler.shouldRetry(taskResult, 5)).toBe(false);
  });

  // Partition: retry count under max, no blocking errors
  it('returns true when count < 3 and no non-retryable error codes', () => {
    const taskResult = { errors: [{ code: 'SOME_RETRYABLE_ERROR' }] };
    expect(handler.shouldRetry(taskResult, 0)).toBe(true);
    expect(handler.shouldRetry(taskResult, 2)).toBe(true);
  });

  // Partition: non-retryable error codes
  const nonRetryableCodes = [
    'INVALID_REPOSITORY',
    'PERMISSION_DENIED',
    'REPOSITORY_NOT_FOUND',
    'INVALID_CONFIGURATION',
    'UNSUPPORTED_LANGUAGE',
  ];

  for (const code of nonRetryableCodes) {
    it(`returns false for non-retryable error code "${code}"`, () => {
      const taskResult = { errors: [{ code }] };
      expect(handler.shouldRetry(taskResult, 0)).toBe(false);
    });
  }

  // Partition: empty errors array
  it('returns true when errors array is empty and count < max', () => {
    expect(handler.shouldRetry({ errors: [] }, 0)).toBe(true);
  });

  // Partition: null errors
  it('returns true when errors is null/undefined and count < max', () => {
    expect(handler.shouldRetry({ errors: null }, 1)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// buildPullRequestBody
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - buildPullRequestBody', () => {
  let handler;
  beforeEach(() => { handler = new ResultHandlerService(); });

  const baseTaskResult = {
    taskId: 'task-001',
    stats: null,
    warnings: [],
    originalTask: null,
  };

  // Partition: minimal (no stats, no warnings, no baseSha)
  it('contains required sections without optional data', () => {
    const files = [{ path: 'README.md' }, { path: 'docs/api.md' }];
    const body = handler.buildPullRequestBody(baseTaskResult, files);

    expect(body).toContain('task-001');
    expect(body).toContain('README.md');
    expect(body).toContain('docs/api.md');
    expect(body).not.toContain('Generation Stats');
    expect(body).not.toContain('Warnings');
    expect(body).not.toContain('Base Commit');
  });

  // Partition: with stats
  it('includes Generation Stats section when stats present', () => {
    const result = {
      ...baseTaskResult,
      stats: { totalFiles: 3, totalTokens: 1500, processingTimeSeconds: 2.5 },
    };
    const body = handler.buildPullRequestBody(result, [{ path: 'README.md' }]);
    expect(body).toContain('Generation Stats');
    expect(body).toContain('Files Generated');
    expect(body).toContain('Tokens Used');
    expect(body).toContain('Processing Time');
  });

  // Partition: with warnings
  it('includes Warnings section when warnings present', () => {
    const result = { ...baseTaskResult, warnings: ['File too large', 'Rate limit hit'] };
    const body = handler.buildPullRequestBody(result, [{ path: 'f.md' }]);
    expect(body).toContain('Warnings');
    expect(body).toContain('File too large');
    expect(body).toContain('Rate limit hit');
  });

  // Partition: with baseSha
  it('includes Base Commit line when baseSha present in originalTask labels', () => {
    const result = {
      ...baseTaskResult,
      originalTask: {
        updateTask: { metadata: { labels: { base_sha: 'abc123def' } } },
      },
    };
    const body = handler.buildPullRequestBody(result, [{ path: 'README.md' }]);
    expect(body).toContain('Base Commit');
    expect(body).toContain('abc123def');
  });

  // Partition: empty file list
  it('handles empty file list gracefully', () => {
    const body = handler.buildPullRequestBody(baseTaskResult, []);
    expect(body).toContain('task-001');
    expect(body).toContain('Files Changed');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// convertFilesToGitHubFormat
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - convertFilesToGitHubFormat', () => {
  let handler;
  beforeEach(() => { handler = new ResultHandlerService(); });

  it('maps protobuf file fields to GitHub format', () => {
    const files = [
      { path: 'README.md', content: '# Hello' },
      { path: 'docs/api.md', content: '## API' },
    ];
    const result = handler.convertFilesToGitHubFormat(files);
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({ path: 'README.md', content: '# Hello', encoding: 'utf-8' });
    expect(result[1]).toEqual({ path: 'docs/api.md', content: '## API', encoding: 'utf-8' });
  });

  it('sanitizes paths with URI scheme (repo://)', () => {
    const files = [
      { path: 'repo://Marcelino-10/test/test2.py#FILE:test2.py', content: 'print("hello")' },
      { path: 'repo://owner/repo/src/main.js#FILE:main.js', content: 'console.log("hi")' },
    ];
    const result = handler.convertFilesToGitHubFormat(files);
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({ path: 'test2.py', content: 'print("hello")', encoding: 'utf-8' });
    expect(result[1]).toEqual({ path: 'src/main.js', content: 'console.log("hi")', encoding: 'utf-8' });
  });

  it('removes fragment identifiers from paths', () => {
    const files = [
      { path: 'README.md#section', content: '# Hello' },
      { path: 'docs/api.md#fragment', content: '## API' },
    ];
    const result = handler.convertFilesToGitHubFormat(files);
    expect(result).toHaveLength(2);
    expect(result[0]).toEqual({ path: 'README.md', content: '# Hello', encoding: 'utf-8' });
    expect(result[1]).toEqual({ path: 'docs/api.md', content: '## API', encoding: 'utf-8' });
  });

  it('handles paths with both URI scheme and fragment', () => {
    const files = [
      { path: 'repo://owner/repo/CHANGELOG.md#FILE:CHANGELOG.md', content: '# Changelog' },
    ];
    const result = handler.convertFilesToGitHubFormat(files);
    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({ path: 'CHANGELOG.md', content: '# Changelog', encoding: 'utf-8' });
  });

  it('returns empty array for empty input', () => {
    expect(handler.convertFilesToGitHubFormat([])).toEqual([]);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// logStats
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - logStats', () => {
  let handler;

  beforeEach(() => {
    handler = new ResultHandlerService();
    jest.clearAllMocks();
  });

  // Partition: no stats → returns early, no log output
  it('does nothing when stats is null', async () => {
    const Logger = (await import('../../../utils/logger.js')).default;
    handler.logStats({ stats: null });
    expect(Logger.info).not.toHaveBeenCalled();
  });

  // Partition: stats without tokenUsage
  it('logs basic stats without tokenUsage section', async () => {
    const Logger = (await import('../../../utils/logger.js')).default;
    handler.logStats({
      stats: { totalFiles: 5, totalTokens: 2000, processingTimeSeconds: 3.0, modelsUsed: [], apiCalls: 10 },
    });
    expect(Logger.info).toHaveBeenCalledWith(expect.stringContaining('Files'));
  });

  // Partition: stats with tokenUsage and modelsUsed
  it('logs tokenUsage by model when present', async () => {
    const Logger = (await import('../../../utils/logger.js')).default;
    handler.logStats({
      stats: {
        totalFiles: 2,
        totalTokens: 1000,
        processingTimeSeconds: 1.5,
        modelsUsed: ['gpt-4'],
        apiCalls: 5,
        tokenUsage: { 'gpt-4': 800 },
      },
    });
    expect(Logger.info).toHaveBeenCalledWith(expect.stringContaining('gpt-4'));
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// extractRepositoryInfo
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - extractRepositoryInfo', () => {
  let handler;
  beforeEach(() => { handler = new ResultHandlerService(); });

  it('extracts correct repo info from a task result', () => {
    const taskResult = {
      repository: { name: 'my-repo', owner: 'acme', fullName: 'acme/my-repo' },
      installationId: '777',
    };
    const info = handler.extractRepositoryInfo(taskResult);
    expect(info).toEqual({
      name: 'my-repo',
      owner: 'acme',
      fullName: 'acme/my-repo',
      installationId: '777',
    });
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// handleTaskResult – status dispatch (unit-level with internal method mocks)
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - handleTaskResult dispatch', () => {
  let handler;

  // Build a minimal valid serialized TaskResult for a given status
  function buildSerializedResult(statusKey, extras = {}) {
    const statusEnum = TaskResult.TaskStatus[statusKey];
    const msg = TaskResult.create({
      taskId: 'test-task-id',
      status: statusEnum,
      repository: { name: 'r', owner: 'o', fullName: 'o/r', defaultBranch: 'main' },
      ...extras,
    });
    return TaskResult.encode(msg).finish();
  }

  beforeEach(() => {
    handler = new ResultHandlerService({
      githubService: { getOctokit: jest.fn(), commitDocumentationFiles: jest.fn() },
      mqService: { publishToIndexing: jest.fn(), publishToDeadLetter: jest.fn() },
    });

    // Stub internal handlers to avoid real async work
    handler.handleSuccess = jest.fn().mockResolvedValue();
    handler.handlePartialSuccess = jest.fn().mockResolvedValue();
    handler.handleFailure = jest.fn().mockResolvedValue();
    handler.handleTimeout = jest.fn().mockResolvedValue();
    handler.handleCancelled = jest.fn();
  });

  // Partition: SUCCESS
  it('calls handleSuccess for SUCCESS status', async () => {
    const buf = buildSerializedResult('SUCCESS');
    const ok = await handler.handleTaskResult(buf);
    expect(handler.handleSuccess).toHaveBeenCalledTimes(1);
    expect(ok).toBe(true);
  });

  // Partition: PARTIAL_SUCCESS
  it('calls handlePartialSuccess for PARTIAL_SUCCESS status', async () => {
    const buf = buildSerializedResult('PARTIAL_SUCCESS');
    await handler.handleTaskResult(buf);
    expect(handler.handlePartialSuccess).toHaveBeenCalledTimes(1);
  });

  // Partition: FAILED
  it('calls handleFailure for FAILED status', async () => {
    const buf = buildSerializedResult('FAILED');
    await handler.handleTaskResult(buf);
    expect(handler.handleFailure).toHaveBeenCalledTimes(1);
  });

  // Partition: TIMEOUT
  it('calls handleTimeout for TIMEOUT status', async () => {
    const buf = buildSerializedResult('TIMEOUT');
    await handler.handleTaskResult(buf);
    expect(handler.handleTimeout).toHaveBeenCalledTimes(1);
  });

  // Partition: CANCELLED
  it('calls handleCancelled for CANCELLED status', async () => {
    const buf = buildSerializedResult('CANCELLED');
    await handler.handleTaskResult(buf);
    expect(handler.handleCancelled).toHaveBeenCalledTimes(1);
  });

  // Partition: invalid / corrupt bytes → should rethrow
  it('rethrows error when decode fails', async () => {
    const invalid = Buffer.from('not-a-protobuf');
    await expect(handler.handleTaskResult(invalid)).rejects.toThrow();
  });

  // Partition: retryCount forwarded to handleFailure
  it('forwards retryCount to handleFailure', async () => {
    const buf = buildSerializedResult('FAILED');
    await handler.handleTaskResult(buf, 2);
    expect(handler.handleFailure).toHaveBeenCalledWith(expect.anything(), 2);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// handleCancelled (sync)
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - handleCancelled', () => {
  it('logs cancellation without throwing', () => {
    const handler = new ResultHandlerService();
    expect(() => handler.handleCancelled({ taskId: 'cancel-me' })).not.toThrow();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// createResultHandlerService factory
// ─────────────────────────────────────────────────────────────────────────────

describe('createResultHandlerService', () => {
  it('creates a ResultHandlerService instance', () => {
    const svc = createResultHandlerService({});
    expect(svc).toBeInstanceOf(ResultHandlerService);
  });

  it('sets dependencies passed to the factory', () => {
    const mockGithub = {};
    const svc = createResultHandlerService({ githubService: mockGithub });
    expect(svc.githubService).toBe(mockGithub);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// finalizeDocumentation
// ─────────────────────────────────────────────────────────────────────────────

describe('ResultHandlerService - finalizeDocumentation', () => {
  let handler;
  let githubServiceMock;

  beforeEach(() => {
    githubServiceMock = {
      getOctokit: jest.fn(),
      commitDocumentationFiles: jest.fn()
    };
    handler = new ResultHandlerService({
      githubService: githubServiceMock
    });
  });

  it('should skip update if existing PR is based on a newer commit (stale task)', async () => {
    const mockOctokit = {
      rest: {
        repos: {
          get: jest.fn().mockResolvedValue({ data: { default_branch: 'main' } })
        },
        pulls: {
          list: jest.fn().mockResolvedValue({
            data: [
              {
                number: 42,
                body: '**Base Commit:** `abcdef123456`'
              }
            ]
          })
        }
      }
    };
    githubServiceMock.getOctokit.mockResolvedValue(mockOctokit);

    const mockTaskResult = {
      taskId: 'stale-123',
      installationId: '111',
      generatedFiles: [{ path: 'test.md', content: 'test' }],
      originalTask: {
        updateTask: {
          metadata: {
            labels: {
              base_sha: '123456abcdef'
            }
          }
        }
      },
      repository: { owner: 'test', name: 'repo', defaultBranch: 'main' }
    };

    const result = await handler.finalizeDocumentation(mockTaskResult);
    
    expect(result.status).toBe('skipped');
    expect(result.reason).toBe('stale_task');
    expect(githubServiceMock.commitDocumentationFiles).not.toHaveBeenCalled();
  });

  it('should retry on 422 conflict errors and eventually succeed', async () => {
    const mockOctokit = {
      rest: {
        pulls: {
          list: jest.fn().mockResolvedValue({ data: [] })
        }
      }
    };
    githubServiceMock.getOctokit.mockResolvedValue(mockOctokit);

    const conflictError = new Error('Validation failed');
    conflictError.status = 422;

    // Fail twice with 422, then succeed
    githubServiceMock.commitDocumentationFiles
      .mockRejectedValueOnce(conflictError)
      .mockRejectedValueOnce(conflictError)
      .mockResolvedValueOnce({ pullRequestNumber: 100, pullRequestUrl: 'http://pr', branchName: 'audoclyphia/docs' });

    // Faster backoff for testing
    const originalSetTimeout = global.setTimeout;
    global.setTimeout = (cb) => originalSetTimeout(cb, 1);

    const mockTaskResult = {
      taskId: 'retry-123',
      installationId: '111',
      generatedFiles: [{ path: 'test.md', content: 'test' }],
      repository: { owner: 'test', name: 'repo', defaultBranch: 'main' }
    };

    const result = await handler.finalizeDocumentation(mockTaskResult);
    
    global.setTimeout = originalSetTimeout;

    expect(result.pullRequestNumber).toBe(100);
    expect(githubServiceMock.commitDocumentationFiles).toHaveBeenCalledTimes(3);
  });
});
