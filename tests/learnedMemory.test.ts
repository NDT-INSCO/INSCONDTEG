import test from 'node:test';
import assert from 'node:assert/strict';
import { LearnedMemoryStore } from '../server/ai/learnedMemory.js';

test('LearnedMemoryStore records and retrieves exact and paraphrased Arabic/English responses', () => {
  const store = new LearnedMemoryStore(null);

  const recorded = store.record({
    query: 'ما هي زاوية الفحص بالموجات فوق الصوتية للحامات؟',
    answer: 'تُستخدم عادة مجسات بزاوية 45 أو 60 أو 70 درجة حسب سُمك الوصلة وهندسة اللحام وفقاً لمعايير ASME Section V.',
    provider: 'gemini',
    role: 'user_copilot',
    citations: [{ title: 'ASME Section V Article 4' }],
  });

  assert.ok(recorded);
  assert.equal(recorded.provider, 'gemini');

  const exact = store.lookup('ما هي زاوية الفحص بالموجات فوق الصوتية للحامات؟', 'user_copilot');
  assert.ok(exact);
  assert.equal(exact.score, 1);
  assert.equal(exact.entry.hitCount, 1);

  const similar = store.lookup('زاوية الفحص بالموجات فوق الصوتية للحامات', 'user_copilot');
  assert.ok(similar);
  assert.ok(similar.score >= 0.55);

  const unrelated = store.lookup('how to bake chocolate cake in oven', 'user_copilot');
  assert.equal(unrelated, null);

  const stats = store.stats();
  assert.equal(stats.total, 1);
  assert.equal(stats.byProvider.gemini, 1);
  assert.equal(stats.totalHits, 2);
});
