/** Explicit method names are retrieval boundaries: similarly worded NDT methods must not cross-contaminate answers. */
import { detectMethods } from './intent.js';

const METHOD_BOOK_IDS: Record<string, string[]> = {
  PAUT: ['book-paut-tofd'],
  TOFD: ['book-paut-tofd'],
  UT: ['book-ut', 'nde-ut'],
  RT: ['book-rt', 'nde-rt'],
  MT: ['book-mt', 'nde-mt'],
  PT: ['book-pt', 'nde-pt'],
  ET: ['book-et', 'nde-et'],
  VT: ['book-vt', 'nde-vt'],
};

/** Return the known academy book IDs only for one unambiguous, explicitly named method. */
export function bookIdsForExplicitMethod(question: string): string[] | undefined {
  const methods = detectMethods(question);
  return methods.length === 1 ? METHOD_BOOK_IDS[methods[0].code] : undefined;
}
