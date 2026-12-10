import React, { useState } from 'react';
import { clickable, clickableRow } from '../../../utils/a11y';
import { Language } from '../../../types';
import { UtFlawDetectorDevice } from './UtFlawDetectorDevice';
import { PautOmniScanDevice } from './PautOmniScanDevice';
import { EddyCurrentDeviceConsole } from './EddyCurrentDeviceConsole';
import { ComprehensiveWeldUtSimulator } from './ComprehensiveWeldUtSimulator';
import { DacCalibrationBuilder } from './DacCalibrationBuilder';
import { V1V2CalibrationLab } from './V1V2CalibrationLab';
import { BeamConeAndDefectExplorer } from './BeamConeAndDefectExplorer';
import { RadiographicTestingLab } from './RadiographicTestingLab';
import { RtShootingTechniquesSimulator } from './RtShootingTechniquesSimulator';
import { NdtCameraArOverlayLab } from './NdtCameraArOverlayLab';
import { GeRadiographicExposureTimeApp } from './GeRadiographicExposureTimeApp';
import { WorkshopTrainingResultsPanel } from './WorkshopTrainingResultsPanel';
import { WorkshopAr4dAllBranchesLab } from './WorkshopAr4dAllBranchesLab';
import { VtMtPtPwhtAr4dSimulator } from './VtMtPtPwhtAr4dSimulator';
import { MissingNdtTestsSimulator } from './MissingNdtTestsSimulator';
import { RtAdvancedSimulatorsSuite } from './RtAdvancedSimulatorsSuite';
import { UtAdvancedSimulatorsSuite } from './UtAdvancedSimulatorsSuite';
import { VirtualLab } from '../VirtualLab';
import { consumePendingAr4dBranch } from '../../../utils/workshopAr4dSelection';
import type { WorkshopAr4dBranchId } from '../../../data/workshopAr4dBranchesData';
import {
  consumePendingWorkbenchMode,
  LAB_LESSON_BRIDGE_EVENT,
} from '../../../utils/labLessonBridge';
import { SimulatorLessonCompanionBar } from '../SimulatorLessonCompanionBar';
import {
  Activity,
  Atom,
  Camera,
  Cpu,
  BookOpen,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Layers,
  Radio,
  Ruler,
  TrendingDown,
} from 'lucide-react';

type LabModeId =
  | 'weld_ray_tracing'
  | 'rt_gamma_xray_lab'
  | 'rt_techniques_sim'
  | 'v1_v2_calibration'
  | 'virtual_3d_lab'
  | 'dac_builder'
  | 'ut_conventional'
  | 'paut_phased_array'
  | 'eddy_current_console'
  | 'beam_cone_defects'
  | 'ar_camera_ndt'
  | 'ar_4d_all_branches'
  | 'vt_mt_pt_pwht_ar4d'
  | 'missing_ndt_tests'
  | 'ge_exposure_calc'
  | 'rt_advanced_suite'
  | 'ut_advanced_suite';

interface LabTone {
  caption: string;
  dot: string;
  iconIdle: string;
  iconActive: string;
  tileActive: string;
}

/**
 * Four discipline families, one accent colour each, so the seventeen labs read as
 * a menu instead of seventeen unrelated chips. Every class is written out in full
 * here — Tailwind only ships classes it can see in the source.
 */
const LAB_TONES: Record<'ut' | 'rt' | 'ar' | 'aux', LabTone> = {
  ut: {
    caption: 'text-cyan-400',
    dot: 'bg-cyan-400',
    iconIdle: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    iconActive: 'border-cyan-300 bg-cyan-400 text-slate-950',
    tileActive: 'border-cyan-400 bg-cyan-500/15 shadow-lg shadow-cyan-950/40',
  },
  rt: {
    caption: 'text-amber-400',
    dot: 'bg-amber-400',
    iconIdle: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    iconActive: 'border-amber-300 bg-amber-400 text-slate-950',
    tileActive: 'border-amber-400 bg-amber-500/15 shadow-lg shadow-amber-950/40',
  },
  ar: {
    caption: 'text-teal-300',
    dot: 'bg-teal-300',
    iconIdle: 'border-teal-500/30 bg-teal-500/10 text-teal-300',
    iconActive: 'border-teal-200 bg-teal-300 text-slate-950',
    tileActive: 'border-teal-300 bg-teal-400/15 shadow-lg shadow-teal-950/40',
  },
  aux: {
    caption: 'text-sky-300',
    dot: 'bg-sky-300',
    iconIdle: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    iconActive: 'border-sky-200 bg-sky-300 text-slate-950',
    tileActive: 'border-sky-300 bg-sky-400/15 shadow-lg shadow-sky-950/40',
  },
};

interface LabMode {
  id: LabModeId;
  Icon: React.ComponentType<{ className?: string }>;
  ar: string;
  en: string;
  testId?: string;
}

const LAB_MODE_GROUPS: { key: string; tone: keyof typeof LAB_TONES; ar: string; en: string; modes: LabMode[] }[] = [
  {
    key: 'ut',
    tone: 'ut',
    ar: 'الموجات فوق الصوتية والمصفوفات الطورية (UT · PAUT)',
    en: 'Ultrasonic & Phased Array (UT · PAUT)',
    modes: [
      {
        id: 'weld_ray_tracing',
        Icon: Compass,
        ar: 'الورشة الشاملة (فلات وكيرف + كالبريشن + كود)',
        en: 'Master Weld UT/PAUT Workshop',
      },
      { id: 'ut_conventional', Icon: Activity, ar: 'جهاز UT المستقل (USM 35X + محاكي العمل)', en: 'Standalone UT Console' },
      {
        id: 'paut_phased_array',
        Icon: Cpu,
        ar: 'جهاز PAUT المستقل (OmniScan + ورشة 3D / 4D / AR / 7D)',
        en: 'Standalone PAUT Console (OmniScan + 3D / 4D / AR / 7D)',
      },
      {
        id: 'v1_v2_calibration',
        Icon: Ruler,
        ar: 'بلوكات V1 & V2 3D واستارت تشيك الكود',
        en: '3D V1 & V2 Blocks + Start-Check',
      },
      {
        id: 'dac_builder',
        Icon: TrendingDown,
        ar: 'مختبر منحنى المعايرة DAC (ASME)',
        en: 'ASME DAC Curve Builder',
      },
      {
        id: 'beam_cone_defects',
        Icon: Eye,
        ar: 'كوم الأشعة 3D وموسوعة الـ 16 عيباً',
        en: '3D Beam Cone & All 16 Defects',
      },
      {
        id: 'ut_advanced_suite',
        Icon: Activity,
        testId: 'lab-mode-ut-advanced-suite',
        ar: 'محاكيات UT المتقدمة (سنيل والحرجة · DGS · C-Scan)',
        en: 'Advanced UT Suite (Snell & Critical Angles · DGS · Corrosion C-Scan)',
      },
    ],
  },
  {
    key: 'rt',
    tone: 'rt',
    ar: 'التصوير الإشعاعي (RT)',
    en: 'Radiographic Testing (RT)',
    modes: [
      {
        id: 'rt_gamma_xray_lab',
        Icon: Radio,
        ar: 'معمل التصوير الإشعاعي RT (جاما وإكس راي + قراءة الأفلام)',
        en: 'Gamma & X-Ray RT Lab + Film Reading',
      },
      {
        id: 'rt_techniques_sim',
        Icon: Radio,
        ar: 'محاكي البانوراما والإليبس والستريت تكنيك RT',
        en: 'Panoramic · Elliptical · Straight RT',
      },
      {
        id: 'ge_exposure_calc',
        Icon: Clock,
        testId: 'lab-mode-ge-exposure-calc',
        ar: 'حاسبة وقت التعريض GE Exposure Time App',
        en: 'GE Exposure Time Calculator',
      },
      {
        id: 'rt_advanced_suite',
        Icon: Radio,
        testId: 'lab-mode-rt-advanced-suite',
        ar: 'محاكيات RT المتقدمة (H&D · العيوب التصنيعية · تغطية المواسير)',
        en: 'Advanced RT Suite (H&D Curves · Film Artifacts · Pipe Coverage)',
      },
    ],
  },
  {
    key: 'ar',
    tone: 'ar',
    ar: 'الواقع المعزز والمختبرات ثلاثية الأبعاد (AR · 3D)',
    en: 'Augmented Reality & 3D Labs (AR · 3D)',
    modes: [
      {
        id: 'ar_camera_ndt',
        Icon: Camera,
        ar: 'استخدام الكاميرا وتراكب NDT الحي (AR)',
        en: 'Live Camera NDT Overlay (AR)',
      },
      {
        id: 'ar_4d_all_branches',
        Icon: Layers,
        testId: 'lab-mode-ar-4d-all-branches',
        ar: 'جميع محاكيات الورشة AR + 4D (8 فروع)',
        en: 'All 8 Branches AR + 4D Workshop',
      },
      {
        id: 'vt_mt_pt_pwht_ar4d',
        Icon: Eye,
        testId: 'lab-mode-vt-mt-pt-pwht-ar4d',
        ar: 'محاكيات AR+3D+4D: VT · MT · PT · PWHT + الأكواد',
        en: 'VT · MT · PT · PWHT AR+3D+4D & Codes',
      },
      {
        id: 'virtual_3d_lab',
        Icon: Atom,
        ar: 'مختبر 3D NDT الشامل (+ مخطط D3)',
        en: '3D NDT Lab (+ V1/V2 & D3)',
      },
    ],
  },
  {
    key: 'aux',
    tone: 'aux',
    ar: 'أجهزة ومحاكيات مساندة',
    en: 'Supporting Devices & Simulators',
    modes: [
      {
        id: 'eddy_current_console',
        Icon: Compass,
        testId: 'lab-mode-eddy-current-console',
        ar: 'جهاز التيارات الدوامية والمعايرة الكاملة (ET Calibration & RFT)',
        en: 'ET Calibration Lab & Complete ET/RFT Device',
      },
      {
        id: 'missing_ndt_tests',
        Icon: Layers,
        testId: 'lab-mode-missing-ndt-tests',
        ar: 'محاكيات الاختبارات التكميلية وسيناريوهات الأكواد (ET · LT · TOFD · MFL · الطلاء · PMI)',
        en: 'Missing NDT Sims & All Code Scenarios (ET · LT · TOFD · MFL · Coating · PMI)',
      },
    ],
  },
];

interface NdtVirtualLabWorkbenchProps {
  language: Language;
}

const VALID_LAB_MODES = new Set<LabModeId>([
  'weld_ray_tracing',
  'rt_gamma_xray_lab',
  'rt_techniques_sim',
  'v1_v2_calibration',
  'virtual_3d_lab',
  'dac_builder',
  'ut_conventional',
  'paut_phased_array',
  'eddy_current_console',
  'beam_cone_defects',
  'ar_camera_ndt',
  'ar_4d_all_branches',
  'vt_mt_pt_pwht_ar4d',
  'missing_ndt_tests',
  'ge_exposure_calc',
  'rt_advanced_suite',
  'ut_advanced_suite',
]);

export const NdtVirtualLabWorkbench: React.FC<NdtVirtualLabWorkbenchProps> = ({ language }) => {
  const isAr = language === 'ar';

  const [initialAr4dBranch] = useState<WorkshopAr4dBranchId | null>(() =>
    consumePendingAr4dBranch()
  );

  const [activeLabMode, setActiveLabMode] = useState<LabModeId>(() => {
    const pendingMode = consumePendingWorkbenchMode();
    if (pendingMode && VALID_LAB_MODES.has(pendingMode as LabModeId)) {
      return pendingMode as LabModeId;
    }
    return initialAr4dBranch ? 'ar_4d_all_branches' : 'weld_ray_tracing';
  });

  React.useEffect(() => {
    const handleBridgeEvent = (event: Event) => {
      const detail = (event as CustomEvent<{ type?: string; mode?: string }>).detail;
      if (detail?.type === 'workbenchMode' && detail.mode && VALID_LAB_MODES.has(detail.mode as LabModeId)) {
        consumePendingWorkbenchMode();
        setActiveLabMode(detail.mode as LabModeId);
      }
    };
    window.addEventListener(LAB_LESSON_BRIDGE_EVENT, handleBridgeEvent);
    return () => window.removeEventListener(LAB_LESSON_BRIDGE_EVENT, handleBridgeEvent);
  }, []);
  const [activeTheoryTab, setActiveTheoryTab] = useState<'acoustics' | 'calibration' | 'acceptance'>('acoustics');
  const [completedMissions, setCompletedMissions] = useState<string[]>([]);

  const missions = [
    {
      id: 'm1',
      title: { ar: 'معايرة السرعة وصفر الويدج على بلوك IIW V1', en: 'Calibrate Velocity & Wedge Zero on IIW V1' },
      desc: { ar: 'اضبط سرعة الموجات القصية (3240 m/s) وصفر المجس وبناء منحنى DAC / TCG.', en: 'Set 3240 m/s shear velocity, probe zero delay, and 3-point DAC/TCG.' },
    },
    {
      id: 'm_dac',
      title: { ar: 'إنشاء منحنى DAC خطوة بخطوة ودراسة تأثير سماكة العينة', en: 'Build Step-by-Step ASME DAC & Simulate Thickness Loss' },
      desc: { ar: 'سجّل نقاط 1/4T و 1/2T و 3/4T، وراقب توهين الإشارة المرتدة وحدود ASME مع تغير السماكة.', en: 'Capture 1/4T, 1/2T, 3/4T SDH echoes, observe thickness attenuation, and verify ASME App. 12.' },
    },
    {
      id: 'm_cone',
      title: { ar: 'استكشاف كوم الأشعة 3D وجميع العيوب الـ 16 بأشكالها', en: 'Explore 3D Beam Cone & All 16 Weld Defect Shapes' },
      desc: { ar: 'افحص المجال القريب NF ومخروط -6dB/-20dB وتفاعل الموجات مع الشروخ والتورق والمسامات.', en: 'Inspect Fresnel zone NF, -6dB/-20dB cones, and wave scattering across all 16 defect shapes.' },
    },
    {
      id: 'm3',
      title: { ar: 'تشغيل جهازي UT و PAUT الواقعيين بجانب طاولة العمل', en: 'Operate Realistic UT & PAUT Hardware + Worktables' },
      desc: { ar: 'اسحب البروب على العينة بجانب الجهاز وسجّل تقييمك في لوحة النتائج التدريبية بالأسفل.', en: 'Drag the probe on the live worktable beside the hardware and log graded inspections below.' },
    },
  ];

  const handleToggleMission = (mId: string) => {
    setCompletedMissions((prev) =>
      prev.includes(mId) ? prev.filter((id) => id !== mId) : [...prev, mId]
    );
  };

  return (
    <div className="space-y-8">
      {/* Top Workshop Mode Switcher */}
      <div className="min-w-0 rounded-2xl border border-slate-800 bg-slate-900/90 p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-6">
          <div className="max-w-3xl">
            <div className="text-xs font-mono text-cyan-400 mb-2">
              {isAr ? 'ورشة UT و PAUT العملية الشاملة للتدريب الهندسي' : 'Complete UT & PAUT Hands-On Engineering Workshop'}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              {isAr ? 'ورشة أجهزة الموجات فوق الصوتية والمصفوفات الطورية (UT & PAUT)' : 'Ultrasonic (UT) & Phased Array (PAUT) Master Workshop'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              {isAr
                ? 'تصميم واقعي لأجهزة الفحص (USM 35X UT & OmniScan X3 PAUT) مدمجة بجانب محاكيات العمل الحية، مع مجسم ثلاثي الأبعاد لكوم الأشعة (3D Beam Cone) وموسوعة كافة الـ 16 عيباً وسجل النتائج التدريبية بالأسفل.'
                : 'Authentic hardware designs (USM 35X UT & OmniScan X3 PAUT) merged side-by-side with live specimen worktables, 3D Beam Cone visualizer, complete 16-defect atlas, and live training scorecard underneath.'}
            </p>
          </div>

          <div className="w-full min-w-0" data-testid="workbench-mode-switcher">
            {LAB_MODE_GROUPS.map((group) => {
              const tone = LAB_TONES[group.tone];
              return (
                <div key={group.key} className="min-w-0 first:mt-0 mt-4">
                  <div className={`mb-1.5 flex min-w-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${tone.caption}`}>
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${tone.dot}`} aria-hidden="true" />
                    <span className="min-w-0">{isAr ? group.ar : group.en}</span>
                  </div>

                  <div
                    data-testid={`lab-modes-${group.key}`}
                    className="grid w-full min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4"
                  >
                    {group.modes.map((mode) => {
                      const isActive = activeLabMode === mode.id;
                      const label = isAr ? mode.ar : mode.en;
                      const Icon = mode.Icon;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          data-testid={mode.testId}
                          aria-pressed={isActive}
                          title={label}
                          onClick={() => setActiveLabMode(mode.id)}
                          className={`flex min-w-0 items-start gap-2 rounded-xl border p-2.5 text-start transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                            isActive ? tone.tileActive : 'border-slate-800 bg-slate-950 hover:border-slate-600'
                          }`}
                        >
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border ${
                              isActive ? tone.iconActive : tone.iconIdle
                            }`}
                            aria-hidden="true"
                          >
                            <Icon className="h-4 w-4 shrink-0" />
                          </span>
                          <span
                            className={`line-clamp-2 min-w-0 flex-1 break-words text-[11px] font-bold leading-snug sm:line-clamp-3 sm:text-xs ${
                              isActive ? 'text-white' : 'text-slate-200'
                            }`}
                          >
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Practical Workshop Missions */}
      <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 sm:p-5">
        <div className="mb-3 flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <div className="flex min-w-0 items-center gap-2 text-xs font-mono text-slate-300">
            <Award className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
            <span>{isAr ? 'مهام التدريب العملي بالورشة (اضغط لتحديد المهمة المكتملة):' : 'Guided Workshop Training Tasks:'}</span>
          </div>
          <span className="shrink-0 text-xs font-mono tabular-nums text-cyan-400">
            {completedMissions.length} / {missions.length} {isAr ? 'مكتمل' : 'Completed'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {missions.map((m) => {
            const isDone = completedMissions.includes(m.id);
            return (
              <div
                key={m.id}
                {...clickable(() => handleToggleMission(m.id), isAr ? 'تحديث إنجاز المهمة' : 'Toggle mission completion')}
                className={`p-3 rounded-lg border transition cursor-pointer flex items-start gap-2.5 ${
                  isDone
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-200'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md ${isDone ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-500'}`}>
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className={`text-xs font-bold leading-tight ${isDone ? 'text-emerald-300' : 'text-slate-200'}`}>
                    {m.title[language]}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">{m.desc[language]}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SimulatorLessonCompanionBar language={language} practiceKey={activeLabMode} />

      {/* Active Simulator Viewport */}
      {activeLabMode === 'weld_ray_tracing' ? (
        <ComprehensiveWeldUtSimulator language={language} />
      ) : activeLabMode === 'rt_gamma_xray_lab' ? (
        <RadiographicTestingLab language={language} />
      ) : activeLabMode === 'rt_techniques_sim' ? (
        <RtShootingTechniquesSimulator
          language={language}
          onOpenFullRtLab={() => setActiveLabMode('rt_gamma_xray_lab')}
        />
      ) : activeLabMode === 'ge_exposure_calc' ? (
        <GeRadiographicExposureTimeApp
          language={language}
          onApplyTimeToLab={() => setActiveLabMode('rt_gamma_xray_lab')}
        />
      ) : activeLabMode === 'v1_v2_calibration' ? (
        <V1V2CalibrationLab
          language={language}
          onCompleteAndProceedToWeld={() => setActiveLabMode('weld_ray_tracing')}
        />
      ) : activeLabMode === 'virtual_3d_lab' ? (
        <VirtualLab language={language} />
      ) : activeLabMode === 'dac_builder' ? (
        <DacCalibrationBuilder language={language} />
      ) : activeLabMode === 'ut_conventional' ? (
        <UtFlawDetectorDevice language={language} />
      ) : activeLabMode === 'paut_phased_array' ? (
        <PautOmniScanDevice language={language} />
      ) : activeLabMode === 'eddy_current_console' ? (
        <EddyCurrentDeviceConsole language={language} />
      ) : activeLabMode === 'ar_camera_ndt' ? (
        <NdtCameraArOverlayLab
          language={language}
          initialOverlayDiscipline="ut_skip_beam"
        />
      ) : activeLabMode === 'ar_4d_all_branches' ? (
        <WorkshopAr4dAllBranchesLab
          language={language}
          initialBranchId={initialAr4dBranch ?? 'ut_paut'}
        />
      ) : activeLabMode === 'vt_mt_pt_pwht_ar4d' ? (
        <VtMtPtPwhtAr4dSimulator language={language} />
      ) : activeLabMode === 'missing_ndt_tests' ? (
        <MissingNdtTestsSimulator language={language} />
      ) : activeLabMode === 'rt_advanced_suite' ? (
        <RtAdvancedSimulatorsSuite language={language} />
      ) : activeLabMode === 'ut_advanced_suite' ? (
        <UtAdvancedSimulatorsSuite language={language} />
      ) : (
        <BeamConeAndDefectExplorer
          language={language}
          onSelectDefectForLiveSim={() => setActiveLabMode('weld_ray_tracing')}
        />
      )}

      {/* Live Training Results & Competency Scorecard Directly Underneath the Workshop */}
      <WorkshopTrainingResultsPanel
        language={language}
        completedMissionCount={completedMissions.length}
        totalMissionCount={missions.length}
      />

      {/* Acoustic Physics, Calibration & Code Equations Reference */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex min-w-0 items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
            <h3 className="text-base font-bold text-white">
              {isAr ? 'المرجع الهندسي لمعادلات الفحص والكالبريشن وتصحيح الكيرف' : 'Acoustic Physics, Curvature Math & Code Sizing Reference'}
            </h3>
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 p-1 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveTheoryTab('acoustics')}
              className={`px-3 py-1 rounded transition cursor-pointer ${
                activeTheoryTab === 'acoustics' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isAr ? 'معادلات الفلات والكيرف' : 'Flat & Curved Math'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTheoryTab('calibration')}
              className={`px-3 py-1 rounded transition cursor-pointer ${
                activeTheoryTab === 'calibration' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isAr ? 'أسس الكالبريشن' : 'Calibration'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTheoryTab('acceptance')}
              className={`px-3 py-1 rounded transition cursor-pointer ${
                activeTheoryTab === 'acceptance' ? 'bg-cyan-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {isAr ? 'تقييم العيوب والأكواد' : 'Flaw Sizing & Codes'}
            </button>
          </div>
        </div>

        {activeTheoryTab === 'acoustics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="text-cyan-400 font-bold">1. قانون سنيل للانكسار (Snell’s Law):</div>
              <div className="text-white text-sm font-bold bg-slate-900 p-2 rounded border border-slate-800 text-center">
                sin(θ₁) / c₁ = sin(θ₂) / c₂
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                {isAr
                  ? 'يحكم انكسار الموجة الطولية من الويدج البلاستيكي إلى موجة قصية مستعرضة (3240 m/s) داخل الفولاذ.'
                  : 'Governs refraction from Perspex wedge longitudinal wave into 3240 m/s shear wave in steel.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-purple-500/30 space-y-1.5">
              <div className="text-purple-300 font-bold">
                {isAr ? '2. المجال القريب (Near Field N):' : '2. Fresnel Near Field (N):'}
              </div>
              <div className="text-white text-sm font-bold bg-slate-900 p-2 rounded border border-slate-800 text-center">
                N = D²·f / (4·V) = D² / (4·λ)
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                {isAr
                  ? 'منطقة التداخل الموجي البناء والهدام قبل نقطة التركيز الطبيعية Y₀⁺؛ يُخصم منها المكافئ داخل الويدج N_eff = N - Lw·(Vw/Vm).'
                  : 'Fresnel constructive/destructive interference zone prior to natural focus Y0+; effective specimen NF subtracts wedge travel.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="text-amber-400 font-bold">3. حسابات العينة الفلات (Flat Plate Trig):</div>
              <div className="text-white text-sm font-bold bg-slate-900 p-2 rounded border border-slate-800 text-center">
                D = S·cos(θ) | Skip = 2·t·tan(θ)
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                {isAr
                  ? 'حساب العمق الحقيقي ومسافة القفزة الكاملة على الألواح المستوية في المسار الأول والثاني.'
                  : 'Direct depth and full-skip calculation on flat butt-welded plates.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="text-emerald-400 font-bold">4. معادلة العينة الكيرف (Curved Pipe OD):</div>
              <div className="text-white text-sm font-bold bg-slate-900 p-2 rounded border border-slate-800 text-center">
                D = Rₒ - √(Rₒ² + S² - 2·Rₒ·S·cosθ)
              </div>
              <p className="text-[11px] text-slate-400 pt-1">
                {isAr
                  ? 'معادلة تصحيح الانحناء عند فحص الأنابيب وأوعية الضغط لحساب العمق القطري الحقيقي بدقة.'
                  : 'Exact radial depth equation accounting for outer pipe radius Ro curvature.'}
              </p>
            </div>
          </div>
        )}

        {activeTheoryTab === 'calibration' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold">معايرة جهاز UT التقليدي (IIW V1 / ASME Basic):</div>
              <ul className="space-y-1 text-slate-300 text-[11px] list-disc list-inside">
                <li>معايرة السرعة (Velocity) والصفر (Zero Delay) باستخدام قوس R100 وارتداده المضاعف R200.</li>
                <li>التحقق من نقطة الخروج (Beam Index) والزاوية الفعلية عبر ثقب Ø1.5 مم SDH.</li>
                <li>رسم منحنى DAC من 3 ثقوب مرجعية (1/4T, 1/2T, 3/4T) وتحديد عتبة التسجيل (20% DAC).</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-amber-400 font-bold">معايرة جهاز PAUT المصفوفات الطورية (ASME Sec V Art. 4):</div>
              <ul className="space-y-1 text-slate-300 text-[11px] list-disc list-inside">
                <li>معايرة تأخير الويدج (Wedge Delay) لكافة زوايا المسح القطاعي (مثلاً 35° إلى 75°).</li>
                <li>موازنة الحساسية الزاوية (ACG) لتعطي جميع الزوايا نفس السعة لثقب قياسي واحد.</li>
                <li>موازنة الكسب الزمني (TCG) لتوحيد سعة الصدى عند مختلف الأعماق إلى 80% FSH.</li>
              </ul>
            </div>
          </div>
        )}

        {activeTheoryTab === 'acceptance' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-cyan-400 font-bold">طرق تحجيم أبعاد العيوب (-6 dB Drop & Tip Diffraction):</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {isAr
                  ? 'يُقاس طول العيب الممتد (ΔL) بتحريك المجس موازياً لخط اللحام حتى تنخفض قمة الصدى بمقدار النصف (-6 dB). أما ارتفاع العيب خلال السمك (Δh) فيُقاس بدقة عبر حيود القمة العلوية والسفلية (Tip Diffraction) على شاشة S-Scan.'
                  : 'Length ΔL is measured via -6 dB drop along the weld axis; through-wall height Δh is sized using upper/lower crack tip diffraction cursors on PAUT S-Scan.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="text-amber-400 font-bold">قواعد القبول والرفض (ASME Sec VIII UW-51 & AWS D1.1):</div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {isAr
                  ? 'تُرفض جميع العيوب المستوية (الشروخ، نقص الانصهار، نقص التغلغل) أياً كان طولها أو سعتها. أما العيوب الحجمية كالخبث فتُقبل إذا لم يتجاوز طولها 6 مم (لسمك حتى 19 مم) أو ثلث السمك (1/3 t) للألواح الأسمك.'
                  : 'All planar discontinuities (cracks, LOF, LOP) are strictly rejected. Volumetric inclusions are acceptable if length stays within 6mm or t/3 per ASME UW-51.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
