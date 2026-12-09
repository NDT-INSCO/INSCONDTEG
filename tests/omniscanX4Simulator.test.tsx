import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import {
  evaluateOmniScanX4Calibration,
  evaluateOmniScanX4ScanPlan,
  evaluatePautX4PracticalExam,
  OMNISCAN_X4_TECHNOLOGIES,
  OMNISCAN_X4_TFM_WAVESETS,
  OMNISCAN_X4_TRAINING_MISSIONS,
  PAUT_X4_PRACTICAL_SCENARIOS,
} from '../src/data/pautDeviceEngine';
import { PautOmniScanDevice } from '../src/components/academy/virtuallab/PautOmniScanDevice';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
});

if (!dom.window.HTMLCanvasElement.prototype.getContext) {
  // @ts-expect-error jsdom canvas mock
  dom.window.HTMLCanvasElement.prototype.getContext = () => ({
    fillRect: () => {},
    clearRect: () => {},
    strokeRect: () => {},
    getImageData: () => ({ data: new Array(4) }),
    putImageData: () => {},
    createImageData: () => [],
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
    ellipse: () => {},
    quadraticCurveTo: () => {},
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

test('Evident OmniScan X4 engine catalogs all 6 technologies, 4 TFM wave sets, and 6 training missions', () => {
  assert.equal(OMNISCAN_X4_TECHNOLOGIES.length, 6);
  assert.equal(OMNISCAN_X4_TFM_WAVESETS.length, 4);
  assert.equal(OMNISCAN_X4_TRAINING_MISSIONS.length, 6);

  const fmcSlow = evaluateOmniScanX4ScanPlan({
    techId: 'tfm',
    waveSet: 'TT-T',
    roiWidthMm: 30,
    roiHeightMm: 22,
    sparseFiringEnabled: false,
    apertureElements: 32,
    specimenGeometry: 'flat',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    flawId: 'lack_of_fusion',
  });

  const fmcSparseFast = evaluateOmniScanX4ScanPlan({
    techId: 'tfm',
    waveSet: 'TT-T',
    roiWidthMm: 30,
    roiHeightMm: 22,
    sparseFiringEnabled: true,
    apertureElements: 32,
    specimenGeometry: 'flat',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    flawId: 'lack_of_fusion',
  });

  assert.ok(fmcSparseFast.frameRateHz > fmcSlow.frameRateHz * 2);

  const pciCurved = evaluateOmniScanX4ScanPlan({
    techId: 'pci',
    waveSet: 'TT-T',
    roiWidthMm: 28,
    roiHeightMm: 20,
    sparseFiringEnabled: true,
    apertureElements: 32,
    specimenGeometry: 'curved',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    flawId: 'haz_underbead_crack',
  });

  assert.equal(pciCurved.pciSnrGainDb, 14);
  assert.ok(pciCurved.curvedCorrectionRatio > 1.0);
});

test('Flat vs Curved Calibration Physics detects flat-wedge air gap on pipe and verifies OD/ID compensation', () => {
  // Flat plate standard calibration
  const flatCal = evaluateOmniScanX4Calibration({
    mode: 'flat',
    blockType: 'flat_iiw_v1',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    beamAngleDeg: 55,
    materialVelocityMs: 3240,
    scanAxis: 'circumferential',
    wedgeContour: 'flat_standard',
    scannerType: 'manual_wheel',
    curvedCompensationOn: false,
    stepWedgeDone: true,
    stepVelocityDone: true,
    stepAcgDone: true,
    stepTcgDone: true,
    stepEncoderDone: true,
  });

  assert.equal(flatCal.isContouredMatch, true);
  assert.equal(flatCal.couplantLossDb, 0);
  assert.deepEqual(flatCal.tcgDepthsMm, [5, 10, 15]);
  assert.equal(flatCal.completionPct, 100);
  assert.equal(flatCal.readyToTransfer, true);

  // Curved pipe Ø219mm with WRONG flat wedge & compensation OFF -> shows air-gap loss & depth drift
  const curvedBad = evaluateOmniScanX4Calibration({
    mode: 'curved',
    blockType: 'curved_pipe_sdh',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    beamAngleDeg: 60,
    materialVelocityMs: 3240,
    scanAxis: 'circumferential',
    wedgeContour: 'flat_standard',
    scannerType: 'axseam',
    curvedCompensationOn: false,
    stepWedgeDone: false,
    stepVelocityDone: false,
    stepAcgDone: false,
    stepTcgDone: false,
    stepEncoderDone: false,
  });

  assert.equal(curvedBad.isContouredMatch, false);
  assert.ok(curvedBad.wedgeAirGapMm > 0.3);
  assert.ok(curvedBad.couplantLossDb > 3);
  assert.ok(curvedBad.uncompensatedDepthErrorMm > 0.5);
  assert.ok(curvedBad.warningEn?.includes('AOD'));

  // Curved pipe with AOD Contoured Wedge + OD/ID compensation ON + 5/5 steps done
  const curvedGood = evaluateOmniScanX4Calibration({
    mode: 'curved',
    blockType: 'curved_pipe_sdh',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    beamAngleDeg: 60,
    materialVelocityMs: 3240,
    scanAxis: 'circumferential',
    wedgeContour: 'curved_aod_matched',
    scannerType: 'axseam',
    curvedCompensationOn: true,
    stepWedgeDone: true,
    stepVelocityDone: true,
    stepAcgDone: true,
    stepTcgDone: true,
    stepEncoderDone: true,
  });

  assert.equal(curvedGood.isContouredMatch, true);
  assert.equal(curvedGood.couplantLossDb, 0);
  assert.equal(curvedGood.compensatedDepthAccuracyMm, 0.15);
  assert.equal(curvedGood.readyToTransfer, true);
});

test('PautOmniScanDevice integrates OmniScan X4 Software Suite (TFM/PCI/ScanPlan/Missions) and Flat/Curved Cal Lab', () => {
  const ui = render(<PautOmniScanDevice language="ar" />);

  // 1. Top studio switcher exists
  assert.ok(ui.getByTestId('paut-x4-workspace-switcher'));

  // 2. Switch to OmniScan X4 Software Suite
  fireEvent.click(ui.getByTestId('paut-ws-tab-x4_software'));
  assert.ok(ui.getByTestId('omniscan-x4-software-suite'));

  // Switch between PCI, Twin TFM/PCI, PAUT+TOFD and Sparse Firing
  fireEvent.click(ui.getByTestId('x4-tech-btn-pci'));
  fireEvent.click(ui.getByTestId('x4-waveset-TT-T'));
  fireEvent.click(ui.getByTestId('x4-mission-btn-x4_mission_pci_hook'));
  fireEvent.click(ui.getByTestId('x4-mission-load-btn'));
  fireEvent.click(ui.getByTestId('x4-mission-verify-btn'));
  assert.ok(ui.getByTestId('x4-mission-result-banner').textContent?.includes('نجاح'));

  // 3. Switch to Flat & Curved Calibration Lab
  fireEvent.click(ui.getByTestId('paut-ws-tab-cal_flat_curved'));
  assert.ok(ui.getByTestId('omniscan-x4-cal-lab'));

  // Test Curved Pipe Calibration flow + air-gap warning + AOD recovery + transfer
  fireEvent.click(ui.getByTestId('x4-cal-mode-curved'));
  fireEvent.click(ui.getByTestId('x4-cal-wedge-flat-btn'));
  assert.ok(ui.getByTestId('x4-cal-warning-banner'));

  fireEvent.click(ui.getByTestId('x4-cal-wedge-aod-btn'));
  fireEvent.click(ui.getByTestId('x4-cal-od-219'));
  fireEvent.click(ui.getByTestId('x4-cal-auto-all-btn'));
  assert.equal(ui.getByTestId('x4-cal-progress-badge').textContent, '100%');

  fireEvent.click(ui.getByTestId('x4-cal-transfer-btn'));
  assert.ok(ui.getByTestId('x4-cal-transfer-toast'));

  // 4. Layout guardrail check: zero .whitespace-nowrap inside X4 tabs
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
});

test('PAUT X4 AR/3D/4D/7D Practical Exam evaluator scores calibration quality, coverage accuracy, and curved OD/ID compensation', () => {
  assert.equal(PAUT_X4_PRACTICAL_SCENARIOS.length, 4);
  const curvedScenario = PAUT_X4_PRACTICAL_SCENARIOS.find(
    (s) => s.id === 'paut_prac_curved_od219_lof'
  )!;
  assert.ok(curvedScenario);

  // Mismatched flat wedge + OD/ID comp OFF + incomplete steps & low scan sweep -> FAILS with low calibration & coverage
  const failedAttempt = evaluatePautX4PracticalExam(curvedScenario, {
    geometry: 'curved',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    wedgeContour: 'flat_standard',
    curvedCompensationOn: false,
    materialVelocityMs: 3240,
    stepWedgeDone: false,
    stepVelocityDone: false,
    stepAcgDone: false,
    stepTcgDone: false,
    stepEncoderDone: false,
    couplantApplied: false,
    techId: 'paut_sscan',
    waveSet: 'TT-T',
    sparseFiringEnabled: false,
    apertureElements: 16,
    angleStartDeg: 50,
    angleEndDeg: 60,
    selectedAngleDeg: 55,
    dimensionMode: '3d',
    arHudVisible: false,
    xrayWeldMode: false,
    time4dProgress01: 0.2,
    scanPathCoveragePct: 11,
    flawId: 'lack_of_fusion',
    traineeVerdict: 'ACCEPT',
  });
  assert.equal(failedAttempt.passed, false);
  assert.ok(failedAttempt.calibrationQualityPct < 60);
  assert.ok(failedAttempt.coverageAccuracyPct < 55);

  // Matched AOD wedge + OD/ID comp ON + 5/5 cal steps + TFM + 100% sweep + AR/4D + REJECT -> PASSES >= 90%
  const passedAttempt = evaluatePautX4PracticalExam(curvedScenario, {
    geometry: 'curved',
    pipeOdMm: 219,
    wallThicknessMm: 20,
    wedgeContour: 'curved_aod_matched',
    curvedCompensationOn: true,
    materialVelocityMs: 3240,
    stepWedgeDone: true,
    stepVelocityDone: true,
    stepAcgDone: true,
    stepTcgDone: true,
    stepEncoderDone: true,
    couplantApplied: true,
    techId: 'tfm',
    waveSet: 'TT-T',
    sparseFiringEnabled: true,
    apertureElements: 32,
    angleStartDeg: 40,
    angleEndDeg: 70,
    selectedAngleDeg: 58,
    dimensionMode: '4d',
    arHudVisible: true,
    xrayWeldMode: true,
    time4dProgress01: 0.72,
    scanPathCoveragePct: 100,
    flawId: 'lack_of_fusion',
    traineeVerdict: 'REJECT',
  });
  assert.equal(passedAttempt.passed, true);
  assert.ok(passedAttempt.calibrationQualityPct >= 95);
  assert.ok(passedAttempt.coverageAccuracyPct >= 95);
  assert.ok(passedAttempt.spatialVerificationPct >= 95);
  assert.ok(passedAttempt.overallScorePct >= 95);
  assert.equal(passedAttempt.stepsPassedCount, 6);
});

test('PautOmniScanDevice Guided AR/3D/4D/7D Practical Exam grades calibration, sweep coverage, and logs XP without whitespace-nowrap', () => {
  const ui = render(<PautOmniScanDevice language="ar" />);

  fireEvent.click(ui.getByTestId('paut-ws-tab-practical_ar_exam'));
  assert.ok(ui.getByTestId('x4-practical-exam-lab'));
  assert.ok(ui.getByTestId('x4-prac-checklist'));

  // Select curved pipe OD 219mm scenario
  fireEvent.click(ui.getByTestId('x4-prac-scenario-paut_prac_curved_od219_lof'));

  // Apply optimal exam calibration + full sweep + AR/4D alignment
  fireEvent.click(ui.getByTestId('x4-prac-auto-solve-btn'));
  fireEvent.click(ui.getByTestId('x4-prac-verdict-REJECT'));

  assert.equal(ui.getByTestId('x4-prac-cal-pct').textContent, '100%');
  assert.ok(Number(ui.getByTestId('x4-prac-cov-pct').textContent?.replace('%', '')) >= 95);
  assert.ok(Number(ui.getByTestId('x4-prac-overall-score').textContent?.replace('%', '')) >= 95);

  fireEvent.click(ui.getByTestId('x4-prac-submit-grade-btn'));
  const banner = ui.getByTestId('x4-prac-scorecard-banner');
  assert.ok(banner.textContent?.includes('XP'));
  assert.ok(banner.textContent?.includes('100%') || banner.textContent?.includes('9'));

  // Layout guardrail: zero .whitespace-nowrap
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
});

test('Evident OmniScan X4 10.6" Electronic Touchscreen OS supports capacitive Touch Numpad, in-screen TFM/PCI, Calib Wizard, .OPD Archive & Touch Lock', () => {
  const ui = render(<PautOmniScanDevice language="ar" />);

  // 1. Rugged Evident OmniScan X4 hardware nameplate & electronic touch glass screen
  assert.ok(ui.getByTestId('x4-electronic-touchscreen'));
  assert.ok(ui.getByTestId('paut-omniscan-real-chassis').textContent?.includes('EVIDENT OmniScan® X4'));
  assert.ok(ui.getByTestId('x4-touch-app-rail'));

  // 2. Tap GAIN telemetry tile inside touchscreen -> Touch Numpad opens -> type 52.5 + Apply
  fireEvent.click(ui.getByTestId('x4-touch-tile-gainDb'));
  assert.ok(ui.getByTestId('x4-touch-numpad'));
  fireEvent.click(ui.getByTestId('x4-numpad-key-5'));
  fireEvent.click(ui.getByTestId('x4-numpad-key-2'));
  fireEvent.click(ui.getByTestId('x4-numpad-key-dot'));
  fireEvent.click(ui.getByTestId('x4-numpad-key-5'));
  fireEvent.click(ui.getByTestId('x4-numpad-apply'));
  assert.ok(ui.getByTestId('paut-active-param-readout').textContent?.includes('52.5 dB'));

  // 3. Switch to In-Screen TFM / PCI View inside the glass screen
  fireEvent.click(ui.getByTestId('x4-app-tfm_pci'));
  assert.ok(ui.getByTestId('x4-screen-tfm-pci-panel'));
  fireEvent.click(ui.getByTestId('x4-screen-tech-pci'));

  // 4. Switch to In-Screen Touch Calibration Wizard and run Auto-Calibrate All
  fireEvent.click(ui.getByTestId('x4-app-calib_touch'));
  assert.ok(ui.getByTestId('x4-screen-cal-wizard'));
  fireEvent.click(ui.getByTestId('x4-screen-cal-auto-btn'));
  assert.ok(ui.getByTestId('x4-screen-cal-wizard').textContent?.includes('100%'));

  // 5. Switch to .OPD Files & Connectors view inside the glass screen and archive a scan capture
  fireEvent.click(ui.getByTestId('x4-app-files_opd'));
  assert.ok(ui.getByTestId('x4-screen-opd-files-panel'));
  fireEvent.click(ui.getByTestId('x4-screen-capture-opd-btn'));
  assert.ok(ui.getByTestId('x4-screen-opd-files-panel').textContent?.includes('.OPD'));

  // 6. Switching any F1-F7 hardware tab cleanly returns screen back to synchronized Live A/S/B/C + Setup drawer
  fireEvent.click(ui.getByTestId('paut-hw-page-btn-ut_settings'));
  assert.ok(ui.getByTestId('paut-lcd-waveforms-pane'));

  // 7. Layout guardrail: zero .whitespace-nowrap
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
});

