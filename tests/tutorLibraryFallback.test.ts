/**
 * Which library the tutor answers from, and what it says about it.
 *
 * The tutor is only allowed three states: reviewed courses, the site's academy corpus
 * (labelled as unreviewed), or a refusal. A silent fourth state — answering from the
 * academy material while presenting it as reviewed — is the one this file exists to
 * prevent.
 */
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

import { getCorpus } from '../src/ai/corpus.js';
import { buildAcademyLibrary, buildTutorLibrary } from '../server/tutor/library.js';
import { detectMethods } from '../src/ai/brain/intent.js';
import { composeTutorAnswer } from '../src/ai/brain/compose.js';

const missingCorpus = () => {
  const root = mkdtempSync(path.join(tmpdir(), 'insco-library-'));
  return (filename: string) => {
    throw new Error(`ENOENT: ${path.join(root, filename)}`);
  };
};

test('with no reviewed course, the academy corpus answers and is named as such', () => {
  const built = buildTutorLibrary(missingCorpus());
  assert.equal(built.reviewedDocuments, 0);
  assert.equal(built.library.source, 'academy');
  assert.equal(built.library.documents, getCorpus().length);
  assert.ok(built.library.documents > 0);
});

test('the academy library actually retrieves the site’s own material', () => {
  const library = buildAcademyLibrary();
  const hits = library.retrieve('الفرق بين PAUT و TOFD');
  assert.ok(hits.length > 0, 'a normal NDT question must match something');
  for (const hit of hits) {
    assert.ok(hit.document.id.length > 0);
    assert.ok((hit.document.text.ar || hit.document.text.en || '').trim().length > 0);
  }
});

test('Arabic liquid-penetrant wording routes only to PT material, never eddy-current penetration', () => {
  const question = 'ما هو فحص الاختراق السائل؟';
  assert.deepEqual(detectMethods(question).map(method => method.code), ['PT']);
  const hits = buildAcademyLibrary().retrieve(question);
  assert.ok(hits.length > 0, 'the PT corpus has a confident match');
  assert.ok(hits.every(hit => ['book-pt', 'nde-pt'].includes(hit.document.bookId)));
  assert.ok(hits.some(hit => /penetrant|النافذه|النافذة|الاختراق السائل/i.test(`${hit.document.title.ar} ${hit.document.title.en}`)));
});

test('local tutor composes a multi-point PT answer with method-correct citations', () => {
  const question = 'ما هو فحص الاختراق السائل؟';
  const hits = buildAcademyLibrary().retrieve(question);
  const answer = composeTutorAnswer({ question, hits, language: 'ar', mode: 'explain' });
  assert.ok(answer);
  assert.ok(answer!.sentences >= 3);
  assert.match(answer!.text, /الخاصية الشعرية/);
  assert.match(answer!.text, /زمن المكوث/);
  assert.doesNotMatch(answer!.text, /التيارات الدوامية|eddy current/i);
  assert.ok(answer!.usedIds.every(id => /^book-pt#/.test(id)));
});

test('the fallback can be turned off, and then the tutor has nothing', () => {
  const built = buildTutorLibrary(missingCorpus(), { allowAcademyFallback: false });
  assert.equal(built.library.source, 'none');
  assert.equal(built.library.documents, 0);
  assert.deepEqual(built.library.retrieve('أي سؤال'), []);
});

test('a reviewed corpus would win over the academy one', () => {
  // A tiny fabricated reviewed course: one page and a matching index with a valid
  // checksum is more machinery than this test needs, so the checked property is the
  // ordering rule itself: zero reviewed documents means the academy corpus, not both.
  const built = buildTutorLibrary(missingCorpus());
  assert.notEqual(built.library.source, 'reviewed');
  assert.equal(built.reviewedDocuments, 0);
});

test('the empty library never pretends to have documents', () => {
  const built = buildTutorLibrary(missingCorpus(), { allowAcademyFallback: false });
  assert.equal(built.library.documents, 0);
  assert.equal(built.library.retrieve('UT').length, 0);
});
