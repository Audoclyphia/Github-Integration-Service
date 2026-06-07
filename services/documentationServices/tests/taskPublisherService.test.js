/**
 * Tests for documentationServices/taskPublisherService.js
 *
 * Strategy: Input-Space Partitioning + Branch Coverage
 *
 * Partitions for publish():
 *   - mqService not set → throws
 *   - mqService set, normal call → serializes and publishes
 *   - commitSha present / absent (optional header)
 *   - projectId present / absent on wrapper (optional header)
 *   - custom queue vs default queue
 *
 * Partitions for each publish*() helper:
 *   - correct taskType header
 *   - correct queue usage
 */

import { jest } from '@jest/globals';

jest.unstable_mockModule('../../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    warning: jest.fn(),
    error: jest.fn(),
    success: jest.fn(),
    processing: jest.fn(),
  },
}));

jest.unstable_mockModule('../../../utils/config.js', () => ({
  config: {
    queues: {
      indexing: 'audoc_indexing',
      generation: 'audoc_generation',
      platformSync: 'audoc_platform_sync',
      results: 'audoc_results',
      integration: 'audoc_integration',
      deadLetter: 'audoc_dead_letter',
    },
  },
}));

const { TaskPublisherService, createTaskPublisherService } = await import(
  '../taskPublisherService.js'
);
const { createRequire } = await import('module');
const require = createRequire(import.meta.url);
const protobuf = require('../../../generated/documentation_service.pb.cjs');
const { TaskWrapper } = protobuf.documentation;

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function makeMqService() {
  return {
    publishTask: jest.fn().mockResolvedValue(undefined),
  };
}

function makeMinimalWrapper(overrides = {}) {
  return TaskWrapper.create({
    projectId: 'proj-1',
    retryCount: 0,
    firstAttemptAt: { seconds: Math.floor(Date.now() / 1000), nanos: 0 },
    ...overrides,
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// publish() – core logic
// ─────────────────────────────────────────────────────────────────────────────

describe('TaskPublisherService - publish()', () => {
  // Partition: no mqService → throws immediately
  it('throws when mqService is not set', async () => {
    const publisher = new TaskPublisherService();
    const wrapper = makeMinimalWrapper();
    await expect(publisher.publish(wrapper, {})).rejects.toThrow('MQ service not initialized');
  });

  // Partition: happy path – serialised buffer sent to correct queue
  it('serializes the wrapper and calls mqService.publishTask', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publish(wrapper, {
      taskType: 'INITIALIZE',
      repository: 'o/r',
      correlationId: 'corr-1',
    });

    expect(mq.publishTask).toHaveBeenCalledTimes(1);
    const [queue, payload, options] = mq.publishTask.mock.calls[0];
    expect(queue).toBe('audoc_indexing'); // default queue
    expect(payload).toBeInstanceOf(Uint8Array);
    expect(options.contentType).toBe('application/x-protobuf');
    expect(options.headers['task-type']).toBe('INITIALIZE');
    expect(options.headers['repository']).toBe('o/r');
    expect(options.headers['correlation-id']).toBe('corr-1');
  });

  // Partition: commitSha header conditionally added
  it('adds commit-sha header only when commitSha provided', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    // With commitSha
    await publisher.publish(wrapper, { taskType: 'UPDATE', repository: 'o/r', correlationId: 'c', commitSha: 'abc123' });
    const withSha = mq.publishTask.mock.calls[0][2].headers;
    expect(withSha['commit-sha']).toBe('abc123');

    // Without commitSha
    mq.publishTask.mockClear();
    await publisher.publish(wrapper, { taskType: 'UPDATE', repository: 'o/r', correlationId: 'c' });
    const withoutSha = mq.publishTask.mock.calls[0][2].headers;
    expect(withoutSha['commit-sha']).toBeUndefined();
  });

  // Partition: project-id header from wrapper.projectId
  it('adds project-id header when wrapper has projectId', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper({ projectId: 'my-proj' });

    await publisher.publish(wrapper, { taskType: 'INITIALIZE', repository: 'o/r', correlationId: 'c' });
    const headers = mq.publishTask.mock.calls[0][2].headers;
    expect(headers['project-id']).toBe('my-proj');
  });

  // Partition: custom queue overrides default
  it('uses the custom queue when provided', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publish(wrapper, { taskType: 'REGENERATE', repository: 'o/r', correlationId: 'c' }, 'audoc_generation');
    const [queue] = mq.publishTask.mock.calls[0];
    expect(queue).toBe('audoc_generation');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// publishInitializeTask
// ─────────────────────────────────────────────────────────────────────────────

describe('TaskPublisherService - publishInitializeTask', () => {
  it('publishes with INITIALIZE task type on default queue', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publishInitializeTask(wrapper, {
      correlationId: 'corr-a',
      repoFullName: 'o/r',
      taskId: 'task-a',
    });

    const [queue, , options] = mq.publishTask.mock.calls[0];
    expect(queue).toBe('audoc_indexing');
    expect(options.headers['task-type']).toBe('INITIALIZE');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// publishUpdateTask
// ─────────────────────────────────────────────────────────────────────────────

describe('TaskPublisherService - publishUpdateTask', () => {
  it('publishes with UPDATE task type', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publishUpdateTask(wrapper, {
      correlationId: 'corr-b',
      repoFullName: 'o/r',
      commitSha: 'sha1',
      taskId: 'task-b',
    });

    const [, , options] = mq.publishTask.mock.calls[0];
    expect(options.headers['task-type']).toBe('UPDATE');
    expect(options.headers['commit-sha']).toBe('sha1');
  });

  // Partition: no commitSha
  it('omits commit-sha header when commitSha is absent', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publishUpdateTask(wrapper, {
      correlationId: 'corr-c',
      repoFullName: 'o/r',
      taskId: 'task-c',
    });

    const [, , options] = mq.publishTask.mock.calls[0];
    expect(options.headers['commit-sha']).toBeUndefined();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// publishReparseTask
// ─────────────────────────────────────────────────────────────────────────────

describe('TaskPublisherService - publishReparseTask', () => {
  it('publishes with REPARSE task type on default queue', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publishReparseTask(wrapper, {
      correlationId: 'corr-d',
      repoFullName: 'o/r',
      taskId: 'task-d',
    });

    const [queue, , options] = mq.publishTask.mock.calls[0];
    expect(queue).toBe('audoc_indexing');
    expect(options.headers['task-type']).toBe('REPARSE');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// publishFeedbackTask
// ─────────────────────────────────────────────────────────────────────────────

describe('TaskPublisherService - publishFeedbackTask', () => {
  it('publishes with REGENERATE task type on generation queue', async () => {
    const mq = makeMqService();
    const publisher = new TaskPublisherService({ mqService: mq });
    const wrapper = makeMinimalWrapper();

    await publisher.publishFeedbackTask(wrapper, {
      correlationId: 'corr-e',
      repoFullName: 'o/r',
      prNumber: 42,
      taskId: 'task-e',
    });

    const [queue, , options] = mq.publishTask.mock.calls[0];
    expect(queue).toBe('audoc_generation');
    expect(options.headers['task-type']).toBe('REGENERATE');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// setMqService & factory
// ─────────────────────────────────────────────────────────────────────────────

describe('TaskPublisherService - setMqService', () => {
  it('sets mqService lazily and allows publish after', async () => {
    const publisher = new TaskPublisherService();
    const mq = makeMqService();
    publisher.setMqService(mq);

    const wrapper = makeMinimalWrapper();
    await publisher.publish(wrapper, { taskType: 'INITIALIZE', repository: 'o/r', correlationId: 'c' });
    expect(mq.publishTask).toHaveBeenCalledTimes(1);
  });
});

describe('createTaskPublisherService', () => {
  it('creates a TaskPublisherService instance', () => {
    const svc = createTaskPublisherService({});
    expect(svc).toBeInstanceOf(TaskPublisherService);
  });
});
