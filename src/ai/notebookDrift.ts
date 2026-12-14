/**
 * Drift between two benchmark runs — the "continuous" part that costs nothing.
 *
 * A schedule that runs the same fixed questions against the same gateway and
 * compares the answers over time is the only form of continuous learning this
 * project can honestly claim with no budget:
 *
 *  * it never touches model weights, so there is no training run to pay for;
 *  * it needs no stored user data — the questions are authored lessons;
 *  * it produces a *decision* (is this drift worth a reviewer's time?) instead of
 *    a number nobody acts on.
 *
 * The comparison is deliberately conservative: a small wobble is `stable`, and only
 * changes that a reviewer would actually want to see before shipping are flagged.
 * Both inputs are validated reports, so a hand-edited file cannot fake a trend.
 */
import {
  parseBenchmarkReport,
  type BenchmarkReport,
  type BenchmarkRow,
} from './notebookHub.js';

export type DriftVerdict = 'improved' | 'regressed' | 'stable' | 'incomparable';

export type DriftChange = 'up' | 'down' | 'flat';

export interface DriftMetric {
  key: 'confidentRate' | 'citationRate' | 'answeredRate' | 'avgLatencyMs' | 'avgChars';
  ar: string;
  en: string;
  previous: number;
  current: number;
  /** Positive means the current run is higher. */
  delta: number;
  change: DriftChange;
  /** Whether a higher value is better; latency is the one that is not. */
  higherIsBetter: boolean;
  /** Threshold that makes the change worth a reviewer's attention. */
  reviewAt: number;
  unit: 'percent' | 'ms' | 'chars';
}

export interface DriftReason { ar: string; en: string }

export interface DriftReport {
  verdict: DriftVerdict;
  /** True when a human should look before anyone quotes the newer number. */
  needsReview: boolean;
  reasons: DriftReason[];
  metrics: DriftMetric[];
  /** Cases present in both runs; the only ones a trend can be computed from. */
  overlap: number;
  previousAt: string;
  currentAt: string;
  previousGateway: string;
  currentGateway: string;
}

/** Percent with one decimal, from a 0..1 ratio. */
function rate(value: number, total: number): number {
  return total > 0 ? Math.round((value / total) * 1000) / 10 : 0;
}

function rowRate(rows: BenchmarkRow[], predicate: (row: BenchmarkRow) => boolean): number {
  return rate(rows.filter(predicate).length, rows.length);
}

function metric(
  key: DriftMetric['key'],
  ar: string,
  en: string,
  previous: number,
  current: number,
  higherIsBetter: boolean,
  reviewAt: number,
  unit: DriftMetric['unit'],
): DriftMetric {
  const delta = Math.round((current - previous) * 10) / 10;
  const flat = Math.abs(delta) < (unit === 'ms' ? 50 : unit === 'chars' ? 20 : 0.5);
  return {
    key, ar, en, previous, current, delta,
    change: flat ? 'flat' : delta > 0 ? 'up' : 'down',
    higherIsBetter, reviewAt, unit,
  };
}

function comparableRows(previous: BenchmarkReport, current: BenchmarkReport): { previous: BenchmarkRow[]; current: BenchmarkRow[]; overlap: number } {
  const previousIds = new Set(previous.results.map(row => row.id));
  const shared = current.results.filter(row => previousIds.has(row.id));
  const sharedIds = new Set(shared.map(row => row.id));
  return {
    previous: previous.results.filter(row => sharedIds.has(row.id)),
    current: shared,
    overlap: shared.length,
  };
}

/**
 * Compare two reports. `previous` may be null, in which case the result is a
 * baseline (no verdict, nothing to review).
 */
export function compareBenchmarkReports(previous: BenchmarkReport | null, current: BenchmarkReport): DriftReport {
  const base: DriftReport = {
    verdict: 'stable',
    needsReview: false,
    reasons: [],
    metrics: [],
    overlap: current.results.length,
    previousAt: previous?.generatedAt ?? '',
    currentAt: current.generatedAt,
    previousGateway: previous?.gateway ?? '',
    currentGateway: current.gateway,
  };
  if (!previous) return { ...base, verdict: 'incomparable' };

  const { previous: previousRows, current: currentRows, overlap } = comparableRows(previous, current);
  const reasons: DriftReason[] = [];
  if (overlap === 0) {
    return {
      ...base,
      verdict: 'incomparable',
      overlap: 0,
      reasons: [{
        ar: 'لا يوجد سؤال مشترك بين التقريرين؛ لا يمكن حساب اتجاه.',
        en: 'The two runs share no question, so no trend can be computed.',
      }],
    };
  }
  if (previous.gateway !== current.gateway) {
    // Different deployment, different library, different key: the numbers are not a trend.
    return {
      ...base,
      verdict: 'incomparable',
      needsReview: true,
      overlap,
      reasons: [{
        ar: `البوابة اختلفت (${previous.gateway} ← ${current.gateway})؛ قارن فقط بين تشغيلين على نفس البوابة.`,
        en: `The gateway changed (${previous.gateway} → ${current.gateway}); compare runs on the same gateway only.`,
      }],
    };
  }

  const metrics: DriftMetric[] = [
    metric('answeredRate', 'نسبة الأسئلة التي أجاب عنها', 'answered rate',
      rowRate(previousRows, row => row.ok), rowRate(currentRows, row => row.ok), true, 5, 'percent'),
    metric('confidentRate', 'نسبة الإجابات الواثقة', 'confident rate',
      rowRate(previousRows, row => row.ok && row.confident), rowRate(currentRows, row => row.ok && row.confident), true, 5, 'percent'),
    metric('citationRate', 'نسبة الإجابات مع استشهاد', 'citation coverage',
      rowRate(previousRows, row => row.ok && row.citations > 0), rowRate(currentRows, row => row.ok && row.citations > 0), true, 10, 'percent'),
    metric('avgLatencyMs', 'متوسط زمن الاستجابة', 'average latency',
      average(previousRows.filter(row => row.ok).map(row => row.latencyMs)),
      average(currentRows.filter(row => row.ok).map(row => row.latencyMs)), false, 25, 'ms'),
    metric('avgChars', 'متوسط طول الإجابة', 'average answer length',
      average(previousRows.filter(row => row.ok).map(row => row.chars)),
      average(currentRows.filter(row => row.ok).map(row => row.chars)), true, 30, 'chars'),
  ];

  const confident = metrics.find(item => item.key === 'confidentRate')!;
  const citations = metrics.find(item => item.key === 'citationRate')!;
  const answered = metrics.find(item => item.key === 'answeredRate')!;
  const latency = metrics.find(item => item.key === 'avgLatencyMs')!;

  if (confident.delta <= -confident.reviewAt) {
    reasons.push({
      ar: `ثقة الإجابة انخفضت ${Math.abs(confident.delta)} نقطة — راجع المكتبة قبل نشر الرقم الجديد.`,
      en: `Confident answers dropped ${Math.abs(confident.delta)} points — review the library before quoting the new figure.`,
    });
  }
  if (citations.delta <= -citations.reviewAt) {
    reasons.push({
      ar: `تغطية الاستشهادات انخفضت ${Math.abs(citations.delta)} نقطة.`,
      en: `Citation coverage dropped ${Math.abs(citations.delta)} points.`,
    });
  }
  if (answered.delta <= -answered.reviewAt) {
    reasons.push({
      ar: `نسبة الردود الناجحة انخفضت ${Math.abs(answered.delta)} نقطة (أخطاء أو حد معدل).`,
      en: `Answered rate dropped ${Math.abs(answered.delta)} points (errors or rate limiting).`,
    });
  }
  if (latency.previous > 0 && latency.delta > 0
    && (latency.delta / latency.previous) * 100 >= latency.reviewAt) {
    reasons.push({
      ar: `زمن الاستجابة زاد ${Math.round((latency.delta / latency.previous) * 100)}% — تحقق قبل اعتباره تحسّنًا.`,
      en: `Latency rose ${Math.round((latency.delta / latency.previous) * 100)}% — check before calling the run an improvement.`,
    });
  }

  const improved = confident.delta >= confident.reviewAt
    || (citations.delta >= citations.reviewAt && confident.delta >= 0);
  const regressed = confident.delta <= -confident.reviewAt || citations.delta <= -citations.reviewAt
    || answered.delta <= -answered.reviewAt;
  const verdict: DriftVerdict = regressed ? 'regressed' : improved ? 'improved' : 'stable';

  return {
    ...base,
    verdict,
    // A real regression needs a human; an improvement does not.
    needsReview: regressed,
    reasons,
    metrics,
    overlap,
  };
}

function average(values: number[]): number {
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0;
}

/** Convenience for the CLI and the page: strings in, a validated comparison out. */
export function compareBenchmarkJson(previousJson: string, currentJson: string):
  | { ok: true; drift: DriftReport }
  | { ok: false; errors: string[] } {
  const previous = parseBenchmarkReport(previousJson);
  const current = parseBenchmarkReport(currentJson);
  const errors = [
    ...previous.errors.map(error => `previous: ${error}`),
    ...current.errors.map(error => `current: ${error}`),
  ];
  if (errors.length || !previous.report || !current.report) return { ok: false, errors };
  return { ok: true, drift: compareBenchmarkReports(previous.report, current.report) };
}
