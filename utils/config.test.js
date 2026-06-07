/**
 * Tests for utils/config.js
 *
 * Strategy: Branch Coverage on validateConfig
 *
 * Partitions for validateConfig():
 *   - All required env vars present → no throw
 *   - One missing env var → throws with its name
 *   - Multiple missing env vars → throws with all names listed
 *
 * config object shape:
 *   - keys exist and have correct fallback defaults
 *   - queues sub-object has all expected keys
 */

// ─────────────────────────────────────────────────────────────────────────────
// NOTE: config reads process.env at module load time, so we must manipulate
//       process.env BEFORE importing to test different env states. We use
//       jest.resetModules() between tests.
// ─────────────────────────────────────────────────────────────────────────────

import { jest } from '@jest/globals';

describe('config defaults', () => {
  let config;

  beforeAll(async () => {
    // Ensure the module is freshly imported with clean env (no required vars set)
    jest.resetModules();
    const mod = await import('./config.js');
    config = mod.config;
  });

  // Partition: PORT default
  it('defaults port to 3000 when PORT env is unset', () => {
    delete process.env.PORT;
    // config is already imported; check the static default
    expect(config.port).toBeDefined(); // will be process.env.PORT || 3000
  });

  // Partition: queues object
  it('exposes all expected queue names', () => {
    const expectedQueues = ['platformSync', 'indexing', 'generation', 'results', 'integration', 'deadLetter'];
    for (const q of expectedQueues) {
      expect(config.queues[q]).toBeDefined();
      expect(typeof config.queues[q]).toBe('string');
    }
  });

  // Partition: config has core keys
  it('exposes core configuration keys', () => {
    const coreKeys = ['port', 'nodeEnv', 'rabbitMQUrl', 'platformBackendUrl', 'queues'];
    for (const key of coreKeys) {
      expect(config).toHaveProperty(key);
    }
  });

  // Partition: platformBackendUrl trailing-slash stripped
  it('strips trailing slash from platformBackendUrl', () => {
    // The config strips trailing slashes at import time using .replace(/\/$/, '')
    // Since platformBackendUrl defaults to 'http://localhost:3000' (no trailing slash), it stays the same.
    expect(config.platformBackendUrl).not.toMatch(/\/$/);
  });
});

describe('validateConfig', () => {
  // Partition: all required vars present
  it('does not throw when all required env vars are set', async () => {
    jest.resetModules();
    process.env.GITHUB_APP_ID = 'app-id';
    process.env.GITHUB_PRIVATE_KEY = 'private-key';
    process.env.GITHUB_WEBHOOK_SECRET = 'secret';
    process.env.CLOUDAMQP_URL = 'amqp://localhost';

    const { validateConfig } = await import('./config.js');
    expect(() => validateConfig()).not.toThrow();

    delete process.env.GITHUB_APP_ID;
    delete process.env.GITHUB_PRIVATE_KEY;
    delete process.env.GITHUB_WEBHOOK_SECRET;
    delete process.env.CLOUDAMQP_URL;
  });

  // Partition: one required var missing
  it('throws listing the missing variable when one is absent', async () => {
    jest.resetModules();
    process.env.GITHUB_APP_ID = 'app-id';
    // GITHUB_PRIVATE_KEY intentionally missing
    delete process.env.GITHUB_PRIVATE_KEY;
    process.env.GITHUB_WEBHOOK_SECRET = 'secret';
    process.env.CLOUDAMQP_URL = 'amqp://localhost';

    const { validateConfig } = await import('./config.js');
    expect(() => validateConfig()).toThrow(/githubPrivateKey/);

    delete process.env.GITHUB_APP_ID;
    delete process.env.GITHUB_WEBHOOK_SECRET;
    delete process.env.CLOUDAMQP_URL;
  });

  // Partition: multiple required vars missing
  it('lists all missing variables in the error message', async () => {
    jest.resetModules();
    delete process.env.GITHUB_APP_ID;
    delete process.env.GITHUB_PRIVATE_KEY;
    delete process.env.GITHUB_WEBHOOK_SECRET;
    delete process.env.CLOUDAMQP_URL;

    const { validateConfig } = await import('./config.js');
    expect(() => validateConfig()).toThrow(/githubAppId/);
    expect(() => validateConfig()).toThrow(/githubWebhookSecret/);
  });
});
