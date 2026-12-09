import { CurriculumLevel, CurriculumModule } from '../../../types';
import {
  applyModuleTeachingPatches,
  ModuleTeachingPatch,
} from '../enrichment/conventionalTeaching';

const NDT_ADV_L1_PATCHES: Record<string, ModuleTeachingPatch> = {
  mod_adv_ut: {
    technicalSummaryAr:
      'مدخل تطبيقي إلى مصفوفة PAUT وحيود زمن الطيران TOFD: فهم قانون التأخير الزمني لكل عنصر (Focal Laws)، الفرق بين المسح القطاعي S-Scan والخطي E-Scan، وكشف الموجات المحيّدة من أطراف العيب.',
    technicalSummaryEn:
      'Foundational mastery of PAUT Focal Laws & TOFD Diffraction: how element pitch, active aperture, and electronic delay ramps steer/focus beams, plus lateral-wave/tip-diffraction physics.',
    reviewNoteAr: 'مراجعة المستوى الأول المتقدم: إعداد المسابير المصفوفية وحدود المنطقة الميتة في TOFD وفق ASME Sec V Art. 4.',
    reviewNoteEn: 'Advanced Level 1 review: Phased array aperture physics and TOFD dead-zone boundaries per ASME V Art. 4.',
    explanationSections: [
      {
        titleAr: '١. قوانين التركيز الإلكترونية (Focal Laws) ومخاطر الفصوص الجانبية',
        titleEn: '1. Electronic Focal Laws & Grating Lobe Boundaries',
        bodyAr:
          'يتحكم جهاز PAUT في مجموعة من 16 إلى 64 بلورة مستقلة بتأخيرات زمنية بدقة النانو-ثانية. التأخير الخطي المتدرج يُميل جبهة الموجة بزاوية مطلوبة (40°–70°)، وإضافة تقوس قطعي مكافئ (Parabolic Curvature) يركز الطاقة عند عمق بؤري محدد داخل المنطقة القريبة للفتحة الفعالة.',
        bodyEn:
          'A phased-array controller fires 16–64 piezo elements via nanosecond delay schedules: a linear ramp steers beam angle (e.g., 40°–70°), while superimposed parabolic curvature converges acoustic pressure at a selected focal depth inside the active aperture near field.',
        pitfallAr:
          'عدم التحقق من عناصر المسبار التالفة (Dead Elements): إذا تعطل أكثر من عنصرين متجاورين تنحرف الزاوية الفعلية وتظهر فصوص جانبية مشوشة على S-Scan.',
        pitfallEn:
          'Skipping element continuity checks before scanning: adjacent dead piezo elements skew steering angles and generate spurious grating lobes across S-Scan plots.',
      },
      {
        titleAr: '٢. قياس ارتفاع العيب بالحيود الزمني TOFD والمناطق الميتة',
        titleEn: '2. TOFD Tip-Diffraction Height Sizing & Dead-Zone Integration',
        bodyAr:
          'يعتمد TOFD على مسبار إرسال واستقبال متقابلين بموجة طولية سريعة. تصل أولاً الموجة الجانبية على السطح، ثم إشارات الحيود من الطرف العلوي والطرف السفلي للشقّ، وأخيراً صدى الجدار الخلفي. ولأن الموجة الجانبية تغطي أول 3–6 mm تحت السطح، لا بد من تكامل TOFD مع PAUT أو MT/PT.',
        bodyEn:
          'TOFD pairs opposing longitudinal transmitter/receiver probes straddling the weld. The direct lateral wave arrives first, followed by phase-inverted tip diffractions and backwall echo. Because pulse ring-down creates top (3–6 mm) and bottom (2–4 mm) dead zones, ASME V mandates complementary PAUT or surface NDT.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_adv1_paut_aperture',
        titleAr: 'مثال حسابي: الفتحة الفعالة ومنطقة التركيز الفعلي لمسبار 5 MHz (16 عنصراً)',
        titleEn: 'Worked Example: Active Aperture & Maximum Focal Depth for a 16-Element 5 MHz Array',
        scenarioAr:
          'مسبار PAUT تردده 5 MHz، البعد البيني للعناصر Pitch = 0.6 mm، وعدد العناصر المفعلة n = 16 لفحص فولاذ بسرعة قصية v = 3240 m/s.',
        scenarioEn:
          'A 5 MHz PAUT probe fires 16 elements with 0.6 mm pitch generating shear waves (v = 3240 m/s) in steel.',
        formula: 'A = n × Pitch   |   λ = v / f   |   N = A² / (4 × λ)',
        stepsAr: [
          'احسب الفتحة الفعالة: A = 16 × 0.6 = 9.6 mm.',
          'احسب الطول الموجي القصي: λ = 3,240,000 / 5,000,000 = 0.648 mm.',
          'احسب أقصى عمق للتركيز الحقيقي (المنطقة القريبة): N = 9.6² / (4 × 0.648) = 92.16 / 2.592 ≈ 35.5 mm.',
        ],
        stepsEn: [
          'Effective aperture width: A = 16 × 0.6 = 9.6 mm.',
          'Shear wavelength in steel: λ = 3,240,000 / 5,000,000 = 0.648 mm.',
          'Near-field focal envelope N = 9.6² / (4 × 0.648) = 92.16 / 2.592 ≈ 35.5 mm.',
        ],
        conclusionAr: 'يمكن تركيز الحزمة بفعالية حتى عمق ~35 mm؛ للحامات الأسمك (مثل 60 mm) يجب زيادة العناصر المفعلة إلى 24 أو 32 عنصراً لتمديد المنطقة القريبة.',
        conclusionEn: 'True focal control extends to ~35 mm acoustic path; thicker welds require 24–32 active elements to expand N.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 4 Mandatory Appendices IV & V / ISO 13588',
      codeRoleAr: 'إلزامية التحقق من نشاط العناصر (Element Check ≤ 25% معطلة وبحد أقصى عنصرين متجاورين وفق جدول التفاوت)، وتغطية المناطق الميتة لـ TOFD بزاوية PAUT مساندة.',
      codeRoleEn: 'Applying ASME Sec V Art. 4 phased-array verification limits (dead element caps, wedge delay tolerances) and TOFD complementary coverage rules.',
      editionNoteAr: 'يُلزم ASME V App. III و ISO 10863 بتوثيق الخطة التكميلية لتغطية المنطقة الميتة القريبة من السطح والجذر في أي فحص TOFD.',
      editionNoteEn: 'ASME Sec V Appendix III and ISO 10863 strictly prohibit clearing near-surface or backwall dead zones with TOFD alone.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 4, App. III',
          codeName: 'TOFD Coverage',
          titleAr: 'متطلب استكمال فحص المناطق الميتة',
          titleEn: 'Mandatory Dead-Zone Complementary Coverage',
          ruleAr: 'عند وجود منطقة ميتة تحت الموجة الجانبية أو عند الجذر، يُنفَّذ فحص تكميلي (مثل PAUT أو UT تقليدي أو MT/PT للسطح) يغطي حجم المعدن بالكامل.',
          ruleEn: 'Dead zones beneath the lateral wave or above backwall must be covered by documented complementary volumetric or surface NDE.',
        },
      ],
      drills: [
        {
          id: 'drill_adv_ut1',
          titleAr: 'تدريب PAUT/TOFD: تعطل عناصر المسبار ومنطقة TOFD الميتة',
          titleEn: 'Code Handling Drill: Dead Elements & Top Dead Zone Disposition',
          scenarioAr: 'خلال فحص تحضيرات مسبار 64 عنصر باستخدام 16 عنصراً في المجموعة، كشف اختبار العناصر عن تعطل 3 عناصر متجاورة (العناصر 7، 8، 9)، كما أظهر TOFD منطقة ميتة 5 mm أعلى اللحام دون إرفاق مسح PAUT للغطاء.',
          scenarioEn: 'Pre-scan PAUT diagnostics reveal 3 adjacent dead elements (7, 8, 9) inside a 16-element aperture, and TOFD exhibits a 5 mm lateral dead zone with no cap PAUT pass.',
          dataReadout: 'Dead Elements: 3 adjacent in aperture | TOFD Top Dead Zone: 5 mm uncovered',
          questionAr: 'ما القرار الفني الملزم قبل تسليم التقرير؟',
          questionEn: 'Which corrective action is mandatory before scanning and reporting?',
          optionsAr: [
            'إيقاف الفحص فوراً: 3 عناصر متجاورة معطلة تتجاوز حد الكود وتُحرّف الحزمة، وإضافة مسح PAUT عالي الزاوية (أو MT/PT + زاوية 65°–70°) لتغطية أول 5 mm',
            'الاستمرار بالمسح مع زيادة الكسب 4 dB فقط لتعويض العناصر التالفة',
            'تخفيض مستوى القصور في تقرير TOFD فقط دون مسح إضافي',
            'تجاهل أول 5 mm إذا كان تاج اللحام أملس بصرياً',
          ],
          optionsEn: [
            'Halt scan immediately: 3 adjacent dead elements violate array tolerance limits, AND add complementary high-angle PAUT/surface NDT to inspect the 5 mm TOFD dead zone',
            'Continue scanning after raising gain by 4 dB',
            'Note the 5 mm gap in comments and release the weld',
            'Skip the upper 5 mm whenever the weld cap looks smooth visually',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 4 App. III & IV / ISO 18563-2',
          explanationAr: 'القاعدة القياسية في ISO 18563-2 و ASME V لا تسمح بأكثر من عنصرين متجاورين تالفين (أو عدم فتح المجموعة فوق عناصر تالفة)، كما تمنع إغلاق المنطقة الميتة دون تقنية مكملة.',
          explanationEn: 'Array standards prohibit >2 adjacent dead elements inside active focal laws, and App. III enforces complementary NDE over TOFD dead zones.',
        },
      ],
    },
  },

  mod_adv_et: {
    technicalSummaryAr:
      'التيارات الدوامية ET: تحليل عمق الاختراق القياسي δ، فصل إشارات Lift-Off عن الشقوق عبر زاوية الطور على المستوى الممانعي، واستخدام الترددات المزدوجة في فحص أنابيب المبادلات الحرارية.',
    technicalSummaryEn:
      'Eddy Current Testing (ET) fundamentals: skin-depth attenuation δ, impedance-plane phase angle separation between lift-off and crack signals, and dual-frequency tube balancing.',
    reviewNoteAr: 'مراجعة المستوى الأول: معادلة الاختراق الجلدي والتمييز الطوري في المستوي الممانعي وفق ASME V Art. 8.',
    reviewNoteEn: 'Advanced Level 1 review: Skin depth physics and impedance-plane phase analysis per ASME Sec V Art. 8.',
    explanationSections: [
      {
        titleAr: '١. التأثير الجلدي واختيار التردد المناسب حسب سماكة الأنبوب',
        titleEn: '1. Skin Effect Equation & Optimal Frequency Selection for Tube Walls',
        bodyAr:
          'تتركز التيارات الدوامية قرب سطح المعدن بسبب الممانعة الحثية، وتقل شدتها إلى 37% عند عمق اختراق قياسي δ = 1 / √(π · f · μ · σ). لاختبار أنابيب المبادلات الحرارية (Heat Exchanger Tubes) ذات الجدار الرقيق 1.5 mm، نختار تردد فحص أساسي يحقق δ ≈ تساوي أو تتجاوز قليلاً سماكة الجدار (f₉₀ أو f_s = 3 / (t² σ μ_r) حسب صيغة التوجيه الطوري 90°) لفصل التآكل الداخلي ID عن الخارجي OD.',
        bodyEn:
          'Induced eddy currents concentrate near the coil surface, decaying to 37% density at standard depth of penetration δ = 1/√(π f μ σ). For thin heat-exchanger tubing (~1.5 mm wall), technicians tune base frequency so phase separation clearly discriminates internal (ID) pitting (~40° lag) from external (OD) wall loss (~90°–135° phase lag).',
        pitfallAr:
          'نسيان فرق النفاذية المغناطيسية: محاولة فحص الفولاذ الكربوني الحديدي بمسبار ET تقليدي دون تشبع مغناطيسي أو الانتقال إلى تيارات المجال البعيد RFEC تملأ الشاشة بضوضاء النفاذية وتُخفي العيوب.',
        pitfallEn:
          'Scanning ferromagnetic carbon steel tubing with conventional Bobbin ET without DC magnetic saturation or Remote Field Testing (RFT) drowns defect signals in permeability noise.',
      },
    ],
    workedExamples: [
      {
        id: 'ex_adv1_et_depth',
        titleAr: 'مثال حسابي: تأثير مضاعفة التردد 4 مرات على عمق الاختراق القياسي δ',
        titleEn: 'Worked Example: Effect of Quadrupling Frequency on Eddy Current Penetration Depth δ',
        scenarioAr:
          'أثناء فحص سطح ألومنيوم موصل، حقق تردد f₁ = 25 kHz عمق اختراق قياسي δ₁ = 1.04 mm. إذا رفعت التردد إلى f₂ = 100 kHz على نفس السبيكة، احسب عمق الاختراق الجديد δ₂.',
        scenarioEn:
          'On conductive aluminum alloy, f₁ = 25 kHz produces standard penetration depth δ₁ = 1.04 mm. Increasing frequency to f₂ = 100 kHz on the identical alloy yields what new depth δ₂?',
        formula: 'δ ∝ 1 / √f   ⇒   δ₂ = δ₁ × √(f₁ / f₂)',
        stepsAr: [
          'أوجد نسبة الترددين: f₁ / f₂ = 25 / 100 = 0.25.',
          'احسب الجذر التربيعي: √(0.25) = 0.5.',
          'اضرب في العمق الأصلي: δ₂ = 1.04 mm × 0.5 = 0.52 mm.',
        ],
        stepsEn: [
          'Ratio of frequencies: f₁ / f₂ = 25 / 100 = 0.25.',
          'Take square root: √(0.25) = 0.50.',
          'Scale original skin depth: δ₂ = 1.04 mm × 0.50 = 0.52 mm.',
        ],
        conclusionAr: 'رفع التردد 4 مرات يقلص عمق الاختراق للنصف (0.52 mm) مما يركز الطاقة على كشف الشقوق السطحية الدقيقة ويحجب تداخل الطبقات الخلفية.',
        conclusionEn: 'Quadrupling frequency halves skin depth to 0.52 mm—ideal for razor-sharp surface crack isolation while suppressing backside geometry noise.',
      },
    ],
    codeTraining: {
      primaryCode: 'ASME Sec V Art. 8 / ASTM E309 & E243',
      codeRoleAr: 'قواعد معايرة أنابيب المعايرة (ASME Reference Standard Tubes: 100% through-hole, 4×20% OD flat-bottom holes, 10–20% circumferential groove) وتكرار المعايرة الدورية.',
      codeRoleEn: 'Mastering ASME Sec V Article 8 reference tube notches/holes, phase rotation setups (100% through-hole at 40°), and tube plugging criteria.',
      editionNoteAr: 'في فحص أنابيب المبادلات الحرارية، تُفصل إشارة لوح الحاجز (Support Plate) بمزج تردد منخفض مع التردد الأساسي.',
      editionNoteEn: 'Support-plate interference signals in heat exchangers are nulled by mixing a low auxiliary channel frequency with the primary inspection frequency.',
      clauseGuide: [
        {
          clause: 'ASME Sec V Art. 8, App. I',
          codeName: 'Calibration Tube Defects',
          titleAr: 'ثقوب وحزوز أنبوب المعايرة المرجعي للتيارات الدوامية',
          titleEn: 'Mandatory Calibration Tube Artificial Discontinuities',
          ruleAr: 'يشمل أنبوب المعايرة ثقب نفاذ 100% ومجموعة 4 ثقوب مسطحة القاع بعمق 20% وأخدوداً خارجياً بعمق 20%؛ ويُضبط الطور بحيث تشير إشارة ثقب 100% إلى ~40°.',
          ruleEn: 'Reference calibration tubes require a 100% through-wall hole (typically rotated to 40° phase angle) alongside 20%/40%/60%/80% OD partial holes and grooves.',
        },
      ],
      drills: [
        {
          id: 'drill_adv_et1',
          titleAr: 'تدريب ET: تمييز إشارة تآكل خارجي OD عن شقّ داخلي أو إشارة رفع المسبار',
          titleEn: 'Code Handling Drill: Phase-Lag Discrimination on Impedance Plane',
          scenarioAr:
            'بعد ضبط طور ثقب 100% نافذ عند 40° وثقب خارجي بعمق 20% عند 115°، سجلت القراءة الحقلية إشارة واضحة بزاوية طور 110° وسعة تقع بين منحنى 40% و 60% تآكل خارجي.',
          scenarioEn:
            'Calibrated with a 100% through-hole at 40° and a 20% OD pit at 115°, a field tube indication reads 110° phase angle at an amplitude matching ~50% depth on the OD calibration curve.',
          dataReadout: '100% Hole = 40° | 20% OD = 115° | Field Signal = 110° phase',
          questionAr: 'ما التفسير الصحيح والمستند للمعايرة في ASME Sec V Art. 8؟',
          questionEn: 'How should this tube indication be interpreted per ASME Sec V Art. 8 phase-calibration curves?',
          optionsAr: [
            'تآكل خارجي (OD Metal Loss) بنحو 50% من سماكة الجدار، ويُطبق عليه حد التوصية بالسد (Tube Plugging Limit غالباً ≥ 40% أو حسب مواصفة المصنع)',
            'إشارة رفع مسبار Lift-Off بريئة تُشطب من التقرير',
            'ثقب نافذ 100% يتسرب منه المائع فوراً',
            'شقّ داخلي (ID) لأن الزاوية فوق 90°',
          ],
          optionsEn: [
            'External (OD) wall loss (~50% through-wall): exceeds typical 40% plugging threshold and must be reported for plugging/sleeving',
            'Harmless horizontal lift-off signal',
            '100% through-wall leak perforation',
            'Internal (ID) initiation because phase exceeds 90°',
          ],
          correctIndex: 0,
          governingClause: 'ASME Sec V Art. 8 App. I (Phase-Depth Sizing)',
          explanationAr: 'في أنظمة ET بالطور القياسي، كلما كان العيب أبعد عن الملف الداخلي (على السطح الخارجي OD) زاد تأخر الطور خلف إشارة 100% (110° > 40°)، وهو ما يطابق فقدان معدن من الخارج بنسبة تتجاوز حد السد الشائع 40%.',
          explanationEn: 'Signals lagging further behind the 40° through-hole (110°) originate from the outer wall (OD) facing slower phase propagation—sizing here at ~50% wall loss.',
        },
      ],
    },
  },
};

export const ndtAdvancedLevels: CurriculumLevel[] = [
  // =========================================================================
  // LEVEL 1 (Upgraded + Dedicated AE/LT/IRT Module)
  // =========================================================================
  {
    levelId: 'level1',
    tierCategory: 'professional',
    nameAr: 'المستوى الأول (PAUT / TOFD / ET / AE-LT-IRT)',
    nameEn: 'Level 1 — Advanced NDT Technician',
    academicStageAr: 'أساسيات التقنيات الرقمية والمصفوفية والتيارات الدوامية والانبعاث الصوتي والتسرب',
    academicStageEn: 'Fundamentals of Phased Array, Diffraction, Eddy Current & Passive/Screening Methods',
    targetRoleAr: 'ضبط أجهزة PAUT وET وAE/LT وفق تعليمات المستوى 2/3 وتنفيذ المسح المبرمج دون إصدار قرار قبول نهائي',
    targetRoleEn: 'Calibrate and operate PAUT, ET, and AE/LT/IRT equipment to written instructions under Level II/III supervision',
    prerequisitesAr: 'إتمام المستوى الأول التقليدي في UT أو MT/PT حسب المسار وتدريب السلامة',
    prerequisitesEn: 'Conventional Level I competence in related physical domains and site safety clearance',
    trainingHours: 80,
    experienceMonths: 4,
    internationalCerts: ['ASNT Level I (PAUT / ET / AE / LT)', 'ISO 9712 Level 1'],
    applicableCodes: ['ASME Sec V Art. 4, 8, 10, 12', 'ISO 13588', 'ISO 10863'],
    responsibilitiesAr: [
      'ضبط المسابر المصفوفية والملفات الكهرومغناطيسية وفق ورقة التعليمات (Technique Sheet)',
      'التحقق من تشفير المسح (Encoder Calibration) واكتمال تخزين البيانات الخام (Raw A-Scans)',
      'تنفيذ اختبارات التسرب الأولية وفحوصات الكاميرا الحرارية والانبعاث الصوتي وفق الضوابط',
    ],
    responsibilitiesEn: [
      'Configure phased-array probes, eddy current coils, and AE/LT sensors to written technique sheets',
      'Verify mechanical encoder step calibration and preserve zero-drop raw data files',
      'Collect leak, thermographic, and acoustic emission datasets within equipment safety boundaries',
    ],
    modules: [
      ...applyModuleTeachingPatches(
        [
          {
            id: 'mod_adv_ut',
            titleAr: 'وحدة PAUT/TOFD: التوجيه الإلكتروني وتحديد الأبعاد بالحيود',
            titleEn: 'Module PAUT/TOFD: Electronic Beam Steering and Diffraction Sizing',
            duration: '32 ساعة (12 نظري + 20 عملي)',
            topicsAr: [
              'بنية المسبار المصفوفي: العناصر، الميل، والتأخير الزمني لكل عنصر (Focal Laws)',
              'التوجيه الإلكتروني والتركيز: حساب زاوية الحزمة وعمق البؤرة',
              'المعايرة على كتل ASTM/ISO المخصصة للمصفوفة والتحقق من التغطية',
              'TOFD: هندسة الإرسال والاستقبال، إشارات الرأس والطرف السفلي والعلوي',
              'قياس ارتفاع العيب: المسافة الزمنية بين إشارات الأطراف وحدود الدقة',
              'الحدود: حساسية TOFD للعيوب القريبة من السطح، وتأثر PAUT بجودة الاقتران',
            ],
            topicsEn: [
              'Array probe anatomy: elements, pitch, and per-element focal laws',
              'Electronic steering and focusing: beam angle and focal depth calculation',
              'Calibration on dedicated ASTM/ISO array blocks and coverage verification',
              'TOFD: transmitter-receiver geometry and lateral, back-wall and tip diffracted signals',
              'Flaw height sizing from tip signal time separation and its accuracy limits',
              'Limits: TOFD near-surface dead zone, and PAUT sensitivity to coupling quality',
            ],
            learningOutcomesAr: [
              'يبرمج قانون تركيز لحزمة 55° على عمق 30 mm ويؤكد التغطية على كتلة معايرة',
              'يفسر صورة S-scan ويحدد مؤشراً طرفياً',
              'يقيس ارتفاع عيب بـ TOFD ويقدّر الخطأ من زمن النبضة',
              'يكتب بيان حدود للطريقة قبل تسليم النتائج',
            ],
            learningOutcomesEn: [
              'Program a 55° focal law at 30 mm depth and confirm coverage on a calibration block',
              'Interpret an S-scan image and identify a tip diffraction indication',
              'Size a flaw height with TOFD and estimate error from pulse duration',
              'Write a method-limits statement before delivering results',
            ],
            quizId: 'ut-advanced-q1',
          },
          {
            id: 'mod_adv_et',
            titleAr: 'وحدة ET: التيارات الدوامية للأسطح والأنابيب',
            titleEn: 'Module ET: Eddy Current Testing of Surfaces and Tubing',
            duration: '32 ساعة (12 نظري + 20 عملي)',
            topicsAr: [
              'الحث الكهرومغناطيسي وعمق الاختراق ومعادلة δ',
              'المسابر المطلقة والتفاضلية وملفات bobbin وpancake',
              'المستوي الممانعي وقراءة الطور وتقدير العمق',
              'مراجع المعايرة والترشيح والترددات المتعددة',
              'كشف الشقوق السطحية وفحص الأنابيب وقياس الموصلية',
              'حدود ET: المواد الموصلة فقط، النفاذية، رفع الملف، الإشارات الهندسية',
            ],
            topicsEn: [
              'Electromagnetic induction, depth of penetration and the δ equation',
              'Absolute, differential, bobbin and pancake coils',
              'The impedance plane, phase reading and depth estimation',
              'Reference calibration, filtering and multiple frequencies',
              'Surface crack detection, tube inspection and conductivity measurement',
              'ET limits: conductive materials only, permeability, lift-off, geometric signals',
            ],
            learningOutcomesAr: [
              'يحسب عمق الاختراق ويختار التردد المناسب لتطبيق محدد',
              'يعاير مسباراً على عيب مرجعي ويقرأ إشارة على المستوي الممانعي',
              'يمسح سطحاً باتجاهين ويكشف شقّاً سطحياً موضعياً',
              'يفصل إشارة دعم أنبوب عن إشارة عيب بتردد أو طور مختلف',
              'يكتب بيان حدود ET قبل تسليم أي نتيجة',
            ],
            learningOutcomesEn: [
              'Calculate depth of penetration and select a suitable frequency for a given application',
              'Calibrate a probe on a reference flaw and read the impedance-plane signal',
              'Scan a surface in two directions and detect a local surface crack',
              'Separate a tube support signal from a flaw using another frequency or phase',
              'Write an ET limits statement before delivering any result',
            ],
            quizId: 'et-principles-q1',
          },
        ],
        NDT_ADV_L1_PATCHES
      ),
      {
        id: 'mod_adv_ae_lt',
        titleAr: 'وحدة AE/LT/IRT/LRUT: الانبعاث الصوتي، التسرب، الأشعة تحت الحمراء والموجات الموجهة',
        titleEn: 'Module AE/LT/IRT/LRUT: Acoustic Emission, Leak Testing, Thermography & Guided Waves',
        duration: '28 ساعة (12 نظري + 16 تطبيقات عملية)',
        topicsAr: [
          'مبدأ الانبعاث الصوتي (AE): رصد نمو الشقوق النشط أثناء الاختبار الهيدروستاتيكي (تأثير كايزر وفيليسيتي) وكسر سن قلم الرصاص Hsu-Nielsen',
          'فحص التسرب (LT): اختبار فقاعات الصابون/الصندوق المخلخل، ومطياف كتلة الهيليوم (HMSLD) وحساسية 10⁻⁹ atm·cc/sec',
          'التصوير الحراري (IRT): ضبط الانبعاثية (Emissivity ε) وفصل الحرارة المنعكسة في اللوحات الكهربائية والعزل الحراري',
          'الموجات الموجهة (LRUT 20–100 kHz): فحص الخطوط المعزولة ومعابر الطرق بنمط T(0,1) وتحديد نسبة فقدان المقطع CSC%',
        ],
        topicsEn: [
          'Acoustic Emission (AE): listening for active flaw growth under hydrotest pressure (Kaiser & Felicity effects) and Hsu-Nielsen pencil lead break calibration',
          'Leak Testing (LT): Vacuum Box bubble testing vs Helium Mass Spectrometry (HMSLD) down to 10⁻⁹ atm·cc/sec',
          'Infrared Thermography (IRT): emissivity correction (ε) and reflective background compensation on switchgear & refractory linings',
          'Long-Range Guided Waves (LRUT 20–100 kHz): torsional T(0,1) screening for road crossings and insulated CUI corrosion (%CSC)',
        ],
        learningOutcomesAr: [
          'ينفذ اختبار كسر قلم رصاص Hsu-Nielsen للتحقق من حساسية حساسات AE وتثليث البؤر',
          'يختار تقنية LT المناسبة (فقاعات أو هيليوم) حسب حساسية التسرب المطلوبة في الكود',
          'يضبط معامل الانبعاثية ε قبل قياس السخونة الحرارية على معدن لامع أو مكسو بالعزل',
        ],
        learningOutcomesEn: [
          'Perform Hsu-Nielsen pencil-lead-break sensor verification for AE source triangulation',
          'Select Vacuum Box vs Helium Mass Spec leak testing matched to target code leak rate sensitivity',
          'Correct camera emissivity (ε) prior to quantitative thermographic evaluation',
        ],
        technicalSummaryAr:
          'تغطية منهجية متخصصة للتقنيات الأربعة غير التلامسية والمراقبة الهيكلية (AE, LT, IRT, LRUT) لتعويض نقص المناهج التقليدية.',
        technicalSummaryEn:
          'Dedicated foundation across non-contact surveillance and screening methods—AE active crack listening, Helium/Vacuum LT, Quantitative IRT, and LRUT screening.',
        reviewNoteAr: 'تم استيفاء ربط مقرر AE/LT/IRT بهذه الوحدة المستقلة بدلاً من PAUT.',
        reviewNoteEn: 'Aligned directly with the INSCO AE/LT/IRT applied engineering course.',
        explanationSections: [
          {
            titleAr: '١. متى يتفوق AE و LT و IRT و LRUT على الفحص الموضعي التقليدي؟',
            titleEn: '1. When Surveillance & Screening Methods Outperform Point-by-Point NDT',
            bodyAr:
              'يقيس فحص UT التقليدي نقطة واحدة أو شريط لحام في كل مرة. بالمقابل، يستطيع 16 حساس AE مراقبة خزان كروي كامل خلال 4 ساعات ضغط لتحديد المناطق النشطة فقط؛ بينما يمسح طوق LRUT حتى 50 متراً من أنبوب مغطى بالعزل من نافذة لا تتجاوز نصف متر؛ ويكتشف اختبار صندوق التخلخل والهيليوم أي مسار نفاذ في قاع الخزان أو المكثف بدقة تفوق الاختبارات التقليدية بآلاف المرات.',
            bodyEn:
              'Whereas conventional UT probes evaluate single points or narrow weld paths, an AE sensor array monitors an entire spherical vessel globally under stress; an LRUT ring screens 50+ meters of insulated pipe through one small collar window; and HMSLD helium sniffing resolves leaks smaller than 10⁻⁹ atm·cc/sec.',
            pitfallAr:
              'الاعتقاد بأن موجات LRUT تقيس سمك الجدار المتبقي بالمليمتر: LRUT أداة فرز (Screening) تقدر نسبة فقدان المقطع العرضي CSC% لتوجيه فحص UT الموضعي الدقيق، وليست بديلاً لـ UT.',
            pitfallEn:
              'Mistaking LRUT for millimeter remaining wall thickness measurement: LRUT estimates Cross-Sectional Area Change (%CSC) to direct follow-up UT proving, never substituting for UT sizing.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_adv1_ae_felicity',
            titleAr: 'مثال تطبيقي: حساب نسبة فيليسيتي (Felicity Ratio) أثناء إعادة ضغط وعاء تخزين',
            titleEn: 'Worked Example: Computing Felicity Ratio During Hydrostatic Reloading',
            scenarioAr:
              'أظهر سجل الاختبار السابق أن وعاء ضغط تحمّل 30 bar. أثناء الفحص الدوري الجديد بحساسات AE، بدأت حزم انبعاث صوتي متكررة بالظهور عند ضغط 23.4 bar.',
            scenarioEn:
              'A vessel’s historical peak pressure was 30 bar. During re-testing, continuous AE cluster bursts initiate early at 23.4 bar.',
            formula: 'Felicity Ratio (FR) = Pressure_at_AE_Onset / Previous_Maximum_Pressure',
            stepsAr: [
              'اقسم ضغط بدء الانبعاث الجديد على أقصى ضغط سابق: FR = 23.4 / 30 = 0.78.',
              'لأن القيمة FR = 0.78 < 1.0، فقد انكسر تأثير كايزر وظهرت ظاهرة فيليسيتي.',
            ],
            stepsEn: [
              'Divide reload AE onset pressure by historical peak pressure: FR = 23.4 / 30 = 0.78.',
              'Since FR = 0.78 < 1.0, the Kaiser Effect has broken down (Felicity Effect confirmed).',
            ],
            conclusionAr: 'يُعد هذا دليلاً مباشراً على تلف هيكلي نشط (نمو شقّ أو تضرر ليفي)، ويلزم إيقاف رفع الضغط أو تثبيت إحداثيات المصدر للفحص الفوري بـ PAUT/MT.',
            conclusionEn: 'Confirmed Felicity breakdown (FR = 0.78): freeze pressurization steps and locate cluster source coordinates for immediate PAUT/MT confirmation.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec V Art. 10 (LT), Art. 11/12 (AE) & ISO 18434-1 (IRT)',
          codeRoleAr: 'إلزامية فحص كسر سن قلم الرصاص (PLB — Hsu-Nielsen) قبل وبعد فحص AE (Art. 12)، ومعايرة ثقب التسرب القياسي في مطياف الهيليوم (Art. 10).',
          codeRoleEn: 'Enforcing ASME Sec V Art. 12 Hsu-Nielsen sensor sensitivity checks and Art. 10 standard calibrated helium leak verification.',
          editionNoteAr: 'في اختبار الفقاعات بالصندوق المخلخل لقيعان الخزانات API 650/653 يُلزم تطبيق فرق ضغط لا يقل عن 35–55 kPa (5–8 psi) ورؤية واضحة 5 ثوانٍ على الأقل.',
          editionNoteEn: 'API 650/653 vacuum-box bubble testing generally enforces at least 35–55 kPa (5–8 psi) partial vacuum with 5-second dwell observation.',
          clauseGuide: [
            {
              clause: 'ASME Sec V Art. 12, T-1244',
              codeName: 'AE Sensor Check',
              titleAr: 'التحقق من حساسات الانبعاث الصوتي بمصدر هسو-نيلسن',
              titleEn: 'Hsu-Nielsen Pencil Lead Break Verification',
              ruleAr: 'يجب اختبار استجابة كل قناة AE عبر كسر سن جرافيت 0.3–0.5 mm (2H) بزاوية 30° على مسافة قياسية بحيث تسجل جميع القنوات سعة متقاربة ضمن ±3 dB.',
              ruleEn: 'Verify sensor coupling via 2H mechanical pencil lead break (0.3/0.5 mm at ~30°) confirming channel sensitivity stability within ±3 dB.',
            },
          ],
          drills: [
            {
              id: 'drill_adv_aelt1',
              titleAr: 'تدريب كود IRT & LT: تجنب خطأ الانبعاثية وتدفق التسرب الجزيئي',
              titleEn: 'Code Handling Drill: Emissivity Distortion & Calibrated Leak Check',
              scenarioAr: 'رصد مفتش IRT أنبوب نحاس غير مطلي بدرجة حرارة حقيقية 92°C لكن الكاميرا أعطت قراءة 31°C عند ضبط ε = 0.95؛ وبنفس الجولة استخدم فني LT مطياف هيليوم دون مرور غاز المعايرة منذ 7 ساعات.',
              scenarioEn: 'An IRT check on shiny bare copper busbars (true temp 92°C) reports 31°C because camera emissivity was left at ε=0.95, while the LT crew has run 7 hours without re-verifying their calibrated helium leak.',
              dataReadout: 'IRT ε = 0.95 on Copper | HMSLD Calibrated Leak Verification Age = 7h',
              questionAr: 'ما الخللان الإجرائيان الحاسمان وفق المواصفات القياسية؟',
              questionEn: 'Which two procedural failures invalidate these inspections?',
              optionsAr: [
                'ارتفاع ε إلى 0.95 على سطح لامع جعل الكاميرا تقيس برودة الغرفة المنعكسة متجاهلة 92°C الخطرة، كما يتطلب ASME V Art. 10 التحقق من ثقب الهيليوم القياسي كل ≤ 4 ساعات أو بداية/نهاية الوردية',
                'انبعاثية النحاس أعلى من 1.0 ويجب رفعها إلى 1.2',
                'مطياف الهيليوم لا يحتاج معايرة ثقب قياسي خلال الأسبوع الأول',
                'الكاميرا الحرارية تكتشف الشقوق الداخلية العميقة فقط',
              ],
              optionsEn: [
                'Setting ε=0.95 on bare metal causes false reflected ambient temperature masking the 92°C fault, AND ASME Sec V Art. 10 requires calibrated leak verification at start/end and every ≤ 4 hours',
                'Copper emissivity exceeds 1.0',
                'HMSLD calibrated leak checks apply only yearly',
                'IRT measures sub-wall cracks at 90% accuracy regardless of ε',
              ],
              correctIndex: 0,
              governingClause: 'ISO 18434-1 & ASME Sec V Art. 10 T-1063',
              explanationAr: 'السطح اللامع يعكس محيطه، وبدون شريط عالي الانبعاثية أو ضبط ε المعاير تضيع البؤر الساخنة؛ وبالمثل يفترض Art. 10 التحقق كل ≤ 4 ساعات لثبوت حساسية الهيليوم.',
              explanationEn: 'High-reflectance metals require reference high-emissivity targets or calibrated ε tuning; Art. 10 mandates system calibration verification at ≤4-hour intervals.',
            },
          ],
        },
        quizId: 'adv-ae-kaiser-q1',
      },
    ],
    keyFormulas: [
      { nameAr: 'الفتحة الفعالة للمصفوفة PAUT', nameEn: 'PAUT Active Aperture', formula: 'A = n × Pitch', noteAr: 'n عدد العناصر المفعلة معاً في قانون التركيز', noteEn: 'Number of fired elements times center-to-center pitch' },
      { nameAr: 'عمق الاختراق القياسي ET', nameEn: 'Standard Depth of Penetration (δ)', formula: 'δ = 1 / √(π × f × μ × σ)', noteAr: 'ينخفض العمق إلى 37% من كثافة التيار السطحي', noteEn: 'Depth where eddy current density drops to 1/e (37%)' },
      { nameAr: 'نسبة فيليسيتي للانبعاث الصوتي', nameEn: 'Acoustic Emission Felicity Ratio', formula: 'FR = P_AE_onset / P_max_prev', noteAr: 'قيمة FR < 1.0 تشير لنمو تلف نشط', noteEn: 'Values < 1.0 indicate Kaiser breakdown and active damage' },
    ],
    practicalSkillsChecklist: [
      { id: 'adv1-paut', skillAr: 'إجراء فحص سلامة العناصر وبناء خطة مسح S-Scan 40°–70°', skillEn: 'Verify element activity and set up 40°–70° S-Scan focal laws', codeStandard: 'ASME Sec V Art. 4', importance: 'mandatory' },
      { id: 'adv1-et', skillAr: 'موازنة الـ Lift-Off وضبط طور 40° لثقب 100% على أنبوب معايرة', skillEn: 'Null lift-off and rotate 100% through-hole phase to 40° on standard tube', codeStandard: 'ASME Sec V Art. 8', importance: 'mandatory' },
      { id: 'adv1-ae', skillAr: 'إجراء اختبار Hsu-Nielsen PLB والتحقق من التثليث الزمني TDOA', skillEn: 'Execute Hsu-Nielsen PLB check and verify TDOA sensor array triangulation', codeStandard: 'ASME Sec V Art. 12', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'Introduction to Phased Array Ultrasonic Technology Applications', author: 'Olympus NDT', standardOrPublisher: 'Evident / Olympus' },
      { title: 'ASNT Nondestructive Testing Handbook: Electromagnetic Testing (ET)', author: 'ASNT', standardOrPublisher: 'ASNT Press' },
    ],
  },

  // =========================================================================
  // LEVEL 2 (NEW — Certified Advanced Evaluator & Scan Plan Engineer)
  // =========================================================================
  {
    levelId: 'level2',
    tierCategory: 'level2',
    nameAr: 'المستوى الثاني المتقدم (PAUT/TOFD/ET/AE Level II Evaluator)',
    nameEn: 'Level 2 — Certified Advanced NDE Evaluator',
    academicStageAr: 'تخطيط المسح الهندسي، تقييم التوصيف الثلاثي الأبعاد FMC/TFM، وتحليل بيانات الأنماط الرقمية',
    academicStageEn: 'Scan-Plan Engineering, FMC/TFM Sizing & Quantitative Code Disposition',
    targetRoleAr: 'تصميم خطط تغطية اللحام (Scan Plans)، معايرة TCG وتصوير TFM، وتحديد ارتفاع العيوب وتوقيع قبول PAUT/TOFD/ET',
    targetRoleEn: 'Author weld Scan Plans, execute TCG & TFM/TOFD defect height sizing, and issue code-compliant Level II acceptance',
    prerequisitesAr: 'اعتماد المستوى الأول المتقدم أو UT Level II مع خبرة ميدانية ≥ 12 شهراً وساعات تدريب 80 ساعة معتمدة',
    prerequisitesEn: 'Advanced Level I or UT Level II certification plus min 12 months logged field experience',
    trainingHours: 80,
    experienceMonths: 12,
    internationalCerts: ['ASNT Level II (PAUT, TOFD, ET)', 'ISO 9712 Level 2 PAUT/TOFD', 'PCN PAUT Level 2'],
    applicableCodes: ['ASME Sec V Art. 4 & 8', 'ISO 13588', 'ISO 10863', 'ISO 15626', 'ASME Code Case 2235'],
    responsibilitiesAr: [
      'إعداد خطة المسح الهندسي (Scan Plan) والتحقق من تغطية الشطفة والجذر بـ S-Scan و E-Scan و TOFD',
      'معايرة منحنى TCG وحساب ارتفاع العيب بـ TOFD وتصوير FMC/TFM بدقة مليمترية',
      'تقييم أنابيب المبادلات الحرارية متعددة الترددات وإصدار قوائم سد الأنابيب (Tube Plugging List)',
      'تفسير تجمعات الانبعاث الصوتي ودرجات خطورة التسرب الحراري والكمي وفق الأكواد',
    ],
    responsibilitiesEn: [
      'Design full bevel & root weld Scan Plans balancing S-Scan, E-Scan, and multi-channel TOFD',
      'Perform TCG sensitivity equalization, TOFD trigonometric height sizing, and FMC/TFM characterization',
      'Analyze multi-frequency heat-exchanger bobbin/IRIS tube data and issue engineering plugging schedules',
      'Grade AE cluster severity, HMSLD quantitative leak rates, and CUI %CSC profiles per governing codes',
    ],
    modules: [
      {
        id: 'mod_adv_2_paut',
        titleAr: 'الوحدة ADV-2.1: تصميم خطط المسح PAUT + TOFD وإعادة التركيز FMC/TFM',
        titleEn: 'Module ADV-2.1: PAUT/TOFD Scan Plan Engineering & FMC/TFM Characterization',
        duration: '35 ساعة (15 نظري + 20 عملي على بيانات C-Scan/D-Scan)',
        topicsAr: [
          'تصميم خطة مسح كاملة لـ Double-V و J-Bevel ومراعاة تأثير تداخل التاج وحافة الإسفين',
          'معايرة TCG عبر جميع الزوايا (40°–70°) والتحقق من استقرار الحساسية ±2 dB عبر الشاشة',
          'التفريق بين تقنية TOFD لحساب ارتفاع العيب (h = d2 - d1) وتحديد طوله بتقنية Parabola Fitting',
          'تطبيق التصوير التجميعي الكلي (FMC/TFM) وتحديد أنماط التجميع المناسبة (TT-T, TTT-T) للشقوق المتفرعة HTHA',
        ],
        topicsEn: [
          'Ray-traced scan planning on Single-V, Double-V, and compound-J bevels accounting for wedge crown clearance',
          'Full angular TCG equalization (40°–70°) verifying ±2 dB sensitivity flatness across the sectorial sweep',
          'TOFD tip-depth sizing (h = d2 - d1) and parabola lateral length cursor fitting vs 6 dB drop',
          'FMC/TFM acoustic imaging paths (TT-T vs multi-skip modes) for branched HTHA & creep damage',
        ],
        learningOutcomesAr: [
          'يصمم خطة مسح كاملة تغطي 100% من وجهي الشطفة والجذر مع إزاحات مبرمجة بدقة',
          'يقيس عمق وطول وارتفاع العيوب المدمجة من بيانات TOFD D-Scan و PAUT B/C-Scan ويحكم عليها بكود ASME/ISO',
        ],
        learningOutcomesEn: [
          'Engineer a 100% volume-coverage Scan Plan on complex bevel geometries with dual offsets',
          'Extract flaw depth, length, and through-wall height from encoded D-Scan/S-Scan datasets per ISO 15626 / ASME VIII',
        ],
        technicalSummaryAr:
          'نقطة التحول للمستوى الثاني في الفحص المصفوفي: الانتقال من مجرد التقاط الإشارة إلى تصميم التغطية المثلثية وتقييم ارتفاع العيب الحرج هندسياً.',
        technicalSummaryEn:
          'Level II competency anchor: moving beyond collecting echoes to engineering full-coverage Scan Plans, multi-angle TCG curves, and fracture-critical height sizing.',
        reviewNoteAr: 'مراجعة المستوى الثاني المتقدم: معايير قبول TOFD وفق ISO 15626 و ASME Sec VIII App. 12 & Code Case 2235.',
        reviewNoteEn: 'Advanced Level 2 review: Scan Plan tolerance, TCG calibration, and ISO 15626 / ASME ECA defect height limits.',
        explanationSections: [
          {
            titleAr: '١. قياس ارتفاع العيب في TOFD بالمعادلة المثلثية وتصحيح انحناء القطعة',
            titleEn: '1. Exact TOFD Tip-Depth Calculation & Probe Separation (PCS) Optimization',
            bodyAr:
              'لتحقيق أقصى حساسية حيود عند الثلث الأوسط لجدار بسماكة T، يُضبط تباعد المسبارين (PCS = 2S) بحيث تتقاطع محاور الحزمتين 60° أو 65° عند عمق 2T/3. وبمعرفة زمن وصول طرف الشقّ t داخل المعدن، يكون العمق d = √((v·t/2)² - S²). خطأ شائع في الحقل هو قياس الطول على شاشة D-Scan دون إزالة تأثير ذيل القطع المكافئ (Parabola Tail) على طرفي العيب!',
            bodyEn:
              'Optimal TOFD sensitivity intersects 60°–65° beam centerlines at ~2/3 wall thickness (PCS = 2S). Tip depth is calculated from material transit time via d = √((v·t/2)² - S²). On a D-Scan, flaw endpoints curve into parabolic arc tails; true defect length MUST be sized by fitting the synthetic parabola cursor to the arc apexes rather than measuring tail-to-tail.',
            pitfallAr:
              'قياس طول العيب في D-Scan من حافة الذيل الخارجي للقطع المكافئ بدلاً من قمة الانحناء يضخم طول العيب بـ 10–20 mm إضافية ويتسبب في قطع وإصلاح لحام سليم تماماً!',
            pitfallEn:
              'Sizing TOFD defect length from outer parabola tails instead of arc apexes inflates apparent length by 10–20 mm, triggering unnecessary weld cut-outs!',
          },
        ],
        workedExamples: [
          {
            id: 'ex_adv2_tofd_depth',
            titleAr: 'مثال حسابي: حساب عمق طرفَي شقّ داخلي وارتفاعه في TOFD (PCS = 80 mm)',
            titleEn: 'Worked Example: Computing Tip Depths & Through-Wall Height from TOFD Times',
            scenarioAr:
              'في لوح فولاذي (سرعة طولية v = 5.92 mm/µs) فُصل المسباران بمسافة PCS = 80 mm (إذن S = 40 mm). سجل الطرف العلوي زمناً فعلياً داخل المعدن t₁ = 14.5 µs والطرف السفلي t₂ = 16.0 µs. احسب d₁ و d₂ وارتفاع العيب h.',
            scenarioEn:
              'With v_L = 5.92 mm/µs and PCS = 80 mm (half-spacing S = 40 mm), upper and lower tip material transit times measure t₁ = 14.5 µs and t₂ = 16.0 µs. Compute tip depths and flaw height.',
            formula: 'd = √( (v × t / 2)² - S² )   |   h = d₂ - d₁',
            stepsAr: [
              'نصف المسار للطرف العلوي: (5.92 × 14.5) / 2 = 42.92 mm ⇐ d₁ = √(42.92² - 40²) = √(1842.1 - 1600) = √242.1 ≈ 15.56 mm.',
              'نصف المسار للطرف السفلي: (5.92 × 16.0) / 2 = 47.36 mm ⇐ d₂ = √(47.36² - 40²) = √(2243.0 - 1600) = √643.0 ≈ 25.36 mm.',
              'ارتفاع العيب عبر الجدار: h = 25.36 - 15.56 = 9.80 mm.',
            ],
            stepsEn: [
              'Upper tip half-path = (5.92 × 14.5)/2 = 42.92 mm ⇒ d₁ = √(42.92² - 40²) = 15.56 mm.',
              'Lower tip half-path = (5.92 × 16.0)/2 = 47.36 mm ⇒ d₂ = √(47.36² - 40²) = 25.36 mm.',
              'Through-wall flaw height h = 25.36 - 15.56 = 9.80 mm.',
            ],
            conclusionAr: 'الشقّ المدمج يمتد عمودياً من عمق 15.6 mm إلى 25.4 mm بارتفاع خطير h = 9.8 mm؛ ويتجاوز معظم حدود القبول الهندسية حتى لو بدت سعته منخفضة في UT التقليدي.',
            conclusionEn: 'The internal planar flaw spans 15.6–25.4 mm depth with h = 9.8 mm through-wall height—rejectable on height basis regardless of low amplitude.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Code Case 2235 / ASME VIII Div 1 App. 12 & ISO 15626 / 19285',
          codeRoleAr: 'التحول الكامل من التقييم السعوي (Amplitude-Based) إلى التقييم البعدي بالمليمتر (Height & Length Flaw Sizing Acceptance) في PAUT/TOFD المشفر.',
          codeRoleEn: 'Applying Fracture-Mechanics Height & Length Acceptance Criteria (ASME Case 2235 / ISO 15626) rather than raw DAC percentage amplitude alone.',
          editionNoteAr: 'في ISO 15626: أي إشارة متصلة السطح يتجاوز ارتفاعها الحدود الصغرى أو طولها الحدود الجدولية يُرفض؛ كما تقيم العيوب المدمجة حسب نسبة h/t والطول.',
          editionNoteEn: 'ISO 15626 and ASME Sec VIII Code Case criteria enforce strict aspect-ratio (h vs l) height limits, with tighter ceilings for surface-connected vs embedded flaws.',
          clauseGuide: [
            {
              clause: 'ASME Sec VIII Div 1 / Case 2235',
              codeName: 'Fracture-Mechanics UT Sizing',
              titleAr: 'مقارنة حدود الارتفاع للعيوب السطحية مقابل المدمجة',
              titleEn: 'Surface-Breaking vs Subsurface Flaw Height Limits',
              ruleAr: 'العيب المتصل بالسطح (Surface Flaw) أخطر بمرتين على ميكانيكا الكسر؛ لذا يكون الارتفاع المسموح له أقل بنحو النصف من العيب المدمج الداخلي (Subsurface Flaw) من نفس الطول.',
              ruleEn: 'Because surface-breaking cracks experience higher stress intensity than subsurface embedded flaws, ASME tables assign roughly half the allowable height to surface indications.',
            },
          ],
          drills: [
            {
              id: 'drill_adv_2_paut1',
              titleAr: 'تدريب Level II PAUT: تقييم مؤشر طوله 22 mm وارتفاعه 4.5 mm حسب موقعه (سطحي vs مدمج)',
              titleEn: 'Code Handling Drill: Surface-Connected vs Subsurface Disposition in Encoded PAUT/TOFD',
              scenarioAr:
                'في لحام وعاء سماكته t = 40 mm، أظهر TOFD مؤشراً بارتفاع h = 4.5 mm وطول L = 22 mm؛ وكشف S-Scan أنه لا يصل إلى الجذر أو السطح بل يقع بوضوح عند عمق 18 mm حتى 22.5 mm مع وجود رباط معدني سليم > 17 mm من كلا السطحين (Subsurface Flaw). حد القبول المدمج بالجدول لطول ~22 mm هو h ≤ 5.6 mm، بينما حد السطحي h ≤ 2.5 mm.',
              scenarioEn:
                'On a 40 mm weld examined under ASME fracture-mechanics sizing tables, TOFD sizes an indication at h = 4.5 mm, L = 22 mm. S-Scan confirms it lies embedded at 18–22.5 mm depth (>17 mm ligament from top and bottom). Subsurface limit for L=22 mm is 5.6 mm, whereas surface limit is 2.5 mm.',
              dataReadout: 't = 40 mm | h = 4.5 mm | L = 22 mm | Ligament S > 17 mm (Embedded)',
              questionAr: 'كيف يطبق مفتش المستوى الثاني الكود بدقة على هذا العيب؟',
              questionEn: 'How must the Level II evaluator classify and rule on this indication?',
              optionsAr: [
                'يُصنَّف كعيب مدمج (Subsurface Flaw) لأن المسافة للسطحين > 0.5h (17 mm > 2.25 mm)، وبما أن 4.5 mm ≤ 5.6 mm يقبل وفق جدول الكود المدمج مع التوثيق بالبيانات المشفرة',
                'يُعامل دائماً كعيب سطحي احتياطاً ويُرفض (4.5 > 2.5)',
                'يُرفض لأن أي عيب ارتفاعه فوق 3 mm محظور في كل المواصفات',
                'يُطلب إعادته بـ PT للحكم على عيب عند عمق 18 mm',
              ],
              optionsEn: [
                'Classify as Subsurface Flaw because ligament to nearest surface exceeds ASME surface-proximity threshold (17 mm > 0.5h), and ACCEPT since 4.5 mm ≤ 5.6 mm',
                'Treat as Surface Flaw defensively and Reject (4.5 > 2.5 mm)',
                'Reject automatically because h > 3 mm',
                'Resolve depth with surface Penetrant Testing',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec VIII Code Case 2235 / API 579 Ligament Rule',
              explanationAr: 'قاعدة الرباط السطحي (Proximity / Surface-Subsurface Rule): إذا كانت المسافة لأقرب سطح S أكبر من 0.4h أو 0.5h (حسب الكود) فهو عيب داخلي مدمج (Subsurface) يطبق عليه جدول السماحيات المدمجة.',
              explanationEn: 'When ligament spacing S from nearest surface exceeds code proximity thresholds (typically S > 0.4d or 0.5h), the indication remains legitimately Subsurface, qualifying under the 5.6 mm limit.',
            },
          ],
        },
        quizId: 'q_adv2_paut_pack',
      },
      {
        id: 'mod_adv_2_et_pec',
        titleAr: 'الوحدة ADV-2.2: تحليل أنابيب ET متعدد الترددات وتقنية التيارات الدوامية النبضية PEC',
        titleEn: 'Module ADV-2.2: Multi-Frequency Tube Analysis, RFT/IRIS & Pulsed Eddy Current (PEC)',
        duration: '25 ساعة (10 نظري + 15 تحليل ملفات إشارة)',
        topicsAr: [
          'تحليل Lissajous متعدد الترددات (100/200/400 kHz) وخلط الترددات لإزالة إشارة صفيحة الدعم والتآكل المغناطيسي',
          'التمييز بين Bobbin Coil و Rotating +Point / Array Probes لاكتشاف شقوق الإجهاد المحيطية (Circumferential SCC)',
          'التفريق بين ET، التيارات البعيدة (RFT لأنابيب الصلب الكربوني)، وقياس القطر الداخلي بالموجات الدوارة (IRIS)',
          'تطبيق تقنية PEC لاختراق العزل والصفائح المجلفنة (حتى 100+ mm) لقياس معدل السماكة دون إزالة العزل',
        ],
        topicsEn: [
          'Multi-frequency Lissajous diagnostics and frequency mixing suppressing baffle/support-plate signals',
          'Bobbin coils vs Rotating Pancake/Array (+Point) probes resolving circumferential cracking at tube sheets',
          'Technology selection matrix: Conventional ET vs RFT (ferritic carbon steel) vs IRIS ultrasonic profiling',
          'Pulsed Eddy Current (PEC) step-voltage transient decay measuring metal thickness through thick insulation & cladding',
        ],
        learningOutcomesAr: [
          'يحلل إشارات Lissajous متعددة الترددات ويحدد الشقوق المحيطية تحت صفيحة الدعم بدقة',
          'يختار بين ET و RFT و IRIS و PEC حسب سبيكة الأنبوب ونوع التلف ووجود العزل',
        ],
        learningOutcomesEn: [
          'Analyze multi-frequency Lissajous strips isolating tube-sheet circumferential cracking inside support plates',
          'Select optimal tube/CUI inspection methods (ET vs RFT vs IRIS vs PEC) per metallurgy and jacket limits',
        ],
        technicalSummaryAr:
          'تعميق تشخيص أنابيب المبادلات الحرارية والكشف عبر العزل الحراري باستخدام الخلط متعدد الترددات و PEC.',
        technicalSummaryEn:
          'Senior diagnostics for shell-and-tube heat exchangers and insulated CUI corrosion mapping via multi-frequency mixing, RFT/IRIS, and PEC.',
        reviewNoteAr: 'مراجعة المستوى الثاني: تحليل أطوار ET والتفريق عن RFT و PEC وفق ASME Sec V Art. 8 & Art. 17.',
        reviewNoteEn: 'Advanced Level 2 review: Tube signal mixing, RFT vs ET boundary, and PEC CUI sizing.',
        explanationSections: [
          {
            titleAr: '١. لماذا يفشل Bobbin Coil في الشقوق المحيطية ومتى نستدعي Array / +Point؟',
            titleEn: '1. Why Bobbin Coils Miss Circumferential Cracks & Rotating Array Remedies',
            bodyAr:
              'يسير تيار ملف Bobbin في دوائر محيطية كاملة داخل جدار الأنبوب. إذا نشأ شقّ محيطي عند صفيحة الدعم، فإنه يمشي موازياً لخطوط التيار فلا يقطعها بشكل حاد، ما يضعف إشارته بشدة أو تخفيه إشارة الصفيحة! لذلك نستخدم ملف Pancake أو +Point الدوار الذي يُملي مسارات تيار ثنائية المحور فتتقاطع عمودياً مع الشقّ المحيطي.',
            bodyEn:
              'A standard bobbin coil induces strictly circumferential eddy currents; a circumferential SCC crack runs parallel to those loops, disturbing minimal current flow and slipping undetected beneath heavy support-plate signals. Rotating +Point or array probes generate orthogonal current paths that intersect circumferential cracks cleanly.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_adv2_pec_footprint',
            titleAr: 'مثال حسابي: تفسير بصمة القياس الوسطية (Averaging Footprint) في فحص PEC لـ CUI',
            titleEn: 'Worked Example: Interpreting PEC Footprint Averaging vs Localized Pitting',
            scenarioAr:
              'تقيس مجس PEC سماكة جدار أنبوب معزول سمك العزل حولها 50 mm، مما يعطي بقعة متوسط قياس Footprint قطرها ~65 mm. قاس الجهاز سماكة متبقية متوسطة 78% عند تآكل موضعي عميق قطره 15 mm.',
            scenarioEn:
              'Inspecting through 50 mm of insulation yields a PEC averaging footprint diameter of ~65 mm. Average wall reading drops to 78% over a tight 15 mm deep pit.',
            stepsAr: [
              'تذكر أن PEC يقيس متوسط الحجم المعدني داخل كامل البقعة (~65 mm، مساحة ≈ 3318 mm²)، وليس أدنى نقطة كـ UT.',
              'الفقد الموضعي الصغير (قطره 15 mm، مساحته 177 mm²) لا يشكل سوى 5% من مساحة البقعة؛ فإن استنزف 70% من عمق الجدار يظهر في PEC بانخفاض متوسط يقارب ~15–22%.',
              'لذا أي هبوط ≥ 10% في قراءة PEC على أنبوب ضغط معزول يجب معاملته كـ «تنبيه عالي الاحتمال لتنقر موضعي عميق» وتكشف عن العزل لفحصه بـ UT!',
            ],
            stepsEn: [
              'PEC averages metal volume across the entire ~65 mm footprint (~3318 mm²), NOT minimum pit depth.',
              'A severe 15 mm pit (~177 mm², only ~5% of footprint area) losing 70% depth pulls whole-footprint average thickness down to ~78–85%.',
              'Therefore, any 10–15% PEC drop demands targeted insulation window stripping and UT proving.',
            ],
            conclusionAr: 'عدم الخلط بين قراءة PEC المتوسطة والحد الأدنى للسمك المتبقي: كل انخفاض واضح في PEC يستدعي تجريد العزل جزئياً للتحقق بالموجات فوق الصوتية.',
            conclusionEn: 'Never compare raw PEC footprint averages directly to t_min for deep pitting; treat ≥10% PEC drops as CUI strip-and-prove triggers.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec V Art. 8 / Art. 17 (RFT) & Art. 20 (PEC)',
          codeRoleAr: 'ضوابط استخدام RFT في الأنابيب الحديدية (فحص السماكة من التغير الطوري الخطي مع الجدار) وحدود PEC في تقييم التآكل تحت العزل.',
          codeRoleEn: 'Applying ASME Sec V Art. 17 RFT linear phase-wall curves vs Art. 8 ET, plus PEC validation requirements.',
          editionNoteAr: 'في مبادل أنابيب من الفولاذ الكربوني (Carbon Steel): يُحظر ET التقليدي دون تشبع ويجب التبديل لـ RFT أو IRIS أو MFL.',
          editionNoteEn: 'For ferromagnetic carbon steel heat exchanger tubes, standard ET is invalid without full saturation; switch to RFT, MFL, or IRIS.',
          clauseGuide: [
            {
              clause: 'ASME Sec V Art. 17',
              codeName: 'Remote Field Testing (RFT)',
              titleAr: 'مبدأ التيارات الدوامية البعيدة للأنابيب الحديدية',
              titleEn: 'RFT Sensitivity Equal Across ID and OD',
              ruleAr: 'في RFT يمر المجال مرتين عبر الجدار ليصل لمستقبل يبعد 2–3 أقطار أنبوب، فيكون تأخر الطور خطياً مع إجمالي سماكة الجدار وحساساً بنفس الدرجة للعيوب الداخلية والخارجية.',
              ruleEn: 'Because RFT double-transits the ferromagnetic tube wall 2–3 diameters away, phase shift varies linearly with wall thickness and resolves ID/OD metal loss equally.',
            },
          ],
          drills: [
            {
              id: 'drill_adv_2_et1',
              titleAr: 'تدريب اختيار تقنية أنابيب: مبادل حراري من الكربون ستيل vs تيتانيوم',
              titleEn: 'Code Handling Drill: Tube Bundle Metallurgy & Method Selection',
              scenarioAr:
                'طلب عميل فحص حزمتي مبادلات: الحزمة (A) أنابيب تيتانيوم بسمك 1.2 mm مع احتمال شقوق محيطية قرب الصفيحة؛ والحزمة (B) أنابيب فولاذ كربوني SA-179 بسمك 2.7 mm.',
              scenarioEn:
                'A turnaround involves two exchangers: Bundle (A) is 1.2 mm Titanium with suspected circumferential cracking near tube sheets; Bundle (B) is 2.7 mm SA-179 ferritic carbon steel.',
              dataReadout: 'Bundle A: Titanium (Circumferential Cracks) | Bundle B: SA-179 Carbon Steel',
              questionAr: 'ما زوج التقنيات الصحيح والأمثل لكلتا الحزمتين؟',
              questionEn: 'Which technique pairing delivers code-compliant detection for both bundles?',
              optionsAr: [
                'الحزمة (A): ET Bobbin + فحص دوار Array/+Point عند مناطق الصفائح؛ والحزمة (B): فحص RFT (أو MFL/IRIS عند الحاجة لدقة سماكة عالية)',
                'استخدام ET Bobbin فقط للحزمتين معاً بنفس التردد',
                'استخدام RFT على أنابيب التيتانيوم و ET على الكربون ستيل',
                'فحص الأنابيب بالكامل بـ PT من الخارج فقط',
              ],
              optionsEn: [
                'Bundle A: Conventional ET Bobbin + Array/+Point probe at tube sheets; Bundle B: RFT (supplemented by IRIS for exact remaining wall proving)',
                'Use Bobbin ET at identical frequency for both',
                'Use RFT on Titanium and conventional ET on Carbon Steel',
                'Examine external walls by PT only',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec V Art. 8 (ET) & Art. 17 (RFT)',
              explanationAr: 'التيتانيوم غير مغناطيسي لذا يناسبه ET مع مجس مصفوفي/دوار لالتقاط الشقوق المحيطية؛ أما الكربون ستيل SA-179 فمغناطيسي حديدي يتطلب RFT (أو IRIS/MFL) لاختراق الجدار.',
              explanationEn: 'Non-ferromagnetic titanium responds cleanly to ET (with array/+Point for circumferential cracks), whereas ferromagnetic SA-179 requires RFT or IRIS.',
            },
          ],
        },
        quizId: 'q_adv2_et_pack',
      },
      {
        id: 'mod_adv_2_ae_lt_irt',
        titleAr: 'الوحدة ADV-2.3: تقييم تجمعات AE وكميات تسرب الهيليوم وقياس درجة تلف العزل الحراري',
        titleEn: 'Module ADV-2.3: AE Severity Grading, Quantitative HMSLD Leak Budgets & IRT Fault Diagnostics',
        duration: '20 ساعة (8 نظري + 12 دراسات حالة)',
        topicsAr: [
          'تحليل شدة تجمعات AE: تصنيف الرتب (A, B, C, D, E) ومقارنة طاقة النشاط مع فترات ثبات الضغط (Load Hold)',
          'حساب معدل التسرب القياسي (He Std cc/sec) وتحويل تسرب الغاز الاختباري بالهيليوم إلى ما يعادله من تسرب سائل التشغيل',
          'حساب فقد الطاقة الحرارية عبر تآكل البطانات الحرارية للأفران باستخدام دلتا ΔT المصححة بـ ε',
        ],
        topicsEn: [
          'AE Zone Intensity & Historic Index severity grading (Ranks A–E) and activity persistence during pressure holds',
          'Converting tracer helium test rates (atm·cc/sec) into equivalent process fluid or vacuum rise acceptance budgets',
          'Quantifying refractory/insulation thermal bypass heat loss in reformers & steam headers via ΔT diagnostics',
        ],
        learningOutcomesAr: [
          'يدرج بؤر AE حسب الرتبة (MONPAC/ASME Art. 12) ويحدد البؤر الواجب كشفها بـ NDT متابعة',
          'يحسب معدل تسرب الهيليوم ويضبط زمن استجابة كاشف مطياف الكتلة وفق حجم المنظومة',
        ],
        learningOutcomesEn: [
          'Grade AE cluster intensity under ASME Art. 12 / MONPAC criteria to pinpoint follow-up NDE zones',
          'Verify quantitative HMSLD response delay and calibrated helium threshold acceptance',
        ],
        technicalSummaryAr:
          'تطوير مهندس التقييم من مجرد تشغيل حساسات التسرب والحرارة إلى تصنيف الشدة الكمي والامتثال لميزانيات التسرب الصارمة.',
        technicalSummaryEn:
          'Quantitative Level II grading across Acoustic Emission severity criteria, calibrated helium leak budgets, and radiometric thermal anomalies.',
        reviewNoteAr: 'مراجعة المستوى الثاني: جداول شدة AE في ASME Art. 12 وحساب حساسية اختبار التخلخل في Art. 10.',
        reviewNoteEn: 'Advanced Level 2 review: ASME Art. 12 intensity grading & Art. 10 HMSLD quantitative thresholds.',
        explanationSections: [
          {
            titleAr: '١. متى يدل نشاط AE أثناء ثبات الضغط (Hold Period) على خطر وشيك؟',
            titleEn: '1. Interpreting AE Emissions During Constant Load Hold Periods',
            bodyAr:
              'أثناء رفع الضغط قد تصدر إشارات عابرة من استقرار الحشيات أو القشور السطحية (Scale flaking) وتنقطع تماماً فور تثبيت الضغط. أما إذا استمرت حزم الإشارات ذات الطاقة العالية في نفس الإحداثيات أثناء فترة ثبات الضغط (Hold Period 10–30 دقيقة)، فهذا يثبت أن الشقّ يتمدّد تحت إجهاد ثابت (Subcritical Crack Growth) ويجب تخفيف الضغط فوراً.',
            bodyEn:
              'During pressure ramping, harmless gasket seating or scale flaking produces transient noise that stops completely once pressure holds. Conversely, sustained high-amplitude AE bursts clustering at fixed coordinates during a 10–30 min Load Hold prove active crack extension requiring immediate depressurization.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_adv2_lt_budget',
            titleAr: 'مثال حسابي: التحقق من زمن وصول غاز الهيليوم في اختبار غطاء التفريغ (Hood Test)',
            titleEn: 'Worked Example: Correcting Helium Leak Acceptance for Tracer Gas Concentration',
            scenarioAr:
              'ينص إجراء مطياف الكتلة بالهيليوم على ألا يتجاوز تسرب الهيليوم النقي المكافئ 1.0 × 10⁻⁶ std cc/s، ولكن الفحص الميداني يستخدم خليطاً يحتوي على 20% هيليوم و 80% نيتروجين. ما أقصى قراءة مسموحة على شاشة جهاز HMSLD؟',
            scenarioEn:
              'Procedure calls for ≤ 1.0 × 10⁻⁶ std cc/s pure-helium equivalent leak rate, but field testing charges the vessel with a 20% Helium / 80% Nitrogen tracer mix. What is the corrected maximum instrument threshold?',
            formula: 'Q_allowable_measured = Q_pure_He × (%He_fraction)',
            stepsAr: [
              'اضرب الحد القياسي بنسبة تركيز الهيليوم الفعلية: 1.0 × 10⁻⁶ × 0.20 = 2.0 × 10⁻⁷ std cc/s.',
              'إذا سُجلت قراءة مثلاً 6.0 × 10⁻⁷، فإن التسرب الفعلي عند 100% هيليوم يعادل 5 أضعاف = 3.0 × 10⁻⁶ (مرفوض!).',
            ],
            stepsEn: [
              'Scale pure-helium limit by tracer gas fraction: 1.0 × 10⁻⁶ × 0.20 = 2.0 × 10⁻⁷ std cc/s.',
              'A raw meter reading of 6.0 × 10⁻⁷ equates to 3.0 × 10⁻⁶ pure-He leak—3× above code limit!',
            ],
            conclusionAr: 'عدم تعديل عتبة الجهاز بنسبة تركيز خليط الهيليوم يسبب قبول تسربات تتعدى الحد القانوني بمقدار 5 أضعاف!',
            conclusionEn: 'Failing to scale acceptance limits by tracer gas percentage accepts leaks 5× larger than permitted.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec V Art. 10 App. V & Art. 12',
          codeRoleAr: 'ضبط زمن الثبات وتدرج التحميل في AE (حتى 110% ضغط التشغيل أو الاختبار) وضبط نسبة الخليط وحساب زمن الاستجابة الفعلي في Art. 10.',
          codeRoleEn: 'Governing load schedules in ASME Art. 12 and tracer dilution / response-time scaling in Art. 10 HMSLD.',
          editionNoteAr: 'يُلزم Art. 10 بضبط مسافة وتغطية التحسس بالـ Sniffer عند سرعة لا تزيد عن الحد المحسوب في المعايرة (~25 mm/s غالباً).',
          editionNoteEn: 'Art. 10 sniffer probe traverse velocity must never exceed the calibrated maximum travel speed established during verification.',
          clauseGuide: [
            {
              clause: 'ASME Sec V Art. 10, App. IV/V',
              codeName: 'HMSLD Sniffer Speed',
              titleAr: 'سرعة المسح بحساس الشم وتصحيح تركيز الغاز',
              titleEn: 'Sniffer Scan Speed & Concentration Adjustment',
              ruleAr: 'تُقاس حساسية الكشف بوضع التسرب القياسي وتحريك مِجَسّ الاستنشاق (Sniffer Probe) بالسرعة القصوى المعتمدة، وتُقسم حدود القبول على نسبة تركيز الهيليوم بالخليط.',
              ruleEn: 'Detector scan speed must mirror the verified sniffer demonstration rate, and allowable meter leakage scales proportionally with helium mixture %.',
            },
          ],
          drills: [
            {
              id: 'drill_adv_2_aelt',
              titleAr: 'تدريب كود AE/LT: فحص نشاط مستمر أثناء الثبات + تعديل حد الهيليوم المخلوط',
              titleEn: 'Code Handling Drill: Load-Hold AE Clusters & 10% Helium Mix Reading',
              scenarioAr:
                'في اختبار AE لوحدة تخزين ضغط عند تثبيت الضغط عند 100% لمدة 15 دقيقة، استمر تردد الحزم المرتفعة عند الفوهة N-4 بمعدل متزايد؛ وفي نفس المشروع ظهر قياس 4.0×10⁻⁷ على جهاز HMSLD مع خليط 10% هيليوم حيث الحد النقي المطلوب 1.0×10⁻⁶.',
              scenarioEn:
                'During a 15-min constant pressure hold in AE monitoring, burst counts accelerate continuously at Nozzle N-4; meanwhile an HMSLD sniffer using 10% He reads 4.0×10⁻⁷ against a 1.0×10⁻⁶ pure-He specification.',
              dataReadout: 'AE: Accelerating Bursts @ Hold on N-4 | HMSLD: 4.0×10⁻⁷ @ 10% He mix',
              questionAr: 'ما الحكم المزدوج للمستوى الثاني في كلا الموقفين؟',
              questionEn: 'What are the two mandatory Level II dispositions?',
              optionsAr: [
                'AE: إيقاف الاختبار وخفض الضغط فوراً لتجنب انفجار فوهة N-4 وفحصها بـ PAUT/MT؛ و LT: رفض التسرب لأن 4.0×10⁻⁷ عند 10% هيليوم يعادل 4.0×10⁻⁶ نقي (> 1.0×10⁻⁶ المسموح)',
                'قبول الحالتين لأن الضغط ثابت في AE وقراءة 4.0×10⁻⁷ أصغر رقمياً من 1.0×10⁻⁶',
                'مواصلة رفع الضغط في AE إلى 150% لتجاوز التمعدن',
                'مضاعفة نسبة الهيليوم دون إعادة التسرب',
              ],
              optionsEn: [
                'AE: Immediately halt and depressurize—accelerating bursts during constant hold signify active crack propagation at N-4; LT: REJECT because 4.0×10⁻⁷ at 10% He equals 4.0×10⁻⁶ pure-He (> 1.0×10⁻⁶)',
                'Accept both: AE counts settle later and 4.0×10⁻⁷ is numerically smaller than 1.0×10⁻⁶',
                'Increase AE pressure by 50% to break through noise',
                'Ignore tracer gas concentration percentage',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec V Art. 12 & Art. 10',
              explanationAr: 'النشاط المتسارع أثناء تثبيت الضغط مؤشر خطر أحمر يفرض تخفيف الضغط؛ وفي اختبار التسرب بالخليط 10% يلزم قسمة قراءة الجهاز على 0.1 لتجد أن التسرب الحقيقي 4× الحد المسموح!',
              explanationEn: 'Sustained hold-period emission signals active crack propagation requiring depressurization; dividing 4.0×10⁻⁷ by 0.10 exposes an actual leak rate of 4.0×10⁻⁶ (4× over limit).',
            },
          ],
        },
        quizId: 'q_adv2_aelt_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'حساب عمق طرف العيب في TOFD', nameEn: 'TOFD Tip Depth Trigonometry', formula: 'd = √((v × t / 2)² - S²)', noteAr: 'S تساوي نصف المسافة الفاصلة بين مسباري الإرسال والاستقبال (PCS/2)', noteEn: 'Where S = half probe-center separation (PCS/2)' },
      { nameAr: 'تحويل تسرب خليط الهيليوم', nameEn: 'Tracer Gas Leak Scaling', formula: 'Q_true_He = Q_measured / C_He', noteAr: 'C_He تمثل النسبة المئوية للهيليوم داخل الغاز الاختباري', noteEn: 'Divide meter readout by actual fractional helium concentration' },
    ],
    practicalSkillsChecklist: [
      { id: 'adv2-scanplan', skillAr: 'إعداد خطة مسح PAUT+TOFD لوصلة Double-V وتأكيد تغطية 100% بالحاسوب', skillEn: 'Build Double-V PAUT+TOFD Scan Plan demonstrating 100% bevel & root coverage', codeStandard: 'ISO 13588 / ASME V', importance: 'mandatory' },
      { id: 'adv2-sizing', skillAr: 'قياس ارتفاع وطول عيب من ملف D-Scan لـ TOFD بوضع المؤشر القطعي وإزالة الذيل', skillEn: 'Size flaw height & apex-corrected length on TOFD D-Scan datasets', codeStandard: 'ISO 10863 / 15626', importance: 'mandatory' },
      { id: 'adv2-etmix', skillAr: 'ضبط قناة خلط ثنائية التردد لإزالة إشارة صفيحة الدعم في مبادل حراري', skillEn: 'Configure dual-frequency ET mix suppressing baffle plate signals', codeStandard: 'ASME Sec V Art. 8', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'ASME Boiler & Pressure Vessel Code Section V, Mandatory Appendices IV & V', author: 'ASME', standardOrPublisher: 'ASME' },
      { title: 'Phased Array Testing — Scan Plan & Sizing Guidelines (ISO 13588 / 19285)', author: 'ISO TC 135', standardOrPublisher: 'ISO' },
    ],
  },

  // =========================================================================
  // LEVEL 3 (NEW — Advanced Consulting Authority, POD & ECA Arbitration)
  // =========================================================================
  {
    levelId: 'level3',
    tierCategory: 'level3',
    nameAr: 'المستوى الثالث المتقدم (Advanced NDE Level III Technical Authority)',
    nameEn: 'Level 3 — Advanced NDE Authority & Engineering Director',
    academicStageAr: 'تصميم وتأهيل الإجراءات الخاصة PAUT/FMC/TOFD/ET واختبارات POD والتحكيم الهندسي',
    academicStageEn: 'Advanced Procedure Qualification, Probability of Detection (POD) & Regulatory Arbitration',
    targetRoleAr: 'اعتماد إجراءات PAUT/TOFD كبديل لـ RT، تأهيل المتغيرات الأساسية لـ ASME App. VIII/IV، وحسم النزاعات الهندسية الكبرى',
    targetRoleEn: 'Author & qualify advanced NDE procedures, manage Code Case 2235 RT replacement, and govern blind POD demonstrations',
    prerequisitesAr: 'حصول على شهادة Advanced Level II مع خبرة قيادية 36–48 شهراً وتفويض ASNT / ISO 9712 Level 3',
    prerequisitesEn: 'Advanced Level II track record (36–48 months) holding ASNT / ISO 9712 Level III qualifications',
    trainingHours: 100,
    experienceMonths: 48,
    internationalCerts: ['ASNT Level III (UT/ET/AE/LT) + PAUT', 'ISO 9712 Level 3', 'ENIQ Methodology Qualification'],
    applicableCodes: ['ASME Sec V Art. 1, 4, 14', 'ASME VIII App. 12 / Case 2235', 'MIL-HDBK-1823A (POD)', 'API 579-1'],
    responsibilitiesAr: [
      'اعتماد إجراءات الفحص المتقدمة (PAUT / FMC-TFM / TOFD / RFT / AE) وتحديد المتغيرات الأساسية والتكميلية',
      'إدارة برامج التأهيل العملي محجوبة المعالم (Blind Performance Demonstration Qualification - PDI) وحساب منحنيات الاحتمال POD (a₉₀/₉₅)',
      'إعداد الدراسات الفنية لاستبدال التصوير الإشعاعي RT بالمسح المصفوفي المشفر لتقليل توقفات المواقع',
      'التحكيم الهندسي بين بيانات PAUT/TOFD ونتائج التقييم الهيكلي ECA / API 579-1',
    ],
    responsibilitiesEn: [
      'Author and approve advanced NDE procedures governing ASME Sec V Table T-421 / Art. 14 performance demonstrations',
      'Lead blind Performance Demonstration (PDI) trials quantifying MIL-HDBK-1823A POD (a₉₀/₉₅) and false-call rates',
      'Establish project-wide RT replacement engineering dossiers (ASME Code Case 2235 / Sec VIII App. 12)',
      'Interface advanced tip-sizing tolerance bands directly into API 579-1 / BS 7910 ECA fracture criticality models',
    ],
    modules: [
      {
        id: 'mod_adv_3_proc',
        titleAr: 'الوحدة ADV-3.1: اعتماد إجراءات PAUT/FMC-TFM وضبط متطلبات ASME Sec V Art. 14',
        titleEn: 'Module ADV-3.1: Qualifying Advanced NDE Procedures & Performance Demonstration (Art. 14)',
        duration: '50 ساعة استشارية وتأهيلية',
        topicsAr: [
          'مراجعة واعتماد إجراءات PAUT و FMC/TFM في سبائك النيكل واللحامات غير المتماثلة (DMW) ذات الحبيبات الخشنة باستخدام حزم TRL طولية',
          'مستويات الصرامة في التأهيل العملي (ASME Sec V Art. 14 Intermediate vs High Rigor Qualification)',
          'إدارة خطأ المسافة المشفرة وفقدان الخطوط (Missing Scan Lines ≤ 5% وبدون سطرين متجاورين)',
          'تصميم مواصفات القبول الهندسي للتكامل مع أنظمة مراقبة السلامة الحية (Structural Health Monitoring)',
        ],
        topicsEn: [
          'Procedure qualification for coarse-grained austenitic & Dissimilar Metal Welds (DMW) using Dual-Matrix TRL arrays',
          'ASME Sec V Article 14 High vs Intermediate Rigor examination qualification protocols',
          'Governing encoded scan data quality gates (max ≤ 5% missed lines, zero adjacent line drop-outs)',
          'Transitioning procedures toward continuous online Acoustic Emission & Guided-Wave asset monitoring',
        ],
        learningOutcomesAr: [
          'يصمم إجراء فحص PAUT TRL معتمد للحامات غير المتماثلة ويبرهن كفاءته على عينات مشوبة',
          'يحدد قواعد رفض ملفات البيانات الرقمية عند فقدان التشفير أو الاقتران قبل التحليل',
        ],
        learningOutcomesEn: [
          'Author a stamped TRL phased-array procedure for coarse-grained austenitic welds per Art. 4 & 14',
          'Enforce rigid data-acquisition QA gates rejecting encoded files with missing scan lines or coupling voids',
        ],
        technicalSummaryAr:
          'المستوى الاستشاري لصياغة وتأهيل التقنيات الرقمية في الحالات المعدنية الصعبة التي تفشل فيها الحزم القصية التقليدية.',
        technicalSummaryEn:
          'Authoring & qualifying advanced ultrasonic procedures for difficult anisotropic welds where standard shear waves scatter or skew.',
        reviewNoteAr: 'مراجعة المستوى الثالث: ضوابط المادة 14 و TRL للسبائك الخشنة وضوابط فقدان البيانات.',
        reviewNoteEn: 'Advanced Level 3 review: Art. 14 qualification rigor, TRL arrays in austenitic DMWs, and encoded scan QA.',
        explanationSections: [
          {
            titleAr: '١. لماذا تُستبدل موجات القص بمصفوفات TRL الطولية في اللحامات الأوستنيتية؟',
            titleEn: '1. Why Coarse-Grained Austenitic & Dissimilar Welds Require Longitudinal TRL Arrays',
            bodyAr:
              'تتشكل في لحامات الفولاذ المقاوم للصدأ وسبائك النيكل (Inconel) حبيبات عمودية ضخمة (Columnar Dendrites) غير متناحية الخواص؛ فتشتت موجات القص التقليدية وتُحرف اتجاهها بشدة (Beam Skewing) فتضيع الإشارة أو تتضخم الضوضاء الخلفية. الحل الهندسي للمستوى الثالث هو تصميم مصفوفة إرسال واستقبال منفصلة بموجة طولية مائلة (Transmit-Receive Longitudinal — TRL) لأن الموجات الطولية أقل تأثراً بالتشتت عند الحدود الحبيبية.',
            bodyEn:
              'Coarse columnar dendrites in austenitic stainless and Inconel dissimilar welds severely scatter and skew conventional shear beams, dropping SNR into grass noise. Level III authorities specify Dual-Matrix Transmit-Receive Longitudinal (TRL) phased arrays because longitudinal waves penetrate anisotropic dendrite columns with dramatically less mode distortion and improved SNR.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_adv3_data_drop',
            titleAr: 'مثال تدقيقي: تقييم ملف مسح مشفر به خطوط ساقطة (Data Dropouts)',
            titleEn: 'Worked Example: Auditing Encoded Scan Data Loss Before Acceptance Release',
            scenarioAr:
              'سُلّم ملف PAUT مشفر لطول لحام 1000 mm بخطوة تشفير 1.0 mm (1000 خط). رصد المراجع المستشار انقطاع اقتران أسقط 38 خطاً في المجمل، كان من بينها 3 خطوط متجاورة من المليمتر 412 إلى 414.',
            scenarioEn:
              'An encoded PAUT scan covers a 1000 mm weld at 1 mm step resolution (1000 lines). Total dropouts equal 38 lines, including 3 consecutive dropped lines at 412–414 mm.',
            stepsAr: [
              'احسب النسبة المئوية الكلية للبيانات المفقودة: 38 / 1000 = 3.8% (< 5% المسموح كحد عام).',
              'ولكن راجع قاعدة التتابع: يتجاوز الكود (ASME V Art. 4 / ISO 13588) السماح بـ «فقدان خطوط متجاورة تتجاوز خطوة واحدة (Zero adjacent dropouts ≥ 2)» لأنه يخلق فجوة قد تخفي شقّاً عرضياً صغيراً.',
            ],
            stepsEn: [
              'Overall dropout ratio: 38 / 1000 = 3.8% (passes global < 5% cap).',
              'However, consecutive dropouts (3 adjacent lines: 412–414 mm) violate ASME V / ISO 13588 zero-adjacent-dropout rules—creating an unexamined blind corridor.',
            ],
            conclusionAr: 'ارفض الملف واعِد المسح موضعياً حول المنطقة 400–430 mm مع تحسين الاقتران قبل الاعتماد.',
            conclusionEn: 'Reject file release; mandate localized re-scan across 400–430 mm with improved couplant flow.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Sec V Art. 4 & Art. 14 / ISO 13588 Data Quality Gates',
          codeRoleAr: 'ضبط صلاحية تأهيل الأداء (Performance Demonstration) في Art. 14 ومطابقة شروط سلامة الملف الرقمي في المشاريع عالية الخطورة.',
          codeRoleEn: 'Governing ASME Sec V Article 14 Performance Demonstration rigor and digital C-scan/D-scan acquisition gates.',
          editionNoteAr: 'تُشترط بيانات مشفرة كاملة (Zero unrecorded welds) عند إحلال PAUT/TOFD محل RT التعاقدي.',
          editionNoteEn: 'Full raw encoded waveform retention is a non-negotiable legal mandate whenever UT replaces RT under ASME codes.',
          clauseGuide: [
            {
              clause: 'ASME Sec V Art. 4, T-471.4 / ISO 13588',
              codeName: 'Data Collection Quality',
              titleAr: 'ضابط جودة البيانات المسجلة وفقدان الاقتران',
              titleEn: 'Missing Scan Lines & Coupling Loss Cap',
              ruleAr: 'يجب ألا تتجاوز الخطوط المفقودة 5% من الطول الكلي للحام، ولا يُسمح بفقدان خطين متجاورين أو أكثر في المنطقة الفعالة دون إعادة مسح.',
              ruleEn: 'Missing scan lines may not exceed 5% of total scan length, and no two adjacent lines may drop out simultaneously without localized rescan.',
            },
          ],
          drills: [
            {
              id: 'drill_adv_3_proc',
              titleAr: 'تدريب Level III: اختيار تقنية فحص لحام أنبوب Inconel غير متماثل (DMW)',
              titleEn: 'Code Handling Drill: Qualifying Ultrasonic Technique on Coarse-Grained DMW',
              scenarioAr: 'مقاول يقدم إجراء PAUT قياسي أحادي الجانب بمسبار قص 5 MHz لفحص وصلة لحام غير متماثل بين كربون ستيل و Inconel 625 بسمك 38 mm، ويطلب اعتماده دون عينات اختبار (Blind Coupons).',
              scenarioEn: 'A subcontractor submits a standard 5 MHz shear-wave PAUT procedure for a 38 mm Carbon Steel–to–Inconel 625 Dissimilar Metal Weld without blind specimen qualification.',
              dataReadout: 'Joint: CS-to-Inconel 625 DMW (38 mm) | Submitted: Standard 5 MHz Shear PAUT',
              questionAr: 'بصفتك استشاري Level III، لماذا ترفض هذا الإجراء وما البديل المعياري؟',
              questionEn: 'As Level III Authority, why must you reject this procedure and what must replace it?',
              optionsAr: [
                'رفض الإجراء: حبيبات Inconel تشتت موجات القص؛ يُلزم التحول إلى مصفوفة TRL طولية منخفضة التردد (1.5–2.25 MHz) مع تأهيل عملي محجوب المعالم (Blind PDI) على عينة DMW مشوبة وفق ASME V Art. 14',
                'اعتماد الإجراء مع رفع التردد إلى 10 MHz لزيادة الاختراق',
                'إجراء الفحص بالجسيمات المغناطيسية لاختراق كامل 38 mm',
                'الموافقة لأن بلوك IIW الكربوني يكفي لمعايرة لحامات النيكل',
              ],
              optionsEn: [
                'Reject: columnar dendrites scatter 5 MHz shear beams; mandate Dual-Matrix Longitudinal (TRL) arrays (~1.5–2.25 MHz) qualified on a matching blind flawed DMW mockup per Art. 14',
                'Approve after raising probe frequency to 10 MHz',
                'Use MT to evaluate the 38 mm internal weld volume',
                'Approve using standard carbon steel IIW calibration alone',
              ],
              correctIndex: 0,
              governingClause: 'ASME Sec V Art. 4 & Art. 14 Qualification',
              explanationAr: 'السبائك النيكلية واللحامات غير المتماثلة لا تُفحص بوثوقية عبر موجات القص عالية التردد ولا ببلوك كربوني؛ بل تستلزم مصفوفات TRL وتأهيل فعلي على موكاب مطابق.',
              explanationEn: 'Anisotropic nickel weld metal invalidates shear-wave carbon-steel assumptions; TRL phased arrays backed by blind mockup demonstration are mandatory.',
            },
          ],
        },
        quizId: 'q_adv3_proc_pack',
      },
      {
        id: 'mod_adv_3_pod_arbitration',
        titleAr: 'الوحدة ADV-3.2: نمذجة احتمالية الاكتشاف POD (a₉₀/₉₅) والتحكيم مع ميكانيكا الكسر ECA',
        titleEn: 'Module ADV-3.2: Probability of Detection (POD a₉₀/₉₅) & Engineering Critical Assessment (ECA)',
        duration: '50 ساعة استشارية متقدمة',
        topicsAr: [
          'مفهوم منحنى احتمال الاكتشاف POD (Hit/Miss vs â vs a) وحساب الحجم الأدنى المضمون اكتشافه بثقة 95% (a₉₀/₉₅)',
          'إعداد ومراجعة برنامج تجارب التأهيل العملي محجوبة المعالم (Blind PDI / ENIQ) مع تحليل نسبة الإنذار الكاذب (False Call Rate)',
          'تضمين أخطاء قياس الارتفاع في PAUT/TOFD (±1–2 mm) داخل تقييمات ECA و API 579-1 كقيمة حافظة متحفظة',
          'بناء ملف المبررات الهندسية لاستبدال التصوير الإشعاعي بالسلامة الإشعاعية الصفرية بواسطة PAUT+TOFD',
        ],
        topicsEn: [
          'Statistical POD modeling (Hit/Miss vs â vs a regressions) and deriving 90% detection at 95% confidence (a₉₀/₉₅)',
          'Structuring blind operator Performance Demonstration exams and bounding False Call Rates',
          'Propagating TOFD/PAUT sizing error tolerances (+1.5 to +2 mm) conservatively into ECA / API 579 fracture input',
          'Building Zero-Radiation-Exclusion turnaround business cases replacing RT with encoded PAUT+TOFD',
        ],
        learningOutcomesAr: [
          'يدمج هامش عدم يقين القياس في توقفات التصميم الهندسي الحرجة ECA قبل منح استثناء استمرار التشغيل',
          'يقيّم أداء فريق الفحص عبر مصفوفة POD وإنذار كاذب ويحكم أهليتهم للمشاريع الحرجة',
        ],
        learningOutcomesEn: [
          'Incorporate quantified NDE sizing tolerances directly into ECA fracture assessments for safe run-repair decisions',
          'Audit operator POD and false-call matrices to qualify teams for safety-critical inspection campaigns',
        ],
        technicalSummaryAr:
          'قمة القيادة الفنية لعلوم الفحص المتقدم: ربط إحصائيات الكشف بموثوقية السلامة الإنشائية ومنع الحوادث الكارثية.',
        technicalSummaryEn:
          'Executive technical leadership uniting statistical detection probability (POD) with structural fracture criticality.',
        reviewNoteAr: 'مراجعة المستوى الثالث: نماذج MIL-HDBK-1823A و دمج أخطاء القياس في API 579 / BS 7910.',
        reviewNoteEn: 'Advanced Level 3 review: MIL-HDBK-1823A POD theory and sizing uncertainty propagation in ECA.',
        explanationSections: [
          {
            titleAr: '١. لماذا لا يعني فشل الكشف عن شقّ 1 mm أن قدرة النظام a₉₀/₉₅ = 1 mm؟',
            titleEn: '1. Understanding POD (a₉₀/₉₅) & Sizing Tolerance Injection into ECA',
            bodyAr:
              'يرتبط اكتشاف أي عيب باحتمالية إحصائية تعتمد على زاويته وخشونته ومهارة المفتش. تحدد معادلة POD القيمة a₉₀/₉₅ وهي أصغر عيب يمكن اكتشافه بنسبة 90% وبمستوى ثقة إحصائية 95%. وعند تغذية مهندس ميكانيكا الكسر بارتفاع شقّ مقاس بـ TOFD مثلاً 4.0 mm وبخطأ نظام معياري ±1.5 mm، يجب استخدام القيمة المتحفظة 5.5 mm داخل نموذج الانهيار الهش لضمان الأمان.',
            bodyEn:
              'Every NDE system exhibits statistical variability; a₉₀/₉₅ defines the minimum flaw size detectable 90% of the time with 95% statistical confidence per MIL-HDBK-1823A. Furthermore, if TOFD sizes a flaw at 4.0 mm with ±1.5 mm upper uncertainty, Level III governance dictates feeding 5.5 mm conservatively into the ECA Failure Assessment Diagram.',
          },
        ],
        workedExamples: [
          {
            id: 'ex_adv3_pod_eca',
            titleAr: 'مثال تطبيقي: حساب ارتفاع التصميم المحافظ لتغذية دراسة ECA (API 579)',
            titleEn: 'Worked Example: Injecting NDE Sizing Error Bounds Into an ECA Fracture Model',
            scenarioAr:
              'حددت دراسة صلاحية الخدمة ECA أن الشقّ المسموح به قبل الفحص القادم أقصاه 8.0 mm. قياس TOFD أعطى ارتفاعاً وسطياً h_measured = 6.2 mm بينما أثبتت تجارب التأهيل المعملي للنظام (Sizing Error) انحرافاً معيارياً علويّاً Δh_upper = +2.1 mm.',
            scenarioEn:
              'ECA calculates critical tolerable flaw height as 8.0 mm. Field TOFD reads h_measured = 6.2 mm while blind coupon trials established upper 95% sizing uncertainty Δh = +2.1 mm.',
            formula: 'h_design_ECA = h_measured + Δh_uncertainty',
            stepsAr: [
              'أضف خطأ القياس الأعلى إلى القيمة المقاسة: h_design = 6.2 + 2.1 = 8.3 mm.',
              'قارن الناتج المتحفظ بالحد الأقصى الآمن 8.0 mm: القيمة 8.3 mm > 8.0 mm.',
            ],
            stepsEn: [
              'Add upper uncertainty bound conservatively: h_design = 6.2 + 2.1 = 8.3 mm.',
              'Compare conservative flaw height against ECA critical limit: 8.3 mm > 8.0 mm.',
            ],
            conclusionAr: 'رغم أن القراءة الخام 6.2 mm بدت تحت حد 8.0 mm، فإن إضافة ارتياب القياس يكشف احتمالية تجاوز الحد الحرج؛ لذا يجب الإصلاح الفوري أو إعادة تقييم أكثر دقة بـ TFM.',
            conclusionEn: 'Although raw TOFD reading (6.2 mm) sits below 8.0 mm, conservative uncertainty propagation (8.3 mm) breaches structural safety margin—requiring weld repair.',
          },
        ],
        codeTraining: {
          primaryCode: 'ASME Code Case 2235 / BS 7910 / MIL-HDBK-1823A',
          codeRoleAr: 'دمج علم الإحصاء والقياس (POD + Measurement Uncertainty) في القرار النهائي للسلامة الهيكلية واعتماد البدائل الإشعاعية.',
          codeRoleEn: 'Integrating statistical POD and sizing uncertainty tolerances into authoritative ECA dispositions and RT replacements.',
          editionNoteAr: 'يُلزم BS 7910 و API 579 بإضافة خطأ قياس NDE الصريح عند غياب التثبت بالقطع التدميري.',
          editionNoteEn: 'BS 7910 and API 579 strictly mandate propagating NDE sizing uncertainty tolerances into fracture safety margins.',
          clauseGuide: [
            {
              clause: 'ASME Code Case 2235-9',
              codeName: 'UT Replacement of RT',
              titleAr: 'شروط استبدال التصوير الإشعاعي بالمسح الرقمي الكامل',
              titleEn: 'Mandatory Engineering Requirements for UT in Lieu of RT',
              ruleAr: 'يتطلب: (1) تسجيل بيانات مشفر 100%؛ (2) تأهيل عملي لإجراء الفحص والمشغلين على 3 عيوب خفية على الأقل؛ (3) تقييم العيوب بمعايير ميكانيكا الكسر (الطول والارتفاع) لا بالسعة وحدها.',
              ruleEn: 'Requires: (1) full encoded data archiving; (2) blind performance qualification on ≥3 realistic flaws; and (3) fracture-mechanics height/length flaw acceptance.',
            },
          ],
          drills: [
            {
              id: 'drill_adv_3_pod',
              titleAr: 'تدريب تحكيمي: رفض قبول عيب ECA بدون تضمين عدم اليقين (±2 mm)',
              titleEn: 'Code Handling Drill: Omitting Sizing Uncertainty inECA Margin Check',
              scenarioAr: 'يتمسك مهندس الإنتاج بالإبقاء على لحام به شقّ مقاس بـ TOFD بارتفاع 6.8 mm لأن دراسة ECA تقول إن الحد الحرج 7.2 mm؛ علماً أن خطأ التأهيل العلوي لتجارب TOFD هو +1.8 mm.',
              scenarioEn: 'Operations insists on keeping a weld with a 6.8 mm TOFD flaw because ECA sets critical height at 7.2 mm—ignoring that procedure qualification showed a +1.8 mm upper sizing bound.',
              dataReadout: 'Measured = 6.8 mm | Sizing Error = +1.8 mm | Critical Limit = 7.2 mm',
              questionAr: 'ما الموقف الهندسي القاطع للـ Level III؟',
              questionEn: 'What is the definitive Level III engineering verdict?',
              optionsAr: [
                'رفض الطلب وإلزام بالإصلاح: لأن الارتفاع المتحفظ 6.8 + 1.8 = 8.6 mm يتجاوز الحد الحرج 7.2 mm بمقدار 1.4 mm',
                'السماح بالتشغيل لأن 6.8 mm أصغر حسابياً من 7.2 mm',
                'طرح خطأ القياس (6.8 - 1.8 = 5.0 mm) لزيادة الأمان الوهمي',
                'تجاهل خطأ القياس إذا كان اللحام قد خضع لـ PWHT',
              ],
              optionsEn: [
                'Reject waiver and mandate weld repair: conservative flaw height 6.8 + 1.8 = 8.6 mm violates the 7.2 mm ECA structural limit',
                'Approve run because raw 6.8 mm < 7.2 mm',
                'Subtract uncertainty (6.8 - 1.8 = 5.0 mm) to increase margin',
                'Ignore NDE uncertainty whenever PWHT is complete',
              ],
              correctIndex: 0,
              governingClause: 'BS 7910 / API 579 / MIL-HDBK-1823A',
              explanationAr: 'السلامة الإنشائية تفرض جمع خطأ القياس العلوي (+1.8 mm) وليس طرحه؛ القيمة المحتملة للشقّ قد تصل 8.6 mm وهي أكبر من نقطة الكسر الحرجة 7.2 mm.',
              explanationEn: 'Structural integrity mandates adding upper sizing uncertainty (+1.8 mm); actual flaw depth may already reach 8.6 mm, above the 7.2 mm critical limit.',
            },
          ],
        },
        quizId: 'q_adv3_pod_pack',
      },
    ],
    keyFormulas: [
      { nameAr: 'حساب الارتفاع المتحفظ لتقييم ECA', nameEn: 'Conservative ECA Flaw Input', formula: 'h_ECA = h_measured + Δh_sizing_95%', noteAr: 'يجب إضافة هامش ارتياب جهاز القياس', noteEn: 'Upper 95% sizing error bound added to raw measurement' },
      { nameAr: 'نسبة الإنذار الكاذب', nameEn: 'False Call Rate (FCR)', formula: 'FCR = False_Calls / Blank_Zones', noteAr: 'يضمن التأهيل توازن POD عالية دون FCR مبالغ فيه', noteEn: 'PDI trials cap excessive false calls alongside minimum POD' },
    ],
    practicalSkillsChecklist: [
      { id: 'adv3-trp', skillAr: 'إعداد إجراء PAUT TRL لوصلة غير متماثلة DMW وتوثيق متغيرات Table T-421', skillEn: 'Author & qualify TRL PAUT procedure for austenitic DMW welds', codeStandard: 'ASME Sec V Art. 14', importance: 'mandatory' },
      { id: 'adv3-pdi', skillAr: 'قيادة اختبار تأهيل محجوب المعالم (Blind PDI) لـ 3 مرشحين وإصدار مصفوفة POD وإنذار كاذب', skillEn: 'Conduct blind PDI trials and compute operator POD & false-call scores', codeStandard: 'MIL-HDBK-1823A', importance: 'mandatory' },
      { id: 'adv3-eca', skillAr: 'تحويل بيانات TOFD/TFM إلى حزمة قبول هندسي بدل التصوير الإشعاعي', skillEn: 'Compile complete RT replacement engineering case under Code Case 2235', codeStandard: 'ASME Case 2235', importance: 'mandatory' },
    ],
    referenceTextbooks: [
      { title: 'MIL-HDBK-1823A: Nondestructive Evaluation System Reliability Assessment (POD)', author: 'US DoD', standardOrPublisher: 'Department of Defense' },
      { title: 'BS 7910: Guide to Methods for Assessing the Acceptability of Flaws in Metallic Structures', author: 'BSI', standardOrPublisher: 'British Standards' },
    ],
  },
];
