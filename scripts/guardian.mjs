#!/usr/bin/env node
/**
 * The 12-hour guardian — one cycle, four checks, one committed report.
 *
 *   node --import tsx scripts/guardian.mjs --cycle
 *   node --import tsx scripts/guardian.mjs --cycle --skip-online --skip-benchmark
 *
 * Exit codes:
 *   0  everything measured and inside budget
 *   1  a budget breach, a stale docs/ folder, or an unreachable reading link
 *   2  the cycle could not run (no files, no build) — the report is written anyway,
 *      flagged, so the next cycle can see that this one failed instead of pretending
 *
 * What it will not do: change a threshold, edit content, retrain a model, or raise a
 * budget because the number it just measured went over. A bot that can move its own
 * goalposts is not a guardian.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  appendCycle,
  buildCycle,
  guardianFindings,
  measureSite,
  parseGuardianReport,
  previousSnapshot,
} from '../src/ai/siteGuardian.ts';

const args = process.argv.slice(2);
const has = name => args.includes(name);
const value = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

const root = process.cwd();
const reportPath = path.resolve(value('--report', 'guardian/latest.json'));
const summaryPath = path.resolve(value('--summary', 'guardian/summary.md'));
const docsDir = path.resolve(value('--docs', 'docs'));

function collect(dir, prefix, out) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) collect(full, `${prefix}${entry}/`, out);
    else out.push({ path: `${prefix}${entry}`, bytes: stat.size });
  }
  return out;
}

function section(title, lines) {
  return [`### ${title}`, '', ...(lines.length ? lines : ['- —']), ''].join('\n');
}

const started = Date.now();
const steps = [];
const failures = [];

function step(name, run) {
  try {
    const value = run();
    steps.push({ name, ok: true });
    return value;
  } catch (error) {
    steps.push({ name, ok: false });
    failures.push(`${name}: ${error instanceof Error ? error.message : String(error)}`);
    return null;
  }
}

// ── 1 · measure the published folder (never invent a number) ───────────────
if (!existsSync(docsDir)) {
  console.error(`No ${path.relative(root, docsDir)}/ found. Run \`npm run build\` first.`);
  process.exit(2);
}
const files = collect(docsDir, 'docs/', []);
const snapshot = step('measure', () => measureSite(files));
if (!snapshot) {
  console.error(failures.join('\n'));
  process.exit(2);
}

// ── 2 · is the committed docs/ what the sources actually build? ────────────
let docsFresh = null;
if (!has('--skip-docs-check')) {
  docsFresh = step('docs:check', () => {
    const output = execFileSync('node', ['--import', 'tsx', 'scripts/compare-docs-build.ts'], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    });
    return output;
  }) !== null;
}

// ── 3 · are the reading links still reachable? (slow, network) ─────────────
let linksOk = null;
if (!has('--skip-online')) {
  linksOk = step('links:check:online', () => execFileSync(
    'node', ['--import', 'tsx', 'scripts/check-links.ts', '--online'],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
  )) !== null;
}

// ── 4 · the answer-quality benchmark and its drift (reuses the existing loop) ──
let benchmarkNote = null;
if (!has('--skip-benchmark')) {
  const output = step('benchmark', () => execFileSync(
    'node',
    ['--import', 'tsx', 'scripts/benchmark-drift.mjs',
      '--gateway', value('--gateway', process.env.INSCO_AI_GATEWAY || 'https://inscondteg.vercel.app'),
      '--cases', value('--cases', '6'),
      '--spacing-ms', value('--spacing-ms', '6500'),
      '--previous', 'drift/latest.json',
      '--out', 'drift/latest.json',
      '--summary', 'drift/summary.md'],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] },
  ));
  // A missing gateway answer is reported, not fatal to the budget part.
  benchmarkNote = output === null ? 'benchmark did not complete (see drift summary)' : 'benchmark completed';
}

// ── the report ─────────────────────────────────────────────────────────────
let previous = null;
if (existsSync(reportPath)) {
  const parsed = parseGuardianReport(readFileSync(reportPath, 'utf8'));
  if (parsed.ok && parsed.report) previous = parsed.report;
  else console.warn(`Previous guardian report ignored: ${parsed.errors.slice(0, 2).join('; ')}`);
}

const cycle = buildCycle(snapshot, previousSnapshot(previous));
const report = appendCycle(previous, cycle, new Date().toISOString());
const findings = guardianFindings(report);

mkdirSync(path.dirname(reportPath), { recursive: true });
writeFileSync(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

const changed = cycle.metrics.filter(metric => metric.severity !== 'ok');
const summary = [
  `## guardian cycle — ${cycle.verdict}`,
  '',
  `- run: \`${report.generatedAt}\` (${Math.round((Date.now() - started) / 1000)}s)`,
  `- entry bundle: **${snapshot.entryBundleKb} KB** (\`${snapshot.entryBundle}\`)`,
  `- largest chunk: **${snapshot.largestChunkKb} KB** (\`${snapshot.largestChunk}\`)`,
  `- total JS: **${snapshot.totalJsKb} KB** · published site: **${snapshot.totalDocsKb} KB** in ${snapshot.docsFiles} files`,
  `- previous cycle: ${cycle.metrics[0].previous === null ? 'none (first cycle)' : `\`${previous.cycles[previous.cycles.length - 1].at}\``}`,
  '',
  section('Steps', steps.map(item => `- ${item.ok ? '✅' : '❌'} ${item.name}`)),
  section('Budgets', cycle.metrics.map(metric =>
    `| ${metric.en} | ${metric.value}${metric.unit === 'kb' ? ' KB' : ''} | ${metric.previous === null ? '—' : `${metric.previous}${metric.unit === 'kb' ? ' KB' : ''}`} | ${metric.deltaPercent === null ? '—' : `${metric.deltaPercent > 0 ? '+' : ''}${metric.deltaPercent}%`} | ${metric.severity} |`)),
  ...(findings.length ? [section('Needs a human', findings.map(item => `- ${item.en}`))] : []),
  ...(docsFresh === false ? [section('Published folder', ['- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.'])] : []),
  ...(linksOk === false ? [section('Reading links', ['- ❌ at least one external source is unreachable.'])] : []),
  ...(failures.length ? [section('Failures', failures.map(item => `- ${item}`))] : []),
  ...(benchmarkNote ? [section('Answer benchmark', [`- ${benchmarkNote}`])] : []),
  '',
  '_Measured from files on disk. This bot reports; it never changes content, weights or thresholds._',
].join('\n');

mkdirSync(path.dirname(summaryPath), { recursive: true });
writeFileSync(summaryPath, `${summary}\n`, 'utf8');
console.log(summary);

const stale = docsFresh === false || linksOk === false || failures.length > 0;
if (cycle.needsReview || stale) process.exit(1);
process.exit(0);
