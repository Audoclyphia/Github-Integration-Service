import { createIgnoreMatcherSync } from '../ignoreService.js';

describe('createIgnoreMatcherSync', () => {
  describe('default patterns (no ignore file)', () => {
    const isIgnored = createIgnoreMatcherSync(null);

    test('ignores node_modules/', () => {
      expect(isIgnored('node_modules/express/index.js')).toBe(true);
    });

    test('ignores dist/', () => {
      expect(isIgnored('dist/bundle.js')).toBe(true);
    });

    test('ignores __pycache__/', () => {
      expect(isIgnored('app/__pycache__/main.cpython-311.pyc')).toBe(true);
    });

    test('ignores .pyc files', () => {
      expect(isIgnored('app/utils.pyc')).toBe(true);
    });

    test('ignores *.min.js', () => {
      expect(isIgnored('static/jquery.min.js')).toBe(true);
    });

    test('does NOT ignore regular source files', () => {
      expect(isIgnored('src/main.py')).toBe(false);
      expect(isIgnored('app/service/userService.js')).toBe(false);
      expect(isIgnored('README.md')).toBe(false);
    });
  });

  describe('user-defined patterns', () => {
    const rawContent = `
# Generated files
generated/
*.pb.go

# Secrets
secrets/
.env.production

# Test fixtures
tests/fixtures/large_dataset.json
`;
    const isIgnored = createIgnoreMatcherSync(rawContent);

    test('ignores user-defined directory', () => {
      expect(isIgnored('generated/api_client.py')).toBe(true);
    });

    test('ignores user-defined extension pattern', () => {
      expect(isIgnored('api/user.pb.go')).toBe(true);
    });

    test('ignores specific file', () => {
      expect(isIgnored('tests/fixtures/large_dataset.json')).toBe(true);
    });

    test('does NOT ignore similar but non-matching paths', () => {
      expect(isIgnored('tests/fixtures/small_dataset.json')).toBe(false);
      expect(isIgnored('tests/helpers/utils.py')).toBe(false);
    });

    test('ignores comment lines and blank lines without error', () => {
      // The file has # comments and blank lines — should parse fine
      expect(isIgnored('src/main.py')).toBe(false);
    });
  });

  describe('path normalisation', () => {
    const isIgnored = createIgnoreMatcherSync('generated/\n');

    test('handles paths with leading slash', () => {
      expect(isIgnored('/generated/output.js')).toBe(true);
    });

    test('handles paths without leading slash', () => {
      expect(isIgnored('generated/output.js')).toBe(true);
    });
  });

  describe('edge cases', () => {
    test('empty ignore file applies only defaults', () => {
      const isIgnored = createIgnoreMatcherSync('');
      expect(isIgnored('node_modules/lodash/index.js')).toBe(true);
      expect(isIgnored('src/app.py')).toBe(false);
    });

    test('handles undefined gracefully (treated as null)', () => {
      const isIgnored = createIgnoreMatcherSync(undefined);
      expect(isIgnored('src/app.py')).toBe(false);
    });
  });
});