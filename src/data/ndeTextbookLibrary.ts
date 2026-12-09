import { NDT_TEXTBOOK_MANIFEST } from './ndeTextbookManifest';
import type { NdtTextbook } from './ndeTextbookTypes';

type TextbookModule = { default: NdtTextbook };
const loaders: Record<string, () => Promise<TextbookModule>> = {
  'book-ut': () => import('./ndeTextbooks/book-ut'),
  'book-pt': () => import('./ndeTextbooks/book-pt'),
  'book-mt': () => import('./ndeTextbooks/book-mt'),
  'book-rt': () => import('./ndeTextbooks/book-rt'),
  'book-et': () => import('./ndeTextbooks/book-et'),
  'book-vt': () => import('./ndeTextbooks/book-vt'),
  'book-materials': () => import('./ndeTextbooks/book-materials'),
  'book-intro': () => import('./ndeTextbooks/book-intro'),
  'book-paut-tofd': () => import('./ndeTextbooks/book-paut-tofd'),
  'book-welding-codes': () => import('./ndeTextbooks/book-welding-codes'),
  'book-ae-lt': () => import('./ndeTextbooks/book-ae-lt'),
  'book-api-integrity': () => import('./ndeTextbooks/book-api-integrity'),
  'book-coating-qaqc': () => import('./ndeTextbooks/book-coating-qaqc'),
};
const cache = new Map<string, Promise<NdtTextbook>>();

/** Load one volume chunk on demand; parallel and repeat requests share the cache. */
export function loadNdtTextbook(bookId: string): Promise<NdtTextbook> {
  const cached = cache.get(bookId);
  if (cached) return cached;
  const loader = loaders[bookId];
  const meta = NDT_TEXTBOOK_MANIFEST.find(book => book.id === bookId);
  if (!loader || !meta) return Promise.reject(new Error(`Unknown INSCO textbook: ${bookId}`));

  const pending = loader().then(({ default: book }) => {
    if (book.id !== bookId) throw new Error(`Textbook module mismatch for ${bookId}`);
    if (book.pages.length !== meta.totalPages) throw new Error(`Page count mismatch for ${bookId}`);
    book.pages.forEach((page, index) => {
      if (page.pageNumber !== index + 1) throw new Error(`Non-sequential page index in ${bookId} at ${index + 1}`);
    });
    return book;
  }).catch(error => {
    cache.delete(bookId);
    throw error;
  });
  cache.set(bookId, pending);
  return pending;
}

export function preloadNdtTextbook(bookId: string): Promise<void> {
  return loadNdtTextbook(bookId).then(() => undefined);
}

export function getNdtTextbookMetadata(bookId: string) {
  return NDT_TEXTBOOK_MANIFEST.find(book => book.id === bookId) ?? null;
}
