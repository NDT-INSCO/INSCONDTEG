/**
 * Vercel's free plan gives the whole team 100 deployments per rolling 24 hours, and
 * preview builds spend them too. That quota is what left the live site on an old
 * build while the fix was already on `main`.
 *
 * The Ignored Build Step now refuses the builds that cannot change what a visitor
 * downloads, and builds everything else. These tests pin both halves: what is
 * skipped, and — more importantly — what is never skipped (a diff we cannot read,
 * a commit that touches the app, or a branch that asks for a preview).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { decideBuild, isAppRelevant } = await import('../scripts/vercel-ignore-build.mjs');

const vercelJson = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

test('a documentation-only commit does not spend a deployment', () => {
  const decision = decideBuild({
    env: 'production',
    branch: 'main',
    previousSha: 'abc123',
    changedFiles: ['documentation/NETWORK_AR.md', 'README.md'],
  });
  assert.equal(decision.build, false);
  assert.match(decision.reason, /non-shipping/);
});

test('a test-only or CI-only commit does not spend a deployment', () => {
  for (const file of ['tests/networkProfile.test.tsx', '.github/workflows/verify.yml']) {
    assert.equal(
      decideBuild({ env: 'production', branch: 'main', previousSha: 'abc123', changedFiles: [file] }).build,
      false,
      file
    );
  }
});

test('anything that ships is always built', () => {
  const shipping = [
    'src/components/network/NetworkProfileSection.tsx',
    'src/App.tsx',
    'public/images/hero.jpg',
    'api/insco.ts',
    'server/university/firestoreStore.ts',
    'index.html',
    'package.json',
    'package-lock.json',
    'vite.config.ts',
    'vercel.json',
    'firebase-applet-config.json',
  ];
  for (const file of shipping) {
    assert.equal(isAppRelevant(file), true, file);
  }
  const decision = decideBuild({
    env: 'production',
    branch: 'main',
    previousSha: 'abc123',
    changedFiles: ['documentation/NETWORK_AR.md', 'src/App.tsx'],
  });
  assert.equal(decision.build, true, 'one shipping file is enough');
});

test('a diff it cannot read builds instead of guessing', () => {
  assert.equal(decideBuild({ env: 'production', branch: 'main', previousSha: '' }).build, true);
  assert.equal(
    decideBuild({ env: 'production', branch: 'main', previousSha: 'abc123', changedFiles: null }).build,
    true
  );
});

test('preview builds are off unless the branch asks for one', () => {
  assert.equal(
    decideBuild({ env: 'preview', branch: 'arena/8e1bf887-inscondteg', previousSha: 'abc', changedFiles: ['src/App.tsx'] })
      .build,
    false,
    'a pull request must not spend the production quota'
  );
  assert.equal(
    decideBuild({ env: 'preview', branch: 'preview/design-review', previousSha: 'abc', changedFiles: ['src/App.tsx'] }).build,
    true,
    'a branch named preview/<name> is an explicit request'
  );
});

test('the owner can always force a build', () => {
  assert.equal(
    decideBuild({ env: 'preview', branch: 'any', previousSha: '', changedFiles: [], force: true }).build,
    true
  );
});

test('vercel.json runs the decision and keeps the API rewrites', () => {
  assert.equal(vercelJson.ignoreCommand, 'node scripts/vercel-ignore-build.mjs');
  assert.equal(vercelJson.buildCommand, 'npm run build:vercel');
  assert.equal(vercelJson.outputDirectory, 'dist');
  const sources = (vercelJson.rewrites ?? []).map((rule: { source: string }) => rule.source);
  for (const source of ['/api/ai/:path*', '/api/university/:path*', '/api/site/:path*', '/api/rfq']) {
    assert.ok(sources.includes(source), `${source} must keep its rewrite`);
  }
  assert.ok(vercelJson.functions['api/ai.ts'], 'the AI function keeps its configuration');
});
