import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-intro',
    discipline: 'INTRO',
    colorTheme: {
      primary: 'text-purple-400',
      gradient: 'from-[#2c0e3d] via-[#41145a] to-[#170621]',
      border: 'border-purple-500/40',
      badgeBg: 'bg-purple-500/20',
      badgeText: 'text-purple-300',
      accent: 'border-purple-400'
    },
    titleAr: 'المرجع الأكاديمي في مدخل وفلسفة الاختبارات غير الإتلافية والمعايير العالمية',
    titleEn: 'Academic Textbook of NDT Scope, Philosophy & Global Standards',
    subtitleAr: 'منظومات التأهيل، الكودات العالمية، ميكانيكا الكسر، وتقييم الصلاحية للخدمة FFS',
    subtitleEn: 'Personnel Qualification, Global Codes, Fracture Mechanics & Fitness-for-Service',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 6,
    applicableStandards: ['ASNT SNT-TC-1A', 'ASNT CP-189', 'ISO 9712', 'ASME Sec V', 'API 579 FFS'],
    coverSummaryAr: 'المدخل الشامل لمهندسي وفاحصي NDT: الفلسفة الهندسية للاختبار والتقييم، الفرق المعياري بين NDT وNDI وNDE، منظومات التأهيل والشهادات الدولية (ASNT وISO 9712)، ومصفوفة اختيار طرق الفحص.',
    coverSummaryEn: 'Foundational textbook covering NDT/NDI/NDE philosophy, international qualification frameworks (ASNT SNT-TC-1A, CP-189, ISO 9712), fracture mechanics, and engineering method selection.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: فلسفة التقييم غير الإتلافي ومستوياته',
        chapterTitleEn: 'Chapter 1: Philosophy & Tiers of NDT',
        pageTitleAr: 'الفرق المعياري بين مستويات NDT وNDI وNDE',
        pageTitleEn: 'The Three Progressive Tiers: NDT, NDI & NDE',
        learningObjectivesAr: [
          'التمييز الدقيق بين الفحص غير الإتلافي (NDT) والكشف (NDI) والتقييم الهندسي الكمي (NDE).',
          'توضيح دور كل مستوى في دعم سلامة الأصول وتكلفة الصيانة عبر دورة حياة المعدة.',
          'بيان حدود المسؤولية المهنية لفرق الفحص والتصميم دون ادعاء اكتشاف كافة العيوب مطلقاً.'
        ],
        learningObjectivesEn: [
          'Distinguish NDT, NDI, and quantitative NDE across the asset-integrity lifecycle.',
          'Explain how each tier supports operational safety, reliability, and cost control.',
          'Recognize method boundaries and avoid absolute claims of detecting every possible flaw.'
        ],
        contentAr: `علم التقييم غير الإتلافي منظومة متكاملة لحماية الأرواح والمنشآت وتمديد العمر التشغيلي للأصول الصناعية دون إتلافها.
يتدرج هذا العلم في ثلاثة مستويات هندسية:
1. الاختبار غير الإتلافي (Nondestructive Testing - NDT):
   - تطبيق الطرق الفيزيائية (صوت، إشعاع، مغناطيسية) للحصول على استجابات وإشارات (Indications).
2. الفحص والتفتيش الهندسي (Nondestructive Inspection - NDI):
   - مقارنة الدلالات المسجلة بحدود القبول والرفض المحددة في الكود الحاكم لتقرير ما إذا كانت القطعة مقبولة (Accept) أو مرفوضة (Reject).
3. التقييم الهندسي الشامل والسلامة الهيكلية (Nondestructive Evaluation - NDE):
   - أعلى المستويات الهندسية؛ حيث يتم قياس أبعاد العيب المرفوض بدقة (العمق والارتفاع والطول ثلاثي الأبعاد) وتطبيق معادلات ميكانيكا الكسر (Fracture Mechanics) وتقييم الصلاحية للخدمة (Fitness-for-Service FFS طبقاً لـ API 579) لتحديد ما إذا كان المكون قادراً على مواصلة الخدمة بأمان أم يجب استبداله فوراً.`,
        contentEn: `Nondestructive engineering encompasses three progressive tiers:
1. NDT (Testing): Physical application of methods to produce raw signals and indications.
2. NDI (Inspection): Comparing recorded indications against code acceptance standards to render pass/fail decisions.
3. NDE (Evaluation): High-level structural integrity assessment; measuring 3D flaw dimensions and applying fracture mechanics (API 579 Fitness-For-Service) to evaluate remaining operating life.`,
        keyPointsAr: [
          'الانقطاع (Discontinuity): أي تغير أو تشوه في تجانس البنية المعدنية.',
          'الدلالة (Indication): استجابة فيزيائية مسجلة تتطلب فحصاً لمعرفة سببها.',
          'العيب (Defect): انقطاع يتجاوز حدود القبول المسموحة في الكود ويستوجب الرفض والإصلاح.'
        ],
        keyPointsEn: [
          'Discontinuity: Any interruption in typical metallurgical structure.',
          'Indication: A detected physical response requiring investigation.',
          'Defect: A discontinuity that violates code acceptance criteria, mandating rejection.'
        ]
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: مصفوفة اختيار طريقة الفحص المثلى',
        chapterTitleEn: 'Chapter 2: Method Selection Decision Matrix',
        pageTitleAr: 'المزايا والقيود الهندسية لكل طريقة فحص ومناطق تطبيقها',
        pageTitleEn: 'Engineering Capabilities & Boundaries of NDT Methods',
        learningObjectivesAr: [
          'استخدام مصفوفة اختيار طريقة الفحص لمطابقة نوع المادة وموضع العيب (سطحي أم داخلي) وهندسة الجزء.',
          'المقارنة بين الطرق الست التقليدية والطرق المتقدمة من حيث السرعة، الحساسية، والقيود الفيزيائية.',
          'تبرير اختيار طريقة مفردة أو مدمجة (Complementary Methods) لتعزيز احتمالية الكشف.'
        ],
        learningObjectivesEn: [
          'Apply a decision matrix matching material, flaw orientation/location, and geometry to NDT methods.',
          'Compare conventional and advanced methods by sensitivity, speed, access, and physical limits.',
          'Justify complementary method pairings when single-method coverage is insufficient.'
        ],
        contentAr: `لا توجد طريقة فحص واحدة قادرة على كشف كل العيوب في كل المواد؛ اختيار الطريقة يحكمه موقع العيب ونوع المادة:
1. الشروخ السطحية المفتوحة:
   - السوائل النافذة (PT) لجميع المواد غير المسامية.
   - الجسيمات المغناطيسية (MT) للمعادن الفيرومغناطيسية فقط (أسرع وأدق من PT في الصلب).
   - التيارات الدوامية (ET) للأسطح المدهونة ومواسير المبادلات غير المغناطيسية.
2. العيوب الحجمية الداخلية (Volumetric Flaws):
   - التصوير الإشعاعي (RT) للمسامية والخبث ونقص التغلغل مع سجل فيلم دائم.
3. العيوب المستوية الشديدة الخطورة (Planar Flaws):
   - الموجات فوق الصوتية (UT / PAUT / TOFD) للشروخ ونقص الانصهار مع تحديد دقيق للعمق.
4. طرق المسح التخصصي والتكميلي (IRT, LRUT/GWUT, PMI):
   - التصوير الحراري بالأشعة تحت الحمراء (IRT): يكشف فقدان البطانة الحرارية، النقاط الكهربائية الساخنة، ورطوبة CUI بقياس فرق درجات الحرارة وانبعاثية السطح (Emissivity).
   - الموجات الموجهة طويلة المدى (LRUT / GWUT): تفحص عشرات الأمتار من الأنابيب المعزولة من طوق إثارة واحد ببحث فقدان المقطع العرضي >= 5–9%.
   - التعرف الموجب على المواد (PMI via XRF / OES) وقياس الصلادة المحمول للتحقق من فئة السبيكة بعد التركيب أو المعالجة الحرارية.
مبدأ الطرق المكملة (Complementary Methods):
في المشاريع الإستراتيجية كالمحطات النووية والمنصات البحرية، يُلزم الكود بالدمج بين طريقتين مكملتين (مثل VT + MT للسطح مع PAUT + TOFD للحجم).`,
        contentEn: `No single method detects all flaws; selection depends on defect orientation and metallurgy:
- Surface flaws: PT for all non-porous media; MT for ferromagnetic steel; ET for coated surfaces.
- Internal volumetric voids (gas, slag): Radiography (RT) provides permanent archived film records.
- Hazardous planar cracks/fusion defects: Ultrasonic testing (UT / PAUT / TOFD) delivers precise 3D volumetric sizing.
- Specialty Screening & Verification Methods (IRT, LRUT/GWUT, PMI):
  * Infrared Thermography (IRT): Detects refractory breakdown, electrical hot spots, and trapped CUI moisture via emissivity-calibrated Delta-T mapping.
  * Long-Range Ultrasonic Testing (LRUT / Guided Wave UT): Screens tens of meters of insulated/buried piping from a single collar ring, flagging >= 5-9% cross-sectional wall loss.
  * Positive Material Identification (PMI via XRF/OES) & portable hardness (UCI/Leeb) verify alloy chemistry and PWHT tempering.
Complementary Methods: Critical nuclear and offshore assets mandate dual inspection (e.g. VT + MT for surfaces combined with PAUT + TOFD for volumetric inspection).`,
        keyPointsAr: [
          'تكلفة الفحص، وسهولة الوصول من جهة واحدة أو جهتين، ومخاطر السلامة الإشعاعية تحكم القرار النهائي.',
          'طريقة PAUT تحل محل التصوير الإشعاعي RT في العديد من المنشآت الحديثة لتفادي إخلاء الموقع ومخاطر الإشعاع.',
          'أسلوباً LRUT و IRT أداتا مسح سريع (Screening) تستلزمان التأكيد الموضعي بـ UT أو PAUT عند رصد شذوذ.'
        ],
        keyPointsEn: [
          'Access constraints, cost, and radiation safety govern final method selection.',
          'Phased Array UT is increasingly replacing film RT to eliminate evacuation and radiation hazards.',
          'LRUT and IRT act as high-coverage screening methods requiring targeted local UT/PAUT proving of flagged anomalies.'
        ]
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: منظومات التأهيل والشهادات الدولية',
        chapterTitleEn: 'Chapter 3: Personnel Qualification Frameworks',
        pageTitleAr: 'المقارنة بين منظومة صاحب العمل (ASNT) والمنظومة المركزية (ISO 9712)',
        pageTitleEn: 'Employer-Based (SNT-TC-1A) vs Central Certification (ISO 9712)',
        learningObjectivesAr: [
          'المقارنة بين منظومات التأهيل المبنية على صاحب العمل (SNT-TC-1A) والشهادات المركزية (ISO 9712).',
          'التمييز بين التأهيل (Qualification) والشهادة (Certification) والترخيص (Authorization).',
          'توضيح مسؤوليات المستويات I وII وIII في التنفيذ والتقييم واعتماد الإجراءات.'
        ],
        learningObjectivesEn: [
          'Contrast employer-based schemes (SNT-TC-1A) with central certification (ISO 9712).',
          'Differentiate qualification, certification, and employer authorization cleanly.',
          'Outline responsibilities of Levels I, II, and III for execution, evaluation, and procedure approval.'
        ],
        contentAr: `تعتمد مصداقية الفحوصات غير الإتلافية على كفاءة المفتشين المؤهلين. وتوجد منظومتان رئيسيتان على مستوى العالم:
1. منظومة صاحب العمل (Employer-Based System - ASNT SNT-TC-1A / CP-189):
   - تضع الشركة وثيقة ممارسة مكتوبة (Written Practice) تعتمدها إدارة الشركة ومفتش المستوى الثالث (Level III).
   - يتم تدريب واختبار الموظف ومنحه الشهادة باسم الشركة؛ وتنتهي صلاحية الشهادة عند مغادرة الموظف للشركة.
2. منظومة الاعتماد المركزي المستقلة (Central Certification - ISO 9712 / EN 473):
   - يتم تدريب المفتش واختباره في مركز اختبار وطني معتمد مستقلاً عن الشركة.
   - تمنح الشهادة باسم المفتش وتبقى سارية المفعول معه أينما انتقل طالما حافظ على تجديدها دورياً كل 5 سنوات.
المستويات الثلاثة للتأهيل:
- المستوى الأول (Level I): مؤهل لإعداد الأجهزة والمعايرة وإجراء الفحص تحت إشراف مباشر.
- المستوى الثاني (Level II): مؤهل لإعداد الأجهزة وإجراء الفحص وتفسير وتقييم النتائج وكتابة التقارير وتدريب المستوى الأول.
- المستوى الثالث (Level III): أعلى المستويات؛ مؤهل لتطوير الإجراءات الهندسية، واختيار الطرق، واعتماد المعايير وإجراء اختبارات تأهيل المفتشين.`,
        contentEn: `Two globally accredited qualification schemes:
1. Employer-Based (ASNT SNT-TC-1A / CP-189):
   - Governed by the employer's approved Written Practice.
   - Certification is issued by the employer and expires when leaving the company.
2. Central Independent Certification (ISO 9712 / EN 473):
   - Certified via independent accredited third-party national bodies.
   - Portable with the inspector globally across employers, renewed every 5 years.
Three Certification Tiers:
- Level I: Setup, calibrate, and perform tests under supervision; cannot evaluate pass/fail.
- Level II: Calibrate, inspect, interpret, evaluate results against code, and train Level I personnel.
- Level III: Develop and approve NDT procedures, select inspection techniques, and certify personnel.`,
        keyPointsAr: [
          'لا يجوز لمفتش المستوى الأول (Level I) توقيع تقارير القبول والرفض النهائية.',
          'مفتش المستوى الثاني (Level II) هو العمود الفقري المعتمد للتفتيش الهندسي الميداني.'
        ],
        keyPointsEn: [
          'Level I personnel are legally prohibited from signing final pass/fail code evaluation reports.',
          'Level II inspectors represent the core operational backbone of field engineering inspection.'
        ],
        experimentId: 'exp-safety-qualification-lab',
        experimentFocus: 'qual'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: ميكانيكا الكسر والتقييم للخدمة (FFS)',
        chapterTitleEn: 'Chapter 4: Fracture Mechanics & Fitness-For-Service',
        pageTitleAr: 'معادلات جريفيث، شدة الإجهاد K_I، ومواصفة API 579',
        pageTitleEn: 'Griffith Theory, Stress Intensity K_IC & API 579 Engineering',
        learningObjectivesAr: [
          'شرح أساسيات ميكانيكا الكسر (نظرية Griffith ومعامل شدة الإجهاد K_IC) وعلاقتها بحجم العيب الحرج.',
          'توضيح الهدف من تقييم الصلاحية للخدمة (API 579-1 FFS) كبديل هندسي مدروس للإصلاح الفوري.',
          'ربط دقة تحديد مقاس العيب بواسطة NDE بمدخلات الأمان في حسابات العمر المتبقي.'
        ],
        learningObjectivesEn: [
          'Explain Griffith fracture theory and stress intensity (K_IC) relative to critical flaw size.',
          'Outline how API 579-1 FFS evaluates flawed equipment as an engineering alternative to immediate repair.',
          'Connect quantitative NDE sizing accuracy directly to safe remaining-life inputs.'
        ],
        contentAr: `تشرح ميكانيكا الكسر كيف يؤثر وجود شق على تركيز الإجهاد واحتمال نموه. معامل شدة الإجهاد K_I ومتانة الكسر K_IC مفهومان أساسيان، لكن المقارنة بينهما لا تكفي وحدها لإصدار قرار تشغيل؛ إذ تتطلب شروط صلاحية النموذج وبيانات المادة والأحمال والهندسة والإجهادات المتبقية. التقييم الكمي للمعدة المتضررة يُنفذ ضمن منهج Fitness-for-Service المعتمد.`,
        contentEn: `Fracture mechanics explains how a crack changes local stress and may grow. Stress intensity K_I and fracture toughness K_IC are foundational concepts, but comparing them alone is not an operating decision. Model validity, material data, loads, geometry and residual stresses must be addressed. Quantitative assessment of damaged equipment belongs in the governing Fitness-for-Service methodology.`,
        relatedReferences: [{ bookId: 'book-api-integrity', pageNumber: 5, labelAr: 'التقييم التفصيلي للصلاحية للخدمة FFS', labelEn: 'Detailed Fitness-for-Service assessment' }],
        keyPointsAr: [
          'K_I يتأثر بحجم الشق وشكله واتجاهه والإجهاد والهندسة، وليس بطول الشق وحده.',
          'K_IC قيمة متانة كسر تتطلب تحقق شروط صلاحية الاختبار والنموذج.'
        ],
        keyPointsEn: [
          'K_I depends on crack size, shape, orientation, applied stress and geometry—not crack length alone.',
          'K_IC has test and model validity requirements.'
        ],
        formula: {
          latex: 'K_I = Y \\cdot \\sigma \\sqrt{\\pi a} \\le K_{IC}',
          descriptionAr: 'معامل شدة الإجهاد K_I ومقارنته بمتانة الكسر الحرجة للمادة K_IC',
          descriptionEn: 'Stress intensity factor equation K_I <= K_IC'
        },
        experimentId: 'exp-rbi-ffs-lab',
        experimentFocus: 'rbi_matrix'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: منظومة الكودات والمواصفات الدولية',
        chapterTitleEn: 'Chapter 5: International Engineering Codes',
        pageTitleAr: 'خارطة الكودات العالمية: ASME وAPI وAWS وASTM وISO',
        pageTitleEn: 'Global Standards Roadmap: ASME, API, AWS, ASTM & ISO',
        learningObjectivesAr: [
          'رسم خريطة العلاقة بين أكواد التصنيع (ASME VIII / B31.3 / AWS) وأكواد الفحص (ASME V / ASTM) والخدمة (API).',
          'التمييز بين المتطلبات الإلزامية للكود (Mandatory) والممارسات الموصى بها (Recommended Practice).',
          'التحقق من ضرورة مراجعة أحدث إصدار من الكود ومواصفة المشروع قبل التطبيق الميداني.'
        ],
        learningObjectivesEn: [
          'Map relationships among construction (ASME VIII/B31.3/AWS), testing (ASME V/ASTM), and service (API) codes.',
          'Distinguish mandatory code requirements from recommended practices and standards.',
          'Confirm the active code edition and contract specifications before executing field work.'
        ],
        contentAr: `تخضع أعمال التفتيش غير الإتلافي لمنظومة كودات إلزامية وقانونية دولية:
1. كود الجمعية الأمريكية للمهندسين الميكانيكيين (ASME Boiler & Pressure Vessel Code):
   - ASME Section V: الكود المرجعي العام لجميع طرق NDT (إجراءات ومعدات ومعايرة).
   - ASME Section VIII: أوعية الضغط الصناعية ومعايير القبول والرفض الإلزامية.
   - ASME B31.1 & B31.3: أنابيب محطات الطاقة وأنابيب المصافي والمصانع البتروكيماوية.
   - ASME Section IX: تأهيل لحامي ومواصفات إجراءات اللحام (WPS / PQR).
2. كود معهد البترول الأمريكي (API):
   - API 1104: خطوط أنابيب النفط والغاز العابرة للحدود (Cross-country Pipelines).
   - API 510: فحص وصيانة أوعية الضغط أثناء الخدمة.
   - API 570: فحص خطوط الأنابيب أثناء الخدمة.
   - API 653: فحص وصيانة خزانات التخزين الكبرى فوق الأرض (Aboveground Storage Tanks).
3. كود جمعية اللحام الأمريكية (AWS):
   - AWS D1.1: كود اللحام الإنشائي للهياكل الصلبة والجسور والمباني.`,
        contentEn: `Hierarchy of governing international codes:
1. ASME Boiler & Pressure Vessel Code:
   - Section V: Universal NDT procedures, equipment, and calibration protocols.
   - Section VIII Div 1 & 2: Pressure vessel fabrication and acceptance standards.
   - B31.3: Process Piping; B31.1: Power Piping.
   - Section IX: Welding and Brazing Procedure (WPS/PQR) qualifications.
2. American Petroleum Institute (API):
   - API 1104: Cross-country pipelines.
   - API 510: In-service pressure vessel inspection.
   - API 570: In-service piping inspection.
   - API 653: Aboveground storage tank inspection.
3. American Welding Society (AWS):
   - AWS D1.1: Structural Welding Code - Steel.`,
        keyPointsAr: [
          'كود ASME Section V يحدد "كيف تفحص" (How to inspect)، بينما كود الإنشاء (ASME Sec VIII أو B31.3) يحدد "حدود القبول والرفض" (Accept/Reject limits).',
          'لا يجوز إجراء أي فحص NDT دون وجود إجراء هندسي معتمد (Approved NDT Procedure) مبني على كود الإنشاء المطلوب.'
        ],
        keyPointsEn: [
          'ASME Section V details "how to inspect", while construction codes (Sec VIII, B31.3) dictate "acceptance criteria".',
          'No NDT examination is legally valid without a written, approved procedure compliant with project specifications.'
        ]
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: أفضل الممارسات الميدانية',
        chapterTitleEn: 'Chapter 6: Field Best Practices',
        pageTitleAr: 'إرشادات إنسكو لمراجعة واعتماد إجراءات التفتيش المكتوبة',
        pageTitleEn: 'INSCO Best Practices: Writing & Auditing Written Procedures',
        learningObjectivesAr: [
          'تحديد العناصر الأساسية لإجراء فحص مكتوب قابل للتدقيق (النطاق، المرجع، الأجهزة، المعايرة، القبول).',
          'تقييم جودة تقارير الفحص من حيث قابلية التتبع، وضوح النتائج، وخلوها من الغموض.',
          'تطبيق مبادئ أخلاقيات المهنة وموضوعية القرار الفني عند وجود ضغط إنتاجي.'
        ],
        learningObjectivesEn: [
          'Identify required elements of an auditable written NDT procedure (scope, calibration, scan, acceptance).',
          'Audit inspection reports for traceability, unambiguous dispositions, and proper sign-off.',
          'Uphold engineering ethics and technical independence under schedule or commercial pressure.'
        ],
        contentAr: `إرشادات خبراء إنسكو لاعتماد الإجراءات الفنية المكتوبة (Written NDT Procedures):
1. المتغيرات الجوهرية (Essential Variables):
   - يجب أن يحدد الإجراء جميع المتغيرات الجوهرية التي يؤثر أي تعديل فيها على نتائج الفحص (مثل نوع الجهاز، نوع المحول، زاوية الفحص، عائلة السوائل النافذة، مسافة المصدر الإشعاعي، أو جهد التشغيل).
   - أي تغيير في متغير جوهري يتطلب إعادة تأهيل الإجراء المكتوب واعتماده مجدداً من مفتش المستوى الثالث (Level III).
2. توثيق السجلات والتقارير:
   - يجب أن يتضمن تقرير الفحص المعتمد: رقم الإجراء المكتوب، ورقم الكود وتاريخ إصداره، وأرقام المعايرة التسلسلية للأجهزة، وسماكة القطعة ومادتها، ورسم تخطيطي يوضح موقع العيوب بالنسبة لنقطة الصفر المرجعية (Datum Point).`,
        contentEn: `INSCO procedural guidelines:
1. Essential Variables: Procedures must identify essential variables (probe frequency, angle, penetrant family, source focal distance). Any change in an essential variable mandates procedure requalification by a Level III.
2. Reporting Traceability: Reports must log procedure revision, code edition, equipment serials, calibration expiry, part thickness, and exact flaw coordinate sketches relative to reference datums.`,
        keyPointsAr: [
          'اعتماد إجراء التفتيش المكتوب من قبل المستوى الثالث (Level III) هو شرط قانوني في جميع مشاريع إنسكو.',
          'التقارير الهندسية غير مكتملة البيانات تفقد قيمتها القانونية في نزاعات التحكيم والتأمين.'
        ],
        keyPointsEn: [
          'Level III written approval of inspection procedures is a statutory contractual requirement.',
          'Incomplete inspection reports are legally void in industrial arbitration and insurance claims.'
        ],
        experimentId: 'exp-qaqc-itp-lab',
        experimentFocus: 'itp_gates'
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: مستقبل NDT والتحول الرقمي',
        chapterTitleEn: 'Chapter 7: Future of NDT & Digital Transformation',
        pageTitleAr: 'التوأم الرقمي، التصوير الرقمي، والذكاء الاصطناعي في تفسير الإشارات',
        pageTitleEn: 'Digital Twins, Computed Radiography & AI Flaw Recognition',
        learningObjectivesAr: [
          'شرح دور التحول الرقمي (التوائم الرقمية، CR/DR، والذكاء الاصطناعي) في دعم موثوقية الفحص.',
          'تقييم مزايا وتحديات الأتمتة وتحليل البيانات الآلي مقارنة بالتحقق البشري المؤهل.',
          'بيان متطلبات حوكمة البيانات والأرشفة الرقمية في منصات التفتيش الحديثة.'
        ],
        learningObjectivesEn: [
          'Explain how digital twins, CR/DR, and machine learning augment modern inspection workflows.',
          'Evaluate benefits and validation limits of automated flaw detection alongside human review.',
          'Recognize data-integrity, traceability, and archival governance requirements for digital NDT.'
        ],
        contentAr: `يشهد قطاع التقييم غير الإتلافي ثورة تقنية متسارعة (NDT 4.0):
1. التصوير الإشعاعي الرقمي (Digital & Computed Radiography - DR / CR):
   - الاستغناء التام عن الأفلام الحساسة والمواد الكيميائية في التحميض؛ واستخدام لواقط رقمية مسطحة (Flat Panel Detectors - DDA) تنقل الصورة الإشعاعية بجودة فائقة في ثوانٍ معدودة.
2. مصفوفات الموجات الطورية المتقدمة (Full Matrix Capture - FMC / TFM):
   - تسجيل إشارات جميع عناصر المصفوفة بشكل مستقل وتجميعها حاسوبياً بتقنية تركيز المصفوفة الإجمالي (TFM) لرسم صور ثلاثية الأبعاد بدقة واقعية تفوق أي مسح تقليدي.
3. الذكاء الاصطناعي وتحليل الإشارات (AI-Assisted Defect Sizing):
   - خوارزميات رؤية حاسوبية مدربة على ملايين الصور الإشعاعية وإشارات A-Scan لمساعدة المفتش على اكتشاف الشروخ الدقيقة وتصنيفها فورياً وتقليل الخطأ البشري.
4. التوأم الرقمي (Digital Twin):
   - ربط بيانات الفحص الحقيقية بنموذج ثلاثي الأبعاد للمنشأة لمتابعة معدلات التآكل وتوقع مواعيد الصيانة التنبؤية بدقة متناهية.`,
        contentEn: `The NDT 4.0 technological evolution:
1. Computed & Digital Radiography (CR / DR): Replaces wet chemicals with digital flat panel detectors (DDA), rendering real-time high-contrast radiographs in seconds.
2. Full Matrix Capture / Total Focusing Method (FMC / TFM): Captures all element signals independently to synthesize ultra-high resolution 3D volumetric images.
3. AI-Assisted Defect Recognition: Machine learning algorithms cross-check millions of A-Scans and radiographs to automate crack detection and eliminate human fatigue error.
4. Digital Twins: Integrates live field NDT data directly into 3D CAD facility models to project asset degradation predictive models.`,
        keyPointsAr: [
          'التقنيات الرقمية تقلل زمن الفحص بمقدار 70% وتوفر أرشيفاً إلكترونياً آمناً لا يتلف بمرور السنين.',
          'الذكاء الاصطناعي أداة مساعدة للمفتش لرفع الدقة، ولكن المسؤولية القانونية تظل على عاتق المفتش البشري المعتمد.'
        ],
        keyPointsEn: [
          'Digital NDT shortens turnaround by ~70% and enables cloud archiving.',
          'AI empowers inspectors with instant assist analytics, while legal liability remains with certified human Level II/III inspectors.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في فلسفة NDT والمعايير العالمية',
        pageTitleEn: 'NDT Philosophy & Global Standards Review Exam',
        learningObjectivesAr: [
          'تقييم استيعاب فلسفة NDT، مصفوفة اختيار الطرق، منظومات التأهيل، والأكواد الدولية.',
          'تحليل حالات مهنية تجمع بين معايير القبول وأساسيات ميكانيكا الكسر وأخلاقيات التفتيش.',
          'تحديد المسار التخصصي الأنسب للدراسة المتقدمة وفق أهداف المتدرب.'
        ],
        learningObjectivesEn: [
          'Assess mastery of NDT tiers, method selection, qualification schemes, and code hierarchy.',
          'Analyze integrated engineering scenarios spanning FFS, standards, and inspection ethics.',
          'Identify priority tracks for deeper method-specific study.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لفلسفة التقييم غير الإتلافي ومنظومات المعايير الدولية:
1. مصفوفة المقارنة والتفريق المعياري:
   - التدرج الهندسي: NDT (رصد الإشارة) ← NDI (حكم قبول/رفض وفق الكود) ← NDE / FFS (التقييم الحجمي وميكانيكا الكسر وفق API 579).
   - منظومات التأهيل: SNT-TC-1A (شهادة صاحب العمل عبر الممارسة المكتوبة Written Practice) مقابل ISO 9712 (شهادة مركزية مستقلة قابلة للنقل تجدد كل 5 سنوات).
   - الكود الحاكم: ASME Sec V يشرح كيفية الفحص والمعايرة، بينما ASME VIII / B31.3 / API 1104 / AWS D1.1 يحدد حدود القبول.
2. مثال حسابي محلول لميكانيكا الكسر (LEFM):
   - شرخ سطحي عمقه a = 6 mm (معامل شكل Y = 1.12) تحت إجهاد شد اسمي σ = 180 MPa في صلب متانته الحرجة K_IC = 45 MPa·√m:
     K_I = 1.12 × 180 × sqrt(π × 0.006) = 201.6 × 0.1373 = 27.68 MPa·√m < K_IC (مستقر حالياً لكن يلزمه مراقبة أو إصلاح).
3. أبرز 3 أخطاء ميدانية:
   - سماح المستوى الأول (Level I) بتوقيع تقارير القبول النهائي دون مراجعة المستوى الثاني.
   - تطبيق إجراء فحص دون مراجعة المتغيرات الجوهرية (Essential Variables) لإصدار الكود المتعاقد عليه.
   - الخلط بين طرق المسح السريع (LRUT / IRT) والقياس الدقيق للسمك أو العمق دون تحقق تكميلي.`,
        contentEn: `Engineering Capstone Synthesis for NDT Scope, Philosophy & Standards:
1. Standards, Roles & Tiers Comparison Matrix:
   - Progression: NDT (signal acquisition) -> NDI (code pass/fail ruling) -> NDE/FFS (3D flaw sizing + API 579 fracture mechanics).
   - Qualification: ASNT SNT-TC-1A (employer-based Written Practice, non-portable) vs ISO 9712 (independent 3rd-party portable certification, 5-year renewal).
   - Code Separation: ASME Sec V governs HOW to test; Sec VIII / B31.3 / API 1104 / AWS D1.1 govern ACCEPTANCE criteria.
2. Worked Numerical Calculation (LEFM Stress Intensity K_I):
   - Given surface crack depth a = 6 mm (0.006 m), shape factor Y = 1.12, tensile stress sigma = 180 MPa, critical K_IC = 45 MPa*sqrt(m):
     K_I = 1.12 * 180 * sqrt(pi * 0.006) = 27.68 MPa*sqrt(m) < 45 MPa*sqrt(m) (stable; triggers FFS/monitoring plan).
3. Top 3 Field Pitfalls:
   - Allowing Level I technicians to sign final NDI pass/fail acceptance dispositions.
   - Using outdated code editions or altering essential procedure variables without Level III approval.
   - Relying on LRUT or IRT screening signatures without local UT/PAUT verification.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: تذكّر دائماً أن الانقطاع (Discontinuity) يصبح عيباً (Defect) فقط عند تجاوزه حدود الكود المعمول به.',
          'أداة الاختيار الهندسي تبدأ بسؤال: هل العيب سطحي أم داخلي؟ مسطّح أم حجمي؟ والمادة مغناطيسية أم لا؟'
        ],
        keyPointsEn: [
          'Exam foundation: a discontinuity becomes a rejectable defect only when it violates the governing construction code.',
          'Always verify code edition, Level II sign-off authority, and complementary NDT method pairing.'
        ],
        quizQuestion: {
          questionAr: 'ما هو الفارق الأساسي بين منظومة تأهيل المفتشين ASNT SNT-TC-1A ومنظومة ISO 9712 الدولية؟',
          questionEn: 'What is the governing distinction between ASNT SNT-TC-1A and ISO 9712 qualification frameworks?',
          optionsAr: [
            'منظومة SNT-TC-1A تعتمد على الشركة وصاحب العمل (Employer-based)، بينما ISO 9712 تعتمد على جهة وطنية مركزية مستقلة (Central certification)',
            'منظومة SNT-TC-1A مخصصة للفضاء فقط بينما ISO 9712 مخصصة للأخشاب',
            'منظومة ISO 9712 لا تتطلب أي امتحانات',
            'لا يوجد أي فرق وهما شهادة واحدة صادرة من نفس الجهة'
          ],
          optionsEn: [
            'SNT-TC-1A is employer-based under a company Written Practice, while ISO 9712 is an independent central certification',
            'SNT-TC-1A is for aerospace only while ISO 9712 is for wood products',
            'ISO 9712 requires no examinations',
            'There is no distinction, both are identical documents'
          ],
          correctIndex: 0,
          explanationAr: 'في منظومة ASNT SNT-TC-1A، تضع الشركة ممارستها المكتوبة ويمنح صاحب العمل الشهادة لموظفيه وتنتهي بمغادرتهم للشركة، بينما في ISO 9712 تمنح الشهادة من هيئة وطنية مركزية مستقلة وتبقى سارية المفعول مع المفتش أينما عمل.',
          explanationEn: 'Under SNT-TC-1A, the employer administers qualification via an internal Written Practice; ISO 9712 is centrally certified by an independent accredited body and remains portable with the individual.'
        }
      }
    ]
  };

export default textbook;
