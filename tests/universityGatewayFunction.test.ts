import assert from 'node:assert/strict';
import { once } from 'node:events';
import test from 'node:test';
import { createUniversityFunctionApp } from '../api/university';

test('Vercel university function routes both the full path and rewritten suffix', async () => {
  const app = createUniversityFunctionApp({ apiKey: '', ratePerMinute: 10 });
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
