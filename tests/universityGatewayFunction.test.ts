import assert from 'node:assert/strict';
import express from 'express';
import { once } from 'node:events';
import test from 'node:test';
import { createUniversityFunctionApp } from '../api/university';
import { createUniversityRouter } from '../server/university/gateway';

test('university collector archives public scholarly metadata without calling an AI provider', async () => {
  process.env.UNIVERSITY_STORE = 'memory';
  const app = express();
  let requestedQuery = '';
  app.use('/api/university', createUniversityRouter({
    scholarlySearch: async query => {
      requestedQuery = query;
      return {
        providers: ['crossref'],
        elapsedMs: 1,
        sources: [{
          provider: 'crossref',
          title: '[Crossref] Ultrasonic Weld Inspection Study',
          url: 'https://doi.org/10.1234/example.1',
          snippet: 'Authors: A Researcher · Publication: Journal of NDT · Published: 2025',
          published: '2025',
        }],
      };
    },
  }));
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  try {
    const response = await fetch(`http://127.0.0.1:${address.port}/api/university/collect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ departmentId: 'construction', query: 'PAUT weld inspection', language: 'en' }),
    });
    assert.equal(response.status, 200);
    const body = await response.json() as {
      mode: string;
      persisted: boolean;
      records: Array<{ status: string; sources: Array<{ publisher: string; url: string }>; summaryEn: string }>;
      message: { en: string };
    };
    assert.equal(requestedQuery, 'PAUT weld inspection');
    assert.equal(body.mode, 'scholarly');
    assert.equal(body.records.length, 1);
    assert.equal(body.records[0].status, 'pending-review');
    assert.equal(body.records[0].sources[0].publisher, 'Crossref');
    assert.equal(body.records[0].sources[0].url, 'https://doi.org/10.1234/example.1');
    assert.match(body.records[0].summaryEn, /metadata only/i);
    assert.match(body.message.en, /not retrieved/i);

    const duplicateResponse = await fetch(`http://127.0.0.1:${address.port}/api/university/collect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ departmentId: 'construction', query: 'PAUT weld inspection', language: 'en' }),
    });
    const duplicate = await duplicateResponse.json() as { records: unknown[]; message: { en: string } };
    assert.equal(duplicate.records.length, 0);
    assert.match(duplicate.message.en, /no duplicate copies/i);

    const statusResponse = await fetch(`http://127.0.0.1:${address.port}/api/university/status`);
    const status = await statusResponse.json() as { configured: boolean; model: string | null };
    assert.equal(status.configured, false);
    assert.equal(status.model, null);

    const cellResponse = await fetch(`http://127.0.0.1:${address.port}/api/university/synthesize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ departmentId: 'construction', language: 'en' }),
    });
    const cell = await cellResponse.json() as { mode: string; records: Array<{ status: string }> };
    assert.equal(cell.mode, 'local');
    assert.ok(cell.records.every(record => record.status === 'pending-review' || record.status === 'reviewed'));
  } finally {
    server.close();
    await once(server, 'close');
    delete process.env.UNIVERSITY_STORE;
  }
});

test('Vercel university function routes both the full path and rewritten suffix', async () => {
  const app = createUniversityFunctionApp({ ratePerMinute: 10 });
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  const base = `http://127.0.0.1:${address.port}`;

  try {
    for (const path of [
      '/api/university/retrieval/status',
      '/retrieval/status',
      '/api/university?path=retrieval/status',
      '/?path=retrieval/status',
    ]) {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 200, `${path} should be routed`);
      const body = await response.json() as { ok?: boolean; version?: string };
      assert.equal(body.ok, true);
      assert.equal(body.version, 'retrieval-1');
    }
  } finally {
    server.close();
    await once(server, 'close');
  }
});
