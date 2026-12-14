/**
 * The corpus review queue, appended to each guardian cycle.
 *
 * The guardian already reports what the *site* weighs. This adds the other thing that
 * silently rots when nobody looks: the training corpus. Its export is honest — 288 of
 * 384 samples are blocked for want of a reference — and an honest block that nobody
 * counts slowly turns into "we never got round to it".
 *
 * So each cycle records the size of that backlog as numbers a reviewer can act on:
 * how many samples are trainable, how many are blocked, how many **decisions** that
 * backlog is, and which are the oldest untested candidates.
 *
 * Two rules, same as everywhere else in this feature:
 *
 *  1. This counts. It never clears. There is no field here that can mark a sample
 *     reviewed, and the guardian report is not an input to the exporter — a report
 *     that could promote a sample would be a button by another name.
 *  2. The numbers are computed by the same code that builds the corpus
 *     (`buildCorpus` + `buildReviewSheet`), then re-checked on read, so a hand-edited
 *     `guardian/latest.json` cannot claim the backlog is smaller than it is.
 */
import type { CorpusSourceId } from './trainingCorpus.js';

export interface GuardianCorpusReview {
  /** The manifest's generatedAt for the corpus this count came from. */
  generatedAt: string;
  totalSamples: number;
  trainableSamples: number;
  blockedSamples: number;
  /** Blocked samples grouped by locator: a page and its translation are one decision. */
  decisions: number;
  bySource: Record<CorpusSourceId, { samples: number; decisions: number }>;
  /** The first few blocked locators, in the sheet's own order — where to start. */
  next: Array<{ locator: string; source: CorpusSourceId; languages: string[] }>;
}

export const CORPUS_NEXT_LIMIT = 5;

const SOURCES: CorpusSourceId[] = ['academy-lesson', 'university-record', 'textbook-page', 'nde-ed-lesson'];

/**
 * Builds the queue from an already-built corpus. Nothing is written and nothing is
 * promoted: `trainable` stays exactly what the gates said it was.
 */
export function corpusReviewQueue(input: {
  generatedAt: string;
  samples: Array<{ source: CorpusSourceId; locator: string; language: string; review: string }>;
  trainable: Array<{ source: CorpusSourceId }>;
  rows: Array<{ source: CorpusSourceId; locator: string; languages: string[] }>;
}): GuardianCorpusReview {
  const blocked = input.samples.filter(sample => sample.review !== 'reviewed');
  const bySource = Object.fromEntries(SOURCES.map(source => [source, {
    samples: blocked.filter(sample => sample.source === source).length,
    decisions: input.rows.filter(row => row.source === source).length,
  }])) as GuardianCorpusReview['bySource'];

  // The sheet is already ordered by source then locator; take its order, not a sort of
  // our own, so "next" means the same thing in the report and in the sheet.
  const next = input.rows.slice(0, CORPUS_NEXT_LIMIT).map(row => ({
    locator: row.locator,
    source: row.source,
    languages: [...row.languages],
  }));

  return {
    generatedAt: input.generatedAt,
    totalSamples: input.samples.length,
    trainableSamples: input.trainable.length,
    blockedSamples: blocked.length,
    decisions: input.rows.length,
    bySource,
    next,
  };
}

/**
 * Re-derives the arithmetic a reader would otherwise have to trust. Returns the
 * problems found; an empty array means the numbers add up.
 */
export function corpusReviewProblems(queue: GuardianCorpusReview): string[] {
  const problems: string[] = [];
  const numbers = ['totalSamples', 'trainableSamples', 'blockedSamples', 'decisions'] as const;
  for (const key of numbers) {
    const value = queue[key];
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) problems.push(`corpus.${key} is not a non-negative number`);
  }
  if (problems.length) return problems;

  if (queue.trainableSamples + queue.blockedSamples !== queue.totalSamples) {
    problems.push('corpus: trainable + blocked does not equal the total');
  }
  // A decision covers at least one sample: more decisions than blocked samples is a lie.
  if (queue.decisions > queue.blockedSamples) problems.push('corpus: more decisions than blocked samples');

  const counted = SOURCES.reduce((total, source) => total + (queue.bySource?.[source]?.samples ?? 0), 0);
  const decided = SOURCES.reduce((total, source) => total + (queue.bySource?.[source]?.decisions ?? 0), 0);
  if (counted !== queue.blockedSamples) problems.push('corpus: the per-source samples do not add up to the blocked total');
  if (decided !== queue.decisions) problems.push('corpus: the per-source decisions do not add up to the decision total');
  if (queue.next.length > CORPUS_NEXT_LIMIT) problems.push(`corpus: more than ${CORPUS_NEXT_LIMIT} \"next\" items`);
  for (const item of queue.next) {
    if (!item || typeof item.locator !== 'string' || !item.locator) problems.push('corpus: a "next" item has no locator');
    else if (!SOURCES.includes(item.source)) problems.push(`corpus: "next" item ${item.locator} names an unknown source`);
  }
  return [...new Set(problems)];
}

/** One sentence for the summary line, in both languages. */
export function corpusReviewSentence(queue: GuardianCorpusReview): { ar: string; en: string } {
  return {
    ar: `بيانات التدريب: ${queue.trainableSamples} من ${queue.totalSamples} عيّنة صالحة، و${queue.blockedSamples} محظورة = ${queue.decisions} قرارًا للمراجعة.`,
    en: `Training corpus: ${queue.trainableSamples} of ${queue.totalSamples} samples trainable; ${queue.blockedSamples} blocked = ${queue.decisions} decisions to review.`,
  };
}
