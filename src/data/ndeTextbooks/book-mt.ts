import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-mt',
    discipline: 'MT',
    colorTheme: {
      primary: 'text-amber-400',
      gradient: 'from-[#38260a] via-[#4d340e] to-[#211606]',
      border: 'border-amber-500/40',
      badgeBg: 'bg-amber-500/20',
      badgeText: 'text-amber-300',
      accent: 'border-amber-400'
    },
    titleAr: 'المرجع الأكاديمي في فحص الجسيمات المغناطيسية (MT)',
    titleEn: 'Academic Textbook of Magnetic Particle Testing (MT)',
    subtitleAr: 'النظرية المغناطيسية، مجالات التسرب، الحواضن، وإزالة المغنطة المتبقية',
    subtitleEn: 'Magnetism, Flux Leakage, Yokes, Coils & Demagnetization',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 6,
    applicableStandards: ['ASME Sec V Art 7', 'ASTM E709', 'ISO 9934', 'AWS D1.1', 'API 1104'],
    coverSummaryAr: 'دراسة هندسية وفيزيائية لحلقة التخلفية المغناطيسية، خطوط التسرب المغناطيسي (Flux Leakage)، مغنطة التيار المتردد والمستمر، حواضن Yokes، وفحص قوة الرفع 10 lb وإزالة المغنطة.',
    coverSummaryEn: 'Engineering handbook covering B-H hysteresis, magnetic flux leakage, AC/DC magnetization modes, electromagnetic yokes, 10 lb dead-weight lift verification, and demagnetization.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: النظرية الكهرومغناطيسية',
        chapterTitleEn: 'Chapter 1: Electromagnetic Theory',
        pageTitleAr: 'النطاقات المغناطيسية ومجالات تسرب الفيض (Flux Leakage)',
        pageTitleEn: 'Magnetic Domains & Magnetic Flux Leakage Mechanics',
        learningObjectivesAr: [
          'تفسير المجالات المغناطيسية (Magnetic Domains) والنفوذية المغناطيسية للمواد الفيرومغناطيسية.',
          'شرح آلية تسرب التدفق المغناطيسي (MFL) عند الشروخ السطحية وشبه السطحية ولماذا تكون الحساسية أعلى عند التعامد.',
          'ربط منحنى المغنطة (B-H Hysteresis Loop) بالتشبع والمغناطيسية المتبقية والقوة القسرية.'
        ],
        learningObjectivesEn: [
          'Explain magnetic domains and relative permeability in ferromagnetic materials.',
          'Describe magnetic flux leakage (MFL) formation and the requirement for flux-to-flaw perpendicularity.',
          'Relate B-H hysteresis loop parameters to saturation, retentivity, and coercive force.'
        ],
        contentAr: `يعتمد فحص الجسيمات المغناطيسية (MT) على الخواص الفيرومغناطيسية للحديد والصلب الكربوني وسبائك النيكل والكوبالت.
في الحالة الطبيعية غير الممغنطة، تتجمع الذرات في نطاقات مغناطيسية مجهرية (Magnetic Domains) متجهة عشوائياً فتلغي مجالاتها بعضها بعضاً.
عند تطبيق مجال مغناطيسي خارجي قوي، تصطف هذه النطاقات في اتجاه واحد موحد لتصبح القطعة ممغنطة بالكامل.
مبدأ كشف العيوب (Flux Leakage):
تسري خطوط الفيض المغناطيسي داخل المعدن الفيرومغناطيسي بسهولة فائقة بسبب نفاذيته المغناطيسية العالية.
عندما يعترض شق أو فجوة مسار خطوط الفيض بزاوية معترضة، ونظراً لأن الهواء أو الغاز داخل الشق يملك نفاذية مغناطيسية منخفضة جداً وممانعة هائلة، تجبر خطوط الفيض على الانحناء والخروج من السطح مشكلة قطبين شمالي وجنوبي موضعيين ومجال تسرب خارجي (Flux Leakage Field).
عند نثر جزيئات أكسيد الحديد المغناطيسية المعلقة، تنجذب فوراً وبقوة إلى قطبي التسرب مكونة خطاً دالاً على موقع الشق وأبعاده بدقة.`,
        contentEn: `MT relies on ferromagnetic material domains aligning with an external magnetic field.
Acoustic flux lines travel unimpeded through high-permeability steel.
When an orthogonal discontinuity intersects the flux path, the high reluctance of the crack cavity forces magnetic flux to breach the surface, forming localized North and South poles and a Magnetic Flux Leakage (MFL) field.
Fine ferromagnetic particles are attracted and held by the leakage field, forming sharp visual indications.`,
        keyPointsAr: [
          'أعلى حساسية لكشف العيب تحدث عندما تكون خطوط الفيض عمودية بزاوية 90° على اتجاه الشق.',
          'إذا كانت خطوط الفيض موازية للشق تماماً، فلن يحدث تسرب للفيض ولن تظهر أي دلالة.'
        ],
        keyPointsEn: [
          'Maximum detection sensitivity occurs when magnetic flux lines intersect flaw orientation at 90°.',
          'Flaws parallel to flux lines generate zero leakage and cannot be detected.'
        ],
        formula: {
          latex: 'B = \\mu \\cdot H, \\quad \\text{Flux Reluctance } \\mathcal{R} = \\frac{l}{\\mu A}',
          descriptionAr: 'كثافة الفيض B بدلالة النفاذية μ والمجال H، وممانعة المسار المغناطيسي R',
          descriptionEn: 'Magnetic flux density B = mu * H, and reluctance R of magnetic circuit'
        }
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: التجربة التفاعلية الحية',
        chapterTitleEn: 'Chapter 2: Interactive Virtual Laboratory',
        pageTitleAr: 'معمل محاكاة خطوط تسرب الفيض المغناطيسي وحاضنة الـ Yoke',
        pageTitleEn: 'Magnetic Flux Leakage & Yoke Field Virtual Lab',
        learningObjectivesAr: [
          'تشغيل المحاكاة التفاعلية لتوزيع خطوط الفيض حول اليوك الكهرومغناطيسي ومراقبة أثر اتجاه الشق.',
          'تقييم تغير قوة المجال والتسرب المغناطيسي بتغير زاوية الفحص والفجوة الهوائية.',
          'توثيق شرط الفحص في اتجاهين متعامدين تقريباً لتحسين احتمالية الكشف عن الشروخ العشوائية.'
        ],
        learningObjectivesEn: [
          'Operate the MFL virtual lab to visualize yoke field lines and crack-orientation sensitivity.',
          'Evaluate flux density variations caused by leg spacing, lift-off, and defect depth.',
          'Apply two-directional magnetization strategy to cover arbitrarily oriented discontinuities.'
        ],
        contentAr: `شغّل المعمل التفاعلي أدناه لدراسة كيفية انحناء خطوط الفيض المغناطيسي وتجمع الجسيمات المغناطيسية فوق الشقوق.
تحكم في زاوية الشق، ونوع التيار (AC تيار متردد للسطح، أو DC تيار مستمر للأعماق)، وشاهد كيف تنجذب الجسيمات لتشكل مؤشراً واضحاً.`,
        contentEn: `Operate the interactive simulator below to analyze magnetic flux distortion and particle attraction.
Adjust crack angle and current mode (AC for surface vs DC for subsurface) to view flux lines and particle bridge formations.`,
        experimentId: 'exp-mt-flux-leakage',
        experimentFocus: 'flux_angle'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: أنواع التيارات ومعدات المغنطة',
        chapterTitleEn: 'Chapter 3: Magnetizing Currents & Equipment',
        pageTitleAr: 'التيار المتردد AC والتيار المستمر ومواصفات الحاضنة Yoke',
        pageTitleEn: 'AC vs DC Currents & Electromagnetic Yoke Standards',
        learningObjectivesAr: [
          'المقارنة بين التيار المتردد (AC) والتيار المستمر/المقوّم (HWDC/FWDC) من حيث عمق الاختراق والتأثير السطحي.',
          'تحديد معدات المغنطة المناسبة (اليوك، القضبان، الملف، والتمرير المركزي) حسب هندسة القطعة.',
          'تنفيذ اختبارات التحقق من قدرة الرفع لليوك (4.5 kg لـ AC و18 kg لـ DC) ومؤشرات اتجاه المجال.'
        ],
        learningObjectivesEn: [
          'Compare AC, HWDC, and FWDC magnetizing currents regarding skin effect and subsurface reach.',
          'Select suitable equipment (yoke, prods, coil, central conductor) for part geometry.',
          'Verify yoke lift capability (4.5 kg AC / 18 kg DC) and field-direction indicators before testing.'
        ],
        contentAr: `يحدد نوع التيار الكهربائي عمق المغنطة وحساسية الفحص:
1. التيار المتردد (AC - Alternating Current):
   - يولد ظاهرة الظاهرة السطحية (Skin Effect) التي تحصر الفيض في الطبقة السطحية الرقيقة (عمق نحو 1 إلى 2 ملم).
   - يعطي أعلى حساسية للشروخ السطحية الدقيقة، بالإضافة إلى أن تذبذب التيار يمنح الجسيمات حركة تنشيطية (Particle Mobility) تساعدها على التجمع السريع.
   - يتطلب كود ASME Sec V Art 7 أن ترفع حاضنة الـ AC Yoke وزناً حديدياً لا يقل عن 10 أرطال (4.5 كجم) عند مسافة التباعد القصوى المستخدمة بين الساقين.
2. التيار المستمر المقوّم (HWDC / DC):
   - يخترق لأعماق أكبر تحت السطح (حتى نحو 6 ملم) لكشف العيوب تحت السطحية، وتتطلب حاضنة الـ DC رفع ثقل لا يقل عن 40 رطلاً (18.1 كجم).
3. تقنيات المغنطة المزدوجة (Crossed Yoke / Dual Field):
   - لضمان كشف الشروخ في جميع الاتجاهات، يجب مغنطة كل منطقة مرتين في اتجاهين متعامدين (90°)، أو استخدام حاضنة متقاطعة تولد مجالاً دواراً.`,
        contentEn: `Current type determines penetration depth:
1. Alternating Current (AC):
   - Confined by skin effect to the outer ~1-2 mm surface layer.
   - Highest sensitivity for fine fatigue cracks; rapid reversal provides particle mobility.
   - ASME Sec V Art 7 mandates an AC yoke lift capacity >= 10 lbs (4.5 kg) at operational spacing.
2. Direct Current / Half-Wave Rectified (HWDC / DC):
   - Penetrates subsurface (~6 mm). DC yoke dead-weight lifting requirement is 40 lbs (18.1 kg).
3. Orthogonal Coverage: Two sequential magnetizations at roughly 90° angles are mandatory to guarantee multi-directional flaw interception.`,
        keyPointsAr: [
          'يجب فحص قوة رفع الحاضنة (10 lbs) دورياً قبل الاستخدام في كل وردية عمل.',
          'التيار المتردد هو المعيار الذهبي المفضل لشروخ اللحام السطحية.'
        ],
        keyPointsEn: [
          'Yoke dead-weight lift test (10 lb AC) is mandatory at the start of each work shift.',
          'AC current is the global standard for detecting surface weld cracks.'
        ],
        experimentId: 'exp-mt-flux-leakage',
        experimentFocus: 'ac_dc_yoke'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: وسائط الفحص والجسيمات',
        chapterTitleEn: 'Chapter 4: Inspection Media & Particles',
        pageTitleAr: 'الجسيمات الجافة والمعلقة الرطبة والجسيمات الفلورية',
        pageTitleEn: 'Dry Powders, Wet Suspensions & Fluorescent Media',
        learningObjectivesAr: [
          'التمييز بين المساحيق الجافة والمعلقات الرطبة المرئية والفلورية ومجال استخدام كل وسط.',
          'تنفيذ اختبار تركيز الوسط الرطب بأنبوب الطرد المركزي (Settling Test) لضبط نسبة الجسيمات.',
          'تحديد شروط التباين والإضاءة المطلوبة لإظهار التراكمات الدقيقة دون خلفية مشوشة.'
        ],
        learningObjectivesEn: [
          'Differentiate dry powders, visible wet suspensions, and fluorescent particles by application.',
          'Perform centrifuge settling tests to maintain wet-bath particle concentration within tolerance.',
          'Maintain proper surface contrast and illumination for clear particle indications.'
        ],
        contentAr: `تنقسم وسائط الفحص المغناطيسي إلى نوعين رئيسيين:
1. الجسيمات الجافة (Dry Powder Method):
   - مساحيق دقيقة من برادة الحديد المعالجة كيميائياً بألوان متباينة (رمادي، أسود، أحمر).
   - تُنثر بنفاخة هواء خفيفة (Powder Blower) أثناء مرور تيار المغنطة.
   - ممتازة للأسطح الخشنة والساخنة واللحامات في المواقع الخارجية.
2. الطريقة الرطبة المعلقة (Wet Suspension Method):
   - جسيمات مغناطيسية دقيقة جداً معلقة في سائل حامل كالبترول الخفيف أو الماء المعالج بمانع الصدأ.
   - تُوفر حساسية فائقة جداً للشروخ الشعرية الدقيقة.
   - تتضمن جزيئات فلورية (Fluorescent Wet Method) تتوهج بلون أصفر/أخضر زاهٍ تحت ضوء الأشعة فوق البنفسجية (UV-A).
فحص تركيز المعلق الرطب (Centrifuge Tube Test):
يتم فحص تركيز الجزيئات في السائل بواسطة أنبوب طرد مركزي (Pear-shaped Centrifuge Tube) بسعة 100 مل وتركه ليستقر لمدة 30 دقيقة:
- المعلق غير الفلوري: حجم الاستقرار 1.2 إلى 2.4 مل.
- المعلق الفلوري: حجم الاستقرار 0.1 إلى 0.4 مل.`,
        contentEn: `Two primary media categories:
1. Dry Powder Method:
   - Finely divided treated iron particles in grey, black, or red colors.
   - Sprayed using light bulb blowers during magnetization. Optimal for rough/hot field welds.
2. Wet Suspension Method:
   - Ultra-fine particles suspended in light petroleum or conditioned water.
   - Maximum sensitivity for tight, shallow fissures.
   - Available as fluorescent particles inspected under UV-A black light.
Centrifuge Settling Tube Test (ASTM E709):
100 mL sample settled for 30 minutes in a pear-shaped centrifuge tube:
- Visible suspension: 1.2 to 2.4 mL settled volume.
- Fluorescent suspension: 0.1 to 0.4 mL settled volume.`,
        keyPointsAr: [
          'يجب رج أو تقليب خزان المعلق الرطب باستمرار لمنع ترسب الجسيمات في القاع.',
          'مؤشر كاسترول (Castrol Strips) أو قرص باي (Pie Gauge) يُستخدم للتحقق من اتجاه وكفاءة المجال.'
        ],
        keyPointsEn: [
          'Continuous bath agitation prevents particle settling in reservoir tanks.',
          'Pie gauges or Castrol strips verify adequate field strength and direction.'
        ]
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: إزالة المغناطيسية المتبقية',
        chapterTitleEn: 'Chapter 5: Demagnetization Protocols',
        pageTitleAr: 'طرق تصفير المجال المغناطيسي المتبقي وقياسه',
        pageTitleEn: 'Demagnetization Procedures & Residual Field Gauging',
        learningObjectivesAr: [
          'تحديد الحالات التي تستوجب إزالة المغناطيسية المتبقية (مثل اللحام اللاحق، التجميع الدقيق، أو الطيران).',
          'تطبيق تقنيات إزالة المغنطة بالتيار المتردد المتناقص أو العكسي المتدرج.',
          'قياس المجال المتبقي باستخدام مقياس Gauss/Field Indicator والتأكد من عدم تجاوز الحد المسموح.'
        ],
        learningObjectivesEn: [
          'Identify situations requiring demagnetization (e.g., arc blow risk, machining, bearing assemblies).',
          'Apply decaying AC or step-down reversing DC demagnetization procedures effectively.',
          'Verify residual magnetic field strength using calibrated gaussmeters or field indicators.'
        ],
        contentAr: `بعد انتهاء الفحص بالجسيمات المغناطيسية، تتبقى في القطعة كمية من المغناطيسية المتبقية (Residual Magnetism).
متى تكون إزالة المغنطة (Demagnetization) إلزامية؟
1. إذا كانت القطعة ستخضع لعمليات لحام كهربائي لاحقة؛ لأن المجال المغناطيسي المتبقي يسبب انحراف قوس اللحام (Arc Blow).
2. إذا كانت القطعة جزءاً من محرك أو تروس أو محامل دوارة (Bearings)؛ لأن المغناطيسية ستجذب برادة الحديد وتسبب تآكلاً حاداً وتلفاً ميكانيكياً.
3. إذا كانت القطعة ستركب في أنظمة ملاحية حساسة.
طريقة إزالة المغنطة:
يتم تعريض القطعة لمجال مغناطيسي متناوب (AC) أعلى من مجال التشبع، ثم تقليل شدة المجال تدريجياً وببطء إلى الصفر (عن طريق سحب القطعة ببطء بعيداً عن ملف التيار المتردد لمسافة مترين على الأقل).
التحقق من النجاح: قياس الفيض المتبقي بمقياس مغناطيسية (Field Indicator / Gaussmeter)؛ ويشترط عادة ألا يزيد المجال المتبقي عن ±3 Gauss (أو ±2 Gauss للتطبيقات الحرجة).`,
        contentEn: `Demagnetization is critical when parts undergo subsequent operations:
1. Downstream arc welding: Residual magnetism induces severe arc blow, preventing sound weld deposition.
2. Rotating machinery, bearings, and gears: Residual flux traps abrasive iron debris, causing rapid failure.
3. Proximity to magnetic compasses or aerospace avionics.
Method: Subject component to an alternating current field exceeding saturation, then smoothly decrease amplitude to zero (traversing component through an AC coil across >= 2 meters).
Verification: Calibrated gaussmeter must read <= +/-3 Gauss (+/-2 Gauss for critical aerospace components).`,
        keyPointsAr: [
          'انحراف قوس اللحام (Arc Blow) هو المؤشر الميداني الأكثر وضوحاً لوجود مغناطيسية متبقية عالية.',
          'الصلب الكربوني الصلب ذو الكربون العالي يملك احتفاظية عالية ويصعب إزالة مغنطته مقارنة بالحديد المطاوع.'
        ],
        keyPointsEn: [
          'Arc blow during welding is a primary indicator of excessive residual magnetism.',
          'High-carbon alloys exhibit high retentivity and coercive force, demanding stronger demagnetizing fields.'
        ],
        experimentId: 'exp-mt-flux-leakage',
        experimentFocus: 'demag'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: معايير القبول والرفض',
        chapterTitleEn: 'Chapter 6: Acceptance & Rejection Codes',
        pageTitleAr: 'حدود الرفض المعيارية في ASME Sec VIII وAWS D1.1',
        pageTitleEn: 'Code Rejection Thresholds: ASME Sec VIII & AWS D1.1',
        learningObjectivesAr: [
          'تطبيق معايير القبول في ASME Sec VIII Appendix 6 وAWS D1.1 للتمييز بين الشروخ والإشارات المقبولة.',
          'فهم التمييز بين الإشارة الخطية والمدورة والإشارات الناتجة عن تغير النفاذية عند حدود اللحام.',
          'التحقق من حدود القبول الخاصة بكل مواصفة وتوثيق أبعاد الدلالة بدقة.'
        ],
        learningObjectivesEn: [
          'Apply ASME Sec VIII Appendix 6 and AWS D1.1 acceptance thresholds for linear and rounded indications.',
          'Separate true discontinuities from metallurgical or permeability-change indications.',
          'Record accurate flaw dimensions and confirm governing edition clauses prior to release.'
        ],
        contentAr: `تُقرأ حدود رفض دلالات MT من نص الكود وإصداره، ويُذكر المصدر لكل رقم:
1) ASME Section VIII Div 1 (Appendix 6) — بالسياق الوارد في الإصدار المعتمد عقداً/تشغيلياً:
   - الدلالة ذات صلة (Relevant) إذا تجاوز طولها 1.5 ملم (1/16 بوصة).
   - تُرفض: الدلالة الخطية ذات صلة التي يزيد طولها عن 1.5 ملم (بما فيها الشروخ والتمزقات)، والدائرية ذات صلة التي يزيد قياسها عن 5 ملم (3/16 بوصة)، وأربع دلالات دائرية متراصفة أو أكثر تفصل بينها 1.5 ملم أو أقل من الحافة للحافة.
   - يُوثَّق في التقرير نوع الفحص ودرجة التنفيذ وحدود «ذات صلة» المطبقة فعلاً.
2) AWS D1.1 — القسم 6 من الإصدار المعتمد: قبول/رفض الشروخ يُقرأ من جدول القبول وبند الفئة (Static/Dynamic ونوع الوصلة) الخاص بالمشروع، لا من تعميم مطلق منفصل عن نص الجدول.
3) قبل الإصدار: الكود والإصدار، نوع الوصلة والخدمة، ومتطلبات المشروع — ولا يُدمج حد من مصدرين مختلفين في سطر واحد.`,
        contentEn: `MT rejection limits are read from the code text and its edition, with the source of every number stated:
1) ASME Section VIII Div 1 (Appendix 6) — within the scope of the contractually adopted edition:
   - A Relevant indication exceeds 1.5 mm (1/16 in) in length.
   - Reject: relevant linear indications over 1.5 mm (including cracks and tears), relevant rounded indications over 5 mm (3/16 in), and four or more aligned rounded indications separated by 1.5 mm or less edge-to-edge.
   - The report records the examination type, testing level and the relevance definition actually applied.
2) AWS D1.1 — Clause 6 of the adopted edition: crack acceptance/rejection is read from the acceptance table and the project's class (static/dynamic and joint type), not from an "under any circumstance" generalisation.
3) Before issuing: code and edition, joint type and service, and project requirements — never merge a limit from two sources into one sentence.`,
        keyPointsAr: [
          'رفض الشروخ في MT مشروط بنص الكود وإصداره ونوع الوصلة وفئتها؛ الحدود الرقمية تُقرأ من بند القبول المعمول به لا من ملخص عام.',
          'يجب تنظيف القطعة بعد الفحص لإزالة برادة الحديد لمنع تآكل السطح لاحقاً.'
        ],
        keyPointsEn: [
          'Crack rejection in MT is governed by the code text, its edition, joint type and class; numeric limits come from the applied acceptance clause, not a generic summary.',
          'Post-cleaning to remove residual particles is essential to avoid galvanic surface corrosion.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: أفضل الممارسات الميدانية',
        chapterTitleEn: 'Chapter 7: Field Best Practices',
        pageTitleAr: 'إرشادات مفتشي إنسكو للتحكم في الحاضنة والطلاء الأبيض',
        pageTitleEn: 'INSCO Field Best Practices for MT Inspection',
        learningObjectivesAr: [
          'تطبيق ضوابط السلامة الميدانية لتفادي الحرق القوسي (Arc Strikes) عند استخدام القضبان (Prods).',
          'ضبط تسلسل الفحص (الطريقة المستمرة vs المتبقية) ومراقبة سماكة الطلاء المسموح به.',
          'توثيق تقارير فحص MT كاملة تشمل نوع التيار، الوسط، الفحص بالاتجاهين، وإزالة المغنطة.'
        ],
        learningObjectivesEn: [
          'Prevent arc strikes and overheating damage when using prod contacts in the field.',
          'Select continuous vs. residual sequencing and verify coating-thickness limits.',
          'Document complete MT reports including current waveform, media, dual-direction scan, and demag check.'
        ],
        contentAr: `إرشادات فنية معتمدة من إنسكو:
1. استخدام الطلاء التبايني الأبيض (White Contrast Paint): عند فحص الأسطح الداكنة باستخدام الجسيمات المغناطيسية السوداء، ضع طبقة دهان تبايني بيضاء رقيقة جداً (لا تتجاوز 50 ميكرون / 2 mils)؛ لأن الدهان السميك يُضعف تسرب الفيض المغناطيسي ويُخفي العيوب.
2. تباعد أقطاب الحاضنة: اضبط المسافة بين ساقي الحاضنة بين 100 ملم إلى 150 ملم (4 إلى 6 بوصات) لتحقيق أعلى كثافة فيض ممكنة.
3. توقيت نثر الجزيئات: انثر الجسيمات المغناطيسية أثناء سريان التيار (Continuous Method)؛ ولا تقطع التيار إلا بعد استقرار الجسيمات بالكامل.
4. زاوية المسح المزدوج: قم بفحص كل منطقة بوضعين متعامدين بزاوية 90 درجة لضمان تقاطع خطوط الفيض مع الشروخ الطولية والعرضية.`,
        contentEn: `INSCO field protocols:
1. White Contrast Paint: When using black particles on dark steel, apply an ultra-thin layer (< 50 microns / 2 mils). Thick paint bridges and damps leakage fields.
2. Yoke Pole Spacing: Maintain pole spacing between 100-150 mm (4-6 inches) for maximum flux density.
3. Continuous Method: Apply particles while the current is energized. Never de-energize until particles have settled.
4. Orthogonal Dual Scan: Examine every joint with two passes rotated 90° apart to intercept longitudinal and transverse flaws.`,
        keyPointsAr: [
          'الدهان الأبيض السميك يسبب انخفاضاً حاداً في حساسية الفحص.',
          'طريقة المغنطة المستمرة (Continuous Method) أكثر حساسية بمراحل من طريقة المجال المتبقي (Residual Method).'
        ],
        keyPointsEn: [
          'Excessively thick contrast paint sharply degrades leakage field detection.',
          'Continuous magnetization provides drastically higher sensitivity than residual testing.'
        ]
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في فحص الجسيمات المغناطيسية',
        pageTitleEn: 'Magnetic Particle Testing Review Examination',
        learningObjectivesAr: [
          'تقييم فهم النظرية المغناطيسية، اختيار التيار، فحص الوسائط، وإزالة المغناطيسية.',
          'تطبيق شروط الفحص ومعايير القبول على سيناريوهات واقعية لفحص اللحامات والمسبوكات.',
          'تحديد النقاط الفنية المحتاجة إلى مراجعة قبل الاختبار العملي.'
        ],
        learningObjectivesEn: [
          'Evaluate understanding of flux leakage, current selection, media control, and demagnetization.',
          'Solve practical inspection and acceptance questions grounded in industrial MT standards.',
          'Identify areas needing reinforcement ahead of qualification testing.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لفحص الجسيمات المغناطيسية (MT) ومصفوفة المقارنة:
1. مقارنة تقنيات التمغنط والأساليب:
   - التيار المتردد AC يركّز المجال عند السطح (Skin Effect) بقدرة رفع 10 lbs (4.5 kg) لالتقاط شقوق السطح والكلال بأعلى حساسية، بينما التيار المستمر/المقوّم نصف موجياً HWDC يصل لأعماق تحت السطح بقدرة رفع 40 lbs (18.1 kg).
   - التمغنط الطولي (Coil / Yoke بين القطبين) يكشف الشقوق العرضية، والتمغنط الدائري (Head Shot / Prods / Central Conductor) يكشف الشقوق الطولية الموازية للمحور.
2. مثال حسابي محلول لعينة اختبار أنبوبية بملف تمغنط (Coil Shot):
   - عينة فولاذية طولها L = 300 mm وقطرها D = 75 mm، فتكون النسبة L/D = 300 / 75 = 4.
   - طبقاً لقاعدة الملف منخفض الملء (ASME Sec V Art 7): Ampere-Turns (NI) = 35,000 / (L/D + 2) = 35,000 / 6 ≈ 5,833 A-turns؛ فبملف من 5 لفات نحتاج تياراً ≈ 1,167 أمبير (مع التحقق بمؤشر اتجاه المجال Pie Gauge / QQI).
3. أبرز 3 أخطاء ميدانية:
   - الاعتماد على اتجاه تمغنط واحد فقط؛ يجب الفحص باتجاهين متعامدين تقريباً (تفاوت زاوية 45°–90°) لتفادي عمى التوازي.
   - تطبيق التيار بعد جفاف المعلق الرطب (Dry Method vs Wet Method) أو حرق الملامسات في الفحص بالأقطاب (Prod Arc Burns).
   - إهمال إزالة التمغنط (Demagnetization) قبل اللحام الميداني مما يسبب انحراف القوس الكهربائي (Arc Blow) أو التصاق برادة التآكل بالمحامل.`,
        contentEn: `Engineering Capstone Synthesis for Magnetic Particle Testing (MT):
1. Technique & Field Direction Matrix:
   - AC Yoke (10 lb / 4.5 kg lift check) concentrates surface flux via Skin Effect for sharp surface-breaking crack sensitivity; DC/HWDC (40 lb / 18.1 kg lift check) penetrates deeper subsurface discontinuities.
   - Longitudinal magnetization (Yoke/Coil) detects transverse flaws perpendicular to flux; circular magnetization (Head Shot/Prods/Central Conductor) detects axial longitudinal flaws.
2. Worked Numerical Calculation (Coil Shot on Tubular Specimen):
   - Steel bar L = 300 mm, D = 75 mm -> L/D = 4.
   - Per low-fill-factor coil rule: Ampere-Turns NI = 35,000 / (L/D + 2) = 35,000 / 6 = 5,833 A-turns. With a 5-turn coil, required current = 1,167 A, verified via Pie Gauge / QQI artificial flaw shims.
3. Top 3 Field Pitfalls:
   - Inspecting in a single direction; flaws parallel to magnetic flux lines produce zero leakage field.
   - Applying wet fluorescent bath after magnetizing current stops (residual method lower sensitivity) or creating copper/steel arc burns with prods.
   - Omitting demagnetization (< 3 Gauss residual) prior to weld repair, causing severe magnetic arc blow.`,
        keyPointsAr: [
          'تحقق من اتجاه وكثافة التدفق بمؤشر Pie Gauge أو شريحة QQI، ولا تكتفِ برفع الوزن الميت وحده عند تعقد الهندسة.',
          'الفحص بالفولاذ المقاوم للصدأ الأوستنيتي (FCC) غير ممكن بطريقة MT لانعدام النفاذية الفيرومغناطيسية.'
        ],
        keyPointsEn: [
          'Verify directional flux adequacy with Pie Gauge or QQI shims alongside daily yoke dead-weight checks.',
          'Non-ferromagnetic austenitic stainless steels (FCC) and aluminum alloys cannot be inspected via MT.'
        ],
        quizQuestion: {
          questionAr: 'ما هي قدرة الرفع الميكانيكية بالوزن الميت (Dead-Weight Lifting Power) المطلوبة لحاضنة التيار المتردد (AC Yoke) للتأكد من كفاءتها طبقاً لكود ASME Sec V Art 7؟',
          questionEn: 'What is the required dead-weight lifting capacity for an AC yoke per ASME Section V Article 7?',
          optionsAr: [
            '10 أرطال (4.5 كجم) عند مسافة التباعد القصوى بين الساقين',
            '40 رطلاً (18.1 كجم)',
            '1 رطل (0.45 كجم)',
            '100 رطل'
          ],
          optionsEn: [
            '10 lbs (4.5 kg) at maximum operating leg spacing',
            '40 lbs (18.1 kg)',
            '1 lb (0.45 kg)',
            '100 lbs'
          ],
          correctIndex: 0,
          explanationAr: 'ينص كود ASME Section V Article 7 وASTM E709 على أن حاضنات التيار المتردد (AC Yoke) يجب أن ترفع وزناً معيارياً لا يقل عن 10 أرطال (4.5 كجم)، بينما حاضنات التيار المستمر (DC Yoke) يلزمها رفع 40 رطلاً (18.1 كجم).',
          explanationEn: 'ASME Sec V Art 7 and ASTM E709 mandate that an AC yoke must lift a 10 lb (4.5 kg) certified test weight at the maximum pole spacing used during inspection.'
        }
      }
    ]
  };

export default textbook;
