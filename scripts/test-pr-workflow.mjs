#!/usr/bin/env node

/**
 * test-pr-workflow.mjs
 *
 * End-to-end smoke test that exercises the PR review/feedback webhook flow:
 *
 *   1. Authenticates as the GitHub App installation
 *   2. Creates an `audoclyphia/test-*` branch off the default branch
 *   3. Commits a trivial change (appends a timestamp to a test file)
 *   4. Opens a PR from that branch
 *   5. (Optional) Leaves a review comment with "changes_requested"
 *   6. (Optional) Closes the PR without merging to trigger silent-rejection
 *
 * Usage:
 *   node scripts/test-pr-workflow.mjs                         # full flow (commit → PR → review → close)
 *   node scripts/test-pr-workflow.mjs --skip-review           # only commit + PR (no review/close)
 *   node scripts/test-pr-workflow.mjs --skip-close            # commit + PR + review, but leave PR open
 *   node scripts/test-pr-workflow.mjs --cleanup               # delete all audoclyphia/test-* branches
 *
 * Required env vars (already in your .env):
 *   GITHUB_APP_ID, GITHUB_PRIVATE_KEY, TEST_REPO, TEST_INSTALLATION_ID
 *
 *   TEST_REPO            – e.g. "acme/my-app"
 *   TEST_INSTALLATION_ID – numeric installation id (find via GET /app/installations)
 */

import 'dotenv/config';
import { Octokit } from '@octokit/rest';
import { createAppAuth } from '@octokit/auth-app';

// ─── Configuration ────────────────────────────────────────────────────────────

const APP_ID          = process.env.GITHUB_APP_ID;
const PRIVATE_KEY     = process.env.GITHUB_PRIVATE_KEY?.replace(/\\n/g, '\n');
const INSTALLATION_ID = process.env.TEST_INSTALLATION_ID;
const REPO_FULL_NAME  = process.env.TEST_REPO;          // "owner/repo"

if (!APP_ID || !PRIVATE_KEY || !INSTALLATION_ID || !REPO_FULL_NAME) {
  console.error(
    '❌  Missing env vars. Make sure GITHUB_APP_ID, GITHUB_PRIVATE_KEY, TEST_INSTALLATION_ID, and TEST_REPO are set.'
  );
  process.exit(1);
}

const [OWNER, REPO] = REPO_FULL_NAME.split('/');
const ARGS           = new Set(process.argv.slice(2).map(a => a.toLowerCase()));

// ─── Helpers ──────────────────────────────────────────────────────────────────

function log(icon, msg) {
  console.log(`${icon}  ${msg}`);
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ─── Authenticate ─────────────────────────────────────────────────────────────

async function getOctokit() {
  const auth = createAppAuth({ appId: APP_ID, privateKey: PRIVATE_KEY });
  const { token } = await auth({ type: 'installation', installationId: Number(INSTALLATION_ID) });
  return new Octokit({ auth: token });
}

// ─── Cleanup helper ───────────────────────────────────────────────────────────

async function cleanup(octokit) {
  log('🧹', 'Cleaning up audoclyphia/test-* branches …');
  const { data: refs } = await octokit.rest.git.listMatchingRefs({
    owner: OWNER,
    repo: REPO,
    ref: 'heads/audoclyphia/test-'
  });

  if (refs.length === 0) {
    log('✅', 'No test branches found.');
    return;
  }

  for (const ref of refs) {
    await octokit.rest.git.deleteRef({ owner: OWNER, repo: REPO, ref: ref.ref.replace('refs/', '') });
    log('🗑️ ', `Deleted ${ref.ref}`);
  }
  log('✅', `Cleaned ${refs.length} branch(es).`);
}

// ─── Main workflow ────────────────────────────────────────────────────────────

async function run() {
  const octokit = await getOctokit();
  log('🔑', `Authenticated as installation ${INSTALLATION_ID} for ${REPO_FULL_NAME}`);

  // Cleanup mode
  if (ARGS.has('--cleanup')) {
    await cleanup(octokit);
    return;
  }

  // 1. Get the default branch SHA ──────────────────────────────────────────────
  const { data: repoData } = await octokit.rest.repos.get({ owner: OWNER, repo: REPO });
  const defaultBranch = repoData.default_branch;

  const { data: refData } = await octokit.rest.git.getRef({
    owner: OWNER,
    repo: REPO,
    ref: `heads/${defaultBranch}`
  });
  const baseSha = refData.object.sha;
  log('📌', `Default branch "${defaultBranch}" is at ${baseSha.slice(0, 8)}`);

  // 2. Create audoclyphia/test-<timestamp> branch ──────────────────────────────
  const branchName = `audoclyphia/test-${Date.now()}`;
  await octokit.rest.git.createRef({
    owner: OWNER,
    repo: REPO,
    ref: `refs/heads/${branchName}`,
    sha: baseSha
  });
  log('🌿', `Created branch ${branchName}`);

  // 3. Create / update a test file with a trivial change ───────────────────────
  const filePath = 'audoclyphia-test.md';
  const content  = `# Audoclyphia Workflow Test\n\nGenerated at: ${new Date().toISOString()}\n\nThis file was created by the test-pr-workflow script.\n`;

  let existingSha;
  try {
    const { data: existing } = await octokit.rest.repos.getContent({
      owner: OWNER, repo: REPO, path: filePath, ref: branchName
    });
    existingSha = existing.sha;
  } catch { /* file doesn't exist yet — that's fine */ }

  await octokit.rest.repos.createOrUpdateFileContents({
    owner: OWNER,
    repo: REPO,
    path: filePath,
    message: `test: update ${filePath} [skip ci]`,
    content: Buffer.from(content).toString('base64'),
    branch: branchName,
    ...(existingSha ? { sha: existingSha } : {})
  });
  log('📝', `Committed change to ${filePath} on ${branchName}`);

  // 4. Open a Pull Request ─────────────────────────────────────────────────────
  const { data: pr } = await octokit.rest.pulls.create({
    owner: OWNER,
    repo: REPO,
    title: `[Audoclyphia Test] Smoke-test PR @ ${new Date().toISOString()}`,
    body: 'This PR was auto-created by `test-pr-workflow.mjs` to exercise the feedback/regeneration webhook flow.\n\nYou can safely close or delete it.',
    head: branchName,
    base: defaultBranch
  });
  log('🔀', `Opened PR #${pr.number}: ${pr.html_url}`);

  // Give GitHub a moment to send the `pull_request.opened` webhook
  await sleep(3000);

  // 5. (Optional) Submit a "changes_requested" review ──────────────────────────
  if (!ARGS.has('--skip-review')) {
    await octokit.rest.pulls.createReview({
      owner: OWNER,
      repo: REPO,
      pull_number: pr.number,
      event: 'REQUEST_CHANGES',
      body: 'Test feedback: Please add an installation guide and API usage examples. The current docs are incomplete.'
    });
    log('📝', `Submitted "changes_requested" review on PR #${pr.number}`);
    await sleep(3000);
  }

  // 6. (Optional) Close the PR without merging ─────────────────────────────────
  if (!ARGS.has('--skip-close')) {
    await octokit.rest.pulls.update({
      owner: OWNER,
      repo: REPO,
      pull_number: pr.number,
      state: 'closed'
    });
    log('🚪', `Closed PR #${pr.number} without merging (triggers feedback regeneration)`);
  } else {
    log('⏸️ ', `PR #${pr.number} left open (--skip-close). Close it manually when ready.`);
  }

  // 7. Summary ─────────────────────────────────────────────────────────────────
  console.log('\n─────────────────────────────────────────');
  log('✅', 'Done! Check your server logs for webhook events:');
  console.log(`     PR:     ${pr.html_url}`);
  console.log(`     Branch: ${branchName}`);
  console.log(`\n     To clean up test branches later:\n     node scripts/test-pr-workflow.mjs --cleanup\n`);
}

run().catch(err => {
  console.error('❌ Script failed:', err);
  process.exit(1);
});
