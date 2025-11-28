// handlers/queueHandlers.js
import documentationService from '../services/documentationService.js';
import Logger from '../utils/logger.js';

/**
 * The callback function triggered when RabbitMQ receives a message
 */
export async function handleCompletedJob(data) {
  // data contains the JSON sent by the AI worker
  Logger.info(`Received completed job for: ${data.repository.full_name}`);
  
  await documentationService.finalizeDocumentation(data);
}