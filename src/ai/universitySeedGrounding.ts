/**
 * بذور الجامعة في المتصفح — pure, browser-safe retrieval over the bundled,
 * reviewed university seed (`src/data/universitySeed.ts`). No file system, no
 * Firestore, no question logging: the static Pages build and the deterministic
 * local brain use exactly this and nothing else. The live archive (and its
 * audit ring) stay server-side in `server/university/agentsKnowledge.ts`.
 *
 * Every hit here is reviewed seed material by construction.
 */
import {
  buildIndex,
  searchLibrary,
  type LibraryIndex,
  type SearchHit,
} from './search.js';
import type { CorpusDocument } from './corpus.js';
import {
  SEED_KNOWLEDGE,
  type KnowledgeRecord,
} from '../data/universitySeed.js';

export type UniversitySeedSourceType = 'university-seed' | 'university-live';

/** One archive record rendered as a searchable corpus document (bilingual). */
export function recordToDocument(
  record: KnowledgeRecord,
  sourceType: UniversitySeedSourceType,
): CorpusDocument {
  const combined = [
    record.titleEn,
    record.summaryEn,
    ...record.keyPointsEn,
    record.formula ?? '',
    record.titleAr,
    record.summaryAr,
    ...record.keyPointsAr,
  ]
    .filter(Boolean)
    .join('\n');
  const primarySource = record.sources[0];
  return {
    id: record.id,
    kind: 'textbook',
    bookId: record.code,
    ...(primarySource?.url ? { sourceUrl: primarySource.url } : {}),
    title: { ar: record.titleAr, en: record.titleEn },
    section: { ar: record.code, en: record.code },
    discipline: 'NDT',
    // Identical bilingual text, like the Drive documents: the corpus normaliser
    // is bilingual and the extracted source must survive search untouched.
    text: { ar: combined, en: combined },
  };
}

let seedDocuments: CorpusDocument[] | null = null;
let seedIndex: LibraryIndex | null = null;

export function seedDocumentList(): CorpusDocument[] {
  if (!seedDocuments) {
    seedDocuments = SEED_KNOWLEDGE.map(record => recordToDocument(record, 'university-seed'));
  }
  return seedDocuments;
}

function getSeedIndex(): LibraryIndex {
  if (!seedIndex) {
    seedIndex = buildIndex(seedDocumentList());
  }
  return seedIndex;
}

/** Tests only — drop the caches. */
export function resetUniversitySeedGrounding(): void {
  seedDocuments = null;
  seedIndex = null;
}

export function universitySeedHits(
  query: string,
  options: { limit?: number; minScore?: number } = {},
): SearchHit[] {
  const trimmed = query.trim();
  if (!trimmed) return [];
  const limit = Math.max(1, Math.min(options.limit ?? 3, 4));
  const result = searchLibrary(trimmed, { index: getSeedIndex(), limit, minScore: options.minScore ?? 4.2 });
  // Same confidence gate as the tutor's private knowledge: weak tails stay out.
  return result.confident ? result.hits : [];
}
