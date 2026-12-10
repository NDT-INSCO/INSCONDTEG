/**
 * The one error a failed photo upload raises, in its own module.
 *
 * It lives alone so the inline (no-bucket) path can throw it without importing the
 * service that calls the inline path — a cycle that would turn a rejected upload
 * into a module-initialisation error.
 *
 * The message is bilingual because it is shown verbatim to the member: the code is
 * for the support line, the two sentences are for the person holding the phone.
 */
import { mediaFailureFromCode, type MediaErrorCode } from '../network/mediaFailures';

export class MediaUploadError extends Error {
  readonly code: MediaErrorCode;
  readonly ar: string;
  readonly en: string;

  constructor(code: MediaErrorCode, ar: string, en: string) {
    super(`${code}: ${en}`);
    this.name = 'MediaUploadError';
    this.code = code;
    this.ar = ar;
    this.en = en;
  }
}

export function mediaFailure(code: MediaErrorCode, ar: string, en: string): MediaUploadError {
  return new MediaUploadError(code, ar, en);
}

/** A failed bucket upload, described by the storage error code rather than guessed. */
export function fromStorageError(error: unknown): MediaUploadError {
  const raw = (error as { code?: unknown } | null)?.code;
  const failure = mediaFailureFromCode(typeof raw === 'string' ? raw : '');
  return new MediaUploadError(failure.code, failure.ar, failure.en);
}
