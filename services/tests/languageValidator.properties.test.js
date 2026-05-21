import { jest } from '@jest/globals';
import fc from 'fast-check';
import { 
  LanguageValidator, 
  validateLanguageStats, 
  NON_BLOCKING_LANGUAGES, 
  githubNameToSlug 
} from '../languageValidator.js';
import { buildLanguageValidationNotification } from '../notificationService.js';

jest.unstable_mockModule('../../utils/config.js', () => ({
  config: {
    languageSupportHelpUrl: 'https://example.com/help',
  },
}));

const { config } = await import('../../utils/config.js');

describe('language-support-check properties', () => {
  // Feature: language-support-check, Property 1: Repository Language Filtering
  it('Property 1: partitions repos; supported iff no unsupported languages with weight', () => {
    const supportedConfig = 'python,java';
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            id: fc.string(),
            fullName: fc.string(),
            languages: fc.array(
              fc.record({
                name: fc.string({ minLength: 1 }),
                percentage: fc.double({ min: 0.1, max: 100, noNaN: true }),
              }),
              { minLength: 1, maxLength: 6 }
            ),
          }),
          { minLength: 0, maxLength: 15 }
        ),
        (repos) => {
          const validator = new LanguageValidator({ supportedLanguages: supportedConfig });
          let supported = 0;
          let unsupported = 0;
          for (const r of repos) {
            const stats = r.languages.map((l) => ({
              language: l.name,
              percentage: l.percentage,
            }));
            const res = validateLanguageStats(r.id, r.fullName, stats, (lang) =>
              validator.isLanguageSupported(lang)
            );
            if (res.isSupported) supported += 1;
            else unsupported += 1;

            const weighted = stats.filter((l) => l.percentage > 0);
            if (weighted.length === 0) {
              expect(res.isSupported).toBe(false);
            } else {
              const hasSupported = weighted.some((l) => validator.isLanguageSupported(l.language));
              const anyStrictlyUnsup = weighted.some((l) => {
                if (validator.isLanguageSupported(l.language)) return false;
                if (NON_BLOCKING_LANGUAGES.includes(githubNameToSlug(l.language))) return false;
                return true;
              });
              expect(res.isSupported).toBe(!anyStrictlyUnsup && hasSupported);
            }
          }
          expect(supported + unsupported).toBe(repos.length);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: language-support-check, Property 2: Language Matching Case Insensitivity
  it('Property 2: isLanguageSupported is case-insensitive for python variants', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('Python', 'PYTHON', 'python', 'PyThOn'),
        (label) => {
          const validator = new LanguageValidator({ supportedLanguages: 'python' });
          expect(validator.isLanguageSupported(label)).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: language-support-check, Property 3: Configuration Fallback Correctness
  it('Property 3: getSupportedLanguages is always non-empty', () => {
    fc.assert(
      fc.property(
        fc.oneof(fc.constant(undefined), fc.constant(''), fc.string()),
        (configValue) => {
          const validator = new LanguageValidator({
            supportedLanguages: configValue,
            defaultSafeList: [],
          });
          expect(validator.getSupportedLanguages().length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: language-support-check, Property 4: Notification Payload Consistency
  it('Property 4: notification totals and unsupported names align', () => {
    fc.assert(
      fc.property(
        fc.array(
          fc.record({
            repositoryId: fc.string(),
            fullName: fc.string(),
            isSupported: fc.boolean(),
            detectedLanguages: fc.array(
              fc.record({
                language: fc.string(),
                percentage: fc.double({ min: 0, max: 100, noNaN: true }),
              })
            ),
            unsupportedLanguages: fc.array(fc.string()),
            supportedLanguages: fc.array(fc.string()),
          }),
          { minLength: 1, maxLength: 25 }
        ),
        (results) => {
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
          const summary = {
            total: results.length,
            supported,
            unsupported,
            results,
            unsupportedLanguageList: [...unsupportedLanguageSet].sort(),
            unsupportedRepositoryNames,
          };
          const validator = new LanguageValidator({ supportedLanguages: 'python' });
          const notification = buildLanguageValidationNotification(summary, 'inst-1', {
            helpUrl: config.languageSupportHelpUrl,
            validator,
          });
          expect(notification.data.totalRepositories).toBe(summary.total);
          expect(
            notification.data.supportedCount + notification.data.unsupportedCount
          ).toBe(notification.data.totalRepositories);
          expect(notification.data.unsupportedRepositoryNames.length).toBe(
            notification.data.unsupportedCount
          );
        }
      ),
      { numRuns: 100 }
    );
  });
});
