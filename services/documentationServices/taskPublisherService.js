/**
 * TaskPublisherService - Handles publishing tasks to RabbitMQ
 * 
 * Single Responsibility: Serialize and publish tasks to message queue
 */

import Logger from '../../utils/logger.js';

// ============================================================
// Constants
// ============================================================

const CONTENT_TYPE = 'application/x-protobuf';
const PROTO_SCHEMA = 'documentation.TaskWrapper';

// ============================================================
// TaskPublisherService Class
// ============================================================

class TaskPublisherService {

  /**
   * @param {Object} dependencies
   * @param {Object} dependencies.mqService - Message queue service
   */
  constructor(dependencies = {}) {
    this.mqService = dependencies.mqService || null;
  }

  /**
   * Set the MQ service (for lazy initialization)
   * @param {Object} mqService 
   */
  setMqService(mqService) {
    this.mqService = mqService;
  }

  // ----------------------------------------------------------
  // Publish Methods
  // ----------------------------------------------------------

  /**
   * Publishes an initialization task to the queue
   * @param {TaskWrapper} wrapper - The wrapped task
   * @param {Object} metadata - Task metadata for headers
   * @param {string} metadata.correlationId
   * @param {string} metadata.repoFullName
   * @param {string} metadata.taskId
   * @returns {Promise<void>}
   */
  async publishInitializeTask(wrapper, { correlationId, repoFullName, taskId }) {
    await this.publish(wrapper, {
      taskType: 'INITIALIZE',
      repository: repoFullName,
      correlationId
    });

    Logger.success(`Initialization task queued for ${repoFullName} [${taskId}]`);
  }

  /**
   * Publishes an update task to the queue
   * @param {TaskWrapper} wrapper - The wrapped task
   * @param {Object} metadata - Task metadata for headers
   * @param {string} metadata.correlationId
   * @param {string} metadata.repoFullName
   * @param {string} metadata.commitSha
   * @param {string} metadata.taskId
   * @returns {Promise<void>}
   */
  async publishUpdateTask(wrapper, { correlationId, repoFullName, commitSha, taskId }) {
    const headers = {
      taskType: 'UPDATE',
      repository: repoFullName,
      correlationId
    };

    if (commitSha) {
      headers.commitSha = commitSha;
    }

    await this.publish(wrapper, headers);

    Logger.success(`Update task queued for ${repoFullName} [${taskId}]`);
  }

  // ----------------------------------------------------------
  // Core Publish Logic
  // ----------------------------------------------------------

  /**
   * Serializes and publishes a wrapped task to RabbitMQ
   * @param {TaskWrapper} wrapper 
   * @param {Object} headerData 
   * @returns {Promise<void>}
   */
  async publish(wrapper, headerData) {
    if (!this.mqService) {
      throw new Error('MQ service not initialized');
    }

    const serialized = wrapper.serializeBinary();

    const headers = {
      'proto-schema': PROTO_SCHEMA,
      'task-type': headerData.taskType,
      'repository': headerData.repository,
      'correlation-id': headerData.correlationId
    };

    if (headerData.commitSha) {
      headers['commit-sha'] = headerData.commitSha;
    }

    await this.mqService.publishTask(serialized, {
      contentType: CONTENT_TYPE,
      headers
    });
  }
}

// Export factory function for dependency injection
export function createTaskPublisherService(dependencies = {}) {
  return new TaskPublisherService(dependencies);
}

// Export singleton instance
const taskPublisherService = new TaskPublisherService();
export default taskPublisherService;

// Also export the class for testing
export { TaskPublisherService };
