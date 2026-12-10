import React, { useMemo, useState } from 'react';
import {
  Cable,
  CheckCircle2,
  Cpu,
  Layers,
  Play,
  Radio,
  ShieldAlert,
  Wrench,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';
import {
  ET_ALLOYS,
  ET_COIL_TOPOLOGIES,
  ET_HARDWARE_WIRING_GUIDES,
  ET_MODERN_INSTRUMENTS,
  EtAlloyId,
  EtAlloySpec,
  EtCoilTopologyId,
  EtInstrumentModelId,
} from '../../../data/eddyCurrentEngine';

export interface EtConnectionsAndWiringStudioProps {
  language: Language;
  activeInstrumentId: EtInstrumentModelId;
  activeAlloyId: EtAlloyId;
  onSelectInstrument: (id: EtInstrumentModelId) => void;
  onLoadAlloyIntoConsole: (alloy: EtAlloySpec) => void;
}

type StudioSubSection = 'hardware_wiring' | 'coil_circuits' | 'metals_matrix';
type AlloyCategoryFilter = 'all' | 'ferromagnetic' | 'lightly_magnetic' | 'non_ferro_low_cond' | 'non_ferro_high_cond';

export const EtConnectionsAndWiringStudio: React.FC<EtConnectionsAndWiringStudioProps> = ({
  language,
  activeInstrumentId,
  activeAlloyId,
  onSelectInstrument,
  onLoadAlloyIntoConsole,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();

  const [section, setSection] = useState<StudioSubSection>('hardware_wiring');
  const [selectedChainNodeId, setSelectedChainNodeId] = useState<string>('');
  const [selectedCoilId, setSelectedCoilId] = useState<EtCoilTopologyId>('differential_bridge');
  const [alloyFilter, setAlloyFilter] = useState<AlloyCategoryFilter>('all');

  const wiringGuide = useMemo(
    () =>
      ET_HARDWARE_WIRING_GUIDES.find((g) => g.instrumentId === activeInstrumentId) ??
      ET_HARDWARE_WIRING_GUIDES[0],
    [activeInstrumentId]
  );

  const activeNode = useMemo(() => {
    const found = wiringGuide.chainNodes.find((n) => n.id === selectedChainNodeId);
    return found ?? wiringGuide.chainNodes[1] ?? wiringGuide.chainNodes[0];
  }, [wiringGuide, selectedChainNodeId]);

  const activeCoil = useMemo(
    () => ET_COIL_TOPOLOGIES.find((c) => c.id === selectedCoilId) ?? ET_COIL_TOPOLOGIES[0],
    [selectedCoilId]
  );

  const filteredAlloys = useMemo(() => {
    if (alloyFilter === 'all') return ET_ALLOYS;
    return ET_ALLOYS.filter((a) => a.category === alloyFilter);
  }, [alloyFilter]);

  const cardCls = isLight
    ? 'rounded-2xl border border-slate-300 bg-white text-slate-900 p-4 space-y-4 shadow-sm'
    : 'rounded-2xl border border-slate-800 bg-[#080f1f] text-slate-100 p-4 space-y-4';

  const boxCls = isLight
    ? 'rounded-xl border border-slate-200 bg-slate-50 text-slate-900'
    : 'rounded-xl border border-slate-800 bg-slate-950/85 text-slate-100';

  return (
    <div data-testid="et-connections-wiring-studio" className={cardCls}>
      {/* Top Studio Header & Sub-Section Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800/40 pb-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
            <Cable className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'دليل التوصيلات الهندسية، شرائح الملفات الداخلية، ومصفوفة جميع المعادن والتكنيكات'
                : 'Hardware Wiring Topologies, Internal Coil Circuits & Complete Metals Matrix'}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-black">
            {isAr
              ? 'كيف يتم توصيل الأجهزة والمجسات بالإنكودر والشواهد — واختيار التكنيك المناسب لكل معدن'
              : 'Instrument-to-Probe Cabling, Pinouts, Bridge Circuits & Multi-Metal Selection Guide'}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'hardware_wiring', ar: '1. توصيلات الأجهزة والمخارج', en: '1. Device Wiring & Pinouts', icon: Cable },
              { id: 'coil_circuits', ar: '2. دوائر الملفات الداخلية', en: '2. Coil Schematics', icon: Cpu },
              { id: 'metals_matrix', ar: '3. جدول جميع المعادن والتكنيكات (13)', en: '3. All 13 Metals Matrix', icon: Layers },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`et-wiring-tab-${tab.id}`}
                onClick={() => setSection(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer inline-flex items-center gap-1.5 ${
                  section === tab.id
                    ? 'bg-amber-400 text-slate-950 border-amber-300 font-black'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-amber-400/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? tab.ar : tab.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ====================================================================
          TAB 1: DEVICE WIRING, CABLE CHAIN, PINOUT TABLE & GROUNDING
         ==================================================================== */}
      {section === 'hardware_wiring' && (
        <div className="space-y-4" data-testid="et-wiring-hardware-section">
          {/* Device Selector Chips */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-cyan-400">
              {isAr ? 'اختر الجهاز لعرض توصيلاته:' : 'Select Instrument Architecture:'}
            </span>
            {ET_MODERN_INSTRUMENTS.map((inst) => (
              <button
                key={inst.id}
                type="button"
                data-testid={`et-wiring-inst-${inst.id}`}
                onClick={() => {
                  onSelectInstrument(inst.id);
                  setSelectedChainNodeId('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                  inst.id === activeInstrumentId
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-black'
                    : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400/50'
                }`}
              >
                {inst.modelName}
              </button>
            ))}
          </div>

          {/* Interactive Signal Flow Diagram Chain */}
          <div className={`${boxCls} p-3.5 space-y-3`}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
              <span className="font-bold text-amber-300">
                {wiringGuide.instrumentName} · {wiringGuide.primaryPortLabel}
              </span>
              <span className="text-cyan-300">{wiringGuide.pcSoftwareLink}</span>
            </div>

            {/* Interactive SVG System Wiring Block Diagram */}
            <svg
              data-testid="et-wiring-diagram-svg"
              viewBox="0 0 680 128"
              className="w-full h-auto rounded-xl bg-[#040914] border border-slate-800"
              role="img"
              aria-label={
                isAr
                  ? `مخطط التوصيل الكهربائي لجهاز ${wiringGuide.instrumentName}`
                  : `${wiringGuide.instrumentName} signal & cable connection schematic`
              }
            >
              {/* Shielded grounding bus line */}
              <line x1="35" y1="108" x2="645" y2="108" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 3" />
              <text x="340" y="121" textAnchor="middle" fill="#64748b" fontSize="8.5" fontFamily="monospace">
                SHIELD / CHASSIS EARTH BOND (COAXIAL DRAIN) + QUADRATURE ENCODER SYNC
              </text>

              {wiringGuide.chainNodes.map((node, idx) => {
                const count = wiringGuide.chainNodes.length;
                const slotW = 630 / count;
                const x = 25 + idx * slotW;
                const boxW = slotW - 18;
                const isSel = node.id === activeNode.id;
                return (
                  <g key={node.id}>
                    {idx < count - 1 && (
                      <g>
                        <line
                          x1={x + boxW}
                          y1="54"
                          x2={x + slotW}
                          y2="54"
                          stroke="#22d3ee"
                          strokeWidth="2.4"
                        />
                        <polygon
                          points={`${x + slotW},54 ${x + slotW - 6},49 ${x + slotW - 6},59`}
                          fill="#22d3ee"
                        />
                      </g>
                    )}
                    <rect
                      x={x}
                      y="18"
                      width={boxW}
                      height="72"
                      rx="8"
                      fill={isSel ? '#0c2340' : '#0b1220'}
                      stroke={isSel ? '#fbbf24' : '#334155'}
                      strokeWidth={isSel ? '2.2' : '1.3'}
                    />
                    <text
                      x={x + boxW / 2}
                      y="36"
                      textAnchor="middle"
                      fill="#38bdf8"
                      fontSize="8.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {node.specBadge}
                    </text>
                    <text
                      x={x + boxW / 2}
                      y="56"
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="8.5"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {node.stageLabelEn.slice(0, 18)}
                    </text>
                    <text
                      x={x + boxW / 2}
                      y="74"
                      textAnchor="middle"
                      fill="#94a3b8"
                      fontSize="7.2"
                      fontFamily="monospace"
                    >
                      {node.partNameEn.slice(0, 20)}
                    </text>
                    <line x1={x + boxW / 2} y1="90" x2={x + boxW / 2} y2="108" stroke="#475569" strokeWidth="1" />
                  </g>
                );
              })}
            </svg>

            {/* Clickable Stage Node Pills + Detailed Bilingual Explanation */}
            <div className="flex flex-wrap gap-1.5">
              {wiringGuide.chainNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  data-testid={`et-wiring-node-${node.id}`}
                  onClick={() => setSelectedChainNodeId(node.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition ${
                    node.id === activeNode.id
                      ? 'bg-amber-400 text-slate-950 border-amber-200'
                      : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400/60'
                  }`}
                >
                  {isAr ? node.stageLabelAr : node.stageLabelEn}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-slate-900/90 border border-cyan-500/35 p-3 text-xs space-y-1 text-slate-200">
              <div className="font-black text-cyan-300">
                {isAr ? activeNode.partNameAr : activeNode.partNameEn} ({activeNode.specBadge})
              </div>
              <p className="leading-relaxed">
                {isAr ? activeNode.explanationAr : activeNode.explanationEn}
              </p>
            </div>
          </div>

          {/* Connector Pinout Table + Grounding Best Practice */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
            <div className={`${boxCls} lg:col-span-8 p-3.5 space-y-2`}>
              <div className="text-xs font-mono font-bold text-cyan-400">
                {isAr ? `جدول أطراف الموصّل (Pinout) — ${wiringGuide.primaryPortLabel}` : `Connector Pinout Map — ${wiringGuide.primaryPortLabel}`}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-start border-collapse">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400 font-mono">
                      <th className="py-1.5 px-2 text-start">PIN / BANK</th>
                      <th className="py-1.5 px-2 text-start">SIGNAL</th>
                      <th className="py-1.5 px-2 text-start">{isAr ? 'الوظيفة الهندسية' : 'Engineering Function'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wiringGuide.pins.map((pin) => (
                      <tr key={pin.pinRange} className="border-b border-slate-800/60">
                        <td className="py-1.5 px-2 font-mono font-bold text-amber-300">{pin.pinRange}</td>
                        <td className="py-1.5 px-2 font-mono text-cyan-300">{pin.signalName}</td>
                        <td className="py-1.5 px-2 opacity-90">{isAr ? pin.purposeAr : pin.purposeEn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={`${boxCls} lg:col-span-4 p-3.5 flex flex-col justify-between space-y-2`}>
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                  <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'ملاحظة التأريض وعزل التشويش' : 'Field Shielding & Grounding Note'}</span>
                </div>
                <p className="text-xs leading-relaxed opacity-90">
                  {isAr ? wiringGuide.groundingTipAr : wiringGuide.groundingTipEn}
                </p>
              </div>
              <div className="rounded-lg bg-slate-900 border border-slate-700 p-2 text-[11px] font-mono text-slate-300">
                AUX: {wiringGuide.auxiliaryPortLabel}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TAB 2: INTERNAL COIL WIRING TOPOLOGIES & BRIDGE SCHEMATICS
         ==================================================================== */}
      {section === 'coil_circuits' && (
        <div className="space-y-4" data-testid="et-wiring-coils-section">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {ET_COIL_TOPOLOGIES.map((coil) => (
              <button
                key={coil.id}
                type="button"
                data-testid={`et-coil-topology-${coil.id}`}
                onClick={() => setSelectedCoilId(coil.id)}
                className={`p-2.5 rounded-xl border text-start cursor-pointer transition space-y-1 ${
                  coil.id === selectedCoilId
                    ? 'bg-cyan-500/15 border-cyan-400 text-cyan-200'
                    : isLight
                    ? 'bg-slate-50 border-slate-200 text-slate-800 hover:border-cyan-400/60'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="text-xs font-black">{isAr ? coil.titleAr : coil.titleEn}</div>
                <div className="text-[10px] font-mono text-amber-300">{coil.usedInModes}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className={`${boxCls} lg:col-span-6 p-3.5 space-y-2`}>
              <div className="text-xs font-mono font-bold text-cyan-400">
                {isAr ? 'مخطط الدائرة الكهربائية للمجس:' : 'Internal Coil Electrical Bridge Schematic:'}
              </div>

              <svg
                data-testid="et-coil-schematic-svg"
                viewBox="0 0 380 175"
                className="w-full h-44 rounded-xl bg-[#030712] border border-slate-800"
                role="img"
                aria-label={isAr ? activeCoil.titleAr : activeCoil.titleEn}
              >
                <text x="16" y="20" fill="#fbbf24" fontSize="9.5" fontFamily="monospace">
                  {activeCoil.titleEn.slice(0, 44)}
                </text>

                {selectedCoilId === 'differential_bridge' ? (
                  <g>
                    <circle cx="48" cy="88" r="18" fill="none" stroke="#38bdf8" strokeWidth="2" />
                    <text x="48" y="92" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                      ~AC
                    </text>
                    <line x1="66" y1="88" x2="115" y2="88" stroke="#94a3b8" strokeWidth="1.8" />
                    {/* Differential opposed coils */}
                    <rect x="115" y="42" width="54" height="32" rx="4" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                    <text x="142" y="61" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">
                      +COIL L1
                    </text>
                    <rect x="115" y="96" width="54" height="32" rx="4" fill="#1e293b" stroke="#22d3ee" strokeWidth="2" />
                    <text x="142" y="115" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">
                      -COIL L2
                    </text>
                    <line x1="169" y1="58" x2="238" y2="82" stroke="#fbbf24" strokeWidth="2" />
                    <line x1="169" y1="112" x2="238" y2="92" stroke="#22d3ee" strokeWidth="2" />
                    <polygon points="238,66 292,88 238,110" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
                    <text x="260" y="91" textAnchor="middle" fill="#34d399" fontSize="8.5" fontFamily="monospace">
                      ΔZ
                    </text>
                    <line x1="292" y1="88" x2="360" y2="88" stroke="#34d399" strokeWidth="2" />
                    <text x="326" y="78" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace">
                      FIG-8
                    </text>
                  </g>
                ) : selectedCoilId === 'reflection_driver_pickup' ? (
                  <g>
                    <rect x="26" y="42" width="90" height="86" rx="6" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
                    <text x="71" y="64" textAnchor="middle" fill="#fbbf24" fontSize="9" fontFamily="monospace">
                      DRIVER TX
                    </text>
                    <text x="71" y="82" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                      Outer Primary
                    </text>
                    <line x1="116" y1="85" x2="178" y2="85" stroke="#fbbf24" strokeDasharray="4 2" strokeWidth="2" />
                    <rect x="178" y="48" width="94" height="74" rx="6" fill="#0f172a" stroke="#22d3ee" strokeWidth="2" />
                    <text x="225" y="74" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">
                      PICKUP RX
                    </text>
                    <text x="225" y="94" textAnchor="middle" fill="#34d399" fontSize="7.5" fontFamily="monospace">
                      Isolated Core
                    </text>
                    <line x1="272" y1="85" x2="352" y2="85" stroke="#34d399" strokeWidth="2" />
                  </g>
                ) : selectedCoilId === 'rft_remote_field' ? (
                  <g>
                    <rect x="20" y="38" width="340" height="12" fill="#334155" />
                    <rect x="20" y="120" width="340" height="12" fill="#334155" />
                    <rect x="44" y="64" width="36" height="40" rx="4" fill="#f59e0b" />
                    <text x="62" y="88" textAnchor="middle" fill="#020617" fontSize="8" fontWeight="bold" fontFamily="monospace">
                      EXC
                    </text>
                    <rect x="268" y="64" width="36" height="40" rx="4" fill="#22d3ee" />
                    <text x="286" y="88" textAnchor="middle" fill="#020617" fontSize="8" fontWeight="bold" fontFamily="monospace">
                      RX
                    </text>
                    <path d="M 62 64 C 82 14, 266 14, 286 64" fill="none" stroke="#34d399" strokeWidth="2.4" strokeDasharray="5 3" />
                    <text x="174" y="90" textAnchor="middle" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">
                      ≥ 2.5 OD SPACING (2δ DOUBLE-WALL)
                    </text>
                  </g>
                ) : selectedCoilId === 'eca_teca_array' ? (
                  <g>
                    <rect x="22" y="42" width="102" height="86" rx="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                    <text x="73" y="74" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                      SmartMUX™
                    </text>
                    <text x="73" y="94" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
                      TIME-SLOT CLK
                    </text>
                    <line x1="124" y1="64" x2="175" y2="64" stroke="#fbbf24" strokeWidth="2" />
                    <line x1="124" y1="86" x2="175" y2="86" stroke="#22d3ee" strokeWidth="2" />
                    <line x1="124" y1="108" x2="175" y2="108" stroke="#34d399" strokeWidth="2" />
                    {/* Coil Array Matrix */}
                    {Array.from({ length: 12 }, (_, idx) => {
                      const col = idx % 4;
                      const row = Math.floor(idx / 4);
                      return (
                        <circle
                          key={idx}
                          cx={200 + col * 24}
                          cy={58 + row * 26}
                          r="8"
                          fill="#1e293b"
                          stroke={row === 1 ? '#fbbf24' : '#38bdf8'}
                          strokeWidth="1.8"
                        />
                      );
                    })}
                    <text x="236" y="142" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="monospace">
                      32–128 COILS + WHEEL ENCODER
                    </text>
                  </g>
                ) : selectedCoilId === 'pec_pulsed' ? (
                  <g>
                    <path d="M 24 104 L 54 104 L 54 52 L 106 52 L 106 104 L 136 104" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
                    <text x="80" y="44" textAnchor="middle" fill="#fbbf24" fontSize="8" fontFamily="monospace">
                      STEP PULSE SHUTOFF
                    </text>
                    <rect x="160" y="42" width="194" height="22" fill="#334155" />
                    <text x="257" y="56" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">
                      CLADDING + ROCKWOOL (100mm)
                    </text>
                    <rect x="160" y="76" width="194" height="44" fill="#1e293b" stroke="#475569" />
                    <path d="M 164 82 Q 250 112 346 116" fill="none" stroke="#34d399" strokeWidth="2.3" />
                    <text x="257" y="138" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="monospace">
                      DECAY KNEE TIME τ_end ∝ WT²
                    </text>
                  </g>
                ) : (
                  <g>
                    <circle cx="48" cy="88" r="18" fill="none" stroke="#38bdf8" strokeWidth="2" />
                    <text x="48" y="92" textAnchor="middle" fill="#38bdf8" fontSize="9" fontFamily="monospace">
                      ~AC
                    </text>
                    <line x1="66" y1="88" x2="115" y2="88" stroke="#94a3b8" strokeWidth="1.8" />
                    <rect x="115" y="44" width="66" height="32" rx="4" fill="#1e293b" stroke="#22d3ee" strokeWidth="2" />
                    <text x="148" y="64" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">
                      ACTIVE
                    </text>
                    <rect x="115" y="96" width="66" height="32" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
                    <text x="148" y="116" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                      DUMMY REF
                    </text>
                    <line x1="181" y1="60" x2="290" y2="88" stroke="#22d3ee" strokeWidth="2" />
                    <line x1="181" y1="112" x2="290" y2="88" stroke="#64748b" strokeWidth="1.8" />
                    <text x="320" y="92" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="monospace">
                      ABS Z₀
                    </text>
                  </g>
                )}

                <text x="16" y="164" fill="#94a3b8" fontSize="7.6" fontFamily="monospace">
                  {activeCoil.wiringFlowText}
                </text>
              </svg>
            </div>

            <div className={`${boxCls} lg:col-span-6 p-4 flex flex-col justify-between space-y-3`}>
              <div className="space-y-2">
                <h5 className="text-sm font-black text-amber-300">
                  {isAr ? activeCoil.titleAr : activeCoil.titleEn}
                </h5>
                <p className="text-xs leading-relaxed opacity-90">
                  {isAr ? activeCoil.circuitSummaryAr : activeCoil.circuitSummaryEn}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg bg-emerald-950/30 border border-emerald-500/40 p-2.5 space-y-1">
                  <div className="font-bold text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'أفضل تطبيق هندسي:' : 'Ideal Application:'}</span>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-200">
                    {isAr ? activeCoil.bestForAr : activeCoil.bestForEn}
                  </p>
                </div>

                <div className="rounded-lg bg-amber-950/30 border border-amber-500/40 p-2.5 space-y-1">
                  <div className="font-bold text-amber-300 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? 'نقطة الحذر الهندسي:' : 'Critical Limitation:'}</span>
                  </div>
                  <p className="text-[11px] leading-snug text-slate-200">
                    {isAr ? activeCoil.limitationAr : activeCoil.limitationEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TAB 3: ALL 13 METALS × TECHNIQUES & EDDYFI PROBES MATRIX
         ==================================================================== */}
      {section === 'metals_matrix' && (
        <div className="space-y-3" data-testid="et-wiring-metals-section">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', ar: 'جميع المعادن (13)', en: 'All Metals (13)' },
                  { id: 'non_ferro_high_cond', ar: 'موصلية عالية (نحاس/ألومنيوم)', en: 'High %IACS (Cu/Al)' },
                  { id: 'non_ferro_low_cond', ar: 'غير مغناطيسي (ستانلس/إنكونيل/تي)', en: 'Non-Ferro (SS/Ti/Inconel)' },
                  { id: 'lightly_magnetic', ar: 'مغناطيسي جزئياً (دوبلكس/مونيل)', en: 'Half-Magnetic (Duplex/Monel)' },
                  { id: 'ferromagnetic', ar: 'حديد مغناطيسي (كربون/زهر)', en: 'Ferromagnetic (Carbon/Cast Iron)' },
                ] as const
              ).map((flt) => (
                <button
                  key={flt.id}
                  type="button"
                  data-testid={`et-metals-filter-${flt.id}`}
                  onClick={() => setAlloyFilter(flt.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer transition ${
                    alloyFilter === flt.id
                      ? 'bg-cyan-500 text-slate-950 border-cyan-300 font-black'
                      : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400/50'
                  }`}
                >
                  {isAr ? flt.ar : flt.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {filteredAlloys.map((alloy) => {
              const isCurr = alloy.id === activeAlloyId;
              return (
                <div
                  key={alloy.id}
                  data-testid={`et-metal-card-${alloy.id}`}
                  className={`${boxCls} p-3 flex flex-col justify-between gap-2.5 ${
                    isCurr ? 'ring-2 ring-amber-400' : ''
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-xs font-black leading-snug">
                        {isAr ? alloy.nameAr : alloy.nameEn}
                      </h5>
                      <span
                        className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono font-bold shrink-0 ${
                          alloy.ferromagnetic
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        }`}
                      >
                        μr={alloy.relativePermeability}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-[10px] font-mono text-cyan-300 tabular-nums">
                      <span>{alloy.conductivityIacs}% IACS</span>
                      <span>·</span>
                      <span>ρ={alloy.resistivityMicroOhmCm} μΩ·cm</span>
                      <span>·</span>
                      <span>WT≈{alloy.typicalWallMm}mm</span>
                    </div>

                    <div className="text-[11px] font-bold text-amber-300">
                      <Wrench className="w-3 h-3 inline me-1 shrink-0" aria-hidden="true" />
                      {isAr ? alloy.recommendedTechAr : alloy.recommendedTechEn}
                    </div>

                    <div className="text-[11px] opacity-85">
                      <Radio className="w-3 h-3 inline me-1 shrink-0 text-sky-400" aria-hidden="true" />
                      {isAr ? alloy.recommendedProbeAr : alloy.recommendedProbeEn}
                    </div>

                    <p className="text-[10.5px] opacity-75 leading-relaxed">
                      {isAr ? alloy.pitfallNoteAr : alloy.pitfallNoteEn}
                    </p>
                  </div>

                  <button
                    type="button"
                    data-testid={`et-metal-load-${alloy.id}`}
                    onClick={() => onLoadAlloyIntoConsole(alloy)}
                    className="w-full py-1.5 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px] cursor-pointer flex items-center justify-center gap-1.5 transition"
                  >
                    <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isAr ? 'تحميل هذا المعدن + الجهاز المثالي للفحص' : 'Load Alloy & Ideal Technique'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
