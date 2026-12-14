/**
 * The local brain — the requirement, stated as a test.
 *
 * "No inference-model dependency" is not a claim this repository can make by
 * removing an import: it has to be measurable. The fetch recorder permits only explicit
 * SearXNG and bibliographic searches and fails for other outbound requests.
 *
 * The rest of the file checks the answer quality the engine promises: a citation on every
 * claim, a refusal when the library has nothing, no heading presented as a fact, and the
 * same question producing the same answer twice.
 */
import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { getCorpus } from '../src/ai/corpus';
import { composeTutorAnswer } from '../src/ai/brain/compose';
import { detectIntent } from '../src/ai/brain/intent';
import { draftCopilotAnswer } from '../src/ai/brain/agents';
import { resolveAiProvider } from '../src/ai/brain/index';
import { searchLibrary } from '../src/ai/search';

// Deliberately leave stale remote settings and dummy credentials in place. Without the
// explicit opt-in flag, none of them may activate a remote AI/search dependency.
process.env.GEMINI_API_KEY = 'must-not-be-used';
process.env.API_KEY = 'must-not-be-used';
process.env.MANUS_API_KEY = 'must-not-be-used';
process.env.BRAVE_SEARCH_API_KEY = 'must-not-be-used';
process.env.AI_PROVIDER = 'auto';
delete process.env.AI_EXTERNAL_ENABLED;

const corpus = getCorpus();
const corpusIds = new Set(corpus.map(document => document.id));

test('local is the default and stale keys or AI_PROVIDER=auto cannot enable remote calls', () => {
  assert.equal(resolveAiProvider({}), 'local');
  assert.equal(resolveAiProvider({ AI_PROVIDER: 'typo' }), 'local');
  assert.equal(resolveAiProvider({ AI_PROVIDER: 'auto' }), 'local');
  assert.equal(resolveAiProvider({ AI_PROVIDER: 'gemini', GEMINI_API_KEY: 'present' }), 'local');
  assert.equal(resolveAiProvider({ AI_PROVIDER: 'manus', MANUS_API_KEY: 'present' }), 'local');
  assert.equal(resolveAiProvider({ AI_PROVIDER: 'auto', AI_EXTERNAL_ENABLED: 'true' }), 'auto');
  assert.equal(resolveAiProvider({ AI_PROVIDER: 'gemini', AI_EXTERNAL_ENABLED: 'true', GEMINI_API_KEY: 'present' }), 'gemini');
});

/* ------------------------------------------------------------------ */
/* the network sentinel                                                */
/* ------------------------------------------------------------------ */

interface Attempt {
  url: string;
}

const outbound: Attempt[] = [];
const realFetch = globalThis.fetch.bind(globalThis);

globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : String((input as Request).url);
  const local = url.startsWith('http://127.0.0.1') || url.startsWith('http://localhost');
  if (!local) {
    outbound.push({ url });
    // Only explicit SearXNG/bibliographic research requests may reach public services.
    // This test deliberately rejects every other destination, even with stale API keys set.
    if (url.startsWith('https://shrt.win/search?')) {
      return new Response(JSON.stringify({ results: [{
        title: 'SearXNG current NDT guidance',
        url: 'https://example.org/ndt-guidance',
        content: 'Current public results for NDT standard updates.',
      }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.startsWith('https://api.crossref.org/works?')) {
      return new Response(JSON.stringify({
        message: { items: [{
          DOI: '10.1234/insco.ndt.2026.001',
          title: ['Crossref NDT inspection research record'],
          author: [{ family: 'Example' }],
          'container-title': ['Journal of NDT Research'],
          'published-online': { 'date-parts': [[2026, 5, 12]] },
          URL: 'https://doi.org/10.1234/insco.ndt.2026.001',
        }] },
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.startsWith('https://api.openalex.org/works?')) {
      return new Response(JSON.stringify({
        results: [{
          doi: 'https://doi.org/10.5678/insco.materials.2025.002',
          title: 'OpenAlex materials engineering research record',
          publication_year: 2025,
          publication_date: '2025-11-03',
          authorships: [{ author: { display_name: 'Sample Researcher' } }],
          primary_location: {
            landing_page_url: 'https://example.org/openalex/insco-materials',
            source: { display_name: 'Materials Research Journal' },
          },
        }],
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    throw new Error(`Unexpected outbound request in local mode: ${url}`);
  }
  return realFetch(input as RequestInfo, init);
}) as typeof fetch;

const handler = (await import('../api/ai.ts')).default;
let server: Server;
let base = '';

before(async () => {
  server = createServer(handler as never);
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  globalThis.fetch = realFetch;
  server.closeAllConnections?.();
  await new Promise<void>(resolve => server.close(() => resolve()));
});

async function post(path: string, body: unknown) {
  const response = await realFetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return response;
}

/* ------------------------------------------------------------------ */
/* 1. zero dependence                                                  */
/* ------------------------------------------------------------------ */

test('local inference stays isolated while explicit public research retrieves scholarly links', async () => {
  outbound.length = 0;

  const tutor = await post('/api/ai/tutor', {
    messages: [{ role: 'user', content: 'اشرح مبدأ TOFD' }],
    language: 'ar',
  });
  assert.equal(tutor.status, 200);
  const tutorText = await tutor.text();
  assert.match(tutorText, /"type":"delta"/);
  assert.match(tutorText, /"selfAwareness":/);
  assert.equal(outbound.length, 0, 'ordinary local tutoring must not contact public search');

  // Explicit research may retrieve public bibliographic metadata without enabling remote inference.
  const research = await post('/api/ai/tutor', {
    messages: [{ role: 'user', content: 'ابحث عن أحدث دراسة علمية في NDT باستخدام المصطلح QWERTYZX' }],
    language: 'ar',
  });
  assert.equal(research.status, 200);
  const researchText = await research.text();
  assert.match(researchText, /"model":"insco-local-1"/);
  assert.match(researchText, /Crossref NDT inspection research record/);
  assert.match(researchText, /OpenAlex materials engineering research record/);
  assert.match(researchText, /https:\/\/doi\.org\/10\.1234\/insco\.ndt\.2026\.001/);
  assert.equal(outbound.length, 2, 'only the two fixed scholarly indexes may be queried');

  const copilot = await post('/api/ai/agent/user-copilot', {
    message: 'ما الفرق بين PAUT و TOFD؟',
    language: 'ar',
    mode: 'assistant',
  });
  assert.equal(copilot.status, 200);
  assert.equal((await copilot.json() as { selfAwareness?: { engine?: { id?: string } } }).selfAwareness?.engine?.id, 'insco-local-1');

  const community = await post('/api/ai/community/assist', {
    action: 'enhance_post',
    language: 'ar',
    ndtMethod: 'PAUT',
    title: 'ملاحظة ميدانية',
    body: 'لاحظنا اختلافاً في قراءة السماكة على وصلة أنبوب سميك.',
  });
  assert.equal(community.status, 200);
  assert.equal((await community.json() as { selfAwareness?: { engine?: { id?: string } } }).selfAwareness?.engine?.id, 'insco-local-1');

  const manager = await post('/api/ai/agent/site-manager', {
    language: 'ar',
    mode: 'executive_audit',
    telemetry: { totalRequests: 12, newRequests: 3, urgentRequests: 1, totalCompanies: 4, activeTestingCompanies: 2 },
  });
  assert.equal(manager.status, 200);
  assert.equal((await manager.json() as { selfAwareness?: { engine?: { id?: string } } }).selfAwareness?.engine?.id, 'insco-local-1');

  const feedback = await post('/api/ai/feedback', {
    rating: 'helpful',
    citationIds: [corpus[0].id],
    feedbackId: 'local-brain-feedback-event-0001',
  });
  assert.equal(feedback.status, 202);
  assert.equal((await feedback.json() as { accepted?: boolean }).accepted, true);

  const learnedStatus = await realFetch(`${base}/api/ai/learning/status`);
  assert.equal(learnedStatus.status, 200);
  const learned = await learnedStatus.json() as { feedbackVotes: number; documentsAdjusted: number };
  assert.ok(learned.feedbackVotes >= 1);
  assert.ok(learned.documentsAdjusted >= 1);

  const aggregateFeedback = await post('/api/ai/learning/feedback', {
    agent: 'tutor', rating: 'not_helpful', category: 'clarity', consent: true,
    prompt: 'PRIVATE QUESTION MUST NOT BE STORED', answer: 'PRIVATE ANSWER MUST NOT BE STORED',
  });
  assert.equal(aggregateFeedback.status, 202);
  const aggregateStatus = await realFetch(`${base}/api/ai/learning/status`);
  const aggregateReport = await aggregateStatus.json() as { feedbackVotes: number; documentsAdjusted: number; totalRatings: number; byAgent: { tutor: { notHelpful: number } } };
  assert.ok(aggregateReport.totalRatings >= 1);
  assert.ok(aggregateReport.byAgent.tutor.notHelpful >= 1);
  assert.ok(aggregateReport.feedbackVotes >= 1, 'the existing public-citation feedback counters remain available');

  const rejectedFeedback = await post('/api/ai/feedback', {
    rating: 'helpful',
    citationIds: ['drive:private-file#p1'],
    feedbackId: 'local-brain-feedback-event-0002',
  });
  assert.equal(rejectedFeedback.status, 400);

  const streamingAgent = await post('/api/ai/agent/chatgpt-stream', { message: 'Explain PAUT', language: 'en', mode: 'auto' });
  assert.equal(streamingAgent.status, 200);
  const streamingText = await streamingAgent.text();
  assert.match(streamingText, /event: token/);
  assert.match(streamingText, /PAUT/);
  assert.match(streamingText, /insco-local-1/);

  const liveWorkspaceSearch = await post('/api/ai/agent/chatgpt-stream', {
    message: 'Find the latest NDT standard updates',
    language: 'en',
    mode: 'web_search',
  });
  assert.equal(liveWorkspaceSearch.status, 200);
  const liveSearchText = await liveWorkspaceSearch.text();
  assert.match(liveSearchText, /SearXNG current NDT guidance/);
  assert.match(liveSearchText, /https:\/\/example\.org\/ndt-guidance/);
  assert.match(liveSearchText, /searxng-search/);

  const visionWorkspace = await post('/api/ai/agent/chatgpt-stream', {
    message: 'Analyse this radiograph',
    language: 'en',
    mode: 'vision_ndt',
    attachments: [{ id: 'image-1', name: 'film.png', mimeType: 'image/png', kind: 'image', sizeBytes: 8, dataBase64: 'aGVsbG8=' }],
  });
  assert.equal(visionWorkspace.status, 503);
  assert.equal((await visionWorkspace.json() as { error?: { code?: string } }).error?.code, 'local_capability_unavailable');

  const canvasWorkspace = await post('/api/ai/agent/chatgpt-stream', {
    message: 'Create an interactive Canvas report',
    language: 'en',
    mode: 'canvas',
  });
  assert.equal(canvasWorkspace.status, 503);
  assert.equal((await canvasWorkspace.json() as { error?: { code?: string } }).error?.code, 'local_capability_unavailable');

  const codeWorkspace = await post('/api/ai/agent/chatgpt-stream', {
    message: 'Generate a complete React application from scratch',
    language: 'en',
    mode: 'code_analyst',
  });
  assert.equal(codeWorkspace.status, 503);
  assert.equal((await codeWorkspace.json() as { error?: { code?: string } }).error?.code, 'local_code_generation_unavailable');

  const webSearch = await post('/api/ai/research/search', { query: 'PAUT latest research' });
  assert.equal(webSearch.status, 200);
  const webResults = await webSearch.json() as {
    externalResearch?: boolean;
    externalInference?: boolean;
    localOnly?: boolean;
    providers?: string[];
    sources?: Array<{ url: string; provider?: string }>;
  };
  assert.equal(webResults.externalResearch, true);
  assert.equal(webResults.externalInference, false);
  assert.equal(webResults.localOnly, true);
  assert.ok(webResults.providers?.includes('crossref'));
  assert.ok(webResults.providers?.includes('openalex'));
  assert.ok(webResults.sources?.some(source => source.url.includes('10.1234/insco.ndt.2026.001')));

  assert.equal(outbound.length, 5, 'only explicit SearXNG and bibliographic searches may leave the server');
  assert.ok(outbound.every(item =>
    item.url.startsWith('https://shrt.win/search?') ||
    item.url.startsWith('https://api.crossref.org/works?') ||
    item.url.startsWith('https://api.openalex.org/works?')
  ));
});

test('the status route says plainly that nothing external is involved', async () => {
  const response = await realFetch(`${base}/api/ai/status`);
  const body = (await response.json()) as {
    provider?: string;
    external?: boolean;
    configured: boolean;
    brain?: { model: string; documents: number };
    fallbackAvailable?: boolean;
    keyShape?: unknown;
    selfAwareness?: { integrations?: { geminiConfigured?: boolean; googleSearchGroundingConfigured?: boolean; manusFallbackConfigured?: boolean; braveSearchConfigured?: boolean } };
  };
  assert.equal(body.provider, 'local');
  assert.equal(body.external, false);
  assert.equal(body.fallbackAvailable, false);
  assert.equal(body.configured, true);
  assert.equal(body.brain?.model, 'insco-local-1');
  assert.equal(body.brain?.documents, corpus.length);
  assert.equal(body.keyShape, undefined, 'dormant keys must not be reflected as active configuration');
  assert.equal(body.selfAwareness?.integrations?.geminiConfigured, false);
  assert.equal(body.selfAwareness?.integrations?.googleSearchGroundingConfigured, false);
  assert.equal(body.selfAwareness?.integrations?.manusFallbackConfigured, false);
  assert.equal(body.selfAwareness?.integrations?.braveSearchConfigured, false);
});

test('the awareness endpoint reports a local engine and ignores dormant remote credentials', async () => {
  const response = await realFetch(`${base}/api/ai/awareness`);
  assert.equal(response.status, 200);
  const body = await response.json() as {
    selfAwareness: {
      engine: { id: string; nature: string; sentienceClaim: boolean };
      routing: { selectedProvider: string; localFirst: boolean };
      integrations: { geminiConfigured: boolean; googleSearchGroundingConfigured: boolean; manusFallbackConfigured: boolean; braveSearchConfigured: boolean; privateDrive: string };
      capabilities: Array<{ id: string; requiresHumanApproval: boolean }>;
      limitations: string[];
    };
  };
  assert.equal(body.selfAwareness.engine.id, 'insco-local-1');
  assert.equal(body.selfAwareness.engine.nature, 'deterministic-retrieval-and-rules');
  assert.equal(body.selfAwareness.engine.sentienceClaim, false);
  assert.equal(body.selfAwareness.routing.selectedProvider, 'local');
  assert.equal(body.selfAwareness.routing.localFirst, true);
  assert.equal(body.selfAwareness.integrations.geminiConfigured, false);
  assert.equal(body.selfAwareness.integrations.googleSearchGroundingConfigured, false);
  assert.equal(body.selfAwareness.integrations.manusFallbackConfigured, false);
  assert.equal(body.selfAwareness.integrations.braveSearchConfigured, false);
  assert.equal(body.selfAwareness.integrations.privateDrive, 'authenticated-request-only');
  assert.ok(body.selfAwareness.capabilities.some(capability => capability.id === 'ndt' && capability.requiresHumanApproval));
  assert.ok(body.selfAwareness.limitations.some(limit => limit.includes('does not self-train')));
  assert.doesNotMatch(JSON.stringify(body), /GEMINI_API_KEY|MANUS_API_KEY|AIza[0-9A-Za-z_-]{10,}/);
});

test('the GET self-test composes an answer for anyone who types the URL', async () => {
  const response = await realFetch(`${base}/api/ai/selftest?mode=compare&q=${encodeURIComponent('ما الفرق بين PAUT و TOFD؟')}`);
  assert.equal(response.status, 200);
  const body = (await response.json()) as {
    engine: string;
    external: boolean;
    answer: string;
    usedIds: string[];
    confident: boolean;
    selfAwareness?: { engine?: { id?: string }; routing?: { selectedProvider?: string } };
  };
  assert.equal(body.engine, 'insco-local-1');
  assert.equal(body.external, false);
  assert.equal(body.selfAwareness?.engine?.id, 'insco-local-1');
  assert.equal(body.selfAwareness?.routing?.selectedProvider, 'local');
  assert.equal(body.confident, true);
  assert.ok(body.usedIds.length >= 2);
  for (const id of body.usedIds) assert.ok(corpusIds.has(id));
  assert.match(body.answer, /PAUT/);
  assert.match(body.answer, /غير مراجَعة فنيًا/, 'the public self-test must not present academy fallback material as approved');
});

/* ------------------------------------------------------------------ */
/* 2. the tutor answer                                                 */
/* ------------------------------------------------------------------ */

test('the tutor answer quotes the corpus and cites every claim', async () => {
  const response = await post('/api/ai/tutor', {
    messages: [{ role: 'user', content: 'اشرح مبدأ TOFD' }],
    language: 'ar',
  });
  const text = await response.text();
  const deltas = [...text.matchAll(/"type":"delta","text":"((?:[^"\\]|\\.)*)"/g)].map(match =>
    JSON.parse(`"${match[1]}"`) as string
  );
  const answer = deltas.join('');
  assert.ok(answer.length > 120, 'a real answer, not a one-liner');
  const cited = [...answer.matchAll(/\[([a-z0-9-]+#[\w-]+)\]/g)].map(match => match[1]);
  assert.ok(cited.length >= 2, 'at least two passage ids');
  for (const id of cited) assert.ok(corpusIds.has(id), `${id} must be a real corpus id`);
  assert.match(answer, /ليست قراراً هندسياً|study material/i, 'the limits of the material are stated');
});

test('a question the library cannot answer is refused, not improvised', async () => {
  const response = await post('/api/ai/tutor', {
    // Keep the query outside the automatic current-information research path: this test
    // verifies a local-library miss, not the separately tested live-search response.
    messages: [{ role: 'user', content: 'ما سعر XYZ؟' }],
    language: 'ar',
  });
  const text = await response.text();
  assert.match(text, /لا توجد مقاطع مطابقة|لا توجد مادة مطابقة/);
  assert.equal(/"[a-z0-9-]+#[\w-]+"/.test(text), false, 'no citation is invented');
});

test('a label ending in a colon is never presented as an answer', () => {
  const hits = searchLibrary('اشرح مبدأ TOFD', { limit: 5 }).hits;
  const answer = composeTutorAnswer({ question: 'اشرح مبدأ TOFD', hits, language: 'ar', mode: 'explain' });
  assert.ok(answer);
  for (const line of answer!.text.split('\n')) {
    if (!line.startsWith('- ')) continue;
    assert.equal(/[:：]\s*\[/.test(line), false, `a heading became a bullet: ${line}`);
  }
});

test('method-selection questions never inherit an incidental passage as a confident tutor answer', async () => {
  const question = 'اختر طريقة فحص لحام بها عيب داخلي وكيف أوثق الاختيار';
  const intent = detectIntent(question);
  assert.equal(intent.intent, 'selector');

  const hits = searchLibrary(question, { limit: 5 }).hits;
  assert.equal(
    composeTutorAnswer({ question, hits, language: 'ar', mode: 'explain' }),
    null,
    'a top-ranked repair passage is not evidence for an NDT method recommendation'
  );

  const selftest = await realFetch(`${base}/api/ai/selftest?q=${encodeURIComponent(question)}&lang=ar&mode=explain`);
  const selftestBody = (await selftest.json()) as { confident: boolean; answer: string; usedIds: string[] };
  assert.equal(selftestBody.confident, false);
  assert.deepEqual(selftestBody.usedIds, []);
  assert.match(selftestBody.answer, /لا توجد مادة مطابقة|لا توجد مقاطع مطابقة/);
});

test('a comparison names each method and attributes sentences to the right one', () => {
  const question = 'ما الفرق بين PAUT و TOFD؟';
  const hits = searchLibrary(question, { limit: 6 }).hits;
  const answer = composeTutorAnswer({ question, hits, language: 'ar', mode: 'compare' });
  assert.ok(answer);
  assert.match(answer!.text, /PAUT:/);
  assert.match(answer!.text, /TOFD:/);
  const intent = detectIntent(question);
  assert.equal(intent.comparing, true);
  assert.deepEqual(
    intent.methods.map(method => method.code).sort(),
    ['PAUT', 'TOFD']
  );
});

test('asking a code question never invents an acceptance value', () => {
  const question = 'ما هو بند القبول في ASME؟';
  const hits = searchLibrary(question, { limit: 6 }).hits;
  const answer = composeTutorAnswer({ question, hits, language: 'ar', mode: 'code' });
  assert.ok(answer);
  assert.match(answer!.text, /ليس قرار قبول|ليست قرار قبول/);
});

test('the same question produces the same answer twice', async () => {
  const ask = async () => {
    const response = await post('/api/ai/tutor', {
      messages: [{ role: 'user', content: 'ما هي المعالجة الحرارية PWHT؟' }],
      language: 'ar',
    });
    return response.text();
  };
  const first = await ask();
  const second = await ask();
  const strip = (value: string) => value.replace(/"elapsedMs":\d+/g, '"elapsedMs":0');
  assert.equal(strip(first), strip(second), 'a deterministic engine has no sampling noise');
});

/* ------------------------------------------------------------------ */
/* 3. the copilot                                                      */
/* ------------------------------------------------------------------ */

test('the copilot answers, drafts and summarises without a model', () => {
  const library = searchLibrary('PAUT', { limit: 5 }).hits;

  const plain = draftCopilotAnswer({
    message: 'اشرح مبدأ TOFD',
    mode: 'assistant',
    language: 'ar',
    hits: searchLibrary('اشرح مبدأ TOFD', { limit: 5 }).hits,
  });
  assert.ok(plain.reply.includes('['), 'a grounded reply carries citations');
  assert.ok(plain.suggestedActions.length >= 1);

  const draft = draftCopilotAnswer({
    message: 'اكتب منشوراً عن تجربة فحص PAUT للحامات السميكة',
    mode: 'draft_post',
    language: 'ar',
    hits: library,
  });
  assert.ok(draft.draftPost, 'draft_post must produce a draft');
  assert.equal(draft.draftPost?.ndtMethod, 'PAUT');
  assert.ok((draft.draftPost?.body.length ?? 0) > 80);
  assert.ok(draft.suggestedActions.some(action => action.actionType === 'apply_post_draft'));

  const summary = draftCopilotAnswer({
    message: 'لخص لي المنشورات',
    mode: 'summarize_feed',
    language: 'ar',
    context: {
      feedPreview: [
        { id: 'p1', title: 'PAUT على لحامات سميكة', ndtMethod: 'PAUT', excerpt: '' },
        { id: 'p2', title: 'PWHT بعد اللحام', ndtMethod: 'PWHT', excerpt: '' },
      ],
    },
    hits: [],
  });
  assert.match(summary.reply, /2 منشورات/);
  assert.match(summary.reply, /PAUT/);

  const quote = draftCopilotAnswer({ message: 'عايز عرض سعر', mode: 'rfq_draft', language: 'ar', hits: [] });
  assert.match(quote.reply, /نطاق العمل/);
  assert.ok(quote.suggestedActions.some(action => action.actionType === 'open_rfq'));

  const nothing = draftCopilotAnswer({
    message: 'zzzz qqqq غير موجود',
    mode: 'assistant',
    language: 'ar',
    hits: [],
  });
  assert.match(nothing.reply, /لم أجد في مكتبة إنسكو/);
});

test('the copilot does not guess an NDT method from broad keywords', async () => {
  for (const message of [
    'اختر طريقة فحص لحام بها عيب داخلي وكيف أوثق الاختيار',
    'كيف أفحص شقاً سطحياً في قطعة حديدية؟',
  ]) {
    const response = await post('/api/ai/agent/user-copilot', {
      message,
      mode: 'assistant',
      language: 'ar',
    });
    assert.equal(response.status, 200);
    const body = (await response.json()) as { reply: string; model: string };
    assert.equal(body.model, 'insco-local-1');
    assert.match(body.reply, /لا أستطيع ترشيح طريقة فحص/);
    assert.match(body.reply, /إجراء الفحص المعتمد/);
    assert.match(body.reply, /السمك|هندستها/);
    assert.doesNotMatch(body.reply, /المرشح من جدول الاختيار|UT.*RT|RT.*UT|PT.*MT|MT.*PT/);
  }
});

test('the improve mode keeps the reader’s own draft', () => {
  const answer = draftCopilotAnswer({
    message: 'حسّن المنشور',
    mode: 'improve_post',
    language: 'ar',
    hits: [],
    context: { postDraftTitle: 'عنواني', postDraftBody: 'لحام أنبوب 12 بوصة، سماكة 18 مم، فحص PAUT.' },
  });
  assert.equal(answer.draftPost?.title, 'عنواني');
  assert.match(answer.draftPost?.body ?? '', /12 بوصة/, 'the original text survives');
});

/* ------------------------------------------------------------------ */
/* 4. the site manager                                                 */
/* ------------------------------------------------------------------ */

test('the operations audit is arithmetic over the snapshot', async () => {
  const response = await post('/api/ai/agent/site-manager', {
    language: 'ar',
    mode: 'executive_audit',
    telemetry: {
      totalRequests: 12,
      newRequests: 3,
      urgentRequests: 2,
      totalCompanies: 4,
      activeTestingCompanies: 2,
      pendingAccounts: 1,
      geofenceAlertCount: 1,
      recentGeofenceAlerts: [
        { employeeName: 'أحمد', companyCode: 'INSCO-01', distanceMeters: 850, radiusMeters: 300, timestampIso: '2026-11-24T08:00:00Z' },
      ],
      communityPostsCount: 7,
      communityMembersCount: 40,
      opportunitiesCount: 2,
      recentPosts: [
        { id: 'p1', title: 'منشور', ndtMethod: 'UT', postType: 'technical_case', authorOrg: 'INSCO', excerpt: '', aiModerationStatus: 'pending' },
        { id: 'p2', title: 'منشور ٢', ndtMethod: 'RT', postType: 'technical_case', authorOrg: 'INSCO', excerpt: '', aiModerationStatus: 'approved' },
      ],
    },
  });
  assert.equal(response.status, 200);
  const body = (await response.json()) as {
    summary: string;
    healthStatus: string;
    priorityActions: Array<{ actionType: string; severity: string }>;
    flaggedPostIds: string[];
    announcementDraft?: { title: string };
  };
  assert.equal(body.healthStatus, 'ACTION_REQUIRED');
  assert.match(body.summary, /12 طلباً/);
  assert.match(body.summary, /2 عاجل/);
  assert.ok(body.priorityActions.some(action => action.actionType === 'open_requests' && action.severity === 'high'));
  assert.ok(body.priorityActions.some(action => action.actionType === 'open_timeclock'));
  assert.deepEqual(body.flaggedPostIds, ['p1'], 'only the unapproved post is flagged');
  assert.ok(body.announcementDraft, 'an action-required state drafts the update');
});

test('a quiet platform is reported as stable, not dressed up as an incident', async () => {
  const response = await post('/api/ai/agent/site-manager', {
    language: 'en',
    mode: 'executive_audit',
    telemetry: { totalRequests: 5, totalCompanies: 3, activeTestingCompanies: 3 },
  });
  const body = (await response.json()) as { healthStatus: string; priorityActions: unknown[] };
  assert.equal(body.healthStatus, 'OPTIMAL');
  assert.deepEqual(body.priorityActions, []);
});

/* ------------------------------------------------------------------ */
/* 5. community assist                                                 */
/* ------------------------------------------------------------------ */

test('community assist polishes, summarises and quotes — without inventing', async () => {
  const base = {
    language: 'ar',
    ndtMethod: 'PAUT',
    title: 'ملاحظة',
    body: 'اختلاف في قراءة السماكة على وصلة سميكة. المفتش راجع المعايرة ثم أعاد المسح.',
  };

  const enhance = (await (await post('/api/ai/community/assist', { ...base, action: 'enhance_post' })).json()) as {
    body?: string;
    tags?: string[];
    reply: string;
  };
  assert.ok(enhance.body && enhance.body.length > base.body.length);
  assert.ok(enhance.tags?.includes('PAUT'));

  const summary = (await (await post('/api/ai/community/assist', { ...base, action: 'summarize_post' })).json()) as {
    reply: string;
  };
  assert.match(summary.reply, /ملخص المنشور/);

  const check = (await (await post('/api/ai/community/assist', { ...base, action: 'code_check' })).json()) as {
    reply: string;
  };
  assert.match(check.reply, /لا تذكر مادة المكتبة|ما ورد في المادة/);
});
