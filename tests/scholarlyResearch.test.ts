import assert from 'node:assert/strict';
import test from 'node:test';
import { searchScholarlyResearch } from '../server/ai/scholarlyResearch.ts';

test('scholarly search queries only fixed Crossref and OpenAlex APIs and returns metadata citations', async () => {
  const requests: string[] = [];
  const fetchImpl: typeof fetch = async input => {
    const url = new URL(String(input));
    requests.push(url.toString());
    if (url.hostname === 'api.crossref.org') {
      return new Response(JSON.stringify({
        message: {
          items: [{
            DOI: '10.1234/ndt.2026.001',
            title: ['Ultrasonic Phased Array Inspection of Welds'],
            author: [{ given: 'A.', family: 'Engineer' }],
            'container-title': ['Journal of NDT'],
            'published-print': { 'date-parts': [[2026, 9, 4]] },
            URL: 'https://publisher.example/paper',
          }],
        },
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    assert.equal(url.hostname, 'api.openalex.org');
    return new Response(JSON.stringify({
      results: [{
        doi: 'https://doi.org/10.5678/paut.2025.002',
        title: 'Phased Array Ultrasonic Testing: A Review',
        publication_year: 2025,
        publication_date: '2025-11-01',
        authorships: [{ author: { display_name: 'Researcher One' } }],
        primary_location: { landing_page_url: 'https://journal.example/review', source: { display_name: 'NDT Review' } },
      }],
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
  const result = await searchScholarlyResearch('  PAUT weld inspection  ', {
    fetchImpl,
    maxResults: 2,
    now: (() => { let n = 20; return () => ++n; })(),
  });
  assert.equal(requests.length, 2);
  assert.ok(requests.every(url => url.startsWith('https://api.crossref.org/') || url.startsWith('https://api.openalex.org/')));
  const crossrefRequest = new URL(requests.find(url => url.startsWith('https://api.crossref.org/'))!);
  const openAlexRequest = new URL(requests.find(url => url.startsWith('https://api.openalex.org/'))!);
  assert.equal(crossrefRequest.searchParams.get('query.bibliographic'), 'PAUT weld inspection');
  assert.equal(openAlexRequest.searchParams.get('search'), 'PAUT weld inspection');
  assert.equal(result.sources.length, 2);
  assert.equal(result.sources[0].provider, 'crossref');
  assert.equal(result.sources[0].url, 'https://doi.org/10.1234/ndt.2026.001');
  assert.match(result.sources[0].snippet, /Journal of NDT/);
  assert.equal(result.sources[0].published, '2026-09-04');
  assert.equal(result.sources[1].provider, 'openalex');
  assert.equal(result.sources[1].published, '2025-11-01');
  assert.deepEqual(result.providers, ['crossref', 'openalex']);
});

test('scholarly search skips invalid URLs and deduplicates the same DOI', async () => {
  const fetchImpl: typeof fetch = async input => {
    const host = new URL(String(input)).hostname;
    if (host === 'api.crossref.org') {
      return new Response(JSON.stringify({ message: { items: [
        { DOI: '10.1111/same.1', title: ['Crossref title'], author: [], URL: 'https://doi.org/10.1111/same.1' },
        { DOI: null, title: ['Unsafe'], URL: 'http://127.0.0.1/private' },
      ] } }), { status: 200 });
    }
    return new Response(JSON.stringify({ results: [
      { doi: 'https://doi.org/10.1111/same.1', title: 'Duplicate record', publication_year: 2025 },
      { doi: null, title: 'Unsafe local result', primary_location: { landing_page_url: 'http://localhost/private' } },
      { doi: null, title: 'OpenAlex public paper', primary_location: { landing_page_url: 'https://repository.example/item' } },
    ] }), { status: 200 });
  };
  const result = await searchScholarlyResearch('NDT inspection papers', { fetchImpl });
  assert.equal(result.sources.length, 2);
  assert.equal(result.sources[0].provider, 'crossref');
  assert.equal(result.sources[1].title, '[OpenAlex] OpenAlex public paper');
});

test('scholarly search returns empty results when both public catalogs are unavailable', async () => {
  const result = await searchScholarlyResearch('academic NDT review', {
    fetchImpl: async () => new Response('unavailable', { status: 503 }),
  });
  assert.deepEqual(result.sources, []);
  assert.deepEqual(result.providers, []);
});

test('short scholarly queries do not call external providers', async () => {
  let calls = 0;
  const result = await searchScholarlyResearch('  ', {
    fetchImpl: async () => {
      calls++;
      return new Response('{}');
    },
  });
  assert.equal(calls, 0);
  assert.deepEqual(result.sources, []);
});
