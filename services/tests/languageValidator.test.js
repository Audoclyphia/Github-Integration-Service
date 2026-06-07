/**
 * Tests for languageValidator.js
 *
 * Strategy: Input-Space Partitioning (ISP) + Branch Coverage
 *
 * For each function we identify the input domains and cover:
 *   - Base / representative partition
 *   - Boundary / edge partitions (null, empty, alias, mixed case, non-blocking langs)
 *   - Error partitions
 */

import { jest } from '@jest/globals';

// ─────────────────────────────────────────────────────────────────────────────
// Module-level mocks
// ─────────────────────────────────────────────────────────────────────────────

jest.unstable_mockModule('../../utils/logger.js', () => ({
  default: {
    info: jest.fn(),
    warning: jest.fn(),
    error: jest.fn(),
    success: jest.fn(),
    processing: jest.fn(),
  },
}));

const {
  githubNameToSlug,
  githubLanguagesToStats,
  validateLanguageStats,
  LanguageValidator,
  getLanguageValidator,
  HARDCODED_DEFAULT_LANGUAGES,
  NON_BLOCKING_LANGUAGES,
} = await import('../languageValidator.js');

// ─────────────────────────────────────────────────────────────────────────────
// githubNameToSlug
// ─────────────────────────────────────────────────────────────────────────────

describe('githubNameToSlug', () => {
  // Partition: null / undefined
  it('returns empty string for null', () => {
    expect(githubNameToSlug(null)).toBe('');
  });

  it('returns empty string for undefined', () => {
    expect(githubNameToSlug(undefined)).toBe('');
  });

  // Partition: blank / whitespace-only
  it('returns empty string for empty string', () => {
    expect(githubNameToSlug('')).toBe('');
  });

  it('returns empty string for whitespace-only string', () => {
    expect(githubNameToSlug('   ')).toBe('');
  });

  // Partition: well-known aliases
  it('maps "C++" to "cpp"', () => {
    expect(githubNameToSlug('C++')).toBe('cpp');
  });

  it('maps "cpp" to "cpp"', () => {
    expect(githubNameToSlug('cpp')).toBe('cpp');
  });

  it('maps "C#" to "csharp"', () => {
    expect(githubNameToSlug('C#')).toBe('csharp');
  });

  it('maps "F#" to "fsharp"', () => {
    expect(githubNameToSlug('F#')).toBe('fsharp');
  });

  it('maps "Jupyter Notebook" to "jupyter-notebook"', () => {
    expect(githubNameToSlug('Jupyter Notebook')).toBe('jupyter-notebook');
  });

  // Partition: alias lookup is case-insensitive
  it('maps "JUPYTER NOTEBOOK" to "jupyter-notebook" (case-insensitive alias)', () => {
    expect(githubNameToSlug('JUPYTER NOTEBOOK')).toBe('jupyter-notebook');
  });

  // Partition: plain language with spaces → hyphen-joined slug
  it('converts "Visual Basic" to "visual-basic"', () => {
    expect(githubNameToSlug('Visual Basic')).toBe('visual-basic');
  });

  // Partition: language already lowercase slug
  it('leaves "javascript" unchanged', () => {
    expect(githubNameToSlug('javascript')).toBe('javascript');
  });

  it('leaves "python" unchanged', () => {
    expect(githubNameToSlug('python')).toBe('python');
  });

  // Partition: leading/trailing whitespace stripped
  it('trims whitespace before slugifying', () => {
    expect(githubNameToSlug('  Go  ')).toBe('go');
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// githubLanguagesToStats
// ─────────────────────────────────────────────────────────────────────────────

describe('githubLanguagesToStats', () => {
  // Partition: null / undefined input
  it('returns [] for null', () => {
    expect(githubLanguagesToStats(null)).toEqual([]);
  });

  it('returns [] for undefined', () => {
    expect(githubLanguagesToStats(undefined)).toEqual([]);
  });

  // Partition: empty object
  it('returns [] for empty object', () => {
    expect(githubLanguagesToStats({})).toEqual([]);
  });

  // Partition: all-zero values (total = 0)
  it('returns [] when all byte counts are zero', () => {
    expect(githubLanguagesToStats({ JavaScript: 0, Python: 0 })).toEqual([]);
  });

  // Partition: single language
  it('returns 100% for a single language', () => {
    const result = githubLanguagesToStats({ Python: 1000 });
    expect(result).toHaveLength(1);
    expect(result[0].language).toBe('Python');
    expect(result[0].percentage).toBeCloseTo(100);
  });

  // Partition: multiple languages
  it('correctly computes percentages for multiple languages', () => {
    const data = { JavaScript: 750, Python: 250 };
    const result = githubLanguagesToStats(data);
    const js = result.find((l) => l.language === 'JavaScript');
    const py = result.find((l) => l.language === 'Python');
    expect(js.percentage).toBeCloseTo(75);
    expect(py.percentage).toBeCloseTo(25);
  });

  // Partition: non-numeric bytes coerced to 0
  it('treats non-numeric byte values as 0', () => {
    expect(githubLanguagesToStats({ Go: 'invalid' })).toEqual([]);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// validateLanguageStats (pure function)
// ─────────────────────────────────────────────────────────────────────────────

describe('validateLanguageStats', () => {
  const alwaysSupported = () => true;
  const neverSupported = () => false;

  // Partition: empty / no-weight detectedLanguages
  it('returns isSupported=false for empty language list', () => {
    const result = validateLanguageStats('r1', 'owner/repo', [], alwaysSupported);
    expect(result.isSupported).toBe(false);
    expect(result.repositoryId).toBe('r1');
    expect(result.fullName).toBe('owner/repo');
    expect(result.unsupportedLanguages).toEqual([]);
    expect(result.supportedLanguages).toEqual([]);
  });

  it('returns isSupported=false when all percentages are 0', () => {
    const langs = [{ language: 'JavaScript', percentage: 0 }];
    const result = validateLanguageStats('r1', 'owner/repo', langs, alwaysSupported);
    expect(result.isSupported).toBe(false);
  });

  // Partition: all supported
  it('returns isSupported=true when all languages are supported', () => {
    const langs = [
      { language: 'JavaScript', percentage: 60 },
      { language: 'Python', percentage: 40 },
    ];
    const result = validateLanguageStats('r1', 'owner/repo', langs, alwaysSupported);
    expect(result.isSupported).toBe(true);
    expect(result.supportedLanguages).toEqual(['JavaScript', 'Python']);
    expect(result.unsupportedLanguages).toEqual([]);
  });

  // Partition: all unsupported, not non-blocking
  it('returns isSupported=false when all languages are unsupported', () => {
    const langs = [{ language: 'Rust', percentage: 100 }];
    const result = validateLanguageStats('r1', 'owner/repo', langs, neverSupported);
    expect(result.isSupported).toBe(false);
    expect(result.unsupportedLanguages).toContain('Rust');
  });

  // Partition: mixed supported + unsupported
  it('returns isSupported=false when any language is unsupported', () => {
    const langs = [
      { language: 'JavaScript', percentage: 80 },
      { language: 'Rust', percentage: 20 },
    ];
    const isSupportedFn = (lang) => lang === 'JavaScript';
    const result = validateLanguageStats('r1', 'owner/repo', langs, isSupportedFn);
    expect(result.isSupported).toBe(false);
    expect(result.unsupportedLanguages).toContain('Rust');
  });

  // Partition: non-blocking language does NOT block support
  it('treats CSS (non-blocking) as non-blocking even if not in supported list', () => {
    const langs = [
      { language: 'JavaScript', percentage: 90 },
      { language: 'CSS', percentage: 10 },
    ];
    const isSupportedFn = (lang) => lang === 'JavaScript'; // CSS not in supported set
    const result = validateLanguageStats('r1', 'owner/repo', langs, isSupportedFn);
    expect(result.isSupported).toBe(true);
    expect(result.nonBlockingLanguages).toContain('CSS');
    expect(result.unsupportedLanguages).not.toContain('CSS');
  });

  // Partition: only non-blocking languages (no actual supported language)
  it('returns isSupported=false when only non-blocking languages exist', () => {
    const langs = [{ language: 'HTML', percentage: 100 }];
    const result = validateLanguageStats('r1', 'owner/repo', langs, neverSupported);
    // HTML is non-blocking but there's no supported language → unsupported.length=0, supported.length=0
    expect(result.isSupported).toBe(false);
  });

  // Partition: null detectedLanguages
  it('handles null detectedLanguages gracefully', () => {
    const result = validateLanguageStats('r1', 'owner/repo', null, alwaysSupported);
    expect(result.isSupported).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LanguageValidator – constructor & configuration
// ─────────────────────────────────────────────────────────────────────────────

describe('LanguageValidator - constructor', () => {
  // Partition: default (no options)
  it('uses HARDCODED_DEFAULT_LANGUAGES when no supportedLanguages provided and no env var', () => {
    const originalEnv = process.env.SUPPORTED_LANGUAGES;
    delete process.env.SUPPORTED_LANGUAGES;

    const v = new LanguageValidator();
    const supported = v.getSupportedLanguages();
    expect(supported).toEqual([...HARDCODED_DEFAULT_LANGUAGES]);

    process.env.SUPPORTED_LANGUAGES = originalEnv;
  });

  // Partition: custom defaultSafeList
  it('uses provided defaultSafeList instead of hardcoded defaults when no env var', () => {
    delete process.env.SUPPORTED_LANGUAGES;
    const v = new LanguageValidator({ defaultSafeList: ['ruby', 'elixir'] });
    expect(v.getSupportedLanguages()).toEqual(['ruby', 'elixir']);
  });

  // Partition: empty defaultSafeList falls back to HARDCODED
  it('falls back to HARDCODED_DEFAULT_LANGUAGES when defaultSafeList is empty', () => {
    delete process.env.SUPPORTED_LANGUAGES;
    const v = new LanguageValidator({ defaultSafeList: [] });
    expect(v.getSupportedLanguages()).toEqual([...HARDCODED_DEFAULT_LANGUAGES]);
  });

  // Partition: supportedLanguages option takes priority
  it('uses supportedLanguages option when provided', () => {
    const v = new LanguageValidator({ supportedLanguages: 'ruby,elixir,go' });
    expect(v.getSupportedLanguages()).toEqual(['ruby', 'elixir', 'go']);
  });

  // Partition: trailing/leading whitespace in comma list
  it('trims language names from comma list', () => {
    const v = new LanguageValidator({ supportedLanguages: ' ruby , elixir ' });
    expect(v.getSupportedLanguages()).toEqual(['ruby', 'elixir']);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LanguageValidator – isLanguageSupported
// ─────────────────────────────────────────────────────────────────────────────

describe('LanguageValidator - isLanguageSupported', () => {
  let validator;

  beforeEach(() => {
    validator = new LanguageValidator({ supportedLanguages: 'javascript,python,cpp,java' });
  });

  // Partition: exact match
  it('returns true for exact match "javascript"', () => {
    expect(validator.isLanguageSupported('javascript')).toBe(true);
  });

  // Partition: case-insensitive match
  it('returns true for "JavaScript" (mixed case)', () => {
    expect(validator.isLanguageSupported('JavaScript')).toBe(true);
  });

  // Partition: alias resolution (C++ → cpp)
  it('returns true for "C++" (alias maps to cpp)', () => {
    expect(validator.isLanguageSupported('C++')).toBe(true);
  });

  // Partition: not in supported set
  it('returns false for unsupported language "rust"', () => {
    expect(validator.isLanguageSupported('rust')).toBe(false);
  });

  // Partition: empty string
  it('returns false for empty string', () => {
    expect(validator.isLanguageSupported('')).toBe(false);
  });

  // Partition: null
  it('returns false for null', () => {
    expect(validator.isLanguageSupported(null)).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LanguageValidator – validateAndApplySupportedLanguagesConfig
// ─────────────────────────────────────────────────────────────────────────────

describe('LanguageValidator - validateAndApplySupportedLanguagesConfig', () => {
  it('applies a new comma-separated list', () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript' });
    v.validateAndApplySupportedLanguagesConfig('ruby,elixir');
    expect(v.getSupportedLanguages()).toEqual(['ruby', 'elixir']);
    expect(v.isLanguageSupported('ruby')).toBe(true);
    expect(v.isLanguageSupported('javascript')).toBe(false);
  });

  it('falls back to defaultSafeList when given empty string', () => {
    const v = new LanguageValidator({
      supportedLanguages: 'ruby',
      defaultSafeList: ['go', 'java'],
    });
    v.validateAndApplySupportedLanguagesConfig('');
    expect(v.getSupportedLanguages()).toEqual(['go', 'java']);
  });

  it('falls back to HARDCODED when defaultSafeList is also empty', () => {
    const v = new LanguageValidator({ defaultSafeList: [] });
    v.validateAndApplySupportedLanguagesConfig('');
    expect(v.getSupportedLanguages()).toEqual([...HARDCODED_DEFAULT_LANGUAGES]);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LanguageValidator – validateRepository (async, uses octokit mock)
// ─────────────────────────────────────────────────────────────────────────────

describe('LanguageValidator - validateRepository', () => {
  // Disable retries for speed
  const noRetryConfig = { maxRetries: 1, initialDelayMs: 0, maxDelayMs: 0, backoffMultiplier: 1 };

  function makeOctokit(languageData) {
    return {
      rest: {
        repos: {
          listLanguages: jest.fn().mockResolvedValue({ data: languageData }),
        },
      },
    };
  }

  function makeFailingOctokit(error) {
    return {
      rest: {
        repos: {
          listLanguages: jest.fn().mockRejectedValue(error),
        },
      },
    };
  }

  // Partition: repo with supported languages
  it('returns isSupported=true for a repo with only supported languages', async () => {
    const v = new LanguageValidator({
      supportedLanguages: 'javascript',
      retryConfig: noRetryConfig,
    });
    const octokit = makeOctokit({ JavaScript: 5000 });
    const result = await v.validateRepository(octokit, { id: 1, full_name: 'o/r' });
    expect(result.isSupported).toBe(true);
    expect(result.fullName).toBe('o/r');
  });

  // Partition: repo with no languages (empty data)
  it('returns isSupported=false when GitHub returns no languages', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const octokit = makeOctokit({});
    const result = await v.validateRepository(octokit, { id: 2, full_name: 'o/empty' });
    expect(result.isSupported).toBe(false);
  });

  // Partition: repo with unsupported languages
  it('returns isSupported=false when repo has only unsupported languages', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const octokit = makeOctokit({ Rust: 8000 });
    const result = await v.validateRepository(octokit, { id: 3, full_name: 'o/rust-repo' });
    expect(result.isSupported).toBe(false);
    expect(result.unsupportedLanguages).toContain('Rust');
  });

  // Partition: API failure exhausts retries → returns error object
  it('returns error result after exhausting all retries', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const networkErr = new Error('network timeout');
    const octokit = makeFailingOctokit(networkErr);
    const result = await v.validateRepository(octokit, { id: 4, full_name: 'o/r' });
    expect(result.isSupported).toBe(false);
    expect(result.error).toBeDefined();
  });

  // Partition: repo with missing full_name (graceful degradation)
  it('handles missing full_name gracefully', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const octokit = makeOctokit({ JavaScript: 1000 });
    const result = await v.validateRepository(octokit, { id: 5 });
    expect(result.fullName).toBe('');
    expect(result.isSupported).toBe(false); // no owner → empty, list would work but owner/repo empty
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LanguageValidator – validateRepositories (batch)
// ─────────────────────────────────────────────────────────────────────────────

describe('LanguageValidator - validateRepositories', () => {
  const noRetryConfig = { maxRetries: 1, initialDelayMs: 0, maxDelayMs: 0, backoffMultiplier: 1 };

  it('returns aggregated totals for multiple repos', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const octokit = {
      rest: {
        repos: {
          listLanguages: jest
            .fn()
            .mockResolvedValueOnce({ data: { JavaScript: 1000 } }) // repo1 supported
            .mockResolvedValueOnce({ data: { Rust: 1000 } }),       // repo2 unsupported
        },
      },
    };

    const repos = [
      { id: 1, full_name: 'o/r1' },
      { id: 2, full_name: 'o/r2' },
    ];

    const summary = await v.validateRepositories(octokit, repos);
    expect(summary.total).toBe(2);
    expect(summary.supported).toBe(1);
    expect(summary.unsupported).toBe(1);
    expect(summary.unsupportedRepositoryNames).toContain('o/r2');
    expect(summary.unsupportedLanguageList).toContain('Rust');
  });

  // Partition: empty repository list
  it('handles empty repository list', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const octokit = { rest: { repos: { listLanguages: jest.fn() } } };
    const summary = await v.validateRepositories(octokit, []);
    expect(summary.total).toBe(0);
    expect(summary.supported).toBe(0);
    expect(summary.results).toEqual([]);
  });

  // Partition: null repository list
  it('handles null repository list', async () => {
    const v = new LanguageValidator({ supportedLanguages: 'javascript', retryConfig: noRetryConfig });
    const octokit = { rest: { repos: { listLanguages: jest.fn() } } };
    const summary = await v.validateRepositories(octokit, null);
    expect(summary.total).toBe(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// getLanguageValidator (singleton)
// ─────────────────────────────────────────────────────────────────────────────

describe('getLanguageValidator', () => {
  it('returns a LanguageValidator instance', () => {
    const v = getLanguageValidator();
    expect(v).toBeInstanceOf(LanguageValidator);
  });

  it('returns the same instance on subsequent calls (singleton)', () => {
    const v1 = getLanguageValidator();
    const v2 = getLanguageValidator();
    expect(v1).toBe(v2);
  });
});
