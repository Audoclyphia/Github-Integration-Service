import { jest } from '@jest/globals';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const protobuf = require('../../generated/documentation_service.pb.cjs');
const { PlatformSyncRequest } = protobuf.documentation;

// Mocks must be defined before dynamic imports in ESM tests
jest.unstable_mockModule('../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    error: jest.fn(),
    success: jest.fn(),
    warning: jest.fn(),
    processing: jest.fn()
  }
}));

jest.unstable_mockModule('../mqService.js', () => ({
  default: {
    publishTask: jest.fn().mockResolvedValue(),
    publishTaskWithRetry: jest.fn().mockResolvedValue()
  }
}));

const { PlatformSyncService } = await import('../platformSyncService.js');
const mqService = (await import('../mqService.js')).default;
const { config } = await import('../../utils/config.js');
const Logger = (await import('../../utils/logger.js')).default;

describe('PlatformSyncService', () => {
  let platformSyncService;

  beforeEach(() => {
    platformSyncService = new PlatformSyncService();
    jest.clearAllMocks();
  });

  describe('syncRepositories', () => {
    it('should ignore empty repositories payload', async () => {
      const result = await platformSyncService.syncRepositories({
        installationId: 'inst-1',
        repositories: [],
        deliveryId: 'delilv-1'
      });

      expect(result).toEqual({ success: true, skipped: true });
      expect(mqService.publishTaskWithRetry).not.toHaveBeenCalled();
    });

    it('should filter out invalid repos and skip if none valid', async () => {
      const result = await platformSyncService.syncRepositories({
        installationId: 'inst-1',
        repositories: [{ id: 1 }], // missing node_id and full_name
        deliveryId: 'del-1'
      });

      expect(result).toEqual({ success: true, skipped: true });
      expect(mqService.publishTaskWithRetry).not.toHaveBeenCalled();
    });

    it('should encode and publish a valid payload to rabbitmq', async () => {
      const result = await platformSyncService.syncRepositories({
        installationId: 'inst-123',
        repositories: [
          { node_id: 'node-234', id: 234, full_name: 'test/repo', default_branch: 'master' }
        ],
        deliveryId: 'del-id-567',
        userId: 'user-001'
      });

      expect(result).toEqual({ success: true });
      expect(mqService.publishTaskWithRetry).toHaveBeenCalledTimes(1);
      
      const publishArgs = mqService.publishTaskWithRetry.mock.calls[0];
      expect(publishArgs[0]).toBe(config.queues.platformSync);
      expect(publishArgs[1]).toBeInstanceOf(Uint8Array); // Protobuf encoded
      expect(publishArgs[2]).toMatchObject({
        contentType: 'application/x-protobuf',
        headers: expect.objectContaining({
          'x-idempotency-key': 'github-delivery:del-id-567',
          'x-internal-service': 'audoc-github-service'
        })
      });
      expect(Logger.success).toHaveBeenCalledWith(expect.stringContaining('Published 1 added and 0 removed repositories'));
    });

    it('should generate idempotency key based on hash when deliveryId is missing', async () => {
      await platformSyncService.syncRepositories({
        installationId: 'inst-hash',
        repositories: [
          { node_id: 'node-A', id: 1, full_name: 'test/repo-A' },
          { node_id: 'node-B', id: 2, full_name: 'test/repo-B' }
        ]
      });

      expect(mqService.publishTaskWithRetry).toHaveBeenCalledTimes(1);
      const headers = mqService.publishTaskWithRetry.mock.calls[0][2].headers;
      expect(headers['x-idempotency-key']).toMatch(/^installation:inst-hash:[a-f0-9]{24}$/);
    });
  });

  describe('deleteInstallation', () => {
    it('should create a PlatformSyncRequest with installationDeleted: true and empty repos', async () => {
      mqService.publishTaskWithRetry.mockResolvedValueOnce(true);

      const installationId = 12345;
      const deliveryId = 'del-123';
      const userId = 67890;

      await platformSyncService.deleteInstallation({ installationId, deliveryId, userId });

      expect(mqService.publishTaskWithRetry).toHaveBeenCalledTimes(1);
      const [queue, payload] = mqService.publishTaskWithRetry.mock.calls[0];
      
      expect(queue).toBe(config.queues.platformSync);
      
      const decoded = PlatformSyncRequest.decode(payload);
      expect(decoded.installationId).toBe('12345');
      expect(decoded.installationDeleted).toBe(true);
      expect(decoded.repositories).toHaveLength(0);
      expect(decoded.userId).toBe('67890');
    });

    it('should handle errors when publishing to MQ fails', async () => {
      mqService.publishTaskWithRetry.mockRejectedValueOnce(new Error('MQ Error'));

      await expect(platformSyncService.deleteInstallation({
        installationId: 123,
        deliveryId: 'd',
        userId: 456
      })).rejects.toThrow('MQ Error');
    });
  });
});
