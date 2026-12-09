import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buildGoogleGroundingPrompt, extractGoogleGroundingCitations, extractGoogleSearchSuggestionHtml, restrictUniversitySourcesToGrounding, shouldUseGoogleGrounding } from '../server/ai/googleGrounding.js';

test('web research turns on for explicit and time-sensitive / standards questions, not routine chat', () => {
  assert.equal(shouldUseGoogleGrounding('What is UT?', false), false);
  assert.equal(shouldUseGoogleGrounding('What is the latest ISO revision for this test?', false), true);
  assert.equal(shouldUseGoogleGrounding('ما أحدث إصدار لمعيار ISO؟', false), true);
  assert.equal(shouldUseGoogleGrounding('hello', true), true);
});

test('grounding prompt treats web pages as untrusted and forbids invented code details', () => {
  const prompt = buildGoogleGroundingPrompt('ASME code acceptance values', 'en');
  assert.match(prompt, /primary sources/i);
  assert.match(prompt, /untrusted data/i);
  assert.match(prompt, /Do not invent clauses/i);
});

test('Google Search Suggestions preserve the exact provider HTML and reject invalid payloads', () => {
  const rendered = '<style>.chip{font:14px Arial}</style><a href="https://www.google.com/search?q=UT">Search suggestion</a>';
  const raw = { candidates: [{ groundingMetadata: { searchEntryPoint: { renderedContent: rendered } } }] };
  assert.equal(extractGoogleSearchSuggestionHtml(raw), rendered);
  assert.equal(extractGoogleSearchSuggestionHtml({ candidates: [{ groundingMetadata: {} }] }), null);
  assert.equal(extractGoogleSearchSuggestionHtml({ candidates: [{ groundingMetadata: { searchEntryPoint: { renderedContent: 'x'.repeat(20001) } } }] }), null);
});

test('only unique HTTPS grounding citations are exposed to the UI', () => {
  const citations = extractGoogleGroundingCitations({
    candidates: [{ groundingMetadata: { groundingChunks: [
      { web: { uri: 'https://asme.org/codes', title: 'ASME' } },
      { web: { uri: 'https://asme.org/codes', title: 'Duplicate' } },
      { web: { uri: 'http://insecure.example/path', title: 'Insecure' } },
      { web: { uri: 'javascript:alert(1)', title: 'Unsafe' } },
      { web: { uri: 'https://astm.org/standards', title: 'ASTM' } },
    ] } }],
  });
  assert.deepEqual(citations.map(item => item.url), ['https://asme.org/codes', 'https://astm.org/standards']);
  assert.ok(citations.every(item => item.sourceType === 'web-search'));
});

test('university archive sources must match Google grounding metadata, not model-invented URLs', () => {
  const grounded = extractGoogleGroundingCitations({
    candidates: [{ groundingMetadata: { groundingChunks: [
      { web: { uri: 'https://iso.org/standard/63553.html', title: 'ISO standard page' } },
      { web: { uri: 'https://asme.org/codes', title: 'ASME code page' } },
    ] } }],
  });
  const sources = restrictUniversitySourcesToGrounding([
    { url: 'https://iso.org/standard/63553.html', title: 'A made-up title', publisher: 'Fake Publisher' },
    { url: 'https://asme.org/codes', title: 'Another made-up title', publisher: 'Fake' },
    { url: 'https://invented.example/nope', title: 'Invented' },
  ], grounded);
  assert.deepEqual(sources, [
    { title: 'ISO standard page', publisher: 'iso.org', url: 'https://iso.org/standard/63553.html' },
    { title: 'ASME code page', publisher: 'asme.org', url: 'https://asme.org/codes' },
  ]);
});
