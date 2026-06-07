import Logger from '../utils/logger.js';

/** @type {readonly string[]} */
export const HARDCODED_DEFAULT_LANGUAGES = Object.freeze([
  'cpp',
  'go',
  'html',
  'java',
  'javascript',
  'jsx',
  'python',
]);

/** @type {readonly string[]} */
export const NON_BLOCKING_LANGUAGES = Object.freeze([
  'css', 'html', 'scss', 'sass', 'less', 
  'xml', 'json', 'yaml', 'yml', 'dockerfile', 
  'makefile', 'shell', 'markdown', 'text'
]);

const GITHUB_NAME_ALIASES = {
  'c++': 'cpp',
  cpp: 'cpp',
  'c#': 'csharp',
  'f#': 'fsharp',
  'jupyter notebook': 'jupyter-notebook',
};

/**
 * Map GitHub language label to a canonical slug for comparison.
 * @param {string} name
 * @returns {string}
 */
export function githubNameToSlug(name) {
  if (name === undefined || name === null) return '';
  const key = String(name).trim().toLowerCase();
  if (!key) return '';
  if (GITHUB_NAME_ALIASES[key]) return GITHUB_NAME_ALIASES[key];
  return key.replace(/\s+/g, '-').replace(/[^a-z0-9.#+-]/g, '') || key;
}

/**
 * @param {Record<string, number>} data
 * @returns {{ language: string, percentage: number }[]}
 */
export function githubLanguagesToStats(data) {
  const entries = Object.entries(data || {});
  const total = entries.reduce((sum, [, bytes]) => {
    const num = Number(bytes || 0);
    return sum + (isNaN(num) ? 0 : num);
  }, 0);
  if (total <= 0) return [];
  return entries.map(([language, bytes]) => {
    const num = Number(bytes || 0);
    return {
      language,
      percentage: ((isNaN(num) ? 0 : num) / total) * 100,
    };
  });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseLanguageList(raw) {
  if (raw === undefined || raw === null) return [];
  const s = String(raw).trim();
  if (!s) return [];
  return s
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean);
}

/**
 * Pure validation from normalized stats (for tests and batch logic).
 * @param {string} repositoryId
 * @param {string} fullName
 * @param {{ language: string, percentage: number }[]} detectedLanguages
 * @param {(name: string) => boolean} isSupportedFn
 */
export function validateLanguageStats(repositoryId, fullName, detectedLanguages, isSupportedFn) {
  const withWeight = (detectedLanguages || []).filter((l) => l && Number(l.percentage) > 0);
  if (withWeight.length === 0) {
    return {
      repositoryId,
      fullName,
      isSupported: false,
      detectedLanguages: detectedLanguages || [],
      unsupportedLanguages: [],
      supportedLanguages: [],
      error: undefined,
    };
  }

  const supportedLanguages = [];
  const unsupportedLanguages = [];
  const nonBlockingLanguages = [];

  for (const { language, percentage } of withWeight) {
    if (isSupportedFn(language)) {
      supportedLanguages.push(language);
    } else {
      const slug = githubNameToSlug(language);
      if (NON_BLOCKING_LANGUAGES.includes(slug)) {
        nonBlockingLanguages.push(language);
      } else {
        unsupportedLanguages.push(language);
      }
    }
  }

  const isSupported = unsupportedLanguages.length === 0 && supportedLanguages.length > 0;

  return {
    repositoryId,
    fullName,
    isSupported,
    detectedLanguages: [...(detectedLanguages || [])],
    unsupportedLanguages,
    supportedLanguages,
    nonBlockingLanguages,
  };
}

export class LanguageValidator {
  /**
   * @param {object} [options]
   * @param {string} [options.supportedLanguages] env-style comma list or single string
   * @param {string[]} [options.defaultSafeList]
   * @param {object} [options.retryConfig]
   */
  constructor(options = {}) {
    this.defaultSafeList =
      Array.isArray(options.defaultSafeList) && options.defaultSafeList.length > 0
        ? [...options.defaultSafeList]
        : [...HARDCODED_DEFAULT_LANGUAGES];

    this.retryConfig = {
      maxRetries: 3,
      initialDelayMs: 1000,
      maxDelayMs: 10000,
      backoffMultiplier: 2,
      ...options.retryConfig,
    };

    const raw =
      options.supportedLanguages !== undefined
        ? options.supportedLanguages
        : process.env.SUPPORTED_LANGUAGES;
    this._resolvedList = this._resolveSupportedLanguagesList(raw);
    this._rebuildSupportedSet();
  }

  _rebuildSupportedSet() {
    this._supportedSlugSet = new Set(this._resolvedList.map((s) => githubNameToSlug(s)));
  }

  _resolveSupportedLanguagesList(raw) {
    const parsed = parseLanguageList(raw);
    if (parsed.length === 0) {
      if (this.defaultSafeList.length === 0) {
        return [...HARDCODED_DEFAULT_LANGUAGES];
      }
      return [...this.defaultSafeList];
    }
    return parsed;
  }

  /** @param {string} rawConfig */
  validateAndApplySupportedLanguagesConfig(rawConfig) {
    const parsed = parseLanguageList(rawConfig);
    if (parsed.length === 0) {
      Logger.warning(
        '[LanguageValidator] SUPPORTED_LANGUAGES empty or missing; using default safe list'
      );
      this._resolvedList =
        this.defaultSafeList.length > 0 ? [...this.defaultSafeList] : [...HARDCODED_DEFAULT_LANGUAGES];
    } else {
      this._resolvedList = parsed;
    }
    this._rebuildSupportedSet();
  }

  getSupportedLanguages() {
    return [...this._resolvedList];
  }

  /** @param {string} language */
  isLanguageSupported(language) {
    const slug = githubNameToSlug(language);
    if (!slug) return false;
    return this._supportedSlugSet.has(slug);
  }

  /**
   * @param {import('@octokit/rest').Octokit} octokit
   * @param {{ id?: number|string, full_name?: string, node_id?: string }} repo
   */
  async validateRepository(octokit, repo) {
    const repositoryId = repo.id != null ? String(repo.id) : '';
    const fullName = repo.full_name || '';
    const owner = fullName.includes('/') ? fullName.split('/')[0] : '';
    const name = fullName.includes('/') ? fullName.split('/')[1] : fullName;

    if (!owner || !name) {
      return {
        repositoryId,
        fullName,
        isSupported: false,
        detectedLanguages: [],
        unsupportedLanguages: [],
        supportedLanguages: [],
        nonBlockingLanguages: [],
        error: 'Invalid repository name',
      };
    }

    let lastError;
    let delay = this.retryConfig.initialDelayMs;

    for (let attempt = 0; attempt < this.retryConfig.maxRetries; attempt++) {
      try {
        const { data } = await octokit.rest.repos.listLanguages({ owner, repo: name });
        const stats = githubLanguagesToStats(data);
        const result = validateLanguageStats(
          repositoryId,
          fullName,
          stats,
          (lang) => this.isLanguageSupported(lang)
        );
        this._logValidation(result);
        return result;
      } catch (err) {
        lastError = err;
        Logger.error(
          `[LanguageValidator] listLanguages attempt ${attempt + 1}/${this.retryConfig.maxRetries} failed for ${fullName}:`,
          err
        );
        if (attempt < this.retryConfig.maxRetries - 1) {
          await sleep(Math.min(delay, this.retryConfig.maxDelayMs));
          delay = Math.min(
            delay * this.retryConfig.backoffMultiplier,
            this.retryConfig.maxDelayMs
          );
        }
      }
    }

    try {
      Logger.error(
        `[LanguageValidator] Giving up on ${fullName} after ${this.retryConfig.maxRetries} attempts`
      );
    } catch (logErr) {
      Logger.error('[LanguageValidator] Failed while logging GitHub API exhaustion', logErr);
      throw lastError || new Error('Language validation failed');
    }

    return {
      repositoryId,
      fullName,
      isSupported: false,
      detectedLanguages: [],
      unsupportedLanguages: [],
      supportedLanguages: [],
      nonBlockingLanguages: [],
      error: lastError ? String(lastError.message || lastError) : 'GitHub API error',
    };
  }

  /**
   * @param {import('@octokit/rest').Octokit} octokit
   * @param {Array<{ id?: number|string, full_name?: string, node_id?: string }>} repositories
   */
  async validateRepositories(octokit, repositories) {
    const results = [];
    for (const repo of repositories || []) {
      const r = await this.validateRepository(octokit, repo);
      results.push(r);
    }

    const supported = results.filter((r) => r.isSupported).length;
    const unsupported = results.length - supported;
    const unsupportedLanguageSet = new Set();
    const unsupportedRepositoryNames = [];

    for (const r of results) {
      if (!r.isSupported) {
        unsupportedRepositoryNames.push(r.fullName);
        for (const u of r.unsupportedLanguages) {
          unsupportedLanguageSet.add(u);
        }
      }
    }

    return {
      total: results.length,
      supported,
      unsupported,
      results,
      unsupportedLanguageList: [...unsupportedLanguageSet].sort(),
      unsupportedRepositoryNames,
    };
  }

  _logValidation(result) {
    Logger.info({
      repositoryName: result.fullName,
      repositoryId: result.repositoryId,
      detectedLanguages: (result.detectedLanguages || []).map((l) => l.language),
      validationResult: result.isSupported ? 'supported' : 'unsupported',
      unsupportedLanguages: result.unsupportedLanguages,
      nonBlockingLanguages: result.nonBlockingLanguages,
      timestamp: new Date().toISOString(),
    });
  }
}

let singleton;

/** @returns {LanguageValidator} */
export function getLanguageValidator() {
  if (!singleton) {
    singleton = new LanguageValidator({
      supportedLanguages: process.env.SUPPORTED_LANGUAGES,
    });
  }
  return singleton;
}
