import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-materials',
    discipline: 'MATERIALS',
    colorTheme: {
      primary: 'text-orange-400',
      gradient: 'from-[#381c07] via-[#52290a] to-[#211004]',
      border: 'border-orange-500/40',
      badgeBg: 'bg-orange-500/20',
      badgeText: 'text-orange-300',
      accent: 'border-orange-400'
    },
    titleAr: 'المرجع الأكاديمي في علم المواد وتشكيل العيوب (Materials & Flaws)',
    titleEn: 'Academic Textbook of Materials Science & Flaw Formation',
    subtitleAr: 'البنى البلورية، مخطط Fe-C، عيوب السباكة والتشكيل، وآليات تلف API 571',
    subtitleEn: 'Crystal Lattices, Fe-C Phase Diagram, Manufacturing Flaws & API 571 Damage',
    edition: 'الإصدار التعليمي - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 8,
    applicableStandards: ['API 571', 'ASME Sec IX', 'ASTM A370', 'API 579 FFS', 'NACE MR0175'],
    coverSummaryAr: 'مرجع علمي عميق يربط بين البنية المجهرية للمعادن وتكوين العيوب الصناعية: الشبكات البلورية (BCC, FCC, HCP)، مخطط طور الحديد والكربون، عيوب السباكة واللحام، وآليات التآكل والتلف أثناء الخدمة في مصافي النفط.',
    coverSummaryEn: 'Definitive engineering textbook connecting metallurgy to NDT flaw formation: crystal lattices, Fe-C equilibrium diagram, casting and welding flaws, and refinery in-service damage mechanisms per API 571.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: البنى البلورية ومخطط الحديد والكربون',
        chapterTitleEn: 'Chapter 1: Crystal Lattices & Fe-C Diagram',
        pageTitleAr: 'الشبكات البلورية ومراحل تحول الصلب (أوستنيت، فيريت، مارتنسيت)',
        pageTitleEn: 'BCC, FCC, BCT Crystal Structures & Steel Phase Transformations',
        learningObjectivesAr: [
          'التمييز بين البنى البلورية (BCC وFCC وBCT) وربطها باللدونة والصلادة وسلوك الكسر في الفولاذ.',
          'قراءة التحولات الأساسية على مخطط الحديد-كربون (الفريت، الأوستنيت، البرليت، والمارتنزيت).',
          'تفسير علاقة نسبة الكربون والبنية المجهرية بقابلية اللحام ومخاطر التشقق الهش.'
        ],
        learningObjectivesEn: [
          'Distinguish BCC, FCC, and BCT crystal structures and link them to ductility and hardness.',
          'Identify key phase regions on the Fe-C diagram (ferrite, austenite, pearlite, martensite).',
          'Relate carbon content and microstructure to weldability and brittle-fracture susceptibility.'
        ],
        contentAr: `تتكون المعادن في حالتها الصلبة من ترتيب هندسي ذري منتظم يُسمى الشبكة البلورية (Crystal Lattice):
1. المكعب ممركز الجسم (Body-Centered Cubic - BCC):
   - بنية ذرات الحديد في درجات الحرارة العادية (طور الفيريت Ferrite / α-iron).
   - يمتاز بصلادة جيدة ومغناطيسية قوية، ولكنه يتعرض لظاهرة التحول الهش عند درجات الحرارة المنخفضة (Ductile-to-Brittle Transition Temperature - DBTT).
2. المكعب ممركز الأوجه (Face-Centered Cubic - FCC):
   - بنية ذرات الحديد عند درجات الحرارة المرتفعة أعلى من 912°م (طور الأوستنيت Austenite / γ-iron) وكذلك الفولاذ الأوستنيتي المقاوم للصدأ (304 / 316L).
   - يمتاز بممطولية فائقة ومقاومة ممتازة للصدمات حتى درجات الصفر المطلق، وهو غير فيرومغناطيسي.
3. الرباعي ممركز الجسم (Body-Centered Tetragonal - BCT):
   - بنية طور المارتنسيت (Martensite) الناتج عن التبريد الفجائي السريع (Quenching) من طور الأوستنيت؛ حيث تنحبس ذرات الكربون مسببة إجهادات داخلية هائلة وصلادة فائقة وهشاشة حادة تستلزم المراجعة الحرارية (Tempering) والمعالجة بعد اللحام (PWHT).`,
        contentEn: `Solid metals solidify into repeating atomic lattices:
1. Body-Centered Cubic (BCC): Room temperature ferrite (alpha-iron). Highly magnetic, exhibiting ductile-to-brittle transition at low temperatures.
2. Face-Centered Cubic (FCC): High temperature austenite (gamma-iron) and 300-series stainless steels. Non-magnetic, highly ductile, excellent cryogenic toughness.
3. Body-Centered Tetragonal (BCT): Martensite formed by rapid quenching from austenite. Trapped carbon atoms distort the lattice, producing extreme hardness and severe brittleness, demanding tempering and PWHT.`,
        keyPointsAr: [
          'الفولاذ المقاوم للصدأ الأوستنيتي (FCC) غير مغناطيسي ولا يمكن فحصه بالجسيمات المغناطيسية (MT).',
          'التسخين المسبق (Preheat) يبطئ معدل التبريد ويمنع تشكل طور المارتنسيت الهش المسبب للشروخ الباردة.',
          'مخطط WRC-1992 يحسب رقم الفيريت (FN) في لحام الفولاذ المقاوم للصدأ الأوستنيتي بدلالة مكافئ الكروم والنيكل (Cr_eq / Ni_eq) للحفاظ على 5–12 FN ومنع تشققات التصلد الساخنة وهشاشة طور سيجما.'
        ],
        keyPointsEn: [
          'Austenitic stainless steels (FCC) are non-magnetic, ruling out magnetic particle testing (MT).',
          'Preheating retards cooling rates, preventing formation of crack-susceptible martensite.',
          'WRC-1992 Ferrite Number (FN) diagrams balance Cr_eq and Ni_eq in stainless welds (target 5-12 FN) to prevent hot solidification cracking and sigma-phase embrittlement.'
        ],
        experimentId: 'exp-materials-phase-lab',
        experimentFocus: 'ferrite_pmi'
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: التجربة التفاعلية الحية',
        chapterTitleEn: 'Chapter 2: Interactive Virtual Laboratory',
        pageTitleAr: 'معمل استكشاف مخطط طور الحديد والكربون ومراحل المعالجة الحرارية',
        pageTitleEn: 'Iron-Carbon Phase Diagram & Heat Treatment Virtual Lab',
        learningObjectivesAr: [
          'تشغيل محاكي مخطط الحديد-كربون لتتبع تحولات الأطوار مع تغير نسبة الكربون ودرجة الحرارة.',
          'مقارنة تأثير سرعة التبريد على تكوّن البرليت مقابل المارتنزيت الهش.',
          'تفسير نتائج المعالجة الحرارية (التلدين، التطبيع، التبريد السريع، والمراجعة) عملياً.'
        ],
        learningObjectivesEn: [
          'Operate the Fe-C virtual lab to track phase transitions across carbon content and temperature.',
          'Compare cooling-rate effects producing soft pearlite vs. hard untempered martensite.',
          'Predict practical outcomes of annealing, normalizing, quenching, and tempering cycles.'
        ],
        contentAr: `شغّل المعمل التفاعلي أدناه لدراسة تحولات البنية المجهرية للصلب.
تحكم في درجة الحرارة ونسبة الكربون (Carbon %) وشاهد تحول الفيريت والبيرلايت إلى أوستنيت ومارتنسيت، وتعرف على نطاقات درجات حرارة التسخين والمعالجة الحرارية بعد اللحام PWHT.`,
        contentEn: `Operate the interactive simulator below to explore steel phase transformations.
Adjust temperature and carbon content to observe microstructural transitions from ferrite/pearlite to austenite and martensite, highlighting PWHT stress relief bands.`,
        experimentId: 'exp-materials-phase-lab',
        experimentFocus: 'phase_diagram'
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: عيوب السباكة والدرفلة والتشكيل',
        chapterTitleEn: 'Chapter 3: Casting, Forging & Rolling Discontinuities',
        pageTitleAr: 'تصنيف العيوب المتأصلة والتشكيلية: الانكماش، الصفائحية، والتطبق',
        pageTitleEn: 'Inherent & Wrought Flaws: Shrinkage Cavities, Seams, Laminations',
        learningObjectivesAr: [
          'تصنيف عيوب السباكة والتشكيل والدرفلة (تجاويف الانكماش، الثنيات، والرقائق الطبقية).',
          'ربط كل عيب بمرحلة التصنيع المسببة له وبموقعه المتوقع داخل القطعة المعدنية.',
          'اختيار طريقة الفحص غير الإتلافي الأنسب لاكتشاف العيوب الموروثة والمشكّلة.'
        ],
        learningObjectivesEn: [
          'Classify casting, forging, and rolling discontinuities (shrinkage cavities, seams, laminations).',
          'Trace each discontinuity back to its originating metallurgical or forming process.',
          'Map suitable NDT methods for detecting inherent vs. wrought manufacturing flaws.'
        ],
        contentAr: `تنشأ الانقطاعات خلال السباكة أو الدرفلة أو التشكيل أو اللحام، ويجب وصف شكلها وموقعها واتجاهها قبل اختيار طريقة الفحص. هذا الملخص يقدم التصنيف المعدني العام فقط؛ أما مورفولوجيا عيوب اللحام المستوية والحجمية وكيفية ربطها بطرق الفحص فتُشرح في المرجع المتخصص للحام.`,
        contentEn: `Discontinuities originate during casting, rolling, forming or welding. Describe morphology, location and orientation before selecting an examination method. This page provides the materials-science classification; weld-specific planar and volumetric flaw morphology and its NDT interpretation are covered in the dedicated welding reference.`,
        relatedReferences: [{ bookId: 'book-welding-codes', pageNumber: 2, labelAr: 'التصنيف التفصيلي لعيوب اللحام', labelEn: 'Detailed weld discontinuity classification' }],
        keyPointsAr: [
          'يُحدد اتجاه الانقطاع وموقعه وطبيعته المعدنية قبل اختيار طريقة الفحص.',
          'قد تتطلب الانقطاعات الصفائحية فحصاً موجهاً للحزمة الصوتية بحسب اتجاهها وهندسة الجزء.'
        ],
        keyPointsEn: [
          'Describe discontinuity morphology, orientation and location before selecting an examination method.',
          'Laminations may require beam directions selected for the flaw orientation and component geometry.'
        ]
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: موسوعة عيوب اللحام الشاملة',
        chapterTitleEn: 'Chapter 4: Comprehensive Welding Flaws Catalog',
        pageTitleAr: 'شروخ الهيدروجين، نقص الانصهار، ونقص التغلغل',
        pageTitleEn: 'Hydrogen Induced Cracking, Lack of Fusion & Lack of Penetration',
        learningObjectivesAr: [
          'تشخيص عيوب اللحام الرئيسية (التشقق الهيدروجيني، عدم الانصهار، نقص التغلغل، والخبث).',
          'شرح الشروط الثلاثة لحدوث التشقق البارد المستحث بالهيدروجين (HIC) وطرق منعه.',
          'التمييز بين العيوب المستوية عالية الخطورة والعيوب الحجمية لتحديد أولوية الفحص والرفض.'
        ],
        learningObjectivesEn: [
          'Diagnose major weld flaws including HIC, lack of fusion, lack of penetration, and slag.',
          'Explain the three prerequisites for hydrogen-induced cold cracking and prevention controls.',
          'Contrast planar vs. volumetric discontinuities in terms of stress concentration and risk.'
        ],
        contentAr: `قد تتكون في اللحام انقطاعات مستوية أو حجمية، مثل الشروخ الهيدروجينية ونقص الانصهار ونقص التغلغل. يجب وصف موقعها واتجاهها وشكلها، ثم اختيار طريقة فحص قادرة على إظهارها. هذا الملخص يعرّف أمثلة شائعة فقط؛ ويُراجع التصنيف التفصيلي ومورفولوجيا العيوب في مرجع فحص اللحام، بينما يشرح كل كتاب NDT مظهر العيب بالطريقة الخاصة به.`,
        contentEn: `Welds may contain planar or volumetric discontinuities, including hydrogen cracking, lack of fusion and incomplete penetration. Describe their location, orientation and morphology before selecting an examination method capable of revealing them. This is an introductory overview; detailed weld-flaw classification belongs in the welding reference, while each NDT volume explains the method-specific appearance.`,
        relatedReferences: [{ bookId: 'book-welding-codes', pageNumber: 2, labelAr: 'مرجع تصنيف عيوب اللحام', labelEn: 'Weld discontinuity classification reference' }],
        keyPointsAr: [
          'توقيت الفحص المتأخر للشروخ الهيدروجينية يتحدد بالمادة والهيدروجين المنتشر والإجراء ومواصفة المشروع.',
          'حدود القبول تُراجع وفق كود الإنشاء وإصداره ونوع الوصلة والخدمة.'
        ],
        keyPointsEn: [
          'Delayed hydrogen-cracking examination timing depends on material, diffusible hydrogen, procedure and project specification.',
          'Acceptance criteria must be checked against the construction code edition, joint type and service.'
        ]
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: آليات التلف أثناء الخدمة (API 571)',
        chapterTitleEn: 'Chapter 5: In-Service Damage Mechanisms (API 571)',
        pageTitleAr: 'التآكل تحت العزل CUI، التآكل الإجهادي SCC، والهجوم الهيدروجيني HTHA',
        pageTitleEn: 'API 571 Mechanisms: CUI, Stress Corrosion Cracking, HTHA',
        learningObjectivesAr: [
          'شرح آليات التلف أثناء الخدمة وفق API RP 571 مثل التآكل تحت العزل (CUI) وSCC وHTHA.',
          'تحديد نوافذ درجات الحرارة والبيئات الكيميائية التي تنشط فيها كل آلية تلف.',
          'ربط كل آلية تلف باستراتيجية الفحص والتتبع المناسبة داخل المنشأة الصناعية.'
        ],
        learningObjectivesEn: [
          'Explain in-service damage mechanisms per API RP 571 including CUI, SCC, and HTHA.',
          'Identify temperature, material, and environmental drivers that accelerate each mechanism.',
          'Link specific damage mechanisms to targeted NDT screening and monitoring strategies.'
        ],
        contentAr: `تتعرض المعدات الصناعية لآليات تلف متعددة تعتمد على المادة ودرجة الحرارة والوسط الكيميائي والإجهاد. من أمثلتها CUI وSCC وHTHA. الفكرة الأساسية هنا هي التعرف على عائلة آلية التلف وربطها ببيئة التشغيل؛ أما نطاقات درجات الحرارة وحدود الخطورة ووسائل الكشف فتُراجع في مرجع API 571 والإجراء المعتمد للمعدة. لا تستخدم هذا الملخص وحده لتحديد صلاحية التشغيل أو فترة الفحص.`,
        contentEn: `Industrial equipment is exposed to damage mechanisms governed by material, temperature, environment and stress. Examples include CUI, SCC and HTHA. This page is a recognition-level overview; temperature ranges, susceptibility limits and examination strategies belong in the detailed API 571 reference and the governing equipment procedure. Do not use this summary alone to determine fitness for service or inspection intervals.`,
        relatedReferences: [{ bookId: 'book-api-integrity', pageNumber: 3, labelAr: 'التفصيل المرجعي لآليات التلف API 571', labelEn: 'Detailed API 571 damage-mechanism reference' }],
        keyPointsAr: [
          'هذه الصفحة تمهيد للتعرف على آليات التلف وليست مرجعاً لتحديد حدود التشغيل أو القبول.',
          'تُراجع تفاصيل الآليات في إصدار API RP 571 المعتمد وبيانات المعدة والخدمة.'
        ],
        keyPointsEn: [
          'This is an introductory recognition page, not an operating-limit or acceptance reference.',
          'Review detailed mechanisms in the adopted API RP 571 edition and the equipment/service data.'
        ],
        experimentId: 'exp-corrosion-remaining-life',
        experimentFocus: 'api_damage_571'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: المعالجة الحرارية بعد اللحام (PWHT)',
        chapterTitleEn: 'Chapter 6: Post Weld Heat Treatment (PWHT)',
        pageTitleAr: 'أسس PWHT والمتغيرات المؤثرة في دورة المعالجة الحرارية',
        pageTitleEn: 'PWHT Fundamentals and Variables Affecting the Thermal Cycle',
        learningObjectivesAr: [
          'توضيح أهداف المعالجة الحرارية بعد اللحام (PWHT) في تخفيف الإجهادات المتبقية وتليين HAZ.',
          'تحديد المتغيرات الحرجة للدورة الحرارية (معدل التسخين، درجة وزمن النقع، ومعدل التبريد).',
          'التحقق من عدم تجاوز درجة النقع خط Ac1 لتفادي إعادة تكوين الأوستنيت وتدهور الخواص.'
        ],
        learningObjectivesEn: [
          'State the objectives of PWHT in relaxing residual stress and tempering brittle HAZ structures.',
          'Control key thermal-cycle parameters: heating rate, soak temperature/time, and cooling rate.',
          'Verify soak temperature remains safely below Ac1 to prevent unintended re-austenitization.'
        ],
        contentAr: `المعالجة الحرارية بعد اللحام PWHT دورة حرارية مضبوطة قد تُستخدم لتقليل الإجهادات المتبقية والتحكم في البنية المجهرية والصلادة بحسب المادة والخدمة. لا توجد دورة واحدة صالحة لكل أنواع الفولاذ أو السماكات. درجة حرارة النقع، زمن التثبيت، ومعدلات التسخين والتبريد تتحدد من الكود الحاكم وإصداره، تصنيف المادة ومجموعة P-Number، السماكة، نوع الوصلة، الإعفاءات المسموح بها، ومتطلبات مواصفة المشروع. في الخدمة الحامضية، حدود الصلادة ومتطلبات التأهيل يجب أن تُراجع وفق المادة والبيئة ومواصفة ISO 15156/NACE المنطبقة، ولا يجوز اعتماد نطاق 200–225 HB كحد شامل. يوثق سجل المعالجة منحنى الحرارة ومواقع الثرموكبلات والمعايرة والانحرافات وموافقة الإجراء.`,
        contentEn: `Post-weld heat treatment (PWHT) is a controlled thermal cycle that may reduce residual stress and control microstructure and hardness according to material and service. No single cycle applies to every steel grade or thickness. Soak temperature, holding time, and heating/cooling rates must be taken from the governing code edition, material grouping/P-Number, thickness, joint details, permitted exemptions and project specification. For sour service, hardness limits and qualification requirements depend on material and environment and must follow the applicable ISO 15156/NACE requirements; 200–225 HB must not be presented as a universal limit. The treatment record should document the temperature chart, thermocouple locations, calibration, deviations and procedure approval.`,
        keyPointsAr: [
          'تتحدد دورة PWHT بالمادة والسماكة والكود والإصدار ومواصفة المشروع.',
          'حدود الصلادة في الخدمة الحامضية خاصة بالمادة والبيئة ولا تُعمم.'
        ],
        keyPointsEn: [
          'PWHT cycles depend on material, thickness, code edition and project specification.',
          'Sour-service hardness limits are material- and environment-specific, not universal.'
        ],
        experimentId: 'exp-pwht-thermal-lab',
        experimentFocus: 'soak_curve'
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: أفضل الممارسات الميدانية',
        chapterTitleEn: 'Chapter 7: Field Best Practices',
        pageTitleAr: 'إرشادات مفتشي إنسكو لفحص التآكل وتقدير العمر المتبقي',
        pageTitleEn: 'INSCO Best Practices: Corrosion Rate & Remaining Life',
        learningObjectivesAr: [
          'حساب معدل التآكل (Corrosion Rate) وتقدير العمر المتبقي للمعدة بناءً على قياسات السماكة.',
          'تقييم عدم اليقين في قراءات التآكل الموضعي وتحديد مواعيد إعادة الفحص الدورية.',
          'ربط نتائج الفحص الميداني بمؤشرات السلامة الميكانيكية وخطة الصيانة الوقائية.'
        ],
        learningObjectivesEn: [
          'Calculate corrosion rates and remaining service life from sequential thickness measurements.',
          'Account for localized pitting uncertainty when establishing next-inspection intervals.',
          'Translate field degradation trends into defensible integrity and maintenance actions.'
        ],
        contentAr: `تربط دراسة المواد بين آلية التلف وموقعها وطريقة القياس المناسبة. عند الانتقال إلى فحص معدات الخدمة، يجب تثبيت نقاط قياس قابلة للتكرار، ومقارنة القراءات السابقة والحالية، وتوثيق عدم اليقين. الحسابات الفعلية لمعدل التآكل والسماكة الدنيا والعمر المتبقي وفترة الفحص تُدار في مرجع سلامة الأصول، وفق الكود والإصدار وظروف الخدمة.`,
        contentEn: `Materials science helps connect a damage mechanism to its location and suitable measurement method. In-service inspection requires repeatable monitoring locations, comparison of historical and current readings, and documented uncertainty. Actual corrosion-rate, minimum-thickness, remaining-life and interval calculations belong in the asset-integrity reference under the applicable code edition and service conditions.`,
        relatedReferences: [{ bookId: 'book-api-integrity', pageNumber: 1, labelAr: 'حساب السماكة الدنيا والعمر المتبقي', labelEn: 'Minimum thickness and remaining-life calculations' }, { bookId: 'book-api-integrity', pageNumber: 2, labelAr: 'اختيار نقاط مراقبة التآكل CML', labelEn: 'Selecting corrosion monitoring locations' }],
        keyPointsAr: [
          'اختيار المجس ووسيط التلامس يعتمد على درجة حرارة السطح ونوع المادة وإجراء القياس المعتمد.',
          'حساب السماكة الدنيا والعمر المتبقي يتطلب معادلة الكود المناسبة وهندسة الجزء وظروف الخدمة.'
        ],
        keyPointsEn: [
          'Probe and couplant selection depends on surface temperature, material and the approved measurement procedure.',
          'Minimum-thickness and remaining-life calculations require the applicable code equation, component geometry and service conditions.'
        ],
        formula: {
          latex: '\\text{Remaining Life } = \\frac{t_{\\text{actual}} - t_{\\text{min}}}{\\text{Corrosion Rate}}',
          descriptionAr: 'معادلة حساب العمر المتبقي للمعدات والأنابيب النفطية طبقاً لمواصفة API 510/570',
          descriptionEn: 'API 510/570 remaining operational life equation'
        },
        experimentId: 'exp-corrosion-remaining-life',
        experimentFocus: 'remaining_life'
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار الفهم والتقييم الذاتي',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في علم المواد وتشكيل العيوب',
        pageTitleEn: 'Materials Science & Flaw Formation Review Exam',
        learningObjectivesAr: [
          'تقييم استيعاب علم المواد، مخطط Fe-C، عيوب التصنيع واللحام، وآليات التلف.',
          'تحليل حالات ربط العيب بالطريقة المناسبة للفحص وإجراءات PWHT.',
          'تحديد المحاور الميتالورجية المحتاجة إلى تعميق قبل اختبارات التأهيل أو التصميم.'
        ],
        learningObjectivesEn: [
          'Assess mastery of metallurgy, Fe-C transformations, manufacturing flaws, and damage mechanisms.',
          'Apply flaw-to-NDT mapping and PWHT principles in realistic review questions.',
          'Identify metallurgical topics requiring deeper study prior to qualification exams.'
        ],
        contentAr: `الخلاصة الهندسية المركّزة لعلم المواد وهندسة الفلزات ومصفوفة التحول:
1. مصفوفة البنى المجهرية والتقنيات الميدانية:
   - الفيريت (BCC): مغناطيسي، يقبل فحص MT/UT، معرض للتحول الهش DBTT في البرودة الشديدة.
   - الأوستنيت (FCC - 304/316L): غير مغناطيسي، يُفحص بـ PT/ET ويُراقب برقم الفيريت WRC-1992 (هدف 5–12 FN) وبأجهزة PMI (XRF/OES) لتأكيد السبيكة.
   - المارتنسيت (BCT): طور صلد هش ينتج عن التبريد السريع ويتطلب مراجعة PWHT مع فحص الصلادة (UCI / Leeb <= 200–225 HB).
2. مثال حسابي محلول لزمن PWHT ورقم الفيريت:
   - وعاء P-No 1 بسماكة جدار 38 mm (1.5 in) يتطلب زمن تثبيت PWHT = 1.5 × 60 = 90 دقيقة عند 595–650°م بمعدل تسخين <= 220°م/س فوق 427°م.
   - سبيكة أوستنيتية بمكافئ Cr_eq = 22.0 و Ni_eq = 12.5 تقع على مخطط WRC-1992 ضمن ~8 FN (منطقة آمنة ضد التشقق الساخن).
3. أبرز 3 أخطاء ميدانية:
   - فحص الشروخ الهيدروجينية الباردة (HICC) مباشرة بعد اللحام دون انتظار 24–48 ساعة في الفولاذ عالي المقاومة.
   - فحص أنبوب فولاذ مقاوم للصدأ بالجسيمات المغناطيسية أو غفلة خلط خامة P-No 11 (Cr-Mo) مع P-No 1 دون PMI.
   - فحص PWHT لصلب P91 فوق درجة AC1 مما يدمر بنية المارتنسيت المراجعة أو يسبب تنقراً حرارياً.`,
        contentEn: `Engineering Capstone Synthesis for Materials Science & Metallurgy:
1. Microstructure & Metallurgical Verification Matrix:
   - Ferrite (BCC): Ferromagnetic (MT/UT compatible), exhibits DBTT brittle shift at low temperatures.
   - Austenite (FCC, 300-series): Non-magnetic (requires PT/ET); controlled via WRC-1992 Ferrite Number (5-12 FN) and verified via PMI (XRF/OES).
   - Martensite (BCT): Hard brittle quench phase requiring PWHT tempering and portable hardness verification (UCI/Leeb <= 200-225 HB).
2. Worked Numerical Calculations (PWHT Soak & WRC-1992 FN):
   - A 38 mm (1.5 in) P-No 1 vessel shell requires 1.5 * 60 = 90 min soak at 595-650 deg C with controlled heating <= 220 deg C/hr above 427 deg C.
   - Stainless weld metal with Cr_eq = 22.0 and Ni_eq = 12.5 maps to ~8 FN on WRC-1992, resisting solidification hot cracking.
3. Top 3 Field Pitfalls:
   - Performing final NDT immediately after welding high-strength steels before the 24-48 hr delayed HICC window.
   - Omitting PMI checks on Cr-Mo / duplex spools, leading to mixed-alloy failures or incorrect PWHT temperatures.
   - Exceeding lower critical transformation temperature (AC1) during P91 PWHT, severely degrading creep strength.`,
        keyPointsAr: [
          'اربط دائماً بين البنية البلورية (BCC/FCC/BCT) واختيار طريقة NDT (MT vs PT/ET) ومتطلبات PWHT والصلادة.',
          'أداة PMI السريعة (XRF) تحمي من خطأ خلط السبائك قبل أي لحام أو معالجة حرارية.'
        ],
        keyPointsEn: [
          'Always link crystal structure (BCC/FCC/BCT) directly to NDT method capability, WRC-1992 FN, and PWHT/hardness limits.',
          'Rapid PMI screening prevents costly alloy mix-ups before weld deposition or post-weld heat treatment.'
        ],
        quizQuestion: {
          questionAr: 'ما هي الشروط الثلاثة المتزامنة اللازمة لحدوث الشروخ الهيدروجينية الباردة (HICC) في المنطقة المتأثرة بالحرارة (HAZ)؟',
          questionEn: 'What are the three concurrent conditions required to produce Hydrogen-Induced Cold Cracking (HICC)?',
          optionsAr: [
            'بنية مجهرية حساسة صلدة (مارتنسيت)، إجهادات شد متبقية عالية، وتواجد ذرات هيدروجين ذائبة',
            'درجة حرارة منخفضة جداً، غاز الأرجون، ومعدن النحاس',
            'سرعة لحام بطيئة، تيار مستمر، وطلاء زنك',
            'ضغط جوي مرتفع، رطوبة منخفضة، وفولاذ أوستنيتي'
          ],
          optionsEn: [
            'Susceptible microstructure (martensite), high residual tensile stress, and diffusible hydrogen',
            'Extremely low cryogenic temperature, argon gas, and pure copper',
            'Slow travel speed, DC current, and zinc primer',
            'High atmospheric pressure, low humidity, and austenitic stainless steel'
          ],
          correctIndex: 0,
          explanationAr: 'تحدث الشروخ الهيدروجينية الباردة (HICC / Delayed Cracking) عند اجتماع ثلاثة عوامل متزامنة: 1. بنية مجهرية هشة قابلة للكسر (مارتنسيت)، 2. إجهادات شد داخلية متبقية ناجمة عن انكماش اللحام، 3. تركيز كافٍ من ذرات الهيدروجين الذائبة المنتشرة في المعدن.',
          explanationEn: 'Hydrogen-induced cracking requires the simultaneous presence of: 1. A susceptible brittle microstructure (untempered martensite), 2. High residual tensile stress, and 3. Sufficient diffusible hydrogen.'
        }
      }
    ]
  };

export default textbook;
