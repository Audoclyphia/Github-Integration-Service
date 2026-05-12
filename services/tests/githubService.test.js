import { jest } from '@jest/globals';

// Mock Logger to prevent console spam during tests
jest.unstable_mockModule('../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    warning: jest.fn(),
    error: jest.fn(),
    success: jest.fn(),
    processing: jest.fn(),
    ai: jest.fn(),
    webhook: jest.fn()
  }
}));

// Mock config to prevent @octokit/auth-app error
jest.unstable_mockModule('../../utils/config.js', () => ({
  config: {
    githubAppId: '12345',
    githubPrivateKey: '-----BEGIN RSA PRIVATE KEY-----\nfake\n-----END RSA PRIVATE KEY-----'
  }
}));

// Import the service after mocking dependencies
const githubServiceModule = await import('../githubService.js');
const githubService = githubServiceModule.default;

describe('githubService', () => {
  describe('getCommitDetails', () => {
    let mockOctokit;
    let basePayload;

    beforeEach(() => {
      mockOctokit = {
        rest: {
          repos: {
            getContent: jest.fn().mockImplementation(async ({ path }) => {
              // Return 404 for ignore file candidates so tests don't change behaviour
              if (path === '.audocignore' || path === '.audoclyphiaignore') {
                const err = new Error('Not Found');
                err.status = 404;
                throw err;
              }
              return {
                data: {
                  content: Buffer.from(`content of ${path}`).toString('base64')
                }
              };
            })
          }
        }
      };

      basePayload = {
        repository: {
          name: 'test-repo',
          owner: { login: 'test-owner' }
        },
        after: 'final-sha-123',
        commits: []
      };
    });

    it('should handle an empty commits array', async () => {
      const result = await githubService.getCommitDetails(mockOctokit, basePayload);
      
      expect(result.commits).toEqual([]);
      expect(result.changedFiles).toEqual([]);
      expect(result.fileContents).toEqual({});
      
      // getContent is called by ignoreService to check for .audocignore and .audoclyphiaignore
      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(expect.objectContaining({ path: '.audocignore' }));
      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(expect.objectContaining({ path: '.audoclyphiaignore' }));
    });

    it('should aggregate added, modified, and removed files correctly across multiple commits', async () => {
      basePayload.commits = [
        {
          id: 'sha-1',
          message: 'First commit',
          added: ['file1.js'],
          modified: ['file2.js'],
          removed: ['file3.js']
        },
        {
          id: 'sha-2',
          message: 'Second commit',
          added: ['file4.js'],
          modified: ['file1.js'], // file1 was added in sha-1, modified here -> should remain 'added'
          removed: ['file2.js']   // file2 was modified in sha-1, removed here -> should become 'removed'
        }
      ];

      // Mock getContent to return base64 encoded content
      mockOctokit.rest.repos.getContent.mockImplementation(async ({ path }) => {
        return {
          data: {
            content: Buffer.from(`content of ${path}`).toString('base64')
          }
        };
      });

      const result = await githubService.getCommitDetails(mockOctokit, basePayload);

      // Check commits mapping
      expect(result.commits).toHaveLength(2);
      expect(result.commits[0].sha).toBe('sha-1');

      // Check changedFiles aggregation
      expect(result.changedFiles).toHaveLength(4); // file1, file2, file3, file4
      
      const file1 = result.changedFiles.find(f => f.filename === 'file1.js');
      expect(file1.status).toBe('added'); // Kept 'added' despite being modified later

      const file2 = result.changedFiles.find(f => f.filename === 'file2.js');
      expect(file2.status).toBe('removed'); // Overridden to 'removed'

      const file3 = result.changedFiles.find(f => f.filename === 'file3.js');
      expect(file3.status).toBe('removed');

      const file4 = result.changedFiles.find(f => f.filename === 'file4.js');
      expect(file4.status).toBe('added');

      // Check fileContents (should only fetch for 'added' and 'modified')
      // file1 and file4 are 'added', file2 and file3 are 'removed'
      // Note: getContent is also called twice by ignoreService (once for .audocignore, once for .audoclyphiaignore)
      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(expect.objectContaining({ path: 'file1.js', ref: 'final-sha-123' }));
      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(expect.objectContaining({ path: 'file4.js', ref: 'final-sha-123' }));

      expect(result.fileContents['file1.js']).toBe('content of file1.js');
      expect(result.fileContents['file4.js']).toBe('content of file4.js');
      expect(result.fileContents['file2.js']).toBeUndefined();
    });

    it('should handle API errors gracefully when fetching file content', async () => {
      basePayload.commits = [
        {
          id: 'sha-1',
          added: ['good-file.js', 'bad-file.js']
        }
      ];

      mockOctokit.rest.repos.getContent.mockImplementation(async ({ path }) => {
        if (path === '.audocignore' || path === '.audoclyphiaignore') {
          const err = new Error('Not Found');
          err.status = 404;
          throw err;
        }
        if (path === 'bad-file.js') {
          throw new Error('API Error');
        }
        return {
          data: {
            content: Buffer.from('good content').toString('base64')
          }
        };
      });

      const result = await githubService.getCommitDetails(mockOctokit, basePayload);

      expect(result.changedFiles).toHaveLength(2);
      expect(result.fileContents['good-file.js']).toBe('good content');
      expect(result.fileContents['bad-file.js']).toBeUndefined(); // Should just skip it and not crash
    });

    it('should handle a file being removed then re-added', async () => {
      basePayload.commits = [
        {
          id: 'sha-1',
          removed: ['file1.js']
        },
        {
          id: 'sha-2',
          added: ['file1.js']
        }
      ];

      mockOctokit.rest.repos.getContent.mockResolvedValue({
        data: { content: Buffer.from('new content').toString('base64') }
      });

      const result = await githubService.getCommitDetails(mockOctokit, basePayload);

      const file1 = result.changedFiles.find(f => f.filename === 'file1.js');
      expect(file1.status).toBe('added');
      expect(result.fileContents['file1.js']).toBe('new content');
    });

    it('should handle a file being added then removed', async () => {
      basePayload.commits = [
        {
          id: 'sha-1',
          added: ['file1.js']
        },
        {
          id: 'sha-2',
          removed: ['file1.js']
        }
      ];

      const result = await githubService.getCommitDetails(mockOctokit, basePayload);

      const file1 = result.changedFiles.find(f => f.filename === 'file1.js');
      expect(file1.status).toBe('removed');
      expect(result.fileContents['file1.js']).toBeUndefined();
      
      // getContent should only have been called by ignoreService, not for file1.js
      expect(mockOctokit.rest.repos.getContent).not.toHaveBeenCalledWith(expect.objectContaining({ path: 'file1.js' }));
      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(expect.objectContaining({ path: '.audocignore' }));
    });
  });
});
