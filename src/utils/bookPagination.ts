/**
 * Small, deterministic pagination helpers for large textbook tables of contents.
 * The reader keeps the full page data model, but the TOC only renders a bounded
 * window so books with thousands of pages do not create thousands of DOM nodes.
 */
export interface PageWindow {
  start: number;
  end: number;
  total: number;
}

export const DEFAULT_TOC_WINDOW_SIZE = 60;

export function getPageWindow(
  totalPages: number,
  currentPageIndex: number,
  windowSize = DEFAULT_TOC_WINDOW_SIZE,
): PageWindow {
  const total = Number.isFinite(totalPages) ? Math.max(0, Math.floor(totalPages)) : 0;
  if (total === 0) return { start: 0, end: 0, total };

  const requestedSize = Number.isFinite(windowSize) ? Math.floor(windowSize) : DEFAULT_TOC_WINDOW_SIZE;
  const size = Math.min(total, Math.max(1, requestedSize));
  const requestedIndex = Number.isFinite(currentPageIndex) ? Math.floor(currentPageIndex) : 0;
  const current = Math.min(total - 1, Math.max(0, requestedIndex));
  const start = Math.min(total - size, Math.max(0, current - Math.floor(size / 2)));

  return { start, end: start + size, total };
}
