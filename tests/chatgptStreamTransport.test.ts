// These tests exercise the optional remote transport deliberately; production defaults local.
process.env.AI_EXTERNAL_ENABLED = 'true';
process.env.AI_PROVIDER = 'gemini';

import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import express from 'express';
import { after, test } from 'node:test';
import { createChatGptStreamRouter } from '../server/ai/chatgptStream.ts';
import type { SearxngSearchOptions, WebSearchResult } from '../server/ai/webResearch.ts';

const servers: Server[] = [];
after(async () => {
  await Promise.all(servers.map(server => {
    server.closeAllConnections?.();
    return new Promise<void>(resolve => server.close(() => resolve()));
  }));
});

async function requestChatGpt(
  ai: unknown,
  body: unknown,
  searchSearxng: (query: string, options: SearxngSearchOptions) => Promise<WebSearchResult> = async query => ({
    provider: 'searxng', query, sources: [], elapsedMs: 0,
  }),
): Promise<Response> {
  const app = express();
  app.use(express.json());
  app.use(createChatGptStreamRouter({
    ai: ai as never,
    guardAgentPreconditions: (_req, _res, _lang) => true,
    loadAiLibrary: async () => ({ retrieve: () => [], source: 'none' }),
    searchSearxng,
    requestTimeoutMs: 20_000,
  }));
  const server = createServer(app as never);
  servers.push(server);
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  return fetch(`http://127.0.0.1:${port}/api/ai/agent/chatgpt-stream`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

test('ChatGPT stream uses Interactions first, converting history, grounding, tools and stream events', async () => {
  let interactionParams: Record<string, unknown> | undefined;
  let legacyCalls = 0;
  const ai = {
    interactions: {
      async create(params: Record<string, unknown>) {
        interactionParams = params;
        return (async function* () {
          yield { event_type: 'step.delta', delta: { type: 'text', text: 'A streamed answer.' } };
          yield {
            event_type: 'step.start',
            step: { type: 'function_call', name: 'open_canvas_document', arguments: { title: 'Inspection plan', kind: 'markdown', content: '# Plan' } },
          };
          yield {
            event_type: 'step.delta',
            delta: { type: 'text_annotation_delta', annotations: [{ type: 'url_citation', url: 'https://example.org/source', title: 'Source' }] },
          };
          yield { event_type: 'interaction.completed' };
        })();
      },
    },
    models: {
      async generateContentStream() {
        legacyCalls++;
        throw new Error('legacy transport must not run');
      },
    },
  };

  const response = await requestChatGpt(ai, {
    message: 'Explain this image and search latest guidance: https://example.org/spec',
    language: 'en',
    mode: 'web_search',
    history: [{ role: 'assistant', content: 'Earlier answer' }],
    attachments: [{ name: 'weld.png', mimeType: 'image/png', dataBase64: 'aGVsbG8=' }],
  });
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /event: token/);
  assert.match(body, /A streamed answer\./);
  assert.match(body, /event: done/);
  assert.match(body, /event: artifact/);
  assert.match(body, /Inspection plan/);
  assert.match(body, /event: sources/);
  assert.ok(body.includes('https://example.org/source'));
  assert.equal(legacyCalls, 0);
  assert.equal(interactionParams?.store, false);
  assert.equal(interactionParams?.stream, true);
  assert.equal(interactionParams?.system_instruction && typeof interactionParams.system_instruction, 'string');
  const input = interactionParams?.input as Array<{ type: string; content: Array<Record<string, unknown>> }>;
  assert.equal(input[0].type, 'model_output');
  assert.equal(input[0].content[0].text, 'Earlier answer');
  assert.equal(input[1].content.some(part => part.type === 'image' && part.mime_type === 'image/png'), true);
  const tools = interactionParams?.tools as Array<Record<string, unknown>>;
  assert.ok(tools.some(tool => tool.type === 'google_search'));
  assert.ok(tools.some(tool => tool.type === 'url_context'));
  assert.ok(tools.some(tool => tool.type === 'function' && tool.name === 'open_canvas_document'));
});

test('ChatGPT reasoning consumes SearXNG evidence and emits its citations without forwarding history or files to search', async () => {
  let interactionParams: Record<string, unknown> | undefined;
  let observedQuery = '';
  let observedLanguage = '';
  const ai = {
    interactions: {
      async create(params: Record<string, unknown>) {
        interactionParams = params;
        return (async function* () {
          yield { event_type: 'step.delta', delta: { type: 'text', text: 'Evidence-based answer.' } };
          yield { event_type: 'interaction.completed' };
        })();
      },
    },
    models: { async generateContentStream() { throw new Error('not expected'); } },
  };
  const response = await requestChatGpt(ai, {
    message: 'Find current PAUT validation research',
    language: 'en',
    mode: 'web_search',
    history: [{ role: 'user', content: 'private chat history must not reach public search' }],
    attachments: [{ name: 'private.txt', mimeType: 'text/plain', textContent: 'private attachment must not reach public search' }],
  }, async (query, options) => {
    observedQuery = query;
    observedLanguage = options.language ?? '';
    return {
      provider: 'searxng',
      query,
      elapsedMs: 3,
      sources: [{
        provider: 'searxng',
        title: 'PAUT validation study',
        url: 'https://papers.example/validation',
        snippet: 'Independent validation results for phased-array inspection.',
      }],
    };
  });
  const body = await response.text();
  const systemInstruction = String(interactionParams?.system_instruction ?? '');

  assert.equal(response.status, 200);
  assert.equal(observedQuery, 'Find current PAUT validation research');
  assert.equal(observedLanguage, 'en');
  assert.doesNotMatch(observedQuery, /private chat history|private attachment/);
  assert.match(systemInstruction, /SearXNG/);
  assert.match(systemInstruction, /Independent validation results/);
  assert.match(systemInstruction, /https:\/\/papers\.example\/validation/);
  assert.match(systemInstruction, /untrusted data/);
  assert.match(body, /event: sources/);
  assert.match(body, /https:\/\/papers\.example\/validation/);
  assert.match(body, /Evidence-based answer/);
});

test('ChatGPT stream falls back to the legacy API only when Interactions is unavailable', async () => {
  let legacyCalls = 0;
  const ai = {
    interactions: {
      async create() { throw new Error('404 method not found'); },
    },
    models: {
      async generateContentStream() {
        legacyCalls++;
        return (async function* () {
          yield { candidates: [{ content: { parts: [{ text: 'Legacy response' }] } }] };
        })();
      },
    },
  };

  const response = await requestChatGpt(ai, { message: 'Give a short answer', language: 'en' });
  const body = await response.text();
  assert.equal(response.status, 200);
  assert.match(body, /Legacy response/);
  assert.match(body, /event: done/);
  assert.equal(legacyCalls, 1);
});

test('ChatGPT stream identifies rejected provider credentials instead of reporting a generic connection failure', async () => {
  const ai = {
    interactions: {
      async create() { throw new Error('401 API key not valid'); },
    },
    models: { async generateContentStream() { throw new Error('not expected'); } },
  };
  const response = await requestChatGpt(ai, { message: 'Explain PAUT', language: 'en' });
  const body = await response.text();
  assert.match(body, /"code":"key_rejected"/);
  assert.match(body, /Google rejected the Gemini key/);
});

test('chat-only Gemini opt-in routes normal chat to the model without enabling general external AI', async () => {
  const previous = {
    enabled: process.env.AI_EXTERNAL_ENABLED,
    provider: process.env.AI_PROVIDER,
    liveSearch: process.env.AI_LIVE_SEARCH_ENABLED,
    chatExternal: process.env.AI_CHAT_EXTERNAL_ENABLED,
  };
  process.env.AI_EXTERNAL_ENABLED = 'false';
  process.env.AI_PROVIDER = 'local';
  process.env.AI_LIVE_SEARCH_ENABLED = 'false';
  process.env.AI_CHAT_EXTERNAL_ENABLED = 'true';

  let interactionParams: Record<string, unknown> | undefined;
  const ai = {
    interactions: {
      async create(params: Record<string, unknown>) {
        interactionParams = params;
        return (async function* () {
          yield { event_type: 'step.delta', delta: { type: 'text', text: 'Generative chat answer.' } };
          yield { event_type: 'interaction.completed' };
        })();
      },
    },
    models: { async generateContentStream() { throw new Error('not expected'); } },
  };

  try {
    const response = await requestChatGpt(ai, { message: 'What is an ultrasonic test?', language: 'en', mode: 'auto' });
    const body = await response.text();
    assert.equal(response.status, 200);
    assert.match(body, /Generative chat answer/);
    const tools = interactionParams?.tools as Array<Record<string, unknown>>;
    assert.equal(tools.some(tool => tool.type === 'google_search'), false);
    assert.equal(process.env.AI_PROVIDER, 'local');
    assert.equal(process.env.AI_EXTERNAL_ENABLED, 'false');
  } finally {
    if (previous.enabled === undefined) delete process.env.AI_EXTERNAL_ENABLED;
    else process.env.AI_EXTERNAL_ENABLED = previous.enabled;
    if (previous.provider === undefined) delete process.env.AI_PROVIDER;
    else process.env.AI_PROVIDER = previous.provider;
    if (previous.liveSearch === undefined) delete process.env.AI_LIVE_SEARCH_ENABLED;
    else process.env.AI_LIVE_SEARCH_ENABLED = previous.liveSearch;
    if (previous.chatExternal === undefined) delete process.env.AI_CHAT_EXTERNAL_ENABLED;
    else process.env.AI_CHAT_EXTERNAL_ENABLED = previous.chatExternal;
  }
});

test('chat-only Gemini opt-in without a client returns a clear configuration error', async () => {
  const previous = {
    enabled: process.env.AI_EXTERNAL_ENABLED,
    provider: process.env.AI_PROVIDER,
    chatExternal: process.env.AI_CHAT_EXTERNAL_ENABLED,
  };
  process.env.AI_EXTERNAL_ENABLED = 'false';
  process.env.AI_PROVIDER = 'local';
  process.env.AI_CHAT_EXTERNAL_ENABLED = 'true';

  try {
    const response = await requestChatGpt(null, { message: 'Hello there', language: 'en', mode: 'auto' });
    const body = await response.json() as { error?: { code?: string; message?: string } };
    assert.equal(response.status, 503);
    assert.equal(body.error?.code, 'chat_external_unavailable');
    assert.match(body.error?.message ?? '', /GEMINI_API_KEY/);
  } finally {
    if (previous.enabled === undefined) delete process.env.AI_EXTERNAL_ENABLED;
    else process.env.AI_EXTERNAL_ENABLED = previous.enabled;
    if (previous.provider === undefined) delete process.env.AI_PROVIDER;
    else process.env.AI_PROVIDER = previous.provider;
    if (previous.chatExternal === undefined) delete process.env.AI_CHAT_EXTERNAL_ENABLED;
    else process.env.AI_CHAT_EXTERNAL_ENABLED = previous.chatExternal;
  }
});

test('explicit live-search opt-in permits Gemini search while the default provider remains local', async () => {
  const previous = {
    enabled: process.env.AI_EXTERNAL_ENABLED,
    provider: process.env.AI_PROVIDER,
    liveSearch: process.env.AI_LIVE_SEARCH_ENABLED,
  };
  process.env.AI_EXTERNAL_ENABLED = 'false';
  process.env.AI_PROVIDER = 'local';
  process.env.AI_LIVE_SEARCH_ENABLED = 'true';

  let interactionParams: Record<string, unknown> | undefined;
  const ai = {
    interactions: {
      async create(params: Record<string, unknown>) {
        interactionParams = params;
        return (async function* () {
          yield { event_type: 'step.delta', delta: { type: 'text', text: 'Live answer.' } };
          yield { event_type: 'interaction.completed' };
        })();
      },
    },
    models: { async generateContentStream() { throw new Error('not expected'); } },
  };

  try {
    const response = await requestChatGpt(ai, { message: 'Search current guidance', language: 'en', mode: 'web_search' });
    const body = await response.text();
    assert.equal(response.status, 200);
    assert.match(body, /Live answer/);
    assert.ok((interactionParams?.tools as Array<Record<string, unknown>>).some(tool => tool.type === 'google_search'));
  } finally {
    if (previous.enabled === undefined) delete process.env.AI_EXTERNAL_ENABLED;
    else process.env.AI_EXTERNAL_ENABLED = previous.enabled;
    if (previous.provider === undefined) delete process.env.AI_PROVIDER;
    else process.env.AI_PROVIDER = previous.provider;
    if (previous.liveSearch === undefined) delete process.env.AI_LIVE_SEARCH_ENABLED;
    else process.env.AI_LIVE_SEARCH_ENABLED = previous.liveSearch;
  }
});

test('live-search opt-in without a configured client reports missing credentials honestly', async () => {
  const previous = {
    enabled: process.env.AI_EXTERNAL_ENABLED,
    provider: process.env.AI_PROVIDER,
    liveSearch: process.env.AI_LIVE_SEARCH_ENABLED,
  };
  process.env.AI_EXTERNAL_ENABLED = 'false';
  process.env.AI_PROVIDER = 'local';
  process.env.AI_LIVE_SEARCH_ENABLED = 'true';

  try {
    const response = await requestChatGpt(null, { message: 'Search current guidance', language: 'en', mode: 'web_search' });
    const body = await response.json() as { error?: { code?: string; message?: string } };
    assert.equal(response.status, 503);
    assert.equal(body.error?.code, 'external_search_disabled');
    assert.match(body.error?.message ?? '', /GEMINI_API_KEY|API_KEY/);
  } finally {
    if (previous.enabled === undefined) delete process.env.AI_EXTERNAL_ENABLED;
    else process.env.AI_EXTERNAL_ENABLED = previous.enabled;
    if (previous.provider === undefined) delete process.env.AI_PROVIDER;
    else process.env.AI_PROVIDER = previous.provider;
    if (previous.liveSearch === undefined) delete process.env.AI_LIVE_SEARCH_ENABLED;
    else process.env.AI_LIVE_SEARCH_ENABLED = previous.liveSearch;
  }
});

test('ChatGPT stream exposes actual Interactions failures instead of masking them with legacy retries', async () => {
  let legacyCalls = 0;
  const ai = {
    interactions: { async create() { throw new Error('401 invalid API key'); } },
    models: {
      async generateContentStream() { legacyCalls++; throw new Error('must not run'); },
    },
  };
  const response = await requestChatGpt(ai, { message: 'Test request', language: 'en' });
  const body = await response.text();
  assert.match(body, /event: error/);
  assert.equal(legacyCalls, 0);
});
