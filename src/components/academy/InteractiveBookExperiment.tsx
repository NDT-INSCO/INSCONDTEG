import React, { useEffect, useMemo, useState } from 'react';
import { 
  Play, 
  Pause,
  RotateCcw, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle, 
  Zap, 
  Activity, 
  ShieldCheck, 
  Eye, 
  Flame,
  Atom,
  Info,
  ArrowUpRight,
} from 'lucide-react';
import { Language } from '../../types';
import {
  isRemainingExperimentId,
  RemainingLessonSimulators,
} from './RemainingLessonSimulators';
import { MtInsidePartInspectorPanel } from './MtInsidePartLab';
import { PtInsideCrackInspectorPanel, PtSystemKind } from './PtInsideCrackLab';
import { EddyCurrentDeviceConsole } from './virtuallab/EddyCurrentDeviceConsole';
import {
  EDDY_CURRENT_SUB_EXPERIMENT_TITLES,
  EddyCurrentLessonSimulators,
  isEddyCurrentSubExperimentId,
} from './EddyCurrentLessonSimulators';
import type { BookSpatialLiveContext } from '../../data/bookSimulatorsSpatialEngine';
import { BookSimulatorSpatialAr4d7dPanel } from './BookSimulatorSpatialAr4d7dPanel';
import { getFullSimulatorTarget } from '../../data/simulatorLessonAlignment';
import { navigateToFullSimulator } from '../../utils/labLessonBridge';

interface InteractiveBookExperimentProps {
  experimentId: string;
  language: Language;
  scope?: 'lesson' | 'full';
  topicFocus?: string;
  initialPreset?: Record<string, number | string | boolean>;
  lessonTitleAr?: string;
  lessonTitleEn?: string;
  onOpenFullSimulator?: (hash: string) => void;
}

export const InteractiveBookExperiment: React.FC<InteractiveBookExperimentProps> = ({
  experimentId,
  language,
  scope = 'lesson',
  topicFocus,
  initialPreset,
  lessonTitleAr,
  lessonTitleEn,
  onOpenFullSimulator,
}) => {
  if (isRemainingExperimentId(experimentId)) {
    return (
      <RemainingLessonSimulators
        experimentId={experimentId}
        language={language}
        scope={scope}
        topicFocus={topicFocus}
        initialPreset={initialPreset}
        lessonTitleAr={lessonTitleAr}
        lessonTitleEn={lessonTitleEn}
        onOpenFullSimulator={onOpenFullSimulator}
      />
    );
  }
  return (
    <CoreInteractiveBookExperiment
      experimentId={experimentId}
      language={language}
      scope={scope}
      topicFocus={topicFocus}
      initialPreset={initialPreset}
      lessonTitleAr={lessonTitleAr}
      lessonTitleEn={lessonTitleEn}
      onOpenFullSimulator={onOpenFullSimulator}
    />
  );
};

const CoreInteractiveBookExperiment: React.FC<InteractiveBookExperimentProps> = ({
  experimentId,
  language,
  scope = 'lesson',
  topicFocus,
  initialPreset,
  lessonTitleAr,
  lessonTitleEn,
  onOpenFullSimulator,
}) => {
  const isAr = language === 'ar';

  // =========================================================================
  // 1. EXPERIMENT: UT SNELL'S LAW & SOUND BEAM SIMULATOR
  // =========================================================================
  const [utIncidentAngle, setUtIncidentAngle] = useState<number>(38); // degrees in wedge
  const [utPlateThickness, setUtPlateThickness] = useState<number>(25); // mm
  const vWedge = 2700; // m/s Perspex longitudinal
  const vSteelShear = 3240; // m/s steel shear
  const vSteelLong = 5920; // m/s steel longitudinal

  const utCalculations = useMemo(() => {
    const radIncident = (utIncidentAngle * Math.PI) / 180;
    const sinInc = Math.sin(radIncident);

    // 1st Critical Angle (Longitudinal reaches 90°)
    const firstCritAngle = (Math.asin(vWedge / vSteelLong) * 180) / Math.PI; // ~27.1°
    // 2nd Critical Angle (Shear reaches 90°)
    const secondCritAngle = (Math.asin(vWedge / vSteelShear) * 180) / Math.PI; // ~56.4°

    // Calculate Refracted Shear Angle
    let shearAngleDeg = 0;
    let hasShearWave = false;
    const sinShear = (sinInc * vSteelShear) / vWedge;
    if (sinShear <= 1) {
      shearAngleDeg = (Math.asin(sinShear) * 180) / Math.PI;
      hasShearWave = true;
    }

    // Calculate Refracted Longitudinal Angle
    let longAngleDeg = 0;
    let hasLongWave = false;
    const sinLong = (sinInc * vSteelLong) / vWedge;
    if (sinLong <= 1) {
      longAngleDeg = (Math.asin(sinLong) * 180) / Math.PI;
      hasLongWave = true;
    }

    // Sound path & Skip distance for shear wave
    const radShear = (shearAngleDeg * Math.PI) / 180;
    const skipDistance = hasShearWave ? 2 * utPlateThickness * Math.tan(radShear) : 0;
    const halfSkip = skipDistance / 2;
    const soundPathHalf = hasShearWave ? utPlateThickness / Math.cos(radShear) : 0;
    const soundPathFull = soundPathHalf * 2;

    let modeDescriptionAr = '';
    let modeDescriptionEn = '';
    if (utIncidentAngle < firstCritAngle) {
      modeDescriptionAr = `موجات طولية (${longAngleDeg.toFixed(1)}°) وموجات قص (${shearAngleDeg.toFixed(1)}°) معاً - غير مفضل للفحص`;
      modeDescriptionEn = `Dual mode: Longitudinal (${longAngleDeg.toFixed(1)}°) and Shear (${shearAngleDeg.toFixed(1)}°) - Mode conversion noise`;
    } else if (utIncidentAngle <= secondCritAngle) {
      modeDescriptionAr = `موجة قص نقية (${shearAngleDeg.toFixed(1)}°) - النطاق المعياري المعتمد لفحص وصلات اللحام!`;
      modeDescriptionEn = `Pure Shear Wave (${shearAngleDeg.toFixed(1)}°) - Standard code approved weld inspection window!`;
    } else {
      modeDescriptionAr = 'موجات ريليه سطحية / تلاشي كامل في الفولاذ - زاوية أكبر من الزاوية الحرجة الثانية';
      modeDescriptionEn = 'Surface Rayleigh wave / Total internal reflection - Exceeded 2nd critical angle';
    }

    return {
      firstCritAngle,
      secondCritAngle,
      shearAngleDeg,
      longAngleDeg,
      hasShearWave,
      hasLongWave,
      skipDistance,
      halfSkip,
      soundPathFull,
      modeDescriptionAr,
      modeDescriptionEn
    };
  }, [utIncidentAngle, utPlateThickness]);

  // =========================================================================
  // 2. EXPERIMENT: PT CAPILLARY ACTION & PENETRATION LAB
  // =========================================================================
  const [ptFlawWidthUm, setPtFlawWidthUm] = useState<number>(4); // micrometers
  const [ptSurfaceTension, setPtSurfaceTension] = useState<number>(34); // mN/m (dynes/cm)
  const [ptContactAngle, setPtContactAngle] = useState<number>(12); // degrees
  const [ptViscosity, setPtViscosity] = useState<number>(15); // cSt
  const [ptSystemType, setPtSystemType] = useState<PtSystemKind>('type1_fluorescent_method_d');
  const [ptAlloyGroup, setPtAlloyGroup] = useState<'carbon_steel' | 'austenitic_ss_nickel'>('austenitic_ss_nickel');
  const [ptSurfaceTempC, setPtSurfaceTempC] = useState<number>(26);
  const [ptDwellMin, setPtDwellMin] = useState<number>(15);
  const [ptHalogenPpm, setPtHalogenPpm] = useState<number>(90);
  const [ptOverWashSim, setPtOverWashSim] = useState<boolean>(false);
  const [ptCyclePct, setPtCyclePct] = useState<number>(85);
  const [ptIsPlaying, setPtIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (!ptIsPlaying || experimentId !== 'exp-pt-capillary-lab') return;
    const id = window.setInterval(() => {
      setPtCyclePct((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 180);
    return () => window.clearInterval(id);
  }, [ptIsPlaying, experimentId]);

  const ptCalculations = useMemo(() => {
    const rMeters = (ptFlawWidthUm / 2) * 1e-6;
    const gammaNm = ptSurfaceTension * 1e-3;
    const thetaRad = (ptContactAngle * Math.PI) / 180;
    
    // Laplace Capillary Pressure: deltaP = (2 * gamma * cos(theta)) / r [Pa]
    const pressurePa = (2 * gammaNm * Math.cos(thetaRad)) / rMeters;
    const pressureKPa = pressurePa / 1000;
    const pressureAtm = pressurePa / 101325;

    // Washburn capillary flow rate ~ proportional to r * gamma * cos(theta) / viscosity
    const speedScore = Math.max(0.1, (ptFlawWidthUm * (ptSurfaceTension / 30) * Math.cos(thetaRad)) / (ptViscosity / 10));
    const minDwellMins = Math.max(5, Math.min(60, Math.round(50 / speedScore)));

    return {
      pressureKPa,
      pressureAtm,
      minDwellMins,
      isCompliant: ptContactAngle < 45 && ptSurfaceTension >= 25 && ptSurfaceTempC >= 10 && ptSurfaceTempC <= 52
    };
  }, [ptFlawWidthUm, ptSurfaceTension, ptContactAngle, ptViscosity, ptSurfaceTempC]);

  // =========================================================================
  // 3. EXPERIMENT: MT MAGNETIC FLUX LEAKAGE LAB
  // =========================================================================
  const [mtCurrentMode, setMtCurrentMode] = useState<'AC' | 'DC'>('AC');
  const [mtCrackAngle, setMtCrackAngle] = useState<number>(85); // degrees relative to flux
  const [mtYokeSpacingMm, setMtYokeSpacingMm] = useState<number>(130); // mm
  const [mtMediaKind, setMtMediaKind] = useState<'wet_fluorescent' | 'dry_visible'>('wet_fluorescent');
  const [mtTwoDirectionScan, setMtTwoDirectionScan] = useState<boolean>(true);
  const [mtYokeLiftKg, setMtYokeLiftKg] = useState<number>(5.4);
  const [mtResidualGauss, setMtResidualGauss] = useState<number>(1.8);
  const [mtCyclePct, setMtCyclePct] = useState<number>(() => (topicFocus === 'demag' ? 88 : 60));
  const [mtIsPlaying, setMtIsPlaying] = useState<boolean>(false);

  useEffect(() => {
    if (topicFocus === 'demag') {
      setMtCyclePct(88);
    }
  }, [topicFocus]);

  useEffect(() => {
    if (!mtIsPlaying || experimentId !== 'exp-mt-flux-leakage') return;
    const id = window.setInterval(() => {
      setMtCyclePct((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 180);
    return () => window.clearInterval(id);
  }, [mtIsPlaying, experimentId]);

  const mtCalculations = useMemo(() => {
    // Flux leakage amplitude proportional to sin(theta)
    const rad = (mtCrackAngle * Math.PI) / 180;
    const leakageEfficiency = Math.abs(Math.sin(rad)) * 100;

    let detectabilityStatusAr = 'ممتازة جداً (دلالة حادة وواضحة)';
    let detectabilityStatusEn = 'Excellent (Sharp vivid indication)';
    if (leakageEfficiency < 30) {
      detectabilityStatusAr = 'معدومة / غير مرصودة (الفيض موازٍ للشرخ)';
      detectabilityStatusEn = 'Undetectable (Flux is parallel to flaw)';
    } else if (leakageEfficiency < 65) {
      detectabilityStatusAr = 'متوسطة / ضعيفة (تتطلب إعادة مغنطة متعامدة)';
      detectabilityStatusEn = 'Weak / Marginal (Requires orthogonal re-scan)';
    }

    const skinDepthMm = mtCurrentMode === 'AC' ? 1.5 : 6.0;
    const liftingPowerReqKg = mtCurrentMode === 'AC' ? 4.5 : 18.1;

    return {
      leakageEfficiency,
      detectabilityStatusAr,
      detectabilityStatusEn,
      skinDepthMm,
      liftingPowerReqKg
    };
  }, [mtCurrentMode, mtCrackAngle, mtYokeSpacingMm]);

  // =========================================================================
  // 4. EXPERIMENT: RT INVERSE SQUARE & SHIELDING LAB
  // =========================================================================
  const [rtActivityCi, setRtActivityCi] = useState<number>(50); // Curies Ir-192
  const [rtDistanceMeters, setRtDistanceMeters] = useState<number>(8); // meters
  const [rtShieldMaterial, setRtShieldMaterial] = useState<'None' | 'Lead' | 'Concrete'>('Lead');
  const [rtShieldThicknessMm, setRtShieldThicknessMm] = useState<number>(15); // mm

  const rtCalculations = useMemo(() => {
    // Gamma constant for Ir-192: ~5.2 R/(hr·Ci) at 1 meter = 5200 mR/hr at 1 meter per Ci
    const unshieldedIntensityAt1m = rtActivityCi * 5200; // mR/hr
    const unshieldedAtDistance = unshieldedIntensityAt1m / Math.pow(rtDistanceMeters, 2);

    // Half-Value Layer (HVL) for Ir-192:
    // Lead HVL ≈ 4.8 mm; Concrete HVL ≈ 43 mm
    let hvlMm = 4.8;
    if (rtShieldMaterial === 'Concrete') hvlMm = 43.0;

    let transmissionFactor = 1.0;
    if (rtShieldMaterial !== 'None' && rtShieldThicknessMm > 0) {
      transmissionFactor = Math.pow(0.5, rtShieldThicknessMm / hvlMm);
    }

    const doseRateMrHr = unshieldedAtDistance * transmissionFactor;
    const doseRateUSvHr = doseRateMrHr * 10; // 1 mR/hr ≈ 10 µSv/hr

    // Safe boundary (isodose of 2 mR/hr / 20 µSv/hr)
    const safeDistanceMeters = Math.sqrt((unshieldedIntensityAt1m * transmissionFactor) / 2);

    return {
      doseRateMrHr,
      doseRateUSvHr,
      safeDistanceMeters,
      isHazardous: doseRateMrHr > 2.0
    };
  }, [rtActivityCi, rtDistanceMeters, rtShieldMaterial, rtShieldThicknessMm]);

  // 4B. EXPERIMENT: RT GEOMETRIC UNSHARPNESS Ug & IQI MICRO-SIM (topicFocus === 'ug_iqi')
  const [rtFocalSpotMm, setRtFocalSpotMm] = useState<number>(2.5); // F (mm)
  const [rtObjectThicknessMm, setRtObjectThicknessMm] = useState<number>(20); // d (mm)
  const [rtSodMm, setRtSodMm] = useState<number>(500); // D (mm)

  const rtUgMetrics = useMemo(() => {
    const ugMm = (rtFocalSpotMm * rtObjectThicknessMm) / Math.max(100, rtSodMm);
    const maxAsmeUgMm = rtObjectThicknessMm <= 50 ? 0.51 : rtObjectThicknessMm <= 75 ? 0.76 : 1.02;
    const isUgCompliant = ugMm <= maxAsmeUgMm;
    const iqiWireSet = rtObjectThicknessMm <= 12 ? 'Set A (0.08–0.25 mm)' : rtObjectThicknessMm <= 32 ? 'Set B (0.25–0.81 mm)' : 'Set C (0.81–2.54 mm)';
    const requiredWireMm = Math.max(0.1, Number((rtObjectThicknessMm * 0.02).toFixed(2)));
    return { ugMm, maxAsmeUgMm, isUgCompliant, iqiWireSet, requiredWireMm };
  }, [rtFocalSpotMm, rtObjectThicknessMm, rtSodMm]);

  // 5. EXPERIMENT: ET SKIN DEPTH δ MICRO-SIMULATOR (scope='lesson')
  const [etSkinFreqKhz, setEtSkinFreqKhz] = useState<number>(120);
  const [etSkinAlloyId, setEtSkinAlloyId] = useState<'al_2024' | 'ss_316' | 'inconel_600' | 'carbon_steel'>('al_2024');

  const etSkinMetrics = useMemo(() => {
    const alloys = {
      al_2024: { ar: 'ألمنيوم 2024-T3 (32% IACS)', en: 'Aluminum 2024-T3 (32% IACS)', rho: 5.4, muR: 1 },
      ss_316: { ar: 'فولاذ مقاوم للصدأ 316L (2.3% IACS)', en: 'Stainless 316L (2.3% IACS)', rho: 74.0, muR: 1 },
      inconel_600: { ar: 'إنكونيل 600 (1.7% IACS)', en: 'Inconel 600 (1.7% IACS)', rho: 103.0, muR: 1 },
      carbon_steel: { ar: 'صلب كربوني (μr ≈ 70)', en: 'Carbon Steel (μr ≈ 70)', rho: 18.0, muR: 70 },
    };
    const alloy = alloys[etSkinAlloyId];
    const freqHz = Math.max(1000, etSkinFreqKhz * 1000);
    // Standard depth of penetration delta (mm): 50 * sqrt(rho[uOhm-cm] / (f[Hz] * muR))
    const deltaMm = 50 * Math.sqrt(alloy.rho / (freqHz * alloy.muR));
    const effectiveDepth3DeltaMm = deltaMm * 3;
    const curvePts: string[] = [];
    for (let i = 0; i <= 32; i++) {
      const depthNorm = (i / 32) * 3.5; // 0 to 3.5 delta
      const x = 36 + (i / 32) * 320;
      const density = Math.exp(-depthNorm);
      const y = 132 - density * 102;
      curvePts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return {
      alloy,
      deltaMm,
      effectiveDepth3DeltaMm,
      curvePath: curvePts.join(' '),
    };
  }, [etSkinFreqKhz, etSkinAlloyId]);

  // =========================================================================
  // 6. EXPERIMENT: VT OPTICS & VIEWING COMPLIANCE LAB
  // =========================================================================
  const [vtDistanceInches, setVtDistanceInches] = useState<number>(18); // inches
  const [vtAngleDegrees, setVtAngleDegrees] = useState<number>(45); // degrees
  const [vtIlluminationLux, setVtIlluminationLux] = useState<number>(1250); // Lux

  const vtCompliance = useMemo(() => {
    const isDistCompliant = vtDistanceInches <= 24;
    const isAngleCompliant = vtAngleDegrees >= 30;
    const isLightCompliant = vtIlluminationLux >= 1076;
    const isAllPass = isDistCompliant && isAngleCompliant && isLightCompliant;

    return {
      isDistCompliant,
      isAngleCompliant,
      isLightCompliant,
      isAllPass
    };
  }, [vtDistanceInches, vtAngleDegrees, vtIlluminationLux]);

  // =========================================================================
  // 7. EXPERIMENT: MATERIALS IRON-CARBON PHASE LAB
  // =========================================================================
  const [matTempC, setMatTempC] = useState<number>(750); // Celsius
  const [matCarbonPct, setMatCarbonPct] = useState<number>(0.35); // % C

  const matPhaseInfo = useMemo(() => {
    let phaseAr = '';
    let phaseEn = '';
    let lattice = 'BCC';
    let isPwhtZone = matTempC >= 595 && matTempC <= 650;

    if (matTempC < 727) {
      if (matCarbonPct <= 0.8) {
        phaseAr = 'فيريت + بيرلايت (Ferrite + Pearlite) - صلب منخفض الكربون عالي المتانة ومغناطيسي';
        phaseEn = 'Ferrite + Pearlite (Sub-eutectoid structure, magnetic & ductile)';
      } else {
        phaseAr = 'بيرلايت + سمنتيت (Pearlite + Cementite) - صلب عالي الكربون صلد ومغناطيسي';
        phaseEn = 'Pearlite + Cementite (Hyper-eutectoid hard structure)';
      }
      lattice = 'BCC (Body-Centered Cubic)';
    } else if (matTempC <= 912 && matCarbonPct <= 0.8) {
      phaseAr = 'منطقة تحول جزئي: فيريت + أوستنيت (Ferrite + Austenite)';
      phaseEn = 'Intercritical zone: Ferrite + Austenite';
      lattice = 'BCC + FCC Mixture';
    } else {
      phaseAr = 'أوستنيت كامل (Austenite / γ-phase) - بنية مكعبة ممركزة الأوجه وغير مغناطيسية';
      phaseEn = 'Austenite (Pure FCC gamma phase, non-magnetic)';
      lattice = 'FCC (Face-Centered Cubic)';
    }

    return {
      phaseAr,
      phaseEn,
      lattice,
      isPwhtZone
    };
  }, [matTempC, matCarbonPct]);

  // =========================================================================
  // 8. EXPERIMENT: PAUT BEAM STEERING & DELAY LAWS LAB
  // =========================================================================
  const [pautSteerAngle, setPautSteerAngle] = useState<number>(15); // degrees (-30 to +30)
  const [pautFocalDepthMm, setPautFocalDepthMm] = useState<number>(30); // mm
  const [pautElementCount, setPautElementCount] = useState<number>(16); // 16, 32
  const pautPitchMm = 0.6; // element pitch mm
  const vLongitudinalSteel = 5920; // m/s

  const pautCalculations = useMemo(() => {
    const apertureWidthMm = pautElementCount * pautPitchMm;
    const steerRad = (pautSteerAngle * Math.PI) / 180;
    
    // Total delay across aperture: Delta_t = (Aperture * sin(theta)) / c [seconds]
    const maxDelaySec = (apertureWidthMm * 1e-3 * Math.sin(Math.abs(steerRad))) / vLongitudinalSteel;
    const maxDelayNs = Math.round(maxDelaySec * 1e9);

    // Near Field length: N = (D^2 * f) / (4 * v)
    const freqMhz = 5;
    const nearFieldMm = (Math.pow(apertureWidthMm, 2) * freqMhz * 1e6) / (4 * vLongitudinalSteel * 1e3);

    // Beam width at focal point approximately: lambda * F / D
    const lambdaMm = (vLongitudinalSteel / (freqMhz * 1e6)) * 1000;
    const beamWaistMm = Math.max(0.8, (lambdaMm * pautFocalDepthMm) / apertureWidthMm);

    return {
      apertureWidthMm,
      maxDelayNs,
      nearFieldMm,
      beamWaistMm,
      lambdaMm
    };
  }, [pautSteerAngle, pautFocalDepthMm, pautElementCount]);

  // =========================================================================
  // 9. EXPERIMENT: TOFD FLAW TIP DIFFRACTION & SIZING LAB
  // =========================================================================
  const [tofdPcsMm, setTofdPcsMm] = useState<number>(110); // Probe center separation (mm)
  const [tofdPlateThicknessMm, setTofdPlateThicknessMm] = useState<number>(25); // mm
  const [tofdFlawDepthMm, setTofdFlawDepthMm] = useState<number>(12); // mm from surface
  const [tofdFlawHeightMm, setTofdFlawHeightMm] = useState<number>(4); // mm

  const tofdCalculations = useMemo(() => {
    const s = tofdPcsMm / 2; // half PCS
    const c = 5920; // m/s steel longitudinal wave velocity
    const d1 = tofdFlawDepthMm; // upper tip depth
    const d2 = Math.min(tofdPlateThicknessMm - 0.5, tofdFlawDepthMm + tofdFlawHeightMm); // lower tip depth
    const T = tofdPlateThicknessMm; // backwall depth

    // Arrival times in microseconds (us): t = (2 / c) * sqrt(s^2 + d^2)
    const tLateralUs = ((2 * s * 1e-3) / c) * 1e6;
    const tUpperTipUs = ((2 * Math.sqrt(Math.pow(s * 1e-3, 2) + Math.pow(d1 * 1e-3, 2))) / c) * 1e6;
    const tLowerTipUs = ((2 * Math.sqrt(Math.pow(s * 1e-3, 2) + Math.pow(d2 * 1e-3, 2))) / c) * 1e6;
    const tBackwallUs = ((2 * Math.sqrt(Math.pow(s * 1e-3, 2) + Math.pow(T * 1e-3, 2))) / c) * 1e6;

    // Depth sizing verification formula: d = 0.5 * sqrt(c^2 * t^2 - 4 * s^2)
    const calculatedDepthMm = 0.5 * Math.sqrt(Math.max(0, Math.pow(c * (tUpperTipUs * 1e-6), 2) - 4 * Math.pow(s * 1e-3, 2))) * 1e3;

    return {
      s,
      d1,
      d2,
      tLateralUs,
      tUpperTipUs,
      tLowerTipUs,
      tBackwallUs,
      calculatedDepthMm
    };
  }, [tofdPcsMm, tofdPlateThicknessMm, tofdFlawDepthMm, tofdFlawHeightMm]);

  // =========================================================================
  // 10. EXPERIMENT: WELDING FLAW EVALUATOR (ASME & AWS STANDARDS)
  // =========================================================================
  const [weldStandard, setWeldStandard] = useState<'ASME_SEC_VIII' | 'ASME_B31_3' | 'AWS_D1_1'>('ASME_SEC_VIII');
  const [weldThicknessMm, setWeldThicknessMm] = useState<number>(16); // mm
  const [weldFlawType, setWeldFlawType] = useState<'crack' | 'lack_of_fusion' | 'incomplete_penetration' | 'elongated_slag' | 'isolated_porosity'>('elongated_slag');
  const [weldFlawLengthMm, setWeldFlawLengthMm] = useState<number>(4.5); // mm

  const weldEvaluation = useMemo(() => {
    let isAccepted = false;
    let maxAllowedLengthMm = 0;
    let standardClause = '';
    let explanationAr = '';
    let explanationEn = '';

    // Cracks are rejectable in all engineering codes
    if (weldFlawType === 'crack') {
      isAccepted = false;
      standardClause = weldStandard === 'ASME_SEC_VIII' ? 'ASME Sec VIII Div 1 UW-51(b)(1)' : (weldStandard === 'ASME_B31_3' ? 'ASME B31.3 Table 341.3.2 (A)' : 'AWS D1.1 Table 6.1 (1)');
      explanationAr = 'الشروخ والتشققات بجميع أنواعها وأطوالها غير مقبولة هندسياً قطعاً (Rejectable) في كافة الكودات الدولية لما تشكله من مكثفات إجهاد بالغة الخطورة.';
      explanationEn = 'Cracks are strictly prohibited and non-negotiably rejectable under all standard engineering codes due to extreme stress concentration risks.';
      return { isAccepted, maxAllowedLengthMm: 0, standardClause, explanationAr, explanationEn };
    }

    // Lack of Fusion & Incomplete Penetration
    if (weldFlawType === 'lack_of_fusion' || weldFlawType === 'incomplete_penetration') {
      if (weldStandard === 'ASME_SEC_VIII') {
        isAccepted = false;
        standardClause = 'ASME Sec VIII UW-51(b)(2)';
        explanationAr = 'نقص الانصهار ونقص الاختراق في أوعية الضغط غير مقبول تماماً بغض النظر عن طوله طبقاً لاشتراطات UW-51 التصويرية الكاملة.';
        explanationEn = 'Lack of fusion and incomplete penetration are zero-tolerance rejectable defects in Section VIII pressure vessels.';
      } else if (weldStandard === 'ASME_B31_3') {
        // In B31.3 Normal Fluid Service, incomplete penetration is acceptable up to 1mm or 0.2t (max 38mm in 150mm weld)
        maxAllowedLengthMm = Math.min(38, Math.max(1, 0.2 * weldThicknessMm));
        isAccepted = weldFlawLengthMm <= maxAllowedLengthMm;
        standardClause = 'ASME B31.3 Table 341.3.2 (B)';
        explanationAr = `في خدمة الموائع العادية (Normal Fluid)، يُسمح بنقص اختراق بحد أقصى ${maxAllowedLengthMm.toFixed(1)} ملم.`;
        explanationEn = `In Normal Fluid Service, incomplete penetration is permissible up to ${maxAllowedLengthMm.toFixed(1)} mm cumulatively.`;
      } else {
        isAccepted = false;
        standardClause = 'AWS D1.1 Table 6.1 (2)';
        explanationAr = 'في الوصلات غير الأنبوبية المحملة إنشائياً، أي نقص انصهار مستوٍ يعتبر عيباً مرفوضاً.';
        explanationEn = 'For statically loaded structural joints, planar lack of fusion is strictly rejectable.';
      }
      return { isAccepted, maxAllowedLengthMm, standardClause, explanationAr, explanationEn };
    }

    // Elongated Slag Inclusions
    if (weldFlawType === 'elongated_slag') {
      if (weldStandard === 'ASME_SEC_VIII') {
        // UW-51: 6mm for t <= 19mm; t/3 for 19mm < t <= 57mm; 19mm for t > 57mm
        if (weldThicknessMm <= 19) maxAllowedLengthMm = 6.0;
        else if (weldThicknessMm <= 57) maxAllowedLengthMm = weldThicknessMm / 3.0;
        else maxAllowedLengthMm = 19.0;
        isAccepted = weldFlawLengthMm <= maxAllowedLengthMm;
        standardClause = 'ASME Sec VIII Div 1 UW-51(b)(3)';
        explanationAr = `الحد الأقصى المسموح لخَبث اللحام المتطاول لسماكة ${weldThicknessMm} ملم هو ${maxAllowedLengthMm.toFixed(1)} ملم.`;
        explanationEn = `Max allowable elongated slag inclusion for ${weldThicknessMm} mm thickness is ${maxAllowedLengthMm.toFixed(1)} mm.`;
      } else if (weldStandard === 'ASME_B31_3') {
        // Table 341.3.2: 2t/3 or 3mm
        maxAllowedLengthMm = Math.min(weldThicknessMm / 3, 3.0);
        isAccepted = weldFlawLengthMm <= maxAllowedLengthMm;
        standardClause = 'ASME B31.3 Table 341.3.2 (D)';
        explanationAr = `في أنابيب المعالجة، أقصى طول فردي للخبث هو ${maxAllowedLengthMm.toFixed(1)} ملم.`;
        explanationEn = `In process piping, max individual slag indication length is ${maxAllowedLengthMm.toFixed(1)} mm.`;
      } else {
        // AWS D1.1 Table 6.1
        maxAllowedLengthMm = Math.min(10, weldThicknessMm / 3);
        isAccepted = weldFlawLengthMm <= maxAllowedLengthMm;
        standardClause = 'AWS D1.1 Clause 6.12.2';
        explanationAr = `في الهياكل الإنشائية AWS D1.1، الحد الأقصى المسموح لمؤشر الخبث هو ${maxAllowedLengthMm.toFixed(1)} ملم.`;
        explanationEn = `Under AWS D1.1 structural criteria, max permissible slag indication is ${maxAllowedLengthMm.toFixed(1)} mm.`;
      }
      return { isAccepted, maxAllowedLengthMm, standardClause, explanationAr, explanationEn };
    }

    // Isolated Porosity
    maxAllowedLengthMm = Math.min(6.0, weldThicknessMm / 4);
    isAccepted = weldFlawLengthMm <= maxAllowedLengthMm;
    standardClause = 'ASME Sec VIII Mandatory Appendix 4';
    explanationAr = `المسامية الدائرية المنعزلة بقطر ${weldFlawLengthMm} ملم مقبولة إذا لم تتجاوز المخططات البيانية للمسامية المعيارية.`;
    explanationEn = `Isolated porosity indication of ${weldFlawLengthMm} mm is evaluated against standard chart maximum density.`;

    return { isAccepted, maxAllowedLengthMm, standardClause, explanationAr, explanationEn };
  }, [weldStandard, weldThicknessMm, weldFlawType, weldFlawLengthMm]);

  // =========================================================================
  // 11. EXPERIMENT: ACOUSTIC EMISSION KAISER & FELICITY RATIO LAB
  // =========================================================================
  const [aePreviousMaxLoadKn, setAePreviousMaxLoadKn] = useState<number>(100); // Previous max load kN
  const [aeCurrentLoadKn, setAeCurrentLoadKn] = useState<number>(85); // Current applied load kN
  const [aeMaterialCondition, setAeMaterialCondition] = useState<'sound' | 'microcracking' | 'severe_flaw'>('microcracking');

  const aeCalculations = useMemo(() => {
    // Determine onset load based on material damage state
    let onsetRatio = 1.05; // Kaiser effect holds: no emission until previous load exceeded
    if (aeMaterialCondition === 'microcracking') {
      onsetRatio = 0.88; // Felicity ratio < 1.0 (emission starts before previous load)
    } else if (aeMaterialCondition === 'severe_flaw') {
      onsetRatio = 0.72; // Severe active crack propagation
    }

    const emissionOnsetLoadKn = aePreviousMaxLoadKn * onsetRatio;
    const felicityRatio = emissionOnsetLoadKn / aePreviousMaxLoadKn;
    const isEmitting = aeCurrentLoadKn >= emissionOnsetLoadKn;

    // Cumulative hits estimation
    let cumulativeHits = 0;
    if (isEmitting) {
      const overLoad = aeCurrentLoadKn - emissionOnsetLoadKn;
      cumulativeHits = Math.round(Math.pow(overLoad, 1.6) * 12 + 15);
    }

    let statusDiagnosisAr = '';
    let statusDiagnosisEn = '';
    if (felicityRatio >= 1.0) {
      statusDiagnosisAr = 'تأثير كايزر ساري المفعول (Kaiser Effect): الهيكل سليم ولا توجد شروخ نشطة تحت هذا التحميل.';
      statusDiagnosisEn = 'Kaiser Effect Valid: Structurally sound, zero acoustic emissions until prior peak load is surpassed.';
    } else {
      statusDiagnosisAr = `ظاهرة فيليسيتي نشطة (Felicity Effect): انبعاثات مبكرة عند نسبة تحميل ${felicityRatio.toFixed(2)} تدل على وجود شرخ ميكانيكي نشط ينمو داخل المادة!`;
      statusDiagnosisEn = `Felicity Effect Active: Early emission at Felicity Ratio ${felicityRatio.toFixed(2)} reveals active propagating fatigue crack!`;
    }

    return {
      emissionOnsetLoadKn,
      felicityRatio,
      isEmitting,
      cumulativeHits,
      statusDiagnosisAr,
      statusDiagnosisEn
    };
  }, [aePreviousMaxLoadKn, aeCurrentLoadKn, aeMaterialCondition]);

  // =========================================================================
  // 12. EXPERIMENT: HELIUM MASS SPECTROMETER LEAK DETECTOR LAB (HMSLD)
  // =========================================================================
  const [ltVacuumLevelExponent, setLtVacuumLevelExponent] = useState<number>(-5); // 10^-5 mbar
  const [ltOrificeDiameterUm, setLtOrificeDiameterUm] = useState<number>(3.5); // um
  const [ltTracerGas, setLtTracerGas] = useState<'helium' | 'air'>('helium');

  const ltCalculations = useMemo(() => {
    // Gas molecular weight: He = 4 g/mol, Air = 28.9 g/mol
    const molWeight = ltTracerGas === 'helium' ? 4 : 28.9;
    const pressureMbar = Math.pow(10, ltVacuumLevelExponent);

    // Flow regime determined by Knudsen number Kn = lambda / d
    // At high vacuum (Kn > 1): Molecular flow regime (Graham's Law: Leak rate proportional to 1/sqrt(M))
    const isMolecularFlow = ltVacuumLevelExponent <= -3;
    const molecularFlowMultiplier = Math.sqrt(28.9 / molWeight); // Helium flows ~2.7x faster than air through molecular leak

    // Leak rate Q in mbar*L/s (approx std.cm3/s)
    // Q proportional to d^2 or d^4 depending on regime
    const baseLeakRate = isMolecularFlow
      ? 1.5e-7 * Math.pow(ltOrificeDiameterUm / 2, 2) * (ltTracerGas === 'helium' ? molecularFlowMultiplier : 1)
      : 8e-6 * Math.pow(ltOrificeDiameterUm / 2, 4);

    const actualLeakRate = baseLeakRate * (pressureMbar / 1e-4);
    const standardPassThreshold = 1.0e-6; // ASME Sec V Art 10 typical pass threshold for vacuum systems
    const isAcceptable = actualLeakRate < standardPassThreshold;

    return {
      pressureMbar,
      isMolecularFlow,
      molecularFlowMultiplier,
      actualLeakRate,
      standardPassThreshold,
      isAcceptable
    };
  }, [ltVacuumLevelExponent, ltOrificeDiameterUm, ltTracerGas]);

  // =========================================================================
  // 13. EXPERIMENT: IRT STEFAN-BOLTZMANN & EMISSIVITY LAB
  // =========================================================================
  const [irtObjectTempC, setIrtObjectTempC] = useState<number>(85); // Object surface temperature C
  const [irtEmissivity, setIrtEmissivity] = useState<number>(0.85); // Emissivity (0.1 to 1.0)
  const [irtReflectedAmbientTempC, setIrtReflectedAmbientTempC] = useState<number>(25); // Ambient reflection C
  const sigmaStefanBoltzmann = 5.670374419e-8; // W / (m^2 * K^4)

  const irtCalculations = useMemo(() => {
    const tempKelvin = irtObjectTempC + 273.15;
    const ambientKelvin = irtReflectedAmbientTempC + 273.15;

    // Wien's Displacement Law: lambda_max = 2897.8 / T_K [um]
    const lambdaMaxUm = 2897.8 / tempKelvin;

    // Stefan-Boltzmann Total Emissive Power: E = epsilon * sigma * T^4 [W/m^2]
    const emittedPowerWm2 = irtEmissivity * sigmaStefanBoltzmann * Math.pow(tempKelvin, 4);

    // Reflected background power: (1 - epsilon) * sigma * T_amb^4 [W/m^2]
    const reflectedPowerWm2 = (1 - irtEmissivity) * sigmaStefanBoltzmann * Math.pow(ambientKelvin, 4);

    // Total radiance reaching camera lens
    const totalRadianceWm2 = emittedPowerWm2 + reflectedPowerWm2;

    // Apparent uncompensated temperature measured by camera if set to epsilon = 1.0
    const apparentUncompensatedKelvin = Math.pow(totalRadianceWm2 / sigmaStefanBoltzmann, 0.25);
    const apparentUncompensatedC = apparentUncompensatedKelvin - 273.15;
    const measurementErrorC = Math.abs(apparentUncompensatedC - irtObjectTempC);

    return {
      tempKelvin,
      lambdaMaxUm,
      emittedPowerWm2,
      reflectedPowerWm2,
      totalRadianceWm2,
      apparentUncompensatedC,
      measurementErrorC
    };
  }, [irtObjectTempC, irtEmissivity, irtReflectedAmbientTempC]);

  // =========================================================================
  // 14. EXPERIMENT: IRT ELECTRICAL HOTSPOT & DELTA-T SEVERITY EVALUATOR
  // =========================================================================
  const [irtComponentTempC, setIrtComponentTempC] = useState<number>(68); // Measured component temp C
  const [irtReferenceTempC, setIrtReferenceTempC] = useState<number>(36); // Reference / baseline temp C
  const [irtComponentType, setIrtComponentType] = useState<'terminal_lug' | 'busbar_joint' | 'circuit_breaker' | 'transformer_bushing'>('terminal_lug');

  const irtHotspotSeverity = useMemo(() => {
    const deltaTC = irtComponentTempC - irtReferenceTempC;

    // NETA / NFPA 70B Severity Assessment Categories
    let severityLevel: 'normal' | 'advisory' | 'intermediate' | 'serious' | 'critical' = 'normal';
    let correctiveActionAr = '';
    let correctiveActionEn = '';
    let standardCodeCitation = 'NFPA 70B & NETA MTS Table 100.18';

    if (deltaTC <= 3) {
      severityLevel = 'normal';
      correctiveActionAr = 'فروق حرارية طبيعية جداً ومتوازنة عبر أطوار الدائرة (ضمن الحدود المقبولة).';
      correctiveActionEn = 'Normal thermal balance across phases (within benign operating limits).';
    } else if (deltaTC <= 10) {
      severityLevel = 'advisory';
      correctiveActionAr = 'نقطة ساخنة طفيفة (1°C إلى 10°C): تنبيه استشاري، يوصى بالفحص في الصيانة الدورية المجدولة القادمة.';
      correctiveActionEn = 'Minor deficiency (1°C to 10°C Delta-T): Advisory notice; investigate at next scheduled outage.';
    } else if (deltaTC <= 20) {
      severityLevel = 'intermediate';
      correctiveActionAr = 'نقطة ساخنة متوسطة (11°C إلى 20°C): خلل محتمل في عزم الربط، يلزم تنظيف التلامسات وإعادة الربط خلال أسابيع.';
      correctiveActionEn = 'Moderate deficiency (11°C to 20°C Delta-T): Probable terminal looseness; re-torque within weeks.';
    } else if (deltaTC <= 40) {
      severityLevel = 'serious';
      correctiveActionAr = 'خلل حراري جسيم (21°C إلى 40°C): تآكل أو مقاومة تلامس خطرة، يلزم إصلاح فوري في أقرب فرصة تشغيلية ممكنة.';
      correctiveActionEn = 'Serious hazard (21°C to 40°C Delta-T): High contact resistance; repair as soon as feasible.';
    } else {
      severityLevel = 'critical';
      correctiveActionAr = 'خطر داهم وحرج للغاية (> 40°C): احتمالية اشتعال أو وميض قوسي كهربائي (Arc Flash)، يلزم الفصل الفوري والإصلاح الطارئ!';
      correctiveActionEn = 'Critical emergency (> 40°C Delta-T): Imminent arc flash or fire hazard; mandate immediate shutdown and repair!';
    }

    return {
      deltaTC,
      severityLevel,
      correctiveActionAr,
      correctiveActionEn,
      standardCodeCitation
    };
  }, [irtComponentTempC, irtReferenceTempC, irtComponentType]);

  // Extra state for granular topicFocus micro-simulators (film density, Ferrite PMI, TOFD dead zone, AE TDOA, LRUT)
  const [rtExposureMas, setRtExposureMas] = useState<number>(18);
  const [matCrEq, setMatCrEq] = useState<number>(21.5);
  const [matNiEq, setMatNiEq] = useState<number>(11.2);
  const [tofdPulseWidthNs, setTofdPulseWidthNs] = useState<number>(180);
  const [aeDeltaTUs, setAeDeltaTUs] = useState<number>(125);

  useEffect(() => {
    if (topicFocus === 'aws_d1_1') setWeldStandard('AWS_D1_1');
    else if (topicFocus === 'asme_viii') setWeldStandard('ASME_SEC_VIII');
    else if (topicFocus === 'b31_3') setWeldStandard('ASME_B31_3');

    if (!initialPreset) return;
    if (typeof initialPreset.utIncidentAngle === 'number') setUtIncidentAngle(initialPreset.utIncidentAngle);
    else if (typeof initialPreset.angleDeg === 'number' && experimentId === 'exp-ut-snell-beam') setUtIncidentAngle(initialPreset.angleDeg);
    if (typeof initialPreset.utPlateThickness === 'number') setUtPlateThickness(initialPreset.utPlateThickness);
    if (typeof initialPreset.overWash === 'boolean') setPtOverWashSim(initialPreset.overWash);
    if (typeof initialPreset.dwellMin === 'number') setPtDwellMin(initialPreset.dwellMin);
    if (typeof initialPreset.flawWidthUm === 'number') setPtFlawWidthUm(initialPreset.flawWidthUm);
    if (typeof initialPreset.flawAngle === 'number') setMtCrackAngle(initialPreset.flawAngle);
    if (initialPreset.currentMode === 'AC' || initialPreset.currentMode === 'DC') setMtCurrentMode(initialPreset.currentMode);
    if (typeof initialPreset.rtSfd === 'number') setRtSodMm(initialPreset.rtSfd);
    if (typeof initialPreset.rtThickness === 'number') setRtObjectThicknessMm(initialPreset.rtThickness);
    if (typeof initialPreset.distanceM === 'number') setRtDistanceMeters(initialPreset.distanceM);
    if (typeof initialPreset.shieldMm === 'number') setRtShieldThicknessMm(initialPreset.shieldMm);
    if (typeof initialPreset.angleDeg === 'number' && experimentId === 'exp-vt-optics-lab') setVtAngleDegrees(initialPreset.angleDeg);
    if (typeof initialPreset.lux === 'number') setVtIlluminationLux(initialPreset.lux);
    if (typeof initialPreset.distanceIn === 'number') setVtDistanceInches(initialPreset.distanceIn);
    if (typeof initialPreset.tempC === 'number') setMatTempC(initialPreset.tempC);
    if (typeof initialPreset.carbonPct === 'number') setMatCarbonPct(initialPreset.carbonPct);
    if (typeof initialPreset.angleDeg === 'number' && experimentId === 'exp-paut-beam-steering') setPautSteerAngle(Math.max(-30, Math.min(30, initialPreset.angleDeg - 45)));
    if (typeof initialPreset.focalDepthMm === 'number') setPautFocalDepthMm(initialPreset.focalDepthMm);
    if (typeof initialPreset.pcsMm === 'number') setTofdPcsMm(initialPreset.pcsMm);
    if (typeof initialPreset.flawDepthMm === 'number') setTofdFlawDepthMm(initialPreset.flawDepthMm);
    if (typeof initialPreset.flawLengthMm === 'number') setWeldFlawLengthMm(initialPreset.flawLengthMm);
    if (typeof initialPreset.emissivity === 'number') setIrtEmissivity(initialPreset.emissivity);
    if (typeof initialPreset.objectTempC === 'number') setIrtObjectTempC(initialPreset.objectTempC);
    if (typeof initialPreset.vacuumExp === 'number') setLtVacuumLevelExponent(initialPreset.vacuumExp);
    if (typeof initialPreset.orificeUm === 'number') setLtOrificeDiameterUm(initialPreset.orificeUm);
  }, [experimentId, topicFocus, initialPreset]);

  const spatialLiveContext: BookSpatialLiveContext = useMemo(() => {
    switch (experimentId) {
      case 'exp-ut-snell-beam':
        return {
          primaryMetric: `θs=${utCalculations.shearAngleDeg.toFixed(1)}° · Skip ${utCalculations.skipDistance.toFixed(1)} mm`,
          secondaryMetric: utCalculations.hasShearWave ? 'Pure Shear Mode' : 'Rayleigh/Surface',
          status: utCalculations.hasShearWave ? 'pass' : 'warn',
          angleDeg: utCalculations.shearAngleDeg || utIncidentAngle,
          thicknessMm: utPlateThickness,
          intensity01: 0.85,
        };
      case 'exp-pt-capillary-lab':
        return {
          primaryMetric: `ΔP=${ptCalculations.pressureKPa.toFixed(0)} kPa · Dwell ${ptDwellMin}m`,
          secondaryMetric: ptCalculations.isCompliant ? 'ASME V Art 6 Pass' : 'Compliance Alert',
          status: ptCalculations.isCompliant && !ptOverWashSim ? 'pass' : 'warn',
          intensity01: Math.min(1, ptCyclePct / 100),
        };
      case 'exp-mt-flux-leakage':
        return {
          primaryMetric: `Leak=${mtCalculations.leakageEfficiency.toFixed(0)}% (${mtCurrentMode})`,
          secondaryMetric: `δ=${mtCalculations.skinDepthMm} mm`,
          status: mtCalculations.leakageEfficiency >= 65 ? 'pass' : mtCalculations.leakageEfficiency >= 30 ? 'warn' : 'fail',
          angleDeg: mtCrackAngle,
          intensity01: mtCalculations.leakageEfficiency / 100,
        };
      case 'exp-rt-shielding-lab':
        return {
          primaryMetric: `${rtCalculations.doseRateMrHr.toFixed(2)} mR/hr (${rtActivityCi} Ci)`,
          secondaryMetric: `Safe ≥ ${rtCalculations.safeDistanceMeters.toFixed(1)} m`,
          status: rtCalculations.isHazardous ? 'fail' : 'pass',
          thicknessMm: rtShieldThicknessMm,
          intensity01: Math.min(1, rtActivityCi / 100),
        };
      case 'exp-vt-optics-lab':
        return {
          primaryMetric: `${vtDistanceInches}" / ${vtAngleDegrees}° / ${vtIlluminationLux} lx`,
          secondaryMetric: vtCompliance.isAllPass ? 'Sec V Compliant' : 'Optics Breach',
          status: vtCompliance.isAllPass ? 'pass' : 'fail',
          angleDeg: vtAngleDegrees,
          intensity01: Math.min(1, vtIlluminationLux / 1500),
        };
      case 'exp-materials-phase-lab':
        return {
          primaryMetric: `${matTempC}°C · ${matCarbonPct.toFixed(2)}% C`,
          secondaryMetric: matPhaseInfo.lattice,
          status: matPhaseInfo.isPwhtZone ? 'pass' : 'warn',
          intensity01: Math.min(1, matTempC / 1100),
        };
      case 'exp-paut-beam-steering':
        return {
          primaryMetric: `Steer ${pautSteerAngle}° · Delay ${pautCalculations.maxDelayNs} ns`,
          secondaryMetric: `${pautElementCount} El · F=${pautFocalDepthMm} mm`,
          status: 'pass',
          angleDeg: Math.abs(pautSteerAngle) + 30,
          thicknessMm: pautFocalDepthMm,
          intensity01: 0.9,
        };
      case 'exp-tofd-diffraction-lab':
        return {
          primaryMetric: `PCS ${tofdPcsMm} mm · Δt_tip=${(tofdCalculations.tLowerTipUs - tofdCalculations.tUpperTipUs).toFixed(2)} µs`,
          secondaryMetric: `Depth ${tofdCalculations.calculatedDepthMm.toFixed(1)} mm`,
          status: 'pass',
          thicknessMm: tofdPlateThicknessMm,
          intensity01: 0.85,
        };
      case 'exp-welding-flaw-evaluator':
        return {
          primaryMetric: `${weldFlawType} (${weldFlawLengthMm.toFixed(1)} mm)`,
          secondaryMetric: weldEvaluation.standardClause,
          status: weldEvaluation.isAccepted ? 'pass' : 'fail',
          thicknessMm: weldThicknessMm,
          intensity01: weldEvaluation.isAccepted ? 0.55 : 0.95,
        };
      case 'exp-ae-kaiser-felicity':
        return {
          primaryMetric: `FR=${aeCalculations.felicityRatio.toFixed(2)} · Hits=${aeCalculations.cumulativeHits}`,
          secondaryMetric: aeCalculations.felicityRatio >= 1 ? 'Kaiser Sound' : 'Felicity Active',
          status: aeCalculations.felicityRatio >= 1 ? 'pass' : 'fail',
          intensity01: Math.min(1, aeCurrentLoadKn / Math.max(1, aePreviousMaxLoadKn)),
        };
      case 'exp-lt-vacuum-leak':
        return {
          primaryMetric: `Q=${ltCalculations.actualLeakRate.toExponential(2)} mbar·L/s`,
          secondaryMetric: ltCalculations.isMolecularFlow ? 'Molecular Flow' : 'Viscous Flow',
          status: ltCalculations.isAcceptable ? 'pass' : 'fail',
          intensity01: ltCalculations.isAcceptable ? 0.5 : 0.92,
        };
      case 'exp-irt-blackbody-emissivity':
        return {
          primaryMetric: `λ=${irtCalculations.lambdaMaxUm.toFixed(2)} µm · ε=${irtEmissivity.toFixed(2)}`,
          secondaryMetric: `ΔErr=±${irtCalculations.measurementErrorC.toFixed(1)}°C`,
          status: irtCalculations.measurementErrorC > 15 ? 'warn' : 'pass',
          intensity01: Math.min(1, irtObjectTempC / 200),
        };
      case 'exp-irt-electrical-hotspot':
        return {
          primaryMetric: `ΔT=+${irtHotspotSeverity.deltaTC.toFixed(1)}°C (${irtHotspotSeverity.severityLevel})`,
          secondaryMetric: irtHotspotSeverity.standardCodeCitation,
          status:
            irtHotspotSeverity.severityLevel === 'normal' || irtHotspotSeverity.severityLevel === 'advisory'
              ? 'pass'
              : irtHotspotSeverity.severityLevel === 'intermediate'
              ? 'warn'
              : 'fail',
          intensity01: Math.min(1, Math.max(0.2, irtHotspotSeverity.deltaTC / 60)),
        };
      default:
        return {
          primaryMetric: 'ET Vector / Skin Depth',
          secondaryMetric: 'ASME Sec V Art 8',
          status: 'pass',
          intensity01: 0.8,
        };
    }
  }, [
    experimentId,
    utCalculations,
    utIncidentAngle,
    utPlateThickness,
    ptCalculations,
    ptDwellMin,
    ptOverWashSim,
    ptCyclePct,
    mtCalculations,
    mtCurrentMode,
    mtCrackAngle,
    rtCalculations,
    rtActivityCi,
    rtShieldThicknessMm,
    vtDistanceInches,
    vtAngleDegrees,
    vtIlluminationLux,
    vtCompliance,
    matTempC,
    matCarbonPct,
    matPhaseInfo,
    pautSteerAngle,
    pautCalculations,
    pautElementCount,
    pautFocalDepthMm,
    tofdPcsMm,
    tofdCalculations,
    tofdPlateThicknessMm,
    weldFlawType,
    weldFlawLengthMm,
    weldEvaluation,
    weldThicknessMm,
    aeCalculations,
    aeCurrentLoadKn,
    aePreviousMaxLoadKn,
    ltCalculations,
    irtCalculations,
    irtEmissivity,
    irtObjectTempC,
    irtHotspotSeverity,
  ]);

  return (
    <div
      data-testid={`simulator-${experimentId}`}
      className="bg-[#080b1f] border-2 border-amber-500/40 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-6 animate-fadeIn text-slate-100 my-6"
    >
      <div className="flex items-center justify-between pb-3 border-b border-[#1c2452]">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-xl bg-amber-500/20 text-amber-400">
            <Zap className="w-5 h-5" />
          </span>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 block font-mono">
              {scope === 'full'
                ? (isAr ? 'المعمل التفاعلي الشامل (3D/4D/AR)' : 'Full Interactive Virtual Laboratory')
                : (isAr ? 'توضيح تفاعلي لموضوع الصفحة' : 'Page Topic Interactive Illustration')}
            </span>
            <h4 className="text-sm sm:text-base font-black text-white">
              {scope !== 'full' && (lessonTitleAr || lessonTitleEn) ? (
                <span>{isAr ? (lessonTitleAr || lessonTitleEn) : (lessonTitleEn || lessonTitleAr)}</span>
              ) : (
                <>
                  {experimentId === 'exp-ut-snell-beam' && (isAr ? 'محاكاة انكسار الصوت وقانون سنيل (Snell’s Law Simulator)' : 'Snell’s Law & Sound Beam Simulator')}
                  {experimentId === 'exp-pt-capillary-lab' && (isAr ? 'محاكاة الخاصية الشعرية والضغط الشعري للصبغة' : 'Capillary Pressure & Flaw Penetration Lab')}
                  {experimentId === 'exp-mt-flux-leakage' && (isAr ? 'محاكاة خطوط تسرب الفيض المغناطيسي وتجمع الجسيمات' : 'Magnetic Flux Leakage & Yoke Field Simulator')}
                  {experimentId === 'exp-rt-shielding-lab' && (topicFocus === 'ug_iqi'
                    ? (isAr ? 'توضيح اللاحدة الهندسية (Ug) ومؤشرات الجودة (IQI)' : 'Geometric Unsharpness (Ug) & IQI Sensitivity')
                    : (isAr ? 'محاكاة قانون التربيع العكسي وتدريع الإشعاع (ALARA)' : 'Radiation Inverse Square & Shielding Simulator'))}
                  {experimentId === 'exp-et-skin-depth' && (isAr ? 'محاكاة عمق التغلغل القياسي للتيارات الدوامية (Skin Effect)' : 'Eddy Current Skin Depth Simulator')}
                  {experimentId === 'exp-vt-optics-lab' && (isAr ? 'محاكاة شروط وزوايا الفحص البصري (ASME Sec V Art 9)' : 'Visual Inspection Optics & Angle Verification')}
                  {experimentId === 'exp-materials-phase-lab' && (isAr ? 'مستكشف مخطط أطوار الحديد والكربون والمعالجة الحرارية' : 'Iron-Carbon Phase Diagram Explorer')}
                  {experimentId === 'exp-paut-beam-steering' && (isAr ? 'محاكاة التوجيه والتركيز الإلكتروني للمصفوفات الطورية (PAUT Delay Laws)' : 'PAUT Electronic Beam Steering & Delay Laws Lab')}
                  {experimentId === 'exp-tofd-diffraction-lab' && (isAr ? 'محاكاة حيود قمة الشق وتوليد إشارات TOFD (Tip Diffraction & Phase Inversion)' : 'TOFD Flaw Tip Diffraction & Phase Inversion Lab')}
                  {experimentId === 'exp-welding-flaw-evaluator' && (isAr ? 'المقيّم التفاعلي لعيوب اللحام وفق كودات ASME Sec VIII و ASME B31.3 و AWS D1.1' : 'Welding Flaw Evaluation Simulator (ASME & AWS Codes)')}
                  {experimentId === 'exp-ae-kaiser-felicity' && (isAr ? 'محاكاة تأثير كايزر وفيليسيتي ونسبة التحميل (Acoustic Emission Load Ratio)' : 'Acoustic Emission Kaiser & Felicity Ratio Lab')}
                  {experimentId === 'exp-lt-vacuum-leak' && (isAr ? 'محاكاة كاشف تسريب مطياف كتلة الهيليوم (HMSLD Vacuum Leak Rate)' : 'Helium Mass Spectrometer Leak Detection Lab')}
                  {experimentId === 'exp-irt-blackbody-emissivity' && (isAr ? 'محاكاة إشعاع الجسم الأسود وقانون ستيفان-بولتزمان (Stefan-Boltzmann Emissivity)' : 'Stefan-Boltzmann Emissivity & Radiation Physics Lab')}
                  {experimentId === 'exp-irt-electrical-hotspot' && (isAr ? 'مقيّم النقاط الساخنة بالقواطع الكهربائية وفروق الحرارة (ΔT Hotspot Evaluator)' : 'Electrical Hotspot & Delta-T Severity Evaluator (NFPA 70B)')}
                  {isEddyCurrentSubExperimentId(experimentId) && (isAr ? EDDY_CURRENT_SUB_EXPERIMENT_TITLES[experimentId].ar : EDDY_CURRENT_SUB_EXPERIMENT_TITLES[experimentId].en)}
                </>
              )}
            </h4>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{isAr ? 'محاكاة حية' : 'Live Interactive'}</span>
        </span>
      </div>

      {/* ========================================================================= */}
      {/* 1. RENDER: UT SNELL'S LAW SIMULATOR */}
      {/* ========================================================================= */}
      {experimentId === 'exp-ut-snell-beam' && (
        <div className="space-y-6">
          <div className={`grid gap-4 ${topicFocus === 'critical_angles' || topicFocus === 'wave_modes' ? 'sm:grid-cols-1' : 'sm:grid-cols-2'}`}>
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">
                  {isAr ? 'زاوية السقوط في الإسفين (Incident Angle):' : 'Incident Wedge Angle:'}
                </label>
                <span className="font-mono text-amber-400 font-bold">{utIncidentAngle}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={70}
                value={utIncidentAngle}
                onChange={(e) => setUtIncidentAngle(parseInt(e.target.value) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0° (طولي مستقيم)</span>
                <span>الحرجة الأولى ({utCalculations.firstCritAngle.toFixed(1)}°)</span>
                <span>الحرجة الثانية ({utCalculations.secondCritAngle.toFixed(1)}°)</span>
              </div>
            </div>

            {topicFocus !== 'critical_angles' && topicFocus !== 'wave_modes' && (
              <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
                <div className="flex justify-between text-xs">
                  <label className="font-bold text-slate-200">
                    {isAr ? 'سماكة قطعة الفولاذ (Plate Thickness):' : 'Steel Plate Thickness:'}
                  </label>
                  <span className="font-mono text-sky-400 font-bold">{utPlateThickness} mm</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  value={utPlateThickness}
                  onChange={(e) => setUtPlateThickness(parseInt(e.target.value) || 25)}
                  className="w-full accent-sky-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>10 mm (رقيقة)</span>
                  <span>25 mm (متوسطة)</span>
                  <span>50 mm (ثقيلة)</span>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Visual Canvas / SVG diagram */}
          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-4 text-center overflow-hidden">
            {(() => {
              const incStartX = 180 - Math.tan((utIncidentAngle * Math.PI) / 180) * 80;
              const shearEndX = 180 + Math.tan((utCalculations.shearAngleDeg * Math.PI) / 180) * 110;
              const skipEndX = 180 + Math.tan((utCalculations.shearAngleDeg * Math.PI) / 180) * 220;
              const longEndX = 180 + Math.tan((utCalculations.longAngleDeg * Math.PI) / 180) * 110;
              const incDx = 180 - incStartX;
              const shearDx = shearEndX - 180;
              const skipDx = skipEndX - shearEndX;
              const longDx = longEndX - 180;

              return (
                <svg
                  viewBox="0 0 500 240"
                  className="w-full max-h-64 mx-auto"
                  role="img"
                  aria-label={
                    isAr
                      ? 'رسم تفاعلي متحرك لانكسار الأشعة فوق الصوتية عبر الحد الفاصل بين الإسفين والفولاذ'
                      : 'Animated ultrasonic beam refraction diagram across wedge-to-steel material interface'
                  }
                >
                  <defs>
                    <linearGradient id="utIncidentBeamGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.06" />
                    </linearGradient>
                    <linearGradient id="utShearBeamGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.26" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.06" />
                    </linearGradient>
                  </defs>

                  {/* Perspex Wedge */}
                  <polygon points="50,20 180,20 180,100 50,100" fill="#1e2954" stroke="#3b82f6" strokeWidth="1.5" />
                  <text x="62" y="42" fill="#93c5fd" fontSize="10.5" fontWeight="bold">
                    {isAr ? 'إسفين البلكسيجلاس (2700 m/s)' : 'Perspex Wedge (2700 m/s)'}
                  </text>

                  {/* Steel Workpiece */}
                  <rect x="20" y="100" width="460" height="110" fill="#111827" stroke="#475569" strokeWidth="2" />
                  <text x="30" y="125" fill="#94a3b8" fontSize="10.5" fontWeight="bold">
                    {isAr ? 'قطعة الفولاذ (الصلب الكربوني)' : 'Carbon Steel Workpiece'}
                  </text>
                  <text x="30" y="143" fill="#64748b" fontSize="10">
                    {isAr ? `سماكة القطعة: ${utPlateThickness} mm` : `Thickness: ${utPlateThickness} mm`}
                  </text>

                  {/* Normal Reference Line at Material Interface */}
                  <line x1="180" y1="20" x2="180" y2="210" stroke="#475569" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />

                  {/* Material Interface Boundary Line */}
                  <line x1="20" y1="100" x2="480" y2="100" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 2" />
                  <text x="292" y="94" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">
                    {isAr ? 'الحد الفاصل (Material Interface)' : 'Material Interface (Couplant)'}
                  </text>

                  {/* Incident Sound Beam Cone & CSS-Animated Wave Ray in Wedge */}
                  <polygon
                    points={`${incStartX - 6},20 ${incStartX + 6},20 189,100 171,100`}
                    fill="url(#utIncidentBeamGrad)"
                    className="ut-beam-cone-pulse"
                  />
                  <line
                    x1={incStartX}
                    y1="20"
                    x2="180"
                    y2="100"
                    stroke="#f59e0b"
                    strokeWidth="4.5"
                    strokeOpacity="0.28"
                  />
                  <line
                    x1={incStartX}
                    y1="20"
                    x2="180"
                    y2="100"
                    stroke="#fbbf24"
                    strokeWidth="2.8"
                    strokeDasharray="10 6"
                    className="ut-beam-flow"
                  />
                  {/* Traveling Incident Wave Packets */}
                  <circle
                    cx={incStartX}
                    cy="20"
                    r="3.5"
                    fill="#fef08a"
                    className="ut-wave-packet"
                    style={
                      {
                        '--beam-dx': `${incDx.toFixed(1)}px`,
                        '--beam-dy': '80px',
                        '--beam-duration': '1.05s',
                        '--beam-delay': '0s',
                      } as React.CSSProperties
                    }
                  />
                  <circle
                    cx={incStartX}
                    cy="20"
                    r="2.8"
                    fill="#fbbf24"
                    className="ut-wave-packet"
                    style={
                      {
                        '--beam-dx': `${incDx.toFixed(1)}px`,
                        '--beam-dy': '80px',
                        '--beam-duration': '1.05s',
                        '--beam-delay': '0.52s',
                      } as React.CSSProperties
                    }
                  />

                  {/* Acoustic Refraction / Mode-Conversion Ripple at Material Interface */}
                  <circle
                    cx="180"
                    cy="100"
                    r="7"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="1.6"
                    className="ut-interface-ripple"
                  />
                  <circle
                    cx="180"
                    cy="100"
                    r="7"
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth="1.4"
                    className="ut-interface-ripple-delayed"
                  />
                  <circle cx="180" cy="100" r="4.2" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1" />

                  {/* Refracted Shear Wave Beam + Reflected Skip */}
                  {utCalculations.hasShearWave ? (
                    <>
                      <polygon
                        points={`174,100 186,100 ${shearEndX + 12},210 ${shearEndX - 12},210`}
                        fill="url(#utShearBeamGrad)"
                        className="ut-beam-cone-pulse"
                      />
                      <line
                        x1="180"
                        y1="100"
                        x2={shearEndX}
                        y2="210"
                        stroke="#0284c7"
                        strokeWidth="5"
                        strokeOpacity="0.28"
                      />
                      <line
                        x1="180"
                        y1="100"
                        x2={shearEndX}
                        y2="210"
                        stroke="#38bdf8"
                        strokeWidth="2.8"
                        strokeDasharray="10 6"
                        className="ut-beam-flow"
                      />
                      {/* Traveling Shear Wave Packets (Leg 1) */}
                      <circle
                        cx="180"
                        cy="100"
                        r="3.5"
                        fill="#bae6fd"
                        className="ut-wave-packet"
                        style={
                          {
                            '--beam-dx': `${shearDx.toFixed(1)}px`,
                            '--beam-dy': '110px',
                            '--beam-duration': '1.35s',
                            '--beam-delay': '0.2s',
                          } as React.CSSProperties
                        }
                      />
                      <circle
                        cx="180"
                        cy="100"
                        r="2.8"
                        fill="#38bdf8"
                        className="ut-wave-packet"
                        style={
                          {
                            '--beam-dx': `${shearDx.toFixed(1)}px`,
                            '--beam-dy': '110px',
                            '--beam-duration': '1.35s',
                            '--beam-delay': '0.88s',
                          } as React.CSSProperties
                        }
                      />

                      {/* Backwall Bounce Ripple */}
                      <circle
                        cx={shearEndX}
                        cy="210"
                        r="6"
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="1.4"
                        className="ut-interface-ripple"
                      />
                      <circle cx={shearEndX} cy="210" r="3" fill="#38bdf8" />

                      {/* Reflected Skip from Backwall (Leg 2) */}
                      <line
                        x1={shearEndX}
                        y1="210"
                        x2={skipEndX}
                        y2="100"
                        stroke="#38bdf8"
                        strokeWidth="2.2"
                        strokeDasharray="10 6"
                        className="ut-beam-flow-delayed"
                      />
                      <circle
                        cx={shearEndX}
                        cy="210"
                        r="2.8"
                        fill="#7dd3fc"
                        className="ut-wave-packet"
                        style={
                          {
                            '--beam-dx': `${skipDx.toFixed(1)}px`,
                            '--beam-dy': '-110px',
                            '--beam-duration': '1.35s',
                            '--beam-delay': '0.55s',
                          } as React.CSSProperties
                        }
                      />

                      <text
                        x={Math.min(395, 196 + Math.tan((utCalculations.shearAngleDeg * Math.PI) / 180) * 50)}
                        y="162"
                        fill="#38bdf8"
                        fontSize="10.5"
                        fontWeight="bold"
                      >
                        {isAr ? `موجة القص: ${utCalculations.shearAngleDeg.toFixed(1)}°` : `Shear: ${utCalculations.shearAngleDeg.toFixed(1)}°`}
                      </text>
                    </>
                  ) : (
                    <>
                      {/* Surface Rayleigh Creep Wave when exceeding 2nd Critical Angle */}
                      <line
                        x1="180"
                        y1="100"
                        x2="465"
                        y2="100"
                        stroke="#22d3ee"
                        strokeWidth="3.2"
                        strokeDasharray="10 6"
                        className="ut-beam-flow-fast"
                      />
                      <circle
                        cx="180"
                        cy="100"
                        r="3.2"
                        fill="#67e8f9"
                        className="ut-wave-packet"
                        style={
                          {
                            '--beam-dx': '280px',
                            '--beam-dy': '0px',
                            '--beam-duration': '1.1s',
                            '--beam-delay': '0s',
                          } as React.CSSProperties
                        }
                      />
                      <text x="275" y="122" fill="#22d3ee" fontSize="10.5" fontWeight="bold">
                        {isAr ? 'موجة ريليه سطحية (Rayleigh)' : 'Surface Rayleigh Wave'}
                      </text>
                    </>
                  )}

                  {/* Refracted Longitudinal Wave Beam (if below 1st critical, faster 5920 m/s) */}
                  {utCalculations.hasLongWave && (
                    <>
                      <line
                        x1="180"
                        y1="100"
                        x2={longEndX}
                        y2="210"
                        stroke="#f43f5e"
                        strokeWidth="2.2"
                        strokeDasharray="10 6"
                        className="ut-beam-flow-fast"
                      />
                      <circle
                        cx="180"
                        cy="100"
                        r="3"
                        fill="#fda4af"
                        className="ut-wave-packet"
                        style={
                          {
                            '--beam-dx': `${longDx.toFixed(1)}px`,
                            '--beam-dy': '110px',
                            '--beam-duration': '0.82s',
                            '--beam-delay': '0.1s',
                          } as React.CSSProperties
                        }
                      />
                      <text
                        x={Math.min(395, 206 + Math.tan((utCalculations.longAngleDeg * Math.PI) / 180) * 32)}
                        y="130"
                        fill="#fb7185"
                        fontSize="10"
                        fontWeight="bold"
                      >
                        {isAr ? `موجة طولية: ${utCalculations.longAngleDeg.toFixed(1)}°` : `Long.: ${utCalculations.longAngleDeg.toFixed(1)}°`}
                      </text>
                    </>
                  )}
                </svg>
              );
            })()}
          </div>

          {/* Calculations Summary Card */}
          <div className="p-4 rounded-2xl bg-[#0d112e] border border-[#232c66] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-slate-300">
                {isAr ? 'حالة الحزمة الصوتية:' : 'Sound Mode:'}{' '}
                <strong className="text-amber-300">{isAr ? utCalculations.modeDescriptionAr : utCalculations.modeDescriptionEn}</strong>
              </span>
              <span className="font-mono text-sky-400 font-bold">
                Skip Distance: {utCalculations.skipDistance.toFixed(1)} mm
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px] font-mono border-t border-[#1a2150]">
              <div className="text-slate-400">زاوية السقوط: <span className="text-white">{utIncidentAngle}°</span></div>
              <div className="text-slate-400">انكسار القص: <span className="text-sky-300">{utCalculations.shearAngleDeg.toFixed(1)}°</span></div>
              <div className="text-slate-400">نصف القفزة (½ Skip): <span className="text-amber-300">{utCalculations.halfSkip.toFixed(1)} mm</span></div>
              <div className="text-slate-400">مسار الصوت (Full Path): <span className="text-emerald-300">{utCalculations.soundPathFull.toFixed(1)} mm</span></div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. RENDER: PT CAPILLARY LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-pt-capillary-lab' && (
        <div className="space-y-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topicFocus !== 'capillary' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                <label className="text-xs font-bold text-slate-200 block">
                  {isAr ? 'نظام الصبغة والطراز:' : 'PT System & Method:'}
                </label>
                <select
                  value={ptSystemType}
                  onChange={(e) => setPtSystemType(e.target.value as PtSystemKind)}
                  className="w-full bg-[#141a45] border border-[#253278] text-purple-300 text-xs rounded-lg p-2 font-bold cursor-pointer"
                >
                  <option value="type1_fluorescent_method_d">Type I Fluorescent (Method D)</option>
                  <option value="type1_water_method_a">Type I Water-Washable (Method A)</option>
                  <option value="type2_visible_solvent_c">Type II Visible Red (Method C)</option>
                </select>
              </div>
            )}

            {topicFocus !== 'capillary' && topicFocus !== 'process_cycle' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                <label className="text-xs font-bold text-slate-200 block">
                  {isAr ? 'مادة العينة:' : 'Specimen Alloy:'}
                </label>
                <select
                  value={ptAlloyGroup}
                  onChange={(e) => setPtAlloyGroup(e.target.value as 'carbon_steel' | 'austenitic_ss_nickel')}
                  className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-lg p-2 font-bold cursor-pointer"
                >
                  <option value="austenitic_ss_nickel">Austenitic SS / Nickel (≤250 ppm)</option>
                  <option value="carbon_steel">Carbon / Low-Alloy Steel</option>
                </select>
              </div>
            )}

            {topicFocus !== 'capillary' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs text-rose-300 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    data-testid="pt-lab-overwash-checkbox"
                    checked={ptOverWashSim}
                    onChange={(e) => setPtOverWashSim(e.target.checked)}
                    className="accent-rose-500"
                  />
                  <span>{isAr ? 'محاكاة الغسيل الجائر بالرش المباشر' : 'Simulate Direct-Spray Over-Wash'}</span>
                </label>
              </div>
            )}

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">
                  {isAr ? 'عرض فتحة الشق (Flaw Aperture):' : 'Crack Width (W):'}
                </label>
                <span className="font-mono text-rose-400 font-bold">{ptFlawWidthUm} µm</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={20}
                step={0.5}
                value={ptFlawWidthUm}
                onChange={(e) => setPtFlawWidthUm(parseFloat(e.target.value) || 4)}
                className="w-full accent-rose-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0.5 µm (شرخ شعري)</span>
                <span>20 µm (شق عريض)</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">
                  {isAr ? 'زاوية التلامس والترطيب (θ):' : 'Contact Angle (θ):'}
                </label>
                <span className="font-mono text-amber-400 font-bold">{ptContactAngle}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                value={ptContactAngle}
                onChange={(e) => setPtContactAngle(parseInt(e.target.value, 10) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0° (ترطيب مثالي)</span>
                <span>60° (سطح ملوث)</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">
                  {isAr ? 'اللزوجة والتوتر السطحي:' : 'Viscosity / Tension:'}
                </label>
                <span className="font-mono text-sky-400 font-bold">{ptViscosity} cSt · {ptSurfaceTension} mN/m</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                step={1}
                value={ptViscosity}
                onChange={(e) => setPtViscosity(parseInt(e.target.value, 10) || 15)}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>5 cSt (سريع جداً)</span>
                <span>40 cSt (ثقيل)</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'حرارة سطح المعدن:' : 'Surface Temp:'}</label>
                <span className="font-mono text-purple-300 font-bold">{ptSurfaceTempC}°C</span>
              </div>
              <input
                type="range"
                min={5}
                max={65}
                value={ptSurfaceTempC}
                onChange={(e) => setPtSurfaceTempC(parseInt(e.target.value, 10) || 26)}
                className="w-full accent-purple-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'زمن المكوث (Dwell):' : 'Dwell Time:'}</label>
                <span className="font-mono text-emerald-400 font-bold">{ptDwellMin} min</span>
              </div>
              <input
                type="range"
                min={3}
                max={35}
                value={ptDwellMin}
                onChange={(e) => setPtDwellMin(parseInt(e.target.value, 10) || 15)}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            {topicFocus !== 'capillary' && topicFocus !== 'process_cycle' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label className="font-bold text-slate-200">{isAr ? 'شوائب الهالوجين/الكبريت:' : 'Halogens / Sulfur:'}</label>
                  <span className="font-mono text-amber-300 font-bold">{ptHalogenPpm} ppm</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={550}
                  step={10}
                  value={ptHalogenPpm}
                  onChange={(e) => setPtHalogenPpm(parseInt(e.target.value, 10) || 90)}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-2xl bg-[#140b18] border border-[#3b1735]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'الضغط الشعري المتولد (ΔP):' : 'Capillary Suction Pressure:'}</span>
              <span className="text-2xl font-black text-rose-400 font-mono">{ptCalculations.pressureKPa.toFixed(1)} kPa</span>
              <span className="text-[10px] text-slate-500 block">({ptCalculations.pressureAtm.toFixed(2)} ضغط جوي)</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#140b18] border border-[#3b1735]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'أدنى زمن مكوث موصى به:' : 'Min Required Dwell Time:'}</span>
              <span className="text-2xl font-black text-amber-400 font-mono">{ptCalculations.minDwellMins} mins</span>
              <span className="text-[10px] text-slate-500 block">{isAr ? 'طبقاً لـ ASME Sec V' : 'Per ASME Sec V'}</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#140b18] border border-[#3b1735]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'حالة الجاهزية والامتثال:' : 'Capillary Status:'}</span>
              <span className={`text-base font-bold ${ptCalculations.isCompliant ? 'text-emerald-400' : 'text-rose-400'}`}>
                {ptCalculations.isCompliant ? (isAr ? '✓ ترطيب ممتاز وتغلغل سريع' : '✓ Excellent Wetting') : (isAr ? '✕ ترطيب بطيء أو حرارة مخالفة' : '✕ Poor Wetting / Temp Violation')}
              </span>
            </div>
          </div>

          {/* PT Stage Scrubber Bar */}
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="pt-lab-play-btn"
                  onClick={() => setPtIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-purple-500 hover:bg-purple-400 text-white font-black text-xs px-3 py-1.5 cursor-pointer"
                >
                  {ptIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{ptIsPlaying ? (isAr ? 'إيقاف' : 'Pause') : (isAr ? 'تشغيل مراحل PT' : 'Play PT Steps')}</span>
                </button>
                <span className="text-xs font-mono text-purple-300 font-bold tabular-nums">{ptCyclePct}%</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { pct: 6, ar: 'تنظيف أولي', en: 'Pre-Clean' },
                  { pct: 34, ar: 'تغلغل شعري', en: 'Capillary Dwell' },
                  { pct: 58, ar: 'إزالة الفائض', en: 'Excess Wash' },
                  { pct: 88, ar: 'المظهر والنزف', en: 'Developer Bleed' },
                ].map((stage) => (
                  <button
                    key={stage.pct}
                    type="button"
                    data-testid={`pt-lab-stage-${stage.pct}`}
                    onClick={() => {
                      setPtIsPlaying(false);
                      setPtCyclePct(stage.pct);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                      Math.abs(ptCyclePct - stage.pct) <= 8
                        ? 'bg-purple-500/25 border-purple-400 text-purple-200'
                        : 'bg-[#0e1233] border-[#253278] text-slate-300 hover:border-purple-400/60'
                    }`}
                  >
                    {isAr ? stage.ar : stage.en}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="range"
              aria-label={isAr ? 'شريط مراحل فحص السائل النافذ' : 'PT Process Timeline'}
              data-testid="pt-lab-cycle-slider"
              min={0}
              max={100}
              step={1}
              value={ptCyclePct}
              onChange={(e) => {
                setPtIsPlaying(false);
                setPtCyclePct(Number(e.target.value));
              }}
              className="w-full accent-purple-400 cursor-pointer"
            />
          </div>

          {/* Inside the Surface Crack Physics Inspector */}
          <PtInsideCrackInspectorPanel
            language={language}
            systemType={ptSystemType}
            alloyGroup={ptAlloyGroup}
            flawWidthUm={ptFlawWidthUm}
            contactAngleDeg={ptContactAngle}
            surfaceTensionMnM={ptSurfaceTension}
            viscosityCst={ptViscosity}
            surfaceTempC={ptSurfaceTempC}
            dwellTimeMin={ptDwellMin}
            halogenSulfurPpm={ptHalogenPpm}
            lightLevel={ptSystemType === 'type2_visible_solvent_c' ? 1200 : 1550}
            overWashSimulated={ptOverWashSim}
            cycleProgress01={ptCyclePct / 100}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. RENDER: MT FLUX LEAKAGE LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-mt-flux-leakage' && (
        <div className="space-y-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topicFocus !== 'flux_angle' && topicFocus !== 'demag' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-2">
                <label className="text-xs font-bold text-slate-200 block">
                  {isAr ? 'نوع تيار الحاضنة:' : 'Yoke Current Mode:'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="mt-lab-ac-btn"
                    onClick={() => { setMtCurrentMode('AC'); setMtYokeLiftKg(5.4); }}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mtCurrentMode === 'AC' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-[#151a44] text-slate-300'
                    }`}
                  >
                    AC (سطحي 1.5mm)
                  </button>
                  <button
                    type="button"
                    data-testid="mt-lab-dc-btn"
                    onClick={() => { setMtCurrentMode('DC'); setMtYokeLiftKg(19.2); }}
                    className={`py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                      mtCurrentMode === 'DC' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-[#151a44] text-slate-300'
                    }`}
                  >
                    DC (أعماق 6mm)
                  </button>
                </div>
              </div>
            )}

            {topicFocus !== 'ac_dc_yoke' && topicFocus !== 'demag' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-2">
                <div className="flex justify-between text-xs">
                  <label className="font-bold text-slate-200">
                    {isAr ? 'زاوية الشق مع خطوط الفيض:' : 'Flaw Angle to Flux:'}
                  </label>
                  <span className="font-mono text-amber-400 font-bold">{mtCrackAngle}°</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={90}
                  value={mtCrackAngle}
                  onChange={(e) => setMtCrackAngle(parseInt(e.target.value, 10) || 0)}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>0° (موازٍ - معدوم)</span>
                  <span>90° (عمودي - أقصى حساسية)</span>
                </div>
              </div>
            )}

            {topicFocus !== 'flux_angle' && topicFocus !== 'demag' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-2">
                <div className="flex justify-between text-xs">
                  <label className="font-bold text-slate-200">
                    {isAr ? 'تباعد ساقي الحاضنة:' : 'Yoke Pole Spacing:'}
                  </label>
                  <span className="font-mono text-sky-400 font-bold">{mtYokeSpacingMm} mm</span>
                </div>
                <input
                  type="range"
                  min={75}
                  max={200}
                  value={mtYokeSpacingMm}
                  onChange={(e) => setMtYokeSpacingMm(parseInt(e.target.value, 10) || 130)}
                  className="w-full accent-sky-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>75 mm (فيض كثيف)</span>
                  <span>200 mm (فيض مشتت)</span>
                </div>
              </div>
            )}

            {topicFocus !== 'flux_angle' && topicFocus !== 'demag' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                <label className="text-xs font-bold text-slate-200 block">{isAr ? 'وسيط الجسيمات:' : 'Particle Media:'}</label>
                <select
                  value={mtMediaKind}
                  onChange={(e) => setMtMediaKind(e.target.value as 'wet_fluorescent' | 'dry_visible')}
                  className="w-full bg-[#141a45] border border-[#253278] text-pink-300 text-xs rounded-lg p-2 font-bold cursor-pointer"
                >
                  <option value="wet_fluorescent">Wet Fluorescent (UV-A 365 nm)</option>
                  <option value="dry_visible">Dry Contrast Powder (White Light)</option>
                </select>
              </div>
            )}

            {topicFocus !== 'flux_angle' && topicFocus !== 'ac_dc_yoke' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label className="font-bold text-slate-200">{isAr ? 'المغنطة المتبقية (Gauss):' : 'Residual Gauss:'}</label>
                  <span className="font-mono text-rose-300 font-bold">{mtResidualGauss.toFixed(1)} G</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.2}
                  value={mtResidualGauss}
                  onChange={(e) => setMtResidualGauss(parseFloat(e.target.value) || 0)}
                  className="w-full accent-rose-400 cursor-pointer"
                />
              </div>
            )}

            {topicFocus !== 'ac_dc_yoke' && (
              <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] flex items-center justify-between gap-2">
                <label className="flex items-center gap-2 text-xs text-emerald-300 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={mtTwoDirectionScan}
                    onChange={(e) => setMtTwoDirectionScan(e.target.checked)}
                    className="accent-emerald-400"
                  />
                  <span>{isAr ? 'مسح متعامد 0° + 90°' : '0° + 90° Orthogonal Scan'}</span>
                </label>
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#141208] border border-[#3b3211] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300">
                {isAr ? 'كفاءة تسرب الفيض المغناطيسي (MFL Efficiency):' : 'Flux Leakage Efficiency:'}
              </span>
              <span className="font-mono text-amber-400 font-black text-lg">
                {mtCalculations.leakageEfficiency.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-[#201d12] h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-amber-400 h-full rounded-full transition-all duration-300"
                style={{ width: `${mtCalculations.leakageEfficiency}%` }}
              />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-xs border-t border-[#26210f]">
              <div>
                <span className="text-slate-400 block text-[10px]">{isAr ? 'حالة الكشف عن العيب:' : 'Detectability:'}</span>
                <span className="font-bold text-white">{isAr ? mtCalculations.detectabilityStatusAr : mtCalculations.detectabilityStatusEn}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">{isAr ? 'عمق التغلغل الفعال:' : 'Effective Skin Depth:'}</span>
                <span className="font-bold text-sky-300 font-mono">~{mtCalculations.skinDepthMm} mm</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">{isAr ? 'قوة الرفع المطلوبة للكود:' : 'Req Lifting Weight:'}</span>
                <span className="font-bold text-emerald-300 font-mono">{mtCalculations.liftingPowerReqKg} kg ({mtCurrentMode === 'AC' ? '10 lb' : '40 lb'})</span>
              </div>
            </div>
          </div>

          {/* MT Stage Playback Bar */}
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="mt-lab-play-btn"
                  onClick={() => setMtIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-pink-500 hover:bg-pink-400 text-slate-950 font-black text-xs px-3 py-1.5 cursor-pointer"
                >
                  {mtIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{mtIsPlaying ? (isAr ? 'إيقاف' : 'Pause') : (isAr ? 'تشغيل مراحل MT' : 'Play MT Cycle')}</span>
                </button>
                <span className="text-xs font-mono text-pink-300 font-bold tabular-nums">{mtCyclePct}%</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { pct: 6, ar: 'قبل المغنطة', en: 'Unmagnetized' },
                  { pct: 28, ar: 'الفيض والنطاقات', en: 'Flux & MFL' },
                  { pct: 58, ar: 'تراكم الجزيئات', en: 'Particle Bridge' },
                  { pct: 88, ar: 'متعامد وإزالة مغنطة', en: 'Demag ≤3G' },
                ].map((stage) => (
                  <button
                    key={stage.pct}
                    type="button"
                    data-testid={`mt-lab-stage-${stage.pct}`}
                    onClick={() => {
                      setMtIsPlaying(false);
                      setMtCyclePct(stage.pct);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                      Math.abs(mtCyclePct - stage.pct) <= 8
                        ? 'bg-pink-500/25 border-pink-400 text-pink-200'
                        : 'bg-[#0e1233] border-[#253278] text-slate-300 hover:border-pink-400/60'
                    }`}
                  >
                    {isAr ? stage.ar : stage.en}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="range"
              aria-label={isAr ? 'شريط مراحل الفحص المغناطيسي' : 'MT Inspection Timeline'}
              data-testid="mt-lab-cycle-slider"
              min={0}
              max={100}
              step={1}
              value={mtCyclePct}
              onChange={(e) => {
                setMtIsPlaying(false);
                setMtCyclePct(Number(e.target.value));
              }}
              className="w-full accent-pink-400 cursor-pointer"
            />
          </div>

          {/* Inside the Steel Part Magnetic Physics Inspector */}
          <MtInsidePartInspectorPanel
            language={language}
            mode={mtCurrentMode === 'AC' ? 'ac_yoke' : 'dc_yoke'}
            crackAngleDeg={mtCrackAngle}
            yokeSpacingMm={mtYokeSpacingMm}
            yokeLiftKg={mtYokeLiftKg}
            twoDirectionScan={mtTwoDirectionScan}
            residualGauss={mtResidualGauss}
            uvaIntensityUwCm2={mtMediaKind === 'wet_fluorescent' ? 1450 : 0}
            mediaKind={mtMediaKind}
            cycleProgress01={mtCyclePct / 100}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. RENDER: RT INVERSE SQUARE & SHIELDING LAB OR Ug / IQI MICRO-SIM */}
      {/* ========================================================================= */}
      {experimentId === 'exp-rt-shielding-lab' && topicFocus === 'ug_iqi' && (
        <div className="space-y-5" data-testid="rt-ug-iqi-micro-sim">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'البؤرة الفعالة للمصدر F:' : 'Focal Spot Size F:'}</label>
                <span className="font-mono text-amber-300 font-bold">{rtFocalSpotMm.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                data-testid="rt-ug-focal-slider"
                min={0.5}
                max={5.0}
                step={0.1}
                value={rtFocalSpotMm}
                onChange={(e) => setRtFocalSpotMm(parseFloat(e.target.value) || 2.5)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'سمك العينة عن الفيلم d:' : 'Object-to-Film d:'}</label>
                <span className="font-mono text-sky-300 font-bold">{rtObjectThicknessMm} mm</span>
              </div>
              <input
                type="range"
                data-testid="rt-ug-thickness-slider"
                min={5}
                max={80}
                step={1}
                value={rtObjectThicknessMm}
                onChange={(e) => setRtObjectThicknessMm(parseInt(e.target.value, 10) || 20)}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'بعد المصدر عن الجسم D:' : 'Source-to-Object D:'}</label>
                <span className="font-mono text-emerald-300 font-bold">{rtSodMm} mm</span>
              </div>
              <input
                type="range"
                data-testid="rt-ug-sod-slider"
                min={150}
                max={1000}
                step={25}
                value={rtSodMm}
                onChange={(e) => setRtSodMm(parseInt(e.target.value, 10) || 500)}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 text-center">
            <div className={`p-4 rounded-2xl border ${rtUgMetrics.isUgCompliant ? 'bg-emerald-950/35 border-emerald-500/40' : 'bg-rose-950/35 border-rose-500/50'}`}>
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'اللاحدة الهندسية Ug = (F·d)/D' : 'Geometric Unsharpness Ug'}</span>
              <span className={`text-2xl font-black font-mono ${rtUgMetrics.isUgCompliant ? 'text-emerald-300' : 'text-rose-300'}`}>
                {rtUgMetrics.ugMm.toFixed(3)} mm
              </span>
              <span className="text-[10px] text-slate-400 block">
                {isAr ? `حد ASME الأقصى: ${rtUgMetrics.maxAsmeUgMm} mm` : `ASME Limit: <= ${rtUgMetrics.maxAsmeUgMm} mm`}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#0e1233] border border-[#1e2759]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'حزمة سلك مؤشر الجودة IQI' : 'Required Wire IQI'}</span>
              <span className="text-base font-black text-amber-300 font-mono">{rtUgMetrics.iqiWireSet}</span>
              <span className="text-[10px] text-slate-400 block">
                {isAr ? `حساسية السلك المطلوبة (2%): ${rtUgMetrics.requiredWireMm} mm` : `2% Wire Target: ${rtUgMetrics.requiredWireMm} mm`}
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#0e1233] border border-[#1e2759]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'قرار مطابقة الصورة' : 'Image Sharpness Verdict'}</span>
              <span className={`text-sm font-black ${rtUgMetrics.isUgCompliant ? 'text-emerald-400' : 'text-rose-400'}`}>
                {rtUgMetrics.isUgCompliant
                  ? (isAr ? '✓ وضوح هندسي مقبول بالكود' : '✓ Penumbra Within Code')
                  : (isAr ? '✕ ضبابية مرفوضة: أبعد المصدر D أو صغّر البؤرة F' : '✕ Unsharp: Increase D or Cut F')}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#1e2759] bg-[#06091a] p-3" dir="ltr">
            <svg viewBox="0 0 600 120" className="w-full h-28" role="img" aria-label={isAr ? 'تتبع أشعة الظل الجزئي Ug وقياس سلك IQI' : 'Geometric unsharpness penumbra ray tracing and IQI wire sensitivity'}>
              {(() => {
                const srcX = Math.max(40, 290 - rtSodMm * 0.24);
                const spotH = 6 + rtFocalSpotMm * 3.5;
                const objX = 390;
                const filmX = Math.min(545, objX + 30 + rtObjectThicknessMm * 1.4);
                const penumbraH = Math.min(34, Math.max(4, rtUgMetrics.ugMm * 38));
                return (
                  <>
                    {/* Focal Spot F */}
                    <line x1={srcX} y1={60 - spotH} x2={srcX} y2={60 + spotH} stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" className="sim-pulse-glow" />
                    <text x={srcX} y="16" fill="#fcd34d" fontSize="9.5" textAnchor="middle" fontFamily="monospace">F={rtFocalSpotMm.toFixed(1)}mm (D={rtSodMm}mm)</text>
                    {/* Specimen thickness d & IQI wire */}
                    <rect x={objX - 6} y="24" width="12" height="72" rx="2" fill="#334155" stroke="#64748b" />
                    <circle cx={objX} cy="56" r="4" fill="#38bdf8" />
                    {/* Penumbra rays */}
                    <line x1={srcX} y1={60 - spotH} x2={filmX} y2={60 + penumbraH} stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="1.4" className="sim-dash-flow" />
                    <line x1={srcX} y1={60 + spotH} x2={filmX} y2={60 - penumbraH} stroke="#f59e0b" strokeOpacity="0.65" strokeWidth="1.4" className="sim-dash-flow" />
                    {/* Film & Penumbra Blur Band */}
                    <rect x={filmX} y="18" width="10" height="84" rx="2" fill="#0f172a" stroke="#94a3b8" />
                    <rect x={filmX - 2} y={60 - penumbraH} width="14" height={penumbraH * 2} rx="2" fill={rtUgMetrics.isUgCompliant ? '#10b981' : '#f43f5e'} fillOpacity="0.65" className="sim-pulse-glow" />
                    <text x={filmX + 16} y="63" fill={rtUgMetrics.isUgCompliant ? '#6ee7b7' : '#fda4af'} fontSize="9.5" fontFamily="monospace">
                      Ug={rtUgMetrics.ugMm.toFixed(3)}mm
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      )}

      {experimentId === 'exp-rt-shielding-lab' && topicFocus === 'film_density' && (
        <div className="space-y-4" data-testid="rt-film-density-micro-sim">
          <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
            <div className="flex justify-between text-xs">
              <label className="font-bold text-slate-200">{isAr ? 'كمية التعريض الإشعاعي (Exposure mA·min / Ci·min):' : 'Film Exposure Dose (mA·min):'}</label>
              <span className="font-mono text-amber-300 font-bold">{rtExposureMas} mA·min</span>
            </div>
            <input
              type="range"
              min={4}
              max={42}
              step={1}
              value={rtExposureMas}
              onChange={(e) => setRtExposureMas(parseInt(e.target.value, 10) || 18)}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>
          {(() => {
            const estDensity = Math.min(4.6, Number((0.45 + rtExposureMas * 0.135).toFixed(2)));
            const inAsmeWindow = estDensity >= 1.8 && estDensity <= 4.0;
            return (
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#1e2759] bg-[#06091a] p-3" dir="ltr">
                  <svg viewBox="0 0 600 105" className="w-full h-24" role="img" aria-label={isAr ? 'منحنى الكثافة الضوئية H&D للفيلم' : 'Characteristic H&D radiographic film density curve'}>
                    {(() => {
                      const cx = 50 + ((rtExposureMas - 4) / 38) * 480;
                      const cy = 90 - (Math.min(4.6, estDensity) / 4.8) * 74;
                      const y40 = 90 - (4.0 / 4.8) * 74;
                      const y18 = 90 - (1.8 / 4.8) * 74;
                      return (
                        <>
                          <rect x="40" y={y40} width="510" height={y18 - y40} fill="#10b981" fillOpacity="0.14" />
                          <text x="546" y={y40 + 10} fill="#6ee7b7" fontSize="8.5" textAnchor="end" fontFamily="monospace">ASME 1.8–4.0 D Window</text>
                          <path d="M 50 86 Q 190 78 300 50 T 530 16" fill="none" stroke="#f59e0b" strokeWidth="2.4" className="sim-dash-flow" />
                          <line x1={cx} y1="14" x2={cx} y2="92" stroke="#38bdf8" strokeDasharray="3 2" />
                          <circle cx={cx} cy={cy} r="5.5" fill={inAsmeWindow ? '#34d399' : '#f43f5e'} stroke="#fff" strokeWidth="1.5" className="sim-pulse-glow" />
                          <rect x="556" y="28" width="28" height="46" rx="4" fill="#1e293b" stroke="#475569" />
                          <text x="570" y="56" fill={inAsmeWindow ? '#94a3b8' : '#f8fafc'} fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">B</text>
                        </>
                      );
                    })()}
                  </svg>
                </div>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className={`p-4 rounded-2xl border ${inAsmeWindow ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200' : 'bg-rose-950/35 border-rose-500/50 text-rose-200'}`}>
                    <span className="text-[11px] opacity-80 block mb-1">{isAr ? 'الكثافة الضوئية للفيلم (Optical Density D):' : 'Radiographic Film Optical Density (D):'}</span>
                    <span className="text-2xl font-black font-mono">D = {estDensity.toFixed(2)}</span>
                    <span className="block text-[11px] mt-1">
                      {inAsmeWindow
                        ? (isAr ? '✓ ضمن نطاق ASME Sec V (من 1.8 إلى 4.0 للمصادر الأحادية/جاما)' : '✓ Compliant with ASME Sec V Density Window (1.8–4.0)')
                        : estDensity < 1.8
                          ? (isAr ? '✕ فيلم باهت (Underexposed D < 1.8) — ضعف التباين، أعد التعريض' : '✕ Underexposed (D < 1.8) — poor contrast')
                          : (isAr ? '✕ تعتيم مفرط (Overexposed D > 4.0) — يتعذر اختراق ضوء الفانوس' : '✕ Overexposed (D > 4.0) — high density beyond illuminator rating')}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#0e1233] border border-[#1e2759] space-y-1.5">
                    <span className="font-bold text-amber-300 block">{isAr ? 'فحص علامة التشتت الخلفي "B" (Backscatter):' : 'Lead "B" Backscatter Artifact Rule:'}</span>
                    <p className="text-slate-300 leading-relaxed">
                      {isAr
                        ? 'وفق ASME V Art. 2: إذا ظهر حرف "B" فاتحاً (أقل كثافة) على الفيلم فهذا يثبت تشتتاً خلفياً مرفوضاً ويلزم تكثيف تدريع الرصاص خلف الكاسيت؛ أما ظهور "B" داكناً أو عدم ظهوره فمقبول.'
                        : 'Per ASME V Art. 2: A light image of lead letter "B" on a darker background indicates excessive backscatter and rejects the radiograph.'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {experimentId === 'exp-rt-shielding-lab' && topicFocus !== 'ug_iqi' && topicFocus !== 'film_density' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-4 gap-3">
            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-300">{isAr ? 'النشاطية (Curie):' : 'Activity (Ci):'}</label>
                <span className="font-mono text-emerald-400 font-bold">{rtActivityCi} Ci</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={rtActivityCi}
                onChange={(e) => setRtActivityCi(parseInt(e.target.value) || 50)}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-300">{isAr ? 'المسافة (Meters):' : 'Distance (m):'}</label>
                <span className="font-mono text-sky-400 font-bold">{rtDistanceMeters} m</span>
              </div>
              <input
                type="range"
                min={1}
                max={30}
                value={rtDistanceMeters}
                onChange={(e) => setRtDistanceMeters(parseInt(e.target.value) || 8)}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
              <label className="text-xs font-bold text-slate-300 block">{isAr ? 'مادة التدريع:' : 'Shield Material:'}</label>
              <select
                value={rtShieldMaterial}
                onChange={(e) => setRtShieldMaterial(e.target.value as any)}
                className="w-full bg-[#141b44] border border-[#2b3977] rounded-xl py-1 px-2 text-xs text-white"
              >
                <option value="None">{isAr ? 'بدون تدريع (هواء فقط)' : 'None (Air only)'}</option>
                <option value="Lead">{isAr ? 'رصاص (Lead - HVL 4.8mm)' : 'Lead (HVL 4.8mm)'}</option>
                <option value="Concrete">{isAr ? 'خرسانة (Concrete - HVL 43mm)' : 'Concrete (HVL 43mm)'}</option>
              </select>
            </div>

            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-300">{isAr ? 'سماكة الدرع:' : 'Shield Thickness:'}</label>
                <span className="font-mono text-amber-400 font-bold">{rtShieldThicknessMm} mm</span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                value={rtShieldThicknessMm}
                onChange={(e) => setRtShieldThicknessMm(parseInt(e.target.value) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 text-center">
            <div className={`p-4 rounded-2xl border ${
              rtCalculations.isHazardous ? 'bg-rose-950/40 border-rose-500/50' : 'bg-emerald-950/40 border-emerald-500/50'
            }`}>
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'الجرعة عند موقع المفتش:' : 'Inspector Exposure Rate:'}</span>
              <span className={`text-2xl font-black font-mono ${rtCalculations.isHazardous ? 'text-rose-400' : 'text-emerald-400'}`}>
                {rtCalculations.doseRateMrHr.toFixed(2)} mR/hr
              </span>
              <span className="text-[10px] text-slate-400 block">({rtCalculations.doseRateUSvHr.toFixed(1)} µSv/hr)</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#0b1c2b] border border-[#1b3d5c]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'نصف قطر حزام العزل الآمن (2 mR/hr):' : 'Safe Barricade Radius (2 mR/h):'}</span>
              <span className="text-2xl font-black text-amber-400 font-mono">{rtCalculations.safeDistanceMeters.toFixed(1)} meters</span>
              <span className="text-[10px] text-slate-400 block">{isAr ? 'مسافة وضع شريط التحذير' : 'Perimeter Warning Cordon'}</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#0b1c2b] border border-[#1b3d5c]">
              <span className="text-[11px] text-slate-400 block mb-1">{isAr ? 'حالة الأمان المهني:' : 'Occupational Safety:'}</span>
              <span className={`text-base font-bold ${rtCalculations.isHazardous ? 'text-rose-400' : 'text-emerald-400'}`}>
                {rtCalculations.isHazardous ? (isAr ? '⚠️ منطقة خطر (تتجاوز 2 mR/h)' : '⚠️ Radiation Hazard Zone') : (isAr ? '✓ منطقة آمنة للمشاة' : '✓ Safe Public Area')}
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-[#1e2759] bg-[#06091a] p-3" dir="ltr">
            <svg viewBox="0 0 600 96" className="w-full h-24" role="img" aria-label={isAr ? 'تدفق فوتونات جاما عبر الدرع وحزام العزل' : 'Gamma photon attenuation through shielding and 2 mR/hr cordon'}>
              <circle cx="58" cy="48" r="10" fill="#fbbf24" className="sim-pulse-glow" />
              <circle cx="58" cy="48" r="22" fill="none" stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity="0.55" />
              {rtShieldMaterial !== 'None' && rtShieldThicknessMm > 0 && (
                <rect
                  x="110"
                  y="16"
                  width={Math.max(6, rtShieldThicknessMm * 0.8)}
                  height="64"
                  rx="2"
                  fill={rtShieldMaterial === 'Lead' ? '#64748b' : '#78716c'}
                  stroke="#94a3b8"
                />
              )}
              {(() => {
                const posX = Math.min(540, 175 + rtDistanceMeters * 11.5);
                const cordonX = Math.min(555, Math.max(190, 175 + rtCalculations.safeDistanceMeters * 8.5));
                return (
                  <>
                    <line x1="70" y1="48" x2={posX} y2="48" stroke={rtCalculations.isHazardous ? '#fb7185' : '#34d399'} strokeWidth="2.5" className="rt-photon-beam-flow" />
                    <line x1={cordonX} y1="12" x2={cordonX} y2="84" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.8" />
                    <text x={cordonX} y="92" fill="#fcd34d" fontSize="8.5" textAnchor="middle" fontFamily="monospace">2 mR/hr Cordon ({rtCalculations.safeDistanceMeters.toFixed(1)}m)</text>
                    <circle cx={posX} cy="48" r="8" fill={rtCalculations.isHazardous ? '#f43f5e' : '#10b981'} stroke="#fff" strokeWidth="1.5" />
                    <text x={posX} y="24" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">{rtDistanceMeters}m · {rtCalculations.doseRateMrHr.toFixed(1)} mR/h</text>
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. RENDER: ET SKIN DEPTH MICRO-SIMULATOR (LESSON) OR CONSOLE (FULL) */}
      {/* ========================================================================= */}
      {experimentId === 'exp-et-skin-depth' && (
        <div>
          {scope === 'full' ? (
            <EddyCurrentDeviceConsole language={language} variant="compact" />
          ) : (
            <div data-testid="et-skin-depth-micro-sim" className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                  <label className="text-xs font-bold text-slate-200 block">
                    {isAr ? 'المعدن / السبيكة المختبرة:' : 'Conductive Specimen Alloy:'}
                  </label>
                  <select
                    data-testid="et-skin-alloy-select"
                    value={etSkinAlloyId}
                    onChange={(e) => setEtSkinAlloyId(e.target.value as any)}
                    className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-xl p-2 font-bold cursor-pointer"
                  >
                    <option value="al_2024">{isAr ? 'ألمنيوم 2024-T3 (32% IACS)' : 'Aluminum 2024-T3 (32% IACS)'}</option>
                    <option value="ss_316">{isAr ? 'فولاذ مقاوم للصدأ 316L (2.3% IACS)' : 'Stainless Steel 316L (2.3% IACS)'}</option>
                    <option value="inconel_600">{isAr ? 'إنكونيل 600 (1.7% IACS)' : 'Inconel 600 (1.7% IACS)'}</option>
                    <option value="carbon_steel">{isAr ? 'صلب كربوني (μr ≈ 70)' : 'Carbon Steel (μr ≈ 70)'}</option>
                  </select>
                </div>

                <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label htmlFor="et-skin-freq" className="font-bold text-slate-200">
                      {isAr ? 'تردد الفحص (f):' : 'Excitation Frequency (f):'}
                    </label>
                    <span className="font-mono text-emerald-300 font-bold">{etSkinFreqKhz} kHz</span>
                  </div>
                  <input
                    id="et-skin-freq"
                    data-testid="et-skin-freq-slider"
                    type="range"
                    min={1}
                    max={1000}
                    step={5}
                    value={etSkinFreqKhz}
                    onChange={(e) => setEtSkinFreqKhz(parseInt(e.target.value, 10) || 120)}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>1 kHz (عميق)</span>
                    <span>1000 kHz (سطحي)</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#050816] border border-[#1c2552] p-3.5 space-y-2" dir="ltr">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-emerald-300 font-bold">δ = 50 · √(ρ / (f · μr)) = {etSkinMetrics.deltaMm.toFixed(2)} mm</span>
                  <span className="text-sky-300 font-bold">3δ Effective = {etSkinMetrics.effectiveDepth3DeltaMm.toFixed(2)} mm</span>
                </div>
                <svg viewBox="0 0 380 152" className="w-full max-h-44" role="img" aria-label={isAr ? 'منحنى اضمحلال التيارات الدوامية مع العمق' : 'Eddy current exponential skin depth decay curve'}>
                  <rect x="36" y="20" width="91" height="112" fill="#10b981" fillOpacity="0.12" />
                  <rect x="127" y="20" width="183" height="112" fill="#38bdf8" fillOpacity="0.06" />
                  <line x1="36" y1="132" x2="360" y2="132" stroke="#475569" strokeWidth="1.5" />
                  <line x1="36" y1="18" x2="36" y2="132" stroke="#475569" strokeWidth="1.5" />
                  <line x1="127" y1="20" x2="127" y2="132" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" />
                  <line x1="310" y1="20" x2="310" y2="132" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="4 3" />
                  <path d={etSkinMetrics.curvePath} fill="none" stroke="#f59e0b" strokeWidth="2.8" className="sim-dash-flow" />
                  <circle cx="127" cy={132 - Math.exp(-1) * 102} r="4.5" fill="#10b981" stroke="#ecfdf5" strokeWidth="1.5" className="sim-pulse-glow" />
                  <text x="131" y="34" fill="#6ee7b7" fontSize="9.5" fontWeight="bold">1δ (36.8% J0)</text>
                  <text x="313" y="34" fill="#7dd3fc" fontSize="9.5" fontWeight="bold">3δ (5% J0)</text>
                  <text x="42" y="146" fill="#94a3b8" fontSize="9">0 mm (Surface)</text>
                  <text x="356" y="146" fill="#94a3b8" fontSize="9" textAnchor="end">Depth x →</text>
                </svg>
              </div>
            </div>
          )}
        </div>
      )}

      {isEddyCurrentSubExperimentId(experimentId) && (
        <EddyCurrentLessonSimulators experimentId={experimentId} language={language} topicFocus={topicFocus} />
      )}

      {/* ========================================================================= */}
      {/* 6. RENDER: VT OPTICS LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-vt-optics-lab' && (
        <div className="space-y-6">
          <div className={`grid gap-4 ${topicFocus === 'lighting_lux' ? 'sm:grid-cols-1' : topicFocus === 'optics_distance_angle' ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {topicFocus !== 'lighting_lux' && (
              <>
                <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
                  <div className="flex justify-between text-xs">
                    <label className="font-bold text-slate-200">{isAr ? 'المسافة عن السطح (Distance):' : 'Eye-to-Surface Distance:'}</label>
                    <span className="font-mono text-cyan-400 font-bold">{vtDistanceInches} in</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={36}
                    value={vtDistanceInches}
                    onChange={(e) => setVtDistanceInches(parseInt(e.target.value) || 18)}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>5 in</span>
                    <span>الحد الأقصى (24 in)</span>
                    <span>36 in</span>
                  </div>
                </div>

                <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
                  <div className="flex justify-between text-xs">
                    <label className="font-bold text-slate-200">{isAr ? 'زاوية الرؤية (Viewing Angle):' : 'Line-of-Sight Angle:'}</label>
                    <span className="font-mono text-amber-400 font-bold">{vtAngleDegrees}°</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={90}
                    value={vtAngleDegrees}
                    onChange={(e) => setVtAngleDegrees(parseInt(e.target.value) || 45)}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>الحد الأدنى (30°)</span>
                    <span>45°</span>
                    <span>90° (عمودي)</span>
                  </div>
                </div>
              </>
            )}

            {topicFocus !== 'optics_distance_angle' && (
              <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
                <div className="flex justify-between text-xs">
                  <label className="font-bold text-slate-200">{isAr ? 'شدة الإضاءة (Illumination):' : 'Light Intensity:'}</label>
                  <span className="font-mono text-emerald-400 font-bold">{vtIlluminationLux} Lux</span>
                </div>
                <input
                  type="range"
                  min={200}
                  max={2500}
                  value={vtIlluminationLux}
                  onChange={(e) => setVtIlluminationLux(parseInt(e.target.value) || 1250)}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>200 Lux</span>
                  <span>الحد الأدنى (1076 Lux)</span>
                  <span>2500 Lux</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-[#091a24] border border-[#1a394d] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className={`w-3 h-3 rounded-full ${vtCompliance.isAllPass ? 'bg-emerald-400 animate-ping' : 'bg-rose-400'}`} />
              <div>
                <span className="text-xs text-slate-300 block">
                  {isAr ? 'الامتثال لكود ASME Section V Article 9:' : 'ASME Sec V Article 9 Status:'}
                </span>
                <span className={`text-base font-black ${vtCompliance.isAllPass ? 'text-emerald-300' : 'text-rose-400'}`}>
                  {vtCompliance.isAllPass ? (isAr ? '✓ فحص متوافق ومعتمد قانونياً' : '✓ Full Code Compliance') : (isAr ? '✕ غير متوافق - يُلغى التفتيش' : '✕ Non-Compliant Inspection')}
                </span>
              </div>
            </div>

            <div className="flex gap-4 text-xs font-mono">
              {topicFocus !== 'lighting_lux' && (
                <>
                  <span className={vtCompliance.isDistCompliant ? 'text-emerald-400' : 'text-rose-400'}>
                    Distance: {vtCompliance.isDistCompliant ? 'PASS' : 'FAIL (>24")'}
                  </span>
                  <span className={vtCompliance.isAngleCompliant ? 'text-emerald-400' : 'text-rose-400'}>
                    Angle: {vtCompliance.isAngleCompliant ? 'PASS' : 'FAIL (<30°)'}
                  </span>
                </>
              )}
              {topicFocus !== 'optics_distance_angle' && (
                <span className={vtCompliance.isLightCompliant ? 'text-emerald-400' : 'text-rose-400'}>
                  Light: {vtCompliance.isLightCompliant ? 'PASS' : 'FAIL (<1076 Lux)'}
                </span>
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-[#1a394d] bg-[#06091a] p-3" dir="ltr">
            <svg viewBox="0 0 600 124" className="w-full h-28" role="img" aria-label={isAr ? 'هندسة زاوية الرؤية ومخروط الإضاءة للفحص البصري' : 'Visual testing line-of-sight angle & Lux illumination cone'}>
              <rect x="40" y="96" width="520" height="16" rx="3" fill="#334155" stroke="#475569" />
              <line x1="300" y1="96" x2="540" y2="96" stroke="#64748b" />
              {(() => {
                const rad = (vtAngleDegrees * Math.PI) / 180;
                const distPx = 30 + vtDistanceInches * 2.1;
                const eyeX = Math.max(85, 300 - Math.cos(rad) * distPx * 1.4);
                const eyeY = Math.max(18, 96 - Math.sin(rad) * distPx);
                const coneAlpha = Math.min(0.45, Math.max(0.08, vtIlluminationLux / 3200));
                return (
                  <>
                    {/* Light illumination cone */}
                    <polygon points={`${eyeX + 18},${eyeY} 265,96 335,96`} fill="#fde047" fillOpacity={coneAlpha} />
                    {/* Sight ray */}
                    <line x1={eyeX} y1={eyeY} x2="300" y2="96" stroke={vtCompliance.isAllPass ? '#34d399' : '#f43f5e'} strokeWidth="2.2" className="sim-dash-flow" />
                    {/* Inspector eye / borescope tip */}
                    <circle cx={eyeX} cy={eyeY} r="9" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" className="sim-pulse-glow" />
                    <circle cx={eyeX} cy={eyeY} r="3.5" fill="#38bdf8" />
                    {/* Angle arc */}
                    <path d={`M 255 96 A 45 45 0 0 1 ${300 - Math.cos(rad) * 45} ${96 - Math.sin(rad) * 45}`} fill="none" stroke="#fbbf24" strokeWidth="1.5" />
                    <text x="235" y="88" fill="#fde68a" fontSize="9.5" fontFamily="monospace">{vtAngleDegrees}° (≥30°)</text>
                    <text x="480" y="34" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
                      d={vtDistanceInches}&quot; · {vtIlluminationLux} Lux
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. RENDER: MATERIALS PHASE LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-materials-phase-lab' && topicFocus === 'ferrite_pmi' && (
        <div className="space-y-4" data-testid="materials-ferrite-pmi-micro-sim">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'مكافئ الكروم (Cr_eq = Cr + Mo + 1.5Si + 0.5Nb):' : 'Chromium Equivalent (Cr_eq):'}</label>
                <span className="font-mono text-amber-300 font-bold">{matCrEq.toFixed(1)}%</span>
              </div>
              <input type="range" min={16} max={28} step={0.5} value={matCrEq} onChange={(e) => setMatCrEq(parseFloat(e.target.value) || 21.5)} className="w-full accent-amber-400 cursor-pointer" />
            </div>
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'مكافئ النيكل (Ni_eq = Ni + 35C + 20N + 0.25Cu):' : 'Nickel Equivalent (Ni_eq):'}</label>
                <span className="font-mono text-sky-300 font-bold">{matNiEq.toFixed(1)}%</span>
              </div>
              <input type="range" min={8} max={18} step={0.5} value={matNiEq} onChange={(e) => setMatNiEq(parseFloat(e.target.value) || 11.2)} className="w-full accent-sky-400 cursor-pointer" />
            </div>
          </div>
          {(() => {
            const estFn = Math.max(0, Math.round((matCrEq / matNiEq - 1.35) * 18));
            const fnSafe = estFn >= 3 && estFn <= 10;
            return (
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#1e2759] bg-[#06091a] p-3" dir="ltr">
                  <svg viewBox="0 0 600 96" className="w-full h-24" role="img" aria-label={isAr ? 'مخطط WRC-1992 للرقم الفريتي FN' : 'WRC-1992 Cr_eq vs Ni_eq Ferrite Number gauge'}>
                    <rect x="40" y="34" width="520" height="24" rx="6" fill="#0f172a" stroke="#334155" />
                    <rect x={40 + (3 / 25) * 520} y="34" width={((10 - 3) / 25) * 520} height="24" fill="#10b981" fillOpacity="0.28" stroke="#34d399" className="sim-dash-flow" />
                    <circle cx={Math.min(550, 40 + (Math.min(25, estFn) / 25) * 520)} cy="46" r="12" fill="none" stroke={fnSafe ? '#34d399' : '#fbbf24'} strokeOpacity="0.6" strokeWidth="1.5" className="sim-heat-ripple sim-smooth-geom" />
                    <circle cx={Math.min(550, 40 + (Math.min(25, estFn) / 25) * 520)} cy="46" r="7" fill={fnSafe ? '#34d399' : '#fbbf24'} stroke="#fff" strokeWidth="1.5" className="sim-pulse-glow sim-smooth-geom" />
                    <text x="300" y="22" fill="#cbd5e1" fontSize="10" textAnchor="middle" fontFamily="monospace">
                      WRC-1992 Safe Band: 3–10 FN · Current: {estFn} FN (Cr_eq/Ni_eq={(matCrEq / matNiEq).toFixed(2)})
                    </text>
                    <text x="108" y="76" fill="#6ee7b7" fontSize="9" fontFamily="monospace">3 FN (No Hot Cracking)</text>
                    <text x="255" y="76" fill="#fde68a" fontSize="9" fontFamily="monospace">10 FN (Sigma Risk &gt;550°C)</text>
                  </svg>
                </div>
                <div className={`p-4 rounded-2xl border text-xs space-y-1.5 ${fnSafe ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-200' : 'bg-amber-950/35 border-amber-500/40 text-amber-200'}`}>
                  <div className="font-black text-base font-mono">
                    {isAr ? `الرقم الفريتي المقدر (WRC-1992 FN) ≈ ${estFn} FN` : `Estimated WRC-1992 Ferrite Number ≈ ${estFn} FN`}
                  </div>
                  <p className="leading-relaxed">
                    {estFn < 3
                      ? (isAr ? 'خطر تصدع حراري ساخن أثناء التصلب! يُنصح بـ 3–10 FN في لحامات الفولاذ المقاوم للصدأ الأوستنيتي.' : 'Hot solidification cracking risk! Target 3–10 FN in austenitic SS welds.')
                      : estFn <= 10
                        ? (isAr ? '✓ نافذة آمنة (3–10 FN) تمنع الشروخ الساخنة دون تحوّل مفرط إلى طور سيغما الهش أثناء التشغيل.' : '✓ Optimal 3–10 FN window preventing hot cracking without excessive sigma-phase embrittlement.')
                        : (isAr ? 'نسبة فريت مرتفعة (>10 FN) — قد يزداد التحول إلى طور سيغما الهش فوق 550°C في الخدمة الحرارية.' : 'Elevated ferrite (>10 FN) — increased risk of brittle sigma phase during >550°C service.')}
                  </p>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {experimentId === 'exp-materials-phase-lab' && topicFocus !== 'ferrite_pmi' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'درجة الحرارة (Temperature °C):' : 'Temperature (°C):'}</label>
                <span className="font-mono text-orange-400 font-bold">{matTempC} °C</span>
              </div>
              <input
                type="range"
                min={20}
                max={1100}
                value={matTempC}
                onChange={(e) => setMatTempC(parseInt(e.target.value) || 750)}
                className="w-full accent-orange-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>20°C (غرفة)</span>
                <span>PWHT (595-650°C)</span>
                <span>A1 (727°C)</span>
                <span>1100°C</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'نسبة الكربون في الصلب (Carbon %):' : 'Carbon Content (% C):'}</label>
                <span className="font-mono text-amber-400 font-bold">{matCarbonPct}% C</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={1.5}
                step={0.05}
                value={matCarbonPct}
                onChange={(e) => setMatCarbonPct(parseFloat(e.target.value) || 0.35)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0.15% (صلب خفيف)</span>
                <span>0.8% (يوتكتويد Eutectoid)</span>
                <span>1.5% (عالي الكربون)</span>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1c0f06] border border-[#4d250c] space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-bold">{isAr ? 'الطور المجهري المستقر حالياً:' : 'Equilibrium Microstructure:'}</span>
              <span className="font-mono text-orange-400 font-bold text-xs bg-[#2e1507] px-2 py-0.5 rounded">
                {matPhaseInfo.lattice}
              </span>
            </div>
            <p className="text-sm font-black text-amber-200">
              {isAr ? matPhaseInfo.phaseAr : matPhaseInfo.phaseEn}
            </p>
            {matPhaseInfo.isPwhtZone && (
              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>{isAr ? '★ نطاق المعالجة الحرارية بعد اللحام PWHT لتخفيف الإجهادات المتبقية وتخميد المارتنسيت!' : '★ PWHT Stress Relief & Martensite Tempering Window!'}</span>
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[
                { temp: 25, ar: '25°C بعد اللحام', en: '25°C As-Welded' },
                { temp: 180, ar: '180°C تسخين مسبق', en: '180°C Preheat' },
                { temp: 620, ar: '620°C نقع PWHT', en: '620°C PWHT Soak' },
                { temp: 760, ar: '760°C خطر Ac1', en: '760°C Ac1 Zone' },
                { temp: 930, ar: '930°C أوستنيت كامل', en: '930°C Full Austenite' },
              ].map((preset) => (
                <button
                  key={preset.temp}
                  type="button"
                  onClick={() => setMatTempC(preset.temp)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                    Math.abs(matTempC - preset.temp) <= 15
                      ? 'bg-orange-500 text-slate-950 border-orange-400'
                      : 'bg-[#2a1508] border-[#5c2e12] text-amber-200 hover:border-orange-400'
                  }`}
                >
                  {isAr ? preset.ar : preset.en}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-[#4d250c]/60">
              {matTempC < 280
                ? (isAr
                    ? 'داخل اللحام (120–280°C): التسخين المسبق لا يغيّر الطور البلوري، لكنه يبطئ التبريد ويطرد ذرات الهيدروجين من منطقة HAZ لمنع الشروخ الباردة.'
                    : 'Inside the weld (120–280°C): Preheat does not alter crystal phase, but slows cooling and drives out diffusible hydrogen from the HAZ.')
                : matTempC < 580
                  ? (isAr
                      ? 'داخل اللحام (300–580°C): تضعف مقاومة الخضوع فتنزلق الانخلاعات وتبدأ إبر المارتنسيت الهشّة بالتحلل التدريجي مع ترسب كربيدات دقيقة.'
                      : 'Inside the weld (300–580°C): Yield strength drops, dislocations glide to relax residual stresses, and transition carbides precipitate.')
                  : matTempC <= 727
                    ? (isAr
                        ? 'داخل اللحام (595–727°C): منطقة التخميد المثلى للـ PWHT — تستعيد منطقة CGHAZ ليونتها وتنخفض صلادتها تحت 248 HV وتُزال ~85–92% من إجهادات الانكماش دون عبور Ac1.'
                        : 'Inside the weld (595–727°C): Optimal PWHT tempering window — CGHAZ softens below 248 HV and 85–92% residual stress relaxes safely below Ac1.')
                    : (isAr
                        ? 'داخل اللحام (> 727°C Ac1): تتحول الحبيبات إلى أوستنيت FCC غير مغناطيسي! تجاوز هذه العتبة أثناء PWHT العادي يعيد تكوين مارتنسيت صلد عند التبريد.'
                        : 'Inside the weld (> 727°C Ac1): Grains transform into non-magnetic FCC austenite — accidental overheating during standard PWHT re-hardens the HAZ on cooling.')}
            </p>
          </div>

          <div className="rounded-2xl border border-[#4d250c] bg-[#0d0804] p-3" dir="ltr">
            <svg viewBox="0 0 600 128" className="w-full h-32" role="img" aria-label={isAr ? 'مخطط أطوار الحديد والكربون والخلية البلورية' : 'Iron-Carbon phase diagram & BCC/FCC crystal unit cell'}>
              {(() => {
                const px = 44 + (matCarbonPct / 1.6) * 280;
                const py = 112 - ((matTempC - 20) / 1100) * 94;
                const yA1 = 112 - ((727 - 20) / 1100) * 94;
                const isFcc = matTempC > 727;
                return (
                  <>
                    {/* Left: Fe-C Phase Map */}
                    <rect x="44" y="16" width="280" height="96" rx="4" fill="#170f08" stroke="#451a03" />
                    <line x1="44" y1={yA1} x2="324" y2={yA1} stroke="#f87171" strokeDasharray="4 2" strokeWidth="1.3" />
                    <path d="M 44 26 L 184 52 L 324 18" fill="none" stroke="#fbbf24" strokeWidth="1.6" />
                    <text x="52" y={yA1 - 4} fill="#fca5a5" fontSize="8.5" fontFamily="monospace">A1 727°C (γ FCC)</text>
                    <text x="52" y="106" fill="#fdba74" fontSize="8.5" fontFamily="monospace">α Ferrite + Pearlite (BCC)</text>
                    <circle cx={px} cy={py} r="6" fill={matPhaseInfo.isPwhtZone ? '#34d399' : '#f97316'} stroke="#fff" strokeWidth="1.5" className="sim-pulse-glow" />
                    {/* Right: Crystal Lattice Cell */}
                    <rect x="370" y="16" width="190" height="96" rx="8" fill="#170f08" stroke="#451a03" />
                    <rect x="430" y="34" width="70" height="58" fill="none" stroke="#fb923c" strokeWidth="1.5" />
                    <circle cx="430" cy="34" r="5" fill="#fbbf24" />
                    <circle cx="500" cy="34" r="5" fill="#fbbf24" />
                    <circle cx="430" cy="92" r="5" fill="#fbbf24" />
                    <circle cx="500" cy="92" r="5" fill="#fbbf24" />
                    {isFcc ? (
                      <>
                        <circle cx="465" cy="34" r="4.5" fill="#38bdf8" className="sim-pulse-glow" />
                        <circle cx="465" cy="92" r="4.5" fill="#38bdf8" className="sim-pulse-glow" />
                        <circle cx="430" cy="63" r="4.5" fill="#38bdf8" className="sim-pulse-glow" />
                        <circle cx="500" cy="63" r="4.5" fill="#38bdf8" className="sim-pulse-glow" />
                      </>
                    ) : (
                      <circle cx="465" cy="63" r="6" fill="#34d399" className="sim-pulse-glow" />
                    )}
                    <text x="465" y="106" fill="#fde68a" fontSize="9" textAnchor="middle" fontFamily="monospace">{matPhaseInfo.lattice}</text>
                  </>
                );
              })()}
            </svg>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 8. RENDER: PAUT BEAM STEERING & DELAY LAWS SIMULATOR */}
      {/* ========================================================================= */}
      {experimentId === 'exp-paut-beam-steering' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'زاوية التوجيه الإلكتروني (Steering Angle):' : 'Steering Angle (θ):'}</label>
                <span className="font-mono text-amber-400 font-bold">{pautSteerAngle > 0 ? `+${pautSteerAngle}` : pautSteerAngle}°</span>
              </div>
              <input
                type="range"
                min={-30}
                max={30}
                value={pautSteerAngle}
                onChange={(e) => setPautSteerAngle(parseInt(e.target.value) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>-30°</span>
                <span>0° (تعامد)</span>
                <span>+30°</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'عمق البؤرة الهندسية (Focal Depth):' : 'Focal Depth (F):'}</label>
                <span className="font-mono text-sky-400 font-bold">{pautFocalDepthMm} mm</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                value={pautFocalDepthMm}
                onChange={(e) => setPautFocalDepthMm(parseInt(e.target.value) || 30)}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>10 mm</span>
                <span>35 mm</span>
                <span>60 mm</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <label className="font-bold text-slate-200 text-xs block">{isAr ? 'عدد عناصر المصفوفة النشطة (Active Elements):' : 'Active Elements Aperture:'}</label>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {[16, 32].map((elCount) => (
                  <button
                    key={elCount}
                    onClick={() => setPautElementCount(elCount)}
                    className={`py-1.5 px-3 rounded-xl border text-xs font-mono font-bold transition ${
                      pautElementCount === elCount
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                        : 'bg-[#101538] text-slate-400 border-[#20295e] hover:text-white'
                    }`}
                  >
                    {elCount} Elements
                  </button>
                ))}
              </div>
              <span className="text-[10px] text-slate-500 block pt-1">
                {isAr ? `فتحة الإرسال الكلية: ${pautCalculations.apertureWidthMm.toFixed(1)} ملم` : `Total Aperture: ${pautCalculations.apertureWidthMm.toFixed(1)} mm`}
              </span>
            </div>
          </div>

          {/* Visual Phased Array Wavefront Synthesis Canvas/SVG */}
          <div className="bg-[#050716] border border-[#1f285e] rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-[#1b224d] pb-2">
              <span className="font-bold text-slate-300">{isAr ? 'مخطط تأخيرات الإطلاق (Focal Law Delays) وتجمع جبهة الموجة:' : 'Phased Array Delay Laws & Wavefront Convergence:'}</span>
              <span className="font-mono text-emerald-400 font-bold text-xs">{pautCalculations.maxDelayNs} ns max delay</span>
            </div>

            <div className="relative h-44 w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#090e29] to-[#040612] rounded-xl border border-[#18204d]">
              {/* Piezoelectric Element Strip at the top */}
              <div className="absolute top-3 left-1/2 -translate-x-1/2 flex gap-1">
                {Array.from({ length: pautElementCount }).map((_, idx) => {
                  const delayFraction = Math.abs(idx - pautElementCount / 2) / (pautElementCount / 2);
                  return (
                    <div
                      key={idx}
                      className="w-1.5 sm:w-2 h-5 rounded-xs transition-colors duration-300"
                      style={{
                        backgroundColor: pautSteerAngle >= 0 
                          ? `rgb(${Math.round(245 - idx * 5)}, ${Math.round(158 + idx * 3)}, 11)`
                          : `rgb(${Math.round(11 + idx * 7)}, ${Math.round(180 - idx * 3)}, 245)`
                      }}
                      title={`Element #${idx + 1}`}
                    />
                  );
                })}
              </div>

              {/* Synthesized Directed Ultrasonic Acoustic Beam */}
              <div
                className="absolute top-8 left-1/2 -translate-x-1/2 origin-top transition-all duration-300 flex flex-col items-center"
                style={{
                  transform: `translateX(-50%) rotate(${pautSteerAngle}deg)`,
                  height: `${Math.min(130, pautFocalDepthMm * 2.2)}px`,
                  '--paut-depth': `${Math.min(115, pautFocalDepthMm * 1.95)}px`,
                } as React.CSSProperties}
              >
                {/* Acoustic focal cone */}
                <div
                  className="w-0 h-0 border-l-[18px] border-r-[18px] border-t-[110px] border-l-transparent border-r-transparent border-t-amber-400/30 ut-beam-cone-pulse"
                />
                {/* Traveling CSS wavefront arcs across element-steel interface */}
                {[0, 0.45, 0.9].map((delaySec) => (
                  <div
                    key={delaySec}
                    className="ut-paut-wavefront absolute top-1 w-7 h-2 rounded-full border-b-2 border-cyan-300/90 pointer-events-none"
                    style={{ '--paut-delay': `${delaySec}s` } as React.CSSProperties}
                  />
                ))}
                <div
                  className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_15px_#f59e0b] animate-ping"
                  title="Focal Point"
                />
              </div>

              <div className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-400 bg-black/40 px-2 py-0.5 rounded">
                Beam Waist: ~{pautCalculations.beamWaistMm.toFixed(2)} mm
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-[#0c102a] border border-[#1b2354]">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'عرض الحزمة عند البؤرة' : 'Focal Waist'}</span>
                <span className="font-mono text-amber-300 font-bold">{pautCalculations.beamWaistMm.toFixed(2)} mm</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0c102a] border border-[#1b2354]">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'طول المنطقة القريبة N' : 'Near Field N'}</span>
                <span className="font-mono text-sky-300 font-bold">{pautCalculations.nearFieldMm.toFixed(1)} mm</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0c102a] border border-[#1b2354]">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'الطول الموجي λ' : 'Wavelength λ'}</span>
                <span className="font-mono text-emerald-300 font-bold">{pautCalculations.lambdaMm.toFixed(2)} mm</span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#0c102a] border border-[#1b2354]">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'أقصى تأخير زمني' : 'Max Aperture Delay'}</span>
                <span className="font-mono text-orange-400 font-bold">{pautCalculations.maxDelayNs} ns</span>
              </div>
            </div>

            {topicFocus === 'fmc_tfm' && (
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/35 text-xs space-y-1">
                <div className="font-bold text-amber-300">
                  {isAr ? `الالتقاط الكامل للمصفوفة وإعادة البناء TFM (${pautElementCount}×${pautElementCount} = ${pautElementCount * pautElementCount} إشارة A-Scan)` : `FMC / TFM Every-Pixel Focusing (${pautElementCount}×${pautElementCount} = ${pautElementCount * pautElementCount} A-Scans)`}
                </div>
                <p className="text-slate-200 leading-relaxed">
                  {isAr
                    ? 'على عكس التبئير الفيزيائي التقليدي عند عمق F واحد، تلتقط تقنية FMC كل أزواج الإرسال والاستقبال ثم تجمّع TFM البكسل لكل نقطة (x, z) لتحقيق أفضل قدرة فصل في منطقة التأثر الحراري المعقدة.'
                    : 'Unlike conventional PAUT focused at a single depth F, FMC acquires all Tx/Rx element pairs and TFM synthetically focuses every pixel (x, z) per ISO 23864.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 9. RENDER: TOFD DIFFRACTION LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-tofd-diffraction-lab' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'المسافة بين المجسين (PCS):' : 'Probe Center Separation (PCS):'}</label>
                <span className="font-mono text-amber-400 font-bold">{tofdPcsMm} mm</span>
              </div>
              <input
                type="range"
                min={60}
                max={160}
                value={tofdPcsMm}
                onChange={(e) => setTofdPcsMm(parseInt(e.target.value) || 110)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">Half PCS (s) = {tofdCalculations.s.toFixed(1)} mm</span>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'عمق الشق من السطح (Flaw Depth):' : 'Flaw Depth (d₁):'}</label>
                <span className="font-mono text-sky-400 font-bold">{tofdFlawDepthMm} mm</span>
              </div>
              <input
                type="range"
                min={3}
                max={tofdPlateThicknessMm - 3}
                value={tofdFlawDepthMm}
                onChange={(e) => setTofdFlawDepthMm(parseInt(e.target.value) || 12)}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">Plate Thickness: {tofdPlateThicknessMm} mm</span>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'ارتفاع الشق الشاقولي (Flaw Height):' : 'Through-Wall Height (Δd):'}</label>
                <span className="font-mono text-emerald-400 font-bold">{tofdFlawHeightMm} mm</span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                value={tofdFlawHeightMm}
                onChange={(e) => setTofdFlawHeightMm(parseInt(e.target.value) || 4)}
                className="w-full accent-emerald-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">Lower Tip d₂ = {tofdCalculations.d2.toFixed(1)} mm</span>
            </div>
          </div>

          {/* Synthetic TOFD A-Scan Oscillogram with Phase Inversion */}
          <div className="bg-[#060817] border border-[#1f285e] rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between text-xs border-b border-[#1b224d] pb-2">
              <span className="font-bold text-slate-300">{isAr ? 'مخطط الإشارة الصوتية (TOFD RF A-Scan) مع انقلاب طور قمة الشق:' : 'TOFD RF Signal with Upper Tip Phase Inversion:'}</span>
              <span className="font-mono text-amber-400 text-xs">c = 5920 m/s (Steel Long.)</span>
            </div>

            {/* TOFD Interactive Cross-Section & Animated RF Wave SVG */}
            <div className="rounded-xl border border-[#1b2352] bg-[#040714] p-3" dir="ltr">
              <svg viewBox="0 0 600 132" className="w-full h-32" role="img" aria-label={isAr ? 'مقطع هندسة مسار أشعة TOFD وانقلاب الطور' : 'TOFD diffraction ray geometry & phase-inverted RF trace'}>
                {(() => {
                  const d1Ratio = Math.min(0.85, Math.max(0.12, tofdFlawDepthMm / tofdPlateThicknessMm));
                  const d2Ratio = Math.min(0.95, Math.max(d1Ratio + 0.08, (tofdFlawDepthMm + tofdFlawHeightMm) / tofdPlateThicknessMm));
                  const yTop = 24;
                  const wallH = 82;
                  const tip1Y = yTop + d1Ratio * wallH;
                  const tip2Y = yTop + d2Ratio * wallH;
                  const txX = 115 - Math.min(60, tofdPcsMm * 0.35);
                  const rxX = 115 + Math.min(60, tofdPcsMm * 0.35);
                  return (
                    <>
                      {/* Left cross-section */}
                      <rect x="26" y={yTop} width="178" height={wallH} rx="3" fill="#0f172a" stroke="#334155" />
                      <rect x="26" y={yTop} width="178" height="12" fill="#f43f5e" fillOpacity="0.16" />
                      <rect x={txX - 10} y={yTop - 10} width="20" height="10" rx="2" fill="#38bdf8" />
                      <rect x={rxX - 10} y={yTop - 10} width="20" height="10" rx="2" fill="#34d399" />
                      <line x1={txX} y1={yTop + 1} x2={rxX} y2={yTop + 1} stroke="#38bdf8" strokeWidth="2" className="sim-dash-flow" />
                      <polyline points={`${txX},${yTop} 115,${tip1Y} ${rxX},${yTop}`} fill="none" stroke="#f43f5e" strokeWidth="1.6" className="sim-dash-flow" />
                      <polyline points={`${txX},${yTop} 115,${tip2Y} ${rxX},${yTop}`} fill="none" stroke="#fbbf24" strokeWidth="1.6" className="sim-dash-flow" />
                      <line x1="115" y1={tip1Y} x2="115" y2={tip2Y} stroke="#fb7185" strokeWidth="4" strokeLinecap="round" className="sim-pulse-glow" />
                      <text x="115" y="122" fill="#94a3b8" fontSize="8.5" textAnchor="middle" fontFamily="monospace">PCS={tofdPcsMm}mm · d1={tofdFlawDepthMm}mm · Δd={tofdFlawHeightMm}mm</text>

                      {/* Right RF A-Scan trace */}
                      <rect x="224" y="16" width="350" height="96" rx="6" fill="#020617" stroke="#1e293b" />
                      <line x1="234" y1="64" x2="564" y2="64" stroke="#334155" strokeDasharray="3 2" />
                      <path
                        d="M 234 64 L 265 64 Q 275 34 285 64 Q 292 84 300 64 L 355 64 Q 365 94 375 64 Q 382 40 390 64 L 440 64 Q 450 38 460 64 Q 467 82 475 64 L 515 64 Q 525 96 535 64 L 564 64"
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="2.2"
                        className="sim-dash-flow"
                      />
                      <text x="280" y="28" fill="#7dd3fc" fontSize="8.5" textAnchor="middle">LW (+)</text>
                      <text x="370" y="106" fill="#fda4af" fontSize="8.5" textAnchor="middle">Upper Tip (-)</text>
                      <text x="455" y="28" fill="#fde68a" fontSize="8.5" textAnchor="middle">Lower Tip (+)</text>
                      <text x="530" y="106" fill="#6ee7b7" fontSize="8.5" textAnchor="middle">BW (-)</text>
                    </>
                  );
                })()}
              </svg>
            </div>

            {/* Simulated Oscilloscope Waveform Display */}
            <div className="relative h-44 bg-black/50 rounded-xl p-3 border border-[#1b2352] flex flex-col justify-center overflow-hidden">
              {/* Zero Volts Center Line */}
              <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-700/60" />

              {/* Signals along time axis */}
              <div className="relative h-28 flex items-center justify-between px-4 sm:px-10">
                {/* 1. Lateral Wave Signal (Positive initial phase) */}
                <div className="flex flex-col items-center">
                  <div className="text-[10px] font-mono text-sky-400 font-bold mb-1">
                    {isAr ? 'الموجة الجانبية LW' : 'Lateral Wave (LW)'}
                  </div>
                  <div className="w-8 h-16 flex items-center justify-center">
                    <span className="font-mono font-black text-xs text-sky-300 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-400/40">
                      +{tofdCalculations.tLateralUs.toFixed(2)} µs
                    </span>
                  </div>
                  <span className="text-[9px] text-sky-300/80 font-mono">Phase (+)</span>
                </div>

                {/* 2. Upper Tip Diffraction Signal (PHASE INVERTED!) */}
                <div className="flex flex-col items-center">
                  <div className="text-[10px] font-mono text-rose-400 font-bold mb-1">
                    {isAr ? 'حيود القمة العلوية' : 'Upper Tip (Inverted)'}
                  </div>
                  <div className="w-8 h-16 flex items-center justify-center">
                    <span className="font-mono font-black text-xs text-rose-300 bg-rose-950/60 px-1.5 py-0.5 rounded border border-rose-400/40">
                      -{tofdCalculations.tUpperTipUs.toFixed(2)} µs
                    </span>
                  </div>
                  <span className="text-[9px] text-rose-300/90 font-mono font-bold">Phase (-) Inverted</span>
                </div>

                {/* 3. Lower Tip Diffraction Signal */}
                <div className="flex flex-col items-center">
                  <div className="text-[10px] font-mono text-amber-400 font-bold mb-1">
                    {isAr ? 'حيود القاع السفلي' : 'Lower Tip'}
                  </div>
                  <div className="w-8 h-16 flex items-center justify-center">
                    <span className="font-mono font-black text-xs text-amber-300 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-400/40">
                      +{tofdCalculations.tLowerTipUs.toFixed(2)} µs
                    </span>
                  </div>
                  <span className="text-[9px] text-amber-300/80 font-mono">Phase (+)</span>
                </div>

                {/* 4. Backwall Reflection Echo */}
                <div className="flex flex-col items-center">
                  <div className="text-[10px] font-mono text-emerald-400 font-bold mb-1">
                    {isAr ? 'صدى الجدار الخلفي BW' : 'Backwall Echo (BW)'}
                  </div>
                  <div className="w-8 h-16 flex items-center justify-center">
                    <span className="font-mono font-black text-xs text-emerald-300 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-400/40">
                      -{tofdCalculations.tBackwallUs.toFixed(2)} µs
                    </span>
                  </div>
                  <span className="text-[9px] text-emerald-300/80 font-mono">Phase (-)</span>
                </div>
              </div>
            </div>

            {/* Mathematical Sizing Card */}
            <div className="p-3.5 rounded-xl bg-[#0f1438] border border-[#232d69] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="space-y-0.5">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'العمق المحسوب رياضياً من زمن الوصول d:' : 'Calculated Depth from Time of Flight d:'}</span>
                <span className="font-mono font-black text-amber-300 text-sm">
                  d = {tofdCalculations.calculatedDepthMm.toFixed(2)} mm
                </span>
              </div>
              <div className="text-end space-y-0.5">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'الارتفاع الحقيقي للشق Δd:' : 'Through-Wall Flaw Height:'}</span>
                <span className="font-mono font-black text-emerald-300 text-sm">
                  Δd = {tofdFlawHeightMm.toFixed(2)} mm (دقة ±0.3 mm)
                </span>
              </div>
            </div>

            {topicFocus === 'tofd_deadzone' && (
              <div className="p-3.5 rounded-xl bg-rose-950/30 border border-rose-500/40 text-xs space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-rose-300">
                    {isAr ? 'المنطقة الميتة للموجة الجانبية (Lateral Wave Dead Zone):' : 'Lateral Wave Surface Dead Zone:'}
                  </span>
                  <span className="font-mono text-amber-300">{tofdPulseWidthNs} ns</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={360}
                  step={20}
                  value={tofdPulseWidthNs}
                  onChange={(e) => setTofdPulseWidthNs(parseInt(e.target.value, 10) || 180)}
                  className="w-full accent-rose-400 cursor-pointer"
                />
                {(() => {
                  const s = tofdPcsMm / 2;
                  const cMmUs = 5.92;
                  const pwUs = tofdPulseWidthNs / 1000;
                  const tLat = (2 * s) / cMmUs;
                  const dzMm = Math.sqrt(Math.max(0, Math.pow((cMmUs * (tLat + pwUs)) / 2, 2) - s * s));
                  return (
                    <p className="text-slate-200 leading-relaxed">
                      {isAr
                        ? `عمق المنطقة العمياء قرب السطح العلوي ≈ ${dzMm.toFixed(1)} mm (كلما اتسع PCS زادت المنطقة الميتة)، لذا يفرض ISO 10863 تغطيتها بالموجات السطحية/الزاحفة أو مسح PAUT المرافق.`
                        : `Near-surface lateral-wave blind depth ≈ ${dzMm.toFixed(1)} mm (wider PCS enlarges the dead zone), requiring complementary creeping-wave or PAUT inspection per ISO 10863.`}
                    </p>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 10. RENDER: WELDING FLAW EVALUATOR */}
      {/* ========================================================================= */}
      {experimentId === 'exp-welding-flaw-evaluator' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Standard Selection */}
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <label className="font-bold text-slate-200 text-xs block">{isAr ? 'الكود القياسي الحاكم:' : 'Governing Standard Code:'}</label>
              <select
                value={weldStandard}
                onChange={(e) => setWeldStandard(e.target.value as any)}
                className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-xl p-2.5 font-bold cursor-pointer"
              >
                <option value="ASME_SEC_VIII">ASME Sec VIII Div 1 (UW-51)</option>
                <option value="ASME_B31_3">ASME B31.3 (Process Piping)</option>
                <option value="AWS_D1_1">AWS D1.1 (Structural Steel)</option>
              </select>
            </div>

            {/* Thickness */}
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'سماكة الجدار (t):' : 'Weld Thickness (t):'}</label>
                <span className="font-mono text-sky-400 font-bold">{weldThicknessMm} mm</span>
              </div>
              <input
                type="range"
                min={6}
                max={40}
                value={weldThicknessMm}
                onChange={(e) => setWeldThicknessMm(parseInt(e.target.value) || 16)}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            {/* Flaw Type */}
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <label className="font-bold text-slate-200 text-xs block">{isAr ? 'نوع عيب اللحام:' : 'Discontinuity Type:'}</label>
              <select
                value={weldFlawType}
                onChange={(e) => setWeldFlawType(e.target.value as any)}
                className="w-full bg-[#141a45] border border-[#253278] text-slate-200 text-xs rounded-xl p-2.5 font-bold cursor-pointer"
              >
                <option value="crack">{isAr ? 'شرخ سطحي أو عميق (Crack)' : 'Crack (Surface/Internal)'}</option>
                <option value="lack_of_fusion">{isAr ? 'نقص انصهار (Lack of Fusion)' : 'Lack of Fusion (LOF)'}</option>
                <option value="incomplete_penetration">{isAr ? 'نقص اختراق الجذور (LOP)' : 'Incomplete Penetration (LOP)'}</option>
                <option value="elongated_slag">{isAr ? 'خبث لحام متطاول (Slag Line)' : 'Elongated Slag Inclusion'}</option>
                <option value="isolated_porosity">{isAr ? 'مسامية كروية منعزلة (Porosity)' : 'Isolated Gas Porosity'}</option>
              </select>
            </div>

            {/* Flaw Length */}
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'طول الدلالة / البعد:' : 'Indication Length:'}</label>
                <span className="font-mono text-amber-400 font-bold">{weldFlawLengthMm} mm</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={20}
                step={0.5}
                value={weldFlawLengthMm}
                onChange={(e) => setWeldFlawLengthMm(parseFloat(e.target.value) || 4.5)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Instant Engineering Code Acceptance Verdict Card */}
          <div className={`p-5 rounded-2xl border-2 space-y-3 transition-all ${
            weldEvaluation.isAccepted
              ? 'bg-emerald-950/40 border-emerald-500/70 text-emerald-200'
              : 'bg-rose-950/40 border-rose-500/70 text-rose-200'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 border-current/20">
              <div className="flex items-center gap-2">
                {weldEvaluation.isAccepted ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0" />
                )}
                <div>
                  <h4 className="text-base font-black">
                    {weldEvaluation.isAccepted 
                      ? (isAr ? 'مقبول هندسياً طبقاً للمواصفة (ACCEPTABLE)' : 'CODE COMPLIANT (ACCEPTABLE)') 
                      : (isAr ? 'مرفوض هندسياً طبقاً للمواصفة (REJECTABLE)' : 'NON-COMPLIANT (REJECTABLE)')}
                  </h4>
                  <span className="text-[11px] font-mono opacity-80 block">
                    {weldEvaluation.standardClause}
                  </span>
                </div>
              </div>

              <div className="text-end font-mono text-xs">
                <span className="block opacity-80">{isAr ? 'الحد الأقصى المسموح:' : 'Allowable Limit:'}</span>
                <span className="font-bold text-sm">
                  {weldEvaluation.maxAllowedLengthMm > 0 ? `${weldEvaluation.maxAllowedLengthMm.toFixed(1)} mm` : (isAr ? 'صفر (حظر مطلق)' : 'Zero tolerance')}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed font-sans">
              {isAr ? weldEvaluation.explanationAr : weldEvaluation.explanationEn}
            </p>
          </div>

          <div className="rounded-2xl border border-[#1e2759] bg-[#06091a] p-3" dir="ltr">
            <svg viewBox="0 0 600 96" className="w-full h-24" role="img" aria-label={isAr ? 'تمثيل العيب داخل اللحام ومؤشر القبول' : 'Cross-section of evaluated weld discontinuity vs code limit'}>
              <rect x="40" y="42" width="170" height="40" fill="#1e293b" stroke="#475569" />
              <rect x="270" y="42" width="170" height="40" fill="#1e293b" stroke="#475569" />
              <polygon points="210,42 270,42 252,82 228,82" fill="#0284c7" fillOpacity="0.35" stroke="#38bdf8" />
              {weldFlawType === 'crack' && (
                <path d="M 240 42 L 245 56 L 236 68 L 242 78" fill="none" stroke="#f43f5e" strokeWidth="2.8" className="sim-pulse-glow" />
              )}
              {weldFlawType === 'lack_of_fusion' && (
                <line x1="216" y1="46" x2="226" y2="74" stroke="#f43f5e" strokeWidth="3.5" className="sim-pulse-glow" />
              )}
              {weldFlawType === 'incomplete_penetration' && (
                <rect x="233" y="72" width="14" height="10" fill="#f43f5e" className="sim-pulse-glow" />
              )}
              {weldFlawType === 'elongated_slag' && (
                <rect x="225" y="56" width={Math.min(36, 10 + weldFlawLengthMm * 1.3)} height="7" rx="3" fill="#f59e0b" className="sim-pulse-glow" />
              )}
              {weldFlawType === 'isolated_porosity' && (
                <circle cx="240" cy="58" r={Math.min(11, 3 + weldFlawLengthMm * 0.45)} fill="#38bdf8" className="sim-pulse-glow" />
              )}
              {/* Allowable Bar */}
              <rect x="462" y="28" width="115" height="16" rx="4" fill="#0f172a" stroke="#334155" />
              <rect x="462" y="28" width={Math.min(115, (weldFlawLengthMm / 20) * 115)} height="16" rx="4" fill={weldEvaluation.isAccepted ? '#10b981' : '#f43f5e'} />
              <text x="520" y="64" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
                L={weldFlawLengthMm}mm / Max {weldEvaluation.maxAllowedLengthMm.toFixed(1)}mm
              </text>
            </svg>
          </div>

          {topicFocus === 'code_comparison' && (
            <div className="rounded-2xl border border-[#232d69] bg-[#0a0f2c] p-4 space-y-2 text-xs">
              <div className="font-bold text-amber-300">
                {isAr
                  ? `مقارنة القبول الفورية عبر الكودات الثلاثة (السماكة ${weldThicknessMm} mm · الطول ${weldFlawLengthMm} mm):`
                  : `Side-by-Side Code Verdict Comparison (t=${weldThicknessMm} mm · L=${weldFlawLengthMm} mm):`}
              </div>
              <div className="grid sm:grid-cols-3 gap-2 font-mono">
                <div className="rounded-xl border border-[#1f2960] bg-[#0e1438] p-2.5">
                  <div className="text-sky-300 font-bold">ASME VIII UW-51</div>
                  <div className="text-slate-300 mt-1">
                    {weldFlawType === 'crack' || weldFlawType === 'lack_of_fusion' || weldFlawType === 'incomplete_penetration'
                      ? 'ZERO TOLERANCE (Reject)'
                      : `Slag max ${weldThicknessMm <= 19 ? 6 : weldThicknessMm <= 57 ? (weldThicknessMm / 3).toFixed(1) : 19} mm`}
                  </div>
                </div>
                <div className="rounded-xl border border-[#1f2960] bg-[#0e1438] p-2.5">
                  <div className="text-amber-300 font-bold">ASME B31.3 Normal</div>
                  <div className="text-slate-300 mt-1">
                    {weldFlawType === 'crack'
                      ? 'ZERO TOLERANCE (Reject)'
                      : weldFlawType === 'incomplete_penetration'
                        ? `LOP ≤ ${Math.max(1, 0.2 * weldThicknessMm).toFixed(1)} mm`
                        : `Slag ≤ ${Math.min(weldThicknessMm / 3, 3).toFixed(1)} mm`}
                  </div>
                </div>
                <div className="rounded-xl border border-[#1f2960] bg-[#0e1438] p-2.5">
                  <div className="text-emerald-300 font-bold">AWS D1.1 Static</div>
                  <div className="text-slate-300 mt-1">
                    {weldFlawType === 'crack' || weldFlawType === 'lack_of_fusion' || weldFlawType === 'incomplete_penetration'
                      ? 'Planar Fusion Defect = Reject'
                      : `Table 6.1 Slag ≤ ${Math.min(10, weldThicknessMm / 3).toFixed(1)} mm`}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 11. RENDER: AE KAISER & FELICITY RATIO LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-ae-kaiser-felicity' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'أقصى حمل سابق مسلط (Prior Peak):' : 'Previous Max Load (P_prev):'}</label>
                <span className="font-mono text-amber-400 font-bold">{aePreviousMaxLoadKn} kN</span>
              </div>
              <input
                type="range"
                min={50}
                max={200}
                value={aePreviousMaxLoadKn}
                onChange={(e) => setAePreviousMaxLoadKn(parseInt(e.target.value) || 100)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'الحمل الحالي المطبق (Current Load):' : 'Current Applied Load (P):'}</label>
                <span className="font-mono text-sky-400 font-bold">{aeCurrentLoadKn} kN</span>
              </div>
              <input
                type="range"
                min={20}
                max={220}
                value={aeCurrentLoadKn}
                onChange={(e) => setAeCurrentLoadKn(parseInt(e.target.value) || 85)}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <label className="font-bold text-slate-200 text-xs block">{isAr ? 'حالة التلف الميكانيكي للهيكل:' : 'Structural Damage Condition:'}</label>
              <select
                value={aeMaterialCondition}
                onChange={(e) => setAeMaterialCondition(e.target.value as any)}
                className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-xl p-2.5 font-bold cursor-pointer"
              >
                <option value="sound">{isAr ? 'سليم تماماً (تأثير كايزر Kaiser)' : 'Sound Material (Kaiser Valid)'}</option>
                <option value="microcracking">{isAr ? 'تطور تشققات مجهرية (Felicity < 1)' : 'Microcracking (Felicity Ratio < 1)'}</option>
                <option value="severe_flaw">{isAr ? 'شرخ نشط حرج (Severe Propagation)' : 'Severe Flaw (Felicity Ratio ~ 0.7)'}</option>
              </select>
            </div>
          </div>

          {/* Diagnostic Display Card */}
          <div className="bg-[#070a1c] border border-[#1d265a] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b224d] pb-3">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block">{isAr ? 'نسبة التحميل الحاكمة (Felicity Ratio):' : 'Governing Felicity Ratio (FR):'}</span>
                <span className={`text-xl font-mono font-black ${aeCalculations.felicityRatio >= 1.0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  FR = {aeCalculations.felicityRatio.toFixed(2)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#0d1233] border border-[#1e285a] text-center">
                  <span className="text-[10px] text-slate-400 block">{isAr ? 'حمل بدء الانبعاثات' : 'Emission Onset'}</span>
                  <span className="font-mono text-amber-300 font-bold text-xs">{aeCalculations.emissionOnsetLoadKn.toFixed(1)} kN</span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0d1233] border border-[#1e285a] text-center">
                  <span className="text-[10px] text-slate-400 block">{isAr ? 'الضربات الصوتية المتراكمة' : 'Cumulative Hits'}</span>
                  <span className="font-mono text-sky-300 font-bold text-xs">{aeCalculations.cumulativeHits} Hits</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#1d265a] bg-[#040714] p-3" dir="ltr">
              <svg viewBox="0 0 600 112" className="w-full h-28" role="img" aria-label={isAr ? 'منحنى كايزر وفيليسيتي وموجات AE' : 'AE Kaiser/Felicity load-emission curve & vessel wavefront ripples'}>
                {(() => {
                  const prevX = 40 + ((aePreviousMaxLoadKn - 20) / 210) * 290;
                  const currX = 40 + ((aeCurrentLoadKn - 20) / 210) * 290;
                  const onsetX = 40 + ((aeCalculations.emissionOnsetLoadKn - 20) / 210) * 290;
                  const emitting = aeCurrentLoadKn >= aeCalculations.emissionOnsetLoadKn;
                  return (
                    <>
                      <line x1="40" y1="92" x2="340" y2="92" stroke="#334155" strokeWidth="1.5" />
                      <line x1="40" y1="16" x2="40" y2="92" stroke="#334155" strokeWidth="1.5" />
                      <line x1={prevX} y1="16" x2={prevX} y2="92" stroke="#fbbf24" strokeDasharray="4 2" />
                      <text x={prevX} y="14" fill="#fcd34d" fontSize="8.5" textAnchor="middle">P_prev</text>
                      <path d={`M 40 90 L ${onsetX} 88 Q ${Math.min(335, onsetX + 45)} 56 335 22`} fill="none" stroke={aeCalculations.felicityRatio >= 1 ? '#34d399' : '#f43f5e'} strokeWidth="2.5" className="sim-dash-flow" />
                      <circle cx={currX} cy={emitting ? 52 : 89} r="5.5" fill={emitting ? '#f43f5e' : '#34d399'} stroke="#fff" strokeWidth="1.5" className="sim-pulse-glow" />
                      {/* Right Vessel Ripples */}
                      <rect x="380" y="20" width="190" height="72" rx="20" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                      <circle cx="475" cy="56" r="5" fill={emitting ? '#f43f5e' : '#34d399'} />
                      {emitting && (
                        <>
                          <circle cx="475" cy="56" r="18" fill="none" stroke="#fb7185" strokeWidth="1.5" className="sim-pulse-glow" />
                          <circle cx="475" cy="56" r="32" fill="none" stroke="#f59e0b" strokeDasharray="4 3" strokeWidth="1.2" className="sim-pulse-glow" />
                        </>
                      )}
                      <circle cx="408" cy="56" r="4" fill="#38bdf8" />
                      <circle cx="542" cy="56" r="4" fill="#38bdf8" />
                    </>
                  );
                })()}
              </svg>
            </div>

            <div className={`p-4 rounded-xl border flex items-start gap-3 ${
              aeCalculations.felicityRatio >= 1.0
                ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
                : 'bg-rose-950/30 border-rose-500/50 text-rose-200'
            }`}>
              {aeCalculations.felicityRatio >= 1.0 ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
              <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                {isAr ? aeCalculations.statusDiagnosisAr : aeCalculations.statusDiagnosisEn}
              </p>
            </div>

            {topicFocus === 'tdoa_location' && (
              <div className="rounded-xl border border-sky-500/35 bg-[#0c1238] p-3.5 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sky-300">{isAr ? 'تحديد الموقع بفارق زمن الوصول TDOA (v = 5.1 mm/µs):' : '1D/2D TDOA Source Location (Δt Between Sensors):'}</span>
                  <span className="font-mono text-amber-300">Δt = {aeDeltaTUs} µs</span>
                </div>
                <input
                  type="range"
                  min={-250}
                  max={250}
                  step={5}
                  value={aeDeltaTUs}
                  onChange={(e) => setAeDeltaTUs(parseInt(e.target.value, 10) || 0)}
                  className="w-full accent-sky-400 cursor-pointer"
                />
                <p className="text-slate-300 font-mono">
                  {isAr
                    ? `الإزاحة عن المنتصف بين الحساسين = ${((aeDeltaTUs * 5.1) / 2).toFixed(1)} mm`
                    : `Offset from sensor midpoint = ${((aeDeltaTUs * 5.1) / 2).toFixed(1)} mm`}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 12. RENDER: HELIUM LEAK DETECTOR LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-lt-vacuum-leak' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'مستوى التخلخل (Vacuum Pressure):' : 'System Vacuum:'}</label>
                <span className="font-mono text-amber-400 font-bold">10^{ltVacuumLevelExponent} mbar</span>
              </div>
              <input
                type="range"
                min={-7}
                max={-2}
                step={1}
                value={ltVacuumLevelExponent}
                onChange={(e) => setLtVacuumLevelExponent(parseInt(e.target.value) || -5)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">High Vacuum Range</span>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'قطر ثقب التسريب (Orifice Diameter):' : 'Leak Orifice Diameter:'}</label>
                <span className="font-mono text-sky-400 font-bold">{ltOrificeDiameterUm} µm</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={10}
                step={0.5}
                value={ltOrificeDiameterUm}
                onChange={(e) => setLtOrificeDiameterUm(parseFloat(e.target.value) || 3.5)}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <label className="font-bold text-slate-200 text-xs block">{isAr ? 'الغاز المتبع (Tracer Gas):' : 'Tracer Gas Selection:'}</label>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {(['helium', 'air'] as const).map((g) => (
                  <button
                    key={g}
                    onClick={() => setLtTracerGas(g)}
                    className={`py-1.5 px-3 rounded-xl border text-xs font-bold transition ${
                      ltTracerGas === g
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                        : 'bg-[#101538] text-slate-400 border-[#20295e] hover:text-white'
                    }`}
                  >
                    {g === 'helium' ? 'Helium (He-4)' : 'Air (N2/O2)'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mass Spectrometer Readout Console */}
          <div className="bg-[#050716] border border-[#1f285e] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b224d] pb-3">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block">{isAr ? 'معدل التسريب الحقيقي المقاس (Leak Rate Q):' : 'Measured Leak Rate (Q):'}</span>
                <span className="text-xl font-mono font-black text-amber-300">
                  {ltCalculations.actualLeakRate.toExponential(2)} mbar·L/s
                </span>
              </div>

              <div className="text-end font-mono text-xs">
                <span className="block text-slate-400 text-[10px]">{isAr ? 'حد القبول المعياري ASME Sec V:' : 'ASME Pass Criteria:'}</span>
                <span className="font-bold text-sky-300">&lt; 1.00e-6 mbar·L/s</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#0c102b] border border-[#1c2454] space-y-1">
                <span className="text-slate-400 text-[10px] block">{isAr ? 'نمط التدفق الفيزيائي (Flow Regime):' : 'Flow Regime:'}</span>
                <span className="font-bold text-slate-200">
                  {ltCalculations.isMolecularFlow 
                    ? (isAr ? 'تدفق جزيئي حر (Molecular Flow Kn > 1) - خاضع لقانون غراهام' : 'Molecular Flow (Kn > 1) - Governed by Graham’s Law')
                    : (isAr ? 'تدفق انتقالي لزج (Viscous / Transitional)' : 'Viscous / Transitional Flow')}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-[#0c102b] border border-[#1c2454] space-y-1">
                <span className="text-slate-400 text-[10px] block">{isAr ? 'ميزة سرعة نفاذ الهيليوم:' : 'Helium Kinetic Advantage:'}</span>
                <span className="font-bold text-emerald-300">
                  {ltTracerGas === 'helium' 
                    ? (isAr ? `ينفذ أسرع بـ ${ltCalculations.molecularFlowMultiplier.toFixed(2)}x ضعف مقارنة بالهواء` : `Passes ${ltCalculations.molecularFlowMultiplier.toFixed(2)}x faster than ambient air`)
                    : (isAr ? 'الغاز المرجعي (هواء محيط)' : 'Baseline air')}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[#1c2454] bg-[#040714] p-3" dir="ltr">
              <svg viewBox="0 0 600 94" className="w-full h-24" role="img" aria-label={isAr ? 'تدفق ذرات الهيليوم عبر ثقب التسريب إلى مطياف الكتلة' : 'Helium tracer flow across pinhole orifice to HMSLD mass spectrometer'}>
                <rect x="40" y="18" width="160" height="58" rx="6" fill="#0f172a" stroke="#38bdf8" />
                <text x="120" y="50" fill="#7dd3fc" fontSize="9.5" textAnchor="middle" fontFamily="monospace">
                  {ltTracerGas === 'helium' ? 'He-4 HOOD (High Drift)' : 'AMBIENT AIR'}
                </text>
                {/* Pinhole barrier */}
                <rect x="200" y="18" width="14" height="24" fill="#475569" />
                <rect x="200" y="52" width="14" height="24" fill="#475569" />
                {/* Helium atom stream */}
                <line x1="214" y1="47" x2="390" y2="47" stroke={ltTracerGas === 'helium' ? '#fbbf24' : '#94a3b8'} strokeWidth={Math.max(1.5, ltOrificeDiameterUm * 0.45)} className="sim-dash-flow-fast" />
                {[0, 1, 2].map((idx) => (
                  <circle
                    key={`he-${idx}`}
                    cx="214"
                    cy={47 + (idx - 1) * 2.5}
                    r={ltTracerGas === 'helium' ? 3.2 : 2.4}
                    fill={ltTracerGas === 'helium' ? '#fde047' : '#cbd5e1'}
                    className="sim-particle-stream"
                    style={{
                      animationDelay: `${idx * 0.5}s`,
                      animationDuration: ltTracerGas === 'helium' ? '1.15s' : '2.0s',
                    }}
                  />
                ))}
                {!ltCalculations.isAcceptable && (
                  <circle cx="214" cy="47" r="10" fill="none" stroke="#f43f5e" strokeOpacity="0.7" strokeWidth="1.5" className="sim-heat-ripple" />
                )}
                {/* Mass spec chamber */}
                <rect x="390" y="18" width="170" height="58" rx="6" fill="#1e1b4b" stroke={ltCalculations.isAcceptable ? '#34d399' : '#f43f5e'} strokeWidth="2" className={ltCalculations.isAcceptable ? '' : 'sim-pulse-glow'} />
                <text x="475" y="42" fill="#fde68a" fontSize="9.5" textAnchor="middle" fontFamily="monospace">HMSLD 10^{ltVacuumLevelExponent} mbar</text>
                <text x="475" y="58" fill={ltCalculations.isAcceptable ? '#6ee7b7' : '#fda4af'} fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
                  Q = {ltCalculations.actualLeakRate.toExponential(1)}
                </text>
              </svg>
            </div>

            <div className={`p-4 rounded-xl border flex items-center justify-between gap-3 ${
              ltCalculations.isAcceptable
                ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
                : 'bg-rose-950/30 border-rose-500/50 text-rose-200'
            }`}>
              <div className="flex items-center gap-2.5">
                {ltCalculations.isAcceptable ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
                <span className="font-bold text-xs sm:text-sm">
                  {ltCalculations.isAcceptable 
                    ? (isAr ? 'مطابق لمعايير الإحكام والتسريب (Tight & Acceptable)' : 'LEAK RATE COMPLIANT (PASSED)') 
                    : (isAr ? 'تسريب غير مقبول هندسياً (Excessive Leakage Detected)' : 'EXCESSIVE LEAKAGE (FAILED)')}
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/40 text-amber-300">
                ASME Sec V Art 10
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 13. RENDER: IRT STEFAN-BOLTZMANN & EMISSIVITY LAB */}
      {/* ========================================================================= */}
      {experimentId === 'exp-irt-blackbody-emissivity' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'درجة حرارة السطح الحقيقية (True Temp):' : 'True Surface Temperature:'}</label>
                <span className="font-mono text-amber-400 font-bold">{irtObjectTempC}°C</span>
              </div>
              <input
                type="range"
                min={20}
                max={350}
                value={irtObjectTempC}
                onChange={(e) => setIrtObjectTempC(parseInt(e.target.value) || 85)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">T = {irtCalculations.tempKelvin.toFixed(1)} K</span>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'معامل الانبعاثية السطحية (Emissivity ε):' : 'Surface Emissivity (ε):'}</label>
                <span className="font-mono text-rose-400 font-bold">{irtEmissivity.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.1}
                max={1.0}
                step={0.05}
                value={irtEmissivity}
                onChange={(e) => setIrtEmissivity(parseFloat(e.target.value) || 0.85)}
                className="w-full accent-rose-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0.1 (ألومنيوم مصقول)</span>
                <span>0.95 (مطاط/طلاء)</span>
              </div>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'حرارة الانعكاس المحيطية (Reflected Temp):' : 'Reflected Ambient Temp:'}</label>
                <span className="font-mono text-sky-400 font-bold">{irtReflectedAmbientTempC}°C</span>
              </div>
              <input
                type="range"
                min={10}
                max={60}
                value={irtReflectedAmbientTempC}
                onChange={(e) => setIrtReflectedAmbientTempC(parseInt(e.target.value) || 25)}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">Background Reflection</span>
            </div>
          </div>

          {/* Radiation Physics Radiance Display */}
          <div className="bg-[#050716] border border-[#1f285e] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b224d] pb-3">
              <div>
                <span className="text-[10px] font-mono text-slate-400 block">{isAr ? 'طول موجة الذروة الإشعاعية (قانون فين):' : 'Peak Emission Wavelength (Wien):'}</span>
                <span className="text-xl font-mono font-black text-rose-400">
                  λ_max = {irtCalculations.lambdaMaxUm.toFixed(2)} µm (نطاق LWIR)
                </span>
              </div>

              <div className="text-end font-mono text-xs">
                <span className="block text-slate-400 text-[10px]">{isAr ? 'إجمالي الفيض المشع (Stefan-Boltzmann):' : 'Total Radiated Power E:'}</span>
                <span className="font-bold text-amber-300 text-sm">{irtCalculations.emittedPowerWm2.toFixed(1)} W/m²</span>
              </div>
            </div>

            {/* Error Analysis Card: What happens without emissivity correction */}
            <div className="p-4 rounded-xl bg-[#0c102a] border border-[#1d275a] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">{isAr ? 'قراءة الكاميرا غير المعوَّضة (لو ضُبطت على ε = 1.0):' : 'Apparent Uncompensated Camera Reading (at ε = 1.0):'}</span>
                <span className="font-mono text-orange-400 font-bold text-sm">{irtCalculations.apparentUncompensatedC.toFixed(1)}°C</span>
              </div>
              <div className="flex items-center justify-between text-xs border-t border-[#1a234f] pt-2">
                <span className="text-slate-400">{isAr ? 'خطأ القياس الحراري الناتج عن تجاهل الانبعاثية:' : 'Thermal Error caused by uncalibrated emissivity:'}</span>
                <span className={`font-mono font-bold ${irtCalculations.measurementErrorC > 15 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  ΔError = ±{irtCalculations.measurementErrorC.toFixed(1)}°C
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[#1d275a] bg-[#040714] p-3" dir="ltr">
              <svg viewBox="0 0 600 96" className="w-full h-24" role="img" aria-label={isAr ? 'الإشعاع المنبعث مقابل المنعكس ومنحنى فين' : 'Emitted vs reflected infrared flux & Wien peak'}>
                <rect x="40" y="64" width="210" height="18" rx="4" fill="#334155" stroke="#64748b" />
                <text x="145" y="77" fill="#fde68a" fontSize="9" textAnchor="middle" fontFamily="monospace">Target {irtObjectTempC}°C (ε={irtEmissivity.toFixed(2)})</text>
                <rect x="460" y="16" width="54" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" />
                <text x="487" y="31" fill="#7dd3fc" fontSize="8.5" textAnchor="middle" fontFamily="monospace">IR CAM</text>
                <line x1="150" y1="64" x2="460" y2="28" stroke="#f43f5e" strokeWidth={Math.max(1.2, irtEmissivity * 4)} className="sim-dash-flow-fast" />
                <line x1="60" y1="22" x2="135" y2="64" stroke="#38bdf8" strokeWidth={Math.max(0.8, (1 - irtEmissivity) * 3.5)} className="sim-dash-flow" />
                <line x1="135" y1="64" x2="460" y2="34" stroke="#38bdf8" strokeWidth={Math.max(0.8, (1 - irtEmissivity) * 3.5)} className="sim-dash-flow" />
                <text x="315" y="88" fill="#cbd5e1" fontSize="9" fontFamily="monospace">λ_max={irtCalculations.lambdaMaxUm.toFixed(2)}µm · Refl={(1 - irtEmissivity).toFixed(2)}</text>
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 14. RENDER: IRT ELECTRICAL HOTSPOT EVALUATOR */}
      {/* ========================================================================= */}
      {experimentId === 'exp-irt-electrical-hotspot' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'حرارة النقطة الساخنة المفحوصة:' : 'Hotspot Measured Temp:'}</label>
                <span className="font-mono text-rose-400 font-bold">{irtComponentTempC}°C</span>
              </div>
              <input
                type="range"
                min={35}
                max={130}
                value={irtComponentTempC}
                onChange={(e) => setIrtComponentTempC(parseInt(e.target.value) || 68)}
                className="w-full accent-rose-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">Component Under Inspection</span>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold text-slate-200">{isAr ? 'حرارة المرجع الطبيعي (الطور المجاور):' : 'Baseline Reference Phase Temp:'}</label>
                <span className="font-mono text-sky-400 font-bold">{irtReferenceTempC}°C</span>
              </div>
              <input
                type="range"
                min={25}
                max={60}
                value={irtReferenceTempC}
                onChange={(e) => setIrtReferenceTempC(parseInt(e.target.value) || 36)}
                className="w-full accent-sky-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block">Normal Reference Baseline</span>
            </div>

            <div className="bg-[#0e1233] p-4 rounded-2xl border border-[#1e2759] space-y-2">
              <label className="font-bold text-slate-200 text-xs block">{isAr ? 'نوع المعدة الكهربائية:' : 'Electrical Asset Type:'}</label>
              <select
                value={irtComponentType}
                onChange={(e) => setIrtComponentType(e.target.value as any)}
                className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-xl p-2.5 font-bold cursor-pointer"
              >
                <option value="terminal_lug">{isAr ? 'كبل توصيل / كليمة (Cable Lug)' : 'Cable Terminal Lug'}</option>
                <option value="busbar_joint">{isAr ? 'وصلة قضبان توزيع (Busbar Joint)' : 'Bolted Busbar Joint'}</option>
                <option value="circuit_breaker">{isAr ? 'قاطع تيار رئيسي (Molded Case CB)' : 'Circuit Breaker Contact'}</option>
                <option value="transformer_bushing">{isAr ? 'جلبة محول قدرة (Transformer Bushing)' : 'Transformer Bushing'}</option>
              </select>
            </div>
          </div>

          {/* Severity Evaluation Card per NETA / NFPA 70B */}
          <div className={`p-5 rounded-2xl border-2 space-y-3 transition-all ${
            irtHotspotSeverity.severityLevel === 'normal' || irtHotspotSeverity.severityLevel === 'advisory'
              ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
              : irtHotspotSeverity.severityLevel === 'intermediate'
              ? 'bg-amber-950/30 border-amber-500/60 text-amber-200'
              : 'bg-rose-950/40 border-rose-500/80 text-rose-200'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 border-current/20">
              <div className="flex items-center gap-2.5">
                {irtHotspotSeverity.severityLevel === 'normal' ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-rose-400 shrink-0" />
                )}
                <div>
                  <h4 className="text-base font-black">
                    {irtHotspotSeverity.severityLevel === 'normal' && (isAr ? 'فروق حرارية متوازنة وسليمة' : 'NORMAL / BENIGN THERMAL BALANCE')}
                    {irtHotspotSeverity.severityLevel === 'advisory' && (isAr ? 'تنبيه استشاري طفيف (ADVISORY)' : 'ADVISORY NOTICE (MINOR HOTSPOT)')}
                    {irtHotspotSeverity.severityLevel === 'intermediate' && (isAr ? 'خلل حراري متوسط (MODERATE)' : 'MODERATE DEFICIENCY (ATTENTION REQ.)')}
                    {irtHotspotSeverity.severityLevel === 'serious' && (isAr ? 'خلل جسيم عالي الخطورة (SERIOUS)' : 'SERIOUS DEFICIENCY (PROMPT ACTION)')}
                    {irtHotspotSeverity.severityLevel === 'critical' && (isAr ? 'خطر حرج وداهم (CRITICAL EMERGENCY)' : 'CRITICAL EMERGENCY (IMMEDIATE TRIP)')}
                  </h4>
                  <span className="text-[11px] font-mono opacity-80 block">
                    {irtHotspotSeverity.standardCodeCitation}
                  </span>
                </div>
              </div>

              <div className="text-end font-mono">
                <span className="block text-[10px] opacity-80">{isAr ? 'الفارق الحراري النسبي ΔT:' : 'Relative Delta-T:'}</span>
                <span className="font-black text-base text-amber-300">
                  ΔT = +{irtHotspotSeverity.deltaTC.toFixed(1)}°C
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-semibold leading-relaxed font-sans">
              {isAr ? irtHotspotSeverity.correctiveActionAr : irtHotspotSeverity.correctiveActionEn}
            </p>
          </div>

          <div className="rounded-2xl border border-[#1e2759] bg-[#06091a] p-3" dir="ltr">
            <svg viewBox="0 0 600 94" className="w-full h-24" role="img" aria-label={isAr ? 'خريطة حرارية ثلاثية الطور لقضبان التوزيع' : 'Three-phase electrical busbar thermogram'}>
              <line x1="160" y1="46" x2="430" y2="46" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="2" className="sim-dash-flow-fast" />
              {[
                { label: 'L1 (Ref)', x: 110, temp: irtReferenceTempC, hot: false },
                { label: 'L2 (Hotspot)', x: 295, temp: irtComponentTempC, hot: true },
                { label: 'L3 (Ref)', x: 480, temp: irtReferenceTempC, hot: false },
              ].map((p) => (
                <g key={p.label}>
                  <rect x={p.x - 50} y="24" width="100" height="44" rx="6" fill={p.hot ? '#7f1d1d' : '#0f172a'} stroke={p.hot ? '#fbbf24' : '#38bdf8'} strokeWidth="1.8" className={p.hot ? 'sim-pulse-glow' : ''} />
                  {p.hot && (
                    <>
                      <circle cx={p.x} cy="46" r={Math.min(24, 10 + irtHotspotSeverity.deltaTC * 0.28)} fill="none" stroke="#fb923c" strokeOpacity="0.7" strokeWidth="1.5" className="sim-heat-ripple" />
                      <circle cx={p.x} cy="46" r={Math.min(20, 8 + irtHotspotSeverity.deltaTC * 0.25)} fill="#f97316" fillOpacity="0.65" className="sim-pulse-glow" />
                    </>
                  )}
                  <text x={p.x} y="49" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{p.label} · {p.temp}°C</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      )}
      {/* Unified 3D Spatial, 4D Timeline, 7D Digital Twin & Augmented Reality Lab — ONLY inside comprehensive simulator mode */}
      {scope === 'full' ? (
        <BookSimulatorSpatialAr4d7dPanel
          experimentId={experimentId}
          language={language}
          liveContext={spatialLiveContext}
        />
      ) : (() => {
        const fullTarget = getFullSimulatorTarget(experimentId, topicFocus);
        return (
          <div
            data-testid="lesson-open-full-simulator-bar"
            className="rounded-2xl border border-cyan-500/30 bg-[#0b122b] px-4 py-3 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="min-w-0 space-y-0.5">
              <div className="text-[11px] font-mono font-bold text-cyan-300">
                {isAr ? 'توضيح تفاعلي مُركَّز لموضوع هذه الصفحة فقط' : 'Focused micro-simulation for this lesson topic'}
              </div>
              <div className="text-xs text-slate-300">
                {isAr ? fullTarget.titleAr : fullTarget.titleEn}
              </div>
            </div>
            <button
              type="button"
              data-testid="lesson-open-full-simulator-btn"
              onClick={() => navigateToFullSimulator(fullTarget.practiceHash, fullTarget.workbenchMode, onOpenFullSimulator)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 px-3.5 py-2 text-xs font-black text-slate-950 transition cursor-pointer shrink-0"
            >
              <span>{isAr ? 'افتح المحاكي الشامل لهذا الباب' : 'Open Full Simulator'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        );
      })()}
    </div>
  );
};
