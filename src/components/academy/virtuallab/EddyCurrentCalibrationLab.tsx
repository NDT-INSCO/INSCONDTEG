import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Crosshair,
  Download,
  Gauge,
  Layers,
  Radio,
  RotateCcw,
  Sliders,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { Language } from '../../../types';
import {
  ET_ALLOYS,
  ET_ASME_TUBING_CAL_ZONES,
  ET_SURFACE_EDM_CAL_ZONES,
  EtAlloyId,
  EtCalStandardId,
  evaluateEtCalibrationState,
} from '../../../data/eddyCurrentEngine';
import { recordSimulationAttempt } from '../../../utils/simulationHistoryStore';
import { exportDossierChartPng } from '../../../utils/dossierChartExport';

export interface CalibratedEtParams {
  standardId: EtCalStandardId;
  alloyId: EtAlloyId;
  frequencyKhz: number;
  mixFrequencyKhz: number;
  gainDb: number;
  phaseRotationDeg: number;
  mixEnabled: boolean;
  nullOffsetX: number;
  nullOffsetY: number;
}

interface EddyCurrentCalibrationLabProps {
  language: Language;
  onApplyCalibrationToConsole?: (params: CalibratedEtParams) => void;
}

export const EddyCurrentCalibrationLab: React.FC<EddyCurrentCalibrationLabProps> = ({
  language,
  onApplyCalibrationToConsole,
}) => {
  const isAr = language === 'ar';

  const [standardId, setStandardId] = useState<EtCalStandardId>('asme_tubing_sb163');
  const [alloyId, setAlloyId] = useState<EtAlloyId>('316l_ss');
  const [frequencyKhz, setFrequencyKhz] = useState<number>(110);
  const [mixFrequencyKhz, setMixFrequencyKhz] = useState<number>(40);
  const [gainDb, setGainDb] = useState<number>(36);
  const [phaseRotationDeg, setPhaseRotationDeg] = useState<number>(0);
  const [shimThicknessMm, setShimThicknessMm] = useState<number>(0.5);
  const [probePositionMm, setProbePositionMm] = useState<number>(85);
  const [nullCapturedX, setNullCapturedX] = useState<number>(0);
  const [nullCapturedY, setNullCapturedY] = useState<number>(0);
  const [nullApplied, setNullApplied] = useState<boolean>(false);
  const [mixEnabled, setMixEnabled] = useState<boolean>(false);
  const [mixAngleOffsetDeg, setMixAngleOffsetDeg] = useState<number>(12);
  const [recordedCurveZones, setRecordedCurveZones] = useState<string[]>([]);
  const [certifiedBanner, setCertifiedBanner] = useState<{
    scorePct: number;
    xpEarned: number;
    calId: string;
    timestamp: string;
  } | null>(null);

  const curveSvgRef = useRef<SVGSVGElement | null>(null);

  const calOut = useMemo(
    () =>
      evaluateEtCalibrationState({
        standardId,
        alloyId,
        frequencyKhz,
        mixFrequencyKhz,
        gainDb,
        phaseRotationDeg,
        shimThicknessMm,
        probePositionMm,
        nullCapturedX,
        nullCapturedY,
        nullApplied,
        mixEnabled,
        mixAngleOffsetDeg,
        recordedCurveZones,
      }),
    [
      standardId,
      alloyId,
      frequencyKhz,
      mixFrequencyKhz,
      gainDb,
      phaseRotationDeg,
      shimThicknessMm,
      probePositionMm,
      nullCapturedX,
      nullCapturedY,
      nullApplied,
      mixEnabled,
      mixAngleOffsetDeg,
      recordedCurveZones,
    ]
  );

  const zones =
    standardId === 'asme_tubing_sb163' ? ET_ASME_TUBING_CAL_ZONES : ET_SURFACE_EDM_CAL_ZONES;

  const handleSwitchStandard = (nextStd: EtCalStandardId) => {
    setStandardId(nextStd);
    setNullApplied(false);
    setNullCapturedX(0);
    setNullCapturedY(0);
    setPhaseRotationDeg(0);
    setGainDb(36);
    setMixEnabled(false);
    setRecordedCurveZones([]);
    setCertifiedBanner(null);
    if (nextStd === 'asme_tubing_sb163') {
      setAlloyId('316l_ss');
      setFrequencyKhz(110);
      setProbePositionMm(85);
    } else {
      setAlloyId('al_7075_t6');
      setFrequencyKhz(200);
      setProbePositionMm(95);
    }
  };

  const handleCaptureNull = () => {
    // Capture un-nulled vector right where the probe currently sits
    const preNull = evaluateEtCalibrationState({
      standardId,
      alloyId,
      frequencyKhz,
      mixFrequencyKhz,
      gainDb,
      phaseRotationDeg: 0,
      shimThicknessMm,
      probePositionMm,
      nullCapturedX: 0,
      nullCapturedY: 0,
      nullApplied: false,
      mixEnabled,
      mixAngleOffsetDeg,
      recordedCurveZones,
    });
    setNullCapturedX(preNull.rawX);
    setNullCapturedY(preNull.rawY);
    setNullApplied(true);
  };

  const handleAutoAlignPhase = () => {
    // Rotate phase by +18° so ASME 100% TW sits at 40° (and Lift-Off sits horizontally at ~180°)
    setPhaseRotationDeg(18);
  };

  const handleAutoSetGain = () => {
    setGainDb(38);
  };

  const handleCapturePoint = () => {
    const az = calOut.activeZone;
    if (!az || az.zoneType === 'zero_ref' || az.zoneType === 'liftoff_shim') return;
    setRecordedCurveZones((prev) => (prev.includes(az.id) ? prev : [...prev, az.id]));
  };

  const handleAutoRunCalibrationDemo = () => {
    const nextFreq = calOut.recommendedF90Khz;
    setFrequencyKhz(nextFreq);
    const refPos = zones[0].positionMm;
    setProbePositionMm(refPos);
    const preNull = evaluateEtCalibrationState({
      standardId,
      alloyId,
      frequencyKhz: nextFreq,
      mixFrequencyKhz,
      gainDb: 38,
      phaseRotationDeg: 18,
      shimThicknessMm,
      probePositionMm: refPos,
      nullCapturedX: 0,
      nullCapturedY: 0,
      nullApplied: false,
      mixEnabled: true,
      mixAngleOffsetDeg: 0,
      recordedCurveZones,
    });
    setNullCapturedX(preNull.rawX);
    setNullCapturedY(preNull.rawY);
    setNullApplied(true);
    setPhaseRotationDeg(18);
    setGainDb(38);
    setMixEnabled(true);
    setMixAngleOffsetDeg(0);
    setRecordedCurveZones(
      zones
        .filter((z) => z.zoneType !== 'zero_ref' && z.zoneType !== 'liftoff_shim')
        .map((z) => z.id)
    );
    setProbePositionMm(zones[1].positionMm);
  };

  const handleResetCalibration = () => {
    setNullApplied(false);
    setNullCapturedX(0);
    setNullCapturedY(0);
    setPhaseRotationDeg(0);
    setGainDb(35);
    setMixEnabled(false);
    setMixAngleOffsetDeg(12);
    setRecordedCurveZones([]);
    setCertifiedBanner(null);
    setProbePositionMm(zones[0].positionMm);
  };

  const handleCertifyCalibration = () => {
    const scorePct = Math.max(40, calOut.readinessPct);
    const rec = recordSimulationAttempt({
      simulatorId: 'et-calibration-wizard',
      targetSubTab: 'sim_labs_rt',
      simulatorTitle: {
        ar: 'محاكاة المعايرة الكاملة للتيارات الدوامية (ET Calibration)',
        en: 'Eddy Current Full Calibration Simulator (ASME Sec V Art. 8)',
      },
      ndtMethod: 'MULTI',
      defectTypes: [
        {
          id: standardId,
          ar: standardId === 'asme_tubing_sb163' ? 'معايرة أنابيب ASME SB-163' : 'معايرة بلوك EDM والـ IACS%',
          en: standardId === 'asme_tubing_sb163' ? 'ASME SB-163 Tube Standard' : 'Surface EDM Notch + %IACS Block',
        },
      ],
      status: calOut.isFullyCalibrated ? 'PASS' : 'FAIL',
      codeVerdict: calOut.isFullyCalibrated ? 'ACCEPT' : 'REJECT',
      traineeVerdict: 'ACCEPT',
      codeStandard: 'ASME Sec V Art. 8 · ASTM E309 · ASTM E1004',
      scorePct,
      notes: {
        ar: `f=${frequencyKhz}kHz | δ=${calOut.skinDepthMm.toFixed(2)}mm | 100%TW=${calOut.hole100PhaseDeg}° | ${calOut.primaryGainVpp}Vpp | جاهزية=${calOut.readinessPct}%`,
        en: `f=${frequencyKhz}kHz | δ=${calOut.skinDepthMm.toFixed(2)}mm | 100%TW=${calOut.hole100PhaseDeg}° | ${calOut.primaryGainVpp}Vpp | Ready=${calOut.readinessPct}%`,
      },
    });
    setCertifiedBanner({
      scorePct,
      xpEarned: rec.xpEarned,
      calId: `ET-CAL-${Math.floor(1000 + Math.random() * 8999)}`,
      timestamp: new Date().toLocaleTimeString(),
    });
  };

  const handleExportCurvePng = () => {
    if (!curveSvgRef.current) return;
    exportDossierChartPng(curveSvgRef.current, {
      title: isAr ? 'منحنى معايرة التيارات الدوامية (ASME Sec V Art. 8)' : 'ET Phase-to-Wall-Loss Calibration Curve',
      subtitle: `${calOut.alloy.nameEn} · f1=${frequencyKhz}kHz`,
      activeReadout: `100%TW=${calOut.hole100PhaseDeg}deg · ${calOut.primaryGainVpp.toFixed(1)}Vpp`,
      scaleLabel: '0-180 deg / 0-100% WT',
      exportedDate: new Date().toISOString().slice(0, 10),
      filename: `et_calibration_curve_${standardId}_${frequencyKhz}khz.png`,
      accentHex: '#0284c7',
      sourceWidth: 260,
      sourceHeight: 150,
    });
  };

  const lissajousPath = useMemo(() => {
    return calOut.lissajousLoop
      .map((pt, i) => {
        const sx = 120 + pt.x * 1.02;
        const sy = 110 - pt.y * 0.96;
        return `${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [calOut.lissajousLoop]);

  const cursorSvgX = 120 + calOut.cursorX * 1.02;
  const cursorSvgY = 110 - calOut.cursorY * 0.96;

  return (
    <section
      data-testid="eddy-current-calibration-lab"
      className="rounded-2xl border border-cyan-500/30 bg-[#080e1d] text-slate-100 p-4 sm:p-5 space-y-5 shadow-xl"
    >
      {/* Top Calibration Header & Standard Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold">
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'معمل المعايرة القياسية بالتيارات الدوامية (ASME Sec V Art. 8 · ASTM E309 / E1004)'
                : 'Complete Eddy Current Calibration Lab (ASME Sec V Art. 8 · ASTM E309 / E1004)'}
            </span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            {isAr
              ? 'محاكاة كاملة لعمل كالبريشن Eddy Current: من تردد f90 والتصفير والرفع إلى منحنى الثقب 100% والمزج'
              : 'End-to-End Eddy Current Calibration Workflow: f90, Null, Lift-Off, 40° Phase, Gain & Curve'}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="et-cal-std-asme"
            onClick={() => handleSwitchStandard('asme_tubing_sb163')}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-1.5 ${
              standardId === 'asme_tubing_sb163'
                ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-black'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400/50'
            }`}
          >
            <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'شاهد أنابيب ASME SB-163 (100% TW / FBH / TSP)' : 'ASME SB-163 Tube Standard'}</span>
          </button>

          <button
            type="button"
            data-testid="et-cal-std-surface"
            onClick={() => handleSwitchStandard('surface_edm_iacs')}
            className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer flex items-center gap-1.5 ${
              standardId === 'surface_edm_iacs'
                ? 'bg-amber-400 text-slate-950 border-amber-200 font-black'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-amber-400/50'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'بلوك EDM سطحي + شريحة Lift-Off + %IACS' : 'Surface EDM Notch + %IACS Block'}</span>
          </button>
        </div>
      </div>

      {/* Calibration Readiness Telemetry Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 font-mono tabular-nums">
        <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
          <div className="text-[10px] text-slate-400">{isAr ? 'جاهزية المعايرة' : 'CAL READINESS'}</div>
          <div
            data-testid="et-cal-readiness-pct"
            className={`text-lg font-black ${calOut.isFullyCalibrated ? 'text-emerald-400' : 'text-amber-300'}`}
          >
            {calOut.readinessPct}% ({calOut.passedCount}/6)
          </div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
          <div className="text-[10px] text-slate-400">{isAr ? 'التردد الموصى f90' : 'RECOMMENDED f90'}</div>
          <div className="text-lg font-black text-cyan-300">{calOut.recommendedF90Khz} kHz</div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
          <div className="text-[10px] text-slate-400">{isAr ? 'زاوية الرفع' : 'LIFT-OFF AXIS'}</div>
          <div className={`text-lg font-black ${calOut.liftOffErrorDeg <= 8 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {calOut.liftOffHorizontalAngleDeg}°
          </div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
          <div className="text-[10px] text-slate-400">
            {standardId === 'asme_tubing_sb163' ? '100% TW PHASE' : '1.0mm EDM PHASE'}
          </div>
          <div className="text-lg font-black text-amber-300">{calOut.hole100PhaseDeg}°</div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5">
          <div className="text-[10px] text-slate-400">{isAr ? 'حساسية المرجع Vpp' : 'REF GAIN Vpp'}</div>
          <div className={`text-lg font-black ${calOut.primaryGainVpp >= 7 && calOut.primaryGainVpp <= 9 ? 'text-emerald-400' : 'text-sky-300'}`}>
            {calOut.primaryGainVpp.toFixed(1)} V
          </div>
        </div>

        <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 flex flex-col justify-between gap-1">
          <button
            type="button"
            data-testid="et-cal-auto-complete-btn"
            onClick={handleAutoRunCalibrationDemo}
            className="w-full py-1 px-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-300 text-[10px] font-bold cursor-pointer flex items-center justify-center gap-1"
          >
            <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'تنفيذ معايرة مثالية' : 'Auto-Calibrate'}</span>
          </button>
          <button
            type="button"
            data-testid="et-cal-reset-btn"
            onClick={handleResetCalibration}
            className="w-full py-1 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-[10px] font-bold cursor-pointer flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'إعادة التعيين' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* 6-Step Guided Calibration Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {calOut.steps.map((st) => (
          <div
            key={st.id}
            data-testid={`et-cal-step-${st.id}`}
            className={`rounded-xl border p-3 space-y-1 transition ${
              st.passed
                ? 'bg-emerald-950/25 border-emerald-500/40'
                : 'bg-slate-900/75 border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-black ${st.passed ? 'text-emerald-300' : 'text-white'}`}>
                {isAr ? st.titleAr : st.titleEn}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                  st.passed ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {st.passed ? 'PASS ✓' : 'PENDING'}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">{isAr ? st.targetSpecAr : st.targetSpecEn}</div>
            <div className="text-[11px] font-mono text-cyan-300 tabular-nums">
              {isAr ? st.currentReadoutAr : st.currentReadoutEn}
            </div>
          </div>
        ))}
      </div>

      {/* Main 3-Column Calibration Bench */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* LEFT (4 Cols): Hardware Controls & Calibration Actions */}
        <div className="xl:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 border-b border-slate-800 pb-2">
            <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'ضبط معاملات جهاز المعايرة' : 'Calibration Instrument Controls'}</span>
          </div>

          {/* Alloy Selector */}
          <label className="block space-y-1 text-xs">
            <span className="text-slate-300 font-bold">{isAr ? 'معدن الشاهد القياسي:' : 'Calibration Block Alloy:'}</span>
            <select
              data-testid="et-cal-alloy-select"
              value={alloyId}
              onChange={(e) => setAlloyId(e.target.value as EtAlloyId)}
              className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2.5 py-1.5 text-white text-xs"
            >
              {ET_ALLOYS.map((a) => (
                <option key={a.id} value={a.id}>
                  {isAr ? a.nameAr : a.nameEn} ({a.conductivityIacs}% IACS)
                </option>
              ))}
            </select>
          </label>

          {/* Frequency f1 + Auto f90 */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="et-cal-freq-slider" className="font-bold text-slate-200">
                {isAr ? 'التردد الأساسي f₁:' : 'Operating Freq f₁:'}
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-cyan-300 font-bold tabular-nums">{frequencyKhz} kHz</span>
                <button
                  type="button"
                  data-testid="et-cal-setf90-btn"
                  onClick={() => setFrequencyKhz(calOut.recommendedF90Khz)}
                  className="px-1.5 py-0.5 rounded bg-cyan-500/20 border border-cyan-400/50 text-cyan-200 text-[10px] font-mono cursor-pointer"
                >
                  f90 ({calOut.recommendedF90Khz}k)
                </button>
              </div>
            </div>
            <input
              id="et-cal-freq-slider"
              data-testid="et-cal-freq-slider"
              type="range"
              min={10}
              max={500}
              step={5}
              value={frequencyKhz}
              onChange={(e) => setFrequencyKhz(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="text-[10px] font-mono text-slate-400 tabular-nums">
              δ = {calOut.skinDepthMm.toFixed(2)} mm · 3δ = {calOut.effective3DeltaMm.toFixed(2)} mm (Wall {calOut.alloy.typicalWallMm} mm)
            </div>
          </div>

          {/* Phase Rotation */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="et-cal-phase-slider" className="font-bold text-slate-200">
                {isAr ? 'تدوير الطور (Phase):' : 'Phase Rotation:'}
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-amber-300 font-bold tabular-nums">{phaseRotationDeg}°</span>
                <button
                  type="button"
                  data-testid="et-cal-align-phase-btn"
                  onClick={handleAutoAlignPhase}
                  className="px-1.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[10px] font-mono cursor-pointer"
                >
                  {standardId === 'asme_tubing_sb163' ? '100%TW→40°' : 'LO→180°'}
                </button>
              </div>
            </div>
            <input
              id="et-cal-phase-slider"
              data-testid="et-cal-phase-slider"
              type="range"
              min={0}
              max={359}
              step={1}
              value={phaseRotationDeg}
              onChange={(e) => setPhaseRotationDeg(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Gain dB */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="et-cal-gain-slider" className="font-bold text-slate-200">
                {isAr ? 'الكسب والحساسية (Gain):' : 'System Gain (dB):'}
              </label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-emerald-300 font-bold tabular-nums">{gainDb} dB</span>
                <button
                  type="button"
                  data-testid="et-cal-auto-gain-btn"
                  onClick={handleAutoSetGain}
                  className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-[10px] font-mono cursor-pointer"
                >
                  8.0 Vpp
                </button>
              </div>
            </div>
            <input
              id="et-cal-gain-slider"
              data-testid="et-cal-gain-slider"
              type="range"
              min={20}
              max={60}
              step={1}
              value={gainDb}
              onChange={(e) => setGainDb(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </div>

          {/* Dual-Freq Mix & Null Action Buttons */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              data-testid="et-cal-null-btn"
              onClick={handleCaptureNull}
              className={`py-2 px-3 rounded-xl text-xs font-black border cursor-pointer flex items-center justify-center gap-1.5 ${
                nullApplied
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 border-cyan-300'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'تصفير NULL (0,0)' : 'Press NULL (0,0)'}</span>
            </button>

            <button
              type="button"
              data-testid="et-cal-mix-btn"
              onClick={() => {
                setMixEnabled((v) => !v);
                setMixAngleOffsetDeg(0);
              }}
              className={`py-2 px-3 rounded-xl text-xs font-black border cursor-pointer flex items-center justify-center gap-1.5 ${
                mixEnabled
                  ? 'bg-purple-500 text-white border-purple-300'
                  : 'bg-slate-950 text-purple-300 border-purple-500/40 hover:border-purple-400'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{mixEnabled ? 'MIX f₁/f₂ ON ✓' : isAr ? 'تفعيل المزج MIX' : 'Enable MIX f₁/f₂'}</span>
            </button>
          </div>

          {standardId === 'surface_edm_iacs' && (
            <div className="space-y-1 pt-1 border-t border-slate-800">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-cal-shim-slider" className="font-bold text-slate-300">
                  {isAr ? 'سمك شريحة الرفع (Shim):' : 'PTFE Lift-Off Shim:'}
                </label>
                <span className="font-mono text-amber-300 tabular-nums">{shimThicknessMm.toFixed(1)} mm</span>
              </div>
              <input
                id="et-cal-shim-slider"
                type="range"
                min={0}
                max={1.5}
                step={0.1}
                value={shimThicknessMm}
                onChange={(e) => setShimThicknessMm(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
          )}

          {mixEnabled && (
            <div className="space-y-1 pt-1 border-t border-slate-800">
              <div className="flex justify-between text-xs font-mono">
                <label htmlFor="et-cal-f2-slider" className="text-purple-300 font-bold">
                  {isAr ? 'تردد f₂ (للمزج):' : 'Aux Mix Freq f₂:'}
                </label>
                <span className="text-purple-200 tabular-nums">{mixFrequencyKhz} kHz ({calOut.tspSuppressionPct}%)</span>
              </div>
              <input
                id="et-cal-f2-slider"
                type="range"
                min={10}
                max={200}
                step={5}
                value={mixFrequencyKhz}
                onChange={(e) => setMixFrequencyKhz(Number(e.target.value))}
                className="w-full accent-purple-400 cursor-pointer"
              />
            </div>
          )}
        </div>

        {/* CENTER (4 Cols): Interactive Physical Calibration Standard + Probe Slider */}
        <div className="xl:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
              <Target className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {standardId === 'asme_tubing_sb163'
                  ? isAr
                    ? 'شاهد المعايرة الأنبوبي ASME SB-163'
                    : 'ASME SB-163 Tubing Calibration Standard'
                  : isAr
                  ? 'شاهد EDM السطحي وشريحة الرفع'
                  : 'Surface EDM Notch & %IACS Standard'}
              </span>
            </span>
            <span className="text-[11px] font-mono text-amber-300 tabular-nums">{probePositionMm} mm</span>
          </div>

          <svg
            data-testid="et-cal-block-svg"
            viewBox="0 0 460 190"
            className="w-full h-44 rounded-xl bg-[#030712] border border-slate-800 select-none"
            role="img"
            aria-label={isAr ? 'مقطع شاهد المعايرة بالتيارات الدوامية' : 'Eddy current calibration standard cross-section'}
          >
            {standardId === 'asme_tubing_sb163' ? (
              <g>
                {/* Upper & Lower Tube Walls */}
                <rect x="20" y="42" width="420" height="28" fill="#1e293b" stroke="#475569" />
                <rect x="20" y="130" width="420" height="28" fill="#1e293b" stroke="#475569" />
                <rect x="20" y="70" width="420" height="60" fill="#060c1f" />

                {/* Cal Holes & Support Ring */}
                {zones.map((z) => {
                  const zx = 20 + (z.positionMm / 1000) * 420;
                  if (z.zoneType === 'tsp_ring') {
                    return (
                      <g key={z.id}>
                        <rect
                          x={zx - 12}
                          y="24"
                          width="24"
                          height="18"
                          fill={mixEnabled ? '#475569' : '#94a3b8'}
                          stroke="#cbd5e1"
                        />
                        <rect
                          x={zx - 12}
                          y="158"
                          width="24"
                          height="18"
                          fill={mixEnabled ? '#475569' : '#94a3b8'}
                          stroke="#cbd5e1"
                        />
                        <text x={zx} y="18" textAnchor="middle" fill="#c084fc" fontSize="8" fontFamily="monospace">
                          TSP
                        </text>
                      </g>
                    );
                  }
                  if (z.zoneType === 'zero_ref') {
                    return (
                      <text key={z.id} x={zx} y="34" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace">
                        NULL REF
                      </text>
                    );
                  }
                  if (z.zoneType === 'hole_100_tw') {
                    return (
                      <g key={z.id}>
                        <rect x={zx - 3} y="42" width="6" height="28" fill="#f43f5e" />
                        <text x={zx} y="34" textAnchor="middle" fill="#fb7185" fontSize="8" fontFamily="monospace">
                          100% TW
                        </text>
                      </g>
                    );
                  }
                  if (z.side === 'ID') {
                    return (
                      <g key={z.id}>
                        <rect x={zx - 6} y="62" width="12" height="8" fill="#38bdf8" />
                        <text x={zx} y="34" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">
                          20% ID
                        </text>
                      </g>
                    );
                  }
                  const depthH = Math.max(6, (z.wallLossPct / 100) * 26);
                  return (
                    <g key={z.id}>
                      <rect x={zx - 5} y="42" width="10" height={depthH} fill="#fbbf24" />
                      <text x={zx} y="34" textAnchor="middle" fill="#fbbf24" fontSize="8" fontFamily="monospace">
                        {z.wallLossPct}% OD
                      </text>
                    </g>
                  );
                })}

                {/* Active Bobbin Probe */}
                {(() => {
                  const px = 20 + (probePositionMm / 1000) * 420;
                  return (
                    <g>
                      <line x1="0" y1="100" x2={px - 16} y2="100" stroke="#64748b" strokeWidth="3" />
                      <rect x={px - 16} y="82" width="32" height="36" rx="4" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
                      <rect x={px - 10} y="86" width="7" height="28" fill="#f59e0b" />
                      <rect x={px + 3} y="86" width="7" height="28" fill="#f59e0b" />
                      <ellipse cx={px} cy="100" rx="26" ry="32" fill="none" stroke="#38bdf8" strokeDasharray="3 2" />
                    </g>
                  );
                })()}
              </g>
            ) : (
              <g>
                {/* Surface Reference Block */}
                <rect x="20" y="92" width="420" height="68" fill="#1e293b" stroke="#475569" />
                {zones.map((z) => {
                  const zx = 20 + (z.positionMm / 1000) * 420;
                  if (z.zoneType === 'liftoff_shim') {
                    return (
                      <g key={z.id}>
                        <rect x={zx - 20} y="80" width="40" height="12" fill="#38bdf8" fillOpacity="0.4" stroke="#38bdf8" />
                        <text x={zx} y="73" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">
                          PTFE SHIM
                        </text>
                      </g>
                    );
                  }
                  if (z.zoneType === 'zero_ref') {
                    return (
                      <text key={z.id} x={zx} y="82" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace">
                        NULL REF
                      </text>
                    );
                  }
                  if (z.zoneType === 'iacs_coupon') {
                    return (
                      <g key={z.id}>
                        <rect x={zx - 18} y="92" width="36" height="68" fill="#7c2d12" fillOpacity="0.55" stroke="#fb923c" />
                        <text x={zx} y="82" textAnchor="middle" fill="#fb923c" fontSize="8" fontFamily="monospace">
                          %IACS
                        </text>
                      </g>
                    );
                  }
                  const notchPx = Math.max(10, z.depthMm * 38);
                  return (
                    <g key={z.id}>
                      <line x1={zx} y1="92" x2={zx} y2={92 + notchPx} stroke="#fb7185" strokeWidth="3" />
                      <text x={zx} y="82" textAnchor="middle" fill="#fb7185" fontSize="8" fontFamily="monospace">
                        {z.depthMm}mm EDM
                      </text>
                    </g>
                  );
                })}

                {/* Surface Pencil Probe */}
                {(() => {
                  const px = 20 + (probePositionMm / 1000) * 420;
                  const liftOffset = calOut.activeZone?.zoneType === 'liftoff_shim' ? Math.min(18, shimThicknessMm * 12) : 0;
                  return (
                    <g>
                      <rect x={px - 8} y={50 - liftOffset} width="16" height="38" rx="3" fill="#0f172a" stroke="#fbbf24" strokeWidth="1.8" />
                      <rect x={px - 6} y={84 - liftOffset} width="12" height="6" fill="#f59e0b" />
                      <ellipse cx={px} cy="106" rx="22" ry="9" fill="none" stroke="#22d3ee" strokeDasharray="3 2" />
                    </g>
                  );
                })()}
              </g>
            )}
          </svg>

          {/* Probe Slider & Zone Jump Chips */}
          <div className="space-y-2">
            <input
              data-testid="et-cal-probe-slider"
              type="range"
              min={20}
              max={970}
              step={5}
              value={probePositionMm}
              aria-label={isAr ? 'تحريك المجس على شاهد المعايرة' : 'Move probe across calibration standard'}
              onChange={(e) => setProbePositionMm(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex flex-wrap gap-1.5">
              {zones.map((z) => {
                const isHere = Math.abs(probePositionMm - z.positionMm) <= 25;
                const isLogged = recordedCurveZones.includes(z.id);
                return (
                  <button
                    key={z.id}
                    type="button"
                    data-testid={`et-cal-jump-${z.id}`}
                    onClick={() => setProbePositionMm(z.positionMm)}
                    className={`px-2 py-1 rounded text-[10px] font-bold border cursor-pointer transition ${
                      isHere
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                        : isLogged
                        ? 'bg-emerald-950/50 border-emerald-500/50 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    {z.side} {z.wallLossPct > 0 ? `${z.wallLossPct}%` : z.depthMm > 0 ? `${z.depthMm}mm` : ''} {isLogged ? '✓' : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Zone Spec Card + Capture Curve Point */}
          <div className="rounded-xl bg-slate-950 border border-slate-800 p-2.5 space-y-2">
            <div className="text-xs font-bold text-white">
              {calOut.activeZone
                ? isAr
                  ? calOut.activeZone.labelAr
                  : calOut.activeZone.labelEn
                : isAr
                ? 'جدار أنبوبي/معدني منتظم بين العلامات'
                : 'Clean wall span between reference targets'}
            </div>
            <p className="text-[11px] text-slate-400">
              {calOut.activeZone
                ? isAr
                  ? calOut.activeZone.specDetailAr
                  : calOut.activeZone.specDetailEn
                : isAr
                ? 'حرك المجس إلى أي علامة مرجعية لقراءة الطور والسعة.'
                : 'Slide probe over any calibration reference mark to inspect phase and Vpp.'}
            </p>
            <button
              type="button"
              data-testid="et-cal-capture-point-btn"
              disabled={
                !calOut.activeZone ||
                calOut.activeZone.zoneType === 'zero_ref' ||
                calOut.activeZone.zoneType === 'liftoff_shim'
              }
              onClick={handleCapturePoint}
              className="w-full py-1.5 px-3 rounded-lg bg-amber-500 disabled:bg-slate-800 disabled:text-slate-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer transition"
            >
              {isAr ? 'تسجيل القراءة على منحنى المعايرة (+ Curve Point)' : 'Capture Reading to Calibration Curve'}
            </button>
          </div>
        </div>

        {/* RIGHT (4 Cols): XY Lissajous Screen + Phase-vs-%Wall-Loss Curve */}
        <div className="xl:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-3.5 flex flex-col justify-between space-y-3">
          {/* XY Lissajous Screen */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-amber-300 flex items-center gap-1.5">
                <Gauge className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'شاشة ليساجو XY المعايرة' : 'Calibrated XY Impedance Plane'}</span>
              </span>
              <span className="text-cyan-300 font-bold tabular-nums">
                θ={calOut.displayedPhaseDeg}° · {calOut.vpp.toFixed(1)}V ({calOut.fshPct}%)
              </span>
            </div>

            <svg
              data-testid="et-cal-lissajous-svg"
              viewBox="0 0 240 220"
              className="w-full h-44 rounded-xl bg-[#030712] border border-slate-800 select-none"
              role="img"
              aria-label={isAr ? 'مخطط ليساجو أثناء المعايرة' : 'Calibration XY Lissajous screen'}
            >
              <line x1="120" y1="14" x2="120" y2="206" stroke="#1e293b" strokeDasharray="3 3" />
              <line x1="18" y1="110" x2="222" y2="110" stroke="#1e293b" strokeDasharray="3 3" />
              <circle cx="120" cy="110" r="45" fill="none" stroke="#0f172a" />
              <circle cx="120" cy="110" r="85" fill="none" stroke="#0f172a" />
              {/* 40° ASME Target Vector */}
              <line x1="120" y1="110" x2="188" y2="53" stroke="#38bdf8" strokeDasharray="3 3" strokeOpacity="0.45" />
              <text x="172" y="48" fill="#38bdf8" fontSize="8" fontFamily="monospace">
                40° TW
              </text>
              {/* Lift-Off Horizontal Target */}
              <line x1="30" y1="110" x2="120" y2="110" stroke="#64748b" strokeDasharray="3 2" />
              <text x="24" y="104" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                LO 180°
              </text>
              {lissajousPath && (
                <path d={lissajousPath} fill="none" stroke="#22d3ee" strokeWidth="2.4" />
              )}
              <circle cx={cursorSvgX} cy={cursorSvgY} r="4.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Calibration Curve Phase-vs-%Wall-Loss */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold text-emerald-300">
                {isAr ? 'منحنى الطور مقابل نسبة الفقد %WT' : 'Phase vs % Wall Loss Curve'}
              </span>
              <button
                type="button"
                data-testid="et-cal-export-curve-btn"
                onClick={handleExportCurvePng}
                className="px-2 py-0.5 rounded bg-slate-950 border border-slate-700 hover:border-cyan-400 text-cyan-300 text-[10px] font-bold cursor-pointer flex items-center gap-1"
              >
                <Download className="w-3 h-3 shrink-0" aria-hidden="true" />
                <span>PNG</span>
              </button>
            </div>

            <svg
              ref={curveSvgRef}
              data-testid="et-cal-curve-svg"
              viewBox="0 0 260 150"
              className="w-full h-36 rounded-xl bg-[#030712] border border-slate-800 select-none"
              role="img"
              aria-label={isAr ? 'منحنى المعايرة لزاوية الطور مقابل التآكل' : 'ET calibration curve'}
            >
              <line x1="32" y1="16" x2="32" y2="124" stroke="#334155" />
              <line x1="32" y1="124" x2="244" y2="124" stroke="#334155" />
              <text x="36" y="16" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                % WALL LOSS vs PHASE θ
              </text>
              {/* Reference curve polyline */}
              {calOut.calCurvePoints.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  points={calOut.calCurvePoints
                    .map((pt) => {
                      const cx = 36 + (Math.min(180, pt.phaseDeg) / 180) * 198;
                      const cy = 120 - (pt.wallLossPct / 100) * 88;
                      return `${cx.toFixed(1)},${cy.toFixed(1)}`;
                    })
                    .join(' ')}
                />
              )}
              {calOut.calCurvePoints.map((pt) => {
                const cx = 36 + (Math.min(180, pt.phaseDeg) / 180) * 198;
                const cy = 120 - (pt.wallLossPct / 100) * 88;
                return (
                  <g key={pt.zoneId}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={pt.recorded ? 4.5 : 3}
                      fill={pt.recorded ? '#34d399' : '#64748b'}
                      stroke="#ffffff"
                      strokeWidth="1"
                    />
                    <text x={cx - 10} y={cy - 7} fill={pt.recorded ? '#34d399' : '#94a3b8'} fontSize="7" fontFamily="monospace">
                      {pt.label}
                    </text>
                  </g>
                );
              })}
              <text x="120" y="140" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="monospace">
                Phase Angle θ (0° – 180°)
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar: Certify + Transfer to Live Inspection Console */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800">
        <button
          type="button"
          data-testid="et-cal-certify-btn"
          onClick={handleCertifyCalibration}
          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-2"
        >
          <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? 'اعتماد شهادة المعايرة وتسجيل التدريب'
              : 'Sign Off & Certify ET Calibration'}
          </span>
        </button>

        {onApplyCalibrationToConsole && (
          <button
            type="button"
            data-testid="et-cal-transfer-to-console-btn"
            onClick={() =>
              onApplyCalibrationToConsole({
                standardId,
                alloyId,
                frequencyKhz,
                mixFrequencyKhz,
                gainDb,
                phaseRotationDeg,
                mixEnabled,
                nullOffsetX: nullCapturedX,
                nullOffsetY: nullCapturedY,
              })
            }
            className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-2"
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'نقل المعايرة والطلوع لفحص الشغل الحي'
                : 'Transfer Calibration & Proceed to Live Inspection'}
            </span>
          </button>
        )}
      </div>

      {certifiedBanner && (
        <div
          data-testid="et-cal-certificate-card"
          className="rounded-xl border border-emerald-500/40 bg-emerald-950/25 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono"
        >
          <div className="flex items-center gap-2 text-emerald-300 font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `تم توثيق شهادة المعايرة ${certifiedBanner.calId} — الدرجة ${certifiedBanner.scorePct}% (+${certifiedBanner.xpEarned} XP)`
                : `Calibration Certificate ${certifiedBanner.calId} Logged — Score ${certifiedBanner.scorePct}% (+${certifiedBanner.xpEarned} XP)`}
            </span>
          </div>
          <span className="text-slate-400">{certifiedBanner.timestamp} · ASME Sec V Art. 8</span>
        </div>
      )}
    </section>
  );
};
