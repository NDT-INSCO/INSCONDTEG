import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Cpu,
  Gauge,
  Radio,
  Sliders,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import type { Language } from '../../../types';
import {
  ALL_WELD_DEFECTS_CATALOG,
  ExtendedWeldFlawId,
} from '../../../data/utWeldDefectsCatalog';
import {
  evaluateOmniScanX4ScanPlan,
  OMNISCAN_X4_TECHNOLOGIES,
  OMNISCAN_X4_TFM_WAVESETS,
  OMNISCAN_X4_TRAINING_MISSIONS,
  OmniScanX4TechId,
  OmniScanX4TfmWaveSet,
  OmniScanX4TrainingMission,
  PautColorPaletteId,
} from '../../../data/pautDeviceEngine';
import { gradeAndRecordWorkshopAttempt } from '../../../utils/workshopTrainingResultsStore';

export type PautFlawTargetOption = ExtendedWeldFlawId | 'sound_weld';

export interface OmniScanX4SoftwareViewProps {
  language: Language;
  techId: OmniScanX4TechId;
  onChangeTechId: (tech: OmniScanX4TechId) => void;
  waveSet: OmniScanX4TfmWaveSet;
  onChangeWaveSet: (ws: OmniScanX4TfmWaveSet) => void;
  sparseFiringEnabled: boolean;
  onToggleSparseFiring: () => void;
  specimenGeometry: 'flat' | 'curved';
  onChangeSpecimenGeometry: (geo: 'flat' | 'curved') => void;
  pipeOdMm: number;
  onChangePipeOdMm: (od: number) => void;
  plateThicknessMm: number;
  apertureElements: 16 | 32 | 64;
  onChangeApertureElements: (ap: 16 | 32 | 64) => void;
  gainDb: number;
  onChangeGainDb: (gain: number) => void;
  activeFlawTarget: PautFlawTargetOption;
  onChangeFlawTarget: (flaw: PautFlawTargetOption) => void;
  colorPalette: PautColorPaletteId;
  onChangeColorPalette: (pal: PautColorPaletteId) => void;
  curvedCalCompleted?: boolean;
  flatCalCompleted?: boolean;
  onOpenCalibrationLab?: (geo: 'flat' | 'curved') => void;
}

export const OmniScanX4SoftwareView: React.FC<OmniScanX4SoftwareViewProps> = ({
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
  onChangeGainDb,
  activeFlawTarget,
  onChangeFlawTarget,
  colorPalette,
  onChangeColorPalette,
  curvedCalCompleted = false,
  flatCalCompleted = false,
  onOpenCalibrationLab,
}) => {
  const isAr = language === 'ar';

  const [roiWidthMm, setRoiWidthMm] = useState<number>(30);
  const [roiHeightMm, setRoiHeightMm] = useState<number>(22);
  const [activeMissionId, setActiveMissionId] = useState<string>(OMNISCAN_X4_TRAINING_MISSIONS[2].id);
  const [missionResultMsg, setMissionResultMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const reconCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const activeTech =
    OMNISCAN_X4_TECHNOLOGIES.find((t) => t.id === techId) ?? OMNISCAN_X4_TECHNOLOGIES[2];
  const activeWaveSet =
    OMNISCAN_X4_TFM_WAVESETS.find((w) => w.id === waveSet) ?? OMNISCAN_X4_TFM_WAVESETS[0];
  const activeMission =
    OMNISCAN_X4_TRAINING_MISSIONS.find((m) => m.id === activeMissionId) ??
    OMNISCAN_X4_TRAINING_MISSIONS[0];

  const flawMeta = useMemo(() => {
    const match = ALL_WELD_DEFECTS_CATALOG.find((d) => d.id === activeFlawTarget);
    if (!match || activeFlawTarget === 'sound_weld') {
      return {
        id: 'sound_weld' as const,
        nameAr: 'لحام سليم خالٍ من العيوب (Sound Weld)',
        nameEn: '100% Sound Weld Joint',
        depthMm: 0,
        heightMm: 0,
        lengthMm: 0,
        offsetXMm: 0,
        verdict: 'ACCEPT' as const,
      };
    }
    return {
      id: match.id,
      nameAr: match.name.ar,
      nameEn: match.name.en,
      depthMm: Number((match.nominalDepthRatio * plateThicknessMm).toFixed(1)),
      heightMm: match.heightMm,
      lengthMm: match.lengthMm,
      offsetXMm: match.distanceFromWeldCenterMm,
      verdict: match.defaultAsmeVerdict as 'ACCEPT' | 'REJECT',
    };
  }, [activeFlawTarget, plateThicknessMm]);

  const scanPlanMetrics = useMemo(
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

  // Render Live TFM / PCI / Twin TFM-PCI / TOFD / S-Scan Software Reconstruction Canvas
  useEffect(() => {
    const canvas = reconCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.fillStyle = techId === 'pci' ? '#040814' : techId === 'paut_tofd' ? '#0b101b' : '#050b18';
    ctx.fillRect(0, 0, w, h);

    // Coordinate grid inside OmniScan X4 ROI frame
    ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
    ctx.lineWidth = 0.8;
    for (let x = 40; x < w; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 18);
      ctx.lineTo(x, h - 18);
      ctx.stroke();
    }
    for (let y = 24; y < h; y += 36) {
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(w - 20, y);
      ctx.stroke();
    }

    const cx = w * 0.5;
    const topY = 30;
    const botY = h - 34;

    if (techId === 'paut_tofd') {
      // TOFD D-Scan: Lateral Wave band, Phase-Inverted Upper/Lower Diffraction Hyperbolas, Backwall
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(24, topY + 6, w - 48, 4);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(24, topY + 11, w - 48, 3);

      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(24, botY - 8, w - 48, 5);
      ctx.fillStyle = '#334155';
      ctx.fillRect(24, botY - 13, w - 48, 4);

      if (flawMeta.id !== 'sound_weld') {
        const tipTopY = topY + 18 + (flawMeta.depthMm / Math.max(10, plateThicknessMm)) * (botY - topY - 40);
        const tipBotY = Math.min(botY - 18, tipTopY + Math.max(12, flawMeta.heightMm * 4.5));

        // Upper tip white-black-white arc
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 56, tipTopY + 10);
        ctx.lineTo(cx, tipTopY);
        ctx.lineTo(cx + 56, tipTopY + 10);
        ctx.stroke();

        // Lower tip phase-inverted dark-bright arc
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(cx - 52, tipBotY + 10);
        ctx.lineTo(cx, tipBotY);
        ctx.lineTo(cx + 52, tipBotY + 10);
        ctx.stroke();
      }

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 10px monospace';
      ctx.fillText('TOFD D-SCAN · LATERAL WAVE + PHASE-INVERTED DIFFRACTION TIPS + BACKWALL', 26, 16);
      return;
    }

    // Weld Bevel Overlay inside TFM / PCI ROI
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 46, topY);
    ctx.lineTo(cx - 10, botY);
    ctx.lineTo(cx + 10, botY);
    ctx.lineTo(cx + 46, topY);
    ctx.stroke();

    // TFM ROI Bounding Frame
    const roiBoxW = Math.min(w - 60, (roiWidthMm / 56) * (w - 80));
    const roiBoxH = Math.min(h - 56, (roiHeightMm / 40) * (h - 56));
    ctx.strokeStyle = techId === 'pci' ? '#22d3ee' : '#10b981';
    ctx.setLineDash([5, 3]);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - roiBoxW / 2, topY + 4, roiBoxW, roiBoxH);
    ctx.setLineDash([]);

    // Backwall echo strip (curved if specimenGeometry === 'curved')
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(28, botY);
    ctx.lineTo(w - 28, botY);
    ctx.stroke();

    if (flawMeta.id !== 'sound_weld') {
      const fx = cx + flawMeta.offsetXMm * 3.8;
      const fy =
        topY +
        10 +
        (flawMeta.depthMm / Math.max(8, plateThicknessMm)) * (botY - topY - 22);
      const fhPx = Math.max(8, flawMeta.heightMm * 4.2);

      if (techId === 'pci' || techId === 'twin_tfm_pci') {
        // PCI highlights high statistical phase coherence on crack tips without blooming!
        const tipGradTop = ctx.createRadialGradient(fx, fy - fhPx * 0.45, 1, fx, fy - fhPx * 0.45, 15);
        tipGradTop.addColorStop(0, '#ffffff');
        tipGradTop.addColorStop(0.35, '#22d3ee');
        tipGradTop.addColorStop(0.75, '#6366f1');
        tipGradTop.addColorStop(1, 'rgba(99, 102, 241, 0)');
        ctx.fillStyle = tipGradTop;
        ctx.beginPath();
        ctx.arc(fx, fy - fhPx * 0.45, 15, 0, Math.PI * 2);
        ctx.fill();

        const tipGradBot = ctx.createRadialGradient(fx, fy + fhPx * 0.45, 1, fx, fy + fhPx * 0.45, 15);
        tipGradBot.addColorStop(0, '#ffffff');
        tipGradBot.addColorStop(0.35, '#fbbf24');
        tipGradBot.addColorStop(0.75, '#f43f5e');
        tipGradBot.addColorStop(1, 'rgba(244, 63, 94, 0)');
        ctx.fillStyle = tipGradBot;
        ctx.beginPath();
        ctx.arc(fx, fy + fhPx * 0.45, 15, 0, Math.PI * 2);
        ctx.fill();

        // Crisp hairline crack body linking both coherent tips
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(fx, fy - fhPx * 0.45);
        ctx.lineTo(fx, fy + fhPx * 0.45);
        ctx.stroke();

        // Dual side mirror if Twin TFM/PCI
        if (techId === 'twin_tfm_pci') {
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(fx, fy, 11, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else {
        // Amplitude-based TFM / PAUT focal spot
        const gainRadius = Math.max(12, 16 + (gainDb - 40) * 0.45);
        const radGrad = ctx.createRadialGradient(fx, fy, 2, fx, fy, gainRadius * 1.4);
        radGrad.addColorStop(0, colorPalette === 'grayscale' ? '#ffffff' : '#ef4444');
        radGrad.addColorStop(0.38, colorPalette === 'grayscale' ? '#cbd5e1' : '#f59e0b');
        radGrad.addColorStop(0.7, colorPalette === 'grayscale' ? '#475569' : '#22c55e');
        radGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
        ctx.fillStyle = radGrad;
        ctx.beginPath();
        ctx.arc(fx, fy, gainRadius * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Header label inside software canvas
    ctx.fillStyle = techId === 'pci' ? '#22d3ee' : '#fbbf24';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(
      `OMNISCAN X4 · ${activeTech.shortLabel} · ${waveSet} · ROI ${roiWidthMm}x${roiHeightMm}mm · ${scanPlanMetrics.frameRateHz} Hz`,
      22,
      16
    );
  }, [
    techId,
    waveSet,
    roiWidthMm,
    roiHeightMm,
    gainDb,
    colorPalette,
    plateThicknessMm,
    flawMeta,
    activeTech.shortLabel,
    scanPlanMetrics.frameRateHz,
  ]);

  const handleLoadMission = (mission: OmniScanX4TrainingMission) => {
    setActiveMissionId(mission.id);
    onChangeTechId(mission.targetTech);
    onChangeWaveSet(mission.targetWaveSet);
    onChangeSpecimenGeometry(mission.targetGeometry);
    onChangeFlawTarget(mission.targetFlaw);
    if (mission.requiresSparseFiring && !sparseFiringEnabled) {
      onToggleSparseFiring();
    }
    setMissionResultMsg(null);
  };

  const handleVerifyMission = () => {
    const techMatch = techId === activeMission.targetTech;
    const waveMatch = waveSet === activeMission.targetWaveSet;
    const geoMatch = specimenGeometry === activeMission.targetGeometry;
    const sparseMatch = !activeMission.requiresSparseFiring || (sparseFiringEnabled && scanPlanMetrics.frameRateHz >= 35);
    const calMatch =
      activeMission.id === 'x4_mission_flat_cal'
        ? flatCalCompleted
        : activeMission.id === 'x4_mission_curved_cal'
        ? curvedCalCompleted
        : true;

    const passed = techMatch && waveMatch && geoMatch && sparseMatch && calMatch;
    const scorePct =
      (techMatch ? 30 : 0) +
      (waveMatch ? 25 : 0) +
      (geoMatch ? 20 : 0) +
      (sparseMatch ? 15 : 0) +
      (calMatch ? 10 : 0);

    gradeAndRecordWorkshopAttempt({
      instrument: 'PAUT',
      deviceModel: `Evident OmniScan X4 (${activeTech.shortLabel} · ${waveSet})`,
      specimenGeometry,
      defectId: activeFlawTarget,
      defectNameAr: flawMeta.nameAr,
      defectNameEn: flawMeta.nameEn,
      actualDepthMm: flawMeta.depthMm,
      measuredDepthMm: flawMeta.depthMm,
      actualLengthMm: flawMeta.lengthMm,
      measuredLengthMm: flawMeta.lengthMm,
      echoAmplitudePct: scanPlanMetrics.aimCoveragePct,
      codeStandard: 'ASME Sec V Art. 4 (TFM/PCI)',
      traineeVerdict: flawMeta.verdict,
      actualCodeVerdict: flawMeta.verdict,
    });

    setMissionResultMsg({
      ok: passed,
      text: passed
        ? isAr
          ? `تم اجتياز "${activeMission.titleAr}" بنجاح (${scorePct}% · +${activeMission.xpReward} XP)!`
          : `Passed "${activeMission.titleEn}" (${scorePct}% · +${activeMission.xpReward} XP)!`
        : isAr
        ? `التحقق الحالي: ${scorePct}% — راجع خطوات التدريب (التقنية: ${techMatch ? '✓' : '✗'} · المسار: ${waveMatch ? '✓' : '✗'} · الهندسة: ${geoMatch ? '✓' : '✗'}${!calMatch ? ' · أكمل المعايرة بالمعمل' : ''}).`
        : `Score ${scorePct}% — Check mission checklist (Tech: ${techMatch ? 'OK' : 'Fix'}, Wave: ${waveMatch ? 'OK' : 'Fix'}, Geometry: ${geoMatch ? 'OK' : 'Fix'}${!calMatch ? ', Complete Calibration Lab' : ''}).`,
    });
  };

  return (
    <div
      data-testid="omniscan-x4-software-suite"
      className="rounded-2xl border border-amber-500/35 bg-slate-950 p-4 sm:p-5 space-y-5"
    >
      {/* Top Evident OmniScan X4 MXU Header & Technology Mode Switcher */}
      <div className="space-y-3 border-b border-slate-800 pb-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400">
              <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>EVIDENT OMNISCAN® X4 SOFTWARE · MXU + SCANPLAN™ SUITE</span>
            </div>
            <h4 className="text-base sm:text-lg font-black text-white">
              {isAr
                ? 'برنامج التشغيل المتكامل: TFM · PCI · Twin TFM/PCI · PAUT + TOFD · ScanPlan AIM'
                : 'Integrated OmniScan X4 Software: TFM · PCI · Twin TFM/PCI · PAUT + TOFD · ScanPlan'}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <button
              type="button"
              data-testid="x4-sw-sparse-toggle"
              onClick={onToggleSparseFiring}
              className={`px-3 py-1.5 rounded-lg border font-bold cursor-pointer flex items-center gap-1.5 ${
                sparseFiringEnabled
                  ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                  : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-400/50'
              }`}
            >
              <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {sparseFiringEnabled
                  ? isAr
                    ? 'Sparse Firing 3× مفعّل'
                    : 'Sparse Firing 3× ON'
                  : isAr
                  ? 'تشغيل Sparse Firing 3×'
                  : 'Sparse Firing OFF'}
              </span>
            </button>

            {onOpenCalibrationLab && (
              <button
                type="button"
                data-testid="x4-sw-open-cal-btn"
                onClick={() => onOpenCalibrationLab(specimenGeometry)}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-black cursor-pointer flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'فتح معمل معايرة فلات وكيرف' : 'Open Flat & Curved Cal Lab'}</span>
              </button>
            )}
          </div>
        </div>

        {/* All 6 Evident OmniScan X4 Technologies Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {OMNISCAN_X4_TECHNOLOGIES.map((t) => {
            const active = t.id === techId;
            return (
              <button
                key={t.id}
                type="button"
                data-testid={`x4-tech-btn-${t.id}`}
                onClick={() => onChangeTechId(t.id)}
                className={`p-2.5 rounded-xl border text-start cursor-pointer transition flex flex-col justify-between ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400 text-white shadow'
                    : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-cyan-400/50'
                }`}
              >
                <div className="font-mono text-xs font-black">{t.shortLabel}</div>
                <div className="text-[10px] text-amber-300 mt-0.5 font-mono">
                  {isAr ? t.badgeAr : t.badgeEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Split Inspection Console (8 cols Live ScanPlan/TFM/PCI + 4 cols Wave Set & ROI Settings) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        {/* LEFT 8 COLS: ScanPlan AIM Ray Simulator + Live Reconstruction View */}
        <div className="xl:col-span-8 space-y-3">
          {/* Active Tech Description Strip */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-cyan-300">
                {isAr ? activeTech.titleAr : activeTech.titleEn}
              </div>
              <div className="text-[11px] text-slate-300">
                {isAr ? activeTech.summaryAr : activeTech.summaryEn}
              </div>
            </div>
            <div className="text-[10.5px] font-mono text-emerald-300 shrink-0 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5">
              {isAr ? activeTech.bestForAr : activeTech.bestForEn}
            </div>
          </div>

          {/* ScanPlan 2D AIM + ROI Coverage SVG */}
          <div className="rounded-xl border border-slate-800 bg-[#030712] p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <span className="text-amber-300 font-bold flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? `خريطة ScanPlan® AIM ومرآة الشعاع (${specimenGeometry === 'curved' ? `كيرف OD Ø${pipeOdMm}mm` : 'مسطح Flat'})`
                    : `ScanPlan® Acoustic Influence Map (AIM) & ROI Coverage (${specimenGeometry.toUpperCase()})`}
                </span>
              </span>
              <span className="text-cyan-300 font-bold tabular-nums">
                AIM: {scanPlanMetrics.aimCoveragePct}% · {scanPlanMetrics.frameRateHz} Hz · {scanPlanMetrics.pixelPitchMm}mm/px
              </span>
            </div>

            <svg
              viewBox="0 0 600 175"
              className="w-full h-44 rounded-lg border border-slate-800 bg-[#040915]"
              role="img"
              aria-label="Evident OmniScan X4 ScanPlan AIM & ROI Simulation"
            >
              {/* Specimen Cross Section (Flat or Curved Arc) */}
              {specimenGeometry === 'flat' ? (
                <rect x="30" y="52" width="540" height="92" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
              ) : (
                <path
                  d="M 35,88 Q 300,32 565,88 L 545,152 Q 300,104 55,152 Z"
                  fill="#0f172a"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
              )}

              {/* Weld Bevel Profile at Center */}
              <polygon
                points="262,52 338,52 310,144 290,144"
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />

              {/* AIM Acoustic Influence Heatmap Ellipse Inside ROI */}
              <ellipse
                cx="300"
                cy="98"
                rx={Math.max(40, roiWidthMm * 2.1)}
                ry={Math.max(25, roiHeightMm * 1.8)}
                fill={techId === 'pci' ? 'rgba(34, 211, 238, 0.18)' : 'rgba(16, 185, 129, 0.18)'}
                stroke={techId === 'pci' ? '#22d3ee' : '#10b981'}
                strokeDasharray="4 3"
                strokeWidth="1.5"
              />

              {/* Right Probe + Wedge */}
              <rect x="382" y="34" width="52" height="18" rx="2" fill="#0ea5e9" fillOpacity="0.4" stroke="#38bdf8" />
              <rect x="392" y="20" width="32" height="14" rx="2" fill="#f59e0b" />
              <line x1="406" y1="52" x2="300" y2="105" stroke="#22d3ee" strokeWidth="2" />
              {waveSet === 'TT-TT' && (
                <>
                  <line x1="406" y1="52" x2="342" y2="144" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 2" />
                  <line x1="342" y1="144" x2="294" y2="75" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="3 2" />
                </>
              )}

              {/* Left Symmetric Probe for Twin TFM/PCI or TOFD */}
              {(techId === 'twin_tfm_pci' || techId === 'paut_tofd') && (
                <>
                  <rect x="166" y="34" width="52" height="18" rx="2" fill="#f59e0b" fillOpacity="0.35" stroke="#fbbf24" />
                  <rect x="176" y="20" width="32" height="14" rx="2" fill="#22d3ee" />
                  <line x1="192" y1="52" x2="300" y2="105" stroke="#fbbf24" strokeWidth="2" />
                </>
              )}

              {/* Defect Point inside Weld */}
              {flawMeta.id !== 'sound_weld' && (
                <circle
                  cx={300 + flawMeta.offsetXMm * 2}
                  cy={56 + (flawMeta.depthMm / Math.max(8, plateThicknessMm)) * 82}
                  r="5.5"
                  fill="#ef4444"
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
              )}

              <text x="40" y="20" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                SCANPLAN AIM · WAVE: {waveSet} · APERTURE: {apertureElements}E · {scanPlanMetrics.totalRoiPixels} px
              </text>
            </svg>
          </div>

          {/* Live TFM / PCI / TOFD / S-Scan Software Canvas */}
          <div className="rounded-xl border border-slate-800 bg-black p-3 space-y-2">
            <canvas
              ref={reconCanvasRef}
              width={640}
              height={220}
              className="w-full h-52 rounded-lg bg-[#040915] border border-slate-800 select-none"
            />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px] tabular-nums">
              <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">{isAr ? 'معدل الإطارات:' : 'Acquisition FPS:'}</div>
                <div className="font-black text-emerald-400">{scanPlanMetrics.frameRateHz} Hz</div>
              </div>
              <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">{isAr ? 'تحسن PCI SNR:' : 'PCI/TFM SNR Gain:'}</div>
                <div className="font-black text-cyan-300">+{scanPlanMetrics.pciSnrGainDb} dB</div>
              </div>
              <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">{isAr ? 'معامل الكيرف:' : 'Curved Ratio:'}</div>
                <div className="font-black text-amber-300">{scanPlanMetrics.curvedCorrectionRatio}×</div>
              </div>
              <div className="rounded-lg bg-slate-900 border border-slate-800 px-2.5 py-1.5">
                <div className="text-[10px] text-slate-400">{isAr ? 'حكم الكود:' : 'Code Verdict:'}</div>
                <div className={flawMeta.verdict === 'REJECT' ? 'font-black text-rose-400' : 'font-black text-emerald-400'}>
                  {flawMeta.verdict}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT 4 COLS: Wave Set, Geometry, ROI Box, Defect & Palette */}
        <div className="xl:col-span-4 rounded-xl border border-slate-800 bg-slate-900/75 p-3.5 flex flex-col justify-between space-y-3 text-xs font-mono">
          <div className="space-y-3">
            {/* Wave Set Selector */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'مسار موجة TFM/PCI (Wave Set):' : 'TFM / PCI Propagation Mode:'}</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {OMNISCAN_X4_TFM_WAVESETS.map((ws) => (
                  <button
                    key={ws.id}
                    type="button"
                    data-testid={`x4-waveset-${ws.id}`}
                    onClick={() => onChangeWaveSet(ws.id)}
                    className={`py-1.5 px-2 rounded-lg border font-bold cursor-pointer ${
                      waveSet === ws.id
                        ? 'bg-amber-500 text-slate-950 border-amber-300'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-amber-400/50'
                    }`}
                  >
                    {ws.id}
                  </button>
                ))}
              </div>
              <div className="rounded-lg bg-slate-950 border border-slate-800 p-2 text-[10.5px] font-sans text-slate-300 leading-relaxed">
                <div>{isAr ? activeWaveSet.pathDescAr : activeWaveSet.pathDescEn}</div>
                <div className="text-emerald-300 mt-1">
                  {isAr ? `الأنسب لـ: ${activeWaveSet.recommendedForAr}` : `Best for: ${activeWaveSet.recommendedForEn}`}
                </div>
              </div>
            </div>

            {/* Flat vs Curved + Pipe OD */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <div className="text-[11px] text-slate-300 font-bold">
                {isAr ? 'هندسة العينة (Flat vs Curved):' : 'Component Geometry:'}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  data-testid="x4-sw-geo-flat"
                  onClick={() => onChangeSpecimenGeometry('flat')}
                  className={`py-1.5 rounded-lg border font-bold cursor-pointer ${
                    specimenGeometry === 'flat'
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  {isAr ? 'مسطح Flat' : 'Flat Plate'}
                </button>
                <button
                  type="button"
                  data-testid="x4-sw-geo-curved"
                  onClick={() => onChangeSpecimenGeometry('curved')}
                  className={`py-1.5 rounded-lg border font-bold cursor-pointer ${
                    specimenGeometry === 'curved'
                      ? 'bg-emerald-500 text-slate-950 border-emerald-300'
                      : 'bg-slate-950 text-slate-300 border-slate-800'
                  }`}
                >
                  {isAr ? 'منحني Curved' : 'Curved Pipe'}
                </button>
              </div>
              {specimenGeometry === 'curved' && (
                <div className="grid grid-cols-3 gap-1 pt-1">
                  {[114, 219, 324].map((od) => (
                    <button
                      key={od}
                      type="button"
                      onClick={() => onChangePipeOdMm(od)}
                      className={`py-1 rounded border text-[10px] font-bold cursor-pointer ${
                        pipeOdMm === od
                          ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}
                    >
                      Ø{od}mm
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ROI Box & Aperture Controls */}
            <div className="space-y-2 pt-2 border-t border-slate-800 tabular-nums">
              <div>
                <div className="flex justify-between text-[10.5px] text-slate-300 mb-1">
                  <span>{isAr ? 'عرض منطقة التركيز ROI W:' : 'TFM ROI Width:'}</span>
                  <span className="text-cyan-300 font-bold">{roiWidthMm} mm</span>
                </div>
                <input
                  type="range"
                  aria-label="TFM ROI Width"
                  min={16}
                  max={56}
                  step={2}
                  value={roiWidthMm}
                  onChange={(e) => setRoiWidthMm(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-[10.5px] text-slate-300 mb-1">
                  <span>{isAr ? 'الكسب الرقمي Gain:' : 'Software Gain (dB):'}</span>
                  <span className="text-emerald-300 font-bold">{gainDb.toFixed(1)} dB</span>
                </div>
                <input
                  type="range"
                  aria-label="Software Gain dB"
                  min={24}
                  max={72}
                  step={0.5}
                  value={gainDb}
                  onChange={(e) => onChangeGainDb(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-3 gap-1">
                {([16, 32, 64] as const).map((ap) => (
                  <button
                    key={ap}
                    type="button"
                    onClick={() => onChangeApertureElements(ap)}
                    className={`py-1 rounded border text-[10.5px] font-bold cursor-pointer ${
                      apertureElements === ap
                        ? 'bg-amber-500 text-slate-950 border-amber-300'
                        : 'bg-slate-950 text-slate-300 border-slate-800'
                    }`}
                  >
                    {ap}E
                  </button>
                ))}
              </div>
            </div>

            {/* Defect & Color Palette */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="block space-y-1">
                <span className="text-[10.5px] text-slate-300 font-bold">
                  {isAr ? 'العيب المحاكى في التشكيل:' : 'Simulated Target Flaw:'}
                </span>
                <select
                  value={activeFlawTarget}
                  onChange={(e) => onChangeFlawTarget(e.target.value as PautFlawTargetOption)}
                  className="w-full rounded-lg bg-slate-950 border border-slate-700 px-2 py-1.5 text-white text-[11px]"
                >
                  <option value="sound_weld">{isAr ? 'لحام سليم 100%' : '100% Sound Weld'}</option>
                  {ALL_WELD_DEFECTS_CATALOG.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.codeSymbol} · {isAr ? d.name.ar : d.name.en}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-4 gap-1">
                {(
                  [
                    { id: 'omniscan_classic', label: 'Classic' },
                    { id: 'rainbow', label: 'Rainbow' },
                    { id: 'hot_metal', label: 'Hot' },
                    { id: 'grayscale', label: 'Gray' },
                  ] as const
                ).map((pal) => (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => onChangeColorPalette(pal.id)}
                    className={`py-1 rounded border text-[10px] font-bold cursor-pointer ${
                      colorPalette === pal.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    {pal.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ScanPlan Diagnostic Tip */}
          <div className="rounded-lg border border-cyan-500/30 bg-cyan-950/20 p-2.5 text-[11px] font-sans text-cyan-100 space-y-1">
            <div className="font-mono font-bold text-cyan-300 flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? scanPlanMetrics.beamSkewStatusAr : scanPlanMetrics.beamSkewStatusEn}</span>
            </div>
            <div>{isAr ? scanPlanMetrics.recommendationAr : scanPlanMetrics.recommendationEn}</div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          GUIDED OMNISCAN X4 TRAININGS & CERTIFICATION DRILLS (6 MISSIONS)
         ===================================================================== */}
      <div
        data-testid="omniscan-x4-trainings-panel"
        className="rounded-xl border border-emerald-500/30 bg-slate-900/70 p-4 space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-300">
            <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'التدريبات العملية الموجهة على جهاز OmniScan X4 (فلات · كيرف · TFM · PCI · Twin · LL-L)'
                : 'OmniScan X4 Guided Hands-On Field Training Missions (6 Scenarios)'}
            </span>
          </div>
          <span className="text-[11px] font-mono text-amber-300 font-bold">
            +{activeMission.xpReward} XP
          </span>
        </div>

        {/* 6 Mission Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {OMNISCAN_X4_TRAINING_MISSIONS.map((m) => {
            const selected = m.id === activeMissionId;
            return (
              <button
                key={m.id}
                type="button"
                data-testid={`x4-mission-btn-${m.id}`}
                onClick={() => {
                  setActiveMissionId(m.id);
                  setMissionResultMsg(null);
                }}
                className={`p-2.5 rounded-xl border text-start cursor-pointer transition ${
                  selected
                    ? 'bg-emerald-500/15 border-emerald-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-emerald-400/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-amber-300">
                  <span>{isAr ? m.categoryAr : m.categoryEn}</span>
                  <span>+{m.xpReward} XP</span>
                </div>
                <div className="text-xs font-bold mt-1 leading-snug">
                  {isAr ? m.titleAr : m.titleEn}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Mission Briefing, Checklist & Action Buttons */}
        <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5 space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="text-sm font-bold text-white">
                {isAr ? activeMission.titleAr : activeMission.titleEn}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isAr ? activeMission.objectiveAr : activeMission.objectiveEn}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                data-testid="x4-mission-load-btn"
                onClick={() => handleLoadMission(activeMission)}
                className="px-3 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تحميل إعداد التدريب' : 'Load Mission Setup'}</span>
              </button>

              <button
                type="button"
                data-testid="x4-mission-verify-btn"
                onClick={handleVerifyMission}
                className="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? 'تحقق وسجل النتيجة' : 'Verify & Log Score'}</span>
              </button>
            </div>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-[11px] text-slate-300 list-decimal list-inside">
            {(isAr ? activeMission.procedureStepsAr : activeMission.procedureStepsEn).map((st, idx) => (
              <li key={idx} className="rounded-lg bg-slate-900/70 border border-slate-800 px-2.5 py-1.5">
                {st}
              </li>
            ))}
          </ol>

          {missionResultMsg && (
            <div
              data-testid="x4-mission-result-banner"
              className={`rounded-lg border px-3 py-2 text-xs font-mono flex items-center gap-2 ${
                missionResultMsg.ok
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : 'bg-amber-950/40 border-amber-500/50 text-amber-200'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{missionResultMsg.text}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
