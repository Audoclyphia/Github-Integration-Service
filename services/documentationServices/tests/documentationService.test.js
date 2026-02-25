import { jest } from '@jest/globals';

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

  beforeEach(() => {
    // 1. Create mock versions of the dependencies
    mockGithubService = {
      getRepositoryData: jest.fn()
    };
    
    mockTaskMapper = {
      buildInitializeTask: jest.fn(),
      wrapTask: jest.fn()
    };
    
    mockTaskPublisher = {
      setMqService: jest.fn(),
      publishInitializeTask: jest.fn()
    };

    const mockResultHandler = { setGithubService: jest.fn(), setMqService: jest.fn() };

    // 2. Inject mocks into the service
    documentationService = new DocumentationService({
      githubService: mockGithubService,
      taskMapper: mockTaskMapper,
      taskPublisher: mockTaskPublisher,
      resultHandler: mockResultHandler,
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
});