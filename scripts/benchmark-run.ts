/**
 * One benchmark run against a live gateway — shared by CI and the notebook.
 *
 * The notebook version (`notebookBenchmarkCell`) is deliberately standalone Python:
 * a Kaggle cell cannot import this repository. This module is the Node equivalent,
 * and the two must keep producing the same `insco-kaggle-benchmark/1` shape; the
 * tests pin the fields, not the implementation.
 *
 * It sends the learner's question and nothing else: no account, no cookies, no
 * conversation history. Requests are spaced out so the free gateway's per-IP limit
 * is respected instead of being discovered.
 */
import { parseSseBuffer, type TutorStreamEvent } from '../src/ai/contract.ts';
import { NOTEBOOK_BENCHMARK_FORMAT, type BenchmarkCase } from '../src/ai/notebookHub.ts';

export interface BenchmarkRowResult {
  id: string;
  language: 'ar' | 'en';
  ok: boolean;
  error: string | null;
  latencyMs: number;
  chars: number;
  retrieved: number;
  confident: boolean;
  citations: number;
  model: string | null;
  provider: string | null;
}

export interface BenchmarkReportLike {
  format: string;
  generatedAt: string;
  gateway: string;
  endpoint: string;
  totals: {
    cases: number;
    answered: number;
    confident: number;
    withCitations: number;
    avgLatencyMs: number;
    avgChars: number;
  };
  results: BenchmarkRowResult[];
  note: string;
}

export interface RunBenchmarkOptions {
  gateway: string;
  endpoint: string;
  cases: BenchmarkCase[];
  /** Milliseconds between requests; 0 is only for tests against a local server. */
  spacingMs: number;
  /** Per-request timeout. The gateway answers in under a minute or not at all. */
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
  log?: (line: string) => void;
}

const note = 'Measures the live INSCO tutor endpoint. Retrieval and confidence come from the gateway meta event; '
  + 'no model here is asked to judge its own answer.';

function totalsOf(results: BenchmarkRowResult[]): BenchmarkReportLike['totals'] {
  const answered = results.filter(row => row.ok);
  const average = (values: number[]) => (values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0);
  return {
    cases: results.length,
    answered: answered.length,
    confident: answered.filter(row => row.confident).length,
    withCitations: answered.filter(row => row.citations > 0).length,
    avgLatencyMs: average(answered.map(row => row.latencyMs)),
    avgChars: average(answered.map(row => row.chars)),
  };
}

/** Read an SSE response the same way the browser does — the same parser, not a second one. */
export function readTutorStream(raw: string): { text: string; meta: TutorStreamEvent & { type: 'meta' } | null; error: string | null } {
  let text = '';
  let error: string | null = null;
  let meta: TutorStreamEvent & { type: 'meta' } | null = null;
  const { events } = parseSseBuffer(raw);
  for (const event of events) {
    if (event.type === 'meta') meta = event;
    else if (event.type === 'delta') text += event.text;
    else if (event.type === 'error') error = event.error.code;
  }
  return { text, meta, error };
}

export async function runBenchmark(options: RunBenchmarkOptions): Promise<BenchmarkReportLike> {
  const {
    gateway, endpoint, cases, spacingMs,
    timeoutMs = 60_000,
    fetchImpl = fetch,
    now = () => Date.now(),
    sleep = ms => new Promise(resolve => setTimeout(resolve, ms)),
    log = () => undefined,
  } = options;

  const url = `${gateway.replace(/\/+$/, '')}${endpoint}`;
  const results: BenchmarkRowResult[] = [];

  for (let index = 0; index < cases.length; index += 1) {
    const item = cases[index];
    if (index > 0 && spacingMs > 0) await sleep(spacingMs);
    const started = now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let row: BenchmarkRowResult;
    try {
      const response = await fetchImpl(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' },
        body: JSON.stringify({ messages: [{ role: 'user', content: item.question }], language: item.language }),
        signal: controller.signal,
      });
      const raw = await response.text();
      const elapsed = Math.max(0, now() - started);
      if (!response.ok) {
        row = {
          id: item.id, language: item.language, ok: false,
          error: response.status === 429 ? 'rate_limited' : `http_${response.status}`,
          latencyMs: elapsed, chars: 0, retrieved: 0, confident: false, citations: 0, model: null, provider: null,
        };
      } else {
        const stream = readTutorStream(raw);
        const meta = stream.meta?.meta;
        row = {
          id: item.id,
          language: item.language,
          ok: !stream.error,
          error: stream.error,
          latencyMs: elapsed,
          chars: stream.text.length,
          retrieved: Math.max(0, Math.trunc(meta?.retrieved ?? 0)),
          confident: meta?.confident === true,
          citations: Array.isArray(meta?.citations) ? meta.citations.length : 0,
          model: meta?.model ?? null,
          provider: meta?.provider ?? null,
        };
      }
    } catch (error) {
      row = {
        id: item.id, language: item.language, ok: false,
        error: controller.signal.aborted ? 'timeout' : (error as Error)?.name || 'network_error',
        latencyMs: Math.max(0, now() - started), chars: 0, retrieved: 0, confident: false, citations: 0, model: null, provider: null,
      };
    } finally {
      clearTimeout(timer);
    }
    results.push(row);
    log(`${item.id.padEnd(40)} ok=${row.ok} retrieved=${row.retrieved} ${row.latencyMs}ms`);
  }

  return {
    format: NOTEBOOK_BENCHMARK_FORMAT,
    generatedAt: new Date().toISOString(),
    gateway: gateway.replace(/\/+$/, ''),
    endpoint,
    totals: totalsOf(results),
    results,
    note,
  };
}
