/**
 * The 12-hour guardian — a bot that reports, and cannot move its own goalposts.
 *
 * These tests pin the three things that make such a bot trustworthy:
 *  1. it measures real files (a missing entry bundle is an error, not a zero);
 *  2. it compares with the previous cycle, so slow bloat is caught under the absolute
 *     budget — and a first cycle never claims a trend;
 *  3. a committed report is validated and its verdict must agree with its own metrics,
 *     so a hand-edited "ok" cannot pass as healthy.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import {
  appendCycle,
  buildCycle,
  corpusBacklog,
  evaluateSnapshot,
  GUARDIAN_BUDGETS,
  GUARDIAN_FORMAT,
  guardianFindings,
  measureSite,
  parseGuardianReport,
  previousSnapshot,
  type GuardianFile,
  type GuardianSnapshot,
} from '../src/ai/siteGuardian.js';

const kb = (value: number) => value * 1024;

function site(overrides: Partial<Record<string, number>> = {}): GuardianFile[] {
  const sizes = {
    entry: overrides.entry ?? 1800,
    academy: overrides.academy ?? 5000,
    other: overrides.other ?? 300,
    css: overrides.css ?? 200,
    docs: overrides.docs ?? 2000,
    files: overrides.files ?? 12,
  };
  const files: GuardianFile[] = [
    { path: 'docs/assets/index-AbCdEfGh.js', bytes: kb(sizes.entry) },
    { path: 'docs/assets/AcademyContent-1234abcd.js', bytes: kb(sizes.academy) },
    { path: 'docs/assets/CompanyHome-9999zzzz.js', bytes: kb(sizes.other) },
    { path: 'docs/assets/index-ZzYyXxWw.css', bytes: kb(sizes.css) },
  ];
  for (let index = 0; index < sizes.files; index += 1) {
    files.push({ path: `docs/edb/book-${index}.edb`, bytes: kb(sizes.docs / sizes.files) });
  }
  return files;
}

const snapshot = (overrides: Partial<GuardianSnapshot> = {}): GuardianSnapshot => ({
  at: '2026-12-11T00:00:00.000Z',
  entryBundleKb: 1800,
  largestChunkKb: 5000,
  totalJsKb: 7100,
  totalDocsKb: 9100,
  docsFiles: 16,
  largestChunk: 'assets/AcademyContent-1234abcd.js',
  entryBundle: 'assets/index-AbCdEfGh.js',
  ...overrides,
});

/* ------------------------------------------------------------------ */
/* measuring                                                          */
/* ------------------------------------------------------------------ */
test('measureSite sizes the entry bundle, the largest chunk and the totals', () => {
  const measured = measureSite(site());
  assert.equal(measured.entryBundleKb, 1800);
  assert.equal(measured.largestChunkKb, 5000);
  assert.equal(measured.totalJsKb, 7100);
  assert.equal(measured.docsFiles, 4 + 12);
  assert.equal(measured.entryBundle, 'assets/index-AbCdEfGh.js');
  assert.equal(measured.largestChunk, 'assets/AcademyContent-1234abcd.js');
  // CSS is not JavaScript, and nothing outside docs/ is counted.
  assert.equal(measured.totalJsKb, 1800 + 5000 + 300);
  assert.ok(Math.abs(measured.totalDocsKb - (1800 + 5000 + 300 + 200 + 2000)) <= 1);
});

test('an empty or wrong directory is an error, never a zero-size site', () => {
  assert.throws(() => measureSite([]), /no files/);
  assert.throws(() => measureSite([{ path: 'src/index.ts', bytes: 10 }]), /no files under docs\//);
  assert.throws(() => measureSite([
    { path: 'docs/assets/AcademyContent-1234abcd.js', bytes: kb(100) },
    { path: 'docs/index.html', bytes: 10 },
  ]), /no entry bundle/);
});

test('the entry bundle is the largest index-*.js, and the CSS named index-* is ignored', () => {
  const measured = measureSite([
    { path: 'docs/assets/index-small111.js', bytes: kb(10) },
    { path: 'docs/assets/index-big22222.js', bytes: kb(900) },
    { path: 'docs/assets/index-style00.css', bytes: kb(5000) },
  ]);
  assert.equal(measured.entryBundleKb, 900);
  assert.equal(measured.totalJsKb, 910, 'the stylesheet must not be counted as JS');
});

/* ------------------------------------------------------------------ */
/* budgets                                                            */
/* ------------------------------------------------------------------ */
test('a site inside its budget is ok, with no finding to act on', () => {
  const cycle = buildCycle(snapshot(), null);
  assert.equal(cycle.verdict, 'ok');
  assert.equal(cycle.needsReview, false);
  assert.equal(cycle.metrics.length, 5);
  assert.deepEqual(guardianFindings(appendCycle(null, cycle, cycle.at)), []);
  // Nothing to grow from on the first cycle: growth must not be invented.
  assert.ok(cycle.metrics.every(metric => metric.previous === null && metric.deltaPercent === null));
});

test('crossing an absolute limit is a breach and asks for a human', () => {
  const cycle = buildCycle(snapshot({ entryBundleKb: GUARDIAN_BUDGETS.entryBundleKb.fail + 1 }), null);
  assert.equal(cycle.verdict, 'breach');
  assert.equal(cycle.needsReview, true);
  const findings = guardianFindings(appendCycle(null, cycle, cycle.at));
  assert.ok(findings.some(finding => /entry bundle/.test(finding.en) && /hard limit/.test(finding.en)));
});

test('growth under the absolute limit still counts — a cycle, not a cliff', () => {
  const previous = snapshot({ totalJsKb: 5000 });
  const current = snapshot({ totalJsKb: 5400 }); // +8%, well under the hard limit
  const cycle = buildCycle(current, previous);
  assert.ok(cycle.verdict !== 'ok', 'an 8% jump in one cycle must not pass silently');
  const js = cycle.metrics.find(metric => metric.key === 'totalJsKb')!;
  assert.equal(js.deltaPercent, 8);
  assert.equal(js.severity, 'warn');
});

test('a warning is reported but does not fail the scheduled cycle', () => {
  // A 12-hour bot that is red on every warning is a red light nobody reads. The
  // warn stays visible (verdict + metric table + summary), the run stays green.
  const previous = snapshot({ totalJsKb: 5000 });
  const cycle = buildCycle(snapshot({ totalJsKb: 5400 }), previous); // +8%
  assert.equal(cycle.verdict, 'warn');
  assert.equal(cycle.needsReview, false, 'a warn must not demand a human');
  const findings = guardianFindings(appendCycle(null, cycle, cycle.at));
  assert.ok(findings.some(finding => /total JavaScript|JavaScript/i.test(finding.en)), 'the warning is still reported');
});

test('a 12% cycle spike breaches even below every absolute limit', () => {
  const cycle = buildCycle(snapshot({ totalDocsKb: 5000 }), snapshot({ totalDocsKb: 4400 }));
  const docs = cycle.metrics.find(metric => metric.key === 'totalDocsKb')!;
  assert.equal(docs.severity, 'breach');
  assert.match(docs.reason?.en ?? '', /Grew 13\.6% in one cycle/);
  assert.ok(docs.reason?.ar.includes('13.6'), 'the finding must be readable in Arabic too');
  assert.equal(cycle.needsReview, true);
});

test('shrinking is never a finding — removing weight is the improvement', () => {
  const cycle = buildCycle(snapshot({ totalJsKb: 4000 }), snapshot({ totalJsKb: 7100 }));
  assert.equal(cycle.verdict, 'ok');
  const js = cycle.metrics.find(metric => metric.key === 'totalJsKb')!;
  assert.equal(js.deltaPercent, -43.7);
  assert.equal(js.severity, 'ok');
});

test('the budgets are the committed numbers, so a bot cannot drift them', () => {
  // If someone changes a budget this test is the intentional second look.
  assert.deepEqual(GUARDIAN_BUDGETS.entryBundleKb, { warn: 1900, fail: 2000 });
  assert.deepEqual(GUARDIAN_BUDGETS.totalJsKb, { warn: 12600, fail: 13400 });
  assert.equal(GUARDIAN_BUDGETS.growthPercent.fail, 10);
  assert.equal(GUARDIAN_BUDGETS.history, 24);
});

/* ------------------------------------------------------------------ */
/* report                                                             */
/* ------------------------------------------------------------------ */
const cycleOf = (value: Partial<GuardianSnapshot> = {}, previous: GuardianSnapshot | null = null) =>
  buildCycle(snapshot(value), previous);

test('the report keeps history, bounded, oldest first', () => {
  let report = appendCycle(null, cycleOf(), '2026-12-11T00:00:00.000Z');
  for (let index = 0; index < GUARDIAN_BUDGETS.history + 5; index += 1) {
    report = appendCycle(report, cycleOf({ entryBundleKb: 1800 + index }), `2026-12-11T0${index}:00:00.000Z`);
  }
  assert.equal(report.cycles.length, GUARDIAN_BUDGETS.history);
  assert.equal(report.format, GUARDIAN_FORMAT);
  assert.equal(previousSnapshot(report), report.cycles[report.cycles.length - 1].snapshot);
});

test('a valid report parses, and its verdict must match its own metrics', () => {
  const report = appendCycle(null, cycleOf(), '2026-12-11T00:00:00.000Z');
  const parsed = parseGuardianReport(JSON.stringify(report));
  assert.equal(parsed.ok, true, parsed.errors.join('; '));
  assert.equal(parsed.report!.cycles.length, 1);

  const tampered = JSON.parse(JSON.stringify(report));
  tampered.cycles[0].verdict = 'ok';
  tampered.cycles[0].snapshot.entryBundleKb = GUARDIAN_BUDGETS.entryBundleKb.fail + 50;
  tampered.cycles[0].metrics[0].severity = 'breach';
  const forged = parseGuardianReport(JSON.stringify(tampered));
  assert.equal(forged.ok, false);
  assert.match(forged.errors.join(' '), /but its metrics say/);
});

test('a broken report is rejected with reasons, not displayed', () => {
  assert.equal(parseGuardianReport('nope').errors[0], 'not valid JSON');
  assert.equal(parseGuardianReport('[]').ok, false);
  assert.equal(parseGuardianReport(JSON.stringify({ format: 'x', generatedAt: 'now' })).ok, false);
  const missing = parseGuardianReport(JSON.stringify({
    format: GUARDIAN_FORMAT, generatedAt: '2026-12-11T00:00:00Z', cycles: [{ at: '2026-12-11T00:00:00Z' }],
  }));
  assert.equal(missing.ok, false);
  assert.match(missing.errors.join(' '), /no snapshot/);
  assert.equal(parseGuardianReport('x'.repeat(600 * 1024)).ok, false);
});

test('evaluateSnapshot reports every metric with its limit, in both languages', () => {
  const metrics = evaluateSnapshot(snapshot(), snapshot({ entryBundleKb: 1700 }));
  assert.equal(metrics.find(metric => metric.key === 'entryBundleKb')!.previous, 1700);
  assert.equal(metrics.find(metric => metric.key === 'entryBundleKb')!.deltaPercent, 5.9);
  for (const metric of metrics) {
    assert.ok(metric.ar.length > 0 && metric.en.length > 0);
    assert.ok(['ok', 'warn', 'breach'].includes(metric.severity));
    assert.equal(metric.limit, GUARDIAN_BUDGETS[metric.key].warn);
  }
});

test('the committed guardian report in the repo is valid and says what it measured', async () => {
  const raw = await readFile(new URL('../guardian/latest.json', import.meta.url), 'utf8');
  const parsed = parseGuardianReport(raw);
  assert.equal(parsed.ok, true, parsed.errors.join('; '));
  const latest = parsed.report!.cycles[parsed.report!.cycles.length - 1];
  // A committed report must describe a real docs/ folder, not a placeholder.
  assert.ok(latest.snapshot.docsFiles > 100, 'the published site has hundreds of files');
  assert.match(latest.snapshot.entryBundle, /^assets\/index-.*\.js$/);
  assert.deepEqual(previousSnapshot(parsed.report!), latest.snapshot);
  // The cycle counts the training-corpus backlog as well as the bundle weight.
  const backlog = corpusBacklog(parsed.report!);
  assert.ok(backlog, 'the latest committed cycle carries the corpus backlog');
  assert.equal(backlog!.blockedSamples, 288);
  assert.equal(backlog!.decisions, 144);
  assert.equal(backlog!.trainableSamples + backlog!.blockedSamples, backlog!.totalSamples);
});
