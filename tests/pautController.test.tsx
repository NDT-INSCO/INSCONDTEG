import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { PautInspectorController } from '../src/components/academy/PautInspectorController';
import { PautOmniScanDevice } from '../src/components/academy/virtuallab/PautOmniScanDevice';
import { EducationalAcademy } from '../src/components/EducationalAcademy';
import {
  computePautSectorFlawProjections,
  computeWeldBevelHalfWidthAtDepthMm,
  polarUtToCanvas,
} from '../src/utils/pautWeldOverlayRenderer';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/-Project-/#academy' });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
});

// Mock HTML5 canvas getContext for jsdom
if (!dom.window.HTMLCanvasElement.prototype.getContext) {
  // @ts-expect-error jsdom canvas mock
  dom.window.HTMLCanvasElement.prototype.getContext = () => ({
    fillRect: () => {},
    clearRect: () => {},
    getImageData: () => ({ data: new Array(4) }),
    putImageData: () => {},
    createImageData: () => ([]),
    setTransform: () => {},
    drawImage: () => {},
    save: () => {},
    fillText: () => {},
    restore: () => {},
    beginPath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    closePath: () => {},
    stroke: () => {},
    fill: () => {},
    arc: () => {},
    createLinearGradient: () => ({ addColorStop: () => {} }),
    createRadialGradient: () => ({ addColorStop: () => {} }),
    setLineDash: () => {},
  });
}

const { render, fireEvent, cleanup } = await import('@testing-library/react');
afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('PautInspectorController renders with all primary instrument controls in English', () => {
  const ui = render(<PautInspectorController language="en" />);

  // Title and subtitle
  assert.ok(ui.getAllByText(/PAUT INSPECTOR CONTROLLER/i).length > 0);
  assert.ok(ui.getByText(/Interactive PAUT Inspector Controller & Focal Law Engine/i));

  // Beam Angle slider (0 to 90 degrees)
  const angleSlider = ui.getByLabelText(/Beam Angle/i) as HTMLInputElement;
  assert.ok(angleSlider);
  assert.equal(angleSlider.min, '0');
  assert.equal(angleSlider.max, '90');

  // Focal depth slider
  const depthSlider = ui.getByLabelText(/Focal Depth/i) as HTMLInputElement;
  assert.ok(depthSlider);
  assert.equal(depthSlider.min, '5');
  assert.equal(depthSlider.max, '50');

  // Virtual Gain slider
  const gainSlider = ui.getByLabelText(/Virtual System Gain/i) as HTMLInputElement;
  assert.ok(gainSlider);
  assert.equal(gainSlider.min, '0');
  assert.equal(gainSlider.max, '80');

  // Element Aperture buttons
  assert.ok(ui.getByRole('button', { name: /16 Elements/i }));
  assert.ok(ui.getByRole('button', { name: /32 Elements/i }));
  assert.ok(ui.getByRole('button', { name: /64 Elements/i }));

  // Sound path, True depth, and ASME code metrics are visible
  assert.ok(ui.getByText(/Sound Path \(S\):/i));
  assert.ok(ui.getByText(/True Depth \(D\):/i));
  assert.ok(ui.getByText(/ASME STATUS:/i));
});

test('PautInspectorController allows interactive adjustment of beam angle, gain, and defect selection', () => {
  const ui = render(<PautInspectorController language="en" />);

  // Change Beam Angle to 60 via preset button
  const btn60 = ui.getByRole('button', { name: '60°' });
  fireEvent.click(btn60);
  assert.ok(ui.getByText(/BEAM: 60°/i));

  // Change Virtual Gain via +6dB button
  const plus6Btn = ui.getByRole('button', { name: '+6 dB' });
  fireEvent.click(plus6Btn);

  // Switch defect from Crack to Porosity
  const porosityBtn = ui.getByRole('button', { name: /Porosity/i });
  fireEvent.click(porosityBtn);

  // Verify defect name updated in display
  assert.ok(ui.getByText(/Select Target Defect from Simulated UT Database:/i));
  assert.ok(ui.getAllByText(/Porosity/i).length > 0);
});

test('PautInspectorController renders properly in Arabic locale', () => {
  const ui = render(<PautInspectorController language="ar" />);

  // Check Arabic titles and labels
  assert.ok(ui.getByText(/وحدة التحكم بمفتش المصفوفات الطورية/i));
  assert.ok(ui.getByText(/زاوية الشعاع/i));
  assert.ok(ui.getByText(/إعدادات قانون التركيز/i));
  assert.ok(ui.getByText(/التحكم الافتراضي بالكسب/i));
  assert.ok(ui.getByText(/المسار الصوتي/i));
});

test('EducationalAcademy mounts PautInspectorController when initialSubTab is paut_controller', () => {
  const ui = render(<EducationalAcademy language="en" initialSubTab="paut_controller" />);

  assert.ok(ui.getAllByText(/PAUT INSPECTOR CONTROLLER/i).length > 0);
  assert.ok(ui.getByLabelText(/Beam Angle/i));
});

test('PAUT S-Scan weld bevel geometry & vertical-normal polar graduation math are physically accurate', () => {
  // 1. Polar convention: 0° points straight down (+Z/Y), 90° points horizontally (+X)
  const p0 = polarUtToCanvas(50, 30, 5, 20, 0);
  assert.ok(Math.abs(p0.x - 50) < 1e-6);
  assert.ok(Math.abs(p0.y - 130) < 1e-6);

  const p90 = polarUtToCanvas(50, 30, 5, 20, 90);
  assert.ok(Math.abs(p90.x - 150) < 1e-6);
  assert.ok(Math.abs(p90.y - 30) < 1e-6);

  // 2. Single-V vs Double-V groove profiles
  const topSingleV = computeWeldBevelHalfWidthAtDepthMm(0, 20, {
    grooveType: 'single_v',
    bevelAngleDeg: 30,
    rootGapMm: 2,
    rootFaceMm: 2,
    hazWidthMm: 2.5,
    capReinforcementMm: 1.5,
  });
  const rootSingleV = computeWeldBevelHalfWidthAtDepthMm(20, 20, {
    grooveType: 'single_v',
    bevelAngleDeg: 30,
    rootGapMm: 2,
    rootFaceMm: 2,
    hazWidthMm: 2.5,
    capReinforcementMm: 1.5,
  });
  assert.ok(topSingleV > rootSingleV + 8);
  assert.equal(rootSingleV, 1.0);

  const topDoubleV = computeWeldBevelHalfWidthAtDepthMm(0, 20, {
    grooveType: 'double_v',
    bevelAngleDeg: 30,
    rootGapMm: 2,
    rootFaceMm: 2,
    hazWidthMm: 2.5,
    capReinforcementMm: 1.5,
  });
  const botDoubleV = computeWeldBevelHalfWidthAtDepthMm(20, 20, {
    grooveType: 'double_v',
    bevelAngleDeg: 30,
    rootGapMm: 2,
    rootFaceMm: 2,
    hazWidthMm: 2.5,
    capReinforcementMm: 1.5,
  });
  const midDoubleV = computeWeldBevelHalfWidthAtDepthMm(10, 20, {
    grooveType: 'double_v',
    bevelAngleDeg: 30,
    rootGapMm: 2,
    rootFaceMm: 2,
    hazWidthMm: 2.5,
    capReinforcementMm: 1.5,
  });
  assert.ok(Math.abs(topDoubleV - botDoubleV) < 1e-6);
  assert.ok(midDoubleV < topDoubleV);

  // 3. Multi-Leg (Leg 1 Direct + Leg 2 1T->2T Mirror) projections inside 40°-70° S-Scan
  const summary = computePautSectorFlawProjections({
    canvasWidth: 600,
    canvasHeight: 280,
    plateThicknessMm: 20,
    probeIndexOffsetMm: 42,
    minAngleDeg: 40,
    maxAngleDeg: 70,
    selectedAngleDeg: 50,
    showSkipMirror: true,
    flaw: {
      id: 'lack_of_fusion',
      depthMm: 11.2,
      heightMm: 2.8,
      offsetFromCenterTowardsProbeMm: 5.2,
      isPlanar: true,
    },
  });
  assert.equal(summary.projections.length, 2);
  assert.equal(summary.projections[0].leg, 1);
  assert.equal(summary.projections[1].leg, 2);
  assert.ok(Math.abs(summary.projections[1].unfoldedDepthMm - (40 - 11.2)) < 1e-6);
  assert.equal(summary.projections[1].isInsideSector, true);
});

test('PautOmniScanDevice and PautInspectorController expose interactive weld bevel & 1T/2T mirror controls inside S-Scan', () => {
  const omniUi = render(<PautOmniScanDevice language="ar" />);
  assert.ok(omniUi.getByRole('button', { name: 'شكل اللحام' }));
  assert.ok(omniUi.getByRole('button', { name: 'انعكاس 1T/2T' }));
  fireEvent.click(omniUi.getByRole('button', { name: 'X مزدوجة' }));
  fireEvent.click(omniUi.getByRole('button', { name: '37.5°' }));
  cleanup();

  const ctrlUi = render(<PautInspectorController language="en" />);
  assert.ok(ctrlUi.getByRole('button', { name: 'Weld Bevel' }));
  assert.ok(ctrlUi.getByRole('button', { name: '1T/2T Mirror' }));
  fireEvent.click(ctrlUi.getByRole('button', { name: 'Double-V' }));
  const x0Slider = ctrlUi.getByLabelText(/Probe Index Offset X0/i) as HTMLInputElement;
  fireEvent.change(x0Slider, { target: { value: '44' } });
  assert.equal(x0Slider.value, '44');
});

test('PautOmniScanDevice renders complete 4-Stage PAUT Workshop, 3D/4D/AR Three.js stage, and 7D Project Matrix in AR & EN', () => {
  const arUi = render(<PautOmniScanDevice language="ar" />);
  assert.ok(arUi.getByTestId('paut-workflow-stepper'));
  assert.ok(arUi.getByTestId('paut-calibration-panel'));
  assert.ok(arUi.getByTestId('paut-three-scene-container'));
  assert.ok(arUi.getByTestId('paut-three-webgl-fallback'));
  assert.ok(arUi.getByTestId('paut-7d-matrix-panel'));

  // Stage 1: Probe kit selection & 4-step calibration actions
  fireEvent.click(arUi.getByTestId('paut-probe-kit-10L32_A15'));
  fireEvent.click(arUi.getByTestId('paut-cal-wedge-btn'));
  fireEvent.click(arUi.getByTestId('paut-cal-vel-btn'));
  fireEvent.click(arUi.getByTestId('paut-cal-tcg-btn'));
  fireEvent.click(arUi.getByTestId('paut-cal-encoder-btn'));
  assert.ok(arUi.getByTestId('paut-calibration-panel').textContent?.includes('4/4'));

  // Stage 2: Field Deployment project switch + couplant toggle
  fireEvent.click(arUi.getByTestId('paut-stage-btn-field_deploy'));
  assert.ok(arUi.getByTestId('paut-field-deploy-panel'));
  fireEvent.click(arUi.getByTestId('paut-project-offshore_pipe'));
  assert.ok(arUi.getByTestId('paut-field-deploy-panel').textContent?.includes('SUB-LINE-12-G08'));
  fireEvent.click(arUi.getByTestId('paut-couplant-toggle'));
  assert.ok(arUi.getByTestId('paut-couplant-toggle').textContent?.includes('No Coupling'));

  // Stage 3: Flaw evaluation & sizing
  fireEvent.click(arUi.getByTestId('paut-stage-btn-evaluate_flaw'));
  assert.ok(arUi.getByTestId('paut-evaluate-panel'));

  // Stage 4: 7D Dossier & interactive dimension mode switches (3D / 4D / AR / 7D)
  fireEvent.click(arUi.getByTestId('paut-stage-btn-dossier_7d'));
  assert.ok(arUi.getByTestId('paut-dossier-stage-card'));
  fireEvent.click(arUi.getByTestId('paut-dim-mode-ar'));
  fireEvent.click(arUi.getByTestId('paut-three-xray-btn'));
  fireEvent.click(arUi.getByTestId('paut-4d-play-toggle'));
  cleanup();

  // English smoke check
  const enUi = render(<PautOmniScanDevice language="en" />);
  assert.ok(enUi.getByTestId('paut-calibration-panel').textContent?.includes('Stage 1:'));
  assert.ok(enUi.getByTestId('paut-7d-matrix-panel').textContent?.includes('7D PAUT Engineering'));
});

test('PAUT device engine covers all 7 hardware pages, 8 in-metal scenarios, and Smart Calibration Advisor diagnostics', async () => {
  const {
    PAUT_DEVICE_PAGES,
    PAUT_METAL_SCENARIOS,
    evaluatePautCalibrationAdvisor,
  } = await import('../src/data/pautDeviceEngine');

  assert.equal(PAUT_DEVICE_PAGES.length, 7);
  assert.equal(PAUT_METAL_SCENARIOS.length, 8);

  const austeniticScenario = PAUT_METAL_SCENARIOS.find((s) => s.id === 'austenitic_grain_attenuation')!;
  assert.ok(austeniticScenario);

  // Uncalibrated + missing couplant + austenitic frequency mismatch => critical score with actionable fixIds
  const poorResult = evaluatePautCalibrationAdvisor({
    probeKitId: '5L64_A12',
    freqMhz: 5,
    apertureElements: 16,
    focalDepthMm: 35,
    nearFieldLengthMm: 18,
    selectedAngleDeg: 40,
    optimalAngleDeg: 60,
    waveMode: 'shear',
    materialVelocityMs: 3240,
    plateThicknessMm: 20,
    gainDb: 44,
    gateAThresholdPct: 85,
    calWedgeDone: false,
    calVelDone: false,
    calTcgDone: false,
    calEncoderDone: false,
    couplantApplied: false,
    showSkipMirror: false,
    isWeldOverlayVisible: true,
    activeScenario: austeniticScenario,
    activeFlawId: 'lack_of_fusion',
  });

  assert.equal(poorResult.statusLevel, 'critical');
  assert.ok(poorResult.optimizationScorePct < 50);
  assert.ok(poorResult.tips.some((t) => t.id === 'tip_couplant' && t.fixId === 'fix_couplant'));
  assert.ok(poorResult.tips.some((t) => t.id === 'tip_austenitic' && t.fixId === 'fix_wave_freq_grain'));
  assert.ok(poorResult.tips.some((t) => t.id === 'tip_nearfield' && t.fixId === 'fix_aperture_nearfield'));

  // Fully calibrated optimal configuration => 100% optimal
  const optimalResult = evaluatePautCalibrationAdvisor({
    probeKitId: '225L16_A10',
    freqMhz: 2.25,
    apertureElements: 64,
    focalDepthMm: 22,
    nearFieldLengthMm: 28,
    selectedAngleDeg: 60,
    optimalAngleDeg: 60,
    waveMode: 'longitudinal',
    materialVelocityMs: 5920,
    plateThicknessMm: 20,
    gainDb: 54,
    gateAThresholdPct: 40,
    calWedgeDone: true,
    calVelDone: true,
    calTcgDone: true,
    calEncoderDone: true,
    couplantApplied: true,
    showSkipMirror: true,
    isWeldOverlayVisible: true,
    activeScenario: austeniticScenario,
    activeFlawId: 'lack_of_fusion',
  });

  assert.equal(optimalResult.statusLevel, 'optimal');
  assert.equal(optimalResult.optimizationScorePct, 100);
  assert.equal(optimalResult.tips[0].id, 'tip_all_good');
});

test('PautOmniScanDevice renders all 7 OmniScan hardware setup pages, physical keypad/dial, 8 metal scenarios & 1-click advisor optimization', () => {
  const ui = render(<PautOmniScanDevice language="ar" />);

  assert.ok(ui.getByTestId('paut-hardware-pages-console'));
  assert.ok(ui.getByTestId('paut-physical-keypad'));
  assert.ok(ui.getByTestId('paut-scenarios-advisor-panel'));

  // Switch across all 7 hardware pages (F1..F7)
  const pageIds = [
    'ut_settings',
    'probe_part',
    'focal_law',
    'gates_alarms',
    'calibration',
    'weld_geometry',
    'scan_display',
  ] as const;

  for (const pageId of pageIds) {
    fireEvent.click(ui.getByTestId(`paut-hw-page-btn-${pageId}`));
    assert.ok(ui.getByTestId(`paut-hw-page-panel-${pageId}`));
  }

  // Exercise physical keypad buttons & rotary scroll wheel
  fireEvent.click(ui.getByTestId('paut-hardkey-gain'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-ut_settings'));
  fireEvent.click(ui.getByTestId('paut-pulser-v-115'));
  fireEvent.click(ui.getByTestId('paut-rect-rf'));
  fireEvent.click(ui.getByTestId('paut-fine-step-btn'));
  fireEvent.click(ui.getByTestId('paut-dial-inc-btn'));
  fireEvent.click(ui.getByTestId('paut-hardkey-gate'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-gates_alarms'));
  assert.ok(ui.getByTestId('paut-gate-a-alarm-badge'));

  // Select Austenitic Coarse Grain in-metal scenario & verify explanation + critical advisor tip
  fireEvent.click(ui.getByTestId('paut-metal-scenario-austenitic_grain_attenuation'));
  assert.ok(ui.getByTestId('paut-metal-physics-explanation').textContent?.includes('الستانلس'));
  assert.ok(ui.getByTestId('paut-advisor-tip-tip_austenitic'));

  // One-click Auto-Apply Optimal Calibration (100%)
  fireEvent.click(ui.getByTestId('paut-advisor-apply-all-btn'));
  assert.ok(ui.getByTestId('paut-advisor-score-badge').textContent?.includes('100%'));
});

test('Hardware buttons (D-Pad, Rotary Wheel, S1-S4 Softkeys, Menu/Esc/Enter) synchronize directly with all 7 PAUT setup pages', async () => {
  const { PAUT_PAGE_PARAM_MAP } = await import('../src/data/pautDeviceEngine');
  assert.equal(Object.keys(PAUT_PAGE_PARAM_MAP).length, 7);
  for (const slots of Object.values(PAUT_PAGE_PARAM_MAP)) {
    assert.equal(slots.length, 4);
  }

  const ui = render(<PautOmniScanDevice language="ar" />);

  assert.ok(ui.getByTestId('paut-softkeys-bar'));
  assert.ok(ui.getByTestId('paut-dpad'));
  assert.ok(ui.getByTestId('paut-rotary-knob'));

  // 1. Navigate slots on F1 UT Settings using D-Pad Down & step Pulser Voltage via ENTER
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('44.0 dB'));
  fireEvent.click(ui.getByTestId('paut-dial-inc-btn'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('44.5 dB'));

  fireEvent.click(ui.getByTestId('paut-dpad-down'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('80 V'));
  fireEvent.click(ui.getByTestId('paut-dpad-enter'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('115 V'));

  // 2. Use bottom softkey S3 to switch directly to Rectification and step with D-Pad Right
  fireEvent.click(ui.getByTestId('paut-softkey-s3'));
  fireEvent.click(ui.getByTestId('paut-dpad-right'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('RF'));

  // 3. Cycle pages with physical MENU button (F1 -> F2 Probe & Part), then switch to F5 CALIB and execute Wedge Cal with Rotary SET
  fireEvent.click(ui.getByTestId('paut-key-menu'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-probe_part'));

  fireEvent.click(ui.getByTestId('paut-hardkey-cal'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-calibration'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('PEND'));
  fireEvent.click(ui.getByTestId('paut-rotary-enter-btn'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('OK'));

  // 4. Jump to F7 DISP via hardkey, then return home via ESC/HOME
  fireEvent.click(ui.getByTestId('paut-hardkey-disp'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-scan_display'));
  fireEvent.click(ui.getByTestId('paut-key-esc'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-ut_settings'));
});

test('Unified Olympus OmniScan X3 chassis integrates live LCD scans with setup pages & page-flip buttons', () => {
  const ui = render(<PautOmniScanDevice language="ar" />);

  // 1. Unified chassis renders live waveform pane and active F1 setup page side-by-side inside the same LCD
  assert.ok(ui.getByTestId('paut-omniscan-real-chassis'));
  assert.ok(ui.getByTestId('paut-lcd-waveforms-pane'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-ut_settings'));

  // 2. Physical Page-Flip Rocker buttons cycle across F1 <-> F2 <-> F7 cleanly
  fireEvent.click(ui.getByTestId('paut-page-next-btn'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-probe_part'));
  fireEvent.click(ui.getByTestId('paut-page-prev-btn'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-ut_settings'));
  fireEvent.click(ui.getByTestId('paut-page-prev-btn'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-scan_display'));

  // 3. LCD Display Partition switches between Full Setup Page, Full Scans, and Split LCD
  fireEvent.click(ui.getByTestId('paut-lcd-mode-full_page'));
  assert.equal(ui.queryByTestId('paut-lcd-waveforms-pane'), null);
  assert.ok(ui.getByTestId('paut-hw-page-panel-scan_display'));

  fireEvent.click(ui.getByTestId('paut-lcd-mode-full_scan'));
  assert.ok(ui.getByTestId('paut-lcd-waveforms-pane'));
  assert.equal(ui.queryByTestId('paut-hw-page-panel-scan_display'), null);

  // Pressing any hardware page button (e.g. LAW F3) from Full Scan automatically re-opens split view
  fireEvent.click(ui.getByTestId('paut-hardkey-law'));
  assert.ok(ui.getByTestId('paut-lcd-waveforms-pane'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-focal_law'));

  // Explicit Split button keeps both panes docked
  fireEvent.click(ui.getByTestId('paut-lcd-mode-split'));
  assert.ok(ui.getByTestId('paut-lcd-waveforms-pane'));
  assert.ok(ui.getByTestId('paut-hw-page-panel-focal_law'));
});
