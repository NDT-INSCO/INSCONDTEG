import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Eye,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  ET_EXTERNAL_LANDMARKS,
  ET_INTERNAL_LANDMARKS,
  ET_PRACTICAL_EXAM_SCENARIOS,
  EtAlloyId,
  EtInspectionDomain,
  EtInstrumentInputs,
  EtInstrumentModelId,
  EtPracticalExamScenario,
  EtSimulationOutput,
  EtTechniqueMode,
  evaluateEtPracticalExam,
} from '../../../data/eddyCurrentEngine';
import { recordSimulationAttempt } from '../../../utils/simulationHistoryStore';

export type EtSpatialDimensionMode = '3d' | '4d' | 'ar' | '7d';

export interface EtSpatialAr4d7dAndExamPanelProps {
  language: Language;
  instrumentId: EtInstrumentModelId;
  onSelectInstrument: (id: EtInstrumentModelId) => void;
  inputs: EtInstrumentInputs;
  output: EtSimulationOutput;
  onChangeDomain: (domain: EtInspectionDomain) => void;
  onChangeMode: (mode: EtTechniqueMode) => void;
  onChangeAlloy: (alloy: EtAlloyId) => void;
  onChangeFrequency: (freqKhz: number) => void;
  onChangeLiftOff: (mm: number) => void;
  onChangePosition: (posMm: number) => void;
  onNullBalance: () => void;
  onAlignHorizontalLiftOff: () => void;
  onToggleMix: () => void;
  onClearNullAndReset: () => void;
  traineeDisposition: 'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT';
  onChangeTraineeDisposition: (d: 'ACCEPT' | 'MONITOR' | 'PLUG_OR_REJECT') => void;
}

const AXIAL_COVERAGE_SEGMENTS = [50, 150, 250, 350, 470, 575, 650, 755, 850, 920] as const;

export const EtSpatialAr4d7dAndExamPanel: React.FC<EtSpatialAr4d7dAndExamPanelProps> = ({
  language,
  instrumentId,
  onSelectInstrument,
  inputs,
  output,
  onChangeDomain,
  onChangeMode,
  onChangeAlloy,
  onChangeFrequency,
  onChangeLiftOff,
  onChangePosition,
  onNullBalance,
  onAlignHorizontalLiftOff,
  onToggleMix,
  onClearNullAndReset,
  traineeDisposition,
  onChangeTraineeDisposition,
}) => {
  const isAr = language === 'ar';

  const [scenarioId, setScenarioId] = useState<string>(ET_PRACTICAL_EXAM_SCENARIOS[0].id);
  const [spatialMode, setSpatialMode] = useState<EtSpatialDimensionMode>('ar');
  const [xrayFluxVisible, setXrayFluxVisible] = useState<boolean>(true);
  const [arHudVisible, setArHudVisible] = useState<boolean>(true);
  const [orbitYawDeg, setOrbitYawDeg] = useState<number>(18);
  const [orbitPitchDeg, setOrbitPitchDeg] = useState<number>(28);
  const [wave4dPhase01, setWave4dPhase01] = useState<number>(0.45);
  const [is4dPlaying, setIs4dPlaying] = useState<boolean>(false);
  const [wavePhaseScrubbed, setWavePhaseScrubbed] = useState<boolean>(true);
  const [nullLatched, setNullLatched] = useState<boolean>(false);
  const [visitedSegments, setVisitedSegments] = useState<number[]>([Math.round(inputs.probePositionMm)]);

  const [submittedGrade, setSubmittedGrade] = useState<{
    scorePct: number;
    calPct: number;
    covPct: number;
    arPct: number;
    passed: boolean;
    xpEarned: number;
    tierLabel: string;
    feedback: string;
  } | null>(null);

  const activeScenario = useMemo<EtPracticalExamScenario>(
    () =>
      ET_PRACTICAL_EXAM_SCENARIOS.find((s) => s.id === scenarioId) ??
      ET_PRACTICAL_EXAM_SCENARIOS[0],
    [scenarioId]
  );

  // Sync scan coverage segments whenever probePositionMm moves
  useEffect(() => {
    setVisitedSegments((prev) => {
      let next = prev;
      for (const seg of AXIAL_COVERAGE_SEGMENTS) {
        if (Math.abs(inputs.probePositionMm - seg) <= 65 && !next.includes(seg)) {
          if (next === prev) next = [...prev];
          next.push(seg);
        }
      }
      return next;
    });
  }, [inputs.probePositionMm]);

  // 4D AC excitation phase playback
  useEffect(() => {
    if (!is4dPlaying) return;
    const timer = window.setInterval(() => {
      setWave4dPhase01((p) => (p >= 0.98 ? 0.08 : Number((p + 0.06).toFixed(2))));
    }, 90);
    return () => window.clearInterval(timer);
  }, [is4dPlaying]);

  const coverageBucketsPct = Math.min(
    100,
    Math.round(
      (AXIAL_COVERAGE_SEGMENTS.filter((seg) => visitedSegments.includes(seg)).length /
        AXIAL_COVERAGE_SEGMENTS.length) *
        100
    )
  );

  const evalResult = useMemo(
    () =>
      evaluateEtPracticalExam(activeScenario, {
        instrumentId,
        inputs,
        output,
        coverageBucketsPct,
        spatialDimensionMode: spatialMode,
        xrayFluxVisible,
        arHudVisible,
        wavePhaseScrubbed,
        nullBalanced: nullLatched,
        traineeDisposition,
      }),
    [
      activeScenario,
      instrumentId,
      inputs,
      output,
      coverageBucketsPct,
      spatialMode,
      xrayFluxVisible,
      arHudVisible,
      wavePhaseScrubbed,
      nullLatched,
      traineeDisposition,
    ]
  );

  const handleSelectScenario = (sc: EtPracticalExamScenario) => {
    setScenarioId(sc.id);
    onChangeDomain(sc.domain);
    onChangePosition(120);
    setNullLatched(false);
    setVisitedSegments([150]);
    setSubmittedGrade(null);
  };

  const handleAutoSweepAll = () => {
    setVisitedSegments([...AXIAL_COVERAGE_SEGMENTS]);
    onChangePosition(activeScenario.targetPositionMm);
  };

  const handleApplyOptimalExamCalibration = () => {
    onSelectInstrument(activeScenario.requiredInstrument);
    onChangeDomain(activeScenario.domain);
    onChangeMode(activeScenario.requiredMode);
    onChangeAlloy(activeScenario.requiredAlloy);
    const midFreq = Math.round((activeScenario.freqMinKhz + activeScenario.freqMaxKhz) / 2);
    onChangeFrequency(activeScenario.id === 'et_prac_lyft_pec_cui' ? 1.5 : midFreq);
    if (activeScenario.minLiftOffMm > 0) {
      onChangeLiftOff(Math.max(activeScenario.minLiftOffMm + 0.1, 0.9));
    }
    if (activeScenario.requiresMix && !inputs.mixEnabled) {
      onToggleMix();
    }
    onNullBalance();
    setNullLatched(true);
    if (activeScenario.requiresHorizontalLiftOff && inputs.phaseRotationDeg === 0) {
      onAlignHorizontalLiftOff();
    }
    setSpatialMode('ar');
    setArHudVisible(true);
    setXrayFluxVisible(true);
    setWavePhaseScrubbed(true);
    setWave4dPhase01(0.7);
    handleAutoSweepAll();
  };

  const handleGradeAndLogExam = () => {
    const rec = recordSimulationAttempt({
      simulatorId: 'eddy-current-ar-practical-exam',
      targetSubTab: 'sim_labs_rt',
      simulatorTitle: {
        ar: `الاختبار العملي للتيارات الدوامية (${activeScenario.code})`,
        en: `Eddy Current Practical AR Exam (${activeScenario.code})`,
      },
      ndtMethod: 'MULTI',
      defectTypes: [
        {
          id: activeScenario.targetLandmarkId,
          ar: activeScenario.titleAr,
          en: activeScenario.titleEn,
        },
      ],
      status: evalResult.passed ? 'PASS' : 'FAIL',
      codeVerdict: activeScenario.targetDisposition === 'PLUG_OR_REJECT' ? 'REJECT' : 'ACCEPT',
      traineeVerdict: traineeDisposition === 'PLUG_OR_REJECT' ? 'REJECT' : 'ACCEPT',
      codeStandard: 'ASME Sec. V Art. 8 · TEMA RCB · ASTM E243',
      scorePct: evalResult.overallScorePct,
      notes: {
        ar: `المعايرة ${evalResult.calibrationQualityPct}% · التغطية ${evalResult.coverageAccuracyPct}% · المكاني AR/4D/7D ${evalResult.spatialArVerificationPct}%`,
        en: `Cal ${evalResult.calibrationQualityPct}% · Coverage ${evalResult.coverageAccuracyPct}% · AR/4D/7D ${evalResult.spatialArVerificationPct}%`,
      },
    });

    setSubmittedGrade({
      scorePct: evalResult.overallScorePct,
      calPct: evalResult.calibrationQualityPct,
      covPct: evalResult.coverageAccuracyPct,
      arPct: evalResult.spatialArVerificationPct,
      passed: evalResult.passed,
      xpEarned: rec.xpEarned || evalResult.xpAwarded,
      tierLabel: isAr ? evalResult.tierLabelAr : evalResult.tierLabelEn,
      feedback: isAr ? evalResult.summaryFeedbackAr : evalResult.summaryFeedbackEn,
    });
  };

  // Isometric / 3D projection helpers for interactive Yaw/Pitch specimen view
  const yawRad = (orbitYawDeg * Math.PI) / 180;
  const pitchRad = (orbitPitchDeg * Math.PI) / 180;
  const dx3d = Math.sin(yawRad) * 28;
  const dy3d = Math.cos(pitchRad) * 24;
  const probeFrac = Math.max(0.04, Math.min(0.96, inputs.probePositionMm / 1000));
  const probeCx = 55 + probeFrac * 370;
  const landmarks = inputs.domain === 'internal' ? ET_INTERNAL_LANDMARKS : ET_EXTERNAL_LANDMARKS;
  const wavePulseOffset = Math.sin(wave4dPhase01 * Math.PI * 2);

  return (
    <div
      data-testid="et-ar-4d-7d-exam-panel"
      className="rounded-2xl border border-sky-500/35 bg-slate-950 p-4 sm:p-5 space-y-5 text-slate-100"
    >
      {/* Top Banner & Scenario Switcher */}
      <div className="space-y-3 border-b border-slate-800 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-400">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'محاكاة الواقع المعزز AR / 3D / 4D / 7D والتقييم العملي للتيارات الدوامية (Eddyfi Suite)'
                  : 'Eddy Current AR / 3D / 4D / 7D Spatial Viewport & Guided Practical Exam'}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-black text-white">
              {isAr
                ? 'اختبارات المعايرة (f90 · NULL · Lift-Off · Mix) وتتبع تغطية المسح عبر المجسم ثلاثي الأبعاد'
                : 'Guided Calibration (f90 · NULL · Lift-Off · Mix) & 3D Scan Coverage Exam Grading'}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="et-prac-auto-cal-btn"
              onClick={handleApplyOptimalExamCalibration}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-300 font-bold text-xs cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'ضبط المعايرة المثالية للاختبار' : 'Apply Optimal Exam Calibration'}</span>
            </button>

            <button
              type="button"
              data-testid="et-prac-reset-btn"
              onClick={() => {
                onClearNullAndReset();
                setNullLatched(false);
                setVisitedSegments([Math.round(inputs.probePositionMm)]);
                setSubmittedGrade(null);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs cursor-pointer flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'تصفير المحاولة' : 'Reset Exam'}</span>
            </button>
          </div>
        </div>

        {/* 4 Industrial ET Scenarios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
          {ET_PRACTICAL_EXAM_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                data-testid={`et-prac-scenario-${sc.id}`}
                onClick={() => handleSelectScenario(sc)}
                className={`p-2.5 rounded-xl border text-start cursor-pointer transition flex flex-col justify-between gap-1 ${
                  active
                    ? 'bg-sky-500/15 border-sky-400 text-white shadow'
                    : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:border-sky-400/50'
                }`}
              >
                <div className="text-[10px] font-mono font-bold text-amber-300">{sc.code}</div>
                <div className="text-xs font-bold leading-snug">
                  {isAr ? sc.titleAr : sc.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-200 flex items-start gap-2">
          <Target className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{isAr ? activeScenario.objectiveAr : activeScenario.objectiveEn}</span>
        </div>
      </div>

      {/* Main Two-Zone Sandbox */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT STAGE: 3D/4D/AR/7D HOLOGRAM VIEWPORT + QUICK CAL CONTROLS (7 Cols) */}
        <div className="xl:col-span-7 space-y-4">
          {/* Interactive Spatial Viewport */}
          <div
            data-testid="et-spatial-viewport"
            className="rounded-2xl border border-cyan-500/30 bg-slate-950 overflow-hidden shadow-xl"
          >
            {/* Dimension Mode Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-900/90 border-b border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: '3d', label: '3D Spatial' },
                    { id: '4d', label: '4D AC Phase' },
                    { id: 'ar', label: 'AR Hologram' },
                    { id: '7d', label: '7D Asset Twin' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    data-testid={`et-spatial-mode-${m.id}`}
                    onClick={() => setSpatialMode(m.id)}
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold cursor-pointer transition ${
                      spatialMode === m.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow'
                        : 'bg-slate-950 text-slate-300 border-slate-700 hover:text-white'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  data-testid="et-spatial-xray-btn"
                  onClick={() => setXrayFluxVisible((v) => !v)}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold cursor-pointer flex items-center gap-1 ${
                    xrayFluxVisible
                      ? 'bg-amber-500 text-slate-950 border-amber-300'
                      : 'bg-slate-900 text-amber-300 border-slate-700'
                  }`}
                >
                  <Eye className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'أشعة التيار X-Ray' : 'X-Ray Eddy Flux'}</span>
                </button>

                <button
                  type="button"
                  data-testid="et-spatial-ar-hud-btn"
                  onClick={() => setArHudVisible((v) => !v)}
                  className={`px-2 py-1 rounded-lg border text-[10px] font-mono font-bold cursor-pointer flex items-center gap-1 ${
                    arHudVisible
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-slate-900 text-emerald-300 border-slate-700'
                  }`}
                >
                  <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>AR HUD</span>
                </button>
              </div>
            </div>

            {/* Interactive 3D Isometric Projected SVG Stage */}
            <div className="p-3 bg-[#030712]">
              <svg
                data-testid="et-spatial-3d-svg"
                viewBox="0 0 520 250"
                className="w-full h-auto rounded-xl border border-slate-800 bg-[#040a18] select-none"
                role="img"
                aria-label={
                  isAr
                    ? 'مشهد الواقع المعزز ثلاثي ورباعي الأبعاد للتيارات الدوامية'
                    : 'Eddy Current 3D/4D/AR spatial holographic stage'
                }
              >
                {/* Perspective Floor Grid */}
                <g opacity="0.22" stroke="#1e293b" strokeWidth="1">
                  <line x1="30" y1="210" x2="490" y2="210" />
                  <line x1="55" y1="190" x2="465" y2="190" />
                  <line x1="40" y1="210" x2="90" y2="165" />
                  <line x1="480" y1="210" x2="430" y2="165" />
                </g>

                {/* 3D Specimen Geometry (Internal Tube Cylinder OR External Coated Weld Plate) */}
                {inputs.domain === 'internal' ? (
                  <g>
                    {/* Back Half Shell */}
                    <path
                      d={`M 55 ${76 - dy3d * 0.3} L ${425 + dx3d * 0.4} ${76 - dy3d * 0.3} L ${425 + dx3d * 0.4} ${158 - dy3d * 0.2} L 55 ${158 - dy3d * 0.2} Z`}
                      fill="#0f172a"
                      fillOpacity={xrayFluxVisible ? 0.55 : 0.92}
                      stroke="#334155"
                      strokeWidth="1.5"
                    />
                    {/* 3D Cutaway Wall Top & Bottom */}
                    <rect
                      x="55"
                      y="74"
                      width="370"
                      height="16"
                      fill="#1e293b"
                      fillOpacity={xrayFluxVisible ? 0.6 : 0.95}
                      stroke="#475569"
                    />
                    <rect
                      x="55"
                      y="146"
                      width="370"
                      height="16"
                      fill="#1e293b"
                      fillOpacity={xrayFluxVisible ? 0.6 : 0.95}
                      stroke="#475569"
                    />
                    {/* Depth Side Face */}
                    <polygon
                      points={`425,74 ${445 + dx3d * 0.35},${74 - dy3d * 0.4} ${445 + dx3d * 0.35},${162 - dy3d * 0.4} 425,162`}
                      fill="#0b1325"
                      stroke="#475569"
                    />
                    {/* Support Baffle Collar Ring at 470mm */}
                    <g transform={`translate(${55 + 0.47 * 370 - 11}, 62)`}>
                      <rect
                        width="22"
                        height="112"
                        rx="3"
                        fill={inputs.mixEnabled ? '#581c87' : '#475569'}
                        fillOpacity={inputs.mixEnabled ? 0.3 : 0.65}
                        stroke={inputs.mixEnabled ? '#c084fc' : '#94a3b8'}
                        strokeDasharray={inputs.mixEnabled ? '3 2' : undefined}
                      />
                    </g>
                    {/* Swept Coverage Tiles along bore */}
                    {AXIAL_COVERAGE_SEGMENTS.map((seg) => {
                      const sx = 55 + (seg / 1000) * 370 - 14;
                      const swept = visitedSegments.includes(seg);
                      return (
                        <rect
                          key={seg}
                          x={sx}
                          y="165"
                          width="28"
                          height="5"
                          rx="2"
                          fill={swept ? '#10b981' : '#1e293b'}
                        />
                      );
                    })}
                    {/* Landmarks */}
                    {landmarks.map((lm) => {
                      const fx = 55 + (lm.positionMm / 1000) * 370;
                      const color =
                        lm.disposition === 'PLUG_OR_REJECT'
                          ? '#fb7185'
                          : lm.disposition === 'MONITOR'
                          ? '#fbbf24'
                          : '#34d399';
                      return (
                        <circle
                          key={lm.id}
                          cx={fx}
                          cy={lm.side === 'ID' ? 90 : 74}
                          r={Math.abs(inputs.probePositionMm - lm.positionMm) <= 30 ? 6 : 4}
                          fill={color}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                      );
                    })}
                    {/* Probe Bobbin / MRPC Head + 3D Swirling Eddy Rings */}
                    <g transform={`translate(${probeCx}, 118)`}>
                      <line x1="-180" y1="0" x2="-16" y2="0" stroke="#64748b" strokeWidth="3" />
                      <rect x="-16" y="-13" width="32" height="26" rx="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                      <rect x="-9" y="-10" width="6" height="20" fill="#fbbf24" />
                      <rect x="3" y="-10" width="6" height="20" fill="#22d3ee" />
                      {xrayFluxVisible && (
                        <>
                          <ellipse
                            cx="0"
                            cy="0"
                            rx={22 + wavePulseOffset * 5}
                            ry={30 + wavePulseOffset * 4}
                            fill="none"
                            stroke="#22d3ee"
                            strokeWidth="2"
                            strokeDasharray="4 2"
                          />
                          <ellipse
                            cx="0"
                            cy="0"
                            rx={14 + wavePulseOffset * 3}
                            ry={22 + wavePulseOffset * 3}
                            fill="none"
                            stroke="#fbbf24"
                            strokeWidth="1.4"
                          />
                        </>
                      )}
                    </g>
                  </g>
                ) : (
                  <g>
                    {/* External 3D Isometric Steel Plate + Coating + Weld Crown */}
                    <polygon
                      points={`55,108 ${425},108 ${448 + dx3d * 0.4},${84 - dy3d * 0.25} ${78 + dx3d * 0.4},${84 - dy3d * 0.25}`}
                      fill="#334155"
                      fillOpacity={xrayFluxVisible ? 0.55 : 0.9}
                      stroke="#64748b"
                    />
                    <rect
                      x="55"
                      y="108"
                      width="370"
                      height="48"
                      fill="#1e293b"
                      fillOpacity={xrayFluxVisible ? 0.65 : 0.96}
                      stroke="#475569"
                    />
                    {/* Paint / Thermal Insulation Overlay proportional to Lift-Off */}
                    <rect
                      x="55"
                      y={108 - Math.min(18, inputs.liftOffMm * 7)}
                      width="370"
                      height={Math.min(18, inputs.liftOffMm * 7)}
                      fill="#0ea5e9"
                      fillOpacity="0.28"
                      stroke="#38bdf8"
                      strokeDasharray="3 2"
                    />
                    {/* Weld Crown Bevel at 575mm */}
                    <path
                      d={`M ${55 + 0.575 * 370 - 18} 108 Q ${55 + 0.575 * 370} 91 ${55 + 0.575 * 370 + 18} 108 Z`}
                      fill="#475569"
                      stroke="#94a3b8"
                    />
                    {/* Swept Coverage Tiles */}
                    {AXIAL_COVERAGE_SEGMENTS.map((seg) => {
                      const sx = 55 + (seg / 1000) * 370 - 14;
                      const swept = visitedSegments.includes(seg);
                      return (
                        <rect
                          key={seg}
                          x={sx}
                          y="160"
                          width="28"
                          height="5"
                          rx="2"
                          fill={swept ? '#10b981' : '#1e293b'}
                        />
                      );
                    })}
                    {/* Defects */}
                    {landmarks.map((lm) => {
                      const fx = 55 + (lm.positionMm / 1000) * 370;
                      return (
                        <circle
                          key={lm.id}
                          cx={fx}
                          cy={lm.side === 'SUBSURFACE' ? 142 : 112}
                          r={Math.abs(inputs.probePositionMm - lm.positionMm) <= 30 ? 6 : 4}
                          fill={lm.disposition === 'PLUG_OR_REJECT' ? '#fb7185' : '#fbbf24'}
                          stroke="#ffffff"
                          strokeWidth="1"
                        />
                      );
                    })}
                    {/* External Array / PEC Probe + Swirling Eddy Loops */}
                    <g transform={`translate(${probeCx}, ${108 - Math.min(18, inputs.liftOffMm * 7)})`}>
                      <rect x="-12" y="-34" width="24" height="32" rx="4" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
                      <rect x="-8" y="-6" width="16" height="6" fill="#f59e0b" />
                      {xrayFluxVisible && (
                        <>
                          <ellipse
                            cx="0"
                            cy={Math.min(18, inputs.liftOffMm * 7) + 18}
                            rx={26 + wavePulseOffset * 6}
                            ry={10 + wavePulseOffset * 2}
                            fill="none"
                            stroke="#22d3ee"
                            strokeWidth="2"
                            strokeDasharray="4 2"
                          />
                          <ellipse
                            cx="0"
                            cy={Math.min(18, inputs.liftOffMm * 7) + 27}
                            rx={16 + wavePulseOffset * 4}
                            ry={6 + wavePulseOffset * 1.5}
                            fill="none"
                            stroke="#fbbf24"
                            strokeWidth="1.5"
                          />
                        </>
                      )}
                    </g>
                  </g>
                )}

                {/* AR Floating HUD Overlay inside Spatial View */}
                {(arHudVisible || spatialMode === 'ar') && (
                  <g>
                    <rect x="12" y="10" width="210" height="44" rx="8" fill="#020617" fillOpacity="0.88" stroke="#10b981" strokeWidth="1.2" />
                    <text x="22" y="27" fill="#34d399" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                      AR LOCK · {instrumentId.toUpperCase()} · {inputs.mode.toUpperCase()}
                    </text>
                    <text x="22" y="43" fill="#e2e8f0" fontSize="9" fontFamily="monospace">
                      POS {inputs.probePositionMm}mm · θ={output.rotatedPhaseDeg}° · 3δ={output.effectiveDepth3DeltaMm.toFixed(2)}mm
                    </text>

                    <rect x="330" y="10" width="178" height="44" rx="8" fill="#020617" fillOpacity="0.88" stroke="#38bdf8" strokeWidth="1.2" />
                    <text x="340" y="27" fill="#38bdf8" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                      COVERAGE: {coverageBucketsPct}% · Vpp={output.amplitudeV.toFixed(1)}V
                    </text>
                    <text x="340" y="43" fill={output.codeVerdict === 'PLUG_OR_REJECT' ? '#fb7185' : '#fbbf24'} fontSize="9" fontFamily="monospace">
                      WT LOSS {output.estimatedWallLossPct}% · {output.codeVerdict}
                    </text>
                  </g>
                )}
              </svg>

              {/* Orbit Yaw/Pitch + 4D Time Scrubber Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 text-[11px] font-mono">
                <div className="space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'دوران 3D أفقي:' : '3D Yaw Orbit:'}</span>
                    <span className="text-cyan-300 font-bold tabular-nums">{orbitYawDeg}°</span>
                  </div>
                  <input
                    type="range"
                    data-testid="et-spatial-yaw-slider"
                    min={-40}
                    max={40}
                    value={orbitYawDeg}
                    onChange={(e) => setOrbitYawDeg(Number(e.target.value))}
                    aria-label={isAr ? 'دوران المجسم أفقياً' : '3D yaw angle'}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-slate-400">
                    <span>{isAr ? 'إمالة 3D عمودية:' : '3D Pitch Tilt:'}</span>
                    <span className="text-sky-300 font-bold tabular-nums">{orbitPitchDeg}°</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={55}
                    value={orbitPitchDeg}
                    onChange={(e) => setOrbitPitchDeg(Number(e.target.value))}
                    aria-label={isAr ? 'إمالة المجسم عمودياً' : '3D pitch tilt'}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-slate-400">
                    <button
                      type="button"
                      data-testid="et-spatial-4d-play-btn"
                      onClick={() => {
                        setWavePhaseScrubbed(true);
                        setIs4dPlaying((v) => !v);
                      }}
                      className="text-amber-300 font-bold cursor-pointer flex items-center gap-1"
                    >
                      {is4dPlaying ? (
                        <Pause className="w-3 h-3 shrink-0" aria-hidden="true" />
                      ) : (
                        <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isAr ? 'طور الموجة 4D:' : '4D AC Cycle:'}</span>
                    </button>
                    <span className="text-amber-300 font-bold tabular-nums">
                      {Math.round(wave4dPhase01 * 360)}°
                    </span>
                  </div>
                  <input
                    type="range"
                    data-testid="et-spatial-4d-slider"
                    min={5}
                    max={100}
                    value={Math.round(wave4dPhase01 * 100)}
                    onChange={(e) => {
                      setIs4dPlaying(false);
                      setWavePhaseScrubbed(true);
                      setWave4dPhase01(Number(e.target.value) / 100);
                    }}
                    aria-label={isAr ? 'مؤشر دورة التيار 4D' : '4D AC phase cycle'}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 7D Asset Lifecycle Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5 font-mono text-[10px]">
            {[
              { dim: '1D', label: 'Z XY Dot', val: `${output.rotatedPhaseDeg}°` },
              { dim: '2D', label: 'Strip/C-Scan', val: `${output.amplitudeV.toFixed(1)}V` },
              { dim: '3D', label: 'Geometry', val: inputs.domain.toUpperCase() },
              { dim: '4D', label: 'AC Field', val: `${inputs.frequencyKhz}kHz` },
              { dim: '5D AR', label: 'Hologram', val: arHudVisible ? 'LOCKED' : 'OFF' },
              { dim: '6D', label: 'TEMA/ASME', val: output.codeVerdict },
              { dim: '7D', label: 'Coverage', val: `${coverageBucketsPct}%` },
            ].map((item) => (
              <div
                key={item.dim}
                className="rounded-xl border border-slate-800 bg-slate-900/80 p-2 space-y-0.5"
              >
                <div className="flex items-center justify-between text-cyan-300 font-black">
                  <span>{item.dim}</span>
                  <Box className="w-3 h-3 shrink-0" aria-hidden="true" />
                </div>
                <div className="text-slate-300">{item.label}</div>
                <div className="text-amber-300 font-bold tabular-nums">{item.val}</div>
              </div>
            ))}
          </div>

          {/* Live Calibration & Sweep Controls for Practical Exam */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono border-b border-slate-800 pb-2">
              <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'أدوات المعايرة والمسح المباشر للاختبار'
                    : 'Exam Calibration & Sweep Deck'}
                </span>
              </span>
              <span className="text-amber-300 tabular-nums">
                f₁={inputs.frequencyKhz} kHz · δ={output.skinDepthMm.toFixed(2)}mm
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-bold">
              <button
                type="button"
                data-testid="et-prac-null-btn"
                onClick={() => {
                  onNullBalance();
                  setNullLatched(true);
                }}
                className="py-2 px-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white border border-cyan-400 cursor-pointer"
              >
                NULL / BAL
              </button>

              <button
                type="button"
                data-testid="et-prac-align-btn"
                onClick={onAlignHorizontalLiftOff}
                className="py-2 px-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-amber-400/50 text-amber-300 cursor-pointer"
              >
                HORIZ ALIGN
              </button>

              <button
                type="button"
                data-testid="et-prac-mix-btn"
                onClick={onToggleMix}
                className={`py-2 px-2.5 rounded-lg border cursor-pointer ${
                  inputs.mixEnabled
                    ? 'bg-purple-600 text-white border-purple-300'
                    : 'bg-slate-950 text-slate-300 border-slate-700'
                }`}
              >
                MIX f₁/f₂ {inputs.mixEnabled ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                data-testid="et-prac-sweep-all-btn"
                onClick={handleAutoSweepAll}
                className="py-2 px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black cursor-pointer flex items-center justify-center gap-1"
              >
                <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'مسح 100%' : 'Sweep 100%'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>{isAr ? 'التردد f₁ (kHz):' : 'Freq f₁ (kHz):'}</span>
                  <span className="text-amber-300 font-bold tabular-nums">{inputs.frequencyKhz}</span>
                </div>
                <input
                  type="range"
                  data-testid="et-prac-freq-slider"
                  min={1}
                  max={350}
                  step={1}
                  value={inputs.frequencyKhz}
                  onChange={(e) => onChangeFrequency(Number(e.target.value))}
                  aria-label={isAr ? 'تردد الفحص للاختبار' : 'Exam frequency kHz'}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>{isAr ? 'الطلاء/العزل Lift-Off:' : 'Lift-Off mm:'}</span>
                  <span className="text-cyan-300 font-bold tabular-nums">{inputs.liftOffMm.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2.5}
                  step={0.1}
                  value={inputs.liftOffMm}
                  onChange={(e) => onChangeLiftOff(Number(e.target.value))}
                  aria-label={isAr ? 'فجوة الرفع أو العزل' : 'Exam lift-off mm'}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>{isAr ? 'موضع المسح (mm):' : 'Probe Pos (mm):'}</span>
                  <span className="text-emerald-300 font-bold tabular-nums">{inputs.probePositionMm}</span>
                </div>
                <input
                  type="range"
                  data-testid="et-prac-pos-slider"
                  min={0}
                  max={1000}
                  step={5}
                  value={inputs.probePositionMm}
                  onChange={(e) => onChangePosition(Number(e.target.value))}
                  aria-label={isAr ? 'موضع المسح على الأنبوب أو اللوح' : 'Exam probe position mm'}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT GRADING & VERIFICATION DECK (5 Cols) */}
        <div className="xl:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'التقييم المباشر للتيارات الدوامية' : 'Live Eddy Current Exam Rubric'}</span>
              </span>
              <span
                data-testid="et-prac-overall-score"
                className={`text-lg font-mono font-black tabular-nums ${
                  evalResult.passed ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {evalResult.overallScorePct}%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center font-mono">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 space-y-1">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'جودة المعايرة' : 'Calibration'}
                </div>
                <div
                  data-testid="et-prac-cal-pct"
                  className="text-sm font-black text-emerald-300 tabular-nums"
                >
                  {evalResult.calibrationQualityPct}%
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 space-y-1">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'دقة التغطية' : 'Coverage'}
                </div>
                <div
                  data-testid="et-prac-cov-pct"
                  className="text-sm font-black text-cyan-300 tabular-nums"
                >
                  {evalResult.coverageAccuracyPct}%
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950 p-2.5 space-y-1">
                <div className="text-[10px] text-slate-400">
                  {isAr ? 'التحقق AR/4D/7D' : 'AR/4D/7D'}
                </div>
                <div
                  data-testid="et-prac-ar-pct"
                  className="text-sm font-black text-amber-300 tabular-nums"
                >
                  {evalResult.spatialArVerificationPct}%
                </div>
              </div>
            </div>

            {/* 6 Live Step Verification Checks */}
            <div className="space-y-2" data-testid="et-prac-checklist">
              {evalResult.steps.map((st) => (
                <div
                  key={st.id}
                  data-testid={`et-prac-check-${st.id}`}
                  className={`rounded-xl border p-2.5 text-xs space-y-1 ${
                    st.passed
                      ? 'bg-emerald-950/30 border-emerald-500/45 text-emerald-100'
                      : 'bg-slate-950 border-slate-800 text-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 font-bold">
                      {st.passed ? (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertTriangle
                          className="w-4 h-4 text-amber-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>{isAr ? st.titleAr : st.titleEn}</span>
                    </div>
                    <span
                      className={`font-mono text-[10px] font-black shrink-0 ${
                        st.passed ? 'text-emerald-300' : 'text-amber-300'
                      }`}
                    >
                      {st.passed ? (isAr ? 'اجتاز' : 'PASS') : isAr ? 'تحقق' : 'CHECK'}
                    </span>
                  </div>
                  <div className="text-[10.5px] font-mono text-slate-400">
                    {isAr ? st.detailAr : st.detailEn}
                  </div>
                  {!st.passed && (
                    <div className="text-[10.5px] text-amber-200">
                      {isAr ? st.hintAr : st.hintEn}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Disposition Verdict & Instant Grade Log */}
            <div className="pt-2 border-t border-slate-800 space-y-2.5">
              <div className="grid grid-cols-3 gap-1.5">
                {(
                  [
                    { id: 'ACCEPT', ar: 'قبول', en: 'ACCEPT' },
                    { id: 'MONITOR', ar: 'مراقبة 20-39%', en: 'MONITOR' },
                    { id: 'PLUG_OR_REJECT', ar: 'سد/رفض ≥40%', en: 'PLUG/REJECT' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`et-prac-verdict-${opt.id}`}
                    onClick={() => onChangeTraineeDisposition(opt.id)}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold cursor-pointer ${
                      traineeDisposition === opt.id
                        ? 'bg-sky-500 text-slate-950 border-sky-300 font-black'
                        : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>

              <button
                type="button"
                data-testid="et-prac-submit-grade-btn"
                onClick={handleGradeAndLogExam}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-2 transition"
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'اعتماد الدرجة النهائية وتسجيل التقييم الفوري'
                    : 'Grade & Log Eddy Current Practical Exam'}
                </span>
              </button>

              {submittedGrade && (
                <div
                  data-testid="et-prac-scorecard-banner"
                  className={`rounded-xl border p-3 text-xs space-y-1.5 ${
                    submittedGrade.passed
                      ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                      : 'bg-amber-950/35 border-amber-500/50 text-amber-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono font-black">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{submittedGrade.tierLabel}</span>
                    </span>
                    <span className="text-amber-300 tabular-nums">
                      {submittedGrade.scorePct}% · +{submittedGrade.xpEarned} XP
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed">{submittedGrade.feedback}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
