import React from 'react';
import assert from 'node:assert/strict';
import test, { afterEach, beforeEach } from 'node:test';
import http from 'node:http';
import express from 'express';
import { JSDOM } from 'jsdom';

class MemoryStorage {
  private store = new Map<string, string>();
  getItem(key: string) {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string) {
    this.store.set(key, String(value));
  }
  removeItem(key: string) {
    this.store.delete(key);
  }
  clear() {
    this.store.clear();
  }
  key(index: number) {
    return [...this.store.keys()][index] ?? null;
  }
  get length() {
    return this.store.size;
  }
}

const storage = new MemoryStorage();
const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><body></body></html>', {
  url: 'https://ndt-insco.github.io/-Project-/',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: storage,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
  requestAnimationFrame: (cb: FrameRequestCallback) =>
    setTimeout(() => cb(Date.now()), 16).unref(),
  cancelAnimationFrame: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});
Object.defineProperty(globalThis, 'navigator', {
  value: dom.window.navigator,
  configurable: true,
});
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const { render, fireEvent, cleanup, waitFor } = await import('@testing-library/react');
const { AR_RT_FILM_DEFECTS } = await import('../src/data/arRadiographyCompleteEngine');
const {
  RT_DEFECT_ROOT_CAUSE_PROFILES,
  getDefectRootCauseProfile,
} = await import('../src/data/rtDefectRootCauseData');
const {
  RT_WELD_SPECIMENS,
  RT_TECHNIQUES,
  RT_FILMS,
  RT_SOURCES,
  selectEssentialAsmeWire,
  evaluateDevelopedFilm,
} = await import('../src/data/rtSimulationData');
const { RtInteractiveFilmExplainer } = await import(
  '../src/components/academy/virtuallab/RtInteractiveFilmExplainer'
);
const { RtNegatoscopeCanvas } = await import(
  '../src/components/academy/virtuallab/RtNegatoscopeCanvas'
);
const { ArCompleteRtCodeSimulator } = await import(
  '../src/components/academy/virtuallab/ArCompleteRtCodeSimulator'
);
const { createRtFilmAnalyzeRouter, RT_FILM_ANALYZE_ENDPOINT } = await import(
  '../server/ai/rtFilmAnalyzeRouter'
);

const originalFetch = globalThis.fetch;

beforeEach(() => {
  storage.clear();
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
});

afterEach(() => {
  cleanup();
  globalThis.fetch = originalFetch;
});

test('RT defect root-cause profiles cover all 18 defects + sound weld with bilingual causal physics', () => {
  for (const spec of AR_RT_FILM_DEFECTS) {
    const profile = RT_DEFECT_ROOT_CAUSE_PROFILES[spec.id];
    assert.ok(profile, `missing root-cause profile for ${spec.id}`);
    assert.equal(profile.whyItHappenedSteps.length, 3);
    assert.ok(profile.weldingProcessCauses.length >= 2);
    assert.ok(profile.lookAlikeComparison.howToTellApart.ar.length > 20);
    assert.ok(profile.preventionChecklist.length >= 2);
  }

  const tungsten = getDefectRootCauseProfile('tungsten_inclusion');
  assert.equal(tungsten.contrastPolarity, 'brighter_high_z');
  assert.ok(tungsten.typicalDeltaHd < 0);

  const crack = getDefectRootCauseProfile('crack');
  assert.equal(crack.contrastPolarity, 'darker_void');
  assert.ok(crack.typicalDeltaHd > 0);

  const sound = getDefectRootCauseProfile('sound');
  assert.equal(sound.contrastPolarity, 'baseline');
});

test('RtInteractiveFilmExplainer renders animated cross-section, tab views, causal step highlights, and prevention checklist', () => {
  const ui = render(
    <RtInteractiveFilmExplainer
      language="ar"
      defectId="incomplete_penetration"
      defectTitle="عدم تغلغل الجذر (IP)"
      codeSymbol="IP / LOP"
      baseWeldDensityHd={2.6}
      wallThicknessMm={12}
      defectLengthMm={18}
      defectWidthMm={1.8}
    />
  );

  assert.ok(ui.getByTestId('rt-interactive-film-explainer'));
  assert.ok(ui.getByTestId('rt-animated-physics-stage'));
  assert.ok(ui.getByTestId('rt-explainer-why-content'));

  // Click causal step 2 and toggle photon animation / sweep
  fireEvent.click(ui.getByTestId('rt-causal-step-1'));
  fireEvent.click(ui.getByTestId('rt-explainer-anim-toggle'));
  fireEvent.click(ui.getByTestId('rt-explainer-sweep-toggle'));

  // Adjust cross-section scan probe slider manually
  fireEvent.change(ui.getByTestId('rt-cross-section-probe-slider'), {
    target: { value: '0' },
  });

  // Switch to ID & Compare tab
  fireEvent.click(ui.getByTestId('rt-explainer-tab-identify'));
  assert.ok(ui.getByTestId('rt-explainer-identify-content'));
  assert.ok(ui.getByTestId('rt-lookalike-comparator'));

  // Switch to Fix & Prevent tab and toggle a checklist item
  fireEvent.click(ui.getByTestId('rt-explainer-tab-fix'));
  assert.ok(ui.getByTestId('rt-explainer-fix-content'));
  const checkboxes = ui.container.querySelectorAll('input[type="checkbox"]');
  assert.ok(checkboxes.length >= 2);
  fireEvent.click(checkboxes[0]);
  assert.equal((checkboxes[0] as HTMLInputElement).checked, true);
});

test('RtNegatoscopeCanvas supports practical loupe/scanline/contrast tools, manual defect annotation overlay, and AI classification suggestion', async () => {
  const specimen = RT_WELD_SPECIMENS[0];
  const technique = RT_TECHNIQUES[0];
  const filmClass = RT_FILMS[0];
  const source = RT_SOURCES[0];
  const iqi = selectEssentialAsmeWire(specimen.wallThicknessMm, 'wire_1b');
  const filmEval = evaluateDevelopedFilm({
    source,
    technique,
    filmClass,
    wallThicknessMm: specimen.wallThicknessMm,
    sfdMm: 600,
    activityCi: 40,
    kv: 200,
    ma: 5,
    exposureSeconds: 120,
    hasLeadScreens: true,
    hasBackscatterB: true,
    ugMm: 0.35,
    iqiPlacement: 'source_side',
    iqiSelection: iqi,
  });

  let adoptedCls: string | null = null;
  let capturedBody: Record<string, unknown> | null = null;

  globalThis.fetch = (async (_url: RequestInfo | URL, init?: RequestInit) => {
    capturedBody = JSON.parse(String(init?.body || '{}'));
    return new Response(
      JSON.stringify({
        suggestedDefectId: 'incomplete_penetration',
        confidencePct: 91,
        visualEvidence: 'Sharp dark centerline root band at X=124 mm.',
        suggestedCoordinates: {
          xMm: 124,
          yOffsetMm: 0,
          estimatedLengthMm: 18,
        },
        alternativeCandidates: [
          { defectId: 'lack_of_fusion', reason: 'Linear edge displaced slightly off-center' },
        ],
        model: 'gemini-4-hydrogen',
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }) as typeof fetch;

  const ui = render(
    <RtNegatoscopeCanvas
      language="en"
      specimen={specimen}
      technique={technique}
      filmClass={filmClass}
      sourceShortCode={source.shortCode}
      sfdMm={600}
      ugMm={0.35}
      iqiSelection={iqi}
      iqiPlacement="source_side"
      filmEval={filmEval}
      showInstructorOverlay={false}
      onToggleInstructorOverlay={() => {}}
      onAdoptDefectClassification={(cls) => {
        adoptedCls = cls;
      }}
    />
  );

  // Toggle practical optical tools
  fireEvent.click(ui.getByTestId('rt-tool-loupe'));
  fireEvent.click(ui.getByTestId('rt-tool-scanline'));
  fireEvent.click(ui.getByTestId('rt-tool-contrast'));

  // Enable annotate mode and place annotation at probe
  fireEvent.click(ui.getByTestId('rt-tool-annotate'));
  fireEvent.click(ui.getByTestId('rt-add-annotation-at-probe-btn'));

  assert.ok(ui.getByTestId('rt-film-canvas-overlay-layer'));
  assert.ok(ui.getByTestId('rt-film-overlay-pin-0'));

  // Edit defect classification and note on annotation 0
  fireEvent.change(ui.getByTestId('rt-annotation-type-0'), {
    target: { value: 'slag_inclusion' },
  });
  fireEvent.change(ui.getByTestId('rt-annotation-label-0'), {
    target: { value: 'Wagon track at X=125' },
  });
  assert.match(ui.getByTestId('rt-film-overlay-pin-0').textContent ?? '', /ESI/);

  // Toggle overlay hidden & back on
  fireEvent.click(ui.getByTestId('rt-toggle-annotations-overlay'));
  assert.equal(ui.queryByTestId('rt-film-canvas-overlay-layer'), null);
  fireEvent.click(ui.getByTestId('rt-toggle-annotations-overlay'));
  assert.ok(ui.getByTestId('rt-film-canvas-overlay-layer'));

  // Trigger AI classification suggestion
  fireEvent.click(ui.getByTestId('rt-ai-suggest-defect-btn'));
  await waitFor(() => {
    assert.ok(ui.getByTestId('rt-ai-suggestion-card'));
  });
  assert.ok(capturedBody);
  assert.equal((capturedBody as Record<string, unknown>).language, 'en');

  // Pin AI suggestion to the overlay & adopt form classification
  fireEvent.click(ui.getByTestId('rt-apply-ai-annotation-btn'));
  assert.ok(ui.getByTestId('rt-film-overlay-pin-1'));
  fireEvent.click(ui.getByTestId('rt-adopt-ai-class-btn'));
  assert.equal(adoptedCls, 'incomplete_penetration');
});

test('RtNegatoscopeCanvas propagates honest 503 error banner when GEMINI_API_KEY is missing', async () => {
  const specimen = RT_WELD_SPECIMENS[0];
  const technique = RT_TECHNIQUES[0];
  const filmClass = RT_FILMS[0];
  const source = RT_SOURCES[0];
  const iqi = selectEssentialAsmeWire(specimen.wallThicknessMm, 'wire_1b');
  const filmEval = evaluateDevelopedFilm({
    source,
    technique,
    filmClass,
    wallThicknessMm: specimen.wallThicknessMm,
    sfdMm: 600,
    activityCi: 40,
    kv: 200,
    ma: 5,
    exposureSeconds: 120,
    hasLeadScreens: true,
    hasBackscatterB: true,
    ugMm: 0.35,
    iqiPlacement: 'source_side',
    iqiSelection: iqi,
  });

  globalThis.fetch = (async () =>
    new Response(
      JSON.stringify({
        error: {
          code: 'not_configured',
          message: 'GEMINI_API_KEY is not configured on the server.',
        },
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } }
    )) as typeof fetch;

  const ui = render(
    <RtNegatoscopeCanvas
      language="en"
      specimen={specimen}
      technique={technique}
      filmClass={filmClass}
      sourceShortCode={source.shortCode}
      sfdMm={600}
      ugMm={0.35}
      iqiSelection={iqi}
      iqiPlacement="source_side"
      filmEval={filmEval}
      showInstructorOverlay={false}
      onToggleInstructorOverlay={() => {}}
    />
  );

  fireEvent.click(ui.getByTestId('rt-ai-suggest-defect-btn'));
  await waitFor(() => {
    assert.ok(ui.getByTestId('rt-ai-suggestion-error'));
  });
  assert.match(ui.getByTestId('rt-ai-suggestion-error').textContent ?? '', /GEMINI_API_KEY/);
});

test('ArCompleteRtCodeSimulator integrates optical darkroom tools, annotation overlay, and RtInteractiveFilmExplainer', () => {
  const ui = render(<ArCompleteRtCodeSimulator language="ar" />);

  assert.ok(ui.getByTestId('ar-film-annotate-toggle'));
  assert.ok(ui.getByTestId('ar-film-loupe-toggle'));
  assert.ok(ui.getByTestId('ar-film-sweep-toggle'));
  assert.ok(ui.getByTestId('ar-film-contrast-toggle'));
  assert.ok(ui.getByTestId('rt-annotation-overlay-panel'));
  assert.ok(ui.getByTestId('rt-interactive-film-explainer'));

  fireEvent.click(ui.getByTestId('ar-film-annotate-toggle'));
  fireEvent.click(ui.getByTestId('rt-add-annotation-at-probe-btn'));
  assert.ok(ui.getByTestId('ar-film-overlay-pin-0'));
});

test('server rtFilmAnalyzeRouter returns 400 on invalid input and 503 when Gemini client is unconfigured', async () => {
  const app = express();
  app.use(express.json({ limit: '6mb' }));
  app.use(createRtFilmAnalyzeRouter({ ai: null }));

  const server = http.createServer(app);
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;

  try {
    const res503 = await originalFetch(`http://127.0.0.1:${port}${RT_FILM_ANALYZE_ENDPOINT}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ language: 'ar', wallThicknessMm: 10 }),
    });
    assert.equal(res503.status, 503);
    const json503 = (await res503.json()) as { error?: { code?: string } };
    assert.equal(json503.error?.code, 'not_configured');

    const res400 = await originalFetch(`http://127.0.0.1:${port}${RT_FILM_ANALYZE_ENDPOINT}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filmImageBase64: 'x'.repeat(2_900_000) }),
    });
    assert.equal(res400.status, 400);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});
