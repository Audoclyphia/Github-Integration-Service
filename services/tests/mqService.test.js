import { jest } from '@jest/globals';

// Define the mocks before dynamic imports
const mockChannel = {
  assertQueue: jest.fn().mockResolvedValue({ queue: 'test' }),
  sendToQueue: jest.fn().mockReturnValue(true),
  prefetch: jest.fn().mockResolvedValue(),
  consume: jest.fn().mockResolvedValue({ consumerTag: 'abc' }),
  ack: jest.fn(),
  nack: jest.fn(),
  close: jest.fn().mockResolvedValue(),
  on: jest.fn()
};

const mockConfirmChannel = {
  assertQueue: jest.fn().mockResolvedValue({ queue: 'test' }),
  sendToQueue: jest.fn().mockReturnValue(true),
  prefetch: jest.fn().mockResolvedValue(),
  consume: jest.fn().mockResolvedValue({ consumerTag: 'abc' }),
  ack: jest.fn(),
  nack: jest.fn(),
  close: jest.fn().mockResolvedValue(),
  on: jest.fn(),
  waitForConfirms: jest.fn().mockResolvedValue()
};

const mockConnection = {
  createChannel: jest.fn().mockResolvedValue(mockChannel),
  createConfirmChannel: jest.fn().mockResolvedValue(mockConfirmChannel),
  close: jest.fn().mockResolvedValue(),
  on: jest.fn()
};

jest.unstable_mockModule('amqplib', () => ({
  default: {
    connect: jest.fn().mockResolvedValue(mockConnection)
  }
}));

jest.unstable_mockModule('../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    success: jest.fn(),
    error: jest.fn(),
    warning: jest.fn(),
    processing: jest.fn()
  }
}));

const amqp = (await import('amqplib')).default;
const Logger = (await import('../../utils/logger.js')).default;
const mqService = (await import('../mqService.js')).default;

describe('RabbitMQService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset service state
    mqService.connection = null;
    mqService.channel = null;
    mqService.consumeChannel = null;
    mqService.publishChannel = null;
    mqService.connectionPromise = null;
    mqService.consumers = [];
    mqService.isShuttingDown = false;
    mqService.isReconnecting = false;
  });

  afterEach(async () => {
    await mqService.close();
  });

  describe('connect', () => {
    it('should connect to rabbitmq and initialize channels and queues', async () => {
      await mqService.connect();

      expect(amqp.connect).toHaveBeenCalled();
      expect(mockConnection.createChannel).toHaveBeenCalled();
      expect(mockConnection.createConfirmChannel).toHaveBeenCalled();
      expect(mockChannel.assertQueue).toHaveBeenCalledTimes(6); // 6 configured queues
      expect(Logger.success).toHaveBeenCalledWith('✅ Connected to RabbitMQ');
    });

    it('should reuse connection promise if connecting simultaneously', async () => {
      const p1 = mqService.connect();
      const p2 = mqService.connect();
      await Promise.all([p1, p2]);

      expect(amqp.connect).toHaveBeenCalledTimes(1);
    });

    it('should retry connecting up to 5 times on failure', async () => {
      // Mock failure for the first 2 calls, then succeed
      amqp.connect
        .mockRejectedValueOnce(new Error('Connection failed'))
        .mockRejectedValueOnce(new Error('Connection failed'))
        .mockResolvedValueOnce(mockConnection);

      // Temporarily mock setTimeout to resolve immediately
      const originalSetTimeout = global.setTimeout;
      global.setTimeout = (cb) => cb();

      try {
        await mqService.connect();
        expect(amqp.connect).toHaveBeenCalledTimes(3);
        expect(Logger.error).toHaveBeenCalledWith(
          expect.stringContaining('RabbitMQ Connection Error. Retries left: 4'),
          expect.any(Error)
        );
      } finally {
        global.setTimeout = originalSetTimeout;
      }
    });
  });

  describe('publishing tasks', () => {
    beforeEach(async () => {
      await mqService.connect();
    });

    it('should publish to indexing queue', async () => {
      const data = { test: 'data' };
      await mqService.publishToIndexing(data);

      expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledWith(
        'audoc_indexing',
        expect.any(Buffer),
        expect.objectContaining({ persistent: true })
      );
    });

    it('should publish to generation queue', async () => {
      const data = { test: 'data' };
      await mqService.publishToGeneration(data);

      expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledWith(
        'audoc_generation',
        expect.any(Buffer),
        expect.objectContaining({ persistent: true })
      );
    });

    it('should publish to dead letter queue', async () => {
      const data = { reason: 'test failure' };
      await mqService.publishToDeadLetter(data);

      expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledWith(
        'audoc_dead_letter',
        expect.any(Buffer),
        expect.objectContaining({ persistent: true })
      );
    });

    it('should support buffer input directly', async () => {
      const data = Buffer.from('raw data');
      await mqService.publishTask('audoc_indexing', data);

      expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledWith(
        'audoc_indexing',
        data,
        expect.any(Object)
      );
    });

    it('should handle delay option by asserting and using delay queue', async () => {
      const data = { test: 'data' };
      await mqService.publishTask('audoc_indexing', data, { delay: 1000 });

      expect(mockChannel.assertQueue).toHaveBeenCalledWith('audoc_indexing_delay_1000', {
        durable: true,
        deadLetterExchange: '',
        deadLetterRoutingKey: 'audoc_indexing',
        messageTtl: 1000,
        expires: 2000
      });
      expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledWith(
        'audoc_indexing_delay_1000',
        expect.any(Buffer),
        expect.any(Object)
      );
    });
  });

  describe('publishTaskWithRetry', () => {
    it('should succeed on first try if publish succeeds', async () => {
      mockConfirmChannel.sendToQueue.mockReturnValueOnce(true);

      await mqService.publishTaskWithRetry('audoc_indexing', { foo: 'bar' });

      expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledTimes(1);
    });

    it('should retry and publish to dead letter queue when retries exhaust', async () => {
      // Mock failure
      mockConfirmChannel.sendToQueue.mockImplementation(() => {
        throw new Error('Publish error');
      });

      // Keep it fast
      const originalSetTimeout = global.setTimeout;
      global.setTimeout = (cb) => cb();

      try {
        await expect(
          mqService.publishTaskWithRetry(
            'audoc_indexing',
            { foo: 'bar' },
            { headers: { 'x-idempotency-key': 'key1' } },
            { maxAttempts: 2, initialDelayMs: 1 }
          )
        ).rejects.toThrow('Publish error');

        expect(mockConfirmChannel.sendToQueue).toHaveBeenCalledTimes(3); // 2 retries + 1 DLQ write
        expect(Logger.error).toHaveBeenCalledWith(
          expect.stringContaining('[MQ Producer] Failed to publish to dead letter queue'),
          expect.any(Error)
        );
      } finally {
        global.setTimeout = originalSetTimeout;
      }
    });
  });

  describe('consumers', () => {
    it('should subscribe to results', async () => {
      const handler = jest.fn();
      await mqService.consumeResults(handler);

      expect(mqService.consumers.length).toBe(1);
      expect(mqService.consumers[0].queue).toBe('audoc_results');
    });

    it('should subscribe to integration events', async () => {
      const handler = jest.fn();
      await mqService.consumeIntegration(handler);

      expect(mqService.consumers.length).toBe(1);
      expect(mqService.consumers[0].queue).toBe('audoc_integration');
    });

    it('should ignore duplicate subscription requests', async () => {
      const handler = jest.fn();
      await mqService.subscribe('audoc_results', handler);
      await mqService.subscribe('audoc_results', handler);

      expect(mqService.consumers.length).toBe(1);
      expect(Logger.warning).toHaveBeenCalledWith(
        '[MQ Consumer] Duplicate subscription ignored for queue audoc_results'
      );
    });

    it('should process consumed messages and ack them on success', async () => {
      const handler = jest.fn().mockResolvedValue(true);
      await mqService.subscribe('test_queue', handler);

      // Retrieve the consumer callback passed to mockChannel.consume
      const consumeCallback = mockChannel.consume.mock.calls[0][1];

      const testMsg = {
        content: Buffer.from('hello'),
        properties: {
          headers: {
            'x-retry-count': 2
          }
        }
      };

      await consumeCallback(testMsg);

      expect(handler).toHaveBeenCalledWith(testMsg.content, 2);
      expect(mockChannel.ack).toHaveBeenCalledWith(testMsg);
    });

    it('should nack messages on handler failure', async () => {
      const handler = jest.fn().mockRejectedValue(new Error('fail'));
      await mqService.subscribe('test_queue', handler);

      const consumeCallback = mockChannel.consume.mock.calls[0][1];
      const testMsg = {
        content: Buffer.from('hello'),
        properties: { headers: {} }
      };

      await consumeCallback(testMsg);

      expect(mockChannel.nack).toHaveBeenCalledWith(testMsg, false, false);
    });
  });
});
