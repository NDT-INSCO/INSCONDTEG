import type { NdtTextbook } from './ndeTextbookTypes';
import book_ut from './ndeTextbooks/book-ut';
import book_pt from './ndeTextbooks/book-pt';
import book_mt from './ndeTextbooks/book-mt';
import book_rt from './ndeTextbooks/book-rt';
import book_et from './ndeTextbooks/book-et';
import book_vt from './ndeTextbooks/book-vt';
import book_materials from './ndeTextbooks/book-materials';
import book_intro from './ndeTextbooks/book-intro';
import book_paut_tofd from './ndeTextbooks/book-paut-tofd';
import book_welding_codes from './ndeTextbooks/book-welding-codes';
import book_ae_lt from './ndeTextbooks/book-ae-lt';
import book_api_integrity from './ndeTextbooks/book-api-integrity';
import book_coating_qaqc from './ndeTextbooks/book-coating-qaqc';

export type { BookPage, NdtTextbook, NdtTextbookManifestEntry } from './ndeTextbookTypes';

/** Compatibility export for exhaustive tests; application readers use the manifest and lazy loader. */
export const NDT_TEXTBOOKS: NdtTextbook[] = [book_ut, book_pt, book_mt, book_rt, book_et, book_vt, book_materials, book_intro, book_paut_tofd, book_welding_codes, book_ae_lt, book_api_integrity, book_coating_qaqc];
