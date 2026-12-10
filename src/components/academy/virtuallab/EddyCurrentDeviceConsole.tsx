import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Award,
  Cable,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  HelpCircle,
  Layers,
  Monitor,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Volume2,
  VolumeX,
  Wrench,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';
import { recordSimulationAttempt } from '../../../utils/simulationHistoryStore';
import {
  ET_ALLOYS,
  ET_DEFECT_INTERPRETATION_STEPS,
  ET_DEFECT_TRAINING_SIGNATURES,
  ET_EXTERNAL_LANDMARKS,
  ET_INTERNAL_LANDMARKS,
  ET_MODERN_INSTRUMENTS,
  ET_PRESET_SCENARIOS,
  EtAlloyId,
  EtAlloySpec,
  EtDefectTrainingSignatureId,
  EtExternalMode,
  EtInspectionDomain,
  EtInstrumentModelId,
  EtInternalMode,
  EtPresetScenario,
  EtTechniqueMode,
  buildDefectOverlayPoints,
  evaluateEddyCurrentSimulation,
} from '../../../data/eddyCurrentEngine';
import { EtMechanismAndTrainingPanel } from './EtMechanismAndTrainingPanel';
import { CalibratedEtParams, EddyCurrentCalibrationLab } from './EddyCurrentCalibrationLab';
import { EddyfiMagnifiSoftwareView } from './EddyfiMagnifiSoftwareView';
import { EtConnectionsAndWiringStudio } from './EtConnectionsAndWiringStudio';
import { EtSpatialAr4d7dAndExamPanel } from './EtSpatialAr4d7dAndExamPanel';

export interface EddyCurrentDeviceConsoleProps {
  language: Language;
  variant?: 'full' | 'compact';
  initialDomain?: EtInspectionDomain;
  initialPresetId?: string;
  initialWorkspaceView?: 'console' | 'calibration' | 'software' | 'wiring' | 'ar_practical';
}

type SoftMenuId = 'freq_probe' | 'phase_null' | 'gain_alarm' | 'mix_rft' | 'code_log';
type ScreenLayoutMode = 'dual' | 'lissajous' | 'strip_skin' | 'cscan';

const INTERNAL_MODES: Array<{ id: EtInternalMode; labelAr: string; labelEn: string }> = [
  { id: 'bobbin_diff', labelAr: 'بوبين تفاضلي (Bobbin Diff)', labelEn: 'Bobbin Diff' },
  { id: 'bobbin_abs', labelAr: 'بوبين مطلق (Bobbin Abs)', labelEn: 'Bobbin Abs' },
  { id: 'ect_multifreq_mix', labelAr: 'مزج الترددات (Magnifi Mix)', labelEn: 'Multi-Freq Mix' },
  { id: 'eca_tube_array', labelAr: 'مصفوفة أنبوبية (DefHi® ECA)', labelEn: 'DefHi® Tube ECA' },
  { id: 'rotating_mrpc', labelAr: 'مجس دوّار (MRPC / +Point)', labelEn: 'Rotating MRPC' },
  { id: 'rft_carbon_steel', labelAr: 'تيار عن بُعد (RFT كربون)', labelEn: 'RFT Ferromagnetic' },
  { id: 'nft_fin_fan', labelAr: 'حقل قريب (NFT مبرد هواء)', labelEn: 'NFT Fin-Fan' },
  { id: 'mfl_array_tube', labelAr: 'تسرب فيض (MFL دوبلكس)', labelEn: 'MFL Array' },
  { id: 'iris_rotary_ut', labelAr: 'دوار بالمياه (IRIS UT)', labelEn: 'IRIS Rotary UT' },
];

const EXTERNAL_MODES: Array<{ id: EtExternalMode; labelAr: string; labelEn: string }> = [
  { id: 'pencil_surface', labelAr: 'مجس قلم سطحي (Pencil Probe)', labelEn: 'Pencil Surface' },
  { id: 'weld_scan', labelAr: 'فحص لحام سطحي (Weld Scan)', labelEn: 'Weld Scan Probe' },
  { id: 'eca_surface_array', labelAr: 'مصفوفة سطحية (I-Flex® ECA)', labelEn: 'I-Flex® ECA Array' },
  { id: 'teca_tangential_weld', labelAr: 'لحام مماسي (Sharck™ TECA)', labelEn: 'Sharck™ TECA Weld' },
  { id: 'conductivity_sort', labelAr: 'فرز السبائك (% IACS)', labelEn: 'Conductivity %IACS' },
  { id: 'pec_cui', labelAr: 'نبضي تحت العزل (PEC / PECA)', labelEn: 'Lyft® PEC / PECA' },
];

export const EddyCurrentDeviceConsole: React.FC<EddyCurrentDeviceConsoleProps> = ({
  language,
  variant = 'full',
  initialDomain = 'internal',
  initialPresetId,
  initialWorkspaceView = 'console',
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();
  const [workspaceView, setWorkspaceView] = useState<
    'console' | 'calibration' | 'software' | 'wiring' | 'ar_practical'
  >(initialWorkspaceView);

  const initialPreset = initialPresetId
    ? ET_PRESET_SCENARIOS.find((p) => p.id === initialPresetId)
    : undefined;

  const [domain, setDomain] = useState<EtInspectionDomain>(initialPreset?.domain ?? initialDomain);
  const [mode, setMode] = useState<EtTechniqueMode>(
    initialPreset?.mode ?? (initialDomain === 'external' ? 'pencil_surface' : 'bobbin_diff')
  );
  const [alloyId, setAlloyId] = useState<EtAlloyId>(
    initialPreset?.alloyId ?? (initialDomain === 'external' ? 'al_7075_t6' : '316l_ss')
  );
  const [frequencyKhz, setFrequencyKhz] = useState<number>(initialPreset?.frequencyKhz ?? 140);
  const [mixFrequencyKhz, setMixFrequencyKhz] = useState<number>(
    initialPreset?.mixFrequencyKhz ?? 45
  );
  const [gainDb, setGainDb] = useState<number>(initialPreset?.gainDb ?? 38);
  const [phaseRotationDeg, setPhaseRotationDeg] = useState<number>(
    initialPreset?.phaseRotationDeg ?? 0
  );
  const [liftOffMm, setLiftOffMm] = useState<number>(initialPreset?.liftOffMm ?? 0.1);
  const [fillFactorPct, setFillFactorPct] = useState<number>(initialPreset?.fillFactorPct ?? 86);
  const [probePositionMm, setProbePositionMm] = useState<number>(
    initialPreset?.probePositionMm ?? 650
  );
  const [nullOffsetX, setNullOffsetX] = useState<number>(0);
  const [nullOffsetY, setNullOffsetY] = useState<number>(0);
  const [mixEnabled, setMixEnabled] = useState<boolean>(initialPreset?.mixEnabled ?? false);
  const [highPassHz, setHighPassHz] = useState<number>(0);
  const [lowPassHz, setLowPassHz] = useState<number>(450);
  const [alarmThresholdPct, setAlarmThresholdPct] = useState<number>(40);

  const [instrumentId, setInstrumentId] = useState<EtInstrumentModelId>(
    (initialPreset?.domain ?? initialDomain) === 'external' ? 'nortec_600d' : 'ectane_3'
  );
  const [activeSoftMenu, setActiveSoftMenu] = useState<SoftMenuId>('freq_probe');
  const [screenLayout, setScreenLayout] = useState<ScreenLayoutMode>('dual');
  const [isFrozen, setIsFrozen] = useState<boolean>(false);
  const [isAlarmMuted, setIsAlarmMuted] = useState<boolean>(false);
  const [isAutoSweeping, setIsAutoSweeping] = useState<boolean>(false);
  const [activePresetId, setActivePresetId] = useState<string>(initialPreset?.id ?? '');
  const [isDefectsTrainingMode, setIsDefectsTrainingMode] = useState<boolean>(false);
  const [defectGuideStepIdx, setDefectGuideStepIdx] = useState<number>(0);
  const [focusedDefectSigId, setFocusedDefectSigId] =
    useState<EtDefectTrainingSignatureId>('base_lift_off');

  const activeInstrument = useMemo(
    () => ET_MODERN_INSTRUMENTS.find((inst) => inst.id === instrumentId) ?? ET_MODERN_INSTRUMENTS[0],
    [instrumentId]
  );

  const activeGuideStep =
    ET_DEFECT_INTERPRETATION_STEPS[defectGuideStepIdx] ?? ET_DEFECT_INTERPRETATION_STEPS[0];
  const focusedSignature =
    ET_DEFECT_TRAINING_SIGNATURES.find((s) => s.id === focusedDefectSigId) ??
    ET_DEFECT_TRAINING_SIGNATURES[0];

  // Trainee grading & XP state
  const [traineeDisposition, setTraineeDisposition] = useState<
    'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT'
  >('PLUG_OR_REJECT');
  const [loggedXpBanner, setLoggedXpBanner] = useState<{
    xpEarned: number;
    matched: boolean;
    verdictLabel: string;
  } | null>(null);

  // Live frozen snapshot vs continuous computation
  const liveOutput = useMemo(
    () =>
      evaluateEddyCurrentSimulation({
        domain,
        mode,
        alloyId,
        frequencyKhz,
        mixFrequencyKhz,
        gainDb,
        phaseRotationDeg,
        liftOffMm,
        fillFactorPct,
        probePositionMm,
        nullOffsetX,
        nullOffsetY,
        mixEnabled,
        highPassHz,
        lowPassHz,
        alarmThresholdPct,
      }),
    [
      domain,
      mode,
      alloyId,
      frequencyKhz,
      mixFrequencyKhz,
      gainDb,
      phaseRotationDeg,
      liftOffMm,
      fillFactorPct,
      probePositionMm,
      nullOffsetX,
      nullOffsetY,
      mixEnabled,
      highPassHz,
      lowPassHz,
      alarmThresholdPct,
    ]
  );

  // Auto pusher-puller sweep animation (respects prefers-reduced-motion & freeze)
  useEffect(() => {
    if (!isAutoSweeping || isFrozen) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setProbePositionMm((prev) => {
        const next = prev + 14;
        return next > 1000 ? 0 : next;
      });
    }, 90);
    timer.unref?.();

    return () => clearInterval(timer);
  }, [isAutoSweeping, isFrozen]);

  const handleDomainSwitch = (nextDomain: EtInspectionDomain) => {
    setDomain(nextDomain);
    setNullOffsetX(0);
    setNullOffsetY(0);
    setActivePresetId('');
    setLoggedXpBanner(null);
    if (nextDomain === 'internal') {
      setMode('bobbin_diff');
      setAlloyId('316l_ss');
      setFrequencyKhz(140);
      setLiftOffMm(0.1);
      setProbePositionMm(650);
    } else {
      setMode('pencil_surface');
      setAlloyId('al_7075_t6');
      setFrequencyKhz(250);
      setLiftOffMm(0.6);
      setProbePositionMm(575);
    }
  };

  const handleModeSwitch = (nextMode: EtTechniqueMode) => {
    setMode(nextMode);
    setActivePresetId('');
    setLoggedXpBanner(null);
    if (nextMode === 'rft_carbon_steel') {
      setAlloyId('carbon_steel_sa179');
      setFrequencyKhz(2.5);
      setGainDb(54);
    } else if (nextMode === 'nft_fin_fan') {
      setAlloyId('carbon_steel_sa179');
      setFrequencyKhz(24);
      setMixEnabled(true);
      setGainDb(48);
    } else if (nextMode === 'mfl_array_tube') {
      setAlloyId('duplex_2205');
      setFrequencyKhz(15);
      setGainDb(46);
      setScreenLayout('cscan');
    } else if (nextMode === 'iris_rotary_ut') {
      setAlloyId('carbon_steel_sa179');
      setFrequencyKhz(15);
      setGainDb(44);
      setScreenLayout('cscan');
    } else if (nextMode === 'eca_tube_array' || nextMode === 'ect_multifreq_mix') {
      setMixEnabled(true);
      setFrequencyKhz(160);
      setScreenLayout('cscan');
    } else if (nextMode === 'pec_cui') {
      setAlloyId('cast_iron_gray');
      setFrequencyKhz(1.5);
      setLiftOffMm(2.0);
      setGainDb(52);
      setScreenLayout('cscan');
    } else if (nextMode === 'teca_tangential_weld') {
      setAlloyId('carbon_steel_sa179');
      setFrequencyKhz(120);
      setLiftOffMm(1.2);
      setGainDb(45);
      setScreenLayout('cscan');
    } else if (nextMode === 'eca_surface_array') {
      setAlloyId('al_2024_t3');
      setFrequencyKhz(200);
      setLiftOffMm(0.3);
      setGainDb(42);
      setScreenLayout('cscan');
    } else if (nextMode === 'weld_scan') {
      setFrequencyKhz(220);
      setLiftOffMm(0.8);
    } else if (nextMode === 'conductivity_sort') {
      setAlloyId('al_7075_t6');
      setFrequencyKhz(60);
    }
  };

  const applyPreset = (preset: EtPresetScenario) => {
    setActivePresetId(preset.id);
    setDomain(preset.domain);
    setMode(preset.mode);
    setAlloyId(preset.alloyId);
    setFrequencyKhz(preset.frequencyKhz);
    setMixFrequencyKhz(preset.mixFrequencyKhz);
    setPhaseRotationDeg(preset.phaseRotationDeg);
    setGainDb(preset.gainDb);
    setLiftOffMm(preset.liftOffMm);
    setFillFactorPct(preset.fillFactorPct);
    setProbePositionMm(preset.probePositionMm);
    setMixEnabled(preset.mixEnabled);
    setNullOffsetX(0);
    setNullOffsetY(0);
    setIsFrozen(false);
    setLoggedXpBanner(null);
    if (preset.mode === 'pec_cui') {
      setInstrumentId('eddyfi_lyft');
      setScreenLayout('cscan');
    } else if (preset.mode === 'teca_tangential_weld' || preset.mode === 'eca_surface_array') {
      setInstrumentId('eddyfi_reddy');
      setScreenLayout('cscan');
    } else if (preset.mode === 'rotating_mrpc') {
      setInstrumentId('miz_200');
      setScreenLayout('cscan');
    } else if (preset.domain === 'internal') {
      setInstrumentId('ectane_3');
      if (
        preset.mode === 'eca_tube_array' ||
        preset.mode === 'mfl_array_tube' ||
        preset.mode === 'iris_rotary_ut'
      ) {
        setScreenLayout('cscan');
      }
    } else {
      setInstrumentId('nortec_600d');
    }
  };

  const handleSelectInstrument = (id: EtInstrumentModelId) => {
    setInstrumentId(id);
    const spec = ET_MODERN_INSTRUMENTS.find((item) => item.id === id);
    if (!spec) return;
    setDomain(spec.recommendedDomain);
    setMode(spec.recommendedMode);
    setFrequencyKhz(spec.defaultFreqKhz);
    if (id === 'eddyfi_lyft') {
      setAlloyId('cast_iron_gray');
      setLiftOffMm(2.1);
      setProbePositionMm(900);
      setScreenLayout('cscan');
    } else if (id === 'eddyfi_reddy') {
      setAlloyId('carbon_steel_sa179');
      setLiftOffMm(1.1);
      setProbePositionMm(575);
      setScreenLayout('cscan');
    } else if (id === 'miz_200') {
      setAlloyId('inconel_600');
      setLiftOffMm(0.1);
      setProbePositionMm(650);
      setScreenLayout('cscan');
    } else if (id === 'ectane_3') {
      setAlloyId('316l_ss');
      setLiftOffMm(0.1);
      setProbePositionMm(470);
      setScreenLayout('dual');
    } else {
      setAlloyId('carbon_steel_sa179');
      setLiftOffMm(0.8);
      setProbePositionMm(575);
      setScreenLayout('dual');
    }
  };

  const handleLoadAlloyFromStudio = (alloy: EtAlloySpec) => {
    setAlloyId(alloy.id);
    setDomain(alloy.recommendedDomain);
    setInstrumentId(alloy.recommendedInstrumentId);
    if (alloy.id === 'carbon_steel_sa179') {
      setMode('rft_carbon_steel');
      setFrequencyKhz(2.5);
    } else if (alloy.id === 'cast_iron_gray') {
      setMode('pec_cui');
      setFrequencyKhz(1.5);
    } else if (alloy.id === 'duplex_2205') {
      setMode('mfl_array_tube');
      setFrequencyKhz(15);
    } else if (alloy.id === 'al_2024_t3' || alloy.id === 'al_7075_t6') {
      setMode('eca_surface_array');
      setFrequencyKhz(200);
    } else if (alloy.id === 'copper_c11000') {
      setMode('bobbin_diff');
      setFrequencyKhz(12);
    } else {
      setMode('bobbin_diff');
      setFrequencyKhz(120);
    }
    setWorkspaceView('console');
  };

  const handleNullBalance = () => {
    // Capture current baseline impedance vector into electronic null offset
    // When on sound region / air lift-off, zeros the XY flying dot at (0,0)
    const rawDelta = evaluateEddyCurrentSimulation({
      domain,
      mode,
      alloyId,
      frequencyKhz,
      mixFrequencyKhz,
      gainDb,
      phaseRotationDeg: 0,
      liftOffMm,
      fillFactorPct,
      probePositionMm,
      nullOffsetX: 0,
      nullOffsetY: 0,
      mixEnabled,
      highPassHz,
      lowPassHz,
      alarmThresholdPct,
    });
    setNullOffsetX((prev) => Number((prev + rawDelta.cursorPoint.x).toFixed(1)));
    setNullOffsetY((prev) => Number((prev + rawDelta.cursorPoint.y).toFixed(1)));
  };

  const handleClearNull = () => {
    setNullOffsetX(0);
    setNullOffsetY(0);
    setPhaseRotationDeg(0);
    setIsFrozen(false);
  };

  const handleAutoAlignLiftOffHorizontal = () => {
    // Rotates phase so lift-off projects purely along -X horizontal axis (180°)
    setPhaseRotationDeg((prev) => (prev === 0 ? 12 : 0));
  };

  const handleLogInspection = () => {
    const matched = traineeDisposition === liveOutput.codeVerdict;
    const expectedBin: 'ACCEPT' | 'REJECT' =
      liveOutput.codeVerdict === 'PLUG_OR_REJECT' ? 'REJECT' : 'ACCEPT';
    const traineeBin: 'ACCEPT' | 'REJECT' =
      traineeDisposition === 'PLUG_OR_REJECT' ? 'REJECT' : 'ACCEPT';

    const record = recordSimulationAttempt({
      simulatorId: domain === 'internal' ? 'et-internal-tubing-console' : 'et-external-surface-console',
      targetSubTab: 'sim_labs_rt',
      simulatorTitle: {
        ar:
          domain === 'internal'
            ? 'جهاز التيارات الدوامية — الفحص الداخلي للأنابيب (ET/RFT)'
            : 'جهاز التيارات الدوامية — الفحص الخارجي للأسطح واللحامات',
        en:
          domain === 'internal'
            ? 'Eddy Current Instrument — Internal Tubing Inspection (ET/RFT)'
            : 'Eddy Current Instrument — External Surface & Weld Inspection',
      },
      ndtMethod: 'MULTI',
      defectTypes: [
        {
          id: liveOutput.activeLandmark?.id ?? `et_${domain}_${mode}`,
          ar: liveOutput.activeLandmark?.titleAr ?? liveOutput.verdictTitleAr,
          en: liveOutput.activeLandmark?.titleEn ?? liveOutput.verdictTitleEn,
        },
      ],
      status: matched ? 'PASS' : 'FAIL',
      codeVerdict: expectedBin,
      traineeVerdict: traineeBin,
      codeStandard: 'ASME Sec. V Art. 8 · TEMA RCB · ASTM E243',
      scorePct: matched ? 95 : 65,
      notes: {
        ar: `${domain.toUpperCase()} | ${mode} | ${frequencyKhz}kHz | δ=${liveOutput.skinDepthMm.toFixed(2)}mm | θ=${liveOutput.rotatedPhaseDeg}°`,
        en: `${domain.toUpperCase()} | ${mode} | ${frequencyKhz}kHz | δ=${liveOutput.skinDepthMm.toFixed(2)}mm | θ=${liveOutput.rotatedPhaseDeg}°`,
      },
    });
    setLoggedXpBanner({
      xpEarned: record.xpEarned,
      matched,
      verdictLabel: isAr ? liveOutput.verdictTitleAr : liveOutput.verdictTitleEn,
    });
  };

  const landmarks = domain === 'internal' ? ET_INTERNAL_LANDMARKS : ET_EXTERNAL_LANDMARKS;
  const activeModes = domain === 'internal' ? INTERNAL_MODES : EXTERNAL_MODES;

  const containerCls = isLight
    ? 'rounded-2xl border border-slate-300 bg-white text-slate-900 p-4 sm:p-5 space-y-5 shadow-sm'
    : 'rounded-2xl border border-slate-800 bg-slate-950/90 text-slate-100 p-4 sm:p-5 space-y-5';

  const subCardCls = isLight
    ? 'rounded-xl border border-slate-200 bg-slate-50 text-slate-900'
    : 'rounded-xl border border-slate-800 bg-slate-900/75 text-slate-100';

  // Build SVG path strings for Lissajous trail & Strip Chart
  const lissajousPathD = useMemo(() => {
    if (liveOutput.lissajousTrail.length === 0) return '';
    return liveOutput.lissajousTrail
      .map((pt, idx) => {
        const sx = 120 + pt.x * 1.02;
        const sy = 110 - pt.y * 0.96;
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [liveOutput.lissajousTrail]);

  const stripYPathD = useMemo(() => {
    return liveOutput.stripChart
      .map((pt, idx) => {
        const sx = 18 + (pt.posMm / 1000) * 236;
        const sy = 56 - Math.max(-44, Math.min(44, pt.yV * 4.5));
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [liveOutput.stripChart]);

  const stripXPathD = useMemo(() => {
    return liveOutput.stripChart
      .map((pt, idx) => {
        const sx = 18 + (pt.posMm / 1000) * 236;
        const sy = 152 - Math.max(-44, Math.min(44, pt.xV * 4.5));
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [liveOutput.stripChart]);

  const decayPathD = useMemo(() => {
    const maxD = liveOutput.decayCurve[liveOutput.decayCurve.length - 1]?.depthMm || 2;
    return liveOutput.decayCurve
      .map((pt, idx) => {
        const sx = 22 + (pt.depthMm / maxD) * 218;
        const sy = 188 - (pt.densityPct / 100) * 110;
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [liveOutput.decayCurve]);

  const cursorSvgX = 120 + liveOutput.cursorPoint.x * 1.02;
  const cursorSvgY = 110 - liveOutput.cursorPoint.y * 0.96;
  const stripCursorX = 18 + (probePositionMm / 1000) * 236;

  return (
    <section
      data-testid="eddy-current-device-console"
      className={containerCls}
    >
      {/* ====================================================================
          TOP HEADER: DOMAIN SWITCHER (INTERNAL vs EXTERNAL) + PRESETS
         ==================================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/70 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 font-bold">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'جهاز التيارات الدوامية المحمول الكامل (NORTEC 600D / ECTANE-ET)'
                : 'Complete Portable Eddy Current Flaw Detector (NORTEC 600D / ECTANE-ET)'}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-black">
            {isAr
              ? 'محاكي الفحص الكهرومغناطيسي المتكامل — الفحص الداخلي (Internal) والخارجي (External)'
              : 'Full Eddy Current Hardware Console & Internal / External Inspection Simulator'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* EDDYFI MAGNIFI / LYFT PRO SOFTWARE WORKSPACE SWITCHER */}
          <button
            type="button"
            data-testid="et-workspace-software-btn"
            onClick={() =>
              setWorkspaceView((v) => (v === 'software' ? 'console' : 'software'))
            }
            className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer flex items-center gap-1.5 ${
              workspaceView === 'software'
                ? 'bg-sky-400 text-slate-950 border-sky-200 shadow'
                : 'bg-slate-900 text-sky-300 border-sky-500/40 hover:border-sky-400 hover:text-white'
            }`}
          >
            <Monitor className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {workspaceView === 'software'
                ? isAr
                  ? 'العودة لوجه الجهاز Hardware'
                  : 'Hardware View'
                : isAr
                ? 'برنامج Magnifi® / Lyft® سوفت الجهاز'
                : 'Magnifi® / Lyft® Software'}
            </span>
          </button>

          {/* HARDWARE WIRING, CONNECTIONS & METALS MATRIX */}
          <button
            type="button"
            data-testid="et-workspace-wiring-btn"
            onClick={() =>
              setWorkspaceView((v) => (v === 'wiring' ? 'console' : 'wiring'))
            }
            className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer flex items-center gap-1.5 ${
              workspaceView === 'wiring'
                ? 'bg-amber-400 text-slate-950 border-amber-200 shadow'
                : 'bg-slate-900 text-amber-300 border-amber-500/40 hover:border-amber-400 hover:text-white'
            }`}
          >
            <Cable className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {workspaceView === 'wiring'
                ? isAr
                  ? 'العودة لجهاز الفحص'
                  : 'Back to Console'
                : isAr
                ? 'التوصيلات والمخارج والـ13 معدن'
                : 'Wiring, Pinouts & 13 Metals'}
            </span>
          </button>

          {/* CALIBRATION vs LIVE INSPECTION WORKSPACE SWITCHER */}
          <button
            type="button"
            data-testid="et-workspace-calibration-btn"
            onClick={() =>
              setWorkspaceView((v) => (v === 'calibration' ? 'console' : 'calibration'))
            }
            className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer flex items-center gap-1.5 ${
              workspaceView === 'calibration'
                ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow'
                : 'bg-slate-900 text-emerald-300 border-emerald-500/40 hover:border-emerald-400 hover:text-white'
            }`}
          >
            <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {workspaceView === 'calibration'
                ? isAr
                  ? 'العودة لجهاز الفحص المباشر'
                  : 'Back to Live ET Console'
                : isAr
                ? 'معمل المعايرة الكاملة'
                : 'Full ET Calibration Lab'}
            </span>
          </button>

          {/* AR / 3D / 4D / 7D SPATIAL STAGE & GUIDED PRACTICAL EXAM */}
          <button
            type="button"
            data-testid="et-workspace-ar-exam-btn"
            onClick={() =>
              setWorkspaceView((v) => (v === 'ar_practical' ? 'console' : 'ar_practical'))
            }
            className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer flex items-center gap-1.5 ${
              workspaceView === 'ar_practical'
                ? 'bg-cyan-400 text-slate-950 border-cyan-200 shadow'
                : 'bg-slate-900 text-cyan-300 border-cyan-500/40 hover:border-cyan-400 hover:text-white'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {workspaceView === 'ar_practical'
                ? isAr
                  ? 'العودة لجهاز الفحص'
                  : 'Back to Live Console'
                : isAr
                ? 'الاختبار العملي AR / 3D / 4D / 7D'
                : 'AR / 3D / 4D / 7D Practical Exam'}
            </span>
          </button>

          {/* DEFECTS TRAINING MODE TOGGLE */}
          <button
            type="button"
            data-testid="et-defects-training-toggle"
            aria-pressed={isDefectsTrainingMode}
            onClick={() => {
              setWorkspaceView('console');
              const next = !isDefectsTrainingMode;
              setIsDefectsTrainingMode(next);
              if (next && screenLayout === 'strip_skin') {
                setScreenLayout('dual');
              }
            }}
            className={`px-3 py-2 rounded-xl text-xs font-black border transition cursor-pointer flex items-center gap-1.5 ${
              isDefectsTrainingMode
                ? 'bg-purple-500 text-white border-purple-300 shadow-lg shadow-purple-950/50'
                : 'bg-slate-900 text-purple-300 border-purple-500/40 hover:border-purple-400 hover:text-white'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? isDefectsTrainingMode
                  ? 'وضع التدريب (مفعّل)'
                  : 'دليل تفسير العيوب'
                : isDefectsTrainingMode
                ? 'Defects Training Mode (ON)'
                : 'Defects Training Mode'}
            </span>
          </button>

          {/* INTERNAL vs EXTERNAL PRIMARY SWITCHER */}
          <div
            className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-900 border border-slate-700 shrink-0"
            role="group"
            aria-label={isAr ? 'نطاق الفحص بالتيارات الدوامية' : 'Eddy Current Inspection Domain'}
          >
            <button
              type="button"
              data-testid="et-domain-internal-btn"
              onClick={() => {
                setWorkspaceView('console');
                handleDomainSwitch('internal');
              }}
              className={`px-3 py-2 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                domain === 'internal'
                  ? 'bg-cyan-500 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isAr ? 'فحص داخلي (Internal Tubing)' : 'Internal Tubing Mode'}
              </span>
            </button>

            <button
              type="button"
              data-testid="et-domain-external-btn"
              onClick={() => {
                setWorkspaceView('console');
                handleDomainSwitch('external');
              }}
              className={`px-3 py-2 rounded-lg text-xs font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
                domain === 'external'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isAr ? 'فحص خارجي (External Surface)' : 'External Surface Mode'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {workspaceView === 'calibration' ? (
        <EddyCurrentCalibrationLab
          language={language}
          onApplyCalibrationToConsole={(params: CalibratedEtParams) => {
            const nextDomain = params.standardId === 'asme_tubing_sb163' ? 'internal' : 'external';
            setDomain(nextDomain);
            setMode(nextDomain === 'internal' ? 'bobbin_diff' : 'weld_scan');
            setAlloyId(params.alloyId);
            setFrequencyKhz(params.frequencyKhz);
            setMixFrequencyKhz(params.mixFrequencyKhz);
            setGainDb(params.gainDb);
            setPhaseRotationDeg(params.phaseRotationDeg);
            setMixEnabled(params.mixEnabled);
            setNullOffsetX(params.nullOffsetX);
            setNullOffsetY(params.nullOffsetY);
            setWorkspaceView('console');
          }}
        />
      ) : workspaceView === 'software' ? (
        <EddyfiMagnifiSoftwareView
          language={language}
          instrument={activeInstrument}
          inputs={{
            domain,
            mode,
            alloyId,
            frequencyKhz,
            mixFrequencyKhz,
            gainDb,
            phaseRotationDeg,
            liftOffMm,
            fillFactorPct,
            probePositionMm,
            nullOffsetX,
            nullOffsetY,
            mixEnabled,
            highPassHz,
            lowPassHz,
            alarmThresholdPct,
          }}
          output={liveOutput}
          onChangePosition={(pos) => {
            setIsAutoSweeping(false);
            setProbePositionMm(pos);
          }}
          onChangeMode={handleModeSwitch}
          onChangeAlloy={setAlloyId}
          onChangeFrequency={setFrequencyKhz}
          onToggleMix={() => setMixEnabled((v) => !v)}
          onPhaseAlign={handleAutoAlignLiftOffHorizontal}
          onApplyPreset={applyPreset}
        />
      ) : workspaceView === 'wiring' ? (
        <EtConnectionsAndWiringStudio
          language={language}
          activeInstrumentId={instrumentId}
          activeAlloyId={alloyId}
          onSelectInstrument={handleSelectInstrument}
          onLoadAlloyIntoConsole={handleLoadAlloyFromStudio}
        />
      ) : workspaceView === 'ar_practical' ? (
        <EtSpatialAr4d7dAndExamPanel
          language={language}
          instrumentId={instrumentId}
          onSelectInstrument={handleSelectInstrument}
          inputs={{
            domain,
            mode,
            alloyId,
            frequencyKhz,
            mixFrequencyKhz,
            gainDb,
            phaseRotationDeg,
            liftOffMm,
            fillFactorPct,
            probePositionMm,
            nullOffsetX,
            nullOffsetY,
            mixEnabled,
            highPassHz,
            lowPassHz,
            alarmThresholdPct,
          }}
          output={liveOutput}
          onChangeDomain={handleDomainSwitch}
          onChangeMode={handleModeSwitch}
          onChangeAlloy={setAlloyId}
          onChangeFrequency={setFrequencyKhz}
          onChangeLiftOff={setLiftOffMm}
          onChangePosition={(pos) => {
            setIsAutoSweeping(false);
            setProbePositionMm(pos);
          }}
          onNullBalance={handleNullBalance}
          onAlignHorizontalLiftOff={handleAutoAlignLiftOffHorizontal}
          onToggleMix={() => setMixEnabled((v) => !v)}
          onClearNullAndReset={handleClearNull}
          traineeDisposition={traineeDisposition}
          onChangeTraineeDisposition={setTraineeDisposition}
        />
      ) : (
        <>

      {/* ====================================================================
          MODERN INDUSTRY ET & EDDYFI INSTRUMENTS FLEET SELECTOR (5 DEVICES)
         ==================================================================== */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-bold text-cyan-400">
          <span>
            {isAr
              ? 'منظومة أجهزة Eddyfi والشركات المعتمدة عالمياً (اختر الجهاز لتشغيل واجهته وتوصيلاته):'
              : 'Industry Eddyfi & Partner Hardware Fleet (Select Hardware + Software Link):'}
          </span>
          <span className="text-sky-300">
            {isAr ? `البرنامج المتصل: ${activeInstrument.softwareDisplayName}` : `Linked Software: ${activeInstrument.softwareDisplayName}`}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {ET_MODERN_INSTRUMENTS.map((inst) => {
            const isSel = inst.id === instrumentId;
            return (
              <button
                key={inst.id}
                type="button"
                data-testid={`et-instrument-card-${inst.id}`}
                onClick={() => handleSelectInstrument(inst.id)}
                className={`p-3 rounded-xl border text-start transition cursor-pointer flex flex-col justify-between gap-1.5 ${
                  isSel
                    ? 'bg-amber-500/15 border-amber-400 text-amber-200 shadow-sm'
                    : isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-800 hover:border-amber-400/60'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-[10px] font-mono font-bold text-cyan-400">
                    {inst.brand.split(' ')[0]}
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-950/70 border border-slate-700 text-amber-300">
                    {inst.freqRangeText}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-black">
                  {inst.modelName}
                </div>
                <div className="text-[10px] font-mono text-sky-300">
                  {inst.softwareDisplayName}
                </div>
                <div className="text-[10.5px] opacity-85 leading-snug">
                  {isAr ? inst.fieldUseAr : inst.fieldUseEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sub-Technique Tabs + Quick Field Scenario Presets */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-slate-400">
            {isAr ? 'تقنية المجس:' : 'Probe Technique:'}
          </span>
          {activeModes.map((m) => (
            <button
              key={m.id}
              type="button"
              data-testid={`et-mode-btn-${m.id}`}
              onClick={() => handleModeSwitch(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                mode === m.id
                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {isAr ? m.labelAr : m.labelEn}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-amber-400 font-bold">
            {isAr ? 'سيناريوهات ميدانية جاهزة:' : 'Field Presets:'}
          </span>
          {ET_PRESET_SCENARIOS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              data-testid={`et-preset-${preset.id}`}
              onClick={() => applyPreset(preset)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                activePresetId === preset.id
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-amber-400/50'
              }`}
            >
              {isAr ? preset.titleAr : preset.titleEn}
            </button>
          ))}
        </div>
      </div>

      {/* ====================================================================
          MAIN TWO-ZONE WORKSPACE:
          [1] FULL REALISTIC PORTABLE ET HARDWARE INSTRUMENT CHASSIS
          [2] LIVE INTERNAL TUBE / EXTERNAL SURFACE WORKTABLE & INSIDE-METAL PHYSICS
         ==================================================================== */}
      <div
        className={`grid grid-cols-1 ${
          variant === 'full' ? 'xl:grid-cols-12' : 'lg:grid-cols-12'
        } gap-5 items-stretch`}
      >
        {/* ==================== [1] COMPLETE ET INSTRUMENT CHASSIS ==================== */}
        <div
          data-testid="et-hardware-chassis"
          className={`${
            variant === 'full' ? 'xl:col-span-7' : 'lg:col-span-7'
          } rounded-2xl border-4 border-slate-700 bg-[#0b1220] text-slate-100 p-3.5 sm:p-4 shadow-2xl flex flex-col justify-between space-y-3 relative`}
        >
          {/* Rugged Industrial Top Port & Status Bezel */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-[10px]">
            <div className="flex items-center gap-2.5">
              <span
                data-testid="et-active-instrument-badge"
                className="inline-flex items-center gap-1.5 font-black text-amber-400 tracking-wider"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                {activeInstrument.brand.toUpperCase()} {activeInstrument.modelName}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-700 text-cyan-300">
                {activeInstrument.connectorBadge} ● {domain === 'internal' ? 'INTERNAL' : 'EXTERNAL'}
              </span>
              {mixEnabled && (
                <span className="px-1.5 py-0.5 rounded bg-purple-950/70 border border-purple-400/40 text-purple-200">
                  MIX f₁/f₂ ON
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span
                data-testid="et-alarm-led"
                className={`px-2 py-0.5 rounded border font-black inline-flex items-center gap-1 ${
                  liveOutput.isAlarmTriggered && !isAlarmMuted
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/60'
                    : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                {liveOutput.isAlarmTriggered && !isAlarmMuted ? (
                  <>
                    <AlertTriangle className="w-3 h-3" aria-hidden="true" />
                    <span>ALARM GATE</span>
                  </>
                ) : (
                  <span>● GATE ARMED</span>
                )}
              </span>

              <button
                type="button"
                onClick={() => setIsAlarmMuted(!isAlarmMuted)}
                className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
                aria-label={isAr ? 'كتم صوت الإنذار' : 'Mute Alarm'}
              >
                {isAlarmMuted ? (
                  <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Instrument Body: Recessed LCD Screen + Hardware Tactile Keypad */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
            {/* LCD Display + F1-F5 Softkeys (8 Cols) */}
            <div className="md:col-span-8 flex flex-col justify-between rounded-xl border-2 border-slate-800 bg-black p-2.5 space-y-2">
              {/* Top 5-Slot Instrument Digital Telemetry Strip */}
              <div className="grid grid-cols-5 gap-1.5 pb-1.5 border-b border-slate-800 font-mono tabular-nums text-center">
                <div className="bg-slate-950 rounded p-1 border border-slate-800/80">
                  <div className="text-[9px] text-slate-400">PHASE θ</div>
                  <div
                    data-testid="et-readout-phase"
                    className="text-xs sm:text-sm font-black text-amber-400"
                  >
                    {liveOutput.rotatedPhaseDeg}°
                  </div>
                </div>
                <div className="bg-slate-950 rounded p-1 border border-slate-800/80">
                  <div className="text-[9px] text-slate-400">Vpp / %FSH</div>
                  <div
                    data-testid="et-readout-amp"
                    className={`text-xs sm:text-sm font-black ${
                      liveOutput.isAlarmTriggered ? 'text-rose-400' : 'text-emerald-400'
                    }`}
                  >
                    {liveOutput.amplitudeV.toFixed(1)}V
                  </div>
                </div>
                <div className="bg-slate-950 rounded p-1 border border-slate-800/80">
                  <div className="text-[9px] text-slate-400">SKIN δ / 3δ</div>
                  <div
                    data-testid="et-readout-skin-depth"
                    className="text-xs sm:text-sm font-black text-cyan-400"
                  >
                    {liveOutput.skinDepthMm.toFixed(2)}mm
                  </div>
                </div>
                <div className="bg-slate-950 rounded p-1 border border-slate-800/80">
                  <div className="text-[9px] text-slate-400">POS / SNR</div>
                  <div className="text-xs sm:text-sm font-black text-slate-200">
                    {probePositionMm}mm
                  </div>
                </div>
                <div className="bg-slate-950 rounded p-1 border border-slate-800/80">
                  <div className="text-[9px] text-slate-400">FREQ / GAIN</div>
                  <div className="text-xs sm:text-sm font-black text-white">
                    {frequencyKhz}k / {gainDb}dB
                  </div>
                </div>
              </div>

              {/* Screen Layout Mode Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-slate-400 px-1">
                <span>
                  {liveOutput.alloy.nameEn.split(' ')[0]} · %IACS={liveOutput.alloy.conductivityIacs} · μᵣ=
                  {liveOutput.alloy.relativePermeability} · 3δ={liveOutput.effectiveDepth3DeltaMm.toFixed(2)}mm
                </span>
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'dual', label: 'XY + STRIP' },
                      { id: 'cscan', label: 'XY + C-SCAN' },
                      { id: 'lissajous', label: 'XY FULL' },
                      { id: 'strip_skin', label: 'STRIP + δ' },
                    ] as const
                  ).map((scr) => (
                    <button
                      key={scr.id}
                      type="button"
                      data-testid={`et-screen-layout-${scr.id}`}
                      onClick={() => setScreenLayout(scr.id)}
                      className={`px-1.5 py-0.5 rounded border text-[9px] cursor-pointer ${
                        screenLayout === scr.id
                          ? 'bg-cyan-600 text-white border-cyan-400 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {scr.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Crisp OLED Instrument Screen (XY Lissajous + Strip Chart + Skin Decay) */}
              <svg
                viewBox="0 0 520 228"
                data-testid="et-instrument-screen-svg"
                className="w-full h-auto rounded-lg bg-[#030712] border border-slate-800 select-none"
                role="img"
                aria-label={
                  isAr
                    ? 'شاشة جهاز التيارات الدوامية: مستوى الممانعة المركبة والمسجل الزمني'
                    : 'Eddy Current Instrument Screen: XY Impedance Plane & Strip Chart'
                }
              >
                {/* LEFT PANEL: XY IMPEDANCE PLANE (Shown in 'dual' and 'lissajous') */}
                {screenLayout !== 'strip_skin' && (
                  <g>
                    <rect
                      x="8"
                      y="8"
                      width={screenLayout === 'lissajous' ? '504' : '228'}
                      height="212"
                      rx="8"
                      fill="#040b18"
                      stroke="#1e293b"
                    />
                    <g
                      transform={
                        screenLayout === 'lissajous' ? 'translate(136, 0)' : 'translate(0, 0)'
                      }
                    >
                      {/* Polar Rings & Cartesian Graticule */}
                      <line x1="120" y1="18" x2="120" y2="204" stroke="#1e293b" strokeDasharray="3 3" />
                      <line x1="20" y1="110" x2="222" y2="110" stroke="#1e293b" strokeDasharray="3 3" />
                      <circle cx="120" cy="110" r="42" fill="none" stroke="#0f172a" strokeWidth="1" />
                      <circle cx="120" cy="110" r="82" fill="none" stroke="#0f172a" strokeWidth="1" />

                      {/* Alarm Gate Threshold Box */}
                      <rect
                        x="28"
                        y={110 - (alarmThresholdPct / 100) * 86}
                        width="184"
                        height={(alarmThresholdPct / 100) * 172}
                        fill="none"
                        stroke={liveOutput.isAlarmTriggered ? '#fb7185' : '#334155'}
                        strokeOpacity="0.45"
                        strokeDasharray="4 3"
                      />

                      {/* Lift-Off Horizontal Alignment Vector */}
                      <line
                        x1="120"
                        y1="110"
                        x2={120 + liveOutput.liftOffShiftX * 3.2}
                        y2={110 - liveOutput.liftOffShiftY * 3.2}
                        stroke="#94a3b8"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                      <text x="18" y="21" fill="#64748b" fontSize="8.5" fontFamily="monospace">
                        XY IMPEDANCE (R vs XL) · ROT {phaseRotationDeg}°
                      </text>
                      <text x="20" y="106" fill="#64748b" fontSize="7.5" fontFamily="monospace">
                        LIFT-OFF HORIZ
                      </text>

                      {/* Reference ID / OD Phase Rays */}
                      <line
                        x1="120"
                        y1="110"
                        x2="178"
                        y2="60"
                        stroke="#38bdf8"
                        strokeOpacity="0.28"
                        strokeDasharray="3 3"
                      />
                      <text x="176" y="57" fill="#38bdf8" fontSize="7.5" fontFamily="monospace">
                        ID 40°
                      </text>
                      <line
                        x1="120"
                        y1="110"
                        x2="68"
                        y2="54"
                        stroke="#fbbf24"
                        strokeOpacity="0.28"
                        strokeDasharray="3 3"
                      />
                      <text x="38" y="51" fill="#fbbf24" fontSize="7.5" fontFamily="monospace">
                        OD 125°
                      </text>

                      {/* Defects Training Mode: Overlaid NDT Defect & Base Interference Signatures */}
                      {isDefectsTrainingMode && (
                        <g data-testid="et-defects-overlay-group">
                          {ET_DEFECT_TRAINING_SIGNATURES.map((sig) => {
                            const isFocused = sig.id === focusedDefectSigId;
                            const dPath = buildDefectOverlayPoints(sig, phaseRotationDeg);
                            const tipRad = ((sig.baseAngleDeg + phaseRotationDeg) * Math.PI) / 180;
                            const lx = 120 + Math.cos(tipRad) * (sig.reach * 0.78);
                            const ly = 110 - Math.sin(tipRad) * (sig.reach * 0.78);
                            return (
                              <g key={sig.id}>
                                <path
                                  d={dPath}
                                  fill="none"
                                  stroke={sig.strokeColor}
                                  strokeWidth={isFocused ? '2.4' : '1.3'}
                                  strokeOpacity={isFocused ? 0.96 : 0.48}
                                  strokeDasharray={sig.category === 'interference' ? '4 2' : undefined}
                                />
                                <text
                                  x={Math.max(18, Math.min(182, lx))}
                                  y={Math.max(28, Math.min(196, ly))}
                                  fill={sig.strokeColor}
                                  fillOpacity={isFocused ? 1 : 0.7}
                                  fontSize={isFocused ? '7.8' : '6.6'}
                                  fontWeight={isFocused ? 'bold' : 'normal'}
                                  fontFamily="monospace"
                                >
                                  {sig.shortTag}
                                </text>
                              </g>
                            );
                          })}
                        </g>
                      )}

                      {/* Live Lissajous Signal Loop */}
                      {lissajousPathD && (
                        <path
                          d={lissajousPathD}
                          fill="none"
                          stroke={
                            liveOutput.codeVerdict === 'PLUG_OR_REJECT'
                              ? '#fb7185'
                              : domain === 'external'
                              ? '#fbbf24'
                              : '#22d3ee'
                          }
                          strokeWidth="2.4"
                        />
                      )}

                      {/* Live Flying Cursor Dot */}
                      <circle
                        cx={cursorSvgX}
                        cy={cursorSvgY}
                        r="4.2"
                        fill="#ffffff"
                        stroke={liveOutput.isAlarmTriggered ? '#fb7185' : '#22d3ee'}
                        strokeWidth="2"
                      />
                    </g>
                  </g>
                )}

                {/* RIGHT PANEL: STRIP CHART OR SKIN DEPTH CURVE */}
                {screenLayout !== 'lissajous' && (
                  <g transform={screenLayout === 'strip_skin' ? 'translate(8, 0)' : 'translate(244, 0)'}>
                    <rect
                      x="0"
                      y="8"
                      width={screenLayout === 'strip_skin' ? '504' : '268'}
                      height="212"
                      rx="8"
                      fill="#040b18"
                      stroke="#1e293b"
                    />
                    {screenLayout === 'dual' ? (
                      <g>
                        <text x="12" y="21" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                          CH-Y (VERT FLAW) &amp; CH-X (HORIZ) vs 0–1000mm
                        </text>
                        {/* CH-Y baseline */}
                        <line x1="18" y1="56" x2="254" y2="56" stroke="#1e293b" />
                        <text x="12" y="34" fill="#22d3ee" fontSize="8" fontFamily="monospace">
                          Y
                        </text>
                        <path d={stripYPathD} fill="none" stroke="#22d3ee" strokeWidth="1.9" />

                        {/* CH-X baseline */}
                        <line x1="18" y1="152" x2="254" y2="152" stroke="#1e293b" />
                        <text x="12" y="130" fill="#fbbf24" fontSize="8" fontFamily="monospace">
                          X
                        </text>
                        <path d={stripXPathD} fill="none" stroke="#fbbf24" strokeWidth="1.6" />

                        {/* Landmark pins along strip chart */}
                        {landmarks.map((lm) => {
                          const lx = 18 + (lm.positionMm / 1000) * 236;
                          return (
                            <line
                              key={lm.id}
                              x1={lx}
                              y1="196"
                              x2={lx}
                              y2="205"
                              stroke={lm.disposition === 'PLUG_OR_REJECT' ? '#fb7185' : '#38bdf8'}
                              strokeWidth="2"
                            />
                          );
                        })}

                        {/* Active Moving Probe Position Marker */}
                        <line
                          x1={stripCursorX}
                          y1="26"
                          x2={stripCursorX}
                          y2="204"
                          stroke="#ffffff"
                          strokeWidth="1.3"
                          strokeDasharray="3 2"
                        />
                        <text x="16" y="213" fill="#64748b" fontSize="8" fontFamily="monospace">
                          0mm
                        </text>
                        <text x="115" y="213" fill="#ffffff" fontSize="8" fontFamily="monospace">
                          POS: {probePositionMm}mm
                        </text>
                        <text x="226" y="213" fill="#64748b" fontSize="8" fontFamily="monospace">
                          1000mm
                        </text>
                      </g>
                    ) : screenLayout === 'cscan' ? (
                      /* 360° MRPC / ECA / TECA / PEC / IRIS C-SCAN ROLL-OUT HEATMAP */
                      <g>
                        <text x="12" y="21" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">
                          {mode === 'teca_tangential_weld'
                            ? 'TECA SHARCK C-SCAN'
                            : mode === 'eca_surface_array'
                            ? 'I-FLEX ECA C-SCAN'
                            : mode === 'eca_tube_array'
                            ? 'DEFHI ECA 360°'
                            : mode === 'iris_rotary_ut'
                            ? 'IRIS UT B/C-SCAN'
                            : mode === 'mfl_array_tube'
                            ? 'MFL ARRAY MAP'
                            : mode === 'nft_fin_fan'
                            ? 'NFT FIN-FAN MAP'
                            : mode === 'pec_cui'
                            ? 'PEC/PECA C-SCAN'
                            : '360° MRPC C-SCAN'}{' '}
                          ({activeInstrument.modelName}) · LOSS {liveOutput.estimatedWallLossPct}%
                        </text>
                        {liveOutput.cscanGrid.map((cell) => {
                          const cxCell = 22 + cell.posIdx * 19;
                          const cyCell = 36 + (cell.angleDeg / 60) * 26;
                          const fill =
                            cell.intensity > 0.65
                              ? '#fb7185'
                              : cell.intensity > 0.35
                              ? '#fbbf24'
                              : cell.intensity > 0.15
                              ? '#22d3ee'
                              : '#0f172a';
                          return (
                            <rect
                              key={`${cell.posIdx}-${cell.angleDeg}`}
                              x={cxCell}
                              y={cyCell}
                              width="17"
                              height="23"
                              rx="2"
                              fill={fill}
                              fillOpacity={cell.intensity > 0.15 ? 0.85 : 0.6}
                              stroke="#1e293b"
                              strokeWidth="0.6"
                            />
                          );
                        })}
                        <text x="16" y="211" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                          0°–360° CIRC · WINDOW ±110mm AROUND {probePositionMm}mm
                        </text>
                      </g>
                    ) : (
                      /* Skin Depth Exponential Decay Curve View */
                      <g transform="translate(115, 0)">
                        <text x="18" y="26" fill="#22d3ee" fontSize="9.5" fontFamily="monospace">
                          SKIN EFFECT DECAY CURVE: J(x) = J₀·e^(-x/δ)
                        </text>
                        <line x1="22" y1="78" x2="22" y2="188" stroke="#334155" />
                        <line x1="22" y1="188" x2="245" y2="188" stroke="#334155" />
                        {/* 37% 1/e threshold line */}
                        <line x1="22" y1="147" x2="245" y2="147" stroke="#fbbf24" strokeDasharray="4 3" />
                        <text x="170" y="143" fill="#fbbf24" fontSize="8" fontFamily="monospace">
                          37% (δ={liveOutput.skinDepthMm.toFixed(2)}mm)
                        </text>
                        <path d={decayPathD} fill="none" stroke="#22d3ee" strokeWidth="2.5" />
                        <text x="22" y="205" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                          Surface 0mm → Wall {liveOutput.wallThicknessMm}mm (3δ = {liveOutput.effectiveDepth3DeltaMm.toFixed(2)}mm)
                        </text>
                      </g>
                    )}
                  </g>
                )}
              </svg>

              {/* Step-by-Step Defects Training Tooltip Guide (Active when Defects Training Mode ON) */}
              {isDefectsTrainingMode && (
                <div
                  data-testid="et-defects-tooltip-guide"
                  className="rounded-xl border border-purple-400/50 bg-[#0d1428] p-3 space-y-2.5 shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 border border-purple-400/50 text-purple-200 font-mono text-[10px] font-black">
                        {isAr
                          ? `دليل التفسير ${defectGuideStepIdx + 1}/${ET_DEFECT_INTERPRETATION_STEPS.length}`
                          : `STEP ${defectGuideStepIdx + 1}/${ET_DEFECT_INTERPRETATION_STEPS.length}`}
                      </span>
                      <span className="text-xs font-black text-white">
                        {isAr ? activeGuideStep.titleAr : activeGuideStep.titleEn}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        data-testid="et-tooltip-prev-btn"
                        onClick={() => {
                          const prev =
                            (defectGuideStepIdx - 1 + ET_DEFECT_INTERPRETATION_STEPS.length) %
                            ET_DEFECT_INTERPRETATION_STEPS.length;
                          setDefectGuideStepIdx(prev);
                          setFocusedDefectSigId(
                            ET_DEFECT_INTERPRETATION_STEPS[prev].focusSignatureId
                          );
                        }}
                        className="p-1 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                        aria-label={isAr ? 'الخطوة السابقة' : 'Previous step'}
                      >
                        <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        data-testid="et-tooltip-next-btn"
                        onClick={() => {
                          const next =
                            (defectGuideStepIdx + 1) % ET_DEFECT_INTERPRETATION_STEPS.length;
                          setDefectGuideStepIdx(next);
                          setFocusedDefectSigId(
                            ET_DEFECT_INTERPRETATION_STEPS[next].focusSignatureId
                          );
                        }}
                        className="p-1 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
                        aria-label={isAr ? 'الخطوة التالية' : 'Next step'}
                      >
                        <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        data-testid="et-tooltip-close-btn"
                        onClick={() => setIsDefectsTrainingMode(false)}
                        className="p-1 rounded bg-slate-900 border border-slate-700 text-slate-400 hover:text-rose-300 cursor-pointer"
                        aria-label={isAr ? 'إغلاق الدليل' : 'Close training guide'}
                      >
                        <X className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Overlaid Signal Chips (Defects vs Base Interference) */}
                  <div className="flex flex-wrap gap-1.5">
                    {ET_DEFECT_TRAINING_SIGNATURES.map((sig) => {
                      const activeChip = sig.id === focusedDefectSigId;
                      return (
                        <button
                          key={sig.id}
                          type="button"
                          data-testid={`et-overlay-sig-${sig.id}`}
                          onClick={() => {
                            setFocusedDefectSigId(sig.id);
                            setDefectGuideStepIdx(sig.recommendedStepIndex);
                          }}
                          className={`px-2 py-1 rounded-lg border text-[10px] font-bold cursor-pointer transition inline-flex items-center gap-1.5 ${
                            activeChip
                              ? 'bg-slate-800 border-white text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                          }`}
                        >
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: sig.strokeColor }}
                            aria-hidden="true"
                          />
                          <span>{sig.shortTag}</span>
                          <span className="text-[9px] opacity-75">
                            {sig.category === 'defect'
                              ? isAr
                                ? 'عيب'
                                : 'Defect'
                              : isAr
                              ? 'تداخل'
                              : 'Base'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Signal Interpretation vs Base Metal Interference */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] leading-snug">
                    <div className="rounded-lg bg-slate-950/90 border border-slate-800 p-2 space-y-1">
                      <div className="font-bold text-cyan-300">
                        {isAr ? focusedSignature.labelAr : focusedSignature.labelEn} (
                        {focusedSignature.phaseWindowLabel})
                      </div>
                      <p className="text-slate-300">
                        {isAr ? focusedSignature.geometryClueAr : focusedSignature.geometryClueEn}
                      </p>
                      <p className="text-amber-200/90">
                        {isAr ? activeGuideStep.actionCueAr : activeGuideStep.actionCueEn}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-950/90 border border-purple-500/30 p-2 space-y-1">
                      <div className="font-bold text-purple-300">
                        {isAr
                          ? 'التمييز عن تداخل المعدن الأساسي:'
                          : 'Flaw vs Base Metal Interference:'}
                      </div>
                      <p className="text-slate-200">
                        {isAr
                          ? focusedSignature.interpretationVsBaseAr
                          : focusedSignature.interpretationVsBaseEn}
                      </p>
                      <p className="text-slate-400">
                        {isAr
                          ? activeGuideStep.compareDefectVsBaseAr
                          : activeGuideStep.compareDefectVsBaseEn}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Bottom F1–F5 Hardware Softkeys */}
              <div className="grid grid-cols-5 gap-1 pt-1 border-t border-slate-800 font-mono text-[10px]">
                {(
                  [
                    { id: 'freq_probe', f: 'F1', label: 'FREQ/MAT' },
                    { id: 'phase_null', f: 'F2', label: 'PHASE/NULL' },
                    { id: 'gain_alarm', f: 'F3', label: 'GAIN/GATE' },
                    { id: 'mix_rft', f: 'F4', label: 'MIX/FILL' },
                    { id: 'code_log', f: 'F5', label: 'CODE/LOG' },
                  ] as const
                ).map((sk) => (
                  <button
                    key={sk.id}
                    type="button"
                    data-testid={`et-softkey-${sk.id}`}
                    onClick={() => setActiveSoftMenu(sk.id)}
                    className={`py-1.5 rounded border text-center cursor-pointer transition ${
                      activeSoftMenu === sk.id
                        ? 'bg-amber-500 text-slate-950 border-amber-300 font-black'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="block text-[8.5px] opacity-75">{sk.f}</span>
                    <span>{sk.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Right Tactile Hardware Keypad & Parameter Soft-Menu (4 Cols) */}
            <div className="md:col-span-4 rounded-xl border border-slate-800 bg-slate-900/90 p-3 flex flex-col justify-between space-y-2.5 font-mono text-xs">
              {/* Dedicated Instrument Hard-Keys */}
              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                <button
                  type="button"
                  data-testid="et-hardkey-null"
                  onClick={handleNullBalance}
                  className="py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-black border border-cyan-400 cursor-pointer"
                >
                  NULL / BAL
                </button>
                <button
                  type="button"
                  data-testid="et-hardkey-freeze"
                  onClick={() => setIsFrozen(!isFrozen)}
                  className={`py-2 rounded-lg border font-black cursor-pointer ${
                    isFrozen
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-slate-950 text-slate-200 border-slate-700'
                  }`}
                >
                  {isFrozen ? 'FROZEN' : 'FREEZE'}
                </button>

                <button
                  type="button"
                  data-testid="et-hardkey-mix"
                  onClick={() => setMixEnabled(!mixEnabled)}
                  className={`py-2 rounded-lg border font-bold cursor-pointer ${
                    mixEnabled
                      ? 'bg-purple-600 text-white border-purple-400'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  MIX f₁/f₂ {mixEnabled ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  data-testid="et-hardkey-autophase"
                  onClick={handleAutoAlignLiftOffHorizontal}
                  className="py-2 rounded-lg bg-slate-950 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-bold cursor-pointer"
                >
                  HORIZ ALIGN
                </button>

                <button
                  type="button"
                  onClick={() => setGainDb((g) => Math.min(90, g + 6))}
                  className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-400 text-white font-bold cursor-pointer"
                >
                  GAIN +6 dB
                </button>
                <button
                  type="button"
                  onClick={() => setGainDb((g) => Math.max(10, g - 6))}
                  className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-cyan-400 text-white font-bold cursor-pointer"
                >
                  GAIN -6 dB
                </button>

                <button
                  type="button"
                  onClick={() => setPhaseRotationDeg((p) => (p + 15) % 360)}
                  className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-amber-400 text-amber-300 font-bold cursor-pointer"
                >
                  PHASE +15°
                </button>
                <button
                  type="button"
                  onClick={handleClearNull}
                  className="py-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-rose-400 text-slate-300 font-bold cursor-pointer flex items-center justify-center gap-1"
                >
                  <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>CLEAR</span>
                </button>
              </div>

              {/* Dynamic Soft-Menu Controls */}
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 flex-1">
                {activeSoftMenu === 'freq_probe' && (
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">
                          {isAr ? 'تردد المجس f₁:' : 'Freq f₁:'}
                        </span>
                        <span className="text-amber-300 font-bold">{frequencyKhz} kHz</span>
                      </div>
                      <input
                        type="range"
                        data-testid="et-slider-frequency"
                        aria-label={isAr ? 'تردد الفحص بالكيلو هرتز' : 'Probe Frequency kHz'}
                        min={1}
                        max={600}
                        step={1}
                        value={frequencyKhz}
                        onChange={(e) => setFrequencyKhz(Number(e.target.value))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 block mb-1">
                        {isAr ? 'سبيكة المعدن:' : 'Specimen Alloy:'}
                      </label>
                      <select
                        data-testid="et-select-alloy"
                        aria-label={isAr ? 'اختيار سبيكة المعدن' : 'Specimen Alloy'}
                        value={alloyId}
                        onChange={(e) => setAlloyId(e.target.value as EtAlloyId)}
                        className="w-full rounded bg-slate-900 border border-slate-700 text-[10px] p-1.5 text-white"
                      >
                        {ET_ALLOYS.map((al) => (
                          <option key={al.id} value={al.id}>
                            {isAr ? al.nameAr : al.nameEn} ({al.conductivityIacs}% IACS)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {activeSoftMenu === 'phase_null' && (
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">
                          {isAr ? 'تدوير زاوية الطور:' : 'Phase Rotation:'}
                        </span>
                        <span className="text-amber-300 font-bold">{phaseRotationDeg}°</span>
                      </div>
                      <input
                        type="range"
                        data-testid="et-slider-phase"
                        aria-label={isAr ? 'تدوير زاوية الطور' : 'Phase Rotation Degrees'}
                        min={0}
                        max={355}
                        step={5}
                        value={phaseRotationDeg}
                        onChange={(e) => setPhaseRotationDeg(Number(e.target.value))}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">
                          {isAr ? 'فجوة الرفع / الطلاء Lift-Off:' : 'Lift-Off / Coating:'}
                        </span>
                        <span className="text-cyan-300 font-bold">{liftOffMm.toFixed(1)} mm</span>
                      </div>
                      <input
                        type="range"
                        data-testid="et-slider-liftoff"
                        aria-label={isAr ? 'فجوة الرفع والطلاء' : 'Lift-Off Gap mm'}
                        min={0}
                        max={2.5}
                        step={0.1}
                        value={liftOffMm}
                        onChange={(e) => setLiftOffMm(Number(e.target.value))}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {activeSoftMenu === 'gain_alarm' && (
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">{isAr ? 'الكسب:' : 'Gain:'}</span>
                        <span className="text-cyan-300 font-bold">{gainDb} dB</span>
                      </div>
                      <input
                        type="range"
                        aria-label={isAr ? 'الكسب بالديسيبل' : 'Instrument Gain dB'}
                        min={10}
                        max={90}
                        step={1}
                        value={gainDb}
                        onChange={(e) => setGainDb(Number(e.target.value))}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">
                          {isAr ? 'عتبة الإنذار %FSH:' : 'Gate Alarm %FSH:'}
                        </span>
                        <span className="text-rose-300 font-bold">{alarmThresholdPct}%</span>
                      </div>
                      <input
                        type="range"
                        aria-label={isAr ? 'عتبة إنذار الشاشة' : 'Alarm Threshold %FSH'}
                        min={15}
                        max={90}
                        step={5}
                        value={alarmThresholdPct}
                        onChange={(e) => setAlarmThresholdPct(Number(e.target.value))}
                        className="w-full accent-rose-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {activeSoftMenu === 'mix_rft' && (
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">
                          {isAr ? 'التردد المساعد f₂ للمزج:' : 'Mix Freq f₂:'}
                        </span>
                        <span className="text-purple-300 font-bold">{mixFrequencyKhz} kHz</span>
                      </div>
                      <input
                        type="range"
                        aria-label={isAr ? 'تردد المزج المساعد f2' : 'Mix Secondary Frequency'}
                        min={1}
                        max={200}
                        step={1}
                        value={mixFrequencyKhz}
                        onChange={(e) => setMixFrequencyKhz(Number(e.target.value))}
                        className="w-full accent-purple-400 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] mb-1">
                        <span className="text-slate-400">
                          {isAr ? 'معامل الامتلاء Fill Factor:' : 'Fill Factor:'}
                        </span>
                        <span className="text-emerald-300 font-bold">{fillFactorPct}%</span>
                      </div>
                      <input
                        type="range"
                        aria-label={isAr ? 'معامل الامتلاء' : 'Probe Fill Factor %'}
                        min={55}
                        max={96}
                        step={1}
                        value={fillFactorPct}
                        onChange={(e) => setFillFactorPct(Number(e.target.value))}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {activeSoftMenu === 'code_log' && (
                  <div className="space-y-1.5 text-[10px]">
                    <div className="text-amber-300 font-bold">
                      ASME Sec. V Art. 8 · TEMA 40% Plug Limit
                    </div>
                    <div className="text-slate-300 leading-snug">
                      {isAr ? liveOutput.verdictDetailAr : liveOutput.verdictDetailEn}
                    </div>
                    <div className="text-cyan-300 pt-1">
                      SNR: {liveOutput.snrDb} dB · δ: {liveOutput.skinDepthMm.toFixed(2)} mm
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ==================== [2] LIVE INTERNAL / EXTERNAL WORKTABLE & INSIDE-METAL PHYSICS ==================== */}
        <div
          className={`${
            variant === 'full' ? 'xl:col-span-5' : 'lg:col-span-5'
          } flex flex-col justify-between space-y-3`}
        >
          {/* Live Physical Specimen Worktable (SVG Cutaway) */}
          <div className={`${subCardCls} p-3.5 space-y-3`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
                <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {domain === 'internal'
                    ? isAr
                      ? 'طاولة الفحص الداخلي: أنبوب مبادل حراري (0–1000 mm)'
                      : 'Internal Tubing Worktable (0–1000 mm)'
                    : isAr
                    ? 'طاولة الفحص الخارجي: سطح/لحام مطلي + مجس سطحي'
                    : 'External Surface / Painted Weld Worktable'}
                </span>
              </div>

              <button
                type="button"
                data-testid="et-sweep-play-btn"
                onClick={() => setIsAutoSweeping(!isAutoSweeping)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                  isAutoSweeping
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-900 text-slate-200 border-slate-700'
                }`}
              >
                {isAutoSweeping ? (
                  <>
                    <Pause className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'إيقاف السحب الآلي' : 'Pause Puller'}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'سحب آلي (1 m/s)' : 'Auto Sweep'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive Cutaway Cross-Section SVG (Internal Tube OR External Plate/Weld) */}
            <svg
              viewBox="0 0 460 198"
              data-testid={
                domain === 'internal' ? 'et-worktable-svg-internal' : 'et-worktable-svg-external'
              }
              className="w-full h-auto rounded-xl bg-[#050b18] border border-slate-800"
              role="img"
              aria-label={
                domain === 'internal'
                  ? isAr
                    ? 'مقطع طولي لأنبوب المبادل الحراري ومجس البوبين الداخلي'
                    : 'Longitudinal Tube Cutaway with Internal Bobbin/RFT Probe'
                  : isAr
                  ? 'مقطع عرضي للحام أو صفيحة معدنية تحت الفحص الخارجي بالتيارات الدوامية'
                  : 'Cross-section of External Coated Plate/Weld under Eddy Current Probe'
              }
            >
              {domain === 'internal' ? (
                /* INTERNAL TUBING CUTAWAY */
                <g>
                  <text x="14" y="18" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                    INTERNAL TUBE CUTAWAY · {liveOutput.alloy.nameEn} · WT={liveOutput.wallThicknessMm}mm
                  </text>

                  {/* Top Tube Wall (OD above, ID facing bore) */}
                  <rect x="20" y="42" width="420" height="28" fill="#1e293b" stroke="#475569" />
                  {/* Eddy Current Penetration Zone from ID outward (bottom edge of top wall upward) */}
                  <rect
                    x="20"
                    y={70 - 28 * liveOutput.wallPenetrationRatio}
                    width="420"
                    height={28 * liveOutput.wallPenetrationRatio}
                    fill="#06b6d4"
                    fillOpacity="0.22"
                  />

                  {/* Bottom Tube Wall */}
                  <rect x="20" y="130" width="420" height="28" fill="#1e293b" stroke="#475569" />
                  <rect
                    x="20"
                    y="130"
                    width="420"
                    height={28 * liveOutput.wallPenetrationRatio}
                    fill="#06b6d4"
                    fillOpacity="0.22"
                  />

                  {/* Support Baffle Plate Ring at 470mm */}
                  <rect
                    x={20 + (470 / 1000) * 420 - 11}
                    y="28"
                    width="22"
                    height="14"
                    fill={mixEnabled ? '#475569' : '#64748b'}
                    stroke="#94a3b8"
                  />
                  <rect
                    x={20 + (470 / 1000) * 420 - 11}
                    y="158"
                    width="22"
                    height="14"
                    fill={mixEnabled ? '#475569' : '#64748b'}
                    stroke="#94a3b8"
                  />
                  <text
                    x={20 + (470 / 1000) * 420 - 24}
                    y="25"
                    fill={mixEnabled ? '#c084fc' : '#94a3b8'}
                    fontSize="8"
                    fontFamily="monospace"
                  >
                    {mixEnabled ? 'BAFFLE (MIXED OUT)' : 'SUPPORT BAFFLE'}
                  </text>

                  {/* Tube Flaws */}
                  {ET_INTERNAL_LANDMARKS.map((lm) => {
                    const fx = 20 + (lm.positionMm / 1000) * 420;
                    const depthPx = Math.max(6, (lm.severityPct / 100) * 26);
                    return (
                      <g key={lm.id}>
                        {lm.side === 'ID' ? (
                          <path
                            d={`M ${fx - 7} 70 L ${fx + 7} 70 L ${fx} ${70 - depthPx} Z`}
                            fill="#fb7185"
                          />
                        ) : (
                          <path
                            d={`M ${fx - 8} 42 L ${fx + 8} 42 L ${fx} ${42 + depthPx} Z`}
                            fill={lm.severityPct >= 40 ? '#fb7185' : '#fbbf24'}
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Pusher-Puller Cable & Internal Bobbin / RFT Probe */}
                  {(() => {
                    const px = 20 + (probePositionMm / 1000) * 420;
                    const fillHalfH = 12 + (fillFactorPct / 100) * 14;
                    return (
                      <g>
                        {/* Tether cable */}
                        <line x1="0" y1="100" x2={px - 18} y2="100" stroke="#64748b" strokeWidth="3" />
                        {/* Probe Body */}
                        <rect
                          x={px - 18}
                          y={100 - fillHalfH}
                          width="36"
                          height={fillHalfH * 2}
                          rx="4"
                          fill="#0f172a"
                          stroke="#38bdf8"
                          strokeWidth="1.8"
                        />
                        {/* Dual Differential Coils */}
                        <rect
                          x={px - 10}
                          y={100 - fillHalfH + 3}
                          width="7"
                          height={fillHalfH * 2 - 6}
                          fill="#f59e0b"
                          rx="1"
                        />
                        <rect
                          x={px + 3}
                          y={100 - fillHalfH + 3}
                          width="7"
                          height={fillHalfH * 2 - 6}
                          fill={mode === 'rft_carbon_steel' ? '#22d3ee' : '#f59e0b'}
                          rx="1"
                        />
                        {/* Primary & Induced Eddy Field Rings */}
                        <ellipse
                          cx={px}
                          cy="100"
                          rx="26"
                          ry={fillHalfH + 10}
                          fill="none"
                          stroke="#22d3ee"
                          strokeDasharray="3 2"
                          strokeOpacity="0.7"
                        />
                      </g>
                    );
                  })()}

                  <text x="20" y="184" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                    δ = {liveOutput.skinDepthMm.toFixed(2)}mm · Fill Factor {fillFactorPct}% · Pos {probePositionMm}mm
                  </text>
                </g>
              ) : (
                /* EXTERNAL SURFACE / PAINTED WELD / PEC WORKTABLE */
                <g>
                  <text x="14" y="18" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                    EXTERNAL SURFACE / WELD SCAN · LIFT-OFF={liftOffMm.toFixed(1)}mm · δ={liveOutput.skinDepthMm.toFixed(2)}mm
                  </text>

                  {/* Non-conductive Paint / Insulation Coating Layer */}
                  <rect
                    x="20"
                    y={92 - Math.min(22, liftOffMm * 8)}
                    width="420"
                    height={Math.min(22, liftOffMm * 8)}
                    fill="#334155"
                    fillOpacity="0.6"
                  />

                  {/* Base Metal Plate */}
                  <rect x="20" y="92" width="420" height="66" fill="#1e293b" stroke="#475569" />

                  {/* Eddy Current Penetration Zone downward from top surface */}
                  <rect
                    x="20"
                    y="92"
                    width="420"
                    height={Math.min(64, Math.max(8, liveOutput.effectiveDepth3DeltaMm * 16))}
                    fill="#f59e0b"
                    fillOpacity="0.18"
                  />

                  {/* Weld Crown at 575mm */}
                  <path
                    d={`M ${20 + (575 / 1000) * 420 - 24} 92 Q ${20 + (575 / 1000) * 420} 76 ${20 + (575 / 1000) * 420 + 24} 92 Z`}
                    fill="#475569"
                    stroke="#64748b"
                  />

                  {/* External Surface Cracks & CUI Wall Loss */}
                  {ET_EXTERNAL_LANDMARKS.map((lm) => {
                    const fx = 20 + (lm.positionMm / 1000) * 420;
                    if (lm.isCrack) {
                      return (
                        <path
                          key={lm.id}
                          d={`M ${fx} 92 L ${fx - 3} ${92 + Math.min(48, lm.crackDepthMm * 18)}`}
                          stroke="#fb7185"
                          strokeWidth="3"
                        />
                      );
                    }
                    if (lm.side === 'SUBSURFACE') {
                      return (
                        <path
                          key={lm.id}
                          d={`M ${fx - 14} 158 L ${fx + 14} 158 L ${fx} 130 Z`}
                          fill="#fb7185"
                        />
                      );
                    }
                    return null;
                  })}

                  {/* External Pencil / Weld Probe Hovering at Lift-Off height */}
                  {(() => {
                    const px = 20 + (probePositionMm / 1000) * 420;
                    const liftPx = Math.min(22, liftOffMm * 8);
                    const probeBottomY = 92 - liftPx;
                    return (
                      <g>
                        <rect
                          x={px - 8}
                          y={probeBottomY - 38}
                          width="16"
                          height="34"
                          rx="3"
                          fill="#0f172a"
                          stroke="#fbbf24"
                          strokeWidth="1.6"
                        />
                        <rect
                          x={px - 6}
                          y={probeBottomY - 6}
                          width="12"
                          height="6"
                          fill="#f59e0b"
                        />
                        {/* Swirling Eddy Current Loops inside plate beneath probe */}
                        <ellipse
                          cx={px}
                          cy="108"
                          rx="22"
                          ry="9"
                          fill="none"
                          stroke="#22d3ee"
                          strokeWidth="1.5"
                          strokeDasharray="3 2"
                        />
                        <ellipse
                          cx={px}
                          cy="118"
                          rx="14"
                          ry="5"
                          fill="none"
                          stroke="#fbbf24"
                          strokeWidth="1.2"
                        />
                      </g>
                    );
                  })()}

                  <text x="20" y="182" fill="#fbbf24" fontSize="9" fontFamily="monospace">
                    3δ = {liveOutput.effectiveDepth3DeltaMm.toFixed(2)}mm · Lift-Off {liftOffMm.toFixed(1)}mm · Sensitivity {liveOutput.effectiveSensitivity}%
                  </text>
                </g>
              )}
            </svg>

            {/* Probe Travel Position Slider + Direct Landmark Jump Chips */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <label className="font-bold">
                  {isAr ? 'موضع مسح المجس (0–1000 mm):' : 'Probe Scan Position (0–1000 mm):'}
                </label>
                <span className="font-mono text-cyan-400 font-bold tabular-nums">
                  {probePositionMm} mm
                </span>
              </div>
              <input
                type="range"
                data-testid="et-slider-position"
                aria-label={isAr ? 'موضع مسح المجس بالمليمتر' : 'Probe Scan Position mm'}
                min={0}
                max={1000}
                step={5}
                value={probePositionMm}
                onChange={(e) => {
                  setIsAutoSweeping(false);
                  setProbePositionMm(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />

              <div className="flex flex-wrap gap-1.5">
                {landmarks.map((lm) => (
                  <button
                    key={lm.id}
                    type="button"
                    data-testid={`et-jump-${lm.id}`}
                    onClick={() => {
                      setIsAutoSweeping(false);
                      setProbePositionMm(lm.positionMm);
                    }}
                    className={`px-2 py-1 rounded text-[10px] font-bold border transition cursor-pointer ${
                      Math.abs(probePositionMm - lm.positionMm) <= 20
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                        : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    {lm.positionMm}mm · {lm.side}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Inside-Metal Physics Explanation + Code Verdict + XP Logging */}
          <div className={`${subCardCls} p-3.5 space-y-3`}>
            {/* Verdict Status Banner */}
            <div
              data-testid="et-code-verdict-banner"
              className={`rounded-xl border p-2.5 flex items-start gap-2 text-xs ${
                liveOutput.codeVerdict === 'PLUG_OR_REJECT'
                  ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                  : liveOutput.codeVerdict === 'MONITOR'
                  ? 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
              }`}
            >
              {liveOutput.codeVerdict === 'PLUG_OR_REJECT' ? (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              ) : liveOutput.codeVerdict === 'MONITOR' ? (
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <div className="font-black">
                  {isAr ? liveOutput.verdictTitleAr : liveOutput.verdictTitleEn}
                </div>
                <div className="text-[11px] opacity-90 mt-0.5">
                  {isAr ? liveOutput.verdictDetailAr : liveOutput.verdictDetailEn}
                </div>
              </div>
            </div>

            {/* Inside-Metal Physics Box */}
            <div
              data-testid="et-inside-metal-physics"
              className="rounded-xl bg-slate-950/70 border border-slate-800 p-2.5 text-[11px] text-slate-300 leading-relaxed space-y-1"
            >
              <div className="font-mono font-bold text-cyan-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isAr ? 'الفيزياء الحية داخل المعدن:' : 'Inside-Metal Electromagnetic Physics:'}
                </span>
              </div>
              <p>{isAr ? liveOutput.insideMetalPhysicsAr : liveOutput.insideMetalPhysicsEn}</p>
            </div>

            {/* Trainee Disposition Decision + Log XP */}
            <div className="space-y-2 pt-1 border-t border-slate-800/70">
              <div className="text-[11px] font-bold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
                <span>
                  {isAr ? 'قرار المفتش الهندسي (TEMA / ASME Art. 8):' : 'Inspector Disposition (TEMA / ASME Art. 8):'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'ACCEPT', ar: 'قبول', en: 'Accept' },
                    { id: 'MONITOR', ar: 'مراقبة 20-39%', en: 'Monitor' },
                    { id: 'PLUG_OR_REJECT', ar: 'سد/رفض ≥40%', en: 'Plug/Reject' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`et-verdict-choice-${opt.id}`}
                    onClick={() => setTraineeDisposition(opt.id)}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold cursor-pointer transition ${
                      traineeDisposition === opt.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-300'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>

              <button
                type="button"
                data-testid="et-submit-xp-btn"
                onClick={handleLogInspection}
                className="w-full py-2 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr ? 'تسجيل الفحص وتوثيق XP' : 'Submit ET Inspection & Earn XP'}
                </span>
              </button>

              {loggedXpBanner && (
                <div
                  data-testid="et-xp-logged-banner"
                  className={`rounded-lg border p-2 text-xs font-bold flex items-center justify-between gap-2 ${
                    loggedXpBanner.matched
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                      : 'bg-amber-500/15 border-amber-500/40 text-amber-200'
                  }`}
                >
                  <span>{loggedXpBanner.verdictLabel}</span>
                  <span className="font-mono font-black text-amber-300 tabular-nums">
                    +{loggedXpBanner.xpEarned} XP
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ====================================================================
          INTEGRATED MECHANISM EXPLAINER & 6 GUIDED TRAINING MISSIONS
         ==================================================================== */}
      <EtMechanismAndTrainingPanel
        language={language}
        instrumentId={instrumentId}
        inputs={{
          domain,
          mode,
          alloyId,
          frequencyKhz,
          mixFrequencyKhz,
          gainDb,
          phaseRotationDeg,
          liftOffMm,
          fillFactorPct,
          probePositionMm,
          nullOffsetX,
          nullOffsetY,
          mixEnabled,
          highPassHz,
          lowPassHz,
          alarmThresholdPct,
        }}
        output={liveOutput}
        onApplyPreset={applyPreset}
        onSelectInstrument={handleSelectInstrument}
      />
        </>
      )}
    </section>
  );
};
