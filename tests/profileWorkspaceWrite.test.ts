/**
 * What actually reaches Firestore when a member edits their card.
 *
 * The profile page used to omit a cleared field from the payload, which means an
 * `update` never touched it: remove the banner, save, and the next snapshot brought
 * it back. Removing a photo, a LinkedIn link or the years of experience behaved the
 * same way. These tests capture the payload the service hands to `updateDoc`/`setDoc`
 * and assert the delete is explicit — and that a brand-new card, which has nothing
 * to delete, never carries a delete sentinel.
 */
import test from 'node:test';
import { mock } from 'node:test';
import assert from 'node:assert/strict';

const captured: { update?: Record<string, unknown>; set?: Record<string, unknown> } = {};

const realFirestore = await import('firebase/firestore');

mock.module('firebase/firestore', {
  namedExports: {
    ...realFirestore,
    doc: () => ({ __doc: true }),
    updateDoc: async (_ref: unknown, payload: Record<string, unknown>) => {
      captured.update = payload;
    },
    setDoc: async (_ref: unknown, payload: Record<string, unknown>) => {
      captured.set = payload;
    },
    serverTimestamp: () => '__server_timestamp__',
  },
});

const service = await import('../src/client/firestoreClientService');

const user = { uid: 'uid-1' } as never;

const base = {
  displayName: 'أحمد محمود',
  organizationName: 'مستقل',
  sector: 'الفحص غير الإتلافي',
  companiesManaged: 0,
  isPublished: true,
};

const existing = {
  uid: 'uid-1',
  displayName: 'أحمد محمود',
  organizationName: 'مستقل',
  sector: 'الفحص غير الإتلافي',
  companiesManaged: 0,
  isPublished: true,
  bannerURL: 'https://example.test/old.jpg',
  photoURL: 'https://example.test/old-avatar.jpg',
  yearsExperience: 9,
  linkedInUrl: 'https://www.linkedin.com/in/old',
} as never;

test('removing a banner deletes the field instead of leaving the old URL', async () => {
  captured.update = undefined;
  await service.upsertCommunityWorkspace(
    user,
    { ...base, bannerURL: null, photoURL: null, linkedInUrl: null, yearsExperience: null },
    existing
  );

  const payload = captured.update;
  assert.ok(payload, 'the service must have written something');
  for (const key of ['bannerURL', 'photoURL', 'linkedInUrl', 'yearsExperience']) {
    assert.ok(key in payload!, `${key} must be part of the update, or the stored value survives`);
    assert.notEqual(payload![key], undefined);
    assert.notEqual(typeof payload![key], 'string', `${key} is a delete, not an empty string`);
  }
  assert.equal(payload!.displayName, 'أحمد محمود');
  assert.equal(payload!.updatedAt, '__server_timestamp__');
});

test('an untouched field is not deleted by accident', async () => {
  captured.update = undefined;
  await service.upsertCommunityWorkspace(user, { ...base, bannerURL: 'https://example.test/new.jpg' }, existing);
  const payload = captured.update!;
  assert.equal(payload.bannerURL, 'https://example.test/new.jpg');
  assert.equal('photoURL' in payload, false, 'a field that was not edited is left alone');
});

test('a brand-new card drops the delete sentinels instead of writing them', async () => {
  captured.set = undefined;
  await service.upsertCommunityWorkspace(user, { ...base, bannerURL: null, yearsExperience: null }, null);

  const payload = captured.set;
  assert.ok(payload, 'the create must have been issued');
  assert.equal('bannerURL' in payload!, false, 'nothing to delete on a create');
  assert.equal('yearsExperience' in payload!, false);
  assert.equal(payload!.uid, 'uid-1');
  assert.equal(payload!.followersCount, 0);
});
