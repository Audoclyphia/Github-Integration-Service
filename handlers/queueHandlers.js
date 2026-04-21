/**
 * Queue Handlers - Process messages from RabbitMQ
 */

import {
  documentationService,
  projectInitHandlerService
} from '../services/documentationServices/index.js';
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

export async function handleProjectInitTask(content, retryCount = 0){
  try {
    Logger.processing(`Processing project initialization task (attempt ${retryCount + 1})`);

    const success = await projectInitHandlerService.handleProjectInitTask(content, retryCount);
    if (success) {
      Logger.success('Project initialization task processed successfully');
    }
    return success;

  } catch (error) {
    Logger.error('Failed to handle project init task:', error);
    throw error;
  }
}

/**
 * Initialize queue consumers
 * @param {Object} mqService - Message queue service
 */
export async function initializeConsumers(mqService) {
  Logger.info('Initializing queue consumers...');
  
  await mqService.consumeResults(handleTaskResult);
  await mqService.consumeIntegration(handleProjectInitTask);
  
  Logger.success('Queue consumers initialized');
}