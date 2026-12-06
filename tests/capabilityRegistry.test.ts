import assert from 'node:assert/strict';
import { test } from 'node:test';
import { detectInscoCapabilities, getInscoCapability, getInscoKnowledgeSources, INSCO_CAPABILITIES } from '../src/ai/capabilityRegistry.js';

test("capability registry covers the site's major knowledge and workflow domains", () => {
  const ids = INSCO_CAPABILITIES.map(item => item.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ['ndt', 'welding', 'codes-standards', 'materials', 'quality', 'simulation', 'learning', 'community', 'operations']) {
    assert.ok(ids.includes(id as typeof ids[number]));
  }
});

test('capability detection recognises bilingual NDT and welding queries', () => {
  assert.ok(detectInscoCapabilities('Explain PAUT inspection').some(item => item.id === 'ndt'));
  assert.ok(detectInscoCapabilities('اشرح عيوب اللحام و WPS').some(item => item.id === 'welding'));
  assert.ok(detectInscoCapabilities('متطلبات ASME B31.3').some(item => item.id === 'codes-standards'));
});

test('capabilities select the intended knowledge stores', () => {
  assert.deepEqual(getInscoKnowledgeSources('اشرح خواص المعادن ومقاومة التآكل'), ['university-archive']);
  assert.deepEqual(getInscoKnowledgeSources('Explain PAUT inspection'), ['site-corpus']);
  assert.deepEqual(getInscoKnowledgeSources('simulate PAUT inspection'), ['site-corpus', 'site-data']);
});

test('empty and unrelated queries do not get assigned a fabricated capability', () => {
  assert.deepEqual(detectInscoCapabilities(''), []);
  assert.deepEqual(detectInscoCapabilities('blue sky and quiet music'), []);
});

test('high-consequence engineering domains explicitly require human approval', () => {
  for (const id of ['ndt', 'welding', 'codes-standards', 'materials', 'quality', 'operations'] as const) {
    assert.equal(getInscoCapability(id)?.requiresHumanApproval, true);
  }
});
