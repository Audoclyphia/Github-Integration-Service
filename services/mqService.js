// services/mqService.js
import amqp from 'amqplib';
import Logger from '../utils/logger.js';
import { config } from '../utils/config.js';

class RabbitMQService {
  constructor() {
    this.connection = null;
    this.channel = null;
    this.connectionPromise = null;
    this.consumers = [];
    this.isShuttingDown = false;
    this.isReconnecting = false;
  }

  async connect() {
    if (this.connectionPromise) return this.connectionPromise;
    
    this.connectionPromise = (async () => {
      let retries = 5;
      while (retries > 0 && !this.isShuttingDown) {
        try {
          this.connection = await amqp.connect(config.rabbitMQUrl);
          // Create separate channels for consuming and publishing to avoid
          // cross-role blocking and to allow per-role QoS tuning.
          this.consumeChannel = await this.connection.createChannel();
          // Use a confirm channel for publishing when available to improve
          // reliability without changing message semantics.
          try {
            this.publishChannel = await this.connection.createConfirmChannel();
          } catch (e) {
            // Fallback to a normal channel if confirm channel not available
            this.publishChannel = await this.connection.createChannel();
          }
          // Keep `channel` for backward compatibility (most code uses this.channel)
          this.channel = this.consumeChannel;
          
          // Assert all queues exist
          await this.channel.assertQueue(config.queues.platformSync, { durable: true });
          await this.channel.assertQueue(config.queues.indexing, { durable: true });
          await this.channel.assertQueue(config.queues.generation, { durable: true });
          await this.channel.assertQueue(config.queues.results, { durable: true });
          await this.channel.assertQueue(config.queues.integration, { durable: true });
          await this.channel.assertQueue(config.queues.deadLetter, { durable: true });

          const currentConnection = this.connection;
          const currentConsumeChannel = this.consumeChannel;
          const currentPublishChannel = this.publishChannel;

          currentConnection.on('error', (err) => {
            if (this.isShuttingDown || this.connection !== currentConnection) return;
            Logger.error('RabbitMQ connection error', err);
            this.connectionPromise = null;
            this.channel = null;
            this.reconnect();
          });
          
          currentConnection.on('close', () => {
            if (this.isShuttingDown || this.connection !== currentConnection) return;
            Logger.warning('RabbitMQ connection closed');
            this.connectionPromise = null;
            this.channel = null;
            this.reconnect();
          });

          currentConsumeChannel.on('error', (err) => {
            if (this.isShuttingDown || this.consumeChannel !== currentConsumeChannel) return;
            Logger.error('RabbitMQ consume channel error', err);
            this.connectionPromise = null;
            this.consumeChannel = null;
            this.channel = null;
            this.reconnect();
          });

          currentConsumeChannel.on('close', () => {
            if (this.isShuttingDown || this.consumeChannel !== currentConsumeChannel) return;
            Logger.warning('RabbitMQ consume channel closed');
            this.connectionPromise = null;
            this.consumeChannel = null;
            this.channel = null;
            this.reconnect();
          });

          // Watch publisher channel separately
          if (currentPublishChannel) {
            currentPublishChannel.on('error', (err) => {
              if (this.isShuttingDown || this.publishChannel !== currentPublishChannel) return;
              Logger.error('RabbitMQ publish channel error', err);
              // Don't mark consumers down when publisher fails; just recreate publisher
              this.publishChannel = null;
            });
            currentPublishChannel.on('close', () => {
              if (this.isShuttingDown || this.publishChannel !== currentPublishChannel) return;
              Logger.warning('RabbitMQ publish channel closed');
              this.publishChannel = null;
            });
          }

          Logger.success('✅ Connected to RabbitMQ');
          return;
        } catch (error) {
          retries -= 1;
          Logger.error(`❌ RabbitMQ Connection Error. Retries left: ${retries}`, error);
          if (retries === 0) {
            this.connectionPromise = null;
            throw error;
          }
          await new Promise(res => setTimeout(res, 5000));
        }
      }
    })();
    
    return this.connectionPromise;
  }

  async reconnect() {
    if (this.isShuttingDown || this.isReconnecting) return;
    this.isReconnecting = true;
    Logger.info('Attempting to reconnect to RabbitMQ...');
    
    try {
      if (this.connection) {
        await this.connection.close();
      }
    } catch (e) {
      // Ignore errors during close
    }

    // Reset connection state before attempting to reconnect
    this.connection = null;
    this.channel = null;
    this.connectionPromise = null;
    while (!this.isShuttingDown) {
      try {
        await this.connect();
        // Re-register consumers
        for (const consumerRegistration of this.consumers) {
          await this._setupConsumer(consumerRegistration);
        }
        break;
      } catch (error) {
        Logger.error('Failed to reconnect to RabbitMQ, retrying in 5s...', error);
        await new Promise(res => setTimeout(res, 5000));
      }
    }
    this.isReconnecting = false;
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
    if (!this.publishChannel || !this.consumeChannel) await this.connect();

    const { headers = {}, delay = 0, contentType } = options;
    const delayMs = Number(delay) || 0;

    try {
      const buffer = Buffer.isBuffer(data) 
        ? data 
        : (data instanceof Uint8Array)
          ? Buffer.from(data)
          : Buffer.from(JSON.stringify(data));
      
      // Validate message size before publishing (RabbitMQ default max is 8MB)
      const MAX_MESSAGE_SIZE = 8 * 1024 * 1024; // 8MB
      if (buffer.length > MAX_MESSAGE_SIZE) {
        const sizeMB = (buffer.length / 1024 / 1024).toFixed(2);
        Logger.error(`[MQ Producer] Message size ${sizeMB}MB exceeds RabbitMQ limit of 8MB for queue ${queue}`);
        throw new Error(`Message size ${sizeMB}MB exceeds RabbitMQ limit of 8MB`);
      }
      
      const publishOptions = {
        persistent: true,
        headers,
        ...(contentType && { contentType })
      };

      if (delayMs > 0) {
        const delayQueue = `${queue}_delay_${delayMs}`;
        await this.consumeChannel.assertQueue(delayQueue, {
          durable: true,
          deadLetterExchange: '',
          deadLetterRoutingKey: queue,
          messageTtl: delayMs,
          expires: delayMs * 2 // Clean up queue after use
        });
        this.publishChannel.sendToQueue(delayQueue, buffer, publishOptions);
        Logger.info(`[MQ Producer] ${label} task sent to ${queue} via delay queue after ${delayMs}ms delay`);
      } else {
        const ok = this.publishChannel.sendToQueue(queue, buffer, publishOptions);
        if (!ok) {
          // backpressure observed
          Logger.warning(`[MQ Producer] Backpressure when sending to ${queue}`);
        }
        Logger.info(`[MQ Producer] ${label} task sent to queue: ${queue}`);
      }
    } catch (error) {
      Logger.error(`[MQ Producer] Error publishing to ${queue}:`, error);
      throw error;
    }
  }

  /**
   * PRODUCER: Generic task publisher
   * @param {string} queue - Target queue name (defaults to indexing)
   * @param {Buffer|Object} data - Task data
   * @param {Object} options - Publishing options
   */
  async publishTask(queue = config.queues.indexing, data, options = {}) {
    const label = queue.replace(/^audoc_/, '').replace(/_/g, ' ');
    return this._publish(queue, data, options, label);
  }

  /**
   * Publish with retries; on exhaustion send metadata to dead letter queue and rethrow.
   * @param {string} queue
   * @param {Buffer|Uint8Array} data
   * @param {object} options
   * @param {{ maxAttempts?: number, initialDelayMs?: number }} [retryMeta]
   */
  async publishTaskWithRetry(queue, data, options = {}, retryMeta = {}) {
    const maxAttempts = retryMeta.maxAttempts ?? 3;
    let delay = retryMeta.initialDelayMs ?? 1000;
    let lastErr;

    for (let i = 0; i < maxAttempts; i++) {
      try {
        return await this.publishTask(queue, data, options);
      } catch (err) {
        lastErr = err;
        Logger.error(`[MQ Producer] publishTask retry ${i + 1}/${maxAttempts} failed`, err);
        if (i < maxAttempts - 1) {
          await new Promise((r) => setTimeout(r, delay));
          delay = Math.min(delay * 2, 10000);
        }
      }
    }

    try {
      await this.publishToDeadLetter(
        {
          reason: 'publish_exhausted',
          queue,
          error: String(lastErr?.message || lastErr),
          idempotencyKey: options.headers?.['x-idempotency-key'],
        },
        {
          contentType: 'application/json',
          headers: {
            'x-failure-source': 'github-integration-service',
            ...(options.headers || {}),
          },
        }
      );
    } catch (dlqErr) {
      Logger.error('[MQ Producer] Failed to publish to dead letter queue', dlqErr);
    }

    throw lastErr;
  }

  /**
   * CONSUMER: Listen for completed documentation
   * @param {Function} handler - Handler function (content, retryCount)
   */
  async consumeResults(handler) {
    await this.subscribe(config.queues.results, handler, {
      label: 'completed task'
    });
  }

  /**
   * CONSUMER: Listen for project initialization tasks from integration backend
   * @param {Function} handler - Handler function (content, retryCount)
   */
  async consumeIntegration(handler) {
    await this.subscribe(config.queues.integration, handler, {
      label: 'project initialization task'
    });
  }

  /**
   * CONSUMER: Generic queue subscription
   * @param {string} queue - Queue name
   * @param {Function} handler - Handler function (content, retryCount)
   * @param {Object} options - Subscription options
   */
  async subscribe(queue, handler, options = {}) {
    const existing = this.consumers.find(
      (consumer) => consumer.queue === queue && consumer.handler === handler
    );
    if (existing) {
      Logger.warning(`[MQ Consumer] Duplicate subscription ignored for queue ${queue}`);
      return;
    }

    const registration = {
      queue,
      handler,
      label: options.label || 'task',
      prefetch: Number(options.prefetch) || 5
    };
    this.consumers.push(registration);
    await this._setupConsumer(registration);
  }

  async _setupConsumer({ queue, handler, label, prefetch }) {
    if (!this.consumeChannel || !this.publishChannel) await this.connect();

    Logger.info(`[MQ Consumer] Waiting for messages in ${queue}...`);

    await this.consumeChannel.prefetch(prefetch || 5);
    await this.consumeChannel.assertQueue(queue, { durable: true });

    await this.consumeChannel.consume(queue, async (msg) => {
      if (msg !== null) {
        try {
          const content = msg.content;
          const retryCount = msg.properties.headers?.['x-retry-count'] || 0;
          
          Logger.info(`[MQ Consumer] Received ${label} (retry: ${retryCount})`);
          
          await handler(content, retryCount);

          this.consumeChannel.ack(msg);
        } catch (error) {
          Logger.error('[MQ Consumer] Error processing message:', error);
          // Nack and don't requeue - let retry logic handle it
          this.consumeChannel.nack(msg, false, false);
        }
      }
    });
  }

  /**
   * Graceful shutdown
   */
  async close() {
    this.isShuttingDown = true;
    try {
      if (this.consumeChannel) {
        await this.consumeChannel.close();
      }
      if (this.publishChannel) {
        try { await this.publishChannel.waitForConfirms?.(); } catch (e) { /* ignore */ }
        await this.publishChannel.close();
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