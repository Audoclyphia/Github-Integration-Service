import { describe, jest } from '@jest/globals';

// Mock githubService before importing DocumentationService
jest.unstable_mockModule('../../githubService.js', () => ({
  default: {
    getRepositoryData: jest.fn()
  }
}));

const { DocumentationService } = await import('../documentationService.js');

describe('DocumentationService', () => {
  let documentationService;
  let mockGithubService;
  let mockTaskMapper;
  let mockTaskPublisher;
  let mockSupabaseService;

  beforeEach(() => {
    // 1. Create mock versions of the dependencies
    mockGithubService = {
      getRepositoryData: jest.fn()
    };
    
    mockTaskMapper = {
      buildInitializeTask: jest.fn(),
      buildFeedbackTask: jest.fn(),
      wrapTask: jest.fn()
    };
    
    mockTaskPublisher = {
      setMqService: jest.fn(),
      publishInitializeTask: jest.fn(),
      publishFeedbackTask: jest.fn()
    };

    const mockResultHandler = { setGithubService: jest.fn(), setMqService: jest.fn() };
    mockSupabaseService = {
      acquireCooldown: jest.fn().mockResolvedValue(true),
      insertDocumentationFiles: jest.fn().mockResolvedValue()
    };

    // 2. Inject mocks into the service
    documentationService = new DocumentationService({
      githubService: mockGithubService,
      taskMapper: mockTaskMapper,
      taskPublisher: mockTaskPublisher,
      resultHandler: mockResultHandler,
      supabaseService: mockSupabaseService,
      mqService: {} // Dummy MQ service
    });
  });

  describe('initializeProject', () => {
    it('should return false if repository has no structure', async () => {
      // Arrange: Mock github service to return empty structure
      mockGithubService.getRepositoryData.mockResolvedValue({ structure: [] });
      
      const mockRepo = { full_name: 'test/repo' };
      
      // Act
      const result = await documentationService.initializeProject({}, mockRepo, 123);
      
      // Assert
      expect(result).toBe(false);
      expect(mockGithubService.getRepositoryData).toHaveBeenCalledTimes(1);
      expect(mockTaskPublisher.publishInitializeTask).not.toHaveBeenCalled();
    });

    it('should publish task and return tracking info for valid repo', async () => {
      // Arrange
      mockGithubService.getRepositoryData.mockResolvedValue({ 
        structure: [{ path: 'src/index.js', type: 'blob' }] 
      });
      
      mockTaskMapper.buildInitializeTask.mockReturnValue({
        task: {},
        taskId: 'task-123',
        correlationId: 'corr-123'
      });
      
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      
      const mockRepo = { full_name: 'test/repo' };

      // Act
      const result = await documentationService.initializeProject({}, mockRepo, 123);

      // Assert
      expect(result).toEqual({
        taskId: 'task-123',
        correlationId: 'corr-123',
        estimatedTime: '2-5 minutes'
      });
      expect(mockTaskPublisher.publishInitializeTask).toHaveBeenCalledWith(
        { wrapped: true },
        { correlationId: 'corr-123', repoFullName: 'test/repo', taskId: 'task-123' }
      );
    });
  });

  describe('retryGenerationFromPR', () => {
    let mockOctokit;
    let mockPayload;

    beforeEach(() => {
      mockOctokit = {
        rest: {
          issues: {
            listComments: jest.fn().mockResolvedValue({ data: [] })
          },
          pulls: {
            listReviews: jest.fn().mockResolvedValue({ data: [] }),
            listReviewComments: jest.fn().mockResolvedValue({ data: [] })
          }
        }
      };

      mockPayload = {
        action: 'closed',
        repository: {
          full_name: 'owner/repo',
          name: 'repo',
          owner: { login: 'owner' }
        },
        installation: { id: 99 },
        pull_request: {
          number: 7,
          merged: false,
          head: { sha: 'abc123' }
        }
      };
    });

    it('should abort when no feedback and not a silent rejection', async () => {
      // action != 'closed' means not a silent rejection either
      mockPayload.action = 'changes_requested';

      const result = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
      expect(result).toBeUndefined();
      expect(mockTaskMapper.buildFeedbackTask).not.toHaveBeenCalled();
    });

    it('should treat closed-without-merge and no comments as silent rejection', async () => {
      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {},
        taskId: 'task-456',
        correlationId: 'corr-456'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      const result = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

      expect(mockTaskMapper.buildFeedbackTask).toHaveBeenCalledWith(
        expect.objectContaining({
          isRejection: true,
          feedback: expect.stringContaining('closed the PR without merging')
        })
      );
      expect(result).toEqual({ taskId: 'task-456', correlationId: 'corr-456' });
    });

    it('should aggregate human feedback and publish a feedback task', async () => {
      mockOctokit.rest.issues.listComments.mockResolvedValue({
        data: [
          { user: { type: 'User', login: 'human' }, body: 'Needs more examples' }
        ]
      });
      mockOctokit.rest.pulls.listReviews.mockResolvedValue({
        data: [
          { user: { type: 'User', login: 'human' }, state: 'changes_requested', body: 'Fix the API section' }
        ]
      });

      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {},
        taskId: 'task-789',
        correlationId: 'corr-789'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      const result = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

      // Verify feedback was passed correctly
      const feedbackCall = mockTaskMapper.buildFeedbackTask.mock.calls[0][0];
      expect(feedbackCall.feedback).toContain('Needs more examples');
      expect(feedbackCall.feedback).toContain('Fix the API section');
      expect(feedbackCall.repoFullName).toBe('owner/repo');
      expect(feedbackCall.prNumber).toBe(7);
      expect(feedbackCall.installationId).toBe(99);
      expect(feedbackCall.repository).toBe(mockPayload.repository);

      // Verify publish was called with correct args
      expect(mockTaskPublisher.publishFeedbackTask).toHaveBeenCalledWith(
        { wrapped: true },
        { correlationId: 'corr-789', repoFullName: 'owner/repo', prNumber: 7, taskId: 'task-789' }
      );

      expect(result).toEqual({ taskId: 'task-789', correlationId: 'corr-789' });
    });

    it('should filter out bot comments', async () => {
      mockOctokit.rest.issues.listComments.mockResolvedValue({
        data: [
          { user: { type: 'Bot', login: 'audoclyphia[bot]' }, body: 'Bot comment' },
          { user: { type: 'User', login: 'dev' }, body: 'Human feedback' }
        ]
      });

      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {},
        taskId: 'task-x',
        correlationId: 'corr-x'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

      const feedbackCall = mockTaskMapper.buildFeedbackTask.mock.calls[0][0];
      expect(feedbackCall.feedback).toContain('Human feedback');
      expect(feedbackCall.feedback).not.toContain('Bot comment');
    });

    it('should pass per_page: 100 to all GitHub API calls', async () => {
      mockOctokit.rest.issues.listComments.mockResolvedValue({ data: [] });
      mockOctokit.rest.pulls.listReviews.mockResolvedValue({ data: [] });
      mockOctokit.rest.pulls.listReviewComments.mockResolvedValue({ data: [] });

      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {}, taskId: 'task-pg', correlationId: 'corr-pg'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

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

    it('should include line numbers and diff context for inline comments', async () => {
      mockOctokit.rest.pulls.listReviewComments.mockResolvedValue({
        data: [
          {
            user: { type: 'User', login: 'dev' },
            path: 'src/index.js',
            line: 42,
            original_line: null,
            diff_hunk: '@@ -40,3 +40,5 @@\n+  console.log("hello");',
            body: 'This should use a logger'
          }
        ]
      });

      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {}, taskId: 'task-ln', correlationId: 'corr-ln'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

      const feedbackCall = mockTaskMapper.buildFeedbackTask.mock.calls[0][0];
      expect(feedbackCall.feedback).toContain('[File: src/index.js, Line: 42]');
      expect(feedbackCall.feedback).toContain('This should use a logger');
      expect(feedbackCall.feedback).toContain('Diff context:');
      expect(feedbackCall.feedback).toContain('console.log("hello")');
    });

    it('should fall back to original_line when line is not set', async () => {
      mockOctokit.rest.pulls.listReviewComments.mockResolvedValue({
        data: [
          {
            user: { type: 'User', login: 'dev' },
            path: 'README.md',
            line: null,
            original_line: 10,
            diff_hunk: null,
            body: 'Typo here'
          }
        ]
      });

      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {}, taskId: 'task-ol', correlationId: 'corr-ol'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

      const feedbackCall = mockTaskMapper.buildFeedbackTask.mock.calls[0][0];
      expect(feedbackCall.feedback).toContain('[File: README.md, OriginalLine: 10]');
      expect(feedbackCall.feedback).not.toContain('Diff context:');
    });

    it('should filter out approved reviews from feedback', async () => {
      mockOctokit.rest.pulls.listReviews.mockResolvedValue({
        data: [
          { user: { type: 'User', login: 'approver' }, state: 'approved', body: 'LGTM' },
          { user: { type: 'User', login: 'reviewer' }, state: 'changes_requested', body: 'Fix the API section' }
        ]
      });

      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {}, taskId: 'task-af', correlationId: 'corr-af'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);

      const feedbackCall = mockTaskMapper.buildFeedbackTask.mock.calls[0][0];
      expect(feedbackCall.feedback).toContain('Fix the API section');
      expect(feedbackCall.feedback).not.toContain('LGTM');
    });

    it('should skip duplicate regeneration within cooldown window', async () => {
      mockTaskMapper.buildFeedbackTask.mockReturnValue({
        task: {}, taskId: 'task-dd', correlationId: 'corr-dd'
      });
      mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
      mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

      mockSupabaseService.acquireCooldown
        .mockResolvedValueOnce(true)
        .mockResolvedValueOnce(false);

      // First call — should publish
      const result1 = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
      expect(result1).toEqual({ taskId: 'task-dd', correlationId: 'corr-dd' });
      expect(mockTaskPublisher.publishFeedbackTask).toHaveBeenCalledTimes(1);
      expect(mockSupabaseService.acquireCooldown).toHaveBeenNthCalledWith(1, 'owner/repo#7', 30000);

      // Second call within cooldown — should be skipped
      const result2 = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
      expect(result2).toBeUndefined();
      expect(mockTaskPublisher.publishFeedbackTask).toHaveBeenCalledTimes(1); // still 1
      expect(mockSupabaseService.acquireCooldown).toHaveBeenNthCalledWith(2, 'owner/repo#7', 30000);
    });

    describe('cooldown behavior', () => {
      it('should allow regeneration when no cooldown exists', async () => {
        mockSupabaseService.acquireCooldown.mockResolvedValue(true);
        mockTaskMapper.buildFeedbackTask.mockReturnValue({ task: {}, taskId: 'task-1', correlationId: 'corr-1' });
        mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
        mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

        const result = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
        expect(result).toEqual({ taskId: 'task-1', correlationId: 'corr-1' });
        expect(mockTaskPublisher.publishFeedbackTask).toHaveBeenCalledTimes(1);
      });

      it('should skip regeneration when cooldown is active', async () => {
        mockSupabaseService.acquireCooldown.mockResolvedValue(false);

        const result = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
        expect(result).toBeUndefined();
        expect(mockTaskPublisher.publishFeedbackTask).not.toHaveBeenCalled();
      });

      it('should allow regeneration again after cooldown expiration', async () => {
        mockTaskMapper.buildFeedbackTask.mockReturnValue({ task: {}, taskId: 'task-2', correlationId: 'corr-2' });
        mockTaskMapper.wrapTask.mockReturnValue({ wrapped: true });
        mockTaskPublisher.publishFeedbackTask.mockResolvedValue();

        // First call fails to acquire cooldown (simulating active cooldown)
        mockSupabaseService.acquireCooldown.mockResolvedValueOnce(false);
        const result1 = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
        expect(result1).toBeUndefined();
        expect(mockTaskPublisher.publishFeedbackTask).not.toHaveBeenCalled();

        // Second call succeeds (simulating cooldown expired and successfully acquired)
        mockSupabaseService.acquireCooldown.mockResolvedValueOnce(true);
        const result2 = await documentationService.retryGenerationFromPR(mockOctokit, mockPayload);
        expect(result2).toEqual({ taskId: 'task-2', correlationId: 'corr-2' });
        expect(mockTaskPublisher.publishFeedbackTask).toHaveBeenCalledTimes(1);
      });
    });
  });
});