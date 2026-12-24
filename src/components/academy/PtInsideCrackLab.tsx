import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Droplets,
  Eye,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { Language } from '../../types';

export type PtFocusZoneId =
  | 'meniscus_capillary'
  | 'excess_wash'
  | 'developer_bleed'
  | 'temp_chemistry';

export type PtSystemKind =
  | 'type1_fluorescent_method_d'
  | 'type1_water_method_a'
  | 'type2_visible_solvent_c';

export interface PtInsideCrackInput {
  language: Language;
  systemType: PtSystemKind;
  alloyGroup: 'carbon_steel' | 'austenitic_ss_nickel';
  flawWidthUm: number; // 0.5..20 µm
  contactAngleDeg: number; // 0..60°
  surfaceTensionMnM: number; // 20..45 mN/m
  viscosityCst: number; // 5..40 cSt
  surfaceTempC: number; // 5..65°C
  dwellTimeMin: number; // 3..35 min
  halogenSulfurPpm: number; // 10..600 ppm
  lightLevel: number; // uW/cm2 or Lux
  overWashSimulated?: boolean;
  cycleProgress01: number; // 0..1 across PT workflow
  isLight?: boolean;
}

export interface PtInternalPhysicsState {
  stageId: 'preclean' | 'capillary_infiltration' | 'excess_removal' | 'developer_bleed_eval';
  stageTitleAr: string;
  stageTitleEn: string;
  stageSummaryAr: string;
  stageSummaryEn: string;
  capillaryPressureKpa: number;
  recommendedDwellMin: number;
  infiltrationDepthPct: number;
  bleedOutRadiusPct: number;
  tempCompliant: boolean;
  halogenCompliant: boolean;
  wettingCompliant: boolean;
  dwellCompliant: boolean;
  isFluorescent: boolean;
  washFailureHazard: boolean;
}

export function computeInsideCrackPenetrantState({
  systemType,
  alloyGroup,
  flawWidthUm,
  contactAngleDeg,
  surfaceTensionMnM,
  viscosityCst,
  surfaceTempC,
  dwellTimeMin,
  halogenSulfurPpm,
  overWashSimulated = false,
  cycleProgress01,
}: Omit<PtInsideCrackInput, 'language' | 'lightLevel' | 'isLight'>): PtInternalPhysicsState {
  const t = Math.max(0, Math.min(1, cycleProgress01));
  const isFluorescent = systemType !== 'type2_visible_solvent_c';

  const rMeters = (Math.max(0.5, flawWidthUm) / 2) * 1e-6;
  const gammaNm = surfaceTensionMnM * 1e-3;
  const thetaRad = (contactAngleDeg * Math.PI) / 180;
  const pressurePa = (2 * gammaNm * Math.cos(thetaRad)) / rMeters;
  const capillaryPressureKpa = Number((pressurePa / 1000).toFixed(1));

  // Washburn speed score -> longer dwell required for very narrow cracks or cold/viscous fluids
  const tempViscosityPenalty = surfaceTempC < 10 ? 0.55 : surfaceTempC > 52 ? 0.85 : 1.0;
  const speedScore = Math.max(
    0.15,
    ((flawWidthUm * (surfaceTensionMnM / 30) * Math.cos(thetaRad)) / (viscosityCst / 10)) *
      tempViscosityPenalty
  );
  const recommendedDwellMin = Math.max(8, Math.min(45, Math.round(50 / speedScore)));

  const tempCompliant = surfaceTempC >= 10 && surfaceTempC <= 52;
  const halogenCompliant = alloyGroup !== 'austenitic_ss_nickel' || halogenSulfurPpm <= 250;
  const wettingCompliant = contactAngleDeg < 45 && surfaceTensionMnM >= 25;
  const dwellCompliant = dwellTimeMin >= Math.min(recommendedDwellMin, 15);
  const washFailureHazard = overWashSimulated && t >= 0.45;

  // How deeply penetrant has wicked into the crack
  const maxReach = wettingCompliant && dwellCompliant ? 100 : Math.max(28, Math.round((dwellTimeMin / recommendedDwellMin) * 75));
  const rawFill =
    t < 0.14
      ? 0
      : t < 0.48
        ? ((t - 0.14) / 0.34) * maxReach
        : washFailureHazard
          ? Math.max(8, maxReach * 0.15)
          : maxReach;
  const infiltrationDepthPct = Math.round(Math.min(100, rawFill));

  // Reverse capillary bleed-out once developer is applied (t >= 0.68)
  const bleedOutRadiusPct =
    t < 0.68 || washFailureHazard
      ? 0
      : Math.round(Math.min(100, ((t - 0.68) / 0.32) * (infiltrationDepthPct * 0.96)));

  let stageId: PtInternalPhysicsState['stageId'] = 'preclean';
  let stageTitleAr = '١. التنظيف الأولي وإزالة الملوثات (Pre-Clean)';
  let stageTitleEn = '1. Pre-Cleaning & Surface Preparation';
  let stageSummaryAr =
    'إزالة الشحوم والطلاء والأكاسيد تفتح فوهة الشق السطحي؛ بدون سطح نظيف تمنع الزيوت تبلل الجدران (θ > 45°) ويفشل السائل في الدخول.';
  let stageSummaryEn =
    'Degreasing clears oil and scale from crack mouths; contaminated walls push contact angle θ > 45° and block capillary draw.';

  if (t >= 0.15 && t < 0.48) {
    stageId = 'capillary_infiltration';
    stageTitleAr = '٢. التغلغل الشعري داخل الشق (Dwell Time)';
    stageTitleEn = '2. Capillary Infiltration Inside Crack (Dwell)';
    stageSummaryAr = `يسحب الضغط الشعري (ΔP = ${capillaryPressureKpa} kPa) السائل إلى أعماق الشق تلقائياً دون أي ضغط خارجي؛ يتطلب شق ${flawWidthUm} µm زمن مكوث كافياً للوصول للقاع.`;
    stageSummaryEn = `Young-Laplace capillary suction (ΔP = ${capillaryPressureKpa} kPa) draws penetrant deep into the ${flawWidthUm} µm fissure against gravity during dwell.`;
  } else if (t >= 0.48 && t < 0.68) {
    stageId = 'excess_removal';
    stageTitleAr = washFailureHazard
      ? '٣. خطأ كارثي: الغسيل الجائر أفرغ الشق (False Negative)!'
      : '٣. إزالة السائل الفائض مع إبقاء الصبغة محبوسة بالداخل';
    stageTitleEn = washFailureHazard
      ? '3. OVER-WASH HAZARD: Penetrant Flushed Out!'
      : '3. Controlled Excess Removal (Keeping Crack Loaded)';
    stageSummaryAr = washFailureHazard
      ? 'رش المذيب مباشرة أو ضخ ماء عالي الضغط داخل الشق غسل السائل النافذ المختبئ بداخله — سيبدو السطح سليماً كذباً!'
      : 'المسح اللطيف بقطعة مبللة بالمذيب (أو الماء المضبوط) يزيل الفائض السطحي فقط بينما يبقى السائل محبوساً داخل تجويف الشق.';
    stageSummaryEn = washFailureHazard
      ? 'Direct solvent spraying washes penetrant right out of the crack cavity, hiding real discontinuities!'
      : 'Controlled wiping leaves surface clean while penetrant remains locked inside the discontinuity cavity.';
  } else if (t >= 0.68) {
    stageId = 'developer_bleed_eval';
    stageTitleAr = washFailureHazard
      ? '٤. لا يوجد نزف لوني بسبب الغسيل الجائر!'
      : '٤. السحب العكسي بالمظهر وتضخيم الدلالة تحت الإضاءة';
    stageTitleEn = washFailureHazard
      ? '4. No Bleed-Out Visible (Masked by Over-Wash!)'
      : '4. Developer Reverse Capillary Bleed-Out & Evaluation';
    stageSummaryAr = washFailureHazard
      ? 'طبقة المظهر البيضاء جافة لأن الشق فُرّغ أثناء التنظيف — يجب إعادة الفحص بالكامل!'
      : isFluorescent
        ? 'تمتص مسام المظهر الدقيقة السائل بالخاصية الشعرية العكسية فينتشر أفقياً ويتوهج بوضوح تحت أشعة UV-A (≥1000 µW/cm²).'
        : 'تمتص طبقة المظهر البيضاء السائل للخارج بالخاصية الشعرية العكسية وتضخّم الشق المجهري لخط أحمر واضح تحت الضوء الأبيض (≥1076 Lux).';
    stageSummaryEn = washFailureHazard
      ? 'White developer reveals nothing because penetrant was washed out of the flaw!'
      : 'Fine white developer pores exert reverse capillary pull, wicking dye outward to magnify micro-fissures into bright visible/UV-A bleed-out.';
  }

  return {
    stageId,
    stageTitleAr,
    stageTitleEn,
    stageSummaryAr,
    stageSummaryEn,
    capillaryPressureKpa,
    recommendedDwellMin,
    infiltrationDepthPct,
    bleedOutRadiusPct,
    tempCompliant,
    halogenCompliant,
    wettingCompliant,
    dwellCompliant,
    isFluorescent,
    washFailureHazard,
  };
}

const PT_ZONES: {
  id: PtFocusZoneId;
  labelAr: string;
  labelEn: string;
  tag: string;
}[] = [
  { id: 'meniscus_capillary', labelAr: 'الضغط الشعري والترطيب θ', labelEn: 'Meniscus & Capillary ΔP', tag: 'ΔP' },
  { id: 'excess_wash', labelAr: 'فخ إزالة الزائد', labelEn: 'Over-Wash Trap', tag: 'Method' },
  { id: 'developer_bleed', labelAr: 'السحب العكسي بالمظهر', labelEn: 'Developer Bleed-Out', tag: 'Bleed' },
  { id: 'temp_chemistry', labelAr: 'الحرارة والهالوجينات SS', labelEn: 'Temp & Halogens', tag: '°C/ppm' },
];

export const PtInsideCrackInspectorPanel: React.FC<PtInsideCrackInput> = ({
  language,
  systemType,
  alloyGroup,
  flawWidthUm,
  contactAngleDeg,
  surfaceTensionMnM,
  viscosityCst,
  surfaceTempC,
  dwellTimeMin,
  halogenSulfurPpm,
  lightLevel,
  overWashSimulated = false,
  cycleProgress01,
  isLight = false,
}) => {
  const isAr = language === 'ar';
  const [selectedZone, setSelectedZone] = useState<PtFocusZoneId>('meniscus_capillary');

  const physics = useMemo(
    () =>
      computeInsideCrackPenetrantState({
        systemType,
        alloyGroup,
        flawWidthUm,
        contactAngleDeg,
        surfaceTensionMnM,
        viscosityCst,
        surfaceTempC,
        dwellTimeMin,
        halogenSulfurPpm,
        overWashSimulated,
        cycleProgress01,
      }),
    [
      systemType,
      alloyGroup,
      flawWidthUm,
      contactAngleDeg,
      surfaceTensionMnM,
      viscosityCst,
      surfaceTempC,
      dwellTimeMin,
      halogenSulfurPpm,
      overWashSimulated,
      cycleProgress01,
    ]
  );

  const zoneExplanation = useMemo(() => {
    switch (selectedZone) {
      case 'meniscus_capillary':
        return {
          ar: `في شق بعرض ${flawWidthUm} µm وبزاوية تلامس θ = ${contactAngleDeg}°، يتولد ضغط سحب شعري ΔP = ${physics.capillaryPressureKpa} kPa. كلما صغر عرض الشق وزاد الترطيب (θ قريبة من 0°)، ارتفع الضغط، لكن زيادة اللزوجة (${viscosityCst} cSt) تبطئ التدفق وتتطلب مكوثاً أطول (~${physics.recommendedDwellMin} min).`,
          en: `Inside a ${flawWidthUm} µm crack at contact angle θ = ${contactAngleDeg}°, Young-Laplace suction generates ΔP = ${physics.capillaryPressureKpa} kPa. Tighter cracks and low θ increase pressure, while higher viscosity (${viscosityCst} cSt) demands longer dwell (~${physics.recommendedDwellMin} min).`,
        };
      case 'excess_wash':
        return {
          ar: physics.washFailureHazard
            ? 'تنبيه فشل: تم رصد إزالة جائرة (رش مذيب مباشرة أو ضغط ماء مرتفع) مما أخرج السائل النافذ من الشق! في Method C امسح بقطعة جافة ثم مبللة بالمذيب برفق دون رش مباشر أبداً.'
            : 'القاعدة الذهبية لإزالة الفائض: امسح بقطعة قماش نظيفة خالية من الوبر أولاً، ثم مرر قطعة مبللة بخفة بالمذيب (Method C) أو غسيل ماء بزاوية مائلة ≤40 psi (Method A) لتنظيف السطح دون سلب الصبغة من قاع الشق.',
          en: physics.washFailureHazard
            ? 'FAILURE ALERT: Over-washing flushed dye from inside the discontinuity! Never spray solvent directly on parts during Method C removal.'
            : 'Controlled Removal Rule: Wipe dry with lint-free cloth first, then use solvent-dampened wipe (Method C) or low-pressure angled spray (Method A) so trapped penetrant stays inside the crack.',
        };
      case 'developer_bleed':
        return {
          ar: `مسحوق المظهر الأبيض (Form a / d) يحتوي مساماً أدق من الشق نفسه، فينشئ خاصية شعرية عكسية تسحب ${physics.bleedOutRadiusPct}% من السائل نحو السطح وتفرشه أفقياً. يُقاس البعد النهائي للبقعة المنزوفة (Bleed-out) وليس عرض الشق الأصلي تحت إضاءة ${
            physics.isFluorescent ? `UV-A (${lightLevel} µW/cm²)` : `بيضاء (${lightLevel} Lux)`
          }.`,
          en: `Developer particles form micro-pores tighter than the crack, generating reverse capillary pull (${physics.bleedOutRadiusPct}% bleed-out growth) that laterally magnifies hairline cracks for ${
            physics.isFluorescent ? `UV-A (${lightLevel} µW/cm²)` : `white light (${lightLevel} Lux)`
          } evaluation.`,
        };
      case 'temp_chemistry':
        return {
          ar: `${
            physics.tempCompliant
              ? `حرارة السطح (${surfaceTempC}°C) ضمن النطاق المعياري 10–52°C.`
              : `خروج عن حرارة ASME (${surfaceTempC}°C): تحت 10°C يتجمد/يثقل السائل، وفوق 52°C يتبخر المذيب بسرعة!`
          } ${
            alloyGroup === 'austenitic_ss_nickel'
              ? physics.halogenCompliant
                ? `نسبة الهالوجين والكبريت (${halogenSulfurPpm} ppm ≤ 250 ppm) آمنة للستانلس ستيل.`
                : `خطر تآكل إجهادي SCC على الستانلس ستيل الأوستنيتي: الهالوجين/الكبريت ${halogenSulfurPpm} ppm > 250 ppm!`
              : 'مواد الفولاذ الكربوني القياسية أقل حساسية للهالوجين مقارنة بسبائك النيكل والستانلس.'
          }`,
          en: `${
            physics.tempCompliant
              ? `Surface temperature (${surfaceTempC}°C) is within the standard ASME 10–52°C band.`
              : `Outside ASME 10–52°C temperature band (${surfaceTempC}°C): cold thickens viscosity; hot flashes volatile carriers!`
          } ${
            alloyGroup === 'austenitic_ss_nickel'
              ? physics.halogenCompliant
                ? `Halogen/Sulfur impurities (${halogenSulfurPpm} ppm ≤ 250 ppm) safe for Austenitic SS/Nickel.`
                : `SCC HAZARD on Austenitic SS/Ni: Halogens/Sulfur at ${halogenSulfurPpm} ppm exceed 250 ppm cap!`
              : ''
          }`,
        };
    }
  }, [
    selectedZone,
    flawWidthUm,
    contactAngleDeg,
    physics,
    viscosityCst,
    lightLevel,
    surfaceTempC,
    alloyGroup,
    halogenSulfurPpm,
  ]);

  const cardBg = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-[#0b102c] border-[#24306e] text-slate-100';
  const tileBg = isLight
    ? 'bg-slate-50 border-slate-200'
    : 'bg-[#0f163b] border-[#1f2b63]';
  const mutedText = isLight ? 'text-slate-600' : 'text-slate-400';

  const dyeColor = physics.isFluorescent ? '#a3e635' : '#f43f5e';
  const crackPixelDepth = Math.round((physics.infiltrationDepthPct / 100) * 86);
  const meniscusCurve = contactAngleDeg < 25 ? 8 : contactAngleDeg < 45 ? 3 : -4; // concave wetting vs flat/convex poor wetting

  return (
    <div
      data-testid="pt-inside-crack-panel"
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardBg}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/30 pb-3">
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5 text-purple-400 shrink-0" aria-hidden="true" />
          <div>
            <h5 className="text-sm sm:text-base font-black">
              {isAr
                ? 'ماذا يحدث داخل الشق السطحي أثناء فحص السوائل النافذة (PT)؟'
                : 'Inside the Surface Crack: Capillary Wetting, Excess Wash & Developer Bleed-Out'}
            </h5>
            <p className={`text-[11px] ${mutedText}`}>
              {isAr
                ? 'راقب تحدّب/تقعّر سطح السائل θ، صعود الضغط الشعري ΔP، واستخلاص الصبغة بالمظهر الأبيض.'
                : 'Inspect wetting meniscus angle θ, Young-Laplace suction ΔP, washout risk, and reverse capillary developer bleed-out.'}
            </p>
          </div>
        </div>

        <span
          data-testid="pt-stage-badge"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
            physics.washFailureHazard || !physics.halogenCompliant || !physics.tempCompliant
              ? isLight
                ? 'border-rose-400 bg-rose-50 text-rose-800'
                : 'border-rose-500/60 bg-rose-500/15 text-rose-300'
              : physics.bleedOutRadiusPct > 25
                ? isLight
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : isLight
                  ? 'border-purple-400 bg-purple-50 text-purple-800'
                  : 'border-purple-500/50 bg-purple-500/15 text-purple-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{isAr ? physics.stageTitleAr : physics.stageTitleEn}</span>
        </span>
      </div>

      {/* Zone Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label={isAr ? 'مراحل ومناطق السائل النافذ' : 'PT Crack Physics Focus Zones'}>
        {PT_ZONES.map((z) => {
          const active = selectedZone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              data-testid={`pt-zone-btn-${z.id}`}
              onClick={() => setSelectedZone(z.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-between gap-1.5 ${
                active
                  ? 'bg-purple-500 text-white border-purple-400 font-black shadow-sm'
                  : isLight
                    ? 'bg-slate-100 border-slate-300 text-slate-700 hover:border-purple-400'
                    : 'bg-[#121942] border-[#263376] text-slate-200 hover:border-purple-400/70'
              }`}
            >
              <span className="truncate">{isAr ? z.labelAr : z.labelEn}</span>
              <span className="font-mono text-[10px] opacity-80">{z.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Cross-Section SVG: Inside Crack Capillary Meniscus vs Closed Void Contrast */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch" dir="ltr">
        {/* Left: Microscopic Cross-Section of Crack Cavity + Developer Layer */}
        <div className="lg:col-span-7 rounded-xl border border-slate-700/70 bg-[#050817] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
            <span>
              {isAr ? 'مقطع مجهري داخل الشق السطحي (Capillary Action & Bleed-Out)' : 'Microscopic Crack Cross-Section (Capillary Action & Bleed-Out)'}
            </span>
            <span className="text-purple-300 font-bold tabular-nums">
              ΔP: {physics.capillaryPressureKpa} kPa · Fill: {physics.infiltrationDepthPct}%
            </span>
          </div>

          <svg
            viewBox="0 0 640 210"
            className="w-full h-48"
            role="img"
            aria-label={isAr ? 'رسم مجهري لتغلغل السائل النافذ داخل الشق وخروجه في المظهر' : 'Microscopic cross-section of penetrant entering a surface crack and bleeding into developer'}
          >
            {/* Metal Substrate */}
            <rect x="34" y="76" width="572" height="114" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="1.6" />

            {/* Subsurface Closed Void (to teach PT limitation!) */}
            <ellipse cx="495" cy="138" rx="22" ry="12" fill="#020617" stroke="#64748b" strokeDasharray="3 2" strokeWidth="1.5" />
            <text x="495" y="164" fill="#94a3b8" fontSize="9" textAnchor="middle">
              Closed Subsurface Void (Unseen by PT!)
            </text>

            {/* Surface-Breaking Crack Walls (Width scales visually with flawWidthUm) */}
            {(() => {
              const halfW = 14 + Math.min(24, flawWidthUm * 1.1);
              const xL = 240 - halfW;
              const xR = 240 + halfW;
              return (
                <>
                  {/* Developer White Coat visible in final stage */}
                  {physics.stageId === 'developer_bleed_eval' && (
                    <rect x="44" y="62" width="380" height="14" rx="3" fill="#f8fafc" fillOpacity="0.92" stroke="#cbd5e1" />
                  )}

                  {/* Excess Penetrant Layer on top surface during Dwell stage ONLY */}
                  {physics.stageId === 'capillary_infiltration' && (
                    <rect x="54" y="68" width="360" height="8" rx="2" fill={dyeColor} fillOpacity="0.8" />
                  )}

                  {/* Crack Hollow Cavity */}
                  <polygon
                    points={`${xL},76 ${xR},76 ${240 + 6},168 ${240 - 6},168`}
                    fill="#020617"
                    stroke="#94a3b8"
                    strokeWidth="1.4"
                  />

                  {/* Penetrant Liquid Filling Inside Crack + Concave/Convex Meniscus */}
                  {crackPixelDepth > 4 && (
                    <path
                      d={`M ${xL + 2} 76 Q 240 ${76 + meniscusCurve} ${xR - 2} 76 L ${240 + 5} ${76 + crackPixelDepth} L ${240 - 5} ${76 + crackPixelDepth} Z`}
                      fill={dyeColor}
                      fillOpacity="0.88"
                      className="sim-smooth-geom"
                    />
                  )}

                  {/* Reverse Capillary Bleed-Out Halo growing inside white Developer */}
                  {physics.bleedOutRadiusPct > 5 && (
                    <>
                      <ellipse
                        cx="240"
                        cy="68"
                        rx={halfW + (physics.bleedOutRadiusPct / 100) * 52}
                        ry={6 + (physics.bleedOutRadiusPct / 100) * 12}
                        fill={dyeColor}
                        fillOpacity="0.85"
                        stroke={physics.isFluorescent ? '#ecfccb' : '#ffe4e6'}
                        strokeWidth="1.5"
                        className="sim-pulse-glow sim-smooth-geom"
                      />
                      {/* Upward reverse capillary arrows */}
                      <line x1="240" y1="98" x2="240" y2="54" stroke="#ffffff" strokeWidth="1.6" className="sim-dash-flow-fast" />
                      <polygon points="240,50 236,57 244,57" fill="#ffffff" className="sim-drift-float" />
                    </>
                  )}

                  {/* Overwash Splash Visual Warning */}
                  {physics.washFailureHazard && (
                    <text x="240" y="45" fill="#fda4af" fontSize="10.5" textAnchor="middle" fontWeight="bold">
                      OVER-WASHED — PENETRANT FLUSHED OUT!
                    </text>
                  )}
                </>
              );
            })()}

            <text x="240" y="202" fill="#cbd5e1" fontSize="9.5" textAnchor="middle">
              Crack Width: {flawWidthUm} µm · Wetting Angle θ: {contactAngleDeg}° · Surface: {surfaceTempC}°C
            </text>
          </svg>
        </div>

        {/* Right: Capillary Force & Wetting Meniscus Diagram */}
        <div className="lg:col-span-5 rounded-xl border border-slate-700/70 bg-[#050817] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-purple-400" aria-hidden="true" />
              <span>{isAr ? 'مقياس زاوية الترطيب θ' : 'Wetting Angle θ Meniscus'}</span>
            </span>
            <span className="text-amber-300 font-bold tabular-nums">θ = {contactAngleDeg}°</span>
          </div>

          <svg
            viewBox="0 0 280 145"
            className="w-full h-36"
            role="img"
            aria-label={isAr ? 'مقارنة زاوية تلامس السائل النافذ مع سطح المعدن' : 'Liquid droplet contact angle wetting indicator'}
          >
            <rect x="8" y="8" width="264" height="129" rx="10" fill="#0b1124" stroke="#1e293b" />
            {/* Steel flat baseline */}
            <rect x="28" y="102" width="224" height="16" rx="3" fill="#334155" />
            {/* Droplet shape reacts directly to contactAngleDeg */}
            {(() => {
              const heightDrop = 14 + (contactAngleDeg / 60) * 50;
              const spreadW = 86 - (contactAngleDeg / 60) * 42;
              return (
                <path
                  d={`M ${140 - spreadW} 102 Q 140 ${102 - heightDrop} ${140 + spreadW} 102 Z`}
                  fill={dyeColor}
                  fillOpacity="0.82"
                  stroke="#f8fafc"
                  strokeWidth="1.4"
                  className="sim-smooth-geom sim-pulse-glow"
                />
              );
            })()}
            <text
              x="140"
              y="32"
              fill={physics.wettingCompliant ? '#6ee7b7' : '#fda4af'}
              fontSize="10.5"
              textAnchor="middle"
              fontWeight="bold"
            >
              {physics.wettingCompliant
                ? 'Good Wetting (θ < 45°) — Strong Pull'
                : 'Poor Wetting (θ ≥ 45°) — Surface Dirty!'}
            </text>
          </svg>

          <div className="mt-1.5 text-[11px] font-bold text-center text-purple-200">
            {physics.isFluorescent
              ? isAr
                ? 'نظام فلوري Type I — فحص مظلم تحت UV-A 365 nm'
                : 'Type I Fluorescent — UV-A 365 nm Dark Booth'
              : isAr
                ? 'صبغة حمراء مرئية Type II — إضاءة بيضاء ≥1076 Lux'
                : 'Type II Visible Red Dye — White Light ≥1076 Lux'}
          </div>
        </div>
      </div>

      {/* 4 Live Physical Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'الضغط الشعري ΔP' : 'Capillary Pressure ΔP'}</div>
          <div className="font-mono font-black text-sm text-purple-400 mt-0.5 tabular-nums">
            {physics.capillaryPressureKpa} kPa
          </div>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? '2γ·cos(θ) / r' : 'Young-Laplace draw'}</div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'زمن المكوث (Dwell)' : 'Dwell Sufficiency'}</div>
          <div className={`font-mono font-black text-sm mt-0.5 tabular-nums ${physics.dwellCompliant ? 'text-emerald-400' : 'text-amber-400'}`}>
            {dwellTimeMin}m (Rec ≥{physics.recommendedDwellMin}m)
          </div>
          <div className={`text-[10px] flex items-center gap-1 ${physics.dwellCompliant ? 'text-emerald-400' : 'text-amber-400'}`}>
            {physics.dwellCompliant ? <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" /> : <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />}
            <span>{isAr ? `تغلغل ${physics.infiltrationDepthPct}%` : `${physics.infiltrationDepthPct}% depth filled`}</span>
          </div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'تضخيم المظهر (Bleed)' : 'Developer Bleed-Out'}</div>
          <div className="font-mono font-black text-sm text-sky-400 mt-0.5 tabular-nums">
            {physics.bleedOutRadiusPct}%
          </div>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'خاصية شعرية عكسية' : 'Reverse capillary lift'}</div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'الحرارة والكيمياء (SS)' : 'Temp & Alloy Purity'}</div>
          <div className={`font-mono font-black text-sm mt-0.5 tabular-nums ${physics.tempCompliant && physics.halogenCompliant ? 'text-emerald-400' : 'text-rose-400'}`}>
            {surfaceTempC}°C · {halogenSulfurPpm} ppm
          </div>
          <div className={`text-[10px] flex items-center gap-1 ${physics.tempCompliant && physics.halogenCompliant ? 'text-emerald-400' : 'text-rose-400'}`}>
            {physics.tempCompliant && physics.halogenCompliant ? <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" /> : <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />}
            <span>{physics.tempCompliant && physics.halogenCompliant ? (isAr ? 'ضمن حدود ASME' : 'ASME Window OK') : (isAr ? 'تجاوز حرارة/هالوجين' : 'Out of Temp/ppm')}</span>
          </div>
        </div>
      </div>

      {/* Detailed Stage + Zone Narrative */}
      <div
        data-testid="pt-zone-explanation-box"
        className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
          physics.washFailureHazard || !physics.halogenCompliant || !physics.tempCompliant
            ? isLight
              ? 'border-rose-400 bg-rose-50 text-rose-900'
              : 'border-rose-500/50 bg-rose-500/10 text-rose-200'
            : isLight
              ? 'border-purple-300 bg-purple-50/70 text-slate-900'
              : 'border-purple-500/35 bg-purple-500/10 text-slate-100'
        }`}
      >
        <div className="flex items-center gap-2 font-black">
          {physics.washFailureHazard || !physics.halogenCompliant || !physics.tempCompliant ? (
            <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
          ) : (
            <Droplets className="w-4 h-4 text-purple-500 shrink-0" aria-hidden="true" />
          )}
          <span>{isAr ? physics.stageSummaryAr : physics.stageSummaryEn}</span>
        </div>
        <p className={`leading-relaxed ${isLight ? 'text-slate-700' : 'text-slate-200'}`}>
          {isAr ? zoneExplanation.ar : zoneExplanation.en}
        </p>
      </div>
    </div>
  );
};
