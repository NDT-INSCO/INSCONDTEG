/**
 * The corpus backlog in the guardian cycle — counted, never cleared.
 *
 * The risk this feature carries is subtle: a bot that reports on a review queue is one
 * refactor away from a bot that *advances* the queue. These tests pin the boundary:
 *
 *  1. the queue is arithmetic over the real corpus, and it adds up;
 *  2. it is reported on every cycle but never a failure — a standing backlog that fails
 *     each cycle is noise, and noise is how a real breach gets ignored;
 *  3. a hand-edited `guardian/latest.json` that shrinks the backlog is rejected on read,
 *     and nothing in the shape can mark a sample reviewed.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData.js';
import { NDE_ED_COURSES } from '../src/data/ndeEd/index.js';
import { SEED_KNOWLEDGE } from '../src/data/universitySeed.js';
import { buildCorpus } from '../src/ai/trainingCorpus.js';
import { buildReviewSheet } from '../src/ai/corpusReview.js';
import { CORPUS_NEXT_LIMIT, corpusReviewProblems, corpusReviewQueue, corpusReviewSentence } from '../src/ai/guardianCorpus.js';
import { appendCycle, buildCycle, corpusBacklog, parseGuardianReport, type GuardianSnapshot } from '../src/ai/siteGuardian.js';

function queue() {
  const built = buildCorpus({ books: NDT_TEXTBOOKS, courses: NDE_ED_COURSES, records: SEED_KNOWLEDGE });
  const sheet = buildReviewSheet(built.samples, built.trainable, built.manifest.generatedAt);
  return corpusReviewQueue({
    generatedAt: built.manifest.generatedAt,
    samples: built.samples,
    trainable: built.trainable,
    rows: sheet.rows,
  });
}

const snapshot: GuardianSnapshot = {
  at: '2026-01-01T00:00:00.000Z',
  entryBundleKb: 1400,
  largestChunkKb: 5000,
  totalJsKb: 11000,
  totalDocsKb: 20000,
  docsFiles: 200,
  largestChunk: 'assets/academy-AbCdEfGh.js',
  entryBundle: 'assets/index-AbCdEfGh.js',
};

test('the queue is the real corpus, and its arithmetic holds', () => {
  const backlog = queue();
  assert.equal(backlog.totalSamples, 384);
  assert.equal(backlog.trainableSamples, 96);
  assert.equal(backlog.blockedSamples, 288);
  assert.equal(backlog.decisions, 144, 'a page and its translation are one decision');
  assert.deepEqual(corpusReviewProblems(backlog), []);

  // Cleared sources carry no backlog; blocked ones carry all of it.
  assert.equal(backlog.bySource['academy-lesson'].samples, 0);
  assert.equal(backlog.bySource['university-record'].samples, 0);
  assert.equal(backlog.bySource['textbook-page'].decisions, 106);
  assert.equal(backlog.bySource['nde-ed-lesson'].decisions, 38);

  // "Next" is the sheet's own order, bounded, and never invents a locator.
  assert.equal(backlog.next.length, CORPUS_NEXT_LIMIT);
  assert.equal(backlog.next[0].locator, 'book-ae-lt#p1');
  for (const item of backlog.next) assert.ok(item.languages.length > 0);
});

test('the backlog is reported but never fails the cycle', () => {
  const backlog = queue();
  const cycle = buildCycle(snapshot, null, backlog);
  assert.equal(cycle.verdict, 'ok');
  assert.equal(cycle.needsReview, false, 'a standing backlog must not fail every cycle');
  assert.deepEqual(cycle.corpus, backlog);

  // Without the step (e.g. --skip-corpus) the cycle is exactly as before.
  const bare = buildCycle(snapshot, null);
  assert.equal(bare.corpus, undefined);

  const sentence = corpusReviewSentence(backlog);
  assert.match(sentence.en, /96 of 384/);
  assert.match(sentence.en, /144 decisions/);
  assert.match(sentence.ar, /144/);
});

test('a cycle with a shrunk backlog round-trips through the report', () => {
  const backlog = queue();
  const report = appendCycle(null, buildCycle(snapshot, null, backlog), snapshot.at);
  const parsed = parseGuardianReport(JSON.stringify(report));
  assert.equal(parsed.ok, true, parsed.errors.join('; '));
  assert.deepEqual(corpusBacklog(parsed.report!), backlog);
  assert.equal(corpusBacklog(report)?.decisions, 144);
});

test('a hand-edited report cannot claim a smaller backlog', () => {
  const backlog = queue();
  const report = appendCycle(null, buildCycle(snapshot, null, backlog), snapshot.at);
  const raw = JSON.parse(JSON.stringify(report));

  // Claiming everything is trainable: trainable + blocked no longer adds up.
  raw.cycles[0].corpus.trainableSamples = 384;
  raw.cycles[0].corpus.blockedSamples = 288;
  const tampered = parseGuardianReport(JSON.stringify(raw));
  assert.equal(tampered.ok, false);
  assert.ok(tampered.errors.some(error => /trainable \+ blocked/.test(error)));

  // Dropping blocked samples without touching the per-source counts.
  const raw2 = JSON.parse(JSON.stringify(report));
  raw2.cycles[0].corpus.blockedSamples = 200;
  raw2.cycles[0].corpus.totalSamples = 296;
  const tampered2 = parseGuardianReport(JSON.stringify(raw2));
  assert.equal(tampered2.ok, false);
  assert.ok(tampered2.errors.some(error => /per-source/.test(error)));

  // A report with no corpus section at all still parses — older reports stay readable.
  const older = JSON.parse(JSON.stringify(report));
  delete older.cycles[0].corpus;
  assert.equal(parseGuardianReport(JSON.stringify(older)).ok, true);
});

test('the queue has no field that can clear a sample', () => {
  const backlog = queue();
  const keys = Object.keys(backlog).sort();
  assert.deepEqual(keys, ['blockedSamples', 'bySource', 'decisions', 'generatedAt', 'next', 'totalSamples', 'trainableSamples']);
  // Belt and braces: nothing in the shape reads as a decision about a sample.
  for (const forbidden of ['reviewed', 'include', 'clear', 'promote', 'approved']) {
    assert.equal(keys.some(key => key.toLowerCase().includes(forbidden)), false, `the queue must not carry "${forbidden}"`);
  }
});
