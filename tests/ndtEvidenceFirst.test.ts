import test from 'node:test';
import assert from 'node:assert/strict';
import * as cognitive from '../server/ai/cognitiveArchitecture';

test('NDT, RT and PWHT training is evidence-first in both languages', () => {
  for (const lang of ['en', 'ar'] as const) {
    const knowledge = cognitive.buildTrainedKnowledgeContext({
      packs: ['ndt_codes', 'film_diagnostics', 'pwht_thermal'],
      libraryHits: [],
      lang,
    });

    assert.match(knowledge, /NOT FACTUAL SOURCES|ليست مراجع فنية/);
    assert.match(knowledge, /USER FORMATTING PREFERENCES|تفضيلات تنسيق المستخدم/);
    assert.doesNotMatch(
      knowledge,
      /0\.51|0\.76|595-650|750-775|T-274\.2/,
      'training context must not seed unsourced numerical code limits'
    );
  }

  const english = cognitive.buildTrainedKnowledgeContext({
    packs: ['ndt_codes', 'film_diagnostics', 'pwht_thermal'],
    libraryHits: [],
    lang: 'en',
  });

  assert.match(english, /identify the governing construction code/i);
  assert.match(english, /do not infer a flaw identity from morphology alone/i);
  assert.match(english, /do not issue accept\/reject/i);
  assert.match(english, /approved WPS\/PQR/i);
  assert.match(english, /do not convert a calculation into a compliance or acceptance verdict/i);
});

test('Academy retrieval remains labelled as unreviewed educational content', () => {
  const sampleHit = {
    document: {
      id: 'academy-example#page-1',
      title: { en: 'Example topic', ar: 'موضوع' },
      text: { en: 'An educational passage with enough text for retrieval context.', ar: 'مقتطف تعليمي كافٍ للسياق المسترجع.' },
      bookId: 'example',
      kind: 'textbook',
    },
    score: 1,
    matched: [],
    baseMatched: 0,
    rareMatch: false,
    snippet: { en: '', ar: '' },
  } as never;

  const academyRag = cognitive.formatLibraryRagContext([sampleHit], 'en', 'academy');
  const reviewedRag = cognitive.formatLibraryRagContext([sampleHit], 'en', 'reviewed');

  assert.match(academyRag, /unreviewed INSCO academy corpus/i);
  assert.doesNotMatch(academyRag, /reviewed INSCO library/i);
  assert.match(reviewedRag, /reviewed INSCO engineering library/i);
  assert.doesNotMatch(reviewedRag, /unreviewed INSCO academy corpus/i);
});
