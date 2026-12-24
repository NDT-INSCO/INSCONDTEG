import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Layers,
  ShieldAlert,
  Thermometer,
} from 'lucide-react';
import { Language } from '../../types';

export type WeldInternalZoneId =
  | 'weld_metal'
  | 'fusion_cghaz'
  | 'fghaz_subcritical'
  | 'base_metal';

export type PwhtAlloyFamily = 'P1' | 'P3' | 'P4' | 'P5A' | 'P5B';

export interface PwhtInsideWeldInput {
  language: Language;
  alloyFamily: PwhtAlloyFamily;
  liveTempC: number;
  targetSoakC: number;
  soakMin: number;
  cycleProgress01: number; // 0..1 across full thermal cycle
  rampRateCPerHr: number;
  tcSpreadC: number;
  finalStressReliefPct?: number;
  postHardnessHv?: number;
  isLight?: boolean;
}

export interface WeldHeatPhysicsState {
  stageId:
    | 'as_welded'
    | 'preheat_hydrogen'
    | 'controlled_heating'
    | 'soak_tempering'
    | 'overheat_ac1'
    | 'controlled_cooling';
  stageTitleAr: string;
  stageTitleEn: string;
  stageSummaryAr: string;
  stageSummaryEn: string;
  ac1CriticalC: number;
  isOverheatedAc1: boolean;
  initialStressMpa: number;
  currentStressMpa: number;
  stressRelievedPct: number;
  yieldStrengthAtTempMpa: number;
  initialHardnessHv: number;
  currentHardnessHv: number;
  currentHardnessHbw: number;
  initialHydrogenPpm: number;
  remainingHydrogenPpm: number;
  hydrogenEscapedPct: number;
  microstructureAr: string;
  microstructureEn: string;
  latticeState: 'BCT_MARTENSITE' | 'TRANSITION_CARBIDES' | 'TEMPERED_BCC' | 'RE_AUSTENITE_DANGER';
}

export function computeInsideWeldHeatState({
  alloyFamily,
  liveTempC,
  targetSoakC,
  soakMin,
  cycleProgress01,
  finalStressReliefPct,
  postHardnessHv,
}: Omit<PwhtInsideWeldInput, 'language' | 'isLight' | 'rampRateCPerHr' | 'tcSpreadC'>): WeldHeatPhysicsState {
  const t = Math.max(0, Math.min(1, cycleProgress01));
  const ac1CriticalC = alloyFamily === 'P1' ? 727 : alloyFamily === 'P3' ? 740 : alloyFamily === 'P4' ? 755 : 785;
  const isOverheatedAc1 = liveTempC > ac1CriticalC || (targetSoakC > ac1CriticalC && t >= 0.34);

  const initialStressMpa = alloyFamily === 'P1' ? 385 : alloyFamily === 'P3' ? 405 : alloyFamily === 'P4' ? 430 : 460;
  const initialHardnessHv = alloyFamily === 'P1' ? 285 : alloyFamily === 'P3' ? 310 : alloyFamily === 'P4' ? 335 : 375;
  const initialHydrogenPpm = 14.0;

  // Target final relief & post-PWHT hardness if not passed from engine
  const targetMinSoak = alloyFamily === 'P1' ? 595 : alloyFamily === 'P4' ? 650 : 730;
  const tempRatio = Math.max(0.25, Math.min(1.08, (targetSoakC - 420) / Math.max(80, targetMinSoak - 420)));
  const holdFactor = Math.min(1.12, Math.max(0.45, soakMin / 60));
  const computedFinalRelief = finalStressReliefPct ?? Math.min(94, Number((84 * tempRatio * holdFactor).toFixed(1)));
  const computedFinalHv =
    postHardnessHv ??
    Math.round(
      Math.max(
        158,
        initialHardnessHv - computedFinalRelief * (alloyFamily === 'P1' ? 1.02 : alloyFamily === 'P4' ? 1.32 : 1.48)
      )
    );

  // Progression of metallurgical relaxation locked in along the cycle (irreversible tempering/relief)
  const reliefProgressFactor = isOverheatedAc1
    ? Math.max(0.15, 0.35 - (t - 0.5) * 0.3)
    : t < 0.16
      ? t * 0.25
      : t < 0.36
        ? 0.04 + ((t - 0.16) / 0.2) * 0.38
        : t < 0.72
          ? 0.42 + ((t - 0.36) / 0.36) * 0.56
          : 0.98 + ((t - 0.72) / 0.28) * 0.02;

  const stressRelievedPct = Number(
    Math.max(0, Math.min(95, computedFinalRelief * reliefProgressFactor)).toFixed(1)
  );
  const currentStressMpa = Math.round(
    isOverheatedAc1
      ? Math.max(290, initialStressMpa * 0.78)
      : initialStressMpa * (1 - stressRelievedPct / 100)
  );

  // Yield strength drops as temperature rises (why thermal stress relief works!)
  const yieldAtAmbient = alloyFamily === 'P1' ? 355 : alloyFamily === 'P4' ? 415 : 445;
  const tempFrac = Math.max(0, Math.min(1, (liveTempC - 25) / 720));
  const yieldStrengthAtTempMpa = Math.round(yieldAtAmbient * (1 - 0.68 * Math.pow(tempFrac, 1.35)));

  // Hardness tempering progression
  const currentHardnessHv = isOverheatedAc1
    ? Math.round(initialHardnessHv + 25) // re-hardened untempered martensite risk!
    : Math.round(initialHardnessHv - (initialHardnessHv - computedFinalHv) * Math.min(1, reliefProgressFactor * 1.02));
  const currentHardnessHbw = Math.round(currentHardnessHv * 0.945);

  // Hydrogen diffusion accelerates between 140°C and 350°C and completes during ramp/soak
  const hEscapeFrac = Math.min(
    0.97,
    Math.max(0.02, t < 0.12 ? (liveTempC - 25) / 450 : 0.35 + Math.min(0.62, t * 0.95))
  );
  const hydrogenEscapedPct = Math.round(hEscapeFrac * 100);
  const remainingHydrogenPpm = Number((initialHydrogenPpm * (1 - hEscapeFrac)).toFixed(1));

  // Stage classification
  let stageId: WeldHeatPhysicsState['stageId'] = 'as_welded';
  let stageTitleAr = '١. الحالة بعد اللحام مباشرة (As-Welded)';
  let stageTitleEn = '1. As-Welded Condition (High Locked Stress)';
  let stageSummaryAr =
    'انكماش معدن اللحام بعد التصلّب يخلق إجهاد شد متبقياً مرتفعاً (~400 MPa) مع مارتنسيت غير مخمّد وهيدروجين محبوس في HAZ.';
  let stageSummaryEn =
    'Weld solidification shrinkage leaves ~400 MPa locked tensile stress, brittle untempered martensite in CGHAZ, and trapped hydrogen.';
  let microstructureAr = 'مارتنسيت حاد غير مخمّد (BCT) + إجهادات شبكية عالية';
  let microstructureEn = 'Brittle Untempered Martensite (BCT) + High Lattice Strain';
  let latticeState: WeldHeatPhysicsState['latticeState'] = 'BCT_MARTENSITE';

  if (isOverheatedAc1) {
    stageId = 'overheat_ac1';
    stageTitleAr = `تحذير حرج: تجاوز نقطة التحوّل Ac1 (${ac1CriticalC}°C)!`;
    stageTitleEn = `CRITICAL OVERHEAT: Exceeded Ac1 (${ac1CriticalC}°C)!`;
    stageSummaryAr =
      'ارتفاع الحرارة فوق Ac1 يعيد تكوين الأوستنيت على حدود الحبيبات؛ وعند التبريد يتشكّل مارتنسيت صلد هش من جديد وتنهار متانة الوصلة!';
    stageSummaryEn =
      'Heating past Ac1 re-austenitizes grain boundaries; subsequent cooling reforms brittle untempered martensite and ruins notch toughness!';
    microstructureAr = 'تحوّل عكسي إلى أوستنيت (FCC) — خطر إعادة التصلّد عند التبريد';
    microstructureEn = 'Unintended Re-Austenitization (FCC) — Re-hardening Hazard';
    latticeState = 'RE_AUSTENITE_DANGER';
  } else if (t < 0.16 && liveTempC < 280) {
    if (liveTempC >= 110) {
      stageId = 'preheat_hydrogen';
      stageTitleAr = '٢. التسخين الأولي وطرد الرطوبة والهيدروجين (120–280°C)';
      stageTitleEn = '2. Preheat & Hydrogen Outgassing Window (120–280°C)';
      stageSummaryAr =
        'تزداد حركية ذرات الهيدروجين الخفيفة فتتحرر وتغادر منطقة HAZ ومعدن اللحام قبل أن تنشط الشروخ الباردة (HICC).';
      stageSummaryEn =
        'Thermal energy mobilizes tiny H atoms to diffuse safely out of the weld & HAZ before hydrogen-induced cold cracking (HICC) can nucleate.';
      microstructureAr = 'بدء انتشار الهيدروجين + تخفيف طفيف للإجهاد الميكروي';
      microstructureEn = 'Active H₂ Diffusion + Early Micro-Strain Relaxation';
      latticeState = 'BCT_MARTENSITE';
    }
  } else if (t < 0.36) {
    stageId = 'controlled_heating';
    stageTitleAr = '٣. الصعود الحراري المحكوم وزحف الإجهادات (>315°C)';
    stageTitleEn = '3. Controlled Heating Ramp & Yield-Drop Creep (>315°C)';
    stageSummaryAr =
      'مع صعود الحرارة تنخفض مقاومة الخضوع σ_y للصلب فتنزلق الانخلاعات (Dislocations) وتسترخي الإجهادات المتبقية، ويبدأ ترسّب كربيدات التخميد.';
    stageSummaryEn =
      'As steel yield strength σ_y drops with temperature, trapped dislocations glide (creep relaxation), dropping locked tensile stress while ε-carbides precipitate.';
    microstructureAr = 'تحرّر ذرات الكربون وترسّب كربيدات دقيقة + استرخاء الانخلاعات';
    microstructureEn = 'Carbon Diffusion + Fine Carbide Precipitation & Dislocation Glide';
    latticeState = 'TRANSITION_CARBIDES';
  } else if (t < 0.72) {
    stageId = 'soak_tempering';
    stageTitleAr = '٤. مرحلة النقع والتخميد (Soaking & Carbide Spheroidization)';
    stageTitleEn = '4. Soak Hold: Stress Relief & Martensite Tempering';
    stageSummaryAr =
      'تتحوّل إبر المارتنسيت الهشّة داخل HAZ إلى مارتنسيت مخمّد (فيريت BCC + كربيدات كروية دقيقة Fe₃C)، فتنخفض الصلادة دون 248 HV ويُزال 85–92% من الإجهاد المتبقي.';
    stageSummaryEn =
      'Needle-like HAZ martensite tempers into ductile BCC ferrite + fine spheroidized carbides (Fe₃C), dropping hardness ≤248 HV and relieving 85–92% stress.';
    microstructureAr = 'مارتنسيت مخمّد (فيريت BCC + كربيدات كروية متجانسة)';
    microstructureEn = 'Tempered Martensite (Ductile BCC Ferrite + Spheroidized Fe₃C)';
    latticeState = 'TEMPERED_BCC';
  } else {
    stageId = 'controlled_cooling';
    stageTitleAr = '٥. التبريد المحكوم وتثبيت البنية المخمّدة (<315°C → الهواء)';
    stageTitleEn = '5. Controlled Cooling: Locking In Low-Stress Microstructure';
    stageSummaryAr =
      'يضمن التبريد البطئ تساوي الانكماش الحراري بين السطح والقلب وعدم إعادة بناء إجهادات شد جديدة، فتخرج الوصلة ببنية مستقرة عالية المتانة.';
    stageSummaryEn =
      'Slow controlled cooling keeps surface-to-core contraction uniform, preventing fresh thermal stress build-up and preserving tempered toughness.';
    microstructureAr = 'بنية مخمّدة مستقرة منخفضة الإجهاد (متانة عالية ≤225 HB)';
    microstructureEn = 'Stable Low-Stress Tempered Matrix (High Fracture Toughness)';
    latticeState = 'TEMPERED_BCC';
  }

  return {
    stageId,
    stageTitleAr,
    stageTitleEn,
    stageSummaryAr,
    stageSummaryEn,
    ac1CriticalC,
    isOverheatedAc1,
    initialStressMpa,
    currentStressMpa,
    stressRelievedPct,
    yieldStrengthAtTempMpa,
    initialHardnessHv,
    currentHardnessHv,
    currentHardnessHbw,
    initialHydrogenPpm,
    remainingHydrogenPpm,
    hydrogenEscapedPct,
    microstructureAr,
    microstructureEn,
    latticeState,
  };
}

const WELD_ZONES: {
  id: WeldInternalZoneId;
  labelAr: string;
  labelEn: string;
  shortCode: string;
}[] = [
  { id: 'weld_metal', labelAr: 'معدن اللحام (WM)', labelEn: 'Weld Metal (WM)', shortCode: 'WM' },
  { id: 'fusion_cghaz', labelAr: 'خط الانصهار و CGHAZ', labelEn: 'Fusion Line & CGHAZ', shortCode: 'CGHAZ' },
  { id: 'fghaz_subcritical', labelAr: 'منطقة HAZ الدقيقة', labelEn: 'Fine-Grained HAZ', shortCode: 'FGHAZ' },
  { id: 'base_metal', labelAr: 'معدن الأساس (BM)', labelEn: 'Base Metal (BM)', shortCode: 'BM' },
];

export const PwhtInsideWeldInspectorPanel: React.FC<PwhtInsideWeldInput> = ({
  language,
  alloyFamily,
  liveTempC,
  targetSoakC,
  soakMin,
  cycleProgress01,
  rampRateCPerHr,
  tcSpreadC,
  finalStressReliefPct,
  postHardnessHv,
  isLight = false,
}) => {
  const isAr = language === 'ar';
  const [selectedZone, setSelectedZone] = useState<WeldInternalZoneId>('fusion_cghaz');

  const physics = useMemo(
    () =>
      computeInsideWeldHeatState({
        alloyFamily,
        liveTempC,
        targetSoakC,
        soakMin,
        cycleProgress01,
        finalStressReliefPct,
        postHardnessHv,
      }),
    [alloyFamily, liveTempC, targetSoakC, soakMin, cycleProgress01, finalStressReliefPct, postHardnessHv]
  );

  const zoneNarrative = useMemo(() => {
    const temp = Math.round(liveTempC);
    if (physics.isOverheatedAc1) {
      return {
        ar: `تجاوز ${temp}°C نقطة التحول Ac1 (${physics.ac1CriticalC}°C): في منطقة ${
          selectedZone === 'weld_metal'
            ? 'معدن اللحام (WM)'
            : selectedZone === 'fusion_cghaz'
              ? 'خط الانصهار والحبيبات الخشنة CGHAZ'
              : selectedZone === 'fghaz_subcritical'
                ? 'منطقة HAZ الدقيقة'
                : 'معدن الأساس'
        } تبدأ الحبيبات بالتحول إلى أوستنيت (FCC)؛ ومع التبريد يتشكّل مارتنسيت غير مخمّد عالي الصلادة وعرضة للكسر الهش.`,
        en: `Exceeding Ac1 (${physics.ac1CriticalC}°C at ${temp}°C): grain boundaries inside ${selectedZone.replace('_', ' ')} re-austenitize (FCC), reforming brittle untempered martensite upon cooling.`,
      };
    }

    switch (selectedZone) {
      case 'weld_metal':
        return {
          ar:
            physics.stageId === 'as_welded'
              ? `معدن اللحام عند ${temp}°C: الأعمدة البلورية المتصلبة (Dendrites) محمّلة بإجهاد شد متبقٍ يقارب ${physics.currentStressMpa} MPa بسبب انكماش البركة المنصهرة المقيّد بالأنبوب.`
              : physics.stageId === 'preheat_hydrogen'
                ? `معدن اللحام عند ${temp}°C: الهيدروجين الذري يبدأ بالخروج السريع من الشبكة البلورية (تبقى ${physics.remainingHydrogenPpm} ppm فقط) قبل انخفاض الحرارة نحو منطقة التشقق البارد.`
                : physics.stageId === 'controlled_heating'
                  ? `معدن اللحام عند ${temp}°C: انخفض حد الخضوع إلى ~${physics.yieldStrengthAtTempMpa} MPa، ما يسمح بزحف لدن موضعي يخفّض الإجهادات بنسبة ${physics.stressRelievedPct}%.`
                  : `معدن اللحام عند ${temp}°C: تعيد البنية العمودية ترتيب الانخلاعات وتتحول الكربيدات الدقيقة إلى توزيع متجانس، مع إزالة ${physics.stressRelievedPct}% من إجهاد الشد المتبقي.`,
          en:
            physics.stageId === 'as_welded'
              ? `Weld Metal at ${temp}°C: Columnar solidified dendrites carry ~${physics.currentStressMpa} MPa locked tensile stress from constrained weld-pool contraction.`
              : `Weld Metal at ${temp}°C: Yield strength softens to ${physics.yieldStrengthAtTempMpa} MPa so micro-creep relaxes residual stress by ${physics.stressRelievedPct}% (${physics.currentStressMpa} MPa left), while H₂ diffuses out (${physics.hydrogenEscapedPct}% expelled).`,
        };
      case 'fusion_cghaz':
        return {
          ar:
            physics.stageId === 'as_welded'
              ? `خط الانصهار و CGHAZ (أخطر منطقة) عند ${temp}°C: التبريد السريع بعد اللحام حوّلها إلى مارتنسيت خشن صلد (${physics.currentHardnessHv} HV) عالي القابلية للتشقق الإجهادي والتشقق الهيدروجيني HICC.`
              : physics.stageId === 'soak_tempering' || physics.stageId === 'controlled_cooling'
                ? `CGHAZ عند ${temp}°C: هنا يحدث أهم تحوّل — إبر المارتنسيت الهشة تتحول إلى مارتنسيت مخمّد مع ترسّب كربيدات Fe₃C كروية؛ فتهبط الصلادة إلى ${physics.currentHardnessHv} HV (${physics.currentHardnessHbw} HBW) وتستعيد المتانة.`
                : `CGHAZ عند ${temp}°C: ذرات الكربون تتحرر من الشبكة الرباعية المشوّهة BCT وتتهيأ للترسّب بينما ينخفض التصلّب إلى ${physics.currentHardnessHv} HV ويخرج ${physics.hydrogenEscapedPct}% من الهيدروجين.`,
          en:
            physics.stageId === 'as_welded'
              ? `Fusion Line & CGHAZ (critical zone) at ${temp}°C: Rapid post-weld cooling formed coarse untempered martensite (${physics.currentHardnessHv} HV), highly vulnerable to SCC and HICC.`
              : `CGHAZ at ${temp}°C: Brittle BCT martensite needles temper into BCC ferrite + spheroidized carbides, dropping HAZ hardness from ${physics.initialHardnessHv} to ${physics.currentHardnessHv} HV (${physics.currentHardnessHbw} HBW).`,
        };
      case 'fghaz_subcritical':
        return {
          ar: `منطقة HAZ الدقيقة عند ${temp}°C: تنخفض فروق التمدد بين معدن الأساس وCGHAZ؛ ومراقبة معدل التسخين (${rampRateCPerHr}°C/hr) وفرق المزدوجات (ΔT=${tcSpreadC}°C) تمنع تركّز إجهادات حرارية عند كتف اللحام.`,
          en: `Fine-Grained & Sub-critical HAZ at ${temp}°C: Transitions strain between CGHAZ and parent metal; keeping ramp at ${rampRateCPerHr}°C/hr and ΔT=${tcSpreadC}°C avoids thermal gradient shock at the weld toe.`,
        };
      case 'base_metal':
        return {
          ar: `معدن الأساس (${alloyFamily}) عند ${temp}°C: يمتدّ نطاق النقع W_sb ونطاق التسخين W_hb عبر الجدار لضمان تمدد الماسورة بحرية دون انبعاج حاد أو توليد عزم انحناء عند حافة العزل.`,
          en: `Base Metal (${alloyFamily}) at ${temp}°C: Heated band W_hb acts as an expansion buffer so axial/hoop pipe expansion moves smoothly without bending moments at insulation edges.`,
        };
    }
  }, [selectedZone, liveTempC, physics, alloyFamily, rampRateCPerHr, tcSpreadC]);

  const cardBg = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-[#0b102c] border-[#24306e] text-slate-100';
  const tileBg = isLight
    ? 'bg-slate-50 border-slate-200'
    : 'bg-[#0f163b] border-[#1f2b63]';
  const mutedText = isLight ? 'text-slate-600' : 'text-slate-400';

  const naceSafe = physics.currentHardnessHv <= 248 && !physics.isOverheatedAc1;
  const thermalGlowOpacity = Math.max(0.08, Math.min(0.88, (liveTempC - 25) / 700));
  const stressArrowLen = Math.max(8, Math.round((physics.currentStressMpa / physics.initialStressMpa) * 34));

  return (
    <div
      data-testid="pwht-inside-weld-panel"
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardBg}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Title + Stage Pill */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/30 pb-3">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-orange-400 shrink-0" aria-hidden="true" />
          <div>
            <h5 className="text-sm sm:text-base font-black">
              {isAr
                ? 'ماذا يحدث داخل اللحام والمنطقة المتأثرة بالحرارة أثناء التسخين والمعالجة؟'
                : 'Inside the Weld & HAZ: Live Thermal Metallurgy & Stress Relaxation'}
            </h5>
            <p className={`text-[11px] ${mutedText}`}>
              {isAr
                ? 'اختر منطقة داخل الوصلة أو حرّك شريط الدورة لمشاهدة تغيّر الشبكة البلورية، الصلادة HV، الهيدروجين، والإجهادات المتبقية.'
                : 'Select an internal weld zone or scrub the thermal cycle to observe grain tempering, hardness drop, hydrogen outgassing, and stress relief.'}
            </p>
          </div>
        </div>

        <span
          data-testid="pwht-stage-badge"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
            physics.isOverheatedAc1
              ? isLight
                ? 'border-rose-400 bg-rose-50 text-rose-800'
                : 'border-rose-500/60 bg-rose-500/15 text-rose-300'
              : physics.latticeState === 'TEMPERED_BCC'
                ? isLight
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : isLight
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-amber-500/50 bg-amber-500/15 text-amber-300'
          }`}
        >
          <Thermometer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="font-mono tabular-nums">{Math.round(liveTempC)}°C</span>
          <span>·</span>
          <span>{isAr ? physics.stageTitleAr : physics.stageTitleEn}</span>
        </span>
      </div>

      {/* Zone Selector Buttons (Accessible <button type="button">) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label={isAr ? 'مناطق الوصلة الملحومة' : 'Internal Weld Zones'}>
        {WELD_ZONES.map((z) => {
          const active = selectedZone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              data-testid={`pwht-zone-btn-${z.id}`}
              onClick={() => setSelectedZone(z.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-between gap-1.5 ${
                active
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-sm'
                  : isLight
                    ? 'bg-slate-100 border-slate-300 text-slate-700 hover:border-amber-400'
                    : 'bg-[#121942] border-[#263376] text-slate-200 hover:border-amber-400/70'
              }`}
            >
              <span className="truncate">{isAr ? z.labelAr : z.labelEn}</span>
              <span className="font-mono text-[10px] opacity-80">{z.shortCode}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Cross-Section + Grain Microstructure SVG */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch" dir="ltr">
        {/* Left: V-Groove Cross Section Showing Thermal Glow, Stress Arrows, H2 Outgassing */}
        <div className="lg:col-span-7 rounded-xl border border-slate-700/70 bg-[#050817] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
            <span>
              {isAr ? 'مقطع عرضي داخلي للوصلة (WM / CGHAZ / FGHAZ / BM)' : 'Internal Weld Cross-Section (WM / CGHAZ / FGHAZ / BM)'}
            </span>
            <span className="text-orange-300 font-bold tabular-nums">
              σ_res: {physics.currentStressMpa} MPa ({physics.stressRelievedPct}% relieved)
            </span>
          </div>

          <svg
            viewBox="0 0 640 205"
            className="w-full h-48"
            role="img"
            aria-label={isAr ? 'مقطع داخلي يوضح الإجهادات وخروج الهيدروجين داخل اللحام' : 'Internal weld cross section showing residual stress and hydrogen diffusion'}
          >
            <defs>
              <radialGradient id="pwhtHeatCoreGlow" cx="50%" cy="48%" r="46%">
                <stop
                  offset="0%"
                  stopColor={physics.isOverheatedAc1 ? '#ef4444' : '#f97316'}
                  stopOpacity={thermalGlowOpacity}
                />
                <stop
                  offset="55%"
                  stopColor={physics.isOverheatedAc1 ? '#dc2626' : '#f59e0b'}
                  stopOpacity={thermalGlowOpacity * 0.45}
                />
                <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Base Metal Left & Right */}
            <rect
              x="24"
              y="62"
              width="592"
              height="108"
              rx="6"
              fill="#1e293b"
              stroke={selectedZone === 'base_metal' ? '#fbbf24' : '#475569'}
              strokeWidth={selectedZone === 'base_metal' ? 2.5 : 1.2}
            />

            {/* Sub-critical FGHAZ bands */}
            <polygon
              points="160,62 215,62 252,170 198,170"
              fill="#334155"
              stroke={selectedZone === 'fghaz_subcritical' ? '#fbbf24' : '#64748b'}
              strokeWidth={selectedZone === 'fghaz_subcritical' ? 2.4 : 1}
            />
            <polygon
              points="425,62 480,62 442,170 388,170"
              fill="#334155"
              stroke={selectedZone === 'fghaz_subcritical' ? '#fbbf24' : '#64748b'}
              strokeWidth={selectedZone === 'fghaz_subcritical' ? 2.4 : 1}
            />

            {/* Critical CGHAZ & Fusion Line bands */}
            <polygon
              points="215,62 250,62 284,170 252,170"
              fill={physics.latticeState === 'RE_AUSTENITE_DANGER' ? '#7f1d1d' : physics.latticeState === 'TEMPERED_BCC' ? '#064e3b' : '#78350f'}
              fillOpacity="0.82"
              stroke={selectedZone === 'fusion_cghaz' ? '#fbbf24' : '#f59e0b'}
              strokeWidth={selectedZone === 'fusion_cghaz' ? 2.6 : 1.2}
            />
            <polygon
              points="390,62 425,62 388,170 356,170"
              fill={physics.latticeState === 'RE_AUSTENITE_DANGER' ? '#7f1d1d' : physics.latticeState === 'TEMPERED_BCC' ? '#064e3b' : '#78350f'}
              fillOpacity="0.82"
              stroke={selectedZone === 'fusion_cghaz' ? '#fbbf24' : '#f59e0b'}
              strokeWidth={selectedZone === 'fusion_cghaz' ? 2.6 : 1.2}
            />

            {/* Weld Metal V-Groove */}
            <path
              d="M 250 62 Q 320 40 390 62 L 356 170 Q 320 179 284 170 Z"
              fill="#0f172a"
              stroke={selectedZone === 'weld_metal' ? '#fbbf24' : '#38bdf8'}
              strokeWidth={selectedZone === 'weld_metal' ? 2.8 : 1.5}
            />

            {/* Live Thermal Heat Glow Overlay */}
            <rect x="24" y="42" width="592" height="140" fill="url(#pwhtHeatCoreGlow)" className="sim-pulse-glow" />

            {/* Residual Tensile Stress Arrows (shrink as stress relaxes!) */}
            <g opacity={physics.currentStressMpa > 75 ? 0.95 : 0.45}>
              {/* Left pull arrow */}
              <line
                x1={305}
                y1={115}
                x2={305 - stressArrowLen}
                y2={115}
                stroke={physics.currentStressMpa > 200 ? '#f43f5e' : '#34d399'}
                strokeWidth="3"
                className="sim-smooth-geom"
              />
              <polygon
                points={`${305 - stressArrowLen - 7},115 ${305 - stressArrowLen + 2},110 ${305 - stressArrowLen + 2},120`}
                fill={physics.currentStressMpa > 200 ? '#f43f5e' : '#34d399'}
              />
              {/* Right pull arrow */}
              <line
                x1={335}
                y1={115}
                x2={335 + stressArrowLen}
                y2={115}
                stroke={physics.currentStressMpa > 200 ? '#f43f5e' : '#34d399'}
                strokeWidth="3"
                className="sim-smooth-geom"
              />
              <polygon
                points={`${335 + stressArrowLen + 7},115 ${335 + stressArrowLen - 2},110 ${335 + stressArrowLen - 2},120`}
                fill={physics.currentStressMpa > 200 ? '#f43f5e' : '#34d399'}
              />
            </g>

            {/* Diffusible Hydrogen Escape Particles (visible during preheat & ramp) */}
            {liveTempC >= 100 && physics.hydrogenEscapedPct < 96 && (
              <g>
                {[275, 305, 335, 365].map((hx, idx) => (
                  <g key={hx} className="sim-drift-float" style={{ animationDelay: `${idx * 0.35}s` }}>
                    <line
                      x1={hx}
                      y1={64}
                      x2={hx}
                      y2={30 - (idx % 2) * 8}
                      stroke="#38bdf8"
                      strokeWidth="1.6"
                      className="sim-dash-flow-fast"
                    />
                    <circle cx={hx} cy={22 - (idx % 2) * 6} r="4.5" fill="#0ea5e9" className="sim-pulse-glow" />
                    <text x={hx} y={14 - (idx % 2) * 6} fill="#bae6fd" fontSize="8" textAnchor="middle" fontWeight="bold">
                      H₂
                    </text>
                  </g>
                ))}
              </g>
            )}

            {/* Clear Labels */}
            <text x="92" y="120" fill="#cbd5e1" fontSize="11" textAnchor="middle" fontWeight="bold">BM</text>
            <text x="195" y="120" fill="#94a3b8" fontSize="10" textAnchor="middle">FGHAZ</text>
            <text x="247" y="145" fill="#fde68a" fontSize="9.5" textAnchor="middle" fontWeight="bold">CGHAZ</text>
            <text x="320" y="96" fill="#e0f2fe" fontSize="11" textAnchor="middle" fontWeight="bold">WM</text>
            <text x="320" y="138" fill={physics.currentStressMpa > 200 ? '#fda4af' : '#6ee7b7'} fontSize="10" textAnchor="middle" fontWeight="bold">
              {physics.currentStressMpa} MPa
            </text>
            <text x="394" y="145" fill="#fde68a" fontSize="9.5" textAnchor="middle" fontWeight="bold">CGHAZ</text>
            <text x="446" y="120" fill="#94a3b8" fontSize="10" textAnchor="middle">FGHAZ</text>
            <text x="548" y="120" fill="#cbd5e1" fontSize="11" textAnchor="middle" fontWeight="bold">BM</text>

            {/* Bottom Heated Band vs Soak Band indicator */}
            <line x1="158" y1="186" x2="482" y2="186" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="320" y="199" fill="#fcd34d" fontSize="9.5" textAnchor="middle">
              Soak Band (W_sb) inside Heated Band (W_hb)
            </text>
          </svg>
        </div>

        {/* Right: Microscopic Grain & Crystal Lattice State */}
        <div className="lg:col-span-5 rounded-xl border border-slate-700/70 bg-[#050817] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>{isAr ? 'البنية المجهرية في CGHAZ' : 'CGHAZ Grain Microstructure'}</span>
            </span>
            <span className="text-emerald-300 font-bold tabular-nums">
              {physics.currentHardnessHv} HV
            </span>
          </div>

          <svg
            viewBox="0 0 280 140"
            className="w-full h-36"
            role="img"
            aria-label={isAr ? 'تمثيل مجهري لتحول المارتنسيت والكربيدات داخل اللحام' : 'Microscopic grain illustration of martensite tempering and carbide precipitation'}
          >
            <rect x="8" y="8" width="264" height="124" rx="10" fill="#0b1124" stroke="#1e293b" />
            {/* Grain boundaries */}
            <path d="M 10 68 Q 85 52 140 72 T 270 64" fill="none" stroke="#334155" strokeWidth="1.5" />
            <path d="M 110 10 Q 130 68 95 130" fill="none" stroke="#334155" strokeWidth="1.5" />
            <path d="M 195 10 Q 178 72 210 130" fill="none" stroke="#334155" strokeWidth="1.5" />

            {physics.latticeState === 'BCT_MARTENSITE' && (
              <g stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" className="sim-pulse-glow">
                <line x1="32" y1="24" x2="72" y2="54" />
                <line x1="55" y1="20" x2="36" y2="58" />
                <line x1="130" y1="22" x2="178" y2="52" />
                <line x1="168" y1="22" x2="138" y2="58" />
                <line x1="218" y1="24" x2="254" y2="56" />
                <line x1="42" y1="86" x2="88" y2="116" />
                <line x1="125" y1="84" x2="172" y2="118" />
                <line x1="215" y1="82" x2="252" y2="118" />
              </g>
            )}

            {physics.latticeState === 'TRANSITION_CARBIDES' && (
              <g>
                <g stroke="#fbbf24" strokeWidth="1.7" className="sim-dash-flow">
                  <line x1="36" y1="28" x2="74" y2="52" />
                  <line x1="132" y1="26" x2="174" y2="54" />
                  <line x1="46" y1="88" x2="84" y2="112" />
                  <line x1="132" y1="88" x2="170" y2="114" />
                </g>
                {[48, 86, 148, 168, 224, 242, 62, 152, 226].map((cx, idx) => (
                  <circle key={idx} cx={cx} cy={idx < 6 ? 38 + (idx % 3) * 8 : 102 + (idx % 2) * 10} r="2.8" fill="#f59e0b" className="sim-pulse-glow" />
                ))}
              </g>
            )}

            {physics.latticeState === 'TEMPERED_BCC' && (
              <g>
                {[38, 62, 86, 130, 154, 174, 218, 242, 44, 74, 138, 166, 222, 248].map((cx, idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={idx < 8 ? 30 + (idx % 3) * 11 : 90 + (idx % 3) * 12}
                    r="3.4"
                    fill="#34d399"
                    stroke="#065f46"
                    strokeWidth="0.9"
                    className="sim-pulse-glow"
                    style={{ animationDelay: `${(idx % 5) * 0.25}s` }}
                  />
                ))}
              </g>
            )}

            {physics.latticeState === 'RE_AUSTENITE_DANGER' && (
              <g>
                <circle cx="95" cy="68" r="18" fill="#ef4444" fillOpacity="0.35" stroke="#f87171" strokeWidth="2" />
                <circle cx="182" cy="70" r="22" fill="#ef4444" fillOpacity="0.35" stroke="#f87171" strokeWidth="2" />
                <text x="140" y="122" fill="#fca5a5" fontSize="10" textAnchor="middle" fontWeight="bold">
                  Ac1 EXCEEDED — NEW AUSTENITE!
                </text>
              </g>
            )}
          </svg>

          <div className="mt-1.5 text-[11px] font-bold text-center text-sky-200">
            {isAr ? physics.microstructureAr : physics.microstructureEn}
          </div>
        </div>
      </div>

      {/* 4 Live Internal Weld Gauges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>
            {isAr ? 'الإجهاد المتبقي باللحام' : 'Weld Residual Stress'}
          </div>
          <div className="font-mono font-black text-sm text-amber-400 mt-0.5 tabular-nums">
            {physics.currentStressMpa} MPa
          </div>
          <div className="text-[10px] font-mono text-emerald-400 tabular-nums">
            {isAr ? `أُزيل ${physics.stressRelievedPct}%` : `${physics.stressRelievedPct}% relieved`}
          </div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>
            {isAr ? 'صلادة HAZ الحية' : 'Live HAZ Hardness'}
          </div>
          <div className={`font-mono font-black text-sm mt-0.5 tabular-nums ${naceSafe ? 'text-emerald-400' : 'text-rose-400'}`}>
            {physics.currentHardnessHv} HV ({physics.currentHardnessHbw} HBW)
          </div>
          <div className={`text-[10px] flex items-center gap-1 ${naceSafe ? 'text-emerald-400' : 'text-rose-400'}`}>
            {naceSafe ? <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" /> : <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />}
            <span>{naceSafe ? (isAr ? '≤248 HV مطابق NACE' : '≤248 HV NACE OK') : (isAr ? 'مرتفعة >248 HV' : 'Hard >248 HV')}</span>
          </div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>
            {isAr ? 'الهيدروجين المحبوس [H]' : 'Diffusible Hydrogen [H]'}
          </div>
          <div className="font-mono font-black text-sm text-sky-400 mt-0.5 tabular-nums">
            {physics.remainingHydrogenPpm} ppm
          </div>
          <div className="text-[10px] font-mono text-sky-300 tabular-nums">
            {isAr ? `طُرد ${physics.hydrogenEscapedPct}%` : `${physics.hydrogenEscapedPct}% outgassed`}
          </div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>
            {isAr ? 'حد خضوع المعدن σ_y(T)' : 'Yield Strength σ_y(T)'}
          </div>
          <div className="font-mono font-black text-sm text-purple-400 mt-0.5 tabular-nums">
            {physics.yieldStrengthAtTempMpa} MPa
          </div>
          <div className={`text-[10px] ${mutedText}`}>
            {isAr ? 'يفسّر آلية الزحف وتفريغ الشد' : 'Drives creep relaxation'}
          </div>
        </div>
      </div>

      {/* Detailed Stage + Selected Zone Explanation */}
      <div
        data-testid="pwht-zone-explanation-box"
        className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
          physics.isOverheatedAc1
            ? isLight
              ? 'border-rose-400 bg-rose-50 text-rose-900'
              : 'border-rose-500/50 bg-rose-500/10 text-rose-200'
            : isLight
              ? 'border-sky-300 bg-sky-50 text-slate-900'
              : 'border-sky-500/35 bg-sky-500/10 text-slate-100'
        }`}
      >
        <div className="flex items-center gap-2 font-black">
          {physics.isOverheatedAc1 ? (
            <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
          ) : (
            <Flame className="w-4 h-4 text-amber-500 shrink-0" aria-hidden="true" />
          )}
          <span>{isAr ? physics.stageSummaryAr : physics.stageSummaryEn}</span>
        </div>
        <p className={`leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
          {isAr ? zoneNarrative.ar : zoneNarrative.en}
        </p>
      </div>
    </div>
  );
};
