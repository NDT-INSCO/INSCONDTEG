import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Info,
  Lightbulb,
  Radio,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  PAUT_METAL_SCENARIOS,
  PautAdvisorFixId,
  PautCalibrationAdvisorResult,
  PautMetalScenarioId,
  PautMetalScenarioSpec,
} from '../../../data/pautDeviceEngine';

export interface PautCalibrationAdvisorPanelProps {
  language: Language;
  activeScenarioId: PautMetalScenarioId;
  onSelectScenario: (scenario: PautMetalScenarioSpec) => void;
  advisorResult: PautCalibrationAdvisorResult;
  onApplyTipFix: (fixId: PautAdvisorFixId) => void;
  onApplyAllOptimal: () => void;
}

export const PautCalibrationAdvisorPanel: React.FC<PautCalibrationAdvisorPanelProps> = ({
  language,
  activeScenarioId,
  onSelectScenario,
  advisorResult,
  onApplyTipFix,
  onApplyAllOptimal,
}) => {
  const isAr = language === 'ar';
  const activeScenario =
    PAUT_METAL_SCENARIOS.find((s) => s.id === activeScenarioId) ?? PAUT_METAL_SCENARIOS[0];

  return (
    <div
      data-testid="paut-scenarios-advisor-panel"
      className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch"
    >
      {/* LEFT (7 Cols): All 8 In-Metal Acoustic Scenarios + Detailed Inside-Metal Physics */}
      <div
        data-testid="paut-metal-scenarios-card"
        className="xl:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300">
            <Radio className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'محاكاة جميع السيناريوهات الصوتية داخل المعدن (In-Metal Wave & Defect Physics)'
                : 'Complete In-Metal Acoustic Scenarios Simulator (8 Physical Regimes)'}
            </span>
          </div>
          <span className="text-[11px] font-mono text-amber-300 font-bold">
            {isAr ? activeScenario.categoryTagAr : activeScenario.categoryTagEn}
          </span>
        </div>

        {/* 8 Interactive In-Metal Scenario Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {PAUT_METAL_SCENARIOS.map((sc) => {
            const selected = sc.id === activeScenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                data-testid={`paut-metal-scenario-${sc.id}`}
                onClick={() => onSelectScenario(sc)}
                className={`p-2.5 rounded-xl border text-start cursor-pointer transition ${
                  selected
                    ? 'bg-cyan-500/15 border-cyan-400 text-white shadow'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-cyan-400/50'
                }`}
              >
                <div className="text-xs font-bold leading-snug">
                  {isAr ? sc.titleAr : sc.titleEn}
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-0.5 tabular-nums">
                  {sc.recommendedAngleDeg}° · {sc.recommendedWaveMode === 'longitudinal' ? 'L-Wave' : 'S-Wave'} ·{' '}
                  {sc.recommendedAperture}E · α={sc.simulatedAttenuationDbPerMm} dB/mm
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Physics Explanation Inside the Metal */}
        <div
          data-testid="paut-metal-physics-explanation"
          className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2 text-xs"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-amber-300 font-bold">
            <span className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'ما يحدث للموجات الصوتية داخل المعدن الآن:' : 'Acoustic Wave Behavior Inside the Metal:'}</span>
            </span>
            <span className="font-mono text-[10.5px] text-cyan-300">
              {isAr ? activeScenario.beamBehaviorSummaryAr : activeScenario.beamBehaviorSummaryEn}
            </span>
          </div>
          <p className="text-slate-300 leading-relaxed">
            {isAr ? activeScenario.physicsInsideMetalAr : activeScenario.physicsInsideMetalEn}
          </p>
          <div className="pt-2 border-t border-slate-800 text-emerald-300 flex items-start gap-2">
            <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-[11px] leading-relaxed">
              <strong className="font-bold">{isAr ? 'استراتيجية المعايرة الموصى بها: ' : 'Recommended Calibration Strategy: '}</strong>
              <span className="text-slate-300">
                {isAr ? activeScenario.calibrationStrategyAr : activeScenario.calibrationStrategyEn}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT (5 Cols): Smart PAUT Calibration & Optimization Advisor */}
      <div
        data-testid="paut-calibration-advisor-card"
        className="xl:col-span-5 rounded-2xl border border-amber-500/30 bg-slate-900/80 p-4 flex flex-col justify-between space-y-3"
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300">
              <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'مستشار ونصائح المعايرة الذكي للوصول لأفضل نتيجة'
                  : 'Smart PAUT Calibration & Optimization Advisor'}
              </span>
            </div>

            <span
              data-testid="paut-advisor-score-badge"
              className={`font-mono text-xs font-black tabular-nums ${
                advisorResult.statusLevel === 'optimal'
                  ? 'text-emerald-400'
                  : advisorResult.statusLevel === 'needs_tuning'
                  ? 'text-amber-300'
                  : 'text-rose-400'
              }`}
            >
              {advisorResult.optimizationScorePct}% · {isAr ? advisorResult.statusLabelAr : advisorResult.statusLabelEn}
            </span>
          </div>

          {/* One-Click Master Auto-Optimize Calibration */}
          <button
            type="button"
            data-testid="paut-advisor-apply-all-btn"
            onClick={onApplyAllOptimal}
            className="w-full py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-2 transition"
          >
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'تطبيق جميع نصائح المعايرة المثالية لهذا السيناريو (100%)'
                : 'Auto-Apply Optimal Calibration for Active Scenario (100%)'}
            </span>
          </button>

          {/* Prioritized Calibration Tips with Explanations & 1-Click Fix */}
          <div className="space-y-2 max-h-80 overflow-y-auto pe-1">
            {advisorResult.tips.map((tip) => {
              const toneClass =
                tip.severity === 'critical'
                  ? 'border-rose-500/40 bg-rose-950/20'
                  : tip.severity === 'warning'
                  ? 'border-amber-500/35 bg-amber-950/15'
                  : 'border-emerald-500/40 bg-emerald-950/20';

              return (
                <div
                  key={tip.id}
                  data-testid={`paut-advisor-tip-${tip.id}`}
                  className={`rounded-xl border p-2.5 space-y-1.5 text-xs ${toneClass}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-bold text-white">
                      {tip.severity === 'critical' ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" aria-hidden="true" />
                      ) : tip.severity === 'warning' ? (
                        <Info className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isAr ? tip.titleAr : tip.titleEn}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">
                      {isAr ? tip.categoryAr : tip.categoryEn}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {isAr ? tip.explanationAr : tip.explanationEn}
                  </p>

                  {tip.fixId && (
                    <button
                      type="button"
                      data-testid={`paut-advisor-fix-${tip.fixId}`}
                      onClick={() => onApplyTipFix(tip.fixId!)}
                      className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 font-mono text-[10px] font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Wrench className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>{isAr ? tip.fixLabelAr : tip.fixLabelEn}</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
