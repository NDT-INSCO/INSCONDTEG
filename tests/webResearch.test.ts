import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  normalisePublicHttpsUrl,
  searchPublicWeb,
  WebSearchError,
  extractReadablePublicPage,
  isPublicIpAddress,
  fetchPublicPage,
  PublicPageFetchError,
} from '../server/ai/webResearch.ts';

test('public result URLs allow HTTPS domains and remove fragments', () => {
  assert.equal(normalisePublicHttpsUrl('https://example.com/article#section'), 'https://example.com/article');
});

test('public result URLs reject unsafe schemes, credentials, local hosts and IP literals', () => {
  for (const url of [
    'http://example.com/',
    'javascript:alert(1)',
    'https://user:pass@example.com/',
    'https://localhost/admin',
    'https://service.local/data',
    'https://127.0.0.1/private',
    'https://10.0.0.8/private',
    'https://[::1]/private',
    'https://example.com:8443/',
  ]) assert.equal(normalisePublicHttpsUrl(url), null, url);
});

test('web search refuses to run without an explicit provider key', async () => {
  await assert.rejects(
    searchPublicWeb('PAUT phased array', { apiKey: '' }),
    (error: unknown) => error instanceof WebSearchError && error.code === 'not_configured',
  );
});

test('web search sends only the query to the fixed provider and filters unsafe/duplicate results', async () => {
  let requested = '';
  let sentHeaders: HeadersInit | undefined;
  const fetchImpl: typeof fetch = async (input, init) => {
    requested = String(input);
    sentHeaders = init?.headers;
    return new Response(JSON.stringify({
      web: { results: [
        { title: 'PAUT guide', url: 'https://example.com/paut', description: '<b>Array</b> testing &amp; inspection', page_age: '2026-10-01' },
        { title: 'Unsafe', url: 'http://127.0.0.1/private', description: 'blocked' },
        { title: 'Duplicate', url: 'https://example.com/paut', description: 'duplicate' },
        { title: 'ASNT', url: 'https://asnt.org/resources', description: 'NDT resource' },
      ] },
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const result = await searchPublicWeb('  PAUT phased array  ', {
    apiKey: 'test-secret',
    maxResults: 5,
    fetchImpl,
    now: (() => { let n = 100; return () => ++n; })(),
  });
  assert.match(requested, /^https:\/\/api\.search\.brave\.com\/res\/v1\/web\/search\?/);
  assert.match(requested, /q=PAUT\+phased\+array/);
  assert.equal(new Headers(sentHeaders).get('X-Subscription-Token'), 'test-secret');
  assert.equal(result.sources.length, 2);
  assert.equal(result.sources[0].snippet, 'Array testing & inspection');
  assert.equal(result.sources[0].published, '2026-10-01');
});

test('web search bounds result count and rejects short queries before network access', async () => {
  let calls = 0;
  const fetchImpl: typeof fetch = async () => {
    calls++;
    return new Response(JSON.stringify({ web: { results: [] } }), { status: 200 });
  };
  await assert.rejects(
    searchPublicWeb('  ', { apiKey: 'x', fetchImpl }),
    (error: unknown) => error instanceof WebSearchError && error.code === 'invalid_query',
  );
  const result = await searchPublicWeb('NDT inspection', { apiKey: 'x', maxResults: 100, fetchImpl });
  assert.equal(calls, 1);
  assert.equal(result.sources.length, 0);
});

test('provider HTTP failures are surfaced as safe typed errors', async () => {
  await assert.rejects(
    searchPublicWeb('NDT inspection', {
      apiKey: 'x',
      fetchImpl: async () => new Response('private provider details', { status: 503 }),
    }),
    (error: unknown) => error instanceof WebSearchError && error.code === 'provider_error' && !error.message.includes('private'),
  );
});


test('direct page extraction preserves page metadata and readable headings while excluding active content', () => {
  const html = [
    '<html><head>',
    '<title>List of ASME Codes &amp; Standards - ASME</title>',
    '<meta name="description" content="Find codes and standards for mechanical engineering.">',
    '<script>window.secret = "do not include";</script>',
    '</head><body><nav>Navigation should not be included.</nav><main>',
    '<h1>Standards</h1>',
    '<p>ASME offers standards across pressure technology, power plants, piping and nuclear components.</p>',
    '<h2>Find a Standard</h2>',
    '<p>Search standards by topic or designation using the standard finder.</p>',
    '<h2>Resources &amp; Tools</h2>',
    '<p>Find certificate holders and access committee information and standards tools.</p>',
    '</main><footer>Footer should not be included.</footer></body></html>',
  ].join('');
  const page = extractReadablePublicPage('https://www.asme.org/codes-standards', html);
  assert.equal(page.title, 'List of ASME Codes & Standards - ASME');
  assert.match(page.description, /Find codes and standards/);
  assert.deepEqual(page.headings, ['Standards', 'Find a Standard', 'Resources & Tools']);
  assert.equal(page.sections.length, 3);
  assert.match(page.text, /pressure technology/);
  assert.doesNotMatch(page.text, /window.secret|Navigation should not|Footer should not/);
});

test('direct page reader accepts public addresses and rejects reserved network ranges', () => {
  assert.equal(isPublicIpAddress('8.8.8.8'), true);
  assert.equal(isPublicIpAddress('2606:4700:4700::1111'), true);
  for (const address of ['127.0.0.1', '10.1.2.3', '172.16.0.1', '192.168.1.1', '169.254.10.2', '198.51.100.10', '224.0.0.1', '::1', 'fc00::1', 'fe80::1', '2001:db8::1']) {
    assert.equal(isPublicIpAddress(address), false, address);
  }
});

test('direct page reader blocks private DNS answers before opening a network connection', async () => {
  let requests = 0;
  await assert.rejects(
    fetchPublicPage('https://public.example/article', {
      resolveHost: async () => [{ address: '127.0.0.1', family: 4 }],
      requestPage: async () => {
        requests += 1;
        return { status: 200, contentType: 'text/html', body: '<main><p>This should not be fetched.</p></main>' };
      },
    }),
    (error: unknown) => error instanceof PublicPageFetchError && error.code === 'private_address',
  );
  assert.equal(requests, 0);
});
