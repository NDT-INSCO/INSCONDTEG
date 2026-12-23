import type { NdtTextbook } from './ndeTextbookTypes.js';
import book_ut from './ndeTextbooks/book-ut.js';
import book_pt from './ndeTextbooks/book-pt.js';
import book_mt from './ndeTextbooks/book-mt.js';
import book_rt from './ndeTextbooks/book-rt.js';
import book_et from './ndeTextbooks/book-et.js';
import book_vt from './ndeTextbooks/book-vt.js';
import book_materials from './ndeTextbooks/book-materials.js';
import book_intro from './ndeTextbooks/book-intro.js';
import book_paut_tofd from './ndeTextbooks/book-paut-tofd.js';
import book_welding_codes from './ndeTextbooks/book-welding-codes.js';
import book_ae_lt from './ndeTextbooks/book-ae-lt.js';
import book_api_integrity from './ndeTextbooks/book-api-integrity.js';
import book_coating_qaqc from './ndeTextbooks/book-coating-qaqc.js';

import { ACADEMIC_EXPANSION_PAGES } from './textbooksAcademicExpansion.js';

export type { BookPage, NdtTextbook, NdtTextbookManifestEntry } from './ndeTextbookTypes.js';

/** Compatibility export for exhaustive tests; application readers use the manifest and lazy loader. */
export const NDT_TEXTBOOKS: NdtTextbook[] = [book_ut, book_pt, book_mt, book_rt, book_et, book_vt, book_materials, book_intro, book_paut_tofd, book_welding_codes, book_ae_lt, book_api_integrity, book_coating_qaqc];

for (const book of NDT_TEXTBOOKS) {
  const extra = ACADEMIC_EXPANSION_PAGES[book.id];
  if (extra?.length) {
    const startPage = book.pages.length + 1;
    book.pages.push(
      ...extra.map((page, idx) => ({
        ...page,
        pageNumber: startPage + idx,
      }))
    );
    book.totalPages = book.pages.length;
    book.estimatedHours += extra.length;
  }
}
