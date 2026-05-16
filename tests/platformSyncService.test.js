import { jest } from '@jest/globals';

jest.unstable_mockModule('../services/mqService.js', () => ({
	default: {
		publishTaskWithRetry: jest.fn(),
	}
}));

jest.unstable_mockModule('../utils/logger.js', () => ({
	default: {
		info: jest.fn(),
		success: jest.fn(),
		error: jest.fn(),
	}
}));

jest.unstable_mockModule('../utils/config.js', () => ({
	config: {
		queues: { platformSync: 'test-sync-queue' }
	}
}));

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const protobuf = require('../generated/documentation_service.pb.cjs');
const { PlatformSyncRequest } = protobuf.documentation;

const platformSyncService = (await import('../services/platformSyncService.js')).default;
const mqService = (await import('../services/mqService.js')).default;

describe('platformSyncService', () => {
	beforeEach(() => {
		jest.clearAllMocks();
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
			
			expect(queue).toBe('test-sync-queue');
			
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
