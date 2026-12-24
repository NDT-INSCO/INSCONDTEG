import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Gauge,
  Layers,
  Radio,
  ShieldCheck,
  Sliders,
} from 'lucide-react';
import { Language } from '../../types';
import { ET_ALLOYS, ET_MODERN_INSTRUMENTS } from '../../data/eddyCurrentEngine';

export const EDDY_CURRENT_SUB_EXPERIMENT_IDS = [
  'exp-et-probes-liftoff',
  'exp-et-impedance-phase',
  'exp-et-applications-crack-tube',
  'exp-et-advanced-multifreq-pec-rft',
] as const;

export type EddyCurrentSubExperimentId = (typeof EDDY_CURRENT_SUB_EXPERIMENT_IDS)[number];

export function isEddyCurrentSubExperimentId(id: string): id is EddyCurrentSubExperimentId {
  return (EDDY_CURRENT_SUB_EXPERIMENT_IDS as readonly string[]).includes(id);
}

export const EDDY_CURRENT_SUB_EXPERIMENT_TITLES: Record<
  EddyCurrentSubExperimentId,
  { ar: string; en: string }
> = {
  'exp-et-probes-liftoff': {
    ar: 'معمل مجسات ET: المطلق والتفاضلي، معامل الامتلاء، وتأثير رفع الملف (Lift-Off)',
    en: 'ET Probes Lab: Absolute vs Differential, Bobbin Fill Factor & Lift-Off',
  },
  'exp-et-impedance-phase': {
    ar: 'معمل مستوى الممانعة المركبة (R–XL) وتدوير الطور والمرشحات',
    en: 'Complex Impedance Plane (R–XL), Phase Lag & Bandpass Filtering Lab',
  },
  'exp-et-applications-crack-tube': {
    ar: 'معمل تطبيقات ET: الشروخ السطحية، فحص الأنابيب ومعايير ASME/API، وقياس التوصيلية',
    en: 'ET Applications Lab: Crack Orientation, Tube Plugging Codes & %IACS Metrology',
  },
  'exp-et-advanced-multifreq-pec-rft': {
    ar: 'معمل ET المتقدم: المزج متعدد الترددات، النبضي (PEC)، الحقل البعيد (RFT)، والحدود الصريحة',
    en: 'Advanced ET Lab: Multi-Frequency Mixing, PEC, Remote Field (RFT) & Limits',
  },
};

interface EddyCurrentLessonSimulatorsProps {
  experimentId: EddyCurrentSubExperimentId;
  language: Language;
  topicFocus?: string;
}

export const EddyCurrentLessonSimulators: React.FC<EddyCurrentLessonSimulatorsProps> = ({
  experimentId,
  language,
  topicFocus,
}) => {
  const isAr = language === 'ar';

  return (
    <div className="space-y-5">
      {experimentId === 'exp-et-probes-liftoff' && <ProbesAndLiftOffLab isAr={isAr} topicFocus={topicFocus} />}
      {experimentId === 'exp-et-impedance-phase' && <ImpedanceAndFilteringLab isAr={isAr} />}
      {experimentId === 'exp-et-applications-crack-tube' && <ApplicationsCrackTubeLab isAr={isAr} topicFocus={topicFocus} />}
      {experimentId === 'exp-et-advanced-multifreq-pec-rft' && <AdvancedMultiFreqPecRftLab isAr={isAr} topicFocus={topicFocus} />}
    </div>
  );
};

/* ============================================================================
 * 1. ET PROBES, FILL FACTOR, ARRAY ARCH & LIFT-OFF LAB
 * ========================================================================== */
type ProbeArch =
  | 'absolute'
  | 'differential'
  | 'bobbin'
  | 'shielded_pancake'
  | 'eca_array'
  | 'teca_tangential';
type ProbeFeature = 'local_crack' | 'gradual_thinning' | 'plate_edge' | 'coating_step';

const PROBE_CONNECTOR_SPECS: Record<
  ProbeArch,
  { connector: string; channels: string; descAr: string; descEn: string }
> = {
  absolute: {
    connector: 'Microdot / BNC Coax (2-Pin)',
    channels: '1 Ch Abs',
    descAr: 'توصيل محوري أحادي بممانعة متوازنة لقياس الموصلية %IACS أو سماكة الطلاء والتآكل التدريجي.',
    descEn: 'Single coaxial balanced impedance line for %IACS conductivity, coating thickness, and gradual wall loss.',
  },
  differential: {
    connector: '4-Pin / 19-Pin LEMO (Triax)',
    channels: '2 Coils Diff',
    descAr: 'ملفان متعاكسان داخل نفس الرأس يغذيان قنطرتين متوازنتين لإلغاء الحرارة والانزياح وإبراز الشروخ الحادة.',
    descEn: 'Opposing dual windings cancel thermal drift & slow lift-off while amplifying sharp localized defects.',
  },
  bobbin: {
    connector: '41-Pin Amphenol + SmartMUX™',
    channels: 'Abs + Diff + f₁/f₂',
    descAr: 'كابل سحب طويل (15–30 م) مع مضاعف SmartMUX لفحص 360° بالمبادلات الحرارية بمعدل حتى 2 م/ث.',
    descEn: 'Long pusher-puller tether (15–30 m) routed via SmartMUX™ for 360° HX tube pulling up to 2 m/s.',
  },
  shielded_pancake: {
    connector: '16-Pin LEMO Shielded Driver',
    channels: '1–2 Ch Ferrite Shielded',
    descAr: 'غلاف فيريت ومومي-ميتال يحصر الفيض المغناطيسي أسفل الرأس للفحص قرب الحواف وثقوب البراغي.',
    descEn: 'Ferrite/Mu-metal shield confines eddy flux directly under the footprint for bolts & edge-adjacent flaws.',
  },
  eca_array: {
    connector: '32/64-Ch Hypertronics + Encoder',
    channels: '32–64 Multiplexed TR',
    descAr: 'مصفوفة ملفات مرسِل-مستقبل (I-Flex® / DefHi®) مع إنكودر موضع لبناء خريطة C-Scan بمرور واحد.',
    descEn: 'Multiplexed Transmit-Receive coils (I-Flex® / DefHi®) + quadrature encoder generating single-pass C-Scan.',
  },
  teca_tangential: {
    connector: 'Reddy® LEMO Array + Liftoff Comp',
    channels: 'TECA™ Tangential Array',
    descAr: 'توصيل ملفات مماسية عمودية على السطح (Sharck™) تقيس طول وعمق شروخ اللحام الكربوني عبر الطلاء حتى 7 مم.',
    descEn: 'Tangential coil pairs (Sharck™) quantify crack length & depth in painted carbon-steel welds up to 7 mm lift-off.',
  },
};

const ProbesAndLiftOffLab: React.FC<{ isAr: boolean; topicFocus?: string }> = ({ isAr, topicFocus }) => {
  const resolveFocusProbe = (f?: string): ProbeArch =>
    f === 'bobbin'
      ? 'bobbin'
      : f === 'eca_array'
      ? 'eca_array'
      : f === 'shielded'
      ? 'shielded_pancake'
      : 'differential';

  const [probeType, setProbeType] = useState<ProbeArch>(() => resolveFocusProbe(topicFocus));
  useEffect(() => {
    if (topicFocus) setProbeType(resolveFocusProbe(topicFocus));
  }, [topicFocus]);
  const [liftOffMm, setLiftOffMm] = useState<number>(0.2);
  const [fillFactorPct, setFillFactorPct] = useState<number>(84);
  const [feature, setFeature] = useState<ProbeFeature>('local_crack');

  const metrics = useMemo(() => {
    const gapCoupling =
      probeType === 'teca_tangential'
        ? Math.exp(-liftOffMm / 1.45)
        : Math.exp(-liftOffMm / 0.65);
    const fillCoupling = probeType === 'bobbin' ? Math.pow(fillFactorPct / 100, 1.45) : 1;
    const couplingPct = Math.round(gapCoupling * fillCoupling * 100);

    let signalGain = 0;
    let driftOrNoisePct = 0;
    let verdictTone: 'emerald' | 'amber' | 'rose' = 'emerald';
    let explanationAr = '';
    let explanationEn = '';

    if (feature === 'local_crack') {
      if (probeType === 'differential') {
        signalGain = 0.98 * gapCoupling;
        driftOrNoisePct = Math.round(6 + liftOffMm * 10);
        verdictTone = liftOffMm > 1.2 ? 'amber' : 'emerald';
        explanationAr =
          'المسبار التفاضلي يلغي الانزياح الحراري البطيء ويُنتج نبضة ثنائية القطبية حادة عند عبور الشق الموضعي.';
        explanationEn =
          'Differential coils cancel slow temperature drift and generate a crisp bipolar pulse as each coil crosses the local crack.';
      } else if (probeType === 'shielded_pancake') {
        signalGain = 0.92 * gapCoupling;
        driftOrNoisePct = Math.round(10 + liftOffMm * 12);
        verdictTone = liftOffMm > 1.2 ? 'amber' : 'emerald';
        explanationAr =
          'التدريع بالفيريت يركز المجال المغناطيسي أسفل الملف مباشرةً، مما يرفع دقة كشف الشروخ الضيقة قرب الحواف.';
        explanationEn =
          'Ferrite shielding concentrates magnetic flux directly under the coil, sharpening detection of tight cracks near geometry changes.';
      } else if (probeType === 'eca_array') {
        signalGain = 0.96 * gapCoupling;
        driftOrNoisePct = Math.round(7 + liftOffMm * 8);
        verdictTone = liftOffMm > 1.4 ? 'amber' : 'emerald';
        explanationAr =
          'مصفوفة ECA (32–64 ملف T/R) تغطي عرض 50–100 مم بمرور واحد وتلغي عمى الاتجاهية عبر ملفات متعامدة المحاور.';
        explanationEn =
          'ECA Array (32–64 T/R coils) covers 50–100 mm swath per pass and eliminates orientation blindness via multi-topology coils.';
      } else if (probeType === 'teca_tangential') {
        signalGain = 0.94 * gapCoupling;
        driftOrNoisePct = Math.round(9 + liftOffMm * 6);
        verdictTone = 'emerald';
        explanationAr =
          'مجس TECA™ Sharck™ المماسي يقيس الشق في الفولاذ الكربوني المغناطيسي مع تعويض رفع آلي دون إزالة الطلاء!';
        explanationEn =
          'TECA™ Sharck™ tangential coils size cracks on magnetic carbon steel welds with automatic lift-off compensation—no paint stripping.';
      } else if (probeType === 'bobbin') {
        signalGain = 0.72 * fillCoupling * gapCoupling;
        driftOrNoisePct = Math.round(8 + (100 - fillFactorPct) * 1.1);
        verdictTone = fillFactorPct < 75 ? 'amber' : 'emerald';
        explanationAr =
          'ملف البوبين الداخلي يفحص كامل محيط الأنبوب؛ ارتفاع معامل الامتلاء يقلل تذبذب المجس ويرفع نسبة الإشارة للضوضاء.';
        explanationEn =
          'An internal bobbin coil inspects 360° around the tube bore; a higher fill factor (d/D_ID)^2 reduces wobble noise and boosts sensitivity.';
      } else {
        signalGain = 0.78 * gapCoupling;
        driftOrNoisePct = Math.round(24 + liftOffMm * 14);
        verdictTone = 'amber';
        explanationAr =
          'المسبار المطلق يرصد الشق الموضعي لكنه يعاني من انزياح بطيء مع الحرارة وتغير المسافة اليدوية.';
        explanationEn =
          'An absolute coil detects the crack, but gradual thermal drift and hand lift-off fluctuations raise background noise.';
      }
    } else if (feature === 'gradual_thinning') {
      if (probeType === 'absolute') {
        signalGain = 0.9 * gapCoupling;
        driftOrNoisePct = Math.round(12 + liftOffMm * 10);
        verdictTone = 'emerald';
        explanationAr =
          'المسبار المطلق هو الأنسب لقياس التآكل التدريجي وسماكة الجدار أو الموصلية لأنه يقارن بإشارة مرجعية ثابتة.';
        explanationEn =
          'Absolute mode excels at gradual wall thinning, conductivity, and thickness tracking because it measures against a fixed null reference.';
      } else if (probeType === 'eca_array') {
        signalGain = 0.88 * gapCoupling;
        driftOrNoisePct = 11;
        verdictTone = 'emerald';
        explanationAr =
          'مصفوفة ECA تسجّل ملفاً مطلقاً لكل قناة وترسم التآكل التدريجي على خريطة C-Scan ملونة بالكامل.';
        explanationEn =
          'ECA multiplexes absolute reference channels across the footprint, mapping gradual corrosion directly as a color C-Scan.';
      } else if (probeType === 'differential') {
        signalGain = 0.14 * gapCoupling;
        driftOrNoisePct = Math.round(15 + liftOffMm * 8);
        verdictTone = 'rose';
        explanationAr =
          'تحذير هندسي: الملفان التفاضليان المتجاوران يريان نفس التآكل التدريجي فيتلاشى الفرق وتضيع الإشارة تقريباً!';
        explanationEn =
          'Critical pitfall: both differential coils sit over the same gradual thinning zone, cancelling each other and hiding the wall loss!';
      } else {
        signalGain = 0.45 * gapCoupling * fillCoupling;
        driftOrNoisePct = 18;
        verdictTone = 'amber';
        explanationAr =
          'يمكن التقدير الجزئي إذا قورنت القناة المطلقة؛ تأكد من معايرة السماكة على أنبوب مرجعي مطابق.';
        explanationEn =
          'Partial sensitivity unless paired with an absolute reference channel; calibrate against a matching tapered wall-loss standard.';
      }
    } else if (feature === 'plate_edge') {
      if (probeType === 'shielded_pancake' || probeType === 'eca_array') {
        signalGain = 0.28 * gapCoupling;
        driftOrNoisePct = 14;
        verdictTone = 'emerald';
        explanationAr =
          'التدريع بالفيريت أو توازن المصفوفة يحجب 75% من تسرب المجال عند حافة اللوح، مما يسمح بالفحص حتى ~2 ملم من الحافة.';
        explanationEn =
          'Ferrite shielding / balanced T-R array suppresses ~75% of stray edge-effect distortion, inspecting reliably within ~2 mm of edges.';
      } else {
        signalGain = 0.94 * gapCoupling;
        driftOrNoisePct = 82;
        verdictTone = 'rose';
        explanationAr =
          'المجس غير المدرّع يتعرض لـ"تأثير الحافة" الهائل فتتشبع الشاشة ولا يمكن تمييز الشروخ القريبة من الحافة.';
        explanationEn =
          'An unshielded coil suffers massive Edge Effect saturation as eddy loops hit the plate boundary, masking nearby cracks.';
      }
    } else {
      // coating_step
      if (probeType === 'absolute' || probeType === 'teca_tangential') {
        signalGain = Math.min(0.96, 0.25 + liftOffMm * 0.45);
        driftOrNoisePct = 10;
        verdictTone = 'emerald';
        explanationAr =
          probeType === 'teca_tangential'
            ? 'تقنية TECA™ تحافظ على استقرار إشارة الشرخ حتى مع تدرج الطلاء وتقرأ سماكة الطلاء كقناة مساعدة.'
            : 'استغلال رفع الملف إيجابياً: المسبار المطلق المعاير على طلاء عازل يقيس سماكة الدهان/العازل بدقة دون تلامس.';
        explanationEn =
          probeType === 'teca_tangential'
            ? 'TECA™ holds crack sizing stability across coating thickness steps while reporting lift-off thickness on an auxiliary channel.'
            : 'Constructive Lift-Off: an absolute probe calibrated on non-conductive shims measures paint or coating thickness directly.';
      } else {
        signalGain = 0.35;
        driftOrNoisePct = 42;
        verdictTone = 'amber';
        explanationAr =
          'المسبار التفاضلي يستجيب فقط لحظة الانتقال عند حافة الطلاء ولا يعطي قراءة مستقرة لسماكة الطلاء الممتدة.';
        explanationEn =
          'A differential probe spikes only at the coating boundary step rather than holding a steady coating thickness reading.';
      }
    }

    const snrDb = Math.max(2, Math.round(20 * Math.log10(Math.max(0.08, signalGain) / Math.max(0.06, driftOrNoisePct / 100)) * 10) / 10);
    const waveformPoints: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = 16 + (i / 40) * 268;
      const u = (i - 20) / 5.5;
      let val = 0;
      if (feature === 'local_crack') {
        if (probeType === 'differential') {
          val = -u * Math.exp(-(u * u) / 2) * 1.45 * signalGain;
        } else {
          val = Math.exp(-(u * u) / 2.2) * signalGain;
        }
      } else if (feature === 'gradual_thinning') {
        const ramp = 1 / (1 + Math.exp(-u * 0.65));
        val = probeType === 'differential' ? (0.14 * Math.exp(-(u * u) / 5)) : ramp * signalGain;
      } else if (feature === 'plate_edge') {
        const edge = 1 / (1 + Math.exp(-(i - 26) / 2.2));
        val = probeType === 'shielded_pancake' ? edge * 0.28 : edge * 0.95;
      } else {
        const step = 1 / (1 + Math.exp(-u * 1.4));
        val = probeType === 'differential' ? Math.exp(-(u * u) / 1.5) * 0.45 : step * signalGain;
      }
      const noise = Math.sin(i * 1.9) * (driftOrNoisePct / 100) * 0.14;
      const y = 78 - Math.max(-0.95, Math.min(0.95, val + noise)) * 52;
      waveformPoints.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }

    return {
      couplingPct,
      snrDb,
      driftOrNoisePct,
      verdictTone,
      explanationAr,
      explanationEn,
      waveformPath: waveformPoints.join(' '),
    };
  }, [probeType, liftOffMm, fillFactorPct, feature]);

  const probeLabels: Array<{ id: ProbeArch; ar: string; en: string }> = [
    { id: 'absolute', ar: 'مسبار مطلق (Absolute)', en: 'Absolute Coil' },
    { id: 'differential', ar: 'مسبار تفاضلي (Differential)', en: 'Differential Coil' },
    { id: 'bobbin', ar: 'ملف داخلي للأنابيب (Bobbin)', en: 'Internal Bobbin' },
    { id: 'shielded_pancake', ar: 'مسطح مدرّع (Shielded Pancake)', en: 'Shielded Pancake' },
    { id: 'eca_array', ar: 'مصفوفة Eddyfi ECA (32–64ch)', en: 'Eddyfi ECA Array (32–64ch)' },
    { id: 'teca_tangential', ar: 'TECA™ Sharck™ للحام الكربوني', en: 'TECA™ Sharck™ Carbon Weld' },
  ];

  const featureLabels: Array<{ id: ProbeFeature; ar: string; en: string }> = [
    { id: 'local_crack', ar: 'شرخ سطحي موضعي', en: 'Local Crack' },
    { id: 'gradual_thinning', ar: 'تآكل تدريجي ممتد', en: 'Gradual Thinning' },
    { id: 'plate_edge', ar: 'قرب حافة اللوح', en: 'Near Plate Edge' },
    { id: 'coating_step', ar: 'تدرج طلاء عازل', en: 'Non-Conductive Coating' },
  ];

  const gapPx = Math.round(liftOffMm * 14);
  const bobbinHeight = Math.round(18 + ((fillFactorPct - 50) / 45) * 20);
  const connSpec = PROBE_CONNECTOR_SPECS[probeType];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {probeLabels.map((item) => (
          <button
            key={item.id}
            type="button"
            data-testid={`et-probe-type-${item.id}`}
            aria-pressed={probeType === item.id}
            onClick={() => setProbeType(item.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
              probeType === item.id
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-[#0e1233] text-slate-200 border-[#29315b] hover:border-amber-400/50'
            }`}
          >
            {isAr ? item.ar : item.en}
          </button>
        ))}
      </div>

      {/* Hardware Connector & Channel Architecture Bar */}
      <div
        data-testid="et-probe-connector-bar"
        className="rounded-xl bg-[#070b22] border border-[#1e2759] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px]"
      >
        <div className="flex flex-wrap items-center gap-2 font-mono">
          <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 font-bold">
            {connSpec.connector}
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300 font-bold">
            {connSpec.channels}
          </span>
        </div>
        <span className="text-slate-300 leading-snug">
          {isAr ? connSpec.descAr : connSpec.descEn}
        </span>
      </div>

      <div className="grid sm:grid-cols-3 gap-3">
        <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="et-probe-liftoff" className="font-bold text-slate-200">
              {isAr ? 'مسافة الرفع / الطلاء (Lift-Off):' : 'Lift-Off / Coating Gap:'}
            </label>
            <span className="font-mono tabular-nums text-amber-400 font-bold">{liftOffMm.toFixed(1)} mm</span>
          </div>
          <input
            id="et-probe-liftoff"
            data-testid="et-probe-liftoff-slider"
            type="range"
            min={0}
            max={2.0}
            step={0.1}
            value={liftOffMm}
            onChange={(e) => setLiftOffMm(parseFloat(e.target.value) || 0)}
            className="w-full accent-amber-400 cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block">
            {isAr ? 'الرفع يضعف الاقتران الحثي أُسياً' : 'Coupling decays exponentially with air/paint gap'}
          </span>
        </div>

        <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="et-probe-fillfactor" className="font-bold text-slate-200">
              {isAr ? 'معامل الامتلاء (Fill Factor):' : 'Bobbin Fill Factor:'}
            </label>
            <span className="font-mono tabular-nums text-cyan-300 font-bold">{fillFactorPct}%</span>
          </div>
          <input
            id="et-probe-fillfactor"
            data-testid="et-probe-fillfactor-slider"
            type="range"
            min={50}
            max={95}
            step={1}
            value={fillFactorPct}
            onChange={(e) => setFillFactorPct(parseInt(e.target.value, 10) || 80)}
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <span className="text-[10px] text-slate-400 block font-mono">
            FF = (d / D_ID)^2
          </span>
        </div>

        <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-2">
          <span className="text-xs font-bold text-slate-200 block">
            {isAr ? 'المعلم المفحوص (Test Feature):' : 'Target Specimen Feature:'}
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {featureLabels.map((item) => (
              <button
                key={item.id}
                type="button"
                data-testid={`et-probe-feature-${item.id}`}
                aria-pressed={feature === item.id}
                onClick={() => setFeature(item.id)}
                className={`px-2 py-1 rounded-md text-[10px] font-bold border text-start transition ${
                  feature === item.id
                    ? 'bg-cyan-400/20 text-cyan-200 border-cyan-400/60'
                    : 'bg-[#090c22] text-slate-400 border-[#1e2759] hover:text-slate-200'
                }`}
              >
                {isAr ? item.ar : item.en}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
          <div className="text-[11px] font-bold text-slate-300 mb-2 flex items-center justify-between">
            <span>{isAr ? 'مقطع هندسة المجس والاقتران المغناطيسي' : 'Probe Cross-Section & Coupling Field'}</span>
            <span className="font-mono text-amber-300 tabular-nums">{probeType.toUpperCase()}</span>
          </div>
          <svg
            data-testid="et-probe-cross-section-svg"
            viewBox="0 0 320 156"
            className="w-full h-40"
            role="img"
            aria-label={isAr ? 'مقطع هندسي لمجس التيارات الدوامية' : 'Eddy current probe cross-section'}
          >
            {/* Metal work-piece */}
            {probeType === 'bobbin' ? (
              <>
                <rect x={20} y={18} width={280} height={18} fill="#1e293b" stroke="#475569" />
                <rect x={20} y={118} width={280} height={18} fill="#1e293b" stroke="#475569" />
                <rect x={20} y={36} width={280} height={82} fill="#090d1f" />
                {/* Bobbin cylinder inside bore */}
                <g className="sim-probe-glide">
                  <rect
                    x={118}
                    y={77 - bobbinHeight}
                    width={84}
                    height={bobbinHeight * 2}
                    rx={4}
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeWidth={1.5}
                  />
                  <rect x={128} y={77 - bobbinHeight + 4} width={26} height={bobbinHeight * 2 - 8} fill="#f59e0b" opacity={0.75} className="sim-pulse-glow" />
                  <rect x={166} y={77 - bobbinHeight + 4} width={26} height={bobbinHeight * 2 - 8} fill="#fbbf24" opacity={0.75} className="sim-pulse-glow" />
                  <ellipse
                    cx={141}
                    cy={32}
                    rx={20}
                    ry={9}
                    fill="none"
                    stroke="#38bdf8"
                    strokeWidth={1.4}
                    className="sim-dash-flow-fast"
                  />
                  <ellipse
                    cx={179}
                    cy={122}
                    rx={20}
                    ry={9}
                    fill="none"
                    stroke="#22d3ee"
                    strokeWidth={1.4}
                    className="sim-dash-flow-fast"
                  />
                </g>
                <text x={160} y={148} textAnchor="middle" fill="#94a3b8" fontSize="9">
                  {isAr ? `معامل الامتلاء ${fillFactorPct}%` : `Tube Bore Fill Factor ${fillFactorPct}%`}
                </text>
              </>
            ) : (
              <>
                {/* Coating if coating_step or liftOff > 0 */}
                {liftOffMm > 0 && (
                  <rect
                    x={20}
                    y={88 - gapPx}
                    width={feature === 'coating_step' ? 165 : 280}
                    height={gapPx}
                    fill="#334155"
                    opacity={0.75}
                  />
                )}
                {/* Conductor plate */}
                <rect
                  x={20}
                  y={88}
                  width={feature === 'plate_edge' ? 190 : 280}
                  height={48}
                  fill="#1e293b"
                  stroke="#475569"
                />
                {/* Feature geometry */}
                {feature === 'local_crack' && (
                  <path d="M 160 88 L 164 114 L 157 114 Z" fill="#f43f5e" className="sim-pulse-glow" />
                )}
                {feature === 'gradual_thinning' && (
                  <path d="M 90 136 Q 175 104 260 136 Z" fill="#050714" stroke="#f59e0b" strokeDasharray="3 2" className="sim-dash-flow" />
                )}
                {/* Shielding sleeve for shielded_pancake */}
                {probeType === 'shielded_pancake' && (
                  <rect x={132} y={32 - gapPx} width={56} height={54} rx={3} fill="none" stroke="#38bdf8" strokeWidth={3} />
                )}
                {/* Coils */}
                {probeType === 'differential' ? (
                  <>
                    <rect x={135} y={40 - gapPx} width={20} height={42} rx={2} fill="#f59e0b" opacity={0.85} className="sim-pulse-glow" />
                    <rect x={165} y={40 - gapPx} width={20} height={42} rx={2} fill="#22d3ee" opacity={0.85} className="sim-pulse-glow" />
                  </>
                ) : probeType === 'eca_array' ? (
                  <g>
                    <rect x={112} y={36 - gapPx} width={96} height={48} rx={4} fill="#0f172a" stroke="#38bdf8" strokeWidth={1.5} />
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <rect
                        key={idx}
                        x={119 + idx * 17}
                        y={52 - gapPx}
                        width={12}
                        height={28}
                        rx={2}
                        fill={idx % 2 === 0 ? '#f59e0b' : '#22d3ee'}
                        opacity={0.9}
                        className="sim-pulse-glow"
                        style={{ animationDelay: `${idx * 0.16}s` }}
                      />
                    ))}
                  </g>
                ) : probeType === 'teca_tangential' ? (
                  <g>
                    <rect x={126} y={36 - gapPx} width={68} height={46} rx={4} fill="#0f172a" stroke="#34d399" strokeWidth={1.6} />
                    {/* Horizontal tangential drive & sensing windings */}
                    <rect x={132} y={56 - gapPx} width={56} height={10} rx={2} fill="#f59e0b" opacity={0.9} className="sim-pulse-glow" />
                    <rect x={138} y={69 - gapPx} width={44} height={9} rx={2} fill="#34d399" opacity={0.9} className="sim-pulse-glow" />
                  </g>
                ) : (
                  <rect x={144} y={40 - gapPx} width={32} height={42} rx={2} fill="#f59e0b" opacity={0.85} className="sim-pulse-glow" />
                )}
                {/* Eddy flux arcs */}
                <ellipse
                  cx={160}
                  cy={96}
                  rx={probeType === 'shielded_pancake' ? 22 : 44}
                  ry={11}
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth={1.4}
                  strokeDasharray="4 2"
                  opacity={Math.max(0.2, 1 - liftOffMm / 2.4)}
                  className="sim-dash-flow"
                />
                <ellipse
                  cx={160}
                  cy={106}
                  rx={probeType === 'shielded_pancake' ? 14 : 30}
                  ry={7}
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth={1.2}
                  opacity={Math.max(0.18, 0.85 - liftOffMm / 2.8)}
                  className="sim-dash-flow-fast"
                />
              </>
            )}
          </svg>
        </div>

        <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
          <div className="text-[11px] font-bold text-slate-300 mb-2 flex items-center justify-between">
            <span>{isAr ? 'مخرج الإشارة عبر مسار المسح (Strip Trace)' : 'Scanner Output Response (Strip Trace)'}</span>
            <span className="font-mono text-cyan-300 tabular-nums">SNR {metrics.snrDb} dB</span>
          </div>
          <svg
            data-testid="et-probe-response-svg"
            viewBox="0 0 300 156"
            className="w-full h-40"
            role="img"
            aria-label={isAr ? 'استجابة إشارة مجس التيارات الدوامية' : 'Eddy current probe strip response'}
          >
            <line x1={16} y1={78} x2={284} y2={78} stroke="#1e293b" strokeDasharray="3 3" />
            <line x1={16} y1={24} x2={16} y2={132} stroke="#334155" />
            <line x1={22} y1={24} x2={22} y2={132} stroke="#22d3ee" strokeOpacity={0.35} strokeWidth={1.5} strokeDasharray="3 3" className="sim-scan-sweep-x" />
            <path d={metrics.waveformPath} fill="none" stroke="#22d3ee" strokeWidth={2.3} className="sim-dash-flow sim-smooth-geom" />
            <text x={24} y={20} fill="#94a3b8" fontSize="9" fontFamily="monospace">
              V_out ({probeType})
            </text>
          </svg>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 text-center">
        <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
          <span className="text-[11px] text-slate-400 block">{isAr ? 'كفاءة الاقتران الحثي' : 'Inductive Coupling'}</span>
          <span className="text-xl font-black font-mono tabular-nums text-amber-300">{metrics.couplingPct}%</span>
        </div>
        <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
          <span className="text-[11px] text-slate-400 block">{isAr ? 'ضوضاء الحافة / التذبذب' : 'Edge / Drift Noise'}</span>
          <span className="text-xl font-black font-mono tabular-nums text-cyan-300">{metrics.driftOrNoisePct}%</span>
        </div>
        <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
          <span className="text-[11px] text-slate-400 block">{isAr ? 'نسبة الإشارة للضوضاء' : 'Signal-to-Noise (SNR)'}</span>
          <span className="text-xl font-black font-mono tabular-nums text-emerald-300">{metrics.snrDb} dB</span>
        </div>
      </div>

      <div
        data-testid="et-probe-diagnostic-box"
        className={`rounded-xl border p-3.5 text-xs leading-6 flex items-start gap-2.5 ${
          metrics.verdictTone === 'emerald'
            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
            : metrics.verdictTone === 'amber'
            ? 'bg-amber-950/30 border-amber-500/40 text-amber-100'
            : 'bg-rose-950/35 border-rose-500/50 text-rose-100'
        }`}
      >
        {metrics.verdictTone === 'emerald' ? (
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
        ) : (
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        )}
        <p>{isAr ? metrics.explanationAr : metrics.explanationEn}</p>
      </div>
    </div>
  );
};

/* ============================================================================
 * 2. COMPLEX IMPEDANCE PLANE, PHASE LAG & FILTERING LAB
 * ========================================================================== */
type ImpTarget = 'surface_0d' | 'subsurface_05d' | 'deep_12d' | 'lift_off' | 'conductivity';

const ImpedanceAndFilteringLab: React.FC<{ isAr: boolean }> = ({ isAr }) => {
  const [target, setTarget] = useState<ImpTarget>('subsurface_05d');
  const [phaseRotDeg, setPhaseRotDeg] = useState<number>(38);
  const [highPassHz, setHighPassHz] = useState<number>(2);
  const [lowPassHz, setLowPassHz] = useState<number>(300);
  const [scanSpeedMs, setScanSpeedMs] = useState<number>(1.0);

  // Raw lift-off natively points toward -38 deg; rotating +38 deg maps lift-off to 0 deg or +218 maps it to 180 deg.
  // Aligning lift-off to 180 deg horizontal (-X) uses rotation = 218 deg.
  const sim = useMemo(() => {
    const baseVectors: Record<ImpTarget, { rawDeg: number; mag: number; depthDelta: number; labelAr: string; labelEn: string }> = {
      surface_0d: { rawDeg: 52, mag: 78, depthDelta: 0.0, labelAr: 'شرخ سطحي (0δ)', labelEn: 'Surface Crack (0δ)' },
      subsurface_05d: { rawDeg: 29, mag: 62, depthDelta: 0.5, labelAr: 'عيب تحت السطح (0.5δ)', labelEn: 'Subsurface Flaw (0.5δ)' },
      deep_12d: { rawDeg: -2, mag: 44, depthDelta: 1.2, labelAr: 'عيب عميق داخلي (1.2δ)', labelEn: 'Deep ID Flaw (1.2δ)' },
      lift_off: { rawDeg: -38, mag: 70, depthDelta: 0, labelAr: 'متجه رفع الملف (Lift-Off)', labelEn: 'Lift-Off Vector' },
      conductivity: { rawDeg: 18, mag: 58, depthDelta: 0, labelAr: 'انزياح الموصلية (%IACS)', labelEn: 'Conductivity Shift (%IACS)' },
    };

    const chosen = baseVectors[target];
    const rotatedDeg = ((chosen.rawDeg + phaseRotDeg) % 360 + 360) % 360;
    const liftOffRotatedDeg = ((-38 + phaseRotDeg) % 360 + 360) % 360;
    const isLiftOffHorizontal = Math.abs(liftOffRotatedDeg - 180) <= 3 || Math.abs(liftOffRotatedDeg) <= 3 || Math.abs(liftOffRotatedDeg - 360) <= 3;

    // Signal frequency scales with scan speed (~28 Hz at 1.0 m/s)
    const sigFreqHz = scanSpeedMs * 28;
    const hpAtten = 1 / Math.sqrt(1 + Math.pow(highPassHz / Math.max(1, sigFreqHz), 2));
    const lpAtten = 1 / Math.sqrt(1 + Math.pow(sigFreqHz / Math.max(10, lowPassHz), 2));
    const retentionPct = Math.round(hpAtten * lpAtten * 100);

    // Filter induces phase distortion (HP leads, LP lags)
    const hpLeadDeg = Math.atan(highPassHz / Math.max(1, sigFreqHz)) * (180 / Math.PI);
    const lpLagDeg = Math.atan(sigFreqHz / Math.max(10, lowPassHz)) * (180 / Math.PI);
    const filterPhaseSkewDeg = Math.round((hpLeadDeg - lpLagDeg) * 10) / 10;

    const displayedDeg = ((rotatedDeg + filterPhaseSkewDeg) % 360 + 360) % 360;
    const rad = (displayedDeg * Math.PI) / 180;
    const scaledMag = chosen.mag * (retentionPct / 100);
    const tipX = 110 + Math.cos(rad) * scaledMag;
    const tipY = 100 - Math.sin(rad) * scaledMag;

    const liftRad = (liftOffRotatedDeg * Math.PI) / 180;
    const liftTipX = 110 + Math.cos(liftRad) * 76;
    const liftTipY = 100 - Math.sin(liftRad) * 76;

    const overFiltered = retentionPct < 68 || Math.abs(filterPhaseSkewDeg) > 15;

    // Build unfiltered vs filtered pulse trace
    const rawPts: string[] = [];
    const filtPts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const x = 14 + (i / 40) * 260;
      const u = (i - 20) / 4.2;
      const rawY = 74 - Math.exp(-(u * u) / 2) * 52;
      const shiftU = u - filterPhaseSkewDeg / 45;
      const filtY = 74 - Math.exp(-(shiftU * shiftU) / (2 + (lowPassHz < 80 ? 1.4 : 0))) * 52 * (retentionPct / 100);
      rawPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${rawY.toFixed(1)}`);
      filtPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${filtY.toFixed(1)}`);
    }

    return {
      chosen,
      liftOffRotatedDeg: Math.round(liftOffRotatedDeg),
      isLiftOffHorizontal,
      displayedDeg: Math.round(displayedDeg),
      retentionPct,
      filterPhaseSkewDeg,
      tipX,
      tipY,
      liftTipX,
      liftTipY,
      overFiltered,
      rawPath: rawPts.join(' '),
      filtPath: filtPts.join(' '),
    };
  }, [target, phaseRotDeg, highPassHz, lowPassHz, scanSpeedMs]);

  const targets: Array<{ id: ImpTarget; ar: string; en: string }> = [
    { id: 'surface_0d', ar: 'شرخ سطحي (0δ)', en: 'Surface (0δ)' },
    { id: 'subsurface_05d', ar: 'عيب 0.5δ (~25°)', en: 'Subsurface (0.5δ)' },
    { id: 'deep_12d', ar: 'عيب عميق 1.2δ (~54°)', en: 'Deep Flaw (1.2δ)' },
    { id: 'lift_off', ar: 'متجه Lift-Off', en: 'Lift-Off Vector' },
    { id: 'conductivity', ar: 'تغير الموصلية', en: 'Conductivity' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {targets.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`et-imp-feature-${item.id}`}
              aria-pressed={target === item.id}
              onClick={() => setTarget(item.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                target === item.id
                  ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                  : 'bg-[#0e1233] text-slate-200 border-[#29315b] hover:border-cyan-400/50'
              }`}
            >
              {isAr ? item.ar : item.en}
            </button>
          ))}
        </div>
        <button
          type="button"
          data-testid="et-imp-align-liftoff-btn"
          onClick={() => setPhaseRotDeg(218)}
          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition"
        >
          {isAr ? 'ضبط Lift-Off أفقياً (180°)' : 'Align Lift-Off Horizontal (180°)'}
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
          <div className="flex justify-between text-xs">
            <label htmlFor="et-imp-phase" className="font-bold text-slate-200">{isAr ? 'تدوير الطور:' : 'Phase Rotation:'}</label>
            <span className="font-mono tabular-nums text-amber-400 font-bold">{phaseRotDeg}°</span>
          </div>
          <input
            id="et-imp-phase"
            data-testid="et-imp-phase-slider"
            type="range"
            min={0}
            max={359}
            value={phaseRotDeg}
            onChange={(e) => setPhaseRotDeg(parseInt(e.target.value, 10) || 0)}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
          <div className="flex justify-between text-xs">
            <label htmlFor="et-imp-hp" className="font-bold text-slate-200">{isAr ? 'مرشح التردد العالي (HP):' : 'High-Pass Filter:'}</label>
            <span className="font-mono tabular-nums text-rose-300 font-bold">{highPassHz} Hz</span>
          </div>
          <input
            id="et-imp-hp"
            data-testid="et-imp-hp-slider"
            type="range"
            min={0}
            max={40}
            value={highPassHz}
            onChange={(e) => setHighPassHz(parseInt(e.target.value, 10) || 0)}
            className="w-full accent-rose-400 cursor-pointer"
          />
        </div>

        <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
          <div className="flex justify-between text-xs">
            <label htmlFor="et-imp-lp" className="font-bold text-slate-200">{isAr ? 'مرشح التردد المنخفض (LP):' : 'Low-Pass Filter:'}</label>
            <span className="font-mono tabular-nums text-cyan-300 font-bold">{lowPassHz} Hz</span>
          </div>
          <input
            id="et-imp-lp"
            data-testid="et-imp-lp-slider"
            type="range"
            min={20}
            max={500}
            step={10}
            value={lowPassHz}
            onChange={(e) => setLowPassHz(parseInt(e.target.value, 10) || 300)}
            className="w-full accent-cyan-400 cursor-pointer"
          />
        </div>

        <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
          <div className="flex justify-between text-xs">
            <label htmlFor="et-imp-speed" className="font-bold text-slate-200">{isAr ? 'سرعة المسح:' : 'Scan Speed:'}</label>
            <span className="font-mono tabular-nums text-emerald-300 font-bold">{scanSpeedMs.toFixed(1)} m/s</span>
          </div>
          <input
            id="et-imp-speed"
            data-testid="et-imp-speed-slider"
            type="range"
            min={0.2}
            max={2.0}
            step={0.1}
            value={scanSpeedMs}
            onChange={(e) => setScanSpeedMs(parseFloat(e.target.value) || 1.0)}
            className="w-full accent-emerald-400 cursor-pointer"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
          <div className="text-[11px] font-bold text-slate-300 mb-2 flex items-center justify-between">
            <span>{isAr ? 'مستوى الممانعة المركبة (R مقابل XL)' : 'Complex Impedance Plane (R vs XL)'}</span>
            <span className="font-mono text-xs text-amber-300 tabular-nums">
              {sim.isLiftOffHorizontal ? (isAr ? 'Lift-Off أفقي ✓' : 'Lift-Off Horizontal ✓') : `LO: ${sim.liftOffRotatedDeg}°`}
            </span>
          </div>
          <svg
            data-testid="et-imp-plane-svg"
            viewBox="0 0 220 200"
            className="w-full h-48"
            role="img"
            aria-label={isAr ? 'مستوى الممانعة المركبة للتيارات الدوامية' : 'Complex impedance plane'}
          >
            <line x1={18} y1={100} x2={202} y2={100} stroke="#334155" strokeDasharray="3 3" />
            <line x1={110} y1={14} x2={110} y2={186} stroke="#334155" strokeDasharray="3 3" />
            <text x={196} y={95} fill="#64748b" fontSize="9" fontFamily="monospace">R</text>
            <text x={115} y={24} fill="#64748b" fontSize="9" fontFamily="monospace">XL</text>
            {/* Reference Lift-Off vector */}
            <line x1={110} y1={100} x2={sim.liftTipX} y2={sim.liftTipY} stroke="#64748b" strokeWidth={1.6} className="sim-dash-flow sim-smooth-geom" />
            {/* Phase sweep arc */}
            <circle cx={110} cy={100} r={46} fill="none" stroke="#1e293b" strokeWidth={1} strokeDasharray="4 4" className="sim-spin-slow" />
            {/* Active Signal Loop */}
            <line x1={110} y1={100} x2={sim.tipX} y2={sim.tipY} stroke="#22d3ee" strokeWidth={2.5} className="sim-smooth-geom" />
            <circle cx={sim.tipX} cy={sim.tipY} r={10} fill="none" stroke="#fbbf24" strokeOpacity={0.5} strokeWidth={1.5} className="sim-heat-ripple sim-smooth-geom" />
            <circle cx={sim.tipX} cy={sim.tipY} r={4.5} fill="#fbbf24" className="sim-pulse-glow sim-smooth-geom" />
            <circle cx={110} cy={100} r={3.5} fill="#e2e8f0" />
            <text x={14} y={188} fill="#94a3b8" fontSize="9" fontFamily="monospace">
              Phase: {sim.displayedDeg}° | Depth lag ~45°/δ
            </text>
          </svg>
        </div>

        <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
          <div className="text-[11px] font-bold text-slate-300 mb-2 flex items-center justify-between">
            <span>{isAr ? 'تشوه السعة والطور بالمرشحات' : 'Filter Attenuation & Phase Skew'}</span>
            <span className="font-mono text-xs text-cyan-300 tabular-nums">{sim.retentionPct}% Amp</span>
          </div>
          <svg
            data-testid="et-imp-filter-svg"
            viewBox="0 0 288 156"
            className="w-full h-48"
            role="img"
            aria-label={isAr ? 'تأثير المرشحات على إشارة العيب' : 'Unfiltered vs filtered eddy current flaw pulse'}
          >
            <line x1={14} y1={74} x2={274} y2={74} stroke="#1e293b" />
            <line x1={18} y1={24} x2={18} y2={132} stroke="#fbbf24" strokeOpacity={0.28} strokeWidth={1.4} strokeDasharray="3 3" className="sim-scan-sweep-x" />
            <path d={sim.rawPath} fill="none" stroke="#64748b" strokeWidth={1.8} className="sim-dash-flow sim-smooth-geom" />
            <path d={sim.filtPath} fill="none" stroke="#fbbf24" strokeWidth={2.5} className="sim-smooth-geom" />
            <path d={sim.filtPath} fill="none" stroke="#fde68a" strokeOpacity={0.45} strokeWidth={3.5} className="sim-dash-flow-fast sim-smooth-geom" />
            <text x={18} y={20} fill="#94a3b8" fontSize="9" fontFamily="monospace">
              Dashed: Raw | Gold: Filtered ({sim.retentionPct}%)
            </text>
          </svg>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-3 text-center">
        <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
          <span className="text-[11px] text-slate-400 block">{isAr ? 'زاوية الطور الظاهرة' : 'Displayed Phase Angle'}</span>
          <span className="text-xl font-black font-mono tabular-nums text-amber-300">{sim.displayedDeg}°</span>
        </div>
        <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
          <span className="text-[11px] text-slate-400 block">{isAr ? 'بقاء السعة بعد الترشيح' : 'Amplitude Retention'}</span>
          <span className="text-xl font-black font-mono tabular-nums text-cyan-300">{sim.retentionPct}%</span>
        </div>
        <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
          <span className="text-[11px] text-slate-400 block">{isAr ? 'انزياح الطور بالمرشح' : 'Filter Phase Distortion'}</span>
          <span className="text-xl font-black font-mono tabular-nums text-rose-300">{sim.filterPhaseSkewDeg > 0 ? `+${sim.filterPhaseSkewDeg}` : sim.filterPhaseSkewDeg}°</span>
        </div>
      </div>

      {sim.overFiltered && (
        <div
          data-testid="et-imp-overfilter-warning"
          className="rounded-xl border border-rose-500/50 bg-rose-950/35 p-3 text-xs text-rose-100 flex items-center gap-2"
        >
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>
            {isAr
              ? 'تحذير ترشيح مفرط: إعداد المرشحات يُضعف السعة بأكثر من 30% أو يُزيح الطور؛ قد يختفي عيب صغير أو يتشوه تقدير العمق!'
              : 'Over-filtering warning: filter settings attenuate amplitude or skew phase enough to miss small flaws or bias depth sizing!'}
          </span>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 3. APPLICATIONS LAB: CRACK ORIENTATION, TUBE PLUGGING & METROLOGY
 * ========================================================================== */
type AppMode = 'crack_orientation' | 'tube_plugging' | 'metrology';
type TubeIndication = 'support_baffle' | 'od_18' | 'id_32' | 'od_52' | 'axial_crack';

const ApplicationsCrackTubeLab: React.FC<{ isAr: boolean; topicFocus?: string }> = ({ isAr, topicFocus }) => {
  const lockedMode: AppMode | null =
    topicFocus === 'crack_orientation'
      ? 'crack_orientation'
      : topicFocus === 'tube_plugging'
      ? 'tube_plugging'
      : topicFocus === 'metrology'
      ? 'metrology'
      : null;

  const [mode, setMode] = useState<AppMode>(() => lockedMode ?? 'crack_orientation');
  useEffect(() => {
    if (lockedMode) setMode(lockedMode);
  }, [lockedMode]);
  const [crackAngleDeg, setCrackAngleDeg] = useState<number>(15);
  const [crackDepthMm, setCrackDepthMm] = useState<number>(1.2);
  const [twoPassScan, setTwoPassScan] = useState<boolean>(false);

  const [tubeIndication, setTubeIndication] = useState<TubeIndication>('od_52');
  const [bundlePluggedPct, setBundlePluggedPct] = useState<number>(8);

  const [alloyId, setAlloyId] = useState<string>('al_2024_t3');
  const [partTempC, setPartTempC] = useState<number>(38);
  const [paintUm, setPaintUm] = useState<number>(180);
  const [tempCompEnabled, setTempCompEnabled] = useState<boolean>(false);

  const crackSim = useMemo(() => {
    const rad = (crackAngleDeg * Math.PI) / 180;
    const pass1Pct = Math.round((0.12 + 0.85 * Math.abs(Math.sin(rad))) * Math.min(1, crackDepthMm / 1.4) * 100);
    const pass2Pct = Math.round((0.12 + 0.85 * Math.abs(Math.cos(rad))) * Math.min(1, crackDepthMm / 1.4) * 100);
    const effectivePct = twoPassScan ? Math.max(pass1Pct, pass2Pct) : pass1Pct;
    const missedRisk = effectivePct < 45;
    return { pass1Pct, pass2Pct, effectivePct, missedRisk };
  }, [crackAngleDeg, crackDepthMm, twoPassScan]);

  const tubeSim = useMemo(() => {
    const specs: Record<TubeIndication, { wallPct: number; phaseDeg: number; verdict: 'ACCEPT' | 'MONITOR' | 'PLUG' | 'GEOMETRIC'; ar: string; en: string }> = {
      support_baffle: { wallPct: 0, phaseDeg: 185, verdict: 'GEOMETRIC', ar: 'إشارة لوح داعم هندسية متكررة — تُفحص بالمزج الترددي قبل التسجيل', en: 'Periodic Carbon Steel Support Plate — verify via frequency mix before logging flaw' },
      od_18: { wallPct: 18, phaseDeg: 112, verdict: 'ACCEPT', ar: 'تآكل خارجي 18% (< 20%) — مقبول ويُترك بالخدمة دون قيود (ASME Sec XI / API 510)', en: '18% OD Wall Loss (< 20%) — Acceptable for continued service without restriction' },
      id_32: { wallPct: 32, phaseDeg: 44, verdict: 'MONITOR', ar: 'تآكل داخلي 32% (20%–39%) — يُسجَّل ويُراقب في خطة الصيانة التنبؤية القادمة', en: '32% ID Wall Loss (20%–39%) — Record and monitor in predictive turnaround plan' },
      od_52: { wallPct: 52, phaseDeg: 138, verdict: 'PLUG', ar: 'تآكل خارجي 52% (≥ 40%) — حرج! يُلزم الكود بسد الأنبوب من الطرفين فوراً (Tube Plugging)', en: '52% OD Pit (≥ 40%) — Critical threshold! Immediate mechanical/hydraulic tube plugging required' },
      axial_crack: { wallPct: 65, phaseDeg: 72, verdict: 'PLUG', ar: 'شرخ حلقي/طولي — أي شرخ بالأنبوب يوجب السد الفوري بغض النظر عن عمقه', en: 'Axial/Circumferential Crack — Mandatory immediate plugging regardless of % depth' },
    };
    const item = specs[tubeIndication];
    const retubeAlert = bundlePluggedPct >= 15;
    const retubeWatch = bundlePluggedPct >= 10 && bundlePluggedPct < 15;
    return { ...item, retubeAlert, retubeWatch };
  }, [tubeIndication, bundlePluggedPct]);

  const metrologySim = useMemo(() => {
    const selectedAlloy = ET_ALLOYS.find((a) => a.id === alloyId) ?? ET_ALLOYS[0];
    const nominal = selectedAlloy.conductivityIacs;
    const driftDelta = (partTempC - 20) * -0.0038 * nominal;
    const measuredIacs = tempCompEnabled ? nominal : Math.max(0.5, nominal + driftDelta);
    const estCoatingUm = Math.round(paintUm * (1 + (tempCompEnabled ? 0.01 : 0.04)));
    return {
      selectedAlloy,
      nominal,
      measuredIacs: Math.round(measuredIacs * 100) / 100,
      estCoatingUm,
      tempErrorPct: tempCompEnabled ? 0 : Math.round((Math.abs(driftDelta) / nominal) * 1000) / 10,
    };
  }, [alloyId, partTempC, paintUm, tempCompEnabled]);

  const modeTabs: Array<{ id: AppMode; ar: string; en: string }> = [
    { id: 'crack_orientation', ar: '1. اتجاه الشروخ السطحية', en: '1. Surface Crack Angle' },
    { id: 'tube_plugging', ar: '2. فحص الأنابيب (ASME/API)', en: '2. Tube Plugging Codes' },
    { id: 'metrology', ar: '3. قياس التوصيلية والطلاء', en: '3. %IACS & Coating' },
  ];

  return (
    <div className="space-y-4">
      {!lockedMode && (
        <div className="flex flex-wrap gap-2">
          {modeTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`et-app-mode-${item.id}`}
              aria-pressed={mode === item.id}
              onClick={() => setMode(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                mode === item.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-[#0e1233] text-slate-200 border-[#29315b] hover:border-amber-400/50'
              }`}
            >
              {isAr ? item.ar : item.en}
            </button>
          ))}
        </div>
      )}

      {mode === 'crack_orientation' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-app-crack-angle" className="font-bold text-slate-200">{isAr ? 'زاوية الشق مقابل التيار:' : 'Crack Angle vs Current:'}</label>
                <span className="font-mono tabular-nums text-amber-300 font-bold">{crackAngleDeg}°</span>
              </div>
              <input
                id="et-app-crack-angle"
                data-testid="et-app-crack-angle-slider"
                type="range"
                min={0}
                max={90}
                value={crackAngleDeg}
                onChange={(e) => setCrackAngleDeg(parseInt(e.target.value, 10) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400 block">{isAr ? '0° موازٍ للتيار | 90° عمودي قاطع' : '0° Parallel | 90° Perpendicular'}</span>
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-app-crack-depth" className="font-bold text-slate-200">{isAr ? 'عمق الشق:' : 'Crack Depth:'}</label>
                <span className="font-mono tabular-nums text-cyan-300 font-bold">{crackDepthMm.toFixed(1)} mm</span>
              </div>
              <input
                id="et-app-crack-depth"
                type="range"
                min={0.2}
                max={3.0}
                step={0.1}
                value={crackDepthMm}
                onChange={(e) => setCrackDepthMm(parseFloat(e.target.value) || 1.0)}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] flex flex-col justify-center gap-2">
              <button
                type="button"
                data-testid="et-app-twopass-btn"
                aria-pressed={twoPassScan}
                onClick={() => setTwoPassScan((v) => !v)}
                className={`px-3 py-2 rounded-xl text-xs font-black border transition ${
                  twoPassScan
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                    : 'bg-[#090c22] text-slate-200 border-[#29315b]'
                }`}
              >
                {twoPassScan
                  ? (isAr ? '✓ مسح باتجاهين متعامدين (X+Y)' : '✓ 2-Pass Orthogonal Scan (X+Y)')
                  : (isAr ? 'تفعيل المسح المتعامد (X+Y)' : 'Enable 2-Pass Orthogonal Scan')}
              </button>
            </div>
          </div>

          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3 flex flex-col sm:flex-row items-center gap-4">
            <svg
              data-testid="et-app-crack-svg"
              viewBox="0 0 220 150"
              className="w-56 h-36 shrink-0"
              role="img"
              aria-label={isAr ? 'اتجاه الشق مقابل حلقات التيارات الدوامية' : 'Crack angle vs circular eddy loops'}
            >
              <circle cx={110} cy={75} r={54} fill="none" stroke="#38bdf8" strokeWidth={1.6} strokeDasharray="5 3" className="sim-spin-slow" />
              <circle cx={110} cy={75} r={34} fill="none" stroke="#22d3ee" strokeWidth={1.4} strokeDasharray="6 4" className="sim-spin-reverse" />
              {twoPassScan && (
                <ellipse cx={110} cy={75} rx={58} ry={22} fill="none" stroke="#34d399" strokeWidth={1.2} className="sim-dash-flow" />
              )}
              <g transform={`translate(110 75) rotate(${90 - crackAngleDeg})`} style={{ transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)' }}>
                <line x1={0} y1={-40} x2={0} y2={40} stroke="#f43f5e" strokeWidth={4} strokeLinecap="round" className={crackSim.missedRisk ? '' : 'sim-pulse-glow'} />
              </g>
            </svg>
            <div className="space-y-2 text-xs">
              <div className="font-mono text-lg font-black text-amber-300 tabular-nums">
                {isAr ? 'اعتراض المسار الحثي:' : 'Eddy Loop Interruption:'} {crackSim.effectivePct}%
              </div>
              <p className="text-slate-300 leading-6">
                {crackSim.missedRisk
                  ? (isAr
                      ? 'شق موازٍ تقريباً لخطوط التيار — إشارته ضعيفة جداً في المسح الأحادي! فعّل المسح باتجاهين متعامدين لضمان قطعه.'
                      : 'Crack is nearly parallel to eddy current streamlines — weak single-pass signal! Enable 2-pass orthogonal scanning.')
                  : (isAr
                      ? 'قاطعت خطوط التيار مسار الشق بفاعلية عالية، ما يرفع المقاومة الظاهرة ويُصدر إشارة كشف واضحة.'
                      : 'Eddy currents strongly intersect the crack plane, elevating coil resistance and producing a high-SNR crack signal.')}
              </p>
            </div>
          </div>
        </div>
      )}

      {mode === 'tube_plugging' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {([
              { id: 'support_baffle', ar: 'لوح تثبيت (Support)', en: 'Support Plate' },
              { id: 'od_18', ar: '18% تآكل خارجي', en: '18% OD Thinning' },
              { id: 'id_32', ar: '32% تآكل داخلي', en: '32% ID Wall Loss' },
              { id: 'od_52', ar: '52% تنقير خارجي', en: '52% OD Pit' },
              { id: 'axial_crack', ar: 'شرخ طولي', en: 'Axial Crack' },
            ] as const).map((item) => (
              <button
                key={item.id}
                type="button"
                data-testid={`et-app-tube-ind-${item.id}`}
                aria-pressed={tubeIndication === item.id}
                onClick={() => setTubeIndication(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  tubeIndication === item.id
                    ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                    : 'bg-[#0e1233] text-slate-200 border-[#29315b]'
                }`}
              >
                {isAr ? item.ar : item.en}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-app-bundle-pct" className="font-bold text-slate-200">
                  {isAr ? 'نسبة الأنابيب المسدودة بالحزمة:' : 'Bundle Plugged Tubes %:'}
                </label>
                <span className="font-mono tabular-nums text-amber-300 font-bold">{bundlePluggedPct}%</span>
              </div>
              <input
                id="et-app-bundle-pct"
                data-testid="et-app-bundle-pct-slider"
                type="range"
                min={0}
                max={20}
                step={1}
                value={bundlePluggedPct}
                onChange={(e) => setBundlePluggedPct(parseInt(e.target.value, 10) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
              <span className="text-[10px] text-slate-400 block">
                {isAr ? 'الحد التحذيري لاستبدال الحزمة (Retubing): 10% – 15%' : 'Bundle Retubing Threshold: > 10–15%'}
              </span>
            </div>

            <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3 flex items-center justify-between">
              <svg
                data-testid="et-app-tube-svg"
                viewBox="0 0 180 90"
                className="w-44 h-24"
                role="img"
                aria-label={isAr ? 'طور الإشارة في الأنبوب' : 'Tube OD/ID phase response'}
              >
                <rect x={10} y={14} width={160} height={14} fill="#334155" />
                <rect x={10} y={62} width={160} height={14} fill="#334155" />
                <line x1={14} y1={45} x2={166} y2={45} stroke="#22d3ee" strokeOpacity={0.35} strokeWidth={1.5} className="sim-dash-flow-fast" />
                {tubeIndication !== 'support_baffle' && (
                  <>
                    <circle
                      cx={90}
                      cy={tubeIndication === 'id_32' ? 62 : 14}
                      r={tubeIndication === 'od_18' ? 8 : 12}
                      fill="none"
                      stroke={tubeSim.verdict === 'PLUG' ? '#f43f5e' : '#fbbf24'}
                      strokeOpacity={0.6}
                      strokeWidth={1.4}
                      className="sim-heat-ripple sim-smooth-geom"
                    />
                    <circle
                      cx={90}
                      cy={tubeIndication === 'id_32' ? 62 : 14}
                      r={tubeIndication === 'od_18' ? 4 : 7}
                      fill={tubeSim.verdict === 'PLUG' ? '#f43f5e' : '#fbbf24'}
                      className="sim-pulse-glow sim-smooth-geom"
                    />
                  </>
                )}
                <text x={90} y={48} textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">
                  Phase {tubeSim.phaseDeg}° · {tubeSim.wallPct}% WL
                </text>
              </svg>
              <div className="text-end font-mono">
                <span className="text-[10px] text-slate-400 block">{isAr ? 'قرار الكود' : 'Code Verdict'}</span>
                <span
                  data-testid="et-app-tube-verdict"
                  className={`text-sm font-black ${
                    tubeSim.verdict === 'PLUG'
                      ? 'text-rose-400'
                      : tubeSim.verdict === 'MONITOR'
                      ? 'text-amber-300'
                      : 'text-emerald-300'
                  }`}
                >
                  {tubeSim.verdict}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`rounded-xl border p-3 text-xs leading-6 ${
              tubeSim.verdict === 'PLUG' || tubeSim.retubeAlert
                ? 'bg-rose-950/35 border-rose-500/50 text-rose-100'
                : tubeSim.verdict === 'MONITOR' || tubeSim.retubeWatch
                ? 'bg-amber-950/30 border-amber-500/40 text-amber-100'
                : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
            }`}
          >
            <p className="font-bold">{isAr ? tubeSim.ar : tubeSim.en}</p>
            {(tubeSim.retubeAlert || tubeSim.retubeWatch) && (
              <p className="mt-1 text-[11px] font-mono">
                {tubeSim.retubeAlert
                  ? (isAr ? `⚠ تجاوزت نسبة السد ${bundlePluggedPct}% (≥15%): يلزم تقييم استبدال الحزمة بالكامل (Retubing)!` : `⚠ Plugged ratio ${bundlePluggedPct}% (≥15%): Mandatory Bundle Retubing Evaluation!`)
                  : (isAr ? `تنبيه الكود: نسبة السد ${bundlePluggedPct}% دخلت نطاق 10%–15% — راجع كفاءة التبادل الحراري.` : `Code Watch: ${bundlePluggedPct}% plugged (10–15% range) — evaluate thermal capacity & retube plan.`)}
              </p>
            )}
          </div>
        </div>
      )}

      {mode === 'metrology' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-4 gap-3">
            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759]">
              <label htmlFor="et-app-alloy" className="text-xs font-bold text-slate-200 block mb-1">
                {isAr ? 'المعدن / السبيكة (13 معدن هندسي):' : 'Engineering Metal (13 Alloys):'}
              </label>
              <select
                id="et-app-alloy"
                data-testid="et-app-alloy-select"
                value={alloyId}
                onChange={(e) => setAlloyId(e.target.value)}
                className="w-full bg-[#090c22] border border-[#29315b] rounded-lg px-2 py-1.5 text-xs text-white"
              >
                {ET_ALLOYS.map((al) => (
                  <option key={al.id} value={al.id}>
                    {isAr ? al.nameAr : al.nameEn} ({al.conductivityIacs}% IACS · μr={al.relativePermeability})
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-app-temp" className="font-bold text-slate-200">{isAr ? 'حرارة القطعة:' : 'Part Temp:'}</label>
                <span className="font-mono tabular-nums text-amber-300 font-bold">{partTempC}°C</span>
              </div>
              <input
                id="et-app-temp"
                data-testid="et-app-temp-slider"
                type="range"
                min={10}
                max={65}
                value={partTempC}
                onChange={(e) => setPartTempC(parseInt(e.target.value, 10) || 20)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>
            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] space-y-1">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-app-paint" className="font-bold text-slate-200">{isAr ? 'سماكة الطلاء:' : 'Paint Thickness:'}</label>
                <span className="font-mono tabular-nums text-cyan-300 font-bold">{paintUm} µm</span>
              </div>
              <input
                id="et-app-paint"
                data-testid="et-app-paint-slider"
                type="range"
                min={0}
                max={1500}
                step={20}
                value={paintUm}
                onChange={(e) => setPaintUm(parseInt(e.target.value, 10) || 0)}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
            <div className="bg-[#0e1233] p-3 rounded-2xl border border-[#1e2759] flex items-center">
              <button
                type="button"
                data-testid="et-app-tempcomp-btn"
                aria-pressed={tempCompEnabled}
                onClick={() => setTempCompEnabled((v) => !v)}
                className={`w-full py-2 px-2.5 rounded-lg text-xs font-bold border transition ${
                  tempCompEnabled
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                    : 'bg-[#090c22] text-slate-200 border-[#29315b]'
                }`}
              >
                {tempCompEnabled ? (isAr ? '✓ تعويض الحرارة مفعّل' : '✓ Temp Comp ON') : (isAr ? 'تفعيل تعويض الحرارة (20°C)' : 'Enable Temp Comp (20°C)')}
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 text-center">
            <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
              <span className="text-[11px] text-slate-400 block">{isAr ? 'التوصيلية المقاسة' : 'Measured %IACS'}</span>
              <span className="text-xl font-black font-mono tabular-nums text-amber-300">{metrologySim.measuredIacs}%</span>
            </div>
            <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
              <span className="text-[11px] text-slate-400 block">{isAr ? 'سماكة الطلاء المقدّرة' : 'Measured Coating'}</span>
              <span className="text-xl font-black font-mono tabular-nums text-cyan-300">{metrologySim.estCoatingUm} µm</span>
            </div>
            <div className="bg-[#0e1233] border border-[#1e2759] rounded-xl p-3">
              <span className="text-[11px] text-slate-400 block">{isAr ? 'خطأ الحرارة المتبقي' : 'Thermal Drift Error'}</span>
              <span className="text-xl font-black font-mono tabular-nums text-emerald-300">{metrologySim.tempErrorPct}%</span>
            </div>
          </div>

          {/* Selected Metal Recommended Eddyfi Technique, Probe & Caution */}
          <div
            data-testid="et-app-metal-technique-card"
            className="rounded-xl border border-cyan-500/35 bg-[#070b22] p-3.5 text-xs space-y-1.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono">
              <span className="font-bold text-cyan-300">
                {isAr
                  ? `التقنية المعتمدة للمعدن: ${metrologySim.selectedAlloy.recommendedTechAr}`
                  : `Recommended Tech: ${metrologySim.selectedAlloy.recommendedTechEn}`}
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/40 text-amber-300">
                μr={metrologySim.selectedAlloy.relativePermeability} · ρ={metrologySim.selectedAlloy.resistivityMicroOhmCm} μΩ·cm
              </span>
            </div>
            <div className="text-slate-200">
              <strong className="text-amber-300">{isAr ? 'المجس والتوصيل: ' : 'Probe & Hookup: '}</strong>
              {isAr ? metrologySim.selectedAlloy.recommendedProbeAr : metrologySim.selectedAlloy.recommendedProbeEn}
            </div>
            <div className="text-slate-400">
              {isAr ? metrologySim.selectedAlloy.pitfallNoteAr : metrologySim.selectedAlloy.pitfallNoteEn}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 4. ADVANCED ET LAB: MULTI-FREQ, PEC, RFT, EDDYFI ECA/TECA, NFT/MFL/IRIS & LIMITS
 * ========================================================================== */
type AdvMode =
  | 'multifreq_mix'
  | 'pec_cui'
  | 'rft_steel'
  | 'eddyfi_eca_teca'
  | 'nft_mfl_iris'
  | 'explicit_limits';

const ET_EXPLICIT_LIMITS = [
  { id: 'conductive_only', ar: 'يقتصر على المواد الموصلة كهربائياً فقط (لا يصلح للـ PVC/الخرسانة).', en: 'Conductive materials only (inapplicable to plastics, ceramics, or concrete).' },
  { id: 'skin_depth_cap', ar: 'عمق الاختراق محدود بـ ~3δ مالم تُستخدم تقنيات PEC أو RFT.', en: 'Penetration depth is bounded by ~3δ unless PEC or RFT is applied.' },
  { id: 'permeability_noise', ar: 'تغير النفاذية المغناطيسية μr في الفولاذ الكربوني يرفع الضوضاء ويتطلب تشبعاً مغناطيسياً أو RFT/TECA.', en: 'Permeability μr swings in carbon steel generate heavy noise without DC saturation, TECA™, or RFT.' },
  { id: 'crack_orientation', ar: 'الشروخ الموازية لمسار التيار تعطي إشارة ضعيفة — يلزم مسح بمسارين متعامدين أو مصفوفة ECA.', en: 'Cracks parallel to eddy streamlines produce weak signals — scan in two orthogonal passes or use ECA array.' },
  { id: 'liftoff_geometry', ar: 'تغير الرفع والحواف وألواح الدعم يُحدث إشارات هندسية يجب عزلها بالطور أو المزج الترددي.', en: 'Lift-off, plate edges, and support plates create geometric signals requiring phase/mix separation.' },
  { id: 'ref_calibration', ar: 'زاوية الطور تُقدّر العمق نسبياً فقط وتستلزم معايرة كل 2–4 ساعات على كتلة مطابقة.', en: 'Phase lag estimates relative depth only; requires 2–4 hour verification on a matching reference standard.' },
] as const;

const AdvancedMultiFreqPecRftLab: React.FC<{ isAr: boolean; topicFocus?: string }> = ({ isAr, topicFocus }) => {
  const lockedMode: AdvMode | null =
    topicFocus === 'multifreq_mix'
      ? 'multifreq_mix'
      : topicFocus === 'pec_cui'
      ? 'pec_cui'
      : topicFocus === 'rft_steel'
      ? 'rft_steel'
      : topicFocus === 'eddyfi_eca_teca'
      ? 'eddyfi_eca_teca'
      : topicFocus === 'nft_mfl_iris'
      ? 'nft_mfl_iris'
      : topicFocus === 'explicit_limits'
      ? 'explicit_limits'
      : null;

  const [mode, setMode] = useState<AdvMode>(() => lockedMode ?? 'multifreq_mix');
  useEffect(() => {
    if (lockedMode) setMode(lockedMode);
  }, [lockedMode]);
  const [mixGain, setMixGain] = useState<number>(0.75);
  const [mixPhaseOffsetDeg, setMixPhaseOffsetDeg] = useState<number>(0);

  const [insulMm, setInsulMm] = useState<number>(45);
  const [pecWallMm, setPecWallMm] = useState<number>(8.5);

  const [rftSpacingD, setRftSpacingD] = useState<number>(2.5);
  const [eddyfiTechMode, setEddyfiTechMode] = useState<'iflex_eca' | 'defhi_tube' | 'sharck_teca'>('sharck_teca');
  const [coatingThicknessMm, setCoatingThicknessMm] = useState<number>(2.5);
  const [tubeSteelTech, setTubeSteelTech] = useState<'nft_finfan' | 'mfl_array' | 'iris_ut'>('nft_finfan');

  const [checkedLimits, setCheckedLimits] = useState<Record<string, boolean>>({
    conductive_only: true,
    skin_depth_cap: true,
  });

  const mixSim = useMemo(() => {
    const optimalGain = 1.18;
    const optimalPhase = 14;
    const gainErr = Math.abs(mixGain - optimalGain);
    const phaseErr = Math.abs(mixPhaseOffsetDeg - optimalPhase) / 35;
    const residualRatio = Math.min(1, Math.sqrt(gainErr * gainErr + phaseErr * phaseErr));
    const suppressionPct = Math.max(0, Math.round((1 - residualRatio) * 100));

    const ch1Pts: string[] = [];
    const mixPts: string[] = [];
    for (let i = 0; i <= 48; i++) {
      const x = 14 + (i / 48) * 260;
      const uBaffle = (i - 22) / 3.8;
      const uFlaw = (i - 29) / 2.2;
      const baffle = Math.exp(-(uBaffle * uBaffle) / 2) * 0.92;
      const flaw = Math.exp(-(uFlaw * uFlaw) / 2) * 0.36;

      const y1 = 84 - (baffle + flaw) * 62;
      const residualBaffle = baffle * residualRatio;
      const preservedFlaw = flaw * (0.94 - gainErr * 0.15);
      const yMix = 84 - (residualBaffle + preservedFlaw) * 62;

      ch1Pts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y1.toFixed(1)}`);
      mixPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yMix.toFixed(1)}`);
    }

    return {
      suppressionPct,
      flawSnrClear: suppressionPct >= 80,
      ch1Path: ch1Pts.join(' '),
      mixPath: mixPts.join(' '),
    };
  }, [mixGain, mixPhaseOffsetDeg]);

  const pecSim = useMemo(() => {
    const nominalWall = 12.0;
    const wallLossPct = Math.max(0, Math.round(((nominalWall - pecWallMm) / nominalWall) * 100));
    const nomPts: string[] = [];
    const curPts: string[] = [];
    for (let i = 0; i <= 32; i++) {
      const x = 20 + (i / 32) * 250;
      const tNorm = i / 32;
      const yNom = 22 + Math.pow(tNorm, 1.35) * 96;
      const kneeFactor = 1.0 + (nominalWall - pecWallMm) * 0.14 + insulMm * 0.002;
      const yCur = Math.min(126, 22 + Math.pow(tNorm * kneeFactor, 1.45) * 96);
      nomPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yNom.toFixed(1)}`);
      curPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yCur.toFixed(1)}`);
    }
    return {
      wallLossPct,
      nomPath: nomPts.join(' '),
      curPath: curPts.join(' '),
    };
  }, [insulMm, pecWallMm]);

  const rftSim = useMemo(() => {
    const isRemoteFieldZone = rftSpacingD >= 2.0;
    const directFieldPct = Math.round(Math.exp(-rftSpacingD * 1.45) * 100);
    const throughWallSensitivityPct = isRemoteFieldZone ? 96 : Math.round(35 + (rftSpacingD / 2) * 45);
    return { isRemoteFieldZone, directFieldPct, throughWallSensitivityPct };
  }, [rftSpacingD]);

  const checkedCount = ET_EXPLICIT_LIMITS.filter((item) => checkedLimits[item.id]).length;

  const modeTabs: Array<{ id: AdvMode; ar: string; en: string }> = [
    { id: 'multifreq_mix', ar: '1. المزج متعدد الترددات (Mix)', en: '1. Multi-Freq Mixing' },
    { id: 'pec_cui', ar: '2. التيار النبضي (PEC CUI)', en: '2. Pulsed ET (PEC)' },
    { id: 'rft_steel', ar: '3. الحقل البعيد (RFT)', en: '3. Remote Field (RFT)' },
    { id: 'eddyfi_eca_teca', ar: '4. مصفوفات Eddyfi (ECA & Sharck™)', en: '4. Eddyfi Arrays (ECA & Sharck™)' },
    { id: 'nft_mfl_iris', ar: '5. NFT و MFL Array و IRIS UT', en: '5. NFT, MFL Array & IRIS UT' },
    { id: 'explicit_limits', ar: '6. الحدود الصريحة والأجهزة', en: '6. Limits & Fleet' },
  ];

  return (
    <div className="space-y-4">
      {!lockedMode && (
        <div className="flex flex-wrap gap-2">
          {modeTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`et-adv-mode-${item.id}`}
              aria-pressed={mode === item.id}
              onClick={() => setMode(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                mode === item.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-[#0e1233] text-slate-200 border-[#29315b] hover:border-amber-400/50'
              }`}
            >
              {isAr ? item.ar : item.en}
            </button>
          ))}
        </div>
      )}

      {mode === 'multifreq_mix' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-adv-mix-gain" className="font-bold text-slate-200">{isAr ? 'معامل المزج k (f1 - k·f2):' : 'Mix Ratio k (f1 - k·f2):'}</label>
                <span className="font-mono tabular-nums text-amber-300 font-bold">{mixGain.toFixed(2)}</span>
              </div>
              <input
                id="et-adv-mix-gain"
                data-testid="et-adv-mix-gain-slider"
                type="range"
                min={0.2}
                max={2.0}
                step={0.02}
                value={mixGain}
                onChange={(e) => setMixGain(parseFloat(e.target.value) || 1.0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-adv-mix-phase" className="font-bold text-slate-200">{isAr ? 'إزاحة طور المزج:' : 'Mix Phase Offset:'}</label>
                <span className="font-mono tabular-nums text-cyan-300 font-bold">{mixPhaseOffsetDeg}°</span>
              </div>
              <input
                id="et-adv-mix-phase"
                data-testid="et-adv-mix-phase-slider"
                type="range"
                min={-45}
                max={45}
                step={1}
                value={mixPhaseOffsetDeg}
                onChange={(e) => setMixPhaseOffsetDeg(parseInt(e.target.value, 10) || 0)}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] flex items-center">
              <button
                type="button"
                data-testid="et-adv-automix-btn"
                onClick={() => {
                  setMixGain(1.18);
                  setMixPhaseOffsetDeg(14);
                }}
                className="w-full py-2 px-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-black transition"
              >
                {isAr ? 'ضبط تلقائي وإلغاء لوح الدعم' : 'Auto-Mix Null Support Plate'}
              </button>
            </div>
          </div>

          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
            <div className="text-[11px] font-bold text-slate-300 mb-2 flex items-center justify-between">
              <span>{isAr ? 'مقارنة القناة المفردة (160 kHz) مقابل قناة المزج (Mix)' : 'Single Ch1 (160 kHz) vs Subtracted Mix Channel'}</span>
              <span data-testid="et-adv-mix-suppression" className="font-mono text-emerald-300 tabular-nums">
                {isAr ? `كبت لوح التثبيت: ${mixSim.suppressionPct}%` : `Baffle Suppression: ${mixSim.suppressionPct}%`}
              </span>
            </div>
            <svg
              data-testid="et-adv-mix-svg"
              viewBox="0 0 288 120"
              className="w-full h-36"
              role="img"
              aria-label={isAr ? 'مخطط إلغاء إشارة لوح التثبيت بالمزج متعدد الترددات' : 'Multi-frequency baffle cancellation trace'}
            >
              <line x1={14} y1={84} x2={274} y2={84} stroke="#1e293b" />
              <path d={mixSim.ch1Path} fill="none" stroke="#64748b" strokeWidth={1.8} strokeDasharray="4 3" />
              <path d={mixSim.mixPath} fill="none" stroke="#34d399" strokeWidth={2.5} className="sim-dash-flow" />
              <text x={18} y={18} fill="#94a3b8" fontSize="9" fontFamily="monospace">
                Dashed: Ch1 (Baffle + 35% Fretting) | Green: Mix Output
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === 'pec_cui' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-adv-pec-insul" className="font-bold text-slate-200">{isAr ? 'سماكة العزل الحراري والتغليف:' : 'Insulation + Aluminum Cladding:'}</label>
                <span className="font-mono tabular-nums text-amber-300 font-bold">{insulMm} mm</span>
              </div>
              <input
                id="et-adv-pec-insul"
                data-testid="et-adv-pec-insul-slider"
                type="range"
                min={0}
                max={100}
                step={5}
                value={insulMm}
                onChange={(e) => setInsulMm(parseInt(e.target.value, 10) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-adv-pec-wall" className="font-bold text-slate-200">{isAr ? 'السماكة المتبقية لجدار الفولاذ:' : 'Remaining Steel Wall:'}</label>
                <span className="font-mono tabular-nums text-cyan-300 font-bold">{pecWallMm.toFixed(1)} mm ({pecSim.wallLossPct}% loss)</span>
              </div>
              <input
                id="et-adv-pec-wall"
                data-testid="et-adv-pec-wall-slider"
                type="range"
                min={4.0}
                max={12.0}
                step={0.5}
                value={pecWallMm}
                onChange={(e) => setPecWallMm(parseFloat(e.target.value) || 8.0)}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
            <svg
              data-testid="et-adv-pec-svg"
              viewBox="0 0 288 136"
              className="w-full h-36"
              role="img"
              aria-label={isAr ? 'منحنى اضمحلال النبضة في PEC تحت العزل' : 'Pulsed eddy current decay curve under insulation'}
            >
              <line x1={20} y1={18} x2={20} y2={124} stroke="#334155" />
              <line x1={20} y1={124} x2={274} y2={124} stroke="#334155" />
              <path d={pecSim.nomPath} fill="none" stroke="#64748b" strokeWidth={2} strokeDasharray="4 3" />
              <path d={pecSim.curPath} fill="none" stroke="#fbbf24" strokeWidth={2.5} className="sim-dash-flow" />
              <text x={28} y={20} fill="#94a3b8" fontSize="9" fontFamily="monospace">
                PEC Decay (Log V vs t) · Dashed: 12mm Nominal · Gold: {pecWallMm.toFixed(1)}mm Wall
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === 'rft_steel' && (
        <div className="space-y-4">
          <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="et-adv-rft-spacing" className="font-bold text-slate-200">{isAr ? 'المسافة بين ملف الإثارة والاستقبال (قطر الأنبوب D):' : 'Exciter-Receiver Spacing (Tube OD Multiple):'}</label>
              <span className="font-mono tabular-nums text-amber-300 font-bold">{rftSpacingD.toFixed(1)} D</span>
            </div>
            <input
              id="et-adv-rft-spacing"
              data-testid="et-adv-rft-spacing-slider"
              type="range"
              min={1.0}
              max={3.5}
              step={0.1}
              value={rftSpacingD}
              onChange={(e) => setRftSpacingD(parseFloat(e.target.value) || 2.5)}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3">
            <svg
              data-testid="et-adv-rft-svg"
              viewBox="0 0 300 130"
              className="w-full h-36"
              role="img"
              aria-label={isAr ? 'مسار الحقل البعيد المزدوج في الأنابيب الحديدية' : 'RFT dual through-wall energy path in ferromagnetic tubing'}
            >
              <rect x={16} y={32} width={268} height={12} fill="#334155" />
              <rect x={16} y={86} width={268} height={12} fill="#334155" />
              {/* Exciter & Receiver */}
              <rect x={44} y={48} width={26} height={34} rx={3} fill="#f59e0b" opacity={0.85} className="sim-pulse-glow" />
              <rect x={70 + rftSpacingD * 50} y={48} width={26} height={34} rx={3} fill="#22d3ee" opacity={0.85} className="sim-pulse-glow" />
              {/* External 2-delta energy paths (top & bottom symmetry) */}
              <path
                d={`M 57 48 C 68 12, ${62 + rftSpacingD * 50} 12, ${83 + rftSpacingD * 50} 48`}
                fill="none"
                stroke="#34d399"
                strokeWidth={2.2}
                strokeDasharray="5 3"
                className="sim-dash-flow-fast sim-smooth-geom"
              />
              <path
                d={`M 57 82 C 68 118, ${62 + rftSpacingD * 50} 118, ${83 + rftSpacingD * 50} 82`}
                fill="none"
                stroke="#34d399"
                strokeOpacity={0.65}
                strokeWidth={1.8}
                strokeDasharray="5 3"
                className="sim-dash-flow-fast sim-smooth-geom"
              />
              <text x={150} y={118} textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
                {rftSim.isRemoteFieldZone
                  ? `Remote Field Zone (>=2.0D): Equal ID/OD sensitivity (${rftSim.throughWallSensitivityPct}%)`
                  : `Transition Zone (<2.0D): Direct flux interference (${rftSim.directFieldPct}%)`}
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === 'eddyfi_eca_teca' && (
        <div data-testid="et-adv-eddyfi-arrays-panel" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'sharck_teca', ar: 'Sharck™ TECA (لحام كربوني عبر الطلاء)', en: 'Sharck™ TECA (Painted Carbon Weld)' },
                { id: 'iflex_eca', ar: 'I-Flex® ECA (مصفوفة سطحية 32 قناة)', en: 'I-Flex® ECA (32-ch Surface Array)' },
                { id: 'defhi_tube', ar: 'DefHi® ECA (أنابيب مبادلات 64 قناة)', en: 'DefHi® ECA (64-ch Tubing Array)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`et-adv-eddyfi-sub-${opt.id}`}
                onClick={() => setEddyfiTechMode(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  eddyfiTechMode === opt.id
                    ? 'bg-cyan-400 text-slate-950 border-cyan-300'
                    : 'bg-[#0e1233] text-slate-200 border-[#29315b]'
                }`}
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-[#0e1233] p-3.5 rounded-2xl border border-[#1e2759] space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="et-adv-coat-mm" className="font-bold text-slate-200">
                  {isAr ? 'سماكة الطلاء / الحاجز (Paint Lift-Off):' : 'Coating / Barrier Thickness:'}
                </label>
                <span className="font-mono tabular-nums text-amber-300 font-bold">{coatingThicknessMm.toFixed(1)} mm</span>
              </div>
              <input
                id="et-adv-coat-mm"
                type="range"
                min={0}
                max={6.0}
                step={0.5}
                value={coatingThicknessMm}
                onChange={(e) => setCoatingThicknessMm(parseFloat(e.target.value) || 0)}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            <div className="bg-[#070b22] border border-[#1e2759] rounded-2xl p-3.5 text-xs space-y-1">
              <div className="font-mono text-cyan-300 font-bold">
                {eddyfiTechMode === 'sharck_teca'
                  ? 'Instrument: Eddyfi Reddy® + Magnifi® GO'
                  : 'Instrument: Eddyfi Ectane® 3 + Magnifi® 5.x'}
              </div>
              <p className="text-slate-300 leading-5">
                {eddyfiTechMode === 'sharck_teca'
                  ? isAr
                    ? `ملفات TECA المماسية تقيس شروخ قدم اللحام بالفولاذ الكربوني حتى سماكة طلاء ${coatingThicknessMm.toFixed(1)} مم مع كفاءة متبقية ${Math.max(45, Math.round(98 - coatingThicknessMm * 7))}% دون صنفرة.`
                    : `Tangential TECA coils size carbon steel weld toe cracks through ${coatingThicknessMm.toFixed(1)} mm paint with ${Math.max(45, Math.round(98 - coatingThicknessMm * 7))}% sensitivity—zero coating removal.`
                  : eddyfiTechMode === 'iflex_eca'
                  ? isAr
                    ? 'مصفوفة I-Flex® تتطابق مع الانحناءات وتنتج خريطة C-Scan بعرض 50 مم بسرعة تفوق مسبار القلم بـ 10 أضعاف.'
                    : 'Flexible I-Flex® PCB conforms to curved plates/nozzles and records a 50 mm C-Scan swath 10x faster than pencil probes.'
                  : isAr
                    ? 'مسبار DefHi® يستبدل المجس الدوار MRPC بـ 64 قناة متزامنة ترصد الشروخ الطولية والمحيطية بمرور سحب واحد.'
                    : 'DefHi® replaces mechanical MRPC rotation with 64 electronic channels capturing axial & circumferential cracks in a single pull.'}
              </p>
            </div>
          </div>

          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3" dir="ltr">
            <svg
              data-testid="et-adv-eddyfi-svg"
              viewBox="0 0 600 96"
              className="w-full h-24"
              role="img"
              aria-label={isAr ? 'مقطع مصفوفة Eddyfi ECA و TECA' : 'Eddyfi ECA / Sharck TECA array cross-section'}
            >
              <rect x="40" y="60" width="520" height="24" rx="3" fill="#1e293b" stroke="#475569" />
              {eddyfiTechMode === 'sharck_teca' && coatingThicknessMm > 0 && (
                <rect x="40" y={60 - Math.min(18, coatingThicknessMm * 3)} width="520" height={Math.min(18, coatingThicknessMm * 3)} fill="#0284c7" fillOpacity="0.45" />
              )}
              <line x1="300" y1="60" x2="300" y2="78" stroke="#f43f5e" strokeWidth="3.5" className="sim-pulse-glow" />
              {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                <rect key={idx} x={220 + idx * 24} y={eddyfiTechMode === 'sharck_teca' ? Math.max(18, 40 - coatingThicknessMm * 2.8) : 34} width="18" height="16" rx="2" fill={idx % 2 === 0 ? '#22d3ee' : '#f59e0b'} />
              ))}
              <ellipse cx="300" cy="64" rx="85" ry="10" fill="none" stroke="#34d399" strokeWidth="1.6" className="sim-dash-flow" />
              <text x="48" y="20" fill="#94a3b8" fontSize="9.5" fontFamily="monospace">
                {eddyfiTechMode === 'sharck_teca'
                  ? `TECA Tangential Coils · Paint Lift-Off ${coatingThicknessMm.toFixed(1)}mm`
                  : eddyfiTechMode === 'iflex_eca'
                  ? 'I-Flex 32-Ch Multiplexed Array C-Scan'
                  : 'DefHi 64-Ch Tube Array (Single Pull)'}
              </text>
            </svg>
          </div>
        </div>
      )}

      {mode === 'nft_mfl_iris' && (
        <div data-testid="et-adv-nft-mfl-iris-panel" className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'nft_finfan', ar: 'NFT (أنابيب زعانف Fin-Fan)', en: 'NFT (Fin-Fan Air Coolers)' },
                { id: 'mfl_array', ar: 'MFL Array (أنابيب حديدية/دوبلكس)', en: 'MFL Array (Carbon/Duplex Tubes)' },
                { id: 'iris_ut', ar: 'IRIS Rotary UT (القياس الدقيق ±0.1mm)', en: 'IRIS Rotary UT (±0.1mm Sizing)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-testid={`et-adv-steel-sub-${opt.id}`}
                onClick={() => setTubeSteelTech(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  tubeSteelTech === opt.id
                    ? 'bg-emerald-400 text-slate-950 border-emerald-300'
                    : 'bg-[#0e1233] text-slate-200 border-[#29315b]'
                }`}
              >
                {isAr ? opt.ar : opt.en}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-[#1e2759] bg-[#070b22] p-4 text-xs space-y-2">
            <div className="font-mono font-bold text-amber-300">
              {tubeSteelTech === 'nft_finfan'
                ? 'Near-Field Testing (NFT) — Ectane® 3 + Magnifi® 5.x'
                : tubeSteelTech === 'mfl_array'
                ? 'Magnetic Flux Leakage (MFL) — Ectane® 3 + High-Bias Permanent/EM Probe'
                : 'Internal Rotary Inspection System (IRIS UT) — Ectane® 3 + Water Turbine Mirror'}
            </div>
            <p className="text-slate-200 leading-6">
              {tubeSteelTech === 'nft_finfan'
                ? isAr
                  ? 'فحص الحقل القريب (NFT): يقتصر اختراق المجال على السطح الداخلي (ID) فقط في أنابيب المبردات الهوائية المصنوعة من الفولاذ الكربوني، وبالتالي يتجاهل تماماً زعانف الألومنيوم الخارجية التي تُربك RFT التقليدي.'
                  : 'Near-Field Testing (NFT) restricts flux penetration to the inner carbon-steel tube wall in fin-fan air coolers, completely ignoring external aluminum fins that confuse standard RFT.'
                : tubeSteelTech === 'mfl_array'
                ? isAr
                  ? 'تسرب الفيض المغناطيسي (MFL): يُشبع الجدار المغناطيسي للفولاذ الكربوني أو Duplex 2205 فيتسرب الفيض عند الحفر والتآكل، ويسمح بفحص حتى 10 أضعاف سرعة RFT في الأنابيب النظيفة.'
                  : 'MFL Array magnetically saturates carbon-steel and Duplex 2205 walls so pits leak flux to Hall/coil sensors—10x faster than RFT on unobstructed tubing.'
                : isAr
                  ? 'نظام IRIS بالموجات فوق الصوتية الدوارة: يستخدم توربين ماء يدور بمعدل 3000 RPM لقياس السماكة المتبقية وعمق كل نقرة OD/ID بدقة مطلقة ±0.1 ملم لتأكيد قرار السد أو عدمه.'
                  : 'IRIS Rotary UT spins a 45° acoustic mirror in clean water to deliver true ±0.1 mm quantitative OD/ID wall profiles—the definitive verification step before plugging marginal tubes.'}
            </p>
          </div>

          <div className="bg-[#050714] border border-[#1b224d] rounded-2xl p-3" dir="ltr">
            <svg
              data-testid="et-adv-steel-svg"
              viewBox="0 0 600 98"
              className="w-full h-24"
              role="img"
              aria-label={isAr ? 'مقطع فحص أنابيب الصلب NFT و MFL و IRIS' : 'Ferromagnetic tube inspection diagram (NFT, MFL Array, IRIS UT)'}
            >
              <rect x="40" y="24" width="520" height="12" fill="#334155" />
              <rect x="40" y="64" width="520" height="12" fill="#334155" />
              {tubeSteelTech === 'nft_finfan' && (
                <>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <rect key={i} x={100 + i * 75} y="10" width="8" height="14" fill="#64748b" />
                  ))}
                  <rect x="260" y="38" width="80" height="24" rx="4" fill="#0f172a" stroke="#38bdf8" />
                  <ellipse cx="300" cy="36" rx="46" ry="6" fill="none" stroke="#34d399" strokeWidth="1.8" className="sim-dash-flow" />
                  <text x="300" y="90" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">NFT: ID Flux Only — Aluminum Fins Ignored</text>
                </>
              )}
              {tubeSteelTech === 'mfl_array' && (
                <>
                  <path d="M 300 24 L 314 24 L 307 33 Z" fill="#f43f5e" />
                  <rect x="250" y="38" width="100" height="24" rx="4" fill="#0f172a" stroke="#f59e0b" />
                  <path d="M 260 36 Q 300 10 340 36" fill="none" stroke="#fbbf24" strokeWidth="2" className="sim-dash-flow-fast" />
                  <text x="300" y="90" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">MFL Array: Magnetic Saturation Pit Flux Leakage</text>
                </>
              )}
              {tubeSteelTech === 'iris_ut' && (
                <>
                  <rect x="260" y="39" width="80" height="22" rx="4" fill="#0f172a" stroke="#22d3ee" />
                  <line x1="300" y1="50" x2="300" y2="24" stroke="#22d3ee" strokeWidth="2.2" className="sim-dash-flow-fast" />
                  <line x1="300" y1="50" x2="300" y2="76" stroke="#22d3ee" strokeWidth="2.2" className="sim-dash-flow-fast" />
                  <text x="300" y="90" fill="#cbd5e1" fontSize="9.5" textAnchor="middle" fontFamily="monospace">IRIS Rotary UT: 3000 RPM Mirror (±0.1mm Wall Profile)</text>
                </>
              )}
            </svg>
          </div>
        </div>
      )}

      {mode === 'explicit_limits' && (
        <div className="space-y-3">
          <div className="grid sm:grid-cols-2 gap-2">
            {ET_EXPLICIT_LIMITS.map((item) => {
              const checked = !!checkedLimits[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`et-adv-limit-${item.id}`}
                  aria-pressed={checked}
                  onClick={() => setCheckedLimits((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                  className={`p-3 rounded-xl border text-start text-xs leading-5 transition flex items-start gap-2 ${
                    checked
                      ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                      : 'bg-[#0e1233] border-[#1e2759] text-slate-300'
                  }`}
                >
                  <ClipboardCheck className={`w-4 h-4 shrink-0 mt-0.5 ${checked ? 'text-emerald-400' : 'text-slate-500'}`} />
                  <span>{isAr ? item.ar : item.en}</span>
                </button>
              );
            })}
          </div>

          <div
            data-testid="et-adv-limits-statement"
            className="rounded-xl border border-amber-500/40 bg-[#050714] p-3.5 text-xs space-y-1.5"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-amber-300">
              <span>{isAr ? 'بيان حدود فحص ET المعتمد للتقرير:' : 'Drafted ET Inspection Limits Statement:'}</span>
              <span>{checkedCount}/{ET_EXPLICIT_LIMITS.length}</span>
            </div>
            <p className="text-slate-200 leading-6">
              {checkedCount === 0
                ? (isAr ? 'حدّد البنود أعلاه لبناء بيان القيود الصريح قبل بدء الفحص.' : 'Select the explicit limits above to assemble the mandatory report statement.')
                : ET_EXPLICIT_LIMITS.filter((i) => checkedLimits[i.id])
                    .map((i) => (isAr ? i.ar : i.en))
                    .join(' ')}
            </p>
          </div>

          {/* Eddyfi & Partner Fleet Summary */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1">
            {ET_MODERN_INSTRUMENTS.map((inst) => (
              <div
                key={inst.id}
                className="rounded-xl border border-[#1e2759] bg-[#070b22] p-2.5 text-[11px] space-y-1"
              >
                <div className="font-mono font-bold text-cyan-300 flex items-center justify-between gap-1">
                  <span>{inst.brand} {inst.modelName}</span>
                  <span className="text-amber-300">{inst.maxArrayChannels}</span>
                </div>
                <div className="text-sky-300 font-mono text-[10px]">
                  {inst.softwareDisplayName} · {inst.connectorBadge}
                </div>
                <div className="text-slate-400 leading-snug">
                  {isAr ? inst.fieldUseAr : inst.fieldUseEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Suppress unused icon warnings while keeping clean semantic imports available
void Activity;
void Compass;
void Gauge;
void Layers;
void Radio;
void ShieldCheck;
void Sliders;
