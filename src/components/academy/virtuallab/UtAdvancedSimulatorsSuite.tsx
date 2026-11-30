import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Compass,
  Grid3X3,
  Layers,
  Radar,
  RotateCcw,
  Ruler,
  Sliders,
  Target,
  Waves,
  XCircle,
} from 'lucide-react';
import { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';

export type UtAdvancedTabId = 'snell_critical' | 'dgs_sizing' | 'corrosion_cscan';
export type UtWedgeId = 'perspex' | 'water' | 'rexolite';
export type UtSpecimenMaterialId = 'carbon_steel' | 'stainless_steel' | 'aluminum' | 'titanium';
export type UtCorrosionScenarioId = 'pitting_cluster' | 'erosion_channel' | 'midwall_lamination';

export interface UtWedgeSpec {
  id: UtWedgeId;
  labelEn: string;
  labelAr: string;
  velocityMs: number;
  densityGcm3: number;
}

export interface UtSpecimenMaterialSpec {
  id: UtSpecimenMaterialId;
  labelEn: string;
  labelAr: string;
  longVelocityMs: number;
  shearVelocityMs: number;
  rayleighVelocityMs: number;
  densityGcm3: number;
}

export const UT_WEDGES: Record<UtWedgeId, UtWedgeSpec> = {
  perspex: {
    id: 'perspex',
    labelEn: 'Perspex / Acrylic (2730 m/s)',
    labelAr: 'برسبكس / أكريليك (2730 m/s)',
    velocityMs: 2730,
    densityGcm3: 1.18,
  },
  water: {
    id: 'water',
    labelEn: 'Water Immersion (1480 m/s)',
    labelAr: 'غمر مائي (1480 m/s)',
    velocityMs: 1480,
    densityGcm3: 1.0,
  },
  rexolite: {
    id: 'rexolite',
    labelEn: 'Rexolite Cross-Linked (2337 m/s)',
    labelAr: 'ريكسولايت قياسي (2337 m/s)',
    velocityMs: 2337,
    densityGcm3: 1.05,
  },
};

export const UT_SPECIMEN_MATERIALS: Record<UtSpecimenMaterialId, UtSpecimenMaterialSpec> = {
  carbon_steel: {
    id: 'carbon_steel',
    labelEn: 'Carbon Steel (VL 5900 / VS 3240 m/s)',
    labelAr: 'صلب كربوني (VL 5900 / VS 3240 m/s)',
    longVelocityMs: 5900,
    shearVelocityMs: 3240,
    rayleighVelocityMs: 2980,
    densityGcm3: 7.85,
  },
  stainless_steel: {
    id: 'stainless_steel',
    labelEn: 'Austenitic Stainless (VL 5790 / VS 3100 m/s)',
    labelAr: 'ستانلس ستيل (VL 5790 / VS 3100 m/s)',
    longVelocityMs: 5790,
    shearVelocityMs: 3100,
    rayleighVelocityMs: 2860,
    densityGcm3: 7.9,
  },
  aluminum: {
    id: 'aluminum',
    labelEn: 'Aluminum Alloy (VL 6320 / VS 3130 m/s)',
    labelAr: 'سبائك الألومنيوم (VL 6320 / VS 3130 m/s)',
    longVelocityMs: 6320,
    shearVelocityMs: 3130,
    rayleighVelocityMs: 2905,
    densityGcm3: 2.7,
  },
  titanium: {
    id: 'titanium',
    labelEn: 'Titanium Ti-6Al-4V (VL 6100 / VS 3120 m/s)',
    labelAr: 'تيتانيوم (VL 6100 / VS 3120 m/s)',
    longVelocityMs: 6100,
    shearVelocityMs: 3120,
    rayleighVelocityMs: 2890,
    densityGcm3: 4.5,
  },
};

export interface SnellModeConversionResult {
  incidentDeg: number;
  firstCriticalDeg: number;
  secondCriticalDeg: number;
  refractedLongDeg: number | null;
  refractedShearDeg: number | null;
  regime: 'dual_mode' | 'pure_shear' | 'surface_rayleigh';
  wedgeImpedanceMRayl: number;
  specimenLongImpedanceMRayl: number;
  specimenShearImpedanceMRayl: number;
  energyShares: {
    longitudinalPct: number;
    shearPct: number;
    surfacePct: number;
    reflectedPct: number;
  };
}

export function computeSnellModeConversion(input: {
  wedgeId: UtWedgeId;
  materialId: UtSpecimenMaterialId;
  incidentDeg: number;
}): SnellModeConversionResult {
  const wedge = UT_WEDGES[input.wedgeId];
  const mat = UT_SPECIMEN_MATERIALS[input.materialId];
  const incidentDeg = Math.max(0, Math.min(75, Number(input.incidentDeg)));

  const rad = (incidentDeg * Math.PI) / 180;
  const sinInc = Math.sin(rad);

  const ratioL = Math.min(1, wedge.velocityMs / mat.longVelocityMs);
  const ratioS = Math.min(1, wedge.velocityMs / mat.shearVelocityMs);
  const firstCriticalDeg = Number(((Math.asin(ratioL) * 180) / Math.PI).toFixed(2));
  const secondCriticalDeg = Number(((Math.asin(ratioS) * 180) / Math.PI).toFixed(2));

  const sinThetaL = (sinInc * mat.longVelocityMs) / wedge.velocityMs;
  const sinThetaS = (sinInc * mat.shearVelocityMs) / wedge.velocityMs;

  const refractedLongDeg =
    sinThetaL < 0.9995 ? Number(((Math.asin(sinThetaL) * 180) / Math.PI).toFixed(1)) : null;
  const refractedShearDeg =
    sinThetaS < 0.9995 ? Number(((Math.asin(sinThetaS) * 180) / Math.PI).toFixed(1)) : null;

  let regime: SnellModeConversionResult['regime'] = 'dual_mode';
  if (refractedLongDeg === null && refractedShearDeg !== null) {
    regime = 'pure_shear';
  } else if (refractedShearDeg === null) {
    regime = 'surface_rayleigh';
  }

  const zW = Number(((wedge.densityGcm3 * wedge.velocityMs) / 1000).toFixed(2));
  const zL = Number(((mat.densityGcm3 * mat.longVelocityMs) / 1000).toFixed(2));
  const zS = Number(((mat.densityGcm3 * mat.shearVelocityMs) / 1000).toFixed(2));

  // Zoeppritz-inspired physically consistent energy partition
  const normalR = Math.pow((zL - zW) / (zL + zW), 2);
  let longitudinalPct = 0;
  let shearPct = 0;
  let surfacePct = 0;
  let reflectedPct = 0;

  if (regime === 'dual_mode') {
    const tBase = 1 - normalR;
    const shearCoupling = Math.pow(Math.sin((incidentDeg / Math.max(1, firstCriticalDeg)) * (Math.PI / 2)), 1.6);
    const shearFraction = Math.min(0.72, 0.04 + shearCoupling * 0.65);
    const longFraction = Math.max(0.08, 1 - shearFraction);
    const critReflectBump = Math.exp(-Math.pow((incidentDeg - firstCriticalDeg) / 2.2, 2)) * 0.22;
    const rTot = Math.min(0.88, normalR + critReflectBump);
    const avail = 1 - rTot;
    longitudinalPct = Number((avail * longFraction * 100).toFixed(1));
    shearPct = Number((avail * shearFraction * 100).toFixed(1));
    reflectedPct = Number((100 - longitudinalPct - shearPct).toFixed(1));
    if (tBase < 0) reflectedPct = 100;
  } else if (regime === 'pure_shear') {
    const span = Math.max(1, secondCriticalDeg - firstCriticalDeg);
    const normPos = Math.max(0, Math.min(1, (incidentDeg - firstCriticalDeg) / span));
    // Shear transmission peaks near the 45°-65° steel refracted band
    const bell = Math.sin(normPos * Math.PI);
    const rTot = Math.min(0.92, normalR + 0.14 + (1 - bell) * 0.28);
    shearPct = Number(((1 - rTot) * 100).toFixed(1));
    reflectedPct = Number((100 - shearPct).toFixed(1));
  } else {
    // Beyond 2nd critical angle: surface Rayleigh mode + high specular reflection
    const deltaOver = Math.max(0, incidentDeg - secondCriticalDeg);
    const surf = Math.max(6, 36 * Math.exp(-deltaOver / 7.5));
    surfacePct = Number(surf.toFixed(1));
    reflectedPct = Number((100 - surfacePct).toFixed(1));
  }

  return {
    incidentDeg,
    firstCriticalDeg,
    secondCriticalDeg,
    refractedLongDeg,
    refractedShearDeg,
    regime,
    wedgeImpedanceMRayl: zW,
    specimenLongImpedanceMRayl: zL,
    specimenShearImpedanceMRayl: zS,
    energyShares: {
      longitudinalPct,
      shearPct,
      surfacePct,
      reflectedPct,
    },
  };
}

export interface DgsModelResult {
  wavelengthMm: number;
  nearFieldMm: number;
  normalizedDistanceA: number;
  backwallDb: number;
  fbhCurveDb: {
    d1_5: number;
    d3_0: number;
    d6_0: number;
    d10_0: number;
  };
  estimatedErsMm: number;
  ersBand: 'below_1_5' | 'recordable_1_5_to_3' | 'critical_above_3';
  curveSeries: Array<{
    a: number;
    bw: number;
    d1_5: number;
    d3_0: number;
    d6_0: number;
    d10_0: number;
  }>;
}

function dgsBackwallDbAtA(a: number): number {
  const safeA = Math.max(0.25, a);
  if (safeA <= 1.0) {
    return Number((-2.2 * Math.log10(safeA / 0.35)).toFixed(1));
  }
  return Number((-20 * Math.log10(safeA) - 1.0).toFixed(1));
}

function dgsFbhDbAtA(a: number, crystalMm: number, fbhMm: number): number {
  const safeA = Math.max(0.25, a);
  const g = Math.max(0.05, Math.min(0.95, fbhMm / Math.max(1, crystalMm)));
  // Krautkramer far-field relation ~ 40*log10(g/A) + transition smoothing in near field
  const effectiveA = safeA < 1 ? 0.65 + 0.35 * safeA : safeA;
  const raw = 20 * Math.log10((Math.PI * g * g) / (effectiveA * 0.42));
  return Number(Math.max(-60, Math.min(0, raw)).toFixed(1));
}

export function computeDgsModel(input: {
  crystalDiameterMm: number;
  frequencyMhz: number;
  velocityMs: number;
  flawDepthMm: number;
  deltaVDb: number;
}): DgsModelResult {
  const D = Math.max(6, Math.min(24, input.crystalDiameterMm));
  const f = Math.max(1, Math.min(10, input.frequencyMhz));
  const v = Math.max(2000, input.velocityMs);
  const z = Math.max(5, Math.min(200, input.flawDepthMm));
  const deltaV = Math.max(-55, Math.min(0, input.deltaVDb));

  const wavelengthMm = Number((v / (f * 1000)).toFixed(2));
  const nearFieldMm = Number(((D * D * f) / (4 * (v / 1000))).toFixed(1));
  const normalizedDistanceA = Number(Math.max(0.25, z / Math.max(1, nearFieldMm)).toFixed(2));

  const backwallDb = dgsBackwallDbAtA(normalizedDistanceA);
  const fbhCurveDb = {
    d1_5: dgsFbhDbAtA(normalizedDistanceA, D, 1.5),
    d3_0: dgsFbhDbAtA(normalizedDistanceA, D, 3.0),
    d6_0: dgsFbhDbAtA(normalizedDistanceA, D, 6.0),
    d10_0: dgsFbhDbAtA(normalizedDistanceA, D, 10.0),
  };

  // Invert Krautkramer FBH relation for ERS (mm)
  const effectiveA = normalizedDistanceA < 1 ? 0.65 + 0.35 * normalizedDistanceA : normalizedDistanceA;
  const gSq = (effectiveA * 0.42 * Math.pow(10, deltaV / 20)) / Math.PI;
  const gEst = Math.sqrt(Math.max(0.0004, gSq));
  const estimatedErsMm = Number(Math.max(0.5, Math.min(D * 0.95, gEst * D)).toFixed(2));

  const ersBand: DgsModelResult['ersBand'] =
    estimatedErsMm < 1.5
      ? 'below_1_5'
      : estimatedErsMm <= 3.0
      ? 'recordable_1_5_to_3'
      : 'critical_above_3';

  const aSteps = [0.3, 0.5, 0.7, 1.0, 1.5, 2.0, 3.0, 4.0, 6.0, 8.0, 10.0];
  const curveSeries = aSteps.map((a) => ({
    a,
    bw: dgsBackwallDbAtA(a),
    d1_5: dgsFbhDbAtA(a, D, 1.5),
    d3_0: dgsFbhDbAtA(a, D, 3.0),
    d6_0: dgsFbhDbAtA(a, D, 6.0),
    d10_0: dgsFbhDbAtA(a, D, 10.0),
  }));

  return {
    wavelengthMm,
    nearFieldMm,
    normalizedDistanceA,
    backwallDb,
    fbhCurveDb,
    estimatedErsMm,
    ersBand,
    curveSeries,
  };
}

export function computeSixDbDropEcho(input: {
  probeCenterMm: number;
  flawCenterMm?: number;
  trueFlawLengthMm: number;
  beamWidthMm?: number;
}): {
  echoFshPct: number;
  isWithinHalfAmplitude: boolean;
  theoreticalLeftDropMm: number;
  theoreticalRightDropMm: number;
  measuredSixDbLengthMm: number;
} {
  const center = input.flawCenterMm ?? 50;
  const halfLen = input.trueFlawLengthMm / 2;
  const sigma = Math.max(2.5, (input.beamWidthMm ?? 8) * 0.48);
  const distFromSegment = Math.max(0, Math.abs(input.probeCenterMm - center) - halfLen);
  // Half amplitude (50% FSH = -6 dB) occurs cleanly at the flaw edge (when probe beam axis hits edge)
  const echoRatio = Math.exp(-Math.pow(distFromSegment / sigma, 2) * Math.LN2);
  const echoFshPct = Number(Math.max(4, Math.min(92, 84 * echoRatio)).toFixed(1));
  const halfThreshold = 84 * 0.5;
  const theoreticalLeftDropMm = Number((center - halfLen - sigma).toFixed(1));
  const theoreticalRightDropMm = Number((center + halfLen + sigma).toFixed(1));
  const measuredSixDbLengthMm = Number((input.trueFlawLengthMm + sigma * 0.6).toFixed(1));

  return {
    echoFshPct,
    isWithinHalfAmplitude: echoFshPct >= halfThreshold,
    theoreticalLeftDropMm,
    theoreticalRightDropMm,
    measuredSixDbLengthMm,
  };
}

export interface CorrosionCell {
  row: number;
  col: number;
  measuredMm: number;
  wallLossPct: number;
  status: 'nominal' | 'monitor' | 'repair';
  isLamination: boolean;
  backwallEchoPct: number;
  defectEchoPct: number;
}

export interface CorrosionGridModel {
  rows: number;
  cols: number;
  cells: CorrosionCell[];
  minThicknessMm: number;
  maxWallLossPct: number;
  repairCellCount: number;
  monitorCellCount: number;
}

export function generateCorrosionGridModel(input: {
  scenarioId: UtCorrosionScenarioId;
  nominalThicknessMm: number;
  alarmThresholdPct: number;
}): CorrosionGridModel {
  const rows = 8;
  const cols = 10;
  const nom = Math.max(6, Math.min(40, input.nominalThicknessMm));
  const repairThresh = Math.max(10, Math.min(50, input.alarmThresholdPct));
  const monitorThresh = Math.max(5, repairThresh * 0.5);

  const cells: CorrosionCell[] = [];
  let minThicknessMm = nom;
  let maxWallLossPct = 0;
  let repairCellCount = 0;
  let monitorCellCount = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let lossRatio = 0.015 * ((r * 3 + c * 5) % 4);
      let isLamination = false;

      if (input.scenarioId === 'pitting_cluster') {
        const d1 = Math.hypot(r - 3.2, c - 4.4);
        const d2 = Math.hypot(r - 5.1, c - 6.8);
        const pit1 = 0.42 * Math.exp(-(d1 * d1) / 2.1);
        const pit2 = 0.34 * Math.exp(-(d2 * d2) / 1.8);
        lossRatio = Math.min(0.62, lossRatio + pit1 + pit2);
      } else if (input.scenarioId === 'erosion_channel') {
        const channelDist = Math.abs(r - (2.2 + c * 0.45));
        const trough = 0.36 * Math.exp(-(channelDist * channelDist) / 1.6);
        lossRatio = Math.min(0.58, lossRatio + trough);
      } else {
        // midwall_lamination
        const lamDist = Math.hypot((r - 3.5) / 1.8, (c - 4.8) / 2.2);
        if (lamDist < 1.15) {
          isLamination = true;
          lossRatio = 0.48 + (1 - lamDist) * 0.08; // mid-wall planar echo around ~48-56% depth
        }
      }

      const measuredMm = Number(Math.max(2.0, nom * (1 - lossRatio)).toFixed(2));
      const wallLossPct = Number(Math.max(0, ((nom - measuredMm) / nom) * 100).toFixed(1));
      const status: CorrosionCell['status'] =
        wallLossPct >= repairThresh
          ? 'repair'
          : wallLossPct >= monitorThresh
          ? 'monitor'
          : 'nominal';

      if (status === 'repair') repairCellCount++;
      else if (status === 'monitor') monitorCellCount++;
      if (measuredMm < minThicknessMm) minThicknessMm = measuredMm;
      if (wallLossPct > maxWallLossPct) maxWallLossPct = wallLossPct;

      const backwallEchoPct = isLamination ? 18 : Number(Math.max(38, 86 - wallLossPct * 0.85).toFixed(0));
      const defectEchoPct = isLamination ? 88 : wallLossPct >= monitorThresh ? 42 : 0;

      cells.push({
        row: r,
        col: c,
        measuredMm,
        wallLossPct,
        status,
        isLamination,
        backwallEchoPct,
        defectEchoPct,
      });
    }
  }

  return {
    rows,
    cols,
    cells,
    minThicknessMm: Number(minThicknessMm.toFixed(2)),
    maxWallLossPct: Number(maxWallLossPct.toFixed(1)),
    repairCellCount,
    monitorCellCount,
  };
}

export interface UtAdvancedSimulatorsSuiteProps {
  language: Language;
  initialTab?: UtAdvancedTabId;
}

export const UtAdvancedSimulatorsSuite: React.FC<UtAdvancedSimulatorsSuiteProps> = ({
  language,
  initialTab = 'snell_critical',
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();

  const [activeTab, setActiveTab] = useState<UtAdvancedTabId>(initialTab);

  // Tab 1: Snell & Mode Conversion state
  const [wedgeId, setWedgeId] = useState<UtWedgeId>('perspex');
  const [specimenMatId, setSpecimenMatId] = useState<UtSpecimenMaterialId>('carbon_steel');
  const [incidentDeg, setIncidentDeg] = useState<number>(36);

  // Tab 2: DGS / -6 dB Drop state
  const [crystalDiameterMm, setCrystalDiameterMm] = useState<number>(12);
  const [frequencyMhz, setFrequencyMhz] = useState<number>(4);
  const [dgsVelocityMs, setDgsVelocityMs] = useState<number>(3240);
  const [flawDepthMm, setFlawDepthMm] = useState<number>(48);
  const [deltaVDb, setDeltaVDb] = useState<number>(-18);
  const [trueFlawLengthMm, setTrueFlawLengthMm] = useState<number>(18);
  const [probeScanMm, setProbeScanMm] = useState<number>(50);

  // Tab 3: Corrosion C-Scan state
  const [corrosionScenario, setCorrosionScenario] = useState<UtCorrosionScenarioId>('pitting_cluster');
  const [nominalThicknessMm, setNominalThicknessMm] = useState<number>(16);
  const [alarmThresholdPct, setAlarmThresholdPct] = useState<number>(25);
  const [selectedCellIdx, setSelectedCellIdx] = useState<number>(34); // row 3 col 4

  const snellResult = useMemo(
    () =>
      computeSnellModeConversion({
        wedgeId,
        materialId: specimenMatId,
        incidentDeg,
      }),
    [wedgeId, specimenMatId, incidentDeg]
  );

  const dgsResult = useMemo(
    () =>
      computeDgsModel({
        crystalDiameterMm,
        frequencyMhz,
        velocityMs: dgsVelocityMs,
        flawDepthMm,
        deltaVDb,
      }),
    [crystalDiameterMm, frequencyMhz, dgsVelocityMs, flawDepthMm, deltaVDb]
  );

  const sixDbEcho = useMemo(
    () =>
      computeSixDbDropEcho({
        probeCenterMm: probeScanMm,
        flawCenterMm: 50,
        trueFlawLengthMm,
      }),
    [probeScanMm, trueFlawLengthMm]
  );

  const corrosionGrid = useMemo(
    () =>
      generateCorrosionGridModel({
        scenarioId: corrosionScenario,
        nominalThicknessMm,
        alarmThresholdPct,
      }),
    [corrosionScenario, nominalThicknessMm, alarmThresholdPct]
  );

  const selectedCell =
    corrosionGrid.cells[Math.min(corrosionGrid.cells.length - 1, Math.max(0, selectedCellIdx))];

  const shellCls = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-slate-900/95 border-slate-800 text-slate-100';
  const cardCls = isLight
    ? 'bg-slate-50 border-slate-200 text-slate-900'
    : 'bg-slate-950/85 border-slate-800 text-slate-100';

  const applySnellPreset = (preset: '0l' | 'c1' | '45s' | '60s' | '70s' | 'c2') => {
    const wedge = UT_WEDGES[wedgeId];
    const mat = UT_SPECIMEN_MATERIALS[specimenMatId];
    if (preset === '0l') setIncidentDeg(0);
    else if (preset === 'c1') setIncidentDeg(Number(snellResult.firstCriticalDeg.toFixed(1)));
    else if (preset === 'c2') setIncidentDeg(Number(Math.min(75, snellResult.secondCriticalDeg + 1).toFixed(1)));
    else {
      const targetShearDeg = preset === '45s' ? 45 : preset === '60s' ? 60 : 70;
      const sinInc = (Math.sin((targetShearDeg * Math.PI) / 180) * wedge.velocityMs) / mat.shearVelocityMs;
      const deg = (Math.asin(Math.min(0.99, sinInc)) * 180) / Math.PI;
      setIncidentDeg(Number(deg.toFixed(1)));
    }
  };

  // SVG ray geometry helper for Snell diagram (viewBox 640x320, interface at y=130, entry point x=240,y=130)
  const ix = 240;
  const iy = 130;
  const rayLen = 115;
  const incRad = (snellResult.incidentDeg * Math.PI) / 180;
  const incStartX = ix - rayLen * Math.sin(incRad);
  const incStartY = iy - rayLen * Math.cos(incRad);
  const refEndX = ix + rayLen * Math.sin(incRad);
  const refEndY = iy - rayLen * Math.cos(incRad);

  const longEnd =
    snellResult.refractedLongDeg !== null
      ? {
          x: ix + 150 * Math.sin((snellResult.refractedLongDeg * Math.PI) / 180),
          y: iy + 150 * Math.cos((snellResult.refractedLongDeg * Math.PI) / 180),
        }
      : null;
  const shearEnd =
    snellResult.refractedShearDeg !== null
      ? {
          x: ix + 150 * Math.sin((snellResult.refractedShearDeg * Math.PI) / 180),
          y: iy + 150 * Math.cos((snellResult.refractedShearDeg * Math.PI) / 180),
        }
      : null;

  // DGS log-log chart coordinate mapper (viewBox 620x300)
  const dgsToSvgX = (a: number) => {
    const minL = Math.log10(0.3);
    const maxL = Math.log10(10);
    const norm = (Math.log10(Math.max(0.3, Math.min(10, a))) - minL) / (maxL - minL);
    return 65 + norm * 520;
  };
  const dgsToSvgY = (db: number) => {
    const clamped = Math.max(-60, Math.min(0, db));
    return 30 + ((-clamped) / 60) * 225;
  };

  const buildPolylinePoints = (key: 'bw' | 'd1_5' | 'd3_0' | 'd6_0' | 'd10_0') =>
    dgsResult.curveSeries.map((pt) => `${dgsToSvgX(pt.a).toFixed(1)},${dgsToSvgY(pt[key]).toFixed(1)}`).join(' ');

  return (
    <div
      data-testid="ut-advanced-simulators-suite"
      className={`rounded-2xl border p-4 sm:p-6 space-y-6 ${shellCls}`}
    >
      {/* Header & Sub-Simulator Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-700/30 pb-5">
        <div className="max-w-3xl space-y-1.5">
          <div className="text-xs font-mono text-cyan-500 font-bold flex items-center gap-2">
            <Waves className="w-4 h-4 shrink-0" />
            <span>
              {isAr
                ? 'حزمة محاكيات الموجات فوق الصوتية المتقدمة · ASME Sec V Art. 4 & EN ISO 16811'
                : 'Advanced Ultrasonic (UT) Engineering Simulators · ASME Sec V Art. 4 & EN ISO 16811'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight">
            {isAr
              ? 'محاكيات قانون سنيل والزوايا الحرجة، منحنيات DGS/AVG وتحجيم العيوب، ومسح التآكل C-Scan'
              : 'Snell Mode Conversion & Critical Angles, DGS / -6 dB Flaw Sizing & 0° Corrosion C-Scan'}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            data-testid="ut-adv-tab-snell"
            onClick={() => setActiveTab('snell_critical')}
            className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'snell_critical'
                ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md'
                : isLight
                ? 'bg-slate-100 text-slate-700 border-slate-300 hover:border-cyan-500'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-500'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'قانون سنيل والزوايا الحرجة' : "Snell's Law & Critical Angles"}</span>
          </button>

          <button
            type="button"
            data-testid="ut-adv-tab-dgs"
            onClick={() => setActiveTab('dgs_sizing')}
            className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'dgs_sizing'
                ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                : isLight
                ? 'bg-slate-100 text-slate-700 border-slate-300 hover:border-amber-500'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-500'
            }`}
          >
            <Target className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'منحنيات DGS وتحجيم -6 dB' : 'DGS Curves & -6 dB Sizing'}</span>
          </button>

          <button
            type="button"
            data-testid="ut-adv-tab-corrosion"
            onClick={() => setActiveTab('corrosion_cscan')}
            className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'corrosion_cscan'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md'
                : isLight
                ? 'bg-slate-100 text-slate-700 border-slate-300 hover:border-emerald-500'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-emerald-500'
            }`}
          >
            <Grid3X3 className="w-4 h-4 shrink-0" />
            <span>{isAr ? 'مسح التآكل C-Scan / 0°' : '0° Corrosion C-Scan Map'}</span>
          </button>
        </div>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: SNELL'S LAW, 1ST & 2ND CRITICAL ANGLES & MODE CONVERSION     */}
      {/* =================================================================== */}
      {activeTab === 'snell_critical' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className={`rounded-xl border p-4 space-y-4 ${cardCls}`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Sliders className="w-4 h-4 shrink-0 text-cyan-500" />
                <span>{isAr ? 'ضبط الويدج وزاوية السقوط' : 'Wedge Medium & Incident Angle'}</span>
              </h3>

              <div className="space-y-1.5">
                <label className="text-xs font-bold block">
                  {isAr ? 'وسط المجس / الويدج (Medium 1):' : 'Wedge / Coupling Medium (Medium 1):'}
                </label>
                <select
                  data-testid="ut-snell-wedge-select"
                  value={wedgeId}
                  onChange={(e) => setWedgeId(e.target.value as UtWedgeId)}
                  className={`w-full rounded-lg border px-3 py-2 text-xs font-mono ${
                    isLight
                      ? 'bg-white border-slate-300 text-slate-900'
                      : 'bg-slate-900 border-slate-700 text-slate-100'
                  }`}
                >
                  {Object.values(UT_WEDGES).map((w) => (
                    <option key={w.id} value={w.id}>
                      {isAr ? w.labelAr : w.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold block">
                  {isAr ? 'مادة العينة المختبرة (Medium 2):' : 'Specimen Material (Medium 2):'}
                </label>
                <select
                  data-testid="ut-snell-material-select"
                  value={specimenMatId}
                  onChange={(e) => setSpecimenMatId(e.target.value as UtSpecimenMaterialId)}
                  className={`w-full rounded-lg border px-3 py-2 text-xs font-mono ${
                    isLight
                      ? 'bg-white border-slate-300 text-slate-900'
                      : 'bg-slate-900 border-slate-700 text-slate-100'
                  }`}
                >
                  {Object.values(UT_SPECIMEN_MATERIALS).map((m) => (
                    <option key={m.id} value={m.id}>
                      {isAr ? m.labelAr : m.labelEn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="ut-snell-incident-slider" className="font-bold">
                    {isAr ? 'زاوية السقوط في الويدج θᵢ (°):' : 'Wedge Incident Angle θᵢ (°):'}
                  </label>
                  <span className="font-mono font-black text-cyan-500 tabular-nums">
                    {snellResult.incidentDeg.toFixed(1)}°
                  </span>
                </div>
                <input
                  id="ut-snell-incident-slider"
                  data-testid="ut-snell-incident-slider"
                  type="range"
                  min={0}
                  max={75}
                  step={0.5}
                  value={incidentDeg}
                  onChange={(e) => setIncidentDeg(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    { id: '0l', label: '0° L' },
                    { id: 'c1', label: `1st Crit (${snellResult.firstCriticalDeg}°)` },
                    { id: '45s', label: '45° S' },
                    { id: '60s', label: '60° S' },
                    { id: '70s', label: '70° S' },
                    { id: 'c2', label: `2nd Crit (${snellResult.secondCriticalDeg}°)` },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      data-testid={`ut-snell-preset-${p.id}`}
                      onClick={() => applySnellPreset(p.id as '0l' | 'c1' | '45s' | '60s' | '70s' | 'c2')}
                      className={`px-2 py-1 rounded-lg border text-[11px] font-mono font-bold cursor-pointer transition ${
                        isLight
                          ? 'bg-white border-slate-300 hover:border-cyan-500 text-slate-800'
                          : 'bg-slate-900 border-slate-700 hover:border-cyan-400 text-slate-200'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Regime Badge (Non-Hue-Only) + Energy Breakdown */}
            <div className={`rounded-xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold">
                  {isAr ? 'حالة تحول الأنماط الموجية:' : 'Mode Conversion Regime:'}
                </span>
                <span
                  data-testid="ut-snell-regime-badge"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-mono font-bold ${
                    snellResult.regime === 'pure_shear'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      : snellResult.regime === 'dual_mode'
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                  }`}
                >
                  {snellResult.regime === 'pure_shear' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : snellResult.regime === 'dual_mode' ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <Waves className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>
                    {snellResult.regime === 'pure_shear'
                      ? isAr
                        ? 'موجة قصية نقية (Pure Shear)'
                        : 'PURE SHEAR WINDOW'
                      : snellResult.regime === 'dual_mode'
                      ? isAr
                        ? 'مزدوجة (طولية + قصية)'
                        : 'DUAL MODE (L + S)'
                      : isAr
                      ? 'موجة سطحية / رايلي (Rayleigh)'
                      : 'SURFACE / RAYLEIGH WAVE'}
                  </span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'الحرجة الأولى θc₁' : '1st Critical θc₁'}</div>
                  <div className="font-black text-amber-400">{snellResult.firstCriticalDeg}°</div>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'الحرجة الثانية θc₂' : '2nd Critical θc₂'}</div>
                  <div className="font-black text-rose-400">{snellResult.secondCriticalDeg}°</div>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'الطولية المنكسرة θL' : 'Refracted Long θL'}</div>
                  <div className="font-black text-cyan-400">
                    {snellResult.refractedLongDeg !== null ? `${snellResult.refractedLongDeg}°` : 'CRITICAL (90°)'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'القصية المنكسرة θS' : 'Refracted Shear θS'}</div>
                  <div className="font-black text-emerald-400">
                    {snellResult.refractedShearDeg !== null ? `${snellResult.refractedShearDeg}°` : 'RAYLEIGH'}
                  </div>
                </div>
              </div>

              {/* Energy Partition Bars */}
              <div className="space-y-2 pt-1 text-xs font-mono tabular-nums">
                <div>
                  <div className="flex justify-between mb-0.5">
                    <span className="text-cyan-400">{isAr ? 'طاقة طولية %L' : 'Longitudinal %L'}</span>
                    <span>{snellResult.energyShares.longitudinalPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 transition-all"
                      style={{ width: `${snellResult.energyShares.longitudinalPct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5">
                    <span className="text-emerald-400">{isAr ? 'طاقة قصية %S' : 'Shear %S'}</span>
                    <span>{snellResult.energyShares.shearPct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-400 transition-all"
                      style={{ width: `${snellResult.energyShares.shearPct}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-0.5">
                    <span className="text-amber-400">{isAr ? 'طاقة منعكسة %R + سطحية' : 'Reflected %R + Surface'}</span>
                    <span>
                      {(snellResult.energyShares.reflectedPct + snellResult.energyShares.surfacePct).toFixed(1)}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all"
                      style={{
                        width: `${Math.min(100, snellResult.energyShares.reflectedPct + snellResult.energyShares.surfacePct)}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Snell Ray & Mode Conversion SVG */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`rounded-xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black flex items-center gap-2">
                  <Radar className="w-4 h-4 shrink-0 text-cyan-400" />
                  <span>
                    {isAr
                      ? 'مخطط انكسار قانون سنيل وتولّد الموجات الطولية والقصية والسطحية'
                      : "Live Snell's Law Refraction & Wave Mode Partition Diagram"}
                  </span>
                </h3>
                <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                  Z₁={snellResult.wedgeImpedanceMRayl} → Z₂={snellResult.specimenLongImpedanceMRayl} MRayl
                </span>
              </div>

              <svg
                data-testid="ut-snell-svg"
                viewBox="0 0 640 320"
                className="w-full h-auto rounded-xl border border-slate-800 bg-slate-950"
                role="img"
                aria-label={isAr ? 'رسم تفاعلي لقانون سنيل وانكسار الموجات' : "Snell's law refraction diagram"}
              >
                <defs>
                  <marker id="utArrowInc" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8" />
                  </marker>
                  <marker id="utArrowRef" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
                  </marker>
                  <marker id="utArrowL" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#22d3ee" />
                  </marker>
                  <marker id="utArrowS" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
                  </marker>
                </defs>

                {/* Medium 1 (Wedge) & Medium 2 (Specimen) */}
                <rect x="0" y="0" width="640" height={iy} fill="#0f172a" />
                <rect x="0" y={iy} width="640" height={320 - iy} fill="#020617" />
                <line x1="0" y1={iy} x2="640" y2={iy} stroke="#475569" strokeWidth="2" />
                {/* Normal line */}
                <line x1={ix} y1="12" x2={ix} y2="308" stroke="#64748b" strokeDasharray="5 5" strokeWidth="1.2" />

                <text x="16" y="24" fill="#94a3b8" fontSize="11" fontFamily="monospace">
                  Medium 1: {UT_WEDGES[wedgeId].velocityMs} m/s (Z={snellResult.wedgeImpedanceMRayl} MRayl)
                </text>
                <text x="16" y={iy + 20} fill="#94a3b8" fontSize="11" fontFamily="monospace">
                  Medium 2: VL={UT_SPECIMEN_MATERIALS[specimenMatId].longVelocityMs} m/s · VS={UT_SPECIMEN_MATERIALS[specimenMatId].shearVelocityMs} m/s
                </text>

                {/* Incident Wave */}
                <line
                  x1={incStartX}
                  y1={incStartY}
                  x2={ix}
                  y2={iy}
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                  markerEnd="url(#utArrowInc)"
                />
                <text x={Math.max(16, incStartX - 30)} y={Math.max(42, incStartY - 8)} fill="#38bdf8" fontSize="11" fontFamily="monospace" fontWeight="bold">
                  θᵢ = {snellResult.incidentDeg.toFixed(1)}°
                </text>

                {/* Specular Reflected Wave */}
                <line
                  x1={ix}
                  y1={iy}
                  x2={refEndX}
                  y2={refEndY}
                  stroke="#f59e0b"
                  strokeWidth={Math.max(1.5, (snellResult.energyShares.reflectedPct / 100) * 4.5)}
                  strokeDasharray="6 3"
                  markerEnd="url(#utArrowRef)"
                />
                <text x={Math.min(545, refEndX + 6)} y={Math.max(42, refEndY)} fill="#f59e0b" fontSize="11" fontFamily="monospace">
                  R: {snellResult.energyShares.reflectedPct}%
                </text>

                {/* Refracted Longitudinal Wave */}
                {longEnd && (
                  <>
                    <line
                      x1={ix}
                      y1={iy}
                      x2={longEnd.x}
                      y2={longEnd.y}
                      stroke="#22d3ee"
                      strokeWidth="3"
                      markerEnd="url(#utArrowL)"
                    />
                    <text x={Math.min(520, longEnd.x + 6)} y={Math.min(305, longEnd.y)} fill="#22d3ee" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      L: {snellResult.refractedLongDeg}° ({snellResult.energyShares.longitudinalPct}%)
                    </text>
                  </>
                )}

                {/* Refracted Shear Wave */}
                {shearEnd && (
                  <>
                    <line
                      x1={ix}
                      y1={iy}
                      x2={shearEnd.x}
                      y2={shearEnd.y}
                      stroke="#10b981"
                      strokeWidth="3.5"
                      markerEnd="url(#utArrowS)"
                    />
                    <text x={Math.min(510, shearEnd.x + 8)} y={Math.min(295, shearEnd.y + 14)} fill="#10b981" fontSize="11" fontFamily="monospace" fontWeight="bold">
                      S: {snellResult.refractedShearDeg}° ({snellResult.energyShares.shearPct}%)
                    </text>
                  </>
                )}

                {/* Rayleigh Surface Wave if beyond 2nd critical angle */}
                {snellResult.regime === 'surface_rayleigh' && (
                  <>
                    <path
                      d={`M ${ix} ${iy + 4} Q ${ix + 45} ${iy + 14} ${ix + 90} ${iy + 4} T ${ix + 180} ${iy + 4} T ${ix + 270} ${iy + 4}`}
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="3"
                    />
                    <text x={ix + 90} y={iy + 26} fill="#fb7185" fontSize="12" fontFamily="monospace" fontWeight="bold">
                      Rayleigh Surface Wave ({snellResult.energyShares.surfacePct}%)
                    </text>
                  </>
                )}

                <circle cx={ix} cy={iy} r="4.5" fill="#f8fafc" />
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: DGS (AVG) EQUIVALENT FBH SIZING & -6 dB DROP LENGTH SIZING   */}
      {/* =================================================================== */}
      {activeTab === 'dgs_sizing' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className={`rounded-xl border p-4 space-y-3.5 ${cardCls}`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Sliders className="w-4 h-4 shrink-0 text-amber-500" />
                <span>{isAr ? 'معاملات المجس ومنحنى DGS (AVG)' : 'Probe & DGS (AVG) Evaluation Parameters'}</span>
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex justify-between font-bold">
                    <label htmlFor="ut-dgs-diameter">{isAr ? 'قطر الكريستال D:' : 'Crystal D:'}</label>
                    <span className="font-mono text-amber-400 tabular-nums">{crystalDiameterMm} mm</span>
                  </div>
                  <input
                    id="ut-dgs-diameter"
                    data-testid="ut-dgs-diameter-slider"
                    type="range"
                    min={6}
                    max={24}
                    step={2}
                    value={crystalDiameterMm}
                    onChange={(e) => setCrystalDiameterMm(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between font-bold">
                    <label htmlFor="ut-dgs-freq">{isAr ? 'التردد f:' : 'Freq f:'}</label>
                    <span className="font-mono text-amber-400 tabular-nums">{frequencyMhz} MHz</span>
                  </div>
                  <input
                    id="ut-dgs-freq"
                    data-testid="ut-dgs-freq-slider"
                    type="range"
                    min={2}
                    max={5}
                    step={0.5}
                    value={frequencyMhz}
                    onChange={(e) => setFrequencyMhz(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                {[
                  { label: isAr ? 'قصية 3240 m/s' : 'Shear 3240 m/s', v: 3240 },
                  { label: isAr ? 'طولية 5900 m/s' : 'Long 5900 m/s', v: 5900 },
                ].map((opt) => (
                  <button
                    key={opt.v}
                    type="button"
                    onClick={() => setDgsVelocityMs(opt.v)}
                    className={`flex-1 px-2.5 py-1.5 rounded-lg border text-xs font-mono font-bold cursor-pointer transition ${
                      dgsVelocityMs === opt.v
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : isLight
                        ? 'bg-white border-slate-300 text-slate-700'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <label htmlFor="ut-dgs-depth">{isAr ? 'عمق / مسار العيب z (mm):' : 'Sound Path / Depth z (mm):'}</label>
                  <span className="font-mono text-cyan-400 tabular-nums">
                    {flawDepthMm} mm (A = {dgsResult.normalizedDistanceA}·N)
                  </span>
                </div>
                <input
                  id="ut-dgs-depth"
                  data-testid="ut-dgs-depth-slider"
                  type="range"
                  min={10}
                  max={150}
                  step={2}
                  value={flawDepthMm}
                  onChange={(e) => setFlawDepthMm(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <label htmlFor="ut-dgs-deltav">{isAr ? 'فرق الكسب ΔV مقابل مرجع الظهر (dB):' : 'Gain Delta ΔV vs Backwall Ref (dB):'}</label>
                  <span className="font-mono text-emerald-400 tabular-nums">{deltaVDb} dB</span>
                </div>
                <input
                  id="ut-dgs-deltav"
                  data-testid="ut-dgs-deltav-slider"
                  type="range"
                  min={-48}
                  max={-2}
                  step={1}
                  value={deltaVDb}
                  onChange={(e) => setDeltaVDb(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* ERS Result Readout */}
              <div className="p-3 rounded-xl border border-amber-500/40 bg-amber-500/10 space-y-1.5 text-xs font-mono tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="font-bold">
                    {isAr ? 'حجم العاكس المكافئ ERS (FBH):' : 'Equivalent Reflector Size (ERS / FBH):'}
                  </span>
                  <span data-testid="ut-dgs-ers-value" className="text-base font-black text-amber-400">
                    Ø {dgsResult.estimatedErsMm} mm
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span>N = {dgsResult.nearFieldMm} mm · λ = {dgsResult.wavelengthMm} mm</span>
                  <span className="inline-flex items-center gap-1 font-bold">
                    {dgsResult.ersBand === 'below_1_5' ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                        <span className="text-emerald-400">{isAr ? 'أقل من Ø1.5 مم (مقبول)' : '< Ø1.5 mm (Acceptable)'}</span>
                      </>
                    ) : dgsResult.ersBand === 'recordable_1_5_to_3' ? (
                      <>
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                        <span className="text-amber-400">{isAr ? 'قابل للتسجيل (Ø1.5–Ø3.0 مم)' : 'RECORDABLE (Ø1.5–3.0 mm)'}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
                        <span className="text-rose-400">{isAr ? 'حرج > Ø3.0 مم (تقييم كود)' : 'CRITICAL (> Ø3.0 mm)'}</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive -6 dB Drop Length Sizing Tool */}
            <div className={`rounded-xl border p-4 space-y-3 ${cardCls}`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Ruler className="w-4 h-4 shrink-0 text-cyan-500" />
                <span>{isAr ? 'مختبر تحجيم طول العيب بطريقة -6 dB Drop' : '-6 dB Drop Flaw Length Sizing Bench'}</span>
              </h3>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <label htmlFor="ut-dgs-true-len">{isAr ? 'طول العيب باللحام:' : 'Target Weld Flaw Length:'}</label>
                  <span className="font-mono text-slate-400 tabular-nums">{trueFlawLengthMm} mm</span>
                </div>
                <input
                  id="ut-dgs-true-len"
                  type="range"
                  min={8}
                  max={36}
                  step={2}
                  value={trueFlawLengthMm}
                  onChange={(e) => setTrueFlawLengthMm(Number(e.target.value))}
                  className="w-full accent-slate-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <label htmlFor="ut-dgs-6db-probe">{isAr ? 'حرك المجس أفقياً (X mm):' : 'Sweep Probe Along Weld (X mm):'}</label>
                  <span className="font-mono text-cyan-400 tabular-nums">
                    X = {probeScanMm} mm · Echo = {sixDbEcho.echoFshPct}% FSH
                  </span>
                </div>
                <input
                  id="ut-dgs-6db-probe"
                  data-testid="ut-dgs-6db-probe-slider"
                  type="range"
                  min={15}
                  max={85}
                  step={1}
                  value={probeScanMm}
                  onChange={(e) => setProbeScanMm(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono tabular-nums">
                <div className="p-2 rounded-lg border border-slate-700/40">
                  <div className="text-slate-400">-6 dB Left</div>
                  <div className="font-bold text-cyan-400">{sixDbEcho.theoreticalLeftDropMm} mm</div>
                </div>
                <div className="p-2 rounded-lg border border-slate-700/40">
                  <div className="text-slate-400">-6 dB Right</div>
                  <div className="font-bold text-cyan-400">{sixDbEcho.theoreticalRightDropMm} mm</div>
                </div>
                <div className="p-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10">
                  <div className="text-slate-300">ΔL (-6 dB)</div>
                  <div className="font-black text-emerald-400">{sixDbEcho.measuredSixDbLengthMm} mm</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: SVG DGS Log-Log Curves */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`rounded-xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black flex items-center gap-2">
                  <Activity className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>
                    {isAr
                      ? 'مخطط منحنيات DGS / AVG القياسية (مسافة A = z/N مقابل ΔV dB)'
                      : 'Normalized DGS / AVG Characteristic Curves (A = z/N vs ΔV dB)'}
                  </span>
                </h3>
                <span className="text-[11px] font-mono text-amber-400 tabular-nums">
                  A = {dgsResult.normalizedDistanceA} · ΔV = {deltaVDb} dB
                </span>
              </div>

              <svg
                data-testid="ut-dgs-svg"
                viewBox="0 0 620 300"
                className="w-full h-auto rounded-xl border border-slate-800 bg-slate-950"
                role="img"
                aria-label={isAr ? 'منحنيات DGS للموجات فوق الصوتية' : 'Ultrasonic DGS sizing curves'}
              >
                {/* Horizontal dB Grid */}
                {[0, -10, -20, -30, -40, -50, -60].map((db) => {
                  const y = dgsToSvgY(db);
                  return (
                    <g key={db}>
                      <line x1="65" y1={y} x2="585" y2={y} stroke="#1e293b" strokeWidth="1" />
                      <text x="20" y={y + 4} fill="#94a3b8" fontSize="10" fontFamily="monospace">
                        {db} dB
                      </text>
                    </g>
                  );
                })}
                {/* Vertical A=z/N Grid */}
                {[0.3, 0.5, 1, 2, 4, 8, 10].map((a) => {
                  const x = dgsToSvgX(a);
                  return (
                    <g key={a}>
                      <line x1={x} y1="30" x2={x} y2="255" stroke="#1e293b" strokeWidth="1" />
                      <text x={x - 10} y="274" fill="#94a3b8" fontSize="10" fontFamily="monospace">
                        {a}N
                      </text>
                    </g>
                  );
                })}

                {/* Backwall & FBH Curves */}
                <polyline fill="none" stroke="#f8fafc" strokeWidth="2.4" points={buildPolylinePoints('bw')} />
                <polyline fill="none" stroke="#fb7185" strokeWidth="2" points={buildPolylinePoints('d10_0')} />
                <polyline fill="none" stroke="#f59e0b" strokeWidth="2" points={buildPolylinePoints('d6_0')} />
                <polyline fill="none" stroke="#22d3ee" strokeWidth="2" points={buildPolylinePoints('d3_0')} />
                <polyline fill="none" stroke="#10b981" strokeWidth="2" points={buildPolylinePoints('d1_5')} />

                {/* Active Point Crosshair */}
                <line
                  x1={dgsToSvgX(dgsResult.normalizedDistanceA)}
                  y1="30"
                  x2={dgsToSvgX(dgsResult.normalizedDistanceA)}
                  y2="255"
                  stroke="#facc15"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <line
                  x1="65"
                  y1={dgsToSvgY(deltaVDb)}
                  x2="585"
                  y2={dgsToSvgY(deltaVDb)}
                  stroke="#facc15"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <circle
                  cx={dgsToSvgX(dgsResult.normalizedDistanceA)}
                  cy={dgsToSvgY(deltaVDb)}
                  r="6"
                  fill="#facc15"
                  stroke="#020617"
                  strokeWidth="2"
                />
                <text
                  x={Math.min(470, dgsToSvgX(dgsResult.normalizedDistanceA) + 10)}
                  y={Math.max(46, dgsToSvgY(deltaVDb) - 10)}
                  fill="#facc15"
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="bold"
                >
                  ERS ≈ Ø{dgsResult.estimatedErsMm} mm
                </text>

                {/* Legend */}
                <text x="72" y="20" fill="#f8fafc" fontSize="10" fontFamily="monospace">
                  Backwall (∞)
                </text>
                <text x="170" y="20" fill="#fb7185" fontSize="10" fontFamily="monospace">
                  Ø10mm
                </text>
                <text x="235" y="20" fill="#f59e0b" fontSize="10" fontFamily="monospace">
                  Ø6mm
                </text>
                <text x="295" y="20" fill="#22d3ee" fontSize="10" fontFamily="monospace">
                  Ø3mm
                </text>
                <text x="355" y="20" fill="#10b981" fontSize="10" fontFamily="monospace">
                  Ø1.5mm
                </text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: 0° DUAL-ELEMENT CORROSION C-SCAN & A-SCAN MAPPER             */}
      {/* =================================================================== */}
      {activeTab === 'corrosion_cscan' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <div className={`rounded-xl border p-4 space-y-3.5 ${cardCls}`}>
              <h3 className="text-sm font-black flex items-center gap-2">
                <Layers className="w-4 h-4 shrink-0 text-emerald-500" />
                <span>{isAr ? 'إعداد خريطة فحص التآكل 0° Dual-Element' : '0° Dual-Element Corrosion Scan Setup'}</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    {
                      id: 'pitting_cluster',
                      en: 'Pitting Cluster',
                      ar: 'نقر تآكل موضعي',
                    },
                    {
                      id: 'erosion_channel',
                      en: 'Erosion Groove',
                      ar: 'أخدود نحر طولي',
                    },
                    {
                      id: 'midwall_lamination',
                      en: 'Mid-Wall Lamination',
                      ar: 'تورق منتصف السمك',
                    },
                  ] as const
                ).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    data-testid={`ut-corrosion-scenario-${sc.id}`}
                    onClick={() => setCorrosionScenario(sc.id)}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold cursor-pointer transition ${
                      corrosionScenario === sc.id
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                        : isLight
                        ? 'bg-white border-slate-300 text-slate-700'
                        : 'bg-slate-900 border-slate-700 text-slate-300'
                    }`}
                  >
                    {isAr ? sc.ar : sc.en}
                  </button>
                ))}
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <label htmlFor="ut-corrosion-nom">{isAr ? 'السماكة الاسمية t₀ (mm):' : 'Nominal Wall Thickness t₀ (mm):'}</label>
                  <span className="font-mono text-emerald-400 tabular-nums">{nominalThicknessMm} mm</span>
                </div>
                <input
                  id="ut-corrosion-nom"
                  data-testid="ut-corrosion-nom-slider"
                  type="range"
                  min={8}
                  max={32}
                  step={1}
                  value={nominalThicknessMm}
                  onChange={(e) => setNominalThicknessMm(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1 text-xs">
                <div className="flex justify-between font-bold">
                  <label htmlFor="ut-corrosion-alarm">{isAr ? 'عتبة إنذار الفقد (% Wall Loss):' : 'Repair Alarm Threshold (% Wall Loss):'}</label>
                  <span className="font-mono text-rose-400 tabular-nums">{alarmThresholdPct}%</span>
                </div>
                <input
                  id="ut-corrosion-alarm"
                  type="range"
                  min={15}
                  max={45}
                  step={5}
                  value={alarmThresholdPct}
                  onChange={(e) => setAlarmThresholdPct(Number(e.target.value))}
                  className="w-full accent-rose-500 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono tabular-nums pt-1">
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'أقل سماكة' : 'Min Wall'}</div>
                  <div className="font-black text-rose-400">{corrosionGrid.minThicknessMm} mm</div>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'أقصى فقد' : 'Max Loss'}</div>
                  <div className="font-black text-amber-400">{corrosionGrid.maxWallLossPct}%</div>
                </div>
                <div className="p-2.5 rounded-lg border border-slate-700/40">
                  <div className="text-[10px] text-slate-400">{isAr ? 'نقاط حرجة' : 'Repair Cells'}</div>
                  <div className="font-black text-rose-400">{corrosionGrid.repairCellCount} / 80</div>
                </div>
              </div>
            </div>

            {/* Selected Cell A-Scan Live Readout */}
            <div className={`rounded-xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold">
                  {isAr ? `قراءة الخلية (صف ${selectedCell.row + 1} · عمود ${selectedCell.col + 1})` : `Cell R${selectedCell.row + 1} · C${selectedCell.col + 1} A-Scan`}
                </span>
                <span
                  data-testid="ut-corrosion-cell-status"
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold border ${
                    selectedCell.status === 'nominal'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      : selectedCell.status === 'monitor'
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                  }`}
                >
                  {selectedCell.status === 'nominal' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : selectedCell.status === 'monitor' ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>
                    {selectedCell.status === 'nominal'
                      ? 'NOMINAL'
                      : selectedCell.status === 'monitor'
                      ? 'MONITOR'
                      : 'REPAIR REQUIRED'}
                  </span>
                </span>
              </div>

              <svg
                data-testid="ut-corrosion-ascan-svg"
                viewBox="0 0 420 130"
                className="w-full h-auto rounded-lg border border-slate-800 bg-slate-950"
                role="img"
                aria-label="0 degree dual element A-Scan"
              >
                <line x1="20" y1="108" x2="405" y2="108" stroke="#334155" strokeWidth="1.2" />
                {/* Initial Pulse */}
                <path d="M 24 108 L 28 24 L 34 108" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
                {/* Active Echo at measured depth */}
                {(() => {
                  const echoX = 40 + (selectedCell.measuredMm / (nominalThicknessMm * 1.15)) * 330;
                  const echoH = 108 - (selectedCell.isLamination ? selectedCell.defectEchoPct : selectedCell.backwallEchoPct) * 0.85;
                  const backX = 40 + (nominalThicknessMm / (nominalThicknessMm * 1.15)) * 330;
                  return (
                    <>
                      <path
                        d={`M ${echoX - 6} 108 L ${echoX} ${echoH} L ${echoX + 6} 108`}
                        fill="none"
                        stroke={selectedCell.isLamination ? '#fb7185' : '#10b981'}
                        strokeWidth="2.5"
                      />
                      <text x={Math.min(315, echoX - 18)} y={Math.max(16, echoH - 6)} fill="#facc15" fontSize="10" fontFamily="monospace">
                        {selectedCell.measuredMm} mm
                      </text>
                      {/* Nominal Backwall Gate Marker */}
                      <line x1={backX} y1="16" x2={backX} y2="108" stroke="#475569" strokeDasharray="3 3" strokeWidth="1" />
                      <text x={Math.min(345, backX - 18)} y="122" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                        t₀={nominalThicknessMm}mm
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* Right 7 Cols: 8x10 Interactive C-Scan Grid */}
          <div className="lg:col-span-7 space-y-4">
            <div className={`rounded-xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black flex items-center gap-2">
                  <Grid3X3 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>
                    {isAr
                      ? 'شبكة المسح اللوني للسماكة C-Scan (اضغط على أي خلية لعرض صدى A-Scan)'
                      : 'Interactive 8×10 C-Scan Wall Thickness Grid (Click any cell for 0° A-Scan)'}
                  </span>
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setCorrosionScenario('pitting_cluster');
                    setNominalThicknessMm(16);
                    setAlarmThresholdPct(25);
                    setSelectedCellIdx(34);
                  }}
                  className="px-2.5 py-1 rounded-lg border border-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer hover:border-emerald-400"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
                </button>
              </div>

              <div
                data-testid="ut-corrosion-cscan-grid"
                className="grid grid-cols-5 sm:grid-cols-10 gap-1.5"
              >
                {corrosionGrid.cells.map((cell, idx) => {
                  const isSel = idx === selectedCellIdx;
                  const cellStyle =
                    cell.status === 'nominal'
                      ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                      : cell.status === 'monitor'
                      ? 'bg-amber-950/60 border-amber-500/50 text-amber-200'
                      : 'bg-rose-950/70 border-rose-500/60 text-rose-200';
                  return (
                    <button
                      key={`${cell.row}-${cell.col}`}
                      type="button"
                      data-testid={`ut-cscan-cell-${cell.row}-${cell.col}`}
                      onClick={() => setSelectedCellIdx(idx)}
                      className={`p-1.5 rounded-lg border text-center transition cursor-pointer font-mono tabular-nums ${cellStyle} ${
                        isSel ? 'ring-2 ring-cyan-400 scale-[1.03]' : 'hover:brightness-125'
                      }`}
                    >
                      <div className="text-[11px] font-black">{cell.measuredMm.toFixed(1)}</div>
                      <div className="text-[9px] opacity-80">-{cell.wallLossPct.toFixed(0)}%</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono pt-1">
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'سليم (Nominal)' : 'Nominal'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-amber-400">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'مراقبة (Monitor)' : 'Monitor'}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-rose-400">
                  <XCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{isAr ? 'حرج / إصلاح (Repair)' : 'Repair Required'}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
