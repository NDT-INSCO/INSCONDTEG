import assert from 'node:assert/strict';
import { mock, test } from 'node:test';

const firebase = await import('firebase/firestore');
type Constraint = { kind: string; args: unknown[] };
let sentQuery: { constraints: Constraint[] } | null = null;
let delivered = Array.from({ length: 65 }, (_, index) => ({
  id: `a${String(index).padStart(3, '0')}`,
  data: () => ({ visibility: 'public', isPinnedAnnouncement: false, createdAt: { toMillis: () => index + 1 } }),
}));
delivered.push({ id: 'z-newest', data: () => ({ visibility: 'public', isPinnedAnnouncement: false, createdAt: { toMillis: () => 999 } }) });

mock.module('firebase/firestore', { namedExports: {
  ...firebase,
  collection: () => ({ name: 'community_posts' }),
  where: (...args: unknown[]) => ({ kind: 'where', args }),
  orderBy: (...args: unknown[]) => ({ kind: 'orderBy', args }),
  limit: (...args: unknown[]) => ({ kind: 'limit', args }),
  query: (_collection: unknown, ...constraints: Constraint[]) => ({ constraints }),
  onSnapshot: (query: { constraints: Constraint[] }, callback: (snapshot: unknown) => void) => {
    sentQuery = query;
    // Simulate Firestore's default document-ID ordering and pre-sort limit.
    const cap = query.constraints.find(item => item.kind === 'limit');
    const rows = cap ? delivered.slice(0, Number(cap.args[0])) : delivered;
    callback({ docs: rows });
    return () => {};
  },
} });
mock.module('../src/firebase/config.ts', { namedExports: {
  ADMIN_BOOTSTRAP_EMAIL: 'admin@example.test', db: {}, auth: null, isFirebaseConfigured: true,
  handleFirestoreError: (error: unknown) => { throw error; },
  OperationType: { LIST: 'list' },
} });
const { subscribeCommunityPosts } = await import('../src/client/firestoreClientService');

test('a new public post remains visible even after more than 60 older posts', () => {
  let rows: { id: string }[] = [];
  subscribeCommunityPosts(false, result => { rows = result; });
  assert.equal(sentQuery!.constraints.some(c => c.kind === 'limit'), false);
  assert.deepEqual(sentQuery!.constraints.find(c => c.kind === 'where')?.args, ['visibility', '==', 'public']);
  assert.equal(rows.length, 66);
  assert.equal(rows[0].id, 'z-newest');
});
