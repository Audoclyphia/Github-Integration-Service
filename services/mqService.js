// services/mqService.js
import amqp from 'amqplib';
import Logger from '../utils/logger.js';
import { config } from '../utils/config.js';

class RabbitMQService {
  constructor() {
    this.connection = null;
    this.channel = null;
  }

  async connect() {
    try {
      this.connection = await amqp.connect(config.rabbitMQUrl);
      this.channel = await this.connection.createChannel();
      
      // Assert all queues exist
      await this.channel.assertQueue(config.queues.indexing, { durable: true });
      await this.channel.assertQueue(config.queues.generation, { durable: true });
      await this.channel.assertQueue(config.queues.results, { durable: true });
      await this.channel.assertQueue(config.queues.deadLetter, { durable: true });

      Logger.success('✅ Connected to RabbitMQ');
    } catch (error) {
      Logger.error('❌ RabbitMQ Connection Error:', error);
      process.exit(1);
    }
  }

  /**
   * PRODUCER: Send task to Indexing Pipeline
   * @param {Buffer|Object} data - Task data
   * @param {Object} options - Publishing options
   */
  async publishToIndexing(data, options = {}) {
    return this._publish(config.queues.indexing, data, options, 'Indexing');
  }

  /**
   * PRODUCER: Send task to AI Generation Service
   * @param {Buffer|Object} data - Task data
   * @param {Object} options - Publishing options
   */
  async publishToGeneration(data, options = {}) {
    return this._publish(config.queues.generation, data, options, 'Generation');
  }

  /**
   * PRODUCER: Send to dead letter queue
   * @param {Buffer|Object} data - Failed task data
   * @param {Object} options - Publishing options
   */
  async publishToDeadLetter(data, options = {}) {
    return this._publish(config.queues.deadLetter, data, options, 'DeadLetter');
  }

  /**
   * Generic publish with retry support
   * @param {string} queue - Queue name
   * @param {Buffer|Object} data - Task data
   * @param {Object} options - Publishing options
   * @param {string} label - Log label
   */
  async _publish(queue, data, options = {}, label = 'Task') {
    if (!this.channel) await this.connect();

    const { headers = {}, delay = 0, contentType } = options;

    try {
      const buffer = Buffer.isBuffer(data) 
        ? data 
        : Buffer.from(JSON.stringify(data));
      
      const publishOptions = {
        persistent: true,
        headers,
        ...(contentType && { contentType })
      };

      if (delay > 0) {
        setTimeout(() => {
          this.channel.sendToQueue(queue, buffer, publishOptions);
          Logger.info(`[MQ Producer] ${label} task sent to ${queue} after ${delay}ms delay`);
        }, delay);
      } else {
        this.channel.sendToQueue(queue, buffer, publishOptions);
        Logger.info(`[MQ Producer] ${label} task sent to queue: ${queue}`);
      }
    } catch (error) {
      Logger.error(`[MQ Producer] Error publishing to ${queue}:`, error);
      throw error;
    }
  }

  /**
   * Legacy method - routes to indexing queue
   * @deprecated Use publishToIndexing or publishToGeneration instead
   */
  async publishTask(data, options = {}) {
    Logger.warning('[MQ Producer] Using deprecated publishTask - migrate to specific methods');
    return this.publishToIndexing(data, options);
  }

  /**
   * CONSUMER: Listen for completed documentation
   * @param {Function} handler - Handler function (content, retryCount)
   */
  async consumeResults(handler) {
    if (!this.channel) await this.connect();

    Logger.info(`[MQ Consumer] Waiting for messages in ${config.queues.results}...`);

    this.channel.prefetch(5);

    this.channel.consume(config.queues.results, async (msg) => {
      if (msg !== null) {
        try {
          const content = msg.content;
          const retryCount = msg.properties.headers?.['x-retry-count'] || 0;
          
          Logger.info(`[MQ Consumer] Received completed task (retry: ${retryCount})`);
          
          await handler(content, retryCount);

          this.channel.ack(msg);
        } catch (error) {
          Logger.error('[MQ Consumer] Error processing message:', error);
          // Nack and don't requeue - let retry logic handle it
          this.channel.nack(msg, false, false);
        }
      }
    });
  }

  /**
   * Graceful shutdown
   */
  async close() {
    try {
      if (this.channel) {
        await this.channel.close();
      }
      if (this.connection) {
        await this.connection.close();
      }
      Logger.info('[MQ] Connection closed gracefully');
    } catch (error) {
      Logger.error('[MQ] Error during shutdown:', error);
    }
  }
}

export default new RabbitMQService();