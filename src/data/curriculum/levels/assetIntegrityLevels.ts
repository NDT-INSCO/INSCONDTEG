import { CurriculumLevel } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const ASSET_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_integrity_1: {
    technicalSummaryAr:
      'المدخل المتكامل لسلامة الأصول والعمليات: صياغة معادلة المخاطر (PoF × CoF)، بناء مصفوفة 5×5 لتوجيه فحوصات NDT نحو أعلى 20% من الأصول خطورة، واستيعاب مستويات الصلاحية للخدمة API 579-1 الثلاثة.',
    technicalSummaryEn:
      'Asset Integrity foundations: Risk = PoF × CoF matrix ranking, focusing high-accuracy NDT onto the risk-driving 20% of hardware, and API 579-1 / ASME FFS-1 Levels 1, 2, and 3.',
    reviewNoteAr: 'مراجعة المستوى الأول: الفارق بين تخفيض احتمالية الفشل PoF عبر التفتيش وبقاء عواقب الفشل CoF ثابتة بالطبيعة.',
    reviewNoteEn: 'Asset Integrity Level 1 review: How inspection lowers PoF uncertainty while CoF reflects fluid/inventory hazard.',
    explanationSections: [
      {
        titleAr: '١. متى تُفعّل الصلاحية للخدمة API 579 بدلاً من الإيقاف التلقائي؟',
        titleEn: '1. Engineering Disposition: When FFS Saves Safe Hardware Without Risk',
        bodyAr:
          'الأكواد التصميمية (ASME VIII) تفترض معدناً مثالياً دون عيوب؛ أما في الخدمة فتظهر نقر أو انبعاج أو تصدع. يوفر كود API 579-1 تقييماً هرمياً يبدأ من قواعد سريعة حذرة (Level 1)، فإذا فشلت لا يُهدم الوعاء فوراً بل يُرقى لـ Level 2 (حسابات متقدمة بالسمك الفعلي) ثم Level 3 (عناصر محدودة FEA).',
        bodyEn:
          'New-construction codes assume pristine steel, whereas aged plant equipment accumulates local thinning, dents, and cracks. API 579-1 steps safely through conservative Level 1 screening, detailed Level 2 calculations, and FEA Level 3 modeling before triggering costly replacements.',
        pitfallAr:
          'الاعتقاد بأن الفحص الدوري يخفض "عواقب الفشل CoF"؛ الفحص لا يغير طبيعة الغاز السام أو القابل للانفجار، بل يقلل "احتمالية الفشل PoF" عبر الكشف المبكر.',
        pitfallEn:
          'Confusing PoF vs CoF: NDT never alters hazardous inventory toxicity or pressure energy (CoF)—it lowers Probability of Failure (PoF) by reducing uncertainty.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_int1_risk',
        titleAr: 'مثال تطبيقي: ترتيب أولويات وحدتين على مصفوفة مخاطر API 580',
        titleEn: 'Worked Example: Prioritizing Two Refinery Assets on an API 580 5×5 Risk Matrix',
        scenarioAr:
          'لديك معدتان: (A) خزان ماء تبريد منخفض الضغط، PoF عالٍ جداً (4/5) بسبب التآكل الميكروبي، و CoF منخفض جداً (1/5). و(B) خط غاز حامضي 15% H2S، PoF متوسط (3/5)، و CoF كارثي عالٍ (5/5). أي معدة تتصدر خطة التفتيش المتقدم العاجلة؟',
        scenarioEn:
          'Compare Asset A (cooling-water line: PoF 4/5, CoF 1/5) vs Asset B (15% H2S sour gas header: PoF 3/5, CoF 5/5). Which takes highest priority for Tier-A NDT?',
        formula: 'Risk Score = PoF Rank × CoF Rank (Plus High-Consequence Tiebreaker)',
        stepsAr: [
          'المعدة A (ماء تبريد): Risk = 4 × 1 = 4 (منخفض إلى متوسط رغم التآكل العالي).',
          'المعدة B (غاز H2S قاتل): Risk = 3 × 5 = 15 (عالٍ جداً يهدد الأرواح!).',
        ],
        stepsEn: [
          'Asset A: Risk = 4 × 1 = 4 (Low-Medium financial annoyance).',
          'Asset B: Risk = 3 × 5 = 15 (High/Critical safety & environmental risk).',
        ],
        conclusionAr: 'يتركز الجهد الأعلى من PAUT و ET و WFMT فوراً على الخط B (H2S) قبل A، لأن الخطر هو حاصل ضرب الاحتمال في فداحة العاقبة.',
        conclusionEn: 'Focus immediate Tier-A NDE resources onto Asset B despite Asset A having higher corrosion likelihood.',
      },
    ],
    codeTraining: {
      primaryCode: 'API RP 580 (RBI), API RP 584 (IOWs) & API 579-1 / ASME FFS-1',
      codeRoleAr: 'إدارة تدرج مستويات API 579 (1 -> 2 -> 3) ومراقبة تجاوزات التشغيل الحرجة IOW كخط دفاع أول.',
      codeRoleEn: 'Applying API 580 qualitative risk matrices and API 579 tiered assessment progression rules.',
      editionNoteAr: 'في API 579-1: تقييم البثور والترقق الهيدروجيني (Blisters & HIC — Part 7) يتطلب قياس المدى والموقع بدقة بـ UT قبل اختيار المستوى.',
      editionNoteEn: 'API 579-1 Part 7 (HIC/Blisters) mandates accurate UT lamination depth and spread mapping prior to FFS calculation.',
      clauseGuide: [
        {
          clause: 'API RP 580 Sec 4 & 10',
          codeName: 'Risk-Driven NDE Focus',
          titleAr: 'تركيز التفتيش على الأصول الحاملة للخطر (Pareto 80/20)',
          titleEn: 'Concentrating NDE Inspection on Risk Drivers',
          ruleAr: 'لا تُوزّع ميزانية التفتيش بالتساوي على كل المعدات؛ تُوجَّه الطرق المتقدمة للأصول ذات المخاطر المرتفعة وتُخفض على المعدات منخفضة الخطر.',
          ruleEn: 'Allocate rigorous volumetric NDE to high-risk equipment driving plant risk while optimizing intervals on benign low-risk utilities.',
        },
      ],
      drills: [
        {
          id: 'drill_int_1',
          titleAr: 'تدريب API 579: وعاء رسب في اختبار المستوى الأول (Level 1 FFS) لوجود تآكل محلي قرب 0.85 t_min',
          titleEn: 'Code Handling Drill: Vessel Fails Conservative Level 1 FFS Screening',
          scenarioAr:
            'فحص مهندس صيانة منطقة تآكل محلي على وعاء باستخدام جداول ومنحنيات API 579 المستوى الأول (Level 1) فظهرت النتيجة "غير مطابق — فشل Level 1". طلب مدير الإنتاج إرسال أمر شراء وعاء جديد فوراً.',
          scenarioEn:
            'An engineer evaluates a corroded shell pocket using simplified API 579 Level 1 screening curves and gets "Does Not Meet Level 1". Plant management prepares to order an emergency vessel replacement.',
          dataReadout: 'Part 5 Level 1 Screening: FAIL | Remaining Sound Shell Surroundings: Intact',
          questionAr: 'ما الخطوة الهندسية المنهجية قبل طلب الاستبدال وفق فلسفة API 579-1؟',
          questionEn: 'What step does API 579-1 prescribe before scrapping the vessel?',
          optionsAr: [
            'ترقية التقييم إلى المستوى الثاني (Level 2 FFS) بإجراء مسح شبكة سماكة تفصيلي CTP وإدخال بيانات الحمل والضغط الدقيقة (أو Level 3 FEA)، لأن المستوى الأول شديد التحفظ بطبيعته وليس حكماً نهائياً بالفشل المادي',
            'إعدام الوعاء فوراً لأن فشل Level 1 يعني انفجاره خلال ساعات',
            'رفع ضغط التشغيل للتأكد من عدم الانفجار',
            'إلغاء الفحص بـ API 579 والاكتفاء بالدهان',
          ],
          optionsEn: [
            'Advance the evaluation to Level 2 (detailed CTP grid + engineering stress math) or Level 3 (FEA) because Level 1 includes large screening conservatism and its failure does not mean unsafe operation',
            'Scrap vessel immediately since Level 1 failure equals imminent rupture',
            'Hydro-test to 2× MAWP blindly',
            'Coat over corrosion to ignore API 579',
          ],
          correctIndex: 0,
          governingClause: 'API 579-1 / ASME FFS-1 Section 2.4 (Assessment Levels)',
          explanationAr: 'الترقية من Level 1 -> Level 2 -> Level 3 هي قلب فلسفة API 579؛ في أكثر من 60% من الحالات يجتاز الوعاء المستوى الثاني بأمان بفضل رفع هامش التحفظ المبسط.',
          explanationEn: 'API 579 is built specifically so equipment failing conservative Level 1 screening can be rigorously re-evaluated via Level 2/3 before costly replacement.',
        },
      ],
    },
  },
  mod_integrity_2: {
    technicalSummaryAr:
      'الجمع الاحترافي بين الوصول الآمن بالحبال الصناعية (IRATA ICOP) ومهمات الفحص غير الإتلافي على المنصات البحرية والأبراج (DROPS، الحبلين المستقلين، و DNV-ST-E271 لـ Padeyes).',
    technicalSummaryEn:
      'Industrial Rope Access NDT execution per IRATA ICOP & ISO 22846: twin-rope redundancy, Level 3 rescue readiness, zero-drop DROPS tool tethering, and DNV 2.7-1 padeye inspection.',
    reviewNoteAr: 'مراجعة المستوى الأول: مبدأ الحبلين المستقلين ومنع سقوط الأجسام (DROPS) في الفحص المعلق.',
    reviewNoteEn: 'Asset Integrity Level 1 review: Independent twin-rope system and DROPS tool tethering.',
    explanationSections: [
      {
        titleAr: '١. دمج أجهزة NDT داخل نظام الحبلين دون الإخلال بمسافة الأمان أو الوزن',
        titleEn: '1. Integrating NDE Equipment Safely on Twin-Rope Suspension',
        bodyAr:
          'حمل جهاز PAUT وكتلة المعايرة وزجاجات المذيبات والسائل المخترق أثناء النزول على برج تقطير يضيف مخاطر تعثر وحوادث سقوط أجسام (Dropped Objects). يلزم ربط كل قطعة بحبل أمان مخصص لنقطة ارتكاز أو حزام الأدوات لا إلى حبل حياة الفني.',
        bodyEn:
          'Carrying a phased-array flaw detector, calibration block, couplant bottle, and aerosols on ropes introduces entanglement and DROPS fatality hazards. Every tool above ~0.5 kg must have an independent load-rated lanyard tethered to structural bags/harness loops, never interfering with backup devices.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_int2_rig',
        titleAr: 'مثال ميداني: تقدير حمل مرساة Y-Hang وبناء خطة استرداد لمصاب في برج بحري',
        titleEn: 'Worked Example: Pre-Descent IRATA Y-Hang Anchor & NDT Kit DROPS Audit',
        scenarioAr:
          'فريق من 3 فنيين (L3 + L1/NDT) يستعد لفحص لحامات فوهة على ارتفاع 38 متراً فوق منصة بحرية باستخدام جهاز UT وكتلة V2 و 2 علبة MT. وجد الفريق زاوية الحبلين في ربطة Y-Hang تساوي 135 درجة.',
        scenarioEn:
          'A 3-person crew (L3 supervisor + L1 NDT) prepares a 38 m offshore flare inspection carrying UT kit, V2 block, and aerosols. The anchor rig shows a Y-hang wide V-angle of 135°.',
        formula: 'Load per Anchor Leg = Total Load / [2 × cos(θ / 2)]',
        stepsAr: [
          'عند زاوية 135° يكون cos(67.5°) = 0.3827 ⇒ يحمل كل ساق مرساة 1 / (2 × 0.3827) = 1.31× الوزن الكلي (زيادة إجهاد خطيرة فوق 100% للوزن في كل ساق!).',
          'الحد الأقصى الآمن الموصى به في IRATA لزاوية Y-Hang هو ≤ 90° (وللضرورة القصوى < 120° مع إعادة توزيع).',
        ],
        stepsEn: [
          'At θ = 135°, cos(67.5°) = 0.3827 ⇒ each leg experiences 1.31× the suspended load!',
          'IRATA ICOP recommends keeping Y-hang anchor angles ≤ 90° (absolute ceiling < 120°) to avoid magnifying anchor leg tension.',
        ],
        conclusionAr: 'أعد تربيط المرساة لتصغير زاوية Y-Hang تحت 90° وتأكد من وجود مشرف L3 وطاقم تقييم مستعد للإنقاذ.',
        conclusionEn: 'Re-rig Y-hang anchors below 90° and verify L3 rescue readiness plus 100% tool lanyards before descent.',
      },
    ],
    codeTraining: {
      primaryCode: 'IRATA International Code of Practice (ICOP) / ISO 22846 & DROPS',
      codeRoleAr: 'تطبيق شروط الحبلين المستقلين (Working + Backup)، دور مشرف L3، وضبط مخاطر السقوط وتداخل الحقول الكهرومغناطيسية/الإشعاعية.',
      codeRoleEn: 'Enforcing IRATA ICOP twin-rope anchoring, L3 supervision mandates, and DROPS containment rules.',
      editionNoteAr: 'لا يجوز لفني IRATA Level 1 العمل معلقاً دون إشراف مباشر ومستمر من مشرف IRATA Level 3 قادر على تنفيذ الإنقاذ في الموقع.',
      editionNoteEn: 'IRATA Level 1 technicians may NEVER work on ropes without direct line-of-sight supervision and pre-rigged rescue capability led by an IRATA Level 3.',
      clauseGuide: [
        {
          clause: 'IRATA ICOP Part 2 (2.5 & 2.7)',
          codeName: 'Two-Person Team & L3 Rule',
          titleAr: 'منع العمل المنفرد وشرط الإشراف من المستوى الثالث',
          titleEn: 'Mandatory Minimum Team Size & Level 3 Supervision',
          ruleAr: 'يشترط وجود شخصين مؤهلين على الأقل في الموقع مع مشرف IRATA Level 3 متواجد وجاهز للإنقاذ طوال مدة وجود أي فني على الحبال.',
          ruleEn: 'Minimum two-technician team led by an on-site IRATA Level 3 Safety Supervisor with verified immediate rescue capability.',
        },
      ],
      drills: [
        {
          id: 'drill_int_2',
          titleAr: 'تدريب IRATA ICOP: إسناد العمل لفنييْن مستوى 1 فقط دون وجود مستوى 3 على البرج',
          titleEn: 'Code Handling Drill: Deploying Two Level 1 Rope NDT Techs While Level 3 Supervisor Leaves Site',
          scenarioAr:
            'توجّه فنيان IRATA Level 1 (للحام وفحص UT) على سقالة جدار خزان ارتفاع 30 متراً؛ وبعد تعليقهم، غادر مشرف IRATA Level 3 الموقع لمدة ساعتين لحضور اجتماع مكتبي، تاركاً اثنين Level 1 معاً على الحبال.',
          scenarioEn:
            'After rigging ropes on a 30 m tank wall, two IRATA Level 1 NDT technicians descend for UT mapping while the sole IRATA Level 3 Supervisor leaves site for 2 hours to attend an office meeting.',
          dataReadout: 'Active on Ropes: Two Level 1 Techs | On-Site L3 Supervisor: Absent (2 hrs)',
          questionAr: 'ما الإجراء الإلزامي فور علم مسؤول السلامة أو التفتيش بهذا الوضع؟',
          questionEn: 'What mandatory immediate action applies under IRATA ICOP Part 2?',
          optionsAr: [
            'وقف العمل وإصعاد الفنيين فوراً: المستوى الأول IRATA غير مصرح له بإعداد مرسى أو الإشراف أو الإنقاذ المعقد، ويُحظر أي عمل على الحبال في غياب المشرف المستوى الثالث IRATA L3 عن الموقع',
            'السماح بالاستمرار لأن وجود فنيين اثنين يكفي للسلامة',
            'استبدال مشرف IRATA بمشرف أعمال مدنية من الأرض عبر اللاسلكي',
            'السماح لـ 30 دقيقة فقط لإتمام اللحام الأخير',
          ],
          optionsEn: [
            'STOP WORK and bring technicians safely off ropes immediately: IRATA ICOP strictly requires continuous on-site presence of an IRATA Level 3 Safety Supervisor whenever rope access work is underway',
            'Permit work because two Level 1 techs can watch each other',
            'Substitute radio oversight by a ground civil foreman',
            'Finish the last 30 minutes before pausing',
          ],
          correctIndex: 0,
          governingClause: 'IRATA ICOP Part 2 Section 2.5 (Supervision)',
          explanationAr: 'المستوى الأول (L1) مقيد بتنفيذ المهام تحت إشراف مباشر ومستمر من المستوى الثالث (L3)؛ لو أصيب أحد الفنيين Level 1 بتعليق صدمي (Suspension Trauma) فإنه يحتاج إنقاذاً احترافياً خلال دقائق من مستوى مؤهل.',
          explanationEn: 'IRATA Level 1 personnel lack advanced rescue/rigging authorization; suspension trauma can become fatal within minutes without immediate Level 3 rescue capability on site.',
        },
      ],
    },
  },
};

export const assetIntegrityLevels: CurriculumLevel[] = [
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'مهندس / تقني سلامة أصول ووصول بالحبال (Level 1)',
    nameEn: 'Asset Integrity & Rope Access Specialist Level 1',
    academicStageAr: 'التفتيش المبني على المخاطر والصلاحية للخدمة والوصول بالحبال',
    academicStageEn: 'Risk-Based Inspection, Fitness-for-Service & IRATA Rope Access foundations',
    targetRoleAr: 'فحص وتقييم سلامة المنشآت العالية والبحرية وإدارة مخاطر التدهور',
    targetRoleEn: 'Assess asset risk matrices, initiate FFS checks, and perform twin-rope NDT access',
    prerequisitesAr: 'تأهيل NDT أو خلفية تفتيش صناعي',
    prerequisitesEn: 'NDT qualification or plant integrity familiarity',
    trainingHours: 60,
    experienceMonths: 6,
    internationalCerts: ['IRATA Level 1', 'API 580 Awareness / Practitioner'],
    applicableCodes: ['API 580', 'API 579-1 / ASME FFS-1', 'IRATA ICOP', 'DNV-ST-E271'],
    responsibilitiesAr: [
      'تقييم مصفوفة المخاطر RBI وتنفيذ مهام الفحص بالحبال بنظام الحبلين المستقلين',
      'التحقق من تأمين المعدات ضد السقوط DROPS وفحص عروات الرفع البحرية',
    ],
    responsibilitiesEn: [
      'Evaluate PoF/CoF risk ranks and perform twin-rope NDT inspections per IRATA ICOP',
      'Enforce dropped-object tool tethering (DROPS) and execute DNV 2.7-1 padeye NDE',
    ],
    modules: applyModuleTeachingPatches(
      [
        {
          id: 'mod_integrity_1',
          titleAr: 'الوحدة INT-1: التفتيش المبني على المخاطر (API 580 RBI) وتقييم الصلاحية للخدمة FFS',
          titleEn: 'Module INT-1: Risk-Based Inspection (API 580) & Fitness-for-Service (API 579)',
          duration: '30 ساعة (18 نظري + 12 دراسات حالة)',
          topicsAr: [
            'معادلة المخاطر الأساسية في API 580: الخطر = احتمالية الانهيار (PoF) × عواقب الانهيار (CoF)',
            'توجيه موارد NDT نحو الـ 20% من المعدات التي تمثل 80% من مخاطر المنشأة عبر مصفوفة المخاطر (5×5 Risk Matrix)',
            'مستويات تقييم الصلاحية للخدمة وفق API 579-1 / ASME FFS-1 (المستوى 1، 2، 3)',
          ],
          topicsEn: [
            'Core API 580 risk definition: Risk = Probability of Failure (PoF) × Consequence of Failure (CoF)',
            'Prioritizing NDE scopes on high-risk assets using 5×5 Risk Matrices and damage degradation rates',
            'API 579-1 / ASME FFS-1 assessment tiers: Level 1 screening, Level 2 detailed calculation, Level 3 FEA',
          ],
          learningOutcomesAr: [
            'يصنف المعدات على مصفوفة المخاطر ويحدد أولوية وطريقة التفتيش القادم لتخفيض احتمالية الفشل PoF',
            'يميز متى يُحال عيب موضعي لتقييم الصلاحية للخدمة API 579 بدلاً من الإيقاف الفوري',
          ],
          learningOutcomesEn: [
            'Rank static assets on an API 580 risk matrix and optimize NDE techniques to mitigate PoF',
            'Determine appropriate API 579-1 FFS assessment levels for local metal loss or weld flaws',
          ],
          quizId: 'integrity-rbi-q1',
        },
        {
          id: 'mod_integrity_2',
          titleAr: 'الوحدة INT-2: الوصول الصناعي بالحبال لإجراء الفحوصات اللاإتلافية وفق مدونة IRATA ICOP',
          titleEn: 'Module INT-2: Industrial Rope Access for NDT per IRATA ICOP',
          duration: '30 ساعة (10 نظري + 20 تدريب ميداني)',
          topicsAr: [
            'مبدأ الحماية المزدوجة المستقلة (Two-Rope Principle): حبل العمل Working Line وحبل الأمان Backup Safety Line',
            'دور ومؤهلات مشرف السلامة IRATA Level 3 وخطة الإنقاذ الفورية ومنع سقوط معدات الفحص (DROPS)',
            'فحص صلاحية الأربطة والحبال وأجهزة الكبح وتأمين أجهزة UT/PAUT/MT أثناء التعليق',
          ],
          topicsEn: [
            'IRATA ICOP twin-rope redundancy principle: independent anchored Working Line and Backup Line',
            'Mandatory IRATA Level 3 on-site supervision, rescue pre-rigging, and tool-lanyard drop prevention',
            'Pre-use inspection of harnesses, descenders, and backup devices when carrying UT/PAUT/MT kits aloft',
          ],
          learningOutcomesAr: [
            'يطبق اشتراطات الحبلين المستقلين وتأمين أجهزة الفحص ضد السقوط في المنشآت المرتفعة',
            'يتحقق من اكتمال تصريح العمل وخطة الإنقاذ وإشراف المستوى الثالث IRATA قبل بدء التعليق',
          ],
          learningOutcomesEn: [
            'Enforce independent twin-rope anchorage and dropped-object tethering for elevated NDE hardware',
            'Verify IRATA Level 3 supervision, rescue readiness, and pre-use gear checks before ascent',
          ],
          quizId: 'integrity-irata-q2',
        },
      ],
      ASSET_L1_PATCHES
    ),
    keyFormulas: [
      { nameAr: 'معادلة المخاطر API 580', nameEn: 'Risk Equation (API 580)', formula: 'Risk(t) = PoF(t) × CoF', noteAr: 'NDT يخفض PoF بتقليل عدم اليقين', noteEn: 'NDE mitigates PoF; design/inventory fixes CoF' },
      { nameAr: 'تضخم الشد في مرسى Y-Hang', nameEn: 'Y-Hang Leg Load Factor', formula: 'F_leg = W / (2 × cos(θ / 2))', noteAr: 'تجنب تجاوز 90°–120° بين الحبلين', noteEn: 'Keep anchor V-angle ≤ 90° to prevent overload' },
    ],
    practicalSkillsChecklist: [
      { id: 'in1-irata', skillAr: 'إجراء فحص ما قبل الصعود للعدة والحبال المزدوجة وخطاطيف تثبيت جهاز UT', skillEn: 'Verify harness/rope pre-use condition, twin independent anchors, and UT tool lanyards', codeStandard: 'IRATA ICOP', importance: 'mandatory' },
      { id: 'in1-rbi', skillAr: 'تصنيف 5 معدات مصنع على مصفوفة مخاطر 5×5 وتبرير ترتيب التفتيش', skillEn: 'Rank 5 plant assets on an API 580 5×5 PoF×CoF matrix and justify inspection order', codeStandard: 'API RP 580', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'IRATA International Code of Practice for Industrial Rope Access (ICOP)', author: 'IRATA', standardOrPublisher: 'IRATA International' },
      { title: 'API RP 580 — Risk-Based Inspection (3rd Ed.)', author: 'API', standardOrPublisher: 'American Petroleum Institute' },
    ],
  },
  // LEVEL 2 ASSET INTEGRITY
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني (مهندس تآكل خطوط الأنابيب وتكامل الوصول — Asset Integrity & Rope L2)',
    nameEn: 'Pipeline Integrity & Rope NDT Operations Specialist Level 2',
    academicStageAr: 'تقييم تآكل خطوط النقل B31G / RSTRENG، مسح الكاشطات الذكية ILI، وتنفيذ تفتيش IRATA L2 المعلق المعقد',
    academicStageEn: 'ASME B31G Pipeline Corrosion, Inline Inspection (ILI / MFL) Validation & Complex IRATA L2 Rigging',
    targetRoleAr: 'حساب ضغط الانفجار الآمن لخطوط الأنابيب، مطابقة شذوذات الـ ILI Dig Verification، وقيادة فرق الإنقاذ والتعليق المعقد لـ PAUT',
    targetRoleEn: 'Evaluate corroded linepipe per ASME B31G, manage ILI dig-up prove-up & ERF ranking, and rig complex IRATA L2 mid-rope / aid-climbing NDE',
    prerequisitesAr: 'حمل IRATA L1 + تأهيل سلامة أصول وخبرة ميدانية ≥ 24 شهراً',
    prerequisitesEn: 'Asset Integrity Level 1 / IRATA L1 with ≥ 24 months pipeline or offshore NDE experience',
    trainingHours: 70,
    experienceMonths: 24,
    internationalCerts: ['IRATA Level 2 Rope Access Technician', 'Pipeline Integrity / ASME B31G Analyst'],
    applicableCodes: ['ASME B31G', 'API 1163 (ILI)', 'API 579 Part 12 (Dents)', 'IRATA ICOP L2', 'ASME B31.8S'],
    responsibilitiesAr: [
      'حساب عامل فولياس (Folias Factor M) ونسبة ضغط التمزق المقدر ERF في خطوط النفط والغاز وفق Modified B31G',
      'مطابقة تقارير الكاشطات الذكية Inline Inspection (MFL/UT Pigs) عبر الحفر الميداني (Unity Plot) وتحديث POF',
      'تنفيذ تقنيات الإنقاذ والعبور بالحبال (Re-belays, Deviations, Aid Climbing, Tensioned Lines) لفرق فحص الهياكل البحرية',
    ],
    responsibilitiesEn: [
      'Compute Folias bulging factor M, safe burst pressure, and Estimated Repair Factor (ERF) under Modified ASME B31G',
      'Run API 1163 Inline Inspection (ILI) dig-verification Unity Plots reconciling MFL/UT tool calls with field laser/pit gauges',
      'Rig complex IRATA Level 2 re-belays, deviations, tensioned lines, and casualty haul rescues around offshore flare/jacket structures',
    ],
    modules: [
      {
        id: 'mod_integrity_2_rbi',
        titleAr: 'الوحدة INT-2.1: حسابات تآكل خطوط النقل ASME B31G (Folias / ERF) ومعايرة الكاشطات الذكية ILI',
        titleEn: 'Module INT-2.1: Pipeline Corrosion Burst Math (Modified B31G / ERF) & API 1163 ILI Dig Validation',
        duration: '36 ساعة (18 نظري + 18 حسابات وتحليل)',
        topicsAr: [
          'معادلة Modified ASME B31G (0.85 d/t) وحساب معامل انتفاخ فوليا M والضغط الآمن المتوقع P_safe',
          'ترتيب أولويات الصيانة عبر عامل الإصلاح المقدر ERF = MAOP / P_safe (استجابة فورية Immediate vs مقيدة زمنياً Scheduled)',
          'تقييم الانبعاجات والأخاديد الميكانيكية (Dents & Gouges / Mechanical Damage) ومخرجات الكاشطات الذكية ILI وفق API 1163',
        ],
        topicsEn: [
          'Modified ASME B31G (0.85 d/t area) equation, Folias bulging factor M, and safe operating pressure P_safe',
          'Ranking immediate vs scheduled dig repairs using Estimated Repair Factor ERF = MAOP / P_safe (ASME B31.8S)',
          'Mechanical damage gouge-in-dent lethality and API 1163 ILI tool tolerance Unity Plot verification (±10% wt at 80% POD)',
        ],
        learningOutcomesAr: [
          'يحسب Folias Factor و P_safe و ERF لحفر تآكل محوري طويل ويصدر قرار التخفيض الفوري للضغط MAOP',
          'يدقق تقرير الحفر الاستكشافي الميداني ضد تنبؤات الكاشطة الذكية MFL/UT لاكتشاف الانحياز الآلي (Tool Sizing Bias)',
        ],
        learningOutcomesEn: [
          'Compute exact Modified B31G Folias Factor M, safe pressure, and ERF on corroded pipeline segments',
          'Correlate field excavation laser/UT measurements against ILI run sizing reports per API 1163 Unity Plots',
        ],
        technicalSummaryAr:
          'تحويل مهندس السلامة من قارئ تقارير إلى محلل موثوقية خطوط نقل يمنع انفجارات الأنابيب عبر الرياضيات الميكانيكية الموثوقة.',
        technicalSummaryEn:
          'Mastering structural pipeline corrosion math and inline-inspection tool calibration to eliminate transmission ruptures.',
        reviewNoteAr: 'مراجعة المستوى الثاني: معادلات Modified B31G وخطورة الأخاديد داخل الانبعاج Dent + Gouge.',
        reviewNoteEn: 'Asset Integrity Level 2 review: Modified B31G 0.85 d/t rule, ERF ≥ 1.0 action, and Dent-with-Gouge peril.',
        explanationSections: [
          {
            titleAr: '١. لماذا يُعد الأخدود داخل انبعاج (Dent with Gouge / Stress Riser) أشد فتكاً من التآكل العام؟',
            titleEn: '1. Why a Mechanical Gouge Inside a Pipeline Dent Causes Instant Burst Failure',
            bodyAr:
              'الانبعاج الأملس الدائري وحده يعيد توزيع الإجهاد دون تمزق فوري في الفولاذ المرن؛ لكن عندما تكشط جرافة حفر التربة جدار الأنبوب فتصنع أخدوداً (Gouge) يتسبب في تصلب موضعي وتشققات دقيقة في قاع انبعاج (Dent)، تتمركز إجهادات الانحناء الدائري عند الحافة الحادة وتنهار الماسورة فجأة بضغط أقل من MAOP!',
            bodyEn:
              'A smooth plain dent often survives stable pressure, whereas an excavator scrape combining cold-worked micro-cracking (a Gouge) inside a Dent concentrates extreme bending strain at the notch root—triggering sudden brittle/ductile rupture well below normal operating pressure.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_int2_b31g',
            titleAr: 'مثال حسابي: تطبيق معادلة Modified B31G لتآكل محوري بطول 180 mm وعمق 4.0 mm',
            titleEn: 'Worked Example: Modified ASME B31G Safe Pressure & ERF Calculation',
            scenarioAr:
              'خط أنابيب API 5L X52 (SMYS = 358 MPa): القطر الخارجي D = 508 mm، سماكة الجدار t = 10.0 mm، MAOP = 6.2 MPa. كشف مسح UT الميداني تآكلاً محورياً بطول L = 180 mm وأقصى عمق d = 4.0 mm (d/t = 0.40). احسب Folias M و P_safe و ERF.',
            scenarioEn:
              'API 5L X52 line (SMYS = 358 MPa, D = 508 mm, t = 10.0 mm, MAOP = 6.2 MPa) has axial corrosion L = 180 mm, max depth d = 4.0 mm (d/t = 0.40). Compute Folias M, P_safe, and ERF.',
            formula: 'z = L²/(D·t)  |  M = √(1 + 0.6275z − 0.003375z²)   [z ≤ 50]  |  S_f = SMYS + 69 MPa',
            stepsAr: [
              'احسب المعامل اللابعدي للطول: z = 180² / (508 × 10) = 32,400 / 5,080 = 6.378 (≤ 50).',
              'معامل فولياس: M = √(1 + 0.6275×6.378 − 0.003375×6.378²) = √(1 + 4.002 − 0.137) = √4.865 = 2.206.',
              'إجهاد التدفق S_f = 358 + 69 = 427 MPa. عامل الحماية = [1 − 0.85(0.40)] / [1 − 0.85(0.40)/2.206] = 0.660 / 0.846 = 0.780.',
              'إجهاد الفشل الحرج S_fail = 427 × 0.780 = 333.1 MPa ⇒ ضغط التمزق P_burst = (2 × 333.1 × 10) / 508 = 13.11 MPa ⇒ بالمعامل الآمن (0.72): P_safe ≈ 9.44 MPa ⇒ ERF = 6.2 / 9.44 = 0.66.',
            ],
            stepsEn: [
              'Length factor z = 180² / (508 × 10) = 6.378 (≤ 50).',
              'Folias factor M = √(1 + 4.002 − 0.137) = 2.206.',
              'Flow stress S_f = 358 + 69 = 427 MPa. Remaining strength factor = [1 − 0.34] / [1 − 0.34/2.206] = 0.660 / 0.846 = 0.780.',
              'Failure hoop stress = 427 × 0.780 = 333.1 MPa ⇒ Burst = 13.11 MPa; Safe Pressure P_safe (0.72 SF) = 9.44 MPa ⇒ ERF = 6.2 / 9.44 = 0.66 (< 1.0).',
            ],
            conclusionAr: 'بما أن ERF = 0.66 (< 1.0)، الخط آمن للتشغيل الحالي بضغط 6.2 MPa، ويراقب وفق معدل التآكل دون حاجة لتخفيض فوري.',
            conclusionEn: 'ERF = 0.66 (< 1.0) shows adequate remaining burst margin at 6.2 MPa MAOP; schedule repair/monitoring per corrosion rate.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME B31G / B31.8S & API Standard 1163 (ILI Qualification)',
          codeRoleAr: 'تطبيق تصنيف الاستجابة في ASME B31.8S (حالة فورية Immediate عندما d/t ≥ 80% أو ERF ≥ 1.1) وإجراءات التحقق من الكاشطات الذكية.',
          codeRoleEn: 'Applying ASME B31.8S immediate/scheduled dig thresholds and API 1163 ILI validation.',
          editionNoteAr: 'وفق ASME B31.8S و PHMSA: أي تآكل يتجاوز 80% من سماكة الجدار أو يتعدى فيه ERF حد الـ 1.1، أو أي انبعاج مترافق مع أخدود أو شرخ على اللحام يُصنّف "حالة استجابة فورية Immediate Action".',
          editionNoteEn: 'ASME B31.8S mandates IMMEDIATE pressure reduction / excavation for corrosion ≥ 80% wt, predicted failure ratio ≤ 1.1 (ERF ≥ 0.91–1.0), or dents with metal loss/weld interaction.',
          clauseGuide: [
            {
              clause: 'ASME B31.8S Cl. 7.2 & Table 4',
              codeName: 'Immediate Dig Criteria',
              titleAr: 'شروط التدخل الفوري لإصابات خطوط الغاز والنفط',
              titleEn: 'Mandatory Immediate Repair / Pressure Reduction Rules',
              ruleAr: 'فقد سماكة ≥ 80% أو عيب يتوقع فشله بأقل من 1.1× MAOP أو انبعاج في النصف العلوي (Top-of-Pipe) مع خدش ميكانيكي يستوجب خفض الضغط بـ 20% والحفر الفوري.',
              ruleEn: 'Corrosion ≥ 80% wall loss, failure pressure < 1.1 × MAOP, or dents with gouges/cracks require immediate 20% pressure drop and direct excavation.',
            },
          ],
          drills: [
            {
              id: 'drill_int_2_ili',
              titleAr: 'تدريب ASME B31.8S: شذوذ ILI يُظهر انبعاجاً مقترناً بخدش معدني أعلى أنبوب غاز حي عند ضغط كامل',
              titleEn: 'Code Handling Drill: ILI Run Flags Top-of-Pipe Dent With Coincident Metal Loss (Gouge)',
              scenarioAr:
                'كشف تقرير كاشطة ذكية ILI وجود انبعاج بعمق 3% من القطر في أعلى خط غاز (الساعة 12) مصحوباً بعلامة فقد معدن حادة (Gouge / Scratch) بطول 90 mm. اقترح فريق التشغيل مراقبته في التنظيف القادم بعد عامين لأن عمق الانبعاج 3% أقل من حد الانبعاج الصافي 6%.',
              scenarioEn:
                'An MFL + Geometry ILI report flags a 3% OD dent at 12 o’clock on a live high-pressure gas pipeline coincident with a sharp 90 mm external metal-loss gouge. Operations wants to defer digging 2 years since plain dents < 6% are often monitored.',
              dataReadout: 'Feature: 3% Top Dent + Coincident External Gouge | Location: 12 o’clock | Proposal: Wait 2 yrs',
              questionAr: 'ما القرار الملزم فوراً لمهندس سلامة الأصول طبقاً لـ ASME B31.8S؟',
              questionEn: 'What mandatory immediate response applies under ASME B31.8S?',
              optionsAr: [
                'حالة طارئة فورية (Immediate Condition): قاعدة الـ 6% تخص الانبعاجات الملساء النظيفة فقط؛ أي انبعاج متزامن مع خدش/تآكل/مؤشر إجهاد أو يقع أعلى الأنبوب يستوجب خفض الضغط فوراً بنسبة ≥ 20% والحفر للكشف بـ MT/UT والإصلاح العاجل',
                'الانتظار عامين لأن 3% أقل من 6%',
                'رفع الضغط التجريبي لاختبار متانة الانبعاج',
                'الاكتفاء بوضع لافتة تحذيرية على الطريق دون حفر',
              ],
              optionsEn: [
                'IMMEDIATE ACTION condition: the 6% allowance applies ONLY to smooth plain dents — ANY dent coincident with a gouge, crack, or metal loss demands immediate ≥ 20% pressure reduction and emergency excavation/MT/repair',
                'Monitor for 2 years because 3% < 6%',
                'Raise line pressure to pop out the dent',
                'Install warning marker post only',
              ],
              correctIndex: 0,
              governingClause: 'ASME B31.8S Para. 7.2.2 (Immediate Anomaly Criteria)',
              explanationAr: 'الشرط الحاسم هو "المتزامن Coincident": الأخدود داخل الانبعاج يتحول تحت تذبذب الضغط إلى شرخ كلال قاتل في أسابيع، ولذلك يسقط تماماً استثناء الـ 6%.',
              explanationEn: 'A gouge (stress riser + cold work) inside a dent invalidates the 6% smooth-dent tolerance and creates immediate rupture risk under normal pressure cycling.',
            },
          ],
        },
        quizId: 'q_int2_rbi_pack',
      },
      {
        id: 'mod_integrity_2_rope_ndt',
        titleAr: 'الوحدة INT-2.2: تقنيات الوصول والتفتيش المعلق المعقد (IRATA L2) وأجهزة NDT الثقيلة والمغناطيسية',
        titleEn: 'Module INT-2.2: Complex Rigging Mechanics (IRATA L2), Heavy PAUT Kits & Offshore Rescue Integration',
        duration: '34 ساعة (14 نظري + 20 تطبيق وإنقاذ)',
        topicsAr: [
          'هندسة التحويلات (Deviations)، نقاط الربط البينية (Re-belays)، والتنقل بين الحبال لنقل حقائب فحص PAUT/MT بين فوهات المفاعلات',
          'إدارة مخاطر الطاقة الكهربائية (GFCI 30 mA / Isolation) والمناطق المصنفة للانفجار (ATEX/Zone 1) لأجهزة التفتيش المعلقة على المنصات',
          'إجراءات الإنقاذ المتخصصة من التعلق المتوسط وتدعيم المعدات الثقيلة بنظام رفع منفصل (Dedicated Haul Line)',
        ],
        topicsEn: [
          'IRATA L2 rigging mechanics: re-belays, load-limiting deviations, aid-climbing, and horizontal transfer of NDE kits across under-decks',
          'Electrical safety aloft (battery-powered vs 110V GFCI yokes) and ATEX Zone 1 hot-work permits for live offshore assets',
          'Mid-rope & transfer casualty rescues plus independent hauling lines so >15 kg PAUT/TOFD scanner gear never burdens personal life-lines',
        ],
        learningOutcomesAr: [
          'يجهز خطة ربط ونقل مستقلة (Haul Line) لأجهزة PAUT و ACFM الثقيلة دون تحميل شبكة نجاة الفني بأوزان غير مقننة',
          'يدقق تصاريح ATEX / Hot Work لنير MT أو لمبة UV-A أثناء التفتيش بالحبال فوق وحدات معالجة هيدروكربونية',
        ],
        learningOutcomesEn: [
          'Design independent load-hauling lines and dynamic rope protections for heavy NDE scanners and magnetic yokes',
          'Enforce ATEX / Ex-rated instrument permits and battery-pack thermal limits during live offshore rope NDE',
        ],
        technicalSummaryAr:
          'إتقان الجانب الميداني الأخطر في الوصول بالحبال: نقل التقنية المتقدمة والإنقاذ الحقيقي وسط منشآت بحرية وغازية حية.',
        technicalSummaryEn:
          'Mastering technical L2 rigging, ATEX electronics governance, and casualty rescue under live offshore NDT missions.',
        reviewNoteAr: 'مراجعة المستوى الثاني: فصل خط سحب المعدات (Haul System) واشتراطات المناطق القابلة للانفجار Zone 1.',
        reviewNoteEn: 'Asset Integrity Level 2 review: Dedicated gear haul rigging and ATEX Zone 1/2 NDT compliance.',
        explanationSections: [
          {
            titleAr: '١. لماذا تُمنع الأجهزة العادية في المناطق المصنفة Zone 1 أثناء التفتيش بالحبال؟',
            titleEn: '1. ATEX Ignition Risks When Hanging Live NDE Gear Over Process Vents',
            bodyAr:
              'إطلاق شرارة صغيرة في مفتاح نير مغناطيسي DC عادي أو توصيلة بطارية غير محكمة ATEX أثناء التعلق بجوار صمام تنفس غاز على برج بحري يسبب انفجاراً فورياً وفشل سقوط لحبال النايلون التي تذوب عند ~250°C؛ يلزم قياس غاز مستمر ومعدات Ex أو تصريح عمل ساخن معتمد وعزل المعدة.',
            bodyEn:
              'Non-Ex magnetic yokes, UV lamps, or arcing battery connectors pose ignition hazards near hydrocarbon vents, and nylon ropes melt rapidly (~250°C) in flash fires—mandating continuous personal LEL gas monitors and Ex-certified or Hot-Work permitted kits.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_int2_haul',
            titleAr: 'مثال ميداني: إدارة حمل مجموعتي PAUT/TOFD وزنها 28 كجم أثناء العمل على حافة حادة في منصة بحرية',
            titleEn: 'Worked Example: Rigging a 28 kg Encoded PAUT + Scanner Kit Over Sharp Steel Gratings',
            scenarioAr:
              'سيعمل فاحص على فوهة أسفل سطح منصة (Under-deck) بمجموعتي PAUT وأسطوانة مياه مضغوطة وزنها الإجمالي 28 kg، متدلياً عبر حافة عارضة فولاذية I-Beam حادة.',
            scenarioEn:
              'An inspector must suspend under an offshore platform deck to operate a 28 kg encoded PAUT flaw detector + water-pump couplant pack while ropes cross a sharp I-beam edge.',
            stepsAr: [
              'ربط 28 kg مباشرة في حلقة حزام الفاحص يرفع وزنه الكلي إلى >115 kg، مما يتجاوز عتبة الحمل لبعض أجهزة الإنزال/إيقاف السقوط أو يضاعف صدمة الكبح.',
              'الحل القياسي: فصل الحقيبة عن حزام الفاحص بتعليقها على حبل سحب مستقل ومؤمن (Independent Tool Haul Line) وتغليف الحافة الحادة بواقيات حديدية/بولي يوريثين مزدوجة (Double Rope Protectors) أو عمل Re-belay تحت العارضة.',
            ],
            stepsEn: [
              'Attaching 28 kg directly to the technician harness pushes total suspended mass past standard backup-device drop limits.',
              'Rig an independent secondary Tool Haul/Suspension Line for the 28 kg kit, and install Re-belays or rigid edge-rollers/protectors shielding working & safety ropes from the sharp I-beam flange.',
            ],
            conclusionAr: 'الالتزام الصارم بحدود وزن معدات IRATA وحماية الحبال من القطع على الحواف.',
            conclusionEn: 'Zero-edge-contact rigging plus dedicated equipment suspension keeps rope safety factors intact.',
          },
        ],
        codeTraining: {
          primaryCode: 'IRATA ICOP Part 2 (2.7–2.11) / ISO 22846 & IEC 60079 (ATEX Zones)',
          codeRoleAr: 'قواعد حماية الحبال من الحواف الحادة والكيماويات والشرر الكهربائي، وضبط أوزان العدة والموافقات في مناطق الغاز.',
          codeRoleEn: 'Applying IRATA edge protection, chemical/heat degradation limits on polyamide ropes, and Ex NDE permitting.',
          editionNoteAr: 'وفق IRATA ICOP: حبال النايلون/البولي أميد تضعف فوراً إذا لامست أحماضاً مركزة (مثل H2SO4 بطاريات أو مذيبات كاشفة غير محمية)؛ أي تلوث كيميائي مشبوه يُلزم بالتخلص من الحبل بالقطع (Quarantine & Destroy).',
          editionNoteEn: 'Polyamide ropes suffer invisible rapid strength loss upon contact with battery/process acids; suspected chemical contamination requires immediate rope retirement and destruction.',
          clauseGuide: [
            {
              clause: 'IRATA ICOP Part 2 Sec 2.8 & 2.9',
              codeName: 'Edge & Environment Shielding',
              titleAr: 'الوقاية من الحواف القاطعة والكيماويات والحرارة أثناء NDT',
              titleEn: 'Protecting Ropes Against Edges, NDT Chemicals & Heat',
              ruleAr: 'يُمنع منعاً باتاً ملامسة حبل متحرك لأي حافة معدنية حادة دون واقي حافة محكم أو تحويل مسار بـ Re-belay/Deviation، وتُحفظ الأحماض ومذيبات الفحص بعيدة عن الألياف.',
              ruleEn: 'Working and safety ropes must never load over unprotected sharp steel edges, hot steam pipes (>80°C), or corrosive NDT chemical spills.',
            },
          ],
          drills: [
            {
              id: 'drill_int_2_edge',
              titleAr: 'تدريب IRATA L2: تشغيل حبلين فوق عارضة صلب حادة مع انسكاب مزيل صدأ حمضي على حبل الأمان',
              titleEn: 'Code Handling Drill: Unprotected Sharp Edge Contact & Acid Descaler Spill on Backup Rope',
              scenarioAr:
                'أثناء تنظيف لحام لفحص MT بالحبال، لامس سائل تنظيف/إزالة قشور حمضي قليل حبل الأمان (Backup Rope)، كما تمر الحبال مباشرة على زاوية عارضة قاسية بدون واقي بحجة "أن الفني ثابت لا يتحرك".',
              scenarioEn:
                'While prepping a weld for MT aloft, an acidic scale remover splashes onto the nylon Backup Line, and both ropes sit over an unprotected sharp structural edge because "the tech is mostly stationary."',
              dataReadout: 'Hazard 1: Acid Splashed Backup Line | Hazard 2: Unprotected Sharp Steel Edge',
              questionAr: 'ما القرارين الصارمين اللذين يتخذهما فاحص ومسؤول IRATA L2 فوراً؟',
              questionEn: 'What two non-negotiable actions apply per IRATA ICOP Part 2?',
              optionsAr: [
                'إيقاف المهمة وإنزال الفني فوراً: 1) سحب حبل الأمان الملوث بالأحماض وإعدامه بالقص لأنه يفقد مقاومته كيميائياً من الداخل دون علامة واضحة؛ 2) تركيب واقيات حواف أو إعادة تعليق Re-belay حتى في العمل الثابت لأن مجرد التنفس والاهتزاز والحمل البسيط مع حافة حادة يقطع الحبل المشدود في ثوانٍ',
                'غسل الحبل بقطعة قماش جافة ومواصلة العمل',
                'الحبل يتحمل الحواف طالما الفني متوقف عن النزول',
                'تبديل حبل العمل إلى حبل الأمان ومواصلة الوردية',
              ],
              optionsEn: [
                'Abort and descend safely immediately: 1) Quarantine and permanently destroy the acid-contaminated polyamide rope (acid causes invisible internal fiber hydrolysis); 2) Rig Re-belay/edge guards because even static micro-oscillations sever tensioned nylon on sharp edges',
                'Wipe rope dry with rag and continue',
                'Sharp edges are harmless if technician holds steady',
                'Swap work and safety lines and continue shift',
              ],
              correctIndex: 0,
              governingClause: 'IRATA ICOP Part 2 Cl. 2.8.4 & LOLER Equipment Retirement',
              explanationAr: 'النايلون تحت الشد فوق زاوية 90° حادة ينقطع كالسكين عند أدنى حركة، والأحماض تدمر روابط البولي أميد صامتاً من الداخل حتى ينقطع تحت حمل خفيف؛ كلاهما يوجب توقفاً فورياً.',
              explanationEn: 'Tensioned polyamide severs rapidly on sharp edges under tiny bounce loads, and acid exposure hydrolyzes internal polyamide chains invisibly—requiring instant rope quarantine/destruction.',
            },
          ],
        },
        quizId: 'q_int2_rope_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'معامل انتفاخ فوليا (Modified B31G)', nameEn: 'Folias Bulging Factor (z ≤ 50)', formula: 'M = √(1 + 0.6275z − 0.003375z²)   [z = L²/(D·t)]', noteAr: 'يحكم إجهاد الانفجار الفعلي في الفقد المحوري', noteEn: 'Accounts for radial bulging around axial metal loss' },
      { nameAr: 'عامل أولوية الإصلاح للخطوط (ERF)', nameEn: 'Estimated Repair Factor (ERF)', formula: 'ERF = MAOP ÷ P_safe', noteAr: 'ERF ≥ 1.0 يتطلب تدخلاً وتخفيض ضغط أو إصلاحاً', noteEn: 'ERF ≥ 1.0 signals insufficient burst margin at MAOP' },
    ],
    practicalSkillsChecklist: [
      { id: 'in2-b31g', skillAr: 'إجراء حساب Modified B31G وترتيب حفر شذوذات الـ ILI بالـ ERF و Unity Plot', skillEn: 'Solve Modified B31G / ERF calculations and correlate ILI sizing via API 1163 Unity Plots', codeStandard: 'ASME B31G / API 1163', importance: 'mandatory' },
      { id: 'in2-haul', skillAr: 'تربيط خط سحب مستقل (Haul Line) لأجهزة الفحص ووضع واقيات حواف Re-belay الآمنة', skillEn: 'Rig independent tool haul systems and sharp-edge Re-belays per IRATA ICOP', codeStandard: 'IRATA ICOP L2', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'ASME B31G — Manual for Determining the Remaining Strength of Corroded Pipelines', author: 'ASME', standardOrPublisher: 'ASME' },
      { title: 'API Standard 1163 — In-Line Inspection Systems Qualification', author: 'API', standardOrPublisher: 'American Petroleum Institute' },
    ],
  },
  // LEVEL 3 ASSET INTEGRITY
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث (استشاري سلامة الأصول وتمديد العمر — Principal Integrity & IRATA L3 Authority)',
    nameEn: 'Principal Asset Integrity, Life-Extension & IRATA L3 Authority',
    academicStageAr: 'تقييم الشروخ والزحف عبر مخطط الفشل FAD (API 579 Part 9)، إطالة العمر (Life Extension)، وقيادة عمليات IRATA Level 3',
    academicStageEn: 'Fracture Mechanics FAD (API 579 Part 9), Aging Asset Life Extension (ISO 55000) & IRATA L3 Safety Governance',
    targetRoleAr: 'تقييم الشروخ الحرجة بميكانيكا الكسر FAD والـ ECA، قيادة خطط إطالة العمر للمنشآت المتجاوزة للعمر التصميمي، وحمل المسؤولية القانونية كمشرف IRATA L3',
    targetRoleEn: 'Assess crack-like flaws via API 579 Part 9 Failure Assessment Diagrams (FAD), govern aging asset Life Extension, and hold legal IRATA L3 site safety authority',
    prerequisitesAr: 'خبرة قيادية ≥ 48 شهراً في سلامة الأصول وإشراف التفتيش والوصول بالحبال',
    prerequisitesEn: '48 months senior integrity / FFS engineering or IRATA L2→L3 safety management experience',
    trainingHours: 80,
    experienceMonths: 48,
    internationalCerts: ['IRATA Level 3 Safety Supervisor', 'API 579 Fracture Mechanics & Life Extension Lead', 'ISO 55001 Lead Asset Auditor'],
    applicableCodes: ['API 579-1 Part 9/10/14', 'BS 7910 (ECA)', 'ISO 55001 (Asset Mgmt)', 'IRATA ICOP L3'],
    responsibilitiesAr: [
      'إجراء تقييم الشقوق بمخطط تقييم الفشل Failure Assessment Diagram (FAD: Kr vs Lr) وفق API 579 Part 9 / BS 7910 وتحديد الأحجام الحرجة',
      'إدارة برامج إطالة العمر (Late-Life Extension) وتقييم الزحف والكلال (Creep & Fatigue Part 10/14) فوق 25–40 عاماً',
      'تولي المسؤولية القانونية والتخطيطية الكاملة كمستوى ثالث IRATA L3 (تقييم المخاطر RAMS، تخطيط الإنقاذ المعقد، وفحص معدات LOLER)',
    ],
    responsibilitiesEn: [
      'Execute Engineering Critical Assessments (ECA) for cracks using API 579 Part 9 / BS 7910 Failure Assessment Diagrams (Kr vs Lr)',
      'Architect Late-Life Extension dossiers integrating fatigue/creep-fatigue life consumption and NDE POD probability-of-detection ceilings',
      'Serve as legally responsible IRATA Level 3 Safety Supervisor drafting RAMS, multi-stage casualty rescues, and LOLER gear audits',
    ],
    modules: [
      {
        id: 'mod_integrity_3_ffs_life',
        titleAr: 'الوحدة INT-3.1: ميكانيكا الكسر (FAD Part 9 / BS 7910 ECA) وبرامج تمديد العمر للمنشآت المتقادمة',
        titleEn: 'Module INT-3.1: Fracture Mechanics FAD (API 579 Part 9 / BS 7910) & Late-Life Asset Extension',
        duration: '40 ساعة (20 نظري + 20 نمذجة ECA و FAD)',
        topicsAr: [
          'ميكانيكا الكسر والمرونة اللدنة (EPFM): إحداثيات مخطط تقييم الفشل FAD (نسبة الكسر الهش Kr = K_I / K_Ic مقابل نسبة الانهيار اللدن Lr = σ_ref / σ_y)',
          'استغلال دقة قياس ارتفاع الشرخ بـ TOFD/PAUT لحساب الكسر الحرج وتكامل نمو الشرخ عبر الكلال (Paris Law da/dN = C·(ΔK)^m)',
          'بناء ملف تمديد العمر القانوني للوحدات والمنصات (Life Extension per ISO 55001 / NORSOK Y-002): استنفاذ التعب، التآكل الميكروي، ومراجعة التنازلات',
        ],
        topicsEn: [
          'Failure Assessment Diagram (FAD) architecture in API 579 Part 9 & BS 7910: brittle fracture ratio Kr vs plastic collapse ratio Lr',
          'Integrating TOFD/PAUT crack height uncertainty into fatigue crack-growth integration (Paris Law da/dN = C·ΔK^m)',
          'Engineering Asset Life Extension dossiers (ISO 55001 / NORSOK Y-002): cumulative fatigue damage (Miner’s Rule), creep life, and structural redundancy audits',
        ],
        learningOutcomesAr: [
          'يرسم نقطة التقييم (Lr, Kr) على منحنى FAD في API 579 Part 9 ويحدد هامش الأمان نحو الكسر الهش أو الانهيار اللدن',
          'يربط مباشرة بين عدم اليقين في مقاس شقوق PAUT/TOFD وحساب العمر المتبقي لنمو الشرخ بالكلال (ECA Remaining Life)',
        ],
        learningOutcomesEn: [
          'Plot crack coordinates (Lr, Kr) on a Level 2/3 FAD envelope to differentiate fracture-driven vs plastic-collapse failure limits',
          'Determine safe inspection intervals from Paris-Law crack propagation curves anchored by verified NDE POD detection thresholds',
        ],
        technicalSummaryAr:
          'ذروة هندسة سلامة الأصول: ربط قياس الشرخ الدقيق بنظرية ميكانيكا الكسر لتحديد هل يصمد الشرخ لدورة تشغيل كاملة أم ينكسر فجأة.',
        technicalSummaryEn:
          'Synthesizing fracture mechanics FAD curves with high-precision NDE crack sizing to justify life extension on aging infrastructure.',
        reviewNoteAr: 'مراجعة المستوى الثالث: إحداثيات مخطط FAD (Kr vs Lr) وقانون باريس للنمو التعبّي دا/دإن.',
        reviewNoteEn: 'Asset Integrity Level 3 review: API 579 Part 9 FAD Kr/Lr criteria and Paris Law integration.',
        explanationSections: [
          {
            titleAr: '١. قراءة خريطة الكسر والانهيار (Failure Assessment Diagram - FAD)',
            titleEn: '1. Reading the Dual Threat on a Failure Assessment Diagram (FAD)',
            bodyAr:
              'لا تنكسر الهياكل بمجرد آلية واحدة؛ الفولاذ الهش أو البارد ينكسر بسرعة بمعامل شدة الإجهاد K_I قبل أن يصل الخضوع (المحور الرأسي Kr أعلى المنحنى)، بينما الفولاذ شديد المتانة مع عيب كبير ينبعج ويسيل لدنياً (المحور الأفقي Lr يتخطى Lr_max). النقطة الواقعة *تحت* المنحنى مقبولة وآمنة، وأي نقطة تقع خارجه مرفوضة ووشيكة الفشل.',
            bodyEn:
              'Structures fail along a continuum between brittle cleavage fracture (vertical axis Kr = K_I / K_mat) and ductile plastic collapse (horizontal axis Lr = σ_ref / σ_y). Any flaw assessment coordinate (Lr, Kr) plotting INSIDE/BELOW the FAD curve is safe; points OUTSIDE fail and mandate mitigation or shut-down.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_int3_fad',
            titleAr: 'مثال تطبيقي: توقيع عيب سطحي بطول 40 mm وعمق 6 mm على منحنى FAD لوعاء API 579 Part 9',
            titleEn: 'Worked Example: Checking a Flaw Point (Lr, Kr) Against the API 579 Part 9 FAD Boundary',
            scenarioAr:
              'لحساب صلاحية شرخ عمقه 6 mm: أعطى الحساب Lr = 0.65 (الإجهاد المرجعي / مقاومة الخضوع)، ومعامل شدة الإجهاد الكلي (الأساسي + المتبقي) أعطى Kr = 0.78. علماً أن حد منحنى FAD القياسي عند Lr = 0.65 هو K_limit = 0.87.',
            scenarioEn:
              'A 6 mm surface flaw assessment yields Plastic Collapse Ratio Lr = 0.65 and Toughness Fracture Ratio Kr = 0.78 (including weld residual stresses). Standard Level 2 FAD curve ceiling at Lr = 0.65 is Kr_limit = 0.87.',
            formula: 'FAD Criterion: Kr ≤ (1 − 0.14 Lr²) × (0.3 + 0.7 exp(−0.65 Lr⁶))',
            stepsAr: [
              'عند Lr = 0.65، قيمة سقف منحنى التقييم: (1 − 0.14×0.4225) × (0.3 + 0.7×exp(−0.049)) = 0.941 × 0.967 ≈ 0.910 (وبتحفظ الكود ~0.87).',
              'النقطة المحسوبة (Lr = 0.65, Kr = 0.78) تقع تحت المنحنى (0.78 < 0.87)!',
            ],
            stepsEn: [
              'FAD Level 2 curve limit at Lr = 0.65 evaluates to ~0.87–0.91.',
              'Assessed point (0.65, 0.78) plots strictly BELOW the failure locus!',
            ],
            conclusionAr: 'الشرخ مقبول للخدمة الآنية تحت الظروف المقاسة، بشرط مراقبة نموه بالكلال عبر PAUT دوري قبل بلوغ حدود المنحنى.',
            conclusionEn: 'Flaw sits safely inside the FAD envelope; establish Paris-law fatigue growth re-inspection interval via PAUT.',
          },
        ],
        codeTraining: {
          primaryCode: 'API 579-1 Part 9 (Crack-Like Flaws) & BS 7910 (ECA)',
          codeRoleAr: 'تطبيق تأثير الإجهادات المتبقية (Residual Stress) ومعاملات السلامة الجزئية، وضرورة عدم دمج الـ ECA مع تآكل سريع غير مراقب.',
          codeRoleEn: 'Applying residual stress profiles, weld-toe magnification (Mk), and partial safety factors on FAD evaluations.',
          editionNoteAr: 'في تقييم الشروخ بمناطق غير معالجة حرارياً (As-Welded)، تفرض API 579 و BS 7910 إضافة إجهاد متبقٍ يصل لـ 100% من حد خضوع معدن اللحام في حساب Kr، ما يرفع نقطة الانهيار الهش بشكل كبير مقارنة بالوصلات المعالجة بـ PWHT!',
          editionNoteEn: 'For As-Welded (non-PWHT) seams, BS 7910 / API 579 impose yield-magnitude secondary residual stresses into K_I—dramatically shifting points upward toward the FAD failure curve compared to PWHT welds.',
          clauseGuide: [
            {
              clause: 'API 579-1 Part 9 Cl. 9.4.3',
              codeName: 'As-Welded Residual Stress Rule',
              titleAr: 'إدراج الإجهاد المتبقي القياسي في حسابات FAD',
              titleEn: 'Accounting for Residual Stress in Crack-Like ECA',
              ruleAr: 'لا يجوز إهمال الإجهادات الحرارية المتبقية حول اللحامات غير المعالجة حرارياً في حساب Kr، ولا يكفي افتراض صفر إجهاد متبقٍ حتى بعد PWHT (غالباً يُفرض 20–30% متبقي).',
              ruleEn: 'Never omit residual weld stresses when computing Kr: As-Welded joints assume up to 1.0 × σ_y residual tension, and even PWHT joints retain ~0.2–0.3 × σ_y residual tension in secondary stress checks.',
            },
          ],
          drills: [
            {
              id: 'drill_int_3_fad',
              titleAr: 'تدريب BS 7910 / API 579 Part 9: حساب نقطة FAD لشرخ في لحام غير معالج حرارياً مع إهمال الإجهاد المتبقي',
              titleEn: 'Code Handling Drill: Omitting Residual Weld Stress When Assessing an As-Welded Crack Under API 579 Part 9',
              scenarioAr:
                'قدم مقاول تحليل ECA لتبرير ترك شرخ جذر بطول 50 mm وارتفاع 4.5 mm في لحام أنبوب غير معالج حرارياً (As-Welded)، وحسب Kr = 0.55 باستخدام ضغط التشغيل الداخلي فقط مفترضاً أن الإجهاد المتبقي = صفر.',
              scenarioEn:
                'An engineering study proposes leaving a 50 mm long × 4.5 mm tall root crack in an As-Welded pipe seam, calculating a safe Kr = 0.55 using ONLY primary pressure stress and setting residual welding stress = 0.',
              dataReadout: 'Joint State: As-Welded (No PWHT) | Primary-Only Kr: 0.55 | Assumed σ_res: 0 MPa',
              questionAr: 'لماذا يُعد هذا الـ ECA خاطئاً وخطراً للغاية وما التصحيح الواجب؟',
              questionEn: 'Why is this ECA critically non-conservative, and what must be enforced?',
              optionsAr: [
                'في الوصلات غير المعالجة (As-Welded) توجد إجهادات شد متبقية تعادل تقريباً مقاومة خضوع اللحام؛ إهمالها يضلل قيمة Kr نحو الأمان الزائف ← يجب إعادة الحساب بإدخال إجهاد متبقٍ وفق API 579 Annex 9D (وإلا فإزالته أو خفضه عبر PWHT)',
                'الإجهادات المتبقية تؤثر على الانبعاج فقط ولا تضيف أي حمل على الكسر',
                'افتراض صفر إجهاد متبقٍ مقبول للأنابيب التي عملت أكثر من سنة',
                'تجاهل الإجهاد المتبقي يزيد عامل الأمان على المنحنى',
              ],
              optionsEn: [
                'As-Welded seams hold yield-level tensile residual stresses that directly drive brittle fracture Kr — omitting σ_res dangerously under-predicts fracture risk; reject ECA until re-solved per API 579 Annex 9D secondary stress profiles (which may push Kr above FAD failure)',
                'Residual stresses never affect fracture mechanics Kr',
                'Service operation after 1 year zeroes out all weld residual stress',
                'Setting residual stress to zero adds conservatism',
              ],
              correctIndex: 0,
              governingClause: 'API 579-1 Part 9 / Annex 9D & BS 7910 Sec 7',
              explanationAr: 'إضافة الإجهادات المتبقية (Q_m) في منطقة اللحام كثيراً ما ترفع Kr من 0.55 إلى > 1.0 لتسقط النقطة فوراً خارج منحنى الأمان FAD ويلزمها الإصلاح الفوري!',
              explanationEn: 'Including yield-scale secondary residual tension frequently doubles total stress intensity K_I, vaulting a seemingly safe point outside the FAD curve into brittle fracture territory.',
            },
          ],
        },
        quizId: 'q_int3_ffs_pack',
      },
      {
        id: 'mod_integrity_3_irata_l3',
        titleAr: 'الوحدة INT-3.2: القيادة العليا للسلامة والإنقاذ المعقد وتدقيقات LOLER (IRATA Level 3 Safety Governance)',
        titleEn: 'Module INT-3.2: IRATA Level 3 Safety Leadership, Multi-Span Rescue Architecture & LOLER Audits',
        duration: '40 ساعة (18 نظري + 22 قيادة وتخطيط إنقاذ)',
        topicsAr: [
          'صلاحيات ومسؤوليات المشرف IRATA Level 3 القانونية: إعداد تقييم المخاطر RAMS، اختيار نقاط الارتكاز الهيكلية المعقدة، وإدارة تغييرات الموقع',
          'بروتوكولات الفحص الدوري القانوني لمعدات الوقاية والوصول (LOLER 6-Month Thorough Examination) وسجلات تقاعد الحبال والأربطة',
          'قيادة خطط الإنقاذ المركبة في الأماكن الحرجة: الإنقاذ من خط أفقي مشدود (Tensioned Rope Rescue)، إنقاذ المصاب في حالات الإغماء داخل الخزانات المحدودة، وتنسيق الحوادث',
        ],
        topicsEn: [
          'IRATA L3 legal site authority: Risk Assessment & Method Statements (RAMS), structural anchor engineering checks, and dynamic Management of Change',
          'Managing 6-month LOLER statutory Thorough Examinations, harness discard criteria (UV, chemical, fall arrest shock load), and batch quarantines',
          'Architecting advanced Level 3 casualty rescues across tensioned lines, multiple re-belay teams, and confined-space vertical shaft extractions',
        ],
        learningOutcomesAr: [
          'يعد ويدير ملف RAMS وخطط إنقاذ متكاملة قبل البدء في مشروع فحص أبراج ومشاعل ارتفاع 100 متر بمشاريع الطاقة',
          'يجري تفتيش LOLER المفصل لمجموعة أدوات الوصول بالحبال ويوقف فوراً أي معدة متأثرة بإجهاد سقوط أو تآكل كيميائي',
        ],
        learningOutcomesEn: [
          'Author legally defensible RAMS & complex multi-stage casualty rescue plans for 100 m+ offshore flare/column NDE campaigns',
          'Conduct strict LOLER equipment retirement audits and manage on-site crisis response without violating suspension-trauma windows',
        ],
        technicalSummaryAr:
          'الارتقاء إلى أعلى قمة قيادية في عمليات الوصول الهندسي بالحبال والسلامة الصناعية للمنشآت المرتفعة.',
        technicalSummaryEn:
          'Fulfilling the supreme IRATA Level 3 operational safety and structural rescue leadership mandate on energy assets.',
        reviewNoteAr: 'مراجعة المستوى الثالث: متطلبات فحص LOLER كل 6 أشهر وحوكمة صدمة التعلق Suspension Trauma.',
        reviewNoteEn: 'Asset Integrity Level 3 review: 6-month LOLER thorough inspection limits and suspension trauma recovery.',
        explanationSections: [
          {
            titleAr: '١. سباق الدقائق ضد صدمة التعلق (Suspension Trauma / Orthostatic Intolerance)',
            titleEn: '1. Why IRATA L3 Rescue Plans Race Against the 10–15 Minute Suspension Trauma Clock',
            bodyAr:
              'عندما يُغمى على فني NDT وهو معلق في حزامه الرأسي، تمنع أشرطة الفخذ رجوع الدم الوريدي إلى القلب؛ وخلال 10 إلى 20 دقيقة فقط يهبط ضغط المخ وتحدث الوفاة! لذا لا يُقاس نجاح خطة الإنقاذ في المستوى الثالث بتوافر عربة إسعاف على البوابة، بل بقدرة الفريق فوق البرج نفسه على إنزال المصاب وإخراجه من الحزام الرأسي فوراً وبوضع جلوس متدرج (W-Position).',
            bodyEn:
              'An unconscious worker suspended motionless suffers rapid venous blood pooling trapped by harness leg loops (Suspension Trauma), risking fatal cerebral hypoxia within 10–20 minutes. Valid IRATA L3 rescue plans rely on immediate team-executed lowering/extraction to flat or W-position recovery—never external fire brigade arrival.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_int3_lol',
            titleAr: 'مثال رقابي: تحديد صلاحية حزمة حبال وأجهزة كبح السقوط تحت لوائح LOLER و IRATA TACS',
            titleEn: 'Worked Example: LOLER 6-Month Statutory Inspection & Fall-Arrest Shock Retirement',
            scenarioAr:
              'خلال تدقيق L3 صباحاً في مستودع الموقع: 1) حزام جسم صُنع قبل 4 سنوات لكن فحصه الموثق الأخير LOLER مضى عليه 8 أشهر؛ 2) جهاز Backup تعرض الأسبوع الماضي لتوقف سقوط حقيقي لطول متر واحد بحمل فني سقط وعلق عليه بأمان.',
            scenarioEn:
              'Morning L3 gear check finds: (1) A 4-year-old harness whose last statutory LOLER thorough examination was 8 months ago; (2) A backup arrest device that caught an actual 1-meter technician fall last week without visible cracks.',
            stepsAr: [
              'البند (1) الحزام متأخر عن حد التفتيش القانوني الأقصى لمعدات رفع الأفراد وهو 6 أشهر طبقاً لـ LOLER؛ يُمنع استخدامه فوراً لحين فحصه من شخص كفء مسجل (Competent Person).',
              'البند (2) أي معدة تعرضت لامتصاص صدمة سقوط ديناميكية تُعزل فوراً من الخدمة للتدمير أو فحص المصنّع المعتمد ولا تعاد بالعين المجردة أبداً.',
            ],
            stepsEn: [
              'Item (1): Person-lifting / rope-access PPE requires LOLER thorough exam every ≤ 6 months — quarantine immediately until examined.',
              'Item (2): Equipment subjected to an actual arrest fall load MUST be quarantined out of service immediately for destruction or factory inspection, regardless of external appearance.',
            ],
            conclusionAr: 'لا استثناء في أدوات حفظ الأرواح؛ الفحص اليومي قبل الصعود لا يغني عن الشهادة القانونية نصف السنوية.',
            conclusionEn: 'Enforce strict 6-month LOLER quarantine and zero-tolerance shock-load retirement.',
          },
        ],
        codeTraining: {
          primaryCode: 'IRATA ICOP Part 2 & 3, UK LOLER 1998 (6-Month) & ISO 22846',
          codeRoleAr: 'تطبيق لوائح صلاحية معدات الإنقاذ، وواجبات L3 القانونية في تقييم المخاطر RAMS، ومنع التنازل عن جاهزية فريق الإنقاذ.',
          codeRoleEn: 'Enforcing LOLER 6-month intervals, RAMS rescue verification, and L3 supervisory accountability.',
          editionNoteAr: 'في حالة الإنقاذ المعلق من صدمة التعلق: بمجرد وصول المصاب للأرض يُوصي التوجيه الطبي الحديث بتمديده أو إجلاسه في وضع مستلقٍ مائل/W-position بحذر بدلاً من تركه واقفاً فجأة لحماية القلب من تدفق الدم المسموم الركود (Reflow Syndrome).',
          editionNoteEn: 'Modern IRATA ICOP / HSE suspension-trauma medical protocol allows placing rescued casualties gently into semi-seated/horizontal position as tolerated by EMS, avoiding standing upright.',
          clauseGuide: [
            {
              clause: 'IRATA ICOP Part 2 Sec 2.11 & LOLER Reg 9',
              codeName: 'Rescue Readiness & 6-Mo LOLER',
              titleAr: 'الجاهزية اللحظية للإنقاذ والفحص النصف سنوي للمعدات',
              titleEn: 'Mandatory On-Site Rescue & 6-Month Statutory Gear Checks',
              ruleAr: 'لا تنزل أي مجموعة للحبال قبل التحقق النظري والعملي من وجود حقيبة الإنقاذ مجهزة ومعرفة كل فني لدوره، وتوافر شهادة LOLER سارية (≤ 6 أشهر) لجميع الحبال والأربطة.',
              ruleEn: 'Zero ascent is lawful without pre-rigged team rescue capability tailored to the specific drop path and valid ≤ 6-month LOLER certificates on every item.',
            },
          ],
          drills: [
            {
              id: 'drill_int_3_l3',
              titleAr: 'تدريب IRATA L3 Governance: طلب مقاول العمل في خزان عمودي عميق اعتماداً على "اتصال هاتفي بالدفاع المدني للإنقاذ"',
              titleEn: 'Code Handling Drill: Relying on Municipal Fire Brigade (15-Min ETA) as Rope Rescue Plan Inside 45 m Silo',
              scenarioAr:
                'قدّم مشرف مقاول طلب خطة عمل (RAMS) لفحص UT في برج مفاعل ارتفاعه 45 متراً بحبلين، وكتب في بند خطة الإنقاذ الطارئ: "الاتصال برقم طوارئ المصنع 999 / الدفاع المدني المجهز بسلم يبعد 15 دقيقة بالسيارة".',
              scenarioEn:
                'A turnaround contractor submits a RAMS package for rope-access UT inside a 45 m tall reactor column, stating in the Rescue Plan section: "In emergency, radio Plant Fire Brigade (15 min response ETA with aerial ladder)."',
              dataReadout: 'Height: 45 m Inside Enclosed Column | Rescue Plan: External Fire Brigade (15 min ETA)',
              questionAr: 'بصفتك مشرف ومدقق IRATA Level 3، لماذا يُرفض هذا الـ RAMS فوراً؟',
              questionEn: 'Why must the IRATA Level 3 Supervisor immediately reject this RAMS package?',
              optionsAr: [
                'مخالف كلياً لـ IRATA ICOP 2.11: أولاً، السلم الخارجي لا يصل داخل برج مغلق؛ ثانياً، الاعتماد على أطراف خارجية بزمن استجابة ≥ 15 دقيقة قاتل لصدمة التعلق وتأخير حرج. يُشترط وجود نظام إنقاذ داخلي فوري معدّ مسبقاً وفريق قادر على إتمام الإنقاذ خلال دقائق قبل بدء التعليق',
                'مقبول تماماً ما دام رقم الطوارئ 999 مكتوباً بخط عريض',
                'يكفي توافر هاتف محمول بشبكة قوية داخل البرج',
                'مقبول إذا وافق المقاول على إطالة مدة التدريب ساعة واحدة',
              ],
              optionsEn: [
                'CATEGORICALLY NON-COMPLIANT with IRATA ICOP 2.11: external 15-min responders fail the suspension-trauma clock AND aerial ladders cannot rescue from inside enclosed columns — mandate a dedicated pre-rigged internal team rescue plan tested before work',
                'Compliant because 999 emergency number is clearly posted',
                'Acceptable if technicians carry fully charged radios',
                'Approved provided an extra hour of briefing occurs',
              ],
              correctIndex: 0,
              governingClause: 'IRATA ICOP Part 2 Section 2.11 (Rescue) & Confined Space Regs',
              explanationAr: 'أول قاعدة في المستوى الثالث: "الاعتماد على خدمات الطوارئ العامة ليس خطة إنقاذ IRATA"؛ الفريق الميداني بذاته وتجهيزه المسبق فوق نقطة المرساة هو الذي ينقذ زميله.',
              explanationEn: 'IRATA ICOP strictly forbids delegating primary rope rescue to off-site emergency services; the site rope crew must hold live pre-rigged self-rescue capability at all times.',
            },
          ],
        },
        quizId: 'q_int3_irata_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'نسبتا مخطط الفشل FAD (API 579 Part 9)', nameEn: 'FAD Coordinates (Kr, Lr)', formula: 'Kr = K_I / K_mat   |   Lr = σ_ref / σ_y', noteAr: 'النقطة تحت منحنى FAD آمنة؛ فوق المنحنى فشل وشيك', noteEn: 'Inside FAD boundary = acceptable; outside = failure risk' },
      { nameAr: 'قانون باريس لنمو الشرخ بالكلال', nameEn: 'Paris Fatigue Crack Growth', formula: 'da/dN = C × (ΔK)^m', noteAr: 'يحسب دورات التشغيل المسموحة بين فحوصات PAUT', noteEn: 'Determines safe re-inspection intervals for cracks' },
    ],
    practicalSkillsChecklist: [
      { id: 'in3-fad', skillAr: 'تقييم الشروخ على منحنى FAD بمراعاة الإجهادات المتبقية ونتائج TOFD/PAUT', skillEn: 'Plot crack-like ECA assessments on API 579 Part 9 FAD envelopes with residual stress profiles', codeStandard: 'API 579 / BS 7910', importance: 'mandatory' },
      { id: 'in3-rams', skillAr: 'اعتماد ملفات RAMS وخطط الإنقاذ الحقيقي وتدقيق LOLER نصف السنوي للمعدات', skillEn: 'Author RAMS/rescue plans and enforce statutory 6-month LOLER inspections per IRATA ICOP L3', codeStandard: 'IRATA ICOP L3', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'BS 7910 — Guide to Methods for Assessing the Acceptability of Flaws in Metallic Structures', author: 'BSI', standardOrPublisher: 'British Standards Institution' },
      { title: 'IRATA Technician Training, Assessment and Certification Scheme (TACS) & ICOP', author: 'IRATA', standardOrPublisher: 'IRATA International' },
    ],
  },
];
