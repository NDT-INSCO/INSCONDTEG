/**
 * The retrieval scoreboard — and the rules that keep it honest.
 *
 * A quality number is only worth publishing if it is hard to fake. These tests pin:
 *
 *  1. the golden set is real and survives the corpus (every expected id exists, bar the
 *     deliberate prefixes) — a question pointing at a deleted page would score 0 forever
 *     and nobody would notice;
 *  2. the eval is deterministic and its totals agree with its own rows;
 *  3. "confident but wrong" is counted separately from recall: a change that buys recall
 *     by becoming confident about everything must show up as a loss, not a win;
 *  4. the baseline committed in `eval/` can only be replaced by a run that does not
 *     regress — the same rule as the guardian's budgets;
 *  5. the review-page damping is measurable and reversible, and it never fires when the
 *     reader is actually asking for an exam.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { getCorpus } from '../src/ai/corpus.js';
import { searchLibrary, asksForRevision } from '../src/ai/search.js';
import { composeTutorAnswer } from '../src/ai/brain/compose.js';
import { GOLDEN_CASES } from '../src/ai/goldenSet.js';
import {
  compareRetrieval,
  evaluateRetrieval,
  matchesExpectation,
  RETRIEVAL_EVAL_FORMAT,
  summarise,
  toEvalMarkdown,
  type EvalCaseResult,
  type RetrievalEvalReport,
} from '../src/ai/retrievalEval.js';

const realRun = (question: string, language: 'ar' | 'en') => {
  const result = searchLibrary(question, { limit: 5 });
  const composed = composeTutorAnswer({ question, hits: result.hits, language, mode: 'explain' });
  return { ids: result.hits.map(hit => hit.document.id), confident: result.confident, answered: Boolean(composed) };
};

const runEval = () => evaluateRetrieval({
  cases: GOLDEN_CASES,
  corpus: { documents: 1, books: 1, pages: 1, courses: 1, lessons: 1 },
  generatedAt: '2026-01-01T00:00:00.000Z',
  run: realRun,
});

test('the golden set is well formed and points at real documents', () => {
  assert.ok(GOLDEN_CASES.length >= 25, 'a scoreboard on ten questions is an anecdote');
  const ids = new Set(getCorpus().map(document => document.id));
  const seen = new Set<string>();
  for (const testCase of GOLDEN_CASES) {
    assert.ok(!seen.has(testCase.id), `duplicate case id ${testCase.id}`);
    seen.add(testCase.id);
    assert.ok(['ar', 'en'].includes(testCase.language));
    assert.ok(testCase.question.trim().length > 8, `${testCase.id} has no real question`);
    assert.ok(testCase.expect.length > 0, `${testCase.id} accepts no source`);
    // Every expectation must be a real document, or a deliberate prefix ending in '#'
    // (used where several lessons are equally correct).
    for (const expected of testCase.expect) {
      const isPrefix = expected.endsWith('#');
      if (isPrefix) continue;
      assert.ok(ids.has(expected), `${testCase.id} expects "${expected}", which is not in the corpus`);
    }
  }
  // Both languages are exercised; a bilingual product measured in one language is half-measured.
  assert.ok(GOLDEN_CASES.some(testCase => testCase.language === 'ar'));
  assert.ok(GOLDEN_CASES.some(testCase => testCase.language === 'en'));
});

test('the eval is deterministic and its totals agree with its rows', () => {
  const first = runEval();
  const second = runEval();
  assert.equal(first.format, RETRIEVAL_EVAL_FORMAT);
  assert.deepEqual(first.totals, second.totals);
  assert.deepEqual(first.results.map(result => [result.id, result.rank]), second.results.map(result => [result.id, result.rank]));

  assert.deepEqual(first.totals, summarise(first.results));
  assert.equal(first.totals.recallAt1 + (first.totals.cases - first.totals.recallAt1), first.totals.cases);
  assert.ok(first.totals.recallAt3 >= first.totals.recallAt1, 'top-3 can never be worse than rank 1');
  assert.equal(first.totals.confidentCorrect + first.totals.confidentWrong,
    first.results.filter(result => result.confident).length);
  // Every row's rank matches the ids it actually returned.
  for (const result of first.results) {
    const index = result.top.findIndex(id => matchesExpectation(id, result.expect));
    assert.equal(result.rank, index >= 0 ? index + 1 : null, `${result.id} rank does not match its hits`);
  }
});

test('the scoreboard is above the floor we committed today, and says what it does not measure', () => {
  const report = runEval();
  // Floors, not targets: they pin today's measured behaviour so a regression fails.
  assert.ok(report.totals.recallAt1 >= 26, `rank-1 recall dropped to ${report.totals.recallAt1}`);
  assert.ok(report.totals.recallAt3 >= 28, `top-3 recall dropped to ${report.totals.recallAt3}`);
  assert.ok(report.totals.confidentWrong <= 1, 'confident-and-wrong grew');
  assert.ok(report.rates.calibration >= 95);
  assert.match(report.note, /not measured here/i);

  const markdown = toEvalMarkdown(report);
  assert.match(markdown, /Correct source at rank 1/);
  assert.match(markdown, /Confident but wrong/);
  assert.match(markdown, /not measured here/);
});

test('confident-but-wrong is a loss even when recall goes up', () => {
  const before = summarise([
    row({ id: 'a', rank: 1, confident: true }),
    row({ id: 'b', rank: null, confident: false }),
    row({ id: 'c', rank: null, confident: false }),
  ]);
  const after = summarise([
    row({ id: 'a', rank: 1, confident: true }),
    row({ id: 'b', rank: 2, confident: false }), // a real gain: now inside the top 3
    row({ id: 'c', rank: null, confident: true }), // and a new confident-wrong answer
  ]);
  const comparison = compareRetrieval(before, after);
  assert.equal(comparison.verdict, 'mixed', 'a confident wrong answer must not read as an improvement');
  assert.equal(comparison.lines.find(line => line.key === 'confidentWrong')?.kind, 'loss');

  // A case that only becomes confident about a wrong answer is a plain regression.
  const worse = summarise([
    row({ id: 'a', rank: 1, confident: true }),
    row({ id: 'b', rank: null, confident: true }),
    row({ id: 'c', rank: null, confident: false }),
  ]);
  assert.equal(compareRetrieval(before, worse).verdict, 'regressed');

  // Nothing changed: unchanged, not improved.
  assert.equal(compareRetrieval(before, before).verdict, 'unchanged');
  // Strictly better on both: improved.
  const better = summarise([row({ id: 'a', rank: 1, confident: true }), row({ id: 'b', rank: 2, confident: true })]);
  assert.equal(compareRetrieval(before, better).verdict, 'improved');
});

test('the committed baseline is valid, and a regression against it fails the run', async () => {
  const raw = await readFile(new URL('../eval/retrieval-latest.json', import.meta.url), 'utf8');
  const baseline = JSON.parse(raw) as RetrievalEvalReport;
  assert.equal(baseline.format, RETRIEVAL_EVAL_FORMAT);
  assert.ok(baseline.results.length >= 25);
  const stored = summarise(baseline.results as EvalCaseResult[]);
  assert.deepEqual(stored, baseline.totals, 'the committed totals must equal the committed rows');

  const current = runEval();
  const comparison = compareRetrieval(stored, current.totals);
  assert.notEqual(comparison.verdict, 'regressed', comparison.lines.map(line => line.en).join(' | '));
  // The baseline is not stale: it is the same golden set.
  assert.deepEqual(baseline.results.map(result => result.id).sort(), current.results.map(result => result.id).sort());
});

test('coverage re-ranks toward the page that answers the question, not the one that lists it', () => {
  // The overview of a course repeats every keyword of its lessons; a specific question
  // must reach the lesson. Both behaviours are pinned, in both directions.
  const specific = searchLibrary('How deep do eddy currents actually reach and what sets that depth', { limit: 5 });
  // Either of these two answers the question; the overview, which only lists it, must not.
  assert.ok(['book-et#p3', 'nde-et#et-principles'].includes(specific.hits[0].document.id),
    `the depth-of-penetration page must win, got ${specific.hits[0].document.id}`);
  assert.notEqual(specific.hits[0].document.id, 'nde-et#overview');

  // An explicit request for the whole course keeps its overview near the top.
  const broad = searchLibrary('Give me an overview of the eddy current course', { limit: 5 });
  assert.ok(broad.hits.slice(0, 3).some(hit => hit.document.id === 'nde-et#overview'));

  // The weights are switches, not magic: turning them off restores the old ranking and
  // the measurement must notice, or the code is inert.
  const plain = searchLibrary('How deep do eddy currents actually reach and what sets that depth', {
    limit: 5, titleCoverage: 0, phraseCoverage: 0, overviewDamping: 0,
  });
  assert.notDeepEqual(plain.hits.map(hit => hit.document.id), specific.hits.map(hit => hit.document.id));
});

test('the review-page damping helps study questions and is off for revision', () => {
  const probe = 'How deep do eddy currents actually reach and what sets that depth';
  const damped = searchLibrary(probe, { limit: 5 });
  const raw = searchLibrary(probe, { limit: 5, reviewDamping: 0 });
  assert.notDeepEqual(damped.hits.map(hit => hit.document.id), raw.hits.map(hit => hit.document.id),
    'the damping must actually change the ranking, or it is dead code');
  // An exam page must still win an exam question.
  assert.equal(asksForRevision('Give me the UT review exam'), true);
  assert.equal(asksForRevision('اشرح فكرة الامتحان'), true);
  assert.equal(asksForRevision('How does the near field end'), false);
  const exam = searchLibrary('Ultrasonic testing review examination', { limit: 3 });
  assert.ok(exam.hits.some(hit => /#p8$|#p10$/.test(hit.document.id)), 'a revision request must still reach the recap page');
});

function row(overrides: Partial<EvalCaseResult> & Pick<EvalCaseResult, 'id'>): EvalCaseResult {
  return {
    id: overrides.id,
    language: 'en',
    question: 'question',
    rank: overrides.rank ?? null,
    top: overrides.top ?? [],
    confident: overrides.confident ?? false,
    answered: overrides.answered ?? false,
    recalled: overrides.recalled ?? (overrides.rank ?? null) !== null,
    expect: overrides.expect ?? ['doc#1'],
  };
}
