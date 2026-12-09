import { CurriculumLevel } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const API_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_api_1: {
    technicalSummaryAr:
      'العمود الفقري لمفتش API 510/570 الميداني: حساب t_min للضغط الداخلي، استخراج معدلات التآكل قصيرة وطويلة المدى، حساب العمر المتبقي، وتحديد مواعيد التفتيش المقبلة عبر فئات الأنابيب ونقاط CML.',
    technicalSummaryEn:
      'Core quantitative inspection engineering per API 510 & 570: internal-pressure t_min, short-term vs long-term corrosion rates, remaining life, half-life interval caps, and CML circuit layout.',
    reviewNoteAr: 'مراجعة المستوى الأول: تطبيق معادلة UG-27 وحاكم الفترة الأصغر (نصف العمر أو الحد الكودي الأقصى).',
    reviewNoteEn: 'API Level 1 review: ASME UG-27 wall thickness math and lesser-of-half-life interval rules.',
    explanationSections: [
      {
        titleAr: '١. التمييز بين معدل التآكل قصير المدى ST وطويل المدى LT',
        titleEn: '1. Governing Rule: Short-Term (ST) vs Long-Term (LT) Corrosion Rate',
        bodyAr:
          'يقيس معدل LT الفقد المعدني من يوم التركيب الأول، بينما يقيس ST التسارع المفاجئ بين آخر قياسين فقط. يلزم API 510/570 المفتشَ باستخدام الأعلى (الأكثر تحفظاً) ما لم يُثبت وجود تغير في نوعية التشغيل أو خطأ قياس.',
        bodyEn:
          'Long-term rate tracks total loss since installation; short-term captures acceleration between the two latest readings. API 510/570 requires using the HIGHER (more conservative) rate for Remaining Life unless an inspection anomaly or process mitigation is documented.',
        pitfallAr:
          'نسيان خصم سماكة الطلاء أو قراءة الصدأ السطحي عند قياس UT أحادي البلورة يظهر سماكة مضخمة تخفي خطراً وشيكاً!',
        pitfallEn:
          'Using a single-element gauge without echo-to-echo mode over painted/scaled pipe reads coating thickness as steel wall!',
      },
    ],
    workedExamples: [
      {
        id: 'ex_api1_cr_rl',
        titleAr: 'مثال حسابي: استخراج t_min والعمر المتبقي وفترة الفحص في خط API 570 Class 1',
        titleEn: 'Worked Example: Full API 570 Class 1 Corrosion Rate, Remaining Life & Due Date',
        scenarioAr:
          'خط غاز سام Class 1، القطر الخارجي D = 273 mm (10 in.)، السماكة التصميمية الابتدائية t_init = 9.27 mm، سُجلت t_prev = 8.40 mm قبل 4 سنوات، واليوم t_act = 7.20 mm. علمت أن t_min المطلوب = 4.80 mm.',
        scenarioEn:
          'A Class 1 toxic process line installed 12 years ago (t_init = 9.27 mm) read t_prev = 8.40 mm 4 years ago and today reads t_act = 7.20 mm. Minimum required thickness t_min = 4.80 mm.',
        formula: 'CR_LT = (t_init − t_act) / ΔYears_total   |   CR_ST = (t_prev − t_act) / ΔYears_recent   |   RL = (t_act − t_min) / CR_gov',
        stepsAr: [
          'معدل التآكل طويل المدى: CR_LT = (9.27 − 7.20) / 12 = 0.1725 mm/yr.',
          'معدل التآكل قصير المدى: CR_ST = (8.40 − 7.20) / 4 = 0.300 mm/yr (الحاكم لأنه الأعلى).',
          'العمر المتبقي: RL = (7.20 − 4.80) / 0.300 = 8.0 سنوات.',
          'نصف العمر المتبقي = 4.0 سنوات، والحد الأقصى لفئة Class 1 في API 570 هو 5 سنوات.',
        ],
        stepsEn: [
          'Long-Term CR = (9.27 − 7.20) / 12 = 0.1725 mm/yr.',
          'Short-Term CR = (8.40 − 7.20) / 4 = 0.300 mm/yr (GOVERNING — higher value).',
          'Remaining Life = (7.20 − 4.80) / 0.300 = 8.0 years.',
          'Half-Life = 4.0 years vs API 570 Class 1 UT max interval = 5 years ⇒ Next UT due in 4.0 years.',
        ],
        conclusionAr: 'يُحدد موعد فحص السماكة التالي بعد 4 سنوات (الأقل بين نصف العمر والحد الكودي).',
        conclusionEn: 'Next required thickness inspection interval is 4.0 years (lesser of ½ RL and 5-year Class 1 cap).',
      },
    ],
    codeTraining: {
      primaryCode: 'API 570 (Sec 6 & 7) & API 510 (Sec 6 & 7)',
      codeRoleAr: 'قواعد حساب t_min والالتزام بفترات الفحص القصوى لفئات الأنابيب (Class 1/2/3/4) وإدارة نقاط المراقبة CML.',
      codeRoleEn: 'Applying API 570 Table 6.1 maximum inspection intervals and API 510 Section 7 thickness/interval calculations.',
      editionNoteAr: 'في API 570، فئة Class 1 هي الأعلى خطورة (تتطلب فحصاً بصرياً كل 5 سنوات و UT كل 5 سنوات أو نصف العمر أيهما أقل).',
      editionNoteEn: 'API 570 Class 1 (highest consequence) caps both external visual and UT thickness intervals at 5 years or half remaining life.',
      clauseGuide: [
        {
          clause: 'API 570 Cl. 6.3.3 / API 510 Cl. 6.5',
          codeName: 'Half-Life Interval Rule',
          titleAr: 'قاعدة فترة الفحص الأقل (نصف العمر vs الحد الكودي)',
          titleEn: 'Lesser-of Half-Life vs Max Calendar Interval Rule',
          ruleAr: 'لا يجوز أبداً تمديد موعد الفحص القادم متجاوزاً نصف العمر المتبقي أو الحد السنوي الأقصى لفئة المعدة أيهما أقل.',
          ruleEn: 'Inspection intervals shall not exceed the lesser of ½ remaining life or the maximum period specified for the vessel/pipe class.',
        },
      ],
      drills: [
        {
          id: 'drill_api_1',
          titleAr: 'تدريب API 510: فحص وعاء ضغط تقليدي عمره المتبقي 6 سنوات',
          titleEn: 'Code Handling Drill: Setting Internal / On-Stream Interval When RL = 6 Years',
          scenarioAr:
            'بعد قياس سماكة وعاء ضغط فولاذي غير مبطن في مصفاة، بلغ العمر المتبقي للبدن RL = 6.0 سنوات (بينما الحد الأقصى التنظيمي لفحص API 510 الداخلي هو 10 سنوات).',
          scenarioEn:
            'After UT mapping on an unlined refinery pressure vessel, calculated Remaining Life RL = 6.0 years (calendar code cap for internal/on-stream is 10 years).',
          dataReadout: 'Calculated RL: 6.0 yrs | API 510 Max Calendar Cap: 10 yrs',
          questionAr: 'ما أقصى فترة زمنية يسمح بها API 510 للفحص الداخلي أو على الخدمة (On-Stream) القادم؟',
          questionEn: 'What is the maximum permissible internal or on-stream inspection interval under API 510?',
          optionsAr: [
            '3 سنوات (نصف العمر المتبقي = 6 / 2 = 3 سنوات لأنه أقل من 10 سنوات)',
            '10 سنوات كاملة وفق الحد الأقصى بالجدول',
            '6 سنوات حتى لحظة الوصول إلى t_min',
            '12 سنة لوجود بدل تآكل إضافي',
          ],
          optionsEn: [
            '3.0 years (half of 6.0 years RL, since 3 yrs < 10-yr max cap)',
            'Full 10 years',
            '6.0 years right up to t_min retirement',
            '12 years',
          ],
          correctIndex: 0,
          governingClause: 'API 510 Section 6.5.1',
          explanationAr: 'طبقاً لبند 6.5.1: لا تتعدى الفترة نصف العمر المتبقي أو 10 سنوات أيهما أقل (وإن كان RL < 4 سنوات فيُستثنى بسنتين أو كامل RL أيهما أقل).',
          explanationEn: 'API 510 Section 6.5.1 caps the interval at ½ RL (3.0 yr), which is shorter than the 10-year limit.',
        },
      ],
    },
  },
  mod_api_2: {
    technicalSummaryAr:
      'تشخيص آليات التلف الصناعية في المصافي وفق API RP 571 (CUI، التشقق الإجهادي الكلوريدي Cl-SCC، والهجوم الهيدروجيني عالي الحرارة HTHA) وإتقان فحص خزانات API 653.',
    technicalSummaryEn:
      'Refinery damage mechanism recognition per API RP 571 (CUI, Cl-SCC, HTHA, Amine SCC) paired with API 653 tank bottom MFL and vacuum-box inspections.',
    reviewNoteAr: 'مراجعة المستوى الأول: مطابقة بيئة التشغيل بآلية التلف وتقنية الفحص الأنسب (UT vs RT vs PEC vs MFL).',
    reviewNoteEn: 'API Level 1 review: Selecting NDT techniques aligned with active API 571 damage mechanisms & API 653.',
    explanationSections: [
      {
        titleAr: '١. آليات التلف عالية الخطورة ومصيدة فشل الفحص الخاطئ',
        titleEn: '1. Matching NDE Physics to API 571 Damage Mechanisms',
        bodyAr:
          'لا يكفي استخدام UT سماكة نقطي (Spot UT) لاكتشاف الهجوم الهيدروجيني عالي الحرارة (HTHA) أو النقر تحت العزل CUI؛ الأول يُحدث فقاعات ميثان مجهرية وتشققات بينية تستلزم AUBT/PAUT المتقدمة، والثاني يتطلب كشف مساحة واسعة بـ PEC أو إزالة العزل.',
        bodyEn:
          'Spot UT thickness gauges fail both HTHA (micro-fissures that require velocity/backscatter AUBT or TFM) and CUI (deep localized pitting requiring Pulsed Eddy Current screening, RT profile, or insulation stripping).',
      },
    ],
    workedExamples: [
      {
        id: 'ex_api2_tank',
        titleAr: 'مثال تطبيقي: مقارنة حساب حدود سماكة قاع خزان API 653 الممسوح بـ MFL',
        titleEn: 'Worked Example: Minimum Remaining Bottom Plate Thickness Evaluation under API 653',
        scenarioAr:
          'أظهر مسح MFL والتحقق الموضعي بـ UT نقراً تآكلياً معزولاً في قاع خزان غير محمي بكاثود، بسماكة متبقية 2.9 mm (من 6.4 mm أصلية)، ومتوسط سماكة قاع سليم ~5.8 mm. دورة الخدمة القادمة = 10 سنوات ومعدل تآكل تربة = 0.08 mm/yr.',
        scenarioEn:
          'MFL + prove-up UT locates isolated soil-side pitting on a bare-bottom API 653 tank: remaining wall = 2.9 mm (original 6.4 mm). Planned next interval = 10 yrs, soil-side corrosion rate = 0.08 mm/yr.',
        formula: 'MRT = t_bc − (StPR × OR)',
        stepsAr: [
          'السمك المتبقي المتوقع بنهاية 10 سنوات: MRT = 2.9 − (0.08 × 10) = 2.1 mm.',
          'بمقارنتها مع جدول API 653 الجدول 4.4 (أدنى حد لقاع خزان دون كشف تسرب أو تبطين مزدوج = 2.54 mm / 0.100 in).',
        ],
        stepsEn: [
          'Projected thickness at end of 10-yr run: MRT = 2.9 − (0.08 × 10) = 2.1 mm.',
          'Compare against API 653 Table 4.4 minimum unlined bottom plate floor (0.10 in / 2.54 mm).',
        ],
        conclusionAr: 'يجب وضع رقعة لحام (Weld-On Patch Plate) أو إعادة التبطين الداخلي قبل الإغلاق، لأن 2.1 mm أقل من الحد 2.54 mm.',
        conclusionEn: 'Mandate weld patch plate repair or apply reinforced fiberglass lining before return to service (2.1 mm < 2.54 mm).',
      },
    ],
    codeTraining: {
      primaryCode: 'API RP 571 (3rd Ed.) & API 653 Section 4 / Section 6',
      codeRoleAr: 'تطبيق جداول سماكة القاع الدنيا في API 653، ومسح MFL وفحص الفراغ، وربط نطاقات الحرارة والسبائك بآليات API 571.',
      codeRoleEn: 'Cross-referencing operating envelopes to API 571 damage sheets and executing API 653 Section 4 floor dispositions.',
      editionNoteAr: 'في API RP 571 أُزيل فشل منحنيات نيلسون السابقة في سبائك C-0.5Mo لأن HTHA وقع تحت المنحنى، مما عزز فحوصات AUBT/PAUT الدورية.',
      editionNoteEn: 'API RP 571 / RP 941 cautions that C-0.5Mo experiences HTHA even below historical Nelson Curve limits.',
      clauseGuide: [
        {
          clause: 'API 653 Table 4.4 & Cl. 4.4.5',
          codeName: 'Tank Floor Minimum Thickness',
          titleAr: 'ضوابط القبول المحدود لقيعان الخزانات فوق الأرضية',
          titleEn: 'Tank Bottom Plate Minimum Remaining Thickness Rules',
          ruleAr: 'لا يقل الحد الأدنى لقاع خزان غير مزود بنظام كشف التسرب (RPB) عن 2.54 mm (0.10 in.) بنهاية الفترة التشغيلية القادمة.',
          ruleEn: 'Bottom plate MRT without a Release Prevention Barrier must remain ≥ 2.54 mm (0.10 in.) at the end of the operating period.',
        },
      ],
      drills: [
        {
          id: 'drill_api_2',
          titleAr: 'تدريب API 571: خطر رش ماء إطفاء أو عزل مبلل على أنبوب من الفولاذ الأوستنيتي المقاوم للصدأ 304L عند 95°C',
          titleEn: 'Code Handling Drill: Chloride CUI Exposure on Austenitic 304L Piping at 95°C',
          scenarioAr: 'أنبوب تبادل حراري 304L يعمل عند 95°C غُطّي بعزل صخري تالف تشبّع برذاذ مياه بحرية مجاورة ولم يُفحص السطح من تحت العزل.',
          scenarioEn: 'An austenitic 304L piping loop operating at 95°C sits under breached mineral wool soaked by marine cooling-tower drift.',
          dataReadout: 'Alloy: 304L Stainless | Temp: 95°C | Environment: Wet Chlorides under Insulation',
          questionAr: 'ما آلية التلف الخطيرة المفاجئة التي تهدد الأنبوب بالانفجار المفاجئ تحت API 571؟',
          questionEn: 'Which rapid, catastrophic cracking mechanism threatens this 304L pipe per API 571?',
          optionsAr: [
            'تشققات التآكل الإجهادي الكلوريدي الخارجي (External Chloride SCC / ESCC) التي تخترق الجدار بسرعة على شكل تشعبات متفرعة دون نقص سماكة واضح!',
            'التآكل الجرافيتي في الحديد الزهر',
            'الهجوم الهيدروجيني عالي الحرارة HTHA',
            'الزحف الحراري عند درجات حرارة التبريد العميق',
          ],
          optionsEn: [
            'External Chloride Stress Corrosion Cracking (Cl-SCC / ESCC): transgranular branched cracking above ~60°C with almost zero wall thinning',
            'Graphitic corrosion of cast iron',
            'High-Temperature Hydrogen Attack (HTHA)',
            'Cryogenic thermal fatigue',
          ],
          correctIndex: 0,
          governingClause: 'API RP 571 Section 3.17 (Cl-SCC) & Section 3.22 (CUI)',
          explanationAr: 'فوق 60°C وفي وجود كلوريدات مركزة بالتبخر تحت العزل، ينشط Cl-SCC في 304L/316L؛ لذا فإن قياس UT للسماكة لا ينفع لأن الشق رفيع جداً ويحتاج إزالة عزل مع فحص PT.',
          explanationEn: 'Above ~60°C under chloride-bearing insulation, 304L develops fine branched Cl-SCC cracks with virtually no general wall loss; insulation stripping + PT is essential.',
        },
      ],
    },
  },
};

export const apiLevels: CurriculumLevel[] = [
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'مفتش أنابيب ومعدات ثابتة (Level 1)',
    nameEn: 'API & Piping Inspector Level 1',
    academicStageAr: 'أساسيات فحص الأنابيب والأوعية والخزانات في الخدمة',
    academicStageEn: 'In-service piping, vessel & tank inspection foundations',
    targetRoleAr: 'فحص الأنابيب والأوعية وحساب معدل التآكل والعمر المتبقي',
    targetRoleEn: 'Inspect piping/vessels/tanks and compute corrosion rate & remaining life',
    prerequisitesAr: 'خبرة هندسية أو NDT أساسية',
    prerequisitesEn: 'Engineering or foundational NDT experience',
    trainingHours: 80,
    experienceMonths: 12,
    internationalCerts: ['API 570', 'API 510', 'API 653 (Trainee/Inspector)'],
    applicableCodes: ['API 570', 'API 510', 'API 571', 'API 653'],
    responsibilitiesAr: [
      'فحص دوري وتقييم السماكات المتبقية t_min ونقاط CML',
      'تحديد فترات التفتيش القصوى وتشخيص آليات التلف API 571',
    ],
    responsibilitiesEn: [
      'Periodic inspection, t_min verification, and CML thickness trending',
      'Establish inspection intervals and screen active API 571 damage mechanisms',
    ],
    modules: applyModuleTeachingPatches(
      [
        {
          id: 'mod_api_1',
          titleAr: 'الوحدة API-1: حسابات معدل التآكل والعمر المتبقي وفترات الفحص (API 510/570)',
          titleEn: 'Module API-1: Corrosion Rate, Remaining Life & Inspection Intervals',
          duration: '40 ساعة (20 نظري + 20 تطبيقات حسابية)',
          topicsAr: [
            'حساب السماكة الدنيا المطلوبة للضغط الداخلي وفق معادلات ASME Sec VIII (t_min = PR / (SE - 0.6P))',
            'حساب معدل التآكل قصير المدى (ST) وطويل المدى (LT) عند نقاط مراقبة الحالة CMLs',
            'حساب العمر المتبقي (RL = (t_actual - t_min) / CR) وتحديد نصف العمر المتبقي لفترة الفحص',
            'تصنيف فئات أنظمة الأنابيب (Class 1, 2, 3) وفق API 570 وحدود فترات الفحص القصوى',
          ],
          topicsEn: [
            'Minimum required wall thickness calculations per Barlow & ASME VIII formulas (t_min = PR / (SE - 0.6P))',
            'Short-term (ST) vs Long-term (LT) corrosion rate computation at Condition Monitoring Locations (CMLs)',
            'Remaining life formula: RL = (t_actual - t_min) / CR and half-life inspection interval rules',
            'API 570 piping classes (Class 1, 2, 3) and maximum UT/visual inspection intervals',
          ],
          learningOutcomesAr: [
            'يحسب t_min والعمر المتبقي وموعد التفتيش القادم لأوعية الضغط وخطوط الأنابيب',
            'يحدد مواضع القياس الحرجة CMLs ومناطق الحقن والوصلات الميتة (Deadlegs)',
          ],
          learningOutcomesEn: [
            'Compute t_min, corrosion rate, remaining life, and next due inspection dates accurately',
            'Select critical CMLs including injection points, mixing tees, and stagnant deadlegs',
          ],
          quizId: 'api-remaining-life-q1',
        },
        {
          id: 'mod_api_2',
          titleAr: 'الوحدة API-2: آليات تلف المصافي API 571 وتقييم الخزانات API 653',
          titleEn: 'Module API-2: API 571 Refinery Damage Mechanisms & API 653 Tanks',
          duration: '40 ساعة (24 نظري + 16 دراسات حالة)',
          topicsAr: [
            'التآكل تحت العزل الحراري (CUI): نطاقات الحرارة الحرجة (-12°C إلى 175°C) وطرق الكشف',
            'تشققات التآكل الإجهادي الكلوريدي (Cl-SCC) في الفولاذ الأوستنيتي والتقصف الهيدروجيني عالي الحرارة (HTHA)',
            'فحص قيعان الخزانات البترولية وفق API 653 بتقنية MFL واختبار صندوق التفريغ (Vacuum Box)',
          ],
          topicsEn: [
            'Corrosion Under Insulation (CUI): Critical temperature windows and RT/PEC screening methods',
            'Chloride Stress Corrosion Cracking (Cl-SCC) in 300-series SS and High-Temperature Hydrogen Attack (HTHA)',
            'API 653 storage tank floor MFL scanning and Vacuum Box seam leak testing',
          ],
          learningOutcomesAr: [
            'يشخص آلية التلف المتوقعة حسب بيئة التشغيل ودرجة الحرارة ونوع السبيكة ويختار تقنية NDT الملائمة',
            'يطبق متطلبات API 653 لفحص وإصلاح قيعان وجدران الخزانات الأرضية',
          ],
          learningOutcomesEn: [
            'Match operating environment and metallurgy to probable API 571 damage mechanisms and NDE methods',
            'Apply API 653 floor minimum thickness and vacuum-box leak testing requirements',
          ],
          quizId: 'api-damage-q2',
        },
      ],
      API_L1_PATCHES
    ),
    keyFormulas: [
      { nameAr: 'سماكة جدار وعاء الضغط ASME VIII', nameEn: 'ASME VIII Shell t_min', formula: 't_min = (P × R) / (S × E − 0.6 × P)', noteAr: 'للإجهاد المحيطي الأساسي', noteEn: 'Circumferential stress formula (UG-27)' },
      { nameAr: 'العمر المتبقي', nameEn: 'Remaining Life (RL)', formula: 'RL = (t_actual − t_min) / Corrosion Rate', noteAr: 'فترة الفحص ≤ نصف العمر أو الحد الكودي الأقصى', noteEn: 'Interval ≤ min(½ RL, Class Max)' },
    ],
    practicalSkillsChecklist: [
      { id: 'a1-cml', skillAr: 'إعداد خرائط CMLs بما يشمل المَرافِق الأنبوبية ومناطق الحقن والتفريعات الراكدة منعدمة الجريان (Deadlegs)', skillEn: 'Build piping/vessel CML monitoring plans covering tees, elbows, and deadlegs', codeStandard: 'API 570 / 574', importance: 'mandatory' },
      { id: 'a1-vac', skillAr: 'تطبيق اختبار صندوق التفريغ Vacuum Box بضغط سلبي قياسي 20–35 kPa على قاع الخزان', skillEn: 'Execute Vacuum Box seam leak tests at standard differential vacuum on tank floors', codeStandard: 'API 653 / ASME V', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'API 510 Pressure Vessel Inspection Code & API 570 Piping Inspection Code', author: 'API', standardOrPublisher: 'American Petroleum Institute' },
      { title: 'API RP 571 — Damage Mechanisms Affecting Fixed Equipment in the Refining Industry', author: 'API', standardOrPublisher: 'API' },
    ],
  },
  // LEVEL 2 API
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني (مفتش معتمد متعدد التخصصات — API 510/570/653 & FFS L2)',
    nameEn: 'Certified Static Equipment Inspector Level 2 (API 510/570/653 & FFS)',
    academicStageAr: 'تقييم الرؤوس، اختبارات هيدروستاتيك الإصلاح، قياسات تشوه وهبوط الخزانات 653، ومستوى 1 من FFS',
    academicStageEn: 'Ellipsoidal/Torispherical Heads, Post-Repair Hydrotest Rules, API 653 Shell/Settlement & FFS Level 1',
    targetRoleAr: 'إدارة إصلاحات وإعادة تقييم MAWP لأوعية الضغط والأنابيب والخزانات وتنفيذ تقييم التآكل الموضعي API 579 المستوى 1',
    targetRoleEn: 'Evaluate heads, MAWP rerating, API 653 shell/settlement tolerances, and Level 1 FFS metal-loss screening',
    prerequisitesAr: 'حمل اعتماد API Level 1 أو خبرة تفتيش معدات ثابتة ≥ 24 شهراً',
    prerequisitesEn: 'API Level 1 with ≥ 24 months refinery static equipment inspection experience',
    trainingHours: 80,
    experienceMonths: 24,
    internationalCerts: ['API 510 Certified Inspector', 'API 570 Certified Inspector', 'API 653 Tank Inspector'],
    applicableCodes: ['API 510', 'API 570', 'API 653', 'API 579-1 / ASME FFS-1', 'ASME Sec VIII'],
    responsibilitiesAr: [
      'حساب السماكة الدنيا للرؤوس الإهليلجية 2:1 والكروية ومواضع فتحات الفوهات (Nozzle Reinforcement)',
      'تقييم هبوط واستقامة جدران الخزانات البترولية (API 653 Edge/Tilt Settlement & Plumbness)',
      'تطبيق تقييم الفقد المعدني المحلي LTA في API 579 المستوى 1 وتأهيل إعادة التقييم (Rerating)',
    ],
    responsibilitiesEn: [
      'Compute t_min for 2:1 ellipsoidal/hemispherical heads and judge local thin areas away from openings',
      'Assess API 653 tank shell corroded thickness averaging, out-of-plumbness, and differential floor settlement',
      'Apply API 579 Part 4 & 5 Level 1 metal-loss assessment curves and oversee MAWP vessel rerating',
    ],
    modules: [
      {
        id: 'mod_api_2_vessels_tanks',
        titleAr: 'الوحدة API-2.1: حسابات رؤوس الأوعية والحدود الهندسية للخزانات API 653 (Shell & Settlement)',
        titleEn: 'Module API-2.1: Vessel Heads, MAWP Rerating & API 653 Tank Shell/Settlement Limits',
        duration: '40 ساعة (20 نظري + 20 حسابات هندسية)',
        topicsAr: [
          'حساب t_min للرأس الإهليلجي 2:1 (PD / [2SE − 0.2P]) وللكروي النصفي، وتأثير عامل الكفاءة E في وسط اللوح بعيداً عن اللحامات',
          'طريقة حساب المتوسط الرأسي والأفقي لتآكل جدار الخزان API 653 (1-Foot Method vs Variable Design Point) ومتطلبات اللحام والاختبار الهيدروستاتيكي للخزانات',
          'قياس الانحراف الرأسي Plumbness، وتآكل الحلقة السفلية، وتقدير هبوط المحيط (Cosine Curve Fit) وفق API 653 Annex B',
        ],
        topicsEn: [
          'ASME VIII UG-32 t_min for 2:1 ellipsoidal (PD / [2SE − 0.2P]) and hemispherical heads plus E=1.0 away-from-weld allowance',
          'API 653 shell plate thickness averaging (L = 3.7√(Dt_2)) and Major Repair vs Minor Repair hydrotest exemption criteria',
          'Evaluating tank plumbness (≤ 1% height or 5 in. cap) and Annex B cosine edge/out-of-plane floor settlement',
        ],
        learningOutcomesAr: [
          'يحدد متى يقبل انخفاضاً في السماكة وسط لوح بعيداً عن خط اللحام بإعادة تطبيق كفاءة E = 1.0 بدلاً من E = 0.85',
          'يطبق طريقة API 653 لحساب متوسط تآكل شريحة الجدار ويحدد وجوب إعادة الاختبار الهيدروستاتيكي الكامل للخزان',
        ],
        learningOutcomesEn: [
          'Calculate ellipsoidal head t_min correctly and invoke away-from-weld E=1.0 thickness optimization',
          'Calculate API 653 vertical/horizontal shell averaging length L and decide when full tank hydrotest is mandatory',
        ],
        technicalSummaryAr:
          'إتقان حسابات الهندسة التفصيلية للأوعية والخزانات لاتخاذ قرارات القبول الميداني والإصلاح وإعادة التصنيف بدون توقفات غير مبررة.',
        technicalSummaryEn:
          'Deepening quantitative mastery across heads, away-from-weld thickness criteria, and API 653 shell/settlement integrity.',
        reviewNoteAr: 'مراجعة المستوى الثاني: كفاءة اللحام E=1.0 بعيداً عن خطوط اللحام، وحد طول المتوسط L في API 653.',
        reviewNoteEn: 'API Level 2 review: Away-from-weld E=1.0 rule and API 653 corroded shell averaging length L.',
        explanationSections: [
          {
            titleAr: '١. سر إعادة الحساب باستخدام كفاءة الوصلة E = 1.0 وسط اللوح في API 510',
            titleEn: '1. Saving Sound Shells via the Away-From-Weld Joint Efficiency (E = 1.0) Allowance',
            bodyAr:
              'إذا صُمم وعاء بكفاءة لحام E = 0.85 بسبب فحص Spot RT، فإن تلك الكفاءة تخص خط اللحام وحده. إن حدث تآكل محلي على بعد كافٍ من أي لحام طولي أو محيطي (أكبر من 25 mm أو ضعفي السمك أيهما أكبر)، يسمح API 510 بحساب t_min على اساس E = 1.0 مما يخفض السماكة الدنيا المطلوبة 15% ويمنع رفضاً غير ضروري.',
            bodyEn:
              'Where Spot RT assigned E = 0.85 during fabrication, that penalty applies only near welds. For corrosion located outside the weld zone (more than max(1 in., 2t) from any weld), API 510 permits recalculating t_min using E = 1.0—often saving ~15% wall margin.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_api2_head',
            titleAr: 'مثال حسابي: سماكة الرأس الإهليلجي 2:1 مع تطبيق كفاءة E = 1.0 في منطقة التاج المركزية',
            titleEn: 'Worked Example: 2:1 Ellipsoidal Head Crown Thickness vs Spot-RT Shell Joint Efficiency',
            scenarioAr:
              'وعاء ضغط صُمم عند P = 1.8 MPa، قطره الداخلي D = 2000 mm، الإجهاد المسموح S = 138 MPa، صُنع بلحام Spot RT (E_weld = 0.85). وُجد تآكل في وسط التاج الإهليلجي بعيداً 400 mm عن أي لحام بسمك متبقٍ 14.2 mm.',
            scenarioEn:
              'A 2:1 ellipsoidal head (D = 2000 mm, P = 1.8 MPa, S = 138 MPa, stamped RT-3 with E = 0.85) has crown corrosion 400 mm from any weld measuring 14.2 mm.',
            formula: 't_min (2:1 Ellipsoidal) = (P × D) / (2 × S × E − 0.2 × P)',
            stepsAr: [
              'عند خط اللحام (E = 0.85): t_min = (1.8 × 2000) / (2 × 138 × 0.85 − 0.36) = 3600 / 234.24 = 15.37 mm.',
              'في منطقة التاج البعيدة عن اللحام (E = 1.0): t_min = 3600 / (2 × 138 × 1.0 − 0.36) = 3600 / 275.64 = 13.06 mm.',
            ],
            stepsEn: [
              'At weld seam (E = 0.85): t_min = 3600 / (234.6 − 0.36) = 15.37 mm.',
              'Away from weld in crown (E = 1.0): t_min = 3600 / (276 − 0.36) = 13.06 mm.',
            ],
            conclusionAr: 'السماكة 14.2 mm مرفوضة عند خط اللحام ولكنها مقبولة وصالحة للخدمة في التاج البعيد (> 13.06 mm)!',
            conclusionEn: 'While 14.2 mm fails near a seam, it PASSES safely in the away-from-weld crown region (> 13.06 mm)!',
          },
        ],
        codeTraining: {
          primaryCode: 'API 510 Cl. 7.4 (Away-From-Weld) & API 653 Sec 4.3 / Sec 12 (Hydrotest)',
          codeRoleAr: 'تطبيق شروط الإعفاء من الاختبار الهيدروستاتيكي بعد إصلاحات الخزانات API 653 Sec 12.3.',
          codeRoleEn: 'Applying API 653 Section 12.3 Major Repair hydrotest rules vs approved fitness evaluations.',
          editionNoteAr: 'وفق API 653: يشتمل "الإصلاح الجوهري Major Repair" في الخزانات على استبدال لوح كامل من الكورس السفلي أو أكثر من 300 mm من لحامات الشل العمودية القريبة من القاع.',
          editionNoteEn: 'Under API 653 Section 12.3, Major Repairs (e.g., replacing shell plates or cutting shell-to-bottom weld >300 mm) trigger mandatory hydrostatic testing unless strict engineering exemptions apply.',
          clauseGuide: [
            {
              clause: 'API 653 Cl. 12.3.1 & 12.3.2',
              codeName: 'Major Repair Hydrotest Rule',
              titleAr: 'متطلبات الاختبار الهيدروستاتيكي لإصلاحات الخزانات الجوهرية',
              titleEn: 'Mandatory Full Hydrotest After Major Tank Repairs',
              ruleAr: 'أي قطع أو استبدال لأجزاء رئيسية في منطقة القاع/الشل يتجاوز أطوال الكود يستلزم اختبار هيدروستاتيك كاملة 24 ساعة إلا بموجب إعفاء هندسي موثق من مهندس خزانات معتمد وفق 12.3.2.',
              ruleEn: 'Major shell-to-bottom or vertical shell seam repairs require a full tank hydrotest unless rigorously exempted by a Storage Tank Engineer per 12.3.2 criteria.',
            },
          ],
          drills: [
            {
              id: 'drill_api_2_tank',
              titleAr: 'تدريب API 653 Sec 4.3 & 12.3: استبدال نصف لوح بالكورس الأول (Shell Course 1)',
              titleEn: 'Code Handling Drill: Replacing a 2 m × 3 m Plate Insert in Course 1 of a 50 m Tank',
              scenarioAr:
                'تم استبدال رقعة صلب أبعادها 2m × 3m في الكورس الأول السفلي لخزان خام قطره 50m (لحام تقابل رأسي طوله 2m). اقترح مدير الصيانة إغلاق الخزان دون تعبئة مياه والاعتماد على UT فقط لتسريع التشغيل.',
              scenarioEn:
                'A 2 m × 3 m corroded Course-1 plate section (with 2 m vertical weld intersecting shell-to-bottom area) was replaced in a 50 m crude tank. Operations wants to waive hydrotest using only RT/UT to save 10 days.',
              dataReadout: 'Repair: 2 m × 3 m Course 1 Shell Insert | Proposed: Skip Hydrotest',
              questionAr: 'ما القرار الرقابي الملزم وفق API 653 Section 3 & Section 12.3؟',
              questionEn: 'How must the API 653 Certified Inspector rule on waiving the hydrostatic test?',
              optionsAr: [
                'هذا إصلاح جوهري (Major Repair) يستوجب اختباراً هيدروستاتيكياً كاملاً 24 ساعة وفق 12.3.1؛ ولا يُسمح بإسقاطه دون استيفاء كافة شروط الإعفاء الهندسي في 12.3.2 (معدن ذو متانة موثقة، تصميم حديث، 100% RT+MT واختبار مزدوج، واعتماد Storage Tank Engineer + المالك)',
                'إسقاط الاختبار تلقائياً طالما أن طول الرقعة أقل من 5 أمتار',
                'الاكتفاء بضغط هواء 0.5 bar بالخزان بدلاً من الماء',
                'الاعتماد على مسح MFL فقط للوحة الشل الجديدة',
              ],
              optionsEn: [
                'Classified as a Major Repair requiring full 24-hr hydrotest under 12.3.1; exemption under 12.3.2 is illegal without documented Storage Tank Engineer + Owner sign-off verifying toughness, design rules, and 100% NDE',
                'Auto-waive whenever insert plate length is under 5 meters',
                'Replace hydrotest with 0.5 bar pneumatic pressurization on atmospheric tank',
                'Accept with MFL scan only',
              ],
              correctIndex: 0,
              governingClause: 'API 653 Cl. 3.21 & Cl. 12.3.1 / 12.3.2',
              explanationAr: 'العبث بلحام الكورس الأول يغير مسار إجهادات القوى الدائرية ويعرض القاعدة للكسر الهش إن غابت المتانة؛ لا يسقط الهيدروستاتيك إلا بشروط هندسية صارمة معتمدة مكتبياً ومالكياً.',
              explanationEn: 'Course 1 vertical weld repairs sit under highest hydrostatic hoop stress; API 653 strictly restricts hydrotest waivers to documented Cl. 12.3.2 toughness/NDE compliance.',
            },
          ],
        },
        quizId: 'q_api2_vessels_pack',
      },
      {
        id: 'mod_api_2_ffs',
        titleAr: 'الوحدة API-2.2: تقييم الصلاحية للخدمة المستوى الأول (API 579 Part 4/5) ومعالجات التسرب المؤقتة',
        titleEn: 'Module API-2.2: API 579-1 / ASME FFS-1 Level 1 Assessment & Engineered Repairs (PCC-2)',
        duration: '40 ساعة (18 نظري + 22 دراسة حالات FFS)',
        topicsAr: [
          'تحديد طول المتوسط السماكي (L_avg) وحساب نسبة السمك المتبقي RSF = t_mm / t_c مقابل RSF_a = 0.90 في API 579 Part 4 & 5',
          'الفرق بين التآكل العام (Part 4) والتآكل الموضعي LTA (Part 5) وتقييم عمق النقر المتفرق (Part 6)',
          'تطبيق أكواد الإصلاح الميكانيكي المؤقت والدائم ASME PCC-2 (أطواق النوع A & B، تغليف المركبات الكربونية Composite Wraps، والربط الساخن)',
        ],
        topicsEn: [
          'Critical Thickness Profile (CTP) gridding and computing Remaining Strength Factor (RSF) vs RSF_a = 0.90 in API 579 Parts 4/5',
          'Distinguishing General Metal Loss (Part 4), Local Thin Areas LTA (Part 5), and Pitting (Part 6)',
          'ASME PCC-2 engineered repairs: Type-A non-pressurized sleeves, Type-B pressure-containing welded sleeves, and non-metallic composites',
        ],
        learningOutcomesAr: [
          'يجري مسح شبكي CTP دقيق حول منطقة تآكل ويحدد معامل القوة المتبقي RSF وهل تحتاج لإجراء MAWP Derating',
          'يميز بين طوق الإصلاح Type A (للتآكل غير النافذ) و Type B (لاحتواء تسرب أو شقّ)',
        ],
        learningOutcomesEn: [
          'Generate valid CTP inspection grids and solve Level 1 RSF metal-loss checks per API 579 Part 5',
          'Specify ASME PCC-2 Type A vs Type B full-encirclement repair sleeves based on leak/crack threat',
        ],
        technicalSummaryAr:
          'عدم إيقاف وحدة إنتاجية كاملة لمجرد انخفاض موضعي في بضعة سنتيمترات، عبر الحساب الدقيق لهندسة الصلاحية للخدمة وإصلاحات PCC-2.',
        technicalSummaryEn:
          'Preventing unnecessary plant shutdowns through rigorous Level 1 FFS screening and ASME PCC-2 engineered repair sleeves.',
        reviewNoteAr: 'مراجعة المستوى الثاني: حساب λ و RSF_a = 0.90، وشروط أطواق PCC-2 من النوعين Type A و Type B.',
        reviewNoteEn: 'API Level 2 review: API 579 Part 5 Level 1 curves (λ, Rt) and ASME PCC-2 sleeve classification.',
        explanationSections: [
          {
            titleAr: '١. التآكل الموضعي تحت t_min لا يعني دائماً أن الوعاء غير آمن!',
            titleEn: '1. Why Local Thickness Below t_min Can Still Safely Carry Full MAWP',
            bodyAr:
              'صيغة التصميم الأساسي تفترض تآكلاً موحداً حول كامل محيط الوعاء؛ أما إن كانت البقعة الرقيقة محصورة في منطقة صغيرة يحيط بها جدار سميك سليم، فإن الجدار السليم المجاور يحمل جزءاً من الإجهاد عبر التشارك الهيكلي وهو ما يقيسه معامل RSF في API 579.',
            bodyEn:
              'Design t_min assumes uniform loss around the full cylinder. When wall loss is localized and bounded by sound surrounding plate, surrounding steel bridges hoop loads—quantified in API 579 Part 5 by comparing calculated RSF against allowable RSF_a (0.90).',
          },
        ],
        workedExamples: [
          {
            id: 'ex_api2_rsf',
            titleAr: 'مثال تطبيقي: فحص نسبة القوة المتبقية RSF وتخفيض الضغط MAWP_r عند عدم استيفاء 0.90',
            titleEn: 'Worked Example: Computing Derated Safe Operating Pressure (MAWP_r) When RSF < RSF_a',
            scenarioAr:
              'أظهر تقييم API 579 Part 5 لمنطقة تآكل موضعي على أنبوب ضغطه التصميمي MAWP = 4.0 MPa أن معامل القوة المتبقية المحسوب RSF = 0.78 (أقل من الحد المسموح RSF_a = 0.90). ما الضغط التشغيلي الآمن المخفض MAWP_r؟',
            scenarioEn:
              'An API 579 Part 5 Level 1 evaluation on a corroded pipe (MAWP = 4.0 MPa) calculates RSF = 0.78 (< RSF_a = 0.90). Compute the required MAWP rerating (MAWP_r).',
            formula: 'MAWP_r = MAWP × (RSF / RSF_a)',
            stepsAr: [
              'بما أن RSF (0.78) < RSF_a (0.90)، فالحالة تفشل في التشغيل بكامل الضغط الأصلي 4.0 MPa.',
              'الضغط المخفّض الآمن: MAWP_r = 4.0 × (0.78 / 0.90) = 4.0 × 0.8667 = 3.47 MPa.',
            ],
            stepsEn: [
              'Since RSF (0.78) < RSF_a (0.90), full MAWP operation fails Level 1.',
              'Derated safe MAWP_r = 4.0 × (0.78 / 0.90) = 3.47 MPa.',
            ],
            conclusionAr: 'إما خفض صمام الأمان وضغط التشغيل إلى ≤ 3.47 MPa أو ترقية التحليل لـ Level 2 أو تركيب طوق PCC-2.',
            conclusionEn: 'Either derate PSV/MAWP to ≤ 3.47 MPa, run Level 2 assessment, or install a PCC-2 repair.',
          },
        ],
        codeTraining: {
          primaryCode: 'API 579-1 / ASME FFS-1 Part 4/5 & ASME PCC-2 Article 206',
          codeRoleAr: 'تطبيق شروط اختيار طوق PCC-2 (Type A بدون لحام محيطي للتآكل غير المخترق مقابل Type B باللحام المزدوج المحكم عند احتمالية التسرب).',
          codeRoleEn: 'Applying ASME PCC-2 Art. 206 sleeve mechanics and API 579 metal-loss applicability exclusions (e.g., no cracks allowed inside LTA).',
          editionNoteAr: 'وفق API 579 Part 5: يُحظر تقييم LTA تحت Level 1/2 إذا وُجد تآكل في ظل تشققات نشطة (Cracks) أو خدمات HIC/SOHIC دون معالجة الجزء 9.',
          editionNoteEn: 'API 579 Part 5 metal-loss screening explicitly excludes regions containing crack-like flaws (which must transfer to Part 9).',
          clauseGuide: [
            {
              clause: 'ASME PCC-2 Article 206',
              codeName: 'Type A vs Type B Sleeves',
              titleAr: 'حدود اختيار أطواق الإصلاح الكاملة للأنابيب',
              titleEn: 'Full-Encirclement Welded Repair Sleeve Limits',
              ruleAr: 'طوق Type A لا يُلحم محيطياً بالأنبوب ويُخصّص فقط لتقوية تآكل خارجي غير نافذ؛ بينما طوق Type B يُلحم طولياً ومحيطياً بالأنبوب كوعاء ضغط ثانوي لعزل أي ثقب أو تسرب محتمل.',
              ruleEn: 'Type A sleeves lack circumferential pipe welds and strictly reinforce non-leaking metal loss; Type B sleeves are pressure-boundary fillet/groove welded circumferentially to contain through-wall leaks.',
            },
          ],
          drills: [
            {
              id: 'drill_api_2_pcc2',
              titleAr: 'تدريب ASME PCC-2: طلب تركيب طوق إصلاح Type A على تآكل نافذ (Pinhole Leak) بمصفاة',
              titleEn: 'Code Handling Drill: Applying Type-A Composite/Sleeve Over an Active Through-Wall Leak',
              scenarioAr:
                'اكتُشف نضح رذاذ هيدروكربون خفيف من ثقب تآكل داخلي نافذ بقطر 2 mm في خط نافتا. اقترح المقاول وضع طوق إصلاح فولاذي من النوع A (لحام طولي للطوق دون لحام طرفي بالأنبوب) وحشو الفجوة بالإيبوكسي.',
              scenarioEn:
                'A light naphtha line develops an active 2 mm pinhole internal corrosion leak. Maintenance proposes clamping a Type-A full-encirclement sleeve (longitudinal seam weld only, ends open/unwelded to carrier pipe) with epoxy putty.',
              dataReadout: 'Condition: Active Through-Wall Pinhole Leak | Proposed: PCC-2 Type A Sleeve',
              questionAr: 'لماذا يُعد هذا الاختيار خطأً قاتلاً وما البديل المعتمد في ASME PCC-2؟',
              questionEn: 'Why is Type A forbidden here, and what repair applies under ASME PCC-2?',
              optionsAr: [
                'يُحظر طوق Type A لأن أطرافه غير الملحومة ستسمح بتسرب النفط واشتعاله تحت الضغط ← يلزم طوق من النوع B ملحوم محيطياً وطولياً بالأنبوب (أو Leak-Sealing Clamp معتمد هندسياً) بعد التحقق من سلامة محيط اللحام بـ UT',
                'الطوق Type A معتمد دائماً لاحتواء التسربات بالضغط العالي',
                'يكفي ربط شريط مطاطي على الثقب',
                'رفع ضغط الخط لإغلاق الثقب بالرواسب',
              ],
              optionsEn: [
                'Type A sleeves are NOT pressure-containing on the ends and will leak live hydrocarbon — mandate a full-encirclement pressure-rated Type B welded sleeve (with UT thickness check at end fillet zones)',
                'Type A sleeves are designed to seal through-wall leaks',
                'Wrap with rubber banding only',
                'Increase pressure to plug pinhole',
              ],
              correctIndex: 0,
              governingClause: 'ASME PCC-2 Article 206 Cl. 2.1 & API 570',
              explanationAr: 'طوق Type A ينقل الإجهاد الميكانيكي فقط لكنه مفتوح الجانبين ولا يحتجز السوائل المضغوطة؛ أي ثقب نافذ أو احتمال اختراق يستوجب Type B محكم الاحتواء (مع مراعاة فحص لحام الخط الحي تحت إجراءات Hot-Tap/In-Service).',
              explanationEn: 'PCC-2 Art. 206 prohibits Type A sleeves on leaking pipes or active internal corrosion likely to perforate; Type B welded sleeves contain full internal pressure.',
            },
          ],
        },
        quizId: 'q_api2_ffs_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'سماكة الرأس الإهليلجي 2:1', nameEn: '2:1 Ellipsoidal Head t_min', formula: 't_min = (P × D) / (2 × S × E − 0.2 × P)', noteAr: 'ASME VIII UG-32(d)', noteEn: 'Inside diameter D per ASME VIII UG-32' },
      { nameAr: 'نسبة القوة المتبقية والضغط المخفّض', nameEn: 'API 579 MAWP Derating', formula: 'MAWP_r = MAWP × (RSF / 0.90)', noteAr: 'عند هبوط RSF تحت RSF_a = 0.90', noteEn: 'Required whenever computed RSF < RSF_a' },
    ],
    practicalSkillsChecklist: [
      { id: 'a2-head', skillAr: 'إجراء تقييم السماكة البعيدة عن خطوط اللحام وإعفاءات الأوعية وفق API 510', skillEn: 'Compute away-from-weld thickness baselines and vessel head evaluations per API 510', codeStandard: 'API 510', importance: 'mandatory' },
      { id: 'a2-ctp', skillAr: 'توقيع شبكة السماكات الحرجة CTP وإعداد حساب FFS المستوى الأول API 579', skillEn: 'Map Critical Thickness Profiles (CTP) and execute Level 1 API 579 LTA evaluations', codeStandard: 'API 579-1', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'API 579-1 / ASME FFS-1 — Fitness-For-Service', author: 'API & ASME', standardOrPublisher: 'ASME / API' },
      { title: 'API 653 — Tank Inspection, Repair, Alteration, and Reconstruction', author: 'API', standardOrPublisher: 'API' },
    ],
  },
  // LEVEL 3 API
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث (كبير مهندسي سلامة المصافي والتفتيش — Principal API / RBI Authority L3)',
    nameEn: 'Principal Refinery Inspection & RBI Engineer Level 3',
    academicStageAr: 'تأسيس برامج RBI الكمية (API 581)، إدارة نوافذ التشغيل IOW (API 584)، وحوكمة العمرات الكبرى Turnarounds',
    academicStageEn: 'Quantitative API 581 RBI Modeling, IOW Governance (API 584) & Turnaround Fitness Authority',
    targetRoleAr: 'اعتماد خطط التفتيش المبنية على المخاطر RBI للمنشأة بالكامل، ربط إنذارات التشغيل IOW، والبت النهائي في تمديد التشغيل من عمر إلى آخر في العمرات',
    targetRoleEn: 'Lead quantitative API 581 RBI risk audits, architect API 584 IOW programs, and authorize plant turnaround extensions & FFS Level 2/3 reviews',
    prerequisitesAr: 'حمل شهادتي API 510 & 570 مع شهادة API 580 وخبرة ≥ 48 شهراً في المصافي أو البتروكيماويات',
    prerequisitesEn: 'Dual API 510/570 + API 580 with ≥ 48 months refinery reliability & turnaround authority',
    trainingHours: 80,
    experienceMonths: 48,
    internationalCerts: ['API 580 Risk-Based Inspection', 'API 579 FFS Engineering Authority', 'Principal Static Reliability Engineer'],
    applicableCodes: ['API RP 580', 'API RP 581', 'API RP 584 (IOW)', 'API RP 576 (PRDs)', 'ASME FFS-1'],
    responsibilitiesAr: [
      'بناء ومراجعة نماذج المخاطر الكمية API 581 (Damage Factors × Inspection Effectiveness × CoF Area)',
      'تأسيس مصفوفة نوافذ التشغيل IOWs الحرجة والمعيارية مع مهندسي العمليات لمنع الحوادث الصامتة',
      'إدارة خطط إطالة عمر المعدات وصمامات تخفيف الضغط PRDs في عمرات الإيقاف الكبرى (Turnaround Scope Challenge)',
    ],
    responsibilitiesEn: [
      'Audit quantitative API 581 RBI models calibrating Damage Factors, CoF blast/toxic footprints, and NDE effectiveness tiers',
      'Establish Critical, Standard, and Informational Integrity Operating Windows (API 584 IOWs) with Process Engineering',
      'Chair Turnaround Scope Optimization, deferring low-risk vessel entries while catching high-risk PRD/HTHA threats',
    ],
    modules: [
      {
        id: 'mod_api_3_rbi_iow',
        titleAr: 'الوحدة API-3.1: نماذج API 581 RBI الكمية وهندسة نوافذ التشغيل الآمنة API 584 IOW',
        titleEn: 'Module API-3.1: Quantitative API 581 RBI Factors & API 584 Integrity Operating Windows',
        duration: '40 ساعة (20 نظري + 20 نمذجة بيانات)',
        topicsAr: [
          'بناء احتمالية الفشل الكمية PoF = gff × D_f × F_MS وقياس فعالية التفتيش (Highly Effective A إلى Ineffective E) في خفض عدم اليقين',
          'نمذجة عواقب الفشل CoF من مساحة الانفجار الحراري وتشتت الغازات السامة (H2S / HF) وخسائر التوقف المالي',
          'تصميم مستويات IOW الثلاثة (Critical، Standard، Informational) وأوقات الاستجابة الإلزامية عند اختراق النافذة',
        ],
        topicsEn: [
          'Quantitative API 581 PoF = gff × D_f × F_MS and Bayesian updating across Inspection Effectiveness tiers (A through E)',
          'Flammable/toxic Consequence of Failure (CoF) modeling vs financial business-interruption loss',
          'Establishing Critical, Standard, and Informational API 584 IOW thresholds and automatic notification workflows',
        ],
        learningOutcomesAr: [
          'يدقق معامل التلف D_f ويقيم أثر التحول من فحص سطحي C إلى فحص متقدم A في خفض الخطر فوق هدف المؤسسة',
          'يضع حدود IOW الحرجة لوحدات نزع الكبريت والنفثا لمنع انكسار أنابيب بمعدلات تآكل مفاجئة (NH4HS / Naphthenic Acid)',
        ],
        learningOutcomesEn: [
          'Recalculate API 581 inspection plans demonstrating how upgrading from Fair (C) to Highly Effective (A) NDE extends run intervals',
          'Draft actionable API 584 Critical IOW limits and response playbooks for crude distillation & hydrotreater circuits',
        ],
        technicalSummaryAr:
          'تحويل التفتيش الدوري التقليدي المرتبط بالتقويم الزمني فحسب إلى إدارة مخاطر كمية حية تتفاعل لحظياً مع انحرافات التشغيل الكيميائية والحرارية.',
        technicalSummaryEn:
          'Transforming calendar-bound vessel opening into live quantitative risk intelligence synchronized with real-time plant operating telemetry.',
        reviewNoteAr: 'مراجعة المستوى الثالث: مستويات فعالية الفحص A..E في API 581 وفروق Critical/Standard IOW.',
        reviewNoteEn: 'API Level 3 review: API 581 inspection effectiveness confidence updating & API 584 Critical IOWs.',
        explanationSections: [
          {
            titleAr: '١. لماذا يطيح تجاهل نوافذ التشغيل IOW بأفضل برنامج RBI؟',
            titleEn: '1. Why Quantitative RBI Fails Without Real-Time API 584 IOW Alarms',
            bodyAr:
              'يقوم حساب RBI على فرضية استقرار كيمياء التشغيل ودرجة الحرارة. إذا ارتفعت نسبة كلوريدات الخام أو نفد حقن ماء الغسيل (Wash Water) في مفاعل الهدرجة لـ 48 ساعة فقط، يتضاعف تآكل NH4HS 50 مرة ويدمر المبادلات رغم أن موعد فحص RBI لم يحن بعد!',
            bodyEn:
              'Every API 581 PoF projection assumes process chemistry stays within design windows. If hydrotreater wash-water stops for 48 hours, ammonium bisulfide corrosion surges 50×—defeating any 8-year RBI date unless a Critical IOW alarm triggers instant action.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_api3_pof',
            titleAr: 'مثال تطبيقي: حساب تكرار الفشل الكلي PoF_total وفق صيغة API 581',
            titleEn: 'Worked Example: Computing API 581 PoF from Generic Failure Frequency & Damage Factor',
            scenarioAr:
              'وعاء ضغط في مفاعل هدرجة يمتلك تردد فشل قياسي gff = 3.06 × 10⁻⁵ / سنة، معامل تلف التآكل/الهيدروجين بعد التحقق D_f = 450، ومعامل إدارة المصنع F_MS = 0.85. احسب احتمالية الفشل السنوية.',
            scenarioEn:
              'A hydrotreater reactor shell has generic failure frequency gff = 3.06 × 10⁻⁵ /yr, Damage Factor D_f = 450, and Management Systems Factor F_MS = 0.85. Compute PoF.',
            formula: 'PoF(t) = gff × D_f(t) × F_MS',
            stepsAr: [
              'PoF = (3.06 × 10⁻⁵) × 450 × 0.85 = 0.0117 / سنة (1.17 × 10⁻² فشل محتمل كل سنة).',
              'مرتفع جداً يتخطى هدف السلامة القياسي (< 10⁻⁴)؛ يستلزم تنفيذ فحص فعالية الفئة A لخفض D_f فوراً.',
            ],
            stepsEn: [
              'PoF = 3.06e-5 × 450 × 0.85 = 0.0117 / yr (1.17 × 10⁻² /yr).',
              'Exceeds standard integrity PoF ceiling (< 1e-4 /yr), mandating immediate Tier-A NDE mitigation to collapse D_f.',
            ],
            conclusionAr: 'ارفع أولوية المعدة في خطة العمرة لفحص متقدم من الفئة A (PAUT/TOFD/AUBT) لتخفيض عدم اليقين.',
            conclusionEn: 'Elevate vessel to immediate Turnaround Tier-A inspection to collapse uncertainty and Damage Factor.',
          },
        ],
        codeTraining: {
          primaryCode: 'API RP 580 / 581 (Risk-Based Inspection) & API RP 584 (IOWs)',
          codeRoleAr: 'تمييز مستويات فعالية التفتيش (A > 90% ثقة، B 70–90%، C 50–70%...)، ومراجعة شروط تمديد دورات التشغيل غير التداخلية (NII).',
          codeRoleEn: 'Applying API 581 Inspection Effectiveness tiers and API 584 Critical vs Standard excursion escalations.',
          editionNoteAr: 'في API 580 لا تحل مجرد قراءة سماكة غير دقيقة محل فحص فعالية A اللازم لتشقق التآكل الإجهادي.',
          editionNoteEn: 'High inspection count using low-effectiveness UT wall checks yields Tier D/E confidence for cracking—only targeted WFMT/PAUT/ET achieves Tier A.',
          clauseGuide: [
            {
              clause: 'API RP 584 Section 6',
              codeName: 'IOW Tier Governance',
              titleAr: 'فروق الاستجابة بين IOW الحرج والقياسي',
              titleEn: 'Critical vs Standard IOW Response Mandates',
              ruleAr: 'اختراق Critical IOW يعني احتمال تلف سريع لا يمكن التراجع عنه ويستوجب تعديلاً فورياً للعملية أو إيقافاً آمناً؛ أما Standard IOW فيسمح بفترة تصحيح محدودة بالزمن قبل تفاقم معدل التآكل.',
              ruleEn: 'Critical IOW exceedance demands immediate operator intervention to restore safe parameters or shut down; Standard IOW imposes a time-bounded window before corrosion budgets erode.',
            },
          ],
          drills: [
            {
              id: 'drill_api_3_rbi',
              titleAr: 'تدريب API 580/584: تكرار تجاوز درجة حرارة فرن تكسير لمفاعل P11 أو غياب ماء الغسيل',
              titleEn: 'Code Handling Drill: 72-Hour Loss of Hydrotreater REAC Wash Water (Critical IOW Breach)',
              scenarioAr:
                'توقف حقن ماء الغسيل في مبادل مفاعل الهدرجة (REAC) لمدة 72 ساعة مع ارتفاع سرعة التدفق وتركيز NH4HS؛ اقترح مهندس العمليات اعتبارها "ملاحظة عابرة" وتأجيل الفحص لخمس سنوات حسب آخر جدول RBI.',
              scenarioEn:
                'Wash-water injection into a stainless/carbon REAC overhead circuit failed for 72 hrs under elevated NH4HS. Operations wants to archive the excursion without action because the next RBI date is 5 years out.',
              dataReadout: 'Excursion: 72h Wash-Water Loss | Active Mechanism: Ammonium Bisulfide (API 571)',
              questionAr: 'ما الحكم القيادي المطلوب وفق API RP 580 & API RP 584؟',
              questionEn: 'What ruling must the Level 3 RBI & Integrity Engineer enforce?',
              optionsAr: [
                'خرق نافذة IOW الحرجة يبطل افتراضات نموذج RBI الحالي! يجب إعادة تقييم المخاطر فوراً وتنفيذ فحص موجه (RT Profile / PAUT Corrosion Mapping) على المَرافِق الأنبوبية ومناطق الحقن والمخرج بأقرب وقت',
                'الانتظار 5 سنوات حتى موعد RBI القديم لأن النمذجة الآلية دائماً صحيحة',
                'خصم 0.05 mm افتراضياً من التقرير دون قياس ميداني',
                'تبديل الفحص إلى فحص طلاء خارجي فقط',
              ],
              optionsEn: [
                'Critical IOW breach invalidates prior API 581 Damage Factor assumptions — force immediate RBI re-evaluation plus targeted on-stream RT/PAUT mapping on mixing tees and REAC headers',
                'Wait 5 years because the software RBI date supersedes process telemetry',
                'Subtract 0.05 mm on paper without field NDE',
                'Perform external paint inspection only',
              ],
              correctIndex: 0,
              governingClause: 'API RP 584 Section 6 & API RP 580 Cl. 14 (Evergreening)',
              explanationAr: 'أحد أهم مبادئ API 580 هو "تحديث الحيوية Evergreening": عند تغير متغيرات العملية (IOW Breach)، تنهار صلاحية تقييم RBI السابق وتُستدعى إعادة الفحص الفوري.',
              explanationEn: 'RBI is living ("evergreen"): an out-of-window Critical IOW excursion forces immediate re-assessment and targeted on-stream NDE.',
            },
          ],
        },
        quizId: 'q_api3_rbi_pack',
      },
      {
        id: 'mod_api_3_turnaround',
        titleAr: 'الوحدة API-3.2: هندسة الفحص غير التداخلي (NII) وإدارة صمامات الأمان API 576 وخطط العمرات الكبرى',
        titleEn: 'Module API-3.2: Non-Intrusive Inspection (NII), PRD Integrity (API 576) & Turnaround Governance',
        duration: '40 ساعة (18 نظري + 22 إدارة عمرات)',
        topicsAr: [
          'متطلبات استبدال الفتح الداخلي للبشري بفحص غير تداخلي NII (من داخل السطح الخارجي عبر PAUT/TOFD/RT/LRUT) في أوعية API 510',
          'إدارة فترات ومعايرة صمامات تخفيف الضغط PRDs (API 576): تواريخ الاختبار الأولي (As-Received Pop Test)، فحص الانسداد والتآكل، وضوابط إعادة الضبط',
          'قيادة خطط العمرات (Turnaround Worklist Discovery & Creep/Fatigue Scope Freeze)',
        ],
        topicsEn: [
          'HOIS / API 510 Non-Intrusive Inspection (NII) qualification replacing confined-space entry with 100% volumetric PAUT/TOFD/PEC campaigns',
          'API 576 Pressure Relieving Devices: "As-Received" pop-test trending, fouling diagnosis, and interval adjustments',
          'Managing Turnaround Discovery Work, fitness-for-service fast-tracking, and mechanical completion QA clearance',
        ],
        learningOutcomesAr: [
          'يقيّم جاهزية وعاء ضغط لتطبيق الفحص غير التداخلي NII بدلاً من الدخول لمكان مغلق خطير دون المساومة على دقة الكشف',
          'يدقق تقارير اختبار صمامات الأمان API 576 ويكتشف تكرار فشل الفتح عند الضغط المضبوط (Stuck/Chatter) لتعديل الفترة',
        ],
        learningOutcomesEn: [
          'Develop and justify API 510 NII inspection strategies substituting confined-space internal entry where metallurgy permits',
          'Audit API 576 PRD "as-received" pre-test logs to identify stuck/fouled valves and shorten overhaul intervals',
        ],
        technicalSummaryAr:
          'تعظيم التوافرية والربحية التشغيلية للمصانع بتقنيات الفحص بدون فتح الأوعية مع صون سلامة صمامات الأمان كخط الدفاع الأخير.',
        technicalSummaryEn:
          'Maximizing refinery mechanical availability via Non-Intrusive Inspection while safeguarding pressure relief valves as the final safety barrier.',
        reviewNoteAr: 'مراجعة المستوى الثالث: اختبار As-Received Pop Test في API 576 وموانع تطبيق NII.',
        reviewNoteEn: 'API Level 3 review: API 576 "As-Received" pop-test mandate and HOIS NII disqualifiers.',
        explanationSections: [
          {
            titleAr: '١. أهمية اختبار الفتح الأولي "كما استُلم" (As-Received Pop Test) لصمام الأمان',
            titleEn: '1. Why Testing a PRD "As-Received" Before Cleaning Is Crucial in API 576',
            bodyAr:
              'إذا فُكّ صمام الأمان ثم نُظّف بالرمل والمذيبات قبل أول تجربة فتح على منصة الاختبار، ضاعت الحقيقة! هل كان القرص ملتصقاً بفحم الكبريت عند ضغط أعلى بـ 30% من الضغط التصميمي أثناء التشغيل؟ فقط اختبار As-Received يثبت موثوقية خط الدفاع الأخير.',
            bodyEn:
              'Cleaning or lapping a Pressure Relief Valve before its first pop test destroys evidence of in-service sticking, fouling, or spring relaxation. API 576 requires recording the uncleaned "as-received" lift pressure to accurately tune future intervals.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_api3_prd',
            titleAr: 'مثال تطبيقي: تحليل انحراف اختبار "كما استُلم" لصمام أمان API 576 مضبوط على 20 bar',
            titleEn: 'Worked Example: Evaluating API 576 As-Received Pop-Test Over-Pressure Tolerance',
            scenarioAr:
              'صمام أمان مضبوط (Set Pressure) عند 20.0 bar أُحضر للعمرة. سُجل أول فتح As-Received على المنصة عند 22.8 bar بسبب التصاق قشور الفحم، ثم عاد بعد التنظيف ليفتح عند 20.1 bar.',
            scenarioEn:
              'A 20.0 bar PRD arrives at the shop for turnaround overhaul. As-Received pop test fails to open until 22.8 bar (+14%) due to coking buildup; post-cleaning test pops at 20.1 bar.',
            formula: 'Deviation % = (P_actual − P_set) / P_set × 100   [Max API 520 Set Tol: ±3%]',
            stepsAr: [
              'الانحراف المسجل قبل التنظيف = (22.8 − 20.0) / 20.0 = +14.0%.',
              'التفاوت الأقصى عند الضبط وفق ASME VIII / API 520 لا يتجاوز ±3% (±0.6 bar عند 20 bar).',
              'لولا العمرة لفتح الصمام متأخراً بما يكفي لإرهاق وعاء الضغط فوق حده المسموح.',
            ],
            stepsEn: [
              'As-Received drift = (22.8 − 20.0) / 20.0 = +14.0% (> ±3% ASME VIII code tolerance).',
              'Valve remained sluggish/stuck in service well above certified set pressure.',
            ],
            conclusionAr: 'يجب تقليص فترة فحص هذا الصمام وفق API 576 والبحث عن تركيب قرص تمزق (Rupture Disk) واقٍ قبله.',
            conclusionEn: 'Mandate API 576 interval reduction and evaluate adding an upstream Rupture Disk to shield from coking.',
          },
        ],
        codeTraining: {
          primaryCode: 'API 510 Cl. 6.5.2 (NII) & API RP 576 (PRDs)',
          codeRoleAr: 'قواعد أهلية استبدال الفتح الداخلي بـ NII، وضبط فترات PRDs بناءً على سجلات As-Received التاريخية.',
          codeRoleEn: 'Applying API 510 NII qualification gates and API 576 PRD inspection interval governance.',
          editionNoteAr: 'في API 510: لا يُلغى الفتح الداخلي بـ NII إذا كان للوعاء تاريخ مجهول أو فحوصات غير موثوقة أو وجود تبطين داخلي غير معدني (Refractory/Rubber/Glass) يخفي جدار المعدن.',
          editionNoteEn: 'Non-Intrusive Inspection cannot replace internal visual entry on vessels lined with opaque refractory, rubber, glass, or unknown historical degradation.',
          clauseGuide: [
            {
              clause: 'API 510 Cl. 6.5.2.1',
              codeName: 'NII Eligibility Criteria',
              titleAr: 'ضوابط السماح بالفحص غير التداخلي (بديلاً للدخول)',
              titleEn: 'Prerequisites for Substitutable On-Stream / NII',
              ruleAr: 'يشترط للسماح بـ NII ألا تقل حياة المعدة المتبقية عن 4 سنوات، وألا تكون بطبيعة تلف تمنع الكشف من الخارج (مثل مبطن غير معدني أو مكونات داخلية حرجة غير مرئية).',
              ruleEn: 'NII substitution requires non-corrosive/predictable history (or RL > 4 yrs), non-lined bare/clad accessible shells, and verified absence of unmonitored internal mechanical hardware.',
            },
          ],
          drills: [
            {
              id: 'drill_api_3_nii',
              titleAr: 'تدريب API 510: اقتراح فحص خارجي NII لفاصل غاز ذي تبطين إيبوكسي داخلي وفترات سقوط مطاطي',
              titleEn: 'Code Handling Drill: Proposing NII Instead of Internal Entry on an Lined/Baffled Separator',
              scenarioAr:
                'طلب فريق التخطيط استبدال الفتح الداخلي لفاصل إنتاج مبطن من الداخل بطبقة 5 mm إيبوكسي/فيبرجلاس ويحتوي ألواح فصل داخلية (Demister/Weir Plates) بإجراء NII خارجي فقط باستخدام PAUT.',
              scenarioEn:
                'Turnaround planning proposes waiving confined-space entry on a 3-phase separator featuring a 5 mm internal glass-flake lining and welded internal weir plates/demisters, substituting external PAUT NII.',
              dataReadout: 'Vessel: Glass-Flake Lined Separator + Internal Weirs | Proposal: External NII Only',
              questionAr: 'ما القرار الملزم لكبير المهندسين طبقاً لـ API 510 Cl. 6.5.2 و HOIS؟',
              questionEn: 'What ruling applies under API 510 & HOIS NII Best Practice?',
              optionsAr: [
                'رفض اعتماد NII بديلاً كاملاً للدخول: الموجات فوق الصوتية الخارجية لن تكشف تفكك التبطين الإيبوكسي (Holiday/Blistering) ولا تآكل الألواح والحواجز الداخلية الملحومة، ويجب فتحه وفحصه بصرياً وبكاشف المسام الكهربائي عالي الجهد (Holiday Test) من الداخل',
                'اعتماد NII بزيادة الكسب 12 dB لرؤية البلاستيك',
                'الاكتفاء بمسبار تيار دوامي من الخارج',
                'تجاهل التبطين طالما الجدار الكربوني سميك حالياً',
              ],
              optionsEn: [
                'REJECT NII as sole inspection: external PAUT cannot inspect internal glass-flake lining integrity (delamination/blisters/holidays) or uncoupled internal baffles/demisters — internal visual & spark test entry is mandatory',
                'Approve NII by raising PAUT gain +12 dB',
                'Substitute external Eddy Current alone',
                'Ignore internal coating if steel shell is thick',
              ],
              correctIndex: 0,
              governingClause: 'API 510 Cl. 6.5.2.1 & HOIS NII Guidelines',
              explanationAr: 'الشرط الذهبي لنجاح NII هو فحص كل عنصر يؤثر في السلامة؛ لا تستطيع أي أداة خارجية فحص سلامة تبطين عازل أو حواجز مفكوكة داخل تيار سائل.',
              explanationEn: 'NII is restricted when internal non-metallic linings or non-shell mechanical internals (weirs, trays, demisters) govern integrity or corrosion protection.',
            },
          ],
        },
        quizId: 'q_api3_ta_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'تردد الفشل الكمي API 581', nameEn: 'Quantitative PoF (API 581)', formula: 'PoF(t) = gff × D_f(t) × F_MS', noteAr: 'تردد فشل أساس × عامل تلف × معامل الإدارة', noteEn: 'Generic frequency × Damage factor × Mgmt factor' },
      { nameAr: 'انحراف فتح صمام الأمان', nameEn: 'PRD Set Drift %', formula: 'Drift% = (P_as_received − P_set) / P_set × 100', noteAr: 'تفاوت الضبط القياسي ASME ≤ ±3%', noteEn: 'Exceeding API 520/576 tolerances shortens test interval' },
    ],
    practicalSkillsChecklist: [
      { id: 'a3-rbi', skillAr: 'إعادة معيرة معاملات PoF/CoF عند اختراق نوافذ التشغيل IOW', skillEn: 'Re-calibrate quantitative API 581 RBI risk ranks following API 584 IOW breaches', codeStandard: 'API 580/581/584', importance: 'mandatory' },
      { id: 'a3-nii', skillAr: 'إقرار ملفات أهلية NII وبرامج خفض فترات العمرات بأمان هندسي', skillEn: 'Issue defensible NII vs internal-entry governance packages for turnaround scopes', codeStandard: 'API 510 / HOIS', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'API RP 581 — Risk-Based Inspection Methodology (Quantitative Core)', author: 'API', standardOrPublisher: 'American Petroleum Institute' },
      { title: 'API RP 584 — Integrity Operating Windows & API RP 576 — Pressure-Relieving Devices', author: 'API', standardOrPublisher: 'API' },
    ],
  },
];
