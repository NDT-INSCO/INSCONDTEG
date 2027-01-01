import React, { useState, useEffect, useRef, useCallback } from 'react';
import { clickable, clickableRow } from '../../../utils/a11y';
import { Language } from '../../../types';
import { VirtualSignaturePad } from './VirtualSignaturePad';
import { DacCalibrationBuilder } from './DacCalibrationBuilder';
import { V1V2CalibrationLab } from './V1V2CalibrationLab';
import { BeamConeAndDefectExplorer } from './BeamConeAndDefectExplorer';
import {
  WeldFlaw3DOrientationViewer,
  WeldFlawOrientationTelemetry,
  WeldFlawSnapshotPayload,
} from './WeldFlaw3DOrientationViewer';
import {
  WeldVolumetricSnapshot,
  clearVolumetricSnapshots,
  deleteVolumetricSnapshot,
  loadVolumetricSnapshots,
  saveVolumetricSnapshot,
} from '../../../utils/weldVolumetricSnapshotsStore';
import { NdtAudioControlChip } from './NdtAudioControlChip';
import {
  playCalibrationClick,
  playCalibrationSuccessPing,
  playDefectDetectedPing,
} from '../../../utils/ndtAudioFeedback';
import {
  DefectToleranceModal,
  DefectToleranceTooltip,
  DefectToleranceTriggerBar,
} from './DefectToleranceAlertSystem';
import { generateWeldInspectionPdf } from '../../../utils/weldInspectionPdfGenerator';
import {
  ALL_WELD_DEFECTS_CATALOG,
  ComprehensiveDefectSpec,
  DefectFamily,
  ExtendedWeldFlawId,
  INSPECTION_CODES_META,
  UltrasonicReflectionRegime,
  UltrasonicWaveMode,
  computeRayReflectionBreakdown,
  computeUltrasonicBeamCone,
  drawComprehensiveDefectMorphology,
  drawUltrasonicBeamCone2D,
  getAllDefectsCodeToleranceSchedule,
  getDefectCodeTolerance,
} from '../../../data/utWeldDefectsCatalog';
import { gradeAndRecordWorkshopAttempt } from '../../../utils/workshopTrainingResultsStore';
import {
  renderModernPautSectorialScan,
  WeldGrooveType,
} from '../../../utils/pautWeldOverlayRenderer';
import { computeEchoDecaySample } from '../../../utils/defectSizingExport';
import {
  Activity,
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  Crosshair,
  Download,
  Eye,
  FileCheck,
  FileText,
  Info,
  Layers,
  Pause,
  Play,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Target,
  Trash2,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';

interface ComprehensiveWeldUtSimulatorProps {
  language: Language;
}

export type InspectionCode = 'asme_viii' | 'asme_b31_3' | 'aws_d1_1' | 'api_1104' | 'iso_11666';
export type SpecimenGeometry = 'flat' | 'curved';
export type InstrumentMode = 'ut' | 'paut';
export type WeldFlawType = ExtendedWeldFlawId;

export const ComprehensiveWeldUtSimulator: React.FC<ComprehensiveWeldUtSimulatorProps> = ({ language }) => {
  const isAr = language === 'ar';

  // --- Active Workshop Step ---
  const [activeStep, setActiveStep] = useState<
    'scan_inspect' | 'calibration' | 'code_eval' | 'report' | 'beam_cone_atlas'
  >('scan_inspect');

  // --- Instrument Mode (UT Conventional vs PAUT Phased Array) & Specimen Geometry (Flat vs Curved Pipe) ---
  const [instrumentMode, setInstrumentMode] = useState<InstrumentMode>('ut');
  const [specimenGeometry, setSpecimenGeometry] = useState<SpecimenGeometry>('flat');
  const [pipeOuterDiameterMm, setPipeOuterDiameterMm] = useState<number>(219); // 8" NPS standard pipe OD (114, 168, 219, 324)

  // --- Weld Joint & Complete 16-Defect Catalog Parameters ---
  const [plateThicknessMm, setPlateThicknessMm] = useState<number>(25); // 15, 20, 25, 30 mm
  const [capWidthMm] = useState<number>(18);
  const [defectFamilyFilter, setDefectFamilyFilter] = useState<'all' | DefectFamily>('all');
  const [selectedFlawId, setSelectedFlawId] = useState<WeldFlawType>('root_crack');
  const currentFlaw: ComprehensiveDefectSpec =
    ALL_WELD_DEFECTS_CATALOG.find((f) => f.id === selectedFlawId) || ALL_WELD_DEFECTS_CATALOG[0];
  const filteredFlaws =
    defectFamilyFilter === 'all'
      ? ALL_WELD_DEFECTS_CATALOG
      : ALL_WELD_DEFECTS_CATALOG.filter((f) => f.family === defectFamilyFilter);
  const baseFlawNominalDepthMm = Number((currentFlaw.nominalDepthRatio * plateThicknessMm).toFixed(1));

  // --- Beam Cone ("كوم الأشعة"), Wave Mode & Reflection Regime Live Controls ---
  const [showBeamConeOverlay, setShowBeamConeOverlay] = useState<boolean>(true);
  const [showNearFieldAndWavefronts, setShowNearFieldAndWavefronts] = useState<boolean>(true);
  const [waveMode, setWaveMode] = useState<UltrasonicWaveMode>('shear');
  const [reflectionRegime, setReflectionRegime] = useState<UltrasonicReflectionRegime>('auto');
  const [crystalDiameterMm, setCrystalDiameterMm] = useState<number>(10);
  const [wedgeTravelMm, setWedgeTravelMm] = useState<number>(10);
  const [showQuickToleranceMatrix, setShowQuickToleranceMatrix] = useState<boolean>(false);
  const [isToleranceModalOpen, setIsToleranceModalOpen] = useState<boolean>(false);
  const [autoAlertOnDefectSelect, setAutoAlertOnDefectSelect] = useState<boolean>(true);

  // --- Trainee Verdict & Training Results Log Feedback ---
  const [traineeDisposition, setTraineeDisposition] = useState<'REJECT' | 'ACCEPT'>('REJECT');
  const [lastLoggedScoreToast, setLastLoggedScoreToast] = useState<string | null>(null);

  // --- Probe Scanning Position (X Standoff + Y Weld Axis + Auto Raster) ---
  const [probeIndexXmm, setProbeIndexXmm] = useState<number>(42); // Standoff from weld center (10..80 mm)
  const [probeSeamYmm, setProbeSeamYmm] = useState<number>(50); // Position along weld seam (0..100 mm)
  const [isAutoScanning, setIsAutoScanning] = useState<boolean>(false);
  const [isDraggingProbe, setIsDraggingProbe] = useState<boolean>(false);

  // --- Complete Conventional UT Hardware Parameters ---
  const [probeAngleDeg, setProbeAngleDeg] = useState<number>(60); // 0, 45, 60, 70°
  const [probeFrequencyMhz, setProbeFrequencyMhz] = useState<number>(4.0); // 2.0, 4.0, 5.0 MHz
  const [velocityMs, setVelocityMs] = useState<number>(3240); // Shear 3240 m/s, Long 5920 m/s
  const [zeroDelayUs, setZeroDelayUs] = useState<number>(1.25); // Probe/wedge zero delay (µs)
  const [gainDb, setGainDb] = useState<number>(48.0); // Receiver Gain (dB)
  const [rangeMm, setRangeMm] = useState<number>(100); // Timebase range (50..250 mm)
  const [displayDelayMm, setDisplayDelayMm] = useState<number>(0); // Display delay (0..50 mm)
  const [rectification, setRectification] = useState<'full' | 'positive' | 'negative' | 'rf'>('full');
  const [damping, setDamping] = useState<'50_ohm' | '500_ohm'>('50_ohm');
  const [pulserVoltageV, setPulserVoltageV] = useState<100 | 200 | 400>(200);
  const [bandpassFilter, setBandpassFilter] = useState<'broadband' | '2mhz' | '4mhz' | '5mhz'>('broadband');
  const [prfHz, setPrfHz] = useState<100 | 250 | 500 | 1000>(500);
  const [rejectPct, setRejectPct] = useState<number>(0); // 0..30% linear reject

  // --- Dual Gates, Peak Envelope & Freeze ---
  const [activeGateEdit, setActiveGateEdit] = useState<'A' | 'B'>('A');
  const [gateAStartMm, setGateAStartMm] = useState<number>(35);
  const [gateAWidthMm, setGateAWidthMm] = useState<number>(40);
  const [gateAThresholdPct, setGateAThresholdPct] = useState<number>(40);
  const [gateBStartMm, setGateBStartMm] = useState<number>(75);
  const [gateBWidthMm, setGateBWidthMm] = useState<number>(25);
  const [gateBThresholdPct, setGateBThresholdPct] = useState<number>(30);
  const [isFrozen, setIsFrozen] = useState<boolean>(false);
  const [isPeakHoldActive, setIsPeakHoldActive] = useState<boolean>(false);
  const [peakEnvelope, setPeakEnvelope] = useState<number[]>([]);
  const [isAlarmMuted, setIsAlarmMuted] = useState<boolean>(false);
  const [isScanningGainActive, setIsScanningGainActive] = useState<boolean>(false); // +6 dB scan

  // --- DAC / TCG Curve State ---
  const [isDacEnabled, setIsDacEnabled] = useState<boolean>(true);
  const [dacPoints, setDacPoints] = useState<Array<{ soundPathMm: number; amplitudePct: number }>>([
    { soundPathMm: 22, amplitudePct: 80 },
    { soundPathMm: 48, amplitudePct: 62 },
    { soundPathMm: 78, amplitudePct: 44 },
  ]);

  // --- Complete PAUT Hardware & Focal Law Parameters ---
  const [pautApertureElements, setPautApertureElements] = useState<16 | 32 | 64>(32);
  const [pautStartElement, setPautStartElement] = useState<number>(1);
  const [pautElementPitchMm, setPautElementPitchMm] = useState<number>(0.6);
  const [pautSweepMode, setPautSweepMode] = useState<'sectorial' | 'linear'>('sectorial');
  const [pautMinAngleDeg] = useState<number>(35);
  const [pautMaxAngleDeg] = useState<number>(75);
  const [pautCursorAngleDeg, setPautCursorAngleDeg] = useState<number>(60);
  const [pautFocalDepthMm, setPautFocalDepthMm] = useState<number>(20);
  const [pautTcgEqualized, setPautTcgEqualized] = useState<boolean>(true);
  const [pautWeldOverlayVisible, setPautWeldOverlayVisible] = useState<boolean>(true);
  const [pautShowSkipMirror, setPautShowSkipMirror] = useState<boolean>(true);
  const [pautGrooveType, setPautGrooveType] = useState<WeldGrooveType>('single_v');
  const [pautBevelAngleDeg, setPautBevelAngleDeg] = useState<number>(30);
  const [caliperU1Mm, setCaliperU1Mm] = useState<number>(21.0);
  const [caliperU2Mm, setCaliperU2Mm] = useState<number>(24.5);

  // --- Interactive Calibration Training Simulator State ---
  const [activeCalBlock, setActiveCalBlock] = useState<'asme_basic' | 'iiw_v1' | 'iiw_v2' | 'curved_pipe_block'>('iiw_v1');
  const [calTargetSpot, setCalTargetSpot] = useState<'r100_arc' | 'thk_25' | 'sdh_angle' | 'sdh_dac_1' | 'sdh_dac_2' | 'sdh_dac_3'>('r100_arc');
  const [calCompletedSteps, setCalCompletedSteps] = useState<number[]>([1]);
  const [isAutoCalDone, setIsAutoCalDone] = useState<boolean>(false);

  // --- Interactive Flaw Sizing (-6 dB Drop Length & Height) & Code Evaluation ---
  const [selectedCode, setSelectedCode] = useState<InspectionCode>('asme_viii');
  const [drop6dBY1, setDrop6dBY1] = useState<number | null>(null);
  const [drop6dBY2, setDrop6dBY2] = useState<number | null>(null);
  const [measuredFlawLengthMm, setMeasuredFlawLengthMm] = useState<number>(14.0);
  const [measuredFlawHeightMm, setMeasuredFlawHeightMm] = useState<number>(3.5);

  // --- PDF Report & Virtual Signature State ---
  const [inspectorName, setInspectorName] = useState<string>('Eng. Ahmed M.');
  const [inspectorLevel, setInspectorLevel] = useState<'Level II' | 'Level III'>('Level II');
  const [inspectorCertNumber, setInspectorCertNumber] = useState<string>('UT-PAUT-20419');
  const [clientName, setClientName] = useState<string>('Egyptian Refining Co. (ERC)');
  const [weldJointId, setWeldJointId] = useState<string>('WJ-104-CS-25MM');
  const [signatureDataUrl, setSignatureDataUrl] = useState<string | null>(null);
  const [pdfDownloadSuccess, setPdfDownloadSuccess] = useState<boolean>(false);

  // --- 3D Flaw Orientation Telemetry, Volumetric Snapshots & Guided Exam Scenarios ---
  const [flawOrientTelemetry, setFlawOrientTelemetry] =
    useState<WeldFlawOrientationTelemetry | null>(null);
  const [savedSnapshots, setSavedSnapshots] = useState<WeldVolumetricSnapshot[]>(() =>
    loadVolumetricSnapshots()
  );
  const [activeExamScenarioId, setActiveExamScenarioId] = useState<string | null>(null);
  const [examScenarioResult, setExamScenarioResult] = useState<{
    score: number;
    passed: boolean;
    checks: Array<{ label: string; ok: boolean }>;
  } | null>(null);

  const [syncedDepthMm, setSyncedDepthMm] = useState<number | null>(null);
  const [depthSyncEnabled, setDepthSyncEnabled] = useState<boolean>(true);
  const [depthSyncSource, setDepthSyncSource] = useState<'idle' | '3d' | 'scan'>('idle');

  const flawNominalDepthMm =
    depthSyncEnabled && syncedDepthMm !== null
      ? Math.max(1, Math.min(plateThicknessMm - 0.5, syncedDepthMm))
      : depthSyncEnabled &&
        flawOrientTelemetry?.userAdjustedDepth &&
        typeof flawOrientTelemetry.depthMm === 'number'
      ? Math.max(1, Math.min(plateThicknessMm - 0.5, flawOrientTelemetry.depthMm))
      : baseFlawNominalDepthMm;

  const handleDepthSyncFrom3D = useCallback(
    (nextDepthMm: number | null) => {
      if (nextDepthMm === null) {
        setSyncedDepthMm(null);
        setDepthSyncSource('idle');
        const dNom = Number((currentFlaw.nominalDepthRatio * plateThicknessMm).toFixed(1));
        setCaliperU1Mm(Math.max(0, Number((dNom - currentFlaw.heightMm).toFixed(1))));
        setCaliperU2Mm(dNom);
        return;
      }
      if (!depthSyncEnabled) return;
      const maxD = Math.max(2, Number((plateThicknessMm - 0.5).toFixed(1)));
      const clamped = Math.max(1, Math.min(maxD, Number(nextDepthMm.toFixed(1))));
      setSyncedDepthMm(clamped);
      setDepthSyncSource('3d');
      setPautFocalDepthMm(Math.max(5, Math.min(50, Math.round(clamped))));
      const halfH = Math.max(0.5, effectiveHalfCaliperRef.current);
      setCaliperU1Mm(Math.max(0, Number((clamped - halfH).toFixed(1))));
      setCaliperU2Mm(Math.min(plateThicknessMm, Number((clamped + halfH).toFixed(1))));
    },
    [depthSyncEnabled, plateThicknessMm, currentFlaw.nominalDepthRatio, currentFlaw.heightMm]
  );

  const handleDepthSyncFromScan = useCallback(
    (nextDepthMm: number | null) => {
      if (nextDepthMm === null) {
        setSyncedDepthMm(null);
        setDepthSyncSource('idle');
        const dNom = Number((currentFlaw.nominalDepthRatio * plateThicknessMm).toFixed(1));
        setCaliperU1Mm(Math.max(0, Number((dNom - currentFlaw.heightMm).toFixed(1))));
        setCaliperU2Mm(dNom);
        return;
      }
      const maxD = Math.max(2, Number((plateThicknessMm - 0.5).toFixed(1)));
      const clamped = Math.max(1, Math.min(maxD, Number(nextDepthMm.toFixed(1))));
      setSyncedDepthMm(clamped);
      setDepthSyncSource('scan');
      setPautFocalDepthMm(Math.max(5, Math.min(50, Math.round(clamped))));
    },
    [plateThicknessMm, currentFlaw.nominalDepthRatio, currentFlaw.heightMm]
  );

  const effectiveHalfCaliperRef = useRef<number>(Math.max(0.5, currentFlaw.heightMm / 2));
  useEffect(() => {
    effectiveHalfCaliperRef.current = Math.max(0.5, currentFlaw.heightMm / 2);
  }, [currentFlaw.heightMm]);

  const handleOrientationChange = useCallback((next: WeldFlawOrientationTelemetry) => {
    setFlawOrientTelemetry((prev) => {
      if (
        prev &&
        prev.tiltDeg === next.tiltDeg &&
        prev.yawDeg === next.yawDeg &&
        prev.widthMm === next.widthMm &&
        prev.volumeMm3 === next.volumeMm3 &&
        prev.eqSphereDiaMm === next.eqSphereDiaMm &&
        prev.remainingLigamentMm === next.remainingLigamentMm &&
        prev.incidenceAngleDeg === next.incidenceAngleDeg &&
        prev.reflectionEfficiencyPct === next.reflectionEfficiencyPct &&
        prev.userAdjusted === next.userAdjusted &&
        prev.depthMm === next.depthMm &&
        prev.attenuationDb === next.attenuationDb &&
        prev.decayedEchoPct === next.decayedEchoPct &&
        prev.userAdjustedDepth === next.userAdjustedDepth
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  // Canvas References
  const weldCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const aScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pautSScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pautCScanCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const calBlockCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const ascanDecaySpringRef = useRef<{
    depthMm: number;
    depthVel: number;
    echoPct: number;
    echoVel: number;
    entrance: number;
    entranceVel: number;
    pulseAge: number;
    lastTargetDepthMm: number;
  }>({
    depthMm: baseFlawNominalDepthMm,
    depthVel: 0,
    echoPct: 82,
    echoVel: 0,
    entrance: 1,
    entranceVel: 0,
    pulseAge: 1,
    lastTargetDepthMm: baseFlawNominalDepthMm,
  });
  const sscanDecaySpringRef = useRef<{
    depthMm: number;
    depthVel: number;
    focalMm: number;
    focalVel: number;
    intensity: number;
    intensityVel: number;
    entrance: number;
    entranceVel: number;
    pulseAge: number;
    lastTargetDepthMm: number;
  }>({
    depthMm: baseFlawNominalDepthMm,
    depthVel: 0,
    focalMm: pautFocalDepthMm,
    focalVel: 0,
    intensity: 1,
    intensityVel: 0,
    entrance: 1,
    entranceVel: 0,
    pulseAge: 1,
    lastTargetDepthMm: baseFlawNominalDepthMm,
  });
  const [decayReadoutAnimSeq, setDecayReadoutAnimSeq] = useState<number>(0);
  const [decay3dEntranceSeq, setDecay3dEntranceSeq] = useState<number>(0);
  const prevDecayDepthRef = useRef<number>(flawNominalDepthMm);
  useEffect(() => {
    if (Math.abs(prevDecayDepthRef.current - flawNominalDepthMm) > 0.05) {
      prevDecayDepthRef.current = flawNominalDepthMm;
      setDecayReadoutAnimSeq((s) => s + 1);
      if (depthSyncSource === '3d') {
        setDecay3dEntranceSeq((s) => s + 1);
        ascanDecaySpringRef.current.entrance = 0;
        ascanDecaySpringRef.current.entranceVel = 1.65;
        ascanDecaySpringRef.current.pulseAge = 0;
        sscanDecaySpringRef.current.entrance = 0;
        sscanDecaySpringRef.current.entranceVel = 1.65;
        sscanDecaySpringRef.current.pulseAge = 0;
      }
    }
  }, [flawNominalDepthMm, depthSyncSource]);

  // Sync default sizing values when switching target flaw
  useEffect(() => {
    setMeasuredFlawLengthMm(currentFlaw.lengthMm);
    setMeasuredFlawHeightMm(currentFlaw.heightMm);
    setProbeSeamYmm(currentFlaw.centerYmm);
    setTraineeDisposition(currentFlaw.defaultAsmeVerdict);
    const dNom = Number((currentFlaw.nominalDepthRatio * plateThicknessMm).toFixed(1));
    setCaliperU1Mm(Math.max(0, Number((dNom - currentFlaw.heightMm).toFixed(1))));
    setCaliperU2Mm(dNom);
    setDrop6dBY1(null);
    setDrop6dBY2(null);
    setSyncedDepthMm(null);
    setDepthSyncSource('idle');
  }, [selectedFlawId, plateThicknessMm, currentFlaw.lengthMm, currentFlaw.heightMm, currentFlaw.centerYmm, currentFlaw.nominalDepthRatio, currentFlaw.defaultAsmeVerdict]);

  // Auto-Raster Zigzag Scanner Effect
  useEffect(() => {
    if (!isAutoScanning || isFrozen) return;
    const timer = setInterval(() => {
      setProbeSeamYmm((prevY) => {
        const nextY = prevY + 2;
        if (nextY > 90) return 10;
        return nextY;
      });
      setProbeIndexXmm((prevX) => {
        const t = Date.now() / 650;
        return Number((38 + Math.sin(t) * 20).toFixed(1));
      });
    }, 90);
    return () => clearInterval(timer);
  }, [isAutoScanning, isFrozen]);

  // ---------------------------------------------------------------------------
  // Acoustic Physics, Beam Cone ("كوم الأشعة") & Flat vs Curved Pipe Ray Tracing Engine
  // ---------------------------------------------------------------------------
  const effectiveBeamAngleDeg = instrumentMode === 'paut' ? pautCursorAngleDeg : probeAngleDeg;
  const isStraightZeroBeam = effectiveBeamAngleDeg === 0;
  const angleRad = (effectiveBeamAngleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(angleRad);
  const cosTheta = Math.max(0.08, Math.cos(angleRad));
  const tanTheta = isStraightZeroBeam ? 0 : Math.sin(angleRad) / cosTheta;

  const beamConeMetrics = computeUltrasonicBeamCone({
    frequencyMhz: probeFrequencyMhz,
    velocityMs,
    crystalDiameterMm,
    isPaut: instrumentMode === 'paut',
    pautApertureElements,
    pautPitchMm: pautElementPitchMm,
    pautFocalDepthMm,
    wedgeTravelMm: isStraightZeroBeam ? 0 : wedgeTravelMm,
    wedgeVelocityMs: 2330,
  });

  // Curvature Correction Factor for Curved Pipe (ASME Sec V Art. 4)
  const outerRadiusMm = pipeOuterDiameterMm / 2;
  const innerRadiusMm = Math.max(20, outerRadiusMm - plateThicknessMm);

  // Flat skip distances
  const flatHalfSkipMm = isStraightZeroBeam ? 0 : plateThicknessMm * tanTheta;
  const flatFullSkipMm = isStraightZeroBeam ? 0 : 2 * plateThicknessMm * tanTheta;

  // Curved pipe skip distance along outer circumference (law of sines in pipe wall)
  const sinAlphaId = Math.min(0.995, (outerRadiusMm / innerRadiusMm) * sinTheta);
  const alphaIdRad = Math.asin(sinAlphaId);
  const centralAngleHalfSkipRad = isStraightZeroBeam ? 0 : Math.max(0.01, alphaIdRad - angleRad);
  const curvedHalfSkipArcMm = outerRadiusMm * centralAngleHalfSkipRad;
  const curvedFullSkipArcMm = 2 * curvedHalfSkipArcMm;

  const halfSkipSurfaceMm = specimenGeometry === 'curved' ? curvedHalfSkipArcMm : flatHalfSkipMm;
  const fullSkipSurfaceMm = specimenGeometry === 'curved' ? curvedFullSkipArcMm : flatFullSkipMm;

  // Ray-Flaw Impingement Math (X cross-section + Y longitudinal weld axis)
  const flawX =
    currentFlaw.id === 'base_lamination'
      ? Math.abs(currentFlaw.distanceFromWeldCenterMm)
      : currentFlaw.distanceFromWeldCenterMm;
  const rayXLeg1AtFlawDepth =
    specimenGeometry === 'curved'
      ? probeIndexXmm - flawNominalDepthMm * tanTheta * (1 + flawNominalDepthMm / (2 * outerRadiusMm))
      : probeIndexXmm - flawNominalDepthMm * tanTheta;

  const rayXLeg2AtFlawDepth = isStraightZeroBeam
    ? 999
    : probeIndexXmm - halfSkipSurfaceMm - (plateThicknessMm - flawNominalDepthMm) * tanTheta;

  const distToFlawLeg1 = Math.abs(rayXLeg1AtFlawDepth - flawX);
  const distToFlawLeg2 = Math.abs(rayXLeg2AtFlawDepth - flawX);
  const approxPathToFlawMm = flawNominalDepthMm / cosTheta;
  const beamHalfWidthAtDepthMm = Math.max(
    3.5,
    beamConeMetrics.width6dBAtDepthMm(approxPathToFlawMm) * 0.65 + (instrumentMode === 'paut' ? 2.2 : 1.2)
  );

  // Y-axis longitudinal coverage factor ( enables authentic -6 dB drop sizing along Y! )
  const halfLen = Math.max(1.5, currentFlaw.lengthMm / 2);
  const yOffsetFromCenter = Math.abs(probeSeamYmm - currentFlaw.centerYmm);
  const longitudinalFactor = Math.exp(-Math.LN2 * Math.pow(yOffsetFromCenter / halfLen, 2.4));

  let isCrossSectionHit = false;
  let activeLeg = 1;
  let transverseOffsetMm = 0;

  if (distToFlawLeg1 <= beamHalfWidthAtDepthMm) {
    isCrossSectionHit = true;
    activeLeg = 1;
    transverseOffsetMm = distToFlawLeg1;
  } else if (!isStraightZeroBeam && distToFlawLeg2 <= beamHalfWidthAtDepthMm) {
    isCrossSectionHit = true;
    activeLeg = 2;
    transverseOffsetMm = distToFlawLeg2;
  }

  const isHit = isCrossSectionHit && longitudinalFactor >= 0.15;

  const flawScatterMode: 'specular_planar' | 'corner_trap' | 'volumetric_scatter' | 'tip_diffraction' | 'lamination' =
    currentFlaw.id === 'base_lamination'
      ? 'lamination'
      : currentFlaw.echoWaveformType === 'sharp_spike_tip'
      ? 'tip_diffraction'
      : currentFlaw.id === 'root_crack' ||
        currentFlaw.id === 'root_lof' ||
        currentFlaw.id === 'incomplete_penetration'
      ? 'corner_trap'
      : currentFlaw.category === 'Volumetric'
      ? 'volumetric_scatter'
      : 'specular_planar';

  const beamDiameterAtFlawMm = Math.max(2.0, beamHalfWidthAtDepthMm * 2);
  const effectiveFlawSpanMm =
    currentFlaw.category === 'Planar' ? currentFlaw.heightMm * 1.45 : currentFlaw.heightMm * 1.1;
  const alignmentOcclusion = isHit
    ? Math.max(0.25, 1 - transverseOffsetMm / Math.max(1, beamHalfWidthAtDepthMm * 1.35))
    : 0;
  const beamOcclusionRatio = isHit
    ? Math.min(1, Math.max(0.22, (effectiveFlawSpanMm / beamDiameterAtFlawMm) * alignmentOcclusion))
    : 0;

  const reflectionBreakdown = computeRayReflectionBreakdown({
    isHit,
    beamOcclusionRatio,
    scatterMode: flawScatterMode,
    angleDiffDeg: Math.abs(effectiveBeamAngleDeg - currentFlaw.optimalAngleDeg),
    isStraightZeroBeam,
    regimeOverride: reflectionRegime,
  });

  // Sound path & true depth calculation (incorporating velocity calibration accuracy & curved geometry)
  const nominalRefVelocity = isStraightZeroBeam ? 5920 : 3240;
  const velocityRatio = velocityMs / nominalRefVelocity;
  const zeroOffsetMm = (zeroDelayUs - 1.25) * (nominalRefVelocity / 1000);

  const geometricSoundPathMm = isHit
    ? activeLeg === 1
      ? flawNominalDepthMm / cosTheta
      : (2 * plateThicknessMm - flawNominalDepthMm) / cosTheta
    : 0;

  const calculatedSoundPathMm = isHit
    ? Math.max(1, geometricSoundPathMm * velocityRatio + zeroOffsetMm)
    : 0;

  // Curved vs Flat Depth Equation: D_curved = Ro - sqrt(Ro^2 + S^2 - 2*Ro*S*cos(theta))
  const flatCalculatedDepthMm = isHit
    ? activeLeg === 1
      ? calculatedSoundPathMm * cosTheta
      : Math.max(0, 2 * plateThicknessMm - calculatedSoundPathMm * cosTheta)
    : flawNominalDepthMm;

  const curvedCalculatedDepthMm = isHit
    ? Math.max(
        0.5,
        outerRadiusMm -
          Math.sqrt(
            Math.max(
              1,
              outerRadiusMm * outerRadiusMm +
                calculatedSoundPathMm * calculatedSoundPathMm -
                2 * outerRadiusMm * calculatedSoundPathMm * cosTheta
            )
          )
      )
    : flawNominalDepthMm;

  const calculatedDepthMm = specimenGeometry === 'curved' ? curvedCalculatedDepthMm : flatCalculatedDepthMm;
  const calculatedSurfaceDistMm = isHit ? calculatedSoundPathMm * sinTheta : Math.abs(flawX);

  // Echo Amplitude (% FSH) factoring Gain, Pulser Voltage, Damping, Angle, Transverse & Y-Longitudinal profile, Reject
  let echoAmplitudePct = 0;
  let preDepthDecayEchoPct = 0;
  if (isHit) {
    const angleDiff = Math.abs(effectiveBeamAngleDeg - currentFlaw.optimalAngleDeg);
    const angleTolerance = currentFlaw.category === 'Planar' ? 22 : 42;
    const angleEfficiency =
      instrumentMode === 'paut'
        ? Math.max(0.45, 1 - angleDiff / (angleTolerance * 1.4))
        : Math.max(0.2, 1 - angleDiff / angleTolerance);

    const transverseFactor = Math.exp(-Math.pow(transverseOffsetMm / (beamHalfWidthAtDepthMm * 0.85), 2));
    const voltageBoost = pulserVoltageV === 400 ? 1.18 : pulserVoltageV === 200 ? 1.0 : 0.82;
    const dampingBoost = damping === '500_ohm' ? 1.12 : 1.0;
    const tcgBoost = instrumentMode === 'paut' && pautTcgEqualized ? 1.12 : 1.0;

    const effectiveGain = gainDb + (isScanningGainActive ? 6 : 0);
    const gainFactor = Math.pow(10, (effectiveGain - 45) / 20);

    const flawOrientFactor = flawOrientTelemetry?.userAdjusted
      ? Math.max(0.18, flawOrientTelemetry.reflectionEfficiencyPct / 100)
      : 1;
    const depthDecayFactor =
      flawOrientTelemetry?.userAdjustedDepth && typeof flawOrientTelemetry.attenuationDb === 'number'
        ? Math.min(1.18, Math.max(0.12, Math.pow(10, -flawOrientTelemetry.attenuationDb / 20)))
        : 1;

    const baseRawAmp =
      82 *
      currentFlaw.reflectivityFactor *
      angleEfficiency *
      transverseFactor *
      longitudinalFactor *
      flawOrientFactor *
      voltageBoost *
      dampingBoost *
      tcgBoost *
      gainFactor;

    preDepthDecayEchoPct = baseRawAmp < rejectPct ? 0 : Math.min(100, Math.max(0, Math.round(baseRawAmp)));
    const rawAmp = baseRawAmp * depthDecayFactor;
    const afterReject = rawAmp < rejectPct ? 0 : rawAmp;
    echoAmplitudePct = Math.min(100, Math.max(0, Math.round(afterReject)));
  }

  // Depth-invariant baseline echo at nominal flaw depth so 3D depth slider shows smooth decay without miss/hit jumps
  let baseRefEchoPct = preDepthDecayEchoPct;
  if (flawOrientTelemetry?.userAdjustedDepth) {
    const baseRayX1 =
      specimenGeometry === 'curved'
        ? probeIndexXmm - baseFlawNominalDepthMm * tanTheta * (1 + baseFlawNominalDepthMm / (2 * outerRadiusMm))
        : probeIndexXmm - baseFlawNominalDepthMm * tanTheta;
    const baseRayX2 = isStraightZeroBeam
      ? 999
      : probeIndexXmm - halfSkipSurfaceMm - (plateThicknessMm - baseFlawNominalDepthMm) * tanTheta;
    const baseTransverseMm = Math.min(Math.abs(baseRayX1 - flawX), Math.abs(baseRayX2 - flawX));
    const baseHalfW = Math.max(
      3.5,
      beamConeMetrics.width6dBAtDepthMm(baseFlawNominalDepthMm / cosTheta) * 0.65 + (instrumentMode === 'paut' ? 2.2 : 1.2)
    );
    if (baseTransverseMm <= baseHalfW && longitudinalFactor >= 0.15) {
      const angleDiff = Math.abs(effectiveBeamAngleDeg - currentFlaw.optimalAngleDeg);
      const angleTol = currentFlaw.category === 'Planar' ? 22 : 42;
      const angleEff =
        instrumentMode === 'paut'
          ? Math.max(0.45, 1 - angleDiff / (angleTol * 1.4))
          : Math.max(0.2, 1 - angleDiff / angleTol);
      const transFactor = Math.exp(-Math.pow(baseTransverseMm / (baseHalfW * 0.85), 2));
      const voltBoost = pulserVoltageV === 400 ? 1.18 : pulserVoltageV === 200 ? 1.0 : 0.82;
      const dampBoost = damping === '500_ohm' ? 1.12 : 1.0;
      const tcgB = instrumentMode === 'paut' && pautTcgEqualized ? 1.12 : 1.0;
      const effG = gainDb + (isScanningGainActive ? 6 : 0);
      const gFactor = Math.pow(10, (effG - 45) / 20);
      const orientF = flawOrientTelemetry?.userAdjusted
        ? Math.max(0.18, flawOrientTelemetry.reflectionEfficiencyPct / 100)
        : 1;
      const nominalAmp =
        82 * currentFlaw.reflectivityFactor * angleEff * transFactor * longitudinalFactor * orientF * voltBoost * dampBoost * tcgB * gFactor;
      baseRefEchoPct = nominalAmp < rejectPct ? 0 : Math.min(100, Math.max(0, Math.round(nominalAmp)));
    } else {
      baseRefEchoPct = 0;
    }
  }

  const liveDecayAtCurrentDepth = computeEchoDecaySample({
    depthMm: flawNominalDepthMm,
    baseDepthMm: baseFlawNominalDepthMm,
    beamAngleDeg: effectiveBeamAngleDeg,
    waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
    refEchoPct: baseRefEchoPct,
  });
  const liveSscanDecayFactor =
    syncedDepthMm !== null || flawOrientTelemetry?.userAdjustedDepth
      ? Math.max(0.22, Math.min(1.12, liveDecayAtCurrentDepth.decayFactor))
      : 1;

  // PAUT Element Nanosecond Firing Delays (Focal Law)
  const elementDelaysNs: number[] = [];
  const halfAperture = (pautApertureElements - 1) / 2;
  const focalDistM = Math.max(0.005, pautFocalDepthMm / 1000);
  for (let i = 0; i < pautApertureElements; i++) {
    const xElemM = (i - halfAperture) * (pautElementPitchMm / 1000);
    const steerSec = (xElemM * sinTheta) / 3240;
    const focusSec = (xElemM * xElemM * cosTheta * cosTheta) / (2 * focalDistM * 3240);
    elementDelaysNs.push(Math.max(0, Math.round((steerSec + focusSec + 4e-6) * 1e9)));
  }
  const maxDelayNs = Math.max(...elementDelaysNs, 1);

  // Gate A Alarm Status & Acoustic Defect Detection Ping
  const isEchoInGateA =
    isHit &&
    calculatedSoundPathMm >= gateAStartMm &&
    calculatedSoundPathMm <= gateAStartMm + gateAWidthMm;
  const isAlarmTriggered = isEchoInGateA && echoAmplitudePct >= gateAThresholdPct && !isAlarmMuted;
  const prevAlarmTriggeredRef = useRef<boolean>(false);

  useEffect(() => {
    if (isAlarmTriggered && !prevAlarmTriggeredRef.current) {
      playDefectDetectedPing(currentFlaw.category === 'Planar' ? 'Critical' : 'High');
    }
    prevAlarmTriggeredRef.current = isAlarmTriggered;
  }, [isAlarmTriggered, currentFlaw.category]);

  // Evaluate % DAC at current sound path
  const interpolatedDacRefPct = (() => {
    if (dacPoints.length === 0 || calculatedSoundPathMm <= 0) return 80;
    if (calculatedSoundPathMm <= dacPoints[0].soundPathMm) return dacPoints[0].amplitudePct;
    const last = dacPoints[dacPoints.length - 1];
    if (calculatedSoundPathMm >= last.soundPathMm) return last.amplitudePct;
    for (let i = 0; i < dacPoints.length - 1; i++) {
      const p1 = dacPoints[i];
      const p2 = dacPoints[i + 1];
      if (calculatedSoundPathMm >= p1.soundPathMm && calculatedSoundPathMm <= p2.soundPathMm) {
        const t = (calculatedSoundPathMm - p1.soundPathMm) / Math.max(1, p2.soundPathMm - p1.soundPathMm);
        return p1.amplitudePct + t * (p2.amplitudePct - p1.amplitudePct);
      }
    }
    return 60;
  })();

  const pctOfDac = isHit ? Math.round((echoAmplitudePct / Math.max(10, interpolatedDacRefPct)) * 100) : 0;

  // ---------------------------------------------------------------------------
  // Near-Field Zone Assessment & Per-Defect Multi-Code Allowable Tolerance Engine
  // ---------------------------------------------------------------------------
  const activeReflectorPathMm =
    isHit && calculatedSoundPathMm > 0
      ? calculatedSoundPathMm
      : Math.max(2, flawNominalDepthMm / cosTheta);
  const nearFieldAssessment = beamConeMetrics.evaluateNearFieldZone(activeReflectorPathMm);

  const awsAttenuationCMm = Math.max(0, 2 * (Math.max(25.4, activeReflectorPathMm) / 25.4 - 1));
  const awsDRatingDb = Number((gainDb - 42.0 - awsAttenuationCMm).toFixed(1));
  const effectiveMeasuredHeightMm =
    instrumentMode === 'paut' ? Number(Math.abs(caliperU2Mm - caliperU1Mm).toFixed(1)) : measuredFlawHeightMm;

  const evaluateAgainstCode = (code: InspectionCode) => {
    const tol = getDefectCodeTolerance(currentFlaw.id, code, plateThicknessMm, {
      lengthMm: measuredFlawLengthMm,
      heightMm: effectiveMeasuredHeightMm,
      awsDRatingDb,
      pctDac: pctOfDac > 0 ? pctOfDac : undefined,
    });
    return {
      reject: tol.reject,
      citation: tol.codeCitation,
      clauseRef: tol.clauseRef,
      limitText: tol.toleranceBadge[language],
      tolerance: tol,
      explanation: tol.evaluationExplanation[language],
    };
  };

  const activeEval = evaluateAgainstCode(selectedCode);
  const activeTolerance = activeEval.tolerance;
  const allDefectsToleranceSchedule = getAllDefectsCodeToleranceSchedule(selectedCode, plateThicknessMm);
  const activeCodeMeta =
    INSPECTION_CODES_META.find((c) => c.id === selectedCode) || INSPECTION_CODES_META[0];
  const isCodeReject = activeEval.reject;
  const codeClauseCitation = activeEval.citation;
  const codeExplanation = activeEval.explanation;

  // Interactive Pointer Dragging on Weld Cross-Section Canvas
  const updateProbeFromCanvasPointer = (clientX: number) => {
    const canvas = weldCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = (clientX - rect.left) / Math.max(1, rect.width);
    const canvasX = relX * canvas.width;
    const originX = canvas.width / 2;
    const scale = Math.min((canvas.width * 0.82) / 150, (canvas.height * 0.68) / 38);
    const newXmm = Math.min(80, Math.max(10, Number(((canvasX - originX) / scale).toFixed(1))));
    setProbeIndexXmm(newXmm);
  };

  // Capture -6 dB Drop Endpoints
  const handleRecord6dBStart = () => {
    setDrop6dBY1(probeSeamYmm);
    if (drop6dBY2 !== null) {
      setMeasuredFlawLengthMm(Math.max(1, Number(Math.abs(drop6dBY2 - probeSeamYmm).toFixed(1))));
    }
  };

  const handleRecord6dBEnd = () => {
    setDrop6dBY2(probeSeamYmm);
    if (drop6dBY1 !== null) {
      setMeasuredFlawLengthMm(Math.max(1, Number(Math.abs(probeSeamYmm - drop6dBY1).toFixed(1))));
    }
  };

  const handleSaveVolumetricSnapshot = useCallback(
    (payload: WeldFlawSnapshotPayload) => {
      const next = saveVolumetricSnapshot({
        ...payload,
        weldJointId,
        echoAmplitudePct:
          echoAmplitudePct > 0
            ? echoAmplitudePct
            : Math.round(currentFlaw.reflectivityFactor * 82),
        codeLabel: activeCodeMeta.shortLabel,
        verdict: isCodeReject ? 'REJECT' : 'ACCEPT',
      });
      setSavedSnapshots(next);
    },
    [weldJointId, echoAmplitudePct, currentFlaw.reflectivityFactor, activeCodeMeta.shortLabel, isCodeReject]
  );

  const handleDeleteSnapshot = (id: string) => {
    setSavedSnapshots(deleteVolumetricSnapshot(id));
  };

  const handleClearAllSnapshots = () => {
    setSavedSnapshots(clearVolumetricSnapshots());
  };

  const practicalExamScenarios: Array<{
    id: string;
    title: { ar: string; en: string };
    objective: { ar: string; en: string };
    geometry: SpecimenGeometry;
    code: InspectionCode;
    flawId: WeldFlawType;
    groove: WeldGrooveType;
    beamAngleDeg: number;
    expectedVerdict: 'REJECT' | 'ACCEPT';
    requiresLowIncidence: boolean;
  }> = [
    {
      id: 'exam_root_crack_flat',
      title: { ar: '1. شرخ جذر — لوح مسطح (ASME VIII)', en: '1. Root Crack — Flat (ASME VIII)' },
      objective: {
        ar: 'اضبط توجيه العيب على أقصى انعكاس عمودي، قِس الطول والارتفاع، وأصدر حكم الرفض.',
        en: 'Align flaw normal for peak echo (≤25° incidence), verify sizing, and assign verdict.',
      },
      geometry: 'flat',
      code: 'asme_viii',
      flawId: 'root_crack',
      groove: 'single_v',
      beamAngleDeg: 60,
      expectedVerdict: 'REJECT',
      requiresLowIncidence: true,
    },
    {
      id: 'exam_pipe_lof_curved',
      title: { ar: '2. نقص انصهار — أنبوب منحني (B31.3)', en: '2. Sidewall LOF — Curved (B31.3)' },
      objective: {
        ar: 'قارن العمق المسطح مقابل المنحني، اضبط المجرى X أو V، وطابق زاوية الحزمة 60°.',
        en: 'Compare Flat vs Curved depth, align bevel orientation (≤25°), and confirm verdict.',
      },
      geometry: 'curved',
      code: 'asme_b31_3',
      flawId: 'lack_of_fusion',
      groove: 'double_v',
      beamAngleDeg: 60,
      expectedVerdict: 'REJECT',
      requiresLowIncidence: true,
    },
    {
      id: 'exam_porosity_aws',
      title: { ar: '3. تجمع مسامات — حجمي (AWS D1.1)', en: '3. Porosity Cluster — AWS D1.1' },
      objective: {
        ar: 'لاحظ الانعكاس الحجمي متعدد الاتجاهات واحفظ لقطة حجمية ثلاثية الأبعاد للتقرير.',
        en: 'Evaluate volumetric multi-angle echo and save a 3D volumetric snapshot to report.',
      },
      geometry: 'flat',
      code: 'aws_d1_1',
      flawId: 'porosity_cluster',
      groove: 'j_groove',
      beamAngleDeg: 45,
      expectedVerdict: 'REJECT',
      requiresLowIncidence: false,
    },
  ];

  const handleLoadExamScenario = (scenarioId: string) => {
    const s = practicalExamScenarios.find((x) => x.id === scenarioId);
    if (!s) return;
    setActiveExamScenarioId(s.id);
    setExamScenarioResult(null);
    setSpecimenGeometry(s.geometry);
    setSelectedCode(s.code);
    setSelectedFlawId(s.flawId);
    setPautGrooveType(s.groove);
    setProbeAngleDeg(s.beamAngleDeg);
    setPautCursorAngleDeg(s.beamAngleDeg);
  };

  const handleGradeExamScenario = () => {
    const s = practicalExamScenarios.find((x) => x.id === activeExamScenarioId);
    if (!s) return;
    const alignOk = !s.requiresLowIncidence || (flawOrientTelemetry?.incidenceAngleDeg ?? 90) <= 25;
    const sizingOk = measuredFlawLengthMm > 0 && effectiveMeasuredHeightMm > 0 && (flawOrientTelemetry?.volumeMm3 ?? 0) > 0;
    const verdictOk = traineeDisposition === (isCodeReject ? 'REJECT' : 'ACCEPT');
    const checks = [
      {
        label: isAr ? 'محاذاة اتجاه العيب (≤ 25° أو حجمي)' : 'Orientation aligned (≤25° or volumetric)',
        ok: alignOk,
      },
      {
        label: isAr ? 'تحجيم الأبعاد والحجم (L × Δh × W)' : 'Volumetric sizing captured (L × Δh × W)',
        ok: sizingOk,
      },
      {
        label: isAr ? 'مطابقة قرار التفتيش مع الكود' : 'Verdict matches code evaluation',
        ok: verdictOk,
      },
    ];
    const score = Math.round((checks.filter((c) => c.ok).length / checks.length) * 100);
    setExamScenarioResult({ score, passed: score >= 67, checks });
  };

  // Export Official PDF Report
  const handleDownloadPdfReport = () => {
    const grooveLabel =
      pautGrooveType === 'double_v'
        ? 'Double-V (X) Butt Weld'
        : pautGrooveType === 'j_groove'
        ? 'U / J-Groove Butt Weld'
        : 'Single-V Butt Weld (60° Included Angle)';
    const doc = generateWeldInspectionPdf({
      reportNumber: 'INSCO-UT-2026-0428',
      inspectionDate: '2026-10-24',
      clientName,
      facility: specimenGeometry === 'curved' ? `Process Pipe Spool (OD ${pipeOuterDiameterMm}mm)` : 'Pressure Vessel Shell Workshop',
      weldJointId,
      inspectorName,
      inspectorLevel,
      inspectorCertNumber,
      selectedCode,
      codeClauseCitation,
      materialSpecification: 'ASME SA-516 Gr.70 / API 5L X65 Carbon Steel',
      plateThicknessMm,
      specimenGeometry,
      pipeOuterDiameterMm,
      instrumentMode,
      grooveType: pautGrooveType,
      jointType: grooveLabel,
      probeModel: instrumentMode === 'paut' ? 'Olympus OmniScan X3 (5L64-A12)' : 'Krautkramer USM 35X Digital UT',
      probeAngleDeg: effectiveBeamAngleDeg,
      probeFrequencyMhz,
      velocityMs,
      zeroDelayUs,
      gainDb,
      calBlockUsed:
        activeCalBlock === 'iiw_v1'
          ? 'IIW Type 1 (V1 - ISO 2400)'
          : activeCalBlock === 'iiw_v2'
          ? 'IIW Type 2 (V2 - ISO 7963)'
          : activeCalBlock === 'curved_pipe_block'
          ? `Curved Pipe ASME Reference Ring (OD ${pipeOuterDiameterMm}mm)`
          : 'ASME Sec V Basic SDH Calibration Block',
      pautApertureElements,
      pautFocalDepthMm,
      flawName: currentFlaw.name.en,
      flawCategory: currentFlaw.category,
      soundPathMm: calculatedSoundPathMm > 0 ? calculatedSoundPathMm : flawNominalDepthMm / cosTheta,
      trueDepthMm: calculatedDepthMm,
      surfaceDistMm: calculatedSurfaceDistMm,
      flawLengthMm: measuredFlawLengthMm,
      flawHeightMm: effectiveMeasuredHeightMm,
      flawWidthMm: flawOrientTelemetry?.widthMm,
      flawVolumeMm3: flawOrientTelemetry?.volumeMm3,
      eqSphereDiaMm: flawOrientTelemetry?.eqSphereDiaMm,
      remainingLigamentMm: flawOrientTelemetry?.remainingLigamentMm,
      flawTiltDeg: flawOrientTelemetry?.tiltDeg,
      flawYawDeg: flawOrientTelemetry?.yawDeg,
      incidenceAngleDeg: flawOrientTelemetry?.incidenceAngleDeg,
      echoFactorPct: flawOrientTelemetry?.reflectionEfficiencyPct,
      volumetricSnapshots: savedSnapshots,
      echoAmplitudePct: echoAmplitudePct > 0 ? echoAmplitudePct : Math.round(currentFlaw.reflectivityFactor * 82),
      isReject: isCodeReject,
      codeExplanation,
      signatureDataUrl,
      language,
    });
    doc.save(`INSCO_${instrumentMode.toUpperCase()}_Inspection_Report_${weldJointId}.pdf`);
    setPdfDownloadSuccess(true);
  };

  // Log Trainee Inspection Result to Persistent Workshop Scorecard Below
  const handleLogAttemptToTrainingResults = () => {
    const rec = gradeAndRecordWorkshopAttempt({
      instrument: instrumentMode === 'paut' ? 'PAUT' : 'UT',
      deviceModel:
        instrumentMode === 'paut'
          ? `Olympus OmniScan X3 (${pautApertureElements}E · ${pautCursorAngleDeg}°)`
          : `Krautkrämer USM 35X (${probeAngleDeg}° · ${probeFrequencyMhz}MHz)`,
      specimenGeometry,
      defectId: currentFlaw.id,
      defectNameAr: currentFlaw.name.ar,
      defectNameEn: currentFlaw.name.en,
      actualDepthMm: flawNominalDepthMm,
      measuredDepthMm: isHit ? calculatedDepthMm : flawNominalDepthMm,
      actualLengthMm: currentFlaw.lengthMm,
      measuredLengthMm: measuredFlawLengthMm,
      echoAmplitudePct: echoAmplitudePct > 0 ? echoAmplitudePct : Math.round(currentFlaw.reflectivityFactor * 78),
      codeStandard: codeClauseCitation,
      traineeVerdict: traineeDisposition,
      actualCodeVerdict: isCodeReject ? 'REJECT' : 'ACCEPT',
      isBlindChallenge: false,
    });
    setLastLoggedScoreToast(
      isAr
        ? `تم تسجيل الفحص في لوحة النتائج التدريبية بالأسفل — الدرجة: ${rec.scorePct}%`
        : `Logged to Training Results below — Score: ${rec.scorePct}%`
    );
  };

  // ---------------------------------------------------------------------------
  // 1. Render Weld Cross-Section (Flat Plate OR Curved Pipe) & Animated Wavefront Rays
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const canvas = weldCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shouldAnimate = showBeamConeOverlay && showNearFieldAndWavefronts && !isFrozen && !prefersReducedMotion;
    let rafId = 0;
    const startMs = Date.now();

    const drawWavePacketDots = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      phase: number,
      count: number,
      color: string,
      radius = 2.6,
      reverse = false
    ) => {
      for (let i = 0; i < count; i++) {
        const rawT = (phase + i / count) % 1;
        const t = reverse ? 1 - rawT : rawT;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        const alpha = Math.sin(t * Math.PI);
        ctx.save();
        ctx.fillStyle = color;
        ctx.globalAlpha = Math.max(0.18, alpha);
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = Math.max(0.08, alpha * 0.35);
        ctx.beginPath();
        ctx.arc(px, py, radius * 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const renderWeldFrame = (phaseSec: number) => {
      const width = canvas.width;
      const height = canvas.height;

      // Deep precision CAD background with subtle radial vignette
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.42, 30, width * 0.5, height * 0.5, width * 0.65);
      bgGrad.addColorStop(0, '#0a1228');
      bgGrad.addColorStop(0.6, '#050a18');
      bgGrad.addColorStop(1, '#02040b');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle precision millimeter background grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.055)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= width; gx += 34) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy <= height; gy += 34) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const originX = width / 2;
      const scale = Math.min((width * 0.82) / 150, (height * 0.68) / 38);
      const packetSpeed = waveMode === 'longitudinal' ? 0.95 : 0.62;
      const packetPhase = phaseSec * packetSpeed;

      if (specimenGeometry === 'flat') {
        // ==================== FLAT PLATE BUTT WELD GEOMETRY ====================
        const originY = 60;
        const plateThicknessPx = plateThicknessMm * scale;
        const bottomY = originY + plateThicknessPx;
        const halfPlateWidthPx = 72 * scale;
        const capHalfPx = (capWidthMm / 2) * scale;
        const rootHalfPx = 1.6 * scale;
        const hazPx = 5.5 * scale;

        // Brushed metallic base plate gradient
        const metalGrad = ctx.createLinearGradient(0, originY, 0, bottomY);
        metalGrad.addColorStop(0, '#1e2c4a');
        metalGrad.addColorStop(0.18, '#141e36');
        metalGrad.addColorStop(0.5, '#192644');
        metalGrad.addColorStop(0.84, '#111a2f');
        metalGrad.addColorStop(1, '#1d2b48');

        // Left Plate
        ctx.fillStyle = metalGrad;
        ctx.strokeStyle = '#3b5387';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(originX - halfPlateWidthPx, originY);
        ctx.lineTo(originX - capHalfPx, originY);
        ctx.lineTo(originX - rootHalfPx, bottomY);
        ctx.lineTo(originX - halfPlateWidthPx, bottomY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Right Plate
        ctx.beginPath();
        ctx.moveTo(originX + halfPlateWidthPx, originY);
        ctx.lineTo(originX + capHalfPx, originY);
        ctx.lineTo(originX + rootHalfPx, bottomY);
        ctx.lineTo(originX + halfPlateWidthPx, bottomY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Subtle metallic surface sheen bars
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
        ctx.lineWidth = 1;
        for (let r = 1; r < 5; r++) {
          const ly = originY + (plateThicknessPx * r) / 5;
          ctx.beginPath();
          ctx.moveTo(originX - halfPlateWidthPx + 4, ly);
          ctx.lineTo(originX - capHalfPx - hazPx * 0.4, ly);
          ctx.moveTo(originX + capHalfPx + hazPx * 0.4, ly);
          ctx.lineTo(originX + halfPlateWidthPx - 4, ly);
          ctx.stroke();
        }

        // Heat-Affected Zone (HAZ) thermal gradient bands along both bevels
        const drawHaz = (sign: -1 | 1) => {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.10)';
          ctx.beginPath();
          ctx.moveTo(originX + sign * capHalfPx, originY);
          ctx.lineTo(originX + sign * (capHalfPx + hazPx), originY);
          ctx.lineTo(originX + sign * (rootHalfPx + hazPx * 0.72), bottomY);
          ctx.lineTo(originX + sign * rootHalfPx, bottomY);
          ctx.closePath();
          ctx.fill();
        };
        drawHaz(-1);
        drawHaz(1);

        // Weld Metal V-Groove with layered pass shading
        const weldGrad = ctx.createLinearGradient(0, originY - 4 * scale, 0, bottomY + 3 * scale);
        weldGrad.addColorStop(0, '#33487d');
        weldGrad.addColorStop(0.45, '#22325f');
        weldGrad.addColorStop(1, '#2b3e73');
        ctx.fillStyle = weldGrad;
        ctx.beginPath();
        ctx.moveTo(originX - capHalfPx, originY);
        ctx.quadraticCurveTo(originX, originY - 4 * scale, originX + capHalfPx, originY);
        ctx.lineTo(originX + rootHalfPx, bottomY);
        ctx.quadraticCurveTo(originX, bottomY + 2.8 * scale, originX - rootHalfPx, bottomY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#6080c4';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Weld pass layer beads (root / hot / fill / cap)
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.18)';
        ctx.lineWidth = 1;
        for (const frac of [0.22, 0.48, 0.74]) {
          const py = originY + plateThicknessPx * frac;
          const halfW = capHalfPx * (1 - frac) + rootHalfPx * frac;
          ctx.beginPath();
          ctx.moveTo(originX - halfW + 1, py);
          ctx.quadraticCurveTo(originX, py - 2.6, originX + halfW - 1, py);
          ctx.stroke();
        }

        // Top Surface Millimeter Ruler Ticks (Relative to Weld Centerline)
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
        ctx.font = '8px monospace';
        ctx.textAlign = 'center';
        for (let mm = -60; mm <= 60; mm += 10) {
          const rx = originX + mm * scale;
          ctx.beginPath();
          ctx.moveTo(rx, originY);
          ctx.lineTo(rx, originY - (mm % 20 === 0 ? 6 : 3.5));
          ctx.stroke();
          if (mm !== 0 && mm % 20 === 0) {
            ctx.fillText(`${mm > 0 ? '+' : ''}${mm}`, rx, originY - 9);
          }
        }

        // Left Depth Scale (0, 1/2T, T)
        const rulerLeftX = originX - halfPlateWidthPx - 6;
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.beginPath();
        ctx.moveTo(rulerLeftX, originY);
        ctx.lineTo(rulerLeftX, bottomY);
        ctx.stroke();
        ctx.fillStyle = '#7dd3fc';
        ctx.textAlign = 'right';
        ctx.font = '8.5px monospace';
        ctx.fillText('0', rulerLeftX - 4, originY + 3);
        ctx.fillText(`½T`, rulerLeftX - 4, originY + plateThicknessPx * 0.5 + 3);
        ctx.fillText(`T=${plateThicknessMm}`, rulerLeftX - 4, bottomY + 3);

        // Centerline
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.42)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(originX, originY - 22);
        ctx.lineTo(originX, bottomY + 20);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`FLAT PLATE BUTT WELD ℄  ·  t = ${plateThicknessMm}mm  ·  HAZ`, originX, originY - 36);

        // Target Flaw (All 16 Morphologies)
        const effectiveFlawXmm =
          currentFlaw.id === 'base_lamination'
            ? Math.abs(currentFlaw.distanceFromWeldCenterMm)
            : currentFlaw.distanceFromWeldCenterMm;
        const flawCanvasX = originX + effectiveFlawXmm * scale;
        const flawCanvasY = originY + flawNominalDepthMm * scale;
        drawComprehensiveDefectMorphology(
          ctx,
          currentFlaw.id,
          flawCanvasX,
          flawCanvasY,
          originY,
          bottomY,
          scale,
          isHit
        );

        // Pulsing acoustic target ring when flaw is hit
        if (isHit) {
          const pulseR = 6 + ((phaseSec * 18) % 16);
          const pulseA = Math.max(0, 1 - pulseR / 22) * 0.75;
          ctx.save();
          ctx.strokeStyle = `rgba(244, 63, 94, ${pulseA.toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(flawCanvasX, flawCanvasY, pulseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Draw Probe & Wedge at probeIndexXmm
        const probeX = originX + probeIndexXmm * scale;
        const wedgeW = (instrumentMode === 'paut' ? 22 : 17) * scale;
        const wedgeH = 13.5 * scale;

        // Dynamic shimmering couplant gel film under wedge
        const couplantAlpha = 0.4 + 0.25 * Math.sin(phaseSec * 5.2);
        const couplantGrad = ctx.createLinearGradient(probeX - 2, originY, probeX + wedgeW + 3, originY);
        couplantGrad.addColorStop(0, 'rgba(34, 211, 238, 0.0)');
        couplantGrad.addColorStop(0.5, `rgba(34, 211, 238, ${couplantAlpha.toFixed(2)})`);
        couplantGrad.addColorStop(1, 'rgba(34, 211, 238, 0.0)');
        ctx.fillStyle = couplantGrad;
        ctx.fillRect(probeX - 2, originY - 1.5, wedgeW + 4, 3.5);

        // Perspex wedge body with translucent glass gradient
        const wedgeGrad = ctx.createLinearGradient(probeX, originY - wedgeH, probeX + wedgeW, originY);
        if (instrumentMode === 'paut') {
          wedgeGrad.addColorStop(0, 'rgba(245, 158, 11, 0.36)');
          wedgeGrad.addColorStop(1, 'rgba(180, 83, 9, 0.16)');
        } else {
          wedgeGrad.addColorStop(0, 'rgba(56, 189, 248, 0.36)');
          wedgeGrad.addColorStop(1, 'rgba(14, 116, 144, 0.16)');
        }
        ctx.fillStyle = wedgeGrad;
        ctx.strokeStyle = instrumentMode === 'paut' ? '#fbbf24' : '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(probeX, originY);
        ctx.lineTo(probeX + wedgeW, originY);
        ctx.lineTo(probeX + wedgeW, originY - wedgeH);
        ctx.lineTo(probeX + (isStraightZeroBeam ? 0 : 3 * scale), originY - wedgeH * (isStraightZeroBeam ? 1 : 0.72));
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Coaxial cable pigtail hint rising off wedge
        ctx.strokeStyle = instrumentMode === 'paut' ? 'rgba(245, 158, 11, 0.55)' : 'rgba(56, 189, 248, 0.55)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(probeX + wedgeW * 0.78, originY - wedgeH);
        ctx.quadraticCurveTo(probeX + wedgeW * 0.92, originY - wedgeH - 12, probeX + wedgeW * 1.15, originY - wedgeH - 10);
        ctx.stroke();

        // PAUT staggered piezo array firing animation vs pulsing UT crystal
        if (instrumentMode === 'paut') {
          for (let el = 0; el < 8; el++) {
            const fireWave = 0.5 + 0.5 * Math.sin(phaseSec * 9.5 - el * 0.58);
            ctx.fillStyle = fireWave > 0.72 ? '#fef08a' : `rgba(251, 191, 36, ${(0.35 + fireWave * 0.55).toFixed(2)})`;
            ctx.fillRect(probeX + (4 + el * 1.9) * scale, originY - wedgeH * 0.85, 1.35 * scale, 3.4 * scale);
          }
        } else {
          const crystalPulse = 0.55 + 0.45 * Math.sin(phaseSec * 8.5);
          ctx.fillStyle = `rgba(56, 189, 248, ${crystalPulse.toFixed(2)})`;
          ctx.fillRect(probeX + 4 * scale, originY - wedgeH * 0.82, 8 * scale, 3.6 * scale);
          ctx.fillStyle = '#e0f2fe';
          ctx.fillRect(probeX + 4 * scale, originY - wedgeH * 0.82, 8 * scale, 1.1 * scale);
        }

        if (showNearFieldAndWavefronts) {
          ctx.strokeStyle = instrumentMode === 'paut' ? 'rgba(253, 224, 71, 0.8)' : 'rgba(186, 230, 253, 0.8)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(probeX + 7.5 * scale, originY - wedgeH * 0.72);
          ctx.lineTo(probeX, originY);
          ctx.stroke();
          drawWavePacketDots(probeX + 7.5 * scale, originY - wedgeH * 0.72, probeX, originY, phaseSec * 1.8, 2, '#fef08a', 1.6);
        }

        // Beam Index Point Red Laser Marker + Subtle vertical hair
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(probeX, originY, 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.5)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(probeX, originY - 8);
        ctx.lineTo(probeX, originY + 5);
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          `${instrumentMode === 'paut' ? `${pautApertureElements}E PAUT` : 'UT'} ${effectiveBeamAngleDeg}°  (X=${probeIndexXmm}mm)`,
          probeX + wedgeW / 2,
          originY - wedgeH - 6
        );

        // Ray Tracing: Animated Beam Cone + Sweeping PAUT Fan + Central Leg 1 & Leg 2
        const leg1EndX = isStraightZeroBeam ? probeX : probeX - halfSkipSurfaceMm * scale;
        const leg1EndY =
          currentFlaw.id === 'base_lamination' && isHit ? flawCanvasY : bottomY;
        const leg2EndX = isStraightZeroBeam ? undefined : leg1EndX - halfSkipSurfaceMm * scale;
        const leg2EndY = isStraightZeroBeam ? undefined : originY;

        if (showBeamConeOverlay) {
          drawUltrasonicBeamCone2D({
            ctx,
            entryX: probeX,
            entryY: originY,
            bounceX: leg1EndX,
            bounceY: leg1EndY,
            leg2EndX,
            leg2EndY,
            scalePxPerMm: scale,
            coneMetrics: beamConeMetrics,
            isPaut: instrumentMode === 'paut',
            focalDepthMm: pautFocalDepthMm,
            showNearField: showNearFieldAndWavefronts,
            showWavefronts: showNearFieldAndWavefronts,
            isHit,
            animationPhase: phaseSec,
            waveMode,
            reflectionBreakdown,
            defectImpact: {
              x: flawCanvasX,
              y: flawCanvasY,
              hit: isHit,
              scatterMode: flawScatterMode,
              leg: activeLeg === 2 ? 2 : 1,
            },
          });
        }

        // Animated PAUT Sectorial Sweep Fan & Focal Waist Ring
        if (instrumentMode === 'paut') {
          const sweepDeg = pautMinAngleDeg + ((phaseSec * 22) % Math.max(10, pautMaxAngleDeg - pautMinAngleDeg));
          for (let fanDeg = pautMinAngleDeg; fanDeg <= pautMaxAngleDeg; fanDeg += 4) {
            const fRad = (fanDeg * Math.PI) / 180;
            const fEndX = probeX - plateThicknessMm * Math.tan(fRad) * scale;
            const distToSweep = Math.abs(fanDeg - sweepDeg);
            const isSweepRay = distToSweep < 4;
            const fanPulse = isSweepRay ? 0.58 : 0.11 + 0.08 * Math.sin(phaseSec * 4.5 - fanDeg * 0.25);
            ctx.strokeStyle = isSweepRay
              ? `rgba(253, 224, 71, ${fanPulse.toFixed(2)})`
              : `rgba(245, 158, 11, ${fanPulse.toFixed(2)})`;
            ctx.lineWidth = isSweepRay ? 1.8 : 0.95;
            ctx.beginPath();
            ctx.moveTo(probeX, originY);
            ctx.lineTo(fEndX, bottomY);
            ctx.stroke();
          }

          // Focal depth marker ring along active cursor angle
          const curRad = (effectiveBeamAngleDeg * Math.PI) / 180;
          const clampedFocus = Math.min(plateThicknessMm, Math.max(4, pautFocalDepthMm));
          const focX = probeX - clampedFocus * Math.tan(curRad) * scale;
          const focY = originY + clampedFocus * scale;
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([2, 2]);
          ctx.beginPath();
          ctx.arc(focX, focY, 7 + Math.sin(phaseSec * 5) * 1.4, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Half-Skip (½S) & Full-Skip (FS) Bracket Labels under Backwall
        if (!isStraightZeroBeam && leg2EndX !== undefined) {
          const brkY = bottomY + 12;
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(leg1EndX, brkY - 4);
          ctx.lineTo(leg1EndX, brkY + 4);
          ctx.stroke();
          ctx.fillStyle = '#7dd3fc';
          ctx.font = 'bold 8px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`½S=${halfSkipSurfaceMm.toFixed(1)}`, leg1EndX, brkY + 12);

          ctx.fillStyle = '#fbbf24';
          ctx.fillText(`FS=${fullSkipSurfaceMm.toFixed(1)}`, leg2EndX, originY + 11);
        }

        // Central Leg 1 Incident Ray + Traveling Wave Packets
        ctx.strokeStyle = activeLeg === 1 && isHit ? 'rgba(244, 63, 94, 0.9)' : 'rgba(56, 189, 248, 0.9)';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(probeX, originY);
        ctx.lineTo(leg1EndX, leg1EndY);
        ctx.stroke();
        if (shouldAnimate) {
          drawWavePacketDots(probeX, originY, leg1EndX, leg1EndY, packetPhase, 3, '#7dd3fc', 2.4);
        }

        // Central Leg 2 Ray (Full Skip or Partial Bypass; shadowed when Full Flaw Reflection on Leg 1)
        if (!isStraightZeroBeam && leg2EndX !== undefined && leg2EndY !== undefined) {
          if (isHit && activeLeg === 1 && reflectionBreakdown.shadowZoneActive) {
            ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
            ctx.setLineDash([3, 4]);
            ctx.lineWidth = 1.1;
          } else {
            const bypassAlpha = isHit && activeLeg === 1 ? Math.max(0.28, reflectionBreakdown.transmittedBypassPct / 100) : 0.88;
            ctx.strokeStyle =
              activeLeg === 2 && isHit
                ? `rgba(244, 63, 94, ${bypassAlpha.toFixed(2)})`
                : `rgba(245, 158, 11, ${bypassAlpha.toFixed(2)})`;
            ctx.lineWidth = 1.9;
          }
          ctx.beginPath();
          ctx.moveTo(leg1EndX, leg1EndY);
          ctx.lineTo(leg2EndX, leg2EndY);
          ctx.stroke();
          ctx.setLineDash([]);
          if (shouldAnimate && !(isHit && activeLeg === 1 && reflectionBreakdown.shadowZoneActive)) {
            drawWavePacketDots(leg1EndX, leg1EndY, leg2EndX, leg2EndY, packetPhase + 0.35, 3, '#fde047', 2.1);
          }
        }

        // Return Echo Bounce Ray + Racing Emerald Echo Packets when Flaw is Hit
        if (isHit) {
          const echoAlpha = Math.max(0.5, Math.min(0.96, reflectionBreakdown.reflectedToProbePct / 100));
          ctx.strokeStyle = `rgba(52, 211, 153, ${echoAlpha.toFixed(2)})`;
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = reflectionBreakdown.shadowZoneActive ? 2.5 : 2.0;
          ctx.beginPath();
          if (activeLeg === 1) {
            ctx.moveTo(flawCanvasX, flawCanvasY);
            ctx.lineTo(probeX, originY);
          } else {
            ctx.moveTo(flawCanvasX, flawCanvasY);
            ctx.lineTo(leg1EndX, leg1EndY);
            ctx.lineTo(probeX, originY);
          }
          ctx.stroke();
          ctx.setLineDash([]);
          if (shouldAnimate) {
            if (activeLeg === 1) {
              drawWavePacketDots(flawCanvasX, flawCanvasY, probeX, originY, packetPhase * 1.15, 3, '#34d399', 2.5);
            } else {
              drawWavePacketDots(flawCanvasX, flawCanvasY, leg1EndX, leg1EndY, packetPhase * 1.15, 2, '#34d399', 2.2);
              drawWavePacketDots(leg1EndX, leg1EndY, probeX, originY, packetPhase * 1.15 + 0.45, 2, '#34d399', 2.3);
            }
          }
        }
      } else {
        // ==================== CURVED PIPE WELD GEOMETRY ====================
        const visualOuterR = Math.max(150, Math.min(360, outerRadiusMm * scale * 0.72));
        const plateThicknessPx = plateThicknessMm * scale * 0.9;
        const visualInnerR = Math.max(60, visualOuterR - plateThicknessPx);
        const pipeCenterX = originX;
        const pipeCenterY = 60 + visualOuterR;

        const maxSpanAngle = Math.min(0.68, (70 * scale) / visualOuterR);

        // Curvature radial guide rays (subtle engineering construction lines)
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
        ctx.setLineDash([3, 5]);
        for (const aOff of [-maxSpanAngle * 0.85, 0, maxSpanAngle * 0.85]) {
          const ang = -Math.PI / 2 + aOff;
          ctx.beginPath();
          ctx.moveTo(pipeCenterX + (visualInnerR - 22) * Math.cos(ang), pipeCenterY + (visualInnerR - 22) * Math.sin(ang));
          ctx.lineTo(pipeCenterX + (visualOuterR + 14) * Math.cos(ang), pipeCenterY + (visualOuterR + 14) * Math.sin(ang));
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // Curved Pipe Wall Sector with metallic radial shading
        const pipeGrad = ctx.createRadialGradient(pipeCenterX, pipeCenterY, visualInnerR, pipeCenterX, pipeCenterY, visualOuterR);
        pipeGrad.addColorStop(0, '#1e2c4a');
        pipeGrad.addColorStop(0.5, '#131d36');
        pipeGrad.addColorStop(1, '#223359');
        ctx.fillStyle = pipeGrad;
        ctx.strokeStyle = '#3b5387';
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.arc(pipeCenterX, pipeCenterY, visualOuterR, -Math.PI / 2 - maxSpanAngle, -Math.PI / 2 + maxSpanAngle);
        ctx.arc(pipeCenterX, pipeCenterY, visualInnerR, -Math.PI / 2 + maxSpanAngle, -Math.PI / 2 - maxSpanAngle, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Subtle curved grain arc inside wall
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pipeCenterX, pipeCenterY, (visualOuterR + visualInnerR) / 2, -Math.PI / 2 - maxSpanAngle + 0.03, -Math.PI / 2 + maxSpanAngle - 0.03);
        ctx.stroke();

        // Curved V-Groove Weld at Top Crown (-PI/2) + HAZ
        const capHalfAngle = ((capWidthMm / 2) * scale) / visualOuterR;
        const rootHalfAngle = (1.6 * scale) / visualInnerR;
        const hazHalfAngle = (5.2 * scale) / visualOuterR;

        // Curved HAZ bevel washes
        for (const side of [-1, 1] as const) {
          const cInner = -Math.PI / 2 + side * capHalfAngle;
          const cOuter = -Math.PI / 2 + side * (capHalfAngle + hazHalfAngle);
          const rInner = -Math.PI / 2 + side * rootHalfAngle;
          const rOuter = -Math.PI / 2 + side * (rootHalfAngle + hazHalfAngle * 0.72);
          ctx.fillStyle = 'rgba(245, 158, 11, 0.11)';
          ctx.beginPath();
          ctx.moveTo(pipeCenterX + visualOuterR * Math.cos(cInner), pipeCenterY + visualOuterR * Math.sin(cInner));
          ctx.lineTo(pipeCenterX + visualOuterR * Math.cos(cOuter), pipeCenterY + visualOuterR * Math.sin(cOuter));
          ctx.lineTo(pipeCenterX + visualInnerR * Math.cos(rOuter), pipeCenterY + visualInnerR * Math.sin(rOuter));
          ctx.lineTo(pipeCenterX + visualInnerR * Math.cos(rInner), pipeCenterY + visualInnerR * Math.sin(rInner));
          ctx.closePath();
          ctx.fill();
        }

        const cWeldGrad = ctx.createLinearGradient(0, pipeCenterY - visualOuterR - 10, 0, pipeCenterY - visualInnerR + 8);
        cWeldGrad.addColorStop(0, '#33487d');
        cWeldGrad.addColorStop(0.5, '#22325f');
        cWeldGrad.addColorStop(1, '#2b3e73');
        ctx.fillStyle = cWeldGrad;
        ctx.strokeStyle = '#6080c4';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        const capLeftX = pipeCenterX + visualOuterR * Math.cos(-Math.PI / 2 - capHalfAngle);
        const capLeftY = pipeCenterY + visualOuterR * Math.sin(-Math.PI / 2 - capHalfAngle);
        const capRightX = pipeCenterX + visualOuterR * Math.cos(-Math.PI / 2 + capHalfAngle);
        const capRightY = pipeCenterY + visualOuterR * Math.sin(-Math.PI / 2 + capHalfAngle);
        const rootRightX = pipeCenterX + visualInnerR * Math.cos(-Math.PI / 2 + rootHalfAngle);
        const rootRightY = pipeCenterY + visualInnerR * Math.sin(-Math.PI / 2 + rootHalfAngle);
        const rootLeftX = pipeCenterX + visualInnerR * Math.cos(-Math.PI / 2 - rootHalfAngle);
        const rootLeftY = pipeCenterY + visualInnerR * Math.sin(-Math.PI / 2 - rootHalfAngle);

        ctx.moveTo(capLeftX, capLeftY);
        ctx.quadraticCurveTo(pipeCenterX, pipeCenterY - visualOuterR - 4 * scale, capRightX, capRightY);
        ctx.lineTo(rootRightX, rootRightY);
        ctx.quadraticCurveTo(pipeCenterX, pipeCenterY - visualInnerR + 2.5 * scale, rootLeftX, rootLeftY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Outer Arc Ruler Ticks
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
        for (let mm = -50; mm <= 50; mm += 10) {
          const ang = -Math.PI / 2 + (mm * scale) / visualOuterR;
          if (Math.abs(ang + Math.PI / 2) > maxSpanAngle - 0.02) continue;
          ctx.beginPath();
          ctx.moveTo(pipeCenterX + visualOuterR * Math.cos(ang), pipeCenterY + visualOuterR * Math.sin(ang));
          ctx.lineTo(pipeCenterX + (visualOuterR + (mm % 20 === 0 ? 7 : 4)) * Math.cos(ang), pipeCenterY + (visualOuterR + (mm % 20 === 0 ? 7 : 4)) * Math.sin(ang));
          ctx.stroke();
        }

        // Header Label for Curved Pipe
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(
          `CURVED PIPE SPECIMEN  ·  OD = ${pipeOuterDiameterMm}mm  ·  ID = ${pipeOuterDiameterMm - 2 * plateThicknessMm}mm  ·  t = ${plateThicknessMm}mm`,
          originX,
          20
        );

        // Defect inside Curved Pipe Weld (All 16 Morphologies)
        const effectiveCurvedFlawX =
          currentFlaw.id === 'base_lamination'
            ? Math.abs(currentFlaw.distanceFromWeldCenterMm)
            : currentFlaw.distanceFromWeldCenterMm;
        const flawArcAngle = -Math.PI / 2 + (effectiveCurvedFlawX * scale) / visualOuterR;
        const flawRadialR = visualOuterR - (flawNominalDepthMm / plateThicknessMm) * plateThicknessPx;
        const flawCanvasX = pipeCenterX + flawRadialR * Math.cos(flawArcAngle);
        const flawCanvasY = pipeCenterY + flawRadialR * Math.sin(flawArcAngle);

        drawComprehensiveDefectMorphology(
          ctx,
          currentFlaw.id,
          flawCanvasX,
          flawCanvasY,
          pipeCenterY - visualOuterR,
          pipeCenterY - visualInnerR,
          scale,
          isHit
        );

        if (isHit) {
          const pulseR = 6 + ((phaseSec * 18) % 16);
          const pulseA = Math.max(0, 1 - pulseR / 22) * 0.75;
          ctx.save();
          ctx.strokeStyle = `rgba(244, 63, 94, ${pulseA.toFixed(2)})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(flawCanvasX, flawCanvasY, pulseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Tangential Contoured Probe on Curved Outer Surface
        const probeGamma = Math.min(maxSpanAngle * 0.92, (probeIndexXmm * scale) / visualOuterR);
        const probePolarAngle = -Math.PI / 2 + probeGamma;
        const probeX = pipeCenterX + visualOuterR * Math.cos(probePolarAngle);
        const probeY = pipeCenterY + visualOuterR * Math.sin(probePolarAngle);

        ctx.save();
        ctx.translate(probeX, probeY);
        ctx.rotate(probeGamma);
        const wedgeW = 16.5 * scale;
        const wedgeH = 12.5 * scale;
        ctx.fillStyle = `rgba(34, 211, 238, ${(0.35 + 0.25 * Math.sin(phaseSec * 5)).toFixed(2)})`;
        ctx.fillRect(-1, -1.5, wedgeW + 2, 3.2);
        ctx.fillStyle = instrumentMode === 'paut' ? 'rgba(245, 158, 11, 0.30)' : 'rgba(56, 189, 248, 0.30)';
        ctx.strokeStyle = instrumentMode === 'paut' ? '#fbbf24' : '#38bdf8';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(wedgeW, 0);
        ctx.lineTo(wedgeW, -wedgeH);
        ctx.lineTo(2 * scale, -wedgeH * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Contoured array firing ticks
        if (instrumentMode === 'paut') {
          for (let el = 0; el < 6; el++) {
            const fw = 0.5 + 0.5 * Math.sin(phaseSec * 9.5 - el * 0.65);
            ctx.fillStyle = fw > 0.7 ? '#fef08a' : '#f59e0b';
            ctx.fillRect((3 + el * 2) * scale, -wedgeH * 0.85, 1.3 * scale, 2.8 * scale);
          }
        } else {
          ctx.fillStyle = `rgba(125, 211, 252, ${(0.6 + 0.4 * Math.sin(phaseSec * 8)).toFixed(2)})`;
          ctx.fillRect(3.5 * scale, -wedgeH * 0.82, 7.5 * scale, 3 * scale);
        }

        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(0, 0, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 8.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${effectiveBeamAngleDeg}° CONTOURED`, wedgeW / 2, -wedgeH - 5);
        ctx.restore();

        // Curved Pipe Ray Tracing & Animated Beam Cone
        const leg1IdAngle = isStraightZeroBeam
          ? probePolarAngle
          : probePolarAngle - Math.min(probeGamma + 0.25, (halfSkipSurfaceMm * scale) / visualOuterR);
        const idBounceX = pipeCenterX + visualInnerR * Math.cos(leg1IdAngle);
        const idBounceY = pipeCenterY + visualInnerR * Math.sin(leg1IdAngle);

        const leg2OdAngle = leg1IdAngle - (halfSkipSurfaceMm * scale) / visualOuterR;
        const odBounceX = pipeCenterX + visualOuterR * Math.cos(leg2OdAngle);
        const odBounceY = pipeCenterY + visualOuterR * Math.sin(leg2OdAngle);

        if (showBeamConeOverlay) {
          drawUltrasonicBeamCone2D({
            ctx,
            entryX: probeX,
            entryY: probeY,
            bounceX: idBounceX,
            bounceY: idBounceY,
            leg2EndX: isStraightZeroBeam ? undefined : odBounceX,
            leg2EndY: isStraightZeroBeam ? undefined : odBounceY,
            scalePxPerMm: scale * 0.9,
            coneMetrics: beamConeMetrics,
            isPaut: instrumentMode === 'paut',
            focalDepthMm: pautFocalDepthMm,
            showNearField: showNearFieldAndWavefronts,
            showWavefronts: showNearFieldAndWavefronts,
            isHit,
            animationPhase: phaseSec,
            waveMode,
            reflectionBreakdown,
            defectImpact: {
              x: flawCanvasX,
              y: flawCanvasY,
              hit: isHit,
              scatterMode: flawScatterMode,
              leg: activeLeg === 2 ? 2 : 1,
            },
          });
        }

        if (instrumentMode === 'paut') {
          const sweepIdx = Math.floor(phaseSec * 7) % 7 - 3;
          for (let fan = -3; fan <= 3; fan++) {
            const fanAngle = leg1IdAngle + fan * 0.036;
            const fx = pipeCenterX + visualInnerR * Math.cos(fanAngle);
            const fy = pipeCenterY + visualInnerR * Math.sin(fanAngle);
            const isSweep = fan === sweepIdx;
            ctx.strokeStyle = isSweep ? 'rgba(253, 224, 71, 0.56)' : 'rgba(245, 158, 11, 0.16)';
            ctx.lineWidth = isSweep ? 1.8 : 1;
            ctx.beginPath();
            ctx.moveTo(probeX, probeY);
            ctx.lineTo(fx, fy);
            ctx.stroke();
          }
        }

        // Leg 1 Ray + Traveling Wave Packets
        ctx.strokeStyle = activeLeg === 1 && isHit ? 'rgba(244, 63, 94, 0.9)' : 'rgba(56, 189, 248, 0.9)';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(probeX, probeY);
        ctx.lineTo(idBounceX, idBounceY);
        ctx.stroke();
        if (shouldAnimate) {
          drawWavePacketDots(probeX, probeY, idBounceX, idBounceY, packetPhase, 3, '#7dd3fc', 2.4);
        }

        // Leg 2 Ray off Curved Inner Wall
        if (!isStraightZeroBeam) {
          if (isHit && activeLeg === 1 && reflectionBreakdown.shadowZoneActive) {
            ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
            ctx.setLineDash([3, 4]);
            ctx.lineWidth = 1.1;
          } else {
            const bypassAlpha = isHit && activeLeg === 1 ? Math.max(0.28, reflectionBreakdown.transmittedBypassPct / 100) : 0.88;
            ctx.strokeStyle =
              activeLeg === 2 && isHit
                ? `rgba(244, 63, 94, ${bypassAlpha.toFixed(2)})`
                : `rgba(245, 158, 11, ${bypassAlpha.toFixed(2)})`;
            ctx.lineWidth = 1.9;
          }
          ctx.beginPath();
          ctx.moveTo(idBounceX, idBounceY);
          ctx.lineTo(odBounceX, odBounceY);
          ctx.stroke();
          ctx.setLineDash([]);
          if (shouldAnimate && !(isHit && activeLeg === 1 && reflectionBreakdown.shadowZoneActive)) {
            drawWavePacketDots(idBounceX, idBounceY, odBounceX, odBounceY, packetPhase + 0.35, 3, '#fde047', 2.1);
          }
        }

        if (isHit) {
          const echoAlpha = Math.max(0.5, Math.min(0.96, reflectionBreakdown.reflectedToProbePct / 100));
          ctx.strokeStyle = `rgba(52, 211, 153, ${echoAlpha.toFixed(2)})`;
          ctx.setLineDash([4, 3]);
          ctx.lineWidth = reflectionBreakdown.shadowZoneActive ? 2.5 : 2.0;
          ctx.beginPath();
          if (activeLeg === 1) {
            ctx.moveTo(flawCanvasX, flawCanvasY);
            ctx.lineTo(probeX, probeY);
          } else {
            ctx.moveTo(flawCanvasX, flawCanvasY);
            ctx.lineTo(idBounceX, idBounceY);
            ctx.lineTo(probeX, probeY);
          }
          ctx.stroke();
          ctx.setLineDash([]);
          if (shouldAnimate) {
            if (activeLeg === 1) {
              drawWavePacketDots(flawCanvasX, flawCanvasY, probeX, probeY, packetPhase * 1.15, 3, '#34d399', 2.5);
            } else {
              drawWavePacketDots(flawCanvasX, flawCanvasY, idBounceX, idBounceY, packetPhase * 1.15, 2, '#34d399', 2.2);
              drawWavePacketDots(idBounceX, idBounceY, probeX, probeY, packetPhase * 1.15 + 0.45, 2, '#34d399', 2.3);
            }
          }
        }
      }

      // Top-Right Live Corner Badge inside Canvas
      ctx.fillStyle = isHit ? 'rgba(136, 19, 55, 0.85)' : 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(width - 178, 8, 170, 22);
      ctx.strokeStyle = isHit ? 'rgba(244, 63, 94, 0.7)' : 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(width - 178, 8, 170, 22);
      ctx.fillStyle = isHit ? '#fda4af' : '#7dd3fc';
      ctx.font = 'bold 9.5px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(
        isHit ? `● ECHO LOCK · LEG ${activeLeg} · ${echoAmplitudePct}%` : `○ CLEAR · ${gainDb.toFixed(1)} dB`,
        width - 14,
        22
      );

      // Bottom High-Density HUD Strip inside Weld Canvas
      ctx.fillStyle = 'rgba(7, 12, 26, 0.90)';
      ctx.fillRect(10, height - 28, width - 20, 22);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.strokeRect(10, height - 28, width - 20, 22);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '9.5px monospace';
      ctx.textAlign = 'left';
      const waveTag = waveMode === 'longitudinal' ? 'L-WAVE ⇄' : 'S-WAVE ⇅';
      const reflTag = reflectionBreakdown.shadowZoneActive
        ? `FULL REFL ${reflectionBreakdown.reflectedToProbePct}%`
        : reflectionBreakdown.regime === 'flaw_partial'
        ? `PARTIAL ${reflectionBreakdown.reflectedToProbePct}% / PASS ${reflectionBreakdown.transmittedBypassPct}%`
        : 'BACKWALL 100%';
      ctx.fillText(
        `${waveTag} · ${reflTag} · λ=${beamConeMetrics.wavelengthMm.toFixed(2)}mm · N_eff=${beamConeMetrics.effectiveNearFieldInSpecimenMm.toFixed(1)}mm · S=${calculatedSoundPathMm.toFixed(1)} · D=${calculatedDepthMm.toFixed(1)} · -6dB=±${beamConeMetrics.halfAngleMinus6dBDeg.toFixed(1)}°`,
        18,
        height - 14
      );
    };

    const tick = () => {
      const elapsedSec = (Date.now() - startMs) / 1000;
      renderWeldFrame(elapsedSec);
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
    pipeOuterDiameterMm,
    plateThicknessMm,
    capWidthMm,
    currentFlaw,
    flawNominalDepthMm,
    probeIndexXmm,
    probeSeamYmm,
    effectiveBeamAngleDeg,
    isStraightZeroBeam,
    instrumentMode,
    pautApertureElements,
    pautFocalDepthMm,
    beamConeMetrics,
    showBeamConeOverlay,
    showNearFieldAndWavefronts,
    isHit,
    activeLeg,
    halfSkipSurfaceMm,
    fullSkipSurfaceMm,
    isFrozen,
    waveMode,
    reflectionRegime,
    flawScatterMode,
    reflectionBreakdown.regime,
    reflectionBreakdown.reflectedToProbePct,
    reflectionBreakdown.reflectedOffAxisPct,
    reflectionBreakdown.transmittedBypassPct,
    reflectionBreakdown.shadowZoneActive,
    calculatedSoundPathMm,
    calculatedDepthMm,
    echoAmplitudePct,
    gainDb,
    pautMinAngleDeg,
    pautMaxAngleDeg,
  ]);

  // ---------------------------------------------------------------------------
  // 2. Render Digital A-Scan Oscilloscope (60fps Glowing Phosphor Trace)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const canvas = aScanCanvasRef.current;
    if (!canvas || isFrozen) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startMs = Date.now();
    let peakSynced = false;

    const drawAScanFrame = (phaseSec: number) => {
      const width = canvas.width;
      const height = canvas.height;

      // Subtle CRT phosphor background vignette
      const crtBg = ctx.createRadialGradient(width * 0.5, height * 0.45, 25, width * 0.5, height * 0.5, width * 0.65);
      crtBg.addColorStop(0, '#071326');
      crtBg.addColorStop(0.65, '#030816');
      crtBg.addColorStop(1, '#01030a');
      ctx.fillStyle = crtBg;
      ctx.fillRect(0, 0, width, height);

      // Leg 1 (0 -> ½S) & Leg 2 (½S -> FS) Sound-Path Zone Shading
      const halfSkipSoundPathMm = isStraightZeroBeam ? plateThicknessMm : plateThicknessMm / Math.max(0.25, cosTheta);
      const fullSkipSoundPathMm = halfSkipSoundPathMm * 2;
      const xHalfSkip = ((halfSkipSoundPathMm - displayDelayMm) / rangeMm) * width;
      const xFullSkip = ((fullSkipSoundPathMm - displayDelayMm) / rangeMm) * width;

      if (!isStraightZeroBeam) {
        if (xHalfSkip > 0) {
          ctx.fillStyle = 'rgba(14, 165, 233, 0.045)';
          ctx.fillRect(0, 0, Math.min(width, xHalfSkip), height);
        }
        if (xFullSkip > xHalfSkip && xFullSkip > 0 && xHalfSkip < width) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.045)';
          ctx.fillRect(Math.max(0, xHalfSkip), 0, Math.min(width, xFullSkip) - Math.max(0, xHalfSkip), height);
        }
      }

      // 10x10 Major/Minor Graticule Grid
      ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * height;
        ctx.strokeStyle = i === 5 && rectification === 'rf' ? 'rgba(148, 163, 184, 0.55)' : i % 2 === 0 ? 'rgba(51, 65, 85, 0.72)' : 'rgba(30, 41, 59, 0.45)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
        if (i > 0 && i < 10 && i % 2 === 0) {
          ctx.fillStyle = '#64748b';
          ctx.font = '8px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(rectification === 'rf' ? `${100 - i * 20}%` : `${100 - i * 10}%`, 4, y - 2);
        }
      }
      for (let i = 0; i <= 10; i++) {
        const x = (i / 10) * width;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(51, 65, 85, 0.72)' : 'rgba(30, 41, 59, 0.45)';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
        if (i > 0 && i < 10) {
          ctx.fillStyle = '#64748b';
          ctx.font = '8px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`${Math.round(displayDelayMm + (i / 10) * rangeMm)}`, x, height - 3);
        }
      }

      // Draw ½S and FS Leg Boundary Lines
      if (!isStraightZeroBeam) {
        ctx.setLineDash([3, 4]);
        ctx.lineWidth = 1.1;
        if (xHalfSkip > 10 && xHalfSkip < width - 10) {
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.48)';
          ctx.beginPath();
          ctx.moveTo(xHalfSkip, 0);
          ctx.lineTo(xHalfSkip, height);
          ctx.stroke();
          ctx.fillStyle = '#7dd3fc';
          ctx.font = 'bold 8px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`½S (${halfSkipSoundPathMm.toFixed(0)})`, xHalfSkip + 3, height - 13);
        }
        if (xFullSkip > 10 && xFullSkip < width - 10) {
          ctx.strokeStyle = 'rgba(245, 158, 11, 0.48)';
          ctx.beginPath();
          ctx.moveTo(xFullSkip, 0);
          ctx.lineTo(xFullSkip, height);
          ctx.stroke();
          ctx.fillStyle = '#fcd34d';
          ctx.font = 'bold 8px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(`FS (${fullSkipSoundPathMm.toFixed(0)})`, xFullSkip + 3, height - 13);
        }
        ctx.setLineDash([]);
      }

      // Near-Field (Fresnel Interference Zone: 0 -> N_eff) Shaded Overlay
      if (showNearFieldAndWavefronts && beamConeMetrics.effectiveNearFieldInSpecimenMm > displayDelayMm) {
        const nfEndPx = Math.min(
          width,
          Math.max(0, ((beamConeMetrics.effectiveNearFieldInSpecimenMm - displayDelayMm) / rangeMm) * width)
        );
        if (nfEndPx > 2) {
          ctx.fillStyle = 'rgba(168, 85, 247, 0.14)';
          ctx.fillRect(0, 0, nfEndPx, height);
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(nfEndPx, 0);
          ctx.lineTo(nfEndPx, height);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#e9d5ff';
          ctx.font = 'bold 8.5px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(
            `NEAR FIELD (N_eff=${beamConeMetrics.effectiveNearFieldInSpecimenMm.toFixed(1)}mm)`,
            Math.max(4, Math.min(nfEndPx + 4, width - 185)),
            12
          );
        }
      }

      // Traveling Timebase Phosphor Sync Sweep Bar
      if (!prefersReducedMotion) {
        const sweepX = ((phaseSec * 190) % (width + 60)) - 30;
        const sweepGrad = ctx.createLinearGradient(sweepX - 36, 0, sweepX + 4, 0);
        sweepGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
        sweepGrad.addColorStop(1, isAlarmTriggered ? 'rgba(244, 63, 94, 0.14)' : 'rgba(34, 211, 238, 0.14)');
        ctx.fillStyle = sweepGrad;
        ctx.fillRect(sweepX - 36, 0, 40, height);
      }

      // 80% FSH Reference Line
      const y80 = 0.2 * height;
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.28)';
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(0, y80);
      ctx.lineTo(width, y80);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.65)';
      ctx.font = '7.5px monospace';
      ctx.textAlign = 'right';
      ctx.fillText('80% REF', width - 4, y80 - 3);

      // Draw DAC Curves (100% DAC, -6dB, -14dB) with End Labels
      if (isDacEnabled && dacPoints.length >= 2 && rectification !== 'rf') {
        const drawDacMultiplier = (mult: number, color: string, dashed: boolean, tag: string) => {
          ctx.strokeStyle = color;
          ctx.lineWidth = mult === 1.0 ? 1.8 : 1.3;
          if (dashed) ctx.setLineDash([4, 3]);
          ctx.beginPath();
          let lastX = 0;
          let lastY = 0;
          dacPoints.forEach((pt, idx) => {
            const x = ((pt.soundPathMm - displayDelayMm) / rangeMm) * width;
            const y = (1 - Math.min(100, pt.amplitudePct * mult) / 100) * height;
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            lastX = x;
            lastY = y;
          });
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = color;
          ctx.font = 'bold 7.5px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(tag, Math.min(width - 42, lastX + 4), Math.max(10, lastY + 2));
        };
        drawDacMultiplier(1.0, '#f59e0b', false, '100%');
        drawDacMultiplier(0.5, 'rgba(234, 179, 8, 0.78)', true, '-6dB');
        drawDacMultiplier(0.2, 'rgba(56, 189, 248, 0.65)', true, '-14dB');
      }

      // Step underdamped spring oscillator before drawing the live decay curve, marker, and echo spike
      const sp = ascanDecaySpringRef.current;
      if (Math.abs(sp.lastTargetDepthMm - flawNominalDepthMm) > 0.05) {
        sp.lastTargetDepthMm = flawNominalDepthMm;
        sp.pulseAge = 0;
        if (depthSyncSource === '3d') {
          sp.entrance = 0;
          sp.entranceVel = 1.65;
        }
      }
      if (prefersReducedMotion) {
        sp.depthMm = flawNominalDepthMm;
        sp.depthVel = 0;
        sp.echoPct = liveDecayAtCurrentDepth.echoPct;
        sp.echoVel = 0;
        sp.entrance = 1;
        sp.entranceVel = 0;
        sp.pulseAge = 1;
      } else {
        const dt = 0.016;
        const k = 210;
        const c = 17;
        sp.depthVel += ((flawNominalDepthMm - sp.depthMm) * k - sp.depthVel * c) * dt;
        sp.depthMm = Math.max(0.5, sp.depthMm + sp.depthVel * dt);
        sp.echoVel += ((liveDecayAtCurrentDepth.echoPct - sp.echoPct) * k - sp.echoVel * c) * dt;
        sp.echoPct = Math.max(2, Math.min(100, sp.echoPct + sp.echoVel * dt));
        sp.entranceVel += ((1 - sp.entrance) * 240 - sp.entranceVel * 15) * dt;
        sp.entrance = Math.max(0, Math.min(1.24, sp.entrance + sp.entranceVel * dt));
        if (Math.abs(1 - sp.entrance) < 0.004 && Math.abs(sp.entranceVel) < 0.01) {
          sp.entrance = 1;
          sp.entranceVel = 0;
        }
        sp.pulseAge = Math.min(1, sp.pulseAge + dt * 2.2);
      }

      // Live Bidirectional 3D Depth vs. Echo Amplitude Decay Curve (1/r + α·S) with Spring Entrance Physics
      if (rectification !== 'rf' && effectiveBeamAngleDeg > 0 && cosTheta > 0.15) {
        const minPathMm = Math.max(1, displayDelayMm);
        const maxPathMm = displayDelayMm + rangeMm;
        const targetRefRatio = sp.echoPct / Math.max(1, liveDecayAtCurrentDepth.echoPct);
        const clampedSpringRatio = Math.max(0.65, Math.min(1.22, targetRefRatio));
        const entranceRevealT = prefersReducedMotion ? 1 : Math.min(1, Math.max(0.12, sp.entrance));
        const entranceLiftScale = prefersReducedMotion
          ? 1
          : Math.max(0.55, Math.min(1.16, 0.62 + 0.38 * sp.entrance));
        const entranceAlpha = prefersReducedMotion ? 1 : Math.min(1, Math.max(0.28, 0.3 + 0.7 * sp.entrance));
        ctx.save();
        ctx.globalAlpha = entranceAlpha;
        ctx.strokeStyle =
          syncedDepthMm !== null || flawOrientTelemetry?.userAdjustedDepth
            ? 'rgba(34, 211, 238, 0.94)'
            : 'rgba(34, 211, 238, 0.45)';
        ctx.lineWidth =
          syncedDepthMm !== null || flawOrientTelemetry?.userAdjustedDepth
            ? 1.85 + (1 - Math.min(1, sp.pulseAge)) * 0.9
            : 1.15;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        const decaySteps = 44;
        const visibleSteps = Math.max(2, Math.round(decaySteps * entranceRevealT));
        const curvePts: Array<{ x: number; y: number }> = [];
        for (let i = 0; i <= visibleSteps; i++) {
          const sMm = minPathMm + ((maxPathMm - minPathMm) * i) / decaySteps;
          const dMm = Math.max(0.5, Math.min(plateThicknessMm, sMm * cosTheta));
          const sample = computeEchoDecaySample({
            depthMm: dMm,
            baseDepthMm: baseFlawNominalDepthMm,
            beamAngleDeg: effectiveBeamAngleDeg,
            waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
            refEchoPct: baseRefEchoPct,
          });
          const springYVal = Math.max(2, Math.min(100, sample.echoPct * clampedSpringRatio * entranceLiftScale));
          const x = ((sMm - displayDelayMm) / rangeMm) * width;
          const y = (1 - springYVal / 100) * height;
          curvePts.push({ x, y });
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // Soft spring glow ribbon while entering/settling
        if (!prefersReducedMotion && (sp.pulseAge < 1 || sp.entrance !== 1) && curvePts.length > 1) {
          ctx.beginPath();
          curvePts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.lineTo(curvePts[curvePts.length - 1].x, height);
          ctx.lineTo(curvePts[0].x, height);
          ctx.closePath();
          ctx.fillStyle = `rgba(34, 211, 238, ${((1 - sp.pulseAge) * 0.16).toFixed(3)})`;
          ctx.fill();
        }

        // Spring-animated active marker dot + expanding ripple ring on the live A-Scan decay curve
        const springPathMm = sp.depthMm / Math.max(0.15, cosTheta);
        const ax = ((springPathMm - displayDelayMm) / rangeMm) * width;
        const ay = (1 - Math.min(100, sp.echoPct * entranceLiftScale) / 100) * height;
        if (ax >= 0 && ax <= width) {
          if (sp.pulseAge < 1) {
            const rippleR = 4.5 + sp.pulseAge * 15;
            const rippleAlpha = (1 - sp.pulseAge) * 0.72;
            ctx.strokeStyle = `rgba(34, 211, 238, ${rippleAlpha.toFixed(3)})`;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(ax, ay, rippleR, 0, Math.PI * 2);
            ctx.stroke();
          }
          const markerR = prefersReducedMotion
            ? 4.2
            : 4.2 * Math.max(0.85, Math.min(1.42, 0.72 + 0.28 * sp.entrance));
          ctx.fillStyle = '#fb7185';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(ax, ay, markerR, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#67e8f9';
          ctx.font = 'bold 7.5px monospace';
          ctx.textAlign = ax > width - 110 ? 'right' : 'left';
          ctx.fillText(
            `DECAY d=${sp.depthMm.toFixed(1)}mm ${Math.round(sp.echoPct)}%`,
            ax > width - 110 ? ax - 7 : ax + 7,
            Math.max(10, ay - 5)
          );
        }
        ctx.restore();
      }

      // Gate A & Gate B Bars with Flashing Alarm Aura
      const drawGate = (start: number, gw: number, thresh: number, color: string, label: string, alarm: boolean) => {
        const gx = ((start - displayDelayMm) / rangeMm) * width;
        const gWidthPx = (gw / rangeMm) * width;
        const gy = rectification === 'rf' ? height / 2 - (thresh / 200) * height : (1 - thresh / 100) * height;
        if (alarm) {
          const glow = 0.08 + 0.1 * Math.abs(Math.sin(phaseSec * 7.5));
          ctx.fillStyle = `rgba(244, 63, 94, ${glow.toFixed(2)})`;
          ctx.fillRect(gx, gy - 14, gWidthPx, 14);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = alarm ? 2.4 : 2;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.lineTo(gx + gWidthPx, gy);
        ctx.moveTo(gx, gy - 5);
        ctx.lineTo(gx, gy + 5);
        ctx.moveTo(gx + gWidthPx, gy - 5);
        ctx.lineTo(gx + gWidthPx, gy + 5);
        ctx.stroke();
        ctx.fillStyle = color;
        ctx.font = 'bold 8.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(label, gx + 3, gy - 6);
      };

      drawGate(gateAStartMm, gateAWidthMm, gateAThresholdPct, isAlarmTriggered ? '#f43f5e' : '#22d3ee', `GATE A (${gateAThresholdPct}%)`, isAlarmTriggered);
      drawGate(gateBStartMm, gateBWidthMm, gateBThresholdPct, '#f59e0b', `GATE B (${gateBThresholdPct}%)`, false);

      // Synthesize Live Shimmering Waveform Samples
      const numPoints = 360;
      const waveSamples = new Array<number>(numPoints).fill(0);

      const filterNoiseScale = bandpassFilter === 'broadband' ? 1.85 : 0.78;
      for (let i = 0; i < numPoints; i++) {
        const rawGrass =
          (Math.sin(i * 0.7 + phaseSec * 14) * 0.95 + Math.cos(i * 1.9 - phaseSec * 21) * 0.65) * filterNoiseScale;
        waveSamples[i] = Math.abs(rawGrass) < rejectPct * 0.15 ? 0 : rawGrass;
      }

      // Initial Main Bang at S = 0 with subtle jitter
      const jitter = 0.97 + 0.03 * Math.sin(phaseSec * 18);
      if (displayDelayMm < 8) {
        for (let i = 0; i < 18; i++) {
          const env = Math.exp(-Math.pow((i - 2) / 3.8, 2));
          waveSamples[i] += 94 * jitter * env * (rectification === 'rf' ? Math.cos(i * 1.5) : 1);
        }
      }

      // Defect Echo Envelope across all 5 acoustic waveform signatures (spring-smoothed echo height)
      const springEchoFactor = Math.max(
        0.55,
        Math.min(1.22, sp.echoPct / Math.max(1, liveDecayAtCurrentDepth.echoPct))
      );
      const displayedEchoAmp = Math.min(100, echoAmplitudePct * springEchoFactor);
      if (isHit && echoAmplitudePct > 0) {
        const peakIdx = Math.round(((calculatedSoundPathMm - displayDelayMm) / rangeMm) * numPoints);
        const pulseWidth = damping === '50_ohm' ? 10 : 16;
        const echoBreath = 0.96 + 0.04 * Math.sin(phaseSec * 9.5);

        for (let i = -pulseWidth; i <= pulseWidth; i++) {
          const idx = peakIdx + i;
          if (idx >= 0 && idx < numPoints) {
            let env = Math.exp(-Math.pow(i / (pulseWidth / 2.4), 2));
            if (currentFlaw.echoWaveformType === 'jagged_multipeak') {
              env *= 0.72 + 0.35 * Math.abs(Math.sin(i * 0.9));
            } else if (currentFlaw.echoWaveformType === 'dense_cluster') {
              env *= 0.55 + 0.45 * Math.abs(Math.cos(i * 1.45));
            }
            const osc = Math.cos(i * (probeFrequencyMhz * 0.35));
            let sampleVal = 0;
            if (rectification === 'full') sampleVal = displayedEchoAmp * echoBreath * env * Math.abs(osc);
            else if (rectification === 'positive') sampleVal = displayedEchoAmp * echoBreath * env * Math.max(0, osc);
            else if (rectification === 'negative') sampleVal = displayedEchoAmp * echoBreath * env * Math.max(0, -osc);
            else sampleVal = displayedEchoAmp * echoBreath * env * osc;
            waveSamples[idx] += sampleVal;
          }
        }

        // Upper Crack Tip Diffraction Echo for sharp_spike_tip flaws
        if (currentFlaw.echoWaveformType === 'sharp_spike_tip') {
          const tipPathMm = Math.max(2, calculatedSoundPathMm - currentFlaw.heightMm / cosTheta);
          const tipIdx = Math.round(((tipPathMm - displayDelayMm) / rangeMm) * numPoints);
          for (let i = -6; i <= 6; i++) {
            const idx = tipIdx + i;
            if (idx >= 0 && idx < numPoints) {
              const env = Math.exp(-Math.pow(i / 2.5, 2));
              waveSamples[idx] += echoAmplitudePct * 0.28 * echoBreath * env * Math.abs(Math.cos(i * 1.3));
            }
          }
        }

        // Multiple echo train for base_lamination
        if (currentFlaw.echoWaveformType === 'backwall_loss') {
          const secondMultIdx = Math.round(((calculatedSoundPathMm * 2 - displayDelayMm) / rangeMm) * numPoints);
          for (let i = -7; i <= 7; i++) {
            const idx = secondMultIdx + i;
            if (idx >= 0 && idx < numPoints) {
              const env = Math.exp(-Math.pow(i / 3.0, 2));
              waveSamples[idx] += echoAmplitudePct * 0.52 * echoBreath * env * Math.abs(Math.cos(i * 1.2));
            }
          }
        }
      }

      // Peak Envelope Hold Memory (sync React state once per change to avoid 60fps re-renders)
      if (isPeakHoldActive && rectification !== 'rf') {
        const nextEnv =
          peakEnvelope.length === numPoints
            ? peakEnvelope.map((prev, i) => Math.max(prev, Math.max(0, waveSamples[i])))
            : waveSamples.map((v) => Math.max(0, v));

        ctx.strokeStyle = 'rgba(244, 63, 94, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let i = 0; i < numPoints; i++) {
          const x = (i / (numPoints - 1)) * width;
          const y = height - (Math.min(100, nextEnv[i]) / 100) * height;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        if (!peakSynced && nextEnv.some((val, i) => val > (peakEnvelope[i] ?? -1))) {
          peakSynced = true;
          setPeakEnvelope(nextEnv);
        }
      }

      // Translucent Area Fill Under Rectified Waveform
      const traceColor = isAlarmTriggered ? '#fb7185' : '#34d399';
      if (rectification !== 'rf') {
        const areaGrad = ctx.createLinearGradient(0, 0, 0, height);
        areaGrad.addColorStop(0, isAlarmTriggered ? 'rgba(244, 63, 94, 0.28)' : 'rgba(52, 211, 153, 0.24)');
        areaGrad.addColorStop(1, 'rgba(2, 6, 23, 0.02)');
        ctx.fillStyle = areaGrad;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i < numPoints; i++) {
          const x = (i / (numPoints - 1)) * width;
          const amp = Math.min(100, Math.max(0, waveSamples[i]));
          ctx.lineTo(x, height - (amp / 100) * height);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();
      }

      // Soft Phosphor Outer Bloom Pass
      ctx.strokeStyle = isAlarmTriggered ? 'rgba(244, 63, 94, 0.32)' : 'rgba(52, 211, 153, 0.28)';
      ctx.lineWidth = 4.2;
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const x = (i / (numPoints - 1)) * width;
        const y =
          rectification === 'rf'
            ? height / 2 - (Math.max(-100, Math.min(100, waveSamples[i])) / 100) * (height * 0.46)
            : height - (Math.min(100, Math.max(0, waveSamples[i])) / 100) * height;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Sharp Core A-Scan Waveform Trace
      ctx.strokeStyle = traceColor;
      ctx.lineWidth = 1.75;
      ctx.beginPath();
      for (let i = 0; i < numPoints; i++) {
        const x = (i / (numPoints - 1)) * width;
        const y =
          rectification === 'rf'
            ? height / 2 - (Math.max(-100, Math.min(100, waveSamples[i])) / 100) * (height * 0.46)
            : height - (Math.min(100, Math.max(0, waveSamples[i])) / 100) * height;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Digital Peak Callout Framed HUD + Pulsing Target Ring
      if (isHit && echoAmplitudePct > 0) {
        const peakX = ((calculatedSoundPathMm - displayDelayMm) / rangeMm) * width;
        const peakY =
          rectification === 'rf'
            ? height / 2 - (echoAmplitudePct / 100) * (height * 0.45)
            : (1 - echoAmplitudePct / 100) * height;
        const ringR = 5 + ((phaseSec * 14) % 9);
        ctx.strokeStyle = `rgba(251, 113, 133, ${Math.max(0, 1 - ringR / 14).toFixed(2)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(peakX, peakY, ringR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(peakX, peakY, 3.6, 0, Math.PI * 2);
        ctx.fill();

        const boxW = 304;
        const boxX = Math.max(8, Math.min(width - boxW - 8, peakX - boxW / 2));
        const boxY = Math.max(6, peakY - 26);
        ctx.fillStyle = 'rgba(7, 13, 28, 0.90)';
        ctx.fillRect(boxX, boxY, boxW, 18);
        ctx.strokeStyle = isAlarmTriggered ? 'rgba(244, 63, 94, 0.7)' : 'rgba(34, 211, 238, 0.55)';
        ctx.lineWidth = 1;
        ctx.strokeRect(boxX, boxY, boxW, 18);

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(
          `S=${calculatedSoundPathMm.toFixed(1)} · D=${calculatedDepthMm.toFixed(1)} · ${echoAmplitudePct}% FSH (${pctOfDac}% DAC)`,
          boxX + 6,
          boxY + 12
        );
      }
    };

    const tick = () => {
      drawAScanFrame((Date.now() - startMs) / 1000);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };
    tick();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [
    rangeMm,
    displayDelayMm,
    isDacEnabled,
    dacPoints,
    gateAStartMm,
    gateAWidthMm,
    gateAThresholdPct,
    gateBStartMm,
    gateBWidthMm,
    gateBThresholdPct,
    isAlarmTriggered,
    isHit,
    echoAmplitudePct,
    calculatedSoundPathMm,
    calculatedDepthMm,
    pctOfDac,
    rectification,
    damping,
    bandpassFilter,
    rejectPct,
    probeFrequencyMhz,
    currentFlaw,
    cosTheta,
    isStraightZeroBeam,
    plateThicknessMm,
    isFrozen,
    isPeakHoldActive,
    showNearFieldAndWavefronts,
    beamConeMetrics.effectiveNearFieldInSpecimenMm,
    effectiveBeamAngleDeg,
    waveMode,
    baseFlawNominalDepthMm,
    baseRefEchoPct,
    flawNominalDepthMm,
    syncedDepthMm,
    depthSyncSource,
    flawOrientTelemetry?.userAdjustedDepth,
    liveDecayAtCurrentDepth.soundPathMm,
    liveDecayAtCurrentDepth.echoPct,
  ]);

  // ---------------------------------------------------------------------------
  // 3. Render PAUT Sectorial S-Scan + Encoded Top C-Scan Views (When PAUT Active)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (instrumentMode !== 'paut' || activeStep !== 'scan_inspect') return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let sRafId = 0;
    const sCanvas = pautSScanCanvasRef.current;
    const targetSIntensity = Number(Math.max(0.18, longitudinalFactor * liveSscanDecayFactor).toFixed(3));
    const renderSScan = (
      drawDepthMm: number,
      drawFocalMm: number,
      drawIntensity: number,
      drawEntrance: number,
      drawPulseAge: number
    ) => {
      if (!sCanvas) return;
      const ctx = sCanvas.getContext('2d');
      if (!ctx) return;
      const summary = renderModernPautSectorialScan(ctx, {
        width: sCanvas.width,
        height: sCanvas.height,
        plateThicknessMm,
        probeIndexOffsetMm: probeIndexXmm,
        minAngleDeg: pautMinAngleDeg,
        maxAngleDeg: pautMaxAngleDeg,
        selectedAngleDeg: pautCursorAngleDeg,
        apertureElements: pautApertureElements,
        focalDepthMm: drawFocalMm,
        gainDb,
        isTcgCalibrated: pautTcgEqualized,
        scanLawMode: pautSweepMode,
        specimenGeometry,
        pipeOdMm: pipeOuterDiameterMm,
        isWeldOverlayVisible: pautWeldOverlayVisible,
        showSkipMirror: pautShowSkipMirror,
        bevelConfig: {
          grooveType: pautGrooveType,
          bevelAngleDeg: pautBevelAngleDeg,
          rootGapMm: 2.0,
          rootFaceMm: 1.8,
          hazWidthMm: 2.5,
          capReinforcementMm: 1.6,
        },
        flaw: {
          id: currentFlaw.id,
          depthMm: drawDepthMm,
          heightMm: currentFlaw.heightMm,
          offsetFromCenterTowardsProbeMm: currentFlaw.distanceFromWeldCenterMm,
          isPlanar: currentFlaw.category === 'Planar',
          baseIntensity: drawIntensity,
        },
        showFocalBeamCone: showBeamConeOverlay,
        showSizingCaliper: true,
        caliperY1Mm: caliperU1Mm,
        caliperY2Mm: caliperU2Mm,
        isAr,
      });

      // Live S-Scan Amplitude Decay Curve Rail (1/r + α·S) with Spring Entrance Animation
      if (effectiveBeamAngleDeg > 0 && plateThicknessMm > 1) {
        const railW = 74;
        const railRightX = sCanvas.width - 26;
        const railX = Math.max(summary.originX + 60, railRightX - railW);
        const topY = Math.max(24, summary.originY);
        const maxBottomY = sCanvas.height - 24;
        const plateBottomY = summary.originY + plateThicknessMm * summary.scalePxPerMm;
        const bottomY = Math.max(topY + 48, Math.min(maxBottomY, plateBottomY));
        const railH = bottomY - topY;
        const revealT = prefersReducedMotion ? 1 : Math.min(1, Math.max(0.12, drawEntrance));
        const liftScale = prefersReducedMotion ? 1 : Math.max(0.55, Math.min(1.16, 0.58 + 0.42 * drawEntrance));
        const alpha = prefersReducedMotion ? 1 : Math.min(1, Math.max(0.3, 0.32 + 0.68 * drawEntrance));

        ctx.save();
        ctx.globalAlpha = alpha;
        // Translucent rail backdrop left of OmniScan color bar
        ctx.fillStyle = 'rgba(2, 6, 23, 0.66)';
        ctx.fillRect(railX, topY - 12, railW, railH + 16);
        ctx.strokeStyle =
          drawPulseAge < 1 ? `rgba(103, 232, 249, ${(0.38 + (1 - drawPulseAge) * 0.52).toFixed(3)})` : 'rgba(34, 211, 238, 0.28)';
        ctx.lineWidth = drawPulseAge < 1 ? 1.35 : 0.9;
        ctx.strokeRect(railX, topY - 12, railW, railH + 16);

        // Micro grid & header
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(railX + railW * 0.5, topY);
        ctx.lineTo(railX + railW * 0.5, bottomY);
        ctx.stroke();

        ctx.fillStyle = '#67e8f9';
        ctx.font = 'bold 6.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('DECAY %', railX + 4, topY - 4);

        const sDecayAngle = Math.max(15, pautCursorAngleDeg || effectiveBeamAngleDeg);
        const sDecaySteps = 28;
        const visibleSteps = Math.max(2, Math.round(sDecaySteps * revealT));
        const sPts: Array<{ x: number; y: number }> = [];
        for (let i = 0; i <= visibleSteps; i++) {
          const frac = i / sDecaySteps;
          const dMm = Math.max(0.5, Math.min(plateThicknessMm, 0.5 + frac * (plateThicknessMm - 0.5)));
          const sSample = computeEchoDecaySample({
            depthMm: dMm,
            baseDepthMm: baseFlawNominalDepthMm,
            beamAngleDeg: sDecayAngle,
            waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
            refEchoPct: baseRefEchoPct,
          });
          const ampPct = Math.max(2, Math.min(100, sSample.echoPct * liftScale));
          const px = railX + 4 + (ampPct / 100) * (railW - 8);
          const py = topY + frac * railH;
          sPts.push({ x: px, y: py });
        }

        // Settling glow ribbon fill
        if (!prefersReducedMotion && (drawPulseAge < 1 || drawEntrance !== 1) && sPts.length > 1) {
          ctx.beginPath();
          ctx.moveTo(railX + 4, sPts[0].y);
          sPts.forEach((pt) => ctx.lineTo(pt.x, pt.y));
          ctx.lineTo(railX + 4, sPts[sPts.length - 1].y);
          ctx.closePath();
          ctx.fillStyle = `rgba(34, 211, 238, ${((1 - drawPulseAge) * 0.22).toFixed(3)})`;
          ctx.fill();
        }

        // Crisp decay curve stroke
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.95)';
        ctx.lineWidth = drawPulseAge < 1 ? 2.1 : 1.5;
        ctx.beginPath();
        sPts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.stroke();

        // Active depth marker dot + expanding ripple ring on S-Scan decay curve
        const activeFrac = Math.max(0, Math.min(1, (drawDepthMm - 0.5) / Math.max(0.5, plateThicknessMm - 0.5)));
        const activeSample = computeEchoDecaySample({
          depthMm: Math.max(0.5, Math.min(plateThicknessMm, drawDepthMm)),
          baseDepthMm: baseFlawNominalDepthMm,
          beamAngleDeg: sDecayAngle,
          waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
          refEchoPct: baseRefEchoPct,
        });
        const mx = railX + 4 + (Math.max(2, Math.min(100, activeSample.echoPct * liftScale)) / 100) * (railW - 8);
        const my = topY + activeFrac * railH;
        if (drawPulseAge < 1) {
          const rR = 4 + drawPulseAge * 12;
          ctx.strokeStyle = `rgba(34, 211, 238, ${((1 - drawPulseAge) * 0.72).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(mx, my, rR, 0, Math.PI * 2);
          ctx.stroke();
        }
        const mRad = prefersReducedMotion
          ? 3.4
          : 3.4 * Math.max(0.85, Math.min(1.4, 0.72 + 0.28 * drawEntrance));
        ctx.fillStyle = '#fb7185';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(mx, my, mRad, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 6.5px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`${Math.round(activeSample.echoPct)}%`, railRightX - 3, Math.min(bottomY - 2, my - 5));
        ctx.restore();
      }
    };

    if (sCanvas) {
      const ssp = sscanDecaySpringRef.current;
      if (Math.abs(ssp.lastTargetDepthMm - flawNominalDepthMm) > 0.05) {
        ssp.lastTargetDepthMm = flawNominalDepthMm;
        ssp.pulseAge = 0;
        if (depthSyncSource === '3d') {
          ssp.entrance = 0;
          ssp.entranceVel = 1.65;
        }
      }
      if (prefersReducedMotion) {
        ssp.depthMm = flawNominalDepthMm;
        ssp.depthVel = 0;
        ssp.focalMm = pautFocalDepthMm;
        ssp.focalVel = 0;
        ssp.intensity = targetSIntensity;
        ssp.intensityVel = 0;
        ssp.entrance = 1;
        ssp.entranceVel = 0;
        ssp.pulseAge = 1;
        renderSScan(ssp.depthMm, ssp.focalMm, ssp.intensity, ssp.entrance, ssp.pulseAge);
      } else {
        const sTick = () => {
          const dt = 0.016;
          const k = 210;
          const c = 18;
          ssp.depthVel += ((flawNominalDepthMm - ssp.depthMm) * k - ssp.depthVel * c) * dt;
          ssp.depthMm = Math.max(0.5, ssp.depthMm + ssp.depthVel * dt);
          ssp.focalVel += ((pautFocalDepthMm - ssp.focalMm) * k - ssp.focalVel * c) * dt;
          ssp.focalMm = Math.max(4, Math.min(50, ssp.focalMm + ssp.focalVel * dt));
          ssp.intensityVel += ((targetSIntensity - ssp.intensity) * k - ssp.intensityVel * c) * dt;
          ssp.intensity = Math.max(0.12, Math.min(1.2, ssp.intensity + ssp.intensityVel * dt));
          ssp.entranceVel += ((1 - ssp.entrance) * 240 - ssp.entranceVel * 15) * dt;
          ssp.entrance = Math.max(0, Math.min(1.24, ssp.entrance + ssp.entranceVel * dt));
          if (Math.abs(1 - ssp.entrance) < 0.004 && Math.abs(ssp.entranceVel) < 0.01) {
            ssp.entrance = 1;
            ssp.entranceVel = 0;
          }
          ssp.pulseAge = Math.min(1, ssp.pulseAge + dt * 2.2);
          renderSScan(ssp.depthMm, ssp.focalMm, ssp.intensity, ssp.entrance, ssp.pulseAge);
          const settled =
            Math.abs(flawNominalDepthMm - ssp.depthMm) < 0.04 &&
            Math.abs(ssp.depthVel) < 0.04 &&
            Math.abs(pautFocalDepthMm - ssp.focalMm) < 0.06 &&
            Math.abs(ssp.focalVel) < 0.06 &&
            Math.abs(targetSIntensity - ssp.intensity) < 0.008 &&
            Math.abs(ssp.intensityVel) < 0.008 &&
            Math.abs(1 - ssp.entrance) < 0.006 &&
            Math.abs(ssp.entranceVel) < 0.01 &&
            ssp.pulseAge >= 1;
          if (!settled) {
            sRafId = requestAnimationFrame(sTick);
          } else {
            ssp.depthMm = flawNominalDepthMm;
            ssp.depthVel = 0;
            ssp.focalMm = pautFocalDepthMm;
            ssp.focalVel = 0;
            ssp.intensity = targetSIntensity;
            ssp.intensityVel = 0;
            ssp.entrance = 1;
            ssp.entranceVel = 0;
            ssp.pulseAge = 1;
            renderSScan(ssp.depthMm, ssp.focalMm, ssp.intensity, ssp.entrance, ssp.pulseAge);
          }
        };
        sTick();
      }
    }

    // B) Animated Encoded Top C-Scan Thermal Strip (Y = 0..100mm along weld length)
    const cCanvas = pautCScanCanvasRef.current;
    let cRafId = 0;
    const cStartMs = Date.now();

    const drawCScanFrame = (phaseSec: number) => {
      if (!cCanvas) return;
      const ctx = cCanvas.getContext('2d');
      if (!ctx) return;
      const w = cCanvas.width;
      const h = cCanvas.height;

      ctx.fillStyle = '#030816';
      ctx.fillRect(0, 0, w, h);

      // Healthy weld matrix acoustic background band
      const bandGrad = ctx.createLinearGradient(0, 8, 0, h - 10);
      bandGrad.addColorStop(0, 'rgba(8, 47, 73, 0.25)');
      bandGrad.addColorStop(0.5, 'rgba(14, 116, 144, 0.30)');
      bandGrad.addColorStop(1, 'rgba(8, 47, 73, 0.25)');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, 8, w, h - 18);

      // Millimeter ruler grid ticks (every 10mm)
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.55)';
      ctx.font = '7.5px monospace';
      ctx.textAlign = 'center';
      for (let yMm = 0; yMm <= 100; yMm += 10) {
        const tx = (yMm / 100) * w;
        ctx.beginPath();
        ctx.moveTo(tx, 8);
        ctx.lineTo(tx, h - 10);
        ctx.stroke();
        if (yMm % 20 === 0 && yMm > 0 && yMm < 100) {
          ctx.fillText(`${yMm}mm`, tx, h - 1);
        }
      }

      // Weld bevel edges + centerline
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.lineTo(w, 14);
      ctx.moveTo(0, h - 16);
      ctx.lineTo(w, h - 16);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(0, (h - 2) / 2);
      ctx.lineTo(w, (h - 2) / 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Defect C-Scan Thermal Footprint with Subtle Breathing Hot Core
      const startX = ((currentFlaw.centerYmm - currentFlaw.lengthMm / 2) / 100) * w;
      const flawWidthPx = Math.max(10, (currentFlaw.lengthMm / 100) * w);
      const flawY = (h - 2) / 2 + (currentFlaw.distanceFromWeldCenterMm / 20) * (h * 0.28);
      const hotPulse = 0.86 + 0.14 * Math.sin(phaseSec * 5.2);

      // Soft outer thermal halo
      ctx.save();
      ctx.globalAlpha = 0.35 * hotPulse;
      ctx.fillStyle = '#0ea5e9';
      ctx.fillRect(startX - 5, flawY - 9, flawWidthPx + 10, 18);
      ctx.restore();

      const cGrad = ctx.createLinearGradient(startX, flawY, startX + flawWidthPx, flawY);
      cGrad.addColorStop(0, 'rgba(34, 197, 94, 0.7)');
      cGrad.addColorStop(0.22, 'rgba(245, 158, 11, 0.92)');
      cGrad.addColorStop(0.5, `rgba(244, 63, 94, ${hotPulse.toFixed(2)})`);
      cGrad.addColorStop(0.78, 'rgba(245, 158, 11, 0.92)');
      cGrad.addColorStop(1, 'rgba(34, 197, 94, 0.7)');
      ctx.fillStyle = cGrad;
      ctx.fillRect(startX, flawY - 5.5, flawWidthPx, 11);

      // Bright defect center ridge
      ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
      ctx.fillRect(startX + flawWidthPx * 0.34, flawY - 1.5, flawWidthPx * 0.32, 3);

      // Live Encoder Y Scanline + Top Caret Triangle
      const curEncoderPx = (probeSeamYmm / 100) * w;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(curEncoderPx, 0);
      ctx.lineTo(curEncoderPx, h - 9);
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(curEncoderPx, 8);
      ctx.lineTo(curEncoderPx - 4, 1);
      ctx.lineTo(curEncoderPx + 4, 1);
      ctx.closePath();
      ctx.fill();

      // -6 dB Y1 / Y2 Markers & Measured ΔL Span Bracket
      if (drop6dBY1 !== null) {
        const y1Px = (drop6dBY1 / 100) * w;
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(y1Px, 0);
        ctx.lineTo(y1Px, h - 9);
        ctx.stroke();
      }
      if (drop6dBY2 !== null) {
        const y2Px = (drop6dBY2 / 100) * w;
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(y2Px, 0);
        ctx.lineTo(y2Px, h - 9);
        ctx.stroke();
      }
      if (drop6dBY1 !== null && drop6dBY2 !== null) {
        const xMin = (Math.min(drop6dBY1, drop6dBY2) / 100) * w;
        const xMax = (Math.max(drop6dBY1, drop6dBY2) / 100) * w;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(xMin, 6);
        ctx.lineTo(xMax, 6);
        ctx.stroke();
        ctx.fillStyle = '#7dd3fc';
        ctx.font = 'bold 7.5px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ΔL=${Math.abs(drop6dBY2 - drop6dBY1).toFixed(1)}mm`, (xMin + xMax) / 2, 12);
      }

      // Color scale legend hint
      ctx.fillStyle = 'rgba(7, 13, 28, 0.85)';
      ctx.fillRect(w - 76, 1, 74, 8);
      const palGrad = ctx.createLinearGradient(w - 74, 0, w - 4, 0);
      palGrad.addColorStop(0, '#0284c7');
      palGrad.addColorStop(0.45, '#22c55e');
      palGrad.addColorStop(0.75, '#f59e0b');
      palGrad.addColorStop(1, '#f43f5e');
      ctx.fillStyle = palGrad;
      ctx.fillRect(w - 74, 2.5, 70, 5);
    };

    const cTick = () => {
      drawCScanFrame((Date.now() - cStartMs) / 1000);
      if (!prefersReducedMotion) {
        cRafId = requestAnimationFrame(cTick);
      }
    };
    cTick();
    return () => {
      if (sRafId) cancelAnimationFrame(sRafId);
      if (cRafId) cancelAnimationFrame(cRafId);
    };
  }, [
    instrumentMode,
    activeStep,
    pautMinAngleDeg,
    pautMaxAngleDeg,
    pautCursorAngleDeg,
    plateThicknessMm,
    specimenGeometry,
    probeIndexXmm,
    probeSeamYmm,
    longitudinalFactor,
    currentFlaw,
    flawNominalDepthMm,
    pautApertureElements,
    pautFocalDepthMm,
    pautTcgEqualized,
    pautSweepMode,
    pautWeldOverlayVisible,
    pautShowSkipMirror,
    pautGrooveType,
    pautBevelAngleDeg,
    pipeOuterDiameterMm,
    showBeamConeOverlay,
    isAr,
    gainDb,
    caliperU1Mm,
    caliperU2Mm,
    drop6dBY1,
    drop6dBY2,
    liveSscanDecayFactor,
    depthSyncSource,
    effectiveBeamAngleDeg,
    waveMode,
    baseFlawNominalDepthMm,
    baseRefEchoPct,
  ]);

  // ---------------------------------------------------------------------------
  // 4. Render Animated Interactive Calibration Block Canvas in Step 2
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (activeStep !== 'calibration') return;
    const canvas = calBlockCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const startMs = Date.now();

    const drawCalPacket = (x1: number, y1: number, x2: number, y2: number, phase: number, color: string) => {
      for (let i = 0; i < 3; i++) {
        const t = (phase + i / 3) % 1;
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        ctx.save();
        ctx.fillStyle = color;
        ctx.globalAlpha = Math.max(0.2, Math.sin(t * Math.PI));
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const drawEchoRipple = (x: number, y: number, phase: number, color: string) => {
      const r = 5 + ((phase * 18) % 16);
      const a = Math.max(0, 1 - r / 21) * 0.72;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.globalAlpha = a;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const renderCalFrame = (phaseSec: number) => {
      const w = canvas.width;
      const h = canvas.height;

      const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.6);
      bgGrad.addColorStop(0, '#0a132a');
      bgGrad.addColorStop(1, '#030712');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle CAD grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx <= w; gx += 30) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy <= h; gy += 30) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      const steelGrad = ctx.createLinearGradient(0, 42, 0, h - 30);
      steelGrad.addColorStop(0, '#223359');
      steelGrad.addColorStop(0.5, '#162340');
      steelGrad.addColorStop(1, '#1e2f52');

      if (activeCalBlock === 'iiw_v1' || activeCalBlock === 'iiw_v2') {
        const bx = 60;
        const by = 48;
        const bw = w - 120;
        const bh = h - 82;

        ctx.fillStyle = steelGrad;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + bw * 0.72, by);
        ctx.arc(bx + bw * 0.35, by, bw * 0.37, 0, Math.PI * 0.42);
        ctx.lineTo(bx, by + bh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Perspex insert circle
        ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.beginPath();
        ctx.arc(bx + bw * 0.35, by + bh * 0.52, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Engraved arc label
        ctx.fillStyle = '#7dd3fc';
        ctx.font = '8.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(activeCalBlock === 'iiw_v1' ? 'R100' : 'R50', bx + bw * 0.64, by + bh * 0.46);
        ctx.fillText('25mm', bx + 8, by + bh * 0.52);

        // Ø1.5mm SDH hole
        const sdhX = bx + bw * 0.58;
        const sdhY = by + 26;
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(sdhX, sdhY, 4.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.font = '8px monospace';
        ctx.fillText('Ø1.5', sdhX + 8, sdhY + 3);

        // Probe & Shimmering Couplant
        const probePosX =
          calTargetSpot === 'thk_25' ? bx + 48 : calTargetSpot === 'sdh_angle' ? bx + bw * 0.42 : bx + bw * 0.35;
        ctx.fillStyle = `rgba(34, 211, 238, ${(0.35 + 0.25 * Math.sin(phaseSec * 5)).toFixed(2)})`;
        ctx.fillRect(probePosX - 18, by - 1.5, 36, 3);
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1.2;
        ctx.fillRect(probePosX - 16, by - 17, 32, 16);
        ctx.strokeRect(probePosX - 16, by - 17, 32, 16);

        const targetX = calTargetSpot === 'thk_25' ? probePosX : calTargetSpot === 'sdh_angle' ? sdhX : bx + bw * 0.68;
        const targetY = calTargetSpot === 'thk_25' ? by + bh : calTargetSpot === 'sdh_angle' ? sdhY : by + bh * 0.55;

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(probePosX, by);
        ctx.lineTo(targetX, targetY);
        ctx.stroke();

        // Return echo dashed highlight
        ctx.strokeStyle = 'rgba(52, 211, 153, 0.72)';
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(targetX, targetY);
        ctx.lineTo(probePosX, by);
        ctx.stroke();
        ctx.setLineDash([]);

        if (!prefersReducedMotion) {
          drawCalPacket(probePosX, by, targetX, targetY, phaseSec * 0.85, '#7dd3fc');
          drawCalPacket(targetX, targetY, probePosX, by, phaseSec * 0.85 + 0.5, '#34d399');
          drawEchoRipple(targetX, targetY, phaseSec, '#34d399');
        }

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(
          activeCalBlock === 'iiw_v1'
            ? 'IIW TYPE 1 (V1 - ISO 2400): R100mm Arc · 25mm Thickness · Ø1.5mm SDH'
            : 'IIW TYPE 2 (V2 - ISO 7963): R25 / R50mm Arcs · Ø5mm Angle Hole',
          18,
          20
        );
      } else if (activeCalBlock === 'curved_pipe_block') {
        const cx = w / 2;
        const cy = h + 85;
        const rOut = 165;
        const rIn = 125;
        ctx.fillStyle = steelGrad;
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, -Math.PI * 0.72, -Math.PI * 0.28);
        ctx.arc(cx, cy, rIn, -Math.PI * 0.28, -Math.PI * 0.72, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 3 Reference SDHs at 1/4T, 1/2T, 3/4T in Curved Wall
        const holes = [
          { frac: 0.25, label: '¼T' },
          { frac: 0.5, label: '½T' },
          { frac: 0.75, label: '¾T' },
        ];
        holes.forEach((hObj, idx) => {
          const ang = -Math.PI / 2 + (idx - 1) * 0.16;
          const rr = rOut - hObj.frac * (rOut - rIn);
          const hx = cx + rr * Math.cos(ang);
          const hy = cy + rr * Math.sin(ang);
          ctx.fillStyle = '#22d3ee';
          ctx.beginPath();
          ctx.arc(hx, hy, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#bae6fd';
          ctx.font = '8px monospace';
          ctx.fillText(hObj.label, hx + 6, hy + 3);
        });

        const pAng = -Math.PI / 2 + 0.28;
        const px = cx + rOut * Math.cos(pAng);
        const py = cy + rOut * Math.sin(pAng);
        const tx = cx;
        const ty = cy - (rOut + rIn) / 2;

        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(px, py, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        if (!prefersReducedMotion) {
          drawCalPacket(px, py, tx, ty, phaseSec * 0.85, '#fde047');
          drawCalPacket(tx, ty, px, py, phaseSec * 0.85 + 0.5, '#34d399');
          drawEchoRipple(tx, ty, phaseSec, '#f59e0b');
        }

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`ASME CURVED PIPE REFERENCE BLOCK (OD = ${pipeOuterDiameterMm}mm · 10% ID/OD Notches + SDH)`, 18, 20);
      } else {
        // ASME Sec V Basic Calibration Block (1/4T, 1/2T, 3/4T SDH)
        const bx = 55;
        const by = 48;
        const bw = w - 110;
        const bh = h - 84;
        ctx.fillStyle = steelGrad;
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 1.8;
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);

        const sdhCoords = [
          { label: '1/4 T', x: bx + bw * 0.32, y: by + bh * 0.25 },
          { label: '1/2 T', x: bx + bw * 0.55, y: by + bh * 0.5 },
          { label: '3/4 T', x: bx + bw * 0.78, y: by + bh * 0.75 },
        ];

        const targetIdx = calTargetSpot === 'sdh_dac_2' ? 1 : calTargetSpot === 'sdh_dac_3' ? 2 : 0;
        const targetHole = sdhCoords[targetIdx];

        sdhCoords.forEach((hPt, idx) => {
          ctx.fillStyle = idx === targetIdx ? '#fbbf24' : '#64748b';
          ctx.beginPath();
          ctx.arc(hPt.x, hPt.y, idx === targetIdx ? 5.2 : 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = idx === targetIdx ? '#fef08a' : '#cbd5e1';
          ctx.font = idx === targetIdx ? 'bold 9px monospace' : '9px monospace';
          ctx.fillText(hPt.label, hPt.x + 8, hPt.y + 3);
        });

        const probeX = Math.max(bx + 18, targetHole.x - 45);
        ctx.fillStyle = `rgba(34, 211, 238, ${(0.35 + 0.25 * Math.sin(phaseSec * 5)).toFixed(2)})`;
        ctx.fillRect(probeX - 16, by - 1.5, 32, 3);
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#7dd3fc';
        ctx.fillRect(probeX - 14, by - 15, 28, 14);
        ctx.strokeRect(probeX - 14, by - 15, 28, 14);

        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(probeX, by);
        ctx.lineTo(targetHole.x, targetHole.y);
        ctx.stroke();

        if (!prefersReducedMotion) {
          drawCalPacket(probeX, by, targetHole.x, targetHole.y, phaseSec * 0.85, '#7dd3fc');
          drawCalPacket(targetHole.x, targetHole.y, probeX, by, phaseSec * 0.85 + 0.5, '#34d399');
          drawEchoRipple(targetHole.x, targetHole.y, phaseSec, '#34d399');
        }

        ctx.fillStyle = '#f8fafc';
        ctx.font = 'bold 9.5px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('ASME SEC V ARTICLE 4 BASIC BLOCK: 3-Point DAC / PAUT TCG Side-Drilled Holes', 18, 20);
      }

      // Bottom Live Calibration Readout Strip
      ctx.fillStyle = 'rgba(7, 12, 26, 0.90)';
      ctx.fillRect(10, h - 24, w - 20, 18);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.strokeRect(10, h - 24, w - 20, 18);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '8.5px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(
        `V=${velocityMs} m/s · Delay=${zeroDelayUs.toFixed(2)} µs · Range=${rangeMm}mm · θ=${effectiveBeamAngleDeg}° · Gain=${gainDb.toFixed(1)} dB · Steps=${calCompletedSteps.length}/5`,
        16,
        h - 12
      );
    };

    const calTick = () => {
      renderCalFrame((Date.now() - startMs) / 1000);
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(calTick);
      }
    };
    calTick();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [
    activeStep,
    activeCalBlock,
    calTargetSpot,
    pipeOuterDiameterMm,
    velocityMs,
    zeroDelayUs,
    rangeMm,
    effectiveBeamAngleDeg,
    gainDb,
    calCompletedSteps.length,
  ]);

  const toggleCalStepDone = (stepNum: number) => {
    setCalCompletedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((n) => n !== stepNum) : [...prev, stepNum]
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Workshop Header & Workflow Navigation */}
      <div className="ut-console-sheen rounded-2xl border border-slate-700/80 bg-[radial-gradient(ellipse_at_top,_rgba(14,116,144,0.22),_rgba(2,6,23,0.98)_58%)] p-6 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-cyan-300/95 mb-2 tracking-wide">
              {isAr
                ? 'ورشة UT و PAUT المتكاملة · عينات مسطحة ومنحنية · كالبريشن وتقييم الكود'
                : 'UT & PAUT Master Workshop · Flat & Curved Specimens · Calibration & Code Sizing'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight text-balance">
              {isAr
                ? 'محاكي فحص اللحامات بالموجات فوق الصوتية والمصفوفات الطورية (UT & PAUT)'
                : 'Comprehensive Ultrasonic Weld Inspection & Phased Array (UT & PAUT) Lab'}
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-2xl">
              {isAr
                ? 'بيئة ورشة عملية كاملة تجمع جهاز UT التقليدي بكامل مفاتيحه وجهاز PAUT متعدد القنوات، مع محاكاة العينات المسطحة (Flat) والأنابيب المنحنية (Curved Pipe)، وتدريب الكالبريشن خطوة بخطوة، وحركة المجس لتحديد أبعاد العيوب ومطابقتها بالأكواد وإصدار تقرير PDF بتوقيع إلكتروني.'
                : 'Complete hands-on UT & PAUT workshop featuring full hardware consoles, Flat Plate & Curved Pipe ray tracing, guided step-by-step block calibration, probe scanning & -6 dB flaw sizing, multi-code acceptance evaluation, and signed PDF reporting.'}
            </p>
          </div>

          {/*
            5 Main Workshop Stages. These were single-line chips whose Arabic
            labels are wider than a phone, so the row (and its icons) escaped the
            card. A bounded grid keeps every stage inside the page.
          */}
          <div className="grid w-full min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5" data-testid="weld-workshop-stages">
            {[
              { id: 'scan_inspect', label: { ar: '1. المسح والأجهزة وتتبع الأشعة', en: '1. Scan & Ray Trace' }, icon: Crosshair },
              { id: 'calibration', label: { ar: '2. محاكي الكالبريشن ومفاتيح الضبط', en: '2. Full Calibration Keys' }, icon: Sliders },
              { id: 'code_eval', label: { ar: '3. تقييم العيوب ومطابقة الكود', en: '3. Code Evaluation' }, icon: ShieldCheck },
              { id: 'report', label: { ar: `4. تقرير PDF والتوقيع الإلكتروني${savedSnapshots.length > 0 ? ` (${savedSnapshots.length})` : ''}`, en: `4. Official Test Report${savedSnapshots.length > 0 ? ` (${savedSnapshots.length})` : ''}` }, icon: FileCheck },
              { id: 'beam_cone_atlas', label: { ar: '5. كوم الأشعة 3D والـ 16 عيباً', en: '5. 3D Beam Cone & 16 Defects' }, icon: Eye },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeStep === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  title={tab.label[language]}
                  onClick={() => setActiveStep(tab.id as typeof activeStep)}
                  className={`flex min-w-0 items-start gap-2 rounded-xl border p-2 text-start transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                    isActive
                      ? 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-950/40'
                      : 'border-slate-800 bg-slate-950 hover:border-slate-600'
                  }`}
                >
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                      isActive
                        ? 'border-cyan-300 bg-cyan-500 text-slate-950'
                        : 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                  </span>
                  <span
                    className={`min-w-0 flex-1 text-[11px] font-bold leading-snug ${
                      isActive ? 'text-white' : 'text-slate-200'
                    }`}
                  >
                    {tab.label[language]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Workshop Physics Telemetry Strip (100% Real-Time Computed Values, Zero-Pill Discipline) */}
        <div
          data-testid="ut-live-telemetry-strip"
          className="mt-5 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-x-4 gap-y-2 font-mono text-[11px] tabular-nums"
        >
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'الزاوية / الموجة' : 'Angle / Mode'}</span>
            <span className="text-cyan-300 font-bold">
              {effectiveBeamAngleDeg}° {waveMode === 'longitudinal' ? 'L⇄' : 'S⇅'}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'السرعة / التردد' : 'Velocity / Freq'}</span>
            <span className="text-slate-200 font-bold">
              {velocityMs} · {probeFrequencyMhz.toFixed(1)}MHz
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'الطول الموجي λ' : 'Wavelength λ'}</span>
            <span className="text-sky-300 font-bold">{beamConeMetrics.wavelengthMm.toFixed(2)} mm</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'المجال القريب N_eff' : 'Near-Field N_eff'}</span>
            <span className="text-purple-300 font-bold">{beamConeMetrics.effectiveNearFieldInSpecimenMm.toFixed(1)} mm</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'المسار الصوتي S' : 'Sound Path S'}</span>
            <span className="text-amber-300 font-bold">{calculatedSoundPathMm.toFixed(1)} mm</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'العمق D / X' : 'Depth D / X'}</span>
            <span className="text-slate-100 font-bold">
              {calculatedDepthMm.toFixed(1)} / {calculatedSurfaceDistMm.toFixed(1)}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'السعة / DAC' : 'Echo / %DAC'}</span>
            <span
              data-testid="sim-echo-dac-readout"
              className={`font-bold ${isAlarmTriggered ? 'text-rose-400' : 'text-emerald-300'}`}
            >
              {echoAmplitudePct}% · {pctOfDac}%
              {flawOrientTelemetry?.userAdjustedDepth && typeof flawOrientTelemetry.attenuationDb === 'number'
                ? ` (-${flawOrientTelemetry.attenuationDb.toFixed(1)}dB)`
                : ''}
            </span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block">{isAr ? 'قرار الكود' : 'Code Status'}</span>
            <span className={`font-bold ${isCodeReject ? 'text-rose-400' : 'text-emerald-400'}`}>
              {isCodeReject ? (isAr ? '✖ مرفوض' : '✖ REJECT') : (isAr ? '● مقبول' : '● ACCEPT')}
            </span>
          </div>
        </div>

        {/* Global Workshop Bar: Instrument Switcher (UT vs PAUT) + Specimen Geometry Switcher (Flat vs Curved Pipe) */}
        <div className="mt-6 pt-5 border-t border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Instrument Hardware Selector */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-xs font-mono text-slate-400 shrink-0">
              {isAr ? 'جهاز الفحص النشط:' : 'Active Instrument:'}
            </span>
            <div className="grid grid-cols-2 gap-2 flex-1">
              <button
                type="button"
                onClick={() => setInstrumentMode('ut')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center justify-center gap-1.5 ${
                  instrumentMode === 'ut'
                    ? 'bg-cyan-600 text-white border-cyan-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>{isAr ? 'جهاز UT كامل (USM 35X)' : 'Conventional UT Device'}</span>
              </button>
              <button
                type="button"
                onClick={() => setInstrumentMode('paut')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center justify-center gap-1.5 ${
                  instrumentMode === 'paut'
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>{isAr ? 'جهاز PAUT كامل (OmniScan)' : 'Phased Array PAUT Device'}</span>
              </button>
            </div>
          </div>

          {/* Specimen Geometry Selector: Flat Plate vs Curved Pipe */}
          <div className="lg:col-span-7 flex flex-wrap items-center gap-2 justify-between lg:justify-end">
            <span className="text-xs font-mono text-slate-400">
              {isAr ? 'هندسة العينة:' : 'Specimen Geometry:'}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSpecimenGeometry('flat')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  specimenGeometry === 'flat'
                    ? 'bg-emerald-600 text-white border-emerald-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                }`}
              >
                {isAr ? 'عينة فلات مسطحة (Flat Plate)' : 'Flat Butt-Weld Plate'}
              </button>
              <button
                type="button"
                onClick={() => setSpecimenGeometry('curved')}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  specimenGeometry === 'curved'
                    ? 'bg-emerald-600 text-white border-emerald-400'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                }`}
              >
                {isAr ? 'عينة كيرف أنبوب (Curved Pipe)' : 'Curved Pipe Weld'}
              </button>
            </div>

            {/* Wall Thickness & Pipe OD Quick Selectors */}
            <div className="flex items-center gap-2 font-mono text-xs">
              <label className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-slate-300">
                <span>t:</span>
                <select
                  aria-label={isAr ? 'سمك العينة' : 'Specimen Thickness'}
                  value={plateThicknessMm}
                  onChange={(e) => setPlateThicknessMm(Number(e.target.value))}
                  className="bg-transparent text-cyan-400 font-bold focus:outline-none cursor-pointer"
                >
                  {[15, 20, 25, 30].map((tVal) => (
                    <option key={tVal} value={tVal} className="bg-slate-950 text-white">
                      {tVal} mm
                    </option>
                  ))}
                </select>
              </label>

              {specimenGeometry === 'curved' && (
                <label className="flex items-center gap-1 bg-slate-900 border border-emerald-500/40 rounded-lg px-2 py-1.5 text-slate-300">
                  <span>OD:</span>
                  <select
                    aria-label={isAr ? 'القطر الخارجي للأنبوب' : 'Pipe Outer Diameter'}
                    value={pipeOuterDiameterMm}
                    onChange={(e) => setPipeOuterDiameterMm(Number(e.target.value))}
                    className="bg-transparent text-emerald-400 font-bold focus:outline-none cursor-pointer"
                  >
                    <option value={114} className="bg-slate-950 text-white">114 mm (4&quot;)</option>
                    <option value={168} className="bg-slate-950 text-white">168 mm (6&quot;)</option>
                    <option value={219} className="bg-slate-950 text-white">219 mm (8&quot;)</option>
                    <option value={324} className="bg-slate-950 text-white">324 mm (12&quot;)</option>
                  </select>
                </label>
              )}

              <NdtAudioControlChip language={language} compact />
            </div>
          </div>
        </div>

        {/* Global Active Inspection Code Switcher (Updates Per-Defect Tolerances Across Entire Simulator) */}
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-slate-300 font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>{isAr ? 'الكود الهندسي المعتمد لحساب سماحية العيوب:' : 'Active Inspection Code (Governs Defect Tolerances):'}</span>
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {INSPECTION_CODES_META.map((cMeta) => {
                const isActiveCode = selectedCode === cMeta.id;
                return (
                  <button
                    key={cMeta.id}
                    type="button"
                    onClick={() => setSelectedCode(cMeta.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition cursor-pointer ${
                      isActiveCode
                        ? 'bg-cyan-600 text-white border-cyan-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {cMeta.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            {activeCodeMeta.clauseSummary[language]}
          </div>
        </div>
      </div>

      {/* Complete 16-Defect Catalog Strip with Family Filters + Per-Defect Live Code Tolerance */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2 text-xs font-mono">
          <span className="text-slate-200 font-bold flex items-center gap-1.5">
            <Target className="w-4 h-4 text-cyan-400" />
            <span>
              {isAr
                ? `موسوعة كافة العيوب (${ALL_WELD_DEFECTS_CATALOG.length} عيباً) وسماحية كل عيب حسب ${activeCodeMeta.shortLabel} عند سمك t=${plateThicknessMm}مم:`
                : `All ${ALL_WELD_DEFECTS_CATALOG.length} Weld Defects & Allowable Tolerance per ${activeCodeMeta.shortLabel} (t=${plateThicknessMm}mm):`}
            </span>
          </span>

          {/* Family Filter Tabs + Quick Full 16-Defect Tolerance Matrix Toggle */}
          <div className="flex flex-wrap items-center gap-1.5">
            {([
              { id: 'all', ar: 'الكل (16)', en: 'All (16)' },
              { id: 'cracks', ar: 'الشروخ (4)', en: 'Cracks (4)' },
              { id: 'fusion_penetration', ar: 'الانصهار والتغلغل (4)', en: 'LOF & LOP (4)' },
              { id: 'volumetric', ar: 'الخبث والمسامات (5)', en: 'Volumetric (5)' },
              { id: 'geometry_lamination', ar: 'السطح والتورق (3)', en: 'Profile & Lam. (3)' },
            ] as const).map((fam) => (
              <button
                key={fam.id}
                type="button"
                onClick={() => setDefectFamilyFilter(fam.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                  defectFamilyFilter === fam.id
                    ? 'bg-cyan-600 text-white border-cyan-400'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                }`}
              >
                {isAr ? fam.ar : fam.en}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowQuickToleranceMatrix(!showQuickToleranceMatrix)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer flex items-center gap-1 ${
                showQuickToleranceMatrix
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-900 text-amber-300 border-amber-500/40 hover:bg-slate-800'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isAr ? 'جدول سماحية كل العيوب' : 'All 16 Tolerances Table'}</span>
            </button>
          </div>
        </div>

        {/* Visual Standards Tolerance Alert Trigger & Auto-Popup Control */}
        <DefectToleranceTriggerBar
          defectId={selectedFlawId}
          activeCode={selectedCode}
          thicknessMm={plateThicknessMm}
          language={language}
          autoAlertOnSelect={autoAlertOnDefectSelect}
          onToggleAutoAlert={setAutoAlertOnDefectSelect}
          onOpenModal={() => setIsToleranceModalOpen(true)}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-2">
          {filteredFlaws.map((flaw) => {
            const isSelected = selectedFlawId === flaw.id;
            const dMm = (flaw.nominalDepthRatio * plateThicknessMm).toFixed(1);
            const cardTol = getDefectCodeTolerance(flaw.id, selectedCode, plateThicknessMm);
            return (
              <DefectToleranceTooltip
                key={flaw.id}
                defectId={flaw.id}
                activeCode={selectedCode}
                thicknessMm={plateThicknessMm}
                language={language}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFlawId(flaw.id);
                    setProbeAngleDeg(flaw.optimalAngleDeg);
                    setPautCursorAngleDeg(flaw.optimalAngleDeg === 0 ? 45 : flaw.optimalAngleDeg);
                    setVelocityMs(flaw.optimalAngleDeg === 0 ? 5920 : 3240);
                    setWaveMode(flaw.optimalAngleDeg === 0 ? 'longitudinal' : 'shear');
                    if (autoAlertOnDefectSelect) {
                      setIsToleranceModalOpen(true);
                    }
                  }}
                  className={`w-full h-full p-2 rounded-xl border text-start transition cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-cyan-950/70 border-cyan-400 text-white shadow-md'
                      : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-[9.5px] font-mono mb-1">
                      <span className={flaw.category === 'Planar' ? 'text-rose-400 font-bold' : 'text-amber-400'}>
                        {flaw.codeSymbol}
                      </span>
                      <span className="text-cyan-400">{flaw.optimalAngleDeg}°</span>
                    </div>
                    <div className="text-[11px] font-bold line-clamp-2 leading-snug">{flaw.name[language]}</div>
                  </div>
                  <div className="mt-1.5 pt-1.5 border-t border-slate-800/80 space-y-1">
                    <div className="text-[9.5px] text-slate-500 font-mono tabular-nums">
                      D={dMm} · L={flaw.lengthMm}mm
                    </div>
                    <div
                      className={`text-[9.5px] font-mono font-bold leading-tight tabular-nums ${
                        cardTol.isZeroTolerance ? 'text-rose-400' : 'text-emerald-300'
                      }`}
                    >
                      {isAr ? 'السماحية: ' : 'Tol: '}
                      {cardTol.isZeroTolerance
                        ? isAr
                          ? '0.0 مم (ممنوع)'
                          : '0.0 mm (Zero)'
                        : cardTol.toleranceBadge[language]}
                    </div>
                  </div>
                </button>
              </DefectToleranceTooltip>
            );
          })}
        </div>

        {/* Expandable Instant 16-Defect Code Allowable Tolerance Matrix */}
        {showQuickToleranceMatrix && (
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-bold text-amber-300">
                {isAr
                  ? `جدول السماحية المسموحة لجميع العيوب الـ 16 طبقاً لـ ${activeCodeMeta.fullTitle.ar} (سمك العينة t = ${plateThicknessMm} مم)`
                  : `Complete 16-Defect Allowable Tolerance Schedule — ${activeCodeMeta.fullTitle.en} (t = ${plateThicknessMm} mm)`}
              </span>
              <span className="text-[11px] text-slate-400">
                {isAr ? 'اضغط على أي صف لتحميل العيب فوراً في المحاكاة' : 'Click any row to load defect into live scan'}
              </span>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 max-h-80 overflow-y-auto">
              <table className="w-full text-start border-collapse font-mono text-[11px] tabular-nums">
                <thead className="sticky top-0 bg-slate-900 text-slate-300 border-b border-slate-800">
                  <tr>
                    <th className="p-2 text-start">{isAr ? 'الرمز' : 'Code'}</th>
                    <th className="p-2 text-start">{isAr ? 'اسم العيب' : 'Defect Type'}</th>
                    <th className="p-2 text-start">{isAr ? 'التصنيف' : 'Nature'}</th>
                    <th className="p-2 text-start">{isAr ? 'السماحية القصوى المسموحة' : 'Allowable Tolerance'}</th>
                    <th className="p-2 text-start">{isAr ? 'شرط السعة / الملاحظة' : 'Amplitude / Criterion'}</th>
                    <th className="p-2 text-start">{isAr ? 'فقرة الكود' : 'Clause'}</th>
                  </tr>
                </thead>
                <tbody>
                  {allDefectsToleranceSchedule.map(({ defect, tolerance }) => (
                    <tr
                      key={defect.id}
                      {...clickableRow(() => {
                        setSelectedFlawId(defect.id);
                        setProbeAngleDeg(defect.optimalAngleDeg);
                        setPautCursorAngleDeg(defect.optimalAngleDeg === 0 ? 45 : defect.optimalAngleDeg);
                        setVelocityMs(defect.optimalAngleDeg === 0 ? 5920 : 3240);
                        setWaveMode(defect.optimalAngleDeg === 0 ? 'longitudinal' : 'shear');
                        if (autoAlertOnDefectSelect) {
                          setIsToleranceModalOpen(true);
                        }
                      })}
                      className={`border-b border-slate-800/70 cursor-pointer transition ${
                        selectedFlawId === defect.id ? 'bg-cyan-950/50 text-white' : 'text-slate-300 hover:bg-slate-900'
                      }`}
                    >
                      <td className="p-2 font-bold text-cyan-400">{defect.codeSymbol}</td>
                      <td className="p-2 font-bold">{defect.name[language]}</td>
                      <td className="p-2">
                        <span className={defect.category === 'Planar' ? 'text-rose-400' : 'text-amber-300'}>
                          {defect.category}
                        </span>
                      </td>
                      <td className="p-2 font-bold">
                        <span className={tolerance.isZeroTolerance ? 'text-rose-400' : 'text-emerald-300'}>
                          {tolerance.toleranceBadge[language]}
                        </span>
                      </td>
                      <td className="p-2 text-slate-400">{tolerance.amplitudeCriterion[language]}</td>
                      <td className="p-2 text-slate-400">{tolerance.clauseRef}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          STEP 1: PROBE SCANNING, RAY TRACING & FULL UT / PAUT INSTRUMENTS
         ===================================================================== */}
      {activeStep === 'scan_inspect' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 8 Columns: Physical Specimen Ray-Tracing + UT/PAUT Screens */}
          <div className="lg:col-span-8 space-y-4">
            {/* 1A. Specimen Cross-Section & Interactive Probe Dragging Canvas */}
            <div className="rounded-2xl border border-slate-700 bg-black p-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 pb-2 border-b border-slate-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">
                    {specimenGeometry === 'curved'
                      ? isAr
                        ? 'تتبع الأشعة داخل عينة أنبوب منحني (Curved Pipe ID/OD Ray Tracing)'
                        : 'CURVED PIPE CROSS-SECTION RAY TRACING (ID/OD BOUNCE)'
                      : isAr
                      ? 'تتبع الأشعة داخل عينة فلات مسطحة (Flat Plate Snell Refraction)'
                      : "WELD CROSS-SECTION RAY TRACING (SNELL'S REFLECTION)"}
                  </span>
                  <span className="text-cyan-400 tabular-nums">
                    · {effectiveBeamAngleDeg}° @ X={probeIndexXmm}mm, Y={probeSeamYmm}mm
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowBeamConeOverlay(!showBeamConeOverlay)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                      showBeamConeOverlay
                        ? 'bg-cyan-950/80 text-cyan-300 border-cyan-500/50'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {isAr ? 'كوم الأشعة (-6/-20dB)' : 'Beam Cone (-6/-20dB)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowNearFieldAndWavefronts(!showNearFieldAndWavefronts)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                      showNearFieldAndWavefronts
                        ? 'bg-purple-950/70 text-purple-300 border-purple-500/50'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {isAr ? 'المجال القريب NF والموجات' : 'Near-Field & Waves'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAutoScanning(!isAutoScanning)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer flex items-center gap-1 ${
                      isAutoScanning
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-900 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {isAutoScanning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    <span>{isAutoScanning ? (isAr ? 'إيقاف المسح الآلي' : 'Stop Raster') : (isAr ? 'مسح آلي متعرج' : 'Auto Raster Scan')}</span>
                  </button>
                  <span className={`text-[11px] font-bold ${isHit ? 'text-rose-400' : 'text-slate-400'}`}>
                    {isHit
                      ? isAr
                        ? `تم التقاط العيب (Leg ${activeLeg})!`
                        : `FLAW DETECTED (LEG ${activeLeg})!`
                      : isAr
                      ? 'مسار صوتي حر'
                      : 'CLEAR ACOUSTIC PATH'}
                  </span>
                </div>
              </div>

              <canvas
                ref={weldCanvasRef}
                width={680}
                height={265}
                onMouseDown={(e) => {
                  setIsDraggingProbe(true);
                  updateProbeFromCanvasPointer(e.clientX);
                }}
                onMouseMove={(e) => {
                  if (isDraggingProbe) updateProbeFromCanvasPointer(e.clientX);
                }}
                onMouseUp={() => setIsDraggingProbe(false)}
                onMouseLeave={() => setIsDraggingProbe(false)}
                onTouchStart={(e) => {
                  if (e.touches[0]) updateProbeFromCanvasPointer(e.touches[0].clientX);
                }}
                onTouchMove={(e) => {
                  if (e.touches[0]) updateProbeFromCanvasPointer(e.touches[0].clientX);
                }}
                className="w-full h-56 sm:h-64 rounded-xl bg-slate-950 border border-slate-800 select-none cursor-ew-resize"
              />

              {/* Live Ultrasonic Beam Cone ("كوم الأشعة") Spatial Physics Strip */}
              <div className="mt-2.5 p-2.5 rounded-xl bg-slate-950/90 border border-slate-800/90 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono tabular-nums">
                <div>
                  <span className="text-slate-500 block text-[10px]">
                    {isAr ? 'طول المجال القريب (Fresnel N):' : 'Near-Field Zone (N):'}
                  </span>
                  <span className="text-purple-300 font-bold">{beamConeMetrics.nearFieldLengthMm.toFixed(1)} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">
                    {isAr ? 'زاوية كوم التقييم (-6 dB):' : '-6 dB Core Cone Spread:'}
                  </span>
                  <span className="text-cyan-400 font-bold">±{beamConeMetrics.halfAngleMinus6dBDeg.toFixed(1)}°</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">
                    {isAr ? 'زاوية الحافة الخارجية (-20 dB):' : '-20 dB Outer Cone Spread:'}
                  </span>
                  <span className="text-amber-300 font-bold">±{beamConeMetrics.halfAngleMinus20dBDeg.toFixed(1)}°</span>
                </div>
                <div className="flex items-center justify-between gap-1">
                  <div>
                    <span className="text-slate-500 block text-[10px]">
                      {isAr ? 'قطر البلورة D:' : 'Crystal Ø:'}
                    </span>
                    <span className="text-emerald-300 font-bold">{beamConeMetrics.effectiveApertureMm.toFixed(1)} mm</span>
                  </div>
                  {instrumentMode === 'ut' && (
                    <div className="flex gap-1">
                      {[6, 10, 14].map((dMm) => (
                        <button
                          key={dMm}
                          type="button"
                          onClick={() => setCrystalDiameterMm(dMm)}
                          className={`px-1.5 py-0.5 rounded text-[9.5px] border cursor-pointer ${
                            crystalDiameterMm === dMm
                              ? 'bg-cyan-600 text-white border-cyan-400 font-bold'
                              : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}
                        >
                          {dMm}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Wave Propagation Mode (Longitudinal ⇄ vs Shear ⇅) & Incident/Reflected Ray Breakdown Bar */}
              <div
                data-testid="ut-wave-reflection-panel"
                className="mt-2.5 p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 font-mono text-[11px]"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-slate-400 font-bold">
                      {isAr ? 'شكل الموجة المنتشرة في اللحام:' : 'Weld Wave Shape:'}
                    </span>
                    <button
                      type="button"
                      aria-pressed={waveMode === 'longitudinal'}
                      onClick={() => {
                        setWaveMode('longitudinal');
                        setVelocityMs(5920);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold transition cursor-pointer ${
                        waveMode === 'longitudinal'
                          ? 'bg-emerald-600 text-white border-emerald-400'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                      }`}
                    >
                      {isAr ? 'موجة طولية ⇄ (5920 m/s)' : 'Longitudinal ⇄ (5920 m/s)'}
                    </button>
                    <button
                      type="button"
                      aria-pressed={waveMode === 'shear'}
                      onClick={() => {
                        setWaveMode('shear');
                        setVelocityMs(3240);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-[10.5px] font-bold transition cursor-pointer ${
                        waveMode === 'shear'
                          ? 'bg-cyan-600 text-white border-cyan-400'
                          : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                      }`}
                    >
                      {isAr ? 'موجة مستعرضة ⇅ (3240 m/s)' : 'Shear Transverse ⇅ (3240 m/s)'}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-slate-400 font-bold">
                      {isAr ? 'نظام الارتداد:' : 'Reflection:'}
                    </span>
                    {(
                      [
                        { id: 'auto', ar: 'تلقائي', en: 'Auto' },
                        { id: 'full', ar: 'ارتداد كلي', en: 'Full 100%' },
                        { id: 'partial', ar: 'ارتداد جزئي', en: 'Partial' },
                      ] as const
                    ).map((reg) => (
                      <button
                        key={reg.id}
                        type="button"
                        aria-pressed={reflectionRegime === reg.id}
                        onClick={() => setReflectionRegime(reg.id)}
                        className={`px-2 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
                          reflectionRegime === reg.id
                            ? 'bg-amber-500 text-slate-950 border-amber-300'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:text-white'
                        }`}
                      >
                        {isAr ? reg.ar : reg.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Directional Energy Split Telemetry (Incident ▶ vs Echo ◀ vs Off-Axis ↗ vs Bypass ▶) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 tabular-nums">
                  <div className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-sky-500/30">
                    <span className="text-[9.5px] text-slate-400 block">
                      {isAr ? 'الأشعة المرسلة ▶ (Incident)' : 'Incident TX ▶'}
                    </span>
                    <span className="text-sky-300 font-black">{reflectionBreakdown.incidentPct}%</span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-emerald-500/30">
                    <span className="text-[9.5px] text-slate-400 block">
                      {isAr ? 'مرتدة للمجس ◀ (Echo)' : 'Reflected Echo ◀'}
                    </span>
                    <span className="text-emerald-300 font-black">{reflectionBreakdown.reflectedToProbePct}%</span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-amber-500/30">
                    <span className="text-[9.5px] text-slate-400 block">
                      {isAr ? 'ارتداد جانبي ↗ (Off-Axis)' : 'Off-Axis / Skip ↗'}
                    </span>
                    <span className="text-amber-300 font-black">{reflectionBreakdown.reflectedOffAxisPct}%</span>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700">
                    <span className="text-[9.5px] text-slate-400 block">
                      {isAr ? 'نافذة خلف العيب ▶ (Pass)' : 'Bypass / Shadow'}
                    </span>
                    <span className={reflectionBreakdown.shadowZoneActive ? 'text-rose-300 font-black' : 'text-cyan-300 font-black'}>
                      {reflectionBreakdown.shadowZoneActive
                        ? isAr
                          ? '0% (ظل صوتي)'
                          : '0% (Shadow)'
                        : `${reflectionBreakdown.transmittedBypassPct}%`}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-300 pt-1 border-t border-slate-800/80">
                  <span>
                    {waveMode === 'longitudinal'
                      ? isAr
                        ? 'اهتزاز جزيئات المعدن موازٍ لاتجاه الانتشار ⇄ (مناطق انضغاط وتخلخل)'
                        : 'Particle oscillation parallel ⇄ to wave propagation (compression & rarefaction)'
                      : isAr
                      ? 'اهتزاز جزيئات المعدن عمودي على اتجاه الانتشار ⇅ (موجة قصية جيبية)'
                      : 'Particle oscillation perpendicular ⇅ to wave propagation (transverse sinusoidal shear)'}
                  </span>
                  <span className="text-amber-300 font-bold">{reflectionBreakdown.summaryLabel[language]}</span>
                </div>
              </div>

              {/* Dual Axis Probe Movement Controls: X Standoff + Y Weld Axis (-6dB Length Sizing) */}
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <Crosshair className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{isAr ? 'حركة البروب العمودية X (Standoff):' : 'Probe Standoff Distance (X mm):'}</span>
                    </span>
                    <span className="text-cyan-400 font-bold tabular-nums">{probeIndexXmm} mm</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="80"
                    step="0.5"
                    aria-label={isAr ? 'مسافة المجس من خط المركز' : 'Probe Standoff Distance'}
                    value={probeIndexXmm}
                    onChange={(e) => setProbeIndexXmm(Number(e.target.value))}
                    className="w-full accent-cyan-500 cursor-pointer"
                  />
                </div>

                <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                    <span>{isAr ? 'حركة البروب بطول اللحام Y (لتحديد الطول -6dB):' : 'Weld Seam Axis Position (Y mm):'}</span>
                    <span className="text-amber-400 font-bold tabular-nums">{probeSeamYmm} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="0.5"
                    aria-label={isAr ? 'موضع المجس بطول خط اللحام' : 'Weld Seam Axis Position'}
                    value={probeSeamYmm}
                    onChange={(e) => setProbeSeamYmm(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Curved vs Flat Geometry Math Comparison Bar (Visible when Curved Pipe is selected) */}
              {specimenGeometry === 'curved' && (
                <div className="mt-3 p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <div className="text-emerald-300 font-bold">
                    {isAr ? 'تصحيح الانحناء للعينات الأسطوانية (ASME Curvature Correction):' : 'Curved Pipe Geometry Correction (ASME Sec V):'}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-slate-300 tabular-nums">
                    <span>
                      Flat Depth: <strong>{flatCalculatedDepthMm.toFixed(1)} mm</strong>
                    </span>
                    <span>·</span>
                    <span className="text-emerald-400">
                      True Curved Depth: <strong>{curvedCalculatedDepthMm.toFixed(1)} mm</strong>
                    </span>
                    <span>·</span>
                    <span>
                      Curved Half-Skip: <strong>{curvedHalfSkipArcMm.toFixed(1)} mm</strong>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* 1A-3D. Interactive 3D Flaw Orientation Cross-Section & Volumetric Defect Sizing Overlay */}
            <WeldFlaw3DOrientationViewer
              language={language}
              specimenGeometry={specimenGeometry}
              pipeOuterDiameterMm={pipeOuterDiameterMm}
              plateThicknessMm={plateThicknessMm}
              capWidthMm={capWidthMm}
              grooveType={pautGrooveType}
              onGrooveTypeChange={setPautGrooveType}
              flaw={currentFlaw}
              flawDepthMm={baseFlawNominalDepthMm}
              flawLengthMm={measuredFlawLengthMm}
              flawHeightMm={effectiveMeasuredHeightMm}
              probeIndexXmm={probeIndexXmm}
              probeSeamYmm={probeSeamYmm}
              beamAngleDeg={effectiveBeamAngleDeg}
              waveMode={waveMode}
              isHit={isHit}
              activeLeg={activeLeg}
              codeLabel={activeCodeMeta.shortLabel}
              activeCodeId={selectedCode}
              onActiveCodeChange={setSelectedCode}
              isCodeReject={isCodeReject}
              echoAmplitudePct={baseRefEchoPct}
              flatVsCurvedCompare={{
                flatDepthMm: flatCalculatedDepthMm,
                curvedDepthMm: curvedCalculatedDepthMm,
                flatHalfSkipMm,
                curvedHalfSkipMm: curvedHalfSkipArcMm,
              }}
              onOrientationChange={handleOrientationChange}
              onSaveSnapshot={handleSaveVolumetricSnapshot}
              syncedDepthMm={syncedDepthMm}
              onSyncedDepthChange={handleDepthSyncFrom3D}
              depthSyncSource={depthSyncSource}
            />

            {/* 1A-EXAM. Guided Practical Exam Scenarios with Live Grading */}
            <div
              data-testid="ut-guided-exam-scenarios"
              className="rounded-2xl border border-amber-500/35 bg-slate-950 p-4 space-y-3 font-mono text-xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span className="font-bold text-white text-xs sm:text-sm">
                    {isAr
                      ? 'سيناريوهات الاختبار العملي الموجّه (مع التقييم الفوري)'
                      : 'Guided Practical Exam Scenarios (Auto-Graded)'}
                  </span>
                </div>
                {activeExamScenarioId && (
                  <button
                    type="button"
                    data-testid="ut-grade-exam-btn"
                    onClick={handleGradeExamScenario}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[11px] transition cursor-pointer flex items-center gap-1.5"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تقييم السيناريو' : 'Grade Scenario'}</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {practicalExamScenarios.map((scenario) => {
                  const isActive = activeExamScenarioId === scenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      data-testid={`ut-exam-scenario-${scenario.id}`}
                      onClick={() => handleLoadExamScenario(scenario.id)}
                      className={`text-start p-3 rounded-xl border transition cursor-pointer space-y-1 ${
                        isActive
                          ? 'bg-amber-500/15 border-amber-400 text-white'
                          : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="font-bold text-[11px] text-amber-300">{scenario.title[language]}</div>
                      <div className="text-[10px] text-slate-400 leading-relaxed">{scenario.objective[language]}</div>
                    </button>
                  );
                })}
              </div>

              {examScenarioResult && (
                <div
                  data-testid="ut-exam-scenario-result"
                  className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 tabular-nums ${
                    examScenarioResult.passed
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                      : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 text-[11px]">
                    {examScenarioResult.checks.map((c, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1">
                        {c.ok ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        ) : (
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                        )}
                        <span>{c.label}</span>
                      </span>
                    ))}
                  </div>
                  <div className="font-black text-sm shrink-0">
                    {examScenarioResult.score}% · {examScenarioResult.passed ? (isAr ? 'ناجح' : 'PASS') : (isAr ? 'يحتاج مراجعة' : 'REVIEW')}
                  </div>
                </div>
              )}
            </div>

            {/* 1A-NF. Interactive Near-Field (Fresnel Zone) Live Equations & Axial Acoustic Pressure Curve */}
            <div className="rounded-2xl border border-purple-500/40 bg-slate-950 p-4 shadow-xl space-y-3.5 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="font-bold text-white text-xs sm:text-sm">
                    {isAr
                      ? 'منطقة المجال القريب (Near Field / Fresnel Zone) وحساباتها الفيزيائية الحية'
                      : 'Near-Field (Fresnel Zone) Physics, Live Equations & On-Axis Pressure Curve'}
                  </span>
                </div>

                {/* Live Reflector Zone Status Badge */}
                <span
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold flex items-center gap-1.5 tabular-nums ${
                    nearFieldAssessment.zone === 'near_field'
                      ? 'bg-rose-950/60 text-rose-300 border-rose-500/50'
                      : nearFieldAssessment.zone === 'transition_focus'
                      ? 'bg-amber-950/60 text-amber-300 border-amber-500/50'
                      : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/50'
                  }`}
                >
                  {nearFieldAssessment.zone === 'near_field' ? (
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{nearFieldAssessment.badgeText[language]}</span>
                </span>
              </div>

              {/* 4 Step-by-Step Substituted Formula Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 tabular-nums">
                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400">
                    {isAr ? '1. الطول الموجي (λ = V / f):' : '1. Wavelength (λ = V / f):'}
                  </div>
                  <div className="text-sm font-black text-cyan-300">
                    λ = {beamConeMetrics.wavelengthMm.toFixed(2)} mm
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {velocityMs} m/s ÷ {probeFrequencyMhz.toFixed(1)} MHz
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-purple-500/30 space-y-1">
                  <div className="text-[10px] text-slate-400">
                    {instrumentMode === 'paut'
                      ? isAr
                        ? '2. المجال القريب للمصفوفة (N = A²·f / 4V):'
                        : '2. Array Near Field (N = A²·f / 4V):'
                      : isAr
                      ? '2. المجال القريب الكلي (N = D²·f / 4V):'
                      : '2. Total Near Field (N = D²·f / 4V):'}
                  </div>
                  <div className="text-sm font-black text-purple-300">
                    N = {beamConeMetrics.nearFieldLengthMm.toFixed(1)} mm
                  </div>
                  <div className="text-[10px] text-slate-500">
                    ({beamConeMetrics.effectiveApertureMm.toFixed(1)}² × {probeFrequencyMhz}) ÷ (4 × {(velocityMs / 1000).toFixed(2)})
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-purple-500/30 space-y-1">
                  <div className="text-[10px] text-slate-400">
                    {isAr ? '3. الصافي داخل العينة (N_eff = N - N_wedge):' : '3. Specimen Effective NF (N - N_wedge):'}
                  </div>
                  <div className="text-sm font-black text-amber-300">
                    N_eff = {beamConeMetrics.effectiveNearFieldInSpecimenMm.toFixed(1)} mm
                  </div>
                  <div className="text-[10px] text-slate-500">
                    {beamConeMetrics.nearFieldLengthMm.toFixed(1)} - {beamConeMetrics.wedgeEquivalentSteelMm.toFixed(1)} mm (Lw={isStraightZeroBeam ? 0 : wedgeTravelMm}mm)
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                  <div className="text-[10px] text-slate-400">
                    {isAr ? '4. زاوية التشتت sin(γ)=K·λ/D:' : '4. Beam Divergence sin(γ)=K·λ/D:'}
                  </div>
                  <div className="text-sm font-black text-emerald-300">
                    ±{beamConeMetrics.halfAngleMinus6dBDeg.toFixed(1)}° <span className="text-[10px] text-slate-400">(-6dB)</span>
                  </div>
                  <div className="text-[10px] text-slate-500">
                    K=0.514 (-6dB) · ±{beamConeMetrics.halfAngleMinus20dBDeg.toFixed(1)}° (-20dB, K=1.22)
                  </div>
                </div>
              </div>

              {/* Interactive Near-Field Parameter Sliders (Frequency f, Crystal D, Wedge Path Lw) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
                <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="flex justify-between text-[10px] text-slate-300 mb-1.5">
                    <span>{isAr ? 'تردد المجس (f):' : 'Probe Frequency (f):'}</span>
                    <span className="text-cyan-400 font-bold tabular-nums">{probeFrequencyMhz.toFixed(1)} MHz</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {[1.0, 2.0, 4.0, 5.0, 10.0].map((fVal) => (
                      <button
                        key={fVal}
                        type="button"
                        onClick={() => setProbeFrequencyMhz(fVal)}
                        className={`py-1 rounded border text-[10px] cursor-pointer tabular-nums ${
                          probeFrequencyMhz === fVal
                            ? 'bg-purple-600 text-white border-purple-400 font-bold'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                        }`}
                      >
                        {fVal}M
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                    <span>
                      {instrumentMode === 'paut'
                        ? isAr
                          ? 'الفتحة الفعالة A = n×p:'
                          : 'Active Aperture A = n×p:'
                        : isAr
                        ? 'قطر البلورة (D):'
                        : 'Crystal Diameter (D):'}
                    </span>
                    <span className="text-purple-300 font-bold tabular-nums">
                      {beamConeMetrics.effectiveApertureMm.toFixed(1)} mm
                    </span>
                  </div>
                  {instrumentMode === 'ut' ? (
                    <input
                      type="range"
                      min="6"
                      max="24"
                      step="2"
                      aria-label={isAr ? 'قطر بلورة المجس' : 'Crystal Diameter'}
                      value={crystalDiameterMm}
                      onChange={(e) => setCrystalDiameterMm(Number(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                  ) : (
                    <div className="grid grid-cols-3 gap-1 pt-0.5">
                      {([16, 32, 64] as const).map((el) => (
                        <button
                          key={el}
                          type="button"
                          onClick={() => setPautApertureElements(el)}
                          className={`py-1 rounded border text-[10px] cursor-pointer ${
                            pautApertureElements === el
                              ? 'bg-amber-500 text-slate-950 font-bold border-amber-300'
                              : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          {el}E ({(el * pautElementPitchMm).toFixed(1)}mm)
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="flex justify-between text-[10px] text-slate-300 mb-1">
                    <span>{isAr ? 'طول مسار الويدج (Lw):' : 'Wedge Sound Path (Lw):'}</span>
                    <span className="text-amber-300 font-bold tabular-nums">
                      {isStraightZeroBeam ? '0 mm (0° Direct)' : `${wedgeTravelMm} mm`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="24"
                    step="2"
                    disabled={isStraightZeroBeam}
                    aria-label={isAr ? 'طول مسار الويدج' : 'Wedge Sound Path'}
                    value={isStraightZeroBeam ? 0 : wedgeTravelMm}
                    onChange={(e) => setWedgeTravelMm(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer disabled:opacity-40"
                  />
                </div>
              </div>

              {/* On-Axis Acoustic Pressure Graph: Fresnel Interference Oscillations vs Smooth Fraunhofer Far-Field Decay */}
              {(() => {
                const maxGraphPathMm = Math.max(90, Math.min(240, Math.ceil(beamConeMetrics.nearFieldLengthMm * 2.6)));
                const svgW = 640;
                const svgH = 108;
                const padL = 34;
                const padR = 14;
                const padT = 18;
                const padB = 20;
                const plotW = svgW - padL - padR;
                const plotH = svgH - padT - padB;
                const nfEff = beamConeMetrics.effectiveNearFieldInSpecimenMm;
                const nfX = padL + Math.min(1, nfEff / maxGraphPathMm) * plotW;
                const flawPinX = padL + Math.min(1, activeReflectorPathMm / maxGraphPathMm) * plotW;
                const flawPressure = beamConeMetrics.axialPressureAtPath(activeReflectorPathMm);
                const flawPinY = padT + (1 - flawPressure) * plotH;

                const pts: string[] = [];
                const sampleCount = 180;
                for (let i = 0; i <= sampleCount; i++) {
                  const sVal = (i / sampleCount) * maxGraphPathMm;
                  const pVal = beamConeMetrics.axialPressureAtPath(sVal);
                  const px = padL + (sVal / maxGraphPathMm) * plotW;
                  const py = padT + (1 - pVal) * plotH;
                  pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
                }

                return (
                  <div className="rounded-xl bg-black border border-slate-800 p-2.5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                      <span>
                        {isAr
                          ? 'منحنى الضغط الصوتي المحوري P(S): تذبذب التداخل في المجال القريب (Fresnel) ← استقرار المجال البعيد (Fraunhofer)'
                          : 'On-Axis Acoustic Pressure P(S): Fresnel Interference Maxima/Minima (0→N_eff) vs Smooth Far-Field Decay'}
                      </span>
                      <span className="text-purple-300 tabular-nums">
                        S_flaw = {activeReflectorPathMm.toFixed(1)}mm · S/N_eff = {nearFieldAssessment.ratioSOverN}×
                      </span>
                    </div>

                    <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-28 block select-none">
                      {/* Gradients for Fresnel Area Fill */}
                      <defs>
                        <linearGradient id="utFresnelCurveFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.34" />
                          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.02" />
                        </linearGradient>
                      </defs>

                      {/* Shaded Fresnel Near-Field Zone */}
                      {nfEff > 0 && (
                        <rect
                          x={padL}
                          y={padT}
                          width={Math.max(2, nfX - padL)}
                          height={plotH}
                          fill="rgba(168, 85, 247, 0.18)"
                          className="sim-smooth-geom"
                        />
                      )}
                      {/* Safe Fraunhofer Far-Field Zone */}
                      <rect
                        x={nfX}
                        y={padT}
                        width={Math.max(2, padL + plotW - nfX)}
                        height={plotH}
                        fill="rgba(16, 185, 129, 0.06)"
                        className="sim-smooth-geom"
                      />
                      {/* Axes */}
                      <line x1={padL} y1={padT + plotH} x2={padL + plotW} y2={padT + plotH} stroke="#334155" strokeWidth="1" />
                      <line x1={padL} y1={padT} x2={padL} y2={padT + plotH} stroke="#334155" strokeWidth="1" />

                      {/* N_eff Transition Boundary */}
                      {nfEff > 0 && (
                        <>
                          <line
                            x1={nfX}
                            y1={padT}
                            x2={nfX}
                            y2={padT + plotH}
                            stroke="#c084fc"
                            strokeWidth="1.6"
                            className="sim-dash-flow sim-smooth-geom"
                          />
                          <circle cx={nfX} cy={padT + 2} r="3" fill="#d8b4fe" className="sim-pulse-glow sim-smooth-geom" />
                          <text x={Math.min(svgW - 140, nfX + 4)} y={padT + 10} fill="#e9d5ff" fontSize="9" fontFamily="monospace">
                            {`Y₀⁺ Peak (N_eff=${nfEff.toFixed(1)}mm)`}
                          </text>
                        </>
                      )}

                      {/* Filled Area Under Pressure Curve + Live Line */}
                      <polygon
                        fill="url(#utFresnelCurveFill)"
                        points={`${padL},${padT + plotH} ${pts.join(' ')} ${padL + plotW},${padT + plotH}`}
                      />
                      <polyline fill="none" stroke="#38bdf8" strokeWidth="1.9" points={pts.join(' ')} className="sim-smooth-geom" />

                      {/* Animated Acoustic Path Scan Sweep */}
                      <line
                        x1={padL}
                        y1={padT}
                        x2={padL}
                        y2={padT + plotH}
                        stroke="rgba(56, 189, 248, 0.52)"
                        strokeWidth="1.5"
                        className="ut-fresnel-sweep"
                      />

                      {/* Current Reflector Sound Path Marker Pin with Pulsing Ripple */}
                      <line
                        x1={flawPinX}
                        y1={padT}
                        x2={flawPinX}
                        y2={padT + plotH}
                        stroke={nearFieldAssessment.isUnreliableAmplitudeZone ? '#f43f5e' : '#22c55e'}
                        strokeWidth="1.5"
                        className="sim-smooth-geom"
                      />
                      <circle
                        cx={flawPinX}
                        cy={flawPinY}
                        r="8"
                        fill="none"
                        stroke={nearFieldAssessment.isUnreliableAmplitudeZone ? '#f43f5e' : '#22c55e'}
                        strokeOpacity="0.65"
                        strokeWidth="1.3"
                        className="sim-heat-ripple sim-smooth-geom"
                      />
                      <circle
                        cx={flawPinX}
                        cy={flawPinY}
                        r="4.2"
                        fill={nearFieldAssessment.isUnreliableAmplitudeZone ? '#f43f5e' : '#22c55e'}
                        stroke="#ffffff"
                        strokeWidth="1.1"
                        className="sim-pulse-glow sim-smooth-geom"
                      />

                      {/* Axis Labels */}
                      <text x={4} y={padT + 8} fill="#94a3b8" fontSize="8.5" fontFamily="monospace">100%</text>
                      <text x={8} y={padT + plotH} fill="#64748b" fontSize="8.5" fontFamily="monospace">0%</text>
                      <text x={padL} y={svgH - 4} fill="#94a3b8" fontSize="8.5" fontFamily="monospace">0 mm</text>
                      <text x={padL + plotW * 0.5 - 18} y={svgH - 4} fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                        {`${Math.round(maxGraphPathMm * 0.5)} mm`}
                      </text>
                      <text x={padL + plotW - 38} y={svgH - 4} fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                        {`${maxGraphPathMm} mm`}
                      </text>
                    </svg>

                    <p className="text-[11px] text-slate-300 leading-relaxed pt-0.5">
                      {nearFieldAssessment.advisory[language]}
                    </p>
                  </div>
                );
              })()}
            </div>

            {/* 1B. PAUT Sectorial S-Scan + Top C-Scan Multi-View (Rendered when PAUT Mode is selected) */}
            {instrumentMode === 'paut' && (
              <div className="rounded-2xl border border-amber-500/40 bg-black p-4 shadow-xl space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2 text-amber-400 font-bold">
                    <Cpu className="w-4 h-4" />
                    <span>
                      OMNISCAN X3 MULTI-VIEW · {pautSweepMode === 'sectorial' ? 'SECTORIAL S-SCAN (35°-75°)' : 'LINEAR E-SCAN'} + ENCODED C-SCAN
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] tabular-nums">
                    <button
                      type="button"
                      onClick={() => setPautWeldOverlayVisible(!pautWeldOverlayVisible)}
                      className={`px-2 py-0.5 rounded border cursor-pointer whitespace-nowrap shrink-0 ${
                        pautWeldOverlayVisible
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold'
                          : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}
                    >
                      {isAr ? 'شكل اللحام' : 'Weld Bevel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPautShowSkipMirror(!pautShowSkipMirror)}
                      className={`px-2 py-0.5 rounded border cursor-pointer whitespace-nowrap shrink-0 ${
                        pautShowSkipMirror
                          ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 font-bold'
                          : 'bg-slate-900 text-slate-500 border-slate-800'
                      }`}
                    >
                      {isAr ? 'انعكاس 1T/2T' : '1T/2T Mirror'}
                    </button>
                    {pautWeldOverlayVisible &&
                      (
                        [
                          { id: 'single_v', label: 'V' },
                          { id: 'double_v', label: 'X' },
                          { id: 'j_groove', label: 'U/J' },
                        ] as const
                      ).map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => setPautGrooveType(g.id)}
                          className={`px-1.5 py-0.5 rounded border cursor-pointer whitespace-nowrap shrink-0 ${
                            pautGrooveType === g.id
                              ? 'bg-amber-500 text-slate-950 border-amber-300 font-bold'
                              : 'bg-slate-900 text-slate-400 border-slate-800'
                          }`}
                        >
                          {g.label}
                        </button>
                      ))}
                    <span className="text-slate-400 ml-1">
                      {pautApertureElements}E · Pitch {pautElementPitchMm}mm · Focus {pautFocalDepthMm}mm
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                  <div className="md:col-span-8">
                    <canvas
                      ref={pautSScanCanvasRef}
                      data-testid="paut-sscan-canvas"
                      data-synced-depth={flawNominalDepthMm.toFixed(1)}
                      data-synced-echo-pct={liveDecayAtCurrentDepth.echoPct}
                      data-synced-atten-db={liveDecayAtCurrentDepth.attenuationDb.toFixed(1)}
                      data-spring-seq={decayReadoutAnimSeq}
                      data-spring-active={decayReadoutAnimSeq > 0 ? 'true' : 'false'}
                      data-decay-entrance={decay3dEntranceSeq > 0 && depthSyncSource === '3d' ? 'true' : 'false'}
                      data-decay-entrance-seq={decay3dEntranceSeq}
                      width={580}
                      height={275}
                      onClick={(e) => {
                        if (!depthSyncEnabled) return;
                        const rect = e.currentTarget.getBoundingClientRect();
                        const ratioY = Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
                        const dMm = Number((1 + ratioY * Math.max(1, plateThicknessMm - 1.5)).toFixed(1));
                        const halfH = Math.max(0.5, effectiveHalfCaliperRef.current);
                        setCaliperU1Mm(Math.max(0, Number((dMm - halfH).toFixed(1))));
                        setCaliperU2Mm(Math.min(plateThicknessMm, Number((dMm + halfH).toFixed(1))));
                        handleDepthSyncFromScan(dMm);
                      }}
                      className={`w-full h-56 rounded-xl bg-slate-950 border border-slate-800 select-none cursor-crosshair ${
                        decayReadoutAnimSeq > 0
                          ? decayReadoutAnimSeq % 2 === 1
                            ? 'decay-canvas-spring-a'
                            : 'decay-canvas-spring-b'
                          : ''
                      } ${
                        depthSyncSource === '3d' && decay3dEntranceSeq > 0
                          ? decay3dEntranceSeq % 2 === 1
                            ? 'decay-curve-entrance-a'
                            : 'decay-curve-entrance-b'
                          : ''
                      }`}
                    />
                  </div>
                  <div className="md:col-span-4 flex flex-col justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
                    <div className="text-amber-400 font-bold">{isAr ? 'محددات ارتفاع العيب (Δh):' : 'PAUT Height Calipers (Δh):'}</div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Cursor U1 (Top Tip):</span>
                        <span className="text-cyan-400 tabular-nums">{caliperU1Mm.toFixed(1)} mm</span>
                      </div>
                      <input
                        type="range"
                        data-testid="paut-caliper-u1-slider"
                        min="0"
                        max={plateThicknessMm}
                        step="0.5"
                        value={caliperU1Mm}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setCaliperU1Mm(v);
                          setMeasuredFlawHeightMm(Number(Math.abs(caliperU2Mm - v).toFixed(1)));
                          if (depthSyncEnabled) {
                            handleDepthSyncFromScan((v + caliperU2Mm) / 2);
                          }
                        }}
                        className="w-full accent-cyan-500 cursor-pointer"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Cursor U2 (Bottom):</span>
                        <span className="text-cyan-400 tabular-nums">{caliperU2Mm.toFixed(1)} mm</span>
                      </div>
                      <input
                        type="range"
                        data-testid="paut-caliper-u2-slider"
                        min="0"
                        max={plateThicknessMm}
                        step="0.5"
                        value={caliperU2Mm}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setCaliperU2Mm(v);
                          setMeasuredFlawHeightMm(Number(Math.abs(v - caliperU1Mm).toFixed(1)));
                          if (depthSyncEnabled) {
                            handleDepthSyncFromScan((caliperU1Mm + v) / 2);
                          }
                        }}
                        className="w-full accent-cyan-500 cursor-pointer"
                      />
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-400">{isAr ? 'الارتفاع المقاس Δh:' : 'Flaw Height Δh:'}</span>
                      <span className="text-sm font-black text-cyan-400 tabular-nums">
                        {Math.abs(caliperU2Mm - caliperU1Mm).toFixed(1)} mm
                      </span>
                    </div>
                  </div>
                </div>

                {/* Encoded Top C-Scan Strip */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>{isAr ? 'خريطة المسح العلوي المشفر C-Scan على طول اللحام (0 - 100 مم):' : 'Encoded Top C-Scan Weld Map (Y = 0 to 100 mm):'}</span>
                    <span className="text-cyan-400 tabular-nums">Encoder Y = {probeSeamYmm} mm</span>
                  </div>
                  <canvas
                    ref={pautCScanCanvasRef}
                    width={640}
                    height={54}
                    className="w-full h-14 rounded-lg bg-slate-950 border border-slate-800 select-none"
                  />
                </div>
              </div>
            )}

            {/* 1C. Oscilloscope Flaw Detector A-Scan Screen */}
            <div className="rounded-2xl border border-slate-700 bg-black p-4 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400 pb-2 border-b border-slate-800 mb-2">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-green-400" />
                  <span className="text-white font-bold">
                    {instrumentMode === 'paut'
                      ? `SYNCHRONIZED PAUT A-SCAN @ ${pautCursorAngleDeg}°`
                      : 'DIGITAL FLAW DETECTOR A-SCAN DISPLAY'}
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    {displayDelayMm} - {displayDelayMm + rangeMm}mm · {rectification.toUpperCase()}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsScanningGainActive(!isScanningGainActive)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer ${
                      isScanningGainActive ? 'bg-amber-500/20 text-amber-300 border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    +6dB Scan {isScanningGainActive ? 'ON' : 'OFF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPeakHoldActive(!isPeakHoldActive);
                      setPeakEnvelope([]);
                    }}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer ${
                      isPeakHoldActive ? 'bg-rose-500/20 text-rose-300 border-rose-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    Peak Env {isPeakHoldActive ? 'ON' : 'OFF'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFrozen(!isFrozen)}
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border transition cursor-pointer ${
                      isFrozen ? 'bg-cyan-500 text-slate-950 font-bold border-cyan-300' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {isFrozen ? 'FROZEN' : 'FREEZE'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAlarmMuted(!isAlarmMuted)}
                    className="text-slate-400 hover:text-white cursor-pointer"
                    aria-label="Toggle Alarm Audio"
                  >
                    {isAlarmMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
                  </button>
                </div>
              </div>

              <canvas
                ref={aScanCanvasRef}
                data-testid="ascan-waveform-canvas"
                data-synced-depth={flawNominalDepthMm.toFixed(1)}
                data-synced-sound-path={liveDecayAtCurrentDepth.soundPathMm.toFixed(1)}
                data-synced-echo-pct={liveDecayAtCurrentDepth.echoPct}
                data-synced-atten-db={liveDecayAtCurrentDepth.attenuationDb.toFixed(1)}
                data-spring-seq={decayReadoutAnimSeq}
                data-spring-active={decayReadoutAnimSeq > 0 ? 'true' : 'false'}
                data-decay-entrance={decay3dEntranceSeq > 0 && depthSyncSource === '3d' ? 'true' : 'false'}
                data-decay-entrance-seq={decay3dEntranceSeq}
                width={680}
                height={200}
                onClick={(e) => {
                  if (!depthSyncEnabled) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratioX = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
                  const targetPathMm = displayDelayMm + ratioX * rangeMm;
                  const targetDepthMm = Math.max(
                    1,
                    Math.min(Math.max(2, plateThicknessMm - 0.5), Number((targetPathMm * Math.max(0.15, cosTheta)).toFixed(1)))
                  );
                  const halfH = Math.max(0.5, effectiveHalfCaliperRef.current);
                  setCaliperU1Mm(Math.max(0, Number((targetDepthMm - halfH).toFixed(1))));
                  setCaliperU2Mm(Math.min(plateThicknessMm, Number((targetDepthMm + halfH).toFixed(1))));
                  handleDepthSyncFromScan(targetDepthMm);
                }}
                className={`w-full h-44 sm:h-52 rounded-xl bg-slate-950 border border-slate-800 select-none cursor-crosshair ${
                  decayReadoutAnimSeq > 0
                    ? decayReadoutAnimSeq % 2 === 1
                      ? 'decay-canvas-spring-a'
                      : 'decay-canvas-spring-b'
                    : ''
                } ${
                  depthSyncSource === '3d' && decay3dEntranceSeq > 0
                    ? decay3dEntranceSeq % 2 === 1
                      ? 'decay-curve-entrance-a'
                      : 'decay-curve-entrance-b'
                    : ''
                }`}
              />

              {/* Digital Readouts HUD */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-3 font-mono text-xs tabular-nums">
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-slate-500 text-[10px]">{isAr ? 'سعة الصدى (% FSH):' : 'Echo Amplitude:'}</div>
                  <div className={`text-base font-black ${isAlarmTriggered ? 'text-rose-400' : 'text-green-400'}`}>
                    {echoAmplitudePct}%
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-slate-500 text-[10px]">{isAr ? 'نسبة منحنى DAC:' : '% DAC Level:'}</div>
                  <div className="text-base font-black text-amber-300">{pctOfDac}%</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-slate-500 text-[10px]">{isAr ? 'المسار الصوتي (S):' : 'Sound Path (S):'}</div>
                  <div className="text-base font-black text-amber-400">{calculatedSoundPathMm.toFixed(1)} mm</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-slate-500 text-[10px]">{isAr ? 'العمق الحقيقي (D):' : 'True Depth (D):'}</div>
                  <div className="text-base font-black text-cyan-400">{calculatedDepthMm.toFixed(1)} mm</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1">
                  <div className="text-slate-500 text-[10px]">{isAr ? 'المسافة السطحية (X):' : 'Surface Dist (X):'}</div>
                  <div className="text-base font-black text-slate-200">{calculatedSurfaceDistMm.toFixed(1)} mm</div>
                </div>
              </div>

              {/* Bidirectional 3D Depth ⇄ Live A-Scan/S-Scan Decay Curve Sync Bar */}
              <div
                data-testid="ascan-decay-sync-bar"
                className="mt-2.5 p-2.5 rounded-xl bg-slate-900/80 border border-cyan-500/30 flex flex-wrap items-center gap-2.5 text-[10.5px] font-mono tabular-nums"
              >
                <button
                  type="button"
                  data-testid="bidirectional-sync-toggle"
                  aria-pressed={depthSyncEnabled}
                  onClick={() => setDepthSyncEnabled((prev) => !prev)}
                  className={`px-2 py-0.5 rounded border text-[9.5px] font-bold cursor-pointer transition ${
                    depthSyncEnabled
                      ? 'border-cyan-400/60 bg-cyan-950/70 text-cyan-200'
                      : 'border-slate-700 bg-slate-950 text-slate-400'
                  }`}
                >
                  {depthSyncEnabled
                    ? isAr
                      ? 'مزامنة 3D ⇄ A/S: مفعلة'
                      : '3D ⇄ A/S Sync: ON'
                    : isAr
                    ? 'مزامنة 3D ⇄ A/S: متوقفة'
                    : '3D ⇄ A/S Sync: OFF'}
                </button>
                <label className="flex items-center gap-2 flex-1 min-w-[180px]">
                  <span className="text-cyan-300 font-bold whitespace-nowrap">
                    {isAr ? 'عمق التلاشي (d):' : 'Decay Depth (d):'}
                  </span>
                  <input
                    type="range"
                    data-testid="ascan-depth-sync-slider"
                    aria-label={
                      isAr
                        ? 'منزلق عمق التلاشي المتزامن مع العارض ثلاثي الأبعاد'
                        : 'A-Scan/S-Scan Decay Depth Slider synced with 3D viewer'
                    }
                    min={1}
                    max={Math.max(2, Number((plateThicknessMm - 0.5).toFixed(1)))}
                    step={0.5}
                    value={Math.max(1, Math.min(Math.max(2, plateThicknessMm - 0.5), flawNominalDepthMm))}
                    onChange={(e) => {
                      const nextD = Number(e.target.value);
                      if (depthSyncEnabled) {
                        handleDepthSyncFromScan(nextD);
                        setPautFocalDepthMm(Math.max(5, Math.min(50, Math.round(nextD))));
                      }
                    }}
                    className="flex-1 accent-cyan-400 cursor-pointer h-1.5 rounded bg-slate-800"
                  />
                </label>
                <span
                  data-testid="ascan-decay-readout"
                  data-spring-seq={decayReadoutAnimSeq}
                  data-spring-active={decayReadoutAnimSeq > 0 ? 'true' : 'false'}
                  className={`text-slate-300 whitespace-nowrap inline-block px-1.5 py-0.5 rounded ${
                    decayReadoutAnimSeq > 0
                      ? decayReadoutAnimSeq % 2 === 1
                        ? 'decay-curve-spring-a'
                        : 'decay-curve-spring-b'
                      : ''
                  }`}
                >
                  <strong className="text-cyan-200">{flawNominalDepthMm.toFixed(1)}mm</strong> ·{' '}
                  <strong className="text-emerald-300">{liveDecayAtCurrentDepth.echoPct}% FSH</strong>{' '}
                  <span className="text-rose-300">(-{liveDecayAtCurrentDepth.attenuationDb.toFixed(1)} dB)</span>
                </span>
                <span
                  data-testid="ascan-sync-direction-badge"
                  data-sync-source={depthSyncSource}
                  className={`px-1.5 py-0.5 rounded border text-[9px] font-bold whitespace-nowrap ${
                    depthSyncSource === '3d'
                      ? 'border-cyan-500/50 bg-cyan-950/60 text-cyan-200'
                      : depthSyncSource === 'scan'
                      ? 'border-amber-500/50 bg-amber-950/60 text-amber-200'
                      : 'border-slate-700 bg-slate-950 text-slate-400'
                  }`}
                >
                  {depthSyncSource === '3d'
                    ? isAr
                      ? '3D → A/S'
                      : '3D → A/S'
                    : depthSyncSource === 'scan'
                    ? isAr
                      ? 'A/S → 3D'
                      : 'A/S → 3D'
                    : isAr
                    ? 'متزامن'
                    : 'Idle'}
                </span>
                <button
                  type="button"
                  data-testid="sync-dac-to-decay-btn"
                  onClick={() => {
                    const depths = [0.25, 0.5, 0.75, 0.98].map((r) => Math.max(1, plateThicknessMm * r));
                    const nextPts = depths.map((dMm) => {
                      const sample = computeEchoDecaySample({
                        depthMm: dMm,
                        baseDepthMm: baseFlawNominalDepthMm,
                        beamAngleDeg: effectiveBeamAngleDeg,
                        waveMode: waveMode === 'longitudinal' ? 'longitudinal' : 'shear',
                        refEchoPct: baseRefEchoPct,
                      });
                      return {
                        soundPathMm: Math.round(sample.soundPathMm),
                        amplitudePct: sample.echoPct,
                      };
                    });
                    setDacPoints(nextPts);
                    setIsDacEnabled(true);
                    setDepthSyncSource('scan');
                  }}
                  className="px-2 py-0.5 rounded border border-amber-500/45 bg-amber-950/40 text-amber-200 hover:bg-amber-900/50 text-[9px] font-bold cursor-pointer"
                >
                  {isAr ? 'مزامنة DAC' : 'Sync DAC'}
                </button>
                {syncedDepthMm !== null && (
                  <button
                    type="button"
                    data-testid="ascan-depth-sync-reset-btn"
                    onClick={() => handleDepthSyncFromScan(null)}
                    className="px-2 py-0.5 rounded border border-slate-700 bg-slate-950 text-slate-300 hover:text-white hover:border-cyan-500/60 text-[9px] font-bold cursor-pointer"
                  >
                    {isAr ? 'إعادة' : 'Reset'}
                  </button>
                )}
              </div>

              {/* Interactive Hands-On -6 dB Drop Length Sizing Recorder */}
              <div className="mt-3 p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <div className="text-slate-300">
                  {isAr
                    ? 'قياس طول العيب عملياً (-6 dB Drop): حرك Y حتى تهبط السعة لنصف قيمتها وسجّل الطرفين:'
                    : 'Hands-on -6 dB Drop Sizing: Move Y until echo drops 50% and capture endpoints:'}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRecord6dBStart}
                    className="px-2.5 py-1 rounded bg-slate-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/60 cursor-pointer"
                  >
                    {isAr ? `بداية العيب Y1${drop6dBY1 !== null ? ` (${drop6dBY1}mm)` : ''}` : `Set Y1${drop6dBY1 !== null ? ` (${drop6dBY1}mm)` : ''}`}
                  </button>
                  <button
                    type="button"
                    onClick={handleRecord6dBEnd}
                    className="px-2.5 py-1 rounded bg-slate-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-950/60 cursor-pointer"
                  >
                    {isAr ? `نهاية العيب Y2${drop6dBY2 !== null ? ` (${drop6dBY2}mm)` : ''}` : `Set Y2${drop6dBY2 !== null ? ` (${drop6dBY2}mm)` : ''}`}
                  </button>
                  <span className="text-amber-400 font-bold tabular-nums">
                    ΔL = {measuredFlawLengthMm.toFixed(1)} mm
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Columns: Complete Hardware Keypad (Adapts between Full UT & Full PAUT Keys) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-4 rounded-2xl border border-slate-800 bg-slate-900/85 space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Sliders className="w-4 h-4 text-cyan-400" />
                  <span>
                    {instrumentMode === 'paut'
                      ? isAr
                        ? 'مفاتيح جهاز PAUT والمصفوفة الطورية'
                        : 'PAUT Focal Law & Hardware Console'
                      : isAr
                      ? 'لوحة مفاتيح جهاز UT الكاملة'
                      : 'Complete UT Hardware Keypad'}
                  </span>
                </span>
                <span className="text-cyan-400 font-bold tabular-nums">{gainDb.toFixed(1)} dB</span>
              </div>

              {/* Angle Beam Buttons (0° Long. + 45°, 60°, 70° Shear) */}
              <div>
                <div className="text-slate-400 text-[11px] mb-1">
                  {isAr ? 'زاوية المجس القياسية (Wedge Angle):' : 'Probe Wedge Angle:'}
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setProbeAngleDeg(0);
                      setVelocityMs(5920);
                      setWaveMode('longitudinal');
                    }}
                    className={`py-1.5 rounded border font-bold transition cursor-pointer text-[11px] ${
                      effectiveBeamAngleDeg === 0
                        ? 'bg-emerald-600 text-white border-emerald-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    0° Long.
                  </button>
                  {[45, 60, 70].map((deg) => (
                    <button
                      key={deg}
                      type="button"
                      onClick={() => {
                        setProbeAngleDeg(deg);
                        setPautCursorAngleDeg(deg);
                        setVelocityMs(3240);
                        setWaveMode('shear');
                      }}
                      className={`py-1.5 rounded border font-bold transition cursor-pointer text-[11px] ${
                        effectiveBeamAngleDeg === deg
                          ? 'bg-cyan-600 text-white border-cyan-400'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {deg}° Shear
                    </button>
                  ))}
                </div>
              </div>

              {/* Precision Receiver Gain Keys (-6, -1, -0.5, +0.5, +1, +6 + Auto 80% FSH) */}
              <div>
                <div className="text-slate-400 text-[11px] mb-1 flex justify-between">
                  <span>{isAr ? 'مفاتيح الكسب الدقيقة (Gain dB):' : 'System Gain Keys (dB):'}</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (echoAmplitudePct > 2) {
                        const dbDiff = 20 * Math.log10(80 / echoAmplitudePct);
                        setGainDb((prev) => Number(Math.min(100, Math.max(0, prev + dbDiff)).toFixed(1)));
                      } else {
                        setGainDb(48.0);
                      }
                    }}
                    className="text-[10px] text-amber-400 hover:underline cursor-pointer"
                  >
                    {isAr ? 'ضبط تلقائي 80% FSH' : 'Set Ref 80% FSH'}
                  </button>
                </div>
                <div className="grid grid-cols-6 gap-1">
                  {[-6, -1, -0.5, 0.5, 1, 6].map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setGainDb((prev) => Number(Math.min(100, Math.max(0, prev + step)).toFixed(1)))}
                      className="py-1.5 rounded bg-slate-950 border border-slate-800 hover:border-cyan-500 text-slate-200 hover:text-white transition cursor-pointer text-[10px] tabular-nums"
                    >
                      {step > 0 ? `+${step}` : `${step}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* PAUT Specific Controls: Active Cursor Angle, Aperture, Focal Depth, Sweep Mode */}
              {instrumentMode === 'paut' ? (
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                      <span>{isAr ? 'مؤشر زاوية المسح القطاعي (35°-75°):' : 'Sectorial Beam Cursor (35°-75°):'}</span>
                      <span className="text-amber-400 font-bold tabular-nums">{pautCursorAngleDeg}°</span>
                    </div>
                    <input
                      type="range"
                      min="35"
                      max="75"
                      step="1"
                      value={pautCursorAngleDeg}
                      onChange={(e) => setPautCursorAngleDeg(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-[10px] text-slate-400 mb-1">{isAr ? 'العناصر الفعالة (Aperture):' : 'Active Aperture:'}</div>
                      <div className="grid grid-cols-3 gap-1">
                        {([16, 32, 64] as const).map((el) => (
                          <button
                            key={el}
                            type="button"
                            onClick={() => setPautApertureElements(el)}
                            className={`py-1 rounded border text-[10px] cursor-pointer ${
                              pautApertureElements === el ? 'bg-amber-500 text-slate-950 font-bold border-amber-300' : 'bg-slate-950 text-slate-400 border-slate-800'
                            }`}
                          >
                            {el}E
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[10px] text-slate-400 mb-1">{isAr ? 'نمط المسح:' : 'Scan Law Mode:'}</div>
                      <div className="grid grid-cols-2 gap-1">
                        <button
                          type="button"
                          onClick={() => setPautSweepMode('sectorial')}
                          className={`py-1 rounded border text-[10px] cursor-pointer ${
                            pautSweepMode === 'sectorial' ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          S-Scan
                        </button>
                        <button
                          type="button"
                          onClick={() => setPautSweepMode('linear')}
                          className={`py-1 rounded border text-[10px] cursor-pointer ${
                            pautSweepMode === 'linear' ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          E-Scan
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                      <span>{isAr ? 'عمق البؤرة (Focal Depth):' : 'Focal Depth:'}</span>
                      <span className="text-amber-400 tabular-nums">{pautFocalDepthMm} mm</span>
                    </div>
                    <input
                      type="range"
                      data-testid="paut-focal-depth-slider"
                      min="5"
                      max="50"
                      step="1"
                      value={pautFocalDepthMm}
                      onChange={(e) => {
                        const nextFocal = Number(e.target.value);
                        setPautFocalDepthMm(nextFocal);
                        if (depthSyncEnabled) {
                          handleDepthSyncFromScan(nextFocal);
                        }
                      }}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </div>

                  {/* Live Focal Law Element Delay Profile */}
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1 tabular-nums">
                      <span>FOCAL LAW DELAYS (EL #{pautStartElement}..#{pautStartElement + pautApertureElements - 1})</span>
                      <span className="text-amber-400">{maxDelayNs} ns</span>
                    </div>
                    <div className="h-9 flex items-end gap-0.5">
                      {elementDelaysNs.slice(0, 32).map((ns, i) => (
                        <div
                          key={i}
                          className="ut-delay-pulse flex-1 bg-gradient-to-t from-amber-600 via-amber-400 to-yellow-200 rounded-t transition-all duration-200"
                          style={{
                            height: `${Math.max(12, Math.round((ns / maxDelayNs) * 100))}%`,
                            animationDelay: `${(i * 45) % 900}ms`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Conventional UT Timebase, Rectification, Pulser & Dual Gates */
                <div className="space-y-3 pt-2 border-t border-slate-800">
                  <div>
                    <div className="text-[11px] text-slate-400 mb-1">{isAr ? 'نطاق الشاشة (Range mm):' : 'Timebase Range:'}</div>
                    <div className="grid grid-cols-5 gap-1">
                      {[50, 100, 150, 200, 250].map((rVal) => (
                        <button
                          key={rVal}
                          type="button"
                          onClick={() => setRangeMm(rVal)}
                          className={`py-1 rounded border text-[10px] cursor-pointer ${
                            rangeMm === rVal ? 'bg-cyan-600 text-white border-cyan-400 font-bold' : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          {rVal}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] text-slate-400 mb-1">{isAr ? 'تقويم الموجة (Rectification):' : 'Rectification Mode:'}</div>
                    <div className="grid grid-cols-4 gap-1">
                      {([
                        { id: 'full', label: 'Full' },
                        { id: 'positive', label: '+Half' },
                        { id: 'negative', label: '-Half' },
                        { id: 'rf', label: 'RF' },
                      ] as const).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setRectification(m.id)}
                          className={`py-1 rounded border text-[10px] cursor-pointer ${
                            rectification === m.id ? 'bg-cyan-600 text-white border-cyan-400 font-bold' : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-[10px] text-slate-400 mb-1">{isAr ? 'جهد النابض (Voltage):' : 'Pulser Voltage:'}</div>
                      <div className="grid grid-cols-3 gap-1">
                        {([100, 200, 400] as const).map((v) => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setPulserVoltageV(v)}
                            className={`py-1 rounded border text-[10px] cursor-pointer ${
                              pulserVoltageV === v ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-950 text-slate-400 border-slate-800'
                            }`}
                          >
                            {v}V
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 mb-1">{isAr ? 'حذف الضوضاء (Reject):' : 'Linear Reject:'}</div>
                      <input
                        type="range"
                        min="0"
                        max="30"
                        step="2"
                        value={rejectPct}
                        onChange={(e) => setRejectPct(Number(e.target.value))}
                        className="w-full accent-rose-500 cursor-pointer mt-1.5"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Dual Gates A & B Controls */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setActiveGateEdit('A')}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        activeGateEdit === 'A' ? 'bg-cyan-600 text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Gate A
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveGateEdit('B')}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        activeGateEdit === 'B' ? 'bg-amber-500 text-slate-950' : 'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}
                    >
                      Gate B
                    </button>
                  </div>
                  <span className="text-[10px] text-slate-400 tabular-nums">
                    {activeGateEdit === 'A'
                      ? `${gateAStartMm}..${gateAStartMm + gateAWidthMm}mm (${gateAThresholdPct}%)`
                      : `${gateBStartMm}..${gateBStartMm + gateBWidthMm}mm (${gateBThresholdPct}%)`}
                  </span>
                </div>

                {activeGateEdit === 'A' ? (
                  <>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isAr ? 'بداية البوابة A:' : 'Gate A Start:'}</span>
                      <span className="text-cyan-400 tabular-nums">{gateAStartMm} mm</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="120"
                      step="1"
                      value={gateAStartMm}
                      onChange={(e) => setGateAStartMm(Number(e.target.value))}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isAr ? 'عتبة الإنذار A (%):' : 'Gate A Threshold:'}</span>
                      <span className="text-cyan-400 tabular-nums">{gateAThresholdPct}% FSH</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      step="5"
                      value={gateAThresholdPct}
                      onChange={(e) => setGateAThresholdPct(Number(e.target.value))}
                      className="w-full accent-cyan-500 cursor-pointer"
                    />
                  </>
                ) : (
                  <>
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isAr ? 'بداية البوابة B:' : 'Gate B Start:'}</span>
                      <span className="text-amber-400 tabular-nums">{gateBStartMm} mm</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="160"
                      step="1"
                      value={gateBStartMm}
                      onChange={(e) => setGateBStartMm(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400">
                      <span>{isAr ? 'عتبة البوابة B (%):' : 'Gate B Threshold:'}</span>
                      <span className="text-amber-400 tabular-nums">{gateBThresholdPct}% FSH</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="90"
                      step="5"
                      value={gateBThresholdPct}
                      onChange={(e) => setGateBThresholdPct(Number(e.target.value))}
                      className="w-full accent-amber-500 cursor-pointer"
                    />
                  </>
                )}
              </div>
            </div>

            {/* Flaw Acoustic Signature & Evaluation Hint Card */}
            <div className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-amber-400" />
                  <span>{isAr ? 'بصمة الصدى وتشخيص العيب' : 'Echo Signature & Flaw Diagnosis'}</span>
                </span>
                <span className={currentFlaw.category === 'Planar' ? 'text-rose-400 font-bold' : 'text-amber-400 font-bold'}>
                  {currentFlaw.category}
                </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">{currentFlaw.description[language]}</p>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300 space-y-1.5">
                <div>
                  <span className="text-cyan-400 font-bold">{isAr ? 'شكل الإشارة على الجهاز: ' : 'Screen Echo Behavior: '}</span>
                  <span>{currentFlaw.echoSignature[language]}</span>
                </div>
                <div>
                  <span className="text-amber-400 font-bold">{isAr ? 'تفاعل كوم الأشعة: ' : 'Beam Cone Interaction: '}</span>
                  <span>{currentFlaw.beamInteractionNote[language]}</span>
                </div>

                {/* Live Allowable Tolerance per Selected Code */}
                <div className="pt-2 border-t border-slate-800 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-400">
                      {isAr ? `سماحية العيب (${activeCodeMeta.shortLabel}):` : `Allowable Tolerance (${activeCodeMeta.shortLabel}):`}
                    </span>
                    <span
                      className={`font-bold tabular-nums ${
                        activeTolerance.isZeroTolerance ? 'text-rose-400' : 'text-emerald-300'
                      }`}
                    >
                      {activeTolerance.toleranceBadge[language]}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400">{activeTolerance.toleranceRuleSummary[language]}</div>
                </div>

                <div className="pt-1 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-slate-400">{isAr ? 'تقييم الكود الفوري:' : 'Instant Code Verdict:'}</span>
                  <button
                    type="button"
                    onClick={() => setActiveStep('code_eval')}
                    className={`font-bold underline cursor-pointer ${isCodeReject ? 'text-rose-400' : 'text-emerald-400'}`}
                  >
                    {isCodeReject ? 'REJECT -> تفاصيل التقييم' : 'ACCEPT -> تفاصيل التقييم'}
                  </button>
                </div>
              </div>

              {/* Record Inspection Attempt to Training Results Dashboard Below */}
              <div className="pt-2 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-300 font-bold">
                    {isAr ? 'قرارك كفاحص للتسجيل بالنتائج:' : 'Your Inspector Disposition:'}
                  </span>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() => setTraineeDisposition('ACCEPT')}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                        traineeDisposition === 'ACCEPT'
                          ? 'bg-emerald-600 text-white border-emerald-400'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}
                    >
                      ACCEPT
                    </button>
                    <button
                      type="button"
                      onClick={() => setTraineeDisposition('REJECT')}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold border cursor-pointer ${
                        traineeDisposition === 'REJECT'
                          ? 'bg-rose-600 text-white border-rose-400'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}
                    >
                      REJECT
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogAttemptToTrainingResults}
                  className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>
                    {isAr
                      ? 'تسجيل الفحص في النتائج التدريبية بالأسفل'
                      : 'Log Inspection to Training Results'}
                  </span>
                </button>
                {lastLoggedScoreToast && (
                  <div className="p-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-[10.5px]">
                    {lastLoggedScoreToast}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          STEP 2: INTERACTIVE CALIBRATION SIMULATOR & COMPLETE HARDWARE KEYS
         ===================================================================== */}
      {activeStep === 'calibration' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-amber-400" />
                <span>
                  {isAr
                    ? 'محاكي تدريب الكالبريشن التفاعلي وجميع مفاتيح ضبط الأجهزة (UT & PAUT Calibration Lab)'
                    : 'Interactive Step-by-Step Calibration Simulator & Complete Hardware Keys'}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isAr
                  ? 'تعلّم خطوات معايرة جهازي UT و PAUT عملياً على البلوكات القياسية (IIW V1, V2, ASME SDH, وبلوك الأنبوب المنحني) من ضبط السرعة والصفر حتى منحنى DAC و TCG.'
                  : 'Hands-on training for UT & PAUT calibration on IIW V1, V2, ASME SDH, and Curved Pipe reference blocks.'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                playCalibrationSuccessPing();
                setIsAutoCalDone(true);
                setVelocityMs(3240);
                setZeroDelayUs(1.25);
                setRangeMm(100);
                setGainDb(48);
                setPautTcgEqualized(true);
                setCalCompletedSteps([1, 2, 3, 4, 5]);
              }}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition cursor-pointer flex items-center gap-2 shadow-lg shadow-amber-500/20 shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{isAr ? 'معايرة تلقائية نموذجية (Auto-Cal Standard)' : 'Auto-Cal Standard (V1/ASME)'}</span>
            </button>
          </div>

          {/* Interactive 5-Step Calibration Coach + Live Reference Block Visualizer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Guided 5-Step Calibration Checklist */}
            <div className="lg:col-span-6 space-y-2.5 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-300 font-bold mb-1">
                <span className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>{isAr ? 'خطوات الكالبريشن العملية الـ 5 (اضغط للتطبيق والتحقق):' : '5-Step Practical Calibration Procedure:'}</span>
                </span>
                <span className="text-cyan-400 tabular-nums">{calCompletedSteps.length}/5 {isAr ? 'مكتمل' : 'Verified'}</span>
              </div>

              {[
                {
                  step: 1,
                  title: isAr ? '1. معايرة سرعة الصوت (Material Sound Velocity)' : '1. Calibrate Material Velocity (c = 3240 / 5920 m/s)',
                  desc: isAr
                    ? 'ضع المجس على قوس R100 ببلوك IIW V1 واضبط السرعة حتى ينطبق الصدى الأول عند 100 مم والثاني عند 200 مم.'
                    : 'Place probe on IIW V1 R100 slot and adjust velocity until echoes align at 100mm & 200mm.',
                  apply: () => {
                    setActiveCalBlock('iiw_v1');
                    setCalTargetSpot('r100_arc');
                    setVelocityMs(3240);
                    toggleCalStepDone(1);
                  },
                },
                {
                  step: 2,
                  title: isAr ? '2. معايرة صفر المجس وتأخير الويدج (Probe Zero / Wedge Delay)' : '2. Calibrate Probe Zero / PAUT Wedge Delay (µs)',
                  desc: isAr
                    ? 'عوض زمن مرور الموجة داخل بلاستيك الويدج (Perspex) ليبدأ الصفر الحقيقي من سطح المعدن (1.25 µs).'
                    : 'Compensate transit time inside Perspex wedge so 0.0mm starts strictly at specimen entry surface.',
                  apply: () => {
                    setActiveCalBlock('iiw_v1');
                    setCalTargetSpot('r100_arc');
                    setZeroDelayUs(1.25);
                    toggleCalStepDone(2);
                  },
                },
                {
                  step: 3,
                  title: isAr ? '3. تحديد نقطة خروج الشعاع والتحقق من الزاوية (Index & Angle)' : '3. Verify Beam Index Point & Refracted Angle (θ)',
                  desc: isAr
                    ? 'وجه المجس نحو ثقب Ø1.5mm SDH وحركه ذهاباً وإياباً لأقصى قمة (Max Peak) للتأكد من دقة الزاوية (60° ± 2°).'
                    : 'Maximize echo on Ø1.5mm SDH target to mark true Beam Index Point and verify refracted angle.',
                  apply: () => {
                    setActiveCalBlock('iiw_v1');
                    setCalTargetSpot('sdh_angle');
                    setProbeAngleDeg(60);
                    toggleCalStepDone(3);
                  },
                },
                {
                  step: 4,
                  title:
                    instrumentMode === 'paut'
                      ? isAr
                        ? '4. موازنة حساسية الزوايا والعمق (PAUT ACG + 3-Point TCG)'
                        : '4. Equalize PAUT Angular (ACG) & Time-Corrected Gain (TCG)'
                      : isAr
                      ? '4. بناء منحنى تصحيح السعة بالمسافة (3-Point ASME DAC Curve)'
                      : '4. Construct 3-Point ASME SDH DAC Curve (1/4T, 1/2T, 3/4T)',
                  desc: isAr
                    ? 'سجل قمم الثقوب الجانبية عند أعماق 1/4T و 1/2T و 3/4T على بلوك ASME (أو البلوك المنحني للأنابيب) عند 80% FSH.'
                    : 'Record Side-Drilled Hole peaks at 1/4T, 1/2T, and 3/4T depths on ASME or Curved Pipe reference block.',
                  apply: () => {
                    setActiveCalBlock(specimenGeometry === 'curved' ? 'curved_pipe_block' : 'asme_basic');
                    setCalTargetSpot('sdh_dac_2');
                    setIsDacEnabled(true);
                    setPautTcgEqualized(true);
                    setDacPoints([
                      { soundPathMm: 22, amplitudePct: 80 },
                      { soundPathMm: 48, amplitudePct: 62 },
                      { soundPathMm: 78, amplitudePct: 44 },
                    ]);
                    toggleCalStepDone(4);
                  },
                },
                {
                  step: 5,
                  title: isAr ? '5. تصحيح الفقد السطحي وإضافة +6dB للمسح (Transfer & Scan Gain)' : '5. Apply Transfer Correction & +6 dB Scanning Gain',
                  desc: isAr
                    ? 'أضف +6 dB كسب مسح استكشافي لضمان عدم تفويت أي عيب أثناء المسح اليدوي، ثم أعده للمرجع عند التقييم.'
                    : 'Add +6 dB scanning sensitivity margin during search scan; remove prior to code amplitude evaluation.',
                  apply: () => {
                    setIsScanningGainActive(true);
                    toggleCalStepDone(5);
                  },
                },
              ].map((item) => {
                const done = calCompletedSteps.includes(item.step);
                return (
                  <div
                    key={item.step}
                    {...clickable(item.apply, isAr ? 'تطبيق الخطوة' : 'Apply step')}
                    className={`p-3 rounded-xl border transition cursor-pointer flex items-start gap-3 ${
                      done
                        ? 'bg-emerald-950/25 border-emerald-500/40 text-emerald-100'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className={`p-1 rounded mt-0.5 shrink-0 ${done ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'}`}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-bold text-xs">{item.title}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Calibration Block Canvas & Target Selector */}
            <div className="lg:col-span-6 space-y-3">
              <div className="rounded-2xl border border-slate-800 bg-black p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <span className="text-white font-bold">
                    {isAr ? 'محاكي بلوك المعايرة التفاعلي:' : 'Interactive Reference Calibration Block:'}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {([
                      { id: 'iiw_v1', label: 'IIW V1' },
                      { id: 'iiw_v2', label: 'IIW V2' },
                      { id: 'asme_basic', label: 'ASME SDH' },
                      { id: 'curved_pipe_block', label: isAr ? 'بلوك كيرف أنبوب' : 'Curved Block' },
                    ] as const).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => {
                          playCalibrationClick();
                          setActiveCalBlock(b.id);
                        }}
                        className={`px-2.5 py-1 rounded text-[10px] font-bold border cursor-pointer ${
                          activeCalBlock === b.id ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                        }`}
                      >
                        {b.label}
                      </button>
                    ))}
                  </div>
                </div>

                <canvas
                  ref={calBlockCanvasRef}
                  width={540}
                  height={220}
                  className="w-full h-52 rounded-xl bg-slate-950 border border-slate-800 select-none"
                />

                <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setCalTargetSpot('r100_arc')}
                    className={`py-1.5 rounded border cursor-pointer ${
                      calTargetSpot === 'r100_arc' ? 'bg-amber-500 text-slate-950 font-bold border-amber-300' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    {isAr ? 'قوس R100 (السرعة والصفر)' : 'R100 Arc (Vel & Zero)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalTargetSpot('sdh_angle')}
                    className={`py-1.5 rounded border cursor-pointer ${
                      calTargetSpot === 'sdh_angle' ? 'bg-amber-500 text-slate-950 font-bold border-amber-300' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    {isAr ? 'ثقب التحقق من الزاوية' : 'SDH Angle Verification'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCalBlock('asme_basic');
                      setCalTargetSpot('sdh_dac_2');
                    }}
                    className={`py-1.5 rounded border cursor-pointer ${
                      calTargetSpot.startsWith('sdh_dac') ? 'bg-amber-500 text-slate-950 font-bold border-amber-300' : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    {isAr ? 'ثقوب 1/4T · 1/2T · 3/4T DAC' : '1/4T-3/4T DAC/TCG Holes'}
                  </button>
                </div>

                {isAutoCalDone && (
                  <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
                    {isAr
                      ? 'تمت المعايرة القياسية بنجاح: السرعة 3240 m/s · الصفر 1.25 µs · منحنى DAC / TCG مفعل ومعتمد.'
                      : 'Calibration Verified: Shear Velocity 3240 m/s · Zero 1.25 µs · 3-Point DAC/TCG Active.'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Complete Hardware Parameter Banks */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs pt-2">
            {/* 1. Velocity & Probe Zero */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="font-bold text-cyan-400 flex items-center gap-1.5 pb-2 border-b border-slate-800">
                <Compass className="w-4 h-4" />
                <span>1. VELOCITY & PROBE ZERO (µs)</span>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-1">{isAr ? 'سرعة الصوت في الخامة:' : 'Material Acoustic Velocity:'}</div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={velocityMs}
                    onChange={(e) => setVelocityMs(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white tabular-nums"
                  />
                  <span className="text-slate-400">m/s</span>
                </div>
                <div className="grid grid-cols-2 gap-1 mt-1.5">
                  <button
                    type="button"
                    onClick={() => setVelocityMs(3240)}
                    className={`py-1 text-[10px] rounded border cursor-pointer ${velocityMs === 3240 ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                  >
                    Steel Shear (3240)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVelocityMs(5920)}
                    className={`py-1 text-[10px] rounded border cursor-pointer ${velocityMs === 5920 ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                  >
                    Steel Long. (5920)
                  </button>
                </div>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-1">{isAr ? 'تأخير صفر المجس / الويدج:' : 'Probe / Wedge Zero Delay:'}</div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.05"
                    value={zeroDelayUs}
                    onChange={(e) => setZeroDelayUs(Number(e.target.value))}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-white tabular-nums"
                  />
                  <span className="text-slate-400">µs</span>
                </div>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-1">{isAr ? 'إزاحة العرض (Display Delay):' : 'Display Delay (mm):'}</div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="2"
                  value={displayDelayMm}
                  onChange={(e) => setDisplayDelayMm(Number(e.target.value))}
                  className="w-full accent-cyan-500 cursor-pointer"
                />
              </div>
            </div>

            {/* 2. Pulser & Receiver */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="font-bold text-amber-400 flex items-center gap-1.5 pb-2 border-b border-slate-800">
                <Cpu className="w-4 h-4" />
                <span>2. PULSER & RECEIVER (P/R)</span>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-1">{isAr ? 'مقاومة التخميد (Damping):' : 'Damping:'}</div>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDamping('50_ohm')}
                    className={`py-1.5 rounded border font-bold text-[10px] cursor-pointer ${damping === '50_ohm' ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                  >
                    50 Ω (Resolution)
                  </button>
                  <button
                    type="button"
                    onClick={() => setDamping('500_ohm')}
                    className={`py-1.5 rounded border font-bold text-[10px] cursor-pointer ${damping === '500_ohm' ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-800'}`}
                  >
                    500 Ω (Penetration)
                  </button>
                </div>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-1">{isAr ? 'مرشح التردد (Bandpass Filter):' : 'Bandpass Filter:'}</div>
                <div className="grid grid-cols-2 gap-1">
                  {(['broadband', '2mhz', '4mhz', '5mhz'] as const).map((flt) => (
                    <button
                      key={flt}
                      type="button"
                      onClick={() => {
                        setBandpassFilter(flt);
                        if (flt === '2mhz') setProbeFrequencyMhz(2.0);
                        if (flt === '4mhz') setProbeFrequencyMhz(4.0);
                        if (flt === '5mhz') setProbeFrequencyMhz(5.0);
                      }}
                      className={`py-1 rounded border text-[10px] uppercase cursor-pointer ${
                        bandpassFilter === flt ? 'bg-cyan-600 text-white border-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {flt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-1">{isAr ? 'تردد تكرار النبضات (PRF):' : 'Pulse Repetition Freq (PRF):'}</div>
                <div className="grid grid-cols-4 gap-1">
                  {([100, 250, 500, 1000] as const).map((hz) => (
                    <button
                      key={hz}
                      type="button"
                      onClick={() => setPrfHz(hz)}
                      className={`py-1 rounded border text-[10px] cursor-pointer ${
                        prfHz === hz ? 'bg-amber-600 text-white border-amber-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {hz}Hz
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Calibration Block & DAC */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="font-bold text-green-400 flex items-center gap-1.5 pb-2 border-b border-slate-800">
                <Layers className="w-4 h-4" />
                <span>3. CALIBRATION BLOCK & DAC</span>
              </div>

              <div>
                <div className="flex items-center justify-between text-slate-400 text-[11px] mb-1">
                  <span>{isAr ? 'منحنى DAC ثلاثي النقاط:' : '3-Point DAC Curve:'}</span>
                  <button
                    type="button"
                    onClick={() => setIsDacEnabled(!isDacEnabled)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${isDacEnabled ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-500'}`}
                  >
                    DAC {isDacEnabled ? 'ENABLED' : 'OFF'}
                  </button>
                </div>
                <div className="space-y-1 text-[10px] text-slate-400 tabular-nums">
                  {dacPoints.map((pt, i) => (
                    <div key={i} className="flex justify-between bg-slate-900 px-2 py-1 rounded">
                      <span>Point #{i + 1}: S = {pt.soundPathMm} mm</span>
                      <span className="text-amber-400 font-bold">{pt.amplitudePct}% FSH</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const sNew = calculatedSoundPathMm > 0 ? Math.round(calculatedSoundPathMm) : 35;
                    const aNew = echoAmplitudePct > 5 ? echoAmplitudePct : 75;
                    setDacPoints((prev) => [...prev, { soundPathMm: sNew, amplitudePct: aNew }].sort((a, b) => a.soundPathMm - b.soundPathMm).slice(0, 5));
                  }}
                  className="py-1.5 rounded bg-emerald-600/30 border border-emerald-500/50 text-emerald-300 text-[10px] font-bold cursor-pointer hover:bg-emerald-600/40"
                >
                  {isAr ? '+ تسجيل نقطة DAC' : '+ Record DAC Pt'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDacPoints([
                      { soundPathMm: 22, amplitudePct: 80 },
                      { soundPathMm: 48, amplitudePct: 62 },
                      { soundPathMm: 78, amplitudePct: 44 },
                    ])
                  }
                  className="py-1.5 rounded bg-slate-900 border border-slate-700 text-slate-300 text-[10px] cursor-pointer hover:text-white"
                >
                  {isAr ? 'استعادة 3 نقاط ASME' : 'Reset 3-Pt ASME'}
                </button>
              </div>
            </div>

            {/* 4. PAUT Array, Wedge & TCG Calibration */}
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="font-bold text-sky-400 flex items-center gap-1.5 pb-2 border-b border-slate-800">
                <Activity className="w-4 h-4" />
                <span>4. PAUT FOCAL LAW & TCG</span>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>{isAr ? 'عنصر البداية (Start Element):' : 'Start Element:'}</span>
                  <span className="text-sky-400 tabular-nums">#{pautStartElement}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max={Math.max(1, 65 - pautApertureElements)}
                  value={pautStartElement}
                  onChange={(e) => setPautStartElement(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="text-[11px] text-slate-400 mb-1">{isAr ? 'خطوة العناصر (Element Pitch):' : 'Element Pitch (mm):'}</div>
                <div className="grid grid-cols-3 gap-1">
                  {[0.5, 0.6, 1.0].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPautElementPitchMm(p)}
                      className={`py-1 rounded border text-[10px] cursor-pointer ${
                        pautElementPitchMm === p ? 'bg-sky-600 text-white border-sky-400 font-bold' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {p} mm
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPautTcgEqualized(!pautTcgEqualized)}
                className={`w-full py-1.5 rounded border text-[10px] font-bold cursor-pointer ${
                  pautTcgEqualized ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50' : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                {pautTcgEqualized ? 'ACG + TCG EQUALIZED ✓' : 'CALIBRATE ACG + TCG'}
              </button>
            </div>
          </div>

          {/* Full V1 (ISO 2400) & V2 (ISO 7963) Blocks + 7-Stage Code Calibration & Weld Start-Check Simulator */}
          <div className="pt-4 border-t border-slate-800">
            <V1V2CalibrationLab
              language={language}
              onCompleteAndProceedToWeld={(cal) => {
                setVelocityMs(cal.velocityMs);
                setZeroDelayUs(cal.zeroDelayUs);
                setProbeAngleDeg(cal.probeAngleDeg);
                setGainDb(cal.gainDb);
                setRangeMm(cal.rangeMm);
                setIsScanningGainActive(cal.scanningGainActive);
                setIsAutoCalDone(true);
                setCalCompletedSteps([1, 2, 3, 4, 5]);
                setActiveStep('scan_inspect');
              }}
            />
          </div>

          {/* Dedicated Step-by-Step ASME DAC Curve & Specimen Thickness Attenuation Builder */}
          <div className="pt-4">
            <DacCalibrationBuilder
              language={language}
              onSyncDacPoints={(points, refGainDb) => {
                playCalibrationSuccessPing();
                setDacPoints(points);
                setGainDb(refGainDb);
                setIsDacEnabled(true);
              }}
            />
          </div>
        </div>
      )}

      {/* =====================================================================
          STEP 3: HOW TO EVALUATE FLAWS & MULTI-CODE COMPLIANCE ENGINE
         ===================================================================== */}
      {activeStep === 'code_eval' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-400" />
                <span>
                  {isAr
                    ? 'منهجية تقييم العيوب ومطابقتها بالأكواد الهندسية: ما المرفوض وما المسموح؟'
                    : 'Code Compliance & Flaw Acceptance Engine'}
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isAr
                  ? 'تعلّم كيف يقيم مهندس المستوى الثاني والثالث (Level II / III) العيب المكتشف من حيث الطبيعة والطول والارتفاع والسعة مقابل حدود القبول والرفض.'
                  : 'Evaluate flaw nature, -6 dB length, height Δh, and % DAC amplitude against ASME Sec VIII, B31.3, AWS D1.1, and API 1104.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {INSPECTION_CODES_META.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCode(c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition cursor-pointer border ${
                    selectedCode === c.id
                      ? 'bg-cyan-600 text-white border-cyan-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {c.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Code Verdict Banner */}
          <div
            className={`p-5 rounded-2xl border-2 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              isCodeReject
                ? 'bg-rose-950/30 border-rose-500/50 text-rose-200'
                : 'bg-emerald-950/30 border-emerald-500/50 text-emerald-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl mt-0.5 ${isCodeReject ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'}`}>
                {isCodeReject ? <XCircle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
              </div>
              <div>
                <div className="text-xs font-mono text-slate-300">{codeClauseCitation}</div>
                <div className="text-xl sm:text-2xl font-black mt-0.5">
                  {isCodeReject
                    ? isAr
                      ? 'القرار: مرفوض قطعياً (VERDICT: REJECTED / UNACCEPTABLE)'
                      : 'VERDICT: REJECTED / UNACCEPTABLE'
                    : isAr
                    ? 'القرار: مقبول هندسياً (VERDICT: ACCEPTED / COMPLIANT)'
                    : 'VERDICT: ACCEPTED / COMPLIANT'}
                </div>
                <p className="text-xs sm:text-sm mt-1.5 leading-relaxed text-slate-200">{codeExplanation}</p>
              </div>
            </div>

            <div className="shrink-0 p-3 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-center tabular-nums">
              <div className="text-[10px] text-slate-400">{isAr ? 'أبعاد العيب المقاسة:' : 'Measured Sizing:'}</div>
              <div className="text-base font-bold text-amber-400">{currentFlaw.category}</div>
              <div className="text-xs text-slate-200 mt-1">
                L = {measuredFlawLengthMm.toFixed(1)} mm · Δh = {measuredFlawHeightMm.toFixed(1)} mm
              </div>
            </div>
          </div>

          {/* Interactive Sizing Controls: 6 dB Drop Length + Tip Diffraction Height */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">
                  {isAr ? '1. قياس طول العيب بطريقة هبوط 6 ديسيبل (-6 dB Drop Length):' : '1. Flaw Length Sizing via 6 dB Drop (L):'}
                </span>
                <span className="text-cyan-400 font-bold tabular-nums">{measuredFlawLengthMm.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                min="2"
                max="35"
                step="0.5"
                value={measuredFlawLengthMm}
                onChange={(e) => setMeasuredFlawLengthMm(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>2 mm (Isolated)</span>
                <span>6 mm (ASME UW-51 Limit @ t=25mm)</span>
                <span>35 mm (Extended)</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">
                  {isAr ? '2. قياس ارتفاع العيب بحيود القمة (Tip Diffraction Height Δh):' : '2. Flaw Through-Wall Height Sizing (Δh):'}
                </span>
                <span className="text-amber-400 font-bold tabular-nums">{measuredFlawHeightMm.toFixed(1)} mm</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="12"
                step="0.5"
                value={measuredFlawHeightMm}
                onChange={(e) => setMeasuredFlawHeightMm(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0.5 mm</span>
                <span>3.5 mm (Root Crack Height)</span>
                <span>12.0 mm</span>
              </div>
            </div>
          </div>

          {/* 4-Stage Educational Guide: How Inspectors Evaluate Indications */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            {[
              {
                title: isAr ? 'الخطوة 1: تعظيم الصدى (Maximization)' : 'Step 1: Echo Maximization',
                body: isAr
                  ? 'حرك المجس للأمام والخلف (X) مع دوران طفيف (±10° Swivel) للوصول لأعلى قمة صدى وتسجيل S و D.'
                  : 'Scan X standoff with ±10° orbital swivel to peak echo amplitude and read true Sound Path S & Depth D.',
              },
              {
                title: isAr ? 'الخطوة 2: تصنيف النوع (Characterization)' : 'Step 2: Planar vs Volumetric',
                body: isAr
                  ? 'لاحظ شكل الموجة عند الدوران: الشرخ ونقص الانصهار يهبط فجأة (Planar)، بينما الخبث والمسام يحافظ على قمم متعددة.'
                  : 'Observe angular drop-off: planar cracks/LOF drop sharply off-normal; volumetric slag shows multi-peak echoes.',
              },
              {
                title: isAr ? 'الخطوة 3: تحجيم الأبعاد (-6dB & Δh)' : 'Step 3: Length & Height Sizing',
                body: isAr
                  ? 'حرك المجس موازياً للحام (Y) حتى تنخفض القمة بمقدار النصف (-6 dB) لقياس الطول L، واستخدم PAUT S-Scan لقياس Δh.'
                  : 'Move parallel to weld (Y) until peak drops 50% (-6 dB) for length L, and read crack tip diffraction for Δh.',
              },
              {
                title: isAr ? 'الخطوة 4: قرار القبول أو الرفض' : 'Step 4: Code Disposition',
                body: isAr
                  ? 'تُرفض العيوب التي تتخطى 20% DAC إن كانت مستوية، وتُقارن العيوب الحجمية بحد الطول الأقصى للكود المختار.'
                  : 'Reject all planar flaws regardless of length; compare volumetric inclusions >20% DAC against max length tables.',
              },
            ].map((card, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <div className="font-bold text-cyan-400">{card.title}</div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>

          {/* Multi-Code Side-by-Side Comparison Matrix for Active Defect */}
          <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
            <table className="w-full text-start border-collapse font-mono text-xs tabular-nums">
              <thead>
                <tr className="bg-slate-900 text-slate-300 text-[11px]">
                  <th className="p-3 border-b border-slate-800 text-start">{isAr ? 'الكود المرجعي' : 'Standard Code'}</th>
                  <th className="p-3 border-b border-slate-800 text-start">{isAr ? 'سماحية هذا العيب في الكود' : 'Allowable Tolerance'}</th>
                  <th className="p-3 border-b border-slate-800 text-start">{isAr ? 'شرط السعة والفقرة' : 'Clause & Amplitude Rule'}</th>
                  <th className="p-3 border-b border-slate-800 text-start">{isAr ? 'القرار الحالي' : 'Disposition'}</th>
                </tr>
              </thead>
              <tbody>
                {(['asme_viii', 'asme_b31_3', 'aws_d1_1', 'api_1104', 'iso_11666'] as const).map((codeId) => {
                  const res = evaluateAgainstCode(codeId);
                  return (
                    <tr key={codeId} className="border-b border-slate-800/70 text-slate-300">
                      <td className="p-3 font-bold text-white">{res.citation}</td>
                      <td className="p-3 font-bold">
                        <span className={res.tolerance.isZeroTolerance ? 'text-rose-400' : 'text-emerald-300'}>
                          {res.limitText}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400 text-[11px]">
                        {res.clauseRef} · {res.tolerance.amplitudeCriterion[language]}
                      </td>
                      <td className="p-3">
                        <span className={`font-bold ${res.reject ? 'text-rose-400' : 'text-emerald-400'}`}>
                          {res.reject ? (isAr ? 'مرفوض (REJECT)' : 'REJECT') : (isAr ? 'مقبول (ACCEPT)' : 'ACCEPT')}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Complete 16-Defect Allowable Tolerance Schedule for Active Selected Code & Thickness t */}
          <div className="space-y-3 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-amber-400" />
                  <span>
                    {isAr
                      ? `جدول سماحية كل عيب من العيوب الـ 16 بناءً على الكود المستخدم (${activeCodeMeta.shortLabel} · t = ${plateThicknessMm} مم)`
                      : `Allowable Tolerance Schedule for All 16 Weld Defects (${activeCodeMeta.shortLabel} · t = ${plateThicknessMm} mm)`}
                  </span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isAr
                    ? 'تتحدث قيم السماحية تلقائياً عند تغيير الكود أعلاه أو تغيير سماكة العينة (t). اضغط على أي عيب لمحاكاته وتقييمه.'
                    : 'Allowable length (L_max) and depth/height (Δh_max) recalculate automatically with active code and specimen thickness t.'}
                </p>
              </div>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950">
              <table className="w-full text-start border-collapse font-mono text-xs tabular-nums">
                <thead>
                  <tr className="bg-slate-900 text-slate-300 text-[11px]">
                    <th className="p-2.5 border-b border-slate-800 text-start">#</th>
                    <th className="p-2.5 border-b border-slate-800 text-start">{isAr ? 'العيب الهندسي' : 'Defect Name'}</th>
                    <th className="p-2.5 border-b border-slate-800 text-start">{isAr ? 'الطبيعة' : 'Category'}</th>
                    <th className="p-2.5 border-b border-slate-800 text-start">{isAr ? 'السماحية المسموحة بالكود' : 'Code Allowable Tolerance'}</th>
                    <th className="p-2.5 border-b border-slate-800 text-start">{isAr ? 'معيار السعة والملاحظات' : 'Amplitude & Sizing Rule'}</th>
                    <th className="p-2.5 border-b border-slate-800 text-start">{isAr ? 'مرجع الفقرة' : 'Code Clause'}</th>
                  </tr>
                </thead>
                <tbody>
                  {allDefectsToleranceSchedule.map(({ defect, tolerance }, idx) => {
                    const isCurrent = defect.id === currentFlaw.id;
                    return (
                      <tr
                        key={defect.id}
                        {...clickableRow(() => setSelectedFlawId(defect.id))}
                        className={`border-b border-slate-800/70 cursor-pointer transition ${
                          isCurrent ? 'bg-cyan-950/45 text-white' : 'text-slate-300 hover:bg-slate-900/70'
                        }`}
                      >
                        <td className="p-2.5 text-cyan-400 font-bold">
                          {idx + 1}. {defect.codeSymbol}
                        </td>
                        <td className="p-2.5 font-bold">{defect.name[language]}</td>
                        <td className="p-2.5">
                          <span className={defect.category === 'Planar' ? 'text-rose-400 font-bold' : 'text-amber-300'}>
                            {defect.category}
                          </span>
                        </td>
                        <td className="p-2.5 font-bold">
                          <span className={tolerance.isZeroTolerance ? 'text-rose-400' : 'text-emerald-300'}>
                            {tolerance.toleranceBadge[language]}
                          </span>
                        </td>
                        <td className="p-2.5 text-[11px] text-slate-400">{tolerance.amplitudeCriterion[language]}</td>
                        <td className="p-2.5 text-[11px] text-slate-400">{tolerance.clauseRef}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          STEP 4: OFFICIAL PDF INSPECTION REPORT & VIRTUAL ELECTRONIC SIGNATURE
         ===================================================================== */}
      {activeStep === 'report' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                <span>{isAr ? 'تقرير الفحص الهندسي المعتمد بالموجات فوق الصوتية (PDF + توقيع إلكتروني)' : 'Official Ultrasonic Examination Test Report'}</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                {isAr
                  ? 'أدخل بيانات المفتش ووقّع إلكترونياً لتوليد وتحميل ملف تقرير فحص رسمي (PDF) بنتائج المحاكاة وحالة اللحام (مقبول / مرفوض).'
                  : 'Sign with the virtual electronic signature pad and export an official PDF Inspection Report with your simulation results and code verdict.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadPdfReport}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs transition cursor-pointer flex items-center gap-2 shadow-lg shadow-emerald-950/50"
              >
                <Download className="w-4 h-4" />
                <span>{isAr ? 'توليد وتحميل تقرير الفحص (PDF)' : 'Download Signed PDF Report'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdfReport}
                className="px-3.5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition cursor-pointer flex items-center gap-2"
              >
                <Printer className="w-4 h-4" />
                <span>{isAr ? 'طباعة / تصدير PDF' : 'Print / Export PDF'}</span>
              </button>
            </div>
          </div>

          {pdfDownloadSuccess && (
            <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center justify-between">
              <span>
                {isAr
                  ? `✓ تم إنشاء وتحميل ملف التقرير PDF بنجاح متضمناً التوقيع الإلكتروني وحالة اللحام (${isCodeReject ? 'مرفوض REJECTED' : 'مقبول ACCEPTED'}).`
                  : `✓ Official PDF Inspection Report generated with electronic signature and weld disposition (${isCodeReject ? 'REJECTED' : 'ACCEPTED'}).`}
              </span>
            </div>
          )}

          {/* Inspector Details + Virtual Electronic Signature Pad */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
              <div className="font-bold text-cyan-400 pb-1 border-b border-slate-800">
                {isAr ? 'بيانات الفاحص والوصلة للتقرير:' : 'Inspector & Weld Identification:'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 block">
                  <span className="text-slate-400 text-[11px]">{isAr ? 'اسم المفتش المعتمد:' : 'Inspector Name:'}</span>
                  <input
                    type="text"
                    value={inspectorName}
                    onChange={(e) => setInspectorName(e.target.value)}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-slate-400 text-[11px]">{isAr ? 'مستوى التأهيل:' : 'ASNT / ISO Level:'}</span>
                  <select
                    value={inspectorLevel}
                    onChange={(e) => setInspectorLevel(e.target.value as 'Level II' | 'Level III')}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  >
                    <option value="Level II">ASNT NDT Level II</option>
                    <option value="Level III">ASNT NDT Level III</option>
                  </select>
                </label>
                <label className="space-y-1 block">
                  <span className="text-slate-400 text-[11px]">{isAr ? 'العميل / المنشأة:' : 'Client / Facility:'}</span>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-slate-400 text-[11px]">{isAr ? 'رقم وصلة اللحام:' : 'Weld Joint ID:'}</span>
                  <input
                    type="text"
                    value={weldJointId}
                    onChange={(e) => setWeldJointId(e.target.value)}
                    className="w-full rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-white"
                  />
                </label>
              </div>
            </div>

            <div className="lg:col-span-6">
              <VirtualSignaturePad
                language={language}
                inspectorName={inspectorName}
                onSignatureChange={(dataUrl) => setSignatureDataUrl(dataUrl)}
              />
            </div>
          </div>

          {/* Live Certificate Report Preview */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-800 text-[11px]">
              <div>
                <span className="text-slate-500 block">Report Number:</span>
                <span className="text-white font-bold">INSCO-UT-2026-0428</span>
              </div>
              <div>
                <span className="text-slate-500 block">Specimen Geometry:</span>
                <span className="text-emerald-400 font-bold">
                  {specimenGeometry === 'curved' ? `Curved Pipe (OD ${pipeOuterDiameterMm}mm · t=${plateThicknessMm}mm)` : `Flat Butt Plate (t=${plateThicknessMm}mm)`}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Client / Facility:</span>
                <span className="text-white font-bold">{clientName}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Code & Standard:</span>
                <span className="text-cyan-400 font-bold">{codeClauseCitation}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-slate-800 text-[11px]">
              <div>
                <span className="text-slate-500 block">Instrument Mode:</span>
                <span className="text-slate-200">
                  {instrumentMode === 'paut' ? `OmniScan X3 PAUT (${pautApertureElements}E)` : 'Krautkrämer USM 35X UT'}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Transducer / Angle:</span>
                <span className="text-slate-200">{effectiveBeamAngleDeg}° Shear ({probeFrequencyMhz} MHz)</span>
              </div>
              <div>
                <span className="text-slate-500 block">Calibration Setup:</span>
                <span className="text-slate-200">{velocityMs} m/s · {zeroDelayUs} µs · {gainDb.toFixed(1)} dB</span>
              </div>
              <div>
                <span className="text-slate-500 block">Final Weld Status:</span>
                <span className={`font-black ${isCodeReject ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {isCodeReject ? 'REJECTED (مرفوض)' : 'ACCEPTED (مقبول)'}
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse border border-slate-800 tabular-nums">
                <thead>
                  <tr className="bg-slate-900 text-slate-400 text-[10px]">
                    <th className="p-2 border border-slate-800">#</th>
                    <th className="p-2 border border-slate-800">Discontinuity</th>
                    <th className="p-2 border border-slate-800">Type</th>
                    <th className="p-2 border border-slate-800">Sound Path (S)</th>
                    <th className="p-2 border border-slate-800">True Depth (D)</th>
                    <th className="p-2 border border-slate-800">Length × Δh</th>
                    <th className="p-2 border border-slate-800">% FSH</th>
                    <th className="p-2 border border-slate-800">Disposition</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="text-slate-300">
                    <td className="p-2 border border-slate-800">1</td>
                    <td className="p-2 border border-slate-800 font-bold text-white">{currentFlaw.name.en}</td>
                    <td className="p-2 border border-slate-800">{currentFlaw.category}</td>
                    <td className="p-2 border border-slate-800">
                      {(calculatedSoundPathMm > 0 ? calculatedSoundPathMm : flawNominalDepthMm / cosTheta).toFixed(1)} mm
                    </td>
                    <td className="p-2 border border-slate-800">{calculatedDepthMm.toFixed(1)} mm</td>
                    <td className="p-2 border border-slate-800">
                      {measuredFlawLengthMm.toFixed(1)} × {measuredFlawHeightMm.toFixed(1)} mm
                    </td>
                    <td className="p-2 border border-slate-800 font-bold text-amber-400">
                      {echoAmplitudePct > 0 ? echoAmplitudePct : Math.round(currentFlaw.reflectivityFactor * 82)}%
                    </td>
                    <td className="p-2 border border-slate-800">
                      <span className={`font-bold ${isCodeReject ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {isCodeReject ? 'REJECT' : 'ACCEPT'}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Live 3D Volumetric & Orientation Telemetry Bar */}
            {flawOrientTelemetry && (
              <div className="p-3 rounded-xl bg-slate-900/80 border border-cyan-500/30 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-[11px] tabular-nums">
                <div>
                  <span className="text-slate-500 block">Width (W)</span>
                  <span className="text-white font-bold">{flawOrientTelemetry.widthMm.toFixed(1)} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Volume</span>
                  <span className="text-cyan-300 font-bold">{flawOrientTelemetry.volumeMm3.toFixed(1)} mm³</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Eq. Sphere (D_eq)</span>
                  <span className="text-white font-bold">{flawOrientTelemetry.eqSphereDiaMm.toFixed(1)} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Ligament</span>
                  <span className="text-emerald-300 font-bold">{flawOrientTelemetry.remainingLigamentMm.toFixed(1)} mm</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Tilt α / Yaw β</span>
                  <span className="text-amber-300 font-bold">{flawOrientTelemetry.tiltDeg}° / {flawOrientTelemetry.yawDeg}°</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Echo Factor</span>
                  <span className="text-amber-400 font-bold">{flawOrientTelemetry.reflectionEfficiencyPct}%</span>
                </div>
              </div>
            )}

            {/* Saved 3D Volumetric Snapshots Log (persisted locally in localStorage) */}
            <div data-testid="report-volumetric-snapshots" className="space-y-2.5 pt-2 border-t border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-cyan-300">
                  {isAr
                    ? `لقطات العيوب الحجمية ثلاثية الأبعاد المحفوظة (${savedSnapshots.length})`
                    : `Saved 3D Volumetric Snapshots (${savedSnapshots.length})`}
                </div>
                {savedSnapshots.length > 0 && (
                  <button
                    type="button"
                    data-testid="clear-volumetric-snapshots-btn"
                    onClick={handleClearAllSnapshots}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-rose-500/60 text-slate-300 hover:text-rose-300 text-[10px] font-bold transition cursor-pointer inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{isAr ? 'مسح الكل' : 'Clear All'}</span>
                  </button>
                )}
              </div>

              {savedSnapshots.length === 0 ? (
                <p className="text-[11px] text-slate-500">
                  {isAr
                    ? 'لم تُحفظ لقطات بعد. استخدم زر "Save 3D Snapshot" داخل عارض العيب ثلاثي الأبعاد في المرحلة 1 لتضمينها هنا وفي ملف PDF.'
                    : 'No snapshots saved yet. Click "Save 3D Snapshot" inside the Step 1 3D flaw viewer to archive entries here and include them in the PDF report.'}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse border border-slate-800 tabular-nums text-[10px]">
                    <thead>
                      <tr className="bg-slate-900 text-slate-400">
                        <th className="p-2 border border-slate-800">Flaw</th>
                        <th className="p-2 border border-slate-800">Geo / Groove</th>
                        <th className="p-2 border border-slate-800">L × Δh × W</th>
                        <th className="p-2 border border-slate-800">Vol (mm³)</th>
                        <th className="p-2 border border-slate-800">α / β / θᵢ</th>
                        <th className="p-2 border border-slate-800">Echo</th>
                        <th className="p-2 border border-slate-800">Verdict</th>
                        <th className="p-2 border border-slate-800 text-center">Del</th>
                      </tr>
                    </thead>
                    <tbody>
                      {savedSnapshots.map((snap) => (
                        <tr key={snap.id} className="text-slate-300">
                          <td className="p-2 border border-slate-800 font-bold text-white">
                            {isAr ? snap.flawNameAr : snap.flawNameEn}
                          </td>
                          <td className="p-2 border border-slate-800">
                            {snap.specimenGeometry === 'curved' ? `Pipe OD${snap.pipeOuterDiameterMm}` : 'Flat'} ·{' '}
                            {snap.grooveType === 'double_v' ? 'X' : snap.grooveType === 'j_groove' ? 'U/J' : 'V'}
                          </td>
                          <td className="p-2 border border-slate-800">
                            {snap.lengthMm.toFixed(1)}×{snap.heightMm.toFixed(1)}×{snap.widthMm.toFixed(1)}
                          </td>
                          <td className="p-2 border border-slate-800 text-cyan-300 font-bold">
                            {snap.volumeMm3.toFixed(1)}
                          </td>
                          <td className="p-2 border border-slate-800">
                            {snap.tiltDeg}° / {snap.yawDeg}° / {snap.incidenceAngleDeg.toFixed(1)}°
                          </td>
                          <td className="p-2 border border-slate-800 text-amber-300 font-bold">
                            {snap.echoFactorPct}%
                          </td>
                          <td className="p-2 border border-slate-800">
                            <span className={snap.verdict === 'REJECT' ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}>
                              {snap.verdict}
                            </span>
                          </td>
                          <td className="p-2 border border-slate-800 text-center">
                            <button
                              type="button"
                              aria-label={isAr ? 'حذف اللقطة' : 'Delete snapshot'}
                              onClick={() => handleDeleteSnapshot(snap.id)}
                              className="p-1 rounded hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800 text-[11px]">
              <div>
                <span className="text-slate-500 block">Signed By ({inspectorLevel}):</span>
                <span className="text-white font-bold">
                  {inspectorName} (Cert # {inspectorCertNumber})
                </span>
              </div>
              <div className="text-end">
                <span className="text-slate-500 block">Electronic Signature Verification:</span>
                <span className="text-emerald-400 font-bold">
                  {signatureDataUrl ? 'E-SIGNATURE EMBEDDED & VERIFIED (ISO 9712)' : 'AUTO-STAMP READY (ISO 9712)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          STEP 5: 3D ULTRASONIC BEAM CONE ("كوم الأشعة") & ALL 16 DEFECTS ATLAS
         ===================================================================== */}
      {activeStep === 'beam_cone_atlas' && (
        <BeamConeAndDefectExplorer
          language={language}
          selectedDefectId={selectedFlawId}
          onSelectDefectForLiveSim={(defId) => {
            const target = ALL_WELD_DEFECTS_CATALOG.find((d) => d.id === defId);
            if (target) {
              setSelectedFlawId(defId);
              setProbeAngleDeg(target.optimalAngleDeg);
              setPautCursorAngleDeg(target.optimalAngleDeg === 0 ? 45 : target.optimalAngleDeg);
              setVelocityMs(target.optimalAngleDeg === 0 ? 5920 : 3240);
            }
            setActiveStep('scan_inspect');
            if (autoAlertOnDefectSelect) {
              setIsToleranceModalOpen(true);
            }
          }}
        />
      )}

      {/* Visual International Standards Tolerance Alert Modal */}
      <DefectToleranceModal
        isOpen={isToleranceModalOpen}
        onClose={() => setIsToleranceModalOpen(false)}
        defectId={selectedFlawId}
        activeCode={selectedCode}
        onSelectCode={(nextCode) => setSelectedCode(nextCode)}
        thicknessMm={plateThicknessMm}
        measuredDimensions={{
          lengthMm: measuredFlawLengthMm,
          heightMm: measuredFlawHeightMm,
        }}
        language={language}
        autoAlertOnSelect={autoAlertOnDefectSelect}
        onToggleAutoAlert={setAutoAlertOnDefectSelect}
      />
    </div>
  );
};
