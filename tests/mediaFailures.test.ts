/**
 * The banner/photo upload messages must say what actually failed.
 *
 * A member who is told “check your connection” while the real problem is a rule set
 * that was never deployed will retry forever. These tests pin the three distinct
 * answers — and the storage path itself, which the rules guard character for
 * character.
 */
import test from 'node:test';
import assert from 'node:assert/strict';

const { mediaFailureFromCode } = await import('../src/network/mediaFailures');
const { mediaPath, validateMediaFile, NETWORK_MEDIA_LIMITS } = await import('../src/network/networkIdentity');

test('a permission failure points at the rules, not at the connection', () => {
  for (const code of ['storage/unauthorized', 'storage/permission-denied', 'permission']) {
    const failure = mediaFailureFromCode(code);
    assert.equal(failure.code, 'denied', code);
    assert.match(failure.ar, /قواعد التخزين/);
    assert.match(failure.en, /storage\.rules/);
  }
});

test('a missing bucket is reported as unavailable storage, not as a bad connection', () => {
  for (const code of ['storage/unknown', 'storage/object-not-found', '404']) {
    const failure = mediaFailureFromCode(code);
    assert.equal(failure.code, 'unavailable', code);
    assert.match(failure.en, /Storage must be enabled/i);
  }
});

test('a real network or quota failure keeps its own message', () => {
  assert.equal(mediaFailureFromCode('storage/retry-limit-exceeded').code, 'network');
  assert.equal(mediaFailureFromCode('storage/canceled').code, 'network');
  assert.equal(mediaFailureFromCode('storage/quota-exceeded').code, 'quota');
  const unknown = mediaFailureFromCode('storage/something-new');
  assert.equal(unknown.code, 'network');
  assert.match(unknown.en, /something-new/, 'an unknown code is echoed, not swallowed');
});

test('the upload path is the one storage.rules guards', () => {
  const path = mediaPath('uid-123', 'banner', 'jpg');
  assert.match(path, /^community_profiles\/uid-123\/banner-\d+\.jpg$/);
  assert.match(mediaPath('uid-123', 'photo', 'png'), /^community_profiles\/uid-123\/photo-\d+\.png$/);
});

test('a file is refused before it leaves the device', () => {
  const tooBig = { type: 'image/jpeg', size: NETWORK_MEDIA_LIMITS.bannerMaxBytes + 1 };
  assert.ok(validateMediaFile(tooBig, 'banner'), 'oversized banners are rejected locally');

  const wrongType = { type: 'image/gif', size: 1024 };
  assert.ok(validateMediaFile(wrongType, 'banner'), 'unaccepted types are rejected locally');

  const empty = { type: 'image/jpeg', size: 0 };
  assert.ok(validateMediaFile(empty, 'banner'));

  assert.equal(validateMediaFile({ type: 'image/jpeg', size: 1024 }, 'banner'), null);
});
