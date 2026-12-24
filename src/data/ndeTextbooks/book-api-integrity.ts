import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-api-integrity',
    discipline: 'API_INTEGRITY',
    colorTheme: {
      primary: 'text-rose-400',
      gradient: 'from-[#330d19] via-[#4a1223] to-[#1d070e]',
      border: 'border-rose-500/40',
      badgeBg: 'bg-rose-500/20',
      badgeText: 'text-rose-300',
      accent: 'border-rose-400'
    },
    titleAr: 'المرجع الهندسي في سلامة المعدات وأكواد API 510/570/653 و FFS',
    titleEn: 'API 510/570/653 Integrity, Damage Mechanisms & Fitness-For-Service',
    subtitleAr: 'حسابات السماكة الدنيا، العمر المتبقي، آليات التلف API 571، والتفتيش المبني على المخاطر RBI',
    subtitleEn: 'Minimum Wall Thickness, Remaining Life, API 571 Damage Mechanisms, RBI & API 579 FFS',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 7,
    applicableStandards: ['API 510', 'API 570', 'API 653', 'API RP 571', 'API RP 580', 'API 579-1'],
    coverSummaryAr: 'مرجع تطبيقي شامل لمفتشي API يغطي حسابات السماكة الدنيا t_min والعمر المتبقي، إدارة نقاط مراقبة السماكة CMLs، تشخيص آليات التآكل تحت العزل والتشقق الحراري API 571، وفحوصات الخزانات API 653 وتقييم الصلاحية للخدمة API 579.',
    coverSummaryEn: 'Applied integrity reference covering API 510/570 t_min and remaining-life calculations, CML statistical management, API 571 CUI/SCC/HTHA diagnostics, API 653 tank bottom MFL & settlement, API 580 RBI, and API 579 FFS.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: أساسيات API 510 و API 570',
        chapterTitleEn: 'Chapter 1: API 510 & API 570 Wall Calculations',
        pageTitleAr: 'حساب السماكة الدنيا t_min والعمر المتبقي وفترة الفحص',
        pageTitleEn: 'Minimum Required Thickness (t_min) & Remaining Life Governance',
        learningObjectivesAr: [
          'حساب أقل سمك مطلوب (t_min) لأوعية الضغط والأنابيب وفق معادلات API 510 وAPI 570.',
          'تقدير معدل التآكل طويل وقصير الأجل وحساب العمر المتبقي (Remaining Life) وتحديد موعد الفحص القادم.',
          'التحقق من حدود هامش التآكل (CA) وإضافة بدل عدم اليقين عند الحاجة.'
        ],
        learningObjectivesEn: [
          'Calculate minimum required wall thickness (t_min) for pressure equipment per API 510 / API 570.',
          'Compute short-term vs. long-term corrosion rates, remaining life, and maximum inspection intervals.',
          'Verify corrosion allowance accounting and thickness-measurement uncertainty.'
        ],
        contentAr: `يرتكز عمل مفتش أوعية الضغط (API 510) وأنابيب العمليات (API 570) على التحقق الكمي من أن السماكة الفعلية المقاسة لا تزال أعلى من الحد الإنشائي الأدنى الآمن t_min مضافاً إليه هامش التآكل حتى الفحص القادم.
1. تحسب السماكة الدنيا المقررة للأسطوانة الداخلية وفق معادلة الضغط والتصميم ASME VIII / B31.3 بناءً على الضغط التصميمي P ونصف القطر الداخلي R وإجهاد السماح S وكفاءة اللحام E.
2. يُحسب معدل التآكل طويل الأمد (LTCR) بقسمة الفارق بين السماكة الأولية والسماكة الحالية على عدد السنوات، بينما يُستخدم معدل التآكل قصير الأمد (STCR) عند تغير ظروف التشغيل لكشف أي تسارع مفاجئ.
3. العمر المتبقي = (السماكة الحالية − t_min) / معدل التآكل الأعلى (LTCR أو STCR)، ويُحدد موعد الفحص القادم على ألا يتجاوز نصف العمر المتبقي (Half-Life Rule) أو الحد الأقصى الذي ينص عليه الكود.`,
        contentEn: `API 510 (Pressure Vessels) and API 570 (Process Piping) governance relies on verifying that measured thickness exceeds code-required minimum wall (t_min) throughout the next operating interval.
1. Pressure-design minimum wall t_min is derived from design pressure P, inside radius R, allowable stress S at design temperature, and weld joint efficiency E.
2. Long-Term Corrosion Rate (LTCR) spans baseline to latest inspection; Short-Term Corrosion Rate (STCR) captures the most recent interval to catch accelerating damage.
3. Remaining Life = (t_actual - t_min) / CR_governing. Maximum ultrasonic thickness inspection interval is capped at Half Remaining Life or code statutory maximum (e.g., 10 years for vessels).`,
        keyPointsAr: [
          'يؤخذ المعدل الأكبر بين LTCR و STCR كقيمة حاكمة لحساب العمر المتبقي الحذر.',
          'عند بلوغ نصف العمر المتبقي يجب إعادة الفحص الدوري أو تقييم التمديد الهندسي.'
        ],
        keyPointsEn: [
          'Always apply the higher of LTCR or STCR unless service conditions have provably stabilized.',
          'Maximum UT thickness inspection interval cannot exceed half of the calculated remaining life.'
        ],
        formula: {
          latex: 'RL = \\frac{t_{actual} - t_{min}}{CR_{max}}',
          descriptionAr: 'معادلة العمر المتبقي Remaining Life بدلالة السماكة الفعلية والحد الأدنى ومعدل التآكل',
          descriptionEn: 'Remaining life equation using actual thickness, code t_min, and governing corrosion rate'
        },
        experimentId: 'exp-corrosion-remaining-life',
        experimentFocus: 'remaining_life'
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: إدارة نقاط قياس السماكة (CMLs)',
        chapterTitleEn: 'Chapter 2: Condition Monitoring Locations (CML)',
        pageTitleAr: 'استراتيجيات اختيار CMLs ومعالجة التآكل الموضعي',
        pageTitleEn: 'CML Placement Strategy & Localized Pitting Evaluation',
        learningObjectivesAr: [
          'تخطيط توزيع نقاط مراقبة الحالة (CMLs) في مناطق التآكل والتعرية وتغير الاتجاه الحرجة.',
          'تقييم التآكل الموضعي والنقر (Pitting) مقارنة بالسماكة المتوسطة للجدار.',
          'إدارة سجلات CML التاريخية لضمان اتساق القياسات عبر الدورات الزمنية.'
        ],
        learningObjectivesEn: [
          'Place Condition Monitoring Locations (CMLs) strategically across high-risk corrosion circuits.',
          'Evaluate localized pitting and minimum measured thickness vs. average circuit thickness.',
          'Maintain consistent CML tagging and historical trending across inspection cycles.'
        ],
        contentAr: `مواقع مراقبة السماكة (Condition Monitoring Locations - CMLs / TMLs) هي النقاط الثابتة المرجعية التي تتيح تتبع الفاقد المعدني عبر السنوات بدقة متسقة دون انحراف موضعي.
1. تتركز CMLs في المناطق الأكثر عرضة للتآكل والتعرية مثل الأكواع الخارجية، نقاط الحقن (Injection Points) التي تليها منطقة خلط مضطربة بمسافة لا تقل عن 10 أقطار أنبوبية، وفواصل التبريد المكثفة.
2. لا يُسمح بحذف نقاط CML إلا بمبرر هندسي مكتوب في حالة تغير خدمة الخط أو عدم تعرض الدائرة لأي آلية تلف نشطة.
3. عند وجود تآكل نقري متفرق (Localized Pitting)، لا يُكتفى بالمتوسط الحسابي العام بل يجب تقييم أعمق نقرة ومقارنتها بمساحة التعويض الإنشائي في API 510/579.`,
        contentEn: `Condition Monitoring Locations (CMLs) establish repeatable thickness reference stations across process piping circuits and vessel shells.
1. Critical CML concentration includes extrados of elbows, turbulent mixing zones downstream of injection points (3 pipe diameters upstream to 10 diameters downstream), and dead-legs prone to trapped water.
2. When scanning around a CML reveals localized wall loss, averaging across healthy surrounding metal masks pitting failure risk—minimum spot readings govern.
3. API 510 permits averaging thickness over a defined length only within strict structural limits before mandatory API 579 FFS analysis.`,
        keyPointsAr: [
          'دائرة الحقن تراقب من 3 أقطار قبل نقطة الحقن حتى 10 أقطار بعده على الأقل.',
          'الأرجل الميتة (Dead-legs) تزيد خطر التآكل الموضعي بتراكم السوائل.'
        ],
        keyPointsEn: [
          'Injection point circuits span at least 3D upstream to 10D downstream or first directional change.',
          'Dead-legs trap corrosive condensates and require dedicated UT grid or profile RT scanning.'
        ]
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: آليات التلف في المصافي API RP 571',
        chapterTitleEn: 'Chapter 3: API RP 571 Damage Mechanisms',
        pageTitleAr: 'التآكل تحت العزل CUI، التشقق الكلوريدي SCC، وهجوم الهيدروجين HTHA',
        pageTitleEn: 'Corrosion Under Insulation (CUI), Chloride SCC & HTHA',
        learningObjectivesAr: [
          'تشخيص آليات التلف المذكورة في API RP 571 مثل CUI وتشقق الكلوريد (Cl-SCC) والهجوم الهيدروجيني (HTHA).',
          'ربط كل آلية تلف بالمواد المعرّضة وظروف التشغيل المحفزة وطرق الكشف الأنسب.',
          'تحديث سجل المخاطر عند تغير خصائص المائع أو درجات الحرارة التشغيلية.'
        ],
        learningObjectivesEn: [
          'Recognize API RP 571 damage mechanisms including CUI, Cl-SCC, and HTHA.',
          'Connect material susceptibility, operating drivers, and optimal NDT detection methods.',
          'Update integrity risk screening whenever process fluids or temperatures shift.'
        ],
        contentAr: `يصف API RP 571 آليات تلف متعددة في معدات الصناعات التحويلية. قابلية حدوث CUI أو SCC أو HTHA تعتمد على نوع السبيكة، حالة المعدن، درجة الحرارة والضغط الجزئي، تركيب الوسط، الإجهادات، جودة العزل والكسوة، وتاريخ التشغيل. لا يُستخدم نطاق درجة حرارة منفرد كحد عالمي؛ تُراجع خرائط القابلية والقيود في الإصدار المعتمد من API RP 571 وبيانات المادة والخدمة. اختيار وسيلة الفحص يعتمد على شكل التلف المتوقع وإمكانية الوصول وحساسية التقنية؛ وقد يتطلب إزالة العزل أو فحوصاً سطحية أو حجميّة متكاملة. يجب توثيق سبب اختيار التقنية وحدودها واحتمال عدم الكشف.`,
        contentEn: `API RP 571 describes multiple damage mechanisms in process equipment. Susceptibility to CUI, SCC or HTHA depends on alloy, material condition, temperature and hydrogen partial pressure, process chemistry, stress, insulation/cladding condition and operating history. A single temperature range is not a universal limit; consult the adopted API RP 571 edition together with material and service data. Examination selection depends on expected damage morphology, access and method sensitivity, and may require insulation removal or complementary surface and volumetric methods. Document the technical basis, limitations and probability of non-detection.`,
        keyPointsAr: [
          'قابلية CUI وSCC وHTHA تعتمد على المادة والبيئة وتاريخ التشغيل؛ نطاق الحرارة وحده لا يحسم الخطر.',
          'اختيار NDT يجب أن يراعي شكل التلف المتوقع وحدود الوصول وحساسية التقنية.'
        ],
        keyPointsEn: [
          'CUI, SCC and HTHA susceptibility depends on material, environment and operating history; temperature alone does not determine risk.',
          'NDT selection must account for damage morphology, access and method sensitivity.'
        ],
        experimentId: 'exp-corrosion-remaining-life',
        experimentFocus: 'api_damage_571'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: فحص وتأهيل الخزانات API 653',
        chapterTitleEn: 'Chapter 4: API 653 Aboveground Storage Tanks',
        pageTitleAr: 'مسح قاع الخزان بالتدفق المغناطيسي MFL، فحص صندوق التخلخل، والهبوط',
        pageTitleEn: 'Tank Bottom MFL Scanning, Vacuum Box & Settlement Analysis',
        learningObjectivesAr: [
          'تطبيق متطلبات فحص وتأهيل الخزانات فوق الأرض وفق API 653 (القاع، الجدار، والأساسات).',
          'التمييز بين استخدام المسح المغناطيسي للقاع (MFL) واختبار صندوق التفريغ (Vacuum Box).',
          'تحليل قراءات الهبوط (Settlement) وتقدير مدى صلاحية الخزان للخدمة الآمنة.'
        ],
        learningObjectivesEn: [
          'Outline API 653 inspection requirements for aboveground tank floors, shells, and foundations.',
          'Contrast tank-bottom MFL screening with vacuum-box weld leak verification.',
          'Evaluate tank settlement survey measurements against acceptable structural limits.'
        ],
        contentAr: `تخضع صهاريج التخزين الأسطوانية الملحومة لمعيار API 653 الذي يركز على منع التسرب البيئي من القاع والانهيار الإنشائي للجدار:
1. مسح ألواح القاع بتقنية تسرب التدفق المغناطيسي (MFL Floor Scanner): يميز التآكل السفلي (Soil-Side Corrosion) السريع عن التآكل العلوي، ثم تُؤكد الإشارات باستخدام فحص UT الدقيق لقياس العمق المتبقي بدقة.
2. اختبار لحامات التراكب في القاع (Lap Welds): يُنفذ باستخدام صندوق التخلخل والصابون (Vacuum Box Testing) بضغط تخلخل لا يقل عن 3 إلى 5 psi (أو 8-10 psi للمناطق الحرجة) مع وقت تثبيت وتفحص بصري دقيق للفقاعات.
3. حساب السماكة الدنيا للألواح الجدارية (Shell Courses) ومراقبة هبوط الأساس (Edge & Out-of-Plane Settlement) عبر مسح ليزري أو هندسي لمنع التواء القاع أو تمزق اللحامات المحيطية.`,
        contentEn: `API 653 protects above-ground atmospheric storage tanks against soil-side bottom perforation and shell instability:
1. Magnetic Flux Leakage (MFL) Tank Floor Scanning rapidly screens 100% of floor plates for bottom-side vs. top-side corrosion, followed by hand-held UT A-scan proving of call thresholds.
2. Floor lap-weld tightness verification employs Vacuum Box soapy-solution testing under a minimum differential vacuum (typically 3–5 psi or 8–10 psi as specified) inspecting for continuous bubble formation.
3. Hydrostatic shell course thickness t_min and out-of-plane foundation settlement surveys ensure tank geometry stays within safe elastic ovality tolerances.`,
        keyPointsAr: [
          'ماسح MFL أداة مسح سريعة ويجب إثبات القراءات المتأثرة بجهاز UT لتحديد العمق الفعلي.',
          'نهايات الألواح القريبة من الجدار (Annular Plate) لها حدود سماكة صارمة في API 653.'
        ],
        keyPointsEn: [
          'MFL provides rapid volumetric floor screening; UT proving quantifies actual remaining metal thickness.',
          'Critical annular plates under shell-to-bottom welds carry strict minimum thickness rules in API 653.'
        ],
        experimentId: 'exp-rbi-ffs-lab',
        experimentFocus: 'rbi_matrix'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: التفتيش المبني على المخاطر API 580 و FFS 579',
        chapterTitleEn: 'Chapter 5: API RP 580 RBI & API 579-1 FFS',
        pageTitleAr: 'مصفوفة المخاطر (PoF × CoF) ومستويات تقييم الصلاحية للخدمة',
        pageTitleEn: 'Risk Matrices (PoF x CoF) & Fitness-For-Service Assessment Levels',
        learningObjectivesAr: [
          'شرح بنية التفتيش المبني على المخاطر (API RP 580) وبناء مصفوفة PoF × CoF لترتيب الأولويات.',
          'التمييز بين مستويات التقييم الثلاثة في API 579-1 FFS (المستوى 1 للمفتش حتى 3 للتحليل التفصيلي).',
          'ربط نتائج الفحص الموثقة بقرار الاستمرار في الخدمة أو الإصلاح أو التخفيض.'
        ],
        learningObjectivesEn: [
          'Build risk-based inspection (API RP 580) prioritization matrices combining PoF and CoF.',
          'Distinguish API 579-1 FFS Levels 1, 2, and 3 regarding data needs and conservatism.',
          'Link defensible NDT sizing data to continue/repair/rerate disposition decisions.'
        ],
        contentAr: `يستخدم RBI ترتيب أولويات الفحص بناءً على احتمال الفشل وعواقبه، مع مراعاة آلية التلف وفعالية الفحص وجودة البيانات. عند اكتشاف عيب أو فقد موضعي للسماكة، يحدد API 579-1/ASME FFS-1 مسار تقييم الصلاحية للخدمة وفق نوع الضرر والجزء. مستويات التقييم تختلف في متطلبات البيانات والتحليل ودرجة التفصيل؛ المستوى الثالث قد يستخدم تحليلاً عددياً متقدماً مثل FEA عندما تبرر الحالة ذلك، وليس قاعدة إلزامية لكل حالة. عامل القوة المتبقية RSF يُقارن بالقيمة المسموح بها RSFa المحددة لطريقة التقييم والجزء ومتطلبات الكود والإصدار. لا تعتمد 0.90 كحد قبول عام؛ ويجب أن يصدر قرار الاستمرار أو خفض الضغط أو الإصلاح أو الاستبدال عن تقييم موثق ومراجع.`,
        contentEn: `Risk-based inspection prioritizes examination using probability and consequence of failure while accounting for damage mechanism, inspection effectiveness and data quality. When a flaw or local metal loss is found, API 579-1/ASME FFS-1 defines the Fitness-for-Service path according to damage type and component. Assessment levels differ in data and analytical rigor; Level 3 may use advanced numerical analysis such as FEA when justified, but this is not mandatory for every case. The calculated Remaining Strength Factor (RSF) is compared with the allowable RSFa established for the specific assessment method, component and applicable code edition. Do not treat 0.90 as a universal acceptance threshold; continued operation, rerating, repair or replacement requires a documented engineering assessment.`,
        keyPointsAr: [
          'تُختار درجة تقييم FFS حسب آلية التلف والجزء والبيانات ومتطلبات الإصدار المعتمد.',
          'قارن RSF مع RSFa المحدد في التقييم؛ لا تفترض قيمة 0.90 لجميع الحالات.'
        ],
        keyPointsEn: [
          'Select the FFS level using damage mechanism, component and available data under the adopted edition.',
          'Compare RSF with the assessment-specific RSFa; do not assume 0.90 for every case.'
        ],
        formula: {
          latex: 'Risk = PoF \\times CoF',
          descriptionAr: 'معادلة المخاطر الأساسية في برنامج التفتيش المبني على المخاطر API 580',
          descriptionEn: 'Fundamental risk score combining Failure Probability and Consequence'
        },
        experimentId: 'exp-rbi-ffs-lab',
        experimentFocus: 'ffs_rsf'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: نوافذ سلامة التشغيل (IOWs) وإيقافات الصيانة',
        chapterTitleEn: 'Chapter 6: Integrity Operating Windows & Turnarounds',
        pageTitleAr: 'تحديد حدود التشغيل الآمنة API 584 وتخطيط فحوصات الإيقاف الشامل',
        pageTitleEn: 'Integrity Operating Windows (API RP 584) & Turnaround Execution',
        learningObjectivesAr: [
          'تحديد نوافذ سلامة التشغيل (IOWs) وفق API RP 584 ومراقبة التجاوزات الحرجة والمعيارية.',
          'التنسيق بين فرق العمليات والموثوقية والتفتيش لإعداد خطة إيقافات الصيانة (Turnarounds).',
          'تحويل إنذارات تجاوز IOW إلى إجراءات فحص وتخفيف مخاطر استباقية.'
        ],
        learningObjectivesEn: [
          'Define Integrity Operating Windows (IOWs) per API RP 584 covering critical and standard limits.',
          'Coordinate inspection scope planning for scheduled plant turnarounds.',
          'Translate IOW excursions into timely verification and risk-mitigation responses.'
        ],
        contentAr: `تحدد نوافذ سلامة التشغيل (Integrity Operating Windows - IOWs) طبقاً لمعيار API RP 584 الحدود التشغيلية الحرجة مثل درجة الحرارة، الرقم الهيدروجيني pH، ومعدل التدفق التي يؤدي تجاوزها إلى تسريع التلف المادي.
1. عند تجاوز حدود IOW القياسية أو الحرجة، يُفعَّل تنبيه فوري لفريق الفحص (Inspection Trigger) لإجراء مسح مستهدف بتقنيات PAUT أو UT أو Profile RT لتقييم الضرر.
2. أثناء إيقافات الصيانة الشاملة (Turnarounds - TAR)، تُرتب حزم الفحص (Inspection Work Packages) استناداً إلى نتائج RBI السابقة وسجلات تجاوزات IOW، مما يقلل فتح المعدات غير الضروري.`,
        contentEn: `API RP 584 Integrity Operating Windows (IOWs) establish upper and lower process parameter limits (temperature, velocity, chloride ppm, pH, H2S partial pressure) governing asset degradation rates.
1. IOWs are stratified into Critical (immediate safety/integrity risk), Standard (measurable corrosion acceleration over time), and Informational tiers.
2. Exceeding a Critical or Standard IOW automatically generates targeted NDE scopes during scheduled Turnarounds (TAR), integrating invasive internal VT/MT/PT with on-stream PAUT/PEC baselines.`,
        keyPointsAr: [
          'تجاوز نافذة التشغيل الحرجة يغير تصنيف المخاطر ويتطلب فحصاً ميدانياً موثقاً.',
          'الدمج بين الفحص أثناء التشغيل (On-stream) وفحص الإيقاف يرفع كفاءة المصنع.'
        ],
        keyPointsEn: [
          'Critical IOW excursions require prompt mechanical engineering review and targeted NDE confirmation.',
          'On-stream NDE (UT grids, RT profiles, PEC) minimizes unnecessary confined-space turnaround entries.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: دراسات حالة هندسية في سلامة الأصول',
        chapterTitleEn: 'Chapter 7: Applied Asset Integrity Case Studies',
        pageTitleAr: 'سيناريو: خط أنابيب بقطر 8 بوصة معرض لتآكل CUI عند 95°C',
        pageTitleEn: 'Case Study: 8-inch Process Piping Exposed to CUI at 95°C',
        learningObjectivesAr: [
          'تحليل دراسة حالة عملية لخط أنابيب معرض للتآكل تحت العزل (CUI) من جمع البيانات حتى التوصية.',
          'حساب معدل التآكل والعمر المتبقي واختيار طريقة المتابعة أو الإصلاح الأنسب.',
          'إعداد ملخص هندسي تنفيذي واضح يدعم قرار إدارة سلامة الأصول.'
        ],
        learningObjectivesEn: [
          'Analyze an applied 8-inch piping CUI case study from inspection findings to disposition.',
          'Compute remaining life and compare mitigation, repair, and replacement options.',
          'Present concise, defensible integrity recommendations to asset stakeholders.'
        ],
        contentAr: `لنتابع تطبيق المنهج الهندسي المتكامل على خط كربون ستيل Schedule 40 معزول حرارياً يعمل عند 95°C:
1. السماكة الاسمية الجديدة 8.18 مم، والسماكة الدنيا المحسوبة t_min = 4.50 مم. كشف الفحص الميداني بعد إزالة العزل عن خسف موضعي بلغ عمقه 2.10 مم في أسفل الأنبوب (السماكة المتبقية 6.08 مم).
2. خلال 6 سنوات من الخدمة بلغ معدل التآكل 2.10 / 6 = 0.35 مم/سنة، لذا يكون العمر المتبقي = (6.08 - 4.50) / 0.35 = 4.51 سنوات، ويصبح الموعد الأقصى للفحص القادم بنصف العمر 2.25 سنة مع استبدال العزل وحمايته بطلاء تبطين مناسب.`,
        contentEn: `Consider an insulated 8-inch Schedule 40 carbon steel header operating continuously at 95°C under humid coastal conditions:
1. Nominal baseline wall is 8.18 mm and pressure design t_min = 4.50 mm. Stripping wet lagging reveals external bottom-quadrant CUI pitting leaving a minimum measured wall of 6.08 mm after 6 years of service.
2. Calculated corrosion rate CR = (8.18 - 6.08) / 6 = 0.35 mm/yr. Remaining life = (6.08 - 4.50) / 0.35 = 4.51 years. Governing half-life inspection interval = 2.25 years, prompting coating renewal and vapor-barrier jacketing repairs.`,
        keyPointsAr: [
          'تقييم الحالات الواقعية يجمع بين اختيار تقنية الفحص المناسبة (PEC/RT/UT) وحسابات t_min.',
          'إصلاح نظام العزل والتغطية المعدنية يوقف استمرار التآكل عند المصدر.'
        ],
        keyPointsEn: [
          'Effective field engineering couples accurate wall measurement with immediate mitigation of moisture ingress.',
          'If corrosion rate cannot be arrested, remaining-life interval caps dictate next inspection or replacement.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار التحقق في سلامة المعدات API',
        chapterTitleEn: 'Chapter 8: API Integrity Self-Assessment',
        pageTitleAr: 'أسئلة مراجعة حسابات العمر المتبقي و API 571/579',
        pageTitleEn: 'API Remaining Life, Damage Mechanisms & FFS Assessment',
        learningObjectivesAr: [
          'تقييم الإتقان الكمي والنظري لأساسيات API 510 و570 و653 و571 و580 و579.',
          'حل مسائل حسابية على t_min والعمر المتبقي وتصنيف مصفوفة المخاطر.',
          'تحديد الجوانب التي تحتاج مراجعة إضافية قبل اختبارات شهادات API.'
        ],
        learningObjectivesEn: [
          'Assess mastery across API 510, 570, 653, 571, 580, and 579-1 concepts.',
          'Solve practical remaining-life, t_min, and risk-matrix assessment problems.',
          'Identify specific code areas needing deeper study ahead of API exams.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لسلامة المعدات وأكواد API 510/570/653 و FFS ومصفوفة المعايرة:
1. مصفوفة المعايير والتشخيص المتكامل:
   - API 510 (أوعية الضغط) و API 570 (أنابيب العمليات): مقارنة السماكة المقاسة مع t_min واختيار معدل التآكل الحاكم max(LTCR, STCR)، مع تحديد موعد الفحص عند نصف العمر المتبقي (RL/2).
   - API 571 (آليات التلف): ربط CUI (-12° إلى 175°م) بفحص PEC/Profile RT، والتشقق الكلوريدي Cl-SCC (> 60°م بالستانلس) بـ PT الفلوري/ET، وHTHA (منحنيات نيلسون API 941) بـ PAUT/TOFD.
   - API 653 (الخزانات) و API 580/579: مسح MFL للقاع + إثبات UT، وتقييم عامل القوة المتبقية RSF >= 0.90 في API 579-1 Levels 1–3.
2. مثال حسابي محلول لـ LTCR مقابل STCR والعمر المتبقي في أنبوب عملية:
   - أنبوب تأسست سماكته عند التشغيل الأول عام 2016 بـ 12.0 mm، وقيس عام 2022 بـ 10.2 mm، وعام 2026 بـ 9.0 mm (t_min = 6.5 mm):
     * LTCR = (12.0 − 9.0) / 10 = 0.30 mm/yr، بينما STCR = (10.2 − 9.0) / 4 = 0.30 mm/yr (لو زاد STCR إلى 0.45 mm/yr يعتمد كحاكم).
     * العمر المتبقي = (9.0 − 6.5) / 0.30 = 8.33 سنوات ← أقصى فترة للفحص بقاعدة نصف العمر = 4.16 سنوات.
3. أبرز 3 أخطاء ميدانية:
   - استخدام المتوسط الحسابي لقراءات السماكة في منطقة التآكل النقري الموضعي مما يُخفي الخسف العميق.
   - إهمال التمدد بعد نقاط الحقن (3 أقطار قبلها و10 أقطار بعدها على الأقل) والأرجل الميتة في اختيار مواقع CML.
   - عدم تحديث خطة IOW / RBI بعد تغيير ظروف التشغيل أو تجاوز حدود الكلوريد ودرجة الحرارة.`,
        contentEn: `Engineering Capstone Synthesis for API Integrity & Fitness-For-Service:
1. Codes, Damage & Integrity Matrix:
   - API 510 (Vessels) & API 570 (Piping): Verify t_actual > t_min using governing max(LTCR, STCR); cap next UT thickness interval at half remaining life (RL/2).
   - API RP 571 Mechanisms: Pair CUI (-12 to 175 deg C) with PEC/Profile RT; Chloride SCC (> 60 deg C stainless) with Fluorescent PT/ET; HTHA (API 941 Nelson Curves) with high-frequency PAUT/TOFD.
   - API 653 Tanks & API 580/579: Screen floors with MFL + UT proving, test lap welds with vacuum box, and assess RSF >= 0.90 under API 579-1 FFS.
2. Worked Numerical Calculation (LTCR vs STCR & Remaining Life):
   - Pipe baseline 12.0 mm (2016), measured 10.2 mm (2022), and 9.0 mm (2026) with t_min = 6.5 mm:
     * LTCR = (12.0 - 9.0)/10 = 0.30 mm/yr; STCR = (10.2 - 9.0)/4 = 0.30 mm/yr (always govern with higher rate if accelerating).
     * Remaining Life = (9.0 - 6.5) / 0.30 = 8.33 yr -> half-life thickness interval = 4.16 yr.
3. Top 3 Field Pitfalls:
   - Averaging localized pitting readings across healthy shell thickness, masking impending perforation.
   - Failing to cover 3D upstream to 10D downstream of injection points and dead-legs in CML layouts.
   - Treating MFL tank floor calls as final depth without ultrasonic A-scan thickness proving.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: عند وجود تآكل متسارع يؤخذ STCR، وتظل قاعدة نصف العمر الحد الحذر لتمديد فترات الفحص.',
          'معامل القوة المتبقية RSF < 0.90 يستدعي إما خفض الضغط (MAWP Rerating) أو الإصلاح المعتمد.'
        ],
        keyPointsEn: [
          'Exam anchor: STCR governs when corrosion accelerates; remaining life is halved (RL/2) to bound maximum thickness intervals.',
          'RSF below 0.90 (RSFa) in API 579-1 triggers MAWP derating, repair, or Level 3 FEA re-evaluation.'
        ],
        quizQuestion: {
          questionAr: 'جدار وعاء ضغط سماكته المقاسة الحالية 14.0 مم، والحد الأدنى المطلوب t_min هو 10.0 مم، ومعدل التآكل الحاكم 0.5 مم/سنة. ما العمر المتبقي وما أقصى فترة مقبولة لقياس السماكة بالاعتماد على قاعدة نصف العمر (API 510)؟',
          questionEn: 'A pressure vessel shell measures 14.0 mm with t_min = 10.0 mm and a governing corrosion rate of 0.5 mm/yr. What is the remaining life and maximum half-life thickness inspection interval per API 510?',
          optionsAr: [
            'العمر المتبقي 8 سنوات، وأقصى فترة للفحص 4 سنوات',
            'العمر المتبقي 20 سنة، وأقصى فترة للفحص 10 سنوات',
            'العمر المتبقي 4 سنوات، وأقصى فترة للفحص 8 سنوات',
            'العمر المتبقي 28 سنة دون حاجة لفحص دوري'
          ],
          optionsEn: [
            'Remaining life is 8 years; maximum half-life interval is 4 years',
            'Remaining life is 20 years; maximum half-life interval is 10 years',
            'Remaining life is 4 years; maximum half-life interval is 8 years',
            'Remaining life is 28 years with no periodic inspection needed'
          ],
          correctIndex: 0,
          explanationAr: 'العمر المتبقي = (14.0 − 10.0) / 0.5 = 8 سنوات. ووفق قاعدة نصف العمر في API 510، لا تتجاوز فترة قياس السماكة القادمة نصف العمر المتبقي (4 سنوات).',
          explanationEn: 'Remaining life = (14.0 - 10.0) / 0.5 = 8.0 years. Per API 510 half-life governance, maximum UT thickness inspection interval = 8.0 / 2 = 4.0 years.'
        }
      }
    ]
  };

export default textbook;
