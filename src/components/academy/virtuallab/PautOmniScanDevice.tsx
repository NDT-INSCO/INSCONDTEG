import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../../../types';
import {
  ALL_WELD_DEFECTS_CATALOG,
  ExtendedWeldFlawId,
  INSPECTION_CODES_META,
  InspectionCodeId,
  UltrasonicReflectionRegime,
  UltrasonicWaveMode,
  computeRayReflectionBreakdown,
  computeUltrasonicBeamCone,
  drawComprehensiveDefectMorphology,
  drawUltrasonicBeamCone2D,
  getDefectCodeTolerance,
} from '../../../data/utWeldDefectsCatalog';
import {
  DefectToleranceModal,
  DefectToleranceTooltip,
  DefectToleranceTriggerBar,
} from './DefectToleranceAlertSystem';
import { gradeAndRecordWorkshopAttempt } from '../../../utils/workshopTrainingResultsStore';
import {
  computePautSectorFlawProjections,
  computeWeldBevelHalfWidthAtDepthMm,
  PautWeldBevelConfig,
  renderModernPautSectorialScan,
  WeldGrooveType,
} from '../../../utils/pautWeldOverlayRenderer';
import {
  Activity,
  Award,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  Droplets,
  Eye,
  Info,
  Layers,
  MonitorPlay,
  Pause,
  Play,
  Ruler,
  Sliders,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { PautSceneDimensionMode, PautThreeScene } from './PautThreeScene';
import {
  OMNISCAN_X4_TECHNOLOGIES,
  OmniScanX4TechId,
  OmniScanX4TfmWaveSet,
  OmniScanYouTubeModule,
  PAUT_METAL_SCENARIOS,
  PautAdvisorFixId,
  PautColorPaletteId,
  PautDevicePageId,
  PautFocusType,
  PautMetalScenarioId,
  PautMetalScenarioSpec,
  PautParamSlotIndex,
  PautRectificationMode,
  PautWedgeContourType,
  PautWedgeId,
  PautWedgeSpec,
  evaluatePautCalibrationAdvisor,
} from '../../../data/pautDeviceEngine';
import { PautDevicePagesConsole } from './PautDevicePagesConsole';
import { PautCalibrationAdvisorPanel } from './PautCalibrationAdvisorPanel';
import { OmniScanX4SoftwareView } from './OmniScanX4SoftwareView';
import {
  OmniScanX4CalibrationLab,
  OmniScanX4CalibrationTransferPayload,
} from './OmniScanX4CalibrationLab';
import { OmniScanX4PracticalExamPanel } from './OmniScanX4PracticalExamPanel';
import { PautWedgeAndReviewPanel } from './PautWedgeAndReviewPanel';

interface PautOmniScanDeviceProps {
  language: Language;
}

export type PautFlawTarget = ExtendedWeldFlawId | 'sound_weld';
type OmniLayoutMode = 'asc_tri' | 'abcs_quad' | 'sscan_large';
type PautWorkflowStage = 'setup_cal' | 'field_deploy' | 'evaluate_flaw' | 'dossier_7d';
type PautProbeKitId = '5L64_A12' | '10L32_A15' | '225L16_A10';
type PautProjectId = 'pressure_vessel' | 'offshore_pipe' | 'structural_girder';

const PAUT_PROBE_KITS: Array<{
  id: PautProbeKitId;
  label: string;
  freqMhz: number;
  aperture: 16 | 32 | 64;
  wedgeDelayUs: number;
  descAr: string;
  descEn: string;
}> = [
  {
    id: '5L64_A12',
    label: '5L64-A12 + SA12-N55S',
    freqMhz: 5.0,
    aperture: 32,
    wedgeDelayUs: 2.4,
    descAr: 'مجس مصفوفات قياسي 5MHz / 64 عنصر للحامات الألواح والأنابيب 12–40mm',
    descEn: 'Standard 5MHz 64-element phased array for 12–40mm plate & pipe welds',
  },
  {
    id: '10L32_A15',
    label: '10L32-A15 + SA15-N60S',
    freqMhz: 10.0,
    aperture: 16,
    wedgeDelayUs: 1.9,
    descAr: 'دقة عالية 10MHz للوصلات الرقيقة وكشف الشروخ الدقيقة',
    descEn: 'High-resolution 10MHz kit for thin-wall joints & fine tip diffraction',
  },
  {
    id: '225L16_A10',
    label: '2.25L16-A10 + SA10-N45S',
    freqMhz: 2.25,
    aperture: 64,
    wedgeDelayUs: 3.1,
    descAr: 'تردد اختراق عميق 2.25MHz للسماكات الثقيلة والستانلس ستيل',
    descEn: 'Deep-penetration 2.25MHz kit for heavy wall & austenitic steel welds',
  },
];

const PAUT_FIELD_PROJECTS: Array<{
  id: PautProjectId;
  jointCode: string;
  titleAr: string;
  titleEn: string;
  geometry: 'flat' | 'curved';
  groove: WeldGrooveType;
  code: InspectionCodeId;
  pipeOdMm: number;
  flawId: PautFlawTarget;
}> = [
  {
    id: 'pressure_vessel',
    jointCode: 'PV-SEAM-W104',
    titleAr: 'مصفاة تكرير — لحام خزان ضغط ASME VIII',
    titleEn: 'Refinery Pressure Vessel Seam (ASME VIII)',
    geometry: 'flat',
    groove: 'single_v',
    code: 'asme_viii',
    pipeOdMm: 219,
    flawId: 'root_crack',
  },
  {
    id: 'offshore_pipe',
    jointCode: 'SUB-LINE-12-G08',
    titleAr: 'خط أنابيب بحري Ø219mm — API 1104',
    titleEn: 'Offshore Pipe Girth Weld Ø219mm (API 1104)',
    geometry: 'curved',
    groove: 'j_groove',
    code: 'api_1104',
    pipeOdMm: 219,
    flawId: 'lack_of_fusion',
  },
  {
    id: 'structural_girder',
    jointCode: 'BRG-BOX-B22',
    titleAr: 'جسر فولاذي — عارضة رئيسية AWS D1.1',
    titleEn: 'Steel Bridge Main Box Girder (AWS D1.1)',
    geometry: 'flat',
    groove: 'double_v',
    code: 'aws_d1_1',
    pipeOdMm: 324,
    flawId: 'slag_inclusion',
  },
];

export const PautOmniScanDevice: React.FC<PautOmniScanDeviceProps> = ({ language }) => {
  const isAr = language === 'ar';

  // --- Authentic Olympus OmniScan X3 Hardware & Focal Law State ---
  const [gainDb, setGainDb] = useState<number>(44.0);
  const [selectedAngleDeg, setSelectedAngleDeg] = useState<number>(55);
  const [probeIndexOffsetMm, setProbeIndexOffsetMm] = useState<number>(36);
  const [encoderYmm, setEncoderYmm] = useState<number>(50);
  const [specimenGeometry, setSpecimenGeometry] = useState<'flat' | 'curved'>('flat');
  const [pipeOdMm, setPipeOdMm] = useState<number>(219);
  const [apertureElements, setApertureElements] = useState<16 | 32 | 64>(32);
  const [startElement, setStartElement] = useState<number>(1);
  const [focalDepthMm, setFocalDepthMm] = useState<number>(18);
  const [wedgeDelayUs, setWedgeDelayUs] = useState<number>(2.4);
  const [scanLawMode, setScanLawMode] = useState<'sectorial' | 'linear'>('sectorial');
  const [layoutMode, setLayoutMode] = useState<OmniLayoutMode>('abcs_quad');
  const [isTcgCalibrated, setIsTcgCalibrated] = useState<boolean>(true);
  const [isFrozen, setIsFrozen] = useState<boolean>(false);

  const [activeFlawTarget, setActiveFlawTarget] = useState<PautFlawTarget>('root_crack');
  const [isWeldOverlayVisible, setIsWeldOverlayVisible] = useState<boolean>(true);
  const [showSkipMirror, setShowSkipMirror] = useState<boolean>(true);
  const [weldGrooveType, setWeldGrooveType] = useState<WeldGrooveType>('single_v');
  const [bevelAngleDeg, setBevelAngleDeg] = useState<number>(30);
  const [showSizingCaliper, setShowSizingCaliper] = useState<boolean>(true);
  const [showPhasedCone, setShowPhasedCone] = useState<boolean>(true);
  const [waveMode, setWaveMode] = useState<UltrasonicWaveMode>('shear');
  const [reflectionRegime, setReflectionRegime] = useState<UltrasonicReflectionRegime>('auto');
  const [isDraggingWorkProbe, setIsDraggingWorkProbe] = useState<boolean>(false);

  const [caliperY1Mm, setCaliperY1Mm] = useState<number>(16);
  const [caliperY2Mm, setCaliperY2Mm] = useState<number>(19.5);
  const [selectedCode, setSelectedCode] = useState<InspectionCodeId>('asme_viii');
  const [isToleranceModalOpen, setIsToleranceModalOpen] = useState<boolean>(false);
  const [autoAlertOnDefectSelect, setAutoAlertOnDefectSelect] = useState<boolean>(true);
  const [traineeVerdictChoice, setTraineeVerdictChoice] = useState<'ACCEPT' | 'REJECT'>('REJECT');
  const [logFeedbackMsg, setLogFeedbackMsg] = useState<string | null>(null);

  // --- Full 4-Stage Project Workshop + 3D / 4D / AR / 7D Immersion State ---
  const [workflowStage, setWorkflowStage] = useState<PautWorkflowStage>('setup_cal');
  const [probeKitId, setProbeKitId] = useState<PautProbeKitId>('5L64_A12');
  const [projectId, setProjectId] = useState<PautProjectId>('pressure_vessel');
  const [calWedgeDone, setCalWedgeDone] = useState<boolean>(false);
  const [calVelDone, setCalVelDone] = useState<boolean>(false);
  const [calTcgPointsDone, setCalTcgPointsDone] = useState<boolean>(true);
  const [calEncoderDone, setCalEncoderDone] = useState<boolean>(false);
  const [couplantApplied, setCouplantApplied] = useState<boolean>(true);
  const [isAutoRaster, setIsAutoRaster] = useState<boolean>(false);
  const [measuredLengthMm, setMeasuredLengthMm] = useState<number>(14);
  const [dimensionMode, setDimensionMode] = useState<PautSceneDimensionMode>('4d');
  const [xrayWeldMode, setXrayWeldMode] = useState<boolean>(true);
  const [arHudVisible, setArHudVisible] = useState<boolean>(true);
  const [time4dProgress01, setTime4dProgress01] = useState<number>(0.68);
  const [is4dPlaying, setIs4dPlaying] = useState<boolean>(true);

  // --- Authentic Olympus OmniScan X3 Full 7-Page Hardware & Metal Scenario State ---
  const [activeDevicePage, setActiveDevicePage] = useState<PautDevicePageId>('ut_settings');
  const [activeParamSlot, setActiveParamSlot] = useState<PautParamSlotIndex>(0);
  const [activeMetalScenarioId, setActiveMetalScenarioId] = useState<PautMetalScenarioId>('corner_trap_root');
  const [pulserVoltageV, setPulserVoltageV] = useState<40 | 80 | 115>(80);
  const [prfHz, setPrfHz] = useState<number>(600);
  const [rectificationMode, setRectificationMode] = useState<PautRectificationMode>('full_wave');
  const [rejectPct, setRejectPct] = useState<number>(2);
  const [plateThicknessMm, setPlateThicknessMm] = useState<number>(20);
  const [materialVelocityMs, setMaterialVelocityMs] = useState<number>(3240);
  const [attenuationDbPerMm, setAttenuationDbPerMm] = useState<number>(0.04);
  const [angleStartDeg, setAngleStartDeg] = useState<number>(40);
  const [angleEndDeg, setAngleEndDeg] = useState<number>(70);
  const [focusType, setFocusType] = useState<PautFocusType>('true_depth');
  const [gateAStartMm, setGateAStartMm] = useState<number>(12);
  const [gateAWidthMm, setGateAWidthMm] = useState<number>(36);
  const [gateAThresholdPct, setGateAThresholdPct] = useState<number>(40);
  const [gateBStartMm, setGateBStartMm] = useState<number>(38);
  const [gateBThresholdPct, setGateBThresholdPct] = useState<number>(50);
  const [colorPalette, setColorPalette] = useState<PautColorPaletteId>('omniscan_classic');
  const [peakMemoryHold, setPeakMemoryHold] = useState<boolean>(false);
  const [refGainDeltaDb, setRefGainDeltaDb] = useState<number>(0);
  const [fineStepMode, setFineStepMode] = useState<boolean>(true);

  // --- Evident OmniScan X4 Software, ScanPlan, & Flat/Curved Calibration Suite ---
  const [x4WorkspaceMode, setX4WorkspaceMode] = useState<
    'instrument' | 'x4_software' | 'cal_flat_curved' | 'practical_ar_exam' | 'youtube_wedges_guide'
  >('instrument');
  const [activeWedgeId, setActiveWedgeId] = useState<PautWedgeId>('SA12-N55S');
  const [x4TechId, setX4TechId] = useState<OmniScanX4TechId>('paut_sscan');
  const [x4WaveSet, setX4WaveSet] = useState<OmniScanX4TfmWaveSet>('TT-T');
  const [sparseFiringEnabled, setSparseFiringEnabled] = useState<boolean>(true);
  const [x4FlatCalTransferred, setX4FlatCalTransferred] = useState<boolean>(false);
  const [x4CurvedCalTransferred, setX4CurvedCalTransferred] = useState<boolean>(false);
  const [wedgeContour, setWedgeContour] = useState<PautWedgeContourType>('flat_standard');
  const [curvedCompensationOn, setCurvedCompensationOn] = useState<boolean>(false);
  const [calAcgDone, setCalAcgDone] = useState<boolean>(true);

  const activeProbeKit = PAUT_PROBE_KITS.find((k) => k.id === probeKitId) ?? PAUT_PROBE_KITS[0];
  const activeProject = PAUT_FIELD_PROJECTS.find((p) => p.id === projectId) ?? PAUT_FIELD_PROJECTS[0];
  const activeMetalScenario =
    PAUT_METAL_SCENARIOS.find((s) => s.id === activeMetalScenarioId) ?? PAUT_METAL_SCENARIOS[0];
  const calibrationStepsCompleted =
    Number(calWedgeDone) + Number(calVelDone) + Number(calTcgPointsDone && isTcgCalibrated) + Number(calEncoderDone);

  const sScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const aScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const workSimCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Map any of the 16 catalog defects + sound_weld cleanly
  const catalogMatch = ALL_WELD_DEFECTS_CATALOG.find((d) => d.id === activeFlawTarget);
  const currentFlaw =
    activeFlawTarget === 'sound_weld' || !catalogMatch
      ? {
          id: 'sound_weld' as const,
          name: { ar: 'لحام سليم خالٍ من العيوب (Sound Weld)', en: '100% Sound Weld Joint' },
          depthMm: 0,
          lengthMm: 0,
          heightMm: 0,
          offsetXMm: 0,
          standoffAtPeakMm: 35,
          optimalAngleDeg: 55,
          severity: 'Full Pass',
          asmeVerdict: 'ACCEPT' as const,
          reason: {
            ar: 'مقبول: اندماج كامل للجذر والجوانب بدون أي مؤشرات فوق عتبة التسجيل.',
            en: 'Passed: Complete root and sidewall fusion with zero recordable indications.',
          },
        }
      : {
          id: catalogMatch.id,
          name:
            catalogMatch.id === 'lack_of_fusion'
              ? { ar: 'نقص انصهار بالجدار الجانبي (Sidewall LOF)', en: 'Lack of Sidewall Fusion' }
              : catalogMatch.id === 'slag_inclusion'
              ? { ar: 'شائبة خبث وسطية قصيرة (Slag < 6mm)', en: 'Isolated Slag Inclusion (< 6mm)' }
              : catalogMatch.name,
          depthMm: Number((catalogMatch.nominalDepthRatio * plateThicknessMm).toFixed(1)),
          lengthMm: catalogMatch.id === 'slag_inclusion' ? 5.0 : catalogMatch.lengthMm,
          heightMm: catalogMatch.heightMm,
          offsetXMm: catalogMatch.distanceFromWeldCenterMm,
          standoffAtPeakMm: Math.max(
            18,
            Math.min(
              52,
              Math.round(
                catalogMatch.distanceFromWeldCenterMm +
                  catalogMatch.nominalDepthRatio *
                    plateThicknessMm *
                    Math.tan((Math.max(45, catalogMatch.optimalAngleDeg) * Math.PI) / 180)
              )
            )
          ),
          optimalAngleDeg: Math.max(45, catalogMatch.optimalAngleDeg),
          severity:
            catalogMatch.id === 'slag_inclusion' || catalogMatch.defaultAsmeVerdict === 'ACCEPT'
              ? 'Minor Acceptable'
              : 'Critical Reject',
          asmeVerdict: (catalogMatch.id === 'slag_inclusion' ? 'ACCEPT' : catalogMatch.defaultAsmeVerdict) as
            | 'ACCEPT'
            | 'REJECT',
          reason:
            catalogMatch.id === 'slag_inclusion'
              ? {
                  ar: 'مقبول: عيب حجمي معزول طوله 5 مم (أقل من الحد الأقصى 6 مم لسمك 20 مم طبقاً لـ ASME UW-51).',
                  en: 'Acceptable: Isolated volumetric inclusion (L = 5mm <= 6mm limit) conforming to ASME Section VIII UW-51.',
                }
              : {
                  ar: `${catalogMatch.echoSignature.ar} — ${catalogMatch.rejectionReason.ar}`,
                  en: `${catalogMatch.echoSignature.en} — ${catalogMatch.rejectionReason.en}`,
                },
        };

  const measuredFlawHeightMm = Math.abs(caliperY2Mm - caliperY1Mm);

  const coneMetrics = computeUltrasonicBeamCone({
    frequencyMhz: activeProbeKit.freqMhz,
    velocityMs: waveMode === 'longitudinal' ? Math.max(5200, materialVelocityMs) : materialVelocityMs,
    isPaut: true,
    pautApertureElements: apertureElements,
    pautPitchMm: 0.6,
    pautFocalDepthMm: focalDepthMm,
    wedgeTravelMm: 12,
    wedgeVelocityMs: 2330,
  });

  useEffect(() => {
    if (!isAutoRaster) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setEncoderYmm((prev) => (prev >= 90 ? 10 : prev + 2));
    }, 110);
    timer.unref?.();
    return () => clearInterval(timer);
  }, [isAutoRaster]);

  const activeDefectTolerance =
    activeFlawTarget === 'sound_weld'
      ? null
      : getDefectCodeTolerance(activeFlawTarget, selectedCode, plateThicknessMm, {
          lengthMm: currentFlaw.lengthMm,
          heightMm: measuredFlawHeightMm,
        });

  const bevelConfig: PautWeldBevelConfig = {
    grooveType: weldGrooveType,
    bevelAngleDeg,
    rootGapMm: 2.0,
    rootFaceMm: 1.8,
    hazWidthMm: 2.4,
    capReinforcementMm: 1.5,
  };

  const yLongitudinalFactor =
    activeFlawTarget === 'sound_weld'
      ? 0
      : Math.exp(-Math.pow((encoderYmm - 50) / Math.max(4, currentFlaw.lengthMm), 2));

  const sectorProjectionSummary = computePautSectorFlawProjections({
    canvasWidth: 600,
    canvasHeight: 280,
    plateThicknessMm,
    probeIndexOffsetMm,
    minAngleDeg: 40,
    maxAngleDeg: 70,
    selectedAngleDeg,
    showSkipMirror,
    bevelConfig,
    flaw:
      activeFlawTarget === 'sound_weld'
        ? null
        : {
            id: currentFlaw.id,
            depthMm: currentFlaw.depthMm,
            heightMm: currentFlaw.heightMm,
            offsetFromCenterTowardsProbeMm: currentFlaw.offsetXMm,
            isPlanar: currentFlaw.asmeVerdict === 'REJECT' && currentFlaw.heightMm >= 1.5,
            baseIntensity: yLongitudinalFactor,
          },
  });

  const pautScatterMode: 'specular_planar' | 'corner_trap' | 'volumetric_scatter' | 'tip_diffraction' | 'lamination' =
    activeFlawTarget === 'base_lamination'
      ? 'lamination'
      : catalogMatch?.echoWaveformType === 'sharp_spike_tip'
      ? 'tip_diffraction'
      : activeFlawTarget === 'root_crack' ||
        activeFlawTarget === 'root_lof' ||
        activeFlawTarget === 'incomplete_penetration'
      ? 'corner_trap'
      : catalogMatch?.category === 'Volumetric'
      ? 'volumetric_scatter'
      : 'specular_planar';

  const pautProj = sectorProjectionSummary.primaryActiveProjection;
  const isPautFlawHit =
    activeFlawTarget !== 'sound_weld' &&
    yLongitudinalFactor > 0.08 &&
    Boolean(pautProj?.isInsideSector);
  const pautConeW = Math.max(3, coneMetrics.width6dBAtDepthMm(Math.max(4, currentFlaw.depthMm / Math.max(0.2, Math.cos((selectedAngleDeg * Math.PI) / 180)))));
  const pautOcclusion = isPautFlawHit
    ? Math.min(1, Math.max(0.26, (currentFlaw.heightMm * 1.45) / pautConeW))
    : 0;
  const pautReflectionBreakdown = computeRayReflectionBreakdown({
    isHit: isPautFlawHit,
    beamOcclusionRatio: pautOcclusion,
    scatterMode: pautScatterMode,
    angleDiffDeg: Math.abs(selectedAngleDeg - currentFlaw.optimalAngleDeg),
    isStraightZeroBeam: false,
    regimeOverride: reflectionRegime,
  });

  // ---------------------------------------------------------------------------
  // 1. Render OmniScan X3 Sectorial S-Scan with True Multi-Leg Weld Overlay
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (isFrozen) return;
    const canvas = sScanCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pulserBoostDb = pulserVoltageV === 115 ? 3 : pulserVoltageV === 40 ? -3 : 0;
    const scenarioAttenDrop = Math.max(0, (attenuationDbPerMm - 0.04) * 35);
    renderModernPautSectorialScan(ctx, {
      width: canvas.width,
      height: canvas.height,
      plateThicknessMm,
      probeIndexOffsetMm,
      minAngleDeg: angleStartDeg,
      maxAngleDeg: angleEndDeg,
      selectedAngleDeg,
      apertureElements,
      focalDepthMm,
      gainDb: couplantApplied
        ? Math.min(80, Math.max(15, gainDb + refGainDeltaDb + pulserBoostDb - scenarioAttenDrop))
        : Math.max(10, gainDb - 28),
      isTcgCalibrated,
      scanLawMode,
      specimenGeometry,
      pipeOdMm,
      isWeldOverlayVisible,
      showSkipMirror,
      bevelConfig: {
        grooveType: weldGrooveType,
        bevelAngleDeg,
        rootGapMm: 2.0,
        rootFaceMm: 1.8,
        hazWidthMm: 2.4,
        capReinforcementMm: 1.5,
      },
      flaw:
        activeFlawTarget === 'sound_weld'
          ? null
          : {
              id: currentFlaw.id,
              depthMm: currentFlaw.depthMm,
              heightMm: currentFlaw.heightMm,
              offsetFromCenterTowardsProbeMm: currentFlaw.offsetXMm,
              isPlanar: currentFlaw.asmeVerdict === 'REJECT' && currentFlaw.heightMm >= 1.5,
              baseIntensity: yLongitudinalFactor,
            },
      showFocalBeamCone: showPhasedCone,
      showSizingCaliper,
      caliperY1Mm,
      caliperY2Mm,
      isAr,
    });
  }, [
    gainDb,
    refGainDeltaDb,
    pulserVoltageV,
    attenuationDbPerMm,
    angleStartDeg,
    angleEndDeg,
    plateThicknessMm,
    couplantApplied,
    selectedAngleDeg,
    probeIndexOffsetMm,
    encoderYmm,
    specimenGeometry,
    pipeOdMm,
    apertureElements,
    focalDepthMm,
    scanLawMode,
    isTcgCalibrated,
    activeFlawTarget,
    isWeldOverlayVisible,
    showSkipMirror,
    weldGrooveType,
    bevelAngleDeg,
    showPhasedCone,
    showSizingCaliper,
    caliperY1Mm,
    caliperY2Mm,
    measuredFlawHeightMm,
    isFrozen,
    isAr,
    yLongitudinalFactor,
    currentFlaw.id,
    currentFlaw.depthMm,
    currentFlaw.lengthMm,
    currentFlaw.heightMm,
    currentFlaw.offsetXMm,
    currentFlaw.asmeVerdict,
  ]);

  const livePeakAmplitudePct = (() => {
    const activeProj = sectorProjectionSummary.primaryActiveProjection;
    const angleDiff = activeProj
      ? Math.abs(selectedAngleDeg - activeProj.beamAngleDeg)
      : Math.abs(selectedAngleDeg - currentFlaw.optimalAngleDeg);
    const standoffDiff = Math.abs(probeIndexOffsetMm - currentFlaw.standoffAtPeakMm);
    const pulserBoostDb = pulserVoltageV === 115 ? 3 : pulserVoltageV === 40 ? -3 : 0;
    const effectiveGainDb = couplantApplied
      ? gainDb + refGainDeltaDb + pulserBoostDb - Math.max(0, (attenuationDbPerMm - 0.04) * 35)
      : Math.max(10, gainDb - 28);
    if (activeFlawTarget === 'sound_weld' || yLongitudinalFactor <= 0.08 || !couplantApplied) return 0;
    if (activeProj && activeProj.isInsideSector && angleDiff < 12) {
      const legFactor = activeProj.leg === 1 ? 1.0 : isTcgCalibrated ? 0.92 : 0.75;
      return Math.min(
        98,
        Math.max(0, (90 - angleDiff * 5.2) * Math.pow(10, (effectiveGainDb - 40) / 20) * yLongitudinalFactor * legFactor)
      );
    }
    if (angleDiff < 14 && standoffDiff < 16) {
      return Math.min(
        98,
        Math.max(0, (88 - angleDiff * 4.5 - standoffDiff * 2.8) * Math.pow(10, (effectiveGainDb - 40) / 20) * yLongitudinalFactor)
      );
    }
    return 0;
  })();

  const gateACrossing = livePeakAmplitudePct >= gateAThresholdPct;
  const advisorResult = evaluatePautCalibrationAdvisor({
    probeKitId,
    freqMhz: activeProbeKit.freqMhz,
    apertureElements,
    focalDepthMm,
    nearFieldLengthMm: coneMetrics.nearFieldLengthMm,
    selectedAngleDeg,
    optimalAngleDeg: currentFlaw.optimalAngleDeg,
    waveMode,
    materialVelocityMs,
    plateThicknessMm,
    gainDb,
    gateAThresholdPct,
    calWedgeDone,
    calVelDone,
    calTcgDone: calTcgPointsDone && isTcgCalibrated,
    calEncoderDone,
    couplantApplied,
    showSkipMirror,
    isWeldOverlayVisible,
    activeScenario: activeMetalScenario,
    activeFlawId: activeFlawTarget,
  });

  // ---------------------------------------------------------------------------
  // 2. Render Synchronized A-Scan, Encoded C-Scan, and Side B-Scan
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (isFrozen) return;

    const activeProj = sectorProjectionSummary.primaryActiveProjection;
    const peakAmp = livePeakAmplitudePct;

    // A-Scan with Real Gate A / Gate B Threshold Bars, RF/FW Rectification & Grain Noise
    const aCanvas = aScanCanvasRef.current;
    if (aCanvas) {
      const ctx = aCanvas.getContext('2d');
      if (ctx) {
        const w = aCanvas.width;
        const h = aCanvas.height;
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#1e293b';
        for (let i = 1; i < 5; i++) {
          ctx.beginPath();
          ctx.moveTo(0, (h / 5) * i);
          ctx.lineTo(w, (h / 5) * i);
          ctx.stroke();
        }

        const isRf = rectificationMode === 'rf';
        const baseMidY = isRf ? h * 0.5 : h - 4;
        const ampSpan = isRf ? h * 0.42 : h - 16;
        const echoNormPos = activeProj ? Math.min(0.88, Math.max(0.18, activeProj.soundPathMm / 65)) : 0.56;
        const grainBase =
          activeMetalScenario.simulatedGrainNoisePct * (waveMode === 'shear' && activeProbeKit.freqMhz >= 5 ? 1.15 : 0.45);

        ctx.strokeStyle = peakMemoryHold ? '#a855f7' : '#22c55e';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        for (let x = 0; x < w; x++) {
          let ampPct = 0;
          if (x < w * 0.08) ampPct = 72 * Math.exp(-Math.pow(x / (w * 0.024), 2));
          if (peakAmp > 0) {
            const dist = Math.abs(x - w * echoNormPos);
            if (dist < w * 0.08) {
              ampPct = Math.max(
                ampPct,
                peakAmp * Math.exp(-Math.pow(dist / (w * 0.025), 2)) * Math.abs(Math.sin(dist * 0.55))
              );
            }
          }
          // Simulated in-metal grain scatter floor reduced by Reject %
          const grassPct = Math.max(0, grainBase * (0.4 + 0.6 * Math.abs(Math.sin(x * 0.72))) - rejectPct);
          ampPct = Math.max(ampPct, grassPct);

          let y = baseMidY;
          if (isRf) {
            y = baseMidY - (ampPct / 100) * ampSpan * Math.sin(x * 0.65);
          } else if (rectificationMode === 'half_neg') {
            y = baseMidY - ((ampPct * 0.85) / 100) * ampSpan * (Math.sin(x * 0.45) < 0 ? 1 : 0.35);
          } else {
            y = baseMidY - (ampPct / 100) * ampSpan;
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Gate A & Gate B Visual Bars
        const gateAY = h - 4 - (gateAThresholdPct / 100) * (h - 14);
        const gxStart = Math.max(8, (gateAStartMm / 70) * w);
        const gxEnd = Math.min(w - 8, ((gateAStartMm + gateAWidthMm) / 70) * w);
        ctx.strokeStyle = gateACrossing ? '#fb7185' : '#f43f5e';
        ctx.lineWidth = gateACrossing ? 2.4 : 1.6;
        ctx.beginPath();
        ctx.moveTo(gxStart, gateAY);
        ctx.lineTo(gxEnd, gateAY);
        ctx.stroke();

        const gateBY = h - 4 - (gateBThresholdPct / 100) * (h - 14);
        const gbxStart = Math.max(8, (gateBStartMm / 70) * w);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(gbxStart, gateBY);
        ctx.lineTo(Math.min(w - 8, gbxStart + w * 0.25), gateBY);
        ctx.stroke();

        ctx.fillStyle = gateACrossing ? '#fb7185' : '#22c55e';
        ctx.font = 'bold 9.5px monospace';
        const legTag = activeProj && activeProj.isInsideSector ? ` · L${activeProj.leg}` : '';
        ctx.fillText(
          `A-SCAN (${rectificationMode.toUpperCase()}) @ ${selectedAngleDeg}°${legTag} · ${peakAmp.toFixed(0)}% FSH`,
          8,
          13
        );
      }
    }

    // Top C-Scan
    const cCanvas = cScanCanvasRef.current;
    if (cCanvas) {
      const ctx = cCanvas.getContext('2d');
      if (ctx) {
        const w = cCanvas.width;
        const h = cCanvas.height;
        ctx.fillStyle = '#040a18';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(14, 116, 144, 0.22)';
        ctx.fillRect(0, 5, w, h - 10);

        if (activeFlawTarget !== 'sound_weld') {
          const sx = ((50 - currentFlaw.lengthMm / 2) / 100) * w;
          const sw = Math.max(8, (currentFlaw.lengthMm / 100) * w);
          ctx.fillStyle = currentFlaw.asmeVerdict === 'ACCEPT' ? 'rgba(245, 158, 11, 0.85)' : 'rgba(239, 68, 68, 0.94)';
          ctx.fillRect(sx, h / 2 - 5, sw, 10);
        }

        const curX = (encoderYmm / 100) * w;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(curX, 0);
        ctx.lineTo(curX, h);
        ctx.stroke();
      }
    }

    // Side B-Scan (Depth vs Encoder Y)
    const bCanvas = bScanCanvasRef.current;
    if (bCanvas) {
      const ctx = bCanvas.getContext('2d');
      if (ctx) {
        const w = bCanvas.width;
        const h = bCanvas.height;
        ctx.fillStyle = '#030816';
        ctx.fillRect(0, 0, w, h);

        // Backwall echo strip at bottom
        ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
        ctx.fillRect(0, h - 10, w, 4);

        if (activeFlawTarget !== 'sound_weld') {
          const sx = ((50 - currentFlaw.lengthMm / 2) / 100) * w;
          const sw = Math.max(8, (currentFlaw.lengthMm / 100) * w);
          const sy = (currentFlaw.depthMm / plateThicknessMm) * (h - 12);
          const sh = Math.max(5, (currentFlaw.heightMm / plateThicknessMm) * (h - 12));
          ctx.fillStyle = currentFlaw.asmeVerdict === 'ACCEPT' ? '#f59e0b' : '#ef4444';
          ctx.fillRect(sx, Math.max(4, sy - sh / 2), sw, sh);
        }

        const curX = (encoderYmm / 100) * w;
        ctx.strokeStyle = '#22c55e';
        ctx.beginPath();
        ctx.moveTo(curX, 0);
        ctx.lineTo(curX, h);
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '9px monospace';
        ctx.fillText('SIDE B-SCAN (Depth Z vs Encoder Y)', 8, 12);
      }
    }
  }, [
    gainDb,
    refGainDeltaDb,
    pulserVoltageV,
    attenuationDbPerMm,
    rectificationMode,
    rejectPct,
    gateAStartMm,
    gateAWidthMm,
    gateAThresholdPct,
    gateBStartMm,
    gateBThresholdPct,
    gateACrossing,
    livePeakAmplitudePct,
    peakMemoryHold,
    activeMetalScenario.simulatedGrainNoisePct,
    waveMode,
    activeProbeKit.freqMhz,
    couplantApplied,
    selectedAngleDeg,
    probeIndexOffsetMm,
    encoderYmm,
    activeFlawTarget,
    wedgeDelayUs,
    layoutMode,
    isFrozen,
    currentFlaw.depthMm,
    currentFlaw.lengthMm,
    currentFlaw.heightMm,
    currentFlaw.optimalAngleDeg,
    currentFlaw.standoffAtPeakMm,
    currentFlaw.asmeVerdict,
  ]);

  // ---------------------------------------------------------------------------
  // 3. Render Side-by-Side Live PAUT Physical Specimen + Animated Phased Beam Cone
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const canvas = workSimCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = showPhasedCone && !isFrozen && !prefersReducedMotion;
    let rafId = 0;
    const startMs = Date.now();

    const renderPautWorkFrame = (phaseSec: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = '#040814';
      ctx.fillRect(0, 0, w, h);

      const originX = w * 0.36;
      const scale = 4.3;
      const topY = 56;
      const bottomY = topY + plateThicknessMm * scale;
      const hitLegNum: 1 | 2 = pautProj?.leg === 2 ? 2 : 1;

      if (specimenGeometry === 'flat') {
        ctx.fillStyle = '#131c36';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 1.5;
        ctx.fillRect(16, topY, w - 32, plateThicknessMm * scale);
        ctx.strokeRect(16, topY, w - 32, plateThicknessMm * scale);

        ctx.fillStyle = '#1e293b';
        ctx.strokeStyle = '#f59e0b';
        ctx.beginPath();
        const simSteps = 12;
        for (let i = 0; i <= simSteps; i++) {
          const z = (i / simSteps) * plateThicknessMm;
          const hw = computeWeldBevelHalfWidthAtDepthMm(z, plateThicknessMm, {
            grooveType: weldGrooveType,
            bevelAngleDeg,
            rootGapMm: 2.0,
            rootFaceMm: 1.8,
            hazWidthMm: 2.4,
            capReinforcementMm: 1.5,
          });
          const px = originX - hw * scale;
          const py = topY + z * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        for (let i = simSteps; i >= 0; i--) {
          const z = (i / simSteps) * plateThicknessMm;
          const hw = computeWeldBevelHalfWidthAtDepthMm(z, plateThicknessMm, {
            grooveType: weldGrooveType,
            bevelAngleDeg,
            rootGapMm: 2.0,
            rootFaceMm: 1.8,
            hazWidthMm: 2.4,
            capReinforcementMm: 1.5,
          });
          ctx.lineTo(originX + hw * scale, topY + z * scale);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const defX = originX + currentFlaw.offsetXMm * scale;
        const defY = topY + currentFlaw.depthMm * scale;
        if (activeFlawTarget !== 'sound_weld') {
          drawComprehensiveDefectMorphology(
            ctx,
            activeFlawTarget,
            defX,
            defY,
            topY,
            bottomY,
            scale,
            isPautFlawHit
          );
        }

        const entryX = originX + probeIndexOffsetMm * scale;

        // Draw Sectorial Fan Rays (40° to 70°)
        for (let fanDeg = 40; fanDeg <= 70; fanDeg += 6) {
          const fRad = (fanDeg * Math.PI) / 180;
          const fEndX = entryX - plateThicknessMm * Math.tan(fRad) * scale;
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.16)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(entryX, topY);
          ctx.lineTo(fEndX, bottomY);
          ctx.stroke();
        }

        // Draw Focused Phased Array Cone ("كوم الأشعة الطوري الممركز") along selectedAngleDeg
        const selRad = (selectedAngleDeg * Math.PI) / 180;
        const bounceX = entryX - plateThicknessMm * Math.tan(selRad) * scale;
        const leg2X = bounceX - plateThicknessMm * Math.tan(selRad) * scale;

        if (showPhasedCone) {
          drawUltrasonicBeamCone2D({
            ctx,
            entryX,
            entryY: topY,
            bounceX,
            bounceY: bottomY,
            leg2EndX: leg2X,
            leg2EndY: topY,
            scalePxPerMm: scale,
            coneMetrics,
            isPaut: true,
            focalDepthMm,
            showWavefronts: true,
            showNearField: true,
            isHit: isPautFlawHit,
            animationPhase: phaseSec,
            waveMode,
            reflectionBreakdown: pautReflectionBreakdown,
            defectImpact:
              activeFlawTarget !== 'sound_weld'
                ? {
                    x: defX,
                    y: defY,
                    hit: isPautFlawHit,
                    scatterMode: pautScatterMode,
                    leg: hitLegNum,
                  }
                : undefined,
          });
        }

        // Multi-Element PAUT Wedge + Encoder Wheel
        ctx.fillStyle = 'rgba(245, 158, 11, 0.25)';
        ctx.strokeStyle = '#f59e0b';
        ctx.fillRect(entryX - 4, topY - 18, 34, 18);
        ctx.strokeRect(entryX - 4, topY - 18, 34, 18);
        for (let el = 0; el < 8; el++) {
          ctx.fillStyle = '#fbbf24';
          ctx.fillRect(entryX - 1 + el * 3.8, topY - 15, 2.4, 5);
        }
        // Wheel Encoder attached behind PAUT Wedge
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(entryX + 38, topY - 7, 7, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        // Curved Pipe Specimen
        const visOuterR = 205;
        const thkPx = plateThicknessMm * scale * 0.9;
        const visInnerR = visOuterR - thkPx;
        const cx = originX;
        const cy = 54 + visOuterR;

        ctx.fillStyle = '#131c36';
        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.arc(cx, cy, visOuterR, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.78);
        ctx.arc(cx, cy, visInnerR, -Math.PI / 2 + 0.78, -Math.PI / 2 - 0.62, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        const defX = cx + currentFlaw.offsetXMm * scale * 0.85;
        const defY = cy - visOuterR + (currentFlaw.depthMm / plateThicknessMm) * thkPx;
        if (activeFlawTarget !== 'sound_weld') {
          drawComprehensiveDefectMorphology(
            ctx,
            activeFlawTarget,
            defX,
            defY,
            cy - visOuterR,
            cy - visInnerR,
            scale * 0.9,
            isPautFlawHit
          );
        }

        const gamma = (probeIndexOffsetMm * scale) / visOuterR;
        const pAng = -Math.PI / 2 + gamma;
        const entryX = cx + visOuterR * Math.cos(pAng);
        const entryY = cy + visOuterR * Math.sin(pAng);
        const selRad = (selectedAngleDeg * Math.PI) / 180;
        const idAng = pAng - (plateThicknessMm * Math.tan(selRad) * scale) / visOuterR;
        const bounceX = cx + visInnerR * Math.cos(idAng);
        const bounceY = cy + visInnerR * Math.sin(idAng);

        if (showPhasedCone) {
          drawUltrasonicBeamCone2D({
            ctx,
            entryX,
            entryY,
            bounceX,
            bounceY,
            scalePxPerMm: scale * 0.9,
            coneMetrics,
            isPaut: true,
            focalDepthMm,
            showWavefronts: true,
            showNearField: true,
            isHit: isPautFlawHit,
            animationPhase: phaseSec,
            waveMode,
            reflectionBreakdown: pautReflectionBreakdown,
            defectImpact:
              activeFlawTarget !== 'sound_weld'
                ? {
                    x: defX,
                    y: defY,
                    hit: isPautFlawHit,
                    scatterMode: pautScatterMode,
                    leg: hitLegNum,
                  }
                : undefined,
          });
        }

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(entryX, entryY - 5, 9, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bottom Focal Law Delay Bar HUD inside Work Simulator
      const hudY = h - 38;
      ctx.fillStyle = '#090f20';
      ctx.strokeStyle = '#1e293b';
      ctx.fillRect(16, hudY, w - 32, 26);
      ctx.strokeRect(16, hudY, w - 32, 26);
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 9.5px monospace';
      const modeTag = waveMode === 'longitudinal' ? 'L-WAVE ⇄' : 'S-WAVE ⇅';
      ctx.fillText(
        `${modeTag} · ${apertureElements}E (#${startElement}..#${startElement + apertureElements - 1}) · Focus=${focalDepthMm}mm · Echo=${pautReflectionBreakdown.reflectedToProbePct}%`,
        24,
        hudY + 16
      );
    };

    const tick = () => {
      const elapsedSec = (Date.now() - startMs) / 1000;
      renderPautWorkFrame(elapsedSec);
      if (shouldAnimate) {
        rafId = requestAnimationFrame(tick);
      }
    };

    tick();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [
    specimenGeometry,
    probeIndexOffsetMm,
    selectedAngleDeg,
    activeFlawTarget,
    apertureElements,
    startElement,
    focalDepthMm,
    showPhasedCone,
    weldGrooveType,
    bevelAngleDeg,
    coneMetrics,
    currentFlaw.depthMm,
    currentFlaw.offsetXMm,
    waveMode,
    reflectionRegime,
    isFrozen,
    isPautFlawHit,
    pautScatterMode,
    pautProj?.leg,
    pautReflectionBreakdown.regime,
    pautReflectionBreakdown.reflectedToProbePct,
    pautReflectionBreakdown.transmittedBypassPct,
    pautReflectionBreakdown.shadowZoneActive,
  ]);

  const handleWorkCanvasPointer = (clientX: number) => {
    const canvas = workSimCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = (clientX - rect.left) / Math.max(1, rect.width);
    const px = relX * canvas.width;
    const originX = canvas.width * 0.36;
    const mm = Math.round(Math.max(18, Math.min(58, (px - originX) / 4.3)));
    setProbeIndexOffsetMm(mm);
  };

  const handleLogPautInspection = () => {
    const res = gradeAndRecordWorkshopAttempt({
      instrument: 'PAUT',
      deviceModel: `Olympus OmniScan X3 (${apertureElements}E · ${selectedAngleDeg}°)`,
      specimenGeometry,
      defectId: activeFlawTarget,
      defectNameAr: currentFlaw.name.ar,
      defectNameEn: currentFlaw.name.en,
      actualDepthMm: currentFlaw.depthMm,
      measuredDepthMm: caliperY2Mm,
      actualLengthMm: currentFlaw.lengthMm,
      measuredLengthMm: currentFlaw.lengthMm,
      echoAmplitudePct: 86,
      codeStandard: 'ASME Sec V Art. 4 / Sec VIII UW-51',
      traineeVerdict: traineeVerdictChoice,
      actualCodeVerdict: currentFlaw.asmeVerdict,
    });
    setLogFeedbackMsg(
      isAr
        ? `تم تسجيل نتيجة فحص PAUT في السجل التدريبي (${res.scorePct}%)!`
        : `PAUT inspection logged to Training Results (${res.scorePct}%)!`
    );
  };

  const handleSelectMetalScenario = (sc: PautMetalScenarioSpec) => {
    setActiveMetalScenarioId(sc.id);
    setActiveFlawTarget(sc.flawId);
    setProbeIndexOffsetMm(sc.recommendedStandoffMm);
    setWeldGrooveType(sc.recommendedGroove);
    setAttenuationDbPerMm(sc.simulatedAttenuationDbPerMm);
    setCouplantApplied(sc.requiresCouplant);
    setShowSkipMirror(sc.requiresSkipMirror);
  };

  const handleApplyAdvisorFix = (fixId: PautAdvisorFixId) => {
    if (fixId === 'fix_couplant' || fixId === 'fix_all') setCouplantApplied(true);
    if (fixId === 'fix_wedge_delay' || fixId === 'fix_all') {
      setWedgeDelayUs(activeProbeKit.wedgeDelayUs);
      setCalWedgeDone(true);
    }
    if (fixId === 'fix_velocity' || fixId === 'fix_all') {
      setMaterialVelocityMs(waveMode === 'longitudinal' ? 5920 : 3240);
      setCalVelDone(true);
    }
    if (fixId === 'fix_tcg' || fixId === 'fix_all') {
      setIsTcgCalibrated(true);
      setCalTcgPointsDone(true);
    }
    if (fixId === 'fix_encoder' || fixId === 'fix_all') setCalEncoderDone(true);
    if (fixId === 'fix_skip_mirror' || fixId === 'fix_all') {
      setShowSkipMirror(true);
      setIsWeldOverlayVisible(true);
    }
    if (fixId === 'fix_gate_a' || fixId === 'fix_all') setGateAThresholdPct(40);
    if (fixId === 'fix_aperture_nearfield') {
      setApertureElements(64);
      setFocalDepthMm(Math.min(focalDepthMm, Math.round(plateThicknessMm * 0.95)));
    }
    if (fixId === 'fix_wave_freq_grain') {
      setProbeKitId('225L16_A10');
      setWaveMode('longitudinal');
      setApertureElements(64);
      setMaterialVelocityMs(5920);
      setFocalDepthMm(22);
    }
    if (fixId === 'fix_optimal_angle') {
      const tgt =
        activeFlawTarget === 'sound_weld'
          ? activeMetalScenario.recommendedAngleDeg
          : currentFlaw.optimalAngleDeg;
      setSelectedAngleDeg(Math.min(70, Math.max(40, tgt)));
    }
    if (fixId === 'fix_all') {
      const kit = PAUT_PROBE_KITS.find((k) => k.id === activeMetalScenario.recommendedProbeKit) ?? PAUT_PROBE_KITS[0];
      setProbeKitId(kit.id);
      setWedgeDelayUs(kit.wedgeDelayUs);
      setApertureElements(activeMetalScenario.recommendedAperture);
      setWaveMode(activeMetalScenario.recommendedWaveMode);
      setMaterialVelocityMs(activeMetalScenario.recommendedWaveMode === 'longitudinal' ? 5920 : 3240);
      setFocalDepthMm(activeMetalScenario.recommendedFocusMm);
      setSelectedAngleDeg(activeMetalScenario.recommendedAngleDeg);
      setGainDb(activeMetalScenario.recommendedGainDb);
      setProbeIndexOffsetMm(activeMetalScenario.recommendedStandoffMm);
      setShowSkipMirror(activeMetalScenario.requiresSkipMirror);
      setIsWeldOverlayVisible(true);
      setCouplantApplied(true);
      setCalWedgeDone(true);
      setCalVelDone(true);
      setIsTcgCalibrated(true);
      setCalTcgPointsDone(true);
      setCalEncoderDone(true);
      setGateAThresholdPct(40);
    }
  };

  const handleStepActiveDial = (dir: -1 | 1) => {
    const mult = fineStepMode ? 1 : 4;
    if (activeDevicePage === 'ut_settings') {
      if (activeParamSlot === 0) {
        setGainDb((g) => Math.min(80, Math.max(20, Number((g + dir * 0.5 * mult).toFixed(1)))));
      } else if (activeParamSlot === 1) {
        setPrfHz((p) => Math.min(2000, Math.max(100, p + dir * 50 * mult)));
      } else if (activeParamSlot === 2) {
        const modes: PautRectificationMode[] = ['full_wave', 'rf', 'half_pos', 'half_neg'];
        const nextIdx = (modes.indexOf(rectificationMode) + dir + modes.length) % modes.length;
        setRectificationMode(modes[nextIdx]);
      } else {
        setRejectPct((r) => Math.min(25, Math.max(0, r + dir * mult)));
      }
      return;
    }

    if (activeDevicePage === 'probe_part') {
      if (activeParamSlot === 0) {
        const ids = PAUT_PROBE_KITS.map((k) => k.id);
        const nextKit = PAUT_PROBE_KITS[(ids.indexOf(probeKitId) + dir + ids.length) % ids.length];
        setProbeKitId(nextKit.id);
        setApertureElements(nextKit.aperture);
        setWedgeDelayUs(nextKit.wedgeDelayUs);
      } else if (activeParamSlot === 1) {
        setPlateThicknessMm((t) => Math.min(45, Math.max(10, t + dir * mult)));
      } else if (activeParamSlot === 2) {
        setProbeIndexOffsetMm((x) => Math.min(58, Math.max(18, x + dir * mult)));
      } else {
        setAttenuationDbPerMm((a) => Math.min(0.2, Math.max(0.02, Number((a + dir * 0.01 * mult).toFixed(2)))));
      }
      return;
    }

    if (activeDevicePage === 'focal_law') {
      if (activeParamSlot === 0) {
        setWaveMode((w) => (w === 'shear' ? 'longitudinal' : 'shear'));
      } else if (activeParamSlot === 1) {
        setSelectedAngleDeg((a) => Math.min(angleEndDeg, Math.max(angleStartDeg, a + dir * mult)));
      } else if (activeParamSlot === 2) {
        setStartElement((el) => Math.min(Math.max(1, 65 - apertureElements), Math.max(1, el + dir * mult)));
      } else {
        setFocalDepthMm((f) => Math.min(42, Math.max(8, f + dir * mult)));
      }
      return;
    }

    if (activeDevicePage === 'gates_alarms') {
      if (activeParamSlot === 0) {
        setGateAStartMm((s) => Math.min(50, Math.max(5, s + dir * mult)));
      } else if (activeParamSlot === 1) {
        setGateAWidthMm((w) => Math.min(60, Math.max(8, w + dir * mult)));
      } else if (activeParamSlot === 2) {
        setGateAThresholdPct((t) => Math.min(90, Math.max(10, t + dir * 2 * mult)));
      } else {
        setGateBThresholdPct((t) => Math.min(85, Math.max(10, t + dir * 2 * mult)));
      }
      return;
    }

    if (activeDevicePage === 'calibration') {
      if (activeParamSlot === 0) {
        setWedgeDelayUs((w) => Math.min(5.0, Math.max(1.0, Number((w + dir * 0.1 * mult).toFixed(1)))));
      } else if (activeParamSlot === 1) {
        const vels = [3100, 3240, 5920];
        const idx = vels.indexOf(materialVelocityMs);
        setMaterialVelocityMs(vels[((idx === -1 ? 1 : idx) + dir + vels.length) % vels.length]);
      } else if (activeParamSlot === 2) {
        setIsTcgCalibrated((v) => !v);
      } else {
        setCalEncoderDone((v) => !v);
      }
      return;
    }

    if (activeDevicePage === 'weld_geometry') {
      if (activeParamSlot === 0) {
        const ods = [114, 219, 324];
        setSpecimenGeometry('curved');
        setPipeOdMm(ods[(ods.indexOf(pipeOdMm) + dir + ods.length) % ods.length]);
      } else if (activeParamSlot === 1) {
        const grooves: WeldGrooveType[] = ['single_v', 'double_v', 'j_groove'];
        setWeldGrooveType(grooves[(grooves.indexOf(weldGrooveType) + dir + grooves.length) % grooves.length]);
      } else if (activeParamSlot === 2) {
        const bevels = [25, 30, 37.5];
        const idx = bevels.indexOf(bevelAngleDeg);
        setBevelAngleDeg(bevels[((idx === -1 ? 1 : idx) + dir + bevels.length) % bevels.length]);
      } else {
        setShowSkipMirror((v) => !v);
      }
      return;
    }

    // scan_display (F7)
    if (activeParamSlot === 0) {
      const layouts: OmniLayoutMode[] = ['abcs_quad', 'asc_tri', 'sscan_large'];
      setLayoutMode(layouts[(layouts.indexOf(layoutMode) + dir + layouts.length) % layouts.length]);
    } else if (activeParamSlot === 1) {
      const pals: PautColorPaletteId[] = ['omniscan_classic', 'rainbow', 'hot_metal', 'grayscale'];
      setColorPalette(pals[(pals.indexOf(colorPalette) + dir + pals.length) % pals.length]);
    } else if (activeParamSlot === 2) {
      setEncoderYmm((y) => Math.min(90, Math.max(10, y + dir * 2 * mult)));
    } else {
      setPeakMemoryHold((v) => !v);
    }
  };

  const handleTriggerEnterAction = (): string => {
    if (activeDevicePage === 'ut_settings') {
      if (activeParamSlot === 0) {
        setRefGainDeltaDb((v) => (v === 0 ? 6 : 0));
        return refGainDeltaDb === 0 ? 'REF +6 dB Scan ON' : 'REF Gain Reset 0 dB';
      }
      if (activeParamSlot === 1) {
        const vs: Array<40 | 80 | 115> = [40, 80, 115];
        const nextV = vs[(vs.indexOf(pulserVoltageV) + 1) % vs.length];
        setPulserVoltageV(nextV);
        return `Pulser ${nextV} V`;
      }
      if (activeParamSlot === 2) {
        const modes: PautRectificationMode[] = ['full_wave', 'rf', 'half_pos', 'half_neg'];
        const nextMode = modes[(modes.indexOf(rectificationMode) + 1) % modes.length];
        setRectificationMode(nextMode);
        return `Rectify ${nextMode.toUpperCase()}`;
      }
      setRejectPct(2);
      return 'Noise Reject Reset 2%';
    }

    if (activeDevicePage === 'probe_part') {
      if (activeParamSlot === 0) {
        const ids = PAUT_PROBE_KITS.map((k) => k.id);
        const nextKit = PAUT_PROBE_KITS[(ids.indexOf(probeKitId) + 1) % ids.length];
        setProbeKitId(nextKit.id);
        setApertureElements(nextKit.aperture);
        setWedgeDelayUs(nextKit.wedgeDelayUs);
        return `Kit ${nextKit.label}`;
      }
      if (activeParamSlot === 3) {
        const vels = [3240, 5920, 3100];
        const nextV = vels[(vels.indexOf(materialVelocityMs) + 1) % vels.length];
        setMaterialVelocityMs(nextV);
        return `Velocity ${nextV} m/s`;
      }
      return isAr ? 'تأكيد أبعاد القطعة' : 'Part geometry confirmed';
    }

    if (activeDevicePage === 'focal_law') {
      if (activeParamSlot === 0) {
        const nextLaw = scanLawMode === 'sectorial' ? 'linear' : 'sectorial';
        setScanLawMode(nextLaw);
        return nextLaw === 'sectorial' ? 'S-SCAN Sectorial' : 'E-SCAN Linear';
      }
      if (activeParamSlot === 2) {
        const aps: Array<16 | 32 | 64> = [16, 32, 64];
        const nextAp = aps[(aps.indexOf(apertureElements) + 1) % aps.length];
        setApertureElements(nextAp);
        return `Aperture ${nextAp}E`;
      }
      if (activeParamSlot === 3) {
        const fts: PautFocusType[] = ['true_depth', 'half_path', 'projection'];
        const nextFt = fts[(fts.indexOf(focusType) + 1) % fts.length];
        setFocusType(nextFt);
        return `Focus ${nextFt}`;
      }
      return `Cursor ${selectedAngleDeg}°`;
    }

    if (activeDevicePage === 'gates_alarms') {
      if (activeParamSlot === 2) {
        setGateAThresholdPct(40);
        return 'Gate A Threshold -> 40% FSH';
      }
      return `Gate A ${gateAStartMm}..${gateAStartMm + gateAWidthMm}mm`;
    }

    if (activeDevicePage === 'calibration') {
      if (activeParamSlot === 0) {
        setWedgeDelayUs(activeProbeKit.wedgeDelayUs);
        setCalWedgeDone(true);
        return 'Wedge Delay Calibrated ✓';
      }
      if (activeParamSlot === 1) {
        setMaterialVelocityMs(waveMode === 'longitudinal' ? 5920 : 3240);
        setCalVelDone(true);
        return 'Velocity Verified ✓';
      }
      if (activeParamSlot === 2) {
        setIsTcgCalibrated(true);
        setCalTcgPointsDone(true);
        return '3-Pt TCG Active ✓';
      }
      setCalEncoderDone(true);
      return 'Encoder 100mm Verified ✓';
    }

    if (activeDevicePage === 'weld_geometry') {
      if (activeParamSlot === 0) {
        const nextGeo = specimenGeometry === 'flat' ? 'curved' : 'flat';
        setSpecimenGeometry(nextGeo);
        return nextGeo === 'curved' ? `Curved Pipe Ø${pipeOdMm}mm` : 'Flat Plate';
      }
      if (activeParamSlot === 1) {
        const grooves: WeldGrooveType[] = ['single_v', 'double_v', 'j_groove'];
        const nextG = grooves[(grooves.indexOf(weldGrooveType) + 1) % grooves.length];
        setWeldGrooveType(nextG);
        return nextG.toUpperCase();
      }
      if (activeParamSlot === 2) {
        const bevels = [25, 30, 37.5];
        const idx = bevels.indexOf(bevelAngleDeg);
        const nextB = bevels[((idx === -1 ? 0 : idx) + 1) % bevels.length];
        setBevelAngleDeg(nextB);
        return `Bevel ${nextB}°`;
      }
      setIsWeldOverlayVisible((v) => !v);
      return isWeldOverlayVisible ? 'Weld Overlay OFF' : 'Weld Overlay ON';
    }

    // scan_display
    if (activeParamSlot === 0) {
      const layouts: OmniLayoutMode[] = ['abcs_quad', 'asc_tri', 'sscan_large'];
      const nextL = layouts[(layouts.indexOf(layoutMode) + 1) % layouts.length];
      setLayoutMode(nextL);
      return `Layout ${nextL.toUpperCase()}`;
    }
    if (activeParamSlot === 1) {
      const pals: PautColorPaletteId[] = ['omniscan_classic', 'rainbow', 'hot_metal', 'grayscale'];
      const nextP = pals[(pals.indexOf(colorPalette) + 1) % pals.length];
      setColorPalette(nextP);
      return `Palette ${nextP}`;
    }
    if (activeParamSlot === 3) {
      handleLogPautInspection();
      return 'Inspection Saved ✓';
    }
    return `Encoder Y = ${encoderYmm} mm`;
  };

  const handleResetHardware = () => {
    setActiveDevicePage('ut_settings');
    setActiveParamSlot(0);
    setGainDb(44.0);
    setRefGainDeltaDb(0);
    setSelectedAngleDeg(55);
    setProbeIndexOffsetMm(36);
    setEncoderYmm(50);
    setApertureElements(32);
    setFocalDepthMm(18);
    setPulserVoltageV(80);
    setRectificationMode('full_wave');
    setRejectPct(2);
    setGateAThresholdPct(40);
    setIsFrozen(false);
    setPeakMemoryHold(false);
    setCouplantApplied(true);
  };

  const handleTransferX4Calibration = (payload: OmniScanX4CalibrationTransferPayload) => {
    setSpecimenGeometry(payload.geometry);
    setPipeOdMm(payload.pipeOdMm);
    setPlateThicknessMm(payload.wallThicknessMm);
    setMaterialVelocityMs(payload.velocityMs);
    setWedgeDelayUs(payload.wedgeDelayUs);
    setSelectedAngleDeg(payload.angleDeg);
    setIsTcgCalibrated(payload.tcgCalibrated);
    setCalTcgPointsDone(payload.tcgCalibrated);
    setCalWedgeDone(payload.wedgeCalDone);
    setCalVelDone(payload.velCalDone);
    setCalEncoderDone(payload.encoderCalDone);
    setCalAcgDone(true);
    setWedgeContour(payload.geometry === 'curved' ? 'curved_aod_matched' : 'flat_standard');
    setCurvedCompensationOn(payload.geometry === 'curved');
    if (payload.geometry === 'flat') {
      setX4FlatCalTransferred(true);
    } else {
      setX4CurvedCalTransferred(true);
    }
  };

  const handleEquipWedgeFromCatalog = (
    wedge: PautWedgeSpec,
    launchMode: 'instrument' | 'cal_flat_curved'
  ) => {
    setActiveWedgeId(wedge.id);
    const kit = PAUT_PROBE_KITS.find((k) => k.id === wedge.compatibleProbeKit) ?? PAUT_PROBE_KITS[0];
    setProbeKitId(kit.id);
    setApertureElements(kit.aperture);
    setWedgeDelayUs(wedge.wedgeDelayUs);
    setWaveMode(wedge.waveMode);
    setMaterialVelocityMs(wedge.waveMode === 'longitudinal' ? 5920 : 3240);
    setScanLawMode(wedge.scanLawMode);
    setAngleStartDeg(wedge.sweepRangeDeg[0]);
    setAngleEndDeg(wedge.sweepRangeDeg[1]);
    setSelectedAngleDeg(wedge.nominalAngleDeg === 0 ? 45 : wedge.nominalAngleDeg);
    setSpecimenGeometry(wedge.targetGeometry);
    setWedgeContour(wedge.contourType);
    setCurvedCompensationOn(wedge.targetGeometry === 'curved');
    if (wedge.waveMode === 'longitudinal') {
      setX4WaveSet('LL-L');
    } else {
      setX4WaveSet('TT-T');
    }
    if (wedge.scanLawMode === 'linear') {
      setX4TechId('paut_escan');
    }
    setX4WorkspaceMode(launchMode);
  };

  const handleYouTubeReviewAction = (action: OmniScanYouTubeModule['actionTarget']) => {
    if (action === 'flat_cal') {
      setSpecimenGeometry('flat');
      setWedgeContour('flat_standard');
      setCurvedCompensationOn(false);
      setX4WorkspaceMode('cal_flat_curved');
    } else if (action === 'curved_cal') {
      setSpecimenGeometry('curved');
      setWedgeContour('curved_aod_matched');
      setCurvedCompensationOn(true);
      setX4WorkspaceMode('cal_flat_curved');
    } else if (action === 'x4_pci') {
      setX4TechId('pci');
      setX4WaveSet('TT-T');
      setX4WorkspaceMode('x4_software');
    } else {
      setX4WorkspaceMode('instrument');
    }
  };

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 sm:p-6 space-y-5">
      {/* Top Evident OmniScan X4 Studio Suite Switcher */}
      <div
        data-testid="paut-x4-workspace-switcher"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-2 p-1.5 rounded-xl border border-cyan-500/30 bg-slate-900/90"
      >
        <button
          type="button"
          data-testid="paut-ws-tab-instrument"
          onClick={() => setX4WorkspaceMode('instrument')}
          className={`px-3 py-2.5 rounded-lg border text-start cursor-pointer transition flex items-center gap-2 text-xs font-bold ${
            x4WorkspaceMode === 'instrument'
              ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow font-black'
              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-cyan-400/50'
          }`}
        >
          <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? '1. جهاز OmniScan X4 / X3 المباشر (S-Scan · 3D · 7D)'
              : '1. Live OmniScan X4 / X3 Hardware Deck'}
          </span>
        </button>

        <button
          type="button"
          data-testid="paut-ws-tab-x4_software"
          onClick={() => setX4WorkspaceMode('x4_software')}
          className={`px-3 py-2.5 rounded-lg border text-start cursor-pointer transition flex items-center gap-2 text-xs font-bold ${
            x4WorkspaceMode === 'x4_software'
              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow font-black'
              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-amber-400/50'
          }`}
        >
          <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? '2. سوفت وير OmniScan X4 (TFM · PCI · ScanPlan · التدريبات)'
              : '2. OmniScan X4 Software (TFM · PCI · ScanPlan · Trainings)'}
          </span>
        </button>

        <button
          type="button"
          data-testid="paut-ws-tab-cal_flat_curved"
          onClick={() => setX4WorkspaceMode('cal_flat_curved')}
          className={`px-3 py-2.5 rounded-lg border text-start cursor-pointer transition flex items-center gap-2 text-xs font-bold ${
            x4WorkspaceMode === 'cal_flat_curved'
              ? 'bg-emerald-500 text-slate-950 border-emerald-300 shadow font-black'
              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-emerald-400/50'
          }`}
        >
          <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? '3. معمل معايرة فلات وكيرف (Flat IIW & Curved Pipe)'
              : '3. Flat & Curved Pipe Calibration Lab'}
          </span>
        </button>

        <button
          type="button"
          data-testid="paut-ws-tab-practical_ar_exam"
          onClick={() => setX4WorkspaceMode('practical_ar_exam')}
          className={`px-3 py-2.5 rounded-lg border text-start cursor-pointer transition flex items-center gap-2 text-xs font-bold ${
            x4WorkspaceMode === 'practical_ar_exam'
              ? 'bg-sky-400 text-slate-950 border-sky-200 shadow font-black'
              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-sky-400/50'
          }`}
        >
          <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? '4. الاختبار العملي الموجّه (AR · 3D · 4D · 7D)'
              : '4. Guided AR / 3D / 4D / 7D Practical Exam'}
          </span>
        </button>

        <button
          type="button"
          data-testid="paut-ws-tab-youtube_wedges_guide"
          onClick={() => setX4WorkspaceMode('youtube_wedges_guide')}
          className={`px-3 py-2.5 rounded-lg border text-start cursor-pointer transition flex items-center gap-2 text-xs font-bold ${
            x4WorkspaceMode === 'youtube_wedges_guide'
              ? 'bg-rose-500 text-white border-rose-300 shadow font-black'
              : 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-rose-400/50'
          }`}
        >
          <MonitorPlay className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? '5. مراجعة يوتيوب للجهاز + أنواع الويدجات واستخداماتها'
              : '5. YouTube Review, Chassis & Wedges Atlas'}
          </span>
        </button>
      </div>

      {x4WorkspaceMode === 'youtube_wedges_guide' && (
        <PautWedgeAndReviewPanel
          language={language}
          activeWedgeId={activeWedgeId}
          onEquipWedge={handleEquipWedgeFromCatalog}
          onTriggerReviewAction={handleYouTubeReviewAction}
        />
      )}

      {x4WorkspaceMode === 'x4_software' && (
        <OmniScanX4SoftwareView
          language={language}
          techId={x4TechId}
          onChangeTechId={(nextTech) => {
            setX4TechId(nextTech);
            if (nextTech === 'paut_escan') setScanLawMode('linear');
            else setScanLawMode('sectorial');
          }}
          waveSet={x4WaveSet}
          onChangeWaveSet={(ws) => {
            setX4WaveSet(ws);
            if (ws === 'LL-L') {
              setWaveMode('longitudinal');
              setMaterialVelocityMs(5920);
            } else {
              setWaveMode('shear');
              setMaterialVelocityMs(3240);
            }
          }}
          sparseFiringEnabled={sparseFiringEnabled}
          onToggleSparseFiring={() => setSparseFiringEnabled((v) => !v)}
          specimenGeometry={specimenGeometry}
          onChangeSpecimenGeometry={setSpecimenGeometry}
          pipeOdMm={pipeOdMm}
          onChangePipeOdMm={setPipeOdMm}
          plateThicknessMm={plateThicknessMm}
          apertureElements={apertureElements}
          onChangeApertureElements={setApertureElements}
          gainDb={gainDb}
          onChangeGainDb={setGainDb}
          activeFlawTarget={activeFlawTarget}
          onChangeFlawTarget={setActiveFlawTarget}
          colorPalette={colorPalette}
          onChangeColorPalette={setColorPalette}
          flatCalCompleted={x4FlatCalTransferred || (calWedgeDone && calVelDone && calTcgPointsDone)}
          curvedCalCompleted={
            x4CurvedCalTransferred || (specimenGeometry === 'curved' && calWedgeDone && calTcgPointsDone)
          }
          onOpenCalibrationLab={(geo) => {
            setSpecimenGeometry(geo);
            setX4WorkspaceMode('cal_flat_curved');
          }}
        />
      )}

      {x4WorkspaceMode === 'cal_flat_curved' && (
        <OmniScanX4CalibrationLab
          language={language}
          initialGeometry={specimenGeometry}
          initialPipeOdMm={pipeOdMm}
          initialThicknessMm={plateThicknessMm}
          activeWedgeId={activeWedgeId}
          onTransferToDevice={handleTransferX4Calibration}
        />
      )}

      {x4WorkspaceMode === 'practical_ar_exam' && (
        <OmniScanX4PracticalExamPanel
          language={language}
          specimenGeometry={specimenGeometry}
          onChangeSpecimenGeometry={(g) => {
            setSpecimenGeometry(g);
            if (g === 'flat') setCurvedCompensationOn(false);
          }}
          pipeOdMm={pipeOdMm}
          onChangePipeOdMm={setPipeOdMm}
          plateThicknessMm={plateThicknessMm}
          onChangePlateThicknessMm={setPlateThicknessMm}
          weldGrooveType={weldGrooveType}
          wedgeContour={wedgeContour}
          onChangeWedgeContour={setWedgeContour}
          curvedCompensationOn={curvedCompensationOn}
          onToggleCurvedCompensation={() => setCurvedCompensationOn((v) => !v)}
          onSetCurvedCompensation={setCurvedCompensationOn}
          materialVelocityMs={materialVelocityMs}
          onChangeMaterialVelocityMs={setMaterialVelocityMs}
          stepWedgeDone={calWedgeDone}
          onRunWedgeCal={() => {
            setWedgeDelayUs(activeProbeKit.wedgeDelayUs);
            setCalWedgeDone(true);
          }}
          stepVelocityDone={calVelDone}
          onRunVelocityCal={() => {
            setMaterialVelocityMs(x4WaveSet === 'LL-L' ? 5920 : 3240);
            setCalVelDone(true);
          }}
          stepAcgDone={calAcgDone}
          onRunAcgCal={() => setCalAcgDone(true)}
          stepTcgDone={calTcgPointsDone && isTcgCalibrated}
          onRunTcgCal={() => {
            setIsTcgCalibrated(true);
            setCalTcgPointsDone(true);
          }}
          stepEncoderDone={calEncoderDone}
          onRunEncoderCal={() => setCalEncoderDone(true)}
          couplantApplied={couplantApplied}
          onToggleCouplant={() => setCouplantApplied((v) => !v)}
          techId={x4TechId}
          onChangeTechId={(nextTech) => {
            setX4TechId(nextTech);
            if (nextTech === 'paut_escan') setScanLawMode('linear');
            else setScanLawMode('sectorial');
          }}
          waveSet={x4WaveSet}
          onChangeWaveSet={(ws) => {
            setX4WaveSet(ws);
            if (ws === 'LL-L') {
              setWaveMode('longitudinal');
              setMaterialVelocityMs(5920);
            } else {
              setWaveMode('shear');
              setMaterialVelocityMs(3240);
            }
          }}
          sparseFiringEnabled={sparseFiringEnabled}
          onToggleSparseFiring={() => setSparseFiringEnabled((v) => !v)}
          apertureElements={apertureElements}
          onChangeApertureElements={setApertureElements}
          angleStartDeg={angleStartDeg}
          angleEndDeg={angleEndDeg}
          onChangeAngleFan={(s, e) => {
            setAngleStartDeg(s);
            setAngleEndDeg(e);
          }}
          selectedAngleDeg={selectedAngleDeg}
          probeIndexOffsetMm={probeIndexOffsetMm}
          onChangeProbeIndexOffsetMm={setProbeIndexOffsetMm}
          encoderYmm={encoderYmm}
          onChangeEncoderYmm={setEncoderYmm}
          focalDepthMm={focalDepthMm}
          onChangeFocalDepthMm={setFocalDepthMm}
          showSkipMirror={showSkipMirror}
          dimensionMode={dimensionMode}
          onChangeDimensionMode={setDimensionMode}
          arHudVisible={arHudVisible}
          onToggleArHud={() => setArHudVisible((v) => !v)}
          xrayWeldMode={xrayWeldMode}
          onToggleXrayWeld={() => setXrayWeldMode((v) => !v)}
          time4dProgress01={time4dProgress01}
          is4dPlaying={is4dPlaying}
          onToggle4dPlay={() => setIs4dPlaying((v) => !v)}
          onChangeTime4d={(val) => {
            setIs4dPlaying(false);
            setTime4dProgress01(val);
          }}
          activeFlawTarget={activeFlawTarget}
          onChangeFlawTarget={setActiveFlawTarget}
          flawMeta={
            activeFlawTarget === 'sound_weld'
              ? null
              : {
                  id: currentFlaw.id,
                  nameAr: currentFlaw.name.ar,
                  nameEn: currentFlaw.name.en,
                  depthMm: currentFlaw.depthMm,
                  heightMm: currentFlaw.heightMm,
                  lengthMm: currentFlaw.lengthMm,
                  offsetXMm: currentFlaw.offsetXMm,
                  verdict: currentFlaw.asmeVerdict,
                  isHit: isPautFlawHit,
                }
          }
          traineeVerdict={traineeVerdictChoice}
          onChangeTraineeVerdict={setTraineeVerdictChoice}
          onResetPracticalSetup={() => {
            setCalWedgeDone(false);
            setCalVelDone(false);
            setCalAcgDone(false);
            setCalTcgPointsDone(false);
            setIsTcgCalibrated(false);
            setCalEncoderDone(false);
            setCurvedCompensationOn(false);
            setWedgeContour('flat_standard');
          }}
        />
      )}

      {x4WorkspaceMode === 'instrument' && (
        <>
      {/* 4-Stage End-to-End PAUT Project Workflow Stepper */}
      <div
        data-testid="paut-workflow-stepper"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2"
      >
        {(
          [
            {
              id: 'setup_cal',
              num: 1,
              ar: '1. إعداد ومعايرة الجهاز (Setup & IIW/TCG)',
              en: '1. Device Setup & IIW/TCG Cal',
              icon: Sliders,
            },
            {
              id: 'field_deploy',
              num: 2,
              ar: '2. الطلوع على الشغل (المشروع الميداني)',
              en: '2. Field Workpiece Deployment',
              icon: Compass,
            },
            {
              id: 'evaluate_flaw',
              num: 3,
              ar: '3. تقييم وتحجيم العيوب (-6dB & Δh)',
              en: '3. Flaw Sizing & Code Verdict',
              icon: Activity,
            },
            {
              id: 'dossier_7d',
              num: 4,
              ar: '4. ورشة 3D · 4D · AR · 7D الكاملة',
              en: '4. 3D · 4D · AR · 7D Project Dossier',
              icon: Layers,
            },
          ] as const
        ).map((st) => {
          const IconComp = st.icon;
          const active = workflowStage === st.id;
          return (
            <button
              key={st.id}
              type="button"
              data-testid={`paut-stage-btn-${st.id}`}
              onClick={() => {
                setWorkflowStage(st.id);
                if (st.id === 'field_deploy') setDimensionMode('ar');
                if (st.id === 'dossier_7d') setDimensionMode('7d');
              }}
              className={`px-3 py-2.5 rounded-xl border text-start transition cursor-pointer flex items-center gap-2 text-xs font-bold ${
                active
                  ? 'bg-amber-500 text-slate-950 border-amber-300 font-black shadow'
                  : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-amber-400/50'
              }`}
            >
              <IconComp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isAr ? st.ar : st.en}</span>
            </button>
          );
        })}
      </div>

      {/* Contextual Stage Workbench Card (Calibration Rack / Field Deployment / Evaluation Guide / 7D Summary) */}
      {workflowStage === 'setup_cal' && (
        <div
          data-testid="paut-calibration-panel"
          className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-3.5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
              <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'المرحلة 1: اختيار طقم المجس/الويدج + المعايرة القياسية (IIW V1 + Velocity + TCG + Encoder)'
                  : 'Stage 1: Probe/Wedge Kit Selection & 4-Step PAUT Calibration (IIW V1 + TCG + Encoder)'}
              </span>
            </span>
            <span className="text-xs font-mono text-emerald-300 font-bold tabular-nums">
              {calibrationStepsCompleted}/4 {isAr ? 'مكتمل' : 'Done'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            {/* Probe & Wedge Selection */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
              {PAUT_PROBE_KITS.map((kit) => (
                <button
                  key={kit.id}
                  type="button"
                  data-testid={`paut-probe-kit-${kit.id}`}
                  onClick={() => {
                    setProbeKitId(kit.id);
                    setApertureElements(kit.aperture);
                    setWedgeDelayUs(kit.wedgeDelayUs);
                  }}
                  className={`p-2 rounded-lg border text-start cursor-pointer transition text-xs ${
                    probeKitId === kit.id
                      ? 'bg-cyan-500/15 border-cyan-400 text-cyan-200 font-bold'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="font-mono text-[11px]">{kit.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{isAr ? kit.descAr : kit.descEn}</div>
                </button>
              ))}
            </div>

            {/* 4-Step Interactive Calibration Actions */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                data-testid="paut-cal-wedge-btn"
                onClick={() => {
                  setWedgeDelayUs(activeProbeKit.wedgeDelayUs);
                  setCalWedgeDone(true);
                }}
                className={`p-2.5 rounded-lg border text-start cursor-pointer transition ${
                  calWedgeDone
                    ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50'
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{isAr ? 'A. معايرة تأخير الويدج IIW R100' : 'A. Wedge Delay (IIW R100)'}</span>
                  <span className="font-mono text-[10px]">{calWedgeDone ? '✓' : `${wedgeDelayUs.toFixed(1)}µs`}</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {isAr ? 'توحيد المسار عبر جميع الزوايا 40°–70°' : 'Equalize wedge path across 40°–70° laws'}
                </div>
              </button>

              <button
                type="button"
                data-testid="paut-cal-vel-btn"
                onClick={() => {
                  setWaveMode('shear');
                  setCalVelDone(true);
                }}
                className={`p-2.5 rounded-lg border text-start cursor-pointer transition ${
                  calVelDone
                    ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50'
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{isAr ? 'B. التحقق من السرعة (3240 m/s)' : 'B. Shear Velocity Check'}</span>
                  <span className="font-mono text-[10px]">{calVelDone ? '3240 ✓' : 'VERIFY'}</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {isAr ? 'تطابق قوس R100 و R200 للموجة القصية' : 'Confirm 3240 m/s shear speed on V1'}
                </div>
              </button>

              <button
                type="button"
                data-testid="paut-cal-tcg-btn"
                onClick={() => {
                  setIsTcgCalibrated(true);
                  setCalTcgPointsDone(true);
                }}
                className={`p-2.5 rounded-lg border text-start cursor-pointer transition ${
                  calTcgPointsDone && isTcgCalibrated
                    ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50'
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{isAr ? 'C. موازنة ACG + منحنى TCG (3 نقاط)' : 'C. ACG + 3-Pt TCG Curve'}</span>
                  <span className="font-mono text-[10px]">{calTcgPointsDone && isTcgCalibrated ? '80% FSH ✓' : 'CALIBRATE'}</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {isAr ? 'توحيد صدى 1/4T · 1/2T · 3/4T إلى 80% FSH' : 'Flatten 1/4T · 1/2T · 3/4T SDH to 80% FSH'}
                </div>
              </button>

              <button
                type="button"
                data-testid="paut-cal-encoder-btn"
                onClick={() => setCalEncoderDone(true)}
                className={`p-2.5 rounded-lg border text-start cursor-pointer transition ${
                  calEncoderDone
                    ? 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50'
                }`}
              >
                <div className="text-xs font-bold flex items-center justify-between">
                  <span>{isAr ? 'D. معايرة عجلة Encoder (12 tick/mm)' : 'D. Wheel Encoder Cal'}</span>
                  <span className="font-mono text-[10px]">{calEncoderDone ? '12.0/mm ✓' : 'CALIBRATE'}</span>
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {isAr ? 'تحقق من مسافة 100mm لخريطة C-Scan' : 'Verify 100mm stroke for B/C-Scan'}
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {workflowStage === 'field_deploy' && (
        <div
          data-testid="paut-field-deploy-panel"
          className="rounded-xl border border-cyan-500/30 bg-slate-900/80 p-3.5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'المرحلة 2: الطلوع على الشغل الميداني — اختر وصلة المشروع والكابلنت والمسح'
                  : 'Stage 2: Field Project Deployment — Select Joint, Apply Couplant & Raster Scan'}
              </span>
            </span>
            <span className="text-[11px] font-mono text-amber-300">
              {activeProject.jointCode}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {PAUT_FIELD_PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                data-testid={`paut-project-${proj.id}`}
                onClick={() => {
                  setProjectId(proj.id);
                  setSpecimenGeometry(proj.geometry);
                  setWeldGrooveType(proj.groove);
                  setSelectedCode(proj.code);
                  setPipeOdMm(proj.pipeOdMm);
                  setActiveFlawTarget(proj.flawId);
                }}
                className={`p-2.5 rounded-lg border text-start cursor-pointer transition ${
                  projectId === proj.id
                    ? 'bg-cyan-500/15 border-cyan-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-cyan-400/50'
                }`}
              >
                <div className="text-[10px] font-mono text-amber-300">{proj.jointCode}</div>
                <div className="text-xs font-bold mt-0.5">{isAr ? proj.titleAr : proj.titleEn}</div>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              data-testid="paut-couplant-toggle"
              onClick={() => setCouplantApplied((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                couplantApplied
                  ? 'bg-sky-500 text-slate-950 border-sky-300'
                  : 'bg-slate-950 text-rose-300 border-rose-500/40'
              }`}
            >
              <Droplets className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {couplantApplied
                  ? isAr
                    ? 'تم وضع الكابلنت (Couplant Active ✓)'
                    : 'Couplant Applied ✓'
                  : isAr
                  ? 'تنبيه: ضع سائل الكابلنت (No Coupling!)'
                  : 'Apply Couplant Gel!'}
              </span>
            </button>

            <button
              type="button"
              data-testid="paut-auto-raster-btn"
              onClick={() => setIsAutoRaster((v) => !v)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer flex items-center gap-1.5 ${
                isAutoRaster
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-slate-950 text-emerald-300 border-emerald-500/40'
              }`}
            >
              {isAutoRaster ? (
                <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isAutoRaster
                  ? isAr
                    ? 'إيقاف المسح الآلي (Encoder Sweep)'
                    : 'Stop Raster Scan'
                  : isAr
                  ? 'تشغيل مسح الماسح Encoded Sweep'
                  : 'Run Auto Encoded Raster'}
              </span>
            </button>
          </div>
        </div>
      )}

      {workflowStage === 'evaluate_flaw' && (
        <div
          data-testid="paut-evaluate-panel"
          className="rounded-xl border border-emerald-500/30 bg-slate-900/80 p-3.5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono"
        >
          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-cyan-300 font-bold">{isAr ? 'قياس طول العيب (-6 dB Drop):' : '-6 dB Length Sizing (ΔL):'}</div>
            <div className="flex justify-between text-white font-bold tabular-nums">
              <span>ΔL: {measuredLengthMm} mm</span>
              <span className="text-slate-400">Actual: {currentFlaw.lengthMm} mm</span>
            </div>
            <input
              type="range"
              min={2}
              max={45}
              value={measuredLengthMm}
              onChange={(e) => setMeasuredLengthMm(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-amber-300 font-bold">{isAr ? 'قياس الارتفاع والحيود (Δh):' : 'Tip Diffraction Height (Δh):'}</div>
            <div className="text-lg font-black text-white tabular-nums">
              Δh = {measuredFlawHeightMm.toFixed(1)} mm
            </div>
            <div className="text-[10px] text-slate-400">
              {pautProj ? `Leg ${pautProj.leg} · Z = ${pautProj.unfoldedDepthMm.toFixed(1)}mm` : 'Sweep index & angle onto indication'}
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
            <div className="text-emerald-300 font-bold">{isAr ? 'مطابقة كود المشروع:' : 'Code Compliance Check:'}</div>
            <div className={`text-base font-black ${currentFlaw.asmeVerdict === 'REJECT' ? 'text-rose-400' : 'text-emerald-400'}`}>
              {activeProject.code.toUpperCase()} → {currentFlaw.asmeVerdict}
            </div>
            <div className="text-[10px] text-slate-400">
              {isAr ? 'قارن وسجل قرارك في صندوق التقييم بالأسفل' : 'Compare and log final verdict in Evaluation card'}
            </div>
          </div>
        </div>
      )}

      {workflowStage === 'dossier_7d' && (
        <div
          data-testid="paut-dossier-stage-card"
          className="rounded-xl border border-purple-500/35 bg-slate-900/80 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono"
        >
          <div className="space-y-1">
            <div className="text-purple-300 font-bold flex items-center gap-1.5">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'المرحلة 4: ملف المشروع التفاعلي المتكامل (3D · 4D · AR · 7D Asset Twin)'
                  : 'Stage 4: Integrated 3D · 4D · AR · 7D PAUT Project Dossier'}
              </span>
            </div>
            <div className="text-[11px] text-slate-300 tabular-nums">
              {activeProject.jointCode} · {activeProbeKit.label} · Cal {calibrationStepsCompleted}/4 · ΔL={measuredLengthMm}mm · Δh={measuredFlawHeightMm.toFixed(1)}mm · {selectedCode.toUpperCase()} {currentFlaw.asmeVerdict}
            </div>
          </div>

          <button
            type="button"
            data-testid="paut-export-dossier-btn"
            onClick={() => {
              const summary = [
                'PAUT 7D ENGINEERING INSPECTION DOSSIER',
                `Project Joint: ${activeProject.jointCode} (${activeProject.titleEn})`,
                `Probe/Wedge Kit: ${activeProbeKit.label}`,
                `Calibration Progress: ${calibrationStepsCompleted}/4`,
                `Focal Law: ${scanLawMode.toUpperCase()} | ${apertureElements}E | ${selectedAngleDeg} deg | Focus ${focalDepthMm}mm`,
                `Defect Indication: ${currentFlaw.name.en} | Length dL=${measuredLengthMm}mm | Height dh=${measuredFlawHeightMm.toFixed(1)}mm`,
                `Code Standard: ${selectedCode.toUpperCase()} | Verdict: ${currentFlaw.asmeVerdict}`,
              ].join('\n');
              const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = `PAUT_7D_Dossier_${activeProject.jointCode}.txt`;
              link.click();
              URL.revokeObjectURL(url);
            }}
            className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold cursor-pointer flex items-center gap-1.5"
          >
            <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'تصدير ملف الفحص 7D (.txt)' : 'Export 7D Dossier (.txt)'}</span>
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1">
            <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'جهاز Evident OmniScan X4 (سلسلة Olympus OmniScan X3/X4 المتطورة)'
                : 'Evident OmniScan X4 / Olympus OmniScan X3 Flaw Detector'}
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-white">
            {isAr
              ? 'جهاز PAUT بجميع مفاتيحه (Evident OmniScan X4) + TFM/PCI + معايرة فلات وكيرف + 3D/4D/AR/7D'
              : 'Evident OmniScan X4 + Olympus OmniScan Series · S-Scan / TFM / PCI + 3D/4D/AR/7D'}
          </h3>
          <div className="flex flex-wrap items-center gap-1.5 mt-2 font-mono text-[10.5px]">
            {OMNISCAN_X4_TECHNOLOGIES.map((tech) => (
              <button
                key={tech.id}
                type="button"
                data-testid={`paut-hw-x4-mode-${tech.id}`}
                onClick={() => {
                  setX4TechId(tech.id);
                  if (tech.id === 'paut_escan') setScanLawMode('linear');
                  else setScanLawMode('sectorial');
                }}
                className={`px-2 py-1 rounded-md border cursor-pointer font-bold transition ${
                  x4TechId === tech.id
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {tech.shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSpecimenGeometry('flat')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              specimenGeometry === 'flat' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            {isAr ? 'عينة فلات (Flat)' : 'Flat Specimen'}
          </button>
          <button
            type="button"
            onClick={() => setSpecimenGeometry('curved')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              specimenGeometry === 'curved' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            {isAr ? 'عينة كيرف (Curved Pipe)' : 'Curved Pipe'}
          </button>

          <div
            className={`px-3 py-1.5 rounded-lg border font-mono text-xs font-bold flex items-center gap-1.5 ${
              currentFlaw.asmeVerdict === 'REJECT'
                ? 'bg-red-500/10 text-red-400 border-red-500/30'
                : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
            }`}
          >
            {currentFlaw.asmeVerdict === 'REJECT' ? <XCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
            <span>ASME: {currentFlaw.asmeVerdict}</span>
          </div>
        </div>
      </div>

      {/* Quick 4 Flaw Presets (Tested!) + Full 16-Defect Dropdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              { id: 'root_crack', ar: 'شرخ طولي بجذر اللحام (Root Crack)', en: 'Longitudinal Root Crack', sev: 'Critical Reject' },
              { id: 'lack_of_fusion', ar: 'نقص انصهار بالجدار الجانبي (Sidewall LOF)', en: 'Lack of Sidewall Fusion', sev: 'Major Reject' },
              { id: 'slag_inclusion', ar: 'شائبة خبث وسطية قصيرة (Slag < 6mm)', en: 'Isolated Slag Inclusion (< 6mm)', sev: 'Minor Acceptable' },
              { id: 'sound_weld', ar: 'لحام سليم خالٍ من العيوب (Sound Weld)', en: '100% Sound Weld Joint', sev: 'Full Pass' },
            ] as const
          ).map((item) => {
            const isSelected = activeFlawTarget === item.id;
            const btn = (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveFlawTarget(item.id);
                  setLogFeedbackMsg(null);
                  if (item.id !== 'sound_weld' && autoAlertOnDefectSelect) {
                    setIsToleranceModalOpen(true);
                  }
                }}
                className={`w-full h-full p-2.5 rounded-xl border text-start transition cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-950/60 border-cyan-400 text-white shadow-md'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-bold leading-snug">{isAr ? item.ar : item.en}</div>
                <div className="text-[10px] font-mono text-slate-500 mt-0.5">{item.sev}</div>
              </button>
            );
            return item.id === 'sound_weld' ? (
              <div key={item.id} className="flex flex-col items-stretch">
                {btn}
              </div>
            ) : (
              <DefectToleranceTooltip
                key={item.id}
                defectId={item.id}
                activeCode={selectedCode}
                thicknessMm={plateThicknessMm}
                language={language}
                position="bottom"
              >
                {btn}
              </DefectToleranceTooltip>
            );
          })}
        </div>

        <div className="lg:col-span-4 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 font-mono text-xs">
          <label className="block space-y-1">
            <span className="text-[10px] text-amber-400 font-bold flex items-center gap-1">
              <Layers className="w-3 h-3" />
              <span>{isAr ? 'أو اختر من كتالوج الـ 16 عيباً كاملاً:' : 'Or Load Any of All 16 Weld Defects:'}</span>
            </span>
            <select
              value={activeFlawTarget}
              onChange={(e) => {
                const nextTarget = e.target.value as PautFlawTarget;
                setActiveFlawTarget(nextTarget);
                if (nextTarget !== 'sound_weld' && autoAlertOnDefectSelect) {
                  setIsToleranceModalOpen(true);
                }
              }}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1.5 text-white text-[11px]"
            >
              <option value="sound_weld">{isAr ? 'لحام سليم 100% (Sound Weld)' : '100% Sound Weld'}</option>
              {ALL_WELD_DEFECTS_CATALOG.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.codeSymbol} · {isAr ? d.name.ar : d.name.en}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {activeFlawTarget !== 'sound_weld' && catalogMatch && (
        <DefectToleranceTriggerBar
          defectId={catalogMatch.id}
          activeCode={selectedCode}
          thicknessMm={plateThicknessMm}
          language={language}
          autoAlertOnSelect={autoAlertOnDefectSelect}
          onToggleAutoAlert={setAutoAlertOnDefectSelect}
          onOpenModal={() => setIsToleranceModalOpen(true)}
          compact
        />
      )}

      {/* =====================================================================
          UNIFIED REAL OLYMPUS OMNISCAN X3 INSTRUMENT CHASSIS
          (LIVE S/A/B/C SCANS + F1–F7 SETUP PAGES + S1–S4 SOFTKEYS + PHYSICAL KEYPAD)
         ===================================================================== */}
      <PautDevicePagesConsole
        language={language}
        activePage={activeDevicePage}
        onChangePage={setActiveDevicePage}
        activeParamSlot={activeParamSlot}
        onChangeParamSlot={setActiveParamSlot}
        liveWaveformsSlot={
          <div className="space-y-2 flex flex-col justify-between h-full">
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-mono text-slate-400">
              <span className="tabular-nums">
                {scanLawMode === 'sectorial' ? 'SECTORIAL S-SCAN' : 'LINEAR E-SCAN'} ({x4TechId.toUpperCase()}) · WD {wedgeDelayUs.toFixed(1)}µs · {isTcgCalibrated ? 'TCG ON' : 'TCG OFF'}
              </span>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsWeldOverlayVisible(!isWeldOverlayVisible)}
                  className={`px-2 py-0.5 rounded border cursor-pointer shrink-0 ${
                    isWeldOverlayVisible
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                      : 'bg-slate-900 text-slate-500 border-slate-800'
                  }`}
                >
                  {isAr ? 'شكل اللحام' : 'Weld Bevel'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSkipMirror(!showSkipMirror)}
                  className={`px-2 py-0.5 rounded border cursor-pointer shrink-0 ${
                    showSkipMirror
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 font-bold'
                      : 'bg-slate-900 text-slate-500 border-slate-800'
                  }`}
                >
                  {isAr ? 'انعكاس 1T/2T' : '1T/2T Mirror'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSizingCaliper(!showSizingCaliper)}
                  className={`px-2 py-0.5 rounded border cursor-pointer shrink-0 ${
                    showSizingCaliper
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold'
                      : 'bg-slate-900 text-slate-500 border-slate-800'
                  }`}
                >
                  Δh Calipers
                </button>
              </div>
            </div>

            {isWeldOverlayVisible && (
              <div className="flex flex-wrap items-center justify-between gap-1.5 px-2 py-1 rounded-lg bg-slate-950/90 border border-slate-800/90 text-[10px] font-mono">
                <div className="flex flex-wrap items-center gap-1">
                  <span className="text-slate-400 shrink-0">
                    {isAr ? 'وصلة اللحام بالتدريج:' : 'Groove:'}
                  </span>
                  {(
                    [
                      { id: 'single_v', ar: 'V مفردة', en: 'Single-V' },
                      { id: 'double_v', ar: 'X مزدوجة', en: 'Double-V' },
                      { id: 'j_groove', ar: 'أنابيب U/J', en: 'U/J-Bevel' },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setWeldGrooveType(g.id)}
                      className={`px-1.5 py-0.5 rounded border cursor-pointer shrink-0 ${
                        weldGrooveType === g.id
                          ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {isAr ? g.ar : g.en}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 tabular-nums">
                  <span className="text-slate-400 shrink-0">
                    {isAr ? 'شطف:' : 'Bevel:'}
                  </span>
                  {[25, 30, 37.5].map((ang) => (
                    <button
                      key={ang}
                      type="button"
                      onClick={() => setBevelAngleDeg(ang)}
                      className={`px-1.5 py-0.5 rounded border cursor-pointer shrink-0 ${
                        bevelAngleDeg === ang
                          ? 'bg-cyan-500/25 text-cyan-200 border-cyan-400/50 font-bold'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {ang}°
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Sectorial S-Scan with Multi-Leg Weld Bevel Overlay (Touch-to-Cursor Enabled) */}
            <canvas
              ref={sScanCanvasRef}
              width={600}
              height={280}
              data-testid="x4-sscan-touch-canvas"
              role="slider"
              tabIndex={0}
              aria-label={isAr ? 'شاشة S-Scan التفاعلية باللمس لضبط زاوية الشعاع وبوابة القياس' : 'Interactive S-Scan Touch Display to set Beam Angle and Gate A'}
              aria-valuemin={angleStartDeg}
              aria-valuemax={angleEndDeg}
              aria-valuenow={selectedAngleDeg}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                if (rect.width <= 0 || rect.height <= 0) return;
                const nx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
                const ny = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
                const nextAng = Math.round(angleStartDeg + nx * Math.max(5, angleEndDeg - angleStartDeg));
                setSelectedAngleDeg(Math.min(angleEndDeg, Math.max(angleStartDeg, nextAng)));
                const nextGateStart = Math.round(4 + ny * Math.max(12, plateThicknessMm * 1.4));
                setGateAStartMm(Math.min(55, Math.max(2, nextGateStart)));
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setSelectedAngleDeg((v) => Math.min(angleEndDeg, v + 1));
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setSelectedAngleDeg((v) => Math.max(angleStartDeg, v - 1));
                }
              }}
              className={`w-full ${layoutMode === 'sscan_large' ? 'h-72' : 'h-56'} rounded-lg bg-slate-950 border border-slate-800 select-none cursor-crosshair`}
            />

            {/* Synchronized A-Scan + Side B-Scan Row */}
            {layoutMode !== 'sscan_large' && (
              <div className={`grid ${layoutMode === 'abcs_quad' ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
                <canvas
                  ref={aScanCanvasRef}
                  width={280}
                  height={95}
                  className="w-full h-24 rounded-lg bg-slate-950 border border-slate-800 select-none"
                />
                {layoutMode === 'abcs_quad' && (
                  <canvas
                    ref={bScanCanvasRef}
                    width={280}
                    height={95}
                    className="w-full h-24 rounded-lg bg-slate-950 border border-slate-800 select-none"
                  />
                )}
              </div>
            )}

            {/* Encoded Top C-Scan Strip + Interactive Sizing Calipers U1/U2 */}
            <div className="space-y-1">
              <div className="flex justify-between text-[9.5px] font-mono text-slate-400 tabular-nums">
                <span>TOP C-SCAN PLANAR MAP (0..100mm)</span>
                <span className="text-cyan-400">ENC Y = {encoderYmm} mm</span>
              </div>
              <canvas
                ref={cScanCanvasRef}
                width={540}
                height={42}
                className="w-full h-10 rounded-lg bg-slate-950 border border-slate-800 select-none"
              />
              {showSizingCaliper && (
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center px-2 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[10px] font-mono tabular-nums">
                  <span className="sm:col-span-3 text-cyan-400 font-bold">
                    HEIGHT Δh: {measuredFlawHeightMm.toFixed(1)} mm
                  </span>
                  <input
                    type="range"
                    aria-label="Upper Caliper U1"
                    min="0"
                    max="22"
                    step="0.5"
                    value={caliperY1Mm}
                    onChange={(e) => setCaliperY1Mm(Number(e.target.value))}
                    className="sm:col-span-4 w-full accent-cyan-500 cursor-pointer"
                  />
                  <input
                    type="range"
                    aria-label="Lower Caliper U2"
                    min="0"
                    max="22"
                    step="0.5"
                    value={caliperY2Mm}
                    onChange={(e) => setCaliperY2Mm(Number(e.target.value))}
                    className="sm:col-span-5 w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              )}
            </div>
          </div>
        }
        gainDb={gainDb}
        onChangeGainDb={setGainDb}
        refGainDeltaDb={refGainDeltaDb}
        onToggleRefGain={() => setRefGainDeltaDb((v) => (v === 0 ? 6 : 0))}
        pulserVoltageV={pulserVoltageV}
        onChangePulserVoltageV={setPulserVoltageV}
        prfHz={prfHz}
        onChangePrfHz={setPrfHz}
        rectificationMode={rectificationMode}
        onChangeRectificationMode={setRectificationMode}
        rejectPct={rejectPct}
        onChangeRejectPct={setRejectPct}
        probeKitId={probeKitId}
        onSelectProbeKit={(id) => {
          const kit = PAUT_PROBE_KITS.find((k) => k.id === id) ?? PAUT_PROBE_KITS[0];
          setProbeKitId(kit.id);
          setApertureElements(kit.aperture);
          setWedgeDelayUs(kit.wedgeDelayUs);
        }}
        probeKits={PAUT_PROBE_KITS}
        plateThicknessMm={plateThicknessMm}
        onChangePlateThicknessMm={setPlateThicknessMm}
        materialVelocityMs={materialVelocityMs}
        onChangeMaterialVelocityMs={setMaterialVelocityMs}
        probeIndexOffsetMm={probeIndexOffsetMm}
        onChangeProbeIndexOffsetMm={setProbeIndexOffsetMm}
        attenuationDbPerMm={attenuationDbPerMm}
        onChangeAttenuationDbPerMm={setAttenuationDbPerMm}
        scanLawMode={scanLawMode}
        onChangeScanLawMode={setScanLawMode}
        waveMode={waveMode}
        onChangeWaveMode={setWaveMode}
        angleStartDeg={angleStartDeg}
        onChangeAngleStartDeg={setAngleStartDeg}
        angleEndDeg={angleEndDeg}
        onChangeAngleEndDeg={setAngleEndDeg}
        selectedAngleDeg={selectedAngleDeg}
        onChangeSelectedAngleDeg={setSelectedAngleDeg}
        apertureElements={apertureElements}
        onChangeApertureElements={setApertureElements}
        startElement={startElement}
        onChangeStartElement={setStartElement}
        focusType={focusType}
        onChangeFocusType={setFocusType}
        focalDepthMm={focalDepthMm}
        onChangeFocalDepthMm={setFocalDepthMm}
        gateAStartMm={gateAStartMm}
        onChangeGateAStartMm={setGateAStartMm}
        gateAWidthMm={gateAWidthMm}
        onChangeGateAWidthMm={setGateAWidthMm}
        gateAThresholdPct={gateAThresholdPct}
        onChangeGateAThresholdPct={setGateAThresholdPct}
        gateBStartMm={gateBStartMm}
        onChangeGateBStartMm={setGateBStartMm}
        gateBThresholdPct={gateBThresholdPct}
        onChangeGateBThresholdPct={setGateBThresholdPct}
        gateACrossing={gateACrossing}
        peakAmplitudePct={livePeakAmplitudePct}
        calWedgeDone={calWedgeDone}
        onRunWedgeCal={() => {
          setWedgeDelayUs(activeProbeKit.wedgeDelayUs);
          setCalWedgeDone(true);
        }}
        wedgeDelayUs={wedgeDelayUs}
        onChangeWedgeDelayUs={setWedgeDelayUs}
        calVelDone={calVelDone}
        onRunVelCal={() => {
          setMaterialVelocityMs(waveMode === 'longitudinal' ? 5920 : 3240);
          setCalVelDone(true);
        }}
        isTcgCalibrated={isTcgCalibrated}
        onRunTcgCal={() => {
          setIsTcgCalibrated(true);
          setCalTcgPointsDone(true);
        }}
        calEncoderDone={calEncoderDone}
        onRunEncoderCal={() => setCalEncoderDone(true)}
        specimenGeometry={specimenGeometry}
        onChangeSpecimenGeometry={setSpecimenGeometry}
        pipeOdMm={pipeOdMm}
        onChangePipeOdMm={setPipeOdMm}
        weldGrooveType={weldGrooveType}
        onChangeWeldGrooveType={setWeldGrooveType}
        bevelAngleDeg={bevelAngleDeg}
        onChangeBevelAngleDeg={setBevelAngleDeg}
        isWeldOverlayVisible={isWeldOverlayVisible}
        onToggleWeldOverlay={() => setIsWeldOverlayVisible((v) => !v)}
        showSkipMirror={showSkipMirror}
        onToggleSkipMirror={() => setShowSkipMirror((v) => !v)}
        layoutMode={layoutMode}
        onChangeLayoutMode={setLayoutMode}
        colorPalette={colorPalette}
        onChangeColorPalette={setColorPalette}
        isFrozen={isFrozen}
        onToggleFreeze={() => setIsFrozen((v) => !v)}
        peakMemoryHold={peakMemoryHold}
        onTogglePeakMemory={() => setPeakMemoryHold((v) => !v)}
        encoderYmm={encoderYmm}
        onChangeEncoderYmm={setEncoderYmm}
        fineStepMode={fineStepMode}
        onToggleFineStepMode={() => setFineStepMode((v) => !v)}
        onStepActiveDial={handleStepActiveDial}
        onTriggerEnterAction={handleTriggerEnterAction}
        onSaveSnapshot={handleLogPautInspection}
        onResetHardware={handleResetHardware}
        x4TechId={x4TechId}
        onChangeX4TechId={setX4TechId}
        x4WaveSet={x4WaveSet}
        onChangeX4WaveSet={setX4WaveSet}
        sparseFiringEnabled={sparseFiringEnabled}
        onToggleSparseFiring={() => setSparseFiringEnabled((v) => !v)}
        wedgeContour={wedgeContour}
        onChangeWedgeContour={setWedgeContour}
        curvedCompensationOn={curvedCompensationOn}
        onSetCurvedCompensation={setCurvedCompensationOn}
        calAcgDone={calAcgDone}
        onRunAcgCal={() => setCalAcgDone(true)}
        activeFlawTarget={activeFlawTarget}
        activeFlawLabel={isAr ? currentFlaw.name.ar : currentFlaw.name.en}
        couplantApplied={couplantApplied}
        onToggleCouplant={() => setCouplantApplied((v) => !v)}
        selectedCode={selectedCode}
        onSelectCode={setSelectedCode}
        traineeVerdict={traineeVerdictChoice}
        onChangeTraineeVerdict={setTraineeVerdictChoice}
        probeKitLabel={activeProbeKit.label}
        activeWedgeId={activeWedgeId}
        onOpenWedgesHub={() => setX4WorkspaceMode('youtube_wedges_guide')}
      />

      {/* =====================================================================
          SYNCHRONIZED WORKPIECE SPECIMEN CROSS-SECTION + CODE VERDICT EVALUATION
         ===================================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
        <div className="xl:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'محاكي العمل المدمج وكوم الأشعة الطوري الممركز:'
                  : 'Live PAUT Specimen & Focused Beam Cone:'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setShowPhasedCone(!showPhasedCone)}
              className={`px-2.5 py-0.5 rounded border font-mono text-[10px] cursor-pointer ${
                showPhasedCone ? 'bg-amber-500/25 text-amber-300 border-amber-500/50 font-bold' : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
            >
              {isAr ? 'كوم الأشعة البؤري' : 'Focal Cone'}
            </button>
          </div>

          <canvas
            ref={workSimCanvasRef}
            width={440}
            height={235}
            onMouseDown={(e) => {
              setIsDraggingWorkProbe(true);
              handleWorkCanvasPointer(e.clientX);
            }}
            onMouseMove={(e) => {
              if (isDraggingWorkProbe) handleWorkCanvasPointer(e.clientX);
            }}
            onMouseUp={() => setIsDraggingWorkProbe(false)}
            onMouseLeave={() => setIsDraggingWorkProbe(false)}
            className="w-full h-56 rounded-xl bg-slate-950 border border-slate-800 cursor-ew-resize select-none"
          />

          <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5 font-mono text-[10px]">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-pressed={waveMode === 'longitudinal'}
                  onClick={() => setWaveMode('longitudinal')}
                  className={`px-2 py-0.5 rounded border cursor-pointer font-bold ${
                    waveMode === 'longitudinal'
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  {isAr ? 'طولية ⇄' : 'L-Wave ⇄'}
                </button>
                <button
                  type="button"
                  aria-pressed={waveMode === 'shear'}
                  onClick={() => setWaveMode('shear')}
                  className={`px-2 py-0.5 rounded border cursor-pointer font-bold ${
                    waveMode === 'shear'
                      ? 'bg-cyan-600 text-white border-cyan-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  {isAr ? 'مستعرضة ⇅' : 'S-Wave ⇅'}
                </button>
              </div>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: 'auto', ar: 'تلقائي', en: 'Auto' },
                    { id: 'full', ar: 'كلي', en: 'Full' },
                    { id: 'partial', ar: 'جزئي', en: 'Partial' },
                  ] as const
                ).map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    aria-pressed={reflectionRegime === reg.id}
                    onClick={() => setReflectionRegime(reg.id)}
                    className={`px-1.5 py-0.5 rounded border cursor-pointer ${
                      reflectionRegime === reg.id
                        ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {isAr ? reg.ar : reg.en}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[9.5px] tabular-nums text-slate-300">
              <span className="text-sky-300">TX ▶ {pautReflectionBreakdown.incidentPct}%</span>
              <span className="text-emerald-300">ECHO ◀ {pautReflectionBreakdown.reflectedToProbePct}%</span>
              <span className="text-amber-300">OFF-AXIS ↗ {pautReflectionBreakdown.reflectedOffAxisPct}%</span>
              <span className={pautReflectionBreakdown.shadowZoneActive ? 'text-rose-300 font-bold' : 'text-cyan-300'}>
                {pautReflectionBreakdown.shadowZoneActive
                  ? isAr
                    ? 'ظل صوتي 0%'
                    : 'SHADOW 0%'
                  : `PASS ▶ ${pautReflectionBreakdown.transmittedBypassPct}%`}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div>
              <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                <span>{isAr ? 'مسافة الويدج X:' : 'Index Offset X:'}</span>
                <span className="text-cyan-400 font-bold tabular-nums">{probeIndexOffsetMm} mm</span>
              </div>
              <input
                type="range"
                aria-label="Probe Index Offset X"
                min="18"
                max="58"
                value={probeIndexOffsetMm}
                onChange={(e) => setProbeIndexOffsetMm(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>
            <div>
              <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                <span>{isAr ? 'عجلة الترميز Encoder Y:' : 'Wheel Encoder Y:'}</span>
                <span className="text-amber-400 font-bold tabular-nums">{encoderYmm} mm</span>
              </div>
              <input
                type="range"
                aria-label="Wheel Encoder Y"
                min="10"
                max="90"
                value={encoderYmm}
                onChange={(e) => setEncoderYmm(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          {specimenGeometry === 'curved' && (
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] bg-slate-950 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">{isAr ? 'قطر الأنبوب الخارجي OD:' : 'Curved Pipe OD:'}</span>
              <div className="flex gap-1">
                {[114, 219, 324].map((od) => (
                  <button
                    key={od}
                    type="button"
                    onClick={() => setPipeOdMm(od)}
                    className={`px-2 py-0.5 rounded border cursor-pointer ${
                      pipeOdMm === od ? 'bg-emerald-600 text-white border-emerald-400 font-bold' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {od}mm
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="xl:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 flex flex-col justify-between space-y-3">
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs flex-1 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-slate-800 font-mono text-[10.5px] tabular-nums">
                <span className="text-purple-300 font-bold">
                  {isAr
                    ? `المجال القريب للمصفوفة (${apertureElements}E): N = A²/4λ = ${coneMetrics.nearFieldLengthMm.toFixed(1)}مم`
                    : `PAUT Array Near Field (${apertureElements}E): N = A²/4λ = ${coneMetrics.nearFieldLengthMm.toFixed(1)}mm`}
                </span>
                <span className="text-amber-300">
                  {isAr ? `البؤرة F=${focalDepthMm}مم ≤ N` : `Focus F=${focalDepthMm}mm`}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1 font-mono text-[9.5px]">
                {INSPECTION_CODES_META.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCode(c.id)}
                    className={`px-1.5 py-0.5 rounded border cursor-pointer ${
                      selectedCode === c.id
                        ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                ))}
              </div>

              {activeDefectTolerance && (
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tabular-nums bg-slate-900/80 px-2.5 py-1.5 rounded-lg border border-slate-800">
                  <span className="text-slate-400">{isAr ? 'سماحية الكود لهذا العيب:' : 'Code Tolerance:'}</span>
                  <span className={`font-bold ${activeDefectTolerance.isZeroTolerance ? 'text-rose-400' : 'text-emerald-300'}`}>
                    {activeDefectTolerance.toleranceBadge[language]}
                  </span>
                </div>
              )}

              <div className="text-cyan-400 font-bold flex items-center gap-1.5 font-mono text-[11px]">
                <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تحليل البصمة الصوتية:' : 'Acoustic Signature Analysis:'}</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{currentFlaw.reason[language]}</p>
            </div>

            <div className="space-y-2">
              <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 font-mono">
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setTraineeVerdictChoice('ACCEPT')}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold border cursor-pointer ${
                      traineeVerdictChoice === 'ACCEPT' ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    ACCEPT
                  </button>
                  <button
                    type="button"
                    onClick={() => setTraineeVerdictChoice('REJECT')}
                    className={`px-2.5 py-1 rounded text-[10px] font-bold border cursor-pointer ${
                      traineeVerdictChoice === 'REJECT' ? 'bg-rose-600 text-white border-rose-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    REJECT
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleLogPautInspection}
                  className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] cursor-pointer flex items-center gap-1.5"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'تسجيل نتيجة PAUT بالتدريب' : 'Log PAUT Result'}</span>
                </button>
              </div>

              {logFeedbackMsg && (
                <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{logFeedbackMsg}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          IN-METAL ACOUSTIC SCENARIOS + SMART CALIBRATION ADVISOR
         ===================================================================== */}
      <PautCalibrationAdvisorPanel
        language={language}
        activeScenarioId={activeMetalScenarioId}
        onSelectScenario={handleSelectMetalScenario}
        advisorResult={advisorResult}
        onApplyTipFix={handleApplyAdvisorFix}
        onApplyAllOptimal={() => handleApplyAdvisorFix('fix_all')}
      />

      {/* =====================================================================
          INTERACTIVE 3D / 4D / AR SPATIAL STAGE + 7D PROJECT LIFECYCLE MATRIX
         ===================================================================== */}
      <PautThreeScene
        language={language}
        stageMode={workflowStage === 'setup_cal' ? 'calibration' : 'inspection'}
        dimensionMode={dimensionMode}
        onChangeDimensionMode={setDimensionMode}
        specimenGeometry={specimenGeometry}
        weldGrooveType={weldGrooveType}
        plateThicknessMm={plateThicknessMm}
        probeIndexOffsetMm={probeIndexOffsetMm}
        encoderYmm={encoderYmm}
        selectedAngleDeg={selectedAngleDeg}
        apertureElements={apertureElements}
        focalDepthMm={focalDepthMm}
        showSkipMirror={showSkipMirror}
        xrayWeldMode={xrayWeldMode}
        onToggleXrayWeld={() => setXrayWeldMode((v) => !v)}
        arHudVisible={arHudVisible}
        onToggleArHud={() => setArHudVisible((v) => !v)}
        time4dProgress01={time4dProgress01}
        is4dPlaying={is4dPlaying}
        onToggle4dPlay={() => setIs4dPlaying((v) => !v)}
        onChangeTime4d={(val) => {
          setIs4dPlaying(false);
          setTime4dProgress01(val);
        }}
        flaw={
          activeFlawTarget === 'sound_weld'
            ? null
            : {
                id: currentFlaw.id,
                nameAr: currentFlaw.name.ar,
                nameEn: currentFlaw.name.en,
                depthMm: currentFlaw.depthMm,
                heightMm: currentFlaw.heightMm,
                lengthMm: currentFlaw.lengthMm,
                offsetXMm: currentFlaw.offsetXMm,
                verdict: currentFlaw.asmeVerdict,
                isHit: isPautFlawHit,
              }
        }
      />

      {/* 7D Project Lifecycle Integration Matrix */}
      <div
        data-testid="paut-7d-matrix-panel"
        className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'منظومة الأبعاد السبعة للمشروع (1D → 7D PAUT Engineering Immersion)'
                : '7D PAUT Engineering Project Lifecycle Integration'}
            </span>
          </div>
          <span className="text-[11px] font-mono text-cyan-300">
            {activeProject.jointCode} · {activeProbeKit.label}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-2 font-mono text-[10.5px]">
          {[
            {
              dim: '1D',
              titleAr: 'إشارة A-Scan',
              titleEn: '1D A-Scan RF',
              val: `Echo ${pautReflectionBreakdown.reflectedToProbePct}%`,
              tone: 'text-emerald-300 border-emerald-500/30',
            },
            {
              dim: '2D',
              titleAr: 'مقطع S/B/C',
              titleEn: '2D S/B/C Maps',
              val: `${selectedAngleDeg}° · L${pautProj?.leg ?? 1}`,
              tone: 'text-amber-300 border-amber-500/30',
            },
            {
              dim: '3D',
              titleAr: 'المجسم 3D',
              titleEn: '3D Weld & Probe',
              val: `${specimenGeometry.toUpperCase()} · ${weldGrooveType}`,
              tone: 'text-cyan-300 border-cyan-500/30',
            },
            {
              dim: '4D',
              titleAr: 'زمن الموجات 4D',
              titleEn: '4D Waveflight',
              val: `t=${(time4dProgress01 * 12.4).toFixed(1)}µs`,
              tone: 'text-sky-300 border-sky-500/30',
            },
            {
              dim: '5D AR',
              titleAr: 'الواقع المعزز AR',
              titleEn: 'AR Field HUD',
              val: arHudVisible ? 'HOLOGRAM ON' : 'HOLOGRAM OFF',
              tone: 'text-teal-300 border-teal-500/30',
            },
            {
              dim: '6D',
              titleAr: 'الكود والسلامة',
              titleEn: 'Code Compliance',
              val: `${selectedCode.toUpperCase()} ${currentFlaw.asmeVerdict}`,
              tone: 'text-purple-300 border-purple-500/30',
            },
            {
              dim: '7D',
              titleAr: 'تتبع المشروع',
              titleEn: '7D Asset Twin',
              val: `Cal ${calibrationStepsCompleted}/4 · Δh ${measuredFlawHeightMm.toFixed(1)}mm`,
              tone: 'text-rose-300 border-rose-500/30',
            },
          ].map((card) => (
            <div key={card.dim} className={`rounded-xl border bg-slate-950 p-2.5 space-y-1 ${card.tone}`}>
              <div className="flex items-center justify-between font-black">
                <span>{card.dim}</span>
                <Box className="w-3 h-3 shrink-0" aria-hidden="true" />
              </div>
              <div className="text-slate-200 font-bold">{isAr ? card.titleAr : card.titleEn}</div>
              <div className="text-[10px] text-slate-400 tabular-nums">{card.val}</div>
            </div>
          ))}
        </div>
      </div>

      {activeFlawTarget !== 'sound_weld' && catalogMatch && (
        <DefectToleranceModal
          isOpen={isToleranceModalOpen}
          onClose={() => setIsToleranceModalOpen(false)}
          defectId={catalogMatch.id}
          activeCode={selectedCode}
          onSelectCode={setSelectedCode}
          thicknessMm={plateThicknessMm}
          measuredDimensions={{
            lengthMm: currentFlaw.lengthMm,
            heightMm: currentFlaw.heightMm,
          }}
          language={language}
          autoAlertOnSelect={autoAlertOnDefectSelect}
          onToggleAutoAlert={setAutoAlertOnDefectSelect}
        />
      )}
        </>
      )}
    </div>
  );
};
