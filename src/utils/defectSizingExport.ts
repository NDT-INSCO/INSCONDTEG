import { jsPDF } from 'jspdf';
import {
  DefectCodeToleranceResult,
  ExtendedWeldFlawId,
  getDefectCodeTolerance,
} from '../data/utWeldDefectsCatalog';

export type CodeVerdictStatus = 'pass' | 'fail';

export interface CodeVerdictCell {
  codeId: 'asme_viii' | 'api_1104' | 'iso_11666';
  shortLabel: string;
  status: CodeVerdictStatus;
  clauseRef: string;
  reason: { en: string; ar: string };
}

export interface SizingExportRow {
  metric: string;
  value: string;
  proportion: string;
  classification: string;
  verdicts: CodeVerdictCell[];
}

export interface SizingExportMetadata {
  language: 'en' | 'ar';
  flawId: ExtendedWeldFlawId;
  flawCodeSymbol: string;
  flawNameEn: string;
  flawNameAr: string;
  specimenGeometry: 'flat' | 'curved';
  pipeOuterDiameterMm: number;
  plateThicknessMm: number;
  grooveType: 'single_v' | 'double_v' | 'j_groove';
  beamAngleDeg: number;
  tiltDeg: number;
  yawDeg: number;
  incidenceAngleDeg: number;
  wallLossPct: number;
  volumeMm3: number;
  isVolumetric: boolean;
  depthZoneCode: string;
  depthZoneLabel: string;
  wallLossSeverityLabel: string;
  currentDepthMm?: number;
  baseDepthMm?: number;
  waveMode?: 'shear' | 'longitudinal';
  decayedEchoPct?: number;
  attenuationDb?: number;
  refEchoPct?: number;
  overallVerdicts: {
    asme: DefectCodeToleranceResult;
    api: DefectCodeToleranceResult;
    iso: DefectCodeToleranceResult;
  };
}

export interface MultiCodeSizingEvaluation {
  overall: {
    asme: DefectCodeToleranceResult;
    api: DefectCodeToleranceResult;
    iso: DefectCodeToleranceResult;
  };
  envelopeVerdicts: CodeVerdictCell[];
  heightVerdicts: CodeVerdictCell[];
  volumeVerdicts: CodeVerdictCell[];
  depthZoneVerdicts: CodeVerdictCell[];
  ligamentVerdicts: CodeVerdictCell[];
  orientationVerdicts: CodeVerdictCell[];
}

export function evaluateDefectMultiCodeVerdicts(params: {
  flawId: ExtendedWeldFlawId;
  plateThicknessMm: number;
  lengthMm: number;
  effThroughWallHMm: number;
  wallLossPct: number;
  remainingLigamentMm: number;
  depthZoneCode: string;
  isVolumetric: boolean;
  incidenceAngleDeg: number;
  echoAmplitudePct?: number;
}): MultiCodeSizingEvaluation {
  const {
    flawId,
    plateThicknessMm,
    lengthMm,
    effThroughWallHMm,
    wallLossPct,
    remainingLigamentMm,
    depthZoneCode,
    isVolumetric,
    incidenceAngleDeg,
    echoAmplitudePct,
  } = params;

  const t = Math.max(6, plateThicknessMm);
  const measured = {
    lengthMm,
    heightMm: effThroughWallHMm,
    pctDac: echoAmplitudePct,
  };

  const asme = getDefectCodeTolerance(flawId, 'asme_viii', t, measured);
  const api = getDefectCodeTolerance(flawId, 'api_1104', t, measured);
  const iso = getDefectCodeTolerance(flawId, 'iso_11666', t, measured);

  const cell = (
    codeId: CodeVerdictCell['codeId'],
    shortLabel: string,
    tol: DefectCodeToleranceResult,
    fail: boolean,
    enReason: string,
    arReason: string,
  ): CodeVerdictCell => ({
    codeId,
    shortLabel,
    status: fail ? 'fail' : 'pass',
    clauseRef: tol.clauseRef,
    reason: { en: enReason, ar: arReason },
  });

  // 1. Envelope (L × Δh × W) — Length check against code maxLengthMm
  const envelopeVerdicts: CodeVerdictCell[] = [
    cell(
      'asme_viii',
      'ASME',
      asme,
      asme.isZeroTolerance || lengthMm > asme.maxLengthMm,
      asme.isZeroTolerance
        ? `Zero tolerance planar length (${lengthMm.toFixed(1)} mm > 0 mm)`
        : `L=${lengthMm.toFixed(1)} mm vs limit ${asme.maxLengthMm.toFixed(1)} mm`,
      asme.isZeroTolerance
        ? `صفر سماحية للعيوب المستوية (${lengthMm.toFixed(1)} مم > 0 مم)`
        : `الطول ${lengthMm.toFixed(1)} مم مقابل الحد ${asme.maxLengthMm.toFixed(1)} مم`,
    ),
    cell(
      'api_1104',
      'API',
      api,
      api.isZeroTolerance || lengthMm > api.maxLengthMm,
      api.isZeroTolerance
        ? `Zero tolerance planar length (${lengthMm.toFixed(1)} mm > 0 mm)`
        : `L=${lengthMm.toFixed(1)} mm vs limit ${api.maxLengthMm.toFixed(1)} mm`,
      api.isZeroTolerance
        ? `صفر سماحية للعيوب المستوية (${lengthMm.toFixed(1)} مم > 0 مم)`
        : `الطول ${lengthMm.toFixed(1)} مم مقابل الحد ${api.maxLengthMm.toFixed(1)} مم`,
    ),
    cell(
      'iso_11666',
      'ISO',
      iso,
      iso.isZeroTolerance || lengthMm > iso.maxLengthMm,
      iso.isZeroTolerance
        ? `Zero tolerance planar length (${lengthMm.toFixed(1)} mm > 0 mm)`
        : `L=${lengthMm.toFixed(1)} mm vs limit ${iso.maxLengthMm.toFixed(1)} mm`,
      iso.isZeroTolerance
        ? `صفر سماحية للعيوب المستوية (${lengthMm.toFixed(1)} مم > 0 مم)`
        : `الطول ${lengthMm.toFixed(1)} مم مقابل الحد ${iso.maxLengthMm.toFixed(1)} مم`,
    ),
  ];

  // 2. Projected Through-Wall Height (h_eff) — Height / wall-loss % check
  const asmeHLimit = asme.maxHeightOrDepthMm ?? Number((t * 0.2).toFixed(1));
  const apiHLimit = api.maxHeightOrDepthMm ?? Number((t * 0.25).toFixed(1));
  const isoHLimit = iso.maxHeightOrDepthMm ?? Number((t * 0.15).toFixed(1));
  const heightVerdicts: CodeVerdictCell[] = [
    cell(
      'asme_viii',
      'ASME',
      asme,
      asme.isZeroTolerance || effThroughWallHMm > asmeHLimit,
      asme.isZeroTolerance
        ? `Planar height prohibited (h_eff=${effThroughWallHMm.toFixed(2)} mm)`
        : `h_eff=${effThroughWallHMm.toFixed(2)} mm vs limit ${asmeHLimit.toFixed(1)} mm (${wallLossPct.toFixed(1)}% t)`,
      asme.isZeroTolerance
        ? `الارتفاع ممنوع للعيوب المستوية (${effThroughWallHMm.toFixed(2)} مم)`
        : `الارتفاع ${effThroughWallHMm.toFixed(2)} مم مقابل الحد ${asmeHLimit.toFixed(1)} مم`,
    ),
    cell(
      'api_1104',
      'API',
      api,
      api.isZeroTolerance || effThroughWallHMm > apiHLimit,
      api.isZeroTolerance
        ? `Planar height prohibited (h_eff=${effThroughWallHMm.toFixed(2)} mm)`
        : `h_eff=${effThroughWallHMm.toFixed(2)} mm vs limit ${apiHLimit.toFixed(1)} mm (${wallLossPct.toFixed(1)}% t)`,
      api.isZeroTolerance
        ? `الارتفاع ممنوع للعيوب المستوية (${effThroughWallHMm.toFixed(2)} مم)`
        : `الارتفاع ${effThroughWallHMm.toFixed(2)} مم مقابل الحد ${apiHLimit.toFixed(1)} مم`,
    ),
    cell(
      'iso_11666',
      'ISO',
      iso,
      iso.isZeroTolerance || effThroughWallHMm > isoHLimit,
      iso.isZeroTolerance
        ? `Planar height prohibited (h_eff=${effThroughWallHMm.toFixed(2)} mm)`
        : `h_eff=${effThroughWallHMm.toFixed(2)} mm vs limit ${isoHLimit.toFixed(1)} mm (${wallLossPct.toFixed(1)}% t)`,
      iso.isZeroTolerance
        ? `الارتفاع ممنوع للعيوب المستوية (${effThroughWallHMm.toFixed(2)} مم)`
        : `الارتفاع ${effThroughWallHMm.toFixed(2)} مم مقابل الحد ${isoHLimit.toFixed(1)} مم`,
    ),
  ];

  // 3. Volume & Equivalent Sphere — Overall discontinuity nature acceptance
  const volumeVerdicts: CodeVerdictCell[] = [
    cell(
      'asme_viii',
      'ASME',
      asme,
      asme.reject,
      asme.evaluationExplanation.en,
      asme.evaluationExplanation.ar,
    ),
    cell(
      'api_1104',
      'API',
      api,
      api.reject,
      api.evaluationExplanation.en,
      api.evaluationExplanation.ar,
    ),
    cell(
      'iso_11666',
      'ISO',
      iso,
      iso.reject,
      iso.evaluationExplanation.en,
      iso.evaluationExplanation.ar,
    ),
  ];

  // 4. Depth Center & Through-Wall Span — Root / surface exposure rule
  const isRoot = depthZoneCode === 'Z4-ROOT';
  const isCap = depthZoneCode === 'Z1-CAP';
  const depthZoneVerdicts: CodeVerdictCell[] = [
    cell(
      'asme_viii',
      'ASME',
      asme,
      isRoot && !isVolumetric,
      isRoot && !isVolumetric
        ? 'Planar indication in Z4-ROOT rejected per ASME VIII UW-51'
        : `Zone ${depthZoneCode} within allowable subsurface envelope`,
      isRoot && !isVolumetric
        ? 'عيب مستوٍ في منطقة الجذر Z4 مرفوض وفق ASME VIII'
        : `منطقة العمق ${depthZoneCode} ضمن النطاق المسموح تحت السطح`,
    ),
    cell(
      'api_1104',
      'API',
      api,
      (isRoot && !isVolumetric) || (isCap && api.isZeroTolerance),
      isRoot && !isVolumetric
        ? 'Root-zone planar indication rejected per API 1104 Sec. 9'
        : isCap && api.isZeroTolerance
        ? 'Surface-breaking planar defect rejected per API 1104'
        : `Zone ${depthZoneCode} evaluated by length/depth rule`,
      isRoot && !isVolumetric
        ? 'عيب مستوٍ بمنطقة الجذر مرفوض وفق API 1104'
        : isCap && api.isZeroTolerance
        ? 'عيب مستوٍ سطحي مرفوض وفق API 1104'
        : `منطقة العمق ${depthZoneCode} خاضعة لقيد الطول والعمق`,
    ),
    cell(
      'iso_11666',
      'ISO',
      iso,
      isRoot || (isCap && !isVolumetric),
      isRoot
        ? 'Z4-ROOT requires strict rejection/review under ISO 11666 AL2'
        : isCap && !isVolumetric
        ? 'Z1-CAP planar flaw rejected under ISO 11666 AL2'
        : `Zone ${depthZoneCode} acceptable if echo ≤ H0`,
      isRoot
        ? 'منطقة الجذر Z4 تتطلب رفضاً/مراجعة مشددة وفق ISO 11666'
        : isCap && !isVolumetric
        ? 'عيب مستوٍ قرب السطح Z1 مرفوض وفق ISO 11666'
        : `منطقة العمق ${depthZoneCode} مقبولة إذا كان الصدى ≤ H0`,
    ),
  ];

  // 5. Ligaments (Upper / Lower) — Remaining wall thickness ratio
  const ligPct = (remainingLigamentMm / t) * 100;
  const ligamentVerdicts: CodeVerdictCell[] = [
    cell(
      'asme_viii',
      'ASME',
      asme,
      ligPct < 25,
      `Remaining ligament ${ligPct.toFixed(1)}% of t (min 25%)`,
      `الرباط المتبقي ${ligPct.toFixed(1)}% من السماكة (الحد الأدنى 25%)`,
    ),
    cell(
      'api_1104',
      'API',
      api,
      ligPct < 20,
      `Remaining ligament ${ligPct.toFixed(1)}% of t (min 20%)`,
      `الرباط المتبقي ${ligPct.toFixed(1)}% من السماكة (الحد الأدنى 20%)`,
    ),
    cell(
      'iso_11666',
      'ISO',
      iso,
      ligPct < 30,
      `Remaining ligament ${ligPct.toFixed(1)}% of t (min 30%)`,
      `الرباط المتبقي ${ligPct.toFixed(1)}% من السماكة (الحد الأدنى 30%)`,
    ),
  ];

  // 6. Orientation & Acoustic Efficiency — Specular detection reliability / echo check
  const highEcho = typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 80;
  const poorAngle = !isVolumetric && incidenceAngleDeg > 35;
  const orientationVerdicts: CodeVerdictCell[] = [
    cell(
      'asme_viii',
      'ASME',
      asme,
      highEcho || poorAngle,
      highEcho
        ? `Echo ${echoAmplitudePct}% FSH exceeds ASME DAC review threshold`
        : poorAngle
        ? `Grazing angle θᵢ=${incidenceAngleDeg.toFixed(1)}° (>35°) — re-scan recommended`
        : `Incidence θᵢ=${incidenceAngleDeg.toFixed(1)}° within optimal detection cone`,
      highEcho
        ? `الصدى ${echoAmplitudePct}% FSH يتجاوز حد المراجعة DAC`
        : poorAngle
        ? `زاوية سقوط حادة ${incidenceAngleDeg.toFixed(1)}° (>35°) — يوصى بإعادة الفحص`
        : `زاوية السقوط ${incidenceAngleDeg.toFixed(1)}° ضمن نطاق الكشف المثالي`,
    ),
    cell(
      'api_1104',
      'API',
      api,
      (typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 100) || poorAngle,
      typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 100
        ? `Echo ${echoAmplitudePct}% FSH exceeds API 1104 100% ref`
        : poorAngle
        ? `Grazing angle θᵢ=${incidenceAngleDeg.toFixed(1)}° (>35°) — alternate wedge angle`
        : `Acoustic alignment acceptable (θᵢ=${incidenceAngleDeg.toFixed(1)}°)`,
      typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 100
        ? `الصدى ${echoAmplitudePct}% FSH يتجاوز المرجع 100%`
        : poorAngle
        ? `زاوية حادة ${incidenceAngleDeg.toFixed(1)}° (>35°) — غيّر زاوية المجس`
        : `التوافق الصوتي مقبول (${incidenceAngleDeg.toFixed(1)}°)`,
    ),
    cell(
      'iso_11666',
      'ISO',
      iso,
      (typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 60) || (!isVolumetric && incidenceAngleDeg > 25),
      typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 60
        ? `Echo ${echoAmplitudePct}% FSH exceeds ISO 11666 AL2 eval level`
        : !isVolumetric && incidenceAngleDeg > 25
        ? `Incidence θᵢ=${incidenceAngleDeg.toFixed(1)}° (>25°) requires multi-angle scan`
        : `ISO AL2 alignment OK (θᵢ=${incidenceAngleDeg.toFixed(1)}°)`,
      typeof echoAmplitudePct === 'number' && echoAmplitudePct >= 60
        ? `الصدى ${echoAmplitudePct}% FSH يتجاوز مستوى التقييم AL2`
        : !isVolumetric && incidenceAngleDeg > 25
        ? `زاوية السقوط ${incidenceAngleDeg.toFixed(1)}° (>25°) تتطلب فحصاً متعدد الزوايا`
        : `توجيه ISO AL2 مقبول (${incidenceAngleDeg.toFixed(1)}°)`,
    ),
  ];

  return {
    overall: { asme, api, iso },
    envelopeVerdicts,
    heightVerdicts,
    volumeVerdicts,
    depthZoneVerdicts,
    ligamentVerdicts,
    orientationVerdicts,
  };
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Generates a UTF-8 BOM CSV containing metadata, sizing metrics, and live ASME/API/ISO verdicts per row.
 */
export function buildDefectSizingCsv(meta: SizingExportMetadata, rows: SizingExportRow[]): string {
  const isAr = meta.language === 'ar';
  const verdictWord = (status: CodeVerdictStatus) =>
    isAr ? (status === 'fail' ? 'مرفوض' : 'مقبول') : status === 'fail' ? 'FAIL' : 'PASS';

  const lines: string[] = [];
  lines.push(
    [
      isAr ? 'معرف العيب' : 'Flaw Code',
      meta.flawCodeSymbol,
      isAr ? 'اسم العيب' : 'Flaw Name',
      isAr ? meta.flawNameAr : meta.flawNameEn,
      isAr ? 'الهندسة' : 'Geometry',
      meta.specimenGeometry === 'curved'
        ? `Curved Pipe OD=${meta.pipeOuterDiameterMm}mm`
        : 'Flat Plate',
      isAr ? 'السماكة t (مم)' : 'Thickness t (mm)',
      meta.plateThicknessMm.toFixed(1),
      isAr ? 'التوجيه α / β' : 'Orientation α / β',
      `a=${meta.tiltDeg}° / b=${meta.yawDeg}°`,
      'ASME VIII',
      meta.overallVerdicts.asme.reject ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT',
      'API 1104',
      meta.overallVerdicts.api.reject ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT',
      'ISO 11666',
      meta.overallVerdicts.iso.reject ? (isAr ? 'مرفوض' : 'REJECT') : isAr ? 'مقبول' : 'ACCEPT',
    ]
      .map(escapeCsvCell)
      .join(','),
  );

  lines.push('');
  lines.push(
    [
      isAr ? 'المعيار الهندسي' : 'Parameter',
      isAr ? 'القيمة المقاسة' : 'Measured Value',
      isAr ? 'النسبة / المعادلة' : 'Ratio / Model',
      isAr ? 'التصنيف الفني' : 'Classification',
      'ASME VIII',
      isAr ? 'مرجع ASME' : 'ASME Clause',
      'API 1104',
      isAr ? 'مرجع API' : 'API Clause',
      'ISO 11666',
      isAr ? 'مرجع ISO' : 'ISO Clause',
    ]
      .map(escapeCsvCell)
      .join(','),
  );

  for (const row of rows) {
    const asme = row.verdicts.find((v) => v.codeId === 'asme_viii');
    const api = row.verdicts.find((v) => v.codeId === 'api_1104');
    const iso = row.verdicts.find((v) => v.codeId === 'iso_11666');
    lines.push(
      [
        row.metric,
        row.value,
        row.proportion,
        row.classification,
        asme ? verdictWord(asme.status) : '-',
        asme?.clauseRef ?? '-',
        api ? verdictWord(api.status) : '-',
        api?.clauseRef ?? '-',
        iso ? verdictWord(iso.status) : '-',
        iso?.clauseRef ?? '-',
      ]
        .map(escapeCsvCell)
        .join(','),
    );
  }

  // Prepend UTF-8 BOM for clean Excel display of Arabic and symbols (×, °, Ø, Δ)
  return `\uFEFF${lines.join('\r\n')}`;
}

function toAsciiSafe(input: string): string {
  return input
    .replace(/×/g, 'x')
    .replace(/°/g, ' deg')
    .replace(/Δ/g, 'd')
    .replace(/α/g, 'alpha')
    .replace(/β/g, 'beta')
    .replace(/θᵢ/g, 'theta_i')
    .replace(/Ø/g, 'Dia ')
    .replace(/π/g, 'pi')
    .replace(/·/g, '|')
    .replace(/—|–/g, '-')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/³/g, '3')
    .replace(/[^\x20-\x7E]/g, '');
}

/**
 * Generates a compact landscape A4 jsPDF document containing the defect sizing table & ASME/API/ISO verdicts.
 * Uses ASCII-safe Latin engineering labels to ensure crisp glyph rendering with standard built-in PDF fonts.
 */
export function buildDefectSizingPdf(
  meta: SizingExportMetadata,
  englishRows: SizingExportRow[],
): jsPDF {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 12;
  let y = 14;

  // Header Banner
  doc.setFillColor(15, 23, 42);
  doc.rect(margin, y - 6, pageW - margin * 2, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('3D Defect Sizing & Multi-Code Acceptance Sheet', margin + 4, y + 1);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `Generated: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC  |  Flaw: ${meta.flawCodeSymbol} (${toAsciiSafe(meta.flawNameEn)})  |  Groove: ${meta.grooveType.toUpperCase()}`,
    margin + 4,
    y + 7.5,
  );
  y += 18;

  // Specimen & Orientation Summary Row
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  const geomLabel =
    meta.specimenGeometry === 'curved'
      ? `Curved Pipe OD=${meta.pipeOuterDiameterMm} mm`
      : 'Flat Plate';
  doc.text(
    `Geometry: ${geomLabel}   |   Thickness t = ${meta.plateThicknessMm.toFixed(1)} mm   |   Beam = ${meta.beamAngleDeg} deg   |   Tilt alpha = ${meta.tiltDeg} deg   |   Yaw beta = ${meta.yawDeg} deg   |   Wall Loss = ${meta.wallLossPct.toFixed(1)}%   |   Volume = ${meta.volumeMm3.toFixed(1)} mm3`,
    margin,
    y,
  );
  y += 6;

  // Overall Code Badges
  const badges: Array<{ label: string; reject: boolean; cite: string }> = [
    { label: 'ASME VIII', reject: meta.overallVerdicts.asme.reject, cite: meta.overallVerdicts.asme.clauseRef },
    { label: 'API 1104', reject: meta.overallVerdicts.api.reject, cite: meta.overallVerdicts.api.clauseRef },
    { label: 'ISO 11666', reject: meta.overallVerdicts.iso.reject, cite: meta.overallVerdicts.iso.clauseRef },
  ];
  const badgeW = 86;
  badges.forEach((b, idx) => {
    const bx = margin + idx * (badgeW + 7.5);
    if (b.reject) {
      doc.setFillColor(255, 241, 242);
      doc.setDrawColor(225, 29, 72);
    } else {
      doc.setFillColor(236, 253, 245);
      doc.setDrawColor(5, 150, 105);
    }
    doc.roundedRect(bx, y, badgeW, 11, 1.5, 1.5, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(b.reject ? 190 : 6, b.reject ? 18 : 95, b.reject ? 60 : 70);
    doc.text(`${b.label}: ${b.reject ? 'REJECT' : 'ACCEPT'}`, bx + 3, y + 4.8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(71, 85, 105);
    doc.text(toAsciiSafe(b.cite), bx + 3, y + 8.8);
  });
  y += 17;

  // Table Columns (total = 273mm inside 297 - 24 margins)
  const cols = [
    { title: 'Parameter', width: 58 },
    { title: 'Measured Value', width: 51 },
    { title: 'Ratio / Model', width: 42 },
    { title: 'Classification', width: 47 },
    { title: 'ASME VIII', width: 25 },
    { title: 'API 1104', width: 25 },
    { title: 'ISO 11666', width: 25 },
  ];

  // Table Header
  const tableW = cols.reduce((acc, c) => acc + c.width, 0);
  let cx = margin;
  doc.setFillColor(30, 41, 59);
  doc.rect(margin, y, tableW, 7.5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  cols.forEach((col) => {
    doc.text(col.title, cx + 2, y + 5.0);
    cx += col.width;
  });
  y += 7.5;

  // Table Rows (compact 9.5mm height so Echo Decay Chart fits cleanly on the same landscape page)
  const rowH = 9.5;
  englishRows.forEach((row, idx) => {
    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, y, tableW, rowH, 'F');
    }
    doc.setDrawColor(203, 213, 225);
    cx = margin;

    const textCells = [
      toAsciiSafe(row.metric),
      toAsciiSafe(row.value),
      toAsciiSafe(row.proportion),
      toAsciiSafe(row.classification),
    ];

    textCells.forEach((txt, cIdx) => {
      doc.rect(cx, y, cols[cIdx].width, rowH);
      doc.setFont('helvetica', cIdx === 1 ? 'bold' : 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(15, 23, 42);
      const wrapped = doc.splitTextToSize(txt, cols[cIdx].width - 3).slice(0, 2);
      doc.text(wrapped, cx + 1.8, y + (wrapped.length > 1 ? 3.9 : 5.6));
      cx += cols[cIdx].width;
    });

    (['asme_viii', 'api_1104', 'iso_11666'] as const).forEach((codeId, vIdx) => {
      const col = cols[4 + vIdx];
      const v = row.verdicts.find((item) => item.codeId === codeId);
      const isFail = v?.status === 'fail';
      doc.setFillColor(isFail ? 255 : 236, isFail ? 228 : 253, isFail ? 230 : 245);
      doc.rect(cx, y, col.width, rowH, 'FD');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(isFail ? 190 : 4, isFail ? 18 : 120, isFail ? 60 : 87);
      doc.text(isFail ? 'FAIL' : 'PASS', cx + col.width / 2, y + 5.7, { align: 'center' });
      cx += col.width;
    });

    y += rowH;
  });

  // Vector Depth vs. Echo Amplitude Decay Curve Chart
  const chartTop = Math.max(y + 8, 128);
  const chartH = 48;
  const chartX = margin + 16;
  const chartW = tableW - 22;
  const chartY = chartTop + 7;
  const safeT = Math.max(6, meta.plateThicknessMm);
  const currentD = Math.max(0.5, Math.min(safeT, meta.currentDepthMm ?? safeT * 0.5));
  const baseD = Math.max(1, meta.baseDepthMm ?? currentD);
  const refEcho = Math.max(10, Math.min(82, meta.refEchoPct ?? 82));
  const waveMode = meta.waveMode === 'longitudinal' ? 'longitudinal' : 'shear';

  // Chart Box & Title
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margin, chartTop - 2, tableW, chartH + 17, 1.5, 1.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(15, 23, 42);
  doc.text('Ultrasonic Depth vs. Echo Amplitude Decay Curve (Beam-Spread 1/r + Material Attenuation)', margin + 3, chartTop + 3.2);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Wave: ${(meta.waveMode || 'shear').toUpperCase()}  |  Active Point: d=${currentD.toFixed(1)} mm (${((currentD / safeT) * 100).toFixed(0)}% t)  |  Echo: ${meta.decayedEchoPct ?? refEcho}% FSH  |  Loss: -${(meta.attenuationDb ?? 0).toFixed(1)} dB`,
    pageW - margin - 3,
    chartTop + 3.2,
    { align: 'right' },
  );

  // Grid & Axes
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.2);
  [0, 25, 50, 75, 100].forEach((pct) => {
    const gy = chartY + chartH - (pct / 100) * chartH;
    doc.line(chartX, gy, chartX + chartW, gy);
    doc.setFontSize(6.6);
    doc.setTextColor(100, 116, 139);
    doc.text(`${pct}%`, chartX - 2, gy + 1.1, { align: 'right' });
  });

  // 80% DAC reference line
  const dacY = chartY + chartH - 0.8 * chartH;
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.3);
  doc.line(chartX, dacY, chartX + chartW, dacY);
  doc.setFontSize(6.2);
  doc.setTextColor(180, 83, 9);
  doc.text('80% DAC Ref', chartX + chartW - 2, dacY - 1, { align: 'right' });

  // X-axis ticks (0% to 100% of wall thickness)
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.3);
  doc.line(chartX, chartY, chartX, chartY + chartH);
  doc.line(chartX, chartY + chartH, chartX + chartW, chartY + chartH);
  for (let i = 0; i <= 4; i++) {
    const dTick = (safeT * i) / 4;
    const gx = chartX + (chartW * i) / 4;
    doc.setFontSize(6.6);
    doc.setTextColor(100, 116, 139);
    doc.text(`${dTick.toFixed(1)} mm`, gx, chartY + chartH + 4, { align: i === 0 ? 'left' : i === 4 ? 'right' : 'center' });
  }

  // Decay Curve Samples
  const sampleEchoAt = (depthMm: number) =>
    computeEchoDecaySample({
      depthMm,
      baseDepthMm: baseD,
      beamAngleDeg: meta.beamAngleDeg,
      waveMode,
      refEchoPct: refEcho,
    }).echoPct;

  doc.setDrawColor(8, 145, 178);
  doc.setLineWidth(0.75);
  const steps = 36;
  let prevPx = chartX;
  let prevPy = chartY + chartH - (sampleEchoAt(1) / 100) * chartH;
  for (let i = 1; i <= steps; i++) {
    const d = 1 + ((safeT - 1) * i) / steps;
    const px = chartX + (d / safeT) * chartW;
    const py = chartY + chartH - (sampleEchoAt(d) / 100) * chartH;
    doc.line(prevPx, prevPy, px, py);
    prevPx = px;
    prevPy = py;
  }

  // Highlight Active Flaw Depth Marker
  const markerEcho = meta.decayedEchoPct ?? sampleEchoAt(currentD);
  const mx = chartX + (currentD / safeT) * chartW;
  const my = chartY + chartH - (markerEcho / 100) * chartH;
  doc.setFillColor(225, 29, 72);
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(0.4);
  doc.circle(mx, my, 1.8, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(190, 18, 60);
  const labelAlign = mx > chartX + chartW * 0.72 ? 'right' : 'left';
  doc.text(
    `d=${currentD.toFixed(1)}mm (${markerEcho.toFixed(0)}% FSH)`,
    labelAlign === 'right' ? mx - 3 : mx + 3,
    Math.max(chartY + 3, my - 2),
    { align: labelAlign },
  );

  // Footer
  const footerY = Math.min(200, chartTop + chartH + 20);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'Note: Automated educational evaluation based on ASME Sec VIII Div. 1 (UW-51 / App. 12), API 1104 Sec. 9 & 11.4, and ISO 11666 AL2. Verify against project WPS/NDT procedures.',
    margin,
    footerY,
  );

  return doc;
}

export function triggerCsvDownload(csvContent: string, filename: string): void {
  if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') return;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface EchoDecayParams {
  depthMm: number;
  baseDepthMm: number;
  beamAngleDeg: number;
  waveMode?: 'shear' | 'longitudinal';
  refEchoPct?: number;
}

export interface EchoDecaySample {
  soundPathMm: number;
  baseSoundPathMm: number;
  rawAttenDb: number;
  attenuationDb: number;
  decayFactor: number;
  echoPct: number;
}

/**
 * Shared 1/r beam-spread + steel material attenuation decay model used across
 * the 3D flaw viewer, live A-Scan/S-Scan overlays, and exported PDF charts.
 */
export function computeEchoDecaySample(params: EchoDecayParams): EchoDecaySample {
  const cosTheta = Math.max(0.15, Math.cos((params.beamAngleDeg * Math.PI) / 180));
  const safeDepth = Math.max(0.5, params.depthMm);
  const safeBase = Math.max(1, params.baseDepthMm);
  const soundPathMm = safeDepth / cosTheta;
  const baseSoundPathMm = safeBase / cosTheta;
  const attenDbPerMm = params.waveMode === 'longitudinal' ? 0.01 : 0.018;
  const rawAttenDb =
    (soundPathMm - baseSoundPathMm) * attenDbPerMm +
    20 * Math.log10(Math.max(0.35, soundPathMm / baseSoundPathMm));
  const attenuationDb = Math.max(0, Number(rawAttenDb.toFixed(1)));
  const decayFactor = Math.min(1.18, Math.max(0.12, Math.pow(10, -rawAttenDb / 20)));
  const safeRef =
    typeof params.refEchoPct === 'number' && params.refEchoPct > 0
      ? Math.max(10, Math.min(82, params.refEchoPct))
      : 82;
  const echoPct = Math.max(2, Math.min(100, Math.round(safeRef * decayFactor)));
  return {
    soundPathMm,
    baseSoundPathMm,
    rawAttenDb,
    attenuationDb,
    decayFactor,
    echoPct,
  };
}
