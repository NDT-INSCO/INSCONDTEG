import { CurriculumLevel } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const WELDING_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_weld_1: {
    technicalSummaryAr:
      'منهجية مراقبة الوثائق الحرارية والإجرائية في اللحام: التمييز بين WPS/PQR/WPQ وفق ASME IX، وضبط الدخل الحراري والتسخين المسبق لمنع التشققات الهيدروجينية.',
    technicalSummaryEn:
      'Procedural welding quality assurance: distinguishing WPS/PQR/WPQ per ASME IX, calculating pass heat input, and controlling preheat/interpass temperatures.',
    reviewNoteAr: 'مراجعة المستوى الأول: متغيرات ASME Section IX الأساسية وحساب الدخل الحراري.',
    reviewNoteEn: 'Welding Level 1 review: ASME Sec IX Essential Variables and arc heat-input equations.',
    explanationSections: [
      {
        titleAr: '١. مثلث الوثائق الحاكم في مشاريع اللحام (PQR – WPS – WPQ)',
        titleEn: '1. The Qualification Document Triad (PQR, WPS, WPQ)',
        bodyAr:
          'الـ PQR هو «سجل التجربة المعملية» الحقيقي غير القابل للتعديل يوثق القيم المقاسة أثناء لحام عينة التأهيل ونتائج الشد والانحناء؛ أما الـ WPS فهو «تعليمات العمل الميدانية» المشتقة من الـ PQR؛ أما الـ WPQ فهي «رخصة اللحّام الفردي» لإثبات مهارته ضمن حدود وضعيته وسمكه.',
        bodyEn:
          'PQR is the immutable record of actual coupon welding parameters and destructive test results; WPS translates those bounds into production shop instructions; WPQ certifies an individual welder’s manual skill within position, process, and filler F-number rules.',
        pitfallAr:
          'تغيير القطب من منخفض الهيدروجين (E7018, F-No. 4) إلى قطب سيلولوزي (E6010, F-No. 3) يبدّل F-Number وقد يُبطل تأهيل اللحّام والـ WPS!',
        pitfallEn:
          'Switching from low-hydrogen E7018 (F-No. 4) to cellulosic E6010 (F-No. 3) changes F-Number limits and can disqualify both WPQ and procedure!',
      },
    ],
    workedExamples: [
      {
        id: 'ex_weld1_hi',
        titleAr: 'مثال حسابي: حساب الدخل الحراري لـ SMAW بجهد 24 V وتيار 135 A وطول تمريرة 180 mm في 54 ثانية',
        titleEn: 'Worked Example: Calculating Weld Heat Input from Field Stopwatch & Amps/Volts',
        scenarioAr:
          'استغرق اللحّام 54 ثانية لحام خرزة طولها 180 mm بعملية SMAW (η = 0.8) عند جهد 24 V وتيار 135 A. هل يطابق WPS الذي يشترط حد دخل حراري 0.65–1.15 kJ/mm؟',
        scenarioEn:
          'A welder deposits a 180 mm SMAW pass (η = 0.8) in 54 seconds at 24 V and 135 A. Does this comply with a WPS Heat Input window of 0.65–1.15 kJ/mm?',
        formula: 'S = (L / t_sec) × 60   |   HI = η × (V × I × 60) / (1000 × S)',
        stepsAr: [
          'سرعة السير بالدقيقة: S = (180 / 54) × 60 = 200 mm/min.',
          'طاقة القوس: AE = (24 × 135 × 60) / (1000 × 200) = 0.972 kJ/mm.',
          'الدخل الحراري الفعلي (η = 0.8): HI = 0.972 × 0.8 = 0.778 kJ/mm.',
        ],
        stepsEn: [
          'Travel speed S = (180 / 54) × 60 = 200 mm/min.',
          'Arc energy AE = (24 × 135 × 60) / (1000 × 200) = 0.972 kJ/mm.',
          'Heat Input (η = 0.8) = 0.972 × 0.8 = 0.778 kJ/mm.',
        ],
        conclusionAr: 'تقع القيمة بأمان داخل النطاق المطلوب 0.65–1.15 kJ/mm.',
        conclusionEn: 'Compliant inside the 0.65–1.15 kJ/mm WPS window.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec IX (QW-200, QW-250, QW-350)',
      codeRoleAr: 'إدراك جداول المتغيرات: QW-253..256 للإجراء و QW-353..356 للحّام، والفصل بين المتغير الأساسي والتكميلي وغير الأساسي.',
      codeRoleEn: 'Navigating ASME Sec IX variables: Essential (requalifies PQR), Supplementary Essential (with Impact testing), and Non-Essential (editable on WPS).',
      editionNoteAr: 'في ASME Sec IX QW-452: نجاح لحّام في اختبار 6G على أنبوب يؤهله لكل الأوضاع 1G–4G و 5G.',
      editionNoteEn: 'Under ASME IX QW-452, passing a 6G pipe coupon qualifies all welding positions.',
      clauseGuide: [
        {
          clause: 'ASME Sec IX QW-402 / QW-403 / QW-409',
          codeName: 'Variable Classification',
          titleAr: 'المتغيرات الأساسية مقابل غير الأساسية',
          titleEn: 'Essential vs Non-Essential Variables',
          ruleAr: 'تغيير P-Number أو حذف PWHT متغير أساسي يبطل PQR؛ أما تغيير زاوية الشطفة فغير أساسي ويكفي تعديله في WPS.',
          ruleEn: 'Changing base metal P-Number or omitting qualified PWHT demands a new PQR, while bevel geometry edits are Non-Essential.',
        },
      ],
      drills: [
        {
          id: 'drill_weld_1',
          titleAr: 'تدريب ASME IX: فحص وضعية اللحام المؤهلة في الموقع',
          titleEn: 'Code Handling Drill: WPQ Position Limit (2G vs 5G)',
          scenarioAr:
            'يحمل لحّام بطاقة WPQ مؤهلة في وضع 2G على أنبوب بعملية SMAW. كلّفه المشرف بلحام أنبوب مثبّت أفقياً في وضع 5G (فوق الرأس والعمودي).',
          scenarioEn:
            'A welder holds a WPQ qualified strictly in 2G pipe position using SMAW, and is assigned to weld a fixed horizontal pipe butt weld (5G position).',
          dataReadout: 'WPQ Qualified: 2G Only | Assigned Joint: Fixed 5G Pipe',
          questionAr: 'ما القرار الصحيح لمفتش اللحام طبقاً لجدول ASME Sec IX QW-461.9؟',
          questionEn: 'What ruling must the Welding Inspector issue per ASME Sec IX Table QW-461.9?',
          optionsAr: [
            'منع اللحام فوراً: تأهيل 2G يؤهل فقط 1G و 2G ولا يؤهل الأوضاع العمودية أو فوق الرأس في 5G',
            'السماح لأن 2G يؤهل كل أوضاع الأنابيب',
            'السماح بشرط رفع التيار 20 أمبير',
            'تعديل البطاقة يدوياً إلى 5G دون اختبار',
          ],
          optionsEn: [
            'Stop work: Table QW-461.9 limits 2G strictly to flat (1G) and horizontal (2G); vertical/overhead 5G requires 5G or 6G qualification',
            'Permit because 2G qualifies all pipe positions',
            'Permit after raising amps by 20 A',
            'Hand-amend WPQ to 5G without practical test',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec IX Table QW-461.9',
          explanationAr: 'وفق جدول QW-461.9: وضع 2G يؤهل 1G و 2G فقط؛ بينما وضع 5G يشمل العمودي وفوق الرأس ويستلزم 5G أو 6G.',
          explanationEn: 'Table QW-461.9 limits 2G qualification to 1G/2G; 5G progression requires 5G or 6G certification.',
        },
      ],
    },
  },
  mod_weld_2: {
    technicalSummaryAr:
      'التمييز التشخيصي لعيوب اللحام المظهرية والداخلية وربطها بمقاييس اللحام وجداول القبول AWS D1.1 و ISO 5817.',
    technicalSummaryEn:
      'Diagnostic mastery of weld discontinuities paired with precision gauging and AWS D1.1 / ISO 5817 acceptance tables.',
    reviewNoteAr: 'مراجعة المستوى الأول: تصنيف العيوب وأسباب حدوثها وتطبيق AWS D1.1 Table 6.1.',
    reviewNoteEn: 'Welding Level 1 review: Discontinuity causes and AWS D1.1 Table 6.1 thresholds.',
    explanationSections: [
      {
        titleAr: '١. آليات نشوء العيوب وكيف يمنعها الفحص المسبق Fit-Up',
        titleEn: '1. Root Causes of Weld Discontinuities & Fit-Up Prevention',
        bodyAr:
          'أكثر من 60% من عيوب الجذر تنشأ قبل إطلاق القوس بسبب عدم المحاذاة Hi-Lo أو ضيق فتحة الجذر أو الصدأ. وبعد اللحام تُفحص حافتا درز اللحام (Weld Toes) لكشف التراكب (Overlap) أو التحزّز الحافي (Undercut) لأنها مراكز تركيز إجهاد تبدأ منها شقوق الكلال.',
        bodyEn:
          'Over 60% of root failures trace to poor fit-up: excessive Hi-Lo misalignment, tight root gap, or oxide scale. Post-weld, inspect weld toes closely for Overlap and Undercut—sharp stress risers that initiate fatigue cracks.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_weld2_fillet',
        titleAr: 'مثال حسابي: تحويل ساق لحام الزاوية إلى الحلق النظري Throat',
        titleEn: 'Worked Example: Theoretical Throat from Measured Fillet Leg Size',
        scenarioAr:
          'يطلب التصميم حلقاً فعلياً لا يقل عن a = 5.6 mm، بينما قاس المفتش الساق z = 7.0 mm.',
        scenarioEn:
          'Drawing specifies min theoretical throat a ≥ 5.6 mm. Fillet gauge reads leg size z = 7.0 mm.',
        formula: 'Throat (a) = 0.707 × Leg Size (z)',
        stepsAr: [
          'الحلق الفعلي: a = 0.707 × 7.0 = 4.95 mm (< 5.6 mm المطلوبة).',
          'أقل ساق مطلوبة: z_req = 5.6 / 0.707 = 7.92 mm ≈ 8.0 mm.',
        ],
        stepsEn: [
          'Actual throat: a = 0.707 × 7.0 = 4.95 mm (< 5.6 mm required).',
          'Minimum leg required: z_req = 5.6 / 0.707 = 7.92 mm (~8 mm leg).',
        ],
        conclusionAr: 'اللحام ناقص الحجم ويتطلب تمريرة تقوية إضافية تحت الإجراء.',
        conclusionEn: 'Undersized fillet weld requiring an additional reinforcement pass.',
      },
    ],
    codeTraining: {
      primaryCode: 'AWS D1.1 Table 6.1 (Static vs Cyclic) / ISO 5817 Level B, C, D',
      codeRoleAr: 'التمييز بين المنشآت الثابتة Static والدورية Cyclic والأنبوبية Tubular عند قراءة جدول 6.1.',
      codeRoleEn: 'Navigating AWS D1.1 Table 6.1 across Static, Cyclic, and Tubular load classes.',
      editionNoteAr: 'تشدد ISO 5817 تصاعدياً من D إلى C إلى B الأشد صرامة.',
      editionNoteEn: 'ISO 5817 stringency scales D -> C -> B (strictest).',
      clauseGuide: [
        {
          clause: 'AWS D1.1 Table 6.1',
          codeName: 'Visual Weld Criteria',
          titleAr: 'ضوابط التحزّز الحافي (Undercut) الساكن مقابل الدوري',
          titleEn: 'Static vs Cyclic Undercut Rules',
          ruleAr: 'في الثابتة ≤ 1 mm (أو 2 mm لطول ≤ 50 mm)، وفي الدورية المتعامدة مع الإجهاد الأساسي ≤ 0.25 mm فقط!',
          ruleEn: 'Static loads permit ≤ 1 mm undercut; cyclic tension transverse to weld axis caps undercut at 0.25 mm max.',
        },
      ],
      drills: [
        {
          id: 'drill_weld_2',
          titleAr: 'تدريب AWS D1.1: تقييم فوهة قوس مفرغة Crater Pipe وتحزّز حافي بعمق 0.8 mm',
          titleEn: 'Code Handling Drill: Crater Pit & 0.8 mm Undercut under AWS D1.1',
          scenarioAr: 'في عمود هيكل ثابت (Static, 20 mm) وفق AWS D1.1، سُجلت حفرة فوهة Crater Pipe بطول 4 mm مع تحزّز حافي بعمق 0.8 mm.',
          scenarioEn: 'On a 20 mm static building column under AWS D1.1, visual check finds a 4 mm piping porosity crater pit plus 0.8 mm undercut.',
          dataReadout: 'Structure: Static | Crater Pit: 4 mm | Undercut: 0.8 mm',
          questionAr: 'ما الحكم الكودي الصحيح طبقاً لـ AWS D1.1 Table 6.1؟',
          questionEn: 'How do these evaluate under AWS D1.1 Table 6.1?',
          optionsAr: [
            'قبول التحزّز الحافي 0.8 mm (< 1.0 mm في المنشآت الثابتة)، ولكن رفض وإصلاح فوهة الـ Crater Pipe لأن أي نقص مقطع بالفوهة غير مقبول',
            'قبول العيبين معاً',
            'رفض التحزّز الحافي وقبول الفوهة',
            'ترك الاثنين دون توثيق',
          ],
          optionsEn: [
            'Undercut (0.8 mm ≤ 1 mm static cap) is acceptable, but unfilled Crater / Piping Porosity is REJECTED for repair',
            'Accept both conditions',
            'Reject undercut and accept unfilled crater',
            'Leave both undocumented',
          ],
          correctIndex: 0,
          governingClause: 'AWS D1.1 Table 6.1',
          explanationAr: 'يلزم AWS D1.1 امتلاء المقطع الفعلي للحام دون حفرة فوهية أو مسامية أنبوبية غير محكومة، بينما 0.8 mm أقل من حد 1.0 mm للمنشآت الساكنة.',
          explanationEn: 'Unfilled craters violating cross-section must be repaired, while 0.8 mm undercut passes the 1.0 mm static threshold.',
        },
      ],
    },
  },
};

export const weldingLevels: CurriculumLevel[] = [
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'مفتش لحام أول (Level 1)',
    nameEn: 'Welding Inspector Level 1',
    academicStageAr: 'أساسيات فحص اللحام وتدقيق WPS',
    academicStageEn: 'Welding inspection fundamentals & WPS auditing',
    targetRoleAr: 'فحص الوصلات اللحامية وضبط التجهيز والدخل الحراري',
    targetRoleEn: 'Inspect welded joints, fit-up geometry, and pass heat input',
    prerequisitesAr: 'خبرة في اللحام ومعرفة بالقياس البصري',
    prerequisitesEn: 'Welding experience and basic visual metrology',
    trainingHours: 60,
    experienceMonths: 6,
    internationalCerts: ['AWS CWI Associate', 'CSWIP 3.0'],
    applicableCodes: ['AWS D1.1', 'ASME IX'],
    responsibilitiesAr: [
      'فحص بصري وتوثيق اللحامات وفق WPS المعتمد',
      'مراجعة بطاقات اللحامين WPQ وفحص أبعاد تجهيز الوصلات Hi-Lo',
    ],
    responsibilitiesEn: [
      'Visual inspection and weld documentation per approved WPS',
      'Verify welder qualifications (WPQ) and joint fit-up tolerances',
    ],
    modules: applyModuleTeachingPatches(
      [
        {
          id: 'mod_weld_1',
          titleAr: 'الوحدة WELD-1: مراجعة إجراءات اللحام WPS/PQR وحساب الدخل الحراري',
          titleEn: 'Module WELD-1: WPS/PQR Qualification & Heat Input Control',
          duration: '30 ساعة (15 نظري + 15 عملي)',
          topicsAr: [
            'المتغيرات الأساسية وغير الأساسية والتكميلية وفق كود ASME Section IX',
            'حساب الدخل الحراري (HI = V × I × 60 / 1000 S) وتأثيره على منطقة التأثر الحراري HAZ',
            'التحقق من شهادات تأهيل اللحامين (WPQ) ونطاق السماكات والأوضاع المعتمدة (1G–6G)',
            'ضبط التسخين المسبق (Preheat) ودرجة الحرارة البينية (Interpass)',
          ],
          topicsEn: [
            'Essential, non-essential, and supplementary variables per ASME Section IX',
            'Heat input calculation (HI = V × I × 60 / 1000 S) and metallurgical impact on HAZ',
            'Auditing Welder Performance Qualifications (WPQ) thickness and position ranges (1G–6G)',
            'Monitoring preheat and maximum interpass temperature limits',
          ],
          learningOutcomesAr: [
            'يدقق مطابقة المتغيرات الميدانية لبنود إجراء اللحام WPS قبل وأثناء اللحام',
            'يحسب الدخل الحراري الفعلي لكل تمريرة ويتحقق من الحدود الميتالورجية',
          ],
          learningOutcomesEn: [
            'Audit field welding parameters against approved WPS limits before and during welding',
            'Compute pass-by-pass heat input and enforce metallurgical toughness limits',
          ],
          quizId: 'weld-wps-q1',
        },
        {
          id: 'mod_weld_2',
          titleAr: 'الوحدة WELD-2: تفتيش عيوب الوصلات الملحومة ومعايير قبول AWS D1.1',
          titleEn: 'Module WELD-2: Weld Joint Discontinuities & AWS D1.1 Acceptance',
          duration: '30 ساعة (12 نظري + 18 عملي)',
          topicsAr: [
            'فحص التجهيز قبل اللحام: زاوية الشطف، فتحة الجذر، وعدم المحاذاة (Hi-Lo)',
            'تصنيف عيوب اللحام: المسامية، قصور الانصهار البيني، شوائب الخبث، التحزّز الحافي (Undercut)، والشقوق',
            'معايير القبول البصري والبعدي وفق AWS D1.1 Table 6.1 و ISO 5817',
            'إعداد تقارير عدم المطابقة (NCR) ومتابعة إجراءات الإصلاح وإعادة الفحص',
          ],
          topicsEn: [
            'Pre-weld fit-up verification: bevel angle, root opening, root face, and Hi-Lo misalignment',
            'Classification of weld discontinuities: porosity, LOF, slag, undercut, and cracks',
            'Visual and dimensional acceptance criteria per AWS D1.1 Table 6.1 and ISO 5817',
            'Issuing Non-Conformance Reports (NCR) and supervising weld repair procedures',
          ],
          learningOutcomesAr: [
            'يقيم عيوب اللحام السطحية والهندسية ويصدر حكم القبول أو الرفض وفق AWS D1.1',
            'يوثق خريطة اللحام (Weld Map) ويربط كل وصلة برقم اللحام وتقارير NDT',
          ],
          learningOutcomesEn: [
            'Evaluate surface and geometric weld flaws against AWS D1.1 acceptance tables',
            'Maintain traceable weld maps linking joints, welder stamps, and NDE reports',
          ],
          quizId: 'weld-aws-q2',
        },
      ],
      WELDING_L1_PATCHES
    ),
    keyFormulas: [
      { nameAr: 'حساب الدخل الحراري', nameEn: 'Heat Input', formula: 'HI = η × (V × I × 60) / (1000 × S)', noteAr: 'S سرعة السير بـ mm/min و η معامل الكفاءة', noteEn: 'S in mm/min, HI in kJ/mm' },
      { nameAr: 'حلق لحام الزاوية النظري', nameEn: 'Fillet Weld Throat', formula: 'a = 0.707 × z', noteAr: 'z مقاس ساق اللحام المتساوي', noteEn: 'Equal leg length times cos(45°)' },
    ],
    practicalSkillsChecklist: [
      { id: 'w1-fitup', skillAr: 'تدقيق شطفة وفتحة جذر و Hi-Lo بمقياس Hi-Lo و Bridge Cam', skillEn: 'Verify fit-up bevel, gap, and Hi-Lo misalignment with calibrated gauges', codeStandard: 'AWS D1.1', importance: 'mandatory' },
      { id: 'w1-wpq', skillAr: 'التحقق من مطابقة وضع وقطر وسماكة WPQ اللحام', skillEn: 'Audit welder WPQ thickness, position, and F-number envelopes', codeStandard: 'ASME Sec IX', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'AWS D1.1 Structural Welding Code — Steel', author: 'AWS', standardOrPublisher: 'American Welding Society' },
      { title: 'ASME Section IX — Welding and Brazing Qualifications', author: 'ASME', standardOrPublisher: 'ASME' },
    ],
  },
  // LEVEL 2 WELDING
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني (مفتش لحام معتمد — CSWIP 3.1 / CWI Senior)',
    nameEn: 'Welding Inspector Level 2 (CSWIP 3.1 / Senior CWI)',
    academicStageAr: 'ميتالورجيا اللحام، شاهد اختبارات PQR، وحوكمة الإصلاحات والأكواد المتعددة',
    academicStageEn: 'Weldability Metallurgy, Destructive PQR Witness & Multi-Code Weld Evaluation',
    targetRoleAr: 'شهد تأهيل إجراءات PQR وتفسير الاختبارات الميكانيكية، حساب الكربون المكافئ، وضبط إصلاحات اللحام',
    targetRoleEn: 'Witness PQR coupons and mechanical testing, calculate carbon equivalent & preheat curves, and govern repair welding',
    prerequisitesAr: 'اعتماد Level 1 / CSWIP 3.0 مع خبرة ميدانية ≥ 24 شهراً',
    prerequisitesEn: 'Welding Level 1 with ≥ 24 months documented field experience',
    trainingHours: 80,
    experienceMonths: 24,
    internationalCerts: ['CSWIP 3.1 Welding Inspector', 'AWS CWI Part B/C Endorsed'],
    applicableCodes: ['ASME Sec IX', 'ASME B31.3', 'API 1104', 'EN 1011-2', 'AWS D1.1'],
    responsibilitiesAr: [
      'شهادة ومراقبة تنفيذ اختبارات تأهيل الإجراءات PQR وفحص عينات الشد والثني والصدم Charpy',
      'حساب الكربون المكافئ CEV و Pcm لتحديد التسخين المسبق الآمن وتفادي التشقق البارد HICC',
      'التحكم في رقم الفيريت FN في لحامات الفولاذ المقاوم للصدأ والدوبلكس وإدارة إصلاح اللحام',
    ],
    responsibilitiesEn: [
      'Witness PQR welding and evaluate tensile, guided bend, macro-etch, and Charpy impact compliance',
      'Compute IIW CEV & Ito-Bessyo Pcm to enforce preheat envelopes against hydrogen cracking',
      'Monitor Ferrite Number (FN) in stainless/duplex welds and enforce max repair attempt caps',
    ],
    modules: [
      {
        id: 'mod_weld_2_met',
        titleAr: 'الوحدة WELD-2.1: ميتالورجيا قابلية اللحام (CEV / Pcm)، رقم الفيريت، وتأهيل PQR',
        titleEn: 'Module WELD-2.1: Weldability (CEV/Pcm), Ferrite Balance & PQR Witnessing',
        duration: '40 ساعة (20 نظري + 20 حسابات ومجهر)',
        topicsAr: [
          'معادلتا الكربون المكافئ IIW (CEV) و Ito-Bessyo (Pcm) وتأثيرهما على تشقق الهيدروجين البارد (HICC)',
          'التفريق بين التشقق الساخن (Solidification) وضبط نسبة الفيريت 3–8 FN في 308L و 35–65% في Duplex',
          'متطلبات الاختبارات التدميرية في ASME IX PQR (QW-150 الشد، QW-160 الثني الموجه بدون تشقق > 3.2 mm، QW-170 الصدم)',
        ],
        topicsEn: [
          'IIW Carbon Equivalent (CEV) and Ito-Bessyo (Pcm) calculations predicting HAZ hardenability',
          'Preventing hot cracking via Ferrite Number (3–8 FN austenitic; 30–70% in Duplex 2205)',
          'Witnessing ASME IX PQR destructive checks: tensile (QW-150), guided bends (QW-160 max 3.2 mm), Charpy (QW-170)',
        ],
        learningOutcomesAr: [
          'يحسب CEV لثلاث سبائك ويحدد متطلب التسخين المسبق وتخفيض الهيدروجين حسب EN 1011-2',
          'يقيّم نتائج ثني PQR ومخطط الفيريت في اللحام الأوستنيتي والمزدوج ويقرر الاعتماد',
        ],
        learningOutcomesEn: [
          'Calculate CEV/Pcm from MTR ladle analysis to set safe preheat and low-hydrogen controls',
          'Audit guided bend specimen opening limits and duplex ferrite content for PQR sign-off',
        ],
        technicalSummaryAr:
          'تطوير المفتش إلى مهندس قادر على تدقيق علم المعادن وتأهيل الاختبارات التدميرية والوقاية الاستباقية من التشققات.',
        technicalSummaryEn:
          'Elevating inspectors to weld metallurgy practitioners who diagnose cracking mechanisms and audit PQR lab validity.',
        reviewNoteAr: 'مراجعة المستوى الثاني: معادلات CEV/Pcm وشروط نجاح الثني في ASME IX QW-163.',
        reviewNoteEn: 'Welding Level 2 review: CEV weldability thresholds and ASME IX QW-163 bend acceptance.',
        explanationSections: [
          {
            titleAr: '١. متى ينكسر معدن اللحام بسبب غياب الفيريت (Hot Cracking) أو زيادة الفيريت؟',
            titleEn: '1. Hot Solidification Cracking vs Sigma Embrittlement in Stainless Welds',
            bodyAr:
              'يتطلب لحام الأوستنيتي 304L/316L وجود كمية صغيرة من الدلتا-فيريت (3–8 FN) لإذابة الكبريت والفوسفور ومنع التشقق الساخن أثناء التجمد؛ فإن هبط FN للصفر تشقق خط المركز فوراً، وإذا ارتفع أو طال بقاء الوصلة عند 600–850°C تحول الفيريت إلى طور سيجما الهش.',
            bodyEn:
              'Austenitic stainless welds require 3–8 FN delta-ferrite to dissolve sulfur/phosphorus impurities and avoid centerline hot cracking. Conversely, prolonged holding between 600–850°C transforms excess ferrite into brittle Sigma phase.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_weld2_cev',
            titleAr: 'مثال حسابي: حساب الكربون المكافئ CEV من شهادة المادة EN 10204 3.1',
            titleEn: 'Worked Example: Computing IIW Carbon Equivalent (CEV) from MTR Chemistry',
            scenarioAr:
              'تحمل شهادة MTR التحليل: C=0.21%, Mn=1.40%, Cr=0.30%, Mo=0.15%, V=0.04%, Ni=0.25%, Cu=0.15%. احسب قيمة CEV.',
            scenarioEn:
              'An MTR reports: C=0.21%, Mn=1.40%, Cr=0.30%, Mo=0.15%, V=0.04%, Ni=0.25%, Cu=0.15%. Compute IIW CEV.',
            formula: 'CEV = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15',
            stepsAr: [
              'Mn/6 = 1.40 / 6 = 0.233',
              '(Cr+Mo+V)/5 = 0.49 / 5 = 0.098',
              '(Ni+Cu)/15 = 0.40 / 15 = 0.027 ⇒ CEV = 0.21 + 0.233 + 0.098 + 0.027 = 0.568.',
            ],
            stepsEn: [
              'Mn/6 = 0.233 | (Cr+Mo+V)/5 = 0.098 | (Ni+Cu)/15 = 0.027.',
              'CEV = 0.21 + 0.233 + 0.098 + 0.027 = 0.568.',
            ],
            conclusionAr: 'بما أن CEV = 0.57 > 0.45، فالمادة عالية القابلية للتصلد؛ يلزم تسخين مسبق ≥150–200°C وإلكترودات H4.',
            conclusionEn: 'CEV = 0.57 requires strict preheat (≥150–200°C) and low-hydrogen H4 consumables.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec IX QW-150 / QW-163 & AWS D1.1 Annex H',
          codeRoleAr: 'التحقق من معايير القبول المخبري لعينات PQR (فتح الشق في الثني ≤ 3.2 mm ومكافئ الشد).',
          codeRoleEn: 'Auditing laboratory PQR acceptance thresholds (QW-163 bend openings and tensile UTS floor).',
          editionNoteAr: 'وفق QW-163 لا يُحسب الشقّ عند زاوية العينة ما لم يتجاوز الحد أو يظهر قصور انصهار بيني.',
          editionNoteEn: 'Corner cracks on bend coupons are excluded under QW-163 unless tied to LOF or slag.',
          clauseGuide: [
            {
              clause: 'ASME Sec IX QW-163',
              codeName: 'Guided Bend Acceptance',
              titleAr: 'حدود فتح العيوب في عينات الثني الموجه',
              titleEn: 'Guided Bend Surface Opening Limits',
              ruleAr: 'يُرفض تأهيل PQR إذا أظهرت أي عينة ثني شقّاً مفتوحاً يتجاوز 3.2 mm (1/8 in.) في أي اتجاه.',
              ruleEn: 'Guided bend coupons fail PQR qualification if any convex surface crack/opening exceeds 3.2 mm (1/8 in.).',
            },
          ],
          drills: [
            {
              id: 'drill_weld_2_met',
              titleAr: 'تدريب PQR Witness: فحص نتائج شد وثني لعينة تأهيل',
              titleEn: 'Code Handling Drill: Auditing Tensile & Side-Bend Crack Length',
              scenarioAr:
                'في مختبر تأهيل PQR لصفيحة SA-516 Gr. 70 (حد أدنى 485 MPa): اجتازت عينة الشد عند 505 MPa، لكن عينة الثني الجانبي أظهرت فتحة بطول 4.0 mm في خط الانصهار.',
              scenarioEn:
                'During SA-516 Gr. 70 PQR witness (min UTS = 485 MPa): tensile breaks cleanly at 505 MPa, yet one Side Bend exhibits a 4.0 mm open LOF tear.',
              dataReadout: 'Base Min UTS: 485 MPa | Tensile: 505 MPa | Side Bend Tear: 4.0 mm',
              questionAr: 'ما القرار النهائي لمفتش المستوى الثاني؟',
              questionEn: 'What ruling must the Welding Inspector issue for this PQR?',
              optionsAr: [
                'رفض PQR بالكامل: عيب 4.0 mm في الثني الجانبي يتخطى الحد الأقصى 3.2 mm في ASME Sec IX QW-163',
                'اعتماد PQR لأن اختبار الشد حقق أعلى من 485 MPa',
                'اعتماد القيمة بخصم 10% من السمك المؤهل',
                'حذف عينة الثني التالفة',
              ],
              optionsEn: [
                'FAIL / REJECT PQR: 4.0 mm fusion tear exceeds ASME IX QW-163’s rigid 3.2 mm (1/8 in.) bend limit',
                'Pass PQR because tensile passed 485 MPa',
                'Approve PQR with reduced thickness',
                'Discard the failed bend coupon',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec IX QW-153 & QW-163',
              explanationAr: 'لنجاح PQR يجب استيفاء جميع العينات الشدية والانحنائية معاً؛ فتح 4.0 mm يفوق حد 3.2 mm القانوني.',
              explanationEn: 'Every required tensile and bend coupon must pass; a 4.0 mm tear exceeds QW-163’s 3.2 mm cap.',
            },
          ],
        },
        quizId: 'q_weld2_met_pack',
      },
      {
        id: 'mod_weld_2_codes',
        titleAr: 'الوحدة WELD-2.2: حوكمة إصلاح اللحام المتكرر وتطبيق معايير API 1104 و ASME B31.3',
        titleEn: 'Module WELD-2.2: Multi-Code Weld Acceptance (API 1104 / B31.3) & Repair Governance',
        duration: '40 ساعة (15 نظري + 25 حالات كود وإصلاح)',
        topicsAr: [
          'إجراءات إصلاح اللحام: حدود نسبة الحفر إلى الطول (≤ 20–30%) وعدد محاولات الإصلاح المسموحة (Max 2 Repairs)',
          'مقارنة معايير الخطوط البترولية (API 1104 Sec 9) مقابل أنابيب العمليات (ASME B31.3) وأوعية الضغط (ASME VIII)',
          'التحقق من إزالة العيب بـ MT/PT داخل تجويف الحفر قبل إعادة اللحام',
        ],
        topicsEn: [
          'Repair welding governance: cumulative excavation length caps, max re-repair attempts (typically 2), and cut-out rules',
          'Cross-code disposition drills comparing API 1104 Sec 9 vs ASME B31.3 Table 341.3.2 vs ASME VIII UW-51',
          'Pre-repair excavation discipline: carbon-arc gouging, complete grinding cleanup, and MT/PT proof prior to re-weld',
        ],
        learningOutcomesAr: [
          'يقيّم طلبات إصلاح اللحامات ويحدد متى يُمنع الإصلاح ويُفرض القص الكامل (Cut-out)',
          'يتقن استخراج حدود العيوب بدقة من API 1104 و B31.3 مع مراعاة نوع الخدمة',
        ],
        learningOutcomesEn: [
          'Authorize compliant weld excavations and enforce mandatory joint cut-out when repair limits trigger',
          'Cross-reference API 1104 and B31.3 acceptance clauses accurately across service tiers',
        ],
        technicalSummaryAr:
          'منع استنزاف متانة منطقة HAZ عبر حوكمة إصلاحات اللحام والانتقال السلس بين معايير API 1104 و ASME.',
        technicalSummaryEn:
          'Preventing HAZ thermal embrittlement through strict weld repair controls and multi-code acceptance fluency.',
        reviewNoteAr: 'مراجعة المستوى الثاني: قواعد الإصلاح المتكرر لـ API 1104 Sec 10.',
        reviewNoteEn: 'Welding Level 2 review: API 1104 Sec 10 repair limits and groove inspection prior to re-welding.',
        explanationSections: [
          {
            titleAr: '١. لماذا يضع الكود حداً صارماً على تكرار إصلاح نفس البقعة؟',
            titleEn: '1. Metallurgical Damage of Repeated Weld Repairs in the Same Spot',
            bodyAr:
              'إعادة تجويف وإصلاح نفس الموضع عدة مرات تُخضع منطقة HAZ لدورة حرارية قاسية ترفع الإجهادات المتبقية وتسبب نمو الحبيبات وتكسر مقاومة الصدم؛ لذا تفرض API 1104 و مواصفات المصافي حصر الإصلاح في نفس الموضع بمرتين كحد أقصى.',
            bodyEn:
              'Repeatedly gouging and re-welding the same zone drives severe tensile restraint and coarsens HAZ grains. Refinery specs and API 1104 Sec 10 therefore restrict same-location repairs and prohibit unapproved crack repairs.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_weld2_repair',
            titleAr: 'مثال تطبيقي: حساب نسبة طول الإصلاح المسموحة في وصلة أنبوب محيطها 960 mm',
            titleEn: 'Worked Example: Max Allowable Repair Length on a 960 mm Pipe Circumference',
            scenarioAr:
              'تحدد المواصفة ألا يتجاوز إجمالي أطوال الحفر للإصلاح 20% من المحيط (960 mm). ظهرت 3 مناطق خبث بأطوال 75 mm و 85 mm و 55 mm.',
            scenarioEn:
              'Project spec caps single-weld cumulative repair at 20% of circumference (960 mm). NDE locates 75 mm, 85 mm, and 55 mm excavations.',
            stepsAr: [
              'الحد الأقصى للإصلاح: 0.20 × 960 = 192 mm.',
              'إجمالي الطول المطلوب: 75 + 85 + 55 = 215 mm (> 192 mm).',
            ],
            stepsEn: [
              'Max permitted repair total: 0.20 × 960 = 192 mm.',
              'Proposed sum: 75 + 85 + 55 = 215 mm (22.4% > 20%).',
            ],
            conclusionAr: 'ارفض الإصلاح الجزئي واطلب قص الوصلة كاملةً (Full Joint Cut-Out).',
            conclusionEn: 'Reject partial repair and mandate Full Joint Cut-Out and re-welding.',
          },
        ],
        codeTraining: {
          primaryCode: 'API 1104 Section 10 (Repair) & Section 9 / ASME B31.3 Cl. 328.6',
          codeRoleAr: 'قواعد إجراء الإصلاح في API 1104 ومستوى تأهيل التجويف قبل إعادة اللحام.',
          codeRoleEn: 'Governing API 1104 Sec 10 qualified repair procedure rules vs general joint rejection.',
          editionNoteAr: 'في API 1104: لا يُصلح الشقّ في خطوط النقل الرئيسية إلا بإجراء إصلاح مؤهل مخصوص وموافقة الشركة.',
          editionNoteEn: 'Under API 1104 Sec 10, cracks may be repaired ONLY when explicitly authorized under a separately qualified repair WPS.',
          clauseGuide: [
            {
              clause: 'API 1104 Clause 10.2',
              codeName: 'Crack Repair Control',
              titleAr: 'القيود القانونية على إصلاح الشقوق في الأنابيب',
              titleEn: 'Restrictions on Repairing Weld Cracks',
              ruleAr: 'لا يُسمح بإصلاح الشقوق إلا بموافقة الشركة المالكة وبتطبيق إجراء إصلاح مؤهل (Qualified Repair Procedure).',
              ruleEn: 'Cracks shall not be repaired unless expressly authorized by the Company using a separately qualified repair procedure.',
            },
          ],
          drills: [
            {
              id: 'drill_weld_2_rep',
              titleAr: 'تدريب API 1104 Sec 10: إصلاح شقّ طولي في خط غاز دون موافقة أو فحص تجويف',
              titleEn: 'Code Handling Drill: Unauthorized Crack Excavation Under API 1104',
              scenarioAr: 'رصد التصوير الإشعاعي شقّاً بطول 18 mm في جذر وصلة خط غاز X65. قام المقاول بحفره وإعادة لحامه بـ WPS الإنتاج الأساسي دون إذن الشركة أو فحص التجويف بـ MT.',
              scenarioEn: 'RT detects an 18 mm root crack in an X65 transmission pipeline weld. Without Company authorization or groove MT inspection, the crew gouges and re-welds with original WPS.',
              dataReadout: 'Defect: 18 mm Crack | Pipe: X65 | Action: Re-welded with Original WPS',
              questionAr: 'ما قائمة المخالفات الجسيمة وفق API 1104 Section 10؟',
              questionEn: 'Which violations mandate joint cut-out under API 1104 Section 10?',
              optionsAr: [
                'يُحظر إصلاح الشقوق دون موافقة الشركة؛ غياب إجراء إصلاح مؤهل منفصل؛ وغياب فحص MT/PT لتأكيد إزالة جذر الشقّ ← قرار Cut-Out إجباري',
                'العمل مقبول لأن الخندق أُعيد لحامه بنفس WPS المؤهل',
                'يكفي فحص RT بعد الإصلاح لإغلاق المشكلة',
                'الشقوق دون 25 mm تُصلح تلقائياً',
              ],
              optionsEn: [
                'Cracks require Company authorization, a separate qualified Repair Procedure, and groove removal verification via MT/PT — mandate Cut-Out',
                'Acceptable because original WPS covers repairs',
                'Final RT resolves all issues',
                'Cracks under 25 mm qualify for automatic repair',
              ],
              correctIndex: 0,
              governingClause: 'API 1104 Section 10.2 & 10.3',
              explanationAr: 'اللحام التعديلي يتطلب تحكماً مختلفاً عن الإنتاج؛ لذا يفرض API 1104 تأهيل Repair WPS مستقل وموافقة كتابية على أي شقّ قبل الحفر.',
              explanationEn: 'Repairs face higher restraint; API 1104 forbids unapproved crack repairs and requires separate Repair Procedure qualification.',
            },
          ],
        },
        quizId: 'q_weld2_codes_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'الكربون المكافئ القياسي (IIW CEV)', nameEn: 'IIW Carbon Equivalent', formula: 'CEV = C + Mn/6 + (Cr+Mo+V)/5 + (Ni+Cu)/15', noteAr: 'CEV > 0.45 تتطلب تحكماً في التسخين المسبق والهيدروجين', noteEn: 'Above ~0.45 requires preheat/low-hydrogen controls' },
      { nameAr: 'بارامتر Ito-Bessyo (Pcm)', nameEn: 'Pcm Parameter (Modern TMCP Steels)', formula: 'Pcm = C + Si/30 + (Mn+Cu+Cr)/20 + Ni/60 + Mo/15 + V/10 + 5B', noteAr: 'أدق في سبائك الأنابيب الحديثة منخفضة الكربون', noteEn: 'Preferred for low-carbon TMCP pipeline steels' },
    ],
    practicalSkillsChecklist: [
      { id: 'w2-pqr', skillAr: 'شهادة اختبار PQR ومراجعة عينات الشد والثني والصدم وفق ASME IX', skillEn: 'Witness PQR testing and audit tensile/bend/Charpy coupon compliance', codeStandard: 'ASME Sec IX', importance: 'mandatory' },
      { id: 'w2-fn', skillAr: 'قياس رقم الفيريت (FN) في لحام أوستنيتي ومزدوج Duplex', skillEn: 'Measure Ferrite Number on austenitic and duplex welds within spec limits', codeStandard: 'AWS A4.2 / ISO 8249', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'ASME Section IX — Welding, Brazing, and Fusing Qualifications', author: 'ASME', standardOrPublisher: 'ASME' },
      { title: 'Welding Metallurgy (2nd Ed.)', author: 'Sindo Kou', standardOrPublisher: 'Wiley' },
    ],
  },
  // LEVEL 3 WELDING
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث (كبير مهندسي اللحام — CSWIP 3.2 / IWE / Welding Authority)',
    nameEn: 'Welding Engineer Level 3 (CSWIP 3.2 / Senior Welding Authority)',
    academicStageAr: 'تصميم لحامات DMW والتبطين المقاوم للتآكل، وتحقيقات تشقق الهياكل RCFA',
    academicStageEn: 'Dissimilar Metal Weld Engineering, CRA Cladding & Structural Failure Forensics',
    targetRoleAr: 'اعتماد مصفوفات PQR المعقدة واللحام غير المتماثل، وقيادة تحقيقات تشقق الهياكل والتنازلات الهندسية',
    targetRoleEn: 'Design complex DMW/clad PQR matrices, lead welding failure forensics (RCFA), and arbitrate code concessions',
    prerequisitesAr: 'حمل شهادة CSWIP 3.1 / CWI مع خبرة ≥ 48 شهراً في التصنيع والإنشاء',
    prerequisitesEn: 'CSWIP 3.1 / CWI with 48 months structural/pressure experience',
    trainingHours: 96,
    experienceMonths: 48,
    internationalCerts: ['CSWIP 3.2 Senior Welding Inspector', 'IIW International Welding Engineer (IWE)', 'AWS SCWI'],
    applicableCodes: ['ASME Sec IX', 'ASME Sec VIII', 'API RP 582', 'BS EN ISO 15614-1', 'API 571'],
    responsibilitiesAr: [
      'إعداد مصفوفة إجراءات اللحام للمشاريع الكبرى بما يشمل السبائك غير المتماثلة DMW والـ Buttering',
      'التحقيق الهندسي في التشققات المتأخرة (Lamellar Tearing, Reheat Cracking)',
      'تفسير نصوص الأكواد المتعارضة وإقرار إجراءات التنازلات الهندسية',
    ],
    responsibilitiesEn: [
      'Architect project Welding Procedure Matrices including Buttering & Inconel Dissimilar Metal Welds',
      'Lead forensic Root Cause Failure Analysis on lamellar tearing and reheat cracking',
      'Formulate and defend code deviation engineering justifications',
    ],
    modules: [
      {
        id: 'mod_weld_3_eng',
        titleAr: 'الوحدة WELD-3.1: تصميم لحامات السبائك غير المتماثلة DMW والتبطين المقاوم للتآكل',
        titleEn: 'Module WELD-3.1: Engineering Dissimilar Metal Welds (DMW), Buttering & CRA Cladding',
        duration: '48 ساعة هندسية متقدمة',
        topicsAr: [
          'مشكلة هجرة الكربون والاختلاف الحراري (CTE) في لحام الفولاذ الكربوني/Cr-Mo مع الفولاذ الأوستنيتي واختيار أسلاك النيكل ERNiCr-3',
          'تصميم الطبقة التمهيدية المبطِّنة (Buttering Layer) وإجراء PWHT للجزء الفولاذي قبل اللحام النهائي بالفولاذ الأوستنيتي',
          'السيطرة على التخفيف (Dilution) في تبطين الأوعية بـ 309L + 316L وفق ASME IX QW-214',
        ],
        topicsEn: [
          'Mitigating carbon migration & thermal expansion mismatch via nickel-base fillers (ERNiCr-3)',
          'Designing Buttering layer sequences so ferritic PWHT occurs prior to closure welding to austenitic piping',
          'Dilution control on Schaeffler diagrams for CRA cladding under ASME IX QW-214',
        ],
        learningOutcomesAr: [
          'يصمم خطوات التبطين واللحام غير المتماثل DMW دون إنتاج مارتنسيت هش أو تحسيس للأوستنيتي',
          'يدير تأهيل بطانات التآكل بـ QW-214 ويحدد عمق أخذ عينة التحليل الكيميائي المطلوب',
        ],
        learningOutcomesEn: [
          'Specify nickel-alloy DMW & buttered PWHT sequences avoiding carbon migration embrittlement',
          'Qualify Corrosion-Resistant Weld Overlays per ASME IX QW-214 chemical & bend mandates',
        ],
        technicalSummaryAr:
          'حل أعقد مشاكل التوصيل بين المعادن المتباينة حرارياً ومعدنياً لمنع انهيار الوصلات الانتقالية عند درجات الحرارة المرتفعة.',
        technicalSummaryEn:
          'Preventing catastrophic transition-joint failure across dissimilar metals via thermal expansion balancing and dilution engineering.',
        reviewNoteAr: 'مراجعة المستوى الثالث: ضوابط ASME IX QW-214 للتبطين و API RP 582 للوصلات الانتقالية.',
        reviewNoteEn: 'Welding Level 3 review: ASME IX QW-214 CRA overlay and API RP 582 DMW guidelines.',
        explanationSections: [
          {
            titleAr: '١. لماذا يفرض API RP 582 سلك النيكل (ERNiCr-3) بدلاً من E309L فوق 315°C؟',
            titleEn: '1. Why High-Temp DMWs Specify Nickel Fillers (ERNiCr-3) Over E309L Above 315°C',
            bodyAr:
              'عند تشغيل وصلة كربون/Cr-Mo ملحومة بأوستنيتي 309L فوق 315°C، ينتج فرق التمدد الحراري الكبير (12 مقابل 18 ×10⁻⁶/°C) إجهادات قص عالية مع هجرة الكربون، مما يشق خط الانصهار؛ بينما يمنح معدن النيكل ERNiCr-3 معامل تمدد وسيطاً ويوقف هجرة الكربون.',
            bodyEn:
              'When ferritic pipe is joined to 304H with E309L above 315°C, CTE mismatch (12 vs 18 ×10⁻⁶/°C) concentrates cyclic shear along a carbon-depleted ferritic fusion line. Nickel filler ERNiCr-3 holds an intermediate CTE (~14 ×10⁻⁶/°C) and blocks carbon migration.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_weld3_dilution',
            titleAr: 'مثال حسابي: حساب نسبة التخفيف في أول طبقة تبطين 309L فوق كربون ستيل',
            titleEn: 'Worked Example: Cr/Ni Equivalents After 25% Dilution on First Cladding Pass',
            scenarioAr:
              'قوس تبطين E309L (Cr_eq=25%, Ni_eq=13%) يترسب بتخفيف 25% فوق كربون ستيل (Cr_eq=0.5%, Ni_eq=6.0%). احسب Cr_eq و Ni_eq النهائيين.',
            scenarioEn:
              'An E309L cladding layer (Cr_eq=25%, Ni_eq=13%) fuses at 25% dilution onto carbon steel (Cr_eq=0.5%, Ni_eq=6.0%). Compute resultant Cr_eq and Ni_eq.',
            formula: 'C_final = D × C_base + (1 - D) × C_filler',
            stepsAr: [
              'Cr_eq النهائي = (0.25 × 0.5) + (0.75 × 25) = 18.88%.',
              'Ni_eq النهائي = (0.25 × 6.0) + (0.75 × 13) = 11.25%.',
              'على مخطط Schaeffler يقع الناتج داخل منطقة الأوستنيت + ~5% فيريت الآمنة تماماً.',
            ],
            stepsEn: [
              'Cr_eq = (0.25 × 0.5) + (0.75 × 25) = 18.88%.',
              'Ni_eq = (0.25 × 6.0) + (0.75 × 13) = 11.25%.',
              'On Schaeffler diagram, (18.9, 11.3) falls cleanly inside Austenite + ~5% Ferrite.',
            ],
            conclusionAr: 'اختيار E309L كطبقة عازلة أولى يمنع تحول الحد إلى مارتنسيت هش رغم تخفيف 25%.',
            conclusionEn: 'E309L buffer absorbs 25% carbon-steel dilution cleanly without forming brittle martensite.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec IX QW-214 & API RP 582 (DMW / Buttering)',
          codeRoleAr: 'تطبيق قواعد التأهيل الكيميائي للتبطين المقاوم للتآكل (QW-453) وترتيب الـ Buttering.',
          codeRoleEn: 'Enforcing ASME Sec IX QW-214 / QW-453 overlay limits and API RP 582 DMW guidelines.',
          editionNoteAr: 'وفق QW-214: تُجرى اختبارات الثني الجانبي والتحليل الكيميائي وPT لتأهيل التبطين.',
          editionNoteEn: 'ASME IX QW-214 overlays require side-bend, PT, and depth-verified chemical analysis.',
          clauseGuide: [
            {
              clause: 'API RP 582 Cl. 6 & 9',
              codeName: 'Dissimilar Metal Welds',
              titleAr: 'مرحلة الـ Buttering بسلك النيكل قبل PWHT',
              titleEn: 'Nickel-Base DMWs & Pre-Weld Buttering',
              ruleAr: 'عند لزوم PWHT للجزء الفيريتي، يُنفَّذ التبطين التمهيدي (Buttering) بالنيكل ثم PWHT للفوهة الفيريتية منفردةً قبل وصلها بالفولاذ الأوستنيتي المقاوم للصدأ دون تسخين الأوستنيتي.',
              ruleEn: 'Apply nickel-alloy buttering, execute ferritic PWHT alone, then close-weld to austenitic stainless without sensitizing it.',
            },
          ],
          drills: [
            {
              id: 'drill_weld_3_eng',
              titleAr: 'تدريب Level III: ترتيب لحام فوهة Cr-Mo مع أنبوب 316H في 450°C',
              titleEn: 'Code Handling Drill: Sequencing P-No. 5A to 316H DMW With PWHT',
              scenarioAr:
                'مقاول يقترح لحام 316H مباشرة بفوهة P-No. 5A بسلك E309L ثم إدخال كامل الوصلة لفرن PWHT عند 730°C لخدمة عند 450°C.',
              scenarioEn:
                'A contractor proposes direct E309L welding of 316H pipe to a 2.25Cr-1Mo nozzle followed by 730°C furnace PWHT for 450°C service.',
              dataReadout: 'P-5A to 316H | Service = 450°C | Proposed: Direct E309L + 730°C PWHT',
              questionAr: 'ما أخطاء المقترح وما التسلسل الهندسي الصحيح؟',
              questionEn: 'Why must Level III reject this proposal and mandate Buttering/Nickel sequence?',
              optionsAr: [
                'مرفوض: 730°C تُحسس 316H وترسب سيجما و E309L يفشل حرارياً فوق 315°C؛ الصحيح Buttering بـ ERNiCr-3 على الفوهة ثم PWHT للفوهة وحدها ثم وصلها بـ 316H بـ ERNiCr-3 دون PWHT نهائي',
                'المقترح صحيح لأن 316H يتحمل الحرارة',
                'استبدال E309L بـ E7018',
                'تخفيض PWHT لـ P-5A إلى 400°C',
              ],
              optionsEn: [
                'REJECT: 730°C sensitizes 316H/forms sigma AND E309L fails CTE at 450°C; butter P-5A with ERNiCr-3, PWHT P-5A alone, then close-weld to 316H with ERNiCr-3',
                'Accept because 316H resists heat',
                'Use E7018 instead',
                'Lower P-5A PWHT to 400°C',
              ],
              correctIndex: 0,
              governingClause: 'API RP 582 & ASME Sec VIII UCS-56',
              explanationAr: 'الـ Buttering بسبائك النيكل يحمي الأوستنيتي من كارثة 730°C ويوفر توافق التمدد الحراري عند 450°C.',
              explanationEn: 'Nickel buttering + ferritic-only PWHT prevents 730°C sensitization while bridging CTE at 450°C.',
            },
          ],
        },
        quizId: 'q_weld3_eng_pack',
      },
      {
        id: 'mod_weld_3_forensic',
        titleAr: 'الوحدة WELD-3.2: تشريح انهيارات اللحام الإنشائية (التشقق الرقائقي وإعادة التسخين)',
        titleEn: 'Module WELD-3.2: Forensic Weld Failure Analysis (Lamellar Tearing & Reheat Cracking)',
        duration: '48 ساعة استشارية وتشريحية',
        topicsAr: [
          'تشخيص التشقق الرقائقي (Lamellar Tearing) في وصلات T والحماية باختبار Z-Grade (ASTM A770 RA ≥ 25–35%)',
          'تشقق إعادة التسخين في سبائك الزحف Cr-Mo-V (Reheat Cracking) أثناء PWHT',
          'تحليل أسطح الكسر: علامات الشاطئ للكلال مقابل الأخاديد الهشة والتجويف المطيلي',
        ],
        topicsEn: [
          'Diagnosing Lamellar Tearing along MnS stringers in restrained T-joints vs Z-quality plate (RA ≥ 25–35%)',
          'Reheat / Stress Relief Cracking (SRC) in Cr-Mo-V steels during PWHT ramp',
          'Fractography: fatigue beach marks vs brittle cleavage vs ductile dimples',
        ],
        learningOutcomesAr: [
          'يميز مظهرياً ومجهرياً بين التشقق الرقائقي وتشقق الهيدروجين وتشقق إعادة التسخين',
          'يصيغ متطلب اختبار Z-Quality والتعديلات الهندسية لمنع التشقق الرقائقي',
        ],
        learningOutcomesEn: [
          'Differentiate lamellar tearing, reheat cracking, and hydrogen cold cracking via macro-profile',
          'Mandate through-thickness Z-quality testing (ASTM A770 / EN 10164) to prevent tearing',
        ],
        technicalSummaryAr:
          'المهارة العليا لاستشاري اللحام: تشريح اللحام المنهار لمعرفة السبب الجذري ومنع تكراره نهائياً.',
        technicalSummaryEn:
          'Forensic RCFA mastery decoding fracture surface evidence to eliminate recurring structural weld failures.',
        reviewNoteAr: 'مراجعة المستوى الثالث: اختبار تقليص المساحة عبر السماكة Z25/Z35 ومكافحة تشقق PWHT.',
        reviewNoteEn: 'Welding Level 3 review: ASTM A770 through-thickness ductility & reheat cracking prevention.',
        explanationSections: [
          {
            titleAr: '١. التشقق الرقائقي (Lamellar Tearing): لماذا يتمزق اللوح الأصلي على شكل درجات سُلم؟',
            titleEn: '1. Lamellar Tearing Step Morphology & Through-Thickness Prevention',
            bodyAr:
              'عند لحام وصلة T مقيدة بشدة، تشد إجهادات الانكماش الصفائح عبر السماكة Z فتنفصل شوائب MnS المسطحة لتكوين شقّ متدرّج أسفل الـ HAZ داخل المعدن الأساسي، ولا يفيد التسخين المسبق وحده في منعه!',
            bodyEn:
              'Heavy restrained T-welds pull through-thickness Z-strains that tear flattened MnS stringers into stepped terraced cracks right outside the HAZ in parent plate—preheat alone will not prevent it.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_weld3_rcfa',
            titleAr: 'مثال تشريحي: تحديد هوية كسر متدرج أسفل لحام T في لوح 65 mm',
            titleEn: 'Worked Example: Sub-HAZ Step Crack Under a 65 mm T-Joint Nozzle Pad',
            scenarioAr:
              'أظهر UT شقّاً متدرّجاً أفقياً بعمق 4 mm أسفل خط الانصهار في لوح سمكه 65 mm قبل التشغيل.',
            scenarioEn:
              'UT detects a stepped terraced crack 4 mm deep in parent metal beneath a heavy 65 mm nozzle T-weld prior to service.',
            stepsAr: [
              'التموضع داخل المعدن الأساسي + الشكل الدرجي يثبت التشقق الرقائقي Lamellar Tearing.',
              'الوقاية للتصنيع الجديد: صفائح Z35 (RA ≥ 35%) + تبطين مرن.',
            ],
            stepsEn: [
              'Parent-metal location + stepped terrace morphology confirms Lamellar Tearing.',
              'Redesign: ASTM A770 Z35 plate + ductile buttering.',
            ],
            conclusionAr: 'يلزم استبدال اللوح بدرجة Z35 وفحصه 100% بـ 0° UT قبل اللحام.',
            conclusionEn: 'Mandate Z35 grade steel and 100% 0° lamination UT scan prior to welding.',
          },
        ],
        codeTraining: {
          primaryCode: 'EN 10164 (Z15/Z25/Z35) / ASTM A770 / AWS D1.1 & API 571',
          codeRoleAr: 'تحديد متطلبات الألواح المقاومة للتمزق الرقائقي قبل الشراء وتفسير الفشل حسب API 571.',
          codeRoleEn: 'Specifying through-thickness Z-quality grades and RCFA disposition per API 571.',
          editionNoteAr: 'تشقق إعادة التسخين يهاجم سبائك Cr-Mo-V عند البطء عبر 500–650°C أثناء PWHT.',
          editionNoteEn: 'Reheat cracking strikes coarse-grained Cr-Mo-V HAZs during PWHT ramps.',
          clauseGuide: [
            {
              clause: 'EN 10164 / ASTM A770',
              codeName: 'Through-Thickness Ductility',
              titleAr: 'درجات Z25 و Z35 لمقاومة التمزق الرقائقي',
              titleEn: 'Z-Quality Reduction of Area Grades',
              ruleAr: 'الوصلات عالية التقييد في اتجاه Z تفرض فولاذ Z35 (متوسط RA ≥ 35% وبحد أدنى فردي ≥ 25%).',
              ruleEn: 'Heavily restrained T-joints require Z35 plate (≥35% average through-thickness reduction of area).',
            },
          ],
          drills: [
            {
              id: 'drill_weld_3_for',
              titleAr: 'تدريب تشريحي RCFA: تشخيص شقّ بعد PWHT في صفيحة Cr-Mo-V',
              titleEn: 'Code Handling Drill: Intergranular HAZ Cracking Right After PWHT',
              scenarioAr:
                'لحام فوهة Cr-Mo-V اجتاز 100% MT/UT قبل الفرن، وبعد PWHT عند 705°C ظهرت شقوق بين الحبيبات في HAZ عند حافة درز اللحام (Weld Toe) الحادّة غير المصقولة بالجلخ.',
              scenarioEn:
                'A Cr-Mo-V weld passed 100% MT/UT pre-furnace; after 705°C PWHT, intergranular cracks appear in coarse HAZ right at an unground sharp weld toe.',
              dataReadout: 'Alloy: Cr-Mo-V | Pre-PWHT: Clean | Post-PWHT Toe: Intergranular Cracks',
              questionAr: 'ما آلية الفشل المشخصة وما الوقاية الهندسية؟',
              questionEn: 'Identify the failure mechanism and engineering prevention:',
              optionsAr: [
                'تشقق إعادة التسخين (Reheat / Stress Relief Cracking): حدث لتركيز الإجهاد عند حافة درز اللحام الحادّة مع تصلّد داخل الحبيبات ← الحل صقل حافة درز اللحام (Weld Toe) بالجلخ لتصبح ملساء قبل PWHT',
                'تشقق تجمد ساخن من القوس الكهربائي',
                'مسامية هيدروجين سطحي أثناء التبريد بالفرن',
                'تمزق رقائقي بارد',
              ],
              optionsEn: [
                'Reheat / Stress Relief Cracking (SRC): intragranular carbide strengthening vs stress at unground weld toe; prevent by smooth-grinding weld toes pre-PWHT',
                'Weld pool hot cracking',
                'Hydrogen gas porosity',
                'Room-temp lamellar tearing',
              ],
              correctIndex: 0,
              governingClause: 'API 571 Cl. 3.56 (Reheat Cracking)',
              explanationAr: 'الظهور الحصري بعد PWHT في Cr-Mo-V حول تركيز إجهاد حاد عند الـ Weld Toe يثبت تشقق إعادة التسخين 100%.',
              explanationEn: 'Post-PWHT intergranular cracking inside coarse Cr-Mo-V HAZs at an unground toe is classic Reheat Cracking.',
            },
          ],
        },
        quizId: 'q_weld3_for_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'معادلة التخفيف المعدني في التبطين', nameEn: 'Weld Overlay Dilution Formula', formula: 'C_weld = D × C_base + (1 - D) × C_filler', noteAr: 'حساب التركيب الفعلي للطبقة الأولى من التبطين', noteEn: 'Computes alloy dilution of first overlay pass' },
    ],
    practicalSkillsChecklist: [
      { id: 'w3-dmw', skillAr: 'إعداد إجراء تبطين DMW بـ Buttering ومعالجة حرارية متسلسلة', skillEn: 'Specify sequential nickel buttering + ferritic PWHT prior to austenitic closure', codeStandard: 'API RP 582', importance: 'mandatory' },
      { id: 'w3-rcfa', skillAr: 'توصيف شقّ ميداني بين Lamellar Tearing و SRC و HICC', skillEn: 'Perform failure fractography separation and author preventive design changes', codeStandard: 'API 571', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'API RP 582: Welding Guidelines for the Chemical, Oil, and Gas Industries', author: 'API', standardOrPublisher: 'API Publishing' },
      { title: 'ASM Handbook Vol. 11: Failure Analysis and Prevention', author: 'ASM', standardOrPublisher: 'ASM International' },
    ],
  },
];
