/**
 * The quality scoreboard this repository can defend: retrieval, measured, against a
 * fixed golden set — plus the calibration that "looks confident" tends to hide.
 *
 * What this measures and why it is the right thing to measure here:
 *
 *  * The tutor's factual grounding comes from retrieval (the library index), not from
 *    weights. A wrong passage at the top produces a wrong answer no matter how good the
 *    model is; a right passage at the top gives a small model what it needs.
 *  * It is free, deterministic and offline: no key, no GPU, no request, so it can run in
 *    CI on every change and pin a baseline instead of being a one-off claim.
 *
 * What it deliberately does **not** measure: wording quality, helpfulness, or "how close
 * to GPT/Claude we are". Those need a human or a second model, and a script that scored
 * prose would be inventing a number. The report says so in its own text.
 *
 * Two numbers matter together:
 *  - **recall** — is an acceptable source in the top *k*?
 *  - **calibration** — when the engine says "confident", is the source actually there?
 *    A system that is confident and wrong is more dangerous than one that is unsure.
 */
import type { GoldenCase } from './goldenSet.js';

export const RETRIEVAL_EVAL_FORMAT = 'insco-retrieval-eval/1';

export type ComposeMode = 'explain' | 'compare' | 'code' | 'practice';

export interface EvalHit {
  id: string;
  rank: number;
}

export interface EvalCaseResult {
  id: string;
  language: 'ar' | 'en';
  question: string;
  /** 1-based rank of the first acceptable source; null when it is not in the result list. */
  rank: number | null;
  /** The ids returned, in order — the evidence behind `rank`. */
  top: string[];
  /** Whether the engine itself called this a confident match. */
  confident: boolean;
  /** Whether the composer produced an answer at all (it refuses when unsure). */
  answered: boolean;
  /** Whether a correct source appears anywhere in the returned list. */
  recalled: boolean;
  /** Acceptable sources for this case, so a reviewer can disagree with the gold. */
  expect: string[];
}

export interface EvalTotals {
  cases: number;
  recallAt1: number;
  recallAt3: number;
  /** Confident AND a correct source in the list. The number that should never drop. */
  confidentCorrect: number;
  /** Confident WITHOUT a correct source. The number that should never grow. */
  confidentWrong: number;
  answered: number;
  /** Mean rank of the acceptable source among cases where it was found. */
  meanRank: number | null;
}

export interface RetrievalEvalReport {
  format: typeof RETRIEVAL_EVAL_FORMAT;
  generatedAt: string;
  corpus: { documents: number; books: number; pages: number; courses: number; lessons: number };
  totals: EvalTotals;
  results: EvalCaseResult[];
  /** Rate form, for a trend line and for the scoreboard table. */
  rates: { recallAt1: number; recallAt3: number; calibration: number; answered: number };
  note: string;
}

const DEFAULT_NOTE = 'Retrieval and calibration only: wording quality, helpfulness and any comparison '
  + 'with another platform are not measured here, because a script cannot judge them honestly.';

export interface EvalInput {
  cases: GoldenCase[];
  /** Runs the real engine: returns the ranked ids, its own confidence, and whether it answered. */
  run: (question: string, language: 'ar' | 'en') => { ids: string[]; confident: boolean; answered: boolean };
  corpus: RetrievalEvalReport['corpus'];
  generatedAt?: string;
}

/** A source matches when its id is exactly the expected id or starts with an expected prefix. */
export function matchesExpectation(id: string, expect: string[]): boolean {
  return expect.some(candidate => id === candidate || id.startsWith(candidate));
}

export function evaluateRetrieval(input: EvalInput): RetrievalEvalReport {
  const results: EvalCaseResult[] = input.cases.map(testCase => {
    const run = input.run(testCase.question, testCase.language);
    const top = run.ids.slice(0, 5);
    const index = top.findIndex(id => matchesExpectation(id, testCase.expect));
    const rank = index >= 0 ? index + 1 : null;
    return {
      id: testCase.id,
      language: testCase.language,
      question: testCase.question,
      rank,
      top,
      confident: run.confident,
      answered: run.answered,
      recalled: top.some(id => matchesExpectation(id, testCase.expect)),
      expect: [...testCase.expect],
    };
  });

  const totals = summarise(results);
  return {
    format: RETRIEVAL_EVAL_FORMAT,
    generatedAt: input.generatedAt ?? new Date().toISOString(),
    corpus: input.corpus,
    totals,
    results,
    rates: {
      recallAt1: rate(totals.recallAt1, totals.cases),
      recallAt3: rate(totals.recallAt3, totals.cases),
      calibration: rate(totals.confidentCorrect, totals.confidentCorrect + totals.confidentWrong),
      answered: rate(totals.answered, totals.cases),
    },
    note: DEFAULT_NOTE,
  };
}

function rate(part: number, whole: number): number {
  return whole === 0 ? 0 : Math.round((part / whole) * 1000) / 10;
}

export function summarise(results: EvalCaseResult[]): EvalTotals {
  const found = results.filter(result => result.rank !== null);
  const meanRank = found.length === 0
    ? null
    : Math.round((found.reduce((total, result) => total + (result.rank as number), 0) / found.length) * 100) / 100;
  return {
    cases: results.length,
    recallAt1: results.filter(result => result.rank === 1).length,
    recallAt3: results.filter(result => result.rank !== null && result.rank <= 3).length,
    confidentCorrect: results.filter(result => result.confident && result.recalled).length,
    confidentWrong: results.filter(result => result.confident && !result.recalled).length,
    answered: results.filter(result => result.answered).length,
    meanRank,
  };
}

/**
 * The comparison that decides whether a change is an improvement. Never a single number:
 * a change that gains recall by answering everything confidently is a regression here.
 */
export interface EvalComparison {
  verdict: 'improved' | 'regressed' | 'mixed' | 'unchanged';
  lines: Array<{ ar: string; en: string; key: string; kind: 'gain' | 'loss' | 'flat' }>;
}

export function compareRetrieval(before: EvalTotals, after: EvalTotals): EvalComparison {
  const lines: EvalComparison['lines'] = [];
  const push = (key: string, from: number, to: number, higherIsBetter: boolean, ar: string, en: string) => {
    if (from === to) {
      lines.push({ key, kind: 'flat', ar: `${ar}: بلا تغيير (${to})`, en: `${en}: unchanged (${to})` });
      return;
    }
    const better = higherIsBetter ? to > from : to < from;
    lines.push({
      key,
      kind: better ? 'gain' : 'loss',
      ar: `${ar}: ${from} ← ${to}`,
      en: `${en}: ${from} → ${to}`,
    });
  };
  push('recallAt1', before.recallAt1, after.recallAt1, true, 'المصدر الأول صحيح', 'correct at rank 1');
  push('recallAt3', before.recallAt3, after.recallAt3, true, 'المصدر ضمن أفضل 3', 'correct within top 3');
  push('confidentWrong', before.confidentWrong, after.confidentWrong, false, 'واثق ومخطئ', 'confident but wrong');
  push('answered', before.answered, after.answered, true, 'إجابات مُركَّبة', 'answers composed');

  const gains = lines.filter(line => line.kind === 'gain').length;
  const losses = lines.filter(line => line.kind === 'loss').length;
  const verdict = gains > 0 && losses > 0 ? 'mixed' : gains > 0 ? 'improved' : losses > 0 ? 'regressed' : 'unchanged';
  return { verdict, lines };
}

/** Markdown scoreboard — the table a reader can check against `results`. */
export function toEvalMarkdown(report: RetrievalEvalReport, comparison?: EvalComparison): string {
  const { totals, rates } = report;
  const lines = [
    '# Retrieval scoreboard',
    '',
    `Generated: ${report.generatedAt}`,
    `Corpus: ${report.corpus.documents} documents · ${report.corpus.books} books / ${report.corpus.pages} pages · `
      + `${report.corpus.courses} courses / ${report.corpus.lessons} lessons`,
    '',
    '| Metric | Value |',
    '| --- | --- |',
    `| Correct source at rank 1 | **${totals.recallAt1}/${totals.cases}** (${rates.recallAt1}%) |`,
    `| Correct source within top 3 | **${totals.recallAt3}/${totals.cases}** (${rates.recallAt3}%) |`,
    `| Confident and correct | ${totals.confidentCorrect} |`,
    `| Confident but wrong | **${totals.confidentWrong}** |`,
    `| Calibration (share of confident answers that are correct) | ${rates.calibration}% |`,
    `| Answers composed | ${totals.answered}/${totals.cases} (${rates.answered}%) |`,
    `| Mean rank of the correct source | ${totals.meanRank ?? '—'} |`,
    '',
    ...(comparison ? [
      `**Change: ${comparison.verdict}**`,
      '',
      ...comparison.lines.map(line => `- ${line.en}`),
      '',
    ] : []),
    '## Where it misses',
    '',
    '| Case | Asked | Rank | Top result | Wanted |',
    '| --- | --- | --- | --- | --- |',
    ...report.results
      .filter(result => result.rank !== 1)
      .map(result => `| \`${result.id}\` | ${result.question.replace(/\|/g, '\\|')} | ${result.rank ?? 'not in top 5'} | \`${result.top[0] ?? '—'}\` | ${result.expect.join(' · ')} |`),
    '',
    '## Cases',
    '',
    '| Case | Lang | Rank | Confident | Answered |',
    '| --- | --- | --- | --- | --- |',
    ...report.results.map(result =>
      `| \`${result.id}\` | ${result.language} | ${result.rank ?? '—'} | ${result.confident ? 'yes' : 'no'} | ${result.answered ? 'yes' : 'no'} |`),
    '',
    `> ${report.note}`,
    '',
  ];
  return lines.join('\n');
}
