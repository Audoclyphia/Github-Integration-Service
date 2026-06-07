import ignore from 'ignore';
import path from 'path';
import Logger from '../utils/logger.js';

/**
 * Filename candidates checked in order. First one found wins.
 * We support both the short form and the full product name.
 */
const IGNORE_FILE_CANDIDATES = ['.audocignore', '.audoclyphiaignore'];

/**
 * Patterns always excluded regardless of whether the user
 * has an ignore file. These protect against common mistakes
 * and keep costs predictable.
 */
const DEFAULT_IGNORE_PATTERNS = [
  'node_modules/',
  '.git/',
  'dist/',
  'build/',
  'out/',
  '__pycache__/',
  '*.pyc',
  '*.pyo',
  '.pytest_cache/',
  '.mypy_cache/',
  'target/',           // Rust/Maven build output
  'vendor/',           // Go, PHP
  'coverage/',
  '.nyc_output/',
  '*.min.js',
  '*.min.css',
  '*.map',
  '.DS_Store',
  'Thumbs.db',
];

/**
 * Attempts to fetch the ignore file from the repository root.
 * Tries each candidate filename in order; returns the raw text
 * of the first one found, or null if none exist.
 *
 * @param {import('@octokit/rest').Octokit} octokit
 * @param {string} owner
 * @param {string} repo
 * @param {string} ref  - branch name or commit SHA to read from
 * @returns {Promise<string|null>}
 */
async function fetchIgnoreFileContent(octokit, owner, repo, ref) {
  for (const filename of IGNORE_FILE_CANDIDATES) {
    try {
      const { data } = await octokit.rest.repos.getContent({
        owner,
        repo,
        path: filename,
        ref,
      });
      const content = Buffer.from(data.content, 'base64').toString('utf-8');
      Logger.info(`[ignoreService] Found ${filename} in ${owner}/${repo} at ${ref}`);
      return content;
    } catch (err) {
      if (err.status === 404) {
        continue; // Try the next candidate
      }
      // Non-404 errors (auth, network) — log and move on; don't block indexing
      Logger.warning(
        `[ignoreService] Could not fetch ${filename} from ${owner}/${repo}: ${err.message}`
      );
    }
  }
  return null; // No ignore file found
}

/**
 * Parses raw ignore-file content (gitignore format) and returns
 * a compiled `ignore` instance with default patterns pre-loaded.
 *
 * @param {string|null} rawContent
 * @returns {import('ignore').Ignore}
 */
function parseIgnoreContent(rawContent) {
  const ig = ignore();

  // Always apply the defaults first
  ig.add(DEFAULT_IGNORE_PATTERNS);

  if (rawContent) {
    // Filter out blank lines and comments before adding
    const userLines = rawContent
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith('#'));

    ig.add(userLines);
  }

  return ig;
}

/**
 * Normalizes a file path to POSIX format, removing leading slash
 * and trailing slash (for consistency).
 *
 * @param {string} filePath
 * @returns {string}
 */
function normalizePathForIgnore(filePath) {
  if (!filePath) return '';

  // Convert Windows backslashes to POSIX forward slashes
  let normalized = filePath.replace(/\\/g, '/');

  // Collapse redundant segments (//, ./, ../) using POSIX rules
  normalized = path.posix.normalize(normalized);

  // Strip leading slash to make path relative for `ignore`
  if (normalized.startsWith('/')) {
    normalized = normalized.slice(1);
  }

  // Remove trailing slash for consistency (but keep single dot/empty)
  if (normalized.endsWith('/') && normalized.length > 1) {
    normalized = normalized.slice(0, -1);
  }

  return normalized;
}

/**
 * High-level helper used by githubService.
 * Fetches the ignore file (if any), compiles it with defaults,
 * and returns a function that accepts a file path string and
 * returns true if that path should be EXCLUDED.
 *
 * Returns a matcher that always returns false when no patterns apply
 * (so callers can treat a null ignore file and an empty one identically).
 *
 * @param {import('@octokit/rest').Octokit} octokit
 * @param {string} owner
 * @param {string} repo
 * @param {string} ref
 * @returns {Promise<(filePath: string) => boolean>}
 */
export async function createIgnoreMatcher(octokit, owner, repo, ref) {
  const rawContent = await fetchIgnoreFileContent(octokit, owner, repo, ref);
  const ig = parseIgnoreContent(rawContent);

  /**
   * Returns true if the path is ignored (should be excluded).
   * Checks both the normalized path and the path with a trailing slash to match directories.
   */
  return function isIgnored(filePath) {
    const normalised = normalizePathForIgnore(filePath);
    if (!normalised) return false;
    return ig.ignores(normalised) || ig.ignores(normalised + '/');
  };
}

/**
 * Synchronous version for cases where the ignore file content
 * has already been fetched (avoids a second network call).
 * Used in tests.
 *
 * @param {string|null} rawContent
 * @returns {(filePath: string) => boolean}
 */
export function createIgnoreMatcherSync(rawContent) {
  const ig = parseIgnoreContent(rawContent);

  return function isIgnored(filePath) {
    const normalised = normalizePathForIgnore(filePath);
    if (!normalised) return false;
    return ig.ignores(normalised) || ig.ignores(normalised + '/');
  };
}