import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Droplets,
  Eye,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  OMNISCAN_X4_TECHNOLOGIES,
  OMNISCAN_X4_TFM_WAVESETS,
  OmniScanX4TechId,
  OmniScanX4TfmWaveSet,
  PAUT_X4_PRACTICAL_SCENARIOS,
  PautWedgeContourType,
  PautX4PracticalScenario,
  evaluateOmniScanX4Calibration,
  evaluatePautX4PracticalExam,
} from '../../../data/pautDeviceEngine';
import { ExtendedWeldFlawId } from '../../../data/utWeldDefectsCatalog';
import { WeldGrooveType } from '../../../utils/pautWeldOverlayRenderer';
import { recordSimulationAttempt } from '../../../utils/simulationHistoryStore';
import { PautSceneDimensionMode, PautThreeScene } from './PautThreeScene';

export interface OmniScanX4PracticalExamPanelProps {
  language: Language;
  specimenGeometry: 'flat' | 'curved';
  onChangeSpecimenGeometry: (g: 'flat' | 'curved') => void;
  pipeOdMm: number;
  onChangePipeOdMm: (od: number) => void;
  plateThicknessMm: number;
  onChangePlateThicknessMm: (t: number) => void;
  weldGrooveType: WeldGrooveType;
  wedgeContour: PautWedgeContourType;
  onChangeWedgeContour: (wc: PautWedgeContourType) => void;
  curvedCompensationOn: boolean;
  onToggleCurvedCompensation: () => void;
  onSetCurvedCompensation?: (val: boolean) => void;
  materialVelocityMs: number;
  onChangeMaterialVelocityMs: (v: number) => void;
  stepWedgeDone: boolean;
  onRunWedgeCal: () => void;
  stepVelocityDone: boolean;
  onRunVelocityCal: () => void;
  stepAcgDone: boolean;
  onRunAcgCal: () => void;
  stepTcgDone: boolean;
  onRunTcgCal: () => void;
  stepEncoderDone: boolean;
  onRunEncoderCal: () => void;
  couplantApplied: boolean;
  onToggleCouplant: () => void;
  techId: OmniScanX4TechId;
  onChangeTechId: (tech: OmniScanX4TechId) => void;
  waveSet: OmniScanX4TfmWaveSet;
  onChangeWaveSet: (ws: OmniScanX4TfmWaveSet) => void;
  sparseFiringEnabled: boolean;
  onToggleSparseFiring: () => void;
  apertureElements: 16 | 32 | 64;
  onChangeApertureElements: (el: 16 | 32 | 64) => void;
  angleStartDeg: number;
  angleEndDeg: number;
  onChangeAngleFan: (startDeg: number, endDeg: number) => void;
  selectedAngleDeg: number;
  probeIndexOffsetMm: number;
  onChangeProbeIndexOffsetMm: (x: number) => void;
  encoderYmm: number;
  onChangeEncoderYmm: (y: number) => void;
  focalDepthMm: number;
  onChangeFocalDepthMm: (d: number) => void;
  showSkipMirror: boolean;
  dimensionMode: PautSceneDimensionMode;
  onChangeDimensionMode: (m: PautSceneDimensionMode) => void;
  arHudVisible: boolean;
  onToggleArHud: () => void;
  xrayWeldMode: boolean;
  onToggleXrayWeld: () => void;
  time4dProgress01: number;
  is4dPlaying: boolean;
  onToggle4dPlay: () => void;
  onChangeTime4d: (val: number) => void;
  activeFlawTarget: ExtendedWeldFlawId | 'sound_weld';
  onChangeFlawTarget: (flawId: ExtendedWeldFlawId | 'sound_weld') => void;
  flawMeta: {
    id: string;
    nameAr: string;
    nameEn: string;
    depthMm: number;
    heightMm: number;
    lengthMm: number;
    offsetXMm: number;
    verdict: 'ACCEPT' | 'REJECT';
    isHit: boolean;
  } | null;
  traineeVerdict: 'ACCEPT' | 'REJECT';
  onChangeTraineeVerdict: (v: 'ACCEPT' | 'REJECT') => void;
  onResetPracticalSetup?: () => void;
}

const ENCODER_SWEEP_ZONES = [10, 20, 30, 40, 50, 60, 70, 80, 90] as const;

export const OmniScanX4PracticalExamPanel: React.FC<OmniScanX4PracticalExamPanelProps> = ({
  language,
  specimenGeometry,
  onChangeSpecimenGeometry,
  pipeOdMm,
  onChangePipeOdMm,
  plateThicknessMm,
  onChangePlateThicknessMm,
  weldGrooveType,
  wedgeContour,
  onChangeWedgeContour,
  curvedCompensationOn,
  onToggleCurvedCompensation,
  onSetCurvedCompensation,
  materialVelocityMs,
  onChangeMaterialVelocityMs,
  stepWedgeDone,
  onRunWedgeCal,
  stepVelocityDone,
  onRunVelocityCal,
  stepAcgDone,
  onRunAcgCal,
  stepTcgDone,
  onRunTcgCal,
  stepEncoderDone,
  onRunEncoderCal,
  couplantApplied,
  onToggleCouplant,
  techId,
  onChangeTechId,
  waveSet,
  onChangeWaveSet,
  sparseFiringEnabled,
  onToggleSparseFiring,
  apertureElements,
  onChangeApertureElements,
  angleStartDeg,
  angleEndDeg,
  onChangeAngleFan,
  selectedAngleDeg,
  probeIndexOffsetMm,
  onChangeProbeIndexOffsetMm,
  encoderYmm,
  onChangeEncoderYmm,
  focalDepthMm,
  onChangeFocalDepthMm,
  showSkipMirror,
  dimensionMode,
  onChangeDimensionMode,
  arHudVisible,
  onToggleArHud,
  xrayWeldMode,
  onToggleXrayWeld,
  time4dProgress01,
  is4dPlaying,
  onToggle4dPlay,
  onChangeTime4d,
  activeFlawTarget,
  onChangeFlawTarget,
  flawMeta,
  traineeVerdict,
  onChangeTraineeVerdict,
  onResetPracticalSetup,
}) => {
  const isAr = language === 'ar';
  const [scenarioId, setScenarioId] = useState<string>(PAUT_X4_PRACTICAL_SCENARIOS[0].id);
  const [sweptZones, setSweptZones] = useState<number[]>([50]);
  const [submittedScorecard, setSubmittedScorecard] = useState<{
    scorePct: number;
    calPct: number;
    covPct: number;
    spatialPct: number;
    passed: boolean;
    xpEarned: number;
    tierLabel: string;
    feedback: string;
  } | null>(null);

  const activeScenario = useMemo<PautX4PracticalScenario>(
    () =>
      PAUT_X4_PRACTICAL_SCENARIOS.find((s) => s.id === scenarioId) ??
      PAUT_X4_PRACTICAL_SCENARIOS[0],
    [scenarioId]
  );

  const scanPathCoveragePct = Math.min(
    100,
    Math.round((sweptZones.length / ENCODER_SWEEP_ZONES.length) * 100)
  );

  const calReadout = useMemo(
    () =>
      evaluateOmniScanX4Calibration({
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
        stepWedgeDone,
        stepVelocityDone,
        stepAcgDone,
        stepTcgDone,
        stepEncoderDone,
      }),
    [
      specimenGeometry,
      pipeOdMm,
      plateThicknessMm,
      selectedAngleDeg,
      materialVelocityMs,
      wedgeContour,
      curvedCompensationOn,
      stepWedgeDone,
      stepVelocityDone,
      stepAcgDone,
      stepTcgDone,
      stepEncoderDone,
    ]
  );

  const evalResult = useMemo(
    () =>
      evaluatePautX4PracticalExam(activeScenario, {
        geometry: specimenGeometry,
        pipeOdMm,
        wallThicknessMm: plateThicknessMm,
        wedgeContour,
        curvedCompensationOn,
        materialVelocityMs,
        stepWedgeDone,
        stepVelocityDone,
        stepAcgDone,
        stepTcgDone,
        stepEncoderDone,
        couplantApplied,
        techId,
        waveSet,
        sparseFiringEnabled,
        apertureElements,
        angleStartDeg,
        angleEndDeg,
        selectedAngleDeg,
        dimensionMode,
        arHudVisible,
        xrayWeldMode,
        time4dProgress01,
        scanPathCoveragePct,
        flawId: activeFlawTarget,
        traineeVerdict,
      }),
    [
      activeScenario,
      specimenGeometry,
      pipeOdMm,
      plateThicknessMm,
      wedgeContour,
      curvedCompensationOn,
      materialVelocityMs,
      stepWedgeDone,
      stepVelocityDone,
      stepAcgDone,
      stepTcgDone,
      stepEncoderDone,
      couplantApplied,
      techId,
      waveSet,
      sparseFiringEnabled,
      apertureElements,
      angleStartDeg,
      angleEndDeg,
      selectedAngleDeg,
      dimensionMode,
      arHudVisible,
      xrayWeldMode,
      time4dProgress01,
      scanPathCoveragePct,
      activeFlawTarget,
      traineeVerdict,
    ]
  );

  const recordEncoderPosition = (nextY: number) => {
    onChangeEncoderYmm(nextY);
    const bucket = Math.max(10, Math.min(90, Math.round(nextY / 10) * 10));
    setSweptZones((prev) => (prev.includes(bucket) ? prev : [...prev, bucket]));
  };

  const handleSelectScenario = (sc: PautX4PracticalScenario) => {
    setScenarioId(sc.id);
    onChangeFlawTarget(sc.targetFlawId);
    onChangePlateThicknessMm(sc.wallThicknessMm);
    onChangePipeOdMm(sc.pipeOdMm);
    onChangeFocalDepthMm(sc.targetFocusDepthMm);
    setSweptZones([50]);
    setSubmittedScorecard(null);
  };

  const handleAutoSweepFullWeld = () => {
    setSweptZones([...ENCODER_SWEEP_ZONES]);
    onChangeEncoderYmm(50);
    onChangeProbeIndexOffsetMm(36);
  };

  const handleAutoCalibrateAndAlign = () => {
    onChangeSpecimenGeometry(activeScenario.geometry);
    onChangePipeOdMm(activeScenario.pipeOdMm);
    onChangePlateThicknessMm(activeScenario.wallThicknessMm);
    onChangeWedgeContour(activeScenario.requiredWedgeContour);
    if (onSetCurvedCompensation) {
      onSetCurvedCompensation(activeScenario.requiresCurvedComp);
    } else if (activeScenario.requiresCurvedComp !== curvedCompensationOn) {
      onToggleCurvedCompensation();
    }
    onChangeMaterialVelocityMs(activeScenario.requiredWaveSet === 'LL-L' ? 5920 : 3240);
    onRunWedgeCal();
    onRunVelocityCal();
    onRunAcgCal();
    onRunTcgCal();
    onRunEncoderCal();
    if (!couplantApplied) onToggleCouplant();
    onChangeTechId(activeScenario.requiredTech);
    onChangeWaveSet(activeScenario.requiredWaveSet);
    if (activeScenario.requiresSparseFiring && !sparseFiringEnabled) {
      onToggleSparseFiring();
    }
    onChangeApertureElements(32);
    onChangeAngleFan(40, 70);
    onChangeDimensionMode(activeScenario.recommendedDimensionMode);
    if (!arHudVisible) onToggleArHud();
    if (!xrayWeldMode) onToggleXrayWeld();
    onChangeTime4d(0.65);
    onChangeFlawTarget(activeScenario.targetFlawId);
    handleAutoSweepFullWeld();
  };

  const handleGradeAndLogExam = () => {
    const record = recordSimulationAttempt({
      simulatorId: 'omniscan-x4-ar-practical-exam',
      targetSubTab: 'sim_labs_rt',
      simulatorTitle: {
        ar: `الاختبار العملي OmniScan X4 (${activeScenario.code})`,
        en: `OmniScan X4 Practical AR Exam (${activeScenario.code})`,
      },
      ndtMethod: 'PAUT',
      defectTypes: [
        {
          id: activeScenario.targetFlawId,
          ar: flawMeta?.nameAr ?? activeScenario.titleAr,
          en: flawMeta?.nameEn ?? activeScenario.titleEn,
        },
      ],
      status: evalResult.passed ? 'PASS' : 'FAIL',
      codeVerdict: activeScenario.targetVerdict,
      traineeVerdict,
      codeStandard: 'ASME Sec V Art. 4 · API 1104 (X4 TFM/PCI)',
      scorePct: evalResult.overallScorePct,
      notes: {
        ar: `المعايرة ${evalResult.calibrationQualityPct}% · التغطية ${evalResult.coverageAccuracyPct}% · المكاني AR/4D/7D ${evalResult.spatialVerificationPct}%`,
        en: `Cal ${evalResult.calibrationQualityPct}% · Coverage ${evalResult.coverageAccuracyPct}% · AR/4D/7D ${evalResult.spatialVerificationPct}%`,
      },
    });

    setSubmittedScorecard({
      scorePct: evalResult.overallScorePct,
      calPct: evalResult.calibrationQualityPct,
      covPct: evalResult.coverageAccuracyPct,
      spatialPct: evalResult.spatialVerificationPct,
      passed: evalResult.passed,
      xpEarned: record.xpEarned || evalResult.xpAwarded,
      tierLabel: isAr ? evalResult.tierLabelAr : evalResult.tierLabelEn,
      feedback: isAr ? evalResult.summaryFeedbackAr : evalResult.summaryFeedbackEn,
    });
  };

  return (
    <div
      data-testid="x4-practical-exam-lab"
      className="rounded-2xl border border-cyan-500/35 bg-slate-950 p-4 sm:p-5 space-y-5 text-slate-100"
    >
      {/* Header & Scenario Switcher */}
      <div className="space-y-3 border-b border-slate-800 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-400">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'الاختبار العملي الموجّه بالواقع المعزز AR / 3D / 4D / 7D · Evident OmniScan X4'
                  : 'Guided AR / 3D / 4D / 7D Practical Calibration & Coverage Exam · OmniScan X4'}
              </span>
            </div>
            <h4 className="text-base sm:text-lg font-black text-white">
              {isAr
                ? 'تحقّق من جودة المعايرة (فلات/كيرف) ودقة تغطية المسح واحصل على درجتك الفورية'
                : 'Verify Flat/Curved Calibration Quality & Scan Coverage Accuracy for Instant Grading'}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="x4-prac-auto-solve-btn"
              onClick={handleAutoCalibrateAndAlign}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-300 font-bold text-xs cursor-pointer flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'تطبيق المعايرة المثالية للاختبار' : 'Apply Optimal Exam Setup'}</span>
            </button>

            {onResetPracticalSetup && (
              <button
                type="button"
                data-testid="x4-prac-reset-btn"
                onClick={() => {
                  onResetPracticalSetup();
                  setSweptZones([50]);
                  setSubmittedScorecard(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 font-bold text-xs cursor-pointer flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'إعادة ضبط المحاولة' : 'Reset Attempt'}</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Industrial Exam Scenarios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
          {PAUT_X4_PRACTICAL_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                data-testid={`x4-prac-scenario-${sc.id}`}
                onClick={() => handleSelectScenario(sc)}
                className={`p-2.5 rounded-xl border text-start cursor-pointer transition flex flex-col justify-between gap-1 ${
                  active
                    ? 'bg-cyan-500/15 border-cyan-400 text-white shadow'
                    : 'bg-slate-900/75 border-slate-800 text-slate-300 hover:border-cyan-400/50'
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

        {/* Objective Strip */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs text-slate-200 flex items-start gap-2">
          <Target className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{isAr ? activeScenario.objectiveAr : activeScenario.objectiveEn}</span>
        </div>
      </div>

      {/* Main Two-Zone Sandbox (7 Cols Stage & Cal Controls + 5 Cols Step Verification & Grading) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* LEFT STAGE ZONE (7 Cols) */}
        <div className="xl:col-span-7 space-y-4">
          {/* Interactive 3D / 4D / AR / 7D Spatial Scene */}
          <PautThreeScene
            language={language}
            stageMode="inspection"
            dimensionMode={dimensionMode}
            onChangeDimensionMode={onChangeDimensionMode}
            specimenGeometry={specimenGeometry}
            weldGrooveType={weldGrooveType}
            plateThicknessMm={plateThicknessMm}
            probeIndexOffsetMm={probeIndexOffsetMm}
            encoderYmm={encoderYmm}
            selectedAngleDeg={selectedAngleDeg}
            apertureElements={apertureElements}
            focalDepthMm={focalDepthMm}
            showSkipMirror={showSkipMirror}
            xrayWeldMode={xrayWeldMode}
            onToggleXrayWeld={onToggleXrayWeld}
            arHudVisible={arHudVisible}
            onToggleArHud={onToggleArHud}
            time4dProgress01={time4dProgress01}
            is4dPlaying={is4dPlaying}
            onToggle4dPlay={onToggle4dPlay}
            onChangeTime4d={onChangeTime4d}
            flaw={flawMeta}
          />

          {/* Calibration & Coupling Controls Deck */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 text-xs font-mono">
              <span className="font-bold text-emerald-300 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? '1. لوحة ضبط المعايرة الهندسية والحزم الصوتية'
                    : '1. Geometry, Wedge, Calibration Steps & X4 Tech Controls'}
                </span>
              </span>
              <span className="text-slate-300 tabular-nums">
                {calReadout.isContouredMatch
                  ? isAr
                    ? 'تطابق الويدج 0.0 dB ✓'
                    : 'Wedge Match 0.0 dB ✓'
                  : isAr
                  ? `فقد هوائي -${calReadout.couplantLossDb}dB!`
                  : `Air-Gap Loss -${calReadout.couplantLossDb}dB!`}
              </span>
            </div>

            {/* Geometry, Pipe OD, Wedge Contour, OD/ID Comp */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <button
                type="button"
                data-testid="x4-prac-geo-flat"
                onClick={() => onChangeSpecimenGeometry('flat')}
                className={`py-2 px-2.5 rounded-lg border font-bold cursor-pointer ${
                  specimenGeometry === 'flat'
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-950 text-slate-300 border-slate-800'
                }`}
              >
                {isAr ? 'عينة فلات (Flat)' : 'Flat Block'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-geo-curved"
                onClick={() => onChangeSpecimenGeometry('curved')}
                className={`py-2 px-2.5 rounded-lg border font-bold cursor-pointer ${
                  specimenGeometry === 'curved'
                    ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                    : 'bg-slate-950 text-slate-300 border-slate-800'
                }`}
              >
                {isAr ? `كيرف OD ${pipeOdMm}mm` : `Curved OD ${pipeOdMm}mm`}
              </button>

              <button
                type="button"
                data-testid="x4-prac-wedge-aod"
                onClick={() =>
                  onChangeWedgeContour(
                    wedgeContour === 'curved_aod_matched' ? 'flat_standard' : 'curved_aod_matched'
                  )
                }
                className={`py-2 px-2.5 rounded-lg border font-bold cursor-pointer ${
                  wedgeContour === 'curved_aod_matched'
                    ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                    : 'bg-slate-950 text-amber-300 border-amber-500/40'
                }`}
              >
                {wedgeContour === 'curved_aod_matched'
                  ? isAr
                    ? 'ويدج AOD مقوّس'
                    : 'AOD Contoured Wedge'
                  : isAr
                  ? 'ويدج فلات قياسي'
                  : 'Flat Standard Wedge'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-curved-comp"
                onClick={onToggleCurvedCompensation}
                className={`py-2 px-2.5 rounded-lg border font-bold cursor-pointer ${
                  curvedCompensationOn
                    ? 'bg-sky-500 text-slate-950 border-sky-300'
                    : 'bg-slate-950 text-slate-300 border-slate-800'
                }`}
              >
                {isAr
                  ? curvedCompensationOn
                    ? 'تعويض OD/ID: ON'
                    : 'تعويض OD/ID: OFF'
                  : curvedCompensationOn
                  ? 'OD/ID Comp: ON'
                  : 'OD/ID Comp: OFF'}
              </button>
            </div>

            {specimenGeometry === 'curved' && (
              <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono">
                <span className="text-slate-400">
                  {isAr ? 'قطر الأنبوب القياسي OD:' : 'Curved Pipe OD:'}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[114, 219, 324].map((od) => (
                    <button
                      key={od}
                      type="button"
                      data-testid={`x4-prac-od-${od}`}
                      onClick={() => onChangePipeOdMm(od)}
                      className={`px-2.5 py-1 rounded border cursor-pointer font-bold tabular-nums ${
                        pipeOdMm === od
                          ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                          : 'bg-slate-900 text-slate-300 border-slate-700'
                      }`}
                    >
                      {od}mm
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 5 Calibration Steps + Couplant */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-bold">
              <button
                type="button"
                data-testid="x4-prac-step-wedge"
                onClick={onRunWedgeCal}
                className={`py-2 px-2.5 rounded-lg border text-start cursor-pointer ${
                  stepWedgeDone
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {stepWedgeDone ? '✓ ' : ''}
                {isAr ? '1. تأخير الويدج' : '1. Wedge Delay'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-step-vel"
                onClick={onRunVelocityCal}
                className={`py-2 px-2.5 rounded-lg border text-start cursor-pointer ${
                  stepVelocityDone
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {stepVelocityDone ? '✓ ' : ''}
                {isAr ? '2. سرعة الصوت' : '2. Velocity Check'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-step-acg"
                onClick={onRunAcgCal}
                className={`py-2 px-2.5 rounded-lg border text-start cursor-pointer ${
                  stepAcgDone
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {stepAcgDone ? '✓ ' : ''}
                {isAr ? '3. موازنة ACG' : '3. ACG Angle Bal'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-step-tcg"
                onClick={onRunTcgCal}
                className={`py-2 px-2.5 rounded-lg border text-start cursor-pointer ${
                  stepTcgDone
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {stepTcgDone ? '✓ ' : ''}
                {isAr ? '4. منحنى 3-Pt TCG' : '4. 3-Pt Auto-TCG'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-step-encoder"
                onClick={onRunEncoderCal}
                className={`py-2 px-2.5 rounded-lg border text-start cursor-pointer ${
                  stepEncoderDone
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {stepEncoderDone ? '✓ ' : ''}
                {isAr ? '5. معايرة Encoder' : '5. Encoder 100mm'}
              </button>

              <button
                type="button"
                data-testid="x4-prac-couplant-btn"
                onClick={onToggleCouplant}
                className={`py-2 px-2.5 rounded-lg border text-start cursor-pointer flex items-center gap-1.5 ${
                  couplantApplied
                    ? 'bg-sky-950/50 border-sky-400/50 text-sky-200'
                    : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                }`}
              >
                <Droplets className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{couplantApplied ? (isAr ? 'كابلنت ✓' : 'Couplant ✓') : isAr ? 'بدون كابلنت!' : 'Dry!'}</span>
              </button>
            </div>

            {/* X4 Technology + WaveSet + Sparse + Fan Laws */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 text-[10.5px] font-mono">
                {OMNISCAN_X4_TECHNOLOGIES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    data-testid={`x4-prac-tech-${t.id}`}
                    onClick={() => onChangeTechId(t.id)}
                    className={`py-1.5 px-2 rounded border font-bold cursor-pointer ${
                      techId === t.id
                        ? 'bg-amber-400 text-slate-950 border-amber-200'
                        : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    {t.shortLabel}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                <div className="flex flex-wrap gap-1.5">
                  {OMNISCAN_X4_TFM_WAVESETS.map((ws) => (
                    <button
                      key={ws.id}
                      type="button"
                      data-testid={`x4-prac-wave-${ws.id}`}
                      onClick={() => onChangeWaveSet(ws.id)}
                      className={`px-2 py-1 rounded border font-bold cursor-pointer ${
                        waveSet === ws.id
                          ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                          : 'bg-slate-950 text-slate-300 border-slate-800'
                      }`}
                    >
                      {ws.id}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  data-testid="x4-prac-sparse-btn"
                  onClick={onToggleSparseFiring}
                  className={`px-2.5 py-1 rounded border font-bold cursor-pointer flex items-center gap-1 ${
                    sparseFiringEnabled
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-slate-950 text-slate-300 border-slate-700'
                  }`}
                >
                  <Zap className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>Sparse Firing {sparseFiringEnabled ? 'ON' : 'OFF'}</span>
                </button>
              </div>
            </div>

            {/* Live Encoder Sweep Coverage Strip */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-bold text-cyan-300">
                  {isAr
                    ? `مسح التغطية الميدانية للإنكودر (${scanPathCoveragePct}%)`
                    : `Weld Scan Coverage Map (${scanPathCoveragePct}%)`}
                </span>
                <button
                  type="button"
                  data-testid="x4-prac-sweep-all-btn"
                  onClick={handleAutoSweepFullWeld}
                  className="px-2.5 py-1 rounded bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-[11px] cursor-pointer flex items-center gap-1"
                >
                  <Play className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{isAr ? 'تنفيذ المسح الكامل 100%' : 'Run Full Weld Sweep 100%'}</span>
                </button>
              </div>

              <div className="grid grid-cols-9 gap-1" aria-label={isAr ? 'قطاعات تغطية اللحام' : 'Weld coverage segments'}>
                {ENCODER_SWEEP_ZONES.map((z) => {
                  const visited = sweptZones.includes(z);
                  return (
                    <button
                      key={z}
                      type="button"
                      onClick={() => recordEncoderPosition(z)}
                      className={`py-1.5 rounded text-[10px] font-mono font-bold border cursor-pointer tabular-nums ${
                        visited
                          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                          : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-cyan-500/40'
                      }`}
                    >
                      {z}
                    </button>
                  );
                })}
              </div>

              <input
                type="range"
                data-testid="x4-prac-encoder-slider"
                min={10}
                max={90}
                step={5}
                value={encoderYmm}
                onChange={(e) => recordEncoderPosition(Number(e.target.value))}
                aria-label={isAr ? 'موضع مسح الإنكودر بالمليمتر' : 'Encoder scan position Y mm'}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* RIGHT CONCEPT & REAL-TIME GRADING DECK (5 Cols) */}
        <div className="xl:col-span-5 space-y-4">
          {/* Quantitative Live Metrics Board */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'مؤشرات التقييم المباشر للمتدرب' : 'Live Quantitative Exam Rubric'}</span>
              </span>
              <span
                data-testid="x4-prac-overall-score"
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
                  data-testid="x4-prac-cal-pct"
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
                  data-testid="x4-prac-cov-pct"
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
                  data-testid="x4-prac-spatial-pct"
                  className="text-sm font-black text-amber-300 tabular-nums"
                >
                  {evalResult.spatialVerificationPct}%
                </div>
              </div>
            </div>

            {/* 6 Reactive Verification Steps */}
            <div className="space-y-2" data-testid="x4-prac-checklist">
              {evalResult.steps.map((st) => (
                <div
                  key={st.id}
                  data-testid={`x4-prac-check-${st.id}`}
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

            {/* Final Code Disposition Verdict & Submit Grade */}
            <div className="pt-2 border-t border-slate-800 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-bold text-cyan-300">
                  {isAr ? 'قرار الكود النهائي (ASME / API):' : 'Final Code Verdict (ASME / API):'}
                </span>
                <div className="flex gap-1.5">
                  {(['ACCEPT', 'REJECT'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      data-testid={`x4-prac-verdict-${v}`}
                      onClick={() => onChangeTraineeVerdict(v)}
                      className={`px-3 py-1 rounded-lg border text-xs font-black cursor-pointer ${
                        traineeVerdict === v
                          ? v === 'REJECT'
                            ? 'bg-rose-500 text-white border-rose-300'
                            : 'bg-emerald-500 text-slate-950 border-emerald-300'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                data-testid="x4-prac-submit-grade-btn"
                onClick={handleGradeAndLogExam}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs cursor-pointer flex items-center justify-center gap-2 transition"
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'اعتماد الدرجة النهائية وتسجيل التقييم الفوري'
                    : 'Grade & Log OmniScan X4 Practical Exam'}
                </span>
              </button>

              {submittedScorecard && (
                <div
                  data-testid="x4-prac-scorecard-banner"
                  className={`rounded-xl border p-3 text-xs space-y-1.5 ${
                    submittedScorecard.passed
                      ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                      : 'bg-amber-950/35 border-amber-500/50 text-amber-100'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono font-black">
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{submittedScorecard.tierLabel}</span>
                    </span>
                    <span className="text-amber-300 tabular-nums">
                      {submittedScorecard.scorePct}% · +{submittedScorecard.xpEarned} XP
                    </span>
                  </div>
                  <p className="text-[11px] leading-relaxed">{submittedScorecard.feedback}</p>
                </div>
              )}

              <div className="text-[10.5px] font-mono text-slate-400 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? `التحقق المكاني النشط: ${dimensionMode.toUpperCase()} · AR HUD: ${arHudVisible ? 'ON' : 'OFF'} · X-Ray: ${xrayWeldMode ? 'ON' : 'OFF'}`
                    : `Spatial Active: ${dimensionMode.toUpperCase()} · AR HUD: ${arHudVisible ? 'ON' : 'OFF'} · X-Ray: ${xrayWeldMode ? 'ON' : 'OFF'}`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
