import React, { useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  FolderTree,
  Grid,
  Layers,
  Monitor,
  Plus,
  Radio,
  Sliders,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';
import {
  ET_ALLOYS,
  ET_EXTERNAL_LANDMARKS,
  ET_INTERNAL_LANDMARKS,
  ET_PRESET_SCENARIOS,
  ET_SOFTWARE_TUBESHEET_DEMO,
  EtAlloyId,
  EtInstrumentInputs,
  EtModernInstrumentSpec,
  EtPresetScenario,
  EtSimulationOutput,
  EtTechniqueMode,
} from '../../../data/eddyCurrentEngine';

export interface LoggedSoftwareIndication {
  id: string;
  tubeOrScanId: string;
  positionMm: number;
  channel: string;
  vpp: number;
  phaseDeg: number;
  wallLossPct: number;
  codeCode: 'NDD' | 'MON' | 'PLG' | 'CRK';
  verdict: 'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT';
}

export interface EddyfiMagnifiSoftwareViewProps {
  language: Language;
  instrument: EtModernInstrumentSpec;
  inputs: EtInstrumentInputs;
  output: EtSimulationOutput;
  onChangePosition: (posMm: number) => void;
  onChangeMode: (mode: EtTechniqueMode) => void;
  onChangeAlloy: (alloyId: EtAlloyId) => void;
  onChangeFrequency: (fKhz: number) => void;
  onToggleMix: () => void;
  onPhaseAlign: () => void;
  onApplyPreset: (preset: EtPresetScenario) => void;
}

type SoftwareRibbonTab = 'analysis' | 'setup_wizard' | 'tubesheet_map' | 'report_table';

export const EddyfiMagnifiSoftwareView: React.FC<EddyfiMagnifiSoftwareViewProps> = ({
  language,
  instrument,
  inputs,
  output,
  onChangePosition,
  onChangeMode,
  onChangeAlloy,
  onChangeFrequency,
  onToggleMix,
  onPhaseAlign,
  onApplyPreset,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();
  const [ribbonTab, setRibbonTab] = useState<SoftwareRibbonTab>('analysis');
  const [selectedTubeLabel, setSelectedTubeLabel] = useState<string>('R3-C4');
  const [colorPalette, setColorPalette] = useState<'magnifi' | 'thermal' | 'grayscale'>('magnifi');
  const [loggedEntries, setLoggedEntries] = useState<LoggedSoftwareIndication[]>([
    {
      id: 'ind_1',
      tubeOrScanId: 'R3-C4',
      positionMm: 650,
      channel: 'CH1 Diff / MRPC',
      vpp: 5.4,
      phaseDeg: 132,
      wallLossPct: 52,
      codeCode: 'PLG',
      verdict: 'PLUG_OR_REJECT',
    },
    {
      id: 'ind_2',
      tubeOrScanId: 'R3-C6',
      positionMm: 470,
      channel: 'MIX (f1 - k·f2)',
      vpp: 3.9,
      phaseDeg: 114,
      wallLossPct: 36,
      codeCode: 'MON',
      verdict: 'MONITOR',
    },
    {
      id: 'ind_3',
      tubeOrScanId: 'WELD-L1',
      positionMm: 575,
      channel: 'TECA Sharck™ CH12',
      vpp: 6.2,
      phaseDeg: 92,
      wallLossPct: 62,
      codeCode: 'CRK',
      verdict: 'PLUG_OR_REJECT',
    },
  ]);
  const [exportedNote, setExportedNote] = useState<string | null>(null);

  const landmarks = inputs.domain === 'internal' ? ET_INTERNAL_LANDMARKS : ET_EXTERNAL_LANDMARKS;

  // Build C-Scan multi-channel color scale
  const mapIntensityToColor = (intensity: number) => {
    if (colorPalette === 'grayscale') {
      const v = Math.round(25 + intensity * 220);
      return `rgb(${v},${v},${v})`;
    }
    if (colorPalette === 'thermal') {
      if (intensity > 0.68) return '#ef4444';
      if (intensity > 0.42) return '#f59e0b';
      if (intensity > 0.2) return '#3b82f6';
      return '#0f172a';
    }
    // Magnifi classic cyan-green-yellow-crimson palette
    if (intensity > 0.65) return '#fb7185';
    if (intensity > 0.42) return '#fbbf24';
    if (intensity > 0.22) return '#22d3ee';
    if (intensity > 0.1) return '#0e7490';
    return '#081226';
  };

  // Multi-row C-scan raster (24 columns x 8 array coils)
  const arrayCscanCells = useMemo(() => {
    const cells: Array<{ colIdx: number; rowIdx: number; val: number }> = [];
    for (let c = 0; c < 24; c++) {
      const posMm = Math.round((c / 23) * 1000);
      let peak = 0.06;
      for (const lm of landmarks) {
        const dist = Math.abs(posMm - lm.positionMm);
        if (dist < lm.widthMm * 1.4) {
          const baseMag = Math.min(1, lm.severityPct / 70 + (lm.isSupportPlate ? 0.55 : 0.12));
          const attenuated = lm.isSupportPlate && inputs.mixEnabled ? baseMag * 0.36 : baseMag;
          peak = Math.max(peak, attenuated * Math.exp(-(dist * dist) / (2 * (lm.widthMm * 0.55) ** 2)));
        }
      }
      for (let r = 0; r < 8; r++) {
        // Localize cracks/pits to middle array channels (r=2..5), baffles to all rows (0..7)
        const isWide = landmarks.some((lm) => lm.isSupportPlate && Math.abs(posMm - lm.positionMm) < 40);
        const rowMask = isWide ? 0.92 : r >= 2 && r <= 5 ? 1.0 - Math.abs(r - 3.5) * 0.18 : 0.22;
        cells.push({
          colIdx: c,
          rowIdx: r,
          val: Math.min(1, peak * rowMask),
        });
      }
    }
    return cells;
  }, [landmarks, inputs.mixEnabled]);

  const lissajousPath = useMemo(() => {
    if (output.lissajousTrail.length === 0) return '';
    return output.lissajousTrail
      .map((pt, idx) => {
        const sx = 100 + pt.x * 0.85;
        const sy = 95 - pt.y * 0.8;
        return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
      })
      .join(' ');
  }, [output.lissajousTrail]);

  const stripYPath = useMemo(
    () =>
      output.stripChart
        .map((pt, idx) => {
          const sx = 12 + (pt.posMm / 1000) * 320;
          const sy = 44 - Math.max(-36, Math.min(36, pt.yV * 4.2));
          return `${idx === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`;
        })
        .join(' '),
    [output.stripChart]
  );

  const handleLogCurrentPoint = () => {
    const lm = output.activeLandmark;
    const entry: LoggedSoftwareIndication = {
      id: `ind_${Date.now()}`,
      tubeOrScanId: selectedTubeLabel,
      positionMm: inputs.probePositionMm,
      channel: inputs.mixEnabled ? `MIX (${inputs.frequencyKhz}/${inputs.mixFrequencyKhz}kHz)` : `${inputs.mode.toUpperCase()} (${inputs.frequencyKhz}kHz)`,
      vpp: Number(output.amplitudeV.toFixed(2)),
      phaseDeg: output.rotatedPhaseDeg,
      wallLossPct: output.estimatedWallLossPct,
      codeCode:
        output.codeVerdict === 'PLUG_OR_REJECT'
          ? lm?.isCrack
            ? 'CRK'
            : 'PLG'
          : output.codeVerdict === 'MONITOR'
          ? 'MON'
          : 'NDD',
      verdict: output.codeVerdict,
    };
    setLoggedEntries((prev) => [entry, ...prev.slice(0, 7)]);
  };

  const handleExportReport = () => {
    const payload = {
      software: instrument.softwareDisplayName,
      instrument: `${instrument.brand} ${instrument.modelName}`,
      alloy: output.alloy.nameEn,
      technique: inputs.mode,
      frequencyKhz: inputs.frequencyKhz,
      mixEnabled: inputs.mixEnabled,
      skinDepthMm: output.skinDepthMm,
      entries: loggedEntries,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${instrument.id}_magnifi_report.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportedNote(
      isAr
        ? `تم تصدير تقرير ${instrument.softwareDisplayName} (${loggedEntries.length} سجل)`
        : `Exported ${instrument.softwareDisplayName} Inspection Dossier (${loggedEntries.length} entries)`
    );
  };

  const handleSelectTubeCell = (cell: (typeof ET_SOFTWARE_TUBESHEET_DEMO)[number]) => {
    setSelectedTubeLabel(cell.label);
    if (cell.presetId) {
      const preset = ET_PRESET_SCENARIOS.find((p) => p.id === cell.presetId);
      if (preset) onApplyPreset(preset);
    }
  };

  const shellCls = isLight
    ? 'rounded-2xl border border-slate-300 bg-slate-100 text-slate-900 overflow-hidden shadow-md'
    : 'rounded-2xl border border-slate-700 bg-[#060b16] text-slate-100 overflow-hidden shadow-2xl';

  const paneCls = isLight
    ? 'rounded-xl border border-slate-300 bg-white text-slate-900'
    : 'rounded-xl border border-slate-800 bg-[#0b1324] text-slate-100';

  return (
    <div data-testid="eddyfi-magnifi-software-view" className={shellCls}>
      {/* ==================== TOP EDDYFI SOFTWARE WINDOW TITLE BAR ==================== */}
      <div className="bg-gradient-to-r from-[#0b162c] via-[#0e2240] to-[#0b162c] text-white px-4 py-2.5 border-b border-cyan-500/30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/50 flex items-center justify-center shrink-0">
            <Monitor className="w-4 h-4 text-sky-300 shrink-0" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                data-testid="et-software-title-badge"
                className="text-xs sm:text-sm font-black tracking-wide text-sky-200"
              >
                {instrument.softwareDisplayName}
              </span>
              <span className="px-2 py-0.5 rounded bg-sky-500/20 border border-sky-400/40 font-mono text-[10px] font-bold text-sky-300">
                {instrument.modelName} LIVE LINK
              </span>
            </div>
            <p className="text-[11px] text-slate-300">
              {isAr
                ? `واجهة برنامج التحليل والاستحواذ المباشر (${instrument.technologiesAr})`
                : `Live Multi-Channel Acquisition & C-Scan Analysis (${instrument.technologiesEn})`}
            </p>
          </div>
        </div>

        {/* Software Ribbon Tabs */}
        <div className="flex flex-wrap items-center gap-1.5" role="tablist">
          {(
            [
              { id: 'analysis', ar: 'تحليل القنوات Multi-View', en: 'Analysis Layout' },
              { id: 'setup_wizard', ar: 'معالج الإعداد والمجس', en: 'Setup Wizard' },
              { id: 'tubesheet_map', ar: 'خريطة الأنابيب Tubesheet', en: 'Tubesheet / Asset Map' },
              { id: 'report_table', ar: 'جدول التقرير ASME/TEMA', en: 'Report & Entries' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={ribbonTab === tab.id}
              data-testid={`et-software-tab-${tab.id}`}
              onClick={() => setRibbonTab(tab.id)}
              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                ribbonTab === tab.id
                  ? 'bg-sky-400 text-slate-950 border-sky-200 font-black'
                  : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-sky-400/50'
              }`}
            >
              {isAr ? tab.ar : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* ==================== SOFTWARE TOOLBAR & METRICS STRIP ==================== */}
      <div className="px-4 py-2 border-b border-slate-800/70 bg-slate-900/90 text-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="et-sw-mix-btn"
            onClick={onToggleMix}
            className={`px-2.5 py-1 rounded border font-bold cursor-pointer inline-flex items-center gap-1 ${
              inputs.mixEnabled
                ? 'bg-purple-600 text-white border-purple-400'
                : 'bg-slate-950 text-slate-300 border-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>MIX (f₁ - k·f₂): {inputs.mixEnabled ? 'ACTIVE' : 'OFF'}</span>
          </button>

          <button
            type="button"
            data-testid="et-sw-align-btn"
            onClick={onPhaseAlign}
            className="px-2.5 py-1 rounded border border-amber-500/50 bg-slate-950 text-amber-300 font-bold cursor-pointer inline-flex items-center gap-1"
          >
            <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'تصفير أفقي Lift-Off' : 'Horiz Lift-Off'}</span>
          </button>

          <button
            type="button"
            data-testid="et-sw-log-entry-btn"
            onClick={handleLogCurrentPoint}
            className="px-2.5 py-1 rounded border border-emerald-400/50 bg-emerald-500/20 text-emerald-300 font-bold cursor-pointer inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'تسجيل إشارة العيب (+Entry)' : 'Log Flaw (+Entry)'}</span>
          </button>

          <button
            type="button"
            data-testid="et-sw-export-report-btn"
            onClick={handleExportReport}
            className="px-2.5 py-1 rounded border border-sky-400/50 bg-sky-500/20 text-sky-200 font-bold cursor-pointer inline-flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'تصدير تقرير Magnifi' : 'Export Dossier'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span>
            POS: <strong className="text-sky-300">{inputs.probePositionMm}mm</strong>
          </span>
          <span>
            θ: <strong className="text-amber-300">{output.rotatedPhaseDeg}°</strong>
          </span>
          <span>
            Vpp: <strong className="text-emerald-300">{output.amplitudeV.toFixed(1)}V</strong>
          </span>
          <span>
            WT LOSS: <strong className="text-rose-300">{output.estimatedWallLossPct}%</strong>
          </span>
        </div>
      </div>

      {exportedNote && (
        <div className="px-4 py-1.5 bg-emerald-950/60 border-b border-emerald-500/40 text-emerald-200 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{exportedNote}</span>
        </div>
      )}

      {/* ==================== SOFTWARE BODY: LEFT TREE + RIGHT MULTI-VIEW ==================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3 p-3.5">
        {/* LEFT PROJECT EXPLORER TREE (3 Cols) */}
        <aside className={`${paneCls} xl:col-span-3 p-3 space-y-3`}>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-400 border-b border-slate-800/40 pb-2">
            <FolderTree className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'شجرة المشروع والإعداد' : 'Inspection Project Tree'}</span>
          </div>

          <div className="space-y-1.5 text-xs">
            <label className="block space-y-1">
              <span className="text-[11px] font-bold opacity-80">
                {isAr ? 'السبيكة / المعدن:' : 'Specimen Alloy:'}
              </span>
              <select
                data-testid="et-sw-alloy-select"
                value={inputs.alloyId}
                onChange={(e) => onChangeAlloy(e.target.value as EtAlloyId)}
                className="w-full rounded-lg bg-slate-900 border border-slate-700 text-white p-1.5 text-xs"
              >
                {ET_ALLOYS.map((al) => (
                  <option key={al.id} value={al.id}>
                    {isAr ? al.nameAr : al.nameEn}
                  </option>
                ))}
              </select>
            </label>

            <div className="pt-1 space-y-1">
              <span className="text-[11px] font-bold opacity-80 block">
                {isAr ? 'تبديل التقنية والتسلسل الزمني:' : 'Technique & Channel Bank:'}
              </span>
              <div className="grid grid-cols-2 gap-1">
                {(
                  [
                    { id: 'bobbin_diff', label: 'ECT Bobbin' },
                    { id: 'ect_multifreq_mix', label: 'Multi-Freq Mix' },
                    { id: 'eca_tube_array', label: 'DefHi® ECA' },
                    { id: 'rotating_mrpc', label: 'MRPC +Point' },
                    { id: 'rft_carbon_steel', label: 'RFT Steel' },
                    { id: 'nft_fin_fan', label: 'NFT Fin-Fan' },
                    { id: 'mfl_array_tube', label: 'MFL Array' },
                    { id: 'iris_rotary_ut', label: 'IRIS UT' },
                    { id: 'eca_surface_array', label: 'I-Flex® ECA' },
                    { id: 'teca_tangential_weld', label: 'Sharck™ TECA' },
                    { id: 'pec_cui', label: 'Lyft® PECA' },
                    { id: 'conductivity_sort', label: '%IACS Sort' },
                  ] as Array<{ id: EtTechniqueMode; label: string }>
                ).map((tech) => (
                  <button
                    key={tech.id}
                    type="button"
                    data-testid={`et-sw-tech-${tech.id}`}
                    onClick={() => onChangeMode(tech.id)}
                    className={`px-2 py-1 rounded text-[10px] font-bold border text-start cursor-pointer transition ${
                      inputs.mode === tech.id
                        ? 'bg-sky-500 text-slate-950 border-sky-300 font-black'
                        : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-sky-400/50'
                    }`}
                  >
                    {tech.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Active Material Advisory Note inside Magnifi */}
          <div className="rounded-lg bg-slate-950/90 border border-slate-800 p-2.5 text-[11px] space-y-1 text-slate-200">
            <div className="font-mono font-bold text-amber-300">
              {output.alloy.ferromagnetic
                ? isAr
                  ? `تحذير مغناطيسي (μr=${output.alloy.relativePermeability})`
                  : `Magnetic Alloy (μr=${output.alloy.relativePermeability})`
                : `${output.alloy.conductivityIacs}% IACS · ρ=${output.alloy.resistivityMicroOhmCm} μΩ·cm`}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {isAr ? output.alloy.pitfallNoteAr : output.alloy.pitfallNoteEn}
            </p>
          </div>
        </aside>

        {/* RIGHT MULTI-VIEW WORKSPACE (9 Cols) */}
        <div className="xl:col-span-9 space-y-3">
          {ribbonTab === 'analysis' && (
            <div className="space-y-3">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                {/* Lissajous XY Plane (4 cols) */}
                <div className={`${paneCls} lg:col-span-4 p-2.5 space-y-1.5`}>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="font-bold text-sky-400">CH-XY LISSAJOUS</span>
                    <span className="text-amber-300 font-bold">θ={output.rotatedPhaseDeg}°</span>
                  </div>
                  <svg
                    viewBox="0 0 200 190"
                    className="w-full h-44 rounded-lg bg-[#030712] border border-slate-800"
                    role="img"
                    aria-label={isAr ? 'مستوى الممانعة في برنامج Magnifi' : 'Magnifi XY impedance plane'}
                  >
                    <line x1="100" y1="12" x2="100" y2="178" stroke="#1e293b" strokeDasharray="3 3" />
                    <line x1="12" y1="95" x2="188" y2="95" stroke="#1e293b" strokeDasharray="3 3" />
                    <circle cx="100" cy="95" r="38" fill="none" stroke="#0f172a" />
                    <circle cx="100" cy="95" r="74" fill="none" stroke="#0f172a" />
                    {lissajousPath && (
                      <path
                        d={lissajousPath}
                        fill="none"
                        stroke={output.codeVerdict === 'PLUG_OR_REJECT' ? '#fb7185' : '#38bdf8'}
                        strokeWidth="2.3"
                      />
                    )}
                    <circle
                      cx={100 + output.cursorPoint.x * 0.85}
                      cy={95 - output.cursorPoint.y * 0.8}
                      r="4"
                      fill="#fbbf24"
                      stroke="#ffffff"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                {/* Strip Chart + Array C-Scan Stacked (8 cols) */}
                <div className={`${paneCls} lg:col-span-8 p-2.5 space-y-2.5`}>
                  {/* Strip Chart */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="font-bold text-cyan-400 flex items-center gap-1">
                        <Activity className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          MULTI-CH STRIP ({inputs.mode.toUpperCase()}) · f₁={inputs.frequencyKhz}kHz
                        </span>
                      </span>
                      <span className="text-slate-400">0 — 1000 mm</span>
                    </div>
                    <svg
                      viewBox="0 0 344 88"
                      className="w-full h-20 rounded-lg bg-[#030712] border border-slate-800"
                      role="img"
                      aria-label={isAr ? 'مخطط المسح الزمني متعدد القنوات' : 'Multi-channel strip chart'}
                    >
                      <line x1="12" y1="44" x2="332" y2="44" stroke="#1e293b" />
                      <path d={stripYPath} fill="none" stroke="#22d3ee" strokeWidth="1.9" />
                      <line
                        x1={12 + (inputs.probePositionMm / 1000) * 320}
                        y1="6"
                        x2={12 + (inputs.probePositionMm / 1000) * 320}
                        y2="82"
                        stroke="#fbbf24"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                    </svg>
                  </div>

                  {/* High-Res Multi-Channel ECA / PECA / IRIS C-Scan Raster */}
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                      <span className="font-bold text-amber-300 flex items-center gap-1">
                        <Grid className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          {inputs.mode === 'iris_rotary_ut'
                            ? 'IRIS UT D-SCAN PROFILE (360° WALL)'
                            : inputs.mode === 'pec_cui'
                            ? 'LYFT® PECA™ 6-CH C-SCAN THICKNESS MAP'
                            : 'ECA / TE-ARRAY 32-CH C-SCAN MAP'}
                        </span>
                      </span>
                      <div className="flex items-center gap-1">
                        {(['magnifi', 'thermal', 'grayscale'] as const).map((pal) => (
                          <button
                            key={pal}
                            type="button"
                            onClick={() => setColorPalette(pal)}
                            className={`px-1.5 py-0.5 rounded text-[9px] border cursor-pointer ${
                              colorPalette === pal
                                ? 'bg-sky-500 text-slate-950 border-sky-300 font-bold'
                                : 'bg-slate-900 text-slate-400 border-slate-700'
                            }`}
                          >
                            {pal.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>

                    <svg
                      data-testid="et-software-cscan-svg"
                      viewBox="0 0 360 94"
                      className="w-full h-24 rounded-lg bg-[#030712] border border-slate-800"
                      role="img"
                      aria-label={isAr ? 'خريطة C-Scan ملونة لقنوات المصفوفة' : 'Multi-channel C-Scan color raster map'}
                    >
                      {arrayCscanCells.map((cell) => (
                        <rect
                          key={`${cell.colIdx}-${cell.rowIdx}`}
                          x={8 + cell.colIdx * 14.3}
                          y={8 + cell.rowIdx * 9.8}
                          width="13.2"
                          height="8.8"
                          rx="1.2"
                          fill={mapIntensityToColor(cell.val)}
                        />
                      ))}
                      <line
                        x1={8 + (inputs.probePositionMm / 1000) * 343}
                        y1="4"
                        x2={8 + (inputs.probePositionMm / 1000) * 343}
                        y2="90"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Quick Landmarks & Position Scrub inside Magnifi */}
              <div className={`${paneCls} p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="font-bold">
                      {isAr ? 'مؤشر المسح في Magnifi (0–1000 mm):' : 'Magnifi Data Cursor Position:'}
                    </span>
                    <span className="text-sky-400 font-bold">{inputs.probePositionMm} mm</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1000}
                    step={5}
                    value={inputs.probePositionMm}
                    aria-label={isAr ? 'تحريك مؤشر Magnifi' : 'Magnifi cursor position'}
                    onChange={(e) => onChangePosition(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {landmarks.map((lm) => (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => onChangePosition(lm.positionMm)}
                      className={`px-2 py-1 rounded text-[10px] font-bold border cursor-pointer ${
                        Math.abs(inputs.probePositionMm - lm.positionMm) <= 20
                          ? 'bg-sky-500 text-slate-950 border-sky-300'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      {lm.positionMm}mm ({lm.side})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {ribbonTab === 'setup_wizard' && (
            <div className={`${paneCls} p-4 space-y-4`} data-testid="et-software-setup-wizard">
              <div className="flex items-center gap-2 text-sm font-black text-sky-400">
                <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? `معالج إعداد ${instrument.softwareDisplayName}: خطوات تشغيل الجهاز على أي معدن`
                    : `${instrument.softwareDisplayName} Guided Inspection Setup Wizard`}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 text-slate-200">
                  <div className="font-mono font-bold text-amber-300">STEP 1 · HARDWARE & PROBE</div>
                  <p>
                    {isAr
                      ? `المقبس: ${instrument.connectorBadge} — يتعرف تلقائياً على شريحة EEPROM في المجس ويضبط القنوات (${instrument.maxArrayChannels} ch max).`
                      : `Port: ${instrument.connectorBadge} — auto-reads probe EEPROM ID and configures up to ${instrument.maxArrayChannels} array channels.`}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 text-slate-200">
                  <div className="font-mono font-bold text-cyan-300">STEP 2 · FREQUENCY f90</div>
                  <p>
                    {isAr
                      ? `التوصيلية ${output.alloy.conductivityIacs}% IACS والسمك ${output.wallThicknessMm}mm: عمق δ=${output.skinDepthMm.toFixed(2)}mm.`
                      : `Alloy ${output.alloy.conductivityIacs}% IACS, Wall ${output.wallThicknessMm}mm: Skin depth δ=${output.skinDepthMm.toFixed(2)}mm.`}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeFrequency(
                        Math.max(
                          2,
                          Math.min(
                            400,
                            Math.round((3 * output.alloy.resistivityMicroOhmCm) / Math.max(0.5, output.wallThicknessMm ** 2))
                          )
                        )
                      )
                    }
                    className="px-2.5 py-1 rounded bg-cyan-500 text-slate-950 font-black text-[11px] cursor-pointer inline-flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'ضبط التردد الموصى f90 تلقائياً' : 'Auto-Compute Optimal f90'}</span>
                  </button>
                </div>

                <div className="rounded-xl bg-slate-950/90 border border-slate-800 p-3 space-y-2 text-slate-200">
                  <div className="font-mono font-bold text-emerald-300">STEP 3 · SMARTMIX & GATE</div>
                  <p>
                    {isAr
                      ? 'فعّل Mix Channel في المبادلات الحرارية لطرح إشارة الدعم الحديدية Baffle Plate بنسبة >80%.'
                      : 'Engage Mix Channel on heat exchangers to cancel carbon steel support plates (>80%).'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {ribbonTab === 'tubesheet_map' && (
            <div className={`${paneCls} p-4 space-y-3`} data-testid="et-software-tubesheet-map">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-black text-cyan-400">
                  <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr
                      ? 'خريطة حزمة المبادل الحراري التفاعلية (Tubesheet Map — اضغط أي أنبوب لتحميل مسحه)'
                      : 'Interactive Bundle Tubesheet Map (Click Any Tube to Inspect in Magnifi)'}
                  </span>
                </div>
                <span className="font-mono text-xs text-amber-300">
                  {isAr ? `الأنبوب النشط: ${selectedTubeLabel}` : `Selected Tube: ${selectedTubeLabel}`}
                </span>
              </div>

              <div className="grid grid-cols-8 gap-1.5 max-w-2xl">
                {ET_SOFTWARE_TUBESHEET_DEMO.map((cell) => {
                  const isSel = cell.label === selectedTubeLabel;
                  const tone =
                    cell.status === 'plugged_prior'
                      ? 'bg-slate-700 text-slate-300 border-slate-500'
                      : cell.status === 'plug_40_plus'
                      ? 'bg-rose-500/85 text-white border-rose-300'
                      : cell.status === 'baffle_fret'
                      ? 'bg-purple-500/80 text-white border-purple-300'
                      : cell.status === 'monitor_20_39'
                      ? 'bg-amber-400 text-slate-950 border-amber-200'
                      : 'bg-emerald-500/25 text-emerald-200 border-emerald-500/40';
                  return (
                    <button
                      key={cell.label}
                      type="button"
                      data-testid={`et-tubesheet-cell-${cell.label}`}
                      onClick={() => handleSelectTubeCell(cell)}
                      className={`p-1.5 rounded-lg border text-center font-mono text-[10px] font-bold cursor-pointer transition ${tone} ${
                        isSel ? 'ring-2 ring-white scale-[1.03]' : ''
                      }`}
                    >
                      <div className="leading-tight">{cell.label}</div>
                      <div className="text-[9px] opacity-90">
                        {cell.status === 'plugged_prior'
                          ? 'PLGD'
                          : cell.wallLossPct > 0
                          ? `${cell.wallLossPct}%`
                          : 'OK'}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 text-[11px] font-mono pt-1">
                <span className="text-rose-400">■ ≥40% PLUG (TEMA)</span>
                <span className="text-purple-300">■ 36% BAFFLE MIX</span>
                <span className="text-amber-300">■ 20–39% MONITOR</span>
                <span className="text-emerald-300">■ &lt;20% SOUND</span>
                <span className="text-slate-400">■ PREVIOUSLY PLUGGED</span>
              </div>
            </div>
          )}

          {ribbonTab === 'report_table' && (
            <div className={`${paneCls} p-4 space-y-3`} data-testid="et-software-report-table">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-black text-emerald-400">
                  <FileSpreadsheet className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr
                      ? 'جدول توثيق الإشارات والعيوب المعتمد (ASME Sec. V / TEMA Report Table)'
                      : 'ASME Sec. V / TEMA Logged Indications Table'}
                  </span>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  {loggedEntries.length} {isAr ? 'مؤشر مسجل' : 'logged entries'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-start border-collapse font-mono tabular-nums">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400">
                      <th className="py-1.5 px-2 text-start">TUBE / WELD</th>
                      <th className="py-1.5 px-2 text-start">LOC (mm)</th>
                      <th className="py-1.5 px-2 text-start">CHANNEL</th>
                      <th className="py-1.5 px-2 text-start">Vpp</th>
                      <th className="py-1.5 px-2 text-start">PHASE</th>
                      <th className="py-1.5 px-2 text-start">% LOSS</th>
                      <th className="py-1.5 px-2 text-start">CODE</th>
                      <th className="py-1.5 px-2 text-start">DISPOSITION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loggedEntries.map((row) => (
                      <tr key={row.id} className="border-b border-slate-800/70">
                        <td className="py-1.5 px-2 font-bold text-sky-300">{row.tubeOrScanId}</td>
                        <td className="py-1.5 px-2">{row.positionMm} mm</td>
                        <td className="py-1.5 px-2">{row.channel}</td>
                        <td className="py-1.5 px-2">{row.vpp.toFixed(1)} V</td>
                        <td className="py-1.5 px-2 text-amber-300">{row.phaseDeg}°</td>
                        <td className="py-1.5 px-2 font-bold">{row.wallLossPct}%</td>
                        <td className="py-1.5 px-2">{row.codeCode}</td>
                        <td className="py-1.5 px-2">
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-black ${
                              row.verdict === 'PLUG_OR_REJECT'
                                ? 'bg-rose-500/20 text-rose-300'
                                : row.verdict === 'MONITOR'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-emerald-500/20 text-emerald-300'
                            }`}
                          >
                            {row.verdict}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Persistent Live Status Footer Bar inside Software */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/90 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
            <div className="flex items-center gap-2">
              {output.codeVerdict === 'PLUG_OR_REJECT' ? (
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" aria-hidden="true" />
              ) : (
                <Database className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
              )}
              <span>{isAr ? output.verdictTitleAr : output.verdictTitleEn}</span>
            </div>
            <span className="text-sky-300">
              {instrument.modelName} · {inputs.alloyId.toUpperCase()} · δ={output.skinDepthMm.toFixed(2)}mm
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
