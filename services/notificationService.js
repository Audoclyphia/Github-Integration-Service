import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

/**
 * @param {object} summary - from LanguageValidator.validateRepositories
 * @param {string} installationId
 * @param {object} options
 * @param {string} [options.helpUrl]
 */
export function buildLanguageValidationNotification(summary, installationId, options = {}) {
  const helpUrl =
    options.helpUrl ||
    config.languageSupportHelpUrl ||
    'https://docs.audoclyphia.com/supported-languages';

  const rejected = (summary.results || []).filter((r) => !r.isSupported);
  const details = rejected.map((r) => ({
    repositoryName: r.fullName,
    languages: (r.detectedLanguages || []).map((dl) => ({
      name: dl.language,
      percentage: dl.percentage,
      supported: options.validator
        ? options.validator.isLanguageSupported(dl.language)
        : false,
    })),
  }));

  return {
    type: 'language_validation',
    timestamp: new Date().toISOString(),
    installationId: String(installationId),
    data: {
      totalRepositories: summary.total,
      supportedCount: summary.supported,
      unsupportedCount: summary.unsupported,
      unsupportedLanguages: [...(summary.unsupportedLanguageList || [])],
      unsupportedRepositoryNames: [...(summary.unsupportedRepositoryNames || [])],
      helpUrl,
      details,
    },
  };
}

/**
 * @param {string} installationId
 * @param {object} summary
 * @param {object} [opts]
 */
export async function sendLanguageValidationNotification(installationId, summary, opts = {}) {
  const base = (config.platformBackendUrl || '').replace(/\/$/, '');
  if (!base) {
    Logger.warning('[NotificationService] PLATFORM_BACKEND_URL not set; skipping notification');
    return;
  }
  if (!config.internalServiceToken) {
    Logger.warning('[NotificationService] INTERNAL_SERVICE_TOKEN not set; skipping notification');
    return;
  }

  const validator = opts.validator;
  const body = buildLanguageValidationNotification(summary, installationId, {
    helpUrl: opts.helpUrl,
    validator,
  });

  const url = `${base}/api/internal/notifications/language-validation`;
  let delay = 1000;

  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-internal-service-token': config.internalServiceToken,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status}: ${text}`);
      }
      Logger.success('[NotificationService] Language validation notification delivered');
      return;
    } catch (err) {
      Logger.error(`[NotificationService] attempt ${attempt + 1}/3 failed:`, err);
      if (attempt < 2) {
        await sleep(delay);
        delay = Math.min(delay * 2, 10000);
      }
    }
  }
}
