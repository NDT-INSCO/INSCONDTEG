import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Pause,
  Play,
  ShieldAlert,
  ShieldCheck,
  Thermometer,
  Waves,
  ArrowUpRight,
} from 'lucide-react';
import { Language } from '../../types';
import { PwhtInsideWeldInspectorPanel } from './PwhtInsideWeldLab';
import type { BookSpatialLiveContext } from '../../data/bookSimulatorsSpatialEngine';
import { BookSimulatorSpatialAr4d7dPanel } from './BookSimulatorSpatialAr4d7dPanel';
import { getFullSimulatorTarget } from '../../data/simulatorLessonAlignment';
import { navigateToFullSimulator } from '../../utils/labLessonBridge';

export type RemainingExperimentId =
  | 'exp-measurement-uncertainty'
  | 'exp-vt-weld-geometry'
  | 'exp-acoustic-impedance'
  | 'exp-welding-heat-wps'
  | 'exp-pwht-thermal-lab'
  | 'exp-corrosion-remaining-life'
  | 'exp-coating-dewpoint-lab'
  | 'exp-rbi-ffs-lab'
  | 'exp-qaqc-itp-lab'
  | 'exp-safety-qualification-lab';

export const REMAINING_EXPERIMENT_TITLES: Record<
  RemainingExperimentId,
  { ar: string; en: string }
> = {
  'exp-measurement-uncertainty': {
    ar: 'محاكي القياس وعدم اليقين وقواعد القرار (Calibration & Decision Rule)',
    en: 'Measurement Uncertainty, Bias & Decision Rule Lab',
  },
  'exp-vt-weld-geometry': {
    ar: 'محاكي قياس هندسة اللحام والمطابقة الكودية (AWS D1.1 / ASME VIII)',
    en: 'Calibrated Weld Geometry & Code Gauge Lab (AWS / ASME)',
  },
  'exp-acoustic-impedance': {
    ar: 'محاكي المعاوقة الصوتية وانعكاس الموجات واتساع الحزمة',
    en: 'Acoustic Impedance, Interface Reflection & Beam Spread Lab',
  },
  'exp-welding-heat-wps': {
    ar: 'محاكي طاقة القوس ومدخل الحرارة والتحقق من حدود WPS / PQR',
    en: 'Arc Energy, Heat Input & WPS/PQR Scope Validator',
  },
  'exp-pwht-thermal-lab': {
    ar: 'محاكي الدورة الحرارية PWHT وتجانس المزدوجات الحرارية',
    en: 'PWHT Thermal Cycle & Thermocouple Uniformity Lab',
  },
  'exp-corrosion-remaining-life': {
    ar: 'محاكي معدل التآكل والتنقير الموضعي والعمر المتبقي (API 510/570)',
    en: 'Corrosion Rate, Pitting Grid & API Remaining Life Lab',
  },
  'exp-coating-dewpoint-lab': {
    ar: 'محاكي نقطة الندى وهامش التبخّر وجهد فحص الثقوب (SSPC / ISO 8502)',
    en: 'Coating Dew-Point Margin, WFT/DFT & Holiday Voltage Lab',
  },
  'exp-rbi-ffs-lab': {
    ar: 'محاكي مصفوفة المخاطر RBI 5×5 وتقييم الصلاحية للخدمة (API 579/580)',
    en: 'RBI 5×5 Risk Matrix & API 579 Fitness-For-Service Lab',
  },
  'exp-qaqc-itp-lab': {
    ar: 'مدقق خطة الفحص والاختبار ITP ونقاط التوقف والتتبع الفني',
    en: 'QA/QC ITP Hold/Witness Gate & Traceability Auditor',
  },
  'exp-safety-qualification-lab': {
    ar: 'محاكي ميزانية الأمان الإشعاعي ALARA ونطاق تأهيل ISO 9712 / SNT-TC-1A',
    en: 'ALARA Radiation Dose Budget & Qualification Authority Lab',
  },
};

export function isRemainingExperimentId(id: string): id is RemainingExperimentId {
  return id in REMAINING_EXPERIMENT_TITLES;
}

interface RemainingLessonSimulatorsProps {
  experimentId: RemainingExperimentId;
  language: Language;
  scope?: 'lesson' | 'full';
  topicFocus?: string;
  initialPreset?: Record<string, number | string | boolean>;
  lessonTitleAr?: string;
  lessonTitleEn?: string;
  onOpenFullSimulator?: (hash: string) => void;
}

const ACOUSTIC_MEDIA: Record<
  string,
  { ar: string; en: string; density: number; velocity: number }
> = {
  water: { ar: 'ماء (Water)', en: 'Water', density: 1000, velocity: 1480 },
  plexiglas: { ar: 'إسفين بلكسي (Plexiglas)', en: 'Plexiglas Wedge', density: 1180, velocity: 2700 },
  steel: { ar: 'فولاذ كربوني (Carbon Steel)', en: 'Carbon Steel', density: 7850, velocity: 5920 },
  aluminum: { ar: 'ألمنيوم (Aluminum)', en: 'Aluminum', density: 2700, velocity: 6320 },
  titanium: { ar: 'تيتانيوم (Titanium)', en: 'Titanium', density: 4510, velocity: 6100 },
  air: { ar: 'فراغ هوائي (Air Gap)', en: 'Air Gap', density: 1.2, velocity: 343 },
};

export const RemainingLessonSimulators: React.FC<RemainingLessonSimulatorsProps> = ({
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

  // 1. Measurement Uncertainty & Guard-Band Lab
  const [trueThicknessMm, setTrueThicknessMm] = useState(10.0);
  const [velocityBiasPct, setVelocityBiasPct] = useState(2.5);
  const [randomJitterMm, setRandomJitterMm] = useState(0.12);
  const [minAcceptMm, setMinAcceptMm] = useState(9.6);
  const [decisionRule, setDecisionRule] = useState<'simple' | 'guard_band'>('guard_band');

  const measurementMetrics = useMemo(() => {
    const offsets = [-1.1, -0.4, 0.1, 0.5, 0.9];
    const biasedTrue = trueThicknessMm * (1 + velocityBiasPct / 100);
    const readings = offsets.map((k) => Number((biasedTrue + k * randomJitterMm).toFixed(3)));
    const mean = readings.reduce((a, b) => a + b, 0) / readings.length;
    const variance =
      readings.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / Math.max(1, readings.length - 1);
    const stdDev = Math.sqrt(variance);
    const expandedU = Math.max(0.05, 2 * Math.sqrt(Math.pow(stdDev, 2) + Math.pow(0.05, 2)));
    const guardLimitMm = minAcceptMm + expandedU;
    const thresholdUsed = decisionRule === 'guard_band' ? guardLimitMm : minAcceptMm;
    const isMeasuredAccepted = mean >= thresholdUsed;
    const isActuallyBelowMin = trueThicknessMm < minAcceptMm;
    const falseAcceptRisk = isMeasuredAccepted && isActuallyBelowMin;
    const inUncertaintyZone = mean >= minAcceptMm && mean < guardLimitMm;
    return {
      readings,
      mean,
      stdDev,
      expandedU,
      guardLimitMm,
      isMeasuredAccepted,
      falseAcceptRisk,
      inUncertaintyZone,
    };
  }, [trueThicknessMm, velocityBiasPct, randomJitterMm, minAcceptMm, decisionRule]);

  // 2. VT Weld Geometry & Calibrated Gauge Lab
  const [vtCode, setVtCode] = useState<'asme_viii' | 'aws_d11'>('asme_viii');
  const [vtPlateMm, setVtPlateMm] = useState(16);
  const [vtHiLoMm, setVtHiLoMm] = useState(1.2);
  const [vtUndercutMm, setVtUndercutMm] = useState(0.5);
  const [vtCapMm, setVtCapMm] = useState(2.8);
  const [vtToeDeg, setVtToeDeg] = useState(128);

  const vtGeoMetrics = useMemo(() => {
    const maxHiLo = vtCode === 'asme_viii' ? 1.6 : 2.0;
    const maxUndercut = vtCode === 'asme_viii' ? 0.8 : 1.0;
    const maxCap = vtPlateMm <= 13 ? 2.4 : vtPlateMm <= 25 ? 3.2 : 4.0;
    const minToe = 110;
    const passHiLo = vtHiLoMm <= maxHiLo;
    const passUndercut = vtUndercutMm <= maxUndercut;
    const passCap = vtCapMm <= maxCap;
    const passToe = vtToeDeg >= minToe;
    return {
      maxHiLo,
      maxUndercut,
      maxCap,
      minToe,
      passHiLo,
      passUndercut,
      passCap,
      passToe,
      allPass: passHiLo && passUndercut && passCap && passToe,
    };
  }, [vtCode, vtPlateMm, vtHiLoMm, vtUndercutMm, vtCapMm, vtToeDeg]);

  // 3. Acoustic Impedance & Reflection Lab
  const [acMedium1, setAcMedium1] = useState<string>('plexiglas');
  const [acMedium2, setAcMedium2] = useState<string>('steel');
  const [acFreqMhz, setAcFreqMhz] = useState<number>(4.0);
  const [acDiaMm, setAcDiaMm] = useState<number>(12);

  const acousticMetrics = useMemo(() => {
    const m1 = ACOUSTIC_MEDIA[acMedium1];
    const m2 = ACOUSTIC_MEDIA[acMedium2];
    const z1 = (m1.density * m1.velocity) / 1e6; // MRayl
    const z2 = (m2.density * m2.velocity) / 1e6; // MRayl
    const rCoeff = Math.pow((z2 - z1) / Math.max(0.0001, z2 + z1), 2);
    const tCoeff = Math.max(0, 1 - rCoeff);
    const lossDb = tCoeff > 1e-6 ? -10 * Math.log10(tCoeff) : 60;
    const wavelengthMm = m2.velocity / (acFreqMhz * 1000);
    const nearFieldMm = (Math.pow(acDiaMm, 2) * acFreqMhz * 1000) / (4 * m2.velocity);
    const sinTheta = Math.min(1, (1.22 * wavelengthMm) / Math.max(1, acDiaMm));
    const halfSpreadDeg = (Math.asin(sinTheta) * 180) / Math.PI;
    return { z1, z2, rCoeff, tCoeff, lossDb, wavelengthMm, nearFieldMm, halfSpreadDeg };
  }, [acMedium1, acMedium2, acFreqMhz, acDiaMm]);

  // 4. Welding Heat Input & WPS/PQR Validator
  const [weldVolts, setWeldVolts] = useState(24);
  const [weldAmps, setWeldAmps] = useState(170);
  const [weldSpeedMmMin, setWeldSpeedMmMin] = useState(180);
  const [weldProcess, setWeldProcess] = useState<'gtaw' | 'smaw' | 'saw'>('smaw');
  const [wpsMaxHeat, setWpsMaxHeat] = useState(1.8);
  const [pqrThickMm, setPqrThickMm] = useState(16);
  const [prodThickMm, setProdThickMm] = useState(28);

  const weldHeatMetrics = useMemo(() => {
    const eta = weldProcess === 'gtaw' ? 0.6 : weldProcess === 'smaw' ? 0.8 : 1.0;
    const arcEnergyKjMm = (weldVolts * weldAmps * 60) / (1000 * Math.max(20, weldSpeedMmMin));
    const heatInputKjMm = arcEnergyKjMm * eta;
    const maxQualifiedT = pqrThickMm * 2;
    const minQualifiedT = Math.max(1.5, Math.min(5, pqrThickMm * 0.5));
    const passHeat = heatInputKjMm <= wpsMaxHeat;
    const passThick = prodThickMm >= minQualifiedT && prodThickMm <= maxQualifiedT;
    return {
      eta,
      arcEnergyKjMm,
      heatInputKjMm,
      maxQualifiedT,
      minQualifiedT,
      passHeat,
      passThick,
      allPass: passHeat && passThick,
    };
  }, [weldVolts, weldAmps, weldSpeedMmMin, weldProcess, wpsMaxHeat, pqrThickMm, prodThickMm]);

  // 5. PWHT Thermal Cycle & Thermocouple Uniformity Lab
  const [pwhtWallMm, setPwhtWallMm] = useState(38);
  const [pwhtAlloy, setPwhtAlloy] = useState<'cs_p1' | 'p91_p5b'>('cs_p1');
  const [pwhtHeatRate, setPwhtHeatRate] = useState(140);
  const [pwhtSoakTemp, setPwhtSoakTemp] = useState(615);
  const [pwhtSoakMin, setPwhtSoakMin] = useState(90);
  const [pwhtTcSpread, setPwhtTcSpread] = useState(42);
  const [pwhtCyclePct, setPwhtCyclePct] = useState(52);
  const [pwhtIsPlaying, setPwhtIsPlaying] = useState(false);
  const [simPhasePct, setSimPhasePct] = useState(48);
  const [simIsPlaying, setSimIsPlaying] = useState(false);

  useEffect(() => {
    setSimIsPlaying(false);
    setSimPhasePct(48);
  }, [experimentId]);

  useEffect(() => {
    if (!simIsPlaying || experimentId === 'exp-pwht-thermal-lab') return;
    const id = window.setInterval(() => {
      setSimPhasePct((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 140);
    return () => window.clearInterval(id);
  }, [simIsPlaying, experimentId]);

  useEffect(() => {
    if (!pwhtIsPlaying || experimentId !== 'exp-pwht-thermal-lab') return;
    const id = window.setInterval(() => {
      setPwhtCyclePct((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 180);
    return () => window.clearInterval(id);
  }, [pwhtIsPlaying, experimentId]);

  const pwhtMetrics = useMemo(() => {
    const maxAllowedRate = Math.min(222, Math.max(55, (222 * 25) / Math.max(25, pwhtWallMm)));
    const reqMinSoak = pwhtWallMm <= 50 ? Math.max(60, Math.round(pwhtWallMm * 2.4)) : 120 + Math.round((pwhtWallMm - 50) * 0.6);
    const minTemp = pwhtAlloy === 'cs_p1' ? 595 : 745;
    const maxTemp = pwhtAlloy === 'cs_p1' ? 650 : 775;
    const maxSpread = pwhtAlloy === 'cs_p1' ? 83 : 40;
    const passRate = pwhtHeatRate <= maxAllowedRate;
    const passTemp = pwhtSoakTemp >= minTemp && pwhtSoakTemp <= maxTemp;
    const passSoak = pwhtSoakMin >= reqMinSoak;
    const passSpread = pwhtTcSpread <= maxSpread;

    // Live cycle temperature across 0..100% progress
    const t = pwhtCyclePct / 100;
    let liveTempC = 25;
    if (t < 0.14) {
      liveTempC = 25 + (200 - 25) * (t / 0.14);
    } else if (t < 0.36) {
      liveTempC = 200 + (pwhtSoakTemp - 200) * ((t - 0.14) / 0.22);
    } else if (t < 0.72) {
      liveTempC = pwhtSoakTemp;
    } else {
      liveTempC = pwhtSoakTemp - (pwhtSoakTemp - 85) * ((t - 0.72) / 0.28);
    }

    return {
      maxAllowedRate,
      reqMinSoak,
      minTemp,
      maxTemp,
      maxSpread,
      passRate,
      passTemp,
      passSoak,
      passSpread,
      liveTempC: Math.round(liveTempC),
      allPass: passRate && passTemp && passSoak && passSpread,
    };
  }, [pwhtWallMm, pwhtAlloy, pwhtHeatRate, pwhtSoakTemp, pwhtSoakMin, pwhtTcSpread, pwhtCyclePct]);

  // 6. Corrosion Rate & Remaining Life Lab
  const [corrPrevMm, setCorrPrevMm] = useState(12.4);
  const [corrCurrMm, setCorrCurrMm] = useState(11.2);
  const [corrYears, setCorrYears] = useState(4);
  const [corrReqMm, setCorrReqMm] = useState(8.8);
  const [corrMech, setCorrMech] = useState<'uniform' | 'pitting' | 'erosion'>('pitting');

  const corrMetrics = useMemo(() => {
    const deltaLoss = corrPrevMm - corrCurrMm;
    const negativeGrowthWarning = deltaLoss < 0;
    const effectiveLoss = Math.max(0.01, deltaLoss);
    const crMmYr = negativeGrowthWarning ? 0 : effectiveLoss / Math.max(0.5, corrYears);
    const allowanceMm = corrCurrMm - corrReqMm;
    const remainingLifeYr = crMmYr > 0 ? Math.max(0, allowanceMm / crMmYr) : 99;
    const nextIntervalYr = Math.min(10, Math.max(0.5, remainingLifeYr / 2));
    return {
      negativeGrowthWarning,
      crMmYr,
      allowanceMm,
      remainingLifeYr,
      nextIntervalYr,
      needsImmediateAction: allowanceMm <= 0 || remainingLifeYr < 2,
    };
  }, [corrPrevMm, corrCurrMm, corrYears, corrReqMm]);

  // 7. Coating Dew-Point Margin, Holiday Voltage & 4-Element Corrosion Cell Lab
  const [coatAirC, setCoatAirC] = useState(28);
  const [coatRhPct, setCoatRhPct] = useState(68);
  const [coatSteelC, setCoatSteelC] = useState(26);
  const [coatDftUm, setCoatDftUm] = useState(280);
  const [coatVsPct, setCoatVsPct] = useState(72);
  const [corrCellElements, setCorrCellElements] = useState({
    anode: true,
    cathode: true,
    path: true,
    electrolyte: true,
  });
  const isCorrosionActive =
    corrCellElements.anode &&
    corrCellElements.cathode &&
    corrCellElements.path &&
    corrCellElements.electrolyte;

  const coatMetrics = useMemo(() => {
    // Magnus formula approximation
    const a = 17.625;
    const b = 243.04;
    const gamma = Math.log(coatRhPct / 100) + (a * coatAirC) / (b + coatAirC);
    const dewPointC = (b * gamma) / (a - gamma);
    const marginC = coatSteelC - dewPointC;
    const passDew = marginC >= 3.0 && coatRhPct <= 85;
    const requiredWftUm = coatDftUm / Math.max(0.2, coatVsPct / 100);
    const dftMils = coatDftUm / 25.4;
    const isHighVoltageSpark = coatDftUm > 500;
    const sparkVoltage = isHighVoltageSpark ? Math.round(1250 * Math.sqrt(dftMils)) : 67.5;
    return { dewPointC, marginC, passDew, requiredWftUm, isHighVoltageSpark, sparkVoltage };
  }, [coatAirC, coatRhPct, coatSteelC, coatDftUm, coatVsPct]);

  // 8. RBI 5x5 Risk Matrix & API 579 FFS Lab
  const [rbiPofRaw, setRbiPofRaw] = useState<number>(4);
  const [rbiEffectiveness, setRbiEffectiveness] = useState<'A' | 'B' | 'C' | 'E'>('B');
  const [rbiCof, setRbiCof] = useState<number>(4); // 1=A .. 5=E
  const [ffsRsf, setFfsRsf] = useState<number>(0.88);
  const ffsRsfAllow = 0.90;

  const rbiMetrics = useMemo(() => {
    const credit = rbiEffectiveness === 'A' ? 2 : rbiEffectiveness === 'B' ? 1 : 0;
    const pofAdj = Math.max(1, Math.min(5, rbiPofRaw - credit));
    const score = pofAdj * rbiCof;
    let tier: 'low' | 'medium' | 'med_high' | 'high' = 'low';
    if (score >= 16 || (pofAdj >= 4 && rbiCof >= 4)) tier = 'high';
    else if (score >= 10) tier = 'med_high';
    else if (score >= 5) tier = 'medium';
    const ffsPass = ffsRsf >= ffsRsfAllow;
    const mawwpReductionPct = ffsPass ? 100 : Math.round((ffsRsf / ffsRsfAllow) * 100);
    return { pofAdj, score, tier, ffsPass, mawwpReductionPct };
  }, [rbiPofRaw, rbiEffectiveness, rbiCof, ffsRsf]);

  // 9. QA/QC ITP Gate Auditor
  const [itpChecks, setItpChecks] = useState({
    mtc: true,
    wpsWpq: true,
    ndtCal: true,
    holdSigned: false,
    witnessNotice: true,
  });

  const itpMetrics = useMemo(() => {
    const items = Object.values(itpChecks);
    const passedCount = items.filter(Boolean).length;
    const pct = Math.round((passedCount / items.length) * 100);
    const blockedByHold = !itpChecks.holdSigned;
    const canRelease = passedCount === items.length;
    return { passedCount, total: items.length, pct, blockedByHold, canRelease };
  }, [itpChecks]);

  // 10. Safety ALARA & Qualification Scope Lab
  const [safeMode, setSafeMode] = useState<'alara' | 'qual'>(() =>
    topicFocus === 'qual' ? 'qual' : 'alara'
  );
  useEffect(() => {
    if (topicFocus === 'qual') setSafeMode('qual');
    else if (topicFocus === 'alara') setSafeMode('alara');
  }, [topicFocus]);
  const [alaraDistM, setAlaraDistM] = useState(12);
  const [alaraMinutes, setAlaraMinutes] = useState(40);
  const [alaraHvls, setAlaraHvls] = useState(2);
  const [qualScheme, setQualScheme] = useState<'iso9712' | 'snttc1a'>('iso9712');
  const [qualLevel, setQualLevel] = useState<'L1' | 'L2' | 'L3'>('L2');
  const [changedEmployer, setChangedEmployer] = useState(false);
  const [api571Mechanism, setApi571Mechanism] = useState<'cui' | 'sulfidation' | 'htha' | 'mic'>('cui');
  const [ncrCapas, setNcrCapas] = useState({ rootCause: false, containment: true, preventiveAction: false });

  useEffect(() => {
    if (topicFocus === 'p91_martensite') {
      setPwhtAlloy('p91_p5b');
      setPwhtSoakTemp(760);
    } else if (topicFocus === 'hydrogen_bakeout') {
      setPwhtIsPlaying(false);
      setPwhtCyclePct(12);
    }
    if (topicFocus === 'pod_uncertainty') {
      setDecisionRule('guard_band');
    }
    if (!initialPreset) return;
    if (typeof initialPreset.trueThicknessMm === 'number') setTrueThicknessMm(initialPreset.trueThicknessMm);
    if (typeof initialPreset.velocityBiasPct === 'number') setVelocityBiasPct(initialPreset.velocityBiasPct);
    if (typeof initialPreset.randomJitterMm === 'number') setRandomJitterMm(initialPreset.randomJitterMm);
    if (initialPreset.decisionRule === 'simple' || initialPreset.decisionRule === 'guard_band') setDecisionRule(initialPreset.decisionRule);
    if (typeof initialPreset.vtHiLoMm === 'number') setVtHiLoMm(initialPreset.vtHiLoMm);
    if (typeof initialPreset.vtUndercutMm === 'number') setVtUndercutMm(initialPreset.vtUndercutMm);
    if (typeof initialPreset.vtCapMm === 'number') setVtCapMm(initialPreset.vtCapMm);
    if (typeof initialPreset.vtToeDeg === 'number') setVtToeDeg(initialPreset.vtToeDeg);
    if (typeof initialPreset.acMedium1 === 'string') setAcMedium1(initialPreset.acMedium1);
    if (typeof initialPreset.acMedium2 === 'string') setAcMedium2(initialPreset.acMedium2);
    if (typeof initialPreset.acFreqMhz === 'number') setAcFreqMhz(initialPreset.acFreqMhz);
    if (typeof initialPreset.weldVolts === 'number') setWeldVolts(initialPreset.weldVolts);
    if (typeof initialPreset.weldAmps === 'number') setWeldAmps(initialPreset.weldAmps);
    if (typeof initialPreset.weldSpeedMmMin === 'number') setWeldSpeedMmMin(initialPreset.weldSpeedMmMin);
    if (initialPreset.weldProcess === 'gtaw' || initialPreset.weldProcess === 'smaw' || initialPreset.weldProcess === 'saw') setWeldProcess(initialPreset.weldProcess);
    if (typeof initialPreset.pwhtWallMm === 'number') setPwhtWallMm(initialPreset.pwhtWallMm);
    if (initialPreset.pwhtAlloy === 'cs_p1' || initialPreset.pwhtAlloy === 'p91_p5b') setPwhtAlloy(initialPreset.pwhtAlloy);
    if (typeof initialPreset.pwhtHeatRate === 'number') setPwhtHeatRate(initialPreset.pwhtHeatRate);
    if (typeof initialPreset.pwhtSoakTemp === 'number') setPwhtSoakTemp(initialPreset.pwhtSoakTemp);
    if (typeof initialPreset.pwhtSoakMin === 'number') setPwhtSoakMin(initialPreset.pwhtSoakMin);
    if (typeof initialPreset.pwhtTcSpread === 'number') setPwhtTcSpread(initialPreset.pwhtTcSpread);
    if (typeof initialPreset.corrPrevMm === 'number') setCorrPrevMm(initialPreset.corrPrevMm);
    if (typeof initialPreset.corrCurrMm === 'number') setCorrCurrMm(initialPreset.corrCurrMm);
    if (typeof initialPreset.corrYears === 'number') setCorrYears(initialPreset.corrYears);
    if (typeof initialPreset.corrReqMm === 'number') setCorrReqMm(initialPreset.corrReqMm);
    if (typeof initialPreset.coatAirC === 'number') setCoatAirC(initialPreset.coatAirC);
    if (typeof initialPreset.coatRhPct === 'number') setCoatRhPct(initialPreset.coatRhPct);
    if (typeof initialPreset.coatSteelC === 'number') setCoatSteelC(initialPreset.coatSteelC);
    if (typeof initialPreset.coatDftUm === 'number') setCoatDftUm(initialPreset.coatDftUm);
    if (typeof initialPreset.rbiPofRaw === 'number') setRbiPofRaw(initialPreset.rbiPofRaw);
    if (initialPreset.rbiEffectiveness === 'A' || initialPreset.rbiEffectiveness === 'B' || initialPreset.rbiEffectiveness === 'C' || initialPreset.rbiEffectiveness === 'E') setRbiEffectiveness(initialPreset.rbiEffectiveness);
    if (typeof initialPreset.rbiCof === 'number') setRbiCof(initialPreset.rbiCof);
    if (typeof initialPreset.ffsRsf === 'number') setFfsRsf(initialPreset.ffsRsf);
    if (typeof initialPreset.alaraDistM === 'number') setAlaraDistM(initialPreset.alaraDistM);
    if (typeof initialPreset.alaraMinutes === 'number') setAlaraMinutes(initialPreset.alaraMinutes);
    if (typeof initialPreset.alaraHvls === 'number') setAlaraHvls(initialPreset.alaraHvls);
    if (initialPreset.qualScheme === 'iso9712' || initialPreset.qualScheme === 'snttc1a') setQualScheme(initialPreset.qualScheme);
    if (initialPreset.qualLevel === 'L1' || initialPreset.qualLevel === 'L2' || initialPreset.qualLevel === 'L3') setQualLevel(initialPreset.qualLevel);
    if (typeof initialPreset.changedEmployer === 'boolean') setChangedEmployer(initialPreset.changedEmployer);
  }, [experimentId, topicFocus, initialPreset]);

  const safetyQualMetrics = useMemo(() => {
    // Reference 40 Ci Ir-192 beam attenuated by HVLs
    const doseRate1mUSvHr = 40 * 5200 * 10 * Math.pow(0.5, alaraHvls);
    const doseAtDistUSvHr = doseRate1mUSvHr / Math.pow(Math.max(1, alaraDistM), 2);
    const shiftDoseUSv = (doseAtDistUSvHr * alaraMinutes) / 60;
    const isAlaraSafe = shiftDoseUSv <= 50; // tight shift target 50 uSv
    const portable = qualScheme === 'iso9712';
    const validWithCurrentEmployer = portable || !changedEmployer;
    const canCalibrate = validWithCurrentEmployer;
    const canSignEval = validWithCurrentEmployer && (qualLevel === 'L2' || qualLevel === 'L3');
    const canApproveProcedure = validWithCurrentEmployer && qualLevel === 'L3';
    return {
      doseAtDistUSvHr,
      shiftDoseUSv,
      isAlaraSafe,
      portable,
      validWithCurrentEmployer,
      canCalibrate,
      canSignEval,
      canApproveProcedure,
    };
  }, [alaraDistM, alaraMinutes, alaraHvls, qualScheme, qualLevel, changedEmployer]);

  const spatialLiveContext: BookSpatialLiveContext = useMemo(() => {
    switch (experimentId) {
      case 'exp-measurement-uncertainty':
        return {
          primaryMetric: `Mean ${measurementMetrics.mean.toFixed(2)} mm · U(k=2)=±${measurementMetrics.expandedU.toFixed(2)} mm`,
          secondaryMetric: decisionRule === 'guard_band' ? 'Guard Band Active' : 'Simple Rule',
          status: measurementMetrics.falseAcceptRisk ? 'fail' : measurementMetrics.inUncertaintyZone ? 'warn' : 'pass',
          thicknessMm: trueThicknessMm,
          intensity01: 0.78,
        };
      case 'exp-vt-weld-geometry':
        return {
          primaryMetric: `Hi-Lo ${vtHiLoMm.toFixed(1)} · Cap ${vtCapMm.toFixed(1)} · Toe ${vtToeDeg}°`,
          secondaryMetric: vtCode.toUpperCase(),
          status: vtGeoMetrics.allPass ? 'pass' : 'fail',
          thicknessMm: vtPlateMm,
          angleDeg: vtToeDeg,
          intensity01: 0.8,
        };
      case 'exp-acoustic-impedance':
        return {
          primaryMetric: `R=${(acousticMetrics.rCoeff * 100).toFixed(1)}% · T=${(acousticMetrics.tCoeff * 100).toFixed(1)}%`,
          secondaryMetric: `N=${acousticMetrics.nearFieldMm.toFixed(1)} mm`,
          status: acousticMetrics.tCoeff > 0.2 ? 'pass' : 'warn',
          angleDeg: acousticMetrics.halfSpreadDeg,
          intensity01: 0.85,
        };
      case 'exp-welding-heat-wps':
        return {
          primaryMetric: `HI=${weldHeatMetrics.heatInputKjMm.toFixed(2)} kJ/mm`,
          secondaryMetric: `PQR Range ≤ ${weldHeatMetrics.maxQualifiedT} mm`,
          status: weldHeatMetrics.allPass ? 'pass' : 'fail',
          thicknessMm: prodThickMm,
          intensity01: Math.min(1, weldHeatMetrics.heatInputKjMm / 2.5),
        };
      case 'exp-pwht-thermal-lab':
        return {
          primaryMetric: `${pwhtMetrics.liveTempC}°C (Soak ${pwhtSoakTemp}°C)`,
          secondaryMetric: `Spread ${pwhtTcSpread}°C`,
          status: pwhtMetrics.allPass ? 'pass' : 'warn',
          thicknessMm: pwhtWallMm,
          intensity01: Math.min(1, pwhtMetrics.liveTempC / 780),
        };
      case 'exp-corrosion-remaining-life':
        return {
          primaryMetric: `CR=${corrMetrics.crMmYr.toFixed(2)} mm/yr · RL=${corrMetrics.remainingLifeYr.toFixed(1)} yr`,
          secondaryMetric: `Next API=${corrMetrics.nextIntervalYr.toFixed(1)} yr`,
          status: corrMetrics.needsImmediateAction ? 'fail' : 'pass',
          thicknessMm: corrCurrMm,
          intensity01: corrMetrics.needsImmediateAction ? 0.95 : 0.65,
        };
      case 'exp-coating-dewpoint-lab':
        return {
          primaryMetric: `ΔT=${coatMetrics.marginC.toFixed(1)}°C · WFT=${coatMetrics.requiredWftUm.toFixed(0)} µm`,
          secondaryMetric: `${coatMetrics.sparkVoltage} V`,
          status: coatMetrics.passDew ? 'pass' : 'fail',
          thicknessMm: coatDftUm / 1000,
          intensity01: 0.75,
        };
      case 'exp-rbi-ffs-lab':
        return {
          primaryMetric: `Risk=${rbiMetrics.tier.toUpperCase()} · RSF=${ffsRsf.toFixed(2)}`,
          secondaryMetric: rbiMetrics.ffsPass ? 'Full MAWP' : `Rerate ≤${rbiMetrics.mawwpReductionPct}%`,
          status: rbiMetrics.tier === 'high' || !rbiMetrics.ffsPass ? 'fail' : rbiMetrics.tier === 'med_high' ? 'warn' : 'pass',
          intensity01: Math.min(1, rbiMetrics.score / 25),
        };
      case 'exp-qaqc-itp-lab':
        return {
          primaryMetric: `${itpMetrics.pct}% (${itpMetrics.passedCount}/${itpMetrics.total})`,
          secondaryMetric: itpMetrics.canRelease ? 'MDR Release' : 'HOLD Gate Locked',
          status: itpMetrics.canRelease ? 'pass' : itpMetrics.blockedByHold ? 'fail' : 'warn',
          intensity01: itpMetrics.pct / 100,
        };
      case 'exp-safety-qualification-lab':
      default:
        return {
          primaryMetric: `${safetyQualMetrics.shiftDoseUSv.toFixed(1)} µSv (${qualScheme.toUpperCase()})`,
          secondaryMetric: safetyQualMetrics.isAlaraSafe ? 'ALARA Safe' : 'Dose Alert',
          status: safetyQualMetrics.isAlaraSafe && safetyQualMetrics.validWithCurrentEmployer ? 'pass' : 'fail',
          intensity01: Math.min(1, safetyQualMetrics.shiftDoseUSv / 80),
        };
    }
  }, [
    experimentId,
    measurementMetrics,
    decisionRule,
    trueThicknessMm,
    vtHiLoMm,
    vtCapMm,
    vtToeDeg,
    vtCode,
    vtGeoMetrics,
    vtPlateMm,
    acousticMetrics,
    weldHeatMetrics,
    prodThickMm,
    pwhtMetrics,
    pwhtSoakTemp,
    pwhtTcSpread,
    pwhtWallMm,
    corrMetrics,
    corrCurrMm,
    coatMetrics,
    coatDftUm,
    rbiMetrics,
    ffsRsf,
    itpMetrics,
    safetyQualMetrics,
    qualScheme,
  ]);

  return (
    <div
      className="bg-[#0a0d26] border border-[#232b64] rounded-2xl p-4 sm:p-6 space-y-5 shadow-xl"
      data-testid={`simulator-${experimentId}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1c2352]">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
          <h4 className="text-sm sm:text-base font-black text-white">
            {REMAINING_EXPERIMENT_TITLES[experimentId][language]}
          </h4>
        </div>
        <span className="rounded-lg border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-[10px] font-mono text-amber-300">
          {isAr ? 'محاكي هندسي تفاعلي' : 'Interactive Engineering Lab'}
        </span>
      </div>

      {/* 1. MEASUREMENT UNCERTAINTY */}
      {experimentId === 'exp-measurement-uncertainty' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200">
                <span>{isAr ? 'السمك الحقيقي' : 'True Thickness'}</span>
                <span className="font-mono text-sky-300 font-bold">{trueThicknessMm.toFixed(2)} mm</span>
              </div>
              <input type="range" min={8.8} max={10.8} step={0.05} value={trueThicknessMm} onChange={(e) => setTrueThicknessMm(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200">
                <span>{isAr ? 'انحياز سرعة الصوت' : 'Velocity Bias'}</span>
                <span className="font-mono text-amber-300 font-bold">{velocityBiasPct >= 0 ? `+${velocityBiasPct}` : velocityBiasPct}%</span>
              </div>
              <input type="range" min={-6} max={6} step={0.5} value={velocityBiasPct} onChange={(e) => setVelocityBiasPct(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200">
                <span>{isAr ? 'تشتت التكرارية (±)' : 'Jitter (±)'}</span>
                <span className="font-mono text-purple-300 font-bold">±{randomJitterMm.toFixed(2)} mm</span>
              </div>
              <input type="range" min={0.02} max={0.35} step={0.02} value={randomJitterMm} onChange={(e) => setRandomJitterMm(Number(e.target.value))} className="w-full accent-purple-400 cursor-pointer" />
            </label>
            <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
              <span className="text-xs text-slate-200 block">{isAr ? 'قاعدة القرار' : 'Decision Rule'}</span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setDecisionRule('simple')} className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${decisionRule === 'simple' ? 'bg-amber-500 text-slate-950' : 'bg-[#151b46] text-slate-300'}`}>
                  {isAr ? 'بسيط' : 'Simple'}
                </button>
                <button type="button" onClick={() => setDecisionRule('guard_band')} className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold cursor-pointer ${decisionRule === 'guard_band' ? 'bg-amber-500 text-slate-950' : 'bg-[#151b46] text-slate-300'}`}>
                  {isAr ? 'نطاق أمان' : 'Guard Band'}
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <button
              type="button"
              data-testid={`sim-4d-play-${experimentId}`}
              onClick={() => setSimIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3 py-1.5 cursor-pointer"
            >
              {simIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              <span>{simIsPlaying ? (isAr ? 'إيقاف 4D' : 'Pause 4D') : (isAr ? 'تشغيل مسح القراءات 4D' : 'Play 4D Shots')}</span>
            </button>
            <div className="flex items-center gap-2 flex-1 min-w-[180px] max-w-sm">
              <input
                type="range"
                data-testid={`sim-4d-slider-${experimentId}`}
                aria-label={isAr ? 'تقدم اللقطات الخمس 4D' : '4D Shot sequence progress'}
                min={0}
                max={100}
                step={1}
                value={simPhasePct}
                onChange={(e) => {
                  setSimIsPlaying(false);
                  setSimPhasePct(Number(e.target.value));
                }}
                className="flex-1 accent-amber-400 cursor-pointer"
              />
              <span className="font-mono font-bold text-amber-300 tabular-nums">{simPhasePct}%</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-4 space-y-3" dir="ltr">
            <svg viewBox="0 0 600 108" className="w-full h-28" role="img" aria-label={isAr ? 'منحنى توزيع القياسات ونطاق الأمان' : 'Measurement uncertainty & guard band distribution'}>
              <line x1="40" y1="62" x2="560" y2="62" stroke="#334155" strokeWidth="2" />
              {(() => {
                const mapX = (v: number) => 40 + ((Math.min(11.4, Math.max(8.4, v)) - 8.4) / 3.0) * 520;
                const xMin = mapX(minAcceptMm);
                const xGuard = mapX(measurementMetrics.guardLimitMm);
                const xTrue = mapX(trueThicknessMm);
                const xMean = mapX(measurementMetrics.mean);
                const sigmaPx = Math.max(12, Math.min(80, measurementMetrics.stdDev * 170));
                const bellPath = `M ${xMean - sigmaPx * 2.2} 62 Q ${xMean - sigmaPx} 62 ${xMean - sigmaPx * 0.5} 34 Q ${xMean} 16 ${xMean + sigmaPx * 0.5} 34 Q ${xMean + sigmaPx} 62 ${xMean + sigmaPx * 2.2} 62`;
                const activeShotIdx = Math.min(4, Math.floor((simPhasePct / 100) * 5));
                return (
                  <>
                    <path d={bellPath} fill="#a855f7" fillOpacity="0.16" stroke="#c084fc" strokeWidth="1.5" className="sim-smooth-geom" />
                    <path d={bellPath} fill="none" stroke="#e9d5ff" strokeOpacity="0.55" strokeWidth="1.8" className="sim-dash-flow sim-smooth-geom" />
                    <rect x={xMin} y={32} width={Math.max(4, xGuard - xMin)} height={46} fill="#f59e0b" fillOpacity="0.22" className="sim-pulse-glow" />
                    <line x1={xMin} y1={18} x2={xMin} y2={88} stroke="#ef4444" strokeWidth="2" className="sim-dash-flow" />
                    <text x={xMin} y={13} fill="#fca5a5" fontSize="10" textAnchor="middle">t_min {minAcceptMm.toFixed(2)}</text>
                    <line x1={xGuard} y1={24} x2={xGuard} y2={88} stroke="#f59e0b" strokeWidth="2" className="sim-smooth-geom" />
                    <text x={xGuard} y={100} fill="#fcd34d" fontSize="10" textAnchor="middle">Guard {measurementMetrics.guardLimitMm.toFixed(2)}</text>
                    <line x1={xTrue} y1={24} x2={xTrue} y2={82} stroke="#38bdf8" strokeWidth="2" className="sim-smooth-geom" />
                    <text x={xTrue} y={20} fill="#7dd3fc" fontSize="9" textAnchor="middle">True</text>
                    {measurementMetrics.readings.map((r, i) => {
                      const revealed = simPhasePct >= i * 18;
                      const isCurrent = i === activeShotIdx;
                      return (
                        <g key={i} opacity={revealed ? 1 : 0.2}>
                          {isCurrent && (
                            <circle cx={mapX(r)} cy={62} r={10} fill="none" stroke="#38bdf8" strokeWidth="1.5" className="sim-pulse-glow" />
                          )}
                          <circle cx={mapX(r)} cy={62} r={isCurrent ? 6 : 4.5} fill={isCurrent ? '#fbbf24' : '#a855f7'} stroke="#f8fafc" strokeWidth="1.2" />
                        </g>
                      );
                    })}
                  </>
                );
              })()}
            </svg>
            <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-300 font-mono">
              <span>Mean = {measurementMetrics.mean.toFixed(3)} mm</span>
              <span>StdDev = ±{measurementMetrics.stdDev.toFixed(3)} mm</span>
              <span>U(k=2) = ±{measurementMetrics.expandedU.toFixed(3)} mm</span>
            </div>
          </div>

          <div className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-xs ${
            measurementMetrics.falseAcceptRisk
              ? 'border-rose-500/50 bg-rose-500/10 text-rose-200'
              : measurementMetrics.inUncertaintyZone
              ? 'border-amber-500/50 bg-amber-500/10 text-amber-200'
              : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
          }`}>
            {measurementMetrics.falseAcceptRisk ? <AlertTriangle className="w-5 h-5 shrink-0" /> : <CheckCircle2 className="w-5 h-5 shrink-0" />}
            <div>
              <p className="font-black">
                {measurementMetrics.falseAcceptRisk
                  ? (isAr ? 'خطر قبول كاذب! الانحياز أظهر القطعة مطابقة وهي دون الحد' : 'FALSE ACCEPT RISK! Bias masked an undersized wall')
                  : measurementMetrics.inUncertaintyZone
                  ? (isAr ? 'داخل منطقة عدم اليقين (Guard Band) — غير حاسم' : 'IN UNCERTAINTY ZONE — Indeterminate')
                  : measurementMetrics.isMeasuredAccepted
                  ? (isAr ? 'مقبول بثقة خارج هامش عدم اليقين' : 'ACCEPTED WITH GUARD-BAND CONFIDENCE')
                  : (isAr ? 'مرفوض — القراءة أقل من حد القبول' : 'REJECTED — Below acceptance threshold')}
              </p>
              <p className="mt-1 opacity-90">
                {isAr ? 'القاعدة: الدقة = القرب من الحقيقي، والتكرارية = تقارب القراءات. عدم اليقين يفرض نطاق حماية عند الحدود.' : 'Rule: Precision (jitter) ≠ Accuracy (bias). Always check velocity calibration before reporting decimals.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 2. VT WELD GEOMETRY */}
      {experimentId === 'exp-vt-weld-geometry' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
              <label className="text-xs text-slate-200 block">{isAr ? 'الكود الحاكم' : 'Governing Code'}</label>
              <select value={vtCode} onChange={(e) => setVtCode(e.target.value as any)} className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-lg p-2 font-bold cursor-pointer">
                <option value="asme_viii">ASME Sec VIII Div 1</option>
                <option value="aws_d11">AWS D1.1 Structural</option>
              </select>
            </div>
            {topicFocus !== 'fillet_throat' && (
              <>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'تدرج Hi-Lo' : 'Hi-Lo Misalignment'}</span><span className="font-mono text-amber-300 font-bold">{vtHiLoMm.toFixed(1)} mm</span></div>
                  <input type="range" min={0} max={3.5} step={0.1} value={vtHiLoMm} onChange={(e) => setVtHiLoMm(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'عمق القطع السفلي Undercut' : 'Undercut Depth'}</span><span className="font-mono text-rose-300 font-bold">{vtUndercutMm.toFixed(1)} mm</span></div>
                  <input type="range" min={0} max={2.0} step={0.1} value={vtUndercutMm} onChange={(e) => setVtUndercutMm(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
                </label>
              </>
            )}
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{topicFocus === 'fillet_throat' ? (isAr ? 'ساق لحام الزاوية Leg' : 'Fillet Leg Size') : (isAr ? 'تاج اللحام Cap Height' : 'Cap Reinforcement')}</span><span className="font-mono text-sky-300 font-bold">{vtCapMm.toFixed(1)} mm</span></div>
              <input type="range" min={0.5} max={12} step={0.5} value={vtCapMm} onChange={(e) => setVtCapMm(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
            </label>
            {topicFocus !== 'fillet_throat' && (
              <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'زاوية أصبع اللحام Toe Angle' : 'Weld Toe Angle'}</span><span className="font-mono text-emerald-300 font-bold">{vtToeDeg}°</span></div>
                <input type="range" min={85} max={155} step={1} value={vtToeDeg} onChange={(e) => setVtToeDeg(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </label>
            )}
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'سماكة اللوح' : 'Plate Thickness'}</span><span className="font-mono text-slate-300 font-bold">{vtPlateMm} mm</span></div>
              <input type="range" min={8} max={36} step={1} value={vtPlateMm} onChange={(e) => setVtPlateMm(Number(e.target.value))} className="w-full accent-slate-400 cursor-pointer" />
            </label>
          </div>

          {topicFocus === 'fillet_throat' && (
            <div className="rounded-xl border border-amber-500/35 bg-[#0d1438] p-3.5 text-xs flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-bold text-amber-300">{isAr ? 'حساب الحنجرة الفعلية للحام الزاوية (Actual Throat = 0.707 × Leg)' : 'Fillet Effective Throat (a = 0.707 × Leg)'}</div>
                <div className="text-slate-300 mt-0.5">{isAr ? `الساق المقاسة ${vtCapMm.toFixed(1)} mm تعطي حنجرة نظرية ${(vtCapMm * 0.707).toFixed(2)} mm` : `Measured Leg ${vtCapMm.toFixed(1)} mm yields ${(vtCapMm * 0.707).toFixed(2)} mm theoretical throat`}</div>
              </div>
              <span className="font-mono font-black text-emerald-300">{(vtCapMm * 0.707).toFixed(2)} mm</span>
            </div>
          )}

          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <button
              type="button"
              data-testid={`sim-4d-play-${experimentId}`}
              onClick={() => setSimIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3 py-1.5 cursor-pointer"
            >
              {simIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
              <span>{simIsPlaying ? (isAr ? 'إيقاف المحدد' : 'Pause Gauge') : (isAr ? 'تحريك مقياس Bridge Cam' : 'Slide Bridge Cam Gauge')}</span>
            </button>
            <div className="flex items-center gap-2 flex-1 min-w-[180px] max-w-sm">
              <input
                type="range"
                data-testid={`sim-4d-slider-${experimentId}`}
                aria-label={isAr ? 'موضع مقياس اللحام' : 'Weld gauge sweep position'}
                min={0}
                max={100}
                step={1}
                value={simPhasePct}
                onChange={(e) => {
                  setSimIsPlaying(false);
                  setSimPhasePct(Number(e.target.value));
                }}
                className="flex-1 accent-amber-400 cursor-pointer"
              />
              <span className="font-mono font-bold text-amber-300 tabular-nums">{simPhasePct}%</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-4" dir="ltr">
            <svg viewBox="0 0 600 142" className="w-full h-36" role="img" aria-label={isAr ? 'مقطع هندسة اللحام ومقياس التدرج' : 'Weld cross-section geometry with Bridge Cam gauge'}>
              <rect x="40" y="74" width="215" height="45" fill="#1e293b" stroke="#475569" />
              <rect x="345" y={74 - vtHiLoMm * 5} width="215" height="45" fill="#1e293b" stroke="#475569" />
              <path
                d={`M 250 74 Q 252 ${74 + vtUndercutMm * 7} 260 74 Q 300 ${74 - vtCapMm * 8} 340 74 Q 348 ${74 - vtHiLoMm * 5 + vtUndercutMm * 7} 350 ${74 - vtHiLoMm * 5} L 340 119 L 260 119 Z`}
                fill="#0284c7"
                fillOpacity="0.45"
                stroke={vtGeoMetrics.allPass ? '#34d399' : '#f43f5e'}
                strokeWidth="2"
                className="sim-smooth-geom"
              />
              {/* Animated sliding Bridge Cam / Hi-Lo Gauge */}
              {(() => {
                const gaugeX = 205 + (simPhasePct / 100) * 190;
                const capPeakY = 74 - vtCapMm * 8;
                return (
                  <g transform={`translate(${gaugeX - 30}, 0)`} style={{ transition: 'transform 160ms ease-out' }}>
                    <rect x="0" y="24" width="60" height="16" rx="3" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
                    <line x1="30" y1="40" x2="30" y2={Math.max(44, capPeakY)} stroke="#fbbf24" strokeWidth="2.5" className="sim-dash-flow-fast" />
                    <circle cx="30" cy={Math.max(44, capPeakY)} r="8" fill="none" stroke="#38bdf8" strokeOpacity="0.55" strokeWidth="1.2" className="sim-heat-ripple" />
                    <circle cx="30" cy={Math.max(44, capPeakY)} r="3.5" fill="#38bdf8" className="sim-pulse-glow" />
                    <text x="30" y="35" fill="#fde68a" fontSize="8" fontFamily="monospace" textAnchor="middle">CAM GAUGE</text>
                  </g>
                );
              })()}
              <text x="300" y="16" fill="#cbd5e1" fontSize="11" textAnchor="middle">
                Cap: {vtCapMm.toFixed(1)}mm (max {vtGeoMetrics.maxCap}) | Undercut: {vtUndercutMm.toFixed(1)}mm | Hi-Lo: {vtHiLoMm.toFixed(1)}mm
              </text>
            </svg>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { ok: vtGeoMetrics.passHiLo, title: isAr ? 'استقامة Hi-Lo' : 'Hi-Lo', detail: `${vtHiLoMm.toFixed(1)} / ${vtGeoMetrics.maxHiLo} mm` },
              { ok: vtGeoMetrics.passUndercut, title: isAr ? 'القطع السفلي' : 'Undercut', detail: `${vtUndercutMm.toFixed(1)} / ${vtGeoMetrics.maxUndercut} mm` },
              { ok: vtGeoMetrics.passCap, title: isAr ? 'تاج اللحام' : 'Reinforcement', detail: `${vtCapMm.toFixed(1)} / ${vtGeoMetrics.maxCap} mm` },
              { ok: vtGeoMetrics.passToe, title: isAr ? 'زاوية Toe' : 'Toe Angle', detail: `${vtToeDeg}° ≥ ${vtGeoMetrics.minToe}°` },
            ].map((item, idx) => (
              <div key={idx} className={`rounded-xl border p-2.5 flex items-center gap-2 ${item.ok ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
                {item.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                <div>
                  <div className="font-bold">{item.title}</div>
                  <div className="font-mono text-[10px]">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. ACOUSTIC IMPEDANCE & BEAM SPREAD */}
      {experimentId === 'exp-acoustic-impedance' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {topicFocus !== 'near_field_spread' && (
              <>
                <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
                  <label className="text-xs text-slate-200 block">{isAr ? 'الوسط الأول' : 'Medium 1'}</label>
                  <select value={acMedium1} onChange={(e) => setAcMedium1(e.target.value)} className="w-full bg-[#141a45] border border-[#253278] text-sky-300 text-xs rounded-lg p-2 font-bold cursor-pointer">
                    {Object.entries(ACOUSTIC_MEDIA).map(([k, m]) => <option key={k} value={k}>{m[language]}</option>)}
                  </select>
                </div>
                <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
                  <label className="text-xs text-slate-200 block">{isAr ? 'الوسط الثاني' : 'Medium 2'}</label>
                  <select value={acMedium2} onChange={(e) => setAcMedium2(e.target.value)} className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-lg p-2 font-bold cursor-pointer">
                    {Object.entries(ACOUSTIC_MEDIA).map(([k, m]) => <option key={k} value={k}>{m[language]}</option>)}
                  </select>
                </div>
              </>
            )}
            {topicFocus !== 'impedance_mismatch' && (
              <>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'التردد (MHz)' : 'Frequency'}</span><span className="font-mono text-emerald-300 font-bold">{acFreqMhz.toFixed(1)} MHz</span></div>
                  <input type="range" min={1} max={10} step={0.5} value={acFreqMhz} onChange={(e) => setAcFreqMhz(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'قطر البلورة (mm)' : 'Element Dia'}</span><span className="font-mono text-purple-300 font-bold">{acDiaMm} mm</span></div>
                  <input type="range" min={6} max={24} step={1} value={acDiaMm} onChange={(e) => setAcDiaMm(Number(e.target.value))} className="w-full accent-purple-400 cursor-pointer" />
                </label>
              </>
            )}
          </div>
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-3" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs" dir={isAr ? 'rtl' : 'ltr'}>
              <button
                type="button"
                data-testid={`sim-4d-play-${experimentId}`}
                onClick={() => setSimIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3 py-1.5 cursor-pointer"
              >
                {simIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{simIsPlaying ? (isAr ? 'إيقاف الموجة' : 'Pause Wave') : (isAr ? 'إطلاق نبضة المعاوقة 4D' : 'Pulse Acoustic Wave 4D')}</span>
              </button>
              <div className="flex items-center gap-2 flex-1 min-w-[180px] max-w-sm">
                <input
                  type="range"
                  data-testid={`sim-4d-slider-${experimentId}`}
                  aria-label={isAr ? 'زمن انتقال الموجة الصوتية' : 'Acoustic wave propagation timeline'}
                  min={0}
                  max={100}
                  step={1}
                  value={simPhasePct}
                  onChange={(e) => {
                    setSimIsPlaying(false);
                    setSimPhasePct(Number(e.target.value));
                  }}
                  className="flex-1 accent-sky-400 cursor-pointer"
                />
                <span className="font-mono font-bold text-sky-300 tabular-nums">{simPhasePct}%</span>
              </div>
            </div>
            <svg viewBox="0 0 600 140" className="w-full h-36" role="img" aria-label={isAr ? 'انتشار وانعكاس الموجة عبر حد Z1 و Z2' : 'Acoustic impedance boundary reflection & beam spread'}>
              <rect x="30" y="20" width="240" height="100" rx="6" fill="#0f172a" stroke="#0284c7" strokeOpacity="0.6" />
              <rect x="270" y="20" width="300" height="100" rx="6" fill="#1e1b4b" stroke="#f59e0b" strokeOpacity="0.6" />
              <line x1="270" y1="14" x2="270" y2="126" stroke="#fbbf24" strokeWidth="2.5" strokeDasharray="5 3" />
              <rect x="34" y="48" width="14" height="44" rx="2" fill="#38bdf8" />
              <text x="150" y="34" fill="#7dd3fc" fontSize="10" textAnchor="middle" fontFamily="monospace">Z1 = {acousticMetrics.z1.toFixed(2)} MRayl</text>
              <text x="420" y="34" fill="#fcd34d" fontSize="10" textAnchor="middle" fontFamily="monospace">Z2 = {acousticMetrics.z2.toFixed(2)} MRayl</text>
              {(() => {
                const nearEnd = Math.min(545, 285 + Math.min(180, acousticMetrics.nearFieldMm * 1.4));
                const spreadPx = Math.min(36, Math.max(8, acousticMetrics.halfSpreadDeg * 0.9));
                const tFrac = simPhasePct / 100;
                const incX = tFrac <= 0.5 ? 48 + (tFrac / 0.5) * 220 : 268;
                const postFrac = Math.max(0, (tFrac - 0.5) / 0.5);
                const refX = 268 - postFrac * 210;
                const transX = 272 + postFrac * 280;
                return (
                  <>
                    {/* Near field Fresnel zone & far field divergence cone */}
                    <polygon
                      points={`270,58 ${nearEnd},58 565,${70 - spreadPx} 565,${70 + spreadPx} ${nearEnd},82 270,82`}
                      fill="#10b981"
                      fillOpacity={Math.max(0.08, acousticMetrics.tCoeff * 0.28)}
                    />
                    <line x1={nearEnd} y1="45" x2={nearEnd} y2="95" stroke="#34d399" strokeDasharray="3 3" strokeWidth="1.2" />
                    <text x={nearEnd} y="112" fill="#6ee7b7" fontSize="9" textAnchor="middle">N={acousticMetrics.nearFieldMm.toFixed(1)}mm</text>
                    {/* Incident beam */}
                    <line x1="48" y1="70" x2="268" y2="70" stroke="#38bdf8" strokeWidth="2.5" className="sim-dash-flow" />
                    {tFrac <= 0.5 && <circle cx={incX} cy="70" r="6" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />}
                    {/* Reflected wave R */}
                    <line x1="268" y1="84" x2="52" y2="84" stroke="#f43f5e" strokeWidth={Math.max(1.2, acousticMetrics.rCoeff * 4)} className="sim-dash-flow" />
                    {tFrac > 0.5 && acousticMetrics.rCoeff > 0.02 && (
                      <circle cx={refX} cy="84" r={3 + acousticMetrics.rCoeff * 4} fill="#fb7185" stroke="#fff" strokeWidth="1" />
                    )}
                    {/* Transmitted wave T */}
                    <line x1="272" y1="70" x2="555" y2="70" stroke="#34d399" strokeWidth={Math.max(1, acousticMetrics.tCoeff * 4)} className="sim-dash-flow" />
                    {tFrac > 0.5 && acousticMetrics.tCoeff > 0.02 && (
                      <circle cx={transX} cy="70" r={3 + acousticMetrics.tCoeff * 4} fill="#34d399" stroke="#fff" strokeWidth="1" />
                    )}
                    <text x="155" y="102" fill="#fda4af" fontSize="9" textAnchor="middle">R = {(acousticMetrics.rCoeff * 100).toFixed(1)}%</text>
                    <text x="420" y="102" fill="#6ee7b7" fontSize="9" textAnchor="middle">T = {(acousticMetrics.tCoeff * 100).toFixed(1)}% (θ=±{acousticMetrics.halfSpreadDeg.toFixed(1)}°)</text>
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">Z1 / Z2</div><div className="text-sm font-black text-sky-300">{acousticMetrics.z1.toFixed(2)} / {acousticMetrics.z2.toFixed(2)} MRayl</div></div>
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'الانعكاس R / النفاذ T' : 'Reflected R / Trans T'}</div><div className="text-sm font-black text-amber-300">{(acousticMetrics.rCoeff * 100).toFixed(1)}% / {(acousticMetrics.tCoeff * 100).toFixed(1)}%</div></div>
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'طول المجال القريب N' : 'Near Field N'}</div><div className="text-sm font-black text-emerald-300">{acousticMetrics.nearFieldMm.toFixed(1)} mm</div></div>
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'نصف زاوية الاتساع θ' : 'Half Spread θ'}</div><div className="text-sm font-black text-purple-300">{acousticMetrics.halfSpreadDeg.toFixed(1)}° (λ={acousticMetrics.wavelengthMm.toFixed(2)}mm)</div></div>
          </div>
          <div className={`rounded-xl border p-3 text-xs flex items-center gap-2 ${acousticMetrics.rCoeff > 0.9 ? 'border-rose-500/50 bg-rose-500/10 text-rose-200' : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'}`}>
            {acousticMetrics.rCoeff > 0.9 ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <Waves className="w-4 h-4 shrink-0" />}
            <span>
              {acousticMetrics.rCoeff > 0.9
                ? (isAr ? `انعكاس شبه كامل (${(acousticMetrics.rCoeff * 100).toFixed(2)}%) — فجوة الهواء تمنع انتقال الصوت بدون Couplant!` : `Near-total reflection (${(acousticMetrics.rCoeff * 100).toFixed(2)}%) — Air gap blocks transmission without couplant!`)
                : (isAr ? `فاقد الإدخال عبر الحد الفاصل ≈ ${acousticMetrics.lossDb.toFixed(1)} dB.` : `Interface transmission loss ≈ ${acousticMetrics.lossDb.toFixed(1)} dB.`)}
            </span>
          </div>
        </div>
      )}

      {/* 4. WELDING HEAT INPUT & WPS/PQR */}
      {experimentId === 'exp-welding-heat-wps' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topicFocus !== 'wps_pqr_scope' && (
              <>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'الجهد (V)' : 'Voltage (V)'}</span><span className="font-mono text-amber-300 font-bold">{weldVolts} V</span></div>
                  <input type="range" min={12} max={36} step={1} value={weldVolts} onChange={(e) => setWeldVolts(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'التيار (A)' : 'Current (A)'}</span><span className="font-mono text-sky-300 font-bold">{weldAmps} A</span></div>
                  <input type="range" min={60} max={360} step={5} value={weldAmps} onChange={(e) => setWeldAmps(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'سرعة السحب (mm/min)' : 'Travel Speed'}</span><span className="font-mono text-emerald-300 font-bold">{weldSpeedMmMin} mm/min</span></div>
                  <input type="range" min={60} max={450} step={10} value={weldSpeedMmMin} onChange={(e) => setWeldSpeedMmMin(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
                </label>
                <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
                  <label className="text-xs text-slate-200 block">{isAr ? 'العملية ومعامل الكفاءة η' : 'Process & Efficiency η'}</label>
                  <select value={weldProcess} onChange={(e) => setWeldProcess(e.target.value as any)} className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-lg p-2 font-bold cursor-pointer">
                    <option value="gtaw">GTAW (η = 0.6)</option>
                    <option value="smaw">SMAW / GMAW (η = 0.8)</option>
                    <option value="saw">SAW (η = 1.0)</option>
                  </select>
                </div>
              </>
            )}
            {topicFocus !== 'heat_input' && (
              <>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'سمك عينة PQR' : 'PQR Coupon T'}</span><span className="font-mono text-purple-300 font-bold">{pqrThickMm} mm</span></div>
                  <input type="range" min={6} max={32} step={1} value={pqrThickMm} onChange={(e) => setPqrThickMm(Number(e.target.value))} className="w-full accent-purple-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'سمك الإنتاج الفعلي' : 'Production Thickness'}</span><span className="font-mono text-rose-300 font-bold">{prodThickMm} mm</span></div>
                  <input type="range" min={3} max={60} step={1} value={prodThickMm} onChange={(e) => setProdThickMm(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
                </label>
              </>
            )}
          </div>
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-3" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs" dir={isAr ? 'rtl' : 'ltr'}>
              <button
                type="button"
                data-testid={`sim-4d-play-${experimentId}`}
                onClick={() => setSimIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3 py-1.5 cursor-pointer"
              >
                {simIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{simIsPlaying ? (isAr ? 'إيقاف القوس' : 'Pause Arc') : (isAr ? 'تحريك قوس اللحام 4D' : 'Run Welding Arc 4D')}</span>
              </button>
              <div className="flex items-center gap-2 flex-1 min-w-[180px] max-w-sm">
                <input
                  type="range"
                  data-testid={`sim-4d-slider-${experimentId}`}
                  aria-label={isAr ? 'مسار شعلة اللحام 4D' : 'Welding torch travel progress'}
                  min={0}
                  max={100}
                  step={1}
                  value={simPhasePct}
                  onChange={(e) => {
                    setSimIsPlaying(false);
                    setSimPhasePct(Number(e.target.value));
                  }}
                  className="flex-1 accent-amber-400 cursor-pointer"
                />
                <span className="font-mono font-bold text-amber-300 tabular-nums">{simPhasePct}%</span>
              </div>
            </div>
            <svg viewBox="0 0 600 132" className="w-full h-32" role="img" aria-label={isAr ? 'مقطع قوس اللحام ومنطقة التأثر الحراري HAZ' : 'Welding arc heat input and HAZ profile'}>
              {(() => {
                const torchX = 75 + (simPhasePct / 100) * 450;
                const hazR = Math.min(44, Math.max(14, weldHeatMetrics.heatInputKjMm * 15));
                const thickBarW = Math.min(220, (prodThickMm / Math.max(1, weldHeatMetrics.maxQualifiedT)) * 160);
                return (
                  <>
                    <rect x="40" y="72" width="520" height="44" rx="4" fill="#1e293b" stroke="#475569" />
                    {/* Deposited weld bead behind torch */}
                    <rect x="65" y="65" width={Math.max(8, torchX - 65)} height="11" rx="4" fill="#64748b" />
                    {/* Glowing HAZ halo */}
                    <ellipse cx={torchX} cy="74" rx={hazR * 1.4} ry={hazR * 0.55} fill={weldHeatMetrics.passHeat ? '#f59e0b' : '#ef4444'} fillOpacity="0.32" className="sim-pulse-glow" />
                    {/* Torch electrode + Arc plasma */}
                    <polygon points={`${torchX - 6},16 ${torchX + 6},16 ${torchX + 3},44 ${torchX - 3},44`} fill="#94a3b8" />
                    <polygon points={`${torchX - 4},44 ${torchX + 4},44 ${torchX + 10},72 ${torchX - 10},72`} fill="#38bdf8" fillOpacity="0.7" className="sim-pulse-glow" />
                    <circle cx={torchX} cy="72" r="8" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
                    {/* PQR Qualification Envelope bar */}
                    <rect x="340" y="16" width="210" height="16" rx="4" fill="#0f172a" stroke="#334155" />
                    <rect x="340" y="16" width="160" height="16" rx="4" fill="#10b981" fillOpacity="0.25" />
                    <rect x="340" y="19" width={thickBarW} height="10" rx="3" fill={weldHeatMetrics.passThick ? '#34d399' : '#fb7185'} />
                    <text x="445" y="44" fill="#cbd5e1" fontSize="9" textAnchor="middle" fontFamily="monospace">
                      Prod {prodThickMm}mm / Max 2T={weldHeatMetrics.maxQualifiedT}mm
                    </text>
                    <text x="50" y="28" fill="#fcd34d" fontSize="10" fontFamily="monospace">
                      HI={weldHeatMetrics.heatInputKjMm.toFixed(2)} kJ/mm · η={weldHeatMetrics.eta}
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            {topicFocus !== 'wps_pqr_scope' && (
              <div className={`rounded-xl border p-3.5 flex items-center gap-2.5 ${weldHeatMetrics.passHeat ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
                <Flame className="w-5 h-5 shrink-0" />
                <div>
                  <div className="font-black">HI = {weldHeatMetrics.heatInputKjMm.toFixed(2)} kJ/mm (Arc = {weldHeatMetrics.arcEnergyKjMm.toFixed(2)} kJ/mm)</div>
                  <div className="opacity-85">{weldHeatMetrics.passHeat ? (isAr ? `ضمن حد WPS (${wpsMaxHeat} kJ/mm)` : `Within WPS limit (≤ ${wpsMaxHeat} kJ/mm)`) : (isAr ? `تجاوز حد WPS — ارفع سرعة اللحام أو خفض التيار` : `Exceeds WPS max heat input — increase travel speed or reduce current`)}</div>
                </div>
              </div>
            )}
            {topicFocus !== 'heat_input' && (
              <div className={`rounded-xl border p-3.5 flex items-center gap-2.5 ${weldHeatMetrics.passThick ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
                {weldHeatMetrics.passThick ? <CheckCircle2 className="w-5 h-5 shrink-0" /> : <AlertTriangle className="w-5 h-5 shrink-0" />}
                <div>
                  <div className="font-black">{isAr ? 'نطاق سماكة PQR المؤهل (ASME IX):' : 'ASME IX Qualified Range:'} {weldHeatMetrics.minQualifiedT}–{weldHeatMetrics.maxQualifiedT} mm</div>
                  <div className="opacity-85">{weldHeatMetrics.passThick ? (isAr ? `سمك الإنتاج ${prodThickMm}mm مغطى بالـ PQR` : `Production ${prodThickMm}mm is covered`) : (isAr ? `سمك الإنتاج ${prodThickMm}mm خارج النطاق — يلزم PQR جديد` : `Out of 2T qualified range — requalification required`)}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. PWHT THERMAL CYCLE & INTERNAL WELD METALLURGY */}
      {experimentId === 'exp-pwht-thermal-lab' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
              <label className="text-xs text-slate-200 block">{isAr ? 'فئة السبيكة' : 'Material P-Number'}</label>
              <select value={pwhtAlloy} onChange={(e) => { const v = e.target.value as 'cs_p1' | 'p91_p5b'; setPwhtAlloy(v); setPwhtSoakTemp(v === 'cs_p1' ? 615 : 760); }} className="w-full bg-[#141a45] border border-[#253278] text-amber-300 text-xs rounded-lg p-2 font-bold cursor-pointer">
                <option value="cs_p1">P-No.1 Carbon Steel (595–650°C)</option>
                <option value="p91_p5b">P-No.5B Cr-Mo / P91 (745–775°C)</option>
              </select>
            </div>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'سماكة الجدار' : 'Wall Thickness'}</span><span className="font-mono text-sky-300 font-bold">{pwhtWallMm} mm</span></div>
              <input type="range" min={12} max={100} step={2} value={pwhtWallMm} onChange={(e) => setPwhtWallMm(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'معدل التسخين (°C/hr)' : 'Heating Rate'}</span><span className="font-mono text-amber-300 font-bold">{pwhtHeatRate} °C/hr</span></div>
              <input type="range" min={50} max={240} step={5} value={pwhtHeatRate} onChange={(e) => setPwhtHeatRate(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'حرارة النقع (Soak °C)' : 'Soak Temp'}</span><span className="font-mono text-rose-300 font-bold">{pwhtSoakTemp}°C</span></div>
              <input type="range" min={540} max={800} step={5} value={pwhtSoakTemp} onChange={(e) => setPwhtSoakTemp(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'زمن النقع (min)' : 'Soak Duration'}</span><span className="font-mono text-emerald-300 font-bold">{pwhtSoakMin} min</span></div>
              <input type="range" min={30} max={240} step={5} value={pwhtSoakMin} onChange={(e) => setPwhtSoakMin(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'فرق المزدوجات ΔT' : 'TC Spread ΔT'}</span><span className="font-mono text-purple-300 font-bold">{pwhtTcSpread}°C</span></div>
              <input type="range" min={5} max={110} step={5} value={pwhtTcSpread} onChange={(e) => setPwhtTcSpread(Number(e.target.value))} className="w-full accent-purple-400 cursor-pointer" />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {[
              { ok: pwhtMetrics.passRate, label: isAr ? 'معدل التسخين' : 'Ramp Rate', val: `${pwhtHeatRate} ≤ ${pwhtMetrics.maxAllowedRate.toFixed(0)} °C/hr` },
              { ok: pwhtMetrics.passTemp, label: isAr ? 'نطاق النقع' : 'Soak Temp', val: `${pwhtSoakTemp} [${pwhtMetrics.minTemp}-${pwhtMetrics.maxTemp}]°C` },
              { ok: pwhtMetrics.passSoak, label: isAr ? 'زمن النقع' : 'Hold Time', val: `${pwhtSoakMin} ≥ ${pwhtMetrics.reqMinSoak} min` },
              { ok: pwhtMetrics.passSpread, label: isAr ? 'تجانس TC' : 'TC Spread', val: `${pwhtTcSpread} ≤ ${pwhtMetrics.maxSpread}°C` },
            ].map((item, idx) => (
              <div key={idx} className={`rounded-xl border p-2.5 flex items-center gap-2 ${item.ok ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
                {item.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                <div><div className="font-bold">{item.label}</div><div className="font-mono text-[10px]">{item.val}</div></div>
              </div>
            ))}
          </div>

          {/* Interactive Thermal Cycle Timeline & ASME Time-Temperature Curve */}
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  data-testid="pwht-lab-play-btn"
                  onClick={() => setPwhtIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3 py-1.5 cursor-pointer"
                >
                  {pwhtIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                  <span>{pwhtIsPlaying ? (isAr ? 'إيقاف' : 'Pause') : (isAr ? 'تشغيل الدورة' : 'Play Cycle')}</span>
                </button>
                <span className="text-xs font-mono text-amber-300 font-bold tabular-nums">
                  {pwhtMetrics.liveTempC}°C ({pwhtCyclePct}%)
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { pct: 0, labelAr: 'بعد اللحام', labelEn: 'As-Welded' },
                  { pct: 12, labelAr: 'تسخين مسبق', labelEn: 'Preheat H₂' },
                  { pct: 26, labelAr: 'صعود', labelEn: 'Ramp' },
                  { pct: 54, labelAr: 'نقع وتخميد', labelEn: 'Soak' },
                  { pct: 86, labelAr: 'تبريد محكوم', labelEn: 'Cool' },
                ].map((stage) => (
                  <button
                    key={stage.pct}
                    type="button"
                    data-testid={`pwht-lab-stage-${stage.pct}`}
                    onClick={() => {
                      setPwhtIsPlaying(false);
                      setPwhtCyclePct(stage.pct);
                    }}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold cursor-pointer ${
                      Math.abs(pwhtCyclePct - stage.pct) <= 6
                        ? 'bg-sky-500/25 border-sky-400 text-sky-200'
                        : 'bg-[#0e1233] border-[#253278] text-slate-300 hover:border-sky-400/60'
                    }`}
                  >
                    {isAr ? stage.labelAr : stage.labelEn}
                  </button>
                ))}
              </div>
            </div>

            <label className="block space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300 font-mono">
                <span>{isAr ? 'تحريك شريط زمن المعالجة الحرارية (Time →):' : 'Scrub Thermal Cycle Progress (Time →):'}</span>
                <span className="text-sky-300 font-bold tabular-nums">{pwhtCyclePct}% · {pwhtMetrics.liveTempC}°C</span>
              </div>
              <input
                type="range"
                data-testid="pwht-lab-cycle-slider"
                min={0}
                max={100}
                step={1}
                value={pwhtCyclePct}
                onChange={(e) => {
                  setPwhtIsPlaying(false);
                  setPwhtCyclePct(Number(e.target.value));
                }}
                className="w-full accent-orange-400 cursor-pointer"
              />
            </label>

            <div dir="ltr">
              <svg viewBox="0 0 640 155" className="w-full h-36" role="img" aria-label={isAr ? 'منحنى ASME PWHT الحراري الحي' : 'Live ASME PWHT Time-Temperature Curve'}>
                {(() => {
                  const mapX = (pct: number) => 46 + (pct / 100) * 565;
                  const mapY = (temp: number) => 132 - ((Math.min(840, Math.max(0, temp)) - 0) / 840) * 116;
                  const yMinSoak = mapY(pwhtMetrics.maxTemp);
                  const yMaxSoak = mapY(pwhtMetrics.minTemp);
                  const ac1Temp = pwhtAlloy === 'cs_p1' ? 727 : 785;
                  const yAc1 = mapY(ac1Temp);

                  const p0 = `${mapX(0)},${mapY(25)}`;
                  const p1 = `${mapX(14)},${mapY(200)}`;
                  const p2 = `${mapX(36)},${mapY(pwhtSoakTemp)}`;
                  const p3 = `${mapX(72)},${mapY(pwhtSoakTemp)}`;
                  const p4 = `${mapX(100)},${mapY(85)}`;

                  const halfSpread = pwhtTcSpread / 2;
                  const upperLine = `${mapX(0)},${mapY(25 + halfSpread * 0.2)} ${mapX(14)},${mapY(200 + halfSpread * 0.5)} ${mapX(36)},${mapY(pwhtSoakTemp + halfSpread)} ${mapX(72)},${mapY(pwhtSoakTemp + halfSpread)} ${mapX(100)},${mapY(85 + halfSpread * 0.2)}`;
                  const lowerLine = `${mapX(0)},${mapY(Math.max(20, 25 - halfSpread * 0.2))} ${mapX(14)},${mapY(200 - halfSpread * 0.5)} ${mapX(36)},${mapY(pwhtSoakTemp - halfSpread)} ${mapX(72)},${mapY(pwhtSoakTemp - halfSpread)} ${mapX(100)},${mapY(Math.max(40, 85 - halfSpread * 0.2))}`;

                  const curX = mapX(pwhtCyclePct);
                  const curY = mapY(pwhtMetrics.liveTempC);

                  return (
                    <>
                      {/* Ac1 Danger Ceiling */}
                      <rect x="46" y="10" width="565" height={Math.max(4, yAc1 - 10)} fill="#ef4444" fillOpacity="0.14" />
                      <line x1="46" y1={yAc1} x2="611" y2={yAc1} stroke="#f87171" strokeWidth="1.3" className="sim-dash-flow" />
                      <text x="606" y={Math.max(20, yAc1 - 4)} fill="#fca5a5" fontSize="9.5" textAnchor="end">
                        Ac1 Danger ({ac1Temp}°C)
                      </text>

                      {/* Target Soak Band */}
                      <rect x="46" y={yMinSoak} width="565" height={Math.max(4, yMaxSoak - yMinSoak)} fill="#10b981" fillOpacity="0.16" />
                      <text x="52" y={yMinSoak + 10} fill="#6ee7b7" fontSize="9">
                        Soak Window {pwhtMetrics.minTemp}–{pwhtMetrics.maxTemp}°C
                      </text>

                      {/* Axes */}
                      <line x1="46" y1="132" x2="611" y2="132" stroke="#334155" strokeWidth="1.5" />
                      <line x1="46" y1="14" x2="46" y2="132" stroke="#334155" strokeWidth="1.5" />

                      {/* TC Spread Envelopes */}
                      <polyline points={upperLine} fill="none" stroke="#a855f7" strokeWidth="1.2" opacity="0.85" className="sim-dash-flow" />
                      <polyline points={lowerLine} fill="none" stroke="#38bdf8" strokeWidth="1.2" opacity="0.85" className="sim-dash-flow" />

                      {/* Main Mean Thermal Curve */}
                      <polyline points={`${p0} ${p1} ${p2} ${p3} ${p4}`} fill="none" stroke="#f59e0b" strokeWidth="2.8" strokeLinejoin="round" />
                      <polyline points={`${p0} ${p1} ${p2} ${p3} ${p4}`} fill="none" stroke="#fef08a" strokeOpacity="0.55" strokeWidth="2" strokeLinejoin="round" className="sim-dash-flow-fast" />

                      {/* Live Scrubber Marker */}
                      <line x1={curX} y1="14" x2={curX} y2="132" stroke="#fbbf24" strokeWidth="1.2" className="sim-dash-flow sim-smooth-geom" />
                      <circle cx={curX} cy={curY} r="10.5" fill="none" stroke="#f97316" strokeOpacity="0.65" strokeWidth="1.5" className="sim-heat-ripple sim-smooth-geom" />
                      <circle cx={curX} cy={curY} r="5.5" fill="#f97316" stroke="#fff7ed" strokeWidth="2" className="sim-pulse-glow sim-smooth-geom" />
                      <text x={Math.min(570, Math.max(85, curX))} y={Math.max(24, curY - 10)} fill="#fde68a" fontSize="10" fontWeight="bold" textAnchor="middle">
                        {pwhtMetrics.liveTempC}°C
                      </text>
                    </>
                  );
                })()}
              </svg>
            </div>
          </div>

          {/* Inside the Weld & HAZ Physics Inspector */}
          <PwhtInsideWeldInspectorPanel
            language={language}
            alloyFamily={pwhtAlloy === 'cs_p1' ? 'P1' : 'P5B'}
            liveTempC={pwhtMetrics.liveTempC}
            targetSoakC={pwhtSoakTemp}
            soakMin={pwhtSoakMin}
            cycleProgress01={pwhtCyclePct / 100}
            rampRateCPerHr={pwhtHeatRate}
            tcSpreadC={pwhtTcSpread}
          />
        </div>
      )}

      {/* 6. CORROSION & REMAINING LIFE */}
      {experimentId === 'exp-corrosion-remaining-life' && (
        <div className="space-y-4">
          {topicFocus === 'api_damage_571' && (
            <div className="rounded-xl border border-amber-500/35 bg-[#0e1233] p-3.5 space-y-2 text-xs">
              <div className="font-bold text-amber-300">
                {isAr ? 'آلية التلف الحاكمة وفق API RP 571 وتقنية الفحص المناسبة:' : 'API RP 571 Damage Mechanism & Optimal NDE Method:'}
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'cui', ar: 'التآكل تحت العزل (CUI)', en: 'CUI (Under Insulation)' },
                  { id: 'sulfidation', ar: 'تآكل الكبريتيد عالي الحرارة', en: 'High-Temp Sulfidation' },
                  { id: 'htha', ar: 'الهجوم الهيدروجيني HTHA', en: 'HTHA (Hydrogen Attack)' },
                  { id: 'mic', ar: 'التآكل الميكروبي MIC', en: 'MIC (Localized Pitting)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setApi571Mechanism(m.id as any)}
                    className={`px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer ${
                      api571Mechanism === m.id
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-[#141a45] text-slate-300 border-[#253278]'
                    }`}
                  >
                    {isAr ? m.ar : m.en}
                  </button>
                ))}
              </div>
              <p className="text-slate-300 leading-relaxed">
                {api571Mechanism === 'cui'
                  ? (isAr ? 'التقنية الموصى بها: الأشعة المماسية/المحوسبة (RT Profile) أو التيارات الدوامية النبضية (PEC) دون إزالة العزل بالكامل.' : 'Recommended NDE: Profile RT or Pulsed Eddy Current (PEC) without full insulation stripping.')
                  : api571Mechanism === 'sulfidation'
                    ? (isAr ? 'التقنية الموصى بها: قياس السماكة بالموجات فوق الصوتية عالية الحرارة مع تحقق PMI لمحتوى الكروم/السيليكون.' : 'Recommended NDE: High-temp UT thickness grid plus PMI verification of Cr/Si alloy content.')
                    : api571Mechanism === 'htha'
                      ? (isAr ? 'التقنية الموصى بها: دمج PAUT + TOFD مع تحليل تشتت الموجات أو TFM لأن الشروخ تبدأ مجهرية بين الحبيبات (AUBT/TOFD/PAUT).' : 'Recommended NDE: Combined AUBT, TOFD, and TFM/PAUT — simple UT thickness meters miss early intergranular micro-fissuring.')
                      : (isAr ? 'التقنية الموصى بها: مسح B-Scan/C-Scan بالموجات فوق الصوتية أو MFL في قاع الخزان لكشف النُقَر الموضعية العميقة.' : 'Recommended NDE: Ultrasonic C-scan corrosion mapping or MFL floor scanning to catch deep localized pits.')}
              </p>
            </div>
          )}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'السمك السابق t_prev' : 'Prev Thickness'}</span><span className="font-mono text-sky-300 font-bold">{corrPrevMm.toFixed(1)} mm</span></div>
              <input type="range" min={8} max={22} step={0.1} value={corrPrevMm} onChange={(e) => setCorrPrevMm(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'السمك الحالي t_actual' : 'Actual Thickness'}</span><span className="font-mono text-amber-300 font-bold">{corrCurrMm.toFixed(1)} mm</span></div>
              <input type="range" min={6} max={22} step={0.1} value={corrCurrMm} onChange={(e) => setCorrCurrMm(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'السنوات المنقضية ΔY' : 'Elapsed Years'}</span><span className="font-mono text-emerald-300 font-bold">{corrYears} yr</span></div>
              <input type="range" min={1} max={15} step={0.5} value={corrYears} onChange={(e) => setCorrYears(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
            </label>
            <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
              <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'الحد الأدنى الإنشائي t_req' : 'Required t_req'}</span><span className="font-mono text-rose-300 font-bold">{corrReqMm.toFixed(1)} mm</span></div>
              <input type="range" min={5} max={15} step={0.1} value={corrReqMm} onChange={(e) => setCorrReqMm(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
            </label>
          </div>
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-3" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs" dir={isAr ? 'rtl' : 'ltr'}>
              <button
                type="button"
                data-testid={`sim-4d-play-${experimentId}`}
                onClick={() => setSimIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3 py-1.5 cursor-pointer"
              >
                {simIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{simIsPlaying ? (isAr ? 'إيقاف الزمن' : 'Pause Aging') : (isAr ? 'محاكاة تآكل الجدار 4D' : 'Play Wall Loss 4D')}</span>
              </button>
              <div className="flex items-center gap-2 flex-1 min-w-[180px] max-w-sm">
                <input
                  type="range"
                  data-testid={`sim-4d-slider-${experimentId}`}
                  aria-label={isAr ? 'تقدم عمر التآكل' : 'Corrosion service timeline'}
                  min={0}
                  max={100}
                  step={1}
                  value={simPhasePct}
                  onChange={(e) => {
                    setSimIsPlaying(false);
                    setSimPhasePct(Number(e.target.value));
                  }}
                  className="flex-1 accent-rose-400 cursor-pointer"
                />
                <span className="font-mono font-bold text-rose-300 tabular-nums">{simPhasePct}%</span>
              </div>
            </div>
            <svg viewBox="0 0 600 124" className="w-full h-32" role="img" aria-label={isAr ? 'منحنى تناقص سماكة الجدار حتى t_req' : 'Pipe wall thickness depletion and remaining life curve'}>
              {(() => {
                const pitDepth = Math.min(40, Math.max(4, (corrPrevMm - corrCurrMm) * 6 + (simPhasePct / 100) * 14));
                const projX = 330 + (simPhasePct / 100) * 230;
                const reqY = 92;
                const currY = 48;
                const projY = currY + (simPhasePct / 100) * (reqY - currY);
                return (
                  <>
                    {/* Left: Pipe wall cross-section with pit */}
                    <rect x="30" y="24" width="240" height="76" rx="6" fill="#1e293b" stroke="#475569" />
                    <path d={`M 30 100 L 120 100 Q 150 ${100 - pitDepth * 1.4} 180 100 L 270 100`} fill="#ef4444" fillOpacity="0.32" stroke="#fb7185" strokeWidth="2" />
                    <line x1="30" y1={100 - (corrReqMm / Math.max(12, corrPrevMm)) * 66} x2="270" y2={100 - (corrReqMm / Math.max(12, corrPrevMm)) * 66} stroke="#f59e0b" strokeDasharray="4 2" strokeWidth="1.5" />
                    <text x="150" y="42" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">TML Wall: {corrCurrMm.toFixed(1)} mm (t_req {corrReqMm.toFixed(1)}mm)</text>
                    {/* Right: Remaining Life slope chart */}
                    <line x1="330" y1="24" x2="330" y2="104" stroke="#334155" strokeWidth="1.5" />
                    <line x1="330" y1="104" x2="570" y2="104" stroke="#334155" strokeWidth="1.5" />
                    <line x1="330" y1={reqY} x2="570" y2={reqY} stroke="#ef4444" strokeDasharray="4 2" strokeWidth="1.5" />
                    <line x1="330" y1="32" x2="410" y2={currY} stroke="#38bdf8" strokeWidth="2.2" />
                    <line x1="410" y1={currY} x2="560" y2={reqY} stroke="#f59e0b" strokeWidth="2.2" className="sim-dash-flow" />
                    <circle cx={projX} cy={projY} r="5.5" fill={corrMetrics.needsImmediateAction ? '#f43f5e' : '#34d399'} stroke="#fff" strokeWidth="1.5" className="sim-pulse-glow" />
                    <text x="565" y="88" fill="#fca5a5" fontSize="9" textAnchor="end" fontFamily="monospace">RL={corrMetrics.remainingLifeYr.toFixed(1)} yr</text>
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="grid grid-cols-3 gap-3 text-xs font-mono">
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'معدل التآكل CR' : 'Corrosion Rate'}</div><div className="text-sm font-black text-amber-300">{corrMetrics.crMmYr.toFixed(3)} mm/yr</div></div>
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'العمر المتبقي RL' : 'Remaining Life'}</div><div className="text-sm font-black text-emerald-300">{corrMetrics.remainingLifeYr.toFixed(1)} yr</div></div>
            <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'الفترة القادمة (≤ RL/2)' : 'Max Next Interval'}</div><div className="text-sm font-black text-sky-300">{corrMetrics.nextIntervalYr.toFixed(1)} yr</div></div>
          </div>
          {corrMetrics.negativeGrowthWarning ? (
            <div className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-3 text-xs text-amber-200 flex items-center gap-2"><AlertTriangle className="w-4 h-4 shrink-0" /><span>{isAr ? 'تنبيه قياس: القراءة الحالية أكبر من السابقة! راجع معايرة الجهاز أو موضع القراءة قبل الحساب.' : 'Measurement anomaly: t_actual > t_prev. Verify calibration/TML location before computing CR.'}</span></div>
          ) : (
            <div className={`rounded-xl border p-3 text-xs flex items-center gap-2 ${corrMetrics.needsImmediateAction ? 'border-rose-500/50 bg-rose-500/10 text-rose-200' : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'}`}>
              {corrMetrics.needsImmediateAction ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
              <span>{corrMetrics.needsImmediateAction ? (isAr ? 'هامش التآكل حرج — مطلوب تقييم FFS أو إصلاح فوري!' : 'Critical corrosion allowance — FFS evaluation or repair required!') : (isAr ? `السماح المتبقي ${corrMetrics.allowanceMm.toFixed(2)}mm؛ استخدم آلية ${corrMech === 'pitting' ? 'التنقير (تتطلب مسحاً كثيفاً)' : 'التآكل'}.` : `Remaining allowance ${corrMetrics.allowanceMm.toFixed(2)}mm; half-life interval applied.`)}</span>
            </div>
          )}
        </div>
      )}

      {/* 7. COATING DEW-POINT, HOLIDAY OR 4-ELEMENT CORROSION CELL */}
      {experimentId === 'exp-coating-dewpoint-lab' && topicFocus === 'corrosion_cell' && (
        <div className="space-y-4" data-testid="coating-corrosion-cell-micro-sim">
          <div className="text-xs text-slate-300 leading-relaxed">
            {isAr
              ? 'اضغط على أي ركن من أركان خلية التآكل الجلفانية لكسر الدائرة وإيقاف التآكل (مبدأ العزل والحماية الكاثودية):'
              : 'Toggle any of the 4 galvanic corrosion cell elements to break the circuit and halt metal loss:'}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            {[
              { key: 'anode', ar: 'المصعد (Anode)', en: 'Anode (Fe → Fe²⁺)' },
              { key: 'cathode', ar: 'المهبط (Cathode)', en: 'Cathode (O₂ + H₂O)' },
              { key: 'path', ar: 'المسار المعدني (e⁻)', en: 'Metallic Path (e⁻)' },
              { key: 'electrolyte', ar: 'الإلكتروليت (رطوبة)', en: 'Electrolyte (Moisture)' },
            ].map((el) => {
              const active = corrCellElements[el.key as keyof typeof corrCellElements];
              return (
                <button
                  key={el.key}
                  type="button"
                  data-testid={`corr-cell-${el.key}`}
                  aria-pressed={active}
                  onClick={() =>
                    setCorrCellElements((prev) => ({
                      ...prev,
                      [el.key]: !prev[el.key as keyof typeof corrCellElements],
                    }))
                  }
                  className={`rounded-xl border p-3 text-start transition cursor-pointer ${
                    active
                      ? 'border-rose-500/60 bg-rose-500/15 text-rose-100'
                      : 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  <div className="font-bold">{isAr ? el.ar : el.en}</div>
                  <div className="text-[10px] font-mono mt-1">
                    {active ? (isAr ? 'مكتمل (نشط)' : 'Connected') : (isAr ? 'معزول / مكسور ✓' : 'Broken / Isolated ✓')}
                  </div>
                </button>
              );
            })}
          </div>
          {/* Animated Galvanic Corrosion Cell Circuit Diagram */}
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3" dir="ltr">
            <svg viewBox="0 0 600 112" className="w-full h-28" role="img" aria-label={isAr ? 'دائرة خلية التآكل الجلفانية الرباعية' : 'Four-element galvanic corrosion cell circuit'}>
              <rect x="65" y="34" width="120" height="44" rx="8" fill={corrCellElements.anode ? '#7f1d1d' : '#1e293b'} stroke={corrCellElements.anode ? '#f87171' : '#64748b'} strokeWidth="2" />
              <text x="125" y="54" fill="#fde68a" fontSize="10" fontWeight="bold" textAnchor="middle">ANODE (Fe → Fe²⁺)</text>
              <text x="125" y="68" fill="#cbd5e1" fontSize="8.5" textAnchor="middle">{corrCellElements.anode ? 'Active Oxidation' : 'Isolated'}</text>

              <rect x="415" y="34" width="120" height="44" rx="8" fill={corrCellElements.cathode ? '#1e3a8a' : '#1e293b'} stroke={corrCellElements.cathode ? '#38bdf8' : '#64748b'} strokeWidth="2" />
              <text x="475" y="54" fill="#bae6fd" fontSize="10" fontWeight="bold" textAnchor="middle">CATHODE (O₂ + H₂O)</text>
              <text x="475" y="68" fill="#cbd5e1" fontSize="8.5" textAnchor="middle">{corrCellElements.cathode ? 'Reduction Ready' : 'Isolated'}</text>

              {/* Top Metallic Electron Path */}
              <line x1="185" y1="42" x2="415" y2="42" stroke={corrCellElements.path ? '#fbbf24' : '#475569'} strokeWidth="2.5" strokeDasharray={corrCellElements.path ? '6 4' : '2 6'} className={isCorrosionActive ? 'sim-dash-flow-fast' : ''} />
              <text x="300" y="28" fill="#fde68a" fontSize="9" textAnchor="middle">Metallic e⁻ Path {corrCellElements.path ? '→' : '(OPEN)'}</text>

              {/* Bottom Electrolyte Ion Bridge */}
              <line x1="415" y1="72" x2="185" y2="72" stroke={corrCellElements.electrolyte ? '#34d399' : '#475569'} strokeWidth="2.5" strokeDasharray={corrCellElements.electrolyte ? '6 4' : '2 6'} className={isCorrosionActive ? 'sim-dash-flow' : ''} />
              <text x="300" y="96" fill="#6ee7b7" fontSize="9" textAnchor="middle">Electrolyte Ions {corrCellElements.electrolyte ? '←' : '(DRY / COATED)'}</text>
            </svg>
          </div>
          <div
            className={`rounded-xl border p-3.5 text-xs flex items-center gap-2 ${
              isCorrosionActive
                ? 'border-rose-500/50 bg-rose-500/15 text-rose-200'
                : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
            }`}
          >
            {isCorrosionActive ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>
              {isCorrosionActive
                ? (isAr
                    ? 'الخلية مكتملة (الأركان الأربعة نشطة) — يحدث تآكل مستمر وتآكل حفر بالمعدن.'
                    : 'All 4 cell elements active — active galvanic corrosion proceeds.')
                : (isAr
                    ? '✓ تم إيقاف التآكل: غياب أحد الأركان الأربعة يكسر الدائرة الكهروكيميائية كلياً.'
                    : '✓ Corrosion Halted: removing any single element breaks the electrochemical cell.')}
            </span>
          </div>
        </div>
      )}

      {experimentId === 'exp-coating-dewpoint-lab' && topicFocus !== 'corrosion_cell' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {topicFocus !== 'holiday' && (
              <>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'حرارة الهواء' : 'Air Temp'}</span><span className="font-mono text-sky-300 font-bold">{coatAirC}°C</span></div>
                  <input type="range" min={10} max={45} step={1} value={coatAirC} onChange={(e) => setCoatAirC(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'الرطوبة النسبية RH' : 'Relative Humidity'}</span><span className="font-mono text-purple-300 font-bold">{coatRhPct}%</span></div>
                  <input type="range" min={25} max={95} step={1} value={coatRhPct} onChange={(e) => setCoatRhPct(Number(e.target.value))} className="w-full accent-purple-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'حرارة سطح الفولاذ' : 'Steel Temp'}</span><span className="font-mono text-amber-300 font-bold">{coatSteelC}°C</span></div>
                  <input type="range" min={10} max={50} step={1} value={coatSteelC} onChange={(e) => setCoatSteelC(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </label>
              </>
            )}
            {topicFocus !== 'dewpoint' && (
              <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'السمك الجاف DFT' : 'Target DFT'}</span><span className="font-mono text-emerald-300 font-bold">{coatDftUm} µm</span></div>
                <input type="range" min={100} max={1200} step={20} value={coatDftUm} onChange={(e) => setCoatDftUm(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </label>
            )}
          </div>
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3.5 space-y-3" dir="ltr">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs" dir={isAr ? 'rtl' : 'ltr'}>
              <button
                type="button"
                data-testid={`sim-4d-play-${experimentId}`}
                onClick={() => setSimIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-3 py-1.5 cursor-pointer"
              >
                {simIsPlaying ? <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{simIsPlaying ? (isAr ? 'إيقاف المسح' : 'Pause Wand') : (isAr ? 'تشغيل مسح كاشف الثقوب 4D' : 'Sweep Holiday Wand 4D')}</span>
              </button>
              <div className="flex items-center gap-2 flex-1 min-w-[180px] max-w-sm">
                <input
                  type="range"
                  data-testid={`sim-4d-slider-${experimentId}`}
                  aria-label={isAr ? 'مسار فرشاة فحص الطلاء' : 'Coating holiday probe sweep'}
                  min={0}
                  max={100}
                  step={1}
                  value={simPhasePct}
                  onChange={(e) => {
                    setSimIsPlaying(false);
                    setSimPhasePct(Number(e.target.value));
                  }}
                  className="flex-1 accent-purple-400 cursor-pointer"
                />
                <span className="font-mono font-bold text-purple-300 tabular-nums">{simPhasePct}%</span>
              </div>
            </div>
            <svg viewBox="0 0 600 118" className="w-full h-28" role="img" aria-label={isAr ? 'فحص تكثف نقطة الندى وفرشاة الثقوب' : 'Coating dew-point condensation & holiday spark sweep'}>
              {(() => {
                const wandX = 65 + (simPhasePct / 100) * 470;
                const nearPinhole = Math.abs(wandX - 310) < 28;
                return (
                  <>
                    <rect x="40" y="74" width="520" height="30" rx="4" fill="#334155" />
                    <rect x="40" y="56" width="265" height="18" rx="2" fill="#0284c7" fillOpacity="0.55" stroke="#38bdf8" />
                    <rect x="315" y="56" width="245" height="18" rx="2" fill="#0284c7" fillOpacity="0.55" stroke="#38bdf8" />
                    {/* Pinhole defect at x=310 */}
                    <rect x="306" y="56" width="8" height="18" fill="#0f172a" />
                    {!coatMetrics.passDew && (
                      <g className="sim-drift-float">
                        <circle cx="130" cy="48" r="3" fill="#38bdf8" />
                        <circle cx="195" cy="45" r="3" fill="#38bdf8" />
                        <circle cx="445" cy="47" r="3" fill="#38bdf8" />
                      </g>
                    )}
                    {/* Sweeping brush electrode */}
                    <line x1={wandX} y1="18" x2={wandX} y2="48" stroke="#c084fc" strokeWidth="3" />
                    <rect x={wandX - 18} y="48" width="36" height="7" rx="2" fill="#f59e0b" />
                    {nearPinhole && (
                      <path d={`M ${wandX} 55 L 308 64 L 313 68 L 310 74`} fill="none" stroke="#fde047" strokeWidth="2.5" className="sim-pulse-glow" />
                    )}
                    <text x="300" y="20" fill={nearPinhole ? '#fde047' : '#cbd5e1'} fontSize="10" textAnchor="middle" fontFamily="monospace">
                      {nearPinhole ? `SPARK DETECTED! ${coatMetrics.sparkVoltage} V` : `ΔT=${coatMetrics.marginC.toFixed(1)}°C · DFT=${coatDftUm}µm`}
                    </text>
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="grid sm:grid-cols-3 gap-3 text-xs font-mono">
            {topicFocus !== 'holiday' && (
              <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'نقطة الندى T_dp' : 'Dew Point T_dp'}</div><div className="text-sm font-black text-sky-300">{coatMetrics.dewPointC.toFixed(1)} °C (ΔT={coatMetrics.marginC.toFixed(1)}°C)</div></div>
            )}
            {topicFocus !== 'dewpoint' && (
              <>
                <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'السمك الرطب WFT (VS 72%)' : 'Required WFT (72% VS)'}</div><div className="text-sm font-black text-amber-300">{coatMetrics.requiredWftUm.toFixed(0)} µm</div></div>
                <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3"><div className="text-slate-400">{isAr ? 'فحص الثقوب Holiday Test' : 'Holiday Test Voltage'}</div><div className="text-sm font-black text-purple-300">{coatMetrics.isHighVoltageSpark ? `HV Spark ~${coatMetrics.sparkVoltage} V` : 'Low-V Wet Sponge (67.5V)'}</div></div>
              </>
            )}
          </div>
          {topicFocus !== 'holiday' && (
            <div className={`rounded-xl border p-3 text-xs flex items-center gap-2 ${coatMetrics.passDew ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
              {coatMetrics.passDew ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <Thermometer className="w-4 h-4 shrink-0" />}
              <span>{coatMetrics.passDew ? (isAr ? 'شروط الطلاء آمنة: حرارة الفولاذ أعلى من نقطة الندى بـ ≥ 3°C والرطوبة ≤ 85%.' : 'Environmental conditions PASS: Steel ≥ 3°C above dew point & RH ≤ 85%.') : (isAr ? 'توقف عن الدهان! خطر تكثف الرطوبة (ΔT < 3°C أو RH > 85%).' : 'HOLD COATING! Condensation risk (ΔT < 3°C or RH > 85%).')}</span>
            </div>
          )}
        </div>
      )}

      {/* 8. RBI RISK MATRIX & API 579 FFS */}
      {experimentId === 'exp-rbi-ffs-lab' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {topicFocus !== 'ffs_rsf' && (
              <>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'شدة آلية التلف PoF' : 'Damage Rate PoF'}</span><span className="font-mono text-amber-300 font-bold">{rbiPofRaw}/5</span></div>
                  <input type="range" min={1} max={5} step={1} value={rbiPofRaw} onChange={(e) => setRbiPofRaw(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </label>
                <div className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5">
                  <label className="text-xs text-slate-200 block">{isAr ? 'فعالية الفحص' : 'Inspection Effectiveness'}</label>
                  <select value={rbiEffectiveness} onChange={(e) => setRbiEffectiveness(e.target.value as any)} className="w-full bg-[#141a45] border border-[#253278] text-sky-300 text-xs rounded-lg p-2 font-bold cursor-pointer">
                    <option value="A">A — Highly Effective (-2)</option>
                    <option value="B">B — Usually Effective (-1)</option>
                    <option value="C">C — Fairly Effective (0)</option>
                    <option value="E">E — Ineffective (0)</option>
                  </select>
                </div>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'فئة العواقب CoF' : 'Consequence CoF'}</span><span className="font-mono text-rose-300 font-bold">{['A', 'B', 'C', 'D', 'E'][rbiCof - 1]}</span></div>
                  <input type="range" min={1} max={5} step={1} value={rbiCof} onChange={(e) => setRbiCof(Number(e.target.value))} className="w-full accent-rose-400 cursor-pointer" />
                </label>
              </>
            )}
            {topicFocus !== 'rbi_matrix' && (
              <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'معامل المتانة RSF' : 'API 579 RSF'}</span><span className="font-mono text-emerald-300 font-bold">{ffsRsf.toFixed(2)}</span></div>
                <input type="range" min={0.60} max={1.00} step={0.02} value={ffsRsf} onChange={(e) => setFfsRsf(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
              </label>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 items-center">
            {topicFocus !== 'ffs_rsf' && (
              <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3">
                <div className="text-[11px] font-bold text-slate-300 mb-2">{isAr ? 'مصفوفة المخاطر 5×5 (PoF × CoF)' : '5×5 RBI Risk Matrix (PoF × CoF)'}</div>
                <div className="grid grid-cols-5 gap-1 text-[10px] font-mono text-center" dir="ltr">
                  {[5, 4, 3, 2, 1].map((p) =>
                    [1, 2, 3, 4, 5].map((c) => {
                      const active = p === rbiMetrics.pofAdj && c === rbiCof;
                      const s = p * c;
                      const bg = s >= 16 ? 'bg-rose-500/30 border-rose-500/40' : s >= 10 ? 'bg-orange-500/25 border-orange-500/40' : s >= 5 ? 'bg-amber-500/20 border-amber-500/40' : 'bg-emerald-500/20 border-emerald-500/40';
                      return (
                        <div key={`${p}-${c}`} className={`py-2 rounded border ${bg} ${active ? 'ring-2 ring-white font-black text-white' : 'text-slate-400'}`}>
                          {p}{['A', 'B', 'C', 'D', 'E'][c - 1]}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
            <div className="space-y-2.5 text-xs">
              {topicFocus !== 'ffs_rsf' && (
                <div className="rounded-xl border border-[#1e2759] bg-[#0e1233] p-3">
                  <div className="font-bold text-amber-300">{isAr ? 'مستوى الخطر الفعلي:' : 'Effective Risk Tier:'} {rbiMetrics.tier.toUpperCase()}</div>
                  <p className="text-slate-300 mt-1">{isAr ? `PoF المعدل = ${rbiMetrics.pofAdj}/5 بعد ائتمان الفحص (${rbiEffectiveness}).` : `Adjusted PoF = ${rbiMetrics.pofAdj}/5 after inspection effectiveness credit (${rbiEffectiveness}).`}</p>
                </div>
              )}
              {topicFocus !== 'rbi_matrix' && (
                <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3 space-y-2" dir="ltr">
                  <svg viewBox="0 0 280 86" className="w-full h-24" role="img" aria-label={isAr ? 'مؤشر متانة API 579 RSF' : 'API 579 Remaining Strength Factor gauge'}>
                    <path d="M 35 72 A 95 95 0 0 1 245 72" fill="none" stroke="#1e293b" strokeWidth="14" strokeLinecap="round" />
                    <path
                      d="M 35 72 A 95 95 0 0 1 245 72"
                      fill="none"
                      stroke={rbiMetrics.ffsPass ? '#10b981' : '#f59e0b'}
                      strokeWidth="14"
                      strokeDasharray={`${Math.max(12, ((ffsRsf - 0.5) / 0.5) * 298)} 300`}
                      strokeLinecap="round"
                      className="sim-smooth-geom"
                    />
                    <path
                      d="M 35 72 A 95 95 0 0 1 245 72"
                      fill="none"
                      stroke={rbiMetrics.ffsPass ? '#6ee7b7' : '#fde68a'}
                      strokeOpacity="0.45"
                      strokeWidth="3"
                      className="sim-dash-flow"
                    />
                    <line x1="215" y1="22" x2="225" y2="38" stroke="#ef4444" strokeWidth="2.5" className="sim-pulse-glow" />
                    <text x="140" y="64" fill="#ffffff" fontSize="14" fontWeight="bold" textAnchor="middle" fontFamily="monospace">RSF = {ffsRsf.toFixed(2)}</text>
                    <text x="140" y="79" fill="#94a3b8" fontSize="9" textAnchor="middle" fontFamily="monospace">RSFa = {ffsRsfAllow.toFixed(2)} · MAWP {rbiMetrics.mawwpReductionPct}%</text>
                  </svg>
                </div>
              )}
              {topicFocus !== 'rbi_matrix' && (
                <div className={`rounded-xl border p-3 flex items-start gap-2 ${rbiMetrics.ffsPass ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-amber-500/50 bg-amber-500/10 text-amber-200'}`}>
                  {rbiMetrics.ffsPass ? <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" /> : <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />}
                  <div>
                    <div className="font-bold">{rbiMetrics.ffsPass ? (isAr ? 'API 579 مقبول للخدمة بدون خفض ضغط' : 'API 579 ACCEPTABLE at full MAWP') : (isAr ? `يلزم خفض ضغط التشغيل (Rerate ≤ ${rbiMetrics.mawwpReductionPct}% MAWP)` : `MAWP Rerate Required (≤ ${rbiMetrics.mawwpReductionPct}% MAWP)`)}</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 9. QA/QC ITP AUDITOR */}
      {experimentId === 'exp-qaqc-itp-lab' && (
        <div className="space-y-4">
          {topicFocus === 'ncr_capa' && (
            <div className="rounded-xl border border-amber-500/35 bg-[#0e1233] p-3.5 space-y-2.5 text-xs">
              <div className="font-bold text-amber-300">
                {isAr ? 'بوابات إغلاق تقرير عدم المطابقة والإجراء التصحيحي (NCR & CAPA Closure):' : 'NCR Containment & CAPA Root-Cause Closure Gates:'}
              </div>
              <div className="grid sm:grid-cols-3 gap-2">
                {[
                  { key: 'containment', ar: 'عزل وتعليم القطعة غير المطابقة', en: 'Hold / Tag Non-Conforming Part' },
                  { key: 'rootCause', ar: 'تحليل السبب الجذري (5-Why)', en: 'Root Cause Investigation (5-Why)' },
                  { key: 'preventiveAction', ar: 'إجراء وقائي ومنع التكرار', en: 'Preventive CAPA Verification' },
                ].map((c) => {
                  const ok = ncrCapas[c.key as keyof typeof ncrCapas];
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setNcrCapas((prev) => ({ ...prev, [c.key]: !prev[c.key as keyof typeof ncrCapas] }))}
                      className={`rounded-lg border p-2.5 text-start font-bold cursor-pointer ${
                        ok ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200' : 'border-rose-500/40 bg-rose-500/10 text-rose-200'
                      }`}
                    >
                      {isAr ? c.ar : c.en}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            {[
              { key: 'mtc', ar: 'شهادة الخامة EN 10204 3.1 MTC', en: 'Material Cert EN 10204 3.1 MTC' },
              { key: 'wpsWpq', ar: 'مطابقة WPS وبطاقة اللحام WPQ', en: 'WPS & Welder WPQ Validity' },
              { key: 'ndtCal', ar: 'شهادة معايرة جهاز NDT سارية', en: 'Active NDT Calibration Cert' },
              { key: 'holdSigned', ar: 'توقيع نقطة التوقف (Hold Point) قبل PWHT', en: 'Hold Point Sign-off Before PWHT' },
              { key: 'witnessNotice', ar: 'إشعار الشاهد (Witness Point) للعميل', en: 'Client Witness Point Notice' },
            ].map((item) => {
              const checked = itpChecks[item.key as keyof typeof itpChecks];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setItpChecks((prev) => ({ ...prev, [item.key]: !prev[item.key as keyof typeof itpChecks] }))}
                  className={`rounded-xl border p-3 text-start flex items-center justify-between gap-2 cursor-pointer transition ${
                    checked ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-100' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <span className="font-bold">{isAr ? item.ar : item.en}</span>
                  {checked ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
          <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3" dir="ltr">
            <svg viewBox="0 0 600 78" className="w-full h-20" role="img" aria-label={isAr ? 'مسار بوابات خطة الفحص والاختبار ITP' : 'ITP Fabrication Gate & Hold Point Pipeline'}>
              <line x1="55" y1="36" x2="545" y2="36" stroke="#334155" strokeWidth="3" className={itpMetrics.canRelease ? 'sim-dash-flow' : ''} />
              {[
                { x: 65, label: 'MTC', ok: itpChecks.mtc, hold: false },
                { x: 185, label: 'WPS', ok: itpChecks.wpsWpq, hold: false },
                { x: 305, label: 'NDT', ok: itpChecks.ndtCal, hold: false },
                { x: 425, label: 'HOLD', ok: itpChecks.holdSigned, hold: true },
                { x: 535, label: 'WITNESS', ok: itpChecks.witnessNotice, hold: false },
              ].map((g) => (
                <g key={g.label}>
                  <circle
                    cx={g.x}
                    cy="36"
                    r={g.hold ? 14 : 11}
                    fill={g.ok ? '#065f46' : g.hold ? '#7f1d1d' : '#1e293b'}
                    stroke={g.ok ? '#34d399' : '#f43f5e'}
                    strokeWidth="2.5"
                    className={!g.ok && g.hold ? 'sim-pulse-glow' : ''}
                  />
                  <text x={g.x} y="66" fill={g.ok ? '#6ee7b7' : '#fda4af'} fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{g.label}</text>
                </g>
              ))}
            </svg>
          </div>
          <div className={`rounded-xl border p-3.5 flex items-center justify-between gap-3 text-xs ${itpMetrics.canRelease ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 shrink-0" />
              <div>
                <div className="font-black">
                  {itpMetrics.canRelease
                    ? (isAr ? 'سجل التتبع مكتمل — مصرح بالانتقال للمرحلة التالية' : 'TRACEABILITY COMPLETE — Release Authorized')
                    : itpMetrics.blockedByHold
                    ? (isAr ? 'توقف إلزامي (HOLD POINT) — يُمنع الانتقال قبل التوقيع!' : 'HOLD POINT BLOCK — Fabrication Cannot Proceed!')
                    : (isAr ? 'نقص في سجلات QA/QC — يلزم إصدار NCR أو استكمال الوثائق' : 'INCOMPLETE QA RECORD — Issue NCR or close open items')}
                </div>
              </div>
            </div>
            <span className="font-mono font-black text-sm">{itpMetrics.pct}% ({itpMetrics.passedCount}/{itpMetrics.total})</span>
          </div>
        </div>
      )}

      {/* 10. SAFETY ALARA & QUALIFICATION ELIGIBILITY */}
      {experimentId === 'exp-safety-qualification-lab' && (
        <div className="space-y-4">
          {topicFocus !== 'alara' && topicFocus !== 'qual' && (
            <div className="flex gap-2">
              <button type="button" onClick={() => setSafeMode('alara')} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${safeMode === 'alara' ? 'bg-amber-500 text-slate-950' : 'bg-[#141a45] text-slate-300'}`}>
                {isAr ? 'ميزانية الأمان الإشعاعي ALARA' : 'ALARA Dose Budget'}
              </button>
              <button type="button" onClick={() => setSafeMode('qual')} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${safeMode === 'qual' ? 'bg-amber-500 text-slate-950' : 'bg-[#141a45] text-slate-300'}`}>
                {isAr ? 'صلاحيات التأهيل ISO 9712 / SNT-TC-1A' : 'ISO 9712 / SNT-TC-1A Scope'}
              </button>
            </div>
          )}

          {safeMode === 'alara' ? (
            <div className="space-y-3">
              <div className="grid sm:grid-cols-3 gap-3">
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'المسافة (Distance)' : 'Distance'}</span><span className="font-mono text-sky-300 font-bold">{alaraDistM} m</span></div>
                  <input type="range" min={2} max={45} step={1} value={alaraDistM} onChange={(e) => setAlaraDistM(Number(e.target.value))} className="w-full accent-sky-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'زمن التعرض' : 'Exposure Time'}</span><span className="font-mono text-amber-300 font-bold">{alaraMinutes} min</span></div>
                  <input type="range" min={5} max={120} step={5} value={alaraMinutes} onChange={(e) => setAlaraMinutes(Number(e.target.value))} className="w-full accent-amber-400 cursor-pointer" />
                </label>
                <label className="bg-[#0e1233] p-3 rounded-xl border border-[#1e2759] space-y-1.5 block">
                  <div className="flex justify-between text-xs text-slate-200"><span>{isAr ? 'طبقات التدريع HVL' : 'Shielding HVLs'}</span><span className="font-mono text-emerald-300 font-bold">{alaraHvls} HVL</span></div>
                  <input type="range" min={0} max={6} step={1} value={alaraHvls} onChange={(e) => setAlaraHvls(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
                </label>
              </div>
              <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3" dir="ltr">
                <svg viewBox="0 0 600 96" className="w-full h-24" role="img" aria-label={isAr ? 'نطاق المسافة والتدريع ALARA' : 'ALARA Inverse-Square Distance & HVL Shielding Cordon'}>
                  <circle cx="70" cy="48" r="10" fill="#fbbf24" className="sim-pulse-glow" />
                  <circle cx="70" cy="48" r="22" fill="none" stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity="0.6" />
                  {/* HVL shielding plates */}
                  {Array.from({ length: alaraHvls }).map((_, idx) => (
                    <rect key={idx} x={108 + idx * 10} y="20" width="6" height="56" rx="1" fill="#64748b" stroke="#94a3b8" />
                  ))}
                  {/* Attenuated photon ray */}
                  <line x1="82" y1="48" x2={Math.min(540, 140 + alaraDistM * 8.5)} y2="48" stroke={safetyQualMetrics.isAlaraSafe ? '#34d399' : '#f43f5e'} strokeWidth={Math.max(1, 4 - alaraHvls * 0.45)} className="sim-dash-flow-fast" />
                  <circle cx={Math.min(540, 140 + alaraDistM * 8.5)} cy="48" r="9" fill={safetyQualMetrics.isAlaraSafe ? '#10b981' : '#ef4444'} stroke="#fff" strokeWidth="1.5" />
                  <text x={Math.min(540, 140 + alaraDistM * 8.5)} y="24" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">d = {alaraDistM} m · {alaraHvls} HVL</text>
                  <text x="580" y="84" fill="#fcd34d" fontSize="9.5" textAnchor="end" fontFamily="monospace">{safetyQualMetrics.shiftDoseUSv.toFixed(1)} µSv / {alaraMinutes} min</text>
                </svg>
              </div>
              <div className={`rounded-xl border p-3.5 text-xs flex items-center justify-between gap-3 ${safetyQualMetrics.isAlaraSafe ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/50 bg-rose-500/10 text-rose-200'}`}>
                <div className="flex items-center gap-2">
                  {safetyQualMetrics.isAlaraSafe ? <ShieldCheck className="w-5 h-5 shrink-0" /> : <ShieldAlert className="w-5 h-5 shrink-0" />}
                  <div>
                    <div className="font-black">{safetyQualMetrics.isAlaraSafe ? (isAr ? 'جرعة الوردية ضمن هدف ALARA الآمن' : 'Shift Dose Within ALARA Target') : (isAr ? 'تجاوز الجرعة! زد المسافة أو التدريع أو قلل الزمن' : 'DOSE EXCEEDED — Increase Distance/Shielding or Cut Time')}</div>
                    <div className="font-mono text-[11px] opacity-90">{safetyQualMetrics.doseAtDistUSvHr.toFixed(1)} µSv/hr</div>
                  </div>
                </div>
                <span className="font-mono font-black text-sm">{safetyQualMetrics.shiftDoseUSv.toFixed(1)} µSv</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <select value={qualScheme} onChange={(e) => setQualScheme(e.target.value as any)} className="bg-[#141a45] border border-[#253278] text-amber-300 rounded-xl p-2.5 font-bold cursor-pointer">
                  <option value="iso9712">ISO 9712 (Central / Portable)</option>
                  <option value="snttc1a">ASNT SNT-TC-1A (Employer-Based)</option>
                </select>
                <select value={qualLevel} onChange={(e) => setQualLevel(e.target.value as any)} className="bg-[#141a45] border border-[#253278] text-sky-300 rounded-xl p-2.5 font-bold cursor-pointer">
                  <option value="L1">Level I (Setup & Scan)</option>
                  <option value="L2">Level II (Evaluate & Sign)</option>
                  <option value="L3">Level III (Procedures & Certify)</option>
                </select>
                <button type="button" onClick={() => setChangedEmployer((v) => !v)} className={`rounded-xl border px-3 py-2 font-bold cursor-pointer ${changedEmployer ? 'border-amber-400 bg-amber-500/20 text-amber-200' : 'border-[#253278] bg-[#141a45] text-slate-300'}`}>
                  {changedEmployer ? (isAr ? 'انتقل لشركة جديدة ✓' : 'Changed Employer ✓') : (isAr ? 'نفس جهة العمل' : 'Same Employer')}
                </button>
              </div>
              <div className="rounded-xl border border-[#1e2759] bg-[#070a1c] p-3" dir="ltr">
                <svg viewBox="0 0 600 66" className="w-full h-16" role="img" aria-label={isAr ? 'سلسلة صلاحيات التأهيل' : 'Qualification portability & authority chain'}>
                  <line x1="90" y1="33" x2="510" y2="33" stroke="#334155" strokeWidth="2.5" className={safetyQualMetrics.validWithCurrentEmployer ? 'sim-dash-flow' : ''} />
                  <rect x="30" y="16" width="130" height="34" rx="6" fill={safetyQualMetrics.validWithCurrentEmployer ? '#065f46' : '#7f1d1d'} stroke={safetyQualMetrics.validWithCurrentEmployer ? '#34d399' : '#f43f5e'} />
                  <text x="95" y="37" fill="#fff" fontSize="9.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">{qualScheme.toUpperCase()} {qualLevel}</text>
                  <rect x="235" y="16" width="130" height="34" rx="6" fill={safetyQualMetrics.canSignEval ? '#065f46' : '#1e293b'} stroke={safetyQualMetrics.canSignEval ? '#34d399' : '#64748b'} />
                  <text x="300" y="37" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">{safetyQualMetrics.canSignEval ? 'SIGN REPORTS ✓' : 'NO SIGN-OFF'}</text>
                  <rect x="440" y="16" width="130" height="34" rx="6" fill={safetyQualMetrics.canApproveProcedure ? '#065f46' : '#1e293b'} stroke={safetyQualMetrics.canApproveProcedure ? '#34d399' : '#64748b'} />
                  <text x="505" y="37" fill="#e2e8f0" fontSize="9.5" textAnchor="middle" fontFamily="monospace">{safetyQualMetrics.canApproveProcedure ? 'LEVEL III AUTH ✓' : 'L3 LOCKED'}</text>
                </svg>
              </div>
              <div className="grid sm:grid-cols-3 gap-2 text-xs">
                {[
                  { ok: safetyQualMetrics.canCalibrate, label: isAr ? 'المعايرة وتنفيذ الاختبار' : 'Calibrate & Test' },
                  { ok: safetyQualMetrics.canSignEval, label: isAr ? 'توقيع تقارير القبول/الرفض' : 'Sign Accept/Reject' },
                  { ok: safetyQualMetrics.canApproveProcedure, label: isAr ? 'اعتماد الإجراءات والامتحانات' : 'Approve Procedures' },
                ].map((perm, idx) => (
                  <div key={idx} className={`rounded-xl border p-2.5 flex items-center gap-2 ${perm.ok ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200' : 'border-rose-500/40 bg-rose-500/10 text-rose-200'}`}>
                    {perm.ok ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertTriangle className="w-4 h-4 shrink-0" />}
                    <span className="font-bold">{perm.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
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
                {isAr
                  ? (lessonTitleAr ? `توضيح مُركَّز: ${lessonTitleAr}` : 'توضيح تفاعلي مُركَّز لموضوع هذه الصفحة فقط')
                  : (lessonTitleEn ? `Topic Focus: ${lessonTitleEn}` : 'Focused micro-simulation for this lesson topic')}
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
