/**
 * Queue Handlers - Process messages from RabbitMQ
 */

import { documentationService } from '../services/documentationServices/index.js';
import Logger from '../utils/logger.js';

/**
 * Handles results from the AI worker
 * @param {Buffer} content - Serialized protobuf message
 * @param {number} retryCount - Current retry count
 */
export async function handleTaskResult(content, retryCount = 0) {
  try {
    Logger.processing(`Processing task result (attempt ${retryCount + 1})`);
    
    const success = await documentationService.handleTaskResult(content, retryCount);
    
    if (success) {
      Logger.success('Task result processed successfully');
    }
    
    return success;
  } catch (error) {
    Logger.error('Failed to handle task result:', error);
    throw error; // Let the consumer handle the nack
  }
}

/**
 * Initialize queue consumers
 * @param {Object} mqService - Message queue service
 */
export async function initializeConsumers(mqService) {
  Logger.info('Initializing queue consumers...');
  
  await mqService.consumeResults(handleTaskResult);
  
  Logger.success('Queue consumers initialized');
}