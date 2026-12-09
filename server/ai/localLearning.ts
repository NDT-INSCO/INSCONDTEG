import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export type LocalFeedbackRating = 'helpful' | 'not_helpful';
export type LocalLearningPersistence = 'filesystem' | 'memory-only';

export interface DocumentFeedback {
  helpful: number;
  notHelpful: number;
}

interface PersistedFeedback {
  version: 1;
  documents: Record<string, DocumentFeedback>;
  feedbackIds: string[];
}

export interface LocalLearningStats {
  feedbackVotes: number;
  documentsAdjusted: number;
  helpfulVotes: number;
  notHelpfulVotes: number;
  persistence: LocalLearningPersistence;
}

const MAX_DOCUMENTS = 20_000;
const MAX_FEEDBACK_IDS = 10_000;
const PRIOR_WEIGHT = 6;
const MAX_RANK_ADJUSTMENT = 0.08;

function isCount(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;
}

function normaliseCounts(value: unknown): DocumentFeedback | null {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  if (!isCount(record.helpful) || !isCount(record.notHelpful)) return null;
  return { helpful: record.helpful, notHelpful: record.notHelpful };
}

/**
 * A keyless local feedback learner.
 *
 * It stores only vote counts for public INSCO document IDs and a bounded set of
 * opaque event IDs. It never stores the learner's question, answer text, account,
 * IP address, uploaded content, or private Drive citations.
 *
 * Votes adjust retrieval order slightly; they never create technical facts, change
 * the corpus, or override a confidence gate. The corpus remains the source of truth.
 */
export class LocalLearningStore {
  private readonly documents = new Map<string, DocumentFeedback>();
  private readonly feedbackIds = new Set<string>();
  private readonly filePath: string | null;
  private persistence: LocalLearningPersistence = 'memory-only';
  private loaded = false;

  constructor(storagePath?: string | null) {
    this.filePath = storagePath === undefined
      ? path.join(process.cwd(), '.admin-data', 'ai-local-learning.json')
      : storagePath;
  }

  private ensureLoaded(): void {
    if (this.loaded) return;
    this.loaded = true;
    if (!this.filePath) return;

    try {
      if (!existsSync(this.filePath)) return;
      const parsed = JSON.parse(readFileSync(this.filePath, 'utf8')) as Partial<PersistedFeedback>;
      if (parsed.version !== 1 || !parsed.documents || typeof parsed.documents !== 'object') return;

      for (const [id, raw] of Object.entries(parsed.documents).slice(0, MAX_DOCUMENTS)) {
        if (!id || id.length > 160) continue;
        const counts = normaliseCounts(raw);
        if (counts) this.documents.set(id, counts);
      }
      if (Array.isArray(parsed.feedbackIds)) {
        for (const id of parsed.feedbackIds.slice(-MAX_FEEDBACK_IDS)) {
          if (typeof id === 'string' && id.length >= 8 && id.length <= 120) this.feedbackIds.add(id);
        }
      }
      this.persistence = 'filesystem';
    } catch {
      // Corrupt or unavailable storage must not break local answering.
      this.persistence = 'memory-only';
    }
  }

  private persist(): boolean {
    if (!this.filePath) {
      this.persistence = 'memory-only';
      return false;
    }

    const temporary = this.filePath + '.tmp';
    try {
      const directory = path.dirname(this.filePath);
      if (!existsSync(directory)) mkdirSync(directory, { recursive: true });
      const value: PersistedFeedback = {
        version: 1,
        documents: Object.fromEntries(this.documents),
        feedbackIds: [...this.feedbackIds].slice(-MAX_FEEDBACK_IDS),
      };
      writeFileSync(temporary, JSON.stringify(value), { encoding: 'utf8', mode: 0o600 });
      renameSync(temporary, this.filePath);
      this.persistence = 'filesystem';
      return true;
    } catch {
      try { unlinkSync(temporary); } catch { /* no temporary file */ }
      this.persistence = 'memory-only';
      return false;
    }
  }

  record(input: {
    rating: LocalFeedbackRating;
    citationIds: string[];
    feedbackId: string;
    allowedDocumentIds: ReadonlySet<string>;
  }): { accepted: boolean; appliedTo: number; duplicate: boolean; persistence: LocalLearningPersistence } {
    this.ensureLoaded();

    const feedbackId = input.feedbackId.trim();
    const ids = [...new Set(input.citationIds)];
    if (
      (input.rating !== 'helpful' && input.rating !== 'not_helpful') ||
      feedbackId.length < 8 || feedbackId.length > 120 ||
      ids.length === 0 || ids.length > 8 ||
      ids.some(id => typeof id !== 'string' || !input.allowedDocumentIds.has(id))
    ) {
      return { accepted: false, appliedTo: 0, duplicate: false, persistence: this.persistence };
    }

    if (this.feedbackIds.has(feedbackId)) {
      return { accepted: true, appliedTo: 0, duplicate: true, persistence: this.persistence };
    }

    for (const id of ids) {
      const current = this.documents.get(id) ?? { helpful: 0, notHelpful: 0 };
      if (input.rating === 'helpful') current.helpful += 1;
      else current.notHelpful += 1;
      this.documents.set(id, current);
    }

    this.feedbackIds.add(feedbackId);
    while (this.feedbackIds.size > MAX_FEEDBACK_IDS) {
      const oldest = this.feedbackIds.values().next().value as string | undefined;
      if (!oldest) break;
      this.feedbackIds.delete(oldest);
    }
    while (this.documents.size > MAX_DOCUMENTS) {
      const oldest = this.documents.keys().next().value as string | undefined;
      if (!oldest) break;
      this.documents.delete(oldest);
    }

    this.persist();
    return { accepted: true, appliedTo: ids.length, duplicate: false, persistence: this.persistence };
  }

  /** Apply a small bounded relevance adjustment without changing confidence. */
  rankHits<T extends { document: { id: string }; score: number }>(hits: T[]): T[] {
    this.ensureLoaded();
    return hits
      .map((hit, index) => {
        const votes = this.documents.get(hit.document.id);
        if (!votes) return { hit, index, adjustedScore: hit.score };
        const total = votes.helpful + votes.notHelpful;
        const signal = (votes.helpful - votes.notHelpful) / (total + PRIOR_WEIGHT);
        const adjustment = Math.max(-MAX_RANK_ADJUSTMENT, Math.min(MAX_RANK_ADJUSTMENT, signal * MAX_RANK_ADJUSTMENT));
        return { hit, index, adjustedScore: hit.score * (1 + adjustment) };
      })
      .sort((left, right) => right.adjustedScore - left.adjustedScore || left.index - right.index)
      .map(entry => entry.adjustedScore === entry.hit.score
        ? entry.hit
        : { ...entry.hit, score: entry.adjustedScore });
  }

  stats(): LocalLearningStats {
    this.ensureLoaded();
    let feedbackVotes = 0;
    let helpfulVotes = 0;
    let notHelpfulVotes = 0;
    for (const counts of this.documents.values()) {
      helpfulVotes += counts.helpful;
      notHelpfulVotes += counts.notHelpful;
    }
    feedbackVotes = helpfulVotes + notHelpfulVotes;
    return {
      feedbackVotes,
      documentsAdjusted: this.documents.size,
      helpfulVotes,
      notHelpfulVotes,
      persistence: this.persistence,
    };
  }
}
