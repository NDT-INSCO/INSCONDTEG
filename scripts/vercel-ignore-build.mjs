/**
 * “Should Vercel build this commit?” — the Ignored Build Step.
 *
 * The Hobby plan allows 100 deployments per rolling 24 hours for the whole team,
 * and *every* build counts: production, preview, and each push to a pull request.
 * That is what kept this site on an old build: real fixes were waiting behind a
 * quota spent on documentation commits and preview deployments nobody opened.
 *
 * Vercel skips the build when this script exits 0, and builds when it exits 1.
 * The decision is deliberately conservative — anything the script cannot judge
 * (no previous commit, an unreadable diff, an unknown event) builds. A stale site
 * is worse than a wasted slot; this only refuses the builds that provably cannot
 * change what a visitor downloads.
 *
 * The pure function is exported so the rules are tested without Vercel:
 * `tests/vercelIgnoreBuild.test.ts`.
 */
import { execFileSync } from 'node:child_process';
import process from 'node:process';

/** Paths that end up in the bundle, the API, or how it is built. */
export const APP_PATH_PREFIXES = ['src/', 'public/', 'api/', 'server/'];

export const APP_ROOT_FILES = [
  'index.html',
  'package.json',
  'package-lock.json',
  'vite.config.ts',
  'vite.config.js',
  'vite.config.mts',
  'tsconfig.json',
  'tsconfig.node.json',
  'tailwind.config.js',
  'tailwind.config.ts',
  'postcss.config.js',
  'firebase-applet-config.json',
  'vercel.json',
  '.env.example',
];

export function isAppRelevant(filePath) {
  const path = String(filePath ?? '').trim();
  if (path === '') return false;
  if (APP_ROOT_FILES.includes(path)) return true;
  return APP_PATH_PREFIXES.some(prefix => path.startsWith(prefix));
}

/**
 * @param {{
 *   env?: string,
 *   branch?: string,
 *   previousSha?: string,
 *   changedFiles?: string[] | null,
 *   force?: boolean,
 * }} input
 * @returns {{ build: boolean, reason: string }}
 */
export function decideBuild(input = {}) {
  const env = String(input.env ?? 'production').toLowerCase();
  const branch = String(input.branch ?? '');
  const previousSha = String(input.previousSha ?? '').trim();
  const changedFiles = input.changedFiles ?? null;

  if (input.force) {
    return { build: true, reason: 'VERCEL_FORCE_BUILD is set' };
  }

  const isProductionDeploy = env === 'production' && (branch === '' || branch === 'main');

  if (!isProductionDeploy) {
    if (branch.startsWith('preview/')) {
      return { build: true, reason: `branch "${branch}" asks for a preview deployment` };
    }
    return {
      build: false,
      reason: `preview deployments are off by default (branch "${branch}"); name it preview/<something> to spend a slot on one`,
    };
  }

  if (previousSha === '') {
    return { build: true, reason: 'no previous commit to compare with' };
  }
  if (changedFiles === null) {
    return { build: true, reason: 'the changed files could not be read' };
  }
  if (changedFiles.length === 0) {
    return { build: false, reason: 'nothing changed since the previous deployment' };
  }

  const shipping = changedFiles.filter(isAppRelevant);
  if (shipping.length === 0) {
    const preview = changedFiles.slice(0, 4).join(', ');
    return {
      build: false,
      reason: `only non-shipping files changed (${preview}${changedFiles.length > 4 ? ', …' : ''})`,
    };
  }
  const preview = shipping.slice(0, 4).join(', ');
  return {
    build: true,
    reason: `shipping files changed (${preview}${shipping.length > 4 ? ', …' : ''})`,
  };
}

/* --------------------------------- the CLI -------------------------------- */

function changedFilesBetween(previous, current) {
  try {
    const output = execFileSync('git', ['diff', '--name-only', previous, current], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    return output.split('\n').map(line => line.trim()).filter(Boolean);
  } catch {
    return null;
  }
}

function run() {
  const previousSha = process.env.VERCEL_GIT_PREVIOUS_SHA ?? '';
  const branch = process.env.VERCEL_GIT_COMMIT_REF ?? '';
  const current = process.env.VERCEL_GIT_COMMIT_SHA || 'HEAD';
  const changedFiles = previousSha ? changedFilesBetween(previousSha, current) : null;

  const decision = decideBuild({
    env: process.env.VERCEL_ENV ?? 'production',
    branch,
    previousSha,
    changedFiles,
    force: process.env.VERCEL_FORCE_BUILD === '1',
  });

  console.log(`[ignore-build] ${decision.build ? 'building' : 'skipping'}: ${decision.reason}`);
  return decision.build ? 1 : 0;
}

const invokedDirectly = process.argv[1]?.endsWith('vercel-ignore-build.mjs');
if (invokedDirectly) {
  process.exit(run());
}
