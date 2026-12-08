import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRightLeft,
  CheckCircle2,
  Compass,
  Crosshair,
  Gauge,
  Info,
  Ruler,
  Sliders,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  evaluateOmniScanX4Calibration,
  PautCalBlockType,
  PautCurvedScanAxis,
  PautWedgeContourType,
} from '../../../data/pautDeviceEngine';

export interface OmniScanX4CalibrationTransferPayload {
  geometry: 'flat' | 'curved';
  pipeOdMm: number;
  wallThicknessMm: number;
  velocityMs: number;
  wedgeDelayUs: number;
  angleDeg: number;
  tcgCalibrated: boolean;
  wedgeCalDone: boolean;
  velCalDone: boolean;
  encoderCalDone: boolean;
}

export interface OmniScanX4CalibrationLabProps {
  language: Language;
  initialGeometry?: 'flat' | 'curved';
  initialPipeOdMm?: number;
  initialThicknessMm?: number;
  activeWedgeId?: string;
  onTransferToDevice?: (payload: OmniScanX4CalibrationTransferPayload) => void;
}

export const OmniScanX4CalibrationLab: React.FC<OmniScanX4CalibrationLabProps> = ({
  language,
  initialGeometry = 'flat',
  initialPipeOdMm = 219,
  initialThicknessMm = 20,
  activeWedgeId = 'SA12-N55S',
  onTransferToDevice,
}) => {
  const isAr = language === 'ar';

  const [mode, setMode] = useState<'flat' | 'curved'>(initialGeometry);
  const [blockType, setBlockType] = useState<PautCalBlockType>(
    initialGeometry === 'curved' ? 'curved_pipe_sdh' : 'flat_iiw_v1'
  );
  const [pipeOdMm, setPipeOdMm] = useState<number>(initialPipeOdMm);
  const [wallThicknessMm, setWallThicknessMm] = useState<number>(initialThicknessMm);
  const [beamAngleDeg, setBeamAngleDeg] = useState<number>(55);
  const [materialVelocityMs, setMaterialVelocityMs] = useState<number>(3240);
  const [scanAxis, setScanAxis] = useState<PautCurvedScanAxis>('circumferential');
  const [wedgeContour, setWedgeContour] = useState<PautWedgeContourType>(
    initialGeometry === 'curved' ? 'curved_aod_matched' : 'flat_standard'
  );
  const [scannerType, setScannerType] = useState<'manual_wheel' | 'axseam'>('manual_wheel');
  const [curvedCompensationOn, setCurvedCompensationOn] = useState<boolean>(true);

  // Interactive 5-stage execution flags
  const [stepWedgeDone, setStepWedgeDone] = useState<boolean>(false);
  const [stepVelocityDone, setStepVelocityDone] = useState<boolean>(false);
  const [stepAcgDone, setStepAcgDone] = useState<boolean>(false);
  const [stepTcgDone, setStepTcgDone] = useState<boolean>(false);
  const [stepEncoderDone, setStepEncoderDone] = useState<boolean>(false);
  const [transferToast, setTransferToast] = useState<string | null>(null);

  const calResult = evaluateOmniScanX4Calibration({
    mode,
    blockType,
    pipeOdMm,
    wallThicknessMm,
    beamAngleDeg,
    materialVelocityMs,
    scanAxis,
    wedgeContour,
    scannerType,
    curvedCompensationOn,
    stepWedgeDone,
    stepVelocityDone,
    stepAcgDone,
    stepTcgDone,
    stepEncoderDone,
  });

  const handleSwitchMode = (nextMode: 'flat' | 'curved') => {
    setMode(nextMode);
    setTransferToast(null);
    if (nextMode === 'flat') {
      setBlockType('flat_iiw_v1');
      setWedgeContour('flat_standard');
    } else {
      setBlockType('curved_pipe_sdh');
      setWedgeContour('curved_aod_matched');
      setCurvedCompensationOn(true);
    }
  };

  const handleAutoCompleteAll = () => {
    if (mode === 'curved') {
      setWedgeContour('curved_aod_matched');
      setCurvedCompensationOn(true);
      setScannerType('axseam');
    } else {
      setWedgeContour('flat_standard');
    }
    setStepWedgeDone(true);
    setStepVelocityDone(true);
    setStepAcgDone(true);
    setStepTcgDone(true);
    setStepEncoderDone(true);
    setTransferToast(null);
  };

  const handleResetCal = () => {
    setStepWedgeDone(false);
    setStepVelocityDone(false);
    setStepAcgDone(false);
    setStepTcgDone(false);
    setStepEncoderDone(false);
    setTransferToast(null);
  };

  const handleTransfer = () => {
    onTransferToDevice?.({
      geometry: mode,
      pipeOdMm,
      wallThicknessMm,
      velocityMs: materialVelocityMs,
      wedgeDelayUs: calResult.wedgeDelayNominalUs,
      angleDeg: beamAngleDeg,
      tcgCalibrated: stepTcgDone,
      wedgeCalDone: stepWedgeDone,
      velCalDone: stepVelocityDone,
      encoderCalDone: stepEncoderDone,
    });
    setTransferToast(
      isAr
        ? `تم نقل معايرة الـ ${mode === 'flat' ? 'فلات IIW' : `كيرف OD ${pipeOdMm}mm`} إلى جهاز OmniScan X4 بنجاح!`
        : `${mode === 'flat' ? 'Flat IIW' : `Curved OD ${pipeOdMm}mm`} calibration transferred to live OmniScan X4!`
    );
  };

  return (
    <div
      data-testid="omniscan-x4-cal-lab"
      className="rounded-2xl border border-cyan-500/35 bg-slate-950 p-4 sm:p-5 space-y-5"
    >
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-cyan-300">
            <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `معمل معايرة Evident OmniScan X4 التفاعلي — الفلات والكيرف (${activeWedgeId})`
                : `Evident OmniScan X4 Calibration Wizard — Flat & Curved (${activeWedgeId})`}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-black text-white">
            {isAr
              ? 'كيفية عمل Calibration كامل على الألواح المسطحة (Flat) والأنابيب المنحنية (Curved)'
              : 'Step-by-Step Flat Plate (IIW/SDH) vs Curved Pipe OD/ID Calibration'}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="x4-cal-mode-flat"
            onClick={() => handleSwitchMode('flat')}
            className={`px-3 py-2 rounded-lg border text-xs font-mono font-bold cursor-pointer transition flex items-center gap-1.5 ${
              mode === 'flat'
                ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-400/50'
            }`}
          >
            <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'معايرة الفلات (Flat IIW / SDH)' : 'Flat Plate Calibration'}</span>
          </button>

          <button
            type="button"
            data-testid="x4-cal-mode-curved"
            onClick={() => handleSwitchMode('curved')}
            className={`px-3 py-2 rounded-lg border text-xs font-mono font-bold cursor-pointer transition flex items-center gap-1.5 ${
              mode === 'curved'
                ? 'bg-amber-500 text-slate-950 border-amber-300'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-400/50'
            }`}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'معايرة الكيرف (Curved Pipe OD)' : 'Curved Pipe Calibration'}</span>
          </button>
        </div>
      </div>

      {/* Diagnostic Warning Banner if Wedge Contour or Curved Comp Mismatch */}
      {(calResult.warningAr || calResult.warningEn) && (
        <div
          data-testid="x4-cal-warning-banner"
          className="rounded-xl border border-rose-500/45 bg-rose-950/30 px-3.5 py-2.5 flex items-start gap-2.5 text-xs text-rose-200"
        >
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <div className="font-bold">{isAr ? calResult.warningAr : calResult.warningEn}</div>
            <div className="text-[11px] text-rose-300/90 font-mono tabular-nums">
              {isAr
                ? `فجوة الويدج: ${calResult.wedgeAirGapMm}mm · فقد الإشارة: -${calResult.couplantLossDb}dB · انحراف العمق: ±${calResult.compensatedDepthAccuracyMm}mm`
                : `Wedge Gap: ${calResult.wedgeAirGapMm}mm · Loss: -${calResult.couplantLossDb}dB · Depth Error: ±${calResult.compensatedDepthAccuracyMm}mm`}
            </div>
          </div>
        </div>
      )}

      {/* Main Split Grid: Left = Geometry & Visual Simulation (7 cols), Right = 5-Step Calibration Execution (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* LEFT COLUMN */}
        <div className="xl:col-span-7 space-y-3 flex flex-col justify-between">
          {/* Hardware Block & Specimen Parameters */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-3 text-xs font-mono">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {/* Block Standard Selection */}
              <div className="space-y-1">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'بلوك المعايرة القياسي:' : 'Calibration Reference Block:'}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  {(mode === 'flat'
                    ? ([
                        { id: 'flat_iiw_v1', label: 'IIW V1/V2' },
                        { id: 'flat_asme_sdh', label: 'ASME SDH' },
                      ] as const)
                    : ([
                        { id: 'curved_pipe_sdh', label: 'Curved SDH' },
                        { id: 'curved_api_notch', label: 'API Notch' },
                      ] as const)
                  ).map((blk) => (
                    <button
                      key={blk.id}
                      type="button"
                      onClick={() => setBlockType(blk.id)}
                      className={`py-1.5 px-2 rounded-lg border text-[10.5px] font-bold cursor-pointer ${
                        blockType === blk.id
                          ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}
                    >
                      {blk.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Wedge Contour Selector */}
              <div className="space-y-1">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'محيط الويدج (Wedge Contour):' : 'Wedge Contour Fit:'}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <button
                    type="button"
                    data-testid="x4-cal-wedge-flat-btn"
                    onClick={() => setWedgeContour('flat_standard')}
                    className={`py-1.5 px-2 rounded-lg border text-[10.5px] font-bold cursor-pointer ${
                      wedgeContour === 'flat_standard'
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    {isAr ? 'مسطح Flat' : 'Flat Wedge'}
                  </button>
                  <button
                    type="button"
                    data-testid="x4-cal-wedge-aod-btn"
                    onClick={() => setWedgeContour('curved_aod_matched')}
                    className={`py-1.5 px-2 rounded-lg border text-[10.5px] font-bold cursor-pointer ${
                      wedgeContour === 'curved_aod_matched'
                        ? 'bg-amber-500/20 text-amber-200 border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    {isAr ? 'مقوّس AOD' : 'Curved AOD'}
                  </button>
                </div>
              </div>

              {/* Scanner Type */}
              <div className="space-y-1">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'الماسح والإنكودر:' : 'Scanner / Encoder:'}
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <button
                    type="button"
                    onClick={() => setScannerType('manual_wheel')}
                    className={`py-1.5 px-2 rounded-lg border text-[10.5px] font-bold cursor-pointer ${
                      scannerType === 'manual_wheel'
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    Mini-Wheel
                  </button>
                  <button
                    type="button"
                    onClick={() => setScannerType('axseam')}
                    className={`py-1.5 px-2 rounded-lg border text-[10.5px] font-bold cursor-pointer ${
                      scannerType === 'axseam'
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    AxSEAM™
                  </button>
                </div>
              </div>
            </div>

            {/* Curved Pipe Extra Controls */}
            {mode === 'curved' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800">
                <div className="space-y-1">
                  <div className="text-[10px] text-amber-300">
                    {isAr ? 'القطر الخارجي OD (mm):' : 'Pipe Outer Dia (OD):'}
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {[114, 219, 324].map((od) => (
                      <button
                        key={od}
                        type="button"
                        data-testid={`x4-cal-od-${od}`}
                        onClick={() => setPipeOdMm(od)}
                        className={`py-1 rounded border text-[10.5px] font-bold cursor-pointer tabular-nums ${
                          pipeOdMm === od
                            ? 'bg-amber-500 text-slate-950 border-amber-300'
                            : 'bg-slate-950 text-slate-300 border-slate-800'
                        }`}
                      >
                        Ø{od}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-amber-300">
                    {isAr ? 'اتجاه المسح:' : 'Scan Axis:'}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    <button
                      type="button"
                      onClick={() => setScanAxis('circumferential')}
                      className={`py-1 rounded border text-[10px] font-bold cursor-pointer ${
                        scanAxis === 'circumferential'
                          ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                          : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      {isAr ? 'محيطي AOD' : 'Circ (AOD)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setScanAxis('axial')}
                      className={`py-1 rounded border text-[10px] font-bold cursor-pointer ${
                        scanAxis === 'axial'
                          ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                          : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      {isAr ? 'طولي COD' : 'Axial (COD)'}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-amber-300">
                    {isAr ? 'تعويض الكيرف X4 OD/ID:' : 'X4 Curved Ray-Trace:'}
                  </div>
                  <button
                    type="button"
                    data-testid="x4-cal-curved-comp-toggle"
                    onClick={() => setCurvedCompensationOn((v) => !v)}
                    className={`w-full py-1 px-2 rounded border text-[10.5px] font-bold cursor-pointer ${
                      curvedCompensationOn
                        ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                        : 'bg-rose-950/60 text-rose-300 border-rose-500/60'
                    }`}
                  >
                    {curvedCompensationOn
                      ? isAr
                        ? 'تعويض OD/ID مفعّل ✓'
                        : 'OD/ID Comp ON ✓'
                      : isAr
                      ? 'تعويض OD/ID متوقف ⚠'
                      : 'OD/ID Comp OFF ⚠'}
                  </button>
                </div>
              </div>
            )}

            {/* Wall Thickness + Angle Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800 tabular-nums">
              <div>
                <div className="flex justify-between text-[10.5px] text-slate-300 mb-1">
                  <span>{isAr ? 'سماكة الجدار T (mm):' : 'Wall Thickness T:'}</span>
                  <span className="text-cyan-300 font-bold">{wallThicknessMm} mm</span>
                </div>
                <input
                  type="range"
                  aria-label={isAr ? 'سماكة الجدار T' : 'Calibration Wall Thickness'}
                  min={8}
                  max={40}
                  step={1}
                  value={wallThicknessMm}
                  onChange={(e) => setWallThicknessMm(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[10.5px] text-slate-300 mb-1">
                  <span>{isAr ? 'الزاوية المرجعية (°):' : 'Reference Beam Angle:'}</span>
                  <span className="text-amber-300 font-bold">{beamAngleDeg}°</span>
                </div>
                <input
                  type="range"
                  aria-label={isAr ? 'الزاوية المرجعية' : 'Reference Beam Angle'}
                  min={40}
                  max={70}
                  step={5}
                  value={beamAngleDeg}
                  onChange={(e) => setBeamAngleDeg(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Interactive SVG: Live Acoustic Ray-Tracing Inside Flat vs Curved Block */}
          <div className="rounded-xl border border-slate-800 bg-[#040915] p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono">
              <span className="text-cyan-300 font-bold flex items-center gap-1.5">
                <Crosshair className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {mode === 'flat'
                    ? isAr
                      ? 'محاكاة الشعاع داخل بلوك الفلات (IIW V1 / SDH 1/4T · 1/2T · 3/4T)'
                      : 'Flat Block Ray-Tracing (IIW V1 + 1/4T, 1/2T, 3/4T SDH)'
                    : isAr
                    ? `محاكاة تتبع الشعاع المنحني OD Ø${pipeOdMm}mm مقابل الصيغة المسطحة`
                    : `Curved Pipe OD Ø${pipeOdMm}mm Ray-Tracing vs Flat Approximation`}
                </span>
              </span>
              <span className="text-slate-400 tabular-nums">
                1T Skip: {mode === 'flat' ? calResult.flatHalfSkipMm : calResult.curvedHalfSkipArcMm} mm
              </span>
            </div>

            <svg
              viewBox="0 0 560 220"
              className="w-full h-52 rounded-lg border border-slate-800/90 bg-[#030712]"
              role="img"
              aria-label={
                mode === 'flat'
                  ? 'Flat Plate PAUT Calibration Block Ray Trace'
                  : 'Curved Pipe PAUT Calibration Block Ray Trace'
              }
            >
              {mode === 'flat' ? (
                <>
                  {/* IIW V1 Left R100 Radius Arc + Main Flat SDH Slab */}
                  <path
                    d="M 110,60 A 75,75 0 0,0 110,190 L 490,190 L 490,60 Z"
                    fill="#111b33"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  {/* IIW R100 Inner Calibration Arc */}
                  <path
                    d="M 110,85 A 45,45 0 0,0 110,165"
                    fill="none"
                    stroke="#38bdf8"
                    strokeDasharray="4 3"
                    strokeWidth="1.2"
                  />
                  {/* 3 SDHs at 1/4T, 1/2T, 3/4T */}
                  {[0.25, 0.5, 0.75].map((frac, idx) => {
                    const cy = 60 + frac * 130;
                    const cx = 310 + idx * 48;
                    return (
                      <g key={frac}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={6}
                          fill={stepTcgDone ? '#10b981' : '#fbbf24'}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        <text x={cx - 10} y={cy + 16} fill="#94a3b8" fontSize="9" fontFamily="monospace">
                          {idx === 0 ? '1/4T' : idx === 1 ? '1/2T' : '3/4T'}
                        </text>
                      </g>
                    );
                  })}
                  {/* Wedge & Array Probe */}
                  <rect x="210" y="38" width="44" height="22" rx="2" fill="#0ea5e9" fillOpacity="0.35" stroke="#38bdf8" />
                  <rect x="218" y="24" width="28" height="14" rx="2" fill="#f59e0b" />
                  {/* 1T/2T Rays to 1/2T SDH & Backwall */}
                  <line x1="232" y1="60" x2="358" y2="125" stroke="#22d3ee" strokeWidth="2.2" />
                  <line x1="232" y1="60" x2="310" y2="190" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="4 2" />
                  <line x1="310" y1="190" x2="406" y2="60" stroke="#a855f7" strokeWidth="1.4" strokeDasharray="4 2" />
                  {/* Ruler Labels */}
                  <text x="48" y="128" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">
                    IIW R100
                  </text>
                  <text x="200" y="208" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
                    FLAT HALF-SKIP (1T) = {calResult.flatHalfSkipMm} mm · FULL SKIP (2T) = {calResult.flatFullSkipMm} mm
                  </text>
                </>
              ) : (
                <>
                  {/* Curved Concentric Pipe Cross-Section */}
                  <path
                    d="M 55,155 A 295,295 0 0,1 505,155 L 470,198 A 235,235 0 0,0 90,198 Z"
                    fill="#111b33"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                  {/* Curved Pipe OD/ID Labels */}
                  <text x="72" y="138" fill="#38bdf8" fontSize="9.5" fontFamily="monospace">
                    OD Ø{pipeOdMm}mm
                  </text>
                  <text x="98" y="211" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                    ID Curved Wall (T={wallThicknessMm}mm)
                  </text>

                  {/* 3 Curved Block SDHs (1/4T, 1/2T, 3/4T) */}
                  {[0.25, 0.5, 0.75].map((frac, idx) => {
                    const cx = 310 + idx * 38;
                    const cy = 96 + frac * 54;
                    return (
                      <g key={frac}>
                        <circle
                          cx={cx}
                          cy={cy}
                          r={5.5}
                          fill={stepTcgDone ? '#10b981' : '#fbbf24'}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                        <text x={cx - 10} y={cy + 15} fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                          {idx === 0 ? '1/4T' : idx === 1 ? '1/2T' : '3/4T'}
                        </text>
                      </g>
                    );
                  })}

                  {/* Wedge seated on OD Arc (shows Air Gap if Flat Wedge selected!) */}
                  <rect
                    x="185"
                    y={wedgeContour === 'flat_standard' ? '64' : '69'}
                    width="48"
                    height="20"
                    rx="2"
                    fill={wedgeContour === 'flat_standard' ? 'rgba(244,63,94,0.35)' : 'rgba(14,165,233,0.35)'}
                    stroke={wedgeContour === 'flat_standard' ? '#fb7185' : '#38bdf8'}
                    transform="rotate(-10 209 78)"
                  />
                  {wedgeContour === 'flat_standard' && (
                    <text x="160" y="54" fill="#fb7185" fontSize="9" fontWeight="bold" fontFamily="monospace">
                      AIR GAP {calResult.wedgeAirGapMm}mm (-{calResult.couplantLossDb}dB)
                    </text>
                  )}

                  {/* Uncorrected Flat Line (Rose dashed) vs Curved OD/ID Compensated Ray (Cyan solid) */}
                  <line x1="214" y1="88" x2="318" y2="152" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="5 3" />
                  <path
                    d="M 214,88 Q 272,115 335,148 Q 395,122 442,96"
                    fill="none"
                    stroke={curvedCompensationOn ? '#22d3ee' : '#f59e0b'}
                    strokeWidth="2.4"
                  />
                  <text x="296" y="176" fill="#22d3ee" fontSize="9.5" fontFamily="monospace">
                    Curved Arc 1T={calResult.curvedHalfSkipArcMm}mm (Flat={calResult.flatHalfSkipMm}mm)
                  </text>
                </>
              )}
            </svg>
          </div>

          {/* 3-Point TCG Equalization Curve & Flat vs Curved Skip Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            {/* TCG Curve Chart */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 space-y-2">
              <div className="flex items-center justify-between text-[10.5px] font-bold">
                <span className="text-emerald-300">
                  {isAr ? 'منحنى موازنة 3-Pt TCG (80% FSH)' : '3-Pt TCG Gain Curve (80% FSH)'}
                </span>
                <span className="text-slate-400 tabular-nums">ACG ±{calResult.acgSpreadDb}dB</span>
              </div>
              <svg viewBox="0 0 240 90" className="w-full h-24 rounded bg-slate-950 border border-slate-800">
                {/* 80% FSH Horizontal Target Line */}
                <line x1="12" y1="22" x2="228" y2="22" stroke="#10b981" strokeDasharray="4 3" strokeWidth="1.2" />
                <text x="14" y="16" fill="#10b981" fontSize="8" fontFamily="monospace">
                  80% FSH TARGET
                </text>

                {/* Uncalibrated decaying amplitude */}
                <polyline
                  points="35,28 115,48 195,68"
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />

                {/* Equalized TCG Compensation Curve */}
                {stepTcgDone && (
                  <polyline points="35,22 115,22 195,22" fill="none" stroke="#22d3ee" strokeWidth="2.4" />
                )}

                {calResult.tcgDepthsMm.map((d, idx) => {
                  const x = 35 + idx * 80;
                  const yRaw = 28 + idx * 20;
                  const yTcg = 22;
                  return (
                    <g key={d}>
                      <circle cx={x} cy={stepTcgDone ? yTcg : yRaw} r="4" fill={stepTcgDone ? '#22d3ee' : '#fbbf24'} />
                      <text x={x - 16} y="82" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                        {d}mm (+{calResult.tcgGainOffsetsDb[idx]}dB)
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Flat vs Curved Delta Metrics */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 space-y-2 tabular-nums">
              <div className="flex items-center justify-between text-[10.5px] font-bold">
                <span className="text-amber-300">
                  {isAr ? 'مقارنة الفيزياء: فلات مقابل كيرف' : 'Flat vs Curved Physics Readout'}
                </span>
                <Gauge className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 text-[11px]">
                <div className="flex justify-between border-b border-slate-800 pb-1">
                  <span className="text-slate-400">{isAr ? 'نصف خطوة فلات 1T:' : 'Flat 1T Skip:'}</span>
                  <span className="text-white font-bold">{calResult.flatHalfSkipMm} mm</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1">
                  <span className="text-slate-400">{isAr ? 'قوس خطوة كيرف 1T:' : 'Curved Arc 1T:'}</span>
                  <span className="text-cyan-300 font-bold">{calResult.curvedHalfSkipArcMm} mm</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1">
                  <span className="text-slate-400">{isAr ? 'دقة العمق Z الحالية:' : 'Depth Accuracy:'}</span>
                  <span className={calResult.compensatedDepthAccuracyMm <= 0.3 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                    ±{calResult.compensatedDepthAccuracyMm} mm
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">{isAr ? 'الترميز Encoder:' : 'Encoder Resolution:'}</span>
                  <span className="text-amber-300 font-bold">
                    {calResult.encoderTicksPerMm.toFixed(1)} tick/mm
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 5 Interactive Calibration Execution Steps + Transfer */}
        <div className="xl:col-span-5 rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 flex flex-col justify-between space-y-3">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                <Wrench className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? `خطوات المعايرة العملية (${mode === 'flat' ? 'فلات' : `كيرف Ø${pipeOdMm}`})`
                    : `Interactive Calibration Steps (${mode === 'flat' ? 'Flat' : `Curved Ø${pipeOdMm}`})`}
                </span>
              </span>
              <span
                data-testid="x4-cal-progress-badge"
                className={`text-xs font-mono font-black tabular-nums ${
                  calResult.completionPct === 100 ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {calResult.completionPct}%
              </span>
            </div>

            {/* 5 Interactive Step Buttons */}
            <div className="space-y-2 text-xs">
              <button
                type="button"
                data-testid="x4-cal-step-wedge"
                onClick={() => setStepWedgeDone(true)}
                className={`w-full p-2.5 rounded-lg border text-start cursor-pointer transition flex items-start justify-between gap-2 ${
                  stepWedgeDone
                    ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold">
                    {isAr
                      ? '1. معايرة تأخير الويدج (Wedge Delay 40°–70°)'
                      : '1. Wedge Delay Calibration (40°–70° Fan)'}
                  </div>
                  <div className="text-[10.5px] text-slate-400">
                    {mode === 'flat'
                      ? isAr
                        ? `التقاط قوس R100 وتوحيد المسار داخل الـ Rexolite (${calResult.wedgeDelayNominalUs} µs)`
                        : `Capture IIW R100 arc & align Rexolite delay (${calResult.wedgeDelayNominalUs} µs)`
                      : isAr
                      ? `التقاط ثقب SDH العلوي على ويدج AOD المقوّس (${calResult.wedgeDelayNominalUs} µs)`
                      : `Capture curved block reference reflector with AOD wedge (${calResult.wedgeDelayNominalUs} µs)`}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold shrink-0">
                  {stepWedgeDone ? '✓ OK' : 'RUN'}
                </span>
              </button>

              <button
                type="button"
                data-testid="x4-cal-step-velocity"
                onClick={() => {
                  setMaterialVelocityMs(3240);
                  setStepVelocityDone(true);
                }}
                className={`w-full p-2.5 rounded-lg border text-start cursor-pointer transition flex items-start justify-between gap-2 ${
                  stepVelocityDone
                    ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold">
                    {isAr
                      ? '2. معايرة سرعة الصوت في المعدن (Velocity Check)'
                      : '2. Material Velocity Verification'}
                  </div>
                  <div className="text-[10.5px] text-slate-400">
                    {isAr
                      ? `التحقق من سرعة القص ${materialVelocityMs} m/s بين العمق 1/4T و 3/4T`
                      : `Verify ${materialVelocityMs} m/s shear wave speed across 1/4T & 3/4T`}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold shrink-0">
                  {stepVelocityDone ? '3240 ✓' : 'RUN'}
                </span>
              </button>

              <button
                type="button"
                data-testid="x4-cal-step-acg"
                onClick={() => setStepAcgDone(true)}
                className={`w-full p-2.5 rounded-lg border text-start cursor-pointer transition flex items-start justify-between gap-2 ${
                  stepAcgDone
                    ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold">
                    {isAr
                      ? '3. موازنة حساسية الزوايا (ACG Equalization)'
                      : '3. Angular Sensitivity Equalization (ACG)'}
                  </div>
                  <div className="text-[10.5px] text-slate-400">
                    {isAr
                      ? `توحيد استجابة قوس الـ SDH عبر كافة الزوايا (فرق ±${calResult.acgSpreadDb} dB)`
                      : `Flatten SDH echo amplitude across 40°–70° laws (±${calResult.acgSpreadDb} dB)`}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold shrink-0">
                  {stepAcgDone ? '✓ OK' : 'RUN'}
                </span>
              </button>

              <button
                type="button"
                data-testid="x4-cal-step-tcg"
                onClick={() => setStepTcgDone(true)}
                className={`w-full p-2.5 rounded-lg border text-start cursor-pointer transition flex items-start justify-between gap-2 ${
                  stepTcgDone
                    ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold">
                    {isAr
                      ? '4. بناء منحنى 3-Point Auto-TCG (80% FSH)'
                      : '4. Build 3-Point Auto-TCG Curve (80% FSH)'}
                  </div>
                  <div className="text-[10.5px] text-slate-400">
                    {isAr
                      ? `تسجيل ثقوب (${calResult.tcgDepthsMm.join(' · ')} mm) ومساواتها عند 80%`
                      : `Capture SDHs at ${calResult.tcgDepthsMm.join(' / ')} mm to flatten response`}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold shrink-0">
                  {stepTcgDone ? '80% ✓' : 'RUN'}
                </span>
              </button>

              <button
                type="button"
                data-testid="x4-cal-step-encoder"
                onClick={() => setStepEncoderDone(true)}
                className={`w-full p-2.5 rounded-lg border text-start cursor-pointer transition flex items-start justify-between gap-2 ${
                  stepEncoderDone
                    ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                    : 'bg-slate-950 border-slate-800 text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="font-bold">
                    {isAr
                      ? `5. معايرة الإنكودر 100mm (${scannerType === 'axseam' ? 'AxSEAM' : 'Mini-Wheel'})`
                      : `5. Encoder 100mm Stroke Cal (${scannerType === 'axseam' ? 'AxSEAM' : 'Wheel'})`}
                  </div>
                  <div className="text-[10.5px] text-slate-400">
                    {isAr
                      ? `معايرة ${calResult.encoderTicksPerMm} tick/mm — القياس الحالي: ${calResult.encoderStrokeMeasuredMm} mm`
                      : `Calibrate ${calResult.encoderTicksPerMm} ticks/mm · Current stroke: ${calResult.encoderStrokeMeasuredMm} mm`}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-bold shrink-0">
                  {stepEncoderDone ? '100mm ✓' : 'RUN'}
                </span>
              </button>
            </div>
          </div>

          {/* Field Pro Tip Card & Action Buttons */}
          <div className="space-y-2.5 pt-2 border-t border-slate-800">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-[11px] text-slate-300 flex items-start gap-2">
              <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                {mode === 'flat'
                  ? isAr
                    ? 'قاعدة المعايرة الفلات: عاير التأخير والسرعة على قوسي R100/R200 في IIW V1، ثم اضبط TCG على 3 ثقوب SDH من نفس سمك وسبيكة العينة.'
                    : 'Flat Rule: Calibrate wedge delay & shear velocity on IIW V1 R100/R200 arcs, then build 3-pt TCG on a thickness/alloy-matched flat SDH block.'
                  : isAr
                  ? 'قاعدة معايرة الكيرف: في الأنابيب ذات الانحناء OD ≤ 324mm، يجب استخدام ويدج مقوّس AOD وتفعيل تعويض OD/ID داخل OmniScan X4 وإلا يضيع تركيز المسار الثاني ويتشوه عمق العيب.'
                  : 'Curved Rule: For pipes with OD <= 324mm, fit an AOD-contoured wedge and enable OmniScan X4 OD/ID ray-tracing compensation, or Leg 2 skip and depth Z drift sharply.'}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                data-testid="x4-cal-auto-all-btn"
                onClick={handleAutoCompleteAll}
                className="py-2 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-300 font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تنفيذ جميع الخطوات آلياً' : 'Auto-Complete All 5 Steps'}</span>
              </button>

              <button
                type="button"
                data-testid="x4-cal-reset-btn"
                onClick={handleResetCal}
                className="py-2 px-3 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'إعادة المعايرة' : 'Reset Calibration'}</span>
              </button>
            </div>

            <button
              type="button"
              data-testid="x4-cal-transfer-btn"
              onClick={handleTransfer}
              className="w-full py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-2 transition"
            >
              <ArrowRightLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'نقل وتفعيل المعايرة على جهاز OmniScan X4 المباشر'
                  : 'Apply & Transfer Calibration to Live OmniScan X4'}
              </span>
            </button>

            {transferToast && (
              <div
                data-testid="x4-cal-transfer-toast"
                className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 px-3 py-2 text-[11px] font-mono text-emerald-300 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{transferToast}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
