import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/',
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
Object.assign(dom.window, { ResizeObserver: globalThis.ResizeObserver });
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const {
  RtAdvancedSimulatorsSuite,
  computeHdDensity,
  computeStepWedgeDensities,
  computePipeMultiShotPlan,
} = await import('../src/components/academy/virtuallab/RtAdvancedSimulatorsSuite');
const {
  UtAdvancedSimulatorsSuite,
  computeSnellModeConversion,
  computeDgsModel,
  computeSixDbDropEcho,
  generateCorrosionGridModel,
} = await import('../src/components/academy/virtuallab/UtAdvancedSimulatorsSuite');
const { RadiographicTestingLab } = await import('../src/components/academy/virtuallab/RadiographicTestingLab');
const { NdtVirtualLabWorkbench } = await import('../src/components/academy/virtuallab/NdtVirtualLabWorkbench');

afterEach(() => {
  cleanup();
});

test('RT physics: H&D curve increases monotonically and step wedge flags ASME window', () => {
  const dLow = computeHdDensity('d4', -0.4);
  const dMid = computeHdDensity('d4', 0.8);
  const dHigh = computeHdDensity('d4', 1.8);
  assert.ok(dLow < dMid && dMid < dHigh, `Expected monotonic density: ${dLow} < ${dMid} < ${dHigh}`);

  const steps = computeStepWedgeDensities({
    filmId: 'd4',
    baseLogExposure: 0.9,
    hvlMm: 12.7,
  });
  assert.equal(steps.length, 10);
  assert.ok(steps[0].densityHd > steps[9].densityHd, 'Thicker steel step must produce lower optical density');
  assert.ok(
    steps.some((s) => s.inAsmeWindow),
    'At least one step should fall inside ASME 1.8-4.0 H&D window'
  );
});

test('RT physics: pipe multi-shot plan scales with diameter and mode', () => {
  const pano = computePipeMultiShotPlan({
    mode: 'panoramic',
    odMm: 323.9,
    wallMm: 12.7,
    filmLengthMm: 400,
    overlapMm: 30,
    eccentricityMm: 5,
  });
  assert.equal(pano.shotsRequired, 1);
  assert.ok(pano.filmsAroundPipe >= 3);
  assert.equal(pano.codeCompliant, true);

  const elliptical = computePipeMultiShotPlan({
    mode: 'dwdi_elliptical',
    odMm: 60.3,
    wallMm: 5.5,
    filmLengthMm: 300,
    overlapMm: 25,
    eccentricityMm: 0,
  });
  assert.equal(elliptical.shotsRequired, 2);
});

test('UT physics: Snell critical angles & mode conversion regimes for Perspex on Carbon Steel', () => {
  // 1st crit ~27.56 deg, 2nd crit ~57.41 deg
  const dual = computeSnellModeConversion({
    wedgeId: 'perspex',
    materialId: 'carbon_steel',
    incidentDeg: 18,
  });
  assert.equal(dual.regime, 'dual_mode');
  assert.ok(dual.firstCriticalDeg > 27 && dual.firstCriticalDeg < 28.5);
  assert.ok(dual.secondCriticalDeg > 56.5 && dual.secondCriticalDeg < 58.5);
  assert.ok(dual.refractedLongDeg !== null && dual.refractedShearDeg !== null);

  const shear = computeSnellModeConversion({
    wedgeId: 'perspex',
    materialId: 'carbon_steel',
    incidentDeg: 36,
  });
  assert.equal(shear.regime, 'pure_shear');
  assert.equal(shear.refractedLongDeg, null);
  assert.ok(shear.refractedShearDeg !== null && shear.refractedShearDeg > 40 && shear.refractedShearDeg < 55);

  const rayleigh = computeSnellModeConversion({
    wedgeId: 'perspex',
    materialId: 'carbon_steel',
    incidentDeg: 62,
  });
  assert.equal(rayleigh.regime, 'surface_rayleigh');
  assert.equal(rayleigh.refractedShearDeg, null);
  const sum =
    rayleigh.energyShares.longitudinalPct +
    rayleigh.energyShares.shearPct +
    rayleigh.energyShares.surfacePct +
    rayleigh.energyShares.reflectedPct;
  assert.ok(Math.abs(sum - 100) < 0.3, `Expected energy sum ~100, got ${sum}`);
});

test('UT physics: DGS ERS sizing, -6 dB drop, and 0° corrosion C-Scan grid', () => {
  const dgsSmall = computeDgsModel({
    crystalDiameterMm: 12,
    frequencyMhz: 4,
    velocityMs: 3240,
    flawDepthMm: 48,
    deltaVDb: -32,
  });
  const dgsLarge = computeDgsModel({
    crystalDiameterMm: 12,
    frequencyMhz: 4,
    velocityMs: 3240,
    flawDepthMm: 48,
    deltaVDb: -10,
  });
  assert.ok(dgsLarge.estimatedErsMm > dgsSmall.estimatedErsMm, 'Higher echo deltaV must yield larger ERS');

  const centerEcho = computeSixDbDropEcho({ probeCenterMm: 50, trueFlawLengthMm: 20 });
  const farEcho = computeSixDbDropEcho({ probeCenterMm: 80, trueFlawLengthMm: 20 });
  assert.ok(centerEcho.echoFshPct > farEcho.echoFshPct);

  const grid = generateCorrosionGridModel({
    scenarioId: 'pitting_cluster',
    nominalThicknessMm: 16,
    alarmThresholdPct: 25,
  });
  assert.equal(grid.cells.length, 80);
  assert.ok(grid.repairCellCount > 0);
  assert.ok(grid.minThicknessMm < 16);
});

test('UI: RtAdvancedSimulatorsSuite switches tabs interactively and passes layout icon/nowrap guard', () => {
  const ui = render(<RtAdvancedSimulatorsSuite language="ar" />);
  assert.ok(ui.getByTestId('rt-advanced-simulators-suite'));
  assert.ok(ui.getByTestId('rt-hd-stepwedge-svg'));

  fireEvent.click(ui.getByTestId('rt-hd-step-5'));
  assert.ok(ui.getByTestId('rt-hd-active-step-readout').textContent?.includes('24 mm'));

  fireEvent.click(ui.getByTestId('rt-adv-tab-artifacts'));
  assert.ok(ui.getByTestId('rt-adv-panel-artifacts'));

  fireEvent.click(ui.getByTestId('rt-adv-tab-pipe_coverage'));
  assert.ok(ui.getByTestId('rt-adv-panel-pipe_coverage'));

  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
  const unsized = Array.from(ui.container.querySelectorAll('svg.lucide')).filter(
    (svg) => !(svg.getAttribute('class') ?? '').includes('shrink-0')
  );
  assert.equal(unsized.length, 0);
});

test('UI: UtAdvancedSimulatorsSuite renders Snell, DGS, and Corrosion C-Scan tabs cleanly', () => {
  const ui = render(<UtAdvancedSimulatorsSuite language="en" />);
  assert.ok(ui.getByTestId('ut-advanced-simulators-suite'));
  assert.ok(ui.getByTestId('ut-snell-svg'));

  fireEvent.click(ui.getByTestId('ut-snell-preset-c2'));
  assert.ok(ui.getByTestId('ut-snell-regime-badge').textContent?.includes('RAYLEIGH'));

  fireEvent.click(ui.getByTestId('ut-adv-tab-dgs'));
  assert.ok(ui.getByTestId('ut-dgs-svg'));
  assert.ok(ui.getByTestId('ut-dgs-ers-value').textContent?.includes('Ø'));

  fireEvent.click(ui.getByTestId('ut-adv-tab-corrosion'));
  assert.ok(ui.getByTestId('ut-corrosion-cscan-grid'));
  fireEvent.click(ui.getByTestId('ut-cscan-cell-3-4'));
  assert.ok(ui.getByTestId('ut-corrosion-ascan-svg'));

  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
  const unsized = Array.from(ui.container.querySelectorAll('svg.lucide')).filter(
    (svg) => !(svg.getAttribute('class') ?? '').includes('shrink-0')
  );
  assert.equal(unsized.length, 0);
});

test('Integration: RadiographicTestingLab Stage 05 and NdtVirtualLabWorkbench expose both new suites', () => {
  const rtLab = render(<RadiographicTestingLab language="ar" />);
  fireEvent.click(rtLab.getByTestId('rt-lab-stage-btn-advanced_rt'));
  assert.ok(rtLab.getByTestId('rt-advanced-simulators-suite'));
  cleanup();

  const workbench = render(<NdtVirtualLabWorkbench language="ar" />);
  fireEvent.click(workbench.getByTestId('lab-mode-rt-advanced-suite'));
  assert.ok(workbench.getByTestId('rt-advanced-simulators-suite'));

  fireEvent.click(workbench.getByTestId('lab-mode-ut-advanced-suite'));
  assert.ok(workbench.getByTestId('ut-advanced-simulators-suite'));
});
