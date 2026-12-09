import { Language } from '../types';
import type { MistakeSimSpec } from './ndeEd/types';

export type LocalText = Record<Language, string>;
export interface AcademySource { id: string; title: string; publisher: string; url: string; kind: LocalText; }
export interface KnowledgeLesson {
  id: string; discipline: string; title: LocalText; summary: LocalText;
  minutes: number; prerequisites: LocalText; sections: { heading: LocalText; body: LocalText }[];
  example: LocalText; question: LocalText; options: LocalText[]; answer: number; explanation: LocalText;
  optionFeedback?: LocalText[];
  mistakeSim?: MistakeSimSpec;
  sources: string[];
}
export const text = (ar: string, en: string): LocalText => ({ ar, en });
export const ACADEMY_SOURCES: AcademySource[] = [
  { id: 'ae', publisher: 'ASNT', title: 'Acoustic Emission Testing', url: 'https://www.asnt.org/what-is-nondestructive-testing/methods/acoustic-emission-testing', kind: text('شرح رسمي للطريقة', 'Official method overview') },
  { id: 'lt', publisher: 'ASNT', title: 'Leak Testing', url: 'https://www.asnt.org/what-is-nondestructive-testing/methods/leak-testing', kind: text('شرح رسمي للطريقة', 'Official method overview') },
  { id: 'iaea', publisher: 'IAEA', title: 'TECDOC-628/Rev.2 — Training Guidelines in NDT', url: 'https://www-pub.iaea.org/MTCD/Publications/PDF/TE_628_Rev_2_web.pdf', kind: text('دليل مناهج • مرجع تأسيسي', 'Syllabus guide • foundational reference') },
  { id: 'surface', publisher: 'IAEA', title: 'TCS-11 — Liquid Penetrant and Magnetic Particle Testing at Level 2 (2000)', url: 'https://www-pub.iaea.org/MTCD/Publications/PDF/TCS-11.pdf', kind: text('كتاب تدريبي قديم • ليس مرجعاً للحدود التنظيمية الحالية', 'Historical training manual • not current regulatory limits') },
  { id: 'asnt', publisher: 'ASNT', title: 'What is Nondestructive Testing? Methods & Certification', url: 'https://www.asnt.org/what-is-nondestructive-testing', kind: text('شرح رسمي للطرق والتأهيل', 'Official methods and certification overview') },
  { id: 'paut', publisher: 'TWI', title: 'Phased Array Ultrasonic Testing', url: 'https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/phased-array-ultrasonic-testing', kind: text('مرجع تقني', 'Technical overview') },
  { id: 'tofd', publisher: 'TWI', title: 'Time of Flight Diffraction', url: 'https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/time-of-flight-diffraction', kind: text('مرجع تقني', 'Technical overview') },
  { id: 'welding', publisher: 'TWI', title: 'Weldability — Carbon Manganese and Low Alloy Steels', url: 'https://www.twi-global.com/technical-knowledge/job-knowledge/weldability-of-materials-carbon-manganese-and-low-alloy-steels-019', kind: text('شرح علم المعادن وقابلية اللحام', 'Metallurgy and weldability guidance') },
  { id: 'hydrogen', publisher: 'TWI', title: 'Hydrogen Cracks in Steels — Prevention and Best Practice', url: 'https://www.twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-prevention-and-best-practice-046', kind: text('مرجع تقني • ليس إجراء لحام', 'Technical guidance • not a welding procedure') },
  { id: 'api', publisher: 'API', title: 'API 570 — Piping Inspector / Body of Knowledge', url: 'https://www.api.org/products-and-services/individual-certification-programs/certifications/api570', kind: text('متطلبات رسمية • راجع إصدار نافذة الامتحان', 'Official requirements • check exam window edition') },
  { id: 'rbi', publisher: 'API', title: 'API 580 — Risk Based Inspection / Body of Knowledge', url: 'https://www.api.org/products-and-services/individual-certification-programs/certifications/api580', kind: text('متطلبات رسمية', 'Official requirements') },
  { id: 'ampp', publisher: 'AMPP', title: 'Coating Inspector Program — Level 1', url: 'https://www.ampp.org/education/education-resources/courses-by-program/coating-inspector-program/cip-1', kind: text('مسار تدريب وتأهيل رسمي', 'Official training and qualification pathway') },
  { id: 'iso', publisher: 'ISO', title: 'ISO/IEC 17025 — Laboratory Competence', url: 'https://www.iso.org/publication/PUB100424.html', kind: text('تعريف رسمي بكفاءة المختبرات', 'Official laboratory competence introduction') },
  { id: 'safety', publisher: 'IAEA', title: 'Radiation Protection Optimization in Industrial Radiography', url: 'https://www.iaea.org/resources/webinar/radiation-protection-optimization-in-industrial-radiography', kind: text('توعية بالسلامة • يتناول SSG-11', 'Safety awareness • discusses SSG-11') },
];

export const KNOWLEDGE_LESSONS: KnowledgeLesson[] = [];

// Original bilingual teaching notes; source links are supporting reading, not copied standards.
function lesson(
  id: string,
  discipline: string,
  title: LocalText,
  summary: LocalText,
  prerequisites: LocalText,
  principle: LocalText,
  practice: LocalText,
  limits: LocalText,
  example: LocalText,
  question: LocalText,
  options: LocalText[],
  answer: number,
  explanation: LocalText,
  sources: string[],
  optionFeedback?: LocalText[],
  mistakeSim?: MistakeSimSpec,
) {
  KNOWLEDGE_LESSONS.push({
    id, discipline, title, summary, prerequisites, minutes: 10,
    sections: [
      { heading: text('المبدأ العلمي', 'Scientific principle'), body: principle },
      { heading: text('التطبيق الهندسي', 'Engineering application'), body: practice },
      { heading: text('الحدود والأخطاء الشائعة', 'Limitations and common mistakes'), body: limits },
    ],
    example, question, options, answer, explanation, optionFeedback, mistakeSim, sources,
  });
}

lesson('measurement', 'conventional_ndt', text('القياس والوحدات وعدم اليقين', 'Measurement, units & uncertainty'), text('ابدأ هنا: كيف تتحول قراءة الجهاز إلى نتيجة يمكن الوثوق بها؟', 'Start here: turn an instrument reading into a defensible result.'), text('لا توجد متطلبات سابقة', 'No prerequisites'),
text('القيمة المقاسة ليست القيمة الحقيقية بالضرورة. الدقة تعبر عن قرب القياس من القيمة المرجعية، والتكرارية تعبر عن تقارب القراءات المتكررة. المعايرة تربط الجهاز بمرجع معروف مع توثيق عدم اليقين؛ والتحقق الدوري يؤكد استمرار الأداء ضمن المتطلبات.', 'A measured value is not necessarily the true value. Accuracy describes closeness to a reference; repeatability describes agreement between repeated readings. Calibration relates the instrument to known references with documented uncertainty; periodic verification checks continued performance.'),
text('سجل الوحدة ودقة العرض ورقم الجهاز ومرجع المعايرة وحالة السطح والحرارة. حوّل الوحدات قبل التعويض في المعادلات؛ 1 MHz يساوي مليون Hz و1 mm يساوي 0.001 m. عند الحكم قرب حد القبول، اتبع قاعدة القرار المتفق عليها ولا تتجاهل عدم اليقين.', 'Record units, resolution, instrument ID, calibration reference, surface condition and temperature. Convert units before using equations: 1 MHz is one million Hz and 1 mm is 0.001 m. Near an acceptance boundary, follow the agreed decision rule rather than ignoring uncertainty.'),
text('زيادة الأرقام بعد العلامة العشرية لا تجعل القياس أكثر دقة. تكرار القياس بنفس الخطأ في سرعة الصوت يعطي نتائج متقاربة لكنها منحازة.', 'More decimal places do not improve accuracy. Repeating a measurement with an incorrect sound velocity can produce consistent but biased results.'),
text('قراءات سمك 10.1، 10.2، 10.1 mm: المتوسط نحو 10.13 mm، لكن عرض 10.133333 ليس مبرراً دون معرفة عدم اليقين ودقة الجهاز.', 'Thickness readings of 10.1, 10.2 and 10.1 mm average about 10.13 mm; reporting 10.133333 is not justified without considering uncertainty and resolution.'),
text('عند تسجيل قراءات متطابقة تقريباً للسماكة (10.11 و10.12 و10.11 mm) على عينة مرجعية سماكتها الحقيقية 12.00 mm، أي وصف هندسي يفسر الحالة؟', 'When thickness readings cluster tightly (10.11, 10.12, 10.11 mm) on a 12.00 mm reference block, which metrological diagnosis applies?'),
[
  text('تكرارية منخفضة ودقة عالية لأن الجهاز مستقر', 'Low repeatability and high accuracy because the display is stable'),
  text('تكرارية عالية مع انحياز منتظم (خطأ معايرة مثل سرعة الصوت)', 'High repeatability with systematic bias (e.g., wrong velocity calibration)'),
  text('دقة معتمدة تلقائياً ما دامت الدقة الرقمية 0.01 mm', 'Guaranteed true accuracy because digital resolution reaches 0.01 mm'),
  text('تلاشي عدم اليقين بمجرد أخذ المتوسط الحسابي لثلاث قراءات', 'Zero measurement uncertainty once three readings are averaged'),
], 1,
text('التكرارية العالية (Precision) تعني تقارب القراءات فقط، ولا تستبعد الانحياز المنتظم (Bias) الناتج عن خطأ المعايرة؛ يلزم مرجع معايرة مطابق للتحقق من الدقة.', 'High repeatability confirms precision only; it never eliminates systematic bias caused by miscalibration. Accuracy requires traceable reference verification.'),
['iso', 'iaea'],
[
  text('خطأ: تجمّع القراءات يعبر عن تكرارية عالية، بينما البعد عن 12.00 mm يكشف انخفاض الدقة.', 'Incorrect: tight clustering shows high repeatability, whereas the offset from 12.00 mm reveals poor accuracy.'),
  text('صحيح: تقارب القراءات يثبت التكرارية بينما الفرق الثابت (-1.89 mm) يكشف خطأً منتظماً مثل ضبط سرعة صوت خاطئة.', 'Correct: tight clustering proves repeatability while the consistent -1.89 mm shift reveals systematic bias such as wrong velocity calibration.'),
  text('خطأ: دقة العرض (Resolution) إلى 0.01 mm لا تمنع انحياز القراءة إذا كان الصفر أو السرعة غير معايرَين.', 'Incorrect: display resolution (0.01 mm) cannot cure a miscalibrated zero offset or sound velocity.'),
  text('خطأ: المتوسط الحسابي يقلل التشتت العشوائي لكنه لا يزيل الانحياز المنتظم.', 'Incorrect: averaging reduces random scatter only; it leaves systematic bias untouched.'),
],
{
  experimentId: 'exp-measurement-uncertainty',
  topicFocus: 'accuracy_repeatability',
  preset: { systematicBias: 1.9, spread: 0.08 },
  mistakeLabel: { ar: 'انحياز معايرة منتظم (+1.9 mm) مع تكرارية عالية', en: 'Systematic bias (+1.9 mm) despite tight repeatability' },
});

lesson('waves', 'conventional_ndt', text('فيزياء الموجات وحساب زمن الرحلة', 'Wave physics & time of flight'), text('السرعة والتردد والطول الموجي قبل تشغيل UT.', 'Velocity, frequency and wavelength before UT operation.'), text('الوحدات والجبر الأساسي', 'Units and basic algebra'),
text('الموجة الطولية تهتز موازية للانتشار، والقصية عمودياً عليه. العلاقة λ = v/f تربط الطول الموجي بالسرعة والتردد. تتغير السرعة باختلاف المادة ونوع الموجة والحرارة، لذلك لا تستخدم قيمة فولاذ واحدة لكل المواد.', 'Longitudinal waves vibrate parallel to propagation; shear waves vibrate transversely. The relationship λ = v/f connects wavelength, velocity and frequency. Velocity depends on material, wave mode and temperature; one steel value is not universal.'),
text('في pulse-echo يقطع الصوت المسافة إلى العاكس ثم يعود؛ لذا السمك t = v × Δt / 2 بعد تصحيح تأخير المسبار. التردد الأعلى قد يحسن الفصل لكنه يزيد التوهين في بعض المواد. يحدد التطبيق المفاضلة بين الاختراق والدقة.', 'In pulse-echo the wave travels to the reflector and back, so thickness t = v × Δt / 2 after probe-delay correction. Higher frequency can improve resolution but increases attenuation in some materials. The application determines the penetration–resolution trade-off.'),
text('نسيان القسمة على اثنين يضاعف السمك. خشونة السطح والحبيبات الكبيرة وضعف الاقتران قد تخفض الإشارة دون وجود عيب.', 'Omitting the factor of two doubles thickness. Surface roughness, coarse grains and poor coupling can reduce a signal without a flaw.'),
text('عند v = 5920 m/s وf = 4 MHz يكون λ = 1.48 mm. وإذا كان زمن الذهاب والعودة 10 µs فالسمك النظري 29.6 mm.', 'At v = 5920 m/s and f = 4 MHz, λ = 1.48 mm. A 10 µs round-trip time corresponds to a theoretical thickness of 29.6 mm.'),
text('في فحص السماكة بنبضة-صدى (Pulse-Echo)، ما الخطأ الذي يقع فيه الفاحص إذا عوّض بالزمن المقاس مباشرة في t = v × Δt دون القسمة على 2؟', 'In pulse-echo thickness gauging, what error occurs if Δt is entered directly into t = v × Δt without dividing by 2?'),
[
  text('الحصول على نصف السماكة الحقيقية بسبب انعكاس الطور', 'Reading half the actual wall thickness due to phase reversal'),
  text('قراءة ضعف السماكة الحقيقية لأن الموجة قطعت المسافة ذهاباً وإياباً', 'Reading double the true wall thickness because the pulse traveled out and back'),
  text('تعويض تأخير الإسفين تلقائياً دون الحاجة لكتلة المعايرة', 'Automatically compensating wedge delay without a calibration block'),
  text('انخفاض تردد المسبار إلى النصف داخل الفولاذ الكربوني', 'Halving the transducer frequency inside carbon steel'),
], 1,
text('الموجة في نمط Pulse-Echo تقطع جدار العينة ذهاباً نحو السطح الخلفي ثم إياباً للمسبار (2t)، لذا إهمال القسمة على 2 يضاعف السماكة المحسوبة.', 'In pulse-echo testing the wave traverses the wall thickness twice (to backwall and back); omitting the factor of 2 doubles the calculated thickness.'),
['iaea'],
[
  text('خطأ: السماكة المقاسة تتضاعف ولا تتنصف لأن الزمن يشمل مسارين كاملين.', 'Incorrect: computed thickness doubles rather than halves because Δt spans two full traverses.'),
  text('صحيح: المسار المقطوع هو 2t، لذا القسمة على 2 أساسية لإيجاد السماكة الفعلية t.', 'Correct: total path is 2t, so dividing by 2 is mandatory to recover true thickness t.'),
  text('خطأ: تأخير الإسفين أو غشاء التلامس يتطلب معايرة منفصلة لـ Zero Offset.', 'Incorrect: probe/wedge wear-plate delay requires separate zero-offset calibration.'),
  text('خطأ: التردد ثابت يحدده المسبار والنبضة ولا يتغير بقانون زمن الرحلة.', 'Incorrect: transducer frequency is governed by the crystal and pulser, not travel-time arithmetic.'),
],
{
  experimentId: 'exp-acoustic-impedance',
  topicFocus: 'near_field_spread',
  preset: { frequencyMHz: 10, velocityMs: 5920 },
  mistakeLabel: { ar: 'معايرة سرعة وزمن غير متوافقة مع المادة', en: 'Mismatched sound velocity & path timing check' },
});

lesson('vt', 'conventional_ndt', text('الفحص البصري وقراءة الوصلات VT', 'Visual testing & weld geometry'), text('تعرف على العينة قبل اختيار الاختبار التالي.', 'Understand the component before choosing another test.'), text('أساسيات القياس', 'Measurement basics'),
text('الفحص البصري يعتمد على الضوء والرؤية وخط النظر والتباين. يمكنه كشف عدم الاستقامة والتآكل الظاهر وشكل اللحام، لكنه لا يثبت خلو الحجم الداخلي من العيوب.', 'VT relies on lighting, vision, line of sight and contrast. It can reveal misalignment, visible corrosion and weld profile, but cannot establish that the internal volume is defect-free.'),
text('راجع الرسم وهوية المادة ورقم الوصلة ومرحلة الفحص. نظف السطح، تحقق من الإضاءة وأدوات القياس، ثم سجل الموضع والأبعاد بصور ذات مقياس. افصل وصف الملاحظة عن قرار قبولها طبقاً للكود المحدد.', 'Review drawings, material identity, weld ID and inspection stage. Clean the surface, verify lighting and gauges, then record location and dimensions with scaled photographs. Separate the observation from acceptance under the specified code.'),
text('لا تعتبر كل اختلاف شكلي عيباً مرفوضاً، ولا تطبق حدود كود على مشروع يستخدم كوداً آخر. الوصول المحدود قد يستلزم منظاراً أو طريقة مكملة.', 'Not every visible imperfection is rejectable, and limits from one code cannot be transferred to another project. Limited access may require a borescope or complementary method.'),
text('سجل: وصلة W-12، ملاحظة عند الساعة 3، انخفاض سطحي مقاس، أداة القياس ورقمها، ومرجع بند التقييم بدلاً من عبارة «لحام سيئ».', 'Record weld W-12, indication at the 3 o’clock position, measured depression, gauge ID and evaluation clause instead of “bad weld”.'),
text('ما القيد الفيزيائي الجوهري الذي يحدد نطاق الفحص البصري المباشر (Direct VT) عند تقييم وصلات اللحام؟', 'What fundamental physical limitation defines the scope of Direct Visual Testing (VT) on weldments?'),
[
  text('لا يطبق على المعادن غير الحديدية مثل الألومنيوم أو الستانلس', 'It cannot inspect non-ferromagnetic alloys such as aluminium or stainless steel'),
  text('يكشف فقط الانقطاعات المفتوحة على الأسطح المتاحة ضمن خط النظر ولا يقيّم الحجم الداخلي', 'It detects only discontinuities open to accessible line-of-sight surfaces and cannot verify internal volume'),
  text('يتطلب إزالة المعدن بالصقل الميكانيكي بعمق 2 mm قبل كل قراءة', 'It requires grinding off 2 mm of weld cap metal prior to every inspection'),
  text('يعتمد على نفاذ الضوء فوق البنفسجي بعمق 5 mm تحت السطح', 'It relies on UV light penetrating 5 mm beneath the solid weld face'),
], 1,
text('الفحص البصري محصور بالأسطح التي يصلها الضوء وخط النظر (مسافة ≤ 600 mm وزاوية ≥ 30° وفق ASME V)، لذا لا يستبعد وجود نقص انصهار أو مسامية مغلقة بالداخل دون فحص حجمي.', 'VT is limited to accessible illuminated surfaces within line of sight; hidden subsurface fusion gaps or internal voids require volumetric NDE (UT/RT).'),
['iaea', 'asnt'],
[
  text('خطأ: الفحص البصري يطبق على كافة المعادن واللدائن والمركبات دون اشتراط المغناطيسية.', 'Incorrect: VT works equally on carbon steel, stainless steel, aluminium, and composites.'),
  text('صحيح: أي عيب مغلق تحت الغطاء أو في الجذر غير المرئي يظل خارج قدرة VT المباشر.', 'Correct: flaws sealed beneath the weld surface or inside inaccessible bores lie beyond direct VT line of sight.'),
  text('خطأ: يُمنع إزالة معدن سليم بالصقل بدون موافقة؛ المطلوب إزالة الخبث والأوساخ السطحية فقط.', 'Incorrect: grinding sound weld metal removes structural cross section; only slag, scale, and spatter are cleaned.'),
  text('خطأ: الأشعة فوق البنفسجية لا تخترق المعادن المصمتة وهي خاصة فقط بإثارة الصبغات الفلورية في PT/MT.', 'Incorrect: UV radiation cannot penetrate solid metal; it excites surface fluorescent dyes in PT/MT.'),
],
{
  experimentId: 'exp-vt-optics-lab',
  topicFocus: 'optics_distance_angle',
  preset: { distanceMm: 850, angleDeg: 18, lux: 420 },
  mistakeLabel: { ar: 'تجاوز مسافة 600mm وزاوية <30° وإضاءة <1000 lux', en: 'Exceeding 600 mm standoff, <30° angle & <1000 lux' },
});

lesson('pt', 'conventional_ndt', text('السائل النافذ PT: البلل والخاصية الشعرية', 'PT: wetting & capillary action'), text('الكشف عن الانقطاعات المفتوحة على السطح.', 'Detect discontinuities open to the surface.'), text('الفحص البصري والسلامة الكيميائية', 'VT and chemical safety'),
text('يدخل السائل النافذ في الفتحات السطحية بالبلل والخاصية الشعرية. بعد إزالة الزائد يسحب المظهر جزءاً من السائل ليكوّن دلالة مرئية أو فلورية. الطريقة لا تكشف عيباً مغلقاً تحت السطح.', 'Penetrant enters surface openings through wetting and capillary action. After excess removal, developer draws out penetrant to create a visible or fluorescent indication. A closed subsurface flaw cannot be detected.'),
text('التسلسل التعليمي: تنظيف وتجفيف، تطبيق النافذ وزمن مكوث حسب الإجراء، إزالة الزائد دون غسل العيب، تجفيف مناسب ثم مظهر وفحص في ظروف إضاءة محددة. سجل عائلة المواد وحرارة السطح والأزمنة والنتائج.', 'The teaching sequence is cleaning and drying, penetrant application and procedure-defined dwell, excess removal without flushing the flaw, suitable drying, development and inspection under specified lighting. Record product family, surface temperature, times and results.'),
text('الأسطح المسامية أو الطلاء أو تلطيخ المعدن قد تخفي الفتحات أو تزيد الخلفية. لا تختلق أزمنة موحدة لجميع المواد والحرارات؛ ارجع للإجراء ونشرة المنتج واحتياطات التهوية.', 'Porosity, coatings or smeared metal can mask openings or increase background. Do not assume universal dwell times across products and temperatures; use the procedure, product data and ventilation precautions.'),
text('شروخ سطحية في ألومنيوم غير مسامي: PT خيار مناسب؛ MT غير مناسب للألومنيوم لأنه غير حديدي مغناطيسي.', 'Surface cracks in nonporous aluminium: PT is suitable; MT is unsuitable because aluminium is not ferromagnetic.'),
text('أي خطأ تشغيلي أثناء خطوة التنظيف والإزالة في اختبار PT يهدد بفقدان دلالة شق سطحي دقيق؟', 'Which operational mistake during PT surface preparation or excess removal risks missing a tight surface crack?'),
[
  text('التجفيف اللطيف بالهواء الدافئ وفق درجة الحرارة المقررة في الإجراء', 'Warm-air drying controlled within procedural limits'),
  text('تنظيف السطح بالتجليخ الميكانيكي العنيف أو رش المذيب مباشرة فوق الشق عند إزالة الزائد', 'Aggressive abrasive blasting/grinding that smears metal over cracks, or spraying solvent directly into the crack'),
  text('الانتظار طوال فترة المكوث المحددة (Dwell Time) حسب نشرة الكود', 'Allowing the full code-specified penetrant dwell time'),
  text('استخدام مادة إزالة معتمدة ومتوافقة مع عائلة النافذ على قطعة ممسوحة جيداً', 'Wiping excess penetrant with a clean lint-free cloth slightly dampened with cleaner'),
], 1,
text('تشويه المعدن بالتجليخ الثقيل (Metal Smearing) يسد فوهة الشق، كما أن رش المذيب مباشرة على الشق يغسل السائل النافذ من داخله فيختفي العيب.', 'Abrasive peening smears metal over crack mouths, while spraying solvent directly onto the part flushes penetrant out of tight flaws.'),
['surface'],
[
  text('خطأ: التجفيف المحكوم في نطاق الحرارة المعتمدة ضروري قبل تطبيق المطوّر الجاف أو المذيب.', 'Incorrect: controlled warm drying within procedural limits prepares the surface for developer.'),
  text('صحيح: الصقل العنيف يغلق الفوهة بالمعادن الملطخة، والغسل المباشر بالمذيب يجرف النافذ من الشق.', 'Correct: aggressive grinding smears metal shut and direct solvent spraying flushes penetrant out of the opening.'),
  text('خطأ: إتمام زمن المكوث ضروري لانتشار النافذ شعرياً إلى أعمق الشق.', 'Incorrect: full dwell allows capillary penetration into tight crack tips.'),
  text('خطأ: المسح بخرقة خالية من الوبر مرطبة قليلاً بالمزيل هو الإجراء الصحيح لـ Method C.', 'Incorrect: wiping with a cleaner-dampened lint-free cloth is standard practice for solvent-removable PT.'),
],
{
  experimentId: 'exp-pt-capillary',
  topicFocus: 'process_cycle',
  preset: { overWash: true, dwellSec: 120 },
  mistakeLabel: { ar: 'غسل مفرط يفرغ الشق قبل وضع المطوّر', en: 'Over-washing flushing penetrant from crack' },
});

lesson('mt', 'conventional_ndt', text('الجسيمات المغناطيسية MT واتجاه المجال', 'MT & magnetic field direction'), text('لماذا تحتاج المغنطة في أكثر من اتجاه؟', 'Why use more than one magnetisation direction?'), text('مبادئ المغناطيسية', 'Basic magnetism'),
text('في المواد الحديدية المغناطيسية يؤدي الانقطاع إلى تسرب الفيض، فتتجمع الجسيمات لتكوين دلالة. حساسية الكشف تعتمد على اتجاه العيب بالنسبة للمجال؛ الانقطاع الأقرب إلى العمودية على المجال عادة أسهل كشفاً.', 'In ferromagnetic materials a discontinuity can cause flux leakage, attracting particles into an indication. Sensitivity depends on flaw orientation relative to the field; a discontinuity closer to perpendicular is generally easier to detect.'),
text('تحقق من صلاحية الجهاز وكفاية المجال واتجاهه وفق الإجراء. افحص باتجاهين مناسبين لتقليل احتمال فقد عيوب موازية للمجال الأول، وراقب الإضاءة وتركيز المعلق وحالة السطح. قد تلزم إزالة مغنطة بعد الفحص.', 'Verify equipment performance, field adequacy and direction under the procedure. Inspect in suitable directions to reduce missed flaws parallel to the first field; control lighting, suspension concentration and surface condition. Demagnetisation may be required afterwards.'),
text('MT لا يصلح لكل المعادن؛ معظم أنواع الستانلس الأوستنيتي والألومنيوم لا تناسبه. الدلالات قرب تغيرات الشكل قد تكون هندسية وليست شروخاً.', 'MT is not suitable for all metals; most austenitic stainless steels and aluminium are unsuitable. Indications near geometry changes may be nonrelevant rather than cracks.'),
text('إذا كان المجال الأول طولياً، أعد الفحص بمجال عرضي مناسب طبقاً للإجراء بدلاً من افتراض أن فحصاً واحداً يكشف جميع الاتجاهات.', 'If the initial field is longitudinal, use a suitable transverse field under the procedure rather than assuming one direction detects all flaws.'),
text('لماذا يفشل فحص MT غالباً في كشف شرخ حاد إذا كان محور الشرخ موازياً تماماً لاتجاه خطوط الفيض المغناطيسي؟', 'Why does MT frequently fail to detect a sharp crack when the crack axis lies completely parallel to the magnetic flux lines?'),
[
  text('لأن الجسيمات المغناطيسية تذوب عند محاذاة المجال الطولي', 'Because magnetic particles dissolve along longitudinal lines'),
  text('لأن الشرخ لا يقطع خطوط الفيض بزاوية كافية فلا يتكون تسرب فيض أو أقطاب جاذبة على السطح', 'Because the crack barely interrupts flux lines, producing negligible surface flux leakage and magnetic poles'),
  text('لأن الفولاذ يتحول من فيرومغناطيسي إلى بارامغناطيسي في ذلك الاتجاه', 'Because steel switches from ferromagnetic to paramagnetic along that axis'),
  text('لأن شريحة القطب المغناطيسي تمنع الإضاءة فوق البنفسجية من الوصول للشق', 'Because the magnetic pole deflects ultraviolet light away from the surface'),
], 1,
text('يتكون تسرب الفيض بأقصى شدة عند الزاوية 90° (عمودي على المجال)، ويضعف دون حدود التمييز عند الاقتراب من 0° (موازٍ)، ولذلك تُنفَّذ المغنطة في اتجاهين متعامدين.', 'Flux leakage peaks at 90° to field lines and drops below detection thresholds near 0° (parallel); hence two roughly orthogonal magnetization passes are required.'),
['surface'],
[
  text('خطأ: الجسيمات لا تذوب؛ عدم تجمعها سببه انعدام القوة الجاذبة الناتجة عن تسرب الفيض.', 'Incorrect: particles do not dissolve; lack of build-up reflects zero flux-leakage gradient.'),
  text('صحيح: عند الزاوية ~0° تمر خطوط الفيض بمحاذاة جدار الشرخ دون تسرب للخارج، فتتلاشى الدلالة.', 'Correct: at ~0° flux lines flow beside the crack faces without breaking into air, eliminating the leakage field.'),
  text('خطأ: قابلية التمغنط لا تنقلب بتغيير اتجاه الساق المغناطيسي في الفولاذ المتجانس.', 'Incorrect: carbon steel remains ferromagnetic in all directions; leakage geometry is the cause.'),
  text('خطأ: خطوط الفيض لا تحجب الأشعة فوق البنفسجية (UV-A).', 'Incorrect: magnetic flux does not absorb or deflect UV-A illumination.'),
],
{
  experimentId: 'exp-mt-flux',
  topicFocus: 'flux_angle',
  preset: { angleDeg: 5, currentMode: 'AC' },
  mistakeLabel: { ar: 'مغنطة موازية للشرخ (زاوية ~5°) تؤدي لاختفاء التسرب', en: 'Field nearly parallel to crack (~5°) suppresses leakage' },
});

lesson('ut', 'conventional_ndt', text('UT: المعايرة وتفسير A-scan', 'UT: calibration & A-scan interpretation'), text('فرّق بين صدى العيب وصدى الشكل الهندسي.', 'Distinguish flaw echoes from geometry echoes.'), text('درس فيزياء الموجات', 'Wave physics lesson'),
text('عرض A-scan يربط سعة الإشارة بزمن الرحلة أو المسافة المحولة منه. شدة الصدى تتأثر بالحجم والاتجاه والمسافة والاقتران؛ لذلك ارتفاع الإشارة وحده ليس قياساً مباشراً لحجم العيب.', 'An A-scan plots signal amplitude against transit time or derived distance. Echo amplitude depends on size, orientation, distance and coupling; amplitude alone is not a direct flaw-size measurement.'),
text('اضبط التأخير والسرعة والمدى والحساسية باستخدام مرجع مناسب. تحقق من نقطة خروج وزاوية المسبار عند الفحص الزاوي، ثم افحص التغطية من اتجاهات مناسبة وسجل مسار الصوت والموضع واستجابة المرجع.', 'Set delay, velocity, range and sensitivity using a suitable reference. For angle-beam testing verify probe index and angle, examine coverage from appropriate directions and record sound path, position and reference response.'),
text('DAC وTCG وسائل لتعويض تغير الاستجابة مع المسافة ضمن إعداد محدد وليسا معيار قبول مستقلين. التمييز بين صدى الجذر والشرخ يحتاج معرفة الرسم وحركة الإشارة ومسحاً تكميلياً.', 'DAC and TCG compensate distance-dependent response within a defined setup; neither is an independent acceptance standard. Distinguishing root geometry from a crack requires drawings, echo movement and complementary scanning.'),
text('مسار صوت 50 mm بزاوية 60° من العمود: العمق النظري في الرجل الأولى = 50 cos60° = 25 mm، والمسافة السطحية ≈ 43.3 mm.', 'A 50 mm sound path at 60° from the normal gives a first-leg depth of 50 cos60° = 25 mm and surface projection about 43.3 mm.'),
text('أعطى شرخ مستوٍ مائل بزاوية غير مواتية للحزمة صدى بارتفاع 30% فقط من الشاشة، بينما أعطى ثقب مسطح القاع صغير صدى بارتفاع 90%. ما الاستنتاج العلمي السليم؟', 'A large planar crack oriented obliquely produces only 30% screen height (FSH), whereas a small flat-bottom reflector hits 90% FSH. What conclusion is valid?'),
[
  text('العاكس ذو صدى 90% أكبر حجماً قطعاً لأن ارتفاع الصدى يتناسب طردياً ومطلقاً مع المساحة', 'The 90% FSH reflector is strictly larger because amplitude always equals area'),
  text('ارتفاع الصدى وحده لا يقيس الحجم الفعلي؛ فالصدى يتأثر بتوجيه العيب وانعكاسه والمسافة والاقتران', 'Echo amplitude alone does not prove true flaw size; orientation, reflectivity, distance, and coupling govern amplitude'),
  text('الشرخ المائل غير موجود فعلياً ما دام دون 50% من الشاشة', 'The oblique crack can be ignored as non-relevant whenever below 50% FSH'),
  text('يجب زيادة تردد المسبار ثلاث مرات حتى تتساوى سعة الشرخ المائل بالصدى الخلفي', 'Tripling probe frequency guarantees specular amplitude from any tilt angle'),
], 1,
text('يعكس العيب المائل الطاقة بعيداً عن المسبار المرسل المستقبِل مثل مرآة مائلة، لذا لا يُحكم على الحجم بالسعة وحدها بل بأساليب تقاطع الحزم و6 dB drop أو الحيود (TOFD).', 'An off-angle planar crack reflects energy specularly away from a single pulse-echo probe; sizing requires multi-angle scanning, 6 dB drop, or tip diffraction.'),
['iaea'],
[
  text('خطأ: قد يعكس عيب صغير عمودي على الحزمة صدى أعلى بكثير من شرخ مائل خطير.', 'Incorrect: a small perpendicular reflector easily out-reflects a large, adversely tilted planar crack.'),
  text('صحيح: زاوية الورود، خشونة وجه العيب، المسار، وتماسك الاقتران كلها تغير السعة بشدة.', 'Correct: beam incidence angle, flaw surface roughness, path length, and coupling quality all strongly modulate amplitude.'),
  text('خطأ: الشروخ المستوية ذات السعة المنخفضة قد تمثل أخطر العيوب الإنشائية وتستوجب الفحص من زاوية أخرى.', 'Incorrect: low-amplitude specular cracks are critical structural hazards requiring complementary angles.'),
  text('خطأ: التردد الأعلى يضيق تشتت الحزمة وقد يفاقم انخفاض الصدى من عيب مائل!', 'Incorrect: higher frequency narrows beam spread and can make off-angle specular drop-off even sharper.'),
],
{
  experimentId: 'exp-ut-dac-sweep',
  topicFocus: 'dac',
  preset: { angleDeg: 60, attenDb: 0.25 },
  mistakeLabel: { ar: 'مقارنة السعة في العمق دون تعويض المسافة بـ DAC', en: 'Evaluating deep echoes without DAC compensation' },
});

lesson('rt', 'conventional_ndt', text('RT: تكوين الصورة وجودتها', 'RT: image formation & quality'), text('التوهين والتباين وIQI دون تشغيل مصدر إشعاعي.', 'Attenuation, contrast and IQIs without operating a radiation source.'), text('أساسيات الفيزياء والسلامة الإشعاعية', 'Basic physics and radiation safety'),
text('التصوير الإشعاعي يسجل اختلاف توهين الأشعة خلال المادة على فيلم أو كاشف رقمي. التوهين يتغير مع الطاقة والكثافة والسمك. الصورة إسقاط ثنائي الأبعاد لحجم ثلاثي الأبعاد؛ تراكب الأشكال واتجاه الشروخ يؤثران في الكشف.', 'Radiography records differences in radiation attenuation on film or a digital detector. Attenuation depends on energy, density and thickness. The image is a two-dimensional projection of a three-dimensional volume; superposition and crack orientation affect detection.'),
text('راجع تعريف الصورة والتغطية وجودة الصورة وظهور IQI وفق التقنية والإجراء المعتمد قبل تقييم الدلالات. تحقق من التباين وعدم الحدة وآثار المعالجة. افصل صلاحية الصورة عن قبول اللحام.', 'Check image identification, coverage, image quality and IQI visibility against the approved technique and procedure before evaluating indications. Assess contrast, unsharpness and processing artefacts. Image validity and weld acceptance are separate decisions.'),
text('ظهور IQI لا يضمن كشف كل شرخ، والصورة الداكنة ليست دليلاً كافياً على الجودة. هذا شرح نظري فقط؛ تشغيل المصادر أو تحديد مناطق العزل عمل لمختصين مرخصين.', 'A visible IQI does not guarantee detection of every crack, and a dark image alone does not prove quality. This is theory only; source operation and controlled-area design require authorised specialists.'),
text('دلالة داكنة مستديرة قد تتفق مع مسامية، لكن يلزم استبعاد أثر الفيلم والتحقق من الموقع والشكل قبل التصنيف والتقييم.', 'A rounded dark indication may be consistent with porosity, but film artefacts must be excluded and location and shape checked before classification and evaluation.'),
text('ماذا يثبت ظهور السلك المحدد في مؤشر جودة الصورة (IQI) على فيلم التصوير الإشعاعي؟', 'What does seeing the designated essential wire of an Image Quality Indicator (IQI) on a radiograph establish?'),
[
  text('أن الوصلة خالية تماماً من أي شرخ مائل بنسبة 100%', 'That the weld is 100% free of misaligned planar cracks'),
  text('أن تقنية التصوير حققت مستوى التباين والتفصيل الهندسي المحدد بالكود لصلاحية الفيلم', 'That the radiographic technique achieved the required contrast and definition sensitivity specified by the code'),
  text('أن الجرعة الشخصية لمشغل الإشعاع بقيت تحت الحد السنوي', 'That the radiographer’s personal dosimeter stayed below annual exposure limits'),
  text('تقدير السماكة المتبقية للتآكل بدقة ±0.1 mm دون معايرة', 'Direct wall thickness measurement to ±0.1 mm without step calibration'),
], 1,
text('مؤشر IQI يقيس حساسية جودة الصورة الإشعاعية (التباين والحدة)، ولا يضمن كشف شرخ متعامد مع الحزمة الإشعاعية أو يحل محل مقاييس الجرعة.', 'An IQI verifies radiographic sensitivity (contrast & spatial definition); it neither guarantees catching badly oriented planar cracks nor measures dose.'),
['iaea', 'safety'],
[
  text('خطأ: الشق العمودي على الحزمة الإشعاعية (ضيق عرضياً) قد يغيب عن الصورة رغم وضوح سلك IQI.', 'Incorrect: a tight crack perpendicular to the X-ray beam may remain invisible even when the essential wire is clear.'),
  text('صحيح: يثبت IQI استيفاء جودة الصورة لمعيار الإجراء (مثل التباين وعدم التضبب الهندسي Ug) قبل تقييم العيوب.', 'Correct: IQI visibility confirms radiographic contrast and geometric definition meet code sensitivity requirements before flaw reading.'),
  text('خطأ: قياس الجرعة يتم عبر التيرمولومينسنت (TLD) أو شارة الفيلم والجرعات التراكمية للمفتش، وليس IQI.', 'Incorrect: personnel radiation dose is tracked via TLD/OSL badges and pocket dosimeters, never IQIs.'),
  text('خطأ: IQI مؤشر مقارنة تباين ولا يقيس سماكة الجدار المطلقة دون شريط سُلّمي معاير.', 'Incorrect: IQI checks contrast/definition sensitivity rather than absolute thickness gauging.'),
],
{
  experimentId: 'exp-rt-shielding-lab',
  topicFocus: 'film_density',
  preset: { kvOrEnergy: 300, steelMm: 18 },
  mistakeLabel: { ar: 'تجاوز الجهد (kV) يضعف التباين ويخفي السلك الأساسي لـ IQI', en: 'Excess kV energy flattens radiographic contrast & hides IQI wire' },
});

lesson('et', 'ndt_advanced', text('ET: الحث الكهرومغناطيسي والتيارات الدوامية', 'ET: electromagnetic induction & eddy currents'), text('اختبار المواد الموصلة ومفهوم عمق الاختراق.', 'Conductive-material testing and penetration depth.'), text('مبادئ الكهرباء والمغناطيسية', 'Basic electricity and magnetism'),
text('ملف بتيار متردد يولد مجالاً يثير تيارات دوامية في مادة موصلة. العيوب وتغيرات التوصيلية والنفاذية والمسافة بين الملف والسطح تغير ممانعة الملف. يتركز التيار قرب السطح بسبب التأثير الجلدي.', 'An alternating-current coil induces eddy currents in a conductive material. Flaws, conductivity, permeability and coil-to-surface spacing change coil impedance. Skin effect concentrates current near the surface.'),
text('اختر المسبار والتردد والمرجع لنوع المادة والعيب المستهدف، واضبط الرفع lift-off والاستجابة المرجعية. التردد الأعلى يقلل عمق الاختراق القياسي غالباً؛ مزج الترددات قد يساعد على فصل المتغيرات في تطبيقات الأنابيب.', 'Select probe, frequency and reference for the material and target flaw. Balance lift-off and reference response. Higher frequency generally reduces standard penetration depth; frequency mixing can help separate variables in tube applications.'),
text('تغير الإشارة لا يعني دائماً شرخاً؛ قد ينشأ من رفع المسبار أو اختلاف المعالجة الحرارية أو النفاذية. لا يصلح ET التقليدي للمواد غير الموصلة.', 'A changed signal is not necessarily a crack; lift-off, heat treatment or permeability may be responsible. Conventional ET is unsuitable for nonconductors.'),
text('عند زيادة التردد أربعة أمثال مع ثبات التوصيلية والنفاذية، ينخفض عمق الاختراق القياسي إلى النصف لأن δ يتناسب عكسياً مع الجذر التربيعي للتردد.', 'Quadrupling frequency at constant conductivity and permeability halves standard penetration depth because δ varies inversely with the square root of frequency.'),
text('ما أثر مضاعفة تردد التيار المتردد في مسبار ET (أربع مرات، أي 4× f) مع بقاء المعدن ثابتاً؟', 'What happens to standard eddy-current penetration depth (δ) when probe frequency quadruples (4×) on the same alloy?'),
[
  text('ينخفض عمق الاختراق القياسي δ إلى النصف مع زيادة الحساسية للعيوب السطحية الضحلة', 'Standard penetration depth halves while sensitivity to shallow surface flaws increases'),
  text('يتضاعف عمق الاختراق أربع مرات ليدخل حتى 25 mm في الفولاذ', 'Penetration depth quadruples deep into thick steel sections'),
  text('تختفي إشارة رفع المسبار (Lift-off) كلياً من مستوى الممانعة', 'Probe lift-off disappears completely from the impedance plane'),
  text('تنعكس توصيلية المادة الموصلة لتصبح عازلة كهربائياً', 'Electrical conductivity inverts, turning the metal into an insulator'),
], 0,
text('بحسب معادلة عمق الاختراق الجلدي δ = 1 / sqrt(π · f · μ · σ)، زيادة f أربع مرات تخفض δ إلى النصف (1/√4 = 1/2) وترفع التركيز قرب السطح.', 'From skin depth δ = 1/√(πfμσ), 4× frequency shrinks δ by 1/√4 = 1/2, concentrating sensitivity right at the surface.'),
['iaea', 'asnt'],
[
  text('صحيح: يتركز الفيض والدوامة قرب السطح عند الترددات العالية مما ينصف δ ويرفع التمييز السطحي.', 'Correct: skin effect compresses eddy currents closer to the surface, halving δ and boosting shallow-crack resolution.'),
  text('خطأ: التردد الأعلى يقلص العمق، بينما نحتاج ترددات منخفضة جداً لاختراق جدران أسمك.', 'Incorrect: higher frequencies penetrate less deeply; low frequencies are used for deeper/subsurface inspection.'),
  text('خطأ: حساسية رفع المسبار (Lift-off) تشتد غالباً عند الترددات العالية وتحتاج ضبط زاوية الطور.', 'Incorrect: lift-off separation must still be phase-rotated cleanly on the impedance plane.'),
  text('خطأ: الخواص الكهربائية للمعدن (σ) لا تنقلب عازلة بتغيير تردد المسبار.', 'Incorrect: bulk alloy conductivity does not turn insulating with probe frequency.'),
],
{
  experimentId: 'exp-et-skin-impedance',
  topicFocus: 'skin_depth',
  preset: { freqKHz: 450, targetDepthMm: 1.8 },
  mistakeLabel: { ar: 'تردد مفرط يمنع وصول التيار لعمق العيب المستهدف', en: 'Excess frequency fails to penetrate to subsurface flaw depth' },
});

lesson('paut', 'ndt_advanced', text('PAUT: التأخيرات وقوانين التركيز', 'PAUT: delays & focal laws'), text('من عناصر المصفوفة إلى خطة تغطية اللحام.', 'From array elements to a weld coverage plan.'), text('UT والمعايرة والانكسار', 'UT, calibration and refraction'),
text('تُثار عناصر المصفوفة بتأخيرات محسوبة لتوجيه الحزمة وتركيزها. المسح القطاعي يجمع زوايا متعددة؛ والمسح الخطي يحرك الفتحة الفعالة إلكترونياً. الصورة الملونة تمثيل لبيانات صوتية وليست صورة فوتوغرافية للعيب.', 'Calculated delays steer and focus the array beam. Sectorial scanning collects multiple angles; linear scanning moves the active aperture electronically. The colour display represents acoustic data, not a photograph of the flaw.'),
text('ابدأ بالرسم والسمك وشطفة اللحام والعيوب المستهدفة، ثم صمم خطة المسح وحدد المسبار والإسفين والفتحة والزوايا والتغطية. تحقق من العناصر وتأخير الإسفين والحساسية وموضع المشفر واحتفظ بالبيانات الخام.', 'Start with drawings, thickness, bevel and target flaws, then design the scan plan and select probe, wedge, aperture, angles and coverage. Verify elements, wedge delay, sensitivity and encoder position; preserve raw data.'),
text('المناطق غير المغطاة وضعف الاقتران وظلال الهندسة قد تنتج ثقة زائفة. تعدد الزوايا لا يضمن اكتشاف كل اتجاه أو إزالة كل منطقة ميتة.', 'Uncovered regions, poor coupling and geometry shadows can create false confidence. Multiple angles do not guarantee every orientation is detected or eliminate all dead zones.'),
text('في وصلة على شكل V، ارسم مسارات الحزم نحو وجهي الشطفة والجذر وتحقق بعاكسات مرجعية ممثلة؛ لا تعتمد على منظر S-scan الجميل وحده.', 'For a V-groove weld, plot beam paths to both bevel faces and the root and verify representative reflectors; an attractive S-scan alone is insufficient.'),
text('عند فحص لحام بسماكة 25 mm بـ PAUT، ما أثر وضع الإسفين (Index Offset) بعيداً جداً عن خط مركز اللحام دون مراجعة خطة المسح؟', 'In PAUT on a 25 mm weld, what risk occurs if probe Index Offset is placed far back without verifying the scan plan?'),
[
  text('تحول جميع العناصر النشطة تلقائياً إلى وضع TOFD التكميلي', 'Automatic conversion of all active elements into TOFD diffraction'),
  text('خروج حزم الرجل الأولى عن وجه الشطفة العلوي أو الغطاء وترك منطقة غير مغطاة', 'First-leg beams overshoot the upper bevel or weld cap, leaving blind coverage gaps'),
  text('اختفاء الحاجة إلى معايرة تأخير الإسفين والسرعة', 'Elimination of wedge-delay and velocity calibration steps'),
  text('ارتفاع تردد المشفر الخطي لتسجيل البيانات بدون سائل اقتران', 'Higher encoder resolution allowing dry scanning without couplant'),
], 1,
text('إزاحة المسبار تحدد موضع تقاطع الحزم الزاوية (مثل 40°–70°) مع وجهي الشطفة والجذر؛ أي خطأ في الإزاحة يخرج الحزمة خارج منطقة اللحام المستهدفة.', 'Index offset positions where the 40°–70° beam fan intersects root and bevel faces; wrong offset creates unexamined blind zones.'),
['paut', 'iaea'],
[
  text('خطأ: مسبار PAUT يظل يعمل بنبض-صدى حسب قوانين التأخير ما لم يُضبط بنظام إرسال-استقبال منفصل.', 'Incorrect: PAUT keeps pulse-echo focal laws unless reconfigured as pitch-catch TOFD.'),
  text('صحيح: يختل تقاطع الحزم مع الشطفة أو الجذر وتنشأ ثغرات تغطية غير ممسوحة.', 'Correct: beam paths fail to sweep the target bevel/root volume, creating missed detection zones.'),
  text('خطأ: يجب دائماً معايرة تأخير الإسفين (Wedge Delay) وتساوي الحساسية TCG/ACG قبل الفحص.', 'Incorrect: wedge delay and TCG calibration remain strictly mandatory.'),
  text('خطأ: سائل الاقتران الكافي ومراقبة المشفر ضروريان لضمان جودة بيانات S-Scan.', 'Incorrect: continuous couplant and calibrated encoder tracking remain mandatory.'),
],
{
  experimentId: 'exp-paut-beam-steering',
  topicFocus: 's_scan_coverage',
  preset: { steeringAngle: 68, focalDepthMm: 10 },
  mistakeLabel: { ar: 'إزاحة وبؤرة غير متوافقتين مع شطفة اللحام', en: 'Mismatched sweep angle and focal depth missing weld bevel' },
});

lesson('tofd', 'ndt_advanced', text('TOFD: الحيود والمناطق القريبة من السطح', 'TOFD: diffraction & near-surface zones'), text('تقدير ارتفاع العيب من أزمنة إشارات أطرافه.', 'Estimate flaw height from tip-signal arrival times.'), text('الموجات وUT وهندسة المثلثات', 'Waves, UT and trigonometry'),
text('يرسل مسبار وتستقبل وحدة مقابلة الإشارات المحيدة من أطراف العيب. تُستخدم أزمنة الوصول وهندسة المسابير لتقدير العمق والارتفاع بدلاً من الاعتماد أساساً على سعة الصدى.', 'A transmitter and an opposing receiver collect signals diffracted from flaw tips. Arrival times and probe geometry estimate depth and height rather than relying primarily on echo amplitude.'),
text('حدد فصل المسابير والتغطية والمرجع وسرعة الصوت. تعرف على الموجة الجانبية وصدى الجدار الخلفي، ثم ابحث عن إشارات الأطراف مع مراعاة جودة الاقتران والتحقق من التوقيت والمشفر.', 'Define probe separation, coverage, reference and velocity. Identify the lateral wave and backwall signal, then interpret tip signals while checking coupling, timing and encoder performance.'),
text('تداخل الإشارات قرب السطح أو الجدار الخلفي يحد الكشف في بعض المناطق. قد تحتاج PAUT أو فحصاً سطحياً مكملاً؛ TOFD ليس بديلاً تلقائياً لكل متطلبات الفحص.', 'Signal overlap near the surface or backwall limits detection in some regions. PAUT or surface testing may be needed; TOFD is not automatically a replacement for all inspection requirements.'),
text('إذا ظهر طرف علوي عند عمق 12 mm وسفلي عند 17 mm، فالارتفاع المقدر 5 mm، بشرط صحة تحديد الإشارات والمعايرة.', 'If the upper tip is at 12 mm and the lower at 17 mm, estimated height is 5 mm, provided signal identification and calibration are valid.'),
text('في فحص TOFD، كيف تعالج المنطقة الميتة القريبة من السطح (Lateral Wave Dead Zone) والمنطقة الميتة عند الجدار الخلفي؟', 'In TOFD inspection, how should the near-surface lateral wave dead zone and backwall dead zone be addressed?'),
[
  text('اعتبار أول 5 mm وأسفل 3 mm خاليين من العيوب افتراضياً في التقرير', 'Assume the top 5 mm and bottom 3 mm are defect-free by default'),
  text('تغطية المنطقتين بفحص مكمل موثق مثل PAUT عالي الزاوية وفحص سطحي MT/PT', 'Cover both dead zones using a documented complementary technique such as PAUT and surface MT/PT'),
  text('زيادة تباعد المسبارين (PCS) لأربعة أضعاف لضغط الإشارات في البداية', 'Quadruple probe center separation (PCS) to compress signals toward t=0'),
  text('إلغاء إشارة الموجة الجانبية من الشاشة بحذف الكابل المستقبل', 'Disconnect the receiver cable to erase the lateral wave ring-down'),
], 1,
text('الموجة الجانبية وصدى الجدار الخلفي يخفيان الإشارات الضحلة والعميقة جداً خلال عرض النبضة؛ لذا يشترط ASME V و ISO 10863 تغطية المنطقتين الميتتين بتقنية مكملة.', 'Pulse ring-down from the lateral wave and backwall hides shallow and root tips; ASME V and ISO 10863 require complementary PAUT/MT/PT coverage.'),
['tofd'],
[
  text('خطأ: المناطق الميتة مناطق عمى مؤقتة وليست مناطق سلامة؛ الشروخ تحت الغطاء قد تمر دون كشف.', 'Incorrect: dead zones are blind zones, not flaw-free zones; shallow crown cracks can go undetected.'),
  text('صحيح: يجمع الفحص الصناعي بين TOFD للكتلة الداخلية وPAUT + MT/PT لتغطية المناطق الميتة.', 'Correct: best practice combines TOFD sizing with PAUT and surface MT/PT over the crown and root dead zones.'),
  text('خطأ: إبعاد المسبارين كثيراً قد يوسع المنطقة الميتة تحت الموجة الجانبية ويضعف إشارات الحيود.', 'Incorrect: excessive PCS widens the near-surface dead zone and attenuates diffracted energy.'),
  text('خطأ: إشارة الموجة الجانبية مرجع توقيت أساسي لمعايرة السطح في TOFD.', 'Incorrect: the lateral wave is the indispensable t=0 top-surface reference signal.'),
],
{
  experimentId: 'exp-tofd-diffraction-lab',
  topicFocus: 'tofd_deadzone',
  preset: { flawDepthMm: 2.5, probeFreqMHz: 5 },
  mistakeLabel: { ar: 'عيب ضحل داخل المنطقة الميتة للموجة الجانبية عند تردد 5 MHz', en: 'Shallow flaw hidden inside 5 MHz lateral wave dead zone' },
});

lesson('materials', 'pwht_metallurgy', text('علم المعادن والبنية المجهرية', 'Metallurgy & microstructure'), text('اربط التبريد والصلادة والمتانة بقابلية اللحام.', 'Connect cooling, hardness and toughness with weldability.'), text('مبادئ المواد والحرارة', 'Basic materials and heat'),
text('خواص الفولاذ تعتمد على التركيب الكيميائي والبنية المجهرية وتاريخ التصنيع. قد ينتج التبريد السريع بنى أكثر صلادة في أنواع قابلة للتصلد. منطقة HAZ تتغير حرارياً دون أن تنصهر بالكامل، وتختلف خواصها عن معدن الأساس واللحام.', 'Steel properties depend on chemistry, microstructure and manufacturing history. Rapid cooling can produce harder structures in hardenable steels. The HAZ is thermally altered without fully melting and can differ from both weld and parent metal.'),
text('راجع شهادة المادة وربطها بالقطعة، ثم قيم متطلبات التسخين المسبق وحرارة ما بين الطبقات والمعالجة وفق WPS والكود. اختبارات الصلادة وPMI والمجهر تكمل بعضها؛ ولا يعطي أي منها بمفرده تعريفاً كاملاً للخواص.', 'Trace the material certificate to the component, then assess preheat, interpass and treatment requirements under the WPS and code. Hardness, PMI and microscopy complement each other; none alone fully characterises properties.'),
text('الصلادة ليست المتانة. كما أن تحويلات الصلادة تقريبية وتعتمد على المادة والطريقة؛ لا تستنتج مقاومة كسر مؤكدة من قراءة واحدة.', 'Hardness is not toughness. Hardness conversions are approximate and material- and method-dependent; a single reading cannot establish fracture resistance.'),
text('منطقتان لهما تركيب كيميائي متقارب قد تختلف صلادتهما بسبب اختلاف تاريخ التبريد؛ راجع التاريخ الحراري قبل استنتاج خطأ في هوية المادة.', 'Two regions of similar chemistry may have different hardness due to cooling history; examine thermal history before assuming material misidentification.'),
text('ما السبب الميتالورجي وراء ارتفاع صلادة وهشاشة منطقة التأثر الحراري (HAZ) مقارنة بمعدن الأساس عند التبريد السريع لفولاذ عالي المكافئ الكربوني؟', 'What metallurgical mechanism explains elevated HAZ hardness and brittleness when a high Carbon-Equivalent steel cools rapidly?'),
[
  text('ذوبان معدن الأساس كلياً وتبخر عنصر الحديد', 'Total remelting of base metal and evaporation of iron'),
  text('احتباس ذرات الكربون وتحول الأوستينيت إلى طور المارتنسيت الصلد عالي الإجهاد', 'Carbon entrapment transforming austenite into hard, strained untempered martensite'),
  text('انتشار النيتروجين الجوي لتحويل الفولاذ إلى ألومنيوم متبلور', 'Atmospheric nitrogen converting steel into crystalline aluminium'),
  text('زيادة المتانة الانصدامية تلقائياً مع انخفاض زمن التبريد t8/5', 'Automatic rise in Charpy impact toughness as cooling time t8/5 decreases'),
], 1,
text('التبريد السريع (انخفاض t8/5) يمنع انتشار الكربون لتكوين الفريت والبيرلايت اللينين، فيتحول الأوستينيت قصرياً إلى مارتنسيت صلد وقابل للتشقق الهيدروجيني.', 'Fast cooling limits carbon diffusion needed for soft ferrite/pearlite, shearing austenite into brittle untempered martensite vulnerable to hydrogen cracking.'),
['welding', 'hydrogen'],
[
  text('خطأ: منطقة HAZ لا تنصهر بالكامل (بعكس حوض الانصهار)، وإنما تتعرض لدورة تسخين وتبريد فائقة.', 'Incorrect: the HAZ stays solid below the melting line while undergoing extreme thermal cycles.'),
  text('صحيح: تشكل المارتنسيت غير المطبّع يرفع الصلادة (HV/HRC) ويخفض المتانة الانصدامية بشدة.', 'Correct: untempered martensite spikes hardness and severely lowers fracture toughness.'),
  text('خطأ: التغير هو تحول طوري في شبكة الحديد-كربون وليس تحولاً لعنصر آخر.', 'Incorrect: this is a solid-state Fe-C crystal lattice shift, not transmutation.'),
  text('خطأ: التبريد السريع المفرط (t8/5 قصير جداً) يرفع الهشاشة ولا يزيد المتانة في الفولاذ القابل للتصلد.', 'Incorrect: excessively fast cooling raises hardness and crack risk rather than toughness.'),
],
{
  experimentId: 'exp-materials-phase-lab',
  topicFocus: 'fe_c_phase',
  preset: { carbonPct: 0.45, tempC: 850, coolingFast: true },
  mistakeLabel: { ar: 'تبريد سريع لفولاذ %0.45C يشكّل مارتنسيت عالي الصلادة في HAZ', en: 'Rapid quench of 0.45% C steel producing brittle HAZ martensite' },
});

lesson('wps', 'welding_inspection', text('WPS وPQR وتأهيل اللحّام', 'WPS, PQR & welder qualification'), text('ثلاث وثائق مختلفة لا تحل إحداها محل الأخرى.', 'Three distinct records with different purposes.'), text('عمليات اللحام وعلم المعادن', 'Welding processes and metallurgy'),
text('WPS تعليمات الإنتاج ضمن نطاق محدد. PQR يسجل ظروف اختبار تأهيل الإجراء ونتائجه. تأهيل اللحّام يثبت القدرة على تنفيذ لحامات ضمن نطاق التأهيل المعتمد؛ لا يثبت وحده صلاحية كل إجراء.', 'The WPS gives production instructions within a defined range. The PQR records procedure-qualification test variables and results. Welder qualification demonstrates performance within its qualified range, not the validity of every procedure.'),
text('قبل اللحام تحقق من توافق العملية والمادة والسمك والوضعية ومعدن الحشو ومتطلبات الحرارة مع الوثائق المطبقة. أثناء التنفيذ راقب المتغيرات المحددة وسجل أي خروج، ثم اتبع ITP للفحوص التالية.', 'Before welding check process, material, thickness, position, filler and thermal requirements against applicable documents. Monitor specified variables during production, record deviations and follow the ITP for subsequent inspections.'),
text('نطاقات التأهيل تختلف حسب كود المشروع والإصدار. لا تستخدم جدولاً عاماً بديلاً عن مراجعة المتغيرات الأساسية والإضافية ومتطلبات الخدمة.', 'Qualification ranges differ by project code and edition. Generic tables cannot replace review of essential, supplementary and service-specific requirements.'),
text('وجود لحّام مؤهل لا يبرر استخدام WPS غير مناسب لمجموعة المادة أو العملية المطلوبة؛ يلزم التحقق من كلا النطاقين.', 'A qualified welder does not justify an unsuitable WPS for the material group or process; both ranges must be checked.'),
text('إذا تقرر في الموقع تغيير مجموعة المعدن الأساسي من P-No. 1 إلى سبيكة P-No. 5A (Cr-Mo) دون أي تغيير في مهارة اللحّام، ما الإجراء التنظيمي الصحيح وفق ASME IX؟', 'If a field job switches base metal from P-No. 1 carbon steel to P-No. 5A Cr-Mo alloy, what does ASME Sec IX require?'),
[
  text('الاستمرار بنفس WPS بشرط استخدام لحّام مؤهل على وضع 6G', 'Proceed on the existing WPS provided the welder holds a 6G WPQ'),
  text('إجراء تأهيل إجراء جديد (PQR) وإصدار WPS مغطى لهذا المتغير الأساسي', 'Perform a new Procedure Qualification Record (PQR) and issue a qualified WPS covering P-No. 5A'),
  text('تعديل نطاق الفولت كتابياً على نسخة WPS بالورشة فقط', 'Manually annotate a revised voltage note on the shop WPS copy'),
  text('إعفاء الوصلة من التفتيش الإشعاعي بدلاً من تحديث الوثائق', 'Waive radiographic testing instead of requalifying the procedure'),
], 1,
text('تغيير P-Number للمعدن الأساسي متغير أساسي (Essential Variable) في ASME Sec IX يستلزم إعادة تأهيل الإجراء باختبار PQR ميكانيكي جديد قبل الإنتاج.', 'Base-metal P-Number is an Essential Variable under ASME Sec IX; switching to P-No. 5A mandates a new mechanical PQR qualification and WPS.'),
['iaea', 'welding'],
[
  text('خطأ: تأهيل اللحّام (WPQ) يثبت مهارته اليدوية لكنه لا يحل محل تأهيل الإجراء الميتالورجي (PQR).', 'Incorrect: a welder’s WPQ verifies manual skill, never metallurgical procedure suitability.'),
  text('صحيح: تغيير رقم المجموعة المعدنية P-No. متغير أساسي حتمي لإجراء PQR جديد واختبارات شد وانحناء.', 'Correct: P-Number change is an Essential Variable triggering fresh PQR mechanical testing and revised WPS issuance.'),
  text('خطأ: لا يجوز تعديل متغيرات أساسية في WPS دون إثباتها في سجل PQR داعم.', 'Incorrect: Essential Variables cannot be edited on a WPS without supporting PQR test evidence.'),
  text('خطأ: الفحص غير الإتلافي يراقب العيوب ولا يثبت الخواص الميكانيكية (الشد والصدم) التي يثبتها PQR.', 'Incorrect: NDE cannot substitute for PQR destructive tensile, bend, and toughness tests.'),
],
{
  experimentId: 'exp-welding-heat-wps',
  topicFocus: 'wps_pqr_vars',
  preset: { voltage: 26, current: 185 },
  mistakeLabel: { ar: 'الخروج عن متغير أساسي مسجل في WPS/PQR', en: 'Breaching WPS/PQR Essential Variable limits' },
});

lesson('heat', 'welding_inspection', text('طاقة القوس ومدخل الحرارة', 'Arc energy & heat input'), text('مثال حسابي بوحدات صحيحة وحدود واضحة.', 'A worked example with correct units and clear limits.'), text('الجبر والكهرباء الأساسية', 'Basic algebra and electricity'),
text('طاقة القوس لكل وحدة طول عند سرعة بوحدة mm/min تساوي V × I × 60 / (1000 × s) بوحدة kJ/mm. بعض المراجع تعرف مدخل الحرارة بضرب طاقة القوس في كفاءة العملية η؛ يجب معرفة تعريف الكود قبل المقارنة.', 'With travel speed in mm/min, arc energy per unit length is V × I × 60 / (1000 × s) in kJ/mm. Some references define heat input by multiplying arc energy by process efficiency η; establish the code definition before comparing values.'),
text('قِس الجهد والتيار وسرعة الحركة بطريقة مناسبة، وراجع حدود WPS. في العمليات النبضية قد لا يكفي حاصل ضرب متوسط الجهد في متوسط التيار لتقدير القدرة الفعلية.', 'Measure voltage, current and travel speed appropriately and check WPS limits. For pulsed processes, multiplying average voltage by average current may not adequately estimate actual power.'),
text('الزيادة ليست أفضل دائماً؛ قد تؤثر الطاقة على البنية والمتانة والتشوه. لا تخلط mm/s مع mm/min أو تستخدم كفاءة افتراضية بوصفها قيمة معتمدة.', 'Higher is not always better: energy affects microstructure, toughness and distortion. Do not confuse mm/s with mm/min or treat an assumed efficiency as an approved value.'),
text('24 V، 140 A، 180 mm/min تعطي طاقة قوس 1.12 kJ/mm. عند افتراض η = 0.8 يصبح مدخل الحرارة 0.896 kJ/mm؛ الافتراض للتعليم وليس لإقرار إجراء.', '24 V, 140 A and 180 mm/min give arc energy of 1.12 kJ/mm. Assuming η = 0.8 gives 0.896 kJ/mm heat input; this assumption is educational, not procedure approval.'),
text('في لحام سبيكة حساسة للتضخم الحبيبي، هبطت سرعة يد اللحّام إلى النصف فجأة مع بقاء الجهد والتيار ثابتين. ما الأثر الفوري على الدخل الحراري (kJ/mm)؟', 'When a welder’s travel speed suddenly halves while voltage and amperage stay fixed, what happens to heat input (kJ/mm)?'),
[
  text('ينخفض الدخل الحراري إلى النصف ويصبح التبريد أسرع', 'Heat input halves and the weld cools more rapidly'),
  text('يتضاعف الدخل الحراري مرتين مما قد يخشن الحبيبات ويُضعف متانة الصدم في HAZ', 'Heat input doubles, risking coarse HAZ grains and degraded notch toughness'),
  text('لا يتغير الدخل الحراري لأن الجهد والتيار ثابتان', 'Heat input stays identical since V and I did not change'),
  text('ينخفض الجهد الكهربائي للقوس تلقائياً لتعويض السرعة', 'Arc voltage automatically drops in proportion to keep heat input constant'),
], 1,
text('تقع سرعة السير (S) في مقام معادلة طاقة القوس (V × I × 60 / 1000 × S)، لذا فإن تقليل السرعة إلى النصف يضاعف الدخل الحراري ويوسع HAZ.', 'Travel speed sits in the denominator of (V × I × 60)/(1000 × S); halving speed doubles heat input and risks violating toughness caps.'),
['welding', 'hydrogen'],
[
  text('خطأ: تقليل السرعة يعني بقاء القوس مدة أطول فوق كل مليمتر مما يضاعف الحرارة المُدخلة لا ينصفها.', 'Incorrect: slower motion leaves the arc over each millimeter longer, doubling rather than halving heat per mm.'),
  text('صحيح: S في المقام، فمضاعفة زمن البقاء تضاعف kJ/mm وتهدد حدود WPS الصدمية.', 'Correct: with S in the denominator, halving travel speed doubles heat input and threatens Charpy toughness.'),
  text('خطأ: الدخل الحراري لكل وحدة طول دالة مباشرة في سرعة الحركة إلى جانب V وI.', 'Incorrect: energy per unit weld length depends inversely on travel speed as well as V and I.'),
  text('خطأ: مصدر القدرة لا يعوّض تغير سرعة اليد تلقائياً بهذا الشكل.', 'Incorrect: welding power supplies do not reduce voltage proportionally when a welder slows down.'),
],
{
  experimentId: 'exp-welding-heat-wps',
  topicFocus: 'heat_input',
  preset: { voltage: 26, current: 210, travelSpeed: 95 },
  mistakeLabel: { ar: 'بطء سرعة السير (95 mm/min) يرفع الدخل الحراري خارج الحد', en: 'Slow travel speed (95 mm/min) driving excessive heat input' },
});

lesson('pwht', 'pwht_metallurgy', text('PWHT والتسخين المسبق: أهداف مختلفة', 'PWHT & preheat: different objectives'), text('قراءة منحنى حراري لا إعداد وصفة تشغيل.', 'Read a thermal chart, not a universal operating recipe.'), text('علم المعادن وWPS', 'Metallurgy and WPS'),
text('التسخين المسبق يبطئ التبريد وقد يساعد خروج الهيدروجين ويقلل البنية الحساسة للشروخ. المعالجة بعد اللحام قد تستهدف تقليل الإجهادات أو مراجعة البنية حسب نوع السبيكة. إزالة الهيدروجين ليست مرادفاً تلقائياً لكل PWHT.', 'Preheat slows cooling and can promote hydrogen escape and reduce crack-sensitive structures. PWHT may relieve stresses or temper microstructure depending on alloy. Hydrogen removal is not automatically synonymous with every PWHT cycle.'),
text('راجع المادة والسمك والتقييد والكود وWPS وإجراء المعالجة المعتمد. اقرأ منحنى التسخين والمكوث والتبريد، توزيع الترموكبلات، معايرة المسجل وتجانس الحرارة. وثق أي انقطاع وقدمه للمسؤول الفني.', 'Review material, thickness, restraint, code, WPS and approved treatment procedure. Examine ramps, soak, cooling, thermocouple distribution, recorder calibration and temperature uniformity. Document interruptions for technical review.'),
text('لا توجد درجة أو ساعة لكل بوصة تصلح لكل الحالات. معالجة غير مناسبة قد تضر المتانة أو خواص سبائك معينة؛ منحنى المحاكاة ليس تعليمات موقع.', 'No single temperature or hours-per-inch rule covers all cases. Inappropriate treatment can damage toughness or alloy properties; a simulated curve is not a site instruction.'),
text('إذا حقق ترموكبل واحد المكوث المطلوب بينما آخر لم يحققه، فلا تعتمد الدورة من متوسط القراءتين؛ راجع متطلبات التجانس والإجراء.', 'If one thermocouple achieves the required soak and another does not, do not approve the cycle from their average; review uniformity and procedure requirements.'),
text('أي مخالفة في مخطط المعالجة الحرارية (PWHT) تستوجب رفض الدورة أو إعادة التقييم الهندسي لعدم تحقيق التمبير الموحد؟', 'Which PWHT chart anomaly requires rejecting or re-evaluating the thermal cycle for failure to achieve uniform stress relief?'),
[
  text('استخدام مزدوجات حرارية (Type K) مثبتة بلحام التفريغ السعوي المباشر', 'Attaching Type K thermocouples by capacitive-discharge spot welding'),
  text('بقاء أحد المزدوجات الحرارية أبرد من الحد الأدنى للنقع رغم أن متوسط المزدوجين يبلغ الحد الأدنى', 'One thermocouple sitting below minimum soak temperature even though the two-sensor average meets target'),
  text('الالتزام بمعدل التسخين المقيد الأبطأ من الحد الأقصى المحسوب للسماكة', 'Ramping slower than the calculated maximum ASME heating rate limit'),
  text('تمديد عزل منطقة التدرج الحراري حول الوصلة وفق متطلب 6√(Rt)', 'Maintaining full thermal gradient insulation past 6√(Rt)'),
], 1,
text('لا يجوز تبرير قبول دورة PWHT بالمتوسط الحسابي؛ فكل جزء من الوصلة الممثَّل بالمزدوجات الحرارية يجب أن يبلغ درجة النقع الدنيا طوال زمن النقع.', 'Code compliance prohibits averaging thermocouples to pass an under-heated zone; every soak-band sensor must hold above minimum code soak temperature.'),
['hydrogen', 'welding'],
[
  text('خطأ: لحام التفريغ السعوي هو الطريقة المعيارية المعتمدة لتثبيت رأس المزدوج الحراري Type K.', 'Incorrect: capacitive discharge welding is the standard compliant method for mounting Type K thermocouples.'),
  text('صحيح: المنطقة الأبرد بقيت غير معالجة أو منقوصة التمبير؛ يجب تحقيق الحد الأدنى عند كافة المزدوجات.', 'Correct: the cooler quadrant remained under-tempered with unrelieved stresses; every sensor must meet minimum soak.'),
  text('خطأ: التسخين الأبطأ من الحد الأقصى الكودي أكثر أماناً ويقلل الصدمة والتدرج الحراري.', 'Incorrect: heating slower than the maximum code ramp cap lowers thermal distortion risk.'),
  text('خطأ: توسيع العزل يحمي من التدرجات الحرارية الحادة عند الحواف.', 'Incorrect: extending insulation guards against steep axial thermal stress gradients.'),
],
{
  experimentId: 'exp-pwht-thermal-lab',
  topicFocus: 'soak_curve',
  preset: { soakTempC: 560, rampRateC: 250 },
  mistakeLabel: { ar: 'نقع ناقص الحرارة (560°C) ومعدل تسخين سريع', en: 'Under-temperature soak (560°C) and steep heating ramp' },
});

lesson('corrosion', 'coating_corrosion', text('التآكل وآليات التلف', 'Corrosion & damage mechanisms'), text('حدد الآلية قبل تحديد وسيلة القياس.', 'Identify the mechanism before choosing measurement.'), text('أساسيات المواد والكيمياء', 'Basic materials and chemistry'),
text('التآكل الكهروكيميائي يحتاج مناطق أنودية وكاثودية ومساراً إلكترونياً وإلكتروليتاً. الفقد قد يكون عاماً أو موضعياً مثل التنقر، وقد تحدث شروخ مرتبطة بالبيئة والإجهاد. ليست كل آليات التلف فقداً منتظماً للسمك.', 'Electrochemical corrosion involves anodic and cathodic regions, an electronic path and an electrolyte. Loss may be general or localised, such as pitting; environmental and stress-assisted cracking can also occur. Not every damage mechanism produces uniform thinning.'),
text('اجمع بيانات المادة والمائع والحرارة والتاريخ التشغيلي. حدد المواقع الأكثر تعرضاً ثم اختر قياسات سمك أو خرائط تآكل أو فحوص شروخ بحسب الآلية. اربط النتائج بخريطة مواقع قابلة للتكرار.', 'Collect material, fluid, temperature and operating-history data. Identify susceptible locations, then select thickness readings, corrosion mapping or crack examinations to match the mechanism. Link results to reproducible locations.'),
text('متوسط السمك قد يخفي حفرة عميقة، كما أن قياس السمك وحده لا يستبعد SCC. لا تعمم معدل تآكل واحداً على كل دوائر الخدمة.', 'Average thickness can hide a deep pit, and thickness testing alone cannot exclude SCC. Do not apply one corrosion rate to all service circuits.'),
text('شبكة قياسات واسعة قد تفوت تآكلاً موضعياً صغير المساحة؛ يمكن أن تستلزم الحالة مسحاً أدق أو طريقة تصوير مناسبة.', 'A coarse measurement grid may miss small localised attack; finer mapping or suitable imaging may be required.'),
text('لماذا لا يكفي قياس السماكة المتوسط في 4 نقاط نقطية (Spot UT) لتأمين خط أنابيب معرّض لتنقر موضعي أو Cl-SCC؟', 'Why is averaging 4 spot UT thickness points insufficient for monitoring a line vulnerable to localized pitting or Cl-SCC?'),
[
  text('لأن متوسط السماكة يخفي الحفر العميقة الموضعية، والقياس العمودي للسماكة لا يرصد الشروخ الضيقة الرأسية', 'Because averages mask deep isolated pits, and 0° UT thickness spots miss tight vertical cracking'),
  text('لأن جهاز قياس السماكة UT لا يعمل على الأنابيب المعرضة لأي تآكل', 'Because ultrasonic gauges stop functioning on corroded piping'),
  text('لأن معدل التآكل في الفولاذ يكون متطابقاً في كل نقاط الشبكة تلقائياً', 'Because pipeline corrosion loss is always strictly uniform everywhere'),
  text('لأن Cl-SCC يرفع السماكة المقاسة بمقدار الضعف في الأوستنيتي', 'Because Cl-SCC doubles apparent measured wall thickness in stainless steel'),
], 0,
text('الاعتماد على المتوسط الحسابي يطمس الحفر التنقرية الحرجة التي تثقب الجدار، كما يتطلب كشف Cl-SCC مسحاً سطحياً (PT/ET) أو PAUT مائلاً لا 0° UT نقطي.', 'Averaging masks worst-case localized pitting that causes sudden leaks, while SCC demands surface PT/ET or angle-beam PAUT rather than 0° spot thickness.'),
['api', 'rbi', 'ampp'],
[
  text('صحيح: التنقر يثقب نقطة واحدة رغم سلامة المتوسط، والشرخ العمودي يحتاج PT/ET أو فحصاً زاوياً.', 'Correct: localized pitting causes pinhole failure despite healthy mean wall, while SCC needs PT/ET or angle-beam scanning.'),
  text('خطأ: أجهزة UT الثنائية العناصر وخرائط المسح C-Scan تعمل بكفاءة مع التآكل إذا أُحسن تحضير السطح والمسح.', 'Incorrect: dual-element UT gauges and C-scan mapping work well when grid spacing matches the damage mode.'),
  text('خطأ: التآكل تحت العزل والتنقر الموضعي هما الأكثر خطورة وعدم انتظاماً.', 'Incorrect: localized pitting and CUI are highly non-uniform across circuits.'),
  text('خطأ: الشرخ الإجهادي يقطع النسيج المعدني ولا يضاعف السماكة.', 'Incorrect: stress cracking fractures the wall and does not thicken steel.'),
],
{
  experimentId: 'exp-api-rbi-ffs-lab',
  topicFocus: 'corrosion_cell',
  preset: { pittingFactor: 3.5, activeElectrolyte: true },
  mistakeLabel: { ar: 'تآكل تنقري موضعي مخفي لا يظهر في المتوسط العام للسماكة', en: 'Localized pitting outpacing average wall thinning' },
});

lesson('coating', 'coating_corrosion', text('فحص الدهانات وتجهيز السطح', 'Coating inspection & surface preparation'), text('النظافة والخشونة والبيئة والسماكة منظومة واحدة.', 'Cleanliness, profile, environment and thickness form one system.'), text('القياس والتآكل', 'Measurement and corrosion'),
text('الطلاء يعمل حاجزاً واقياً، لكن أداءه يعتمد على الالتصاق ونظافة السطح والخشونة والتوافق والإنضاج. سماكة جيدة على سطح ملوث لا تعني نظام حماية جيداً.', 'A coating acts as a protective barrier, but performance depends on adhesion, surface cleanliness and profile, compatibility and curing. Good thickness on a contaminated surface does not establish a sound protective system.'),
text('راجع مواصفة المشروع ونشرة المنتج. افحص النظافة والأملاح والغبار والخشونة والظروف البيئية قبل التطبيق، ثم الخلط ومدة الاستخدام والسماكة الرطبة والجافة والإنضاج. قارن DFT بخطة أخذ القراءات المعتمدة.', 'Review project specifications and product data. Check cleanliness, salts, dust, profile and environmental conditions before application, then mixing, pot life, wet and dry thickness and cure. Evaluate DFT against the approved sampling plan.'),
text('لا تعتمد حداً واحداً لفارق نقطة الندى أو سماكة لكل المنتجات. اختبار المسامية الكهربائي يحتاج نوعاً وجهداً مناسبين للنظام وإجراءات سلامة؛ لا يستخدم عشوائياً.', 'Do not assume a single dew-point margin or thickness limit for every product. Holiday testing requires suitable equipment, voltage and safety controls for the coating system; it is not applied indiscriminately.'),
text('إذا كانت سماكة الدهان مقبولة لكن تجهيز السطح لم يوثق، فملف الجودة غير مكتمل؛ اطلب أدلة المرحلة السابقة ولا تعتمد السماكة وحدها.', 'If DFT is acceptable but surface preparation was not documented, the quality record is incomplete; seek evidence rather than relying on thickness alone.'),
text('أظهرت قراءات SSPC-PA 2 سماكة طلاء جافة DFT = 260 µm مطابقة للمواصفة، لكن سجل المشروع يكشف وجود كلوريدات وأملاح ذائبة لم تُفحص وسفع بدرجة Sa 1 بدلاً من Sa 2½. ما التقييم الهندسي؟', 'SSPC-PA 2 DFT measures 260 µm within target, yet pre-blast records show untested soluble chlorides and only Sa 1 blast cleanliness instead of Sa 2½. What is the valid engineering conclusion?'),
[
  text('قبول النظام فوراً لأن السماكة الجافة وحدها كافية لحماية المعدن في الخدمة البحرية', 'Accept immediately because DFT alone governs marine barrier protection'),
  text('رفض/حجز الإطلاق (Hold)؛ لأن قراءة DFT الجيدة فوق أملاح وسطح غير نظيف تنذر بفشل الالتصاق والتقرح الأسموزي', 'Hold / reject; compliant DFT over contaminated steel fails via delamination and osmotic blistering'),
  text('معالجة السطح باختبار شرارة 15 kV لتعويض نقص درجة التنظيف', 'Run a 15 kV spark holiday test to compensate for insufficient blasting'),
  text('رفع نسبة التنر في الطبقة التالية لكي تغسل الأملاح من تحت البرايمر', 'Add more thinner to the topcoat to dissolve salts through the cured primer'),
], 1,
text('نجاح منظومة الطلاء يعتمد على السلسلة الكاملة: نظافة السفع، إزالة الأملاح (Bresle)، البروفيل (Testex)، ثم ضبط البيئة وDFT؛ ولا تُغني السماكة عن تحضير السطح.', 'Protective coating life relies on the entire chain—blast cleanliness, salt removal, anchor profile, dew-point margin, and DFT; thickness never compensates for contaminated prep.'),
['ampp'],
[
  text('خطأ: الطلاء السميك فوق صدأ أو أملاح سرعان ما يتقشر كصفائح بسبب الرطوبة والضغط الأسموزي.', 'Incorrect: thick coatings over mill scale and soluble salts rapidly delaminate or blister osmotically.'),
  text('صحيح: لا قيمة لسماكة DFT مطابقة فوق سطح ملوث بالأملاح أو دون درجة النظافة Sa 2½ المطلوبة.', 'Correct: compliant DFT cannot rescue poor adhesion or osmotic blistering caused by residual salts and inadequate blast prep.'),
  text('خطأ: الجهد العالي فوق طلاء بسماكة 260 µm يثقب الطبقة السليمة ولا يعالج التلوث الكيميائي.', 'Incorrect: applying high-voltage spark over a 260 µm film burns holes through intact dielectric coating without fixing contamination.'),
  text('خطأ: إضافة المذيب لطبقة تالية لا تزيل الأملاح المحبوسة أسفل البرايمر.', 'Incorrect: thinning topcoats never extracts salts trapped beneath cured primer.'),
],
{
  experimentId: 'exp-coating-dewpoint-dft',
  topicFocus: 'dewpoint',
  preset: { steelTempC: 21, airTempC: 24, rhPct: 86 },
  mistakeLabel: { ar: 'فارق حرارة عن نقطة الندى أقل من +3°C قبل الطلاء', en: 'Insufficient <3°C spread above dew point before blasting/coating' },
});

lesson('remaining-life', 'api_inspection', text('معدل التآكل والعمر المتبقي: مثال تعليمي', 'Corrosion rate & remaining life: teaching example'), text('تعلم الحساب دون تحويله إلى تصريح تشغيل.', 'Learn the calculation without treating it as operating approval.'), text('القياس والتآكل والجبر', 'Measurement, corrosion and algebra'),
text('معدل الفقد البسيط CR = (t_old − t_now) / Δyears بوحدة mm/year، بشرط قابلية مقارنة المواضع والقياسات. العمر الاسمي المبسط RL = (t_now − t_required) / CR عندما CR موجب؛ السمك المطلوب تحدده مراجعة هندسية وفق الكود.', 'A simple loss rate is CR = (t_old − t_now) / Δyears in mm/year, provided readings and locations are comparable. Simplified nominal life is RL = (t_now − t_required) / CR for positive CR; required thickness comes from an engineering code assessment.'),
text('راجع قراءات قصيرة وطويلة المدى وصحة بيانات التشغيل والتغيرات في الآلية. افصل العمر المحسوب عن موعد الفحص الذي تحكمه متطلبات الكود والمخاطر وحدود أخرى. أدخل عدم اليقين والتآكل الموضعي في المراجعة.', 'Review short- and long-term readings, operating data and changes in mechanism. Separate calculated life from inspection intervals governed by code, risk and other limits. Include uncertainty and local damage in the review.'),
text('CR صفر أو سالب لا يعني عمراً لا نهائياً؛ قد يعكس خطأ قياس أو اختلاف الموضع. المعادلة المبسطة لا تغطي الشروخ أو الزحف أو الانبعاج أو كل تفاصيل الأنابيب.', 'Zero or negative CR does not mean infinite life; it can reflect measurement or location differences. The simplified equation does not cover cracking, creep, buckling or all piping details.'),
text('سمك قديم 10 mm وحالي 9 mm بعد 5 سنوات: CR = 0.2 mm/year. مع سمك مطلوب افتراضي 7 mm يكون RL = 10 سنوات؛ هذا ليس تصريحاً بالتشغيل 10 سنوات أو موعد فحص معتمداً.', 'From 10 mm to 9 mm in five years, CR = 0.2 mm/year. With a hypothetical required thickness of 7 mm, RL = 10 years; this is neither ten-year operating approval nor an approved inspection interval.'),
text('أعطت مقارنة قراءتي UT بفارق سنتين معدل تآكل سالباً (-0.10 mm/yr) نتيجة ترحيل طفيف لموضع المجس؛ ما الإجراء الصحيح في تقييم API 510/570؟', 'Two UT thickness readings taken 2 years apart produce a negative corrosion rate (-0.10 mm/yr) due to slight probe offset. What is proper API 510/570 practice?'),
[
  text('تسجيل عمر متبقٍ لا نهائي وإيقاف الفحص الدوري للأبد', 'Record infinite remaining life and suspend future UT inspections'),
  text('مراجعة دقة المعايرة وتطابق موضع CML واعتماد معدل التآكل طويل المدى أو التصميمي الأكثر تحفظاً', 'Audit calibration, CML relocation repeatability, and apply the conservative long-term or design rate'),
  text('طرح 50% من السماكة الدنيا t_min لتعويض التغير الإيجابي', 'Reduce minimum required wall thickness t_min by 50%'),
  text('افتراض أن المعدن ترسّب تلقائياً من داخل أنبوب التشغيل', 'Assume carbon steel deposited uniformly back onto the pipe wall'),
], 1,
text('الزيادة الظاهرية في السماكة تنشأ غالباً من تباين موضع المجس أو معايرة السرعة أو سماكة الطلاء؛ لذا يجب التدقيق وعدم استخدام معدل سالب أبداً لمد فترة التفتيش.', 'Apparent wall growth stems from probe relocation, velocity drift, or coating offset; never accept a negative CR to justify extending service life.'),
['api'],
[
  text('خطأ: لا يوجد عمر لا نهائي لأنابيب الكربون العاملة؛ القيم السالبة تعني خطأ قياس أو مرجع.', 'Incorrect: operating carbon piping does not have infinite life; negative CR signals measurement variance.'),
  text('صحيح: التقييم المحافظ يراجع تكرارية CML ويستخدم أعلى معدل تآكل حقيقي (ST أو LT أو التقديري).', 'Correct: conservative engineering verifies probe repeatability and defaults to the governing positive LT/design corrosion rate.'),
  text('خطأ: السماكة الدنيا t_min يحددها الضغط وقطر الوعاء وإجهاد المعدن بالكود، ولا تُخفض بظاهرة قياس.', 'Incorrect: t_min is fixed by design pressure, diameter, and allowable code stress.'),
  text('خطأ: التآكل يتلف المعدن ولا يبني سماكة الفولاذ من جديد في الخدمة.', 'Incorrect: corrosion consumes base steel rather than regenerating alloy wall thickness.'),
],
{
  experimentId: 'exp-corrosion-remaining-life',
  topicFocus: 'remaining_life',
  preset: { tOld: 9.8, tNow: 10.0, tMin: 6.4 },
  mistakeLabel: { ar: 'قراءة حالية أعلى من السابقة (CR سالب) بسبب عدم تطابق CML', en: 'Apparent thickness increase (negative CR) from CML variance' },
});

lesson('rbi', 'asset_integrity_rope', text('RBI وFFS: الأولويات وصلاحية الخدمة', 'RBI & FFS: priorities and service fitness'), text('المخاطر ليست مجرد ترتيب حسب العمر.', 'Risk is more than an age-based ranking.'), text('آليات التلف والتفتيش أثناء الخدمة', 'Damage mechanisms and in-service inspection'),
text('RBI يربط احتمال الفشل بعواقبه لتوجيه خطة الفحص. FFS يقيّم صلاحية مكون به تلف معروف باستخدام منهج هندسي مناسب. تقليل عدم اليقين بالفحص لا يزيل التلف الموجود بنفسه.', 'RBI combines failure likelihood and consequences to guide inspection planning. FFS assesses the fitness of a component with known damage using an appropriate engineering method. Inspection can reduce uncertainty but does not itself remove damage.'),
text('حدد حدود النظام وآليات التلف وجودة البيانات والعواقب على الأفراد والبيئة والإنتاج. اختر فحصاً فعالاً لكل آلية، وحدد مسؤوليات تحديث التقييم بعد تغير الخدمة أو ظهور نتائج جديدة.', 'Define system boundaries, damage mechanisms, data quality and consequences for people, environment and production. Choose effective inspection for each mechanism and assign responsibility for reassessment after service changes or new findings.'),
text('مصفوفة ألوان وحدها ليست دراسة RBI، وفحص ممتاز لآلية خاطئة لا يوفر تغطية مفيدة. قرارات FFS والإصلاح تحتاج مختصين وبيانات كافية والكود المناسب.', 'A colour matrix alone is not an RBI assessment, and excellent testing for the wrong mechanism gives little value. FFS and repair decisions require competent specialists, adequate data and applicable codes.'),
text('خطان لهما احتمال تسرب متشابه لكن أحدهما يحمل مادة شديدة الخطورة قرب منطقة مأهولة؛ قد تكون أولوية الخطر فيه أعلى بسبب العواقب.', 'Two lines may have similar leakage likelihood, but one carrying a hazardous substance near occupied areas may have higher risk because of consequences.'),
text('في منظومة إدارة المخاطر API 580 RBI، ماذا يفعل تطبيق برنامج فحص متقدم دقيق مثل PAUT/TOFD لمعدة تعاني من تآكل نشط؟', 'Within an API 580 RBI framework, what exact effect does executing a high-effectiveness NDE inspection (e.g., PAUT/TOFD) have on component risk?'),
[
  text('يزيل التآكل فيزيائياً بمجرد مسح المسبار فوق منطقة التلف', 'It physically repairs the metal loss as the probe scans across it'),
  text('يخفض عدم اليقين حول حالة التلف مما يضبط/يخفض احتمالية الفشل المفاجئ (PoF) دون تغيير العواقب CoF', 'It reduces damage-state uncertainty to lower Probability of Failure (PoF), while Consequence (CoF) stays unchanged'),
  text('يخفض سمية الغاز الكيميائي المخزن داخل المعدة (CoF)', 'It reduces the chemical toxicity of the process fluid inside (lowering CoF)'),
  text('يلغي الحاجة لإجراء تقييم صلاحية الخدمة API 579 مهما كانت السماكة المتبقية', 'It eliminates any need for API 579 FFS evaluation regardless of wall loss'),
], 1,
text('التفتيش الجيد يقلل عدم اليقين ويمنع المفاجآت فيخفض PoF، بينما تخفيض CoF يتطلب تعديلاً عملياً في نوع المائع أو العزل أو الكمية المحتواة، وحال كشف التلف تبقى الحاجة لـ FFS أو الإصلاح.', 'High-POD inspection reduces state uncertainty to control PoF; mitigating CoF demands inventory isolation or fluid modification, and confirmed flaws still require FFS/repair.'),
['rbi', 'api'],
[
  text('خطأ: التفتيش اللاإتلافي أداة تشخيص ورصد لا وسيلة لحام أو إصلاح ميكانيكي.', 'Incorrect: NDE is diagnostic monitoring, not physical metal repair.'),
  text('صحيح: يعتمد RBI على تقليل عدم اليقين بفعالية الفحص لخفض PoF وتوجيه التدخل قبل الانهيار.', 'Correct: effective NDE narrows damage uncertainty to drive down PoF while CoF remains governed by process fluid/hazard inventory.'),
  text('خطأ: العواقب CoF ترتبط بخصائص المائع والضغط والموقع، ولا تتغير بنوع جهاز الفحص.', 'Incorrect: Consequence of Failure depends on fluid hazard, pressure, and proximity, not NDE hardware.'),
  text('خطأ: إذا أظهر الفحص تناقصاً دون t_min وجب التقييم وفق API 579 أو الإصلاح الفوري.', 'Incorrect: when NDE detects wall loss below t_min, API 579 FFS or repair becomes mandatory.'),
],
{
  experimentId: 'exp-api-rbi-ffs-lab',
  topicFocus: 'rbi_matrix',
  preset: { effScore: 2, pof: 4, cof: 4 },
  mistakeLabel: { ar: 'فحص غير فعال على معدة ذات PoF و CoF مرتفعين', en: 'Low-effectiveness inspection on a high-PoF / high-CoF asset' },
});

lesson('quality', 'qa_qc', text('QA/QC وITP والتتبّع الفني', 'QA/QC, ITP & technical traceability'), text('حوّل نتيجة الفحص إلى سجل قابل للمراجعة.', 'Turn inspection results into an auditable record.'), text('القياس وقراءة الوثائق', 'Measurement and document reading'),
text('ضمان الجودة QA يهتم بالنظام والعمليات، وضبط الجودة QC يتحقق من مطابقة المخرجات. خطة ITP تربط مراحل العمل بالفحوص والمسؤوليات ونقاط التوقف والشهود والمستندات المطلوبة.', 'QA addresses systems and processes; QC verifies output conformity. An ITP links work stages to inspections, responsibilities, hold and witness points and required records.'),
text('اربط رقم المادة وشهادة الصهر والوصلة والإجراء وإصداره والجهاز ومعايرته والمفتش وتأهيله بالنتيجة. سجل معايير القبول والقيود والخرائط والتوقيعات. عالج عدم المطابقة عبر وصف واضح وتصحيح وتحليل سبب وإجراء مناسب.', 'Link material and heat certificate, weld ID, procedure revision, instrument calibration and inspector qualification to the result. Record acceptance criteria, limitations, maps and approvals. Address nonconformity with clear description, correction, cause analysis and appropriate action.'),
text('ملء النموذج لا يثبت تنفيذ الفحص. لا تعدل نتيجة لإرضاء التسليم؛ أي تعديل يحتاج سبباً وأثراً تدقيقياً وموافقة مناسبة. اعتماد المختبر لا يعني تأهيل كل فرد لكل طريقة.', 'Completing a form does not prove an inspection occurred. Never alter results to satisfy delivery; revisions need reasons, traceability and approval. Laboratory accreditation does not qualify every individual for every method.'),
text('تقرير UT بلا رقم وصلة أو مرجع معايرة لا يسمح بتتبع موثوق، حتى لو احتوى على عبارة «مقبول».', 'A UT report without weld identification or calibration reference is not reliably traceable, even if it says “acceptable”.'),
text('أكمل المقاول تغليف أنبوب بالعزل الحراري قبل حضور مفتش العميل لنقطة توقف (Hold Point - H) في خطة ITP؛ ما الإجراء الرقابي القياسي؟', 'A contractor insulated piping before Client sign-off on a designated Hold Point (H) in the ITP. What is the mandatory QC disposition?'),
[
  text('القبول التلقائي للعمل باعتبار نقطة التوقف مجرد إخطار اختياري', 'Auto-accept the stage because Hold Points are optional notifications'),
  text('فتح تقرير عدم مطابقة (NCR) وإيقاف الاستكمال وإلزام كشف/إزالة العزل لتنفيذ وتوثيق الفحص بحضور المصادقين', 'Issue a Non-Conformance Report (NCR), halt continuation, and strip insulation to complete and witness the Hold Point'),
  text('استبدال رمز نقطة التوقف (H) بنقطة مراجعة مستندية (R) بأثر رجعي في التقرير', 'Retroactively alter the ITP Hold (H) code to Review (R) in the final turnover file'),
  text('تحصيل توقيع من فني السلامة بدلاً من مفتش الجودة المخول في خطة ITP', 'Obtain a site safety officer signature in place of the designated QA/QC inspector'),
], 1,
text('نقطة التوقف (Hold Point) تجميد إلزامي لمسار التنفيذ حتى الفحص والتوقيع؛ تجاوزها ينسف التتبع ويستدعي NCR وكشف الوصلة لإتمام المعاينة.', 'A Hold Point strictly prohibits proceeding without documented inspection and sign-off; bypassing it mandates an NCR and uncovering the component.'),
['iso', 'iaea'],
[
  text('خطأ: التجاوز دون حضور ينطبق أحياناً على نقطة المشاهدة (Witness) بعد الإخطار فقط، لا نقطة التوقف (Hold).', 'Incorrect: proceeding without attendance after notice applies only to waived Witness Points, never Hold Points.'),
  text('صحيح: يثبت NCR المخالفة ويعيد التنفيذ للمسار النظامي قبل إغلاق ملف التسليم (MDR).', 'Correct: an NCR restores traceability and enforces physical verification prior to MDR turnover.'),
  text('خطأ: تعديل الخطة بأثر رجعي لإخفاء تجاوز نقطة توقف يعد مخالفة نزاهة وتدقيق جسيمة.', 'Incorrect: retroactively altering ITP intervention codes violates ISO quality and audit integrity.'),
  text('خطأ: التوقيع يجب أن يصدر من الجهة المؤهلة والمعتمدة تحديداً في عمود المسؤوليات بالـ ITP.', 'Incorrect: sign-off is valid only from the authorized discipline organization assigned in the ITP matrix.'),
],
{
  experimentId: 'exp-qaqc-safety-qual',
  topicFocus: 'qual',
  preset: { mode: 'snt', holdBypass: true },
  mistakeLabel: { ar: 'تجاوز نقطة توقف (Hold Point) وضعف تتبع تقرير الفحص', en: 'Bypassed Hold Point and missing report traceability' },
});

lesson('safety', 'asset_integrity_rope', text('السلامة وحدود المحاكاة التعليمية', 'Safety & limits of educational simulation'), text('الإشعاع والكهرباء والكيماويات والعمل في الأماكن الخطرة.', 'Radiation, electricity, chemicals and hazardous work areas.'), text('ابدأ بهذا الدرس قبل أي معمل', 'Read before any laboratory'),
text('اختيار وسيلة فحص لا يقتصر على قدرتها على الكشف؛ بل يشمل مخاطر المصدر والطاقة والبيئة والوصول. المحاكاة تشرح المفهوم ولا تمنح تصريح عمل أو كفاءة تشغيل.', 'Method selection includes source, energy, environment and access risks as well as detection capability. Simulation explains concepts; it does not grant a work permit or operating competence.'),
text('العمل الحقيقي يحتاج تقييماً للمخاطر وتصاريح وعزلاً للطاقة وتأهيلاً وإشرافاً وخطة طوارئ تناسب الموقع. في RT يلزم مختصون مرخصون وضوابط مراقبة وتعرض؛ وفي الأماكن المحصورة والارتفاعات يلزم تدريب وإنقاذ متخصص.', 'Real work requires risk assessment, permits, energy isolation, competence, supervision and a site-specific emergency plan. RT requires authorised personnel and exposure controls; confined-space and work-at-height operations require specialist training and rescue arrangements.'),
text('لا تحاول استرجاع مصدر إشعاعي أو دخول منطقة محظورة استناداً إلى درس على الإنترنت. عند الاشتباه في حادث، ابتعد واتبع خطة الموقع وأبلغ المسؤول المختص دون تدخل غير مؤهل.', 'Do not attempt radioactive-source recovery or enter restricted areas based on an online lesson. If an incident is suspected, withdraw, follow the site plan and notify responsible specialists without unqualified intervention.'),
text('نجاحك في محاكي RT لا يسمح لك بتشغيل جهاز أشعة. الخطوة التالية تدريب عملي معتمد ومتطلبات الجهة التنظيمية وصاحب العمل.', 'Passing an RT simulation does not authorise radiation equipment operation. The next step is appropriate supervised practical training and regulator and employer requirements.'),
text('في موقع تصوير إشعاعي صناعي ليلي، إذا علق مصدر Ir-192 خارج الحاوية المصفحة (Camera) في أنبوب التوجيه، ما التصرف السليم فوراً؟', 'During night industrial radiography, if an Ir-192 sealed source fails to retract into its shielded camera, what is the immediate safe response?'),
[
  text('الالتقاط السريع للمصدر باليد المجردة خلال 5 ثوانٍ لإعادته إلى الحاوية', 'Quickly grab the source pigtail with bare fingers (<5 s) to push it back inside'),
  text('الانسحاب الفوري، تأمين وإبعاد الحواجز، قياس الجرعة عن بُعد، وإبلاغ ضابط الوقاية الإشعاعية (RSO) وفريق الطوارئ المرخص', 'Withdraw immediately, expand & guard the barrier perimeter using survey meters, and notify the licensed RSO/emergency team'),
  text('اجتياز هذه الدورات النظرية في المحاكي يمنح تصريح استرجاع المصدر فوراً', 'Completing an online RT simulation authorizes manual source recovery'),
  text('إطفاء مصابيح التنبيه فقط وإكمال التصوير على الجزء المجاور', 'Switch off warning beacons and resume exposures on the adjacent joint'),
], 1,
text('ملامسة مصدر جاما باليد تُسبب حروقاً إشعاعية شديدة وبتر أطراف في ثوانٍ؛ الاسترداد حصراً لمختصين مرخصين بملاقط طويلة وتدريع وخطة طوارئ معتمدة.', 'Direct contact with an unshielded gamma source causes severe localized radiation burns within seconds; recovery belongs strictly to licensed specialists using long-handled tongs, shielding, and emergency procedures.'),
['safety', 'asnt'],
[
  text('خطأ مميت: معدل الجرعة قرب مصدر Ir-192 مكشوف يسبب أضراراً إشعاعية حادة خلال لحظات معدودة.', 'Critical hazard: contact dose rate near an exposed Ir-192 source inflicts severe tissue injury within seconds.'),
  text('صحيح: تطبيق ALARA (المسافة، الحاجز، الوقت) وتأمين المحيط واستدعاء ضابط السلامة RSO هو الواجب الفوري.', 'Correct: withdrawing to establish a guarded dose-rate perimeter and alerting the licensed RSO prevents severe overexposure.'),
  text('خطأ: المحاكاة التعليمية لا تمنح أبداً ترخيصاً نووياً أو أهلية طوارئ إشعاعية.', 'Incorrect: educational simulators never confer regulatory radiation licenses or source-recovery competence.'),
  text('خطأ: تجاهل الحادث وإبقاء المصدر مكشوفاً يعرض جميع العاملين بالموقع لجرعات عالية غير محسوبة.', 'Incorrect: leaving an exposed source unguarded endangers all nearby workers.'),
],
{
  experimentId: 'exp-rt-shielding-lab',
  topicFocus: 'shielding',
  preset: { distanceM: 2, leadMm: 0 },
  mistakeLabel: { ar: 'اقتراب دون مسافة وتدريع يرفع معدل الجرعة أضعافاً مضاعفة', en: 'Close approach with zero lead shielding drives severe dose rates' },
});

lesson('qualification', 'qa_qc', text('خريطة التأهيل وقراءة الأكواد', 'Qualification map & reading codes'), text('فرّق بين التعلم والشهادة والتفويض.', 'Separate learning, certification and authorisation.'), text('لا توجد متطلبات؛ مناسب لكل المسارات', 'No prerequisites; relevant to every pathway'),
text('SNT-TC-1A توصية لنظام تأهيل وشهادة قائم على صاحب العمل وممارسته المكتوبة. ISO 9712 إطار للشهادة المركزية المستقلة. المتطلبات تختلف حسب الطريقة والمستوى والقطاع والجهة المانحة؛ إنهاء درس لا يساوي Level II أو III.', 'SNT-TC-1A guides employer-based qualification and certification under a written practice. ISO 9712 provides a central independent certification framework. Requirements vary by method, level, sector and certification body; completing a lesson is not Level II or III certification.'),
text('حدد الدور والطريقة ونظام التأهيل، ثم راجع التدريب والخبرة الموثقة والإبصار والاختبارات والتجديد والتفويض المطلوب. في API راجع Body of Knowledge وPublications Effectivity Sheet لنافذة الامتحان. فرق بين كود طريقة الفحص وكود قبول المكون.', 'Choose role, method and certification scheme, then check training, documented experience, vision, examinations, renewal and authorisation requirements. For API consult the Body of Knowledge and Publications Effectivity Sheet for the exam window. Distinguish examination-method rules from component acceptance rules.'),
text('الأكواد غالباً محمية بحقوق نشر؛ استخدم نسخة مرخصة بالإصدار المحدد في العقد. الأرقام الموجودة في المناهج الحالية خطة إرشادية وليست حكماً رسمياً بالأهلية أو ساعات معتمدة.', 'Codes are generally copyrighted; use a licensed copy of the contract-specified edition. Existing curriculum figures are planning guidance, not official eligibility decisions or accredited hours.'),
text('قبل قبول وصلة افحص: كود الإنشاء وإصداره، مرجع طريقة الفحص، الإجراء المعتمد، ثم بند القبول المناسب للخدمة ونوع الوصلة.', 'Before accepting a weld check the construction code and edition, method reference, approved procedure and acceptance clause for the service and joint type.'),
text('عند انتقال فني فحص حاصل على شهادة ASNT SNT-TC-1A Level II من شركة مقاولات (أ) إلى شركة (ب)، ما الوضع النظامي لشهادته في الشركة الجديدة؟', 'When an inspector holding an ASNT SNT-TC-1A Level II card moves from Contractor A to Contractor B, what is the status of that certification?'),
[
  text('تسري الشهادة تلقائياً مدى الحياة في أي شركة بدون مراجعة أو ممارسة مكتوبة', 'The certificate automatically transfers permanently to any employer without review'),
  text('تنتهي صلاحية تفويض الشركة (أ) بالانتقال؛ ويجب على الشركة (ب) إعادة التقييم والاختبار وفق ممارستها المكتوبة قبل التفويض', 'Authorization from Employer A terminates upon leaving; Employer B must evaluate/re-examine under its own Written Practice'),
  text('يكفي إرسال صورة شهادة حضور دورة نظرية عبر الإنترنت لتحل محل امتحان العملي', 'Uploading an online course attendance PDF replaces practical examination'),
  text('تتحول الشهادة تلقائياً إلى ISO 9712 Level III بمجرد مرور عامين', 'The card converts automatically into central ISO 9712 Level III after 2 years'),
], 1,
text('نظام SNT-TC-1A مرتبط بصاحب العمل وممارسته المكتوبة (Employer-Based)، بخلاف نظام ISO 9712 الذي تمنحه هيئة اعتماد مركزية مستقلة ويبقى مع الشخص.', 'SNT-TC-1A certifications are employer-specific and lapse upon termination; ISO 9712 is a portable central third-party certification.'),
['asnt', 'api', 'rbi'],
[
  text('خطأ: بطاقات SNT-TC-1A غير قابلة للنقل التلقائي بين الشركات لأن كل صاحب عمل يتحمل مسؤولية تأهيل فحصه.', 'Incorrect: SNT-TC-1A cards are non-portable because each employer owns its qualification liability under its Written Practice.'),
  text('صحيح: يعتمد صاحب العمل الجديد الفاحص وفق ممارسته المكتوبة (Written Practice) بعد مراجعة الخبرة والاختبار وفحص النظر.', 'Correct: Employer B must verify experience, vision, and Written Practice examinations before issuing authorization.'),
  text('خطأ: التدريب وحده لا يكفي دون اختبار نظري وعملي موثق وساعات خبرة فعلية.', 'Incorrect: classroom training alone never fulfills general, specific, and practical exam requirements.'),
  text('خطأ: التحول إلى ISO 9712 أو Level III يتطلب تقدماً رسمياً وامتحانات مركزية أو مهنية معتمدة.', 'Incorrect: upgrading schemes or to Level III demands separate formal examinations and experience thresholds.'),
],
{
  experimentId: 'exp-qaqc-safety-qual',
  topicFocus: 'qual',
  preset: { mode: 'snt', transferredEmployee: true },
  mistakeLabel: { ar: 'افتراض صلاحية بطاقة SNT-TC-1A بعد تغيير صاحب العمل', en: 'Treating employer-tied SNT-TC-1A as portable across employers' },
});

lesson('lt', 'ndt_advanced', text('اختبار التسرب LT ومعدل التسريب', 'Leak testing & leakage rate'), text('اختيار التقنية بحسب الحساسية ونوع النظام.', 'Select a technique for the sensitivity and system.'), text('الضغط والحرارة والقياس والسلامة', 'Pressure, temperature, measurement and safety'),
text('التسرب انتقال غاز أو سائل خلال مسار نافذ تحت فرق ضغط. معدل التسريب يصف كمية المائع مع الزمن، ولا يساوي قطر الفتحة مباشرة؛ يتأثر بفرق الضغط ونوع المائع وظروف القياس.', 'Leakage is gas or liquid flow through a path under a pressure difference. Leakage rate describes flow over time, not hole diameter directly; it depends on pressure difference, fluid and test conditions.'),
text('توجد تقنيات الفقاعات وتغير الضغط والغاز المتتبع. حدد هل المطلوب تحديد الموقع أم قياس المعدل، ثم الحساسية وزمن الاستقرار والتحقق بمرجع مناسب. اختبار ضغط أو تفريغ فعلي يحتاج خطة معتمدة وضوابط للطاقة المختزنة.', 'Techniques include bubbles, pressure change and tracer gas. Establish whether location or rate is needed, then sensitivity, stabilisation time and reference verification. Actual pressure or vacuum testing requires an approved plan and stored-energy controls.'),
text('تغير حرارة الغاز قد يغير الضغط دون تسرب، كما أن عدم رؤية فقاعات لا يعني صفراً مطلقاً؛ النتيجة محدودة بحساسية التقنية وظروفها.', 'Gas temperature changes can change pressure without leakage, and no visible bubbles does not mean absolute zero leakage; results are limited by technique sensitivity and conditions.'),
text('إذا انخفض الضغط بعد تبريد الغاز، تحقق من الاستقرار الحراري قبل نسبة الانخفاض كله إلى تسرب؛ لا تُعد رفع الضغط دون خطة آمنة.', 'If pressure falls as gas cools, verify thermal stabilisation before attributing the entire drop to leakage; do not repressurise without a safe plan.'),
text('في اختبار تغيّر الضغط (Pressure Change LT) لوعاء مغلق، انخفض الضغط المقروء ليلاً بمقدار 0.15 bar دون وجود أي تسرب فعلي؛ ما السبب الفيزيائي الأرجح؟', 'In a closed-vessel pressure-change leak test, recorded pressure dropped 0.15 bar overnight despite zero actual leak. What physical mechanism explains this?'),
[
  text('انخفاض درجة حرارة الغاز المحصور وفق قانون الغازات المثالية P ∝ T', 'Cooling of the enclosed gas lowering absolute pressure per Ideal Gas Law (P ∝ T)'),
  text('تغير الرقم التسلسلي لمقياس الضغط الرقمي بعد منتصف الليل', 'Serial number drift in the digital manometer after midnight'),
  text('تبخر الجدار الفولاذي لوعاء الضغط تحت ضغط الاختبار المنخفض', 'Sublimation of the carbon steel wall under test pressure'),
  text('فقدان جزيئات النيتروجين لكتلتها الذرية خلال فترة التثبيت', 'Loss of atomic mass from trapped nitrogen molecules over the hold period'),
], 0,
text('وفق العلاقة P1/T1 = P2/T2 (بالكلفن)، أي هبوط ليلي في حرارة الغاز يخفض الضغط ظاهرياً؛ لذا يشترط ASME Sec V Art. 10 استقراراً وتصحيحاً حرارياً.', 'By P1/T1 = P2/T2 (in Kelvin), night cooling drops gas pressure directly; ASME Sec V Art. 10 requires temperature stabilization and barometric/thermal compensation.'),
['lt', 'iaea'],
[
  text('صحيح: يعتمد الضغط طردياً على درجة الحرارة المطلقة بالكلفن؛ لذا يجب تعويض تغير الحرارة قبل إعلان وجود تسرب.', 'Correct: gas pressure scales with Kelvin temperature, demanding temperature stabilization and compensation before declaring leakage.'),
  text('خطأ: قراءة الضغط تتأثر بدرجة حرارة الغاز لا بتاريخ الجهاز أو رقمه.', 'Incorrect: physical pressure responds to gas thermodynamics, not instrument serial metadata.'),
  text('خطأ: الصلب لا يتبخر عند درجات الحرارة المحيطة.', 'Incorrect: steel vessel walls do not sublimate at ambient conditions.'),
  text('خطأ: الكتلة الذرية للغاز المحصور ثابتة ما دام الوعاء محكم الإغلاق.', 'Incorrect: gas molecular mass remains conserved in a leak-tight boundary.'),
],
{
  experimentId: 'exp-ae-kaiser-felicity',
  topicFocus: 'tdoa_location',
  preset: { tempDropC: 18, holdMode: true },
  mistakeLabel: { ar: 'هبوط الضغط والضوضاء أثناء تبريد غير مستقر حرارياً', en: 'Apparent pressure/activity drift before thermal stabilization' },
});

lesson('ae', 'ndt_advanced', text('الانبعاث الصوتي AE ومراقبة النشاط', 'Acoustic emission & activity monitoring'), text('الاستماع لطاقة تتولد داخل المنشأ.', 'Listen for energy released within a structure.'), text('الموجات والسلامة وآليات التلف', 'Waves, safety and damage mechanisms'),
text('AE يستقبل موجات مرنة عابرة ناتجة عن إطلاق طاقة أثناء تغير أو نمو تلف في المادة. بخلاف UT النشط، يستمع AE إلى نشاط المنشأ تحت ظروف تشغيل أو تحميل محددة بدلاً من إرسال نبضة فحص إلى كل نقطة.', 'AE receives transient elastic waves from energy release during material changes or damage growth. Unlike active UT, it listens to structural activity under defined operating or loading conditions rather than sending an inspection pulse to every location.'),
text('تُستخدم حساسات متعددة وتوقيت الوصول للمساعدة في تحديد مواقع المصادر. تحقق من الاقتران واستجابة القنوات وسرعة الانتشار والضوضاء. قد تحدد النتائج منطقة تحتاج فحصاً موضعياً مكملاً لتوصيف التلف.', 'Multiple sensors and arrival times help locate sources. Verify coupling, channel response, propagation velocity and noise. Results may identify an area needing complementary local examination to characterise damage.'),
text('العيب غير النشط قد لا يرسل إشارة، والاحتكاك والضوضاء قد يقلدان نشاط التلف. لا ترفع الحمل أو الضغط لتحفيز الإشارات خارج خطة معتمدة.', 'An inactive flaw may produce no signal; friction and noise can resemble damage activity. Never increase loading or pressure to stimulate signals outside an approved plan.'),
text('تجمع أحداث قرب دعامة قد يكون نشاط تلف أو احتكاكاً؛ راجع التوقيت والتحميل والموقع ثم استخدم وسيلة تحقق مناسبة.', 'An event cluster near a support may indicate damage or friction; review timing, loading and location, then use suitable verification.'),
text('أثناء اختبار AE لوعاء ضغط لم يظهر أي حدث انبعاث صوتي مهم تحت ضغط التشغيل الاعتيادي الثابت. ماذا تستنتج؟', 'During AE surveillance at steady low operating pressure, zero significant AE bursts are recorded. What can an engineer conclude?'),
[
  text('الوعاء خالٍ تماماً من جميع العيوب والانقطاعات الساكنة بنسبة 100%', 'The vessel is 100% free of all dormant or stationary cracks and inclusions'),
  text('غياب إشارات AE يعني عدم وجود نمو نشط للعيب أثناء ظروف هذا التحميل، ولا ينفي وجود عيب ساكن أو منخفض النشاط', 'Absence of AE means no active crack propagation under this load, not absence of dormant flaws'),
  text('أن مجسات AE التقطت إشارات ولكنها حوّلتها تلقائياً إلى قراءات سمك UT', 'The AE sensors converted dormant voids into UT thickness grids'),
  text('تأكيد وجود نسبة فيليسيتي أقل من 0.5 في جدار الوعاء', 'Confirmation of a Felicity Ratio below 0.5 across the vessel wall'),
], 1,
text('الانبعاث الصوتي يلتقط الطاقة المتحررة لحظة التمدد أو التصدع النشط؛ أما العيوب المستقرة التي لم تنمُ أثناء فترة الاختبار فتظل صامتة وتتطلب فحصاً نشطاً مثل UT أو PAUT.', 'AE listens passively for active stress-driven energy release; dormant flaws remain acoustically silent at steady low load and require active UT/RT/MT detection.'),
['ae'],
[
  text('خطأ: العيب الساكن أو الذي سبق أن وصل لحمل أعلى قد لا يُصدر أي موجات (تأثير كايزر) ولا يمكن نفي وجوده بـ AE وحده.', 'Incorrect: dormant flaws or those below prior max load emit nothing (Kaiser effect) and remain invisible to passive AE.'),
  text('صحيح: يثبت الصمت عدم النشاط في نطاق الاختبار فقط؛ لتقييم الحجم يلزم تكامل مع UT أو PAUT.', 'Correct: acoustic silence proves low/no activity under current load only; active sizing requires UT/PAUT.'),
  text('خطأ: AE لا يرسل نبضات صوتية لقياس سماكة الجدار.', 'Incorrect: passive AE sensors do not pulse the wall to gauge thickness.'),
  text('خطأ: نسبة فيليسيتي تُقاس فقط عند ظهور انبعاثات متسارعة قبل بلوغ الحمل السابق.', 'Incorrect: a low Felicity Ratio requires active bursts resuming prior to peak historical load.'),
],
{
  experimentId: 'exp-ae-kaiser-felicity',
  topicFocus: 'kaiser_felicity',
  preset: { loadPct: 65, felicityRatio: 1.0 },
  mistakeLabel: { ar: 'غياب التحميل الكافي أو ضوضاء احتكاك تحجب نشاط العيوب الساكنة', en: 'Low load below Kaiser threshold leaves dormant defects silent' },
});

lesson('vt_geometry', 'conventional_ndt', text('VT: قياس هندسة الوصلة وقبولها', 'VT: weld geometry measurement & acceptance'), text('حوّل ملاحظة بصرية إلى قياس موثق وقرار قبول.', 'Turn a visual observation into a documented measurement and acceptance decision.'), text('الوحدات والقياس والفحص البصري', 'Units, measurement and visual testing'),
text('هندسة الوصلة (misalignment Hi-Lo، undercut depth، cap height، toe angle) تُقاس بأدوات معايرة (Cambridge gauge، Hi-Lo gauge). القياس يُسجّل بالوحدات والدقة والمرجع؛ قرار القبول يُتخذ وفق الكود (ASME/AWS/API) ونوع الخدمة.', 'Joint geometry (misalignment Hi-Lo, undercut depth, cap height, toe angle) is measured with calibrated gauges (Cambridge, Hi-Lo). Measurements are recorded with units, resolution and reference; acceptance follows the applicable code (ASME/AWS/API) and service type.'),
text('راجع الرسم وهوية الوصلة ومرحلة الفحص. نظف السطح، تحقق من الإضاءة والأداة، قِس في 3 مواضع على الأقل، سجّل القيم والوحدات ورقم الأداة ومرجع البند. قارن بالحد (limit) في الكود (مثلاً undercut ≤ 1mm for certain categories). افصل الملاحظة عن قرار القبول.', 'Review drawing, weld ID and inspection stage. Clean surface, verify lighting and gauge, measure at ≥3 locations, record values, units, gauge ID and clause reference. Compare to code limit (e.g., undercut ≤ 1 mm for certain categories). Separate observation from acceptance decision.'),
text('لا تطبق حدود كود على مشروع يستخدم كوداً آخر. لا تعمّم "مقبول" دون قياس. الوصول المحدود قد يستلزم منظاراً أو طريقة مكملة.', 'Do not apply one code’s limits to a project using another code. Do not generalise "acceptable" without measurement. Limited access may require a borescope or complementary method.'),
text('وصلة W-12: Hi-Lo = 0.8 mm (حد 1.0)، undercut = 0.5 mm (حد 1.0)، cap height = 2.0 mm (حد 3.0). قرار: مقبول وفق AWS D1.1 (مثال تعليمي).', 'Weld W-12: Hi-Lo = 0.8 mm (limit 1.0), undercut = 0.5 mm (limit 1.0), cap height = 2.0 mm (limit 3.0). Decision: acceptable per AWS D1.1 (educational example).'),
text('عند فحص لحام تراكبي/إفريزي أو تناكبي بصرياً، أي خطوة هندسية يجب توثيقها قبل إعلان قرار "مقبول/مرفوض" وفق الكود؟', 'During dimensional VT of a weld, which technical step must always be documented prior to declaring Accept/Reject per code?'),
[
  text('تصوير فني للوصلة دون مقياس أبعاد والاكتفاء بالخبرة النظرية', 'Taking unscaled surface photos without calibrated gauge readings'),
  text('القياس المباشر بمحدد معاير (Bridge Cam / Hi-Lo) وتوثيق القيمة والوحدة ورقم الأداة ومقارنتها ببند الكود التعاقدي', 'Calibrated measurement (Bridge Cam / Hi-Lo) recording numerical values, units, gauge ID, and governing code clause'),
  text('تطبيق حدود أبسط كود إنشائي متاح حتى لو نص العقد على خدمة دورية أشد', 'Applying the most lenient structural threshold regardless of contract cyclic service'),
  text('تأجيل الفحص البعدي لما بعد دهان السطح بالكامل بالإيبوكسي', 'Deferring weld geometry gauging until after thick epoxy priming'),
], 1,
text('الفصل المنهجي بين القياس الفعلي بالوحدات والأداة المعايرة وبين المقارنة ببند القبول التعاقدي يمنع الخلط بين الملاحظة البصرية والتحيز الشخصي.', 'Separating objective calibrated gauge measurement from contractual code-clause comparison eliminates subjective disposition errors.'),
['asnt', 'iaea'],
[
  text('خطأ: الصورة بلا مقياس مرجعي أو قياس ميكانيكي لا تحسم أعماق القضم وتفاوت Hi-Lo بالمليمتر.', 'Incorrect: unscaled photographs cannot reliably establish undercut depth or Hi-Lo misalignment in millimeters.'),
  text('صحيح: القيم الرقمية الموثقة بالأداة المعايرة وبند الكود الحقيقي هي أساس القرار التدقيقي.', 'Correct: recorded calibrated gauge values cross-referenced against the governing contract code clause make disposition auditable.'),
  text('خطأ: تختلف حدود القبول جذرياً بين الإستاتيكي والدوري (مثل قضم 1 mm مقابل 0.25 mm في AWS D1.1).', 'Incorrect: cyclic/dynamic limits tighten sharply (e.g., 0.25 mm vs 1.0 mm undercut in AWS D1.1).'),
  text('خطأ: طبقة الطلاء تطمس حواف اللحام وتمنع ملامسة محدّد القياس للمعدن.', 'Incorrect: epoxy topcoats bridge weld toes and falsify mechanical gauge measurements.'),
],
{
  experimentId: 'exp-vt-weld-geometry',
  topicFocus: 'hi_lo_undercut',
  preset: { undercutMm: 0.8, hiLoMm: 1.5 },
  mistakeLabel: { ar: 'تطبيق حدود كود ثابت على وصلة دورية بها قضم 0.8mm', en: 'Accepting 0.8 mm undercut on a cyclic weld where limit is 0.25 mm' },
});

