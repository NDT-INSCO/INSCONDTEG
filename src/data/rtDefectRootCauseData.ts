import { ArRtFilmDefectId } from './arRadiographyCompleteEngine';
import { RtDefectClassification } from './rtSimulationData';

export type RtExplainerDefectId = ArRtFilmDefectId | 'sound';

export type RtCrossSectionVisualType =
  | 'crack_longitudinal'
  | 'crack_transverse'
  | 'crack_crater'
  | 'ip_root'
  | 'lof_bevel'
  | 'slag_wagon'
  | 'slag_iso'
  | 'porosity_scattered'
  | 'porosity_clustered'
  | 'porosity_wormhole'
  | 'porosity_hollow_bead'
  | 'tungsten_high_z'
  | 'oxide_fold'
  | 'undercut_cap'
  | 'undercut_root'
  | 'root_concavity'
  | 'burn_through'
  | 'hilo_offset'
  | 'sound_weld';

export interface RtDefectCausalStep {
  zoneHighlight: 'root' | 'bevel' | 'cap' | 'center' | 'haz' | 'arc_stop';
  title: { ar: string; en: string };
  detail: { ar: string; en: string };
}

export interface RtDefectRootCauseProfile {
  id: RtExplainerDefectId;
  crossSectionType: RtCrossSectionVisualType;
  contrastPolarity: 'darker_void' | 'brighter_high_z' | 'step_shift' | 'baseline';
  /** Typical optical density delta relative to sound weld (positive = darker, negative = brighter white) */
  typicalDeltaHd: number;
  /** Weld cross-section defect lateral position (-1..+1 relative to weld center) */
  lateralOffsetNorm: number;
  /** Weld cross-section vertical zone: 'cap' | 'mid' | 'root' */
  verticalZone: 'cap' | 'mid' | 'root';
  weldZone: { ar: string; en: string };
  edgeSharpness: { ar: string; en: string };
  geometrySignature: { ar: string; en: string };
  attenuationPhysics: { ar: string; en: string };
  whyItHappenedSteps: [RtDefectCausalStep, RtDefectCausalStep, RtDefectCausalStep];
  weldingProcessCauses: Array<{ ar: string; en: string }>;
  lookAlikeComparison: {
    confusedWith: { ar: string; en: string };
    confusedCodeSymbol: string;
    howToTellApart: { ar: string; en: string };
  };
  repairMethod: { ar: string; en: string };
  preventionChecklist: Array<{ ar: string; en: string }>;
}

export const RT_DEFECT_ROOT_CAUSE_PROFILES: Record<
  RtExplainerDefectId,
  RtDefectRootCauseProfile
> = {
  crack_longitudinal: {
    id: 'crack_longitudinal',
    crossSectionType: 'crack_longitudinal',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.66,
    lateralOffsetNorm: 0,
    verticalZone: 'mid',
    weldZone: {
      ar: 'محور معدن اللحام أو الجذر (Centerline / Root)',
      en: 'Weld Metal Centerline or Root Axis',
    },
    edgeSharpness: {
      ar: 'حادة جداً، متعرجة، ذات نهايات مدببة وتفرعات دقيقة',
      en: 'Razor-sharp, jagged, tapered tips with fine micro-branches',
    },
    geometrySignature: {
      ar: 'خيط داكن متعرج يمتد طولياً بموازاة مسار اللحام',
      en: 'Wavy dark filament running parallel to the weld bead axis',
    },
    attenuationPhysics: {
      ar: 'الشرخ يمثل فجوة هوائية صفرية الكثافة مقارنة بالفولاذ؛ عندما يوازي الشرخ حزمة الأشعة تمر الفوتونات بامتصاص أقل بكثير (Δt كبير) فتضرب هاليد الفضة بكثافة عالية لتظهر كخط أسود حاد.',
      en: 'A crack aligned near the radiation beam creates an air-filled path with zero steel attenuation, letting a surge of photons hit the silver-halide emulsion to form a crisp dark line.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'center',
        title: { ar: '1. تثبيت ميكانيكي وإجهاد انكماش عالٍ', en: '1. High Joint Restraint & Shrinkage Stress' },
        detail: {
          ar: 'تُقيّد الوصلة السميكة أو ذات الخلوص الضيق تمدد وانكماش معدن اللحام أثناء التبريد، فتتراكم إجهادات شد عرضية.',
          en: 'Rigid clamping or narrow weld bead geometry prevents free thermal contraction, building high transverse tensile stress.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. تجمع الشوائب أو الهيدروجين في المنتصف', en: '2. Hydrogen Diffusion or Segregation' },
        detail: {
          ar: 'تُدفع عناصر الكبريت والفوسفور والهيدروجين نحو آخر نقطة تتجمد في منتصف خط اللحام، فتضعف الروابط البلورية.',
          en: 'Sulfur/phosphorus impurities and diffused hydrogen concentrate along the last-to-freeze centerline, embrittling grain boundaries.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '3. انفتاح الشرخ وظهوره كخط متعرج بالفيلم', en: '3. Intergranular Rupture & Film Trace' },
        detail: {
          ar: 'ينفصل المعدن بين الحبيبات بنمط متعرج (Zig-Zag)، ويمر الإشعاع عبر الفراغ المكشوف ليرسم خطاً داكناً حاد الأطراف.',
          en: 'Metal tears along dendrite boundaries in a jagged path; lower attenuation along the fissure exposes a sharp dark trace.',
        },
      },
    ],
    weldingProcessCauses: [
      {
        ar: 'نسبة العمق إلى العرض غير متزنة (حبة لحام عميقة وضيقة Deep-Narrow Bead).',
        en: 'Unfavorable depth-to-width bead ratio (deep, narrow weld profile).',
      },
      {
        ar: 'استخدام أسلاك لحام رطبة أو عدم التسخين المسبق (Preheat) للفولاذ الكربوني السميك.',
        en: 'Damp low-hydrogen electrodes or omitted preheat on thick/high-carbon steel.',
      },
      {
        ar: 'تركيب وتثبيت الوصلة تحت إجهاد قسري (High Fit-Up Restraint).',
        en: 'Excessive mechanical restraint during fit-up and root pass solidification.',
      },
    ],
    lookAlikeComparison: {
      confusedWith: {
        ar: 'عدم تغلغل الجذر (Incomplete Penetration — LOP)',
        en: 'Incomplete Root Penetration (LOP)',
      },
      confusedCodeSymbol: 'LOP / IP',
      howToTellApart: {
        ar: 'عدم التغلغل خط مستقيم تماماً بحواف هندسية متوازية في الجذر فقط، بينما الشرخ الطولي متعرج متغير السمك وقد يتفرع خارج الجذر.',
        en: 'LOP has dead-straight parallel geometric walls fixed at the root, whereas a longitudinal crack wanders, tapers at both tips, and branches.',
      },
    },
    repairMethod: {
      ar: 'مرفوض في جميع الأكواد (صفر سماحية): يجب إزالة الشرخ بالكامل بالجلخ/القوس الكربوني حتى نهايتيه +25 مم، والتحقق بـ MT/PT قبل إعادة اللحام والتصوير 100%.',
      en: 'Zero tolerance across all codes: gouge/grind out full crack length plus 25 mm past tips, verify crack-free via MT/PT, re-weld per qualified WPS, and re-RT 100%.',
    },
    preventionChecklist: [
      { ar: 'تجفيف أقطاب الهيدروجين المنخفض (E7018) في أفران 350°C.', en: 'Bake low-hydrogen electrodes (E7018) at 350°C and use quivers.' },
      { ar: 'تطبيق درجة التسخين المسبق Preheat المطلوبة في WPS.', en: 'Maintain WPS preheat and interpass temperature strictly.' },
      { ar: 'ضبط عرض حبة اللحام لتفادي التقعر العميق (Depth/Width ≤ 1.0).', en: 'Keep bead width-to-depth ratio ≥ 1.0 to avoid centerline segregation.' },
    ],
  },

  crack_transverse: {
    id: 'crack_transverse',
    crossSectionType: 'crack_transverse',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.58,
    lateralOffsetNorm: 0.25,
    verticalZone: 'mid',
    weldZone: {
      ar: 'متعامد على محور اللحام وقد يمتد للمنطقة المتأثرة بالحرارة HAZ',
      en: 'Perpendicular Across Weld Metal & Into HAZ',
    },
    edgeSharpness: {
      ar: 'رفيع جداً، متعرج، يقطع عرض الوصلة وأحياناً يتعدى حافة الغطاء',
      en: 'Very fine jagged line crossing weld width into adjacent HAZ toe',
    },
    geometrySignature: {
      ar: 'خط داكن رفيع عمودي أو مائل قاطع لحبة اللحام',
      en: 'Fine dark transverse line slicing perpendicular to weld direction',
    },
    attenuationPhysics: {
      ar: 'يمتد الشرخ عبر سمك المعدن عمودياً على خط اللحام؛ فإذا كانت زاوية حزمة الإشعاع قريبة من مستوى الشرخ تظهر فجوة داكنة دقيقة تقطع تدرجات كثافة خرزة اللحام.',
      en: 'The vertical fracture plane intersects the X-ray beam path across the weld width, yielding a narrow dark high-transmission line crossing the lighter weld cap band.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'haz',
        title: { ar: '1. تبريد سريع وتكوين المارتنسيت الهش', en: '1. Rapid Quench Forms Brittle Martensite' },
        detail: {
          ar: 'يتسبب انخفاض الدخل الحراري أو غياب التسخين المسبق في تبريد فجائي بالمنطقة المتأثرة بالحرارة HAZ.',
          en: 'Low heat input or missed preheat causes rapid quenching of the HAZ into hard, brittle martensite.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '2. هجرة الهيدروجين تحت إجهاد طولي', en: '2. Hydrogen Accumulation Under Axial Stress' },
        detail: {
          ar: 'مع انكماش خط اللحام الطويل تتولد إجهادات شد محورياً وتهاجر ذرات الهيدروجين نحو مناطق التركيز.',
          en: 'Longitudinal weld shrinkage exerts axial tension while trapped atomic hydrogen diffuses to micro-voids.',
        },
      },
      {
        zoneHighlight: 'haz',
        title: { ar: '3. شرخ بارد متأخر يقطع اللحام عرضياً', en: '3. Delayed Cold Cracking Across Weld' },
        detail: {
          ar: 'قد يتكون الشرخ بعد ساعات من اللحام (Delayed Hydrogen Crack) ويظهر قاطعاً عرضياً للفيلم.',
          en: 'Delayed cracking initiates up to 48 hours post-weld, projecting as a thin transverse dark line on film.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'تبريد سريع جداً بسبب غياب Preheat أو سرعة لحام زائدة.', en: 'Rapid cooling due to missing preheat or excessive travel speed.' },
      { ar: 'رطوبة في الفلاكس أو أسلاك اللحام أو الصدأ على المعدن.', en: 'Hydrogen pickup from damp consumables, oil, or surface rust.' },
      { ar: 'فولاذ عالي الكربون المكافئ (CE > 0.43%) دون معالجة حرارية.', en: 'High carbon-equivalent steel welded without preheat/PWHT.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'خدش على الفيلم الإشعاعي أو تموجات الغطاء السطحية', en: 'Film Handling Scratch or Surface Cap Ripple' },
      confusedCodeSymbol: 'ART',
      howToTellApart: {
        ar: 'الخدش يظهر بلمعان مختلف عند إمالة الفيلم تحت الضوء ولا يتبع حدوداً بلورية، أما الشرخ العرضي فمتعرج ويتلاشى تدريجياً عند طرفيه.',
        en: 'A film scratch reflects surface light when tilted and is unnaturally straight; a transverse crack shows jagged micro-kinks and tapered ends.',
      },
    },
    repairMethod: {
      ar: 'مرفوض كلياً في جميع الأكواد: استئصال كامل بالجلخ، تطبيق التسخين المسبق المناسب +40°C فوق WPS، وإجراء فحص MT/UT بعد 48 ساعة للتأكد من عدم عودة الشروخ الباردة.',
      en: 'Universal reject: grind out completely, apply elevated preheat, re-weld with ultra-low-H2 consumables, and inspect after 48h hydrogen hold time.',
    },
    preventionChecklist: [
      { ar: 'تسخين مسبق وحفظ درجة حرارة بين التمريرات حسب سماكة المعدن.', en: 'Strictly apply preheat & controlled interpass temperature.' },
      { ar: 'إجراء Post-Heating (تدفئة لاحقة 250°C لطرد الهيدروجين) للمقاطع السميكة.', en: 'Apply post-weld hydrogen bake-out (250°C) on restrained thick joints.' },
      { ar: 'انتظار 24–48 ساعة قبل التصوير النهائي للفولاذ عالي المقاومة.', en: 'Perform delayed NDT (24–48h) on high-strength low-alloy steels.' },
    ],
  },

  crack_crater: {
    id: 'crack_crater',
    crossSectionType: 'crack_crater',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.62,
    lateralOffsetNorm: 0.1,
    verticalZone: 'cap',
    weldZone: {
      ar: 'نقطة انقطاع وتوقف القوس الكهربائي (Arc Stop Crater)',
      en: 'Weld Arc-Stop Crater Depression',
    },
    edgeSharpness: {
      ar: 'تشعب نجمي حاد الأذرع داخل ظل دائري مقعر',
      en: 'Sharp star-shaped radiating prongs inside a diffuse concave circle',
    },
    geometrySignature: {
      ar: 'بقعة داكنة دائرية يتفرع منها 3 إلى 5 أذرع نجمية داكنة',
      en: 'Circular crater shadow with 3–5 fine radiating dark star legs',
    },
    attenuationPhysics: {
      ar: 'تجمع الفوهة المقعرة نقصاً في السمك (ظل دائري أغمق قليلاً) تتوسطه تشققات انكماش مفتوحة تمرر الإشعاع بسهولة لتظهر كنجمة سوداء واضحة.',
      en: 'The thin concave crater reduces steel thickness slightly while open shrinkage fissures transmit concentrated X-rays, forming a star burst on film.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'arc_stop',
        title: { ar: '1. سحب مفاجئ للقطب عند نهاية التمريرة', en: '1. Abrupt Arc Break Before Crater Fill' },
        detail: {
          ar: 'يرفع اللحام القوس فجأة دون ملء الحفرة المقعرة أو خفض التيار تدريجياً (Slope-Down).',
          en: 'Welder snaps arc off abruptly without back-stepping or current down-slope control.',
        },
      },
      {
        zoneHighlight: 'arc_stop',
        title: { ar: '2. تجمد الحواف الخارجية قبل المركز', en: '2. Radial Shrinkage Toward Last Molten Drop' },
        detail: {
          ar: 'تتجمد حلقة المعدن الخارجية أولاً وتسحب المركز السائل في جميع الاتجاهات بالتساوي.',
          en: 'Outer crater rim freezes first, pulling the shrinking molten core radially in all directions.',
        },
      },
      {
        zoneHighlight: 'arc_stop',
        title: { ar: '3. تمزق نجمي ثلاثي أو رباعي الأذرع', en: '3. Star-Shaped Solidification Tear' },
        detail: {
          ar: 'ينفتح تمزق مركزي على هيئة نجمة داخل الفوهة في اللحظات الأخيرة من التجمد.',
          en: 'Hot tearing splits the thin concave crater center into radiating star prongs.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'عدم استخدام ميزة خفض التيار التلقائي (Crater Fill / Down-Slope) في GTAW/GMAW.', en: 'No crater-fill / down-slope ramp on GTAW or GMAW arc termination.' },
      { ar: 'انقطاع مفاجئ للإلكترود دون الرجوع للخلف لملء الفوهة (Back-Stepping).', en: 'Failing to pause or back-step onto the solidified bead before breaking SMAW arc.' },
      { ar: 'استخدام أسلاك فولاذ مقاوم للصدأ عالية التمدد الحراري (Austenitic SS).', en: 'High thermal expansion alloys (e.g., 300-series stainless) prone to solidification cracks.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'مسام عنقودية متجمعة (Clustered Porosity)', en: 'Clustered Porosity (CP)' },
      confusedCodeSymbol: 'CP',
      howToTellApart: {
        ar: 'المسام العنقودية دوائر ملساء منفصلة، أما شرخ الفوهة فله أذرع خطية مدببة تلتقي في نقطة مركزية مثل النجمة.',
        en: 'Cluster porosity consists of separate smooth round dots, while a crater crack shows sharp linear prongs radiating from a center hub.',
      },
    },
    repairMethod: {
      ar: 'مرفوض في ASME VIII / B31.3 / AWS D1.1 (يسمح API 1104 فقط بشرط ≤ 4 مم): يُجلخ موضع الفوهة حتى معدن سليم ويُملأ بتمريرة لحام قصيرة.',
      en: 'Rejected in ASME/AWS (API 1104 permits ≤4 mm only): grind out entire crater depression to sound metal and re-weld with controlled fill.',
    },
    preventionChecklist: [
      { ar: 'تفعيل Down-Slope (2–4 ثوانٍ) على ماكينات TIG/MIG.', en: 'Enable 2–4 second arc down-slope and post-flow on GTAW/GMAW machines.' },
      { ar: 'استخدام تقنية الرجوع للخلف (Whip-Back) قبل إطفاء القوس في SMAW.', en: 'Pause and back-step onto weld bead before breaking SMAW arc.' },
      { ar: 'استخدام ألواح بدء وانتهاء (Run-Off Tabs) عند أطراف الألواح.', en: 'Use run-on/run-off weld tabs so arc stops occur outside the joint.' },
    ],
  },

  incomplete_penetration: {
    id: 'incomplete_penetration',
    crossSectionType: 'ip_root',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.78,
    lateralOffsetNorm: 0,
    verticalZone: 'root',
    weldZone: {
      ar: 'منتصف جذر اللحام تماماً (Dead-Center Root Axis)',
      en: 'Dead-Center Along Weld Root Axis',
    },
    edgeSharpness: {
      ar: 'حواف مستقيمة متوازية كحد السكين (أكثر العيوب هندسية وانتظاماً)',
      en: 'Razor-straight, crisp parallel edges along root gap faces',
    },
    geometrySignature: {
      ar: 'شريط داكن مستقيم مستمر أو متقطع في منتصف الجذر',
      en: 'Continuous or intermittent dead-straight dark band at root center',
    },
    attenuationPhysics: {
      ar: 'بما أن شفتي الجذر (Root Faces) لم تنصهرا وبقي بينهما فراغ هوائي مستوٍ بموازاة الحزمة، يمر الإشعاع عبر مسار ينقصه عمق الجذر بالكامل (Δt كبير) مع حواف مستوية تماماً، فينتج شريط أسود شديد التباين والحدة.',
      en: 'Unfused parallel root lands leave a uniform air gap aligned with the radiation beam. The sharp rectangular wall step creates an intense, straight-edged dark ribbon on film.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. تجهيز وصلة غير مطابق (Fit-Up ضيق)', en: '1. Undersized Root Opening / Oversized Land' },
        detail: {
          ar: 'تُجمع الماسورتان بفتحة جذر ضيقة جداً (< 1.6 مم) أو وجه جذر سميك جداً يمنع القوس من الوصول للقاع.',
          en: 'Pipe fit-up leaves root gap too tight or root face land too thick for arc penetration.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. دخل حراري قليل في تمريرة الجذر', en: '2. Insufficient Root Pass Heat Input' },
        detail: {
          ar: 'استخدام أمبير منخفض أو إلكترود كبير القطر لا يستطيع اختراق قاع الشطف والاندماج مع الحافتين.',
          en: 'Low amperage, excessive travel speed, or oversized electrode fails to melt the root edges.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '3. جسر معدن يترك فجوة مفتوحة بالأسفل', en: '3. Molten Metal Bridges Over Unfused Root' },
        detail: {
          ar: 'يرسو اللحام فوق الجذر دون صهر الحافتين فتبقى قناة مفتوحة تماماً تحت الغطاء وتظهر بالفيلم كشريط مستقيم.',
          en: 'Weld pool bridges above the root gap, leaving an unfused straight channel visible dead-center on film.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'فتحة جذر ضيقة جداً (Tight Root Gap) أو تلاصق الحواف بسبب انكماش البونطة (Tack).', en: 'Tight root gap or shrinkage closing the gap after tacking.' },
      { ar: 'تيار لحام منخفض أو سرعة يد عالية في تمريرة الجذر.', en: 'Insufficient root amperage or overly fast travel speed.' },
      { ar: 'وجه جذر سميك جداً (Excessive Root Face / Land) أو قطر سلك أكبر من اللازم.', en: 'Excessive root land thickness or electrode diameter too wide for the bevel.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'تقعر الجذر (Root Concavity / Suck-Back)', en: 'Root Concavity (Suck-Back)' },
      confusedCodeSymbol: 'RC',
      howToTellApart: {
        ar: 'عدم التغلغل حوافه مستقيمة وحادة جداً لأنها وجوه المعدن غير المنصهرة، بينما تقعر الجذر شريط عريض حوافه ضبابية متدرجة الكثافة وناعم في المركز.',
        en: 'IP/LOP has razor-sharp parallel straight edges from machined root lands; Root Concavity has soft, feathered density gradients and rounded edges.',
      },
    },
    repairMethod: {
      ar: 'مرفوض في ASME VIII (UW-51/52) و B31.1 و ISO B: يجب فتح الجذر بالجلخ وإعادة لحام تمريرة الجذر بالتيار والفتحة الصحيحة ثم التصوير.',
      en: 'Rejected in ASME VIII, B31.1 & ISO Level 1 (strict depth limits in B31.3/API 1104): grind out back to root, open proper gap, re-weld root & fill passes.',
    },
    preventionChecklist: [
      { ar: 'فحص فتحة الجذر ووجه الجذر بمقياس Fit-Up Gauge قبل البدء.', en: 'Verify root opening (2.4–3.2 mm) & root face (1.6 mm) using fit-up gauge.' },
      { ar: 'الالتزام بأمبير تمريرة الجذر ومراقبة تشكل ثقب المفتاح (Keyhole).', en: 'Maintain proper root pass amperage and steady keyhole formation.' },
      { ar: 'تركيب فواصل معدنية (Spacers) ومسامير تثبيت كافية لمنع انغلاق الفجوة.', en: 'Use proper bridge tacks so thermal shrinkage does not choke the root gap.' },
    ],
  },

  lack_of_fusion: {
    id: 'lack_of_fusion',
    crossSectionType: 'lof_bevel',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.48,
    lateralOffsetNorm: -0.45,
    verticalZone: 'mid',
    weldZone: {
      ar: 'مُزاح عن المركز بمحاذاة جدار الشطف (Sidewall Bevel) أو بين التمريرات',
      en: 'Offset Along Sidewall Bevel or Interpass Boundary',
    },
    edgeSharpness: {
      ar: 'حافة مستقيمة حادة جداً من جهة الجدار المجهز وحافة أضعف من جهة اللحام',
      en: 'One razor-straight machined edge (bevel side) and one slightly wavy edge',
    },
    geometrySignature: {
      ar: 'خط داكن رفيع ومستقيم يقع على أحد جانبي خرزة اللحام وليس في المنتصف',
      en: 'Thin straight dark line displaced laterally along bevel line off weld centerline',
    },
    attenuationPhysics: {
      ar: 'الفراغ الرقيق بين معدن اللحام وجدار الشطف يمتص إشعاعاً أقل من الصلب؛ وإذا وُجهت الحزمة قرب زاوية الشطف (مثلاً 30°)، يكون التباين أوضح ويظهر كخط رفيع مستقيم جانبي.',
      en: 'A planar gap pressed against the beveled plate lets slightly more photons through along the bevel track, creating a crisp thin straight dark line offset from centerline.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'bevel',
        title: { ar: '1. عدم تسخين جدار الشطف أو وجود أكاسيد', en: '1. Cold Bevel Sidewall or Surface Scale' },
        detail: {
          ar: 'يتدفق حوض اللحام الساخن فوق جدار بارد أو مغطى بقشور الدرفلة والخبث دون صهره.',
          en: 'Molten puddle washes onto a cold bevel face or mill scale without melting base metal.',
        },
      },
      {
        zoneHighlight: 'bevel',
        title: { ar: '2. زاوية إلكترود خاطئة أو تجويف ضيق', en: '2. Wrong Torch Angle or Narrow Bevel' },
        detail: {
          ar: 'توجيه القوس نحو مركز الوصلة بدلاً من حافة الشطف يبرد الحافة ويمنع الانصهار.',
          en: 'Directing the arc at weld center instead of the bevel edge starves the sidewall of heat.',
        },
      },
      {
        zoneHighlight: 'bevel',
        title: { ar: '3. انفصال طبقي رقيق على طول الشطف', en: '3. Planar Separation Along Bevel Line' },
        detail: {
          ar: 'يبقى مستوٍ ضعيف غير ملتحم بالجانب، وإذا زُودت التمريرات اللاحقة يحبس الهواء أو الخبث تحته.',
          en: 'A razor-thin planar gap remains bonded mechanically but not metallurgically, appearing offset on film.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'زاوية تارجيح/توجيه القوس خاطئة (Arc directed away from bevel wall).', en: 'Incorrect electrode work angle or insufficient dwell at bevel toes.' },
      { ar: 'زاوية شطف ضيقة جداً أو حوض لحام كبير يسبق القوس (Puddle Running Ahead).', en: 'Narrow groove angle or molten pool running ahead of the arc (common in GMAW Short-Circuit).' },
      { ar: 'قشور أكاسيد أو دهانات أو بقايا خبث غير منظفة على جدار التمريرة السابقة.', en: 'Incomplete wire-brushing / grinding of oxides and slag between passes.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'شوائب خبث طولية / خطوط العربة (Wagon Tracks — ESI)', en: 'Elongated Slag / Wagon Tracks (ESI)' },
      confusedCodeSymbol: 'ESI',
      howToTellApart: {
        ar: 'عدم الانصهار يكون أرفع ومستقيماً جداً لأن جدار الشطف مقصوص آلياً، بينما شوائب الخبث أعرض وأكثر تعرجاً وتفقد الاستقامة الهندسية الصارمة.',
        en: 'LOF is thinner and geometrically straight on the bevel side; elongated slag (ESI) has ragged, bumpy, irregular contours and wider width.',
      },
    },
    repairMethod: {
      ar: 'عيب مستوٍ حرج (مرفوض في معظم الأكواد عند أي طول، أو حرج جداً في API): استئصال الجدار الجانبي بالكامل بالجلخ وإعادة اللحام مع التوقف لحظياً عند الحواف.',
      en: 'Critical planar flaw (zero tolerance in ASME/ISO): grind out down to sound sidewall bevel, clean to bright metal, re-weld with proper dwell on bevel edge.',
    },
    preventionChecklist: [
      { ar: 'تنظيف جدار الشطف حتى لمعان المعدن (Bright Metal) وإزالة كل القشور.', en: 'Grind bevels and interpass beads to bright metal before next pass.' },
      { ar: 'الوقوف برهة (Dwell) على حافتي الشطف أثناء الترجيح (Weaving).', en: 'Pause slightly on both sidewalls during weave oscillation to guarantee fusion.' },
      { ar: 'التأكد من تطابق الجهد والتيار وتجنب لحام MIG Short-Circuit على السماكات الكبيرة.', en: 'Avoid cold short-circuit GMAW on thick walls; use spray/pulse transfer or verified WPS.' },
    ],
  },

  slag_elongated_wagon: {
    id: 'slag_elongated_wagon',
    crossSectionType: 'slag_wagon',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.52,
    lateralOffsetNorm: 0.34,
    verticalZone: 'root',
    weldZone: {
      ar: 'مجرى مزدوج متوازٍ على جانبي خرزة الجذر (Wagon Tracks)',
      en: 'Parallel Flanks Alongside Root Bead Crown (Wagon Tracks)',
    },
    edgeSharpness: {
      ar: 'حواف غير منتظمة ومسننة بكثافة داكنة متوسطة',
      en: 'Irregular ragged edges with moderate-to-dark density contrast',
    },
    geometrySignature: {
      ar: 'خطان داكنان متوازيان يشبهان أثر عجلات العربة حول خرزة الجذر',
      en: 'Dual parallel wavy dark tracks flanking the lighter root pass reinforcement',
    },
    attenuationPhysics: {
      ar: 'يتكون الخبث من أكاسيد السيليكون والتيتانيوم والكالسيوم منخفضة الكثافة (~2.5 جم/سم³ مقابل 7.85 للصلب)، لذا يمتص إشعاعاً أقل بكثير من الصلب ويظهر أغمق على الفيلم — لكنه أفتح قليلاً من الفراغ الهوائي.',
      en: 'Slag consists of low-density silicate/oxide glass (~2.5 vs 7.85 g/cm³ steel). It attenuates far less radiation than steel, registering darker than weld metal with ragged contours.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. خرزة جذر محدبة تخلق مجرى جانبياً', en: '1. Convex Root Crown Creates Side Grooves' },
        detail: {
          ar: 'تترك تمريرة الجذر المحدبة تجويفاً عميقاً على جانبيها يمتلئ بخبث الإلكترود.',
          en: 'An overly crowned root bead leaves tight undercut pockets on both shoulders that trap slag.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. قصور الجلخ قبل التمريرة الساخنة (Hot Pass)', en: '2. Incomplete Grinding Before Hot Pass' },
        detail: {
          ar: 'يمر اللحام بالفرشاة فقط دون جلخ أطراف الجذر فتبقى خيوط الخبث عالقة في الزوايا.',
          en: 'Wire brushing alone leaves stubborn glassy slag wedged inside root toes.',
        },
      },
      {
        zoneHighlight: 'bevel',
        title: { ar: '3. انحباس الخبث تحت معدن التمريرة التالية', en: '3. Hot Pass Trapping Slag Twins' },
        detail: {
          ar: 'تتجمد التمريرة التالية فوق الخبث المحبوس فينطبع على الفيلم كخطي عربة متوازيين.',
          en: 'Rapidly freezing hot-pass weld metal seals both slag pockets, forming classic wagon tracks.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'عدم الجلخ جيداً بالصاروخ بعد تمريرة الجذر في لحام SMAW / FCAW.', en: 'Insufficient grinding of root-pass toes before depositing the hot pass (SMAW/FCAW).' },
      { ar: 'تيار تمريرة ساخنة منخفض لا يكفي لإعادة صهر وتعويم الخبث المتبقي.', en: 'Hot-pass amperage too low to remelt and float out trapped root slag.' },
      { ar: 'تقدم اللحام بسرعة عالية تجعل الخبث يسبق الحوض المنصهر.', en: 'Improper electrode drag angle allowing slag to run ahead of the arc.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'عدم انصهار جانبي (Sidewall LOF)', en: 'Sidewall Lack of Fusion (LOF)' },
      confusedCodeSymbol: 'LOF',
      howToTellApart: {
        ar: 'شوائب العربة تظهر متموجة ومتناظرة حول خرزة الجذر الفاتحة وبحواف خشنة متعرجة، بينما LOF خط واحد أرفع وأشد استقامة بمحاذاة جدار الشطف.',
        en: 'Wagon tracks appear as jagged twin lines hugging the light root bead; LOF is a single thin razor-straight line aligned with a bevel face.',
      },
    },
    repairMethod: {
      ar: 'مقيد بالطول الأقصى (مثلاً ASME VIII UW-51 يحدّه بـ t/3 وبحد أقصى 19 مم): عند التجاوز يُزال بالجلخ حتى معدن لامع ويُعاد اللحام.',
      en: 'Length-governed discontinuity (ASME UW-51 limits to t/3 or 6–19 mm; UW-52 allows 2t/3): grind out if over code limit and re-weld.',
    },
    preventionChecklist: [
      { ar: 'جلخ تمريرة الجذر (Feather-Grind) بقرص 3 مم لإزالة كل حواف التحدب.', en: 'Power-grind root bead toes smoothly to eliminate sharp slag-trapping valleys.' },
      { ar: 'تنفيذ التمريرة الساخنة (Hot Pass) فوراً بتيار أعلى 10–15% لتعويم الخبث.', en: 'Run hot pass promptly at 10–15% higher current to float residual oxides.' },
      { ar: 'الاحتفاظ بزاوية سحب مناسبة بحيث يبقى الخبث خلف القوس دائماً.', en: 'Maintain proper travel/drag angle so molten slag trails behind the arc.' },
    ],
  },

  slag_isolated: {
    id: 'slag_isolated',
    crossSectionType: 'slag_iso',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.45,
    lateralOffsetNorm: 0.15,
    verticalZone: 'mid',
    weldZone: {
      ar: 'موزع عشوائياً بين تمريرات التعبئة والغطاء (Weld Fill Passes)',
      en: 'Random Locations Between Multipass Fill Beads',
    },
    edgeSharpness: {
      ar: 'حواف مضلعة متعرجة غير منتظمة (ليست دائرية ملساء)',
      en: 'Angular, jagged, non-spherical contours of moderate darkness',
    },
    geometrySignature: {
      ar: 'بقع داكنة غير منتظمة الشكل ومدببة الزوايا مبعثرة في جسم اللحام',
      en: 'Irregular angular dark blotches dispersed across the weld zone',
    },
    attenuationPhysics: {
      ar: 'شظية خبث غير معدنية محصورة داخل الفولاذ تنقص من الامتصاص الإشعاعي بمقدار سماكتها (Δt)، لكن لانخفاض سمكها مقارنة بسمك الجدار تظهر بكثافة متوسطة وحدود غير منتظمة.',
      en: 'An angular glassy slag pocket reduces steel mass along the ray, raising film density moderately with asymmetric, faceted boundaries.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'center',
        title: { ar: '1. تشقق خبث غير مكتمل الإزالة بين التمريرات', en: '1. Residual Slag Island After Chipping' },
        detail: {
          ar: 'تبقى قطعة صغيرة من الخبث ملتصقة في أخدود بين حبتي لحام متجاورتين.',
          en: 'A small glass slag island clings inside a narrow valley between adjacent stringer beads.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '2. خلط القوس البارد للخبث داخل المعدن', en: '2. Low Heat Fails to Float Slag Upward' },
        detail: {
          ar: 'تتجمد التمريرة التالية بسرعة قبل أن يطفو الخبث الأخف وزناً إلى السطح.',
          en: 'Rapid solidification or low current traps the lighter non-metallic pocket inside the molten pool.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '3. بصمة مضلعة داكنة متوسطة الكثافة', en: '3. Angular Blotch Signature on Film' },
        detail: {
          ar: 'تُنتج على الفيلم بقعة داكنة غير كروية يمكن تمييزها عن المسام الكروية الملساء.',
          en: 'Casts an irregular, angular blotch on film easily separated from smooth circular porosity.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'عدم إزالة الخبث بالكامل بمطرقة التنظيف والفرشاة السلكية بين التمريرات.', en: 'Careless interpass slag chipping and wire-brushing between stringer beads.' },
      { ar: 'تداخل حبات اللحام بزاوية حادة تخلق جيوباً صعبة التنظيف.', en: 'Poor bead placement leaving deep inter-bead crevices.' },
      { ar: 'تيار لحام غير كافٍ أو ترجيح مفرط غير متوازن.', en: 'Low welding current or erratic weave motion trapping molten flux.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'المسامية الغازية المتفرقة (Scattered Porosity)', en: 'Scattered Gas Porosity (SP)' },
      confusedCodeSymbol: 'SP',
      howToTellApart: {
        ar: 'المسامية دائرية ملساء وكثافتها أعلى في المركز وتتدرج نحو الحافة، بينما شوائب الخبث مضلعة ومشوشة الزوايا ولا تكون دائرية أبداً.',
        en: 'Gas porosity is circular/teardrop with smooth outlines and highest darkness at center; isolated slag is always jagged, angular, and non-circular.',
      },
    },
    repairMethod: {
      ar: 'مقبولة إذا كانت ضمن حدود الطول والتراكم في الكود (ASME UW-51 يسمح حتى t/3 بحد 6–19 مم وبدون اصطفاف متقارب)؛ إذا تجاوزت الحد تُجلخ وتُلحم.',
      en: 'Acceptable if within code length and alignment spacing limits; otherwise excavate by grinding and re-weld.',
    },
    preventionChecklist: [
      { ar: 'تنظيف كل تمريرة بالفرشاة الدوارة وفحص الزوايا قبل البدء بالتالية.', en: 'Mechanically brush and visually verify zero residual slag on every pass.' },
      { ar: 'وضع تمريرات التعبئة متداخلة بنسبة 30–40% دون حزوز عميقة.', en: 'Overlap stringer beads cleanly (30–40%) to prevent steep inter-bead notches.' },
    ],
  },

  porosity_scattered: {
    id: 'porosity_scattered',
    crossSectionType: 'porosity_scattered',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.55,
    lateralOffsetNorm: -0.2,
    verticalZone: 'mid',
    weldZone: {
      ar: 'موزعة في كامل جسم معدن اللحام',
      en: 'Distributed Randomly Across Weld Metal',
    },
    edgeSharpness: {
      ar: 'دوائر ملساء الحواف متدرجة الظلمة (أغمق في المركز وأفتح عند المحيط)',
      en: 'Smooth sharp circular edges; darkest at pore center, lighter at rim',
    },
    geometrySignature: {
      ar: 'نقاط سوداء مستديرة متناثرة بأحجام مختلفة في الفيلم',
      en: 'Isolated dark round or oval spots scattered across weld band',
    },
    attenuationPhysics: {
      ar: 'فقاعة الغاز الكروية أعمق في منتصفها (قطر كامل) وأقل سمكاً عند أطرافها الكروية؛ لذا تصل أقصى فوتونات في المركز وتظهر النقطة داكنة في المنتصف ومحددة الحواف بدائرة ملساء.',
      en: 'A spherical gas pocket has maximum chord thickness at its center and tapers smoothly to its equator, producing a crisp dark dot darkest at its exact center.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'center',
        title: { ar: '1. ذوبان الغازات (H2 / N2 / O2) في الحوض المنصهر', en: '1. Gas Dissolved in Molten Pool' },
        detail: {
          ar: 'يمتص المعدن المنصهر الهيدروجين من الرطوبة أو النيتروجين من الهواء عند اضطراب غاز الحماية.',
          en: 'Liquid steel absorbs hydrogen (moisture/grease) or nitrogen (loss of shielding gas).',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '2. هبوط الذوبانية المفاجئ أثناء التجمد', en: '2. Solubility Drops During Freezing' },
        detail: {
          ar: 'عند تحول المعدن إلى صلب ينفصل الغاز كفقاعات كروية تسعى للصعود للسطح.',
          en: 'As weld cools, gas precipitates out as rising spherical bubbles.',
        },
      },
      {
        zoneHighlight: 'cap',
        title: { ar: '3. انحباس الفقاعات داخل المعدن المتجمد', en: '3. Bubbles Frozen Inside Weld Metal' },
        detail: {
          ar: 'يتجمد سطح اللحام قبل هروب الفقاعات، فتبقى فجوات كروية تمنح ظلالاً دائرية داكنة بالفيلم.',
          en: 'Surface freezes before bubbles escape, leaving spherical voids projected as sharp dark circles.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'أسلاك لحام رطبة أو تخزين سيء للفلاكس دون أفران تجفيف.', en: 'Damp electrode coating or flux absorbing atmospheric moisture.' },
      { ar: 'تيارات هواء (Drafts) تطرد غاز الحماية أو نقص تدفق الأرجون/CO2.', en: 'Wind drafts blowing shielding gas away or clogged gas nozzle/low flow.' },
      { ar: 'زيوت أو شحوم أو طلاء أو رطوبة على حواف الشطف.', en: 'Oil, grease, paint, or condensation remaining on weld bevel.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'شوائب التنجستن (Tungsten) أو خبث منفرد (Slag)', en: 'Tungsten Inclusion or Isolated Slag' },
      confusedCodeSymbol: 'TI / ISI',
      howToTellApart: {
        ar: 'التنجستن يكون ساطعاً أبيض تماماً، والخبث مضلع غير منتظم؛ أما المسام فدائماً داكنة (سوداء) ودائرية ملساء.',
        en: 'Tungsten is stark WHITE; slag is dark but jagged/angular. Scattered porosity is always DARK and smoothly round.',
      },
    },
    repairMethod: {
      ar: 'يتم تقييمها وفق جداول الكود (ASME Sec VIII Appendix 4 Rounded Charts — ومعفاة تماماً في التصوير الموضعي UW-52!). عند تجاوز النسبة المئوية أو الحجم الأقصى تُجلخ وتُلحم.',
      en: 'Evaluated against rounded indication charts (ASME App. 4; note: NOT rejectable in UW-52 Spot RT!). Grind & re-weld only when size, density, or alignment exceeds code tables.',
    },
    preventionChecklist: [
      { ar: 'تنظيف الوصلة تماماً بالأسيتون/المذيبات والفرشاة قبل اللحام.', en: 'Degrease and wire-brush joint + 25 mm adjacent base metal dry.' },
      { ar: 'تركيب ستائر هواء لحماية غاز الحماية عند العمل الميداني (< 8 كم/س).', en: 'Erect welding wind shields and verify shielding gas flow (15–20 L/min).' },
      { ar: 'تسخين حواف الرطوبة وتخزين الأسلاك في أفران ساخنة جافة.', en: 'Pre-dry joint moisture and pull low-hydrogen rods directly from holding ovens.' },
    ],
  },

  porosity_clustered: {
    id: 'porosity_clustered',
    crossSectionType: 'porosity_clustered',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.60,
    lateralOffsetNorm: -0.1,
    verticalZone: 'mid',
    weldZone: {
      ar: 'مجموعة كثيفة في منطقة موضعية صغيرة (غالباً عند بدء القوس)',
      en: 'Dense Localized Group (Commonly at Arc Start/Restart)',
    },
    edgeSharpness: {
      ar: 'سحابة من الدوائر الداكنة الملساء المتقاربة جداً',
      en: 'Tight swarm of small smooth-edged dark circular pores',
    },
    geometrySignature: {
      ar: 'عنقود مزدحم من الفقاعات الداكنة في بؤرة واحدة من اللحام',
      en: 'Tightly packed localized cluster of dark gas pores in one zone',
    },
    attenuationPhysics: {
      ar: 'تجتمع عدة تجاويف غازية متلاصقة أو متراكبة في مسار الحزمة مما يضاعف مساحة فقدان الامتصاص محلياً ويظهر كعنقود داكن واضح.',
      en: 'Multiple tightly spaced voids reduce steel thickness across a localized zone, producing an unmistakable cluster of dark dots.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'arc_stop',
        title: { ar: '1. فقدان لحظي لغاز الحماية عند بداية القوس', en: '1. Momentary Gas Loss at Arc Strike' },
        detail: {
          ar: 'يبدأ اللحام القوس قبل امتلاء فوهة التورش بالغاز (بدون Pre-Flow) أو مع طول قوس زائد.',
          en: 'Arc strikes before shielding gas purges air (insufficient pre-flow) or with an erratic start.',
        },
      },
      {
        zoneHighlight: 'arc_stop',
        title: { ar: '2. دخول النيتروجين والأكسجين بتركيز موضعي', en: '2. Air Ingestion Into Localized Pool' },
        detail: {
          ar: 'يتشبع الحوض الأولي الصغير بالغازات في بضعة سنتيمترات فقط قبل استقرار التغطية.',
          en: 'Initial molten pool saturates with nitrogen/oxygen over a short 10–15 mm zone.',
        },
      },
      {
        zoneHighlight: 'arc_stop',
        title: { ar: '3. تجمع عنقودي محصور عند نقطة الاستئناف', en: '3. Localized Cluster Frozen at Restart' },
        detail: {
          ar: 'تتجمد السحابة الغازية في نفس البقعة بينما باقي التمريرة يكون نظيفاً تماماً.',
          en: 'Cluster solidifies right at the start/restart while the rest of the weld runs clean.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'بدء القوس الكهربائي بطول قوس كبير في SMAW (Long Arc Start).', en: 'Long-arcing on SMAW start before shortening arc into bevel.' },
      { ar: 'عدم تفعيل زمن تدفق الغاز المسبق (Pre-Flow) في لحام TIG/MIG.', en: 'Insufficient shielding gas pre-flow time or dirty gas cup.' },
      { ar: 'تجمع رطوبة أو صدأ موضعي في نقطة بداية التمريرة.', en: 'Localized oil spot or tack-weld contamination at restart.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'شرخ فوهة نجمي (Crater Crack) أو احتراق موضعي', en: 'Crater Crack or Localized Slag Nest' },
      confusedCodeSymbol: 'CC',
      howToTellApart: {
        ar: 'في العنقود تظل الدوائر واضحة الحدود ولا توجد خطوط متفرعة نجمية تصل بينها كما في شرخ الفوهة.',
        en: 'Cluster pores remain discrete round circles without radiating linear crack legs connecting them.',
      },
    },
    repairMethod: {
      ar: 'مقيد بقطر العنقود والحد الأقصى بالفقاعات وفق ASME App. 4 أو API 1104 (حد 13 مم غالباً): يُستأصل الموضع ويعاد باللحام مع استخدام لوح تشغيل.',
      en: 'Evaluated per ASME App. 4 cluster rules & API 1104 (typically max 13 mm cluster diameter): grind out oversized clusters and re-weld.',
    },
    preventionChecklist: [
      { ar: 'استخدام تقنية إشعال القوس أمام المسار والرجوع عليه (Run-Back Strike).', en: 'Strike arc ahead of crater and run back over start to burn out initial pores.' },
      { ar: 'ضبط زمن Pre-Flow لمدة 0.5–1.0 ثانية في GTAW/GMAW.', en: 'Set 0.5–1.0 s gas pre-flow and keep arc length tight from first millisecond.' },
    ],
  },

  porosity_wormhole: {
    id: 'porosity_wormhole',
    crossSectionType: 'porosity_wormhole',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.66,
    lateralOffsetNorm: 0.12,
    verticalZone: 'mid',
    weldZone: {
      ar: 'من الجذر/الحافة متجهة نحو سطح الغطاء بزاوية التجمد (Herringbone)',
      en: 'Extending Along Dendrite Solidification From Root Toward Cap',
    },
    edgeSharpness: {
      ar: 'ملساء أنبوبية الشكل برأس مستدير وذيل متطاول (تشبه عظام السمكة)',
      en: 'Smooth tubular silhouettes with rounded bulb head and tapered tail',
    },
    geometrySignature: {
      ar: 'قنوات غازية متطاولة مائلة تشبه الشرغوف أو عظم السمكة (Wormholes)',
      en: 'Elongated tadpole / herringbone dark gas tunnels inside weld metal',
    },
    attenuationPhysics: {
      ar: 'القناة الغازية المائلة تمتد عبر عدة مليمترات عمودياً ومائلاً؛ فتمتص الحزمة على طول الأنبوب الفارغ وتظهر كبقعة سوداء ممدودة أو ذيل متدرج التلاشي.',
      en: 'Tubular gas tunnels run obliquely from root toward cap; X-rays traversing the hollow bore form elongated tadpole-like dark shadows.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. مصدر غاز مستمر في قاع الوصلة أو الجذر', en: '1. Continuous Gas Evolution at Joint Root' },
        detail: {
          ar: 'ينفجر بخار الماء أو الزيت المحصور في فجوة ضيقة باللحام الزاوي أو الجذر مع حرارة القوس.',
          en: 'Moisture, primer, or sulfur trapped in a tight fillet/root crevice vaporizes continuously.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '2. نمو الفقاعة بين بلورات التجمد الصاعدة', en: '2. Gas Stretched Between Growing Dendrites' },
        detail: {
          ar: 'يتسارع تجمد المعدن فتتطاول الفقاعة الغازية للأعلى محاصرةً بين الأعمدة البلورية.',
          en: 'Rapid freezing stretches the escaping bubble vertically between advancing columnar grains.',
        },
      },
      {
        zoneHighlight: 'cap',
        title: { ar: '3. تشكل نفق أنبوبي مائل (Piping Pore)', en: '3. Tubular Wormhole Channel Sealed Inside' },
        detail: {
          ar: 'تخلف نفقاً أسطوانياً مائلاً يظهر بالفيلم كمسامية مستطيلة أو عظمة سمكة داكنة.',
          en: 'Freezes into an oblique gas pipe projecting as an elongated tadpole void on film.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'وجود رطوبة أو طلاء Primer أو صدأ داخل زاوية وصلة T أو الجذر.', en: 'Welding over trapped moisture, zinc-primer, or mill scale in root crevices.' },
      { ar: 'تبريد سريع جداً مع تيار مرتفع أو سرعة تقدم زائدة.', en: 'Excessive travel speed preventing continuous gas escape before cap freezes.' },
      { ar: 'تيار لحام عالٍ جداً يحرق غلاف الإلكترود السليلوزي أو الفلاكس.', en: 'Overheated flux/cellulosic electrode generating excessive gas volume.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'شوائب خبث متطاولة (Elongated Slag)', en: 'Elongated Slag Inclusion (ESI)' },
      confusedCodeSymbol: 'ESI',
      howToTellApart: {
        ar: 'المسامية الدودية ملساء الجوانب ولها رأس كروي وأكثر قتامة لأنها غاز صرف، بينما الخبث مسنن الحواف وأفتح نسبياً.',
        en: 'Wormholes have smooth rounded walls, a bulbous head, and darker contrast (pure gas), whereas slag is jagged and slightly lighter gray.',
      },
    },
    repairMethod: {
      ar: 'تُقيّم في الأكواد كعيوب مستطيلة أو وفق جداول الامتداد (غالباً أشد خطورة من المسام الكروية لنقص المقطع المستمر): تُجلخ إن تجاوزت حدود الطول.',
      en: 'Often treated as linear/aligned porosity or elongated void; excavate completely if length or density exceeds governing code limit.',
    },
    preventionChecklist: [
      { ar: 'تنظيف وإزالة أي دهانات Primer أو رطوبة أو زيوت من منطقة التقاء الجذر.', en: 'Strip primers, grease, and moisture completely from root crevices.' },
      { ar: 'خفض سرعة اللحام لإتاحة وقت كافٍ لصعود الغاز عبر الحوض المنصهر.', en: 'Slow travel speed slightly so gases vent out of the molten pool.' },
    ],
  },

  porosity_hollow_bead: {
    id: 'porosity_hollow_bead',
    crossSectionType: 'porosity_hollow_bead',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.64,
    lateralOffsetNorm: 0,
    verticalZone: 'root',
    weldZone: {
      ar: 'محور خرزة الجذر تماماً في لحام الأنابيب السليلوزي (API 1104)',
      en: 'Centerline of Cellulosic Root Bead (API 1104 Pipeline Weld)',
    },
    edgeSharpness: {
      ar: 'خطية ملساء الجوانب مستديرة الأطراف (أقل حدة من LOP)',
      en: 'Smooth-walled elongated oval with rounded ends along root center',
    },
    geometrySignature: {
      ar: 'فجوة طولية داكنة مستوية الجوانب في وسط خرزة الجذر الفاتحة',
      en: 'Elongated smooth-contoured dark void running down center of light root bead',
    },
    attenuationPhysics: {
      ar: 'يمتلئ قلب خرزة الجذر بفقاعة غاز هيدروجينية ممتدة بدلاً من المعدن؛ فتمر الأشعة بسهولة عبر القلب المجوف لتصنع شريطاً داكناً ذا نهايات مستديرة في مركز الجذر.',
      en: 'A linear hydrogen/CO gas pocket fills the core of the root pass, producing a smooth dark oval void with rounded ends centered in the lighter root bead.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. لحام أنابيب رأسي للأسفل بإلكترود سليلوزي', en: '1. Vertical-Down Cellulosic SMAW Root Pass' },
        detail: {
          ar: 'يُولّد إلكترود E6010/E8010 سحابة غاز هيدروجين وأول أكسيد كربون كثيفة لحماية القوس.',
          en: 'E6010/E8010 cellulosic coating generates dense shielding gas inside the root keyhole.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. سرعة لحام عالية وقوس طويل', en: '2. Excessive Downhill Speed & Long Arc' },
        detail: {
          ar: 'يركض اللحام للأسفل بسرعة فتتجمد قشرة خرزة الجذر الخارجية فوق الغاز قبل خروجه.',
          en: 'Rapid downhill progression freezes the outer root shell around the gas stream.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '3. خرزة مجوفة في قلب الجذر (Hollow Bead)', en: '3. Hollow-Core Gas Tunnel in Root' },
        detail: {
          ar: 'يتكون تجويف أسطواني طويل على خط المنتصف دون انكشاف السطح إلا تحت الفحص الإشعاعي.',
          en: 'Leaves a smooth internal gas tube along root centerline revealed directly on RT film.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'سرعة التقدم للأسفل (Downhill Travel Speed) عالية جداً.', en: 'Overly fast vertical-down travel speed in root pass.' },
      { ar: 'جهد/طول قوس كبير أو انخفاض التيار أو فتحة جذر غير منتظمة.', en: 'Long arc voltage, low current, or overly tight root gap choking gas escape.' },
      { ar: 'إزالة غير كافية لخبث الإلكترو سليلوزي أو اهتزاز اليد.', en: 'Erratic manipulation with E6010/E7010 electrodes.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'عدم تغلغل الجذر (Incomplete Root Penetration — IP)', en: 'Incomplete Root Penetration (IP / LOP)' },
      confusedCodeSymbol: 'IP / LOP',
      howToTellApart: {
        ar: 'الخرزة المجوفة HB تقع داخل خرزة جذر مرسومة وتنتهي بأطراف مستديرة ناعمة وجدران ملساء، بينما IP حوافها حادة كالسكين وتستمر بمحاذاة الجدران غير المنصهرة.',
        en: 'Hollow Bead sits inside a visible root bead with smooth rounded ends and softer edges; IP shows dead-straight machined edges between unfused lands.',
      },
    },
    repairMethod: {
      ar: 'في API 1104 Sec. 9.3.9.4 يُسمح بـ HB حتى 13 مم (½ بوصة) منفردة؛ ما يزيد عن ذلك يُجلخ من الجذر ويُعاد لحامه.',
      en: 'API 1104 permits single Hollow Bead ≤ 13 mm (1/2"); longer or closely spaced HB requires root grind-out and re-weld.',
    },
    preventionChecklist: [
      { ar: 'الحفاظ على ضغط مناسب على القوس (Whip/Drag tightly) وعدم الإسراع بالجذر.', en: 'Keep arc short and control vertical-down speed consistently.' },
      { ar: 'التأكد من ثبات فتحة الجذر (2.4–3.2 مم) للسماح بتنفيس غازات السليلوز.', en: 'Keep consistent root gap so cellulosic gases vent freely inside the pipe.' },
    ],
  },

  tungsten_inclusion: {
    id: 'tungsten_inclusion',
    crossSectionType: 'tungsten_high_z',
    contrastPolarity: 'brighter_high_z',
    typicalDeltaHd: -0.85,
    lateralOffsetNorm: 0.08,
    verticalZone: 'mid',
    weldZone: {
      ar: 'أي موضع داخل معدن لحام الأرجون (GTAW / TIG Weld)',
      en: 'Anywhere Inside GTAW (TIG) Weld Metal',
    },
    edgeSharpness: {
      ar: 'حادة جداً واضحة المعالم على شكل شظية أو حبة مستديرة ساطعة',
      en: 'Extremely crisp angular splinter or sharp bright round pellet',
    },
    geometrySignature: {
      ar: 'بقعة بيضاء ساطعة جداً (أكثر إشراقاً من الصلب المحيط ومن الرصاص!)',
      en: 'Stark BRIGHT WHITE speck/splinter on negative radiographic film',
    },
    attenuationPhysics: {
      ar: 'للتنجستن عدد ذري ضخم (Z=74) وكثافة هائلة (19.3 جم/سم³ مقابل 7.85 للصلب)، لذا يمتص الفوتونات بشدة تزيد ~10 أضعاف الفولاذ فلا يصل ضوء تقريباً للفيلم ويظهر كأبيض ساطع ناصع (-ΔD).',
      en: 'Tungsten has Z=74 and density 19.3 g/cm³ (vs Fe Z=26, 7.85 g/cm³). It blocks X-rays ~10× stronger than steel, leaving silver halide unexposed as a stark WHITE shadow (ΔD < 0).',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'center',
        title: { ar: '1. تلامس قطب التنجستن مع حوض اللحام أو السلك', en: '1. Tungsten Electrode Touches Molten Pool or Filler' },
        detail: {
          ar: 'تنكسر شظية من طرف التنجستن أو تذوب قطرة وتعلق داخل المعدن المنصهر في لحام TIG.',
          en: 'Electrode tip dips into puddle or touches hot filler rod, snapping/melting off a dense fragment.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '2. بقاء التنجستن غير منصهر (نقطة انصهار 3422°C)', en: '2. Unmelted Tungsten Sinks in Steel (Tm 3422°C)' },
        detail: {
          ar: 'بما أن التنجستن ينصهر عند 3422°C والفولاذ عند 1500°C يبقى التنجستن جسماً صلباً كثيفاً عالقاً.',
          en: 'Tungsten melts at 3422°C vs 1500°C for steel, remaining a solid high-density foreign particle.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '3. امتصاص هائل للأشعة وظهور بقعة بيضاء ناصعة', en: '3. Extreme Beam Attenuation Casts White Shadow' },
        detail: {
          ar: 'يحجب التنجستن حزمة الإشعاع تماماً مقارنة بالحديد، فتخرج صورته بيضاء ساطعة على الفيلم.',
          en: 'The high-Z particle shields the emulsion behind it, producing the only truly bright-white defect on RT film.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'غمس إلكترود التنجستن في الحوض المنصهر (Tungsten Dip) أو لمسه لسلك الإضافة.', en: 'Dipping the GTAW electrode into molten pool or contacting the filler wire.' },
      { ar: 'زيادة تيار اللحام فوق قدرة قطر التنجستن فيتفتت طرف الإبرة.', en: 'Over-amperage melting/spitting the sharpened tungsten tip.' },
      { ar: 'جلخ طرف التنجستن بشكل غير صحيح أو بقاء شقوق على سطحه أو إغلاق غاز الأرجون مبكراً.', en: 'Incorrect transverse grinding or early argon post-flow shutoff oxidizing tip.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'طرطشة اللحام السطحية (Surface Weld Spatter)', en: 'Surface Weld Spatter Pellet' },
      confusedCodeSymbol: 'SPAT',
      howToTellApart: {
        ar: 'طرطشة السطح تبدو فاتحة قليلاً فقط لأنها فولاذ على فولاذ (+Δt صغير) ويمكن رؤيتها بالعين على السطح، أما التنجستن فأبيض ناصع جداً وموجود في لحام TIG الداخلي.',
        en: 'Surface spatter is steel-on-steel (only faintly lighter and visible visually on cap), whereas tungsten is dazzling stark white inside a GTAW weld.',
      },
    },
    repairMethod: {
      ar: 'تُقيّم في الأكواد كالشوائب الصلبة أو بالقطر (مع حدود صارمة في النووي والطيران وASME عند التجاوز): إذا زاد القطر/العدد عن الحد يُجلخ موضع TIG ويُعاد اللحام.',
      en: 'Measured by max particle dimension and count per ASME/AWS/ISO tables (stricter for nuclear/piping). Grind out if oversized and re-weld with clean tip.',
    },
    preventionChecklist: [
      { ar: 'جلخ طرف التنجستن طولياً (Longitudinally) مع محور الإبرة واستخدام قطر مناسب للأمبير.', en: 'Grind tungsten tip longitudinally and size electrode diameter to amperage.' },
      { ar: 'تثبيت اليد بمَسند مريح واستخدام High-Frequency Start بدلاً من Scratch Start.', en: 'Use High-Frequency (HF) arc start instead of touch-scratch start.' },
      { ar: 'إعادة سن الإبرة فوراً إذا تلوثت بطرف الحوض المنصهر.', en: 'Stop immediately and re-sharpen electrode if it touches the weld pool.' },
    ],
  },

  oxide_inclusion: {
    id: 'oxide_inclusion',
    crossSectionType: 'oxide_fold',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.34,
    lateralOffsetNorm: -0.15,
    verticalZone: 'mid',
    weldZone: {
      ar: 'منتصف ومقاطع لحام الألومنيوم أو الستانلس ستيل',
      en: 'Within Aluminum or Stainless Steel Weld Metal',
    },
    edgeSharpness: {
      ar: 'باهتة خيطية متداخلة ضعيفة التباين نسبياً',
      en: 'Wispy, faint, low-contrast irregular oxide ribbons',
    },
    geometrySignature: {
      ar: 'ظلال خيطية داكنة باهتة متداخلة أو متفرعة داخل معدن اللحام',
      en: 'Mottled, wispy dark/gray oxide folds suspended inside the weld',
    },
    attenuationPhysics: {
      ar: 'أكاسيد الألومنيوم والكروم أقل كثافة من المعدن أو مقاربة له أحياناً، لذا تُعطي فرق كثافة طفيفاً (+0.3 H&D) فتحتاج فيلماً عالي التباين (Class I) وحزمة دقيقة لرؤيتها.',
      en: 'Oxide films have modest density contrast relative to base alloy, producing subtle faint gray-dark wispy shadows best caught with fine-grain Class I film.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. نقص غاز التطهير الخلفي (Back Purging)', en: '1. Missing or Leaky Argon Back Purge' },
        detail: {
          ar: 'يتفاعل الكروم الحار في الستانلس ستيل مع الأكسجين مكوناً طبقة أكسيد خشنة (Sugaring) في الجذر.',
          en: 'Hot stainless root reacts with air inside the pipe, forming crusty chromium-oxide ("sugaring").',
        },
      },
      {
        zoneHighlight: 'bevel',
        title: { ar: '2. طبقة أكسيد عالية الانصهار لم تُفرش', en: '2. Refractory Oxide Layer Not Wire-Brushed' },
        detail: {
          ar: 'في الألومنيوم ينصهر المعدن عند 660°C بينما يظل الأكسيد صلباً حتى 2050°C فيُطوى داخل الحوض.',
          en: 'Al2O3 melts at 2050°C vs 660°C for aluminum, folding inside the weld pool if not cleaned.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '3. انطواء خيوط الأكسيد داخل التمريرات', en: '3. Oxide Films Trapped as Wispy Shadows' },
        detail: {
          ar: 'تعوق الأغشية الالتحام المتجانس وتظهر على الفيلم كخيوط باهتة غير منتظمة.',
          en: 'Oxide membranes disrupt metallic continuity and appear on film as subtle wispy dark lines.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'تسرب هواء إلى غاز التطهير الخلفي (Purge Oxygen > 0.1%) في الفولاذ المقاوم للصدأ.', en: 'Inadequate back-purge sealing allowing >0.1% O2 during stainless TIG root.' },
      { ar: 'عدم تنظيف الألومنيوم بفرشاة ستانلس نظيفة مخصصة قبل اللحام.', en: 'Omitting dedicated stainless wire-brushing and AC cleaning balance on aluminum.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'انحباس خبث خيطي أو عدم انصهار جزئي', en: 'Faint Elongated Slag or Partial LOF' },
      confusedCodeSymbol: 'ESI',
      howToTellApart: {
        ar: 'الأكاسيد ذات تباين منخفض وخيوط متعرجة باهتة وغالباً في سبائك لا يُستخدم فيها خبث (TIG Aluminum/SS).',
        en: 'Oxide folds have soft, wispy low-contrast edges and occur in flux-free GTAW aluminum or stainless welds.',
      },
    },
    repairMethod: {
      ar: 'مرفوضة إذا كونت ضعفاً مستمراً أو قشور Sugaring خشنة: يُزال الموضع بالجلخ، يُحكم غلق سدادات الأرجون الخلفية وتُعاد التعبئة.',
      en: 'Excavate oxidized zone by grinding, verify <500 ppm O2 back purge with oxygen analyzer, and re-weld.',
    },
    preventionChecklist: [
      { ar: 'قياس نسبة الأكسجين في غاز Purge الخلفي (< 0.05%) قبل بدء الجذر.', en: 'Verify back-purge oxygen level (<0.05% O2) before striking arc on stainless steel.' },
      { ar: 'ضبط توازن AC Cleaning في TIG الألومنيوم واستخدام فرشاة مخصصة.', en: 'Use dedicated stainless brush on aluminum and verify AC cleaning balance.' },
    ],
  },

  undercut_cap: {
    id: 'undercut_cap',
    crossSectionType: 'undercut_cap',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.42,
    lateralOffsetNorm: -0.78,
    verticalZone: 'cap',
    weldZone: {
      ar: 'الحافة الخارجية لغطاء اللحام (Outer Weld Cap Toe)',
      en: 'Outer Toe Line of Weld Cap Reinforcement',
    },
    edgeSharpness: {
      ar: 'حواف متدرجة الظلمة غير حادة تتبع تعرج حافة الغطاء',
      en: 'Diffuse, softly shaded ribbon tracing the cap toe contour',
    },
    geometrySignature: {
      ar: 'شريط داكن متوسط العرض يمتد بمحاذاة حافة الغطاء الخارجية تماماً',
      en: 'Dark ribbon border hugging the exact outer edge of the weld cap band',
    },
    attenuationPhysics: {
      ar: 'تآكل السطح الخارجي للمعدن الأساسي أسفل منسوب اللوح يقلل السماكة عند حافة الغطاء مباشرة (t - d_uc) مقارنة باللوح السليم المجاور، فيظهر خط داكن ناعم يلازم حافة اللحام، مع إمكانية رؤيته بالعين الميدانية (VT).',
      en: 'Gouging out base metal below flush surface reduces total steel thickness along the cap toe, yielding a diffuse dark border traceable right beside the cap edge.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'cap',
        title: { ar: '1. تيار مفرط أو جهد قوس عالٍ في تمريرة الغطاء', en: '1. Excessive Amperage / Arc Voltage on Cap' },
        detail: {
          ar: 'تحفر حرارة القوس المرتفعة حافة المعدن الأساسي بجانب الغطاء بعمق.',
          en: 'High arc heat melts away base plate along the weld toe edges.',
        },
      },
      {
        zoneHighlight: 'cap',
        title: { ar: '2. سرعة تقدم سريعة تمنع امتلاء الحز بالمعدن', en: '2. Fast Travel Starves Toe Fill' },
        detail: {
          ar: 'يتحرك القوس قبل أن يتدفق المعدن المنصهر لملء الحز الذي حفره عند الحافة.',
          en: 'Arc advances before molten filler washes back to fill the melted-out groove.',
        },
      },
      {
        zoneHighlight: 'cap',
        title: { ar: '3. أخدود سطحي ينقص السماكة ويُركز الإجهاد', en: '3. Thickness Deficit Creates Diffuse Dark Edge' },
        detail: {
          ar: 'يترك أخدوداً مفتوحاً يظهر في الفيلم الإشعاعي كظل داكن ملاصق تماماً لحافة الغطاء.',
          en: 'Leaves an open toe groove that acts as a stress riser and projects darker than adjacent base plate.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'أمبير أو فولت مرتفع جداً أثناء لحام الغطاء (Cap Pass).', en: 'Excessive current or arc length during capping pass.' },
      { ar: 'عدم التوقف للحظة عند أطراف الترجيح (Weave Dwell) وزاوية سلك غير سليمة.', en: 'Insufficient weave pause at bevel toes or poor electrode tilt angle.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'النهش الداخلي بالجذر (Internal Undercut) أو LOF', en: 'Internal Root Undercut or LOF' },
      confusedCodeSymbol: 'IUC / LOF',
      howToTellApart: {
        ar: 'النهش الخارجي يقع عند أقصى حافة الغطاء العريضة ويمكن لمسه والتحقق منه بالفحص البصري VT على السطح الخارجي مباشرةً!',
        en: 'External Cap Undercut runs along the outermost cap border and is directly verifiable by visual inspection (VT) on the outside surface.',
      },
    },
    repairMethod: {
      ar: 'يجب مطابقته مع معيار الفحص البصري والـ RT معاً (ASME B31.3 يحدّه ≤ min(1mm, t/4) و API 1104 له جدول أطوال خاصة): يُصلح بالجلخ الخفيف أو وضع تمريرة إصلاحية رفيعة (Temper Bead) مع الفحص.',
      en: 'Cross-check visually (VT) against governing code depth limits (often 0.5–1.0 mm max); blend smoothly by grinding if shallow or deposit weld bead.',
    },
    preventionChecklist: [
      { ar: 'تخفيف التيار في تمريرة الغطاء والتوقف 0.5 ثانية عند حافتي الغطاء.', en: 'Reduce cap amperage slightly and dwell briefly on both toes during weave.' },
      { ar: 'الحفاظ على قوس قصير وميل سليم للإلكترود.', en: 'Keep arc short and hold correct electrode angle into the bevel shoulder.' },
    ],
  },

  undercut_root: {
    id: 'undercut_root',
    crossSectionType: 'undercut_root',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.44,
    lateralOffsetNorm: -0.3,
    verticalZone: 'root',
    weldZone: {
      ar: 'ملاصق تماماً لحافة خرزة الجذر الداخلية (Adjacent to Root Bead)',
      en: 'Immediately Adjacent to Internal Root Bead Edge',
    },
    edgeSharpness: {
      ar: 'ظل داكن متدرج غير حاد ملاصق للشريط الفاتح لخرزة الجذر',
      en: 'Diffuse wavy dark groove shadow bordering the lighter root bead',
    },
    geometrySignature: {
      ar: 'شريط ظل داكن يلاصق جانب خرزة الجذر قرب منتصف اللحام',
      en: 'Soft-edged dark band immediately beside the root pass center strip',
    },
    attenuationPhysics: {
      ar: 'نقص السماكة الداخلية المجاورة لتعزيز الجذر يرفع كمية الأشعة النافذة مقارنة بجدار الماسورة، مكوناً شريطاً أغمق يتناقض مباشرة مع الشريط الأفتح لخرزة الجذر.',
      en: 'Internal wall erosion directly next to the thick root bead increases X-ray transmission, creating a dark shadow contrasting against the lighter root strip.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. حرارة مفرطة وتقوّس حاد في تمريرة الجذر', en: '1. Overheated Root Pass Erodes Internal Land' },
        detail: {
          ar: 'يُفرط اللحام في أمبير الجذر أو تمريرة التغطية الساخنة فيُذيب الحافة الداخلية للماسورة.',
          en: 'Excessive root or hot-pass amperage melts out the internal pipe edge next to root bead.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. سحب الجاذبية أو نقص تغذية السلك', en: '2. Insufficient Filler Fed Into Root Toe' },
        detail: {
          ar: 'ينقص المعدن المضاف في الزاوية الداخلية فتبقى قناة محفورة حول خرزة الجذر.',
          en: 'Insufficient filler wire addition leaves an eroded trench flanking the root pass.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '3. انخفاض محلي في جدار الأنبوب الداخلي', en: '3. Internal Wall Thinning Visible on Film' },
        detail: {
          ar: 'لا يظهر بالعين من الخارج في الأنابيب المغلقة فيُكتشف إشعاعياً كظل ملاصق للجذر.',
          en: 'Hidden inside closed piping, detected radiographically as a shadow hugging the root bead.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'تيار تمريرة الجذر أو Hot Pass مرتفع جداً أو سرعة بطيئة في وضع 5G العلوي.', en: 'Overly high root/hot-pass current or overheating at 6 o’clock/12 o’clock pipe positions.' },
      { ar: 'فتحة جذر ضيقة مع أمبير عالٍ لإجبار الاختراق.', en: 'Forcing penetration through a tight root gap using excessive amperage.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'شوائب الخبث الموازية للجذر (Wagon Tracks — ESI)', en: 'Wagon Tracks Slag (ESI)' },
      confusedCodeSymbol: 'ESI',
      howToTellApart: {
        ar: 'النهش الداخلي ظلاله متدرجة ضبابية وغالباً أغمق من معدن الأساس بينما حوافه ناعمة؛ أما Wagon Tracks فمتقطعة بحواف حادة ومسننة بين التمريرات.',
        en: 'Internal undercut has soft diffuse gradients and is darker than base metal, while wagon tracks show crisp, irregular ragged contours.',
      },
    },
    repairMethod: {
      ar: 'مقيد حسب API 1104 (جدول طول 50 مم إجمالاً بشروط) و ASME B31.3: عند التجاوز تُفتح الوصلة من الجذر ويُعاد اللحام بتيار مضبوط.',
      en: 'Subject to API 1104 / B31.3 length & depth limits (evaluated via density comparison against base plate); cut out and re-weld if exceeded.',
    },
    preventionChecklist: [
      { ar: 'ضبط أمبير الجذر وتزويد السلك بانتظام على جانبي الثقب (Keyhole).', en: 'Feed filler rod uniformly on root bevel walls without over-driving heat.' },
      { ar: 'التأكد من تطابق الجدارين وتقليل الـ Hot Pass في المواضع الحرجة.', en: 'Control hot-pass heat input so it does not remelt and undercut the root edge.' },
    ],
  },

  root_concavity: {
    id: 'root_concavity',
    crossSectionType: 'root_concavity',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.38,
    lateralOffsetNorm: 0,
    verticalZone: 'root',
    weldZone: {
      ar: 'منتصف جذر اللحام بعرض كامل الجذر (Root Center Band)',
      en: 'Centerline Across Root Bead Width',
    },
    edgeSharpness: {
      ar: 'حواف ناعمة ضبابية متدرجة الكثافة (ليست حادة ومستقيمة!)',
      en: 'Broad, soft, feathered density gradients — NOT sharp straight edges',
    },
    geometrySignature: {
      ar: 'شريط داكن عريض نسبياً متدرج في منتصف الجذر (يبدو كسحب داخلي مقعر)',
      en: 'Wide diffuse dark band centered along weld root tapering smoothly at edges',
    },
    attenuationPhysics: {
      ar: 'بسبب تقعر سطح الجذر للداخل ينخفض إجمالي السمك في وسط الجذر بشكل مقوس ناعم، لذا تزيد الكثافة الضوئية تدريجياً باتجاه خط المنتصف بدون قفزات حادة في الحواف.',
      en: 'The inward concave arch smoothly thins weld center thickness without vertical steps, creating a wide dark band with soft, feathered edges on film.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. انكماش وسحب الحوض لأعلى بالشد السطحي', en: '1. Surface Tension Pulls Root Upward' },
        detail: {
          ar: 'في لحام TIG (خاصة المواضع العلوية 6 ساعة) يسحب الشد السطحي وضغط التطهير المعدن السائل للداخل.',
          en: 'In overhead TIG or excessive purge pressure, surface tension sucks molten root upward into bevel.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. فتحة جذر واسعة مع نقص السلك المضاف', en: '2. Wide Root Gap With Under-Fed Filler' },
        detail: {
          ar: 'لا يكفي السلك المغذى لملء حجم الجذر بالكامل فيغوص السطح الداخلي للداخل (Suck-Back).',
          en: 'Insufficient filler metal feed leaves root profile sunken below inside pipe wall.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '3. تقوس مقعر يقلل سماكة الجذر الفعالة', en: '3. Concave Arch Creates Feathered Dark Band' },
        detail: {
          ar: 'يظهر في الفيلم أكثر قتامةً من معدن الأساس، ويختلف كلياً عن IP بنعومة حوافه.',
          en: 'Film density rises slightly darker than base metal across a smooth feathered contour.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'حرارة تمريرة ثانية (Hot Pass) عالية تعيد صهر الجذر وتسحبه للخارج.', en: 'Overheated second pass remelting root bead and sucking it upward.' },
      { ar: 'ضغط غاز تطهير خلفي (Back-Purge) زائد يدفع الجذر للخارج أو نقص السلك بفتحة جذر عريضة.', en: 'Excessive internal purge pressure or insufficient filler rod feed.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'عدم تغلغل الجذر (Incomplete Root Penetration — LOP/IP)', en: 'Incomplete Penetration (LOP / IP)' },
      confusedCodeSymbol: 'LOP / IP',
      howToTellApart: {
        ar: 'عدم التغلغل (IP) له حواف مستقيمة قاطعة كالشفرة وشريطه ضيق، أما تقعر الجذر فأعرض، حوافه ضبابية ناعمة، وغالباً يُقبل في ASME B31.3 إذا كانت الكثافة لا تتجاوز معدن الأساس.',
        en: 'IP has razor-sharp parallel straight walls; Root Concavity is broader with soft feathered margins and is often accepted in B31.3 if film density does not exceed adjacent base metal.',
      },
    },
    repairMethod: {
      ar: 'مقبول في العديد من الأكواد إذا لم يتجاوز إجمالي السمك المفقود سماكة الجدار (أي كثافة الفيلم عند التقعر ≤ كثافة معدن الأساس في ASME B31.3)؛ إذا أغمق من معدن الأساس يُستأصل ويعاد لحامه.',
      en: 'Often acceptable if concavity depth keeps total weld ≥ base wall (film density ≤ adjacent base metal per ASME B31.3); if darker than base metal, grind out and re-weld.',
    },
    preventionChecklist: [
      { ar: 'الحد من ضغط غاز Purge الخلفي (≤ 25 مم ماء / تدفق هادئ) ودفع السلك لداخل الجذر.', en: 'Control internal back-purge pressure gently and feed filler wire slightly into the root.' },
      { ar: 'تجنب المبالغة في أمبير التمريرة الثانية فوق جذر رقيق.', en: 'Avoid overheating the hot pass over a thin GTAW root pass.' },
    ],
  },

  burn_through: {
    id: 'burn_through',
    crossSectionType: 'burn_through',
    contrastPolarity: 'darker_void',
    typicalDeltaHd: 0.82,
    lateralOffsetNorm: 0,
    verticalZone: 'root',
    weldZone: {
      ar: 'مركز خرزة الجذر كبقعة موضعية عميقة',
      en: 'Root Pass Center as Localized Melt-Through Spot',
    },
    edgeSharpness: {
      ar: 'بقعة دائرية داكنة جداً محاطة بحلقة أفتح (متدلي المعدن)',
      en: 'Intense localized dark round crater ringed by a lighter metal halo',
    },
    geometrySignature: {
      ar: 'فجوة دائرية شديدة السواد بالمنتصف يحيط بها طوق فاتح من المعدن المنصهر المتدلي (Icicles)',
      en: 'Deep black circular crater surrounded by a pale bright ring of slumped metal',
    },
    attenuationPhysics: {
      ar: 'انهيار حوض الجذر للأسفل يخلق حفرة رقيقة جداً في الوسط (نفاذ فوتوني هائل = بقعة شديدة السواد) يحيط بها أو يجاورها كتل معدن متدلية زائدة السماكة (حلقة فاتحة)!',
      en: 'Blown-out weld pool leaves a deeply thinned central crater (intense black center) encircled by slumped thick molten icicles that absorb extra rays (bright halo).',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. اتساع فتحة الجذر أو رقة وجه الجذر (Knife Edge)', en: '1. Wide Root Gap or Feather-Thin Land' },
        detail: {
          ar: 'تقل كتلة المعدن في حافة الجذر عن قدرتها على تحمل حرارة القوس الكهربائي.',
          en: 'Excessive root opening or sharp knife-edge root land cannot support molten pool heat.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. تيار مفرط أو توقف طويل بنفس النقطة', en: '2. Over-Amperage or Arc Dwelling Too Long' },
        detail: {
          ar: 'ينثقب الحوض المنصهر ويسقط بعض المعدن داخل الأنبوب على هيئة قطرات متدلية (Icicles).',
          en: 'Arc blows straight through root pool, dripping molten metal inside pipe as icicles.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '3. حفرة رقيقة بالمنتصف + هالة متدلية', en: '3. Thinned Crater + Thick Slump Ring' },
        detail: {
          ar: 'تُنتج تناقضاً مزدوجاً في الفيلم: مركزاً شديد السواد وحلقة فاتحة من المعدن المتجمع.',
          en: 'Produces a dual signature on film: a very dark central pit rimmed by a lighter thick metal ring.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'أمبير جذر مرتفع جداً أو تباطؤ حركة اليد.', en: 'Excessive root amperage or slow travel speed.' },
      { ar: 'فتحة جذر متسعة (> 4.5 مم) أو وجه جذر نحيف للغاية.', en: 'Oversized root gap or thin feather-edge root land.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'مسامية كبيرة مفردة (Large Gas Pore)', en: 'Large Single Gas Pore' },
      confusedCodeSymbol: 'SP',
      howToTellApart: {
        ar: 'احتراق الجذر محاط بهالة دائرية فاتحة غير منتظمة (المعدن المسال المتدلي للداخل) ويمتد عادة بقطر أكبر في وسط الجذر؛ بينما المسام بدون هالة فاتحة.',
        en: 'Burn-through is framed by a pale bright halo of slumped internal metal drops (icicles); gas pores have no bright surrounding halo.',
      },
    },
    repairMethod: {
      ar: 'مرفوض في API 1104 عند تجاوز 6 مم أو إتلاف سماكة الجدار، ومرفوض في ASME عند تعدي حدود الكثافة: يُستأصل الموضع بالكامل وتُضبط الفتحة بالبناء (Buttering) إن لزم.',
      en: 'Grind out blown-out crater and any internal icicles; rebuild bevel land (butter if gap wide), re-weld, and re-radiograph.',
    },
    preventionChecklist: [
      { ar: 'فحص سماكة وجه الجذر (1.6 مم) قبل الإغلاق.', en: 'Check uniform 1.6 mm root face thickness around full pipe circumference.' },
      { ar: 'خفض الأمبير فوراً أو تطبيق تقنية Stepping عند اتساع الثقب.', en: 'Reduce amperage or step-out briefly if keyhole widens excessively.' },
    ],
  },

  linear_misalignment_hilo: {
    id: 'linear_misalignment_hilo',
    crossSectionType: 'hilo_offset',
    contrastPolarity: 'step_shift',
    typicalDeltaHd: 0.40,
    lateralOffsetNorm: 0,
    verticalZone: 'root',
    weldZone: {
      ar: 'محور خط التقاء الحافتين في جذر الأنبوب (Root Seam Step)',
      en: 'Root Seam Axis (Pipe-to-Pipe Internal Step)',
    },
    edgeSharpness: {
      ar: 'خط فاصل مستقيم حاد يفصل بين منطقتين مختلفتي الكثافة الضوئية',
      en: 'Abrupt straight density step line separating a lighter half and darker half',
    },
    geometrySignature: {
      ar: 'نصف جذر فاتح ونصف أغمق يفصل بينهما خط مستقيم حاد ممتد بطول الوصلة',
      en: 'Step-change across centerline: one side visibly lighter than the adjacent side with one crisp edge',
    },
    attenuationPhysics: {
      ar: 'نتيجة ترحيل جدار إحدى الماسورتين، يكون لأحد الجانبين سطح بارز إضافي أو ظل انسياب مختلف يغير الامتصاص فجأة عبر خط التماس (Side A ≠ Side B)، مكوناً حافة مستقيمة واحدة من جهة الصفيحة الأعلى وانسحاباً متدرجاً في الجهة الأخرى.',
      en: 'Offset internal pipe walls create an asymmetric thickness step across the weld centerline: one half stays consistently lighter/darker than the other with one sharp edge.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. اختلاف أقطار أو بيضاوية الماسورتين', en: '1. Pipe Out-of-Roundness or ID Mismatch' },
        detail: {
          ar: 'تُركّب ماسورتان باختلاف قطر داخلي أو دون استخدام كلاب محاذاة (Internal Line-Up Clamp).',
          en: 'Two pipes with mismatched wall thickness or out-of-roundness are tacked without alignment clamping.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '2. تكوّن درجة (عتبة) حادة داخل الجذر', en: '2. Internal Step Edge Formed at Root' },
        detail: {
          ar: 'تبرز حافة أحد الجدارين للداخل مع تغلغل جزئي أو متدرج فوق الكتف السفلي.',
          en: 'One pipe wall protrudes inward, forcing the root bead over a vertical step.',
        },
      },
      {
        zoneHighlight: 'root',
        title: { ar: '3. قفزة مفاجئة في الكثافة الضوئية بالفيلم', en: '3. Abrupt Optical Density Step Across Seam' },
        detail: {
          ar: 'يميز المفتش Hi-Lo برؤية اختلاف الإضاءة المستمر بين النصف العلوي والسفلي من خط الجذر.',
          en: 'Film displays a sustained tonal difference between top and bottom halves divided by one sharp straight seam.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'عدم استخدام مشابك المحاذاة أو المعايرة (Alignment Clamps / Bridging Dogs).', en: 'Inadequate internal/external line-up clamping prior to tack welding.' },
      { ar: 'عدم عمل Counter-Boring لتوحيد القطر الداخلي بين سماكتين مختلفتين.', en: 'Omitted internal taper machining (counter-bore) when joining unequal wall thicknesses.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'عدم تغلغل الجذر (IP) أو عدم انصهار الجذر (Root LOF)', en: 'Incomplete Root Penetration (IP) or Root LOF' },
      confusedCodeSymbol: 'IP / LOF',
      howToTellApart: {
        ar: 'في Hi-Lo يكون هناك اختلاف سطوع مستمر بين الجانب الأيمن والأيسر (أحد الجانبين أفتح تماماً من الآخر)، أما IP فشريط داكن محصور في الوسط وله حافتان حادتان وجانباه بنفس السطوع.',
        en: 'Hi-Lo exhibits an overall density step where one side of the centerline is lighter than the other (only ONE sharp edge); IP is a narrow dark band flanked by two equal-density plates.',
      },
    },
    repairMethod: {
      ar: 'مقيد بحدود الكود (مثل 1.5–3.0 مم في ASME/ISO/API): إذا تجاوز المسموح أو صاحبه عدم تغلغل يجب قطع الوصلة وإعادة المحاذاة أو تنفيذ Counter-Bore.',
      en: 'If offset exceeds code limit (typically 1.5–3.0 mm) or leaves unfused root corner, cut out joint, re-align with clamp/taper, and re-weld.',
    },
    preventionChecklist: [
      { ar: 'قياس التفاوت الداخلي بمقياس Hi-Lo Gauge قبل عمل التثبيت النهائي.', en: 'Check internal root alignment with a calibrated Hi-Lo gauge before tacking.' },
      { ar: 'عمل جلخ مائل داخلي (1:4 Taper) عند اختلاف سماكات الوصل.', en: 'Machine a 1:4 internal transition taper when joining pipes of unequal wall thickness.' },
    ],
  },

  sound: {
    id: 'sound',
    crossSectionType: 'sound_weld',
    contrastPolarity: 'baseline',
    typicalDeltaHd: 0,
    lateralOffsetNorm: 0,
    verticalZone: 'mid',
    weldZone: {
      ar: 'معدن لحام متجانس بالكامل من الجذر حتى الغطاء',
      en: 'Uniform Sound Weld Metal From Root to Cap',
    },
    edgeSharpness: {
      ar: 'انسياب متدرج ناعم بين معدن الأساس، الغطاء، وجذر اللحام دون أي قفزات حادة',
      en: 'Smooth gradual transition from base metal across cap ripples and root crown',
    },
    geometrySignature: {
      ar: 'شريط فاتح متجانس للغطاء والتموجات، وسط أفتح قليلاً لخرزة الجذر، ووضوح أسلاك IQI',
      en: 'Clean homogeneous weld cap ripples, slightly lighter root pass, crisp IQI wires',
    },
    attenuationPhysics: {
      ar: 'اللحام السليم يزيد سمك الفولاذ قليلاً عند التعزيز (Cap + Root Reinforcement) مما يرفع الامتصاص بانتظام فتكون كثافة اللحام أقل قليلاً (~0.15–0.25 H&D أفتح) من معدن الأساس دون أي بقع داكنة أو ناصعة حادة.',
      en: 'Extra reinforcement thickness smoothly raises radiation attenuation, making sound weld metal slightly lighter than parent plate with zero abrupt dark spikes or white specks.',
    },
    whyItHappenedSteps: [
      {
        zoneHighlight: 'root',
        title: { ar: '1. تجهيز وصلة ومحاذات مثالية (WPS Fit-Up)', en: '1. Qualified Fit-Up & Clean Bevels' },
        detail: {
          ar: 'تضمن فتحة الجذر والنظافة التامة انصهاراً كاملاً في القاع دون حبس غازات أو خبث.',
          en: 'Verified root gap, bright-metal bevel prep, and dry consumables ensure full root fusion.',
        },
      },
      {
        zoneHighlight: 'center',
        title: { ar: '2. ضبط التيار، السرعة، والتنظيف بين التمريرات', en: '2. Balanced Heat Input & Interpass Cleaning' },
        detail: {
          ar: 'يتدفق الحوض بانسيابية متزنة مع تجانس بلوري كامل وخلو من الفجوات.',
          en: 'Consistent amperage, dwell on sidewalls, and thorough slag removal keep weld uniform.',
        },
      },
      {
        zoneHighlight: 'cap',
        title: { ar: '3. فيلم إشعاعي مطابق لكود ASME/ISO', en: '3. Compliant Film Density & IQI Sensitivity' },
        detail: {
          ar: 'تقع الكثافة الضوئية بين 2.0 و4.0 H&D وتظهر أسلاك IQI المطلوبة بوضوح تام.',
          en: 'Film settles cleanly inside 2.0–4.0 H&D with essential IQI wire visible and zero rejectable flaws.',
        },
      },
    ],
    weldingProcessCauses: [
      { ar: 'تنفيذ مطابق تماماً لإجراء اللحام المعتمد WPS ومراقبة الجودة الميدانية.', en: 'Full compliance with qualified Welding Procedure Specification (WPS) & clean prep.' },
    ],
    lookAlikeComparison: {
      confusedWith: { ar: 'عيوب الفيلم الصنعية (Artifacts) كخدش الكاسيت أو علامات الحموض', en: 'Film Processing Artifacts (Static, Crimps, Scratches)' },
      confusedCodeSymbol: 'ART',
      howToTellApart: {
        ar: 'تظهر علامات الانحناء (Crescent Marks) كبقع هلالية خارج خط اللحام أيضاً؛ تحقق دائماً من نظافة الفيلم تحت زاوية إضاءة مائلة قبل الحكم.',
        en: 'Handling crimps and chemical stains often stray outside the weld zone; inspect film obliquely under surface glare to confirm artifacts vs internal flaws.',
      },
    },
    repairMethod: {
      ar: 'مقبول في جميع الأكواد (ACCEPT): يُعتمد التقرير الإشعاعي ويُسلم اللحام دون الحاجة لأي إعادة عمل.',
      en: 'Unanimous ACCEPT across all 7 international codes — sign off RT report and release weld joint.',
    },
    preventionChecklist: [
      { ar: 'توثيق قراءة الدنسيتوميتر وأرقام أسلاك IQI الظاهرة في سجل الجودة.', en: 'Log H&D density verification & essential IQI wire visibility in inspection dossier.' },
    ],
  },
};

export function mapClassificationToExplainerId(
  cls: RtDefectClassification | RtExplainerDefectId
): RtExplainerDefectId {
  switch (cls) {
    case 'crack':
      return 'crack_longitudinal';
    case 'slag_inclusion':
      return 'slag_elongated_wagon';
    case 'porosity':
      return 'porosity_scattered';
    case 'undercut':
      return 'undercut_cap';
    case 'incomplete_penetration':
    case 'lack_of_fusion':
    case 'tungsten_inclusion':
    case 'sound':
      return cls;
    default:
      return cls in RT_DEFECT_ROOT_CAUSE_PROFILES
        ? (cls as RtExplainerDefectId)
        : 'incomplete_penetration';
  }
}

export function getDefectRootCauseProfile(
  defectOrCls: RtDefectClassification | RtExplainerDefectId
): RtDefectRootCauseProfile {
  const id = mapClassificationToExplainerId(defectOrCls);
  return RT_DEFECT_ROOT_CAUSE_PROFILES[id];
}
