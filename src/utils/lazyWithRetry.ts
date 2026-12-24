import React from 'react';

const DYNAMIC_IMPORT_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|Loading chunk|ChunkLoadError|Outdated Optimize Dep|error loading dynamically imported module/i;

export function isDynamicImportError(error: unknown): boolean {
  const message =
    error instanceof Error ? error.message : typeof error === 'string' ? error : String(error ?? '');
  return DYNAMIC_IMPORT_ERROR_RE.test(message);
}

interface LazyWithRetryOptions {
  retries?: number;
  retryDelayMs?: number;
}

/**
 * Wraps React.lazy with automatic retry backoff for transient dynamic import
 * failures (e.g. dev-server restarts, stale module caches, or brief drops).
 */
export function lazyWithRetry<T extends React.ComponentType<any>>(
  importer: () => Promise<{ default: T }>,
  options: LazyWithRetryOptions = {}
): React.LazyExoticComponent<T> {
  const retries = options.retries ?? 2;
  const retryDelayMs = options.retryDelayMs ?? 350;

  return React.lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        return await importer();
      } catch (error) {
        lastError = error;
        if (!isDynamicImportError(error) || attempt === retries) {
          throw error;
        }
        await new Promise<void>(resolve => {
          setTimeout(resolve, retryDelayMs * (attempt + 1));
        });
      }
    }
    throw lastError;
  });
}
