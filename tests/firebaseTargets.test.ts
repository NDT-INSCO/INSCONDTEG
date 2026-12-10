/**
 * The rules must be published to the project the site actually talks to.
 *
 * A profile banner upload does not fail because the code is wrong; it fails when
 * `storage.rules` were deployed to a bucket nobody writes to. That is exactly what
 * had happened here: the shipped app used one Firebase project while `firebase.json`
 * and the rules workflow still named an older one, so every member banner was
 * refused by a bucket with no member rules — and nothing in the repo noticed.
 *
 * These assertions are cheap and permanent: change the shipped project without
 * updating the deployment target and the suite fails before a member does.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) => JSON.parse(readFileSync(new URL(`../${path}`, import.meta.url), 'utf8'));
const readText = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const appConfig = read('firebase-applet-config.json') as {
  projectId: string;
  storageBucket: string;
};
const firebaseJson = read('firebase.json') as {
  storage?: { bucket?: string; rules?: string }[];
  firestore?: { database?: string; rules?: string }[];
};
const workflow = readText('.github/workflows/firebase-rules.yml');

test('the rules workflow reads its target from the shipped app config', () => {
  assert.match(
    workflow,
    /firebase-applet-config\.json/,
    'the workflow must read the project from the file the browser bundle uses'
  );
  assert.equal(
    /FIREBASE_PROJECT:\s*[A-Za-z0-9-]+/.test(workflow),
    false,
    'a second hardcoded project id is how the rules were published to the wrong bucket'
  );
});

test('the workflow checks the service account belongs to that project', () => {
  assert.match(workflow, /project_id/, 'the key must be inspected before deploying');
  assert.match(
    workflow,
    /title=The service account belongs to another project/,
    'a key for another project must fail with a message that names the project'
  );
});

test('storage rules publish on their own, before firestore', () => {
  const storageAt = workflow.indexOf('--only storage');
  const firestoreAt = workflow.indexOf('--only firestore:rules');
  assert.ok(storageAt > 0 && firestoreAt > 0, 'both rule sets are published separately');
  assert.ok(
    storageAt < firestoreAt,
    'member media is the member-facing feature; it must not be blocked by a firestore failure'
  );
});

test('storage.rules are published to the bucket the site writes to', () => {
  const buckets = (firebaseJson.storage ?? []).map(entry => entry.bucket);
  assert.ok(buckets.length > 0, 'firebase.json must declare a storage target');
  assert.deepEqual(
    buckets,
    [appConfig.storageBucket],
    'a rule deployed to another bucket protects nothing the site does'
  );
  assert.ok(
    appConfig.storageBucket.startsWith(`${appConfig.projectId}.`),
    'the bucket belongs to the shipped project'
  );
});

test('the storage rules actually allow a member to write their own banner', () => {
  const rules = readText('storage.rules');
  assert.match(rules, /match \/community_profiles\/\{userId\}\/\{fileName\}/);
  assert.match(rules, /request\.auth\.uid == userId/);
  assert.match(rules, /image\/jpeg/);
  // The path the app builds must be the path the rules guard.
  const mediaPath = readText('src/network/networkIdentity.ts');
  assert.match(mediaPath, /community_profiles\/\$\{uid\}\/\$\{kind\}-\$\{Date\.now\(\)\}/);
});

test('the app reads the (default) database, and the rules deploy there', () => {
  const config = readText('src/firebase/config.ts');
  const optionalDatabase = /firestoreDatabaseId/.test(config);
  const entries = firebaseJson.firestore ?? [];
  assert.ok(entries.length > 0, 'firebase.json must declare a firestore target');
  for (const entry of entries) {
    assert.ok(entry.rules, 'every firestore target needs a rules file');
    if (!optionalDatabase) {
      assert.equal(
        entry.database,
        undefined,
        'the app calls getFirestore(app) without a database id, so naming one here would deploy the rules to a database nobody reads'
      );
    }
  }
});
