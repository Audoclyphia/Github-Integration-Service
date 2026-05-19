import { jest } from '@jest/globals';
import { ResultHandlerService } from '../documentationServices/resultHandlerService.js';
import Logger from '../../utils/logger.js';

describe('ResultHandlerService', () => {
  let resultHandler;
  let githubServiceMock;
  let platformSyncMock;

  beforeEach(() => {
    githubServiceMock = {
      getOctokit: jest.fn(),
      commitDocumentationFiles: jest.fn()
    };
    platformSyncMock = {
      publishSyncEvent: jest.fn()
    };
    
    resultHandler = new ResultHandlerService({ 
      githubService: githubServiceMock 
      // mqService could be passed here if needed, but not strictly needed for the tested methods
    });
    
    // Spy on logger
    jest.spyOn(Logger, 'info').mockImplementation(() => {});
    jest.spyOn(Logger, 'warning').mockImplementation(() => {});
    jest.spyOn(Logger, 'error').mockImplementation(() => {});
    jest.spyOn(Logger, 'success').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('buildPullRequestBody', () => {
    it('should format PR body correctly with base commit', () => {
      const mockTaskResult = {
        taskId: '12345',
        stats: { processing_time_seconds: 10.5, total_tokens: 500 },
        originalTask: {
          updateTask: {
            metadata: {
              labels: {
                base_sha: 'abcdef123456'
              }
            }
          }
        }
      };

      const mockFiles = [
        { path: 'docs/architecture.svg' },
        { path: 'docs/architecture.mmd' }
      ];

      const body = resultHandler.buildPullRequestBody(mockTaskResult, mockFiles);

      expect(body).toContain('## 📚 Automated Documentation Update');
      expect(body).toContain('- `docs/architecture.svg`');
      expect(body).toContain('- `docs/architecture.mmd`');
      expect(body).toContain('**Base Commit:** `abcdef123456`');
      expect(body).toContain('**Task ID:** `12345`');
    });

    it('should handle missing base commit gracefully', () => {
      const mockTaskResult = {
        taskId: '67890',
        stats: {},
        originalTask: {}
      };

      const body = resultHandler.buildPullRequestBody(mockTaskResult, []);
      expect(body).not.toContain('**Base Commit:**');
      expect(body).toContain('**Task ID:** `67890`');
    });
  });

  describe('finalizeDocumentation', () => {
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

      const result = await resultHandler.finalizeDocumentation(mockTaskResult);
      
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

      const result = await resultHandler.finalizeDocumentation(mockTaskResult);
      
      global.setTimeout = originalSetTimeout;

      expect(result.pullRequestNumber).toBe(100);
      expect(githubServiceMock.commitDocumentationFiles).toHaveBeenCalledTimes(3);
    });
  });
});
