import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-ut',
    discipline: 'UT',
    colorTheme: {
      primary: 'text-sky-400',
      gradient: 'from-[#0a1f44] via-[#0d2a5e] to-[#06122b]',
      border: 'border-sky-500/40',
      badgeBg: 'bg-sky-500/20',
      badgeText: 'text-sky-300',
      accent: 'border-sky-400'
    },
    titleAr: 'المرجع الأكاديمي في فحص الموجات فوق الصوتية (UT)',
    titleEn: 'Academic Textbook of Ultrasonic Testing (UT)',
    subtitleAr: 'الفيزياء الصوتية، محولات الطاقة، قانون سنيل، ومنحنيات المعايرة DAC وDGS',
    subtitleEn: 'Wave Acoustics, Transducers, Snell’s Law, and DAC/DGS Calibration',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 10,
    estimatedHours: 8,
    applicableStandards: ['ASME Sec V Art 4', 'ASME Sec VIII Div 1', 'AWS D1.1', 'ISO 17640', 'API 1104'],
    coverSummaryAr: 'دراسة هندسية متكاملة لفيزياء الموجات فوق الصوتية، ميكانيكا الموجات الطولية وموجات القص، تصميم محولات الطاقة الكهروضغطية، الفحص بالزاوية لوصلات اللحام، وتوليد شاشات A-Scan وB-Scan وC-Scan.',
    coverSummaryEn: 'Comprehensive engineering coverage of acoustic wave physics, shear and longitudinal modes, piezoelectric transducer design, angle beam weld testing, and A/B/C-Scan analysis.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: فيزياء الموجات فوق الصوتية',
        chapterTitleEn: 'Chapter 1: Acoustic Wave Physics',
        pageTitleAr: 'ميكانيكا انتشار الموجات وسرعة الصوت في المواد',
        pageTitleEn: 'Wave Propagation Mechanics & Acoustic Velocity',
        learningObjectivesAr: [
          'التمييز بين الموجات الطولية وموجات القص وموجات ريليه السطحية من حيث اتجاه الاهتزاز وسرعة الانتشار.',
          'حساب الطول الموجي λ من سرعة الصوت وتردد المحول وتقدير الحد النظري للكشف (≈ λ/2).',
          'تفسير المقاومة الصوتية النوعية (Z) ومعامل الانعكاس عند الفواصل المعدنية والهوائية ووظيفة سائل التلامس.'
        ],
        learningObjectivesEn: [
          'Distinguish longitudinal, shear, and Rayleigh surface waves by particle motion and propagation velocity.',
          'Calculate wavelength (λ = V/f) and relate it to theoretical flaw detectability (~λ/2).',
          'Explain acoustic impedance (Z), boundary reflection coefficients, and the purpose of couplant.'
        ],
        contentAr: `الموجات فوق الصوتية هي موجات ميكانيكية ذات ترددات تتجاوز حد السمع البشري (أعلى من 20 كيلوهرتز)، ويتراوح نطاق الفحص الصناعي المعتمد عادة بين 0.5 إلى 15 ميجاهرتز.
تنتشر الموجات في الأوساط الصلبة والسائلة والغازية عبر اهتزاز جسيمات المادة حول مواضع اتزانها دون انتقال دائم للمادة.
توجد أنماط رئيسية لانتشار الموجات:
1. الموجات الطولية (Longitudinal / Compression Waves): تهتز جزيئات الوسط في نفس اتجاه انتشار الموجة، وتنتشر في جميع حالات المادة (الصلبة والسائلة والغازية)، وتتميز بأعلى سرعة (حوالي 5920 m/s في الفولاذ الكربوني).
2. موجات القص المستعرضة (Transverse / Shear Waves): تهتز الجزيئات عمودياً على اتجاه الانتشار، وتنتشر في الأجسام الصلبة فقط لأن السوائل والغازات لا تتحمل قوى القص، وسرعتها تقارب نصف سرعة الموجة الطولية (حوالي 3240 m/s في الفولاذ).
3. موجات ريليه السطحية (Surface / Rayleigh Waves): تنتشر على سطح المادة الصلبة بعمق يعادل طولاً موجياً واحداً تقريباً وسرعتها نحو 90% من سرعة موجة القص.`,
        contentEn: `Ultrasonic testing utilizes mechanical vibrations above the human audible limit (>20 kHz), with industrial NDT typically operating between 0.5 MHz and 15 MHz.
Key wave modes include:
1. Longitudinal (Compression) Waves: Particle displacement occurs parallel to wave propagation direction. These propagate through solids, liquids, and gases at high velocity (~5920 m/s in carbon steel).
2. Shear (Transverse) Waves: Particle oscillation is perpendicular to propagation direction. Shear waves require shear modulus, existing only in solid materials at roughly half longitudinal velocity (~3240 m/s in steel).
3. Rayleigh Surface Waves: Confined within an elliptical orbit to a depth of roughly one wavelength along surfaces.`,
        keyPointsAr: [
          'التردد القياسي للفحص الهندسي: من 2 إلى 5 ميجاهرتز لمعظم تطبيقات الفولاذ.',
          'العلاقة الحاكمة بين السرعة والتردد والطول الموجي: V = f × λ.',
          'الحد الأدنى لحجم العيب القابل للكشف صوتياً هو نصف الطول الموجي (λ/2).'
        ],
        keyPointsEn: [
          'Standard testing frequency: 2 MHz to 5 MHz for standard structural steels.',
          'Governing wave equation: V = f * lambda.',
          'Theoretical flaw detectability threshold is approximately half the wavelength (lambda / 2).'
        ],
        formula: {
          latex: '\\lambda = \\frac{V}{f}',
          descriptionAr: 'حساب الطول الموجي λ بدلالة سرعة الصوت V وتردد المحول f',
          descriptionEn: 'Acoustic wavelength lambda calculation from velocity V and frequency f'
        },
        experimentId: 'exp-ut-snell-beam',
        experimentFocus: 'wave_modes'
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الأول: فيزياء الموجات فوق الصوتية',
        chapterTitleEn: 'Chapter 1: Acoustic Wave Physics',
        pageTitleAr: 'المقاومة الصوتية النوعية ومعاملات الانعكاس والانكسار',
        pageTitleEn: 'Acoustic Impedance & Boundary Reflection Coefficients',
        contentAr: `المقاومة الصوتية النوعية (Acoustic Impedance - Z) هي مقياس ممانعة جزيئات المادة لمرور الموجات الصوتية، وتساوي حاصل ضرب كثافة المادة (ρ) في سرعة الصوت فيها (V): Z = ρ × V.
عندما تصطدم الموجة بالحد الفاصل بين مادتين مختلفتين في المقاومة الصوتية، ينعكس جزء من الطاقة الصوتية ويعبر الجزء الآخر.
إذا كان الفرق في المقاومة الصوتية كبيراً جداً (مثل الحد الفاصل بين الفولاذ والهواء داخل شرخ)، ينعكس ما يقرب من 99.9% من طاقة الصوت، وهذا هو الأساس الفيزيائي لكشف الشروخ والعيوب بالموجات فوق الصوتية.
ولهذا السبب أيضاً نستخدم سائل التلامس (Couplant) كالزيت أو الجل المائي بين المحول وقطعة الاختبار لإزاحة الهواء المحبوس والسماح للصوت بالعبور.`,
        contentEn: `Acoustic Impedance (Z) measures a medium’s resistance to acoustic transmission: Z = density (rho) * velocity (V).
When sound encounters a boundary between media of differing impedances, energy splits into reflected and transmitted portions.
At a steel-air interface (such as a crack cavity), the acoustic mismatch causes virtually 99.9% reflection back to the transducer—the physical basis of flaw detection.
Couplant gel is mandatory to displace trapped air between probe and workpiece.`,
        keyPointsAr: [
          'المقاومة الصوتية للفولاذ الكربوني: حوالي 45.4 × 10⁶ kg/(m²·s).',
          'المقاومة الصوتية للهواء: حوالي 400 kg/(m²·s) فقط، مما يسبب انعكاساً شبه تام.',
          'وظيفة سائل التلامس هي المطابقة الصوتية وطرد الهواء لمنع الفقد الكامل للطاقة.'
        ],
        keyPointsEn: [
          'Carbon steel acoustic impedance: ~45.4 MRayls.',
          'Air acoustic impedance: only ~0.0004 MRayls, causing near-total reflection.',
          'Couplant gel eliminates air gaps to permit acoustic energy transmission.'
        ],
        formula: {
          latex: 'R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2, \\quad T = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}',
          descriptionAr: 'معامل الانعكاس الطاقي R ومعامل النفاذ T بين وسطين صوتيين',
          descriptionEn: 'Acoustic power reflection coefficient R and transmission coefficient T'
        },
        experimentId: 'exp-acoustic-impedance-reflection',
        experimentFocus: 'impedance_mismatch'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثاني: انكسار الصوت والفحص بزاوية',
        chapterTitleEn: 'Chapter 2: Angle Beam & Snell’s Law',
        pageTitleAr: 'قانون سنيل والزوايا الحرجة في فحص وصلات اللحام',
        pageTitleEn: 'Snell’s Law & Critical Angles in Weld Testing',
        learningObjectivesAr: [
          'تطبيق قانون سنيل لحساب زوايا الانكسار ومجال التغطية الصوتية داخل وصلات اللحام.',
          'تحديد الزاويتين الحرجتين الأولى والثانية لتوليد موجات القص الصافية وتفادي تداخل الأنماط.',
          'ربط زاوية الإسفين (Perspex) بسمك الوصلة الهندسية لاختيار المجس الأنسب.'
        ],
        learningObjectivesEn: [
          'Apply Snell’s law to calculate refracted angles and beam paths within weld joints.',
          'Determine the first and second critical angles to produce pure shear-wave propagation.',
          'Select an appropriate wedge angle relative to component thickness and joint geometry.'
        ],
        contentAr: `في فحص وصلات اللحام، تُستخدم مجسات الزاوية (Angle Probes) حيث يتم تثبيت البلورة على إسفين من البلكسيجلاس (Perspex Wedge) بزاوية ميل معينة.
عند انتقال الموجة الطولية من الإسفين (سرعة الصوت فيه 2700 m/s) إلى الفولاذ (سرعة موجة القص فيه 3240 m/s)، تنكسر الموجة طبقاً لقانون سنيل.
- الزاوية الحرجة الأولى (First Critical Angle ≈ 27.5°): عندها تنكسر الموجة الطولية بزاوية 90° وتتلاشى، ويتبقى في الفولاذ موجات القص فقط.
- الزاوية الحرجة الثانية (Second Critical Angle ≈ 57.5°): عندها تنكسر موجة القص بزاوية 90° وتتحول لموجة ريليه سطحية.
لذلك، يتم اختيار زوايا إسفين الفحص لوصلات اللحام بين الزاويتين الحرجتين (بين 28° و56°) لتوليد موجات قص نقية في الفولاذ بزوايا انكسار شائعة: 45° و60° و70°.`,
        contentEn: `Angle beam inspection mounts piezoelectric elements on Lucite wedges to introduce refracted sound at designated angles.
Snell’s Law governs acoustic refraction across the wedge-steel boundary.
- First Critical Angle (~27.5° incident): Refracted longitudinal wave reaches 90° and vanishes, leaving pure shear waves.
- Second Critical Angle (~57.5° incident): Shear wave reaches 90° and transforms into surface waves.
Selecting incident angles between 28° and 56° yields pure refracted shear waves in steel at industry-standard angles: 45°, 60°, and 70°.`,
        keyPointsAr: [
          'الزوايا القياسية المعتمدة لفحص اللحام: 45° للشروخ العميقة، 60° لمنتصف الجدار، 70° لعيوب الجذر.',
          'العمل بموجات القص النقية يمنع حدوث أصداء طفيلية مضللة (Spurious Signals) ناتجة عن التداخل بين موجات طولية ومستعرضة.'
        ],
        keyPointsEn: [
          'Standard weld inspection angles: 45° for thick/deep flaws, 60° for mid-wall, 70° for root/fusion flaws.',
          'Operating in the pure shear window eliminates confusing multi-mode echo clutter.'
        ],
        formula: {
          latex: '\\frac{\\sin \\theta_1}{V_1} = \\frac{\\sin \\theta_2}{V_2}',
          descriptionAr: 'قانون سنيل للانكسار الصوتي لحساب زاوية انكسار الصوت في الفولاذ',
          descriptionEn: 'Snell’s Law for acoustic refraction between wedge and test piece'
        },
        experimentId: 'exp-ut-snell-beam',
        experimentFocus: 'critical_angles'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الثالث: التجربة التفاعلية الحية',
        chapterTitleEn: 'Chapter 3: Interactive Virtual Laboratory',
        pageTitleAr: 'معمل محاكاة قانون سنيل ومسار الشعاع الصوتي في الفولاذ',
        pageTitleEn: 'Snell’s Law & Sound Beam Refraction Virtual Lab',
        learningObjectivesAr: [
          'تشغيل المحاكاة التفاعلية لقانون سنيل وتتبع تغيّر المسار الصوتي بتغيّر زاوية السقوط والوسط.',
          'مقارنة استجابة الموجة الطولية وموجة القص عند تجاوز الزوايا الحرجة في الفولاذ والألمنيوم.',
          'توثيق الملاحظات الفيزيائية الخاصة بطول المسار الصوتي (Skip Distance) وموقع العيب المتوقع.'
        ],
        learningObjectivesEn: [
          'Operate the Snell’s law virtual lab to observe beam refraction across varying incident angles.',
          'Compare longitudinal and shear mode behavior as critical angles are crossed.',
          'Record calculated skip distances and relate them to expected flaw positions.'
        ],
        contentAr: `قم بتشغيل المعمل التفاعلي أدناه لاختبار سلوك الشعاع الصوتي المنكسر داخل إسفين الأكريليك (PMMA) وعينة اختبار الفولاذ.
يمكنك تحريك شريط زاوية السقوط داخل الإسفين (Incident Angle) ومشاهدة تغير زاوية انكسار موجة القص وموجة الضغط لحظياً، مع تحديد الزوايا الحرجة الأولى والثانية ومسار ارتداد الصوت من السطح السفلي (Skip Distance / V-Path).`,
        contentEn: `Operate the virtual laboratory below to analyze acoustic refraction and sound path geometry.
Adjust the incident wedge angle slider to watch real-time refracted shear and longitudinal waves, boundary critical transitions, and weld V-path skip reflections.`,
        experimentId: 'exp-ut-snell-beam',
        experimentFocus: 'snell_skip'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الرابع: الحقل الصوتي للمحول',
        chapterTitleEn: 'Chapter 4: Transducer Beam Profile',
        pageTitleAr: 'منطقة الحقل القريب (Near Field) والتباعد الصوتي (Beam Divergence)',
        pageTitleEn: 'Near Field Fresnel Zone & Far Field Beam Divergence',
        learningObjectivesAr: [
          'حساب طول المنطقة القريبة (Near Field / Fresnel Zone) وزاوية تشتت الحزمة في المنطقة البعيدة.',
          'تقييم أثر قطر البلورة وتردد المحول على التباين المكاني والحساسية للعيوب الصغيرة.',
          'تحديد مواضع الفحص التي يجب فيها مراعاة تذبذب الشدة الصوتية داخل المنطقة القريبة.'
        ],
        learningObjectivesEn: [
          'Calculate near-field length (N) and far-field beam divergence angle for circular transducers.',
          'Evaluate how crystal diameter and frequency affect lateral resolution and sensitivity.',
          'Account for constructive/destructive pressure fluctuations when inspecting inside the near zone.'
        ],
        contentAr: `ينقسم الشعاع الصوتي الصادر من محول الموجات فوق الصوتية إلى منطقتين رئيسيتين:
1. الحقل القريب (Near Field / Fresnel Zone):
المنطقة الملاصقة مباشرة لوجه البلورة. تحدث فيها تداخلات بناءة وهدامة ناتجة عن وصول موجات من حواف البلورة ومركزها بأطوار مختلفة، مما يسبب تذبذباً حاداً في الضغط الصوتي.
تحذير هندسي: لا يجوز تقييم حجم العيوب ومقارنتها بسعة الصدى داخل منطقة الحقل القريب لعدم استقرار الضغط الصوتي.
2. الحقل البعيد (Far Field / Fraunhofer Zone):
المنطقة التي تبدأ بعد نهاية الحقل القريب، حيث يتلاشى التداخل ويصبح انخفاض الضغط الصوتي منتظماً ويتناسب عكسياً مع المسافة، مع حدوث انفراج وتباعد جانبي لشعاع الصوت (Beam Divergence).`,
        contentEn: `An ultrasonic transducer beam exhibits two distinct axial zones:
1. Near Field (Fresnel Zone):
Directly adjacent to the crystal face. Constructive and destructive interference produces intense pressure oscillations.
Engineering Warning: Flaw sizing via amplitude is invalid within the near field due to pressure instability.
2. Far Field (Fraunhofer Zone):
Extends beyond the near field. Sound pressure attenuates predictably and smoothly with distance, accompanied by lateral beam spread.`,
        keyPointsAr: [
          'طول الحقل القريب N يتناسب طردياً مع مربع قطر المحول (D²) وتردد الفحص (f).',
          'تقييم حجم العيوب باستخدام منحنيات DAC وDGS يتم حصراً في الحقل البعيد.'
        ],
        keyPointsEn: [
          'Near field length N is proportional to probe diameter squared and frequency.',
          'Accurate flaw sizing via DAC/DGS must be conducted within the far field.'
        ],
        formula: {
          latex: 'N = \\frac{D^2 - \\lambda^2}{4\\lambda} \\approx \\frac{D^2 \\cdot f}{4 \\cdot v}, \\qquad \\sin \\gamma = 1.22\\frac{\\lambda}{D}',
          descriptionAr: 'حساب طول الحقل القريب N وزاوية تباعد الحزمة الصوتية γ',
          descriptionEn: 'Near field length N and half-angle beam divergence gamma'
        },
        experimentId: 'exp-ut-near-field-spread',
        experimentFocus: 'near_field_spread'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل الخامس: المعايرة ومنحنيات الحساسية',
        chapterTitleEn: 'Chapter 5: Calibration & DAC / DGS',
        pageTitleAr: 'منحنى تصحيح السعة مع المسافة (DAC) وتقنية DGS / AVG',
        pageTitleEn: 'Distance Amplitude Correction (DAC) & DGS / AVG Sizing',
        learningObjectivesAr: [
          'بناء منحنى تصحيح المسافة والسعة (DAC) باستخدام ثقوب جانبية مرجعية وتوضيح حدود استخدامه.',
          'التمييز بين طريقتَي DAC وDGS/AVG في تقييم سعة الإشارة ومقارنة العيب بالمكافئ القرصي.',
          'تنفيذ معايرة المدى وسرعة الصوت والتحقق من خطية الجهاز قبل بدء الفحص الميداني.'
        ],
        learningObjectivesEn: [
          'Construct a Distance Amplitude Correction (DAC) curve from reference side-drilled holes.',
          'Contrast DAC and DGS/AVG sizing approaches for evaluating echo amplitude equivalence.',
          'Perform velocity, range, and linearity checks before initiating weld examinations.'
        ],
        contentAr: `عندما يبتعد العيب عن المحول، تقل سعة الصدى المنعكس منه طبيعياً بسبب التباعد الهندسي والتوهين الداخلي للخامة، حتى لو كان العيب بنفس الحجم.
لتعويض هذا الفقد، يفرض كود ASME Sec V Art 4 إنشاء منحنى تصحيح السعة مع المسافة (Distance Amplitude Correction - DAC):
- يتم إعداد بلوك معايرة قياسي (Basic Calibration Block) بنفس سماكة ومعدن القطعة المفحوصة ويحتوي على ثقوب حفر جانبي (Side-Drilled Holes - SDH) على أعماق ¼ و½ و¾ السماكة.
- يتم تسجيل قمم الصدى وضبط أعلى قمة عند 80% من ارتفاع الشاشة (FSH).
- يتم رسم المنحنى الرابط بين القمم (100% DAC) ومنحنيات التقييم المرافقة (50% DAC للرصد و20% DAC لتقييم الخلفية).
تقنية DGS / AVG (مخطط المسافة والكسب والحجم): تتيح مقارنة صدى العيب بعاكسات قرصية افتراضية مسطحة القاع (FBH) مدمجة في برمجية الجهاز دون الحاجة لبلوكات متعددة.`,
        contentEn: `Echo amplitude diminishes naturally with depth due to beam divergence and material attenuation, even for identical flaw areas.
ASME Section V Article 4 mandates a Distance Amplitude Correction (DAC) curve:
- Calibrated using a matching block containing Side-Drilled Holes (SDH) at 1/4T, 1/2T, and 3/4T depths.
- Highest indication is set to 80% Full Screen Height (FSH).
- Connecting the peaks produces the 100% DAC primary reference line, along with 50% DAC recording thresholds.
DGS / AVG systems compare echoes against theoretical flat-bottom hole (FBH) disk reflectors directly in instrument software.`,
        keyPointsAr: [
          'منحنى 100% DAC هو الخط المرجعي للرفض والقبول.',
          'أي دلالة تتجاوز 100% DAC وتملك امتداداً طولياً تُعتبر غير مقبولة طبقاً لـ ASME Sec VIII.',
          'الدلالات التي تتجاوز 50% DAC يجب فحصها وتحديد موقعها وطبيعتها.'
        ],
        keyPointsEn: [
          'The 100% DAC curve establishes primary code evaluation threshold.',
          'Indications exceeding 100% DAC with measurable length are rejectable under ASME Sec VIII.',
          'Signals exceeding 50% DAC require characterization and sizing.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السادس: إجراءات فحص وصلات اللحام',
        chapterTitleEn: 'Chapter 6: Weld Inspection Procedures',
        pageTitleAr: 'المسح العرضي والمتقاطع لحزام اللحام وتحديد أبعاد العيوب',
        pageTitleEn: 'Raster Scanning & Flaw Sizing Technique (6 dB Drop)',
        learningObjectivesAr: [
          'تخطيط مسار المسح الشبكي (Raster Scanning) ونسبة التراكب المطلوبة لضمان تغطية حجم اللحام.',
          'تطبيق تقنية الهبوط بمقدار 6 dB (6 dB Drop) لتقدير طول العيب وعرضه على الشاشة.',
          'تحديد عمق العيب ومسافته السطحية باستخدام حسابات المثلث القائم للمسار الصوتي (Half/Full Skip).'
        ],
        learningObjectivesEn: [
          'Plan a raster scan pattern with appropriate overlap to cover the full weld and HAZ volume.',
          'Apply the 6 dB drop technique to estimate discontinuity length and extent.',
          'Calculate flaw depth and surface distance from measured sound path using half-skip/full-skip geometry.'
        ],
        contentAr: `تتطلب عملية فحص وصلات اللحام بالموجات فوق الصوتية إجراءات محددة وصارمة:
1. فحص المعدن الأساسي (Base Metal Laminar Scan): بمحول طولي مستقيم 0° على جانبي اللحام للتأكد من خلو الصفيحة من الانفصالات الصفائحية (Laminations) التي قد تعترض شعاع الزاوية.
2. المسح العرضي لحزام اللحام (Raster Scanning): تحريك محول الزاوية ذهاباً وإياباً بزاوية 90° مع محور اللحام مع تداخل لا يقل عن 10% إلى 20% بين كل شوط.
3. الحركة الاهتزازية الزاوية (Swiveling): تدوير المحول بزاوية ±10° إلى ±15° أثناء الحركة لرصد العيوب ذات الأوجه المائلة كنقص الانصهار الجانبي (Lack of Side Fusion).
4. تحديد الطول بتقنية هبوط 6 ديسيبل (6 dB Drop Method): تحريك المحول بموازاة اللحام حتى تهبط سعة إشارة العيب إلى نصف قيمتها القصوى (انخفاض 6 dB) لتحديد نقطة بداية العيب ونهايته.`,
        contentEn: `Weld inspection protocol mandates:
1. Base Metal Lamination Scan: Straight beam 0° scan along the scan path to verify absence of laminar tearing.
2. Raster Scanning: Continuous back-and-forth angle beam motion across the weld seam with at least 10-20% element overlap.
3. Swivel Oscillation: Rotating probe +/-10° to 15° to capture misaligned planar flaws like lack of sidewall fusion.
4. Flaw Length Sizing (6 dB Drop): Traversing parallel to the weld until peak amplitude drops by 50% (-6 dB), marking exact flaw extremities.`,
        keyPointsAr: [
          'يجب معايرة سرعة الصوت والمدى الزمني على بلوك IIW V1 أو V2 قبل بدء الفحص.',
          'يجب إعادة المعايرة كل 4 ساعات أو عند تغيير المشغل أو الشك في الكابل أو المحول.'
        ],
        keyPointsEn: [
          'Range and velocity calibration must be executed on an IIW V1 or V2 reference block.',
          'Calibration verification is mandatory every 4 hours or upon probe/cable exchange.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل السابع: معايير القبول والرفض',
        chapterTitleEn: 'Chapter 7: Acceptance & Rejection Codes',
        pageTitleAr: 'حدود الرفض المعيارية طبقاً لـ ASME وAWS وAPI',
        pageTitleEn: 'Code Acceptance Criteria: ASME Sec VIII, AWS D1.1, API 1104',
        learningObjectivesAr: [
          'مقارنة أسس القبول والرفض للعيوب المستوية والحجمية في ASME Sec VIII وAWS D1.1 وAPI 1104.',
          'تحديد البيانات الإلزامية للتحقق من أحدث إصدار للكود ومواصفة المشروع قبل إصدار القرار.',
          'التمييز بين الإشارات الهندسية (Geometric) والإشارات الناتجة عن عيوب حقيقية داخل اللحام.'
        ],
        learningObjectivesEn: [
          'Compare acceptance and rejection frameworks across ASME Sec VIII, AWS D1.1, and API 1104.',
          'Verify applicable code editions and project specifications prior to issuing dispositions.',
          'Differentiate geometric reflectors from genuine internal weld discontinuities.'
        ],
        contentAr: `تُقرأ حدود رفض UT من الكود المنطبق بإصداره، ويجب فصل النصوص بين الأنظمة بدل دمجها في سطر واحد:
- ASME Section VIII Div 1 (App. 12): تُرفض الشقوق ونقص الانصهار ونقص التغلغل مهما كان طولها؛ وحدود الطول للدلائل الخطية التي تتجاوز خط المرجع (100% DAC) — 6 ملم (1/4 بوصة) للسماكات حتى 19 ملم، وثلث السماكة (t/3) من 19 حتى 57 ملم، و19 ملم للأكبر من 57 ملم — تُطبَّق بنص الإصدار المعتمد عقداً/تشغيلياً والسماكة المذكورة.
- ASME B31.3: له جدول قبول مستقل (مثل Table 341.3.2 في الإصدارات المعمول بها)؛ لا تُدمج أرقامه مع أرقام Sec VIII، ويُذكر الجدول والإصدار في كل قرار.
- AWS D1.1 (الهيكل الإنشائي): تصنيف الدلالات إلى أربع فئات (Class A, B, C, D) بمعامل التقييم (d = a - b - c) وفق جدول القبول في القسم 6 من الإصدار المعتمد؛ قراءة Class A كمرفوضة تكون بالبند وفئته لا كعبارة عامة.
- API 1104: حدوده مستقلة (بما فيها نقص الجذر المشروط في الشروط غير الحرجة)؛ تُقارن بالبند والخدمة.
قبل إصدار الرفض تُوثَّق: الكود والإصدار، السماكة، نوع الفحص ودرجته، ومواصفة المشروع.`,
        contentEn: `UT rejection limits are read from the governing code and its edition; texts are split between systems instead of merged into one sentence:
- ASME Section VIII Div 1 (App. 12): cracks, lack of fusion and lack of penetration are rejected regardless of length; linear-indication length limits above the reference level (100% DAC) — 6 mm (1/4 in) for t <= 19 mm, t/3 for 19 mm < t <= 57 mm, and 19 mm above 57 mm — apply with the contractually adopted edition and stated thickness.
- ASME B31.3: has its own acceptance table (e.g., Table 341.3.2 in commonly used editions); never merge its numbers with Sec VIII — cite table and edition on every decision.
- AWS D1.1 (structural): indications are categorised Class A–D via the decibel rating (d = a - b - c) under the Clause 6 acceptance table of the adopted edition; Class A rejection is read with its clause and class, not as a generic statement.
- API 1104: independent limits (including conditional root penetration in non-critical service); compare against clause and service.
Before rejection, record: code and edition, thickness, examination type and level, and project specification.`,
        keyPointsAr: [
          'العيوب المستوية (Planar Defects) كالشقوق ونقص الانصهار هي الأخطر في ميكانيكا الكسر.',
          'أي جدول حدود بلا اسم إصدار وسماكة ونوع فحص وخدمة لا يصلح وحده لاتخاذ قرار قبول أو رفض.'
        ],
        keyPointsEn: [
          'Planar defects (cracks, LOF) exhibit highest stress intensity factors.',
          'Any limit table without edition, thickness, examination type and service is not sufficient alone to accept or reject.'
        ],
        experimentId: 'exp-welding-flaw-evaluator',
        experimentFocus: 'code_comparison'
      },
      {
        pageNumber: 9,
        chapterTitleAr: 'الفصل الثامن: أفضل الممارسات الميدانية',
        chapterTitleEn: 'Chapter 8: Field Best Practices',
        pageTitleAr: 'إرشادات خبراء إنسكو للسلامة والدقة في الفحص بالموجات',
        pageTitleEn: 'INSCO Engineering Best Practices for UT Accuracy',
        learningObjectivesAr: [
          'تطبيق إجراءات ضبط الجودة الميدانية لتحضير السطح، اختيار سائل التلامس، والتحقق من درجة الحرارة.',
          'تشخيص مصادر الخطأ الشائعة مثل الانجراف الحراري أو ضعف الاقتران أو إشارات التحويل النمطي.',
          'إعداد سجل فحص UT قابل للتتبع يتضمن بيانات المعايرة والمجسات وموقع العيب.'
        ],
        learningObjectivesEn: [
          'Apply field controls for surface preparation, couplant selection, and part temperature limits.',
          'Diagnose common error sources including couplant loss, drift, and mode-converted echoes.',
          'Compile a traceable UT inspection record documenting equipment, calibration, and indication plots.'
        ],
        contentAr: `إرشادات التفتيش الميدانية لدى إنسكو لضمان الدقة والجودة:
1. نظافة وخشونة السطح: يجب تنظيف سطح المسح من الصدأ والخبث المتطاير والدهان المفكك حتى الوصول للسطح المعدني اللامع (Ra <= 6.3 µm) لتجنب توهين شعاع الصوت أو تشتته.
2. قياس السماكة الفعلية: لا تعتمد أبداً على السماكة الاسمية في المخططات؛ قِس السماكة الفعلية للقطعة في عدة نقاط قبل ضبط زوايا الارتداد (V-Path) على الجهاز.
3. تعويض فقد النقل (Transfer Correction): قارن سعة صدى القاع بين بلوك المعايرة والقطعة الفعلية؛ وأضف فرق الديسيبل كتعويض للنقل (Transfer Loss dB).
4. توثيق درجة الحرارة: سرعة الصوت في الفولاذ تتغير بمقدار نحو 1% لكل 55 درجة مئوية؛ تأكد من معايرة الجهاز عند نفس درجة حرارة التشغيل للقطعة المفحوصة.`,
        contentEn: `INSCO certified expert field guidelines:
1. Surface Preparation: Clean scan areas of loose scale, spatter, and flaking paint down to bare metal (Ra <= 6.3 µm) to avoid severe acoustic scatter.
2. Actual Thickness Verification: Never rely blindly on nominal design drawings; measure actual wall thickness at scan bounds before setting V-path skips.
3. Transfer Correction: Compare backwall echo between calibration block and component; apply dB transfer loss offset.
4. Temperature Compensation: Acoustic velocity shifts ~1% per 55°C. Calibrate blocks at operational part temperatures.`,
        keyPointsAr: [
          'تطبيق تعويض النقل (Transfer Correction) إلزامي طبقاً للمواصفة القياسية.',
          'التأكد من مطابقة سائل التلامس لبيئة الفحص (عدم استخدام مواد قابلة للاشتعال في الخطوط الساخنة).'
        ],
        keyPointsEn: [
          'Transfer correction is mandatory for accurate dB amplitude evaluation.',
          'Ensure couplant chemistry suits component temperature and metallurgy.'
        ]
      },
      {
        pageNumber: 10,
        chapterTitleAr: 'الفصل التاسع: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 9: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في فحص الموجات فوق الصوتية',
        pageTitleEn: 'Ultrasonic Testing Comprehensive Review Exam',
        learningObjectivesAr: [
          'تقييم استيعاب المبادئ الفيزيائية والحسابية الأساسية لفحص الموجات فوق الصوتية عبر أسئلة شاملة.',
          'تطبيق معادلات الطول الموجي والانكسار والمنطقة القريبة في سيناريوهات فحص عملية.',
          'تحديد الموضوعات التي تتطلب مراجعة إضافية قبل التقدم لاختبارات التأهيل العملي.'
        ],
        learningObjectivesEn: [
          'Evaluate mastery of core UT physics, refraction, and sizing concepts through review questions.',
          'Apply wavelength, Snell’s law, and beam-profile formulas to realistic inspection prompts.',
          'Identify knowledge gaps needing focused review prior to formal qualification exams.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لفحص الموجات فوق الصوتية (UT) ومصفوفة المعايرة:
1. معادلات ومقارنات رئيسية:
   - الطول الموجي λ = V/f، والحقل القريب N = D²·f/(4V)، وقفزة الشعاع الكاملة Full Skip = 2·t·tan(θ).
   - المقارنة المعيارية: تقنية DAC تستخدم ثقباً جانبياً (SDH) وتقيس هبوط السعة مع العمق، بينما تقنية DGS/AVG تقيس المكافئ الدائري لـ ثقب مسدود القاع (FBH)، ومقياس AWS D1.1 يستخدم معامل التقييم d = a − b − c.
2. مثال حسابي محلول: لمجس زاوية 60° (D = 12 mm, f = 4 MHz) في عينة اختبار فولاذية سماكتها t = 25 mm (V_s = 3240 m/s):
   - λ = 3240 / 4×10⁶ = 0.81 mm (أدنى كشف نظري ≈ 0.40 mm).
   - طول الحقل القريب N = (12² × 4) / (4 × 3.24) = 44.4 mm.
   - مسافة القفزة النصفية Half-Skip = 25 × tan(60°) = 43.3 mm والقفزة الكاملة = 86.6 mm.
3. أبرز 3 أخطاء ميدانية:
   - التقييم بالسعة داخل منطقة الحقل القريب (N) حيث يتذبذب الضغط الصوتي بشدة.
   - إهمال فرق النقل (Transfer Correction dB) بين كتلة المعايرة وعينة الاختبار الخشنة أو المكسوة بالدهان.
   - عدم تصحيح سرعة الصوت عند فحص أنبوب ساخن، مما يحرف حساب العمق بنسبة ~1% لكل 55°م.`,
        contentEn: `Engineering Capstone Synthesis for Ultrasonic Testing (UT):
1. Core Equation & Technique Comparison Matrix:
   - Wavelength lambda = V/f, Near Field N = D^2 * f / (4V), Full V-path Skip = 2 * t * tan(theta).
   - ASME DAC uses Side-Drilled Holes (SDH) to track amplitude loss over sound path, whereas DGS/AVG references theoretical Flat-Bottom Holes (FBH) and AWS D1.1 computes dB rating d = a - b - c.
2. Worked Numerical Calculation: For a 12 mm, 4 MHz, 60-deg shear probe on a 25 mm steel test specimen (Vs = 3240 m/s):
   - Wavelength lambda = 3240 / 4,000,000 = 0.81 mm (theoretical resolution limit lambda/2 = 0.40 mm).
   - Near Field length N = (12^2 * 4) / (4 * 3.24) = 44.4 mm.
   - Half-Skip surface distance = 25 * tan(60 deg) = 43.3 mm; Full Skip = 86.6 mm.
3. Top 3 Field Pitfalls:
   - Amplitude sizing inside the unstable Near Field zone (N).
   - Omitting transfer loss (dB) compensation between smooth calibration blocks and rough field surfaces.
   - Ignoring velocity drop (~1% per 55 deg C) on hot piping, skewing flaw depth and skip leg registration.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: افصل دائماً بين معايرة المدى (V1/V2) وضبط الحساسية (SDH 80% FSH) وتعويض النقل.',
          'تأكد من مسح المعدن الأساسي بزاوية 0° أولاً قبل أي مسح بزاوية للتأكد من خلو الأنبوب من الانفصال الصفائحي.'
        ],
        keyPointsEn: [
          'Exam checklist: keep range calibration (V1/V2), DAC sensitivity (80% FSH on SDH), and transfer correction distinct.',
          'Always verify base metal with a 0-deg straight beam lamination scan prior to angle-beam weld interrogation.'
        ],
        quizQuestion: {
          questionAr: 'إذا كان تردد المحول 4 MHz وسرعة موجات القص في الفولاذ 3240 m/s، فما هو الطول الموجي λ وما هو أصغر عيب يمكن كشفه نظرياً؟',
          questionEn: 'If probe frequency is 4 MHz and shear velocity in steel is 3240 m/s, what is wavelength lambda and the smallest theoretically detectable flaw?',
          optionsAr: [
            'الطول الموجي 0.81 ملم، وأصغر عيب حوالي 0.40 ملم (نصف الطول الموجي)',
            'الطول الموجي 2.5 ملم، وأصغر عيب 2.5 ملم',
            'الطول الموجي 0.1 ملم، وأصغر عيب 1 ملم',
            'الطول الموجي 1.62 ملم، وأصغر عيب 3.24 ملم'
          ],
          optionsEn: [
            'Wavelength is 0.81 mm, smallest detectable flaw is ~0.40 mm (lambda / 2)',
            'Wavelength is 2.5 mm, smallest detectable flaw is 2.5 mm',
            'Wavelength is 0.1 mm, smallest detectable flaw is 1 mm',
            'Wavelength is 1.62 mm, smallest detectable flaw is 3.24 mm'
          ],
          correctIndex: 0,
          explanationAr: 'طبقاً للقانون: λ = V / f = 3240 / 4,000,000 = 0.00081 m = 0.81 mm. والقاعدة الفيزيائية الأساسية تنص على أن أصغر عيب يمكن كشفه صوتياً يعادل نصف الطول الموجي (λ/2) = 0.81 / 2 ≈ 0.40 mm.',
          explanationEn: 'By formula: lambda = V / f = 3240 / 4,000,000 = 0.81 mm. The physical detection limit is lambda / 2 = 0.81 / 2 ≈ 0.40 mm.'
        }
      }
    ]
  };

export default textbook;
