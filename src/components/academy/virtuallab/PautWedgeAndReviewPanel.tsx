import React, { useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Flame,
  Layers,
  MonitorPlay,
  Play,
  Ruler,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS,
  OMNISCAN_YOUTUBE_REVIEW_MODULES,
  OmniScanYouTubeModule,
  PAUT_WEDGE_CATALOG,
  PautWedgeCategoryId,
  PautWedgeId,
  PautWedgeSpec,
} from '../../../data/pautDeviceEngine';

export interface PautWedgeAndReviewPanelProps {
  language: Language;
  activeWedgeId: PautWedgeId;
  onEquipWedge: (wedge: PautWedgeSpec, launchMode: 'instrument' | 'cal_flat_curved') => void;
  onTriggerReviewAction: (action: OmniScanYouTubeModule['actionTarget']) => void;
}

export const PautWedgeAndReviewPanel: React.FC<PautWedgeAndReviewPanelProps> = ({
  language,
  activeWedgeId,
  onEquipWedge,
  onTriggerReviewAction,
}) => {
  const isAr = language === 'ar';
  const [selectedHotspotId, setSelectedHotspotId] = useState<string>(
    OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS[3].id // Touch Screen & Red-Circle Cue default
  );
  const [wedgeCategory, setWedgeCategory] = useState<PautWedgeCategoryId>('all');
  const [inspectedWedgeId, setInspectedWedgeId] = useState<PautWedgeId>(activeWedgeId);
  const [equippedBanner, setEquippedBanner] = useState<string | null>(null);

  const selectedHotspot =
    OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS.find((h) => h.id === selectedHotspotId) ??
    OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS[0];

  const filteredWedges = PAUT_WEDGE_CATALOG.filter(
    (w) => wedgeCategory === 'all' || w.category === wedgeCategory
  );

  const inspectedWedge =
    PAUT_WEDGE_CATALOG.find((w) => w.id === inspectedWedgeId) ?? PAUT_WEDGE_CATALOG[0];

  const handleEquipClick = (launchMode: 'instrument' | 'cal_flat_curved') => {
    onEquipWedge(inspectedWedge, launchMode);
    setEquippedBanner(
      isAr
        ? `تم تركيب الويدج ${inspectedWedge.id} (${inspectedWedge.wedgeDelayUs.toFixed(2)} µs · ${inspectedWedge.nominalAngleDeg}° ${inspectedWedge.waveMode === 'longitudinal' ? 'L-Wave' : 'S-Wave'}) وتحديث الجهاز.`
        : `Equipped ${inspectedWedge.id} (${inspectedWedge.wedgeDelayUs.toFixed(2)} µs · ${inspectedWedge.nominalAngleDeg}° ${inspectedWedge.waveMode === 'longitudinal' ? 'L-Wave' : 'S-Wave'}) on OmniScan X4.`
    );
  };

  return (
    <div
      data-testid="paut-youtube-wedges-hub"
      className="rounded-2xl border border-cyan-500/35 bg-slate-950 p-4 sm:p-5 space-y-6"
    >
      {/* ==================== SECTION 1: YOUTUBE FIELD REVIEW & CHASSIS ANATOMY ==================== */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-400">
              <MonitorPlay className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'رؤية شاملة من شروحات اليوتيوب — تشريح الجهاز الحقيقي + خطوات المعايرة'
                  : 'YouTube Field Review Synthesis — Authentic Chassis Anatomy & Calibration Flow'}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-black text-white">
              {isAr
                ? 'كيف يعمل جهاز Evident OmniScan X3 / X4 في الواقع: المنافذ، الشاشة، التاتش الأحمر، والمعايرة'
                : 'Inside Real Evident OmniScan X3/X4 Units: Ports, Recessed Touch Bezel, Red-Circle Cue & Calibration'}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-cyan-300 font-bold">
              {isAr ? `الويدج المركب حالياً: ${activeWedgeId}` : `Active Wedge: ${activeWedgeId}`}
            </span>
          </div>
        </div>

        {/* Interactive Authentic Chassis Blueprint + Hotspot Inspector */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
          <div className="xl:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5 space-y-3 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-amber-300 font-bold flex items-center gap-1.5">
                <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'المخطط التفاعلي لهيكل OmniScan X4 / X3 (اختر أي جزء لشرحه)'
                    : 'Interactive OmniScan X4 / X3 Chassis Diagram (Click Any Component)'}
                </span>
              </span>
              <span className="text-slate-400">IP65 · 10.6&quot; Touch + Side Keypad</span>
            </div>

            {/* Detailed SVG Representation of Real OmniScan Front + Top Port Bay */}
            <svg
              viewBox="0 0 640 310"
              className="w-full h-64 rounded-xl bg-[#040812] border border-slate-800"
              role="img"
              aria-label={isAr ? 'مخطط جهاز OmniScan X4 الحقيقي' : 'Real OmniScan X4 Chassis Anatomy SVG'}
            >
              {/* Top Connector Bay (IPEX 128-CH + LEMO UT1/UT2 + DIN-17 Encoder) */}
              <rect x="78" y="10" width="484" height="24" rx="5" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
              <rect x="120" y="13" width="96" height="18" rx="3" fill="#0f172a" stroke="#22d3ee" strokeWidth="1.5" />
              <text x="132" y="25" fill="#22d3ee" fontSize="9" fontFamily="monospace" fontWeight="bold">
                128-CH PAUT
              </text>
              <circle cx="305" cy="22" r="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
              <circle cx="332" cy="22" r="7" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
              <text x="292" y="8" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">
                UT1 / UT2
              </text>
              <rect x="372" y="14" width="66" height="16" rx="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="380" y="25" fill="#38bdf8" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                ENC DIN-17
              </text>
              <rect x="462" y="14" width="76" height="16" rx="3" fill="#0f172a" stroke="#10b981" strokeWidth="1.5" />
              <text x="469" y="25" fill="#10b981" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                DUAL BAT
              </text>

              {/* Outer Rugged Housing + Heavy Shock Rubber Corner Bumpers */}
              <rect x="40" y="34" width="560" height="264" rx="24" fill="#1f2937" stroke="#64748b" strokeWidth="3" />
              {/* Four Molded Dark-Slate/Amber Protective Corner Bumpers */}
              <path d="M 34,76 L 34,54 Q 34,28 60,28 L 94,28 L 94,44 L 62,44 Q 50,44 50,56 L 50,76 Z" fill="#f59e0b" />
              <path d="M 606,76 L 606,54 Q 606,28 580,28 L 546,28 L 546,44 L 578,44 Q 590,44 590,56 L 590,76 Z" fill="#f59e0b" />
              <path d="M 34,256 L 34,278 Q 34,304 60,304 L 94,304 L 94,288 L 62,288 Q 50,288 50,276 L 50,256 Z" fill="#f59e0b" />
              <path d="M 606,256 L 606,278 Q 606,304 580,304 L 546,304 L 546,288 L 578,288 Q 590,288 590,276 L 590,256 Z" fill="#f59e0b" />

              {/* Deep Recessed Bezel Framing the 10.6" Touch Display */}
              <rect x="64" y="48" width="404" height="234" rx="10" fill="#020617" stroke="#334155" strokeWidth="3" />
              {/* Simulated MXU Live S-Scan + A-Scan + Weld Overlay inside the LCD */}
              <rect x="74" y="58" width="384" height="190" rx="5" fill="#040c1e" stroke="#1e293b" strokeWidth="1" />
              <path d="M 96,90 L 240,210 L 135,230 Z" fill="rgba(34,211,238,0.16)" stroke="#22d3ee" strokeWidth="1.2" />
              <line x1="255" y1="84" x2="255" y2="230" stroke="#334155" strokeWidth="1" />
              {/* Weld V-Bevel & Defect Echo */}
              <polygon points="150,110 185,110 172,188 163,188" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
              <circle cx="167" cy="176" r="7" fill="#ef4444" fillOpacity="0.85" />
              {/* Signature YouTube Red-Circle Touch-Hold Gesture on Screen */}
              <circle cx="167" cy="176" r="20" fill="rgba(239,68,68,0.12)" stroke="#ef4444" strokeWidth="2.4" strokeDasharray="5 3" />
              <text x="192" y="179" fill="#fca5a5" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                RED TOUCH CUE
              </text>
              {/* A-Scan Box */}
              <polyline points="268,190 290,190 302,108 312,190 345,190 364,122 378,190 442,190" fill="none" stroke="#22c55e" strokeWidth="2" />
              <line x1="295" y1="142" x2="435" y2="142" stroke="#f43f5e" strokeWidth="1.6" />
              <text x="270" y="76" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                EVIDENT OMNISCAN X4 MXU
              </text>

              {/* Bottom MXU Touch Tabs & S1-S4 Bar */}
              <rect x="74" y="253" width="90" height="22" rx="4" fill="#0e7490" />
              <rect x="170" y="253" width="90" height="22" rx="4" fill="#1e293b" />
              <rect x="266" y="253" width="90" height="22" rx="4" fill="#1e293b" />
              <rect x="362" y="253" width="96" height="22" rx="4" fill="#b45309" />
              <text x="90" y="267" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                1. PART
              </text>
              <text x="182" y="267" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                2. PROBE
              </text>
              <text x="278" y="267" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                3. CALIB
              </text>
              <text x="378" y="267" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                4. SCAN
              </text>

              {/* Right Tactile Glove-Friendly Hardware Keypad + Scroll Wheel + Zoom */}
              <rect x="480" y="50" width="106" height="232" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="2" />
              <rect x="490" y="60" width="40" height="22" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.4" />
              <text x="496" y="74" fill="#fbbf24" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                ZOOM
              </text>
              <rect x="536" y="60" width="40" height="22" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
              <text x="544" y="74" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                FILE
              </text>
              <rect x="490" y="90" width="40" height="22" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
              <text x="496" y="104" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                GATE
              </text>
              <rect x="536" y="90" width="40" height="22" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
              <text x="543" y="104" fill="#cbd5e1" fontSize="8.5" fontFamily="monospace">
                SAVE
              </text>

              {/* Rotary Wheel */}
              <circle cx="533" cy="156" r="30" fill="#020617" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="4 4" />
              <circle cx="533" cy="156" r="14" fill="#f59e0b" />
              <text x="523" y="159" fill="#020617" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                OK
              </text>

              {/* D-Pad Keys */}
              <rect x="492" y="202" width="82" height="24" rx="5" fill="#1e293b" stroke="#22d3ee" strokeWidth="1.2" />
              <text x="502" y="217" fill="#22d3ee" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                ◀ D-PAD ▶
              </text>
              <rect x="492" y="234" width="82" height="22" rx="5" fill="#064e3b" stroke="#10b981" strokeWidth="1.2" />
              <text x="504" y="248" fill="#6ee7b7" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                FREEZE / 6dB
              </text>

              {/* Highlight Active Hotspot Ring */}
              <circle
                cx={(selectedHotspot.xPct / 100) * 640}
                cy={(selectedHotspot.yPct / 100) * 310}
                r="16"
                fill="rgba(34,211,238,0.18)"
                stroke="#22d3ee"
                strokeWidth="2.4"
              />
            </svg>

            {/* Hotspot Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[10.5px] font-mono">
              {OMNISCAN_YOUTUBE_CHASSIS_HOTSPOTS.map((hs) => {
                const isSel = hs.id === selectedHotspot.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    data-testid={`paut-hotspot-btn-${hs.id}`}
                    onClick={() => setSelectedHotspotId(hs.id)}
                    className={`p-2 rounded-xl border text-start cursor-pointer transition ${
                      isSel
                        ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 font-bold'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="text-[9.5px] text-amber-400 font-bold">{hs.tag}</div>
                    <div className="leading-snug">{isAr ? hs.labelAr : hs.labelEn}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Selected Hardware Hotspot Explanation + YouTube Video Walkthrough Modules */}
          <div className="xl:col-span-5 flex flex-col justify-between space-y-3">
            <div
              data-testid="paut-hotspot-detail-card"
              className="rounded-2xl border border-amber-500/40 bg-slate-900/80 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="font-black text-amber-300">
                  {selectedHotspot.tag} · {isAr ? selectedHotspot.titleAr : selectedHotspot.titleEn}
                </span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {isAr ? selectedHotspot.detailAr : selectedHotspot.detailEn}
              </p>
              <div className="p-2 rounded-lg bg-slate-950 border border-rose-500/35 text-[11px] text-rose-200">
                <span className="font-bold text-rose-300">{isAr ? 'ملاحظة اليوتيوب: ' : 'YouTube Cue: '}</span>
                {isAr ? selectedHotspot.youtubeCueAr : selectedHotspot.youtubeCueEn}
              </div>
            </div>

            {/* 4 YouTube Video Review Synthesis Cards */}
            <div className="space-y-2">
              {OMNISCAN_YOUTUBE_REVIEW_MODULES.map((mod) => (
                <div
                  key={mod.id}
                  data-testid={`paut-yt-module-${mod.id}`}
                  className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <span className="px-1.5 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 font-mono text-[10px]">
                        {mod.stepNum}
                      </span>
                      <span>{isAr ? mod.titleAr : mod.titleEn}</span>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-300">{mod.durationTag}</span>
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {isAr ? mod.summaryAr : mod.summaryEn}
                  </p>
                  <ul className="space-y-1 text-[10.5px] text-slate-400">
                    {(isAr ? mod.checklistAr : mod.checklistEn).map((pt) => (
                      <li key={pt} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    data-testid={`paut-yt-action-${mod.id}`}
                    onClick={() => onTriggerReviewAction(mod.actionTarget)}
                    className="px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-cyan-200 font-mono text-[10.5px] font-bold cursor-pointer flex items-center gap-1.5"
                  >
                    <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span>{isAr ? mod.quickActionLabelAr : mod.quickActionLabelEn}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== SECTION 2: COMPREHENSIVE WEDGE TYPES & USES GUIDE ==================== */}
      <div className="pt-4 border-t border-slate-800 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
              <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'الدليل الكامل لأنواع الويدجات (Phased Array Wedges) واستخداماتها الصناعية'
                  : 'Complete Phased Array Wedges Atlas — Types, Acoustic Angles & Industrial Applications'}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-black text-white">
              {isAr
                ? 'اختر أي ويدج لمشاهدة شكله الفيزيائي، زاوية سنيل، واستخداماته — ثم ركّبه على الجهاز مباشرة'
                : 'Inspect Wedge Acoustic Cross-Section, Snell Refraction & Applications — Equip Directly to Live Device'}
            </h4>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10.5px]">
            {(
              [
                { id: 'all', ar: `الكل (${PAUT_WEDGE_CATALOG.length})`, en: `All (${PAUT_WEDGE_CATALOG.length})` },
                { id: 'angle_shear', ar: 'زاوية مائلة SA', en: 'Angle Shear SA' },
                { id: 'straight_zero', ar: 'مستقيم 0°L', en: 'Straight 0°L' },
                { id: 'curved_aod_cod', ar: 'مقوّس AOD/COD', en: 'Curved AOD/COD' },
                { id: 'special_ht_ihc_dma', ar: 'حراري/IHC/DMA', en: 'ULTEM/IHC/DMA' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                data-testid={`paut-wedge-cat-${cat.id}`}
                onClick={() => setWedgeCategory(cat.id)}
                className={`px-2.5 py-1.5 rounded-lg border font-bold cursor-pointer transition ${
                  wedgeCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 border-amber-300'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-amber-400/50'
                }`}
              >
                {isAr ? cat.ar : cat.en}
              </button>
            ))}
          </div>
        </div>

        {equippedBanner && (
          <div
            data-testid="paut-wedge-equipped-banner"
            className="rounded-xl border border-emerald-500/45 bg-emerald-950/35 px-3.5 py-2.5 text-xs font-mono text-emerald-200 flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{equippedBanner}</span>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
          {/* Left: Interactive Wedge Selector Cards */}
          <div className="xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2 content-start">
            {filteredWedges.map((w) => {
              const isInspecting = w.id === inspectedWedge.id;
              const isEquipped = w.id === activeWedgeId;
              return (
                <button
                  key={w.id}
                  type="button"
                  data-testid={`paut-wedge-card-${w.id}`}
                  onClick={() => setInspectedWedgeId(w.id)}
                  className={`p-3 rounded-xl border text-start cursor-pointer transition space-y-1 ${
                    isInspecting
                      ? 'bg-cyan-500/15 border-cyan-400 text-white shadow'
                      : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-cyan-400/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10.5px]">
                    <span className="font-black text-amber-300">{w.id}</span>
                    <div className="flex items-center gap-1">
                      {isEquipped && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold text-[9.5px]">
                          {isAr ? 'مُركّب ✓' : 'EQUIPPED ✓'}
                        </span>
                      )}
                      <span className="px-1.5 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-700 text-[9.5px]">
                        {w.nominalAngleDeg}° {w.waveMode === 'longitudinal' ? 'L' : 'S'}
                      </span>
                    </div>
                  </div>
                  <div className="text-xs font-bold leading-snug">{isAr ? w.nameAr : w.nameEn}</div>
                  <div className="text-[10px] text-slate-400 font-mono">
                    {isAr ? w.featuresBadgeAr : w.featuresBadgeEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Selected Wedge Cross-Section SVG, Specs, Applications & Equip CTA */}
          <div
            data-testid="paut-wedge-detail-panel"
            className="xl:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
                <div>
                  <div className="text-[10.5px] font-mono text-amber-300 font-bold">{inspectedWedge.seriesCode}</div>
                  <h5 className="text-base font-black text-white">
                    {isAr ? inspectedWedge.nameAr : inspectedWedge.nameEn}
                  </h5>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 font-mono text-[11px] text-cyan-300 font-bold tabular-nums">
                  {inspectedWedge.compatibleProbeKit} · {inspectedWedge.wedgeDelayUs.toFixed(2)} µs
                </span>
              </div>

              {/* Acoustic Cross-Section SVG Visualizer for the Selected Wedge */}
              <svg
                viewBox="0 0 520 190"
                className="w-full h-44 rounded-xl bg-[#030712] border border-slate-800"
                role="img"
                aria-label={`${inspectedWedge.id} Acoustic Wedge Geometry`}
              >
                {/* Test Specimen: Curved Pipe OD Arc vs Flat Plate */}
                {inspectedWedge.targetGeometry === 'curved' ? (
                  <path
                    d="M 40,150 A 260,260 0 0,1 480,150 L 456,184 L 64,184 Z"
                    fill="#111b33"
                    stroke="#475569"
                    strokeWidth="2"
                  />
                ) : (
                  <rect x="40" y="108" width="440" height="68" rx="3" fill="#111b33" stroke="#475569" strokeWidth="2" />
                )}

                {/* Specimen Label */}
                <text x="52" y="168" fill="#64748b" fontSize="9.5" fontFamily="monospace">
                  {inspectedWedge.targetGeometry === 'curved'
                    ? 'CONTOURED PIPE SURFACE (AOD / COD ZERO-GAP FIT)'
                    : 'STEEL WORKPIECE (FLAT PLATE / IIW BLOCK)'}
                </text>

                {/* Wedge Block Body (Straight vs Angled vs Contoured Saddle vs ULTEM) */}
                {inspectedWedge.id === 'SA12-0L' ? (
                  <>
                    <rect
                      x="180"
                      y="64"
                      width="110"
                      height="44"
                      rx="3"
                      fill="#0ea5e9"
                      fillOpacity="0.28"
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                    <rect x="192" y="44" width="86" height="20" rx="3" fill="#f59e0b" />
                    {/* 0° Longitudinal Vertical Beam */}
                    <line x1="235" y1="64" x2="235" y2="176" stroke="#10b981" strokeWidth="3" />
                    <line x1="215" y1="64" x2="215" y2="176" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" />
                    <line x1="255" y1="64" x2="255" y2="176" stroke="#10b981" strokeWidth="1.4" strokeDasharray="4 3" />
                    <text x="270" y="140" fill="#34d399" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                      0° L-WAVE E-SCAN (5920 m/s)
                    </text>
                  </>
                ) : (
                  <>
                    {/* Sloped Angle Wedge Polygon */}
                    <polygon
                      points={
                        inspectedWedge.targetGeometry === 'curved'
                          ? '162,100 288,100 288,76 202,46'
                          : '162,108 292,108 292,82 204,48'
                      }
                      fill={inspectedWedge.id === 'SA32-N55S-ULTEM' ? '#d97706' : '#0284c7'}
                      fillOpacity={inspectedWedge.id === 'SA32-N55S-ULTEM' ? '0.42' : '0.32'}
                      stroke={inspectedWedge.id === 'SA32-N55S-ULTEM' ? '#fbbf24' : '#38bdf8'}
                      strokeWidth="2"
                    />
                    {/* Phased Array Probe Mounted on Sloped Wedge Top */}
                    <polygon points="200,45 276,72 284,56 208,29" fill="#f59e0b" stroke="#fde68a" strokeWidth="1.2" />

                    {/* IHC Features: Irrigation Water Line & Carbide Wear Pins */}
                    {inspectedWedge.id === 'SA12-N55S-IHC' && (
                      <>
                        <circle cx="174" cy="96" r="4.5" fill="#38bdf8" />
                        <text x="86" y="88" fill="#38bdf8" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                          WATER IRRIGATION
                        </text>
                        <rect x="166" y="101" width="6" height="6" fill="#cbd5e1" />
                        <rect x="276" y="101" width="6" height="6" fill="#cbd5e1" />
                        <text x="296" y="96" fill="#cbd5e1" fontSize="8" fontFamily="monospace">
                          CARBIDE PINS
                        </text>
                      </>
                    )}

                    {/* DMA Dual Pitch-Catch Rays */}
                    {inspectedWedge.id === 'DMA-DLA-TRL' && (
                      <line x1="218" y1="68" x2="295" y2="148" stroke="#c084fc" strokeWidth="2" strokeDasharray="4 2" />
                    )}

                    {/* Incident Ray in Rexolite -> Refracted Beam into Steel */}
                    <line x1="238" y1="58" x2="246" y2="108" stroke="#facc15" strokeWidth="2" />
                    <line
                      x1="246"
                      y1="108"
                      x2={246 + Math.round(68 * Math.tan((inspectedWedge.nominalAngleDeg * Math.PI) / 180))}
                      y2="176"
                      stroke={inspectedWedge.waveMode === 'longitudinal' ? '#10b981' : '#22d3ee'}
                      strokeWidth="2.5"
                    />
                    <text x="52" y="42" fill="#facc15" fontSize="9" fontFamily="monospace">
                      INCIDENT {inspectedWedge.incidentAngleDeg}° ({inspectedWedge.wedgeVelocityMs} m/s)
                    </text>
                    <text x="304" y="142" fill="#22d3ee" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                      REFRACTED {inspectedWedge.nominalAngleDeg}° ({inspectedWedge.sweepRangeDeg[0]}°–
                      {inspectedWedge.sweepRangeDeg[1]}°)
                    </text>
                  </>
                )}
              </svg>

              {/* Physics & Specs Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono tabular-nums">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[9.5px]">{isAr ? 'مادة الويدج' : 'Material'}</div>
                  <div className="text-white font-bold">{inspectedWedge.wedgeMaterial}</div>
                </div>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[9.5px]">{isAr ? 'الزاوية / المسح' : 'Angle / Sweep'}</div>
                  <div className="text-cyan-300 font-bold">
                    {inspectedWedge.nominalAngleDeg}° ({inspectedWedge.sweepRangeDeg[0]}–{inspectedWedge.sweepRangeDeg[1]}°)
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[9.5px]">{isAr ? 'السرعة / التأخير' : 'Vel / Delay'}</div>
                  <div className="text-amber-300 font-bold">
                    {inspectedWedge.wedgeVelocityMs} m/s · {inspectedWedge.wedgeDelayUs.toFixed(2)}µs
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                  <div className="text-slate-400 text-[9.5px]">{isAr ? 'أقصى حرارة تشغيل' : 'Max Temp'}</div>
                  <div className={`font-bold flex items-center gap-1 ${inspectedWedge.maxTempC >= 100 ? 'text-rose-400' : 'text-emerald-300'}`}>
                    {inspectedWedge.maxTempC >= 100 && <Flame className="w-3 h-3 shrink-0" aria-hidden="true" />}
                    <span>{inspectedWedge.maxTempC}°C</span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-200 leading-relaxed">
                {isAr ? inspectedWedge.descriptionAr : inspectedWedge.descriptionEn}
              </p>

              {/* Field Applications + Calibration Note */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-[11px]">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="font-mono font-bold text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'الاستخدامات الصناعية الأساسية:' : 'Primary Field Applications:'}</span>
                  </div>
                  {(isAr ? inspectedWedge.applicationsAr : inspectedWedge.applicationsEn).map((app) => (
                    <div key={app} className="text-slate-300 flex items-start gap-1.5">
                      <span className="text-emerald-400 font-bold">•</span>
                      <span>{app}</span>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950 border border-amber-500/30 space-y-1.5">
                  <div className="font-mono font-bold text-amber-300 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'قاعدة معايرة هذا الويدج:' : 'Calibration Protocol:'}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isAr ? inspectedWedge.calibrationTipAr : inspectedWedge.calibrationTipEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons: Equip directly onto OmniScan X4 Hardware OR Open Calibration Lab */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800">
              <button
                type="button"
                data-testid="paut-equip-wedge-btn"
                onClick={() => handleEquipClick('instrument')}
                className="py-2.5 px-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-2 transition"
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? `تركيب ${inspectedWedge.id} وتشغيل الجهاز المباشر`
                    : `Equip ${inspectedWedge.id} on Live OmniScan`}
                </span>
              </button>

              <button
                type="button"
                data-testid="paut-calibrate-wedge-btn"
                onClick={() => handleEquipClick('cal_flat_curved')}
                className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-2 transition"
              >
                <Ruler className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? `معايرة ${inspectedWedge.id} في معمل الـ Calibration`
                    : `Calibrate ${inspectedWedge.id} in Cal Lab`}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
