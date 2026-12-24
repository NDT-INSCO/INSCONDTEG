import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Magnet,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { Language } from '../../types';

export type MtFocusZoneId =
  | 'magnetic_domains'
  | 'flux_leakage'
  | 'skin_depth'
  | 'demagnetization';

export type MtModeKind = 'ac_yoke' | 'dc_yoke' | 'prod' | 'coil';

export interface MtInsidePartInput {
  language: Language;
  mode: MtModeKind;
  crackAngleDeg: number; // 0..90 relative to flux lines
  yokeSpacingMm: number; // 75..200
  yokeLiftKg: number;
  twoDirectionScan: boolean;
  residualGauss: number;
  uvaIntensityUwCm2: number;
  mediaKind?: 'wet_fluorescent' | 'dry_visible';
  cycleProgress01: number; // 0..1 across 4D inspection phases
  isLight?: boolean;
}

export interface MtInternalPhysicsState {
  stageId: 'unmagnetized' | 'magnetizing_flow' | 'particle_bridging' | 'orthogonal_demag';
  stageTitleAr: string;
  stageTitleEn: string;
  stageSummaryAr: string;
  stageSummaryEn: string;
  leakageEfficiencyPct: number;
  effectiveSkinDepthMm: number;
  reqLiftKg: number;
  liftPass: boolean;
  residualPass: boolean;
  fieldVectorAr: string;
  fieldVectorEn: string;
  domainAlignmentPct: number;
  particleBridgeOpacity: number;
  isSubsurfaceMode: boolean;
}

export function computeInsidePartMagneticState({
  mode,
  crackAngleDeg,
  yokeSpacingMm,
  yokeLiftKg,
  twoDirectionScan,
  residualGauss,
  cycleProgress01,
}: Omit<MtInsidePartInput, 'language' | 'uvaIntensityUwCm2' | 'mediaKind' | 'isLight'>): MtInternalPhysicsState {
  const t = Math.max(0, Math.min(1, cycleProgress01));
  const isSubsurfaceMode = mode === 'dc_yoke' || mode === 'prod';
  const effectiveSkinDepthMm = mode === 'ac_yoke' ? 1.5 : mode === 'coil' ? 3.8 : 6.0;
  const reqLiftKg = mode === 'dc_yoke' ? 18.1 : 4.5;
  const liftPass = mode === 'prod' || mode === 'coil' ? true : yokeLiftKg >= reqLiftKg;
  const residualPass = residualGauss <= 3.0;

  // Spacing attenuation beyond optimal 150 mm, plus sin(theta) intersection angle
  const spacingFactor = yokeSpacingMm <= 155 ? 1.0 : Math.max(0.62, 1 - (yokeSpacingMm - 155) / 140);
  const rawAngleSin = Math.abs(Math.sin((crackAngleDeg * Math.PI) / 180));
  // If 2-direction orthogonal pass is active during second half of cycle, effective minimum interception rises!
  const effectiveSin =
    twoDirectionScan && t >= 0.48
      ? Math.max(rawAngleSin, Math.abs(Math.cos((crackAngleDeg * Math.PI) / 180)))
      : rawAngleSin;
  const leakageEfficiencyPct = Math.round(effectiveSin * spacingFactor * 100);

  const fieldVectorAr =
    mode === 'prod'
      ? 'مجال دائري حول نقطتي التلامس (Circular Field)'
      : mode === 'coil'
        ? 'مجال طولي محوري عبر لفات الملف (Longitudinal Field)'
        : 'مجال طولي بين ساقي الحاضنة N–S (Longitudinal Yoke)';
  const fieldVectorEn =
    mode === 'prod'
      ? 'Circular field wrapping current path between Prods'
      : mode === 'coil'
        ? 'Axial longitudinal flux inside coil turns'
        : 'Longitudinal magnetic flux bridging N–S yoke poles';

  const domainAlignmentPct = t < 0.15 ? Math.round((t / 0.15) * 28) : t < 0.78 ? Math.round(72 + leakageEfficiencyPct * 0.28) : residualPass ? 12 : Math.min(82, Math.round(residualGauss * 9));
  const particleBridgeOpacity =
    t < 0.34 ? 0.08 : (leakageEfficiencyPct / 100) * Math.min(1, (t - 0.34) / 0.35);

  let stageId: MtInternalPhysicsState['stageId'] = 'unmagnetized';
  let stageTitleAr = '١. قبل المغنطة: نطاقات مغناطيسية عشوائية';
  let stageTitleEn = '1. Unmagnetized: Random Magnetic Domains';
  let stageSummaryAr =
    'داخل الفولاذ غير الممغنط تتبعثر النطاقات المغناطيسية (N→S) في اتجاهات متعاكسة فيلغي بعضها بعضاً، ولا يوجد أي تسرب فيض عند الشقوق.';
  let stageSummaryEn =
    'Inside unmagnetized steel, microscopic magnetic domains cancel each other out (net flux B ≈ 0), producing zero crack leakage.';

  if (t >= 0.16 && t < 0.42) {
    stageId = 'magnetizing_flow';
    stageTitleAr = '٢. تسليط الفيض ومحازاة النطاقات + تسرب الممانعة MFL';
    stageTitleEn = '2. Domain Alignment & Magnetic Flux Leakage (MFL)';
    stageSummaryAr =
      leakageEfficiencyPct < 35
        ? 'الفيض يسير موازياً لجدران الشق تقريباً فلا يُضطر للقفز فوقه؛ التسرب الموضعي ضعيف جداً وقد يختفي العيب!'
        : 'النطاقات تصطف مع الفيض؛ وعند تقاطع الشق المتعامد تفرض الفجوة الهوائية (ممانعة عالية) قفز الفيض للسطح مكونةً قطبين N و S.';
    stageSummaryEn =
      leakageEfficiencyPct < 35
        ? 'Flux flows nearly parallel to the crack walls without jumping to the air surface — MFL leakage is dangerously weak!'
        : 'Domains align with flux; an orthogonal crack cavity creates huge reluctance, forcing flux lines to bridge into the air as local N–S poles.';
  } else if (t >= 0.42 && t < 0.76) {
    stageId = 'particle_bridging';
    stageTitleAr = '٣. تراكم الجزيئات المغناطيسية وتكوين الجسر المرئي';
    stageTitleEn = '3. Particle Migration & Flux-Leakage Bridging';
    stageSummaryAr =
      mode === 'ac_yoke'
        ? 'اهتزاز التيار المتردد AC (قشرة سطحية ~1.5 mm) يحرّك الجزيئات بنشاط لتتراكم بسرعة فوق الأقطاب N–S كخط حاد ومضيء.'
        : 'التيار المستمر DC يخترق حتى ~6 mm تحت السطح لسحب الجزيئات نحو تسرب الفيض من العيوب تحت السطحية.';
    stageSummaryEn =
      mode === 'ac_yoke'
        ? '50/60 Hz AC skin effect (~1.5 mm) concentrates surface flux and vibrates particles for crisp N–S pole accumulation.'
        : 'DC / HWDC flux penetrates ~6 mm deep so subtle leakage fields trap particles above subsurface discontinuities.';
  } else if (t >= 0.76) {
    stageId = 'orthogonal_demag';
    stageTitleAr = residualPass
      ? '٤. المسح المتعامد 90° وإزالة المغنطة بنجاح (≤3 G)'
      : '٤. تحذير: مغنطة متبقية مرتفعة (>3 Gauss)!';
    stageTitleEn = residualPass
      ? '4. Orthogonal Scan & Successful Demagnetization (≤3 G)'
      : '4. Warning: High Residual Magnetism (>3 Gauss)!';
    stageSummaryAr = residualPass
      ? 'بعد تدوير الفحص 90° لالتقاط الشقوق العرضية والطولية، تُقلّل دورة AC التنازلية الفيض المتبقي دون 3 Gauss لتفادي انحراف قوس اللحام (Arc Blow).'
      : 'المجال المتبقي يتجاوز حد ±3 Gauss، ما يجذب برادة الحديد ويسبب انحراف القوس الكهربائي (Arc Blow) أثناء اللحام اللاحق!';
    stageSummaryEn = residualPass
      ? 'After 90° orthogonal re-scan, decaying AC field randomizes domains back below ±3 Gauss, preventing weld arc blow.'
      : 'Excessive residual magnetism (>3 Gauss) traps debris and deflects electric welding arcs (Arc Blow).';
  }

  return {
    stageId,
    stageTitleAr,
    stageTitleEn,
    stageSummaryAr,
    stageSummaryEn,
    leakageEfficiencyPct,
    effectiveSkinDepthMm,
    reqLiftKg,
    liftPass,
    residualPass,
    fieldVectorAr,
    fieldVectorEn,
    domainAlignmentPct,
    particleBridgeOpacity,
    isSubsurfaceMode,
  };
}

const MT_ZONES: {
  id: MtFocusZoneId;
  labelAr: string;
  labelEn: string;
  tag: string;
}[] = [
  { id: 'magnetic_domains', labelAr: 'النطاقات المغناطيسية N–S', labelEn: 'Magnetic Domains', tag: 'B=μH' },
  { id: 'flux_leakage', labelAr: 'تسرب الفيض وأقطاب الشق', labelEn: 'Flux Leakage MFL', tag: 'sin θ' },
  { id: 'skin_depth', labelAr: 'عمق القشرة AC مقابل DC', labelEn: 'AC Skin vs DC Depth', tag: 'mm' },
  { id: 'demagnetization', labelAr: 'إزالة المغنطة وArc Blow', labelEn: 'Demagnetization ≤3G', tag: 'Gauss' },
];

export const MtInsidePartInspectorPanel: React.FC<MtInsidePartInput> = ({
  language,
  mode,
  crackAngleDeg,
  yokeSpacingMm,
  yokeLiftKg,
  twoDirectionScan,
  residualGauss,
  uvaIntensityUwCm2,
  mediaKind = 'wet_fluorescent',
  cycleProgress01,
  isLight = false,
}) => {
  const isAr = language === 'ar';
  const [selectedZone, setSelectedZone] = useState<MtFocusZoneId>('flux_leakage');

  const physics = useMemo(
    () =>
      computeInsidePartMagneticState({
        mode,
        crackAngleDeg,
        yokeSpacingMm,
        yokeLiftKg,
        twoDirectionScan,
        residualGauss,
        cycleProgress01,
      }),
    [mode, crackAngleDeg, yokeSpacingMm, yokeLiftKg, twoDirectionScan, residualGauss, cycleProgress01]
  );

  const zoneExplanation = useMemo(() => {
    switch (selectedZone) {
      case 'magnetic_domains':
        return {
          ar: `داخل البنية الفريتية: تترتب النطاقات المغناطيسية بنسبة ${physics.domainAlignmentPct}% بمجرد تنشيط ${
            mode === 'prod' ? 'أقطاب التلامس Prods' : mode === 'coil' ? 'ملف المغنطة Coil' : 'حاضنة Yoke'
          } (${physics.fieldVectorAr}). الفولاذ الأوستنيتي المقاوم للصدأ (304/316) بنية FCC غير مغناطيسية فلا يستجيب لـ MT.`,
          en: `Inside ferromagnetic ferrite/pearlite grains: magnetic domains align to ${physics.domainAlignmentPct}% (${physics.fieldVectorEn}). Non-ferromagnetic FCC austenitic stainless steel (304/316) cannot be magnetized for MT.`,
        };
      case 'flux_leakage':
        return {
          ar: `زاوية تقاطع الشق (${crackAngleDeg}°) تعطي كفاءة تسرب فيض ${physics.leakageEfficiencyPct}% ${
            twoDirectionScan ? '(مع تعزيز المسح المتعامد 0°+90°)' : '(مسح أحادي الاتجاه فقط!)'
          }. عندما تعبر الخطوط فجوة هوائية، ترتفع الممانعة R = l/(μ₀A) آلاف المرات فيخرج الفيض للهواء على شكل قطبي N و S جاذبين للبودرة.`,
          en: `Crack intersection angle (${crackAngleDeg}°) yields ${physics.leakageEfficiencyPct}% MFL capture ${
            twoDirectionScan ? '(protected by 0°+90° orthogonal scan)' : '(single-axis pass risk!)'
          }. High air-gap reluctance pushes flux lines out into air, creating N/S dipole lips that trap iron particles.`,
        };
      case 'skin_depth':
        return {
          ar:
            mode === 'ac_yoke'
              ? `التيار المتردد AC: يحصر ظاهرة Skin Effect نحو 90% من الفيض في طبقة سطحية بعمق ~${physics.effectiveSkinDepthMm} mm، مع عزم رفع معياري ≥ ${physics.reqLiftKg} kg (10 lb)، ما يمنح أعلى حساسية لشروخ الكلال السطحية.`
              : `التيار المستمر/HWDC: يغوص المجال بعمق ~${physics.effectiveSkinDepthMm} mm داخل المعدن لكشف الشوائب ونقص الانصهار تحت السطح، ويتطلب لحاضنة DC قوة رفع ≥ 18.1 kg (40 lb).`,
          en:
            mode === 'ac_yoke'
              ? `AC Yoke Skin Effect: Confines flux within outer ~${physics.effectiveSkinDepthMm} mm for maximum sensitivity on tight surface cracks (code lift check ≥ ${physics.reqLiftKg} kg / 10 lb).`
              : `DC / HWDC Depth: Penetrates ~${physics.effectiveSkinDepthMm} mm subsurface to detect shallow root/inclusion voids (DC yoke requires ≥ 18.1 kg / 40 lb lift test).`,
        };
      case 'demagnetization':
        return {
          ar: physics.residualPass
            ? `القراءة المتبقية الحالية ${residualGauss.toFixed(1)} Gauss تقع بأمان تحت حد الكود (±3 Gauss)؛ النطاقات عادت لحالتها المتوازنة ولن تسبب انحراف القوس الكهربائي أو التصاق برادة بالمحامل.`
            : `تحذير: المغنطة المتبقية ${residualGauss.toFixed(1)} Gauss تتجاوز حد ±3 Gauss! عند بدء اللحام الكهربائي سينحرف القوس (Arc Blow)؛ مرر القطعة عبر ملف AC وتراجع ببطء لمسافة ≥2 متر حتى ينخفض الفيض.`,
          en: physics.residualPass
            ? `Residual reading ${residualGauss.toFixed(1)} Gauss is safely below the ±3 Gauss code limit — domains are balanced so downstream welding will not suffer arc blow.`
            : `Warning: Residual field of ${residualGauss.toFixed(1)} Gauss exceeds ±3 G! Pass part smoothly through a decaying AC demagnetizing coil over ≥2 m to stop weld arc blow.`,
        };
    }
  }, [selectedZone, physics, mode, crackAngleDeg, twoDirectionScan, residualGauss]);

  const cardBg = isLight
    ? 'bg-white border-slate-200 text-slate-900'
    : 'bg-[#0b102c] border-[#24306e] text-slate-100';
  const tileBg = isLight
    ? 'bg-slate-50 border-slate-200'
    : 'bg-[#0f163b] border-[#1f2b63]';
  const mutedText = isLight ? 'text-slate-600' : 'text-slate-400';

  const isFluorescent = mediaKind === 'wet_fluorescent';
  const leakScale = physics.leakageEfficiencyPct / 100;

  return (
    <div
      data-testid="mt-inside-part-panel"
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${cardBg}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/30 pb-3">
        <div className="flex items-center gap-2">
          <Magnet className="w-5 h-5 text-pink-400 shrink-0" aria-hidden="true" />
          <div>
            <h5 className="text-sm sm:text-base font-black">
              {isAr
                ? 'ماذا يحدث داخل المعدن أثناء الفحص بالجسيمات المغناطيسية (MT)؟'
                : 'Inside the Steel Part: Magnetic Domains, MFL Poles & Particle Bridging'}
            </h5>
            <p className={`text-[11px] ${mutedText}`}>
              {isAr
                ? 'شاهد اصطدام خطوط الفيض بالشرخ وتكوّن الأقطاب N–S وعمق التغلغل (AC/DC) والمغنطة المتبقية.'
                : 'Inspect domain alignment, air-gap flux leakage poles, AC vs DC depth envelope, and residual Gauss control.'}
            </p>
          </div>
        </div>

        <span
          data-testid="mt-stage-badge"
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
            !physics.residualPass && physics.stageId === 'orthogonal_demag'
              ? isLight
                ? 'border-rose-400 bg-rose-50 text-rose-800'
                : 'border-rose-500/60 bg-rose-500/15 text-rose-300'
              : physics.leakageEfficiencyPct >= 65
                ? isLight
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-emerald-500/50 bg-emerald-500/15 text-emerald-300'
                : isLight
                  ? 'border-amber-400 bg-amber-50 text-amber-800'
                  : 'border-amber-500/50 bg-amber-500/15 text-amber-300'
          }`}
        >
          <Zap className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{isAr ? physics.stageTitleAr : physics.stageTitleEn}</span>
        </span>
      </div>

      {/* Zone Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label={isAr ? 'مناطق الفيزياء المغناطيسية' : 'Magnetic Physics Focus Zones'}>
        {MT_ZONES.map((z) => {
          const active = selectedZone === z.id;
          return (
            <button
              key={z.id}
              type="button"
              data-testid={`mt-zone-btn-${z.id}`}
              onClick={() => setSelectedZone(z.id)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-between gap-1.5 ${
                active
                  ? 'bg-pink-500 text-slate-950 border-pink-400 font-black shadow-sm'
                  : isLight
                    ? 'bg-slate-100 border-slate-300 text-slate-700 hover:border-pink-400'
                    : 'bg-[#121942] border-[#263376] text-slate-200 hover:border-pink-400/70'
              }`}
            >
              <span className="truncate">{isAr ? z.labelAr : z.labelEn}</span>
              <span className="font-mono text-[10px] opacity-80">{z.tag}</span>
            </button>
          );
        })}
      </div>

      {/* Dual Interactive Physics Diagrams */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch" dir="ltr">
        {/* Left: Steel Part Cross-Section (Yoke Poles, Flux Depth AC/DC, MFL Air Bridge, N/S Poles) */}
        <div className="lg:col-span-7 rounded-xl border border-slate-700/70 bg-[#050817] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
            <span>
              {isAr ? 'مقطع عمودي داخل المعدن: تسرب الفيض وأقطاب الشق' : 'Internal Steel Cross-Section: MFL & Skin Depth'}
            </span>
            <span className="text-pink-300 font-bold tabular-nums">
              MFL: {physics.leakageEfficiencyPct}% · Depth: ~{physics.effectiveSkinDepthMm} mm
            </span>
          </div>

          <svg
            viewBox="0 0 640 210"
            className="w-full h-48"
            role="img"
            aria-label={isAr ? 'رسم توضيحي لتسرب الفيض المغناطيسي وتراكم الجسيمات عند الشق' : 'Magnetic flux leakage cross section and crack pole particle bridging'}
          >
            {/* Yoke / Prod Legs */}
            <rect x="64" y="16" width="52" height="58" rx="4" fill="#1e293b" stroke="#ec4899" strokeWidth="2" />
            <text x="90" y="48" fill="#fbcfe8" fontSize="13" textAnchor="middle" fontWeight="bold">N</text>
            <rect x="524" y="16" width="52" height="58" rx="4" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <text x="550" y="48" fill="#bae6fd" fontSize="13" textAnchor="middle" fontWeight="bold">S</text>

            {/* Steel Cross-Section Specimen */}
            <rect x="34" y="74" width="572" height="114" rx="8" fill="#0f172a" stroke="#475569" strokeWidth="1.8" />

            {/* AC vs DC Penetration Band Highlight */}
            <rect
              x="36"
              y="75"
              width="568"
              height={physics.isSubsurfaceMode ? 86 : 30}
              fill={physics.isSubsurfaceMode ? '#0284c7' : '#ec4899'}
              fillOpacity="0.16"
            />
            <text x="58" y={physics.isSubsurfaceMode ? 152 : 98} fill={physics.isSubsurfaceMode ? '#7dd3fc' : '#f9a8d4'} fontSize="9.5" fontWeight="bold">
              {physics.isSubsurfaceMode ? 'DC Subsurface Flux (~6 mm)' : 'AC Skin-Effect Zone (~1.5 mm)'}
            </text>

            {/* Surface-breaking Crack Cavity */}
            <polygon points="311,74 329,74 323,132 317,132" fill="#020617" stroke="#f43f5e" strokeWidth="1.6" />

            {/* Internal Subsurface Void (visible impact under DC) */}
            <ellipse cx="395" cy="126" rx="14" ry="8" fill="#020617" stroke={physics.isSubsurfaceMode ? '#38bdf8' : '#334155'} strokeWidth="1.4" />

            {/* Flux Flow Lines inside Steel + Air-Gap MFL Arcing over crack */}
            <g fill="none" stroke={physics.domainAlignmentPct > 25 ? '#f472b6' : '#475569'} strokeWidth="2">
              {/* Surface flux line: bends upward out of metal proportional to leakScale */}
              <path
                d={`M 95 88 L 288 88 Q 320 ${88 - leakScale * 48} 352 88 L 545 88`}
                className={
                  physics.domainAlignmentPct > 25
                    ? mode === 'ac_yoke'
                      ? 'sim-dash-flow-fast sim-smooth-geom'
                      : 'sim-dash-flow sim-smooth-geom'
                    : 'sim-smooth-geom'
                }
              />
              {/* Second flux line */}
              <path
                d={`M 95 106 L 292 106 Q 320 ${106 - leakScale * 38} 348 106 L 545 106`}
                className={physics.domainAlignmentPct > 25 ? 'sim-dash-flow sim-smooth-geom' : 'sim-smooth-geom'}
              />
              {/* Deep flux line (active in DC) */}
              <path
                d={`M 95 142 L 372 142 Q 395 ${physics.isSubsurfaceMode ? 105 : 142} 418 142 L 545 142`}
                stroke={physics.isSubsurfaceMode ? '#38bdf8' : '#334155'}
                opacity={physics.isSubsurfaceMode ? 0.9 : 0.4}
                className={physics.isSubsurfaceMode && physics.domainAlignmentPct > 25 ? 'sim-dash-flow sim-smooth-geom' : 'sim-smooth-geom'}
              />
            </g>

            {/* Local North/South Poles formed at Crack Lips when MFL active */}
            {leakScale > 0.25 && physics.domainAlignmentPct > 25 && (
              <g>
                <circle cx="305" cy="74" r="7" fill="#ec4899" className="sim-pulse-glow" />
                <text x="305" y="77" fill="#fff" fontSize="8" textAnchor="middle" fontWeight="bold">N</text>
                <circle cx="335" cy="74" r="7" fill="#38bdf8" className="sim-pulse-glow" />
                <text x="335" y="77" fill="#0f172a" fontSize="8" textAnchor="middle" fontWeight="bold">S</text>
              </g>
            )}

            {/* Accumulated Magnetic Particle Bridge above Crack */}
            {physics.particleBridgeOpacity > 0.05 && (
              <g opacity={physics.particleBridgeOpacity}>
                <ellipse
                  cx="320"
                  cy="66"
                  rx={12 + leakScale * 14}
                  ry={5 + leakScale * 7}
                  fill={isFluorescent ? '#a3e635' : '#f43f5e'}
                  stroke={isFluorescent ? '#ecfccb' : '#ffe4e6'}
                  strokeWidth="1.5"
                  className="sim-pulse-glow"
                />
                <text x="320" y="45" fill={isFluorescent ? '#bef264' : '#fda4af'} fontSize="9.5" textAnchor="middle" fontWeight="bold">
                  {isFluorescent ? 'UV-A Particle Bridge' : 'Visible Particle Pile'}
                </text>
              </g>
            )}

            {/* Magnetic Domains inside BM */}
            {[160, 210, 260, 445, 490].map((dx, idx) => {
              const rot = physics.domainAlignmentPct > 40 ? 0 : (idx % 2 === 0 ? 45 : -65);
              return (
                <g
                  key={dx}
                  transform={`translate(${dx}, 168) rotate(${rot})`}
                  style={{ transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)' }}
                >
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#94a3b8" strokeWidth="1.6" />
                  <polygon points="10,0 5,-3 5,3" fill="#ec4899" />
                </g>
              );
            })}
            <text x="320" y="201" fill="#94a3b8" fontSize="9.5" textAnchor="middle">
              Aligned Domains ({physics.domainAlignmentPct}%) · Yoke Spacing {yokeSpacingMm} mm
            </text>
          </svg>
        </div>

        {/* Right: Top-View Crack Angle Orientation (sin θ) & Orthogonal Pass Indicator */}
        <div className="lg:col-span-5 rounded-xl border border-slate-700/70 bg-[#050817] p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              <span>{isAr ? 'منظور علوي: زاوية الشق θ' : 'Top View: Flaw-to-Flux Angle θ'}</span>
            </span>
            <span className="text-amber-300 font-bold tabular-nums">θ = {crackAngleDeg}°</span>
          </div>

          <svg
            viewBox="0 0 280 145"
            className="w-full h-36"
            role="img"
            aria-label={isAr ? 'توضيح زاوية تقاطع الشق مع خطوط الفيض المغناطيسي' : 'Top view of flaw angle relative to magnetic flux lines'}
          >
            <rect x="8" y="8" width="264" height="129" rx="10" fill="#0b1124" stroke="#1e293b" />
            {/* Flux arrows horizontal */}
            {[36, 56, 76, 96, 114].map((fy) => (
              <g key={fy} opacity="0.55">
                <line x1="26" y1={fy} x2="246" y2={fy} stroke="#38bdf8" strokeWidth="1.4" className="sim-dash-flow" />
                <polygon points={`252,${fy} 244,${fy - 3} 244,${fy + 3}`} fill="#38bdf8" />
              </g>
            ))}

            {/* Crack rotated at (90 - crackAngleDeg) relative to horizontal flux:
                When crackAngleDeg = 90 -> vertical crack -> 90° intersection with horizontal flux!
                When crackAngleDeg = 0  -> horizontal crack -> parallel to flux! */}
            <g
              transform={`translate(140, 74) rotate(${90 - crackAngleDeg})`}
              style={{ transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }}
            >
              <rect
                x="-36"
                y="-3"
                width="72"
                height="6"
                rx="3"
                fill={leakScale >= 0.6 ? (isFluorescent ? '#a3e635' : '#fb7185') : '#64748b'}
                className={leakScale >= 0.6 ? 'sim-pulse-glow' : ''}
              />
            </g>

            <text x="140" y="23" fill={leakScale < 0.35 ? '#fda4af' : '#6ee7b7'} fontSize="10" textAnchor="middle" fontWeight="bold">
              {leakScale < 0.35
                ? 'Parallel to Flux — NO LEAKAGE!'
                : leakScale < 0.7
                  ? 'Oblique Angle — Weak Leakage'
                  : 'Orthogonal Intersection — Peak MFL!'}
            </text>
          </svg>

          <div className="mt-1.5 text-[11px] font-bold text-center text-sky-200">
            {isAr
              ? twoDirectionScan
                ? 'تم تفعيل المسح المتعامد (0° + 90°) لكشف جميع الاتجاهات'
                : 'تحذير: المسح الأحادي قد يُفوّت الشقوق الموازية للفيض!'
              : twoDirectionScan
                ? '0° + 90° Orthogonal Dual Scan Active'
                : 'Single-direction pass misses flaws parallel to flux'}
          </div>
        </div>
      </div>

      {/* 4 Live Physical Readouts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'كفاءة تسرب الفيض' : 'MFL Capture Eff.'}</div>
          <div className="font-mono font-black text-sm text-pink-400 mt-0.5 tabular-nums">
            {physics.leakageEfficiencyPct}% (sin {crackAngleDeg}°)
          </div>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'زاوية التقاطع المثلى 90°' : '90° intersection ideal'}</div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'عمق التغلغل الفعلي' : 'Flux Skin Depth'}</div>
          <div className="font-mono font-black text-sm text-sky-400 mt-0.5 tabular-nums">
            ~{physics.effectiveSkinDepthMm.toFixed(1)} mm
          </div>
          <div className={`text-[10px] ${mutedText}`}>
            {mode === 'ac_yoke' ? (isAr ? 'تيار متردد سطحي AC' : 'AC Surface Skin') : (isAr ? 'تيار مستمر عميق DC' : 'DC Subsurface')}
          </div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'فحص قوة رفع الحاضنة' : 'Yoke Dead-Weight Lift'}</div>
          <div className={`font-mono font-black text-sm mt-0.5 tabular-nums ${physics.liftPass ? 'text-emerald-400' : 'text-rose-400'}`}>
            {yokeLiftKg.toFixed(1)} / {physics.reqLiftKg} kg
          </div>
          <div className={`text-[10px] flex items-center gap-1 ${physics.liftPass ? 'text-emerald-400' : 'text-rose-400'}`}>
            {physics.liftPass ? <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" /> : <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />}
            <span>{physics.liftPass ? (isAr ? 'قوة فيض مطابقة' : 'ASME Lift Pass') : (isAr ? 'أقل من الحد الأدنى' : 'Under Lift Limit')}</span>
          </div>
        </div>

        <div className={`rounded-xl border p-2.5 ${tileBg}`}>
          <div className={`text-[10px] ${mutedText}`}>{isAr ? 'المغنطة المتبقية / UV-A' : 'Residual G / UV-A'}</div>
          <div className={`font-mono font-black text-sm mt-0.5 tabular-nums ${physics.residualPass ? 'text-emerald-400' : 'text-rose-400'}`}>
            {residualGauss.toFixed(1)} G · {uvaIntensityUwCm2} µW/cm²
          </div>
          <div className={`text-[10px] flex items-center gap-1 ${physics.residualPass ? 'text-emerald-400' : 'text-rose-400'}`}>
            {physics.residualPass ? <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" /> : <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />}
            <span>{physics.residualPass ? (isAr ? '≤3G آمن للحام' : '≤3G Arc-Safe') : (isAr ? 'خطر Arc Blow!' : 'Arc Blow Risk!')}</span>
          </div>
        </div>
      </div>

      {/* Narrative Focus Card */}
      <div
        data-testid="mt-zone-explanation-box"
        className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
          !physics.residualPass && physics.stageId === 'orthogonal_demag'
            ? isLight
              ? 'border-rose-400 bg-rose-50 text-rose-900'
              : 'border-rose-500/50 bg-rose-500/10 text-rose-200'
            : isLight
              ? 'border-pink-300 bg-pink-50/70 text-slate-900'
              : 'border-pink-500/35 bg-pink-500/10 text-slate-100'
        }`}
      >
        <div className="flex items-center gap-2 font-black">
          {!physics.residualPass && physics.stageId === 'orthogonal_demag' ? (
            <ShieldAlert className="w-4 h-4 text-rose-500 shrink-0" aria-hidden="true" />
          ) : (
            <Magnet className="w-4 h-4 text-pink-500 shrink-0" aria-hidden="true" />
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
