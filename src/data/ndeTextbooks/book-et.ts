import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-et',
    discipline: 'ET',
    colorTheme: {
      primary: 'text-amber-300',
      gradient: 'from-[#2e2609] via-[#45380c] to-[#1c1705]',
      border: 'border-amber-400/40',
      badgeBg: 'bg-amber-400/20',
      badgeText: 'text-amber-200',
      accent: 'border-amber-400'
    },
    titleAr: 'المرجع الأكاديمي في فحص التيارات الدوامية (ET)',
    titleEn: 'Academic Textbook of Eddy Current Testing (ET)',
    subtitleAr: 'الحث الكهرومغناطيسي، عمق التغلغل القياسي، ومستوى الممانعة المركبة',
    subtitleEn: 'Electromagnetic Induction, Standard Depth of Penetration & Impedance Plane',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 6,
    applicableStandards: ['ASME Sec V Art 8', 'ASTM E243', 'ASTM E426', 'ISO 15549', 'ASME Sec XI'],
    coverSummaryAr: 'مرجع هندسي متخصص في فيزياء الحث الكهرومغناطيسي، قانون فاراداي ولينز، ظاهرة الظاهرة السطحية، عمق التغلغل القياسي δ، تحليل مستوى الممانعة المركبة، وفحص أنابيب المبادلات الحرارية.',
    coverSummaryEn: 'Specialized handbook covering electromagnetic induction, Faraday and Lenz laws, skin depth penetration delta, complex impedance plane phasor analysis, and heat exchanger tubing inspection.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: الحث الكهرومغناطيسي والظاهرة السطحية',
        chapterTitleEn: 'Chapter 1: Electromagnetic Induction & Skin Effect',
        pageTitleAr: 'قانون فاراداي ولينز وتوليد التيارات الدوامية في المعادن',
        pageTitleEn: 'Faraday & Lenz Laws: Generating Induced Eddy Currents',
        learningObjectivesAr: [
          'شرح قانونَي فاراداي ولينز وتولد التيارات الدوامية في المواد الموصلة عند تعرضها لمجال متردد.',
          'توضيح مفهوم الظاهرة السطحية (Skin Effect) وتأثرها بالتردد والموصلية والنفاذية المغناطيسية.',
          'تحديد نطاق تطبيقات ET ومحدوديتها في المواد غير الموصلة أو العيوب العميقة.'
        ],
        learningObjectivesEn: [
          'Explain Faraday’s and Lenz’s laws governing eddy current generation in conductors.',
          'Describe the skin effect and its dependence on frequency, conductivity, and permeability.',
          'State practical capabilities and limitations of ET regarding material conductivity and depth.'
        ],
        contentAr: `يعتمد فحص التيارات الدوامية (ET) على مبادئ الحث الكهرومغناطيسي:
1. قانون فاراداي: عند إمرار تيار متردد عالي التردد داخل ملف نحاسي (Coil)، يتولد حول الملف مجال مغناطيسي أولي متغير في الشدة والاتجاه.
2. توليد التيارات الدوامية: عندما يُوضع هذا الملف بالقرب من مادة موصلة للكهرباء (كالصلب، النحاس، الألومنيوم، التيتانيوم)، يقطع المجال الأولي إلكترونات المادة، مما يحث تيارات كهربائية دائرية مغلقة تشبه الدوامات المائية وتسمى التيارات الدوامية (Eddy Currents).
3. قانون لينز: تولد التيارات الدوامية المحتثة مجالاً مغناطيسياً ثانوياً معاكساً تماماً في اتجاهه للمجال الأولي للملف، مما يغير من ممانعة الملف الكلية (Impedance - Z).
4. كشف العيوب: عند مرور الملف فوق شرخ سطحي أو تآكل جداري، تعترض هذه العيوب مسار التيارات الدوامية فتقل شدتها ويتشوه مسارها، مما يغير الممانعة الكهربائية للملف فوراً وتظهر الإشارة على شاشة الجهاز.`,
        contentEn: `Eddy current testing exploits electromagnetic induction:
1. Faraday’s Law: AC current through a test coil creates an alternating primary magnetic field.
2. Induced Currents: Bringing this coil near a conductive workpiece induces closed circulating loops of eddy currents.
3. Lenz’s Law: Induced eddy currents generate a secondary opposing magnetic field, modifying coil electrical impedance (Z).
4. Flaw Detection: Surface cracks or wall loss interrupt the eddy current paths, shifting net coil impedance and displaying a defect indication on screen.`,
        keyPointsAr: [
          'لا تتطلب طريقة ET أي تلامس ميكانيكي مباشر أو سائل تلامس (Couplant-free).',
          'يمكن للفحص كشف العيوب من خلال طبقات الطلاء والدهان العازل بسماكات تصل إلى 2 ملم.'
        ],
        keyPointsEn: [
          'ET is a non-contact, couplant-free inspection technique.',
          'Capable of detecting surface-breaking cracks through intact non-conductive coatings and paint up to 2 mm thick.'
        ],
        formula: {
          latex: 'E = -N \\frac{d\\Phi}{dt}, \\quad Z = \\sqrt{R^2 + X_L^2}',
          descriptionAr: 'قانون فاراداي للقوة الدافعة الكهربائية الحثية والممانعة الكلية Z',
          descriptionEn: 'Faraday’s Law of induction and net probe impedance Z'
        }
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: التجربة التفاعلية الحية',
        chapterTitleEn: 'Chapter 2: Interactive Virtual Laboratory',
        pageTitleAr: 'معمل محاكاة عمق التغلغل القياسي (Skin Depth δ) ومستوى الممانعة',
        pageTitleEn: 'Standard Depth of Penetration (δ) & Phasor Plane Virtual Lab',
        learningObjectivesAr: [
          'استخدام المحاكاة التفاعلية لمراقبة تغير عمق التغلغل القياسي (δ) وتطور طور الإشارة.',
          'تحليل مسار النقطة على مستوى الممانعة المركبة (Impedance Plane) عند تغير المسافة أو وجود شرخ.',
          'مقارنة تأثير الترددات المنخفضة والعالية على التغطية الداخلية والتمييز السطحي.'
        ],
        learningObjectivesEn: [
          'Use the interactive lab to observe standard depth of penetration (δ) and phase rotation.',
          'Analyze complex impedance-plane trajectories produced by lift-off and simulated cracks.',
          'Compare low- vs. high-frequency excitation for thickness coverage vs. surface sensitivity.'
        ],
        contentAr: `شغّل المعمل التفاعلي أدناه لتحليل سلوك التيارات الدوامية داخل المعادن.
تحكم في تردد الفحص (Frequency) والتوصيلية الكهربائية للمعدن (Conductivity) والنفاذية المغناطيسية لمشاهدة منحنى اضمحلال التيارات الدوامية مع العمق ومسار زاوية الطور على مستوى الممانعة المركبة.`,
        contentEn: `Operate the interactive simulator below to analyze eddy current skin effect and phase analysis.
Adjust inspection frequency, metal conductivity (% IACS), and permeability to view exponential current decay curves and impedance plane flaw vectors.`,
        experimentId: 'exp-et-skin-depth',
        experimentFocus: 'skin_depth'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: عمق التغلغل القياسي',
        chapterTitleEn: 'Chapter 3: Standard Depth of Penetration',
        pageTitleAr: 'حساب عمق التغلغل القياسي (δ) وتأثير التردد',
        pageTitleEn: 'Standard Depth of Penetration (δ) Formulation',
        learningObjectivesAr: [
          'حساب عمق التغلغل القياسي δ = 503.3 √(ρ / (μr · f)) بالملليمتر ومقارنة المواد الموصلة المختلفة.',
          'تقدير زاوية فرق الطور (Phase Lag) عند أعماق مختلفة لتقدير عمق العيب بالنسبة لسمك الجدار.',
          'اختيار التردد التشغيلي الأمثل للفحص السطحي أو لتغطية كامل سمك أنبوب رقيق.'
        ],
        learningObjectivesEn: [
          'Calculate standard depth of penetration (δ) across non-ferromagnetic and alloyed metals.',
          'Estimate phase lag (θ ≈ x/δ rad) to differentiate surface from subsurface/OD flaws.',
          'Select operating frequency appropriate for target flaw depth and wall thickness.'
        ],
        contentAr: `بسبب ظاهرة الظاهرة السطحية (Skin Effect)، تتركز التيارات الدوامية بأعلى كثافة لها على السطح الخارجي للقطعة المفحوصة، ثم تتناقص شدتها أُسياً مع التعمق داخل المعدن.
عمق التغلغل القياسي (Standard Depth of Penetration - δ):
هو العمق الذي تنخفض عنده كثافة التيارات الدوامية إلى نحو 37% (أي 1/e) من قيمتها عند السطح الخارجي:
δ = 50 × √(ρ / (f × μ_r)) [ملم]
حيث:
- f: تردد الفحص بالهرتز (Hz).
- ρ: المقاومية الكهربائية للمعدن (µΩ·cm).
- μ_r: النفاذية المغناطيسية النسبية للمادة (تساوي 1 للمعادن غير المغناطيسية كالألومنيوم والنحاس والصلب الأوستنيتي المقاوم للصدأ).
القاعدة الهندسية:
- للكشف عن الشروخ السطحية الدقيقة جداً: نستخدم ترددات عالية جداً (من 100 kHz إلى 2 MHz) لتركيز الطاقة في السطح.
- للكشف عن التآكل والعيوب في الجدار الداخلي للأنابيب أو تحت السطح: نستخدم ترددات منخفضة (من 1 kHz إلى 50 kHz) لزيادة عمق الاختراق.`,
        contentEn: `Due to the skin effect, eddy current density is maximum at the surface and decays exponentially with depth.
Standard Depth of Penetration (delta):
Depth at which eddy current density drops to 37% (1/e) of its surface value:
delta = 50 * sqrt(resistivity / (f * relative_permeability)) [mm].
Engineering Rules:
- Fine surface cracks: High frequencies (100 kHz - 2 MHz) concentrate energy at the immediate surface.
- Subsurface and ID tube wall loss: Lower frequencies (1 kHz - 50 kHz) achieve deeper electromagnetic penetration.`,
        keyPointsAr: [
          'عمق التغلغل الفعال (Effective Depth of Penetration) يعادل نحو ثلاثة أضعاف عمق التغلغل القياسي (3δ)، حيث تنخفض كثافة التيار إلى 5%.',
          'المعادن المغناطيسية كالفولاذ الكربوني تملك نفاذية عالية جداً تجعل عمق التغلغل ضحلاً للغاية ما لم يتم استخدام مغنطة تشبع مستمرة (Magnetic Saturation).'
        ],
        keyPointsEn: [
          'Effective depth of penetration is ~3 * delta, where current density drops to ~5%.',
          'Ferromagnetic steel exhibits high permeability, restricting penetration to a paper-thin skin unless magnetically saturated with a strong DC bias.'
        ],
        formula: {
          latex: '\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} = 50 \\sqrt{\\frac{\\rho}{f \\cdot \\mu_r}} \\quad [\\text{mm}]',
          descriptionAr: 'معادلة عمق التغلغل القياسي للتيارات الدوامية بدلالة التردد والنفاذية والتوصيلية',
          descriptionEn: 'Standard depth of penetration formula delta'
        },
        experimentId: 'exp-et-skin-depth',
        experimentFocus: 'skin_depth'
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: تحليل مستوى الممانعة المركبة',
        chapterTitleEn: 'Chapter 4: Complex Impedance Plane Analysis',
        pageTitleAr: 'فهم زاوية الطور (Phase Lag) والتمييز بين العيوب والتوصيلية',
        pageTitleEn: 'Phase Lag Analysis & Separating Conductivity vs Lift-Off',
        learningObjectivesAr: [
          'تحليل مستوى الممانعة المركبة (R vs XL) وفصل إشارات Lift-Off عن تغير الموصلية والشروخ.',
          'تفسير تأثير الدوران الطوري لضبط اتجاه إشارة الضوضاء السطحية على المحور الأفقي.',
          'تقييم معامل الامتلاء (Fill Factor) ودوره في استقرار الحساسية داخل المجسات الحلقية.'
        ],
        learningObjectivesEn: [
          'Interpret R vs. XL impedance-plane displays to separate lift-off, conductivity, and crack signals.',
          'Apply phase rotation to align unwanted surface/lift-off noise along the horizontal axis.',
          'Evaluate fill factor impacts on signal-to-noise ratio in encircling and bobbin coils.'
        ],
        contentAr: `تُعرض إشارات أجهزة التيارات الدوامية الحديثة على شاشة مستوى الممانعة المركبة (Impedance Plane Display):
- المحور الأفقي يمثل المقاومة الأومية (Resistance - R).
- المحور الرأسي يمثل الممانعة الحثية (Inductive Reactance - X_L).
كل تغيير في حالة القطعة المفحوصة يُحدث إزاحة مميزة لنقطة الاتزان على الشاشة:
1. إشارة الرفع والابتعاد (Lift-Off Vector):
   - تحدث عند ابتعاد المحول عن سطح القطعة، وتتحرك في زاوية محددة. يتم تدوير الشاشة برمجياً بحيث يصبح خط الرفع أفقياً تماماً، لتفادي الخلط بينه وبين إشارات العيوب!
2. زاوية الطور وتأخر الطور (Phase Lag):
   - مع تعمق التيارات الدوامية في المعدن، تتأخر زاوية طورها.
   - هذا التأخر يسمح للمفتش بالتمييز بدقة متناهية بين الشروخ السطحية الخارجية (OD Flaws) والعيوب في الجدار الداخلي (ID Flaws)، وقياس عمق الشق بمقدار زاوية الطور.
3. التوصيلية الكهربائية:
   - تغير التوصيلية يتحرك على طول منحنى التوصيلية، ويُستخدم في فرز السبائك والتحقق من المعالجة الحرارية.`,
        contentEn: `Modern ET instruments display signals on a complex impedance plane (R vs XL axes):
1. Lift-Off Vector: Movement away from the surface shifts impedance in a characteristic direction. Phase rotation is adjusted during calibration to place the lift-off vector horizontally, preventing false defect calls.
2. Phase Lag Sizing: As eddy currents diffuse into the material, their phase angle shifts proportionally with depth. This phase angle lag allows precise discrimination between Outer Diameter (OD) and Inner Diameter (ID) flaws.
3. Conductivity Curve: Shifts along the conductivity locus enable rapid alloy sorting and heat treatment verification.`,
        keyPointsAr: [
          'تدوير زاوية الطور (Phase Rotation) هو الخطوة الأولى في معايرة أي جهاز تيارات دوامية.',
          'العيوب السطحية تعطي إشارة عمودية تقريباً على خط الرفع، مما يوفر أقصى نسبة إشارة إلى ضوضاء (SNR).'
        ],
        keyPointsEn: [
          'Phase angle rotation is the primary step in eddy current calibration.',
          'Surface flaws project orthogonal to the horizontal lift-off vector, maximizing signal-to-noise ratio.'
        ],
        experimentId: 'exp-et-impedance-phase',
        experimentFocus: 'phase_liftoff'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: فحص أنابيب المبادلات الحرارية',
        chapterTitleEn: 'Chapter 5: Heat Exchanger Tubing Inspection',
        pageTitleAr: 'مجسات البوبين (Bobbin Probes) وفحص أنابيب الغلايات والمكثفات',
        pageTitleEn: 'Bobbin Probe Testing in Boilers & Shell-and-Tube Exchangers',
        learningObjectivesAr: [
          'تنفيذ خطوات فحص أنابيب المبادلات الحرارية والغلايات بمجسات Bobbin من المعايرة حتى التحليل.',
          'تمييز إشارات ألواح الدعم (Tube Support Plates) والتآكل الخارجي والداخلي والانبعاج.',
          'فهم دور المجسات الدوارة (MRPC) والمصفوفية (ECA) في توصيف الشقوق المحيطية والطولية.'
        ],
        learningObjectivesEn: [
          'Outline heat-exchanger bobbin-probe inspection workflow from calibration to data review.',
          'Distinguish tube support plate signals from ID/OD wall loss and pitting indications.',
          'Explain when rotating (MRPC) or array (ECA) probes supplement bobbin-coil screening.'
        ],
        contentAr: `يُعد فحص أنابيب المبادلات الحرارية والمكثفات في مصافي النفط ومحطات الطاقة أحد أهم التطبيقات الصناعية لطريقة ET:
- نوع المجس: يُستخدم مجس داخلي أسطواني (Bobbin Probe / Internal Diameter Probe) يُدفع داخل الأنابيب غير المغناطيسية (كسبائك النحاس، التيتانيوم، والإنكونيل، والصلب الأوستنيتي).
- المعايرة القياسية (ASME Section V Article 8):
  * يتم استخدام أنبوب معايرة قياسي (Calibration Standard Tube) يحتوي على عيوب مصنعة معروفة الأبعاد بدقة:
    1. ثقب كامل نافذ في الجدار (Through-wall Hole 100%).
    2. تفريغ دائري خارجي بنسبة 20% و40% من سماكة الجدار (Flat Bottom Holes / Outer Ring).
    3. تفريغ دائري داخلي بنسبة 20% من السماكة.
    4. حلقة داعمة تحاكي صفيحة التثبيت (Support Plate Simulation).
- التقييم التفاضلي (Differential Mode): يرصد التغيرات الموضعية المفاجئة كالشقوق والتآكل النقطي (Pitting).
- التقييم المطلق (Absolute Mode): يرصد التآكل المنتظم التدريجي وانخفاض السماكة على طول الأنبوب.`,
        contentEn: `Inspection of heat exchanger tubing in refineries and power plants:
- Bobbin Probes: Internal diameter coils propelled through non-magnetic tubing (Cu-Ni, Titanium, Inconel, 316L).
- ASME Sec V Article 8 Calibration Standard:
  Tubing standard with EDM-machined reference flaws:
  1. 100% Through-wall hole.
  2. 20% and 40% OD flat-bottom holes.
  3. 20% ID groove.
  4. External carbon steel ring simulating tube support plates.
- Differential Coil Mode: Detects localized, abrupt defects like pitting and fretting cracks.
- Absolute Coil Mode: Detects gradual wall thinning and erosion wear.`,
        keyPointsAr: [
          'تحديد موقع العيب بالنسبة لألواح التثبيت (Support Plates) حاسم لمنع الخلط بين إشارة اللوح والعيوب.',
          'سرعة سحب المجس يجب أن تكون ثابتة (حوالي 1 m/s) باستخدام مسدس سحب آلي (Pusher-Puller).'
        ],
        keyPointsEn: [
          'Differentiating baffle/support plate signals from flaws requires multi-frequency mixing.',
          'Probe pull speed must remain constant (~1 m/s) using mechanical automated pullers.'
        ],
        experimentId: 'exp-et-probes-liftoff',
        experimentFocus: 'bobbin'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: معايير القبول والرفض',
        chapterTitleEn: 'Chapter 6: Acceptance & Rejection Codes',
        pageTitleAr: 'تقييم أنابيب المبادلات الحرارية وقرار سد الأنابيب',
        pageTitleEn: 'Heat Exchanger Tube Evaluation and Plugging Disposition',
        learningObjectivesAr: [
          'تطبيق منحنيات المعايرة لقياس نسبة الفقد في السمك (% Wall Loss) وتصنيف حالة الأنبوب.',
          'فهم معايير قرار سد الأنبوب (Plugging Criteria) وفق ASME Sec V Art 8 ومواصفة المالك.',
          'توثيق خرائط الأنابيب (Tube Maps) وربط كل قراءة بموقعها الهندسي داخل المبادل.'
        ],
        learningObjectivesEn: [
          'Apply phase-to-depth calibration curves to size percentage wall loss in heat-exchanger tubes.',
          'Explain tube plugging disposition criteria under ASME Sec V Art 8 and owner specs.',
          'Prepare traceable tubesheet maps linking each recorded indication to exact tube coordinates.'
        ],
        contentAr: `لا توجد نسبة فقد جدار واحدة تصلح كحد قبول عام لكل أنابيب المبادلات. قرار استمرار الخدمة أو سد الأنبوب يعتمد على نوع المبادل، مادة الأنبوب، آلية التلف، ضغط وحرارة التشغيل، خصائص المائع، طريقة الفحص ودقتها، ومواصفة المصنع/المالك والكود الحاكم. يجب أن يحدد التقييم الهندسي الحد الأدنى للسماكة ومعدل التآكل والهوامش المطلوبة، ثم يوثق قرار الإصلاح أو السد أو الاستبدال. أي شق أو تسرب أو تلف موضعي حاد يستلزم تقييماً فورياً وفق إجراء الموقع، ولا يُستنتج قرار السد من عمق العيب وحده.`,
        contentEn: `There is no single wall-loss percentage that serves as a universal acceptance limit for all heat-exchanger tubes. Continued service, plugging or replacement depends on exchanger type, tube material, damage mechanism, operating pressure and temperature, fluid, examination method and sizing uncertainty, manufacturer/owner specification, and governing construction or in-service code. The engineering assessment must establish minimum required thickness, corrosion rate and margins, then document the disposition. Cracking, leakage or severe localized damage requires prompt evaluation under the site procedure; plugging is not decided from depth alone.`,
        keyPointsAr: [
          'لا توجد نسبة فقد جدار عامة تصلح لجميع المبادلات أو الخدمات.',
          'قرار السد أو الاستمرار يتطلب تقييم السماكة والآلية والكود ومواصفة المالك.'
        ],
        keyPointsEn: [
          'No single wall-loss percentage applies to every exchanger or service.',
          'Plugging or continued service requires an assessment of thickness, damage mechanism, code and owner specification.'
        ],
        experimentId: 'exp-et-applications-crack-tube',
        experimentFocus: 'tube_plugging'
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: أفضل الممارسات الميدانية',
        chapterTitleEn: 'Chapter 7: Field Best Practices',
        pageTitleAr: 'إرشادات خبراء إنسكو للمعايرة وتقنية المزج متعدد الترددات',
        pageTitleEn: 'INSCO Best Practices: Multi-Frequency Mixing in Tubing',
        learningObjectivesAr: [
          'تطبيق تقنية الدمج متعدد الترددات (Multi-Frequency Mixing) لإزالة إشارة ألواح الدعم والحواجز.',
          'ضبط التحقق الدوري من المعايرة أثناء الفحص لمراقبة انجراف الإشارة أو تآكل المجس.',
          'إدارة سجلات الفحص الرقمية لضمان قابلية المراجعة المستقلة من Level III.'
        ],
        learningObjectivesEn: [
          'Apply multi-frequency mixing concepts to suppress support-plate and baffle interference.',
          'Maintain periodic calibration verification checks to catch probe wear or drift.',
          'Archive raw digital ET files to enable independent Level III audit and re-evaluation.'
        ],
        contentAr: `إرشادات إنسكو الميدانية في فحص التيارات الدوامية:
1. تقنية المزج متعدد الترددات (Multi-Frequency Mixing):
   - عند فحص الأنابيب بالقرب من ألواح التثبيت (Support Plates)، تُحدث لوحة الدعم الفولاذية إشارة هائلة تُغطي على أي شروخ تحتها.
   - أفضل ممارسة: استخدام قناتين تردديتين ومزجهما برمجياً (Mix Channel) لطرح وإلغاء إشارة صفيحة التثبيت تماماً، مما يكشف الشروخ والتآكل المختبئ تحتها بوضوح ناصع!
2. التحقق الدوري من المعايرة:
   - مرر مجس البوبين في أنبوب المعايرة القياسي كل 2 إلى 4 ساعات وبداية ونهاية كل وردية عمل للتحقق من زوايا الطور وحساسية السعة.
3. نظافة الأنابيب الداخلية:
   - يجب غسيل الأنابيب بضغط الماء العالي (Hydro-blasting) وتجفيفها قبل إدخال المجس؛ لأن الرواسب الكلسية والشوائب تُعيق حركة المجس وتسبب ضوضاء في الإشارة.`,
        contentEn: `INSCO certified best practices:
1. Multi-Frequency Mixing: Steel tube support plates generate massive signals obscuring flaws. Modern practice mixes a secondary frequency to subtract and eliminate the plate signal, exposing hidden cracks.
2. Calibration Verification: Pass probe through the calibration tube standard every 2-4 hours to confirm phase angle and gain integrity.
3. Tube Pre-cleaning: High-pressure hydro-blasting prior to inspection removes internal scale and debris that cause probe jamming and false signal noise.`,
        keyPointsAr: [
          'المزج الترددي (Mixing) يُمكّن من كشف التآكل تحت ألواح التثبيت بنسبة دقة تفوق 95%.',
          'استخدام أقطار مجسات متطابقة مع القطر الداخلي للأنبوب لتقليل تأثير التذبذب الحركي (Probe Wobble).'
        ],
        keyPointsEn: [
          'Frequency mixing delivers >95% flaw detectability under support baffles.',
          'Selecting optimal probe fill-factor minimizes wobbling noise.'
        ],
        experimentId: 'exp-et-advanced-multifreq-pec-rft',
        experimentFocus: 'multifreq_mix'
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في فحص التيارات الدوامية',
        pageTitleEn: 'Eddy Current Testing Review Examination',
        learningObjectivesAr: [
          'تقييم فهم الحث الكهرومغناطيسي، حساب عمق التغلغل، ومستوى الممانعة المركبة.',
          'تطبيق مهارات تفسير إشارات المبادلات الحرارية وقرارات الصيانة في أسئلة مراجعة شاملة.',
          'تحديد المجالات التي تحتاج تمارين إضافية على الدمج متعدد الترددات وتحليل الطور.'
        ],
        learningObjectivesEn: [
          'Assess mastery of induction physics, skin-depth math, and impedance-plane interpretation.',
          'Apply tubing evaluation and plugging concepts to structured review questions.',
          'Identify topics requiring further practice on multi-frequency mixing and phase sizing.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لفحص التيارات الدوامية (ET) ومصفوفة المقارنة:
1. مصفوفة اختيار التردد والمجسات (ASME Sec V Art 8 & Art 17):
   - تردد عالٍ (100–500 kHz) لفحص شقوق السطح وقياس سماكة الطلاء غير الموصل.
   - تردد متوسط مع مزج متعدد الترددات (Bobbin + Rotating Array) لأنابيب المبادلات الحرارية غير المغناطيسية لطرح إشارة لوح التثبيت.
   - تقنية RFT / NFT / PEC: فحص الأنابيب الكربونية المغناطيسية أو الفولاذ المعزول حرارياً (CUI) حيث يفشل التيار الدوامي التقليدي لارتفاع النفاذية μ_r.
2. مثال حسابي محلول لعمق التغلغل القياسي وزاوية الطور:
   - أنبوب ستانلس ستيل 304 (مقاومية ρ = 72 uΩ·cm، نفاذية نسبية μ_r = 1.0) عند تردد f = 100 kHz:
     δ = 50 · sqrt(72 / (100,000 × 1.0)) = 50 · sqrt(0.00072) ≈ 1.34 mm؛ وعند عمق 3δ تنخفض كثافة التيار إلى ~5% (حد الاختراق الفعال).
   - عيب داخلي ID يسبق عيب خارجي OD في زاوية الطور على مستوى المعاوقة، ووفق API 510 يُسد الأنبوب عند >= 40% فقدان جدار أو أي شَقّ.
3. أبرز 3 أخطاء ميدانية:
   - إهمال عزل إشارة رفع المجس (Lift-off) في زاوية الطور الأفقية مما يخلط بين ترنح المجس والعيوب السطحية.
   - استخدام مجس Bobbin قياسي لفحص شقوق محيطية (Circumferential Cracks) لا تقطع خطوط التيار الدوامي؛ مما يستلزم مجساً دواراً أو مصفوفة ECA.
   - تشغيل ET تقليدي على فولاذ فيرومغناطيسي دون تشبع مغناطيسي كافٍ أو تحوّل إلى RFT/PEC.`,
        contentEn: `Engineering Capstone Synthesis for Eddy Current Testing (ET):
1. Frequency & Technique Selection Matrix (ASME Sec V Art 8 / Art 17):
   - High frequency (100-500 kHz) targets tight surface cracks and non-conductive paint lift-off thickness.
   - Multi-frequency Bobbin + Array mixing screens non-ferromagnetic heat-exchanger tubes while cancelling support plate interference.
   - RFT / NFT / PEC handle ferromagnetic carbon-steel tubing and insulated CUI screening where high permeability restricts standard ET depth.
2. Worked Numerical Calculation (Standard Depth of Penetration delta):
   - 304 Stainless Steel (resistivity rho = 72 uOhm*cm, mu_r = 1.0) at f = 100 kHz:
     delta = 50 * sqrt(72 / (100,000 * 1.0)) = 1.34 mm; effective detection depth reaches ~3 * delta = 4.0 mm (5% field strength).
   - ID flaws show smaller phase lag than OD flaws; tubes with >= 40% wall loss or any crack require mechanical plugging.
3. Top 3 Field Pitfalls:
   - Failing to align Lift-Off horizontal on the impedance plane before flaw calibration, masking probe wobble errors.
   - Relying on standard axial Bobbin probes for circumferential cracks (induced loops run parallel to circumferential cracks; rotating/array coils are required).
   - Inspecting ferromagnetic tubes without saturation or RFT, causing severe permeability noise.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: تذكّر أن زيادة التردد تقلل عمق التغلغل δ وتزيد زاوية الفصل الطوري بين عيوب ID وOD.',
          'معدل الملء الهندسي للمجس (Fill Factor = d_probe² / d_tube²) يجب أن يكون مرتفعاً (~80%+) لتقليل تشويش الترنح.'
        ],
        keyPointsEn: [
          'Exam takeaway: raising test frequency reduces penetration depth delta while expanding phase separation between ID and OD defects.',
          'Maintain high probe Fill Factor (>= 0.80) and verify calibration standards at 2-4 hr intervals.'
        ],
        quizQuestion: {
          questionAr: 'ماذا يُمثل عمق التغلغل القياسي للتيارات الدوامية (Standard Depth of Penetration - δ)؟',
          questionEn: 'What does the Standard Depth of Penetration (delta) represent in eddy current testing?',
          optionsAr: [
            'العمق الذي تنخفض عنده كثافة التيارات الدوامية إلى 37% (1/e) من قيمتها عند السطح الخارجي',
            'أقصى عمق يمكن أن يصل إليه أي شعاع صوتي',
            'سماكة طبقة الطلاء الخارجي فقط',
            'العمق الذي تنعدم عنده الممانعة الكهربائية تماماً لتصبح صفراً'
          ],
          optionsEn: [
            'The depth where eddy current density drops to 37% (1/e) of its surface value',
            'The absolute maximum reach of ultrasonic sound',
            'The surface paint thickness only',
            'The depth where electrical impedance becomes zero'
          ],
          correctIndex: 0,
          explanationAr: 'عمق التغلغل القياسي δ هو العمق الفيزيائي الذي تتراجع عنده كثافة التيارات الدوامية المحتثة إلى 37% (أو 1/e) من قيمتها الابتدائية عند السطح الخارجي بفعل المقاومة وظاهرة الظاهرة السطحية.',
          explanationEn: 'Standard depth of penetration delta is the depth at which eddy current density decreases to 1/e (~37%) of its surface magnitude due to skin effect.'
        }
      }
    ]
  };

export default textbook;
