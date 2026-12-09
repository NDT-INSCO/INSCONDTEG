import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Columns2,
  CornerDownLeft,
  Cpu,
  FolderOpen,
  Gauge,
  Hand,
  Layers,
  Lock,
  Maximize2,
  Menu,
  Monitor,
  RotateCcw,
  Ruler,
  Save,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  OmniScanX4TechId,
  OmniScanX4TfmWaveSet,
  PAUT_DEVICE_PAGES,
  PAUT_PAGE_PARAM_MAP,
  PautColorPaletteId,
  PautDevicePageId,
  PautFocusType,
  PautParamSlotIndex,
  PautRectificationMode,
  PautWedgeContourType,
} from '../../../data/pautDeviceEngine';
import type { ExtendedWeldFlawId, InspectionCodeId, UltrasonicWaveMode } from '../../../data/utWeldDefectsCatalog';
import type { WeldGrooveType } from '../../../utils/pautWeldOverlayRenderer';
import {
  OmniScanX4TouchCalWizard,
  OmniScanX4TouchNumpadModal,
  OmniScanX4TouchOpdPanel,
  OmniScanX4TouchTfmScreen,
  SavedOpdCapture,
  TouchEditableParamId,
  TouchParamDescriptor,
} from './OmniScanX4TouchModules';

export interface PautDevicePagesConsoleProps {
  language: Language;
  activePage: PautDevicePageId;
  onChangePage: (page: PautDevicePageId) => void;
  activeParamSlot: PautParamSlotIndex;
  onChangeParamSlot: (slot: PautParamSlotIndex) => void;
  /** Live S-Scan / A-Scan / B-Scan / C-Scan display mounted directly inside the OmniScan LCD screen */
  liveWaveformsSlot?: React.ReactNode;
  // UT Settings
  gainDb: number;
  onChangeGainDb: (val: number) => void;
  refGainDeltaDb: number;
  onToggleRefGain: () => void;
  pulserVoltageV: 40 | 80 | 115;
  onChangePulserVoltageV: (val: 40 | 80 | 115) => void;
  prfHz: number;
  onChangePrfHz: (val: number) => void;
  rectificationMode: PautRectificationMode;
  onChangeRectificationMode: (val: PautRectificationMode) => void;
  rejectPct: number;
  onChangeRejectPct: (val: number) => void;
  // Probe & Part
  probeKitId: '5L64_A12' | '10L32_A15' | '225L16_A10';
  onSelectProbeKit: (id: '5L64_A12' | '10L32_A15' | '225L16_A10') => void;
  probeKits: ReadonlyArray<{ id: '5L64_A12' | '10L32_A15' | '225L16_A10'; label: string; freqMhz: number }>;
  plateThicknessMm: number;
  onChangePlateThicknessMm: (val: number) => void;
  materialVelocityMs: number;
  onChangeMaterialVelocityMs: (val: number) => void;
  probeIndexOffsetMm: number;
  onChangeProbeIndexOffsetMm: (val: number) => void;
  attenuationDbPerMm: number;
  onChangeAttenuationDbPerMm: (val: number) => void;
  // Focal Law
  scanLawMode: 'sectorial' | 'linear';
  onChangeScanLawMode: (m: 'sectorial' | 'linear') => void;
  waveMode: UltrasonicWaveMode;
  onChangeWaveMode: (w: UltrasonicWaveMode) => void;
  angleStartDeg: number;
  onChangeAngleStartDeg: (v: number) => void;
  angleEndDeg: number;
  onChangeAngleEndDeg: (v: number) => void;
  selectedAngleDeg: number;
  onChangeSelectedAngleDeg: (v: number) => void;
  apertureElements: 16 | 32 | 64;
  onChangeApertureElements: (e: 16 | 32 | 64) => void;
  startElement: number;
  onChangeStartElement: (el: number) => void;
  focusType: PautFocusType;
  onChangeFocusType: (ft: PautFocusType) => void;
  focalDepthMm: number;
  onChangeFocalDepthMm: (v: number) => void;
  // Gates & Alarms
  gateAStartMm: number;
  onChangeGateAStartMm: (v: number) => void;
  gateAWidthMm: number;
  onChangeGateAWidthMm: (v: number) => void;
  gateAThresholdPct: number;
  onChangeGateAThresholdPct: (v: number) => void;
  gateBStartMm: number;
  onChangeGateBStartMm: (v: number) => void;
  gateBThresholdPct: number;
  onChangeGateBThresholdPct: (v: number) => void;
  gateACrossing: boolean;
  peakAmplitudePct: number;
  // Calibration
  calWedgeDone: boolean;
  onRunWedgeCal: () => void;
  wedgeDelayUs: number;
  onChangeWedgeDelayUs: (v: number) => void;
  calVelDone: boolean;
  onRunVelCal: () => void;
  isTcgCalibrated: boolean;
  onRunTcgCal: () => void;
  calEncoderDone: boolean;
  onRunEncoderCal: () => void;
  // Weld & Overlay
  specimenGeometry: 'flat' | 'curved';
  onChangeSpecimenGeometry: (g: 'flat' | 'curved') => void;
  pipeOdMm: number;
  onChangePipeOdMm: (od: number) => void;
  weldGrooveType: WeldGrooveType;
  onChangeWeldGrooveType: (g: WeldGrooveType) => void;
  bevelAngleDeg: number;
  onChangeBevelAngleDeg: (deg: number) => void;
  isWeldOverlayVisible: boolean;
  onToggleWeldOverlay: () => void;
  showSkipMirror: boolean;
  onToggleSkipMirror: () => void;
  // Scan & Display
  layoutMode: 'asc_tri' | 'abcs_quad' | 'sscan_large';
  onChangeLayoutMode: (m: 'asc_tri' | 'abcs_quad' | 'sscan_large') => void;
  colorPalette: PautColorPaletteId;
  onChangeColorPalette: (p: PautColorPaletteId) => void;
  isFrozen: boolean;
  onToggleFreeze: () => void;
  peakMemoryHold: boolean;
  onTogglePeakMemory: () => void;
  encoderYmm: number;
  onChangeEncoderYmm: (v: number) => void;
  fineStepMode: boolean;
  onToggleFineStepMode: () => void;
  onStepActiveDial: (dir: -1 | 1) => void;
  onTriggerEnterAction: () => string;
  onSaveSnapshot: () => void;
  onResetHardware: () => void;
  // Evident OmniScan X4 Touch OS Extensions (optional for backwards compatibility)
  x4TechId?: OmniScanX4TechId;
  onChangeX4TechId?: (t: OmniScanX4TechId) => void;
  x4WaveSet?: OmniScanX4TfmWaveSet;
  onChangeX4WaveSet?: (ws: OmniScanX4TfmWaveSet) => void;
  sparseFiringEnabled?: boolean;
  onToggleSparseFiring?: () => void;
  wedgeContour?: PautWedgeContourType;
  onChangeWedgeContour?: (wc: PautWedgeContourType) => void;
  curvedCompensationOn?: boolean;
  onSetCurvedCompensation?: (v: boolean) => void;
  calAcgDone?: boolean;
  onRunAcgCal?: () => void;
  activeFlawTarget?: ExtendedWeldFlawId | 'sound_weld';
  activeFlawLabel?: string;
  couplantApplied?: boolean;
  onToggleCouplant?: () => void;
  selectedCode?: InspectionCodeId;
  onSelectCode?: (c: InspectionCodeId) => void;
  traineeVerdict?: 'ACCEPT' | 'REJECT';
  onChangeTraineeVerdict?: (v: 'ACCEPT' | 'REJECT') => void;
  probeKitLabel?: string;
  activeWedgeId?: string;
  onOpenWedgesHub?: () => void;
}

type LcdViewMode = 'split' | 'full_page' | 'full_scan';
type X4TouchAppId = 'live' | 'tfm_pci' | 'calib_touch' | 'files_opd';

function playHardwareClickSound(enabled: boolean, pitchHz = 760) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitchHz, ctx.currentTime);
    gain.gain.setValueAtTime(0.035, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 90);
  } catch {
    // Audio unavailable in headless environments
  }
}

export const PautDevicePagesConsole: React.FC<PautDevicePagesConsoleProps> = (props) => {
  const {
    language,
    activePage,
    onChangePage,
    activeParamSlot,
    onChangeParamSlot,
    liveWaveformsSlot,
    gainDb,
    onChangeGainDb,
    refGainDeltaDb,
    onToggleRefGain,
    pulserVoltageV,
    onChangePulserVoltageV,
    prfHz,
    onChangePrfHz,
    rectificationMode,
    onChangeRectificationMode,
    rejectPct,
    onChangeRejectPct,
    probeKitId,
    onSelectProbeKit,
    probeKits,
    plateThicknessMm,
    onChangePlateThicknessMm,
    materialVelocityMs,
    onChangeMaterialVelocityMs,
    probeIndexOffsetMm,
    onChangeProbeIndexOffsetMm,
    attenuationDbPerMm,
    onChangeAttenuationDbPerMm,
    scanLawMode,
    onChangeScanLawMode,
    waveMode,
    onChangeWaveMode,
    angleStartDeg,
    onChangeAngleStartDeg,
    angleEndDeg,
    onChangeAngleEndDeg,
    selectedAngleDeg,
    onChangeSelectedAngleDeg,
    apertureElements,
    onChangeApertureElements,
    startElement,
    onChangeStartElement,
    focusType,
    onChangeFocusType,
    focalDepthMm,
    onChangeFocalDepthMm,
    gateAStartMm,
    onChangeGateAStartMm,
    gateAWidthMm,
    onChangeGateAWidthMm,
    gateAThresholdPct,
    onChangeGateAThresholdPct,
    gateBStartMm,
    onChangeGateBStartMm,
    gateBThresholdPct,
    onChangeGateBThresholdPct,
    gateACrossing,
    peakAmplitudePct,
    calWedgeDone,
    onRunWedgeCal,
    wedgeDelayUs,
    onChangeWedgeDelayUs,
    calVelDone,
    onRunVelCal,
    isTcgCalibrated,
    onRunTcgCal,
    calEncoderDone,
    onRunEncoderCal,
    specimenGeometry,
    onChangeSpecimenGeometry,
    pipeOdMm,
    onChangePipeOdMm,
    weldGrooveType,
    onChangeWeldGrooveType,
    bevelAngleDeg,
    onChangeBevelAngleDeg,
    isWeldOverlayVisible,
    onToggleWeldOverlay,
    showSkipMirror,
    onToggleSkipMirror,
    layoutMode,
    onChangeLayoutMode,
    colorPalette,
    onChangeColorPalette,
    isFrozen,
    onToggleFreeze,
    peakMemoryHold,
    onTogglePeakMemory,
    encoderYmm,
    onChangeEncoderYmm,
    fineStepMode,
    onToggleFineStepMode,
    onStepActiveDial,
    onTriggerEnterAction,
    onSaveSnapshot,
    onResetHardware,
    x4TechId = 'paut_sscan',
    onChangeX4TechId,
    x4WaveSet = 'TT-T',
    onChangeX4WaveSet,
    sparseFiringEnabled = true,
    onToggleSparseFiring,
    wedgeContour = 'flat_standard',
    onChangeWedgeContour,
    curvedCompensationOn = false,
    onSetCurvedCompensation,
    calAcgDone = true,
    onRunAcgCal,
    activeFlawTarget = 'root_crack',
    activeFlawLabel,
    couplantApplied = true,
    onToggleCouplant,
    selectedCode = 'asme_viii',
    onSelectCode,
    traineeVerdict = 'REJECT',
    onChangeTraineeVerdict,
    probeKitLabel,
    activeWedgeId = 'SA12-N55S',
    onOpenWedgesHub,
  } = props;

  const isAr = language === 'ar';
  const [knobRotationDeg, setKnobRotationDeg] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [lcdViewMode, setLcdViewMode] = useState<LcdViewMode>('split');
  const [touchApp, setTouchApp] = useState<X4TouchAppId>('live');
  const [touchLocked, setTouchLocked] = useState<boolean>(false);
  const [activeNumpadParamId, setActiveNumpadParamId] = useState<TouchEditableParamId | null>(null);
  const [activePortPopup, setActivePortPopup] = useState<'pa' | 'ut' | 'enc' | 'bat' | null>(null);
  const [opdCaptures, setOpdCaptures] = useState<SavedOpdCapture[]>([]);
  const [redTouchCue, setRedTouchCue] = useState<{ xPct: number; yPct: number; label: string } | null>(null);
  const [lastKeyFeedback, setLastKeyFeedback] = useState<string>(() =>
    language === 'ar'
      ? 'شاشة اللمس جاهزة: المس أي رقم أو موجة S-Scan أو قلّب F1–F7 مباشرة'
      : '10.6" Multi-Touch Ready: Tap any telemetry tile, S-Scan beam, or F1–F7 setup drawers'
  );

  const triggerRedTouchCue = (e: React.MouseEvent<HTMLElement>, label: string) => {
    const screenEl = e.currentTarget.closest('[data-testid="x4-electronic-touchscreen"]');
    if (!screenEl) {
      setRedTouchCue({ xPct: 50, yPct: 48, label });
      return;
    }
    const rect = screenEl.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const xPct = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.min(92, Math.max(8, ((e.clientY - rect.top) / rect.height) * 100));
      setRedTouchCue({ xPct, yPct, label });
    } else {
      setRedTouchCue({ xPct: 50, yPct: 48, label });
    }
  };

  const activePageMeta = PAUT_DEVICE_PAGES.find((p) => p.id === activePage) ?? PAUT_DEVICE_PAGES[0];
  const pageParams = PAUT_PAGE_PARAM_MAP[activePage];
  const activeParamDef = pageParams[activeParamSlot] ?? pageParams[0];

  const touchDescriptors: Record<TouchEditableParamId, TouchParamDescriptor> = {
    gainDb: {
      id: 'gainDb',
      labelAr: 'الكسب الرئيسي (Receiver Gain)',
      labelEn: 'Receiver Gain',
      unit: 'dB',
      min: 20,
      max: 80,
      step: 0.5,
      value: gainDb,
      presets: [38, 44, 52, 60],
      onCommit: onChangeGainDb,
    },
    selectedAngleDeg: {
      id: 'selectedAngleDeg',
      labelAr: 'الزاوية المختارة (Focal Angle)',
      labelEn: 'Focal Beam Angle',
      unit: '°',
      min: angleStartDeg,
      max: angleEndDeg,
      step: 1,
      value: selectedAngleDeg,
      presets: [45, 55, 60, 65],
      onCommit: onChangeSelectedAngleDeg,
    },
    focalDepthMm: {
      id: 'focalDepthMm',
      labelAr: 'عمق البؤرة (Focal Depth)',
      labelEn: 'Focal Depth',
      unit: 'mm',
      min: 5,
      max: 50,
      step: 1,
      value: focalDepthMm,
      presets: [10, 18, 25, 35],
      onCommit: onChangeFocalDepthMm,
    },
    plateThicknessMm: {
      id: 'plateThicknessMm',
      labelAr: 'سمك العينة (Thickness T)',
      labelEn: 'Part Thickness T',
      unit: 'mm',
      min: 8,
      max: 50,
      step: 1,
      value: plateThicknessMm,
      presets: [12, 20, 25, 38],
      onCommit: onChangePlateThicknessMm,
    },
    materialVelocityMs: {
      id: 'materialVelocityMs',
      labelAr: 'سرعة الصوت في المعدن (Velocity)',
      labelEn: 'Acoustic Velocity',
      unit: 'm/s',
      min: 2000,
      max: 6500,
      step: 10,
      value: materialVelocityMs,
      presets: [3240, 3100, 5920, 6320],
      onCommit: onChangeMaterialVelocityMs,
    },
    gateAThresholdPct: {
      id: 'gateAThresholdPct',
      labelAr: 'عتبة إنذار البوابة A',
      labelEn: 'Gate A Threshold',
      unit: '%',
      min: 10,
      max: 90,
      step: 1,
      value: gateAThresholdPct,
      presets: [20, 40, 50, 80],
      onCommit: onChangeGateAThresholdPct,
    },
    gateAStartMm: {
      id: 'gateAStartMm',
      labelAr: 'بداية البوابة A',
      labelEn: 'Gate A Start',
      unit: 'mm',
      min: 2,
      max: 60,
      step: 1,
      value: gateAStartMm,
      presets: [5, 12, 20, 30],
      onCommit: onChangeGateAStartMm,
    },
    gateAWidthMm: {
      id: 'gateAWidthMm',
      labelAr: 'عرض البوابة A',
      labelEn: 'Gate A Width',
      unit: 'mm',
      min: 5,
      max: 60,
      step: 1,
      value: gateAWidthMm,
      presets: [15, 25, 36, 48],
      onCommit: onChangeGateAWidthMm,
    },
    prfHz: {
      id: 'prfHz',
      labelAr: 'تردد النبضات PRF',
      labelEn: 'Pulser PRF',
      unit: 'Hz',
      min: 100,
      max: 2000,
      step: 50,
      value: prfHz,
      presets: [250, 600, 1000, 1500],
      onCommit: onChangePrfHz,
    },
    rejectPct: {
      id: 'rejectPct',
      labelAr: 'حد الرفض الرقمي Reject',
      labelEn: 'Digital Reject',
      unit: '%',
      min: 0,
      max: 25,
      step: 1,
      value: rejectPct,
      presets: [0, 2, 5, 10],
      onCommit: onChangeRejectPct,
    },
    probeIndexOffsetMm: {
      id: 'probeIndexOffsetMm',
      labelAr: 'إزاحة الحساس X0',
      labelEn: 'Probe Index X0',
      unit: 'mm',
      min: 10,
      max: 60,
      step: 1,
      value: probeIndexOffsetMm,
      presets: [20, 32, 36, 45],
      onCommit: onChangeProbeIndexOffsetMm,
    },
    wedgeDelayUs: {
      id: 'wedgeDelayUs',
      labelAr: 'تأخير الويدج (Wedge Delay)',
      labelEn: 'Wedge Delay',
      unit: 'µs',
      min: 0.5,
      max: 12,
      step: 0.1,
      value: wedgeDelayUs,
      presets: [1.8, 2.4, 3.6, 5.2],
      onCommit: onChangeWedgeDelayUs,
    },
    encoderYmm: {
      id: 'encoderYmm',
      labelAr: 'موقع الإنكودر Y',
      labelEn: 'Encoder Position Y',
      unit: 'mm',
      min: 10,
      max: 90,
      step: 1,
      value: encoderYmm,
      presets: [20, 45, 50, 75],
      onCommit: onChangeEncoderYmm,
    },
    pipeOdMm: {
      id: 'pipeOdMm',
      labelAr: 'القطر الخارجي للأنبوب OD',
      labelEn: 'Pipe Outer Diameter',
      unit: 'mm',
      min: 60,
      max: 914,
      step: 5,
      value: pipeOdMm,
      presets: [114, 219, 324, 508],
      onCommit: onChangePipeOdMm,
    },
  };

  const openTouchNumpad = (paramId: TouchEditableParamId) => {
    if (touchLocked) {
      setLastKeyFeedback(isAr ? 'الشاشة مقفولة — افتح Touch Lock أو استخدم البكرة' : 'Touch LOCKED — tap Unlock or use physical rotary dial');
      return;
    }
    playHardwareClickSound(soundEnabled, 920);
    setActiveNumpadParamId(paramId);
  };

  const recordOpdCapture = () => {
    const num = opdCaptures.length + 1;
    const filename = `X4_${x4TechId.toUpperCase()}_${String(num).padStart(3, '0')}.OPD`;
    const nowStr = new Date().toISOString().slice(11, 19);
    const nextCap: SavedOpdCapture = {
      id: filename,
      timestamp: nowStr,
      tech: x4TechId.toUpperCase(),
      flawLabel: activeFlawLabel ?? activeFlawTarget,
      gainDb,
      angleDeg: selectedAngleDeg,
      thicknessMm: plateThicknessMm,
      verdict: traineeVerdict,
    };
    setOpdCaptures((prev) => [nextCap, ...prev].slice(0, 8));
    onSaveSnapshot();
    playHardwareClickSound(soundEnabled, 1140);
    setLastKeyFeedback(isAr ? `تم حفظ الملف ${filename} ✓` : `Archived ${filename} ✓`);
  };

  const getActiveParamLiveValue = (): string => {
    switch (activePage) {
      case 'ut_settings':
        if (activeParamSlot === 0) return `${gainDb.toFixed(1)} dB${refGainDeltaDb ? ` (+${refGainDeltaDb})` : ''}`;
        if (activeParamSlot === 1) return `${pulserVoltageV} V · ${prfHz} Hz`;
        if (activeParamSlot === 2) return rectificationMode.toUpperCase();
        return `Reject ${rejectPct}%`;
      case 'probe_part':
        if (activeParamSlot === 0) return probeKitId;
        if (activeParamSlot === 1) return `T = ${plateThicknessMm} mm`;
        if (activeParamSlot === 2) return `X0 = ${probeIndexOffsetMm} mm`;
        return `${materialVelocityMs} m/s · ${attenuationDbPerMm.toFixed(2)} dB/mm`;
      case 'focal_law':
        if (activeParamSlot === 0) return `${scanLawMode.toUpperCase()} · ${waveMode === 'longitudinal' ? 'L-Wave' : 'S-Wave'}`;
        if (activeParamSlot === 1) return `${selectedAngleDeg}° (${angleStartDeg}°–${angleEndDeg}°)`;
        if (activeParamSlot === 2) return `${apertureElements}E (#${startElement})`;
        return `${focalDepthMm} mm (${focusType})`;
      case 'gates_alarms':
        if (activeParamSlot === 0) return `Start ${gateAStartMm} mm`;
        if (activeParamSlot === 1) return `Width ${gateAWidthMm} mm`;
        if (activeParamSlot === 2) return `Thresh ${gateAThresholdPct}%`;
        return `B: ${gateBStartMm}mm @ ${gateBThresholdPct}%`;
      case 'calibration':
        if (activeParamSlot === 0) return `${wedgeDelayUs.toFixed(1)} µs (${calWedgeDone ? 'OK' : 'PEND'})`;
        if (activeParamSlot === 1) return `${materialVelocityMs} m/s (${calVelDone ? 'OK' : 'PEND'})`;
        if (activeParamSlot === 2) return isTcgCalibrated ? 'TCG 3-Pt ON ✓' : 'TCG OFF';
        return calEncoderDone ? '12.0 tick/mm ✓' : 'UNSET';
      case 'weld_geometry':
        if (activeParamSlot === 0) return specimenGeometry === 'flat' ? 'Flat Plate' : `Pipe Ø${pipeOdMm}mm`;
        if (activeParamSlot === 1) return weldGrooveType.replace('_', '-').toUpperCase();
        if (activeParamSlot === 2) return `Bevel ${bevelAngleDeg}°`;
        return `Overlay ${isWeldOverlayVisible ? 'ON' : 'OFF'} · Skip ${showSkipMirror ? 'ON' : 'OFF'}`;
      case 'scan_display':
        if (activeParamSlot === 0) return layoutMode === 'abcs_quad' ? 'A+B+C+S' : layoutMode === 'asc_tri' ? 'A+S+C' : 'S-ZOOM';
        if (activeParamSlot === 1) return colorPalette;
        if (activeParamSlot === 2) return `Enc Y = ${encoderYmm} mm`;
        return peakMemoryHold ? 'PEAK HOLD ON' : 'LIVE MODE';
    }
  };

  const slotCardClass = (slot: PautParamSlotIndex, defaultBorder = 'border-slate-800') =>
    activeParamSlot === slot
      ? 'p-2.5 rounded-xl bg-slate-900 border-2 border-amber-400 shadow-lg ring-1 ring-amber-400/35 space-y-2 transition-colors'
      : `p-2.5 rounded-xl bg-slate-900/75 border ${defaultBorder} space-y-2 transition-colors`;

  const renderSlotHeaderButton = (slot: PautParamSlotIndex, title: string, rightVal: React.ReactNode) => {
    const isFocused = activeParamSlot === slot;
    const def = pageParams[slot];
    return (
      <button
        type="button"
        data-testid={`paut-slot-focus-btn-${slot}`}
        onClick={() => {
          onChangeParamSlot(slot);
          playHardwareClickSound(soundEnabled, 880);
          setLastKeyFeedback(
            isAr
              ? `تحديد [${def.softkey}] → ${def.labelAr}`
              : `Focused [${def.softkey}] → ${def.labelEn}`
          );
        }}
        className={`w-full flex items-center justify-between gap-2 pb-1.5 border-b text-start cursor-pointer ${
          isFocused ? 'border-amber-500/40' : 'border-slate-800'
        }`}
      >
        <span className={`font-bold flex items-center gap-1.5 ${isFocused ? 'text-amber-300' : 'text-slate-200'}`}>
          <span
            className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
              isFocused ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-300'
            }`}
          >
            {def.softkey}
          </span>
          <span>{title}</span>
        </span>
        <span className="font-black tabular-nums">{rightVal}</span>
      </button>
    );
  };

  const switchPageWithFeedback = (pageId: PautDevicePageId, sourceLabel: string) => {
    setTouchApp('live');
    onChangePage(pageId);
    onChangeParamSlot(0);
    if (lcdViewMode === 'full_scan') {
      setLcdViewMode('split');
    }
    playHardwareClickSound(soundEnabled, 700);
    const meta = PAUT_DEVICE_PAGES.find((p) => p.id === pageId) ?? PAUT_DEVICE_PAGES[0];
    setLastKeyFeedback(
      isAr
        ? `${sourceLabel}: فتح صفحة ${meta.fkey} (${meta.labelAr})`
        : `${sourceLabel}: Opened ${meta.fkey} (${meta.labelEn})`
    );
  };

  const stepPageFlip = (dir: -1 | 1, sourceLabel: string) => {
    const idx = PAUT_DEVICE_PAGES.findIndex((p) => p.id === activePage);
    const nextIdx = (idx + dir + PAUT_DEVICE_PAGES.length) % PAUT_DEVICE_PAGES.length;
    switchPageWithFeedback(PAUT_DEVICE_PAGES[nextIdx].id, sourceLabel);
  };

  const handleDialStep = (dir: -1 | 1, sourceLabel = 'DIAL') => {
    setKnobRotationDeg((prev) => prev + dir * 24);
    onStepActiveDial(dir);
    playHardwareClickSound(soundEnabled, dir > 0 ? 940 : 620);
    setLastKeyFeedback(
      isAr
        ? `${sourceLabel} [${dir > 0 ? '+' : '−'}]: تعديل ${activeParamDef.labelAr}`
        : `${sourceLabel} [${dir > 0 ? '+' : '−'}]: Stepped ${activeParamDef.labelEn}`
    );
  };

  const handleDpadVertical = (dir: -1 | 1) => {
    setTouchApp('live');
    if (lcdViewMode === 'full_scan') {
      setLcdViewMode('split');
    }
    const nextSlot = (((activeParamSlot + dir) % 4 + 4) % 4) as PautParamSlotIndex;
    onChangeParamSlot(nextSlot);
    playHardwareClickSound(soundEnabled, 820);
    const nextDef = pageParams[nextSlot];
    setLastKeyFeedback(
      isAr
        ? `مؤشر [${dir > 0 ? '▼' : '▲'}] → ${nextDef.softkey}: ${nextDef.labelAr}`
        : `D-PAD [${dir > 0 ? '▼' : '▲'}] → ${nextDef.softkey}: ${nextDef.labelEn}`
    );
  };

  const handleEnterKey = () => {
    const summary = onTriggerEnterAction();
    playHardwareClickSound(soundEnabled, 1080);
    setLastKeyFeedback(`ENTER [${activeParamDef.softkey}]: ${summary}`);
  };

  const handleConsoleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleDpadVertical(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleDpadVertical(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleDialStep(1, 'KEY ▶');
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleDialStep(-1, 'KEY ◀');
    } else if (e.key === 'PageDown') {
      e.preventDefault();
      stepPageFlip(1, 'PG ▶');
    } else if (e.key === 'PageUp') {
      e.preventDefault();
      stepPageFlip(-1, '◀ PG');
    } else if (e.key === 'Enter' && tag !== 'BUTTON') {
      e.preventDefault();
      handleEnterKey();
    }
  };

  const setupParamsGridClass =
    lcdViewMode === 'full_page'
      ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono'
      : 'grid grid-cols-1 gap-2 text-xs font-mono';

  return (
    <div
      data-testid="paut-hardware-pages-console"
      onKeyDown={handleConsoleKeyDown}
      tabIndex={0}
      aria-label={isAr ? 'جهاز Evident OmniScan X4 الحقيقي بشاشة لمس إلكترونية 10.6 بوصة' : 'Unified Evident OmniScan X4 10.6-inch Multi-Touch Field Instrument'}
      className="relative rounded-[30px] border-[6px] border-slate-700 ring-4 ring-slate-950 bg-gradient-to-b from-[#1f293d] via-[#0e1526] to-[#070b14] p-3.5 sm:p-4 space-y-3 shadow-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
    >
      {/* Heavy-Duty Molded Rubber Corner Bumpers (Realistic OmniScan X3/X4 Enclosure) */}
      <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 w-7 h-7 rounded-tl-[26px] border-t-[5px] border-l-[5px] border-amber-500/80" />
      <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 w-7 h-7 rounded-tr-[26px] border-t-[5px] border-r-[5px] border-amber-500/80" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 w-7 h-7 rounded-bl-[26px] border-b-[5px] border-l-[5px] border-amber-500/80" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 rounded-br-[26px] border-b-[5px] border-r-[5px] border-amber-500/80" />

      {/* ==================== OMNISCAN X4 RUGGED TOP CHASSIS BUMPER, CONNECTORS & BATTERY ==================== */}
      <div
        data-testid="paut-omniscan-real-chassis"
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-slate-950/95 border-2 border-slate-700/80 shadow-inner"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <Cpu className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
          <span className="font-black text-amber-400 tracking-wider">EVIDENT OmniScan® X4</span>
          <span className="text-slate-500">·</span>
          <span className="text-cyan-300 font-bold">10.6&quot; MULTI-TOUCH</span>
          <span className="text-slate-500">·</span>
          <div className="flex flex-wrap items-center gap-1 text-[10px]">
            {(
              [
                { id: 'pa', lbl: 'PAUT 128-CH' },
                { id: 'ut', lbl: 'UT1/2 LEMO' },
                { id: 'enc', lbl: 'ENC DIN-17' },
                { id: 'bat', lbl: 'BAT A 96% | B 91%' },
              ] as const
            ).map((port) => (
              <button
                key={port.id}
                type="button"
                onClick={() => setActivePortPopup((cur) => (cur === port.id ? null : port.id))}
                className={`px-1.5 py-0.5 rounded border cursor-pointer font-bold ${
                  activePortPopup === port.id
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400/60'
                }`}
              >
                {port.lbl}
              </button>
            ))}
            {onOpenWedgesHub ? (
              <button
                type="button"
                data-testid="paut-chassis-active-wedge-btn"
                onClick={onOpenWedgesHub}
                className="px-1.5 py-0.5 rounded border border-amber-500/45 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 font-bold cursor-pointer"
              >
                WEDGE: {activeWedgeId}
              </button>
            ) : (
              <span
                data-testid="paut-chassis-active-wedge-badge"
                className="px-1.5 py-0.5 rounded border border-amber-500/35 bg-slate-900 text-amber-300 font-bold"
              >
                WEDGE: {activeWedgeId}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono tabular-nums">
          {/* LCD Display Partition Switch: Split (Scans + Setup Page) | Full Setup Page | Full Scans */}
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
            <button
              type="button"
              data-testid="paut-lcd-mode-split"
              onClick={() => {
                setTouchApp('live');
                setLcdViewMode('split');
              }}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer flex items-center gap-1 ${
                lcdViewMode === 'split' && touchApp === 'live' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Columns2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'شاشة مدمجة (فحص + ضبط)' : 'Split LCD'}</span>
            </button>
            <button
              type="button"
              data-testid="paut-lcd-mode-full_page"
              onClick={() => {
                setTouchApp('live');
                setLcdViewMode('full_page');
              }}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer flex items-center gap-1 ${
                lcdViewMode === 'full_page' && touchApp === 'live' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'صفحة الضبط كاملة' : 'Setup Full'}</span>
            </button>
            <button
              type="button"
              data-testid="paut-lcd-mode-full_scan"
              onClick={() => {
                setTouchApp('live');
                setLcdViewMode('full_scan');
              }}
              className={`px-2 py-0.5 rounded font-bold cursor-pointer flex items-center gap-1 ${
                lcdViewMode === 'full_scan' && touchApp === 'live' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'شاشة الفحص كاملة' : 'Scans Full'}</span>
            </button>
          </div>

          <button
            type="button"
            data-testid="x4-touch-lock-btn"
            onClick={() => {
              setTouchLocked((v) => !v);
              setActiveNumpadParamId(null);
            }}
            className={`px-2 py-1 rounded-lg border font-bold cursor-pointer flex items-center gap-1 ${
              touchLocked
                ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                : 'bg-slate-900 text-cyan-300 border-slate-700'
            }`}
          >
            {touchLocked ? (
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <Unlock className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span>{touchLocked ? (isAr ? 'اللمس مقفول' : 'Touch Locked') : isAr ? 'لمس نشط' : 'Touch Active'}</span>
          </button>

          <button
            type="button"
            data-testid="paut-key-sound"
            onClick={() => setSoundEnabled((v) => !v)}
            className={`px-2 py-1 rounded-lg border font-bold cursor-pointer flex items-center gap-1 ${
              soundEnabled
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-3 h-3 shrink-0" aria-hidden="true" />
            )}
            <span>{soundEnabled ? (isAr ? 'صوت ON' : 'Beep ON') : isAr ? 'صوت OFF' : 'Beep OFF'}</span>
          </button>

          <span
            data-testid="paut-gate-a-alarm-badge"
            className={`px-2 py-1 rounded-lg border font-bold flex items-center gap-1 ${
              gateACrossing
                ? 'bg-rose-600/25 text-rose-300 border-rose-500/60'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}
          >
            <span>
              {gateACrossing
                ? `GATE A ALARM (${peakAmplitudePct.toFixed(0)}%)`
                : `GATE A OK (${peakAmplitudePct.toFixed(0)}%)`}
            </span>
          </span>
        </div>
      </div>

      {activePortPopup && (
        <div className="px-3 py-2 rounded-xl border border-cyan-500/40 bg-slate-950/95 text-[11px] font-mono text-cyan-200 flex flex-wrap items-center justify-between gap-2">
          <span>
            {activePortPopup === 'pa' &&
              (isAr
                ? `منفذ PAUT 128-CH: متصل بحساس ${probeKitLabel ?? probeKitId} (${apertureElements} عنصر نشط)`
                : `PAUT 128-CH Port: Connected to ${probeKitLabel ?? probeKitId} (${apertureElements} elements active)`)}
            {activePortPopup === 'ut' &&
              (isAr
                ? `منفذا UT1/UT2 LEMO: ${waveMode === 'longitudinal' ? 'موجات طولية L-Wave / TOFD جاهزة' : 'قناة TOFD متزامنة عبر موجة القص'}`
                : `UT1/UT2 LEMO Ports: ${waveMode === 'longitudinal' ? 'L-Wave / TOFD Tx-Rx Active' : 'Shear Mode · TOFD Pair Standby'}`)}
            {activePortPopup === 'enc' &&
              (isAr
                ? `منفذ ENC DIN-17: عجلة إنكودر ثنائية المحور معايرة بدقة 12.0 نبضة/مم (Y = ${encoderYmm} mm)`
                : `ENC DIN-17 Port: Biaxial Wheel Encoder · 12.0 ticks/mm (Y = ${encoderYmm} mm)`)}
            {activePortPopup === 'bat' &&
              (isAr
                ? 'بطاريتا Li-Ion مزدوجتان (Hot-Swappable): BAT A 96% + BAT B 91% (متبقي 5 ساعات و40 دقيقة)'
                : 'Dual Hot-Swappable Li-Ion Packs: BAT A 96% | BAT B 91% (5h 40m field runtime)')}
          </span>
          <button
            type="button"
            onClick={() => setActivePortPopup(null)}
            className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
          >
            OK
          </button>
        </div>
      )}

      {/* ==================== MAIN OMNISCAN X4 BODY: GLASS CAPACITIVE DISPLAY (9 Cols) + HARDWARE DECK (3 Cols) ==================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
        {/* ==================== LEFT/CENTER: 10.6" ELECTRONIC MULTI-TOUCH GLASS SCREEN (RECESSED BEZEL) ==================== */}
        <div
          data-testid="x4-electronic-touchscreen"
          onPointerDownCapture={(e) => {
            if (!touchLocked) {
              triggerRedTouchCue(e, isAr ? 'استجابة لمس MXU' : 'MXU Touch');
            }
          }}
          className="lg:col-span-9 rounded-2xl border-[4px] border-slate-800 ring-2 ring-cyan-500/30 bg-[#020612] p-2.5 sm:p-3 flex flex-col justify-between gap-2.5 shadow-[inset_0_0_24px_rgba(0,0,0,0.9)] relative overflow-hidden"
        >
          {/* YouTube Signature Red-Circle Touch Feedback Indicator */}
          {redTouchCue && (
            <div
              data-testid="x4-red-touch-cue"
              style={{
                left: `${redTouchCue.xPct}%`,
                top: `${redTouchCue.yPct}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute z-20 flex flex-col items-center gap-0.5"
            >
              <span className="w-8 h-8 rounded-full border-2 border-rose-500 bg-rose-500/15 shadow-[0_0_14px_rgba(244,63,94,0.65)] block" />
              <span className="px-1.5 py-0.5 rounded bg-rose-950/90 border border-rose-500/60 text-[9px] font-mono font-bold text-rose-200">
                {redTouchCue.label}
              </span>
            </div>
          )}

          {/* Touch Status Strip: Clickable Numeric Readout Tiles (Launch On-Screen Touch Numpad!) */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-slate-950/95 border border-slate-800 text-[10.5px] font-mono tabular-nums">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-cyan-400 font-bold flex items-center gap-1 pe-1">
                <Hand className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'المس للضبط:' : 'Tap Value:'}</span>
              </span>
              {(
                [
                  { id: 'gainDb', text: `GAIN ${gainDb.toFixed(1)} dB`, cls: 'text-amber-300 border-amber-500/40' },
                  { id: 'selectedAngleDeg', text: `ANG ${selectedAngleDeg}°`, cls: 'text-emerald-300 border-emerald-500/40' },
                  { id: 'focalDepthMm', text: `FOC ${focalDepthMm} mm`, cls: 'text-cyan-300 border-cyan-500/40' },
                  { id: 'plateThicknessMm', text: `T ${plateThicknessMm} mm`, cls: 'text-sky-300 border-sky-500/40' },
                  { id: 'materialVelocityMs', text: `VEL ${materialVelocityMs}`, cls: 'text-slate-200 border-slate-700' },
                  { id: 'gateAThresholdPct', text: `GA ${gateAThresholdPct}%`, cls: 'text-rose-300 border-rose-500/40' },
                ] as const
              ).map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  data-testid={`x4-touch-tile-${tile.id}`}
                  onClick={(e) => {
                    triggerRedTouchCue(e, tile.text);
                    openTouchNumpad(tile.id);
                  }}
                  className={`px-2 py-0.5 rounded-lg border bg-slate-900 hover:bg-slate-800 font-black cursor-pointer transition ${tile.cls}`}
                >
                  {tile.text}
                </button>
              ))}
            </div>
            <span
              data-testid="paut-last-key-readout"
              className="text-amber-200 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded"
            >
              {lastKeyFeedback}
            </span>
          </div>

          {/* Evident MXU In-Screen Touch App Switcher Rail (Live Scans | TFM/PCI | Flat/Curved Cal | .OPD Files) */}
          <div
            data-testid="x4-touch-app-rail"
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-[10.5px]"
          >
            {(
              [
                { id: 'live', icon: Monitor, ar: '1. شاشة الفحص S/A/B/C', en: '1. Live S/A/B/C & Setup' },
                { id: 'tfm_pci', icon: Layers, ar: '2. معالج TFM / PCI المباشر', en: '2. TFM / PCI Live View' },
                { id: 'calib_touch', icon: Ruler, ar: '3. معالج المعايرة باللمس', en: '3. Touch Calib Wizard' },
                { id: 'files_opd', icon: FolderOpen, ar: '4. ملفات .OPD والمنافذ', en: '4. .OPD Files & Ports' },
              ] as const
            ).map((app) => {
              const Icon = app.icon;
              const isAct = touchApp === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  data-testid={`x4-app-${app.id}`}
                  onClick={() => {
                    if (touchLocked) {
                      setLastKeyFeedback(isAr ? 'الشاشة مقفولة — افتح قفل اللمس' : 'Touchscreen LOCKED — unlock to switch apps');
                      return;
                    }
                    setTouchApp(app.id);
                    playHardwareClickSound(soundEnabled, 840);
                  }}
                  className={`px-2.5 py-1.5 rounded-xl border font-bold cursor-pointer flex items-center justify-center gap-1.5 transition ${
                    isAct
                      ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-400/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isAr ? app.ar : app.en}</span>
                </button>
              );
            })}
          </div>

          {/* In-Screen Capacitive Touch Numpad Overlay */}
          {activeNumpadParamId && (
            <OmniScanX4TouchNumpadModal
              language={language}
              descriptor={touchDescriptors[activeNumpadParamId]}
              onClose={() => setActiveNumpadParamId(null)}
            />
          )}

          {/* LCD F1–F7 Top Menu Tabs Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1" role="tablist">
            {PAUT_DEVICE_PAGES.map((pg) => {
              const isCurrent = pg.id === activePage;
              return (
                <button
                  key={pg.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  data-testid={`paut-hw-page-btn-${pg.id}`}
                  onClick={() => switchPageWithFeedback(pg.id, pg.fkey)}
                  className={`px-2 py-1.5 rounded-lg border text-start cursor-pointer transition font-mono ${
                    isCurrent
                      ? 'bg-amber-500 text-slate-950 border-amber-300 font-black shadow'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-[9.5px]">
                    <span className={isCurrent ? 'text-slate-900 font-black' : 'text-amber-400 font-bold'}>
                      {pg.fkey}
                    </span>
                  </div>
                  <div className="text-[10.5px] font-bold leading-snug">
                    {isAr ? pg.labelAr : pg.labelEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* IN-SCREEN APP 2: LIVE TFM / PCI RECONSTRUCTION TOUCH VIEW */}
          {touchApp === 'tfm_pci' && (
            <OmniScanX4TouchTfmScreen
              language={language}
              techId={x4TechId}
              onChangeTechId={(t) => {
                onChangeX4TechId?.(t);
                onChangeScanLawMode(t === 'paut_escan' ? 'linear' : 'sectorial');
              }}
              waveSet={x4WaveSet}
              onChangeWaveSet={(ws) => onChangeX4WaveSet?.(ws)}
              sparseFiringEnabled={sparseFiringEnabled}
              onToggleSparseFiring={() => onToggleSparseFiring?.()}
              specimenGeometry={specimenGeometry}
              onChangeSpecimenGeometry={onChangeSpecimenGeometry}
              pipeOdMm={pipeOdMm}
              onChangePipeOdMm={onChangePipeOdMm}
              plateThicknessMm={plateThicknessMm}
              apertureElements={apertureElements}
              onChangeApertureElements={onChangeApertureElements}
              gainDb={gainDb}
              activeFlawTarget={activeFlawTarget}
              colorPalette={colorPalette}
            />
          )}

          {/* IN-SCREEN APP 3: TOUCH CALIBRATION WIZARD (FLAT & CURVED PIPE) */}
          {touchApp === 'calib_touch' && (
            <OmniScanX4TouchCalWizard
              language={language}
              specimenGeometry={specimenGeometry}
              onChangeSpecimenGeometry={onChangeSpecimenGeometry}
              pipeOdMm={pipeOdMm}
              onChangePipeOdMm={onChangePipeOdMm}
              plateThicknessMm={plateThicknessMm}
              selectedAngleDeg={selectedAngleDeg}
              materialVelocityMs={materialVelocityMs}
              onChangeMaterialVelocityMs={onChangeMaterialVelocityMs}
              wedgeContour={wedgeContour}
              onChangeWedgeContour={(wc) => onChangeWedgeContour?.(wc)}
              curvedCompensationOn={curvedCompensationOn}
              onSetCurvedCompensation={(v) => onSetCurvedCompensation?.(v)}
              calWedgeDone={calWedgeDone}
              onRunWedgeCal={onRunWedgeCal}
              calVelDone={calVelDone}
              onRunVelCal={onRunVelCal}
              calAcgDone={calAcgDone}
              onRunAcgCal={() => onRunAcgCal?.()}
              isTcgCalibrated={isTcgCalibrated}
              onRunTcgCal={onRunTcgCal}
              calEncoderDone={calEncoderDone}
              onRunEncoderCal={onRunEncoderCal}
            />
          )}

          {/* IN-SCREEN APP 4: SAVED .OPD CAPTURES & HARDWARE CONNECTORS */}
          {touchApp === 'files_opd' && (
            <OmniScanX4TouchOpdPanel
              language={language}
              captures={opdCaptures}
              onCaptureNow={recordOpdCapture}
              probeLabel={probeKitLabel ?? probeKitId}
              encoderYmm={encoderYmm}
              couplantApplied={couplantApplied}
              onToggleCouplant={() => onToggleCouplant?.()}
              selectedCode={selectedCode}
              onSelectCode={(c) => onSelectCode?.(c)}
              traineeVerdict={traineeVerdict}
              onChangeVerdict={(v) => onChangeTraineeVerdict?.(v)}
              onLogResult={onSaveSnapshot}
              waveMode={waveMode}
              onChangeWaveMode={onChangeWaveMode}
            />
          )}

          {/* IN-SCREEN APP 1 (DEFAULT): LIVE S/A/B/C SCANS + DOCKED F1–F7 ACTIVE SETUP PAGE SIDE BY SIDE! */}
          {touchApp === 'live' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-2.5 items-stretch flex-1">
            {/* Live Scans Area inside the OmniScan LCD */}
            {liveWaveformsSlot && lcdViewMode !== 'full_page' && (
              <div
                data-testid="paut-lcd-waveforms-pane"
                className={`${
                  lcdViewMode === 'full_scan' ? 'xl:col-span-12' : 'xl:col-span-7'
                } rounded-xl border border-slate-800 bg-black p-2 flex flex-col justify-between`}
              >
                {liveWaveformsSlot}
              </div>
            )}

            {/* Docked Setup Page Drawer inside the OmniScan LCD */}
            {lcdViewMode !== 'full_scan' && (
              <div
                data-testid={`paut-hw-page-panel-${activePage}`}
                className={`${
                  liveWaveformsSlot && lcdViewMode === 'split' ? 'xl:col-span-5' : 'xl:col-span-12'
                } rounded-xl border border-slate-800 bg-slate-950/95 p-2.5 space-y-2.5`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5 pb-1.5 border-b border-slate-800/80">
                  <div className="text-xs font-bold text-amber-300 font-mono">
                    {activePageMeta.fkey} — {isAr ? activePageMeta.labelAr : activePageMeta.labelEn}
                  </div>
                  <span className="text-[10px] font-mono text-cyan-300">
                    {activeParamDef.softkey} ACTIVE
                  </span>
                </div>

                {/* PAGE 1: UT SETTINGS */}
                {activePage === 'ut_settings' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0)}>
                      {renderSlotHeaderButton(
                        0,
                        isAr ? 'الكسب الأساسي (Gain):' : 'Receiver Gain:',
                        <span className="text-amber-300">
                          {gainDb.toFixed(1)} dB {refGainDeltaDb !== 0 ? `(+${refGainDeltaDb})` : ''}
                        </span>
                      )}
                      <input
                        type="range"
                        aria-label={isAr ? 'الكسب dB' : 'Receiver Gain dB'}
                        min={20}
                        max={80}
                        step={0.5}
                        value={gainDb}
                        onChange={(e) => {
                          onChangeParamSlot(0);
                          onChangeGainDb(Number(e.target.value));
                        }}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                      <div className="flex flex-wrap gap-1">
                        {[-6, -2, -0.5, 0.5, 2, 6].map((d) => (
                          <button
                            key={d}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(0);
                              onChangeGainDb(Math.min(80, Math.max(20, gainDb + d)));
                            }}
                            className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-700 hover:border-amber-400 text-white text-[10px] font-bold cursor-pointer tabular-nums"
                          >
                            {d > 0 ? `+${d}` : d}
                          </button>
                        ))}
                        <button
                          type="button"
                          data-testid="paut-ut-ref-gain-btn"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onToggleRefGain();
                          }}
                          className={`px-1.5 py-0.5 rounded border text-[10px] font-bold cursor-pointer ${
                            refGainDeltaDb > 0
                              ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                              : 'bg-cyan-500/20 border-cyan-400/50 text-cyan-200'
                          }`}
                        >
                          +6 dB Scan
                        </button>
                      </div>
                    </div>

                    <div className={slotCardClass(1)}>
                      {renderSlotHeaderButton(
                        1,
                        isAr ? 'جهد النابض و PRF:' : 'Pulser V & PRF:',
                        <span className="text-cyan-300">
                          {pulserVoltageV}V · {prfHz}Hz
                        </span>
                      )}
                      <div className="grid grid-cols-3 gap-1">
                        {([40, 80, 115] as const).map((v) => (
                          <button
                            key={v}
                            type="button"
                            data-testid={`paut-pulser-v-${v}`}
                            onClick={() => {
                              onChangeParamSlot(1);
                              onChangePulserVoltageV(v);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer tabular-nums ${
                              pulserVoltageV === v
                                ? 'bg-amber-500 text-slate-950 border-amber-300'
                                : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {v} V
                          </button>
                        ))}
                      </div>
                      <input
                        type="range"
                        aria-label="PRF Hz"
                        min={100}
                        max={2000}
                        step={50}
                        value={prfHz}
                        onChange={(e) => {
                          onChangeParamSlot(1);
                          onChangePrfHz(Number(e.target.value));
                        }}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(2)}>
                      {renderSlotHeaderButton(
                        2,
                        isAr ? 'تقويم الموجة (Rectify):' : 'Rectification:',
                        <span className="text-emerald-300">{rectificationMode.toUpperCase()}</span>
                      )}
                      <div className="grid grid-cols-4 gap-1 text-[10px]">
                        {(
                          [
                            { id: 'full_wave', label: 'FW' },
                            { id: 'rf', label: 'RF' },
                            { id: 'half_pos', label: '+HW' },
                            { id: 'half_neg', label: '-HW' },
                          ] as const
                        ).map((rm) => (
                          <button
                            key={rm.id}
                            type="button"
                            data-testid={`paut-rect-${rm.id}`}
                            onClick={() => {
                              onChangeParamSlot(2);
                              onChangeRectificationMode(rm.id);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer ${
                              rectificationMode === rm.id
                                ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                                : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {rm.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(3)}>
                      {renderSlotHeaderButton(
                        3,
                        isAr ? 'قص الضجيج (Reject):' : 'Signal Reject:',
                        <span className="text-rose-300">{rejectPct}%</span>
                      )}
                      <input
                        type="range"
                        aria-label="Reject %"
                        min={0}
                        max={25}
                        step={1}
                        value={rejectPct}
                        onChange={(e) => {
                          onChangeParamSlot(3);
                          onChangeRejectPct(Number(e.target.value));
                        }}
                        className="w-full accent-rose-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {/* PAGE 2: PROBE & PART */}
                {activePage === 'probe_part' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0)}>
                      {renderSlotHeaderButton(
                        0,
                        isAr ? 'طقم المجس والويدج:' : 'Probe & Wedge:',
                        <span className="text-cyan-300">{probeKitId}</span>
                      )}
                      <div className="space-y-1">
                        {probeKits.map((kit) => (
                          <button
                            key={kit.id}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(0);
                              onSelectProbeKit(kit.id);
                            }}
                            className={`w-full px-2 py-1 rounded border text-start cursor-pointer flex justify-between ${
                              probeKitId === kit.id
                                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                                : 'bg-slate-950 border-slate-800 text-slate-300'
                            }`}
                          >
                            <span>{kit.label}</span>
                            <span className="text-amber-300">{kit.freqMhz}MHz</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(1)}>
                      {renderSlotHeaderButton(
                        1,
                        isAr ? 'سماكة المعدن T:' : 'Part Thickness T:',
                        <span className="text-cyan-300">{plateThicknessMm} mm</span>
                      )}
                      <input
                        type="range"
                        aria-label="Part Thickness mm"
                        min={10}
                        max={45}
                        step={1}
                        value={plateThicknessMm}
                        onChange={(e) => {
                          onChangeParamSlot(1);
                          onChangePlateThicknessMm(Number(e.target.value));
                        }}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                      <div className="grid grid-cols-4 gap-1 text-[10px]">
                        {[12, 20, 25, 38].map((t) => (
                          <button
                            key={t}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(1);
                              onChangePlateThicknessMm(t);
                            }}
                            className={`py-0.5 rounded border font-bold cursor-pointer tabular-nums ${
                              plateThicknessMm === t
                                ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                                : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {t}mm
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(2)}>
                      {renderSlotHeaderButton(
                        2,
                        isAr ? 'بُعد الويدج X0:' : 'Index Offset X0:',
                        <span className="text-amber-300">{probeIndexOffsetMm} mm</span>
                      )}
                      <input
                        type="range"
                        aria-label="Index Offset X0 mm"
                        min={18}
                        max={58}
                        step={1}
                        value={probeIndexOffsetMm}
                        onChange={(e) => {
                          onChangeParamSlot(2);
                          onChangeProbeIndexOffsetMm(Number(e.target.value));
                        }}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(3)}>
                      {renderSlotHeaderButton(
                        3,
                        isAr ? 'السرعة والتوهين:' : 'Velocity & Atten:',
                        <span className="text-purple-300">{materialVelocityMs} m/s</span>
                      )}
                      <div className="grid grid-cols-3 gap-1 text-[10px]">
                        {[
                          { v: 3240, label: 'CS-S 3240' },
                          { v: 5920, label: 'CS-L 5920' },
                          { v: 3100, label: 'SS-S 3100' },
                        ].map((vel) => (
                          <button
                            key={vel.v}
                            type="button"
                            data-testid={`paut-vel-preset-${vel.v}`}
                            onClick={() => {
                              onChangeParamSlot(3);
                              onChangeMaterialVelocityMs(vel.v);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer tabular-nums ${
                              materialVelocityMs === vel.v
                                ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                                : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {vel.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="range"
                        aria-label="Attenuation dB/mm"
                        min={0.02}
                        max={0.2}
                        step={0.01}
                        value={attenuationDbPerMm}
                        onChange={(e) => {
                          onChangeParamSlot(3);
                          onChangeAttenuationDbPerMm(Number(e.target.value));
                        }}
                        className="w-full accent-purple-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {/* PAGE 3: FOCAL LAW */}
                {activePage === 'focal_law' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0)}>
                      {renderSlotHeaderButton(
                        0,
                        isAr ? 'قانون التركيز والموجة:' : 'Law & Wave:',
                        <span className="text-cyan-300">{waveMode === 'longitudinal' ? 'L-Wave' : 'S-Wave'}</span>
                      )}
                      <div className="grid grid-cols-2 gap-1 text-[10.5px]">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onChangeScanLawMode('sectorial');
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            scanLawMode === 'sectorial' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          S-Scan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onChangeScanLawMode('linear');
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            scanLawMode === 'linear' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          E-Scan
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onChangeWaveMode('shear');
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            waveMode === 'shear' ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          Shear (S)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onChangeWaveMode('longitudinal');
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            waveMode === 'longitudinal' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          Long (L)
                        </button>
                      </div>
                    </div>

                    <div className={slotCardClass(1)}>
                      {renderSlotHeaderButton(
                        1,
                        isAr ? 'زاوية الشعاع والنطاق:' : 'Sweep & Angle:',
                        <span className="text-emerald-300">
                          {selectedAngleDeg}° ({angleStartDeg}°–{angleEndDeg}°)
                        </span>
                      )}
                      <div className="grid grid-cols-2 gap-1.5">
                        <input
                          type="range"
                          aria-label="Angle Start"
                          min={30}
                          max={50}
                          value={angleStartDeg}
                          onChange={(e) => {
                            onChangeParamSlot(1);
                            onChangeAngleStartDeg(Number(e.target.value));
                          }}
                          className="w-full accent-cyan-400 cursor-pointer"
                        />
                        <input
                          type="range"
                          aria-label="Angle End"
                          min={55}
                          max={75}
                          value={angleEndDeg}
                          onChange={(e) => {
                            onChangeParamSlot(1);
                            onChangeAngleEndDeg(Number(e.target.value));
                          }}
                          className="w-full accent-amber-400 cursor-pointer"
                        />
                      </div>
                      <input
                        type="range"
                        aria-label="Active Cursor Angle"
                        min={angleStartDeg}
                        max={angleEndDeg}
                        value={selectedAngleDeg}
                        onChange={(e) => {
                          onChangeParamSlot(1);
                          onChangeSelectedAngleDeg(Number(e.target.value));
                        }}
                        className="w-full accent-emerald-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(2)}>
                      {renderSlotHeaderButton(
                        2,
                        isAr ? 'الفتحة النشطة:' : 'Aperture:',
                        <span className="text-amber-300">
                          {apertureElements}E · #{startElement}
                        </span>
                      )}
                      <div className="grid grid-cols-3 gap-1">
                        {([16, 32, 64] as const).map((el) => (
                          <button
                            key={el}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(2);
                              onChangeApertureElements(el);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer ${
                              apertureElements === el ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {el}E
                          </button>
                        ))}
                      </div>
                      <input
                        type="range"
                        aria-label="First Element"
                        min={1}
                        max={Math.max(1, 65 - apertureElements)}
                        value={startElement}
                        onChange={(e) => {
                          onChangeParamSlot(2);
                          onChangeStartElement(Number(e.target.value));
                        }}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(3)}>
                      {renderSlotHeaderButton(
                        3,
                        isAr ? 'البؤرة (Focus F):' : 'Focus Depth F:',
                        <span className="text-amber-300">{focalDepthMm} mm</span>
                      )}
                      <div className="grid grid-cols-3 gap-1 text-[10px]">
                        {(
                          [
                            { id: 'true_depth', label: 'True' },
                            { id: 'half_path', label: 'Half' },
                            { id: 'projection', label: 'Proj' },
                          ] as const
                        ).map((ft) => (
                          <button
                            key={ft.id}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(3);
                              onChangeFocusType(ft.id);
                            }}
                            className={`py-0.5 rounded border font-bold cursor-pointer ${
                              focusType === ft.id ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {ft.label}
                          </button>
                        ))}
                      </div>
                      <input
                        type="range"
                        aria-label="Focal Depth mm"
                        min={8}
                        max={42}
                        value={focalDepthMm}
                        onChange={(e) => {
                          onChangeParamSlot(3);
                          onChangeFocalDepthMm(Number(e.target.value));
                        }}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {/* PAGE 4: GATES & ALARMS */}
                {activePage === 'gates_alarms' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0, 'border-rose-500/30')}>
                      {renderSlotHeaderButton(
                        0,
                        isAr ? 'بداية بوابة A:' : 'Gate A Start:',
                        <span className="text-rose-300">{gateAStartMm} mm</span>
                      )}
                      <input
                        type="range"
                        aria-label="Gate A Start"
                        min={5}
                        max={50}
                        value={gateAStartMm}
                        onChange={(e) => {
                          onChangeParamSlot(0);
                          onChangeGateAStartMm(Number(e.target.value));
                        }}
                        className="w-full accent-rose-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(1, 'border-rose-500/30')}>
                      {renderSlotHeaderButton(
                        1,
                        isAr ? 'عرض بوابة A:' : 'Gate A Width:',
                        <span className="text-rose-300">{gateAWidthMm} mm</span>
                      )}
                      <input
                        type="range"
                        aria-label="Gate A Width"
                        min={8}
                        max={60}
                        value={gateAWidthMm}
                        onChange={(e) => {
                          onChangeParamSlot(1);
                          onChangeGateAWidthMm(Number(e.target.value));
                        }}
                        className="w-full accent-rose-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(2, 'border-amber-500/30')}>
                      {renderSlotHeaderButton(
                        2,
                        isAr ? 'عتبة إنذار Gate A:' : 'Gate A Threshold:',
                        <span className={gateACrossing ? 'text-rose-400' : 'text-amber-300'}>
                          {gateAThresholdPct}% FSH {gateACrossing ? '⚠' : '✓'}
                        </span>
                      )}
                      <input
                        type="range"
                        data-testid="paut-gate-a-threshold-slider"
                        aria-label="Gate A Threshold"
                        min={10}
                        max={90}
                        value={gateAThresholdPct}
                        onChange={(e) => {
                          onChangeParamSlot(2);
                          onChangeGateAThresholdPct(Number(e.target.value));
                        }}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(3, 'border-cyan-500/30')}>
                      {renderSlotHeaderButton(
                        3,
                        isAr ? 'بوابة الخلفية Gate B:' : 'Gate B Threshold:',
                        <span className="text-cyan-300">
                          {gateBStartMm}mm · {gateBThresholdPct}%
                        </span>
                      )}
                      <input
                        type="range"
                        aria-label="Gate B Start"
                        min={10}
                        max={65}
                        value={gateBStartMm}
                        onChange={(e) => {
                          onChangeParamSlot(3);
                          onChangeGateBStartMm(Number(e.target.value));
                        }}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                      <input
                        type="range"
                        aria-label="Gate B Threshold"
                        min={10}
                        max={85}
                        value={gateBThresholdPct}
                        onChange={(e) => {
                          onChangeParamSlot(3);
                          onChangeGateBThresholdPct(Number(e.target.value));
                        }}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                  </div>
                )}

                {/* PAGE 5: CALIBRATION */}
                {activePage === 'calibration' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0)}>
                      {renderSlotHeaderButton(
                        0,
                        '1. Wedge Delay (IIW R100)',
                        <span className="text-amber-300">{wedgeDelayUs.toFixed(1)} µs</span>
                      )}
                      <input
                        type="range"
                        aria-label="Wedge Delay us"
                        min={1.0}
                        max={5.0}
                        step={0.1}
                        value={wedgeDelayUs}
                        onChange={(e) => {
                          onChangeParamSlot(0);
                          onChangeWedgeDelayUs(Number(e.target.value));
                        }}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          onChangeParamSlot(0);
                          onRunWedgeCal();
                        }}
                        className={`w-full py-1 rounded border font-bold cursor-pointer ${
                          calWedgeDone ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-amber-300 border-slate-700'
                        }`}
                      >
                        {calWedgeDone ? 'WEDGE DELAY CALIBRATED ✓' : 'CAPTURE WEDGE ZERO'}
                      </button>
                    </div>

                    <div className={slotCardClass(1)}>
                      {renderSlotHeaderButton(
                        1,
                        '2. Sound Velocity (V)',
                        <span className="text-cyan-300">{materialVelocityMs} m/s</span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onChangeParamSlot(1);
                          onRunVelCal();
                        }}
                        className={`w-full py-1 rounded border font-bold cursor-pointer ${
                          calVelDone ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-cyan-300 border-slate-700'
                        }`}
                      >
                        {calVelDone ? 'VELOCITY VERIFIED ✓' : 'VERIFY ON IIW R100 / R200'}
                      </button>
                    </div>

                    <div className={slotCardClass(2)}>
                      {renderSlotHeaderButton(
                        2,
                        '3. ACG + 3-Pt TCG',
                        <span className="text-emerald-300">80% FSH</span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onChangeParamSlot(2);
                          onRunTcgCal();
                        }}
                        className={`w-full py-1 rounded border font-bold cursor-pointer ${
                          isTcgCalibrated ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-emerald-300 border-slate-700'
                        }`}
                      >
                        {isTcgCalibrated ? 'ACG + TCG ACTIVE ✓' : 'LOG 3-POINT TCG CURVE'}
                      </button>
                    </div>

                    <div className={slotCardClass(3)}>
                      {renderSlotHeaderButton(
                        3,
                        '4. Wheel Encoder Step',
                        <span className="text-sky-300">12.0 tick/mm</span>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          onChangeParamSlot(3);
                          onRunEncoderCal();
                        }}
                        className={`w-full py-1 rounded border font-bold cursor-pointer ${
                          calEncoderDone ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-sky-300 border-slate-700'
                        }`}
                      >
                        {calEncoderDone ? 'ENCODER 100mm VERIFIED ✓' : 'CALIBRATE 100mm STROKE'}
                      </button>
                    </div>
                  </div>
                )}

                {/* PAGE 6: WELD & OVERLAY */}
                {activePage === 'weld_geometry' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0)}>
                      {renderSlotHeaderButton(
                        0,
                        isAr ? 'شكل العينة والقطر:' : 'Specimen & OD:',
                        <span className="text-emerald-300">{specimenGeometry === 'flat' ? 'FLAT' : `Ø${pipeOdMm}mm`}</span>
                      )}
                      <div className="grid grid-cols-2 gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onChangeSpecimenGeometry('flat');
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            specimenGeometry === 'flat' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          Flat Plate
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(0);
                            onChangeSpecimenGeometry('curved');
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            specimenGeometry === 'curved' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          Pipe ({pipeOdMm}mm)
                        </button>
                      </div>
                      {specimenGeometry === 'curved' && (
                        <div className="grid grid-cols-3 gap-1">
                          {[114, 219, 324].map((od) => (
                            <button
                              key={od}
                              type="button"
                              onClick={() => {
                                onChangeParamSlot(0);
                                onChangePipeOdMm(od);
                              }}
                              className={`py-0.5 rounded border font-bold cursor-pointer ${
                                pipeOdMm === od ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-950 text-slate-300 border-slate-700'
                              }`}
                            >
                              Ø{od}mm
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={slotCardClass(1)}>
                      {renderSlotHeaderButton(
                        1,
                        isAr ? 'نوع شطف اللحام:' : 'Weld Groove:',
                        <span className="text-amber-300">{weldGrooveType.replace('_', '-').toUpperCase()}</span>
                      )}
                      <div className="grid grid-cols-3 gap-1">
                        {(['single_v', 'double_v', 'j_groove'] as const).map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(1);
                              onChangeWeldGrooveType(g);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer ${
                              weldGrooveType === g ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {g.replace('_', '-').toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(2)}>
                      {renderSlotHeaderButton(
                        2,
                        isAr ? 'زاوية الشطف:' : 'Bevel Angle:',
                        <span className="text-cyan-300">{bevelAngleDeg}°</span>
                      )}
                      <div className="grid grid-cols-3 gap-1">
                        {[25, 30, 37.5].map((ang) => (
                          <button
                            key={ang}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(2);
                              onChangeBevelAngleDeg(ang);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer ${
                              bevelAngleDeg === ang ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {ang}°
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(3)}>
                      {renderSlotHeaderButton(
                        3,
                        isAr ? 'التراكب و 1T/2T:' : 'Overlay & Skip:',
                        <span className="text-sky-300">{showSkipMirror ? '1T+2T' : '1T ONLY'}</span>
                      )}
                      <div className="grid grid-cols-2 gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(3);
                            onToggleWeldOverlay();
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            isWeldOverlayVisible ? 'bg-amber-500/20 text-amber-300 border-amber-400/50' : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          Overlay {isWeldOverlayVisible ? 'ON' : 'OFF'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(3);
                            onToggleSkipMirror();
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            showSkipMirror ? 'bg-sky-500/20 text-sky-300 border-sky-400/50' : 'bg-slate-950 text-slate-400 border-slate-800'
                          }`}
                        >
                          1T/2T Skip {showSkipMirror ? 'ON' : 'OFF'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* PAGE 7: SCAN & DISPLAY */}
                {activePage === 'scan_display' && (
                  <div className={setupParamsGridClass}>
                    <div className={slotCardClass(0)}>
                      {renderSlotHeaderButton(
                        0,
                        isAr ? 'تخطيط الشاشات:' : 'Screen Layout:',
                        <span className="text-amber-300">
                          {layoutMode === 'abcs_quad' ? 'A+B+C+S' : layoutMode === 'asc_tri' ? 'A+S+C' : 'S-ZOOM'}
                        </span>
                      )}
                      <div className="grid grid-cols-3 gap-1">
                        {(['abcs_quad', 'asc_tri', 'sscan_large'] as const).map((ly) => (
                          <button
                            key={ly}
                            type="button"
                            onClick={() => {
                              onChangeParamSlot(0);
                              onChangeLayoutMode(ly);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer ${
                              layoutMode === ly ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {ly === 'abcs_quad' ? 'A+B+C+S' : ly === 'asc_tri' ? 'A+S+C' : 'S-ZOOM'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(1)}>
                      {renderSlotHeaderButton(
                        1,
                        isAr ? 'لوحة الألوان:' : 'Color Palette:',
                        <span className="text-cyan-300">{colorPalette}</span>
                      )}
                      <div className="grid grid-cols-2 gap-1 text-[10px]">
                        {(
                          [
                            { id: 'omniscan_classic', label: 'OmniScan Classic' },
                            { id: 'rainbow', label: 'Rainbow Thermal' },
                            { id: 'hot_metal', label: 'Hot Metal' },
                            { id: 'grayscale', label: 'X-Ray Grayscale' },
                          ] as const
                        ).map((pal) => (
                          <button
                            key={pal.id}
                            type="button"
                            data-testid={`paut-palette-${pal.id}`}
                            onClick={() => {
                              onChangeParamSlot(1);
                              onChangeColorPalette(pal.id);
                            }}
                            className={`py-1 rounded border font-bold cursor-pointer ${
                              colorPalette === pal.id ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                            }`}
                          >
                            {pal.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={slotCardClass(2)}>
                      {renderSlotHeaderButton(
                        2,
                        isAr ? 'موقع عجلة المسح Y:' : 'Encoder Scan Y:',
                        <span className="text-amber-300">{encoderYmm} mm</span>
                      )}
                      <input
                        type="range"
                        aria-label="Encoder Scan Axis Y"
                        min={10}
                        max={90}
                        value={encoderYmm}
                        onChange={(e) => {
                          onChangeParamSlot(2);
                          onChangeEncoderYmm(Number(e.target.value));
                        }}
                        className="w-full accent-amber-400 cursor-pointer"
                      />
                    </div>

                    <div className={slotCardClass(3)}>
                      {renderSlotHeaderButton(
                        3,
                        isAr ? 'ذاكرة الذروة والحفظ:' : 'Peak Memory & Save:',
                        <span className="text-purple-300">{peakMemoryHold ? 'HOLD' : 'LIVE'}</span>
                      )}
                      <div className="grid grid-cols-2 gap-1">
                        <button
                          type="button"
                          data-testid="paut-peak-mem-btn"
                          onClick={() => {
                            onChangeParamSlot(3);
                            onTogglePeakMemory();
                          }}
                          className={`py-1 rounded border font-bold cursor-pointer ${
                            peakMemoryHold ? 'bg-purple-500 text-white border-purple-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}
                        >
                          PEAK MEM {peakMemoryHold ? 'ON' : 'OFF'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeParamSlot(3);
                            onSaveSnapshot();
                          }}
                          className="py-1 rounded border bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 font-bold cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Save className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{isAr ? 'حفظ لقطة' : 'SAVE DATA'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          )}

          {/* BOTTOM BEZEL CONTEXTUAL SOFTKEYS BAR (S1 .. S4) ALIGNED UNDER THE GLASS LCD */}
          <div
            data-testid="paut-softkeys-bar"
            className="rounded-xl border border-slate-800 bg-slate-900/95 p-2 space-y-1.5 font-mono"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {pageParams.map((def) => {
                const isSelected = activeParamSlot === def.slot;
                return (
                  <button
                    key={def.paramKey}
                    type="button"
                    data-testid={`paut-softkey-s${def.slot + 1}`}
                    onClick={() => {
                      setTouchApp('live');
                      if (lcdViewMode === 'full_scan') setLcdViewMode('split');
                      onChangeParamSlot(def.slot);
                      playHardwareClickSound(soundEnabled, 850);
                      setLastKeyFeedback(
                        isAr
                          ? `مفتاح الشاشة [${def.softkey}] → ${def.labelAr}`
                          : `Softkey [${def.softkey}] → ${def.labelEn}`
                      );
                    }}
                    className={`px-2 py-1.5 rounded-lg border text-center cursor-pointer transition text-[11px] font-bold ${
                      isSelected
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow'
                        : 'bg-slate-950 text-slate-300 border-slate-700 hover:border-cyan-400/50'
                    }`}
                  >
                    {isAr ? def.softkeyAr : def.softkeyEn}
                  </button>
                );
              })}
            </div>
            <div className="text-[10.5px] text-cyan-300 px-1 flex flex-wrap items-center justify-between gap-2">
              <span>{isAr ? activeParamDef.dialHintAr : activeParamDef.dialHintEn}</span>
              <span className="text-slate-400">
                {isAr ? 'تقليب الصفحات: PageUp/PageDown · الحقول: ▲▼◀▶ + Enter' : 'Keys: PageUp/Down · Arrows ▲▼◀▶ + Enter'}
              </span>
            </div>
          </div>
        </div>

        {/* ==================== RIGHT HARDWARE PHYSICAL KEYPAD, PAGE FLIPPER, D-PAD & ROTARY WHEEL ==================== */}
        <div
          data-testid="paut-physical-keypad"
          className="lg:col-span-3 rounded-2xl border-2 border-slate-700 bg-slate-900/95 p-3 flex flex-col justify-between space-y-2.5 font-mono shadow-inner"
        >
          <div className="flex items-center justify-between text-[11px] border-b border-slate-800 pb-1.5">
            <span className="font-bold text-slate-200 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'مفاتيح وبكرة الجهاز' : 'Hardware Keypad'}</span>
            </span>
            <button
              type="button"
              data-testid="paut-fine-step-btn"
              onClick={() => {
                onToggleFineStepMode();
                playHardwareClickSound(soundEnabled, 740);
                setLastKeyFeedback(
                  isAr
                    ? `حساسية البكرة → ${!fineStepMode ? 'دقيق FINE' : 'سريع COARSE'}`
                    : `Dial Mode → ${!fineStepMode ? 'FINE' : 'COARSE'}`
                );
              }}
              className={`px-2 py-0.5 rounded border text-[10px] font-bold cursor-pointer ${
                fineStepMode ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-400 border-slate-700'
              }`}
            >
              {fineStepMode ? 'FINE' : 'COARSE'}
            </button>
          </div>

          {/* Physical Page-Flip Rocker Buttons (◀ PREV PAGE | PAGE ▶) */}
          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
            <button
              type="button"
              data-testid="paut-page-prev-btn"
              onClick={() => stepPageFlip(-1, '◀ PAGE')}
              className="py-1.5 px-2 rounded-lg bg-slate-950 hover:border-amber-400 border border-slate-700 text-amber-300 font-bold cursor-pointer flex items-center justify-center gap-1"
            >
              <ChevronLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'الصفحة السابقة' : 'PREV PAGE'}</span>
            </button>
            <button
              type="button"
              data-testid="paut-page-next-btn"
              onClick={() => stepPageFlip(1, 'PAGE ▶')}
              className="py-1.5 px-2 rounded-lg bg-slate-950 hover:border-amber-400 border border-slate-700 text-amber-300 font-bold cursor-pointer flex items-center justify-center gap-1"
            >
              <span>{isAr ? 'الصفحة التالية' : 'NEXT PAGE'}</span>
              <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive 360° Rotary Scroll Wheel + Focused Parameter Readout */}
          <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-1.5 text-[10px] border-b border-slate-800/80 pb-1">
              <span className="text-amber-400 font-black">
                {activePageMeta.fkey}·{activeParamDef.softkey}
              </span>
              <span data-testid="paut-active-param-readout" className="text-cyan-300 font-black tabular-nums">
                {getActiveParamLiveValue()}
              </span>
            </div>

            <div className="flex items-center justify-between gap-1.5">
              <button
                type="button"
                data-testid="paut-dial-dec-btn"
                onClick={() => handleDialStep(-1, 'DIAL ↺')}
                className="w-10 h-10 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-black text-base cursor-pointer shrink-0"
                aria-label={isAr ? 'إنقاص القيمة بالبكرة' : 'Decrement active dial'}
              >
                −
              </button>

              <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 64 64"
                  data-testid="paut-rotary-knob"
                  style={{ transform: `rotate(${knobRotationDeg}deg)` }}
                  className="w-14 h-14 transition-transform duration-150 pointer-events-none"
                  aria-hidden="true"
                >
                  <circle cx="32" cy="32" r="29" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 4" />
                  <circle cx="32" cy="32" r="21" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                  <circle cx="32" cy="14" r="3" fill="#22d3ee" />
                </svg>
                <button
                  type="button"
                  data-testid="paut-rotary-enter-btn"
                  onClick={handleEnterKey}
                  className="absolute w-8 h-8 rounded-full bg-slate-900 hover:bg-amber-500 hover:text-slate-950 border border-amber-400/60 text-amber-300 text-[9px] font-black cursor-pointer"
                  aria-label={isAr ? 'تأكيد البكرة ENTER' : 'Rotary wheel ENTER confirm'}
                >
                  SET
                </button>
              </div>

              <button
                type="button"
                data-testid="paut-dial-inc-btn"
                onClick={() => handleDialStep(1, 'DIAL ↻')}
                className="w-10 h-10 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-black text-base cursor-pointer shrink-0"
                aria-label={isAr ? 'زيادة القيمة بالبكرة' : 'Increment active dial'}
              >
                +
              </button>
            </div>
          </div>

          {/* Physical 5-Way D-Pad Navigation Cluster + Utility Keys */}
          <div data-testid="paut-dpad" className="grid grid-cols-12 gap-1.5 items-center">
            <div className="col-span-7 grid grid-cols-3 gap-1">
              <div />
              <button
                type="button"
                data-testid="paut-dpad-up"
                onClick={() => handleDpadVertical(-1)}
                aria-label={isAr ? 'الحقل السابق' : 'Previous parameter'}
                className="h-8 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-300 flex items-center justify-center cursor-pointer"
              >
                <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <div />

              <button
                type="button"
                data-testid="paut-dpad-left"
                onClick={() => handleDialStep(-1, 'D-PAD ◀')}
                aria-label={isAr ? 'تقليل القيمة' : 'Step parameter down'}
                className="h-8 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-testid="paut-dpad-enter"
                onClick={handleEnterKey}
                aria-label="ENTER"
                className="h-8 rounded-lg bg-amber-500 hover:bg-amber-400 border border-amber-300 text-slate-950 font-black text-[9.5px] flex items-center justify-center gap-0.5 cursor-pointer"
              >
                <CornerDownLeft className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>OK</span>
              </button>
              <button
                type="button"
                data-testid="paut-dpad-right"
                onClick={() => handleDialStep(1, 'D-PAD ▶')}
                aria-label={isAr ? 'زيادة القيمة' : 'Step parameter up'}
                className="h-8 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <div />
              <button
                type="button"
                data-testid="paut-dpad-down"
                onClick={() => handleDpadVertical(1)}
                aria-label={isAr ? 'الحقل التالي' : 'Next parameter'}
                className="h-8 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-300 flex items-center justify-center cursor-pointer"
              >
                <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <div />
            </div>

            <div className="col-span-5 grid grid-cols-1 gap-1 text-[9.5px]">
              <button
                type="button"
                data-testid="paut-key-menu"
                onClick={() => stepPageFlip(1, 'MENU')}
                className="py-1.5 px-1.5 rounded-lg bg-slate-950 hover:border-cyan-400 border border-slate-700 text-cyan-300 font-bold cursor-pointer flex items-center justify-center gap-1"
              >
                <Menu className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>MENU</span>
              </button>
              <button
                type="button"
                data-testid="paut-key-esc"
                onClick={() => switchPageWithFeedback('ut_settings', 'ESC/HOME')}
                className="py-1.5 px-1.5 rounded-lg bg-slate-950 hover:border-amber-400 border border-slate-700 text-slate-200 font-bold cursor-pointer"
              >
                ESC / HOME
              </button>
              <button
                type="button"
                data-testid="paut-key-refgain"
                onClick={() => {
                  onToggleRefGain();
                  playHardwareClickSound(soundEnabled, 980);
                  setLastKeyFeedback(
                    isAr ? `REF +6dB → ${refGainDeltaDb === 0 ? '+6 dB Scan ON' : 'REF 0 dB'}` : 'REF +6dB Toggled'
                  );
                }}
                className={`py-1.5 px-1.5 rounded-lg border font-bold cursor-pointer ${
                  refGainDeltaDb > 0
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                    : 'bg-slate-950 text-cyan-300 border-slate-700'
                }`}
              >
                REF +6dB
              </button>
            </div>
          </div>

          {/* Dedicated Instrument Hardkeys Matrix */}
          <div className="grid grid-cols-3 gap-1 text-[9.5px]">
            <button
              type="button"
              data-testid="paut-hardkey-gain"
              onClick={() => switchPageWithFeedback('ut_settings', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'ut_settings' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              GAIN (F1)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-probe"
              onClick={() => switchPageWithFeedback('probe_part', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'probe_part' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              PROBE (F2)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-law"
              onClick={() => switchPageWithFeedback('focal_law', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'focal_law' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              LAW (F3)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-gate"
              onClick={() => switchPageWithFeedback('gates_alarms', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'gates_alarms' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              GATE (F4)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-cal"
              onClick={() => switchPageWithFeedback('calibration', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'calibration' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              CALIB (F5)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-weld"
              onClick={() => switchPageWithFeedback('weld_geometry', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'weld_geometry' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              WELD (F6)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-disp"
              onClick={() => switchPageWithFeedback('scan_display', 'HARDKEY')}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                activePage === 'scan_display' ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              DISP (F7)
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-freeze"
              onClick={() => {
                onToggleFreeze();
                playHardwareClickSound(soundEnabled, 600);
                setLastKeyFeedback(isFrozen ? 'LIVE ACQUISITION RESUMED' : 'SCREEN FROZEN (HOLD)');
              }}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer flex items-center justify-center gap-1 ${
                isFrozen ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-cyan-300 border-slate-700'
              }`}
            >
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{isFrozen ? 'FROZEN' : 'FREEZE'}</span>
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-peak"
              onClick={() => {
                onTogglePeakMemory();
                playHardwareClickSound(soundEnabled, 900);
                setLastKeyFeedback(`PEAK MEMORY ${peakMemoryHold ? 'OFF' : 'ON'}`);
              }}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer ${
                peakMemoryHold ? 'bg-purple-500 text-white border-purple-300' : 'bg-slate-950 text-purple-300 border-slate-700'
              }`}
            >
              PEAK MEM
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-zoom"
              onClick={() => {
                setTouchApp('live');
                setLcdViewMode((cur) => (cur === 'full_scan' ? 'split' : 'full_scan'));
                playHardwareClickSound(soundEnabled, 1020);
                setLastKeyFeedback(
                  isAr
                    ? lcdViewMode === 'full_scan'
                      ? 'ZOOM: العودة للشاشة المدمجة'
                      : 'ZOOM (2×): تكبير شاشة الفحص بالكامل ✓'
                    : lcdViewMode === 'full_scan'
                    ? 'ZOOM: Split View Restored'
                    : 'ZOOM (2x): Full-Screen Scan Active ✓'
                );
              }}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer flex items-center justify-center gap-1 ${
                lcdViewMode === 'full_scan'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-slate-950 text-amber-300 border-slate-700 hover:border-amber-400/60'
              }`}
            >
              <Maximize2 className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>ZOOM (2×)</span>
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-file"
              onClick={() => {
                setTouchApp('files_opd');
                playHardwareClickSound(soundEnabled, 840);
                setLastKeyFeedback(isAr ? 'مفتاح FILE → فتح أرشيف .OPD' : 'FILE Hardkey → Opened .OPD Archive');
              }}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer flex items-center justify-center gap-1 ${
                touchApp === 'files_opd'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                  : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-cyan-400/50'
              }`}
            >
              <FolderOpen className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>FILE .OPD</span>
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-calwiz"
              onClick={() => {
                setTouchApp('calib_touch');
                playHardwareClickSound(soundEnabled, 880);
                setLastKeyFeedback(isAr ? 'مفتاح WIZARD → معالج المعايرة باللمس' : 'WIZARD Hardkey → Touch Calibration Wizard');
              }}
              className={`py-1.5 px-1 rounded-lg border font-bold cursor-pointer flex items-center justify-center gap-1 ${
                touchApp === 'calib_touch'
                  ? 'bg-amber-500 text-slate-950 border-amber-300'
                  : 'bg-slate-950 text-slate-200 border-slate-700 hover:border-amber-400/50'
              }`}
            >
              <Ruler className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>CAL WIZ</span>
            </button>
            <button
              type="button"
              data-testid="paut-key-save"
              onClick={recordOpdCapture}
              className="py-1.5 px-1 rounded-lg border bg-emerald-600/20 hover:bg-emerald-600/35 text-emerald-300 border-emerald-500/40 font-bold cursor-pointer flex items-center justify-center gap-1 col-span-2"
            >
              <Save className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>SAVE / SNAP</span>
            </button>
            <button
              type="button"
              data-testid="paut-hardkey-reset"
              onClick={() => {
                onResetHardware();
                playHardwareClickSound(soundEnabled, 480);
                setLastKeyFeedback(isAr ? 'إعادة ضبط أزرار الجهاز' : 'Hardware settings reset');
              }}
              className="py-1.5 px-1 rounded-lg border bg-slate-950 text-rose-300 border-slate-700 hover:border-rose-400 font-bold cursor-pointer flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>RESET</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
