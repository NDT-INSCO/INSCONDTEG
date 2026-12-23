import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  SVGElement: dom.window.SVGElement,
  Event: dom.window.Event,
});

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const {
  computeSkinDepthMm,
  evaluateEddyCurrentSimulation,
  ET_PRESET_SCENARIOS,
  ET_MODERN_INSTRUMENTS,
  ET_ALLOYS,
  ET_HARDWARE_WIRING_GUIDES,
  ET_COIL_TOPOLOGIES,
  ET_MECHANISM_STEPS,
  ET_TRAINING_MISSIONS,
  ET_DEFECT_TRAINING_SIGNATURES,
  ET_DEFECT_INTERPRETATION_STEPS,
  buildDefectOverlayPoints,
} = await import('../src/data/eddyCurrentEngine');
const { EddyCurrentDeviceConsole } = await import(
  '../src/components/academy/virtuallab/EddyCurrentDeviceConsole'
);
const { InteractiveBookExperiment } = await import(
  '../src/components/academy/InteractiveBookExperiment'
);
const { NdtVirtualLabWorkbench } = await import(
  '../src/components/academy/virtuallab/NdtVirtualLabWorkbench'
);
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('eddyCurrentEngine computes accurate skin depth, internal TEMA plugging, baffle mix suppression, external Lift-Off, and training fleet catalog', () => {
  assert.equal(ET_MODERN_INSTRUMENTS.length, 5);
  assert.ok(ET_MODERN_INSTRUMENTS.some((i) => i.id === 'eddyfi_reddy'));
  assert.equal(ET_ALLOYS.length, 13);
  assert.equal(ET_HARDWARE_WIRING_GUIDES.length, 5);
  assert.equal(ET_COIL_TOPOLOGIES.length, 6);
  assert.equal(ET_MECHANISM_STEPS.length, 5);
  assert.equal(ET_TRAINING_MISSIONS.length, 6);
  assert.equal(ET_DEFECT_TRAINING_SIGNATURES.length, 5);
  assert.equal(ET_DEFECT_INTERPRETATION_STEPS.length, 4);
  assert.ok(ET_DEFECT_TRAINING_SIGNATURES.some((s) => s.id === 'pitting'));
  assert.ok(ET_DEFECT_TRAINING_SIGNATURES.some((s) => s.id === 'intergranular_corrosion'));

  const pitSig = ET_DEFECT_TRAINING_SIGNATURES.find((s) => s.id === 'pitting')!;
  const pathAt0 = buildDefectOverlayPoints(pitSig, 0);
  const pathAt35 = buildDefectOverlayPoints(pitSig, 35);
  assert.ok(pathAt0.startsWith('M '));
  assert.ok(pathAt0.includes(' L '));
  assert.notEqual(pathAt0, pathAt35);

  // Higher frequency decreases skin depth
  const dLow = computeSkinDepthMm(74, 20, 1);
  const dHigh = computeSkinDepthMm(74, 200, 1);
  assert.ok(dLow > dHigh * 2.5);

  // Internal 52% OD pit at 650mm triggers TEMA PLUG_OR_REJECT
  const internalPit = evaluateEddyCurrentSimulation({
    domain: 'internal',
    mode: 'bobbin_diff',
    alloyId: '316l_ss',
    frequencyKhz: 140,
    mixFrequencyKhz: 45,
    gainDb: 40,
    phaseRotationDeg: 0,
    liftOffMm: 0.1,
    fillFactorPct: 86,
    probePositionMm: 650,
    nullOffsetX: 0,
    nullOffsetY: 0,
    mixEnabled: false,
    highPassHz: 0,
    lowPassHz: 450,
    alarmThresholdPct: 40,
  });
  assert.equal(internalPit.codeVerdict, 'PLUG_OR_REJECT');
  assert.ok(internalPit.amplitudeV > 1);
  assert.ok(internalPit.stripChart.length > 20);
  assert.equal(internalPit.estimatedWallLossPct, 52);
  assert.equal(internalPit.cscanGrid.length, 72);

  // Dual-frequency Mix at baffle (470mm) suppresses carbon steel support plate noise
  const baffleMix = evaluateEddyCurrentSimulation({
    domain: 'internal',
    mode: 'bobbin_diff',
    alloyId: 'inconel_600',
    frequencyKhz: 160,
    mixFrequencyKhz: 40,
    gainDb: 40,
    phaseRotationDeg: 10,
    liftOffMm: 0.1,
    fillFactorPct: 85,
    probePositionMm: 470,
    nullOffsetX: 0,
    nullOffsetY: 0,
    mixEnabled: true,
    highPassHz: 0,
    lowPassHz: 450,
    alarmThresholdPct: 40,
  });
  assert.ok(baffleMix.baffleSuppressionPct >= 75);

  // External painted weld toe crack at 575mm
  const extCrack = evaluateEddyCurrentSimulation({
    domain: 'external',
    mode: 'weld_scan',
    alloyId: 'carbon_steel_sa179',
    frequencyKhz: 220,
    mixFrequencyKhz: 60,
    gainDb: 44,
    phaseRotationDeg: 0,
    liftOffMm: 0.8,
    fillFactorPct: 85,
    probePositionMm: 575,
    nullOffsetX: 0,
    nullOffsetY: 0,
    mixEnabled: false,
    highPassHz: 0,
    lowPassHz: 450,
    alarmThresholdPct: 40,
  });
  assert.equal(extCrack.codeVerdict, 'PLUG_OR_REJECT');
  assert.ok(extCrack.insideMetalPhysicsEn.includes('Lift-Off'));
  assert.equal(ET_PRESET_SCENARIOS.length, 11);
});

test('EddyCurrentDeviceConsole switches modern instruments, mechanism steps, and practical missions in AR & EN', () => {
  const ui = render(<EddyCurrentDeviceConsole language="ar" />);
  assert.ok(ui.getByTestId('et-hardware-chassis'));
  assert.ok(ui.getByTestId('et-instrument-screen-svg'));
  assert.ok(ui.getByTestId('et-worktable-svg-internal'));
  assert.ok(ui.getByTestId('et-inside-metal-physics'));
  assert.ok(ui.getByTestId('et-mechanism-training-panel'));

  // Select Zetec MIZ-200 MRPC instrument & verify nameplate + C-Scan
  fireEvent.click(ui.getByTestId('et-instrument-card-miz_200'));
  assert.ok(ui.getByTestId('et-active-instrument-badge').textContent?.includes('MIZ'));

  // Test mechanism step & flaw condition toggle
  fireEvent.click(ui.getByTestId('et-mech-step-4'));
  fireEvent.click(ui.getByTestId('et-mech-demo-od_pit'));
  assert.ok(ui.getByTestId('et-mechanism-diagram-svg'));

  // Switch to guided missions tab, load & verify Mission 3 (MRPC 52% OD Pit)
  fireEvent.click(ui.getByTestId('et-tab-missions'));
  fireEvent.click(ui.getByTestId('et-mission-load-mission_mrpc_plug'));
  fireEvent.click(ui.getByTestId('et-mission-verify-mission_mrpc_plug'));
  assert.ok(ui.getByTestId('et-mission-feedback').textContent?.includes('أحسنت'));

  // Test device hardkeys (MIX, FREEZE) & External mode + PEC CUI
  fireEvent.click(ui.getByTestId('et-hardkey-mix'));
  assert.ok(ui.getByTestId('et-hardkey-mix').textContent?.includes('ON'));
  fireEvent.click(ui.getByTestId('et-domain-external-btn'));
  assert.ok(ui.getByTestId('et-worktable-svg-external'));
  fireEvent.click(ui.getByTestId('et-instrument-card-eddyfi_lyft'));
  assert.ok(ui.getByTestId('et-active-instrument-badge').textContent?.includes('Lyft'));
  fireEvent.click(ui.getByTestId('et-verdict-choice-PLUG_OR_REJECT'));
  fireEvent.click(ui.getByTestId('et-submit-xp-btn'));
  assert.ok(ui.getByTestId('et-xp-logged-banner'));
  cleanup();

  // English render + softkeys + missions
  const enUi = render(<EddyCurrentDeviceConsole language="en" initialDomain="external" />);
  assert.ok(enUi.getByTestId('et-worktable-svg-external'));
  fireEvent.click(enUi.getByTestId('et-softkey-phase_null'));
  assert.ok(enUi.getByTestId('et-slider-phase'));
  fireEvent.click(enUi.getByTestId('et-tab-missions'));
  fireEvent.click(enUi.getByTestId('et-mission-load-mission_ext_pec_cui'));
  fireEvent.click(enUi.getByTestId('et-mission-verify-mission_ext_pec_cui'));
  assert.ok(enUi.getByTestId('et-mission-feedback').textContent?.includes('Verified'));
});

test('EddyCurrentDeviceConsole Defects Training Mode overlays defect signals and runs step-by-step tooltip guide in EN & AR', () => {
  const enUi = render(<EddyCurrentDeviceConsole language="en" />);
  const toggleBtn = enUi.getByTestId('et-defects-training-toggle');
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(enUi.queryByTestId('et-defects-overlay-group'), null);
  assert.equal(enUi.queryByTestId('et-defects-tooltip-guide'), null);

  // Switch to strip_skin (where XY plane is hidden), then activate Defects Training Mode -> should auto-switch to dual & show overlay
  fireEvent.click(enUi.getByTestId('et-screen-layout-strip_skin'));
  fireEvent.click(toggleBtn);
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'true');
  assert.ok(enUi.getByTestId('et-defects-overlay-group'));
  const guide = enUi.getByTestId('et-defects-tooltip-guide');
  assert.ok(guide.textContent?.includes('STEP 1/4'));
  assert.ok(guide.textContent?.includes('Flaw vs Base Metal Interference'));

  // Step forward & backward through tooltip guide
  fireEvent.click(enUi.getByTestId('et-tooltip-next-btn'));
  assert.ok(enUi.getByTestId('et-defects-tooltip-guide').textContent?.includes('STEP 2/4'));
  fireEvent.click(enUi.getByTestId('et-tooltip-prev-btn'));
  assert.ok(enUi.getByTestId('et-defects-tooltip-guide').textContent?.includes('STEP 1/4'));

  // Click Pitting and Intergranular Corrosion overlay chips
  fireEvent.click(enUi.getByTestId('et-overlay-sig-pitting'));
  assert.ok(enUi.getByTestId('et-defects-tooltip-guide').textContent?.includes('Pitting Corrosion'));
  assert.ok(enUi.getByTestId('et-defects-tooltip-guide').textContent?.includes('STEP 3/4'));

  fireEvent.click(enUi.getByTestId('et-overlay-sig-intergranular_corrosion'));
  assert.ok(enUi.getByTestId('et-defects-tooltip-guide').textContent?.includes('Intergranular Corrosion (IGC)'));

  // Close via tooltip X button
  fireEvent.click(enUi.getByTestId('et-tooltip-close-btn'));
  assert.equal(enUi.queryByTestId('et-defects-overlay-group'), null);
  assert.equal(enUi.queryByTestId('et-defects-tooltip-guide'), null);
  cleanup();

  // Arabic render verification
  const arUi = render(<EddyCurrentDeviceConsole language="ar" />);
  fireEvent.click(arUi.getByTestId('et-defects-training-toggle'));
  assert.ok(arUi.getByTestId('et-defects-overlay-group'));
  assert.ok(arUi.getByTestId('et-defects-tooltip-guide').textContent?.includes('دليل التفسير 1/4'));
});

test('NdtVirtualLabWorkbench opens full ET/RFT device and book-et links chapters 2-5 to topic-matched simulators', () => {
  const wb = render(<NdtVirtualLabWorkbench language="ar" />);
  fireEvent.click(wb.getByTestId('lab-mode-eddy-current-console'));
  assert.ok(wb.getByTestId('eddy-current-device-console'));
  cleanup();

  const bookEt = NDT_TEXTBOOKS.find((b) => b.id === 'book-et');
  assert.ok(bookEt);
  assert.equal(bookEt!.pages.find((p) => p.pageNumber === 2)?.experimentId, 'exp-et-skin-depth');
  assert.equal(bookEt!.pages.find((p) => p.pageNumber === 3)?.experimentId, 'exp-et-skin-depth');
  assert.equal(bookEt!.pages.find((p) => p.pageNumber === 4)?.experimentId, 'exp-et-impedance-phase');
  assert.equal(bookEt!.pages.find((p) => p.pageNumber === 5)?.experimentId, 'exp-et-probes-liftoff');

  // Lesson scope renders focused Skin Depth micro-sim instead of the full instrument console
  const lessonUi = render(
    <InteractiveBookExperiment experimentId="exp-et-skin-depth" language="ar" scope="lesson" topicFocus="skin_depth" />
  );
  assert.ok(lessonUi.getByTestId('simulator-exp-et-skin-depth'));
  assert.ok(lessonUi.getByTestId('et-skin-depth-micro-sim'));
  assert.equal(lessonUi.queryByTestId('et-hardware-chassis'), null);
  cleanup();

  // Full scope renders complete ET hardware console
  const fullUi = render(<InteractiveBookExperiment experimentId="exp-et-skin-depth" language="ar" scope="full" />);
  assert.ok(fullUi.getByTestId('simulator-exp-et-skin-depth'));
  assert.ok(fullUi.getByTestId('et-hardware-chassis'));
});

test('All 5 Eddy Current NDE-Ed lessons & book-et chapters render dedicated interactive ET simulators in AR & EN', async () => {
  const { NDE_ED_LESSON_SIMULATOR_MAP } = await import('../src/data/lessonSimulatorMap');
  const { NdeEdCourseCatalog } = await import('../src/components/academy/NdeEdCourseCatalog');

  assert.equal(NDE_ED_LESSON_SIMULATOR_MAP['et-principles'], 'exp-et-skin-depth');
  assert.equal(NDE_ED_LESSON_SIMULATOR_MAP['et-probes'], 'exp-et-probes-liftoff');
  assert.equal(NDE_ED_LESSON_SIMULATOR_MAP['et-impedance'], 'exp-et-impedance-phase');
  assert.equal(NDE_ED_LESSON_SIMULATOR_MAP['et-applications'], 'exp-et-applications-crack-tube');
  assert.equal(NDE_ED_LESSON_SIMULATOR_MAP['et-advanced'], 'exp-et-advanced-multifreq-pec-rft');

  const bookEt = NDT_TEXTBOOKS.find((b) => b.id === 'book-et');
  assert.equal(
    bookEt!.pages.find((p) => p.pageNumber === 6)?.experimentId,
    'exp-et-applications-crack-tube'
  );
  assert.equal(
    bookEt!.pages.find((p) => p.pageNumber === 7)?.experimentId,
    'exp-et-advanced-multifreq-pec-rft'
  );

  // 1. Probes & Lift-Off Lab (EN & AR + Eddyfi ECA/TECA Connector Specs)
  const probesUi = render(<InteractiveBookExperiment experimentId="exp-et-probes-liftoff" language="en" />);
  assert.ok(probesUi.getByTestId('simulator-exp-et-probes-liftoff'));
  assert.ok(probesUi.getByTestId('et-probe-cross-section-svg'));
  assert.ok(probesUi.getByTestId('et-probe-connector-bar'));
  fireEvent.click(probesUi.getByTestId('et-probe-type-eca_array'));
  assert.ok(probesUi.getByTestId('et-probe-connector-bar').textContent?.includes('Hypertronics'));
  fireEvent.click(probesUi.getByTestId('et-probe-type-differential'));
  fireEvent.click(probesUi.getByTestId('et-probe-feature-gradual_thinning'));
  assert.ok(probesUi.getByTestId('et-probe-diagnostic-box').textContent?.includes('Critical pitfall'));
  fireEvent.click(probesUi.getByTestId('et-probe-type-absolute'));
  assert.ok(probesUi.getByTestId('et-probe-diagnostic-box').textContent?.includes('Absolute mode excels'));
  cleanup();

  // 2. Complex Impedance Plane & Filtering Lab
  const impUi = render(<InteractiveBookExperiment experimentId="exp-et-impedance-phase" language="en" />);
  assert.ok(impUi.getByTestId('simulator-exp-et-impedance-phase'));
  fireEvent.click(impUi.getByTestId('et-imp-align-liftoff-btn'));
  assert.ok(impUi.getByText(/Lift-Off Horizontal ✓/));
  fireEvent.change(impUi.getByTestId('et-imp-hp-slider'), { target: { value: '38' } });
  assert.ok(impUi.getByTestId('et-imp-overfilter-warning'));
  cleanup();

  // 3. Applications: Crack Orientation, ASME/API Tube Plugging & 13-Alloy Recommendation
  const appUi = render(<InteractiveBookExperiment experimentId="exp-et-applications-crack-tube" language="ar" />);
  assert.ok(appUi.getByTestId('simulator-exp-et-applications-crack-tube'));
  fireEvent.click(appUi.getByTestId('et-app-twopass-btn'));
  assert.ok(appUi.getByTestId('et-app-crack-svg'));
  fireEvent.click(appUi.getByTestId('et-app-mode-tube_plugging'));
  assert.equal(appUi.getByTestId('et-app-tube-verdict').textContent, 'PLUG');
  fireEvent.click(appUi.getByTestId('et-app-tube-ind-od_18'));
  assert.equal(appUi.getByTestId('et-app-tube-verdict').textContent, 'ACCEPT');
  fireEvent.click(appUi.getByTestId('et-app-mode-metrology'));
  assert.ok(appUi.getByTestId('et-app-alloy-select'));
  fireEvent.change(appUi.getByTestId('et-app-alloy-select'), { target: { value: 'duplex_2205' } });
  assert.ok(appUi.getByTestId('et-app-metal-technique-card').textContent?.includes('MFL'));
  cleanup();

  // 4. Advanced: Multi-Frequency Mixing Auto-Mix, PEC, RFT, Eddyfi ECA/TECA, NFT/MFL/IRIS & Limits
  const advUi = render(<InteractiveBookExperiment experimentId="exp-et-advanced-multifreq-pec-rft" language="en" />);
  assert.ok(advUi.getByTestId('simulator-exp-et-advanced-multifreq-pec-rft'));
  fireEvent.click(advUi.getByTestId('et-adv-automix-btn'));
  assert.ok(advUi.getByTestId('et-adv-mix-suppression').textContent?.includes('100%'));
  fireEvent.click(advUi.getByTestId('et-adv-mode-rft_steel'));
  assert.ok(advUi.getByTestId('et-adv-rft-svg'));
  fireEvent.click(advUi.getByTestId('et-adv-mode-eddyfi_eca_teca'));
  assert.ok(advUi.getByTestId('et-adv-eddyfi-arrays-panel'));
  fireEvent.click(advUi.getByTestId('et-adv-mode-nft_mfl_iris'));
  assert.ok(advUi.getByTestId('et-adv-nft-mfl-iris-panel'));
  fireEvent.click(advUi.getByTestId('et-adv-mode-explicit_limits'));
  assert.ok(advUi.getByTestId('et-adv-limits-statement'));
  cleanup();

  // 5. Verify NdeEdCourseCatalog opens ET lessons with dedicated embedded simulators
  localStorage.setItem(
    'insco_nde_ed_progress_v1',
    JSON.stringify({
      completedLessons: ['et-principles'],
      quizAnswers: {},
      exercisesRevealed: [],
      finalScores: {},
      updatedAt: new Date().toISOString(),
    })
  );
  const catalogUi = render(<NdeEdCourseCatalog language="en" initialCourseId="nde-et" />);
  fireEvent.click(catalogUi.getAllByRole('button', { name: /Probes, coupling and lift-off/i })[0]);
  assert.ok(catalogUi.getByTestId('nde-ed-lesson-simulator'));
  assert.ok(catalogUi.getByTestId('simulator-exp-et-probes-liftoff'));
});

test('ET Calibration Engine computes f90, 40 deg 100% TW phase, 8Vpp gain, and 6-step ASME/Surface validation', async () => {
  const {
    computeRecommendedF90Khz,
    evaluateEtCalibrationState,
    ET_ASME_TUBING_CAL_ZONES,
    ET_SURFACE_EDM_CAL_ZONES,
  } = await import('../src/data/eddyCurrentEngine');

  assert.equal(ET_ASME_TUBING_CAL_ZONES.length, 7);
  assert.equal(ET_SURFACE_EDM_CAL_ZONES.length, 6);

  const f90Ss = computeRecommendedF90Khz(74, 1.65);
  assert.ok(f90Ss >= 80 && f90Ss <= 180);

  // Uncalibrated baseline fails calibration
  const uncalibrated = evaluateEtCalibrationState({
    standardId: 'asme_tubing_sb163',
    alloyId: '316l_ss',
    frequencyKhz: 110,
    mixFrequencyKhz: 40,
    gainDb: 34,
    phaseRotationDeg: 0,
    shimThicknessMm: 0.5,
    probePositionMm: 85,
    nullCapturedX: 0,
    nullCapturedY: 0,
    nullApplied: false,
    mixEnabled: false,
    mixAngleOffsetDeg: 15,
    recordedCurveZones: [],
  });
  assert.equal(uncalibrated.isFullyCalibrated, false);
  assert.ok(uncalibrated.readinessPct < 50);

  // Capture clean null residual on cal_zero_ref and run calibrated ASME parameters
  const calibrated = evaluateEtCalibrationState({
    standardId: 'asme_tubing_sb163',
    alloyId: '316l_ss',
    frequencyKhz: f90Ss,
    mixFrequencyKhz: 40,
    gainDb: 38,
    phaseRotationDeg: 18,
    shimThicknessMm: 0.5,
    probePositionMm: 220,
    nullCapturedX: uncalibrated.rawX,
    nullCapturedY: uncalibrated.rawY,
    nullApplied: true,
    mixEnabled: true,
    mixAngleOffsetDeg: 0,
    recordedCurveZones: ['cal_100_tw', 'cal_80_od', 'cal_60_od', 'cal_40_od'],
  });
  assert.equal(calibrated.isFullyCalibrated, true);
  assert.equal(calibrated.readinessPct, 100);
  assert.equal(calibrated.hole100PhaseDeg, 40);
  assert.ok(calibrated.primaryGainVpp >= 7.0 && calibrated.primaryGainVpp <= 9.0);
  assert.ok(calibrated.tspSuppressionPct >= 80);

  // Verify Surface EDM + %IACS calibrated state passes too (after nulling on surf_zero_ref)
  const surfPreNull = evaluateEtCalibrationState({
    standardId: 'surface_edm_iacs',
    alloyId: 'al_7075_t6',
    frequencyKhz: 240,
    mixFrequencyKhz: 50,
    gainDb: 38,
    phaseRotationDeg: 0,
    shimThicknessMm: 0.5,
    probePositionMm: 95,
    nullCapturedX: 0,
    nullCapturedY: 0,
    nullApplied: false,
    mixEnabled: false,
    mixAngleOffsetDeg: 0,
    recordedCurveZones: [],
  });
  const surfCal = evaluateEtCalibrationState({
    standardId: 'surface_edm_iacs',
    alloyId: 'al_7075_t6',
    frequencyKhz: 240,
    mixFrequencyKhz: 50,
    gainDb: 38,
    phaseRotationDeg: 18,
    shimThicknessMm: 0.5,
    probePositionMm: 745,
    nullCapturedX: surfPreNull.rawX,
    nullCapturedY: surfPreNull.rawY,
    nullApplied: true,
    mixEnabled: true,
    mixAngleOffsetDeg: 0,
    recordedCurveZones: ['surf_edm_02', 'surf_edm_05', 'surf_edm_10'],
  });
  assert.equal(surfCal.isFullyCalibrated, true);
  assert.equal(surfCal.readinessPct, 100);
});

test('EddyCurrentDeviceConsole opens Full ET Calibration Lab, auto-calibrates, certifies, and transfers to live console in AR & EN', () => {
  const arUi = render(<EddyCurrentDeviceConsole language="ar" />);
  fireEvent.click(arUi.getByTestId('et-workspace-calibration-btn'));
  assert.ok(arUi.getByTestId('eddy-current-calibration-lab'));
  assert.ok(arUi.getByTestId('et-cal-block-svg'));
  assert.ok(arUi.getByTestId('et-cal-lissajous-svg'));
  assert.ok(arUi.getByTestId('et-cal-curve-svg'));

  // Switch to Surface EDM standard & back to ASME
  fireEvent.click(arUi.getByTestId('et-cal-std-surface'));
  fireEvent.click(arUi.getByTestId('et-cal-std-asme'));

  // Run auto-calibrate -> readiness reaches 100% (6/6)
  fireEvent.click(arUi.getByTestId('et-cal-auto-complete-btn'));
  assert.ok(arUi.getByTestId('et-cal-readiness-pct').textContent?.includes('100%'));

  // Sign off certificate
  fireEvent.click(arUi.getByTestId('et-cal-certify-btn'));
  assert.ok(arUi.getByTestId('et-cal-certificate-card'));

  // Transfer calibrated parameters to live console
  fireEvent.click(arUi.getByTestId('et-cal-transfer-to-console-btn'));
  assert.ok(arUi.getByTestId('et-hardware-chassis'));
  assert.ok(arUi.getByTestId('et-hardkey-mix').textContent?.includes('ON'));
  cleanup();

  // English Calibration Lab smoke check
  const enUi = render(<EddyCurrentDeviceConsole language="en" initialWorkspaceView="calibration" />);
  assert.ok(enUi.getByTestId('eddy-current-calibration-lab'));
  fireEvent.click(enUi.getByTestId('et-cal-setf90-btn'));
  fireEvent.click(enUi.getByTestId('et-cal-null-btn'));
  fireEvent.click(enUi.getByTestId('et-cal-align-phase-btn'));
  fireEvent.click(enUi.getByTestId('et-cal-auto-gain-btn'));
  assert.ok(enUi.getByTestId('et-cal-step-step_null').textContent?.includes('PASS'));
});

test('EddyCurrentDeviceConsole launches Eddyfi Magnifi/Lyft Software View and Connections/13-Metals Studio', () => {
  const ui = render(<EddyCurrentDeviceConsole language="ar" />);

  // 1. Select Eddyfi Reddy -> should activate external domain & Sharck TECA software Magnifi GO
  fireEvent.click(ui.getByTestId('et-instrument-card-eddyfi_reddy'));
  assert.ok(ui.getByTestId('et-active-instrument-badge').textContent?.includes('Reddy'));
  assert.ok(ui.getByTestId('et-worktable-svg-external'));

  // 2. Open Eddyfi Software UI ("سوفت الجهاز")
  fireEvent.click(ui.getByTestId('et-workspace-software-btn'));
  assert.ok(ui.getByTestId('eddyfi-magnifi-software-view'));
  assert.ok(ui.getByTestId('et-software-title-badge').textContent?.includes('Magnifi'));
  assert.ok(ui.getByTestId('et-software-cscan-svg'));

  // Test Software Ribbon Tabs: Setup Wizard, Tubesheet Map, Report Table
  fireEvent.click(ui.getByTestId('et-software-tab-setup_wizard'));
  assert.ok(ui.getByTestId('et-software-setup-wizard'));
  fireEvent.click(ui.getByTestId('et-software-tab-tubesheet_map'));
  assert.ok(ui.getByTestId('et-software-tubesheet-map'));
  fireEvent.click(ui.getByTestId('et-tubesheet-cell-R3-C4'));
  fireEvent.click(ui.getByTestId('et-sw-log-entry-btn'));
  fireEvent.click(ui.getByTestId('et-software-tab-report_table'));
  assert.ok(ui.getByTestId('et-software-report-table').textContent?.includes('4'));

  // 3. Open Hardware Connections, Pinouts, Coil Schematics & 13-Metals Studio
  fireEvent.click(ui.getByTestId('et-workspace-wiring-btn'));
  assert.ok(ui.getByTestId('et-connections-wiring-studio'));
  fireEvent.click(ui.getByTestId('et-wiring-inst-ectane_3'));
  assert.ok(ui.getByTestId('et-wiring-diagram-svg'));
  assert.ok(ui.getByTestId('et-wiring-hardware-section').textContent?.includes('41-Pin Amphenol'));

  // Coil bridge circuits tab
  fireEvent.click(ui.getByTestId('et-wiring-tab-coil_circuits'));
  assert.ok(ui.getByTestId('et-coil-schematic-svg'));
  fireEvent.click(ui.getByTestId('et-coil-topology-rft_remote_field'));
  assert.ok(ui.getByTestId('et-wiring-coils-section').textContent?.includes('2.5 OD'));

  // All 13 Engineering Metals tab -> load Duplex 2205 directly into console
  fireEvent.click(ui.getByTestId('et-wiring-tab-metals_matrix'));
  assert.ok(ui.getByTestId('et-wiring-metals-section'));
  fireEvent.click(ui.getByTestId('et-metals-filter-lightly_magnetic'));
  assert.ok(ui.getByTestId('et-metal-card-duplex_2205'));
  assert.ok(ui.getByTestId('et-metal-card-monel_400'));
  fireEvent.click(ui.getByTestId('et-metal-load-duplex_2205'));

  // Verify studio transferred Duplex 2205 into live Ectane 3 console
  assert.ok(ui.getByTestId('et-hardware-chassis'));
  assert.ok(ui.getByTestId('et-inside-metal-physics').textContent?.includes('2205'));
});

test('ET AR/3D/4D/7D Practical Exam evaluator and spatial exam workspace score calibration, scan coverage, and log grade', async () => {
  const { ET_PRACTICAL_EXAM_SCENARIOS, evaluateEtPracticalExam } = await import(
    '../src/data/eddyCurrentEngine'
  );
  assert.equal(ET_PRACTICAL_EXAM_SCENARIOS.length, 4);

  const reddyScenario = ET_PRACTICAL_EXAM_SCENARIOS.find(
    (s) => s.id === 'et_prac_reddy_weld_teca'
  )!;
  assert.ok(reddyScenario);

  const reddyInputsFail = {
    domain: 'internal' as const,
    mode: 'bobbin_diff' as const,
    alloyId: '316l_ss' as const,
    frequencyKhz: 140,
    mixFrequencyKhz: 40,
    gainDb: 40,
    phaseRotationDeg: 0,
    liftOffMm: 0.1,
    fillFactorPct: 85,
    probePositionMm: 100,
    nullOffsetX: 0,
    nullOffsetY: 0,
    mixEnabled: false,
    highPassHz: 0,
    lowPassHz: 450,
    alarmThresholdPct: 40,
  };
  const failOut = evaluateEddyCurrentSimulation(reddyInputsFail);
  const failResult = evaluateEtPracticalExam(reddyScenario, {
    instrumentId: 'ectane_3',
    inputs: reddyInputsFail,
    output: failOut,
    coverageBucketsPct: 20,
    spatialDimensionMode: '3d',
    xrayFluxVisible: false,
    arHudVisible: false,
    wavePhaseScrubbed: false,
    nullBalanced: false,
    traineeDisposition: 'ACCEPT',
  });
  assert.equal(failResult.passed, false);
  assert.ok(failResult.calibrationQualityPct < 55);

  const reddyInputsPass = {
    domain: 'external' as const,
    mode: 'teca_tangential_weld' as const,
    alloyId: 'carbon_steel_sa179' as const,
    frequencyKhz: 120,
    mixFrequencyKhz: 40,
    gainDb: 44,
    phaseRotationDeg: 12,
    liftOffMm: 1.0,
    fillFactorPct: 86,
    probePositionMm: 575,
    nullOffsetX: 1.2,
    nullOffsetY: 0.6,
    mixEnabled: false,
    highPassHz: 0,
    lowPassHz: 450,
    alarmThresholdPct: 40,
  };
  const passOut = evaluateEddyCurrentSimulation(reddyInputsPass);
  const passResult = evaluateEtPracticalExam(reddyScenario, {
    instrumentId: 'eddyfi_reddy',
    inputs: reddyInputsPass,
    output: passOut,
    coverageBucketsPct: 100,
    spatialDimensionMode: 'ar',
    xrayFluxVisible: true,
    arHudVisible: true,
    wavePhaseScrubbed: true,
    nullBalanced: true,
    traineeDisposition: 'PLUG_OR_REJECT',
  });
  assert.equal(passResult.passed, true);
  assert.equal(passResult.stepsPassedCount, 6);
  assert.ok(passResult.overallScorePct >= 95);

  // Render full UI exam workspace inside EddyCurrentDeviceConsole
  const ui = render(<EddyCurrentDeviceConsole language="ar" />);
  fireEvent.click(ui.getByTestId('et-workspace-ar-exam-btn'));
  assert.ok(ui.getByTestId('et-ar-4d-7d-exam-panel'));
  assert.ok(ui.getByTestId('et-spatial-3d-svg'));
  assert.ok(ui.getByTestId('et-prac-checklist'));

  // Select Eddyfi Reddy Sharck TECA weld crack scenario & switch AR/4D/7D viewport modes
  fireEvent.click(ui.getByTestId('et-prac-scenario-et_prac_reddy_weld_teca'));
  fireEvent.click(ui.getByTestId('et-spatial-mode-4d'));
  fireEvent.click(ui.getByTestId('et-spatial-mode-7d'));
  fireEvent.click(ui.getByTestId('et-spatial-mode-ar'));

  // Apply optimal exam calibration & sweep, set final code verdict, and grade
  fireEvent.click(ui.getByTestId('et-prac-auto-cal-btn'));
  fireEvent.click(ui.getByTestId('et-prac-verdict-PLUG_OR_REJECT'));

  assert.equal(ui.getByTestId('et-prac-cov-pct').textContent, '100%');
  assert.ok(Number(ui.getByTestId('et-prac-overall-score').textContent?.replace('%', '')) >= 95);

  fireEvent.click(ui.getByTestId('et-prac-submit-grade-btn'));
  const banner = ui.getByTestId('et-prac-scorecard-banner');
  assert.ok(banner.textContent?.includes('XP'));
  assert.equal(ui.container.querySelectorAll('.whitespace-nowrap').length, 0);
});
