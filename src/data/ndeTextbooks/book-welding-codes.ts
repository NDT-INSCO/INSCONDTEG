import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-welding-codes',
    discipline: 'WELDING_CODES',
    colorTheme: {
      primary: 'text-orange-400',
      gradient: 'from-[#331408] via-[#54210d] to-[#240c04]',
      border: 'border-orange-500/40',
      badgeBg: 'bg-orange-500/20',
      badgeText: 'text-orange-300',
      accent: 'border-orange-400'
    },
    titleAr: 'المرجع الأكاديمي في تفتيش اللحام ومعايير القبول الهندسية (Welding Quality & Codes)',
    titleEn: 'Academic Textbook of Welding Quality & International Acceptance Codes',
    subtitleAr: 'عمليات اللحام، عيوب الصهر والتشكيل، ومعايير القبول والرفض وفق ASME Sec VIII و ASME B31.3 و AWS D1.1',
    subtitleEn: 'Fusion Welding Processes, Defect Morphologies, & Code Acceptance under ASME & AWS',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 10,
    applicableStandards: ['ASME Sec VIII Div 1 UW-51', 'ASME B31.3 Table 341.3.2', 'AWS D1.1 Clause 6', 'ASME Sec IX', 'API 579-1/ASME FFS-1'],
    coverSummaryAr: 'دراسة متعمقة لعمليات اللحام الصهري SMAW و GTAW و GMAW و SAW، تصنيف العيوب المستوية الحادة والحجمية، معايير الرفض والقبول في أوعية الضغط وشبكات الأنابيب والمنشآت الإنشائية، وإدارة وثائق WPS/PQR وتقارير NCR.',
    coverSummaryEn: 'Comprehensive engineering coverage of fusion welding, defect mechanics, code acceptance thresholds under ASME Section VIII, B31.3, and AWS D1.1, WPS/PQR qualification, and NCR governance.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: عمليات اللحام بالقوس الكهربائي',
        chapterTitleEn: 'Chapter 1: Arc Welding Processes & Mechanics',
        pageTitleAr: 'ميكانيكا الصهر والغازات الحامية في عمليات SMAW و GTAW و GMAW و SAW',
        pageTitleEn: 'Fusion Metallurgy & Shielding Mechanisms (SMAW, GTAW, GMAW, SAW)',
        learningObjectivesAr: [
          'المقارنة بين عمليات اللحام بالقوس الكهربائي الرئيسية (SMAW, GTAW, GMAW, SAW) من حيث الحماية والإنتاجية.',
          'شرح أثر مدخلات الحرارة (Heat Input) وغاز الحماية على جودة المعدن المنصهر وHAZ.',
          'ربط كل عملية لحام بأنواع العيوب الأكثر شيوعاً المرتبطة بها.'
        ],
        learningObjectivesEn: [
          'Compare SMAW, GTAW, GMAW, and SAW by shielding mechanism, deposition rate, and typical uses.',
          'Explain how heat input and shielding gas govern weld-pool stability and HAZ properties.',
          'Associate characteristic discontinuity risks with each arc welding process.'
        ],
        contentAr: `تعتبر جودة وصلات اللحام حجر الزاوية في سلامة المنشآت الصناعية وأوعية الضغط. ترتبط كل عملية لحام بأنماط محددة من العيوب الهندسية:

1. اللحام بالقوس المعدني المحجب (SMAW / Stick):
   - استخدام إلكترود مستهلك مغطى ببودرة الفلكس (Flux) التي تنتج غازات حامية وخبثاً سائلاً يطفو فوق حوض المنصهر.
   - العيوب الشائعة: احتباس الخبث (Slag Inclusions)، الشروخ الهيدروجينية المتأخرة، ونقص الاختراق عند الجذر.
2. اللحام بقوس غاز التنجستن (GTAW / TIG):
   - استخدام قطب تنجستن غير مستهلك مع غاز خامل نقي (أرجون). يوفر أعلى درجات النقاء في باص الجذر (Root Pass).
   - العيوب الشائعة: شوائب التنجستن (Tungsten Inclusions) الناتجة عن ملامسة القطب لحوض المنصهر، والمسامية الناتجة عن تشتت الغاز الحامي بفعل التيارات الهوائية.
3. اللحام بقوس معدني محمي بالغاز (GMAW / MIG-MAG):
   - تغذية مستمرة لسلك مصمت مع غاز حامٍ.
   - العيوب الشائعة: نقص الانصهار الجانبي (Lack of Side-Wall Fusion) عند استخدام نمط النقل بالدائرة القصيرة (Short-Circuiting).
4. اللحام بالقوس المغمور (SAW):
   - القوس مدفون بالكامل تحت طبقة كثيفة من الفلكس الحبيبي، مما يوفر معدلات ترسيب هائلة في اللحامات الطولية والدائرية للأوعية الضخمة.`,
        contentEn: `Weld joint integrity governs pressure equipment and structural safety. Each arc welding process features unique flaw predisposition:

1. Shielded Metal Arc Welding (SMAW):
   - Flux-coated consumable electrode generates shielding gas and protective liquid slag.
   - Typical Discontinuities: Slag entrapment, hydrogen-induced cracking, incomplete root penetration.
2. Gas Tungsten Arc Welding (GTAW / TIG):
   - Non-consumable tungsten electrode under inert argon shield; standard benchmark for high-integrity root runs.
   - Typical Discontinuities: Tungsten inclusions from tip touch, gas porosity due to ambient draft disruption.
3. Gas Metal Arc Welding (GMAW):
   - Continuous solid wire feed with active/inert gas shielding.
   - Typical Discontinuities: Cold lap / lack of sidewall fusion under short-circuit transfer mode.
4. Submerged Arc Welding (SAW):
   - Arc completely submerged beneath granular mineral flux, delivering high deposition for heavy vessel seams.`,
        keyPointsAr: [
          'شوائب التنجستن تقتصر حصرياً على عملية لحام GTAW وتظهر في أفلام الأشعة كنقاط بيضاء شديدة البياض لكثافة التنجستن العالية.',
          'اللحام بطريقة GMAW بنمط الدائرة القصيرة يتطلب حرصاً فائقاً لتفادي نقص الانصهار الجانبي البارد (Cold Lap).'
        ],
        keyPointsEn: [
          'Tungsten inclusions are exclusive to GTAW, appearing as bright white spots on radiographs due to high atomic density.',
          'Short-circuit GMAW requires meticulous heat-input control to eliminate cold lap lack of fusion.'
        ]
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: مورفولوجيا وتصنيف عيوب اللحام',
        chapterTitleEn: 'Chapter 2: Welding Discontinuity Classification',
        pageTitleAr: 'العيوب المستوية الحادة مقابل العيوب الحجمية المستديرة',
        pageTitleEn: 'Planar Sharp Flaws vs Volumetric Rounded Discontinuities',
        learningObjectivesAr: [
          'تصنيف عيوب اللحام إلى مستوية حادة (شروخ، عدم انصهار، نقص تغلغل) وحجمية مدورة (مسامية، خبث).',
          'توضيح لماذا تتعامل الكودات بصرامة أكبر مع العيوب المستوية مقارنة بالعيوب المدورة.',
          'ربط موقع العيب واتجاهه بأفضل طريقة NDT للكشف وتحديد المقاسات.'
        ],
        learningObjectivesEn: [
          'Classify welding discontinuities into sharp planar flaws vs. rounded volumetric flaws.',
          'Explain why codes impose stricter acceptance limits on planar discontinuities.',
          'Map flaw morphology and orientation to optimal inspection methods.'
        ],
        contentAr: `يصنف مهندسو الفحص غير الإتلافي عيوب اللحام إلى فئتين رئيسيتين وفق درجة خطورتها الميكانيكية:

1. العيوب المستوية (Planar Discontinuities):
   - تمتاز بوجود نهايات حادة جداً تعمل كمكثفات إجهاد موضعية بالغة الخطورة (Stress Concentrators).
   - تشمل: الشقوق (Cracks)، نقص الانصهار (Lack of Fusion - LOF)، ونقص الاختراق (Lack of Penetration - LOP).
   - المعاملة الهندسية: ترفض رفضاً قاطعاً ومطلقاً بدون تساهل في كافة كودات أوعية الضغط وشبكات الأنابيب والمنشآت.
2. العيوب الحجمية (Volumetric Discontinuities):
   - تمتاز بوجود أبعاد ثلاثية وحواف دائرية غير حادة تؤدي إلى توزيع منتظم للإجهادات.
   - تشمل: المسامية الغازية الكروية (Porosity)، المسامية الدودية (Piping Porosity)، وخبث اللحام (Slag Inclusions).
   - المعاملة الهندسية: يُسمح بنسب وأطوال محددة منها طبقاً لجداول ومعايير الأكواد، لأنها لا تشكل خطراً انكسارياً داهماً ما لم تتكتل أو تتصل بالسطح.`,
        contentEn: `NDT engineering categorizes weld discontinuities into two fundamental geometric classes:

1. Planar Discontinuities:
   - Feature sharp notch-like extremities inducing intense localized stress concentrations (K_t).
   - Encompasses: Cracks, Lack of Fusion (LOF), Incomplete Penetration (LOP).
   - Regulatory Posture: Non-negotiably rejectable under zero-tolerance criteria across all pressure and structural codes.
2. Volumetric Discontinuities:
   - Feature rounded three-dimensional contours dissipating localized stresses.
   - Encompasses: Gas porosity, piping/wormhole porosity, slag inclusions.
   - Regulatory Posture: Tolerated within prescribed dimensional and cumulative cluster thresholds outlined in code charts.`,
        keyPointsAr: [
          'العيوب المستوية الحادة ترفض بشكل قاطع في كافة الكودات الهندسية نظراً لقدرتها على بدء الانهيار الانكساري الهش.',
          'العيوب الحجمية المستديرة كالخبث والمسامية تخضع لمعايير قبول وتسامح محددة تعتمد على سماكة جدار الوصلة.'
        ],
        keyPointsEn: [
          'Sharp planar flaws are uniformly rejected under all codes due to brittle fracture initiation propensity.',
          'Rounded volumetric flaws are evaluated against allowable dimensional limits proportional to weld thickness.'
        ]
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: معايير قبول أوعية الضغط ASME Section VIII',
        chapterTitleEn: 'Chapter 3: ASME Section VIII Div 1 Acceptance Criteria',
        pageTitleAr: 'اشتراطات الفحص الإشعاعي والموجي وفق الفقرات UW-51 و UW-52',
        pageTitleEn: 'Full Radiography (UW-51) vs Spot Radiography (UW-52) Mandates',
        learningObjectivesAr: [
          'المقارنة بين متطلبات التصوير الإشعاعي الكامل (UW-51) والعيني (UW-52) في ASME Section VIII Div 1.',
          'تطبيق حدود القبول الخاصة بالشوائب المستطيلة والمدورة تبعاً لسماكة الوصلة.',
          'توضيح قواعد إعادة الفحص الإضافي (Progressive Tracing) عند فشل وصلة ضمن الفحص العيني.'
        ],
        learningObjectivesEn: [
          'Compare full radiography (UW-51) and spot radiography (UW-52) mandates in ASME Sec VIII Div 1.',
          'Apply elongated-slag and rounded-indication limits relative to weld thickness.',
          'Explain progressive re-examination rules when a spot radiograph fails acceptance.'
        ],
        contentAr: `يحدد كود الجمعية الأمريكية للمهندسين الميكانيكيين ASME Section VIII Div 1 قواعد صارمة لتفتيش لحامات أوعية الضغط:

1. الفحص الإشعاعي الكامل (Full Radiography - UW-51):
   - شروط الرفض المطلق: أي شرخ (Crack)، أو نقص انصهار (LOF)، أو نقص اختراق (LOP) بغض النظر عن طوله.
   - الخبث المتطاول والدلالات الخطية:
     - أقصى طول مسموح للدلالة الفردية: 6.0 ملم للسماكات $t \le 19$ ملم (3/4 in).
     - للسماكات بين 19 و 57 ملم: أقصى طول مسموح هو ثلث السماكة ($t / 3$).
     - للسماكات الأكبر من 57 ملم: الحد الأقصى المطلق هو 19.0 ملم.
     - شرط التجميع: يجب ألا يتجاوز مجموع أطوال الدلالات طول السماكة $t$ في أي مدى بطول $12t$، إلا إذا فصلت بينها مسافة تفوق $6L$.
2. الفحص الإشعاعي الموضعي (Spot Examination - UW-52):
   - يطبق على الأوعية التي صممت بكفاءة وصلة أقل ($E = 0.85$).
   - يُسمح فيه بنقص اختراق طفيف لا يتجاوز 19 ملم في كل 150 ملم من اللحام.`,
        contentEn: `ASME Boiler & Pressure Vessel Code Section VIII Division 1 establishes mandatory criteria:

1. Full Radiographic Examination (UW-51):
   - Absolute Rejection: Any crack, lack of fusion, or incomplete penetration regardless of length.
   - Elongated Indications (Slag Lines):
     - Maximum length = 6.0 mm (1/4 in) for t <= 19 mm (3/4 in).
     - Maximum length = t / 3 for 19 mm < t <= 57 mm (2-1/4 in).
     - Maximum length = 19.0 mm (3/4 in) for t > 57 mm.
     - Cumulative rule: Total aggregate length of aligned indications must not exceed weld thickness t in any 12t length.
2. Spot Radiographic Examination (UW-52):
   - Permissible for vessels designed with joint efficiency E = 0.85, granting measured allowances for minor weld root discontinuities.`,
        formula: {
          latex: 'L_{max} = \\min\\left(19\\text{ mm}, \\max\\left(6\\text{ mm}, \\frac{t}{3}\\right)\\right)',
          descriptionAr: 'معادلة حساب الحد الأقصى المسموح لخَبث اللحام المتطاول وفق كود ASME Sec VIII UW-51',
          descriptionEn: 'ASME Sec VIII UW-51 formula for maximum allowable elongated slag inclusion length'
        },
        keyPointsAr: [
          'طبقاً لـ UW-51، يُمنع منعاً باتاً قبول أي نقص انصهار أو نقص اختراق في اللحام المفحوص بالأشعة الكاملة.',
          'الحد الأقصى للخبث المتطاول في الألواح التي تقل سماكتها عن 19 ملم هو 6 ملم فقط.'
        ],
        keyPointsEn: [
          'UW-51 completely prohibits lack of fusion and incomplete penetration under full radiography.',
          'Maximum allowable slag length for plate thickness <= 19 mm is strictly 6 mm.'
        ],
        experimentId: 'exp-welding-flaw-evaluator',
        experimentFocus: 'asme_viii'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: معايير قبول شبكات الأنابيب ASME B31.3',
        chapterTitleEn: 'Chapter 4: Process Piping ASME B31.3 Criteria',
        pageTitleAr: 'تصنيف خدمات الموائع: الخدمة العادية مقابل الدورية الشديدة والموائع السامة',
        pageTitleEn: 'Normal Fluid Service vs Severe Cyclic Conditions & Category M Fluid',
        learningObjectivesAr: [
          'التمييز بين فئات الخدمة في ASME B31.3 (Normal وSevere Cyclic وCategory M).',
          'مقارنة حدود القبول البصرية والإشعاعية والحد الأدنى لنسبة الفحص بين الفئات الثلاث.',
          'التحقق من تطابق فئة الخدمة المعلنة في تصميم المشروع مع خطة التفتيش المعتمدة.'
        ],
        learningObjectivesEn: [
          'Distinguish Normal, Severe Cyclic, and Category M fluid services under ASME B31.3.',
          'Compare visual/radiographic acceptance limits and examination coverage across service classes.',
          'Verify project design service classification aligns with inspection planning.'
        ],
        contentAr: `يصنف كود أنابيب المعالجة البتروكيماوية ASME B31.3 معايير قبول العيوب بناءً على خطورة المائع المنقول والظروف التشغيلية (الجدول 341.3.2):

1. خدمة الموائع العادية (Normal Fluid Service):
   - الشروخ ونقص الانصهار: مرفوضة قطعياً.
   - نقص اختراق الجذر (Incomplete Penetration): يُسمح بعمق لا يتجاوز 1 ملم أو $0.2 t$ وبطول إجمالي لا يتجاوز 38 ملم في كل 150 ملم من اللحام.
   - الخبث المتطاول: يُسمح بطول فردي لا يتجاوز $2t / 3$ وبحد أقصى لا يتعدى 3 ملم في الأنابيب الرقيقة.
2. ظروف الخدمة الدورية الشديدة (Severe Cyclic Conditions):
   - تنطبق على الخطوط المعرضة لإجهادات اهتزاز وتعب حراري متكرر.
   - ترفض كافة العيوب المستوية (صفر تسامح مع نقص الاختراق ونقص الانصهار) مع اشتراطات صارمة لنعومة باص الوجه وخلوه من أي تقويض (Undercut).
3. خدمة الموائع السامة القاتلة (Category M Fluid Service):
   - متطلبات مماثلة للخدمة الدورية الشديدة لحماية الكادر البشري والبيئة من أي تسريب غازي قاتل.`,
        contentEn: `ASME B31.3 Process Piping establishes acceptance criteria tailored to operating fluid hazard severity (Table 341.3.2):

1. Normal Fluid Service:
   - Cracks & Lack of Fusion: Zero tolerance (Rejectable).
   - Incomplete Penetration: Tolerated up to depth <= 1 mm (or 0.2t) with cumulative length <= 38 mm in any 150 mm of weld.
   - Slag Inclusions: Individual length <= 2t / 3 (max 3 mm).
2. Severe Cyclic Conditions:
   - High fatigue vibration and cyclic thermal shock environments.
   - Zero tolerance for any planar flaw (incomplete penetration and lack of fusion completely prohibited), along with zero undercut depth tolerance.
3. Category M Fluid Service (Lethal Toxic Fluids):
   - Enforces severe cyclic integrity to eliminate catastrophic environmental exposure.`,
        experimentId: 'exp-welding-flaw-evaluator',
        experimentFocus: 'b31_3'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: كود اللحام الإنشائي الأمريكي AWS D1.1',
        chapterTitleEn: 'Chapter 5: AWS D1.1 Structural Welding Standards',
        pageTitleAr: 'معايير الوصلات الإنشائية المحملة استاتيكياً مقابل المحملة ديناميكياً',
        pageTitleEn: 'Statically Loaded vs Cyclically Loaded Nontubular Connections',
        learningObjectivesAr: [
          'التمييز بين الوصلات المحملة استاتيكياً والوصلات المحملة دورياً في AWS D1.1.',
          'تفسير جداول القبول للمسامية، الحز، والعيوب الداخلية في الوصلات غير الأنبوبية.',
          'فهم مبدأ عامل التقييم (dB Rating) في فحص UT وفق AWS D1.1.'
        ],
        learningObjectivesEn: [
          'Distinguish statically loaded vs. cyclically loaded nontubular connections in AWS D1.1.',
          'Apply acceptance thresholds for undercut, porosity, and internal discontinuities.',
          'Explain the AWS D1.1 ultrasonic attenuation/dB rating classification method.'
        ],
        contentAr: `يغطي كود جمعية اللحام الأمريكية AWS D1.1 المنشآت والجسور والمنصات البحرية الفولاذية (الباب السادس - التفتيش):

1. الوصلات غير الأنبوبية المحملة استاتيكياً (Statically Loaded):
   - الشروخ: ممنوعة رفضاً قاطعاً في أي جزء من اللحام.
   - نقص الانصهار: مرفوض تماماً بين باصات اللحام أو مع المعدن الأساسي.
   - التقويض (Undercut): يُسمح بعمق لا يتجاوز 1.0 ملم لألواح الصلب بسماكة تقل عن 25 ملم، وبحد أقصى 2.0 ملم لأطوال لا تتجاوز 50 ملم في كل 300 ملم لحام.
   - المسامية: يُسمح بالمسامية المنعزلة التي لا تتجاوز 2.5 ملم في كل 25 ملم طولي من الوصلة.
2. الوصلات المحملة ديناميكياً ودورياً (Cyclically Loaded):
   - لا يُسمح بأي تقويض يتجاوز عمقه 0.25 ملم في اللحامات المتعامدة مع اتجاه إجهادات الشد الرئيسية لتفادي نمو شروخ التعب الميكانيكي (Fatigue Crack Growth).`,
        contentEn: `AWS D1.1 Structural Welding Code Steel (Clause 6 - Inspection Criteria):

1. Statically Loaded Nontubular Connections:
   - Cracks: Zero tolerance (Rejectable).
   - Lack of Fusion: Thorough fusion required between weld passes and adjacent base metal.
   - Undercut: Permissible up to 1.0 mm depth for base metal < 25 mm thickness, and up to 2.0 mm for cumulative length not exceeding 50 mm in any 300 mm segment.
   - Porosity: Visible piping porosity limited to one <= 2.5 mm indication in each 25 mm of weld length.
2. Cyclically Loaded Nontubular Connections:
   - Undercut perpendicular to primary tensile stresses is capped at an ultra-stringent 0.25 mm (0.01 in) to arrest cyclic fatigue initiation.`,
        keyPointsAr: [
          'يفرض كود AWS D1.1 حدوداً صارمة جداً على عمق التقويض (Undercut) في المنشآت المعرضة لأحمال دورية ديناميكية لمنع شروخ التعب.',
          'الاندماج الكامل (Complete Fusion) بين باصات اللحام والمعدن الأساسي شرط ملزم في كافة الوصلات الإنشائية.'
        ],
        keyPointsEn: [
          'AWS D1.1 restricts undercut depth to 0.25 mm in cyclically loaded tensile joints to arrest fatigue propagation.',
          'Complete fusion across all weld runs and parent bevels is mandatory without exception.'
        ],
        experimentId: 'exp-welding-flaw-evaluator',
        experimentFocus: 'aws_d1_1'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: مواصفات وتأهيل إجراءات اللحام',
        chapterTitleEn: 'Chapter 6: WPS, PQR, & Welder Performance (WPQ)',
        pageTitleAr: 'مواصفة إجراء اللحام (WPS) وسجل التأهيل (PQR) والمتغيرات الجوهرية',
        pageTitleEn: 'Essential vs Non-Essential Variables, PQR Mechanical Testing, & WPQ',
        learningObjectivesAr: [
          'شرح العلاقة القانونية والهندسية بين WPS وPQR وWPQ في منظومة تأهيل اللحام (ASME Sec IX).',
          'التمييز بين المتغيرات الأساسية (Essential) وغير الأساسية (Non-Essential) والتكميلية (Supplementary).',
          'تحديد الاختبارات الميكانيكية اللازمة لتأهيل سجل PQR ونطاق صلاحية اللحّام (WPQ).'
        ],
        learningObjectivesEn: [
          'Explain the interplay among WPS, PQR, and WPQ under ASME Section IX.',
          'Distinguish essential, supplementary essential, and non-essential welding variables.',
          'Identify required mechanical tests for PQR qualification and WPQ continuity limits.'
        ],
        contentAr: `يشكل نظام الجودة المعتمد وفق ASME Section IX الثلاثية الهندسية لإدارة اللحام:

1. مواصفة إجراء اللحام (Welding Procedure Specification - WPS):
   - وثيقة معتمدة وموجهة لورشة التصنيع تحدد نطاقات التشغيل لكل متغير: نوع السلك، القطر، نوع الغاز ومعدل التدفق، التيار (Amps)، الجهد (Volts)، وسرعة الترسيب.
2. سجل تأهيل الإجراء (Procedure Qualification Record - PQR):
   - سجل البيانات الحقيقية المسجلة أثناء لحام عينة الاختبار المعملية، ويتضمن نتائج الاختبارات الميكانيكية الإلزامية:
     - اختبارات الشد (Tensile Tests): يجب ألا تقل مقاومة الشد عن الحد الأدنى المحدد للمعدن الأساسي.
     - اختبارات الثني (Guided Bend Tests): ثني جانبي (Side Bend) أو جذري/وجهي للتحقق من سلامة اللحام وخلوه من الشقوق والانفصال.
     - اختبار الصدم (Charpy V-Notch): لقياس متانة الكسر في درجات الحرارة المنخفضة.
3. المتغيرات الجوهرية (Essential Variables):
   - أي تغيير في متغير جوهري (مثل نوع المعدن الأساسي P-Number، نوع الإلكترود F-Number، أو حذف المعالجة الحرارية PWHT) يبطل الـ WPS ويلزم إعادة اختبار PQR جديد.`,
        contentEn: `ASME Section IX governs the welding documentation framework:

1. Welding Procedure Specification (WPS):
   - Shop-floor operational document defining permitted operational ranges: filler wire, shielding gas composition, current, voltage, travel speed, and heat input limits.
2. Procedure Qualification Record (PQR):
   - Verified archival record of actual weld coupon parameters and destructive laboratory test results:
     - Transverse Tensile Testing: Ultimate strength must equal or exceed minimum specified base metal UTS.
     - Guided Bend Testing: Verifies ductility and fusion integrity without surface tears > 3 mm.
     - Charpy V-Notch Impact Toughness: Mandatory for low-temperature/pressure applications.
3. Essential Variables:
   - Changes in essential variables (e.g. Base metal P-Number, filler F-Number, preheat reduction > 55°C, or omission of PWHT) mandate re-qualification of a new PQR.`,
        keyPointsAr: [
          'وثيقة WPS تحدد النطاقات التشغيلية المسموحة للحام، بينما وثيقة PQR تسجل القيم الفعلية ونتائج الاختبارات التدميرية المعملية.',
          'أي تعديل في المتغيرات الجوهرية (Essential Variables) يُلزم قانونياً بإعادة تأهيل اختبار PQR جديد واعتماده.'
        ],
        keyPointsEn: [
          'A WPS defines allowable operational ranges, whereas a PQR documents actual values and destructive lab coupon results.',
          'Any deviation beyond essential variable limits legally invalidates the procedure, requiring a fresh PQR.'
        ],
        experimentId: 'exp-welding-heat-wps',
        experimentFocus: 'wps_pqr_scope'
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: تقارير عدم المطابقة وإصلاح اللحام',
        chapterTitleEn: 'Chapter 7: Non-Conformance Reports & Weld Repairs',
        pageTitleAr: 'إدارة تقارير عدم المطابقة (NCR)، هندسة الإصلاح، والتقييم للخدمة (FFS)',
        pageTitleEn: 'NCR Governance, Excavation Protocols, Re-Inspection, & API 579 FFS',
        learningObjectivesAr: [
          'إدارة تقرير عدم المطابقة (NCR) منذ رصد العيب وحتى تحليل السبب الجذري وإصدار خطة الإصلاح.',
          'وصف ضوابط الحفر والإزالة والتسخين المسبق وإعادة الفحص بعد إصلاح اللحام (المحدود بعدد المحاولات).',
          'تحديد متى يمكن اللجوء إلى تقييم API 579 FFS بدلاً من الإصلاح الميكانيكي.'
        ],
        learningObjectivesEn: [
          'Manage Non-Conformance Reports (NCRs) from flaw identification through root-cause and closure.',
          'Specify excavation, re-weld, preheat, and re-inspection controls for weld repairs.',
          'Recognize when engineering assessment via API 579 FFS is appropriate.'
        ],
        contentAr: `تبدأ معالجة عدم المطابقة بتحديد الجزء المتأثر، وإيقاف انتقاله إلى المرحلة التالية، وتسجيل الدليل والمرجع التعاقدي. يحدد الإجراء المعتمد طريقة إزالة العيب، والتحقق من اكتمال الإزالة، ومتطلبات إعادة اللحام والفحص. أما قبول العيب المتبقي أو إعادة تقييمه للصلاحية للخدمة فهو قرار هندسي منفصل لا يُستنتج من نجاح الإصلاح وحده.`,
        contentEn: `Nonconformance control starts by identifying the affected item, preventing unintended progression, and recording objective evidence against the governing requirement. The approved procedure defines excavation, verification of complete removal, repair welding and re-examination. Acceptance of a remaining flaw or a Fitness-for-Service disposition is a separate engineering decision; it is not implied by successful repair alone.`,
        relatedReferences: [{ bookId: 'book-api-integrity', pageNumber: 5, labelAr: 'مرجع التقييم الكمي للصلاحية للخدمة', labelEn: 'Quantitative Fitness-for-Service reference' }],
        keyPointsAr: [
          'طريقة الفحص بعد إزالة العيب ونطاقه يحددهما إجراء الإصلاح والكود ومواصفة المالك.',
          'إغلاق NCR يتطلب أدلة موضوعية واعتماد الجهات المحددة في خطة الجودة، وليس نتيجة فحص منفردة فقط.'
        ],
        keyPointsEn: [
          'Post-excavation method and extent are set by the repair procedure, code and owner specification.',
          'NCR closure requires objective evidence and approvals defined in the quality plan, not a single examination result alone.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار التحقق والتقييم المعياري',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في تفتيش اللحام ومعايير القبول الهندسية',
        pageTitleEn: 'Welding Quality & Codes Review Exam',
        learningObjectivesAr: [
          'تقييم الإلمام الشامل بعمليات اللحام، تصنيف العيوب، ومقارنة أكواد ASME VIII وB31.3 وAWS D1.1.',
          'تحليل حالات مراجعة WPS/PQR وقرارات القبول والرفض للوصلات الملحومة.',
          'تحديد الأكواد أو البنود التي تستلزم دراسة تطبيقية أعمق.'
        ],
        learningObjectivesEn: [
          'Assess mastery of welding processes, flaw classes, and ASME VIII, B31.3, and AWS D1.1 rules.',
          'Analyze WPS/PQR review scenarios and code-based disposition problems.',
          'Identify specific code clauses requiring deeper practical study.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لتفتيش اللحام ومعايير القبول الدولية ومصفوفة الكودات:
1. مصفوفة المقارنة المعيارية للعيوب الخطية/المستوية (صفيحة t = 18 mm):
   - ASME VIII Div 1 UW-51 (أوعية الضغط): أي شَقّ أو LOF أو LOP مرفوض؛ الخبث الممدود <= 6.0 mm (و t/3 لـ 19–57 mm، وبحد أقصى 19 mm).
   - ASME B31.3 Table 341.3.2 (أنابيب العمليات): الخدمة العادية تسمح بـ LOP محلي <= 1 mm عمقاً (أو 0.2t) بطول <= 38 mm في 150 mm، بينما الخدمة الدورية الشديدة و Category M ترفض LOP/LOF والتحزّز الحافي كلياً.
   - API 1104 (خطوط الأنابيب): يُسمح بنقص اختراق فردي <= 25 mm في الجذر وفق شروط الصلاحية، مع رفض الشقوق والخبث المتصل.
   - AWS D1.1 Clause 6 (الإنشاءات الفولاذية): التحزّز الحافي <= 1 mm للأحمال الإستاتيكية (و <= 0.25 mm للديناميكية المتعامدة مع الشد).
2. مثال حسابي محلول للدخل الحراري ومعدل السماح بالكود:
   - لحام SMAW بتيار I = 135 A، وجهد V = 24 V، وسرعة انتقال v = 160 mm/min:
     Heat Input = (V × I × 60) / (1000 × v) = (24 × 135 × 60) / (160,000) = 1.215 kJ/mm (يراجع مع حد ASME Sec IX PQR عند تأهيل الصدم Charpy).
3. أبرز 3 أخطاء ميدانية:
   - تطبيق معايير الخدمة العادية B31.3 على خطوط الفئة الخطرة Category M أو الدورية الشديدة.
   - المباشرة بإصلاح اللحام بعد حفر العيب دون إجراء PT/MT لحفرة الحفر للتحقق من إزالة جذور الشَقّ.
   - الخلط بين تأهيل الإجراء PQR (متغير P-Number/PWHT) وتأهيل اللحام الفردي WPQ.`,
        contentEn: `Engineering Capstone Synthesis for Welding Quality & Acceptance Codes:
1. Cross-Code Acceptance Comparison Matrix (for 18 mm weld):
   - ASME Sec VIII Div 1 UW-51: Zero cracks/LOF/LOP; elongated slag <= 6.0 mm (t/3 for 19-57 mm, max 19 mm).
   - ASME B31.3 Table 341.3.2: Normal Service permits minor root LOP <= 1 mm (or 0.2t) up to 38 mm in 150 mm; Severe Cyclic & Category M enforce zero LOP/LOF and zero undercut.
   - API 1104 (Pipelines): Individual IP <= 25 mm governed by length/aggregate charts; AWS D1.1 Clause 6 limits cyclic tensile undercut to <= 0.25 mm.
2. Worked Numerical Calculation (Arc Welding Heat Input per ASME Sec IX):
   - SMAW pass at I = 135 A, V = 24 V, travel speed v = 160 mm/min:
     Heat Input = (24 * 135 * 60) / (1000 * 160) = 1.215 kJ/mm (must stay within supplementary essential variable ceiling for Charpy impact-tested PQR).
3. Top 3 Field Pitfalls:
   - Applying B31.3 Normal Fluid acceptance charts to Category M toxic or Severe Cyclic piping welds.
   - Re-welding an excavated NCR groove without first proving 100% crack-tip removal by PT or MT.
   - Confusing Procedure Qualification (PQR) essential variables with Welder Performance (WPQ) continuity logs.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: قارن دائماً بين تشدد ASME VIII/B31.3 Severe Cyclic ومرونة B31.3 Normal / API 1104 في نقص التغلغل الجذري.',
          'مراقبة المتغيرات الجوهرية للـ WPS ومطابقة الدخل الحراري تحمي الوصلة من انخفاض متانة الصدم.'
        ],
        keyPointsEn: [
          'Exam contrast: UW-51 & B31.3 Severe Cyclic enforce zero LOP/LOF tolerance, whereas Normal Service & API 1104 grant quantified LOP limits.',
          'Always verify excavation PT/MT clearance before depositing NCR weld repairs.'
        ],
        quizQuestion: {
          questionAr: 'وفقاً لاشتراطات كود ASME Section VIII Div 1 UW-51 للفحص الإشعاعي الكامل، ما هو الحد الأقصى المسموح لخَبث اللحام المتطاول (Elongated Slag) في صفيحة فولاذية بسماكة 15 ملم؟',
          questionEn: 'According to ASME Section VIII Div 1 UW-51 under full radiography, what is the maximum allowable individual elongated slag inclusion length in a 15 mm thick steel plate?',
          optionsAr: [
            '6.0 ملم (1/4 in)',
            '15.0 ملم (كامل السماكة)',
            'صفر (مرفوض قطعياً)',
            '50.0 ملم'
          ],
          optionsEn: [
            '6.0 mm (1/4 in)',
            '15.0 mm (Equal to full thickness)',
            'Zero tolerance (Strictly rejectable)',
            '50.0 mm'
          ],
          correctIndex: 0,
          explanationAr: 'ينص كود ASME Section VIII UW-51 على أن الحد الأقصى المسموح للدلالة الخطية الفردية (كالخبث المتطاول) لأي سماكة تقل عن أو تساوي 19 ملم هو 6.0 ملم (1/4 in).',
          explanationEn: 'Under ASME Section VIII UW-51, the maximum allowable individual elongated indication length for weld thickness t <= 19 mm (3/4 in) is strictly 6.0 mm (1/4 in).'
        }
      }
    ]
  };

export default textbook;
