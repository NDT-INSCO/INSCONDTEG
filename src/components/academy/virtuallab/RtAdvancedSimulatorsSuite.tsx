import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Eye,
  Film,
  Layers,
  Radio,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { Language } from '../../../types';
import { useTheme } from '../../../utils/themeStore';

export type RtAdvancedTabId = 'hd_stepwedge' | 'artifacts' | 'pipe_coverage';
export type RtHdFilmId = 'd2' | 'd4' | 'd5' | 'd7' | 'd8';
export type RtArtifactId =
  | 'crescent_kink'
  | 'static_tree'
  | 'backscatter_b'
  | 'developer_bubbles'
  | 'roller_pilines'
  | 'light_fog';
export type RtCoverageModeId = 'panoramic' | 'dwsi_contact' | 'dwdi_elliptical' | 'dwdi_superimposed';

interface HdFilmCurveSpec {
  id: RtHdFilmId;
  label: string;
  baseFog: number;
  dMax: number;
  gamma: number;
  logE50: number;
  relativeSpeed: number;
  noteEn: string;
  noteAr: string;
}

export const RT_HD_FILM_SPECS: Record<RtHdFilmId, HdFilmCurveSpec> = {
  d2: {
    id: 'd2',
    label: 'Structurix D2 (Special)',
    baseFog: 0.16,
    dMax: 4.9,
    gamma: 4.1,
    logE50: 1.05,
    relativeSpeed: 0.24,
    noteEn: 'Ultra-high contrast gradient (γ ≈ 4.1), narrow thickness latitude.',
    noteAr: 'تباين فائق جداً (γ ≈ 4.1) ومدى سماكات ضيق للفحص الحساس.',
  },
  d4: {
    id: 'd4',
    label: 'Structurix D4 (ASTM Class I)',
    baseFog: 0.18,
    dMax: 4.75,
    gamma: 3.45,
    logE50: 0.72,
    relativeSpeed: 0.67,
    noteEn: 'High contrast & extra-fine grain; gold standard for pressure vessel welds.',
    noteAr: 'تباين مرتفع وحبيبات دقيقة جداً؛ المعيار الذهبي لأوعية الضغط.',
  },
  d5: {
    id: 'd5',
    label: 'Structurix D5 (ASTM Class I/II)',
    baseFog: 0.19,
    dMax: 4.65,
    gamma: 3.05,
    logE50: 0.56,
    relativeSpeed: 0.87,
    noteEn: 'Balanced pipeline gradient and exposure speed.',
    noteAr: 'توازن عملي بين التباين وسرعة التعريض لخطوط الأنابيب.',
  },
  d7: {
    id: 'd7',
    label: 'Structurix D7 (ASTM Class II)',
    baseFog: 0.2,
    dMax: 4.55,
    gamma: 2.65,
    logE50: 0.34,
    relativeSpeed: 1.54,
    noteEn: 'Wide-latitude fast industrial film covering multi-thickness castings.',
    noteAr: 'مدى تغطية واسع (Latitude) وسرعة عالية للسماكات المتفاوتة.',
  },
  d8: {
    id: 'd8',
    label: 'Structurix D8 (ASTM Class III)',
    baseFog: 0.22,
    dMax: 4.35,
    gamma: 2.2,
    logE50: 0.12,
    relativeSpeed: 2.63,
    noteEn: 'Ultra-fast film for heavy concrete/steel sections with lower gradient.',
    noteAr: 'فائق السرعة للمقاطع السميكة جداً مع انحدار منحنى أهدأ.',
  },
};

export function computeHdDensity(filmId: RtHdFilmId, logExposure: number): number {
  const spec = RT_HD_FILM_SPECS[filmId];
  const density =
    spec.baseFog +
    (spec.dMax - spec.baseFog) / (1 + Math.pow(10, -spec.gamma * 0.42 * (logExposure - spec.logE50)));
  return Number(Math.max(spec.baseFog, Math.min(spec.dMax, density)).toFixed(2));
}

export function computeStepWedgeDensities(input: {
  filmId: RtHdFilmId;
  baseLogExposure: number;
  hvlMm: number;
}): Array<{ stepIndex: number; thicknessMm: number; logE: number; densityHd: number; inAsmeWindow: boolean }> {
  const steps: Array<{ stepIndex: number; thicknessMm: number; logE: number; densityHd: number; inAsmeWindow: boolean }> = [];
  for (let i = 0; i < 10; i++) {
    const thicknessMm = 4 + i * 4; // 4mm .. 40mm
    // Each HVL drops transmitted exposure by log10(2) = 0.301
    const attenLog = (thicknessMm / Math.max(3, input.hvlMm)) * 0.301;
    const logE = Number((input.baseLogExposure + 0.65 - attenLog).toFixed(3));
    const densityHd = computeHdDensity(input.filmId, logE);
    steps.push({
      stepIndex: i + 1,
      thicknessMm,
      logE,
      densityHd,
      inAsmeWindow: densityHd >= 1.8 && densityHd <= 4.0,
    });
  }
  return steps;
}

interface ArtifactMeta {
  id: RtArtifactId;
  titleAr: string;
  titleEn: string;
  appearanceAr: string;
  appearanceEn: string;
  causeAr: string;
  causeEn: string;
  preventionAr: string;
  preventionEn: string;
  codeRuleAr: string;
  codeRuleEn: string;
}

const RT_ARTIFACTS: readonly ArtifactMeta[] = [
  {
    id: 'crescent_kink',
    titleAr: 'علامات الانحناء الهلالية (Crescent / Kink Marks)',
    titleEn: 'Crescent / Crimping Kink Marks',
    appearanceAr: 'أقواس هلالية داكنة أو فاتحة متكررة على حافة أو منتصف الفيلم.',
    appearanceEn: 'Sharp crescent-shaped dark or light arcs caused by localized emulsion stress.',
    causeAr: 'ثني الفيلم بحدة بين الأصابع أثناء التحميل في الكاسيت أو إخراجه بعنف.',
    causeEn: 'Sharp fingernail/handling bend before exposure (light arc) or after exposure (dark arc).',
    preventionAr: 'مسك الفيلم من الحواف باليدين برفق دون تقويس حاد.',
    preventionEn: 'Handle film strictly by edges without sharp bending or pinching.',
    codeRuleAr: 'مرفوضة إذا تداخلت مع منطقة اللحام أو شابهت شروخاً هلالية (ASME T-284).',
    codeRuleEn: 'Rejectable if overlapping weld ROI or mimicking crescent cracks (ASME T-284).',
  },
  {
    id: 'static_tree',
    titleAr: 'تفريغ الشحنات الساكنة (Static Tree / Crown Marks)',
    titleEn: 'Electrostatic Discharge Marks (Tree / Smudge)',
    appearanceAr: 'تفرعات سوداء شجرية حادة تشبه البرق أو بصمات نجمية داكنة.',
    appearanceEn: 'Sharp black branching lightning-like streaks or branching corona spots.',
    causeAr: 'سحب الفيلم بسرعة من الغلاف الورقي في غرفة مظلمة شديدة الجفاف.',
    causeEn: 'Rapidly pulling film from interleaving paper/cassette in low-humidity air.',
    preventionAr: 'تأريض طاولة التحميل والحفاظ على رطوبة نسبية 45–60% وسحب الفيلم ببطء.',
    preventionEn: 'Ground darkroom bench, maintain 45–60% RH, and handle films slowly.',
    codeRuleAr: 'قد تحاكي الشروخ المتفرعة — يلزم إعادة التصوير إذا وقعت في منطقة الاهتمام.',
    codeRuleEn: 'Can mimic dendritic cracks — reshoot mandated if near weld ROI.',
  },
  {
    id: 'backscatter_b',
    titleAr: 'التشتت الخلفي وظهور حرف "B" (Backscatter Ghost)',
    titleEn: 'Excessive Backscatter ("B" Image Appears Light)',
    appearanceAr: 'ظهور صورة فاتحة واضحة لحرف الرصاص "B" على خلفية الفيلم + ضبابية عامة.',
    appearanceEn: 'Distinct light image of lead letter "B" superimposed on darkened background.',
    causeAr: 'انعدام أو ضعف رقاقة الرصاص الخلفية خلف الكاسيت وارتداد الإشعاع من الجدار.',
    causeEn: 'Missing rear lead shielding behind cassette allowing wall/floor scatter.',
    preventionAr: 'وضع لوح رصاص ≥ 1.5 مم خلف الكاسيت وإلصاق حرف "B" عليه وفق ASME T-223.',
    preventionEn: 'Place ≥ 1.5 mm Pb sheet behind cassette with lead "B" attached (ASME T-223).',
    codeRuleAr: 'وفق ASME Sec V T-284: ظهور صورة فاتحة لحرف "B" سبب حتمي لرفض الفيلم وإعادة التصوير.',
    codeRuleEn: 'Per ASME Sec V T-284: a light "B" image is automatic cause for rejection & reshoot.',
  },
  {
    id: 'developer_bubbles',
    titleAr: 'فقاعات الهواء وبقع التحميض (Air Bells / Developer Streaks)',
    titleEn: 'Air Bells & Uneven Developer Streaks',
    appearanceAr: 'دوائر بيضاء صغيرة واضحة الحواف أو خطوط داكنة/باهتة متموجة.',
    appearanceEn: 'Small crisp white circular spots or vertical streaking bands.',
    causeAr: 'احتباس فقاعات هواء على المستحلب لعدم تحريك الحامل (Agitation) عند الغمر.',
    causeEn: 'Trapped air bubbles clinging to emulsion due to skipping initial tank agitation.',
    preventionAr: 'رجّ حامل الفيلم أفقياً ورأسياً خلال أول 15 ثانية من الغمر في المظهر.',
    preventionEn: 'Tap/agitate film hanger vigorously during the first 15 seconds of immersion.',
    codeRuleAr: 'تشوش تقييم المسامات الدقيقة وتستوجب إعادة المعالجة أو التصوير.',
    codeRuleEn: 'Obscures fine porosity sizing; rejectable when masking weld area.',
  },
  {
    id: 'roller_pilines',
    titleAr: 'خطوط بكرات المعالج الآلي (Pi-Lines & Roller Scratches)',
    titleEn: 'Automatic Processor Pi-Lines & Guide Scratches',
    appearanceAr: 'خطوط عرضية متكررة على مسافات ثابتة (π × قطر البكرة) على طول الفيلم.',
    appearanceEn: 'Periodic transverse lines spaced at π × roller diameter intervals.',
    causeAr: 'ترسبات كيميائية متكلسة أو خشونة على بكرات المظهر في المعالج الأوتوماتيكي.',
    causeEn: 'Crystallized chemical buildup or nicked transport rollers in auto-processor.',
    preventionAr: 'تنظيف البكرات أسبوعياً بالماء الدافئ وتمرير أفلام تنظيف قبل الشغل.',
    preventionEn: 'Clean processor racks weekly and feed leader cleaning films.',
    codeRuleAr: 'تُرفض إذا تقاطعت مع درزة اللحام وأخفت نقص الانصهار العرضي.',
    codeRuleEn: 'Unacceptable if crossing weld seam and masking transverse indications.',
  },
  {
    id: 'light_fog',
    titleAr: 'ضباب التسريب الضوئي (Light Leak / Safelight Fog)',
    titleEn: 'Cassette Light Leak & Safelight Fog',
    appearanceAr: 'اسوداد شديد متدرج من حافة الكاسيت يطمس تفاصيل اللحام وسلك IQI.',
    appearanceEn: 'Dark wedge/gradient fogging creeping from cassette edge, lowering contrast.',
    causeAr: 'تلف شريط الإحكام في الكاسيت أو قرب لمبة الأمان من منضدة التحميل (< 1.2 م).',
    causeEn: 'Worn cassette light seal or safelight positioned closer than 1.2 m / >15W.',
    preventionAr: 'فحص الكاسيتات دورياً وإجراء اختبار العملة (Coin Fog Test) في الغرفة المظلمة.',
    preventionEn: 'Inspect cassette seals and run periodic darkroom Safelight Coin Fog Test.',
    codeRuleAr: 'إذا هبط تباين سلك IQI الأساسي عن الحد المطلوب يُرفض الفيلم.',
    codeRuleEn: 'Rejected whenever base fog masks required essential IQI wire.',
  },
];

export function computePipeMultiShotPlan(input: {
  mode: RtCoverageModeId;
  odMm: number;
  wallMm: number;
  filmLengthMm: number;
  overlapMm: number;
  eccentricityMm: number;
}) {
  const odMm = Math.max(25, Math.min(950, input.odMm));
  const wallMm = Math.max(3, Math.min(45, input.wallMm));
  const overlapMm = Math.max(15, Math.min(80, input.overlapMm));
  const circumferenceMm = Number((Math.PI * odMm).toFixed(1));
  const usableFilmMm = Math.max(80, input.filmLengthMm - overlapMm);

  let shotsRequired = 1;
  let maxArcDegPerShot = 360;
  let edgeSfdRatio = 1.0;

  if (input.mode === 'panoramic') {
    const filmsNeeded = Math.ceil(circumferenceMm / usableFilmMm);
    shotsRequired = 1; // 1 internal panoramic exposure using multiple films around circumference
    const innerR = Math.max(12, odMm / 2 - wallMm);
    const minSod = Math.max(10, innerR - input.eccentricityMm);
    const maxSod = innerR + input.eccentricityMm;
    edgeSfdRatio = Number(Math.pow(maxSod / Math.max(8, minSod), 2).toFixed(2));
    return {
      shotsRequired,
      filmsAroundPipe: filmsNeeded,
      circumferenceMm,
      arcDegPerShot: Number((360 / filmsNeeded).toFixed(1)),
      edgeIntensityVariationPct: Number(((edgeSfdRatio - 1) * 100).toFixed(1)),
      codeCompliant: odMm >= 100 && input.eccentricityMm <= innerR * 0.2,
      codeNoteAr:
        odMm < 100
          ? 'القطر صغير جداً على البانوراما — استخدم DWSI/DWDI.'
          : input.eccentricityMm > innerR * 0.2
            ? 'انحراف المصدر الداخلي يخل بتجانس الكثافة (>20%).'
            : `تغطية 360° بلقطة واحدة (${filmsNeeded} أفلام متراكبة ${overlapMm} مم).`,
      codeNoteEn:
        odMm < 100
          ? 'Pipe ID too small for internal panoramic crawler — use external DWDI/DWSI.'
          : input.eccentricityMm > innerR * 0.2
            ? 'Spider eccentricity causes excessive density imbalance around wall.'
            : `360° single exposure using ${filmsNeeded} overlapping cassettes (${overlapMm} mm overlap).`,
    };
  }

  if (input.mode === 'dwdi_elliptical') {
    shotsRequired = 2;
    maxArcDegPerShot = 180;
    edgeSfdRatio = 1.18;
    return {
      shotsRequired,
      filmsAroundPipe: 2,
      circumferenceMm,
      arcDegPerShot: 90,
      edgeIntensityVariationPct: 18,
      codeCompliant: odMm <= 88.9,
      codeNoteAr:
        odMm <= 88.9
          ? 'ASME T-271.2(b)(1): لقطتان بزاوية 90° تغطي 100% بتقنية الإليبس.'
          : 'القطر > 3.5" — يلزم الانتقال إلى DWSI الخارجي المتعدد.',
      codeNoteEn:
        odMm <= 88.9
          ? 'ASME T-271.2(b)(1): 2 elliptical exposures at 90° achieve 100% coverage.'
          : 'OD > 3.5" (88.9 mm) — switch to external DWSI multi-shot coverage.',
    };
  }

  if (input.mode === 'dwdi_superimposed') {
    shotsRequired = 3;
    maxArcDegPerShot = 120;
    return {
      shotsRequired,
      filmsAroundPipe: 3,
      circumferenceMm,
      arcDegPerShot: 60,
      edgeIntensityVariationPct: 24,
      codeCompliant: odMm <= 88.9,
      codeNoteAr:
        odMm <= 88.9
          ? 'ASME T-271.2(b)(2): 3 لقطات متطابقة كل 60° (أو 120°) لتغطية كاملة.'
          : 'للمواسير > 3.5" استخدم DWSI بدلاً من DWDI المتطابق.',
      codeNoteEn:
        odMm <= 88.9
          ? 'ASME T-271.2(b)(2): 3 superimposed exposures at 60°/120° achieve 100% coverage.'
          : 'For OD > 3.5", use DWSI contact exposures instead of DWDI.',
    };
  }

  // dwsi_contact
  // Conservative ASME external contact coverage: max usable arc ~ 120° (min 3 shots) or film length limited
  const minByAngle = 3;
  const minByFilm = Math.ceil(circumferenceMm / usableFilmMm);
  shotsRequired = Math.max(minByAngle, minByFilm);
  maxArcDegPerShot = Number((360 / shotsRequired).toFixed(1));
  return {
    shotsRequired,
    filmsAroundPipe: shotsRequired,
    circumferenceMm,
    arcDegPerShot: maxArcDegPerShot,
    edgeIntensityVariationPct: Number((Math.min(35, (maxArcDegPerShot / 120) * 18)).toFixed(1)),
    codeCompliant: shotsRequired >= 3 && usableFilmMm >= circumferenceMm / shotsRequired,
    codeNoteAr: `DWSI ملامس: ${shotsRequired} لقطات خارجية (كل ${maxArcDegPerShot}°) مع تراكب ≥ ${overlapMm} مم.`,
    codeNoteEn: `DWSI Contact: ${shotsRequired} external shots (${maxArcDegPerShot}° indexing) with ≥ ${overlapMm} mm overlap.`,
  };
}

export interface RtAdvancedSimulatorsSuiteProps {
  language: Language;
  initialTab?: RtAdvancedTabId;
}

export const RtAdvancedSimulatorsSuite: React.FC<RtAdvancedSimulatorsSuiteProps> = ({
  language,
  initialTab = 'hd_stepwedge',
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();

  const [activeTab, setActiveTab] = useState<RtAdvancedTabId>(initialTab);

  // Tab 1: H&D & Step-Wedge
  const [filmId, setFilmId] = useState<RtHdFilmId>('d4');
  const [compareFilmId, setCompareFilmId] = useState<RtHdFilmId>('d7');
  const [baseLogExposure, setBaseLogExposure] = useState<number>(0.85);
  const [sourceHvlMm, setSourceHvlMm] = useState<number>(12.7); // Ir-192 default
  const [selectedStepIdx, setSelectedStepIdx] = useState<number>(3); // Step 4 (16 mm)

  // Tab 2: Film Artifacts
  const [activeArtifactId, setActiveArtifactId] = useState<RtArtifactId>('backscatter_b');
  const [applyPreventionFix, setApplyPreventionFix] = useState<boolean>(false);

  // Tab 3: Pipe Coverage
  const [covMode, setCovMode] = useState<RtCoverageModeId>('dwsi_contact');
  const [covOdMm, setCovOdMm] = useState<number>(219.1); // 8" pipe
  const [covWallMm, setCovWallMm] = useState<number>(12.7);
  const [covFilmLenMm, setCovFilmLenMm] = useState<300 | 400 | 432>(400);
  const [covOverlapMm, setCovOverlapMm] = useState<number>(30);
  const [covEccentricityMm, setCovEccentricityMm] = useState<number>(8);

  const stepWedgeData = useMemo(
    () =>
      computeStepWedgeDensities({
        filmId,
        baseLogExposure,
        hvlMm: sourceHvlMm,
      }),
    [filmId, baseLogExposure, sourceHvlMm]
  );

  const activeStep = stepWedgeData[selectedStepIdx] ?? stepWedgeData[3];

  const hdCurvesSvg = useMemo(() => {
    const plotLeft = 46;
    const plotRight = 356;
    const plotTop = 20;
    const plotBottom = 206;
    const logMin = -0.6;
    const logMax = 2.0;

    const toX = (logE: number) =>
      plotLeft + ((Math.max(logMin, Math.min(logMax, logE)) - logMin) / (logMax - logMin)) * (plotRight - plotLeft);
    const toY = (d: number) => plotBottom - (Math.max(0, Math.min(5.0, d)) / 5.0) * (plotBottom - plotTop);

    const buildPath = (fId: RtHdFilmId) => {
      const pts: string[] = [];
      for (let i = 0; i <= 40; i++) {
        const l = logMin + (i / 40) * (logMax - logMin);
        const d = computeHdDensity(fId, l);
        pts.push(`${i === 0 ? 'M' : 'L'} ${toX(l).toFixed(1)} ${toY(d).toFixed(1)}`);
      }
      return pts.join(' ');
    };

    return {
      plotLeft,
      plotRight,
      plotTop,
      plotBottom,
      toX,
      toY,
      primaryPath: buildPath(filmId),
      comparePath: buildPath(compareFilmId),
      asmeMinY: toY(1.8),
      asmeMaxY: toY(4.0),
    };
  }, [filmId, compareFilmId]);

  const activeArtifact = RT_ARTIFACTS.find((a) => a.id === activeArtifactId) ?? RT_ARTIFACTS[0];

  const coveragePlan = useMemo(
    () =>
      computePipeMultiShotPlan({
        mode: covMode,
        odMm: covOdMm,
        wallMm: covWallMm,
        filmLengthMm: covFilmLenMm,
        overlapMm: covOverlapMm,
        eccentricityMm: covEccentricityMm,
      }),
    [covMode, covOdMm, covWallMm, covFilmLenMm, covOverlapMm, covEccentricityMm]
  );

  const shellCls = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-slate-900/95 border-slate-800 text-slate-100';
  const cardCls = isLight
    ? 'bg-slate-50 border-slate-200 text-slate-900'
    : 'bg-slate-950/90 border-slate-800 text-slate-100';

  return (
    <section
      id="rt-advanced-simulators-suite"
      data-testid="rt-advanced-simulators-suite"
      dir={isAr ? 'rtl' : 'ltr'}
      className={`rounded-3xl border p-5 sm:p-7 space-y-6 shadow-xl ${shellCls}`}
    >
      {/* Header & Module Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-700/30 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-500">
            <Film className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>
              {isAr
                ? 'استكمال محاكيات التصوير الإشعاعي المتقدمة (RT Advanced Suite)'
                : 'Complete Radiographic Testing (RT) Specialized Simulators'}
            </span>
          </div>
          <h3 className="text-xl font-black tracking-tight">
            {isAr
              ? 'منحنيات H&D ومدرج الكثافة · تشخيص عيوب الأفلام · تخطيط تغطية المواسير'
              : 'H&D Film Curves & Step-Wedge · Film Artifacts Lab · Multi-Shot Coverage'}
          </h3>
        </div>

        <div
          role="tablist"
          aria-label={isAr ? 'وحدات محاكاة RT المتقدمة' : 'Advanced RT Simulator Modules'}
          className="flex flex-wrap items-center gap-2"
        >
          {(
            [
              {
                id: 'hd_stepwedge' as const,
                icon: TrendingUp,
                ar: 'منحنى H&D ومدرج السُمك',
                en: 'H&D Curve & Step-Wedge',
              },
              {
                id: 'artifacts' as const,
                icon: Eye,
                ar: 'أخطاء الأفلام والتحميض',
                en: 'Film Artifacts & Backscatter',
              },
              {
                id: 'pipe_coverage' as const,
                icon: Compass,
                ar: 'تخطيط تغطية المواسير (N Shots)',
                en: 'Pipe Multi-Shot Coverage',
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`rt-adv-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm font-black'
                    : isLight
                      ? 'bg-slate-50 border-slate-300 text-slate-700 hover:border-amber-500'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-500/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{isAr ? tab.ar : tab.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* TAB 1: H&D CHARACTERISTIC CURVES & 10-STEP WEDGE DENSITOMETER     */}
      {/* ================================================================= */}
      {activeTab === 'hd_stepwedge' && (
        <div data-testid="rt-adv-panel-hd_stepwedge" className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 space-y-4">
            {/* Step-Wedge Interactive Radiograph */}
            <div className={`rounded-2xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-bold text-amber-500">
                  {isAr
                    ? 'فيلم مدرج السُمك (4–40 مم صلب) — اضغط أي درجة لقياس كثافتها بالدينسيتوميتر:'
                    : '10-Step Steel Wedge Radiograph (4–40 mm) — Click any step to probe optical density:'}
                </span>
                <span
                  data-testid="rt-hd-active-step-readout"
                  className={`px-2.5 py-1 rounded-lg border font-bold tabular-nums ${
                    activeStep.inAsmeWindow
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-500'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                  }`}
                >
                  {activeStep.thicknessMm} mm · {activeStep.densityHd.toFixed(2)} H&D ({activeStep.inAsmeWindow ? 'ASME OK' : 'OUT OF 1.8–4.0'})
                </span>
              </div>

              <svg
                data-testid="rt-hd-stepwedge-svg"
                viewBox="0 0 640 155"
                className="w-full h-auto rounded-xl bg-slate-950 border border-slate-800 select-none"
                role="img"
                aria-label={isAr ? 'فيلم إشعاعي لمدرج السُمك الفولاذي' : 'Steel step-wedge radiograph strip'}
              >
                {stepWedgeData.map((st, idx) => {
                  const x = 20 + idx * 60;
                  // Higher H&D optical density = darker silver halide film
                  const darkness = Math.min(0.96, Math.max(0.08, st.densityHd / 4.6));
                  const grayVal = Math.round(235 * (1 - darkness));
                  const isSel = idx === selectedStepIdx;
                  return (
                    <g
                      key={st.stepIndex}
                      data-testid={`rt-hd-step-${idx}`}
                      className="cursor-pointer"
                      onClick={() => setSelectedStepIdx(idx)}
                    >
                      <rect
                        x={x}
                        y={22}
                        width={56}
                        height={92}
                        rx={4}
                        fill={`rgb(${grayVal}, ${grayVal}, ${Math.min(255, grayVal + 6)})`}
                        stroke={isSel ? '#f59e0b' : st.inAsmeWindow ? '#10b981' : '#475569'}
                        strokeWidth={isSel ? 2.8 : 1.2}
                      />
                      {/* Simulated Wire IQI across each step */}
                      <line
                        x1={x + 8}
                        y1={64}
                        x2={x + 48}
                        y2={64}
                        stroke={st.inAsmeWindow ? '#e2e8f0' : '#64748b'}
                        strokeOpacity={st.inAsmeWindow ? 0.55 : 0.25}
                        strokeWidth={1.3}
                      />
                      <text x={x + 28} y={16} fill="#94a3b8" fontSize="9" fontFamily="monospace" textAnchor="middle">
                        {st.thicknessMm}mm
                      </text>
                      <text
                        x={x + 28}
                        y={132}
                        fill={st.inAsmeWindow ? '#34d399' : '#fb7185'}
                        fontSize="10"
                        fontWeight="bold"
                        fontFamily="monospace"
                        textAnchor="middle"
                      >
                        {st.densityHd.toFixed(2)}
                      </text>
                      <text x={x + 28} y={145} fill="#64748b" fontSize="8" fontFamily="monospace" textAnchor="middle">
                        {st.inAsmeWindow ? 'PASS' : 'OUT'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Dual-Curve H&D Chart */}
            <div className={`rounded-2xl border p-4 space-y-2 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-bold">
                  {isAr
                    ? 'منحنى Hurter & Driffield (الكثافة الضوئية مقابل لوغاريتم التعريض)'
                    : 'Hurter & Driffield (H&D) Characteristic Curve (D vs log₁₀ E)'}
                </span>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="text-amber-400 font-bold">● {RT_HD_FILM_SPECS[filmId].label.split('(')[0].trim()}</span>
                  <span className="text-sky-400 font-bold">-- {RT_HD_FILM_SPECS[compareFilmId].label.split('(')[0].trim()}</span>
                </div>
              </div>

              <svg
                data-testid="rt-hd-curve-svg"
                viewBox="0 0 380 232"
                className="w-full h-auto rounded-xl bg-slate-950 border border-slate-800"
                role="img"
                aria-label={isAr ? 'منحنى خصائص الفيلم H&D' : 'Film H&D characteristic curve'}
              >
                {/* ASME Accepted Density Window Band (1.8 to 4.0 H&D) */}
                <rect
                  x={hdCurvesSvg.plotLeft}
                  y={hdCurvesSvg.asmeMaxY}
                  width={hdCurvesSvg.plotRight - hdCurvesSvg.plotLeft}
                  height={hdCurvesSvg.asmeMinY - hdCurvesSvg.asmeMaxY}
                  fill="#10b981"
                  fillOpacity="0.13"
                />
                <text x={hdCurvesSvg.plotRight - 4} y={hdCurvesSvg.asmeMaxY + 12} fill="#34d399" fontSize="8" fontFamily="monospace" textAnchor="end">
                  ASME Window (1.8 – 4.0 H&D)
                </text>

                {/* Axes */}
                <line x1={hdCurvesSvg.plotLeft} y1={hdCurvesSvg.plotBottom} x2={hdCurvesSvg.plotRight} y2={hdCurvesSvg.plotBottom} stroke="#475569" strokeWidth="1.2" />
                <line x1={hdCurvesSvg.plotLeft} y1={hdCurvesSvg.plotTop} x2={hdCurvesSvg.plotLeft} y2={hdCurvesSvg.plotBottom} stroke="#475569" strokeWidth="1.2" />

                {[1, 2, 3, 4].map((dTick) => (
                  <g key={dTick}>
                    <line
                      x1={hdCurvesSvg.plotLeft}
                      y1={hdCurvesSvg.toY(dTick)}
                      x2={hdCurvesSvg.plotRight}
                      y2={hdCurvesSvg.toY(dTick)}
                      stroke="#1e293b"
                      strokeDasharray="3 3"
                    />
                    <text x={hdCurvesSvg.plotLeft - 6} y={hdCurvesSvg.toY(dTick) + 3} fill="#94a3b8" fontSize="8" fontFamily="monospace" textAnchor="end">
                      {dTick}.0
                    </text>
                  </g>
                ))}

                {/* Comparison Curve */}
                <path d={hdCurvesSvg.comparePath} fill="none" stroke="#38bdf8" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.75" />
                {/* Primary Film Curve */}
                <path data-testid="rt-hd-primary-curve" d={hdCurvesSvg.primaryPath} fill="none" stroke="#f59e0b" strokeWidth="2.6" />

                {/* Active Step Operating Point */}
                <circle
                  cx={hdCurvesSvg.toX(activeStep.logE)}
                  cy={hdCurvesSvg.toY(activeStep.densityHd)}
                  r="5"
                  fill="#f59e0b"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <text x="200" y="224" fill="#94a3b8" fontSize="8.5" fontFamily="monospace" textAnchor="middle">
                  log₁₀ Relative Exposure (E) →
                </text>
              </svg>
            </div>
          </div>

          {/* Controls */}
          <div className={`lg:col-span-4 rounded-2xl border p-4 space-y-4 text-xs ${cardCls}`}>
            <div className="flex items-center gap-2 font-bold text-amber-500 border-b border-slate-700/30 pb-2">
              <Sliders className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'ضبط خصائص الفيلم والتعريض' : 'H&D Curve & Exposure Controls'}</span>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rt-hd-film-select" className="font-semibold block">
                {isAr ? 'الفيلم الأساسي (Primary Film):' : 'Primary Film Class:'}
              </label>
              <select
                id="rt-hd-film-select"
                data-testid="rt-hd-film-select"
                value={filmId}
                onChange={(e) => setFilmId(e.target.value as RtHdFilmId)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 text-xs cursor-pointer"
              >
                {(Object.keys(RT_HD_FILM_SPECS) as RtHdFilmId[]).map((id) => (
                  <option key={id} value={id}>
                    {RT_HD_FILM_SPECS[id].label} (γ={RT_HD_FILM_SPECS[id].gamma})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rt-hd-compare-select" className="font-semibold block">
                {isAr ? 'فيلم المقارنة (Overlay Curve):' : 'Comparison Overlay Film:'}
              </label>
              <select
                id="rt-hd-compare-select"
                value={compareFilmId}
                onChange={(e) => setCompareFilmId(e.target.value as RtHdFilmId)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 text-xs cursor-pointer"
              >
                {(Object.keys(RT_HD_FILM_SPECS) as RtHdFilmId[]).map((id) => (
                  <option key={id} value={id}>
                    {RT_HD_FILM_SPECS[id].label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="rt-hd-exposure-slider" className="font-semibold">
                  {isAr ? 'شدة التعريض (log₁₀ E):' : 'Exposure Level (log₁₀ E):'}
                </label>
                <strong className="font-mono text-amber-400 tabular-nums">{baseLogExposure.toFixed(2)}</strong>
              </div>
              <input
                id="rt-hd-exposure-slider"
                data-testid="rt-hd-exposure-slider"
                type="range"
                min={-0.3}
                max={1.8}
                step={0.05}
                value={baseLogExposure}
                onChange={(e) => setBaseLogExposure(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="rt-hd-hvl-select" className="font-semibold block">
                {isAr ? 'طاقة المصدر (HVL في الفولاذ):' : 'Radiation Source Energy (Steel HVL):'}
              </label>
              <select
                id="rt-hd-hvl-select"
                value={sourceHvlMm}
                onChange={(e) => setSourceHvlMm(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 text-xs cursor-pointer"
              >
                <option value={5.5}>X-Ray 220 kV (HVL 5.5 mm — High Contrast)</option>
                <option value={8.0}>Se-75 (HVL 8.0 mm — Soft Gamma)</option>
                <option value={12.7}>Ir-192 (HVL 12.7 mm — Standard)</option>
                <option value={21.8}>Co-60 (HVL 21.8 mm — Wide Latitude)</option>
              </select>
            </div>

            <div className="p-3 rounded-xl border border-slate-700/40 bg-slate-900/70 space-y-1.5 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400">{isAr ? 'ميل التباين (Gamma):' : 'Film Gradient (γ):'}</span>
                <strong className="text-amber-400 tabular-nums">{RT_HD_FILM_SPECS[filmId].gamma.toFixed(2)}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">{isAr ? 'درجات داخل نافذة ASME:' : 'Steps in 1.8–4.0 H&D:'}</span>
                <strong className="text-emerald-400 tabular-nums">
                  {stepWedgeData.filter((s) => s.inAsmeWindow).length} / 10
                </strong>
              </div>
              <p className="text-[11px] font-sans text-slate-300 pt-1 leading-relaxed">
                {isAr ? RT_HD_FILM_SPECS[filmId].noteAr : RT_HD_FILM_SPECS[filmId].noteEn}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: FILM ARTIFACTS & BACKSCATTER DIAGNOSIS LAB                 */}
      {/* ================================================================= */}
      {activeTab === 'artifacts' && (
        <div data-testid="rt-adv-panel-artifacts" className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4 space-y-2">
            {RT_ARTIFACTS.map((art) => {
              const selected = art.id === activeArtifactId;
              return (
                <button
                  key={art.id}
                  type="button"
                  data-testid={`rt-artifact-btn-${art.id}`}
                  onClick={() => {
                    setActiveArtifactId(art.id);
                    setApplyPreventionFix(false);
                  }}
                  className={`w-full text-start p-3 rounded-xl border text-xs transition cursor-pointer ${
                    selected
                      ? 'bg-amber-500/15 border-amber-500 text-amber-400 font-bold'
                      : `${cardCls} hover:border-slate-600`
                  }`}
                >
                  <div>{isAr ? art.titleAr : art.titleEn}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-cyan-400">
                  {isAr ? 'شاشة الفانوس السالب لتشخيص أخطاء الفيلم:' : 'Illuminated Negatoscope — Film Artifact Inspection:'}
                </span>
                <button
                  type="button"
                  data-testid="rt-artifact-toggle-fix-btn"
                  onClick={() => setApplyPreventionFix((p) => !p)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                    applyPreventionFix
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'bg-slate-900 text-amber-300 border-amber-500/50 hover:bg-amber-500/10'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {applyPreventionFix
                      ? (isAr ? 'تم تطبيق الإجراء الوقائي (فيلم سليم)' : 'Prevention Applied (Clean Film)')
                      : (isAr ? 'تطبيق الإجراء الوقائي ومقارنة النتيجة' : 'Apply Prevention Fix')}
                  </span>
                </button>
              </div>

              <svg
                data-testid="rt-artifact-viewer-svg"
                viewBox="0 0 600 180"
                className="w-full h-auto rounded-xl bg-slate-950 border border-slate-800"
                role="img"
                aria-label={isAr ? activeArtifact.titleAr : activeArtifact.titleEn}
              >
                {/* Film Base & Weld Seam */}
                <rect x="20" y="18" width="560" height="144" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
                <rect x="20" y="64" width="560" height="52" fill="#334155" opacity="0.7" />
                <line x1="20" y1="90" x2="580" y2="90" stroke="#475569" strokeDasharray="6 4" strokeWidth="1" />
                <text x="34" y="34" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                  WELD ID: W-104 · IQI 1B #9
                </text>

                {/* Render artifact overlay unless prevention fix is active */}
                {!applyPreventionFix && activeArtifactId === 'crescent_kink' && (
                  <g data-testid="rt-artifact-visual-crescent_kink">
                    <path d="M 180 58 Q 202 82 184 108" fill="none" stroke="#f8fafc" strokeWidth="3.5" opacity="0.85" />
                    <path d="M 380 68 Q 398 92 378 118" fill="none" stroke="#020617" strokeWidth="3.5" opacity="0.9" />
                  </g>
                )}
                {!applyPreventionFix && activeArtifactId === 'static_tree' && (
                  <g data-testid="rt-artifact-visual-static_tree" stroke="#020617" fill="none" strokeWidth="2.2">
                    <path d="M 290 90 L 265 65 L 245 55 M 265 65 L 270 42 M 290 90 L 320 68 L 345 60 M 320 68 L 325 46 M 290 90 L 310 120 L 332 136 M 290 90 L 262 118 L 240 128" />
                  </g>
                )}
                {!applyPreventionFix && activeArtifactId === 'backscatter_b' && (
                  <g data-testid="rt-artifact-visual-backscatter_b">
                    <rect x="20" y="18" width="560" height="144" rx="8" fill="#020617" opacity="0.45" />
                    <text x="505" y="128" fill="#e2e8f0" fontSize="54" fontWeight="bold" fontFamily="serif" opacity="0.88">
                      B
                    </text>
                  </g>
                )}
                {!applyPreventionFix && activeArtifactId === 'developer_bubbles' && (
                  <g data-testid="rt-artifact-visual-developer_bubbles">
                    {[
                      [165, 86, 6],
                      [235, 96, 8],
                      [330, 82, 5],
                      [420, 94, 7],
                    ].map(([cx, cy, r], i) => (
                      <circle key={i} cx={cx} cy={cy} r={r} fill="#f1f5f9" opacity="0.88" />
                    ))}
                  </g>
                )}
                {!applyPreventionFix && activeArtifactId === 'roller_pilines' && (
                  <g data-testid="rt-artifact-visual-roller_pilines" stroke="#020617" strokeWidth="2.5" opacity="0.85">
                    {[120, 215, 310, 405, 500].map((x) => (
                      <line key={x} x1={x} y1="22" x2={x} y2="158" />
                    ))}
                  </g>
                )}
                {!applyPreventionFix && activeArtifactId === 'light_fog' && (
                  <g data-testid="rt-artifact-visual-light_fog">
                    <rect x="20" y="18" width="220" height="144" rx="8" fill="#020617" opacity="0.86" />
                  </g>
                )}
              </svg>

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl border border-slate-700/40 bg-slate-900/70 space-y-1">
                  <div className="font-bold text-amber-400">
                    {isAr ? 'المظهر والسبب الجذري:' : 'Appearance & Root Cause:'}
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isAr ? activeArtifact.appearanceAr : activeArtifact.appearanceEn}
                  </p>
                  <p className="text-slate-400 leading-relaxed">
                    {isAr ? activeArtifact.causeAr : activeArtifact.causeEn}
                  </p>
                </div>

                <div className="p-3 rounded-xl border border-slate-700/40 bg-slate-900/70 space-y-1">
                  <div className="font-bold text-emerald-400">
                    {isAr ? 'الوقاية وحكم الكود (ASME T-284):' : 'Prevention & Code Disposition:'}
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isAr ? activeArtifact.preventionAr : activeArtifact.preventionEn}
                  </p>
                  <p className="text-cyan-300 leading-relaxed">
                    {isAr ? activeArtifact.codeRuleAr : activeArtifact.codeRuleEn}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: PIPE MULTI-SHOT COVERAGE & FILM OVERLAP PLANNER            */}
      {/* ================================================================= */}
      {activeTab === 'pipe_coverage' && (
        <div data-testid="rt-adv-panel-pipe_coverage" className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${cardCls}`}>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="font-bold text-amber-500">
                  {isAr ? 'مخطط توزيع اللقطات والأفلام على محيط الماسورة (360°):' : '360° Pipe Circumferential Exposure & Film Overlap Map:'}
                </span>
                <span
                  data-testid="rt-coverage-status-badge"
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg border font-bold ${
                    coveragePlan.codeCompliant
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      : 'bg-rose-500/15 border-rose-500/40 text-rose-400'
                  }`}
                >
                  {coveragePlan.codeCompliant ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{coveragePlan.codeCompliant ? 'ASME T-271 OK' : 'CHECK TECHNIQUE'}</span>
                </span>
              </div>

              <svg
                data-testid="rt-coverage-polar-svg"
                viewBox="0 0 360 220"
                className="w-full h-auto rounded-xl bg-slate-950 border border-slate-800"
                role="img"
                aria-label={isAr ? 'توزيع لقطات التصوير على محيط الماسورة' : 'Pipe circumferential film coverage diagram'}
              >
                <circle cx="180" cy="110" r="68" fill="none" stroke="#475569" strokeWidth="14" />
                <circle cx="180" cy="110" r="76" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="10 4" />
                {Array.from({ length: coveragePlan.filmsAroundPipe }).map((_, idx) => {
                  const angleRad = (idx / coveragePlan.filmsAroundPipe) * Math.PI * 2 - Math.PI / 2;
                  const sx = 180 + Math.cos(angleRad) * (covMode === 'panoramic' ? covEccentricityMm * 0.5 : 96);
                  const sy = 110 + Math.sin(angleRad) * (covMode === 'panoramic' ? covEccentricityMm * 0.5 : 96);
                  return (
                    <g key={idx}>
                      <circle cx={sx} cy={sy} r="5" fill="#f59e0b" />
                      <line x1={sx} y1={sy} x2={180} y2={110} stroke="#f59e0b" strokeOpacity="0.35" strokeDasharray="3 3" />
                    </g>
                  );
                })}
                <text x="180" y="106" fill="#e2e8f0" fontSize="12" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                  {coveragePlan.shotsRequired} {isAr ? 'لقطات' : 'SHOTS'}
                </text>
                <text x="180" y="122" fill="#38bdf8" fontSize="9.5" fontFamily="monospace" textAnchor="middle">
                  {coveragePlan.filmsAroundPipe} Films · {coveragePlan.arcDegPerShot}°
                </text>
              </svg>

              <p className="text-xs text-slate-300 font-mono">
                {isAr ? coveragePlan.codeNoteAr : coveragePlan.codeNoteEn}
              </p>
            </div>
          </div>

          <div className={`lg:col-span-5 rounded-2xl border p-4 space-y-3.5 text-xs ${cardCls}`}>
            <div className="space-y-1.5">
              <label htmlFor="rt-cov-mode" className="font-semibold block">
                {isAr ? 'أسلوب التصوير:' : 'Exposure Geometry Mode:'}
              </label>
              <select
                id="rt-cov-mode"
                data-testid="rt-cov-mode-select"
                value={covMode}
                onChange={(e) => setCovMode(e.target.value as RtCoverageModeId)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 text-slate-100 px-3 py-2 text-xs cursor-pointer"
              >
                <option value="panoramic">Panoramic 360° (Internal Spider)</option>
                <option value="dwsi_contact">DWSI External Contact (Multi-Shot)</option>
                <option value="dwdi_elliptical">DWDI Elliptical Offset (≤ 3.5&quot;)</option>
                <option value="dwdi_superimposed">DWDI Superimposed 0° (≤ 3.5&quot;)</option>
              </select>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <label htmlFor="rt-cov-od" className="font-semibold">
                  {isAr ? 'القطر الخارجي (OD):' : 'Pipe Outer Diameter (OD):'}
                </label>
                <strong className="font-mono text-sky-400 tabular-nums">{covOdMm.toFixed(1)} mm</strong>
              </div>
              <input
                id="rt-cov-od"
                data-testid="rt-cov-od-slider"
                type="range"
                min={48.3}
                max={762}
                step={5}
                value={covOdMm}
                onChange={(e) => setCovOdMm(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <label htmlFor="rt-cov-overlap" className="font-semibold">
                  {isAr ? 'التراكب المطلوب بين الأفلام:' : 'Film Overlap Margin:'}
                </label>
                <strong className="font-mono text-amber-400 tabular-nums">{covOverlapMm} mm</strong>
              </div>
              <input
                id="rt-cov-overlap"
                type="range"
                min={15}
                max={60}
                step={5}
                value={covOverlapMm}
                onChange={(e) => setCovOverlapMm(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block">{isAr ? 'المحيط الكلي:' : 'Circumference:'}</span>
                <strong className="text-white tabular-nums">{coveragePlan.circumferenceMm} mm</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 block">{isAr ? 'تفاوت الشدة للأطراف:' : 'Edge Density Drop:'}</span>
                <strong className="text-amber-400 tabular-nums">{coveragePlan.edgeIntensityVariationPct}%</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
