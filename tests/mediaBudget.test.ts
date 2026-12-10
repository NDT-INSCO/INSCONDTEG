/**
 * Publishing a member's picture when there is no bucket — and never losing one that
 * could have been published.
 *
 * The free Firebase plan cannot provision Storage at all («Storage requires a
 * billing account (Blaze)»), so the site keeps the picture with the card instead.
 * Two things must stay true for that to be safe:
 *
 * 1. the local re-encode always lands under the same character caps the rules
 *    enforce — otherwise a member's upload is refused by the server after being
 *    called a success in the browser;
 * 2. a *working* bucket is never bypassed, and a transient network failure is never
 *    quietly replaced by a worse copy of the picture.
 *
 * These tests pin both, plus the mirror between `NETWORK_MEDIA_LIMITS` and the two
 * numbers written by hand in `firestore.rules`.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import {
  INLINE_MEDIA_ATTEMPTS,
  bytesThatFit,
  chooseMediaTarget,
  estimateDataUrlChars,
  fitsInlineBudget,
  inlinePlanFor,
  shouldFallBackToInline,
} from '../src/network/mediaBudget';
import {
  NETWORK_MEDIA_LIMITS,
  inlineMediaMaxChars,
  isInlineMediaValue,
  isSafeMediaValue,
  mediaValueProblem,
  mediaValueProblemMessage,
} from '../src/network/networkIdentity';
import { EMPTY_NETWORK_PROFILE, validateNetworkProfileDraft } from '../src/network/networkProfileForm';

const rulesSource = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
const storageRules = readFileSync(new URL('../storage.rules', import.meta.url), 'utf8');

/** A syntactically valid inline image of `chars` characters. */
const inlineOf = (chars: number, type = 'image/webp'): string => {
  const prefix = `data:${type};base64,`;
  return prefix + 'A'.repeat(Math.max(0, chars - prefix.length));
};

test('the re-encode ladder starts at full size and only ever shrinks', () => {
  for (const kind of ['photo', 'banner'] as const) {
    const attempts = INLINE_MEDIA_ATTEMPTS[kind];
    assert.ok(attempts.length >= 3, `${kind} needs fallbacks, not one shot`);
    assert.equal(attempts[0].width, kind === 'photo' ? NETWORK_MEDIA_LIMITS.photoWidth : NETWORK_MEDIA_LIMITS.bannerWidth);
    const area = (a: { width: number; height: number }) => a.width * a.height;
    for (let i = 1; i < attempts.length; i += 1) {
      assert.ok(area(attempts[i]) <= area(attempts[i - 1]), `${kind} attempt ${i} must not grow`);
    }
    // A photo must stay square (it is rendered as a circle) and a banner must stay 3:1.
    for (const attempt of attempts) {
      if (kind === 'photo') assert.equal(attempt.width, attempt.height);
      else assert.equal(attempt.width / attempt.height, 3);
      assert.ok(attempt.quality > 0 && attempt.quality <= 1);
    }
    assert.deepEqual(inlinePlanFor(kind).attempts, attempts);
  }
});

test('the character estimate errs high, never low', () => {
  // base64: 4 characters per 3 bytes, plus the `data:…;base64,` prefix.
  assert.equal(estimateDataUrlChars(3), 36);
  assert.ok(estimateDataUrlChars(10_000) >= Math.ceil(10_000 / 3) * 4);
  assert.equal(estimateDataUrlChars(0), 0);
  assert.equal(estimateDataUrlChars(-5), 0);
  // And the bytes that fit are the inverse of that estimate, not an optimistic guess.
  assert.ok(estimateDataUrlChars(bytesThatFit('banner')) <= inlineMediaMaxChars('banner'));
});

test('the budget is a boundary, not a suggestion', () => {
  const max = inlineMediaMaxChars('banner');
  assert.equal(fitsInlineBudget(inlineOf(max), 'banner'), true);
  assert.equal(fitsInlineBudget(inlineOf(max + 1), 'banner'), false);
  // The photo cap is the tighter of the two, so a banner-sized value is not a photo.
  assert.equal(fitsInlineBudget(inlineOf(max), 'photo'), false);
  assert.equal(inlineMediaMaxChars('photo'), NETWORK_MEDIA_LIMITS.inlinePhotoMaxChars);
});

test('a stored photo can be an https link or a bounded inline image — and nothing else', () => {
  assert.equal(isSafeMediaValue('https://cdn.example/photo.webp', 'photo'), true);
  assert.equal(isSafeMediaValue(inlineOf(5_000), 'photo'), true);
  assert.equal(isSafeMediaValue(inlineOf(5_000, 'image/jpeg'), 'photo'), true);
  assert.equal(isSafeMediaValue(inlineOf(5_000, 'image/png'), 'photo'), true);

  assert.equal(mediaValueProblem('', 'photo'), null, 'empty means “remove it”');
  assert.equal(mediaValueProblem('http://cdn.example/photo.jpg', 'photo'), 'scheme');
  assert.equal(mediaValueProblem('javascript:alert(1)', 'photo'), 'scheme');
  assert.equal(mediaValueProblem('https://cdn.example/' + 'a'.repeat(600), 'photo'), 'too_long');
  // A data URL of the wrong type is a stored XSS habit, not a picture.
  assert.equal(mediaValueProblem('data:text/html;base64,PHNjcmlwdD4=', 'photo'), 'bad_inline');
  assert.equal(mediaValueProblem('data:image/gif;base64,R0lGODlhAQABAAAAACw=', 'photo'), 'bad_inline');
  assert.equal(mediaValueProblem('data:image/webp;base64,not base64!!', 'photo'), 'bad_inline');
  assert.equal(mediaValueProblem(inlineOf(inlineMediaMaxChars('photo') + 1), 'photo'), 'inline_too_large');
});

test('the refusal text names the real cap, in both languages', () => {
  const ar = mediaValueProblemMessage('inline_too_large', true, 'banner');
  const en = mediaValueProblemMessage('inline_too_large', false, 'banner');
  assert.match(ar, /72/);
  assert.match(en, /72/);
  const schemeAr = mediaValueProblemMessage('scheme', true, 'photo');
  assert.match(schemeAr, /https/);
  assert.equal(isInlineMediaValue(inlineOf(300)), true);
});

test('a configured bucket is tried first, and only a missing bucket falls back', () => {
  assert.equal(chooseMediaTarget({ bucketConfigured: true }), 'bucket');
  assert.equal(chooseMediaTarget({ bucketConfigured: false }), 'inline');

  // «no bucket» / «rules never deployed» → keep the picture with the card instead.
  assert.equal(shouldFallBackToInline('unavailable'), true);
  assert.equal(shouldFallBackToInline('denied'), true);
  // «offline» / «over quota» / «bad file» → say so; do not silently shrink and store.
  assert.equal(shouldFallBackToInline('network'), false);
  assert.equal(shouldFallBackToInline('quota'), false);
  assert.equal(shouldFallBackToInline('invalid'), false);
  assert.equal(shouldFallBackToInline(null), false);
});

test('firestore.rules accepts exactly the caps this module writes', () => {
  assert.match(rulesSource, /function isMediaRef\(value, maxChars\)/);
  assert.ok(
    rulesSource.includes(`isMediaRef(data.photoURL, ${NETWORK_MEDIA_LIMITS.inlinePhotoMaxChars})`),
    'the photo cap in the rules must equal NETWORK_MEDIA_LIMITS.inlinePhotoMaxChars'
  );
  assert.ok(
    rulesSource.includes(`isMediaRef(data.bannerURL, ${NETWORK_MEDIA_LIMITS.inlineBannerMaxChars})`),
    'the banner cap in the rules must equal NETWORK_MEDIA_LIMITS.inlineBannerMaxChars'
  );
  // The old https-only check would refuse every free-plan upload.
  assert.ok(!/photoURL\.matches\('https:\/\/\.\*'\)/.test(rulesSource));
  assert.ok(!/bannerURL\.matches\('https:\/\/\.\*'\)/.test(rulesSource));
  // The inline pattern in the rules is the same three types the browser encodes.
  assert.match(rulesSource, /data:image\/\(webp\|jpeg\|png\);base64/);
  // And the bucket path stays closed to everyone but the member who owns it.
  assert.match(storageRules, /match \/community_profiles\/\{userId\}\/\{fileName\}/);
});

test('the form accepts an inline picture and refuses an oversized one', () => {
  const draft = { ...EMPTY_NETWORK_PROFILE, photoURL: inlineOf(5_000), bannerURL: inlineOf(5_000) };
  const inlineErrors = validateNetworkProfileDraft(draft).filter(error => /URL$/.test(error.field));
  assert.deepEqual(inlineErrors, [], 'a stored inline picture must not be reported as a bad link');

  const big = { ...EMPTY_NETWORK_PROFILE, bannerURL: inlineOf(inlineMediaMaxChars('banner') + 10) };
  const bigErrors = validateNetworkProfileDraft(big).filter(error => error.field === 'bannerURL');
  assert.equal(bigErrors.length, 1);
  assert.match(bigErrors[0].ar, /72/);
});
