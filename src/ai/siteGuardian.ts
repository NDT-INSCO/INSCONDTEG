/**
 * The site guardian: what "improve performance every 12 hours" can honestly mean.
 *
 * A scheduled bot cannot make the site faster by itself — and this project has no
 * business shipping unattended weight changes or un-reviewed content. What a bot
 * *can* do on a schedule is the boring, valuable half:
 *
 *   1. build the site and compare `docs/` with a fresh build (a stale published
 *      folder is how the live site once went blank);
 *   2. measure the published bundle against a budget — entry JS, largest chunk,
 *      totals, file count — and against the previous cycle, so gradual bloat is
 *      caught when it is still one chunk growing 20%, not after it doubles;
 *   3. check the external reading links are still reachable;
 *   4. re-run the answer benchmark and its drift verdict (retrieval/confidence);
 *   5. count the training-corpus review backlog, so a blocked sample is a number
 *      somebody owns rather than a silent exclusion;
 *
 * Every number here is measured from files on disk. Nothing is inferred, nothing
 * is averaged away, and a missing measurement is reported as missing rather than
 * as zero — a bot that silently reports `0 KB` is worse than no bot.
 *
 * This module is pure so the thresholds are unit-testable and the report can be
 * validated before anyone acts on it (same rule as the benchmark report).
 */

import { corpusReviewProblems, type GuardianCorpusReview } from './guardianCorpus.js';

export const GUARDIAN_FORMAT = 'insco-guardian/1';

/**
 * Baseline measured on 2026-12-11 (commit f09aa39) — not guessed:
 * entry 1828 KB · largest chunk 5659 KB · total JS 12152 KB · docs 30631 KB / 234 files.
 *
 * The JS figure is already large; a budget below today's number would fail on every
 * cycle and be ignored within a week. The absolute limits therefore allow ~3% headroom
 * and the real guard is per-cycle growth, which catches bloat while it is still a
 * trend. Raising a limit is a reviewed change to this file — the bot cannot do it.
 */
export const GUARDIAN_BUDGETS = {
  /** The entry bundle is what every first visit pays for. */
  entryBundleKb: { warn: 1900, fail: 2000 },
  /** The largest single chunk — usually the academy library. */
  largestChunkKb: { warn: 5850, fail: 6100 },
  /** All JavaScript under docs/assets. */
  totalJsKb: { warn: 12600, fail: 13400 },
  /** Everything under docs/ — audio, fonts, PDFs, EDB books included. */
  totalDocsKb: { warn: 31600, fail: 33000 },
  /** A file count that only grows means nothing is ever removed. */
  docsFiles: { warn: 250, fail: 300 },
  /** Per-cycle growth that counts as a regression even under the absolute budget. */
  growthPercent: { warn: 4, fail: 10 },
  /** Cycles of history kept in the committed report. */
  history: 24,
} as const;

export type GuardianSeverity = 'ok' | 'warn' | 'breach';

export interface GuardianFile {
  /** Path relative to the repository root, e.g. `docs/assets/index-abc.js`. */
  path: string;
  bytes: number;
}

export interface BudgetMetric {
  key: keyof Omit<typeof GUARDIAN_BUDGETS, 'growthPercent' | 'history'>;
  ar: string;
  en: string;
  unit: 'kb' | 'files';
  value: number;
  /** Null on the first cycle: there is nothing to grow from. */
  previous: number | null;
  deltaPercent: number | null;
  limit: number;
  severity: GuardianSeverity;
  reason: { ar: string; en: string } | null;
}

export interface GuardianSnapshot {
  at: string;
  /** Total bytes per group — the numbers the metrics are computed from. */
  entryBundleKb: number;
  largestChunkKb: number;
  totalJsKb: number;
  totalDocsKb: number;
  docsFiles: number;
  /** Which chunk is the largest, so a reviewer knows where to look. */
  largestChunk: string;
  entryBundle: string;
}

export interface GuardianCycle {
  at: string;
  snapshot: GuardianSnapshot;
  metrics: BudgetMetric[];
  verdict: GuardianSeverity;
  /**
   * True when a *breach* requires a human before the cycle is called a success.
   *
   * A warning deliberately does not fail the run. A scheduled job that is red on
   * every cycle teaches people to ignore red, which is how the real breach gets
   * missed; warnings stay visible in the verdict, the per-metric table, the
   * committed `guardian/summary.md` and the step summary instead.
   */
  needsReview: boolean;
  /**
   * The corpus backlog as measured this cycle. Deliberately **not** part of
   * `needsReview`: a standing backlog that fails every cycle is noise, and noise is
   * how a real breach gets ignored. It is reported, with its own section.
   */
  corpus?: GuardianCorpusReview;
}

export interface GuardianReport {
  format: typeof GUARDIAN_FORMAT;
  generatedAt: string;
  /** Oldest → newest; the last entry is the current cycle. */
  cycles: GuardianCycle[];
  note: string;
}

const KB = 1024;
const ENGINEERING_NOTE = 'Measured from the files on disk. A scheduled bot may report a budget breach; '
  + 'it may not change content, weights or thresholds on its own.';

/** `index-D0vgHisa.js` and friends: Vite's entry chunk, whatever the hash. */
const ENTRY = /(^|\/)assets\/index-[A-Za-z0-9_-]+\.js$/;

export function measureSite(files: GuardianFile[]): GuardianSnapshot {
  if (files.length === 0) throw new Error('measureSite: no files — refusing to report a zero-size site');
  const docs = files.filter(file => file.path.startsWith('docs/'));
  if (docs.length === 0) throw new Error('measureSite: no files under docs/ — wrong directory?');

  const js = docs.filter(file => file.path.endsWith('.js'));
  const entry = js
    .filter(file => ENTRY.test(file.path))
    // Several `index-*.js` can exist; the entry is the one `index.html` loads.
    .sort((a, b) => b.bytes - a.bytes)[0];
  if (!entry) throw new Error('measureSite: no entry bundle (docs/assets/index-*.js) found');

  const largest = [...js].sort((a, b) => b.bytes - a.bytes)[0];
  const sum = (list: GuardianFile[]) => list.reduce((total, file) => total + file.bytes, 0);

  return {
    at: new Date().toISOString(),
    entryBundleKb: Math.round(entry.bytes / KB),
    largestChunkKb: Math.round(largest.bytes / KB),
    totalJsKb: Math.round(sum(js) / KB),
    totalDocsKb: Math.round(sum(docs) / KB),
    docsFiles: docs.length,
    largestChunk: largest.path.replace(/^docs\//, ''),
    entryBundle: entry.path.replace(/^docs\//, ''),
  };
}

function limitFor(metric: BudgetMetric['key'], severity: 'warn' | 'fail'): number {
  return GUARDIAN_BUDGETS[metric][severity];
}

function percentChange(previous: number | null, current: number): number | null {
  if (previous === null || previous <= 0) return null;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

function severityOf(value: number, previous: number | null, key: BudgetMetric['key']): { severity: GuardianSeverity; reason: BudgetMetric['reason'] } {
  const growth = percentChange(previous, value);
  if (value >= limitFor(key, 'fail')) {
    return {
      severity: 'breach',
      reason: { ar: `تجاوز الحد الأقصى ${limitFor(key, 'fail')}`, en: `Over the hard limit ${limitFor(key, 'fail')}` },
    };
  }
  if (growth !== null && growth >= GUARDIAN_BUDGETS.growthPercent.fail) {
    return {
      severity: 'breach',
      reason: {
        ar: `نما ${growth}% في دورة واحدة (حد النمو ${GUARDIAN_BUDGETS.growthPercent.fail}%)`,
        en: `Grew ${growth}% in one cycle (growth limit ${GUARDIAN_BUDGETS.growthPercent.fail}%)`,
      },
    };
  }
  if (value >= limitFor(key, 'warn')) {
    return {
      severity: 'warn',
      reason: { ar: `تجاوز حد التحذير ${limitFor(key, 'warn')}`, en: `Over the warning limit ${limitFor(key, 'warn')}` },
    };
  }
  if (growth !== null && growth >= GUARDIAN_BUDGETS.growthPercent.warn) {
    return {
      severity: 'warn',
      reason: {
        ar: `نما ${growth}% في دورة واحدة (حد التحذير ${GUARDIAN_BUDGETS.growthPercent.warn}%)`,
        en: `Grew ${growth}% in one cycle (warning limit ${GUARDIAN_BUDGETS.growthPercent.warn}%)`,
      },
    };
  }
  return { severity: 'ok', reason: null };
}

const METRIC_COPY: Array<{ key: BudgetMetric['key']; ar: string; en: string; unit: BudgetMetric['unit'] }> = [
  { key: 'entryBundleKb', ar: 'حزمة الدخول', en: 'entry bundle', unit: 'kb' },
  { key: 'largestChunkKb', ar: 'أكبر حزمة', en: 'largest chunk', unit: 'kb' },
  { key: 'totalJsKb', ar: 'إجمالي JavaScript', en: 'total JavaScript', unit: 'kb' },
  { key: 'totalDocsKb', ar: 'إجمالي الموقع المنشور', en: 'total published site', unit: 'kb' },
  { key: 'docsFiles', ar: 'عدد ملفات الموقع', en: 'published file count', unit: 'files' },
];

/** Compares a fresh measurement with the previous snapshot (null on the first run). */
export function evaluateSnapshot(current: GuardianSnapshot, previous: GuardianSnapshot | null): BudgetMetric[] {
  return METRIC_COPY.map(({ key, ar, en, unit }) => {
    const value = current[key];
    const before = previous ? previous[key] : null;
    const { severity, reason } = severityOf(value, before, key);
    return {
      key, ar, en, unit, value,
      previous: before,
      deltaPercent: percentChange(before, value),
      limit: limitFor(key, 'warn'),
      severity,
      reason,
    };
  });
}

export function buildCycle(
  current: GuardianSnapshot,
  previous: GuardianSnapshot | null,
  corpus?: GuardianCorpusReview,
): GuardianCycle {
  const metrics = evaluateSnapshot(current, previous);
  const verdict: GuardianSeverity = metrics.some(metric => metric.severity === 'breach')
    ? 'breach'
    : metrics.some(metric => metric.severity === 'warn') ? 'warn' : 'ok';
  return {
    at: current.at,
    snapshot: current,
    metrics,
    verdict,
    // Breach only: a warn is reported, never a red run (see `needsReview` above).
    needsReview: verdict === 'breach',
    ...(corpus ? { corpus } : {}),
  };
}

export function appendCycle(report: GuardianReport | null, cycle: GuardianCycle, generatedAt: string): GuardianReport {
  const cycles = [...(report?.cycles ?? []), cycle].slice(-GUARDIAN_BUDGETS.history);
  return { format: GUARDIAN_FORMAT, generatedAt, cycles, note: ENGINEERING_NOTE };
}

/**
 * The corpus backlog as a summary line. Reported every cycle, never a failure: the
 * number to watch is that it goes down, not that it exists.
 */
export function corpusBacklog(report: GuardianReport): GuardianCorpusReview | null {
  const cycle = report.cycles[report.cycles.length - 1];
  return cycle?.corpus ?? null;
}

/** A `Warn`/`breach` sentence for the summary, in the reader's language. */
export function guardianFindings(report: GuardianReport): Array<{ ar: string; en: string }> {
  const cycle = report.cycles[report.cycles.length - 1];
  if (!cycle) return [];
  return cycle.metrics
    .filter(metric => metric.severity !== 'ok' && metric.reason)
    .map(metric => ({
      ar: `${metric.ar}: ${metric.value}${metric.unit === 'kb' ? ' ك.ب' : ' ملفًا'} — ${metric.reason!.ar}`,
      en: `${metric.en}: ${metric.value}${metric.unit === 'kb' ? ' KB' : ' files'} — ${metric.reason!.en}`,
    }));
}

/**
 * Validates a committed guardian report before a human reads it. Same rule as the
 * benchmark: a hand-edited file must not be able to show "healthy".
 */
export function parseGuardianReport(raw: string): { ok: boolean; report?: GuardianReport; errors: string[] } {
  const errors: string[] = [];
  if (raw.length > 512 * 1024) return { ok: false, errors: ['report is larger than 512 KB'] };
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false, errors: ['not valid JSON'] };
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) return { ok: false, errors: ['report must be a JSON object'] };
  const record = value as Record<string, unknown>;
  if (record.format !== GUARDIAN_FORMAT) errors.push(`unsupported format (expected ${GUARDIAN_FORMAT})`);
  if (typeof record.generatedAt !== 'string' || Number.isNaN(Date.parse(record.generatedAt))) errors.push('generatedAt is not an ISO timestamp');
  const cycles: GuardianCycle[] = [];
  if (!Array.isArray(record.cycles)) {
    errors.push('cycles is not an array');
  } else {
    if (record.cycles.length > GUARDIAN_BUDGETS.history) errors.push(`more than ${GUARDIAN_BUDGETS.history} cycles kept`);
    for (const entry of record.cycles) {
      if (!entry || typeof entry !== 'object') { errors.push('a cycle is not an object'); continue; }
      const cycle = entry as Record<string, unknown>;
      const snapshot = cycle.snapshot as Record<string, unknown> | undefined;
      if (typeof cycle.at !== 'string' || Number.isNaN(Date.parse(cycle.at))) errors.push('a cycle has no valid timestamp');
      if (!snapshot || typeof snapshot !== 'object') { errors.push('a cycle has no snapshot'); continue; }
      const numeric = ['entryBundleKb', 'largestChunkKb', 'totalJsKb', 'totalDocsKb', 'docsFiles'] as const;
      for (const key of numeric) {
        const value = snapshot[key];
        if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) errors.push(`snapshot.${key} is not a non-negative number`);
      }
      if (typeof snapshot.entryBundle !== 'string' || !/^assets\/index-/.test(snapshot.entryBundle)) {
        errors.push('snapshot.entryBundle does not name an assets/index-*.js chunk');
      }
      const metrics = Array.isArray(cycle.metrics) ? cycle.metrics : [];
      if (metrics.length !== METRIC_COPY.length) errors.push('a cycle does not carry every budget metric');
      // The stored verdict must agree with its own metrics.
      const stored = cycle.verdict;
      const computed = metrics.some((metric: { severity?: string }) => metric.severity === 'breach')
        ? 'breach'
        : metrics.some((metric: { severity?: string }) => metric.severity === 'warn') ? 'warn' : 'ok';
      if (stored !== computed) errors.push(`a cycle says "${String(stored)}" but its metrics say "${computed}"`);
      let corpus: GuardianCorpusReview | undefined;
      if (cycle.corpus !== undefined) {
        // A hand-edited queue must not be able to claim a smaller backlog: the
        // arithmetic is re-derived here, exactly as the sheet derives it.
        const candidate = cycle.corpus as GuardianCorpusReview;
        if (!candidate || typeof candidate !== 'object') errors.push('a cycle carries a corpus queue that is not an object');
        else {
          const problems = corpusReviewProblems(candidate);
          for (const problem of problems) errors.push(problem);
          if (problems.length === 0) corpus = candidate;
        }
      }
      cycles.push({
        at: cycle.at as string,
        snapshot: snapshot as unknown as GuardianSnapshot,
        metrics: metrics as BudgetMetric[],
        verdict: stored as GuardianSeverity,
        needsReview: cycle.needsReview === true,
        ...(corpus ? { corpus } : {}),
      });
    }
  }
  if (errors.length) return { ok: false, errors: [...new Set(errors)] };
  return {
    ok: true,
    errors: [],
    report: {
      format: GUARDIAN_FORMAT,
      generatedAt: record.generatedAt as string,
      cycles,
      note: typeof record.note === 'string' ? record.note.slice(0, 500) : ENGINEERING_NOTE,
    },
  };
}

/** The previous snapshot a new measurement is compared against. */
export function previousSnapshot(report: GuardianReport | null): GuardianSnapshot | null {
  return report?.cycles.length ? report.cycles[report.cycles.length - 1].snapshot : null;
}
