#!/usr/bin/env node
/**
 * Run the answer-quality benchmark from CI, compare it with the previous run, and
 * decide whether a human should look. No dependencies, no account, no stored data.
 *
 *   node scripts/benchmark-drift.mjs --previous drift/latest.json --out drift/latest.json
 *
 * Exit codes are the contract (that is what makes this usable in a workflow):
 *   0  baseline created, or the comparison is stable / improved
 *   1  regression, an incomparable pair, or an unanswered run   → a reviewer is needed
 *   2  the benchmark could not run at all (gateway down, every request failed)
 *
 * What it will never do: retrain anything, store a question or an answer, or treat a
 * bigger number as approval. It measures the published endpoint and reports drift.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';

import path from 'node:path';
import { buildBenchmarkCases, NOTEBOOK_GATEWAY, parseBenchmarkReport } from '../src/ai/notebookHub.ts';
import { compareBenchmarkReports } from '../src/ai/notebookDrift.ts';
import { runBenchmark } from './benchmark-run.ts';

const args = process.argv.slice(2);
const value = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
const flag = name => args.includes(name);

const gateway = (value('--gateway', process.env.INSCO_AI_GATEWAY || NOTEBOOK_GATEWAY.hosted)).replace(/\/+$/, '');
const endpoint = value('--endpoint', NOTEBOOK_GATEWAY.tutor);
const limit = Math.max(1, Math.min(60, Number(value('--cases', process.env.INSCO_BENCHMARK_CASES || '12')) || 12));
const spacingMs = Math.max(0, Number(value('--spacing-ms', process.env.INSCO_BENCHMARK_SPACING_MS || '6500')) || 0);
const previousPath = value('--previous', '');
const outPath = value('--out', '');
const summaryPath = value('--summary', '');
const minAnswered = Number(value('--min-answered', process.env.INSCO_BENCHMARK_MIN_ANSWERED || '1')) || 1;

const cases = buildBenchmarkCases(limit);
console.log(`Benchmark: ${cases.length} cases against ${gateway}${endpoint} (spacing ${spacingMs} ms)`);

const report = await runBenchmark({ gateway, endpoint, cases, spacingMs });

const totals = report.totals;
console.log(`Answered ${totals.answered}/${totals.cases} · confident ${totals.confident} · cited ${totals.withCitations} · avg ${totals.avgLatencyMs} ms`);

// A run where nothing answered is not a baseline: it would poison every later
// comparison with a zero that means "the gateway was down", not "quality fell".
// It is still saved, under a name that no later run will pick up.
const usable = totals.answered >= minAnswered;
const target = !outPath ? '' : usable || flag('--force') ? outPath : outPath.replace(/\.json$/, '.failed.json');
if (target) {
  await mkdir(path.dirname(path.resolve(target)), { recursive: true });
  await writeFile(path.resolve(target), `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log(`Report written to ${target}`);
}
if (!usable) {
  console.error(`Refusing to record a baseline: only ${totals.answered} of ${totals.cases} cases answered.`);
  process.exit(2);
}

let previous = null;
if (previousPath) {
  try {
    const parsed = parseBenchmarkReport(await readFile(path.resolve(previousPath), 'utf8'));
    if (!parsed.ok || !parsed.report) {
      console.warn(`Previous report ignored (${parsed.errors.slice(0, 2).join('; ')}); treating this run as a baseline.`);
    } else {
      previous = parsed.report;
    }
  } catch {
    console.log('No previous report found; this run is the new baseline.');
  }
}

const drift = compareBenchmarkReports(previous, report);
// A first run is a baseline, not a verdict: nothing to compare and nothing to review.
const verdictLabel = previous ? drift.verdict : 'baseline';
const summary = [
  `### benchmark drift — ${verdictLabel}`,
  '',
  `- run: \`${report.generatedAt}\` against \`${gateway}\``,
  `- answers: ${totals.answered}/${totals.cases}, confident ${totals.confident}, cited ${totals.withCitations}, avg ${totals.avgLatencyMs} ms`,
  previous
    ? `- previous: \`${previous.generatedAt}\` (${drift.overlap} shared cases)`
    : '- previous: none (baseline)',
  '',
  '| metric | previous | current | change |',
  '| --- | --- | --- | --- |',
  ...drift.metrics.map(m => `| ${m.en} | ${m.previous} | ${m.current} | ${m.delta > 0 ? '+' : ''}${m.delta} |`),
  ...(drift.reasons.length ? ['', '**Needs a reviewer:**', ...drift.reasons.map(r => `- ${r.en}`)] : []),
  '',
  '_Measures retrieval, citations, confidence and latency. It does not grade wording, retrain a model, or approve anything._',
].join('\n');

if (summaryPath) {
  await mkdir(path.dirname(path.resolve(summaryPath)), { recursive: true });
  await writeFile(path.resolve(summaryPath), `${summary}\n`, 'utf8');
}
console.log(summary);

if (flag('--quiet-json')) console.log(JSON.stringify({ drift, totals }));

if (!previous) process.exit(0);
if (drift.verdict === 'regressed' || drift.verdict === 'incomparable') process.exit(1);
process.exit(0);
