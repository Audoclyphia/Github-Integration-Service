/**
 * TaskPublisherService - Handles publishing tasks to RabbitMQ
 * 
 * Single Responsibility: Serialize and publish tasks to message queue
 * 
 * NOTE: Uses protobufjs style (encode().finish()) not google-protobuf style (serializeBinary())
 */

import { createRequire } from 'module';
import Logger from '../../utils/logger.js';
import { config } from '../../utils/config.js';

// Use createRequire for CommonJS modules
const require = createRequire(import.meta.url);
const protobuf = require('../../generated/documentation_service.pb.cjs');

// Extract TaskWrapper class for serialization
const { TaskWrapper } = protobuf.documentation;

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

  /**
   * Publishes a reparse task to the queue
   * @param {TaskWrapper} wrapper - The wrapped task
   * @param {Object} metadata - Task metadata for headers
   * @param {string} metadata.correlationId
   * @param {string} metadata.repoFullName
   * @param {string} metadata.taskId
   * @returns {Promise<void>}
   */
  async publishReparseTask(wrapper, { correlationId, repoFullName, taskId }) {
    await this.publish(wrapper, {
      taskType: 'REPARSE',
      repository: repoFullName,
      correlationId
    });

    Logger.success(`Reparse task queued for ${repoFullName} [${taskId}]`);
  }

  /**
   * Publishes a feedback/regeneration task to the queue
   * @param {TaskWrapper} wrapper - The wrapped task
   * @param {Object} metadata - Task metadata for headers
   * @param {string} metadata.correlationId
   * @param {string} metadata.repoFullName
   * @param {number} metadata.prNumber
   * @param {string} metadata.taskId
   * @returns {Promise<void>}
   */
  async publishFeedbackTask(wrapper, { correlationId, repoFullName, prNumber, taskId }){
    await this.publish(wrapper, {
      taskType: 'REGENERATE',
      repository: repoFullName,
      correlationId,
      prNumber
    }, config.queues.generation);

    Logger.success(`Feedback task queued for ${repoFullName} PR#${prNumber} [${taskId}]`);
  }

  // ----------------------------------------------------------
  // Core Publish Logic
  // ----------------------------------------------------------

  /**
   * Serializes and publishes a wrapped task to RabbitMQ
   * @param {TaskWrapper} wrapper 
   * @param {Object} headerData 
   * @param {string} queue - Optional queue name (defaults to indexing)
   * @returns {Promise<void>}
   */
  async publish(wrapper, headerData, queue = config.queues.indexing) {
    if (!this.mqService) {
      throw new Error('MQ service not initialized');
    }

    // protobufjs style: use encode().finish() instead of serializeBinary()
    const serialized = TaskWrapper.encode(wrapper).finish();

    const headers = {
      'proto-schema': PROTO_SCHEMA,
      'task-type': headerData.taskType,
      'repository': headerData.repository,
      'correlation-id': headerData.correlationId,
      'x-retry-count': 0 // Initial publish has 0 retries
    };

    if (headerData.commitSha) {
      headers['commit-sha'] = headerData.commitSha;
    }

    if (wrapper?.projectId) {
      headers['project-id'] = wrapper.projectId;
    }

    // await this.mqService.publishToIndexing(serialized, {
    //   contentType: CONTENT_TYPE,
    //   headers
    // });
    await this.mqService.publishTask(queue, serialized, {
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
