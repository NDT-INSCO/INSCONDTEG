/**
 * Continuous, free: the same fixed questions asked on a schedule, compared over time.
 *
 * These tests pin what the runner measures and what the drift verdict may claim:
 *  1. the runner reads the gateway exactly like the browser (same SSE parser) and
 *     records rate limiting / timeouts as findings, not as crashes;
 *  2. a verdict is only produced for comparable runs — another gateway, no shared
 *     question, or a dead run are `incomparable`, never "improved";
 *  3. a confident/citation drop is `regressed` and asks for a reviewer; a latency
 *     rise counts as a regression signal about operations, not quality.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { encodeSse, type TutorMeta } from '../src/ai/contract.js';
import { buildBenchmarkCases, parseBenchmarkReport } from '../src/ai/notebookHub.js';
import { compareBenchmarkReports } from '../src/ai/notebookDrift.js';
import { runBenchmark, readTutorStream } from '../scripts/benchmark-run.js';

/* ---------------------------------------------------------------- */
/* a real local gateway, because the runner must speak HTTP           */
/* ---------------------------------------------------------------- */
interface FakeGateway { url: string; calls: number; close: () => Promise<void> }

async function fakeGateway(
  handler: (body: unknown, res: http.ServerResponse) => void,
): Promise<FakeGateway> {
  const state: FakeGateway = { url: '', calls: 0, close: async () => undefined };
  const server = http.createServer((req, res) => {
    let raw = '';
    req.on('data', chunk => { raw += chunk; });
    req.on('end', () => {
      state.calls += 1;
      handler(JSON.parse(raw || '{}'), res);
    });
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  state.url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  state.close = () => new Promise<void>(resolve => server.close(() => resolve()));
  return state;
}

function meta(overrides: Partial<TutorMeta> = {}): TutorMeta {
  return {
    model: 'test-model',
    citations: [{ id: 'book-ut#p1', kind: 'textbook', title: { ar: 'UT', en: 'UT' }, bookId: 'book-ut', score: 9, reviewed: true }],
    retrieved: 1,
    confident: true,
    elapsedMs: 5,
    provider: 'local',
    source: 'academy',
    ...overrides,
  };
}

function answer(res: http.ServerResponse, text: string, overrides: Partial<TutorMeta> = {}): void {
  res.writeHead(200, { 'Content-Type': 'text/event-stream; charset=utf-8' });
  res.end(
    encodeSse({ type: 'meta', meta: meta(overrides) })
    + encodeSse({ type: 'delta', text })
    + encodeSse({ type: 'done' }),
  );
}

const cases = buildBenchmarkCases(4);

test('the runner records retrieval, confidence, citations and latency per case', async () => {
  const gateway = await fakeGateway((_body, res) => answer(res, 'إجابة من المكتبة'));
  try {
    const report = await runBenchmark({ gateway: gateway.url, endpoint: '/api/ai/tutor', cases, spacingMs: 0 });
    assert.equal(gateway.calls, cases.length);
    assert.equal(report.format, 'insco-kaggle-benchmark/1');
    assert.equal(report.results.length, cases.length);
    assert.deepEqual(report.results.map(row => row.id), cases.map(item => item.id));
    assert.deepEqual(report.totals, {
      cases: 4, answered: 4, confident: 4, withCitations: 4, avgLatencyMs: report.totals.avgLatencyMs, avgChars: 'إجابة من المكتبة'.length,
    });
    for (const row of report.results) {
      assert.equal(row.ok, true);
      assert.equal(row.retrieved, 1);
      assert.equal(row.citations, 1);
      assert.equal(row.model, 'test-model');
      assert.equal(row.provider, 'local');
    }
    // The output is the same shape the page validates.
    const parsed = parseBenchmarkReport(JSON.stringify(report));
    assert.equal(parsed.ok, true, parsed.errors.join('; '));
  } finally {
    await gateway.close();
  }
});

test('the runner sends the question only — no account, history or private material', async () => {
  const bodies: unknown[] = [];
  const gateway = await fakeGateway((body, res) => { bodies.push(body); answer(res, 'ok'); });
  try {
    await runBenchmark({ gateway: gateway.url, endpoint: '/api/ai/tutor', cases: cases.slice(0, 2), spacingMs: 0 });
    for (let index = 0; index < bodies.length; index += 1) {
      assert.deepEqual(Object.keys(bodies[index] as object).sort(), ['language', 'messages']);
      const messages = (bodies[index] as { messages: Array<{ role: string; content: string }> }).messages;
      assert.equal(messages.length, 1);
      assert.equal(messages[0].role, 'user');
      assert.equal(messages[0].content, cases[index].question);
    }
  } finally {
    await gateway.close();
  }
});

test('a rate limit, a server error and a timeout are recorded, never thrown', async () => {
  const gateway = await fakeGateway((_body, res) => {
    res.writeHead(429, { 'Content-Type': 'application/json' });
    res.end('{"error":{"code":"rate_limited"}}');
  });
  try {
    const limited = await runBenchmark({ gateway: gateway.url, endpoint: '/api/ai/tutor', cases: cases.slice(0, 2), spacingMs: 0 });
    assert.deepEqual(limited.results.map(row => row.error), ['rate_limited', 'rate_limited']);
    assert.equal(limited.totals.answered, 0);
    assert.equal(limited.totals.avgLatencyMs, 0);
  } finally {
    await gateway.close();
  }

  const broken = await fakeGateway((_body, res) => { res.writeHead(500); res.end('boom'); });
  try {
    const report = await runBenchmark({ gateway: broken.url, endpoint: '/api/ai/tutor', cases: cases.slice(0, 1), spacingMs: 0 });
    assert.equal(report.results[0].error, 'http_500');
  } finally {
    await broken.close();
  }

  const silent = await fakeGateway(() => undefined); // never answers
  try {
    const report = await runBenchmark({
      gateway: silent.url, endpoint: '/api/ai/tutor', cases: cases.slice(0, 1), spacingMs: 0, timeoutMs: 60,
    });
    assert.equal(report.results[0].ok, false);
    assert.equal(report.results[0].error, 'timeout');
  } finally {
    await silent.close();
  }
});

test('a stream error event is a failed case even when HTTP said 200', () => {
  const raw = encodeSse({ type: 'meta', meta: meta() })
    + encodeSse({ type: 'error', error: { code: 'upstream_error', message: 'x' } as never })
    + encodeSse({ type: 'done' });
  const parsed = readTutorStream(raw);
  assert.equal(parsed.error, 'upstream_error');
  assert.equal(parsed.meta?.meta.model, 'test-model');
});

/* ---------------------------------------------------------------- */
/* verdicts                                                          */
/* ---------------------------------------------------------------- */
function reportFrom(
  rows: Array<Partial<{ ok: boolean; confident: boolean; citations: number; latencyMs: number; chars: number }>>,
  gateway = 'https://inscondteg.vercel.app',
  generatedAt = '2026-12-11T00:00:00Z',
) {
  const parsed = parseBenchmarkReport(JSON.stringify({
    format: 'insco-kaggle-benchmark/1',
    generatedAt,
    gateway,
    endpoint: '/api/ai/tutor',
    totals: {},
    results: rows.map((row, index) => ({
      id: `case-${index}`,
      language: 'ar',
      ok: true,
      error: null,
      latencyMs: 900,
      chars: 400,
      retrieved: 3,
      confident: true,
      citations: 3,
      model: 'm',
      provider: 'gemini',
      ...row,
    })),
  }));
  assert.equal(parsed.ok, true, parsed.errors.join('; '));
  return parsed.report!;
}

const healthy = () => reportFrom([{}, {}, {}, {}]);
const weak = () => reportFrom([
  { confident: false, citations: 0 }, { confident: false, citations: 0 },
  { confident: false, citations: 0 }, { confident: false, citations: 0 },
]);

test('a first run is a baseline, not an improvement claim', () => {
  const drift = compareBenchmarkReports(null, healthy());
  assert.equal(drift.verdict, 'incomparable');
  assert.equal(drift.needsReview, false);
  assert.deepEqual(drift.metrics, []);
});

test('an identical run is stable and needs nobody', () => {
  const drift = compareBenchmarkReports(healthy(), healthy());
  assert.equal(drift.verdict, 'stable');
  assert.equal(drift.needsReview, false);
  assert.equal(drift.overlap, 4);
  assert.ok(drift.metrics.length === 5);
  assert.ok(drift.metrics.every(metric => metric.change === 'flat'));
});

test('confidence and citations collapsing is a regression that asks for a reviewer', () => {
  const drift = compareBenchmarkReports(healthy(), weak());
  assert.equal(drift.verdict, 'regressed');
  assert.equal(drift.needsReview, true);
  assert.ok(drift.reasons.some(reason => /Confident answers dropped/.test(reason.en)));
  assert.ok(drift.reasons.some(reason => /Citation coverage dropped/.test(reason.en)));
});

test('more confident answers is an improvement, not a review trigger', () => {
  const drift = compareBenchmarkReports(weak(), healthy());
  assert.equal(drift.verdict, 'improved');
  assert.equal(drift.needsReview, false);
});

test('a latency rise counts against the run even when answers are unchanged', () => {
  const slower = reportFrom([{ latencyMs: 4000 }, { latencyMs: 4000 }, { latencyMs: 4000 }, { latencyMs: 4000 }]);
  const drift = compareBenchmarkReports(healthy(), slower);
  assert.ok(drift.reasons.some(reason => /Latency rose/.test(reason.en)));
  assert.equal(drift.metrics.find(metric => metric.key === 'avgLatencyMs')!.higherIsBetter, false);
});

test('runs against different gateways are incomparable, never a trend', () => {
  const drift = compareBenchmarkReports(healthy(), reportFrom([{}, {}, {}, {}], 'https://staging.example.test'));
  assert.equal(drift.verdict, 'incomparable');
  assert.equal(drift.needsReview, true);
  assert.match(drift.reasons[0].en, /gateway changed/i);
});

test('no shared question means no comparison at all', () => {
  const current = reportFrom([{}, {}]);
  const previous = reportFrom([{}, {}]);
  // Re-id the current rows so nothing overlaps.
  const renamed = parseBenchmarkReport(JSON.stringify({
    ...current, results: current.results.map((row, index) => ({ ...row, id: `other-${index}` })),
  })).report!;
  const drift = compareBenchmarkReports(previous, renamed);
  assert.equal(drift.verdict, 'incomparable');
  assert.equal(drift.overlap, 0);
  assert.match(drift.reasons[0].en, /share no question/);
});

test('only shared cases are compared, and the overlap is reported', () => {
  const previous = reportFrom([{}, {}, {}, {}]);
  const current = reportFrom([{}, {}, {}, {}, {}]);
  const extended = parseBenchmarkReport(JSON.stringify({
    ...current,
    results: [...current.results, { ...current.results[0], id: 'case-new', confident: false, citations: 0 }],
  })).report!;
  const drift = compareBenchmarkReports(previous, extended);
  assert.equal(drift.overlap, 4);
  // The extra failing case must not be averaged into the shared four.
  assert.equal(drift.metrics.find(metric => metric.key === 'confidentRate')!.current, 100);
});

test('the committed baseline is a valid report, and a placeholder says so out loud', async () => {
  const { readFile } = await import('node:fs/promises');
  const raw = await readFile(new URL('../drift/latest.json', import.meta.url), 'utf8');
  const parsed = parseBenchmarkReport(raw);
  assert.equal(parsed.ok, true, parsed.errors.join('; '));
  /**
   * The committed file is the live baseline, and the scheduled loop is built to
   * replace it with a real measurement — `notebooks-drift.yml` and the guardian both
   * commit what they measured, and `drift/README.md` says the first scheduled run
   * replaces the sample. Requiring `placeholder == true` for ever therefore turned a
   * working pipeline into a permanently red build, which is how a red CI stops being
   * read at all.
   *
   * What must hold instead: the report parses, the flag — when present — is a real
   * boolean (a string "true" would make the page's warning meaningless), and a run
   * that claims to be a sample is marked as one.
   */
  const placeholder = parsed.report!.placeholder;
  if (placeholder !== undefined) {
    assert.equal(typeof placeholder, 'boolean', 'placeholder must be a boolean, never the string "true"');
  }
  if (placeholder === true) {
    assert.match(raw, /"placeholder"\s*:\s*true/, 'a sample baseline must carry the flag in the file itself');
  } else {
    // A real baseline has to be a real measurement, not an empty shell.
    assert.ok(parsed.report!.results.length > 0, 'a non-placeholder baseline needs measured cases');
    assert.ok(String(parsed.report!.generatedAt ?? '').length >= 10, 'a real baseline records when it ran');
  }
  // …and comparing it with itself may not invent a trend.
  assert.equal(compareBenchmarkReports(parsed.report, parsed.report!).verdict, 'stable');
});
