import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-paut-tofd',
    discipline: 'PAUT_TOFD',
    colorTheme: {
      primary: 'text-cyan-400',
      gradient: 'from-[#051c38] via-[#092d59] to-[#031326]',
      border: 'border-cyan-500/40',
      badgeBg: 'bg-cyan-500/20',
      badgeText: 'text-cyan-300',
      accent: 'border-cyan-400'
    },
    titleAr: 'المرجع الأكاديمي في تقنيات الموجات الصوتية المتقدمة (PAUT & TOFD)',
    titleEn: 'Academic Textbook of Advanced Ultrasonic Testing (PAUT & TOFD)',
    subtitleAr: 'المصفوفات الطورية، قوانين البؤرة وتأخيرات الإطلاق، حيود قمة الشق، وتقدير الارتفاع الشاقولي',
    subtitleEn: 'Phased Array Architecture, Focal Delay Laws, Tip Diffraction, & Sizing Algorithms',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 12,
    applicableStandards: ['ASME Sec V Art 4', 'ASME Code Case 2235', 'ISO 13588', 'ISO 10863', 'API 1104 App A'],
    coverSummaryAr: 'مرجع هندسي شامل لتصميم محولات المصفوفة الطورية، توليد قوانين البؤرة، المسح القطاعي S-Scan والخطي E-Scan، أسس حيود وقت الطيران TOFD، انقلاب الطور الفيزيائي، وتقدير الارتفاع الشاقولي للشروخ.',
    coverSummaryEn: 'Comprehensive engineering textbook on phased array transducer design, focal law computation, S-Scan/E-Scan imaging, TOFD tip diffraction physics, phase inversion analysis, and ECA sizing.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: بنية محولات المصفوفة الطورية',
        chapterTitleEn: 'Chapter 1: Phased Array Transducer Architecture',
        pageTitleAr: 'المصفوفات البيزوكهربائية متعددة العناصر والتداخل البناء',
        pageTitleEn: 'Multi-Element Piezoelectric Arrays & Constructive Interference',
        learningObjectivesAr: [
          'شرح بنية محول المصفوفة الطورية (عدد العناصر، الخطوة Pitch، والفتحة الفعالة Aperture).',
          'تفسير مبدأ التداخل البنّاء والهدّام لتوليد موجهة صوتية قابلة للتوجيه والتركيز إلكترونياً.',
          'ربط مواصفات المحول بدقة التباين المكاني وتقليل الفصوص الجانبية (Grating Lobes).'
        ],
        learningObjectivesEn: [
          'Describe phased array transducer architecture (elements, pitch, element width, and active aperture).',
          'Explain constructive and destructive interference enabling electronic beam steering and focusing.',
          'Relate array pitch and frequency to lateral resolution and grating-lobe suppression.'
        ],
        contentAr: `تعتمد تقنية المصفوفات الطورية (Phased Array Ultrasonic Testing - PAUT) على استبدال المحول التقليدي أحادي البلورة بمصفوفة خطية أو مصفوفية تضم ما بين 16 و 128 عنصراً بيزوكهربائياً مستقلاً ومصفوفاً بدقة ميكرونية.

1. تباعد العناصر والخطوة (Pitch & Kerf):
   - يُعرّف عرض العنصر بـ (Element Width - e)، والفاصل العازل بين العناصر بـ (Kerf - g).
   - الخطوة الهندسية (Pitch - p): هي المسافة المركزية بين عنصر وآخر ($p = e + g$). للحد من تشكل فصوص التعرج غير المرغوبة (Grating Lobes)، تشترط معايير ASME ألا تتجاوز الخطوة نصف الطول الموجي ($p \le \lambda / 2$).
2. مبدأ هويغنز وتوليف الحزم (Huygens' Principle):
   - يعمل كل عنصر كمصدر نبضي لموجات كروية أولية.
   - من خلال التحكم في فارق التوقيت النانوي بين نبضات إثارة العناصر، تتداخل هذه الموجات الكروية بناءً (Constructive Interference) لتشكل جبهة موجة موحدة بالزاوية والعمق المرغوبين.
3. المزايا التشغيلية مقارنة بالفحص التقليدي:
   - مسح حجمي كامل لوصلة اللحام دون الحاجة لتحريك الإسفين ميكانيكياً للأمام والخلف.
   - تسجيل بيانات المسح الرقمية كاملة A-Scan لكل عنصر ونقطة زمنية لاسترجاعها والتحقق منها برمجياً.`,
        contentEn: `Phased Array Ultrasonic Testing (PAUT) replaces single-element crystals with multi-element piezoelectric arrays (typically 16 to 128 elements).

1. Pitch & Kerf Dimensions:
   - Element width (e) and acoustic isolating kerf (g) define element pitch: p = e + g.
   - To eliminate spurious grating lobes, standard ASME Sec V Art 4 guidelines recommend pitch p <= lambda / 2.
2. Huygens' Principle & Constructive Wavefront Synthesis:
   - Each element emits an elementary spherical wavelet.
   - By applying nanosecond-level time delays across pulser channels, wavefronts constructively interfere at prescribed refraction angles and focal depths.
3. Operational Advantages over Conventional UT:
   - Rapid volumetric weld interrogation without physical raster scanning.
   - Complete unrectified A-scan RF data recording across every encoder position for regulatory archiving.`,
        keyPointsAr: [
          'شرط تجنب فصوص التعرج (Grating Lobes) هو أن تكون الخطوة p أقل من أو تساوي نصف الطول الموجي λ/2.',
          'تتولد الحزمة الموجية الموجهة بواسطة التداخل البنّاء للموجات الكروية الفردية الناتجة عن كل عنصر.'
        ],
        keyPointsEn: [
          'Grating lobes are suppressed when element pitch p <= lambda / 2.',
          'Synthesized directional beams result from constructive interference of individual element wavelets.'
        ]
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: قوانين البؤرة وتأخيرات الطور',
        chapterTitleEn: 'Chapter 2: Focal Laws & Delay Timing Synthesis',
        pageTitleAr: 'الحسابات الرياضية لتوجيه وتركيز الحزمة الصوتية',
        pageTitleEn: 'Mathematical Modeling of Beam Steering & Electronic Focusing',
        learningObjectivesAr: [
          'فهم مبدأ قوانين البؤرة (Focal Laws) وحساب فروق التأخير الزمني بين العناصر لتوجيه الحزمة.',
          'مقارنة أثر التركيز الإلكتروني على عمق البؤرة وعرض الحزمة مقارنة بالمجسات التقليدية.',
          'تحديد أسباب تحديث قوانين البؤرة عند تغيير زاوية الإسفين أو سمك القطعة أو سرعة الصوت.'
        ],
        learningObjectivesEn: [
          'Explain focal-law synthesis and inter-element time-delay scheduling for beam steering.',
          'Compare electronic focusing depth and beam width against conventional single-element probes.',
          'Identify when focal laws must be recalculated for wedge, thickness, or velocity changes.'
        ],
        contentAr: `قانون البؤرة (Focal Law) هو مصفوفة الأزمنة المحسوبة حاسوبياً لكل عنصر من عناصر المصفوفة لتوليد حزمة بالزاوية $\theta$ وتركيزها عند المسافة البؤرية $F$.

1. معادلة التوجيه الزاوي (Steering Delay):
   - لحرف الحزمة بزاوية $\theta$ بالنسبة للتعامد في وسط سرعته $c$، يكون التأخير الزمني للعنصر رقم $n$ ذي الموضع $x_n$:
     $$\Delta t_n = \frac{x_n \cdot \sin(\theta)}{c}$$
2. معادلة التركيز البؤري (Focusing Delay):
   - لتركيز الحزمة عند نقطة تبعد مسافة $F$ بزاوية $\theta$، يضاف تأخير انحناء مقوس تربيعي يضمن وصول نبضات جميع العناصر إلى النقطة المستهدفة في اللحظة الزمنية ذاتها تماماً.
3. فتحة العدسة الفعالة (Active Aperture):
   - تتحدد الفتحة النشطة ($A$) بعدد العناصر المشغلة ($N$) مضروبة في الخطوة ($p$).
   - كلما كبرت فتحة العدسة $A$، زاد طول المنطقة القريبة $N_{field} = \frac{A^2 \cdot f}{4 \cdot c}$ مما يسمح بتركيز الحزمة على أعماق أكبر وبحزمة أضيق.`,
        contentEn: `A Focal Law is the programmatic delay profile assigned to individual elements to steer beam at angle theta and focus at depth F.

1. Steering Delay Equation:
   - Delta t_n = (x_n * sin(theta)) / c
2. Focusing Curvature:
   - Quadratic parabolic delays ensure wavelets from perimeter elements travel longer acoustic paths to arrive concurrently with center elements at focal point F.
3. Active Aperture (A):
   - A = N * p. Larger active apertures extend near-field length, enabling tighter focal waists at deeper through-wall depths.`,
        formula: {
          latex: '\\Delta t_n = \\frac{x_n \\cdot \\sin(\\theta)}{c} + \\frac{x_n^2 \\cdot \\cos^2(\\theta)}{2 \\cdot c \\cdot F}',
          descriptionAr: 'معادلة حساب تأخيرات الطور لقوانين البؤرة (Focal Law Delays) لتوجيه وتركيز حزمة PAUT',
          descriptionEn: 'Phased Array focal law delay equation for combined beam steering and focusing'
        },
        experimentId: 'exp-paut-beam-steering',
        experimentFocus: 'focal_laws'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: أنماط المسح التصويري المتقدم',
        chapterTitleEn: 'Chapter 3: Advanced Volumetric Imaging Scans',
        pageTitleAr: 'المسح القطاعي (S-Scan) والمسح الخطي (E-Scan) والإسقاطات المكانية',
        pageTitleEn: 'Sectorial S-Scan, Electronic Linear E-Scan, & C-Scan Mapping',
        learningObjectivesAr: [
          'التمييز بين عروض المسح الحجمي المتقدمة (S-Scan وE-Scan وB-Scan وC-Scan وD-Scan).',
          'تحديد متى يُفضَّل المسح القطاعي (Sectorial) على المسح الخطي الإلكتروني في فحص اللحام.',
          'ربط الإشارة داخل العرض ثنائي الأبعاد بالارتفاع والطول والعمق الفعلي داخل الوصلة.'
        ],
        learningObjectivesEn: [
          'Differentiate volumetric imaging views: S-Scan, E-Scan, B-Scan, C-Scan, and D-Scan.',
          'Select sectorial vs. electronic linear scanning appropriately for weld bevel geometry.',
          'Correlate 2D/3D encoded indications to true flaw length, depth, and through-wall position.'
        ],
        contentAr: `توفر أجهزة PAUT الحديثة تمثيلاً بيانياً متزامناً للبيانات عبر محاور فراغية متعددة:

1. المسح القطاعي (Sectorial Scan / S-Scan):
   - تثبيت نفس فتحة العدسة وتغيير زاوية الانكسار إلكترونياً عبر مدى محدد (مثلاً من 40° إلى 70° بخطوة 1°).
   - يمثل العرض المثالي لفحص درزات اللحام ذات الحواف المشطوفة (V-Bevel) حيث تكشف الزوايا المختلفة أوجه الشطف وعدم الانصهار الجانبي بدقة فائقة.
2. المسح الخطي الإلكتروني (Electronic Linear Scan / E-Scan):
   - استخدام زاوية انكسار ثابتة (مثلاً 45° أو 0°) وتمرير فتحة العدسة النشطة افتراضياً عبر طول المصفوفة عن طريق تبديل مجموعات العناصر المتعاقبة.
3. الربط مع المشفر الحركي (Encoder Synchronization):
   - ربط مجس الفحص بعجلة مشفرة بصرية تسجل الإحداثيات المكانية الدقيقة لكل مليمتير من مسار اللحام، لإنتاج خرائط C-Scan و B-Scan حجمية حقيقية قابلة لإعادة الفحص الرقمي.`,
        contentEn: `Modern phased array instruments display synchronized real-time multi-view volumetric data:

1. Sectorial Scan (S-Scan):
   - Steers across sweeping angles (e.g. 40° to 70° in 1° steps) from a stationary probe position.
   - Ideal for weld bevel inspection, catching lack of side-wall fusion regardless of bevel prep geometry.
2. Electronic Linear Scan (E-Scan):
   - Multiplexes a fixed-angle sub-aperture along array length, replicating a raster mechanical scan electronically.
3. Encoder Position Synchronization:
   - Optical position encoders correlate precise probe positional coordinates with high-density RF A-scans to synthesize calibrated C-scan top-down maps and B-scan side elevations.`,
        keyPointsAr: [
          'المسح القطاعي S-Scan يغطي زوايا من 40° إلى 70° من موقع ثابت مما يضمن تعامداً مثالياً مع شطبات اللحام.',
          'استخدام المشفر الحركي (Encoder) إلزامي في كودات ASME لاعتماد المسح كفحص نصف آلي معتمد وقابل للأرشفة.'
        ],
        keyPointsEn: [
          'S-Scan sweeps 40° to 70° from a single probe position for optimal sidewall fusion detection.',
          'Optical encoders are mandatory under ASME codes for semi-automated inspection repeatability.'
        ],
        experimentId: 'exp-paut-beam-steering',
        experimentFocus: 'fmc_tfm'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: أسس تقنية حيود وقت الطيران (TOFD)',
        chapterTitleEn: 'Chapter 4: Time of Flight Diffraction (TOFD) Foundations',
        pageTitleAr: 'حيود قمة الشق وظاهرة انعكاس الطور الفيزيائي',
        pageTitleEn: 'Crack Tip Diffraction Phenomena & Phase Inversion Physics',
        learningObjectivesAr: [
          'تفسير ظاهرة حيود الموجة عند طرفَي الشرخ (Crack Tip Diffraction) كأساس لتقنية TOFD.',
          'التمييز بين الموجة الجانبية (Lateral Wave) وإشارتي الطرف العلوي والسفلي والانعكاس الخلفي.',
          'تطبيق مبدأ انقلاب الطور (Phase Inversion) لتحديد ما إذا كانت الإشارة من طرف علوي أم سفلي.'
        ],
        learningObjectivesEn: [
          'Explain crack-tip diffraction physics forming the basis of TOFD flaw detection.',
          'Identify lateral wave, upper/lower tip diffractions, and back-wall echo on TOFD D-scans.',
          'Use phase inversion to distinguish upper-tip from lower-tip flaw boundaries.'
        ],
        contentAr: `تعتبر تقنية TOFD من أدق الوسائل غير الإتلافية على الإطلاق في تقدير الارتفاع الشاقولي للعيوب وتحديد مقاساتها الحقيقية، حيث لا تعتمد على سعة الإشارة الصوتية المنعكسة بل على زمن طيران الموجات المنحرفة عند نهايات الشروخ.

1. المبدأ الفيزيائي لحيود قمة الشق (Tip Diffraction):
   - عندما تصطدم حزمة الموجات فوق الصوتية الطولية عريضة الزاوية بنهاية الشق الحادة (Crack Tip)، تتصرف القمة كنقطة توليد جديدة تشتت موجات حيود كروية ضعيفة في كافة الاتجاهات.
2. ترتيب مجسات الإرسال والاستقبال (Pitch-Catch Configuration):
   - يوضع مجس إرسال ومجس استقبال بزوايا متقابلة ومسافة فصل مركزية محددة ($PCS$).
3. تسلسل وصول الإشارات على شاشة الفحص:
   - أولاً: الموجة الجانبية السطحية (Lateral Wave - LW) المنتشرة تحت السطح مباشرة بطور موجب (+).
   - ثانياً: إشارة حيود القمة العلوية للشرخ (Upper Tip) بطور معكوس سالب (-) نتيجة تفريغ الإجهاد عند طرف الشق.
   - ثالثاً: إشارة حيود القاع السفلي للشرخ (Lower Tip) بطور موجب (+).
   - رابعاً: صدى الجدار الخلفي (Backwall Echo - BW) بطور سالب (-).`,
        contentEn: `Time of Flight Diffraction (TOFD) provides the highest vertical sizing accuracy in NDT, relying entirely on diffraction wave transit time rather than reflected pulse amplitude.

1. Tip Diffraction Physics:
   - When a divergent longitudinal ultrasound beam strikes sharp crack extremities, tips act as Huygens secondary point emitters radiating weak spherical diffracted waves.
2. Pitch-Catch Geometry:
   - Opposed transmitter and receiver angle-beam transducers positioned at fixed Probe Center Separation (PCS).
3. Signal Arrival Sequence & Phase Signatures:
   - 1st: Lateral Wave (LW) traveling beneath scan surface (Phase +).
   - 2nd: Upper Flaw Tip with physical 180° phase inversion (Phase -).
   - 3rd: Lower Flaw Tip (Phase +).
   - 4th: High-amplitude specular Backwall Echo (Phase -).`,
        formula: {
          latex: 'd = \\frac{1}{2} \\sqrt{c^2 \\cdot t^2 - 4 \\cdot s^2}',
          descriptionAr: 'معادلة TOFD لحساب عمق الشق (d) من زمن الوصول (t) ونصف المسافة بين المجسين (s)',
          descriptionEn: 'TOFD depth sizing equation based on transit time t and half-PCS spacing s'
        },
        experimentId: 'exp-tofd-diffraction-lab',
        experimentFocus: 'tofd_sizing'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: تقدير مقاسات الشروخ بدقة ميكرونية',
        chapterTitleEn: 'Chapter 5: Flaw Height Sizing & Dead Zone Mitigation',
        pageTitleAr: 'حساب الارتفاع الشاقولي ومعالجة المناطق الميتة في TOFD',
        pageTitleEn: 'Through-Wall Height Sizing & Near-Surface Dead Zone Analysis',
        learningObjectivesAr: [
          'حساب عمق وارتفاع العيب بدقة عبر هندسة المسار (PCS) وزمن الطيران في TOFD.',
          'تحديد منطقتي العمى السطحي والقاعي (Lateral/Backwall Dead Zones) وكيفية تقليل أثرهما.',
          'تبرير الدمج بين TOFD وPAUT لتغطية كامل حجم اللحام بما في ذلك المناطق القريبة من السطح.'
        ],
        learningObjectivesEn: [
          'Calculate flaw depth and through-wall height from measured TOFD flight times and PCS.',
          'Quantify lateral-wave and back-wall dead zones and select mitigation strategies.',
          'Justify combining TOFD with PAUT/pulse-echo to cover near-surface blind zones.'
        ],
        contentAr: `يتميز فحص TOFD بالاستقلالية التامة عن زاوية ميلان الشق، مما يجعله المعيار الذهبي لتقييم الصلاحية للخدمة (Engineering Critical Assessment - ECA).

1. حساب الارتفاع الشاقولي للشرخ ($\Delta d$):
   - يُحسب ارتفاع الشرخ الممتد عبر جدار المعدة بطرح عمق القمة العلوية من عمق القاع السفلي:
     $$\Delta d = d_{lower} - d_{upper} = \frac{1}{2} \\left( \\sqrt{c^2 t_{lower}^2 - 4 s^2} - \\sqrt{c^2 t_{upper}^2 - 4 s^2} \\right)$$
   - تصل دقة تحديد الارتفاع إلى $\pm 0.3$ ملم في الفحوصات المعيارية المحكومة.
2. المناطق الميتة (Dead Zones):
   - المنطقة الميتة السطحية (Surface Dead Zone): تقع أسفل السطح مباشرة وتختفي إشارات العيوب فيها تحت تذبذب الموجة الجانبية العريضة (LW).
   - المنطقة الميتة القاعية (Backwall Dead Zone): تقع فوق صدى القاع مباشرة وتتأثر بطول النبضة.
3. التوليف بين PAUT و TOFD:
   - تفرض المعايير الدولية الحديثة دمج تقنية PAUT لكشف عيوب السطح والقاع مع تقنية TOFD لحساب العمق والارتفاع الشاقولي للعيوب الداخلية لتحقيق تغطية فحص بنسبة 100%.`,
        contentEn: `TOFD is orientation-independent, serving as the benchmark inspection tool for Engineering Critical Assessments (ECA).

1. Through-Wall Height Sizing (Delta d):
   - Calculated precisely by resolving depth difference between lower tip and upper tip: Delta d = d_lower - d_upper.
   - Sizing repeatability routinely achieves +/- 0.3 mm in calibrated inspections.
2. Dead Zone Limitations:
   - Near-surface dead zone: masked by lateral wave ring-down duration.
   - Backwall dead zone: masked by finite pulse duration of backwall echo.
3. Hybrid PAUT + TOFD Tandem Systems:
   - Industry standards advocate combining PAUT (for near-surface and root coverage) with TOFD (for unmatched volumetric sizing accuracy).`,
        keyPointsAr: [
          'دقة قياس الارتفاع الشاقولي في تقنية TOFD تصل إلى ±0.3 ملم وهي غير مرتبطة بسعة أو سعة صدى العيب.',
          'الدمج بين PAUT و TOFD في مسار فحص واحد يوفر أعلى درجات الموثوقية الهندسية لاكتشاف وتوصيف العيوب.'
        ],
        keyPointsEn: [
          'Vertical sizing accuracy in TOFD reaches +/- 0.3 mm, completely amplitude-independent.',
          'Hybrid PAUT + TOFD deployment ensures 100% volumetric weld coverage with zero blind zones.'
        ],
        experimentId: 'exp-tofd-diffraction-lab',
        experimentFocus: 'tofd_deadzone'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: معايرة وتأهيل أنظمة PAUT',
        chapterTitleEn: 'Chapter 6: Calibration & Qualification Protocols',
        pageTitleAr: 'تصحيح زمن الإسفين وسرعة الصوت ومخططات الحساسية TCG',
        pageTitleEn: 'Velocity, Wedge Delay, & Time Corrected Gain (TCG) Calibration',
        learningObjectivesAr: [
          'تنفيذ خطوات المعايرة الكاملة لأنظمة PAUT (سرعة الصوت، تأخير الإسفين، والحساسية TCG).',
          'تقييم دقة المعايرة عبر التحقق من خطية الاستجابة وعرض الثقب المرجعي في جميع الزوايا.',
          'توثيق ملف خطة المسح (Scan Plan) ومتطلبات المشفر (Encoder) قبل بدء الفحص الموقعي.'
        ],
        learningObjectivesEn: [
          'Execute complete PAUT calibration: velocity, wedge delay, sensitivity, and TCG across all angles.',
          'Verify angle-by-angle amplitude uniformity against reference reflectors prior to scanning.',
          'Validate scan plans and encoder step calibration to ensure traceable coverage.'
        ],
        contentAr: `قبل الشروع في فحص وصلات اللحام، يفرض كود ASME Section V Article 4 تنفيذ سلسلة معايرات إلزامية مسجلة:

1. معايرة تأخير الإسفين (Wedge Delay Calibration):
   - قياس زمن انتقال الصوت داخل مادة الإسفين البلاستيكية لكل زاوية وعنصر، لضبط نقطة الصفر الحقيقية على سطح القطعة.
2. معايرة سرعة الصوت في المادة (Material Velocity):
   - التحقق من سرعة الموجة الطولية والقصية في كتلة المعايرة المماثلة حرارياً ومعدنياً لعينة الفحص.
3. منحنى الكسب المصحح زمنياً (Time Corrected Gain - TCG):
   - تصحيح التوهين الصوتي عبر العمق لضمان أن الثقوب متساوية القطر الجانبية (Side-Drilled Holes - SDH) على أعماق مختلفة تعطي سعة إشارة متطابقة (مثلاً 80% من ارتفاع الشاشة) عبر كافة الزوايا.
4. التحقق من المشفر الحركي (Encoder Calibration):
   - مسح مسافة معيارية محددة (مثل 500 ملم) والتأكد من ألا يتجاوز الخطأ المكاني $\pm 1\%$.`,
        contentEn: `Mandatory calibration protocols per ASME Section V Article 4:

1. Wedge Delay Calibration:
   - Compensates for individual element transit delays within acrylic wedge to zero reference probe contact face.
2. Material Velocity Verification:
   - Calibrates longitudinal/shear velocities on metallurgically matched calibration blocks.
3. Time Corrected Gain (TCG):
   - Equalizes side-drilled hole (SDH) peak amplitudes to 80% full screen height across all depth zones and steering angles.
4. Optical Encoder Calibration:
   - Verifies positional tracking over a 500 mm traverse within +/- 1% tolerance.`,
        keyPointsAr: [
          'معايرة TCG تضمن تكافؤ استجابة العيوب المتماثلة في الحجم بغض النظر عن عمق وجودها داخل المادة.',
          'تطابق كتلة المعايرة في المعالجة الحرارية والمعدنية مع المعدة المفحوصة شرط جوهري لمنع أخطاء السرعة والتوهين.'
        ],
        keyPointsEn: [
          'TCG calibration normalizes amplitude response for identical flaws regardless of through-wall depth.',
          'Calibration blocks must match production components acoustically and metallurgically.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: معايير قبول فحوصات PAUT و TOFD',
        chapterTitleEn: 'Chapter 7: Acceptance Standards & Code Clauses',
        pageTitleAr: 'اشتراطات كود ASME Section VIII و ASME B31.3 لاعتماد الفحص المتقدم',
        pageTitleEn: 'ASME Section VIII Div 1 & 2 Appendix 12 / Code Case 2235 Criteria',
        learningObjectivesAr: [
          'فهم بنود القبول لتقنيات الفحص فوق الصوتي المرمّز بدلاً من RT (ASME Sec VIII Appendix 12 / Code Case 2235).',
          'التمييز بين التقييم المعتمد على الطول والارتفاع الهندسي مقابل التقييم المعتمد على السعة فقط.',
          'التحقق من متطلبات تأهيل الإجراء والمفتشين في أحدث إصدار من الكود المنطبق.'
        ],
        learningObjectivesEn: [
          'Apply fracture-mechanics-based acceptance concepts under ASME Sec VIII App. 12 / Code Case 2235.',
          'Contrast height/length sizing acceptance against amplitude-only workmanship criteria.',
          'Verify procedure demonstration and operator qualification rules in current code editions.'
        ],
        contentAr: `حلت فحوصات PAUT و TOFD رسمياً محل التصوير الإشعاعي (RT) في كودات أوعية الضغط وخطوط الأنابيب العالمية بموجب ASME Code Case 2235:

1. شروط استبدال الأشعة بالموجات فوق الصوتية المتقدمة:
   - تسجيل إلكتروني كامل للبيانات الخام (Raw A-Scan Data).
   - استخدام مسح آلي أو نصف آلي بمشفر مسار موثوق.
   - تأهيل الإجراء المكتوب بعينة تجريبية تحتوي على عيوب مدفونة حقيقية (Blind Demonstration Block).
2. معايير القبول المبنية على ميكانيكا الكسر (Fracture Mechanics Criteria):
   - تصنيف العيوب إلى عيوب سطحية (Surface-breaking) وعيوب مدفونة (Subsurface).
   - العيوب السطحية: ترفض إذا تجاوز ارتفاعها الشاقولي 2.5 ملم أو نسبة محددة من سماكة الجدار طبقاً لمنحنيات الكود.
   - العيوب المدفونة: يُسمح بارتفاعات أكبر للعيوب المدفونة المعزولة عن السطح إذا لم تكن قريبة من منطقة الإجهادات القصوى.`,
        contentEn: `Under ASME Code Case 2235 and Section VIII Div 2, automated PAUT/TOFD officially substitutes radiography:

1. Substitution Mandates:
   - 100% raw unrectified A-scan data digital archiving.
   - Encoded semi-automated/automated scanning mechanism.
   - Empirical blind-flaw qualification demonstration block.
2. Fracture Mechanics-Based Acceptance Criteria:
   - Discontinuities categorized as surface-connected or subsurface.
   - Surface flaws feature stringent size thresholds due to fatigue propagation kinetics; subsurface flaws permit larger allowable heights subject to ligament margins.`,
        keyPointsAr: [
          'تعتمد كودات ASME الحديثة على معايير ميكانيكا الكسر لتقييم الارتفاع الشاقولي بدلاً من مجرد الطول السطحي.',
          'حفظ ملفات البيانات الصوتية الرقمية الخام إلزامي قانونياً لمدة لا تقل عن 5 إلى 10 سنوات بعد الفحص.'
        ],
        keyPointsEn: [
          'Modern ASME codes utilize fracture mechanics flaw height thresholds over pure length metrics.',
          'Raw digital acoustic RF records must be retained in audit-ready state throughout facility lifecycle.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار التحقق والتقييم المعياري',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في تقنيات PAUT و TOFD المتقدمة',
        pageTitleEn: 'PAUT & TOFD Advanced Review Exam',
        learningObjectivesAr: [
          'تقييم فهم بنية مصفوفات PAUT، قوانين البؤرة، حيود TOFD، وحساب ارتفاع الشروخ.',
          'حل مسائل قصيرة على تقدير العمق والمناطق الميتة وتكامل PAUT وTOFD.',
          'تحديد المهارات التحليلية المطلوب تعزيزها قبل اختبارات التأهيل المتقدمة.'
        ],
        learningObjectivesEn: [
          'Assess mastery of array design, focal laws, TOFD diffraction, and through-wall sizing.',
          'Solve practical sizing and dead-zone problems across realistic weld geometries.',
          'Pinpoint analytical skills needing further practice before Level II/III exams.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لتقنيات الموجات المتقدمة (PAUT & TOFD) ومصفوفة المقارنة:
1. مصفوفة المقارنة التقنية والكودية (ISO 13588 / ISO 10863 / ASME CC 2235):
   - تقنية PAUT: تركز على التغطية الحجمية بزوايا متعددة (S-Scan 40°–70°) ومعايرة TCG/ACG لحساسية السعة؛ ممتازة في تغطية الجذر والمنطقة السطحية الميتة.
   - تقنية TOFD: تعتمد على زمن طيران موجات الحيود الطولية وتحديد الارتفاع الشاقولي (±0.3 mm) استناداً إلى انقلاب الطور 180° دون تأثر بزاوية العيب؛ وتعتمد في الجدار الرقيق على ISO 10863 وASME VIII Appendix 12 / CC 2235.
2. مثال حسابي محلول لضبط PCS وارتفاع الشَقّ في TOFD:
   - أنبوب بسمك t = 30 mm بمجسات طولية 60° (c_L = 5920 m/s): نقطة التقاطع عند 2/3 السماكة = 20 mm ← نصف المسافة s = 20 · tan(60°) ≈ 34.6 mm، فتصبح مسافة PCS = 2s ≈ 69.3 mm.
   - إذا بلغ زمن وصول القمة العلوية t_u = 12.2 us (انقلاب طور سالب) والقاع السفلي t_l = 13.8 us (طور موجب)، يُحسب d_u = 0.5·sqrt((5.92×12.2)² - 69.3²) ≈ 10.1 mm و d_l = 0.5·sqrt((5.92×13.8)² - 69.3²) ≈ 21.7 mm ← الارتفاع الشاقولي Δd = 11.6 mm.
3. أبرز 3 أخطاء ميدانية:
   - إهمال التحقق من مسافة المشفّر الحركي (±1% عبر 500 mm) أو انزلاق العجلة على سطح خشن فيتشوه رسم C-Scan.
   - استخدام TOFD منفرداً دون فحص PAUT مكمل للمنطقة الميتة السطحية تحت الموجة الجانبية (< 4–6 mm).
   - نسيان مطابقة سرعة ودرجة حرارة إسفين الأكريليك (PMMA) مع عينة الاختبار أثناء معايرة تأخير الإسفين (Wedge Delay).`,
        contentEn: `Engineering Capstone Synthesis for Advanced UT (PAUT & TOFD):
1. PAUT vs TOFD Comparison & Code Matrix (ISO 13588 / ISO 10863 / ASME CC 2235):
   - PAUT provides multi-angle bevel interrogation (S-Scan 40-70 deg), E-Scan mapping, and TCG/ACG sensitivity equalization across near-surface and root zones.
   - TOFD delivers +/- 0.3 mm orientation-independent vertical crack height sizing using longitudinal tip diffraction and 180-deg phase inversion. Together under ASME CC 2235 / ISO 13588 & 10863 they form a complete RT replacement.
2. Worked Numerical Calculation (TOFD PCS & Flaw Height Sizing):
   - On t = 30 mm steel using 60-deg L-wave probes (c = 5.92 mm/us), intersecting at 2/3 wall (20 mm) gives half-PCS s = 20 * tan(60) = 34.6 mm -> PCS = 69.3 mm.
   - With upper tip t_u = 12.2 us (inverted phase) and lower tip t_l = 13.8 us: d_u = 0.5*sqrt((5.92*12.2)^2 - 69.3^2) ≈ 10.1 mm, d_l ≈ 21.7 mm -> flaw height Delta d = 11.6 mm.
3. Top 3 Field Pitfalls:
   - Omitting encoder step calibration (<= +/- 1% over 500 mm) or wheel slip, distorting flaw length maps.
   - Running standalone TOFD without complementary PAUT/MT to inspect the near-surface lateral-wave dead zone.
   - Using an acrylic (PMMA) wedge delay calibration on hot piping without recalibrating velocity/delay at test temperature.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: انقلاب الطور 180° يفصل القمة العلوية للشرخ (-) عن القاع السفلي (+) والموجة الجانبية (+).',
          'فحص حافة درز اللحام بـ PAUT مع الارتفاع الشاقولي بـ TOFD يحقق 100% تغطية بموجب Code Case 2235.'
        ],
        keyPointsEn: [
          'Exam anchor: 180-deg phase inversion separates the upper tip (-) from the lateral wave (+) and lower tip (+).',
          'Pair PAUT for dead-zone/fusion coverage with TOFD for fracture-mechanics height sizing per ASME CC 2235.'
        ],
        quizQuestion: {
          questionAr: 'في فحص TOFD لوصلات اللحام، ما هي الخاصية الفريدة التي تميز إشارة حيود القمة العلوية للشرخ (Upper Tip) عن الموجة الجانبية؟',
          questionEn: 'In TOFD weld examination, what unique physical property distinguishes the upper flaw tip diffraction signal from the lateral wave?',
          optionsAr: [
            'انقلاب الطور الفيزيائي بمقدار 180 درجة (Phase Inversion)',
            'أن ترددها يتضاعف إلى 100 ميجاهرتز',
            'أنها تصل دائماً قبل الموجة الجانبية السطحية',
            'أن سعتها تفوق سعة صدى الجدار الخلفي بعشرة أضعاف'
          ],
          optionsEn: [
            'Physical 180-degree phase inversion (negative phase signature)',
            'Frequency automatically doubles to 100 MHz',
            'It always arrives earlier than the lateral wave',
            'Its amplitude exceeds the backwall echo by 10x'
          ],
          correctIndex: 0,
          explanationAr: 'تتميز إشارة حيود القمة العلوية بانقلاب طوري مقداره 180 درجة (طور سالب معاكس لطور الموجة الجانبية الموجب)، وهو الدليل الفيزيائي القاطع الذي يعتمده المفتش للتأكد من وجود قمة شرخ حقيقية وتحديد موضعها بدقة.',
          explanationEn: 'The upper tip diffracted signal undergoes an intrinsic 180-degree phase inversion (opposite polarity to the lateral wave), providing unequivocal physical verification of an upper crack edge.'
        }
      }
    ]
  };

export default textbook;
