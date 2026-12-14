/**
 * The Notebooks lab page — what a visitor actually sees and can produce.
 *
 * The page's whole claim is "free, no account, built here". These tests hold it
 * to that: the bundle downloads as a real ZIP, a forged report is refused with a
 * reason, a genuine one is displayed with recomputed totals, and the page says
 * out loud that Kaggle is not connected and that a low loss is not approval.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/#notebooks_lab',
  pretendToBeVisual: true,
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  File: dom.window.File,
  Blob: dom.window.Blob,
  IS_REACT_ACT_ENVIRONMENT: true,
});
// jsdom has no Blob URL registry; the download path only needs these two calls.
Object.assign(URL, {
  createObjectURL: () => 'blob:insco-test',
  revokeObjectURL: () => undefined,
});

const { NotebooksLab } = await import('../src/components/academy/NotebooksLab');
const { NOTEBOOK_BENCHMARK_FORMAT, NOTEBOOK_GATEWAY } = await import('../src/ai/notebookHub');
const { render, cleanup, fireEvent, waitFor } = await import('@testing-library/react');

test.afterEach(() => cleanup());

function report(confidence: boolean): string {
  return JSON.stringify({
    format: NOTEBOOK_BENCHMARK_FORMAT,
    generatedAt: '2026-12-11T00:00:00Z',
    gateway: NOTEBOOK_GATEWAY.hosted,
    endpoint: NOTEBOOK_GATEWAY.tutor,
    // Deliberately wrong totals: the page must not display these.
    totals: { cases: 42, answered: 42, confident: 42, withCitations: 42, avgLatencyMs: 42, avgChars: 42 },
    results: [
      { id: 'ut-calibration:ar:0', language: 'ar', ok: true, error: null, latencyMs: 850, chars: 300, retrieved: 4, confident: confidence, citations: 4, model: 'gemini-3.5-flash-lite', provider: 'gemini' },
      { id: 'rt-sensitivity:en:1', language: 'en', ok: true, error: null, latencyMs: 1050, chars: 200, retrieved: 2, confident: false, citations: 2, model: 'gemini-3.5-flash-lite', provider: 'gemini' },
    ],
  });
}

test('the lab offers the free Kaggle path and states its limits in Arabic and English', () => {
  const ar = render(<NotebooksLab language="ar" />);
  assert.ok(ar.container.querySelector('[data-testid="notebooks-lab"]'));
  assert.match(ar.container.textContent || '', /معمل النوتبوكس/);
  assert.match(ar.container.textContent || '', /Kaggle/);
  assert.match(ar.container.textContent || '', /ليس مرتبطًا بالموقع/);
  assert.match(ar.container.textContent || '', /ليست اعتمادًا هندسيًا/);
  cleanup();

  const en = render(<NotebooksLab language="en" />);
  assert.match(en.container.textContent || '', /Kaggle is not linked to the site/);
  assert.match(en.container.textContent || '', /not engineering approval/i);
  // Every external link must be https and open in a new tab with noopener.
  const links = [...en.container.querySelectorAll('a')];
  assert.ok(links.length >= 3);
  for (const link of links) {
    assert.match(link.getAttribute('href') || '', /^https:\/\//);
    assert.equal(link.getAttribute('target'), '_blank');
    assert.match(link.getAttribute('rel') || '', /noopener/);
  }
});

test('the download button builds a real bundle without any network call', async () => {
  const before = globalThis.fetch;
  let fetched = 0;
  globalThis.fetch = (async () => { fetched += 1; throw new Error('the lab must not call the network'); }) as typeof fetch;
  const downloads: string[] = [];
  const originalClick = dom.window.HTMLAnchorElement.prototype.click;
  dom.window.HTMLAnchorElement.prototype.click = function click() { downloads.push(this.download); };
  try {
    const ui = render(<NotebooksLab language="en" />);
    fireEvent.click(ui.getByTestId('notebooks-download-bundle'));
    await waitFor(() => assert.equal(downloads.length, 1));
    assert.match(downloads[0], /^insco-kaggle-\d{4}-\d{2}-\d{2}\.zip$/);
    assert.match(ui.container.textContent || '', /Bundle written/);
    assert.equal(fetched, 0, 'no request may leave the browser');

    fireEvent.click(ui.getByTestId('notebooks-download-dataset'));
    await waitFor(() => assert.equal(downloads.length, 2));
    assert.match(downloads[1], /^insco-kaggle-dataset-\d{4}-\d{2}-\d{2}\.zip$/);
  } finally {
    dom.window.HTMLAnchorElement.prototype.click = originalClick;
    globalThis.fetch = before;
  }
});

test('a loaded benchmark report shows recomputed totals, never the file summary', async () => {
  const ui = render(<NotebooksLab language="en" />);
  const input = ui.getByTestId('notebooks-report-input') as HTMLInputElement;
  const file = new File([report(true)], 'insco-benchmark.json', { type: 'application/json' });
  fireEvent.change(input, { target: { files: [file] } });

  await waitFor(() => assert.ok(ui.queryByTestId('notebooks-report')));
  const panel = ui.getByTestId('notebooks-report');
  assert.match(panel.textContent || '', /2/, 'two cases, not the file\'s 42');
  assert.doesNotMatch(panel.textContent || '', /42/, 'the forged summary must not be shown');
  assert.match(ui.container.textContent || '', /Report accepted/);
  // 1 confident of 2 answered = 50%.
  assert.match(panel.textContent || '', /50%/);
  assert.match(panel.textContent || '', /ut-calibration:ar:0/);
});

test('a forged report is refused with the reason, and nothing is rendered', async () => {
  const ui = render(<NotebooksLab language="en" />);
  const input = ui.getByTestId('notebooks-report-input') as HTMLInputElement;
  const forged = new File([
    JSON.stringify({ ...JSON.parse(report(true)), gateway: 'javascript:alert(1)' }),
  ], 'bad.json', { type: 'application/json' });
  fireEvent.change(input, { target: { files: [forged] } });

  await waitFor(() => assert.match(ui.container.textContent || '', /Invalid report/));
  assert.equal(ui.queryByTestId('notebooks-report'), null);
  assert.match(ui.container.textContent || '', /gateway is not an http\(s\) URL/);
});

test('a report for one gateway is still shown, but its own gateway is the one printed', async () => {
  const ui = render(<NotebooksLab language="ar" />);
  const input = ui.getByTestId('notebooks-report-input') as HTMLInputElement;
  const other = { ...JSON.parse(report(true)), gateway: 'https://staging.example.test' };
  fireEvent.change(input, { target: { files: [new File([JSON.stringify(other)], 'staging.json', { type: 'application/json' })] } });
  await waitFor(() => assert.ok(ui.queryByTestId('notebooks-report')));
  // The page shows the report it was given; the lab's own gateway line is unchanged
  // and still points at the deployed gateway, so the two cannot be confused.
  assert.match(ui.container.textContent || '', /inscondteg\.vercel\.app\/api\/ai\/tutor/);
  assert.match(ui.container.textContent || '', /staging\.json/);
});

test('two loaded reports are compared, and a regression asks for a reviewer', async () => {
  const ui = render(<NotebooksLab language="en" />);
  const input = ui.getByTestId('notebooks-report-input') as HTMLInputElement;

  // First run: everything confident.
  fireEvent.change(input, { target: { files: [new File([report(true)], 'run-1.json', { type: 'application/json' })] } });
  await waitFor(() => assert.ok(ui.queryByTestId('notebooks-report')));
  // It is a baseline: nothing to compare, and the page says so.
  const driftPanel = ui.getByTestId('notebooks-drift');
  assert.match(driftPanel.textContent || '', /first accepted run/i);
  fireEvent.click(ui.getByTestId('notebooks-set-baseline'));

  // Second run: the confident case is gone.
  fireEvent.change(input, { target: { files: [new File([report(false)], 'run-2.json', { type: 'application/json' })] } });
  await waitFor(() => assert.match(ui.getByTestId('notebooks-drift').textContent || '', /regressed/i));
  const panel = ui.getByTestId('notebooks-drift');
  assert.match(panel.textContent || '', /confident rate/i);
  assert.match(panel.textContent || '', /A human should look/i);
  assert.match(panel.textContent || '', /2 shared cases/i);
  assert.match(panel.textContent || '', /run-1\.json/);
});

test('a baseline from one gateway refuses to become a trend against another', async () => {
  const ui = render(<NotebooksLab language="en" />);
  const input = ui.getByTestId('notebooks-report-input') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [new File([report(true)], 'prod.json', { type: 'application/json' })] } });
  await waitFor(() => assert.ok(ui.queryByTestId('notebooks-report')));
  fireEvent.click(ui.getByTestId('notebooks-set-baseline'));

  const other = { ...JSON.parse(report(false)), gateway: 'https://staging.example.test' };
  fireEvent.change(input, { target: { files: [new File([JSON.stringify(other)], 'staging.json', { type: 'application/json' })] } });
  await waitFor(() => assert.match(ui.getByTestId('notebooks-drift').textContent || '', /incomparable/i));
  assert.match(ui.getByTestId('notebooks-drift').textContent || '', /gateway changed/i);
});

test('a guardian cycle report is validated and displayed with its measured numbers', async () => {
  const { readFile } = await import('node:fs/promises');
  const raw = await readFile(new URL('../guardian/latest.json', import.meta.url), 'utf8');
  const ui = render(<NotebooksLab language="en" />);
  const input = ui.getByTestId('notebooks-guardian-input') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [new File([raw], 'latest.json', { type: 'application/json' })] } });

  await waitFor(() => assert.ok(ui.queryByTestId('notebooks-cycle')));
  const panel = ui.getByTestId('notebooks-cycle');
  assert.match(ui.container.textContent || '', /Guardian report accepted/);
  assert.match(panel.textContent || '', /entry bundle/i);
  assert.match(panel.textContent || '', /KB/);
  assert.match(panel.textContent || '', /Published files: \d+/);
  // The page must repeat that the bot does not change anything by itself.
  assert.match(panel.textContent || '', /changes no budget, content or weight/i);

  // The same cycle counts the corpus backlog, and says the count clears nothing.
  const backlog = ui.getByTestId('notebooks-cycle-corpus');
  assert.match(backlog.textContent || '', /of 384 samples trainable/);
  assert.match(backlog.textContent || '', /144 decisions/);
  assert.match(backlog.textContent || '', /clears nothing from it/i);
  assert.match(backlog.textContent || '', /book-ae-lt#p1/);
});

test('a forged guardian report is refused and no cycle panel appears', async () => {
  const { readFile } = await import('node:fs/promises');
  const raw = JSON.parse(await readFile(new URL('../guardian/latest.json', import.meta.url), 'utf8'));
  // Claim "ok" while the metrics say the budget was breached.
  raw.cycles[raw.cycles.length - 1].verdict = 'ok';
  raw.cycles[raw.cycles.length - 1].metrics[0].severity = 'breach';
  const ui = render(<NotebooksLab language="en" />);
  const input = ui.getByTestId('notebooks-guardian-input') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [new File([JSON.stringify(raw)], 'forged.json', { type: 'application/json' })] } });

  await waitFor(() => assert.match(ui.container.textContent || '', /Invalid guardian report/));
  assert.equal(ui.queryByTestId('notebooks-cycle'), null);
});

test('the corpus panel loads the real sources, shows the gate, and the trainable subset is smaller', async () => {
  const ui = render(<NotebooksLab language="en" />);
  // Before loading, no table and no claim: the heavy data is not shipped with the page.
  assert.equal(ui.queryByTestId('notebooks-download-corpus'), null);
  fireEvent.click(ui.getByTestId('notebooks-load-corpus'));

  await waitFor(() => assert.ok(ui.queryByTestId('notebooks-download-corpus')), { timeout: 5000 });
  const panel = ui.getByTestId('notebooks-corpus');
  assert.match(ui.container.textContent || '', /samples across all sources/);
  assert.match(panel.textContent || '', /textbook-page/);
  assert.match(panel.textContent || '', /nde-ed-lesson/);
  // The books must be visibly blocked, not quietly included.
  assert.match(panel.textContent || '', /a page carries no source of its own/i);
  assert.match(panel.textContent || '', /Trainable subset only/);
  assert.match(panel.textContent || '', /Widening a source gate is a reviewed code change/i);

  // The review sheet is what a person fills in next; it must offer both formats and
  // say plainly that it opens nothing.
  assert.match(panel.textContent || '', /one line per decision/i);
  assert.match(panel.textContent || '', /opens nothing/i);
  assert.ok(ui.getByTestId('notebooks-download-sheet-md'));
  assert.ok(ui.getByTestId('notebooks-download-sheet-csv'));

  // The gated download really contains the review bundle, not an empty file.
  const downloads: string[] = [];
  const originalClick = dom.window.HTMLAnchorElement.prototype.click;
  dom.window.HTMLAnchorElement.prototype.click = function click() { downloads.push(this.download); };
  try {
    fireEvent.click(ui.getByTestId('notebooks-download-trainable'));
    await waitFor(() => assert.equal(downloads.length, 1));
    assert.equal(downloads[0], 'insco-corpus-trainable.jsonl');
    fireEvent.click(ui.getByTestId('notebooks-download-sheet-csv'));
    await waitFor(() => assert.equal(downloads.length, 2));
    assert.equal(downloads[1], 'insco-corpus-review-sheet.csv');
  } finally {
    dom.window.HTMLAnchorElement.prototype.click = originalClick;
  }
});
