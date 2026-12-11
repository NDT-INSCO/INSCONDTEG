import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import express from 'express';
import { after, test } from 'node:test';

test('the research endpoint calls the configured search provider and returns sourced public links', async () => {
  const oldKey = process.env.BRAVE_SEARCH_API_KEY;
  const oldAiProvider = process.env.AI_PROVIDER;
  const oldExternalEnabled = process.env.AI_EXTERNAL_ENABLED;
  const oldLiveSearch = process.env.AI_LIVE_SEARCH_ENABLED;
  const oldGeminiKey = process.env.GEMINI_API_KEY;
  const oldApiKey = process.env.API_KEY;
  const oldMicrosoftEndpoint = process.env.MICROSOFT_FOUNDRY_PROJECT_ENDPOINT;
  const oldMicrosoftKey = process.env.MICROSOFT_FOUNDRY_API_KEY;
  const oldMicrosoftModel = process.env.MICROSOFT_FOUNDRY_MODEL;
  const realFetch = globalThis.fetch;
  const requestedUrls: string[] = [];
  let requestedBody = '';
  process.env.BRAVE_SEARCH_API_KEY = 'test-brave-key';
  process.env.AI_EXTERNAL_ENABLED = 'true';
  process.env.AI_PROVIDER = 'auto';
  delete process.env.AI_LIVE_SEARCH_ENABLED;
  delete process.env.GEMINI_API_KEY;
  delete process.env.API_KEY;
  delete process.env.MICROSOFT_FOUNDRY_PROJECT_ENDPOINT;
  delete process.env.MICROSOFT_FOUNDRY_API_KEY;
  delete process.env.MICROSOFT_FOUNDRY_MODEL;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    requestedUrls.push(String(input));
    requestedBody = String(init?.body ?? '');
    return new Response(JSON.stringify({
      web: { results: [
        { title: 'ASNT NDT Resource', url: 'https://www.asnt.org/resources', description: 'Public NDT resource' },
      ] },
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }) as typeof fetch;

  let server: Server | undefined;
  try {
    const { createAiGateway } = await import('../server/ai/gateway.ts');
    const app = express();
    app.use(createAiGateway(process.cwd()));
    server = createServer(app as never);
    await new Promise<void>(resolve => server!.listen(0, '127.0.0.1', resolve));
    const { port } = server.address() as AddressInfo;
    const response = await realFetch(`http://127.0.0.1:${port}/api/ai/research/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: 'NDT inspection standards', maxResults: 3 }),
    });
    assert.equal(response.status, 200);
    const body = await response.json() as { external: boolean; provider: string; sources: Array<{ url: string }> };
    assert.equal(body.external, true);
    assert.equal(body.provider, 'brave');
    assert.equal(body.sources[0].url, 'https://www.asnt.org/resources');
    assert.ok(requestedUrls.some(url => /^https:\/\/api\.search\.brave\.com\//.test(url)));
    assert.equal(requestedBody, '', 'search tool does not forward conversation or private documents');
  } finally {
    globalThis.fetch = realFetch;
    if (oldKey === undefined) delete process.env.BRAVE_SEARCH_API_KEY;
    else process.env.BRAVE_SEARCH_API_KEY = oldKey;
    if (oldAiProvider === undefined) delete process.env.AI_PROVIDER;
    else process.env.AI_PROVIDER = oldAiProvider;
    if (oldExternalEnabled === undefined) delete process.env.AI_EXTERNAL_ENABLED;
    else process.env.AI_EXTERNAL_ENABLED = oldExternalEnabled;
    if (oldLiveSearch === undefined) delete process.env.AI_LIVE_SEARCH_ENABLED;
    else process.env.AI_LIVE_SEARCH_ENABLED = oldLiveSearch;
    if (oldGeminiKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = oldGeminiKey;
    if (oldApiKey === undefined) delete process.env.API_KEY;
    else process.env.API_KEY = oldApiKey;
    if (oldMicrosoftEndpoint === undefined) delete process.env.MICROSOFT_FOUNDRY_PROJECT_ENDPOINT;
    else process.env.MICROSOFT_FOUNDRY_PROJECT_ENDPOINT = oldMicrosoftEndpoint;
    if (oldMicrosoftKey === undefined) delete process.env.MICROSOFT_FOUNDRY_API_KEY;
    else process.env.MICROSOFT_FOUNDRY_API_KEY = oldMicrosoftKey;
    if (oldMicrosoftModel === undefined) delete process.env.MICROSOFT_FOUNDRY_MODEL;
    else process.env.MICROSOFT_FOUNDRY_MODEL = oldMicrosoftModel;
    if (server) {
      server.closeAllConnections?.();
      await new Promise<void>(resolve => server!.close(() => resolve()));
    }
  }
});


test('the Vercel AI gateway mounts the shared ChatGPT streaming endpoint', async () => {
  const realFetch = globalThis.fetch;
  let server: Server | undefined;
  try {
    const { createAiGateway } = await import('../server/ai/gateway.ts');
    const app = express();
    app.use(createAiGateway(process.cwd()));
    server = createServer(app as never);
    await new Promise<void>(resolve => server!.listen(0, '127.0.0.1', resolve));
    const { port } = server.address() as AddressInfo;
    const response = await realFetch(`http://127.0.0.1:${port}/api/ai/agent/chatgpt-stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(response.status, 400);
    const body = await response.json() as { error?: { code?: string } };
    assert.equal(body.error?.code, 'invalid_request');
  } finally {
    if (server) {
      server.closeAllConnections?.();
      await new Promise<void>(resolve => server!.close(() => resolve()));
    }
  }
});
