import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Delete,
  Droplets,
  Eye,
  FileText,
  Gauge,
  Radio,
  Ruler,
  Sliders,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  OMNISCAN_X4_TECHNOLOGIES,
  OMNISCAN_X4_TFM_WAVESETS,
  OmniScanX4TechId,
  OmniScanX4TfmWaveSet,
  PautColorPaletteId,
  PautWedgeContourType,
  evaluateOmniScanX4Calibration,
  evaluateOmniScanX4ScanPlan,
} from '../../../data/pautDeviceEngine';
import {
  ALL_WELD_DEFECTS_CATALOG,
  ExtendedWeldFlawId,
  InspectionCodeId,
  UltrasonicWaveMode,
} from '../../../data/utWeldDefectsCatalog';

export type TouchEditableParamId =
  | 'gainDb'
  | 'prfHz'
  | 'rejectPct'
  | 'plateThicknessMm'
  | 'probeIndexOffsetMm'
  | 'materialVelocityMs'
  | 'selectedAngleDeg'
  | 'focalDepthMm'
  | 'gateAStartMm'
  | 'gateAWidthMm'
  | 'gateAThresholdPct'
  | 'wedgeDelayUs'
  | 'encoderYmm'
  | 'pipeOdMm';

export interface TouchParamDescriptor {
  id: TouchEditableParamId;
  labelAr: string;
  labelEn: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
  presets: number[];
  onCommit: (val: number) => void;
}

export interface OmniScanX4TouchNumpadModalProps {
  language: Language;
  descriptor: TouchParamDescriptor;
  onClose: () => void;
}

export const OmniScanX4TouchNumpadModal: React.FC<OmniScanX4TouchNumpadModalProps> = ({
  language,
  descriptor,
  onClose,
}) => {
  const isAr = language === 'ar';
  const [buffer, setBuffer] = useState<string>(() =>
    descriptor.step < 1 ? descriptor.value.toFixed(1) : String(Math.round(descriptor.value))
  );
  const [dirty, setDirty] = useState<boolean>(false);

  const parsedNum = Number(buffer);
  const isValidNum = buffer.trim().length > 0 && Number.isFinite(parsedNum);
  const clampedValue = isValidNum
    ? Math.min(descriptor.max, Math.max(descriptor.min, Number(parsedNum.toFixed(2))))
    : descriptor.value;

  const handleDigit = (ch: string) => {
    setBuffer((prev) => {
      if (!dirty) {
        setDirty(true);
        return ch === '.' ? '0.' : ch;
      }
      if (ch === '.' && prev.includes('.')) return prev;
      if (prev === '0' && ch !== '.') return ch;
      if (prev.length >= 7) return prev;
      return `${prev}${ch}`;
    });
  };

  const handleBackspace = () => {
    setDirty(true);
    setBuffer((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
  };

  const handleDelta = (delta: number) => {
    const base = isValidNum ? parsedNum : descriptor.value;
    const next = Math.min(
      descriptor.max,
      Math.max(descriptor.min, Number((base + delta).toFixed(2)))
    );
    setDirty(true);
    setBuffer(descriptor.step < 1 ? next.toFixed(1) : String(Math.round(next)));
    descriptor.onCommit(next);
  };

  const handleApplyAndClose = () => {
    descriptor.onCommit(clampedValue);
    onClose();
  };

  return (
    <div
      data-testid="x4-touch-numpad"
      role="dialog"
      aria-label={isAr ? `لوحة اللمس لضبط ${descriptor.labelAr}` : `Touch keypad for ${descriptor.labelEn}`}
      className="rounded-xl border-2 border-cyan-400 bg-slate-950/95 p-3 shadow-2xl space-y-2.5 font-mono text-xs"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div className="space-y-0.5">
          <div className="text-[10px] text-cyan-400 font-bold">
            {isAr ? 'إدخال اللمس المباشر · TOUCH KEYPAD' : 'OMNISCAN X4 TOUCH ENTRY'}
          </div>
          <div className="text-sm font-black text-white">
            {isAr ? descriptor.labelAr : descriptor.labelEn}
          </div>
        </div>
        <button
          type="button"
          data-testid="x4-numpad-close"
          onClick={onClose}
          aria-label={isAr ? 'إغلاق لوحة الأرقام' : 'Close touch keypad'}
          className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>

      {/* Live Numeric Readout Window */}
      <div className="rounded-xl border border-slate-700 bg-black px-3 py-2 flex items-center justify-between gap-2">
        <span className="text-[10.5px] text-slate-400 tabular-nums">
          {descriptor.min}..{descriptor.max} {descriptor.unit}
        </span>
        <span
          data-testid="x4-numpad-display"
          className="text-xl font-black text-amber-300 tabular-nums"
        >
          {buffer} <span className="text-xs text-cyan-300">{descriptor.unit}</span>
        </span>
      </div>

      {/* Quick Presets */}
      <div className="grid grid-cols-4 gap-1.5">
        {descriptor.presets.map((p) => (
          <button
            key={p}
            type="button"
            data-testid={`x4-numpad-preset-${p}`}
            onClick={() => {
              setDirty(true);
              setBuffer(descriptor.step < 1 ? p.toFixed(1) : String(p));
              descriptor.onCommit(p);
            }}
            className="py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:border-cyan-400 text-cyan-200 font-bold tabular-nums cursor-pointer"
          >
            {p} {descriptor.unit}
          </button>
        ))}
      </div>

      {/* Touch Steppers + Capacitive Digit Grid */}
      <div className="grid grid-cols-12 gap-2">
        {/* Incremental Touch Steppers */}
        <div className="col-span-4 grid grid-cols-1 gap-1.5">
          {[
            { d: descriptor.step < 1 ? 5 : descriptor.step * 10, lbl: descriptor.step < 1 ? '+5.0' : `+${descriptor.step * 10}` },
            { d: descriptor.step < 1 ? 0.5 : descriptor.step, lbl: descriptor.step < 1 ? '+0.5' : `+${descriptor.step}` },
            { d: descriptor.step < 1 ? -0.5 : -descriptor.step, lbl: descriptor.step < 1 ? '-0.5' : `-${descriptor.step}` },
            { d: descriptor.step < 1 ? -5 : -descriptor.step * 10, lbl: descriptor.step < 1 ? '-5.0' : `-${descriptor.step * 10}` },
          ].map((st) => (
            <button
              key={st.lbl}
              type="button"
              onClick={() => handleDelta(st.d)}
              className="py-2 rounded-lg border border-slate-700 bg-slate-900 hover:border-amber-400 text-amber-300 font-black tabular-nums cursor-pointer"
            >
              {st.lbl}
            </button>
          ))}
        </div>

        {/* 0-9 Capacitive Grid */}
        <div className="col-span-8 grid grid-cols-3 gap-1.5">
          {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'].map((key) => (
            <button
              key={key}
              type="button"
              data-testid={`x4-numpad-key-${key === '.' ? 'dot' : key}`}
              onClick={() => handleDigit(key)}
              className="py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-white font-black text-sm cursor-pointer tabular-nums"
            >
              {key}
            </button>
          ))}
          <button
            type="button"
            data-testid="x4-numpad-backspace"
            onClick={handleBackspace}
            aria-label={isAr ? 'مسح رقم' : 'Backspace'}
            className="py-2 rounded-lg border border-slate-700 bg-slate-900 hover:border-rose-400 text-rose-300 flex items-center justify-center cursor-pointer"
          >
            <Delete className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Confirm & Clear Row */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => {
            setDirty(true);
            setBuffer(String(descriptor.min));
          }}
          className="py-2 rounded-lg border border-slate-700 bg-slate-900 text-slate-300 font-bold cursor-pointer"
        >
          {isAr ? 'الحد الأدنى MIN' : 'MIN VALUE'}
        </button>
        <button
          type="button"
          data-testid="x4-numpad-apply"
          onClick={handleApplyAndClose}
          className="py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black cursor-pointer"
        >
          {isAr ? 'تطبيق القيمة ✓' : 'APPLY VALUE ✓'}
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   IN-SCREEN TFM / PCI / TWIN / TOFD & SCANPLAN AIM TOUCH TAB
   ============================================================================ */
export interface TouchTfmPciInScreenProps {
  language: Language;
  techId: OmniScanX4TechId;
  onChangeTechId: (t: OmniScanX4TechId) => void;
  waveSet: OmniScanX4TfmWaveSet;
  onChangeWaveSet: (ws: OmniScanX4TfmWaveSet) => void;
  sparseFiringEnabled: boolean;
  onToggleSparseFiring: () => void;
  specimenGeometry: 'flat' | 'curved';
  onChangeSpecimenGeometry: (g: 'flat' | 'curved') => void;
  pipeOdMm: number;
  onChangePipeOdMm: (od: number) => void;
  plateThicknessMm: number;
  apertureElements: 16 | 32 | 64;
  onChangeApertureElements: (ap: 16 | 32 | 64) => void;
  gainDb: number;
  activeFlawTarget: ExtendedWeldFlawId | 'sound_weld';
  colorPalette: PautColorPaletteId;
}

export const OmniScanX4TouchTfmScreen: React.FC<TouchTfmPciInScreenProps> = ({
  language,
  techId,
  onChangeTechId,
  waveSet,
  onChangeWaveSet,
  sparseFiringEnabled,
  onToggleSparseFiring,
  specimenGeometry,
  onChangeSpecimenGeometry,
  pipeOdMm,
  onChangePipeOdMm,
  plateThicknessMm,
  apertureElements,
  onChangeApertureElements,
  gainDb,
  activeFlawTarget,
  colorPalette,
}) => {
  const isAr = language === 'ar';
  const [roiWidthMm, setRoiWidthMm] = useState<number>(30);
  const [roiHeightMm, setRoiHeightMm] = useState<number>(22);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const defectMatch = ALL_WELD_DEFECTS_CATALOG.find((d) => d.id === activeFlawTarget);
  const flawInfo = useMemo(
    () =>
      !defectMatch || activeFlawTarget === 'sound_weld'
        ? { id: 'sound_weld', depthMm: 0, heightMm: 0, offsetXMm: 0 }
        : {
            id: defectMatch.id,
            depthMm: Number((defectMatch.nominalDepthRatio * plateThicknessMm).toFixed(1)),
            heightMm: defectMatch.heightMm,
            offsetXMm: defectMatch.distanceFromWeldCenterMm,
          },
    [defectMatch, activeFlawTarget, plateThicknessMm]
  );

  const metrics = useMemo(
    () =>
      evaluateOmniScanX4ScanPlan({
        techId,
        waveSet,
        roiWidthMm,
        roiHeightMm,
        sparseFiringEnabled,
        apertureElements,
        specimenGeometry,
        pipeOdMm,
        wallThicknessMm: plateThicknessMm,
        flawId: activeFlawTarget,
      }),
    [
      techId,
      waveSet,
      roiWidthMm,
      roiHeightMm,
      sparseFiringEnabled,
      apertureElements,
      specimenGeometry,
      pipeOdMm,
      plateThicknessMm,
      activeFlawTarget,
    ]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = techId === 'pci' ? '#030712' : '#050b18';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
    ctx.lineWidth = 0.8;
    for (let x = 40; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 18);
      ctx.lineTo(x, h - 18);
      ctx.stroke();
    }
    for (let y = 24; y < h; y += 34) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }

    const cx = w * 0.5;
    const topY = 26;
    const botY = h - 24;

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 44, topY);
    ctx.lineTo(cx - 10, botY);
    ctx.lineTo(cx + 10, botY);
    ctx.lineTo(cx + 44, topY);
    ctx.stroke();

    const roiW = Math.min(w - 50, (roiWidthMm / 56) * (w - 80));
    const roiH = Math.min(h - 46, (roiHeightMm / 40) * (h - 46));
    ctx.strokeStyle = techId === 'pci' ? '#22d3ee' : '#10b981';
    ctx.setLineDash([5, 3]);
    ctx.strokeRect(cx - roiW / 2, topY + 4, roiW, roiH);
    ctx.setLineDash([]);

    if (flawInfo.id !== 'sound_weld') {
      const fx = cx + flawInfo.offsetXMm * 3.6;
      const fy = topY + 10 + (flawInfo.depthMm / Math.max(8, plateThicknessMm)) * (botY - topY - 22);
      const fh = Math.max(8, flawInfo.heightMm * 4);
      if (techId === 'pci' || techId === 'twin_tfm_pci') {
        const gTop = ctx.createRadialGradient(fx, fy - fh * 0.4, 1, fx, fy - fh * 0.4, 14);
        gTop.addColorStop(0, '#ffffff');
        gTop.addColorStop(0.4, '#22d3ee');
        gTop.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = gTop;
        ctx.beginPath();
        ctx.arc(fx, fy - fh * 0.4, 14, 0, Math.PI * 2);
        ctx.fill();

        const gBot = ctx.createRadialGradient(fx, fy + fh * 0.4, 1, fx, fy + fh * 0.4, 14);
        gBot.addColorStop(0, '#ffffff');
        gBot.addColorStop(0.4, '#fbbf24');
        gBot.addColorStop(1, 'rgba(251,191,36,0)');
        ctx.fillStyle = gBot;
        ctx.beginPath();
        ctx.arc(fx, fy + fh * 0.4, 14, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const r = Math.max(12, 16 + (gainDb - 40) * 0.4);
        const rad = ctx.createRadialGradient(fx, fy, 2, fx, fy, r * 1.4);
        rad.addColorStop(0, colorPalette === 'grayscale' ? '#ffffff' : '#ef4444');
        rad.addColorStop(0.45, colorPalette === 'grayscale' ? '#94a3b8' : '#f59e0b');
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(fx, fy, r * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(
      `TOUCH TFM/PCI · ${techId.toUpperCase()} · ${waveSet} · ${metrics.frameRateHz}Hz · AIM ${metrics.aimCoveragePct}%`,
      18,
      15
    );
  }, [techId, waveSet, roiWidthMm, roiHeightMm, gainDb, colorPalette, plateThicknessMm, flawInfo, metrics]);

  return (
    <div data-testid="x4-screen-tfm-pci-panel" className="space-y-3 font-mono text-xs">
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
        {OMNISCAN_X4_TECHNOLOGIES.map((t) => (
          <button
            key={t.id}
            type="button"
            data-testid={`x4-screen-tech-${t.id}`}
            onClick={() => onChangeTechId(t.id)}
            className={`py-2 px-1.5 rounded-lg border font-bold cursor-pointer text-[10.5px] ${
              techId === t.id
                ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-cyan-400/50'
            }`}
          >
            {t.shortLabel}
          </button>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        width={580}
        height={210}
        className="w-full h-48 rounded-xl border border-slate-800 bg-[#040915]"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] text-amber-300 font-bold">
            <span className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'مسار الموجات (Wave Set):' : 'Wave Set:'}</span>
            </span>
            <button
              type="button"
              data-testid="x4-screen-sparse-btn"
              onClick={onToggleSparseFiring}
              className={`px-2 py-0.5 rounded border text-[10px] font-bold cursor-pointer ${
                sparseFiringEnabled ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-slate-300 border-slate-700'
              }`}
            >
              Sparse 3× {sparseFiringEnabled ? 'ON' : 'OFF'}
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {OMNISCAN_X4_TFM_WAVESETS.map((ws) => (
              <button
                key={ws.id}
                type="button"
                onClick={() => onChangeWaveSet(ws.id)}
                className={`py-1.5 rounded border font-bold cursor-pointer text-[10.5px] ${
                  waveSet === ws.id ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                }`}
              >
                {ws.id}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1">
            {([16, 32, 64] as const).map((ap) => (
              <button
                key={ap}
                type="button"
                onClick={() => onChangeApertureElements(ap)}
                className={`py-1 rounded border font-bold cursor-pointer text-[10px] ${
                  apertureElements === ap ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                }`}
              >
                {ap} Elements
              </button>
            ))}
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 tabular-nums">
          <div className="flex justify-between text-[11px] text-cyan-300 font-bold">
            <span>{isAr ? 'منطقة التركيز ROI:' : 'ROI Box:'}</span>
            <span>
              {roiWidthMm}×{roiHeightMm} mm · {metrics.frameRateHz} Hz
            </span>
          </div>
          <input
            type="range"
            aria-label="ROI Width mm"
            min={16}
            max={56}
            step={2}
            value={roiWidthMm}
            onChange={(e) => setRoiWidthMm(Number(e.target.value))}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <input
            type="range"
            aria-label="ROI Height mm"
            min={12}
            max={38}
            step={2}
            value={roiHeightMm}
            onChange={(e) => setRoiHeightMm(Number(e.target.value))}
            className="w-full accent-emerald-400 cursor-pointer"
          />
          <div className="flex flex-wrap gap-1 pt-0.5">
            <button
              type="button"
              onClick={() => onChangeSpecimenGeometry('flat')}
              className={`px-2 py-1 rounded border font-bold cursor-pointer text-[10px] ${
                specimenGeometry === 'flat' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-slate-300 border-slate-700'
              }`}
            >
              Flat
            </button>
            <button
              type="button"
              onClick={() => onChangeSpecimenGeometry('curved')}
              className={`px-2 py-1 rounded border font-bold cursor-pointer text-[10px] ${
                specimenGeometry === 'curved' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-950 text-slate-300 border-slate-700'
              }`}
            >
              Curved Pipe
            </button>
            {specimenGeometry === 'curved' &&
              [114, 219, 324].map((od) => (
                <button
                  key={od}
                  type="button"
                  onClick={() => onChangePipeOdMm(od)}
                  className={`px-2 py-1 rounded border font-bold cursor-pointer text-[10px] ${
                    pipeOdMm === od ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                  }`}
                >
                  Ø{od}
                </button>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   IN-SCREEN TOUCH CALIBRATION WIZARD (FLAT IIW + CURVED PIPE AOD + OD/ID COMP)
   ============================================================================ */
export interface TouchCalWizardProps {
  language: Language;
  specimenGeometry: 'flat' | 'curved';
  onChangeSpecimenGeometry: (g: 'flat' | 'curved') => void;
  pipeOdMm: number;
  onChangePipeOdMm: (od: number) => void;
  plateThicknessMm: number;
  selectedAngleDeg: number;
  materialVelocityMs: number;
  onChangeMaterialVelocityMs: (v: number) => void;
  wedgeContour: PautWedgeContourType;
  onChangeWedgeContour: (wc: PautWedgeContourType) => void;
  curvedCompensationOn: boolean;
  onSetCurvedCompensation: (v: boolean) => void;
  calWedgeDone: boolean;
  onRunWedgeCal: () => void;
  calVelDone: boolean;
  onRunVelCal: () => void;
  calAcgDone: boolean;
  onRunAcgCal: () => void;
  isTcgCalibrated: boolean;
  onRunTcgCal: () => void;
  calEncoderDone: boolean;
  onRunEncoderCal: () => void;
}

export const OmniScanX4TouchCalWizard: React.FC<TouchCalWizardProps> = ({
  language,
  specimenGeometry,
  onChangeSpecimenGeometry,
  pipeOdMm,
  onChangePipeOdMm,
  plateThicknessMm,
  selectedAngleDeg,
  materialVelocityMs,
  onChangeMaterialVelocityMs,
  wedgeContour,
  onChangeWedgeContour,
  curvedCompensationOn,
  onSetCurvedCompensation,
  calWedgeDone,
  onRunWedgeCal,
  calVelDone,
  onRunVelCal,
  calAcgDone,
  onRunAcgCal,
  isTcgCalibrated,
  onRunTcgCal,
  calEncoderDone,
  onRunEncoderCal,
}) => {
  const isAr = language === 'ar';
  const calMetrics = evaluateOmniScanX4Calibration({
    mode: specimenGeometry,
    blockType: specimenGeometry === 'curved' ? 'curved_pipe_sdh' : 'flat_iiw_v1',
    pipeOdMm,
    wallThicknessMm: plateThicknessMm,
    beamAngleDeg: selectedAngleDeg,
    materialVelocityMs,
    scanAxis: 'circumferential',
    wedgeContour,
    scannerType: specimenGeometry === 'curved' ? 'axseam' : 'manual_wheel',
    curvedCompensationOn,
    stepWedgeDone: calWedgeDone,
    stepVelocityDone: calVelDone,
    stepAcgDone: calAcgDone,
    stepTcgDone: isTcgCalibrated,
    stepEncoderDone: calEncoderDone,
  });

  const handleAutoCalAll = () => {
    onChangeWedgeContour(specimenGeometry === 'curved' ? 'curved_aod_matched' : 'flat_standard');
    onSetCurvedCompensation(specimenGeometry === 'curved');
    onChangeMaterialVelocityMs(3240);
    onRunWedgeCal();
    onRunVelCal();
    onRunAcgCal();
    onRunTcgCal();
    onRunEncoderCal();
  };

  return (
    <div data-testid="x4-screen-cal-wizard" className="space-y-3 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
        <div className="flex items-center gap-2 text-emerald-300 font-bold">
          <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? `معالج المعايرة باللمس (${specimenGeometry === 'curved' ? `كيرف Ø${pipeOdMm}mm` : 'فلات IIW V1'})`
              : `Touch Calibration Wizard (${specimenGeometry === 'curved' ? `Curved Ø${pipeOdMm}mm` : 'Flat IIW V1'})`}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-amber-300 font-black tabular-nums">{calMetrics.completionPct}%</span>
          <button
            type="button"
            data-testid="x4-screen-cal-auto-btn"
            onClick={handleAutoCalAll}
            className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black cursor-pointer flex items-center gap-1"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'معايرة آلية كاملة' : 'Auto-Calibrate All'}</span>
          </button>
        </div>
      </div>

      {/* Geometry + Wedge Contour + OD/ID Comp */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          type="button"
          onClick={() => {
            onChangeSpecimenGeometry('flat');
            onSetCurvedCompensation(false);
          }}
          className={`py-2 px-2 rounded-lg border font-bold cursor-pointer ${
            specimenGeometry === 'flat' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-900 text-slate-300 border-slate-800'
          }`}
        >
          {isAr ? 'معايرة فلات Flat' : 'Flat IIW V1'}
        </button>
        <button
          type="button"
          onClick={() => onChangeSpecimenGeometry('curved')}
          className={`py-2 px-2 rounded-lg border font-bold cursor-pointer ${
            specimenGeometry === 'curved' ? 'bg-emerald-500 text-slate-950 border-emerald-300' : 'bg-slate-900 text-slate-300 border-slate-800'
          }`}
        >
          {isAr ? `معايرة كيرف Ø${pipeOdMm}mm` : `Curved Ø${pipeOdMm}mm`}
        </button>
        <button
          type="button"
          onClick={() =>
            onChangeWedgeContour(
              wedgeContour === 'curved_aod_matched' ? 'flat_standard' : 'curved_aod_matched'
            )
          }
          className={`py-2 px-2 rounded-lg border font-bold cursor-pointer ${
            wedgeContour === 'curved_aod_matched'
              ? 'bg-cyan-500 text-slate-950 border-cyan-300'
              : 'bg-slate-900 text-amber-300 border-amber-500/40'
          }`}
        >
          {wedgeContour === 'curved_aod_matched' ? 'AOD Wedge' : 'Flat Wedge'}
        </button>
        <button
          type="button"
          onClick={() => onSetCurvedCompensation(!curvedCompensationOn)}
          className={`py-2 px-2 rounded-lg border font-bold cursor-pointer ${
            curvedCompensationOn ? 'bg-sky-500 text-slate-950 border-sky-300' : 'bg-slate-900 text-slate-300 border-slate-800'
          }`}
        >
          OD/ID Comp {curvedCompensationOn ? 'ON' : 'OFF'}
        </button>
      </div>

      {specimenGeometry === 'curved' && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5">
          <span className="text-slate-300">{isAr ? 'اختر القطر القياسي:' : 'Select Curved Pipe OD:'}</span>
          <div className="flex gap-1.5">
            {[114, 219, 324].map((od) => (
              <button
                key={od}
                type="button"
                onClick={() => onChangePipeOdMm(od)}
                className={`px-2.5 py-1 rounded border font-bold cursor-pointer ${
                  pipeOdMm === od ? 'bg-cyan-500 text-slate-950 border-cyan-300' : 'bg-slate-950 text-slate-300 border-slate-700'
                }`}
              >
                Ø{od}mm
              </button>
            ))}
          </div>
        </div>
      )}

      {calMetrics.warningEn && (
        <div className="rounded-lg border border-rose-500/45 bg-rose-950/35 px-3 py-2 text-[11px] text-rose-200 font-sans">
          {isAr ? calMetrics.warningAr : calMetrics.warningEn}
        </div>
      )}

      {/* 5 Touch Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {[
          { id: 'w', done: calWedgeDone, run: onRunWedgeCal, ar: '1. تأخير الويدج (IIW R100)', en: '1. Wedge Delay (IIW R100)' },
          { id: 'v', done: calVelDone, run: onRunVelCal, ar: '2. سرعة الصوت (3240 m/s)', en: '2. Material Velocity' },
          { id: 'a', done: calAcgDone, run: onRunAcgCal, ar: '3. موازنة الزوايا ACG', en: '3. ACG Angle Balance' },
          { id: 't', done: isTcgCalibrated, run: onRunTcgCal, ar: '4. منحنى TCG ثلاثي النقاط', en: '4. 3-Pt Auto-TCG Curve' },
          { id: 'e', done: calEncoderDone, run: onRunEncoderCal, ar: '5. معايرة عجلة Encoder 100mm', en: '5. Wheel Encoder 100mm' },
        ].map((st) => (
          <button
            key={st.id}
            type="button"
            onClick={st.run}
            className={`p-2.5 rounded-xl border text-start cursor-pointer flex items-center justify-between gap-2 ${
              st.done ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-amber-400/50'
            }`}
          >
            <span className="font-bold">{isAr ? st.ar : st.en}</span>
            <CheckCircle2
              className={`w-4 h-4 shrink-0 ${st.done ? 'text-emerald-400' : 'text-slate-600'}`}
              aria-hidden="true"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

/* ============================================================================
   IN-SCREEN .OPD DATA SNAPSHOTS & HARDWARE PORT TELEMETRY PANEL
   ============================================================================ */
export interface SavedOpdCapture {
  id: string;
  timestamp: string;
  tech: string;
  flawLabel: string;
  gainDb: number;
  angleDeg: number;
  thicknessMm: number;
  verdict: 'ACCEPT' | 'REJECT';
}

export interface TouchOpdFilesPanelProps {
  language: Language;
  captures: SavedOpdCapture[];
  onCaptureNow: () => void;
  probeLabel: string;
  encoderYmm: number;
  couplantApplied: boolean;
  onToggleCouplant: () => void;
  selectedCode: InspectionCodeId;
  onSelectCode: (c: InspectionCodeId) => void;
  traineeVerdict: 'ACCEPT' | 'REJECT';
  onChangeVerdict: (v: 'ACCEPT' | 'REJECT') => void;
  onLogResult: () => void;
  waveMode: UltrasonicWaveMode;
  onChangeWaveMode: (w: UltrasonicWaveMode) => void;
}

export const OmniScanX4TouchOpdPanel: React.FC<TouchOpdFilesPanelProps> = ({
  language,
  captures,
  onCaptureNow,
  probeLabel,
  encoderYmm,
  couplantApplied,
  onToggleCouplant,
  selectedCode,
  onSelectCode,
  traineeVerdict,
  onChangeVerdict,
  onLogResult,
  waveMode,
  onChangeWaveMode,
}) => {
  const isAr = language === 'ar';
  return (
    <div data-testid="x4-screen-opd-files-panel" className="space-y-3 font-mono text-xs">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Hardware Port & Transducer Coupling */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/90 space-y-2">
          <div className="text-cyan-300 font-bold flex items-center gap-1.5">
            <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'منافذ الجهاز والحالة الفيزيائية' : 'OmniScan X4 Ports & Transducers'}</span>
          </div>
          <div className="space-y-1 text-[11px] text-slate-300 tabular-nums">
            <div className="flex justify-between border-b border-slate-800 pb-1">
              <span>PAUT 128-CH:</span>
              <span className="text-amber-300 font-bold">{probeLabel}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800 pb-1">
              <span>UT1/UT2 LEMO:</span>
              <span className="text-sky-300 font-bold">{waveMode === 'longitudinal' ? 'L-WAVE TOFD' : 'S-WAVE ACTIVE'}</span>
            </div>
            <div className="flex justify-between">
              <span>ENC-1 DIN-17:</span>
              <span className="text-emerald-300 font-bold">12.0 tick/mm · Y={encoderYmm}mm</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <button
              type="button"
              onClick={onToggleCouplant}
              className={`py-1.5 px-2 rounded-lg border font-bold cursor-pointer flex items-center justify-center gap-1 ${
                couplantApplied ? 'bg-sky-500 text-slate-950 border-sky-300' : 'bg-rose-950/50 text-rose-200 border-rose-500/40'
              }`}
            >
              <Droplets className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{couplantApplied ? (isAr ? 'كابلنت نشط ✓' : 'Couplant ON') : isAr ? 'بدون كابلنت!' : 'Dry'}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeWaveMode(waveMode === 'shear' ? 'longitudinal' : 'shear')}
              className="py-1.5 px-2 rounded-lg border border-slate-700 bg-slate-950 text-cyan-300 font-bold cursor-pointer flex items-center justify-center gap-1"
            >
              <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{waveMode === 'shear' ? 'Shear S' : 'Long L'}</span>
            </button>
          </div>
        </div>

        {/* Code Verdict & Quick .OPD Save */}
        <div className="p-3 rounded-xl border border-slate-800 bg-slate-900/90 space-y-2">
          <div className="text-amber-300 font-bold flex items-center gap-1.5">
            <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'قرار الكود وحفظ ملف .OPD' : 'Inspection Verdict & .OPD Capture'}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {(['asme_viii', 'api_1104', 'aws_d1_1'] as InspectionCodeId[]).map((cid) => (
              <button
                key={cid}
                type="button"
                onClick={() => onSelectCode(cid)}
                className={`px-2 py-1 rounded border text-[10px] font-bold cursor-pointer ${
                  selectedCode === cid ? 'bg-amber-500 text-slate-950 border-amber-300' : 'bg-slate-950 text-slate-300 border-slate-800'
                }`}
              >
                {cid.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {(['ACCEPT', 'REJECT'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onChangeVerdict(v)}
                className={`py-1.5 rounded border font-black cursor-pointer ${
                  traineeVerdict === v
                    ? v === 'REJECT'
                      ? 'bg-rose-500 text-white border-rose-300'
                      : 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-950 text-slate-300 border-slate-800'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              data-testid="x4-screen-capture-opd-btn"
              onClick={onCaptureNow}
              className="py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black cursor-pointer flex items-center justify-center gap-1"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'حفظ .OPD' : 'Save .OPD'}</span>
            </button>
            <button
              type="button"
              onClick={onLogResult}
              className="py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black cursor-pointer flex items-center justify-center gap-1"
            >
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'تسجيل النتيجة' : 'Log Grade'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Saved .OPD File Log */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/75 p-3 space-y-2">
        <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
          <span>{isAr ? 'ملفات الفحص المسجلة بالذاكرة (.OPD):' : 'Stored .OPD Scan Archives:'}</span>
          <span className="text-cyan-300 tabular-nums">{captures.length} Files</span>
        </div>
        {captures.length === 0 ? (
          <div className="text-[11px] text-slate-500 py-2">
            {isAr ? 'اضغط "حفظ .OPD" أو زر SAVE لالتقاط لقطة مسح.' : 'Tap "Save .OPD" or hardware SAVE to archive scan captures.'}
          </div>
        ) : (
          <div className="space-y-1.5">
            {captures.map((cap) => (
              <div
                key={cap.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-[11px] tabular-nums"
              >
                <span className="text-cyan-300 font-bold">{cap.id}</span>
                <span className="text-slate-300">{cap.tech} · {cap.flawLabel}</span>
                <span className="text-amber-300">{cap.gainDb.toFixed(1)}dB · {cap.angleDeg}° · T={cap.thicknessMm}mm</span>
                <span className={cap.verdict === 'REJECT' ? 'text-rose-400 font-black' : 'text-emerald-400 font-black'}>
                  {cap.verdict}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
