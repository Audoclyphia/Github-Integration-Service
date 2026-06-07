import { jest } from '@jest/globals';

jest.unstable_mockModule('../services/documentationServices/index.js', () => ({
  documentationService: {
    handleTaskResult: jest.fn()
  },
  projectInitHandlerService: {
    handleProjectInitTask: jest.fn()
  }
}));

jest.unstable_mockModule('../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    success: jest.fn(),
    error: jest.fn(),
    warning: jest.fn(),
    processing: jest.fn()
  }
}));

const { handleTaskResult, handleProjectInitTask, initializeConsumers } = await import('../handlers/queueHandlers.js');
const { documentationService, projectInitHandlerService } = await import('../services/documentationServices/index.js');
const Logger = (await import('../utils/logger.js')).default;

describe('queueHandlers', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('handleTaskResult', () => {
    it('should process result successfully', async () => {
      documentationService.handleTaskResult.mockResolvedValueOnce(true);
      const content = Buffer.from('test-content');

      const result = await handleTaskResult(content, 2);

      expect(result).toBe(true);
      expect(documentationService.handleTaskResult).toHaveBeenCalledWith(content, 2);
      expect(Logger.processing).toHaveBeenCalledWith('Processing task result (attempt 3)');
      expect(Logger.success).toHaveBeenCalledWith('Task result processed successfully');
    });

    it('should propagate errors and log them', async () => {
      const error = new Error('Test DB connection error');
      documentationService.handleTaskResult.mockRejectedValueOnce(error);
      const content = Buffer.from('test-content');

      await expect(handleTaskResult(content, 0)).rejects.toThrow('Test DB connection error');
      expect(Logger.error).toHaveBeenCalledWith('Failed to handle task result:', error);
    });
  });

  describe('handleProjectInitTask', () => {
    it('should process project init task successfully', async () => {
      projectInitHandlerService.handleProjectInitTask.mockResolvedValueOnce(true);
      const content = Buffer.from('init-content');

      const result = await handleProjectInitTask(content, 0);

      expect(result).toBe(true);
      expect(projectInitHandlerService.handleProjectInitTask).toHaveBeenCalledWith(content, 0);
      expect(Logger.processing).toHaveBeenCalledWith('Processing project initialization task (attempt 1)');
      expect(Logger.success).toHaveBeenCalledWith('Project initialization task processed successfully');
    });

    it('should propagate errors and log them', async () => {
      const error = new Error('Init failure');
      projectInitHandlerService.handleProjectInitTask.mockRejectedValueOnce(error);
      const content = Buffer.from('init-content');

      await expect(handleProjectInitTask(content, 1)).rejects.toThrow('Init failure');
      expect(Logger.error).toHaveBeenCalledWith('Failed to handle project init task:', error);
    });
  });

  describe('initializeConsumers', () => {
    it('should subscribe handlers to appropriate MQ queues', async () => {
      const mockMqService = {
        consumeResults: jest.fn().mockResolvedValue(),
        consumeIntegration: jest.fn().mockResolvedValue()
      };

      await initializeConsumers(mockMqService);

      expect(mockMqService.consumeResults).toHaveBeenCalledWith(handleTaskResult);
      expect(mockMqService.consumeIntegration).toHaveBeenCalledWith(handleProjectInitTask);
      expect(Logger.info).toHaveBeenCalledWith('Initializing queue consumers...');
      expect(Logger.success).toHaveBeenCalledWith('Queue consumers initialized');
    });
  });
});
