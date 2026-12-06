/**
 * قناة تغذية الوكلاء — the shared retrieval bus between the Robotic University
 * archive and every platform AI agent. One call per request, one contract:
 *
 *   • reviewed seed records   → labelled `university-seed`,  citable as INSCO-reviewed material
 *   • live collected records  → labelled `university-live`,  ALWAYS `pending-review`
 *     unless a specialist promoted them; injected with an unverified-material warning
 *   • private Drive           → NOT served here. Licensed passages stay behind
 *     `searchPrivateKnowledge` and its claim gate, and are never forwarded to hosted models.
 *
 * Every call is recorded in a small in-process audit ring (see retrievalLog.ts):
 * which agent, how many records, reviewed or pending — never the question text.
 */
import {
  buildIndex,
  searchLibrary,
  type LibraryIndex,
  type SearchHit,
} from '../../src/ai/search.js';
import type { CorpusDocument } from '../../src/ai/corpus.js';
import { TUTOR_LIMITS } from '../../src/ai/contract.js';
import {
  recordToDocument,
  seedDocumentList,
  resetUniversitySeedGrounding,
} from '../../src/ai/universitySeedGrounding.js';
import {
  SEED_KNOWLEDGE,
  type KnowledgeRecord,
} from '../../src/data/universitySeed.js';
import { loadRuntimeArchive, asRuntimeId } from './store.js';
import { retrievalLog, type RetrievalRole } from './retrievalLog.js';

export { recordToDocument };

export type UniversitySourceType = 'university-seed' | 'university-live';

export interface UniversityKnowledgeHit extends SearchHit {
  sourceType: UniversitySourceType;
  reviewed: boolean;
}

export interface UniversityRetrievalOptions {
  role?: RetrievalRole;
  limit?: number;
  /** Defaults to the tutor's minScore — weak matches are worse than no match. */
  minScore?: number;
}

const RUNTIME_CACHE_TTL_MS = 30_000;
const MAX_MATCHES = 4;

const recordMeta = new Map<string, { sourceType: UniversitySourceType; reviewed: boolean; code: string }>();

/* ------------------------------ index + cache ----------------------------- */

let combinedCache: { at: number; index: LibraryIndex } | null = null;

function seedIndexWithMeta(): CorpusDocument[] {
  const documents = seedDocumentList();
  for (const record of SEED_KNOWLEDGE) {
    recordMeta.set(record.id, {
      sourceType: 'university-seed',
      reviewed: record.status === 'reviewed',
      code: record.code,
    });
  }
  return documents;
}

async function combinedIndex(): Promise<LibraryIndex> {
  if (combinedCache && Date.now() - combinedCache.at < RUNTIME_CACHE_TTL_MS) {
    return combinedCache.index;
  }
  const seed = seedIndexWithMeta();
  let live: CorpusDocument[] = [];
  try {
    const runtime = await loadRuntimeArchive();
    live = runtime.map(raw => {
      const record = asRuntimeId(raw);
      recordMeta.set(record.id, {
        sourceType: 'university-live',
        reviewed: record.status === 'reviewed',
        code: record.code,
      });
      return recordToDocument(record, 'university-live');
    });
  } catch (error) {
    // The archive being unavailable must never break an agent answer — seeds suffice.
    console.error('[university] runtime archive unreadable for retrieval; using seed only:', error);
  }
  const index = buildIndex([...seed, ...live]);
  combinedCache = { at: Date.now(), index };
  return index;
}

/** Reports whether the bundled and runtime archive can currently serve indexed records. */
export async function isUniversityArchiveAvailable(): Promise<boolean> {
  try {
    return (await combinedIndex()).documents.length > 0;
  } catch {
    return false;
  }
}

/** Tests only — drop both caches so a fresh store can be exercised. */
export function resetUniversityRetrieverCache(): void {
  resetUniversitySeedGrounding();
  combinedCache = null;
  recordMeta.clear();
}

/* ------------------------------- retrieval -------------------------------- */

export async function universityKnowledgeHits(
  question: string,
  options: UniversityRetrievalOptions = {},
): Promise<UniversityKnowledgeHit[]> {
  const query = question.trim();
  if (!query) return [];
  const limit = Math.max(1, Math.min(options.limit ?? 3, MAX_MATCHES));
  const minScore = options.minScore ?? TUTOR_LIMITS.minScore;
  const index = await combinedIndex();
  const result = searchLibrary(query, { index, limit, minScore });
  // The same confidence gate the rest of the platform uses: weak tail hits stay out.
  const gated = result.confident ? result.hits : [];
  const hits: UniversityKnowledgeHit[] = gated.map(hit => {
    const meta = recordMeta.get(hit.document.id) ?? {
      sourceType: 'university-seed' as const,
      reviewed: false,
      code: hit.document.bookId,
    };
    recordMeta.set(hit.document.id, meta);
    return { ...hit, sourceType: meta.sourceType, reviewed: meta.reviewed };
  });
  if (options.role) {
    retrievalLog.record(
      options.role,
      hits.map(hit => ({
        id: hit.document.id,
        code: hit.document.bookId,
        sourceType: hit.sourceType,
        reviewed: hit.reviewed,
        score: hit.score,
      })),
    );
  }
  return hits;
}

/* ------------------------------ prompt block ------------------------------ */

export function formatUniversityHits(
  hits: UniversityKnowledgeHit[],
  language: 'ar' | 'en',
): string {
  if (hits.length === 0) return '';
  const blocks: string[] = [];
  for (const hit of hits) {
    const document = hit.document;
    const title = document.title[language] || document.title.ar;
    const body = (document.text[language] || document.text.ar || '').replace(/\s+/g, ' ').trim();
    const slice = body.slice(0, 500);
    if (slice.length < 30) continue;
    const tag = hit.sourceType === 'university-seed'
      ? (language === 'ar' ? 'بذور مُراجَعة' : 'reviewed seed')
      : hit.reviewed
        ? (language === 'ar' ? 'سجل حي مُعتمَد' : 'live, promoted')
        : (language === 'ar' ? 'سجل حي — قيد المراجعة، غير معتمد' : 'live record — PENDING REVIEW, not approved');
    blocks.push(`[${document.bookId}] ${title} — ${tag}\n${slice}`);
  }
  if (blocks.length === 0) return '';
  const header = language === 'ar'
    ? 'مقتطفات من أرشيف الجامعة الروبوتية لدى INSCO. السجلات المعلّمة «بذور مُراجَعة» مادة معتمدة إعداد إنسكو؛ والسجلات المعلّمة «قيد المراجعة» مؤشر غير معتمد ولا يجوز الاستشهاد بها كمرجع نهائي:'
    : 'Passages from the INSCO Robotic University archive. "Reviewed seed" items are INSCO-authored reference material; "PENDING REVIEW" items are unverified leads — never present them as an approved reference:';
  return `${header}\n${blocks.join('\n---\n')}`;
}
