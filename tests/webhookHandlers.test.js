import { jest } from '@jest/globals';

jest.unstable_mockModule('../services/platformSyncService.js', () => ({
	default: {
		deleteInstallation: jest.fn(),
		syncRepositories: jest.fn(),
	}
}));

jest.unstable_mockModule('../services/githubService.js', () => ({
	default: {
		getOctokit: jest.fn(),
	}
}));

jest.unstable_mockModule('../services/languageValidator.js', () => ({
	getLanguageValidator: jest.fn(),
}));

jest.unstable_mockModule('../services/documentationServices/index.js', () => ({
	documentationService: {
		updateDocumentation: jest.fn(),
		reparseDocumentationAfterMerge: jest.fn(),
		retryGenerationFromPR: jest.fn(),
	}
}));

jest.unstable_mockModule('../utils/logger.js', () => ({
	default: {
		info: jest.fn(),
		success: jest.fn(),
		error: jest.fn(),
		warning: jest.fn(),
	}
}));

jest.unstable_mockModule('../utils/config.js', () => ({
	config: {
		githubAppId: '123',
		githubPrivateKey: 'mock_key',
		queues: { platformSync: 'test-sync-queue' }
	}
}));

const {
	handleInstallationEvent,
	handleInstallationRepositoriesEvent,
	handlePushEvent,
	handlePullRequestEvent,
	handlePullRequestReviewEvent,
	handleIssueCommentEvent
} = await import('../handlers/webhookHandlers.js');

const platformSyncService = (await import('../services/platformSyncService.js')).default;
const githubService = (await import('../services/githubService.js')).default;
const { getLanguageValidator } = await import('../services/languageValidator.js');
const Logger = (await import('../utils/logger.js')).default;

describe('webhookHandlers - handleInstallationEvent', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	describe('action: "deleted"', () => {
		it('should call platformSyncService.deleteInstallation when app is uninstalled', async () => {
			platformSyncService.deleteInstallation.mockResolvedValueOnce({ success: true });

			const payload = {
				action: 'deleted',
				installation: {
					id: 12345,
					account: { login: 'octocat' }
				},
				sender: { id: 67890 }
			};

			await handleInstallationEvent(payload, { deliveryId: 'delivery-123' });

			expect(platformSyncService.deleteInstallation).toHaveBeenCalledTimes(1);
			expect(platformSyncService.deleteInstallation).toHaveBeenCalledWith({
				installationId: 12345,
				deliveryId: 'delivery-123',
				userId: 67890 // Fallback to sender.id
			});
			expect(Logger.success).toHaveBeenCalledWith('Queued installation cleanup for installation 12345');
		});

		it('should bubble errors up if deleteInstallation fails', async () => {
			platformSyncService.deleteInstallation.mockRejectedValueOnce(new Error('MQ timeout'));

			const payload = {
				action: 'deleted',
				installation: { id: 12345, account: { login: 'octocat' } },
				sender: { id: 67890 }
			};

			await expect(handleInstallationEvent(payload)).rejects.toThrow('MQ timeout');
			expect(Logger.error).toHaveBeenCalledWith('Error queuing installation deletion:', expect.any(Error));
		});
	});

	describe('action: "created"', () => {
		it('should skip processing if repositories array is empty', async () => {
			const payload = {
				action: 'created',
				installation: { id: 12345, account: { login: 'octocat' } },
				repositories: []
			};

			await handleInstallationEvent(payload);

			expect(Logger.info).toHaveBeenCalledWith('No repositories received in installation payload; skipping sync');
			expect(githubService.getOctokit).not.toHaveBeenCalled();
		});

		// Basic sanity test to ensure 'created' works 
		it('should process and queue repositories for sync', async () => {
			const mockOctokit = {};
			githubService.getOctokit.mockResolvedValueOnce(mockOctokit);

			const mockValidator = {
				validateRepositories: jest.fn().mockResolvedValueOnce({
					results: [{ repositoryId: 100, isSupported: true }]
				})
			};
			getLanguageValidator.mockReturnValueOnce(mockValidator);
			platformSyncService.syncRepositories.mockResolvedValueOnce(true);

			const payload = {
				action: 'created',
				installation: { id: 12345, account: { login: 'octocat', id: 67890 } },
				repositories: [{ id: 100, name: 'test-repo' }]
			};

			await handleInstallationEvent(payload, { deliveryId: 'del-555' });

			expect(platformSyncService.syncRepositories).toHaveBeenCalledWith(expect.objectContaining({
				installationId: 12345,
				deliveryId: 'del-555',
				userId: 67890
			}));
		});
	});
});
