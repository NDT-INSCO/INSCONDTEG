import type { NdtTextbook } from '../ndeTextbookTypes';

const textbook: NdtTextbook = {
    id: 'book-ae-lt',
    discipline: 'AE_LT',
    colorTheme: {
      primary: 'text-purple-400',
      gradient: 'from-[#1c0833] via-[#331159] to-[#120524]',
      border: 'border-purple-500/40',
      badgeBg: 'bg-purple-500/20',
      badgeText: 'text-purple-300',
      accent: 'border-purple-400'
    },
    titleAr: 'المرجع الأكاديمي في فحص الانبعاث الصوتي واختبارات التسريب (AE & LT)',
    titleEn: 'Academic Textbook of Acoustic Emission & Leak Testing (AE & LT)',
    subtitleAr: 'أمواج الإجهاد العابرة، تأثير كايزر وفيليسيتي، تحديد مواقع المصادر TDOA، ومطياف كتلة الهيليوم',
    subtitleEn: 'Transient Stress Waves, Kaiser/Felicity Ratios, TDOA Planar Location, & Helium Mass Spectrometry',
    edition: 'الطبعة الهندسية التخصصية - 2026',
    authorAr: 'المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو',
    authorEn: 'INSCO Academic Inspection & Quality Board',
    totalPages: 8,
    estimatedHours: 10,
    applicableStandards: ['ASME Sec V Art 10 (LT)', 'ASME Sec V Art 11 & 12 (AE)', 'ISO 16148', 'ASTM E1316', 'ASTM E499'],
    coverSummaryAr: 'دراسة هندسية متقدمة لفيزياء الانبعاث الصوتي، مراقبة اختبارات الضغط الهيدروستاتيكي، تشخيص الشروخ النشطة عبر نسبة فيليسيتي، وأنظمة كشف التسريب فائقة الدقة باستخدام غاز الهيليوم والتخلخل العالي.',
    coverSummaryEn: 'Comprehensive engineering textbook on acoustic emission physics, pressure vessel hydrotest surveillance, active crack diagnosis via Felicity ratio, and high-vacuum helium mass spectrometer leak detection.',
    pages: [
      {
        pageNumber: 1,
        chapterTitleAr: 'الفصل الأول: فيزياء الانبعاث الصوتي وأمواج الإجهاد',
        chapterTitleEn: 'Chapter 1: Acoustic Emission & Transient Stress Waves',
        pageTitleAr: 'التحرير اللحظي للطاقة المرنة وتأثير كايزر وفيليسيتي',
        pageTitleEn: 'Elastic Energy Release, Kaiser Effect, & Felicity Phenomena',
        contentAr: `يختلف فحص الانبعاث الصوتي (Acoustic Emission - AE) جوهرياً عن كافة طرق الفحص غير الإتلافي التقليدية: فالطرق الأخرى ترسل طاقة خارجية إلى القطعة (Passive Listening vs Active Probing)، بينما يستمع فحص AE فقط إلى الطاقة الصوتية العابرة التي تصدرها المادة بنفسها عند تعرضها لإجهاد ميكانيكي أو حراري.

1. الآلية الفيزيائية لتوليد الانبعاث الصوتي:
   - عندما تتعرض المادة لحمل ميكانيكي، تتراكم الإجهادات حتى يحدث تفريغ موضعي فجائي للطاقة المرنة المخزونة ($Strain\ Energy$).
   - مصادر الانبعاث: حركة الانخلاعات البلورية (Dislocation movement)، بدء ونمو الشقوق المجهرية (Microcrack propagation)، تكسر واحتكاك ألياف المواد المركبة (FRP delamination)، وتآكل أو تشقق طبقات الصدأ والخبث.
2. تأثير كايزر (Kaiser Effect):
   - ينص على أن المادة السليمة لا تصدر أي انبعاثات صوتية قابلة للقياس حتى يتجاوز الحمل المطبق مستوى أقصى حمل تعرضت له المادة في تاريخها السابق.
3. ظاهرة ونسبة فيليسيتي (Felicity Effect & Ratio):
   - في المواد التي تحتوي على عيوب هيكلية نشطة أو تدهور ميكانيكي شديد، تبدأ الانبعاثات الصوتية في الظهور قبل الوصول إلى الحمل السابق!
   - نسبة فيليسيتي ($FR = P_{onset} / P_{previous}$): إذا كانت النسبة أقل من 1.0، فهذا مؤشر قاطع وحرج على نمو شرخ نشط وخلل في السلامة الإنشائية للمعدة.`,
        contentEn: `Acoustic Emission (AE) is fundamentally distinct from conventional NDT: it is an entirely passive surveillance method listening to transient elastic waves released by the material under stress, rather than actively probing with external energy.

1. Physical Generation Mechanism:
   - Rapid localized release of stored strain energy produces transient micro-seismic stress waves propagating across the structure.
   - Primary AE Sources: Dislocation glide avalanches, plastic deformation, crack initiation and jump propagation, fiber breakage in composites, and inclusion debonding.
2. The Kaiser Effect:
   - States that in structurally sound materials, acoustic emissions are absent until the previously sustained peak stress envelope is exceeded.
3. The Felicity Effect & Ratio:
   - Severe structural damage causes the breakdown of the Kaiser effect, triggering measurable acoustic emissions at stress levels well below prior maximum load.
   - Felicity Ratio: FR = Load_onset / Load_previous. When FR < 1.0, it constitutes definitive diagnostic evidence of active defect propagation.`,
        keyPointsAr: [
          'فحص AE هو فحص سلبي (Passive) يستمع لموجات الإجهاد الصادرة من المادة ولا يرسل أي طاقة صوتية مصطنعة.',
          'نسبة فيليسيتي Felicity Ratio أقل من 1.0 تدل على وجود شرخ ميكانيكي نشط ينمو ويتطلب تدخلاً هندسياً فورياً.'
        ],
        keyPointsEn: [
          'AE is a passive structural monitoring technology recording self-generated transient elastic waves.',
          'A Felicity Ratio below 1.0 diagnoses active flaw propagation and structural integrity compromise.'
        ]
      },
      {
        pageNumber: 2,
        chapterTitleAr: 'الفصل الثاني: مجسات AE ومعالم الإشارة الموجية',
        chapterTitleEn: 'Chapter 2: AE Sensors & Waveform Feature Extraction',
        pageTitleAr: 'المحولات الرنينية البيزوكهربائية والمعالم التحليلية لنبضة الضربات (Hits)',
        pageTitleEn: 'Resonant Piezoelectric Sensors & Waveform Feature Metrics',
        contentAr: `يتطلب التقاط موجات الانبعاث الصوتي الدقيقة مجسات بيزوكهربائية فائقة الحساسية مع مضخمات أولية منخفضة التشويش (Low-Noise Preamplifiers):

1. تصميم مجسات AE الرنينية (Resonant Sensors):
   - تعمل عادة في نطاق ترددات يتراوح بين 100 كيلوهرتز و 1 ميجاهرتز لتجاوز الضوضاء الميكانيكية والهيدروليكية ذات التردد المنخفض للمصنع.
   - التردد المعياري الأكثر استخداماً في أوعية الضغط الفولاذية هو 150 كيلوهرتز (R15 sensor).
2. معالم نبضة الانبعاث الصوتي (AE Waveform Features):
   - سعة الذروة (Peak Amplitude - $A_{dB}$): تقاس بالديسيبل بالنسبة لميكروفولت واحد على سطح المجس ($dB_{AE} = 20 \log_{10}(V / 1\mu V)$).
   - زمن الصعود (Rise Time): الزمن من أول تجاوز لعتبة القياس حتى بلوغ الذروة القصوى.
   - عدد الضربات (Counts): عدد مرات تجاوز الموجة لعتبة الجهد المحددة (Threshold).
   - مدة النبضة (Duration): الزمن بين أول وآخر تجاوز للعتبة.
   - الطاقة المقاسة (MARSE / Energy): المساحة تحت منحنى الجهد التربيعي، وتعتبر المؤشر الأكثر دقة لحجم الطاقة المنبعثة من الشرخ.`,
        contentEn: `Capturing micro-seismic acoustic stress waves requires ultra-sensitive piezoelectric transducers paired with integral 40 dB low-noise preamplifiers:

1. Resonant Transducer Selection:
   - Operates in the 100 kHz to 1 MHz bandwidth to isolate structural emissions from low-frequency plant background mechanical noise.
   - The industrial standard for steel pressure vessels is the 150 kHz resonant transducer (R15).
2. Time-Domain Waveform Features:
   - Peak Amplitude (A_dB): Logarithmic scale referenced to 1 uV at transducer crystal: dB_AE = 20 * log10(V / 1 uV).
   - Rise Time: Time interval from initial threshold crossing to peak amplitude.
   - Ring-Down Counts: Number of positive threshold crossings per event.
   - Duration: Time elapsed between first and final threshold crossings.
   - Energy (MARSE): Measured Area under Rectified Signal Envelope, quantifying true acoustic strain energy release.`,
        formula: {
          latex: 'A_{\\text{dB}} = 20 \\log_{10}\\left(\\frac{V_{\\text{peak}}}{1\\ \\mu\\text{V}}\\right) - \\text{Gain}_{\\text{preamp}}',
          descriptionAr: 'معادلة حساب سعة إشارة الانبعاث الصوتي بالديسيبل (dB AE) المرجعية للميكروفولت',
          descriptionEn: 'Acoustic Emission peak amplitude logarithmic decibel conversion referenced to 1 uV'
        },
        keyPointsAr: [
          'تردد 150 كيلوهرتز هو التردد القياسي لفحص أوعية الضغط والأنابيب الفولاذية لعزل الضوضاء المحيطة.',
          'طاقة MARSE تمثل مقياس الطاقة الحقيقي لنمو الشقوق ولا تتأثر بتغيرات العتبة مثل عدد الضربات.'
        ],
        keyPointsEn: [
          '150 kHz resonant sensors serve as the global benchmark to filter ambient machinery and flow noise.',
          'MARSE energy provides a robust physical metric of crack strain energy independent of threshold settings.'
        ]
      },
      {
        pageNumber: 3,
        chapterTitleAr: 'الفصل الثالث: انتشار الأمواج في الصفائح وجدران الأوعية',
        chapterTitleEn: 'Chapter 3: Guided Wave Propagation in Plate Structures',
        pageTitleAr: 'أمواج لامب الموجهة: نمط التمدد المتماثل ونمط الانثناء اللاتماثلي',
        pageTitleEn: 'Lamb Wave Dispersion: Extensional (S0) vs Flexural (A0) Modes',
        contentAr: `تنتشر موجات الانبعاث الصوتي في الصفائح الفولاذية وجدران الخزانات كأمواج موجهة (Guided Lamb Waves) مقيدة بين السطحين العلوي والسفلي:

1. نمط التمدد المتماثل (Extensional Mode - S0):
   - تتحرك جسيمات المادة موازية لمستوى الصفيحة بشكل متماثل عبر كامل السماكة.
   - يمتاز بسرعة انتشار عالية جداً في الفولاذ (حوالي 5400 م/ث) وتشتت طفيف في الترددات المنخفضة، مما يجعله الموجة الأولى التي تصل إلى المجسات البعيدة.
2. نمط الانثناء اللاتماثلي (Flexural Mode - A0):
   - تهتز جسيمات المادة عمودياً على مستوى الصفيحة مسببة حركة تموجية انثنائية.
   - سرعته أقل بكثير (حوالي 3100 م/ث) ويخضع لتشتت ملحوظ (Dispersion)؛ حيث تتغير سرعته بتغير التردد وسماكة اللوح ($f \cdot d$).
3. التوهين الصوتي الهندسي والامتصاصي:
   - يتناقص اتساع الموجة مع المسافة $r$ بفعل التبدد الهندسي الأسطواني ($1/\sqrt{r}$) والامتصاص اللزوجي المرن، مما يحدد المسافات البينية القصوى بين المجسات (عادة من 3 إلى 6 أمتار في الخزانات).`,
        contentEn: `In thin-walled structures and shell plates, acoustic emissions propagate as guided Lamb waves bounded by wall boundaries:

1. Symmetric Extensional Mode (S0):
   - In-plane particle displacement symmetric across neutral plate axis.
   - High acoustic group velocity (~5400 m/s in steel) with negligible low-frequency dispersion, constituting the initial signal arrival precursor.
2. Antisymmetric Flexural Mode (A0):
   - Out-of-plane transverse displacement inducing bending oscillations.
   - Lower velocity (~3100 m/s in steel) and highly dispersive: velocity varies sharply with the frequency-thickness product (f * d).
3. Attenuation Mechanics:
   - Acoustic amplitude decays via cylindrical geometric spreading (1 / sqrt(r)) and internal material damping, dictating sensor spacing (typically 3 to 6 m on storage tanks).`,
        keyPointsAr: [
          'نمط S0 الأسرع يمثل جبهة الوصول الأولى المستخدمة في حساب فارق زمن الوصول لتحديد موقع العيب بدقة.',
          'التوهين الهندسي الأسطواني يحكم أقصى مسافة مسموحة بين مجسات المراقبة على جدران الخزانات.'
        ],
        keyPointsEn: [
          'The faster S0 extensional mode forms the primary arrival threshold for source location timing.',
          'Cylindrical spreading governs maximum sensor spacing limits on large industrial structures.'
        ]
      },
      {
        pageNumber: 4,
        chapterTitleAr: 'الفصل الرابع: خوارزميات تثليث وتحديد مواقع المصادر',
        chapterTitleEn: 'Chapter 4: Planar Source Location & TDOA Triangulation',
        pageTitleAr: 'حساب فارق زمن الوصول (TDOA) وتوليف مصفوفات المجسات',
        pageTitleEn: 'Time Difference of Arrival (TDOA) Triangulation Algorithms',
        contentAr: `تتيح تقنية AE تحديد الإحداثيات المكانية الدقيقة ($(x, y)$ أو الكروية) لموقع الشرخ النامي على جدار الوعاء في الوقت الحقيقي دون مسح فيزيائي:

1. مبدأ فارق زمن الوصول (Time Difference of Arrival - TDOA):
   - عندما ينبعث حدث صوتي عند النقطة $(x, y)$، يصل إلى المجس $i$ في الزمن $t_i$ وإلى المجس $j$ في الزمن $t_j$.
   - فارق الزمن $\Delta t_{ij} = t_i - t_j$ يرسم قطوعاً زائدة (Hyperbolas) تكون بؤرها هي مواقع المجسات.
2. التثليث المستوي (2D Planar Triangulation):
   - يتطلب تحديد موقع العيب على سطح مستوٍ أو أسطواني ما لا يقل عن 3 مجسات غير متسامتة على خط واحد (Triangular Array).
   - تقاطع خطوط القطوع الزائدة الناتجة من أزواج المجسات يحدد إحداثيات مصدر الشرخ بدقة دائرة لا تتعدى عدة سنتيمترات.
3. التجميع الإحصائي للأحداث (Spatial Clustering):
   - تصنف العيوب الخطيرة من خلال تشكل حزم مكانية كثيفة (Clusters) تكرر إطلاق نبضات AE من نفس الإحداثية بدقة متناهية مع تصاعد الحمل.`,
        contentEn: `AE structural monitoring computes real-time coordinates of propagating cracks via Time Difference of Arrival (TDOA):

1. TDOA Hyperbolic Principle:
   - An emission event at (x, y) radiates wave fronts arriving at sensor i at t_i and sensor j at t_j.
   - The time difference Delta t_ij defines a hyperbola where sensor locations serve as focal nodes.
2. Planar Triangulation Geometry:
   - Unambiguous 2D planar/cylindrical location requires a minimum array of 3 non-collinear sensors.
   - The spatial intersection of multiple hyperbolic loci isolates the exact flaw coordinates.
3. Spatial Event Clustering:
   - High-severity active defects manifest as dense spatial clusters repeatedly emitting high-energy bursts from identical coordinates during load escalation.`,
        formula: {
          latex: '\\Delta t_{ij} = \\frac{1}{v} \\left( \\sqrt{(x - x_i)^2 + (y - y_i)^2} - \\sqrt{(x - x_j)^2 + (y - y_j)^2} \\right)',
          descriptionAr: 'معادلة فارق زمن الوصول (TDOA) لتثليث إحداثيات مصدر الانبعاث الصوتي المستوي',
          descriptionEn: 'Time Difference of Arrival (TDOA) planar hyperbolic triangulation equation'
        },
        keyPointsAr: [
          'يلزم وجود 3 مجسات على الأقل لتحديد إحداثيات مصدر الشرخ على الأسطح المستوية أو الأسطوانية.',
          'تجمع الأحداث الصوتية في بقعة جغرافية واحدة متقاربة (Cluster) هو المؤشر الهندسي الأكيد على وجود شرخ نشط.'
        ],
        keyPointsEn: [
          'A minimum of three non-collinear sensors is geometrically required for 2D surface source triangulation.',
          'Persistent spatial hit clustering provides definitive engineering evidence of localized active defect growth.'
        ],
        experimentId: 'exp-ae-kaiser-felicity',
        experimentFocus: 'tdoa_location'
      },
      {
        pageNumber: 5,
        chapterTitleAr: 'الفصل الخامس: مراقبة اختبارات الضغط الهيدروستاتيكي',
        chapterTitleEn: 'Chapter 5: ASME Pressure Vessel Hydrotest Surveillance',
        pageTitleAr: 'اشتراطات ASME Section V Article 11 و 12 في مراقبة الأوعية والخزانات',
        pageTitleEn: 'Surveillance Protocols for Pressure Equipment Hydrostatic Testing',
        contentAr: `يعتبر فحص AE أثناء الاختبار الهيدروستاتيكي الإلزامي (Hydrostatic Proof Test) للأوعية والخزانات الكروية معياراً عالمياً معتمداً:

1. جدول التحميل المرحلي المعياري (Stepped Loading Profile):
   - يمنع رفع الضغط بصورة مستمرة، بل يتم تصعيده على مراحل تدريجية (مثلاً 50%، 75%، 85%، 100%، 110% من ضغط التشغيل).
   - فترة التثبيت (Load Hold Periods): عند كل مرحلة، يثبت الضغط لمدة 10 إلى 30 دقيقة. إذا كانت المادة سليمة، تتلاشى الانبعاثات تماماً أثناء التثبيت؛ أما إذا استمرت الانبعاثات بالظهور أثناء ثبات الضغط، فهذا دليل قاطع على زحف مستمر للشرخ (Crack Creep).
2. معايير القبول والرفض وفق ASME Sec V:
   - توقف الفحص الفوري وإخلاء المنطقة إذا لوحظ تسارع أسي في معدل الانبعاثات ($Exponential\ Burst$).
   - تصنيف المجموعات إلى فئات خطورة (Evaluation Criteria Class I, II, III).
3. الفحص التكميلي الموضعي:
   - تُرسل فرق الفحص بالموجات فوق الصوتية (UT/PAUT) لفحص بؤر التجمع العنقودي (Clusters) فقط، مما يوفر أسابيع من مسح كامل الوعاء.`,
        contentEn: `AE surveillance during mandatory pressure vessel hydrostatic proof testing is standardized per ASME Sec V Article 11 & 12:

1. Stepped Pressurization Schedule:
   - Pressure is applied in regulated increments (e.g. 50%, 75%, 90%, 100%, 110% of design pressure).
   - Pressure Holds: Essential dwell intervals (10-30 mins) at each plateau. Structurally sound vessels become acoustically silent during holds; continuous emissions during holds indicate active subcritical crack creep.
2. ASME Acceptance Criteria:
   - Immediate test abort if exponential emission escalation or runaway acoustic energy is observed.
   - Clusters graded into evaluation severity tiers (Class I, II, III) dictating mandatory follow-up.
3. Targeted Follow-Up NDT:
   - Conventional UT/PAUT inspectors are deployed exclusively to localized AE cluster coordinates, saving immense shutdown downtime.`,
        experimentId: 'exp-ae-kaiser-felicity',
        experimentFocus: 'kaiser_felicity'
      },
      {
        pageNumber: 6,
        chapterTitleAr: 'الفصل السادس: أسس اختبارات التسريب وأنماط التدفق',
        chapterTitleEn: 'Chapter 6: Principles of Leak Testing (LT) & Flow Regimes',
        pageTitleAr: 'ديناميكا الغازات: رقم كنودسن والتدفق الجزيئي مقابل التدفق اللزج',
        pageTitleEn: 'Gas Dynamics, Knudsen Number, & Molecular vs Viscous Flow',
        contentAr: `يهدف فحص التسريب (Leak Testing - LT) إلى التحقق من إحكام الغلق التام ومنع تسرب السوائل أو الغازات الخطرة والسامة في أوعية الضغط ومحطات الطاقة والمفاعلات:

1. تعريف معدل التسريب القياسي ($Q$):
   - يُقاس بحاصل ضرب حجم الغاز المتسرب في الضغط خلال وحدة الزمن، ووحدته المعيارية هي ($\text{std}\cdot\text{cm}^3/\text{s}$ أو $\text{mbar}\cdot\text{L}/\text{s}$).
2. أنماط تدفق الغاز ورقم كنودسن (Knudsen Number - $Kn$):
   - يُعرّف رقم كنودسن بالنسبة بين المسار الحر المتوسط لجزيئات الغاز ($\lambda$) وقطر ثقب التسريب ($d$):
     $$Kn = \frac{\lambda}{d}$$
   - التدفق اللزج الصفائحي (Viscous / Laminar Flow - $Kn < 0.01$): تخضع حركة الغاز لقانون بوازيه وتعتمد على لزوجة الغاز ومربع فرق الضغط.
   - التدفق الانتقالي (Transitional Flow - $0.01 \le Kn \le 1.0$).
   - التدفق الجزيئي الحر (Molecular Flow - $Kn > 1.0$): يحدث في التخلخل العالي؛ حيث تتحرك جزيئات الغاز بشكل مستقل وتتصادم مع جدران الثقب دون تصادمات بينية، ويتناسب معدل التسريب عكسياً مع الجذر التربيعي للكتلة الجزيئية للغاز طبقاً لقانون غراهام ($Q \propto 1/\sqrt{M}$).`,
        contentEn: `Leak Testing (LT) verifies hermetic containment integrity in nuclear, petrochemical, and aerospace containment systems:

1. Standard Leak Rate Metric (Q):
   - Defined as gas throughput (P * V / t), standardized internationally in mbar * L / s or std * cm^3 / s.
2. Flow Regimes & The Knudsen Number (Kn):
   - Kn = lambda / d, where lambda is the gas molecular mean free path and d is leak path diameter.
   - Viscous / Laminar Flow (Kn < 0.01): Governed by Poiseuille flow where throughput scales with differential pressure squared and inverse dynamic viscosity.
   - Transitional Flow (0.01 <= Kn <= 1.0).
   - Molecular Flow (Kn > 1.0): Dominates under high vacuum; gas molecules travel independently colliding with orifice walls. Throughput scales inversely with square root of molecular weight per Graham's Law (Q proportional to 1 / sqrt(M)).`,
        formula: {
          latex: 'Q_{\\text{mol}} = C \\cdot \\Delta P = \\frac{1}{6} \\sqrt{\\frac{2 \\pi R T}{M}} \\cdot \\frac{d^3}{L} \\cdot (P_1 - P_2)',
          descriptionAr: 'معادلة التدفق الجزيئي الحر للغازات عبر ثقوب التسريب الدقيقة بدلالة الكتلة الجزيئية M',
          descriptionEn: 'Molecular leak conductance equation showing inverse dependence on square root of molecular weight M'
        },
        keyPointsAr: [
          'في التدفق الجزيئي الحر، ينفذ غاز الهيليوم (كتلة 4) أسرع بكثير من الهواء (كتلة 28.9) بسبب صغر وزنه الجزيئي.',
          'وحدة قياس التسريب المعتمدة دولياً هي mbar·L/s وتكافئ تقريباً std·cm³/s.'
        ],
        keyPointsEn: [
          'Under molecular flow, helium (M=4) diffuses ~2.7x faster than air (M=28.9) due to kinetic molecular mechanics.',
          'International regulatory codes mandate leak quantification in mbar * L / s.'
        ]
      },
      {
        pageNumber: 7,
        chapterTitleAr: 'الفصل السابع: فحص التسريب بمطياف كتلة الهيليوم (HMSLD)',
        chapterTitleEn: 'Chapter 7: Helium Mass Spectrometry & Vacuum Testing',
        pageTitleAr: 'تقنية القبعة والتخلخل العالي مقابل تقنية المشمام (Sniffer Probe)',
        pageTitleEn: 'High Vacuum Hood Technique vs Atmospheric Sniffer Probe (ASME Art 10)',
        contentAr: `يعتبر فحص التسريب بمطياف كتلة الهيليوم (Helium Mass Spectrometer Leak Detector - HMSLD) أكثر طرق الفحص حساسية ودقة على الإطلاق في الصناعة، بحساسية تصل إلى $1 \times 10^{-12}\ \text{mbar}\cdot\text{L}/\text{s}$:

1. لماذا يُعتمد غاز الهيليوم كمتتبع مثالي (Tracer Gas)؟
   - أصغر قطر جزيئي بعد الهيدروجين مع خمول كيميائي تام (غاز نبيل غير قابل للاشتعال).
   - نسبة وجوده في الهواء الجوي ضئيلة جداً (حوالي 5 أجزاء في المليون - 5 ppm)، مما يجعل مستوى الضوضاء الخلفية شبه معدوم.
2. تقنية التخلخل وغطاء الهيليوم (Vacuum Hood Technique - Outside-In):
   - تفريغ المعدة من الداخل إلى ضغط تخلخل عالي ($10^{-4}$ إلى $10^{-6}$ mbar) وتوصيلها بمطياف الكتلة.
   - غمر السطح الخارجي بالهيليوم عبر قبعة أو رش موضعي؛ ينجذب الهيليوم عبر أدق الثقوب إلى الداخل ويكتشفه المطياف فورياً.
3. تقنية المشمام المضغوط (Sniffer Probe Technique - Inside-Out):
   - ملء المعدة بالهيليوم تحت ضغط موجب، وتمرير مسبار شفط دقيق بمعدل سرعة لا تتجاوز 25 ملم/ثانية وعلى مسافة لا تزيد عن 3 ملم من درزات اللحام.`,
        contentEn: `Helium Mass Spectrometer Leak Detection (HMSLD) represents the pinnacle of leak sensitivity, detecting rates down to 1e-12 mbar * L / s:

1. Why Helium is the Ideal Tracer Gas:
   - Smallest atomic diameter after hydrogen, completely inert and non-flammable.
   - Natural atmospheric abundance is only ~5 ppm, ensuring ultra-low background noise and extreme signal-to-noise ratio.
2. Vacuum Envelope / Hood Technique (Inside-Out vs Outside-In):
   - Component evacuated to high vacuum (< 1e-4 mbar) coupled to spectrometer analyzer cell.
   - External envelope flooded with helium; inward migration reveals micro-fissures instantly.
3. Atmospheric Sniffer Probe Technique:
   - Vessel pressurized with helium/air mixture. Sniffer wand scanned at max 25 mm/s traverse within 3 mm of joint seam per ASME Sec V Art 10.`,
        experimentId: 'exp-lt-vacuum-leak',
        experimentFocus: 'flow_regimes'
      },
      {
        pageNumber: 8,
        chapterTitleAr: 'الفصل الثامن: اختبار التحقق والتقييم المعياري',
        chapterTitleEn: 'Chapter 8: Self-Assessment Examination',
        pageTitleAr: 'أسئلة مراجعة الباب في فحص الانبعاث الصوتي واختبارات التسريب',
        pageTitleEn: 'Acoustic Emission & Leak Testing Review Exam',
        contentAr: `الخلاصة الهندسية المركّزة للانبعاث الصوتي واختبار التسريب (AE & LT) ومصفوفة المعايرة:
1. مصفوفة المقارنة والتشخيص:
   - الانبعاث الصوتي (AE - ASME Sec V Art 11/12): فحص سلبي يلتقط نمو الشقوق النشطة عند 150 kHz؛ يحكم على الحالة عبر تأثير كايزر، ونسبة فيليسيتي (FR < 1.0 = تلف نشط)، والتجمع المكاني (TDOA بـ >= 3 مجسات).
   - اختبار التسريب (LT - ASME Sec V Art 10): حساسيات متدرجة من فقاعات الصابون (~10^-2 mbar·L/s) إلى مطياف كتلة الهيليوم HMSLD (~10^-12 mbar·L/s)، وتحول نمط التدفق حسب رقم كنودسن Kn = λ / d.
2. مثال حسابي محلول لنسبة فيليسيتي ومعادلة TDOA:
   - وعاء ضغط فولاذي تحمّل سابقاً ضغطاً 12.0 MPa؛ عند إعادة الاختبار ظهرت انبعاثات متكررة عند ضغط 10.2 MPa ← نسبة فيليسيتي FR = 10.2 / 12.0 = 0.85 < 1.0 (مؤشر تحليلي تشخيصي على وجود عيب نشط يستدعي فحص UT/PAUT موضعي).
   - في التثليث المستوي بسرعة موجة تمددية S0 = 5400 m/s، فارق زمن وصول 200 us بين مجسين يكافئ فارق مسافة Δr = 5.4 × 200 = 1080 mm لرسم القطع الزائد.
3. أبرز 3 أخطاء ميدانية:
   - الخلط بين الضوضاء الهيدروليكية أو احتكاك المساند وانبعاث الشقوق الحقيقية أثناء فترات الثبات (Load Hold).
   - تحريك مسبار المشمام (Sniffer Probe) بسرعة > 25 mm/s أو إبعاده > 3 mm عن اللحام مما يفوّت تسريب الهيليوم.
   - البدء باختبار التخلخل والهيليوم قبل تنظيف الرطوبة والزيوت التي تسد الثقوب المجهرية مؤقتاً (Liquid Plugging).`,
        contentEn: `Engineering Capstone Synthesis for Acoustic Emission (AE) & Leak Testing (LT):
1. Diagnostic & Sensitivity Comparison Matrix:
   - AE Surveillance (ASME Sec V Art 11/12): Passive 150 kHz monitoring during stepped hydrotest holds; evaluates Kaiser vs Felicity Ratio (FR < 1.0 flags active damage) and 3+ sensor TDOA spatial clustering.
   - Leak Testing (ASME Sec V Art 10): Scales from Bubble Solution (~1e-2 mbar*L/s) up to Helium Mass Spectrometry HMSLD (1e-12 mbar*L/s); Knudsen number Kn = lambda/d governs viscous vs molecular flow (Graham's Law).
2. Worked Numerical Calculations (Felicity Ratio & TDOA Path Delta):
   - Vessel previously loaded to 12.0 MPa begins emitting significant AE bursts at 10.2 MPa during reload -> Felicity Ratio FR = 10.2 / 12.0 = 0.85 (< 1.0, active structural defect).
   - Using S0 Lamb velocity 5400 m/s, a 200 us TDOA delay defines a hyperbolic path difference Delta r = 5.4 mm/us * 200 us = 1080 mm.
3. Top 3 Field Pitfalls:
   - Misclassifying flow turbulence or saddle friction as crack growth instead of isolating emissions during pressure Hold plateaus.
   - Scanning an atmospheric helium sniffer faster than 25 mm/s or farther than 3 mm from the weld seam.
   - Testing wet or oil-contaminated welds where capillary liquid temporarily plugs microscopic leak paths.`,
        keyPointsAr: [
          'مراجعة ما قبل الامتحان: تذكّر أن نمو الشقوق يستمر أثناء ثبات الضغط (Hold Period) بينما تتوقف ضوضاء التطبيع.',
          'الهيليوم (M=4) ينفذ بالتدفق الجزيئي بنحو 2.7 ضعف سرعة الهواء وتوفر خلفيته المنخفضة (5 ppm) تبايناً مثالياً.'
        ],
        keyPointsEn: [
          'Exam anchor: true crack creep keeps emitting during constant-pressure holds; normal Kaiser noise ceases.',
          'Helium (M = 4, 5 ppm ambient) diffuses ~2.7x faster than air under molecular flow for unmatched sniffer sensitivity.'
        ],
        quizQuestion: {
          questionAr: 'في فحص الانبعاث الصوتي (AE)، إذا بدأت الانبعاثات الصوتية في الظهور عند حمل ميكانيكي أقل من أقصى حمل تعرضت له المعدة سابقاً، فماذا تسمى هذه الظاهرة وما دلالتها؟',
          questionEn: 'In Acoustic Emission (AE), when acoustic signals occur at a stress level below the previously sustained peak load, what is this phenomenon called and what does it indicate?',
          optionsAr: [
            'ظاهرة فيليسيتي (Felicity Effect)، وتدل على وجود تلف هيكلي أو شرخ نشط ينمو داخل المادة',
            'تأثير كايزر (Kaiser Effect)، وتدل على أن المعدة سليمة 100%',
            'ظاهرة التشتت اللامبي، وتدل على ذوبان الفولاذ',
            'ظاهرة بوييل، وتدل على زيادة الضغط الجوي'
          ],
          optionsEn: [
            'Felicity Effect, indicating structural degradation or active propagating crack',
            'Kaiser Effect, proving the component is 100% sound',
            'Lamb dispersion, indicating steel melting',
            'Boyle phenomenon, indicating barometric pressure rise'
          ],
          correctIndex: 0,
          explanationAr: 'تسمى هذه الظاهرة بظاهرة فيليسيتي (Felicity Effect) وتحدث عندما تكون نسبة فيليسيتي أقل من 1.0، وهي مؤشر قاطع على وجود ضرر ميكانيكي متراكم أو شرخ نشط يتسع تحت التحميل الدوري.',
          explanationEn: 'This phenomenon is termed the Felicity Effect (Felicity Ratio < 1.0), serving as definitive diagnostic evidence of accumulated structural damage or an actively propagating crack.'
        }
      }
    ]
  };

export default textbook;
