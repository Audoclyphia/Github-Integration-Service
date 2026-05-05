/**
 * test_insert_docs.js
 *
 * Manually tests the full documentation-insertion pipeline for a given repo.
 *
 * Usage:
 *   node scripts/test_insert_docs.js
 *
 * What it does:
 *   1. Creates a mock "merged PR" payload for AbanobEssam19/Test_ml
 *   2. Builds a set of sample documentation files (readme, changelog, api yaml)
 *   3. Runs them through the same classification + insert logic used in production
 *   4. Prints the rows that were inserted (or why they were skipped)
 */

import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const ws = require('ws');
import crypto from 'crypto';
import { config } from '../utils/config.js';
import Logger from '../utils/logger.js';

// ─── Configuration ───────────────────────────────────────────────────────────

const REPO_FULL_NAME = 'AbanobEssam19/Test_ml';

/** Sample documentation files that mimic what the AI worker generates */
const MOCK_DOC_FILES = [
  {
    path: 'README.md',
    content: '# Test ML\n\nThis is a machine learning test repository.\n\n## Features\n- Data processing\n- Model training\n'
  },
  {
    path: 'docs/CHANGELOG.md',
    content: '# Changelog\n\n## [1.0.0] - 2024-01-01\n### Added\n- Initial release\n'
  },
  {
    path: 'docs/api/openapi.yaml',
    content: 'openapi: "3.0.0"\ninfo:\n  title: Test ML API\n  version: "1.0.0"\npaths:\n  /predict:\n    post:\n      summary: Run prediction\n'
  },
  {
    path: 'docs/modules/data_loader.md',
    content: '# DataLoader Module\n\nHandles loading and preprocessing of input data.\n'
  }
];

/** Minimal fake PR payload that mirrors what GitHub sends on merge */
const MOCK_PAYLOAD = {
  repository: {
    full_name: REPO_FULL_NAME,
    owner: { login: REPO_FULL_NAME.split('/')[0] },
    name: REPO_FULL_NAME.split('/')[1]
  },
  pull_request: {
    number: 999,
    merge_commit_sha: 'aabbccddeeff00112233445566778899aabbccdd'
  }
};

// ─── Classification (mirrors documentationService.storeDocumentationFiles) ───

function classifyDocFiles(files, payload) {
  const repoFullName = payload.repository.full_name;
  const commitSha = payload.pull_request.merge_commit_sha || null;
  const prNumber = payload.pull_request.number;

  return files.map((file) => {
    const normalizedPath = file.path || '';
    const lowerPath = normalizedPath.toLowerCase();
    const fileName = lowerPath.split('/').pop();

    let docType = 'readme';
    let outputFormat = 'markdown';

    if (fileName === 'changelog.md') {
      docType = 'changelog';
    } else if (lowerPath.endsWith('.yml') || lowerPath.endsWith('.yaml')) {
      docType = 'api';
      outputFormat = 'yaml';
    }

    return {
      repositoryFullName: repoFullName,
      path: normalizedPath,
      content: file.content,
      docType,
      outputFormat,
      commitSha,
      metadata: {
        pullRequestNumber: String(prNumber),
        repositoryFullName: repoFullName
      }
    };
  });
}

// ─── Insert (mirrors supabaseService.insertDocumentationFiles) ───────────────

async function insertDocumentationFiles(client, documents) {
  // 1. Resolve repository UUIDs from full_name
  const repoNames = [...new Set(documents.map(d => d.repositoryFullName).filter(Boolean))];

  const repositoryIdByName = new Map();

  if (repoNames.length > 0) {
    const { data, error } = await client
      .from('repositories')
      .select('id, full_name')
      .in('full_name', repoNames);

    if (error) {
      Logger.error('Failed to resolve repositories:', error);
    } else if (Array.isArray(data)) {
      data.forEach(row => {
        if (row?.full_name && row?.id) repositoryIdByName.set(row.full_name, row.id);
      });
    }
  }

  Logger.info(`Resolved repository IDs: ${JSON.stringify(Object.fromEntries(repositoryIdByName))}`);

  // 2. Build rows
  const rows = documents.map(doc => {
    const content = doc.content || '';
    const contentHash = crypto.createHash('sha256').update(content).digest('hex');
    const repositoryId = doc.repositoryId || repositoryIdByName.get(doc.repositoryFullName) || null;

    if (!repositoryId) {
      Logger.warning(`⚠ Skipping — cannot resolve repository_id for: ${doc.path}`);
      return null;
    }

    return {
      repository_id: repositoryId,
      doc_type: doc.docType,
      output_format: doc.outputFormat,
      file_path: doc.path || null,
      commit_sha: doc.commitSha || null,
      content_hash: contentHash,
      storage_url: null,
      generation_started_at: null,
      generation_completed_at: null,
      metadata: doc.metadata || null,
      content
    };
  }).filter(Boolean);

  if (rows.length === 0) {
    Logger.warning('No rows to insert after filtering.');
    return [];
  }

  // 3. Insert
  const { data: inserted, error: insertError } = await client
    .from('generated_documents')
    .insert(rows)
    .select('id, doc_type, output_format, file_path, commit_sha, generated_at');

  if (insertError) {
    Logger.error('Insert failed:', insertError);
    return [];
  }

  return inserted || [];
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  Logger.info('=== Documentation Insertion Test ===');
  Logger.info(`Target repository: ${REPO_FULL_NAME}`);
  Logger.info(`Mock PR number:    ${MOCK_PAYLOAD.pull_request.number}`);
  Logger.info(`Mock merge SHA:    ${MOCK_PAYLOAD.pull_request.merge_commit_sha}`);
  Logger.info('');

  // Build Supabase client
  if (!config.supabaseUrl || !config.supabaseKey) {
    Logger.error('SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is missing from .env');
    process.exit(1);
  }

  const client = createClient(config.supabaseUrl, config.supabaseKey, {
    auth: { persistSession: false },
    realtime: { transport: ws }
  });

  // Classify mock files
  Logger.info('--- Classifying mock documentation files ---');
  const documents = classifyDocFiles(MOCK_DOC_FILES, MOCK_PAYLOAD);

  documents.forEach(doc => {
    Logger.info(`  ${doc.path}  →  doc_type="${doc.docType}"  output_format="${doc.outputFormat}"`);
  });
  Logger.info('');

  // Insert
  Logger.info('--- Inserting into generated_documents ---');
  const inserted = await insertDocumentationFiles(client, documents);

  if (inserted.length === 0) {
    Logger.warning('Nothing was inserted. Check warnings above.');
    return;
  }

  Logger.success(`\n✅ Inserted ${inserted.length} row(s):\n`);
  inserted.forEach(row => {
    Logger.info(JSON.stringify(row, null, 2));
  });
}

main().catch(err => {
  Logger.error('Unhandled error:', err);
  process.exit(1);
});
