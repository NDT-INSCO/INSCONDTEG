/**
 * The static GitHub Pages build has no server, so it must call the hosted gateway — but it
 * must do so explicitly, and the gateway must answer the browser's preflight or the call
 * never leaves the page.
 */
import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { HOSTED_GATEWAY_URL, PAGES_SITE_ORIGIN, resolveGatewayBase } from '../src/ai/pagesGateway';

delete process.env.GEMINI_API_KEY;
delete process.env.API_KEY;

const handler = (await import('../api/ai.ts')).default;
let server: Server;
let base = '';

before(async () => {
  server = createServer(handler as never);
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

after(async () => {
  server.closeAllConnections?.();
  await new Promise<void>(resolve => server.close(() => resolve()));
});

test('a same-origin build keeps the gateway relative', () => {
  assert.equal(resolveGatewayBase(undefined, false), '', 'the hosted build talks to itself');
  assert.equal(resolveGatewayBase('  ', false), '');
});

test('a static build points at the hosted gateway', () => {
  assert.equal(resolveGatewayBase(undefined, true), HOSTED_GATEWAY_URL);
  assert.equal(PAGES_SITE_ORIGIN, 'https://ndt-insco.github.io');
});

test('an explicit base wins and loses its trailing slash', () => {
  assert.equal(resolveGatewayBase('https://example.test/', true), 'https://example.test');
  assert.equal(resolveGatewayBase('https://example.test', false), 'https://example.test');
});

test('the gateway answers the preflight the Pages build sends', async () => {
  const response = await fetch(`${base}/api/ai/tutor`, {
    method: 'OPTIONS',
    headers: {
      Origin: PAGES_SITE_ORIGIN,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'content-type',
    },
  });
  assert.equal(response.status, 204, 'a preflight must not be a 404 or a 405');
  assert.equal(response.headers.get('access-control-allow-origin'), PAGES_SITE_ORIGIN);
  assert.match(response.headers.get('access-control-allow-methods') || '', /POST/);
  assert.match(response.headers.get('access-control-allow-headers') || '', /content-type/i);
  assert.match(response.headers.get('vary') || '', /origin/i, 'a CDN must not mix the two builds');
});

test('the ChatGPT stream preflight is handled before the stream router', async () => {
  const response = await fetch(`${base}/api/ai/agent/chatgpt-stream`, {
    method: 'OPTIONS',
    headers: {
      Origin: PAGES_SITE_ORIGIN,
      'Access-Control-Request-Method': 'POST',
      'Access-Control-Request-Headers': 'content-type',
    },
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), PAGES_SITE_ORIGIN);
  assert.match(response.headers.get('access-control-allow-methods') || '', /POST/);
  assert.match(response.headers.get('access-control-allow-headers') || '', /content-type/i);
});

test('the streamed agent uses SearXNG results without requiring a Gemini key', async () => {
  const previousFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : String((input as Request).url);
    if (url.startsWith('https://shrt.win/search?')) {
      return new Response(JSON.stringify({ results: [{
        title: 'Current NDT guidance', url: 'https://example.org/current-guidance', content: 'Current cited public guidance.',
      }] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    return previousFetch(input, init);
  }) as typeof fetch;
  try {
    const response = await previousFetch(`${base}/api/ai/agent/chatgpt-stream`, {
      method: 'POST',
      headers: { Origin: PAGES_SITE_ORIGIN, 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'latest NDT guidance', language: 'en', mode: 'web_search' }),
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('access-control-allow-origin'), PAGES_SITE_ORIGIN);
    assert.match(response.headers.get('content-type') || '', /text\/event-stream/);
    const body = await response.text();
    assert.match(body, /Current cited public guidance/);
    assert.match(body, /https:\/\/example\.org\/current-guidance/);
    assert.match(body, /searxng-search/);
    assert.doesNotMatch(body, /GEMINI_API_KEY|Gemini/);
  } finally {
    globalThis.fetch = previousFetch;
  }
});

test('the status route is readable from the Pages origin', async () => {
  const response = await fetch(`${base}/api/ai/status`, { headers: { Origin: PAGES_SITE_ORIGIN } });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('access-control-allow-origin'), PAGES_SITE_ORIGIN);
});

test('an origin the project does not own is not granted access', async () => {
  const response = await fetch(`${base}/api/ai/tutor`, {
    method: 'OPTIONS',
    headers: { Origin: 'https://not-insco.example', 'Access-Control-Request-Method': 'POST' },
  });
  assert.equal(response.status, 403);
  assert.equal(response.headers.get('access-control-allow-origin'), null, 'no grant, no header');
});
