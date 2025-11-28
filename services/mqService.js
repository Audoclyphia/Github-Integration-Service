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
      
      // Assert queues exist
      await this.channel.assertQueue(config.queues.tasks, { durable: true });
      await this.channel.assertQueue(config.queues.results, { durable: true });

      Logger.success('✅ Connected to RabbitMQ');
    } catch (error) {
      Logger.error('❌ RabbitMQ Connection Error:', error);
      // In production, you might want a retry logic here
      process.exit(1);
    }
  }

  /**
   * PRODUCER: Send job to AI Worker
   */
  async publishTask(data) {
    if (!this.channel) await this.connect();

    try {
      const buffer = Buffer.from(JSON.stringify(data));
      this.channel.sendToQueue(config.queues.tasks, buffer, { persistent: true });
      Logger.info(`[MQ Producer] Task sent to queue: ${config.queues.tasks}`);
    } catch (error) {
      Logger.error('[MQ Producer] Error publishing:', error);
    }
  }

  /**
   * CONSUMER: Listen for completed documentation
   */
  async consumeResults(handler) {
    if (!this.channel) await this.connect();

    Logger.info(`[MQ Consumer] Waiting for messages in ${config.queues.results}...`);

    // Prefetch 1 ensures we handle one commit/update at a time per instance
    this.channel.prefetch(1);

    this.channel.consume(config.queues.results, async (msg) => {
      if (msg !== null) {
        try {
          const content = JSON.parse(msg.content.toString());
          Logger.info('[MQ Consumer] Received completed task');
          
          // Execute the logic (commit to GitHub)
          await handler(content);

          // Acknowledge success
          this.channel.ack(msg);
        } catch (error) {
          Logger.error('[MQ Consumer] Error processing message:', error);
          // Optional: this.channel.nack(msg) if you want to requeue on failure
          // For now, we ack to prevent infinite loops on bad data, 
          // but in prod you might want a Dead Letter Queue (DLQ).
          this.channel.ack(msg); 
        }
      }
    });
  }
}

export default new RabbitMQService();