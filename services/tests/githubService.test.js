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

  describe('getCurrentReadmeFiles', () => {
    let mockOctokit;
    let mockRepository;

    beforeEach(() => {
      mockRepository = {
        owner: { login: 'test-owner' },
        name: 'test-repo',
        default_branch: 'main'
      };

      mockOctokit = {
        rest: {
          git: {
            getTree: jest.fn().mockResolvedValue({
              data: {
                tree: [
                  { path: 'README.md', type: 'blob' },
                  { path: 'ARCHITECTURE.md', type: 'blob' },
                  { path: 'docs/README.md', type: 'blob' },
                  { path: 'api_documentation.yaml', type: 'blob' },
                  { path: 'diagram.mmd', type: 'blob' },
                  { path: 'src/index.js', type: 'blob' }, // Should not be fetched
                  { path: 'CONTRIBUTING.md', type: 'blob' }
                ]
              }
            })
          },
          repos: {
            getContent: jest.fn().mockImplementation(async ({ path }) => {
              return {
                data: {
                  content: Buffer.from(`content of ${path}`).toString('base64')
                }
              };
            })
          }
        }
      };
    });

    it('should fetch all documentation files including .md, .yaml, .mmd', async () => {
      const result = await githubService.getCurrentReadmeFiles(mockOctokit, mockRepository);

      expect(result).toHaveProperty(['README.md']);
      expect(result).toHaveProperty(['ARCHITECTURE.md']);
      expect(result).toHaveProperty(['docs/README.md']);
      expect(result).toHaveProperty(['api_documentation.yaml']);
      expect(result).toHaveProperty(['diagram.mmd']);
      expect(result).toHaveProperty(['CONTRIBUTING.md']);
      expect(result).not.toHaveProperty(['src/index.js']); // Code files should not be fetched
      expect(Object.keys(result)).toHaveLength(6);
    });

    it('should fetch from specified branch when branch parameter is provided', async () => {
      await githubService.getCurrentReadmeFiles(mockOctokit, mockRepository, 'feature-branch');

      expect(mockOctokit.rest.git.getTree).toHaveBeenCalledWith({
        owner: 'test-owner',
        repo: 'test-repo',
        tree_sha: 'heads/feature-branch',
        recursive: true
      });

      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(
        expect.objectContaining({ ref: 'feature-branch' })
      );
    });

    it('should use default branch when branch parameter is not provided', async () => {
      await githubService.getCurrentReadmeFiles(mockOctokit, mockRepository);

      expect(mockOctokit.rest.git.getTree).toHaveBeenCalledWith({
        owner: 'test-owner',
        repo: 'test-repo',
        tree_sha: 'heads/main',
        recursive: true
      });

      expect(mockOctokit.rest.repos.getContent).toHaveBeenCalledWith(
        expect.objectContaining({ ref: undefined })
      );
    });

    it('should handle 404 errors gracefully', async () => {
      mockOctokit.rest.git.getTree.mockRejectedValue({ status: 404 });

      const result = await githubService.getCurrentReadmeFiles(mockOctokit, mockRepository);

      expect(result).toEqual({});
    });

    it('should handle individual file fetch errors gracefully', async () => {
      mockOctokit.rest.repos.getContent.mockImplementation(async ({ path }) => {
        if (path === 'README.md') {
          throw new Error('Not Found');
        }
        return {
          data: {
            content: Buffer.from(`content of ${path}`).toString('base64')
          }
        };
      });

      const result = await githubService.getCurrentReadmeFiles(mockOctokit, mockRepository);

      expect(result).not.toHaveProperty(['README.md']);
      expect(result).toHaveProperty(['ARCHITECTURE.md']);
      expect(Object.keys(result)).toHaveLength(5); // All except README.md
    });
  });

  describe('commitDocumentationFiles', () => {
    let mockOctokit;
    let mockRepository;

    beforeEach(() => {
      mockRepository = {
        owner: { login: 'test-owner' },
        name: 'test-repo',
        default_branch: 'main'
      };

      mockOctokit = {
        rest: {
          git: {
            getRef: jest.fn().mockImplementation(async ({ ref }) => {
              if (ref === 'heads/main') return { data: { object: { sha: 'main-sha' } } };
              if (ref === 'heads/autodoc/docs') return { data: { object: { sha: 'docs-sha' } } };
              const err = new Error('Not Found');
              err.status = 404;
              throw err;
            }),
            createRef: jest.fn().mockResolvedValue({}),
            updateRef: jest.fn().mockResolvedValue({}),
            getCommit: jest.fn().mockResolvedValue({
              data: { tree: { sha: 'tree-sha' } }
            }),
            createBlob: jest.fn().mockResolvedValue({
              data: { sha: 'blob-sha' }
            }),
            createTree: jest.fn().mockResolvedValue({
              data: { sha: 'new-tree-sha' }
            }),
            createCommit: jest.fn().mockResolvedValue({
              data: { sha: 'new-commit-sha' }
            })
          },
          pulls: {
            list: jest.fn().mockResolvedValue({ data: [] }),
            create: jest.fn().mockResolvedValue({
              data: { html_url: 'http://pr', number: 1 }
            })
          }
        }
      };

      // Mock createOrUpdatePullRequest to avoid deeper nesting
      jest.spyOn(githubService, 'createOrUpdatePullRequest').mockResolvedValue({
        html_url: 'http://pr',
        number: 1
      });
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it('should force reset the docs branch to main when appendCommit is false', async () => {
      await githubService.commitDocumentationFiles(
        mockOctokit, 
        mockRepository, 
        [{ path: 'README.md', content: 'test' }], 
        'Test commit', 
        { appendCommit: false }
      );
      
      // Should have gotten main branch
      expect(mockOctokit.rest.git.getRef).toHaveBeenCalledWith(expect.objectContaining({ ref: 'heads/main' }));
      
      // Should update ref of docs branch to main-sha (force resetting)
      expect(mockOctokit.rest.git.updateRef).toHaveBeenCalledWith(expect.objectContaining({
        ref: 'heads/autodoc/docs',
        sha: 'main-sha',
        force: true
      }));
      
      // The base tree for the new commit should be main-sha's tree
      expect(mockOctokit.rest.git.getCommit).toHaveBeenCalledWith(expect.objectContaining({ commit_sha: 'main-sha' }));
    });

    it('should append to the docs branch when appendCommit is true', async () => {
      await githubService.commitDocumentationFiles(
        mockOctokit, 
        mockRepository, 
        [{ path: 'README.md', content: 'test' }], 
        'Test commit', 
        { targetBranch: 'autodoc/docs', appendCommit: true }
      );
      
      // Should get both main and docs refs
      expect(mockOctokit.rest.git.getRef).toHaveBeenCalledWith(expect.objectContaining({ ref: 'heads/main' }));
      expect(mockOctokit.rest.git.getRef).toHaveBeenCalledWith(expect.objectContaining({ ref: 'heads/autodoc/docs' }));
      
      // Should NOT force reset the docs branch to main
      expect(mockOctokit.rest.git.updateRef).not.toHaveBeenCalledWith(expect.objectContaining({
        sha: 'main-sha',
        force: true
      }));
      
      // The base tree for the new commit should be docs-sha's tree
      expect(mockOctokit.rest.git.getCommit).toHaveBeenCalledWith(expect.objectContaining({ commit_sha: 'docs-sha' }));
      
      // The new commit should use docs-sha as parent
      expect(mockOctokit.rest.git.createCommit).toHaveBeenCalledWith(expect.objectContaining({ parents: ['docs-sha'] }));
    });
  });
});
