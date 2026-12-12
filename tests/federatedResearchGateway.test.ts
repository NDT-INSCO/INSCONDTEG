import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import express from 'express';
import { after, test } from 'node:test';

const keys = [
  'AI_EXTERNAL_ENABLED', 'AI_PROVIDER', 'AI_LIVE_SEARCH_ENABLED', 'GEMINI_API_KEY', 'API_KEY',
  'BRAVE_SEARCH_API_KEY', 'MICROSOFT_FOUNDRY_API_KEY', 'MICROSOFT_FOUNDRY_MODEL',
  'MICROSOFT_FOUNDRY_PROJECT_ENDPOINT', 'SEARXNG_URL',
] as const;
const previous = Object.fromEntries(keys.map(key => [key, process.env[key]])) as Record<typeof keys[number], string | undefined>;
const realFetch = globalThis.fetch;
let server: Server | undefined;

after(async () => {
  globalThis.fetch = realFetch;
  for (const key of keys) {
    if (previous[key] === undefined) delete process.env[key];
    else process.env[key] = previous[key];
  }
  if (server) {
    server.closeAllConnections?.();
    await new Promise<void>(resolve => server!.close(() => resolve()));
  }
});

test('federated research fans out to configured Brave/Microsoft and scholarly sources without sharing conversation data', async () => {
  process.env.AI_EXTERNAL_ENABLED = 'false';
  process.env.AI_PROVIDER = 'local';
  process.env.AI_LIVE_SEARCH_ENABLED = 'true';
  delete process.env.GEMINI_API_KEY;
  delete process.env.API_KEY;
  process.env.BRAVE_SEARCH_API_KEY = 'test-brave-key';
  process.env.MICROSOFT_FOUNDRY_PROJECT_ENDPOINT = 'https://insco.services.ai.azure.com/api/projects/research';
  process.env.MICROSOFT_FOUNDRY_API_KEY = 'test-foundry-key';
  process.env.MICROSOFT_FOUNDRY_MODEL = 'gpt-5-mini';

  const requestedMicrosoftBody: Record<string, unknown>[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = new URL(String(input));
    if (url.hostname === 'api.search.brave.com') {
      return new Response(JSON.stringify({ web: { results: [
        { title: 'Brave result', url: 'https://brave.example/ndt', description: 'Public search snippet' },
      ] } }), { status: 200 });
    }
    if (url.hostname === 'shrt.win') {
      return new Response(JSON.stringify({ results: [
        { title: 'SearXNG result', url: 'https://searx.example/research', content: 'Public SearXNG result' },
      ] }), { status: 200 });
    }
    if (url.hostname === 'insco.services.ai.azure.com') {
      requestedMicrosoftBody.push(JSON.parse(String(init?.body)) as Record<string, unknown>);
      return new Response(JSON.stringify({ output: [
        { type: 'web_search_call', status: 'completed', action: { sources: [{ url: 'https://microsoft.example/current' }] } },
        { type: 'message', content: [{ type: 'output_text', text: 'Foundry grounded result.', annotations: [
          { type: 'url_citation', url: 'https://microsoft.example/current', title: 'Microsoft-grounded source' },
        ] }] },
      ] }), { status: 200 });
    }
    if (url.hostname === 'api.crossref.org') {
      return new Response(JSON.stringify({ message: { items: [
        { DOI: '10.1234/federated.1', title: ['Crossref paper'], author: [], published: { 'date-parts': [[2026]] }, 'container-title': ['NDT Journal'] },
      ] } }), { status: 200 });
    }
    if (url.hostname === 'api.openalex.org') {
      return new Response(JSON.stringify({ results: [
        { doi: 'https://doi.org/10.1234/federated.2', title: 'OpenAlex paper', publication_year: 2025, authorships: [], primary_location: { landing_page_url: 'https://openalex.example/paper' } },
      ] }), { status: 200 });
    }
    throw new Error(`Unexpected outbound host: ${url.hostname}`);
  }) as typeof fetch;

  const { createAiGateway } = await import('../server/ai/gateway.ts');
  const app = express();
  app.use(express.json());
  app.use(createAiGateway(process.cwd()));
  server = createServer(app as never);
  await new Promise<void>(resolve => server!.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  const response = await realFetch(`http://127.0.0.1:${port}/api/ai/research/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: 'Current PAUT validation studies',
      language: 'en',
      maxResults: 8,
      conversation: [{ role: 'user', content: 'private conversation must not be forwarded' }],
      privateDocuments: ['private drive material'],
    }),
  });

  assert.equal(response.status, 200);
  const body = await response.json() as {
    providers: string[];
    availableProviders: string[];
    providerAvailability: Record<string, boolean>;
    sources: Array<{ provider: string; url: string }>;
    externalInference: boolean;
    localOnly: boolean;
  };
  assert.deepEqual(new Set(body.providers), new Set(['brave', 'searxng', 'microsoft', 'crossref', 'openalex']));
  assert.ok(body.availableProviders.includes('microsoft'));
  assert.ok(body.availableProviders.includes('searxng'));
  assert.equal(body.providerAvailability.searxng, true);
  assert.equal(body.providerAvailability.google, false);
  assert.equal(body.providerAvailability.microsoft, true);
  assert.equal(body.externalInference, true, 'Microsoft returns a provider-side grounded synthesis');
  assert.equal(body.localOnly, true, 'the research switch does not enable general tutor inference');
  assert.ok(body.sources.some(source => source.provider === 'microsoft'));
  assert.ok(body.sources.some(source => source.provider === 'brave'));
  assert.ok(body.sources.some(source => source.provider === 'crossref'));
  assert.ok(body.sources.some(source => source.provider === 'openalex'));
  assert.equal(requestedMicrosoftBody.length, 1);
  assert.match(String(requestedMicrosoftBody[0]?.input), /Current PAUT validation studies/);
  assert.doesNotMatch(JSON.stringify(requestedMicrosoftBody), /private conversation|private drive material/);
});
