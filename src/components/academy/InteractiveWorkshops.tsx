import React, { useState, useEffect } from 'react';
import { Atom, Camera, Clock, Film, Radio, Wrench } from 'lucide-react';
import { Language } from '../../types';
import { useTheme } from '../../utils/themeStore';
import { NdtVirtualLabWorkbench } from './virtuallab/NdtVirtualLabWorkbench';
import { NdtCameraArOverlayLab } from './virtuallab/NdtCameraArOverlayLab';
import { ArCompleteRtCodeSimulator } from './virtuallab/ArCompleteRtCodeSimulator';
import { SimulationLabsRtTechniquesWorkbench } from './SimulationLabsRtTechniquesWorkbench';
import { GeRadiographicExposureTimeApp } from './virtuallab/GeRadiographicExposureTimeApp';
import { WorkshopTrainingResultsPanel } from './virtuallab/WorkshopTrainingResultsPanel';
import { VirtualLab } from './VirtualLab';
import { DriveSimulatorRunner } from './DriveSimulatorRunner';
import { SimulatorLessonCompanionBar } from './SimulatorLessonCompanionBar';

export type SimulationLabsSectionId =
  | 'rt_panorama_ellipse_street'
  | 'ar_rt_all_codes'
  | 'ge_exposure_time'
  | 'ar_camera_overlay'
  | 'digital_3d_lab'
  | 'ndt_workbench';

interface LabSwitchTone {
  active: string;
  iconIdle: string;
  iconIdleLight: string;
  iconActive: string;
}

/**
 * One tint per lab, and the tint lives on the icon tile: the label stays neutral
 * so it is legible on both light and dark cards. Classes are spelled out because
 * Tailwind only ships what it can see in the source.
 */
const LAB_SWITCH_TONES: Record<'teal' | 'emerald' | 'amber' | 'cyan' | 'sky', LabSwitchTone> = {
  teal: {
    active: 'border-teal-400 bg-teal-400 shadow-sm',
    iconIdle: 'border-teal-500/30 bg-teal-500/10 text-teal-300',
    iconIdleLight: 'border-teal-500/40 bg-teal-50 text-teal-700',
    iconActive: 'border-teal-300 bg-teal-600 text-white',
  },
  emerald: {
    active: 'border-emerald-400 bg-emerald-500 shadow-sm',
    iconIdle: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    iconIdleLight: 'border-emerald-500/40 bg-emerald-50 text-emerald-700',
    iconActive: 'border-emerald-300 bg-emerald-600 text-white',
  },
  amber: {
    active: 'border-amber-400 bg-amber-500 shadow-sm',
    iconIdle: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    iconIdleLight: 'border-amber-500/40 bg-amber-50 text-amber-700',
    iconActive: 'border-amber-300 bg-amber-600 text-white',
  },
  cyan: {
    active: 'border-cyan-400 bg-cyan-500 shadow-sm',
    iconIdle: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
    iconIdleLight: 'border-cyan-500/40 bg-cyan-50 text-cyan-700',
    iconActive: 'border-cyan-300 bg-cyan-600 text-white',
  },
  sky: {
    active: 'border-sky-400 bg-sky-500 shadow-sm',
    iconIdle: 'border-sky-500/30 bg-sky-500/10 text-sky-300',
    iconIdleLight: 'border-sky-500/40 bg-sky-50 text-sky-700',
    iconActive: 'border-sky-300 bg-sky-600 text-white',
  },
};

interface LabSwitch {
  id: SimulationLabsSectionId;
  Icon: React.ComponentType<{ className?: string }>;
  testId: string;
  tone: keyof typeof LAB_SWITCH_TONES;
  ar: string;
  en: string;
}

const LAB_SWITCHES: LabSwitch[] = [
  {
    id: 'ar_rt_all_codes',
    Icon: Film,
    testId: 'switch-ar-rt-all-codes',
    tone: 'teal',
    ar: 'الواقع المعزز الشامل لتكنيكات وعيوب وأكواد RT',
    en: 'Complete AR RT Techniques, Defects & All Codes',
  },
  {
    id: 'rt_panorama_ellipse_street',
    Icon: Radio,
    testId: 'switch-rt-panorama-ellipse-street',
    tone: 'emerald',
    ar: 'محاكاة (Panorama · Ellipse · Street) والمتغيرات الديناميكية',
    en: 'Panorama · Ellipse · Street Dynamic Simulator',
  },
  {
    id: 'ge_exposure_time',
    Icon: Clock,
    testId: 'switch-ge-exposure-time',
    tone: 'amber',
    ar: 'حاسبة وقت التعريض GE Exposure Time (أفلام Agfa و ASME)',
    en: 'GE Radiographic Exposure Time App (Agfa & ASME)',
  },
  {
    id: 'ar_camera_overlay',
    Icon: Camera,
    testId: 'switch-ar-camera-overlay',
    tone: 'cyan',
    ar: 'استخدام الكاميرا وتراكب عناصر NDT الحية',
    en: 'Live Camera NDT Overlay (Media API)',
  },
  {
    id: 'digital_3d_lab',
    Icon: Atom,
    testId: 'switch-digital-3d-lab',
    tone: 'sky',
    ar: 'المختبر الرقمي ثلاثي الأبعاد ولوحة المتغيرات (3D Lab)',
    en: '3D Digital Lab & Side Settings',
  },
  {
    id: 'ndt_workbench',
    Icon: Wrench,
    testId: 'switch-ndt-master-workbench',
    tone: 'amber',
    ar: 'معامل الورش الشاملة وأجهزة (UT · PAUT · RT · 3D)',
    en: 'Master NDT Hardware Labs (UT · PAUT · RT · 3D)',
  },
];

interface InteractiveWorkshopsProps {
  language: Language;
  initialLabSection?: SimulationLabsSectionId;
  onOpenFullRtLab?: () => void;
}

export const InteractiveWorkshops: React.FC<InteractiveWorkshopsProps> = ({
  language,
  initialLabSection = 'rt_panorama_ellipse_street',
  onOpenFullRtLab,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();
  const [activeSection, setActiveSection] = useState<SimulationLabsSectionId>(initialLabSection);

  useEffect(() => {
    setActiveSection(initialLabSection);
  }, [initialLabSection]);

  return (
    <div className="space-y-6" data-testid="academy-simulation-labs-section">
      {/* Simulation Labs Top Switcher Bar */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 flex flex-col gap-4 ${
          isLight
            ? 'bg-white border-slate-200 text-slate-900'
            : 'bg-slate-900/95 border-slate-800 text-slate-100'
        }`}
      >
        <div>
          <div className="text-xs font-mono text-emerald-500">
            {isAr ? 'قسم معامل المحاكاة — أكاديمية إنسكو' : 'INSCO Academy — Simulation Labs'}
          </div>
          <h3 className="text-lg sm:text-xl font-black mt-0.5">
            {isAr
              ? 'معامل المحاكاة الهندسية التفاعلية (Simulation Labs)'
              : 'Interactive Engineering Simulation Labs'}
          </h3>
        </div>

        {/*
          Six labs, each with a long name. As a free-flowing row of single-line
          buttons they grew past the card on a phone and pushed their icons out of
          the page. A bounded grid keeps every cell — and every icon — inside.
        */}
        <div
          data-testid="sim-labs-switcher"
          className="grid w-full min-w-0 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6"
        >
          {LAB_SWITCHES.map((lab) => {
            const isActive = activeSection === lab.id;
            const label = isAr ? lab.ar : lab.en;
            const Icon = lab.Icon;
            const tone = LAB_SWITCH_TONES[lab.tone];
            return (
              <button
                key={lab.id}
                type="button"
                data-testid={lab.testId}
                aria-pressed={isActive}
                title={label}
                onClick={() => setActiveSection(lab.id)}
                className={`flex min-w-0 items-start gap-2 rounded-xl border p-2 text-start transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/70 focus-visible:ring-offset-2 ${
                  isLight ? 'focus-visible:ring-offset-white' : 'focus-visible:ring-offset-slate-900'
                } ${
                  isActive
                    ? tone.active
                    : isLight
                    ? 'border-slate-300 bg-slate-50 hover:border-slate-400'
                    : 'border-slate-800 bg-slate-950 hover:border-slate-600'
                }`}
              >
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg border ${
                    isActive ? tone.iconActive : isLight ? tone.iconIdleLight : tone.iconIdle
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4 shrink-0" />
                </span>
                <span
                  className={`line-clamp-2 min-w-0 flex-1 break-words text-[11px] font-bold leading-tight sm:line-clamp-3 sm:text-xs ${
                    isActive ? 'text-slate-950' : isLight ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeSection !== 'ndt_workbench' && (
        <SimulatorLessonCompanionBar language={language} practiceKey={activeSection} />
      )}

      {activeSection === 'rt_panorama_ellipse_street' ? (
        <div className="space-y-8">
          <SimulationLabsRtTechniquesWorkbench
            language={language}
            onOpenFullRtLab={onOpenFullRtLab}
          />
          <WorkshopTrainingResultsPanel language={language} />
        </div>
      ) : activeSection === 'ar_rt_all_codes' ? (
        <div className="space-y-8">
          <ArCompleteRtCodeSimulator language={language} />
          <WorkshopTrainingResultsPanel language={language} />
        </div>
      ) : activeSection === 'ar_camera_overlay' ? (
        <div className="space-y-8">
          <NdtCameraArOverlayLab language={language} />
          <WorkshopTrainingResultsPanel language={language} />
        </div>
      ) : activeSection === 'ge_exposure_time' ? (
        <div className="space-y-8">
          <GeRadiographicExposureTimeApp
            language={language}
            onApplyTimeToLab={onOpenFullRtLab}
          />
          <WorkshopTrainingResultsPanel language={language} />
        </div>
      ) : activeSection === 'digital_3d_lab' ? (
        <VirtualLab language={language} />
      ) : (
        <NdtVirtualLabWorkbench language={language} />
      )}

      <DriveSimulatorRunner
        language={language}
        onSelectLabSection={setActiveSection}
        onOpenFullRtLab={onOpenFullRtLab}
      />
    </div>
  );
};