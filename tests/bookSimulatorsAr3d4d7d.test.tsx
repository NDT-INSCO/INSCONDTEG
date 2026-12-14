import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
  SVGElement: dom.window.SVGElement,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16).unref(),
  cancelAnimationFrame: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const { ALL_LESSON_EXPERIMENT_IDS } = await import('../src/data/lessonSimulatorMap');
const {
  BOOK_SPATIAL_CONFIGS,
  buildBook7dMatrix,
  getBookSpatialConfig,
} = await import('../src/data/bookSimulatorsSpatialEngine');
const { InteractiveBookExperiment } = await import('../src/components/academy/InteractiveBookExperiment');
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');
const { textbookToEdb } = await import('../src/edb/convert');
const { EdbFlipbook } = await import('../src/components/academy/EdbFlipbook');

const RTL_RE = /[\u0600-\u06FF]/;

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('all 28 book simulators have complete 3D, 4D, 7D, and AR spatial definitions in Arabic & English', () => {
  assert.equal(ALL_LESSON_EXPERIMENT_IDS.length, 28);

  for (const expId of ALL_LESSON_EXPERIMENT_IDS) {
    assert.ok(expId in BOOK_SPATIAL_CONFIGS, `Missing BOOK_SPATIAL_CONFIGS entry for ${expId}`);
    const cfg = getBookSpatialConfig(expId);
    assert.equal(cfg.id, expId);
    assert.match(cfg.specimenAr, RTL_RE);
    assert.match(cfg.sensorAr, RTL_RE);
    assert.match(cfg.phenomenonAr, RTL_RE);
    assert.ok(cfg.specimenEn.length > 8);
    assert.ok(cfg.sensorEn.length > 8);
    assert.equal(cfg.phases4d.length, 4, `${expId} must have 4 chronological 4D phases`);
    for (const ph of cfg.phases4d) {
      assert.match(ph.labelAr, RTL_RE);
      assert.ok(ph.labelEn.length > 3);
      assert.match(ph.detailAr, RTL_RE);
    }
    assert.equal(cfg.arPins.length, 3, `${expId} must have 3 AR calibration pins`);
    for (const pin of cfg.arPins) {
      assert.match(pin.labelAr, RTL_RE);
      assert.ok(pin.labelEn.length > 3);
    }

    const matrix = buildBook7dMatrix(expId, 0.55, {
      primaryMetric: 'Test Metric',
      status: 'pass',
    });
    assert.deepEqual(
      matrix.map((d) => d.dim),
      ['1D', '2D', '3D', '4D', '5D', '6D', '7D'],
      `${expId} must produce full 1D..7D matrix`
    );
    for (const dim of matrix) {
      assert.match(dim.titleAr, RTL_RE);
      assert.match(dim.summaryAr, RTL_RE);
      assert.ok(dim.summaryEn.length > 5);
    }
  }
});

test('all 28 book experiments mount unified 3D/4D/7D/AR panel cleanly in full simulator scope in Arabic & English', () => {
  for (const expId of ALL_LESSON_EXPERIMENT_IDS) {
    const cfg = getBookSpatialConfig(expId);
    const uiAr = render(<InteractiveBookExperiment experimentId={expId} language="ar" scope="full" />);
    assert.ok(
      uiAr.getByTestId(`book-spatial-ar-4d-7d-${expId}`),
      `Missing spatial panel for ${expId} (AR)`
    );
    const fallback = uiAr.getByTestId('book-sim-3d-fallback');
    assert.ok(fallback, `Missing 3D cutaway fallback for ${expId}`);
    assert.equal(fallback.getAttribute('data-archetype'), cfg.archetype);
    cleanup();
  }
});

test('user can switch smoothly across 3D cutaway, 4D timeline playback, 7D digital twin matrix, and AR mode', () => {
  const ui = render(<InteractiveBookExperiment experimentId="exp-ut-snell-beam" language="ar" scope="full" />);

  // Starts on 3D Spatial Cutaway
  assert.ok(ui.getByTestId('spatial-3d-controls'));
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);

  // Switch to 4D Timeline and click phase 3
  fireEvent.click(ui.getByTestId('spatial-tab-4d'));
  assert.ok(ui.getByTestId('spatial-4d-controls'));
  fireEvent.click(ui.getByTestId('spatial-4d-phase-2'));
  assert.ok(ui.getByTestId('spatial-4d-controls').textContent?.includes('72%'));

  // Switch to 7D Digital Twin Matrix, verify inspector, interactive cards, & scrubber
  fireEvent.click(ui.getByTestId('spatial-tab-7d'));
  assert.ok(ui.getByTestId('spatial-7d-matrix'));
  assert.ok(ui.getByTestId('spatial-7d-play-toggle'));
  assert.ok(ui.getByTestId('spatial-7d-inspector'));
  for (const dim of ['1D', '2D', '3D', '4D', '5D', '6D', '7D']) {
    assert.ok(ui.getByTestId(`spatial-7d-card-${dim}`));
  }
  fireEvent.click(ui.getByTestId('spatial-7d-card-5D'));
  assert.ok(ui.getByTestId('spatial-7d-inspector').textContent?.includes('5D'));
  fireEvent.change(ui.getByTestId('spatial-7d-scrubber'), { target: { value: '88' } });
  assert.ok(ui.getByTestId('spatial-7d-matrix').textContent?.includes('88%'));

  // Switch to AR mode, toggle pins & camera fallback gracefully
  fireEvent.click(ui.getByTestId('spatial-tab-ar'));
  assert.ok(ui.getByTestId('spatial-ar-controls'));
  fireEvent.click(ui.getByTestId('ar-pin-root'));
  assert.ok(ui.getByTestId('spatial-ar-controls').textContent?.includes('الجذر'));

  fireEvent.click(ui.getByTestId('spatial-ar-camera-toggle'));
  assert.ok(ui.getByTestId('spatial-ar-controls').textContent?.includes('الواقع المعزز الافتراضية'));
});

test('EdbFlipbook launches focused lesson micro-simulator on experiment pages without mounting full 3D/4D/7D/AR simulator', () => {
  const utBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-ut');
  assert.ok(utBook);
  const expPage = utBook.pages.find((p) => Boolean(p.experimentId));
  assert.ok(expPage && expPage.experimentId);

  const edb = textbookToEdb(utBook);
  const ui = render(
    <EdbFlipbook
      language="ar"
      book={edb}
      onClose={() => {}}
      initialPageNumber={expPage.pageNumber + 1}
    />
  );

  const launchBtn = ui.getByTestId(`edb-inline-exp-${expPage.experimentId}`);
  fireEvent.click(launchBtn);
  assert.ok(ui.getByTestId(`edb-inline-exp-mount-${expPage.experimentId}`));
  assert.ok(ui.getByTestId(`simulator-${expPage.experimentId}`));
  assert.equal(ui.queryByTestId(`book-spatial-ar-4d-7d-${expPage.experimentId}`), null);
  assert.ok(ui.getByTestId('lesson-open-full-simulator-btn'));
});
