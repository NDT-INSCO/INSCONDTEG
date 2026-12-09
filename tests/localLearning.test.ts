import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { LocalLearningStore } from '../server/ai/localLearning.js';

const allowed = new Set(['book-ut#p1', 'book-paut#p2', 'book-tofd#p3']);

test('local feedback adjusts only the ranking of cited public documents', () => {
  const store = new LocalLearningStore(null);
  const result = store.record({
    rating: 'helpful',
    citationIds: ['book-ut#p1'],
    feedbackId: 'feedback-event-0001',
    allowedDocumentIds: allowed,
  });
  assert.equal(result.accepted, true);
  assert.equal(result.appliedTo, 1);
  assert.equal(result.persistence, 'memory-only');

  const hits = store.rankHits([
    { document: { id: 'book-paut#p2' }, score: 10 },
    { document: { id: 'book-ut#p1' }, score: 10 },
  ]);
  assert.equal(hits[0].document.id, 'book-ut#p1');
  assert.ok(hits[0].score > 10);
  assert.equal(hits[1].score, 10);
});

test('feedback for a document can lower its rank, but never beyond the 8 percent cap', () => {
  const store = new LocalLearningStore(null);
  for (let index = 0; index < 40; index++) {
    store.record({
      rating: 'not_helpful',
      citationIds: ['book-tofd#p3'],
      feedbackId: `negative-feedback-${index.toString().padStart(4, '0')}`,
      allowedDocumentIds: allowed,
    });
  }
  const [hit] = store.rankHits([{ document: { id: 'book-tofd#p3' }, score: 10 }]);
  assert.ok(hit.score >= 9.2);
  assert.ok(hit.score <= 10);
});

test('unknown, private, web and malformed citations are rejected without recording anything', () => {
  const store = new LocalLearningStore(null);
  const invalid = [
    ['drive:private-file#p1'],
    ['https://example.org/article'],
    ['not-in-the-public-corpus'],
    ['book-ut#p1', 'not-in-the-public-corpus'],
    [],
  ];
  for (const citationIds of invalid) {
    const result = store.record({
      rating: 'helpful',
      citationIds,
      feedbackId: `invalid-feedback-${Math.random().toString(36).slice(2, 12)}`,
      allowedDocumentIds: allowed,
    });
    assert.equal(result.accepted, false);
  }
  assert.deepEqual(store.stats(), {
    feedbackVotes: 0,
    documentsAdjusted: 0,
    helpfulVotes: 0,
    notHelpfulVotes: 0,
    persistence: 'memory-only',
  });
});

test('replayed feedback event IDs are idempotent', () => {
  const store = new LocalLearningStore(null);
  const input = {
    rating: 'helpful' as const,
    citationIds: ['book-ut#p1'],
    feedbackId: 'single-event-id-0001',
    allowedDocumentIds: allowed,
  };
  assert.equal(store.record(input).accepted, true);
  const replay = store.record(input);
  assert.equal(replay.accepted, true);
  assert.equal(replay.duplicate, true);
  assert.equal(replay.appliedTo, 0);
  assert.equal(store.stats().feedbackVotes, 1);
});

test('approved aggregate feedback persists without retaining questions or answer text', () => {
  const directory = mkdtempSync(path.join(os.tmpdir(), 'insco-local-learning-'));
  const filePath = path.join(directory, 'feedback.json');
  try {
    const first = new LocalLearningStore(filePath);
    first.record({
      rating: 'helpful',
      citationIds: ['book-ut#p1', 'book-paut#p2'],
      feedbackId: 'persisted-event-0001',
      allowedDocumentIds: allowed,
    });
    const raw = readFileSync(filePath, 'utf8');
    assert.doesNotMatch(raw, /what did the learner ask|sensitive answer text/i);
    assert.match(raw, /book-ut#p1/);

    const reloaded = new LocalLearningStore(filePath);
    assert.equal(reloaded.stats().feedbackVotes, 2);
    assert.equal(reloaded.stats().documentsAdjusted, 2);
    assert.equal(reloaded.stats().persistence, 'filesystem');
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
