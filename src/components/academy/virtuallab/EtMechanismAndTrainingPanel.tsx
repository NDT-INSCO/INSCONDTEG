import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Play,
  Target,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';
import {
  ET_MECHANISM_STEPS,
  ET_PRESET_SCENARIOS,
  ET_TRAINING_MISSIONS,
  EtInstrumentInputs,
  EtInstrumentModelId,
  EtPresetScenario,
  EtSimulationOutput,
} from '../../../data/eddyCurrentEngine';

export interface EtMechanismAndTrainingPanelProps {
  language: Language;
  instrumentId: EtInstrumentModelId;
  inputs: EtInstrumentInputs;
  output: EtSimulationOutput;
  onApplyPreset: (preset: EtPresetScenario) => void;
  onSelectInstrument: (id: EtInstrumentModelId) => void;
  onMissionVerified?: (missionId: string) => void;
}

export const EtMechanismAndTrainingPanel: React.FC<EtMechanismAndTrainingPanelProps> = ({
  language,
  instrumentId,
  inputs,
  output,
  onApplyPreset,
  onSelectInstrument,
  onMissionVerified,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();

  const [activeSubTab, setActiveSubTab] = useState<'mechanism' | 'missions'>('mechanism');
  const [selectedStepNum, setSelectedStepNum] = useState<number>(4);
  const [demoCondition, setDemoCondition] = useState<'sound' | 'crack' | 'od_pit'>('crack');
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);
  const [missionFeedback, setMissionFeedback] = useState<{
    missionId: string;
    passed: boolean;
    message: string;
  } | null>(null);

  const activeStep = useMemo(
    () =>
      ET_MECHANISM_STEPS.find((s) => s.stepNumber === selectedStepNum) ?? ET_MECHANISM_STEPS[3],
    [selectedStepNum]
  );

  const missionProgressMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const m of ET_TRAINING_MISSIONS) {
      map[m.id] = completedMissions.includes(m.id) || m.verify(inputs, output, instrumentId);
    }
    return map;
  }, [completedMissions, inputs, output, instrumentId]);

  const completedCount = Object.values(missionProgressMap).filter(Boolean).length;

  const handleLoadMissionPreset = (presetId: string, recInst: EtInstrumentModelId) => {
    const preset = ET_PRESET_SCENARIOS.find((p) => p.id === presetId);
    onSelectInstrument(recInst);
    if (preset) {
      onApplyPreset(preset);
    }
    setMissionFeedback(null);
  };

  const handleVerifyMission = (missionId: string) => {
    const m = ET_TRAINING_MISSIONS.find((item) => item.id === missionId);
    if (!m) return;
    const passed = m.verify(inputs, output, instrumentId);
    if (passed) {
      setCompletedMissions((prev) => (prev.includes(m.id) ? prev : [...prev, m.id]));
      onMissionVerified?.(m.id);
    }
    setMissionFeedback({
      missionId: m.id,
      passed,
      message: passed
        ? isAr
          ? `أحسنت! تحققت شروط "${m.titleAr}" بنجاح وتم استخراج القراءة الصحيحة.`
          : `Verified! "${m.titleEn}" passed with accurate flaw extraction.`
        : isAr
        ? `تحتاج لضبط إضافي: ${m.hintAr}`
        : `Adjust settings: ${m.hintEn}`,
    });
  };

  const cardBg = isLight
    ? 'rounded-2xl border border-slate-200 bg-slate-50 text-slate-900 p-4 space-y-4'
    : 'rounded-2xl border border-slate-800 bg-slate-900/75 text-slate-100 p-4 space-y-4';

  const innerBoxBg = isLight
    ? 'rounded-xl border border-slate-200 bg-white text-slate-900'
    : 'rounded-xl border border-slate-800 bg-slate-950/85 text-slate-100';

  return (
    <div data-testid="et-mechanism-training-panel" className={cardBg}>
      {/* Top Switcher: Mechanism & Defect Extraction vs Guided Practice Missions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/60 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
          <div>
            <h4 className="text-sm sm:text-base font-black">
              {isAr
                ? 'منهج التدريب المتكامل: ميكانيزم الاختبار وكيفية استخراج العيوب'
                : 'Integrated ET Training: Testing Mechanism & Defect Extraction'}
            </h4>
            <p className="text-[11px] text-slate-400">
              {isAr
                ? 'افهم بالفيزياء التفاعلية كيف يكتشف الجهاز الشرخ ويحسب عمقه، ثم طبّق على 6 مهام عملية.'
                : 'Master physical flaw detection causality step-by-step, then complete 6 hands-on missions.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            data-testid="et-tab-mechanism"
            onClick={() => setActiveSubTab('mechanism')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition flex items-center gap-1.5 ${
              activeSubTab === 'mechanism'
                ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                : 'bg-slate-950/60 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'ميكانيزم الفحص واستخراج العيوب' : 'Mechanism & Flaw Extraction'}</span>
          </button>

          <button
            type="button"
            data-testid="et-tab-missions"
            onClick={() => setActiveSubTab('missions')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition flex items-center gap-1.5 ${
              activeSubTab === 'missions'
                ? 'bg-amber-400 text-slate-950 border-amber-300'
                : 'bg-slate-950/60 text-slate-300 border-slate-700 hover:text-white'
            }`}
          >
            <Target className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? `المهام التدريبية (${completedCount}/${ET_TRAINING_MISSIONS.length})`
                : `Practical Missions (${completedCount}/${ET_TRAINING_MISSIONS.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* ====================================================================
          TAB 1: 5-STEP MECHANISM & HOW DEFECTS ARE EXTRACTED
         ==================================================================== */}
      {activeSubTab === 'mechanism' && (
        <div className="space-y-4">
          {/* 5 Step Cards Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {ET_MECHANISM_STEPS.map((st) => {
              const isSelected = st.stepNumber === selectedStepNum;
              return (
                <button
                  key={st.id}
                  type="button"
                  data-testid={`et-mech-step-${st.stepNumber}`}
                  onClick={() => setSelectedStepNum(st.stepNumber)}
                  className={`p-2.5 rounded-xl border text-start transition cursor-pointer flex flex-col justify-between gap-1 ${
                    isSelected
                      ? 'bg-cyan-500/15 border-cyan-400 text-cyan-200 shadow-sm'
                      : isLight
                      ? 'bg-white border-slate-200 text-slate-700 hover:border-cyan-400/50'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="text-[10px] font-mono font-bold text-amber-400">
                    STEP {st.stepNumber} / 5
                  </div>
                  <div className="text-xs font-bold leading-snug">
                    {isAr ? st.titleAr : st.titleEn}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Mechanism Diagram + Flaw Extraction Explainer */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            {/* Causal Physics Visual SVG (7 cols) */}
            <div className={`lg:col-span-7 ${innerBoxBg} p-3.5 space-y-2.5`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr
                      ? 'شاهد كيف ينكسر التيار الدوامي فتظهر الإشارة:'
                      : 'Watch Eddy Loop Disruption → Signal Extraction:'}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'sound', ar: 'معدن سليم', en: 'Sound' },
                      { id: 'crack', ar: 'شرخ سطحي', en: 'Surface Crack' },
                      { id: 'od_pit', ar: 'تآكل خارجي OD', en: 'OD Pit' },
                    ] as const
                  ).map((cond) => (
                    <button
                      key={cond.id}
                      type="button"
                      data-testid={`et-mech-demo-${cond.id}`}
                      onClick={() => setDemoCondition(cond.id)}
                      className={`px-2 py-1 rounded text-[10px] font-bold border cursor-pointer transition ${
                        demoCondition === cond.id
                          ? 'bg-amber-400 text-slate-950 border-amber-300'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      {isAr ? cond.ar : cond.en}
                    </button>
                  ))}
                </div>
              </div>

              <svg
                viewBox="0 0 540 190"
                data-testid="et-mechanism-diagram-svg"
                className="w-full h-auto rounded-xl bg-[#040914] border border-slate-800"
                role="img"
                aria-label={
                  isAr
                    ? 'رسم تفاعلي لميكانيزم التيارات الدوامية واستخراج العيب'
                    : 'Interactive Eddy Current Mechanism and Flaw Extraction Diagram'
                }
              >
                {/* Left Zone: Coil + B1/B2 Flux + Eddy Current Path Detour */}
                <rect x="8" y="8" width="320" height="174" rx="8" fill="#071022" stroke="#1e293b" />
                <text x="18" y="24" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  1. COIL (B₁) → EDDY LOOPS (J) → LENZ (B₂)
                </text>

                {/* Probe Coil */}
                <rect x="136" y="34" width="64" height="24" rx="4" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.8" />
                <text x="148" y="50" fill="#fbbf24" fontSize="9" fontFamily="monospace">
                  I_AC COIL
                </text>

                {/* Primary Flux B1 Downward Arrows */}
                <line x1="154" y1="60" x2="154" y2="90" stroke="#38bdf8" strokeWidth="2" />
                <polygon points="154,94 150,86 158,86" fill="#38bdf8" />
                <text x="128" y="80" fill="#38bdf8" fontSize="8.5" fontFamily="monospace">
                  B₁
                </text>

                {/* Secondary Lenz Opposing Flux B2 Upward Arrow (weakened when flawed) */}
                <line
                  x1="184"
                  y1="88"
                  x2="184"
                  y2={demoCondition === 'sound' ? 60 : 72}
                  stroke={demoCondition === 'sound' ? '#34d399' : '#fb7185'}
                  strokeWidth="2"
                  strokeDasharray={demoCondition === 'sound' ? undefined : '3 2'}
                />
                <polygon
                  points={`184,${demoCondition === 'sound' ? 56 : 68} 180,${demoCondition === 'sound' ? 64 : 76} 188,${demoCondition === 'sound' ? 64 : 76}`}
                  fill={demoCondition === 'sound' ? '#34d399' : '#fb7185'}
                />
                <text x="192" y="79" fill={demoCondition === 'sound' ? '#34d399' : '#fb7185'} fontSize="8.5" fontFamily="monospace">
                  B₂ {demoCondition === 'sound' ? '100%' : '↓ WEAK'}
                </text>

                {/* Conductive Metal Cross-Section */}
                <rect x="24" y="96" width="288" height="74" rx="4" fill="#1e293b" stroke="#475569" />

                {/* Defect Geometry */}
                {demoCondition === 'crack' && (
                  <path d="M 168 96 L 165 138" stroke="#fb7185" strokeWidth="3.5" />
                )}
                {demoCondition === 'od_pit' && (
                  <path d="M 150 170 L 186 170 L 168 134 Z" fill="#fb7185" />
                )}

                {/* Eddy Current Loops */}
                {demoCondition === 'sound' ? (
                  <g>
                    <ellipse cx="168" cy="116" rx="74" ry="11" fill="none" stroke="#22d3ee" strokeWidth="2" />
                    <ellipse cx="168" cy="134" rx="52" ry="8" fill="none" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="1.6" />
                    <text x="72" y="160" fill="#34d399" fontSize="8.5" fontFamily="monospace">
                      SMOOTH EDDY LOOPS → Z = Z₀ (NULL)
                    </text>
                  </g>
                ) : demoCondition === 'crack' ? (
                  <g>
                    {/* Detour path bending sharply under the crack tip */}
                    <path
                      d="M 86 112 L 154 112 Q 167 148 180 112 L 248 112"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2.2"
                    />
                    <text x="48" y="160" fill="#fb7185" fontSize="8.5" fontFamily="monospace">
                      CRACK BLOCKS PATH → R↑ X_L↑ → VERTICAL SPIKE!
                    </text>
                  </g>
                ) : (
                  <g>
                    {/* OD Pit thinner wall forces squeezed loops + phase lag */}
                    <path
                      d="M 86 116 L 146 116 Q 168 124 190 116 L 248 116"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2.2"
                    />
                    <text x="52" y="160" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">
                      OD WALL LOSS → PHASE LAGS TO ~125° (θ↑)
                    </text>
                  </g>
                )}

                {/* Right Zone: Extracted Signal Vector on Screen */}
                <rect x="336" y="8" width="196" height="174" rx="8" fill="#071022" stroke="#1e293b" />
                <text x="346" y="24" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  2. EXTRACTED SIGNAL (ΔZ)
                </text>
                <line x1="434" y1="36" x2="434" y2="152" stroke="#1e293b" strokeDasharray="3 3" />
                <line x1="354" y1="108" x2="516" y2="108" stroke="#1e293b" strokeDasharray="3 3" />

                {/* Resulting Vector */}
                {demoCondition === 'sound' ? (
                  <circle cx="434" cy="108" r="5" fill="#34d399" />
                ) : demoCondition === 'crack' ? (
                  <g>
                    <path
                      d="M 434 108 Q 418 72 434 46 Q 450 72 434 108"
                      fill="none"
                      stroke="#fb7185"
                      strokeWidth="2.5"
                    />
                    <circle cx="434" cy="46" r="4" fill="#fb7185" />
                    <text x="444" y="54" fill="#fb7185" fontSize="8.5" fontFamily="monospace">
                      θ≈90° (CRACK)
                    </text>
                  </g>
                ) : (
                  <g>
                    <path
                      d="M 434 108 Q 410 84 388 64 Q 402 92 434 108"
                      fill="none"
                      stroke="#fbbf24"
                      strokeWidth="2.5"
                    />
                    <circle cx="388" cy="64" r="4" fill="#fbbf24" />
                    <text x="348" y="54" fill="#fbbf24" fontSize="8.5" fontFamily="monospace">
                      θ≈125° (OD)
                    </text>
                  </g>
                )}

                <text x="346" y="170" fill="#38bdf8" fontSize="8.5" fontFamily="monospace">
                  LIVE READ: θ={output.rotatedPhaseDeg}° · Loss≈{output.estimatedWallLossPct}%
                </text>
              </svg>
            </div>

            {/* Step Physics & Live Extraction Formula Card (5 cols) */}
            <div className={`lg:col-span-5 ${innerBoxBg} p-4 flex flex-col justify-between space-y-3`}>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono text-[10px] font-bold">
                    {isAr ? `المرحلة ${activeStep.stepNumber} من 5` : `Stage ${activeStep.stepNumber} of 5`}
                  </span>
                  <span className="text-[11px] font-mono text-amber-300 font-bold">
                    {activeStep.formula}
                  </span>
                </div>

                <h5 className="text-sm font-black">
                  {isAr ? activeStep.titleAr : activeStep.titleEn}
                </h5>

                <p className="text-xs leading-relaxed opacity-90">
                  {isAr ? activeStep.howItWorksAr : activeStep.howItWorksEn}
                </p>

                <div className="rounded-lg bg-amber-500/10 border border-amber-400/35 p-2.5 text-xs space-y-1">
                  <div className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      {isAr ? 'دورها في استخراج العيب:' : 'Role in Flaw Extraction:'}
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    {isAr ? activeStep.flawExtractionRoleAr : activeStep.flawExtractionRoleEn}
                  </p>
                </div>
              </div>

              {/* Live Extracted Telemetry Summary from Instrument */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/70 text-center font-mono">
                <div className="rounded-lg bg-slate-900/70 p-2">
                  <div className="text-[9px] text-slate-400">{isAr ? 'الطور θ' : 'PHASE θ'}</div>
                  <div className="text-xs font-black text-amber-300">{output.rotatedPhaseDeg}°</div>
                </div>
                <div className="rounded-lg bg-slate-900/70 p-2">
                  <div className="text-[9px] text-slate-400">{isAr ? 'العمق المستخرج' : 'SIZED LOSS'}</div>
                  <div className="text-xs font-black text-rose-400">{output.estimatedWallLossPct}%</div>
                </div>
                <div className="rounded-lg bg-slate-900/70 p-2">
                  <div className="text-[9px] text-slate-400">{isAr ? 'الاختراق 3δ' : 'PENETRATION'}</div>
                  <div className="text-xs font-black text-cyan-400">
                    {output.effectiveDepth3DeltaMm.toFixed(2)}mm
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TAB 2: 6 GUIDED PRACTICAL MISSIONS
         ==================================================================== */}
      {activeSubTab === 'missions' && (
        <div className="space-y-3" data-testid="et-missions-list">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ET_TRAINING_MISSIONS.map((m) => {
              const isDone = missionProgressMap[m.id];
              return (
                <div
                  key={m.id}
                  data-testid={`et-mission-card-${m.id}`}
                  className={`rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 ${
                    isDone
                      ? 'bg-emerald-500/10 border-emerald-500/45'
                      : isLight
                      ? 'bg-white border-slate-200'
                      : 'bg-slate-950/75 border-slate-800'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono font-bold text-cyan-400">
                        {isAr ? m.stepLabelAr : m.stepLabelEn}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-black">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>{isAr ? 'مكتمل' : 'DONE'}</span>
                        </span>
                      )}
                    </div>
                    <h5 className="text-xs font-black leading-snug">
                      {isAr ? m.titleAr : m.titleEn}
                    </h5>
                    <p className="text-[11px] opacity-85 leading-relaxed">
                      {isAr ? m.objectiveAr : m.objectiveEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      data-testid={`et-mission-load-${m.id}`}
                      onClick={() => handleLoadMissionPreset(m.applyTargetPresetId, m.recommendedInstrument)}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-[10px] font-bold cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'تجهيز المسرح' : 'Setup'}</span>
                    </button>

                    <button
                      type="button"
                      data-testid={`et-mission-verify-${m.id}`}
                      onClick={() => handleVerifyMission(m.id)}
                      className="flex-1 py-1.5 px-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[10px] font-black cursor-pointer flex items-center justify-center gap-1"
                    >
                      <Award className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{isAr ? 'تحقق من الحل' : 'Verify'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {missionFeedback && (
            <div
              data-testid="et-mission-feedback"
              className={`rounded-xl border p-3 text-xs font-bold flex items-center gap-2 ${
                missionFeedback.passed
                  ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  : 'bg-amber-500/15 border-amber-500/40 text-amber-200'
              }`}
            >
              {missionFeedback.passed ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{missionFeedback.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
