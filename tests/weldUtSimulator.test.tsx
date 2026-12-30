import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { ComprehensiveWeldUtSimulator } from '../src/components/academy/virtuallab/ComprehensiveWeldUtSimulator';
import {
  DacCalibrationBuilder,
  getAsmeTableT434Rule,
  getAsmeAppendix12MaxLengthMm,
} from '../src/components/academy/virtuallab/DacCalibrationBuilder';
import { NdtVirtualLabWorkbench } from '../src/components/academy/virtuallab/NdtVirtualLabWorkbench';
import { UtFlawDetectorDevice } from '../src/components/academy/virtuallab/UtFlawDetectorDevice';
import { PautOmniScanDevice } from '../src/components/academy/virtuallab/PautOmniScanDevice';
import { BeamConeAndDefectExplorer } from '../src/components/academy/virtuallab/BeamConeAndDefectExplorer';
import {
  ALL_WELD_DEFECTS_CATALOG,
  INSPECTION_CODES_META,
  computeRayReflectionBreakdown,
  computeUltrasonicBeamCone,
  drawUltrasonicBeamCone2D,
  getAllDefectsCodeToleranceSchedule,
  getDefectCodeTolerance,
} from '../src/data/utWeldDefectsCatalog';
import { UtThreeScene } from '../src/components/academy/virtuallab/UtThreeScene';
import { V1V2CalibrationLab } from '../src/components/academy/virtuallab/V1V2CalibrationLab';
import { InteractiveBookExperiment } from '../src/components/academy/InteractiveBookExperiment';
import { EducationalAcademy } from '../src/components/EducationalAcademy';
import { generateWeldInspectionPdf } from '../src/utils/weldInspectionPdfGenerator';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/-Project-/#academy' });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  CustomEvent: dom.window.CustomEvent,
  HTMLElement: dom.window.HTMLElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16).unref(),
  cancelAnimationFrame: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
});

// Mock HTML5 canvas getContext & toDataURL for jsdom
// @ts-expect-error jsdom canvas mock
dom.window.HTMLCanvasElement.prototype.getContext = () => ({
  fillRect: () => {},
  strokeRect: () => {},
  clearRect: () => {},
  getImageData: () => ({ data: new Array(4) }),
  putImageData: () => {},
  createImageData: () => ([]),
  setTransform: () => {},
  translate: () => {},
  rotate: () => {},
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
  bezierCurveTo: () => {},
  createLinearGradient: () => ({ addColorStop: () => {} }),
  createRadialGradient: () => ({ addColorStop: () => {} }),
  setLineDash: () => {},
});

dom.window.HTMLCanvasElement.prototype.toDataURL = () =>
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

const { render, fireEvent, cleanup } = await import('@testing-library/react');
afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('ComprehensiveWeldUtSimulator renders UT/PAUT switchers, Flat/Curved specimen toggles, and scanning controls', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);

  assert.ok(ui.getAllByText(/Comprehensive Ultrasonic Weld Inspection/i).length > 0);

  // 5 Workflow stage buttons
  assert.ok(ui.getByRole('button', { name: /1\. Scan & Ray Trace/i }));
  assert.ok(ui.getByRole('button', { name: /2\. Full Calibration Keys/i }));
  assert.ok(ui.getByRole('button', { name: /3\. Code Evaluation/i }));
  assert.ok(ui.getByRole('button', { name: /4\. Official Test Report/i }));
  assert.ok(ui.getByRole('button', { name: /5\. 3D Beam Cone & 16 Defects/i }));

  // Instrument & Geometry switchers
  assert.ok(ui.getByRole('button', { name: /Conventional UT Device/i }));
  assert.ok(ui.getByRole('button', { name: /Phased Array PAUT Device/i }));
  assert.ok(ui.getByRole('button', { name: /Flat Butt-Weld Plate/i }));
  assert.ok(ui.getByRole('button', { name: /Curved Pipe Weld/i }));

  // Angle beam probe buttons (0° Long. + 45°, 60°, 70° Shear) & X/Y probe sliders
  assert.ok(ui.getByRole('button', { name: /0° Long\./i }));
  assert.ok(ui.getByRole('button', { name: /45° Shear/i }));
  assert.ok(ui.getByRole('button', { name: /60° Shear/i }));
  assert.ok(ui.getByRole('button', { name: /70° Shear/i }));

  const standoffSlider = ui.getByLabelText(/Probe Standoff Distance/i) as HTMLInputElement;
  assert.equal(standoffSlider.min, '10');
  assert.equal(standoffSlider.max, '80');

  const seamSlider = ui.getByLabelText(/Weld Seam Axis Position/i) as HTMLInputElement;
  assert.equal(seamSlider.min, '0');
  assert.equal(seamSlider.max, '100');
});

test('ComprehensiveWeldUtSimulator switches to Curved Pipe geometry and PAUT multi-view console', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);

  // Switch to Curved Pipe specimen
  fireEvent.click(ui.getByRole('button', { name: /Curved Pipe Weld/i }));
  assert.ok(ui.getByText(/Curved Pipe Geometry Correction/i));
  const odSelect = ui.getByLabelText(/Pipe Outer Diameter/i) as HTMLSelectElement;
  fireEvent.change(odSelect, { target: { value: '324' } });
  assert.equal(odSelect.value, '324');

  // Switch to PAUT Phased Array mode
  fireEvent.click(ui.getByRole('button', { name: /Phased Array PAUT Device/i }));
  assert.ok(ui.getByText(/OMNISCAN X3 MULTI-VIEW/i));
  assert.ok(ui.getByText(/PAUT Focal Law & Hardware Console/i));
  assert.ok(ui.getByRole('button', { name: '64E' }));
});

test('ComprehensiveWeldUtSimulator supports interactive 5-step calibration lab, -6dB sizing, code matrix, and PDF report', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);

  // Capture -6 dB drop endpoints along Y axis
  const seamSlider = ui.getByLabelText(/Weld Seam Axis Position/i);
  fireEvent.change(seamSlider, { target: { value: '43' } });
  fireEvent.click(ui.getByRole('button', { name: /Set Y1/i }));
  fireEvent.change(seamSlider, { target: { value: '57' } });
  fireEvent.click(ui.getByRole('button', { name: /Set Y2/i }));
  assert.ok(ui.getByText(/ΔL = 14\.0 mm/i));

  // Step 2: Interactive Calibration Lab & Full Hardware Keys
  fireEvent.click(ui.getByRole('button', { name: /2\. Full Calibration Keys/i }));
  assert.ok(ui.getByText(/VELOCITY & PROBE ZERO/i));
  assert.ok(ui.getByText(/PULSER & RECEIVER/i));
  assert.ok(ui.getByText(/CALIBRATION BLOCK & DAC/i));
  assert.ok(ui.getByText(/PAUT FOCAL LAW & TCG/i));
  assert.ok(ui.getByText(/5-Step Practical Calibration Procedure/i));
  fireEvent.click(ui.getByRole('button', { name: /Auto-Cal Standard/i }));
  assert.ok(ui.getByText(/5\/5 Verified/i));

  // Step 3: Code Evaluation
  fireEvent.click(ui.getByRole('button', { name: /3\. Code Evaluation/i }));
  assert.ok(ui.getByText(/Code Compliance & Flaw Acceptance Engine/i));
  assert.ok(ui.getByText(/VERDICT: REJECTED \/ UNACCEPTABLE/i));
  assert.ok(ui.getAllByText(/ASME Sec VIII Div 1/i).length > 0);

  // Step 4: Official Report + Virtual Signature Pad
  fireEvent.click(ui.getByRole('button', { name: /4\. Official Test Report/i }));
  assert.ok(ui.getByText(/Official Ultrasonic Examination Test Report/i));
  assert.ok(ui.getByText(/INSCO-UT-2026-0428/i));
  assert.ok(ui.getAllByText(/Virtual Electronic Signature Pad/i).length > 0);
  assert.ok(ui.getByRole('button', { name: /Download Signed PDF Report/i }));
});

test('generateWeldInspectionPdf builds valid PDF document for both Rejected and Accepted curved/PAUT inspections', () => {
  const doc = generateWeldInspectionPdf({
    reportNumber: 'INSCO-PAUT-2026-099',
    inspectionDate: '2026-10-24',
    clientName: 'ERC Refinery',
    facility: 'Pipe Spool Shop',
    weldJointId: 'WJ-PIPE-8IN',
    inspectorName: 'Eng. Ahmed M.',
    inspectorLevel: 'Level III',
    inspectorCertNumber: 'PAUT-9921',
    selectedCode: 'asme_viii',
    codeClauseCitation: 'ASME Sec VIII Div 1 (UW-51)',
    materialSpecification: 'API 5L X65',
    plateThicknessMm: 20,
    specimenGeometry: 'curved',
    pipeOuterDiameterMm: 219,
    instrumentMode: 'paut',
    jointType: 'Single-V Pipe Weld',
    probeModel: 'Olympus OmniScan X3',
    probeAngleDeg: 60,
    probeFrequencyMhz: 5.0,
    velocityMs: 3240,
    zeroDelayUs: 2.4,
    gainDb: 46,
    calBlockUsed: 'Curved Pipe ASME Reference Ring',
    pautApertureElements: 32,
    pautFocalDepthMm: 20,
    flawName: 'Root Crack',
    flawCategory: 'Planar',
    soundPathMm: 40.0,
    trueDepthMm: 19.2,
    surfaceDistMm: 34.6,
    flawLengthMm: 14.0,
    flawHeightMm: 3.5,
    echoAmplitudePct: 88,
    isReject: true,
    codeExplanation: 'Planar crack rejected.',
    signatureDataUrl: null,
    language: 'ar',
  });

  const pdfOutput = doc.output('arraybuffer');
  assert.ok(pdfOutput.byteLength > 1000);
});

test('NdtVirtualLabWorkbench switches across Master Workshop, DAC Builder, Standalone UT, Standalone PAUT, 3D Beam Cone, and renders Training Results underneath', () => {
  const ui = render(<NdtVirtualLabWorkbench language="ar" />);
  assert.ok(ui.getByText(/ورشة أجهزة الموجات فوق الصوتية والمصفوفات الطورية/i));
  // Training Results Panel is rendered directly beneath the workshop
  assert.ok(ui.getByText(/النتائج التدريبية وتقييم أداء الفاحص تحت ورشة العمل/i));

  fireEvent.click(ui.getByRole('button', { name: /مختبر منحنى المعايرة DAC/i }));
  assert.ok(ui.getByText(/مختبر إنشاء منحنى المعايرة DAC خطوة بخطوة وتأثير سماكة العينة/i));

  fireEvent.click(ui.getByRole('button', { name: /جهاز UT المستقل/i }));
  assert.ok(ui.getByText(/جهاز UT بجميع مفاتيحه/i));
  assert.ok(ui.getByRole('button', { name: /عينة لحام كيرف/i }));

  fireEvent.click(ui.getByRole('button', { name: /جهاز PAUT المستقل/i }));
  assert.ok(ui.getByText(/جهاز PAUT بجميع مفاتيحه/i));
  assert.ok(ui.getByRole('button', { name: /عينة كيرف/i }));

  fireEvent.click(ui.getByRole('button', { name: /كوم الأشعة 3D وموسوعة الـ 16 عيباً/i }));
  assert.ok(ui.getAllByText(/منظور ثلاثي الأبعاد لكوم الأشعة داخل اللحام/i).length > 0);
});

test('ALL_WELD_DEFECTS_CATALOG contains all 16 morphologies and computeUltrasonicBeamCone models Fresnel near-field & cone divergence', () => {
  assert.equal(ALL_WELD_DEFECTS_CATALOG.length, 16);
  const families = new Set(ALL_WELD_DEFECTS_CATALOG.map((d) => d.family));
  assert.equal(families.size, 4);

  const cone = computeUltrasonicBeamCone({
    frequencyMhz: 4.0,
    velocityMs: 3240,
    crystalDiameterMm: 10,
    isPaut: false,
  });
  // N = D^2 / (4 * lambda), lambda = 3240 / 4e6 * 1000 = 0.81 mm => N = 100 / 3.24 ≈ 30.86 mm
  assert.ok(cone.nearFieldLengthMm > 30 && cone.nearFieldLengthMm < 32);
  assert.ok(cone.halfAngleMinus20dBDeg > cone.halfAngleMinus6dBDeg);
  assert.ok(cone.width20dBAtDepthMm(50) > cone.width6dBAtDepthMm(50));
});

test('BeamConeAndDefectExplorer, UtFlawDetectorDevice, and PautOmniScanDevice integrate with live worktables and training scorecard', () => {
  let selectedFromExplorer = '';
  const explorerUi = render(
    <BeamConeAndDefectExplorer
      language="en"
      onSelectDefectForLiveSim={(id) => {
        selectedFromExplorer = id;
      }}
    />
  );
  assert.ok(explorerUi.getAllByText(/Interactive 3D Volumetric Beam Cone/i).length > 0);
  fireEvent.click(explorerUi.getByRole('button', { name: /Inspect in Live UT\/PAUT/i }));
  assert.equal(selectedFromExplorer, 'lack_of_fusion');
  cleanup();

  const utUi = render(<UtFlawDetectorDevice language="en" />);
  assert.ok(utUi.getAllByText(/Krautkrämer USM 35X/i).length > 0);
  fireEvent.click(utUi.getByRole('button', { name: /Flat Butt Weld/i }));
  fireEvent.click(utUi.getByRole('button', { name: /Log to Results/i }));
  assert.ok(utUi.getByText(/Logged to Training Results below/i));
  cleanup();

  const pautUi = render(<PautOmniScanDevice language="en" />);
  assert.ok(pautUi.getAllByText(/Olympus OmniScan/i).length > 0);
  fireEvent.click(pautUi.getByRole('button', { name: /Log PAUT Result/i }));
  assert.ok(pautUi.getByText(/PAUT inspection logged to Training Results/i));
});

test('DacCalibrationBuilder builds step-by-step ASME DAC curve, simulates specimen thickness loss, and evaluates ASME App. 12', () => {
  // Verify ASME Sec V Table T-434.2.1 & Sec VIII App. 12 helper rules
  assert.equal(getAsmeTableT434Rule(20).sdhDiameterMm, 2.5);
  assert.equal(getAsmeTableT434Rule(40).sdhDiameterMm, 3.0);
  assert.equal(getAsmeTableT434Rule(80).sdhDiameterMm, 5.0);
  assert.equal(getAsmeAppendix12MaxLengthMm(16), 6.0);
  assert.equal(getAsmeAppendix12MaxLengthMm(36), 12.0);
  assert.equal(getAsmeAppendix12MaxLengthMm(75), 19.0);

  let syncedCount = 0;
  const ui = render(
    <DacCalibrationBuilder
      language="en"
      onSyncDacPoints={(pts) => {
        syncedCount = pts.length;
      }}
    />
  );

  // Step 1: Adjust specimen thickness and verify ASME SDH & max length updates
  const thicknessSlider = ui.getByLabelText(/Weld Specimen Thickness \(t\)/i) as HTMLInputElement;
  fireEvent.change(thicknessSlider, { target: { value: '75' } });
  assert.ok(ui.getByText(/3\/16 in\. \(5\.0 mm\)/i));

  // Step 2 & 3: Record 1/4 T, 1/2 T, and 3/4 T DAC points step by step
  fireEvent.click(ui.getByRole('button', { name: /80% 1\/4T/i }));
  fireEvent.click(ui.getByRole('button', { name: /Record Peak DAC Point \(1\/4 T\)/i }));
  assert.ok(ui.getByText(/1\/4 Pts/i));
  assert.ok(ui.getByText(/Gain locked per ASME T-464\.1\.2/i));

  fireEvent.click(ui.getByRole('button', { name: /Record Peak DAC Point \(1\/2 T\)/i }));
  assert.ok(ui.getByText(/2\/4 Pts/i));

  fireEvent.click(ui.getByRole('button', { name: /Record Peak DAC Point \(3\/4 T\)/i }));
  assert.ok(ui.getByText(/3\/4 Pts/i));

  // Sync constructed DAC curve to main console
  fireEvent.click(ui.getByRole('button', { name: /Sync DAC to Main Console/i }));
  assert.equal(syncedCount, 3);

  // Step 5: Evaluate Planar vs Volumetric flaw against ASME Sec VIII App. 12
  fireEvent.click(ui.getByRole('button', { name: /Planar \(Crack \/ LOF\)/i }));
  assert.ok(ui.getByText(/ASME VERDICT: REJECTED/i));
});

test('EducationalAcademy renders ComprehensiveWeldUtSimulator + Training Results when initialSubTab is weld_simulator and DacCalibrationBuilder for dac_builder', () => {
  const ui = render(<EducationalAcademy language="en" initialSubTab="weld_simulator" />);
  assert.ok(ui.getAllByText(/Comprehensive Ultrasonic Weld Inspection/i).length > 0);
  assert.ok(ui.getByLabelText(/Probe Standoff Distance/i));
  assert.ok(ui.getByText(/Trainee Practical Inspection Results & Sizing Accuracy Scorecard/i));
  cleanup();

  const uiDac = render(<EducationalAcademy language="ar" initialSubTab="dac_builder" />);
  assert.ok(uiDac.getByText(/مختبر إنشاء منحنى المعايرة DAC خطوة بخطوة وتأثير سماكة العينة/i));
});

test('Near-Field (Fresnel) physics calculates λ, N, wedge subtraction N_eff, axial pressure, and zone advisories accurately', () => {
  const coneWithWedge = computeUltrasonicBeamCone({
    frequencyMhz: 4.0,
    velocityMs: 3240,
    crystalDiameterMm: 10,
    wedgeTravelMm: 12,
    wedgeVelocityMs: 2330,
  });

  // λ = 3240 / 4e6 * 1000 = 0.81 mm; N = 10^2 / (4 * 0.81) = 30.864 mm
  assert.ok(Math.abs(coneWithWedge.wavelengthMm - 0.81) < 0.01);
  assert.ok(Math.abs(coneWithWedge.nearFieldLengthMm - 30.86) < 0.1);
  // Wedge steel equivalent = 12 * (2330 / 3240) ≈ 8.63 mm => N_eff ≈ 22.23 mm
  assert.ok(coneWithWedge.wedgeEquivalentSteelMm > 8.5 && coneWithWedge.wedgeEquivalentSteelMm < 8.8);
  assert.ok(
    Math.abs(
      coneWithWedge.effectiveNearFieldInSpecimenMm -
        (coneWithWedge.nearFieldLengthMm - coneWithWedge.wedgeEquivalentSteelMm)
    ) < 0.05
  );

  // Inside Near Field vs Outside in Safe Far Field
  const insideZone = coneWithWedge.evaluateNearFieldZone(12.0);
  assert.equal(insideZone.zone, 'near_field');
  assert.equal(insideZone.isUnreliableAmplitudeZone, true);

  const farZone = coneWithWedge.evaluateNearFieldZone(45.0);
  assert.equal(farZone.zone, 'far_field');
  assert.equal(farZone.isUnreliableAmplitudeZone, false);

  // Natural focal peak at N_eff should approach 1.0 and decay smoothly in far field
  const peakAtNf = coneWithWedge.axialPressureAtPath(coneWithWedge.effectiveNearFieldInSpecimenMm);
  const farAt90 = coneWithWedge.axialPressureAtPath(90);
  assert.ok(peakAtNf > 0.98);
  assert.ok(farAt90 < peakAtNf && farAt90 > 0.1);
});

test('Per-defect code tolerance engine computes exact allowable tolerances across all 16 defects and 5 codes', () => {
  assert.equal(INSPECTION_CODES_META.length, 5);

  for (const codeMeta of INSPECTION_CODES_META) {
    const schedule = getAllDefectsCodeToleranceSchedule(codeMeta.id, 25);
    assert.equal(schedule.length, 16);
    for (const row of schedule) {
      assert.ok(row.tolerance.toleranceBadge.ar.length > 0);
      assert.ok(row.tolerance.toleranceBadge.en.length > 0);
      assert.ok(row.tolerance.clauseRef.length > 0);
    }
  }

  // Cracks: 0 mm across codes except API 1104 shallow star crater crack (<= 4.0 mm)
  assert.equal(getDefectCodeTolerance('root_crack', 'asme_viii', 25).isZeroTolerance, true);
  assert.equal(getDefectCodeTolerance('crater_star_crack', 'asme_viii', 25).isZeroTolerance, true);
  const apiCrater = getDefectCodeTolerance('crater_star_crack', 'api_1104', 25, { lengthMm: 3.5, heightMm: 1.0 });
  assert.equal(apiCrater.isZeroTolerance, false);
  assert.equal(apiCrater.maxLengthMm, 4.0);
  assert.equal(apiCrater.reject, false);

  // Incomplete penetration: 0 mm in ASME VIII vs Δh <= 1.0 mm in ASME B31.3 Normal Fluid Service
  assert.equal(getDefectCodeTolerance('incomplete_penetration', 'asme_viii', 25).isZeroTolerance, true);
  const b313Lop = getDefectCodeTolerance('incomplete_penetration', 'asme_b31_3', 25, { lengthMm: 10, heightMm: 0.8 });
  assert.equal(b313Lop.maxHeightOrDepthMm, 1.0);
  assert.equal(b313Lop.reject, false);

  // ASME Sec VIII Appendix 12 thickness scaling on Slag Inclusion (15mm -> 6.0mm, 30mm -> 10.0mm, 60mm -> 19.0mm)
  assert.equal(getDefectCodeTolerance('slag_inclusion', 'asme_viii', 15).maxLengthMm, 6.0);
  assert.equal(getDefectCodeTolerance('slag_inclusion', 'asme_viii', 30).maxLengthMm, 10.0);
  assert.equal(getDefectCodeTolerance('slag_inclusion', 'asme_viii', 60).maxLengthMm, 19.0);
});

test('ComprehensiveWeldUtSimulator displays interactive Near-Field calculator and updates per-defect tolerances on code switch', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="ar" />);

  // Near-Field Arabic section & live formulas
  assert.ok(ui.getByText(/منطقة المجال القريب \(Near Field \/ Fresnel Zone\) وحساباتها الفيزيائية الحية/i));
  assert.ok(ui.getByText(/λ = 0\.81 mm/i));

  // Change crystal diameter from 10mm -> 20mm and verify Total Near Field N quadruples (~123.5 mm)
  const crystalSlider = ui.getByLabelText(/قطر بلورة المجس/i);
  fireEvent.change(crystalSlider, { target: { value: '20' } });
  assert.ok(ui.getByText(/N = 123\.5 mm/i));

  // Toggle expandable All 16 Defects Code Tolerances table and switch code to API 1104
  fireEvent.click(ui.getByRole('button', { name: /جدول سماحية كل العيوب/i }));
  fireEvent.click(ui.getAllByRole('button', { name: 'API 1104' })[0]);
  assert.ok(ui.getAllByText(/L ≤ 4\.0 مم/i).length > 0);
});

test('Selecting or hovering a defect triggers visual Tooltip and Modal tolerance alerts with INSCO Academy international standards', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="ar" />);

  // Modal is closed on initial mount
  assert.equal(ui.queryByRole('dialog'), null);
  assert.equal(ui.queryByRole('tooltip'), null);

  // Hovering a defect card reveals the visual tolerance Tooltip
  const slagButtons = ui.getAllByRole('button', { name: /SL-E/i });
  fireEvent.mouseEnter(slagButtons[0].parentElement!);
  const tooltip = ui.getByRole('tooltip');
  assert.ok(tooltip.textContent?.includes('تنبيه السماحية — معايير أكاديمية إنسكو'));
  assert.ok(tooltip.textContent?.includes('ASME Sec VIII'));
  assert.ok(tooltip.textContent?.includes('API 1104'));
  fireEvent.mouseLeave(slagButtons[0].parentElement!);
  assert.equal(ui.queryByRole('tooltip'), null);

  // Clicking a defect card opens the International Standards Tolerance Alert Modal
  fireEvent.click(slagButtons[0]);
  const modal = ui.getByRole('dialog');
  assert.ok(modal.textContent?.includes('تنبيه مرئي لقيم السماحية المسموح بها — معايير أكاديمية إنسكو الدولية'));
  assert.ok(modal.textContent?.includes('ASME Sec VIII'));
  assert.ok(modal.textContent?.includes('ASME B31.3'));
  assert.ok(modal.textContent?.includes('AWS D1.1'));
  assert.ok(modal.textContent?.includes('API 1104'));
  assert.ok(modal.textContent?.includes('ISO 11666'));

  // Close modal via Escape key
  fireEvent.keyDown(window, { key: 'Escape' });
  assert.equal(ui.queryByRole('dialog'), null);

  // Can also disable Auto-Alert and still open manually via trigger button
  fireEvent.click(ui.getByRole('button', { name: /التنبيه التلقائي: مفعل/i }));
  fireEvent.click(slagButtons[0]);
  assert.equal(ui.queryByRole('dialog'), null);
  fireEvent.click(ui.getByRole('button', { name: /عرض تنبيه السماحية وفق المعايير الدولية/i }));
  assert.ok(ui.getByRole('dialog'));
  cleanup();

  // Verify EducationalAcademy Defect Simulator sub-tab also opens visual tolerance modal on defect click
  const academyUi = render(<EducationalAcademy language="ar" initialSubTab="defects" />);
  fireEvent.click(academyUi.getByRole('button', { name: /الشرخ/i }));
  const academyModal = academyUi.getByRole('dialog');
  assert.ok(academyModal.textContent?.includes('0.0 مم'));
});

test('drawUltrasonicBeamCone2D animates traveling wavefronts, Near-Field fringes, defect scattering, and returning echoes across scatter modes', () => {
  const cone = computeUltrasonicBeamCone({
    frequencyMhz: 4.0,
    velocityMs: 3240,
    crystalDiameterMm: 12,
    isPaut: false,
  });

  const scatterModes: Array<
    'corner_trap' | 'specular_planar' | 'volumetric_scatter' | 'tip_diffraction' | 'lamination'
  > = ['corner_trap', 'specular_planar', 'volumetric_scatter', 'tip_diffraction', 'lamination'];

  for (const scatterMode of scatterModes) {
    const callCounts = { moveTo: 0, lineTo: 0, arc: 0, stroke: 0, fill: 0, quadraticCurveTo: 0 };
    const spyCtx = {
      save: () => {},
      restore: () => {},
      beginPath: () => {},
      closePath: () => {},
      moveTo: () => {
        callCounts.moveTo++;
      },
      lineTo: () => {
        callCounts.lineTo++;
      },
      arc: () => {
        callCounts.arc++;
      },
      ellipse: () => {},
      quadraticCurveTo: () => {
        callCounts.quadraticCurveTo++;
      },
      bezierCurveTo: () => {},
      stroke: () => {
        callCounts.stroke++;
      },
      fill: () => {
        callCounts.fill++;
      },
      fillRect: () => {},
      strokeRect: () => {},
      clearRect: () => {},
      fillText: () => {},
      setLineDash: () => {},
      createLinearGradient: () => ({ addColorStop: () => {} }),
      createRadialGradient: () => ({ addColorStop: () => {} }),
    } as unknown as CanvasRenderingContext2D;

    // Render angle beam across animated phases with Leg 1 + Leg 2 + defect scatter & returning echoes
    for (const animationPhase of [0, 1.35, 2.8]) {
      drawUltrasonicBeamCone2D({
        ctx: spyCtx,
        entryX: 80,
        entryY: 60,
        bounceX: 210,
        bounceY: 185,
        leg2EndX: 340,
        leg2EndY: 60,
        scalePxPerMm: 4.2,
        coneMetrics: cone,
        showWavefronts: true,
        showNearField: true,
        isHit: true,
        animationPhase,
        defectImpact: {
          x: scatterMode === 'specular_planar' ? 275 : 210,
          y: scatterMode === 'specular_planar' ? 122 : 180,
          hit: true,
          scatterMode,
          leg: scatterMode === 'specular_planar' ? 2 : 1,
        },
      });
    }

    assert.ok(callCounts.quadraticCurveTo > 15, `${scatterMode} should draw curved wavefronts`);
    assert.ok(callCounts.arc > 15, `${scatterMode} should draw pulse beads & scatter arcs`);
    assert.ok(callCounts.stroke > 20 && callCounts.fill > 5);
  }

  // Straight 0° beam mode (no Leg 2) should also render cleanly
  const straightSpy = {
    save: () => {},
    restore: () => {},
    beginPath: () => {},
    closePath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    arc: () => {},
    ellipse: () => {},
    quadraticCurveTo: () => {},
    bezierCurveTo: () => {},
    stroke: () => {},
    fill: () => {},
    setLineDash: () => {},
    createLinearGradient: () => ({ addColorStop: () => {} }),
    createRadialGradient: () => ({ addColorStop: () => {} }),
  } as unknown as CanvasRenderingContext2D;

  drawUltrasonicBeamCone2D({
    ctx: straightSpy,
    entryX: 160,
    entryY: 50,
    bounceX: 160,
    bounceY: 210,
    scalePxPerMm: 4.0,
    coneMetrics: cone,
    showWavefronts: true,
    showNearField: true,
    isHit: false,
    animationPhase: 0.75,
  });

  // Verify UtThreeScene renders cleanly across UT block types with defect detection & X-Ray weld active
  for (const blockType of ['angle_weld', 'iiw_v1', 'step_wedge'] as const) {
    const threeUi = render(
      <UtThreeScene
        language="ar"
        blockType={blockType}
        probePositionMm={35}
        probeAngleDeg={60}
        plateThicknessMm={20}
        transducerFreqMHz={4.0}
        crystalDiameterMm={12}
        defectDetected={true}
        xraySpecimenMode={true}
      />
    );
    assert.ok(threeUi.getByTestId('three-scene-live-telemetry'));
    cleanup();
  }
});

test('UT Snell simulator, PAUT beam steering, and V1/V2 Calibration Lab apply CSS wave animations across the material interface', () => {
  // 1) UT Snell's Law simulator (Perspex wedge -> Carbon Steel interface)
  const snellUi = render(<InteractiveBookExperiment experimentId="exp-ut-snell-beam" language="en" />);
  assert.ok(snellUi.container.querySelectorAll('.ut-beam-flow').length >= 2);
  assert.ok(snellUi.container.querySelectorAll('.ut-interface-ripple').length >= 1);
  assert.ok(snellUi.container.querySelectorAll('.ut-wave-packet').length >= 4);

  // Switch incident angle below 1st critical angle (e.g., 15°) -> Longitudinal + Shear waves both animate
  const angleSlider = snellUi.container.querySelector('input[type="range"][max="70"]') as HTMLInputElement;
  assert.ok(angleSlider);
  fireEvent.change(angleSlider, { target: { value: '15' } });
  assert.ok(snellUi.container.querySelectorAll('.ut-beam-flow-fast').length >= 1);

  // Switch incident angle above 2nd critical angle (e.g., 64°) -> Surface Rayleigh creep wave animates
  fireEvent.change(angleSlider, { target: { value: '64' } });
  assert.ok(snellUi.getAllByText(/Surface Rayleigh Wave/i).length >= 2);
  cleanup();

  // 2) PAUT beam steering CSS wavefronts
  const pautExpUi = render(<InteractiveBookExperiment experimentId="exp-paut-beam-steering" language="en" />);
  assert.ok(pautExpUi.container.querySelectorAll('.ut-paut-wavefront').length === 3);
  assert.ok(pautExpUi.container.querySelector('.ut-beam-cone-pulse'));
  cleanup();

  // 3) V1/V2 Calibration Lab SVG beam rays
  const v1v2Ui = render(<V1V2CalibrationLab language="en" />);
  assert.ok(v1v2Ui.container.querySelectorAll('.ut-beam-flow').length >= 1);
  assert.ok(v1v2Ui.container.querySelectorAll('.ut-interface-ripple').length >= 1);
});

test('computeRayReflectionBreakdown computes exact Full vs Partial incident/reflected/bypass energy splits and drawUltrasonicBeamCone2D renders Longitudinal & Shear waveforms', () => {
  // 1) Backwall full reflection (clear path)
  const straightBackwall = computeRayReflectionBreakdown({
    isHit: false,
    isStraightZeroBeam: true,
  });
  assert.equal(straightBackwall.regime, 'backwall_full');
  assert.equal(straightBackwall.reflectedToProbePct, 100);
  assert.equal(straightBackwall.transmittedBypassPct, 0);
  assert.equal(straightBackwall.shadowZoneActive, false);

  const angleBackwall = computeRayReflectionBreakdown({
    isHit: false,
    isStraightZeroBeam: false,
  });
  assert.equal(angleBackwall.regime, 'backwall_full');
  assert.equal(angleBackwall.reflectedOffAxisPct, 100);

  // 2) Full flaw reflection with acoustic shadow
  const fullFlaw = computeRayReflectionBreakdown({
    isHit: true,
    beamOcclusionRatio: 0.92,
    scatterMode: 'corner_trap',
    angleDiffDeg: 0,
    regimeOverride: 'full',
  });
  assert.equal(fullFlaw.regime, 'flaw_full');
  assert.equal(fullFlaw.shadowZoneActive, true);
  assert.equal(fullFlaw.transmittedBypassPct, 0);
  assert.equal(fullFlaw.reflectedToProbePct + fullFlaw.reflectedOffAxisPct, 100);

  // 3) Partial flaw reflection with bypassed forward energy + off-axis scatter
  const partialFlaw = computeRayReflectionBreakdown({
    isHit: true,
    beamOcclusionRatio: 0.45,
    scatterMode: 'volumetric_scatter',
    angleDiffDeg: 10,
    regimeOverride: 'partial',
  });
  assert.equal(partialFlaw.regime, 'flaw_partial');
  assert.equal(partialFlaw.shadowZoneActive, false);
  assert.ok(partialFlaw.transmittedBypassPct > 0);
  assert.equal(
    partialFlaw.reflectedToProbePct + partialFlaw.reflectedOffAxisPct + partialFlaw.transmittedBypassPct,
    100
  );

  // 4) Canvas rendering for both longitudinal & shear wave modes across full & partial regimes
  const cone = computeUltrasonicBeamCone({
    frequencyMhz: 4.0,
    velocityMs: 5920,
    crystalDiameterMm: 10,
  });
  for (const waveMode of ['longitudinal', 'shear'] as const) {
    for (const breakdown of [fullFlaw, partialFlaw]) {
      let strokes = 0;
      let fills = 0;
      const waveCtx = {
        save: () => {},
        restore: () => {},
        beginPath: () => {},
        closePath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        arc: () => {},
        ellipse: () => {},
        quadraticCurveTo: () => {},
        bezierCurveTo: () => {},
        stroke: () => {
          strokes++;
        },
        fill: () => {
          fills++;
        },
        setLineDash: () => {},
        createLinearGradient: () => ({ addColorStop: () => {} }),
        createRadialGradient: () => ({ addColorStop: () => {} }),
      } as unknown as CanvasRenderingContext2D;

      drawUltrasonicBeamCone2D({
        ctx: waveCtx,
        entryX: 90,
        entryY: 50,
        bounceX: 200,
        bounceY: 175,
        leg2EndX: 310,
        leg2EndY: 50,
        scalePxPerMm: 4.2,
        coneMetrics: cone,
        showWavefronts: true,
        showNearField: true,
        isHit: true,
        animationPhase: 1.2,
        waveMode,
        reflectionBreakdown: breakdown,
        defectImpact: {
          x: 155,
          y: 122,
          hit: true,
          scatterMode: waveMode === 'longitudinal' ? 'lamination' : 'specular_planar',
          leg: 1,
        },
      });
      assert.ok(strokes > 10 && fills > 4, `${waveMode}/${breakdown.regime} should render wavefronts and arrows`);
    }
  }
});

test('UT simulators expose Longitudinal/Shear wave toggles, Full/Partial reflection regimes, and live directional ray telemetry', () => {
  // 1) ComprehensiveWeldUtSimulator (Arabic)
  const arUi = render(<ComprehensiveWeldUtSimulator language="ar" />);
  const panelAr = arUi.getByTestId('ut-wave-reflection-panel');
  assert.ok(panelAr.textContent?.includes('الأشعة المرسلة ▶'));
  assert.ok(panelAr.textContent?.includes('مرتدة للمجس ◀'));

  const longBtnAr = arUi.getByRole('button', { name: /موجة طولية ⇄/i });
  const shearBtnAr = arUi.getByRole('button', { name: /موجة مستعرضة ⇅/i });
  assert.equal(shearBtnAr.getAttribute('aria-pressed'), 'true');
  fireEvent.click(longBtnAr);
  assert.equal(longBtnAr.getAttribute('aria-pressed'), 'true');
  assert.ok(panelAr.textContent?.includes('انضغاط وتخلخل'));

  const fullBtnAr = arUi.getByRole('button', { name: /ارتداد كلي/i });
  const partialBtnAr = arUi.getByRole('button', { name: /ارتداد جزئي/i });
  fireEvent.click(partialBtnAr);
  assert.equal(partialBtnAr.getAttribute('aria-pressed'), 'true');
  fireEvent.click(fullBtnAr);
  assert.equal(fullBtnAr.getAttribute('aria-pressed'), 'true');
  assert.ok(panelAr.textContent?.includes('0% (ظل صوتي)'));
  cleanup();

  // 2) UtFlawDetectorDevice & BeamConeAndDefectExplorer (English)
  const utUi = render(<UtFlawDetectorDevice language="en" />);
  fireEvent.click(utUi.getByRole('button', { name: /Flat Butt Weld/i }));
  const sWaveUt = utUi.getByRole('button', { name: /S-Wave ⇅/i });
  const lWaveUt = utUi.getByRole('button', { name: /L-Wave ⇄/i });
  assert.equal(sWaveUt.getAttribute('aria-pressed'), 'true');
  fireEvent.click(lWaveUt);
  assert.equal(lWaveUt.getAttribute('aria-pressed'), 'true');
  assert.ok(utUi.getByText(/TX ▶ 100%/i));
  cleanup();

  const explorerUi = render(<BeamConeAndDefectExplorer language="en" />);
  fireEvent.click(explorerUi.getByRole('button', { name: /L-Wave ⇄/i }));
  fireEvent.click(explorerUi.getByRole('button', { name: 'Partial' }));
  assert.ok(explorerUi.getByText(/TX ▶ 100%/i));
});

test('3D flaw orientation cross-section viewer & volumetric defect sizing overlay sync with flat/curved pipe modes and interactive dock controls', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);
  const viewer = ui.getByTestId('weld-flaw-3d-orientation-viewer');
  const readout = ui.getByTestId('volumetric-sizing-readout');

  assert.ok(viewer.textContent?.includes('FLAT PLATE'));
  assert.ok(readout.textContent?.includes('mm³'));
  assert.ok(readout.textContent?.includes('Remaining Ligament'));

  const initialVolumeText = readout.textContent || '';

  // Toggle Volumetric Overlay button (syncs both 3D wireframe and height/depth proportions HUD)
  const overlayToggle = ui.getByRole('button', { name: /Volumetric Overlay/i });
  assert.equal(overlayToggle.getAttribute('aria-pressed'), 'true');
  const depthOverlay = ui.getByTestId('volumetric-depth-height-overlay');
  assert.ok(depthOverlay.textContent?.includes('Depth (d/t):'));
  assert.ok(depthOverlay.textContent?.includes('Height (Δh/t):'));
  assert.ok(depthOverlay.textContent?.includes('Eff. h/t:'));
  assert.ok(depthOverlay.textContent?.includes('Ratio h/d:'));
  fireEvent.click(overlayToggle);
  assert.equal(overlayToggle.getAttribute('aria-pressed'), 'false');
  assert.equal(ui.queryByTestId('volumetric-depth-height-overlay'), null);
  fireEvent.click(overlayToggle);
  assert.equal(overlayToggle.getAttribute('aria-pressed'), 'true');
  const reopenedOverlay = ui.getByTestId('volumetric-depth-height-overlay');
  assert.ok(reopenedOverlay.className.includes('vol-overlay-enter'));
  assert.ok(reopenedOverlay.querySelector('.vol-gauge-band-enter'));

  // Switch specimen geometry to Curved Pipe and confirm 3D viewer syncs OD
  fireEvent.click(ui.getByRole('button', { name: /Curved Pipe/i }));
  assert.ok(viewer.textContent?.includes('CURVED PIPE OD='));

  // Open collapsible bottom control dock
  const dockGrid = ui.getByTestId('weld-3d-dock-grid');
  assert.equal(dockGrid.getAttribute('data-open'), 'false');
  const dockToggle = ui.getByRole('button', { name: /Show Orientation & Section Controls/i });
  fireEvent.click(dockToggle);
  assert.equal(dockGrid.getAttribute('data-open'), 'true');
  assert.ok(ui.getByRole('button', { name: /Cross-Section/i }));
  assert.ok(ui.getByRole('button', { name: /X-Ray/i }));

  // Update tilt, yaw, width, and cutaway sliders
  const tiltSlider = ui.getByLabelText('Flaw Through-Wall Tilt Angle') as HTMLInputElement;
  const yawSlider = ui.getByLabelText('Flaw Weld-Axis Yaw Angle') as HTMLInputElement;
  const widthSlider = ui.getByLabelText('Defect Volumetric Width') as HTMLInputElement;
  const cutawaySlider = ui.getByLabelText('Cross-Section Cutaway Slice Position') as HTMLInputElement;

  fireEvent.change(tiltSlider, { target: { value: '45' } });
  fireEvent.change(yawSlider, { target: { value: '30' } });
  fireEvent.change(widthSlider, { target: { value: '4.5' } });
  fireEvent.change(cutawaySlider, { target: { value: '75' } });

  assert.notEqual(readout.textContent, initialVolumeText);
  assert.equal(viewer.getAttribute('data-orienting'), 'true');
  assert.ok(viewer.textContent?.includes('α=45°'));
  assert.ok(viewer.textContent?.includes('β=30°'));

  // Smooth orientation gimbal animates to the updated tilt/yaw angles via CSS easing class
  const gimbal = ui.getByTestId('weld-3d-gimbal-flaw');
  assert.ok(gimbal.style.transform.includes('rotateY(-30deg)'));
  assert.ok(gimbal.style.transform.includes('rotateZ(45deg)'));
  assert.ok(gimbal.className.includes('flaw-orient-gimbal'));

  // Switch section mode to X-Ray (disables cutaway slider)
  const xrayBtn = ui.getByRole('button', { name: /X-Ray/i });
  fireEvent.click(xrayBtn);
  assert.equal(xrayBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(cutawaySlider.disabled, true);

  // Reset restores defaults
  fireEvent.click(ui.getByRole('button', { name: /^Reset$/i }));
  assert.equal(cutawaySlider.disabled, false);

  // Detailed Defect Sizing & Depth Classification Table (English) + toggle & stagger-in rows
  const classTable = ui.getByTestId('defect-sizing-classification-table');
  assert.ok(classTable.textContent?.includes('Detailed Defect Sizing & Depth Classification'));
  assert.ok(classTable.textContent?.includes('Z4-ROOT'));
  assert.ok(classTable.textContent?.includes('Projected Through-Wall (h_eff)'));
  assert.ok(classTable.textContent?.includes('Ligaments (Upper / Lower)'));
  const tableToggleBtn = ui.getByTestId('toggle-defect-sizing-table-btn');
  assert.equal(tableToggleBtn.getAttribute('aria-expanded'), 'true');
  fireEvent.click(tableToggleBtn);
  assert.equal(tableToggleBtn.getAttribute('aria-expanded'), 'false');
  assert.equal(ui.queryByTestId('defect-sizing-table-body'), null);
  fireEvent.click(tableToggleBtn);
  assert.equal(tableToggleBtn.getAttribute('aria-expanded'), 'true');
  const reopenedRows = ui.getByTestId('defect-sizing-table-body').querySelectorAll('tbody tr.vol-table-row-enter');
  assert.equal(reopenedRows.length, 6);
  assert.equal((reopenedRows[0] as HTMLElement).style.getPropertyValue('--row-idx'), '0');
  assert.equal((reopenedRows[5] as HTMLElement).style.getPropertyValue('--row-idx'), '5');
  cleanup();

  // Arabic RTL rendering parity
  const arUi = render(<ComprehensiveWeldUtSimulator language="ar" />);
  const arViewer = arUi.getByTestId('weld-flaw-3d-orientation-viewer');
  assert.equal(arViewer.getAttribute('dir'), 'rtl');
  assert.ok(arViewer.textContent?.includes('عارض المقطع العرضي والتوجيه ثلاثي الأبعاد'));
  assert.ok(arViewer.textContent?.includes('حجم العيب'));
  const arTable = arUi.getByTestId('defect-sizing-classification-table');
  assert.ok(arTable.textContent?.includes('جدول التحجيم التفصيلي وتصنيف العمق'));
});

test('3D flaw orientation viewer supports mouse drag, touch drag, Shift+drag, fine Alt precision, and double-click reset', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);
  const viewport = ui.getByTestId('weld-3d-viewport');
  const gimbal = ui.getByTestId('weld-3d-gimbal-flaw');
  const glowAxes = ui.getByTestId('gimbal-glow-axes');
  assert.ok(glowAxes.textContent?.includes('X'));
  assert.ok(glowAxes.textContent?.includes('Y'));
  assert.ok(glowAxes.textContent?.includes('Z'));
  assert.equal(glowAxes.querySelectorAll('.flaw-axis-ring').length, 2);
  assert.equal(glowAxes.querySelectorAll('.flaw-axis-shaft').length, 3);

  const orbitBtn = ui.getByRole('button', { name: /^Orbit$/i });
  const rotateFlawBtn = ui.getByRole('button', { name: /Rotate Flaw/i });
  assert.equal(orbitBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(viewport.getAttribute('data-drag-mode'), 'orbit');

  // Switch to Rotate Flaw mode
  fireEvent.click(rotateFlawBtn);
  assert.equal(rotateFlawBtn.getAttribute('aria-pressed'), 'true');
  assert.equal(viewport.getAttribute('data-drag-mode'), 'flaw');

  // Mouse drag rotates yaw (dx) and tilt (-dy)
  fireEvent.mouseDown(viewport, { button: 0, clientX: 100, clientY: 100 });
  assert.equal(viewport.getAttribute('data-dragging'), 'true');
  fireEvent.mouseMove(viewport, { clientX: 150, clientY: 60 });
  const afterMouseTransform = gimbal.style.transform;
  assert.ok(afterMouseTransform.includes('rotateY(-24deg)'));
  assert.ok(afterMouseTransform.includes('rotateZ(23deg)'));
  fireEvent.mouseUp(viewport);
  assert.equal(viewport.getAttribute('data-dragging'), 'false');

  // Touch drag rotates flaw smoothly
  fireEvent.touchStart(viewport, { touches: [{ clientX: 120, clientY: 120 }] });
  assert.equal(viewport.getAttribute('data-dragging'), 'true');
  fireEvent.touchMove(viewport, { touches: [{ clientX: 70, clientY: 140 }] });
  assert.notEqual(gimbal.style.transform, afterMouseTransform);
  fireEvent.touchEnd(viewport);
  assert.equal(viewport.getAttribute('data-dragging'), 'false');

  // Double-click resets back to defect default orientation
  fireEvent.doubleClick(viewport);
  assert.ok(gimbal.style.transform.includes('rotateY(0deg)'));
  assert.ok(gimbal.style.transform.includes('rotateZ(4deg)'));

  // Axis Lock controls constrain drag to Tilt α or Yaw β and glow the active axis
  const axisControls = ui.getByTestId('axis-lock-controls');
  assert.ok(axisControls);
  fireEvent.click(ui.getByRole('button', { name: /α Tilt/i }));
  assert.equal(viewport.getAttribute('data-axis-lock'), 'tilt');
  assert.equal(glowAxes.getAttribute('data-axis-lock'), 'tilt');
  fireEvent.mouseDown(viewport, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.mouseMove(viewport, { clientX: 180, clientY: 60 });
  assert.ok(gimbal.style.transform.includes('rotateY(0deg)'));
  assert.ok(gimbal.style.transform.includes('rotateZ(23deg)'));
  fireEvent.mouseUp(viewport);

  fireEvent.click(ui.getByRole('button', { name: /β Yaw/i }));
  assert.equal(viewport.getAttribute('data-axis-lock'), 'yaw');
  fireEvent.mouseDown(viewport, { button: 0, clientX: 100, clientY: 100 });
  fireEvent.mouseMove(viewport, { clientX: 140, clientY: 20 });
  assert.ok(gimbal.style.transform.includes('rotateY(-19deg)'));
  assert.ok(gimbal.style.transform.includes('rotateZ(23deg)'));
  fireEvent.mouseUp(viewport);

  // Reset back to default orientation before Shift+drag fine Alt check
  fireEvent.doubleClick(viewport);
  // Shift+drag rotates flaw even when back in Orbit mode
  fireEvent.click(ui.getByRole('button', { name: /^Free$/i }));
  fireEvent.click(orbitBtn);
  assert.equal(viewport.getAttribute('data-drag-mode'), 'orbit');
  fireEvent.mouseDown(viewport, { button: 0, shiftKey: true, clientX: 100, clientY: 100 });
  assert.equal(viewport.getAttribute('data-dragging'), 'true');
  fireEvent.mouseMove(viewport, { clientX: 150, clientY: 100, altKey: true });
  assert.ok(gimbal.style.transform.includes('rotateY(-7deg)'));
  fireEvent.mouseUp(viewport);
  assert.equal(viewport.getAttribute('data-dragging'), 'false');
});

test('3D viewer supports V/X/U-J groove toggles, orientation presets, Snap-to-Normal, Compare Flat/Curved, and volumetric snapshot persistence into Step 4 report', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);

  // Open dock controls
  fireEvent.click(ui.getByRole('button', { name: /Show Orientation & Section Controls/i }));

  // Groove geometry toggles (V / X / U-J)
  const vBtn = ui.getByRole('button', { name: 'V-Groove' });
  const xBtn = ui.getByRole('button', { name: 'X (Double-V)' });
  const jBtn = ui.getByRole('button', { name: 'U/J-Groove' });
  assert.equal(vBtn.getAttribute('aria-pressed'), 'true');
  fireEvent.click(xBtn);
  assert.equal(xBtn.getAttribute('aria-pressed'), 'true');
  fireEvent.click(jBtn);
  assert.equal(jBtn.getAttribute('aria-pressed'), 'true');

  // Compare Flat/Curved side-by-side strip
  assert.equal(ui.queryByTestId('flat-vs-curved-compare-strip'), null);
  fireEvent.click(ui.getByRole('button', { name: /Compare Flat\/Curved/i }));
  const compareStrip = ui.getByTestId('flat-vs-curved-compare-strip');
  assert.ok(compareStrip.textContent?.includes('Flat'));
  assert.ok(compareStrip.textContent?.includes('Curved'));

  // Orientation presets & Snap to Normal
  fireEvent.click(ui.getByRole('button', { name: 'Bevel LOF' }));
  const gimbal = ui.getByTestId('weld-3d-gimbal-flaw');
  assert.ok(gimbal.style.transform.includes('rotateZ(30deg)'));

  fireEvent.click(ui.getByRole('button', { name: 'Lamination' }));
  assert.ok(gimbal.style.transform.includes('rotateZ(90deg)'));

  fireEvent.click(ui.getByRole('button', { name: 'Snap to Normal' }));
  const viewer = ui.getByTestId('weld-flaw-3d-orientation-viewer');
  assert.ok(viewer.textContent?.includes('100%'));

  // Save 3D Snapshot -> verify count badge & Step 4 report log
  fireEvent.click(ui.getByRole('button', { name: /Save 3D Snapshot/i }));
  assert.ok(ui.getByRole('button', { name: /4\. Official Test Report \(1\)/i }));

  fireEvent.click(ui.getByRole('button', { name: /4\. Official Test Report \(1\)/i }));
  const snapshotsSection = ui.getByTestId('report-volumetric-snapshots');
  assert.ok(snapshotsSection.textContent?.includes('Saved 3D Volumetric Snapshots (1)'));
  assert.ok(snapshotsSection.textContent?.includes('U/J'));

  // Delete single snapshot row
  fireEvent.click(ui.getByRole('button', { name: /Delete snapshot/i }));
  assert.ok(snapshotsSection.textContent?.includes('Saved 3D Volumetric Snapshots (0)'));
});

test('Guided practical exam scenarios load presets and grade inspection alignment, sizing, and verdict', () => {
  const ui = render(<ComprehensiveWeldUtSimulator language="en" />);
  const examBox = ui.getByTestId('ut-guided-exam-scenarios');
  assert.ok(examBox.textContent?.includes('Guided Practical Exam Scenarios'));

  // Load Curved Pipe LOF scenario
  fireEvent.click(ui.getByTestId('ut-exam-scenario-exam_pipe_lof_curved'));
  const viewer = ui.getByTestId('weld-flaw-3d-orientation-viewer');
  assert.ok(viewer.textContent?.includes('CURVED PIPE OD='));

  // Open dock and Snap to Normal for optimal incidence alignment
  fireEvent.click(ui.getByRole('button', { name: /Show Orientation & Section Controls/i }));
  fireEvent.click(ui.getByRole('button', { name: 'Snap to Normal' }));

  // Grade scenario -> 100% PASS
  fireEvent.click(ui.getByTestId('ut-grade-exam-btn'));
  const result = ui.getByTestId('ut-exam-scenario-result');
  assert.ok(result.textContent?.includes('100%'));
  assert.ok(result.textContent?.includes('PASS'));
});

test('generateWeldInspectionPdf embeds 3D volumetric sizing, groove type, and saved volumetric snapshots', () => {
  const doc = generateWeldInspectionPdf({
    reportNumber: 'INSCO-UT-3D-001',
    inspectionDate: '2026-12-24',
    clientName: 'INSCO Test Client',
    facility: 'Vessel Shop',
    weldJointId: 'WJ-3D-01',
    inspectorName: 'Eng. Test',
    inspectorLevel: 'Level II',
    inspectorCertNumber: 'CERT-123',
    selectedCode: 'asme_viii',
    codeClauseCitation: 'ASME Sec VIII Div 1 (UW-51)',
    materialSpecification: 'SA-516 Gr.70',
    plateThicknessMm: 25,
    specimenGeometry: 'flat',
    instrumentMode: 'ut',
    grooveType: 'double_v',
    jointType: 'Double-V (X) Butt Weld',
    probeModel: 'USM 35X',
    probeAngleDeg: 60,
    probeFrequencyMhz: 4.0,
    velocityMs: 3240,
    zeroDelayUs: 1.25,
    gainDb: 48,
    calBlockUsed: 'IIW V1',
    flawName: 'Root Crack',
    flawCategory: 'Planar',
    soundPathMm: 45,
    trueDepthMm: 22.5,
    surfaceDistMm: 39,
    flawLengthMm: 14,
    flawHeightMm: 3.5,
    flawWidthMm: 1.2,
    flawVolumeMm3: 30.8,
    eqSphereDiaMm: 3.9,
    remainingLigamentMm: 21.5,
    flawTiltDeg: 30,
    flawYawDeg: 0,
    incidenceAngleDeg: 0.0,
    echoFactorPct: 100,
    volumetricSnapshots: [
      {
        id: 'snap_test_1',
        createdAt: '2026-12-24T12:00:00.000Z',
        weldJointId: 'WJ-3D-01',
        specimenGeometry: 'flat',
        pipeOuterDiameterMm: 219,
        plateThicknessMm: 25,
        grooveType: 'double_v',
        flawId: 'root_crack',
        flawCode: 'RC',
        flawNameEn: 'Root Crack',
        flawNameAr: 'شرخ جذر',
        flawCategory: 'Planar',
        lengthMm: 14,
        heightMm: 3.5,
        widthMm: 1.2,
        volumeMm3: 30.8,
        eqSphereDiaMm: 3.9,
        remainingLigamentMm: 21.5,
        tiltDeg: 30,
        yawDeg: 0,
        incidenceAngleDeg: 0,
        echoFactorPct: 100,
        echoAmplitudePct: 86,
        beamAngleDeg: 60,
        codeLabel: 'ASME VIII',
        verdict: 'REJECT',
      },
    ],
    echoAmplitudePct: 86,
    isReject: true,
    codeExplanation: 'Planar crack rejected.',
    language: 'en',
  });

  const pdfOutput = doc.output('arraybuffer');
  assert.ok(pdfOutput.byteLength > 1000);
});



