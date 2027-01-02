/**
 * How a member's photo gets published when the project has no billing account.
 *
 * Firebase Storage refuses to provision a bucket on the free Spark plan — the
 * console answers «Storage requires a billing account (Blaze)». That is not a bug
 * in this site and not something a rule can fix: without a bucket there is nothing
 * to upload to, and the profile card was left with a link field nobody could use.
 *
 * So the free path stores the picture *with the document*: the browser re-encodes
 * it small enough to sit inside a Firestore string, which every host we deploy to
 * already serves. A bucket, when one exists, still wins — this module only decides,
 * it never uploads.
 *
 * Everything here is pure: sizes, attempts, and the choice of target are tested
 * without a canvas or a network in `tests/mediaBudget.test.ts`.
 */
import { NETWORK_MEDIA_LIMITS, inlineMediaMaxChars, type NetworkMediaKind } from './networkIdentity';
import type { MediaErrorCode } from './mediaFailures';

/** One re-encode attempt, largest and best first. */
export interface InlineAttempt {
  width: number;
  height: number;
  /** 0–1, passed to `canvas.toBlob`. */
  quality: number;
  type: 'image/webp' | 'image/jpeg';
}

export interface InlinePlan {
  kind: NetworkMediaKind;
  maxChars: number;
  attempts: InlineAttempt[];
}

/**
 * The ladder, not a single shot: a photo of a weld and a flat generated gradient
 * compress very differently, so the same size/quality cannot serve both. The first
 * attempt that lands under the budget wins; if none does, the upload is refused with
 * the real reason instead of silently storing a broken string.
 */
export const INLINE_MEDIA_ATTEMPTS: Record<NetworkMediaKind, InlineAttempt[]> = {
  banner: [
    { width: NETWORK_MEDIA_LIMITS.bannerWidth, height: NETWORK_MEDIA_LIMITS.bannerHeight, quality: 0.7, type: 'image/webp' },
    { width: 960, height: 320, quality: 0.65, type: 'image/webp' },
    { width: 960, height: 320, quality: 0.5, type: 'image/jpeg' },
    { width: 720, height: 240, quality: 0.5, type: 'image/jpeg' },
    { width: 720, height: 240, quality: 0.45, type: 'image/webp' },
    { width: 600, height: 200, quality: 0.42, type: 'image/webp' },
    { width: 600, height: 200, quality: 0.38, type: 'image/jpeg' },
    { width: 480, height: 160, quality: 0.35, type: 'image/jpeg' },
  ],
  photo: [
    { width: NETWORK_MEDIA_LIMITS.photoWidth, height: NETWORK_MEDIA_LIMITS.photoHeight, quality: 0.75, type: 'image/webp' },
    { width: 384, height: 384, quality: 0.7, type: 'image/webp' },
    { width: 320, height: 320, quality: 0.6, type: 'image/jpeg' },
    { width: 256, height: 256, quality: 0.55, type: 'image/jpeg' },
    { width: 256, height: 256, quality: 0.42, type: 'image/jpeg' },
    { width: 192, height: 192, quality: 0.38, type: 'image/jpeg' },
  ],
};

export function inlinePlanFor(kind: NetworkMediaKind): InlinePlan {
  return { kind, maxChars: inlineMediaMaxChars(kind), attempts: INLINE_MEDIA_ATTEMPTS[kind].slice() };
}

/**
 * Characters a base64 data URL costs for `bytes` of encoded image.
 *
 * `data:image/webp;base64,` is 23 characters; the 32 here leaves room for the
 * `image/jpeg` spelling and for base64 padding, so the estimate errs high — an
 * estimate that errs low would store a value the rules then refuse.
 */
export function estimateDataUrlChars(bytes: number): number {
  if (!Number.isFinite(bytes) || bytes <= 0) return 0;
  return 32 + Math.ceil(bytes / 3) * 4;
}

/** The longest data URL that still fits the document budget for this kind. */
export function bytesThatFit(kind: NetworkMediaKind): number {
  return Math.floor(((inlineMediaMaxChars(kind) - 32) / 4) * 3);
}

export function fitsInlineBudget(dataUrl: string, kind: NetworkMediaKind): boolean {
  return dataUrl.trim().length <= inlineMediaMaxChars(kind);
}

/* ----------------------------- where it goes ------------------------------ */

export type MediaTarget = 'bucket' | 'inline';

/**
 * A configured bucket is not a working bucket: the applet config carries
 * `storageBucket` even when the project never provisioned Storage, so the first
 * attempt is still the bucket (it is a single request and it is the better store
 * when it works), and the failure codes below decide the fallback.
 */
export function chooseMediaTarget(input: { bucketConfigured: boolean }): MediaTarget {
  return input.bucketConfigured ? 'bucket' : 'inline';
}

/**
 * Which failures mean “there is no bucket to write to” rather than “this attempt
 * was unlucky”.
 *
 * `unavailable` (no bucket / not found) and `denied` (rules never deployed to a
 * bucket that does not exist) both describe a project without Storage, so they fall
 * back to the inline store. `network` and `quota` do not: retrying them inline would
 * hide a real connection problem or spend the member's document budget on a picture
 * the server never even saw. `invalid` is a bad file, not a bad target.
 */
export function shouldFallBackToInline(code: MediaErrorCode | null): boolean {
  return code === 'unavailable' || code === 'denied';
}
