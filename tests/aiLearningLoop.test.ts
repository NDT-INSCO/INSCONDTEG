import assert from 'node:assert/strict';
import { test } from 'node:test';
import { AiLearningLoop } from '../server/ai/learningLoop.js';

test('feedback-guided policy activates only after a minimum sample and changes presentation guidance only', () => {
  const loop = new AiLearningLoop(null);
  for (let i = 0; i < 9; i += 1) loop.record('user_copilot', 'not_helpful', 'clarity');
  assert.equal(loop.guidance('user_copilot', 'en'), '');
  loop.record('user_copilot', 'not_helpful', 'clarity');
  assert.match(loop.guidance('user_copilot', 'en'), /Aggregate improvement signal/);
  assert.match(loop.guidance('user_copilot', 'ar'), /إشارة تحسين/);
  const snapshot = loop.snapshot();
  assert.equal(snapshot.totalRatings, 10);
  assert.equal(snapshot.byAgent.user_copilot.notHelpful, 10);
  assert.equal(snapshot.byAgent.user_copilot.categories.clarity, 10);
  assert.equal(snapshot.byAgent.user_copilot.notHelpfulCategories.clarity, 10);
  assert.match(loop.guidance('user_copilot', 'en'), /define specialist terms/);
  assert.equal(snapshot.storage, 'process-memory');
  assert.equal(JSON.stringify(snapshot).includes('private text'), false);
  assert.match(snapshot.safeguards.join(' '), /does not alter facts or code/);
});

test('positive signals keep the improvement loop neutral and records are limited to known agents', () => {
  const loop = new AiLearningLoop(null);
  for (let i = 0; i < 12; i += 1) loop.record('tutor', 'helpful', 'sources');
  assert.equal(loop.guidance('tutor', 'en'), '');
  loop.record('invalid-agent' as never, 'helpful');
  assert.equal(loop.snapshot().totalRatings, 12);
});

test('category guidance needs sufficient negative votes in that category and stays isolated per tool', () => {
  const loop = new AiLearningLoop(null);
  for (let i = 0; i < 10; i += 1) loop.record('tutor', 'helpful', 'clarity');
  for (let i = 0; i < 4; i += 1) loop.record('tutor', 'not_helpful', 'accuracy');
  assert.equal(loop.guidance('tutor', 'en'), '');
  loop.record('tutor', 'not_helpful', 'accuracy');
  assert.match(loop.guidance('tutor', 'en'), /stay within cited evidence/);
  assert.equal(loop.guidance('site_manager', 'en'), '');

  for (const agent of ['chatgpt_stream', 'user_copilot', 'site_manager', 'community_assist', 'tutor', 'virtual_engineer', 'manus'] as const) {
    assert.ok(loop.snapshot().byAgent[agent]);
  }
});
