import assert from 'node:assert/strict';
import { after, mock, test } from 'node:test';
import { deleteApp, initializeApp } from 'firebase/app';
import { connectFirestoreEmulator, doc, getDoc, getFirestore } from 'firebase/firestore';
import { EMPTY_NETWORK_PROFILE, draftFromProfile, toWorkspaceWrite } from '../src/network/networkProfileForm';

// This exercises the actual form -> service -> Firestore rules path with synthetic data.
// It does not check or modify the rules deployed in production.
const host = process.env.FIRESTORE_EMULATOR_HOST?.match(/^(127\.0\.0\.1|localhost):(\d{1,5})$/);
assert.ok(host, 'Start with npm run test:account-rules:emulator');
const app = initializeApp({ projectId: 'demo-insco-account-privacy' }, 'profile-save-integration');
const db = getFirestore(app);
connectFirestoreEmulator(db, host[1], Number(host[2]), { mockUserToken: { sub: 'profile-save-member', email_verified: true, email: 'profile@example.test' } });
mock.module('../src/firebase/config.ts', { namedExports: {
  db, auth: null, isFirebaseConfigured: true, ADMIN_BOOTSTRAP_EMAIL: 'admin@example.test',
  OperationType: { CREATE: 'create', UPDATE: 'update' },
  handleFirestoreError: (err: unknown) => { throw err; },
} });
const { upsertCommunityWorkspace } = await import('../src/client/firestoreClientService');
const user = { uid: 'profile-save-member' } as never;
const ref = doc(db, 'community_workspaces', 'profile-save-member');
after(async () => { await deleteApp(app); });

test('verified member can create, update, clear fields and reload their professional profile', async () => {
  const draft = { ...EMPTY_NETWORK_PROFILE, displayName: 'مهندس تجريبي', organizationName: 'مستقل', bio: 'نبذة للاختبار', languages: ['ar', 'en'] };
  await upsertCommunityWorkspace(user, toWorkspaceWrite(draft, null), null);
  const created = await getDoc(ref);
  assert.equal(created.exists(), true);
  assert.equal(created.data()?.bio, 'نبذة للاختبار');
  const existing = created.data() as Parameters<typeof draftFromProfile>[0];
  const changed = { ...draftFromProfile(existing), bio: '', headline: 'مفتش اختبار', languages: [] };
  await upsertCommunityWorkspace(user, toWorkspaceWrite(changed, existing), existing);
  const reloaded = (await getDoc(ref)).data();
  assert.equal(reloaded?.headline, 'مفتش اختبار');
  assert.equal('bio' in reloaded!, false);
  assert.equal('languages' in reloaded!, false);
});
