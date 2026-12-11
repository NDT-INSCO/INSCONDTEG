/**
 * The wider training corpus — the review gate is the feature.
 *
 * The tempting version of this feature exports every page and calls it training
 * data. These tests pin the opposite: a sample is trainable only when its source's
 * declared authority allows it, the reason travels with the sample, and nothing in
 * the exporter can promote a source by itself.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData.js';
import { NDE_ED_COURSES } from '../src/data/ndeEd/index.js';
import { SEED_KNOWLEDGE, type KnowledgeRecord } from '../src/data/universitySeed.js';
import { KNOWLEDGE_LESSONS } from '../src/data/academyKnowledge.js';
import {
  academySamples,
  buildCorpus,
  CORPUS_FORMAT,
  corpusGates,
  ndeEdSamples,
  textbookSamples,
  toCorpusJsonl,
  universitySamples,
} from '../src/ai/trainingCorpus.js';

const full = () => buildCorpus({ books: NDT_TEXTBOOKS, courses: NDE_ED_COURSES, records: SEED_KNOWLEDGE });

test('every source is counted, and only cleared sources are trainable', () => {
  const { samples, trainable, manifest } = full();
  assert.equal(manifest.format, CORPUS_FORMAT);
  assert.equal(samples.length, trainable.length + samples.filter(sample => sample.review !== 'reviewed').length);

  // Academy lessons and reviewed University records pass today; books and NDE-Ed do not.
  assert.equal(manifest.counts['academy-lesson'].reviewed, KNOWLEDGE_LESSONS.length * 2);
  assert.equal(manifest.counts['university-record'].reviewed, SEED_KNOWLEDGE.filter(record => record.status === 'reviewed').length * 2);
  assert.equal(manifest.counts['textbook-page'].reviewed, 0, 'a page with no page-level source must never be trainable');
  assert.equal(manifest.counts['nde-ed-lesson'].reviewed, 0, 'NDE-Ed wording sits on an external topic map; a reviewer must accept it');

  assert.equal(trainable.length, manifest.counts['academy-lesson'].reviewed + manifest.counts['university-record'].reviewed);
  assert.ok(samples.length > trainable.length, 'the review bundle must be larger than the trainable subset');
});

test('a blocked sample explains itself and names where it came from', () => {
  const { samples } = full();
  for (const sample of samples) {
    assert.ok(sample.locator.length > 0, `${sample.id} has no locator`);
    assert.ok(sample.reason.ar.length > 10 && sample.reason.en.length > 10, `${sample.id} has no reason`);
    assert.deepEqual(sample.messages.map(message => message.role), ['system', 'user', 'assistant']);
    assert.ok(sample.messages[2].content.trim().length > 20, `${sample.id} has an empty answer`);
    assert.ok(['ar', 'en'].includes(sample.language));
  }
  const page = samples.find(sample => sample.source === 'textbook-page')!;
  assert.match(page.locator, /^book-[a-z-]+#p\d+$/);
  assert.match(page.reason.en, /no page-level source/);
});

test('the textbook answer is the page, never its quiz key', () => {
  const page = NDT_TEXTBOOKS[0].pages.find(entry => entry.quizQuestion)!;
  const sample = textbookSamples([{ ...NDT_TEXTBOOKS[0], pages: [page] }])
    .find(entry => entry.language === 'en')!;
  const answer = sample.messages[2].content;
  const option = page.quizQuestion!.optionsEn[page.quizQuestion!.correctIndex];
  assert.doesNotMatch(answer, /Answer:|Explanation:/);
  assert.notEqual(answer.trim(), option.trim(), 'the quiz option must not be used as a training target');
  assert.ok(answer.includes(page.contentEn.slice(0, 40).trim()));
});

test('a page missing one language is excluded rather than machine-translated', () => {
  const book = {
    id: 'book-test', titleAr: 'اختبار', titleEn: 'Test',
    applicableStandards: ['ASME Sec V'],
    pages: [
      { pageNumber: 1, chapterTitleAr: 'أ', chapterTitleEn: 'A', pageTitleAr: 'ع', pageTitleEn: 'ع', contentAr: 'محتوى عربي كافٍ للاختبار', contentEn: '   ' },
      { pageNumber: 2, chapterTitleAr: 'أ', chapterTitleEn: 'A', pageTitleAr: 'ط', pageTitleEn: 'T', contentAr: 'محتوى', contentEn: 'English body long enough to be usable.' },
    ],
  };
  const samples = textbookSamples([book]);
  assert.equal(samples.filter(sample => sample.locator === 'book-test#p1').length, 2);
  assert.ok(samples.filter(sample => sample.locator === 'book-test#p1').every(sample => sample.review === 'excluded'));
  assert.ok(samples.filter(sample => sample.locator === 'book-test#p2').every(sample => sample.review === 'needs-source'));
});

test('a University record claiming review but without an HTTPS source is not trainable', () => {
  const base = SEED_KNOWLEDGE[0];
  const forged: KnowledgeRecord = {
    ...base,
    id: 'kb-test-no-source',
    status: 'reviewed',
    sources: [{ title: 'looks official', publisher: 'Unknown', url: 'http://insecure.example' }],
  };
  const pending: KnowledgeRecord = {
    ...base,
    id: 'kb-test-pending',
    status: 'pending-review',
    sources: [{ title: 'ok', publisher: 'ISO', url: 'https://www.iso.org/' }],
  };
  const samples = universitySamples([forged, pending]);
  assert.ok(samples.every(sample => sample.review === 'needs-source'));
  // Each record carries two samples (ar/en); both must explain the same block.
  assert.match(samples[0].reason.en, /no HTTPS source/);
  assert.match(samples[2].reason.en, /pending-review/);
});

test('the gates are data, and no gate can be widened by the exporter', () => {
  const gates = corpusGates();
  assert.deepEqual(gates.map(gate => gate.source).sort(),
    ['academy-lesson', 'nde-ed-lesson', 'textbook-page', 'university-record']);
  for (const gate of gates) {
    assert.ok(['reviewed', 'needs-source', 'excluded'].includes(gate.state));
    assert.ok(gate.blocks.length > 0, `${gate.source} must name what still blocks it`);
  }
  // The include list controls what is exported, not what is cleared.
  const onlyBooks = buildCorpus({ books: NDT_TEXTBOOKS, courses: [], records: [], include: ['textbook-page'] });
  assert.equal(onlyBooks.samples.every(sample => sample.source === 'textbook-page'), true);
  assert.equal(onlyBooks.trainable.length, 0, 'exporting a source must not clear it');
});

test('academy and NDE-Ed samples keep their own language and never fall back silently', () => {
  const academy = academySamples();
  assert.equal(academy.length, KNOWLEDGE_LESSONS.length * 2);
  const nde = ndeEdSamples(NDE_ED_COURSES);
  assert.ok(nde.length > 0);
  for (const sample of nde) {
    assert.equal(sample.review, 'needs-source');
    assert.match(sample.locator, /^[a-z-]+\/.+$/);
  }
});

test('the JSONL is one parseable line per sample with its review state attached', () => {
  const { samples } = full();
  const lines = toCorpusJsonl(samples.slice(0, 20)).trimEnd().split('\n');
  assert.equal(lines.length, 20);
  for (const line of lines) {
    const row = JSON.parse(line);
    assert.ok(row.id && row.source && row.locator && row.review);
    assert.equal(row.messages.length, 3);
  }
});

test('the corpus is deterministic and fast enough to build on demand', () => {
  const started = Date.now();
  const first = full();
  const elapsed = Date.now() - started;
  const second = full();
  assert.deepEqual(first.samples.map(sample => sample.id), second.samples.map(sample => sample.id));
  assert.equal(first.trainable.length, second.trainable.length);
  // It touches ~1 MB of committed data and must stay an on-demand action, not a page cost.
  assert.ok(elapsed < 2000, `building the corpus took ${elapsed}ms`);
});
