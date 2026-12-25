import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-vt',
    discipline: 'VT',
    colorTheme: {
      primary: 'text-cyan-400',
      gradient: 'from-[#07242d] via-[#0b3847] to-[#04151b]',
      border: 'border-cyan-500/40',
      badgeBg: 'bg-cyan-500/20',
      badgeText: 'text-cyan-300',
      accent: 'border-cyan-400'
    },
    titleAr: 'المرجع الأكاديمي في الفحص البصري والهندسي (VT)',
    titleEn: 'Academic Textbook of Visual & Optical Testing (VT)',
    subtitleAr: 'البصريات، حدّة الإبصار، أجهزة القياس الميكانيكية، والفحص عن بعد RVI',
    subtitleEn: 'Optics, Vision Acuity, Mechanical Weld Gauges, and Remote Visual Inspection (RVI)',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 6,
    applicableStandards: ['ASME Sec V Art 9', 'AWS B1.11', 'ISO 17637', 'API 570', 'AWS D1.1'],
    coverSummaryAr: 'المرجع التأسيسي الأول لجميع طرق الفحص غير الإتلافي: المبادئ الفيزيائية للضوء والبصريات، شروط الرؤية المباشرة (24 بوصة وزاوية 30°)، أدوات قياس اللحام، والفحص البصري عن بعد بالبوروسكوب والفيديوسكوب.',
    coverSummaryEn: 'Foundational textbook covering light and optical principles, direct visual parameters (24 in, 30° minimum angle), precision weld gauges, and Remote Visual Inspection (RVI) with borescopes.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: فيزياء الضوء وحدّة الإبصار',
        chapterTitleEn: 'Chapter 1: Optics & Human Vision Physics',
        pageTitleAr: 'متطلبات الإضاءة (Lux) واختبارات الرؤية Jaeger J1 وSnellen',
        pageTitleEn: 'Illumination Limits (1076 Lux) & Vision Acuity Tests',
        learningObjectivesAr: [
          'شرح أساسيات البصريات وحدّة الإبصار (Jaeger J1/J2) واختبار تمييز الألوان للمفتش البصري.',
          'التحقق من حدود شدة الإضاءة الدنيا (≥1076 lux للفحص الدقيق) وزاوية ومسافة النظر القياسية.',
          'تفسير العوامل البشرية والبيئية (الإرهاق، الوهج، الظلال) المؤثرة في موثوقية الكشف البصري.'
        ],
        learningObjectivesEn: [
          'Explain optical principles, near-vision acuity (Jaeger J1/J2), and color-perception checks.',
          'Verify minimum illumination (≥1076 lux), viewing angle (≥30°), and working distance (≤600 mm).',
          'Assess human factors such as fatigue, glare, and shadowing that degrade visual reliability.'
        ],
        contentAr: `يُعد الفحص البصري (Visual Testing - VT) الطريقة الأساسية والأولى في منظومة مراقبة الجودة الهندسية؛ حيث تسبق وترافق جميع طرق الفحص الأخرى.
المتطلبات الفيزيائية والمعيارية (ASME Section V Article 9):
1. شروط الفحص البصري المباشر (Direct Visual Examination):
   - مسافة الرؤية: يجب ألا تزيد المسافة بين عين المفتش والسطح المفحوص عن 24 بوصة (600 ملم تقريباً).
   - زاوية الرؤية: يجب ألا تقل زاوية خط النظر عن 30 درجة بالنسبة لمستوى السطح المفحوص لتفادي الانعكاسات المباشرة وضمان رؤية التضاريس.
2. شدة الإضاءة (Illumination):
   - الحد الأدنى لشدة الضوء على السطح المفحوص هو 100 foot-candles (ما يعادل 1076 Lux).
   - يتم التحقق من شدة الضوء باستخدام جهاز قياس الضوء (Calibrated Luxmeter) وتوثيقها في تقرير الفحص.
3. التأهيل البصري للمفتش (Vision Acuity):
   - حدة الرؤية القريبة: القدرة على قراءة حروف Jaeger J1 أو J2 على مسافة لا تقل عن 12 بوصة سنوياً.
   - تمييز الألوان: اختبار عمى الألوان (Ishihara Test) كل 3 سنوات للتمييز بين درجات التباين.`,
        contentEn: `Visual Testing (VT) is the primary NDT method, mandatory prior to any secondary method.
ASME Section V Article 9 parameters:
1. Direct Visual Constraints:
   - Eye-to-surface distance must not exceed 24 inches (600 mm).
   - Eye-to-plane angle must not be less than 30 degrees.
2. Illumination Level:
   - Minimum 100 foot-candles (1076 lux) on the inspection surface, verified via calibrated photometer.
3. Vision Qualification:
   - Near vision: Reading Jaeger J1 or J2 characters at 12 inches annually.
   - Color vision: Ishihara plate color discrimination verified triennially.`,
        keyPointsAr: [
          'الفحص البصري غير المباشر (Remote Visual Inspection - RVI) يُستخدم عندما يتعذر الوصول المباشر بالعين.',
          'شدة الإضاءة الضعيفة هي السبب الأول في إغفال الشروخ والعيوب السطحية الدقيقة.'
        ],
        keyPointsEn: [
          'Remote Visual Inspection (RVI) applies when physical access constraints prevent direct viewing.',
          'Substandard illumination is the leading cause of missed surface crack detections.'
        ],
        formula: {
          latex: 'E = \\frac{I}{d^2} \\cos \\theta \\quad [\\text{Lux}], \\quad 1\\text{ fc} = 10.76\\text{ Lux}',
          descriptionAr: 'قانون الإضاءة الساقطة E بدلالة شدة المصدر I والمسافة d وزاوية السقوط θ',
          descriptionEn: 'Illumination inverse square law E = (I / d²) * cos(theta)'
        },
        experimentId: 'exp-vt-optics-lab',
        experimentFocus: 'lighting_lux'
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: التجربة التفاعلية الحية',
        chapterTitleEn: 'Chapter 2: Interactive Virtual Laboratory',
        pageTitleAr: 'معمل محاكاة زاوية الرؤية وشدة الإضاءة في الفحص البصري',
        pageTitleEn: 'Visual Testing Angle & Illumination Compliance Virtual Lab',
        learningObjectivesAr: [
          'تشغيل المحاكاة التفاعلية لاختبار توافق زاوية الرؤية وشدة الإضاءة مع متطلبات ASME Sec V Art 9.',
          'مقارنة قدرة تمييز العيوب السطحية الدقيقة عند مستويات إضاءة وزوايا ميل مختلفة.',
          'توثيق نتائج التحقق قبل اعتماد الفحص البصري المباشر.'
        ],
        learningObjectivesEn: [
          'Use the interactive lab to check viewing-angle and illumination compliance per ASME Sec V Art 9.',
          'Compare surface flaw visibility across varying lighting intensities and incidence angles.',
          'Record verification checks prior to performing direct visual examination.'
        ],
        contentAr: `شغّل المعمل التفاعلي أدناه لتحديد مدى مطابقة ظروف الفحص البصري لكود ASME Sec V Art 9.
تحكم في مسافة عين المفتش، وزاوية الرؤية، وشدة الإضاءة باللوكس لمشاهدة التنبيه الفوري بالامتثال للمعايير أو مخالفة شروط التفتيش.`,
        contentEn: `Operate the interactive simulator below to evaluate ASME Sec V Art 9 visual compliance.
Adjust viewing distance, line-of-sight angle, and surface illumination lux to inspect real-time code compliance validation.`,
        experimentId: 'exp-vt-optics-lab',
        experimentFocus: 'optics_distance_angle'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: أدوات القياس الميكانيكية للحام',
        chapterTitleEn: 'Chapter 3: Mechanical Weld Inspection Gauges',
        pageTitleAr: 'محددات ومقاييس اللحام: Bridge Cam وHi-Lo وFillet Gauges',
        pageTitleEn: 'Precision Weld Gauges: Bridge Cam, Hi-Lo & Fillet Gauges',
        learningObjectivesAr: [
          'استخدام مقاييس اللحام الميكانيكية (Bridge Cam، Hi-Lo، Fillet Weld Gauge) لقياس الأبعاد الهندسية.',
          'قياس عمق الحز (Undercut)، ارتفاع التقوية (Reinforcement)، وعدم المحاذاة بدقة وقابلية تكرار.',
          'تمييز الفروق الهندسية بين طول الساق (Leg Length) والحلق الفعلي (Effective Throat) في اللحام الزاوي.'
        ],
        learningObjectivesEn: [
          'Use Bridge Cam, Hi-Lo, and fillet weld gauges to measure weld geometry accurately.',
          'Quantify undercut depth, reinforcement height, and internal/external misalignment repeatably.',
          'Distinguish fillet leg length from actual and effective throat dimensions.'
        ],
        contentAr: `تعتمد دقة الفحص البصري لوصلات اللحام على استخدام مقاييس ميكانيكية دقيقة ومعايرة:
1. مقياس كامبريدج / بريدج كام (Bridge Cam Gauge):
   - أداة متعددة الاستخدامات تقيس:
     * زاوية شطب الحافة (Bevel Angle 0° to 60°).
     * عدم المحاذاة أو التفاوت الخارجي (Misalignment / High-Low).
     * ارتفاع تقوية تاج اللحام (Weld Reinforcement Height).
     * عمق التقويض والتحزّز الحافي (Undercut Depth) عند حافة درز اللحام.
     * أبعاد ساق اللحام التراكبي (Fillet Weld Leg Length).
2. مقياس هاي-لو (Hi-Lo Gauge):
   - مقياس مخصص لفحص ومحاذاة الأنابيب قبل اللحام؛ يقيس التفاوت الداخلي بين جداري الأنبوبين (Internal Misalignment) وعرض فتحة الجذر (Root Gap).
3. مقياس زاوية لحام الزاوية (Fillet Weld Gauge):
   - طقم شرائح لقياس حجم ساق اللحام والتقعر (Concavity) أو التحدب (Convexity) في لحامات الزاوية.`,
        contentEn: `Mechanical weld inspection relies on precision calibrated gauges:
1. Cambridge / Bridge Cam Gauge: Measures bevel angle, excess weld reinforcement height, undercut depth, and fillet leg length.
2. Hi-Lo Pipe Gauge: Measures internal and external pipe wall misalignment and root opening gap.
3. Fillet Weld Gauges: Measures concave and convex fillet weld throat and leg dimensions.`,
        keyPointsAr: [
          'يجب معايرة مقاييس اللحام دورياً والتأكد من عدم تآكل حواف القياس الحادة.',
          'عمق التحزّز الحافي (Undercut) لا يجوز تقديره بالعين المجردة؛ بل يجب قياسه بالمقياس الإبري المعتمد.'
        ],
        keyPointsEn: [
          'Weld gauges must be verified periodically for zero-point accuracy and mechanical wear.',
          'Undercut depth must never be guessed visually; precision dial or needle gauges are required.'
        ],
        experimentId: 'exp-vt-weld-geometry',
        experimentFocus: 'hi_lo_undercut'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: الفحص البصري عن بعد (RVI)',
        chapterTitleEn: 'Chapter 4: Remote Visual Inspection (RVI)',
        pageTitleAr: 'البوروسكوب والفيديوسكوب وكاميرات الفحص الزاحفة في الأنابيب',
        pageTitleEn: 'Borescopes, Fiberscopes, Videoscopes & Pipe Crawlers',
        learningObjectivesAr: [
          'المقارنة بين أدوات الفحص البصري عن بُعد (Borescopes، Fiberscopes، Videoscopes، وCrawlers).',
          'اختيار أداة RVI المناسبة حسب قطر الفتحة وطول المسار وحالة البيئة الداخلية.',
          'تقييم دقة التصوير ونظام المعايرة المرجعية لقياس أبعاد العيب عن بُعد.'
        ],
        learningObjectivesEn: [
          'Compare rigid borescopes, fiberscopes, videoscopes, and pipe crawlers by inspection access.',
          'Select suitable RVI equipment based on entry diameter, reach, and internal environment.',
          'Evaluate image resolution and reference-scale calibration for remote flaw sizing.'
        ],
        contentAr: `يُطبق الفحص البصري عن بعد (RVI) عندما تكون المنطقة المراد فحصها داخلية أو محصورة أو خطرة على حياة الإنسان:
1. البوروسكوب الصلب (Rigid Borescope):
   - أنبوب معدني يحتوي على عدسات بصرية زجاجية متتالية وألياف ضوئية لنقل الإضاءة. يعطي أعلى درجات النقاء البصري والوضوح، ولكنه يتطلب مساراً مستقيماً تماماً.
2. الفايبرسكوب المرن (Flexible Fiberscope):
   - حزمة مرنة من الألياف البصرية الزجاجية المتماسكة (Coherent Fiber Bundle) لنقل الصورة، وحزمة ألياف غير متماسكة لنقل الضوء. يُمكّن من تجاوز الانحناءات داخل الأنابيب.
3. الفيديوسكوب الرقمي المتقدم (Digital Videoscope):
   - مسبار مزود بكاميرا مجهرية رقمية (CCD / CMOS Sensor) فائقة الدقة في مقدمة المسبار مع إضاءة LED مدمجة ونظام توجيه رباعي الاتجاهات (4-Way Articulation).
   - تقنية القياس ثلاثي الأبعاد (3D Stereo / Phase Measurement): تتيح قياس طول وعمق الشروخ والتآكل بدقة ميكرونية مباشرة من خلال شاشة الفيديوسكوب.`,
        contentEn: `RVI inspects confined or hazardous internal spaces:
1. Rigid Borescope: Relay lenses in a stainless tube provide maximum optical clarity for straight paths.
2. Flexible Fiberscope: Coherent fiber-optic bundles navigate tortuous bends.
3. Digital Videoscope: High-resolution distal CMOS/CCD sensor with 4-way articulation and 3D Phase Point cloud measurement to size flaw length and depth in real-time.`,
        keyPointsAr: [
          'تُستخدم تقنية RVI على نطاق واسع في فحص شفرات توربينات الغاز، وأنابيب الغلايات، والمفاعلات الكيميائية دون تفكيكها.',
          'القياس بالليزر المدمج في الفيديوسكوب يمنع الخطأ في تقدير حجم الأجسام الغريبة داخل المعدات.'
        ],
        keyPointsEn: [
          'RVI enables internal examination of gas turbine blades and chemical reactors without costly teardown.',
          'Integrated stereo/phase measurement prevents optical distortion errors in flaw sizing.'
        ]
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: مراحل الفحص البصري للحام',
        chapterTitleEn: 'Chapter 5: Three Stages of Weld Visual Inspection',
        pageTitleAr: 'الفحص البصري قبل وأثناء وبعد عملية اللحام',
        pageTitleEn: 'Visual Quality Control: Prior, During & Post Welding',
        learningObjectivesAr: [
          'تطبيق قائمة التحقق البصري في المراحل الثلاث: قبل اللحام، أثناء اللحام، وبعد اللحام.',
          'التحقق من تجهيز الوصلة ونظافتها ومواد اللحام والتسخين المسبق قبل بدء القوس.',
          'رصد التشوهات السطحية والتشققات الناتجة بعد التبريد ومطابقتها مع متطلبات WPS.'
        ],
        learningObjectivesEn: [
          'Execute structured visual inspection checklists prior to, during, and after welding.',
          'Verify joint fit-up, cleanliness, consumables, and preheat compliance before welding begins.',
          'Inspect completed welds for surface cracks, undercut, spatter, and WPS conformance.'
        ],
        contentAr: `الفحص البصري عملية مستمرة تبدأ قبل إشعال قوس اللحام وتنتهي بعد اكتمال الوصلة:
1. قبل اللحام (Prior to Welding):
   - مراجعة مواصفة إجراءات اللحام المعتمدة (WPS) وشهادة تأهيل اللحام (WPQ).
   - فحص تجهيز حواف الشطب (Bevel Angle)، ونظافة الأخدود من الصدأ والزيوت، وقياس فتحة الجذر (Root Opening) ومحاذاة الأنابيب.
   - التحقق من درجة حرارة التسخين المسبق (Preheat Temperature) بمؤشرات التمبيلتيك (Tempilstik).
2. أثناء اللحام (During Welding):
   - فحص تمريرة الجذر (Root Pass) للتأكد من اكتمال التغلغل وعدم وجود شروخ.
   - التأكد من إزالة الخبث وتنظيف كل تمريرة قبل وضع التمريرة التالية (Inter-pass Cleaning).
   - مراقبة درجة حرارة التمريرات البينية (Inter-pass Temperature).
3. بعد اكتمال اللحام (Post-Welding):
   - فحص عرض وارتفاع تاج اللحام، وتجانسه مع المعدن الأساسي.
   - فحص مناطق أقدام اللحام (Weld Toes) للتأكد من خلوها من التقويض (Undercut) والشقوق وتطاير الخبث (Spatter).`,
        contentEn: `Three-stage visual inspection protocol:
1. Prior to Welding: Verify WPS/PQR credentials, bevel geometry, root face/gap, fit-up alignment, and preheat temperature.
2. During Welding: Inspect root pass for full penetration, verify slag removal between passes, and monitor interpass temperature limits.
3. Post-Welding: Evaluate weld profile, reinforcement height, transition blend, undercut, spatter, and weld toe cracking.`,
        keyPointsAr: [
          'أكثر من 80% من عيوب اللحام يمكن تلافيها بالفحص البصري الدقيق قبل وأثناء اللحام.',
          'لا يجوز طلاء اللحام أو تطبيق أي مادة عازلة قبل اكتمال وتوثيق الفحص البصري النهائي.'
        ],
        keyPointsEn: [
          'Over 80% of welding defects are preventable through rigorous pre-weld visual fit-up verification.',
          'No paint or primer may be applied until the final post-weld visual inspection is signed off.'
        ]
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: معايير القبول والرفض',
        chapterTitleEn: 'Chapter 6: Acceptance & Rejection Codes',
        pageTitleAr: 'حدود القبول البصري في ASME B31.3 وAWS D1.1 وAPI 1104',
        pageTitleEn: 'Visual Acceptance Thresholds: ASME B31.3 & AWS D1.1',
        learningObjectivesAr: [
          'مقارنة حدود القبول البصرية للحامات الأنابيب والهياكل وفق ASME B31.3 وAWS D1.1.',
          'تطبيق حدود صفر-تساهل للشروخ السطحية وعدم الانصهار الظاهري مقابل سماحيات التقوية والحز.',
          'التأكد من مطابقة قرار القبول مع فئة الخدمة (عادية، دورية شديدة، أو إنشائية ديناميكية).'
        ],
        learningObjectivesEn: [
          'Compare visual acceptance limits across ASME B31.3 and AWS D1.1 weld classes.',
          'Apply zero-tolerance rules for surface cracks and visible lack of fusion vs. undercut allowances.',
          'Match acceptance criteria correctly to normal, severe cyclic, or cyclically loaded service.'
        ],
        contentAr: `يُستخدم الفحص البصري لتحديد شكل الدلالة وقياس أبعادها وتوثيقها، لكن قرار القبول لا يُستمد من قاعدة موحدة لكل الأكواد. يجب اختيار معيار القبول الصحيح بحسب كود الإنشاء وإصداره، نوع الوصلة، سماكة المادة، فئة الخدمة، اتجاه التحميل، وموقع الفحص. الشروخ تُعامل كدلالات عالية الخطورة وتُراجع وفق بند القبول المنطبق؛ أما حدود التقويض وتقوية اللحام ونقص الانصهار فتختلف بين ASME B31.3 وAWS D1.1 وAPI 1104 وبين فئات الخدمة. لا تستخدم الأرقام في ملخص تدريبي كبديل عن نص الكود الحالي ومواصفة المشروع.`,
        contentEn: `Visual examination identifies, measures and documents surface conditions, but acceptance cannot be reduced to one rule for every code. Select the correct criteria using the construction code and edition, joint type, material thickness, service category, loading condition and examination location. Cracks are high-concern indications and must be evaluated against the applicable acceptance clause. Limits for undercut, reinforcement and lack of fusion vary across ASME B31.3, AWS D1.1 and API 1104 and by service category. Do not use training-summary numbers in place of the current code text and project specification.`,
        keyPointsAr: [
          'زيادة ارتفاع تقوية اللحام عن الحد المسموح يُعتبر عيباً هندسياً مرفوضاً لأنه يمثل تركيزاً حاداً للإجهادات (Stress Concentration) — ويُقرأ الحد من جدول الكود والإصدار المنطبقين.',
          'قيود عدم المحاذاة الداخلية (Internal Misalignment) تُقرأ من جدول الكود والإصدار والخدمة؛ أي قيمة تدريبية (مثل 1.5 ملم) لا تُطبَّق قبل مطابقة نص الكود ومواصفة المشروع.'
        ],
        keyPointsEn: [
          'Excessive weld reinforcement is a rejectable stress raiser notch flaw; the allowable limit is read from the applicable code table and edition.',
          'Internal misalignment limits come from the code table, edition and service; any training value (e.g., 1.5 mm) is applied only after matching the code text and project specification.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: أفضل الممارسات الميدانية',
        chapterTitleEn: 'Chapter 7: Field Best Practices',
        pageTitleAr: 'إرشادات مفتشي إنسكو لتوثيق تقارير الفحص البصري',
        pageTitleEn: 'INSCO Best Practices: Documentation & Visual Verification',
        learningObjectivesAr: [
          'تطبيق معايير التوثيق البصري والصور الفوتوغرافية عالية الدقة مع مقياس أبعاد مرجعي.',
          'ربط كل ملاحظة بموقعها على الرسم التنفيذي ورقم اللحام واسم المفتش المؤهل.',
          'التحقق من معايرة مقاييس اللحام وأجهزة قياس الضوء (Lux Meter) قبل الاستخدام.'
        ],
        learningObjectivesEn: [
          'Capture defensible visual inspection photos including metric reference scales and orientation markers.',
          'Cross-reference every recorded indication to exact weld IDs, drawings, and inspector records.',
          'Verify calibration status of weld gauges and lux meters before initiating field inspections.'
        ],
        contentAr: `إرشادات خبراء إنسكو للتفتيش البصري الاحترافي:
1. استخدام مقاييس مرجعية بجوار العيوب: عند تصوير أي عيب أو شرخ بالفيديوسكوب أو الكاميرا، ضع مسطرة قياس معدنية معتمدة بجوار العيب لإثبات أبعاده الحقيقية في التقرير.
2. فحص الزوايا المخفية بالمرايا التلسكوبية: استخدم مرآة فحص تلسكوبية قابلة للإمالة لفحص الوجه الخلفي للأنابيب والمناطق صعبة الوصول.
3. تجنب الخداع البصري: لمعان المعدن المصقول والخدوش السطحية قد تبدو كالشقوق؛ استخدم عدسة مكبرة (10x Magnifier) مع إضاءة جانبية مائلة (Oblique Lighting) لإبراز الظلال وكشف التضاريس الحقيقية للانقطاع.`,
        contentEn: `INSCO visual field inspection guidelines:
1. Scaling Standards: Always photograph indications alongside a certified scale to record exact physical length in reports.
2. Articulated Inspection Mirrors: Inspect back-faces and blind root areas using tiltable telescopic inspection mirrors.
3. Optical Discrimination: Polished scratch marks mimic cracks; inspect using a 10x illuminated magnifier with oblique directional lighting to cast revealing shadows.`,
        keyPointsAr: [
          'الإضاءة المائلة (Oblique Lighting) تكشف الشروخ السطحية الدقيقة التي تخفيها الإضاءة الرأسية المباشرة.',
          'تقرير الفحص البصري يجب أن يتضمن رقم الكود، تاريخ الفحص، اسم اللحام، والأدوات المستخدمة وأرقام معايرتها.'
        ],
        keyPointsEn: [
          'Oblique grazing lighting casts shadows that accentuate minute surface fissures.',
          'Inspection reports must identify WPS number, welder ID, gauge serials, and calibration dates.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في الفحص البصري والهندسي',
        pageTitleEn: 'Visual Testing Review Examination',
        learningObjectivesAr: [
          'تقييم استيعاب متطلبات الإضاءة، أدوات القياس، الفحص عن بُعد، ومراحل اللحام الثلاث.',
          'تحليل سيناريوهات قبول ورفض بصرية مبنية على ASME B31.3 وAWS D1.1.',
          'تحديد نقاط التطوير المطلوبة لتعزيز دقة التقييم البصري والتوثيق.'
        ],
        learningObjectivesEn: [
          'Evaluate mastery of lighting rules, weld gauges, RVI systems, and 3-stage inspection.',
          'Analyze practical visual acceptance scenarios referenced to ASME B31.3 and AWS D1.1.',
          'Identify areas needing reinforcement before formal VT qualification assessments.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة للفحص البصري والهندسي (VT) ومصفوفة المعايرة:
1. حدود الظروف الهندسية وقياس اللحام:
   - شروط الفحص المباشر (ASME Sec V Art 9): مسافة عين <= 24 بوصة (600 mm)، زاوية نظر >= 30°، شدة إضاءة >= 100 fc (1076 Lux)، واختبار حدة رؤية Jaeger J1/J2 سنوياً.
   - المقارنة المعيارية للتحزّز الحافي (Undercut): ASME B31.3 العادي <= 1 mm أو t/4 (وقيمة 0 mm في الخدمة الدورية الشديدة)؛ AWS D1.1 الساكن <= 1 mm (و <= 0.25 mm للديناميكي المتعامد مع الشد).
2. مثال حسابي محلول للإضاءة والوحدة الهندسية لحام الزاوية:
   - مصباح بقوة I = 1500 شمعة (cd) على مسافة d = 0.8 m وبزاوية ميل θ = 30° يعطي إضاءة E = (1500 / 0.8²) × cos(30°) = 2343.75 × 0.866 ≈ 2030 Lux (تتجاوز 1076 Lux المطلوبة).
   - لحام زاوية متساوي الساقين leg = 10 mm يمتلك حلقاً نظرياً Theoretical Throat = 0.707 × 10 = 7.07 mm.
3. أبرز 3 أخطاء ميدانية:
   - استخدام إضاءة رأسية مباشرة تُنتج وهجاً على حافة درز اللحام بدلاً من الإضاءة الجانبية المائلة (Oblique Lighting).
   - قراءة Bridge Cam Gauge دون تصفير المقياس أو تثبيت قاعدته على المعدن الأساسي المستوي.
   - السماح بتمرير الطلاء الأولي قبل توقيع تقرير VT النهائي، ما يطمس الشروخ السطحية والتحزّز الحافي.`,
        contentEn: `Engineering Capstone Synthesis for Visual & Optical Testing (VT):
1. Compliance & Code Threshold Matrix:
   - Direct VT (ASME Sec V Art 9): Eye distance <= 24 in (600 mm), angle >= 30 deg, illumination >= 100 fc (1076 lux), annual Jaeger J1/J2 acuity + Ishihara color screening.
   - Undercut Comparison: ASME B31.3 Normal <= 1 mm or t/4 (0 mm in Severe Cyclic); AWS D1.1 Static <= 1 mm (and <= 0.25 mm in cyclically loaded tensile joints).
2. Worked Numerical Calculations (Illumination Law & Fillet Throat):
   - Lamp intensity I = 1500 cd at distance d = 0.8 m and incident angle theta = 30 deg yields E = (1500 / 0.8^2) * cos(30) = 2030 lux (>= 1076 lux compliant).
   - Equal-leg 10 mm fillet weld has theoretical throat = 0.707 * 10 = 7.07 mm.
3. Top 3 Field Pitfalls:
   - Aiming perpendicular flashlight beams that cause specular glare rather than oblique grazing shadows.
   - Misreading Cambridge/Bridge Cam gauges without zero-checking or seating the reference base flat on parent metal.
   - Applying shop primer before final post-weld VT clearance, concealing undercut and weld toe cracks.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: احفظ الأرقام الثلاثة في ASME Art 9 (24 بوصة، 30°، 1076 Lux) وعامل 0.707 لحساب حلق لحام الزاوية.',
          'التحقق من صلاحية WPS/WPQ وتجهيز الجذر قبل اللحام يمنع أكثر من 80% من عيوب التفتيش البعدي.'
        ],
        keyPointsEn: [
          'Exam recall: ASME Art 9 limits (24 in max, 30 deg min, 1076 lux min) and 0.707 * leg fillet throat conversion.',
          'Verifying fit-up, root gap, and Hi-Lo prior to welding prevents over 80% of downstream NDE rejections.'
        ],
        quizQuestion: {
          questionAr: 'ما هي الحدود القصوى للمسافة والحدود الدنيا للزاوية في الفحص البصري المباشر طبقاً لـ ASME Section V Article 9؟',
          questionEn: 'What are the distance and angle requirements for direct visual inspection under ASME Section V Article 9?',
          optionsAr: [
            'المسافة لا تزيد عن 24 بوصة (600 ملم) وزاوية الرؤية لا تقل عن 30 درجة مع السطح',
            'المسافة لا تزيد عن 48 بوصة وزاوية الرؤية لا تقل عن 45 درجة',
            'المسافة لا تزيد عن 10 أمتار والزاوية عمودية 90 درجة فقط',
            'أي مسافة وأي زاوية مقبولة طالما توفرت نظارات طبية'
          ],
          optionsEn: [
            'Distance not exceeding 24 inches (600 mm) and angle not less than 30 degrees to the surface',
            'Distance not exceeding 48 inches and angle not less than 45 degrees',
            'Distance up to 10 meters with perpendicular angle only',
            'Any distance and angle as long as corrective lenses are worn'
          ],
          correctIndex: 0,
          explanationAr: 'ينص كود ASME Section V Article 9 صراحة على ألا تزيد مسافة عين المفتش عن سطح القطعة عن 24 بوصة (نحو 610 ملم)، وألا تقل زاوية خط النظر عن 30 درجة بالنسبة لمستوى السطح المفحوص.',
          explanationEn: 'ASME Sec V Art 9 explicitly specifies that inspector eye distance shall not exceed 24 inches (600 mm) at an angle of not less than 30 degrees to the surface examined.'
        }
      }
    ]
  };

export default textbook;
