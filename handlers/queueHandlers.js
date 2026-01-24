// handlers/queueHandlers.js
import { documentationService } from '../services/documentationServices/index.js';
import Logger from '../utils/logger.js';

/**
 * The callback function triggered when RabbitMQ receives a message (protobuf)
 */
export async function handleCompletedJob(serializedResult) {
  // serializedResult is a protobuf binary from the AI worker
  try {
    await documentationService.handleTaskResult(serializedResult);
  } catch (error) {
    Logger.error('Failed to handle completed job:', error);
    throw error; // Re-throw to let MQ service handle (nack/requeue)
  }
}