/**
 * The review sheet: the corpus gate, turned into work a person can actually do.
 *
 * The corpus tests pin *what* is trainable. These pin the sheet that a reviewer uses
 * to change that, and they defend three things that are easy to lose:
 *
 *  1. one row per **decision** (a page and its translation are one decision), so the
 *     workload is not inflated and a page cannot be cleared in halves;
 *  2. a row exists only for a blocked sample — clearing a source removes rows;
 *  3. the sheet never carries a way to open a gate, and the blanks it leaves are
 *     blank: no placeholder reference is ever pre-filled.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData.js';
import { NDE_ED_COURSES } from '../src/data/ndeEd/index.js';
import { SEED_KNOWLEDGE, type KnowledgeRecord } from '../src/data/universitySeed.js';
import { buildCorpus, type CorpusSample } from '../src/ai/trainingCorpus.js';
import { buildReviewSheet, toReviewCsv, toReviewMarkdown } from '../src/ai/corpusReview.js';

const full = () => buildCorpus({ books: NDT_TEXTBOOKS, courses: NDE_ED_COURSES, records: SEED_KNOWLEDGE });

test('one row per locator: a page and its translation are a single decision', () => {
  const { samples, trainable } = full();
  const sheet = buildReviewSheet(samples, trainable, '2026-01-01T00:00:00.000Z');
  const blocked = samples.filter(sample => sample.review !== 'reviewed');

  assert.ok(sheet.rows.length > 0, 'the sheet must not be empty while the corpus is blocked');
  assert.equal(sheet.rows.length, blocked.length / 2, 'both languages collapse into one decision');
  assert.equal(new Set(sheet.rows.map(row => `${row.source}|${row.locator}`)).size, sheet.rows.length);

  const counts = sheet.rows.reduce((total, row) => total + row.languages.length, 0);
  assert.equal(counts, blocked.length, 'every blocked sample is covered by exactly one row');

  // The same facts as the manifest, not new ones.
  assert.equal(sheet.totalSamples, samples.length);
  assert.equal(sheet.trainableSamples, trainable.length);
  assert.equal(
    sheet.bySource['textbook-page'].samples,
    samples.filter(sample => sample.source === 'textbook-page' && sample.review !== 'reviewed').length,
  );
});

test('a cleared source contributes no rows — the sheet shrinks, it never grows', () => {
  const { samples, trainable } = full();
  const before = buildReviewSheet(samples, trainable).rows.length;

  // Pretend every textbook page got its reference: the samples are gone, so are the rows.
  const cleared: CorpusSample[] = samples.map(sample =>
    sample.source === 'textbook-page' ? { ...sample, review: 'reviewed' as const } : sample);
  const after = buildReviewSheet(cleared, cleared.filter(sample => sample.review === 'reviewed'));

  assert.equal(after.rows.filter(row => row.source === 'textbook-page').length, 0);
  assert.ok(after.rows.length < before);
  assert.equal(after.bySource['textbook-page'].rows, 0);

  // And a fully reviewed corpus produces no sheet at all, rather than a stale one.
  const all = samples.map(sample => ({ ...sample, review: 'reviewed' as const }));
  assert.equal(buildReviewSheet(all, all).rows.length, 0);
});

test('each row states what is needed, at page level, and leaves the reference blank', () => {
  const { samples, trainable } = full();
  const sheet = buildReviewSheet(samples, trainable);
  const page = sheet.rows.find(row => row.source === 'textbook-page');
  const lesson = sheet.rows.find(row => row.source === 'nde-ed-lesson');
  assert.ok(page && lesson);

  assert.match(page.needs.en, /edition|year/i);
  assert.match(page.needs.en, /clause|page number/i);
  assert.match(page.needs.ar, /الإصدار|السنة/);
  // The NDE-Ed ask is about the external topic map, not about a page number.
  assert.match(lesson.needs.en, /nde-ed\.org/);
  assert.match(lesson.needs.ar, /nde-ed\.org/);

  const markdown = toReviewMarkdown(sheet);
  assert.match(markdown, /reference: _+/);
  assert.match(markdown, /reviewer initials \+ date/);
  // The sheet says, in the document itself, that it cannot open a gate.
  assert.match(markdown, /cannot open a gate/i);
  assert.match(markdown, /src\/ai\/trainingCorpus\.ts/);
  // Nothing is pre-filled as if a reference existed.
  assert.doesNotMatch(markdown, /reference: (?!_)/);
});

test('the sheet is deterministic and the ids and CSV survive a round trip', () => {
  const { samples, trainable } = full();
  const first = buildReviewSheet(samples, trainable, '2026-01-01T00:00:00.000Z');
  // Shuffle the input: the sheet is ordered by source then locator, not by array order.
  const reversed = buildReviewSheet([...samples].reverse(), [...trainable].reverse(), '2026-01-01T00:00:00.000Z');

  assert.deepEqual(
    first.rows.map(row => `${row.id}|${row.locator}`),
    reversed.rows.map(row => `${row.id}|${row.locator}`),
  );

  const csv = toReviewCsv(first);
  const lines = csv.replace(/^\uFEFF/, '').trimEnd().split('\r\n');
  assert.equal(lines.length, first.rows.length + 1, 'one header plus one line per decision');
  assert.equal(lines[0].split(',')[0], 'locator');
  for (const column of ['reference', 'edition_or_year', 'reviewer', 'date', 'cleared']) {
    assert.ok(lines[0].includes(column), `${column} must exist so the sheet can be filled in`);
  }
  // Blank columns stay blank: the file never invents a reference on the reviewer's behalf.
  const cells = lines[1].split(',');
  assert.equal(cells[cells.length - 5], '');
  assert.equal(cells[cells.length - 1], '');
  // Quoted text keeps commas inside the field instead of breaking the column count.
  const record = sheetRowCount(csv);
  assert.equal(record, first.rows.length + 1);
});

test('a University record with no HTTPS source appears as a decision, not as training data', () => {
  const claimsReview = {
    ...SEED_KNOWLEDGE[0],
    id: 'university/claim-only',
    code: 'claim-only',
    status: 'reviewed',
    sources: SEED_KNOWLEDGE[0].sources.map(source => ({ ...source, url: 'ftp://example.org/doc' })),
  } as unknown as KnowledgeRecord;
  const records = [...SEED_KNOWLEDGE, claimsReview];
  const { samples, trainable } = buildCorpus({ records });
  const sheet = buildReviewSheet(samples, trainable);

  const row = sheet.rows.find(candidate => candidate.locator === 'claim-only');
  assert.ok(row, 'a claimed-but-unsourced record must be listed for review');
  assert.match(row.needs.en, /HTTPS/);
  assert.equal(trainable.filter(sample => sample.locator === 'claim-only').length, 0);
});

/** Counts records the way a spreadsheet would, respecting quoted fields. */
function sheetRowCount(csv: string): number {
  let rows = 0;
  let quoted = false;
  for (const char of csv) {
    if (char === '"') quoted = !quoted;
    else if (char === '\n' && !quoted) rows += 1;
  }
  return csv.endsWith('\n') ? rows : rows + 1;
}
