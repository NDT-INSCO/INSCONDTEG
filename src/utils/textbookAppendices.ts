/**
 * Which original INSCO lessons belong to which book.
 *
 * The encyclopedia used to be a section of its own. Its material now sits inside
 * the books as appendices, and an appendix is only useful if it is the appendix
 * *of that book*: a UT volume should open the wave-mechanics and UT lessons, a
 * welding-codes volume should open the discontinuities catalogue. This module is
 * the single place that mapping lives, so a new book or a new lesson cannot drift
 * away from the reader.
 */
import { ENCYCLOPEDIA_ARTICLES, type EncyclopediaArticle } from '../data/ndeEncyclopediaData';
import type { NdtTextbook } from '../data/ndeTextbooksData';

type Discipline = NdtTextbook['discipline'];

/**
 * Explicit ids rather than tag matching: the tags are written for search, and a
 * lesson that merely mentions "ASME" is not automatically an appendix of the
 * welding-codes volume.
 */
const APPENDIX_LESSON_IDS: Record<Discipline, readonly string[]> = {
  INTRO: ['intro-ndt-fundamentals', 'mat-crystal-phases-iron-carbon'],
  UT: ['sci-wave-mechanics-acoustics', 'method-ut-comprehensive', 'method-advanced-ndt'],
  PAUT_TOFD: ['method-advanced-ndt', 'sci-wave-mechanics-acoustics'],
  RT: ['sci-radiation-physics-decay', 'method-rt-comprehensive', 'rad-safety-alara-protection'],
  MT: ['sci-electricity-magnetism', 'method-mt-comprehensive'],
  PT: ['sci-capillary-action-surface-tension', 'method-pt-comprehensive'],
  VT: ['sci-light-optics-vision', 'method-vt-comprehensive'],
  ET: ['method-et-comprehensive', 'sci-electricity-magnetism'],
  MATERIALS: ['mat-crystal-phases-iron-carbon', 'mat-casting-forging-discontinuities'],
  WELDING_CODES: ['mat-welding-discontinuities-catalog', 'mat-casting-forging-discontinuities'],
  AE_LT: ['method-advanced-ndt'],
  API_INTEGRITY: ['mat-damage-mechanisms', 'mat-welding-discontinuities-catalog'],
  COATING_QAQC: ['mat-damage-mechanisms', 'method-vt-comprehensive'],
};

/**
 * The lessons filed as appendices of one book, in curriculum order. A book that
 * has no mapping falls back to the fundamentals chapter rather than to nothing,
 * so an appendix tab never opens empty.
 */
export function appendicesForTextbook(book: Pick<NdtTextbook, 'discipline'>): EncyclopediaArticle[] {
  const ids = APPENDIX_LESSON_IDS[book.discipline];
  const wanted = new Set(ids && ids.length > 0 ? ids : ['intro-ndt-fundamentals']);
  return ENCYCLOPEDIA_ARTICLES.filter(article => wanted.has(article.id));
}

/** Ids only — handy for filtering a sidebar without rebuilding article objects. */
export function appendixLessonIds(book: Pick<NdtTextbook, 'discipline'>): string[] {
  return appendicesForTextbook(book).map(article => article.id);
}
