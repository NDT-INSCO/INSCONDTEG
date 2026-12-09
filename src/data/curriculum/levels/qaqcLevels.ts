import { CurriculumLevel } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const QAQC_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_qaqc_1: {
    technicalSummaryAr:
      'الركيزة التشغيلية لمراقبة جودة التصنيع والتركيب: التمييز الحاسم بين نقاط التوقف H ونقاط المشاهدة W في الـ ITP، تدقيق شهادات المواد EN 10204 (3.1 مقابل 3.2)، وتتبع أرقام الصبات Heat Numbers.',
    technicalSummaryEn:
      'Operational QC fundamentals: enforcing Hold vs Witness points in ITPs, auditing EN 10204 3.1 vs 3.2 Mill Test Certificates, and maintaining unbroken Heat-Number traceability.',
    reviewNoteAr: 'مراجعة المستوى الأول: عدم تجاوز Hold Point وتوثيق نقل رقم الصبة Transfer of Heat Identification.',
    reviewNoteEn: 'QA/QC Level 1 review: Strict Hold-Point discipline and heat-number transfer verification.',
    explanationSections: [
      {
        titleAr: '١. قدسية نقل رقم الصَّبَّة المعدنية عند قص الألواح أو الأنابيب (Heat-Number Transfer)',
        titleEn: '1. Preserving Heat-Number Traceability Whenever Plates or Pipes Are Cut',
        bodyAr:
          'تأتي اللوحة الأصلية مختومة برقم الصَّبَّة (Heat No.) من المصنع. إذا قُصّت اللوحة إلى 6 رقع دون نقل الرقم تحت مشاهدة مفتش QC قبل القطع (Transfer of Identification Stamp)، فقدت الأجزاء هويتها وأصبحت مجهولة الصلاحية في أوعية ASME Sec VIII!',
        bodyEn:
          'When raw ASME plate or pipe stock is flame-cut into multiple shells or spools, the original mill heat number stamp disappears unless verified and physically transferred/hard-stamped onto every child piece PRIOR to cutting—otherwise full traceability breaks.',
        pitfallAr:
          'الختم على الفولاذ الأوستنيتي 316L بأقلام حبر عالية الكلوريد أو دمغات حادة حديدية ملوثة بالكربون يسبب صدأً وشقوقاً إجهادية.',
        pitfallEn:
          'Using standard chloride inks or carbon-steel dies on stainless steel causes localized rust streaks and chloride stress-corrosion initiation.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_qaqc1_mtr',
        titleAr: 'مثال تطبيقي: تدقيق شهادة مادة EN 10204 3.1 لصفيحة SA-516 Gr. 70 (حجم حبيبي وحدود كربون)',
        titleEn: 'Worked Example: Auditing an EN 10204 Type 3.1 Mill Test Certificate for SA-516 Gr. 70',
        scenarioAr:
          'وصلت صفيحة SA-516 Gr. 70 بسماكة 25 mm لوعاء ضغط حرج يتطلب شهادة EN 10204 3.2 واختبار صدم Charpy عند -20°C بمتوسط ≥ 27 J. الشهادة المقدمة موقعة فقط من مدير جودة المصنع، وسجل الصدم أُجري عند 0°C.',
        scenarioEn:
          'A critical 25 mm SA-516 Gr. 70 plate requires EN 10204 3.2 certification and Charpy CVN impact ≥ 27 J at -20°C. Submitted MTR is signed solely by the mill QA manager and tests CVN at 0°C.',
        stepsAr: [
          'التوقيع الفردي من المصنع فقط يُنتج شهادة EN 10204 3.1، لا 3.2 التي تفرض توقيع طرف ثالث/ممثل المشتري المستقل.',
          'اختبار الصدم عند 0°C أدفأ وأسهل من -20°C ولا يُثبت متانة اللوحة عند درجة حرارة التصميم الدنيا (-20°C).',
        ],
        stepsEn: [
          'Manufacturer-only endorsement constitutes EN 10204 Type 3.1—missing required independent Type 3.2 verification.',
          '0°C Charpy results cannot validate notch toughness down at the -20°C Minimum Design Metal Temperature.',
        ],
        conclusionAr: 'ارفض استلام المادة (Quarantine NCR) لحين استخراج إعادة اختبار مصدق 3.2 عند -20°C أو استبدال الشحنة.',
        conclusionEn: 'Quarantine plate on Receiving NCR until supplementary -20°C Charpy retest under 3.2 third-party witness clears.',
      },
    ],
    codeTraining: {
      primaryCode: 'EN 10204 (2004), ISO 9001 Cl. 8.5/8.6 & ASME VIII UG-93',
      codeRoleAr: 'قواعد استلام المواد وتدقيق الشهادات ومستويات المراقبة H/W/R في خطط ITP.',
      codeRoleEn: 'Applying EN 10204 Type 2.1/2.2/3.1/3.2 distinctions, ITP notification protocols, and ASME UG-93 plate traceability.',
      editionNoteAr: 'في EN 10204 Type 2.2 تُقدم نتائج اختبارات "غير محددة" (من إنتاج عام مماثل)، بينما Type 3.1 و 3.2 هما الوحيدان اللذان يقدمان اختبارات محددة للصبة Heat المرسلة فعلياً.',
      editionNoteEn: 'Only EN 10204 Types 3.1 and 3.2 provide specific test reports tied directly to the delivered batch/heat; 2.2 reports generic statistical averages.',
      clauseGuide: [
        {
          clause: 'EN 10204 Cl. 4.1 vs 4.2',
          codeName: 'Type 3.1 vs 3.2 Rules',
          titleAr: 'ضوابط مصادقة الطرف الثالث على شهادات الخام',
          titleEn: 'Third-Party Validation Gate on Critical Pressure Parts',
          ruleAr: 'أي جزء حرج منصوص عليه في العقد كـ 3.2 يستلزم مصادقة طرف مستقل خارجي عن قسم الإنتاج بالمصنع وبأختام أصلية متتبعة.',
          ruleEn: 'Components mandated as EN 10204 3.2 require dual sign-off: the mill’s independent inspector PLUS the purchaser’s authorized representative or notified body.',
        },
      ],
      drills: [
        {
          id: 'drill_qaqc_1',
          titleAr: 'تدريب ITP & Hold Points: صب وتلحيم خط بدون إخطار نقطة توقف H للعميل',
          titleEn: 'Code Handling Drill: Welding a Hold-Point Joint Without Customer Attendance/Waiver',
          scenarioAr:
            'تُصنّف خطة ITP فحص تجهيز جذر اللحام (Fit-Up Inspection) كـ Hold Point (H) لمفتش العميل وفحصاً بصرياً أولياً. قام المقاول بلحام 4 وصلات كاملة دون إرسال RFI أو الحصول على تنازل خطي من العميل ثم طلب قبولها لاحقاً بفحص RT.',
          scenarioEn:
            'The approved ITP marks Pre-Weld Fit-Up Inspection as a Client Hold Point (H). The contractor welded 4 pressure joints without submitting an RFI or obtaining a written waiver, asking QC to close it with post-weld RT.',
          dataReadout: 'ITP Activity: Fit-Up (Client H-Point) | Action: Welded Without Waiver',
          questionAr: 'ما الإجراء النظامي الملزم لمهندس/مفتش QA/QC؟',
          questionEn: 'What formal QA/QC ruling must be issued immediately?',
          optionsAr: [
            'فتح تقرير عدم مطابقة رسمي (NCR) وإيقاف العمل على تلك الوصلات؛ لا يُغلق خرق Hold Point بفحص لاحق أحادي بل يتطلب تقييماً هندسياً وتصديق العميل (Cut-out أو تنازل هندسي موثق وفحوصات إضافية)',
            'إغلاق الـ ITP بأثر رجعي وتوقيع Fit-Up بعد اللحام',
            'تبديل الحرف H إلى W في نسخة الموقع يدوياً',
            'حذف الوصلات الأربع من سجل اللحامات Weld Map',
          ],
          optionsEn: [
            'Issue formal NCR and place hold on affected spools: bypassing a Hold Point cannot be whitewashed internally — requires client engineering disposition (cut-out or formal documented concession + expanded NDE)',
            'Back-date and sign off Fit-Up inspection retrospectively',
            'Manually scratch H to W on shop copy',
            'Omit the 4 welds from the Weld Map dossier',
          ],
          correctIndex: 0,
          governingClause: 'ISO 9001 Cl. 8.6 / Project ITP Governance',
          explanationAr: 'التوقيع بأثر رجعي على نقطة لم تُفحص يُعد تزويراً هندسياً؛ خرق Hold Point لا يُسوّى إلا بمسار NCR وتصحيح سبب التخطي وإقرار المالك بالقرار.',
          explanationEn: 'Signing off an unseen Hold Point falsifies quality records; only a formal NCR resolved via engineering disposition or mandatory cut-out restores compliance.',
        },
      ],
    },
  },
  mod_qaqc_2: {
    technicalSummaryAr:
      'أدوات التحسين والضبط النظامي في الجودة: إدارة تقارير عدم المطابقة NCR وتحليل السبب الجذري (5-Whys/Ishikawa) لتمييز التصحيح عن الإجراء التصحيحي، وإلزامية الإسناد المتري ISO/IEC 17025 وإعداد ملف التسليم النهائي MDR.',
    technicalSummaryEn:
      'Systemic quality resolution: managing NCR lifecycles via RCA (5-Whys/Fishbone), enforcing ISO/IEC 17025 calibration traceability, and building auditable Final Turnover Dossiers (MDR).',
    reviewNoteAr: 'مراجعة المستوى الأول: مسارات قرار NCR الأربعة وإثبات سلسلة الإسناد المعياري لأجهزة الفحص.',
    reviewNoteEn: 'QA/QC Level 1 review: NCR dispositions (Rework/Repair/Use-as-is/Scrap) and ISO 17025 traceability.',
    explanationSections: [
      {
        titleAr: '١. الفرق التعاقدي الجوهري بين "إعادة العمل Rework" و"الإصلاح Repair" في الـ NCR',
        titleEn: '1. Contractual Precision: Rework vs. Repair vs. Use-As-Is in NCR Dispositions',
        bodyAr:
          'قرار "إعادة العمل Rework" يُعيد الجزء ليطابق تماماً متطلبات المواصفة الأصلية (مثل إعادة لحام حَزّ سطحي لإجراء مطابق) ولا يحتاج موافقة العميل التصميمية؛ أما "الإصلاح Repair" فيترك المنتج صالحاً لكنه مختلف عن المواصفة الأصلية (مثل تخفيض قطر أو طوق تقوية) ويفرض موافقة هندسية من العميل أو الجهة المشرعة.',
        bodyEn:
          '"Rework" restores a nonconforming item to 100% original drawing/spec requirements (e.g., welding/grinding back to code); "Repair" restores safe functionality via an approved engineering deviation from original design, requiring Owner/Engineering approval—just like "Use-As-Is".',
      },
    ],
    workedExamples: [
      {
        id: 'ex_qaqc2_calib',
        titleAr: 'مثال تطبيقي: اكتشاف انحراف جهاز قياس أو سقوط معايرته بعد فحص 40 وصلة (Out-of-Calibration Audit)',
        titleEn: 'Worked Example: Out-of-Calibration Impact Assessment Protocol Under ISO 9001 / 17025',
        scenarioAr:
          'اكتُشف خلال تدقيق مفاجئ أن مقياس عزم الربط الهيدروليكي ومقياس درجة حرارة التسخين المسبق الملامس غير معايرين (تأخر الموعد 4 أشهر). استُخدما لربط 18 شَفّة توصيل بخار وفحص 25 وصلة لحام الشهر الماضي.',
        scenarioEn:
          'An audit reveals a digital pyrometer and hydraulic torque wrench were used for 4 months past calibration due date on 18 steam flanges and 25 preheat welds; subsequent lab check finds the pyrometer reads 35°C HIGH.',
        stepsAr: [
          'عزل الجهاز فوراً بملصق "خارج الخدمة" وفتح تقرير عدم مطابقة NCR.',
          'بما أن البيروميتر يقرأ +35°C أعلى من الحقيقة، فمعنى ذلك أن التسخين الفعلي في الموقع كان أقل بـ 35°C عن المطلوب!',
          'إجراء تقييم أثر (Retroactive Impact Check) على الـ 25 وصلة والـ 18 شَفّة وإعادة ربط أو فحص متأخر بـ UT/MT.',
        ],
        stepsEn: [
          'Tag tools Out-of-Service immediately and raise systemic NCR.',
          'Because pyrometer read 35°C HIGH, field welders under-preheated joints by 35°C!',
          'Perform full retroactive recall impact assessment: inspect all 25 welds via expanded MT/UT and re-torque 18 flanges with calibrated wrench.',
        ],
        conclusionAr: 'لا تُغلق مخالفة المعايرة بالمعايرة فقط؛ يجب التحقق من سلامة كل عمل نُفذ أثناء فترة انتهاء أو انحراف الجهاز.',
        conclusionEn: 'ISO 9001 Cl. 7.1.5.2 requires retroactive validity verification on every prior product measured by an out-of-calibration tool.',
      },
    ],
    codeTraining: {
      primaryCode: 'ISO 9001:2015 (Cl. 7.1.5 & 10.2) & ISO/IEC 17025:2017',
      codeRoleAr: 'ضبط موارد المراقبة والقياس، تطبيق مسار تحليل السبب الجذري CAPA، والتأكد من اعتماد شهادات مختبرات المعايرة.',
      codeRoleEn: 'Enforcing ISO 9001 Clause 7.1.5 equipment validity and ISO/IEC 17025 unbroken SI traceability.',
      editionNoteAr: 'وفق ISO/IEC 17025، وجود شعار مختبر معتمد (مثل ILAC-MRA) يثبت سلسلة الإسناد القياسي (Traceability) وحساب الارتياب Measurement Uncertainty.',
      editionNoteEn: 'ISO/IEC 17025 accredited calibration certificates carry unbroken SI reference chain links and declared expanded Measurement Uncertainty (k=2).',
      clauseGuide: [
        {
          clause: 'ISO 9001 Clause 10.2.1',
          codeName: 'RCA & CAPA Verification',
          titleAr: 'التحقق من فاعلية الإجراء التصحيحي لمنع التكرار',
          titleEn: 'Effectiveness Audit Before Closing CAPA',
          ruleAr: 'لا يُغلق تقرير CAPA بمجرد كتابة خطة التدريب أو التصحيح؛ يجب متابعة تنفيذها عملياً وإثبات انخفاض العيب عبر الزمن.',
          ruleEn: 'A Corrective Action remains open until QC verifies implementation effectiveness and confirms zero recurrence in subsequent batches.',
        },
      ],
      drills: [
        {
          id: 'drill_qaqc_2',
          titleAr: 'تدريب ISO 9001: قبول تقرير NCR مكتوب فيه كسبب جذري "خطأ بشري من اللحام وتم تحذيره"',
          titleEn: 'Code Handling Drill: Weak NCR Root Cause ("Welder Error — Verbal Warning")',
          scenarioAr:
            'ارتفع معدل المسامية في وصلات ورشة اللحام لثلاثة أسابيع. كتب مشرف المقاول في خانة السبب الجذري لـ NCR: "إهمال اللحام في تنظيف الجذر"، والإجراء التصحيحي: "توجيه إنذار شفهياً للحامين".',
          scenarioEn:
            'Weld porosity surged across three crews over 3 weeks. Contractor submits an NCR stating Root Cause: "Welder carelessness" and Corrective Action: "Issued verbal warning to welders."',
          dataReadout: 'Trend: 3-Week Multi-Crew Porosity | Proposed RCA: Blame Welder + Verbal Warning',
          questionAr: 'لماذا يرفض مدقق QA/QC إغلاق هذا التقرير وفق منهجية RCA؟',
          questionEn: 'Why must the QA/QC Auditor reject this CAPA closure?',
          optionsAr: [
            '"الخطأ البشري" ليس سبباً جذرياً نظامياً لظاهرة جماعية متكررة؛ يجب إجراء 5-Whys لفحص السبب الحقيقي (رطوبة غاز الأرجون، تسرب خرطوم التبريد، عطل فرن الأسياخ أو ضعف تغطية الرياح) وإدخال ضوابط عملية قابلة للتحقق',
            'السبب مقبول لأن اللوم على اللحام يوقف الأعطال دائماً',
            'يكفي نقل اللحام لخط آخر بدون فحص المعدات',
            'المسامية عبر ثلاث مجموعات تحدث صدفة ولا تحتاج CAPA',
          ],
          optionsEn: [
            '"Human error" is a lazy symptom, not a systemic Root Cause for a 3-week cross-crew trend — reject and mandate 5-Whys investigation into gas purity/leaks, baking ovens, or wind-screen controls with verifiable prevention checks',
            'Accept because warning welders eliminates systemic defects',
            'Simply reassign welders without process check',
            'Multi-crew porosity trends are random coincidence',
          ],
          correctIndex: 0,
          governingClause: 'ISO 9001:2015 Clause 10.2.1 (Root Cause Analysis)',
          explanationAr: 'الظاهرة الجماعية عبر أكثر من فريق لا تحدث لأن الجميع أهمل فجأة؛ إنها مؤشر قاطع لخلل في نظام الإمداد (الغاز، الفلكس، التهوية أو الأفران) لا يعالجه الإنذار اللفظي.',
          explanationEn: 'Cross-crew failure trends indicate broken system controls (wet gas, cracked hoses, uncalibrated rod ovens); valid CAPA fixes the system barrier.',
        },
      ],
    },
  },
};

export const qaqcLevels: CurriculumLevel[] = [
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'مفتش ومنسق ضمان وضبط الجودة (Level 1)',
    nameEn: 'QA/QC Inspector & Coordinator Level 1',
    academicStageAr: 'أساسيات أنظمة الجودة، خطط الفحص ITP، الشهادات، والـ NCR',
    academicStageEn: 'Quality systems, ITP hold/witness control, EN 10204 MTRs & NCR/CAPA',
    targetRoleAr: 'إعداد ومتابعة ITP، فحص استلام الخام والمواد، وإدارة تقارير عدم المطابقة',
    targetRoleEn: 'Manage ITP Hold/Witness notifications, MTR receiving checks, and NCR tracking',
    prerequisitesAr: 'خلفية هندسية أو صناعية',
    prerequisitesEn: 'Engineering or fabrication quality familiarity',
    trainingHours: 30,
    experienceMonths: 3,
    internationalCerts: ['ISO 9001 Internal Quality Inspector', 'Certified Fabrication QC Coordinator'],
    applicableCodes: ['ISO 9001:2015', 'ISO/IEC 17025', 'EN 10204'],
    responsibilitiesAr: [
      'تنفيذ إخطارات ITP (RFI) وتوثيق نقل أرقام الصبات Heat Numbers',
      'تدقيق شهادات المعايرة وسلاسل الإسناد المتري ومكونات ملف التسليم النهائي MDR',
    ],
    responsibilitiesEn: [
      'Coordinate ITP Hold/Witness RFIs and verify EN 10204 3.1/3.2 heat transfer',
      'Audit instrument calibration certificates and assemble clean Mechanical Data Books',
    ],
    modules: applyModuleTeachingPatches(
      [
        {
          id: 'mod_qaqc_1',
          titleAr: 'الوحدة QAQC-1: خطط الفحص والاختبار (ITP) ونقاط التوقف والشهادة المادية EN 10204',
          titleEn: 'Module QAQC-1: Inspection & Test Plans (ITP) & EN 10204 Material Certificates',
          duration: '15 ساعة (9 نظري + 6 تطبيقي)',
          topicsAr: [
            'التمييز الصارم بين نقاط التوقف الإلزامية (Hold Point - H)، نقاط المشاهدة (Witness - W)، والمراجعة المستندية (Review - R)',
            'تدقيق شهادات اختبار المواد (MTR) والفرق بين شهادة EN 10204 Type 3.1 و Type 3.2 المعتمدة من طرف ثالث',
            'تتبع أرقام الصبات الحرارية (Heat Numbers) من شهادة المصنع وحتى موقع اللحام الميداني',
          ],
          topicsEn: [
            'Governing distinction between Hold Points (H), Witness Points (W), Surveillance (S), and Document Review (R)',
            'Auditing Mill Test Reports (MTRs): EN 10204 Type 3.1 vs third-party endorsed Type 3.2 certificates',
            'Full heat-number traceability from raw plate/pipe receiving through final weld map sign-off',
          ],
          learningOutcomesAr: [
            'يدير إشعارات الفحص (RFI) ويمنع تجاوز أي نقطة توقف دون حضور وتوقيع الجهة المعنية',
            'يدقق التركيب الكيميائي والخواص الميكانيكية في شهادات المواد EN 10204',
          ],
          learningOutcomesEn: [
            'Enforce ITP Hold and Witness notifications via formal RFIs without unauthorized bypass',
            'Verify chemical and mechanical compliance on EN 10204 3.1/3.2 material test certificates',
          ],
          quizId: 'qaqc-itp-q1',
        },
        {
          id: 'mod_qaqc_2',
          titleAr: 'الوحدة QAQC-2: إدارة عدم المطابقة (NCR/CAPA) واعتماد المختبرات ISO/IEC 17025',
          titleEn: 'Module QAQC-2: NCR / Root-Cause CAPA & ISO/IEC 17025 Lab Competence',
          duration: '15 ساعة (8 نظري + 7 دراسات حالة)',
          topicsAr: [
            'دورة حياة تقرير عدم المطابقة (NCR): العزل، تحليل السبب الجذري (5 Whys / Fishbone)، والإجراء التصحيحي والوقائي CAPA',
            'متطلبات ISO/IEC 17025 لمختبرات الفحص والمعايرة: سلسلة الإسناد القياسي (Traceability) والارتياب في القياس',
            'تجميع ملف التسليم النهائي للمشروع (Final Manufacturing Data Record - MDR)',
          ],
          topicsEn: [
            'NCR lifecycle: quarantine, Root Cause Analysis (5 Whys / Ishikawa), disposition, and CAPA verification',
            'ISO/IEC 17025 laboratory accreditation: calibration traceability and measurement uncertainty',
            'Compiling auditable Final Manufacturing Data Records (MDR) and hydrostatic test packages',
          ],
          learningOutcomesAr: [
            'يصيغ تقرير عدم مطابقة موثق بالأدلة ويقيم فعالية الإجراء التصحيحي لمنع التكرار',
            'يتحقق من سريان شهادات معايرة أجهزة NDT وإسنادها المتري وفق ISO/IEC 17025',
          ],
          learningOutcomesEn: [
            'Draft evidence-backed NCRs and verify root-cause corrective actions prevent recurrence',
            'Audit NDT equipment calibration certificates for ISO/IEC 17025 metrological traceability',
          ],
          quizId: 'qaqc-ncr-q2',
        },
      ],
      QAQC_L1_PATCHES
    ),
    keyFormulas: [
      { nameAr: 'نسبة الرفض باللحام (WRR KPI)', nameEn: 'Weld Repair / Reject Rate %', formula: 'WRR% = (Rejected Weld Length or Joints ÷ Total Inspected) × 100', noteAr: 'مؤشر إنذار مبكر لفرض الفحوصات التتبعية', noteEn: 'Triggers ASME B31.3 progressive spot tracing above cap' },
      { nameAr: 'مضاعف مقياس الضغط في الاختبار الهيدروستاتيكي', nameEn: 'Hydrotest Gauge Range Rule', formula: '1.5 × P_test ≤ Gauge Full Scale ≤ 4.0 × P_test', noteAr: 'ASME Sec V / B31.3 لتفادي أخطاء القراءة', noteEn: 'Optimizes resolution in middle third of dial scale' },
    ],
    practicalSkillsChecklist: [
      { id: 'q1-trace', skillAr: 'تدقيق سجل نقل أرقام الصبات ونظام ترميز المواد الملون قبل قص الألواح', skillEn: 'Verify raw plate/pipe heat numbers and witness hard-stamp transfer prior to flame cutting', codeStandard: 'ASME VIII UG-77 / EN 10204', importance: 'mandatory' },
      { id: 'q1-punch', skillAr: 'فرز وإغلاق قوائم الملاحظات Cat-A (تمنع الضغط) مقابل Cat-B (بعد الضغط) قبل الاختبار الهيدروستاتيكي', skillEn: 'Distinguish Category-A pre-hydrotest punch items from Category-B handover items', codeStandard: 'Test Pack QC', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'ISO 9001:2015 Quality Management Systems — Requirements & Auditing Practices', author: 'ISO', standardOrPublisher: 'ISO' },
      { title: 'ISO/IEC 17025:2017 — General Requirements for Competence of Testing & Calibration Labs', author: 'ISO / IEC', standardOrPublisher: 'ISO' },
    ],
  },
  // LEVEL 2 QA/QC
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني (كبير مفتشي ومُدقّقي الجودة — Senior QA/QC Auditor L2)',
    nameEn: 'Senior QA/QC Auditor & Statistical Control Engineer Level 2',
    academicStageAr: 'تدقيق الموردين ISO 19011، الضبط الإحصائي SPC (Cpk / Ppk)، وتطبيقات ISO/IEC 17020 والارتياب',
    academicStageEn: 'Supplier Audits (ISO 19011 / 17020), Statistical Process Control (Cp/Cpk) & Test Pack Authority',
    targetRoleAr: 'قيادة تدقيقات الموردين ومختبرات الفحص، حساب مؤشرات القدرة الإحصائية SPC و AQL، واعتماد حزم الاختبار والضغط',
    targetRoleEn: 'Lead vendor & lab audits per ISO 19011/17020, execute SPC/AQL defect trending, and sign off critical Test Packs & Hydrotests',
    prerequisitesAr: 'حمل QA/QC Level 1 وخبرة جودة مشاريع ≥ 24 شهراً',
    prerequisitesEn: 'QA/QC Level 1 with ≥ 24 months EPC/manufacturing QA/QC audit experience',
    trainingHours: 50,
    experienceMonths: 24,
    internationalCerts: ['ISO 9001 Lead Auditor (IRCA/CQI)', 'ASQ Certified Quality Engineer (CQE)'],
    applicableCodes: ['ISO 19011:2018', 'ISO/IEC 17020', 'ISO 2859-1 (AQL)', 'ASME B31.3 Ch. VI'],
    responsibilitiesAr: [
      'التخطيط وتنفيذ تدقيقات طرف ثانٍ على مصانع الأنابيب وشِفاه التوصيل (Flanges) ومختبرات NDT طبقاً لـ ISO 19011 و ISO/IEC 17020',
      'تحليل بيانات الجودة إحصائياً عبر مؤشرات Cp/Cpk وحدود مراقبة العمليات (Control Charts) وخطط أخذ العينات AQL',
      'مراجعة واعتماد حزم الاختبار الهيدروستاتيكي والنيوماتيكي وحساب طاقة الانفجار المخزنة لسلامة الهواء المضغوط',
    ],
    responsibilitiesEn: [
      'Execute second-party supplier and NDT laboratory audits per ISO 19011 and ISO/IEC 17020 impartiality/competence rules',
      'Compute Cp/Cpk process capability and manage progressive inspection sampling rules per ISO 2859-1 / ASME B31.3',
      'Approve pressurized Test Packs including pneumatic stored-energy exclusions and Category-M lethal-service sign-offs',
    ],
    modules: [
      {
        id: 'mod_qaqc_2_audit',
        titleAr: 'الوحدة QAQC-2.1: تدقيق أنظمة الجودة والموردين ISO 19011 واعتماد هيئات التفتيش ISO/IEC 17020',
        titleEn: 'Module QAQC-2.1: Second-Party Auditing (ISO 19011) & Inspection Body Impartiality (ISO 17020)',
        duration: '25 ساعة (12 نظري + 13 محاكاة تدقيق)',
        topicsAr: [
          'مبادئ وخطوات التدقيق حسب ISO 19011: إعداد خطة التدقيق، أخذ العينات الموضوعية، التمييز بين المخالفة الجسيمة Major والفرعية Minor والملاحظة OFI',
          'تصنيف استقلالية هيئات التفتيش ISO/IEC 17020 (Type A، B، C) وتضارب المصالح في مصانع ومختبرات الـ NDT',
          'التحقق من حزمة جودة المورد (Vendor Data Dossier) وتدقيق تزوير أو انتحال الشهادات (Counterfeit Material Controls)',
        ],
        topicsEn: [
          'ISO 19011 audit methodology: sampling risk, objective evidence trails, and grading Major vs Minor nonconformities vs OFIs',
          'ISO/IEC 17020 Types A, B, and C structural independence and technical signatory competence verification',
          'Detecting fraudulent/counterfeit MTRs (SUSPECT/CFSI screening) and vetting sub-tier NDE subcontractors',
        ],
        learningOutcomesAr: [
          'يصنف المخالفات بدقة بين Major (خرق نظامي يهدد السلامة أو انهيار ITP) و Minor أثناء تدقيق مورد',
          'يكتشف ثغرات التزوير الهندسي أو التضارب الإداري في تقارير طرف ثالث',
        ],
        learningOutcomesEn: [
          'Classify objective audit findings accurately between Major vs Minor systemic breakdowns per ISO 19011',
          'Execute counterfeit-material MTR cross-checks and uncover structural impartiality breaches under ISO 17020',
        ],
        technicalSummaryAr:
          'إتقان فن استجواب الأنظمة والوثائق الميدانية لكشف العيوب الخفية ومنع تسلل خامات مقلدة أو مختبرات فاقدة للنزاهة.',
        technicalSummaryEn:
          'Sharpening audit craft to expose systemic operational drift, compromised impartiality, and counterfeit material risks.',
        reviewNoteAr: 'مراجعة المستوى الثاني: شروط مخالفة Major vs Minor واستقلالية Type A/B/C في ISO 17020.',
        reviewNoteEn: 'QA/QC Level 2 review: Major vs Minor audit threshold and ISO 17020 Type A impartiality.',
        explanationSections: [
          {
            titleAr: '١. متى تتحول المخالفة أثناء التدقيق إلى Major Nonconformity؟',
            titleEn: '1. Crossing the Line Into a Major Nonconformity During an Audit',
            bodyAr:
              'الخطأ الفردي المعزول الذي لم يمس مطابقة المنتج (مثل نسيان توقيع صفحة في نموذج تدريبي داخلي مع استيفاء السجلات الأصلية) مخالفة بسيطة Minor؛ أما الانهيار الكلي لضبط العملية أو السماح بشحن منتج مجهول الصلاحية أو فقدان سلسلة المعايرة لعشرات الوصلات فهو Major يستوجب تجميد الاعتماد والشحن.',
            bodyEn:
              'An isolated lapse leaving product integrity intact is Minor; total breakdown of a control gate (e.g., releasing pressure parts with zero heat-traceability or missing calibration across production lots) constitutes a Major Nonconformity requiring immediate shipment freeze.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_qaqc2_cfsi',
            titleAr: 'مثال تدقيقي: اكتشاف تزوير محتمل في شهادة EN 10204 3.1 لشِفاه توصيل (Flanges) من فولاذ ASTM A105',
            titleEn: 'Worked Example: Spotting Suspect/Counterfeit MTR Discrepancies on A105 Flanges',
            scenarioAr:
              'وصلت 30 شَفّة توصيل 300# بعلامة مصنع X، مرفقة بشهادة MTR رقم صبة H-88412 توضح إجراء معالجة حرارية التطبيع (Normalized)، لكن القراءة الكيميائية للمنجنيز 1.45% ومكافئ الكربون 0.56% يتعديان حد ASTM A105 (<0.35% C, ≤ 0.45% CEV التعاقدي)، ورقم الختم على الشَّفّة غير موجود أصلاً.',
            scenarioEn:
              '30 Class 300 ASTM A105 flanges arrive with an MTR stating Heat H-88412 (Normalized), listing 1.45% Mn (CEV = 0.56 > project 0.45 cap) while physical flanges carry zero heat stamps.',
            stepsAr: [
              'ثلاث رايات حمراء فورية: غياب الختم المادي للـ Heat Number، كيمياء عالية التصلد تخالف عقد التوريد، وغياب تذييل المصنع الأصلي.',
              'رفع حالة SUSPECT/CFSI فوراً وتجميد الدفعة وإخضاع عينة لفحص OES-PMI واختبار صلادة وشاربي.',
            ],
            stepsEn: [
              'Three immediate Suspect/CFSI flags: unstamped physical flanges, CEV 0.56 exceeding project limit, and mismatched heat formatting.',
              'Quarantine entire batch as Suspect/Counterfeit Item and run portable OES PMI + hardness audit.',
            ],
            conclusionAr: 'تطبيق صارم لضوابط منع المواد المغشوشة قبل وصولها للحام أو الاختبار الهيدروستاتيكي.',
            conclusionEn: 'Preventing rogue metallurgy from entering pressure service via sharp forensic MTR screening.',
          },
        ],
        codeTraining: {
          primaryCode: 'ISO 19011:2018 & ISO/IEC 17020:2012 (Inspection Bodies)',
          codeRoleAr: 'قواعد استقلالية مفتشي الطرف الثالث مقابل المفتشين الداخليين في ISO 17020 وبناء خطة تدقيق قائمة على المخاطر.',
          codeRoleEn: 'Auditing Type A/B/C impartiality clauses under ISO/IEC 17020 and sampling/escalation protocols in ISO 19011.',
          editionNoteAr: 'وفق ISO/IEC 17020: مفتش النوع B قد يتبع الشركة الأم المصنّعة بشرط أن تقتصر خدماته التفتيشية على شركته الأم فقط، ويكون منفصلاً عن خطوط الإنتاج.',
          editionNoteEn: 'ISO/IEC 17020 Type B bodies form an identifiable, segregated unit inside a larger parent firm and inspect solely for their parent organization.',
          clauseGuide: [
            {
              clause: 'ISO/IEC 17020 Annex A.1',
              codeName: 'Type A Independence',
              titleAr: 'الشروط الصارمة لهيئة التفتيش المستقلة Type A',
              titleEn: 'Strict Independence Rules for Type A Inspection Bodies',
              ruleAr: 'لا يجوز لموظفي أو ملاك هيئة Type A الاشتراك في تصميم أو إنتاج أو توريد أو صيانة أو تشغيل المعدات التي يفحصونها أو تقاضي حوافز مرتبطة بعدد القبول.',
              ruleEn: 'Type A bodies and staff cannot engage in design, manufacturing, supply, installation, or operation of inspected items, nor receive pay tied to inspection pass rates.',
            },
          ],
          drills: [
            {
              id: 'drill_qaqc_2_17020',
              titleAr: 'تدريب ISO/IEC 17020: شركة تفتيش طرف ثالث تدير في الوقت نفسه عقود مقاولات لحام وصيانة',
              titleEn: 'Code Handling Drill: Evaluating Conflict of Interest Under ISO/IEC 17020 Type A',
              scenarioAr:
                'قدمت شركة عرضاً لتنفيذ تفتيش الطرف الثالث المستقل (Type A TPI) لمشروع خزانات جديد. خلال مراجعة التأهيل تبين أن الشركة نفسها تملك قسماً شقيقاً سيقوم بتوريد وتنفيذ لحامات خطوط الربط في نفس المصفاة وأن مدير المختبر يوقع في الحالتين.',
              scenarioEn:
                'A bidder applies as an independent Type A Third-Party Inspection body for a tank project. Pre-qualification reveals the same legal entity operates a sister welding/piping contractor division bidding on the project under a shared technical director.',
              dataReadout: 'Claimed Status: ISO 17020 Type A | Legal Entity Conflict: Shared Welding Contractor & Director',
              questionAr: 'ما التوصية القانونية الصارمة للعميل وفق ISO/IEC 17020 Annex A؟',
              questionEn: 'What compliance ruling applies under ISO/IEC 17020 Annex A.1?',
              optionsAr: [
                'استبعاد العرض عن فئة الطرف الثالث المستقل Type A لتعارض المصالح الجوهري في الملكية والإدارة المباشرة مع جهة التنفيذ (لا يمكن للحكم واللاعب أن يتبعا مديراً واحداً)',
                'الموافقة باشتراط توقيع تعهد شفهي بالنزاهة فقط',
                'اعتمادها تحت فئة Type A طالما يملكون جهاز UT معاير',
                'تخصيصها لفحص اللحامات التي قامت هي بتنفيذها أولاً',
              ],
              optionsEn: [
                'DISQUALIFY from Type A independent TPI eligibility due to severe structural & financial conflict of interest under shared ownership/directorship with the installing contractor',
                'Approve upon signing a personal honor pledge',
                'Grant Type A status if instruments carry valid calibration',
                'Assign them specifically to self-inspect their own welded pipes',
              ],
              correctIndex: 0,
              governingClause: 'ISO/IEC 17020 Annex A.1 & Clause 4.1 (Impartiality)',
              explanationAr: 'يفترض ISO/IEC 17020 أن الحياد الحقيقي يتطلب فصلاً قانونياً ومالياً وإدارياً كاملاً عن مقاولي التنفيذ والتوريد في فئة Type A.',
              explanationEn: 'Type A accreditation strictly bans structural, managerial, or financial entanglement with designers, suppliers, or contractors of inspected assets.',
            },
          ],
        },
        quizId: 'q_qaqc2_audit_pack',
      },
      {
        id: 'mod_qaqc_2_stats',
        titleAr: 'الوحدة QAQC-2.2: الضبط الإحصائي SPC، حساب الارتياب (ISO 17025 Uncertainty)، وإجازة حزم الضغط',
        titleEn: 'Module QAQC-2.2: Statistical Process Control (Cp/Cpk), Measurement Uncertainty & Pneumatic Safety',
        duration: '25 ساعة (12 نظري + 13 حسابات وتحليل)',
        topicsAr: [
          'مؤشرات قدرة العملية التصنيعية Cp و Cpk وتحليل الانحراف المعياري لمتغيرات التصنيع واللحام (مثل Cpk ≥ 1.33)',
          'فهم حساب الارتياب المعياري والموسّع في القياس (Measurement Uncertainty U = k × u_c) وفق دليل GUM / ISO 17025 وأثره عند الحواف الحرجة للقبول (Decision Rules / Guard Bands)',
          'حوكمة بدائل الاختبار الهيدروستاتيكي (Pneumatic Testing Safety) وفق ASME VIII & PCC-2 وحساب الطاقة المخزنة للانفجار',
        ],
        topicsEn: [
          'Process Capability metrics Cp vs Cpk (centering penalty) and SPC control chart stability rules',
          'ISO/IEC 17025 Expanded Measurement Uncertainty (k=2, 95% confidence) and ILAC-G8 Decision Rules (Guard-Banding near specification limits)',
          'Pre-test Test Pack closure rules, stored-energy calculations, and exclusion distances for hazardous Pneumatic Pressure Tests',
        ],
        learningOutcomesAr: [
          'يحسب مؤشر Cpk للتمييز بين عملية قادرة منضبطة وأخرى منزاحة نحو حد الرفض رغم ضيق تشتتها',
          'يطبق قاعدة الحسم (Guard Band / Decision Rule) عند مقارنة قراءة سماكة أو DFT تقف على حافة المواصفة مع وجود ارتياب قياس معروف',
        ],
        learningOutcomesEn: [
          'Compute Cp and Cpk from shop dimensional logs to prevent drifting processes from shipping edge rejects',
          'Apply ISO 17025 / ILAC-G8 guard-band decision rules when measured readings sit within instrument uncertainty of tolerance limits',
        ],
        technicalSummaryAr:
          'تحويل مهندس الجودة من متابع استمارات ورقية إلى محلل إحصائي ومهندس أمان لحزم الضغط يقرأ مخاطر الأرقام الحدية بدقة علمية.',
        technicalSummaryEn:
          'Upgrading QC engineers from checklist reviewers to statistical decision-makers and pressure-test risk authorities.',
        reviewNoteAr: 'مراجعة المستوى الثاني: معادلات Cp مقابل Cpk وتطبيق الحيز الحذر Guard Band في القرار.',
        reviewNoteEn: 'QA/QC Level 2 review: Cp vs Cpk calculation and ILAC-G8 Guard Band acceptance rules.',
        explanationSections: [
          {
            titleAr: '١. لماذا يفشل منتج رغم ارتفاع مؤشر Cp = 2.0 (فخ عدم التمركز Cpk)?',
            titleEn: '1. The Cpk Trap: Why a Tight, High-Cp Process Still Produces Scrap',
            bodyAr:
              'يقيس Cp فقط عرض التشتت الطبيعي للعملية مقارنةً بعرض التفاوت المطلوب (هل تتسع السماحية أم لا؟)، لكنه لا يعلم أين يقع المتوسط! فإذا انزاح متوسط سماكة الفولاذ إلى طرف التفاوت الأعلى يظل Cp=2.0 لكن نسبة الخروج عن الحد تصير فادحة ويُفضح ذلك فوراً بهبوط Cpk < 1.0.',
            bodyEn:
              'Cp compares process spread to total tolerance width, ignoring centering. A machine holding tiny scatter (Cp = 2.0) shifted near the upper spec limit will produce heavy rejects—exposed immediately by Cpk collapsing below 1.0.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_qaqc2_cpk',
            titleAr: 'مثال حسابي: حساب Cp و Cpk لعملية إنتاج أنابيب بسماكة مستهدفة 12.0 ± 0.6 mm',
            titleEn: 'Worked Example: Calculating Process Capability Cp & Cpk From Dimensional Data',
            scenarioAr:
              'السماحية المطلوبة لسمك جدار أنبوب هي USL = 12.6 mm و LSL = 11.4 mm. عينة الإنتاج المستقرة أعطت متوسط μ = 12.35 mm وانحرافاً معيارياً σ = 0.10 mm.',
            scenarioEn:
              'Pipe wall tolerance is 12.0 ± 0.6 mm (USL = 12.6 mm, LSL = 11.4 mm). Shop run gives sample mean μ = 12.35 mm and σ = 0.10 mm.',
            formula: 'Cp = (USL − LSL) / (6σ)   |   Cpk = min( (USL − μ)/(3σ),  (μ − LSL)/(3σ) )',
            stepsAr: [
              'قدرة العرض الكلي: Cp = (12.6 − 11.4) / (6 × 0.10) = 1.2 / 0.6 = 2.00 (تشتت ممتاز!).',
              'الحد الأعلى: (12.6 − 12.35) / (3 × 0.10) = 0.25 / 0.30 = 0.833.',
              'الحد الأدنى: (12.35 − 11.4) / 0.30 = 3.167 ⇒ إذن Cpk = 0.833 (< 1.33 المستهدف!).',
            ],
            stepsEn: [
              'Cp = (12.6 − 11.4) / (6 × 0.10) = 2.00 (tight natural spread).',
              'Cpu = (12.6 − 12.35) / (3 × 0.10) = 0.833 | Cpl = 3.167 ⇒ Governing Cpk = 0.833 (< 1.33 target).',
            ],
            conclusionAr: 'الآلة دقيقة جداً لكنها غير متمركزة (منزاحة أعلى بـ +0.35 mm)؛ يلزم ضبط مركز الإعداد فوراً قبل تصدير أنابيب زائدة السمك/الوزن.',
            conclusionEn: 'Tooling is very repeatable (Cp = 2.0) but off-center (+0.35 mm high), failing the 1.33 Cpk gate until re-centered.',
          },
        ],
        codeTraining: {
          primaryCode: 'ISO/IEC 17025 Cl. 7.8.6 / ILAC-G8 (Decision Rules) & ASME PCC-2 Art. 501 (Pneumatic)',
          codeRoleAr: 'تطبيق قواعد حسم القبول عند اقتراب النتيجة من الحد التشريعي (Guard Band) وحساب مسافة الأمان في الاختبار الهوائي.',
          codeRoleEn: 'Applying ILAC-G8 / ISO 17025 Decision Rules and ASME PCC-2 stored-energy pneumatic hazard evaluations.',
          editionNoteAr: 'الاختبار النيوماتيكي (بالهواء أو النيتروجين المضغوط) يحمل طاقة قابلة للانفجار تعادل مئات أضعاف نفس الحجم والضغط بالماء؛ لذا يُحظر في المواقع إلا عند استحالة الماء هندسياً.',
          editionNoteEn: 'Compressed gas stores up to ~200× more explosive expansion energy than incompressible water; ASME codes restrict pneumatic testing strictly to documented water-ineligible circuits.',
          clauseGuide: [
            {
              clause: 'ISO/IEC 17025 Cl. 7.8.6 & ILAC-G8',
              codeName: 'Decision Rules & Guard Bands',
              titleAr: 'التصرف عند وقوع القراءة داخل هامش الارتياب قرب الحد الأقصى',
              titleEn: 'Binary vs Guard-Banded Pass Decisions Under Uncertainty',
              ruleAr: 'عندما تطلب المواصفة دقة صارمة بحراسة (Guard Band W = U)، أي قراءة لا تتجاوز حد القبول بأمان ≥ الارتياب الموسع لا تُعتبر ناجحةً بيقين 95%.',
              ruleEn: 'Under Guard-Banded acceptance, a reading passes strictly only if inside the Spec Limit by at least Expanded Uncertainty U (e.g., max limit − U).',
            },
          ],
          drills: [
            {
              id: 'drill_qaqc_2_pneum',
              titleAr: 'تدريب ASME B31.3 & PCC-2: طلب استبدال الاختبار الهيدروستاتيكي بضغط هواء 40 bar داخل مصفاة عاملة لتوفير زمن التجفيف',
              titleEn: 'Code Handling Drill: Requesting 40 bar Pneumatic Test Over Water Hydrotest Simply for Schedule',
              scenarioAr:
                'طلب مقاول الأنابيب تحويل اختبار ضغط خط هيدروكربوني كبير قطره 24 بوصة عند ضغط اختبار 40 bar من ماء هيدروستاتيكي إلى نيتروجين مضغوط (Pneumatic Test) داخل منطقة مصفاة مأهولة بحجة تجنب عناء تفريغ وتجفيف الماء.',
              scenarioEn:
                'A piping contractor requests switching a 24-inch process header test at 40 bar from standard water Hydrostatic Testing to Nitrogen Pneumatic Testing inside an occupied operating plant solely to avoid water-drying effort.',
              dataReadout: 'Pipe: 24" Header | Test Pressure: 40 bar | Reason: Skip Water Draining',
              questionAr: 'ما القرار الملزم لمهندس QA/QC طبقاً لـ ASME B31.3 345.5 & ASME PCC-2 Art. 501؟',
              questionEn: 'What ruling applies under ASME B31.3 Para. 345.5 & ASME PCC-2 Art. 501?',
              optionsAr: [
                'رفض الاختبار النيوماتيكي رفضاً قاطعاً ما لم تكن هناك استحالة تصميمية أو عملية حقيقية للماء (مثل حمل وزن يدمر الدعامات أو تفاعل كيميائي حتمي لا يعالج) وبعد موافقة المالك و 100% فحص NDT وحساب مسافة الإخلاء من طاقة الانفجار',
                'الموافقة تلقائياً لأن النيتروجين أسرع في التفريغ',
                'زيادة ضغط الاختبار بالنيتروجين إلى 1.5× لتشابه الماء',
                'تنفيذ الاختبار ليلاً بدون إخلاء أو فحص لحام مسبق',
              ],
              optionsEn: [
                'REJECT schedule-driven pneumatic request: ASME B31.3 allows hazardous pneumatic testing ONLY when hydrotesting is truly impractical (structural collapse/process damage), requiring Owner risk sign-off, 100% NDE, and blast exclusion perimeters',
                'Approve automatically to save draining schedule',
                'Pressurize nitrogen to 1.5× design like water',
                'Run test at night without exclusion barriers',
              ],
              correctIndex: 0,
              governingClause: 'ASME B31.3 Para. 345.5.1 & ASME PCC-2 Art. 501',
              explanationAr: 'كوارث انفجار الاختبار النيوماتيكي تقذف الشظايا لمئات الأمتار. تشترط الأكواد إثباتاً هندسياً لاستحالة الماء (وليس مجرد توفير وقت التجفيف)، ومعامل ضغط 1.1× فقط بدلاً من 1.5× للماء مع 100% UT/RT وفحص مرحلة مبدئي عند 1.7 bar.',
              explanationEn: 'Pneumatic failures unleash shrapnel across large blast radii; codes mandate proving hydro-impracticability, lowering pressure ratio to 1.1×, 100% volumetric/surface NDE, and strict blast exclusion zones.',
            },
          ],
        },
        quizId: 'q_qaqc2_stats_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'مؤشر تمركز العملية Cpk', nameEn: 'Centered Process Capability Cpk', formula: 'Cpk = min( (USL − μ)/(3σ), (μ − LSL)/(3σ) )', noteAr: 'الهدف القياسي في الجودة الصناعية ≥ 1.33', noteEn: 'Target ≥ 1.33 to prevent out-of-spec drift' },
      { nameAr: 'معادلة الارتياب الموسّع ISO 17025', nameEn: 'Expanded Uncertainty (95%)', formula: 'U = k × √(u₁² + u₂² + … + uₙ²)   [k = 2]', noteAr: 'يحدد الحيز الحذر (Guard Band) عند الحدود الحرجة', noteEn: 'Defines ILAC-G8 acceptance guard bands' },
    ],
    practicalSkillsChecklist: [
      { id: 'q2-audit', skillAr: 'إدارة اجتماع افتتاح/ختام تدقيق ISO 19011 وصياغة NCR موضوعي بأدلة قاطعة', skillEn: 'Chair ISO 19011 supplier audit meetings and draft evidence-linked Major/Minor NCRs', codeStandard: 'ISO 19011', importance: 'mandatory' },
      { id: 'q2-cpk', skillAr: 'تحليل جداول التشتت وحساب Cpk واكتشاف تحيز المعايرة قبل شحن الدفعة', skillEn: 'Perform SPC Cpk analysis and run ILAC-G8 guard-band disposition audits', codeStandard: 'ISO 17025 / CQE', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'ISO 19011:2018 — Guidelines for Auditing Management Systems', author: 'ISO', standardOrPublisher: 'ISO' },
      { title: 'ASME PCC-2 Article 501 — Pressure and Tightness Testing (Pneumatic Stored Energy)', author: 'ASME', standardOrPublisher: 'ASME' },
    ],
  },
  // LEVEL 3 QA/QC
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث (مدير/استشاري ضمان الجودة الشاملة — QA/QC Director & Code Arbitrator L3)',
    nameEn: 'Principal QA/QC Architect & Technical Arbitrator Level 3',
    academicStageAr: 'تأسيس نظام الجودة ISO 9001 / ISO 17025، التكاليف الخفية للرداءة COPQ، وحوكمة التنازلات الهندسية',
    academicStageEn: 'Enterprise QMS/Lab Architecture (ISO 9001/17025), Cost of Poor Quality (COPQ) & Code Deviation Arbitration',
    targetRoleAr: 'تأسيس سياسات الجودة للمشاريع الكبرى ومختبرات الفحص، إدارة تكلفة الجودة السيئة COPQ، والحسم التعاقدي في النزاعات الكودية وتنازلات Use-As-Is',
    targetRoleEn: 'Architect enterprise project QMS and ISO 17025 accreditation systems, govern Cost of Poor Quality metrics, and arbitrate high-stakes Use-As-Is concessions',
    prerequisitesAr: 'QA/QC Level 2 وخبرة إدارة جودة وهندسة مشاريع ≥ 48 شهراً',
    prerequisitesEn: 'QA/QC Level 2 with 48 months EPC QA leadership or lab accreditation management',
    trainingHours: 60,
    experienceMonths: 48,
    internationalCerts: ['Principal QA Director / Lead Assessor', 'ISO/IEC 17025 Technical Assessor'],
    applicableCodes: ['ISO 9001:2015', 'ISO/IEC 17025', 'ISO 3834-2', 'ASME Sec VIII U-1 / NBIC'],
    responsibilitiesAr: [
      'بناء منظومة الجودة الشاملة لمشاريع الطاقة طبقاً لـ ISO 3834-2 (جودة اللحام الشاملة) واعتماد مختبرات الـ NDT تحت ISO/IEC 17025',
      'نمذجة وخفض التكلفة الإجمالية لسوء الجودة COPQ (منع، تقييم، فشل داخلي، وفشل ميداني خارجي)',
      'رئاسة لجان التحكيم التعاقدي والفني في التنازلات الحرجة (Use-As-Is Concessions) وتكامل المعايير بين ASME و EN/ISO',
    ],
    responsibilitiesEn: [
      'Architect comprehensive EPC quality systems (ISO 3834-2 welding quality) and take NDE labs through full ISO/IEC 17025 accreditation',
      'Drive board-level Cost of Poor Quality (COPQ) optimization balancing prevention investment against internal/external failure rework',
      'Chair Technical Deviation Boards arbitrating Use-As-Is concessions, Owner waivers, and cross-standard harmonizations',
    ],
    modules: [
      {
        id: 'mod_qaqc_3_qms',
        titleAr: 'الوحدة QAQC-3.1: معمارية أنظمة الجودة الشاملة (ISO 3834-2 & ISO 17025) واقتصاديات COPQ',
        titleEn: 'Module QAQC-3.1: Enterprise Welding QMS (ISO 3834-2), 17025 Accreditation & Cost of Poor Quality',
        duration: '30 ساعة (16 نظري + 14 إدارة استراتيجية)',
        topicsAr: [
          'مصفوفة المتطلبات الشاملة للّحام وفق ISO 3834-2: تأهيل منسقي اللحام (ISO 14731)، تدفق المواد، ودمجها داخل نظام الجودة',
          'بناء ملف اعتماد مختبر فحوصات وتقييم الارتياب ومقارنات الكفاءة بين المختبرات Proficiency Testing (ISO 17043)',
          'نموذج تكلفة الجودة PAF (Prevention, Appraisal, Internal Failure, External Failure) وخفض الفشل المكلف بالمشروع',
        ],
        topicsEn: [
          'Integrating ISO 3834-2 Comprehensive Welding Requirements and ISO 14731 Responsible Welding Coordinator governance',
          'Taking an NDE/calibration lab to ISO/IEC 17025 accreditation: method validation, proficiency testing, and internal audit closure',
          'PAF Cost of Quality economics: shifting budgets from reactive External Failure rework toward Upstream Prevention',
        ],
        learningOutcomesAr: [
          'يقيم مواءمة مصنع تصنيع ثقيل مع شروط ISO 3834-2 الشاملة قبل منحه عقود أوعية ضغط عالية المخاطر',
          'يعرض خطة خفض COPQ للإدارة التنفيذية توضح العائد من زيادة فحص التجهيز المسبق على تقليص تكاليف الحفر والـ RT',
        ],
        learningOutcomesEn: [
          'Audit pressure-vessel shops against ISO 3834-2 comprehensive welding quality requirements before contract award',
          'Model PAF Cost of Poor Quality dashboards demonstrating ROI of preventive fit-up checks over reactive repair rework',
        ],
        technicalSummaryAr:
          'إدارة منظومة الجودة من منظور استراتيجي يجمع صرامة المقاييس الدولية ISO 3834/17025 والعائد الاقتصادي للمشاريع الكبرى.',
        technicalSummaryEn:
          'Elevating quality leadership from compliance policing to enterprise ISO 3834/17025 architecture and COPQ optimization.',
        reviewNoteAr: 'مراجعة المستوى الثالث: عناصر ISO 3834-2 الأربعة لتكلفة الجودة PAF ومخططات الكفاءة Proficiency Testing.',
        reviewNoteEn: 'QA/QC Level 3 review: ISO 3834-2 welding systems, ISO 17043 proficiency testing, and PAF economics.',
        explanationSections: [
          {
            titleAr: '١. لماذا يفرض قانون "1-10-100" في اقتصاديات الجودة الفحص الاستباقي؟',
            titleEn: '1. The 1-10-100 Cost of Quality Multiplier Across Fabrication Lifecycle',
            bodyAr:
              'ضبط زاوية الشطف ونظافة المستهلك قبل اللحام يكلف 1 دولار (تكلفة المنع Prevention)؛ واكتشاف الخطأ أثناء فحص RT في الورشة وإعادة حفره يكلف 10 دولارات (فشل داخلي Internal Failure)؛ أما ترك عيب حرج حتى تسرب خط نفط بحري في التشغيل فيكلف 100 إلى 1000 ضعف (فشل خارجي + توقف إنتاج وغرامات بيئية)!',
            bodyEn:
              'Fixing a bevel gap or baking electrodes before welding costs $1 (Prevention). Catching and gouging out a rejected pass on the shop floor costs $10 (Internal Failure). Letting a missed flaw fail offshore after commissioning escalates to $100+ (External Failure, shutdowns, liabilities).',
          },
        ],
        workedExamples: [
          {
            id: 'ex_qaqc3_copq',
            titleAr: 'مثال حسابي: تحليل وفورات COPQ عند خفض معدل رفض اللحامات من 8% إلى 1.8%',
            titleEn: 'Worked Example: Quantifying Annual COPQ Savings From Preventive QC Controls',
            scenarioAr:
              'مشروع أنابيب يضم 2,500 وصلة (متوسط تكلفة إصلاح الوصلة الواحدة بما يشمل الحفر وإعادة اللحام و RT وتأخير الرافعات = 1,400 دولار). أدى تدريب اللحامين وتشديد Fit-Up (تكلفة وقائية إضافية = 35,000 دولار) لخفض معدل الرفض من 8% إلى 1.8%. أحسب صافي الوفورات.',
            scenarioEn:
              'A 2,500-weld piping project averages $1,400 per weld repair (gouging, re-weld, repeat RT, crane delay). Investing $35,000 in preventive fit-up QA & welder coaching cuts reject rate from 8.0% to 1.8%. Compute net COPQ gain.',
            stepsAr: [
              'تكلفة الفشل قبل التحسين = (2500 × 0.08) × 1,400 = 200 × 1,400 = 280,000 دولار.',
              'تكلفة الفشل بعد التحسين = (2500 × 0.018) × 1,400 = 45 × 1,400 = 63,000 دولار (وفر فشل = 217,000 دولار).',
              'صافي الوفورات بعد خصم الاستثمار الوقائي = 217,000 − 35,000 = 182,000 دولار وفر مباشر.',
            ],
            stepsEn: [
              'Pre-improvement failure cost = (2,500 × 0.08) × $1,400 = 200 × $1,400 = $280,000.',
              'Post-improvement failure cost = (2,500 × 0.018) × $1,400 = 45 × $1,400 = $63,000 ($217,000 failure saved).',
              'Net ROI after $35,000 prevention investment = +$182,000 direct project savings.',
            ],
            conclusionAr: 'كل دولار يُنفق في المنع والتفتيش المبكر وفّر أكثر من 6 دولارات في تكلفة الفشل المباشرة.',
            conclusionEn: 'Every $1 spent on preventive QC yielded >$6 in avoided rework, testing, and schedule loss.',
          },
        ],
        codeTraining: {
          primaryCode: 'ISO 3834-2 (Comprehensive Welding Quality) & ISO/IEC 17025 / ISO 17043',
          codeRoleAr: 'تطبيق متطلبات ISO 3834-2 في فحص الباطن والتنسيق والمراجعة الدورية، وشروط مقارنة الكفاءة المخبريّة.',
          codeRoleEn: 'Implementing ISO 3834-2 welding system architecture and ISO/IEC 17025 Proficiency Testing rules.',
          editionNoteAr: 'في ISO 3834-2 لا تُعتبر الورشة مؤهلة ما لم تعيّن رسمياً "منسق لحام مسؤول" (RWC) ذا صلاحيات مستقلة طبقاً للمعيار ISO 14731.',
          editionNoteEn: 'ISO 3834-2 mandates formal appointment of a competent Responsible Welding Coordinator (RWC) per ISO 14731.',
          clauseGuide: [
            {
              clause: 'ISO 3834-2 Cl. 7 & ISO 14731',
              codeName: 'Welding Coordination Authority',
              titleAr: 'صلاحيات ومسؤوليات منسق اللحام المعتمد',
              titleEn: 'Mandatory RWC Decision Authority',
              ruleAr: 'يجب أن يمتلك منسق اللحام (RWC) صلاحية توقيع الـ WPS و WPQ وإيقاف أي لحام مخالف دون ضغط من الإنتاج.',
              ruleEn: 'The Responsible Welding Coordinator must hold documented authority over WPS/WPQ release and unconditional stop-work rights.',
            },
          ],
          drills: [
            {
              id: 'drill_qaqc_3_17025',
              titleAr: 'تدريب ISO/IEC 17025: مختبر فحوصات يفشل في اختبار مقارنة الكفاءة المخبري (Proficiency Test)',
              titleEn: 'Code Handling Drill: NDE/Calibration Lab Scores Unsatisfactory (|z| > 3) in Proficiency Testing',
              scenarioAr:
                'اشترك مختبر المعايرة والاختبارات الميكانيكية (المعتمد ISO 17025) في جولة اختبار كفاءة دولية (ILC/PT) وحصل على قيمة تقييم |z-score| = 3.4 (نتيجة غير مرضية > 3.0) في قياس طاقة صدم Charpy، ولم يقم بأي تحقيق بحجة أنها "جولة سنوية فقط".',
              scenarioEn:
                'An ISO/IEC 17025 accredited materials lab participates in an interlaboratory Proficiency Test (PT) for Charpy Impact energy and receives |z-score| = 3.4 (Unsatisfactory > 3.0), but files it away without investigation claiming "PT is just an annual formality."',
              dataReadout: 'PT Metric: Charpy CVN | Result: |z-score| = 3.4 (Action Cap: > 3.0) | Action: Filed Without RCA',
              questionAr: 'ما القرار الرقابي الملزم تجاه شهادة المختبر وعمل العملاء؟',
              questionEn: 'What ruling applies under ISO/IEC 17025 Clause 7.7.2 & 7.10?',
              optionsAr: [
                'مخالفة جسيمة (Major Nonconformity) ضد ISO 17025 Cl. 7.7.2/7.10: تجاوز |z|≥3.0 يستوجب فوراً إيقاف إصدار نتائج صدم معتمدة، فتح تحقيق NCR/RCA لمعايرة البندول والتحقق الأثر الرجعي على شهادات العملاء الأخيرة، وإعادة اختبار الكفاءة بنجاح',
                'النتيجة عادية لأن 3.4 قريبة من 3.0',
                'إخفاء النتيجة عند تدقيق هيئة الاعتماد والاكتفاء بجولة داخلية',
                'تغيير معادلة حساب z-score يدوياً في التقرير',
              ],
              optionsEn: [
                'MAJOR Nonconformity under ISO/IEC 17025 Cl. 7.7 & 7.10: |z| ≥ 3.0 mandates immediate suspension of accredited Charpy reporting, formal NCR/RCA on pendulum calibration, customer-impact recall review, and verified repeat PT passing',
                'Acceptable because 3.4 is close to 3.0',
                'Omit PT failure during accreditation surveillance audit',
                'Manually recalculate z-score to force pass',
              ],
              correctIndex: 0,
              governingClause: 'ISO/IEC 17025 Clause 7.7.2, 7.10 & ILAC-P9',
              explanationAr: 'اختبارات الكفاءة PT هي المقياس الخارجي الموضوعي لنزاهة دقة المختبر؛ |z| ≥ 3.0 يثبت انحرافاً إحصائياً حقيقياً يوجب تعليق الاعتماد الجزئي وتحقيقاً جذرياً وتأمين العملاء.',
              explanationEn: 'An Unsatisfactory PT z-score (|z| ≥ 3.0) proves systemic bias or error; accredited labs must halt impacted reports, investigate root cause, and alert affected clients.',
            },
          ],
        },
        quizId: 'q_qaqc3_qms_pack',
      },
      {
        id: 'mod_qaqc_3_arbitration',
        titleAr: 'الوحدة QAQC-3.2: حوكمة التنازلات الهندسية (Concessions / Use-As-Is)، تعارض الأكواد، وتسليم المشاريع',
        titleEn: 'Module QAQC-3.2: Governing Technical Concessions (Use-As-Is), Cross-Code Conflicts & Legal Handover',
        duration: '30 ساعة (15 نظري + 15 محاكمات وتحكيم هندسي)',
        topicsAr: [
          'إدارة طلبات التنازل والانحراف (Concession / Engineering Deviation Request): متى يُرفض قطعاً (خرق سلامة/قانون) ومتى يُقبل بتدعيم حسابات FFS',
          'فض التعارض بين كود التصنيع (ASME VIII)، ومواصفة العميل المشروعية (Client Project Spec)، والمصنف القانوني للدولة',
          'بروتوكول المصادقة النهائية لملفات الجودة الرقمية (MDR Sign-Off)، وتسليم الختم المعتمد (Code Stamp / NB Registration)',
        ],
        topicsEn: [
          'Structuring Concession / Deviation Boards: strictly separating non-negotiable statutory/code safety rules from commercial Use-As-Is waivers supported by engineering calcs',
          'Resolving Precedence Hierarchies when Local Law, Client Spec, and Construction Code (ASME/AWS) conflict',
          'Final Data Book (MDR) verification, Authorized Inspector (AI) sign-off, ASME U-1A Data Report & National Board registration audits',
        ],
        learningOutcomesAr: [
          'يدير لجنة البت في طلب تنازل معقد بمستندات حسابية وقانونية دون كسر المتطلبات الحاكمة للكود أو موافقة المصمم الأصلي',
          'يحدد الوثيقة الأعلى سلطة (Order of Precedence) عند تعارض بند مخفف في ASME مع بند أشد في مواصفة العميل التعاقدية',
        ],
        learningOutcomesEn: [
          'Chair Use-As-Is deviation boards vetting structural/corrosion mechanics vs unwaivable code compliance lines',
          'Enforce contractual Order of Precedence cleanly when Client Specifications tighten baseline ASME/API allowances',
        ],
        technicalSummaryAr:
          'إتقان أعلى منصب تحكيمي في ضمان الجودة: الموازنة الدقيقة بين صرامة الكود التعاقدي، والسلامة الإنشائية، واستمرارية تسليم المشروع.',
        technicalSummaryEn:
          'Executing executive QA arbitration balancing code legality, pressure integrity, and contractual precision.',
        reviewNoteAr: 'مراجعة المستوى الثالث: قاعدة الأشد تقييداً (Most Stringent Requirement Wins) وضوابط Use-As-Is في ASME.',
        reviewNoteEn: 'QA/QC Level 3 review: Most-Stringent Precedence rule and ASME Authorized Inspector waiver boundaries.',
        explanationSections: [
          {
            titleAr: '١. القاعدة الذهبية في تعارض المواصفات والأكواد: "الأكثر صرامة يحكم"',
            titleEn: '1. Resolving Code vs Client Spec Conflicts: Most Stringent Requirement Governs',
            bodyAr:
              'يضع الكود القياسي (مثل ASME VIII أو AWS D1.1) الحد الأدنى للسلامة ولا يجوز النزول عنه أبداً؛ وإذا نصت مواصفة المالك التعاقدية على متطلب أشد (مثلاً 100% RT بدلاً من Spot RT، أو صلابة ≤ 200 HB بدلاً من 225 HB)، فالتنفيذ يلزم بالشرط الأشد دون تفاوض إلا بتعديل تعاقدي رسمي موقع من المالك.',
            bodyEn:
              'Construction codes (ASME/API/AWS) define the mandatory legal safety floor—you can NEVER waive below code without statutory authority. When an Owner Project Spec adds stricter rules (e.g., 100% UT over Spot RT), the stricter contractual obligation governs unless waived formally in writing by Owner Engineering.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_qaqc3_u1a',
            titleAr: 'مثال تدقيقي: تعارض بين سماكة وصلة مختومة U-1A والملف الحسابي لوعاء الضغط',
            titleEn: 'Worked Example: Pre-Stamp Audit of ASME Form U-1A Before Authorized Inspector Sign-Off',
            scenarioAr:
              'أثناء المراجعة النهائية لملف وعاء ASME VIII قبل ختم الحرف "U"، تبين أن الشهادة U-1A سجلت اختبار الهيدروستاتيك عند 2.4 MPa لكن تقرير المعايرة لمقياس الضغط أثناء الاختبار مؤرخ بيومين *بعد* تاريخ الاختبار المذكور في التقرير!',
            scenarioEn:
              'During final MDR review prior to ASME "U" stamping, Form U-1A cites hydrotest completion on May 10 at 2.4 MPa, yet the attached calibration certificate for the pressure gauge shows calibration issued May 12.',
            stepsAr: [
              'فجوة زمنية قاطعة (Chronological Audit Failure): لا يُثبت السجل صلاحية المقياس وقت الاختبار الفعلي!',
              'عدم توقيع الـ U-1A أو الختم الحديدي؛ بل مطابقة سجل المعايرة السابق لشهادة قديمة تغطي يوم 10 مايو أو إعادة اختبار الهيدروستاتيك أمام المفتش المفوض (AI).',
            ],
            stepsEn: [
              'Broken chronological audit trail: calibration certificate post-dates the hydrotest witness date.',
              'Hold ASME U-1A / stamping: retrieve the preceding valid calibration cert covering May 10, OR repeat hydrotest witnessed by Authorized Inspector.',
            ],
            conclusionAr: 'حماية السمعة القانونية للمنشأة والمفتش عبر دقة تتبع التواريخ قبل الختم القانوني النهائي.',
            conclusionEn: 'Safeguarding ASME Stamp legality by refusing anomalous chronological records before Form U-1A execution.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec VIII Div. 1 (U-1/U-2/UG-90..116) & ISO 9001 Cl. 8.7 (Nonconforming Outputs)',
          codeRoleAr: 'مراجعة صلاحيات المفتش المفوض (Authorized Inspector - AI) والالتزام بعدم التنازل أبداً عن شروط السلامة الإلزامية.',
          codeRoleEn: 'Defining Authorized Inspector (AI) authority boundaries and contractual precedence in Use-As-Is waivers.',
          editionNoteAr: 'وفق ASME VIII: لا يملك لا المقاول ولا حتى استشاري المالك سلطة إلغاء متطلب صريح في كود ASME ما لم يصدر له Code Case معتمد أو استثناء من الولاية القضائية و Authorized Inspector.',
          editionNoteEn: 'Even an Owner cannot unilaterally waive a mandatory ASME code rule on a stamped vessel without formal jurisdictional variance or Code Case.',
          clauseGuide: [
            {
              clause: 'ASME VIII UG-90 & ISO 9001 Cl. 8.7',
              codeName: 'Concession & Stamping Authority',
              titleAr: 'ضوابط التنازل عن مواصفات المالك مقابل متطلبات الكود المُلزم',
              titleEn: 'Client Concession Authority vs Non-Waivable Code Mandates',
              ruleAr: 'يحق للعميل التنازل كتابياً فقط عن شروط مواصفته الإضافية التي تفوق الكود، أما الحد الأدنى للكود نفسه فلا يتنازل عنه لكي يظل الوعاء مؤهلاً للختم الرسمي.',
              ruleEn: 'Owners may grant written concessions only down to the governing Construction Code floor; breaching the Code itself forfeits ASME Stamping eligibility.',
            },
          ],
          drills: [
            {
              id: 'drill_qaqc_3_waiver',
              titleAr: 'تدريب التحكيم الهندسي: طلب مقاول Use-As-Is لإبقاء وصلة بها 8 mm قصور انصهار بيني على وعاء Full RT (ASME VIII UW-51)',
              titleEn: 'Code Handling Drill: Requesting "Use-As-Is" Concession on a Stamped ASME VIII Vessel With Lack of Fusion',
              scenarioAr:
                'طلب مدير المشروع والمقاول توقيع طلب تنازل (Concession Request: Use-As-Is) لترك مؤشر قصور انصهار بيني (LOF) طوله 8 mm داخل لحام طولي لوعاء ضغط مُصنّع بالكود ASME Sec VIII Div. 1 ومطلوب ختمه بـ "U-Stamp" (معدل فحص 100% RT E=1.0) بدعوى أن حسابات الـ FEA أثبتت كفاءته.',
              scenarioEn:
                'To avoid schedule delay, Project Management submits a Concession Request ("Use-As-Is") to retain an 8 mm Lack of Fusion (LOF) planar flaw detected on 100% RT of an ASME VIII Div. 1 "U-Stamped" longitudinal seam (E=1.0), attaching an FEA stress note.',
              dataReadout: 'Vessel: ASME VIII "U" Stamp (RT-1 Full) | Flaw: 8 mm LOF | Proposed: Use-As-Is Concession',
              questionAr: 'ما القرار التحكيمي الصحيح من مدير/استشاري QA/QC Level 3؟',
              questionEn: 'What definitive ruling must the Level 3 QA/QC Authority issue?',
              optionsAr: [
                'رفض التنازل (Use-As-Is) قطعياً لوعاء مختوم U-Stamp: كود ASME VIII UW-51(b) يرفض أي قصور انصهار بيني مهما كان طوله؛ ولا تملك أي لجنة تنازل إبقاء عيب مخالف لصريح الكود على وعاء قيد التصنيع والختم بـ U (يجب الحفر والإصلاح، إلا إذا قرر المالك تطبيق استبدال الكود عبر ASME VIII Div. 2 / Code Case مسبق وتغيير التصميم بالكامل مع AI)',
                'الموافقة فوراً طالما أُرفقت حسابات FEA ووافق مدير المشروع',
                'تخفيض الفحص من RT-1 إلى RT-3 مع إبقاء E=1.0',
                'كتابة الموافقة على شهادة المالك وإغلاق التقرير',
              ],
              optionsEn: [
                'REJECT the Use-As-Is Concession on a new "U-Stamped" ASME VIII-1 vessel: UW-51 prohibits ANY lack of fusion regardless of length — Owners cannot waive mandatory Construction Code clauses on a stamped new-build; mandate excavation & repair',
                'Approve based on internal FEA and Project Manager sign-off',
                'Downgrade radiography while keeping E=1.0',
                'Stamp the vessel anyway and note LOF on internal memo',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec VIII Div. 1 UW-51(b) & UG-90',
              explanationAr: 'أهم فارق في المستوى الثالث: تقييم FFS API 579 مخصص للمعدات *في الخدمة* (Post-Construction)، أما *أثناء تصنيع* وعاء جديد يحمل ختم ASME U-Stamp فالتزام كود التصنيع (صفر LOF) قانوني ملزم لا يسقطه تنازل Use-As-Is.',
              explanationEn: 'Crucial Level 3 distinction: Fitness-For-Service (API 579) applies to IN-SERVICE post-construction equipment; new ASME U-Stamped construction must strictly meet UW-51 planar flaw zero-tolerance.',
            },
          ],
        },
        quizId: 'q_qaqc3_arb_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'تكلفة الجودة الإجمالية (PAF)', nameEn: 'Total Cost of Quality (COQ)', formula: 'COQ = Prevention + Appraisal + Internal Failure + External Failure', noteAr: 'الاستثمار في المنع يخفض الفشل الداخلي والخارجي أضعافاً', noteEn: 'Shifts total cost downward via defect prevention' },
      { nameAr: 'سلم الأولوية التعاقدي', nameEn: 'Precedence Hierarchy Rule', formula: 'Local Statutory Law → Mandatory Code Floor → Stricter Client Project Spec', noteAr: 'الأكثر صرامة يحكم ولا تنازل تحت الحد الكودي', noteEn: 'Never waive below Construction Code minimums' },
    ],
    practicalSkillsChecklist: [
      { id: 'q3-17025', skillAr: 'إدارة ملف تأهيل مختبر NDT/معايرة لاستيفاء متطلبات ISO/IEC 17025', skillEn: 'Direct full ISO/IEC 17025 quality system, uncertainty & PT compliance for NDE/calibration labs', codeStandard: 'ISO/IEC 17025', importance: 'mandatory' },
      { id: 'q3-arb', skillAr: 'إصدار قرارات حوكمة حاسمة للنزاعات التعاقدية وتفادي توقيع تنازلات تخرق الكود', skillEn: 'Arbitrate Use-As-Is concession requests enforcing statutory & code integrity boundaries', codeStandard: 'ASME VIII / ISO 9001', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'ISO 3834-2 — Quality Requirements for Fusion Welding of Metallic Materials', author: 'ISO', standardOrPublisher: 'ISO' },
      { title: 'ASME Boiler & Pressure Vessel Code Section VIII Div. 1 — General & Administrative Rules', author: 'ASME', standardOrPublisher: 'ASME' },
    ],
  },
];
