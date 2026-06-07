/**
 * Tests for notificationService.js
 *
 * Strategy: Input-Space Partitioning (ISP) + Branch Coverage
 *
 * Partitions for buildLanguageValidationNotification:
 *   - summary with all supported / all unsupported / mixed repos
 *   - helpUrl from options vs config vs hardcoded default
 *   - validator present vs absent (for per-language supported flag)
 *
 * Partitions for sendLanguageValidationNotification:
 *   - PLATFORM_BACKEND_URL missing → skip
 *   - INTERNAL_SERVICE_TOKEN missing → skip
 *   - successful HTTP response (1 attempt)
 *   - HTTP error → retries → gives up gracefully
 */

import { jest } from '@jest/globals';

// ─────────────────────────────────────────────────────────────────────────────
// Mocks
// ─────────────────────────────────────────────────────────────────────────────

const mockLoggerInfo = jest.fn();
const mockLoggerWarning = jest.fn();
const mockLoggerError = jest.fn();
const mockLoggerSuccess = jest.fn();

jest.unstable_mockModule('../../utils/logger.js', () => ({
  default: {
    info: mockLoggerInfo,
    warning: mockLoggerWarning,
    error: mockLoggerError,
    success: mockLoggerSuccess,
    processing: jest.fn(),
  },
}));

// We mock the config module so we can control its values per test
const mockConfig = {
  platformBackendUrl: 'http://localhost:9000',
  internalServiceToken: 'test-token',
  languageSupportHelpUrl: '',
};

jest.unstable_mockModule('../../utils/config.js', () => ({
  config: mockConfig,
}));

const { buildLanguageValidationNotification, sendLanguageValidationNotification } =
  await import('../notificationService.js');

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

function makeSummary(overrides = {}) {
  return {
    total: 2,
    supported: 1,
    unsupported: 1,
    results: [
      {
        isSupported: true,
        fullName: 'owner/supported-repo',
        detectedLanguages: [{ language: 'JavaScript', percentage: 100 }],
      },
      {
        isSupported: false,
        fullName: 'owner/unsupported-repo',
        detectedLanguages: [{ language: 'Rust', percentage: 100 }],
      },
    ],
    unsupportedLanguageList: ['Rust'],
    unsupportedRepositoryNames: ['owner/unsupported-repo'],
    ...overrides,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// buildLanguageValidationNotification
// ─────────────────────────────────────────────────────────────────────────────

describe('buildLanguageValidationNotification', () => {
  afterEach(() => {
    jest.clearAllMocks();
    mockConfig.languageSupportHelpUrl = '';
  });

  // Partition: baseline – full summary, no options
  it('returns a correctly shaped notification object', () => {
    const summary = makeSummary();
    const notification = buildLanguageValidationNotification(summary, 'inst-1');

    expect(notification.type).toBe('language_validation');
    expect(notification.installationId).toBe('inst-1');
    expect(notification.data.totalRepositories).toBe(2);
    expect(notification.data.supportedCount).toBe(1);
    expect(notification.data.unsupportedCount).toBe(1);
    expect(notification.data.unsupportedLanguages).toEqual(['Rust']);
    expect(notification.data.unsupportedRepositoryNames).toEqual(['owner/unsupported-repo']);
    expect(notification.timestamp).toBeDefined();
  });

  // Partition: helpUrl from options
  it('uses helpUrl from options when provided', () => {
    const summary = makeSummary();
    const notification = buildLanguageValidationNotification(summary, 'inst-1', {
      helpUrl: 'https://custom.help.url',
    });
    expect(notification.data.helpUrl).toBe('https://custom.help.url');
  });

  // Partition: helpUrl from config.languageSupportHelpUrl
  it('falls back to config.languageSupportHelpUrl when no option helpUrl', () => {
    mockConfig.languageSupportHelpUrl = 'https://config.help.url';
    const summary = makeSummary();
    const notification = buildLanguageValidationNotification(summary, 'inst-1');
    expect(notification.data.helpUrl).toBe('https://config.help.url');
  });

  // Partition: hardcoded default when both empty
  it('uses hardcoded docs URL when no helpUrl and no config URL', () => {
    mockConfig.languageSupportHelpUrl = '';
    const summary = makeSummary();
    const notification = buildLanguageValidationNotification(summary, 'inst-1');
    expect(notification.data.helpUrl).toContain('audoclyphia');
  });

  // Partition: installationId coerced to string (numeric input)
  it('coerces numeric installationId to string', () => {
    const notification = buildLanguageValidationNotification(makeSummary(), 42);
    expect(notification.installationId).toBe('42');
  });

  // Partition: validator provided → per-language supported flag populated
  it('marks each detected language with supported flag when validator is given', () => {
    const mockValidator = { isLanguageSupported: jest.fn((lang) => lang === 'JavaScript') };
    const summary = makeSummary();
    const notification = buildLanguageValidationNotification(summary, 'inst-1', {
      validator: mockValidator,
    });

    const unsupportedDetail = notification.data.details.find(
      (d) => d.repositoryName === 'owner/unsupported-repo'
    );
    expect(unsupportedDetail.languages[0].name).toBe('Rust');
    expect(unsupportedDetail.languages[0].supported).toBe(false);
  });

  // Partition: no validator → supported flag defaults to false
  it('defaults supported flag to false when no validator provided', () => {
    const summary = makeSummary();
    const notification = buildLanguageValidationNotification(summary, 'inst-1');
    const detail = notification.data.details[0]; // first rejected repo
    expect(detail.languages[0].supported).toBe(false);
  });

  // Partition: all repos supported → no rejected details
  it('produces empty details array when all repos are supported', () => {
    const summary = makeSummary({
      unsupported: 0,
      results: [
        {
          isSupported: true,
          fullName: 'owner/repo1',
          detectedLanguages: [{ language: 'JavaScript', percentage: 100 }],
        },
      ],
      unsupportedRepositoryNames: [],
    });
    const notification = buildLanguageValidationNotification(summary, 'inst-1');
    expect(notification.data.details).toHaveLength(0);
  });

  // Partition: summary with empty / null fields
  it('handles null results gracefully', () => {
    const summary = { total: 0, supported: 0, unsupported: 0, results: null };
    expect(() => buildLanguageValidationNotification(summary, 'inst-1')).not.toThrow();
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// sendLanguageValidationNotification
// ─────────────────────────────────────────────────────────────────────────────

describe('sendLanguageValidationNotification', () => {
  let originalFetch;

  beforeEach(() => {
    originalFetch = global.fetch;
    jest.clearAllMocks();
    mockConfig.platformBackendUrl = 'http://localhost:9000';
    mockConfig.internalServiceToken = 'test-token';
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  // Partition: PLATFORM_BACKEND_URL not set
  it('skips and logs warning when platformBackendUrl is empty', async () => {
    mockConfig.platformBackendUrl = '';
    const fetchMock = jest.fn();
    global.fetch = fetchMock;
    await sendLanguageValidationNotification('inst-1', makeSummary());
    expect(mockLoggerWarning).toHaveBeenCalledWith(expect.stringContaining('PLATFORM_BACKEND_URL'));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  // Partition: INTERNAL_SERVICE_TOKEN not set
  it('skips and logs warning when internalServiceToken is empty', async () => {
    mockConfig.internalServiceToken = '';
    const fetchMock = jest.fn();
    global.fetch = fetchMock;
    await sendLanguageValidationNotification('inst-1', makeSummary());
    expect(mockLoggerWarning).toHaveBeenCalledWith(expect.stringContaining('INTERNAL_SERVICE_TOKEN'));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  // Partition: successful first attempt
  it('resolves successfully and logs success on 2xx response', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    await sendLanguageValidationNotification('inst-1', makeSummary());
    expect(mockLoggerSuccess).toHaveBeenCalledWith(
      expect.stringContaining('notification delivered')
    );
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  // Partition: fetch called with correct auth header
  it('sends x-internal-service-token header', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    await sendLanguageValidationNotification('inst-1', makeSummary());
    const [, options] = global.fetch.mock.calls[0];
    expect(options.headers['x-internal-service-token']).toBe('test-token');
  });

  // Partition: HTTP error status → retries → gives up
  it('retries 3 times on non-ok responses and then stops', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: false,
      status: 500,
      text: jest.fn().mockResolvedValue('Internal Server Error'),
    });

    await sendLanguageValidationNotification('inst-1', makeSummary());
    expect(global.fetch).toHaveBeenCalledTimes(3);
    expect(mockLoggerError).toHaveBeenCalled();
  });

  // Partition: network failure (fetch throws) → retries → gives up
  it('retries on network errors and gives up gracefully', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('ECONNREFUSED'));
    await sendLanguageValidationNotification('inst-1', makeSummary());
    expect(global.fetch).toHaveBeenCalledTimes(3);
  });

  // Partition: opts.validator forwarded to buildLanguageValidationNotification
  it('forwards optional validator to body builder', async () => {
    const mockValidator = { isLanguageSupported: jest.fn().mockReturnValue(true) };
    global.fetch = jest.fn().mockResolvedValue({ ok: true });
    await sendLanguageValidationNotification('inst-1', makeSummary(), { validator: mockValidator });
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });
});
