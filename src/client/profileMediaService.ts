/**
 * Publishing a member's photo and banner.
 *
 * Two targets, one contract. The caller hands over a `File` and gets back a string
 * that an `<img src>` renders — where that string comes from is not the page's
 * business:
 *
 * - **bucket** — Firebase Storage at `community_profiles/{uid}/{kind}-{ts}.{ext}`,
 *   mirrored by `storage.rules`. Tried first, because a 200 KB object deserves to be
 *   an object and not a field.
 * - **inline** — the picture re-encoded in the browser and stored *with the card*
 *   (see `mediaBudget.ts` for why). This is the only path that exists on the free
 *   Firebase plan, where Storage cannot be provisioned at all.
 *
 * The fallback is driven by the failure code, not by a guess: «no bucket» and «rules
 * never deployed» fall back; «offline» and «quota» are reported as what they are. A
 * member who uploads on a train must not silently get a lower-quality picture that
 * looks like a successful upload.
 */
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import type { User } from 'firebase/auth';
import { app, firebaseConfig, isFirebaseConfigured } from '../firebase/config';
import {
  extensionForMime,
  inlineMediaMaxChars,
  mediaPath,
  normaliseImageMime,
  validateMediaFile,
  type NetworkMediaKind,
} from '../network/networkIdentity';
import { chooseMediaTarget, shouldFallBackToInline, type MediaTarget } from '../network/mediaBudget';
import { MediaUploadError, fromStorageError } from './mediaUploadError';

export type { MediaErrorCode, MediaFailure } from '../network/mediaFailures';
export { mediaFailureFromCode } from '../network/mediaFailures';
export { MediaUploadError } from './mediaUploadError';

/** True only when a bucket is configured; the rule may still refuse the write. */
export function isMediaUploadAvailable(): boolean {
  return Boolean(isFirebaseConfigured && app && firebaseConfig?.storageBucket);
}

export interface MediaAvailability {
  configured: boolean;
  projectId: string;
  bucket: string;
  /** What an upload will attempt first, given what this build is pointed at. */
  mode: MediaTarget;
  /** The character budget if it ends up inline, so the interface can say it plainly. */
  inlineMaxChars: Record<NetworkMediaKind, number>;
}

/**
 * What the build is actually pointed at.
 *
 * When an upload fails, the first question is whether the bucket the page writes
 * to is the bucket whose rules were deployed. Both values are already public — they
 * ship inside the bundle — so showing them turns a support round-trip into a
 * screenshot. `mode` answers the question the member actually has: *will my picture
 * be saved at all?*
 */
export function describeMediaAvailability(): MediaAvailability {
  return {
    configured: isMediaUploadAvailable(),
    projectId: String(firebaseConfig?.projectId ?? ''),
    bucket: String(firebaseConfig?.storageBucket ?? ''),
    mode: chooseMediaTarget({ bucketConfigured: isMediaUploadAvailable() }),
    inlineMaxChars: { photo: inlineMediaMaxChars('photo'), banner: inlineMediaMaxChars('banner') },
  };
}

async function storeInline(_user: User, kind: NetworkMediaKind, file: File): Promise<string> {
  const { compressToInlineDataUrl } = await import('./profileMediaInline');
  const compressed = await compressToInlineDataUrl(file, kind);
  return compressed.dataUrl;
}

export async function uploadProfileImage(
  user: User,
  kind: NetworkMediaKind,
  file: File,
  options?: { preferInline?: boolean }
): Promise<string> {
  const rejection = validateMediaFile(file, kind);
  if (rejection) throw new MediaUploadError('invalid', rejection.ar, rejection.en);

  if (options?.preferInline) return storeInline(user, kind, file);

  const target = chooseMediaTarget({ bucketConfigured: isMediaUploadAvailable() });
  if (target === 'inline') return storeInline(user, kind, file);

  const contentType = normaliseImageMime(file);
  const storage = getStorage(app!);
  const path = mediaPath(user.uid, kind, extensionForMime(contentType));
  const objectRef = ref(storage, path);

  try {
    // Cancel this upload rather than changing the shared Storage retry policy for
    // every other feature. A failed/slow network must not keep the form busy forever.
    const task = uploadBytesResumable(objectRef, file, { contentType, cacheControl: 'public, max-age=86400' });
    const timer = setTimeout(() => task.cancel(), 20000);
    try {
      await task;
    } finally {
      clearTimeout(timer);
    }
    // URL resolution is read-only; it cannot be cancelled but must not block the UI indefinitely.
    let urlTimer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        getDownloadURL(objectRef),
        new Promise<never>((_, reject) => { urlTimer = setTimeout(() => reject({ code: 'storage/retry-limit-exceeded' }), 20000); }),
      ]);
    } finally {
      if (urlTimer) clearTimeout(urlTimer);
    }
  } catch (error) {
    const failure = fromStorageError(error);
    // A project without Storage answers every upload with `unavailable` or `denied`;
    // that is not the member's problem to fix, so the picture is stored with the card
    // instead of being refused with a message about billing.
    if (shouldFallBackToInline(failure.code)) return storeInline(user, kind, file);
    throw failure;
  }
}
