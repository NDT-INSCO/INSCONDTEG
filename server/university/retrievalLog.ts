/**
 * سجل استرجاع الجامعة — ring buffer of the last retrievals the platform's AI
 * agents performed against the Robotic University archive.
 *
 * Deliberately records NO question text and NO answer text: questions typed by
 * users can reveal private work, and this log exists for audit of *what fed the
 * agents* (issue → which records → reviewed or pending), not for surveillance.
 * It is an in-process, lossy audit aid — alongside the startup logs, not a
 * tamper-proof trail — and the /api/university/retrieval/status endpoint exposes
 * only aggregates plus the last entries.
 */

export const RETRIEVAL_LOG_CAP = 50;

export type RetrievalRole =
  | 'tutor'
  | 'user_copilot'
  | 'community_assist'
  | 'chatgpt_agent'
  | 'site_manager';

export interface RetrievalLogHit {
  /** Record id (kb-… / kb-live-…). Stable enough for an audit trail. */
  id: string;
  /** Archive code shown to engineers, e.g. INSCO-IND-UT-001. */
  code?: string;
  sourceType: 'university-seed' | 'university-live';
  reviewed: boolean;
  /** Rounded retrieval score (BM25-ish). */
  score: number;
}

export interface RetrievalLogEntry {
  id: string;
  at: string;
  role: RetrievalRole;
  hits: RetrievalLogHit[];
}

export interface RetrievalStats {
  total: number;
  byRole: Record<string, number>;
  bySourceType: Record<string, number>;
  reviewedHits: number;
  pendingReviewHits: number;
  recent: RetrievalLogEntry[];
}

let sequence = 0;

export class RetrievalLog {
  private entries: RetrievalLogEntry[] = [];

  record(role: RetrievalRole, hits: RetrievalLogHit[]): void {
    sequence += 1;
    const entry: RetrievalLogEntry = {
      id: `ret-${Date.now().toString(36)}-${sequence}`,
      at: new Date().toISOString(),
      role,
      hits: hits.map(hit => ({ ...hit, score: Math.round(hit.score * 100) / 100 })),
    };
    this.entries.push(entry);
    if (this.entries.length > RETRIEVAL_LOG_CAP) {
      this.entries.splice(0, this.entries.length - RETRIEVAL_LOG_CAP);
    }
  }

  list(): RetrievalLogEntry[] {
    return [...this.entries];
  }

  stats(): RetrievalStats {
    const byRole: Record<string, number> = {};
    const bySourceType: Record<string, number> = {};
    let reviewedHits = 0;
    let pendingReviewHits = 0;
    for (const entry of this.entries) {
      byRole[entry.role] = (byRole[entry.role] ?? 0) + 1;
      for (const hit of entry.hits) {
        bySourceType[hit.sourceType] = (bySourceType[hit.sourceType] ?? 0) + 1;
        if (hit.reviewed) reviewedHits += 1;
        else pendingReviewHits += 1;
      }
    }
    return {
      total: this.entries.length,
      byRole,
      bySourceType,
      reviewedHits,
      pendingReviewHits,
      recent: [...this.entries].slice(-10).reverse(),
    };
  }

  clear(): void {
    this.entries = [];
  }
}

/** Shared process-wide log. Tests use resetRetrievalLog() between cases. */
export const retrievalLog = new RetrievalLog();

export function resetRetrievalLog(): void {
  retrievalLog.clear();
}
