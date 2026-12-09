import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Eye,
  HelpCircle,
  Layers,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';
import {
  getDefectRootCauseProfile,
  RtDefectCausalStep,
  RtExplainerDefectId,
} from '../../../data/rtDefectRootCauseData';
import { RtDefectClassification } from '../../../data/rtSimulationData';

export interface RtInteractiveFilmExplainerProps {
  language: Language;
  defectId: RtDefectClassification | RtExplainerDefectId;
  defectTitle: string;
  codeSymbol: string;
  baseWeldDensityHd: number;
  wallThicknessMm: number;
  defectLengthMm: number;
  defectWidthMm: number;
  defectDepthMm?: number;
}

type ExplainerTab = 'why' | 'identify' | 'fix';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/**
 * Computes lateral density H&D profile across weld cross-section (-10 mm .. +10 mm)
 * so the student directly correlates steel thickness, flaw cavities, or high-Z tungsten
 * with the resulting film optical density curve.
 */
function computeLateralDensityAtNorm(
  normX: number, // -1 (left base) .. 0 (weld center) .. +1 (right base)
  baseWeldDensityHd: number,
  defectDeltaHd: number,
  defectLatNorm: number,
  crossSectionType: string
): { densityHd: number; effectiveSteelFactor: number } {
  const basePlateHd = baseWeldDensityHd + 0.24;
  // Normal weld reinforcement cap + root crown slightly thickens steel -> lowers density smoothly
  let profileHd = basePlateHd;
  let steelFactor = 1.0;

  if (Math.abs(normX) < 0.62) {
    const weldShape = Math.cos((normX / 0.62) * (Math.PI / 2));
    profileHd = basePlateHd - weldShape * 0.24;
    steelFactor = 1.0 + weldShape * 0.16;
  }

  // Root crown extra thickness right at center (unless missing)
  if (
    Math.abs(normX) < 0.16 &&
    crossSectionType !== 'ip_root' &&
    crossSectionType !== 'root_concavity' &&
    crossSectionType !== 'burn_through'
  ) {
    const rootShape = Math.cos((normX / 0.16) * (Math.PI / 2));
    profileHd -= rootShape * 0.08;
    steelFactor += rootShape * 0.05;
  }

  if (crossSectionType === 'sound_weld') {
    return {
      densityHd: Number(clamp(profileHd, 0.8, 4.6).toFixed(2)),
      effectiveSteelFactor: Number(steelFactor.toFixed(2)),
    };
  }

  // Defect density perturbation along cross-section width
  let flawWeight = 0;
  if (crossSectionType === 'slag_wagon') {
    // Two parallel peaks flanking root crown
    const dLeft = Math.abs(normX + 0.22);
    const dRight = Math.abs(normX - 0.22);
    flawWeight = Math.max(Math.exp(-(dLeft * dLeft) / 0.008), Math.exp(-(dRight * dRight) / 0.008));
  } else if (crossSectionType === 'hilo_offset') {
    // Abrupt step across center (left wall thicker/higher attenuation vs right wall thinner)
    if (normX < 0) {
      profileHd -= 0.18;
      steelFactor += 0.12;
    } else {
      profileHd += 0.22;
      steelFactor -= 0.12;
    }
    flawWeight = Math.exp(-(normX * normX) / 0.015) * 0.35;
  } else if (crossSectionType === 'root_concavity') {
    // Broad feathered Gaussian arch
    flawWeight = Math.exp(-(normX * normX) / 0.055);
  } else if (crossSectionType === 'ip_root') {
    // Steep top-hat profile with razor edges
    flawWeight = Math.abs(normX) <= 0.11 ? 1 : Math.exp(-Math.pow(Math.abs(normX) - 0.11, 2) / 0.0008);
  } else if (crossSectionType === 'burn_through') {
    // Intense central peak + bright surrounding slumped icicle dips
    const centerPit = Math.exp(-(normX * normX) / 0.012);
    const halo = Math.exp(-Math.pow(Math.abs(normX) - 0.24, 2) / 0.008);
    flawWeight = centerPit - halo * 0.38;
  } else {
    const dist = Math.abs(normX - defectLatNorm);
    const sigmaSq =
      crossSectionType.startsWith('crack') || crossSectionType === 'lof_bevel' ? 0.0045 : 0.014;
    flawWeight = Math.exp(-(dist * dist) / sigmaSq);
  }

  const finalHd = clamp(profileHd + defectDeltaHd * flawWeight, 0.75, 4.75);
  const deltaSteel = defectDeltaHd < 0 ? Math.abs(flawWeight) * 0.95 : -flawWeight * 0.28;
  return {
    densityHd: Number(finalHd.toFixed(2)),
    effectiveSteelFactor: Number(clamp(steelFactor + deltaSteel, 0.35, 2.2).toFixed(2)),
  };
}

export const RtInteractiveFilmExplainer: React.FC<RtInteractiveFilmExplainerProps> = ({
  language,
  defectId,
  defectTitle,
  codeSymbol,
  baseWeldDensityHd,
  wallThicknessMm,
  defectLengthMm,
  defectWidthMm,
  defectDepthMm = 1.5,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();

  const profile = useMemo(() => getDefectRootCauseProfile(defectId), [defectId]);

  const [activeTab, setActiveTab] = useState<ExplainerTab>('why');
  const [selectedStepIdx, setSelectedStepIdx] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return true;
  });
  const [beamPhase, setBeamPhase] = useState<number>(0.35);
  const [probeNormX, setProbeNormX] = useState<number>(profile.lateralOffsetNorm);
  const [autoSweepProbe, setAutoSweepProbe] = useState<boolean>(true);
  const [checkedPrevention, setCheckedPrevention] = useState<Record<number, boolean>>({});

  // Reset highlighted zone and default probe focus when defect changes
  useEffect(() => {
    setSelectedStepIdx(0);
    setProbeNormX(profile.lateralOffsetNorm);
    setCheckedPrevention({});
  }, [profile.id, profile.lateralOffsetNorm]);

  // Smooth RAF animation for photon beams & live cross-section scan probe
  useEffect(() => {
    if (
      !isAnimating ||
      typeof requestAnimationFrame !== 'function' ||
      typeof cancelAnimationFrame !== 'function'
    ) {
      return;
    }
    let rafId = 0;
    let lastTime = typeof performance !== 'undefined' ? performance.now() : Date.now();

    const tick = (now: number) => {
      const dt = Math.min(0.06, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      setBeamPhase((prev) => (prev + dt * 0.55) % 1);
      if (autoSweepProbe) {
        setProbeNormX(() => Math.sin((now / 1000) * 0.85) * 0.82);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isAnimating, autoSweepProbe]);

  // Precompute full 49-point lateral H&D density curve across cross-section
  const densityCurveData = useMemo(() => {
    const pts: Array<{ normX: number; densityHd: number; svgX: number; svgY: number }> = [];
    const svgLeft = 70;
    const svgRight = 570;
    const curveTop = 278;
    const curveBottom = 342;

    for (let i = 0; i <= 48; i += 1) {
      const normX = -1 + (i / 48) * 2;
      const { densityHd } = computeLateralDensityAtNorm(
        normX,
        baseWeldDensityHd,
        profile.typicalDeltaHd,
        profile.lateralOffsetNorm,
        profile.crossSectionType
      );
      const svgX = svgLeft + (i / 48) * (svgRight - svgLeft);
      // Higher optical density H&D -> peaks UPWARD for immediate visual clarity (+ΔD spike!)
      const clampedD = clamp(densityHd, 1.2, 4.2);
      const normY = (clampedD - 1.2) / 3.0;
      const svgY = curveBottom - normY * (curveBottom - curveTop);
      pts.push({ normX, densityHd, svgX, svgY });
    }
    return pts;
  }, [baseWeldDensityHd, profile]);

  const curvePathD = useMemo(() => {
    if (densityCurveData.length === 0) return '';
    return densityCurveData
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.svgX.toFixed(1)} ${p.svgY.toFixed(1)}`)
      .join(' ');
  }, [densityCurveData]);

  const curveAreaD = useMemo(() => {
    if (densityCurveData.length === 0) return '';
    const first = densityCurveData[0];
    const last = densityCurveData[densityCurveData.length - 1];
    return `${curvePathD} L ${last.svgX.toFixed(1)} 342 L ${first.svgX.toFixed(1)} 342 Z`;
  }, [curvePathD, densityCurveData]);

  // Live reading at current lateral scan probe position
  const probeMetrics = useMemo(
    () =>
      computeLateralDensityAtNorm(
        probeNormX,
        baseWeldDensityHd,
        profile.typicalDeltaHd,
        profile.lateralOffsetNorm,
        profile.crossSectionType
      ),
    [probeNormX, baseWeldDensityHd, profile]
  );

  const probeSvgX = 70 + ((probeNormX + 1) / 2) * 500;
  const probeYCurve =
    342 - ((clamp(probeMetrics.densityHd, 1.2, 4.2) - 1.2) / 3.0) * (342 - 278);

  const activeZoneHighlight: RtDefectCausalStep['zoneHighlight'] =
    profile.whyItHappenedSteps[selectedStepIdx]?.zoneHighlight ?? 'center';

  const cardBg = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-[#0b1124] border-slate-800 text-slate-100';
  const subBg = isLight
    ? 'bg-slate-50 border-slate-200 text-slate-800'
    : 'bg-[#070b18] border-slate-800/90 text-slate-200';
  const mutedText = isLight ? 'text-slate-600' : 'text-slate-400';

  const lateralOffsetMm = Number((probeNormX * 14).toFixed(1));
  const effSteelMm = Number((wallThicknessMm * probeMetrics.effectiveSteelFactor).toFixed(1));
  const deltaFromBase = Number((probeMetrics.densityHd - baseWeldDensityHd).toFixed(2));

  return (
    <section
      data-testid="rt-interactive-film-explainer"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`rounded-2xl border p-4 sm:p-6 space-y-5 shadow-xl ${cardBg}`}
    >
      {/* Header Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-700/20">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-cyan-500">
            <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'مختبر الفهم الفيزيائي وتفسير الأفلام بالأنيميشن'
                : 'Animated Film Physics & Root-Cause Explainer'}
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-500">{codeSymbol}</span>
          </div>
          <h3 className="text-base sm:text-lg font-black tracking-tight break-words">
            {isAr
              ? `كيف تكوّن عيب (${defectTitle}) ولماذا ظهر بهذا الشكل على الفيلم؟`
              : `How "${defectTitle}" Formed & Why It Projects This Way on Film`}
          </h3>
        </div>

        {/* Animation & Probe Sweep Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            data-testid="rt-explainer-anim-toggle"
            onClick={() => setIsAnimating((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
              isAnimating
                ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                : isLight
                ? 'bg-slate-100 text-slate-800 border-slate-300'
                : 'bg-slate-900 text-slate-200 border-slate-700'
            }`}
          >
            {isAnimating ? (
              <Pause className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isAnimating
                ? isAr
                  ? 'إيقاف الأنيميشن'
                  : 'Pause Animation'
                : isAr
                ? 'تشغيل أنيميشن الأشعة'
                : 'Play Photon Flow'}
            </span>
          </button>

          <button
            type="button"
            data-testid="rt-explainer-sweep-toggle"
            onClick={() => setAutoSweepProbe((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
              autoSweepProbe
                ? 'bg-amber-500/20 text-amber-500 border-amber-500/50'
                : isLight
                ? 'bg-slate-100 text-slate-700 border-slate-300'
                : 'bg-slate-900 text-slate-300 border-slate-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {autoSweepProbe
                ? isAr
                  ? 'مسح تلقائي للكثافة'
                  : 'Auto H&D Sweep ON'
                : isAr
                ? 'تحريك يدوي للمسبار'
                : 'Manual Probe'}
            </span>
          </button>
        </div>
      </div>

      {/* Main 2-Zone Workspace: Left Animated Cross-Section Stage (7 cols) + Right Practical Explainer Deck (5 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* ZONE 1: ANIMATED PHOTON BEAM -> WELD CROSS-SECTION -> FILM & H&D SCANLINE */}
        <div
          data-testid="rt-animated-physics-stage"
          className="xl:col-span-7 rounded-2xl border border-slate-800 bg-[#050914] p-3 sm:p-4 space-y-3 text-slate-100"
        >
          {/* Interactive Cross-Section SVG */}
          <svg
            viewBox="0 0 640 365"
            className="w-full h-auto block select-none rounded-xl bg-[#040711]"
            role="img"
            aria-label={
              isAr
                ? `رسم تفاعلي متحرك يوضح مرور الأشعة عبر ${defectTitle} وظهوره على الفيلم`
                : `Animated cross-section showing radiation beam penetrating ${defectTitle} onto film`
            }
          >
            <defs>
              <linearGradient id="rtCrossSteelPlate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
              <linearGradient id="rtCrossWeldBody" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#475569" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#475569" />
              </linearGradient>
              <linearGradient id="rtHdAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.03" />
              </linearGradient>
            </defs>

            {/* Layer Labels */}
            <text x="16" y="20" fill="#94a3b8" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              {isAr ? '1. مصدر الإشعاع' : '1. SOURCE'}
            </text>
            <text x="16" y="138" fill="#94a3b8" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              {isAr ? '2. مقطع اللحام' : '2. WELD JOINT'}
            </text>
            <text x="16" y="232" fill="#94a3b8" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              {isAr ? '3. الفيلم الحساس' : '3. X-RAY FILM'}
            </text>
            <text x="16" y="305" fill="#fbbf24" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
              H&amp;D
            </text>

            {/* Radiation Source Focal Spot & Cone */}
            <polygon
              points="320,24 68,218 572,218"
              fill="rgba(34, 211, 238, 0.06)"
              stroke="rgba(34, 211, 238, 0.25)"
              strokeDasharray="6 4"
            />
            <circle cx="320" cy="24" r="10" fill="#f59e0b" stroke="#fde68a" strokeWidth="2.5" />
            <text x="338" y="28" fill="#fde047" fontSize="11" fontFamily="monospace" fontWeight="bold">
              γ / X-Ray Focal Spot
            </text>

            {/* Animated Photon Rays Across 9 Cross-Section Lanes */}
            {[-0.85, -0.6, -0.35, -0.18, 0, 0.18, 0.35, 0.6, 0.85].map((laneNorm, idx) => {
              const targetX = 320 + laneNorm * 235;
              const startX = 320 + laneNorm * 14;
              const { densityHd } = computeLateralDensityAtNorm(
                laneNorm,
                baseWeldDensityHd,
                profile.typicalDeltaHd,
                profile.lateralOffsetNorm,
                profile.crossSectionType
              );
              const isHighBoost = densityHd > baseWeldDensityHd + 0.32;
              const isBlocked = profile.contrastPolarity === 'brighter_high_z' && Math.abs(laneNorm - profile.lateralOffsetNorm) < 0.15;

              const rayColor = isBlocked ? '#f8fafc' : isHighBoost ? '#fbbf24' : '#38bdf8';
              const phase = (beamPhase + idx * 0.11) % 1;
              const endY = isBlocked ? 152 : 216;
              const pulseX = startX + (targetX - startX) * phase;
              const pulseY = 26 + (endY - 26) * phase;

              return (
                <g key={laneNorm}>
                  <line
                    x1={startX}
                    y1={26}
                    x2={isBlocked ? startX + (targetX - startX) * 0.66 : targetX}
                    y2={endY}
                    stroke={rayColor}
                    strokeWidth={isHighBoost ? 2.1 : 1.1}
                    strokeOpacity={isBlocked ? 0.85 : isHighBoost ? 0.72 : 0.3}
                    strokeDasharray={isBlocked ? '3 3' : '5 5'}
                  />
                  {/* Moving Photon Wave Packet */}
                  <circle
                    cx={pulseX}
                    cy={pulseY}
                    r={isHighBoost ? 4 : isBlocked ? 3.5 : 2.6}
                    fill={rayColor}
                    opacity={isBlocked && phase > 0.78 ? 0.2 : 0.95}
                  />
                </g>
              );
            })}

            {/* Weld Cross-Section Plates & V-Bevel Joint */}
            {profile.crossSectionType === 'hilo_offset' ? (
              <g>
                {/* Left Pipe Wall slightly shifted higher (Hi) */}
                <polygon
                  points="70,104 285,104 316,174 70,174"
                  fill="url(#rtCrossSteelPlate)"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                {/* Right Pipe Wall shifted lower (Lo) creating internal root step */}
                <polygon
                  points="355,114 570,114 570,184 324,184"
                  fill="url(#rtCrossSteelPlate)"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
              </g>
            ) : (
              <g>
                {/* Left Base Metal */}
                <polygon
                  points="70,110 278,110 315,178 70,178"
                  fill="url(#rtCrossSteelPlate)"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
                {/* Right Base Metal */}
                <polygon
                  points="362,110 570,110 570,178 325,178"
                  fill="url(#rtCrossSteelPlate)"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />
              </g>
            )}

            {/* Weld Metal Body (Cap + Fill + Root Bead) */}
            <path
              d={
                profile.crossSectionType === 'root_concavity'
                  ? 'M 272 110 Q 320 92 368 110 L 326 178 Q 320 165 314 178 Z'
                  : 'M 272 110 Q 320 92 368 110 L 326 178 Q 320 189 314 178 Z'
              }
              fill="url(#rtCrossWeldBody)"
              stroke="#94a3b8"
              strokeWidth="1.4"
            />

            {/* Highlighted Causal Anatomy Zone Ring */}
            {activeZoneHighlight === 'root' && (
              <rect
                x="296"
                y="162"
                width="48"
                height="26"
                rx="8"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            )}
            {activeZoneHighlight === 'bevel' && (
              <line
                x1="278"
                y1="110"
                x2="315"
                y2="178"
                stroke="#f59e0b"
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.7"
              />
            )}
            {(activeZoneHighlight === 'cap' || activeZoneHighlight === 'arc_stop') && (
              <rect
                x="266"
                y="93"
                width="108"
                height="24"
                rx="8"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
            )}
            {activeZoneHighlight === 'haz' && (
              <rect
                x="245"
                y="108"
                width="28"
                height="70"
                rx="4"
                fill="rgba(245, 158, 11, 0.16)"
                stroke="#f59e0b"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            )}

            {/* Specific Cross-Section Defect Visualization Inside Weld */}
            {profile.crossSectionType === 'crack_longitudinal' && (
              <polyline
                points="320,122 316,138 323,153 318,171"
                fill="none"
                stroke="#ef4444"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {profile.crossSectionType === 'crack_transverse' && (
              <polyline
                points="344,112 340,136 346,158 341,177"
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.8"
              />
            )}
            {profile.crossSectionType === 'crack_crater' && (
              <g>
                <path d="M 304 108 Q 320 120 336 108" fill="#040711" stroke="#f59e0b" strokeWidth="1.5" />
                <polyline points="320,115 316,130 323,138" fill="none" stroke="#ef4444" strokeWidth="2.6" />
              </g>
            )}
            {profile.crossSectionType === 'ip_root' && (
              <g>
                <rect x="313" y="160" width="14" height="22" fill="#040711" stroke="#ef4444" strokeWidth="1.8" />
                <line x1="313" y1="160" x2="313" y2="182" stroke="#fca5a5" strokeWidth="2" />
                <line x1="327" y1="160" x2="327" y2="182" stroke="#fca5a5" strokeWidth="2" />
              </g>
            )}
            {profile.crossSectionType === 'lof_bevel' && (
              <line
                x1="283"
                y1="118"
                x2="309"
                y2="164"
                stroke="#ef4444"
                strokeWidth="4"
                strokeLinecap="round"
              />
            )}
            {profile.crossSectionType === 'slag_wagon' && (
              <g fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8">
                <polygon points="301,163 310,160 311,173 299,174" />
                <polygon points="330,160 339,163 341,174 329,173" />
              </g>
            )}
            {profile.crossSectionType === 'slag_iso' && (
              <polygon
                points="324,132 342,128 346,144 329,149 321,141"
                fill="#0f172a"
                stroke="#f59e0b"
                strokeWidth="2"
              />
            )}
            {(profile.crossSectionType === 'porosity_scattered' ||
              profile.crossSectionType === 'porosity_clustered') && (
              <g fill="#040711" stroke="#38bdf8" strokeWidth="1.6">
                <circle cx="305" cy="136" r="5" />
                <circle cx="322" cy="128" r="6" />
                <circle cx="315" cy="148" r="4.5" />
                {profile.crossSectionType === 'porosity_clustered' && (
                  <>
                    <circle cx="332" cy="139" r="4" />
                    <circle cx="310" cy="126" r="3.8" />
                  </>
                )}
              </g>
            )}
            {profile.crossSectionType === 'porosity_wormhole' && (
              <g fill="#040711" stroke="#38bdf8" strokeWidth="1.7">
                <path d="M 322 170 Q 326 146 334 126 Q 341 124 339 133 Q 332 152 328 172 Z" />
              </g>
            )}
            {profile.crossSectionType === 'porosity_hollow_bead' && (
              <ellipse cx="320" cy="175" rx="9" ry="5" fill="#040711" stroke="#38bdf8" strokeWidth="1.8" />
            )}
            {profile.crossSectionType === 'tungsten_high_z' && (
              <g>
                <polygon
                  points="320,132 332,140 326,152 315,147"
                  fill="#ffffff"
                  stroke="#38bdf8"
                  strokeWidth="2.4"
                />
                <text x="336" y="144" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  W (Z=74)
                </text>
              </g>
            )}
            {profile.crossSectionType === 'oxide_fold' && (
              <path
                d="M 298 135 Q 315 144 335 132"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.6"
                strokeDasharray="5 2"
              />
            )}
            {profile.crossSectionType === 'undercut_cap' && (
              <path d="M 262 110 Q 268 122 276 110 Z" fill="#040711" stroke="#ef4444" strokeWidth="1.8" />
            )}
            {profile.crossSectionType === 'undercut_root' && (
              <path d="M 300 178 Q 307 166 314 178 Z" fill="#040711" stroke="#ef4444" strokeWidth="1.8" />
            )}
            {profile.crossSectionType === 'root_concavity' && (
              <path d="M 312 178 Q 320 164 328 178" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
            )}
            {profile.crossSectionType === 'burn_through' && (
              <g>
                <path d="M 312 162 L 320 178 L 328 162" fill="#040711" stroke="#ef4444" strokeWidth="2" />
                <circle cx="308" cy="184" r="5" fill="#94a3b8" />
                <circle cx="332" cy="184" r="5" fill="#94a3b8" />
              </g>
            )}

            {/* Layer 3: Projected Radiographic Film Strip Right Under the Joint */}
            <rect x="70" y="218" width="500" height="22" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.3" />
            {/* Projected Greyscale Bands along the Film */}
            {densityCurveData.slice(0, -1).map((pt, idx) => {
              const next = densityCurveData[idx + 1];
              const lum = clamp(Math.round(235 * (1 - (pt.densityHd - 0.8) / 3.6)), 8, 250);
              return (
                <rect
                  key={idx}
                  x={pt.svgX}
                  y={220}
                  width={Math.max(2, next.svgX - pt.svgX + 0.6)}
                  height={18}
                  fill={`rgb(${lum}, ${lum}, ${lum})`}
                />
              );
            })}

            {/* Layer 4: Live H&D Optical Density Profile Curve */}
            <rect x="70" y="266" width="500" height="80" rx="6" fill="#060c1a" stroke="#1e293b" strokeWidth="1" />
            {/* Sound weld reference line */}
            <line
              x1="70"
              y1={342 - ((clamp(baseWeldDensityHd, 1.2, 4.2) - 1.2) / 3.0) * (342 - 278)}
              x2="570"
              y2={342 - ((clamp(baseWeldDensityHd, 1.2, 4.2) - 1.2) / 3.0) * (342 - 278)}
              stroke="#334155"
              strokeDasharray="4 4"
            />
            <path d={curveAreaD} fill="url(#rtHdAreaGrad)" />
            <path d={curvePathD} fill="none" stroke="#fbbf24" strokeWidth="2.4" />

            {/* Moving Vertical Scan Probe Across Source/Weld/Film/Curve */}
            <line
              x1={probeSvgX}
              y1={92}
              x2={probeSvgX}
              y2={346}
              stroke="#22d3ee"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
            <circle cx={probeSvgX} cy={229} r="4.5" fill="#22d3ee" stroke="#083344" strokeWidth="1.5" />
            <circle cx={probeSvgX} cy={probeYCurve} r="5" fill="#fbbf24" stroke="#0f172a" strokeWidth="2" />
          </svg>

          {/* Interactive Probe Control Slider + Live Physics Telemetry */}
          <div className="rounded-xl border border-slate-800 bg-[#080e1f] p-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <label htmlFor="rt-cross-section-probe-slider" className="text-slate-300 font-bold">
                {isAr
                  ? `اسحب المسبار عبر عرض الوصلة (الإزاحة: ${lateralOffsetMm > 0 ? `+${lateralOffsetMm}` : lateralOffsetMm} مم):`
                  : `Drag Cross-Section Scan Probe (Offset: ${lateralOffsetMm > 0 ? `+${lateralOffsetMm}` : lateralOffsetMm} mm):`}
              </label>
              <span className="text-amber-400 font-black tabular-nums">
                D = {probeMetrics.densityHd.toFixed(2)} H&amp;D
              </span>
            </div>

            <input
              id="rt-cross-section-probe-slider"
              data-testid="rt-cross-section-probe-slider"
              type="range"
              min={-100}
              max={100}
              step={1}
              value={Math.round(probeNormX * 100)}
              onChange={(e) => {
                setAutoSweepProbe(false);
                setProbeNormX(Number(e.target.value) / 100);
              }}
              className="w-full accent-cyan-400 cursor-pointer"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono tabular-nums">
              <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                <div className="text-slate-400">{isAr ? 'السمك الفعال' : 'Eff. Steel'}</div>
                <div className="font-bold text-cyan-300">{effSteelMm} mm</div>
              </div>
              <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                <div className="text-slate-400">{isAr ? 'الكثافة الموضعية' : 'Local Density'}</div>
                <div className="font-bold text-amber-300">{probeMetrics.densityHd.toFixed(2)} H&amp;D</div>
              </div>
              <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                <div className="text-slate-400">{isAr ? 'فرق التباين ΔD' : 'Contrast ΔD'}</div>
                <div
                  className={`font-bold ${
                    deltaFromBase < -0.2
                      ? 'text-sky-300'
                      : deltaFromBase > 0.15
                      ? 'text-rose-400'
                      : 'text-emerald-400'
                  }`}
                >
                  {deltaFromBase >= 0 ? `+${deltaFromBase.toFixed(2)}` : deltaFromBase.toFixed(2)}
                </div>
              </div>
              <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-2.5 py-1.5">
                <div className="text-slate-400">{isAr ? 'أبعاد العيب' : 'Flaw Size'}</div>
                <div className="font-bold text-slate-200">
                  {defectLengthMm.toFixed(1)}×{defectWidthMm.toFixed(1)} mm (d={defectDepthMm.toFixed(1)})
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ZONE 2: PRACTICAL IDENTIFICATION TOOLS & "WHY IT HAPPENED" EXPLAINER */}
        <div
          data-testid="rt-identification-tools-panel"
          className="xl:col-span-5 space-y-4 min-w-0"
        >
          {/* 3 Interactive Learning Tabs */}
          <div
            role="tablist"
            aria-label={isAr ? 'أقسام فهم وتحديد العيب' : 'Defect explanation sections'}
            className="grid grid-cols-3 gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'why'}
              data-testid="rt-explainer-tab-why"
              onClick={() => setActiveTab('why')}
              className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'why'
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                  : `${subBg} hover:border-amber-500/50`
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="break-words">{isAr ? 'ليه حصل؟ والفيزياء' : 'Why & Physics'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'identify'}
              data-testid="rt-explainer-tab-identify"
              onClick={() => setActiveTab('identify')}
              className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'identify'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 font-black shadow-sm'
                  : `${subBg} hover:border-cyan-500/50`
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="break-words">{isAr ? 'تحديد ومقارنة' : 'ID & Compare'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fix'}
              data-testid="rt-explainer-tab-fix"
              onClick={() => setActiveTab('fix')}
              className={`px-2.5 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                activeTab === 'fix'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-sm'
                  : `${subBg} hover:border-emerald-500/50`
              }`}
            >
              <Wrench className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="break-words">{isAr ? 'الإصلاح والوقاية' : 'Fix & Prevent'}</span>
            </button>
          </div>

          {/* TAB 1: WHY IT HAPPENED (3-STEP CAUSAL CHAIN + ROOT CAUSES + RADIATION PHYSICS) */}
          {activeTab === 'why' && (
            <div data-testid="rt-explainer-why-content" className="space-y-3.5">
              {/* Interactive 3-Step Causal Sequence */}
              <div className={`rounded-xl border p-3.5 space-y-2.5 ${subBg}`}>
                <div className="text-xs font-black text-amber-500 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr
                      ? 'تسلسل حدوث العيب خطوة بخطوة (اضغط لتظليل المنطقة بالمقطع):'
                      : 'Step-by-Step Formation Chain (Click to Highlight Weld Zone):'}
                  </span>
                </div>

                <div className="space-y-2">
                  {profile.whyItHappenedSteps.map((step, idx) => {
                    const active = selectedStepIdx === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        data-testid={`rt-causal-step-${idx}`}
                        onClick={() => setSelectedStepIdx(idx)}
                        className={`w-full text-start p-2.5 rounded-xl border transition cursor-pointer ${
                          active
                            ? isLight
                              ? 'bg-amber-50 border-amber-400'
                              : 'bg-amber-500/12 border-amber-400'
                            : isLight
                            ? 'bg-white border-slate-200 hover:border-slate-300'
                            : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-xs font-black">{step.title[language]}</div>
                        <p className={`text-[11.5px] mt-1 leading-relaxed ${mutedText}`}>
                          {step.detail[language]}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Concrete Welding Process Causes */}
              <div className={`rounded-xl border p-3.5 space-y-2 ${subBg}`}>
                <div className="text-xs font-black text-rose-500 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr ? 'أهم أسباب التنفيذ واللحام (لماذا وقع الخطأ؟):' : 'Primary Welding Process Root Causes:'}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed">
                  {profile.weldingProcessCauses.map((cause, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-amber-500 font-bold shrink-0">0{i + 1}.</span>
                      <span>{cause[language]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Radiation Attenuation Physics (Why Dark vs White) */}
              <div className={`rounded-xl border p-3.5 space-y-1.5 ${subBg}`}>
                <div className="text-xs font-black text-cyan-500">
                  {isAr
                    ? 'لماذا يظهر بهذا اللون على الفيلم؟ (فيزياء الامتصاص I = I₀·e⁻ᵘˣ)'
                    : 'Why It Looks This Way on Film (Attenuation Physics I = I₀·e⁻ᵘˣ)'}
                </div>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  {profile.attenuationPhysics[language]}
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: PRACTICAL IDENTIFICATION CLUES & LOOK-ALIKE COMPARATOR */}
          {activeTab === 'identify' && (
            <div data-testid="rt-explainer-identify-content" className="space-y-3.5">
              {/* 4 Diagnostic Clue Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className={`rounded-xl border p-3 space-y-1 ${subBg}`}>
                  <div className="text-[11px] font-mono font-bold text-cyan-500">
                    {isAr ? '1. الموقع التشريحي' : '1. Weld Location'}
                  </div>
                  <div className="text-xs font-bold leading-snug">{profile.weldZone[language]}</div>
                </div>

                <div className={`rounded-xl border p-3 space-y-1 ${subBg}`}>
                  <div className="text-[11px] font-mono font-bold text-amber-500">
                    {isAr ? '2. حدة وشكل الحواف' : '2. Edge Crispness'}
                  </div>
                  <div className="text-xs font-bold leading-snug">{profile.edgeSharpness[language]}</div>
                </div>

                <div className={`rounded-xl border p-3 space-y-1 ${subBg}`}>
                  <div className="text-[11px] font-mono font-bold text-emerald-500">
                    {isAr ? '3. قطبية التباين الضوئي' : '3. Contrast Polarity'}
                  </div>
                  <div className="text-xs font-bold leading-snug">
                    {profile.contrastPolarity === 'brighter_high_z'
                      ? isAr
                        ? 'أبيض ناصع ساطع (ΔD سالب — امتصاص عالٍ)'
                        : 'Stark Bright White (Negative ΔD — High Z)'
                      : profile.contrastPolarity === 'step_shift'
                      ? isAr
                        ? 'فرق إضاءة بين نصفين + خط فاصل حاد'
                        : 'Two-Tone Step Shift Across Seam'
                      : profile.contrastPolarity === 'baseline'
                      ? isAr
                        ? 'متجانس سلس بدون طفرات كثافة'
                        : 'Smooth Homogeneous Baseline'
                      : isAr
                      ? `داكن أسود على الفيلم السالب (+${profile.typicalDeltaHd} H&D)`
                      : `Dark Indication on Negative Film (+${profile.typicalDeltaHd} H&D)`}
                  </div>
                </div>

                <div className={`rounded-xl border p-3 space-y-1 ${subBg}`}>
                  <div className="text-[11px] font-mono font-bold text-sky-500">
                    {isAr ? '4. البصمة الهندسية' : '4. Geometric Signature'}
                  </div>
                  <div className="text-xs font-bold leading-snug">{profile.geometrySignature[language]}</div>
                </div>
              </div>

              {/* Confusable Look-Alike Comparator */}
              <div
                data-testid="rt-lookalike-comparator"
                className={`rounded-xl border p-3.5 space-y-2 ${
                  isLight ? 'bg-amber-50/70 border-amber-300' : 'bg-amber-500/10 border-amber-500/40'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black text-amber-500">
                  <span>
                    {isAr ? 'دليل عدم الخلط الميداني — انتبه للفرق بين:' : 'Look-Alike Differentiation Guide:'}
                  </span>
                  <span className="font-mono">
                    {codeSymbol} vs {profile.lookAlikeComparison.confusedCodeSymbol}
                  </span>
                </div>
                <div className="text-xs font-bold">
                  {isAr ? 'العيب المشابه:' : 'Commonly Confused With:'}{' '}
                  <span className="text-cyan-500">{profile.lookAlikeComparison.confusedWith[language]}</span>
                </div>
                <p className="text-xs leading-relaxed">
                  {profile.lookAlikeComparison.howToTellApart[language]}
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: CODE REPAIR & ENGINEERING PREVENTION CHECKLIST */}
          {activeTab === 'fix' && (
            <div data-testid="rt-explainer-fix-content" className="space-y-3.5">
              <div className={`rounded-xl border p-3.5 space-y-1.5 ${subBg}`}>
                <div className="text-xs font-black text-emerald-500 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'إجراء الإصلاح المعتمد بالكود:' : 'Code-Compliant Repair Action:'}</span>
                </div>
                <p className="text-xs leading-relaxed">{profile.repairMethod[language]}</p>
              </div>

              <div className={`rounded-xl border p-3.5 space-y-2.5 ${subBg}`}>
                <div className="text-xs font-black text-cyan-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr
                      ? 'قائمة التحقق الهندسية لمنع تكرار العيب (تفاعلية):'
                      : 'Interactive Field Prevention Checklist:'}
                  </span>
                </div>

                <div className="space-y-2">
                  {profile.preventionChecklist.map((item, idx) => {
                    const checked = Boolean(checkedPrevention[idx]);
                    return (
                      <label
                        key={idx}
                        className={`flex items-start gap-2.5 p-2 rounded-lg border text-xs cursor-pointer transition ${
                          checked
                            ? isLight
                              ? 'bg-emerald-50 border-emerald-300'
                              : 'bg-emerald-500/12 border-emerald-500/40'
                            : isLight
                            ? 'bg-white border-slate-200'
                            : 'bg-slate-900/70 border-slate-800'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setCheckedPrevention((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="mt-0.5 accent-emerald-500 cursor-pointer shrink-0"
                        />
                        <span className={checked ? 'line-through opacity-75' : ''}>
                          {item[language]}
                        </span>
                        {checked && (
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-500 shrink-0 ms-auto"
                            aria-hidden="true"
                          />
                        )}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
