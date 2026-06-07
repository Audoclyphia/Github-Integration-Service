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
const { documentationService } = await import('../services/documentationServices/index.js');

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

// ─── handlePushEvent ──────────────────────────────────────────────────────────

/** Minimal push payload factory. Overrides are shallow-merged onto defaults. */
function makePushPayload(overrides = {}) {
	return {
		ref: 'refs/heads/main',
		repository: {
			full_name: 'octocat/hello-world',
			default_branch: 'main',
		},
		installation: { id: 42 },
		commits: [
			{
				author: { name: 'octocat', username: 'octocat' },
				committer: { name: 'octocat', username: 'octocat' },
				message: 'feat: some real work',
			},
		],
		...overrides,
	};
}

describe('webhookHandlers - handlePushEvent', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	// ── Branch filter: default branch guard (the M3 review point) ──────────────

	describe('non-default branch filter', () => {
		it('skips feature branch push — does NOT call updateDocumentation', async () => {
			const payload = makePushPayload({
				ref: 'refs/heads/feature/my-feature',
				// default_branch stays 'main', so this branch is non-default
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
			expect(githubService.getOctokit).not.toHaveBeenCalled();
			expect(Logger.info).toHaveBeenCalledWith('Skipping non-default branch');
		});

		it('skips force-push to a feature branch', async () => {
			const payload = makePushPayload({
				ref: 'refs/heads/hotfix/critical',
				forced: true,
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
		});

		it('skips release branch push when default is main', async () => {
			const payload = makePushPayload({
				ref: 'refs/heads/release/v2.0',
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
		});

		it('processes push to the default branch (main)', async () => {
			const mockOctokit = {};
			githubService.getOctokit.mockResolvedValueOnce(mockOctokit);
			documentationService.updateDocumentation.mockResolvedValueOnce(undefined);

			await handlePushEvent(makePushPayload());

			expect(githubService.getOctokit).toHaveBeenCalledWith(42);
			expect(documentationService.updateDocumentation).toHaveBeenCalledWith(
				mockOctokit,
				expect.objectContaining({ ref: 'refs/heads/main' })
			);
		});

		it('processes push when default_branch is "master"', async () => {
			const mockOctokit = {};
			githubService.getOctokit.mockResolvedValueOnce(mockOctokit);
			documentationService.updateDocumentation.mockResolvedValueOnce(undefined);

			const payload = makePushPayload({
				ref: 'refs/heads/master',
				repository: { full_name: 'octocat/old-repo', default_branch: 'master' },
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).toHaveBeenCalledTimes(1);
		});
	});

	// ── audoclyphia branch filter ─────────────────────────────────────────────

	describe('audoclyphia/* branch filter', () => {
		it('skips pushes to audoclyphia/* branches', async () => {
			const payload = makePushPayload({
				ref: 'refs/heads/audoclyphia/docs-update',
				repository: {
					full_name: 'octocat/hello-world',
					// Pretend audoclyphia branch IS the default_branch to confirm
					// the audoclyphia guard fires first before the default-branch check
					default_branch: 'audoclyphia/docs-update',
				},
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
			expect(Logger.info).toHaveBeenCalledWith('Skipping push to audoclyphia branch');
		});
	});

	// ── Bot-commit loop prevention ────────────────────────────────────────────

	describe('bot-generated commit filter', () => {
		it('skips push where ALL commits are from audoclyphia[bot] author', async () => {
			const payload = makePushPayload({
				commits: [
					{
						author: { name: 'audoclyphia[bot]', username: 'audoclyphia[bot]' },
						committer: { name: 'audoclyphia[bot]', username: 'audoclyphia[bot]' },
						message: 'docs: auto-generate documentation',
					},
				],
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
			expect(Logger.info).toHaveBeenCalledWith(
				'Skipping push containing only app-generated commits (prevents infinite loop)'
			);
		});

		it('skips push where all commits have "docs: auto-generate" message', async () => {
			const payload = makePushPayload({
				commits: [
					{
						author: { name: 'random-user' },
						committer: { name: 'random-user' },
						message: 'docs: auto-generate README',
					},
				],
			});

			await handlePushEvent(payload);

			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
		});

		it('processes push where only SOME commits are bot-generated (mixed push)', async () => {
			const mockOctokit = {};
			githubService.getOctokit.mockResolvedValueOnce(mockOctokit);
			documentationService.updateDocumentation.mockResolvedValueOnce(undefined);

			const payload = makePushPayload({
				commits: [
					{
						author: { name: 'audoclyphia[bot]', username: 'audoclyphia[bot]' },
						committer: { name: 'audoclyphia[bot]', username: 'audoclyphia[bot]' },
						message: 'docs: auto-generate documentation',
					},
					{
						author: { name: 'octocat', username: 'octocat' },
						committer: { name: 'octocat', username: 'octocat' },
						message: 'feat: real human work',
					},
				],
			});

			await handlePushEvent(payload);

			// Not all commits are bot-generated, so documentation should be updated
			expect(documentationService.updateDocumentation).toHaveBeenCalledTimes(1);
		});

		it('processes push with an empty commits array (e.g. branch creation)', async () => {
			const mockOctokit = {};
			githubService.getOctokit.mockResolvedValueOnce(mockOctokit);
			documentationService.updateDocumentation.mockResolvedValueOnce(undefined);

			const payload = makePushPayload({ commits: [] });

			await handlePushEvent(payload);

			// Empty commits array bypasses the bot-commit guard → documentation runs
			expect(documentationService.updateDocumentation).toHaveBeenCalledTimes(1);
		});
	});

	// ── Error handling ────────────────────────────────────────────────────────

	describe('error handling', () => {
		it('logs error but does NOT rethrow when updateDocumentation fails', async () => {
			githubService.getOctokit.mockResolvedValueOnce({});
			documentationService.updateDocumentation.mockRejectedValueOnce(new Error('gRPC timeout'));

			await expect(handlePushEvent(makePushPayload())).resolves.toBeUndefined();

			expect(Logger.error).toHaveBeenCalledWith(
				'Error processing push event:',
				expect.any(Error)
			);
		});

		it('logs error but does NOT rethrow when getOctokit fails', async () => {
			githubService.getOctokit.mockRejectedValueOnce(new Error('auth failure'));

			await expect(handlePushEvent(makePushPayload())).resolves.toBeUndefined();

			expect(Logger.error).toHaveBeenCalledWith(
				'Error processing push event:',
				expect.any(Error)
			);
			expect(documentationService.updateDocumentation).not.toHaveBeenCalled();
		});
	});
});
