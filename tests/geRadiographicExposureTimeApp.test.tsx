import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import {
  calculateIsotopeDecay,
  calculateGeRadiographicExposure,
  getAsmeMaxUg,
  getAsmeWireIqi,
  GE_ISOTOPES,
  GE_STRUCTURIX_FILMS
} from '../src/utils/geExposureTimeEngine';
import {
  generateGeRadiographicExposurePdf,
  generateGeConversionLogPdf
} from '../src/utils/geRadiographicExposurePdfGenerator';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/-Project-/#academy' });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  Element: dom.window.Element,
  Node: dom.window.Node,
  SVGElement: dom.window.SVGElement,
  SVGPathElement: dom.window.SVGPathElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event
});

if (!globalThis.requestAnimationFrame) {
  const raf = (cb: FrameRequestCallback) => {
    const handle = setTimeout(() => cb(performance.now()), 16) as unknown as { unref?: () => void };
    handle.unref?.();
    return handle as unknown as number;
  };
  const caf = (id: number) => clearTimeout(id);
  globalThis.requestAnimationFrame = raf;
  globalThis.cancelAnimationFrame = caf;
  (dom.window as unknown as Window).requestAnimationFrame = raf;
  (dom.window as unknown as Window).cancelAnimationFrame = caf;
}

if (!globalThis.URL.createObjectURL) {
  globalThis.URL.createObjectURL = () => 'blob:mock-pdf-url';
}
if (!globalThis.URL.revokeObjectURL) {
  globalThis.URL.revokeObjectURL = () => {};
}

const { render, fireEvent, cleanup, screen, waitFor } = await import('@testing-library/react');
const {
  GeRadiographicExposureTimeApp,
  GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY,
  GE_PB_GHOST_TRAIL_VISIBLE_STORAGE_KEY,
  GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY,
  getPbGhostTrailAnimationConfig,
  computePbGhostTrailEndpoint,
  buildConversionLogCsv,
  buildExposureLogCsv,
  buildConversionLogJson,
  buildStandaloneConversionLogJson,
  getUnitConversionFormula,
  computeBeamDecayProfile,
  interpolateBeamDecayAtNorm,
  compute4dDecayShiftSnapshot,
  computeThicknessExposureTrendSeries,
  computeUnitConversionDistribution,
  GE_INDUSTRY_PRESETS,
  GE_PRESET_COMPLEXITIES,
  GE_PRESET_SEARCH_STORAGE_KEY,
  readPresetSearchQueryFromStorage,
  GE_CATEGORY_SORT_STORAGE_KEY,
  readCategorySortOrderFromStorage,
  GE_CUSTOM_PRESETS_STORAGE_KEY,
  GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY,
  GE_CUSTOM_PRESET_CATEGORIES,
  sortPresetCategories,
  sortCustomUserPresets,
  readCustomUserPresetsFromStorage,
  readCustomPresetCategoriesFromStorage,
  buildCustomPresetsJson,
  GE_CROSS_SECTION_BASE_WIDTH,
  GE_CROSS_SECTION_BASE_HEIGHT,
  GE_DEFAULT_CROSS_SECTION_VIEWPORT,
  computeZoomedCrossSectionViewport,
  buildThicknessTrendChartExportSvg
} = await import('../src/components/academy/virtuallab/GeRadiographicExposureTimeApp');
const { computeLongitudinalPenetrationModel } = await import(
  '../src/components/academy/virtuallab/LongitudinalWavePenetrationSim'
);
const { NdtVirtualLabWorkbench } = await import('../src/components/academy/virtuallab/NdtVirtualLabWorkbench');
const { RadiographicTestingLab } = await import('../src/components/academy/virtuallab/RadiographicTestingLab');
const { InteractiveWorkshops } = await import('../src/components/academy/InteractiveWorkshops');
const { ArCompleteRtCodeSimulator } = await import('../src/components/academy/virtuallab/ArCompleteRtCodeSimulator');

afterEach(() => {
  cleanup();
  localStorage.removeItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY);
  localStorage.removeItem(GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY);
  localStorage.removeItem(GE_PRESET_SEARCH_STORAGE_KEY);
  localStorage.removeItem(GE_CATEGORY_SORT_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);
});

test('calculateIsotopeDecay accurately computes radioactive decay for Ir-192 and Se-75', () => {
  // 1. Ir-192: 100 Ci, half-life 73.83 days. After exactly 73.83 days -> 50 Ci (50% remaining)
  const d0 = '2026-01-01';
  const d1 = '2026-03-16'; // ~74 days later
  const irDecay = calculateIsotopeDecay(100, d0, d1, GE_ISOTOPES.ir192.halfLifeDays);
  assert.ok(irDecay.daysElapsed >= 73 && irDecay.daysElapsed <= 75);
  assert.ok(irDecay.currentCi >= 48 && irDecay.currentCi <= 52, `Expected ~50 Ci, got ${irDecay.currentCi}`);

  // 2. Se-75: 60 Ci, after 0 days -> 60 Ci
  const se0 = calculateIsotopeDecay(60, '2026-05-01', '2026-05-01', GE_ISOTOPES.se75.halfLifeDays);
  assert.equal(se0.daysElapsed, 0);
  assert.equal(se0.currentCi, 60);
});

test('calculateGeRadiographicExposure conforms to inverse square law and film speed', () => {
  // Baseline test on 12mm carbon steel, Ir-192 45 Ci, Agfa D7, SFD 70cm
  const baseline = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd7',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true
  });

  assert.ok(baseline.calculatedTotalSeconds > 20 && baseline.calculatedTotalSeconds < 600, 'Baseline exposure in field range');
  assert.ok(baseline.passesAsmeUg, 'Should pass ASME Section V geometric unsharpness');
  assert.ok(baseline.controlledAreaPerimeter2mR_Meters > 0);

  // If SFD is doubled to 140cm, exposure time should quadruple by the Inverse Square Law (~4x)
  const doubledSfd = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd7',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 140, // 2x SFD
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true
  });

  const ratio = doubledSfd.calculatedTotalSeconds / baseline.calculatedTotalSeconds;
  assert.ok(ratio >= 3.8 && ratio <= 4.2, `Expected ~4x time ratio for 2x SFD, got ${ratio}`);

  // Structurix D4 is ~2.3x slower than D7, requiring more exposure
  const d4Film = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd4',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true
  });

  assert.ok(d4Film.calculatedTotalSeconds > baseline.calculatedTotalSeconds, 'D4 must require more exposure time than D7');
});

test('GeRadiographicExposureTimeApp renders with authentic GE controls, decay tracking, and live clock', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Title and branding
  assert.ok(ui.getByTestId('ge-exposure-calculator-app'));
  assert.ok(ui.getByText(/GE \/ Waygate Radiographic Exposure Time App/i));

  // Calculated exposure display
  const display = ui.getByTestId('ge-calculated-exposure-display');
  assert.ok(display);
  assert.ok(ui.getByTestId('ge-curie-minutes'));
  assert.ok(ui.getByTestId('ge-effective-thickness'));
  assert.ok(ui.getByTestId('ge-ug-metric'));

  // Quick preset loading: 2" Pipe Elliptical
  fireEvent.click(ui.getByTestId('preset-pipe-2in'));
  const techSelect = ui.getByTestId('ge-select-technique') as HTMLSelectElement;
  assert.equal(techSelect.value, 'dwdi_elliptical');

  // Switch film to Agfa D4
  const filmSelect = ui.getByTestId('ge-select-film');
  fireEvent.change(filmSelect, { target: { value: 'd4' } });

  // Live timer controls
  const startBtn = ui.getByTestId('ge-timer-start-btn');
  assert.ok(startBtn);
  fireEvent.click(startBtn);
  assert.ok(ui.getByTestId('ge-timer-pause-btn'));
  fireEvent.click(ui.getByTestId('ge-timer-pause-btn'));

  // Reset timer
  fireEvent.click(ui.getByTestId('ge-timer-reset-btn'));
  assert.ok(ui.getByTestId('ge-timer-start-btn'));

  // Open technique sheet modal
  fireEvent.click(ui.getByTestId('ge-technique-sheet-btn'));
  assert.ok(ui.getByText(/ASME Sec V Article 2 Radiographic Technique Card/i));
});

test('GeRadiographicExposureTimeApp renders seamlessly in Arabic RTL layout', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="ar" />);

  assert.ok(ui.getByText(/حاسبة وقت التعريض الإشعاعي المعتمدة/i));
  assert.ok(ui.getByText(/زمن التعريض المحسوب بدقة GE/i));
  assert.ok(ui.getByTestId('preset-pipe-6in'));
});

test('NdtVirtualLabWorkbench mode selector switches to GE Exposure Time App', () => {
  const ui = render(<NdtVirtualLabWorkbench language="en" />);

  // Mode button presence
  const modeBtn = ui.getByTestId('lab-mode-ge-exposure-calc');
  assert.ok(modeBtn);

  // Click to open GE app
  fireEvent.click(modeBtn);
  assert.ok(ui.getByTestId('ge-exposure-calculator-app'));
  assert.ok(ui.getByTestId('ge-calculated-exposure-display'));
});

test('RadiographicTestingLab allows launching GE Exposure Time App and applying calculated time', () => {
  const ui = render(<RadiographicTestingLab language="en" />);

  // Proceed to exposure stage
  fireEvent.click(ui.getByRole('button', { name: /Proceed to Exposure & Shooting/i }));

  // Click GE Exposure Time App button
  const geBtn = ui.getByTestId('rt-open-ge-exposure-calculator-btn');
  assert.ok(geBtn);
  fireEvent.click(geBtn);

  // GE app modal is visible
  assert.ok(ui.getByTestId('ge-exposure-calculator-app'));

  // Click Apply to RT Lab button
  const applyBtn = ui.getByTestId('ge-apply-to-lab-btn');
  assert.ok(applyBtn);
  fireEvent.click(applyBtn);

  // Modal closes and applied time is synced
  assert.equal(ui.queryByTestId('ge-apply-to-lab-btn'), null);
});

test('calculateGeRadiographicExposure reduces exposure time by ~45% in ASME T-282.1 dual composite mode', () => {
  const singleInput = {
    sourceType: 'ir192' as const,
    materialId: 'carbon_steel' as const,
    filmId: 'd7' as const,
    technique: 'dwsi_contact' as const,
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true
  };

  const singleResult = calculateGeRadiographicExposure(singleInput);

  const dualCompositeResult = calculateGeRadiographicExposure({
    ...singleInput,
    multiFilmConfig: {
      mode: 'dual_composite',
      primaryFilmId: 'd7'
    }
  });

  assert.equal(dualCompositeResult.isMultiFilm, true);
  assert.equal(dualCompositeResult.filmLoadingMode, 'dual_composite');
  assert.equal(dualCompositeResult.multiFilmTimeFactor, 0.55);
  // Time should be approximately 0.55 * singleResult time
  const expectedSecs = Math.round(singleResult.calculatedTotalSeconds * 0.55);
  assert.equal(dualCompositeResult.calculatedTotalSeconds, expectedSecs);
  assert.ok(dualCompositeResult.calculatedTotalSeconds < singleResult.calculatedTotalSeconds);
  assert.equal(
    dualCompositeResult.compositeSuperimposedDensity,
    Number((dualCompositeResult.film1PredictedDensity + dualCompositeResult.film2PredictedDensity!).toFixed(2))
  );
  assert.ok(dualCompositeResult.compositeSuperimposedDensity >= 2.4 && dualCompositeResult.compositeSuperimposedDensity <= 2.6);
  assert.ok(dualCompositeResult.film1PredictedDensity > 0);
  assert.ok(dualCompositeResult.film2PredictedDensity! > 0);
});

test('calculateGeRadiographicExposure calculates wide-latitude different film combinations and interleaf lead attenuation', () => {
  const wideLatResult = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd4', // Front film: D4 (Class I, slower, fine grain)
    technique: 'dwsi_contact',
    materialThicknessMm: 16.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true,
    multiFilmConfig: {
      mode: 'dual_different',
      primaryFilmId: 'd4',
      secondaryFilmId: 'd7', // Back film: D7 (Class II, faster)
      hasInterleafLeadScreen: true,
      wideLatitudeGoverning: 'primary_film'
    }
  });

  assert.equal(wideLatResult.isMultiFilm, true);
  assert.equal(wideLatResult.filmLoadingMode, 'dual_different');
  assert.equal(wideLatResult.hasInterleafLeadScreen, true);
  assert.ok(wideLatResult.speedRatioDescription.includes('D4') && wideLatResult.speedRatioDescription.includes('D7'));
  assert.equal(wideLatResult.primaryFilmSpec.id, 'd4');
  assert.equal(wideLatResult.secondaryFilmSpec?.id, 'd7');
  assert.ok(wideLatResult.film1PredictedDensity > 0);
  assert.ok(wideLatResult.film2PredictedDensity! > wideLatResult.film1PredictedDensity, 'Faster D7 back film should achieve higher optical density');
});

test('GeRadiographicExposureTimeApp renders Recent Sources quick-switch chips and allows instant switching', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Should render recent source chips
  const irChip = ui.getByTestId('recent-source-chip-ir192');
  const seChip = ui.getByTestId('recent-source-chip-se75');
  assert.ok(irChip);
  assert.ok(seChip);

  // Click Se-75 chip to switch source
  fireEvent.click(seChip);
  const sourceSelect = ui.getByTestId('ge-select-source-type') as HTMLSelectElement;
  assert.equal(sourceSelect.value, 'se75');

  // Verify recent sources reordered with Se-75 first
  const updatedSeChip = ui.getByTestId('recent-source-chip-se75');
  assert.ok(updatedSeChip.classList.contains('bg-amber-500'));
});

test('GeRadiographicExposureTimeApp allows switching film loading modes and configures multi-film options', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Initially in single film mode
  assert.equal(ui.queryByTestId('ge-multi-film-badge'), null);

  // Switch to Dual Composite mode
  const dualCompBtn = ui.getByTestId('ge-film-loading-mode-dual-composite');
  fireEvent.click(dualCompBtn);

  // Badge should now appear in HUD
  const multiFilmBadge = ui.getByTestId('ge-multi-film-badge');
  assert.ok(multiFilmBadge);
  assert.ok(ui.getByText(/Dual Composite Superimposed \(ASME T-282\.1\)/i));
  assert.ok(ui.getByText(/-45% time/i));

  // Switch to Wide-Latitude Dual Different mode
  const wideLatBtn = ui.getByTestId('ge-film-loading-mode-dual-different');
  fireEvent.click(wideLatBtn);

  // Secondary film selector, interleaf toggle, and governing select should now be visible
  const secondarySelect = ui.getByTestId('ge-select-secondary-film') as HTMLSelectElement;
  assert.ok(secondarySelect);
  const interleafToggle = ui.getByTestId('ge-interleaf-screen-toggle') as HTMLInputElement;
  assert.ok(interleafToggle);
  assert.equal(interleafToggle.checked, false);

  // Toggle interleaf screen
  fireEvent.click(interleafToggle);
  assert.equal(interleafToggle.checked, true);
  assert.ok(ui.getByText(/\+0\.025mm Pb Interleaf/i));
});

test('generateGeRadiographicExposurePdf builds valid formatted PDF document with all engineering parameters', () => {
  const doc = generateGeRadiographicExposurePdf({
    reportNumber: 'RT-EXP-TEST-001',
    reportDate: '2026-11-06',
    clientName: 'INSCO Test Client',
    projectFacility: 'Cairo Fabrication Yard',
    weldJointId: 'WJ-PIPE-04',
    leadRadiographer: 'Eng. Ahmed Level II',
    radiographerLevel: 'Level II',
    inspectorCertNumber: 'INSCO-RT-4421',

    sourceType: 'ir192',
    isotopeSpec: GE_ISOTOPES.ir192,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-10-06',
    measurementDate: '2026-11-06',
    decayDaysElapsed: 31,
    currentLiveActivityCi: 33.6,

    materialSpec: {
      id: 'carbon_steel',
      nameEn: 'Carbon Steel (P1)',
      nameAr: 'الصلب الكربوني',
      rFactorIr192: 1.0,
      rFactorSe75: 1.0,
      rFactorCo60: 1.0,
      rFactorXray: 1.0,
      densityGcm3: 7.85
    },
    nominalThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    pipeOuterDiameterMm: 114.3,
    techniqueSpec: {
      id: 'dwsi_contact',
      nameEn: 'DWSI Contact (Single Wall Viewing)',
      nameAr: 'DWSI تلامس',
      wallsPenetrated: 2,
      descriptionEn: 'Double Wall Single Image',
      descriptionAr: 'جدار مزدوج صورة أحادية',
      defaultReinforcementMm: 2.5
    },
    sfdCm: 70,

    filmLoadingMode: 'dual_composite',
    primaryFilmSpec: GE_STRUCTURIX_FILMS.d7,
    secondaryFilmSpec: GE_STRUCTURIX_FILMS.d7,
    hasInterleafLeadScreen: false,
    hasLeadScreens: true,
    hasCollimator: true,
    targetOpticalDensity: 2.5,

    calculatedExposureSeconds: 84,
    formattedExposureDuration: '1m 24s',
    exposureInCurieMinutes: 47.0,
    effectiveSteelThicknessMm: 26.5,
    halfValueLayersCount: 2.1,
    attenuationFactor: 4.25,
    calculatedUgMm: 0.38,
    maxAllowedUgMm: 0.51,
    passesAsmeUg: true,
    essentialWireIdentity: '#8 (Wire 8)',
    essentialWireDiameterMm: 0.33,
    iqiSetDesignation: 'Set B (Wires 6-11)',
    controlledAreaPerimeter2mR_Meters: 17.2,
    publicBarricadePerimeter075mR_Meters: 28.1,

    isMultiFilm: true,
    film1PredictedDensity: 1.25,
    film2PredictedDensity: 1.25,
    compositeSuperimposedDensity: 2.5,
    multiFilmTimeFactor: 0.55,
    speedRatioDescription: 'Composite Superimposed Viewing'
  });

  const pdfBytes = doc.output('arraybuffer');
  assert.ok(pdfBytes.byteLength > 2000, `Expected PDF buffer length > 2000 bytes, got ${pdfBytes.byteLength}`);
});

test('GeRadiographicExposureTimeApp exports PDF report and displays confirmation banner', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Export PDF button should be present in top bar
  const exportBtn = ui.getByTestId('ge-export-pdf-report-btn');
  assert.ok(exportBtn);
  assert.ok(ui.getByText(/Export PDF Report/i));

  // Click Export PDF button
  fireEvent.click(exportBtn);

  // Success banner should appear
  const successBanner = ui.getByTestId('ge-pdf-success-banner');
  assert.ok(successBanner);
  assert.ok(ui.getByText(/PDF Report successfully exported/i));
});

test('GeRadiographicExposureTimeApp Technique Sheet modal triggers PDF export successfully', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="ar" />);

  // Open Technique Sheet modal
  const openModalBtn = ui.getByTestId('ge-technique-sheet-btn');
  fireEvent.click(openModalBtn);

  // Modal export button should be visible
  const modalExportBtn = ui.getByTestId('ge-modal-export-pdf-btn');
  assert.ok(modalExportBtn);

  // Click modal export button
  fireEvent.click(modalExportBtn);

  // Success banner should be active
  assert.ok(ui.getByTestId('ge-pdf-success-banner'));
  assert.ok(ui.getByText(/تم تصدير تقرير PDF بنجاح/i));
});

test('InteractiveWorkshops provides direct switch to GE Exposure Time section', () => {
  const ui = render(<InteractiveWorkshops language="en" />);

  // Should have the switch-ge-exposure-time button
  const geSwitchBtn = ui.getByTestId('switch-ge-exposure-time');
  assert.ok(geSwitchBtn);

  // Click to switch
  fireEvent.click(geSwitchBtn);

  // Should render GE Radiographic Exposure Time App
  assert.ok(ui.getByTestId('ge-exposure-calculator-app'));
  assert.ok(ui.getByTestId('ge-calculated-exposure-display'));
});

test('GeRadiographicExposureTimeApp allows toggling between Metric (mm/cm) and Imperial (in/ft) units and updates calculations', () => {
  // Clear any existing localStorage preference to test default metric state
  localStorage.removeItem('ge_app_unit_system');

  const ui = render(<GeRadiographicExposureTimeApp language="en" initialThicknessMm={12.0} initialSfdCm={70} />);

  // 1. Verify default Metric mode
  const metricToggle = ui.getByTestId('ge-unit-toggle-metric');
  const imperialToggle = ui.getByTestId('ge-unit-toggle-imperial');
  assert.ok(metricToggle);
  assert.ok(imperialToggle);

  const unitBadge = ui.getByTestId('ge-unit-mode-badge');
  assert.ok(unitBadge.textContent?.includes('Metric (mm/cm)'));

  // Initial exposure display in metric
  const initialExposureDisplay = ui.getByTestId('ge-calculated-exposure-display').textContent;
  assert.ok(initialExposureDisplay);

  // Initial thickness number input in metric should be 12 mm
  const metricNumberInput = ui.getByTestId('ge-thickness-number-input') as HTMLInputElement;
  assert.equal(metricNumberInput.value, '12');

  // 2. Toggle to Imperial (in/ft)
  fireEvent.click(imperialToggle);

  // Badge should now state Imperial
  assert.ok(unitBadge.textContent?.includes('Imperial (in/ft)'));

  // Imperial inputs should be mounted
  const imperialThicknessInput = ui.getByTestId('ge-thickness-imperial-input') as HTMLInputElement;
  const imperialSfdInput = ui.getByTestId('ge-sfd-imperial-input') as HTMLInputElement;
  assert.ok(imperialThicknessInput);
  assert.ok(imperialSfdInput);

  // 12 mm / 25.4 = ~0.472 in
  assert.equal(imperialThicknessInput.value, '0.472');
  // 70 cm / 2.54 = ~27.6 in
  assert.equal(imperialSfdInput.value, '27.6');

  // Telemetry HUD should show inches
  const effectiveThicknessHud = ui.getByTestId('ge-effective-thickness');
  assert.ok(effectiveThicknessHud.textContent?.includes('in'));

  const ugHud = ui.getByTestId('ge-ug-metric');
  assert.ok(ugHud.textContent?.includes('in'));

  // 3. Update thickness via Imperial input to 1.0 inch (25.4 mm)
  fireEvent.change(imperialThicknessInput, { target: { value: '1.0' } });

  // Calculation should update automatically — 1 inch steel requires significantly longer exposure than 0.472 inch!
  const updatedExposureDisplay = ui.getByTestId('ge-calculated-exposure-display').textContent;
  assert.notEqual(updatedExposureDisplay, initialExposureDisplay, 'Calculated exposure must automatically update when imperial thickness changes');

  // 4. Update SFD via Imperial input to 36 inches
  const expBeforeSfd = ui.getByTestId('ge-calculated-exposure-display').textContent;
  fireEvent.change(imperialSfdInput, { target: { value: '36' } });

  const expAfterSfd = ui.getByTestId('ge-calculated-exposure-display').textContent;
  assert.notEqual(expAfterSfd, expBeforeSfd, 'Calculated exposure must update automatically by Inverse Square Law when imperial SFD changes');

  // 5. Toggle back to Metric (mm/cm)
  fireEvent.click(metricToggle);
  assert.ok(unitBadge.textContent?.includes('Metric (mm/cm)'));

  // The metric thickness input should now reflect 25.4 mm (1.0 inch)
  const restoredMetricInput = ui.getByTestId('ge-thickness-number-input') as HTMLInputElement;
  assert.equal(restoredMetricInput.value, '25.4');

  // The metric SFD input should now reflect ~91 cm (36 inches * 2.54)
  const restoredSfdInput = ui.getByTestId('ge-sfd-number-input') as HTMLInputElement;
  assert.equal(restoredSfdInput.value, '91');
});

test('ArCompleteRtCodeSimulator provides companion button to open GE Exposure Time app modal', () => {
  const ui = render(<ArCompleteRtCodeSimulator language="en" />);

  // GE Exposure Time Companion Button
  const companionBtn = ui.getByTestId('ar-open-ge-exposure-btn');
  assert.ok(companionBtn);

  // Click to open modal
  fireEvent.click(companionBtn);

  // Modal should display GE Radiographic Exposure Time App
  assert.ok(ui.getByTestId('ge-exposure-calculator-app'));
  assert.ok(ui.getByTestId('ge-calculated-exposure-display'));
});

test('GeRadiographicExposureTimeApp renders dynamic unit conversion tooltips next to thickness and distance labels', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" initialThicknessMm={12.0} initialSfdCm={70} />);

  // 1. In Metric mode, tooltips show mm -> in and cm -> in/ft conversion formulas with live values
  const thicknessTooltipBtn = ui.getByTestId('ge-tooltip-thickness');
  const reinforcementTooltipBtn = ui.getByTestId('ge-tooltip-reinforcement');
  const sfdTooltipBtn = ui.getByTestId('ge-tooltip-sfd');
  const pipeOdTooltipBtn = ui.getByTestId('ge-tooltip-pipe-od');

  assert.ok(thicknessTooltipBtn.getAttribute('title')?.includes('1 mm = 0.0394 in'));
  assert.ok(thicknessTooltipBtn.getAttribute('title')?.includes('1 inch = 25.4 mm'));
  assert.ok(thicknessTooltipBtn.getAttribute('title')?.includes('12 mm = 0.472 in'));
  assert.ok(reinforcementTooltipBtn.getAttribute('title')?.includes('1 inch = 25.4 mm'));
  assert.ok(sfdTooltipBtn.getAttribute('title')?.includes('1 cm = 0.3937 in'));
  assert.ok(sfdTooltipBtn.getAttribute('title')?.includes('1 inch = 2.54 cm'));
  assert.ok(pipeOdTooltipBtn.getAttribute('title')?.includes('1 inch = 25.4 mm'));

  // Popover tooltip content is also rendered and updates when clicked
  fireEvent.click(thicknessTooltipBtn);
  assert.equal(thicknessTooltipBtn.getAttribute('aria-expanded'), 'true');
  const thicknessPopover = ui.getByTestId('ge-tooltip-thickness-content');
  assert.ok(thicknessPopover.textContent?.includes('1 inch = 25.4 mm'));

  // 2. Toggle to Imperial mode and verify tooltips update dynamically
  fireEvent.click(ui.getByTestId('ge-unit-toggle-imperial'));

  assert.ok(thicknessTooltipBtn.getAttribute('title')?.includes('1 inch = 25.4 mm'));
  assert.ok(thicknessTooltipBtn.getAttribute('title')?.includes('0.472 in → 12.0 mm'));
  assert.ok(sfdTooltipBtn.getAttribute('title')?.includes('1 inch = 2.54 cm'));
  assert.ok(sfdTooltipBtn.getAttribute('title')?.includes('1 ft = 12 in = 30.48 cm'));
});

test('GeRadiographicExposureTimeApp records up to 5 conversions in the Conversion Log inside the unit toggler', async () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');

  const ui = render(<GeRadiographicExposureTimeApp language="en" initialThicknessMm={12.0} initialSfdCm={70} />);

  const metricBtn = ui.getByTestId('ge-unit-toggle-metric');
  const imperialBtn = ui.getByTestId('ge-unit-toggle-imperial');
  const logToggleBtn = ui.getByTestId('ge-conversion-log-toggle');
  const logCountBadge = ui.getByTestId('ge-conversion-log-count');

  // 1. Initially 0 conversions logged
  assert.equal(logCountBadge.textContent, '0');
  fireEvent.click(logToggleBtn);
  assert.ok(ui.getByTestId('ge-conversion-log-panel'));
  assert.ok(ui.getByTestId('ge-conversion-log-empty'));

  // Close panel (waits for Framer Motion AnimatePresence slide-out transition)
  fireEvent.click(ui.getByTestId('ge-conversion-log-close-btn'));
  await waitFor(() => {
    assert.equal(ui.queryByTestId('ge-conversion-log-panel'), null);
  });

  // 2. Switch Metric -> Imperial (Conversion #1: 12 mm -> 0.472 in)
  fireEvent.click(imperialBtn);
  assert.equal(logCountBadge.textContent, '1');

  // Change wall thickness to 1.0 in (25.4 mm), then switch Imperial -> Metric (Conversion #2)
  const imperialThicknessInput = ui.getByTestId('ge-thickness-imperial-input') as HTMLInputElement;
  fireEvent.change(imperialThicknessInput, { target: { value: '1.0' } });
  fireEvent.click(metricBtn);
  assert.equal(logCountBadge.textContent, '2');

  // 3. Perform 4 more toggles (total 6 switches) to confirm max cap of 5 entries
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '20' } });
  fireEvent.click(imperialBtn); // #3
  fireEvent.click(metricBtn);   // #4
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '30' } });
  fireEvent.click(imperialBtn); // #5
  fireEvent.click(metricBtn);   // #6 (oldest #1 should roll off)

  assert.equal(logCountBadge.textContent, '5');

  // Open Conversion Log panel and inspect recorded rows
  fireEvent.click(logToggleBtn);
  const entry0 = ui.getByTestId('ge-conversion-log-entry-0');
  const entry4 = ui.getByTestId('ge-conversion-log-entry-4');
  assert.ok(entry0.textContent?.includes('30 mm'));
  assert.ok(entry0.textContent?.includes('in/ft'));
  assert.ok(entry4.textContent?.includes('25.4 mm'));
  assert.equal(ui.queryByTestId('ge-conversion-log-entry-5'), null, 'Log should retain only the last 5 conversions');

  // 4. Restore an earlier conversion (entry4: 25.4 mm / metric)
  fireEvent.click(ui.getByTestId('ge-conversion-log-restore-4'));
  await waitFor(() => {
    assert.equal(ui.queryByTestId('ge-conversion-log-panel'), null, 'Panel should close after applying snapshot');
  });
  const restoredThickness = ui.getByTestId('ge-thickness-number-input') as HTMLInputElement;
  assert.equal(restoredThickness.value, '25.4');

  // 5. Re-open and test Clear History confirmation dialog (Cancel preserves, Confirm deletes)
  fireEvent.click(logToggleBtn);
  fireEvent.click(ui.getByTestId('ge-conversion-log-clear-btn'));
  const confirmDialog = ui.getByTestId('ge-conversion-log-clear-confirm-dialog');
  assert.ok(confirmDialog);
  assert.equal(logCountBadge.textContent, '5', 'Records must NOT be deleted before confirming');

  // Cancel preserves records
  fireEvent.click(ui.getByTestId('ge-conversion-log-clear-cancel-btn'));
  assert.equal(ui.queryByTestId('ge-conversion-log-clear-confirm-dialog'), null);
  assert.equal(logCountBadge.textContent, '5');

  // Confirm permanently deletes records
  fireEvent.click(ui.getByTestId('ge-conversion-log-clear-btn'));
  fireEvent.click(ui.getByTestId('ge-conversion-log-clear-confirm-btn'));
  assert.equal(ui.queryByTestId('ge-conversion-log-clear-confirm-dialog'), null);
  assert.equal(logCountBadge.textContent, '0');
  assert.ok(ui.getByTestId('ge-conversion-log-empty'));
});

test('GeRadiographicExposureTimeApp applies dynamic Metric (sky) and Imperial (amber) visual color indicators to all input fields', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Inputs across Column 1, 2, 3
  const sourceSelect = ui.getByTestId('ge-select-source-type');
  const curieInput = ui.getByTestId('ge-initial-curie-input');
  const calibDateInput = ui.getByTestId('ge-calib-date-input');
  const materialSelect = ui.getByTestId('ge-select-material');
  const techniqueSelect = ui.getByTestId('ge-select-technique');
  const thicknessSlider = ui.getByTestId('ge-thickness-slider');
  const sfdSlider = ui.getByTestId('ge-sfd-slider');
  const filmSelect = ui.getByTestId('ge-select-film');
  const densitySlider = ui.getByTestId('ge-density-slider');
  const leadScreensCheckbox = ui.getByTestId('ge-lead-screens-toggle');

  // Inline unit tags on dimensional inputs
  const tagThickness = ui.getByTestId('ge-unit-tag-thickness');
  const tagReinforcement = ui.getByTestId('ge-unit-tag-reinforcement');
  const tagSfd = ui.getByTestId('ge-unit-tag-sfd');
  const tagPipeOd = ui.getByTestId('ge-unit-tag-pipe-od');

  // 1. Metric Mode -> Sky visual styling + mm/cm tags
  for (const el of [sourceSelect, curieInput, calibDateInput, materialSelect, techniqueSelect, filmSelect]) {
    assert.equal(el.getAttribute('data-unit-mode'), 'metric');
    assert.ok(el.className.includes('border-sky-400'), `Expected sky border in metric mode on ${el.getAttribute('data-testid')}`);
  }
  for (const slider of [thicknessSlider, sfdSlider, densitySlider, leadScreensCheckbox]) {
    assert.ok(slider.className.includes('accent-sky-500'), `Expected sky accent in metric mode on ${slider.getAttribute('data-testid')}`);
  }
  assert.equal(tagThickness.textContent, 'mm');
  assert.equal(tagReinforcement.textContent, 'mm');
  assert.equal(tagSfd.textContent, 'cm');
  assert.equal(tagPipeOd.textContent, 'mm');
  assert.ok(tagThickness.className.includes('bg-sky-500/15'));
  assert.ok(tagSfd.className.includes('border-sky-500/40'));

  // 2. Switch to Imperial Mode -> Amber visual styling + in tags
  fireEvent.click(ui.getByTestId('ge-unit-toggle-imperial'));

  for (const el of [sourceSelect, curieInput, calibDateInput, materialSelect, techniqueSelect, filmSelect]) {
    assert.equal(el.getAttribute('data-unit-mode'), 'imperial');
    assert.ok(el.className.includes('border-amber-400'), `Expected amber border in imperial mode on ${el.getAttribute('data-testid')}`);
    assert.ok(!el.className.includes('border-sky-400'));
  }
  for (const slider of [thicknessSlider, sfdSlider, densitySlider, leadScreensCheckbox]) {
    assert.ok(slider.className.includes('accent-amber-500'), `Expected amber accent in imperial mode on ${slider.getAttribute('data-testid')}`);
    assert.ok(!slider.className.includes('accent-sky-500'));
  }
  assert.equal(tagThickness.textContent, 'in');
  assert.equal(tagReinforcement.textContent, 'in');
  assert.equal(tagSfd.textContent, 'in');
  assert.equal(tagPipeOd.textContent, 'in');
  assert.ok(tagThickness.className.includes('bg-amber-500/15'));
  assert.ok(tagSfd.className.includes('border-amber-500/40'));
});

test('GeRadiographicExposureTimeApp Reset All Inputs button restores all inputs and settings to defaults', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const baselineExposure = ui.getByTestId('ge-calculated-exposure-display').textContent;

  // Modify multiple inputs and settings away from defaults
  fireEvent.click(ui.getByTestId('ge-unit-toggle-imperial'));
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'stainless_steel' } });
  fireEvent.change(ui.getByTestId('ge-select-technique'), { target: { value: 'swsi_plate' } });
  fireEvent.change(ui.getByTestId('ge-select-film'), { target: { value: 'd4' } });
  fireEvent.click(ui.getByTestId('ge-film-loading-mode-dual-composite'));
  fireEvent.change(ui.getByTestId('ge-thickness-imperial-input'), { target: { value: '2.0' } });
  fireEvent.change(ui.getByTestId('ge-sfd-imperial-input'), { target: { value: '40' } });
  fireEvent.click(ui.getByTestId('ge-lead-screens-toggle')); // false
  fireEvent.click(ui.getByTestId('ge-collimator-toggle')); // false

  assert.notEqual(ui.getByTestId('ge-calculated-exposure-display').textContent, baselineExposure);
  assert.ok(ui.getByTestId('ge-multi-film-badge'));

  // Click Reset All Inputs
  const resetBtn = ui.getByTestId('ge-reset-all-inputs-btn');
  fireEvent.click(resetBtn);

  // Visual confirmation label & restored default values
  assert.ok(resetBtn.textContent?.includes('Defaults Restored'));
  assert.equal((ui.getByTestId('ge-select-source-type') as HTMLSelectElement).value, 'ir192');
  assert.equal((ui.getByTestId('ge-select-material') as HTMLSelectElement).value, 'carbon_steel');
  assert.equal((ui.getByTestId('ge-select-technique') as HTMLSelectElement).value, 'dwsi_contact');
  assert.equal((ui.getByTestId('ge-select-film') as HTMLSelectElement).value, 'd7');
  assert.equal(ui.queryByTestId('ge-multi-film-badge'), null);
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12');
  assert.equal((ui.getByTestId('ge-sfd-number-input') as HTMLInputElement).value, '70');
  assert.equal((ui.getByTestId('ge-lead-screens-toggle') as HTMLInputElement).checked, true);
  assert.equal((ui.getByTestId('ge-collimator-toggle') as HTMLInputElement).checked, true);
  assert.ok(ui.getByTestId('ge-unit-mode-badge').textContent?.includes('Metric (mm/cm)'));
  assert.equal(ui.getByTestId('ge-calculated-exposure-display').textContent, baselineExposure);
});

test('GeRadiographicExposureTimeApp renders Quick Units toggle switch directly above main inputs synchronized with #ge-unit-toggle-metric and #ge-unit-toggle-imperial', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Primary unit togglers expose exact CSS selector IDs
  const primaryMetric = ui.container.querySelector('#ge-unit-toggle-metric');
  const primaryImperial = ui.container.querySelector('#ge-unit-toggle-imperial');
  assert.ok(primaryMetric, 'Expected #ge-unit-toggle-metric ID in DOM');
  assert.ok(primaryImperial, 'Expected #ge-unit-toggle-imperial ID in DOM');

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  assert.ok(quickBar, 'Expected #ge-quick-units-bar ID in DOM');
  assert.equal(quickBar, ui.getByTestId('ge-quick-units-bar'));
  const quickSwitch = ui.getByTestId('ge-quick-units-switch');
  const quickCue = ui.getByTestId('ge-quick-units-active-cue');
  const quickPreview = ui.getByTestId('ge-quick-units-preview');

  // Verify DOM placement: Quick Units bar sits directly above main inputs grid
  const firstInput = ui.getByTestId('ge-select-source-type');
  assert.ok(
    quickBar.nextElementSibling?.contains(firstInput),
    'Expected Quick Units bar to be placed directly above the main inputs grid'
  );

  // Smooth CSS transition classes on #ge-quick-units-bar
  assert.ok(quickBar.className.includes('transition-all'));
  assert.ok(quickBar.className.includes('duration-500'));
  assert.ok(quickBar.className.includes('ease-in-out'));

  // Initial Metric visual cue, colors & preview
  assert.equal(quickBar.getAttribute('data-unit-mode'), 'metric');
  assert.ok(quickBar.className.includes('bg-sky-500/10'));
  assert.ok(quickBar.className.includes('border-sky-500/60'));
  assert.equal(quickSwitch.getAttribute('aria-checked'), 'false');
  assert.ok(quickCue.textContent?.includes('METRIC (mm / cm)'));
  assert.ok(quickCue.className.includes('bg-sky-500'));
  assert.ok(quickPreview.textContent?.includes('12.0 mm'));

  // Toggle to Imperial using the Quick Units switch -> smooth fade to amber theme
  fireEvent.click(quickSwitch);

  assert.equal(quickBar.getAttribute('data-unit-mode'), 'imperial');
  assert.ok(quickBar.className.includes('bg-amber-500/10'));
  assert.ok(quickBar.className.includes('border-amber-500/70'));
  assert.equal(quickSwitch.getAttribute('aria-checked'), 'true');
  assert.ok(quickCue.textContent?.includes('IMPERIAL (in / ft)'));
  assert.ok(quickCue.className.includes('bg-amber-500'));
  assert.ok(quickPreview.textContent?.includes('0.472"'));
  assert.ok(ui.getByTestId('ge-thickness-imperial-input'));
  assert.ok(primaryImperial.className.includes('bg-amber-500'));
  assert.equal(ui.getByTestId('ge-conversion-log-count').textContent, '1');

  // Toggle back to Metric using Quick Units metric button
  fireEvent.click(ui.getByTestId('ge-quick-units-metric'));
  assert.equal(quickBar.getAttribute('data-unit-mode'), 'metric');
  assert.equal(quickSwitch.getAttribute('aria-checked'), 'false');
  assert.ok(primaryMetric.className.includes('bg-sky-500'));
  assert.equal(ui.getByTestId('ge-conversion-log-count').textContent, '2');

  // Toggle to Imperial via primary #ge-unit-toggle-imperial stays synced on Quick Units bar
  fireEvent.click(primaryImperial);
  assert.equal(quickBar.getAttribute('data-unit-mode'), 'imperial');
  assert.equal(quickSwitch.getAttribute('aria-checked'), 'true');
  assert.equal(ui.getByTestId('ge-conversion-log-count').textContent, '3');
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar includes a dropdown menu to view and re-apply the last 5 unit conversions', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  assert.ok(quickBar);

  const historyToggle = ui.getByTestId('ge-quick-units-history-toggle');
  assert.ok(quickBar.contains(historyToggle), 'Expected history toggle inside #ge-quick-units-bar');
  assert.equal(ui.getByTestId('ge-quick-units-history-count').textContent, '0');

  // Empty state before any conversions
  fireEvent.click(historyToggle);
  assert.ok(ui.getByTestId('ge-quick-units-history-menu'));
  assert.ok(ui.getByTestId('ge-quick-units-history-empty'));
  fireEvent.click(ui.getByTestId('ge-quick-units-history-close'));
  assert.equal(ui.queryByTestId('ge-quick-units-history-menu'), null);

  // Perform 6 conversions with distinct wall thicknesses so only the last 5 remain
  const quickSwitch = ui.getByTestId('ge-quick-units-switch');
  const thicknessValuesMm = ['10', '16', '22', '28', '34', '40'];
  for (let i = 0; i < thicknessValuesMm.length; i++) {
    if (i % 2 === 0) {
      fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: thicknessValuesMm[i] } });
    } else {
      const inchesVal = (Number(thicknessValuesMm[i]) / 25.4).toFixed(3);
      fireEvent.change(ui.getByTestId('ge-thickness-imperial-input'), { target: { value: inchesVal } });
    }
    fireEvent.click(quickSwitch);
  }

  assert.equal(ui.getByTestId('ge-quick-units-history-count').textContent, '5');

  // Open Quick Units history menu and verify max 5 items (most recent first)
  fireEvent.click(historyToggle);
  const menu = ui.getByTestId('ge-quick-units-history-menu');
  assert.ok(quickBar.contains(menu));
  assert.ok(ui.getByTestId('ge-quick-units-history-item-0').textContent?.includes('40 mm'));
  assert.ok(ui.getByTestId('ge-quick-units-history-item-4').textContent?.includes('16 mm'));
  assert.equal(ui.queryByTestId('ge-quick-units-history-item-5'), null);

  // Re-apply item #3 (22 mm -> imperial) and confirm inputs + unit mode restore and menu closes
  fireEvent.click(ui.getByTestId('ge-quick-units-history-apply-3'));
  assert.equal(ui.queryByTestId('ge-quick-units-history-menu'), null);
  assert.equal(quickBar.getAttribute('data-unit-mode'), 'imperial');
  assert.ok(ui.getByTestId('ge-quick-units-preview').textContent?.includes('0.866"'));

  // Re-open menu and re-apply item #4 (16 mm -> metric)
  fireEvent.click(historyToggle);
  fireEvent.click(ui.getByTestId('ge-quick-units-history-apply-4'));
  assert.equal(ui.queryByTestId('ge-quick-units-history-menu'), null);
  assert.equal(quickBar.getAttribute('data-unit-mode'), 'metric');
  assert.ok(ui.getByTestId('ge-quick-units-preview').textContent?.includes('16.0 mm'));

  // Re-open menu and clear conversion history
  fireEvent.click(historyToggle);
  fireEvent.click(ui.getByTestId('ge-quick-units-history-clear'));
  assert.equal(ui.getByTestId('ge-quick-units-history-count').textContent, '0');
  assert.ok(ui.getByTestId('ge-quick-units-history-empty'));
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar Reset Units Only resets only thickness and distance inputs without full app reset', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const resetUnitsBtn = ui.getByTestId('ge-quick-units-reset-only-btn');
  assert.ok(quickBar.contains(resetUnitsBtn), 'Expected Reset Units Only button inside #ge-quick-units-bar');
  assert.ok(resetUnitsBtn.textContent?.includes('Reset Units Only'));

  // Modify non-unit inputs
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'stainless_steel' } });
  fireEvent.change(ui.getByTestId('ge-select-film'), { target: { value: 'd4' } });
  fireEvent.click(ui.getByTestId('ge-lead-screens-toggle')); // false

  // Switch to Imperial (saved as last unit system in localStorage) and modify thickness & SFD
  fireEvent.click(ui.getByTestId('ge-quick-units-imperial'));
  fireEvent.change(ui.getByTestId('ge-thickness-imperial-input'), { target: { value: '2.0' } });
  fireEvent.change(ui.getByTestId('ge-sfd-imperial-input'), { target: { value: '40' } });
  assert.ok(ui.getByTestId('ge-quick-units-preview').textContent?.includes('2"'));

  // Click Reset Units Only
  fireEvent.click(resetUnitsBtn);

  // Visual confirmation & dimensional inputs restored to defaults (12 mm = 0.472", 70 cm = 27.6")
  assert.ok(resetUnitsBtn.textContent?.includes('Units Reset'));
  assert.equal(quickBar.getAttribute('data-unit-mode'), 'imperial'); // respects last saved unit system
  assert.equal((ui.getByTestId('ge-thickness-imperial-input') as HTMLInputElement).value, '0.472');
  assert.equal((ui.getByTestId('ge-sfd-imperial-input') as HTMLInputElement).value, '27.6');

  // Non-unit settings remain untouched (NOT a full app reset)
  assert.equal((ui.getByTestId('ge-select-source-type') as HTMLSelectElement).value, 'co60');
  assert.equal((ui.getByTestId('ge-select-material') as HTMLSelectElement).value, 'stainless_steel');
  assert.equal((ui.getByTestId('ge-select-film') as HTMLSelectElement).value, 'd4');
  assert.equal((ui.getByTestId('ge-lead-screens-toggle') as HTMLInputElement).checked, false);
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar exports the current conversion log as a valid CSV file', async () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const exportCsvBtn = ui.getByTestId('ge-quick-units-export-csv-btn') as HTMLButtonElement;
  assert.ok(quickBar.contains(exportCsvBtn), 'Expected Export CSV button inside #ge-quick-units-bar');

  // Disabled before any conversions are logged
  assert.equal(exportCsvBtn.disabled, true);

  // Record 2 conversions with distinct thickness values
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '18' } });
  fireEvent.click(ui.getByTestId('ge-quick-units-switch')); // metric -> imperial
  fireEvent.click(ui.getByTestId('ge-quick-units-switch')); // imperial -> metric

  assert.equal(exportCsvBtn.disabled, false);

  // Intercept Blob & createObjectURL to inspect exported CSV content and download filename
  let capturedBlob: Blob | null = null;
  let downloadedFilename: string | null = null;
  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origCreateElement = document.createElement.bind(document);

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlob = obj;
    return 'blob:mock-csv-url';
  }) as any;

  (document as any).createElement = (tagName: string, options?: any) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = (name: string, value: string) => {
        if (name === 'download') {
          downloadedFilename = value;
        }
        return origSetAttr(name, value);
      };
      el.click = () => {};
    }
    return el;
  };

  try {
    fireEvent.click(exportCsvBtn);

    assert.ok(exportCsvBtn.textContent?.includes('CSV Exported'));
    assert.ok(downloadedFilename?.startsWith('ge-conversion-log-') && downloadedFilename?.endsWith('.csv'));
    assert.ok(capturedBlob, 'Expected a Blob to be created for CSV download');

    const csvText = await (capturedBlob as Blob).text();
    const lines = csvText.trim().split('\n');
    assert.equal(lines.length, 3); // header + 2 conversion rows
    assert.ok(lines[0].startsWith('Timestamp,From Unit,To Unit,Thickness (mm),Thickness (in),SFD (cm)'));
    assert.ok(csvText.includes('18'));
    assert.ok(csvText.includes('imperial,metric'));
    assert.ok(csvText.includes('metric,imperial'));
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    (document as any).createElement = origCreateElement;
  }

  // Also verify direct CSV escaping helper for commas/quotes
  const escapedCsv = buildConversionLogCsv([
    {
      id: '1',
      timestamp: '10:00:00 AM',
      fromUnit: 'metric',
      toUnit: 'imperial',
      thicknessMm: 12,
      thicknessInches: 0.472,
      sfdCm: 70,
      sfdInches: 27.6,
      sfdFeet: 2.3,
      sourceType: 'ir192',
      sourceLabel: 'Ir-192, "High"',
      calculatedTotalSeconds: 120,
      formattedDuration: '2m 00s'
    }
  ]);
  assert.ok(escapedCsv.includes('"Ir-192, ""High"""'));
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar renders interactive info tooltips explaining Thickness and SFD conversion math', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const tTooltipBtn = ui.getByTestId('ge-quick-units-tooltip-thickness');
  const tTooltipContent = ui.getByTestId('ge-quick-units-tooltip-thickness-content');
  const sfdTooltipBtn = ui.getByTestId('ge-quick-units-tooltip-sfd');
  const sfdTooltipContent = ui.getByTestId('ge-quick-units-tooltip-sfd-content');

  assert.ok(quickBar.contains(tTooltipBtn), 'Expected Thickness info tooltip inside #ge-quick-units-bar');
  assert.ok(quickBar.contains(sfdTooltipBtn), 'Expected SFD info tooltip inside #ge-quick-units-bar');

  // Metric mode math explanations
  assert.ok(tTooltipContent.textContent?.includes('1 in = 25.4 mm'));
  assert.ok(tTooltipContent.textContent?.includes('12.0 mm ÷ 25.4 = 0.472 in'));
  assert.ok(sfdTooltipContent.textContent?.includes('1 in = 2.54 cm'));
  assert.ok(sfdTooltipContent.textContent?.includes('70 cm ÷ 2.54 = 27.6 in (2.3 ft)'));

  // Interactive click toggle pins/unpins tooltip
  assert.equal(tTooltipBtn.getAttribute('aria-expanded'), 'false');
  fireEvent.click(tTooltipBtn);
  assert.equal(tTooltipBtn.getAttribute('aria-expanded'), 'true');
  assert.ok(tTooltipContent.className.includes('opacity-100'));
  fireEvent.click(tTooltipBtn);
  assert.equal(tTooltipBtn.getAttribute('aria-expanded'), 'false');

  // Switch to Imperial mode -> tooltip math dynamically updates to multiplication formulas
  fireEvent.click(ui.getByTestId('ge-quick-units-switch'));
  assert.ok(tTooltipContent.textContent?.includes('0.472 in × 25.4 = 12.0 mm'));
  assert.ok(sfdTooltipContent.textContent?.includes('27.6 in × 2.54 = 70 cm'));
});

test('getUnitConversionFormula dynamically returns unit-system-specific conversion formulas for Thickness and SFD', () => {
  const metricThicknessEn = getUnitConversionFormula({
    kind: 'quick_thickness',
    unitSystem: 'metric',
    isAr: false,
    metricValue: 25.4,
    imperialValue: 1
  });
  assert.ok(metricThicknessEn.includes('1 in = 25.4 mm'));
  assert.ok(metricThicknessEn.includes('25.4 mm ÷ 25.4 = 1 in'));

  const imperialThicknessEn = getUnitConversionFormula({
    kind: 'quick_thickness',
    unitSystem: 'imperial',
    isAr: false,
    metricValue: 25.4,
    imperialValue: 1
  });
  assert.ok(imperialThicknessEn.includes('1 in = 25.4 mm'));
  assert.ok(imperialThicknessEn.includes('1 in × 25.4 = 25.4 mm'));

  const imperialSfdAr = getUnitConversionFormula({
    kind: 'quick_sfd',
    unitSystem: 'imperial',
    isAr: true,
    metricValue: 70,
    imperialValue: 27.6,
    secondaryImperialValue: 2.3
  });
  assert.ok(imperialSfdAr.includes('1 بوصة = 2.54 سم'));
  assert.ok(imperialSfdAr.includes('27.6 بوصة × 2.54 = 70 سم'));
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar renders D3 sparkline visualizing conversion frequency over last 5 entries', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const sparkline = ui.getByTestId('ge-quick-units-sparkline');
  const sparklineSvg = ui.getByTestId('ge-quick-units-sparkline-svg');
  const sparklineSummary = ui.getByTestId('ge-quick-units-sparkline-summary');
  const sparklineUsage = ui.getByTestId('ge-quick-units-sparkline-usage');
  const quickSwitch = ui.getByTestId('ge-quick-units-switch');

  assert.ok(quickBar.contains(sparkline), 'Expected D3 sparkline container inside #ge-quick-units-bar');
  assert.ok(quickBar.contains(sparklineSvg), 'Expected D3 sparkline SVG inside #ge-quick-units-bar');
  assert.equal(sparklineSummary.textContent, 'M:0/I:0');
  assert.equal(sparklineUsage.textContent, '0% Metric/0% Imperial');
  assert.equal(ui.queryByTestId('ge-quick-units-sparkline-point-0'), null);
  assert.equal(ui.queryByTestId('ge-quick-units-sparkline-path'), null);

  // 1st toggle: metric -> imperial
  fireEvent.click(quickSwitch);
  assert.equal(sparklineSummary.textContent, 'M:0/I:1');
  assert.equal(sparklineUsage.textContent, '0% Metric/100% Imperial');
  const firstPoint = ui.getByTestId('ge-quick-units-sparkline-point-0');
  assert.equal(firstPoint.getAttribute('fill'), '#f59e0b');

  // Toggle 4 more times (total 5 entries: M->I, I->M, M->I, I->M, M->I => M:2 / I:3)
  for (let i = 0; i < 4; i++) {
    fireEvent.click(quickSwitch);
  }
  assert.equal(sparklineSummary.textContent, 'M:2/I:3');
  assert.equal(sparklineUsage.textContent, '40% Metric/60% Imperial');
  const trendPath = ui.getByTestId('ge-quick-units-sparkline-path');
  assert.ok(trendPath.getAttribute('d')?.startsWith('M'), 'Expected valid SVG path string generated by D3');
  assert.ok(ui.getByTestId('ge-quick-units-sparkline-point-4'));
  assert.equal(ui.queryByTestId('ge-quick-units-sparkline-point-5'), null);

  // 6th toggle: I->M drops oldest M->I, leaving M:3 / I:2 over last 5 entries
  fireEvent.click(quickSwitch);
  assert.equal(sparklineSummary.textContent, 'M:3/I:2');
  assert.equal(sparklineUsage.textContent, '60% Metric/40% Imperial');
  assert.equal(ui.queryByTestId('ge-quick-units-sparkline-point-5'), null);

  // Clearing conversion log resets sparkline counts, percentages & points
  fireEvent.click(ui.getByTestId('ge-quick-units-history-toggle'));
  fireEvent.click(ui.getByTestId('ge-quick-units-history-clear'));
  assert.equal(sparklineSummary.textContent, 'M:0/I:0');
  assert.equal(sparklineUsage.textContent, '0% Metric/0% Imperial');
  assert.equal(ui.queryByTestId('ge-quick-units-sparkline-point-0'), null);
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar Copy to Clipboard button copies formatted Thickness and SFD values', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const activeCue = ui.getByTestId('ge-quick-units-active-cue');
  const copyBtn = ui.getByTestId('ge-quick-units-copy-btn');

  assert.ok(quickBar.contains(copyBtn), 'Expected Copy button inside #ge-quick-units-bar');
  assert.equal(activeCue.nextElementSibling, copyBtn, 'Expected Copy button right next to active unit indicator');

  const copiedStrings: string[] = [];
  const origDescriptor = Object.getOwnPropertyDescriptor(globalThis.navigator, 'clipboard');
  Object.defineProperty(globalThis.navigator, 'clipboard', {
    configurable: true,
    value: {
      writeText: async (text: string) => {
        copiedStrings.push(text);
      }
    }
  });

  try {
    // 1. Copy in Metric mode
    fireEvent.click(copyBtn);
    await waitFor(() => {
      assert.equal(copiedStrings[0], 'Thickness (t): 12.0 mm · SFD: 70 cm');
      assert.ok(copyBtn.textContent?.includes('Copied'));
    });

    // 2. Switch to Imperial mode and copy updated formatted values
    fireEvent.click(ui.getByTestId('ge-quick-units-switch'));
    fireEvent.click(copyBtn);
    await waitFor(() => {
      assert.equal(copiedStrings[1], 'Thickness (t): 0.472" · SFD: 27.6" (2.3 ft)');
    });
  } finally {
    if (origDescriptor) {
      Object.defineProperty(globalThis.navigator, 'clipboard', origDescriptor);
    } else {
      delete (globalThis.navigator as any).clipboard;
    }
  }
});

test('GeRadiographicExposureTimeApp #ge-quick-units-bar emphasizes unit system changes with smooth transition ring and scale pulse', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const activeCue = ui.getByTestId('ge-quick-units-active-cue');
  const quickSwitch = ui.getByTestId('ge-quick-units-switch');

  // Resting state on initial mount
  assert.equal(quickBar.getAttribute('data-unit-transitioning'), 'false');
  assert.ok(quickBar.className.includes('scale-100'));
  assert.ok(activeCue.className.includes('scale-100'));

  // Toggle to Imperial -> active amber ring & scale pulse
  fireEvent.click(quickSwitch);
  assert.equal(quickBar.getAttribute('data-unit-transitioning'), 'true');
  assert.ok(quickBar.className.includes('ring-4'));
  assert.ok(quickBar.className.includes('ring-amber-400/50'));
  assert.ok(quickBar.className.includes('scale-[1.01]'));
  assert.ok(activeCue.className.includes('scale-105'));

  // Toggle back to Metric -> active sky ring & scale pulse
  fireEvent.click(quickSwitch);
  assert.equal(quickBar.getAttribute('data-unit-transitioning'), 'true');
  assert.ok(quickBar.className.includes('ring-sky-400/45'));

  // Settles cleanly back to resting state after animation completes
  await waitFor(
    () => {
      assert.equal(quickBar.getAttribute('data-unit-transitioning'), 'false');
      assert.ok(quickBar.className.includes('scale-100'));
    },
    { timeout: 1000 }
  );
});

test('GeRadiographicExposureTimeApp initializes unitSystem from localStorage and persists changes via useEffect', () => {
  // 1. Pre-populated 'imperial' in localStorage is read as initial state
  localStorage.setItem('ge_app_unit_system', 'imperial');
  const firstMount = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(
    firstMount.container.querySelector('#ge-quick-units-bar')?.getAttribute('data-unit-mode'),
    'imperial'
  );
  assert.ok(firstMount.getByTestId('ge-thickness-imperial-input'));

  // 2. Switching to Metric persists 'metric' to localStorage automatically
  fireEvent.click(firstMount.getByTestId('ge-quick-units-metric'));
  assert.equal(localStorage.getItem('ge_app_unit_system'), 'metric');

  // 3. Switching back to Imperial persists 'imperial' and survives remount
  fireEvent.click(firstMount.getByTestId('ge-unit-toggle-imperial'));
  assert.equal(localStorage.getItem('ge_app_unit_system'), 'imperial');
  firstMount.unmount();

  const secondMount = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(
    secondMount.container.querySelector('#ge-quick-units-bar')?.getAttribute('data-unit-mode'),
    'imperial'
  );
  secondMount.unmount();

  // 4. Invalid stored value falls back safely to 'metric' and syncs localStorage
  localStorage.setItem('ge_app_unit_system', 'invalid-unit');
  const fallbackMount = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(
    fallbackMount.container.querySelector('#ge-quick-units-bar')?.getAttribute('data-unit-mode'),
    'metric'
  );
  assert.equal(localStorage.getItem('ge_app_unit_system'), 'metric');
});

test('GeRadiographicExposureTimeApp renders interactive D3 isotope decay curve with vertical shot-date line across isotopes', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const card = ui.getByTestId('isotope-decay-curve-card');
  const svg = ui.getByTestId('isotope-decay-svg');
  const curvePath = ui.getByTestId('isotope-decay-path');
  const shotLine = ui.getByTestId('isotope-decay-shot-line');
  const shotLabel = ui.getByTestId('isotope-decay-shot-label');

  assert.ok(card);
  assert.ok(svg);
  const initialD = curvePath.getAttribute('d') || '';
  assert.ok(initialD.startsWith('M') && !initialD.includes('NaN'), `Valid SVG path expected, got: ${initialD.slice(0, 40)}`);

  // Shot marker line must be strictly vertical (x1 === x2) and have finite coordinates
  const initialX1 = Number(shotLine.getAttribute('x1'));
  const initialX2 = Number(shotLine.getAttribute('x2'));
  assert.equal(initialX1, initialX2);
  assert.ok(Number.isFinite(initialX1) && initialX1 > 0);
  assert.ok((shotLabel.textContent || '').includes('2026-11-05'));

  // Half-life milestone marker 1 T1/2 should appear in 3xT1/2 default horizon
  assert.ok(ui.getByTestId('isotope-decay-halflife-1'));
  assert.ok(ui.getByTestId('isotope-decay-halflife-2'));

  // Switching isotope to Se-75 (half-life 119.78d) changes curve geometry and vertical shot position
  const sourceSelect = ui.getByTestId('ge-select-source-type');
  fireEvent.change(sourceSelect, { target: { value: 'se75' } });
  const sePath = ui.getByTestId('isotope-decay-path').getAttribute('d') || '';
  const seShotX = Number(ui.getByTestId('isotope-decay-shot-line').getAttribute('x1'));
  assert.notEqual(sePath, initialD);
  assert.notEqual(seShotX, initialX1);
  assert.ok((ui.getByTestId('isotope-decay-curve-card').textContent || '').includes('119.78d'));

  // Toggle isotope comparison curves on and verify Co-60 / Ir-192 overlays render
  fireEvent.click(ui.getByTestId('isotope-decay-compare-btn'));
  assert.ok(ui.getByTestId('isotope-decay-compare-ir192'));
  assert.ok(ui.getByTestId('isotope-decay-compare-co60'));
  assert.ok(ui.getByTestId('isotope-decay-compare-yb169'));

  // Switch to X-Ray tube -> flat constant output with zero NaN coordinates
  fireEvent.change(sourceSelect, { target: { value: 'xray_dir' } });
  const xrayPath = ui.getByTestId('isotope-decay-path').getAttribute('d') || '';
  assert.ok(xrayPath.startsWith('M') && !xrayPath.includes('NaN'));
  assert.ok((ui.getByTestId('isotope-decay-curve-card').textContent || '').includes('Non-decaying'));
});

test('IsotopeDecayCurveChart supports hover crosshair, horizon toggle, and clicking/scrubbing to move shot date', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const shotLine = ui.getByTestId('isotope-decay-shot-line');
  const shotInput = ui.getByTestId('ge-shot-date-input') as HTMLInputElement;
  const initialShotDate = shotInput.value;
  const initialShotX = Number(shotLine.getAttribute('x1'));

  // Hovering over plot reveals crosshair vertical line and telemetry readout
  const interactionLayer = ui.getByTestId('isotope-decay-interaction-layer');
  fireEvent.mouseMove(interactionLayer, { clientX: 350, clientY: 120 });
  assert.ok(ui.getByTestId('isotope-decay-hover-line'));
  const hoverReadout = ui.getByTestId('isotope-decay-hover-readout').textContent || '';
  assert.ok(hoverReadout.includes('Ci') && hoverReadout.includes('%'));

  fireEvent.mouseLeave(interactionLayer);
  assert.equal(ui.queryByTestId('isotope-decay-hover-line'), null);

  // Clicking on the curve updates measurementDate & recalculates live activity badge
  fireEvent.click(interactionLayer, { clientX: 420, clientY: 120 });
  const clickedShotDate = (ui.getByTestId('ge-shot-date-input') as HTMLInputElement).value;
  assert.notEqual(clickedShotDate, initialShotDate);
  const clickedShotX = Number(ui.getByTestId('isotope-decay-shot-line').getAttribute('x1'));
  assert.notEqual(clickedShotX, initialShotX);

  // Jumping to 1xT1/2 (~74 days after 2026-10-06 -> ~50% of 45 Ci = ~22.5 Ci)
  fireEvent.click(ui.getByTestId('isotope-decay-jump-half1'));
  const liveBadgeText = ui.getByTestId('ge-live-curie-badge').textContent || '';
  const liveCi = parseFloat(liveBadgeText);
  assert.ok(liveCi >= 22 && liveCi <= 23, `Expected ~22.5 Ci at 1xT1/2, got ${liveBadgeText}`);

  // Switching horizon to 5xT1/2 adjusts domain and keeps vertical line inside plot
  fireEvent.click(ui.getByTestId('isotope-decay-horizon-5'));
  const horizon5X = Number(ui.getByTestId('isotope-decay-shot-line').getAttribute('x1'));
  assert.ok(horizon5X > 58 && horizon5X < 704, `Shot line x=${horizon5X} must remain inside plot`);
});

test('computeBeamDecayProfile accurately models Beer-Lambert attenuation, HVL markers, and pipe bore plateaus', () => {
  // 1. Default Double-Wall (dwsi_contact), 12mm Carbon Steel + 2.5mm weld cap, Ir-192 (HVL = 12.7mm)
  const dwsiProfile = computeBeamDecayProfile({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5
  });

  assert.equal(dwsiProfile.wallsPenetrated, 2);
  assert.equal(dwsiProfile.effectiveSteelThicknessMm, 26.5);
  assert.equal(dwsiProfile.totalHvlCount, 2.09);
  const expectedExitPct = Number((100 * Math.pow(0.5, 26.5 / 12.7)).toFixed(2));
  assert.equal(dwsiProfile.exitIntensityPct, expectedExitPct);
  assert.equal(dwsiProfile.hvlMarkers.length, 2);
  assert.equal(dwsiProfile.hvlMarkers[0].intensityPct, 50);
  assert.equal(dwsiProfile.hvlMarkers[1].intensityPct, 25);

  // Air-filled pipe bore segment must produce zero attenuation plateau
  const cavitySeg = dwsiProfile.wallSegments.find((s) => s.id === 'cavity');
  assert.ok(cavitySeg, 'Expected internal pipe bore cavity segment for 2-wall technique');
  assert.equal(cavitySeg.entryIntensityPct, cavitySeg.exitIntensityPct);
  const midCavity = interpolateBeamDecayAtNorm(dwsiProfile, (cavitySeg.startNorm + cavitySeg.endNorm) / 2);
  assert.equal(midCavity.inCavity, true);
  assert.equal(midCavity.intensityPct, cavitySeg.entryIntensityPct);

  // 2. Single-Wall (swsi_plate) has no cavity and substantially higher exit intensity
  const swsiProfile = computeBeamDecayProfile({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    technique: 'swsi_plate',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5
  });
  assert.equal(swsiProfile.wallsPenetrated, 1);
  assert.equal(swsiProfile.wallSegments.some((s) => s.id === 'cavity'), false);
  assert.ok(swsiProfile.exitIntensityPct > dwsiProfile.exitIntensityPct);

  // 3. Aluminum (low R-factor = 0.22 for Ir-192) transmits much more beam than Carbon Steel (R = 1.0)
  const aluProfile = computeBeamDecayProfile({
    sourceType: 'ir192',
    materialId: 'aluminum',
    technique: 'swsi_plate',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5
  });
  assert.equal(aluProfile.rFactor, 0.22);
  assert.ok(aluProfile.exitIntensityPct > swsiProfile.exitIntensityPct);

  // 4. Co-60 (HVL = 21.8mm) penetrates far better than Se-75 (HVL = 8.0mm)
  const coProfile = computeBeamDecayProfile({
    sourceType: 'co60',
    materialId: 'carbon_steel',
    technique: 'swsi_plate',
    materialThicknessMm: 20.0,
    weldReinforcementMm: 2.0
  });
  const seProfile = computeBeamDecayProfile({
    sourceType: 'se75',
    materialId: 'carbon_steel',
    technique: 'swsi_plate',
    materialThicknessMm: 20.0,
    weldReinforcementMm: 2.0
  });
  assert.ok(coProfile.exitIntensityPct > seProfile.exitIntensityPct);
  assert.ok(coProfile.muSteelPerMm < seProfile.muSteelPerMm);
});

test('GeRadiographicExposureTimeApp renders live beam intensity decay overlay on exposure path with reactive updates & depth scrub probe', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const overlayCard = ui.getByTestId('ge-beam-intensity-decay-overlay');
  const svg = ui.getByTestId('ge-beam-decay-svg');
  const curvePath = ui.getByTestId('ge-beam-decay-curve-path');
  const muLabel = ui.getByTestId('ge-beam-decay-mu');
  const exitPctLabel = ui.getByTestId('ge-beam-decay-exit-pct');
  const probeHud = ui.getByTestId('ge-beam-decay-probe-hud');

  assert.ok(overlayCard);
  assert.ok(svg);
  assert.ok(ui.getByTestId('ge-beam-attenuation-cone'));
  assert.ok(ui.getByTestId('ge-beam-photon-stream'));
  assert.ok(ui.getByTestId('ge-beam-decay-exit-dot'));
  assert.ok(ui.getByTestId('ge-beam-collimator-jaws'));
  assert.ok(ui.getByTestId('ge-beam-segment-cavity'));
  assert.ok(ui.getByTestId('ge-beam-hvl-marker-1'));
  assert.ok(ui.getByTestId('ge-beam-hvl-marker-2'));

  const initialCurveD = curvePath.getAttribute('d') || '';
  assert.ok(initialCurveD.startsWith('M') && !initialCurveD.includes('NaN'));
  const initialExitText = exitPctLabel.textContent || '';
  const initialMuText = muLabel.textContent || '';

  // Switch technique to Single-Wall Plate -> cavity disappears, exit intensity rises, & curve morphs over 300ms
  fireEvent.change(ui.getByTestId('ge-select-technique'), { target: { value: 'swsi_plate' } });
  assert.equal(ui.queryByTestId('ge-beam-segment-cavity'), null);
  assert.notEqual(exitPctLabel.textContent, initialExitText);
  await waitFor(
    () => {
      assert.notEqual(ui.getByTestId('ge-beam-decay-curve-path').getAttribute('d'), initialCurveD);
    },
    { timeout: 1000 }
  );

  // Switch source to Se-75 -> linear attenuation coefficient μ changes
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'se75' } });
  assert.notEqual(muLabel.textContent, initialMuText);

  // Toggle collimator off -> jaws removed from SVG schematic
  fireEvent.click(ui.getByTestId('ge-collimator-toggle'));
  assert.equal(ui.queryByTestId('ge-beam-collimator-jaws'), null);

  // Scrub pointer along exposure path -> vertical crosshair appears & probe HUD activates
  const interactionLayer = ui.getByTestId('ge-beam-decay-interaction-layer');
  fireEvent.mouseMove(interactionLayer, { clientX: 394, clientY: 120 });
  assert.ok(ui.getByTestId('ge-beam-decay-hover-line'));
  assert.ok((probeHud.textContent || '').includes('Cursor Depth Probe:'));

  fireEvent.mouseLeave(interactionLayer);
  assert.equal(ui.queryByTestId('ge-beam-decay-hover-line'), null);
  assert.ok((probeHud.textContent || '').includes('Exit Plane Readout'));
});

test('GeRadiographicExposureTimeApp synchronizes CSS photon flow animation speed on SVG beam decay path with isotope intensity', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const syncHud = ui.getByTestId('ge-beam-photon-sync-hud');
  const curveFlow = ui.getByTestId('ge-beam-decay-curve-flow');
  const specimenStream = ui.getByTestId('ge-beam-specimen-photon-stream');
  const firstPhoton = ui.getByTestId('ge-beam-photon-particle-0');

  assert.ok(curveFlow.classList.contains('rt-photon-curve-flow'));
  assert.ok(specimenStream.classList.contains('rt-photon-beam-flow'));
  assert.ok(firstPhoton.classList.contains('rt-photon-particle'));

  const getPhotonDuration = () => Number(syncHud.getAttribute('data-photon-duration'));
  const irDuration = getPhotonDuration();
  assert.ok(Number.isFinite(irDuration) && irDuration > 0);
  assert.equal(curveFlow.style.getPropertyValue('--rt-photon-duration'), `${irDuration}s`);
  assert.equal(firstPhoton.style.getPropertyValue('--rt-photon-duration'), `${irDuration}s`);

  // Switch to high-intensity Co-60 (Γ = 1.30) -> photon flow speeds up (shorter cycle duration)
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  const coDuration = getPhotonDuration();
  assert.ok(coDuration < irDuration, `Expected Co-60 photon duration (${coDuration}s) < Ir-192 (${irDuration}s)`);

  // Switch to low-intensity Yb-169 (Γ = 0.125) -> photon flow slows down (longer cycle duration)
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'yb169' } });
  const ybDuration = getPhotonDuration();
  assert.ok(ybDuration > irDuration, `Expected Yb-169 photon duration (${ybDuration}s) > Ir-192 (${irDuration}s)`);
});

test('compute4dDecayShiftSnapshot accurately models half-life parameter shifts, exposure multipliers, and film underexposure', () => {
  const baseInput = {
    sourceType: 'ir192' as const,
    materialId: 'carbon_steel' as const,
    filmId: 'd7' as const,
    technique: 'dwsi_contact' as const,
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-10-06',
    measurementDate: '2026-10-06',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true
  };
  const beamProfile = computeBeamDecayProfile(baseInput);

  const snap0 = compute4dDecayShiftSnapshot(baseInput, beamProfile, 0);
  assert.equal(snap0.dayOffset, 0);
  assert.equal(snap0.decayPercentRemaining, 100);
  assert.equal(snap0.exposureTimeMultiplier, 1);
  assert.equal(snap0.uncompensatedDensityHd, 2.5);
  assert.equal(snap0.isUncompensatedUnderexposed, false);

  // At 1 half-life of Ir-192 (~74 days): ~50% Ci, ~2.0x exposure duration, uncompensated OD < 2.0 H&D, slower photons
  const oneHlDays = Math.round(GE_ISOTOPES.ir192.halfLifeDays);
  const snap1Hl = compute4dDecayShiftSnapshot(baseInput, beamProfile, oneHlDays);
  assert.ok(snap1Hl.decayPercentRemaining >= 49 && snap1Hl.decayPercentRemaining <= 51);
  assert.ok(snap1Hl.exposureTimeMultiplier >= 1.95 && snap1Hl.exposureTimeMultiplier <= 2.05);
  assert.ok(snap1Hl.perimeterShrinkPct >= 28 && snap1Hl.perimeterShrinkPct <= 31);
  assert.ok(snap1Hl.uncompensatedDensityHd < 2.0);
  assert.equal(snap1Hl.isUncompensatedUnderexposed, true);
  assert.ok(snap1Hl.shiftedExitIntensityPct < snap0.shiftedExitIntensityPct);
  assert.ok(snap1Hl.photonDurationSec > snap0.photonDurationSec);

  // Constant-potential X-Ray tube has 0% calendar decay
  const xrayInput = { ...baseInput, sourceType: 'xray_dir' as const, tubeKv: 220, tubeMa: 4.0 };
  const xrayBeam = computeBeamDecayProfile(xrayInput);
  const xraySnap = compute4dDecayShiftSnapshot(xrayInput, xrayBeam, 120);
  assert.equal(xraySnap.isGammaIsotope, false);
  assert.equal(xraySnap.decayFraction, 1);
  assert.equal(xraySnap.exposureTimeMultiplier, 1);
});

test('GeRadiographicExposureTimeApp toggles 4D decay view, animates wavefront overlay, shifts beam parameters over time, and applies 4D date', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Off by default
  const toggleBtn = ui.getByTestId('ge-4d-view-toggle');
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(ui.queryByTestId('ge-4d-controls-bar'), null);
  assert.equal(ui.queryByTestId('ge-4d-shift-hud'), null);
  assert.equal(ui.queryByTestId('ge-4d-decay-wavefront'), null);

  const staticCurveD = ui.getByTestId('ge-beam-decay-curve-path').getAttribute('d') || '';
  const staticDuration = Number(ui.getByTestId('ge-beam-photon-sync-hud').getAttribute('data-photon-duration'));

  // Enable 4D Decay View
  fireEvent.click(toggleBtn);
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-4d-controls-bar'));
  assert.ok(ui.getByTestId('ge-4d-shift-hud'));
  assert.ok(ui.getByTestId('ge-4d-baseline-curve'));
  assert.ok(ui.getByTestId('ge-4d-decayed-beam-overlay'));

  const wavefront = ui.getByTestId('ge-4d-decay-wavefront');
  assert.ok(wavefront.classList.contains('rt-4d-decay-wavefront'));
  assert.equal(ui.getByTestId('ge-4d-baseline-curve').getAttribute('d'), staticCurveD);

  // Jump to 2 T1/2 (25% remaining) -> decayed curve interpolates downward & exposure time ~4x
  fireEvent.click(ui.getByTestId('ge-4d-milestone-2hl'));
  await waitFor(
    () => {
      const decayedCurveD = ui.getByTestId('ge-beam-decay-curve-path').getAttribute('d') || '';
      assert.notEqual(decayedCurveD, staticCurveD);
    },
    { timeout: 1000 }
  );

  const decayedDuration = Number(ui.getByTestId('ge-beam-photon-sync-hud').getAttribute('data-photon-duration'));
  assert.ok(
    decayedDuration > staticDuration,
    `Expected slowed 4D decayed photon duration (${decayedDuration}s) > Day-0/initial (${staticDuration}s)`
  );

  const shiftHudText = ui.getByTestId('ge-4d-shift-hud').textContent || '';
  assert.ok(
    shiftHudText.includes('24.9%') || shiftHudText.includes('25.0%'),
    `Expected ~25% activity remaining at 2 T1/2 (148d), got: ${shiftHudText}`
  );
  assert.ok(shiftHudText.includes('UNDER < 2.0'), `Expected underexposure alert at 2 T1/2, got: ${shiftHudText}`);

  // Scrub slider manually & toggle playback button
  const scrubber = ui.getByTestId('ge-4d-day-scrubber') as HTMLInputElement;
  fireEvent.change(scrubber, { target: { value: '74' } });
  assert.ok((ui.getByTestId('ge-4d-controls-bar').textContent || '').includes('t = +74d'));

  const playBtn = ui.getByTestId('ge-4d-play-btn');
  assert.ok((playBtn.textContent || '').includes('Play 4D Decay'));
  fireEvent.click(playBtn);
  assert.ok((playBtn.textContent || '').includes('Pause 4D Decay'));

  // Apply 4D projected date to shot date input and verify sync
  fireEvent.click(ui.getByTestId('ge-4d-apply-date-btn'));
  const shotInput = ui.getByTestId('ge-shot-date-input') as HTMLInputElement;
  assert.equal(shotInput.value, '2026-12-19');

  // Reset to t0 interpolates back to 100% baseline within ~300ms
  fireEvent.click(ui.getByTestId('ge-4d-reset-btn'));
  await waitFor(
    () => {
      assert.equal(ui.getByTestId('ge-beam-decay-curve-path').getAttribute('d'), staticCurveD);
    },
    { timeout: 1000 }
  );
  assert.ok((ui.getByTestId('ge-4d-shift-hud').textContent || '').includes('100.0%'));
});

test('GeRadiographicExposureTimeApp Multi-Film Loading Time-Correction Factor slider fine-tunes composite exposure duration', () => {
  // 1. Engine math check with custom compositeTimeCorrectionFactor
  const baseSingle = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd7',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true,
  });

  const defaultComposite = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd7',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true,
    multiFilmConfig: {
      mode: 'dual_composite',
      primaryFilmId: 'd7',
    },
  });

  const boostedComposite = calculateGeRadiographicExposure({
    sourceType: 'ir192',
    materialId: 'carbon_steel',
    filmId: 'd7',
    technique: 'dwsi_contact',
    materialThicknessMm: 12.0,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-11-05',
    measurementDate: '2026-11-05',
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: true,
    multiFilmConfig: {
      mode: 'dual_composite',
      primaryFilmId: 'd7',
      compositeTimeCorrectionFactor: 0.72,
    },
  });

  assert.equal(boostedComposite.multiFilmTimeFactor, 0.72);
  assert.ok(
    Math.abs(
      boostedComposite.calculatedTotalSeconds -
        Math.round(baseSingle.calculatedTotalSeconds * 0.72)
    ) <= 1
  );
  assert.ok(boostedComposite.calculatedTotalSeconds > defaultComposite.calculatedTotalSeconds);
  assert.ok(boostedComposite.calculatedTotalSeconds < baseSingle.calculatedTotalSeconds);

  // 2. React UI slider interaction check
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(ui.queryByTestId('ge-composite-time-correction-slider'), null);

  // Switch to Dual Composite mode
  fireEvent.click(ui.getByTestId('ge-film-loading-mode-dual-composite'));

  const slider = ui.getByTestId('ge-composite-time-correction-slider') as HTMLInputElement;
  assert.equal(slider.value, '0.55');
  assert.equal(ui.getByTestId('ge-composite-time-correction-value').textContent, '×0.55');

  const initialDurationText = ui.getByTestId('ge-calculated-exposure-display').textContent;

  // Fine-tune factor upward to 0.75x
  fireEvent.change(slider, { target: { value: '0.75' } });
  assert.equal(ui.getByTestId('ge-composite-time-correction-value').textContent, '×0.75');
  assert.ok((ui.getByTestId('ge-multi-film-badge').textContent || '').includes('-25% time'));
  assert.notEqual(
    ui.getByTestId('ge-calculated-exposure-display').textContent,
    initialDurationText
  );

  // Click quick reset chip back to ASME 0.55x standard
  fireEvent.click(ui.getByTestId('ge-composite-time-correction-reset'));
  assert.equal(ui.getByTestId('ge-composite-time-correction-value').textContent, '×0.55');
  assert.equal(
    ui.getByTestId('ge-calculated-exposure-display').textContent,
    initialDurationText
  );
});

test('GeRadiographicExposureTimeApp Primary HUD toggle hides 4D/Beam Intensity overlay while keeping numeric calculations intact', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const toggleBtn = ui.getByTestId('ge-hud-toggle-beam-overlay');
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(toggleBtn.getAttribute('data-overlay-visible'), 'true');
  assert.ok(ui.getByTestId('ge-beam-intensity-decay-overlay'));

  // Hide the 4D / Beam Intensity overlay from the Primary HUD
  fireEvent.click(toggleBtn);
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(toggleBtn.getAttribute('data-overlay-visible'), 'false');
  assert.equal(ui.queryByTestId('ge-beam-intensity-decay-overlay'), null);

  // Verify basic numeric calculations remain visible and reactive
  const initialExposure = ui.getByTestId('ge-calculated-exposure-display').textContent;
  assert.ok(ui.getByTestId('ge-curie-minutes').textContent);
  assert.ok(ui.getByTestId('ge-effective-thickness').textContent);
  assert.ok(ui.getByTestId('ge-ug-metric').textContent);
  assert.ok(ui.getByTestId('ge-essential-wire').textContent);

  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '24' } });
  assert.notEqual(
    ui.getByTestId('ge-calculated-exposure-display').textContent,
    initialExposure
  );
  assert.equal(ui.queryByTestId('ge-beam-intensity-decay-overlay'), null);

  // Re-toggle to show the overlay again
  fireEvent.click(toggleBtn);
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(toggleBtn.getAttribute('data-overlay-visible'), 'true');
  assert.ok(ui.getByTestId('ge-beam-intensity-decay-overlay'));

  // Hide again, then verify Reset All Inputs restores the overlay
  fireEvent.click(toggleBtn);
  assert.equal(ui.queryByTestId('ge-beam-intensity-decay-overlay'), null);

  fireEvent.click(ui.getByTestId('ge-reset-all-inputs-btn'));
  assert.equal(toggleBtn.getAttribute('aria-pressed'), 'false');
  assert.ok(ui.getByTestId('ge-beam-intensity-decay-overlay'));
});

test('GeRadiographicExposureTimeApp Primary HUD granular toggles control Lead-Screen intensity and Weld-Reinforcement profile overlays independently', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const leadToggle = ui.getByTestId('ge-hud-toggle-lead-screen-overlay');
  const beamLeadToggle = ui.getByTestId('ge-beam-toggle-lead-screen-overlay');
  const weldToggle = ui.getByTestId('ge-hud-toggle-weld-profile-overlay');

  // Both sub-overlays are enabled and visible on initial mount (default weldReinforcementMm = 2.5, hasLeadScreens = true)
  assert.equal(leadToggle.getAttribute('aria-pressed'), 'true');
  assert.equal(beamLeadToggle.getAttribute('aria-pressed'), 'true');
  assert.equal(weldToggle.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-lead-screen-intensity-overlay'));
  assert.ok(ui.getByTestId('ge-weld-reinforcement-profile-overlay'));
  assert.equal(
    ui.getByTestId('ge-lead-screen-intensity-overlay').getAttribute('data-lead-screens-enabled'),
    'true'
  );
  assert.equal(
    ui.getByTestId('ge-weld-reinforcement-profile-overlay').getAttribute('data-weld-mm'),
    '2.5'
  );

  // Toggle OFF Lead-Screen intensity overlay via inline beam visualization toggle -> declutters Pb overlay & syncs HUD
  fireEvent.click(beamLeadToggle);
  assert.equal(beamLeadToggle.getAttribute('aria-pressed'), 'false');
  assert.equal(leadToggle.getAttribute('aria-pressed'), 'false');
  assert.equal(ui.queryByTestId('ge-lead-screen-intensity-overlay'), null);
  assert.ok(ui.getByTestId('ge-weld-reinforcement-profile-overlay'));

  // Toggle OFF Weld-Reinforcement profile visualizer -> main 4D/Beam overlay remains visible
  fireEvent.click(weldToggle);
  assert.equal(weldToggle.getAttribute('aria-pressed'), 'false');
  assert.equal(ui.queryByTestId('ge-weld-reinforcement-profile-overlay'), null);
  assert.ok(ui.getByTestId('ge-beam-intensity-decay-overlay'));
  assert.ok(ui.getByTestId('ge-beam-decay-curve-path'));

  // Toggle Lead-Screen back ON from HUD -> updates inline beam toggle & appears without forcing Weld profile ON
  fireEvent.click(leadToggle);
  assert.equal(leadToggle.getAttribute('aria-pressed'), 'true');
  assert.equal(beamLeadToggle.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-lead-screen-intensity-overlay'));
  assert.equal(ui.queryByTestId('ge-weld-reinforcement-profile-overlay'), null);

  // Reset All Inputs restores both granular overlays back to ON
  fireEvent.click(ui.getByTestId('ge-reset-all-inputs-btn'));
  assert.equal(leadToggle.getAttribute('aria-pressed'), 'true');
  assert.equal(beamLeadToggle.getAttribute('aria-pressed'), 'true');
  assert.equal(weldToggle.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-lead-screen-intensity-overlay'));
  assert.ok(ui.getByTestId('ge-weld-reinforcement-profile-overlay'));
});

test('GeRadiographicExposureTimeApp smoothly animates intensity decay curve with 300ms Motion interpolation across material and SFD distance changes', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const curvePath = ui.getByTestId('ge-beam-decay-curve-path');
  const curveFlow = ui.getByTestId('ge-beam-decay-curve-flow');
  const areaPath = ui.getByTestId('ge-beam-decay-area');
  const exitDot = ui.getByTestId('ge-beam-decay-exit-dot');

  assert.equal(curvePath.getAttribute('data-transition-ms'), '300');
  assert.ok(curveFlow.classList.contains('rt-photon-curve-flow'));
  assert.ok(areaPath.classList.contains('rt-beam-curve-color-transition'));
  assert.ok(exitDot.classList.contains('rt-beam-curve-color-transition'));

  const countSegments = (d: string) => (d.match(/[ML]/g) || []).length;
  const baseD = curvePath.getAttribute('d') || '';
  const baseSegments = countSegments(baseD);
  assert.equal(baseSegments, 97); // 1 'M' + 96 uniform 'L' vertices for glitch-free path morphing

  // 1. Change material from Carbon Steel to Aluminum -> does NOT jump synchronously on frame 0, then settles over 300ms
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'aluminum' } });
  assert.equal(curvePath.getAttribute('d'), baseD); // No sudden 0ms jump

  await new Promise((resolve) => setTimeout(resolve, 420));
  const aluD = curvePath.getAttribute('d') || '';
  assert.notEqual(aluD, baseD);
  assert.equal(countSegments(aluD), baseSegments);

  // 2. Change distance (SFD) from 70 cm to 120 cm -> starts smoothly at aluD, moves through intermediate states, settles over 300ms
  fireEvent.change(ui.getByTestId('ge-sfd-number-input'), { target: { value: '120' } });
  assert.equal(curvePath.getAttribute('d'), aluD); // No sudden 0ms jump

  const observedSnapshots = new Set<string>([aluD]);
  for (let step = 0; step < 6; step++) {
    await new Promise((resolve) => setTimeout(resolve, 75));
    observedSnapshots.add(curvePath.getAttribute('d') || '');
  }
  const farSfdD = curvePath.getAttribute('d') || '';
  assert.notEqual(farSfdD, aluD);
  assert.ok(
    observedSnapshots.size >= 3,
    `Expected multi-frame interpolated SVG path transitions over 300ms, saw ${observedSnapshots.size} distinct states`
  );
  assert.equal(countSegments(farSfdD), baseSegments);

  // 3. Switch to Single-Wall Plate -> vertex count stays identical even without internal bore cavity
  fireEvent.change(ui.getByTestId('ge-select-technique'), { target: { value: 'swsi_plate' } });
  await new Promise((resolve) => setTimeout(resolve, 420));
  const plateD = curvePath.getAttribute('d') || '';
  assert.notEqual(plateD, farSfdD);
  assert.equal(countSegments(plateD), baseSegments);

  // 4. During active 4D playback, transition duration switches smoothly to 160ms playback pacing
  fireEvent.click(ui.getByTestId('ge-4d-view-toggle'));
  fireEvent.click(ui.getByTestId('ge-4d-play-btn'));
  assert.equal(curvePath.getAttribute('data-transition-ms'), '160');
  fireEvent.click(ui.getByTestId('ge-4d-play-btn'));
  assert.equal(curvePath.getAttribute('data-transition-ms'), '300');
});

test('GeRadiographicExposureTimeApp Primary HUD printer icon opens the Print Technique Card modal in one click', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  assert.equal(ui.queryByText('ASME Sec V Article 2 Radiographic Technique Card'), null);

  const hudPrintBtn = ui.getByTestId('ge-hud-print-technique-card-btn');
  assert.equal(hudPrintBtn.getAttribute('aria-label'), 'Print Technique Card');
  assert.ok(hudPrintBtn.querySelector('svg'));

  // One-click opens the exact same Technique Card modal
  fireEvent.click(hudPrintBtn);
  assert.ok(ui.getByText('ASME Sec V Article 2 Radiographic Technique Card'));
  assert.ok(ui.getByText('Print Card'));
  assert.ok(ui.getByTestId('ge-modal-export-pdf-btn'));

  // Close restores previous state
  fireEvent.click(ui.getByText('Close'));
  assert.equal(ui.queryByText('ASME Sec V Article 2 Radiographic Technique Card'), null);
});

test('GeRadiographicExposureTimeApp toggles secondary photoelectron intensification vector paths with staggered origin entrance and rapid source-point collapse', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const pbPathsToggle = ui.container.querySelector('#ge-beam-toggle-pb-photoelectron-paths') as HTMLButtonElement;
  assert.ok(pbPathsToggle);
  assert.equal(pbPathsToggle.getAttribute('aria-pressed'), 'true');
  assert.equal(pbPathsToggle.getAttribute('data-pb-screens-active'), 'true');

  const leadOverlay = ui.getByTestId('ge-lead-screen-intensity-overlay');
  const pbPathsGroup = ui.getByTestId('ge-pb-photoelectron-paths');
  assert.equal(pbPathsGroup.getAttribute('data-animated-transition'), 'stagger-collapse');
  assert.equal(pbPathsGroup.getAttribute('data-entrance-effect'), 'fade-outward-scale');
  assert.equal(pbPathsGroup.getAttribute('data-ghost-trail-enabled'), 'true');
  assert.ok(leadOverlay.contains(pbPathsGroup));
  assert.ok(ui.getByTestId('ge-pb-photoelectron-legend').textContent?.includes('Pb +e⁻ → Film'));

  const frontLines = pbPathsGroup.querySelectorAll('line[data-vector-origin="front_pb"]');
  const backLines = pbPathsGroup.querySelectorAll('line[data-vector-origin="back_pb"]');
  const frontGhostTrails = pbPathsGroup.querySelectorAll('line[data-ghost-trail="front_pb"]');
  const backGhostTrails = pbPathsGroup.querySelectorAll('line[data-ghost-trail="back_pb"]');
  const frontDots = pbPathsGroup.querySelectorAll('circle[data-origin-dot="front_pb"]');
  const backDots = pbPathsGroup.querySelectorAll('circle[data-origin-dot="back_pb"]');
  assert.equal(frontLines.length, 5);
  assert.equal(backLines.length, 5);
  assert.equal(frontGhostTrails.length, 10);
  assert.equal(backGhostTrails.length, 10);
  assert.equal(frontDots.length, 5);
  assert.equal(backDots.length, 5);
  assert.equal(frontGhostTrails[0].getAttribute('data-trail-tier'), 'residual');
  assert.equal(frontGhostTrails[0].getAttribute('data-trail-blur'), '2.1px');
  assert.ok(frontGhostTrails[0].classList.contains('rt-pb-electron-ghost-trail-residual'));
  assert.equal(frontGhostTrails[1].getAttribute('data-trail-tier'), 'primary');
  assert.equal(frontGhostTrails[1].getAttribute('data-trail-blur'), '1.1px');
  assert.ok(frontGhostTrails[1].classList.contains('rt-pb-electron-ghost-trail-primary'));
  assert.ok(
    Number(frontGhostTrails[0].getAttribute('data-stagger-delay')) >
      Number(frontGhostTrails[1].getAttribute('data-stagger-delay'))
  );
  assert.ok(
    Number(frontGhostTrails[1].getAttribute('data-stagger-delay')) >
      Number(frontLines[0].getAttribute('data-stagger-delay'))
  );
  assert.equal(frontLines[0].getAttribute('data-entrance-effect'), 'fade-outward-scale');
  assert.equal(backLines[0].getAttribute('data-entrance-effect'), 'fade-outward-scale');
  assert.equal(frontLines[0].getAttribute('data-color-pulse'), 'yellow-to-teal');
  assert.equal(backLines[0].getAttribute('data-color-pulse'), 'yellow-to-teal');
  assert.equal(frontLines[0].getAttribute('stroke'), 'url(#gePbElectronDissipationFront)');
  assert.equal(backLines[0].getAttribute('stroke'), 'url(#gePbElectronDissipationBack)');
  assert.ok(frontDots[0].classList.contains('rt-pb-energy-origin-spark'));
  assert.equal(frontDots[0].getAttribute('fill'), '#fde047');

  // Verify warm-yellow-to-cool-teal dissipation gradients & pulsing stop classes in SVG defs
  const frontGrad = ui.container.querySelector('#gePbElectronDissipationFront');
  const backGrad = ui.container.querySelector('#gePbElectronDissipationBack');
  assert.ok(frontGrad);
  assert.ok(backGrad);
  const frontStops = frontGrad.querySelectorAll('stop');
  assert.equal(frontStops.length, 3);
  assert.equal(frontStops[0].getAttribute('stop-color'), '#fde047');
  assert.ok(frontStops[0].classList.contains('rt-pb-energy-stop-origin'));
  assert.ok(frontStops[1].classList.contains('rt-pb-energy-stop-mid'));
  assert.equal(frontStops[2].getAttribute('stop-color'), '#14b8a6');
  assert.ok(frontStops[2].classList.contains('rt-pb-energy-stop-tip'));
  const arrowPath = ui.container.querySelector('#gePbElectronArrow path');
  assert.ok(arrowPath);
  assert.equal(arrowPath.getAttribute('fill'), '#14b8a6');
  assert.ok(arrowPath.classList.contains('rt-pb-energy-arrow-tip'));

  // Verify progressive stagger delays across vectors and origin coordinate anchors
  const frontDelays = [...frontLines].map((el) => Number(el.getAttribute('data-stagger-delay')));
  const backDelays = [...backLines].map((el) => Number(el.getAttribute('data-stagger-delay')));
  assert.deepEqual(frontDelays, [0, 0.035, 0.07, 0.105, 0.14]);
  assert.deepEqual(backDelays, [0.06, 0.095, 0.13, 0.165, 0.2]);
  assert.equal(frontLines[0].getAttribute('x1'), frontLines[0].getAttribute('data-origin-x'));
  assert.equal(frontLines[0].getAttribute('y1'), frontLines[0].getAttribute('data-origin-y'));
  assert.equal(frontLines[0].getAttribute('marker-end'), 'url(#gePbElectronArrow)');
  assert.equal(backLines[0].getAttribute('marker-end'), 'url(#gePbElectronArrow)');
  assert.ok(frontLines[0].classList.contains('rt-pb-electron-vector'));
  assert.ok(backLines[0].classList.contains('rt-pb-electron-vector'));

  // Toggle OFF secondary photoelectron paths -> rapid collapse back to Pb source points (~140ms) while keeping Lead Screen overlay visible
  fireEvent.click(pbPathsToggle);
  assert.equal(pbPathsToggle.getAttribute('aria-pressed'), 'false');
  assert.equal(pbPathsToggle.getAttribute('data-layer-active'), 'false');
  assert.ok(ui.getByTestId('ge-lead-screen-intensity-overlay'));

  await new Promise((resolve) => setTimeout(resolve, 260));
  assert.equal(ui.queryByTestId('ge-pb-photoelectron-paths'), null);

  // Hide enclosing Lead Screen overlay, then toggle Pb e⁻ Paths ON -> auto-reveals Lead Screen overlay & runs fade-in + outward scale entrance
  fireEvent.click(ui.getByTestId('ge-beam-toggle-lead-screen-overlay'));
  assert.equal(ui.queryByTestId('ge-lead-screen-intensity-overlay'), null);
  fireEvent.click(pbPathsToggle);
  assert.equal(pbPathsToggle.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-lead-screen-intensity-overlay'));
  const reEnteredPaths = ui.getByTestId('ge-pb-photoelectron-paths');
  assert.equal(reEnteredPaths.getAttribute('data-animated-transition'), 'stagger-collapse');
  assert.equal(reEnteredPaths.getAttribute('data-entrance-effect'), 'fade-outward-scale');

  // Right at mount frame 0, vectors initialize faded out and collapsed at their Pb origin point (x2 == originX, opacity == 0, scale(0.08))
  const reFront0 = reEnteredPaths.querySelector('line[data-vector-origin="front_pb"]') as SVGLineElement;
  const reFrontPrimaryTrail0 = reEnteredPaths.querySelector(
    'line[data-ghost-trail="front_pb"][data-trail-tier="primary"]'
  ) as SVGLineElement;
  const reFrontResidualTrail0 = reEnteredPaths.querySelector(
    'line[data-ghost-trail="front_pb"][data-trail-tier="residual"]'
  ) as SVGLineElement;
  assert.equal(reFront0.getAttribute('x2'), reFront0.getAttribute('data-origin-x'));
  assert.equal(reEnteredPaths.getAttribute('opacity'), '0');
  assert.equal(reFront0.getAttribute('opacity'), '0');
  assert.equal(reFrontPrimaryTrail0.getAttribute('opacity'), '0');
  assert.equal(reFrontResidualTrail0.getAttribute('opacity'), '0');
  assert.match(reEnteredPaths.style.transform, /scale\(0\.92\)/);
  assert.match(reFront0.style.transform, /scale\(0\.08\)/);

  // Wait for staggered fade-in + outward scale overshoot + lagging blurred ghost trails to settle cleanly
  await new Promise((resolve) => setTimeout(resolve, 640));
  assert.equal(Number(reEnteredPaths.getAttribute('opacity') || '0'), 1);
  const crispOpacity = Number(reFront0.getAttribute('opacity') || '0');
  const primaryTrailOpacity = Number(reFrontPrimaryTrail0.getAttribute('opacity') || '0');
  const residualTrailOpacity = Number(reFrontResidualTrail0.getAttribute('opacity') || '0');
  assert.ok(crispOpacity >= 0.9);
  assert.ok(primaryTrailOpacity > residualTrailOpacity && primaryTrailOpacity < crispOpacity);
  assert.ok(residualTrailOpacity > 0.05 && residualTrailOpacity < 0.25);
  assert.notEqual(reFront0.getAttribute('x2'), reFront0.getAttribute('data-origin-x'));

  // Enable Multi-Film Different (Wide-Latitude) + Interleaf 0.025mm Pb Foil -> renders bidirectional staggered interleaf vectors, ghost trails, origin sparks & dual legend
  fireEvent.click(ui.getByTestId('ge-film-loading-mode-dual-different'));
  fireEvent.click(ui.getByTestId('ge-interleaf-screen-toggle'));
  const interleafLines = ui
    .getByTestId('ge-pb-photoelectron-paths')
    .querySelectorAll('line[data-vector-origin="interleaf_pb"]');
  const interleafGhostTrails = ui
    .getByTestId('ge-pb-photoelectron-paths')
    .querySelectorAll('line[data-ghost-trail="interleaf_pb"]');
  const interleafDots = ui
    .getByTestId('ge-pb-photoelectron-paths')
    .querySelectorAll('circle[data-origin-dot="interleaf_pb"]');
  assert.equal(interleafLines.length, 6);
  assert.equal(interleafGhostTrails.length, 12);
  assert.equal(interleafDots.length, 3);
  assert.equal(interleafLines[0].getAttribute('data-entrance-effect'), 'fade-outward-scale');
  assert.equal(interleafLines[0].getAttribute('data-color-pulse'), 'yellow-to-teal');
  assert.equal(interleafLines[0].getAttribute('stroke'), 'url(#gePbElectronDissipationInterleafLeft)');
  assert.equal(interleafLines[1].getAttribute('stroke'), 'url(#gePbElectronDissipationInterleafRight)');
  assert.ok(interleafDots[0].classList.contains('rt-pb-energy-origin-spark'));
  assert.ok(ui.getByTestId('ge-pb-photoelectron-legend').textContent?.includes('Dual'));

  // Disabling Lead Screens & Interleaf rapidly collapses vector paths back to Pb points and shows Pb Off educational note
  fireEvent.click(ui.getByTestId('ge-interleaf-screen-toggle'));
  fireEvent.click(ui.getByTestId('ge-lead-screens-toggle'));
  assert.equal(pbPathsToggle.getAttribute('data-pb-screens-active'), 'false');
  await new Promise((resolve) => setTimeout(resolve, 260));
  assert.equal(ui.queryByTestId('ge-pb-photoelectron-paths'), null);
  assert.ok(ui.getByTestId('ge-pb-photoelectron-disabled-note').textContent?.includes('Pb Off'));

  // Reset All Inputs restores Lead Screens and Pb e- Paths back ON
  fireEvent.click(ui.getByTestId('ge-reset-all-inputs-btn'));
  assert.equal(pbPathsToggle.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-pb-photoelectron-paths'));
});

test('GeRadiographicExposureTimeApp persists #ge-beam-toggle-pb-photoelectron-paths state across sessions via localStorage', () => {
  localStorage.removeItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY);

  // 1. First session: default ON -> persisted as 'true', toggling OFF saves 'false'
  const session1 = render(<GeRadiographicExposureTimeApp language="en" />);
  const toggle1 = session1.container.querySelector('#ge-beam-toggle-pb-photoelectron-paths') as HTMLButtonElement;
  assert.equal(toggle1.getAttribute('aria-pressed'), 'true');
  assert.equal(localStorage.getItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY), 'true');

  fireEvent.click(toggle1);
  assert.equal(toggle1.getAttribute('aria-pressed'), 'false');
  assert.equal(localStorage.getItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY), 'false');
  session1.unmount();

  // 2. Second session: initializes OFF from persisted 'false', keeping photoelectron paths hidden
  const session2 = render(<GeRadiographicExposureTimeApp language="en" />);
  const toggle2 = session2.container.querySelector('#ge-beam-toggle-pb-photoelectron-paths') as HTMLButtonElement;
  assert.equal(toggle2.getAttribute('aria-pressed'), 'false');
  assert.equal(session2.queryByTestId('ge-pb-photoelectron-paths'), null);

  // Enable in session 2 -> persists 'true'
  fireEvent.click(toggle2);
  assert.equal(toggle2.getAttribute('aria-pressed'), 'true');
  assert.equal(localStorage.getItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY), 'true');
  assert.ok(session2.getByTestId('ge-pb-photoelectron-paths'));
  session2.unmount();

  // 3. Third session: initializes ON with vector paths visible immediately
  const session3 = render(<GeRadiographicExposureTimeApp language="en" />);
  const toggle3 = session3.container.querySelector('#ge-beam-toggle-pb-photoelectron-paths') as HTMLButtonElement;
  assert.equal(toggle3.getAttribute('aria-pressed'), 'true');
  assert.ok(session3.getByTestId('ge-pb-photoelectron-paths'));
  session3.unmount();

  // 4. Corrupted storage value falls back safely to default ON ('true')
  localStorage.setItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY, 'corrupted-value');
  const session4 = render(<GeRadiographicExposureTimeApp language="en" />);
  const toggle4 = session4.container.querySelector('#ge-beam-toggle-pb-photoelectron-paths') as HTMLButtonElement;
  assert.equal(toggle4.getAttribute('aria-pressed'), 'true');
  assert.equal(localStorage.getItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY), 'true');
  assert.ok(session4.getByTestId('ge-pb-photoelectron-paths'));
});

test('GeRadiographicExposureTimeApp renders physics & film-contrast tooltip and legend for #ge-beam-toggle-pb-photoelectron-paths in EN and AR', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const pbToggle = ui.container.querySelector('#ge-beam-toggle-pb-photoelectron-paths') as HTMLButtonElement;
  const infoBtn = ui.getByTestId('ge-pb-photoelectron-info-btn') as HTMLButtonElement;
  const tooltip = ui.getByTestId('ge-pb-photoelectron-physics-tooltip');

  assert.equal(pbToggle.getAttribute('aria-describedby'), 'ge-pb-photoelectron-physics-tooltip');
  assert.equal(infoBtn.getAttribute('aria-controls'), 'ge-pb-photoelectron-physics-tooltip');
  assert.equal(infoBtn.getAttribute('aria-expanded'), 'false');
  assert.equal(tooltip.getAttribute('data-open'), 'false');

  // Verify English physics & contrast gain copy + Front/Back/Interleaf vector legend
  const enText = tooltip.textContent || '';
  assert.match(enText, /photoelectric effect/i);
  assert.match(enText, /Intensification Factor/i);
  assert.match(enText, /Contrast Gain/i);
  assert.match(enText, /Warm Yellow \(Pb\) → Cool Teal \(Film\)/i);
  assert.match(enText, /Front Pb → Film/i);
  assert.match(enText, /Back Pb → Film/i);
  assert.match(enText, /Interleaf Pb \(Dual\)/i);

  // Clicking info button pins tooltip open without altering vector toggle state; blur closes it
  fireEvent.click(infoBtn);
  assert.equal(infoBtn.getAttribute('aria-expanded'), 'true');
  assert.equal(tooltip.getAttribute('data-open'), 'true');
  assert.equal(pbToggle.getAttribute('aria-pressed'), 'true');

  fireEvent.blur(infoBtn);
  assert.equal(infoBtn.getAttribute('aria-expanded'), 'false');
  assert.equal(tooltip.getAttribute('data-open'), 'false');
  ui.unmount();

  // Arabic RTL physics explanation check
  const arUi = render(<GeRadiographicExposureTimeApp language="ar" />);
  const arTooltip = arUi.getByTestId('ge-pb-photoelectron-physics-tooltip');
  const arText = arTooltip.textContent || '';
  assert.match(arText, /التأثير الكهروضوئي/);
  assert.match(arText, /تعزيز التباين/);
  assert.match(arText, /حساسية سلك IQI/);
  assert.match(arText, /أصفر دافئ/);
});

test('getPbGhostTrailAnimationConfig and computePbGhostTrailEndpoint scale reach, lag, opacity, and durations across short, medium, and long', () => {
  const shortCfg = getPbGhostTrailAnimationConfig('short');
  const mediumCfg = getPbGhostTrailAnimationConfig('medium');
  const longCfg = getPbGhostTrailAnimationConfig('long');

  assert.equal(shortCfg.length, 'short');
  assert.equal(mediumCfg.length, 'medium');
  assert.equal(longCfg.length, 'long');

  // Monotonically increasing reach factors, stagger lag delays, durations, and settled wake opacities
  assert.ok(shortCfg.primary.reachFactor < mediumCfg.primary.reachFactor && mediumCfg.primary.reachFactor < longCfg.primary.reachFactor);
  assert.ok(shortCfg.residual.reachFactor < mediumCfg.residual.reachFactor && mediumCfg.residual.reachFactor < longCfg.residual.reachFactor);
  assert.ok(shortCfg.residual.lagDelay < mediumCfg.residual.lagDelay && mediumCfg.residual.lagDelay < longCfg.residual.lagDelay);
  assert.ok(shortCfg.residual.enterDuration < mediumCfg.residual.enterDuration && mediumCfg.residual.enterDuration < longCfg.residual.enterDuration);
  assert.ok(shortCfg.residual.wakeDurationSec < mediumCfg.residual.wakeDurationSec && mediumCfg.residual.wakeDurationSec < longCfg.residual.wakeDurationSec);
  assert.ok(shortCfg.primary.settledOpacity < mediumCfg.primary.settledOpacity && mediumCfg.primary.settledOpacity < longCfg.primary.settledOpacity);

  // Forward Front Pb vector endpoint extrapolation scales monotonically along direction
  const originX = 100;
  const originY = 80;
  const targetX = 106.5;
  const targetY = 77;
  const sEnd = computePbGhostTrailEndpoint(originX, originY, targetX, targetY, shortCfg.residual.reachFactor);
  const mEnd = computePbGhostTrailEndpoint(originX, originY, targetX, targetY, mediumCfg.residual.reachFactor);
  const lEnd = computePbGhostTrailEndpoint(originX, originY, targetX, targetY, longCfg.residual.reachFactor);
  assert.ok(sEnd.x2 > originX && sEnd.x2 < mEnd.x2 && mEnd.x2 < lEnd.x2);
  assert.ok(lEnd.y2 < mEnd.y2 && mEnd.y2 < sEnd.y2);
});

test('GeRadiographicExposureTimeApp toggles photoelectron ghost trail length dynamically between short, medium, and long with persistence and RTL labels', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const toggleGroup = ui.getByTestId('ge-pb-ghost-trail-length-toggle');
  const shortBtn = ui.getByTestId('ge-pb-ghost-trail-length-short') as HTMLButtonElement;
  const mediumBtn = ui.getByTestId('ge-pb-ghost-trail-length-medium') as HTMLButtonElement;
  const longBtn = ui.getByTestId('ge-pb-ghost-trail-length-long') as HTMLButtonElement;

  assert.equal(toggleGroup.getAttribute('data-trail-length'), 'medium');
  assert.equal(mediumBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(shortBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(longBtn.getAttribute('aria-pressed'), 'false');

  const pathsGroup = ui.getByTestId('ge-pb-photoelectron-paths');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-length'), 'medium');

  const getFrontResidual = () =>
    pathsGroup.querySelector('line[data-ghost-trail="front_pb"][data-trail-tier="residual"]') as SVGLineElement;
  const getFrontPrimary = () =>
    pathsGroup.querySelector('line[data-ghost-trail="front_pb"][data-trail-tier="primary"]') as SVGLineElement;

  // Toggle to SHORT
  fireEvent.click(shortBtn);
  assert.equal(shortBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(mediumBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-length'), 'short');
  assert.equal(localStorage.getItem(GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY), 'short');

  await new Promise((resolve) => setTimeout(resolve, 420));
  const shortResidual = getFrontResidual();
  const shortPrimary = getFrontPrimary();
  assert.equal(shortResidual.getAttribute('data-trail-length'), 'short');
  assert.equal(shortResidual.getAttribute('data-trail-reach'), '0.54');
  assert.equal(shortPrimary.getAttribute('data-trail-reach'), '0.7');
  assert.ok(shortResidual.classList.contains('rt-pb-ghost-len-short'));
  assert.ok(shortPrimary.classList.contains('rt-pb-ghost-len-short'));
  assert.equal(shortResidual.getAttribute('data-wake-duration'), '1.5s');
  assert.equal(shortPrimary.getAttribute('data-flow-duration'), '0.9s');
  const shortOriginX = Number(shortResidual.getAttribute('x1'));
  const shortEndX = Number(shortResidual.getAttribute('x2'));
  assert.ok(shortEndX > shortOriginX);

  // Toggle to LONG
  fireEvent.click(longBtn);
  assert.equal(longBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(shortBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-length'), 'long');
  assert.equal(localStorage.getItem(GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY), 'long');

  await new Promise((resolve) => setTimeout(resolve, 640));
  const longResidual = getFrontResidual();
  const longPrimary = getFrontPrimary();
  assert.equal(longResidual.getAttribute('data-trail-length'), 'long');
  assert.equal(longResidual.getAttribute('data-trail-reach'), '1.65');
  assert.equal(longPrimary.getAttribute('data-trail-reach'), '1.38');
  assert.ok(longResidual.classList.contains('rt-pb-ghost-len-long'));
  assert.ok(longPrimary.classList.contains('rt-pb-ghost-len-long'));
  assert.equal(longResidual.getAttribute('data-wake-duration'), '3.1s');
  assert.equal(longPrimary.getAttribute('data-flow-duration'), '1.65s');
  assert.equal(longResidual.getAttribute('stroke-dasharray'), '5.2 1.5');
  const longEndX = Number(longResidual.getAttribute('x2'));
  assert.ok(longEndX - shortOriginX > shortEndX - shortOriginX);

  // Session reload restores persisted 'long'
  ui.unmount();
  const session2 = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.equal(session2.getByTestId('ge-pb-ghost-trail-length-long').getAttribute('aria-pressed'), 'true');
  assert.equal(session2.getByTestId('ge-pb-photoelectron-paths').getAttribute('data-ghost-trail-length'), 'long');
  assert.equal(session2.getByTestId('ge-pb-ghost-trail-length-short').textContent?.trim(), 'قصير');
  assert.equal(session2.getByTestId('ge-pb-ghost-trail-length-medium').textContent?.trim(), 'متوسط');
  assert.equal(session2.getByTestId('ge-pb-ghost-trail-length-long').textContent?.trim(), 'طويل');

  // Reset restores default 'medium'
  fireEvent.click(session2.getByTestId('ge-reset-all-inputs-btn'));
  assert.equal(session2.getByTestId('ge-pb-ghost-trail-length-medium').getAttribute('aria-pressed'), 'true');
  assert.equal(session2.getByTestId('ge-pb-photoelectron-paths').getAttribute('data-ghost-trail-length'), 'medium');
  session2.unmount();

  // Explicit initialPbGhostTrailLength prop overrides stored preference on mount
  localStorage.setItem(GE_PB_GHOST_TRAIL_LENGTH_STORAGE_KEY, 'long');
  const propSession = render(<GeRadiographicExposureTimeApp language="en" initialPbGhostTrailLength="short" />);
  assert.equal(propSession.getByTestId('ge-pb-ghost-trail-length-short').getAttribute('aria-pressed'), 'true');
  assert.equal(propSession.getByTestId('ge-pb-photoelectron-paths').getAttribute('data-ghost-trail-length'), 'short');
});

test('GeRadiographicExposureTimeApp toggles Ghost Trail visibility ON/OFF while preserving Pb photoelectron vectors and supporting Short/Medium/Long durations', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const visBtn = ui.getByTestId('ge-pb-ghost-trail-visibility-toggle') as HTMLButtonElement;
  const toggleGroup = ui.getByTestId('ge-pb-ghost-trail-length-toggle');
  const pathsGroup = ui.getByTestId('ge-pb-photoelectron-paths');

  assert.equal(visBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(toggleGroup.getAttribute('data-ghost-trail-visible'), 'true');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-enabled'), 'true');
  assert.equal(pathsGroup.querySelectorAll('line[data-ghost-trail]').length, 20);

  // Toggle Ghost Trail visibility OFF -> collapses ghost trail lines while keeping primary Pb photoelectron vectors
  fireEvent.click(visBtn);
  assert.equal(visBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(toggleGroup.getAttribute('data-ghost-trail-visible'), 'false');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-enabled'), 'false');
  assert.equal(localStorage.getItem(GE_PB_GHOST_TRAIL_VISIBLE_STORAGE_KEY), 'false');
  assert.equal(ui.getByTestId('ge-pb-ghost-trail-reach-badge').textContent?.trim(), 'OFF');

  await new Promise((resolve) => setTimeout(resolve, 350));
  assert.equal(pathsGroup.querySelectorAll('line[data-ghost-trail]').length, 0);
  assert.equal(pathsGroup.querySelectorAll('line[data-vector-origin]').length, 10);

  // Selecting 'Long' persistence duration automatically re-enables Ghost Trail visibility with 'long' config
  fireEvent.click(ui.getByTestId('ge-pb-ghost-trail-length-long'));
  assert.equal(visBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-enabled'), 'true');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-length'), 'long');
  assert.equal(localStorage.getItem(GE_PB_GHOST_TRAIL_VISIBLE_STORAGE_KEY), 'true');
  assert.equal(pathsGroup.querySelectorAll('line[data-ghost-trail]').length, 20);

  // Reset restores Ghost Trail visibility ON and medium duration
  fireEvent.click(visBtn);
  assert.equal(visBtn.getAttribute('aria-pressed'), 'false');
  fireEvent.click(ui.getByTestId('ge-reset-all-inputs-btn'));
  assert.equal(visBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-enabled'), 'true');
  assert.equal(pathsGroup.getAttribute('data-ghost-trail-length'), 'medium');
  ui.unmount();

  // Explicit initialPbGhostTrailVisible=false overrides stored preference on mount
  const hiddenPropSession = render(
    <GeRadiographicExposureTimeApp language="ar" initialPbGhostTrailVisible={false} />
  );
  assert.equal(
    hiddenPropSession.getByTestId('ge-pb-ghost-trail-visibility-toggle').getAttribute('aria-pressed'),
    'false'
  );
  assert.equal(
    hiddenPropSession.getByTestId('ge-pb-photoelectron-paths').getAttribute('data-ghost-trail-enabled'),
    'false'
  );
  assert.equal(
    hiddenPropSession.getByTestId('ge-pb-photoelectron-paths').querySelectorAll('line[data-ghost-trail]').length,
    0
  );
});

test('GeRadiographicExposureTimeApp real-time 4D isotope decay playback slider visualizes activity decay and updates calculated exposure times automatically', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  assert.ok(ui.getByTestId('ge-decay-4d-playback-panel'));
  const slider = ui.getByTestId('ge-decay-4d-slider') as HTMLInputElement;
  const playBtn = ui.getByTestId('ge-decay-4d-play-btn');
  const exposureDisplay = ui.getByTestId('ge-calculated-exposure-display');
  const activityReadout = ui.getByTestId('ge-decay-4d-activity-readout');
  const multiplierReadout = ui.getByTestId('ge-decay-4d-multiplier-readout');

  // 1. Reset to t0 (100% calibration day)
  fireEvent.click(ui.getByTestId('ge-decay-4d-reset-btn'));
  assert.equal(slider.value, '0');
  assert.ok((activityReadout.textContent || '').includes('45 Ci / 45 Ci'));
  assert.ok((multiplierReadout.textContent || '').includes('×1.00 t₀'));
  const t0ExposureText = exposureDisplay.textContent || '';

  // Parse minutes/seconds into seconds helper
  const parseDisplaySeconds = (txt: string) => {
    const match = /(\d+)m\s+(\d+)s/.exec(txt);
    return match ? Number(match[1]) * 60 + Number(match[2]) : 0;
  };
  const t0Seconds = parseDisplaySeconds(t0ExposureText);
  assert.ok(t0Seconds > 0);

  // 2. Scrubbing slider to 1xT1/2 (~74d for Ir-192) halves Ci & doubles calculated exposure time in real time
  fireEvent.change(slider, { target: { value: '74' } });
  assert.equal((ui.getByTestId('ge-shot-date-input') as HTMLInputElement).value, '2026-12-19');
  const hl1Seconds = parseDisplaySeconds(exposureDisplay.textContent || '');
  assert.ok(
    hl1Seconds >= t0Seconds * 1.9 && hl1Seconds <= t0Seconds * 2.1,
    `Expected 1xT1/2 exposure (~2x of ${t0Seconds}s), got ${hl1Seconds}s`
  );
  assert.ok((multiplierReadout.textContent || '').includes('×2.00 t₀') || (multiplierReadout.textContent || '').includes('×1.99') || (multiplierReadout.textContent || '').includes('×2.01'));
  assert.ok((ui.getByTestId('isotope-decay-shot-label').textContent || '').includes('2026-12-19'));

  // 3. Jump to 2xT1/2 (~25% Ci, ~4x exposure)
  fireEvent.click(ui.getByTestId('ge-decay-4d-jump-2hl'));
  const hl2Seconds = parseDisplaySeconds(exposureDisplay.textContent || '');
  assert.ok(hl2Seconds >= t0Seconds * 3.85 && hl2Seconds <= t0Seconds * 4.15);

  // 4. Reset to t0, select 2x speed, and start automated playback -> slider & calculated exposure advance automatically
  fireEvent.click(ui.getByTestId('ge-decay-4d-reset-btn'));
  fireEvent.click(ui.getByTestId('ge-decay-4d-speed-2'));
  assert.equal(playBtn.getAttribute('aria-pressed'), 'false');
  fireEvent.click(playBtn);
  assert.equal(playBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(ui.getByTestId('isotope-decay-play-btn').textContent?.includes('Pause'), true);

  await waitFor(
    () => {
      const autoDay = Number((ui.getByTestId('ge-decay-4d-slider') as HTMLInputElement).value);
      const autoSecs = parseDisplaySeconds(ui.getByTestId('ge-calculated-exposure-display').textContent || '');
      assert.ok(autoDay > 0, `Expected automated playback day > 0, got ${autoDay}`);
      assert.ok(autoSecs > t0Seconds, `Expected automated exposure > ${t0Seconds}s, got ${autoSecs}s`);
    },
    { timeout: 1500 }
  );

  // Pause playback via D3 chart synced play/pause toggle
  fireEvent.click(ui.getByTestId('isotope-decay-play-btn'));
  assert.equal(playBtn.getAttribute('aria-pressed'), 'false');

  // 5. Switch to constant-potential X-Ray tube -> displays non-decaying mode cleanly
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'xray_dir' } });
  assert.equal(ui.queryByTestId('ge-decay-4d-slider'), null);
  assert.ok((ui.getByTestId('ge-decay-4d-playback-panel').textContent || '').includes('Constant-Potential X-Ray Tube Generator'));
});

test('generateGeConversionLogPdf builds structured INSCO-branded PDF report containing radiographic data fields and unit conversion entries', () => {
  const doc = generateGeConversionLogPdf({
    reportNumber: 'RT-CONV-TEST-001',
    reportDate: '2026-11-23',
    clientName: 'INSCO Test Client',
    projectFacility: 'Cairo Fabrication Yard',
    weldJointId: 'WJ-PIPE-04',
    leadRadiographer: 'Eng. Ahmed Level II',
    radiographerLevel: 'Level II',
    inspectorCertNumber: 'INSCO-RT-4421',

    sourceType: 'ir192',
    isotopeSpec: GE_ISOTOPES.ir192,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-10-06',
    measurementDate: '2026-11-23',
    decayDaysElapsed: 48,
    currentLiveActivityCi: 28.7,

    materialSpec: {
      id: 'carbon_steel',
      nameEn: 'Carbon Steel (P1)',
      nameAr: 'الصلب الكربوني',
      rFactorIr192: 1.0,
      rFactorSe75: 1.0,
      rFactorCo60: 1.0,
      rFactorXray: 1.0,
      densityGcm3: 7.85
    },
    nominalThicknessMm: 18.0,
    weldReinforcementMm: 2.5,
    pipeOuterDiameterMm: 114.3,
    techniqueSpec: {
      id: 'dwsi_contact',
      nameEn: 'DWSI Contact (Single Wall Viewing)',
      nameAr: 'DWSI تلامس',
      wallsPenetrated: 2,
      descriptionEn: 'Double Wall Single Image',
      descriptionAr: 'جدار مزدوج صورة أحادية',
      defaultReinforcementMm: 2.5
    },
    sfdCm: 70,

    filmLoadingMode: 'single',
    primaryFilmSpec: GE_STRUCTURIX_FILMS.d7,
    hasInterleafLeadScreen: false,
    hasLeadScreens: true,
    hasCollimator: true,
    targetOpticalDensity: 2.5,

    calculatedExposureSeconds: 135,
    formattedExposureDuration: '2m 15s',
    exposureInCurieMinutes: 64.6,
    effectiveSteelThicknessMm: 38.5,
    halfValueLayersCount: 3.1,
    attenuationFactor: 8.5,
    calculatedUgMm: 0.38,
    maxAllowedUgMm: 0.51,
    passesAsmeUg: true,
    essentialWireIdentity: '#9 (Wire 9)',
    essentialWireDiameterMm: 0.41,
    iqiSetDesignation: 'Set B (Wires 6-11)',
    controlledAreaPerimeter2mR_Meters: 15.8,
    publicBarricadePerimeter075mR_Meters: 25.9,

    isMultiFilm: false,
    film1PredictedDensity: 2.5,
    multiFilmTimeFactor: 1.0,

    activeUnitSystem: 'imperial',
    conversionEntries: [
      {
        id: 'conv-1',
        timestamp: '10:15:30 AM',
        fromUnit: 'metric',
        toUnit: 'imperial',
        thicknessMm: 18.0,
        thicknessInches: 0.709,
        sfdCm: 70,
        sfdInches: 27.6,
        sfdFeet: 2.3,
        sourceType: 'ir192',
        sourceLabel: 'Ir-192',
        calculatedTotalSeconds: 135,
        formattedDuration: '2m 15s'
      },
      {
        id: 'conv-2',
        timestamp: '10:16:05 AM',
        fromUnit: 'imperial',
        toUnit: 'metric',
        thicknessMm: 12.0,
        thicknessInches: 0.472,
        sfdCm: 60,
        sfdInches: 23.6,
        sfdFeet: 1.97,
        sourceType: 'se75',
        sourceLabel: 'Se-75',
        calculatedTotalSeconds: 92,
        formattedDuration: '1m 32s'
      }
    ]
  });

  const pdfBytes = doc.output('arraybuffer');
  assert.ok(pdfBytes.byteLength > 2000, `Expected PDF buffer length > 2000 bytes, got ${pdfBytes.byteLength}`);

  const pageStream = (doc.internal.pages[1] || []).join('\n');
  assert.ok(pageStream.includes('INSCO NDT & INSPECTION SERVICES CO.'));
  assert.ok(pageStream.includes('GE / WAYGATE UNIT CONVERSION LOG & RADIOGRAPHIC AUDIT REPORT'));
  assert.ok(pageStream.includes('RT-CONV-TEST-001'));
  assert.ok(pageStream.includes('Cairo Fabrication Yard'));
  assert.ok(pageStream.includes('WJ-PIPE-04'));
  assert.ok(pageStream.includes('IMPERIAL \\(in / ft\\)'));
  assert.ok(pageStream.includes('mm/cm -> in/ft'));
  assert.ok(pageStream.includes('18 mm / 0.709 in'));
  assert.ok(pageStream.includes('70 cm / 27.6 in \\(2.3 ft\\)'));
  assert.ok(pageStream.includes('2m 15s \\(135s\\)'));
  assert.ok(pageStream.includes('INSCO NDT Quality Management System'));
});

test('GeRadiographicExposureTimeApp exports the current unit conversion log as a structured PDF report from #ge-quick-units-bar and conversion log panel (EN & AR)', async () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const exportPdfBtn = ui.getByTestId('ge-quick-units-export-pdf-btn') as HTMLButtonElement;
  assert.ok(quickBar.contains(exportPdfBtn), 'Expected Export PDF button inside #ge-quick-units-bar');

  // Disabled before any conversions are logged
  assert.equal(exportPdfBtn.disabled, true);
  assert.ok(exportPdfBtn.textContent?.includes('Export PDF'));

  // Record 2 conversions with distinct thickness values
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '18' } });
  fireEvent.click(ui.getByTestId('ge-quick-units-switch')); // metric -> imperial
  fireEvent.click(ui.getByTestId('ge-quick-units-switch')); // imperial -> metric

  assert.equal(exportPdfBtn.disabled, false);

  const fs = await import('node:fs');
  const todayStr = new Date().toISOString().split('T')[0];
  const expectedFilename = `ge-conversion-log-${todayStr}.pdf`;

  const removeIfExists = () => {
    try {
      if (fs.existsSync(expectedFilename)) {
        fs.unlinkSync(expectedFilename);
      }
    } catch {
      // ignore cleanup error
    }
  };

  removeIfExists();

  try {
    // 1. Export from #ge-quick-units-bar
    fireEvent.click(exportPdfBtn);
    assert.ok(exportPdfBtn.textContent?.includes('PDF Exported'));
    assert.equal(fs.existsSync(expectedFilename), true, `Expected ${expectedFilename} to be generated`);
    const firstPdfBuf = fs.readFileSync(expectedFilename);
    assert.ok(firstPdfBuf.byteLength > 2000, `Expected PDF > 2000 bytes, got ${firstPdfBuf.byteLength}`);
    assert.ok(firstPdfBuf.subarray(0, 5).toString('utf8') === '%PDF-');

    // 2. Also verify Export PDF button inside conversion log panel header
    removeIfExists();
    fireEvent.click(ui.getByTestId('ge-conversion-log-toggle'));
    const panel = ui.getByTestId('ge-conversion-log-panel');
    const panelPdfBtn = ui.getByTestId('ge-conversion-log-export-pdf-btn') as HTMLButtonElement;
    assert.ok(panel.contains(panelPdfBtn), 'Expected Export PDF button inside conversion log panel');
    fireEvent.click(panelPdfBtn);
    assert.equal(fs.existsSync(expectedFilename), true, `Expected ${expectedFilename} from conversion log panel`);
    const secondPdfBuf = fs.readFileSync(expectedFilename);
    assert.ok(secondPdfBuf.byteLength > 2000);

    // 3. Arabic localization check
    removeIfExists();
    cleanup();
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const arPdfBtn = uiAr.getByTestId('ge-quick-units-export-pdf-btn') as HTMLButtonElement;
    assert.equal(arPdfBtn.disabled, false);
    assert.ok(arPdfBtn.textContent?.includes('تصدير PDF'));
    fireEvent.click(arPdfBtn);
    assert.ok(arPdfBtn.textContent?.includes('تم تصدير PDF'));
    assert.equal(fs.existsSync(expectedFilename), true, `Expected ${expectedFilename} in Arabic mode`);
  } finally {
    removeIfExists();
  }
});

test('GeRadiographicExposureTimeApp groups quick industry presets into categorized tabs, optgroup dropdown, and filters by name or source type', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Default tab is 'pipe', keeping pipe presets immediately visible while hiding clutter from other categories
  const pipeTab = ui.getByTestId('ge-preset-tab-pipe');
  const plateTab = ui.getByTestId('ge-preset-tab-plate');
  const vesselTab = ui.getByTestId('ge-preset-tab-vessel');
  const xrayTab = ui.getByTestId('ge-preset-tab-xray');

  assert.equal(pipeTab.getAttribute('aria-selected'), 'true');
  assert.ok(ui.getByTestId('preset-pipe-2in'));
  assert.ok(ui.getByTestId('preset-pipe-6in'));
  assert.equal(ui.queryByTestId('preset-plate-se75'), null);
  assert.equal(ui.queryByTestId('preset-vessel-co60'), null);
  assert.equal(ui.queryByTestId('preset-tube-xray'), null);

  // Switch tabs to Plate, Vessel, X-Ray
  fireEvent.click(plateTab);
  assert.equal(plateTab.getAttribute('aria-selected'), 'true');
  assert.ok(ui.getByTestId('preset-plate-se75'));
  assert.equal(ui.queryByTestId('preset-pipe-2in'), null);

  fireEvent.click(vesselTab);
  assert.ok(ui.getByTestId('preset-vessel-co60'));

  fireEvent.click(xrayTab);
  assert.ok(ui.getByTestId('preset-tube-xray'));

  // Categorized <select> optgroups jump directly and load preset
  const presetSelect = ui.getByTestId('ge-preset-category-select') as HTMLSelectElement;
  assert.equal(presetSelect.querySelectorAll('optgroup').length, 4);
  fireEvent.change(presetSelect, { target: { value: 'vessel_co60' } });
  assert.equal((ui.getByTestId('ge-select-source-type') as HTMLSelectElement).value, 'co60');
  assert.equal(ui.getByTestId('ge-preset-tab-vessel').getAttribute('aria-selected'), 'true');

  // CSS selector check requested for preset bar search input
  const bar = ui.container.querySelector(
    '#ge-exposure-calculator-app .flex-wrap.items-center.gap-2:has(.font-bold.text-slate-600)'
  );
  assert.ok(bar, 'Expected categorized preset bar to preserve selector match');
  const searchInput = ui.getByTestId('ge-preset-search-input') as HTMLInputElement;
  assert.ok(bar?.contains(searchInput));

  // Filter by source type across categories (Se-75)
  fireEvent.change(searchInput, { target: { value: 'Se-75' } });
  assert.ok(ui.getByTestId('preset-plate-se75'));
  assert.equal(ui.queryByTestId('preset-pipe-2in'), null);
  assert.equal(ui.queryByTestId('preset-vessel-co60'), null);

  // Filter by name (Vessel)
  fireEvent.change(searchInput, { target: { value: 'Vessel' } });
  assert.ok(ui.getByTestId('preset-vessel-co60'));
  assert.equal(ui.queryByTestId('preset-plate-se75'), null);

  // Empty search state + clear button
  fireEvent.change(searchInput, { target: { value: 'nonexistent-isotope-999' } });
  assert.ok(ui.getByTestId('ge-preset-search-empty'));
  fireEvent.click(ui.getByTestId('ge-preset-search-clear'));
  assert.equal(searchInput.value, '');
  assert.ok(ui.getByTestId('preset-vessel-co60'));

  // Arabic localization check
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-preset-tab-pipe').textContent?.includes('أنابيب'));
  assert.ok(uiAr.getByTestId('ge-preset-search-input'));
});

test('GeRadiographicExposureTimeApp slides the conversion log panel in from the side with Framer Motion on toggle open and close', async () => {
  localStorage.removeItem('ge_app_conversion_log');

  // LTR: slides in from the right side (x: 32 -> 0)
  const uiEn = render(<GeRadiographicExposureTimeApp language="en" />);
  const toggleEn = uiEn.getByTestId('ge-conversion-log-toggle');
  assert.equal(uiEn.queryByTestId('ge-conversion-log-panel'), null);

  fireEvent.click(toggleEn);
  const panelEn = uiEn.getByTestId('ge-conversion-log-panel');
  assert.equal(panelEn.style.opacity, '0');
  assert.match(panelEn.style.transform, /translateX\(32px\)/);

  await new Promise((resolve) => setTimeout(resolve, 350));
  assert.equal(Number(panelEn.style.opacity || '0'), 1);

  fireEvent.click(toggleEn);
  await waitFor(() => {
    assert.equal(uiEn.queryByTestId('ge-conversion-log-panel'), null);
  });

  // RTL: slides in from the left side (x: -32 -> 0)
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  const toggleAr = uiAr.getByTestId('ge-conversion-log-toggle');
  fireEvent.click(toggleAr);
  const panelAr = uiAr.getByTestId('ge-conversion-log-panel');
  assert.equal(panelAr.style.opacity, '0');
  assert.match(panelAr.style.transform, /translateX\(-32px\)/);

  await new Promise((resolve) => setTimeout(resolve, 350));
  assert.equal(Number(panelAr.style.opacity || '0'), 1);

  fireEvent.click(uiAr.getByTestId('ge-conversion-log-close-btn'));
  await waitFor(() => {
    assert.equal(uiAr.queryByTestId('ge-conversion-log-panel'), null);
  });
});

test('computeLongitudinalPenetrationModel calculates wavelength shift, acoustic impedance mismatch, and density attenuation across penetration', () => {
  const steelModel = computeLongitudinalPenetrationModel({
    materialId: 'carbon_steel',
    thicknessMm: 25,
    frequencyMhz: 4.0,
    couplantId: 'glycerin',
    flawMode: 'none'
  });

  // 1920 / 4000 = 0.48 mm in glycerin -> 5920 / 4000 = 1.48 mm in carbon steel
  assert.equal(steelModel.couplantWavelengthMm, 0.48);
  assert.equal(steelModel.specimenWavelengthMm, 1.48);
  assert.ok(steelModel.wavelengthExpansionRatio > 3.0);
  assert.ok(steelModel.transmissionEnergyPct > 15 && steelModel.transmissionEnergyPct < 25);
  assert.ok(steelModel.backWallEnergyDensityPct < steelModel.transmissionEnergyPct);

  // Air gap without couplant blocks nearly all ultrasonic longitudinal wave transmission
  const airGapModel = computeLongitudinalPenetrationModel({
    materialId: 'carbon_steel',
    thicknessMm: 25,
    frequencyMhz: 4.0,
    couplantId: 'air_gap',
    flawMode: 'none'
  });
  assert.ok(airGapModel.reflectionEnergyPct > 99.9);
  assert.ok(airGapModel.transmissionEnergyPct < 0.1);

  // Perspex (2730 m/s) -> Lead (2160 m/s) compacts wavelength upon penetration
  const leadModel = computeLongitudinalPenetrationModel({
    materialId: 'lead',
    thicknessMm: 25,
    frequencyMhz: 4.0,
    couplantId: 'perspex',
    flawMode: 'none'
  });
  assert.ok(leadModel.wavelengthExpansionRatio < 1);
  assert.ok(leadModel.spatialWavefrontDensityPerCm > steelModel.spatialWavefrontDensityPerCm);

  // Internal crack drops retained exit wave density sharply
  const crackedSteel = computeLongitudinalPenetrationModel({
    materialId: 'carbon_steel',
    thicknessMm: 25,
    frequencyMhz: 4.0,
    couplantId: 'glycerin',
    flawMode: 'planar_crack'
  });
  assert.ok(crackedSteel.backWallEnergyDensityPct < steelModel.backWallEnergyDensityPct * 0.1);
});

test('GeRadiographicExposureTimeApp exposes Longitudinal Waves option inside #ge-exposure-calculator-app with wave shape and penetration density controls (AR & EN)', () => {
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  const appRoot = uiAr.container.querySelector('#ge-exposure-calculator-app') as HTMLElement;
  assert.ok(appRoot, 'Expected #ge-exposure-calculator-app container');

  const longitudinalOptionBtn = uiAr.getByTestId('ge-longitudinal-wave-option-btn');
  assert.ok(appRoot.contains(longitudinalOptionBtn));
  assert.ok(longitudinalOptionBtn.textContent?.includes('الموجات الطولية'));
  assert.equal(longitudinalOptionBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(uiAr.queryByTestId('ge-longitudinal-wave-simulator'), null);

  // Activate Longitudinal Waves simulator
  fireEvent.click(longitudinalOptionBtn);
  assert.equal(longitudinalOptionBtn.getAttribute('aria-pressed'), 'true');

  const sim = uiAr.getByTestId('ge-longitudinal-wave-simulator');
  assert.ok(appRoot.contains(sim), 'Expected Longitudinal Waves simulator inside #ge-exposure-calculator-app');
  assert.ok(uiAr.getByTestId('ge-longitudinal-wave-svg'));
  assert.ok(uiAr.getByTestId('ge-longitudinal-compression-bands').querySelectorAll('rect').length > 20);
  assert.ok(uiAr.getByTestId('ge-longitudinal-particle-field').querySelectorAll('circle').length > 100);
  assert.ok(uiAr.getByTestId('ge-longitudinal-waveform-path').getAttribute('d')?.startsWith('M '));
  assert.ok(uiAr.getByTestId('ge-longitudinal-envelope-upper').getAttribute('d')?.startsWith('M '));

  // Initial Carbon Steel telemetry
  assert.ok(uiAr.getByTestId('ge-longitudinal-velocity-readout').textContent?.includes('5,920'));
  assert.ok(uiAr.getByTestId('ge-longitudinal-density-readout').textContent?.includes('7.85'));
  const initialExitDensity = uiAr.getByTestId('ge-longitudinal-exit-density-readout').textContent ?? '';

  // Changing frequency increases wavefront density & alters wavelength
  fireEvent.change(uiAr.getByTestId('ge-longitudinal-freq-slider'), { target: { value: '8' } });
  assert.equal(uiAr.getByTestId('ge-longitudinal-freq-value').textContent, '8.0 MHz');
  assert.ok(uiAr.getByTestId('ge-longitudinal-wavelength-readout').textContent?.includes('0.74 mm'));

  // Changing material inside simulator syncs with calculator material select
  fireEvent.change(uiAr.getByTestId('ge-longitudinal-material-select'), { target: { value: 'aluminum' } });
  assert.equal((uiAr.getByTestId('ge-select-material') as HTMLSelectElement).value, 'aluminum');
  assert.ok(uiAr.getByTestId('ge-longitudinal-velocity-readout').textContent?.includes('6,320'));
  assert.ok(uiAr.getByTestId('ge-longitudinal-density-readout').textContent?.includes('2.70'));

  // Enabling internal planar crack adds flaw marker and lowers exit density
  fireEvent.click(uiAr.getByTestId('ge-longitudinal-flaw-planar_crack'));
  assert.ok(uiAr.getByTestId('ge-longitudinal-flaw-marker'));
  const crackedExitDensity = uiAr.getByTestId('ge-longitudinal-exit-density-readout').textContent ?? '';
  assert.notEqual(crackedExitDensity, initialExitDensity);

  // Switching couplant to dry air_gap shows impedance block status
  fireEvent.change(uiAr.getByTestId('ge-longitudinal-couplant-select'), { target: { value: 'air_gap' } });
  assert.ok(uiAr.getByTestId('ge-longitudinal-coupling-status').textContent?.includes('انعكاس شبه كلي'));

  // Playback controls: pause & step phase without throwing
  fireEvent.click(uiAr.getByTestId('ge-longitudinal-play-pause-btn'));
  fireEvent.click(uiAr.getByTestId('ge-longitudinal-step-btn'));
  assert.ok(uiAr.getByTestId('ge-longitudinal-waveform-path').getAttribute('d'));
});

test('GeRadiographicExposureTimeApp exports combined conversion log as valid JSON from #ge-quick-units-bar and conversion log panel (EN & AR)', async () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const exportJsonBtn = ui.getByTestId('ge-quick-units-export-json-btn') as HTMLButtonElement;
  assert.ok(quickBar.contains(exportJsonBtn), 'Expected Export JSON button inside #ge-quick-units-bar');
  assert.equal(exportJsonBtn.disabled, true);

  // Record 2 conversions with distinct thickness values
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '22' } });
  fireEvent.click(ui.getByTestId('ge-quick-units-switch')); // metric -> imperial
  fireEvent.click(ui.getByTestId('ge-quick-units-switch')); // imperial -> metric

  assert.equal(exportJsonBtn.disabled, false);

  let capturedBlob: Blob | null = null;
  let downloadedFilename: string | null = null;
  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origCreateElement = document.createElement.bind(document);

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlob = obj;
    return 'blob:mock-json-url';
  }) as any;

  (document as any).createElement = (tagName: string, options?: any) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = (name: string, value: string) => {
        if (name === 'download') {
          downloadedFilename = value;
        }
        return origSetAttr(name, value);
      };
      el.click = () => {};
    }
    return el;
  };

  try {
    // 1. Export from #ge-quick-units-bar
    fireEvent.click(exportJsonBtn);
    assert.ok(exportJsonBtn.textContent?.includes('JSON Exported'));
    assert.ok(downloadedFilename?.startsWith('ge-conversion-log-') && downloadedFilename?.endsWith('.json'));
    assert.ok(capturedBlob, 'Expected a Blob to be created for JSON download');

    const jsonText = await (capturedBlob as Blob).text();
    const parsed = JSON.parse(jsonText);
    assert.equal(parsed.schemaVersion, '1.0');
    assert.equal(parsed.exportFormat, 'insco-ge-conversion-log-json');
    assert.equal(parsed.standard, 'ASME Section V Article 2');
    assert.equal(parsed.entryCount, 2);
    assert.equal(parsed.entries.length, 2);
    assert.equal(parsed.radiographicContext.source.sourceType, 'ir192');
    assert.equal(parsed.radiographicContext.material.nominalThicknessMm, 22);
    assert.equal(parsed.radiographicContext.technique.techniqueId, 'dwsi_contact');
    assert.equal(parsed.radiographicContext.filmLoading.mode, 'single');
    assert.equal(parsed.radiographicContext.filmLoading.primaryFilmId, 'd7');
    assert.equal(typeof parsed.radiographicContext.exposureAndCompliance.passesAsmeUg, 'boolean');
    assert.equal(parsed.entries[0].thicknessMm, 22);

    // 2. Export from Conversion Log panel header
    capturedBlob = null;
    downloadedFilename = null;
    fireEvent.click(ui.getByTestId('ge-conversion-log-toggle'));
    const panel = ui.getByTestId('ge-conversion-log-panel');
    const panelJsonBtn = ui.getByTestId('ge-conversion-log-export-json-btn') as HTMLButtonElement;
    assert.ok(panel.contains(panelJsonBtn));
    fireEvent.click(panelJsonBtn);
    assert.ok(panelJsonBtn.textContent?.includes('JSON Exported'));
    assert.ok(capturedBlob, 'Expected JSON download from conversion log panel');

    // 3. Arabic localization check
    cleanup();
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const arJsonBtn = uiAr.getByTestId('ge-quick-units-export-json-btn') as HTMLButtonElement;
    assert.equal(arJsonBtn.disabled, false);
    assert.ok(arJsonBtn.textContent?.includes('تصدير JSON'));
    fireEvent.click(arJsonBtn);
    assert.ok(arJsonBtn.textContent?.includes('تم تصدير JSON'));
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    (document as any).createElement = origCreateElement;
  }

  // Direct unit check on buildConversionLogJson helper
  const rawJson = buildConversionLogJson({
    entries: [
      {
        id: 'conv-1',
        timestamp: '11:50:00 AM',
        fromUnit: 'metric',
        toUnit: 'imperial',
        thicknessMm: 16,
        thicknessInches: 0.63,
        sfdCm: 70,
        sfdInches: 27.6,
        sfdFeet: 2.3,
        sourceType: 'ir192',
        sourceLabel: '¹⁹²Ir',
        calculatedTotalSeconds: 185,
        formattedDuration: '3m 05s',
      },
    ],
    activeUnitSystem: 'imperial',
    source: {
      sourceType: 'ir192',
      name: 'Iridium-192 (Ir-192)',
      category: 'gamma',
      chemicalSymbol: '¹⁹²Ir',
      focalSpotMm: 3.0,
      initialActivityCi: 45,
      initialCalibrationDate: '2026-10-06',
      measurementDate: '2026-11-05',
      decayDaysElapsed: 30,
      currentLiveActivityCi: 33.94,
    },
    material: {
      materialId: 'carbon_steel',
      name: 'Carbon Steel / Low-Alloy (P1 / P3)',
      densityGcm3: 7.85,
      nominalThicknessMm: 16,
      weldReinforcementMm: 2.5,
      effectiveSteelThicknessMm: 34.5,
      halfValueLayersCount: 2.72,
    },
    technique: {
      techniqueId: 'dwsi_contact',
      name: 'DWSI Contact',
      wallsPenetrated: 2,
      sfdCm: 70,
      pipeOuterDiameterMm: 114.3,
      hasLeadScreens: true,
      hasCollimator: false,
    },
    filmLoading: {
      mode: 'wide_latitude_dual_speed',
      primaryFilmId: 'd4',
      primaryFilmCode: 'Structurix D4',
      secondaryFilmId: 'd7',
      secondaryFilmCode: 'Structurix D7',
      hasInterleafLeadScreen: true,
      wideLatitudeGoverning: 'primary_film',
      targetOpticalDensity: 2.5,
      isMultiFilm: true,
      film1PredictedDensity: 2.5,
      film2PredictedDensity: 3.4,
      compositeSuperimposedDensity: 3.7,
      multiFilmTimeFactor: 0.85,
      speedRatioDescription: '2.31x D7 vs D4',
    },
    exposureAndCompliance: {
      calculatedExposureSeconds: 185,
      formattedExposureDuration: '3m 05s',
      exposureInCurieMinutes: 138.75,
      calculatedUgMm: 0.28,
      maxAllowedUgMm: 0.51,
      passesAsmeUg: true,
      essentialWireIdentity: '1B Wire 8',
      essentialWireDiameterMm: 0.32,
      iqiSetDesignation: 'ASTM E747 Set B',
      controlledAreaPerimeter2mR_Meters: 28.5,
      publicBarricadePerimeter075mR_Meters: 46.5,
    },
    exportedAt: '2026-11-26T11:50:00.000Z',
  });
  const parsedHelper = JSON.parse(rawJson);
  assert.equal(parsedHelper.exportedAt, '2026-11-26T11:50:00.000Z');
  assert.equal(parsedHelper.radiographicContext.source.currentLiveActivityCi, 33.94);
  assert.equal(parsedHelper.radiographicContext.material.halfValueLayersCount, 2.72);
  assert.equal(parsedHelper.radiographicContext.technique.hasLeadScreens, true);
  assert.equal(parsedHelper.radiographicContext.filmLoading.secondaryFilmId, 'd7');
  assert.equal(parsedHelper.radiographicContext.exposureAndCompliance.passesAsmeUg, true);
  assert.equal(parsedHelper.entries[0].id, 'conv-1');
});

test('GeRadiographicExposureTimeApp exports standalone conversion log entries JSON with timestamped filename separate from combined export (EN & AR)', async () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_conversion_log');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.container.querySelector('#ge-quick-units-bar') as HTMLElement;
  const standaloneBtn = ui.getByTestId('ge-quick-units-export-entries-json-btn') as HTMLButtonElement;
  assert.ok(quickBar.contains(standaloneBtn));
  assert.equal(standaloneBtn.disabled, true);

  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '19' } });
  fireEvent.click(ui.getByTestId('ge-quick-units-switch'));

  assert.equal(standaloneBtn.disabled, false);

  let capturedBlob: Blob | null = null;
  let downloadedFilename: string | null = null;
  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origCreateElement = document.createElement.bind(document);

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlob = obj;
    return 'blob:mock-standalone-json-url';
  }) as any;

  (document as any).createElement = (tagName: string, options?: any) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = (name: string, value: string) => {
        if (name === 'download') {
          downloadedFilename = value;
        }
        return origSetAttr(name, value);
      };
      el.click = () => {};
    }
    return el;
  };

  try {
    // 1. Standalone export from #ge-quick-units-bar
    fireEvent.click(standaloneBtn);
    assert.ok(standaloneBtn.textContent?.includes('Entries JSON Exported'));
    assert.match(
      downloadedFilename ?? '',
      /^ge-conversion-log-entries-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z\.json$/
    );
    assert.ok(capturedBlob);

    const parsed = JSON.parse(await (capturedBlob as Blob).text());
    assert.equal(parsed.schemaVersion, '1.0');
    assert.equal(parsed.exportFormat, 'insco-ge-conversion-log-entries-json');
    assert.equal(parsed.radiographicContext, undefined);
    assert.equal(parsed.entryCount, 1);
    assert.equal(parsed.entries.length, 1);
    assert.equal(parsed.entries[0].thicknessMm, 19);

    // 2. Standalone export from Conversion Log panel header
    capturedBlob = null;
    downloadedFilename = null;
    fireEvent.click(ui.getByTestId('ge-conversion-log-toggle'));
    const panel = ui.getByTestId('ge-conversion-log-panel');
    const panelStandaloneBtn = ui.getByTestId('ge-conversion-log-export-entries-json-btn') as HTMLButtonElement;
    assert.ok(panel.contains(panelStandaloneBtn));
    fireEvent.click(panelStandaloneBtn);
    assert.ok(panelStandaloneBtn.textContent?.includes('Entries Saved'));
    assert.match(
      downloadedFilename ?? '',
      /^ge-conversion-log-entries-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z\.json$/
    );

    // 3. Arabic localization check
    cleanup();
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const arBtn = uiAr.getByTestId('ge-quick-units-export-entries-json-btn') as HTMLButtonElement;
    assert.ok(arBtn.textContent?.includes('سجل JSON'));
    fireEvent.click(arBtn);
    assert.ok(arBtn.textContent?.includes('تم سجل JSON'));
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    (document as any).createElement = origCreateElement;
  }

  // Direct unit check on buildStandaloneConversionLogJson
  const standaloneRaw = buildStandaloneConversionLogJson(
    [
      {
        id: 'standalone-1',
        timestamp: '12:03:00 PM',
        fromUnit: 'metric',
        toUnit: 'imperial',
        thicknessMm: 19,
        thicknessInches: 0.748,
        sfdCm: 70,
        sfdInches: 27.6,
        sfdFeet: 2.3,
        sourceType: 'ir192',
        sourceLabel: '¹⁹²Ir',
        calculatedTotalSeconds: 210,
        formattedDuration: '3m 30s',
      },
    ],
    '2026-11-26T12:03:00.000Z'
  );
  const parsedStandalone = JSON.parse(standaloneRaw);
  assert.equal(parsedStandalone.exportFormat, 'insco-ge-conversion-log-entries-json');
  assert.equal(parsedStandalone.exportedAt, '2026-11-26T12:03:00.000Z');
  assert.equal('radiographicContext' in parsedStandalone, false);
  assert.equal(parsedStandalone.entries[0].id, 'standalone-1');
});

test('GeRadiographicExposureTimeApp renders persistent bottom unit conversion formula legend synced with Metric and Imperial toggles (EN & AR)', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const appRoot = ui.container.querySelector('#ge-exposure-calculator-app') as HTMLElement;
  const legend = ui.getByTestId('ge-unit-conversion-legend');
  assert.ok(appRoot.contains(legend));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-mode').textContent?.includes('Metric → Imperial'));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-thickness').textContent?.includes('1 in = 25.4 mm'));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-thickness').textContent?.includes('÷ 25.4'));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-sfd').textContent?.includes('1 ft = 30.48 cm'));

  // Toggle to Imperial and verify legend updates formula direction
  fireEvent.click(ui.getByTestId('ge-quick-units-switch'));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-mode').textContent?.includes('Imperial → Metric'));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-thickness').textContent?.includes('× 25.4'));
  assert.ok(ui.getByTestId('ge-unit-conversion-legend-sfd').textContent?.includes('× 2.54'));

  // Arabic localization check
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-unit-conversion-legend').textContent?.includes('معادلات التحويل النشطة'));
});

test('computeThicknessExposureTrendSeries computes monotonic thickness vs exposure curves sensitive to source and technique', () => {
  const baseInput = {
    sourceType: 'ir192' as const,
    materialId: 'carbon_steel' as const,
    filmId: 'd7' as const,
    technique: 'swsi_plate' as const,
    materialThicknessMm: 18,
    weldReinforcementMm: 2.5,
    sfdCm: 70,
    initialActivityCi: 45,
    initialCalibrationDate: '2026-10-06',
    measurementDate: '2026-10-06',
    tubeKv: 220,
    tubeMa: 4.0,
    targetOpticalDensity: 2.5,
    hasLeadScreens: true,
    hasCollimator: false
  };

  const swsiSeries = computeThicknessExposureTrendSeries(baseInput, { minMm: 8, maxMm: 40, steps: 9 });
  assert.equal(swsiSeries.points.length, 9);
  assert.equal(swsiSeries.wallsPenetrated, 1);
  for (let i = 1; i < swsiSeries.points.length; i++) {
    assert.ok(
      swsiSeries.points[i].exposureSeconds > swsiSeries.points[i - 1].exposureSeconds,
      'Exposure time must strictly increase with wall thickness'
    );
  }

  // Switching technique from SWSI (1 wall) to DWSI (2 walls) must double effective thickness & raise exposure time
  const dwsiSeries = computeThicknessExposureTrendSeries(
    { ...baseInput, technique: 'dwsi_contact' },
    { minMm: 8, maxMm: 40, steps: 9 }
  );
  assert.equal(dwsiSeries.wallsPenetrated, 2);
  assert.ok(dwsiSeries.activePoint.exposureSeconds > swsiSeries.activePoint.exposureSeconds);
  assert.ok(dwsiSeries.points[4].exposureSeconds > swsiSeries.points[4].exposureSeconds);

  // Switching source from Ir-192 to Co-60 (higher HVL) changes trend domain and lowers exposure at 40mm
  const co60Series = computeThicknessExposureTrendSeries({ ...baseInput, sourceType: 'co60' });
  const irAutoSeries = computeThicknessExposureTrendSeries(baseInput);
  assert.ok(co60Series.maxThicknessMm > irAutoSeries.maxThicknessMm);
});

test('GeRadiographicExposureTimeApp renders real-time D3 thickness vs exposure line chart directly below #ge-quick-units-bar (EN & AR)', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_unit_override');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const quickBar = ui.getByTestId('ge-quick-units-bar');
  const d3Chart = ui.getByTestId('ge-quick-units-d3-trend-chart');
  const d3Svg = ui.getByTestId('ge-quick-units-d3-trend-svg');
  const d3Line = ui.getByTestId('ge-quick-units-d3-trend-line');
  const d3Area = ui.getByTestId('ge-quick-units-d3-trend-area');

  // Verify D3 chart sits directly after #ge-quick-units-bar in DOM order
  const relation = quickBar.compareDocumentPosition(d3Chart);
  assert.ok((relation & Node.DOCUMENT_POSITION_FOLLOWING) !== 0, 'D3 chart must follow #ge-quick-units-bar');
  assert.ok(d3Svg.contains(d3Line));
  assert.ok(d3Svg.contains(d3Area));

  const initialPath = d3Line.getAttribute('d') ?? '';
  assert.ok(initialPath.startsWith('M') && initialPath.includes('C'), `Expected valid D3 monotone path, got: ${initialPath}`);
  assert.ok(ui.getByTestId('ge-quick-units-d3-context-source').textContent?.includes('IR192'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-xaxis-label').textContent?.includes('mm'));

  // 1. Change radiation source to Co-60 -> verify D3 chart updates in real time
  const sourceSelect = ui.getByTestId('ge-select-source-type') as HTMLSelectElement;
  fireEvent.change(sourceSelect, { target: { value: 'co60' } });
  assert.ok(ui.getByTestId('ge-quick-units-d3-context-source').textContent?.includes('CO60'));
  const co60Path = ui.getByTestId('ge-quick-units-d3-trend-line').getAttribute('d') ?? '';
  assert.notEqual(co60Path, initialPath);

  // 2. Change shooting technique to SWSI Plate (1 Wall) -> verify curve & badge update in real time
  const techSelect = ui.getByTestId('ge-select-technique') as HTMLSelectElement;
  fireEvent.change(techSelect, { target: { value: 'swsi_plate' } });
  assert.ok(ui.getByTestId('ge-quick-units-d3-context-technique').textContent?.includes('SWSI_PLATE'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-context-technique').textContent?.includes('1 Wall'));
  const swsiPath = ui.getByTestId('ge-quick-units-d3-trend-line').getAttribute('d') ?? '';
  assert.notEqual(swsiPath, co60Path);

  // 3. Toggle Log scale -> verify D3 curve switches scale cleanly and dataset points play staggered bouncy spring entrance
  const initialPt0Spring = ui.getByTestId('ge-quick-units-d3-point-0').parentElement as SVGElement;
  assert.equal(initialPt0Spring.getAttribute('data-scale-entrance'), 'false');
  assert.equal(initialPt0Spring.classList.contains('ge-d3-trend-point-spring-enter'), false);

  const scaleBtn = ui.getByTestId('ge-quick-units-d3-scale-toggle');
  fireEvent.click(scaleBtn);
  assert.ok(scaleBtn.textContent?.includes('Scale: Log'));
  const logPath = ui.getByTestId('ge-quick-units-d3-trend-line').getAttribute('d') ?? '';
  assert.notEqual(logPath, swsiPath);

  const logPt0Spring = ui.getByTestId('ge-quick-units-d3-point-0').parentElement as SVGElement;
  const logPt5Spring = ui.getByTestId('ge-quick-units-d3-point-5').parentElement as SVGElement;
  const logActiveSpring = ui.getByTestId('ge-quick-units-d3-active-point').parentElement as SVGElement;
  assert.equal(logPt0Spring.getAttribute('data-scale-entrance'), 'true');
  assert.equal(logPt0Spring.getAttribute('data-scale-epoch'), '1');
  assert.equal(logPt0Spring.getAttribute('data-scale-mode'), 'log');
  assert.ok(logPt0Spring.classList.contains('ge-d3-trend-point-spring-enter'));
  assert.equal(logPt0Spring.style.animationDelay, '0ms');
  assert.ok(logPt5Spring.classList.contains('ge-d3-trend-point-spring-enter'));
  assert.equal(logPt5Spring.style.animationDelay, '120ms');
  assert.ok(logActiveSpring.classList.contains('ge-d3-trend-point-spring-enter'));

  fireEvent.click(scaleBtn);
  assert.ok(scaleBtn.textContent?.includes('Scale: Linear'));
  const linearPt5Spring = ui.getByTestId('ge-quick-units-d3-point-5').parentElement as SVGElement;
  assert.equal(linearPt5Spring.getAttribute('data-scale-epoch'), '2');
  assert.equal(linearPt5Spring.getAttribute('data-scale-mode'), 'linear');
  assert.notEqual(linearPt5Spring, logPt5Spring);
  assert.ok(linearPt5Spring.classList.contains('ge-d3-trend-point-spring-enter'));

  // 4. Hover, focus & click a sample point on the D3 curve -> verify scale-up state, pulse ring, tooltip, and thickness update
  assert.equal(d3Chart.id, 'ge-quick-units-d3-trend-chart');
  const samplePt = ui.getByTestId('ge-quick-units-d3-point-10');
  const earlyPt = ui.getByTestId('ge-quick-units-d3-point-2');
  assert.ok(samplePt.classList.contains('ge-d3-trend-point'));
  assert.equal(samplePt.getAttribute('data-hovered'), 'false');

  fireEvent.mouseEnter(earlyPt);
  const earlyTooltip = ui.getByTestId('ge-quick-units-d3-tooltip');
  const earlyCard = earlyTooltip.querySelector('.ge-d3-trend-tooltip-card') as HTMLElement;
  assert.ok(earlyTooltip.classList.contains('ge-d3-trend-tooltip'));
  assert.ok(earlyCard);
  assert.equal(earlyTooltip.getAttribute('data-flip-x'), 'right');
  assert.ok(earlyCard.style.transformOrigin.startsWith('left'));
  assert.ok(earlyTooltip.style.transform.includes('14px'));
  assert.equal(earlyTooltip.style.transform.includes('calc(-100% - 14px)'), false);
  fireEvent.mouseLeave(earlyPt);
  assert.equal(ui.queryByTestId('ge-quick-units-d3-tooltip'), null);

  fireEvent.mouseEnter(samplePt);
  assert.equal(samplePt.getAttribute('data-hovered'), 'true');
  assert.ok(samplePt.style.transformOrigin.includes('px'));
  assert.equal(ui.getByTestId('ge-quick-units-d3-point-9').getAttribute('data-neighbor'), 'true');
  assert.equal(ui.getByTestId('ge-quick-units-d3-point-11').getAttribute('data-neighbor'), 'true');
  assert.ok(samplePt.parentElement?.querySelector('.ge-d3-trend-point-pulse'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-hover-crosshair'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-hover-readout').textContent?.includes('Probed Point:'));
  const sampleTooltip = ui.getByTestId('ge-quick-units-d3-tooltip');
  const sampleCard = sampleTooltip.querySelector('.ge-d3-trend-tooltip-card') as HTMLElement;
  assert.equal(sampleTooltip.getAttribute('data-flip-x'), 'left');
  assert.ok(sampleCard.style.transformOrigin.startsWith('right'));
  assert.ok(sampleTooltip.style.transform.includes('calc(-100% - 14px)'));
  assert.ok((sampleTooltip.textContent || '').includes('Eff. Steel:'));
  fireEvent.mouseLeave(samplePt);
  assert.equal(samplePt.getAttribute('data-hovered'), 'false');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-hover-crosshair'), null);
  assert.equal(ui.queryByTestId('ge-quick-units-d3-tooltip'), null);

  // Keyboard focus & blur should trigger the same scale-up state, tooltip, and crosshair feedback
  fireEvent.focus(samplePt);
  assert.equal(samplePt.getAttribute('data-hovered'), 'true');
  assert.ok(samplePt.parentElement?.querySelector('.ge-d3-trend-point-focus-ring'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-hover-crosshair'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-tooltip'));
  fireEvent.blur(samplePt);
  assert.equal(samplePt.getAttribute('data-hovered'), 'false');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-hover-crosshair'), null);
  assert.equal(ui.queryByTestId('ge-quick-units-d3-tooltip'), null);

  // Scrubbing across the SVG curve snaps to nearest point and mouseLeave resets cleanly
  fireEvent.mouseMove(d3Svg, { clientX: 300, clientY: 100 });
  assert.ok(ui.getByTestId('ge-quick-units-d3-tooltip'));
  fireEvent.mouseLeave(d3Svg);
  assert.equal(ui.queryByTestId('ge-quick-units-d3-tooltip'), null);

  const activePt = ui.getByTestId('ge-quick-units-d3-active-point');
  assert.equal(activePt.getAttribute('tabindex'), '0');
  assert.ok(activePt.classList.contains('ge-d3-trend-active-point'));
  fireEvent.focus(activePt);
  assert.equal(activePt.getAttribute('data-hovered'), 'true');
  fireEvent.blur(activePt);
  assert.equal(activePt.getAttribute('data-hovered'), 'false');

  const prevThicknessVal = (ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value;
  fireEvent.click(samplePt);
  const nextThicknessVal = (ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value;
  assert.notEqual(nextThicknessVal, prevThicknessVal);

  // 5. Toggle Quick Units to Imperial -> verify chart X-axis switches to inches (in)
  fireEvent.click(ui.getByTestId('ge-quick-units-switch'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-xaxis-label').textContent?.includes('in'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-active-badge').textContent?.includes('in'));

  // 6. Arabic localization check
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-quick-units-d3-trend-chart').textContent?.includes('منحنى السُمك مقابل زمن التعريض الفوري'));
  assert.ok(uiAr.getByTestId('ge-quick-units-d3-xaxis-label').textContent?.includes('السُمك'));
});

test('computeUnitConversionDistribution analyzes Metric vs Imperial distribution and workflow patterns across up to 20 entries', () => {
  const emptySummary = computeUnitConversionDistribution([]);
  assert.equal(emptySummary.totalEntries, 0);
  assert.equal(emptySummary.dominantPattern, 'empty');

  const makeEntry = (idx: number, toUnit: 'metric' | 'imperial') => ({
    id: `dist-${idx}`,
    timestamp: `12:${String(idx).padStart(2, '0')}:00 PM`,
    fromUnit: (toUnit === 'metric' ? 'imperial' : 'metric') as 'metric' | 'imperial',
    toUnit,
    thicknessMm: 12 + idx,
    thicknessInches: Number(((12 + idx) / 25.4).toFixed(3)),
    sfdCm: 70,
    sfdInches: 27.6,
    sfdFeet: 2.3,
    sourceType: 'ir192' as const,
    sourceLabel: '¹⁹²Ir',
    calculatedTotalSeconds: 180,
    formattedDuration: '3m 00s',
  });

  // Pass 24 entries (most recent 20: 14 metric, 6 imperial -> 70% metric_leaning; oldest 4 imperial should roll off)
  const newest20MetricLeaning = [
    ...Array.from({ length: 14 }, (_, i) => makeEntry(i, 'metric')),
    ...Array.from({ length: 6 }, (_, i) => makeEntry(14 + i, 'imperial')),
    ...Array.from({ length: 4 }, (_, i) => makeEntry(20 + i, 'imperial')),
  ];
  const metricLeaning = computeUnitConversionDistribution(newest20MetricLeaning, 20);
  assert.equal(metricLeaning.totalEntries, 20);
  assert.equal(metricLeaning.metricCount, 14);
  assert.equal(metricLeaning.imperialCount, 6);
  assert.equal(metricLeaning.metricPct, 70);
  assert.equal(metricLeaning.imperialPct, 30);
  assert.equal(metricLeaning.dominantPattern, 'metric_leaning');
  assert.equal(metricLeaning.longestMetricStreak, 14);
  assert.equal(metricLeaning.longestImperialStreak, 6);
  assert.equal(metricLeaning.slots.length, 20);

  // Balanced alternating workflow (10 metric, 10 imperial alternating) -> 100% alternation rate
  const balancedEntries = Array.from({ length: 20 }, (_, i) =>
    makeEntry(i, i % 2 === 0 ? 'metric' : 'imperial')
  );
  const balanced = computeUnitConversionDistribution(balancedEntries, 20);
  assert.equal(balanced.dominantPattern, 'balanced');
  assert.equal(balanced.alternationRatePct, 100);
  assert.equal(balanced.metricPct, 50);
  assert.equal(balanced.imperialPct, 50);

  // Imperial-leaning workflow (16 imperial, 4 metric -> 80% imperial_leaning)
  const imperialEntries = [
    ...Array.from({ length: 16 }, (_, i) => makeEntry(i, 'imperial')),
    ...Array.from({ length: 4 }, (_, i) => makeEntry(16 + i, 'metric')),
  ];
  const imperialLeaning = computeUnitConversionDistribution(imperialEntries, 20);
  assert.equal(imperialLeaning.dominantPattern, 'imperial_leaning');
  assert.equal(imperialLeaning.imperialPct, 80);
});

test('GeRadiographicExposureTimeApp renders secondary D3 distribution chart visualizing last 20 unit conversions while preserving last-5 quick logs (EN & AR)', () => {
  localStorage.removeItem('ge_app_conversion_log');
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_unit_override');

  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const primaryD3Chart = ui.getByTestId('ge-quick-units-d3-trend-chart');
  const distChart = ui.getByTestId('ge-conversion-dist-d3-chart');
  const distSvg = ui.getByTestId('ge-conversion-dist-d3-svg');

  // Verify secondary D3 chart sits below primary D3 chart
  const rel = primaryD3Chart.compareDocumentPosition(distChart);
  assert.ok((rel & Node.DOCUMENT_POSITION_FOLLOWING) !== 0, 'Secondary D3 chart must follow primary D3 chart');
  assert.ok(distSvg);
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-count').textContent?.includes('0 / 20'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-pattern').textContent?.includes('Awaiting Unit Switches'));

  // Toggle Metric <-> Imperial 22 times to verify 20-entry cap on distribution chart and 5-entry cap on quick log
  const switchBtn = ui.getByTestId('ge-quick-units-switch');
  for (let i = 0; i < 22; i++) {
    fireEvent.click(switchBtn);
  }

  // Quick logs remain capped at 5
  assert.equal(ui.getByTestId('ge-conversion-log-count').textContent, '5');
  assert.equal(ui.getByTestId('ge-quick-units-history-count').textContent, '5');

  // Secondary D3 chart tracks last 20 logged entries (10 Metric, 10 Imperial = 50%/50% Balanced)
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-count').textContent?.includes('20 / 20'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-metric-stat').textContent?.includes('Metric: 10 (50%)'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-imperial-stat').textContent?.includes('Imperial: 10 (50%)'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-pattern').textContent?.includes('Balanced Dual-Unit Workflow'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-donut-center').textContent?.includes('20/20'));

  // D3 donut arcs, 20 bars, and cumulative trend line are rendered
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-arc-metric').getAttribute('d'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-arc-imperial').getAttribute('d'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-bar-0'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-bar-19'));
  assert.equal(ui.queryByTestId('ge-conversion-dist-d3-bar-20'), null);
  const trendPath = ui.getByTestId('ge-conversion-dist-d3-trend-line').getAttribute('d') ?? '';
  assert.ok(trendPath.startsWith('M') && trendPath.includes('C'));

  // Hovering a bar displays per-entry inspection details in footer probe
  fireEvent.mouseEnter(ui.getByTestId('ge-conversion-dist-d3-bar-0'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-probe').textContent?.includes('Entry #1:'));

  // Clear history resets both quick log (5) and distribution chart (20) back to 0
  fireEvent.click(ui.getByTestId('ge-quick-units-history-toggle'));
  fireEvent.click(ui.getByTestId('ge-quick-units-history-clear'));
  assert.ok(ui.getByTestId('ge-conversion-dist-d3-count').textContent?.includes('0 / 20'));

  // Arabic localization check
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-conversion-dist-d3-chart').textContent?.includes('توزيع تحويلات الوحدات وأنماط سير العمل'));
  assert.ok(uiAr.getByTestId('ge-conversion-dist-d3-pattern').textContent?.includes('في انتظار تسجيل التحويلات'));
});

test('GeRadiographicExposureTimeApp exposes preset complexity metadata and filters presets cleanly via complexity toggle (EN & AR)', () => {
  // 1. Metadata contract: every GE_INDUSTRY_PRESETS entry declares 'basic' or 'advanced' complexity
  assert.ok(GE_INDUSTRY_PRESETS.length >= 5);
  assert.deepEqual(
    GE_PRESET_COMPLEXITIES.map((c) => c.id),
    ['all', 'basic', 'advanced']
  );
  for (const preset of GE_INDUSTRY_PRESETS) {
    assert.ok(
      preset.complexity === 'basic' || preset.complexity === 'advanced',
      `Expected valid complexity on preset ${preset.id}`
    );
  }

  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Default state shows all complexities in active category ('pipe': 1 basic + 1 advanced = 2)
  const allBtn = ui.getByTestId('ge-preset-complexity-all');
  const basicBtn = ui.getByTestId('ge-preset-complexity-basic');
  const advancedBtn = ui.getByTestId('ge-preset-complexity-advanced');

  assert.equal(allBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(basicBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(advancedBtn.getAttribute('aria-pressed'), 'false');
  assert.ok(ui.getByTestId('preset-pipe-2in'));
  assert.ok(ui.getByTestId('preset-pipe-6in'));
  assert.equal(ui.getByTestId('preset-pipe-2in-complexity').textContent, 'Basic');
  assert.equal(ui.getByTestId('preset-pipe-6in-complexity').textContent, 'Advanced');

  // Visual complexity legend explains Basic & Advanced tiers in EN and syncs active state
  const complexityLegend = ui.getByTestId('ge-preset-complexity-legend');
  const legendBasic = ui.getByTestId('ge-preset-complexity-legend-basic');
  const legendAdvanced = ui.getByTestId('ge-preset-complexity-legend-advanced');
  assert.ok(complexityLegend.textContent?.includes('Complexity Legend'));
  assert.ok(legendBasic.textContent?.includes('Basic'));
  assert.ok(legendBasic.textContent?.includes('routine setups'));
  assert.ok(legendAdvanced.textContent?.includes('Advanced'));
  assert.ok(legendAdvanced.textContent?.includes('Co-60'));
  assert.equal(legendBasic.getAttribute('data-active'), 'false');
  assert.equal(legendAdvanced.getAttribute('data-active'), 'false');

  // Toggle to Basic: shows only 2" Pipe (basic) and hides 6" Pipe (advanced); vessel tab count becomes 0
  fireEvent.click(basicBtn);
  assert.equal(basicBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(allBtn.getAttribute('aria-pressed'), 'false');
  assert.equal(legendBasic.getAttribute('data-active'), 'true');
  assert.equal(legendAdvanced.getAttribute('data-active'), 'false');
  assert.ok(ui.getByTestId('preset-pipe-2in'));
  assert.equal(ui.queryByTestId('preset-pipe-6in'), null);
  assert.ok(ui.getByTestId('ge-preset-tab-vessel').textContent?.includes('0'));

  // Switching to Vessel while filtered to Basic shows complexity empty state with Clear/Reset button
  fireEvent.click(ui.getByTestId('ge-preset-tab-vessel'));
  assert.ok(ui.getByTestId('ge-preset-search-empty').textContent?.includes('No basic presets'));
  fireEvent.click(ui.getByTestId('ge-preset-filter-reset'));
  assert.equal(ui.getByTestId('ge-preset-complexity-all').getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('preset-vessel-co60'));

  // Toggle to Advanced + search filter across categories
  fireEvent.click(ui.getByTestId('ge-preset-complexity-advanced'));
  assert.equal(legendAdvanced.getAttribute('data-active'), 'true');
  assert.equal(legendBasic.getAttribute('data-active'), 'false');
  assert.ok(ui.getByTestId('preset-vessel-co60'));
  fireEvent.click(ui.getByTestId('ge-preset-tab-pipe'));
  assert.ok(ui.getByTestId('preset-pipe-6in'));
  assert.equal(ui.queryByTestId('preset-pipe-2in'), null);

  // Search for Ir-192 while Advanced filter is active returns only pipe-6in, not pipe-2in
  const searchInput = ui.getByTestId('ge-preset-search-input') as HTMLInputElement;
  fireEvent.change(searchInput, { target: { value: 'Ir-192' } });
  assert.ok(ui.getByTestId('preset-pipe-6in'));
  assert.equal(ui.queryByTestId('preset-pipe-2in'), null);

  // Selecting a Basic preset from dropdown clears incompatible complexity filter so active preset stays visible
  fireEvent.change(ui.getByTestId('ge-preset-search-input'), { target: { value: '' } });
  const presetSelect = ui.getByTestId('ge-preset-category-select') as HTMLSelectElement;
  assert.equal(presetSelect.querySelectorAll('option[value="pipe_2in_ir"]').length, 0);
  fireEvent.click(ui.getByTestId('ge-preset-complexity-all'));
  assert.equal(presetSelect.querySelectorAll('option[value="pipe_2in_ir"]').length, 1);

  // Arabic localization check
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.equal(uiAr.getByTestId('ge-preset-complexity-all').textContent, 'الكل');
  assert.equal(uiAr.getByTestId('ge-preset-complexity-basic').textContent, 'أساسي');
  assert.equal(uiAr.getByTestId('ge-preset-complexity-advanced').textContent, 'متقدم');
  assert.equal(uiAr.getByTestId('preset-pipe-2in-complexity').textContent, 'أساسي');
  assert.equal(uiAr.getByTestId('preset-pipe-6in-complexity').textContent, 'متقدم');
  assert.ok(uiAr.getByTestId('ge-preset-complexity-legend').textContent?.includes('دليل مستويات التعقيد'));
  assert.ok(uiAr.getByTestId('ge-preset-complexity-legend-basic').textContent?.includes('الأنابيب القياسية'));
  assert.ok(uiAr.getByTestId('ge-preset-complexity-legend-advanced').textContent?.includes('أوعية الضغط السميكة'));
});

test('custom user presets: save current radiographic inputs to localStorage, re-apply across mounts, update, and delete', () => {
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Initial empty state
  assert.equal(ui.getByTestId('ge-custom-presets-count').textContent, '0');
  assert.ok(ui.getByTestId('ge-custom-presets-empty'));
  assert.equal(ui.queryByTestId('ge-custom-presets-list'), null);

  // Empty name validation uses inline alert without saving
  const saveBtn = ui.getByTestId('ge-custom-preset-save-btn');
  fireEvent.click(saveBtn);
  const emptyAlert = ui.getByTestId('ge-custom-preset-feedback');
  assert.equal(emptyAlert.getAttribute('role'), 'alert');
  assert.ok(emptyAlert.textContent?.includes('Enter a preset name before saving.'));
  assert.equal(readCustomUserPresetsFromStorage().length, 0);

  // Customize several radiographic exposure inputs (thickness, SFD, material)
  const thicknessInput = ui.getByTestId('ge-thickness-number-input') as HTMLInputElement;
  const sfdInput = ui.getByTestId('ge-sfd-number-input') as HTMLInputElement;
  const materialSelect = ui.getByTestId('ge-select-material') as HTMLSelectElement;
  fireEvent.change(materialSelect, { target: { value: 'stainless_steel' } });
  fireEvent.change(thicknessInput, { target: { value: '28' } });
  fireEvent.change(sfdInput, { target: { value: '72' } });

  // Save current setup as a named custom user preset
  const nameInput = ui.getByTestId('ge-custom-preset-name-input') as HTMLInputElement;
  fireEvent.change(nameInput, { target: { value: 'SS 28mm Field Shot' } });
  fireEvent.click(saveBtn);

  assert.equal(ui.getByTestId('ge-custom-presets-count').textContent, '1');
  assert.equal(nameInput.value, '');
  assert.equal(ui.getByTestId('ge-custom-preset-feedback').getAttribute('role'), 'status');

  const storedAfterSave = readCustomUserPresetsFromStorage();
  assert.equal(storedAfterSave.length, 1);
  const savedPreset = storedAfterSave[0];
  assert.equal(savedPreset.name, 'SS 28mm Field Shot');
  assert.equal(savedPreset.inputs.materialId, 'stainless_steel');
  assert.equal(savedPreset.inputs.materialThicknessMm, 28);
  assert.equal(savedPreset.inputs.sfdCm, 72);
  assert.ok(ui.getByTestId(`ge-custom-preset-item-${savedPreset.id}`));

  // Unmount and remount with different initial inputs, then re-apply the saved custom preset
  cleanup();
  const uiRemounted = render(
    <GeRadiographicExposureTimeApp
      language="en"
      initialSource="co60"
      initialThicknessMm={65}
      initialSfdCm={90}
    />
  );
  assert.equal(uiRemounted.getByTestId('ge-custom-presets-count').textContent, '1');
  assert.equal((uiRemounted.getByTestId('ge-select-material') as HTMLSelectElement).value, 'carbon_steel');
  assert.equal((uiRemounted.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '65');

  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-apply-${savedPreset.id}`));
  assert.equal((uiRemounted.getByTestId('ge-select-material') as HTMLSelectElement).value, 'stainless_steel');
  assert.equal((uiRemounted.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '28');
  assert.equal((uiRemounted.getByTestId('ge-sfd-number-input') as HTMLInputElement).value, '72');

  // Modify thickness and re-save with the same name (case-insensitive) -> updates in place instead of duplicating
  fireEvent.change(uiRemounted.getByTestId('ge-thickness-number-input'), { target: { value: '32' } });
  fireEvent.change(uiRemounted.getByTestId('ge-custom-preset-name-input'), { target: { value: 'ss 28mm field shot' } });
  fireEvent.click(uiRemounted.getByTestId('ge-custom-preset-save-btn'));

  assert.equal(uiRemounted.getByTestId('ge-custom-presets-count').textContent, '1');
  const storedAfterUpdate = readCustomUserPresetsFromStorage();
  assert.equal(storedAfterUpdate.length, 1);
  const targetId = storedAfterUpdate[0].id;

  // Save a second preset so we can test duplicate-name protection during rename
  fireEvent.change(uiRemounted.getByTestId('ge-custom-preset-name-input'), { target: { value: 'Carbon Backup Shot' } });
  fireEvent.click(uiRemounted.getByTestId('ge-custom-preset-save-btn'));
  assert.equal(uiRemounted.getByTestId('ge-custom-presets-count').textContent, '2');

  // Start renaming first preset -> cancel leaves name unchanged
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-rename-${targetId}`));
  const renameInput = uiRemounted.getByTestId(`ge-custom-preset-rename-input-${targetId}`) as HTMLInputElement;
  assert.equal(renameInput.value, 'ss 28mm field shot');
  fireEvent.change(renameInput, { target: { value: 'Temporary Name' } });
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-rename-cancel-${targetId}`));
  assert.equal(uiRemounted.queryByTestId(`ge-custom-preset-rename-form-${targetId}`), null);
  assert.ok(uiRemounted.getByTestId(`ge-custom-preset-apply-${targetId}`).textContent?.includes('ss 28mm field shot'));

  // Empty rename validation triggers inline alert without overwriting
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-rename-${targetId}`));
  fireEvent.change(uiRemounted.getByTestId(`ge-custom-preset-rename-input-${targetId}`), { target: { value: '   ' } });
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-rename-confirm-${targetId}`));
  assert.equal(uiRemounted.getByTestId('ge-custom-preset-feedback').getAttribute('role'), 'alert');
  assert.ok(uiRemounted.getByTestId('ge-custom-preset-feedback').textContent?.includes('Enter a valid preset name'));

  // Duplicate rename validation blocks colliding with existing preset name
  fireEvent.change(uiRemounted.getByTestId(`ge-custom-preset-rename-input-${targetId}`), { target: { value: 'carbon backup shot' } });
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-rename-confirm-${targetId}`));
  assert.equal(uiRemounted.getByTestId('ge-custom-preset-feedback').getAttribute('role'), 'alert');
  assert.ok(uiRemounted.getByTestId('ge-custom-preset-feedback').textContent?.includes('already exists'));

  // Valid rename persists to localStorage and UI
  fireEvent.change(uiRemounted.getByTestId(`ge-custom-preset-rename-input-${targetId}`), { target: { value: 'SS 32mm Verified' } });
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-rename-confirm-${targetId}`));
  assert.equal(uiRemounted.queryByTestId(`ge-custom-preset-rename-form-${targetId}`), null);
  assert.ok(uiRemounted.getByTestId(`ge-custom-preset-apply-${targetId}`).textContent?.includes('SS 32mm Verified'));
  assert.equal(readCustomUserPresetsFromStorage().find((p) => p.id === targetId)?.name, 'SS 32mm Verified');

  // Delete requires confirmation dialog: clicking delete opens dialog without deleting immediately
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-delete-${targetId}`));
  const confirmDialog = uiRemounted.getByTestId('ge-custom-preset-delete-dialog');
  assert.equal(confirmDialog.getAttribute('role'), 'alertdialog');
  assert.ok(confirmDialog.textContent?.includes('SS 32mm Verified'));
  assert.equal(readCustomUserPresetsFromStorage().length, 2);

  // Cancel button closes dialog without deleting
  fireEvent.click(uiRemounted.getByTestId('ge-custom-preset-delete-cancel-btn'));
  assert.equal(uiRemounted.queryByTestId('ge-custom-preset-delete-dialog'), null);
  assert.equal(uiRemounted.getByTestId('ge-custom-presets-count').textContent, '2');
  assert.equal(readCustomUserPresetsFromStorage().length, 2);

  // Escape key closes dialog without deleting
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-delete-${targetId}`));
  assert.ok(uiRemounted.getByTestId('ge-custom-preset-delete-dialog'));
  fireEvent.keyDown(window, { key: 'Escape' });
  assert.equal(uiRemounted.queryByTestId('ge-custom-preset-delete-dialog'), null);
  assert.equal(readCustomUserPresetsFromStorage().length, 2);

  // Confirm delete removes the preset from UI and localStorage
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-preset-delete-${targetId}`));
  fireEvent.click(uiRemounted.getByTestId('ge-custom-preset-delete-confirm-btn'));
  assert.equal(uiRemounted.queryByTestId('ge-custom-preset-delete-dialog'), null);
  assert.equal(uiRemounted.getByTestId('ge-custom-presets-count').textContent, '1');
  assert.equal(readCustomUserPresetsFromStorage().some((p) => p.id === targetId), false);

  // Arabic localization check for rename & delete confirmation dialog
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-custom-presets-section').textContent?.includes('نماذجي المحفوظة'));
  assert.equal(uiAr.getByTestId('ge-custom-preset-save-btn').textContent?.trim(), 'حفظ الإعدادات');
  const remainingArId = readCustomUserPresetsFromStorage()[0].id;
  fireEvent.click(uiAr.getByTestId(`ge-custom-preset-rename-${remainingArId}`));
  assert.ok(uiAr.getByTestId(`ge-custom-preset-rename-input-${remainingArId}`));
  fireEvent.click(uiAr.getByTestId(`ge-custom-preset-rename-cancel-${remainingArId}`));
  fireEvent.click(uiAr.getByTestId(`ge-custom-preset-delete-${remainingArId}`));
  const arDialog = uiAr.getByTestId('ge-custom-preset-delete-dialog');
  assert.ok(arDialog.textContent?.includes('تأكيد حذف النموذج المخصص'));
  assert.equal(uiAr.getByTestId('ge-custom-preset-delete-cancel-btn').textContent?.trim(), 'إلغاء');
  assert.equal(uiAr.getByTestId('ge-custom-preset-delete-confirm-btn').textContent?.trim(), 'تأكيد الحذف');
  fireEvent.click(uiAr.getByTestId('ge-custom-preset-delete-confirm-btn'));
  assert.equal(uiAr.getByTestId('ge-custom-presets-count').textContent, '0');
  assert.ok(uiAr.getByTestId('ge-custom-presets-empty'));
  assert.equal(readCustomUserPresetsFromStorage().length, 0);
  cleanup();
});

test('custom user presets JSON backup export: disabled when empty, exports all saved presets with full inputs and metadata (EN & AR)', async () => {
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // Disabled while no custom presets exist
  const exportBtn = ui.getByTestId('ge-custom-presets-export-json-btn') as HTMLButtonElement;
  assert.equal(exportBtn.disabled, true);
  assert.ok(exportBtn.textContent?.includes('Export JSON'));

  // Save two distinct custom presets
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'stainless_steel' } });
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '24' } });
  fireEvent.change(ui.getByTestId('ge-sfd-number-input'), { target: { value: '68' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), { target: { value: 'Backup Shot A' } });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'carbon_steel' } });
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '18' } });
  fireEvent.change(ui.getByTestId('ge-sfd-number-input'), { target: { value: '55' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), { target: { value: 'Backup Shot B' } });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  assert.equal(exportBtn.disabled, false);

  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origRevokeObjectURL = globalThis.URL.revokeObjectURL;
  const origCreateElement = document.createElement.bind(document);

  let capturedBlob: Blob | null = null;
  let downloadedFilename: string | null = null;
  let revokedUrl: string | null = null;

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlob = obj;
    return 'blob:mock-custom-presets-json-url';
  }) as any;
  globalThis.URL.revokeObjectURL = ((url: string) => {
    revokedUrl = url;
  }) as any;

  (document as any).createElement = (tagName: string, options?: any) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = (name: string, value: string) => {
        if (name === 'download') {
          downloadedFilename = value;
        }
        return origSetAttr(name, value);
      };
      el.click = () => {};
    }
    return el;
  };

  try {
    fireEvent.click(exportBtn);
    assert.match(
      downloadedFilename ?? '',
      /^ge-custom-presets-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z\.json$/
    );
    assert.ok(capturedBlob);
    assert.equal(revokedUrl, 'blob:mock-custom-presets-json-url');

    const parsed = JSON.parse(await (capturedBlob as Blob).text());
    assert.equal(parsed.schemaVersion, '1.0');
    assert.equal(parsed.exportFormat, 'insco-ge-custom-presets-json');
    assert.equal(parsed.storageKey, GE_CUSTOM_PRESETS_STORAGE_KEY);
    assert.equal(parsed.presetCount, 2);
    assert.equal(parsed.presets.length, 2);
    assert.equal(parsed.presets[0].name, 'Backup Shot B');
    assert.equal(parsed.presets[0].inputs.materialThicknessMm, 18);
    assert.equal(parsed.presets[1].name, 'Backup Shot A');
    assert.equal(parsed.presets[1].inputs.materialId, 'stainless_steel');
    assert.equal(parsed.presets[1].inputs.materialThicknessMm, 24);
    assert.equal(parsed.presets[1].inputs.sfdCm, 68);

    const statusBanner = ui.getByTestId('ge-custom-preset-feedback');
    assert.equal(statusBanner.getAttribute('role'), 'status');
    assert.ok(statusBanner.textContent?.includes('Exported 2 custom presets to JSON'));

    // Arabic localization check
    cleanup();
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const arExportBtn = uiAr.getByTestId('ge-custom-presets-export-json-btn') as HTMLButtonElement;
    assert.equal(arExportBtn.disabled, false);
    assert.ok(arExportBtn.textContent?.includes('تصدير JSON'));
    fireEvent.click(arExportBtn);
    assert.ok(uiAr.getByTestId('ge-custom-preset-feedback').textContent?.includes('تم تصدير 2'));
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    globalThis.URL.revokeObjectURL = origRevokeObjectURL;
    (document as any).createElement = origCreateElement;
  }

  // Direct unit check on buildCustomPresetsJson helper
  const stored = readCustomUserPresetsFromStorage();
  const helperDoc = JSON.parse(buildCustomPresetsJson(stored, '2026-11-29T16:15:00.000Z'));
  assert.equal(helperDoc.exportedAt, '2026-11-29T16:15:00.000Z');
  assert.equal(helperDoc.presetCount, 2);
  assert.equal(helperDoc.presets[0].id, stored[0].id);
  cleanup();
});

test('custom user presets category dropdown: categorize on save, filter saved presets, preserve legacy presets, and render EN/AR labels', () => {
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);

  // Seed one legacy preset without a category field to verify backward compatibility
  const legacyEntry = {
    id: 'legacy-vessel-1',
    name: 'Legacy Shell Shot',
    createdAt: '2026-11-20T10:00:00.000Z',
    updatedAt: '2026-11-20T10:00:00.000Z',
    inputs: {
      sourceType: 'co60',
      materialId: 'carbon_steel',
      filmId: 'd7',
      technique: 'swsi_plate',
      filmLoadingMode: 'single',
      secondaryFilmId: 'd7',
      hasInterleafScreen: false,
      wideLatitudeGov: 'primary_film',
      compositeTimeCorrectionFactor: 0.55,
      materialThicknessMm: 50,
      weldReinforcementMm: 2,
      sfdCm: 80,
      pipeOuterDiameterMm: 600,
      initialActivityCi: 50,
      initialCalibrationDate: '2026-11-01',
      measurementDate: '2026-11-20',
      tubeKv: 220,
      tubeMa: 4,
      targetOpticalDensity: 2.5,
      hasLeadScreens: true,
      hasCollimator: true,
    },
  };
  localStorage.setItem(GE_CUSTOM_PRESETS_STORAGE_KEY, JSON.stringify([legacyEntry]));

  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(ui.getByTestId('ge-custom-presets-count').textContent, '1');
  assert.equal(ui.getByTestId('ge-custom-preset-category-badge-legacy-vessel-1').textContent, 'Other / General');

  const categorySelect = ui.getByTestId('ge-custom-preset-category-select') as HTMLSelectElement;
  const filterSelect = ui.getByTestId('ge-custom-preset-filter-category-select') as HTMLSelectElement;
  assert.equal(categorySelect.value, 'pipe');
  assert.equal(filterSelect.value, 'all');

  // Save a Plate preset and a Vessel preset
  fireEvent.change(categorySelect, { target: { value: 'plate' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), { target: { value: 'Deck Plate 14mm' } });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  fireEvent.change(categorySelect, { target: { value: 'vessel' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), { target: { value: 'Drum Nozzle Co60' } });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  assert.equal(ui.getByTestId('ge-custom-presets-count').textContent, '3');
  const storedPresets = readCustomUserPresetsFromStorage();
  const platePreset = storedPresets.find((p) => p.name === 'Deck Plate 14mm');
  const vesselPreset = storedPresets.find((p) => p.name === 'Drum Nozzle Co60');
  assert.equal(platePreset?.category, 'plate');
  assert.equal(vesselPreset?.category, 'vessel');

  assert.equal(ui.getByTestId(`ge-custom-preset-category-badge-${platePreset!.id}`).textContent, 'Plate');
  assert.equal(ui.getByTestId(`ge-custom-preset-category-badge-${vesselPreset!.id}`).textContent, 'Vessel');

  // Filter to Plate only
  fireEvent.change(filterSelect, { target: { value: 'plate' } });
  assert.ok(ui.queryByTestId(`ge-custom-preset-item-${platePreset!.id}`));
  assert.equal(ui.queryByTestId(`ge-custom-preset-item-${vesselPreset!.id}`), null);
  assert.equal(ui.queryByTestId('ge-custom-preset-item-legacy-vessel-1'), null);

  // Filter to X-Ray (0 items) -> empty filter message & reset works
  fireEvent.change(filterSelect, { target: { value: 'xray' } });
  assert.ok(ui.getByTestId('ge-custom-presets-filter-empty'));
  fireEvent.change(filterSelect, { target: { value: 'all' } });
  assert.ok(ui.queryByTestId(`ge-custom-preset-item-${vesselPreset!.id}`));

  // Verify JSON export includes category on each preset
  const exported = JSON.parse(buildCustomPresetsJson(storedPresets, '2026-11-30T10:00:00.000Z'));
  assert.equal(exported.presets.find((p: any) => p.name === 'Deck Plate 14mm')?.category, 'plate');
  assert.equal(exported.presets.find((p: any) => p.name === 'Drum Nozzle Co60')?.category, 'vessel');

  // Verify Arabic category options and badges
  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.equal(uiAr.getByTestId(`ge-custom-preset-category-badge-${platePreset!.id}`).textContent, 'ألواح');
  assert.equal(uiAr.getByTestId(`ge-custom-preset-category-badge-${vesselPreset!.id}`).textContent, 'أوعية ضغط');
  const arCategorySelect = uiAr.getByTestId('ge-custom-preset-category-select') as HTMLSelectElement;
  assert.ok(Array.from(arCategorySelect.options).some((opt) => opt.textContent?.includes('أنابيب')));
  assert.ok(Array.from(arCategorySelect.options).some((opt) => opt.textContent?.includes('أوعية ضغط')));

  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  cleanup();
});

test('MultiFilmLoadingVisualizer toggles single, dual-composite, and wide-latitude modes and updates exposure duration from film speed ratios', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const visualizer = ui.getByTestId('ge-multi-film-loading-visualizer');
  assert.ok(visualizer);
  assert.ok(ui.getByTestId('ge-mfl-cassette-svg'));
  assert.ok(ui.getByTestId('ge-mfl-latitude-svg'));

  // 1. Initial Single Film state (D7 only, no F2 layer)
  const singleBtn = ui.getByTestId('ge-mfl-vis-mode-single');
  assert.equal(singleBtn.getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-mfl-layer-f1'));
  assert.equal(ui.queryByTestId('ge-mfl-layer-f2'), null);
  const singleDuration = ui.getByTestId('ge-mfl-active-duration').textContent;
  assert.equal(ui.getByTestId('ge-mfl-time-multiplier').textContent, '×1.00');

  // 2. Toggle to Dual-Composite -> renders F2 layer & reduces duration via 0.55x ASME T-282.1 factor
  fireEvent.click(ui.getByTestId('ge-mfl-vis-mode-dual-composite'));
  assert.equal(ui.getByTestId('ge-mfl-vis-mode-dual-composite').getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-mfl-layer-f2'));
  assert.equal(ui.getByTestId('ge-mfl-time-multiplier').textContent, '×0.55');
  const dualCompDuration = ui.getByTestId('ge-mfl-active-duration').textContent;
  assert.notEqual(dualCompDuration, singleDuration);

  // Switch preset factor to 0.70x in visualizer
  fireEvent.click(ui.getByTestId('ge-mfl-vis-comp-preset-0.7'));
  assert.equal(ui.getByTestId('ge-mfl-time-multiplier').textContent, '×0.70');
  assert.notEqual(ui.getByTestId('ge-mfl-active-duration').textContent, dualCompDuration);

  // 3. Toggle to Wide-Latitude -> auto-pairs contrasting film speed (D7 + D4) and recalculates duration from speed ratio
  fireEvent.click(ui.getByTestId('ge-mfl-vis-mode-wide-latitude'));
  assert.equal(ui.getByTestId('ge-mfl-vis-mode-wide-latitude').getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('ge-mfl-speed-ratio').textContent?.includes('0.43×'));
  const wideLatDuration = ui.getByTestId('ge-mfl-active-duration').textContent;
  assert.notEqual(wideLatDuration, singleDuration);
  assert.equal(ui.getByTestId('ge-calculated-exposure-display').textContent?.trim(), wideLatDuration?.split('(')[0].trim());

  // Change secondary film speed to D2 (very slow, 4.2x) -> exposure duration lengthens significantly
  fireEvent.change(ui.getByTestId('ge-mfl-vis-secondary-film'), { target: { value: 'd2' } });
  const d7d2Duration = ui.getByTestId('ge-mfl-active-duration').textContent;
  assert.notEqual(d7d2Duration, wideLatDuration);
  assert.ok(ui.getByTestId('ge-mfl-speed-ratio').textContent?.includes('0.15×'));

  // Swap Front F1 <-> Back F2 films -> updates speed ratio & multiplier relative to new primary film
  fireEvent.click(ui.getByTestId('ge-mfl-vis-swap-films-btn'));
  assert.equal((ui.getByTestId('ge-mfl-vis-primary-film') as HTMLSelectElement).value, 'd2');
  assert.equal((ui.getByTestId('ge-mfl-vis-secondary-film') as HTMLSelectElement).value, 'd7');
  assert.ok(ui.getByTestId('ge-mfl-speed-ratio').textContent?.includes('6.46×'));

  // Toggle Interleaf 0.025mm Pb foil inside visualizer -> updates cassette layer & duration
  fireEvent.click(ui.getByTestId('ge-mfl-vis-interleaf-toggle'));
  assert.ok(ui.getByTestId('ge-mfl-cassette-svg').textContent?.includes('0.025 Pb'));
  cleanup();

  // 4. Verify Arabic localization renders cleanly
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-multi-film-loading-visualizer').textContent?.includes('عارض تحميل الأفلام المتعددة'));
  fireEvent.click(uiAr.getByTestId('ge-mfl-vis-mode-wide-latitude'));
  assert.ok(uiAr.getByTestId('ge-mfl-vis-mode-wide-latitude').getAttribute('aria-pressed'), 'true');
  cleanup();
});

test('Pb photoelectron paths apply subtle pulsing animation classes and active markers when the shot timer is active', () => {
  localStorage.removeItem(GE_PB_PHOTOELECTRON_PATHS_STORAGE_KEY);
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const pbPaths = ui.getByTestId('ge-pb-photoelectron-paths');
  assert.equal(pbPaths.getAttribute('data-timer-active'), 'false');
  assert.equal(pbPaths.getAttribute('data-pulse-active'), 'false');
  assert.equal(pbPaths.classList.contains('rt-pb-paths-active-pulse'), false);

  const frontStopOrigin = ui.container.querySelector('#gePbElectronDissipationFront .rt-pb-energy-stop-origin');
  const arrowPath = ui.container.querySelector('#gePbElectronArrow .rt-pb-energy-arrow-tip');
  assert.ok(frontStopOrigin);
  assert.ok(arrowPath);
  assert.equal(frontStopOrigin.classList.contains('rt-pb-energy-active'), false);
  assert.equal(arrowPath.classList.contains('rt-pb-energy-active'), false);

  // Start shot timer -> activates subtle pulsing animation on Pb e⁻ Paths & energy gradients
  fireEvent.click(ui.getByTestId('ge-timer-start-btn'));
  const activePbPaths = ui.getByTestId('ge-pb-photoelectron-paths');
  assert.equal(activePbPaths.getAttribute('data-timer-active'), 'true');
  assert.equal(activePbPaths.getAttribute('data-pulse-active'), 'true');
  assert.equal(activePbPaths.classList.contains('rt-pb-paths-active-pulse'), true);
  assert.equal(frontStopOrigin.classList.contains('rt-pb-energy-active'), true);
  assert.equal(arrowPath.classList.contains('rt-pb-energy-active'), true);

  // Pause shot timer -> deactivates pulsing animation cleanly
  fireEvent.click(ui.getByTestId('ge-timer-pause-btn'));
  const pausedPbPaths = ui.getByTestId('ge-pb-photoelectron-paths');
  assert.equal(pausedPbPaths.getAttribute('data-timer-active'), 'false');
  assert.equal(pausedPbPaths.getAttribute('data-pulse-active'), 'false');
  assert.equal(pausedPbPaths.classList.contains('rt-pb-paths-active-pulse'), false);
  assert.equal(frontStopOrigin.classList.contains('rt-pb-energy-active'), false);
  assert.equal(arrowPath.classList.contains('rt-pb-energy-active'), false);

  // Restart then Reset shot timer -> cleanly clears pulsing state
  fireEvent.click(ui.getByTestId('ge-timer-start-btn'));
  assert.equal(ui.getByTestId('ge-pb-photoelectron-paths').classList.contains('rt-pb-paths-active-pulse'), true);
  fireEvent.click(ui.getByTestId('ge-timer-reset-btn'));
  assert.equal(ui.getByTestId('ge-pb-photoelectron-paths').classList.contains('rt-pb-paths-active-pulse'), false);
  assert.equal(ui.getByTestId('ge-pb-photoelectron-paths').getAttribute('data-timer-active'), 'false');

  // Verify CSS keyframe cycles drop-shadow from teal (#2dd4bf) to amber (#fbbf24)
  const indexCss = readFileSync(path.join(process.cwd(), 'src', 'index.css'), 'utf8');
  assert.match(indexCss, /@keyframes\s+rtPbPathsActivePulse[\s\S]*?#2dd4bf[\s\S]*?#fbbf24/);

  cleanup();
});

test('GeRadiographicExposureTimeApp logs current exposure parameters (Source, Material, Thickness, SFD) and duration to a client-side CSV file', async () => {
  localStorage.removeItem('ge_app_unit_system');

  // 1. Direct helper test with commas and quotes escaping
  const sampleCsv = buildExposureLogCsv([
    {
      timestamp: '2026-12-03T12:00:00.000Z',
      sourceType: 'ir192',
      source: 'Iridium-192 (Ir-192), "Standard"',
      materialId: 'carbon_steel',
      material: 'Carbon Steel',
      thicknessMm: 12,
      thicknessInches: 0.472,
      sfdCm: 70,
      sfdInches: 27.6,
      calculatedTotalSeconds: 145,
      calculatedDuration: '2m 25s',
      filmCode: 'D7',
      technique: 'dwsi_contact',
      effectiveSteelThicknessMm: 29,
      targetOpticalDensity: 2.5,
      geometricUnsharpnessMm: 0.24
    }
  ]);
  const sampleLines = sampleCsv.trim().split('\n');
  assert.equal(sampleLines.length, 2);
  assert.equal(
    sampleLines[0],
    'Timestamp,Source,Source Type,Material,Material ID,Thickness (mm),Thickness (in),SFD (cm),SFD (in),Calculated Duration (s),Calculated Duration,Film,Technique,Effective Thickness (mm),Target OD,Geometric Unsharpness Ug (mm)'
  );
  assert.ok(sampleLines[1].includes('"Iridium-192 (Ir-192), ""Standard"""'));
  assert.ok(sampleLines[1].includes(',ir192,Carbon Steel,carbon_steel,12,0.472,70,27.6,145,2m 25s,'));

  // 2. Interactive UI logging workflow with Blob + download interception
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const logCsvBtn = ui.getByTestId('ge-log-exposure-csv-btn') as HTMLButtonElement;
  assert.ok(logCsvBtn.textContent?.includes('Log to CSV'));
  assert.equal(ui.queryByTestId('ge-log-exposure-csv-count'), null);

  const capturedBlobs: Blob[] = [];
  const downloadedFilenames: string[] = [];
  let revokedCount = 0;
  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origRevokeObjectURL = globalThis.URL.revokeObjectURL;
  const origCreateElement = document.createElement.bind(document);

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlobs.push(obj);
    return `blob:mock-exposure-csv-${capturedBlobs.length}`;
  }) as any;
  globalThis.URL.revokeObjectURL = (() => {
    revokedCount += 1;
  }) as any;

  (document as any).createElement = (tagName: string, options?: any) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = (name: string, value: string) => {
        if (name === 'download') {
          downloadedFilenames.push(value);
        }
        return origSetAttr(name, value);
      };
      el.click = () => {};
    }
    return el;
  };

  try {
    // First log with default parameters (Ir-192, Carbon Steel, 12mm, 70cm)
    fireEvent.click(logCsvBtn);

    assert.ok(logCsvBtn.textContent?.includes('CSV Logged'));
    assert.equal(ui.getByTestId('ge-log-exposure-csv-count').textContent?.trim(), '1');
    assert.equal(capturedBlobs.length, 1);
    assert.ok(
      downloadedFilenames[0]?.startsWith('ge-exposure-log-') && downloadedFilenames[0]?.endsWith('.csv')
    );
    assert.equal(revokedCount, 1);

    const firstCsvText = await capturedBlobs[0].text();
    const firstLines = firstCsvText.trim().split('\n');
    assert.equal(firstLines.length, 2);
    assert.ok(firstLines[0].includes('Source,Source Type,Material,Material ID,Thickness (mm)'));
    assert.ok(firstLines[0].includes('SFD (cm)'));
    assert.ok(firstLines[0].includes('Calculated Duration (s),Calculated Duration'));
    assert.ok(firstLines[1].includes(',ir192,'));
    assert.ok(firstLines[1].includes(',carbon_steel,12,'));
    assert.ok(firstLines[1].includes(',70,'));

    // Update parameters (Co-60, Stainless Steel, 25mm, 90cm) and log second shot
    fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
    fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'stainless_steel' } });
    fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '25' } });
    fireEvent.change(ui.getByTestId('ge-sfd-number-input'), { target: { value: '90' } });

    fireEvent.click(logCsvBtn);

    assert.equal(ui.getByTestId('ge-log-exposure-csv-count').textContent?.trim(), '2');
    assert.equal(capturedBlobs.length, 2);
    assert.equal(revokedCount, 2);

    const secondCsvText = await capturedBlobs[1].text();
    const secondLines = secondCsvText.trim().split('\n');
    assert.equal(secondLines.length, 3); // header + 2 logged exposure shots
    assert.ok(secondLines[2].includes(',co60,'));
    assert.ok(secondLines[2].includes(',stainless_steel,25,'));
    assert.ok(secondLines[2].includes(',90,'));
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    globalThis.URL.revokeObjectURL = origRevokeObjectURL;
    (document as any).createElement = origCreateElement;
  }

  cleanup();

  // 3. Arabic RTL label rendering check
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  const logCsvBtnAr = uiAr.getByTestId('ge-log-exposure-csv-btn') as HTMLButtonElement;
  assert.ok(logCsvBtnAr.textContent?.includes('تسجيل إلى CSV'));
  cleanup();
});

test('GeRadiographicExposureTimeApp provides a checkbox to toggle the Beer-Lambert intensity attenuation curve over the material cross-section with smooth morph transition', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const overlayCard = ui.getByTestId('ge-beam-intensity-decay-overlay');
  const toggleLabel = ui.getByTestId('ge-beer-lambert-curve-toggle-label');
  const checkbox = ui.getByTestId('ge-beer-lambert-curve-checkbox') as HTMLInputElement;

  assert.ok(overlayCard.contains(checkbox));
  assert.equal(checkbox.type, 'checkbox');
  assert.equal(checkbox.checked, true);
  assert.equal(toggleLabel.getAttribute('data-layer-active'), 'true');
  assert.ok((toggleLabel.textContent || '').includes('Beer-Lambert Curve'));

  // Curve overlay, equation badge, HVL markers, and exponential curve path are visible over material cross-section
  assert.ok(ui.getByTestId('ge-beam-segment-wall_1'));
  const initialCurveOverlay = ui.getByTestId('ge-beer-lambert-curve-overlay');
  assert.equal(initialCurveOverlay.getAttribute('data-animated-transition'), 'morph-in-place');
  assert.equal(initialCurveOverlay.getAttribute('data-morph-active'), 'false');
  assert.equal(ui.getByTestId('ge-beam-decay-animated-group').getAttribute('data-morph-on-enter'), 'false');
  assert.ok((ui.getByTestId('ge-beer-lambert-curve-equation').textContent || '').includes('I(x)=I₀·e^(-μx)'));
  const initialCurveD = ui.getByTestId('ge-beam-decay-curve-path').getAttribute('d') || '';
  assert.ok(initialCurveD.startsWith('M') && !initialCurveD.includes('NaN'));
  assert.ok(ui.getByTestId('ge-beam-decay-area'));
  assert.ok(ui.getByTestId('ge-beam-hvl-marker-1'));

  // Uncheck checkbox -> smoothly exits graphical Beer-Lambert curve overlay while keeping material cross-section & beam transit
  fireEvent.click(checkbox);
  assert.equal(checkbox.checked, false);
  assert.equal(toggleLabel.getAttribute('data-layer-active'), 'false');
  await new Promise((resolve) => setTimeout(resolve, 320));
  assert.equal(ui.queryByTestId('ge-beer-lambert-curve-overlay'), null);
  assert.equal(ui.queryByTestId('ge-beam-decay-curve-path'), null);
  assert.equal(ui.queryByTestId('ge-beam-hvl-marker-1'), null);
  assert.ok(ui.getByTestId('ge-beam-segment-wall_1'));
  assert.ok(ui.getByTestId('ge-beam-specimen-photon-stream'));

  // Depth hover probe still works cleanly when curve overlay is hidden
  const interactionLayer = ui.getByTestId('ge-beam-decay-interaction-layer');
  fireEvent.mouseMove(interactionLayer, { clientX: 394, clientY: 120 });
  assert.ok(ui.getByTestId('ge-beam-decay-hover-line'));

  // Re-check checkbox -> restores Beer-Lambert curve overlay and morphs gracefully from flat baseline into attenuated shape
  fireEvent.click(checkbox);
  assert.equal(checkbox.checked, true);
  assert.equal(toggleLabel.getAttribute('data-layer-active'), 'true');
  const morphedOverlay = ui.getByTestId('ge-beer-lambert-curve-overlay');
  assert.equal(morphedOverlay.getAttribute('data-animated-transition'), 'morph-in-place');
  assert.equal(morphedOverlay.getAttribute('data-morph-active'), 'true');
  const animatedGroup = ui.getByTestId('ge-beam-decay-animated-group');
  assert.equal(animatedGroup.getAttribute('data-morph-on-enter'), 'true');
  assert.equal(animatedGroup.getAttribute('data-transition-ms'), '380');

  await waitFor(
    () => {
      assert.equal(ui.getByTestId('ge-beam-decay-curve-path').getAttribute('d'), initialCurveD);
    },
    { timeout: 1200 }
  );

  cleanup();

  // Arabic RTL label verification
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok((uiAr.getByTestId('ge-beer-lambert-curve-toggle-label').textContent || '').includes('منحنى بير-لامبرت'));
  cleanup();
});

test('Beer-Lambert curve applies a subtle D3 transition pulse and updates attenuation opacity when exposure time calculation changes', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const curvePath = ui.getByTestId('ge-beam-decay-curve-path');
  const areaPath = ui.getByTestId('ge-beam-decay-area');
  assert.equal(curvePath.getAttribute('data-d3-pulse-count'), '0');
  const initialOpacity = Number(curvePath.getAttribute('data-attenuation-opacity'));
  assert.ok(Number.isFinite(initialOpacity) && initialOpacity >= 0.76 && initialOpacity <= 1);
  assert.equal(Number(curvePath.getAttribute('opacity')), initialOpacity);

  // Switch material to Aluminum (less attenuation -> higher exit intensity -> higher resting curve opacity)
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'aluminum' } });
  assert.equal(curvePath.getAttribute('data-d3-pulse-count'), '1');
  const aluOpacity = Number(curvePath.getAttribute('data-attenuation-opacity'));
  assert.ok(aluOpacity > initialOpacity, `Expected aluminum opacity (${aluOpacity}) > carbon steel (${initialOpacity})`);

  // Wait for 180ms+320ms D3 pulse transition to settle cleanly to target resting opacity & stroke width
  await waitFor(
    () => {
      const settledOpacity = Number(curvePath.getAttribute('opacity'));
      const settledWidth = Number(curvePath.getAttribute('stroke-width'));
      assert.ok(Math.abs(settledOpacity - aluOpacity) < 0.02, `Expected settled opacity ~${aluOpacity}, got ${settledOpacity}`);
      assert.ok(Math.abs(settledWidth - 3) < 0.05, `Expected settled stroke-width ~3, got ${settledWidth}`);
    },
    { timeout: 1400 }
  );
  const settledAreaOpacity = Number(areaPath.getAttribute('opacity'));
  assert.ok(Number.isFinite(settledAreaOpacity) && settledAreaOpacity > 0.68);

  // Increase thickness to 35mm (higher attenuation -> lower exit intensity -> lower resting curve opacity)
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '35' } });
  assert.equal(curvePath.getAttribute('data-d3-pulse-count'), '2');
  const thickOpacity = Number(curvePath.getAttribute('data-attenuation-opacity'));
  assert.ok(thickOpacity < aluOpacity, `Expected 35mm opacity (${thickOpacity}) < aluminum 12mm (${aluOpacity})`);

  await waitFor(
    () => {
      const settledThickOpacity = Number(curvePath.getAttribute('opacity'));
      assert.ok(
        Math.abs(settledThickOpacity - thickOpacity) < 0.02,
        `Expected settled thick opacity ~${thickOpacity}, got ${settledThickOpacity}`
      );
    },
    { timeout: 1400 }
  );

  cleanup();
});

test('Beer-Lambert attenuation curve in #ge-exposure-calculator-app supports Color-Blind Mode with SVG pattern fills and high-contrast strokes', async () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const appRoot = ui.getByTestId('ge-exposure-calculator-app');
  const cbLabel = ui.getByTestId('ge-beer-lambert-colorblind-toggle-label');
  const cbCheckbox = ui.getByTestId('ge-beer-lambert-colorblind-checkbox') as HTMLInputElement;
  const curveOverlay = ui.getByTestId('ge-beer-lambert-curve-overlay');
  const areaPath = ui.getByTestId('ge-beam-decay-area');
  const curvePath = ui.getByTestId('ge-beam-decay-curve-path');
  const haloPath = ui.getByTestId('ge-beam-decay-curve-hc-halo');

  assert.ok(appRoot.contains(cbCheckbox));
  assert.equal(cbCheckbox.checked, false);
  assert.equal(cbLabel.getAttribute('data-colorblind-active'), 'false');
  assert.equal(curveOverlay.getAttribute('data-colorblind-mode'), 'false');
  assert.equal(areaPath.getAttribute('fill'), 'url(#geDecayAreaGrad)');
  assert.equal(areaPath.getAttribute('data-pattern-fill'), 'false');
  assert.equal(curvePath.getAttribute('data-contrast-mode'), 'standard');
  assert.equal(haloPath.getAttribute('visibility'), 'hidden');

  // Verify SVG hatch pattern defs exist
  assert.ok(ui.container.querySelector('#geBeerLambertColorBlindHatch'));
  assert.ok(ui.container.querySelector('#geBeerLambertColorBlind4dHatch'));

  // Enable Color-Blind Mode
  fireEvent.click(cbCheckbox);
  assert.equal(cbCheckbox.checked, true);
  assert.equal(cbLabel.getAttribute('data-colorblind-active'), 'true');
  assert.equal(curveOverlay.getAttribute('data-colorblind-mode'), 'true');
  assert.equal(areaPath.getAttribute('fill'), 'url(#geBeerLambertColorBlindHatch)');
  assert.equal(areaPath.getAttribute('data-pattern-fill'), 'true');
  assert.equal(curvePath.getAttribute('data-contrast-mode'), 'high-contrast-pattern');
  assert.equal(curvePath.getAttribute('stroke'), '#ffffff');
  assert.equal(curvePath.getAttribute('stroke-dasharray'), '9 3 2 3');
  assert.equal(curvePath.getAttribute('stroke-width'), '3.5');
  assert.equal(haloPath.getAttribute('visibility'), 'visible');
  assert.equal(haloPath.getAttribute('d'), curvePath.getAttribute('d'));
  assert.ok((ui.getByTestId('ge-beer-lambert-curve-equation').textContent || '').includes('HC · I(x)=I₀·e^(-μx)'));

  // Toggle 4D Decay View while Color-Blind Mode is active -> switches to 4D yellow hatch pattern & Okabe-Ito #f0e442 stroke
  fireEvent.click(ui.getByTestId('ge-4d-view-toggle'));
  assert.equal(areaPath.getAttribute('fill'), 'url(#geBeerLambertColorBlind4dHatch)');
  assert.equal(curvePath.getAttribute('stroke'), '#f0e442');

  // Toggle Color-Blind Mode OFF then hide Beer-Lambert curve; re-enabling Color-Blind Mode restores curve visibility cleanly
  fireEvent.click(cbCheckbox);
  assert.equal(cbCheckbox.checked, false);
  const curveCheckbox = ui.getByTestId('ge-beer-lambert-curve-checkbox') as HTMLInputElement;
  fireEvent.click(curveCheckbox);
  await new Promise((resolve) => setTimeout(resolve, 280));
  assert.equal(ui.queryByTestId('ge-beer-lambert-curve-overlay'), null);

  fireEvent.click(cbCheckbox);
  assert.equal(cbCheckbox.checked, true);
  assert.equal(curveCheckbox.checked, true);
  assert.ok(ui.getByTestId('ge-beer-lambert-curve-overlay'));
  assert.equal(ui.getByTestId('ge-beam-decay-area').getAttribute('data-pattern-fill'), 'true');

  cleanup();

  // Arabic RTL label verification
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok((uiAr.getByTestId('ge-beer-lambert-colorblind-toggle-label').textContent || '').includes('وضع عمى الألوان'));
  cleanup();
});

test('Material cross-section simulation in #ge-exposure-calculator-app supports scroll-to-zoom, pan, and reset controls', () => {
  // 1. Verify viewport math helper preserves focal point and clamps bounds
  assert.deepEqual(
    computeZoomedCrossSectionViewport(GE_DEFAULT_CROSS_SECTION_VIEWPORT, 0, 0.5, 0.5),
    GE_DEFAULT_CROSS_SECTION_VIEWPORT
  );

  const zoomedIn = computeZoomedCrossSectionViewport(GE_DEFAULT_CROSS_SECTION_VIEWPORT, -120, 0.65, 0.5);
  assert.equal(zoomedIn.zoom, 1.18);
  assert.ok(zoomedIn.panX > 0 && zoomedIn.panY > 0);
  const focalBeforeX = 0.65 * GE_CROSS_SECTION_BASE_WIDTH;
  const focalAfterX = zoomedIn.panX + 0.65 * (GE_CROSS_SECTION_BASE_WIDTH / zoomedIn.zoom);
  assert.ok(Math.abs(focalAfterX - focalBeforeX) < 0.1, `Expected focal X preserved (~${focalBeforeX}), got ${focalAfterX}`);

  // Repeated zoom-in clamps at 4.5x; repeated zoom-out snaps back to 1.0x
  let vp = GE_DEFAULT_CROSS_SECTION_VIEWPORT;
  for (let i = 0; i < 20; i++) {
    vp = computeZoomedCrossSectionViewport(vp, -120, 0.8, 0.4);
  }
  assert.equal(vp.zoom, 4.5);
  for (let i = 0; i < 20; i++) {
    vp = computeZoomedCrossSectionViewport(vp, 120, 0.8, 0.4);
  }
  assert.deepEqual(vp, GE_DEFAULT_CROSS_SECTION_VIEWPORT);

  // 2. Verify interactive DOM wheel zoom, pan, buttons, and double-click reset in #ge-exposure-calculator-app
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const appRoot = ui.getByTestId('ge-exposure-calculator-app');
  assert.ok(appRoot);

  const svg = ui.getByTestId('ge-beam-decay-svg');
  const zoomOutBtn = ui.getByTestId('ge-cross-section-zoom-out-btn') as HTMLButtonElement;
  const zoomInBtn = ui.getByTestId('ge-cross-section-zoom-in-btn') as HTMLButtonElement;
  const zoomResetBtn = ui.getByTestId('ge-cross-section-zoom-reset-btn') as HTMLButtonElement;
  const zoomBadge = ui.getByTestId('ge-cross-section-zoom-level');

  assert.equal(svg.getAttribute('data-zoom'), '1.00');
  assert.equal(svg.getAttribute('data-pan-x'), '0.00');
  assert.equal(svg.getAttribute('data-pan-y'), '0.00');
  assert.equal(
    svg.getAttribute('viewBox'),
    `0.00 0.00 ${GE_CROSS_SECTION_BASE_WIDTH.toFixed(2)} ${GE_CROSS_SECTION_BASE_HEIGHT.toFixed(2)}`
  );
  assert.equal(zoomBadge.textContent?.trim(), '1.00×');
  assert.equal(zoomOutBtn.disabled, true);
  assert.equal(zoomResetBtn.disabled, true);
  assert.equal(zoomInBtn.disabled, false);

  // Scroll up (deltaY < 0) over a specific workpiece attenuation region (x=500, y=130)
  fireEvent.wheel(svg, { deltaY: -120, clientX: 500, clientY: 130 });
  assert.equal(svg.getAttribute('data-zoom'), '1.18');
  assert.equal(zoomBadge.textContent?.trim(), '1.18×');
  assert.equal(zoomOutBtn.disabled, false);
  assert.equal(zoomResetBtn.disabled, false);

  const firstPanX = Number(svg.getAttribute('data-pan-x'));
  const firstPanY = Number(svg.getAttribute('data-pan-y'));
  assert.ok(firstPanX > 50, `Expected viewBox panX shifted toward right-side attenuation region, got ${firstPanX}`);
  assert.ok(firstPanY > 10, `Expected viewBox panY shifted vertically toward cursor, got ${firstPanY}`);
  assert.equal(
    svg.getAttribute('viewBox'),
    `${firstPanX.toFixed(2)} ${firstPanY.toFixed(2)} ${(GE_CROSS_SECTION_BASE_WIDTH / 1.18).toFixed(2)} ${(GE_CROSS_SECTION_BASE_HEIGHT / 1.18).toFixed(2)}`
  );

  // Scroll again to focus even closer on that attenuation region
  fireEvent.wheel(svg, { deltaY: -120, clientX: 500, clientY: 130 });
  assert.equal(svg.getAttribute('data-zoom'), '1.39');
  assert.equal(zoomBadge.textContent?.trim(), '1.39×');

  // Drag-to-pan shifts panX/panY while zoomed in
  const panBeforeDragX = Number(svg.getAttribute('data-pan-x'));
  fireEvent.mouseDown(svg, { clientX: 400, clientY: 140 });
  fireEvent.mouseMove(svg, { clientX: 340, clientY: 120 });
  fireEvent.mouseUp(svg);
  const panAfterDragX = Number(svg.getAttribute('data-pan-x'));
  assert.ok(panAfterDragX > panBeforeDragX, `Expected drag left to pan right (from ${panBeforeDragX} to ${panAfterDragX})`);

  // Scroll down (deltaY > 0) zooms back out one step
  fireEvent.wheel(svg, { deltaY: 120, clientX: 500, clientY: 130 });
  assert.equal(svg.getAttribute('data-zoom'), '1.18');
  assert.equal(zoomBadge.textContent?.trim(), '1.18×');

  // Toolbar zoom-in button steps up; double-click resets to 1.00x
  fireEvent.click(zoomInBtn);
  assert.equal(svg.getAttribute('data-zoom'), '1.39');
  fireEvent.doubleClick(svg);
  assert.equal(svg.getAttribute('data-zoom'), '1.00');
  assert.equal(zoomBadge.textContent?.trim(), '1.00×');
  assert.equal(zoomResetBtn.disabled, true);
  assert.equal(
    svg.getAttribute('viewBox'),
    `0.00 0.00 ${GE_CROSS_SECTION_BASE_WIDTH.toFixed(2)} ${GE_CROSS_SECTION_BASE_HEIGHT.toFixed(2)}`
  );

  // Toolbar zoom-in + reset button flow
  fireEvent.click(zoomInBtn);
  assert.equal(svg.getAttribute('data-zoom'), '1.18');
  fireEvent.click(zoomResetBtn);
  assert.equal(svg.getAttribute('data-zoom'), '1.00');
  cleanup();

  // 3. Arabic RTL zoom controls check
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok((uiAr.getByTestId('ge-cross-section-zoom-in-btn').getAttribute('aria-label') || '').includes('تكبير'));
  assert.ok((uiAr.getByTestId('ge-cross-section-zoom-reset-btn').getAttribute('aria-label') || '').includes('إعادة ضبط'));
  cleanup();
});

test('Material thickness vs. exposure trend plot in #ge-exposure-calculator-app provides a Save Chart button that exports PNG for inspection dossiers', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const appRoot = ui.getByTestId('ge-exposure-calculator-app');
  const trendChart = ui.getByTestId('ge-quick-units-d3-trend-chart');
  assert.ok(appRoot.contains(trendChart));

  const saveChartBtn = ui.getByTestId('ge-quick-units-d3-save-chart-btn') as HTMLButtonElement;
  assert.ok(saveChartBtn.textContent?.includes('Save Chart'));

  // Change isotope and technique to confirm exported dossier reflects live chart configuration
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  fireEvent.change(ui.getByTestId('ge-select-technique'), { target: { value: 'swsi_plate' } });
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-scale-toggle'));

  const trendSvg = ui.getByTestId('ge-quick-units-d3-trend-svg') as unknown as SVGSVGElement;
  const exportSvgMarkup = buildThicknessTrendChartExportSvg(trendSvg, {
    title: 'Material Thickness vs. Exposure Time Trend',
    subtitle: 'Co · CO60 · SWSI_PLATE · Carbon Steel',
    activeReadout: '19.0 mm -> 2m 15s (135.0s)',
    scaleLabel: 'Scale: Log',
    exportedDate: '2026-12-03',
    filename: 'ge-thickness-exposure-chart-co60-swsi_plate-2026-12-03.png'
  });

  assert.ok(exportSvgMarkup.includes('xmlns="http://www.w3.org/2000/svg"'));
  assert.ok(exportSvgMarkup.includes('width="1440" height="548"'));
  assert.ok(exportSvgMarkup.includes('RT Inspection Dossier · 2026-12-03'));
  assert.ok(exportSvgMarkup.includes('Co · CO60 · SWSI_PLATE · Carbon Steel · Scale: Log'));
  assert.ok(!exportSvgMarkup.includes('stroke="currentColor"'), 'Expected currentColor strokes normalized for standalone PNG rendering');
  assert.ok(exportSvgMarkup.includes('ge-quick-units-d3-trend-line'));

  // Mock Canvas 2D context, Image loader, Blob URLs, and anchor click for PNG export verification
  const CanvasProto = dom.window.HTMLCanvasElement.prototype;
  const origGetContext = CanvasProto.getContext;
  const origToBlob = CanvasProto.toBlob;
  const origImage = globalThis.Image;
  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origRevokeObjectURL = globalThis.URL.revokeObjectURL;
  const origAppendChild = document.body.appendChild.bind(document.body);

  let drewSvgImage = false;
  let capturedSvgText = '';
  let capturedPngBlob: Blob | null = null;
  let clickedDownloadFilename = '';
  let clickedDownloadHref = '';

  try {
    CanvasProto.getContext = function () {
      return {
        fillStyle: '#ffffff',
        fillRect: () => {},
        drawImage: () => {
          drewSvgImage = true;
        }
      } as unknown as CanvasRenderingContext2D;
    } as typeof CanvasProto.getContext;

    CanvasProto.toBlob = function (callback) {
      callback(new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])], { type: 'image/png' }));
    };

    class MockChartImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      private _src = '';
      set src(val: string) {
        this._src = val;
        setTimeout(() => this.onload?.(), 0);
      }
      get src() {
        return this._src;
      }
    }
    globalThis.Image = MockChartImage as unknown as typeof Image;

    globalThis.URL.createObjectURL = ((blob: Blob) => {
      if (blob.type.includes('image/svg+xml')) {
        void blob.text().then((txt) => {
          capturedSvgText = txt;
        });
        return 'blob:mock-chart-svg';
      }
      if (blob.type === 'image/png') {
        capturedPngBlob = blob;
        return 'blob:mock-chart-png';
      }
      return 'blob:mock-other';
    }) as typeof URL.createObjectURL;
    globalThis.URL.revokeObjectURL = () => {};

    document.body.appendChild = ((node: Node) => {
      if (node instanceof dom.window.HTMLAnchorElement) {
        clickedDownloadFilename = node.getAttribute('download') || '';
        clickedDownloadHref = node.getAttribute('href') || '';
      }
      return origAppendChild(node);
    }) as typeof document.body.appendChild;

    fireEvent.click(saveChartBtn);

    await waitFor(() => {
      assert.ok(saveChartBtn.textContent?.includes('Chart Saved'));
    });

    assert.equal(drewSvgImage, true);
    assert.ok(capturedSvgText.includes('CO60') && capturedSvgText.includes('Scale: Log'));
    assert.ok(capturedPngBlob !== null);
    assert.equal((capturedPngBlob as Blob).type, 'image/png');
    assert.equal(clickedDownloadHref, 'blob:mock-chart-png');
    assert.match(clickedDownloadFilename, /^ge-thickness-exposure-chart-co60-swsi_plate-\d{4}-\d{2}-\d{2}\.png$/);

    cleanup();

    // Verify Arabic RTL Save Chart button label & saved confirmation
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const arSaveBtn = uiAr.getByTestId('ge-quick-units-d3-save-chart-btn');
    assert.ok(arSaveBtn.textContent?.includes('حفظ المخطط'));
    fireEvent.click(arSaveBtn);
    await waitFor(() => {
      assert.ok(arSaveBtn.textContent?.includes('تم حفظ المخطط'));
    });
    cleanup();
  } finally {
    CanvasProto.getContext = origGetContext;
    CanvasProto.toBlob = origToBlob;
    globalThis.Image = origImage;
    globalThis.URL.createObjectURL = origCreateObjectURL;
    globalThis.URL.revokeObjectURL = origRevokeObjectURL;
    document.body.appendChild = origAppendChild;
  }
});

test('Characteristic Curves D3 chart and Isotope Decay chart in #ge-exposure-calculator-app compute live multi-film curves and export PNG dossiers', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  // 1. Live Multi-Film Characteristic Curves D3 chart
  const charCard = ui.getByTestId('ge-characteristic-curves-card');
  assert.ok(charCard);
  const d4PathInitial = ui.getByTestId('ge-char-curves-path-d4').getAttribute('d') ?? '';
  const d5PathInitial = ui.getByTestId('ge-char-curves-path-d5').getAttribute('d') ?? '';
  const d7PathInitial = ui.getByTestId('ge-char-curves-path-d7').getAttribute('d') ?? '';
  assert.ok(d4PathInitial.startsWith('M') && d4PathInitial.includes('C'));
  assert.notEqual(d4PathInitial, d7PathInitial);
  assert.notEqual(d5PathInitial, d7PathInitial);

  // Changing source recalculates curves reactively
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  const d7PathCo60 = ui.getByTestId('ge-char-curves-path-d7').getAttribute('d') ?? '';
  assert.notEqual(d7PathCo60, d7PathInitial);

  // Clicking a film legend button updates the active Structurix film
  fireEvent.click(ui.getByTestId('ge-char-curves-film-btn-d4'));
  assert.equal((ui.getByTestId('ge-select-film') as HTMLSelectElement).value, 'd4');

  // Hovering updates multi-film comparative readout
  fireEvent.mouseEnter(ui.getByTestId('ge-char-curves-hover-band-8'));
  assert.ok(ui.getByTestId('ge-char-curves-hover-readout').textContent?.includes('Compare @'));

  // Scale toggle switches between Log and Linear
  const scaleToggle = ui.getByTestId('ge-char-curves-scale-toggle');
  assert.ok(scaleToggle.textContent?.includes('Scale: Log'));
  fireEvent.click(scaleToggle);
  assert.ok(scaleToggle.textContent?.includes('Scale: Linear'));

  // 2. Mock Canvas + Image + URL + Anchor to verify Save Chart PNG on BOTH Characteristic Curves and Isotope Decay charts
  const CanvasProto = dom.window.HTMLCanvasElement.prototype;
  const origGetContext = CanvasProto.getContext;
  const origToBlob = CanvasProto.toBlob;
  const origImage = globalThis.Image;
  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origRevokeObjectURL = globalThis.URL.revokeObjectURL;
  const origAppendChild = document.body.appendChild.bind(document.body);

  const downloadedFilenames: string[] = [];

  try {
    CanvasProto.getContext = function () {
      return {
        fillStyle: '#ffffff',
        fillRect: () => {},
        drawImage: () => {}
      } as unknown as CanvasRenderingContext2D;
    } as typeof CanvasProto.getContext;

    CanvasProto.toBlob = function (callback) {
      callback(new Blob([new Uint8Array([137, 80, 78, 71])], { type: 'image/png' }));
    };

    class MockPngImage {
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;
      set src(_val: string) {
        setTimeout(() => this.onload?.(), 0);
      }
    }
    globalThis.Image = MockPngImage as unknown as typeof Image;

    globalThis.URL.createObjectURL = ((blob: Blob) =>
      blob.type === 'image/png' ? 'blob:mock-dossier-png' : 'blob:mock-dossier-svg') as typeof URL.createObjectURL;
    globalThis.URL.revokeObjectURL = () => {};

    document.body.appendChild = ((node: Node) => {
      if (node instanceof dom.window.HTMLAnchorElement) {
        const fname = node.getAttribute('download') || '';
        if (fname) downloadedFilenames.push(fname);
      }
      return origAppendChild(node);
    }) as typeof document.body.appendChild;

    // Export Characteristic Curves PNG
    const charSaveBtn = ui.getByTestId('ge-char-curves-save-chart-btn');
    fireEvent.click(charSaveBtn);
    await waitFor(() => {
      assert.ok(charSaveBtn.textContent?.includes('Chart Saved'));
    });

    // Export Isotope Decay Curve PNG
    const decaySaveBtn = ui.getByTestId('isotope-decay-save-chart-btn');
    fireEvent.click(decaySaveBtn);
    await waitFor(() => {
      assert.ok(decaySaveBtn.textContent?.includes('Chart Saved'));
    });

    assert.ok(
      downloadedFilenames.some((name) => /^ge-characteristic-curves-co60-d4-\d{4}-\d{2}-\d{2}\.png$/.test(name)),
      `Expected characteristic curves PNG download, got ${JSON.stringify(downloadedFilenames)}`
    );
    assert.ok(
      downloadedFilenames.some((name) => /^ge-isotope-decay-chart-co60-/.test(name) && name.endsWith('.png')),
      `Expected isotope decay PNG download, got ${JSON.stringify(downloadedFilenames)}`
    );

    cleanup();

    // Arabic localization check
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    assert.ok(uiAr.getByTestId('ge-char-curves-save-chart-btn').textContent?.includes('حفظ المخطط'));
    assert.ok(uiAr.getByTestId('isotope-decay-save-chart-btn').textContent?.includes('حفظ المخطط'));
    cleanup();
  } finally {
    CanvasProto.getContext = origGetContext;
    CanvasProto.toBlob = origToBlob;
    globalThis.Image = origImage;
    globalThis.URL.createObjectURL = origCreateObjectURL;
    globalThis.URL.revokeObjectURL = origRevokeObjectURL;
    document.body.appendChild = origAppendChild;
  }
});

test('GeRadiographicExposureTimeApp supports Space to start/pause timer and Arrow keys to increment/decrement material thickness', () => {
  localStorage.removeItem('ge_app_unit_system');
  const ui = render(<GeRadiographicExposureTimeApp language="en" initialThicknessMm={12.0} initialSfdCm={70} />);

  const appRoot = ui.getByTestId('ge-exposure-calculator-app');
  const thicknessInput = ui.getByTestId('ge-thickness-number-input') as HTMLInputElement;
  assert.equal(thicknessInput.value, '12');

  // 1. Space on app root starts the exposure timer, then pauses it
  assert.ok(ui.getByTestId('ge-timer-start-btn'));
  fireEvent.keyDown(appRoot, { key: ' ', code: 'Space' });
  assert.ok(ui.getByTestId('ge-timer-pause-btn'), 'Space must start the exposure timer');
  assert.ok(ui.getByTestId('ge-shortcut-feedback').textContent?.includes('Exposure Started'));

  fireEvent.keyDown(appRoot, { key: ' ', code: 'Space' });
  assert.ok(ui.getByTestId('ge-timer-start-btn'), 'Second Space press must pause the exposure timer');
  assert.ok(ui.getByTestId('ge-shortcut-feedback').textContent?.includes('Timer Paused'));

  // 2. R resets the timer
  fireEvent.keyDown(appRoot, { key: 'r' });
  assert.ok(ui.getByTestId('ge-shortcut-feedback').textContent?.includes('Timer Reset'));

  // 3. ArrowUp / ArrowRight increment and ArrowDown / ArrowLeft decrement material thickness (Metric ±0.5 mm, Shift = ±2.0 mm)
  fireEvent.keyDown(appRoot, { key: 'ArrowUp' });
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12.5');

  fireEvent.keyDown(appRoot, { key: 'ArrowRight', shiftKey: true });
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '14.5');

  fireEvent.keyDown(appRoot, { key: 'ArrowDown' });
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '14');

  fireEvent.keyDown(appRoot, { key: 'ArrowLeft', shiftKey: true });
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12');

  // 4. ArrowUp / ArrowDown directly on the thickness number input also step thickness cleanly
  fireEvent.keyDown(thicknessInput, { key: 'ArrowUp' });
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12.5');
  fireEvent.keyDown(thicknessInput, { key: 'ArrowDown' });
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12');

  // 5. Space inside thickness number input must NOT hijack typing or toggle timer
  fireEvent.keyDown(thicknessInput, { key: ' ', code: 'Space' });
  assert.ok(ui.getByTestId('ge-timer-start-btn'), 'Space inside number input must not start timer');

  // 6. Toggle Imperial via 'U' shortcut and verify ArrowUp steps by 0.025 in
  fireEvent.keyDown(appRoot, { key: 'u' });
  const impInput = ui.getByTestId('ge-thickness-imperial-input') as HTMLInputElement;
  assert.equal(impInput.value, '0.472');
  fireEvent.keyDown(impInput, { key: 'ArrowUp' });
  assert.equal((ui.getByTestId('ge-thickness-imperial-input') as HTMLInputElement).value, '0.497');

  // 7. Toggle Keyboard Shortcuts Legend with '?' (verify '/' listed) and close with 'Escape'
  assert.equal(ui.queryByTestId('ge-keyboard-shortcuts-panel'), null);
  fireEvent.keyDown(appRoot, { key: '?' });
  assert.ok(ui.getByTestId('ge-keyboard-shortcuts-panel'));
  assert.ok(ui.getByTestId('ge-keyboard-shortcuts-panel').textContent?.includes('Focus preset search input'));
  fireEvent.keyDown(appRoot, { key: 'Escape' });
  assert.equal(ui.queryByTestId('ge-keyboard-shortcuts-panel'), null);

  // 8. Pressing '/' focuses the preset search input, and does NOT steal focus while typing in another text input
  const searchInput = ui.getByTestId('ge-preset-search-input') as HTMLInputElement;
  const newCatInput = ui.getByTestId('ge-new-category-name-input') as HTMLInputElement;
  assert.ok(ui.getByTestId('ge-preset-search-shortcut-badge'));
  newCatInput.focus();
  fireEvent.keyDown(newCatInput, { key: '/' });
  assert.equal(document.activeElement, newCatInput, 'Pressing / inside a text input must not jump focus away');

  appRoot.focus();
  fireEvent.keyDown(appRoot, { key: '/' });
  assert.equal(document.activeElement, searchInput, 'Pressing / must focus ge-preset-search-input');
  assert.ok(ui.getByTestId('ge-shortcut-feedback').textContent?.includes('Preset Search Focused'));

  // 9. Inline shortcut hints exist in both EN and AR
  assert.ok(ui.getByTestId('ge-timer-shortcut-hint'));
  assert.ok(ui.getByTestId('ge-thickness-shortcut-hint'));
  cleanup();

  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-keyboard-shortcuts-toggle').textContent?.includes('اختصارات'));
  fireEvent.click(uiAr.getByTestId('ge-keyboard-shortcuts-toggle'));
  assert.ok(uiAr.getByTestId('ge-keyboard-shortcuts-panel').textContent?.includes('اختصارات لوحة المفاتيح'));
  assert.ok(uiAr.getByTestId('ge-keyboard-shortcuts-panel').textContent?.includes('التركيز على حقل البحث في النماذج'));
});

test('Users can create, rename, filter, export, and delete custom exposure preset categories beyond defaults', () => {
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);

  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.ok(ui.getByTestId('ge-custom-categories-manager'));
  assert.equal(ui.getByTestId('ge-custom-categories-count').textContent, '0');
  assert.ok(ui.getByTestId('ge-create-category-btn').textContent?.includes('Add New Category'));
  assert.ok(ui.getByTestId('ge-create-category-form').textContent?.includes('Color Tag:'));
  const colorGrid = ui.getByTestId('ge-new-category-color-grid');
  assert.ok(colorGrid.className.includes('grid'));
  for (const label of ['Amber', 'Sky', 'Emerald', 'Violet', 'Rose']) {
    assert.ok(colorGrid.textContent?.includes(label));
  }

  // 1. Validation: empty and duplicate default category name rejected
  fireEvent.click(ui.getByTestId('ge-create-category-btn'));
  assert.equal(ui.getByTestId('ge-category-feedback').getAttribute('role'), 'alert');

  const newCatInput = ui.getByTestId('ge-new-category-name-input') as HTMLInputElement;
  fireEvent.change(newCatInput, { target: { value: 'Pipe' } });
  fireEvent.click(ui.getByTestId('ge-create-category-btn'));
  assert.ok(ui.getByTestId('ge-category-feedback').textContent?.includes('already exists'));

  // 2. Create a custom category ("Offshore Risers", violet badge) via color swatch grid
  fireEvent.click(ui.getByTestId('ge-new-category-color-violet'));
  assert.equal(
    ui.getByTestId('ge-new-category-color-violet').getAttribute('aria-pressed'),
    'true'
  );
  assert.equal(
    ui.getByTestId('ge-new-category-badge-preview').getAttribute('data-category-color'),
    'violet'
  );
  fireEvent.change(newCatInput, { target: { value: 'Offshore Risers' } });
  assert.ok(ui.getByTestId('ge-new-category-badge-preview').textContent?.includes('Offshore Risers'));
  fireEvent.click(ui.getByTestId('ge-create-category-btn'));

  assert.equal(ui.getByTestId('ge-custom-categories-count').textContent, '1');
  const savedCats = readCustomPresetCategoriesFromStorage();
  assert.equal(savedCats.length, 1);
  const riserCat = savedCats[0];
  assert.equal(riserCat.labelEn, 'Offshore Risers');
  assert.equal(riserCat.color, 'violet');

  // New category is automatically selected in the Save Preset category dropdown
  const categorySelect = ui.getByTestId('ge-custom-preset-category-select') as HTMLSelectElement;
  assert.equal(categorySelect.value, riserCat.id);

  // 3. Save multiple presets assigned to the new custom category and verify color badge applies to all
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), {
    target: { value: 'Riser Weld 24in' },
  });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), {
    target: { value: 'Riser Flange 16in' },
  });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  const storedPresets = readCustomUserPresetsFromStorage();
  const savedPreset = storedPresets.find((p) => p.name === 'Riser Weld 24in')!;
  const savedPreset2 = storedPresets.find((p) => p.name === 'Riser Flange 16in')!;
  assert.ok(savedPreset);
  assert.ok(savedPreset2);
  assert.equal(savedPreset.category, riserCat.id);
  assert.equal(savedPreset2.category, riserCat.id);

  const badge1 = ui.getByTestId(`ge-custom-preset-category-badge-${savedPreset.id}`);
  const badge2 = ui.getByTestId(`ge-custom-preset-category-badge-${savedPreset2.id}`);
  assert.equal(badge1.textContent, 'Offshore Risers');
  assert.equal(badge2.textContent, 'Offshore Risers');
  assert.equal(badge1.getAttribute('data-category-color'), 'violet');
  assert.equal(badge2.getAttribute('data-category-color'), 'violet');
  assert.ok(badge1.className.includes('bg-violet-500/15'));
  assert.ok(badge2.className.includes('bg-violet-500/15'));
  assert.equal(ui.getByTestId(`ge-custom-category-count-${riserCat.id}`).textContent, '2');

  // 4. Filter presets using manager chip & JSON export preserves customCategories
  fireEvent.click(ui.getByTestId(`ge-custom-category-filter-btn-${riserCat.id}`));
  assert.ok(ui.queryByTestId(`ge-custom-preset-item-${savedPreset.id}`));
  assert.ok(ui.queryByTestId(`ge-custom-preset-item-${savedPreset2.id}`));

  const exported = JSON.parse(buildCustomPresetsJson(storedPresets, '2026-12-04T16:30:00.000Z'));
  assert.equal(exported.presets[0].category, riserCat.id);
  assert.equal(exported.customCategories?.[0]?.labelEn, 'Offshore Risers');

  // 5. Remount persists both the custom category and the categorized preset
  cleanup();
  const uiRemounted = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal(uiRemounted.getByTestId('ge-custom-categories-count').textContent, '1');
  assert.equal(
    uiRemounted.getByTestId(`ge-custom-preset-category-badge-${savedPreset.id}`).textContent,
    'Offshore Risers'
  );

  // 6. Rename custom category inline
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-category-rename-${riserCat.id}`));
  fireEvent.change(uiRemounted.getByTestId(`ge-custom-category-rename-input-${riserCat.id}`), {
    target: { value: 'Subsea Risers' },
  });
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-category-rename-confirm-${riserCat.id}`));
  assert.equal(
    uiRemounted.getByTestId(`ge-custom-preset-category-badge-${savedPreset.id}`).textContent,
    'Subsea Risers'
  );

  // 7. Delete custom category safely moves its presets to Other / General
  fireEvent.click(uiRemounted.getByTestId(`ge-custom-category-delete-${riserCat.id}`));
  assert.equal(uiRemounted.getByTestId('ge-custom-categories-count').textContent, '0');
  assert.equal(
    uiRemounted.getByTestId(`ge-custom-preset-category-badge-${savedPreset.id}`).textContent,
    'Other / General'
  );

  // 8. Collapse/expand manager via toggle & quick-open button + Arabic RTL smoke check
  fireEvent.click(uiRemounted.getByTestId('ge-manage-categories-toggle'));
  assert.equal(uiRemounted.queryByTestId('ge-create-category-form'), null);
  fireEvent.click(uiRemounted.getByTestId('ge-open-new-category-btn'));
  assert.ok(uiRemounted.getByTestId('ge-create-category-form'));
  cleanup();

  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(
    uiAr.getByTestId('ge-custom-categories-manager').textContent?.includes('إدارة فئات النماذج المخصصة')
  );
  assert.ok(uiAr.getByTestId('ge-create-category-btn').textContent?.includes('إضافة فئة جديدة'));
  assert.ok(uiAr.getByTestId('ge-create-category-form').textContent?.includes('لون الشارة:'));
  cleanup();
});

test('Batch Export All Presets button: disabled when empty, exports all saved presets across categories even when filtered (EN & AR)', async () => {
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  fireEvent.click(ui.getByTestId('ge-unit-toggle-metric'));

  const batchBtn = ui.getByTestId('ge-custom-presets-batch-export-btn') as HTMLButtonElement;
  assert.equal(batchBtn.disabled, true);
  assert.ok(batchBtn.textContent?.includes('Batch Export All Presets'));
  assert.equal(ui.queryByTestId('ge-custom-presets-batch-export-count'), null);

  // Create a custom category
  fireEvent.change(ui.getByTestId('ge-new-category-name-input'), {
    target: { value: 'Subsea Flowlines' },
  });
  fireEvent.click(ui.getByTestId('ge-create-category-btn'));
  const customCat = readCustomPresetCategoriesFromStorage()[0];
  assert.ok(customCat);

  // Save Preset 1 in the custom category
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'stainless_steel' } });
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '22' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-category-select'), {
    target: { value: customCat.id },
  });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), {
    target: { value: 'Flowline Weld A' },
  });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  // Save Preset 2 in a built-in category ('welds')
  fireEvent.change(ui.getByTestId('ge-select-material'), { target: { value: 'carbon_steel' } });
  fireEvent.change(ui.getByTestId('ge-thickness-number-input'), { target: { value: '14' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-category-select'), {
    target: { value: 'pipe' },
  });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), {
    target: { value: 'Pipe Butt Weld B' },
  });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  assert.equal(batchBtn.disabled, false);
  assert.equal(ui.getByTestId('ge-custom-presets-batch-export-count').textContent, '2');

  // Filter down to only 'pipe' so Flowline Weld A is hidden in the list
  fireEvent.change(ui.getByTestId('ge-custom-preset-filter-category-select'), {
    target: { value: 'pipe' },
  });

  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origRevokeObjectURL = globalThis.URL.revokeObjectURL;
  const origCreateElement = document.createElement.bind(document);

  let capturedBlob: Blob | null = null;
  let downloadedFilename: string | null = null;
  let revokedUrl: string | null = null;

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlob = obj;
    return 'blob:mock-batch-export-json-url';
  }) as any;
  globalThis.URL.revokeObjectURL = ((url: string) => {
    revokedUrl = url;
  }) as any;

  (document as any).createElement = (tagName: string, options?: any) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      const origSetAttr = el.setAttribute.bind(el);
      el.setAttribute = (name: string, value: string) => {
        if (name === 'download') {
          downloadedFilename = value;
        }
        return origSetAttr(name, value);
      };
      el.click = () => {};
    }
    return el;
  };

  try {
    fireEvent.click(batchBtn);
    assert.match(
      downloadedFilename ?? '',
      /^ge-all-presets-batch-\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z\.json$/
    );
    assert.ok(capturedBlob);
    assert.equal(revokedUrl, 'blob:mock-batch-export-json-url');

    const parsed = JSON.parse(await (capturedBlob as Blob).text());
    assert.equal(parsed.schemaVersion, '1.0');
    assert.equal(parsed.exportFormat, 'insco-ge-custom-presets-json');
    assert.equal(parsed.presetCount, 2);
    assert.equal(parsed.presets.length, 2);
    assert.ok(parsed.presets.some((p: any) => p.name === 'Flowline Weld A' && p.category === customCat.id));
    assert.ok(parsed.presets.some((p: any) => p.name === 'Pipe Butt Weld B' && p.category === 'pipe'));
    assert.equal(parsed.customCategories?.length, 1);
    assert.equal(parsed.customCategories?.[0]?.labelEn, 'Subsea Flowlines');

    const feedback = ui.getByTestId('ge-custom-preset-feedback');
    assert.equal(feedback.getAttribute('role'), 'status');
    assert.ok(feedback.textContent?.includes('Batch exported all 2 saved presets'));

    cleanup();
    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const arBatchBtn = uiAr.getByTestId('ge-custom-presets-batch-export-btn') as HTMLButtonElement;
    assert.equal(arBatchBtn.disabled, false);
    assert.ok(arBatchBtn.textContent?.includes('تصدير كل النماذج دفعة واحدة'));
    fireEvent.click(arBatchBtn);
    assert.ok(
      uiAr.getByTestId('ge-custom-preset-feedback').textContent?.includes('تم تصدير جميع النماذج المحفوظة (2)')
    );
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    globalThis.URL.revokeObjectURL = origRevokeObjectURL;
    (document as any).createElement = origCreateElement;
  }

  cleanup();
});

test('Persistent industry preset search filter: dynamically filters by name, source type, or category keywords and persists across remounts', () => {
  localStorage.removeItem(GE_PRESET_SEARCH_STORAGE_KEY);
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);

  const searchInput = ui.getByTestId('ge-preset-search-input') as HTMLInputElement;
  assert.equal(searchInput.value, '');
  assert.equal(ui.queryByTestId('ge-preset-search-match-count'), null);

  // 1. Multi-token filter matching category + source type ('Pipe Ir-192')
  fireEvent.change(searchInput, { target: { value: 'Pipe Ir-192' } });
  assert.equal(readPresetSearchQueryFromStorage(), 'Pipe Ir-192');
  assert.ok(ui.getByTestId('preset-pipe-2in'));
  assert.ok(ui.getByTestId('preset-pipe-6in'));
  assert.equal(ui.queryByTestId('preset-plate-se75'), null);
  assert.equal(ui.queryByTestId('preset-vessel-co60'), null);
  assert.ok(ui.getByTestId('ge-preset-search-match-count').textContent?.includes('2/5 matches'));

  // 2. Category keyword filter ('Plate') across tabs
  fireEvent.change(searchInput, { target: { value: 'Plate' } });
  assert.ok(ui.getByTestId('preset-plate-se75'));
  assert.equal(ui.queryByTestId('preset-pipe-2in'), null);
  assert.ok(ui.getByTestId('ge-preset-search-match-count').textContent?.includes('1/5 match'));

  // 3. Source type filter ('Co-60') persists across component remount
  fireEvent.change(searchInput, { target: { value: 'Co-60' } });
  assert.equal(localStorage.getItem(GE_PRESET_SEARCH_STORAGE_KEY), 'Co-60');
  cleanup();

  const uiRemounted = render(<GeRadiographicExposureTimeApp language="en" />);
  const remountedSearch = uiRemounted.getByTestId('ge-preset-search-input') as HTMLInputElement;
  assert.equal(remountedSearch.value, 'Co-60');
  assert.ok(uiRemounted.getByTestId('preset-vessel-co60'));
  assert.equal(uiRemounted.queryByTestId('preset-pipe-2in'), null);
  assert.ok(uiRemounted.getByTestId('ge-preset-search-match-count').textContent?.includes('1/5 match'));

  // 4. Clearing search removes persisted key from localStorage
  fireEvent.click(uiRemounted.getByTestId('ge-preset-search-clear'));
  assert.equal(remountedSearch.value, '');
  assert.equal(localStorage.getItem(GE_PRESET_SEARCH_STORAGE_KEY), null);
  assert.equal(uiRemounted.queryByTestId('ge-preset-search-match-count'), null);
  cleanup();

  // 5. Arabic category keyword search ('ألواح') dynamically updates matches and badge
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  const searchAr = uiAr.getByTestId('ge-preset-search-input') as HTMLInputElement;
  fireEvent.change(searchAr, { target: { value: 'ألواح' } });
  assert.ok(uiAr.getByTestId('preset-plate-se75'));
  assert.equal(uiAr.queryByTestId('preset-pipe-2in'), null);
  assert.ok(uiAr.getByTestId('ge-preset-search-match-count').textContent?.includes('1/5 مطابق'));
  cleanup();
});

test('Category sorting dropdown orders categories by Name or Date Created and persists choice (EN & AR)', () => {
  localStorage.removeItem(GE_CATEGORY_SORT_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);

  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const sortSelect = ui.getByTestId('ge-categories-sort-select') as HTMLSelectElement;
  assert.equal(sortSelect.value, 'date_asc');

  // Create two custom categories in reverse alphabetical order: Zebra first, Alpha second
  const nameInput = ui.getByTestId('ge-new-category-name-input') as HTMLInputElement;
  fireEvent.change(nameInput, { target: { value: 'Zebra Risers' } });
  fireEvent.click(ui.getByTestId('ge-create-category-btn'));
  fireEvent.change(nameInput, { target: { value: 'Alpha Pipelines' } });
  fireEvent.click(ui.getByTestId('ge-create-category-btn'));

  const getManagerIds = (root: ReturnType<typeof render>) =>
    Array.from(root.getByTestId('ge-categories-manager-list').children).map((el) =>
      el.getAttribute('data-testid')?.replace('ge-custom-category-item-', '')
    );

  const savedCats = readCustomPresetCategoriesFromStorage();
  const zebraId = savedCats.find((c) => c.labelEn === 'Zebra Risers')!.id;
  const alphaId = savedCats.find((c) => c.labelEn === 'Alpha Pipelines')!.id;

  // 1. Default date_asc: built-ins first, then Zebra (older), then Alpha (newer)
  const dateAscOrder = getManagerIds(ui);
  assert.ok(dateAscOrder.indexOf(zebraId) < dateAscOrder.indexOf(alphaId));
  assert.ok(dateAscOrder.indexOf('pipe') < dateAscOrder.indexOf(zebraId));

  // 2. Date Created (Newest First): Alpha (newest) -> Zebra (older) -> built-ins
  fireEvent.change(sortSelect, { target: { value: 'date_desc' } });
  assert.equal(readCategorySortOrderFromStorage(), 'date_desc');
  const dateDescOrder = getManagerIds(ui);
  assert.equal(dateDescOrder[0], alphaId);
  assert.equal(dateDescOrder[1], zebraId);

  // 3. Name (A-Z): Alpha first, Zebra last
  fireEvent.change(sortSelect, { target: { value: 'name_asc' } });
  const nameAscOrder = getManagerIds(ui);
  assert.equal(nameAscOrder[0], alphaId);
  assert.equal(nameAscOrder[nameAscOrder.length - 1], zebraId);

  // Save-preset dropdown options match sorted order too
  const catDropdown = ui.getByTestId('ge-custom-preset-category-select') as HTMLSelectElement;
  assert.equal(catDropdown.options[0].value, alphaId);
  assert.equal(catDropdown.options[catDropdown.options.length - 1].value, zebraId);

  // 4. Name (Z-A): Zebra first, Alpha last, persisted across remount
  fireEvent.change(sortSelect, { target: { value: 'name_desc' } });
  const nameDescOrder = getManagerIds(ui);
  assert.equal(nameDescOrder[0], zebraId);
  assert.equal(nameDescOrder[nameDescOrder.length - 1], alphaId);
  cleanup();

  const uiRemounted = render(<GeRadiographicExposureTimeApp language="en" />);
  assert.equal((uiRemounted.getByTestId('ge-categories-sort-select') as HTMLSelectElement).value, 'name_desc');
  const remountedOrder = getManagerIds(uiRemounted);
  assert.equal(remountedOrder[0], zebraId);
  assert.equal(remountedOrder[remountedOrder.length - 1], alphaId);
  cleanup();

  // 5. Arabic localization check
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  const arSort = uiAr.getByTestId('ge-categories-sort-select') as HTMLSelectElement;
  const arTexts = Array.from(arSort.options).map((o) => o.textContent ?? '');
  assert.ok(arTexts.some((t) => t.includes('الاسم')));
  assert.ok(arTexts.some((t) => t.includes('تاريخ الإنشاء')));
  assert.ok(arTexts.some((t) => t.includes('مستوى التعقيد')));
  cleanup();
});

test('Sorting by Complexity (Basic to Advanced) updates sortPresetCategories and .ge-custom-preset-item-* layout elements reorder smoothly', () => {
  localStorage.removeItem(GE_CATEGORY_SORT_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESETS_STORAGE_KEY);
  localStorage.removeItem(GE_CUSTOM_PRESET_CATEGORIES_STORAGE_KEY);

  // 1. Direct unit check on sortPresetCategories with complexity_asc
  const customCategories = [
    { id: 'cat-adv', labelEn: 'Heavy Co-60', labelAr: 'كوبالت ثقيل', isCustom: true, complexity: 'advanced' as const },
    { id: 'cat-basic', labelEn: 'Thin Aluminum', labelAr: 'ألومنيوم رقيق', isCustom: true, complexity: 'basic' as const },
  ];
  const sortedCats = sortPresetCategories(
    [...GE_CUSTOM_PRESET_CATEGORIES, ...customCategories],
    'complexity_asc',
    false
  );
  const idxOf = (id: string) => sortedCats.findIndex((c) => c.id === id);
  // Basic categories (plate, xray, cat-basic) must come before mixed (pipe, other) and advanced (vessel, cat-adv)
  assert.ok(idxOf('plate') < idxOf('pipe'));
  assert.ok(idxOf('cat-basic') < idxOf('pipe'));
  assert.ok(idxOf('xray') < idxOf('vessel'));
  assert.ok(idxOf('pipe') < idxOf('vessel'));
  assert.ok(idxOf('pipe') < idxOf('cat-adv'));

  // 2. UI integration check: create presets of varying complexity/name/category and verify sort + .ge-custom-preset-item-* class + layout animation
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  fireEvent.click(ui.getByTestId('ge-unit-toggle-metric'));

  const sortSelect = ui.getByTestId('ge-categories-sort-select') as HTMLSelectElement;
  assert.ok(
    Array.from(sortSelect.options).some(
      (opt) => opt.value === 'complexity_asc' && opt.textContent?.includes('Complexity (Basic → Advanced)')
    )
  );

  // Save an Advanced preset first (Co-60 vessel, 65mm -> Advanced) named 'Z-Vessel Co60'
  fireEvent.click(ui.getByTestId('ge-preset-tab-vessel'));
  fireEvent.click(ui.getByTestId('preset-vessel-co60'));
  fireEvent.change(ui.getByTestId('ge-custom-preset-category-select'), { target: { value: 'vessel' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), { target: { value: 'Z-Vessel Co60' } });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  // Save a Basic preset second (Se-75 plate, 10mm -> Basic) named 'A-Plate Se75'
  fireEvent.click(ui.getByTestId('ge-preset-tab-plate'));
  fireEvent.click(ui.getByTestId('preset-plate-se75'));
  fireEvent.change(ui.getByTestId('ge-custom-preset-category-select'), { target: { value: 'plate' } });
  fireEvent.change(ui.getByTestId('ge-custom-preset-name-input'), { target: { value: 'A-Plate Se75' } });
  fireEvent.click(ui.getByTestId('ge-custom-preset-save-btn'));

  const stored = readCustomUserPresetsFromStorage();
  const advPreset = stored.find((p) => p.name === 'Z-Vessel Co60')!;
  const basicPreset = stored.find((p) => p.name === 'A-Plate Se75')!;
  assert.ok(advPreset && basicPreset);

  // Verify CSS selector .ge-custom-preset-item-* and Framer Motion layout flag
  const advEl = ui.container.querySelector(`.ge-custom-preset-item-${advPreset.id}`);
  const basicEl = ui.container.querySelector(`.ge-custom-preset-item-${basicPreset.id}`);
  assert.ok(advEl, 'Expected .ge-custom-preset-item-* CSS class on preset item');
  assert.ok(basicEl, 'Expected .ge-custom-preset-item-* CSS class on preset item');
  assert.equal(advEl?.getAttribute('data-layout-animated'), 'true');
  assert.equal(basicEl?.getAttribute('data-layout-animated'), 'true');

  const getPresetOrder = () =>
    Array.from(ui.container.querySelectorAll('[class*="ge-custom-preset-item-"]')).map((el) =>
      el.getAttribute('data-testid')?.replace('ge-custom-preset-item-', '')
    );

  // Switch sort order to Complexity (Basic -> Advanced): Basic preset + Basic categories move ahead of Advanced
  fireEvent.change(sortSelect, { target: { value: 'complexity_asc' } });
  assert.equal(readCategorySortOrderFromStorage(), 'complexity_asc');
  const complexityPresetOrder = getPresetOrder();
  assert.equal(complexityPresetOrder[0], basicPreset.id);
  assert.equal(complexityPresetOrder[1], advPreset.id);

  const catIdsComplexity = Array.from(ui.getByTestId('ge-categories-manager-list').children).map((el) =>
    el.getAttribute('data-testid')?.replace('ge-custom-category-item-', '')
  );
  assert.ok(catIdsComplexity.indexOf('plate') < catIdsComplexity.indexOf('vessel'));

  // Switch sort order to Name (Z-A): Z-Vessel moves before A-Plate
  fireEvent.change(sortSelect, { target: { value: 'name_desc' } });
  const nameDescPresetOrder = getPresetOrder();
  assert.equal(nameDescPresetOrder[0], advPreset.id);
  assert.equal(nameDescPresetOrder[1], basicPreset.id);

  // Filter list by category ('plate') -> only Basic preset remains
  fireEvent.change(ui.getByTestId('ge-custom-preset-filter-category-select'), {
    target: { value: 'plate' },
  });
  assert.deepEqual(getPresetOrder(), [basicPreset.id]);
  cleanup();
});

test('D3 isotope decay curve in ge-isotope-decay-d3-chart smoothly transitions its path when initial activity Ci is updated', async () => {
  const parseStartY = (dAttr: string) => {
    const match = /^M[-+]?\d+(?:\.\d+)?,([-+]?\d+(?:\.\d+)?)/.exec(dAttr);
    assert.ok(match, `Expected valid SVG M x,y path prefix, got: ${dAttr.slice(0, 40)}`);
    return Number(match[1]);
  };

  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const chartContainer = ui.getByTestId('ge-isotope-decay-d3-chart');
  const curieInput = ui.getByTestId('ge-initial-curie-input') as HTMLInputElement;
  const decayPath = ui.getByTestId('isotope-decay-path');

  assert.ok(chartContainer.contains(decayPath), 'Expected decay path inside [data-testid="ge-isotope-decay-d3-chart"]');
  assert.equal(curieInput.value, '45');

  const initialD = decayPath.getAttribute('d') || '';
  const initialStartY = parseStartY(initialD);
  assert.ok(Math.abs(initialStartY - 202.5) < 0.5, `Expected initial 45 Ci start Y ~202.5, got ${initialStartY}`);

  // Increase initial activity from 45 Ci to 120 Ci -> starts D3 path transition
  fireEvent.change(curieInput, { target: { value: '120' } });
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');

  // Wait for smooth D3 attrTween transition to finish and settle at 120 Ci geometry
  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
    },
    { timeout: 2500 }
  );

  const highCiD = decayPath.getAttribute('d') || '';
  const highCiStartY = parseStartY(highCiD);
  assert.notEqual(highCiD, initialD);
  assert.ok(
    highCiStartY < initialStartY && Math.abs(highCiStartY - 120) < 0.5,
    `Expected 120 Ci start Y ~120 (higher than ${initialStartY}), got ${highCiStartY}`
  );

  // Decrease initial activity from 120 Ci to 25 Ci -> smoothly transitions downward
  fireEvent.change(curieInput, { target: { value: '25' } });
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');

  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
    },
    { timeout: 2500 }
  );

  const lowCiD = decayPath.getAttribute('d') || '';
  const lowCiStartY = parseStartY(lowCiD);
  assert.ok(
    lowCiStartY > initialStartY && Math.abs(lowCiStartY - 224.5) < 0.5,
    `Expected 25 Ci start Y ~224.5 (lower than ${initialStartY}), got ${lowCiStartY}`
  );
  cleanup();

  // Verify prefers-reduced-motion: reduce snaps synchronously without async transition timer
  const origMatchMedia = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })) as typeof window.matchMedia;

  try {
    const uiReduced = render(<GeRadiographicExposureTimeApp language="en" />);
    const reducedPath = uiReduced.getByTestId('isotope-decay-path');
    const reducedInput = uiReduced.getByTestId('ge-initial-curie-input') as HTMLInputElement;
    const beforeReducedY = parseStartY(reducedPath.getAttribute('d') || '');

    fireEvent.change(reducedInput, { target: { value: '160' } });
    assert.equal(reducedPath.getAttribute('data-transitioning'), 'false');
    const afterReducedY = parseStartY(reducedPath.getAttribute('d') || '');
    assert.ok(afterReducedY < beforeReducedY && Math.abs(afterReducedY - 76) < 0.5);
    cleanup();
  } finally {
    window.matchMedia = origMatchMedia;
  }
});

test('D3 isotope decay curve smoothly transitions path, stroke color, and gradient when switching between isotopes', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const sourceSelect = ui.getByTestId('ge-select-source-type') as HTMLSelectElement;
  const decayPath = ui.getByTestId('isotope-decay-path');

  assert.equal(decayPath.getAttribute('data-isotope-id'), 'ir192');
  assert.equal(decayPath.getAttribute('stroke'), '#f59e0b');
  const irD = decayPath.getAttribute('d') || '';

  // Switch Ir-192 -> Se-75: starts smooth D3 transition immediately
  fireEvent.change(sourceSelect, { target: { value: 'se75' } });
  assert.equal(decayPath.getAttribute('data-isotope-id'), 'se75');
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');
  assert.notEqual(decayPath.getAttribute('d'), irD);

  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
      assert.equal(decayPath.getAttribute('stroke'), '#06b6d4');
    },
    { timeout: 2500 }
  );

  // Switch Se-75 -> Co-60: transitions stroke color to #8b5cf6
  fireEvent.change(sourceSelect, { target: { value: 'co60' } });
  assert.equal(decayPath.getAttribute('data-isotope-id'), 'co60');
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');

  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
      assert.equal(decayPath.getAttribute('stroke'), '#8b5cf6');
    },
    { timeout: 2500 }
  );

  const coD = decayPath.getAttribute('d') || '';

  // Switch Co-60 -> X-Ray (Gamma -> flat non-decaying output): morphs geometry cleanly
  fireEvent.change(sourceSelect, { target: { value: 'xray_dir' } });
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');
  assert.notEqual(decayPath.getAttribute('d'), coD);

  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
      assert.equal(decayPath.getAttribute('stroke'), '#06b6d4');
    },
    { timeout: 2500 }
  );
  cleanup();

  // Reduced-motion preference snaps isotope switches synchronously without async transition
  const origMatchMedia = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })) as typeof window.matchMedia;

  try {
    const uiReduced = render(<GeRadiographicExposureTimeApp language="en" />);
    const reducedSelect = uiReduced.getByTestId('ge-select-source-type') as HTMLSelectElement;
    const reducedPath = uiReduced.getByTestId('isotope-decay-path');

    fireEvent.change(reducedSelect, { target: { value: 'yb169' } });
    assert.equal(reducedPath.getAttribute('data-isotope-id'), 'yb169');
    assert.equal(reducedPath.getAttribute('data-transitioning'), 'false');
    assert.equal(reducedPath.getAttribute('stroke'), '#10b981');
    cleanup();
  } finally {
    window.matchMedia = origMatchMedia;
  }
});

test('IsotopeDecayCurveChart displays interactive hover tooltip with multi-isotope comparison values and edge-aware positioning', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const interactionLayer = ui.getByTestId('isotope-decay-interaction-layer');

  assert.equal(ui.queryByTestId('isotope-decay-tooltip'), null);

  // Hover on left half of the curve -> tooltip opens to the right of the crosshair
  fireEvent.mouseMove(interactionLayer, { clientX: 200, clientY: 120 });
  const leftTooltip = ui.getByTestId('isotope-decay-tooltip');
  assert.ok(leftTooltip);
  assert.ok(ui.getByTestId('isotope-decay-hover-line'));
  assert.ok(ui.getByTestId('isotope-decay-hover-hline'));
  assert.ok(ui.getByTestId('isotope-decay-hover-dot'));
  assert.ok((leftTooltip.textContent || '').includes('IR192'));
  assert.ok((leftTooltip.textContent || '').includes('Ci'));
  assert.ok((leftTooltip.textContent || '').includes('×T½'));
  assert.ok(leftTooltip.style.transform.includes('14px'));
  assert.equal(leftTooltip.style.transform.includes('calc(-100% - 14px)'), false);

  // Hover on right half of the curve -> tooltip flips to the left so it stays inside the chart
  fireEvent.mouseMove(interactionLayer, { clientX: 620, clientY: 150 });
  const rightTooltip = ui.getByTestId('isotope-decay-tooltip');
  assert.ok(rightTooltip.style.transform.includes('calc(-100% - 14px)'));

  // Enable isotope comparison curves -> tooltip & crosshair show Se-75 / Co-60 / Yb-169 at hovered day
  fireEvent.click(ui.getByTestId('isotope-decay-compare-btn'));
  const comparisonsBlock = ui.getByTestId('isotope-decay-tooltip-comparisons');
  assert.ok((comparisonsBlock.textContent || '').includes('SE75'));
  assert.ok((comparisonsBlock.textContent || '').includes('CO60'));
  assert.ok((comparisonsBlock.textContent || '').includes('YB169'));
  assert.ok(ui.getByTestId('isotope-decay-hover-compare-dot-se75'));
  assert.ok(ui.getByTestId('isotope-decay-hover-compare-dot-co60'));
  assert.ok(ui.getByTestId('isotope-decay-hover-compare-dot-yb169'));

  // Leaving the plot hides the tooltip and all crosshair indicators
  fireEvent.mouseLeave(interactionLayer);
  assert.equal(ui.queryByTestId('isotope-decay-tooltip'), null);
  assert.equal(ui.queryByTestId('isotope-decay-hover-line'), null);
  assert.equal(ui.queryByTestId('isotope-decay-hover-hline'), null);
  assert.equal(ui.queryByTestId('isotope-decay-hover-dot'), null);
});

test('#ge-quick-units-d3-trend-chart Export JSON button downloads structured trend dataset and computed D3 coordinate mapping (EN & AR)', async () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_unit_override');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const trendChart = ui.getByTestId('ge-quick-units-d3-trend-chart');
  const exportBtn = ui.getByTestId('ge-quick-units-d3-export-json-btn') as HTMLButtonElement;
  assert.ok(trendChart.contains(exportBtn));
  assert.ok(exportBtn.textContent?.includes('Export JSON'));

  // Configure non-default source, technique, log scale, and imperial units
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  fireEvent.change(ui.getByTestId('ge-select-technique'), { target: { value: 'swsi_plate' } });
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-scale-toggle'));
  fireEvent.click(ui.getByTestId('ge-quick-units-switch'));

  const origCreateObjectURL = globalThis.URL.createObjectURL;
  const origRevokeObjectURL = globalThis.URL.revokeObjectURL;
  const origCreateElement = document.createElement.bind(document);
  let capturedBlob: Blob | null = null;
  let capturedFilename = '';

  globalThis.URL.createObjectURL = ((obj: Blob) => {
    capturedBlob = obj;
    return 'blob:ge-trend-json-test';
  }) as typeof URL.createObjectURL;
  globalThis.URL.revokeObjectURL = (() => {}) as typeof URL.revokeObjectURL;
  document.createElement = ((tagName: string, options?: ElementCreationOptions) => {
    const el = origCreateElement(tagName, options);
    if (tagName.toLowerCase() === 'a') {
      el.click = () => {
        capturedFilename = el.getAttribute('download') || '';
      };
    }
    return el;
  }) as typeof document.createElement;

  try {
    fireEvent.click(exportBtn);
    assert.ok(exportBtn.textContent?.includes('JSON Exported'));
    assert.match(capturedFilename, /^ge-thickness-trend-data-co60-swsi_plate-\d{4}-\d{2}-\d{2}\.json$/);
    assert.ok(capturedBlob, 'Expected JSON Blob to be created for download');

    const jsonText = await (capturedBlob as Blob).text();
    const parsed = JSON.parse(jsonText);

    assert.equal(parsed.schemaVersion, 'ge-thickness-trend-d3-export/1.0');
    assert.equal(parsed.configuration.unitSystem, 'imperial');
    assert.equal(parsed.configuration.scaleMode, 'log');
    assert.equal(parsed.configuration.source.id, 'co60');
    assert.equal(parsed.configuration.technique.id, 'swsi_plate');
    assert.ok(typeof parsed.configuration.exposureSetup.filmId === 'string' && parsed.configuration.exposureSetup.filmId.length > 0);
    assert.ok(Number.isFinite(parsed.configuration.exposureSetup.targetOpticalDensity));

    // Verify computed coordinate mapping fields
    assert.equal(parsed.coordinateMapping.svgViewport.width, 720);
    assert.equal(parsed.coordinateMapping.svgViewport.height, 200);
    assert.equal(parsed.coordinateMapping.xScale.unit, 'in');
    assert.equal(parsed.coordinateMapping.yScale.type, 'log');
    assert.ok(parsed.coordinateMapping.svgPaths.linePath.startsWith('M'));
    assert.ok(parsed.coordinateMapping.svgPaths.areaPath.startsWith('M'));
    assert.ok(parsed.coordinateMapping.xTicks.length > 0);
    assert.ok(parsed.coordinateMapping.yTicks.length > 0);

    // Verify active operating point & 15-point dataset coordinates
    assert.ok(Number.isFinite(parsed.activeOperatingPoint.coordinates.svgX));
    assert.ok(Number.isFinite(parsed.activeOperatingPoint.coordinates.svgY));
    assert.equal(parsed.dataset.pointCount, 15);
    assert.equal(parsed.dataset.points.length, 15);
    assert.equal(parsed.dataset.points[0].index, 0);
    assert.ok(Number.isFinite(parsed.dataset.points[0].data.thicknessMm));
    assert.ok(Number.isFinite(parsed.dataset.points[0].data.exposureSeconds));
    assert.ok(Number.isFinite(parsed.dataset.points[0].coordinates.svgX));
    assert.ok(Number.isFinite(parsed.dataset.points[0].coordinates.svgY));
    assert.ok(parsed.dataset.points[0].coordinates.normX >= 0 && parsed.dataset.points[0].coordinates.normX <= 1);
    assert.ok(Array.isArray(parsed.asmeMilestones) && parsed.asmeMilestones.length > 0);
    assert.ok(parsed.asmeMilestones.some((m: { id: string }) => m.id === 'asme-50-8mm'));
  } finally {
    globalThis.URL.createObjectURL = origCreateObjectURL;
    globalThis.URL.revokeObjectURL = origRevokeObjectURL;
    document.createElement = origCreateElement;
  }

  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-quick-units-d3-export-json-btn').textContent?.includes('تصدير JSON'));
});

test('#ge-quick-units-d3-trend-chart renders interactive ASME weld thickness milestones along the trend curve (EN & AR)', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_unit_override');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const trendChart = ui.getByTestId('ge-quick-units-d3-trend-chart');

  // Default Ir-192 DWSI curve spans ~10-37.5 mm, covering 12.7 mm (1/2" Set B) and 25.4 mm (1" #10)
  const milestonesLayer = ui.getByTestId('ge-quick-units-d3-milestones-layer');
  const milestonesBar = ui.getByTestId('ge-quick-units-d3-milestones-bar');
  assert.ok(trendChart.contains(milestonesLayer));
  assert.ok(trendChart.contains(milestonesBar));
  assert.ok(milestonesBar.textContent?.includes('ASME Weld Milestones:'));

  const mQuarterInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-6-35mm');
  const mHalfInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-12-7mm');
  const mOneInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-25-4mm');
  assert.ok(mHalfInch.querySelector('.ge-d3-trend-milestone-marker'));
  const quarterPillEnter = mQuarterInch.querySelector('.ge-d3-trend-milestone-pill-enter') as SVGElement;
  const halfPillEnter = mHalfInch.querySelector('.ge-d3-trend-milestone-pill-enter') as SVGElement;
  const halfPill = mHalfInch.querySelector('.ge-d3-trend-milestone-pill') as SVGElement;
  const onePillEnter = mOneInch.querySelector('.ge-d3-trend-milestone-pill-enter') as SVGElement;
  const halfPillGlow = mHalfInch.querySelector('.ge-d3-trend-milestone-pill-glow') as SVGElement;
  const halfPillRect = mHalfInch.querySelector('.ge-d3-trend-milestone-pill-rect') as SVGElement;
  assert.ok(quarterPillEnter);
  assert.ok(halfPillEnter);
  assert.ok(halfPill);
  assert.ok(halfPillGlow);
  assert.ok(halfPillRect);
  assert.equal(quarterPillEnter.style.animationDelay, '0ms');
  assert.equal(halfPillEnter.style.animationDelay, '70ms');
  assert.equal(onePillEnter.style.animationDelay, '140ms');
  assert.ok(halfPillEnter.style.transformOrigin.includes('px'));
  assert.ok(halfPill.style.transformOrigin.includes('px'));
  assert.equal(mHalfInch.getAttribute('data-hovered'), 'false');
  assert.equal(halfPillGlow.getAttribute('data-active-glow'), 'false');

  // Initially the expandable ASME Section V Article 2 summary card is collapsed
  const summaryShell = ui.getByTestId('ge-quick-units-d3-milestone-summary-shell');
  assert.equal(summaryShell.getAttribute('data-expanded'), 'false');
  assert.equal(summaryShell.getAttribute('data-glow-active'), 'false');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-milestone-summary-card'), null);

  // Hovering a milestone activates hover zoom state, displays tooltip, AND expands the ASME Section V Article 2 summary card with border glow
  fireEvent.mouseEnter(mHalfInch);
  assert.equal(mHalfInch.getAttribute('data-hovered'), 'true');
  const milestoneTooltip = ui.getByTestId('ge-quick-units-d3-milestone-tooltip');
  assert.ok(milestoneTooltip.textContent?.includes('ASME Sec V T-276'));
  assert.ok(milestoneTooltip.textContent?.includes('12.7 mm'));
  assert.ok(milestoneTooltip.textContent?.includes('#7'));
  assert.equal(ui.queryByTestId('ge-quick-units-d3-tooltip'), null);

  assert.equal(summaryShell.getAttribute('data-expanded'), 'true');
  assert.equal(summaryShell.getAttribute('data-glow-active'), 'true');
  const summaryCard = ui.getByTestId('ge-quick-units-d3-milestone-summary-card');
  assert.equal(summaryCard.getAttribute('data-glow-active'), 'true');
  assert.equal(summaryCard.getAttribute('data-details-expanded'), 'false');
  assert.ok((summaryCard as HTMLElement).style.getPropertyValue('--milestone-glow-color'));
  assert.ok(summaryCard.textContent?.includes('ASME Section V · Article 2'));
  assert.ok(summaryCard.textContent?.includes('T-276 / T-277'));
  assert.ok(summaryCard.textContent?.includes('Table T-274.2'));
  assert.ok(summaryCard.textContent?.includes('T-282.1'));
  assert.ok(summaryCard.textContent?.includes('T-223'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-milestone-summary-ug-badge').textContent?.includes('Ug'));

  fireEvent.mouseLeave(mHalfInch);
  assert.equal(mHalfInch.getAttribute('data-hovered'), 'false');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-milestone-tooltip'), null);
  assert.equal(summaryShell.getAttribute('data-expanded'), 'false');
  assert.equal(summaryShell.getAttribute('data-glow-active'), 'false');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-milestone-summary-card'), null);

  // Hovering a milestone bar chip opens the summary card and expanding/collapsing Article 2 clauses toggles spring container state
  const halfChip = ui.getByTestId('ge-quick-units-d3-milestone-chip-asme-12-7mm');
  fireEvent.mouseEnter(halfChip);
  assert.equal(summaryShell.getAttribute('data-expanded'), 'true');
  const expandToggle = ui.getByTestId('ge-quick-units-d3-milestone-summary-toggle');
  assert.equal(expandToggle.getAttribute('aria-expanded'), 'false');
  const detailsShell = ui.getByTestId('ge-quick-units-d3-milestone-summary-details');
  assert.equal(detailsShell.getAttribute('data-details-expanded'), 'false');
  assert.equal(detailsShell.getAttribute('aria-hidden'), 'true');

  fireEvent.click(expandToggle);
  assert.equal(expandToggle.getAttribute('aria-expanded'), 'true');
  assert.equal(detailsShell.getAttribute('data-details-expanded'), 'true');
  assert.equal(detailsShell.getAttribute('aria-hidden'), 'false');
  assert.equal(
    ui.getByTestId('ge-quick-units-d3-milestone-summary-card').getAttribute('data-details-expanded'),
    'true'
  );
  assert.ok(detailsShell.textContent?.includes('T-271 Radiographic Technique'));
  assert.ok(detailsShell.textContent?.includes('T-274.2 & T-277 IQI Placement'));
  assert.ok(detailsShell.textContent?.includes('T-223 & T-282 Density'));

  // Collapse clauses back and confirm aria-hidden/state toggle cleanly
  fireEvent.click(expandToggle);
  assert.equal(expandToggle.getAttribute('aria-expanded'), 'false');
  assert.equal(detailsShell.getAttribute('data-details-expanded'), 'false');
  assert.equal(detailsShell.getAttribute('aria-hidden'), 'true');

  // Pinned summary remains open on chip mouseLeave until closed explicitly
  fireEvent.mouseLeave(halfChip);
  assert.equal(summaryShell.getAttribute('data-expanded'), 'true');
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-milestone-summary-close'));
  assert.equal(summaryShell.getAttribute('data-expanded'), 'false');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-milestone-summary-card'), null);

  // Toggling scale mode replays staggered slide-in entrance animation on header pills
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-scale-toggle'));
  const replayedHalfPillEnter = ui
    .getByTestId('ge-quick-units-d3-milestone-asme-12-7mm')
    .querySelector('.ge-d3-trend-milestone-pill-enter') as SVGElement;
  assert.notEqual(replayedHalfPillEnter, halfPillEnter);
  assert.equal(replayedHalfPillEnter.style.animationDelay, '70ms');

  // Focusing & clicking milestone applies that exact ASME thickness, marks threshold active, and enables glowing pulse aura
  fireEvent.focus(mOneInch);
  assert.equal(mOneInch.getAttribute('data-hovered'), 'true');
  assert.ok(ui.getByTestId('ge-quick-units-d3-milestone-tooltip').textContent?.includes('25.4 mm'));
  assert.equal(ui.getByTestId('ge-quick-units-d3-milestone-summary-shell').getAttribute('data-expanded'), 'true');
  fireEvent.blur(mOneInch);
  fireEvent.click(mHalfInch);
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12.7');
  assert.equal(ui.getByTestId('ge-quick-units-d3-milestone-asme-12-7mm').getAttribute('data-active-threshold'), 'true');
  assert.equal(
    ui.getByTestId('ge-quick-units-d3-milestone-asme-12-7mm').querySelector('.ge-d3-trend-milestone-pill-glow')?.getAttribute('data-active-glow'),
    'true'
  );

  // Switch to Co-60 SWSI plate -> heavy-wall ASME T-274.2 Ug thresholds (50.8, 76.2, 101.6 mm) appear
  fireEvent.change(ui.getByTestId('ge-select-source-type'), { target: { value: 'co60' } });
  fireEvent.change(ui.getByTestId('ge-select-technique'), { target: { value: 'swsi_plate' } });
  const mTwoInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-50-8mm');
  const mThreeInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-76-2mm');
  const mFourInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-101-6mm');
  assert.ok(mTwoInch && mThreeInch && mFourInch);

  fireEvent.click(ui.getByTestId('ge-quick-units-d3-milestone-chip-asme-50-8mm'));
  assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '50.8');
  assert.equal(ui.getByTestId('ge-quick-units-d3-milestone-asme-50-8mm').getAttribute('data-active-threshold'), 'true');

  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  assert.ok(uiAr.getByTestId('ge-quick-units-d3-milestones-bar').textContent?.includes('حدود لحام ASME V:'));
  fireEvent.mouseEnter(uiAr.getByTestId('ge-quick-units-d3-milestone-chip-asme-12-7mm'));
  assert.ok(uiAr.getByTestId('ge-quick-units-d3-milestone-summary-card').textContent?.includes('ASME القسم الخامس · المادة 2'));
});

test('#ge-quick-units-d3-trend-chart plays Web Audio chime on ASME milestone selection and respects mute toggle (EN & AR)', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_unit_override');
  localStorage.removeItem('ge_d3_milestone_chime_enabled');

  const createdOscillators: Array<{ type: string; freq: number; started: number; stopped: number }> = [];
  let audioCtxCreatedCount = 0;
  let audioCtxClosedCount = 0;

  const win = window as unknown as { AudioContext?: typeof AudioContext };
  const origAudioContext = win.AudioContext;

  class MockAudioContext {
    currentTime = 1.0;
    state: AudioContextState = 'running';
    destination = {} as AudioDestinationNode;

    constructor() {
      audioCtxCreatedCount += 1;
    }

    resume() {
      this.state = 'running';
      return Promise.resolve();
    }

    close() {
      this.state = 'closed';
      audioCtxClosedCount += 1;
      return Promise.resolve();
    }

    createOscillator() {
      const record = { type: 'sine', freq: 0, started: 0, stopped: 0 };
      createdOscillators.push(record);
      return {
        set type(val: OscillatorType) {
          record.type = val;
        },
        get type() {
          return record.type as OscillatorType;
        },
        frequency: {
          setValueAtTime: (val: number) => {
            record.freq = val;
          }
        },
        connect: () => {},
        start: (when = 0) => {
          record.started = when;
        },
        stop: (when = 0) => {
          record.stopped = when;
        }
      } as unknown as OscillatorNode;
    }

    createGain() {
      return {
        gain: {
          setValueAtTime: () => {},
          linearRampToValueAtTime: () => {},
          exponentialRampToValueAtTime: () => {}
        },
        connect: () => {}
      } as unknown as GainNode;
    }
  }

  win.AudioContext = MockAudioContext as unknown as typeof AudioContext;

  try {
    const ui = render(<GeRadiographicExposureTimeApp language="en" />);
    const trendChart = ui.getByTestId('ge-quick-units-d3-trend-chart');
    const chimeToggle = ui.getByTestId('ge-quick-units-d3-chime-toggle');

    assert.ok(trendChart.contains(chimeToggle));
    assert.equal(chimeToggle.getAttribute('aria-pressed'), 'true');
    assert.equal(chimeToggle.getAttribute('data-chime-enabled'), 'true');
    assert.ok(chimeToggle.textContent?.includes('Chime On'));

    // Click ASME milestone header pill -> updates thickness and triggers dual-oscillator chime
    const mHalfInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-12-7mm');
    fireEvent.click(mHalfInch);
    assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12.7');
    assert.equal(audioCtxCreatedCount, 1);
    assert.equal(createdOscillators.length, 2);
    assert.ok(createdOscillators[0].freq > 400);
    assert.ok(createdOscillators[1].freq > createdOscillators[0].freq);

    // Keyboard Enter selection on another milestone pill also chimes at a distinct pitch
    const mOneInch = ui.getByTestId('ge-quick-units-d3-milestone-asme-25-4mm');
    fireEvent.keyDown(mOneInch, { key: 'Enter' });
    assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '25.4');
    assert.equal(createdOscillators.length, 4);
    assert.notEqual(createdOscillators[2].freq, createdOscillators[0].freq);

    // Toggle mute -> updates aria-pressed, localStorage, and suppresses oscillators on milestone selection
    fireEvent.click(chimeToggle);
    assert.equal(chimeToggle.getAttribute('aria-pressed'), 'false');
    assert.equal(chimeToggle.getAttribute('data-chime-enabled'), 'false');
    assert.ok(chimeToggle.textContent?.includes('Chime Muted'));
    assert.equal(localStorage.getItem('ge_d3_milestone_chime_enabled'), 'false');

    fireEvent.click(mHalfInch);
    assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12.7');
    assert.equal(createdOscillators.length, 4);

    fireEvent.click(ui.getByTestId('ge-quick-units-d3-milestone-chip-asme-25-4mm'));
    assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '25.4');
    assert.equal(createdOscillators.length, 4);

    // Toggle back on -> plays confirmation chime and re-enables milestone chimes
    fireEvent.click(chimeToggle);
    assert.equal(chimeToggle.getAttribute('aria-pressed'), 'true');
    assert.equal(chimeToggle.getAttribute('data-chime-enabled'), 'true');
    assert.ok(chimeToggle.textContent?.includes('Chime On'));
    assert.equal(localStorage.getItem('ge_d3_milestone_chime_enabled'), 'true');
    assert.equal(createdOscillators.length, 6);

    fireEvent.keyDown(mHalfInch, { key: ' ' });
    assert.equal((ui.getByTestId('ge-thickness-number-input') as HTMLInputElement).value, '12.7');
    assert.equal(createdOscillators.length, 8);

    cleanup();
    assert.equal(audioCtxClosedCount, 1);

    const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
    const chimeToggleAr = uiAr.getByTestId('ge-quick-units-d3-chime-toggle');
    assert.ok(chimeToggleAr.textContent?.includes('تنبيه: مفعّل'));
    fireEvent.click(chimeToggleAr);
    assert.ok(chimeToggleAr.textContent?.includes('تنبيه: صامت'));
  } finally {
    cleanup();
    localStorage.removeItem('ge_d3_milestone_chime_enabled');
    win.AudioContext = origAudioContext;
  }
});

test('#ge-quick-units-d3-trend-chart opens interactive ASME Section V Article 2 modal glossary when clicking summary card requirements (EN & AR)', () => {
  localStorage.removeItem('ge_app_unit_system');
  localStorage.removeItem('ge_app_unit_override');
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const trendChart = ui.getByTestId('ge-quick-units-d3-trend-chart');

  // Hover 1/2" ASME milestone to reveal the summary card
  fireEvent.mouseEnter(ui.getByTestId('ge-quick-units-d3-milestone-asme-12-7mm'));
  const summaryCard = ui.getByTestId('ge-quick-units-d3-milestone-summary-card');
  assert.ok(summaryCard);
  assert.equal(ui.queryByTestId('ge-quick-units-d3-glossary-modal'), null);

  // Click Max Unsharpness Ug requirement -> opens modal glossary on Ug (T-274.2) and pins summary card
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-req-ug'));
  const modal = ui.getByTestId('ge-quick-units-d3-glossary-modal');
  assert.ok(trendChart.contains(modal));
  assert.equal(modal.getAttribute('role'), 'dialog');
  assert.equal(modal.getAttribute('aria-modal'), 'true');
  assert.ok(modal.textContent?.includes('Interactive ASME Section V Article 2 Glossary'));

  const detail = ui.getByTestId('ge-quick-units-d3-glossary-detail');
  assert.ok(detail.textContent?.includes('Geometric Unsharpness (Ug)'));
  assert.ok(detail.textContent?.includes('T-274.2 / Table T-274.2'));
  assert.ok(detail.textContent?.includes('Ug = (F × d) / D'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-glossary-live-context').textContent?.includes('12.7 mm'));

  // Navigate via related term chip -> switches to SFD Geometry
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-glossary-related-sfd'));
  assert.ok(detail.textContent?.includes('Source-to-Film Distance (SFD)'));
  assert.ok(detail.textContent?.includes('t2 / t1 = (SFD2 / SFD1)^2'));

  // Filter terms via search input
  const searchInput = ui.getByTestId('ge-quick-units-d3-glossary-search') as HTMLInputElement;
  fireEvent.change(searchInput, { target: { value: 'T-223' } });
  const backscatterTermBtn = ui.getByTestId('ge-quick-units-d3-glossary-term-backscatter');
  assert.equal(ui.queryByTestId('ge-quick-units-d3-glossary-term-ug'), null);
  fireEvent.click(backscatterTermBtn);
  assert.ok(detail.textContent?.includes('Backscatter Check & Lead Letter "B"'));
  assert.ok(detail.textContent?.includes('13 mm'));

  // Close with Escape key
  fireEvent.keyDown(window, { key: 'Escape' });
  assert.equal(ui.queryByTestId('ge-quick-units-d3-glossary-modal'), null);

  // Summary card stayed pinned; expand Article 2 clauses and click T-271 clause button
  assert.ok(ui.getByTestId('ge-quick-units-d3-milestone-summary-card'));
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-milestone-summary-toggle'));
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-clause-technique'));
  const modalAfterClause = ui.getByTestId('ge-quick-units-d3-glossary-modal');
  assert.ok(modalAfterClause.textContent?.includes('Radiographic Exposure Geometry (SWSI / DWSI / DWDI)'));

  // Close with close button
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-glossary-close'));
  assert.equal(ui.queryByTestId('ge-quick-units-d3-glossary-modal'), null);

  // Click Film Density requirement -> opens Density glossary entry, then close via backdrop click
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-req-density'));
  assert.ok(ui.getByTestId('ge-quick-units-d3-glossary-detail').textContent?.includes('Transmitted Optical Film Density (H&D)'));
  fireEvent.click(ui.getByTestId('ge-quick-units-d3-glossary-backdrop'));
  assert.equal(ui.queryByTestId('ge-quick-units-d3-glossary-modal'), null);

  cleanup();
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  fireEvent.mouseEnter(uiAr.getByTestId('ge-quick-units-d3-milestone-chip-asme-12-7mm'));
  fireEvent.click(uiAr.getByTestId('ge-quick-units-d3-req-iqi'));
  const modalAr = uiAr.getByTestId('ge-quick-units-d3-glossary-modal');
  assert.equal(modalAr.getAttribute('dir'), 'rtl');
  assert.ok(modalAr.textContent?.includes('القاموس التفاعلي لمتطلبات الفحص الإشعاعي'));
  assert.ok(uiAr.getByTestId('ge-quick-units-d3-glossary-detail').textContent?.includes('مؤشر جودة الصورة السلكي الأساسي (IQI)'));
});

test('IsotopeDecayCurveChart synchronizes halo, shot marker, half-life milestones, comparison curves, and quick source switcher on radioactive source switches', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const chart = ui.getByTestId('ge-isotope-decay-d3-chart');
  const decayPath = ui.getByTestId('isotope-decay-path');
  const haloPath = ui.getByTestId('isotope-decay-halo');
  const shotLine = ui.getByTestId('isotope-decay-shot-line');
  const shotDot = ui.getByTestId('isotope-decay-shot-dot');

  const getMilestone1X = () => {
    const g = ui.getByTestId('isotope-decay-halflife-1');
    return Number(g.querySelector('line')?.getAttribute('x1'));
  };

  assert.equal(haloPath.getAttribute('stroke-opacity'), '0');
  assert.equal(haloPath.getAttribute('data-transitioning'), 'false');
  const irShotX = Number(shotLine.getAttribute('x1'));
  const irShotY = Number(shotDot.getAttribute('cy'));
  const irM1X = getMilestone1X();

  // Enable comparison curves before switching source to verify shared comparison curve morphing
  fireEvent.click(ui.getByTestId('isotope-decay-compare-btn'));
  const coComparePath = ui.getByTestId('isotope-decay-compare-co60');
  const initialCoCompareD = coComparePath.getAttribute('d') || '';
  assert.ok(initialCoCompareD.startsWith('M'));

  // Switch Ir-192 -> Se-75 via quick segmented source switcher inside chart
  const switcher = ui.getByTestId('isotope-decay-source-switcher');
  assert.ok(chart.contains(switcher));
  fireEvent.click(ui.getByTestId('isotope-decay-source-se75'));

  assert.equal((ui.getByTestId('ge-select-source-type') as HTMLSelectElement).value, 'se75');
  assert.equal(ui.getByTestId('isotope-decay-source-se75').getAttribute('aria-pressed'), 'true');
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');
  assert.equal(haloPath.getAttribute('data-transitioning'), 'true');
  assert.ok(Number(haloPath.getAttribute('stroke-opacity')) > 0);
  assert.equal(shotLine.getAttribute('data-transitioning'), 'true');

  // Shot line remains strictly vertical on frame 1 and immediately starts gliding
  const seStartShotX = Number(shotLine.getAttribute('x1'));
  assert.equal(seStartShotX, Number(shotLine.getAttribute('x2')));
  assert.notEqual(seStartShotX, irShotX);
  assert.notEqual(getMilestone1X(), irM1X);

  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
      assert.equal(haloPath.getAttribute('data-transitioning'), 'false');
      assert.equal(haloPath.getAttribute('stroke-opacity'), '0');
      assert.equal(shotLine.getAttribute('data-transitioning'), 'false');
      assert.equal(decayPath.getAttribute('stroke'), '#06b6d4');
    },
    { timeout: 2500 }
  );

  // Settled Se-75 shot marker & comparison curves match updated domain
  const seFinalShotX = Number(shotLine.getAttribute('x1'));
  const seFinalShotY = Number(shotDot.getAttribute('cy'));
  assert.notEqual(seFinalShotX, seStartShotX);
  assert.ok(seFinalShotY < irShotY, 'Se-75 retains higher fraction than Ir-192 at 30d -> higher curve Y (lower SVG y)');
  assert.ok(ui.getByTestId('isotope-decay-compare-ir192'));
  assert.notEqual(ui.getByTestId('isotope-decay-compare-co60').getAttribute('d'), initialCoCompareD);

  // Switch Se-75 -> X-Ray -> Yb-169 via quick source switcher
  fireEvent.click(ui.getByTestId('isotope-decay-source-xray_dir'));
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');
  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
      assert.equal(shotLine.getAttribute('data-transitioning'), 'false');
    },
    { timeout: 2500 }
  );
  assert.equal(ui.queryByTestId('isotope-decay-halflife-1'), null);

  fireEvent.click(ui.getByTestId('isotope-decay-source-yb169'));
  assert.equal(decayPath.getAttribute('data-transitioning'), 'true');
  await waitFor(
    () => {
      assert.equal(decayPath.getAttribute('data-transitioning'), 'false');
      assert.equal(decayPath.getAttribute('stroke'), '#10b981');
    },
    { timeout: 2500 }
  );
  assert.ok(ui.getByTestId('isotope-decay-halflife-1'));
  cleanup();

  // Verify prefers-reduced-motion: reduce snaps all synchronized layers immediately
  const origMatchMedia = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })) as typeof window.matchMedia;

  try {
    const uiReduced = render(<GeRadiographicExposureTimeApp language="en" />);
    fireEvent.click(uiReduced.getByTestId('isotope-decay-source-co60'));
    assert.equal(uiReduced.getByTestId('isotope-decay-path').getAttribute('data-transitioning'), 'false');
    assert.equal(uiReduced.getByTestId('isotope-decay-halo').getAttribute('data-transitioning'), 'false');
    assert.equal(uiReduced.getByTestId('isotope-decay-halo').getAttribute('stroke-opacity'), '0');
    assert.equal(uiReduced.getByTestId('isotope-decay-shot-line').getAttribute('data-transitioning'), 'false');
    assert.equal(uiReduced.getByTestId('isotope-decay-path').getAttribute('stroke'), '#8b5cf6');
    cleanup();
  } finally {
    window.matchMedia = origMatchMedia;
  }
});

test('IsotopeDecayCurveChart glides the shot marker along the exponential curve on quick-jump transitions and respects reduced motion', async () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const shotLine = ui.getByTestId('isotope-decay-shot-line');
  const shotDot = ui.getByTestId('isotope-decay-shot-dot');

  const initialX = Number(shotLine.getAttribute('x1'));
  const initialY = Number(shotDot.getAttribute('cy'));

  // Click 1×T½ quick-jump -> starts curve-following easeCubicInOut glide immediately
  fireEvent.click(ui.getByTestId('isotope-decay-jump-half1'));
  assert.equal(shotLine.getAttribute('data-transitioning'), 'true');
  const midStartX = Number(shotLine.getAttribute('x1'));
  assert.equal(midStartX, Number(shotLine.getAttribute('x2')));
  assert.ok(midStartX > initialX, 'Expected shot marker X to begin gliding right toward 1×T½');

  await waitFor(
    () => {
      assert.equal(shotLine.getAttribute('data-transitioning'), 'false');
    },
    { timeout: 2500 }
  );

  const settledX = Number(shotLine.getAttribute('x1'));
  const settledY = Number(shotDot.getAttribute('cy'));
  assert.ok(settledX > midStartX, 'Expected settled 1×T½ X further right than first morph frame');
  assert.ok(settledY > initialY, 'Expected settled 1×T½ Y lower on the chart (higher SVG y)');
  // Confirm decay curve midpoint check against 50% of 45 Ci = 22.5 Ci (baseline y=252, top y=32, yAxisMax=200 -> ~227.25)
  assert.ok(Math.abs(settledY - 227.25) < 1.5, `Expected ~227.25 SVG y at 50% remaining activity, got ${settledY}`);
  cleanup();

  // Verify prefers-reduced-motion: reduce snaps shot-date quick jumps immediately
  const origMatchMedia = window.matchMedia;
  window.matchMedia = ((query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false
  })) as typeof window.matchMedia;

  try {
    const uiReduced = render(<GeRadiographicExposureTimeApp language="en" />);
    const reducedShotLine = uiReduced.getByTestId('isotope-decay-shot-line');
    fireEvent.click(uiReduced.getByTestId('isotope-decay-jump-half2'));
    assert.equal(reducedShotLine.getAttribute('data-transitioning'), 'false');
    cleanup();
  } finally {
    window.matchMedia = origMatchMedia;
  }
});

test('IsotopeDecayCurveChart shows an interactive thumb-anchored date scrubber tooltip on hover, focus, scrub, milestone, and 4D playback', () => {
  const ui = render(<GeRadiographicExposureTimeApp language="en" />);
  const scrubber = ui.getByTestId('isotope-decay-day-scrubber') as HTMLInputElement;
  const scrubberWrapper = scrubber.parentElement as HTMLElement;

  // Hidden by default and SVG hover tooltip remains completely independent
  assert.equal(ui.queryByTestId('isotope-decay-scrubber-tooltip'), null);
  assert.equal(ui.queryByTestId('isotope-decay-tooltip'), null);

  // Hovering the scrubber shows tooltip with date, day offset, Ci, %, and ×T½
  fireEvent.mouseEnter(scrubberWrapper);
  const tooltip = ui.getByTestId('isotope-decay-scrubber-tooltip');
  assert.ok((tooltip.textContent || '').includes('IR192'));
  assert.ok((tooltip.textContent || '').includes('Ci'));
  assert.ok((tooltip.textContent || '').includes('%'));
  assert.ok((tooltip.textContent || '').includes('×T½'));
  assert.equal(scrubber.getAttribute('aria-describedby'), 'isotope-decay-scrubber-tooltip');

  // Scrubbing to 1×T½ (74 days for Ir-192) updates tooltip telemetry and shows milestone badge
  const initialLeft = tooltip.style.left;
  fireEvent.change(scrubber, { target: { value: '74' } });
  const updatedTooltip = ui.getByTestId('isotope-decay-scrubber-tooltip');
  assert.ok((updatedTooltip.textContent || '').includes('+74d'));
  assert.notEqual(updatedTooltip.style.left, initialLeft);
  const milestoneBadge = ui.getByTestId('isotope-decay-scrubber-milestone');
  assert.ok((milestoneBadge.textContent || '').includes('1×T½ Milestone (50%)'));

  // Leaving the scrubber hides tooltip when not focused or playing
  fireEvent.mouseLeave(scrubberWrapper);
  assert.equal(ui.queryByTestId('isotope-decay-scrubber-tooltip'), null);

  // Focusing the scrubber re-displays tooltip; blurring hides it
  fireEvent.focus(scrubber);
  assert.ok(ui.getByTestId('isotope-decay-scrubber-tooltip'));
  fireEvent.blur(scrubber);
  assert.equal(ui.queryByTestId('isotope-decay-scrubber-tooltip'), null);

  // Active 4D playback keeps scrubber tooltip visible; pausing hides it
  const playBtn = ui.getByTestId('isotope-decay-play-btn');
  fireEvent.click(playBtn);
  assert.ok(ui.getByTestId('isotope-decay-scrubber-tooltip'));
  fireEvent.click(playBtn);
  assert.equal(ui.queryByTestId('isotope-decay-scrubber-tooltip'), null);
  cleanup();

  // Arabic RTL renders bilingual labels and physical LTR thumb tracking
  const uiAr = render(<GeRadiographicExposureTimeApp language="ar" />);
  const scrubberAr = uiAr.getByTestId('isotope-decay-day-scrubber') as HTMLInputElement;
  assert.equal(scrubberAr.parentElement?.getAttribute('dir'), 'ltr');
  fireEvent.focus(scrubberAr);
  const tooltipAr = uiAr.getByTestId('isotope-decay-scrubber-tooltip');
  assert.equal(tooltipAr.getAttribute('dir'), 'rtl');
  assert.ok((tooltipAr.textContent || '').includes('أنصاف العمر'));
  cleanup();
});



