import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Camera,
  Clock,
  Download,
  Eye,
  Layers,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Scan,
  Sparkles,
  Video,
  VideoOff,
} from 'lucide-react';
import type { Language } from '../../types';
import {
  BookSpatialLiveContext,
  buildBook7dMatrix,
  getBook4dActivePhase,
  getBookSpatialConfig,
} from '../../data/bookSimulatorsSpatialEngine';
import {
  BookSimulatorSpatialThreeScene,
  SpatialBackdropMode,
  SpatialCameraPreset,
} from './BookSimulatorSpatialThreeScene';

export type SpatialPanelMode = '3d' | '4d' | '7d' | 'ar';

export interface BookSimulatorSpatialAr4d7dPanelProps {
  experimentId: string;
  language: Language;
  liveContext?: BookSpatialLiveContext;
  initialMode?: SpatialPanelMode;
}

const DIM_BADGE_COLORS: Record<string, string> = {
  sky: 'border-sky-500/40 bg-sky-500/10 text-sky-300',
  indigo: 'border-indigo-500/40 bg-indigo-500/10 text-indigo-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
};

const PIN_TONE_CLASSES: Record<string, string> = {
  amber: 'border-amber-400 bg-amber-500/90 text-slate-950',
  cyan: 'border-cyan-300 bg-cyan-400/90 text-slate-950',
  emerald: 'border-emerald-300 bg-emerald-400/90 text-slate-950',
  rose: 'border-rose-300 bg-rose-500/90 text-white',
};

export const BookSimulatorSpatialAr4d7dPanel: React.FC<BookSimulatorSpatialAr4d7dPanelProps> = ({
  experimentId,
  language,
  liveContext = {},
  initialMode = '3d',
}) => {
  const isAr = language === 'ar';
  const config = useMemo(() => getBookSpatialConfig(experimentId), [experimentId]);

  const [mode, setMode] = useState<SpatialPanelMode>(initialMode);
  const [timeProgress01, setTimeProgress01] = useState<number>(0.45);
  const [isPlaying4d, setIsPlaying4d] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.5 | 1 | 2>(1);
  const [cutawayPct, setCutawayPct] = useState<number>(40);
  const [cameraPreset, setCameraPreset] = useState<SpatialCameraPreset>('iso');

  // AR Controls & Live MediaStream Camera State
  const [backdropMode, setBackdropMode] = useState<SpatialBackdropMode>('studio3d');
  const [arScalePct, setArScalePct] = useState<number>(100);
  const [arRotationDeg, setArRotationDeg] = useState<number>(0);
  const [activePinId, setActivePinId] = useState<string>(config.arPins[0].id);
  const [selectedDim7d, setSelectedDim7d] = useState<'1D' | '2D' | '3D' | '4D' | '5D' | '6D' | '7D'>('4D');
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [snapshotStatus, setSnapshotStatus] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Reset active AR pin and phase cleanly when switching pages/experiments
  useEffect(() => {
    setActivePinId(config.arPins[0].id);
    setSnapshotStatus(null);
  }, [config]);

  // 4D Timeline playback timer
  useEffect(() => {
    if (!isPlaying4d) return;
    const id = window.setInterval(() => {
      setTimeProgress01((prev) => {
        const next = prev + 0.025 * playbackSpeed;
        return next > 1 ? 0 : Number(next.toFixed(3));
      });
    }, 140);
    return () => window.clearInterval(id);
  }, [isPlaying4d, playbackSpeed]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => stopCamera, [stopCamera]);

  const startCamera = useCallback(async () => {
    setCameraError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setCameraError(
        isAr
          ? 'الكاميرا غير متاحة في هذا المتصفح — تم تفعيل بيئة الواقع المعزز الافتراضية.'
          : 'Live camera unavailable in this browser — using virtual AR calibration backdrop.'
      );
      setBackdropMode('pipe');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        void videoRef.current.play?.().catch(() => {});
      }
      setCameraActive(true);
      setBackdropMode('camera');
    } catch {
      setCameraError(
        isAr
          ? 'تعذر الوصول للكاميرا أو تم رفض الإذن — جرب معايرة الموقع الافتراضية.'
          : 'Camera permission denied or unavailable — switched to virtual site AR backdrop.'
      );
      setBackdropMode('pipe');
    }
  }, [isAr]);

  const handleSelectMode = (next: SpatialPanelMode) => {
    setMode(next);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (next === '4d' && !isPlaying4d && !prefersReducedMotion) {
      setIsPlaying4d(true);
    }
    if (next === 'ar' && backdropMode === 'studio3d' && !cameraActive) {
      setBackdropMode('pipe');
    } else if (next !== 'ar' && backdropMode === 'camera' && !cameraActive) {
      setBackdropMode('studio3d');
    }
  };

  const handleCaptureSnapshot = () => {
    try {
      const canvas = webglCanvasRef.current;
      if (canvas && typeof canvas.toDataURL === 'function') {
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `insco-${config.id}-${mode}.png`;
        link.click();
        setSnapshotStatus(isAr ? 'تم حفظ لقطة AR/3D بنجاح' : 'AR/3D Snapshot saved');
      } else {
        setSnapshotStatus(isAr ? 'تم التقاط بيانات التوأم الرقمي' : 'Spatial snapshot recorded');
      }
    } catch {
      setSnapshotStatus(isAr ? 'تم تسجيل حالة المحاكي' : 'Simulator state captured');
    }
  };

  const activePhase = useMemo(
    () => getBook4dActivePhase(config, timeProgress01),
    [config, timeProgress01]
  );

  const matrix7d = useMemo(
    () => buildBook7dMatrix(experimentId, timeProgress01, liveContext),
    [experimentId, timeProgress01, liveContext]
  );

  const activePin = useMemo(
    () => config.arPins.find((p) => p.id === activePinId) || config.arPins[0],
    [config.arPins, activePinId]
  );

  const backdropStyle = useMemo(() => {
    if (backdropMode === 'pipe') {
      return {
        backgroundImage:
          'linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(30,41,59,0.85) 45%, rgba(12,74,110,0.65) 100%)',
      };
    }
    if (backdropMode === 'field') {
      return {
        backgroundImage:
          'radial-gradient(circle at 30% 25%, rgba(245,158,11,0.18), transparent 55%), linear-gradient(180deg, #0b1120 0%, #1e293b 65%, #090d16 100%)',
      };
    }
    return {
      backgroundColor: '#050816',
    };
  }, [backdropMode]);

  return (
    <section
      data-testid={`book-spatial-ar-4d-7d-${config.id}`}
      className="mt-6 rounded-2xl border-2 border-cyan-500/35 bg-[#06091b] p-4 sm:p-5 space-y-4 shadow-xl"
      dir={isAr ? 'rtl' : 'ltr'}
      aria-label={
        isAr
          ? 'محرك الواقع المعزز والنمذجة ثلاثية ورباعية وسباعية الأبعاد'
          : '3D, 4D, 7D & Augmented Reality Engine'
      }
    >
      {/* Dimensional Mode Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b244e] pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="rounded-xl border border-cyan-400/40 bg-cyan-500/15 p-2 text-cyan-300">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 block">
              {isAr
                ? `مختبر الأبعاد المتقدمة · ${config.disciplineCode} · ${config.governingStandard}`
                : `Multi-Dimensional Twin · ${config.disciplineCode} · ${config.governingStandard}`}
            </span>
            <h5 className="text-xs sm:text-sm font-black text-white">
              {isAr
                ? 'عرض 3D الفراغي، الزمني 4D، مصفوفة 7D، والواقع المعزز AR'
                : '3D Spatial Cutaway, 4D Timeline, 7D Digital Twin & AR Overlay'}
            </h5>
          </div>
        </div>

        {/* Mode Switcher Grid (bounded, wrapping, zero whitespace-nowrap) */}
        <div
          role="tablist"
          aria-label={isAr ? 'أبعاد المحاكاة' : 'Simulation dimensions'}
          className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 min-w-0"
        >
          {(
            [
              {
                id: '3d',
                icon: Box,
                ar: '3D مجسم فراغي',
                en: '3D Spatial',
              },
              {
                id: '4d',
                icon: Clock,
                ar: '4D محاكاة زمنية',
                en: '4D Timeline',
              },
              {
                id: '7d',
                icon: Layers,
                ar: '7D توأم رقمي',
                en: '7D Matrix',
              },
              {
                id: 'ar',
                icon: Scan,
                ar: 'AR واقع معزز',
                en: 'AR Camera',
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const selected = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                data-testid={`spatial-tab-${tab.id}`}
                onClick={() => handleSelectMode(tab.id)}
                className={`flex min-w-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2 text-[11px] font-bold transition cursor-pointer ${
                  selected
                    ? 'border-cyan-400 bg-cyan-400 text-slate-950 shadow-md'
                    : 'border-[#263166] bg-[#0c112d] text-slate-200 hover:border-cyan-400/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="leading-tight break-words">{isAr ? tab.ar : tab.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive 3D / 4D / AR Viewport (always active when in 3d, 4d, or ar modes) */}
      {mode !== '7d' && (
        <div className="space-y-3">
          <div
            className="relative rounded-2xl border border-[#243066] overflow-hidden min-h-[270px] sm:min-h-[320px]"
            style={backdropStyle}
          >
            {/* Live Camera Feed Layer in AR mode */}
            {mode === 'ar' && (
              <video
                ref={videoRef}
                playsInline
                muted
                aria-label={isAr ? 'بث الكاميرا الحية للواقع المعزز' : 'AR live camera feed'}
                className={`absolute inset-0 w-full h-full object-cover ${
                  cameraActive && backdropMode === 'camera' ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            )}

            {/* AR Calibration Crosshair Grid when AR Mode is active */}
            {mode === 'ar' && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 border-2 border-dashed border-cyan-400/30 m-3 rounded-xl"
              />
            )}

            {/* Interactive Three.js WebGL / SVG Fallback Layer */}
            <div className="relative z-10 w-full h-[270px] sm:h-[320px]">
              <BookSimulatorSpatialThreeScene
                language={language}
                config={config}
                timeProgress01={timeProgress01}
                cutawayPct={cutawayPct}
                cameraPreset={cameraPreset}
                backdropMode={mode === 'ar' ? backdropMode : 'studio3d'}
                arScalePct={arScalePct}
                arRotationDeg={arRotationDeg}
                liveContext={liveContext}
                onCanvasReady={(canvas) => {
                  webglCanvasRef.current = canvas;
                }}
              />
            </div>

            {/* Interactive AR Callout Pins Overlay (AR Mode) */}
            {mode === 'ar' && (
              <div className="absolute inset-0 z-20 pointer-events-none">
                {config.arPins.map((pin) => {
                  const isSelected = pin.id === activePin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      data-testid={`ar-pin-${pin.id}`}
                      onClick={() => setActivePinId(pin.id)}
                      style={{ left: `${pin.normX}%`, top: `${pin.normY}%` }}
                      className={`pointer-events-auto -translate-x-1/2 -translate-y-1/2 absolute inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-black shadow-lg cursor-pointer transition ${
                        PIN_TONE_CLASSES[pin.tone]
                      } ${isSelected ? 'ring-2 ring-white scale-105' : 'opacity-85 hover:opacity-100'}`}
                    >
                      <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{isAr ? pin.labelAr : pin.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Solid Top-Left / Bottom Bar Controls (no backdrop-blur over WebGL) */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 bg-[#070b1e] border-t border-[#1e2758] px-3 py-2 text-[11px]">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono font-bold text-amber-300">
                  {isAr ? activePhase.labelAr : activePhase.labelEn}
                </span>
                <span className="text-slate-400">|</span>
                <span className="text-slate-300">
                  {liveContext.primaryMetric || (isAr ? config.phenomenonAr : config.phenomenonEn)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCaptureSnapshot}
                data-testid="spatial-snapshot-btn"
                className="inline-flex min-w-0 items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/25 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'حفظ لقطة' : 'Snapshot'}</span>
              </button>
            </div>
          </div>

          {snapshotStatus && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-bold text-emerald-300">
              {snapshotStatus}
            </div>
          )}

          {/* Mode-Specific Control Deck */}
          {mode === '3d' && (
            <div
              data-testid="spatial-3d-controls"
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs"
            >
              <div className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-2">
                <span className="font-bold text-slate-200 flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-cyan-300 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'زاوية الكاميرا الفراغية' : '3D Camera Preset'}</span>
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: 'iso', ar: 'أيزومتري', en: 'Iso' },
                      { id: 'section', ar: 'قطاعي', en: 'Section' },
                      { id: 'top', ar: 'علوي', en: 'Top' },
                    ] as const
                  ).map((cam) => (
                    <button
                      key={cam.id}
                      type="button"
                      onClick={() => setCameraPreset(cam.id)}
                      className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold cursor-pointer ${
                        cameraPreset === cam.id
                          ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                          : 'border-[#252f63] bg-[#090d22] text-slate-300'
                      }`}
                    >
                      {isAr ? cam.ar : cam.en}
                    </button>
                  ))}
                </div>
              </div>

              <label className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-1.5 block">
                <div className="flex justify-between text-slate-200">
                  <span className="font-bold">
                    {isAr ? 'القطع الداخلي X-Ray / تفكيك المجسم' : 'Internal Cutaway / Explode'}
                  </span>
                  <span className="font-mono font-bold text-cyan-300">{cutawayPct}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={cutawayPct}
                  onChange={(e) => setCutawayPct(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
                <span className="text-[10px] text-slate-400 block">
                  {isAr ? config.specimenAr : config.specimenEn}
                </span>
              </label>

              <div className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-1">
                <span className="text-[10px] font-mono text-amber-300 block">
                  {isAr ? 'مكونات المجسم:' : 'Spatial Twin Components:'}
                </span>
                <p className="text-[11px] text-slate-200 leading-relaxed">
                  <strong className="text-cyan-300">{isAr ? 'المستشعر:' : 'Sensor:'}</strong>{' '}
                  {isAr ? config.sensorAr : config.sensorEn}
                </p>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {isAr ? config.phenomenonAr : config.phenomenonEn}
                </p>
              </div>
            </div>
          )}

          {mode === '4d' && (
            <div data-testid="spatial-4d-controls" className="space-y-3 text-xs">
              <div className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      data-testid="spatial-4d-play-toggle"
                      onClick={() => setIsPlaying4d((p) => !p)}
                      className="inline-flex min-w-0 items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 font-black text-slate-950 hover:bg-amber-400 cursor-pointer"
                    >
                      {isPlaying4d ? (
                        <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isPlaying4d ? (isAr ? 'إيقاف' : 'Pause') : isAr ? 'تشغيل 4D' : 'Play 4D'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying4d(false);
                        setTimeProgress01(0);
                      }}
                      className="inline-flex min-w-0 items-center gap-1 rounded-lg border border-[#2a346d] bg-[#101638] px-2.5 py-1.5 font-bold text-slate-200 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'تصفير' : 'Reset'}</span>
                    </button>

                    <div className="flex items-center gap-1">
                      {([0.5, 1, 2] as const).map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setPlaybackSpeed(spd)}
                          className={`rounded-lg border px-2 py-1 text-[10px] font-mono font-bold cursor-pointer ${
                            playbackSpeed === spd
                              ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                              : 'border-[#252f63] bg-[#090d22] text-slate-400'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>
                  </div>

                  <span className="font-mono font-bold text-amber-300">
                    T = {Math.round(timeProgress01 * 100)}% · {isAr ? activePhase.labelAr : activePhase.labelEn}
                  </span>
                </div>

                <label className="block space-y-1">
                  <span className="sr-only">
                    {isAr ? 'مؤشر الزمن رباعي الأبعاد' : '4D Timeline Progress Scrubber'}
                  </span>
                  <input
                    type="range"
                    data-testid="spatial-4d-scrubber"
                    min={0}
                    max={100}
                    step={1}
                    value={Math.round(timeProgress01 * 100)}
                    onChange={(e) => {
                      setIsPlaying4d(false);
                      setTimeProgress01(Number(e.target.value) / 100);
                    }}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </label>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                  {config.phases4d.map((phase, idx) => {
                    const isCurrent = phase.labelEn === activePhase.labelEn;
                    return (
                      <button
                        key={phase.labelEn}
                        type="button"
                        data-testid={`spatial-4d-phase-${idx}`}
                        onClick={() => {
                          setIsPlaying4d(false);
                          setTimeProgress01(phase.progress01);
                        }}
                        className={`rounded-xl border p-2.5 text-start cursor-pointer transition ${
                          isCurrent
                            ? 'border-amber-400 bg-amber-500/15 text-white'
                            : 'border-[#222c60] bg-[#080d22] text-slate-300 hover:border-amber-400/40'
                        }`}
                      >
                        <div className="text-[10px] font-mono text-amber-300 font-bold">
                          {Math.round(phase.progress01 * 100)}%
                        </div>
                        <div className="font-bold text-[11px] leading-snug mt-0.5">
                          {isAr ? phase.labelAr : phase.labelEn}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                          {isAr ? phase.detailAr : phase.detailEn}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {mode === 'ar' && (
            <div data-testid="spatial-ar-controls" className="space-y-3 text-xs">
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-2">
                  <span className="font-bold text-slate-200 flex items-center gap-1.5">
                    <Camera className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'كاميرا الواقع المعزز' : 'Live AR Camera'}</span>
                  </span>
                  <button
                    type="button"
                    data-testid="spatial-ar-camera-toggle"
                    onClick={() => {
                      if (cameraActive) stopCamera();
                      else void startCamera();
                    }}
                    className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 font-bold cursor-pointer ${
                      cameraActive
                        ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                        : 'border-emerald-400/60 bg-emerald-500/20 text-emerald-200'
                    }`}
                  >
                    {cameraActive ? (
                      <VideoOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {cameraActive
                        ? isAr
                          ? 'إيقاف الكاميرا'
                          : 'Stop Camera'
                        : isAr
                        ? 'تشغيل كاميرا الموقع'
                        : 'Start Live Camera'}
                    </span>
                  </button>
                </div>

                <div className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-2">
                  <span className="font-bold text-slate-200 block">
                    {isAr ? 'بيئة المعايرة الخلفية' : 'Calibration Backdrop'}
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        { id: 'pipe', ar: 'موقع أنابيب', en: 'Pipe' },
                        { id: 'field', ar: 'حقل صناعي', en: 'Field' },
                        { id: 'studio3d', ar: 'استوديو', en: 'Studio' },
                      ] as const
                    ).map((bg) => (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => setBackdropMode(bg.id)}
                        className={`rounded-lg border px-1.5 py-1.5 text-[10px] font-bold cursor-pointer ${
                          backdropMode === bg.id
                            ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                            : 'border-[#252f63] bg-[#090d22] text-slate-300'
                        }`}
                      >
                        {isAr ? bg.ar : bg.en}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-1.5 block">
                  <div className="flex justify-between text-slate-200">
                    <span className="font-bold">{isAr ? 'مقياس المجسم AR' : 'AR Hologram Scale'}</span>
                    <span className="font-mono text-cyan-300 font-bold">{arScalePct}%</span>
                  </div>
                  <input
                    type="range"
                    min={65}
                    max={145}
                    step={5}
                    value={arScalePct}
                    onChange={(e) => setArScalePct(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </label>

                <label className="rounded-xl border border-[#1e2758] bg-[#0b1029] p-3 space-y-1.5 block">
                  <div className="flex justify-between text-slate-200">
                    <span className="font-bold">{isAr ? 'تدوير التوجيه (Yaw)' : 'AR Orientation Yaw'}</span>
                    <span className="font-mono text-amber-300 font-bold">{arRotationDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min={-180}
                    max={180}
                    step={5}
                    value={arRotationDeg}
                    onChange={(e) => setArRotationDeg(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </label>
              </div>

              {cameraError && (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                  {cameraError}
                </div>
              )}

              <div className="rounded-xl border border-cyan-500/30 bg-[#0b1029] p-3 flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-cyan-300 uppercase block">
                    {isAr ? 'نقطة التثبيت المختارة بالواقع المعزز:' : 'Selected AR Calibration Anchor:'}
                  </span>
                  <strong className="text-white block">
                    {isAr ? activePin.labelAr : activePin.labelEn}
                  </strong>
                  <span className="text-[11px] text-slate-300 block">
                    {isAr ? activePhase.detailAr : activePhase.detailEn}
                  </span>
                </div>
                <span className="font-mono text-[11px] rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-2.5 py-1 text-cyan-200">
                  X:{activePin.normX}% · Y:{activePin.normY}% · Cut:{cutawayPct}%
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 7D Digital Twin & Lifecycle Matrix View */}
      {mode === '7d' && (
        <div data-testid="spatial-7d-matrix" className="space-y-3">
          {/* Synchronized 7D Temporal Playback & Formula Strip */}
          <div className="rounded-xl border border-[#222c60] bg-[#0b1029] p-3 flex flex-wrap items-center justify-between gap-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="spatial-7d-play-toggle"
                onClick={() => setIsPlaying4d((prev) => !prev)}
                className="inline-flex min-w-0 items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 font-black text-slate-950 hover:bg-amber-400 cursor-pointer"
              >
                {isPlaying4d ? (
                  <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {isPlaying4d
                    ? isAr
                      ? 'إيقاف 4D'
                      : 'Pause 4D'
                    : isAr
                    ? 'تشغيل التوأم 4D↔7D'
                    : 'Play 4D↔7D'}
                </span>
              </button>
              <div className="flex flex-wrap items-center gap-1">
                {config.phases4d.map((phase, idx) => {
                  const isCurrent = phase.labelEn === activePhase.labelEn;
                  return (
                    <button
                      key={phase.labelEn}
                      type="button"
                      onClick={() => {
                        setIsPlaying4d(false);
                        setTimeProgress01(phase.progress01);
                      }}
                      className={`rounded-lg border px-2 py-1 text-[10px] font-bold cursor-pointer transition ${
                        isCurrent
                          ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                          : 'border-[#252f63] bg-[#090d22] text-slate-400 hover:border-amber-400/40'
                      }`}
                    >
                      P{idx + 1}: {Math.round(phase.progress01 * 100)}%
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] text-cyan-300 break-all">
                {config.physicsFormula}
              </span>
              <span className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                T = {Math.round(timeProgress01 * 100)}%
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 text-xs">
            {matrix7d.map((card, idx) => {
              const isSelected = selectedDim7d === card.dim;
              const fillPct =
                card.dim === '4D'
                  ? Math.max(8, Math.round(timeProgress01 * 100))
                  : Math.min(100, Math.max(18, Math.round(35 + idx * 9 + timeProgress01 * 20)));
              return (
                <button
                  key={card.dim}
                  type="button"
                  data-testid={`spatial-7d-card-${card.dim}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedDim7d(card.dim)}
                  className={`rounded-xl border p-3.5 space-y-2 text-start cursor-pointer transition ${
                    DIM_BADGE_COLORS[card.tone]
                  } ${
                    isSelected
                      ? 'ring-2 ring-white/80 shadow-lg scale-[1.01]'
                      : 'opacity-90 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span className="font-mono font-black text-sm">{card.dim}</span>
                    <span className="rounded border border-current/30 bg-black/25 px-2 py-0.5 font-mono text-[10px] font-bold">
                      {card.metricValue}
                    </span>
                  </div>
                  <h6 className="font-black text-white text-xs leading-snug">
                    {isAr ? card.titleAr : card.titleEn}
                  </h6>
                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    {isAr ? card.summaryAr : card.summaryEn}
                  </p>
                  <div className="h-1.5 w-full rounded-full bg-black/35 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-current transition-all duration-200"
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Selected Dimension Focus Inspector + Live Twin SVG */}
          {(() => {
            const focusedCard =
              matrix7d.find((c) => c.dim === selectedDim7d) || matrix7d[3] || matrix7d[0];
            const progressX = 24 + timeProgress01 * 212;
            const pulseY =
              52 - Math.sin(timeProgress01 * Math.PI) * 24 - (cutawayPct / 100) * 6;
            return (
              <div
                data-testid="spatial-7d-inspector"
                className="rounded-xl border border-cyan-500/35 bg-[#090e26] p-3.5 grid md:grid-cols-12 gap-3 items-center text-xs"
              >
                <div className="md:col-span-7 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-cyan-400/50 bg-cyan-500/15 px-2 py-0.5 font-mono text-[11px] font-black text-cyan-200">
                      {focusedCard.dim} · {isAr ? focusedCard.titleAr : focusedCard.titleEn}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-amber-300">
                      {focusedCard.metricValue}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-200 leading-relaxed">
                    {isAr ? focusedCard.summaryAr : focusedCard.summaryEn}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">
                    {isAr ? activePhase.detailAr : activePhase.detailEn}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleSelectMode('3d')}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-[10px] font-bold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                    >
                      {isAr ? 'معاينة المجسم 3D' : 'Inspect in 3D'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectMode('4d')}
                      className="rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[10px] font-bold text-amber-200 hover:bg-amber-500/25 cursor-pointer"
                    >
                      {isAr ? 'فتح المنحنى الزمني 4D' : 'Open 4D Timeline'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectMode('ar')}
                      className="rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-200 hover:bg-emerald-500/25 cursor-pointer"
                    >
                      {isAr ? 'إسقاط الواقع المعزز AR' : 'Launch AR Twin'}
                    </button>
                  </div>
                </div>

                {/* Live Synchronized 7D↔4D Telemetry Curve */}
                <div className="md:col-span-5 rounded-xl border border-[#1f295c] bg-[#060919] p-2">
                  <svg
                    viewBox="0 0 260 76"
                    className="w-full h-20"
                    role="img"
                    aria-label={isAr ? 'منحنى التوأم الرقمي المتزامن' : 'Synchronized 7D digital twin telemetry curve'}
                  >
                    <defs>
                      <linearGradient id={`grad7d-${config.id}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={config.accentHex} stopOpacity="0.85" />
                        <stop offset="100%" stopColor={config.secondaryHex} stopOpacity="0.95" />
                      </linearGradient>
                    </defs>
                    <rect x="14" y="10" width="232" height="52" rx="8" fill="#0b112c" stroke="#1e293b" />
                    <line x1="24" y1="54" x2="236" y2="54" stroke="#334155" strokeWidth="1" />
                    <path
                      d="M 24 52 Q 82 18 130 28 T 236 44"
                      fill="none"
                      stroke={`url(#grad7d-${config.id})`}
                      strokeWidth="2.5"
                      className="sim-dash-flow"
                    />
                    <line
                      x1={progressX}
                      y1="14"
                      x2={progressX}
                      y2="58"
                      stroke="#fbbf24"
                      strokeDasharray="3 2"
                      strokeWidth="1.2"
                    />
                    <circle
                      cx={progressX}
                      cy={pulseY}
                      r="5"
                      fill={config.secondaryHex}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      className="sim-pulse-glow"
                    />
                    <text x="20" y="70" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                      {config.disciplineCode} · Cut:{cutawayPct}% · {activePhase.labelEn}
                    </text>
                  </svg>
                </div>
              </div>
            );
          })()}

          <div className="rounded-xl border border-[#222c60] bg-[#0b1029] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300">
              {isAr
                ? 'اسحب الزمن لتحديث البعد الرابع والبعد السابع مباشرة:'
                : 'Scrub 4D time phase to sync temporal & lifecycle projections:'}
            </span>
            <div className="flex items-center gap-2 min-w-[200px]">
              <input
                type="range"
                data-testid="spatial-7d-scrubber"
                aria-label={isAr ? 'ضبط زمن البعد الرابع' : 'Adjust 4D timeline'}
                min={0}
                max={100}
                step={1}
                value={Math.round(timeProgress01 * 100)}
                onChange={(e) => {
                  setIsPlaying4d(false);
                  setTimeProgress01(Number(e.target.value) / 100);
                }}
                className="flex-1 accent-amber-400 cursor-pointer"
              />
              <span className="font-mono font-bold text-amber-300">
                {Math.round(timeProgress01 * 100)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
