import { r as __exportAll } from "./rolldown-runtime-oLLnCvco.js";
//#region src/data/ndeTextbooks/book-ut.ts
var book_ut_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$12 });
var textbook$12 = {
	id: "book-ut",
	discipline: "UT",
	colorTheme: {
		primary: "text-sky-400",
		gradient: "from-[#0a1f44] via-[#0d2a5e] to-[#06122b]",
		border: "border-sky-500/40",
		badgeBg: "bg-sky-500/20",
		badgeText: "text-sky-300",
		accent: "border-sky-400"
	},
	titleAr: "المرجع الأكاديمي في فحص الموجات فوق الصوتية (UT)",
	titleEn: "Academic Textbook of Ultrasonic Testing (UT)",
	subtitleAr: "الفيزياء الصوتية، محولات الطاقة، قانون سنيل، ومنحنيات المعايرة DAC وDGS",
	subtitleEn: "Wave Acoustics, Transducers, Snell’s Law, and DAC/DGS Calibration",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 10,
	estimatedHours: 8,
	applicableStandards: [
		"ASME Sec V Art 4",
		"ASME Sec VIII Div 1",
		"AWS D1.1",
		"ISO 17640",
		"API 1104"
	],
	coverSummaryAr: "دراسة هندسية متكاملة لفيزياء الموجات فوق الصوتية، ميكانيكا الموجات الطولية وموجات القص، تصميم محولات الطاقة الكهروضغطية، الفحص بالزاوية لوصلات اللحام، وتوليد شاشات A-Scan وB-Scan وC-Scan.",
	coverSummaryEn: "Comprehensive engineering coverage of acoustic wave physics, shear and longitudinal modes, piezoelectric transducer design, angle beam weld testing, and A/B/C-Scan analysis.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: فيزياء الموجات فوق الصوتية",
			chapterTitleEn: "Chapter 1: Acoustic Wave Physics",
			pageTitleAr: "ميكانيكا انتشار الموجات وسرعة الصوت في المواد",
			pageTitleEn: "Wave Propagation Mechanics & Acoustic Velocity",
			learningObjectivesAr: [
				"التمييز بين الموجات الطولية وموجات القص وموجات ريليه السطحية من حيث اتجاه الاهتزاز وسرعة الانتشار.",
				"حساب الطول الموجي λ من سرعة الصوت وتردد المحول وتقدير الحد النظري للكشف (≈ λ/2).",
				"تفسير المقاومة الصوتية النوعية (Z) ومعامل الانعكاس عند الفواصل المعدنية والهوائية ووظيفة سائل التلامس."
			],
			learningObjectivesEn: [
				"Distinguish longitudinal, shear, and Rayleigh surface waves by particle motion and propagation velocity.",
				"Calculate wavelength (λ = V/f) and relate it to theoretical flaw detectability (~λ/2).",
				"Explain acoustic impedance (Z), boundary reflection coefficients, and the purpose of couplant."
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
				"التردد القياسي للفحص الهندسي: من 2 إلى 5 ميجاهرتز لمعظم تطبيقات الفولاذ.",
				"العلاقة الحاكمة بين السرعة والتردد والطول الموجي: V = f × λ.",
				"الحد الأدنى لحجم العيب القابل للكشف صوتياً هو نصف الطول الموجي (λ/2)."
			],
			keyPointsEn: [
				"Standard testing frequency: 2 MHz to 5 MHz for standard structural steels.",
				"Governing wave equation: V = f * lambda.",
				"Theoretical flaw detectability threshold is approximately half the wavelength (lambda / 2)."
			],
			formula: {
				latex: "\\lambda = \\frac{V}{f}",
				descriptionAr: "حساب الطول الموجي λ بدلالة سرعة الصوت V وتردد المحول f",
				descriptionEn: "Acoustic wavelength lambda calculation from velocity V and frequency f"
			},
			experimentId: "exp-ut-snell-beam",
			experimentFocus: "wave_modes"
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الأول: فيزياء الموجات فوق الصوتية",
			chapterTitleEn: "Chapter 1: Acoustic Wave Physics",
			pageTitleAr: "المقاومة الصوتية النوعية ومعاملات الانعكاس والانكسار",
			pageTitleEn: "Acoustic Impedance & Boundary Reflection Coefficients",
			contentAr: `المقاومة الصوتية النوعية (Acoustic Impedance - Z) هي مقياس ممانعة جزيئات المادة لمرور الموجات الصوتية، وتساوي حاصل ضرب كثافة المادة (ρ) في سرعة الصوت فيها (V): Z = ρ × V.
عندما تصطدم الموجة بالحد الفاصل بين مادتين مختلفتين في المقاومة الصوتية، ينعكس جزء من الطاقة الصوتية ويعبر الجزء الآخر.
إذا كان الفرق في المقاومة الصوتية كبيراً جداً (مثل الحد الفاصل بين الفولاذ والهواء داخل شرخ)، ينعكس ما يقرب من 99.9% من طاقة الصوت، وهذا هو الأساس الفيزيائي لكشف الشروخ والعيوب بالموجات فوق الصوتية.
ولهذا السبب أيضاً نستخدم سائل التلامس (Couplant) كالزيت أو الجل المائي بين المحول وقطعة الاختبار لإزاحة الهواء المحبوس والسماح للصوت بالعبور.`,
			contentEn: `Acoustic Impedance (Z) measures a medium’s resistance to acoustic transmission: Z = density (rho) * velocity (V).
When sound encounters a boundary between media of differing impedances, energy splits into reflected and transmitted portions.
At a steel-air interface (such as a crack cavity), the acoustic mismatch causes virtually 99.9% reflection back to the transducer—the physical basis of flaw detection.
Couplant gel is mandatory to displace trapped air between probe and workpiece.`,
			keyPointsAr: [
				"المقاومة الصوتية للفولاذ الكربوني: حوالي 45.4 × 10⁶ kg/(m²·s).",
				"المقاومة الصوتية للهواء: حوالي 400 kg/(m²·s) فقط، مما يسبب انعكاساً شبه تام.",
				"وظيفة سائل التلامس هي المطابقة الصوتية وطرد الهواء لمنع الفقد الكامل للطاقة."
			],
			keyPointsEn: [
				"Carbon steel acoustic impedance: ~45.4 MRayls.",
				"Air acoustic impedance: only ~0.0004 MRayls, causing near-total reflection.",
				"Couplant gel eliminates air gaps to permit acoustic energy transmission."
			],
			formula: {
				latex: "R = \\left(\\frac{Z_2 - Z_1}{Z_2 + Z_1}\\right)^2, \\quad T = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}",
				descriptionAr: "معامل الانعكاس الطاقي R ومعامل النفاذ T بين وسطين صوتيين",
				descriptionEn: "Acoustic power reflection coefficient R and transmission coefficient T"
			},
			experimentId: "exp-acoustic-impedance-reflection",
			experimentFocus: "impedance_mismatch"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثاني: انكسار الصوت والفحص بزاوية",
			chapterTitleEn: "Chapter 2: Angle Beam & Snell’s Law",
			pageTitleAr: "قانون سنيل والزوايا الحرجة في فحص وصلات اللحام",
			pageTitleEn: "Snell’s Law & Critical Angles in Weld Testing",
			learningObjectivesAr: [
				"تطبيق قانون سنيل لحساب زوايا الانكسار ومجال التغطية الصوتية داخل وصلات اللحام.",
				"تحديد الزاويتين الحرجتين الأولى والثانية لتوليد موجات القص الصافية وتفادي تداخل الأنماط.",
				"ربط زاوية الإسفين (Perspex) بسمك الوصلة الهندسية لاختيار المجس الأنسب."
			],
			learningObjectivesEn: [
				"Apply Snell’s law to calculate refracted angles and beam paths within weld joints.",
				"Determine the first and second critical angles to produce pure shear-wave propagation.",
				"Select an appropriate wedge angle relative to component thickness and joint geometry."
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
			keyPointsAr: ["الزوايا القياسية المعتمدة لفحص اللحام: 45° للشروخ العميقة، 60° لمنتصف الجدار، 70° لعيوب الجذر.", "العمل بموجات القص النقية يمنع حدوث أصداء طفيلية مضللة (Spurious Signals) ناتجة عن التداخل بين موجات طولية ومستعرضة."],
			keyPointsEn: ["Standard weld inspection angles: 45° for thick/deep flaws, 60° for mid-wall, 70° for root/fusion flaws.", "Operating in the pure shear window eliminates confusing multi-mode echo clutter."],
			formula: {
				latex: "\\frac{\\sin \\theta_1}{V_1} = \\frac{\\sin \\theta_2}{V_2}",
				descriptionAr: "قانون سنيل للانكسار الصوتي لحساب زاوية انكسار الصوت في الفولاذ",
				descriptionEn: "Snell’s Law for acoustic refraction between wedge and test piece"
			},
			experimentId: "exp-ut-snell-beam",
			experimentFocus: "critical_angles"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الثالث: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 3: Interactive Virtual Laboratory",
			pageTitleAr: "معمل محاكاة قانون سنيل ومسار الشعاع الصوتي في الفولاذ",
			pageTitleEn: "Snell’s Law & Sound Beam Refraction Virtual Lab",
			learningObjectivesAr: [
				"تشغيل المحاكاة التفاعلية لقانون سنيل وتتبع تغيّر المسار الصوتي بتغيّر زاوية السقوط والوسط.",
				"مقارنة استجابة الموجة الطولية وموجة القص عند تجاوز الزوايا الحرجة في الفولاذ والألمنيوم.",
				"توثيق الملاحظات الفيزيائية الخاصة بطول المسار الصوتي (Skip Distance) وموقع العيب المتوقع."
			],
			learningObjectivesEn: [
				"Operate the Snell’s law virtual lab to observe beam refraction across varying incident angles.",
				"Compare longitudinal and shear mode behavior as critical angles are crossed.",
				"Record calculated skip distances and relate them to expected flaw positions."
			],
			contentAr: `قم بتشغيل المعمل التفاعلي أدناه لاختبار سلوك الشعاع الصوتي المنكسر داخل إسفين الأكريليك (PMMA) وعينة اختبار الفولاذ.
يمكنك تحريك شريط زاوية السقوط داخل الإسفين (Incident Angle) ومشاهدة تغير زاوية انكسار موجة القص وموجة الضغط لحظياً، مع تحديد الزوايا الحرجة الأولى والثانية ومسار ارتداد الصوت من السطح السفلي (Skip Distance / V-Path).`,
			contentEn: `Operate the virtual laboratory below to analyze acoustic refraction and sound path geometry.
Adjust the incident wedge angle slider to watch real-time refracted shear and longitudinal waves, boundary critical transitions, and weld V-path skip reflections.`,
			experimentId: "exp-ut-snell-beam",
			experimentFocus: "snell_skip"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الرابع: الحقل الصوتي للمحول",
			chapterTitleEn: "Chapter 4: Transducer Beam Profile",
			pageTitleAr: "منطقة الحقل القريب (Near Field) والتباعد الصوتي (Beam Divergence)",
			pageTitleEn: "Near Field Fresnel Zone & Far Field Beam Divergence",
			learningObjectivesAr: [
				"حساب طول المنطقة القريبة (Near Field / Fresnel Zone) وزاوية تشتت الحزمة في المنطقة البعيدة.",
				"تقييم أثر قطر البلورة وتردد المحول على التباين المكاني والحساسية للعيوب الصغيرة.",
				"تحديد مواضع الفحص التي يجب فيها مراعاة تذبذب الشدة الصوتية داخل المنطقة القريبة."
			],
			learningObjectivesEn: [
				"Calculate near-field length (N) and far-field beam divergence angle for circular transducers.",
				"Evaluate how crystal diameter and frequency affect lateral resolution and sensitivity.",
				"Account for constructive/destructive pressure fluctuations when inspecting inside the near zone."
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
			keyPointsAr: ["طول الحقل القريب N يتناسب طردياً مع مربع قطر المحول (D²) وتردد الفحص (f).", "تقييم حجم العيوب باستخدام منحنيات DAC وDGS يتم حصراً في الحقل البعيد."],
			keyPointsEn: ["Near field length N is proportional to probe diameter squared and frequency.", "Accurate flaw sizing via DAC/DGS must be conducted within the far field."],
			formula: {
				latex: "N = \\frac{D^2 \\cdot f}{4 V} = \\frac{D^2}{4 \\lambda}, \\quad \\sin \\gamma = 1.22 \\frac{\\lambda}{D}",
				descriptionAr: "حساب طول الحقل القريب N وزاوية تباعد الحزمة الصوتية γ",
				descriptionEn: "Near field length N and half-angle beam divergence gamma"
			},
			experimentId: "exp-ut-near-field-spread",
			experimentFocus: "near_field_spread"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل الخامس: المعايرة ومنحنيات الحساسية",
			chapterTitleEn: "Chapter 5: Calibration & DAC / DGS",
			pageTitleAr: "منحنى تصحيح السعة مع المسافة (DAC) وتقنية DGS / AVG",
			pageTitleEn: "Distance Amplitude Correction (DAC) & DGS / AVG Sizing",
			learningObjectivesAr: [
				"بناء منحنى تصحيح المسافة والسعة (DAC) باستخدام ثقوب جانبية مرجعية وتوضيح حدود استخدامه.",
				"التمييز بين طريقتَي DAC وDGS/AVG في تقييم سعة الإشارة ومقارنة العيب بالمكافئ القرصي.",
				"تنفيذ معايرة المدى وسرعة الصوت والتحقق من خطية الجهاز قبل بدء الفحص الميداني."
			],
			learningObjectivesEn: [
				"Construct a Distance Amplitude Correction (DAC) curve from reference side-drilled holes.",
				"Contrast DAC and DGS/AVG sizing approaches for evaluating echo amplitude equivalence.",
				"Perform velocity, range, and linearity checks before initiating weld examinations."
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
				"منحنى 100% DAC هو الخط المرجعي للرفض والقبول.",
				"أي دلالة تتجاوز 100% DAC وتملك امتداداً طولياً تُعتبر غير مقبولة طبقاً لـ ASME Sec VIII.",
				"الدلالات التي تتجاوز 50% DAC يجب فحصها وتحديد موقعها وطبيعتها."
			],
			keyPointsEn: [
				"The 100% DAC curve establishes primary code evaluation threshold.",
				"Indications exceeding 100% DAC with measurable length are rejectable under ASME Sec VIII.",
				"Signals exceeding 50% DAC require characterization and sizing."
			]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السادس: إجراءات فحص وصلات اللحام",
			chapterTitleEn: "Chapter 6: Weld Inspection Procedures",
			pageTitleAr: "المسح العرضي والمتقاطع لحزام اللحام وتحديد أبعاد العيوب",
			pageTitleEn: "Raster Scanning & Flaw Sizing Technique (6 dB Drop)",
			learningObjectivesAr: [
				"تخطيط مسار المسح الشبكي (Raster Scanning) ونسبة التراكب المطلوبة لضمان تغطية حجم اللحام.",
				"تطبيق تقنية الهبوط بمقدار 6 dB (6 dB Drop) لتقدير طول العيب وعرضه على الشاشة.",
				"تحديد عمق العيب ومسافته السطحية باستخدام حسابات المثلث القائم للمسار الصوتي (Half/Full Skip)."
			],
			learningObjectivesEn: [
				"Plan a raster scan pattern with appropriate overlap to cover the full weld and HAZ volume.",
				"Apply the 6 dB drop technique to estimate discontinuity length and extent.",
				"Calculate flaw depth and surface distance from measured sound path using half-skip/full-skip geometry."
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
			keyPointsAr: ["يجب معايرة سرعة الصوت والمدى الزمني على بلوك IIW V1 أو V2 قبل بدء الفحص.", "يجب إعادة المعايرة كل 4 ساعات أو عند تغيير المشغل أو الشك في الكابل أو المحول."],
			keyPointsEn: ["Range and velocity calibration must be executed on an IIW V1 or V2 reference block.", "Calibration verification is mandatory every 4 hours or upon probe/cable exchange."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل السابع: معايير القبول والرفض",
			chapterTitleEn: "Chapter 7: Acceptance & Rejection Codes",
			pageTitleAr: "حدود الرفض المعيارية طبقاً لـ ASME وAWS وAPI",
			pageTitleEn: "Code Acceptance Criteria: ASME Sec VIII, AWS D1.1, API 1104",
			learningObjectivesAr: [
				"مقارنة أسس القبول والرفض للعيوب المستوية والحجمية في ASME Sec VIII وAWS D1.1 وAPI 1104.",
				"تحديد البيانات الإلزامية للتحقق من أحدث إصدار للكود ومواصفة المشروع قبل إصدار القرار.",
				"التمييز بين الإشارات الهندسية (Geometric) والإشارات الناتجة عن عيوب حقيقية داخل اللحام."
			],
			learningObjectivesEn: [
				"Compare acceptance and rejection frameworks across ASME Sec VIII, AWS D1.1, and API 1104.",
				"Verify applicable code editions and project specifications prior to issuing dispositions.",
				"Differentiate geometric reflectors from genuine internal weld discontinuities."
			],
			contentAr: `تنص الكودات العالمية على حدود حاسمة لرفض العيوب في فحص الموجات فوق الصوتية:
- كود ASME Section VIII Div 1 (App. 12) وASME B31.3:
  * تُرفض جميع الشقوق (Cracks) ونقص الانصهار (Lack of Fusion) ونقص التغلغل (Lack of Penetration) مهما كان طولها.
  * أي دلالة خطية تتجاوز سعتها خط المرجع (100% DAC) يزيد طولها عن:
    - 6 ملم (1/4 بوصة) للسماكات حتى 19 ملم (3/4 بوصة).
    - ثلث السماكة (t/3) للسماكات من 19 ملم حتى 57 ملم.
    - 19 ملم للسماكات الأكبر من 57 ملم.
- كود AWS D1.1 (الهياكل الإنشائية الصلبة):
  * تصنيف الدلالات إلى أربع فئات (Class A, B, C, D) بالاعتماد على معامل التقييم العشري (d = a - b - c). فئة Class A مرفوضة دائماً بصرف النظر عن الطول.`,
			contentEn: `Code thresholds for ultrasonic testing:
- ASME Sec VIII Div 1 & B31.3:
  * Cracks, lack of fusion, and incomplete penetration are unconditionally rejected.
  * Linear indications exceeding reference level (100% DAC) are rejected if length exceeds:
    - 6 mm (1/4 in) for t <= 19 mm.
    - t/3 for 19 mm < t <= 57 mm.
    - 19 mm (3/4 in) for t > 57 mm.
- AWS D1.1 Structural Steel:
  * Categorizes indications into Class A, B, C, D based on decibel rating d = a - b - c. Class A is unconditionally rejected.`,
			keyPointsAr: ["العيوب المستوية (Planar Defects) كالشقوق ونقص الانصهار هي الأخطر في ميكانيكا الكسر.", "التقييم يعتمد على عاملين: سعة الصدى المعاكسة (Amplitude) والامتداد الطولي المقاس (Length)."],
			keyPointsEn: ["Planar defects (cracks, LOF) exhibit highest stress intensity factors.", "Rejection combines echo amplitude severity with physical flaw length."],
			experimentId: "exp-welding-flaw-evaluator",
			experimentFocus: "code_comparison"
		},
		{
			pageNumber: 9,
			chapterTitleAr: "الفصل الثامن: أفضل الممارسات الميدانية",
			chapterTitleEn: "Chapter 8: Field Best Practices",
			pageTitleAr: "إرشادات خبراء إنسكو للسلامة والدقة في الفحص بالموجات",
			pageTitleEn: "INSCO Engineering Best Practices for UT Accuracy",
			learningObjectivesAr: [
				"تطبيق إجراءات ضبط الجودة الميدانية لتحضير السطح، اختيار سائل التلامس، والتحقق من درجة الحرارة.",
				"تشخيص مصادر الخطأ الشائعة مثل الانجراف الحراري أو ضعف الاقتران أو إشارات التحويل النمطي.",
				"إعداد سجل فحص UT قابل للتتبع يتضمن بيانات المعايرة والمجسات وموقع العيب."
			],
			learningObjectivesEn: [
				"Apply field controls for surface preparation, couplant selection, and part temperature limits.",
				"Diagnose common error sources including couplant loss, drift, and mode-converted echoes.",
				"Compile a traceable UT inspection record documenting equipment, calibration, and indication plots."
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
			keyPointsAr: ["تطبيق تعويض النقل (Transfer Correction) إلزامي طبقاً للمواصفة القياسية.", "التأكد من مطابقة سائل التلامس لبيئة الفحص (عدم استخدام مواد قابلة للاشتعال في الخطوط الساخنة)."],
			keyPointsEn: ["Transfer correction is mandatory for accurate dB amplitude evaluation.", "Ensure couplant chemistry suits component temperature and metallurgy."]
		},
		{
			pageNumber: 10,
			chapterTitleAr: "الفصل التاسع: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 9: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فحص الموجات فوق الصوتية",
			pageTitleEn: "Ultrasonic Testing Comprehensive Review Exam",
			learningObjectivesAr: [
				"تقييم استيعاب المبادئ الفيزيائية والحسابية الأساسية لفحص الموجات فوق الصوتية عبر أسئلة شاملة.",
				"تطبيق معادلات الطول الموجي والانكسار والمنطقة القريبة في سيناريوهات فحص عملية.",
				"تحديد الموضوعات التي تتطلب مراجعة إضافية قبل التقدم لاختبارات التأهيل العملي."
			],
			learningObjectivesEn: [
				"Evaluate mastery of core UT physics, refraction, and sizing concepts through review questions.",
				"Apply wavelength, Snell’s law, and beam-profile formulas to realistic inspection prompts.",
				"Identify knowledge gaps needing focused review prior to formal qualification exams."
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
			keyPointsAr: ["مراجعة ما قبل الامتحان: افصل دائماً بين معايرة المدى (V1/V2) وضبط الحساسية (SDH 80% FSH) وتعويض النقل.", "تأكد من مسح المعدن الأساسي بزاوية 0° أولاً قبل أي مسح بزاوية للتأكد من خلو الأنبوب من الانفصال الصفائحي."],
			keyPointsEn: ["Exam checklist: keep range calibration (V1/V2), DAC sensitivity (80% FSH on SDH), and transfer correction distinct.", "Always verify base metal with a 0-deg straight beam lamination scan prior to angle-beam weld interrogation."],
			quizQuestion: {
				questionAr: "إذا كان تردد المحول 4 MHz وسرعة موجات القص في الفولاذ 3240 m/s، فما هو الطول الموجي λ وما هو أصغر عيب يمكن كشفه نظرياً؟",
				questionEn: "If probe frequency is 4 MHz and shear velocity in steel is 3240 m/s, what is wavelength lambda and the smallest theoretically detectable flaw?",
				optionsAr: [
					"الطول الموجي 0.81 ملم، وأصغر عيب حوالي 0.40 ملم (نصف الطول الموجي)",
					"الطول الموجي 2.5 ملم، وأصغر عيب 2.5 ملم",
					"الطول الموجي 0.1 ملم، وأصغر عيب 1 ملم",
					"الطول الموجي 1.62 ملم، وأصغر عيب 3.24 ملم"
				],
				optionsEn: [
					"Wavelength is 0.81 mm, smallest detectable flaw is ~0.40 mm (lambda / 2)",
					"Wavelength is 2.5 mm, smallest detectable flaw is 2.5 mm",
					"Wavelength is 0.1 mm, smallest detectable flaw is 1 mm",
					"Wavelength is 1.62 mm, smallest detectable flaw is 3.24 mm"
				],
				correctIndex: 0,
				explanationAr: "طبقاً للقانون: λ = V / f = 3240 / 4,000,000 = 0.00081 m = 0.81 mm. والقاعدة الفيزيائية الأساسية تنص على أن أصغر عيب يمكن كشفه صوتياً يعادل نصف الطول الموجي (λ/2) = 0.81 / 2 ≈ 0.40 mm.",
				explanationEn: "By formula: lambda = V / f = 3240 / 4,000,000 = 0.81 mm. The physical detection limit is lambda / 2 = 0.81 / 2 ≈ 0.40 mm."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-pt.ts
var book_pt_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$11 });
var textbook$11 = {
	id: "book-pt",
	discipline: "PT",
	colorTheme: {
		primary: "text-rose-400",
		gradient: "from-[#380e1c] via-[#521327] to-[#200810]",
		border: "border-rose-500/40",
		badgeBg: "bg-rose-500/20",
		badgeText: "text-rose-300",
		accent: "border-rose-400"
	},
	titleAr: "المرجع الأكاديمي في فحص السوائل النافذة (PT)",
	titleEn: "Academic Textbook of Liquid Penetrant Testing (PT)",
	subtitleAr: "الخاصية الشعرية، تصنيف AMS 2644، خطوات المعالجة الستة، وتفسير الدلالات",
	subtitleEn: "Capillary Action, AMS 2644 Classification, 6-Step Processing, and Evaluation",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 6,
	applicableStandards: [
		"ASME Sec V Art 6",
		"ASTM E165",
		"AMS 2644",
		"ISO 3452",
		"AWS D1.1"
	],
	coverSummaryAr: "مرجع كامل لفيزياء التوتر السطحي والخاصية الشعرية، تصنيف عائلات السوائل النافذة، التحكم في زمن المكوث (Dwell Time)، إجراءات الغسيل وإزالة الفائض، وتطبيق المظهر (Developer).",
	coverSummaryEn: "Comprehensive guide covering surface tension physics, capillary wetting, AMS 2644 penetrant families, dwell time control, excess removal protocols, and developer mechanics.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: الأساس الفيزيائي للخاصية الشعرية",
			chapterTitleEn: "Chapter 1: Capillary Action Physics",
			pageTitleAr: "التوتر السطحي وزاوية التلامس وقانون لابلاس",
			pageTitleEn: "Surface Tension, Contact Angle & Laplace Equation",
			learningObjectivesAr: [
				"شرح التوتر السطحي وزاوية التلامس والخاصية الشعرية ودورها في دخول السائل النافذ إلى الشقوق المفتوحة.",
				"ربط معادلة لابلاس (Laplace) ونصف قطر الشق بقوة السحب الشعري وقابلية البلل (Wettability).",
				"تفسير لماذا تقتصر طريقة PT على العيوب المفتوحة للسطح فقط ولا تكشف العيوب الداخلية المغلقة."
			],
			learningObjectivesEn: [
				"Explain surface tension, contact angle, and capillary action governing penetrant entry into flaws.",
				"Relate the Laplace pressure equation and flaw radius to wetting behavior and capillary rise.",
				"State why PT is restricted to surface-breaking discontinuities and cannot detect subsurface flaws."
			],
			contentAr: `يعتمد فحص السوائل النافذة (PT) على ظاهرة الخاصية الشعرية (Capillary Action) التي تُمكّن السائل من التغلغل داخل الشقوق السطحية الضيقة والمجهرية المفتوحة على السطح دون الحاجة لأي ضغط خارجي، حتى لو كان التغلغل ضد اتجاه الجاذبية الأرضية.
تحكم هذه العملية ثلاثة عوامل فيزيائية رئيسية:
1. التوتر السطحي (Surface Tension - γ): قوى التماسك بين جزيئات السائل النافذ.
2. زاوية التلامس والترطيب (Contact Angle - θ): الزاوية بين قطرة السائل والسطح المعدني. لكي يحدث ترطيب كامل واختراق شعري تلقائي، يجب أن تكون زاوية التلامس حادة جداً وتقترب من الصفر (θ < 90°، ومثالياً θ ≈ 0°).
3. الضغط الشعري (Capillary Pressure - ΔP): الضغط الذي يدفع السائل للداخل، ويتناسب عكسياً مع عرض فتحة الشق (W)؛ فكلما كان الشق أضيق، كان الضغط الشعري الدافغ للسائل أقوى وأعلى!`,
			contentEn: `Liquid Penetrant Testing (PT) exploits capillary action to draw liquid penetrant into tight, surface-breaking discontinuities without external pressure, even against gravity.
Governed by three primary physical properties:
1. Surface Tension (gamma): Cohesive intermolecular forces within the penetrant.
2. Wetting Contact Angle (theta): Must be acute and near zero (theta ≈ 0°) for spontaneous wetting.
3. Capillary Pressure (delta P): Inversely proportional to crack opening width (W). Extremely tight fissures exert tremendous capillary suction pressure!`,
			keyPointsAr: ["يجب أن يكون العيب مفتوحاً تماماً على السطح وخالياً من الزيوت أو الرطوبة أو نواتج الصدأ.", "لا يمكن لطريقة PT كشف العيوب الداخلية أو العيوب المغطاة بطبقات طلاء محكمة."],
			keyPointsEn: ["Discontinuities must be open to the clean outer surface, free of oil, moisture, or rust.", "PT cannot detect subsurface discontinuities or defects sealed beneath intact paint."],
			formula: {
				latex: "\\Delta P = \\frac{2 \\gamma \\cos \\theta}{r}",
				descriptionAr: "معادلة لابلاس للضغط الشعري ΔP المتولد داخل الشق بدلالة نصف القطر r والتوتر السطحي γ وزاوية التلامس θ",
				descriptionEn: "Young-Laplace equation for capillary pressure in a narrow cylindrical fissure"
			}
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 2: Interactive Virtual Laboratory",
			pageTitleAr: "معمل محاكاة الخاصية الشعرية وزمن التغلغل في الشقوق المجهرية",
			pageTitleEn: "Capillary Action & Penetrant Dwell Time Virtual Lab",
			learningObjectivesAr: [
				"استخدام المحاكاة التفاعلية لقياس أثر اللزوجة وزمن المكوث (Dwell Time) على عمق تغلغل السائل.",
				"مقارنة استجابة الشقوق الدقيقة والواسعة تحت ظروف درجة حرارة وزمن معالجة مختلفين.",
				"تحديد الحد الأدنى لزمن المكوث والتطوير وفق تعليمات المادة والكود المنطبق."
			],
			learningObjectivesEn: [
				"Use the interactive lab to analyze how viscosity and dwell time affect capillary penetration depth.",
				"Compare indication bleed-out across tight cracks and wider openings under varying conditions.",
				"Verify minimum dwell and development windows against material and code requirements."
			],
			contentAr: `شغّل المعمل التفاعلي أدناه لدراسة ديناميكا تغلغل السائل النافذ داخل شق معدني.
تحكم في عرض الشق (Crack Width) ولزوجة السائل وزاوية التلامس لمشاهدة سرعة الاختراق الشعري وحساب زمن المكوث الأدنى المطلوب لضمان وصول السائل إلى قاع الشق.`,
			contentEn: `Operate the interactive simulator below to analyze penetrant capillary dynamics.
Adjust crack aperture width, penetrant viscosity, and contact angle to visualize infiltration velocity and minimum dwell time.`,
			experimentId: "exp-pt-capillary-lab",
			experimentFocus: "capillary"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: التصنيف الدولي AMS 2644",
			chapterTitleEn: "Chapter 3: AMS 2644 International Classification",
			pageTitleAr: "عائلات وأنواع السوائل النافذة وطرق الإزالة وأشكال المظهر",
			pageTitleEn: "Penetrant Types, Methods, Sensitivity Levels & Forms",
			learningObjectivesAr: [
				"تصنيف السوائل النافذة حسب AMS 2644 (النوع Type، الطريقة Method، مستوى الحساسية Level، وشكل المظهر Form).",
				"اختيار منظومة الفحص المناسبة (فلورية أم مرئية، قابلة للغسل بالماء أم بعد الاستحلاب) وفق خشونة السطح وحرجية الجزء.",
				"تفسير أثر مستويات الحساسية (من 1/2 إلى 4) على وضوح الشروخ الدقيقة ومعدل الإشارات الخلفية."
			],
			learningObjectivesEn: [
				"Classify penetrant systems per AMS 2644 (Type, Method, Sensitivity Level, and Developer Form).",
				"Select visible or fluorescent systems based on surface roughness, geometry, and criticality.",
				"Explain how sensitivity levels (1/2 through 4) balance fine-crack detection against background noise."
			],
			contentAr: `تعتمد الصناعة المعيارية تصنيف المواصفة العسكرية الأمريكية القياسية AMS 2644 / ASTM E165:
1. النوع (Type):
   - Type I: فلوري (Fluorescent) يُفحص تحت الأشعة فوق البنفسجية (UV-A / Black Light) وهو الأعلى حساسية عالمياً.
   - Type II: صبغة مرئية حمراء (Visible Dye) تُفحص تحت الضوء الأبيض المرئي العادي.
2. طريقة إزالة الفائض (Method):
   - Method A: قابل للغسيل بالماء مباشرة (Water Washable).
   - Method B: مستحلب بعدي ذائب في الزيت (Post-Emulsified, Lipophilic).
   - Method C: قابل للإزالة بالمذيب العضوي (Solvent Removable) - الطريقة الأكثر شيوعاً في الفحص الميداني للمواقع.
   - Method D: مستحلب بعدي ذائب في الماء (Post-Emulsified, Hydrophilic).
3. مستويات الحساسية (Sensitivity Levels للنوع الفلوري):
   - Level ½ (حساسية منخفضة جداً)، Level 1 (منخفضة)، Level 2 (متوسطة)، Level 3 (عالية)، Level 4 (فائقة الحساسية لصناعات الطيران والفضاء).
4. أشكال المظهر (Developer Forms):
   - Form a (مسحوق جاف)، Form b (ذائب في الماء)، Form c (معلق في الماء)، Form d (غير مائي Nonaqueous aerosol - الأكثر حساسية في الميدان).`,
			contentEn: `AMS 2644 and ASTM E165 classify penetrant inspection materials into:
1. Type:
   - Type I: Fluorescent (viewed under UV-A black light, highest sensitivity).
   - Type II: Visible Red Dye (viewed under white ambient light).
2. Method (Excess Removal):
   - Method A: Water Washable.
   - Method B: Post-Emulsified, Lipophilic.
   - Method C: Solvent Removable (predominant for portable field piping inspection).
   - Method D: Post-Emulsified, Hydrophilic.
3. Sensitivity Levels (Type I): Level 1/2 to Level 4 (ultra-high for aerospace).
4. Developer Forms: Form a (Dry powder), Form d (Nonaqueous wet spray, highest portable sensitivity).`,
			keyPointsAr: ["يُحظر خلط مواد من شركات أو عائلات مختلفة؛ يجب استخدام مجموعة متوافقة (Family Group).", "النوع الفلوري Type I Level 4 إلزامي لشفرات توربينات الطيران ومحركات الصواريخ."],
			keyPointsEn: ["Intermixing materials from differing manufacturers or families is strictly prohibited.", "Fluorescent Type I Level 4 is mandatory for jet engine turbine blade inspections."]
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: خطوات المعالجة المعيارية الستة",
			chapterTitleEn: "Chapter 4: The 6-Step Processing Sequence",
			pageTitleAr: "دورة الفحص الكاملة من التنظيف الأولي حتى الفحص النهائي",
			pageTitleEn: "Complete 6-Step Processing Cycle: Clean to Evaluation",
			learningObjectivesAr: [
				"تنفيذ التسلسل القياسي للخطوات الست من التنظيف المسبق حتى التقييم والتنظيف النهائي دون إخلال بالترتيب.",
				"تحديد مخاطر الغسل المفرط (Over-washing) أو التنظيف الميكانيكي القاسي الذي قد يغلق فوهات الشروخ.",
				"التحقق من زمن التجفيف وزمن التطوير وسماكة طبقة المظهر (Developer) لتحقيق وضوح مثالي للدلالات."
			],
			learningObjectivesEn: [
				"Execute the standard 6-step PT cycle sequentially from pre-cleaning through post-cleaning.",
				"Prevent over-washing and aggressive mechanical cleaning that can smear or mask crack openings.",
				"Control drying, developer application, and development duration for accurate bleed-out contrast."
			],
			contentAr: `تتطلب الطريقة اتباع 6 خطوات متسلسلة بدقة تامة:
1. التنظيف والتجفيف الأولي (Pre-cleaning & Drying): إزالة الزيوت والدهانات؛ والانتظار حتى يجف المذيب تماماً (5 دقائق على الأقل).
2. تطبيق السائل النافذ وزمن المكوث (Penetrant Application & Dwell Time): رش أو دهان السائل مع الالتزام بزمن مكوث يتراوح بين 10 إلى 30 دقيقة حسب المعدن ونوع العيب المحتمل.
3. إزالة السائل الفائض (Excess Penetrant Removal): مسح السطح بقطعة قماش جافة أولاً، ثم مسحه بقطعة قماش مبللة برفق بالمذيب (Method C). يُمنع منعاً باتاً رش المذيب مباشرة على السطح!
4. التجفيف (Drying): تجفيف السطح بالهواء الطبيعي دون استخدام هواء مضغوط عالي القوة.
5. تطبيق المظهر (Developer Application): رج العبوة جيداً ورش طبقة بيضاء رقيقة ومتجانسة من مسافة 20 إلى 30 سم.
6. زمن التظهير والتفسير (Developing Time & Interpretation): مراقبة السطح بعد 10 دقائق من وضع المظهر؛ حيث يعمل المظهر كنشافة تسحب السائل النافذ من الشقوق بفعل الخاصية الشعرية العكسية فتنزف الصبغة الحمراء فوق الخلفية البيضاء.`,
			contentEn: `The 6 fundamental steps:
1. Pre-cleaning & Drying: Degreasing and solvent evaporation.
2. Penetrant Application & Dwell Time: Immersion, spray, or brushing with 10-30 min dwell.
3. Excess Penetrant Removal: Wipe with clean dry rag, then with solvent-dampened cloth. Never spray solvent directly!
4. Drying: Clean air drying.
5. Developer Application: Thin, uniform white coat applied from 20-30 cm distance.
6. Developing Time & Evaluation: Observe bleed-out after 10-30 min under reverse capillary action.`,
			keyPointsAr: ["الرش المباشر للمذيب على السطح يُفرغ الشقوق من السائل ويُخفي العيوب (False Negative).", "طبقة المظهر السميكة جداً تمنع نزف الصبغة وتُخفي الشروخ الدقيقة."],
			keyPointsEn: ["Spraying solvent directly into flaws causes over-washing, washing away indications.", "Excessively thick developer blankets flaws, suppressing capillary bleed-out."],
			experimentId: "exp-pt-capillary-lab",
			experimentFocus: "process_cycle"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: شروط الإضاءة والبيئة",
			chapterTitleEn: "Chapter 5: Illumination & Environmental Constraints",
			pageTitleAr: "متطلبات الضوء الأبيض وضوء الأشعة فوق البنفسجية UV-A",
			pageTitleEn: "White Light & Black Light UV-A Requirements per ASME",
			learningObjectivesAr: [
				"التحقق من حدود شدة الإضاءة البيضاء (≥1076 lux للفحص المرئي) وإضاءة UV-A (≥1000 μW/cm² للفلوري).",
				"مراقبة درجة حرارة السطح والتكيف البصري للعين في الغرفة المظلمة وفق ASME Section V Article 6.",
				"تمييز مخاطر استخدام الكيماويات غير الملائمة على سبائك التيتانيوم أو النيكل أو الستانلس (الهالوجينات والكبريت)."
			],
			learningObjectivesEn: [
				"Verify illumination limits (≥1076 lux visible; ≥1000 μW/cm² UV-A for fluorescent testing).",
				"Control surface temperature windows and dark-adaptation time per ASME Section V Article 6.",
				"Identify halogen and sulfur contamination restrictions for stainless steel, nickel, and titanium alloys."
			],
			contentAr: `يحدد كود ASME Sec V Art 6 وASTM E1417 شروط الإضاءة الواجب توفرها:
- في فحص الصبغة المرئية (Type II Visible):
  * الحد الأدنى لشدة الضوء الأبيض على السطح المفحوص هو 100 foot-candles (ما يعادل 1076 Lux).
- في فحص الصبغة الفلورية (Type I Fluorescent):
  * يجب إجراء الفحص في غرفة مظلمة بحيث لا يزيد الضوء المرئي المحيط عن 2 foot-candles (نحو 21.5 Lux).
  * يجب ألا تقل شدة مصباح الأشعة فوق البنفسجية (Black Light / UV-A) عن 1000 µW/cm² عند سطح القطعة بطول موجي اسمي 365 نانومتر.
  * يجب على المفتش البقاء في الظلام لمدة 5 دقائق على الأقل لتكييف العين (Dark Adaptation) قبل بدء التفتيش.`,
			contentEn: `ASME Sec V Article 6 illumination mandates:
- Type II Visible: Minimum 100 foot-candles (1076 lux) on the inspection surface.
- Type I Fluorescent:
  * Darkened booth with ambient visible light not exceeding 2 foot-candles (21.5 lux).
  * UV-A black light intensity >= 1000 micro-watts/cm² at 365 nm peak.
  * Minimum 5-minute dark eye adaptation period before commencing evaluation.`,
			keyPointsAr: ["يجب قياس شدة الأشعة فوق البنفسجية بمقياس UVX Radiometer معتمد يومياً.", "ارتداء نظارات واقية للأشعة فوق البنفسجية بدون تلوين يمنع توهج مقلة العين (Eyeball Fluorescence)."],
			keyPointsEn: ["UV-A intensity must be verified daily with a calibrated digital radiometer.", "UV-blocking safety glasses protect eyes from fatigue and corneal clouding."]
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: تفسير وتقييم الدلالات",
			chapterTitleEn: "Chapter 6: Interpretation & Flaw Characterization",
			pageTitleAr: "التمييز بين الدلالات الحقيقية والزائفة واللا صلة لها",
			pageTitleEn: "Discriminating True, False & Non-Relevant Indications",
			learningObjectivesAr: [
				"التمييز الدقيق بين الدلالات الحقيقية (Relevant) وغير الحقيقية (Non-Relevant) والكاذبة (False).",
				"ربط شكل الدلالة (خطية متقطعة، مستمرة، أو دائرية) بآلية العيب المحتملة كالشروخ أو المسامية.",
				"استخدام تقنية المسح الخفيف وإعادة التقييم لتفريق النزيف المتأخر عن التلوث السطحي."
			],
			learningObjectivesEn: [
				"Differentiate relevant, non-relevant, and false penetrant indications accurately.",
				"Correlate linear, aligned, and rounded bleed-out patterns with likely flaw mechanisms.",
				"Use wipe-and-re-examine discipline to distinguish real openings from surface contamination."
			],
			contentAr: `تصنف الدلالات المرصودة أثناء التفتيش إلى ثلاثة أنواع:
1. الدلالات الحقيقية (True Indications): ناتجة عن انقطاعات حقيقية في المعدن (شروخ كلال، مسامية، نقص انصهار).
2. الدلالات الزائفة (False Indications): ناتجة عن سوء تطبيق الفحص أو التلوث (مثل عدم التنظيف الكافي، لمس السطح بأصابع ملوثة بالصبغة، أو تطاير قطرات صبغة بعد وضع المظهر).
3. الدلالات عديمة الصلة (Non-Relevant Indications): ناتجة عن التصميم الهندسي الطبيعي للقطعة كالتداخلات الميكانيكية بالبرشام أو الخوابير أو الخيوط اللولبية.
أشكال الدلالات الحقيقية:
- الدلالة الخطية (Linear Indication): طولها يزيد عن ثلاثة أضعاف عرضها (مثل الشروخ ونقص الانصهار).
- الدلالة الدائرية (Rounded Indication): دائرية أو بيضاوية طولها يساوي أو يقل عن ثلاثة أضعاف عرضها (مثل المسام والجيوب الغازية).`,
			contentEn: `Three indication categories:
1. True Indications: Originate from real discontinuities (fatigue cracks, porosity, lack of fusion).
2. False Indications: Arise from procedural contamination, inadequate wash, or lint transfer.
3. Non-Relevant Indications: Result from intentional mechanical contours (threads, press fits, keyways).
Morphological shapes:
- Linear Indication: Length is greater than 3 times width (cracks, seam, laps).
- Rounded Indication: Circular or elliptical with length <= 3 times width (gas pockets).`,
			keyPointsAr: ["في حال الشك في دلالة زائفة، يجب إعادة تنظيف القطعة وفحصها بالكامل.", "الدلالات الخطية ذات النزف المستمر تشير إلى شروخ عميقة وحرجة."],
			keyPointsEn: ["Suspected false indications mandate complete re-cleaning and re-processing.", "Linear indications with rapid, wide bleed-out reflect deep, critical fissures."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: معايير القبول والرفض",
			chapterTitleEn: "Chapter 7: Acceptance & Rejection Codes",
			pageTitleAr: "معايير ASME Sec VIII وAWS D1.1 في قبول دلالات PT",
			pageTitleEn: "ASME Sec VIII & AWS D1.1 Acceptance Criteria for PT",
			learningObjectivesAr: [
				"تطبيق معايير القبول في ASME Sec VIII Appendix 8 وAWS D1.1 للتمييز بين الدلالة الخطية والمدورة.",
				"تحديد حدود الإشارات المتجاورة والمتتابعة (Aligned) بناءً على الأبعاد المقاسة لا على عرض النزيف وحده.",
				"مراجعة شروط القبول والتعديل الهندسي عند الفحص بعد الإصلاح أو في المناطق الحساسة للكلال."
			],
			learningObjectivesEn: [
				"Apply ASME Sec VIII Appendix 8 and AWS D1.1 criteria for linear vs. rounded indications.",
				"Assess aligned and closely spaced indications using actual measured dimensions.",
				"Confirm applicable edition limits before dispositioning repaired or fatigue-critical welds."
			],
			contentAr: `معايير القبول في كود ASME Section VIII Div 1 (Appendix 8):
تُعتبر الدلالة قابلة للتقييم (Relevant) إذا كان أي بعد فيها يتجاوز 1.5 ملم (1/16 بوصة).
تكون الدلالات مرفوضة قطعياً في الحالات الآتية:
1. أي دلالة خطية ذات صلة (Relevant Linear Indication) - الشروخ ونقص الانصهار مرفوضة مهما كان طولها!
2. أي دلالة دائرية ذات صلة يزيد قطرها عن 5 ملم (3/16 بوصة).
3. وجود أربع دلالات دائرية ذات صلة أو أكثر متراصفة على خط واحد ويفصل بين حوافها مسافة تقل عن 1.5 ملم.`,
			contentEn: `ASME Sec VIII Div 1 Mandatory Appendix 8 acceptance limits:
Only indications with major dimension > 1.5 mm (1/16 in) are evaluable as relevant.
The following are unconditionally rejectable:
1. Any relevant linear indication (cracks, laps, lack of fusion of any length!).
2. Any relevant rounded indication with dimension > 5 mm (3/16 in).
3. Four or more relevant rounded indications in a line separated by 1.5 mm or less edge-to-edge.`,
			keyPointsAr: ["الرفض الفوري لأي دلالة خطية هو معيار صارم في جميع كودات الأوعية المضغوطة والأنابيب.", "يجب قياس أبعاد الدلالة المنزوفة (Bleed-out dimension) وليس حجم الشق الفيزيائي."],
			keyPointsEn: ["Linear indications are unconditionally rejected across pressure vessel and piping codes.", "Evaluation dimensions apply to the developer bleed-out mark, not the physical crack width."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فحص السوائل النافذة",
			pageTitleEn: "Liquid Penetrant Testing Review Examination",
			learningObjectivesAr: [
				"تقييم الإلمام الشامل بفيزياء الخاصية الشعرية، تصنيف AMS 2644، وتسلسل خطوات الفحص.",
				"تشخيص الأخطاء الإجرائية وحساب متطلبات الإضاءة والقبول في أسئلة تطبيقية.",
				"تحديد الجوانب التي تحتاج تدريبًا عمليًا إضافيًا في ضبط التنظيف والتقييم البصري."
			],
			learningObjectivesEn: [
				"Assess mastery of capillary physics, AMS 2644 classification, and the 6-step PT cycle.",
				"Diagnose procedural errors and verify lighting/acceptance requirements in exam scenarios.",
				"Pinpoint weak areas for targeted practice prior to Level II practical examination."
			],
			contentAr: `الخلاصة الهندسية المركّزة لفحص السوائل النافذة (PT) ومصفوفة المعايرة:
1. مصفوفة اختيار عائلة الفحص (AMS 2644 / ASME Sec V Art 6):
   - النوع الفلوري Type I (UV-A >= 1000 uW/cm² تحت إضاءة محيطة <= 21.5 Lux) يمتاز بأعلى حساسية للعيوب الدقيقة مقارنة بالصبغة المرئية Type II (>= 1076 Lux).
   - طرق الإزالة: Method A بالماء، Method C بالمذيب العضوي ميدانياً، وMethod B/D بالمستحلبات البعدية.
2. مثال حسابي وميزانية زمنية ميدانية لعينة اختبار لحام (سماكة 16 mm، حرارة 22°م):
   - التجفيف بعد التنظيف الأولي >= 5 دقائق، زمن المكوث Dwell = 15 دقيقة، زمن التظهير والتقييم = 10 إلى 30 دقيقة.
   - بموجب ASME Sec VIII App. 8: أي دلالة ذات صلة (> 1.5 mm) خطية (الطول > 3 × العرض) تُرفض مهما كان طولها، وتُرفض الدلالة الدائرية > 5 mm أو >= 4 دلالات دائرية متراصفة بتباعد <= 1.5 mm.
3. أبرز 3 أخطاء ميدانية:
   - رش المذيب مباشرة على عينة الاختبار أثناء الإزالة (Over-washing) مما يسحب النافذ من داخل الشَقّ ويولّد نتيجة سلبية كاذبة.
   - وضع طبقة كثيفة جداً من المظهر مما يحجب النزف الشعري الدقيق.
   - الفحص على أسطح حديدية أو فولاذ مقاوم للصدأ بمحاليل تحتوي كلوريدات أو كبريتات تتجاوز حدود ASME Sec V (1% أو الحدود التعاقدية المنخفضة).`,
			contentEn: `Engineering Capstone Synthesis for Liquid Penetrant Testing (PT):
1. AMS 2644 & Illumination Comparison Matrix:
   - Type I Fluorescent requires darkened booths (<= 21.5 lux ambient) and >= 1000 uW/cm^2 UV-A at 365 nm, delivering superior sensitivity over Type II Visible Dye (>= 1076 lux white light).
   - Excess removal: Method A (water washable), Method C (portable solvent wipe), Method B/D (lipophilic/hydrophilic post-emulsified).
2. Worked Field Sequence & Code Threshold Example (16 mm weld specimen at 22 deg C):
   - Pre-clean dry >= 5 min, Penetrant dwell = 15 min, Developer evaluation window = 10 to 30 min.
   - ASME Sec VIII App. 8 evaluates indications > 1.5 mm: ANY relevant linear indication (L > 3W) is rejected; rounded indications > 5.0 mm or >= 4 aligned within 1.5 mm edge-to-edge are rejected.
3. Top 3 Field Pitfalls:
   - Spraying solvent directly onto the specimen during Method C removal, flushing penetrant out of tight cracks (false negative).
   - Over-applying thick chalky developer coats that smother fine capillary bleed-out.
   - Neglecting low-halogen/sulfur certification on austenitic stainless steel and nickel-alloy components.`,
			keyPointsAr: ["معادلة لابلاس ΔP = 2γ cos(θ) / r تفسر سبب حاجة الشقوق فائقة الضيق لزمن مكوث أطول في الفولاذ.", "ميّز دائماً بين الدلالة الخطية (L > 3W) والدائرية (L <= 3W) مع إثبات عدم الصلة بإعادة الفحص."],
			keyPointsEn: ["Laplace pressure Delta P = 2*gamma*cos(theta)/r explains why ultra-tight fatigue cracks require longer dwell times.", "Always measure bleed-out morphology strictly: linear (L > 3W) vs rounded (L <= 3W) under calibrated lighting."],
			quizQuestion: {
				questionAr: "ما هو السبب الهندسي الصارم لمنع رش مذيب التنظيف (Solvent Remover) مباشرة على سطح القطعة أثناء إزالة السائل النافذ في Method C؟",
				questionEn: "Why is spraying solvent remover directly onto test parts strictly prohibited during excess penetrant removal in Method C?",
				optionsAr: [
					"لأنه يذيب السائل النافذ داخل الشقوق ويغسله للخارج مسبباً دلالات سلبية كاذبة وإخفاء العيوب الخطيرة",
					"لأنه يرفع درجة حرارة القطعة بشكل مفاجئ",
					"لأنه يحول الصبغة المرئية إلى صبغة فلورية",
					"لأنه يجعل السائل النافذ يتجمد في مكانه"
				],
				optionsEn: [
					"Because solvent dissolves penetrant inside flaws and washes it out, causing false-negatives and masking defects",
					"Because it abruptly spikes part temperature",
					"Because it transforms visible dye into fluorescent dye",
					"Because it instantly freezes the penetrant"
				],
				correctIndex: 0,
				explanationAr: "الرش المباشر للمذيب يؤدي لظاهرة الغسيل الزائد (Over-washing) حيث يتسرب المذيب لداخل الشقوق الشعرية ويفرغها من الصبغة، فلا تنزف أي مؤشرات بعد وضع المظهر، مما يعطي انطباعاً مضللاً بخلو القطعة من الشروخ.",
				explanationEn: "Direct solvent application flushes penetrant out of capillary openings (over-washing), wiping away defect reservoirs and causing catastrophic false-negative inspections."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-mt.ts
var book_mt_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$10 });
var textbook$10 = {
	id: "book-mt",
	discipline: "MT",
	colorTheme: {
		primary: "text-amber-400",
		gradient: "from-[#38260a] via-[#4d340e] to-[#211606]",
		border: "border-amber-500/40",
		badgeBg: "bg-amber-500/20",
		badgeText: "text-amber-300",
		accent: "border-amber-400"
	},
	titleAr: "المرجع الأكاديمي في فحص الجسيمات المغناطيسية (MT)",
	titleEn: "Academic Textbook of Magnetic Particle Testing (MT)",
	subtitleAr: "النظرية المغناطيسية، مجالات التسرب، الحواضن، وإزالة المغنطة المتبقية",
	subtitleEn: "Magnetism, Flux Leakage, Yokes, Coils & Demagnetization",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 6,
	applicableStandards: [
		"ASME Sec V Art 7",
		"ASTM E709",
		"ISO 9934",
		"AWS D1.1",
		"API 1104"
	],
	coverSummaryAr: "دراسة هندسية وفيزيائية لحلقة التخلفية المغناطيسية، خطوط التسرب المغناطيسي (Flux Leakage)، مغنطة التيار المتردد والمستمر، حواضن Yokes، وفحص قوة الرفع 10 lb وإزالة المغنطة.",
	coverSummaryEn: "Engineering handbook covering B-H hysteresis, magnetic flux leakage, AC/DC magnetization modes, electromagnetic yokes, 10 lb dead-weight lift verification, and demagnetization.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: النظرية الكهرومغناطيسية",
			chapterTitleEn: "Chapter 1: Electromagnetic Theory",
			pageTitleAr: "النطاقات المغناطيسية ومجالات تسرب الفيض (Flux Leakage)",
			pageTitleEn: "Magnetic Domains & Magnetic Flux Leakage Mechanics",
			learningObjectivesAr: [
				"تفسير المجالات المغناطيسية (Magnetic Domains) والنفوذية المغناطيسية للمواد الفيرومغناطيسية.",
				"شرح آلية تسرب التدفق المغناطيسي (MFL) عند الشروخ السطحية وشبه السطحية ولماذا تكون الحساسية أعلى عند التعامد.",
				"ربط منحنى المغنطة (B-H Hysteresis Loop) بالتشبع والمغناطيسية المتبقية والقوة القسرية."
			],
			learningObjectivesEn: [
				"Explain magnetic domains and relative permeability in ferromagnetic materials.",
				"Describe magnetic flux leakage (MFL) formation and the requirement for flux-to-flaw perpendicularity.",
				"Relate B-H hysteresis loop parameters to saturation, retentivity, and coercive force."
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
			keyPointsAr: ["أعلى حساسية لكشف العيب تحدث عندما تكون خطوط الفيض عمودية بزاوية 90° على اتجاه الشق.", "إذا كانت خطوط الفيض موازية للشق تماماً، فلن يحدث تسرب للفيض ولن تظهر أي دلالة."],
			keyPointsEn: ["Maximum detection sensitivity occurs when magnetic flux lines intersect flaw orientation at 90°.", "Flaws parallel to flux lines generate zero leakage and cannot be detected."],
			formula: {
				latex: "B = \\mu \\cdot H, \\quad \\text{Flux Reluctance } \\mathcal{R} = \\frac{l}{\\mu A}",
				descriptionAr: "كثافة الفيض B بدلالة النفاذية μ والمجال H، وممانعة المسار المغناطيسي R",
				descriptionEn: "Magnetic flux density B = mu * H, and reluctance R of magnetic circuit"
			}
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 2: Interactive Virtual Laboratory",
			pageTitleAr: "معمل محاكاة خطوط تسرب الفيض المغناطيسي وحاضنة الـ Yoke",
			pageTitleEn: "Magnetic Flux Leakage & Yoke Field Virtual Lab",
			learningObjectivesAr: [
				"تشغيل المحاكاة التفاعلية لتوزيع خطوط الفيض حول اليوك الكهرومغناطيسي ومراقبة أثر اتجاه الشق.",
				"تقييم تغير قوة المجال والتسرب المغناطيسي بتغير زاوية الفحص والفجوة الهوائية.",
				"توثيق شرط الفحص في اتجاهين متعامدين تقريباً لتحسين احتمالية الكشف عن الشروخ العشوائية."
			],
			learningObjectivesEn: [
				"Operate the MFL virtual lab to visualize yoke field lines and crack-orientation sensitivity.",
				"Evaluate flux density variations caused by leg spacing, lift-off, and defect depth.",
				"Apply two-directional magnetization strategy to cover arbitrarily oriented discontinuities."
			],
			contentAr: `شغّل المعمل التفاعلي أدناه لدراسة كيفية انحناء خطوط الفيض المغناطيسي وتجمع الجسيمات المغناطيسية فوق الشقوق.
تحكم في زاوية الشق، ونوع التيار (AC تيار متردد للسطح، أو DC تيار مستمر للأعماق)، وشاهد كيف تنجذب الجسيمات لتشكل مؤشراً واضحاً.`,
			contentEn: `Operate the interactive simulator below to analyze magnetic flux distortion and particle attraction.
Adjust crack angle and current mode (AC for surface vs DC for subsurface) to view flux lines and particle bridge formations.`,
			experimentId: "exp-mt-flux-leakage",
			experimentFocus: "flux_angle"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: أنواع التيارات ومعدات المغنطة",
			chapterTitleEn: "Chapter 3: Magnetizing Currents & Equipment",
			pageTitleAr: "التيار المتردد AC والتيار المستمر ومواصفات الحاضنة Yoke",
			pageTitleEn: "AC vs DC Currents & Electromagnetic Yoke Standards",
			learningObjectivesAr: [
				"المقارنة بين التيار المتردد (AC) والتيار المستمر/المقوّم (HWDC/FWDC) من حيث عمق الاختراق والتأثير السطحي.",
				"تحديد معدات المغنطة المناسبة (اليوك، القضبان، الملف، والتمرير المركزي) حسب هندسة القطعة.",
				"تنفيذ اختبارات التحقق من قدرة الرفع لليوك (4.5 kg لـ AC و18 kg لـ DC) ومؤشرات اتجاه المجال."
			],
			learningObjectivesEn: [
				"Compare AC, HWDC, and FWDC magnetizing currents regarding skin effect and subsurface reach.",
				"Select suitable equipment (yoke, prods, coil, central conductor) for part geometry.",
				"Verify yoke lift capability (4.5 kg AC / 18 kg DC) and field-direction indicators before testing."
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
			keyPointsAr: ["يجب فحص قوة رفع الحاضنة (10 lbs) دورياً قبل الاستخدام في كل وردية عمل.", "التيار المتردد هو المعيار الذهبي المفضل لشروخ اللحام السطحية."],
			keyPointsEn: ["Yoke dead-weight lift test (10 lb AC) is mandatory at the start of each work shift.", "AC current is the global standard for detecting surface weld cracks."],
			experimentId: "exp-mt-flux-leakage",
			experimentFocus: "ac_dc_yoke"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: وسائط الفحص والجسيمات",
			chapterTitleEn: "Chapter 4: Inspection Media & Particles",
			pageTitleAr: "الجسيمات الجافة والمعلقة الرطبة والجسيمات الفلورية",
			pageTitleEn: "Dry Powders, Wet Suspensions & Fluorescent Media",
			learningObjectivesAr: [
				"التمييز بين المساحيق الجافة والمعلقات الرطبة المرئية والفلورية ومجال استخدام كل وسط.",
				"تنفيذ اختبار تركيز الوسط الرطب بأنبوب الطرد المركزي (Settling Test) لضبط نسبة الجسيمات.",
				"تحديد شروط التباين والإضاءة المطلوبة لإظهار التراكمات الدقيقة دون خلفية مشوشة."
			],
			learningObjectivesEn: [
				"Differentiate dry powders, visible wet suspensions, and fluorescent particles by application.",
				"Perform centrifuge settling tests to maintain wet-bath particle concentration within tolerance.",
				"Maintain proper surface contrast and illumination for clear particle indications."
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
			keyPointsAr: ["يجب رج أو تقليب خزان المعلق الرطب باستمرار لمنع ترسب الجسيمات في القاع.", "مؤشر كاسترول (Castrol Strips) أو قرص باي (Pie Gauge) يُستخدم للتحقق من اتجاه وكفاءة المجال."],
			keyPointsEn: ["Continuous bath agitation prevents particle settling in reservoir tanks.", "Pie gauges or Castrol strips verify adequate field strength and direction."]
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: إزالة المغناطيسية المتبقية",
			chapterTitleEn: "Chapter 5: Demagnetization Protocols",
			pageTitleAr: "طرق تصفير المجال المغناطيسي المتبقي وقياسه",
			pageTitleEn: "Demagnetization Procedures & Residual Field Gauging",
			learningObjectivesAr: [
				"تحديد الحالات التي تستوجب إزالة المغناطيسية المتبقية (مثل اللحام اللاحق، التجميع الدقيق، أو الطيران).",
				"تطبيق تقنيات إزالة المغنطة بالتيار المتردد المتناقص أو العكسي المتدرج.",
				"قياس المجال المتبقي باستخدام مقياس Gauss/Field Indicator والتأكد من عدم تجاوز الحد المسموح."
			],
			learningObjectivesEn: [
				"Identify situations requiring demagnetization (e.g., arc blow risk, machining, bearing assemblies).",
				"Apply decaying AC or step-down reversing DC demagnetization procedures effectively.",
				"Verify residual magnetic field strength using calibrated gaussmeters or field indicators."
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
			keyPointsAr: ["انحراف قوس اللحام (Arc Blow) هو المؤشر الميداني الأكثر وضوحاً لوجود مغناطيسية متبقية عالية.", "الصلب الكربوني الصلب ذو الكربون العالي يملك احتفاظية عالية ويصعب إزالة مغنطته مقارنة بالحديد المطاوع."],
			keyPointsEn: ["Arc blow during welding is a primary indicator of excessive residual magnetism.", "High-carbon alloys exhibit high retentivity and coercive force, demanding stronger demagnetizing fields."],
			experimentId: "exp-mt-flux-leakage",
			experimentFocus: "demag"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: معايير القبول والرفض",
			chapterTitleEn: "Chapter 6: Acceptance & Rejection Codes",
			pageTitleAr: "حدود الرفض المعيارية في ASME Sec VIII وAWS D1.1",
			pageTitleEn: "Code Rejection Thresholds: ASME Sec VIII & AWS D1.1",
			learningObjectivesAr: [
				"تطبيق معايير القبول في ASME Sec VIII Appendix 6 وAWS D1.1 للتمييز بين الشروخ والإشارات المقبولة.",
				"فهم التمييز بين الإشارة الخطية والمدورة والإشارات الناتجة عن تغير النفاذية عند حدود اللحام.",
				"التحقق من حدود القبول الخاصة بكل مواصفة وتوثيق أبعاد الدلالة بدقة."
			],
			learningObjectivesEn: [
				"Apply ASME Sec VIII Appendix 6 and AWS D1.1 acceptance thresholds for linear and rounded indications.",
				"Separate true discontinuities from metallurgical or permeability-change indications.",
				"Record accurate flaw dimensions and confirm governing edition clauses prior to release."
			],
			contentAr: `معايير القبول في كود ASME Section VIII Div 1 (Appendix 6):
تُعتبر الدلالة ذات صلة (Relevant) إذا تجاوز طولها 1.5 ملم (1/16 بوصة).
تُرفض الحالات الآتية قطعياً:
1. أي دلالة خطية ذات صلة (Relevant Linear Indication) يزيد طولها عن 1.5 ملم - الشروخ والتمزقات مرفوضة فوراً.
2. أي دلالة دائرية ذات صلة يزيد قطرها عن 5 ملم (3/16 بوصة).
3. وجود 4 دلالات دائرية متراصفة أو أكثر تفصل بينها مسافة 1.5 ملم أو أقل من الحافة للحافة.
في كود اللحام الإنشائي AWS D1.1:
- يُرفض أي شرخ مهما كان صغيراً في وصلات اللحام.
- يجب توثيق وإصلاح جميع مناطق نقص الانصهار.`,
			contentEn: `ASME Sec VIII Div 1 Mandatory Appendix 6 criteria:
Relevant threshold > 1.5 mm (1/16 in).
Rejectable conditions:
1. Any relevant linear indication (cracks, lack of fusion of any length > 1.5 mm).
2. Any relevant rounded indication > 5 mm (3/16 in).
3. Four or more relevant rounded indications aligned in a row separated by 1.5 mm or less.
AWS D1.1 Structural Welding:
- Cracks are unconditionally prohibited in all cyclic and static weld categories.`,
			keyPointsAr: ["الشروخ في اختبار MT مرفوضة دائماً ولا يُسمح بها تحت أي ظرف في كودات الضغط والإنشاءات.", "يجب تنظيف القطعة بعد الفحص لإزالة برادة الحديد لمنع تآكل السطح لاحقاً."],
			keyPointsEn: ["Cracks are unconditionally rejectable under all pressure vessel and structural codes.", "Post-cleaning to remove residual particles is essential to avoid galvanic surface corrosion."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: أفضل الممارسات الميدانية",
			chapterTitleEn: "Chapter 7: Field Best Practices",
			pageTitleAr: "إرشادات مفتشي إنسكو للتحكم في الحاضنة والطلاء الأبيض",
			pageTitleEn: "INSCO Field Best Practices for MT Inspection",
			learningObjectivesAr: [
				"تطبيق ضوابط السلامة الميدانية لتفادي الحرق القوسي (Arc Strikes) عند استخدام القضبان (Prods).",
				"ضبط تسلسل الفحص (الطريقة المستمرة vs المتبقية) ومراقبة سماكة الطلاء المسموح به.",
				"توثيق تقارير فحص MT كاملة تشمل نوع التيار، الوسط، الفحص بالاتجاهين، وإزالة المغنطة."
			],
			learningObjectivesEn: [
				"Prevent arc strikes and overheating damage when using prod contacts in the field.",
				"Select continuous vs. residual sequencing and verify coating-thickness limits.",
				"Document complete MT reports including current waveform, media, dual-direction scan, and demag check."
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
			keyPointsAr: ["الدهان الأبيض السميك يسبب انخفاضاً حاداً في حساسية الفحص.", "طريقة المغنطة المستمرة (Continuous Method) أكثر حساسية بمراحل من طريقة المجال المتبقي (Residual Method)."],
			keyPointsEn: ["Excessively thick contrast paint sharply degrades leakage field detection.", "Continuous magnetization provides drastically higher sensitivity than residual testing."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فحص الجسيمات المغناطيسية",
			pageTitleEn: "Magnetic Particle Testing Review Examination",
			learningObjectivesAr: [
				"تقييم فهم النظرية المغناطيسية، اختيار التيار، فحص الوسائط، وإزالة المغناطيسية.",
				"تطبيق شروط الفحص ومعايير القبول على سيناريوهات واقعية لفحص اللحامات والمسبوكات.",
				"تحديد النقاط الفنية المحتاجة إلى مراجعة قبل الاختبار العملي."
			],
			learningObjectivesEn: [
				"Evaluate understanding of flux leakage, current selection, media control, and demagnetization.",
				"Solve practical inspection and acceptance questions grounded in industrial MT standards.",
				"Identify areas needing reinforcement ahead of qualification testing."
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
			keyPointsAr: ["تحقق من اتجاه وكثافة التدفق بمؤشر Pie Gauge أو شريحة QQI، ولا تكتفِ برفع الوزن الميت وحده عند تعقد الهندسة.", "الفحص بالفولاذ المقاوم للصدأ الأوستنيتي (FCC) غير ممكن بطريقة MT لانعدام النفاذية الفيرومغناطيسية."],
			keyPointsEn: ["Verify directional flux adequacy with Pie Gauge or QQI shims alongside daily yoke dead-weight checks.", "Non-ferromagnetic austenitic stainless steels (FCC) and aluminum alloys cannot be inspected via MT."],
			quizQuestion: {
				questionAr: "ما هي قدرة الرفع الميكانيكية بالوزن الميت (Dead-Weight Lifting Power) المطلوبة لحاضنة التيار المتردد (AC Yoke) للتأكد من كفاءتها طبقاً لكود ASME Sec V Art 7؟",
				questionEn: "What is the required dead-weight lifting capacity for an AC yoke per ASME Section V Article 7?",
				optionsAr: [
					"10 أرطال (4.5 كجم) عند مسافة التباعد القصوى بين الساقين",
					"40 رطلاً (18.1 كجم)",
					"1 رطل (0.45 كجم)",
					"100 رطل"
				],
				optionsEn: [
					"10 lbs (4.5 kg) at maximum operating leg spacing",
					"40 lbs (18.1 kg)",
					"1 lb (0.45 kg)",
					"100 lbs"
				],
				correctIndex: 0,
				explanationAr: "ينص كود ASME Section V Article 7 وASTM E709 على أن حاضنات التيار المتردد (AC Yoke) يجب أن ترفع وزناً معيارياً لا يقل عن 10 أرطال (4.5 كجم)، بينما حاضنات التيار المستمر (DC Yoke) يلزمها رفع 40 رطلاً (18.1 كجم).",
				explanationEn: "ASME Sec V Art 7 and ASTM E709 mandate that an AC yoke must lift a 10 lb (4.5 kg) certified test weight at the maximum pole spacing used during inspection."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-rt.ts
var book_rt_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$9 });
var textbook$9 = {
	id: "book-rt",
	discipline: "RT",
	colorTheme: {
		primary: "text-emerald-400",
		gradient: "from-[#0b3320] via-[#104a2f] to-[#071f13]",
		border: "border-emerald-500/40",
		badgeBg: "bg-emerald-500/20",
		badgeText: "text-emerald-300",
		accent: "border-emerald-400"
	},
	titleAr: "المرجع الأكاديمي في فحص التصوير الإشعاعي (RT)",
	titleEn: "Academic Textbook of Radiographic Testing (RT)",
	subtitleAr: "فيزياء الأشعة، النظائر المشعة، جودة الصورة IQI، وتفسير الأفلام الصناعية",
	subtitleEn: "Radiation Physics, Radioisotopes, Image Quality Indicators & Film Interpretation",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 8,
	applicableStandards: [
		"ASME Sec V Art 2",
		"ASME Sec VIII",
		"API 1104",
		"ISO 17636",
		"ASTM E1032"
	],
	coverSummaryAr: "تغطية متكاملة لفيزياء الأشعة السينية وأشعة جاما، النظائر المشعة الصناعية (Ir-192, Co-60, Se-75)، قانون التربيع العكسي، الكثافة الضوئية (Density)، واللاتماثل الهندسي (Ug).",
	coverSummaryEn: "Comprehensive treatment of X-ray and gamma radiation physics, industrial isotopes (Ir-192, Co-60, Se-75), inverse square law, film optical density, and geometric unsharpness (Ug).",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: فيزياء الإشعاع وتوليد الأشعة",
			chapterTitleEn: "Chapter 1: Radiation Physics & Generation",
			pageTitleAr: "الأشعة السينية، أشعة جاما، واضمحلال النظائر المشعة",
			pageTitleEn: "X-Rays, Gamma Rays & Radioactive Isotope Decay",
			learningObjectivesAr: [
				"تفسير طبيعة الأشعة السينية وأشعة جاما وآليات التفاعل مع المادة (التأثير الكهروضوئي وكومبتون).",
				"مقارنة المصادر المشعة الشائعة (Ir-192, Se-75, Co-60) من حيث الطاقة وعمر النصف ونطاق السماكة.",
				"استخدام قانون التوهين الأسي (I = I₀ e⁻μx) لربط السمك ومعامل التوهين بنفاذ الإشعاع."
			],
			learningObjectivesEn: [
				"Explain X-ray and gamma-ray generation and photon interactions (photoelectric and Compton).",
				"Compare Ir-192, Se-75, and Co-60 sources by energy, half-life, and steel thickness range.",
				"Use exponential attenuation (I = I₀ e⁻μx) to analyze thickness sensitivity and contrast."
			],
			contentAr: `التصوير الإشعاعي الصناعي (RT) يستخدم الإشعاع الكهرومغناطيسي عالي الطاقة قصير الطول الموجي لاختراق المواد المعتمة وتكوين صورة دائمة على فيلم فوتوغرافي حساس أو لاقط رقمي.
مصادر الإشعاع الصناعي:
1. أنابيب الأشعة السينية (X-Ray Tubes):
   - يتم توليدها كهربائياً عن طريق تسريع الإلكترونات من المهبط (Cathode) وصدمها بالمصعد المعدني (Anode / Tungsten Target).
   - يتم التحكم في قوة الاختراق عبر فرق الجهد بالكيلوفولت (kV)، وفي شدة الإشعاع عبر تيار الأنبوب بالميلي أمبير (mA).
   - ميزة كبرى: يمكن إطفاؤها كهربائياً بأمان فوري.
2. النظائر المشعة (Gamma Ray Radioisotopes):
   - نوى ذرات غير مستقرة تطلق أشعة جاما ذات طاقات محددة تلقائياً أثناء اضمحلالها الإشعاعي:
     * الإيريديوم-192 (Ir-192): طاقة 0.31 إلى 0.61 MeV، عمر النصف نحو 74 يوماً، لفحص الفولاذ من 10 إلى 50 ملم.
     * الكوبالت-60 (Co-60): طاقة 1.17 و1.33 MeV، عمر النصف 5.27 سنة، لفحص المقاطع الفولاذية الثقيلة (50 إلى 150 ملم).
     * السيلينيوم-75 (Se-75): طاقة ناعمة 0.22 MeV، عمر النصف 120 يوماً، لفحص الأنابيب رقيقة الجدار والفولاذ المقاوم للصدأ.`,
			contentEn: `Industrial radiography employs high-energy, short-wavelength electromagnetic photons to penetrate opaque materials and expose radiographic film or digital detector arrays.
Sources:
1. X-Ray Generators: Electrically generated by decelerating high-velocity electrons into a tungsten anode. Penetrating quality is governed by kilovoltage (kV), beam intensity by tube current (mA). Immediate electrical shutoff.
2. Gamma Radioisotopes: Natural radioisotopes decaying spontaneously:
   - Iridium-192 (Ir-192): Energy 0.3-0.6 MeV, half-life 73.8 days, steel range 10-50 mm.
   - Cobalt-60 (Co-60): Energy 1.17 & 1.33 MeV, half-life 5.27 years, steel range 50-150 mm.
   - Selenium-75 (Se-75): Softer spectrum, half-life 120 days, ideal for thin-wall alloy piping.`,
			keyPointsAr: ["أشعة جاما لا يمكن إطفاؤها بمفتاح كهربائي؛ ويجب تخزين المصدر داخل حاوية تدريع ثقيلة من نضيد اليورانيوم المنضب أو الرصاص (Camera/Exposure Device).", "عمر النصف (Half-Life) هو الزمن اللازم لتقليص نشاط المصدر الإشعاعي إلى نصف قيمته الأصلية."],
			keyPointsEn: ["Gamma isotope decay is spontaneous and cannot be switched off; exposure devices use depleted uranium shielding.", "Half-life is the time required for a radioisotope to decay to half its initial activity."],
			formula: {
				latex: "A = A_0 \\cdot e^{-\\lambda t} = A_0 \\cdot (0.5)^{\\frac{t}{T_{1/2}}}",
				descriptionAr: "قانون الاضمحلال الإشعاعي لحساب النشاطية A بدلالة عمر النصف T_1/2 والزمن t",
				descriptionEn: "Radioactive decay law computing remaining activity A after elapsed time t"
			}
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 2: Interactive Virtual Laboratory",
			pageTitleAr: "معمل محاكاة قانون التربيع العكسي وتدريع الإشعاع (HVL)",
			pageTitleEn: "Inverse Square Law & Radiation Shielding Virtual Lab",
			learningObjectivesAr: [
				"تطبيق قانون التربيع العكسي لحساب شدة الإشعاع وزمن التعرض عند تغير المسافة بين المصدر والفيلم.",
				"استخدام المحاكاة التفاعلية لتقدير أثر حواجز الرصاص والفولاذ (HVL/TVL) على خفض معدل الجرعة.",
				"تحديد مسافة الحاجز الآمن لتقييد التعرض المهني والعام ضمن الحدود النظامية."
			],
			learningObjectivesEn: [
				"Apply the inverse-square law to calculate dose-rate changes and exposure time adjustments.",
				"Use the interactive lab to evaluate lead and steel shielding attenuation via HVL/TVL.",
				"Determine safe controlled-area boundary distances for radiation protection compliance."
			],
			contentAr: `شغّل المعمل التفاعلي أدناه لدراسة حسابات السلامة الإشعاعية وشدة الجرعة.
تحكم في مسافة المفتش عن المصدر (Distance)، وسماكة حاجز التدريع بالرصاص أو الخرسانة، وشاهد كيف تتناقص الجرعة الإشعاعية المقاسة بجهاز المسح (Survey Meter) لتحديد حزام العزل الأمني للحماية.`,
			contentEn: `Operate the interactive simulator below to analyze radiation safety calculations and shielding factors.
Adjust distance and shield material thickness (lead/concrete) to calculate Geiger counter exposure rates and cordon safety perimeters.`,
			experimentId: "exp-rt-shielding-lab",
			experimentFocus: "shielding"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: جودة الصورة واللاتماثل الهندسي",
			chapterTitleEn: "Chapter 3: Image Quality & Geometric Unsharpness",
			pageTitleAr: "اللاتماثل الهندسي (Ug) ومؤشرات جودة الصورة (IQI / Penetrameters)",
			pageTitleEn: "Geometric Unsharpness (Ug) & Image Quality Indicators (IQI)",
			learningObjectivesAr: [
				"حساب عدم الوضوح الهندسي (Ug = F·d / D) والتحقق من عدم تجاوز الحدود المسموح بها في ASME Sec V Art 2.",
				"اختيار مؤشر جودة الصورة (IQI: سلكي أم بلوحة مثقوبة) وتحديد السلك/الثقب الأساسي المطلوب ظهوره.",
				"توضيح العلاقة بين حجم البؤرة والمسافة (SFD) وجودة تفاصيل الفيلم الإشعاعي."
			],
			learningObjectivesEn: [
				"Calculate geometric unsharpness (Ug = F·d / D) and compare it against ASME Sec V Art 2 limits.",
				"Select wire or hole-type IQIs and verify the required essential wire or hole visibility.",
				"Explain the trade-off between focal spot size, SFD, and radiographic detail sharpness."
			],
			contentAr: `تعتمد قدرة الفيلم الإشعاعي على كشف العيوب على ثلاثة عوامل رئيسية: الكثافة الضوئية (Density)، والتباين (Contrast)، وحدّة الوضوح (Definition).
1. اللاتماثل الهندسي (Geometric Unsharpness - Ug):
   - ضبابية حواف صورة العيب الناتجة عن أن مصدر الإشعاع ليس نقطة رياضية متناهية الصغر بل له بؤرة فيزيائية ذات أبعاد حقيقية (Focal Spot Size - F).
   - تحكمها المعادلة: Ug = (F × d) / D، حيث d هي سماكة القطعة، وD هي المسافة من المصدر إلى سطح القطعة.
   - يفرض كود ASME Sec V Art 2 حدوداً قصوى لـ Ug:
     * للسماكات حتى 2 بوصة (50 ملم): ألا يتجاوز Ug قيمة 0.51 ملم (0.020 بوصة).
2. مؤشر جودة الصورة (IQI / Penetrameter):
   - أداة معيارية تُوضع على جانب المصدر للقطعة لإثبات تحقيق الحساسية المطلوبة (عادة حساسية 2%):
     * مؤشرات الثقوب (Hole Type): صفيحة معيارية بسماكة T تحتوي ثقوباً بأقطار 1T و2T و4T (مطلوب عادة رؤية الثقب 2T).
     * المؤشرات السلكية (Wire Type ASTM / ISO): أسلاك معيارية بأقطار متدرجة؛ ويشترط الكود رؤية سلك محدد بأدق قطر مطلوب.`,
			contentEn: `Radiographic quality hinges on Density, Contrast, and Definition.
1. Geometric Unsharpness (Ug): Edge penumbra blurring caused by the finite dimensions of the focal spot size (F):
   Ug = (F * d) / D, where d is component thickness and D is source-to-object distance.
   ASME Sec V Article 2 limits Ug to <= 0.51 mm (0.020 in) for thickness <= 50 mm.
2. Image Quality Indicators (IQI / Penetrameters):
   Verified standard placed on the source-side to validate 2% image sensitivity:
   - Hole-type: Plaque of thickness T with 1T, 2T, 4T holes (2T hole visibility typical).
   - Wire-type (ASTM E747 / ISO 19232): Graded wire diameters where the designated thin wire must be distinctly resolved.`,
			keyPointsAr: ["لتقليل اللاتماثل الهندسي Ug، يجب زيادة مسافة المصدر (D) أو اختيار مصدر ذي بؤرة أصغر (F).", "إذا وُضع مؤشر الـ IQI على جانب الفيلم بدلاً من جانب المصدر، يُشترط وضع حرف الرصاص (F) بجواره وتخفيض السلك المطلوب درجة واحدة."],
			keyPointsEn: ["Minimizing geometric unsharpness requires maximizing source-to-film distance or choosing smaller focal spots.", "Film-side IQI placement requires a lead letter \"F\" and a stricter wire resolution requirement."],
			formula: {
				latex: "U_g = \\frac{F \\cdot d}{D}, \\quad D = \\text{Source-to-Object Distance}",
				descriptionAr: "قانون اللاتماثل الهندسي Ug بدلالة حجم بؤرة المصدر F وسماكة المادة d والمسافة D",
				descriptionEn: "Geometric unsharpness formula Ug = F * d / D"
			},
			experimentId: "exp-rt-shielding-lab",
			experimentFocus: "ug_iqi"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: الكثافة الضوئية وتحميض الأفلام",
			chapterTitleEn: "Chapter 4: Optical Density & Darkroom Processing",
			pageTitleAr: "قياس الكثافة الضوئية (H&D) وخطوات التحميض والتثبيت",
			pageTitleEn: "Film Optical Density (H&D) & Darkroom Chemical Processing",
			learningObjectivesAr: [
				"تفسير منحنى الكثافة الضوئية (H&D Characteristic Curve) وحساب التباين والتدرج الصوري.",
				"التحقق من حدود الكثافة الضوئية المقبولة في منطقة اللحام ومؤشر IQI باستخدام Densitometer معاير.",
				"تشخيص عيوب التحميض في الغرفة المظلمة مثل آثار الأصابع، الشحنة الساكنة، أو عدم كفاية التثبيت."
			],
			learningObjectivesEn: [
				"Interpret film H&D characteristic curves and relate film gradient to defect contrast.",
				"Verify acceptable optical density bounds across weld and IQI zones using a calibrated densitometer.",
				"Diagnose darkroom processing artifacts such as static marks, fogging, or poor fixation."
			],
			contentAr: `الكثافة الضوئية (Transmitted Optical Density - D):
مقياس لدرجة اسوداد الفيلم بعد التحميض، وتُقاس بجهاز الدنسيتوميتر (Densitometer): D = log₁₀(I₀ / I_t).
متطلبات كود ASME Section V Article 2 لكثافة الفيلم الإشعاعي:
- صور الأشعة السينية (X-Ray): يجب أن تكون الكثافة في منطقة اللحام بين 1.8 إلى 4.0 H&D.
- صور أشعة جاما (Gamma Ray): يجب أن تكون الكثافة بين 2.0 إلى 4.0 H&D.
- التفاوت المسموح في الكثافة عبر الصورة المركبة يجب ألا يتجاوز -15% أو +30% عن الكثافة المقاسة بجوار الـ IQI.
خطوات التحميض الكيميائي المعياري في الغرفة المظلمة:
1. التحميض (Developing): عند درجة حرارة 20°م لمدة 5 دقائق لتحويل بلورات بروميد الفضة المتأثرة بالإشعاع إلى فضة معدنية سوداء.
2. حمام الإيقاف (Stop Bath): غمر الفيلم في حمض الخليك المخفف لمدة 30 ثانية لوقف عملية التحميض فوراً.
3. التثبيت (Fixing): إذابة بلورات الفضة غير المعرضة وإزالتها لحفظ الصورة بشكل دائم (لمدة 10 إلى 15 دقيقة).
4. الغسيل النهائي والتجفيف (Washing & Drying): غسيل بالماء الجاري لمدة 20 دقيقة لإزالة بقايا الثيوسلفات لمنع اصفرار الفيلم مع الزمن.`,
			contentEn: `Optical Density (D) quantifies radiographic film blackening: D = log10(I0 / It).
ASME Section V Article 2 limits:
- X-Ray Radiographs: Density must be between 1.8 and 4.0 H&D across the weld seam.
- Gamma Radiographs: Density must be between 2.0 and 4.0 H&D.
- Permitted density variation: -15% to +30% relative to the density adjacent to the IQI.
Standard 5-Step Darkroom Processing:
1. Developer: 5 min at 20°C converts exposed silver halide to metallic silver.
2. Stop Bath: 30 sec acid bath terminates development immediately.
3. Fixer: 10-15 min dissolves unexposed silver halide to preserve image permanence.
4. Wash: 20 min running water removes thiosulfate chemicals.
5. Dry: Dust-free warm air drying.`,
			keyPointsAr: ["جهاز الدنسيتوميتر يجب معايرته بلوك كثافة معتمد (Step Wedge Calibration Film) كل 90 يوماً.", "التحميض عند درجات حرارة أعلى من 24°م يسبب تشوه المستحلب الحساس وحبيبات خشنة."],
			keyPointsEn: ["Densitometers must be calibrated against certified step tablets every 90 days.", "Overheating developer solutions above 24°C produces chemical fog and coarse graininess."],
			experimentId: "exp-rt-shielding-lab",
			experimentFocus: "film_density"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: تفسير عيوب اللحام الإشعاعية",
			chapterTitleEn: "Chapter 5: Weld Discontinuity Interpretation",
			pageTitleAr: "المظاهر الإشعاعية لعيوب اللحام على الفيلم الصناعي",
			pageTitleEn: "Radiographic Signatures of Welding Flaws on Film",
			learningObjectivesAr: [
				"تمييز البصمات الإشعاعية لعيوب اللحام الشائعة (عدم الانصهار، نقص التغلغل، الشروخ، المسامية، والخبث).",
				"ربط زاوية الأشعة باتجاه الشقوق لتفسير سبب احتمال اختفاء الشرخ المائل عن محور الشعاع.",
				"فصل العيوب الحقيقية في المعدن عن عيوب الفيلم أو الشاشة (Artifacts) قبل إصدار الحكم."
			],
			learningObjectivesEn: [
				"Recognize radiographic signatures of porosity, slag, lack of fusion, lack of penetration, and cracks.",
				"Explain how beam orientation relative to planar cracks governs radiographic detectability.",
				"Separate true weld discontinuities from film or screen artifacts prior to disposition."
			],
			contentAr: `تظهر العيوب على الفيلم الإشعاعي نتيجة اختلاف امتصاص الإشعاع:
1. الشقوق (Cracks):
   - خطوط داكنة رفيعة جداً، متعرجة وذات نهايات مدببة وحادة.
2. نقص الانصهار (Lack of Fusion - LOF):
   - خط داكن مستقيم ذو حافة حادة جداً ومستوية على أحد جانبي خط اللحام (يمثل عدم اندماج المعدن مع جدار الأخدود).
3. نقص التغلغل عند الجذر (Lack of Penetration - LOP):
   - شريط داكن مستمر أو متقطع في منتصف خط اللحام تماماً، بحواف مستقيمة موازية لمحور اللحام (يمثل عدم وصول اللحام لكامل سماكة الجذر).
4. التقويض (Undercut):
   - شريط عريض داكن غير منتظم الحواف يمتد على طول حافة حزام اللحام (Toe).
5. خبث اللحام (Slag Inclusions):
   - بقع داكنة غير منتظمة الشكل، مستطيلة أو ذيلية، ناتجة عن انحباس بودرة اللحام داخل المعدن.
6. المسامية الغازية (Gas Porosity):
   - دوائر داكنة ملساء الحواف ومستديرة تماماً ناتجة عن فقاعات الغاز المحبوسة.
7. الإشعاع الزائف (Artifacts):
   - بقع ناتجة عن خدش المستحلب أو تفريغ الكهرباء الاستاتيكية أو علامات ثني الفيلم (Crimp Marks).`,
			contentEn: `Flaw radiographic signatures:
1. Cracks: Thin, jagged, dark lines with sharp tail terminations.
2. Lack of Fusion (LOF): Very straight, sharp dark line aligned along weld bevel sidewall.
3. Lack of Penetration (LOP): Continuous or intermittent straight-edged dark band centered along root centerline.
4. Undercut: Broad, wavy dark line running along the weld toe transition.
5. Slag Inclusions: Dark, irregular, elongated indications with jagged borders.
6. Porosity: Round, smooth-edged dark spots occurring isolated, clustered, or linear.
7. Artifacts: False indications from static discharge, film crimping, or water spots.`,
			keyPointsAr: ["العيوب التي تقلل سماكة المعدن (فجوات، شقوق) تظهر داكنة (أكثر سواداً) لأنها تسمح بمرور إشعاع أكبر.", "الشوائب الثقيلة كالتنجستن (Tungsten Inclusions) تظهر بيضاء ناصعة لأن كثافتها أعلى من الفولاذ فتمتص الإشعاع بالكامل."],
			keyPointsEn: ["Voids and volume losses appear darker because they transmit higher radiation doses.", "Tungsten inclusions appear bright white because tungsten absorption exceeds steel."]
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: معايير القبول والرفض",
			chapterTitleEn: "Chapter 6: Acceptance & Rejection Codes",
			pageTitleAr: "حدود القبول والرفض في كودات ASME Sec VIII وAPI 1104",
			pageTitleEn: "Acceptance Criteria: ASME Section VIII & API 1104",
			learningObjectivesAr: [
				"تطبيق معايير القبول في ASME Section VIII (UW-51 / UW-52) وAPI 1104 على الدلالات المستطيلة والمستديرة.",
				"حساب حدود المسامية المقبولة وتوزيع الشوائب المسموح بها تبعاً لسمك اللحام.",
				"التحقق من التزام التقرير بإصدار الكود الفعلي ومواصفة التفتيش الخاصة بالمشروع."
			],
			learningObjectivesEn: [
				"Apply ASME Section VIII (UW-51 / UW-52) and API 1104 acceptance criteria for planar and volumetric flaws.",
				"Evaluate elongated slag and porosity distribution limits relative to weld thickness.",
				"Confirm current code edition mandates and project-specific acceptance overlays before release."
			],
			contentAr: `معايير القبول في كود ASME Section VIII Div 1 (UW-51):
1. العيوب المرفوضة قطعياً:
   - أي شرخ (Crack) أو منطقة نقص انصهار (Lack of Fusion) أو نقص تغلغل غير كامل في الجذر مرفوضة تماماً بصرف النظر عن طولها.
2. عيوب الخبث والعيوب الخطية (Elongated Inclusions):
   - تُرفض إذا زاد طولها عن:
     * 6 ملم (1/4 بوصة) للسماكات حتى 19 ملم.
     * ثلث السماكة (t/3) للسماكات من 19 ملم إلى 57 ملم.
     * 19 ملم (3/4 بوصة) للسماكات الأكبر من 57 ملم.
     * وجود مجموعة عيوب خطية على خط واحد يزيد طولها الإجمالي عن سماكة اللحام t في طول 12t.
3. المسامية (Porosity):
   - يتم تقييمها بمقارنة الفيلم الإشعاعي بمخططات المسامية القياسية (Porosity Charts) الملحقة بالكود (Appendix 4) لتحديد الحجم والعدد المسموح لكل بوصة مربعة.`,
			contentEn: `ASME Sec VIII Div 1 Paragraph UW-51 limits:
1. Unconditional Rejections: Any crack, lack of fusion, or incomplete penetration is unconditionally rejected.
2. Elongated / Slag Inclusions: Rejected if length exceeds:
   - 6 mm (1/4 in) for t <= 19 mm.
   - t/3 for 19 mm < t <= 57 mm.
   - 19 mm (3/4 in) for t > 57 mm.
   - Group of aligned inclusions exceeding t in total length within a 12t weld segment.
3. Porosity: Evaluated by direct comparison against ASME Appendix 4 Porosity Charts.`,
			keyPointsAr: ["كود خطوط الأنابيب API 1104 يسمح بأطوال محدودة من نقص التغلغل عند الجذر في الشروط غير الحرجة، بينما يرفضها ASME UW-51 رفضاً تاماً.", "يجب حفظ الأفلام الإشعاعية في بيئة جافة ومكيفة لمدة لا تقل عن 5 سنوات طبقاً لمتطلبات الكود."],
			keyPointsEn: ["API 1104 allows limited root LOP in non-critical lines, whereas ASME UW-51 rejects it completely.", "Radiographs must be preserved in climate-controlled archives for at least 5 years per code."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: السلامة الإشعاعية وحسابات ALARA",
			chapterTitleEn: "Chapter 7: Radiation Protection & ALARA",
			pageTitleAr: "حدود الجرعات ومسافة الأمان والحسابات الرياضية للحماية",
			pageTitleEn: "Dose Limits, Safety Perimeters & Shielding Physics",
			learningObjectivesAr: [
				"تطبيق مبدأ ALARA عبر محاور الزمن والمسافة والدرع الواقي لتقليل الجرعة الإشعاعية.",
				"تفسير حدود الجرعات المهنية والبيئية واستخدام أجهزة المسح (Survey Meters) ومقاييس الجرعة الشخصية.",
				"إعداد خطة الطوارئ الميدانية للتعامل مع انحباس المصدر أو فقدانه وفق اللوائح الرقابية."
			],
			learningObjectivesEn: [
				"Apply ALARA controls using time, distance, and shielding to minimize occupational dose.",
				"Use calibrated survey meters, pocket dosimeters, and barrier posting per regulatory limits.",
				"Outline emergency response steps for stuck-source or damaged-camera incidents."
			],
			contentAr: `السلامة الإشعاعية هي الركيزة الأخطر في التصوير الإشعاعي الصناعي:
- مبادئ ALARA (As Low As Reasonably Achievable):
  * تقليل الجرعة الإشعاعية إلى أدنى مستوى ممكن عبر الركائز الثلاث:
    1. الوقت (Time): تقليل زمن التواجد قرب المصدر.
    2. المسافة (Distance): زيادة المسافة وفق قانون التربيع العكسي (مضاعفة المسافة تقلل الجرعة إلى الربع).
    3. التدريع (Shielding): استخدام حواجز من الرصاص أو التنجستن بين المصدر والعاملين.
- حدود الجرعات السنوية القانونية:
  * العاملون المهنيون في الإشعاع (Radiation Workers): أقصى جرعة سنوية 20 ملي سيفرت (20 mSv / 2 rem) في السنة.
  * عامة الجمهور (General Public): أقصى جرعة سنوية 1 ملي سيفرت (1 mSv / 0.1 rem) في السنة.
- مناطق العزل الميداني:
  * يجب إحاطة منطقة التصوير بشريط تحذير إشعاعي ثلاثي الشفرات مع لافتات واضحة وأضواء تحذيرية حمراء دوارة عند خط عزل لا تزيد الجرعة عنده عن 2 mR/hr (20 µSv/h).`,
			contentEn: `Radiation protection guidelines:
- ALARA Core Tenets:
  1. Time: Minimize duration near unshielded sources.
  2. Distance: Maximize distance per Inverse Square Law (doubling distance cuts dose rate by 75%).
  3. Shielding: Utilize high-density collimators and lead aprons.
- Legal Annual Occupational Dose Limits:
  * Radiation Workers: 20 mSv/year (2 rem/year).
  * General Public: 1 mSv/year (0.1 rem/year).
- Field Barricade Boundary: High radiation rope perimeter marked at the 2 mR/hr (20 micro-Sv/hr) isodose line with active warning flashers.`,
			keyPointsAr: ["استخدام الموجه الإشعاعي (Collimator) إلزامي في الميدان لتقليص انبعاث الأشعة وتوجيهها نحو خط اللحام فقط.", "كل مفتش إشعاعي يجب أن يحمل مقياس جرعات شخصي TLD أو OSL مع مقياس جرعة لحظي (Beeper / Rate Alarm)."],
			keyPointsEn: ["Tungsten collimators are mandatory to restrict radiation emission strictly to the target weld seam.", "Personnel must wear TLD/OSL dosimeter badges and direct-reading audio rate alarms."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فحص التصوير الإشعاعي",
			pageTitleEn: "Radiographic Testing Review Examination",
			learningObjectivesAr: [
				"تقييم استيعاب فيزياء الإشعاع، جودة الصورة، قراءة الأفلام، وحسابات السلامة الإشعاعية.",
				"حل مسائل حسابية قصيرة حول قانون التربيع العكسي وUg واختيار IQI.",
				"تحديد نقاط القوة والفجوات التي تحتاج تدريبًا عمليًا قبل اختبار التخصص."
			],
			learningObjectivesEn: [
				"Assess mastery of radiation physics, image quality, film interpretation, and ALARA safety.",
				"Solve practical calculations involving inverse-square law, Ug, and IQI selection.",
				"Identify topics requiring further study before certification examinations."
			],
			contentAr: `الخلاصة الهندسية المركّزة للتصوير الإشعاعي (RT) ومصفوفة المعايرة:
1. مصفوفة المصادر والضوابط (ASME Sec V Art 2 & ALARA):
   - Ir-192 (0.31–0.61 MeV، نصف عمر 73.8 يوماً، فولاذ 10–50 mm) مقابل Co-60 (1.17/1.33 MeV، نصف عمر 5.27 سنة، فولاذ 50–150 mm) مقابل Se-75 (الأنابيب الرقيقة والفولاذ المقاوم للصدأ).
   - نطاق الكثافة البصرية: 1.8–4.0 H&D للأشعة السينية X-Ray و 2.0–4.0 H&D لجاما، بتفاوت -15% إلى +30% مقارنة بمجاور مؤشر جودة الصورة IQI.
2. مثال حسابي محلول للاتماثل الهندسي Ug وقانون التربيع العكسي:
   - مصدر Ir-192 ببؤرة F = 2.5 mm يصوّر أنبوباً بسمك d = 25 mm على مسافة مصدر-جسم D = 450 mm:
     Ug = (F × d) / D = (2.5 × 25) / 450 = 0.139 mm <= 0.51 mm (مقبول وفق ASME Sec V).
   - بالسلامة الإشعاعية: إذا كانت الجرعة 80 mR/hr على بُعد 2 m، فتصبح عند 10 m: 80 × (2/10)² = 3.2 mR/hr.
3. أبرز 3 أخطاء ميدانية:
   - وضع IQI السلكي أو الثقب دون حرف الرصاص (F) عند التصوير على جانب الفيلم، أو إهمال التحقق من الكثافة في الحوائط المتغيرة السماكة.
   - الخلط بين عيوب اللحام (نقص التغلغل في محور الجذر vs نقص الانصهار على حافة درز اللحام) وعلامات التحميل الساكن/الثني في الغرفة المظلمة.
   - عدم إجراء مسح صفري بجهاز Geiger المعاير حول حاوية المصدر (Camera) قبل الاقتراب بعد كل لقطة.`,
			contentEn: `Engineering Capstone Synthesis for Radiographic Testing (RT):
1. Source, Density & Sensitivity Matrix (ASME Sec V Art 2):
   - Ir-192 (0.3-0.6 MeV, T1/2 = 73.8 days, 10-50 mm steel) vs Co-60 (1.17/1.33 MeV, T1/2 = 5.27 yr, 50-150 mm steel) vs Se-75 (thin-wall stainless piping).
   - Optical film density bounds: 1.8-4.0 H&D (X-ray) and 2.0-4.0 H&D (Gamma), within -15% to +30% of IQI area density.
2. Worked Numerical Calculations (Geometric Unsharpness Ug & Inverse Square Law):
   - Given Ir-192 focal spot F = 2.5 mm, object thickness d = 25 mm, source-to-object distance D = 450 mm:
     Ug = (2.5 * 25) / 450 = 0.139 mm (compliant with <= 0.51 mm limit for t <= 50 mm).
   - Radiation safety: Dose rate 80 mR/hr at 2 m drops to 80 * (2/10)^2 = 3.2 mR/hr at 10 m.
3. Top 3 Field Pitfalls:
   - Placing a film-side IQI without the lead letter "F" or omitting step-wedge densitometer verification.
   - Confusing film artifacts (crimp marks, static discharge, fixer spots) with planar sidewall lack of fusion or root LOP.
   - Approaching the exposure camera without executing a 360-deg survey meter sweep to confirm source retraction.`,
			keyPointsAr: ["العيوب الحجمية أو الفجوات تظهر داكنة على الفيلم بينما شوائب التنجستن تظهر بيضاء ساطعة.", "مضاعفة مسافة الأمان تقلل معدل الجرعة إلى الربع (1/4) وتبقى الحزمة الموجهة (Collimator) خط الدفاع الهندسي الأول."],
			keyPointsEn: ["Metal-loss voids appear darker on film while high-density tungsten inclusions appear bright white.", "Doubling standoff cuts dose rate to 25%; always verify source lock with a calibrated survey meter."],
			quizQuestion: {
				questionAr: "ما هو النطاق المسموح به معيارياً لكثافة الفيلم الإشعاعي المنقولة (Transmitted Density) لصور أشعة جاما حسب ASME Section V Article 2؟",
				questionEn: "What is the acceptable film optical density range for Gamma radiographs under ASME Section V Article 2?",
				optionsAr: [
					"من 2.0 إلى 4.0 H&D",
					"من 0.5 إلى 1.0 H&D",
					"أعلى من 6.0 H&D دائماً",
					"بين 1.0 و1.5 H&D فقط"
				],
				optionsEn: [
					"Between 2.0 and 4.0 H&D",
					"Between 0.5 and 1.0 H&D",
					"Always above 6.0 H&D",
					"Between 1.0 and 1.5 H&D only"
				],
				correctIndex: 0,
				explanationAr: "ينص كود ASME Section V Article 2 على أن كثافة الفيلم المنقولة المقاسة بجهاز الدنسيتوميتر يجب أن تكون بين 1.8 و4.0 لصور الأشعة السينية (X-Ray)، وبين 2.0 و4.0 لصور أشعة جاما (Gamma Ray) لضمان التباين والحساسية اللازمة.",
				explanationEn: "ASME Sec V Art 2 specifies optical film density between 1.8 and 4.0 for X-ray radiographs, and between 2.0 and 4.0 for gamma radiographs, measured with a calibrated densitometer."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-et.ts
var book_et_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$8 });
var textbook$8 = {
	id: "book-et",
	discipline: "ET",
	colorTheme: {
		primary: "text-amber-300",
		gradient: "from-[#2e2609] via-[#45380c] to-[#1c1705]",
		border: "border-amber-400/40",
		badgeBg: "bg-amber-400/20",
		badgeText: "text-amber-200",
		accent: "border-amber-400"
	},
	titleAr: "المرجع الأكاديمي في فحص التيارات الدوامية (ET)",
	titleEn: "Academic Textbook of Eddy Current Testing (ET)",
	subtitleAr: "الحث الكهرومغناطيسي، عمق التغلغل القياسي، ومستوى الممانعة المركبة",
	subtitleEn: "Electromagnetic Induction, Standard Depth of Penetration & Impedance Plane",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 6,
	applicableStandards: [
		"ASME Sec V Art 8",
		"ASTM E243",
		"ASTM E426",
		"ISO 15549",
		"ASME Sec XI"
	],
	coverSummaryAr: "مرجع هندسي متخصص في فيزياء الحث الكهرومغناطيسي، قانون فاراداي ولينز، ظاهرة الظاهرة السطحية، عمق التغلغل القياسي δ، تحليل مستوى الممانعة المركبة، وفحص أنابيب المبادلات الحرارية.",
	coverSummaryEn: "Specialized handbook covering electromagnetic induction, Faraday and Lenz laws, skin depth penetration delta, complex impedance plane phasor analysis, and heat exchanger tubing inspection.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: الحث الكهرومغناطيسي والظاهرة السطحية",
			chapterTitleEn: "Chapter 1: Electromagnetic Induction & Skin Effect",
			pageTitleAr: "قانون فاراداي ولينز وتوليد التيارات الدوامية في المعادن",
			pageTitleEn: "Faraday & Lenz Laws: Generating Induced Eddy Currents",
			learningObjectivesAr: [
				"شرح قانونَي فاراداي ولينز وتولد التيارات الدوامية في المواد الموصلة عند تعرضها لمجال متردد.",
				"توضيح مفهوم الظاهرة السطحية (Skin Effect) وتأثرها بالتردد والموصلية والنفاذية المغناطيسية.",
				"تحديد نطاق تطبيقات ET ومحدوديتها في المواد غير الموصلة أو العيوب العميقة."
			],
			learningObjectivesEn: [
				"Explain Faraday’s and Lenz’s laws governing eddy current generation in conductors.",
				"Describe the skin effect and its dependence on frequency, conductivity, and permeability.",
				"State practical capabilities and limitations of ET regarding material conductivity and depth."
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
			keyPointsAr: ["لا تتطلب طريقة ET أي تلامس ميكانيكي مباشر أو سائل تلامس (Couplant-free).", "يمكن للفحص كشف العيوب من خلال طبقات الطلاء والدهان العازل بسماكات تصل إلى 2 ملم."],
			keyPointsEn: ["ET is a non-contact, couplant-free inspection technique.", "Capable of detecting surface-breaking cracks through intact non-conductive coatings and paint up to 2 mm thick."],
			formula: {
				latex: "E = -N \\frac{d\\Phi}{dt}, \\quad Z = \\sqrt{R^2 + X_L^2}",
				descriptionAr: "قانون فاراداي للقوة الدافعة الكهربائية الحثية والممانعة الكلية Z",
				descriptionEn: "Faraday’s Law of induction and net probe impedance Z"
			}
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 2: Interactive Virtual Laboratory",
			pageTitleAr: "معمل محاكاة عمق التغلغل القياسي (Skin Depth δ) ومستوى الممانعة",
			pageTitleEn: "Standard Depth of Penetration (δ) & Phasor Plane Virtual Lab",
			learningObjectivesAr: [
				"استخدام المحاكاة التفاعلية لمراقبة تغير عمق التغلغل القياسي (δ) وتطور طور الإشارة.",
				"تحليل مسار النقطة على مستوى الممانعة المركبة (Impedance Plane) عند تغير المسافة أو وجود شرخ.",
				"مقارنة تأثير الترددات المنخفضة والعالية على التغطية الداخلية والتمييز السطحي."
			],
			learningObjectivesEn: [
				"Use the interactive lab to observe standard depth of penetration (δ) and phase rotation.",
				"Analyze complex impedance-plane trajectories produced by lift-off and simulated cracks.",
				"Compare low- vs. high-frequency excitation for thickness coverage vs. surface sensitivity."
			],
			contentAr: `شغّل المعمل التفاعلي أدناه لتحليل سلوك التيارات الدوامية داخل المعادن.
تحكم في تردد الفحص (Frequency) والتوصيلية الكهربائية للمعدن (Conductivity) والنفاذية المغناطيسية لمشاهدة منحنى اضمحلال التيارات الدوامية مع العمق ومسار زاوية الطور على مستوى الممانعة المركبة.`,
			contentEn: `Operate the interactive simulator below to analyze eddy current skin effect and phase analysis.
Adjust inspection frequency, metal conductivity (% IACS), and permeability to view exponential current decay curves and impedance plane flaw vectors.`,
			experimentId: "exp-et-skin-depth",
			experimentFocus: "skin_depth"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: عمق التغلغل القياسي",
			chapterTitleEn: "Chapter 3: Standard Depth of Penetration",
			pageTitleAr: "حساب عمق التغلغل القياسي (δ) وتأثير التردد",
			pageTitleEn: "Standard Depth of Penetration (δ) Formulation",
			learningObjectivesAr: [
				"حساب عمق التغلغل القياسي δ = 503.3 √(ρ / (μr · f)) بالملليمتر ومقارنة المواد الموصلة المختلفة.",
				"تقدير زاوية فرق الطور (Phase Lag) عند أعماق مختلفة لتقدير عمق العيب بالنسبة لسمك الجدار.",
				"اختيار التردد التشغيلي الأمثل للفحص السطحي أو لتغطية كامل سمك أنبوب رقيق."
			],
			learningObjectivesEn: [
				"Calculate standard depth of penetration (δ) across non-ferromagnetic and alloyed metals.",
				"Estimate phase lag (θ ≈ x/δ rad) to differentiate surface from subsurface/OD flaws.",
				"Select operating frequency appropriate for target flaw depth and wall thickness."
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
			keyPointsAr: ["عمق التغلغل الفعال (Effective Depth of Penetration) يعادل نحو ثلاثة أضعاف عمق التغلغل القياسي (3δ)، حيث تنخفض كثافة التيار إلى 5%.", "المعادن المغناطيسية كالفولاذ الكربوني تملك نفاذية عالية جداً تجعل عمق التغلغل ضحلاً للغاية ما لم يتم استخدام مغنطة تشبع مستمرة (Magnetic Saturation)."],
			keyPointsEn: ["Effective depth of penetration is ~3 * delta, where current density drops to ~5%.", "Ferromagnetic steel exhibits high permeability, restricting penetration to a paper-thin skin unless magnetically saturated with a strong DC bias."],
			formula: {
				latex: "\\delta = \\frac{1}{\\sqrt{\\pi f \\mu \\sigma}} = 50 \\sqrt{\\frac{\\rho}{f \\cdot \\mu_r}} \\quad [\\text{mm}]",
				descriptionAr: "معادلة عمق التغلغل القياسي للتيارات الدوامية بدلالة التردد والنفاذية والتوصيلية",
				descriptionEn: "Standard depth of penetration formula delta"
			},
			experimentId: "exp-et-skin-depth",
			experimentFocus: "skin_depth"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: تحليل مستوى الممانعة المركبة",
			chapterTitleEn: "Chapter 4: Complex Impedance Plane Analysis",
			pageTitleAr: "فهم زاوية الطور (Phase Lag) والتمييز بين العيوب والتوصيلية",
			pageTitleEn: "Phase Lag Analysis & Separating Conductivity vs Lift-Off",
			learningObjectivesAr: [
				"تحليل مستوى الممانعة المركبة (R vs XL) وفصل إشارات Lift-Off عن تغير الموصلية والشروخ.",
				"تفسير تأثير الدوران الطوري لضبط اتجاه إشارة الضوضاء السطحية على المحور الأفقي.",
				"تقييم معامل الامتلاء (Fill Factor) ودوره في استقرار الحساسية داخل المجسات الحلقية."
			],
			learningObjectivesEn: [
				"Interpret R vs. XL impedance-plane displays to separate lift-off, conductivity, and crack signals.",
				"Apply phase rotation to align unwanted surface/lift-off noise along the horizontal axis.",
				"Evaluate fill factor impacts on signal-to-noise ratio in encircling and bobbin coils."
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
			keyPointsAr: ["تدوير زاوية الطور (Phase Rotation) هو الخطوة الأولى في معايرة أي جهاز تيارات دوامية.", "العيوب السطحية تعطي إشارة عمودية تقريباً على خط الرفع، مما يوفر أقصى نسبة إشارة إلى ضوضاء (SNR)."],
			keyPointsEn: ["Phase angle rotation is the primary step in eddy current calibration.", "Surface flaws project orthogonal to the horizontal lift-off vector, maximizing signal-to-noise ratio."],
			experimentId: "exp-et-impedance-phase",
			experimentFocus: "phase_liftoff"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: فحص أنابيب المبادلات الحرارية",
			chapterTitleEn: "Chapter 5: Heat Exchanger Tubing Inspection",
			pageTitleAr: "مجسات البوبين (Bobbin Probes) وفحص أنابيب الغلايات والمكثفات",
			pageTitleEn: "Bobbin Probe Testing in Boilers & Shell-and-Tube Exchangers",
			learningObjectivesAr: [
				"تنفيذ خطوات فحص أنابيب المبادلات الحرارية والغلايات بمجسات Bobbin من المعايرة حتى التحليل.",
				"تمييز إشارات ألواح الدعم (Tube Support Plates) والتآكل الخارجي والداخلي والانبعاج.",
				"فهم دور المجسات الدوارة (MRPC) والمصفوفية (ECA) في توصيف الشقوق المحيطية والطولية."
			],
			learningObjectivesEn: [
				"Outline heat-exchanger bobbin-probe inspection workflow from calibration to data review.",
				"Distinguish tube support plate signals from ID/OD wall loss and pitting indications.",
				"Explain when rotating (MRPC) or array (ECA) probes supplement bobbin-coil screening."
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
			keyPointsAr: ["تحديد موقع العيب بالنسبة لألواح التثبيت (Support Plates) حاسم لمنع الخلط بين إشارة اللوح والعيوب.", "سرعة سحب المجس يجب أن تكون ثابتة (حوالي 1 m/s) باستخدام مسدس سحب آلي (Pusher-Puller)."],
			keyPointsEn: ["Differentiating baffle/support plate signals from flaws requires multi-frequency mixing.", "Probe pull speed must remain constant (~1 m/s) using mechanical automated pullers."],
			experimentId: "exp-et-probes-liftoff",
			experimentFocus: "bobbin"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: معايير القبول والرفض",
			chapterTitleEn: "Chapter 6: Acceptance & Rejection Codes",
			pageTitleAr: "تقييم أنابيب المبادلات الحرارية وقرار سد الأنابيب",
			pageTitleEn: "Heat Exchanger Tube Evaluation and Plugging Disposition",
			learningObjectivesAr: [
				"تطبيق منحنيات المعايرة لقياس نسبة الفقد في السمك (% Wall Loss) وتصنيف حالة الأنبوب.",
				"فهم معايير قرار سد الأنبوب (Plugging Criteria) وفق ASME Sec V Art 8 ومواصفة المالك.",
				"توثيق خرائط الأنابيب (Tube Maps) وربط كل قراءة بموقعها الهندسي داخل المبادل."
			],
			learningObjectivesEn: [
				"Apply phase-to-depth calibration curves to size percentage wall loss in heat-exchanger tubes.",
				"Explain tube plugging disposition criteria under ASME Sec V Art 8 and owner specs.",
				"Prepare traceable tubesheet maps linking each recorded indication to exact tube coordinates."
			],
			contentAr: `لا توجد نسبة فقد جدار واحدة تصلح كحد قبول عام لكل أنابيب المبادلات. قرار استمرار الخدمة أو سد الأنبوب يعتمد على نوع المبادل، مادة الأنبوب، آلية التلف، ضغط وحرارة التشغيل، خصائص المائع، طريقة الفحص ودقتها، ومواصفة المصنع/المالك والكود الحاكم. يجب أن يحدد التقييم الهندسي الحد الأدنى للسماكة ومعدل التآكل والهوامش المطلوبة، ثم يوثق قرار الإصلاح أو السد أو الاستبدال. أي شق أو تسرب أو تلف موضعي حاد يستلزم تقييماً فورياً وفق إجراء الموقع، ولا يُستنتج قرار السد من عمق العيب وحده.`,
			contentEn: `There is no single wall-loss percentage that serves as a universal acceptance limit for all heat-exchanger tubes. Continued service, plugging or replacement depends on exchanger type, tube material, damage mechanism, operating pressure and temperature, fluid, examination method and sizing uncertainty, manufacturer/owner specification, and governing construction or in-service code. The engineering assessment must establish minimum required thickness, corrosion rate and margins, then document the disposition. Cracking, leakage or severe localized damage requires prompt evaluation under the site procedure; plugging is not decided from depth alone.`,
			keyPointsAr: ["لا توجد نسبة فقد جدار عامة تصلح لجميع المبادلات أو الخدمات.", "قرار السد أو الاستمرار يتطلب تقييم السماكة والآلية والكود ومواصفة المالك."],
			keyPointsEn: ["No single wall-loss percentage applies to every exchanger or service.", "Plugging or continued service requires an assessment of thickness, damage mechanism, code and owner specification."],
			experimentId: "exp-et-applications-crack-tube",
			experimentFocus: "tube_plugging"
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: أفضل الممارسات الميدانية",
			chapterTitleEn: "Chapter 7: Field Best Practices",
			pageTitleAr: "إرشادات خبراء إنسكو للمعايرة وتقنية المزج متعدد الترددات",
			pageTitleEn: "INSCO Best Practices: Multi-Frequency Mixing in Tubing",
			learningObjectivesAr: [
				"تطبيق تقنية الدمج متعدد الترددات (Multi-Frequency Mixing) لإزالة إشارة ألواح الدعم والحواجز.",
				"ضبط التحقق الدوري من المعايرة أثناء الفحص لمراقبة انجراف الإشارة أو تآكل المجس.",
				"إدارة سجلات الفحص الرقمية لضمان قابلية المراجعة المستقلة من Level III."
			],
			learningObjectivesEn: [
				"Apply multi-frequency mixing concepts to suppress support-plate and baffle interference.",
				"Maintain periodic calibration verification checks to catch probe wear or drift.",
				"Archive raw digital ET files to enable independent Level III audit and re-evaluation."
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
			keyPointsAr: ["المزج الترددي (Mixing) يُمكّن من كشف التآكل تحت ألواح التثبيت بنسبة دقة تفوق 95%.", "استخدام أقطار مجسات متطابقة مع القطر الداخلي للأنبوب لتقليل تأثير التذبذب الحركي (Probe Wobble)."],
			keyPointsEn: ["Frequency mixing delivers >95% flaw detectability under support baffles.", "Selecting optimal probe fill-factor minimizes wobbling noise."],
			experimentId: "exp-et-advanced-multifreq-pec-rft",
			experimentFocus: "multifreq_mix"
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فحص التيارات الدوامية",
			pageTitleEn: "Eddy Current Testing Review Examination",
			learningObjectivesAr: [
				"تقييم فهم الحث الكهرومغناطيسي، حساب عمق التغلغل، ومستوى الممانعة المركبة.",
				"تطبيق مهارات تفسير إشارات المبادلات الحرارية وقرارات الصيانة في أسئلة مراجعة شاملة.",
				"تحديد المجالات التي تحتاج تمارين إضافية على الدمج متعدد الترددات وتحليل الطور."
			],
			learningObjectivesEn: [
				"Assess mastery of induction physics, skin-depth math, and impedance-plane interpretation.",
				"Apply tubing evaluation and plugging concepts to structured review questions.",
				"Identify topics requiring further practice on multi-frequency mixing and phase sizing."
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
			keyPointsAr: ["مراجعة ما قبل الامتحان: تذكّر أن زيادة التردد تقلل عمق التغلغل δ وتزيد زاوية الفصل الطوري بين عيوب ID وOD.", "معدل الملء الهندسي للمجس (Fill Factor = d_probe² / d_tube²) يجب أن يكون مرتفعاً (~80%+) لتقليل تشويش الترنح."],
			keyPointsEn: ["Exam takeaway: raising test frequency reduces penetration depth delta while expanding phase separation between ID and OD defects.", "Maintain high probe Fill Factor (>= 0.80) and verify calibration standards at 2-4 hr intervals."],
			quizQuestion: {
				questionAr: "ماذا يُمثل عمق التغلغل القياسي للتيارات الدوامية (Standard Depth of Penetration - δ)؟",
				questionEn: "What does the Standard Depth of Penetration (delta) represent in eddy current testing?",
				optionsAr: [
					"العمق الذي تنخفض عنده كثافة التيارات الدوامية إلى 37% (1/e) من قيمتها عند السطح الخارجي",
					"أقصى عمق يمكن أن يصل إليه أي شعاع صوتي",
					"سماكة طبقة الطلاء الخارجي فقط",
					"العمق الذي تنعدم عنده الممانعة الكهربائية تماماً لتصبح صفراً"
				],
				optionsEn: [
					"The depth where eddy current density drops to 37% (1/e) of its surface value",
					"The absolute maximum reach of ultrasonic sound",
					"The surface paint thickness only",
					"The depth where electrical impedance becomes zero"
				],
				correctIndex: 0,
				explanationAr: "عمق التغلغل القياسي δ هو العمق الفيزيائي الذي تتراجع عنده كثافة التيارات الدوامية المحتثة إلى 37% (أو 1/e) من قيمتها الابتدائية عند السطح الخارجي بفعل المقاومة وظاهرة الظاهرة السطحية.",
				explanationEn: "Standard depth of penetration delta is the depth at which eddy current density decreases to 1/e (~37%) of its surface magnitude due to skin effect."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-vt.ts
var book_vt_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$7 });
var textbook$7 = {
	id: "book-vt",
	discipline: "VT",
	colorTheme: {
		primary: "text-cyan-400",
		gradient: "from-[#07242d] via-[#0b3847] to-[#04151b]",
		border: "border-cyan-500/40",
		badgeBg: "bg-cyan-500/20",
		badgeText: "text-cyan-300",
		accent: "border-cyan-400"
	},
	titleAr: "المرجع الأكاديمي في الفحص البصري والهندسي (VT)",
	titleEn: "Academic Textbook of Visual & Optical Testing (VT)",
	subtitleAr: "البصريات، حدّة الإبصار، أجهزة القياس الميكانيكية، والفحص عن بعد RVI",
	subtitleEn: "Optics, Vision Acuity, Mechanical Weld Gauges, and Remote Visual Inspection (RVI)",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 6,
	applicableStandards: [
		"ASME Sec V Art 9",
		"AWS B1.11",
		"ISO 17637",
		"API 570",
		"AWS D1.1"
	],
	coverSummaryAr: "المرجع التأسيسي الأول لجميع طرق الفحص غير الإتلافي: المبادئ الفيزيائية للضوء والبصريات، شروط الرؤية المباشرة (24 بوصة وزاوية 30°)، أدوات قياس اللحام، والفحص البصري عن بعد بالبوروسكوب والفيديوسكوب.",
	coverSummaryEn: "Foundational textbook covering light and optical principles, direct visual parameters (24 in, 30° minimum angle), precision weld gauges, and Remote Visual Inspection (RVI) with borescopes.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: فيزياء الضوء وحدّة الإبصار",
			chapterTitleEn: "Chapter 1: Optics & Human Vision Physics",
			pageTitleAr: "متطلبات الإضاءة (Lux) واختبارات الرؤية Jaeger J1 وSnellen",
			pageTitleEn: "Illumination Limits (1076 Lux) & Vision Acuity Tests",
			learningObjectivesAr: [
				"شرح أساسيات البصريات وحدّة الإبصار (Jaeger J1/J2) واختبار تمييز الألوان للمفتش البصري.",
				"التحقق من حدود شدة الإضاءة الدنيا (≥1076 lux للفحص الدقيق) وزاوية ومسافة النظر القياسية.",
				"تفسير العوامل البشرية والبيئية (الإرهاق، الوهج، الظلال) المؤثرة في موثوقية الكشف البصري."
			],
			learningObjectivesEn: [
				"Explain optical principles, near-vision acuity (Jaeger J1/J2), and color-perception checks.",
				"Verify minimum illumination (≥1076 lux), viewing angle (≥30°), and working distance (≤600 mm).",
				"Assess human factors such as fatigue, glare, and shadowing that degrade visual reliability."
			],
			contentAr: `يُعد الفحص البصري (Visual Testing - VT) الطريقة الأساسية والأولى في منظومة مراقبة الجودة الهندسية؛ حيث تسبق وترافق جميع طرق الفحص الأخرى.
المتطلبات الفيزيائية والمعيارية (ASME Section V Article 9):
1. شروط الفحص البصري المباشر (Direct Visual Examination):
   - مسافة الرؤية: يجب ألا تزيد المسافة بين عين المفتش والسطح المفحوص عن 24 بوصة (600 ملم تقريباً).
   - زاوية الرؤية: يجب ألا تقل زاوية خط النظر عن 30 درجة بالنسبة لمستوى السطح المفحوص لتفادي الانعكاسات المباشرة وضمان رؤية التضاريس.
2. شدة الإضاءة (Illumination):
   - الحد الأدنى لشدة الضوء على السطح المفحوص هو 100 foot-candles (ما يعادل 1076 Lux).
   - يتم التحقق من شدة الضوء باستخدام جهاز قياس الضوء (Calibrated Luxmeter) وتوثيقها في تقرير الفحص.
3. التأهيل البصري للمفتش (Vision Acuity):
   - حدة الرؤية القريبة: القدرة على قراءة حروف Jaeger J1 أو J2 على مسافة لا تقل عن 12 بوصة سنوياً.
   - تمييز الألوان: اختبار عمى الألوان (Ishihara Test) كل 3 سنوات للتمييز بين درجات التباين.`,
			contentEn: `Visual Testing (VT) is the primary NDT method, mandatory prior to any secondary method.
ASME Section V Article 9 parameters:
1. Direct Visual Constraints:
   - Eye-to-surface distance must not exceed 24 inches (600 mm).
   - Eye-to-plane angle must not be less than 30 degrees.
2. Illumination Level:
   - Minimum 100 foot-candles (1076 lux) on the inspection surface, verified via calibrated photometer.
3. Vision Qualification:
   - Near vision: Reading Jaeger J1 or J2 characters at 12 inches annually.
   - Color vision: Ishihara plate color discrimination verified triennially.`,
			keyPointsAr: ["الفحص البصري غير المباشر (Remote Visual Inspection - RVI) يُستخدم عندما يتعذر الوصول المباشر بالعين.", "شدة الإضاءة الضعيفة هي السبب الأول في إغفال الشروخ والعيوب السطحية الدقيقة."],
			keyPointsEn: ["Remote Visual Inspection (RVI) applies when physical access constraints prevent direct viewing.", "Substandard illumination is the leading cause of missed surface crack detections."],
			formula: {
				latex: "E = \\frac{I}{d^2} \\cos \\theta \\quad [\\text{Lux}], \\quad 1\\text{ fc} = 10.76\\text{ Lux}",
				descriptionAr: "قانون الإضاءة الساقطة E بدلالة شدة المصدر I والمسافة d وزاوية السقوط θ",
				descriptionEn: "Illumination inverse square law E = (I / d²) * cos(theta)"
			},
			experimentId: "exp-vt-optics-lab",
			experimentFocus: "lighting_lux"
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 2: Interactive Virtual Laboratory",
			pageTitleAr: "معمل محاكاة زاوية الرؤية وشدة الإضاءة في الفحص البصري",
			pageTitleEn: "Visual Testing Angle & Illumination Compliance Virtual Lab",
			learningObjectivesAr: [
				"تشغيل المحاكاة التفاعلية لاختبار توافق زاوية الرؤية وشدة الإضاءة مع متطلبات ASME Sec V Art 9.",
				"مقارنة قدرة تمييز العيوب السطحية الدقيقة عند مستويات إضاءة وزوايا ميل مختلفة.",
				"توثيق نتائج التحقق قبل اعتماد الفحص البصري المباشر."
			],
			learningObjectivesEn: [
				"Use the interactive lab to check viewing-angle and illumination compliance per ASME Sec V Art 9.",
				"Compare surface flaw visibility across varying lighting intensities and incidence angles.",
				"Record verification checks prior to performing direct visual examination."
			],
			contentAr: `شغّل المعمل التفاعلي أدناه لتحديد مدى مطابقة ظروف الفحص البصري لكود ASME Sec V Art 9.
تحكم في مسافة عين المفتش، وزاوية الرؤية، وشدة الإضاءة باللوكس لمشاهدة التنبيه الفوري بالامتثال للمعايير أو مخالفة شروط التفتيش.`,
			contentEn: `Operate the interactive simulator below to evaluate ASME Sec V Art 9 visual compliance.
Adjust viewing distance, line-of-sight angle, and surface illumination lux to inspect real-time code compliance validation.`,
			experimentId: "exp-vt-optics-lab",
			experimentFocus: "optics_distance_angle"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: أدوات القياس الميكانيكية للحام",
			chapterTitleEn: "Chapter 3: Mechanical Weld Inspection Gauges",
			pageTitleAr: "محددات ومقاييس اللحام: Bridge Cam وHi-Lo وFillet Gauges",
			pageTitleEn: "Precision Weld Gauges: Bridge Cam, Hi-Lo & Fillet Gauges",
			learningObjectivesAr: [
				"استخدام مقاييس اللحام الميكانيكية (Bridge Cam، Hi-Lo، Fillet Weld Gauge) لقياس الأبعاد الهندسية.",
				"قياس عمق الحز (Undercut)، ارتفاع التقوية (Reinforcement)، وعدم المحاذاة بدقة وقابلية تكرار.",
				"تمييز الفروق الهندسية بين طول الساق (Leg Length) والحلق الفعلي (Effective Throat) في اللحام الزاوي."
			],
			learningObjectivesEn: [
				"Use Bridge Cam, Hi-Lo, and fillet weld gauges to measure weld geometry accurately.",
				"Quantify undercut depth, reinforcement height, and internal/external misalignment repeatably.",
				"Distinguish fillet leg length from actual and effective throat dimensions."
			],
			contentAr: `تعتمد دقة الفحص البصري لوصلات اللحام على استخدام مقاييس ميكانيكية دقيقة ومعايرة:
1. مقياس كامبريدج / بريدج كام (Bridge Cam Gauge):
   - أداة متعددة الاستخدامات تقيس:
     * زاوية شطب الحافة (Bevel Angle 0° to 60°).
     * عدم المحاذاة أو التفاوت الخارجي (Misalignment / High-Low).
     * ارتفاع تقوية تاج اللحام (Weld Reinforcement Height).
     * عمق التقويض والتحزّز الحافي (Undercut Depth) عند حافة درز اللحام.
     * أبعاد ساق اللحام التراكبي (Fillet Weld Leg Length).
2. مقياس هاي-لو (Hi-Lo Gauge):
   - مقياس مخصص لفحص ومحاذاة الأنابيب قبل اللحام؛ يقيس التفاوت الداخلي بين جداري الأنبوبين (Internal Misalignment) وعرض فتحة الجذر (Root Gap).
3. مقياس زاوية لحام الزاوية (Fillet Weld Gauge):
   - طقم شرائح لقياس حجم ساق اللحام والتقعر (Concavity) أو التحدب (Convexity) في لحامات الزاوية.`,
			contentEn: `Mechanical weld inspection relies on precision calibrated gauges:
1. Cambridge / Bridge Cam Gauge: Measures bevel angle, excess weld reinforcement height, undercut depth, and fillet leg length.
2. Hi-Lo Pipe Gauge: Measures internal and external pipe wall misalignment and root opening gap.
3. Fillet Weld Gauges: Measures concave and convex fillet weld throat and leg dimensions.`,
			keyPointsAr: ["يجب معايرة مقاييس اللحام دورياً والتأكد من عدم تآكل حواف القياس الحادة.", "عمق التحزّز الحافي (Undercut) لا يجوز تقديره بالعين المجردة؛ بل يجب قياسه بالمقياس الإبري المعتمد."],
			keyPointsEn: ["Weld gauges must be verified periodically for zero-point accuracy and mechanical wear.", "Undercut depth must never be guessed visually; precision dial or needle gauges are required."],
			experimentId: "exp-vt-weld-geometry",
			experimentFocus: "hi_lo_undercut"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: الفحص البصري عن بعد (RVI)",
			chapterTitleEn: "Chapter 4: Remote Visual Inspection (RVI)",
			pageTitleAr: "البوروسكوب والفيديوسكوب وكاميرات الفحص الزاحفة في الأنابيب",
			pageTitleEn: "Borescopes, Fiberscopes, Videoscopes & Pipe Crawlers",
			learningObjectivesAr: [
				"المقارنة بين أدوات الفحص البصري عن بُعد (Borescopes، Fiberscopes، Videoscopes، وCrawlers).",
				"اختيار أداة RVI المناسبة حسب قطر الفتحة وطول المسار وحالة البيئة الداخلية.",
				"تقييم دقة التصوير ونظام المعايرة المرجعية لقياس أبعاد العيب عن بُعد."
			],
			learningObjectivesEn: [
				"Compare rigid borescopes, fiberscopes, videoscopes, and pipe crawlers by inspection access.",
				"Select suitable RVI equipment based on entry diameter, reach, and internal environment.",
				"Evaluate image resolution and reference-scale calibration for remote flaw sizing."
			],
			contentAr: `يُطبق الفحص البصري عن بعد (RVI) عندما تكون المنطقة المراد فحصها داخلية أو محصورة أو خطرة على حياة الإنسان:
1. البوروسكوب الصلب (Rigid Borescope):
   - أنبوب معدني يحتوي على عدسات بصرية زجاجية متتالية وألياف ضوئية لنقل الإضاءة. يعطي أعلى درجات النقاء البصري والوضوح، ولكنه يتطلب مساراً مستقيماً تماماً.
2. الفايبرسكوب المرن (Flexible Fiberscope):
   - حزمة مرنة من الألياف البصرية الزجاجية المتماسكة (Coherent Fiber Bundle) لنقل الصورة، وحزمة ألياف غير متماسكة لنقل الضوء. يُمكّن من تجاوز الانحناءات داخل الأنابيب.
3. الفيديوسكوب الرقمي المتقدم (Digital Videoscope):
   - مسبار مزود بكاميرا مجهرية رقمية (CCD / CMOS Sensor) فائقة الدقة في مقدمة المسبار مع إضاءة LED مدمجة ونظام توجيه رباعي الاتجاهات (4-Way Articulation).
   - تقنية القياس ثلاثي الأبعاد (3D Stereo / Phase Measurement): تتيح قياس طول وعمق الشروخ والتآكل بدقة ميكرونية مباشرة من خلال شاشة الفيديوسكوب.`,
			contentEn: `RVI inspects confined or hazardous internal spaces:
1. Rigid Borescope: Relay lenses in a stainless tube provide maximum optical clarity for straight paths.
2. Flexible Fiberscope: Coherent fiber-optic bundles navigate tortuous bends.
3. Digital Videoscope: High-resolution distal CMOS/CCD sensor with 4-way articulation and 3D Phase Point cloud measurement to size flaw length and depth in real-time.`,
			keyPointsAr: ["تُستخدم تقنية RVI على نطاق واسع في فحص شفرات توربينات الغاز، وأنابيب الغلايات، والمفاعلات الكيميائية دون تفكيكها.", "القياس بالليزر المدمج في الفيديوسكوب يمنع الخطأ في تقدير حجم الأجسام الغريبة داخل المعدات."],
			keyPointsEn: ["RVI enables internal examination of gas turbine blades and chemical reactors without costly teardown.", "Integrated stereo/phase measurement prevents optical distortion errors in flaw sizing."]
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: مراحل الفحص البصري للحام",
			chapterTitleEn: "Chapter 5: Three Stages of Weld Visual Inspection",
			pageTitleAr: "الفحص البصري قبل وأثناء وبعد عملية اللحام",
			pageTitleEn: "Visual Quality Control: Prior, During & Post Welding",
			learningObjectivesAr: [
				"تطبيق قائمة التحقق البصري في المراحل الثلاث: قبل اللحام، أثناء اللحام، وبعد اللحام.",
				"التحقق من تجهيز الوصلة ونظافتها ومواد اللحام والتسخين المسبق قبل بدء القوس.",
				"رصد التشوهات السطحية والتشققات الناتجة بعد التبريد ومطابقتها مع متطلبات WPS."
			],
			learningObjectivesEn: [
				"Execute structured visual inspection checklists prior to, during, and after welding.",
				"Verify joint fit-up, cleanliness, consumables, and preheat compliance before welding begins.",
				"Inspect completed welds for surface cracks, undercut, spatter, and WPS conformance."
			],
			contentAr: `الفحص البصري عملية مستمرة تبدأ قبل إشعال قوس اللحام وتنتهي بعد اكتمال الوصلة:
1. قبل اللحام (Prior to Welding):
   - مراجعة مواصفة إجراءات اللحام المعتمدة (WPS) وشهادة تأهيل اللحام (WPQ).
   - فحص تجهيز حواف الشطب (Bevel Angle)، ونظافة الأخدود من الصدأ والزيوت، وقياس فتحة الجذر (Root Opening) ومحاذاة الأنابيب.
   - التحقق من درجة حرارة التسخين المسبق (Preheat Temperature) بمؤشرات التمبيلتيك (Tempilstik).
2. أثناء اللحام (During Welding):
   - فحص تمريرة الجذر (Root Pass) للتأكد من اكتمال التغلغل وعدم وجود شروخ.
   - التأكد من إزالة الخبث وتنظيف كل تمريرة قبل وضع التمريرة التالية (Inter-pass Cleaning).
   - مراقبة درجة حرارة التمريرات البينية (Inter-pass Temperature).
3. بعد اكتمال اللحام (Post-Welding):
   - فحص عرض وارتفاع تاج اللحام، وتجانسه مع المعدن الأساسي.
   - فحص مناطق أقدام اللحام (Weld Toes) للتأكد من خلوها من التقويض (Undercut) والشقوق وتطاير الخبث (Spatter).`,
			contentEn: `Three-stage visual inspection protocol:
1. Prior to Welding: Verify WPS/PQR credentials, bevel geometry, root face/gap, fit-up alignment, and preheat temperature.
2. During Welding: Inspect root pass for full penetration, verify slag removal between passes, and monitor interpass temperature limits.
3. Post-Welding: Evaluate weld profile, reinforcement height, transition blend, undercut, spatter, and weld toe cracking.`,
			keyPointsAr: ["أكثر من 80% من عيوب اللحام يمكن تلافيها بالفحص البصري الدقيق قبل وأثناء اللحام.", "لا يجوز طلاء اللحام أو تطبيق أي مادة عازلة قبل اكتمال وتوثيق الفحص البصري النهائي."],
			keyPointsEn: ["Over 80% of welding defects are preventable through rigorous pre-weld visual fit-up verification.", "No paint or primer may be applied until the final post-weld visual inspection is signed off."]
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: معايير القبول والرفض",
			chapterTitleEn: "Chapter 6: Acceptance & Rejection Codes",
			pageTitleAr: "حدود القبول البصري في ASME B31.3 وAWS D1.1 وAPI 1104",
			pageTitleEn: "Visual Acceptance Thresholds: ASME B31.3 & AWS D1.1",
			learningObjectivesAr: [
				"مقارنة حدود القبول البصرية للحامات الأنابيب والهياكل وفق ASME B31.3 وAWS D1.1.",
				"تطبيق حدود صفر-تساهل للشروخ السطحية وعدم الانصهار الظاهري مقابل سماحيات التقوية والحز.",
				"التأكد من مطابقة قرار القبول مع فئة الخدمة (عادية، دورية شديدة، أو إنشائية ديناميكية)."
			],
			learningObjectivesEn: [
				"Compare visual acceptance limits across ASME B31.3 and AWS D1.1 weld classes.",
				"Apply zero-tolerance rules for surface cracks and visible lack of fusion vs. undercut allowances.",
				"Match acceptance criteria correctly to normal, severe cyclic, or cyclically loaded service."
			],
			contentAr: `يُستخدم الفحص البصري لتحديد شكل الدلالة وقياس أبعادها وتوثيقها، لكن قرار القبول لا يُستمد من قاعدة موحدة لكل الأكواد. يجب اختيار معيار القبول الصحيح بحسب كود الإنشاء وإصداره، نوع الوصلة، سماكة المادة، فئة الخدمة، اتجاه التحميل، وموقع الفحص. الشروخ تُعامل كدلالات عالية الخطورة وتُراجع وفق بند القبول المنطبق؛ أما حدود التقويض وتقوية اللحام ونقص الانصهار فتختلف بين ASME B31.3 وAWS D1.1 وAPI 1104 وبين فئات الخدمة. لا تستخدم الأرقام في ملخص تدريبي كبديل عن نص الكود الحالي ومواصفة المشروع.`,
			contentEn: `Visual examination identifies, measures and documents surface conditions, but acceptance cannot be reduced to one rule for every code. Select the correct criteria using the construction code and edition, joint type, material thickness, service category, loading condition and examination location. Cracks are high-concern indications and must be evaluated against the applicable acceptance clause. Limits for undercut, reinforcement and lack of fusion vary across ASME B31.3, AWS D1.1 and API 1104 and by service category. Do not use training-summary numbers in place of the current code text and project specification.`,
			keyPointsAr: ["زيادة ارتفاع تقوية اللحام عن الحد المسموح يُعتبر عيباً هندسياً مرفوضاً لأنه يمثل تركيزاً حاداً للإجهادات (Stress Concentration).", "عدم المحاذاة الداخلية (Internal Misalignment) يجب ألا تتجاوز 1.5 ملم في خطوط الأنابيب عالية الضغط."],
			keyPointsEn: ["Excessive weld reinforcement is a rejectable stress raiser notch flaw.", "Internal misalignment must remain <= 1.5 mm on high-pressure piping."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: أفضل الممارسات الميدانية",
			chapterTitleEn: "Chapter 7: Field Best Practices",
			pageTitleAr: "إرشادات مفتشي إنسكو لتوثيق تقارير الفحص البصري",
			pageTitleEn: "INSCO Best Practices: Documentation & Visual Verification",
			learningObjectivesAr: [
				"تطبيق معايير التوثيق البصري والصور الفوتوغرافية عالية الدقة مع مقياس أبعاد مرجعي.",
				"ربط كل ملاحظة بموقعها على الرسم التنفيذي ورقم اللحام واسم المفتش المؤهل.",
				"التحقق من معايرة مقاييس اللحام وأجهزة قياس الضوء (Lux Meter) قبل الاستخدام."
			],
			learningObjectivesEn: [
				"Capture defensible visual inspection photos including metric reference scales and orientation markers.",
				"Cross-reference every recorded indication to exact weld IDs, drawings, and inspector records.",
				"Verify calibration status of weld gauges and lux meters before initiating field inspections."
			],
			contentAr: `إرشادات خبراء إنسكو للتفتيش البصري الاحترافي:
1. استخدام مقاييس مرجعية بجوار العيوب: عند تصوير أي عيب أو شرخ بالفيديوسكوب أو الكاميرا، ضع مسطرة قياس معدنية معتمدة بجوار العيب لإثبات أبعاده الحقيقية في التقرير.
2. فحص الزوايا المخفية بالمرايا التلسكوبية: استخدم مرآة فحص تلسكوبية قابلة للإمالة لفحص الوجه الخلفي للأنابيب والمناطق صعبة الوصول.
3. تجنب الخداع البصري: لمعان المعدن المصقول والخدوش السطحية قد تبدو كالشقوق؛ استخدم عدسة مكبرة (10x Magnifier) مع إضاءة جانبية مائلة (Oblique Lighting) لإبراز الظلال وكشف التضاريس الحقيقية للانقطاع.`,
			contentEn: `INSCO visual field inspection guidelines:
1. Scaling Standards: Always photograph indications alongside a certified scale to record exact physical length in reports.
2. Articulated Inspection Mirrors: Inspect back-faces and blind root areas using tiltable telescopic inspection mirrors.
3. Optical Discrimination: Polished scratch marks mimic cracks; inspect using a 10x illuminated magnifier with oblique directional lighting to cast revealing shadows.`,
			keyPointsAr: ["الإضاءة المائلة (Oblique Lighting) تكشف الشروخ السطحية الدقيقة التي تخفيها الإضاءة الرأسية المباشرة.", "تقرير الفحص البصري يجب أن يتضمن رقم الكود، تاريخ الفحص، اسم اللحام، والأدوات المستخدمة وأرقام معايرتها."],
			keyPointsEn: ["Oblique grazing lighting casts shadows that accentuate minute surface fissures.", "Inspection reports must identify WPS number, welder ID, gauge serials, and calibration dates."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في الفحص البصري والهندسي",
			pageTitleEn: "Visual Testing Review Examination",
			learningObjectivesAr: [
				"تقييم استيعاب متطلبات الإضاءة، أدوات القياس، الفحص عن بُعد، ومراحل اللحام الثلاث.",
				"تحليل سيناريوهات قبول ورفض بصرية مبنية على ASME B31.3 وAWS D1.1.",
				"تحديد نقاط التطوير المطلوبة لتعزيز دقة التقييم البصري والتوثيق."
			],
			learningObjectivesEn: [
				"Evaluate mastery of lighting rules, weld gauges, RVI systems, and 3-stage inspection.",
				"Analyze practical visual acceptance scenarios referenced to ASME B31.3 and AWS D1.1.",
				"Identify areas needing reinforcement before formal VT qualification assessments."
			],
			contentAr: `الخلاصة الهندسية المركّزة للفحص البصري والهندسي (VT) ومصفوفة المعايرة:
1. حدود الظروف الهندسية وقياس اللحام:
   - شروط الفحص المباشر (ASME Sec V Art 9): مسافة عين <= 24 بوصة (600 mm)، زاوية نظر >= 30°، شدة إضاءة >= 100 fc (1076 Lux)، واختبار حدة رؤية Jaeger J1/J2 سنوياً.
   - المقارنة المعيارية للتحزّز الحافي (Undercut): ASME B31.3 العادي <= 1 mm أو t/4 (وقيمة 0 mm في الخدمة الدورية الشديدة)؛ AWS D1.1 الساكن <= 1 mm (و <= 0.25 mm للديناميكي المتعامد مع الشد).
2. مثال حسابي محلول للإضاءة والوحدة الهندسية لحام الزاوية:
   - مصباح بقوة I = 1500 شمعة (cd) على مسافة d = 0.8 m وبزاوية ميل θ = 30° يعطي إضاءة E = (1500 / 0.8²) × cos(30°) = 2343.75 × 0.866 ≈ 2030 Lux (تتجاوز 1076 Lux المطلوبة).
   - لحام زاوية متساوي الساقين leg = 10 mm يمتلك حلقاً نظرياً Theoretical Throat = 0.707 × 10 = 7.07 mm.
3. أبرز 3 أخطاء ميدانية:
   - استخدام إضاءة رأسية مباشرة تُنتج وهجاً على حافة درز اللحام بدلاً من الإضاءة الجانبية المائلة (Oblique Lighting).
   - قراءة Bridge Cam Gauge دون تصفير المقياس أو تثبيت قاعدته على المعدن الأساسي المستوي.
   - السماح بتمرير الطلاء الأولي قبل توقيع تقرير VT النهائي، ما يطمس الشروخ السطحية والتحزّز الحافي.`,
			contentEn: `Engineering Capstone Synthesis for Visual & Optical Testing (VT):
1. Compliance & Code Threshold Matrix:
   - Direct VT (ASME Sec V Art 9): Eye distance <= 24 in (600 mm), angle >= 30 deg, illumination >= 100 fc (1076 lux), annual Jaeger J1/J2 acuity + Ishihara color screening.
   - Undercut Comparison: ASME B31.3 Normal <= 1 mm or t/4 (0 mm in Severe Cyclic); AWS D1.1 Static <= 1 mm (and <= 0.25 mm in cyclically loaded tensile joints).
2. Worked Numerical Calculations (Illumination Law & Fillet Throat):
   - Lamp intensity I = 1500 cd at distance d = 0.8 m and incident angle theta = 30 deg yields E = (1500 / 0.8^2) * cos(30) = 2030 lux (>= 1076 lux compliant).
   - Equal-leg 10 mm fillet weld has theoretical throat = 0.707 * 10 = 7.07 mm.
3. Top 3 Field Pitfalls:
   - Aiming perpendicular flashlight beams that cause specular glare rather than oblique grazing shadows.
   - Misreading Cambridge/Bridge Cam gauges without zero-checking or seating the reference base flat on parent metal.
   - Applying shop primer before final post-weld VT clearance, concealing undercut and weld toe cracks.`,
			keyPointsAr: ["مراجعة ما قبل الامتحان: احفظ الأرقام الثلاثة في ASME Art 9 (24 بوصة، 30°، 1076 Lux) وعامل 0.707 لحساب حلق لحام الزاوية.", "التحقق من صلاحية WPS/WPQ وتجهيز الجذر قبل اللحام يمنع أكثر من 80% من عيوب التفتيش البعدي."],
			keyPointsEn: ["Exam recall: ASME Art 9 limits (24 in max, 30 deg min, 1076 lux min) and 0.707 * leg fillet throat conversion.", "Verifying fit-up, root gap, and Hi-Lo prior to welding prevents over 80% of downstream NDE rejections."],
			quizQuestion: {
				questionAr: "ما هي الحدود القصوى للمسافة والحدود الدنيا للزاوية في الفحص البصري المباشر طبقاً لـ ASME Section V Article 9؟",
				questionEn: "What are the distance and angle requirements for direct visual inspection under ASME Section V Article 9?",
				optionsAr: [
					"المسافة لا تزيد عن 24 بوصة (600 ملم) وزاوية الرؤية لا تقل عن 30 درجة مع السطح",
					"المسافة لا تزيد عن 48 بوصة وزاوية الرؤية لا تقل عن 45 درجة",
					"المسافة لا تزيد عن 10 أمتار والزاوية عمودية 90 درجة فقط",
					"أي مسافة وأي زاوية مقبولة طالما توفرت نظارات طبية"
				],
				optionsEn: [
					"Distance not exceeding 24 inches (600 mm) and angle not less than 30 degrees to the surface",
					"Distance not exceeding 48 inches and angle not less than 45 degrees",
					"Distance up to 10 meters with perpendicular angle only",
					"Any distance and angle as long as corrective lenses are worn"
				],
				correctIndex: 0,
				explanationAr: "ينص كود ASME Section V Article 9 صراحة على ألا تزيد مسافة عين المفتش عن سطح القطعة عن 24 بوصة (نحو 610 ملم)، وألا تقل زاوية خط النظر عن 30 درجة بالنسبة لمستوى السطح المفحوص.",
				explanationEn: "ASME Sec V Art 9 explicitly specifies that inspector eye distance shall not exceed 24 inches (600 mm) at an angle of not less than 30 degrees to the surface examined."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-materials.ts
var book_materials_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$6 });
var textbook$6 = {
	id: "book-materials",
	discipline: "MATERIALS",
	colorTheme: {
		primary: "text-orange-400",
		gradient: "from-[#381c07] via-[#52290a] to-[#211004]",
		border: "border-orange-500/40",
		badgeBg: "bg-orange-500/20",
		badgeText: "text-orange-300",
		accent: "border-orange-400"
	},
	titleAr: "المرجع الأكاديمي في علم المواد وتشكيل العيوب (Materials & Flaws)",
	titleEn: "Academic Textbook of Materials Science & Flaw Formation",
	subtitleAr: "البنى البلورية، مخطط Fe-C، عيوب السباكة والتشكيل، وآليات تلف API 571",
	subtitleEn: "Crystal Lattices, Fe-C Phase Diagram, Manufacturing Flaws & API 571 Damage",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 8,
	applicableStandards: [
		"API 571",
		"ASME Sec IX",
		"ASTM A370",
		"API 579 FFS",
		"NACE MR0175"
	],
	coverSummaryAr: "مرجع علمي عميق يربط بين البنية المجهرية للمعادن وتكوين العيوب الصناعية: الشبكات البلورية (BCC, FCC, HCP)، مخطط طور الحديد والكربون، عيوب السباكة واللحام، وآليات التآكل والتلف أثناء الخدمة في مصافي النفط.",
	coverSummaryEn: "Definitive engineering textbook connecting metallurgy to NDT flaw formation: crystal lattices, Fe-C equilibrium diagram, casting and welding flaws, and refinery in-service damage mechanisms per API 571.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: البنى البلورية ومخطط الحديد والكربون",
			chapterTitleEn: "Chapter 1: Crystal Lattices & Fe-C Diagram",
			pageTitleAr: "الشبكات البلورية ومراحل تحول الصلب (أوستنيت، فيريت، مارتنسيت)",
			pageTitleEn: "BCC, FCC, BCT Crystal Structures & Steel Phase Transformations",
			learningObjectivesAr: [
				"التمييز بين البنى البلورية (BCC وFCC وBCT) وربطها باللدونة والصلادة وسلوك الكسر في الفولاذ.",
				"قراءة التحولات الأساسية على مخطط الحديد-كربون (الفريت، الأوستنيت، البرليت، والمارتنزيت).",
				"تفسير علاقة نسبة الكربون والبنية المجهرية بقابلية اللحام ومخاطر التشقق الهش."
			],
			learningObjectivesEn: [
				"Distinguish BCC, FCC, and BCT crystal structures and link them to ductility and hardness.",
				"Identify key phase regions on the Fe-C diagram (ferrite, austenite, pearlite, martensite).",
				"Relate carbon content and microstructure to weldability and brittle-fracture susceptibility."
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
				"الفولاذ المقاوم للصدأ الأوستنيتي (FCC) غير مغناطيسي ولا يمكن فحصه بالجسيمات المغناطيسية (MT).",
				"التسخين المسبق (Preheat) يبطئ معدل التبريد ويمنع تشكل طور المارتنسيت الهش المسبب للشروخ الباردة.",
				"مخطط WRC-1992 يحسب رقم الفيريت (FN) في لحام الفولاذ المقاوم للصدأ الأوستنيتي بدلالة مكافئ الكروم والنيكل (Cr_eq / Ni_eq) للحفاظ على 5–12 FN ومنع تشققات التصلد الساخنة وهشاشة طور سيجما."
			],
			keyPointsEn: [
				"Austenitic stainless steels (FCC) are non-magnetic, ruling out magnetic particle testing (MT).",
				"Preheating retards cooling rates, preventing formation of crack-susceptible martensite.",
				"WRC-1992 Ferrite Number (FN) diagrams balance Cr_eq and Ni_eq in stainless welds (target 5-12 FN) to prevent hot solidification cracking and sigma-phase embrittlement."
			],
			experimentId: "exp-materials-phase-lab",
			experimentFocus: "ferrite_pmi"
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: التجربة التفاعلية الحية",
			chapterTitleEn: "Chapter 2: Interactive Virtual Laboratory",
			pageTitleAr: "معمل استكشاف مخطط طور الحديد والكربون ومراحل المعالجة الحرارية",
			pageTitleEn: "Iron-Carbon Phase Diagram & Heat Treatment Virtual Lab",
			learningObjectivesAr: [
				"تشغيل محاكي مخطط الحديد-كربون لتتبع تحولات الأطوار مع تغير نسبة الكربون ودرجة الحرارة.",
				"مقارنة تأثير سرعة التبريد على تكوّن البرليت مقابل المارتنزيت الهش.",
				"تفسير نتائج المعالجة الحرارية (التلدين، التطبيع، التبريد السريع، والمراجعة) عملياً."
			],
			learningObjectivesEn: [
				"Operate the Fe-C virtual lab to track phase transitions across carbon content and temperature.",
				"Compare cooling-rate effects producing soft pearlite vs. hard untempered martensite.",
				"Predict practical outcomes of annealing, normalizing, quenching, and tempering cycles."
			],
			contentAr: `شغّل المعمل التفاعلي أدناه لدراسة تحولات البنية المجهرية للصلب.
تحكم في درجة الحرارة ونسبة الكربون (Carbon %) وشاهد تحول الفيريت والبيرلايت إلى أوستنيت ومارتنسيت، وتعرف على نطاقات درجات حرارة التسخين والمعالجة الحرارية بعد اللحام PWHT.`,
			contentEn: `Operate the interactive simulator below to explore steel phase transformations.
Adjust temperature and carbon content to observe microstructural transitions from ferrite/pearlite to austenite and martensite, highlighting PWHT stress relief bands.`,
			experimentId: "exp-materials-phase-lab",
			experimentFocus: "phase_diagram"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: عيوب السباكة والدرفلة والتشكيل",
			chapterTitleEn: "Chapter 3: Casting, Forging & Rolling Discontinuities",
			pageTitleAr: "تصنيف العيوب المتأصلة والتشكيلية: الانكماش، الصفائحية، والتطبق",
			pageTitleEn: "Inherent & Wrought Flaws: Shrinkage Cavities, Seams, Laminations",
			learningObjectivesAr: [
				"تصنيف عيوب السباكة والتشكيل والدرفلة (تجاويف الانكماش، الثنيات، والرقائق الطبقية).",
				"ربط كل عيب بمرحلة التصنيع المسببة له وبموقعه المتوقع داخل القطعة المعدنية.",
				"اختيار طريقة الفحص غير الإتلافي الأنسب لاكتشاف العيوب الموروثة والمشكّلة."
			],
			learningObjectivesEn: [
				"Classify casting, forging, and rolling discontinuities (shrinkage cavities, seams, laminations).",
				"Trace each discontinuity back to its originating metallurgical or forming process.",
				"Map suitable NDT methods for detecting inherent vs. wrought manufacturing flaws."
			],
			contentAr: `تنشأ الانقطاعات خلال السباكة أو الدرفلة أو التشكيل أو اللحام، ويجب وصف شكلها وموقعها واتجاهها قبل اختيار طريقة الفحص. هذا الملخص يقدم التصنيف المعدني العام فقط؛ أما مورفولوجيا عيوب اللحام المستوية والحجمية وكيفية ربطها بطرق الفحص فتُشرح في المرجع المتخصص للحام.`,
			contentEn: `Discontinuities originate during casting, rolling, forming or welding. Describe morphology, location and orientation before selecting an examination method. This page provides the materials-science classification; weld-specific planar and volumetric flaw morphology and its NDT interpretation are covered in the dedicated welding reference.`,
			relatedReferences: [{
				bookId: "book-welding-codes",
				pageNumber: 2,
				labelAr: "التصنيف التفصيلي لعيوب اللحام",
				labelEn: "Detailed weld discontinuity classification"
			}],
			keyPointsAr: ["يُحدد اتجاه الانقطاع وموقعه وطبيعته المعدنية قبل اختيار طريقة الفحص.", "قد تتطلب الانقطاعات الصفائحية فحصاً موجهاً للحزمة الصوتية بحسب اتجاهها وهندسة الجزء."],
			keyPointsEn: ["Describe discontinuity morphology, orientation and location before selecting an examination method.", "Laminations may require beam directions selected for the flaw orientation and component geometry."]
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: موسوعة عيوب اللحام الشاملة",
			chapterTitleEn: "Chapter 4: Comprehensive Welding Flaws Catalog",
			pageTitleAr: "شروخ الهيدروجين، نقص الانصهار، ونقص التغلغل",
			pageTitleEn: "Hydrogen Induced Cracking, Lack of Fusion & Lack of Penetration",
			learningObjectivesAr: [
				"تشخيص عيوب اللحام الرئيسية (التشقق الهيدروجيني، عدم الانصهار، نقص التغلغل، والخبث).",
				"شرح الشروط الثلاثة لحدوث التشقق البارد المستحث بالهيدروجين (HIC) وطرق منعه.",
				"التمييز بين العيوب المستوية عالية الخطورة والعيوب الحجمية لتحديد أولوية الفحص والرفض."
			],
			learningObjectivesEn: [
				"Diagnose major weld flaws including HIC, lack of fusion, lack of penetration, and slag.",
				"Explain the three prerequisites for hydrogen-induced cold cracking and prevention controls.",
				"Contrast planar vs. volumetric discontinuities in terms of stress concentration and risk."
			],
			contentAr: `قد تتكون في اللحام انقطاعات مستوية أو حجمية، مثل الشروخ الهيدروجينية ونقص الانصهار ونقص التغلغل. يجب وصف موقعها واتجاهها وشكلها، ثم اختيار طريقة فحص قادرة على إظهارها. هذا الملخص يعرّف أمثلة شائعة فقط؛ ويُراجع التصنيف التفصيلي ومورفولوجيا العيوب في مرجع فحص اللحام، بينما يشرح كل كتاب NDT مظهر العيب بالطريقة الخاصة به.`,
			contentEn: `Welds may contain planar or volumetric discontinuities, including hydrogen cracking, lack of fusion and incomplete penetration. Describe their location, orientation and morphology before selecting an examination method capable of revealing them. This is an introductory overview; detailed weld-flaw classification belongs in the welding reference, while each NDT volume explains the method-specific appearance.`,
			relatedReferences: [{
				bookId: "book-welding-codes",
				pageNumber: 2,
				labelAr: "مرجع تصنيف عيوب اللحام",
				labelEn: "Weld discontinuity classification reference"
			}],
			keyPointsAr: ["توقيت الفحص المتأخر للشروخ الهيدروجينية يتحدد بالمادة والهيدروجين المنتشر والإجراء ومواصفة المشروع.", "حدود القبول تُراجع وفق كود الإنشاء وإصداره ونوع الوصلة والخدمة."],
			keyPointsEn: ["Delayed hydrogen-cracking examination timing depends on material, diffusible hydrogen, procedure and project specification.", "Acceptance criteria must be checked against the construction code edition, joint type and service."]
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: آليات التلف أثناء الخدمة (API 571)",
			chapterTitleEn: "Chapter 5: In-Service Damage Mechanisms (API 571)",
			pageTitleAr: "التآكل تحت العزل CUI، التآكل الإجهادي SCC، والهجوم الهيدروجيني HTHA",
			pageTitleEn: "API 571 Mechanisms: CUI, Stress Corrosion Cracking, HTHA",
			learningObjectivesAr: [
				"شرح آليات التلف أثناء الخدمة وفق API RP 571 مثل التآكل تحت العزل (CUI) وSCC وHTHA.",
				"تحديد نوافذ درجات الحرارة والبيئات الكيميائية التي تنشط فيها كل آلية تلف.",
				"ربط كل آلية تلف باستراتيجية الفحص والتتبع المناسبة داخل المنشأة الصناعية."
			],
			learningObjectivesEn: [
				"Explain in-service damage mechanisms per API RP 571 including CUI, SCC, and HTHA.",
				"Identify temperature, material, and environmental drivers that accelerate each mechanism.",
				"Link specific damage mechanisms to targeted NDT screening and monitoring strategies."
			],
			contentAr: `تتعرض المعدات الصناعية لآليات تلف متعددة تعتمد على المادة ودرجة الحرارة والوسط الكيميائي والإجهاد. من أمثلتها CUI وSCC وHTHA. الفكرة الأساسية هنا هي التعرف على عائلة آلية التلف وربطها ببيئة التشغيل؛ أما نطاقات درجات الحرارة وحدود الخطورة ووسائل الكشف فتُراجع في مرجع API 571 والإجراء المعتمد للمعدة. لا تستخدم هذا الملخص وحده لتحديد صلاحية التشغيل أو فترة الفحص.`,
			contentEn: `Industrial equipment is exposed to damage mechanisms governed by material, temperature, environment and stress. Examples include CUI, SCC and HTHA. This page is a recognition-level overview; temperature ranges, susceptibility limits and examination strategies belong in the detailed API 571 reference and the governing equipment procedure. Do not use this summary alone to determine fitness for service or inspection intervals.`,
			relatedReferences: [{
				bookId: "book-api-integrity",
				pageNumber: 3,
				labelAr: "التفصيل المرجعي لآليات التلف API 571",
				labelEn: "Detailed API 571 damage-mechanism reference"
			}],
			keyPointsAr: ["هذه الصفحة تمهيد للتعرف على آليات التلف وليست مرجعاً لتحديد حدود التشغيل أو القبول.", "تُراجع تفاصيل الآليات في إصدار API RP 571 المعتمد وبيانات المعدة والخدمة."],
			keyPointsEn: ["This is an introductory recognition page, not an operating-limit or acceptance reference.", "Review detailed mechanisms in the adopted API RP 571 edition and the equipment/service data."],
			experimentId: "exp-corrosion-remaining-life",
			experimentFocus: "api_damage_571"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: المعالجة الحرارية بعد اللحام (PWHT)",
			chapterTitleEn: "Chapter 6: Post Weld Heat Treatment (PWHT)",
			pageTitleAr: "أسس PWHT والمتغيرات المؤثرة في دورة المعالجة الحرارية",
			pageTitleEn: "PWHT Fundamentals and Variables Affecting the Thermal Cycle",
			learningObjectivesAr: [
				"توضيح أهداف المعالجة الحرارية بعد اللحام (PWHT) في تخفيف الإجهادات المتبقية وتليين HAZ.",
				"تحديد المتغيرات الحرجة للدورة الحرارية (معدل التسخين، درجة وزمن النقع، ومعدل التبريد).",
				"التحقق من عدم تجاوز درجة النقع خط Ac1 لتفادي إعادة تكوين الأوستنيت وتدهور الخواص."
			],
			learningObjectivesEn: [
				"State the objectives of PWHT in relaxing residual stress and tempering brittle HAZ structures.",
				"Control key thermal-cycle parameters: heating rate, soak temperature/time, and cooling rate.",
				"Verify soak temperature remains safely below Ac1 to prevent unintended re-austenitization."
			],
			contentAr: `المعالجة الحرارية بعد اللحام PWHT دورة حرارية مضبوطة قد تُستخدم لتقليل الإجهادات المتبقية والتحكم في البنية المجهرية والصلادة بحسب المادة والخدمة. لا توجد دورة واحدة صالحة لكل أنواع الفولاذ أو السماكات. درجة حرارة النقع، زمن التثبيت، ومعدلات التسخين والتبريد تتحدد من الكود الحاكم وإصداره، تصنيف المادة ومجموعة P-Number، السماكة، نوع الوصلة، الإعفاءات المسموح بها، ومتطلبات مواصفة المشروع. في الخدمة الحامضية، حدود الصلادة ومتطلبات التأهيل يجب أن تُراجع وفق المادة والبيئة ومواصفة ISO 15156/NACE المنطبقة، ولا يجوز اعتماد نطاق 200–225 HB كحد شامل. يوثق سجل المعالجة منحنى الحرارة ومواقع الثرموكبلات والمعايرة والانحرافات وموافقة الإجراء.`,
			contentEn: `Post-weld heat treatment (PWHT) is a controlled thermal cycle that may reduce residual stress and control microstructure and hardness according to material and service. No single cycle applies to every steel grade or thickness. Soak temperature, holding time, and heating/cooling rates must be taken from the governing code edition, material grouping/P-Number, thickness, joint details, permitted exemptions and project specification. For sour service, hardness limits and qualification requirements depend on material and environment and must follow the applicable ISO 15156/NACE requirements; 200–225 HB must not be presented as a universal limit. The treatment record should document the temperature chart, thermocouple locations, calibration, deviations and procedure approval.`,
			keyPointsAr: ["تتحدد دورة PWHT بالمادة والسماكة والكود والإصدار ومواصفة المشروع.", "حدود الصلادة في الخدمة الحامضية خاصة بالمادة والبيئة ولا تُعمم."],
			keyPointsEn: ["PWHT cycles depend on material, thickness, code edition and project specification.", "Sour-service hardness limits are material- and environment-specific, not universal."],
			experimentId: "exp-pwht-thermal-lab",
			experimentFocus: "soak_curve"
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: أفضل الممارسات الميدانية",
			chapterTitleEn: "Chapter 7: Field Best Practices",
			pageTitleAr: "إرشادات مفتشي إنسكو لفحص التآكل وتقدير العمر المتبقي",
			pageTitleEn: "INSCO Best Practices: Corrosion Rate & Remaining Life",
			learningObjectivesAr: [
				"حساب معدل التآكل (Corrosion Rate) وتقدير العمر المتبقي للمعدة بناءً على قياسات السماكة.",
				"تقييم عدم اليقين في قراءات التآكل الموضعي وتحديد مواعيد إعادة الفحص الدورية.",
				"ربط نتائج الفحص الميداني بمؤشرات السلامة الميكانيكية وخطة الصيانة الوقائية."
			],
			learningObjectivesEn: [
				"Calculate corrosion rates and remaining service life from sequential thickness measurements.",
				"Account for localized pitting uncertainty when establishing next-inspection intervals.",
				"Translate field degradation trends into defensible integrity and maintenance actions."
			],
			contentAr: `تربط دراسة المواد بين آلية التلف وموقعها وطريقة القياس المناسبة. عند الانتقال إلى فحص معدات الخدمة، يجب تثبيت نقاط قياس قابلة للتكرار، ومقارنة القراءات السابقة والحالية، وتوثيق عدم اليقين. الحسابات الفعلية لمعدل التآكل والسماكة الدنيا والعمر المتبقي وفترة الفحص تُدار في مرجع سلامة الأصول، وفق الكود والإصدار وظروف الخدمة.`,
			contentEn: `Materials science helps connect a damage mechanism to its location and suitable measurement method. In-service inspection requires repeatable monitoring locations, comparison of historical and current readings, and documented uncertainty. Actual corrosion-rate, minimum-thickness, remaining-life and interval calculations belong in the asset-integrity reference under the applicable code edition and service conditions.`,
			relatedReferences: [{
				bookId: "book-api-integrity",
				pageNumber: 1,
				labelAr: "حساب السماكة الدنيا والعمر المتبقي",
				labelEn: "Minimum thickness and remaining-life calculations"
			}, {
				bookId: "book-api-integrity",
				pageNumber: 2,
				labelAr: "اختيار نقاط مراقبة التآكل CML",
				labelEn: "Selecting corrosion monitoring locations"
			}],
			keyPointsAr: ["اختيار المجس ووسيط التلامس يعتمد على درجة حرارة السطح ونوع المادة وإجراء القياس المعتمد.", "حساب السماكة الدنيا والعمر المتبقي يتطلب معادلة الكود المناسبة وهندسة الجزء وظروف الخدمة."],
			keyPointsEn: ["Probe and couplant selection depends on surface temperature, material and the approved measurement procedure.", "Minimum-thickness and remaining-life calculations require the applicable code equation, component geometry and service conditions."],
			formula: {
				latex: "\\text{Remaining Life } = \\frac{t_{\\text{actual}} - t_{\\text{min}}}{\\text{Corrosion Rate}}",
				descriptionAr: "معادلة حساب العمر المتبقي للمعدات والأنابيب النفطية طبقاً لمواصفة API 510/570",
				descriptionEn: "API 510/570 remaining operational life equation"
			},
			experimentId: "exp-corrosion-remaining-life",
			experimentFocus: "remaining_life"
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في علم المواد وتشكيل العيوب",
			pageTitleEn: "Materials Science & Flaw Formation Review Exam",
			learningObjectivesAr: [
				"تقييم استيعاب علم المواد، مخطط Fe-C، عيوب التصنيع واللحام، وآليات التلف.",
				"تحليل حالات ربط العيب بالطريقة المناسبة للفحص وإجراءات PWHT.",
				"تحديد المحاور الميتالورجية المحتاجة إلى تعميق قبل اختبارات التأهيل أو التصميم."
			],
			learningObjectivesEn: [
				"Assess mastery of metallurgy, Fe-C transformations, manufacturing flaws, and damage mechanisms.",
				"Apply flaw-to-NDT mapping and PWHT principles in realistic review questions.",
				"Identify metallurgical topics requiring deeper study prior to qualification exams."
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
			keyPointsAr: ["اربط دائماً بين البنية البلورية (BCC/FCC/BCT) واختيار طريقة NDT (MT vs PT/ET) ومتطلبات PWHT والصلادة.", "أداة PMI السريعة (XRF) تحمي من خطأ خلط السبائك قبل أي لحام أو معالجة حرارية."],
			keyPointsEn: ["Always link crystal structure (BCC/FCC/BCT) directly to NDT method capability, WRC-1992 FN, and PWHT/hardness limits.", "Rapid PMI screening prevents costly alloy mix-ups before weld deposition or post-weld heat treatment."],
			quizQuestion: {
				questionAr: "ما هي الشروط الثلاثة المتزامنة اللازمة لحدوث الشروخ الهيدروجينية الباردة (HICC) في المنطقة المتأثرة بالحرارة (HAZ)؟",
				questionEn: "What are the three concurrent conditions required to produce Hydrogen-Induced Cold Cracking (HICC)?",
				optionsAr: [
					"بنية مجهرية حساسة صلدة (مارتنسيت)، إجهادات شد متبقية عالية، وتواجد ذرات هيدروجين ذائبة",
					"درجة حرارة منخفضة جداً، غاز الأرجون، ومعدن النحاس",
					"سرعة لحام بطيئة، تيار مستمر، وطلاء زنك",
					"ضغط جوي مرتفع، رطوبة منخفضة، وفولاذ أوستنيتي"
				],
				optionsEn: [
					"Susceptible microstructure (martensite), high residual tensile stress, and diffusible hydrogen",
					"Extremely low cryogenic temperature, argon gas, and pure copper",
					"Slow travel speed, DC current, and zinc primer",
					"High atmospheric pressure, low humidity, and austenitic stainless steel"
				],
				correctIndex: 0,
				explanationAr: "تحدث الشروخ الهيدروجينية الباردة (HICC / Delayed Cracking) عند اجتماع ثلاثة عوامل متزامنة: 1. بنية مجهرية هشة قابلة للكسر (مارتنسيت)، 2. إجهادات شد داخلية متبقية ناجمة عن انكماش اللحام، 3. تركيز كافٍ من ذرات الهيدروجين الذائبة المنتشرة في المعدن.",
				explanationEn: "Hydrogen-induced cracking requires the simultaneous presence of: 1. A susceptible brittle microstructure (untempered martensite), 2. High residual tensile stress, and 3. Sufficient diffusible hydrogen."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-intro.ts
var book_intro_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$5 });
var textbook$5 = {
	id: "book-intro",
	discipline: "INTRO",
	colorTheme: {
		primary: "text-purple-400",
		gradient: "from-[#2c0e3d] via-[#41145a] to-[#170621]",
		border: "border-purple-500/40",
		badgeBg: "bg-purple-500/20",
		badgeText: "text-purple-300",
		accent: "border-purple-400"
	},
	titleAr: "المرجع الأكاديمي في مدخل وفلسفة الاختبارات غير الإتلافية والمعايير العالمية",
	titleEn: "Academic Textbook of NDT Scope, Philosophy & Global Standards",
	subtitleAr: "منظومات التأهيل، الكودات العالمية، ميكانيكا الكسر، وتقييم الصلاحية للخدمة FFS",
	subtitleEn: "Personnel Qualification, Global Codes, Fracture Mechanics & Fitness-for-Service",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 6,
	applicableStandards: [
		"ASNT SNT-TC-1A",
		"ASNT CP-189",
		"ISO 9712",
		"ASME Sec V",
		"API 579 FFS"
	],
	coverSummaryAr: "المدخل الشامل لمهندسي وفاحصي NDT: الفلسفة الهندسية للاختبار والتقييم، الفرق المعياري بين NDT وNDI وNDE، منظومات التأهيل والشهادات الدولية (ASNT وISO 9712)، ومصفوفة اختيار طرق الفحص.",
	coverSummaryEn: "Foundational textbook covering NDT/NDI/NDE philosophy, international qualification frameworks (ASNT SNT-TC-1A, CP-189, ISO 9712), fracture mechanics, and engineering method selection.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: فلسفة التقييم غير الإتلافي ومستوياته",
			chapterTitleEn: "Chapter 1: Philosophy & Tiers of NDT",
			pageTitleAr: "الفرق المعياري بين مستويات NDT وNDI وNDE",
			pageTitleEn: "The Three Progressive Tiers: NDT, NDI & NDE",
			learningObjectivesAr: [
				"التمييز الدقيق بين الفحص غير الإتلافي (NDT) والكشف (NDI) والتقييم الهندسي الكمي (NDE).",
				"توضيح دور كل مستوى في دعم سلامة الأصول وتكلفة الصيانة عبر دورة حياة المعدة.",
				"بيان حدود المسؤولية المهنية لفرق الفحص والتصميم دون ادعاء اكتشاف كافة العيوب مطلقاً."
			],
			learningObjectivesEn: [
				"Distinguish NDT, NDI, and quantitative NDE across the asset-integrity lifecycle.",
				"Explain how each tier supports operational safety, reliability, and cost control.",
				"Recognize method boundaries and avoid absolute claims of detecting every possible flaw."
			],
			contentAr: `علم التقييم غير الإتلافي منظومة متكاملة لحماية الأرواح والمنشآت وتمديد العمر التشغيلي للأصول الصناعية دون إتلافها.
يتدرج هذا العلم في ثلاثة مستويات هندسية:
1. الاختبار غير الإتلافي (Nondestructive Testing - NDT):
   - تطبيق الطرق الفيزيائية (صوت، إشعاع، مغناطيسية) للحصول على استجابات وإشارات (Indications).
2. الفحص والتفتيش الهندسي (Nondestructive Inspection - NDI):
   - مقارنة الدلالات المسجلة بحدود القبول والرفض المحددة في الكود الحاكم لتقرير ما إذا كانت القطعة مقبولة (Accept) أو مرفوضة (Reject).
3. التقييم الهندسي الشامل والسلامة الهيكلية (Nondestructive Evaluation - NDE):
   - أعلى المستويات الهندسية؛ حيث يتم قياس أبعاد العيب المرفوض بدقة (العمق والارتفاع والطول ثلاثي الأبعاد) وتطبيق معادلات ميكانيكا الكسر (Fracture Mechanics) وتقييم الصلاحية للخدمة (Fitness-for-Service FFS طبقاً لـ API 579) لتحديد ما إذا كان المكون قادراً على مواصلة الخدمة بأمان أم يجب استبداله فوراً.`,
			contentEn: `Nondestructive engineering encompasses three progressive tiers:
1. NDT (Testing): Physical application of methods to produce raw signals and indications.
2. NDI (Inspection): Comparing recorded indications against code acceptance standards to render pass/fail decisions.
3. NDE (Evaluation): High-level structural integrity assessment; measuring 3D flaw dimensions and applying fracture mechanics (API 579 Fitness-For-Service) to evaluate remaining operating life.`,
			keyPointsAr: [
				"الانقطاع (Discontinuity): أي تغير أو تشوه في تجانس البنية المعدنية.",
				"الدلالة (Indication): استجابة فيزيائية مسجلة تتطلب فحصاً لمعرفة سببها.",
				"العيب (Defect): انقطاع يتجاوز حدود القبول المسموحة في الكود ويستوجب الرفض والإصلاح."
			],
			keyPointsEn: [
				"Discontinuity: Any interruption in typical metallurgical structure.",
				"Indication: A detected physical response requiring investigation.",
				"Defect: A discontinuity that violates code acceptance criteria, mandating rejection."
			]
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: مصفوفة اختيار طريقة الفحص المثلى",
			chapterTitleEn: "Chapter 2: Method Selection Decision Matrix",
			pageTitleAr: "المزايا والقيود الهندسية لكل طريقة فحص ومناطق تطبيقها",
			pageTitleEn: "Engineering Capabilities & Boundaries of NDT Methods",
			learningObjectivesAr: [
				"استخدام مصفوفة اختيار طريقة الفحص لمطابقة نوع المادة وموضع العيب (سطحي أم داخلي) وهندسة الجزء.",
				"المقارنة بين الطرق الست التقليدية والطرق المتقدمة من حيث السرعة، الحساسية، والقيود الفيزيائية.",
				"تبرير اختيار طريقة مفردة أو مدمجة (Complementary Methods) لتعزيز احتمالية الكشف."
			],
			learningObjectivesEn: [
				"Apply a decision matrix matching material, flaw orientation/location, and geometry to NDT methods.",
				"Compare conventional and advanced methods by sensitivity, speed, access, and physical limits.",
				"Justify complementary method pairings when single-method coverage is insufficient."
			],
			contentAr: `لا توجد طريقة فحص واحدة قادرة على كشف كل العيوب في كل المواد؛ اختيار الطريقة يحكمه موقع العيب ونوع المادة:
1. الشروخ السطحية المفتوحة:
   - السوائل النافذة (PT) لجميع المواد غير المسامية.
   - الجسيمات المغناطيسية (MT) للمعادن الفيرومغناطيسية فقط (أسرع وأدق من PT في الصلب).
   - التيارات الدوامية (ET) للأسطح المدهونة ومواسير المبادلات غير المغناطيسية.
2. العيوب الحجمية الداخلية (Volumetric Flaws):
   - التصوير الإشعاعي (RT) للمسامية والخبث ونقص التغلغل مع سجل فيلم دائم.
3. العيوب المستوية الشديدة الخطورة (Planar Flaws):
   - الموجات فوق الصوتية (UT / PAUT / TOFD) للشروخ ونقص الانصهار مع تحديد دقيق للعمق.
4. طرق المسح التخصصي والتكميلي (IRT, LRUT/GWUT, PMI):
   - التصوير الحراري بالأشعة تحت الحمراء (IRT): يكشف فقدان البطانة الحرارية، النقاط الكهربائية الساخنة، ورطوبة CUI بقياس فرق درجات الحرارة وانبعاثية السطح (Emissivity).
   - الموجات الموجهة طويلة المدى (LRUT / GWUT): تفحص عشرات الأمتار من الأنابيب المعزولة من طوق إثارة واحد ببحث فقدان المقطع العرضي >= 5–9%.
   - التعرف الموجب على المواد (PMI via XRF / OES) وقياس الصلادة المحمول للتحقق من فئة السبيكة بعد التركيب أو المعالجة الحرارية.
مبدأ الطرق المكملة (Complementary Methods):
في المشاريع الإستراتيجية كالمحطات النووية والمنصات البحرية، يُلزم الكود بالدمج بين طريقتين مكملتين (مثل VT + MT للسطح مع PAUT + TOFD للحجم).`,
			contentEn: `No single method detects all flaws; selection depends on defect orientation and metallurgy:
- Surface flaws: PT for all non-porous media; MT for ferromagnetic steel; ET for coated surfaces.
- Internal volumetric voids (gas, slag): Radiography (RT) provides permanent archived film records.
- Hazardous planar cracks/fusion defects: Ultrasonic testing (UT / PAUT / TOFD) delivers precise 3D volumetric sizing.
- Specialty Screening & Verification Methods (IRT, LRUT/GWUT, PMI):
  * Infrared Thermography (IRT): Detects refractory breakdown, electrical hot spots, and trapped CUI moisture via emissivity-calibrated Delta-T mapping.
  * Long-Range Ultrasonic Testing (LRUT / Guided Wave UT): Screens tens of meters of insulated/buried piping from a single collar ring, flagging >= 5-9% cross-sectional wall loss.
  * Positive Material Identification (PMI via XRF/OES) & portable hardness (UCI/Leeb) verify alloy chemistry and PWHT tempering.
Complementary Methods: Critical nuclear and offshore assets mandate dual inspection (e.g. VT + MT for surfaces combined with PAUT + TOFD for volumetric inspection).`,
			keyPointsAr: [
				"تكلفة الفحص، وسهولة الوصول من جهة واحدة أو جهتين، ومخاطر السلامة الإشعاعية تحكم القرار النهائي.",
				"طريقة PAUT تحل محل التصوير الإشعاعي RT في العديد من المنشآت الحديثة لتفادي إخلاء الموقع ومخاطر الإشعاع.",
				"أسلوباً LRUT و IRT أداتا مسح سريع (Screening) تستلزمان التأكيد الموضعي بـ UT أو PAUT عند رصد شذوذ."
			],
			keyPointsEn: [
				"Access constraints, cost, and radiation safety govern final method selection.",
				"Phased Array UT is increasingly replacing film RT to eliminate evacuation and radiation hazards.",
				"LRUT and IRT act as high-coverage screening methods requiring targeted local UT/PAUT proving of flagged anomalies."
			]
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: منظومات التأهيل والشهادات الدولية",
			chapterTitleEn: "Chapter 3: Personnel Qualification Frameworks",
			pageTitleAr: "المقارنة بين منظومة صاحب العمل (ASNT) والمنظومة المركزية (ISO 9712)",
			pageTitleEn: "Employer-Based (SNT-TC-1A) vs Central Certification (ISO 9712)",
			learningObjectivesAr: [
				"المقارنة بين منظومات التأهيل المبنية على صاحب العمل (SNT-TC-1A) والشهادات المركزية (ISO 9712).",
				"التمييز بين التأهيل (Qualification) والشهادة (Certification) والترخيص (Authorization).",
				"توضيح مسؤوليات المستويات I وII وIII في التنفيذ والتقييم واعتماد الإجراءات."
			],
			learningObjectivesEn: [
				"Contrast employer-based schemes (SNT-TC-1A) with central certification (ISO 9712).",
				"Differentiate qualification, certification, and employer authorization cleanly.",
				"Outline responsibilities of Levels I, II, and III for execution, evaluation, and procedure approval."
			],
			contentAr: `تعتمد مصداقية الفحوصات غير الإتلافية على كفاءة المفتشين المؤهلين. وتوجد منظومتان رئيسيتان على مستوى العالم:
1. منظومة صاحب العمل (Employer-Based System - ASNT SNT-TC-1A / CP-189):
   - تضع الشركة وثيقة ممارسة مكتوبة (Written Practice) تعتمدها إدارة الشركة ومفتش المستوى الثالث (Level III).
   - يتم تدريب واختبار الموظف ومنحه الشهادة باسم الشركة؛ وتنتهي صلاحية الشهادة عند مغادرة الموظف للشركة.
2. منظومة الاعتماد المركزي المستقلة (Central Certification - ISO 9712 / EN 473):
   - يتم تدريب المفتش واختباره في مركز اختبار وطني معتمد مستقلاً عن الشركة.
   - تمنح الشهادة باسم المفتش وتبقى سارية المفعول معه أينما انتقل طالما حافظ على تجديدها دورياً كل 5 سنوات.
المستويات الثلاثة للتأهيل:
- المستوى الأول (Level I): مؤهل لإعداد الأجهزة والمعايرة وإجراء الفحص تحت إشراف مباشر.
- المستوى الثاني (Level II): مؤهل لإعداد الأجهزة وإجراء الفحص وتفسير وتقييم النتائج وكتابة التقارير وتدريب المستوى الأول.
- المستوى الثالث (Level III): أعلى المستويات؛ مؤهل لتطوير الإجراءات الهندسية، واختيار الطرق، واعتماد المعايير وإجراء اختبارات تأهيل المفتشين.`,
			contentEn: `Two globally accredited qualification schemes:
1. Employer-Based (ASNT SNT-TC-1A / CP-189):
   - Governed by the employer's approved Written Practice.
   - Certification is issued by the employer and expires when leaving the company.
2. Central Independent Certification (ISO 9712 / EN 473):
   - Certified via independent accredited third-party national bodies.
   - Portable with the inspector globally across employers, renewed every 5 years.
Three Certification Tiers:
- Level I: Setup, calibrate, and perform tests under supervision; cannot evaluate pass/fail.
- Level II: Calibrate, inspect, interpret, evaluate results against code, and train Level I personnel.
- Level III: Develop and approve NDT procedures, select inspection techniques, and certify personnel.`,
			keyPointsAr: ["لا يجوز لمفتش المستوى الأول (Level I) توقيع تقارير القبول والرفض النهائية.", "مفتش المستوى الثاني (Level II) هو العمود الفقري المعتمد للتفتيش الهندسي الميداني."],
			keyPointsEn: ["Level I personnel are legally prohibited from signing final pass/fail code evaluation reports.", "Level II inspectors represent the core operational backbone of field engineering inspection."],
			experimentId: "exp-safety-qualification-lab",
			experimentFocus: "qual"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: ميكانيكا الكسر والتقييم للخدمة (FFS)",
			chapterTitleEn: "Chapter 4: Fracture Mechanics & Fitness-For-Service",
			pageTitleAr: "معادلات جريفيث، شدة الإجهاد K_I، ومواصفة API 579",
			pageTitleEn: "Griffith Theory, Stress Intensity K_IC & API 579 Engineering",
			learningObjectivesAr: [
				"شرح أساسيات ميكانيكا الكسر (نظرية Griffith ومعامل شدة الإجهاد K_IC) وعلاقتها بحجم العيب الحرج.",
				"توضيح الهدف من تقييم الصلاحية للخدمة (API 579-1 FFS) كبديل هندسي مدروس للإصلاح الفوري.",
				"ربط دقة تحديد مقاس العيب بواسطة NDE بمدخلات الأمان في حسابات العمر المتبقي."
			],
			learningObjectivesEn: [
				"Explain Griffith fracture theory and stress intensity (K_IC) relative to critical flaw size.",
				"Outline how API 579-1 FFS evaluates flawed equipment as an engineering alternative to immediate repair.",
				"Connect quantitative NDE sizing accuracy directly to safe remaining-life inputs."
			],
			contentAr: `تشرح ميكانيكا الكسر كيف يؤثر وجود شق على تركيز الإجهاد واحتمال نموه. معامل شدة الإجهاد K_I ومتانة الكسر K_IC مفهومان أساسيان، لكن المقارنة بينهما لا تكفي وحدها لإصدار قرار تشغيل؛ إذ تتطلب شروط صلاحية النموذج وبيانات المادة والأحمال والهندسة والإجهادات المتبقية. التقييم الكمي للمعدة المتضررة يُنفذ ضمن منهج Fitness-for-Service المعتمد.`,
			contentEn: `Fracture mechanics explains how a crack changes local stress and may grow. Stress intensity K_I and fracture toughness K_IC are foundational concepts, but comparing them alone is not an operating decision. Model validity, material data, loads, geometry and residual stresses must be addressed. Quantitative assessment of damaged equipment belongs in the governing Fitness-for-Service methodology.`,
			relatedReferences: [{
				bookId: "book-api-integrity",
				pageNumber: 5,
				labelAr: "التقييم التفصيلي للصلاحية للخدمة FFS",
				labelEn: "Detailed Fitness-for-Service assessment"
			}],
			keyPointsAr: ["K_I يتأثر بحجم الشق وشكله واتجاهه والإجهاد والهندسة، وليس بطول الشق وحده.", "K_IC قيمة متانة كسر تتطلب تحقق شروط صلاحية الاختبار والنموذج."],
			keyPointsEn: ["K_I depends on crack size, shape, orientation, applied stress and geometry—not crack length alone.", "K_IC has test and model validity requirements."],
			formula: {
				latex: "K_I = Y \\cdot \\sigma \\sqrt{\\pi a} \\le K_{IC}",
				descriptionAr: "معامل شدة الإجهاد K_I ومقارنته بمتانة الكسر الحرجة للمادة K_IC",
				descriptionEn: "Stress intensity factor equation K_I <= K_IC"
			},
			experimentId: "exp-rbi-ffs-lab",
			experimentFocus: "rbi_matrix"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: منظومة الكودات والمواصفات الدولية",
			chapterTitleEn: "Chapter 5: International Engineering Codes",
			pageTitleAr: "خارطة الكودات العالمية: ASME وAPI وAWS وASTM وISO",
			pageTitleEn: "Global Standards Roadmap: ASME, API, AWS, ASTM & ISO",
			learningObjectivesAr: [
				"رسم خريطة العلاقة بين أكواد التصنيع (ASME VIII / B31.3 / AWS) وأكواد الفحص (ASME V / ASTM) والخدمة (API).",
				"التمييز بين المتطلبات الإلزامية للكود (Mandatory) والممارسات الموصى بها (Recommended Practice).",
				"التحقق من ضرورة مراجعة أحدث إصدار من الكود ومواصفة المشروع قبل التطبيق الميداني."
			],
			learningObjectivesEn: [
				"Map relationships among construction (ASME VIII/B31.3/AWS), testing (ASME V/ASTM), and service (API) codes.",
				"Distinguish mandatory code requirements from recommended practices and standards.",
				"Confirm the active code edition and contract specifications before executing field work."
			],
			contentAr: `تخضع أعمال التفتيش غير الإتلافي لمنظومة كودات إلزامية وقانونية دولية:
1. كود الجمعية الأمريكية للمهندسين الميكانيكيين (ASME Boiler & Pressure Vessel Code):
   - ASME Section V: الكود المرجعي العام لجميع طرق NDT (إجراءات ومعدات ومعايرة).
   - ASME Section VIII: أوعية الضغط الصناعية ومعايير القبول والرفض الإلزامية.
   - ASME B31.1 & B31.3: أنابيب محطات الطاقة وأنابيب المصافي والمصانع البتروكيماوية.
   - ASME Section IX: تأهيل لحامي ومواصفات إجراءات اللحام (WPS / PQR).
2. كود معهد البترول الأمريكي (API):
   - API 1104: خطوط أنابيب النفط والغاز العابرة للحدود (Cross-country Pipelines).
   - API 510: فحص وصيانة أوعية الضغط أثناء الخدمة.
   - API 570: فحص خطوط الأنابيب أثناء الخدمة.
   - API 653: فحص وصيانة خزانات التخزين الكبرى فوق الأرض (Aboveground Storage Tanks).
3. كود جمعية اللحام الأمريكية (AWS):
   - AWS D1.1: كود اللحام الإنشائي للهياكل الصلبة والجسور والمباني.`,
			contentEn: `Hierarchy of governing international codes:
1. ASME Boiler & Pressure Vessel Code:
   - Section V: Universal NDT procedures, equipment, and calibration protocols.
   - Section VIII Div 1 & 2: Pressure vessel fabrication and acceptance standards.
   - B31.3: Process Piping; B31.1: Power Piping.
   - Section IX: Welding and Brazing Procedure (WPS/PQR) qualifications.
2. American Petroleum Institute (API):
   - API 1104: Cross-country pipelines.
   - API 510: In-service pressure vessel inspection.
   - API 570: In-service piping inspection.
   - API 653: Aboveground storage tank inspection.
3. American Welding Society (AWS):
   - AWS D1.1: Structural Welding Code - Steel.`,
			keyPointsAr: ["كود ASME Section V يحدد \"كيف تفحص\" (How to inspect)، بينما كود الإنشاء (ASME Sec VIII أو B31.3) يحدد \"حدود القبول والرفض\" (Accept/Reject limits).", "لا يجوز إجراء أي فحص NDT دون وجود إجراء هندسي معتمد (Approved NDT Procedure) مبني على كود الإنشاء المطلوب."],
			keyPointsEn: ["ASME Section V details \"how to inspect\", while construction codes (Sec VIII, B31.3) dictate \"acceptance criteria\".", "No NDT examination is legally valid without a written, approved procedure compliant with project specifications."]
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: أفضل الممارسات الميدانية",
			chapterTitleEn: "Chapter 6: Field Best Practices",
			pageTitleAr: "إرشادات إنسكو لمراجعة واعتماد إجراءات التفتيش المكتوبة",
			pageTitleEn: "INSCO Best Practices: Writing & Auditing Written Procedures",
			learningObjectivesAr: [
				"تحديد العناصر الأساسية لإجراء فحص مكتوب قابل للتدقيق (النطاق، المرجع، الأجهزة، المعايرة، القبول).",
				"تقييم جودة تقارير الفحص من حيث قابلية التتبع، وضوح النتائج، وخلوها من الغموض.",
				"تطبيق مبادئ أخلاقيات المهنة وموضوعية القرار الفني عند وجود ضغط إنتاجي."
			],
			learningObjectivesEn: [
				"Identify required elements of an auditable written NDT procedure (scope, calibration, scan, acceptance).",
				"Audit inspection reports for traceability, unambiguous dispositions, and proper sign-off.",
				"Uphold engineering ethics and technical independence under schedule or commercial pressure."
			],
			contentAr: `إرشادات خبراء إنسكو لاعتماد الإجراءات الفنية المكتوبة (Written NDT Procedures):
1. المتغيرات الجوهرية (Essential Variables):
   - يجب أن يحدد الإجراء جميع المتغيرات الجوهرية التي يؤثر أي تعديل فيها على نتائج الفحص (مثل نوع الجهاز، نوع المحول، زاوية الفحص، عائلة السوائل النافذة، مسافة المصدر الإشعاعي، أو جهد التشغيل).
   - أي تغيير في متغير جوهري يتطلب إعادة تأهيل الإجراء المكتوب واعتماده مجدداً من مفتش المستوى الثالث (Level III).
2. توثيق السجلات والتقارير:
   - يجب أن يتضمن تقرير الفحص المعتمد: رقم الإجراء المكتوب، ورقم الكود وتاريخ إصداره، وأرقام المعايرة التسلسلية للأجهزة، وسماكة القطعة ومادتها، ورسم تخطيطي يوضح موقع العيوب بالنسبة لنقطة الصفر المرجعية (Datum Point).`,
			contentEn: `INSCO procedural guidelines:
1. Essential Variables: Procedures must identify essential variables (probe frequency, angle, penetrant family, source focal distance). Any change in an essential variable mandates procedure requalification by a Level III.
2. Reporting Traceability: Reports must log procedure revision, code edition, equipment serials, calibration expiry, part thickness, and exact flaw coordinate sketches relative to reference datums.`,
			keyPointsAr: ["اعتماد إجراء التفتيش المكتوب من قبل المستوى الثالث (Level III) هو شرط قانوني في جميع مشاريع إنسكو.", "التقارير الهندسية غير مكتملة البيانات تفقد قيمتها القانونية في نزاعات التحكيم والتأمين."],
			keyPointsEn: ["Level III written approval of inspection procedures is a statutory contractual requirement.", "Incomplete inspection reports are legally void in industrial arbitration and insurance claims."],
			experimentId: "exp-qaqc-itp-lab",
			experimentFocus: "itp_gates"
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: مستقبل NDT والتحول الرقمي",
			chapterTitleEn: "Chapter 7: Future of NDT & Digital Transformation",
			pageTitleAr: "التوأم الرقمي، التصوير الرقمي، والذكاء الاصطناعي في تفسير الإشارات",
			pageTitleEn: "Digital Twins, Computed Radiography & AI Flaw Recognition",
			learningObjectivesAr: [
				"شرح دور التحول الرقمي (التوائم الرقمية، CR/DR، والذكاء الاصطناعي) في دعم موثوقية الفحص.",
				"تقييم مزايا وتحديات الأتمتة وتحليل البيانات الآلي مقارنة بالتحقق البشري المؤهل.",
				"بيان متطلبات حوكمة البيانات والأرشفة الرقمية في منصات التفتيش الحديثة."
			],
			learningObjectivesEn: [
				"Explain how digital twins, CR/DR, and machine learning augment modern inspection workflows.",
				"Evaluate benefits and validation limits of automated flaw detection alongside human review.",
				"Recognize data-integrity, traceability, and archival governance requirements for digital NDT."
			],
			contentAr: `يشهد قطاع التقييم غير الإتلافي ثورة تقنية متسارعة (NDT 4.0):
1. التصوير الإشعاعي الرقمي (Digital & Computed Radiography - DR / CR):
   - الاستغناء التام عن الأفلام الحساسة والمواد الكيميائية في التحميض؛ واستخدام لواقط رقمية مسطحة (Flat Panel Detectors - DDA) تنقل الصورة الإشعاعية بجودة فائقة في ثوانٍ معدودة.
2. مصفوفات الموجات الطورية المتقدمة (Full Matrix Capture - FMC / TFM):
   - تسجيل إشارات جميع عناصر المصفوفة بشكل مستقل وتجميعها حاسوبياً بتقنية تركيز المصفوفة الإجمالي (TFM) لرسم صور ثلاثية الأبعاد بدقة واقعية تفوق أي مسح تقليدي.
3. الذكاء الاصطناعي وتحليل الإشارات (AI-Assisted Defect Sizing):
   - خوارزميات رؤية حاسوبية مدربة على ملايين الصور الإشعاعية وإشارات A-Scan لمساعدة المفتش على اكتشاف الشروخ الدقيقة وتصنيفها فورياً وتقليل الخطأ البشري.
4. التوأم الرقمي (Digital Twin):
   - ربط بيانات الفحص الحقيقية بنموذج ثلاثي الأبعاد للمنشأة لمتابعة معدلات التآكل وتوقع مواعيد الصيانة التنبؤية بدقة متناهية.`,
			contentEn: `The NDT 4.0 technological evolution:
1. Computed & Digital Radiography (CR / DR): Replaces wet chemicals with digital flat panel detectors (DDA), rendering real-time high-contrast radiographs in seconds.
2. Full Matrix Capture / Total Focusing Method (FMC / TFM): Captures all element signals independently to synthesize ultra-high resolution 3D volumetric images.
3. AI-Assisted Defect Recognition: Machine learning algorithms cross-check millions of A-Scans and radiographs to automate crack detection and eliminate human fatigue error.
4. Digital Twins: Integrates live field NDT data directly into 3D CAD facility models to project asset degradation predictive models.`,
			keyPointsAr: ["التقنيات الرقمية تقلل زمن الفحص بمقدار 70% وتوفر أرشيفاً إلكترونياً آمناً لا يتلف بمرور السنين.", "الذكاء الاصطناعي أداة مساعدة للمفتش لرفع الدقة، ولكن المسؤولية القانونية تظل على عاتق المفتش البشري المعتمد."],
			keyPointsEn: ["Digital NDT shortens turnaround by ~70% and enables cloud archiving.", "AI empowers inspectors with instant assist analytics, while legal liability remains with certified human Level II/III inspectors."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار الفهم والتقييم الذاتي",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فلسفة NDT والمعايير العالمية",
			pageTitleEn: "NDT Philosophy & Global Standards Review Exam",
			learningObjectivesAr: [
				"تقييم استيعاب فلسفة NDT، مصفوفة اختيار الطرق، منظومات التأهيل، والأكواد الدولية.",
				"تحليل حالات مهنية تجمع بين معايير القبول وأساسيات ميكانيكا الكسر وأخلاقيات التفتيش.",
				"تحديد المسار التخصصي الأنسب للدراسة المتقدمة وفق أهداف المتدرب."
			],
			learningObjectivesEn: [
				"Assess mastery of NDT tiers, method selection, qualification schemes, and code hierarchy.",
				"Analyze integrated engineering scenarios spanning FFS, standards, and inspection ethics.",
				"Identify priority tracks for deeper method-specific study."
			],
			contentAr: `الخلاصة الهندسية المركّزة لفلسفة التقييم غير الإتلافي ومنظومات المعايير الدولية:
1. مصفوفة المقارنة والتفريق المعياري:
   - التدرج الهندسي: NDT (رصد الإشارة) ← NDI (حكم قبول/رفض وفق الكود) ← NDE / FFS (التقييم الحجمي وميكانيكا الكسر وفق API 579).
   - منظومات التأهيل: SNT-TC-1A (شهادة صاحب العمل عبر الممارسة المكتوبة Written Practice) مقابل ISO 9712 (شهادة مركزية مستقلة قابلة للنقل تجدد كل 5 سنوات).
   - الكود الحاكم: ASME Sec V يشرح كيفية الفحص والمعايرة، بينما ASME VIII / B31.3 / API 1104 / AWS D1.1 يحدد حدود القبول.
2. مثال حسابي محلول لميكانيكا الكسر (LEFM):
   - شرخ سطحي عمقه a = 6 mm (معامل شكل Y = 1.12) تحت إجهاد شد اسمي σ = 180 MPa في صلب متانته الحرجة K_IC = 45 MPa·√m:
     K_I = 1.12 × 180 × sqrt(π × 0.006) = 201.6 × 0.1373 = 27.68 MPa·√m < K_IC (مستقر حالياً لكن يلزمه مراقبة أو إصلاح).
3. أبرز 3 أخطاء ميدانية:
   - سماح المستوى الأول (Level I) بتوقيع تقارير القبول النهائي دون مراجعة المستوى الثاني.
   - تطبيق إجراء فحص دون مراجعة المتغيرات الجوهرية (Essential Variables) لإصدار الكود المتعاقد عليه.
   - الخلط بين طرق المسح السريع (LRUT / IRT) والقياس الدقيق للسمك أو العمق دون تحقق تكميلي.`,
			contentEn: `Engineering Capstone Synthesis for NDT Scope, Philosophy & Standards:
1. Standards, Roles & Tiers Comparison Matrix:
   - Progression: NDT (signal acquisition) -> NDI (code pass/fail ruling) -> NDE/FFS (3D flaw sizing + API 579 fracture mechanics).
   - Qualification: ASNT SNT-TC-1A (employer-based Written Practice, non-portable) vs ISO 9712 (independent 3rd-party portable certification, 5-year renewal).
   - Code Separation: ASME Sec V governs HOW to test; Sec VIII / B31.3 / API 1104 / AWS D1.1 govern ACCEPTANCE criteria.
2. Worked Numerical Calculation (LEFM Stress Intensity K_I):
   - Given surface crack depth a = 6 mm (0.006 m), shape factor Y = 1.12, tensile stress sigma = 180 MPa, critical K_IC = 45 MPa*sqrt(m):
     K_I = 1.12 * 180 * sqrt(pi * 0.006) = 27.68 MPa*sqrt(m) < 45 MPa*sqrt(m) (stable; triggers FFS/monitoring plan).
3. Top 3 Field Pitfalls:
   - Allowing Level I technicians to sign final NDI pass/fail acceptance dispositions.
   - Using outdated code editions or altering essential procedure variables without Level III approval.
   - Relying on LRUT or IRT screening signatures without local UT/PAUT verification.`,
			keyPointsAr: ["مراجعة ما قبل الامتحان: تذكّر دائماً أن الانقطاع (Discontinuity) يصبح عيباً (Defect) فقط عند تجاوزه حدود الكود المعمول به.", "أداة الاختيار الهندسي تبدأ بسؤال: هل العيب سطحي أم داخلي؟ مسطّح أم حجمي؟ والمادة مغناطيسية أم لا؟"],
			keyPointsEn: ["Exam foundation: a discontinuity becomes a rejectable defect only when it violates the governing construction code.", "Always verify code edition, Level II sign-off authority, and complementary NDT method pairing."],
			quizQuestion: {
				questionAr: "ما هو الفارق الأساسي بين منظومة تأهيل المفتشين ASNT SNT-TC-1A ومنظومة ISO 9712 الدولية؟",
				questionEn: "What is the governing distinction between ASNT SNT-TC-1A and ISO 9712 qualification frameworks?",
				optionsAr: [
					"منظومة SNT-TC-1A تعتمد على الشركة وصاحب العمل (Employer-based)، بينما ISO 9712 تعتمد على جهة وطنية مركزية مستقلة (Central certification)",
					"منظومة SNT-TC-1A مخصصة للفضاء فقط بينما ISO 9712 مخصصة للأخشاب",
					"منظومة ISO 9712 لا تتطلب أي امتحانات",
					"لا يوجد أي فرق وهما شهادة واحدة صادرة من نفس الجهة"
				],
				optionsEn: [
					"SNT-TC-1A is employer-based under a company Written Practice, while ISO 9712 is an independent central certification",
					"SNT-TC-1A is for aerospace only while ISO 9712 is for wood products",
					"ISO 9712 requires no examinations",
					"There is no distinction, both are identical documents"
				],
				correctIndex: 0,
				explanationAr: "في منظومة ASNT SNT-TC-1A، تضع الشركة ممارستها المكتوبة ويمنح صاحب العمل الشهادة لموظفيه وتنتهي بمغادرتهم للشركة، بينما في ISO 9712 تمنح الشهادة من هيئة وطنية مركزية مستقلة وتبقى سارية المفعول مع المفتش أينما عمل.",
				explanationEn: "Under SNT-TC-1A, the employer administers qualification via an internal Written Practice; ISO 9712 is centrally certified by an independent accredited body and remains portable with the individual."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-paut-tofd.ts
var book_paut_tofd_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$4 });
var textbook$4 = {
	id: "book-paut-tofd",
	discipline: "PAUT_TOFD",
	colorTheme: {
		primary: "text-cyan-400",
		gradient: "from-[#051c38] via-[#092d59] to-[#031326]",
		border: "border-cyan-500/40",
		badgeBg: "bg-cyan-500/20",
		badgeText: "text-cyan-300",
		accent: "border-cyan-400"
	},
	titleAr: "المرجع الأكاديمي في تقنيات الموجات الصوتية المتقدمة (PAUT & TOFD)",
	titleEn: "Academic Textbook of Advanced Ultrasonic Testing (PAUT & TOFD)",
	subtitleAr: "المصفوفات الطورية، قوانين البؤرة وتأخيرات الإطلاق، حيود قمة الشق، وتقدير الارتفاع الشاقولي",
	subtitleEn: "Phased Array Architecture, Focal Delay Laws, Tip Diffraction, & Sizing Algorithms",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 12,
	applicableStandards: [
		"ASME Sec V Art 4",
		"ASME Code Case 2235",
		"ISO 13588",
		"ISO 10863",
		"API 1104 App A"
	],
	coverSummaryAr: "مرجع هندسي شامل لتصميم محولات المصفوفة الطورية، توليد قوانين البؤرة، المسح القطاعي S-Scan والخطي E-Scan، أسس حيود وقت الطيران TOFD، انقلاب الطور الفيزيائي، وتقدير الارتفاع الشاقولي للشروخ.",
	coverSummaryEn: "Comprehensive engineering textbook on phased array transducer design, focal law computation, S-Scan/E-Scan imaging, TOFD tip diffraction physics, phase inversion analysis, and ECA sizing.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: بنية محولات المصفوفة الطورية",
			chapterTitleEn: "Chapter 1: Phased Array Transducer Architecture",
			pageTitleAr: "المصفوفات البيزوكهربائية متعددة العناصر والتداخل البناء",
			pageTitleEn: "Multi-Element Piezoelectric Arrays & Constructive Interference",
			learningObjectivesAr: [
				"شرح بنية محول المصفوفة الطورية (عدد العناصر، الخطوة Pitch، والفتحة الفعالة Aperture).",
				"تفسير مبدأ التداخل البنّاء والهدّام لتوليد موجهة صوتية قابلة للتوجيه والتركيز إلكترونياً.",
				"ربط مواصفات المحول بدقة التباين المكاني وتقليل الفصوص الجانبية (Grating Lobes)."
			],
			learningObjectivesEn: [
				"Describe phased array transducer architecture (elements, pitch, element width, and active aperture).",
				"Explain constructive and destructive interference enabling electronic beam steering and focusing.",
				"Relate array pitch and frequency to lateral resolution and grating-lobe suppression."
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
			keyPointsAr: ["شرط تجنب فصوص التعرج (Grating Lobes) هو أن تكون الخطوة p أقل من أو تساوي نصف الطول الموجي λ/2.", "تتولد الحزمة الموجية الموجهة بواسطة التداخل البنّاء للموجات الكروية الفردية الناتجة عن كل عنصر."],
			keyPointsEn: ["Grating lobes are suppressed when element pitch p <= lambda / 2.", "Synthesized directional beams result from constructive interference of individual element wavelets."]
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: قوانين البؤرة وتأخيرات الطور",
			chapterTitleEn: "Chapter 2: Focal Laws & Delay Timing Synthesis",
			pageTitleAr: "الحسابات الرياضية لتوجيه وتركيز الحزمة الصوتية",
			pageTitleEn: "Mathematical Modeling of Beam Steering & Electronic Focusing",
			learningObjectivesAr: [
				"فهم مبدأ قوانين البؤرة (Focal Laws) وحساب فروق التأخير الزمني بين العناصر لتوجيه الحزمة.",
				"مقارنة أثر التركيز الإلكتروني على عمق البؤرة وعرض الحزمة مقارنة بالمجسات التقليدية.",
				"تحديد أسباب تحديث قوانين البؤرة عند تغيير زاوية الإسفين أو سمك القطعة أو سرعة الصوت."
			],
			learningObjectivesEn: [
				"Explain focal-law synthesis and inter-element time-delay scheduling for beam steering.",
				"Compare electronic focusing depth and beam width against conventional single-element probes.",
				"Identify when focal laws must be recalculated for wedge, thickness, or velocity changes."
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
				latex: "\\Delta t_n = \\frac{x_n \\cdot \\sin(\\theta)}{c} + \\frac{x_n^2 \\cdot \\cos^2(\\theta)}{2 \\cdot c \\cdot F}",
				descriptionAr: "معادلة حساب تأخيرات الطور لقوانين البؤرة (Focal Law Delays) لتوجيه وتركيز حزمة PAUT",
				descriptionEn: "Phased Array focal law delay equation for combined beam steering and focusing"
			},
			experimentId: "exp-paut-beam-steering",
			experimentFocus: "focal_laws"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: أنماط المسح التصويري المتقدم",
			chapterTitleEn: "Chapter 3: Advanced Volumetric Imaging Scans",
			pageTitleAr: "المسح القطاعي (S-Scan) والمسح الخطي (E-Scan) والإسقاطات المكانية",
			pageTitleEn: "Sectorial S-Scan, Electronic Linear E-Scan, & C-Scan Mapping",
			learningObjectivesAr: [
				"التمييز بين عروض المسح الحجمي المتقدمة (S-Scan وE-Scan وB-Scan وC-Scan وD-Scan).",
				"تحديد متى يُفضَّل المسح القطاعي (Sectorial) على المسح الخطي الإلكتروني في فحص اللحام.",
				"ربط الإشارة داخل العرض ثنائي الأبعاد بالارتفاع والطول والعمق الفعلي داخل الوصلة."
			],
			learningObjectivesEn: [
				"Differentiate volumetric imaging views: S-Scan, E-Scan, B-Scan, C-Scan, and D-Scan.",
				"Select sectorial vs. electronic linear scanning appropriately for weld bevel geometry.",
				"Correlate 2D/3D encoded indications to true flaw length, depth, and through-wall position."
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
			keyPointsAr: ["المسح القطاعي S-Scan يغطي زوايا من 40° إلى 70° من موقع ثابت مما يضمن تعامداً مثالياً مع شطبات اللحام.", "استخدام المشفر الحركي (Encoder) إلزامي في كودات ASME لاعتماد المسح كفحص نصف آلي معتمد وقابل للأرشفة."],
			keyPointsEn: ["S-Scan sweeps 40° to 70° from a single probe position for optimal sidewall fusion detection.", "Optical encoders are mandatory under ASME codes for semi-automated inspection repeatability."],
			experimentId: "exp-paut-beam-steering",
			experimentFocus: "fmc_tfm"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: أسس تقنية حيود وقت الطيران (TOFD)",
			chapterTitleEn: "Chapter 4: Time of Flight Diffraction (TOFD) Foundations",
			pageTitleAr: "حيود قمة الشق وظاهرة انعكاس الطور الفيزيائي",
			pageTitleEn: "Crack Tip Diffraction Phenomena & Phase Inversion Physics",
			learningObjectivesAr: [
				"تفسير ظاهرة حيود الموجة عند طرفَي الشرخ (Crack Tip Diffraction) كأساس لتقنية TOFD.",
				"التمييز بين الموجة الجانبية (Lateral Wave) وإشارتي الطرف العلوي والسفلي والانعكاس الخلفي.",
				"تطبيق مبدأ انقلاب الطور (Phase Inversion) لتحديد ما إذا كانت الإشارة من طرف علوي أم سفلي."
			],
			learningObjectivesEn: [
				"Explain crack-tip diffraction physics forming the basis of TOFD flaw detection.",
				"Identify lateral wave, upper/lower tip diffractions, and back-wall echo on TOFD D-scans.",
				"Use phase inversion to distinguish upper-tip from lower-tip flaw boundaries."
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
				latex: "d = \\frac{1}{2} \\sqrt{c^2 \\cdot t^2 - 4 \\cdot s^2}",
				descriptionAr: "معادلة TOFD لحساب عمق الشق (d) من زمن الوصول (t) ونصف المسافة بين المجسين (s)",
				descriptionEn: "TOFD depth sizing equation based on transit time t and half-PCS spacing s"
			},
			experimentId: "exp-tofd-diffraction-lab",
			experimentFocus: "tofd_sizing"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: تقدير مقاسات الشروخ بدقة ميكرونية",
			chapterTitleEn: "Chapter 5: Flaw Height Sizing & Dead Zone Mitigation",
			pageTitleAr: "حساب الارتفاع الشاقولي ومعالجة المناطق الميتة في TOFD",
			pageTitleEn: "Through-Wall Height Sizing & Near-Surface Dead Zone Analysis",
			learningObjectivesAr: [
				"حساب عمق وارتفاع العيب بدقة عبر هندسة المسار (PCS) وزمن الطيران في TOFD.",
				"تحديد منطقتي العمى السطحي والقاعي (Lateral/Backwall Dead Zones) وكيفية تقليل أثرهما.",
				"تبرير الدمج بين TOFD وPAUT لتغطية كامل حجم اللحام بما في ذلك المناطق القريبة من السطح."
			],
			learningObjectivesEn: [
				"Calculate flaw depth and through-wall height from measured TOFD flight times and PCS.",
				"Quantify lateral-wave and back-wall dead zones and select mitigation strategies.",
				"Justify combining TOFD with PAUT/pulse-echo to cover near-surface blind zones."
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
			keyPointsAr: ["دقة قياس الارتفاع الشاقولي في تقنية TOFD تصل إلى ±0.3 ملم وهي غير مرتبطة بسعة أو سعة صدى العيب.", "الدمج بين PAUT و TOFD في مسار فحص واحد يوفر أعلى درجات الموثوقية الهندسية لاكتشاف وتوصيف العيوب."],
			keyPointsEn: ["Vertical sizing accuracy in TOFD reaches +/- 0.3 mm, completely amplitude-independent.", "Hybrid PAUT + TOFD deployment ensures 100% volumetric weld coverage with zero blind zones."],
			experimentId: "exp-tofd-diffraction-lab",
			experimentFocus: "tofd_deadzone"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: معايرة وتأهيل أنظمة PAUT",
			chapterTitleEn: "Chapter 6: Calibration & Qualification Protocols",
			pageTitleAr: "تصحيح زمن الإسفين وسرعة الصوت ومخططات الحساسية TCG",
			pageTitleEn: "Velocity, Wedge Delay, & Time Corrected Gain (TCG) Calibration",
			learningObjectivesAr: [
				"تنفيذ خطوات المعايرة الكاملة لأنظمة PAUT (سرعة الصوت، تأخير الإسفين، والحساسية TCG).",
				"تقييم دقة المعايرة عبر التحقق من خطية الاستجابة وعرض الثقب المرجعي في جميع الزوايا.",
				"توثيق ملف خطة المسح (Scan Plan) ومتطلبات المشفر (Encoder) قبل بدء الفحص الموقعي."
			],
			learningObjectivesEn: [
				"Execute complete PAUT calibration: velocity, wedge delay, sensitivity, and TCG across all angles.",
				"Verify angle-by-angle amplitude uniformity against reference reflectors prior to scanning.",
				"Validate scan plans and encoder step calibration to ensure traceable coverage."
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
			keyPointsAr: ["معايرة TCG تضمن تكافؤ استجابة العيوب المتماثلة في الحجم بغض النظر عن عمق وجودها داخل المادة.", "تطابق كتلة المعايرة في المعالجة الحرارية والمعدنية مع المعدة المفحوصة شرط جوهري لمنع أخطاء السرعة والتوهين."],
			keyPointsEn: ["TCG calibration normalizes amplitude response for identical flaws regardless of through-wall depth.", "Calibration blocks must match production components acoustically and metallurgically."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: معايير قبول فحوصات PAUT و TOFD",
			chapterTitleEn: "Chapter 7: Acceptance Standards & Code Clauses",
			pageTitleAr: "اشتراطات كود ASME Section VIII و ASME B31.3 لاعتماد الفحص المتقدم",
			pageTitleEn: "ASME Section VIII Div 1 & 2 Appendix 12 / Code Case 2235 Criteria",
			learningObjectivesAr: [
				"فهم بنود القبول لتقنيات الفحص فوق الصوتي المرمّز بدلاً من RT (ASME Sec VIII Appendix 12 / Code Case 2235).",
				"التمييز بين التقييم المعتمد على الطول والارتفاع الهندسي مقابل التقييم المعتمد على السعة فقط.",
				"التحقق من متطلبات تأهيل الإجراء والمفتشين في أحدث إصدار من الكود المنطبق."
			],
			learningObjectivesEn: [
				"Apply fracture-mechanics-based acceptance concepts under ASME Sec VIII App. 12 / Code Case 2235.",
				"Contrast height/length sizing acceptance against amplitude-only workmanship criteria.",
				"Verify procedure demonstration and operator qualification rules in current code editions."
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
			keyPointsAr: ["تعتمد كودات ASME الحديثة على معايير ميكانيكا الكسر لتقييم الارتفاع الشاقولي بدلاً من مجرد الطول السطحي.", "حفظ ملفات البيانات الصوتية الرقمية الخام إلزامي قانونياً لمدة لا تقل عن 5 إلى 10 سنوات بعد الفحص."],
			keyPointsEn: ["Modern ASME codes utilize fracture mechanics flaw height thresholds over pure length metrics.", "Raw digital acoustic RF records must be retained in audit-ready state throughout facility lifecycle."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار التحقق والتقييم المعياري",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في تقنيات PAUT و TOFD المتقدمة",
			pageTitleEn: "PAUT & TOFD Advanced Review Exam",
			learningObjectivesAr: [
				"تقييم فهم بنية مصفوفات PAUT، قوانين البؤرة، حيود TOFD، وحساب ارتفاع الشروخ.",
				"حل مسائل قصيرة على تقدير العمق والمناطق الميتة وتكامل PAUT وTOFD.",
				"تحديد المهارات التحليلية المطلوب تعزيزها قبل اختبارات التأهيل المتقدمة."
			],
			learningObjectivesEn: [
				"Assess mastery of array design, focal laws, TOFD diffraction, and through-wall sizing.",
				"Solve practical sizing and dead-zone problems across realistic weld geometries.",
				"Pinpoint analytical skills needing further practice before Level II/III exams."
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
			keyPointsAr: ["مراجعة ما قبل الامتحان: انقلاب الطور 180° يفصل القمة العلوية للشرخ (-) عن القاع السفلي (+) والموجة الجانبية (+).", "فحص حافة درز اللحام بـ PAUT مع الارتفاع الشاقولي بـ TOFD يحقق 100% تغطية بموجب Code Case 2235."],
			keyPointsEn: ["Exam anchor: 180-deg phase inversion separates the upper tip (-) from the lateral wave (+) and lower tip (+).", "Pair PAUT for dead-zone/fusion coverage with TOFD for fracture-mechanics height sizing per ASME CC 2235."],
			quizQuestion: {
				questionAr: "في فحص TOFD لوصلات اللحام، ما هي الخاصية الفريدة التي تميز إشارة حيود القمة العلوية للشرخ (Upper Tip) عن الموجة الجانبية؟",
				questionEn: "In TOFD weld examination, what unique physical property distinguishes the upper flaw tip diffraction signal from the lateral wave?",
				optionsAr: [
					"انقلاب الطور الفيزيائي بمقدار 180 درجة (Phase Inversion)",
					"أن ترددها يتضاعف إلى 100 ميجاهرتز",
					"أنها تصل دائماً قبل الموجة الجانبية السطحية",
					"أن سعتها تفوق سعة صدى الجدار الخلفي بعشرة أضعاف"
				],
				optionsEn: [
					"Physical 180-degree phase inversion (negative phase signature)",
					"Frequency automatically doubles to 100 MHz",
					"It always arrives earlier than the lateral wave",
					"Its amplitude exceeds the backwall echo by 10x"
				],
				correctIndex: 0,
				explanationAr: "تتميز إشارة حيود القمة العلوية بانقلاب طوري مقداره 180 درجة (طور سالب معاكس لطور الموجة الجانبية الموجب)، وهو الدليل الفيزيائي القاطع الذي يعتمده المفتش للتأكد من وجود قمة شرخ حقيقية وتحديد موضعها بدقة.",
				explanationEn: "The upper tip diffracted signal undergoes an intrinsic 180-degree phase inversion (opposite polarity to the lateral wave), providing unequivocal physical verification of an upper crack edge."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-welding-codes.ts
var book_welding_codes_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$3 });
var textbook$3 = {
	id: "book-welding-codes",
	discipline: "WELDING_CODES",
	colorTheme: {
		primary: "text-orange-400",
		gradient: "from-[#331408] via-[#54210d] to-[#240c04]",
		border: "border-orange-500/40",
		badgeBg: "bg-orange-500/20",
		badgeText: "text-orange-300",
		accent: "border-orange-400"
	},
	titleAr: "المرجع الأكاديمي في تفتيش اللحام ومعايير القبول الهندسية (Welding Quality & Codes)",
	titleEn: "Academic Textbook of Welding Quality & International Acceptance Codes",
	subtitleAr: "عمليات اللحام، عيوب الصهر والتشكيل، ومعايير القبول والرفض وفق ASME Sec VIII و ASME B31.3 و AWS D1.1",
	subtitleEn: "Fusion Welding Processes, Defect Morphologies, & Code Acceptance under ASME & AWS",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 10,
	applicableStandards: [
		"ASME Sec VIII Div 1 UW-51",
		"ASME B31.3 Table 341.3.2",
		"AWS D1.1 Clause 6",
		"ASME Sec IX",
		"API 579-1/ASME FFS-1"
	],
	coverSummaryAr: "دراسة متعمقة لعمليات اللحام الصهري SMAW و GTAW و GMAW و SAW، تصنيف العيوب المستوية الحادة والحجمية، معايير الرفض والقبول في أوعية الضغط وشبكات الأنابيب والمنشآت الإنشائية، وإدارة وثائق WPS/PQR وتقارير NCR.",
	coverSummaryEn: "Comprehensive engineering coverage of fusion welding, defect mechanics, code acceptance thresholds under ASME Section VIII, B31.3, and AWS D1.1, WPS/PQR qualification, and NCR governance.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: عمليات اللحام بالقوس الكهربائي",
			chapterTitleEn: "Chapter 1: Arc Welding Processes & Mechanics",
			pageTitleAr: "ميكانيكا الصهر والغازات الحامية في عمليات SMAW و GTAW و GMAW و SAW",
			pageTitleEn: "Fusion Metallurgy & Shielding Mechanisms (SMAW, GTAW, GMAW, SAW)",
			learningObjectivesAr: [
				"المقارنة بين عمليات اللحام بالقوس الكهربائي الرئيسية (SMAW, GTAW, GMAW, SAW) من حيث الحماية والإنتاجية.",
				"شرح أثر مدخلات الحرارة (Heat Input) وغاز الحماية على جودة المعدن المنصهر وHAZ.",
				"ربط كل عملية لحام بأنواع العيوب الأكثر شيوعاً المرتبطة بها."
			],
			learningObjectivesEn: [
				"Compare SMAW, GTAW, GMAW, and SAW by shielding mechanism, deposition rate, and typical uses.",
				"Explain how heat input and shielding gas govern weld-pool stability and HAZ properties.",
				"Associate characteristic discontinuity risks with each arc welding process."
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
			keyPointsAr: ["شوائب التنجستن تقتصر حصرياً على عملية لحام GTAW وتظهر في أفلام الأشعة كنقاط بيضاء شديدة البياض لكثافة التنجستن العالية.", "اللحام بطريقة GMAW بنمط الدائرة القصيرة يتطلب حرصاً فائقاً لتفادي نقص الانصهار الجانبي البارد (Cold Lap)."],
			keyPointsEn: ["Tungsten inclusions are exclusive to GTAW, appearing as bright white spots on radiographs due to high atomic density.", "Short-circuit GMAW requires meticulous heat-input control to eliminate cold lap lack of fusion."]
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: مورفولوجيا وتصنيف عيوب اللحام",
			chapterTitleEn: "Chapter 2: Welding Discontinuity Classification",
			pageTitleAr: "العيوب المستوية الحادة مقابل العيوب الحجمية المستديرة",
			pageTitleEn: "Planar Sharp Flaws vs Volumetric Rounded Discontinuities",
			learningObjectivesAr: [
				"تصنيف عيوب اللحام إلى مستوية حادة (شروخ، عدم انصهار، نقص تغلغل) وحجمية مدورة (مسامية، خبث).",
				"توضيح لماذا تتعامل الكودات بصرامة أكبر مع العيوب المستوية مقارنة بالعيوب المدورة.",
				"ربط موقع العيب واتجاهه بأفضل طريقة NDT للكشف وتحديد المقاسات."
			],
			learningObjectivesEn: [
				"Classify welding discontinuities into sharp planar flaws vs. rounded volumetric flaws.",
				"Explain why codes impose stricter acceptance limits on planar discontinuities.",
				"Map flaw morphology and orientation to optimal inspection methods."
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
			keyPointsAr: ["العيوب المستوية الحادة ترفض بشكل قاطع في كافة الكودات الهندسية نظراً لقدرتها على بدء الانهيار الانكساري الهش.", "العيوب الحجمية المستديرة كالخبث والمسامية تخضع لمعايير قبول وتسامح محددة تعتمد على سماكة جدار الوصلة."],
			keyPointsEn: ["Sharp planar flaws are uniformly rejected under all codes due to brittle fracture initiation propensity.", "Rounded volumetric flaws are evaluated against allowable dimensional limits proportional to weld thickness."]
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: معايير قبول أوعية الضغط ASME Section VIII",
			chapterTitleEn: "Chapter 3: ASME Section VIII Div 1 Acceptance Criteria",
			pageTitleAr: "اشتراطات الفحص الإشعاعي والموجي وفق الفقرات UW-51 و UW-52",
			pageTitleEn: "Full Radiography (UW-51) vs Spot Radiography (UW-52) Mandates",
			learningObjectivesAr: [
				"المقارنة بين متطلبات التصوير الإشعاعي الكامل (UW-51) والعيني (UW-52) في ASME Section VIII Div 1.",
				"تطبيق حدود القبول الخاصة بالشوائب المستطيلة والمدورة تبعاً لسماكة الوصلة.",
				"توضيح قواعد إعادة الفحص الإضافي (Progressive Tracing) عند فشل وصلة ضمن الفحص العيني."
			],
			learningObjectivesEn: [
				"Compare full radiography (UW-51) and spot radiography (UW-52) mandates in ASME Sec VIII Div 1.",
				"Apply elongated-slag and rounded-indication limits relative to weld thickness.",
				"Explain progressive re-examination rules when a spot radiograph fails acceptance."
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
				latex: "L_{max} = \\min\\left(19\\text{ mm}, \\max\\left(6\\text{ mm}, \\frac{t}{3}\\right)\\right)",
				descriptionAr: "معادلة حساب الحد الأقصى المسموح لخَبث اللحام المتطاول وفق كود ASME Sec VIII UW-51",
				descriptionEn: "ASME Sec VIII UW-51 formula for maximum allowable elongated slag inclusion length"
			},
			keyPointsAr: ["طبقاً لـ UW-51، يُمنع منعاً باتاً قبول أي نقص انصهار أو نقص اختراق في اللحام المفحوص بالأشعة الكاملة.", "الحد الأقصى للخبث المتطاول في الألواح التي تقل سماكتها عن 19 ملم هو 6 ملم فقط."],
			keyPointsEn: ["UW-51 completely prohibits lack of fusion and incomplete penetration under full radiography.", "Maximum allowable slag length for plate thickness <= 19 mm is strictly 6 mm."],
			experimentId: "exp-welding-flaw-evaluator",
			experimentFocus: "asme_viii"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: معايير قبول شبكات الأنابيب ASME B31.3",
			chapterTitleEn: "Chapter 4: Process Piping ASME B31.3 Criteria",
			pageTitleAr: "تصنيف خدمات الموائع: الخدمة العادية مقابل الدورية الشديدة والموائع السامة",
			pageTitleEn: "Normal Fluid Service vs Severe Cyclic Conditions & Category M Fluid",
			learningObjectivesAr: [
				"التمييز بين فئات الخدمة في ASME B31.3 (Normal وSevere Cyclic وCategory M).",
				"مقارنة حدود القبول البصرية والإشعاعية والحد الأدنى لنسبة الفحص بين الفئات الثلاث.",
				"التحقق من تطابق فئة الخدمة المعلنة في تصميم المشروع مع خطة التفتيش المعتمدة."
			],
			learningObjectivesEn: [
				"Distinguish Normal, Severe Cyclic, and Category M fluid services under ASME B31.3.",
				"Compare visual/radiographic acceptance limits and examination coverage across service classes.",
				"Verify project design service classification aligns with inspection planning."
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
			experimentId: "exp-welding-flaw-evaluator",
			experimentFocus: "b31_3"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: كود اللحام الإنشائي الأمريكي AWS D1.1",
			chapterTitleEn: "Chapter 5: AWS D1.1 Structural Welding Standards",
			pageTitleAr: "معايير الوصلات الإنشائية المحملة استاتيكياً مقابل المحملة ديناميكياً",
			pageTitleEn: "Statically Loaded vs Cyclically Loaded Nontubular Connections",
			learningObjectivesAr: [
				"التمييز بين الوصلات المحملة استاتيكياً والوصلات المحملة دورياً في AWS D1.1.",
				"تفسير جداول القبول للمسامية، الحز، والعيوب الداخلية في الوصلات غير الأنبوبية.",
				"فهم مبدأ عامل التقييم (dB Rating) في فحص UT وفق AWS D1.1."
			],
			learningObjectivesEn: [
				"Distinguish statically loaded vs. cyclically loaded nontubular connections in AWS D1.1.",
				"Apply acceptance thresholds for undercut, porosity, and internal discontinuities.",
				"Explain the AWS D1.1 ultrasonic attenuation/dB rating classification method."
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
			keyPointsAr: ["يفرض كود AWS D1.1 حدوداً صارمة جداً على عمق التقويض (Undercut) في المنشآت المعرضة لأحمال دورية ديناميكية لمنع شروخ التعب.", "الاندماج الكامل (Complete Fusion) بين باصات اللحام والمعدن الأساسي شرط ملزم في كافة الوصلات الإنشائية."],
			keyPointsEn: ["AWS D1.1 restricts undercut depth to 0.25 mm in cyclically loaded tensile joints to arrest fatigue propagation.", "Complete fusion across all weld runs and parent bevels is mandatory without exception."],
			experimentId: "exp-welding-flaw-evaluator",
			experimentFocus: "aws_d1_1"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: مواصفات وتأهيل إجراءات اللحام",
			chapterTitleEn: "Chapter 6: WPS, PQR, & Welder Performance (WPQ)",
			pageTitleAr: "مواصفة إجراء اللحام (WPS) وسجل التأهيل (PQR) والمتغيرات الجوهرية",
			pageTitleEn: "Essential vs Non-Essential Variables, PQR Mechanical Testing, & WPQ",
			learningObjectivesAr: [
				"شرح العلاقة القانونية والهندسية بين WPS وPQR وWPQ في منظومة تأهيل اللحام (ASME Sec IX).",
				"التمييز بين المتغيرات الأساسية (Essential) وغير الأساسية (Non-Essential) والتكميلية (Supplementary).",
				"تحديد الاختبارات الميكانيكية اللازمة لتأهيل سجل PQR ونطاق صلاحية اللحّام (WPQ)."
			],
			learningObjectivesEn: [
				"Explain the interplay among WPS, PQR, and WPQ under ASME Section IX.",
				"Distinguish essential, supplementary essential, and non-essential welding variables.",
				"Identify required mechanical tests for PQR qualification and WPQ continuity limits."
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
			keyPointsAr: ["وثيقة WPS تحدد النطاقات التشغيلية المسموحة للحام، بينما وثيقة PQR تسجل القيم الفعلية ونتائج الاختبارات التدميرية المعملية.", "أي تعديل في المتغيرات الجوهرية (Essential Variables) يُلزم قانونياً بإعادة تأهيل اختبار PQR جديد واعتماده."],
			keyPointsEn: ["A WPS defines allowable operational ranges, whereas a PQR documents actual values and destructive lab coupon results.", "Any deviation beyond essential variable limits legally invalidates the procedure, requiring a fresh PQR."],
			experimentId: "exp-welding-heat-wps",
			experimentFocus: "wps_pqr_scope"
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: تقارير عدم المطابقة وإصلاح اللحام",
			chapterTitleEn: "Chapter 7: Non-Conformance Reports & Weld Repairs",
			pageTitleAr: "إدارة تقارير عدم المطابقة (NCR)، هندسة الإصلاح، والتقييم للخدمة (FFS)",
			pageTitleEn: "NCR Governance, Excavation Protocols, Re-Inspection, & API 579 FFS",
			learningObjectivesAr: [
				"إدارة تقرير عدم المطابقة (NCR) منذ رصد العيب وحتى تحليل السبب الجذري وإصدار خطة الإصلاح.",
				"وصف ضوابط الحفر والإزالة والتسخين المسبق وإعادة الفحص بعد إصلاح اللحام (المحدود بعدد المحاولات).",
				"تحديد متى يمكن اللجوء إلى تقييم API 579 FFS بدلاً من الإصلاح الميكانيكي."
			],
			learningObjectivesEn: [
				"Manage Non-Conformance Reports (NCRs) from flaw identification through root-cause and closure.",
				"Specify excavation, re-weld, preheat, and re-inspection controls for weld repairs.",
				"Recognize when engineering assessment via API 579 FFS is appropriate."
			],
			contentAr: `تبدأ معالجة عدم المطابقة بتحديد الجزء المتأثر، وإيقاف انتقاله إلى المرحلة التالية، وتسجيل الدليل والمرجع التعاقدي. يحدد الإجراء المعتمد طريقة إزالة العيب، والتحقق من اكتمال الإزالة، ومتطلبات إعادة اللحام والفحص. أما قبول العيب المتبقي أو إعادة تقييمه للصلاحية للخدمة فهو قرار هندسي منفصل لا يُستنتج من نجاح الإصلاح وحده.`,
			contentEn: `Nonconformance control starts by identifying the affected item, preventing unintended progression, and recording objective evidence against the governing requirement. The approved procedure defines excavation, verification of complete removal, repair welding and re-examination. Acceptance of a remaining flaw or a Fitness-for-Service disposition is a separate engineering decision; it is not implied by successful repair alone.`,
			relatedReferences: [{
				bookId: "book-api-integrity",
				pageNumber: 5,
				labelAr: "مرجع التقييم الكمي للصلاحية للخدمة",
				labelEn: "Quantitative Fitness-for-Service reference"
			}],
			keyPointsAr: ["طريقة الفحص بعد إزالة العيب ونطاقه يحددهما إجراء الإصلاح والكود ومواصفة المالك.", "إغلاق NCR يتطلب أدلة موضوعية واعتماد الجهات المحددة في خطة الجودة، وليس نتيجة فحص منفردة فقط."],
			keyPointsEn: ["Post-excavation method and extent are set by the repair procedure, code and owner specification.", "NCR closure requires objective evidence and approvals defined in the quality plan, not a single examination result alone."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار التحقق والتقييم المعياري",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في تفتيش اللحام ومعايير القبول الهندسية",
			pageTitleEn: "Welding Quality & Codes Review Exam",
			learningObjectivesAr: [
				"تقييم الإلمام الشامل بعمليات اللحام، تصنيف العيوب، ومقارنة أكواد ASME VIII وB31.3 وAWS D1.1.",
				"تحليل حالات مراجعة WPS/PQR وقرارات القبول والرفض للوصلات الملحومة.",
				"تحديد الأكواد أو البنود التي تستلزم دراسة تطبيقية أعمق."
			],
			learningObjectivesEn: [
				"Assess mastery of welding processes, flaw classes, and ASME VIII, B31.3, and AWS D1.1 rules.",
				"Analyze WPS/PQR review scenarios and code-based disposition problems.",
				"Identify specific code clauses requiring deeper practical study."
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
			keyPointsAr: ["مراجعة ما قبل الامتحان: قارن دائماً بين تشدد ASME VIII/B31.3 Severe Cyclic ومرونة B31.3 Normal / API 1104 في نقص التغلغل الجذري.", "مراقبة المتغيرات الجوهرية للـ WPS ومطابقة الدخل الحراري تحمي الوصلة من انخفاض متانة الصدم."],
			keyPointsEn: ["Exam contrast: UW-51 & B31.3 Severe Cyclic enforce zero LOP/LOF tolerance, whereas Normal Service & API 1104 grant quantified LOP limits.", "Always verify excavation PT/MT clearance before depositing NCR weld repairs."],
			quizQuestion: {
				questionAr: "وفقاً لاشتراطات كود ASME Section VIII Div 1 UW-51 للفحص الإشعاعي الكامل، ما هو الحد الأقصى المسموح لخَبث اللحام المتطاول (Elongated Slag) في صفيحة فولاذية بسماكة 15 ملم؟",
				questionEn: "According to ASME Section VIII Div 1 UW-51 under full radiography, what is the maximum allowable individual elongated slag inclusion length in a 15 mm thick steel plate?",
				optionsAr: [
					"6.0 ملم (1/4 in)",
					"15.0 ملم (كامل السماكة)",
					"صفر (مرفوض قطعياً)",
					"50.0 ملم"
				],
				optionsEn: [
					"6.0 mm (1/4 in)",
					"15.0 mm (Equal to full thickness)",
					"Zero tolerance (Strictly rejectable)",
					"50.0 mm"
				],
				correctIndex: 0,
				explanationAr: "ينص كود ASME Section VIII UW-51 على أن الحد الأقصى المسموح للدلالة الخطية الفردية (كالخبث المتطاول) لأي سماكة تقل عن أو تساوي 19 ملم هو 6.0 ملم (1/4 in).",
				explanationEn: "Under ASME Section VIII UW-51, the maximum allowable individual elongated indication length for weld thickness t <= 19 mm (3/4 in) is strictly 6.0 mm (1/4 in)."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-ae-lt.ts
var book_ae_lt_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$2 });
var textbook$2 = {
	id: "book-ae-lt",
	discipline: "AE_LT",
	colorTheme: {
		primary: "text-purple-400",
		gradient: "from-[#1c0833] via-[#331159] to-[#120524]",
		border: "border-purple-500/40",
		badgeBg: "bg-purple-500/20",
		badgeText: "text-purple-300",
		accent: "border-purple-400"
	},
	titleAr: "المرجع الأكاديمي في فحص الانبعاث الصوتي واختبارات التسريب (AE & LT)",
	titleEn: "Academic Textbook of Acoustic Emission & Leak Testing (AE & LT)",
	subtitleAr: "أمواج الإجهاد العابرة، تأثير كايزر وفيليسيتي، تحديد مواقع المصادر TDOA، ومطياف كتلة الهيليوم",
	subtitleEn: "Transient Stress Waves, Kaiser/Felicity Ratios, TDOA Planar Location, & Helium Mass Spectrometry",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 10,
	applicableStandards: [
		"ASME Sec V Art 10 (LT)",
		"ASME Sec V Art 11 & 12 (AE)",
		"ISO 16148",
		"ASTM E1316",
		"ASTM E499"
	],
	coverSummaryAr: "دراسة هندسية متقدمة لفيزياء الانبعاث الصوتي، مراقبة اختبارات الضغط الهيدروستاتيكي، تشخيص الشروخ النشطة عبر نسبة فيليسيتي، وأنظمة كشف التسريب فائقة الدقة باستخدام غاز الهيليوم والتخلخل العالي.",
	coverSummaryEn: "Comprehensive engineering textbook on acoustic emission physics, pressure vessel hydrotest surveillance, active crack diagnosis via Felicity ratio, and high-vacuum helium mass spectrometer leak detection.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: فيزياء الانبعاث الصوتي وأمواج الإجهاد",
			chapterTitleEn: "Chapter 1: Acoustic Emission & Transient Stress Waves",
			pageTitleAr: "التحرير اللحظي للطاقة المرنة وتأثير كايزر وفيليسيتي",
			pageTitleEn: "Elastic Energy Release, Kaiser Effect, & Felicity Phenomena",
			learningObjectivesAr: [
				"شرح المبدأ الفيزيائي للانبعاث الصوتي كموجات إجهاد عابرة ناتجة عن تحرر طاقة مرنة داخل المادة.",
				"التمييز بين تأثير كايزر (Kaiser Effect) وتأثير فيليسيتي (Felicity Effect) ونسبته في تقييم الضرر.",
				"تحديد حالات الاستخدام المناسبة لـ AE لمراقبة النمو النشط للعيوب مقابل عدم حساسيته للعيوب الخاملة."
			],
			learningObjectivesEn: [
				"Explain acoustic emission as transient elastic stress waves generated by rapid energy release.",
				"Distinguish the Kaiser effect from the Felicity effect and interpret Felicity ratio.",
				"Recognize AE’s strength for active damage detection vs. inability to detect static flaws."
			],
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
			keyPointsAr: ["فحص AE هو فحص سلبي (Passive) يستمع لموجات الإجهاد الصادرة من المادة ولا يرسل أي طاقة صوتية مصطنعة.", "نسبة فيليسيتي Felicity Ratio أقل من 1.0 تدل على وجود شرخ ميكانيكي نشط ينمو ويتطلب تدخلاً هندسياً فورياً."],
			keyPointsEn: ["AE is a passive structural monitoring technology recording self-generated transient elastic waves.", "A Felicity Ratio below 1.0 diagnoses active flaw propagation and structural integrity compromise."]
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: مجسات AE ومعالم الإشارة الموجية",
			chapterTitleEn: "Chapter 2: AE Sensors & Waveform Feature Extraction",
			pageTitleAr: "المحولات الرنينية البيزوكهربائية والمعالم التحليلية لنبضة الضربات (Hits)",
			pageTitleEn: "Resonant Piezoelectric Sensors & Waveform Feature Metrics",
			learningObjectivesAr: [
				"وصف بنية مجسات AE الكهروضغطية الرنانة وواسعة النطاق ودور المضخم المسبق (Pre-amplifier).",
				"تعريف معالم الإشارة الموجية الأساسية (Hits، Counts، Amplitude، Energy، Duration، وRise Time).",
				"تمييز إشارات الشروخ الحقيقية عن ضوضاء الاحتكاك أو الارتطام الميكانيكي أثناء الفحص."
			],
			learningObjectivesEn: [
				"Describe resonant vs. wideband piezoelectric AE sensors and pre-amplifier conditioning.",
				"Define core waveform parameters: hits, counts, amplitude, energy, duration, and rise time.",
				"Filter genuine crack-growth emissions from mechanical rubbing or environmental noise."
			],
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
				latex: "A_{\\text{dB}} = 20 \\log_{10}\\left(\\frac{V_{\\text{peak}}}{1\\ \\mu\\text{V}}\\right) - \\text{Gain}_{\\text{preamp}}",
				descriptionAr: "معادلة حساب سعة إشارة الانبعاث الصوتي بالديسيبل (dB AE) المرجعية للميكروفولت",
				descriptionEn: "Acoustic Emission peak amplitude logarithmic decibel conversion referenced to 1 uV"
			},
			keyPointsAr: ["تردد 150 كيلوهرتز هو التردد القياسي لفحص أوعية الضغط والأنابيب الفولاذية لعزل الضوضاء المحيطة.", "طاقة MARSE تمثل مقياس الطاقة الحقيقي لنمو الشقوق ولا تتأثر بتغيرات العتبة مثل عدد الضربات."],
			keyPointsEn: ["150 kHz resonant sensors serve as the global benchmark to filter ambient machinery and flow noise.", "MARSE energy provides a robust physical metric of crack strain energy independent of threshold settings."]
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: انتشار الأمواج في الصفائح وجدران الأوعية",
			chapterTitleEn: "Chapter 3: Guided Wave Propagation in Plate Structures",
			pageTitleAr: "أمواج لامب الموجهة: نمط التمدد المتماثل ونمط الانثناء اللاتماثلي",
			pageTitleEn: "Lamb Wave Dispersion: Extensional (S0) vs Flexural (A0) Modes",
			learningObjectivesAr: [
				"التمييز بين أنماط موجات لامب الموجهة (المتمددة S0 والانحنائية A0) في الصفائح وجدران الأوعية.",
				"تفسير ظاهرة التشتت (Dispersion) وتغير سرعة الموجة مع حاصل التردد والسمك (f·d).",
				"توضيح أثر التوهين على حساب تباعد المجسات أثناء تغطية الأوعية والخطوط الكبيرة."
			],
			learningObjectivesEn: [
				"Distinguish extensional (S0) and flexural (A0) Lamb-wave modes in plate and shell walls.",
				"Explain wave dispersion and velocity dependence on the frequency-thickness product (f·d).",
				"Apply attenuation curves to establish sensor spacing across large vessels."
			],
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
			keyPointsAr: ["نمط S0 الأسرع يمثل جبهة الوصول الأولى المستخدمة في حساب فارق زمن الوصول لتحديد موقع العيب بدقة.", "التوهين الهندسي الأسطواني يحكم أقصى مسافة مسموحة بين مجسات المراقبة على جدران الخزانات."],
			keyPointsEn: ["The faster S0 extensional mode forms the primary arrival threshold for source location timing.", "Cylindrical spreading governs maximum sensor spacing limits on large industrial structures."]
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: خوارزميات تثليث وتحديد مواقع المصادر",
			chapterTitleEn: "Chapter 4: Planar Source Location & TDOA Triangulation",
			pageTitleAr: "حساب فارق زمن الوصول (TDOA) وتوليف مصفوفات المجسات",
			pageTitleEn: "Time Difference of Arrival (TDOA) Triangulation Algorithms",
			learningObjectivesAr: [
				"شرح مبدأ تحديد موقع المصدر ثنائي الأبعاد عبر فرق زمن الوصول (TDOA Triangulation).",
				"تنفيذ اختبار التحقق من الحساسية وسرعة الموجة باستخدام مصدر هسو-نيلسن (Pencil Lead Break).",
				"تحديد أسباب أخطاء التوطين مثل انعكاس الحواف أو عدم تجانس سرعة الانتشار."
			],
			learningObjectivesEn: [
				"Explain planar AE source location using time-difference-of-arrival (TDOA) triangulation.",
				"Perform Hsu-Nielsen pencil-lead break checks for sensor coupling and velocity verification.",
				"Identify error sources such as reflections, anisotropy, and incorrect mode velocity."
			],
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
				latex: "\\Delta t_{ij} = \\frac{1}{v} \\left( \\sqrt{(x - x_i)^2 + (y - y_i)^2} - \\sqrt{(x - x_j)^2 + (y - y_j)^2} \\right)",
				descriptionAr: "معادلة فارق زمن الوصول (TDOA) لتثليث إحداثيات مصدر الانبعاث الصوتي المستوي",
				descriptionEn: "Time Difference of Arrival (TDOA) planar hyperbolic triangulation equation"
			},
			keyPointsAr: ["يلزم وجود 3 مجسات على الأقل لتحديد إحداثيات مصدر الشرخ على الأسطح المستوية أو الأسطوانية.", "تجمع الأحداث الصوتية في بقعة جغرافية واحدة متقاربة (Cluster) هو المؤشر الهندسي الأكيد على وجود شرخ نشط."],
			keyPointsEn: ["A minimum of three non-collinear sensors is geometrically required for 2D surface source triangulation.", "Persistent spatial hit clustering provides definitive engineering evidence of localized active defect growth."],
			experimentId: "exp-ae-kaiser-felicity",
			experimentFocus: "tdoa_location"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: مراقبة اختبارات الضغط الهيدروستاتيكي",
			chapterTitleEn: "Chapter 5: ASME Pressure Vessel Hydrotest Surveillance",
			pageTitleAr: "اشتراطات ASME Section V Article 11 و 12 في مراقبة الأوعية والخزانات",
			pageTitleEn: "Surveillance Protocols for Pressure Equipment Hydrostatic Testing",
			learningObjectivesAr: [
				"تخطيط بروتوكول مراقبة الانبعاث الصوتي أثناء الاختبار الهيدروستاتيكي وفق ASME Sec V Art 12.",
				"تفسير فترات التثبيت (Hold Periods) لتفريق النشاط الحقيقي عن ضوضاء الاستقرار الأولية.",
				"تصنيف شدة المصادر وتحديد المناطق التي تتطلب فحصاً تكميلياً (Follow-Up UT/MT/PT)."
			],
			learningObjectivesEn: [
				"Plan AE hydrotest surveillance programs per ASME Sec V Art 12 guidelines.",
				"Interpret load-hold stages to distinguish ongoing damage from background settling.",
				"Grade cluster severity to prioritize targeted follow-up UT, MT, or PT inspection."
			],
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
			experimentId: "exp-ae-kaiser-felicity",
			experimentFocus: "kaiser_felicity"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: أسس اختبارات التسريب وأنماط التدفق",
			chapterTitleEn: "Chapter 6: Principles of Leak Testing (LT) & Flow Regimes",
			pageTitleAr: "ديناميكا الغازات: رقم كنودسن والتدفق الجزيئي مقابل التدفق اللزج",
			pageTitleEn: "Gas Dynamics, Knudsen Number, & Molecular vs Viscous Flow",
			learningObjectivesAr: [
				"تفسير أنماط تدفق الغاز في اختبارات التسريب (لزج، انتقالي، وجزيئي) باستخدام عدد كنودسن (Kn).",
				"تحويل وحدات معدل التسريب الشائعة (mbar·L/s, Pa·m³/s, scc/s) لمقارنة المواصفات بدقة.",
				"المقارنة بين طرق LT الأساسية (الفقاعات، تغير الضغط، الكاشف الإلكتروني، وطيف الكتلة)."
			],
			learningObjectivesEn: [
				"Classify leak flow regimes (viscous, transitional, molecular) using the Knudsen number.",
				"Convert leak-rate units (Pa·m³/s, mbar·L/s, scc/s) consistently when reviewing specifications.",
				"Compare bubble, pressure-change, halogen diode, and mass-spectrometer LT methods."
			],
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
				latex: "Q_{\\text{mol}} = C \\cdot \\Delta P = \\frac{1}{6} \\sqrt{\\frac{2 \\pi R T}{M}} \\cdot \\frac{d^3}{L} \\cdot (P_1 - P_2)",
				descriptionAr: "معادلة التدفق الجزيئي الحر للغازات عبر ثقوب التسريب الدقيقة بدلالة الكتلة الجزيئية M",
				descriptionEn: "Molecular leak conductance equation showing inverse dependence on square root of molecular weight M"
			},
			keyPointsAr: ["في التدفق الجزيئي الحر، ينفذ غاز الهيليوم (كتلة 4) أسرع بكثير من الهواء (كتلة 28.9) بسبب صغر وزنه الجزيئي.", "وحدة قياس التسريب المعتمدة دولياً هي mbar·L/s وتكافئ تقريباً std·cm³/s."],
			keyPointsEn: ["Under molecular flow, helium (M=4) diffuses ~2.7x faster than air (M=28.9) due to kinetic molecular mechanics.", "International regulatory codes mandate leak quantification in mbar * L / s."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: فحص التسريب بمطياف كتلة الهيليوم (HMSLD)",
			chapterTitleEn: "Chapter 7: Helium Mass Spectrometry & Vacuum Testing",
			pageTitleAr: "تقنية القبعة والتخلخل العالي مقابل تقنية المشمام (Sniffer Probe)",
			pageTitleEn: "High Vacuum Hood Technique vs Atmospheric Sniffer Probe (ASME Art 10)",
			learningObjectivesAr: [
				"شرح آلية عمل مطياف كتلة الهيليوم (HMSLD) ولماذا يُستخدم الهيليوم كغاز تتبع قياسي.",
				"التمييز بين تقنية الغطاء المفرغ (Vacuum Hood) وتقنية المجس الجوي (Sniffer) وفق ASME Sec V Art 10.",
				"التحقق من معايرة التسريب القياسي (Calibrated Leak) وتقدير زمن الاستجابة للنظام."
			],
			learningObjectivesEn: [
				"Explain helium mass spectrometer leak detection (HMSLD) principles and tracer-gas advantages.",
				"Contrast vacuum-hood/inside-out vs. atmospheric sniffer probe modes per ASME Sec V Art 10.",
				"Verify sensitivity using calibrated reference leaks and account for system response time."
			],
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
			experimentId: "exp-lt-vacuum-leak",
			experimentFocus: "flow_regimes"
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار التحقق والتقييم المعياري",
			chapterTitleEn: "Chapter 8: Self-Assessment Examination",
			pageTitleAr: "أسئلة مراجعة الباب في فحص الانبعاث الصوتي واختبارات التسريب",
			pageTitleEn: "Acoustic Emission & Leak Testing Review Exam",
			learningObjectivesAr: [
				"تقييم استيعاب مبادئ AE، موجات لامب، تحديد المواقع، وحساسيات اختبارات التسريب LT.",
				"حل مسائل تطبيقية حول وحدات التسريب وتفسير منحنيات Kaiser وFelicity.",
				"تحديد نقاط القوة والفجوات المعرفية قبل اختبارات التأهيل المتخصصة."
			],
			learningObjectivesEn: [
				"Assess mastery of AE physics, TDOA location, hydrotest surveillance, and leak testing.",
				"Solve practical problems covering leak-rate conversions and Kaiser/Felicity behavior.",
				"Identify topics requiring deeper study before specialized AE/LT qualification."
			],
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
			keyPointsAr: ["مراجعة ما قبل الامتحان: تذكّر أن نمو الشقوق يستمر أثناء ثبات الضغط (Hold Period) بينما تتوقف ضوضاء التطبيع.", "الهيليوم (M=4) ينفذ بالتدفق الجزيئي بنحو 2.7 ضعف سرعة الهواء وتوفر خلفيته المنخفضة (5 ppm) تبايناً مثالياً."],
			keyPointsEn: ["Exam anchor: true crack creep keeps emitting during constant-pressure holds; normal Kaiser noise ceases.", "Helium (M = 4, 5 ppm ambient) diffuses ~2.7x faster than air under molecular flow for unmatched sniffer sensitivity."],
			quizQuestion: {
				questionAr: "في فحص الانبعاث الصوتي (AE)، إذا بدأت الانبعاثات الصوتية في الظهور عند حمل ميكانيكي أقل من أقصى حمل تعرضت له المعدة سابقاً، فماذا تسمى هذه الظاهرة وما دلالتها؟",
				questionEn: "In Acoustic Emission (AE), when acoustic signals occur at a stress level below the previously sustained peak load, what is this phenomenon called and what does it indicate?",
				optionsAr: [
					"ظاهرة فيليسيتي (Felicity Effect)، وتدل على وجود تلف هيكلي أو شرخ نشط ينمو داخل المادة",
					"تأثير كايزر (Kaiser Effect)، وتدل على أن المعدة سليمة 100%",
					"ظاهرة التشتت اللامبي، وتدل على ذوبان الفولاذ",
					"ظاهرة بوييل، وتدل على زيادة الضغط الجوي"
				],
				optionsEn: [
					"Felicity Effect, indicating structural degradation or active propagating crack",
					"Kaiser Effect, proving the component is 100% sound",
					"Lamb dispersion, indicating steel melting",
					"Boyle phenomenon, indicating barometric pressure rise"
				],
				correctIndex: 0,
				explanationAr: "تسمى هذه الظاهرة بظاهرة فيليسيتي (Felicity Effect) وتحدث عندما تكون نسبة فيليسيتي أقل من 1.0، وهي مؤشر قاطع على وجود ضرر ميكانيكي متراكم أو شرخ نشط يتسع تحت التحميل الدوري.",
				explanationEn: "This phenomenon is termed the Felicity Effect (Felicity Ratio < 1.0), serving as definitive diagnostic evidence of accumulated structural damage or an actively propagating crack."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-api-integrity.ts
var book_api_integrity_exports = /* @__PURE__ */ __exportAll({ default: () => textbook$1 });
var textbook$1 = {
	id: "book-api-integrity",
	discipline: "API_INTEGRITY",
	colorTheme: {
		primary: "text-rose-400",
		gradient: "from-[#330d19] via-[#4a1223] to-[#1d070e]",
		border: "border-rose-500/40",
		badgeBg: "bg-rose-500/20",
		badgeText: "text-rose-300",
		accent: "border-rose-400"
	},
	titleAr: "المرجع الهندسي في سلامة المعدات وأكواد API 510/570/653 و FFS",
	titleEn: "API 510/570/653 Integrity, Damage Mechanisms & Fitness-For-Service",
	subtitleAr: "حسابات السماكة الدنيا، العمر المتبقي، آليات التلف API 571، والتفتيش المبني على المخاطر RBI",
	subtitleEn: "Minimum Wall Thickness, Remaining Life, API 571 Damage Mechanisms, RBI & API 579 FFS",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 7,
	applicableStandards: [
		"API 510",
		"API 570",
		"API 653",
		"API RP 571",
		"API RP 580",
		"API 579-1"
	],
	coverSummaryAr: "مرجع تطبيقي شامل لمفتشي API يغطي حسابات السماكة الدنيا t_min والعمر المتبقي، إدارة نقاط مراقبة السماكة CMLs، تشخيص آليات التآكل تحت العزل والتشقق الحراري API 571، وفحوصات الخزانات API 653 وتقييم الصلاحية للخدمة API 579.",
	coverSummaryEn: "Applied integrity reference covering API 510/570 t_min and remaining-life calculations, CML statistical management, API 571 CUI/SCC/HTHA diagnostics, API 653 tank bottom MFL & settlement, API 580 RBI, and API 579 FFS.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: أساسيات API 510 و API 570",
			chapterTitleEn: "Chapter 1: API 510 & API 570 Wall Calculations",
			pageTitleAr: "حساب السماكة الدنيا t_min والعمر المتبقي وفترة الفحص",
			pageTitleEn: "Minimum Required Thickness (t_min) & Remaining Life Governance",
			learningObjectivesAr: [
				"حساب أقل سمك مطلوب (t_min) لأوعية الضغط والأنابيب وفق معادلات API 510 وAPI 570.",
				"تقدير معدل التآكل طويل وقصير الأجل وحساب العمر المتبقي (Remaining Life) وتحديد موعد الفحص القادم.",
				"التحقق من حدود هامش التآكل (CA) وإضافة بدل عدم اليقين عند الحاجة."
			],
			learningObjectivesEn: [
				"Calculate minimum required wall thickness (t_min) for pressure equipment per API 510 / API 570.",
				"Compute short-term vs. long-term corrosion rates, remaining life, and maximum inspection intervals.",
				"Verify corrosion allowance accounting and thickness-measurement uncertainty."
			],
			contentAr: `يرتكز عمل مفتش أوعية الضغط (API 510) وأنابيب العمليات (API 570) على التحقق الكمي من أن السماكة الفعلية المقاسة لا تزال أعلى من الحد الإنشائي الأدنى الآمن t_min مضافاً إليه هامش التآكل حتى الفحص القادم.
1. تحسب السماكة الدنيا المقررة للأسطوانة الداخلية وفق معادلة الضغط والتصميم ASME VIII / B31.3 بناءً على الضغط التصميمي P ونصف القطر الداخلي R وإجهاد السماح S وكفاءة اللحام E.
2. يُحسب معدل التآكل طويل الأمد (LTCR) بقسمة الفارق بين السماكة الأولية والسماكة الحالية على عدد السنوات، بينما يُستخدم معدل التآكل قصير الأمد (STCR) عند تغير ظروف التشغيل لكشف أي تسارع مفاجئ.
3. العمر المتبقي = (السماكة الحالية − t_min) / معدل التآكل الأعلى (LTCR أو STCR)، ويُحدد موعد الفحص القادم على ألا يتجاوز نصف العمر المتبقي (Half-Life Rule) أو الحد الأقصى الذي ينص عليه الكود.`,
			contentEn: `API 510 (Pressure Vessels) and API 570 (Process Piping) governance relies on verifying that measured thickness exceeds code-required minimum wall (t_min) throughout the next operating interval.
1. Pressure-design minimum wall t_min is derived from design pressure P, inside radius R, allowable stress S at design temperature, and weld joint efficiency E.
2. Long-Term Corrosion Rate (LTCR) spans baseline to latest inspection; Short-Term Corrosion Rate (STCR) captures the most recent interval to catch accelerating damage.
3. Remaining Life = (t_actual - t_min) / CR_governing. Maximum ultrasonic thickness inspection interval is capped at Half Remaining Life or code statutory maximum (e.g., 10 years for vessels).`,
			keyPointsAr: ["يؤخذ المعدل الأكبر بين LTCR و STCR كقيمة حاكمة لحساب العمر المتبقي الحذر.", "عند بلوغ نصف العمر المتبقي يجب إعادة الفحص الدوري أو تقييم التمديد الهندسي."],
			keyPointsEn: ["Always apply the higher of LTCR or STCR unless service conditions have provably stabilized.", "Maximum UT thickness inspection interval cannot exceed half of the calculated remaining life."],
			formula: {
				latex: "RL = \\frac{t_{actual} - t_{min}}{CR_{max}}",
				descriptionAr: "معادلة العمر المتبقي Remaining Life بدلالة السماكة الفعلية والحد الأدنى ومعدل التآكل",
				descriptionEn: "Remaining life equation using actual thickness, code t_min, and governing corrosion rate"
			},
			experimentId: "exp-corrosion-remaining-life",
			experimentFocus: "remaining_life"
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: إدارة نقاط قياس السماكة (CMLs)",
			chapterTitleEn: "Chapter 2: Condition Monitoring Locations (CML)",
			pageTitleAr: "استراتيجيات اختيار CMLs ومعالجة التآكل الموضعي",
			pageTitleEn: "CML Placement Strategy & Localized Pitting Evaluation",
			learningObjectivesAr: [
				"تخطيط توزيع نقاط مراقبة الحالة (CMLs) في مناطق التآكل والتعرية وتغير الاتجاه الحرجة.",
				"تقييم التآكل الموضعي والنقر (Pitting) مقارنة بالسماكة المتوسطة للجدار.",
				"إدارة سجلات CML التاريخية لضمان اتساق القياسات عبر الدورات الزمنية."
			],
			learningObjectivesEn: [
				"Place Condition Monitoring Locations (CMLs) strategically across high-risk corrosion circuits.",
				"Evaluate localized pitting and minimum measured thickness vs. average circuit thickness.",
				"Maintain consistent CML tagging and historical trending across inspection cycles."
			],
			contentAr: `مواقع مراقبة السماكة (Condition Monitoring Locations - CMLs / TMLs) هي النقاط الثابتة المرجعية التي تتيح تتبع الفاقد المعدني عبر السنوات بدقة متسقة دون انحراف موضعي.
1. تتركز CMLs في المناطق الأكثر عرضة للتآكل والتعرية مثل الأكواع الخارجية، نقاط الحقن (Injection Points) التي تليها منطقة خلط مضطربة بمسافة لا تقل عن 10 أقطار أنبوبية، وفواصل التبريد المكثفة.
2. لا يُسمح بحذف نقاط CML إلا بمبرر هندسي مكتوب في حالة تغير خدمة الخط أو عدم تعرض الدائرة لأي آلية تلف نشطة.
3. عند وجود تآكل نقري متفرق (Localized Pitting)، لا يُكتفى بالمتوسط الحسابي العام بل يجب تقييم أعمق نقرة ومقارنتها بمساحة التعويض الإنشائي في API 510/579.`,
			contentEn: `Condition Monitoring Locations (CMLs) establish repeatable thickness reference stations across process piping circuits and vessel shells.
1. Critical CML concentration includes extrados of elbows, turbulent mixing zones downstream of injection points (3 pipe diameters upstream to 10 diameters downstream), and dead-legs prone to trapped water.
2. When scanning around a CML reveals localized wall loss, averaging across healthy surrounding metal masks pitting failure risk—minimum spot readings govern.
3. API 510 permits averaging thickness over a defined length only within strict structural limits before mandatory API 579 FFS analysis.`,
			keyPointsAr: ["دائرة الحقن تراقب من 3 أقطار قبل نقطة الحقن حتى 10 أقطار بعده على الأقل.", "الأرجل الميتة (Dead-legs) تزيد خطر التآكل الموضعي بتراكم السوائل."],
			keyPointsEn: ["Injection point circuits span at least 3D upstream to 10D downstream or first directional change.", "Dead-legs trap corrosive condensates and require dedicated UT grid or profile RT scanning."]
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: آليات التلف في المصافي API RP 571",
			chapterTitleEn: "Chapter 3: API RP 571 Damage Mechanisms",
			pageTitleAr: "التآكل تحت العزل CUI، التشقق الكلوريدي SCC، وهجوم الهيدروجين HTHA",
			pageTitleEn: "Corrosion Under Insulation (CUI), Chloride SCC & HTHA",
			learningObjectivesAr: [
				"تشخيص آليات التلف المذكورة في API RP 571 مثل CUI وتشقق الكلوريد (Cl-SCC) والهجوم الهيدروجيني (HTHA).",
				"ربط كل آلية تلف بالمواد المعرّضة وظروف التشغيل المحفزة وطرق الكشف الأنسب.",
				"تحديث سجل المخاطر عند تغير خصائص المائع أو درجات الحرارة التشغيلية."
			],
			learningObjectivesEn: [
				"Recognize API RP 571 damage mechanisms including CUI, Cl-SCC, and HTHA.",
				"Connect material susceptibility, operating drivers, and optimal NDT detection methods.",
				"Update integrity risk screening whenever process fluids or temperatures shift."
			],
			contentAr: `يصف API RP 571 آليات تلف متعددة في معدات الصناعات التحويلية. قابلية حدوث CUI أو SCC أو HTHA تعتمد على نوع السبيكة، حالة المعدن، درجة الحرارة والضغط الجزئي، تركيب الوسط، الإجهادات، جودة العزل والكسوة، وتاريخ التشغيل. لا يُستخدم نطاق درجة حرارة منفرد كحد عالمي؛ تُراجع خرائط القابلية والقيود في الإصدار المعتمد من API RP 571 وبيانات المادة والخدمة. اختيار وسيلة الفحص يعتمد على شكل التلف المتوقع وإمكانية الوصول وحساسية التقنية؛ وقد يتطلب إزالة العزل أو فحوصاً سطحية أو حجميّة متكاملة. يجب توثيق سبب اختيار التقنية وحدودها واحتمال عدم الكشف.`,
			contentEn: `API RP 571 describes multiple damage mechanisms in process equipment. Susceptibility to CUI, SCC or HTHA depends on alloy, material condition, temperature and hydrogen partial pressure, process chemistry, stress, insulation/cladding condition and operating history. A single temperature range is not a universal limit; consult the adopted API RP 571 edition together with material and service data. Examination selection depends on expected damage morphology, access and method sensitivity, and may require insulation removal or complementary surface and volumetric methods. Document the technical basis, limitations and probability of non-detection.`,
			keyPointsAr: ["قابلية CUI وSCC وHTHA تعتمد على المادة والبيئة وتاريخ التشغيل؛ نطاق الحرارة وحده لا يحسم الخطر.", "اختيار NDT يجب أن يراعي شكل التلف المتوقع وحدود الوصول وحساسية التقنية."],
			keyPointsEn: ["CUI, SCC and HTHA susceptibility depends on material, environment and operating history; temperature alone does not determine risk.", "NDT selection must account for damage morphology, access and method sensitivity."],
			experimentId: "exp-corrosion-remaining-life",
			experimentFocus: "api_damage_571"
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: فحص وتأهيل الخزانات API 653",
			chapterTitleEn: "Chapter 4: API 653 Aboveground Storage Tanks",
			pageTitleAr: "مسح قاع الخزان بالتدفق المغناطيسي MFL، فحص صندوق التخلخل، والهبوط",
			pageTitleEn: "Tank Bottom MFL Scanning, Vacuum Box & Settlement Analysis",
			learningObjectivesAr: [
				"تطبيق متطلبات فحص وتأهيل الخزانات فوق الأرض وفق API 653 (القاع، الجدار، والأساسات).",
				"التمييز بين استخدام المسح المغناطيسي للقاع (MFL) واختبار صندوق التفريغ (Vacuum Box).",
				"تحليل قراءات الهبوط (Settlement) وتقدير مدى صلاحية الخزان للخدمة الآمنة."
			],
			learningObjectivesEn: [
				"Outline API 653 inspection requirements for aboveground tank floors, shells, and foundations.",
				"Contrast tank-bottom MFL screening with vacuum-box weld leak verification.",
				"Evaluate tank settlement survey measurements against acceptable structural limits."
			],
			contentAr: `تخضع صهاريج التخزين الأسطوانية الملحومة لمعيار API 653 الذي يركز على منع التسرب البيئي من القاع والانهيار الإنشائي للجدار:
1. مسح ألواح القاع بتقنية تسرب التدفق المغناطيسي (MFL Floor Scanner): يميز التآكل السفلي (Soil-Side Corrosion) السريع عن التآكل العلوي، ثم تُؤكد الإشارات باستخدام فحص UT الدقيق لقياس العمق المتبقي بدقة.
2. اختبار لحامات التراكب في القاع (Lap Welds): يُنفذ باستخدام صندوق التخلخل والصابون (Vacuum Box Testing) بضغط تخلخل لا يقل عن 3 إلى 5 psi (أو 8-10 psi للمناطق الحرجة) مع وقت تثبيت وتفحص بصري دقيق للفقاعات.
3. حساب السماكة الدنيا للألواح الجدارية (Shell Courses) ومراقبة هبوط الأساس (Edge & Out-of-Plane Settlement) عبر مسح ليزري أو هندسي لمنع التواء القاع أو تمزق اللحامات المحيطية.`,
			contentEn: `API 653 protects above-ground atmospheric storage tanks against soil-side bottom perforation and shell instability:
1. Magnetic Flux Leakage (MFL) Tank Floor Scanning rapidly screens 100% of floor plates for bottom-side vs. top-side corrosion, followed by hand-held UT A-scan proving of call thresholds.
2. Floor lap-weld tightness verification employs Vacuum Box soapy-solution testing under a minimum differential vacuum (typically 3–5 psi or 8–10 psi as specified) inspecting for continuous bubble formation.
3. Hydrostatic shell course thickness t_min and out-of-plane foundation settlement surveys ensure tank geometry stays within safe elastic ovality tolerances.`,
			keyPointsAr: ["ماسح MFL أداة مسح سريعة ويجب إثبات القراءات المتأثرة بجهاز UT لتحديد العمق الفعلي.", "نهايات الألواح القريبة من الجدار (Annular Plate) لها حدود سماكة صارمة في API 653."],
			keyPointsEn: ["MFL provides rapid volumetric floor screening; UT proving quantifies actual remaining metal thickness.", "Critical annular plates under shell-to-bottom welds carry strict minimum thickness rules in API 653."],
			experimentId: "exp-rbi-ffs-lab",
			experimentFocus: "rbi_matrix"
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: التفتيش المبني على المخاطر API 580 و FFS 579",
			chapterTitleEn: "Chapter 5: API RP 580 RBI & API 579-1 FFS",
			pageTitleAr: "مصفوفة المخاطر (PoF × CoF) ومستويات تقييم الصلاحية للخدمة",
			pageTitleEn: "Risk Matrices (PoF x CoF) & Fitness-For-Service Assessment Levels",
			learningObjectivesAr: [
				"شرح بنية التفتيش المبني على المخاطر (API RP 580) وبناء مصفوفة PoF × CoF لترتيب الأولويات.",
				"التمييز بين مستويات التقييم الثلاثة في API 579-1 FFS (المستوى 1 للمفتش حتى 3 للتحليل التفصيلي).",
				"ربط نتائج الفحص الموثقة بقرار الاستمرار في الخدمة أو الإصلاح أو التخفيض."
			],
			learningObjectivesEn: [
				"Build risk-based inspection (API RP 580) prioritization matrices combining PoF and CoF.",
				"Distinguish API 579-1 FFS Levels 1, 2, and 3 regarding data needs and conservatism.",
				"Link defensible NDT sizing data to continue/repair/rerate disposition decisions."
			],
			contentAr: `يستخدم RBI ترتيب أولويات الفحص بناءً على احتمال الفشل وعواقبه، مع مراعاة آلية التلف وفعالية الفحص وجودة البيانات. عند اكتشاف عيب أو فقد موضعي للسماكة، يحدد API 579-1/ASME FFS-1 مسار تقييم الصلاحية للخدمة وفق نوع الضرر والجزء. مستويات التقييم تختلف في متطلبات البيانات والتحليل ودرجة التفصيل؛ المستوى الثالث قد يستخدم تحليلاً عددياً متقدماً مثل FEA عندما تبرر الحالة ذلك، وليس قاعدة إلزامية لكل حالة. عامل القوة المتبقية RSF يُقارن بالقيمة المسموح بها RSFa المحددة لطريقة التقييم والجزء ومتطلبات الكود والإصدار. لا تعتمد 0.90 كحد قبول عام؛ ويجب أن يصدر قرار الاستمرار أو خفض الضغط أو الإصلاح أو الاستبدال عن تقييم موثق ومراجع.`,
			contentEn: `Risk-based inspection prioritizes examination using probability and consequence of failure while accounting for damage mechanism, inspection effectiveness and data quality. When a flaw or local metal loss is found, API 579-1/ASME FFS-1 defines the Fitness-for-Service path according to damage type and component. Assessment levels differ in data and analytical rigor; Level 3 may use advanced numerical analysis such as FEA when justified, but this is not mandatory for every case. The calculated Remaining Strength Factor (RSF) is compared with the allowable RSFa established for the specific assessment method, component and applicable code edition. Do not treat 0.90 as a universal acceptance threshold; continued operation, rerating, repair or replacement requires a documented engineering assessment.`,
			keyPointsAr: ["تُختار درجة تقييم FFS حسب آلية التلف والجزء والبيانات ومتطلبات الإصدار المعتمد.", "قارن RSF مع RSFa المحدد في التقييم؛ لا تفترض قيمة 0.90 لجميع الحالات."],
			keyPointsEn: ["Select the FFS level using damage mechanism, component and available data under the adopted edition.", "Compare RSF with the assessment-specific RSFa; do not assume 0.90 for every case."],
			formula: {
				latex: "Risk = PoF \\times CoF",
				descriptionAr: "معادلة المخاطر الأساسية في برنامج التفتيش المبني على المخاطر API 580",
				descriptionEn: "Fundamental risk score combining Failure Probability and Consequence"
			},
			experimentId: "exp-rbi-ffs-lab",
			experimentFocus: "ffs_rsf"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: نوافذ سلامة التشغيل (IOWs) وإيقافات الصيانة",
			chapterTitleEn: "Chapter 6: Integrity Operating Windows & Turnarounds",
			pageTitleAr: "تحديد حدود التشغيل الآمنة API 584 وتخطيط فحوصات الإيقاف الشامل",
			pageTitleEn: "Integrity Operating Windows (API RP 584) & Turnaround Execution",
			learningObjectivesAr: [
				"تحديد نوافذ سلامة التشغيل (IOWs) وفق API RP 584 ومراقبة التجاوزات الحرجة والمعيارية.",
				"التنسيق بين فرق العمليات والموثوقية والتفتيش لإعداد خطة إيقافات الصيانة (Turnarounds).",
				"تحويل إنذارات تجاوز IOW إلى إجراءات فحص وتخفيف مخاطر استباقية."
			],
			learningObjectivesEn: [
				"Define Integrity Operating Windows (IOWs) per API RP 584 covering critical and standard limits.",
				"Coordinate inspection scope planning for scheduled plant turnarounds.",
				"Translate IOW excursions into timely verification and risk-mitigation responses."
			],
			contentAr: `تحدد نوافذ سلامة التشغيل (Integrity Operating Windows - IOWs) طبقاً لمعيار API RP 584 الحدود التشغيلية الحرجة مثل درجة الحرارة، الرقم الهيدروجيني pH، ومعدل التدفق التي يؤدي تجاوزها إلى تسريع التلف المادي.
1. عند تجاوز حدود IOW القياسية أو الحرجة، يُفعَّل تنبيه فوري لفريق الفحص (Inspection Trigger) لإجراء مسح مستهدف بتقنيات PAUT أو UT أو Profile RT لتقييم الضرر.
2. أثناء إيقافات الصيانة الشاملة (Turnarounds - TAR)، تُرتب حزم الفحص (Inspection Work Packages) استناداً إلى نتائج RBI السابقة وسجلات تجاوزات IOW، مما يقلل فتح المعدات غير الضروري.`,
			contentEn: `API RP 584 Integrity Operating Windows (IOWs) establish upper and lower process parameter limits (temperature, velocity, chloride ppm, pH, H2S partial pressure) governing asset degradation rates.
1. IOWs are stratified into Critical (immediate safety/integrity risk), Standard (measurable corrosion acceleration over time), and Informational tiers.
2. Exceeding a Critical or Standard IOW automatically generates targeted NDE scopes during scheduled Turnarounds (TAR), integrating invasive internal VT/MT/PT with on-stream PAUT/PEC baselines.`,
			keyPointsAr: ["تجاوز نافذة التشغيل الحرجة يغير تصنيف المخاطر ويتطلب فحصاً ميدانياً موثقاً.", "الدمج بين الفحص أثناء التشغيل (On-stream) وفحص الإيقاف يرفع كفاءة المصنع."],
			keyPointsEn: ["Critical IOW excursions require prompt mechanical engineering review and targeted NDE confirmation.", "On-stream NDE (UT grids, RT profiles, PEC) minimizes unnecessary confined-space turnaround entries."]
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: دراسات حالة هندسية في سلامة الأصول",
			chapterTitleEn: "Chapter 7: Applied Asset Integrity Case Studies",
			pageTitleAr: "سيناريو: خط أنابيب بقطر 8 بوصة معرض لتآكل CUI عند 95°C",
			pageTitleEn: "Case Study: 8-inch Process Piping Exposed to CUI at 95°C",
			learningObjectivesAr: [
				"تحليل دراسة حالة عملية لخط أنابيب معرض للتآكل تحت العزل (CUI) من جمع البيانات حتى التوصية.",
				"حساب معدل التآكل والعمر المتبقي واختيار طريقة المتابعة أو الإصلاح الأنسب.",
				"إعداد ملخص هندسي تنفيذي واضح يدعم قرار إدارة سلامة الأصول."
			],
			learningObjectivesEn: [
				"Analyze an applied 8-inch piping CUI case study from inspection findings to disposition.",
				"Compute remaining life and compare mitigation, repair, and replacement options.",
				"Present concise, defensible integrity recommendations to asset stakeholders."
			],
			contentAr: `لنتابع تطبيق المنهج الهندسي المتكامل على خط كربون ستيل Schedule 40 معزول حرارياً يعمل عند 95°C:
1. السماكة الاسمية الجديدة 8.18 مم، والسماكة الدنيا المحسوبة t_min = 4.50 مم. كشف الفحص الميداني بعد إزالة العزل عن خسف موضعي بلغ عمقه 2.10 مم في أسفل الأنبوب (السماكة المتبقية 6.08 مم).
2. خلال 6 سنوات من الخدمة بلغ معدل التآكل 2.10 / 6 = 0.35 مم/سنة، لذا يكون العمر المتبقي = (6.08 - 4.50) / 0.35 = 4.51 سنوات، ويصبح الموعد الأقصى للفحص القادم بنصف العمر 2.25 سنة مع استبدال العزل وحمايته بطلاء تبطين مناسب.`,
			contentEn: `Consider an insulated 8-inch Schedule 40 carbon steel header operating continuously at 95°C under humid coastal conditions:
1. Nominal baseline wall is 8.18 mm and pressure design t_min = 4.50 mm. Stripping wet lagging reveals external bottom-quadrant CUI pitting leaving a minimum measured wall of 6.08 mm after 6 years of service.
2. Calculated corrosion rate CR = (8.18 - 6.08) / 6 = 0.35 mm/yr. Remaining life = (6.08 - 4.50) / 0.35 = 4.51 years. Governing half-life inspection interval = 2.25 years, prompting coating renewal and vapor-barrier jacketing repairs.`,
			keyPointsAr: ["تقييم الحالات الواقعية يجمع بين اختيار تقنية الفحص المناسبة (PEC/RT/UT) وحسابات t_min.", "إصلاح نظام العزل والتغطية المعدنية يوقف استمرار التآكل عند المصدر."],
			keyPointsEn: ["Effective field engineering couples accurate wall measurement with immediate mitigation of moisture ingress.", "If corrosion rate cannot be arrested, remaining-life interval caps dictate next inspection or replacement."]
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: اختبار التحقق في سلامة المعدات API",
			chapterTitleEn: "Chapter 8: API Integrity Self-Assessment",
			pageTitleAr: "أسئلة مراجعة حسابات العمر المتبقي و API 571/579",
			pageTitleEn: "API Remaining Life, Damage Mechanisms & FFS Assessment",
			learningObjectivesAr: [
				"تقييم الإتقان الكمي والنظري لأساسيات API 510 و570 و653 و571 و580 و579.",
				"حل مسائل حسابية على t_min والعمر المتبقي وتصنيف مصفوفة المخاطر.",
				"تحديد الجوانب التي تحتاج مراجعة إضافية قبل اختبارات شهادات API."
			],
			learningObjectivesEn: [
				"Assess mastery across API 510, 570, 653, 571, 580, and 579-1 concepts.",
				"Solve practical remaining-life, t_min, and risk-matrix assessment problems.",
				"Identify specific code areas needing deeper study ahead of API exams."
			],
			contentAr: `الخلاصة الهندسية المركّزة لسلامة المعدات وأكواد API 510/570/653 و FFS ومصفوفة المعايرة:
1. مصفوفة المعايير والتشخيص المتكامل:
   - API 510 (أوعية الضغط) و API 570 (أنابيب العمليات): مقارنة السماكة المقاسة مع t_min واختيار معدل التآكل الحاكم max(LTCR, STCR)، مع تحديد موعد الفحص عند نصف العمر المتبقي (RL/2).
   - API 571 (آليات التلف): ربط CUI (-12° إلى 175°م) بفحص PEC/Profile RT، والتشقق الكلوريدي Cl-SCC (> 60°م بالستانلس) بـ PT الفلوري/ET، وHTHA (منحنيات نيلسون API 941) بـ PAUT/TOFD.
   - API 653 (الخزانات) و API 580/579: مسح MFL للقاع + إثبات UT، وتقييم عامل القوة المتبقية RSF >= 0.90 في API 579-1 Levels 1–3.
2. مثال حسابي محلول لـ LTCR مقابل STCR والعمر المتبقي في أنبوب عملية:
   - أنبوب تأسست سماكته عند التشغيل الأول عام 2016 بـ 12.0 mm، وقيس عام 2022 بـ 10.2 mm، وعام 2026 بـ 9.0 mm (t_min = 6.5 mm):
     * LTCR = (12.0 − 9.0) / 10 = 0.30 mm/yr، بينما STCR = (10.2 − 9.0) / 4 = 0.30 mm/yr (لو زاد STCR إلى 0.45 mm/yr يعتمد كحاكم).
     * العمر المتبقي = (9.0 − 6.5) / 0.30 = 8.33 سنوات ← أقصى فترة للفحص بقاعدة نصف العمر = 4.16 سنوات.
3. أبرز 3 أخطاء ميدانية:
   - استخدام المتوسط الحسابي لقراءات السماكة في منطقة التآكل النقري الموضعي مما يُخفي الخسف العميق.
   - إهمال التمدد بعد نقاط الحقن (3 أقطار قبلها و10 أقطار بعدها على الأقل) والأرجل الميتة في اختيار مواقع CML.
   - عدم تحديث خطة IOW / RBI بعد تغيير ظروف التشغيل أو تجاوز حدود الكلوريد ودرجة الحرارة.`,
			contentEn: `Engineering Capstone Synthesis for API Integrity & Fitness-For-Service:
1. Codes, Damage & Integrity Matrix:
   - API 510 (Vessels) & API 570 (Piping): Verify t_actual > t_min using governing max(LTCR, STCR); cap next UT thickness interval at half remaining life (RL/2).
   - API RP 571 Mechanisms: Pair CUI (-12 to 175 deg C) with PEC/Profile RT; Chloride SCC (> 60 deg C stainless) with Fluorescent PT/ET; HTHA (API 941 Nelson Curves) with high-frequency PAUT/TOFD.
   - API 653 Tanks & API 580/579: Screen floors with MFL + UT proving, test lap welds with vacuum box, and assess RSF >= 0.90 under API 579-1 FFS.
2. Worked Numerical Calculation (LTCR vs STCR & Remaining Life):
   - Pipe baseline 12.0 mm (2016), measured 10.2 mm (2022), and 9.0 mm (2026) with t_min = 6.5 mm:
     * LTCR = (12.0 - 9.0)/10 = 0.30 mm/yr; STCR = (10.2 - 9.0)/4 = 0.30 mm/yr (always govern with higher rate if accelerating).
     * Remaining Life = (9.0 - 6.5) / 0.30 = 8.33 yr -> half-life thickness interval = 4.16 yr.
3. Top 3 Field Pitfalls:
   - Averaging localized pitting readings across healthy shell thickness, masking impending perforation.
   - Failing to cover 3D upstream to 10D downstream of injection points and dead-legs in CML layouts.
   - Treating MFL tank floor calls as final depth without ultrasonic A-scan thickness proving.`,
			keyPointsAr: ["مراجعة ما قبل الامتحان: عند وجود تآكل متسارع يؤخذ STCR، وتظل قاعدة نصف العمر الحد الحذر لتمديد فترات الفحص.", "معامل القوة المتبقية RSF < 0.90 يستدعي إما خفض الضغط (MAWP Rerating) أو الإصلاح المعتمد."],
			keyPointsEn: ["Exam anchor: STCR governs when corrosion accelerates; remaining life is halved (RL/2) to bound maximum thickness intervals.", "RSF below 0.90 (RSFa) in API 579-1 triggers MAWP derating, repair, or Level 3 FEA re-evaluation."],
			quizQuestion: {
				questionAr: "جدار وعاء ضغط سماكته المقاسة الحالية 14.0 مم، والحد الأدنى المطلوب t_min هو 10.0 مم، ومعدل التآكل الحاكم 0.5 مم/سنة. ما العمر المتبقي وما أقصى فترة مقبولة لقياس السماكة بالاعتماد على قاعدة نصف العمر (API 510)؟",
				questionEn: "A pressure vessel shell measures 14.0 mm with t_min = 10.0 mm and a governing corrosion rate of 0.5 mm/yr. What is the remaining life and maximum half-life thickness inspection interval per API 510?",
				optionsAr: [
					"العمر المتبقي 8 سنوات، وأقصى فترة للفحص 4 سنوات",
					"العمر المتبقي 20 سنة، وأقصى فترة للفحص 10 سنوات",
					"العمر المتبقي 4 سنوات، وأقصى فترة للفحص 8 سنوات",
					"العمر المتبقي 28 سنة دون حاجة لفحص دوري"
				],
				optionsEn: [
					"Remaining life is 8 years; maximum half-life interval is 4 years",
					"Remaining life is 20 years; maximum half-life interval is 10 years",
					"Remaining life is 4 years; maximum half-life interval is 8 years",
					"Remaining life is 28 years with no periodic inspection needed"
				],
				correctIndex: 0,
				explanationAr: "العمر المتبقي = (14.0 − 10.0) / 0.5 = 8 سنوات. ووفق قاعدة نصف العمر في API 510، لا تتجاوز فترة قياس السماكة القادمة نصف العمر المتبقي (4 سنوات).",
				explanationEn: "Remaining life = (14.0 - 10.0) / 0.5 = 8.0 years. Per API 510 half-life governance, maximum UT thickness inspection interval = 8.0 / 2 = 4.0 years."
			}
		}
	]
};
//#endregion
//#region src/data/ndeTextbooks/book-coating-qaqc.ts
var book_coating_qaqc_exports = /* @__PURE__ */ __exportAll({ default: () => textbook });
var textbook = {
	id: "book-coating-qaqc",
	discipline: "COATING_QAQC",
	colorTheme: {
		primary: "text-emerald-400",
		gradient: "from-[#072b20] via-[#0a3c2d] to-[#041812]",
		border: "border-emerald-500/40",
		badgeBg: "bg-emerald-500/20",
		badgeText: "text-emerald-300",
		accent: "border-emerald-400"
	},
	titleAr: "المرجع الهندسي في هندسة الطلاء والحماية من التآكل وضمان الجودة QA/QC",
	titleEn: "Industrial Coatings, Corrosion Protection & QA/QC Engineering",
	subtitleAr: "نقطة الندى ISO 8501-1، سمك الطلاء SSPC-PA 2، فحص NACE SP0188، وخطط الجودة ITP و ISO 17025",
	subtitleEn: "Dew Point, ISO 8501-1 Blast Grades, SSPC-PA 2 DFT, NACE SP0188 Holiday Testing & ITP / ISO 17025 QA/QC",
	edition: "الإصدار التعليمي - 2026",
	authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
	authorEn: "INSCO Academic Inspection & Quality Board",
	totalPages: 8,
	estimatedHours: 6,
	applicableStandards: [
		"ISO 8501-1",
		"SSPC-PA 2",
		"NACE SP0188",
		"ASTM D4541",
		"EN 10204",
		"ISO/IEC 17025",
		"ISO 9712"
	],
	coverSummaryAr: "دليل متكامل لمتخصصي الطلاء والتآكل ومهندسي الجودة يغطي خلايا التآكل الكهروكيميائية، قياس نقطة الندى وظروف السفع الرملي، حسابات WFT و DFT وإحصاء SSPC-PA 2، فحوصات الالتصاق والفجوات الكهربائية Holiday Testing، إدارة ITP وسجلات EN 10204 والاعتماد المخبري ISO 17025.",
	coverSummaryEn: "Complete engineering manual spanning electrochemical corrosion cells, dew-point & ISO 8501-1 surface prep, WFT/DFT & SSPC-PA 2 statistics, ASTM D4541 adhesion & NACE SP0188 holiday testing, ITP hold points, EN 10204 traceability, and ISO/IEC 17025 metrology & POD.",
	pages: [
		{
			pageNumber: 1,
			chapterTitleAr: "الفصل الأول: الكيمياء الكهربائية للتآكل وطرق الحماية",
			chapterTitleEn: "Chapter 1: Corrosion Electrochemistry & Protection Fundamentals",
			pageTitleAr: "أركان الخلية الجلفانية الأربعة ومنع التآكل بالطلاء والحماية الكاثودية",
			pageTitleEn: "The Four Corrosion Cell Elements, Barrier Coatings & Cathodic Protection",
			learningObjectivesAr: [
				"تحديد العناصر الأربعة لخلية التآكل الكهروكيميائية (الأنود، الكاثود، الإلكتروليت، والمسار المعدني).",
				"شرح آليات الحماية من التآكل عبر الطلاءات الحاجزة والحماية الكاثودية والتثبيط.",
				"ربط كسر أي عنصر من الخلية بتصميم استراتيجية الوقاية المناسبة."
			],
			learningObjectivesEn: [
				"Identify the four elements of a corrosion cell (anode, cathode, electrolyte, metallic path).",
				"Explain barrier protection, sacrificial/cathodic protection, and corrosion inhibition.",
				"Link breaking any cell element directly to practical industrial corrosion-control measures."
			],
			contentAr: `التآكل المعدني هو تفاعل كهروكيميائي تلقائي لا يحدث إلا باكتمال أربعة عناصر في دائرة واحدة: المصعد (Anode حيث يتأكسد المعدن ويفقد إلكترونات)، المهبط (Cathode)، الموصل الإلكتروني المعدني، والإلكتروليت الناقل للأيونات.
1. تفقد المعادن ذات الجهد الأكثر سالبية في السلسلة الجلفانية (مثل الزنك والمغنيسيوم) إلكتروناتها لحماية الفولاذ عند تلامسهما في وجود رطوبة، وهو مبدأ الأنود المضحي والطلاءات الغنية بالزنك.
2. تعمل منظومات الطلاء الصناعية عبر ثلاث آليات: العزل الحاجز (Barrier مثل الإيبوكسي)، المنع الكاثودي التضحوي (Sacrificial Zn)، أو التثبيط الكيميائي (Inhibitive Primers).`,
			contentEn: `Metallic corrosion requires four simultaneous electrochemical components forming a complete circuit: an Anode (site of metal dissolution/oxidation), a Cathode (reduction site), a metallic electron path, and an ionic Electrolyte.
1. Breaking any single element halts corrosion: protective coatings isolate the substrate from electrolytes, while sacrificial anodes (zinc, aluminum, magnesium) polarize steel cathodically.
2. Industrial protective coatings work through Barrier protection (high-build epoxy/glass flake), Sacrificial protection (inorganic zinc silicate), or Inhibitive passivation.`,
			keyPointsAr: ["إزالة أي ركن من أركان الخلية الأربعة توقف عملية التآكل فوراً.", "اتصال معدن نبيل صغير المساحة مع مصعد كبير يقلل خطورة التسارع مقارنة بالعكس (مصعد صغير مع مهبط كبير)."],
			keyPointsEn: ["An unfavorable area ratio (small anode coupled to massive cathode) drives catastrophic localized galvanic attack.", "Impressed Current Cathodic Protection (ICCP) and sacrificial anodes must be paired with disbondment-resistant coatings."],
			experimentId: "exp-coating-dewpoint-lab",
			experimentFocus: "corrosion_cell"
		},
		{
			pageNumber: 2,
			chapterTitleAr: "الفصل الثاني: تجهيز السطح والبيئة المناخية قبل الطلاء",
			chapterTitleEn: "Chapter 2: Environmental Monitoring & Surface Preparation",
			pageTitleAr: "شرط هامش نقطة الندى 3°C، التنظيف السطحي ISO 8501-1، وخشونة السطح",
			pageTitleEn: "Dew Point Margin (>= 3°C), ISO 8501-1 Blast Grades & Anchor Profile",
			learningObjectivesAr: [
				"التحقق من الشروط المناخية قبل الطلاء (حرارة السطح أعلى من نقطة الندى بـ ≥3°C وحدود الرطوبة).",
				"التمييز بين درجات تنظيف السطح بالرمل وفق ISO 8501-1 (مثل Sa 2.5 وSa 3).",
				"قياس خشونة السطح (Anchor Profile) ومراقبة الأملاح الذائبة قبل تطبيق طبقة الأساس."
			],
			learningObjectivesEn: [
				"Verify ambient conditions prior to coating (surface ≥3°C above dew point, RH controls).",
				"Distinguish abrasive-blast cleanliness grades per ISO 8501-1 (e.g., Sa 2.5, Sa 3).",
				"Measure anchor profile and assess soluble-salt contamination before priming."
			],
			contentAr: `تفشل أكثر من 70% من منظومات الطلاء بسبب سوء تحضير السطح أو تطبيق الطلاء في رطوبة مرتفعة، ولذلك يفرض الكود شروطاً بيئية وسطحية صارمة قبل السفع والرش:
1. يجب أن تكون حرارة سطح الفولاذ أعلى بمقدار لا يقل عن 3°C (5°F) من درجة نقطة الندى (Dew Point)، وألا تتجاوز الرطوبة النسبية عادة 85% لمنع التكثف الخفي قبل جفاف الطلاء.
2. معيار ISO 8501-1 يحدد درجات السفع الكاشط: Sa 2.5 (سفع شبه أبيض عالي النظافة مقبول لمعظم الأنظمة البحرية) و Sa 3 (سفع لمعدن أبيض ناصع للغمر الكيميائي الشديد).
3. تقاس خشونة السطح (Surface Profile / Anchor Pattern) باستخدام شريط Replica Tape أو الميكرومتر لضمان تماسك ميكانيكي ضمن النطاق الموصى به (عادة 50–75 ميكرون).`,
			contentEn: `Strict climatic and mechanical surface controls prevent premature blistering and delamination:
1. Steel substrate temperature must stay at least 3°C (5°F) above ambient Dew Point with relative humidity typically below 85% throughout blasting, priming, and curing.
2. ISO 8501-1 visual standards establish Sa 2.5 (Very Thorough Blast Cleaning / SSPC-SP10 Near-White) for severe marine/process service and Sa 3 (White Metal / SSPC-SP5) for continuous immersion linings.
3. Anchor profile depth is quantified using ASTM D4417 replica tape or depth micrometers, ensuring sufficient peak-to-valley tooth without rogue peaks piercing the primer coat.`,
			keyPointsAr: ["قياس الأملاح الذائبة (Bresle Patch ISO 8502-6) يمنع التقرح الأسموزي لاحقاً.", "مقارنة Sa 2.5 يكافئ SSPC-SP 10 / NACE No. 2."],
			keyPointsEn: ["Soluble chloride salt screening (Bresle test per ISO 8502-6) prevents osmotic blistering in immersion tanks.", "Always re-check ambient dew point every 4 hours or whenever weather shifts."],
			experimentId: "exp-coating-dewpoint-lab",
			experimentFocus: "dewpoint"
		},
		{
			pageNumber: 3,
			chapterTitleAr: "الفصل الثالث: قياس سماكة الفيلم الرطب والجاف WFT/DFT",
			chapterTitleEn: "Chapter 3: Wet & Dry Film Thickness Governance",
			pageTitleAr: "معادلة تحويل WFT إلى DFT وبروتوكول الفحص الإحصائي SSPC-PA 2",
			pageTitleEn: "Volume Solids WFT-to-DFT Math & SSPC-PA 2 Gauge Protocol",
			learningObjectivesAr: [
				"تحويل سماكة الفيلم الرطب إلى الجاف (DFT = WFT × %Volume Solids) بدقة حسابية.",
				"تطبيق بروتوكول أخذ القراءات والموافقة الإحصائية وفق SSPC-PA 2 / ISO 19840.",
				"تفسير مخاطر زيادة أو نقص سماكة الفيلم الجاف على الالتصاق والتشقق والعمر التشغيلي."
			],
			learningObjectivesEn: [
				"Calculate Wet-to-Dry Film Thickness conversions accurately using percent volume solids.",
				"Apply spot/area measurement sampling rules per SSPC-PA 2 / ISO 19840.",
				"Explain failure risks caused by under-film corrosion or over-thickness solvent entrapment."
			],
			contentAr: `تحقيق السماكة التصميمية الجافة (Dry Film Thickness - DFT) يبدأ أثناء الرش مباشرة عبر مشط الفيلم الرطب (Wet Film Comb) ثم يُعتمد نهائياً بجهاز القياس المغناطيسي أو الدوامي المعاير بعد الجفاف:
1. معادلة الرش الأساسية: WFT = DFT / (% Volume Solids)، وعند إضافة مخفف (Thinner) بنسبة R تزداد نسبة التخفيف بالمقام إلى (VS / (1 + R)) مما يتطلب طبقة رطبة أثخن للوصول لنفس DFT.
2. معيار SSPC-PA 2: داخل كل 10 أمتار مربعة تُؤخذ 5 قياسات موضعية (Spots)، وكل Spot يتكون من متوسط 3 قراءات مجهرية. القاعدة القياسية (80/20 أو وفق مستويات التقييد المحددة) تسمح بانحراف محكوم للبقعة الواحدة (عادة >= 80% من الحد الأدنى المسموح وأقصى 120% عند المستوى القياسي) مع اشتراط بقاء المتوسط العام في النطاق التصميمي.`,
			contentEn: `Specifiers control Wet Film Thickness (WFT) in real time during spraying so cured Dry Film Thickness (DFT) meets engineering barrier lifetime:
1. Governing relation: WFT = Target DFT / Volume Solids Fraction. With thinner dilution ratio R, effective volume solids becomes VS / (1 + R).
2. SSPC-PA 2 Protocol: Measure 5 spots per 10 m² (~100 ft²), each spot averaging 3 gauge readings. Spot averages typically must not fall below 80% of specified minimum (or level-specific limit) while the overall area mean remains above specified minimum.`,
			keyPointsAr: ["يجب معايرة جهاز قياس DFT على نفس خشونة الفولاذ أو استخدام عامل تصحيح BMR.", "الطلاء الرقيق يسبب فشل الحاجز، والطلاء المفرط السمك قد يتشقق بالانكماش (Mud Cracking)."],
			keyPointsEn: ["Zero Type 2 electronic gauges on smooth steel shims over representative blasted profiles (BMR correction).", "Excessive zinc-silicate DFT causes mud-cracking; insufficient epoxy DFT causes pinpoint rusting."],
			formula: {
				latex: "WFT = \\frac{DFT}{VS\\% / 100}",
				descriptionAr: "العلاقة بين سماكة الفيلم الرطب المطلوبة WFT والسمك الجاف ونسبة المواد الصلبة بالحجم VS",
				descriptionEn: "Wet Film Thickness required for target DFT given coating Volume Solids (%)"
			}
		},
		{
			pageNumber: 4,
			chapterTitleAr: "الفصل الرابع: اختبارات الالتصاق الميكانيكية (Adhesion)",
			chapterTitleEn: "Chapter 4: Mechanical Adhesion Verification",
			pageTitleAr: "اختبار الشد العمودي Pull-Off (ASTM D4541) واختبار التقاطع Cross-Cut",
			pageTitleEn: "Pull-Off Adhesion (ASTM D4541) & Cross-Hatch Tape Testing",
			learningObjectivesAr: [
				"تنفيذ اختبارات الالتصاق الميكانيكية (Pull-Off ASTM D4541 وCross-Hatch ASTM D3359).",
				"تفسير نمط الفشل (تماسكي Cohesive أم التصاقي Adhesive) لتحديد سبب ضعف الطلاء بدقة.",
				"تقييم ما إذا كانت نتيجة الاختبار تحقق متطلبات المواصفة وتحديد نقطة الإصلاح المطلوبة."
			],
			learningObjectivesEn: [
				"Perform pull-off (ASTM D4541) and cross-hatch tape adhesion tests properly.",
				"Diagnose cohesive, adhesive, and substrate failure modes to identify root causes.",
				"Compare measured adhesion strength against specification thresholds and repair criteria."
			],
			contentAr: `تضمن اختبارات الالتصاق عدم انفصال طبقات الطلاء عن السطح الفولاذي أو عن بعضها البعض تحت الإجهادات الحرارية والميكانيكية:
1. اختبار الشد الهيدروليكي/الهوائي Pull-Off (ASTM D4541): يُلصق قرص ألومنيوم (Dolly) على الطلاء المتصلب، ثم يُجرح محيطه حتى الركيزة أحياناً ويُسحب عمودياً حتى الانهيار لتوثيق قيمة الضغط (MPa أو psi) ونمط الكسر.
2. تحليل أنماط الفشل: الفشل التماسكي داخل الطبقة (Cohesive failure in coat) مرغوب عند الضغوط العالية ويثبت جودة الالتصاق البيني؛ أما الفشل اللاصق عند الفولاذ (Adhesive A/B) بقوة منخفضة فيكشف قصور التحضير السطحي.
3. للطبقات الرقيقة (< 250 ميكرون) يُستخدم اختبار الشبكة المتقاطعة ASTM D3359 / ISO 2409 وتُقيَّم نسبة التقشر على مقياس 0B إلى 5B.`,
			contentEn: `Mechanical adhesion verification quantifies interlayer and substrate bond integrity after full cure:
1. Pull-Off Adhesion (ASTM D4541 / ISO 4624): An aluminum dolly is bonded to the coating surface and pulled axially at a controlled rate until fracture.
2. Inspectors must report both failure stress (MPa/psi) AND failure mode: Cohesive failure within a coat indicates sound interfacial adhesion, whereas Adhesive failure at substrate-to-primer (A/B) flags blast/contamination defects.
3. For thin films (< 250 µm), ASTM D3359 cross-cut tape adhesion grades flaking from 5B (0% detached) down to 0B (>65% flaked).`,
			keyPointsAr: ["تجريح محيط القرص (Scoring) يجب أن يلتزم بتحديد العقد لتجنب انتقال القص الجانبي.", "الفشل في الصمغ (Glue failure) فوق الحد التصميمي يعني أن الالتصاق الفعلي أعلى من الرقم المسجل."],
			keyPointsEn: ["Always record percentage of adhesive vs. cohesive vs. glue failure for valid QA disposition.", "Glue failure above the minimum specified MPa threshold is acceptable because coating bond exceeds recorded value."]
		},
		{
			pageNumber: 5,
			chapterTitleAr: "الفصل الخامس: الكشف الكهربائي عن المسام والفجوات (Holiday Testing)",
			chapterTitleEn: "Chapter 5: Continuity & Holiday Detection (NACE SP0188)",
			pageTitleAr: "فحص الإسفنجة المبللة منخفض الجهد والجهد العالي النبضي للبطانات السميكة",
			pageTitleEn: "Low-Voltage Wet-Sponge vs. High-Voltage Spark Testing",
			learningObjectivesAr: [
				"التمييز بين اختبار الإسفنجة الرطبة منخفض الجهد (للطلاءات الرقيقة) واختبار الشرارة عالي الجهد وفق NACE SP0188.",
				"حساب الجهد الآمن لتفادي إتلاف الطلاء السليم وضمان كشف الثقوب الدقيقة (Pinholes/Holidays).",
				"تطبيق احتياطات السلامة الكهربائية والتأريض الصحيح أثناء فحص العزل الكهربائي."
			],
			learningObjectivesEn: [
				"Select low-voltage wet-sponge vs. high-voltage spark testing per NACE SP0188.",
				"Set test voltage safely to detect pinholes without causing dielectric breakdown of sound film.",
				"Follow grounding and electrical-safety controls during holiday detection."
			],
			contentAr: `في الخزانات المغمورة وخطوط الأنابيب المدفونة، يؤدي ثقب مجهري واحد غير مرئي (Pinhole / Holiday) إلى تآكل سريع مركز، ولذلك يُلزم الكود NACE SP0188 بالكشف الكهربائي الكامل:
1. كاشف الإسفنجة الرطبة منخفض الجهد (Low-Voltage Wet Sponge): يعمل بجهد مستمر بين 5V و 90V (غالباً 67.5V) مع إضافة عامل ترطيب (Wetting Agent)؛ يقتصر على الطلاءات غير الموصلة ذات DFT <= 500 ميكرون (20 mil).
2. كاشف الجهد العالي (High-Voltage Spark Detector): يُستخدم للبطانات السميكة فوق 500 ميكرون مع ضبط الجهد بدقة وفق معادلة NACE حسب السماكة (مثلاً 250V × جذر السماكة بالميل أو الجدول المعتمد) حتى لا تحترق الطبقة السليمة بالانهيار العازلي.`,
			contentEn: `Immersion linings and buried pipeline coatings require 100% continuity testing per NACE SP0188 / ISO 29601 to detect microscopic pinholes before service:
1. Low-Voltage Wet-Sponge Detectors (5–90 V DC, commonly 67.5 V with non-sudsing wetting agent) apply safely to non-conductive thin films up to 500 µm (20 mils) without damaging film dielectric strength.
2. High-Voltage Holiday Detectors (continuous or pulsed DC spark testers) inspect thick linings > 500 µm. Voltage must be calibrated precisely to film thickness tables to detect voids without burning sound coating.`,
			keyPointsAr: ["يُحظر استخدام كاشف الجهد العالي على الطلاءات الغنية بالزنك الموصلة كهربائياً لأنها تسبب إشارات خاطئة.", "يجب تأريض الكاشف مباشرة على الفولاذ المكشوف للمعدة والتحقق من سلامة التأريض قبل كل مسح."],
			keyPointsEn: ["Verify bare-steel ground return continuity at the farthest weld seam before starting holiday sweeping.", "Conductive zinc-rich primers will continuously trigger holiday alarms; test over non-conductive topcoats only."],
			experimentId: "exp-coating-dewpoint-lab",
			experimentFocus: "holiday"
		},
		{
			pageNumber: 6,
			chapterTitleAr: "الفصل السادس: خطط الفحص والاختبار ITP وتوثيق المواد MTR",
			chapterTitleEn: "Chapter 6: QA/QC Inspection & Test Plans & Material Traceability",
			pageTitleAr: "نقاط التوقف والشهود (Hold/Witness Points) وشهادات EN 10204 3.1 و 3.2",
			pageTitleEn: "ITP Hold vs. Witness Governance & EN 10204 3.1 / 3.2 MTR Verification",
			learningObjectivesAr: [
				"إدارة خطط الفحص والاختبار (ITP) والتمييز بين نقاط التوقف (Hold) والمشاهدة (Witness) والمراجعة (Review).",
				"مراجعة شهادات المواد (EN 10204 3.1 / 3.2 MTRs) والتحقق من تتبع رقم الصبّة (Heat Number).",
				"ربط كل نشاط جودة بالسجل المرجعي لضمان جاهزية ملف التسليم النهائي (Dossier)."
			],
			learningObjectivesEn: [
				"Manage Inspection & Test Plans (ITPs) distinguishing Hold, Witness, and Review points.",
				"Verify material traceability and chemical/mechanical compliance on EN 10204 3.1/3.2 MTRs.",
				"Link quality records cleanly to compile complete turnover inspection dossiers."
			],
			contentAr: `يمثل نظام الجودة في المشاريع الإنشائية والبتروكيماوية الدرع التنظيمي الذي يضمن تنفيذ كافة مواصفات الهندسة عبر خطة الفحص والاختبار (Inspection & Test Plan - ITP):
1. نقطة التوقف الإلزامية (Hold Point - H): مرحلة حرجة يُحظر تماماً متابعة التصنيع أو إغلاق اللحام/العزل بعدها دون حضور وموافقة وتوقيع مفتش الجهة المحددة كتابةً.
2. نقطة الشهود (Witness Point - W): يُخطر العميل مسبقاً بموعد الفحص (مثلاً قبل 48 ساعة)، ويجوز متابعة العمل إذا لم يحضر الممثل بعد الإخطار الرسمي الموثق.
3. التحقق من شهادات الخامات EN 10204 (MTR): شهادة 3.1 يصدرها المصنع وتصادق عليها إدارة جودة مستقلة عن خط الإنتاج، بينما شهادة 3.2 تتطلب مصادقة ومراجعة طرف ثالث مستقل (Third-Party Inspector) مع مطابقة أرقام الصب (Heat Numbers).`,
			contentEn: `An Inspection & Test Plan (ITP) translates design codes and project specifications into sequential verifiable quality gates:
1. Hold Point (H): Work MUST stop and cannot proceed past the gate until the designated party (Contractor QA, Client, or Third-Party) witnesses, inspects, and signs off in writing.
2. Witness Point (W): Formal advance notice is issued per contract timeline; if the client waives attendance or does not arrive after documented notification, work may proceed.
3. EN 10204 Material Test Certificates: Type 3.1 requires verification by the manufacturer’s independent QA department separate from production; Type 3.2 mandates joint validation by both manufacturer’s QA and the purchaser's authorized inspector or independent third party, fully traceable by Heat Number.`,
			keyPointsAr: ["تغيير نوع المعاينة M / R / W / H يحتاج موافقة هندسية رسمية وليس قراراً فردياً في الموقع.", "مضاهاة رقم الصب (Heat Number Transfer) تحافظ على تتبع الخامة بعد القص والتشكيل."],
			keyPointsEn: ["Always verify Heat Number hard-stamping transfer before cutting plate or pipe spools.", "EN 10204 2.2 reflects non-specific batch averages, whereas 3.1/3.2 provide specific heat-traceable mechanical and chemical results."],
			experimentId: "exp-qaqc-itp-lab",
			experimentFocus: "itp_gates"
		},
		{
			pageNumber: 7,
			chapterTitleAr: "الفصل السابع: جودة المختبرات ISO/IEC 17025 واحتمالية الكشف POD",
			chapterTitleEn: "Chapter 7: ISO/IEC 17025 Metrology & Probability of Detection",
			pageTitleAr: "الإسناد القياسي، حساب الارتياب (Uncertainty)، ومنحنيات POD الهندسية",
			pageTitleEn: "Traceability, Measurement Uncertainty & 90/95 POD Reliability Curves",
			learningObjectivesAr: [
				"شرح متطلبات جودة مختبرات المعايرة والفحص وفق ISO/IEC 17025 وقابلية التتبع (Traceability).",
				"تفسير عدم اليقين في القياس (Measurement Uncertainty) ومفهوم منحنيات احتمال الكشف (POD 90/95).",
				"ربط دقة المعايرة بموثوقية قرارات القبول والرفض داخل مشاريع الجودة."
			],
			learningObjectivesEn: [
				"Outline ISO/IEC 17025 laboratory competence, calibration traceability, and audit controls.",
				"Interpret measurement uncertainty and 90/95 Probability of Detection (POD) concepts.",
				"Connect metrological rigor directly to defensible QA/QC acceptance decisions."
			],
			contentAr: `لا تصبح القراءة المخبرية أو الميدانية موثوقة دولياً إلا عبر إطار ISO/IEC 17025 لإدارة كفاءة مختبرات الفحص والمعايرة:
1. سلسلة الإسناد القياسي (Metrological Traceability): سلسلة متصلة من المعايرات تربط كل جهاز ميداني بمعايير وطنية ودولية (SI Units) مع حساب ميزانية الارتياب الكلي (Combined & Expanded Uncertainty عند معامل تغطية k=2 لثقة 95%).
2. موثوقية الفحص غير الإتلافي عبر منحنيات احتمالية الكشف (POD Curves): تحدد أصغر حجم عيب (a_90/95) يمكن كشفه باحتمالية 90% وبمستوى ثقة إحصائية 95%؛ وهو مدخل جوهري في تصاميم تحمل الضرر (Damage Tolerance) وبرامج RBI.`,
			contentEn: `ISO/IEC 17025 ensures global technical validity and impartial traceability of testing and calibration laboratories:
1. Metrological Traceability requires an unbroken chain of documented calibrations linking field instruments back to national/international SI realizations, accompanied by a quantified Expanded Uncertainty budget (typically coverage factor k = 2 for ~95% confidence).
2. Probability of Detection (POD) analysis quantifies NDE reliability statistically across flaw size; the benchmark metric a_90/95 defines the minimum flaw size detectable with 90% probability at 95% statistical confidence.`,
			keyPointsAr: ["تمييز حاسم في ISO 17025: التحقق (Verification) يثبت مطابقة الجهاز قبل العمل، بينما المعايرة (Calibration) تحدد الانحراف والارتياب مقارنة بمرجع مسند.", "مختبرات الفحص الميداني قد تخضع لـ ISO/IEC 17020 كهيئات تفتيش مستقلة (Type A/B/C)."],
			keyPointsEn: ["Distinguish Calibration (quantifying bias and uncertainty against SI reference) from Field Verification (daily performance check before testing).", "a_90/95 is the foundational NDE input metric used in probabilistic fracture mechanics and ASME/API RBI life extension."],
			formula: {
				latex: "U = k \\cdot \\sqrt{\\sum u_i^2}",
				descriptionAr: "حساب الارتياب الموسع Expanded Uncertainty بضرب الجذر التربيعي لمجموع تباين المصادر في معامل التغطية k",
				descriptionEn: "Expanded measurement uncertainty U = k * u_combined across independent error sources"
			},
			experimentId: "exp-measurement-uncertainty",
			experimentFocus: "accuracy_repeatability"
		},
		{
			pageNumber: 8,
			chapterTitleAr: "الفصل الثامن: تقارير عدم المطابقة، السلامة بالحبال، والتقييم النهائي",
			chapterTitleEn: "Chapter 8: NCR/CAPA, Rope Access Safety & Review Exam",
			pageTitleAr: "معالجة عدم المطابقة NCR/CAPA، قواعد IRATA، ومقارنة ISO 9712 مع SNT-TC-1A",
			pageTitleEn: "NCR Root-Cause CAPA, IRATA Rope Access, ISO 9712 & Final Check",
			learningObjectivesAr: [
				"تطبيق دورة إغلاق عدم المطابقة (NCR/CAPA) وإجراءات السلامة الأساسية للعمل بالحبال (IRATA).",
				"مراجعة المفاهيم الشاملة لتقنيات الطلاء، الجودة، القياس، والتوثيق عبر أسئلة التقييم النهائي.",
				"تحديد نقاط المراجعة المطلوبة قبل التطبيق الميداني أو اختبارات التأهيل المهني."
			],
			learningObjectivesEn: [
				"Execute NCR/CAPA closure workflows and foundational rope-access safety (IRATA) controls.",
				"Review integrated coating, QA/QC, metrology, and ISO 9712 concepts via the final assessment.",
				"Identify readiness gaps requiring focused review before field assignment or exams."
			],
			contentAr: `تكتمل منظومة المهندس المحترف بإدارة الحيود عن المواصفات وإجراءات السلامة والتأهيل:
1. تقرير عدم المطابقة (NCR) والإجراء التصحيحي والوقائي (CAPA): توثيق الحيود الهندسي، تحديد الإجراء الفوري (Repair / Rework / Use-As-Is بموافقة التصميم / Reject)، ثم تحليل السبب الجذري (5-Whys / Fishbone) لمنع التكرار.
2. الوصول بالحبال (IRATA): يتطلب خطَي حبال مستقلين (Main Working Line + Backup Safety Line)، فحص معدات الوقاية الشخصية PPE يومياً، وخطة إنقاذ موثقة قبل البدء بالعمل.
3. تأهيل الأفراد ومثال حسابي على الطلاء:
   - لسمك طلاء جاف مستهدف DFT = 250 µm بنسبة مواد صلبة VS = 65%، تكون سماكة الفيلم الرطب المطلوبة WFT = 250 / 0.65 ≈ 385 µm؛ ويجب أن تتجاوز حرارة الركيزة نقطة الندى بـ >= 3°C مع درجة سفع Sa 2.5 وتأكيد ITP Hold Point قبل الرش.`,
			contentEn: `Quality closure and safe field access complete the engineering inspection lifecycle:
1. Non-Conformance Report (NCR) and Corrective/Preventive Action (CAPA) distinguish immediate disposition (Rework, Repair, Reject, Use-As-Is with design engineering sign-off) from systemic Root-Cause elimination.
2. Rope Access NDT (IRATA): Demands dual independent anchor and rope systems (working line + backup safety line), pre-use harness/hardware logs, and a practiced rescue plan on site.
3. Qualification & Worked Coating Math: ISO 9712 uses independent central certification whereas SNT-TC-1A relies on employer-based Written Practice. For target DFT = 250 µm at 65% volume solids, required WFT = 250 / 0.65 = 385 µm after verifying >= 3°C dew-point margin and Sa 2.5 hold point.`,
			keyPointsAr: ["لا تستخدم كاشف الجهد العالي NACE SP0188 فوق طلاءات الزنك الموصلة، واضبط الجهد على سماكة الطلاء العازل.", "نقطة التوقف H توقف العمل تماماً حتى التوقيع المكتوب، بينما نقطة الشهود W تتيح المتابعة بعد الإخطار الرسمي."],
			keyPointsEn: ["Verify substrate dew-point margin (>= 3 deg C) and SSPC-PA 2 5-spot gauge averages before closing coating hold points.", "Hold Points (H) strictly halt work pending written sign-off; Witness Points (W) require prior documented notification."],
			experimentId: "exp-safety-qualification-lab",
			experimentFocus: "qual",
			quizQuestion: {
				questionAr: "في نظام الجودة ITP ووفق مواصفة SSPC-PA 2 للطلاء، أي شرط من الشروط التالية يمثل نقطة توقف إلزامية (Hold Point) ومطلباً بيئياً أساسياً قبل تطبيق الطلاء؟",
				questionEn: "In QA/QC coating inspection under ITP governance and ISO 8501-1 / SSPC-PA 2, which condition represents an essential pre-application hold verification?",
				optionsAr: [
					"تجاوز حرارة الفولاذ لدرجة نقطة الندى بـ 3°C على الأقل والتحقق من نظافة السفع Sa 2.5 قبل الرش",
					"تطبيق الطبقة النهائية مباشرة فوق الصدأ السطحي لتسريع الجدول الزمني",
					"استخدام كاشف الجهد العالي على طلاء أساس غني بالزنك بسمك 65 ميكرون",
					"الاعتماد على شهادة EN 10204 2.2 كبديل كامل عن السجل الهندسي 3.1 في أوعية الضغط الحرجة"
				],
				optionsEn: [
					"Verifying steel temperature is at least 3°C above dew point and blast grade meets Sa 2.5 before priming",
					"Spraying topcoat directly over mill scale to accelerate construction schedule",
					"Running a high-voltage spark tester directly on a 65 µm conductive zinc primer",
					"Substituting an EN 10204 2.2 certificate in place of a 3.1/3.2 MTR for critical pressure boundaries"
				],
				correctIndex: 0,
				explanationAr: "نقطة التوقف قبل التبطين تتطلب تأكيد هامش نقطة الندى (≥ 3°C فوق Dew Point) وتحقيق درجة النظافة وخشونة السطح المطلوبة لمنع تقشر الطلاء لاحقاً.",
				explanationEn: "Pre-priming Hold Points require verifying the >= 3°C steel-to-dew-point margin and ISO 8501-1 blast cleanliness/anchor profile prior to coating application."
			}
		}
	]
};
//#endregion
//#region src/data/ndeEd/sources.ts
/**
* Reading anchors used by the NDE-Ed courseware. Every URL below is a page on
* nde-ed.org (Iowa State University) or a professional-body overview page.
* Links are supporting reading: we do not copy lecture text or protected codes.
*/
var NDE_ED_SOURCES = [
	{
		id: "nde-waves",
		publisher: "nde-ed.org",
		title: "Physics — Waves",
		url: "https://www.nde-ed.org/Physics/Waves/index.xhtml",
		covers: {
			ar: "الطول الموجي والتردد والسرعة وأنواع الموجات",
			en: "Wavelength, frequency, velocity and wave types"
		}
	},
	{
		id: "nde-sound",
		publisher: "nde-ed.org",
		title: "Physics — Sound",
		url: "https://www.nde-ed.org/Physics/Sound/index.xhtml",
		covers: {
			ar: "انتشار الصوت والضغط والكثافة والمقاومة الصوتية",
			en: "Sound propagation, pressure, density and acoustic impedance"
		}
	},
	{
		id: "nde-magnetism",
		publisher: "nde-ed.org",
		title: "Physics — Magnetism",
		url: "https://www.nde-ed.org/Physics/Magnetism/index.xhtml",
		covers: {
			ar: "المجالات المغناطيسية والنفاذية ومنحنى التخلفية",
			en: "Magnetic fields, permeability and hysteresis"
		}
	},
	{
		id: "nde-xray",
		publisher: "nde-ed.org",
		title: "Physics — X-Rays",
		url: "https://www.nde-ed.org/Physics/X-Ray/index.xhtml",
		covers: {
			ar: "طبيعة الأشعة السينية والتفاعل مع المادة",
			en: "X-ray nature and interaction with matter"
		}
	},
	{
		id: "nde-capillary",
		publisher: "nde-ed.org",
		title: "Physics — Capillary Action",
		url: "https://www.nde-ed.org/Physics/CapillaryAction/index.xhtml",
		covers: {
			ar: "التوتر السطحي وزاوية التبلل وصعود السائل في الشقوق",
			en: "Surface tension, wetting angle and capillary rise in cracks"
		}
	},
	{
		id: "nde-materials",
		publisher: "nde-ed.org",
		title: "Physics — Materials and Processes",
		url: "https://www.nde-ed.org/Physics/Materials/index.xhtml",
		covers: {
			ar: "بنية المواد وخواصها وآليات التلف",
			en: "Material structure, properties and degradation"
		}
	},
	{
		id: "nde-visual-acuity",
		publisher: "nde-ed.org",
		title: "Penetrant — Visual Acuity of the Human Eye",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/visualacuity.xhtml",
		covers: {
			ar: "حدّة الإبصار وحجم التفصيل المرئي",
			en: "Visual acuity and the smallest discernible detail"
		}
	},
	{
		id: "nde-contrast",
		publisher: "nde-ed.org",
		title: "Penetrant — Contrast Sensitivity",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/contrastsensitivity.xhtml",
		covers: {
			ar: "حساسية التباين وحدود الرؤية",
			en: "Contrast sensitivity and visual limits"
		}
	},
	{
		id: "nde-light-response",
		publisher: "nde-ed.org",
		title: "Penetrant — The Human Eye’s Response to Light",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/lightresponse.xhtml",
		covers: {
			ar: "تكيف العين والإضاءة المناسبة للفحص",
			en: "Eye adaptation and suitable inspection lighting"
		}
	},
	{
		id: "nde-pt-lighting",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Lighting",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/LightingQC.xhtml",
		covers: {
			ar: "شدة الإضاءة البيضاء والتحقق من ظروف المشاهدة",
			en: "White-light intensity and viewing-condition checks"
		}
	},
	{
		id: "asnt-vt",
		publisher: "ASNT",
		title: "Visual Testing — method overview",
		url: "https://www.asnt.org/what-is-nondestructive-testing/methods/visual-testing",
		covers: {
			ar: "نطاق الفحص البصري المباشر وغير المباشر",
			en: "Direct and remote visual inspection scope"
		}
	},
	{
		id: "nde-pt-process",
		publisher: "nde-ed.org",
		title: "Penetrant — Liquid Penetrant Inspection Process",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Principles/liquidpi.xhtml",
		covers: {
			ar: "خطوات العملية من التجهيز إلى التطوير",
			en: "Process sequence from preparation to development"
		}
	},
	{
		id: "nde-pt-proscons",
		publisher: "nde-ed.org",
		title: "Penetrant — Advantages and Disadvantages",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Principles/prosandcons.xhtml",
		covers: {
			ar: "حدود الطريقة والمواد التي تناسبها",
			en: "Method limits and suitable materials"
		}
	},
	{
		id: "nde-pt-penetrants",
		publisher: "nde-ed.org",
		title: "Penetrant — Penetrants",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/PTMaterials/penetrants.xhtml",
		covers: {
			ar: "تصنيف السوائل النافذة وخصائصها",
			en: "Penetrant families and properties"
		}
	},
	{
		id: "nde-pt-developers",
		publisher: "nde-ed.org",
		title: "Penetrant — Developers",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/PTMaterials/developers.xhtml",
		covers: {
			ar: "أنواع المطوّرات وآلية سحب النافذ",
			en: "Developer types and blotting action"
		}
	},
	{
		id: "nde-pt-emulsifiers",
		publisher: "nde-ed.org",
		title: "Penetrant — Emulsifiers",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/PTMaterials/emulsifiers.xhtml",
		covers: {
			ar: "المستحلبات وطريقة الإزالة المائية",
			en: "Emulsifiers and post-emulsifiable removal"
		}
	},
	{
		id: "nde-pt-temperature",
		publisher: "nde-ed.org",
		title: "Penetrant — Process Control of Temperature",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/TemperatureQC.xhtml",
		covers: {
			ar: "أثر حرارة السطح والمواد على الحساسية",
			en: "Effect of surface and material temperature on sensitivity"
		}
	},
	{
		id: "nde-pt-dwell",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Dwell",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/DwellQC.xhtml",
		covers: {
			ar: "زمن المكوث وتأثيره على الدخول",
			en: "Dwell time and penetrant ingress"
		}
	},
	{
		id: "nde-pt-wash",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Wash",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/wash.xhtml",
		covers: {
			ar: "ضغط الغسل وحرارته ومنع الإفراط",
			en: "Wash pressure, temperature and over-washing"
		}
	},
	{
		id: "nde-pt-drying",
		publisher: "nde-ed.org",
		title: "Penetrant — Quality Control of Drying",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/DryingQC.xhtml",
		covers: {
			ar: "تجفيف السطح قبل التطوير",
			en: "Surface drying before developer application"
		}
	},
	{
		id: "nde-pt-performance",
		publisher: "nde-ed.org",
		title: "Penetrant — System Performance Check",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/QualityProcess/PerformanceCheck.xhtml",
		covers: {
			ar: "فحص أداء النظام والمواد المرجعية",
			en: "System performance checks and reference defects"
		}
	},
	{
		id: "nde-pt-preparation",
		publisher: "nde-ed.org",
		title: "Penetrant — Preparation of Part",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/preparation.xhtml",
		covers: {
			ar: "تنظيف السطح وإزالة التلوث",
			en: "Surface cleaning and contaminant removal"
		}
	},
	{
		id: "nde-pt-selection",
		publisher: "nde-ed.org",
		title: "Penetrant — Selection of a Technique",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/selection.xhtml",
		covers: {
			ar: "اختيار العائلة والطريقة حسب الحالة",
			en: "Selecting a penetrant family and technique"
		}
	},
	{
		id: "nde-pt-application",
		publisher: "nde-ed.org",
		title: "Penetrant — Application and Dwell Time",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/application.xhtml",
		covers: {
			ar: "تطبيق النافذ والحفاظ على السطح مبللاً",
			en: "Applying penetrant and maintaining surface wetting"
		}
	},
	{
		id: "nde-pt-removal",
		publisher: "nde-ed.org",
		title: "Penetrant — Removal Process",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/MethodsTech/removal.xhtml",
		covers: {
			ar: "إزالة النافذ الزائد دون سحب الدلالة",
			en: "Removing excess penetrant without drawing indications"
		}
	},
	{
		id: "nde-pt-defect",
		publisher: "nde-ed.org",
		title: "Penetrant — Nature of the Defect",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/InspectionVariables/defectnature.xhtml",
		covers: {
			ar: "اتجاه الشق وشكله وأثرهما على الكشف",
			en: "Defect orientation, shape and detectability"
		}
	},
	{
		id: "nde-pt-safety",
		publisher: "nde-ed.org",
		title: "Penetrant — Health and Safety Precautions",
		url: "https://www.nde-ed.org/NDETechniques/PenetrantTest/InspectionVariables/healthandsafety.xhtml",
		covers: {
			ar: "مخاطر المواد والتهوية ومعدات الحماية",
			en: "Material hazards, ventilation and PPE"
		}
	},
	{
		id: "nde-mt-magnetism",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — The Use of Magnetism in NDT",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/magnetismndt.xhtml",
		covers: {
			ar: "المغناطيسية وتطبيقاتها في الكشف",
			en: "Magnetism and detection applications"
		}
	},
	{
		id: "nde-mt-principles",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Basic Principles",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Introduction/basicprinciples.xhtml",
		covers: {
			ar: "تسرب الفيض عند العيوب السطحية",
			en: "Flux leakage at surface discontinuities"
		}
	},
	{
		id: "nde-mt-particles",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Magnetic Particles",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/Particles.xhtml",
		covers: {
			ar: "الجسيمات الجافة والرطبة والفلورية",
			en: "Dry, wet and fluorescent particles"
		}
	},
	{
		id: "nde-mt-suspension",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Suspension Liquids",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/SuspensionLiquid.xhtml",
		covers: {
			ar: "وسط التعليق وخواصه",
			en: "Suspension liquid properties"
		}
	},
	{
		id: "nde-mt-portable",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Portable Magnetizing Equipment",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/EquipmentPortable.xhtml",
		covers: {
			ar: "المعدات المحمولة واليوك والملفات",
			en: "Portable equipment, yokes and coils"
		}
	},
	{
		id: "nde-mt-stationary",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Stationary Equipment",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/EquipmentStationary.xhtml",
		covers: {
			ar: "المعدات الثابتة وأنظمة المغنطة",
			en: "Stationary equipment and magnetizing systems"
		}
	},
	{
		id: "nde-mt-indicators",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Field Indicators",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Equipment/FieldIndicators.xhtml",
		covers: {
			ar: "مؤشرات المجال والتحقق من الكفاية",
			en: "Field indicators and adequacy checks"
		}
	},
	{
		id: "nde-mt-current",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Magnetizing Current",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/MagnetizingCurrent.xhtml",
		covers: {
			ar: "تيارات المغنطة والمتطلبات العملية",
			en: "Magnetizing currents and practical requirements"
		}
	},
	{
		id: "nde-mt-orientation",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Field Orientation and Flaw Detectability",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/FieldOrientation.xhtml",
		covers: {
			ar: "اتجاه المجال مقابل اتجاه العيب",
			en: "Field direction relative to flaw orientation"
		}
	},
	{
		id: "nde-mt-ld",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Length to Diameter Ratio",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/L-DRatio.xhtml",
		covers: {
			ar: "نسبة الطول إلى القطر وتأثيرها",
			en: "Length-to-diameter ratio effects"
		}
	},
	{
		id: "nde-mt-continuous",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Continuous and Residual Techniques",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/ContinuousResidual.xhtml",
		covers: {
			ar: "المغنطة المستمرة والمتبقية",
			en: "Continuous versus residual magnetization"
		}
	},
	{
		id: "nde-mt-wet",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Wet Suspension Inspection",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/TestingPractices/WetSuspension.xhtml",
		covers: {
			ar: "الفحص بالتعليق الرطب",
			en: "Wet suspension inspection"
		}
	},
	{
		id: "nde-mt-concentration",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Particle Concentration and Condition",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/ProcessControl/ParticleConcentration.xhtml",
		covers: {
			ar: "تركيز الجسيمات وتلوث الحوض",
			en: "Particle concentration and bath contamination"
		}
	},
	{
		id: "nde-mt-indications",
		publisher: "nde-ed.org",
		title: "Magnetic Particle — Wet Indication Examples",
		url: "https://www.nde-ed.org/NDETechniques/MagParticle/Indications/WetExamples.xhtml",
		covers: {
			ar: "أمثلة دلالات رطبة وتفسيرها",
			en: "Wet indication examples and interpretation"
		}
	},
	{
		id: "nde-ut-principles",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Basic Principles",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/Introduction/description.xhtml",
		covers: {
			ar: "مبدأ النبضة والصدى ونماذج الموجات",
			en: "Pulse-echo principle and wave modes"
		}
	},
	{
		id: "nde-ut-ultrasound",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Ultrasound and Ultrasonic Testing",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/ultrasound.xhtml",
		covers: {
			ar: "الترددات والتطبيقات الصناعية",
			en: "Frequencies and industrial applications"
		}
	},
	{
		id: "nde-ut-piezo",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Piezoelectric Transducers",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/piezotransducers.xhtml",
		covers: {
			ar: "تحويل الطاقة الكهروضغطي وتصميم المسبار",
			en: "Piezoelectric transduction and probe design"
		}
	},
	{
		id: "nde-ut-beamspread",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Transducer Beam Spread",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/beamspread.xhtml",
		covers: {
			ar: "انتشار الحزمة والمنطقة القريبة",
			en: "Beam spread and the near field"
		}
	},
	{
		id: "nde-ut-fields",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Radiated Fields of Transducers",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/radiatedfields.xhtml",
		covers: {
			ar: "شكل المجال الصوتي والتباعد",
			en: "Radiated field shape and divergence"
		}
	},
	{
		id: "nde-ut-couplant",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Couplant",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/Couplant.xhtml",
		covers: {
			ar: "وسيط الاقتران ونقل الطاقة",
			en: "Couplant and energy transfer"
		}
	},
	{
		id: "nde-ut-presentation",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Data Presentation",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/DataPres.xhtml",
		covers: {
			ar: "عرض A-Scan وB-Scan وC-Scan",
			en: "A-Scan, B-Scan and C-Scan presentation"
		}
	},
	{
		id: "nde-ut-normal",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Normal Beam Inspection",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/MeasurementTech/beaminspection.xhtml",
		covers: {
			ar: "الفحص بالحزمة العمودية وقياس السمك",
			en: "Normal beam inspection and thickness measurement"
		}
	},
	{
		id: "nde-ut-angle1",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Angle Beams I",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/MeasurementTech/anglebeam1.xhtml",
		covers: {
			ar: "الحزمة المائلة وقانون سنيل",
			en: "Angle beams and Snell’s law"
		}
	},
	{
		id: "nde-ut-angle2",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Angle Beams II",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/MeasurementTech/anglebeam2.xhtml",
		covers: {
			ar: "تحديد موقع العيب وحساب المسار",
			en: "Flaw location and path calculations"
		}
	},
	{
		id: "nde-ut-calibration",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Calibration Methods",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/CalibrationMeth/calibrationmethods.xhtml",
		covers: {
			ar: "المعايرة والكتل المرجعية",
			en: "Calibration and reference blocks"
		}
	},
	{
		id: "nde-ut-dac",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Distance Amplitude Correction (DAC)",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/CalibrationMeth/DAC_Curve.xhtml",
		covers: {
			ar: "منحنى DAC وتعويض المسافة",
			en: "DAC curve and distance compensation"
		}
	},
	{
		id: "nde-ut-formulas",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Inspection Formulas",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/ultrasonicFormula.xhtml",
		covers: {
			ar: "معادلات الطول الموجي والمنطقة القريبة والانتشار",
			en: "Wavelength, near-field and beam-spread formulas"
		}
	},
	{
		id: "nde-ut-weldments",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Weldments",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/SelectedApps/weldments.xhtml",
		covers: {
			ar: "فحص وصلات اللحام بالحزمة المائلة",
			en: "Angle-beam weld inspection"
		}
	},
	{
		id: "nde-ut-immersion",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Immersion Testing",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/immersion.xhtml",
		covers: {
			ar: "الفحص بالغمر وتعدد المسارات",
			en: "Immersion testing and multiple paths"
		}
	},
	{
		id: "nde-ut-emat",
		publisher: "nde-ed.org",
		title: "Ultrasonic — Electromagnetic Acoustic Transducers",
		url: "https://www.nde-ed.org/NDETechniques/Ultrasonics/EquipmentTrans/emats.xhtml",
		covers: {
			ar: "محولات EMAT ومزاياها وحدودها",
			en: "EMAT transducers, advantages and limits"
		}
	},
	{
		id: "nde-rt-interaction",
		publisher: "nde-ed.org",
		title: "Radiography — Interaction of Radiation and Matter",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/interactionradmat.xhtml",
		covers: {
			ar: "الامتصاص والاستطارة وتوهين الفوتونات",
			en: "Absorption, scattering and photon attenuation"
		}
	},
	{
		id: "nde-rt-penetration",
		publisher: "nde-ed.org",
		title: "Radiography — Depth of Penetration",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/penetrationdepth.xhtml",
		covers: {
			ar: "قدرة الاختراق وطاقة الإشعاع",
			en: "Penetrating power and radiation energy"
		}
	},
	{
		id: "nde-rt-sources",
		publisher: "nde-ed.org",
		title: "Radiography — Radiation Sources",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/radiationsources.xhtml",
		covers: {
			ar: "مصادر أشعة إكس والنظائر المشعة",
			en: "X-ray generators and gamma isotopes"
		}
	},
	{
		id: "nde-rt-film",
		publisher: "nde-ed.org",
		title: "Radiography — Radiographic Film",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/EquipmentMaterials/radiographicfilm.xhtml",
		covers: {
			ar: "بنية الفيلم والاستجابة للتعرض",
			en: "Film structure and exposure response"
		}
	},
	{
		id: "nde-rt-contrast",
		publisher: "nde-ed.org",
		title: "Radiography — Radiographic Contrast",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/contrast.xhtml",
		covers: {
			ar: "تباين الصورة وأثره على الكشف",
			en: "Image contrast and detectability"
		}
	},
	{
		id: "nde-rt-density",
		publisher: "nde-ed.org",
		title: "Radiography — Radiographic Density",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/radiographicdensity.xhtml",
		covers: {
			ar: "كثافة الفيلم ونطاق القراءة",
			en: "Film density and readable range"
		}
	},
	{
		id: "nde-rt-curves",
		publisher: "nde-ed.org",
		title: "Radiography — Film Characteristic Curves",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/Sensitometric.xhtml",
		covers: {
			ar: "منحنيات الحساسية واختيار التعرض",
			en: "Characteristic curves and exposure selection"
		}
	},
	{
		id: "nde-rt-exposure",
		publisher: "nde-ed.org",
		title: "Radiography — Exposure Calculations",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/exposurecalculations.xhtml",
		covers: {
			ar: "حسابات التعرض والمسافة والزمن",
			en: "Exposure, distance and time calculations"
		}
	},
	{
		id: "nde-rt-quality",
		publisher: "nde-ed.org",
		title: "Radiography — Controlling Radiographic Quality",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/controllingquality.xhtml",
		covers: {
			ar: "مؤشرات جودة الصورة وضبط التقنية",
			en: "Image quality indicators and technique control"
		}
	},
	{
		id: "nde-rt-interp",
		publisher: "nde-ed.org",
		title: "Radiography — Interpretation of Welds",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/RadiographInterp.xhtml",
		covers: {
			ar: "قراءة صور اللحام وتمييز العيوب",
			en: "Reading weld radiographs and distinguishing defects"
		}
	},
	{
		id: "nde-rt-crdr",
		publisher: "nde-ed.org",
		title: "Radiography — Computed and Digital Radiography",
		url: "https://www.nde-ed.org/NDETechniques/Radiography/TechCalibrations/CRandDR.xhtml",
		covers: {
			ar: "التصوير المحوسب والرقمي",
			en: "Computed and digital radiography"
		}
	},
	{
		id: "nde-rt-safety",
		publisher: "nde-ed.org",
		title: "NDE Engineering — Radiation Detectors",
		url: "https://www.nde-ed.org/NDEEngineering/RadiationSafety/radiation_safety_equipment/radiation_detectors.xhtml",
		covers: {
			ar: "قياس الجرعة والمعدلات وأجهزة المسح",
			en: "Dose, dose-rate and survey instruments"
		}
	},
	{
		id: "nde-et-principles",
		publisher: "nde-ed.org",
		title: "Eddy Current Testing — Basic Principles",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Introduction/IntroductiontoET.xhtml",
		covers: {
			ar: "الحث الكهرومغناطيسي وتوليد التيار الدوامي وعمق الاختراق",
			en: "Electromagnetic induction, eddy current generation and depth of penetration"
		}
	},
	{
		id: "nde-et-probes",
		publisher: "nde-ed.org",
		title: "Eddy Current — Probe Mode of Operation",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/ProbesCoilDesign/ProbesModeOp.xhtml",
		covers: {
			ar: "المسابر المطلقة والتفاضلية وأنماط التشغيل",
			en: "Absolute and differential probes and modes of operation"
		}
	},
	{
		id: "nde-et-impedance",
		publisher: "nde-ed.org",
		title: "Eddy Current — Complex Impedance Plane",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Instrumentation/impedanceplane.xhtml",
		covers: {
			ar: "المستوي الممانعي والمقاومة والمفاعلة وعرض الإشارة",
			en: "The impedance plane, resistance, reactance and signal display"
		}
	},
	{
		id: "nde-et-procedures",
		publisher: "nde-ed.org",
		title: "Eddy Current — Phase Lag and Reference Standards",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Procedures/phaselag.xhtml",
		covers: {
			ar: "تأخر الطور مع العمق ومراجع المعايرة والترشيح",
			en: "Phase lag with depth, reference standards and filtering"
		}
	},
	{
		id: "nde-et-applications",
		publisher: "nde-ed.org",
		title: "Eddy Current — Surface Cracks and Tube Inspection",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/Applications/tubeinspection.xhtml",
		covers: {
			ar: "كشف الشروخ السطحية وفحص الأنابيب بملف داخلي",
			en: "Surface crack detection and bobbin-coil tube inspection"
		}
	},
	{
		id: "nde-et-advanced",
		publisher: "nde-ed.org",
		title: "Eddy Current — Multiple Frequency Techniques",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/AdvancedTechniques/multiplefreqtechniques.xhtml",
		covers: {
			ar: "الترددات المتعددة والدمج والتيار النبضي والحقل البعيد",
			en: "Multiple frequencies, mixing, pulsed eddy current and remote field"
		}
	},
	{
		id: "nde-et-formulas",
		publisher: "nde-ed.org",
		title: "Eddy Current — Inspection Formulas",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/ET_Tables/ECFormula.xhtml",
		covers: {
			ar: "معادلات عمق الاختراق والطور والتردد",
			en: "Depth of penetration, phase and frequency formulas"
		}
	},
	{
		id: "nde-et-standards",
		publisher: "nde-ed.org",
		title: "Eddy Current — Standards and Methods",
		url: "https://www.nde-ed.org/NDETechniques/EddyCurrent/ET_Tables/standardsmethods.xhtml",
		covers: {
			ar: "المعايير والمواصفات المرجعية لفحص ET",
			en: "Reference standards and specifications for ET"
		}
	}
];
var NDE_ED_SOURCE_MAP = Object.fromEntries(NDE_ED_SOURCES.map((source) => [source.id, source]));
//#endregion
//#region src/data/ndeEd/helpers.ts
var t = (ar, en) => ({
	ar,
	en
});
function quiz(id, questionAr, questionEn, options, answer, explanationAr, explanationEn, meta = {}) {
	return {
		id,
		question: t(questionAr, questionEn),
		options: options.map(([ar, en]) => t(ar, en)),
		answer,
		explanation: t(explanationAr, explanationEn),
		...meta
	};
}
//#endregion
//#region src/data/ndeEd/physics.ts
var GOV$5 = {
	status: "under_technical_review",
	technicalReviewerRole: "NDT Level III — cross-method physics",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var physicsCourse = {
	id: "nde-physics",
	disciplineId: "conventional_ndt",
	code: "PHYSICS",
	level: "foundation",
	accent: "#e2c275",
	title: t("أساسيات الفيزياء والقياس لـ NDT", "NDT Physics & Measurement Foundations"),
	subtitle: t("الموجات، المقاومة الصوتية، المغناطيسية، الإشعاع، والخاصية الشعرية", "Waves, acoustic impedance, magnetism, radiation and capillarity"),
	description: t("مقرر تأسيسي يشرح الفيزياء التي تعتمد عليها طرق الفحص الخمس. يبدأ من وصف الموجة ويصل إلى سبب عمل وسيط الاقتران ومنحنى التخلفية وقانون التوهين، مع أمثلة محلولة وتمارين قصيرة.", "A foundation course explaining the physics behind the five classical NDT methods: from wave description to couplants, hysteresis and attenuation, with worked examples and short exercises."),
	prerequisites: t("جبر أساسي ووحدات SI. لا يتطلب خبرة فحص سابقة.", "Basic algebra and SI units. No prior inspection experience."),
	outcomes: [
		t("حساب الطول الموجي والسرعة والتردد وتحويل الوحدات دون أخطاء.", "Calculate wavelength, velocity and frequency and convert units correctly."),
		t("تفسير الانعكاس عند حدود المواد باستخدام المقاومة الصوتية.", "Explain reflection at material boundaries using acoustic impedance."),
		t("ربط النفاذية والمغناطيسية المتبقية بحدود فحص MT.", "Relate permeability and retentivity to MT limits."),
		t("تطبيق قانون التوهين وطبقة النصف على التصوير الإشعاعي.", "Apply attenuation and half-value layer to radiography."),
		t("شرح دخول السائل النافذ في الشقوق بالخاصية الشعرية.", "Explain penetrant ingress into cracks by capillary action.")
	],
	lessons: [
		{
			id: "phy-waves",
			title: t("وصف الموجة والطول الموجي", "Wave description and wavelength"),
			summary: t("لماذا يحدد λ ما يمكن رؤيته، وكيف تحسبه من السرعة والتردد؟", "Why λ sets what can be seen, and how to calculate it from velocity and frequency."),
			minutes: 18,
			objectives: [
				t("تعريف التردد والدورة والطول الموجي والسعة.", "Define frequency, period, wavelength and amplitude."),
				t("تطبيق المعادلة v = f × λ مع وحدات متسقة.", "Apply v = f × λ with consistent units."),
				t("شرح المقايضة بين الدقة والاختراق عند زيادة التردد.", "Explain the resolution–penetration trade-off when frequency increases.")
			],
			sections: [
				{
					heading: t("الموجة كوصف رياضي", "A wave as a mathematical description"),
					body: t("الموجة انتقال للطاقة دون انتقال دائم للمادة. التردد f هو عدد الدورات في الثانية، والدورة T = 1/f. السعة تعبر عن شدة الاضطراب، والطول الموجي λ هو المسافة بين قمتين متتاليتين. في الأوساط الصلبة قد توجد موجة طولية وموجة قص وسطحية، ولكل نمط سرعة مختلفة.", "A wave transfers energy without permanent material transport. Frequency f is cycles per second and period T = 1/f. Amplitude describes disturbance strength; wavelength λ is the distance between successive crests. Solids can carry longitudinal, shear and surface modes, each with a different velocity.")
				},
				{
					heading: t("المعادلة الحاكمة", "The governing equation"),
					body: t("العلاقة الأساسية هي v = f × λ. السرعة تعتمد على المادة ونمط الموجة والحرارة، وليست ثابتاً عالمياً. في الفولاذ الكربوني تقارب السرعة الطولية 5920 m/s والقصية 3240 m/s. استخدم MHz مع m/s يعطي λ بالمليمتر مباشرة بعد ضرب التردد في 10^6.", "The core relation is v = f × λ. Velocity depends on material, wave mode and temperature; it is not a universal constant. Carbon steel is about 5920 m/s longitudinal and 3240 m/s shear. Using MHz with m/s gives λ in millimetres after multiplying frequency by 10^6.")
				},
				{
					heading: t("الحد العملي للكشف", "The practical detection limit"),
					body: t("لا يمكن كشف عيب أصغر بكثير من الطول الموجي بثقة. رفع التردد يقلل λ ويحسن الفصل، لكنه يزيد التوهين والتشتت في الحبيبات الخشنة ويقلل الاختراق. اختيار التردد قرار موازنة يحدده السماكة والبنية ونوع العيب، لا قاعدة واحدة.", "Flaws much smaller than the wavelength cannot be reliably detected. Raising frequency reduces λ and improves resolution, but increases attenuation and grain scattering and reduces penetration. Frequency selection balances thickness, microstructure and flaw type; there is no single rule.")
				}
			],
			workedExample: {
				prompt: t("مسبار طولي بتردد 4 MHz في فولاذ سرعته 5920 m/s. احسب λ.", "A 4 MHz longitudinal probe in steel with velocity 5920 m/s. Calculate λ."),
				solution: t("λ = v/f = 5920 / (4 × 10^6) = 1.48 × 10^-3 m = 1.48 mm. عيب 0.5 mm أصغر من λ/3؛ قد يُكشف بإشارة ضعيفة لكن الحكم يحتاج معايرة وتكرارية.", "λ = v/f = 5920 / (4 × 10^6) = 1.48 × 10^-3 m = 1.48 mm. A 0.5 mm flaw is below λ/3; it may produce a weak signal, but judgement needs calibration and repeatability.")
			},
			exercise: {
				prompt: t("احسب الطول الموجي لموجة قص بتردد 2.25 MHz في الفولاذ (3240 m/s).", "Calculate the shear wavelength at 2.25 MHz in steel (3240 m/s)."),
				hint: t("حوّل MHz إلى Hz قبل القسمة.", "Convert MHz to Hz before dividing."),
				answer: t("λ = 3240 / (2.25 × 10^6) = 1.44 mm.", "λ = 3240 / (2.25 × 10^6) = 1.44 mm.")
			},
			quiz: quiz("phy-waves-q1", "إذا تضاعف التردد مع ثبات سرعة الصوت، ماذا يحدث للطول الموجي؟", "If frequency doubles while sound velocity is constant, what happens to wavelength?", [
				["يتضاعف", "It doubles"],
				["ينخفض إلى النصف", "It halves"],
				["لا يتغير", "It stays unchanged"],
				["يصبح صفراً", "It becomes zero"]
			], 1, "من v = f × λ، عند ثبات v فإن مضاعفة f تنصف λ.", "From v = f × λ, with v constant, doubling f halves λ."),
			quizBank: [quiz("phy-waves-q2", "ما العلاقة الصحيحة بين سرعة الموجة والتردد والطول الموجي؟", "What is the correct relationship between wave velocity, frequency and wavelength?", [
				["v = f × λ", "v = f × λ"],
				["v = f / λ", "v = f / λ"],
				["λ = v × f", "λ = v × f"],
				["f = v × λ", "f = v × λ"]
			], 0, "سرعة الموجة تساوي التردد مضروباً في الطول الموجي.", "Wave velocity equals frequency multiplied by wavelength.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-waves-q3", "إذا زاد التردد مع ثبات سرعة المادة، ماذا يحدث للطول الموجي؟", "If frequency increases while material velocity stays constant, what happens to wavelength?", [
				["يزداد", "It increases"],
				["يقل", "It decreases"],
				["يبقى ثابتاً", "It stays the same"],
				["يصبح صفراً دائماً", "It always becomes zero"]
			], 1, "من v=fλ، عند ثبات v وزيادة f يجب أن يقل λ.", "From v=fλ, with constant v and higher f, λ must decrease.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-waves",
				"nde-sound",
				"nde-materials"
			],
			prerequisiteLessonIds: [],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-waves",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Waves.", "Supporting reading: Physics — Waves.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-sound",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Sound.", "Supporting reading: Physics — Sound.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-materials",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Materials and Processes.", "Supporting reading: Physics — Materials and Processes.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 1
			},
			labId: "ut_lab"
		},
		{
			id: "phy-impedance",
			title: t("المقاومة الصوتية والانعكاس", "Acoustic impedance and reflection"),
			summary: t("لماذا يعكس الهواء معظم الصوت، ولماذا نحتاج وسيط اقتران؟", "Why air reflects most sound, and why a couplant is needed."),
			minutes: 20,
			objectives: [
				t("حساب المقاومة الصوتية Z = ρv.", "Calculate acoustic impedance Z = ρv."),
				t("تقدير معامل الانعكاس عند حد بين مادتين.", "Estimate the reflection coefficient at a material boundary."),
				t("شرح دور وسيط الاقتران ومخاطر الفجوة الهوائية.", "Explain the role of couplant and the risk of an air gap.")
			],
			sections: [
				{
					heading: t("المقاومة الصوتية", "Acoustic impedance"),
					body: t("المقاومة الصوتية Z = ρ × v، حيث ρ الكثافة وv سرعة الصوت. تقاس بوحدة Rayl (Pa·s/m). الفولاذ نحو 46 MRayl، الماء نحو 1.5 MRayl، والهواء نحو 0.0004 MRayl. اختلاف Z بين وسطين يحدد مقدار الطاقة المنعكسة والمنتظمة.", "Acoustic impedance Z = ρ × v, where ρ is density and v sound velocity, measured in Rayl (Pa·s/m). Steel is about 46 MRayl, water about 1.5 MRayl and air about 0.0004 MRayl. The impedance mismatch sets how much energy is reflected and transmitted.")
				},
				{
					heading: t("معامل الانعكاس", "Reflection coefficient"),
					body: t("عند سقوط عمودي، نسبة الطاقة المنعكسة R = ((Z2 − Z1)/(Z2 + Z1))^2. الفولاذ/الهواء يعكس تقريباً كل الطاقة، لذلك لا ينتقل الصوت دون وسيط. الفولاذ/الماء يعكس جزءاً كبيراً لكنه يسمح بمرور كافٍ للفحص. الحزمة المائلة تضيف تحويل النمط وزوايا حرجة.", "For normal incidence the reflected energy fraction is R = ((Z2 − Z1)/(Z2 + Z1))^2. Steel/air reflects nearly all energy, so sound does not enter without a couplant. Steel/water still reflects strongly but transmits enough for inspection. Angle beams add mode conversion and critical angles.")
				},
				{
					heading: t("التوهين والتشتت", "Attenuation and scattering"),
					body: t("تقل السعة مع المسافة بسبب الامتصاص والتشتت. الحبيبات الخشنة والمسامية والصدأ تخفض الإشارة وتزيد الضوضاء. لا تفسر انخفاض الإشارة كعيب قبل التحقق من الاقتران والسطح والمسافة والتردد.", "Amplitude falls with distance through absorption and scattering. Coarse grains, porosity and scale reduce signal and raise noise. Do not interpret a low signal as a flaw before checking coupling, surface, path length and frequency.")
				}
			],
			workedExample: {
				prompt: t("احسب R للطاقة عند حد فولاذ (Z=46 MRayl) وماء (Z=1.5 MRayl).", "Calculate the energy reflection R at steel (46 MRayl) to water (1.5 MRayl)."),
				solution: t("R = ((46 − 1.5)/(46 + 1.5))^2 = (44.5/47.5)^2 ≈ 0.878، أي نحو 88% انعكاس و12% انتقال. يوضح ذلك أهمية الاقتران وزاوية السقوط.", "R = ((46 − 1.5)/(46 + 1.5))^2 = (44.5/47.5)^2 ≈ 0.878, about 88% reflected and 12% transmitted. This shows why coupling and incidence angle matter.")
			},
			exercise: {
				prompt: t("احسب R عند حد ألومنيوم (Z=17 MRayl) وماء (1.5 MRayl).", "Calculate R at aluminium (17 MRayl) to water (1.5 MRayl)."),
				hint: t("استخدم نفس النسبة المربعة، ولا تخلط بين R ونسبة السعة.", "Use the same squared ratio; do not confuse R with amplitude ratio."),
				answer: t("R = ((17 − 1.5)/(17 + 1.5))^2 = (15.5/18.5)^2 ≈ 0.702، نحو 70%.", "R = ((17 − 1.5)/(17 + 1.5))^2 = (15.5/18.5)^2 ≈ 0.702, about 70%.")
			},
			quiz: quiz("phy-impedance-q1", "ما الوظيفة الأساسية لوسيط الاقتران في UT؟", "What is the main function of a couplant in UT?", [
				["زيادة سرعة الصوت في المعدن", "Increase sound velocity in the metal"],
				["إزالة الفجوة الهوائية ونقل الطاقة إلى العينة", "Remove the air gap and transmit energy into the part"],
				["تغيير تردد المسبار", "Change the probe frequency"],
				["منع الانعكاس من العيب", "Prevent reflection from flaws"]
			], 1, "الفجوة الهوائية تعكس معظم الطاقة؛ الوسيط يملأها ويحسن الانتقال.", "An air gap reflects most energy; couplant fills it and improves transmission."),
			quizBank: [quiz("phy-impedance-q2", "ما العاملان الأساسيان في حساب المقاومة الصوتية؟", "What two factors determine acoustic impedance?", [
				["الكثافة وسرعة الصوت", "Density and sound velocity"],
				["التردد والسعة", "Frequency and amplitude"],
				["الحرارة واللون", "Temperature and color"],
				["الجهد والتيار", "Voltage and current"]
			], 0, "المقاومة الصوتية Z = ρ × v.", "Acoustic impedance Z = ρ × v.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-impedance-q3", "عند حدود بين مادتين متشابهتين جداً في المقاومة الصوتية، ماذا تتوقع للانعكاس؟", "At a boundary between materials with very similar acoustic impedance, what happens to reflection?", [
				["انعكاس كبير جداً", "Very high reflection"],
				["انعكاس قليل وانتقال أكبر", "Low reflection and more transmission"],
				["لا يوجد انتقال", "No transmission"],
				["تتضاعف السرعة دائماً", "Velocity always doubles"]
			], 1, "كلما قل فرق المقاومة الصوتية قلت الطاقة المنعكسة وزادت المنقولة.", "Smaller impedance mismatch means less reflected energy and more transmission.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-sound",
				"nde-ut-couplant",
				"nde-ut-principles"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-sound",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Sound.", "Supporting reading: Physics — Sound.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-ut-couplant",
					verified: true,
					note: t("مرجع قراءة داعم: Ultrasonic — Couplant.", "Supporting reading: Ultrasonic — Couplant.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-ut-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Ultrasonic — Basic Principles.", "Supporting reading: Ultrasonic — Basic Principles.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 2
			}
		},
		{
			id: "phy-magnetism",
			title: t("المغناطيسية ومنحنى التخلفية", "Magnetism and the hysteresis loop"),
			summary: t("النفاذية والقوة القسرية والمغناطيسية المتبقية: حدود MT.", "Permeability, coercivity and retentivity: the limits of MT."),
			minutes: 20,
			objectives: [
				t("شرح النطاقات المغناطيسية ودور النفاذية.", "Explain magnetic domains and the role of permeability."),
				t("قراءة B-H loop وتحديد Hc وBr.", "Read a B-H loop and identify Hc and Br."),
				t("تحديد المواد التي يمكن فحصها بـ MT.", "Identify materials that can be examined by MT.")
			],
			sections: [
				{
					heading: t("النطاقات والنفاذية", "Domains and permeability"),
					body: t("في المواد الفيرومغناطيسية تترتب النطاقات في اتجاهات متعاكسة عند غياب المجال. تطبيق مجال خارجي يعيد ترتيبها فيكبر الفيض B. النفاذية μ = B/H، والنسبية μr = μ/μ0. الحديد والفولاذ والنيكل والكوبالت فيرومغناطيسية؛ الألومنيوم والنحاس والفولاذ الأوستنيتي ليست كذلك.", "In ferromagnetic materials, domains point in opposing directions with no applied field. An external field reorients them and increases flux B. Permeability μ = B/H and relative permeability μr = μ/μ0. Iron, steel, nickel and cobalt are ferromagnetic; aluminium, copper and austenitic stainless steel are not.")
				},
				{
					heading: t("التخلفية والقوة القسرية", "Hysteresis and coercivity"),
					body: t("عند إزالة المجال يبقى فيض متبقٍ Br، ويحتاج عكس المجال إلى Hc لإرجاع B إلى الصفر. هذه الخاصية تمكن MT من كشف العيوب، لكنها تعني أيضاً أن القطعة قد تبقى ممغنطة وتحتاج إزالة مغنطة. الحرارة فوق كوري تفقد المادة سلوكها المغناطيسي.", "When the field is removed a residual flux Br remains, and a reverse field Hc is needed to return B to zero. This enables MT flaw detection but also leaves parts magnetized and requiring demagnetization. Above the Curie temperature the material loses ferromagnetic behaviour.")
				},
				{
					heading: t("حدود الكشف", "Detection limits"),
					body: t("MT يكشف العيوب السطحية والقريبة من السطح في المواد الفيرومغناطيسية فقط. عمق الكشف يعتمد على نوع التيار وشدة المجال وهندسة الجزء. المجال يجب أن يكون قريباً من عمودي على العيب؛ لذلك تُستخدم اتجاهات مغنطة متعددة.", "MT detects surface and near-surface flaws in ferromagnetic materials only. Depth depends on current type, field strength and part geometry. The field should be roughly perpendicular to the flaw, so multiple magnetization directions are used.")
				}
			],
			workedExample: {
				prompt: t("إذا كان B=1.2 T عند H=2000 A/m، احسب μr (μ0=4π×10^-7).", "If B = 1.2 T at H = 2000 A/m, calculate μr (μ0 = 4π×10^-7)."),
				solution: t("μ = B/H = 1.2/2000 = 6×10^-4 H/m. μr = μ/μ0 = 6×10^-4/(1.257×10^-6) ≈ 477.", "μ = B/H = 1.2/2000 = 6×10^-4 H/m. μr = μ/μ0 = 6×10^-4/(1.257×10^-6) ≈ 477.")
			},
			exercise: {
				prompt: t("عند B=1.5 T وH=4000 A/m، احسب μr.", "At B = 1.5 T and H = 4000 A/m, calculate μr."),
				hint: t("μ = B/H ثم اقسم على μ0.", "Compute μ = B/H, then divide by μ0."),
				answer: t("μ = 3.75×10^-4، وμr ≈ 298.", "μ = 3.75×10^-4, so μr ≈ 298.")
			},
			quiz: quiz("phy-magnetism-q1", "أي مادة يمكن فحصها بطريقة الجسيمات المغناطيسية؟", "Which material can be examined by magnetic particle testing?", [
				["فولاذ كربوني فيرومغناطيسي", "Ferromagnetic carbon steel"],
				["ألومنيوم غير مغناطيسي", "Non-magnetic aluminium"],
				["فولاذ أوستنيتي", "Austenitic stainless steel"],
				["نحاس نقي", "Pure copper"]
			], 0, "MT يحتاج مادة فيرومغناطيسية؛ الفولاذ الكربوني كذلك، بخلاف الألومنيوم والنحاس والأوستنيتي.", "MT requires a ferromagnetic material. Carbon steel qualifies; aluminium, copper and austenitic stainless do not."),
			quizBank: [quiz("phy-magnetism-q2", "ما المقصود بالنفاذية المغناطيسية للمادة؟", "What does magnetic permeability describe?", [
				["قدرة المادة على دعم تكوّن المجال المغناطيسي", "A material's ability to support magnetic field formation"],
				["سرعة الصوت في المادة", "Sound velocity in the material"],
				["كثافة المادة فقط", "Only material density"],
				["لون سطح المادة", "Material surface color"]
			], 0, "النفاذية تصف استجابة المادة للمجال المغناطيسي.", "Permeability describes how a material responds to a magnetic field.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-magnetism-q3", "لماذا قد لا يكتشف فحص MT عيباً موازياً تماماً لخطوط الفيض؟", "Why might MT miss a flaw parallel to magnetic flux lines?", [
				["لأن العيب يصبح أكبر", "Because the flaw becomes larger"],
				["لأن تسرب الفيض يكون ضعيفاً أو معدوماً", "Because flux leakage is weak or absent"],
				["لأن الجسيمات تتبخر", "Because particles evaporate"],
				["لأن المجال لا يدخل الفولاذ", "Because field cannot enter steel"]
			], 1, "كشف MT يعتمد على تسرب الفيض عند انقطاع مكوّن مناسب لاتجاه المجال.", "MT detection depends on flux leakage when the discontinuity interrupts the field appropriately.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-magnetism",
				"nde-mt-magnetism",
				"nde-mt-principles"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Magnetism.", "Supporting reading: Physics — Magnetism.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — The Use of Magnetism in NDT.", "Supporting reading: Magnetic Particle — The Use of Magnetism in NDT.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Basic Principles.", "Supporting reading: Magnetic Particle — Basic Principles.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_2"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "phy-radiation",
			title: t("الإشعاع والتوهين وطبقة النصف", "Radiation, attenuation and half-value layer"),
			summary: t("كيف يخترق الإشعاع المادة، وكيف نحسب التعرض والمسافة؟", "How radiation penetrates matter, and how exposure and distance are calculated."),
			minutes: 22,
			objectives: [
				t("شرح التفاعلات الرئيسية للفوتونات مع المادة.", "Explain the main photon interactions with matter."),
				t("تطبيق I = I0 e^(−μx) وHVL.", "Apply I = I0 e^(−μx) and HVL."),
				t("تفسير قانون التربيع العكسي في الحماية الإشعاعية.", "Interpret the inverse-square law in radiation protection.")
			],
			sections: [
				{
					heading: t("المصادر والتفاعل", "Sources and interaction"),
					body: t("ينتج التصوير الإشعاعي فوتونات عالية الطاقة من أنبوب أشعة إكس أو نظير مشع مثل Ir-192 أو Co-60 أو Se-75. عند المرور في المادة تحدث ثلاثة تفاعلات رئيسية: الامتصاص الكهروضوئي، واستطارة كومبتون، وإنتاج الأزواج عند الطاقات العالية. اختلاف التوهين يخلق تباين الصورة.", "Industrial radiography uses high-energy photons from an X-ray tube or a radioisotope such as Ir-192, Co-60 or Se-75. Three interactions dominate: photoelectric absorption, Compton scattering and pair production at high energy. Differences in attenuation create image contrast.")
				},
				{
					heading: t("قانون التوهين", "Attenuation law"),
					body: t("I = I0 × e^(−μx) لشعاع أحادي الطاقة، حيث μ معامل التوهين الخطي وx السمك. طبقة النصف HVL = ln2/μ، وطبقة العشر TVL = ln10/μ. كل HVL تقلل الشدة إلى النصف، وكل TVL إلى العُشر. المعاملات تعتمد على المادة والطاقة.", "I = I0 × e^(−μx) for monoenergetic radiation, where μ is the linear attenuation coefficient and x is thickness. Half-value layer HVL = ln2/μ and tenth-value layer TVL = ln10/μ. Each HVL halves intensity; each TVL reduces it to one tenth. Coefficients depend on material and energy.")
				},
				{
					heading: t("المسافة والسلامة", "Distance and safety"),
					body: t("تقل شدة الإشعاع مع مربع المسافة وفق 1/r². مضاعفة المسافة تقلل المعدل إلى الربع. تستخدم أجهزة قياس المعدل والجرعة للتحقق من حدود منطقة العمل، ويجب تطبيق إجراءات المصدر المغلقة والتصاريح والمراقبة قبل أي تعرض.", "Radiation intensity follows the inverse-square law 1/r². Doubling distance reduces the rate to one quarter. Survey and personal dosimeters verify work-area limits; sealed-source procedures, permits and monitoring are required before any exposure.")
				}
			],
			workedExample: {
				prompt: t("إذا كانت HVL = 8 mm، فما نسبة الشدة بعد 24 mm؟", "If HVL = 8 mm, what intensity fraction remains after 24 mm?"),
				solution: t("عدد طبقات النصف = 24/8 = 3، فتبقى (1/2)^3 = 1/8 من الشدة الأصلية.", "The number of half-value layers is 24/8 = 3, leaving (1/2)^3 = 1/8 of the original intensity.")
			},
			exercise: {
				prompt: t("بنفس HVL، ما نسبة الشدة بعد 32 mm؟", "With the same HVL, what fraction remains after 32 mm?"),
				hint: t("اقسم السمك على HVL ثم ارفع 1/2 للأس.", "Divide thickness by HVL, then raise 1/2 to that power."),
				answer: t("32/8 = 4 طبقات، والنسبة (1/2)^4 = 1/16.", "32/8 = 4 layers, so the fraction is (1/2)^4 = 1/16.")
			},
			quiz: quiz("phy-radiation-q1", "ماذا يحدث لمعدل الجرعة إذا تضاعفت المسافة من المصدر؟", "What happens to dose rate if distance from the source doubles?", [
				["يتضاعف", "It doubles"],
				["ينخفض إلى النصف", "It halves"],
				["ينخفض إلى الربع", "It drops to one quarter"],
				["لا يتغير", "It is unchanged"]
			], 2, "قانون التربيع العكسي: المعدل يتناسب مع 1/r²، ومضاعفة r تعطي الربع.", "Inverse-square law: rate is proportional to 1/r², so doubling r gives one quarter."),
			quizBank: [quiz("phy-radiation-q2", "أي خاصية تجعل الأشعة المؤينة مفيدة في RT وخطيرة في نفس الوقت؟", "Which property makes ionizing radiation useful in RT but also hazardous?", [
				["قدرتها على اختراق المادة والتفاعل معها", "Its ability to penetrate and interact with matter"],
				["لونها المرئي", "Its visible color"],
				["انعدام طاقتها", "Its lack of energy"],
				["عدم تأثرها بالمسافة", "It is unaffected by distance"]
			], 0, "نفس القدرة على الاختراق والتفاعل تمكّن التصوير لكنها تتطلب تحكماً إشعاعياً.", "The same penetration/interaction enables imaging but requires radiation control.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-radiation-q3", "ما المبدأ الأساسي للحماية من الإشعاع؟", "What is a basic principle of radiation protection?", [
				["الزمن والمسافة والحماية", "Time, distance and shielding"],
				["السرعة والضغط والحرارة", "Speed, pressure and temperature"],
				["اللون والشكل والملمس", "Color, shape and texture"],
				["التردد والطور والسعة", "Frequency, phase and amplitude"]
			], 0, "تقليل الزمن، زيادة المسافة، واستخدام الحماية تقلل الجرعة.", "Reducing time, increasing distance, and using shielding reduce dose.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-xray",
				"nde-rt-interaction",
				"nde-rt-penetration",
				"nde-rt-safety"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-xray",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — X-Rays.", "Supporting reading: Physics — X-Rays.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-interaction",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Interaction of Radiation and Matter.", "Supporting reading: Radiography — Interaction of Radiation and Matter.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-penetration",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Depth of Penetration.", "Supporting reading: Radiography — Depth of Penetration.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-safety",
					verified: true,
					note: t("مرجع قراءة داعم: NDE Engineering — Radiation Detectors.", "Supporting reading: NDE Engineering — Radiation Detectors.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_2"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 1
			},
			labId: "rt_illuminator"
		},
		{
			id: "phy-capillary",
			title: t("الخاصية الشعرية وفحص السوائل النافذة", "Capillary action and penetrant testing"),
			summary: t("التوتر السطحي وزاوية التبلل يفسران دخول النافذ في الشق.", "Surface tension and contact angle explain penetrant ingress into cracks."),
			minutes: 18,
			objectives: [
				t("ربط التوتر السطحي وزاوية التبلل بدخول السائل.", "Relate surface tension and contact angle to liquid ingress."),
				t("تقدير ضغط الخاصية الشعرية لنصف قطر شق.", "Estimate capillary pressure for a crack radius."),
				t("شرح أثر التنظيف وجودة السطح على الحساسية.", "Explain how cleaning and surface quality affect sensitivity.")
			],
			sections: [
				{
					heading: t("التوتر السطحي والتبلل", "Surface tension and wetting"),
					body: t("تتماسك جزيئات السائل بقوى تجعل سطحه يشبه غشاءً مشدوداً. عندما تكون قوى التلاصق مع الصلادة أكبر من التماسك، تقل زاوية التبلل θ عن 90° ويُبلل السطح. النفاذ الجيد يحتاج توتراً سطحياً منخفضاً وزاوية تبلل صغيرة ونظافة سطح.", "Liquid molecules cohere, making the surface behave like a stretched membrane. When adhesion to the solid exceeds cohesion, the contact angle θ falls below 90° and the surface wets. Good penetrants need low surface tension, a small contact angle and a clean surface.")
				},
				{
					heading: t("ضغط الخاصية الشعرية", "Capillary pressure"),
					body: t("فرق الضغط الدافع تقريباً Δp = 2γ cosθ / r، حيث γ التوتر السطحي وr نصف قطر الفتحة. كلما صغر r زاد الضغط الدافع، لكن الشقوق الضيقة جداً والمغلقة قد تمنع الدخول أو التنظيف. الشقوق المفتوحة للسطح فقط هي ما يكشفه PT.", "The driving pressure is approximately Δp = 2γ cosθ / r, where γ is surface tension and r the opening radius. Smaller r gives higher driving pressure, but very tight or blocked cracks may prevent ingress or cleaning. PT only detects discontinuities open to the surface.")
				},
				{
					heading: t("من الفيزياء إلى الإجراء", "From physics to procedure"),
					body: t("تطبيق النافذ وزمن المكوث وإزالة الزائد والتجفيف والتطوير كلها خطوات تحافظ على السائل داخل الشق. الغسل المفرط أو التجفيف القوي يسحبان النافذ من العيب ويسببان نتائج كاذبة. المطوّر يعمل كضغط عكسي يسحب النافذ إلى السطح.", "Penetrant application, dwell, excess removal, drying and development all preserve liquid inside the crack. Over-washing or aggressive drying draws penetrant out and causes false results. Developer acts as a blotter, drawing penetrant back to the surface.")
				}
			],
			workedExample: {
				prompt: t("لشق نصف قطره 0.02 mm، γ=0.03 N/m، θ=0°. احسب Δp.", "For a crack radius of 0.02 mm, γ = 0.03 N/m and θ = 0°, calculate Δp."),
				solution: t("r = 2×10^-5 m. Δp = 2×0.03×1/(2×10^-5) = 3000 Pa، أي نحو 3 kPa. قيم صغيرة لكنها كافية لسائل منخفض التوتر السطحي في فتحة شعرية.", "r = 2×10^-5 m. Δp = 2×0.03×1/(2×10^-5) = 3000 Pa, about 3 kPa. Small, but sufficient for a low-surface-tension liquid in a capillary opening.")
			},
			exercise: {
				prompt: t("بنفس γ وθ، احسب Δp لنصف قطر 0.05 mm.", "With the same γ and θ, calculate Δp for a 0.05 mm radius."),
				hint: t("r = 5×10^-5 m.", "r = 5×10^-5 m."),
				answer: t("Δp = 2×0.03/(5×10^-5) = 1200 Pa، أي 1.2 kPa.", "Δp = 2×0.03/(5×10^-5) = 1200 Pa, or 1.2 kPa.")
			},
			quiz: quiz("phy-capillary-q1", "أي عيب لا يمكن لفحص السوائل النافذة كشفه؟", "Which flaw cannot be detected by liquid penetrant testing?", [
				["شرخ سطحي مفتوح", "An open surface crack"],
				["مسامية سطحية", "Surface porosity"],
				["عيب داخلي مغلق تماماً", "A fully closed internal flaw"],
				["نقص انصهار سطحي", "Surface lack of fusion"]
			], 2, "PT يعتمد على دخول السائل من السطح؛ العيب الداخلي المغلق لا يصل إليه النافذ.", "PT relies on surface entry; penetrant cannot reach a fully enclosed internal flaw."),
			quizBank: [quiz("phy-capillary-q2", "ما الشرط الأساسي لكي يعمل فحص السائل النافذ؟", "What is a basic condition for penetrant testing to work?", [
				["عيب مفتوح على السطح", "A surface-breaking discontinuity"],
				["عيب عميق تحت السطح فقط", "Only a deep subsurface flaw"],
				["مادة غير موصلة دائماً", "Always non-conductive material"],
				["مجال مغناطيسي قوي", "A strong magnetic field"]
			], 0, "PT يعتمد على دخول السائل إلى عيب مفتوح للسطح.", "PT relies on liquid entering a surface-breaking discontinuity.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("phy-capillary-q3", "كيف تؤثر نظافة السطح على فحص PT؟", "How does surface cleanliness affect PT?", [
				["لا تؤثر", "It has no effect"],
				["الأوساخ قد تمنع دخول النافذ أو تسبب دلالات مضللة", "Contamination can block penetrant entry or cause misleading indications"],
				["تزيد حساسية الفحص دائماً", "It always increases sensitivity"],
				["تلغي الحاجة للمظهر", "It removes the need for developer"]
			], 1, "التنظيف شرط أساسي قبل تطبيق النافذ.", "Cleaning is essential before penetrant application.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-capillary",
				"nde-pt-process",
				"nde-pt-penetrants"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-capillary",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Capillary Action.", "Supporting reading: Physics — Capillary Action.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-process",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Liquid Penetrant Inspection Process.", "Supporting reading: Penetrant — Liquid Penetrant Inspection Process.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-penetrants",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Penetrants.", "Supporting reading: Penetrant — Penetrants.")
				}
			],
			governance: GOV$5,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_2"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		}
	],
	standards: [
		"ASME Sec V Art. 4/6/7/9",
		"ASTM E1316",
		"ISO 9712 principles"
	],
	sourceLanding: "https://www.nde-ed.org/Physics/index.xhtml",
	limits: t("هذا مقرر فيزياء تطبيقية، وليس بديلاً عن منهج Level I/II أو تدريب معملي. الأمثلة تعليمية ولا تحدد حدود قبول أو جرعات أو إجراءات موقع.", "This is applied-physics courseware, not a Level I/II syllabus or laboratory training. Examples are educational and do not define acceptance limits, doses or site procedures.")
};
//#endregion
//#region src/data/ndeEd/physicsSupplement.ts
/**
* Supplemental foundation lessons authored for INSCO.
* They extend the common physics course without claiming certification credit.
*/
var physicsMeasurementLessons = [{
	id: "phy-measurement-uncertainty",
	curriculum: {
		disciplineId: "conventional_ndt",
		levelId: "academic",
		moduleId: "mod_c_acad_1"
	},
	title: t("القياس والمعايرة وعدم اليقين", "Measurement, calibration and uncertainty"),
	summary: t("كيف نميّز بين قراءة الجهاز والقيمة الحقيقية، وكيف نوثق صلاحية القياس؟", "Distinguish an instrument reading from the measurand and document measurement fitness."),
	minutes: 28,
	objectives: [
		t("التمييز بين الدقة والتكرارية والانحياز وعدم اليقين.", "Distinguish accuracy, repeatability, bias and uncertainty."),
		t("التحقق من حالة المعايرة ومدى القياس وملاءمة دقة الجهاز.", "Check calibration status, measurement range and instrument resolution."),
		t("تسجيل ظروف القياس والنتيجة بطريقة قابلة للتتبع.", "Record measurement conditions and results traceably.")
	],
	sections: [
		{
			heading: t("ما الذي نقيسه فعلياً؟", "What is actually being measured?"),
			body: t("ابدأ بتحديد الكمية المقاسة (Measurand) ووحدتها وطريقة القياس ونقطة القياس. قراءة شاشة الجهاز ليست وحدها دليلاً على صحة النتيجة؛ فقد تتأثر بحالة السطح، ودرجة الحرارة، وطريقة وضع المجس، والمشغل، ومدى الجهاز.", "Define the measurand, unit, measurement method and measurement location first. A displayed value alone does not establish a valid result; surface condition, temperature, probe placement, operator technique and instrument range can all affect it.")
		},
		{
			heading: t("الدقة والتكرارية والانحياز", "Accuracy, repeatability and bias"),
			body: t("الدقة تصف قرب النتيجة من القيمة المرجعية، والتكرارية تصف تقارب القراءات عند تكرار القياس في ظروف متشابهة، أما الانحياز فهو انحراف منهجي ثابت أو متغير عن المرجع. قد يعطي الجهاز قراءات متكررة جداً لكنها منحازة إذا كانت المعايرة غير صحيحة.", "Accuracy describes closeness to a reference value; repeatability describes agreement among repeated readings under similar conditions; bias is a systematic deviation from the reference. An instrument can be highly repeatable yet biased when calibration is incorrect.")
		},
		{
			heading: t("المعايرة والتحقق قبل الاستخدام", "Calibration and pre-use verification"),
			body: t("راجع رقم الجهاز وشهادة المعايرة وتاريخ الاستحقاق ونطاق المعايرة وأي قيود موثقة. نفّذ فحصاً وظيفياً أو تحققاً باستخدام مرجع مناسب وفق الإجراء المعتمد. لا تعتبر ملصق المعايرة بديلاً عن التحقق من سلامة الجهاز وملاءمته للمهمة.", "Check the instrument identity, calibration certificate, due date, calibrated range and documented limitations. Perform the functional or reference check required by the approved procedure. A calibration label does not replace checking instrument condition and suitability for the task.")
		},
		{
			heading: t("عدم اليقين والتقرير", "Uncertainty and reporting"),
			body: t("كل قياس عملي له مصادر عدم يقين، مثل دقة الجهاز، وتكرار القراءة، وظروف السطح والبيئة وطريقة القياس. لا تضف أرقاماً عشرية توحي بدقة غير موجودة. سجّل القيمة والوحدة والجهاز ومعرّفه وحالة المعايرة والطريقة والموضع وأي انحراف أو قيد مؤثر.", "Every practical measurement has uncertainty sources, including instrument resolution, reading variation, surface and environmental conditions, and method. Do not report decimal places that imply unsupported precision. Record value, unit, instrument identity, calibration status, method, location and relevant deviations.")
		}
	],
	workedExample: {
		prompt: t("أعطى مقياس سمك ثلاث قراءات: 8.42 و8.44 و8.43 mm. ما المتوسط، وهل يثبت ذلك وحده صحة السمك؟", "A thickness gauge gives 8.42, 8.44 and 8.43 mm. What is the mean, and does that alone prove the thickness is correct?"),
		solution: t("المتوسط = (8.42 + 8.44 + 8.43) / 3 = 8.43 mm. تقارب القراءات يشير إلى تكرارية جيدة في هذه المجموعة، لكنه لا يثبت صحة القياس دون التحقق من المعايرة، والسطح، والاقتران، ومدى الجهاز، والطريقة المطلوبة.", "Mean = (8.42 + 8.44 + 8.43) / 3 = 8.43 mm. The close readings suggest good repeatability in this set, but do not establish accuracy without checking calibration, surface, coupling, instrument range and the required method.")
	},
	exercise: {
		prompt: t("جهاز معاير حتى 10 mm يُستخدم لقياس موضع متوقع أن يكون 14 mm. ما الإجراء الصحيح؟", "An instrument calibrated up to 10 mm is used for a location expected to be 14 mm. What is the correct action?"),
		hint: t("قارن مجال الاستخدام بمجال المعايرة قبل قبول القراءة.", "Compare the intended use range with the calibrated range before accepting the reading."),
		answer: t("لا تعتمد القراءة خارج نطاق المعايرة الموثق. اختر جهازاً مناسب المدى أو اتبع إجراءً معتمداً يثبت صلاحية القياس.", "Do not accept a reading outside the documented calibrated range. Select a suitable instrument or follow an approved method that establishes measurement validity.")
	},
	quiz: quiz("phy-measurement-uncertainty-q1", "قراءات متقاربة جداً من جهاز لا تزال شهادة معايرته سارية لكنها خارج نطاق المعايرة. ما الاستنتاج الصحيح؟", "Readings are very close, but the instrument is being used outside its calibrated range. What is the correct conclusion?", [
		["القياس صحيح لأن القراءات متقاربة", "The measurement is valid because readings agree"],
		["التكرارية وحدها لا تثبت صلاحية القياس خارج نطاق المعايرة", "Repeatability alone does not validate use outside the calibrated range"],
		["يجب حذف جميع القراءات", "All readings must be deleted"],
		["زيادة المنازل العشرية تحل المشكلة", "More decimal places solve the problem"]
	], 1, "التكرارية لا تعالج الانحياز أو الاستخدام خارج نطاق المعايرة الموثق.", "Repeatability does not correct bias or use outside the documented calibrated range.", {
		category: "critical_thinking",
		difficulty: "medium",
		reviewStatus: "draft"
	}),
	sources: ["nde-materials"],
	prerequisiteLessonIds: ["phy-waves"],
	assumptionsAndLimits: [t("هذا الدرس لا يحدد حدود قبول أو رفض السمك؛ المرجع هو الكود والمواصفة والإجراء المعتمد.", "This lesson does not set thickness acceptance limits; use the governing code, specification and approved procedure."), t("متطلبات المعايرة والتتبع تعتمد على نظام الجودة والعقد ونوع القياس.", "Calibration and traceability requirements depend on the quality system, contract and measurement type.")],
	referenceTrace: [{
		kind: "reading_support",
		sourceId: "nde-materials",
		note: t("قراءة داعمة لمفاهيم المواد والقياس؛ يجب استكمالها بإجراء القياس المعتمد.", "Supporting reading on materials and measurement concepts; supplement it with the approved measurement procedure.")
	}],
	governance: {
		status: "draft",
		technicalReviewerRole: "NDT Level III / Metrology specialist",
		lastUpdatedAt: "2026-12-05",
		changeLog: ["2026-12-05: Initial INSCO lesson draft; technical and educational review pending."]
	}
}, {
	id: "phy-magnetism-basics",
	curriculum: {
		disciplineId: "conventional_ndt",
		levelId: "academic",
		moduleId: "mod_c_acad_2"
	},
	title: t("أساسيات المغناطيسية والخواص المغناطيسية للمواد", "Magnetism and magnetic material properties"),
	summary: t("فهم الفيض والنفاذية والاحتفاظ المغناطيسي وعلاقتها بحدود فحص MT.", "Understand flux, permeability and retentivity and how they affect MT capability."),
	minutes: 30,
	objectives: [
		t("تعريف المجال والفيض المغناطيسي وخطوط الفيض.", "Define magnetic field, magnetic flux and flux lines."),
		t("شرح النفاذية والاحتفاظ والقوة القسرية بصورة عملية.", "Explain permeability, retentivity and coercivity in practical terms."),
		t("تحديد سبب قصر MT على المواد القابلة للمغنطة ferromagnetic.", "Explain why MT is limited to ferromagnetic materials.")
	],
	sections: [
		{
			heading: t("المجال والفيض", "Field and flux"),
			body: t("المجال المغناطيسي منطقة تظهر فيها تأثيرات القوة المغناطيسية. الفيض يصف مقدار المجال المار خلال مساحة محددة، واتجاهه مهم عند تخطيط الفحص. في فحص الجسيمات المغناطيسية يجب أن يقطع المجال مستوى الانقطاع بزاوية مناسبة حتى يحدث تسرب فيض قابل لتكوين دلالة.", "A magnetic field is a region where magnetic forces act. Flux describes the field passing through a defined area, and its direction matters when planning an inspection. In magnetic particle testing, the field should cross the discontinuity plane at a suitable angle to produce detectable flux leakage.")
		},
		{
			heading: t("النفاذية والاحتفاظ والقوة القسرية", "Permeability, retentivity and coercivity"),
			body: t("النفاذية تصف سهولة استجابة المادة للمجال المغناطيسي. الاحتفاظ يصف قدرة المادة على الاحتفاظ بالمغنطة بعد إزالة المجال، والقوة القسرية ترتبط بالمجال العكسي اللازم لإزالة المغنطة المتبقية. تختلف هذه الخواص بين المواد والمعالجات الحرارية وحالة الإجهاد.", "Permeability describes how readily a material responds to a magnetic field. Retentivity describes how well it retains magnetization after the field is removed; coercivity relates to the reverse field needed to reduce residual magnetization. These properties vary with material, heat treatment and stress condition.")
		},
		{
			heading: t("لماذا لا يصلح MT لكل المعادن؟", "Why MT does not work on every metal"),
			body: t("يعتمد MT على إنشاء مجال مغناطيسي داخل الجزء وعلى تسرب الفيض عند الانقطاعات. لذلك يطبق على المواد الحديدية المغناطيسية مثل كثير من أنواع الفولاذ الكربوني والسبائكي. الألومنيوم والنحاس ومعظم أنواع الستانلس الأوستنيتي ليست مواد مناسبة لطريقة MT التقليدية؛ اختر طريقة NDT أخرى وفق الهدف والمادة.", "MT relies on establishing magnetic flux in the component and detecting leakage at discontinuities. It is therefore used on ferromagnetic materials such as many carbon and alloy steels. Aluminium, copper and most austenitic stainless steels are not suitable for conventional MT; select another NDT method based on the material and examination objective.")
		},
		{
			heading: t("اتجاه المجال وقابلية الكشف", "Field direction and detectability"),
			body: t("تكون قابلية الكشف أفضل عادة عندما يكون المجال المغناطيسي عمودياً تقريباً على اتجاه الانقطاع. إذا كان المجال موازياً للشرخ فقد يكون تسرب الفيض ضعيفاً. لهذا تستخدم اتجاهات مغنطة متعامدة أو متقاطعة وفق الإجراء، مع التحقق من كفاية المجال بمؤشر مناسب.", "Detectability is generally strongest when the magnetic field is approximately perpendicular to the discontinuity direction. If the field is parallel to a crack, leakage may be weak. Procedures therefore use perpendicular or intersecting magnetization directions and verify field adequacy with a suitable indicator.")
		}
	],
	workedExample: {
		prompt: t("فحص MT على وصلة لحام طولية أظهر دلالة ضعيفة. كان اتجاه المجال موازياً تقريباً لمحور اللحام. ما الاحتمال الذي يجب مراجعته؟", "MT on a longitudinal weld gives a weak indication. The field was approximately parallel to the weld axis. What should be reviewed?"),
		solution: t("راجع اتجاه المجال بالنسبة لاتجاه الانقطاع المتوقع. قد يكون المجال غير ملائم لإظهار شرخ موازٍ لمحور اللحام؛ اتبع الإجراء لتطبيق اتجاه مغنطة مناسب ومتقاطع، وتحقق من كفاية المجال قبل تفسير النتيجة.", "Review field direction relative to the expected discontinuity. The field may be poorly oriented to reveal a crack parallel to the weld axis; follow the procedure for a suitable intersecting magnetization direction and verify field adequacy before interpreting the result.")
	},
	exercise: {
		prompt: t("لماذا لا يمكن استخدام MT التقليدي على جزء من الألومنيوم؟", "Why can conventional MT not be used on an aluminium component?"),
		hint: t("فكر في الخاصية المغناطيسية المطلوبة لتكوين الفيض داخل الجزء.", "Consider the magnetic property required to establish flux in the component."),
		answer: t("الألومنيوم غير حديدي مغناطيسياً ولا يدعم مسار الفيض المطلوب لطريقة MT التقليدية؛ يجب اختيار طريقة مناسبة أخرى.", "Aluminium is non-ferromagnetic and does not support the flux path required for conventional MT; another suitable method must be selected.")
	},
	quiz: quiz("phy-magnetism-basics-q1", "في MT، أي علاقة اتجاهية تعطي عادة أفضل قابلية لكشف انقطاع مستوٍ؟", "In MT, which orientation usually gives the best detectability of a planar discontinuity?", [
		["المجال موازٍ تماماً لمستوى الانقطاع", "The field is exactly parallel to the discontinuity plane"],
		["المجال يقطع اتجاه الانقطاع بزاوية مناسبة", "The field crosses the discontinuity direction at a suitable angle"],
		["لا يؤثر اتجاه المجال", "Field direction has no effect"],
		["يجب إيقاف المجال قبل وضع الجسيمات دائماً", "The field must always be switched off before particle application"]
	], 1, "يجب أن يقطع المجال مستوى الانقطاع ليحدث تسرب فيض قابل للكشف.", "The field must cross the discontinuity plane to produce detectable flux leakage.", {
		category: "application",
		difficulty: "medium",
		reviewStatus: "draft"
	}),
	sources: ["nde-mt-magnetism", "nde-mt-principles"],
	prerequisiteLessonIds: ["phy-waves"],
	assumptionsAndLimits: [t("هذا درس فيزيائي تأسيسي وليس إجراء مغنطة أو تعليمات تشغيل معدات.", "This is a foundational physics lesson, not a magnetization procedure or equipment operating instruction."), t("قوة المجال واتجاهات المغنطة ومتطلبات إزالة المغنطة يجب أن تتبع الإجراء والكود المعتمدين.", "Field strength, magnetization directions and demagnetization requirements must follow the approved procedure and code.")],
	referenceTrace: [{
		kind: "reading_support",
		sourceId: "nde-mt-magnetism",
		note: t("مرجع داعم لمبادئ المغناطيسية في NDT.", "Supporting reference for magnetism in NDT.")
	}, {
		kind: "reading_support",
		sourceId: "nde-mt-principles",
		note: t("مرجع داعم لمبدأ تسرب الفيض في MT.", "Supporting reference for the flux-leakage principle in MT.")
	}],
	governance: {
		status: "draft",
		technicalReviewerRole: "MT Level III",
		lastUpdatedAt: "2026-12-05",
		changeLog: ["2026-12-05: Initial INSCO lesson draft; technical and educational review pending."]
	}
}];
//#endregion
//#region src/data/ndeEd/vt.ts
var GOV$4 = {
	status: "under_technical_review",
	technicalReviewerRole: "VT Level III",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var vtCourse = {
	id: "nde-vt",
	disciplineId: "conventional_ndt",
	code: "VT",
	level: "foundation",
	accent: "#38bdf8",
	title: t("الفحص البصري الهندسي (VT)", "Engineering Visual Testing (VT)"),
	subtitle: t("الإبصار، التباين، هندسة الوصلة، الإضاءة، والتوثيق", "Vision, contrast, weld geometry, lighting and records"),
	description: t("مقرر عملي في الفحص البصري: كيف ترى التفصيل، وكيف تقيس هندسة الوصلة، وكيف توثق النتيجة. ملاحظة إسناد: موقع nde-ed.org لا يضم وحدة VT منفصلة؛ استُخدمت صفحاته عن حدّة الإبصار والتباين والإضاءة، وأُكملت هندسة الوصلات من المنهج الأصلي لإنسكو.", "A practical visual testing course: how detail is seen, how weld geometry is measured and how results are recorded. Attribution note: nde-ed.org has no separate VT technique module; its visual-acuity, contrast and lighting pages are used, with weld geometry from INSCO’s own curriculum."),
	prerequisites: t("أساسيات القياس والوحدات. يُفضل مراجعة درس هندسة الوصلة في الكتب الدراسية.", "Measurement and units basics. Reviewing the weld-geometry textbook page is recommended."),
	outcomes: [
		t("شرح أثر حدّة الإبصار والتباين والإضاءة على القدرة على الكشف.", "Explain how visual acuity, contrast and lighting affect detection."),
		t("قياس هندسة الوصلة وتحديد مواضع القياس.", "Measure weld geometry and locate measurement points."),
		t("اختيار ظروف مشاهدة مناسبة وتوثيقها.", "Select and document suitable viewing conditions."),
		t("تسجيل دلالة بصرية مع الموقع والمقاس والمرجع.", "Record a visual indication with location, size and reference.")
	],
	lessons: [
		{
			id: "vt-perception",
			title: t("الإبصار: الحدّة والتباين والتكيف", "Vision: acuity, contrast and adaptation"),
			summary: t("العين أداة قياس؛ ما حدودها وكيف نضبطها؟", "The eye is a measurement instrument: what are its limits and how are they controlled?"),
			minutes: 18,
			objectives: [
				t("التمييز بين حدّة الإبصار وحساسية التباين.", "Distinguish visual acuity from contrast sensitivity."),
				t("شرح أثر الإضاءة والتكيف على الكشف.", "Explain the effect of lighting and adaptation on detection."),
				t("تحديد فحص الرؤية المطلوب قبل العمل.", "Identify the vision check required before work.")
			],
			sections: [
				{
					heading: t("حدّة الإبصار", "Visual acuity"),
					body: t("حدّة الإبصار هي قدرة العين على تمييز تفصيل صغير عند مسافة معينة. تُقاس غالباً بلوحات مثل Snellen أو Jaeger، وتُحدد متطلباتها في نظام التأهيل والكود. الحدّة الجيدة لا تعني بالضرورة رؤية عيب منخفض التباين؛ فالتفصيل الصغير يحتاج تبايناً كافياً.", "Visual acuity is the eye’s ability to resolve small detail at a given distance, commonly tested with Snellen or Jaeger charts and specified by the qualification scheme and code. Good acuity does not guarantee seeing a low-contrast flaw; small detail also needs sufficient contrast.")
				},
				{
					heading: t("حساسية التباين والتكيف", "Contrast sensitivity and adaptation"),
					body: t("يحدد التباين بين العيب والخلفية إمكانية رؤيته. الانتقال من ضوء ساطع إلى منطقة مظلمة يحتاج وقت تكيف، والعكس كذلك. الإبهار والانعكاسات تخفضان التباين الفعلي. لذلك تُضبط الإضاءة وتُمنع المصادر المباشرة في مجال الرؤية، ولا يُسمح بالفحص أثناء التكيف غير المكتمل.", "The contrast between flaw and background determines visibility. Moving from bright light to a dark area requires adaptation time, and vice versa. Glare and reflections reduce effective contrast. Lighting is therefore controlled and direct sources are kept out of the field of view; inspection during incomplete adaptation is not acceptable.")
				},
				{
					heading: t("حدود العين", "Limits of the eye"),
					body: t("لا يمكن للعين قياس أبعاد دقيقة دون أداة، ولا تمييز عيب تحت طبقة طلاء أو داخل معدن. بعض العيوب الخطية تُرى بزاوية أفضل من الأخرى. استخدم عدسة أو مقياساً مناسباً ووثّق التكبير ومسافة المشاهدة بدلاً من الاعتماد على الانطباع.", "The eye cannot measure dimensions precisely without a tool, nor see a flaw beneath coating or inside metal. Some linear flaws are seen better from one angle. Use an appropriate lens or gauge and record magnification and viewing distance rather than relying on impression.")
				}
			],
			workedExample: {
				prompt: t("فاحص ينتقل من الخارج نهاراً إلى خزان مظلم ويبدأ فوراً. ما الخطر؟", "An inspector moves from daylight into a dark tank and starts immediately. What is the risk?"),
				solution: t("لم يكتمل تكيف العين مع الظلام، فتنخفض حساسية التباين وتُفوت عيوب خفيفة. يلزم انتظار زمن تكيف مناسب، وضبط الإضاءة، والتحقق من الرؤية وفق الإجراء.", "The eye has not adapted to darkness, so contrast sensitivity is reduced and faint flaws may be missed. Allow suitable adaptation time, set the lighting and verify vision per the procedure.")
			},
			exercise: {
				prompt: t("اذكر عاملين غير حدّة الإبصار يؤثران على رؤية عيب بصري.", "Name two factors other than visual acuity that affect seeing a visual flaw."),
				hint: t("فكر في الإضاءة والتباين والزاوية والمسافة.", "Think about lighting, contrast, angle and distance."),
				answer: t("أي عاملين من: التباين، مستوى الإضاءة، الإبهار، زاوية المشاهدة، المسافة، التكبير، تكيف العين، نظافة السطح.", "Any two of: contrast, illumination level, glare, viewing angle, distance, magnification, eye adaptation, surface cleanliness.")
			},
			quiz: quiz("vt-perception-q1", "لماذا لا تكفي حدّة إبصار جيدة وحدها لضمان كشف عيب بصري؟", "Why is good visual acuity alone not enough to guarantee visual flaw detection?", [
				["لأن العين لا ترى الألوان", "Because the eye cannot see colour"],
				["لأن التباين والإضاءة وزاوية المشاهدة تحدد الرؤية أيضاً", "Because contrast, lighting and viewing angle also determine visibility"],
				["لأن العدسات تمنع الرؤية", "Because lenses block vision"],
				["لأن العيب دائماً داخلي", "Because the flaw is always internal"]
			], 1, "القدرة على تمييز تفصيل لا تعني رؤيته عند تباين منخفض أو إضاءة غير مناسبة.", "Resolving detail does not mean seeing it under low contrast or unsuitable lighting."),
			quizBank: [quiz("vt-perception-q2", "لماذا تعد الإضاءة عاملاً حاسماً في الفحص البصري؟", "Why is lighting critical in visual testing?", [
				["لأنها تؤثر على قدرة العين على تمييز التفاصيل والتباين", "Because it affects the eye's ability to distinguish detail and contrast"],
				["لأنها تغير نوع المعدن", "Because it changes the metal type"],
				["لأنها تلغي الحاجة للمقياس", "Because it removes the need for gauges"],
				["لأنها تزيد سمك اللحام", "Because it increases weld thickness"]
			], 0, "التباين والإضاءة يحددان ما يمكن رؤيته وقياسه بصرياً.", "Contrast and lighting determine what can be seen and measured visually.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-perception-q3", "إذا كانت الإضاءة غير كافية، ما المخاطر المحتملة؟", "If lighting is insufficient, what is a likely risk?", [
				["تفويت عيوب سطحية أو قياس خاطئ", "Missing surface flaws or making wrong measurements"],
				["تحسن دقة القياس", "Improved measurement accuracy"],
				["لا تأثير على النتيجة", "No effect on result"],
				["زيادة حساسية MT تلقائياً", "Automatic MT sensitivity increase"]
			], 0, "ضعف الإضاءة يقلل قابلية اكتشاف العيوب والتفاصيل.", "Poor lighting reduces detectability of flaws and details.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-visual-acuity",
				"nde-contrast",
				"nde-light-response"
			],
			prerequisiteLessonIds: [],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-visual-acuity",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Visual Acuity of the Human Eye.", "Supporting reading: Penetrant — Visual Acuity of the Human Eye.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-contrast",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Contrast Sensitivity.", "Supporting reading: Penetrant — Contrast Sensitivity.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-light-response",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — The Human Eye’s Response to Light.", "Supporting reading: Penetrant — The Human Eye’s Response to Light.")
				}
			],
			governance: GOV$4,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_vt"
			},
			textbook: {
				bookId: "book-vt",
				pageNumber: 1
			}
		},
		{
			id: "vt-weld-geometry",
			title: t("قياس هندسة الوصلة اللحامية", "Measuring weld joint geometry"),
			summary: t("من أين تقيس ارتفاع التاج، والإزاحة، والتأكل الحافي؟", "Where to measure cap height, Hi-Lo and undercut."),
			minutes: 22,
			objectives: [
				t("تعريف عناصر مقطع اللحام ومواضع القياس.", "Define weld cross-section features and measurement locations."),
				t("استخدام مقياس اللحام المناسب لكل قياس.", "Use the appropriate weld gauge for each measurement."),
				t("ربط القياس ببند القبول دون إصدار حكم من رقم منفرد.", "Relate measurements to acceptance clauses without judging from a single number.")
			],
			sections: [
				{
					heading: t("عناصر المقطع", "Cross-section features"),
					body: t("يتكون مقطع الوصلة من التاج والجذر والجانبين ومنطقة التأثير الحراري. يقاس ارتفاع التاج (cap height) وعرضه، والتأكل الحافي (undercut) وعمقه، والإزاحة (Hi-Lo) بين سطحين متقابلين، وزاوية إصبع القدم (toe angle). لكل بند تعريف وحدود في الكود المطبق، وقد تختلف بين الخدمات.", "A weld cross-section includes cap, root, flanks and heat-affected zone. Measure cap height and width, undercut depth, Hi-Lo offset between mating surfaces and toe angle. Each feature has a code definition and limits that can differ by service.")
				},
				{
					heading: t("الأدوات والطريقة", "Tools and method"),
					body: t("تُستخدم مقاييس مثل Cambridge gauge وHi-Lo gauge ومقياس عمق وفرجار. ثبّت المرجع على السطح الصحيح، واقرأ القيمة على المحور الصحيح، وسجل الوحدة. قِس في مواضع ممثلة وحدد أسوأ حالة بدلاً من متوسط يخفي موضعاً حرجاً. تحقق من معايرة الأداة وحالتها.", "Tools include Cambridge and Hi-Lo gauges, depth gauges and calipers. Datum the gauge on the correct surface, read the correct scale and record units. Measure representative locations and identify the worst case rather than an average that hides a critical point. Check tool condition and calibration.")
				},
				{
					heading: t("القبول ليس رقماً واحداً", "Acceptance is not one number"),
					body: t("قد يسمح الكود بتأكل حافي محدود الطول والعمق، أو يرفض أي إزاحة تتجاوز حداً محدداً. يجب معرفة نوع الوصلة والخدمة والإصدار. القياس الصحيح لا يعني القبول؛ إنما يغذي قراراً وفق معيار محدد وموقع محدد. وثّق المرجع والبند والنسخة.", "A code may allow limited undercut length and depth, or reject any offset beyond a stated limit. The joint type, service and edition must be known. A correct measurement does not mean acceptance; it feeds a decision against a specific criterion and location. Record the reference, clause and edition.")
				}
			],
			workedExample: {
				prompt: t("وصلة تناكبية بسماكة 12 mm، قياس Hi-Lo = 1.8 mm. هل تُقبل؟", "A 12 mm butt joint has a Hi-Lo reading of 1.8 mm. Is it accepted?"),
				solution: t("لا يمكن الحكم من الرقم وحده. يلزم بند الكود ونوع الخدمة والسماكة وطول الإزاحة. اذكر ذلك في التقرير واطلب المرجع المطبق؛ لا تعلن قبولاً أو رفضاً من قراءة معزولة.", "The number alone is insufficient. The code clause, service, thickness and extent are required. State this in the report and request the applicable reference; do not declare acceptance or rejection from an isolated reading.")
			},
			exercise: {
				prompt: t("اذكر ثلاثة عناصر هندسية تقاس في وصلة تناكبية.", "Name three geometric features measured on a butt weld."),
				hint: t("فكر في التاج، الإزاحة، والتأكل الحافي.", "Think cap, offset and undercut."),
				answer: t("مثل: ارتفاع التاج، عرض التاج، Hi-Lo، عمق/طول التأكل الحافي، زاوية toe، ارتفاع التقعر.", "For example: cap height, cap width, Hi-Lo, undercut depth/length, toe angle, concavity.")
			},
			quiz: quiz("vt-weld-geometry-q1", "ما الذي يجب فعله قبل إصدار حكم قبول على قياس هندسي؟", "What must be done before issuing an acceptance decision on a geometry reading?", [
				["مقارنة الرقم بمتوسط الأمثلة", "Compare the number with the average of examples"],
				["الرجوع إلى بند الكود المطبق ونوع الخدمة والإصدار", "Refer to the applicable code clause, service and edition"],
				["استخدام أكبر أداة متاحة", "Use the largest available tool"],
				["الاعتماد على رأي الفاحص فقط", "Rely only on inspector opinion"]
			], 1, "القبول يعتمد على معيار محدد وخدمة محددة، لا على الرقم وحده.", "Acceptance depends on a specific criterion and service, not a number alone."),
			quizBank: [quiz("vt-weld-geometry-q2", "أي أداة تستخدم عادة لقياس تقعر/تحدب اللحام وHi-Lo؟", "Which tool is commonly used to measure weld reinforcement and Hi-Lo?", [
				["مقياس لحام مثل Cambridge gauge", "A weld gauge such as a Cambridge gauge"],
				["مسبار UT فقط", "Only a UT probe"],
				["مقياس إشعاع", "Radiation meter"],
				["ميزان حرارة", "Thermometer"]
			], 0, "مقاييس اللحام مصممة لقياسات هندسة الوصلة.", "Weld gauges are designed for joint geometry measurements.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-weld-geometry-q3", "لماذا يجب تسجيل الوحدة والمرجع عند قياس Hi-Lo؟", "Why must units and datum be recorded when measuring Hi-Lo?", [
				["لأن القراءة بدون مرجع ووحدة غير قابلة للتفسير أو التتبع", "Because a reading without datum and unit cannot be interpreted or traced"],
				["لأن الكود يمنع القياس", "Because code forbids measurement"],
				["لتغيير نتيجة القياس", "To change the measurement result"],
				["لإلغاء الحاجة للتقرير", "To avoid reporting"]
			], 0, "التتبع يعتمد على ما تم قياسه، كيف، وبأي وحدة.", "Traceability depends on what was measured, how, and in which unit.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: ["asnt-vt", "nde-materials"],
			prerequisiteLessonIds: ["vt-perception"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [{
				kind: "reading_support",
				sourceId: "asnt-vt",
				verified: true,
				note: t("مرجع قراءة داعم: Visual Testing — method overview.", "Supporting reading: Visual Testing — method overview.")
			}, {
				kind: "reading_support",
				sourceId: "nde-materials",
				verified: true,
				note: t("مرجع قراءة داعم: Physics — Materials and Processes.", "Supporting reading: Physics — Materials and Processes.")
			}],
			governance: GOV$4,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "academic",
				moduleId: "mod_c_acad_vt"
			},
			textbook: {
				bookId: "book-vt",
				pageNumber: 2
			},
			labId: "weld_inspector_gauge"
		},
		{
			id: "vt-lighting-surface",
			title: t("الإضاءة والسطح والفحص البصري البعيد", "Lighting, surface condition and remote visual inspection"),
			summary: t("ظروف المشاهدة تحدد ما إذا كان العيب مرئياً أصلاً.", "Viewing conditions determine whether a flaw is visible at all."),
			minutes: 18,
			objectives: [
				t("تحديد متطلبات الإضاءة والزاوية والمسافة.", "Specify lighting, angle and distance requirements."),
				t("شرح أثر تجهيز السطح والتلوث على الفحص.", "Explain how surface preparation and contamination affect inspection."),
				t("تقييد استخدام RVI وحدود دقة الصورة.", "State the limits of RVI and image resolution.")
			],
			sections: [
				{
					heading: t("إضاءة قابلة للقياس", "Measurable lighting"),
					body: t("تحدد المواصفة شدة الإضاءة عند السطح وحدود التباين. استخدم مقياس إضاءة معايراً وسجل القيمة والموضع. الضوء المنتشر يقلل الإبهار، بينما الضوء الجانبي يبرز النتوءات والخدوش. لا تعتمد على «الرؤية واضحة» كوصف بديل عن قياس.", "Specifications define surface illuminance and contrast requirements. Use a calibrated light meter, record the value and location. Diffuse light reduces glare while grazing light accentuates ridges and scratches. “Clearly visible” is not a substitute for measurement.")
				},
				{
					heading: t("السطح قبل العين", "Surface before eye"),
					body: t("الطلاء والزيت والصدأ والغبار تخفي العيوب وتغير التباين. يجب تنظيف السطح وفق الإجراء وإزالة ما يعوق الرؤية، مع الانتباه إلى أن التنظيف قد يغير حالة السطح المطلوب تقييمها. حدد ما إذا كان الفحص قبل أو بعد الطلاء وماذا يقبل الكود.", "Paint, oil, scale and dust hide flaws and alter contrast. Clean per procedure and remove obstructions, while noting that cleaning may change the surface state being assessed. Establish whether inspection is before or after coating and what the code permits.")
				},
				{
					heading: t("الفحص البعيد (RVI)", "Remote visual inspection (RVI)"),
					body: t("البورسكوب والكاميرا يسمحان بالوصول إلى مناطق ضيقة، لكن دقة الصورة والإضاءة والمسافة البؤرية تحدد ما يمكن رؤيته. يجب توثيق الطراز والمجال المرئي والتكبير ومصدر الإضاءة. الصورة الرقمية قد تُحسّن أو تُشوّه؛ لا تعالج الصورة بشكل يخفي دلالة.", "Borescopes and cameras reach confined areas, but resolution, lighting and working distance define what can be seen. Record the model, field of view, magnification and light source. Digital images can enhance or distort; do not process an image in a way that hides an indication.")
				}
			],
			workedExample: {
				prompt: t("صورة RVI تظهر خطاً داكناً، لكن الإضاءة مشبعة في الجزء العلوي. ما الخطوة؟", "An RVI image shows a dark line, but the upper area is overexposed. What next?"),
				solution: t("لا تُقيّم الخط من صورة غير مضبوطة. أعد التصوير بإضاءة مناسبة وزوايا مختلفة، وثبّت المسافة والتكبير، وقارن بصورة مرجعية. إن بقي الاحتمال، استخدم طريقة سطحية مكملة مثل PT أو MT حسب المادة.", "Do not assess the line from an improperly exposed image. Re-image with suitable lighting and different angles, fix distance and magnification, and compare with a reference. If the doubt remains, use a complementary surface method such as PT or MT as appropriate.")
			},
			exercise: {
				prompt: t("اذكر ثلاثة بيانات يجب تسجيلها مع صورة RVI.", "Name three data items to record with an RVI image."),
				hint: t("فكر في الجهاز والمسافة والتكبير والإضاءة والموقع.", "Think device, distance, magnification, lighting and location."),
				answer: t("مثل: الجهاز/العدسة، المسافة، التكبير أو مجال الرؤية، الإضاءة، الموقع، الزاوية، مرجع القياس.", "For example: device/lens, distance, magnification or field of view, lighting, location, angle, measurement reference.")
			},
			quiz: quiz("vt-lighting-surface-q1", "أي إجراء يحسن موثوقية الفحص البصري؟", "Which action improves the reliability of visual inspection?", [
				["الاعتماد على ضوء الهاتف", "Relying on a phone light"],
				["قياس الإضاءة وتسجيلها وضبط الزاوية والمسافة", "Measuring and recording illumination and controlling angle and distance"],
				["تنظيف السطح بعد الحكم فقط", "Cleaning only after judging"],
				["استخدام أعلى تكبير دائماً", "Always using maximum magnification"]
			], 1, "ظروف المشاهدة القابلة للقياس والتوثيق تجعل النتيجة قابلة للتكرار.", "Measurable, documented viewing conditions make the result repeatable."),
			quizBank: [quiz("vt-lighting-surface-q2", "ما الذي قد يخفيه سطح خشن أو ملون بشكل سيئ أثناء VT؟", "What can a rough or poorly conditioned surface hide during VT?", [
				["شقوق سطحية دقيقة أو دلالات صغيرة", "Fine surface cracks or small indications"],
				["عيوب تحت سطحية عميقة دائماً", "Always deep subsurface flaws"],
				["تركيب المادة الكيميائي", "Chemical composition"],
				["سرعة الموجة الصوتية", "Sound velocity"]
			], 0, "حالة السطح تؤثر مباشرة على إمكانية الرؤية.", "Surface condition directly affects visibility.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-lighting-surface-q3", "متى يكون التنظيف أو التحضير الإضافي ضرورياً قبل VT؟", "When is additional cleaning/preparation necessary before VT?", [
				["عندما تمنع الصدأ أو الطلاء أو الأوساخ رؤية منطقة الفحص", "When rust, paint or contamination prevents viewing the inspection area"],
				["دائماً غير مطلوب", "Never required"],
				["فقط بعد الإصلاح الإشعاعي", "Only after radiographic repair"],
				["عند استخدام UT فقط", "Only when using UT"]
			], 0, "لا يمكن تقييم ما لا يمكن رؤيته بوضوح.", "You cannot evaluate what cannot be clearly seen.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-lighting",
				"nde-light-response",
				"nde-materials"
			],
			prerequisiteLessonIds: ["vt-perception"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-lighting",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Lighting.", "Supporting reading: Penetrant — Quality Control of Lighting.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-light-response",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — The Human Eye’s Response to Light.", "Supporting reading: Penetrant — The Human Eye’s Response to Light.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-materials",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Materials and Processes.", "Supporting reading: Physics — Materials and Processes.")
				}
			],
			governance: GOV$4,
			textbook: {
				bookId: "book-vt",
				pageNumber: 3
			},
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_vt"
			}
		},
		{
			id: "vt-records",
			title: t("التوثيق والدلالات الكاذبة والتحقق", "Records, false indications and verification"),
			summary: t("كيف تتحول الملاحظة إلى سجل يمكن الدفاع عنه؟", "How an observation becomes a defensible record."),
			minutes: 18,
			objectives: [
				t("بناء سجل فحص بصري مكتمل.", "Build a complete visual inspection record."),
				t("تمييز الدلالة الحقيقية من الكاذبة.", "Distinguish true from false indications."),
				t("اختيار طريقة مكملة عند الحاجة.", "Select a complementary method when needed.")
			],
			sections: [
				{
					heading: t("عناصر السجل", "Record content"),
					body: t("يشمل السجل هوية القطعة والموقع ونوع الوصلة والسطح والظروف والإضاءة والأداة والإصدار والمعيار والمشاهدات والمقاسات والصور. يجب أن يسمح لشخص آخر بإعادة الفحص عند نفس الموضع. الصور تحتاج مرجعاً للمقياس والاتجاه.", "A record includes part identity, location, joint type, surface, conditions, lighting, tools, edition, criterion, observations, dimensions and images. Another person should be able to repeat the examination at the same location. Images need a scale and orientation reference.")
				},
				{
					heading: t("الدلالات الكاذبة", "False indications"),
					body: t("قد تشبه الخدوش وآثار الأدوات وحدود الطلاء والانعكاسات شروخاً. غيّر زاوية الإضاءة وفحص السطح بعد التنظيف واستخدم التكبير. لا تسجل «شرخ» بناءً على مظهر واحد؛ سجل «دلالة خطية تحتاج تحققاً» ثم استخدم طريقة مناسبة.", "Scratches, tool marks, coating edges and reflections can resemble cracks. Change lighting angle, inspect after cleaning and use magnification. Do not record “crack” from one appearance; record “linear indication requiring verification” and apply an appropriate method.")
				},
				{
					heading: t("الطريقة المكملة", "Complementary method"),
					body: t("VT يكشف السطح فقط. إذا كان العيب مشتبهاً به تحت السطح أو داخل weld، فاستخدم UT أو RT. إذا كان سطحياً في مادة غير مغناطيسية، فقد يكون PT مناسباً. اختيار الطريقة يعتمد على المادة والهندسة ونوع العيب والكود، لا على التفضيل.", "VT sees surfaces only. If a flaw may be subsurface or internal to the weld, use UT or RT. For a surface flaw in a non-magnetic material, PT may be suitable. Method choice depends on material, geometry, flaw type and code, not preference.")
				}
			],
			workedExample: {
				prompt: t("ملاحظة خطية عند toe weld في فولاذ كربوني، والزاوية الثانية لا تظهرها. ما التسجيل؟", "A linear mark at a carbon-steel weld toe is not seen from a second angle. How do you record it?"),
				solution: t("سجل الموقع والمقاس والزاوية والإضاءة، واذكر أنها دلالة غير مؤكدة. أعد التنظيف وافحص بالتكبير، ثم استخدم MT للتحقق من العيب السطحي/القريب من السطح وفق الإجراء.", "Record location, size, angle and lighting, and state that it is unconfirmed. Re-clean, inspect with magnification, then use MT to verify a surface/near-surface flaw per procedure.")
			},
			exercise: {
				prompt: t("اذكر عنصرين يجب أن يتضمنا في صورة توثيق لعيب.", "Name two items that must accompany a flaw photograph."),
				hint: t("كيف تعرف الحجم والموقع لاحقاً؟", "How would you know size and location later?"),
				answer: t("مقياس أو مرجع أبعاد، وموقع/اتجاه واضح، مع تاريخ ومعرّف القطعة.", "A scale or dimensional reference, and a clear location/orientation, plus date and part ID.")
			},
			quiz: quiz("vt-records-q1", "ما أفضل وصف لدلالة بصرية غير مؤكدة؟", "What is the best description of an unconfirmed visual indication?", [
				["شرخ مؤكد", "Confirmed crack"],
				["عيب مرفوض", "Rejectable defect"],
				["دلالة خطية تحتاج تحققاً", "Linear indication requiring verification"],
				["لا شيء، تُهمل", "Nothing; ignore it"]
			], 2, "الوصف الأمين يحفظ المعلومة دون تجاوز الأدلة، ثم يوجه التحقق.", "An honest description preserves the observation without overclaiming and directs verification."),
			quizBank: [quiz("vt-records-q2", "ما أقل عناصر التوثيق البصري الجيد؟", "What are minimum elements of good visual inspection documentation?", [
				["الموقع، الحالة/الملاحظة، القياس، الصور/المرجع، والتاريخ/المفتش", "Location, observation, measurement, photo/reference, and date/inspector"],
				["اللون فقط", "Color only"],
				["رأي شخصي بدون بيانات", "Personal opinion without data"],
				["اسم الجهاز فقط", "Only instrument name"]
			], 0, "التوثيق الجيد يسمح بإعادة الفهم والمراجعة.", "Good documentation allows review and traceability.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("vt-records-q3", "لماذا لا ينبغي إصدار قرار قبول كودي دون مرجع الإصدار والفقرة؟", "Why should a code acceptance decision not be issued without edition/clause reference?", [
				["لأن متطلبات القبول تعتمد على الكود والإصدار والنطاق", "Because acceptance requirements depend on code, edition and scope"],
				["لأن الصور غير مسموحة", "Because photos are not allowed"],
				["لأن VT لا يحتاج معياراً أبداً", "Because VT never needs a standard"],
				["لأن التقرير يجب أن يكون قصيراً", "Because report must be short"]
			], 0, "قرار القبول قرار معياري/إجرائي ويجب أن يكون قابلاً للتتبع.", "Acceptance is a code/procedure decision and must be traceable.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-visual-acuity",
				"asnt-vt",
				"nde-pt-defect"
			],
			prerequisiteLessonIds: ["vt-weld-geometry", "vt-lighting-surface"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-visual-acuity",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Visual Acuity of the Human Eye.", "Supporting reading: Penetrant — Visual Acuity of the Human Eye.")
				},
				{
					kind: "reading_support",
					sourceId: "asnt-vt",
					verified: true,
					note: t("مرجع قراءة داعم: Visual Testing — method overview.", "Supporting reading: Visual Testing — method overview.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-defect",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Nature of the Defect.", "Supporting reading: Penetrant — Nature of the Defect.")
				}
			],
			governance: GOV$4,
			textbook: {
				bookId: "book-vt",
				pageNumber: 4
			},
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_vt"
			}
		}
	],
	standards: [
		"ASME Sec V Art. 9",
		"AWS D1.1 visual acceptance",
		"API 1104 visual acceptance"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/PenetrantTest/Introduction/visualacuity.xhtml",
	limits: t("لا يمنح المقرر صفة فاحص VT مؤهل. لا تغطي الأمثلة كل معايير القبول ولا تحل محل نسخة الكود أو تدريب العين والقياس العملي.", "This course does not qualify a VT inspector. Examples do not cover every acceptance criterion and do not replace the code edition or practical eye and measurement training.")
};
//#endregion
//#region src/data/ndeEd/pt.ts
var GOV$3 = {
	status: "under_technical_review",
	technicalReviewerRole: "PT Level III",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var ptCourse = {
	id: "nde-pt",
	disciplineId: "conventional_ndt",
	code: "PT",
	level: "foundation",
	accent: "#f472b6",
	title: t("السوائل النافذة (PT)", "Liquid Penetrant Testing (PT)"),
	subtitle: t("المبدأ، المواد، الضبط، التطبيق، والتفسير", "Principle, materials, control, application and interpretation"),
	description: t("مقرر كامل لطريقة السوائل النافذة: كيف يدخل النافذ في الشق، كيف تختار العائلة والمطوّر، كيف تضبط الحرارة والزمن والغسل، وكيف تفسر الدلالة دون تهويل. مبني على هيكل موضوعات nde-ed.org بصياغة وأمثلة أصلية.", "A complete liquid penetrant course: how penetrant enters a crack, how to select the family and developer, how to control temperature, time and washing, and how to interpret indications without overclaiming. Topic structure follows nde-ed.org with original wording and examples."),
	prerequisites: t("أساسيات الخاصية الشعرية وقياس الحرارة. يُفضل قراءة درس phy-capillary.", "Capillary action and temperature measurement basics. Completing phy-capillary is recommended."),
	outcomes: [
		t("شرح خطوات PT الست وربط كل خطوة بجودة النتيجة.", "Explain the six PT steps and link each to result quality."),
		t("اختيار نوع النافذ وطريقة الإزالة والمطوّر لحالة محددة.", "Select penetrant type, removal method and developer for a case."),
		t("ضبط الحرارة والمكوث والغسل والتجفيف والإضاءة وفق الإجراء.", "Control temperature, dwell, washing, drying and lighting per procedure."),
		t("تمييز الدلالة الحقيقية من الكاذبة وتسجيلها.", "Distinguish true from false indications and record them.")
	],
	lessons: [
		{
			id: "pt-principles",
			title: t("مبدأ العملية وخطواتها الست", "The process and its six steps"),
			summary: t("من التجويف الشعري إلى دلالة مرئية.", "From capillary entry to a visible indication."),
			minutes: 18,
			objectives: [
				t("ترتيب خطوات PT وتفسير هدف كل خطوة.", "Order PT steps and explain each purpose."),
				t("تحديد أنواع العيوب التي تكشفها الطريقة.", "Identify flaw types the method detects."),
				t("شرح لماذا الإزالة المفرطة أو الناقصة تفسد النتيجة.", "Explain why under- or over-removal ruins the result.")
			],
			sections: [
				{
					heading: t("التسلسل", "The sequence"),
					body: t("التسلسل المعتاد: تنظيف أولي، تطبيق النافذ، مكوث، إزالة الزائد، تجفيف، تطبيق المطوّر، مشاهدة وتفسير، ثم تنظيف لاحق. كل خطوة تحفظ أو تدمر ما قبلها. إذا لم يُنظف السطح، دخل النافذ في التلوث بدلاً من الشق؛ وإذا غُسل بقوة، خرج النافذ من العيب.", "The usual sequence is pre-cleaning, penetrant application, dwell, excess removal, drying, developer application, observation and interpretation, then post-cleaning. Each step preserves or destroys the previous one. Poor cleaning lets penetrant enter contamination instead of a crack; aggressive washing removes it from the flaw.")
				},
				{
					heading: t("ما الذي يُكشف", "What is detected"),
					body: t("PT يكشف العيوب المفتوحة للسطح في المواد غير المسامية: الشروخ، المسامية السطحية، نقص الانصهار السطحي، والتشققات الحرارية. لا يكشف العيوب الداخلية المغلقة. المواد المسامية مثل البطانة الخزفية أو السباكة الخشنة قد تحتاج طريقة مختلفة أو ضبطاً خاصاً.", "PT detects surface-breaking flaws in non-porous materials: cracks, surface porosity, surface lack of fusion and heat-affected cracking. It does not detect closed internal flaws. Porous materials such as ceramic coatings or coarse castings may need another method or special control.")
				},
				{
					heading: t("المقايضة بين الحساسية والضوضاء", "Sensitivity versus noise"),
					body: t("نافذ عالي الحساسية يكشف عيوباً أدق لكنه قد يبرز خشونة السطح والخدوش كدلالات كاذبة. الإنارة القوية والمطوّر الرقيق قد يزيدان التباين، لكنهما لا يصلحان سطحاً سيئاً. الإجراء يحدد العائلة والمستوى، لا «الأقوى دائماً».", "A high-sensitivity penetrant reveals finer flaws but may highlight surface roughness and scratches as false indications. Strong lighting and a thin developer can raise contrast but cannot rescue a poor surface. The procedure defines the family and level; “strongest” is not always best.")
				}
			],
			workedExample: {
				prompt: t("قطعة بها صدأ سطحي وطلاء جزئي. ابدأ من أين؟", "A part has surface rust and partial coating. Where do you start?"),
				solution: t("ابدأ بالتنظيف وإزالة ما يعوق وصول النافذ، مع التحقق من أن التنظيف لا يغير الحالة المطلوب تقييمها. بعد التجفيف طبق النافذ ثم اتبع المكوث والإزالة والتطوير وفق الإجراء. وثّق حالة السطح قبل الفحص.", "Start by cleaning and removing what blocks penetrant access, verifying cleaning does not change the condition to be assessed. Dry, apply penetrant, then follow dwell, removal and development per procedure. Record the surface condition before testing.")
			},
			exercise: {
				prompt: t("اذكر الخطوة التي تسبق تطبيق المطوّر ولماذا.", "Name the step before developer application and why."),
				hint: t("ماذا يحدث لو بقي الماء أو النافذ الزائد؟", "What happens if water or excess penetrant remains?"),
				answer: t("التجفيف (بعد إزالة النافذ الزائد والغسل). الرطوبة الزائدة تخفف المطوّر وتفسد تكوّن الطبقة وتسبب دلالات كاذبة.", "Drying (after excess removal and washing). Excess moisture dilutes developer, disrupts the layer and causes false indications.")
			},
			quiz: quiz("pt-principles-q1", "أي عيب لا يكشفه PT؟", "Which flaw does PT not detect?", [
				["شرخ سطحي مفتوح", "An open surface crack"],
				["نقص انصهار سطحي", "Surface lack of fusion"],
				["عيب داخلي مغلق", "A closed internal flaw"],
				["مسامية سطحية", "Surface porosity"]
			], 2, "PT يحتاج مساراً من السطح إلى العيب؛ العيب الداخلي المغلق غير قابل للوصول.", "PT needs a path from the surface; a closed internal flaw is unreachable."),
			quizBank: [quiz("pt-principles-q2", "لماذا لا يصلح PT للكشف عن عيوب تحت السطح غير المفتوحة؟", "Why is PT unsuitable for subsurface flaws that are not surface-breaking?", [
				["لأن النافذ يحتاج مساراً مفتوحاً للدخول", "Because penetrant needs an open path to enter"],
				["لأن النافذ مغناطيسي", "Because penetrant is magnetic"],
				["لأن PT يستخدم إشعاعاً", "Because PT uses radiation"],
				["لأن السطح دائماً شفاف", "Because surface is always transparent"]
			], 0, "خاصية PT تعتمد على الفتح السطحي.", "PT depends on surface-breaking openings.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-principles-q3", "ما الخطر من الحكم على عمق العيب من دلالة PT؟", "What is the risk of judging flaw depth from a PT indication?", [
				["PT لا يقيس العمق؛ الدلالة السطحية قد لا تمثل الحجم الداخلي", "PT does not measure depth; surface indication may not represent internal size"],
				["PT يعطي عمقاً دقيقاً دائماً", "PT always gives exact depth"],
				["العمق يُقاس باللون فقط", "Depth is measured by color only"],
				["لا يوجد خطر", "There is no risk"]
			], 0, "PT طريقة سطحية للكشف، لا لتحديد العمق الداخلي.", "PT is a surface detection method, not an internal depth sizing method.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-process",
				"nde-pt-proscons",
				"nde-capillary"
			],
			prerequisiteLessonIds: ["phy-capillary"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-process",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Liquid Penetrant Inspection Process.", "Supporting reading: Penetrant — Liquid Penetrant Inspection Process.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-proscons",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Advantages and Disadvantages.", "Supporting reading: Penetrant — Advantages and Disadvantages.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-capillary",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Capillary Action.", "Supporting reading: Physics — Capillary Action.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_pt"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "pt-materials",
			title: t("النافذ والمستحلب والمطوّر", "Penetrant, emulsifier and developer"),
			summary: t("عائلات المواد وكيف تختار منها.", "Material families and how to choose among them."),
			minutes: 20,
			objectives: [
				t("التمييز بين النافذ المرئي والفلوري.", "Distinguish visible from fluorescent penetrant."),
				t("شرح طرق الإزالة المائية والزيتية والمذيبة.", "Explain water-washable, post-emulsifiable and solvent removal."),
				t("اختيار المطوّر المناسب لخشونة السطح.", "Select a developer suitable for the surface roughness.")
			],
			sections: [
				{
					heading: t("النافذ", "The penetrant"),
					body: t("النافذ المرئي يعتمد على لون قوي في الضوء الأبيض، والفلوري يعتمد على إصدار ضوء تحت UV-A. الفلوري عادة أعلى حساسية لكنه يحتاج غرفة مظلمة وفحصاً بالضوء الأسود. تُصنف النوافذ حسب الحساسية والطريقة، وتحدد المواصفة المستويات المقبولة.", "Visible penetrant relies on strong colour under white light; fluorescent penetrant emits under UV-A. Fluorescent usually offers higher sensitivity but needs a darkened area and black-light inspection. Penetrants are classified by sensitivity and method, with acceptable levels defined by the specification.")
				},
				{
					heading: t("الإزالة", "Removal"),
					body: t("المائي يُغسل مباشرة، والزيتي (post-emulsifiable) يحتاج مستحلباً قبل الغسل، والمذيب يُزال بالمسح. المستحلب الدهني أو المائي يجب أن يطبق بتركيز وزمن محددين؛ الإفراط في المستحلب يجعل النافذ قابلاً للغسل من داخل العيب أيضاً. المذيبة قد تترك بقايا وتؤثر على المطوّر.", "Water-washable penetrant is rinsed directly; post-emulsifiable penetrant needs an emulsifier before rinsing; solvent-removable is wiped. Emulsifier concentration and time must be controlled; over-emulsification makes penetrant wash out of the flaw itself. Solvents may leave residue and affect the developer.")
				},
				{
					heading: t("المطوّر", "The developer"),
					body: t("المطوّر الجاف والذواب في الماء والمعلق في الماء وغير المائي (مذيب) تختلف في السماكة والتباين وسهولة التطبيق. المطوّر الرقيق يزيد الحساسية لكنه قد لا يغطي خشونة عالية؛ الطبقة السميكة تخفي التفاصيل. اختر وفق الإجراء واختبر على عينة مرجعية.", "Dry powder, water-soluble, water-suspendible and non-aqueous (solvent) developers differ in thickness, contrast and ease of application. A thin film raises sensitivity but may not cover rough surfaces; a thick layer hides detail. Select per procedure and verify on a reference sample.")
				}
			],
			workedExample: {
				prompt: t("سبيكة مصقولة تريد أعلى حساسية، وخزان له سطح خشن. هل تختار نفس النظام؟", "A polished alloy needs maximum sensitivity; a tank has a rough surface. Same system?"),
				solution: t("ليس بالضرورة. المصقولة قد تناسب نافذاً فلورياً عالي الحساسية ومطوّراً رقيقاً، بينما الخشنة قد تحتاج مطوّراً أكثر سماكة/تغطية وتقليلاً للضوضاء. تحقق من حساسية النظام على عيب مرجعي بدلاً من الافتراض.", "Not necessarily. The polished part may suit high-sensitivity fluorescent penetrant and a thin developer, while the rough tank may need fuller developer coverage and noise control. Verify system sensitivity on a reference defect rather than assuming.")
			},
			exercise: {
				prompt: t("متى تحتاج مستحلباً في PT؟", "When is an emulsifier needed in PT?"),
				hint: t("فكر في النافذ الزيتي/القابل للإزالة بعد الاستحلاب.", "Think of post-emulsifiable penetrant."),
				answer: t("عند استخدام نافذ post-emulsifiable: يُطبق المستحلب بعد المكوث وقبل الغسل ليجعل النافذ الزائد قابلاً للإزالة.", "When using post-emulsifiable penetrant: apply emulsifier after dwell and before rinsing to make excess penetrant removable.")
			},
			quiz: quiz("pt-materials-q1", "ما وظيفة المطوّر؟", "What is the function of the developer?", [
				["زيادة دخول النافذ إلى الشق", "Increase penetrant ingress into the crack"],
				["سحب النافذ المحبوس إلى السطح لتكوين دلالة مرئية", "Draw trapped penetrant to the surface to form a visible indication"],
				["إزالة النافذ الزائد", "Remove excess penetrant"],
				["تبريد السطح", "Cool the surface"]
			], 1, "المطوّر يعمل كضاغط/ماص يسحب النافذ من العيب ويشكل طبقة ذات تباين.", "Developer acts as a blotter, drawing penetrant from the flaw into a contrasting layer."),
			quizBank: [quiz("pt-materials-q2", "ما دور المظهر (Developer) في PT؟", "What is the role of developer in PT?", [
				["سحب النافذ من العيب وتكوين دلالة مرئية", "Draw penetrant from discontinuity and form a visible indication"],
				["تنظيف السطح قبل النافذ", "Clean surface before penetrant"],
				["مغنطة القطعة", "Magnetize the part"],
				["قياس السمك", "Measure thickness"]
			], 0, "المظهر يساعد على إبراز الدلالة.", "Developer helps make the indication visible.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-materials-q3", "ماذا يحدث عند إزالة زائدة للنافذ؟", "What can happen with over-removal of penetrant?", [
				["إزالة النافذ من العيب وإضعاف/فقد الدلالة", "Removing penetrant from flaw and weakening/losing indication"],
				["زيادة الدلالة دائماً", "Always increasing indication"],
				["تحسين الحساسية دائماً", "Always improving sensitivity"],
				["لا تأثير", "No effect"]
			], 0, "الغسل الزائد قد يقلل حساسية الكشف.", "Over-washing can reduce detection sensitivity.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-penetrants",
				"nde-pt-developers",
				"nde-pt-emulsifiers",
				"nde-pt-removal"
			],
			prerequisiteLessonIds: ["pt-principles"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-penetrants",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Penetrants.", "Supporting reading: Penetrant — Penetrants.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-developers",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Developers.", "Supporting reading: Penetrant — Developers.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-emulsifiers",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Emulsifiers.", "Supporting reading: Penetrant — Emulsifiers.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-removal",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Removal Process.", "Supporting reading: Penetrant — Removal Process.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_pt"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 2
			}
		},
		{
			id: "pt-control",
			title: t("ضبط العملية: الحرارة والزمن والغسل والإضاءة", "Process control: temperature, time, washing and light"),
			summary: t("المتغيرات التي تصنع الفرق بين نتيجة موثوقة وضياع وقت.", "Variables that separate a reliable result from wasted effort."),
			minutes: 22,
			objectives: [
				t("تحديد الحرارة والزمن المطلوبين وفق الإجراء.", "Determine temperature and time requirements per procedure."),
				t("شرح مخاطر الغسل الزائد والتجفيف القوي.", "Explain the risks of over-washing and aggressive drying."),
				t("التحقق من الإضاءة وكفاءة النظام.", "Verify lighting and system performance.")
			],
			sections: [
				{
					heading: t("الحرارة والزمن", "Temperature and time"),
					body: t("تؤثر حرارة السطح والمواد في لزوجة النافذ وسرعة الدخول والتبخير. المواصفات تحدد نطاقاً مسموحاً؛ خارج النطاق قد يصبح النافذ لزجاً أو يتبخر بسرعة. زمن المكوث يبدأ من تغطية السطح ويحدده الإجراء ونوع العيب. لا تقصّر الزمن لتسريع العمل.", "Surface and material temperature affect penetrant viscosity, ingress rate and evaporation. Specifications define an acceptable range; outside it penetrant may become too viscous or evaporate quickly. Dwell starts when the surface is covered and is set by procedure and flaw type. Do not shorten it to save time.")
				},
				{
					heading: t("الغسل والتجفيف", "Washing and drying"),
					body: t("الغسل بالماء يهدف لإزالة النافذ السطحي فقط. ضغط مرتفع أو مسافة قريبة أو زمن طويل يسحب النافذ من العيب. التجفيف بتيار ساخن قوي قد يطرده أيضاً ويشقق طبقة المطوّر. استخدم الضغط والزمن والحرارة المحددة، وافحص تحت نفس ظروف الإضاءة.", "Water washing removes only surface penetrant. High pressure, a close nozzle or a long rinse can draw penetrant out of the flaw. Hot, strong drying can also drive it out and crack the developer layer. Use the specified pressure, time and temperature, and inspect under the same lighting conditions.")
				},
				{
					heading: t("التحقق من النظام", "System performance"),
					body: t("تُفحص المواد دورياً: حساسية النافذ، تلوث الحوض، تركيز المطوّر، شدة UV-A، وشدة الضوء الأبيض، وكفاءة الغسل. تستخدم كتلة مرجعية ذات عيوب معروفة للتحقق من النظام كاملاً. السجلات تثبت أن النتيجة صادرة عن نظام مضبوط لا عن صدفة.", "Materials are checked periodically: penetrant sensitivity, bath contamination, developer concentration, UV-A intensity, white-light intensity and rinse performance. A reference block with known defects verifies the whole system. Records show the result came from a controlled system, not chance.")
				}
			],
			workedExample: {
				prompt: t("فاحص رفع ضغط الغسل لتسريع العمل، فاختفت دلالة صغيرة. ما التفسير؟", "An inspector raised rinse pressure to speed up work and a small indication disappeared. Why?"),
				solution: t("الغسل المفرط سحب النافذ من الشق. الدلالة لم «تُصلح»؛ بل أُزيلت مادتها. يجب إعادة التنظيف والتطبيق بالضغط والزمن المعتمدين، ثم التحقق بكتلة مرجعية.", "Over-washing drew penetrant out of the crack. The indication was not corrected; its material was removed. Re-clean and reapply using approved pressure and time, then verify with a reference block.")
			},
			exercise: {
				prompt: t("اذكر متغيرين يجب تسجيلهما في تقرير PT غير نوع النافذ.", "Name two PT variables to record besides penetrant type."),
				hint: t("فكر في الزمن والحرارة والإضاءة والمطوّر.", "Think time, temperature, lighting and developer."),
				answer: t("مثل: زمن المكوث، حرارة السطح، نوع المطوّر، زمن التطوير، شدة الإضاءة/UV-A، ضغط الغسل.", "For example: dwell time, surface temperature, developer type, development time, lighting/UV-A intensity, rinse pressure.")
			},
			quiz: quiz("pt-control-q1", "ماذا يسبب الغسل المفرط؟", "What does over-washing cause?", [
				["زيادة حساسية الكشف", "Increased detection sensitivity"],
				["سحب النافذ من العيب وضياع الدلالة", "Removing penetrant from the flaw and losing the indication"],
				["تحسين التصاق المطوّر", "Better developer adhesion"],
				["تقليل زمن المكوث", "Reduced dwell time"]
			], 1, "الغسل الزائد يزيل النافذ المحبوس، خاصة من العيوب الضيقة.", "Excess washing removes trapped penetrant, especially from tight flaws."),
			quizBank: [quiz("pt-control-q2", "لماذا يجب التحكم في زمن التشبع (dwell time)?", "Why must dwell time be controlled?", [
				["لإتاحة وقت كافٍ لدخول النافذ دون انحراف عن الإجراء", "To allow adequate penetrant entry without deviating from procedure"],
				["لتسخين المعدن", "To heat the metal"],
				["لتغيير لون العيب", "To change flaw color"],
				["لإلغاء خطوة التنظيف", "To skip cleaning"]
			], 0, "زمن التشبع متغير إجرائي حاسم.", "Dwell time is a critical procedure variable.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-control-q3", "ما الذي يجب التحقق منه قبل تقييم دلالات الفلورسنت؟", "What must be checked before evaluating fluorescent indications?", [
				["شدة الإضاءة UV/البيئة المناسبة وظروف الفحص", "UV intensity/appropriate environment and inspection conditions"],
				["لون قفازات المفتش فقط", "Only inspector glove color"],
				["سرعة الموجة", "Wave speed"],
				["سمك الطلاء الداخلي", "Internal coating thickness"]
			], 0, "شروط الرؤية جزء من صلاحية الفحص.", "Viewing conditions are part of inspection validity.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-temperature",
				"nde-pt-dwell",
				"nde-pt-wash",
				"nde-pt-drying",
				"nde-pt-lighting",
				"nde-pt-performance"
			],
			prerequisiteLessonIds: ["pt-materials"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-temperature",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Process Control of Temperature.", "Supporting reading: Penetrant — Process Control of Temperature.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-dwell",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Dwell.", "Supporting reading: Penetrant — Quality Control of Dwell.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-wash",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Wash.", "Supporting reading: Penetrant — Quality Control of Wash.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-drying",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Drying.", "Supporting reading: Penetrant — Quality Control of Drying.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-lighting",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Quality Control of Lighting.", "Supporting reading: Penetrant — Quality Control of Lighting.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-performance",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — System Performance Check.", "Supporting reading: Penetrant — System Performance Check.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 3
			}
		},
		{
			id: "pt-application",
			title: t("التجهيز والاختيار والتطبيق والإزالة", "Preparation, selection, application and removal"),
			summary: t("قرارات عملية قبل أن يلمس النافذ السطح.", "Practical decisions before penetrant touches the surface."),
			minutes: 20,
			objectives: [
				t("تقييم تجهيز السطح واختيار طريقة الإزالة.", "Assess surface preparation and select a removal method."),
				t("ضبط التطبيق والمكوث وتفادي الجفاف.", "Control application and dwell and avoid drying out."),
				t("إزالة النافذ الزائد دون إتلاف الدلالة.", "Remove excess penetrant without damaging indications.")
			],
			sections: [
				{
					heading: t("التجهيز والاختيار", "Preparation and selection"),
					body: t("التجهيز يهدف لفتح العيب وإزالة ما يعوق الدخول دون إغلاقه. قد تحتاج أسطح الآلات أو اللحامات إلى تنظيف ميكانيكي أو كيميائي مناسب. اختيار الطريقة يعتمد على حجم القطعة وعددها وخشونة السطح وتوافر الماء والكهرباء والحساسية المطلوبة.", "Preparation aims to open the flaw and remove obstructions without sealing it. Machined surfaces or welds may need suitable mechanical or chemical cleaning. Method selection depends on part size, quantity, roughness, availability of water and power, and required sensitivity.")
				},
				{
					heading: t("التطبيق والمكوث", "Application and dwell"),
					body: t("يُطبق النافذ بطريقة تغطي السطح بالكامل: غمر، رش، فرشاة، أو تدفق. يجب ألا يجف النافذ على السطح أثناء المكوث. الحرارة العالية والرياح والتجفيف السريع تقلل الزمن الفعلي. استخدم كمية كافية وسجّل الطريقة، ولا تعتمد على طبقة رقيقة غير مكتملة.", "Apply penetrant so it covers the surface completely: immersion, spray, brush or flow. It must not dry on the surface during dwell. High temperature, draughts and rapid drying reduce effective time. Use sufficient quantity, record the method, and avoid an incomplete thin film.")
				},
				{
					heading: t("الإزالة", "Removal"),
					body: t("الإزالة تختلف حسب العائلة: غسل مائي فوري، استحلاب ثم غسل، أو مسح بمذيب. في جميع الحالات احتفظ بطبقة رقيقة من النافذ على السطح لتجنب الإفراط. لا تعيد استخدام ماء ملوث أو مذيبات متسخة. جفف قبل المطوّر بالطريقة المعتمدة.", "Removal depends on the family: immediate water rinse, emulsify then rinse, or solvent wipe. In all cases keep the removal controlled to avoid over-removal. Do not reuse contaminated water or dirty solvents. Dry before developer using the approved method.")
				}
			],
			workedExample: {
				prompt: t("قطعة كبيرة الحجم لا يمكن غمرها، وسطحها ناعم. اختر طريقة تطبيق وإزالة.", "A large part cannot be immersed and has a smooth surface. Choose application and removal."),
				solution: t("يمكن التطبيق بالرش أو التدفق مع تغطية كاملة، ثم إزالة وفق العائلة (غسل/استحلاب/مسح). يجب التحقق من أن التغطية وصلت لكل السطح وأن الإزالة لم تتجاوز الحد. القرار النهائي وفق الإجراء والمواصفة.", "Spray or flow application with full coverage is possible, then removal per family (rinse/emulsify/wipe). Verify full coverage and controlled removal. The final choice follows the procedure and specification.")
			},
			exercise: {
				prompt: t("لماذا لا يجوز أن يجف النافذ على السطح قبل الإزالة؟", "Why must penetrant not dry on the surface before removal?"),
				hint: t("ما الذي يحدث للمادة الصلبة داخل الشق؟", "What happens to material inside the crack?"),
				answer: t("الجفاف يثبت النافذ ويجعله أصعب في الإزالة، وقد يمنع خروجه من العيب في مرحلة التطوير ويسبب دلالات كاذبة أو ضعيفة.", "Drying fixes penetrant, makes removal harder and can prevent it from emerging during development, causing false or weak indications.")
			},
			quiz: quiz("pt-application-q1", "ما الهدف من التجهيز قبل PT؟", "What is the purpose of preparation before PT?", [
				["إغلاق الشقوق", "Sealing cracks"],
				["إزالة ما يعوق دخول النافذ دون إغلاق العيب", "Removing obstructions to penetrant entry without sealing the flaw"],
				["تسخين السطح", "Heating the surface"],
				["تلوين السطح", "Colouring the surface"]
			], 1, "التنظيف يفتح مسار الدخول؛ الإغلاق أو التلوث يمنع الكشف.", "Cleaning opens the entry path; sealing or contamination prevents detection."),
			quizBank: [quiz("pt-application-q2", "ما التسلسل العام الصحيح في PT؟", "What is the general PT sequence?", [
				["تنظيف، نافذ، إزالة، تجفيف حسب الطريقة، مظهر، تقييم، تنظيف نهائي", "Clean, penetrant, removal, dry as applicable, develop, evaluate, post-clean"],
				["مظهر، نافذ، تنظيف، تقييم", "Develop, penetrant, clean, evaluate"],
				["إزالة، نافذ، تنظيف", "Removal, penetrant, clean"],
				["تقييم ثم تنظيف فقط", "Evaluate then clean only"]
			], 0, "الترتيب الإجرائي ضروري لصحة النتيجة.", "Procedure sequence is essential for valid results.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("pt-application-q3", "إذا بقيت خلفية حمراء/فلورية قوية بعد الإزالة، ما المشكلة المحتملة؟", "If strong background remains after removal, what is the likely issue?", [
				["إزالة غير كافية أو تقنية غير مناسبة قد تخفي الدلالات", "Insufficient removal or unsuitable technique may mask indications"],
				["الفحص ممتاز دائماً", "Inspection is always excellent"],
				["العيوب اختفت", "Flaws disappeared"],
				["لا حاجة للمظهر", "No developer needed"]
			], 0, "الخلفية العالية تقلل تباين الدلالة.", "High background reduces indication contrast.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-preparation",
				"nde-pt-selection",
				"nde-pt-application",
				"nde-pt-removal",
				"nde-pt-developers"
			],
			prerequisiteLessonIds: ["pt-control"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-preparation",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Preparation of Part.", "Supporting reading: Penetrant — Preparation of Part.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-selection",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Selection of a Technique.", "Supporting reading: Penetrant — Selection of a Technique.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-application",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Application and Dwell Time.", "Supporting reading: Penetrant — Application and Dwell Time.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-removal",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Removal Process.", "Supporting reading: Penetrant — Removal Process.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-developers",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Developers.", "Supporting reading: Penetrant — Developers.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 4
			}
		},
		{
			id: "pt-interpretation",
			title: t("تفسير الدلالات والسلامة", "Indication interpretation and safety"),
			summary: t("دلالة حمراء ليست حكماً؛ والسلامة جزء من الإجراء.", "A red indication is not a verdict; safety is part of the procedure."),
			minutes: 20,
			objectives: [
				t("تصنيف الدلالة وحجمها وسببها المحتمل.", "Classify an indication, its size and likely cause."),
				t("تمييز الدلالة الكاذبة من الحقيقية.", "Distinguish false from true indications."),
				t("تطبيق ضوابط السلامة وإدارة المواد.", "Apply safety controls and material handling.")
			],
			sections: [
				{
					heading: t("قراءة الدلالة", "Reading an indication"),
					body: t("الدلالة هي أثر مرئي، وليست بالضرورة عيباً. سجل الشكل والاتجاه والطول والعرض والموقع. الدلالة الخطية الحادة قد تشير لشرخ، والمتقطعة المتفرقة قد تشير لمسامية. المقارنة مع كتلة مرجعية والإضاءة المناسبة تساعدان في التصنيف.", "An indication is a visible trace, not necessarily a defect. Record shape, orientation, length, width and location. A sharp linear indication may suggest a crack; scattered rounded indications may suggest porosity. Comparison with a reference block and suitable lighting aid classification.")
				},
				{
					heading: t("الدلالات الكاذبة", "False indications"),
					body: t("خدوش المعالجة، حدود الطلاء، آثار الفرشاة، تلوث المطوّر، وعدم التجفيف الكافي قد تظهر كدلالات. بعضها يختفي عند إعادة التنظيف. لا ترفض قطعة بناءً على دلالة واحدة دون استبعاد الأسباب السطحية وإعادة الفحص.", "Machining scratches, coating edges, brush marks, developer contamination and incomplete drying can appear as indications. Some disappear after re-cleaning. Do not reject a part from one indication without excluding surface causes and re-examining.")
				},
				{
					heading: t("السلامة وإدارة المواد", "Safety and material handling"),
					body: t("النوافذ والمذيبات والمستحلبات قد تكون قابلة للاشتعال أو مهيجة أو ضارة بالبيئة. استخدم تهوية مناسبة وقفازات ونظارات الحماية، وافحص UV-A دون النظر المباشر إلى المصدر. تخلص من المواد المستعملة وفق اللوائح، ولا تصرفها في الصرف العام.", "Penetrants, solvents and emulsifiers may be flammable, irritant or environmentally harmful. Use suitable ventilation, gloves and eye protection, and inspect UV-A without looking directly at the source. Dispose of used materials per regulations; do not discharge to drains.")
				}
			],
			workedExample: {
				prompt: t("دلالة حمراء دائرية صغيرة على سطح مصقول؛ هل هي مسامية؟", "A small round red indication on a polished surface: is it porosity?"),
				solution: t("ليست بالضرورة. قد تكون ثقباً أو خدشاً أو قطرة نافذ. أعد التنظيف والفحص، واستخدم التكبير والزاوية، وقارن بكتلة مرجعية. إن بقيت، سجلها كدلالة وقيّمها وفق معيار القبول وطبيعة المادة.", "Not necessarily; it could be a pit, scratch or penetrant droplet. Re-clean and re-examine with magnification and different angles, and compare with a reference block. If it remains, record it as an indication and assess against the acceptance criterion and material.")
			},
			exercise: {
				prompt: t("اذكر ضابط سلامة واحداً خاصاً بفحص PT الفلوري.", "Name one safety control specific to fluorescent PT."),
				hint: t("فكر في الضوء الأسود والمخاطر الضوئية.", "Think black light and optical hazards."),
				answer: t("استخدام نظارات واقية من UV-A، وعدم النظر المباشر إلى المصدر، وحماية الجلد والعينين، مع تهوية مناسبة.", "Use UV-A protective eyewear, avoid direct viewing of the source, protect skin and eyes, and ensure suitable ventilation.")
			},
			quiz: quiz("pt-interpretation-q1", "هل كل دلالة في PT تعني وجود عيب مرفوض؟", "Does every PT indication mean a rejectable defect?", [
				["نعم، الدلالة تعني الرفض", "Yes, an indication means rejection"],
				["لا؛ توجد دلالات كاذبة ويجب تقييمها وفق المعيار", "No; false indications exist and must be assessed against the criterion"],
				["نعم، إلا في الفولاذ", "Yes, except in steel"],
				["لا، كل الدلالات كاذبة", "No, all indications are false"]
			], 1, "الدلالة أثر يحتاج تفسيراً؛ قد تكون سطحية أو كاذبة، والقبول يعتمد على المعيار.", "An indication is a trace needing interpretation; it may be superficial or false, and acceptance depends on the criterion."),
			quizBank: [quiz("pt-interpretation-q2", "ما الفرق بين دلالة ذات صلة ودلالة غير ذات صلة؟", "What is the difference between relevant and non-relevant indication?", [
				["ذات الصلة ناتجة عن انقطاع حقيقي؛ غير ذات الصلة بسبب هندسة/تلوث/سبب آخر", "Relevant comes from a true discontinuity; non-relevant from geometry/contamination/other cause"],
				["لا يوجد فرق", "No difference"],
				["غير ذات الصلة تعني رفضاً دائماً", "Non-relevant always means reject"],
				["ذات الصلة تعني قبولاً دائماً", "Relevant always means accept"]
			], 0, "التصنيف ليس قرار قبول نهائي بحد ذاته.", "Classification is not by itself a final acceptance decision.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("pt-interpretation-q3", "بعد العثور على دلالة خطية ذات صلة، ما الخطوة الصحيحة؟", "After finding a relevant linear indication, what is the correct step?", [
				["توثيقها وتقييمها وفق الإجراء/الكود المعتمد من شخص مؤهل", "Document and evaluate per approved procedure/code by qualified personnel"],
				["مسحها وإعادة الطلاء فوراً", "Wipe and repaint immediately"],
				["اعتبارها قبولاً تلقائياً", "Automatically accept it"],
				["تجاهلها إن كانت قصيرة", "Ignore if short"]
			], 0, "التوثيق والتقييم المؤهل ضروريان.", "Qualified documentation and evaluation are required.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-pt-defect",
				"nde-pt-safety",
				"nde-pt-performance"
			],
			prerequisiteLessonIds: ["pt-application"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-pt-defect",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Nature of the Defect.", "Supporting reading: Penetrant — Nature of the Defect.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-safety",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — Health and Safety Precautions.", "Supporting reading: Penetrant — Health and Safety Precautions.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-pt-performance",
					verified: true,
					note: t("مرجع قراءة داعم: Penetrant — System Performance Check.", "Supporting reading: Penetrant — System Performance Check.")
				}
			],
			governance: GOV$3,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-pt",
				pageNumber: 6
			}
		}
	],
	standards: [
		"ASME Sec V Art. 6",
		"ASTM E165 / E1417",
		"ISO 3452"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/PenetrantTest/index.xhtml",
	limits: t("المقرر لا يؤهل فاحص PT ولا يحدد نطاقات الحرارة أو الأزمنة الملزمة. استخدم إجراءً معتمداً ومواصفة العقد ونسخة الكود المطلوبة.", "The course does not qualify a PT inspector or set mandatory temperature or time ranges. Use an approved procedure, the contract specification and the required code edition.")
};
//#endregion
//#region src/data/ndeEd/mt.ts
var GOV$2 = {
	status: "under_technical_review",
	technicalReviewerRole: "MT Level III",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var mtCourse = {
	id: "nde-mt",
	disciplineId: "conventional_ndt",
	code: "MT",
	level: "foundation",
	accent: "#f59e0b",
	title: t("الجسيمات المغناطيسية (MT)", "Magnetic Particle Testing (MT)"),
	subtitle: t("المبدأ، التمغنط، الجسيمات، المعدات، والتفسير", "Principle, magnetization, particles, equipment and interpretation"),
	description: t("مقرر في فحص الجسيمات المغناطيسية للمواد الفيرومغناطيسية: كيف يتسرب الفيض عند العيب، كيف تختار اتجاه التمغنط وشدة المجال، وكيف تتحكم في الجسيمات والإضاءة. الموضوعات متتبعة لهيكل nde-ed.org والصياغة أصلية.", "A magnetic particle course for ferromagnetic materials: how flux leaks at a flaw, how to choose magnetization direction and field strength, and how to control particles and lighting. Topics follow the nde-ed.org structure with original wording."),
	prerequisites: t("أساسيات المغناطيسية ومنحنى B-H. يُفضل إكمال phy-magnetism.", "Magnetism and B-H loop basics. Completing phy-magnetism is recommended."),
	outcomes: [
		t("تفسير تسرب الفيض واتجاه المجال المطلوب.", "Explain flux leakage and the required field direction."),
		t("اختيار طريقة تمغنط مناسبة لهندسة القطعة.", "Select a magnetization method for part geometry."),
		t("ضبط الجسيمات والتعليق والإضاءة.", "Control particles, suspension and lighting."),
		t("تفسير الدلالات وإزالة المغنطة وتوثيق النتيجة.", "Interpret indications, demagnetize and record the result.")
	],
	lessons: [
		{
			id: "mt-principles",
			title: t("تسرب الفيض واتجاه العيب", "Flux leakage and flaw orientation"),
			summary: t("لماذا يظهر العيب فقط عندما يقطع خطوط الفيض؟", "Why a flaw appears only when it interrupts flux lines."),
			minutes: 18,
			objectives: [
				t("شرح تكون القطبين عند العيب.", "Explain pole formation at a discontinuity."),
				t("ربط اتجاه المجال باتجاه العيب.", "Relate field direction to flaw direction."),
				t("تحديد المواد والحدود العمقية للطريقة.", "Identify suitable materials and depth limits.")
			],
			sections: [
				{
					heading: t("أساس الكشف", "Detection basis"),
					body: t("عند تمغنط مادة فيرومغناطيسية تنتشر خطوط الفيض داخلها. إذا قطع عيبٌ هذه الخطوط، تنحرف الخطوط إلى السطح وتتكون مناطق قطبية تجذب الجسيمات. الدلالة هي تجمع جسيمات عند تسرب الفيض. إذا كان العيب موازياً للفيض، لا يحدث تسرب كافٍ وقد يُفوَّت.", "When a ferromagnetic part is magnetized, flux lines travel through it. If a discontinuity interrupts them, lines divert to the surface and form poles that attract particles. The indication is a particle build-up at the leakage site. If the flaw is parallel to the flux, leakage may be insufficient and the flaw missed.")
				},
				{
					heading: t("الاتجاه والعمق", "Direction and depth"),
					body: t("أفضل كشف عندما يكون المجال عمودياً تقريباً على العيب. لذلك تُستخدم غالباً مغنطة طولية ومحيطية. الكشف يتركز عند السطح وقريباً منه؛ العمق الفعلي يعتمد على نوع التيار وشدة المجال وهندسة القطعة. العيوب العميقة قد تظهر بضعف أو لا تظهر.", "Detection is best when the field is roughly perpendicular to the flaw, so longitudinal and circumferential magnetization are often combined. Detection is concentrated at and near the surface; actual depth depends on current type, field strength and geometry. Deep flaws may be weak or invisible.")
				},
				{
					heading: t("المواد المناسبة", "Suitable materials"),
					body: t("تشمل المواد الفيرومغناطيسية الفولاذ الكربوني والمنخفض السبائكية وبعض الفولاذ المقاوم للصدأ الفيريتي/المارتنسيتي. الفولاذ الأوستنيتي والألومنيوم والنحاس والتيتانيوم غير مناسبة. يجب التحقق من قابلية المادة للمغنطة قبل الفحص، لا الافتراض من الاسم التجاري.", "Ferromagnetic materials include carbon and low-alloy steels and some ferritic/martensitic stainless steels. Austenitic stainless, aluminium, copper and titanium are unsuitable. Verify magnetizability before testing; do not infer it from a trade name.")
				}
			],
			workedExample: {
				prompt: t("شق طولي في أنبوب. أي اتجاه مجال تختار أولاً؟", "A longitudinal crack in a pipe. Which field direction first?"),
				solution: t("استخدم مجالاً محيطياً (circumferential) ليكون عمودياً على الشق الطولي. يضاف اتجاه طولي للكشف عن الشقوق العرضية. لا تعتمد على اتجاه واحد لتغطية كل الاحتمالات.", "Use a circumferential field to be perpendicular to the longitudinal crack. Add a longitudinal direction for transverse cracks. Do not rely on one direction to cover all possibilities.")
			},
			exercise: {
				prompt: t("لماذا لا يُكشف شق موازٍ لخطوط الفيض جيداً؟", "Why is a crack parallel to flux lines poorly detected?"),
				hint: t("فكر في انحراف الخطوط وتكوين الأقطاب.", "Think about flux diversion and pole formation."),
				answer: t("لأن الخطوط لا تُقطع بشكل كافٍ، فلا يتكون تسرب واضح إلى السطح ولا تجذب الجسيمات.", "The lines are not interrupted enough, so no clear surface leakage forms and particles are not attracted.")
			},
			quiz: quiz("mt-principles-q1", "أي مادة لا تصلح لفحص MT؟", "Which material is unsuitable for MT?", [
				["فولاذ كربوني", "Carbon steel"],
				["فولاذ مارتنزيتي مقاوم للصدأ", "Martensitic stainless steel"],
				["ألومنيوم", "Aluminium"],
				["حديد زهر فيرومغناطيسي", "Ferromagnetic cast iron"]
			], 2, "الألومنيوم غير فيرومغناطيسي؛ MT يحتاج مادة قابلة للمغنطة.", "Aluminium is not ferromagnetic; MT requires a magnetizable material."),
			quizBank: [quiz("mt-principles-q2", "ما شرط المادة الأساسية لاستخدام MT؟", "What is a basic material requirement for MT?", [
				["أن تكون حديدية مغناطيسية (ferromagnetic)", "It must be ferromagnetic"],
				["أن تكون شفافة", "It must be transparent"],
				["أن تكون بلاستيكية", "It must be plastic"],
				["أن تكون مشعة", "It must be radioactive"]
			], 0, "MT يعتمد على المغنطة وتسرب الفيض.", "MT relies on magnetization and flux leakage.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("mt-principles-q3", "ما الذي تكتشفه MT عادة؟", "What does MT typically detect?", [
				["عيوب سطحية وقريبة من السطح في المواد الحديدية", "Surface and near-surface flaws in ferromagnetic materials"],
				["جميع العيوب العميقة في الألومنيوم", "All deep flaws in aluminum"],
				["تركيب الكيميائي", "Chemical composition"],
				["سمك الطلاء بدقة", "Exact coating thickness"]
			], 0, "MT فعّال للسطح وقرب السطح ضمن حدود الطريقة.", "MT is effective at/near surface within method limits.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-principles",
				"nde-mt-magnetism",
				"nde-mt-orientation"
			],
			prerequisiteLessonIds: ["phy-magnetism"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Basic Principles.", "Supporting reading: Magnetic Particle — Basic Principles.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — The Use of Magnetism in NDT.", "Supporting reading: Magnetic Particle — The Use of Magnetism in NDT.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-orientation",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Field Orientation and Flaw Detectability.", "Supporting reading: Magnetic Particle — Field Orientation and Flaw Detectability.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_mt"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 1
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "mt-magnetization",
			title: t("طرق التمغنط والمجال", "Magnetization methods and field"),
			summary: t("اليوك والبرود والملف والتيار: أيها يناسب القطعة؟", "Yoke, prod, coil and current: which suits the part?"),
			minutes: 22,
			objectives: [
				t("مقارنة اليوك والبرود والملف والموصل المركزي.", "Compare yoke, prod, coil and central conductor."),
				t("شرح أثر نوع التيار على العمق.", "Explain how current type affects depth."),
				t("استخدام نسبة L/D والحالة المستمرة/المتبقية.", "Use L/D ratio and continuous/residual magnetization.")
			],
			sections: [
				{
					heading: t("الطرق", "Methods"),
					body: t("اليوك يولد مجالاً بين قطبيه ويناسب الأسطح واللحامات. البرود يمرر تياراً عبر القطعة ويترك آثاراً. الملف يولد مجالاً طولياً، والموصل المركزي يولد مجالاً محيطياً داخل التجاويف. اختيار الطريقة يعتمد على الشكل والوصول واتجاه العيب المطلوب.", "A yoke creates a field between its poles and suits surfaces and welds. Prods pass current through the part and may leave marks. A coil produces a longitudinal field; a central conductor produces a circumferential field inside bores. Selection depends on shape, access and the flaw direction sought.")
				},
				{
					heading: t("التيار والعمق", "Current and depth"),
					body: t("التيار المتردد (AC) يُستخدم غالباً مع اليوك ويركز المجال قرب السطح. التيار المستمر (DC) والنصف موجي (HWDC) يخترقان أعمق. شدة المجال المطلوبة تعتمد على الطريقة والحجم؛ تحقق بمؤشر مجال بدلاً من الافتراض. التيار الزائد قد يسبب احتراقاً أو دلالات كاذبة.", "Alternating current (AC) is common with yokes and concentrates the field near the surface. Direct current (DC) and half-wave DC penetrate deeper. Required field strength depends on method and size; verify with a field indicator instead of assuming. Excessive current can cause burning or false indications.")
				},
				{
					heading: t("L/D والمغنطة المتبقية", "L/D and residual magnetization"),
					body: t("نسبة الطول إلى القطر تحدد سهولة تمغنط القطعة بالملف. القطع القصيرة السميكة (L/D صغيرة) تحتاج موصلًا مركزياً أو لف كابل. المغنطة المستمرة تُطبق الجسيمات أثناء مرور المجال، والمتبقية بعد إزالته؛ المتبقية تعتمد على الاحتفاظ المغناطيسي للمادة وقد لا تكفي للمواد منخفضة التخلفية.", "The length-to-diameter ratio governs how easily a part is magnetized in a coil. Short, thick parts (low L/D) need a central conductor or cable wrap. Continuous magnetization applies particles while the field is on; residual applies them after it is removed and depends on the material’s retentivity, which may be insufficient.")
				}
			],
			workedExample: {
				prompt: t("قطعة طولها 300 mm وقطرها 50 mm. احسب L/D.", "A part is 300 mm long and 50 mm in diameter. Calculate L/D."),
				solution: t("L/D = 300/50 = 6. القيمة متوسطة؛ قد يكون الملف كافياً لكن التحقق بمؤشر مجال ضروري. القطع ذات L/D الأصغر قد تحتاج موصلًا مركزياً.", "L/D = 300/50 = 6. This is moderate; a coil may be adequate, but field-indicator verification is required. Parts with lower L/D may need a central conductor.")
			},
			exercise: {
				prompt: t("قطعة طولها 200 mm وقطرها 50 mm. احسب L/D وماذا يعني؟", "A part is 200 mm long and 50 mm diameter. Calculate L/D and interpret it."),
				hint: t("L/D = 4.", "L/D = 4."),
				answer: t("L/D = 4، وهي منخفضة نسبياً؛ التمغنط بالملف أقل كفاءة، وقد يلزم موصل مركزي أو لف كابل مع التحقق الميداني.", "L/D = 4, relatively low; coil magnetization is less efficient, so a central conductor or cable wrap may be needed with field verification.")
			},
			quiz: quiz("mt-magnetization-q1", "ما ميزة التيار المستمر في MT؟", "What is an advantage of direct current in MT?", [
				["مجال أعمق من التيار المتردد", "A deeper field than alternating current"],
				["لا يحتاج جسيمات", "It requires no particles"],
				["يعمل على الألومنيوم", "It works on aluminium"],
				["يلغي الحاجة لإزالة المغنطة", "It removes the need for demagnetization"]
			], 0, "DC/HWDC يخترقان أعمق من AC الذي يتركز قرب السطح.", "DC/HWDC penetrates deeper than AC, which concentrates near the surface."),
			quizBank: [quiz("mt-magnetization-q2", "لماذا اتجاه المجال مهم في MT؟", "Why is field direction important in MT?", [
				["لأن أفضل كشف يكون عندما يكون العيب عمودياً تقريباً على المجال", "Because detection is best when flaw is roughly perpendicular to field"],
				["لأن الاتجاه لا يؤثر", "Because direction does not matter"],
				["لأن المجال يذيب العيب", "Because field melts flaw"],
				["لأن اللون يتغير", "Because color changes"]
			], 0, "اتجاه العيب بالنسبة للفيض يحدد التسرب.", "Flaw orientation relative to flux determines leakage.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("mt-magnetization-q3", "ماذا قد يلزم عند فحص اتجاهات عيوب متعددة؟", "What may be needed when flaws may have multiple orientations?", [
				["تمغنط في أكثر من اتجاه حسب الإجراء", "Magnetization in more than one direction per procedure"],
				["اتجاه واحد دائماً يكفي", "One direction is always enough"],
				["إلغاء الفحص", "Cancel inspection"],
				["استخدام PT بدلاً من أي تمغنط", "Use PT instead of any magnetization"]
			], 0, "التغطية الاتجاهية جزء من صلاحية الفحص.", "Directional coverage is part of inspection validity.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-current",
				"nde-mt-ld",
				"nde-mt-continuous",
				"nde-mt-portable"
			],
			prerequisiteLessonIds: ["mt-principles"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-current",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Magnetizing Current.", "Supporting reading: Magnetic Particle — Magnetizing Current.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-ld",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Length to Diameter Ratio.", "Supporting reading: Magnetic Particle — Length to Diameter Ratio.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-continuous",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Continuous and Residual Techniques.", "Supporting reading: Magnetic Particle — Continuous and Residual Techniques.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-portable",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Portable Magnetizing Equipment.", "Supporting reading: Magnetic Particle — Portable Magnetizing Equipment.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_mt"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 2
			},
			labId: "pt_mt_darkroom"
		},
		{
			id: "mt-media",
			title: t("الجسيمات والتعليق والحساسية", "Particles, suspension and sensitivity"),
			summary: t("جاف أم رطب؟ فلوري أم مرئي؟", "Dry or wet? Fluorescent or visible?"),
			minutes: 18,
			objectives: [
				t("مقارنة الجسيمات الجافة والرطبة.", "Compare dry and wet particles."),
				t("شرح دور حجم الجسيم وشكلها وتلوينها.", "Explain particle size, shape and colour."),
				t("ضبط تركيز التعليق وتلوثه.", "Control suspension concentration and contamination.")
			],
			sections: [
				{
					heading: t("الجسيمات الجافة", "Dry particles"),
					body: t("تُستخدم جسيمات جافة مع مغنطة مستمرة غالباً، وتناسب الأسطح الخشنة واللحامات الساخنة نسبياً. تحتاج تدفقاً مناسباً وإضاءة جيدة. الجسيمات الدقيقة قد تلتصق بالتجاويف وتسبب ضوضاء؛ الجسيمات الخشنة أقل حساسية.", "Dry particles are often used with continuous magnetization and suit rough surfaces and moderately warm welds. They need suitable flow and good lighting. Fine particles may lodge in crevices and cause noise; coarse particles are less sensitive.")
				},
				{
					heading: t("التعليق الرطب", "Wet suspension"),
					body: t("تُعلَّق الجسيمات في سائل حامل وتُطبق بالرش أو الغمر. الفلوري الرطب شائع للكشف عالي الحساسية تحت UV-A. يجب ضبط التركيز ودرجة الحموضة/القلوية والتلوث وفق المواصفة، لأن التركيز المنخفض يضعف الدلالة والمرتفع يسبب ترسباً وضوضاء.", "Particles are suspended in a carrier liquid and applied by spray or immersion. Fluorescent wet suspension is common for high-sensitivity UV-A inspection. Concentration, pH and contamination must be controlled per specification: low concentration weakens indications, high concentration causes settling and noise.")
				},
				{
					heading: t("الاختيار", "Selection"),
					body: t("الأسطح الخشنة تميل للجسيمات الجافة أو المرئية، والأسطح الناعمة والحرجة للفلوري الرطب. الضوء الأبيض القوي قد يغسل الدلالة الفلورية؛ والضوء الأسود لا يفيد مع الجسيمات غير الفلورية. اختر النظام كوحدة: جسيم + تعليق + إضاءة + مشاهدة.", "Rough surfaces tend toward dry or visible particles; smooth, critical surfaces toward wet fluorescent. Strong white light can wash out a fluorescent indication, and black light does nothing for non-fluorescent particles. Select the system as a unit: particle, suspension, lighting and viewing.")
				}
			],
			workedExample: {
				prompt: t("لحام خشن في ورشة مفتوحة: جاف أم رطب فلوري؟", "A rough weld in an open shop: dry or wet fluorescent?"),
				solution: t("الجاف المرئي عادة أنسب للخشونة والإضاءة المحيطة، مع تمغنط مستمر. الفلوري الرطب يحتاج تعتيم وتحكماً في التركيز. القرار النهائي وفق الإجراء وحساسية القطعة، ويمكن التحقق بكتلة مرجعية.", "Visible dry particles are usually better for roughness and ambient light, with continuous magnetization. Wet fluorescent needs darkness and concentration control. The final choice follows procedure and part sensitivity, verified on a reference block.")
			},
			exercise: {
				prompt: t("لماذا يجب التحقق من تركيز التعليق الرطب؟", "Why must wet-suspension concentration be checked?"),
				hint: t("فكر في الدلالة الضعيفة والترسب.", "Think weak indications and settling."),
				answer: t("التركيز المنخفض يعطي دلالات ضعيفة، والمرتفع يسبب ترسباً وتجمعات كاذبة؛ كلاهما يقلل موثوقية التفسير.", "Low concentration gives weak indications; high concentration causes settling and false clusters; both reduce interpretation reliability.")
			},
			quiz: quiz("mt-media-q1", "ما الذي تحتاجه الجسيمات الفلورية لتظهر؟", "What do fluorescent particles need to be visible?", [
				["ضوء أبيض قوي", "Strong white light"],
				["ضوء UV-A وتعتيم مناسب", "UV-A light and suitable darkening"],
				["تيار متردد فقط", "AC current only"],
				["ماء فقط", "Water only"]
			], 1, "الفلورية تُثار بالضوء فوق البنفسجي وتحتاج ظروف مشاهدة مظلمة.", "Fluorescence is excited by UV-A and needs dark viewing conditions."),
			quizBank: [quiz("mt-media-q2", "ما الفرق العام بين الجسيمات الجافة والرطبة؟", "What is a general difference between dry and wet particles?", [
				["الرطبة غالباً أكثر حساسية للعيوب الدقيقة؛ الجافة مفيدة لبعض العيوب السطحية والظروف", "Wet often more sensitive for fine flaws; dry useful for some surface conditions"],
				["لا يوجد أي فرق", "No difference"],
				["الجافة للإشعاع فقط", "Dry is only for radiation"],
				["الرطبة لا تستخدم في MT", "Wet is not used in MT"]
			], 0, "اختيار الوسط يعتمد على التطبيق والإجراء.", "Media choice depends on application and procedure.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("mt-media-q3", "لماذا يجب التحكم في تركيز وسط الجسيمات الرطبة؟", "Why must wet particle concentration be controlled?", [
				["التركيز الخاطئ قد يسبب خلفية زائدة أو حساسية ضعيفة", "Wrong concentration can cause excess background or poor sensitivity"],
				["لزيادة درجة حرارة السائل", "To increase bath temperature"],
				["لتغيير نفاذية الفولاذ", "To change steel permeability"],
				["لا حاجة للتحكم", "No control needed"]
			], 0, "التحكم في الوسط شرط جودة.", "Bath control is a quality requirement.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-particles",
				"nde-mt-suspension",
				"nde-mt-wet",
				"nde-mt-concentration"
			],
			prerequisiteLessonIds: ["mt-magnetization"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-particles",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Magnetic Particles.", "Supporting reading: Magnetic Particle — Magnetic Particles.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-suspension",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Suspension Liquids.", "Supporting reading: Magnetic Particle — Suspension Liquids.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-wet",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Wet Suspension Inspection.", "Supporting reading: Magnetic Particle — Wet Suspension Inspection.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-concentration",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Particle Concentration and Condition.", "Supporting reading: Magnetic Particle — Particle Concentration and Condition.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_mt"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 3
			}
		},
		{
			id: "mt-equipment",
			title: t("المعدات والإضاءة ومؤشرات المجال", "Equipment, lighting and field indicators"),
			summary: t("كيف تتحقق أن المجال كافٍ قبل الحكم؟", "How to verify the field is adequate before judging."),
			minutes: 18,
			objectives: [
				t("اختيار معدات محمولة أو ثابتة حسب العمل.", "Select portable or stationary equipment for the job."),
				t("التحقق من شدة المجال بمؤشر مناسب.", "Verify field strength with a suitable indicator."),
				t("ضبط الإضاءة والتحقق الدوري.", "Set lighting and perform periodic checks.")
			],
			sections: [
				{
					heading: t("المعدات", "Equipment"),
					body: t("المعدات المحمولة تشمل اليوك الكهربائي والمغناطيس الدائم ومصادر التيار للبرود. المعدات الثابتة تشمل مقاعد التمغنط والملفات وأنظمة الرش. يجب التحقق من قدرة المعدات على تحقيق المجال المطلوب، ومن سلامة الكابلات والأرضي والحماية الكهربائية.", "Portable equipment includes electromagnetic yokes, permanent magnets and prod current sources. Stationary equipment includes magnetizing benches, coils and spray systems. Verify that equipment can achieve the required field, and check cables, grounding and electrical protection.")
				},
				{
					heading: t("مؤشرات المجال", "Field indicators"),
					body: t("مؤشر المجال قطعة مرجعية تُظهر اتجاه وكفاية المجال. يُستخدم للتحقق من أن اليوك أو الملف يولد مجالاً كافياً قبل الفحص، وللكشف عن ملفات معطلة أو تلامس ضعيف. لا تعتمد على صوت اليوك أو شدة التيار فقط.", "A field indicator is a reference piece that shows field direction and adequacy. It verifies that a yoke or coil produces enough field before inspection and reveals faulty coils or poor contact. Do not rely only on yoke sound or current setting.")
				},
				{
					heading: t("الإضاءة والفحص الدوري", "Lighting and periodic checks"),
					body: t("الفحص المرئي يحتاج ضوءاً أبيض كافياً، والفلوري يحتاج UV-A بشدة مناسبة وضوءاً محيطاً منخفضاً. تُفحص مصابيح UV دورياً، وتُقاس الشدة عند مسافة العمل. تحقق أيضاً من تركيز الجسيمات وحالة الحوض والأرضي والكابلات وسلامة العدسات.", "Visible inspection needs adequate white light; fluorescent inspection needs suitable UV-A intensity and low ambient light. UV lamps are checked periodically and intensity measured at working distance. Also verify particle concentration, bath condition, grounding, cables and lens condition.")
				}
			],
			workedExample: {
				prompt: t("يوك يعمل بالتيار المتردد ولا يرفع مؤشر المجال عند طرفيه. ما الإجراء؟", "An AC yoke does not lift the field indicator at its poles. What do you do?"),
				solution: t("أوقف الفحص. تحقق من الكابلات والمفتاح والتلامس وسلامة اليوك. لا تزد التيار عشوائياً. استخدم يوكاً آخر أو أعد التحقق وفق الإجراء؛ لا تبدأ الفحص بمعدة غير محققة.", "Stop the inspection. Check cables, switch, contact and yoke condition. Do not increase current arbitrarily. Use another yoke or re-verify per procedure; do not inspect with unverified equipment.")
			},
			exercise: {
				prompt: t("ما وظيفة مؤشر المجال؟", "What is the function of a field indicator?"),
				hint: t("هل يقيس التيار أم يكشف وجود المجال واتجاهه؟", "Does it measure current or reveal field presence and direction?"),
				answer: t("التحقق من وجود المجال واتجاهه وكفايته عند القطب أو على القطعة، وكشف الأعطال أو التلامس الضعيف.", "Verify field presence, direction and adequacy at the pole or on the part, and reveal faults or poor contact.")
			},
			quiz: quiz("mt-equipment-q1", "لماذا نستخدم مؤشر المجال بدلاً من الاعتماد على قيمة التيار فقط؟", "Why use a field indicator instead of relying only on current setting?", [
				["لأن التيار لا يؤثر", "Because current has no effect"],
				["لأن المجال الفعلي يعتمد على الهندسة والتلامس وحالة المعدة", "Because actual field depends on geometry, contact and equipment condition"],
				["لأن المؤشر يقيس الحرارة", "Because the indicator measures temperature"],
				["لأن المؤشر يزيل المغنطة", "Because the indicator demagnetizes"]
			], 1, "نفس التيار قد يعطي مجالاً مختلفاً حسب الدائرة والقطعة؛ المؤشر يتحقق من النتيجة الفعلية.", "The same current can give a different field depending on the circuit and part; the indicator verifies the actual result."),
			quizBank: [quiz("mt-equipment-q2", "ما فائدة قياس شدة المجال/التحقق منه؟", "Why verify magnetic field strength?", [
				["للتأكد من أن المجال كافٍ للكشف دون إفراط غير مبرر", "To ensure field is adequate for detection without unjustified excess"],
				["لتغيير لون الجسيمات", "To change particle color"],
				["لإلغاء المعايرة", "To eliminate calibration"],
				["لزيادة سمك القطعة", "To increase part thickness"]
			], 0, "التحقق من المجال يدعم موثوقية الفحص.", "Field verification supports inspection reliability.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("mt-equipment-q3", "متى يجب إزالة المغنطة؟", "When should demagnetization be performed?", [
				["عندما قد تؤثر المغنطة المتبقية على التشغيل أو الفحوصات اللاحقة أو السلامة", "When residual magnetism may affect operation, later inspections, or safety"],
				["لا حاجة أبداً", "Never needed"],
				["قبل التنظيف فقط", "Only before cleaning"],
				["بعد الطلاء فقط", "Only after painting"]
			], 0, "المغنطة المتبقية قد تكون مشكلة تشغيلية.", "Residual magnetism can be an operational issue.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-portable",
				"nde-mt-stationary",
				"nde-mt-indicators",
				"nde-mt-concentration"
			],
			prerequisiteLessonIds: ["mt-media"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-portable",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Portable Magnetizing Equipment.", "Supporting reading: Magnetic Particle — Portable Magnetizing Equipment.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-stationary",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Stationary Equipment.", "Supporting reading: Magnetic Particle — Stationary Equipment.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-indicators",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Field Indicators.", "Supporting reading: Magnetic Particle — Field Indicators.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-concentration",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Particle Concentration and Condition.", "Supporting reading: Magnetic Particle — Particle Concentration and Condition.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 4
			}
		},
		{
			id: "mt-interpretation",
			title: t("تفسير الدلالات وإزالة المغنطة", "Indication interpretation and demagnetization"),
			summary: t("متى تكون الدلالة عيباً، ومتى تكون أثراً سطحياً؟", "When is an indication a flaw, and when a surface artefact?"),
			minutes: 20,
			objectives: [
				t("تمييز أشكال الدلالات وأسبابها.", "Distinguish indication shapes and causes."),
				t("تحديد الحاجة إلى إزالة المغنطة.", "Determine when demagnetization is required."),
				t("توثيق النتيجة وحدود الطريقة.", "Record the result and method limits.")
			],
			sections: [
				{
					heading: t("أشكال الدلالات", "Indication patterns"),
					body: t("الدلالة الخطية الحادة قد ترتبط بشق، والدلالات المتفرقة الدائرية بمسامية، والدلالة العريضة غير المنتظمة قد تكون أثراً سطحياً. الدلالات الناتجة عن أقطاب المغناطيس أو التلامس تظهر عند نقاط محددة وتختفي بعد إعادة التمغنط أو التنظيف. التفسير يحتاج معرفة الهندسة وتاريخ التصنيع.", "A sharp linear indication may relate to a crack, scattered rounded indications to porosity, and a broad irregular mark to a surface artefact. Magnet or contact poles produce indications at specific points that may disappear after re-magnetization or cleaning. Interpretation needs geometry and manufacturing history.")
				},
				{
					heading: t("إزالة المغنطة", "Demagnetization"),
					body: t("بعد MT قد تبقى القطعة ممغنطة، وقد يؤثر ذلك على اللحام أو القطع المتحركة أو القياسات الحساسة. تُزال المغنطة بتقليل المجال تدريجياً أو استخدام اتجاه/تردد مناسب، وتُتحقق بقيمة منخفضة وفق المواصفة. ليست كل قطعة تحتاج إزالة؛ حدد المتطلب قبل العمل.", "After MT a part may remain magnetized, affecting welding, moving components or sensitive measurements. Demagnetization uses a gradually decreasing field or a suitable direction/frequency and is verified against a specification limit. Not every part requires it; establish the requirement before work.")
				},
				{
					heading: t("الحدود والتوثيق", "Limits and records"),
					body: t("MT سطحي/قريب من السطح فقط، ولا يكشف العيوب الداخلية العميقة. يحتاج مادة فيرومغناطيسية واتجاهاً مناسباً للمجال. السجل يشمل الطريقة والتيار ونوع الجسيمات والتركيز والاتجاه والمؤشر والإضاءة والنتيجة والموقع. «لا دلالة» لا تعني «لا عيب» خارج حدود الطريقة.", "MT is surface/near-surface only and cannot find deep internal flaws. It needs a ferromagnetic material and suitable field direction. The record includes method, current, particle type, concentration, direction, indicator, lighting, result and location. “No indication” does not mean “no flaw” outside the method’s limits.")
				}
			],
			workedExample: {
				prompt: t("دلالة عند نقطة تلامس البرود فقط. هل هي عيب؟", "An indication appears only at a prod contact point. Is it a flaw?"),
				solution: t("قد تكون أثراً من التلامس/الاحتراق. أعد التنظيف والتمغنط بطريقة لا تلامسية، وافحص الموضع المجاور. إذا اختفت، فليست دليلاً على عيب داخلي. إذا بقيت، قيّمها وفق المعيار ووثّقها.", "It may be a contact/burn artefact. Re-clean and magnetize non-contact, then examine the adjacent area. If it disappears, it is not evidence of an internal flaw. If it remains, assess against the criterion and record it.")
			},
			exercise: {
				prompt: t("اذكر حالتين تستدعيان إزالة المغنطة.", "Name two situations requiring demagnetization."),
				hint: t("فكر في اللحام اللاحق والقطع المتحركة والقياسات.", "Think subsequent welding, moving parts and measurements."),
				answer: t("قبل لحام لاحق أو تشغيل قطع متحركة حساسة، وعندما تحدد المواصفة حداً للمغناطيسية المتبقية أو تؤثر على القياس.", "Before subsequent welding or operation of sensitive moving parts, and when a specification sets a residual-magnetism limit or measurements are affected.")
			},
			quiz: quiz("mt-interpretation-q1", "هل «لا دلالة» في MT تعني عدم وجود أي عيب؟", "Does “no indication” in MT mean no flaw exists?", [
				["نعم دائماً", "Always yes"],
				["لا؛ الطريقة محدودة بالسطح والقريب منه وبالمواد الفيرومغناطيسية", "No; the method is limited to surface/near-surface and ferromagnetic materials"],
				["نعم، إذا كان التيار مرتفعاً", "Yes, if current is high"],
				["لا، لأن MT يكشف العيوب الداخلية فقط", "No, because MT only finds internal flaws"]
			], 1, "غياب الدلالة داخل حدود الطريقة لا ينفي وجود عيب خارج هذه الحدود.", "Absence of an indication within method limits does not exclude a flaw outside them."),
			quizBank: [quiz("mt-interpretation-q2", "ما الفرق بين دلالة ذات صلة ودلالة كاذبة في MT؟", "What is the difference between relevant and false indication in MT?", [
				["ذات الصلة مرتبطة بانقطاع؛ الكاذبة بسبب تلوث/خدوش سطح/تراكم جسيمات", "Relevant relates to discontinuity; false due to contamination/scratches/particle buildup"],
				["لا فرق", "No difference"],
				["الكاذبة تعني رفضاً دائماً", "False always means reject"],
				["ذات الصلة تعني قبولاً دائماً", "Relevant always means accept"]
			], 0, "التفسير يحتاج تنظيفاً وفحصاً دقيقاً.", "Interpretation requires cleaning and careful examination.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("mt-interpretation-q3", "إذا وجدت دلالة حادة خطية في MT، ماذا تفعل؟", "If you find a sharp linear indication in MT, what should you do?", [
				["تنظيف/إعادة فحص حسب الإجراء وتوثيقها وتقييمها من مؤهل", "Clean/recheck per procedure, document and have qualified evaluation"],
				["طلاؤها مباشرة", "Paint over it immediately"],
				["تجاهلها لأنها جميلة", "Ignore it because it looks sharp"],
				["اعتبارها دائماً خدشاً", "Always call it a scratch"]
			], 0, "الدلالة الخطية الحادة تحتاج تقييماً حذراً.", "Sharp linear indications require careful evaluation.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-mt-indications",
				"nde-mt-orientation",
				"nde-mt-continuous",
				"nde-mt-stationary"
			],
			prerequisiteLessonIds: ["mt-equipment"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-mt-indications",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Wet Indication Examples.", "Supporting reading: Magnetic Particle — Wet Indication Examples.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-orientation",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Field Orientation and Flaw Detectability.", "Supporting reading: Magnetic Particle — Field Orientation and Flaw Detectability.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-continuous",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Continuous and Residual Techniques.", "Supporting reading: Magnetic Particle — Continuous and Residual Techniques.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-mt-stationary",
					verified: true,
					note: t("مرجع قراءة داعم: Magnetic Particle — Stationary Equipment.", "Supporting reading: Magnetic Particle — Stationary Equipment.")
				}
			],
			governance: GOV$2,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-mt",
				pageNumber: 5
			}
		}
	],
	standards: [
		"ASME Sec V Art. 7",
		"ASTM E709 / E1444",
		"ISO 9934"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/MagParticle/index.xhtml",
	limits: t("لا يمنح المقرر تأهيل MT ولا يحدد قيم تيار أو تركيز ملزمة. القيم والإجراءات تأتي من مواصفة العقد والكود والإجراء المعتمد والمعدات المستخدمة.", "The course does not qualify an MT inspector or set mandatory current or concentration values. Values and procedures come from the contract specification, code, approved procedure and equipment.")
};
//#endregion
//#region src/data/ndeEd/ut.ts
var UT_GOV = {
	status: "under_technical_review",
	technicalReviewerRole: "UT Level III / SME",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Pilot educational audit - added prerequisites, assumptions/limits, reference trace, and expanded quiz bank. Requires SME/Level III technical review before authoritative publication."]
};
var RT_READING = (sourceId, noteAr, noteEn) => ({
	kind: "reading_support",
	sourceId,
	verified: true,
	note: t(noteAr, noteEn)
});
var NORM_PENDING = (title, noteAr, noteEn) => ({
	kind: "normative_standard",
	title,
	verified: false,
	note: t(noteAr, noteEn)
});
var utCourse = {
	id: "nde-ut",
	disciplineId: "conventional_ndt",
	code: "UT",
	level: "level1",
	accent: "#22d3ee",
	title: t("الموجات فوق الصوتية (UT)", "Ultrasonic Testing (UT)"),
	subtitle: t("المبدأ، الحزمة، العرض، المعايرة، اللحام، والتقنيات المتقدمة", "Principle, beam, display, calibration, welds and advanced techniques"),
	description: t("مقرر UT من الفيزياء إلى قرار الفحص: توليد الصوت، شكل الحزمة، عرض A-Scan، معايرة DAC، فحص اللحام بالزاوية، ولمحة عن الغمر وEMAT وPAUT/TOFD. المحتوى أصلي وهيكل الموضوعات متتبع لصفحات nde-ed.org. هذه النسخة خضعت لتدقيق تعليمي أولي وتحتاج مراجعة فنية Level III قبل اعتمادها مرجعاً نهائياً.", "UT from physics to inspection decisions: sound generation, beam shape, A-Scan display, DAC calibration, angle-beam weld inspection, and an outline of immersion, EMAT and PAUT/TOFD. Original content following the nde-ed.org topic structure. This version has undergone an initial educational audit and requires Level III technical review before authoritative publication."),
	prerequisites: t("إكمال phy-waves وphy-impedance، وأساسيات حساب المثلثات.", "Complete phy-waves and phy-impedance, plus basic trigonometry."),
	outcomes: [
		t("حساب الطول الموجي والمنطقة القريبة وزاوية الانتشار.", "Calculate wavelength, near field and beam divergence."),
		t("قراءة A-Scan وضبط البوابة والمعايرة.", "Read an A-Scan and set gates and calibration."),
		t("بناء منحنى DAC واستخدامه في تقييم الإشارة.", "Build and use a DAC curve for signal evaluation."),
		t("تحديد موقع عيب في لحام بحزمة مائلة.", "Locate a weld flaw with an angle beam."),
		t("شرح حدود UT ومتى تُستخدم تقنيات متقدمة.", "Explain UT limits and when advanced techniques apply.")
	],
	lessons: [
		{
			id: "ut-principles",
			title: t("توليد الصوت والنبضة والصدى", "Sound generation, pulse and echo"),
			summary: t("كيف يتحول الجهد الكهربائي إلى صورة داخل المعدن؟", "How an electrical voltage becomes an image inside metal."),
			minutes: 20,
			objectives: [
				t("شرح عمل المسبار الكهروضغطي.", "Explain piezoelectric probe operation."),
				t("ربط التردد بالطول الموجي والحساسية.", "Relate frequency to wavelength and sensitivity."),
				t("تفسير زمن الرحلة والمسار ذهاباً وعودة.", "Interpret time of flight and the round-trip path.")
			],
			sections: [
				{
					heading: t("المسبار", "The probe"),
					body: t("تحتوي البلورة الكهروضغطية على شحنة تتغير عند تشوهها، والعكس. نبضة كهربائية تجعلها تهتز وتولد موجة صوتية، والصدى العائد يجعلها تولد جهداً. المسبار قد يكون طولياً أو مائلاً أو سطحياً حسب التطبيق، والترددات الصناعية عادة بين 0.5 و15 MHz. اختيار نوع المسبار والتردد يتبع إجراء الفحص وخصائص المادة وهدف الفحص.", "A piezoelectric crystal develops charge when strained and deforms when charged. An electrical pulse makes it vibrate and launch sound; a returning echo makes it generate a voltage. Probes may be longitudinal, angle or surface wave, with industrial frequencies typically 0.5–15 MHz. Probe type and frequency selection follow the inspection procedure, material properties and inspection objective.")
				},
				{
					heading: t("زمن الرحلة", "Time of flight"),
					body: t("في pulse-echo يقطع الصوت المسافة إلى العاكس ثم يعود، لذلك t = 2d/v. المسار يعتمد على سرعة المادة ونمط الموجة والحرارة. تأخير المسبار والغطاء الأمامي/الوتد يجب تعويضه في المعايرة. قراءة سمك أو مسار دون تعويض تأخير أو تحقق من السرعة تعطي قراءة منحازة.", "In pulse-echo, sound travels to the reflector and back, so t = 2d/v. Path depends on material velocity, wave mode and temperature. Probe delay and wear plate/wedge delay must be compensated during calibration. A thickness or path reading without delay compensation or velocity verification is biased.")
				},
				{
					heading: t("التردد والاختراق", "Frequency and penetration"),
					body: t("التردد الأعلى يعطي طولاً موجياً أقصر وحساسية أفضل لعيوب صغيرة، لكنه يزيد التوهين والضوضاء في الحبيبات الخشنة. التردد المنخفض أفضل للمواد السميكة أو ذات الحبيبات الكبيرة. اختيار التردد يحدده الإجراء والقطعة، ويجب التحقق منه عملياً على الكتلة المرجعية.", "Higher frequency gives a shorter wavelength and better sensitivity to small flaws, but more attenuation and grain noise. Lower frequency suits thick or coarse-grained materials. Frequency choice is set by procedure and part, and should be verified on the reference block.")
				}
			],
			workedExample: {
				prompt: t("سرعة 5920 m/s وزمن ذهاب وعودة 10 µs. احسب السمك.", "Velocity 5920 m/s and a 10 µs round-trip time. Calculate thickness."),
				solution: t("t = 2d/v ⇒ d = v×t/2 = 5920 × 10×10^-6 / 2 = 0.0296 m = 29.6 mm. لا تنسَ القسمة على 2 أو تعويض تأخير المسبار والتحقق من معايرة السرعة.", "t = 2d/v ⇒ d = v×t/2 = 5920 × 10×10^-6 / 2 = 0.0296 m = 29.6 mm. Do not omit the factor of two, probe-delay compensation, or velocity calibration verification.")
			},
			exercise: {
				prompt: t("نفس السرعة وزمن 20 µs. احسب السمك.", "Same velocity with a 20 µs round trip. Calculate thickness."),
				hint: t("d = v×t/2.", "d = v×t/2."),
				answer: t("d = 5920 × 20×10^-6 / 2 = 0.0592 m = 59.2 mm.", "d = 5920 × 20×10^-6 / 2 = 0.0592 m = 59.2 mm.")
			},
			quiz: quiz("ut-principles-q1", "لماذا نقسم زمن pulse-echo على اثنين عند حساب السمك؟", "Why divide pulse-echo time by two when calculating thickness?", [
				["لتعويض التردد", "To compensate frequency"],
				["لأن الصوت يقطع المسافة ذهاباً وعودة", "Because sound travels the path out and back"],
				["لإلغاء التوهين", "To cancel attenuation"],
				["لأن السرعة تتضاعف", "Because velocity doubles"]
			], 1, "الزمن المقاس يشمل الاتجاهين، والمسافة أحادية الاتجاه.", "Measured time covers both directions; thickness is one way.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-principles-q2", "ما الأثر المتوقع لرفع تردد المسبار مع بقاء المادة كما هي؟", "What is the expected effect of increasing probe frequency on the same material?", [
				["طول موجي أقصر وحساسية أعلى عادةً للعيوب الصغيرة مع زيادة التوهين", "Shorter wavelength and usually higher sensitivity to small flaws, with increased attenuation"],
				["طول موجي أطول واختراق أقل", "Longer wavelength and less penetration"],
				["لا يتغير شيء طالما السرعة ثابتة", "Nothing changes as long as velocity is constant"],
				["يزداد زمن الرحلة لنفس السمك", "Round-trip time increases for the same thickness"]
			], 0, "زيادة التردد تقلل λ وتزيد الحساسية للعيوب الصغيرة، لكنها قد تزيد التوهين وضوضاء الحبيبات.", "Higher frequency reduces λ and can improve sensitivity to small flaws, but may increase attenuation and grain noise.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-principles-q3", "بعد تغيير المسبار، ما الإجراء الصحيح قبل قياس السمك؟", "After changing the probe, what should be done before thickness measurement?", [
				["البدء مباشرة لأن المادة نفسها", "Start immediately because the material is the same"],
				["إعادة المعايرة/التحقق من السرعة وتأخير المسبار حسب الإجراء", "Recalibrate/verify velocity and probe delay per procedure"],
				["رفع الكسب فقط حتى تظهر الإشارة", "Only increase gain until the signal appears"],
				["تغيير وسيط الاقتران يكفي", "Changing couplant is enough"]
			], 1, "تغيير المسبار قد يغير التأخير والاستجابة؛ يجب التحقق من المعايرة قبل القياس.", "Changing the probe can change delay and response; calibration must be verified before measurement.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-principles",
				"nde-ut-piezo",
				"nde-ut-normal"
			],
			prerequisiteLessonIds: ["phy-waves", "phy-impedance"],
			assumptionsAndLimits: [
				t("المعادلات تفترض انتشاراً مستقيماً وسرعة معروفة في مادة متجانسة نسبياً.", "Equations assume straight-line propagation and known velocity in a reasonably homogeneous material."),
				t("القياس يعتمد على معايرة صحيحة وتعويض تأخير المسبار/الوتد.", "Measurement depends on correct calibration and probe/wedge delay compensation."),
				t("اختيار التردد والمسبار يخضع لإجراء الفحص المعتمد، وليس لهذه الأمثلة فقط.", "Probe/frequency selection follows the approved inspection procedure, not only these examples.")
			],
			referenceTrace: [
				RT_READING("nde-ut-principles", "مرجع قراءة داعم لمبدأ pulse-echo.", "Supporting reading for pulse-echo principle."),
				RT_READING("nde-ut-piezo", "مرجع قراءة داعم للمسبار الكهروضغطي.", "Supporting reading for piezoelectric transducers."),
				RT_READING("nde-ut-normal", "مرجع قراءة داعم للفحص بالحزمة العمودية.", "Supporting reading for normal beam inspection."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "مرجع معياري محتمل لتقنية UT؛ يجب التحقق من الإصدار والبند المطبق قبل الاستشهاد.", "Potential normative UT technique reference; verify applicable edition and clause before citation.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_ut"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 1
			},
			labId: "ut_lab"
		},
		{
			id: "ut-beam",
			title: t("الحزمة والمنطقة القريبة والاقتران", "Beam, near field and coupling"),
			summary: t("أين تكون الحساسية أعلى، وكيف تنتشر الحزمة؟", "Where is sensitivity highest, and how does the beam spread?"),
			minutes: 22,
			objectives: [
				t("حساب المنطقة القريبة N.", "Calculate the near field N."),
				t("تقدير زاوية انتشار الحزمة.", "Estimate beam divergence."),
				t("شرح أثر وسيط الاقتران والزاوية.", "Explain couplant and angle effects.")
			],
			sections: [
				{
					heading: t("المنطقة القريبة", "Near field"),
					body: t("في المنطقة القريبة (Fresnel) تتداخل الموجات وتتغير الشدة بشكل معقد، وقد لا يكون تقييم السعة موثوقاً. لبلورة دائرية قطرها D وطول موجي λ: N = D²/(4λ). قطر أكبر أو تردد أعلى يزيد N. تبدأ المنطقة البعيدة بعد N وتكون الحزمة أكثر انتظاماً، لكن الحساب يظل تقريباً يعتمد على افتراضات المسبار والمادة.", "In the near field (Fresnel) waves interfere and intensity varies in a complex way, so amplitude evaluation may be unreliable. For a circular crystal of diameter D and wavelength λ: N = D²/(4λ). A larger crystal or higher frequency increases N. The far field begins beyond N and is more uniform, but the calculation remains an approximation dependent on probe and material assumptions.")
				},
				{
					heading: t("انتشار الحزمة", "Beam spread"),
					body: t("تنحرف الحزمة تدريجياً عن المحور. زاوية نصف الانتشار التقريبية: sin θ ≈ 0.51 λ/D (للبلورة الدائرية). كلما كبر D أو صغر λ ضاقت الحزمة. الحزمة الضيقة تعطي تحديداً أفضل للموقع لكن تغطية أقل لكل تمريرة، لذلك يجب الموازنة بين الحساسية والتغطية وفق الإجراء.", "The beam gradually diverges. Approximate half-angle: sin θ ≈ 0.51 λ/D for a circular crystal. Larger D or smaller λ narrows the beam. A narrow beam localises better but covers less area per pass, so sensitivity and coverage must be balanced per procedure.")
				},
				{
					heading: t("الاقتران والزاوية", "Coupling and angle"),
					body: t("وسيط الاقتران يزيل الفجوة الهوائية. سماكة الوسيط وحالته تؤثران على السعة، ويجب إعادة المعايرة عند تغييره. في الحزمة المائلة، قانون سنيل يحدد زاوية الانكسار: sin θ1/v1 = sin θ2/v2. الزوايا الحرجة تنتج موجات سطحية أو انعكاساً كلياً؛ اختيار الزاوية يجب أن يكون مبنياً على هندسة القطعة والعيب المتوقع والإجراء.", "Couplant removes the air gap. Its thickness and condition affect amplitude, so recalibrate when it changes. For angle beams, Snell’s law sets refraction: sin θ1/v1 = sin θ2/v2. Critical angles produce surface waves or total reflection; angle selection must be based on part geometry, expected flaw orientation and procedure.")
				}
			],
			workedExample: {
				prompt: t("بلورة 10 mm وλ=1.48 mm. احسب N.", "A 10 mm crystal with λ = 1.48 mm. Calculate N."),
				solution: t("N = D²/(4λ) = 100/(4×1.48) = 16.9 mm. تقييم السعة داخل هذه المسافة يحتاج حذراً، وقد يتطلب الإجراء تعويضاً أو ترتيب فحص مناسب.", "N = D²/(4λ) = 100/(4×1.48) = 16.9 mm. Amplitude evaluation within this distance needs care, and the procedure may require compensation or a suitable inspection arrangement.")
			},
			exercise: {
				prompt: t("بنفس البلورة، احسب زاوية نصف الانتشار sin θ ≈ 0.51λ/D.", "With the same crystal, calculate the half-angle sin θ ≈ 0.51λ/D."),
				hint: t("0.51 × 1.48 / 10.", "0.51 × 1.48 / 10."),
				answer: t("sin θ ≈ 0.0755 ⇒ θ ≈ 4.3° لكل جانب.", "sin θ ≈ 0.0755 ⇒ θ ≈ 4.3° per side.")
			},
			quiz: quiz("ut-beam-q1", "ماذا يحدث للمنطقة القريبة N عند زيادة التردد مع ثبات قطر البلورة؟", "What happens to the near field N when frequency increases at fixed crystal diameter?", [
				["تقل", "It decreases"],
				["تزيد", "It increases"],
				["لا تتغير", "It is unchanged"],
				["تصبح صفراً", "It becomes zero"]
			], 1, "λ يقل مع زيادة التردد، وN = D²/(4λ) يزيد.", "λ decreases as frequency rises, so N = D²/(4λ) increases.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-beam-q2", "لماذا قد تكون مقارنة السعة داخل المنطقة القريبة غير موثوقة؟", "Why can amplitude comparison be unreliable in the near field?", [
				["لأن سرعة الصوت تصبح صفراً", "Because sound velocity becomes zero"],
				["لأن تداخل الموجات يسبب تغيرات معقدة في الشدة", "Because wave interference causes complex intensity variations"],
				["لأن الاقتران لا يعمل في المنطقة القريبة", "Because couplant does not work in the near field"],
				["لأن A-Scan لا يعمل", "Because A-Scan does not work"]
			], 1, "في Fresnel zone تتداخل الموجات فتتغير الشدة موضعياً، لذلك تقييم السعة يحتاج حذراً.", "In the Fresnel zone, interference causes local intensity variations, so amplitude evaluation needs caution.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-beam-q3", "ما الخطر العملي لتغيير وسيط الاقتران دون إعادة تحقق؟", "What is the practical risk of changing couplant without re-verification?", [
				["لا خطر لأن الاقتران ليس له تأثير", "No risk because couplant has no effect"],
				["قد تتغير السعة/الاستجابة فتتأثر المقارنة والمعايرة", "Amplitude/response may change, affecting comparison and calibration"],
				["يتغير سمك المادة", "Material thickness changes"],
				["تنعكس الإشارة دائماً بنسبة 100%", "The signal is always reflected 100%"]
			], 1, "الاقتران يؤثر على نقل الطاقة؛ أي تغيير قد يتطلب إعادة تحقق حسب الإجراء.", "Couplant affects energy transfer; changes may require re-verification per procedure.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-beamspread",
				"nde-ut-fields",
				"nde-ut-formulas",
				"nde-ut-couplant"
			],
			prerequisiteLessonIds: ["ut-principles"],
			assumptionsAndLimits: [
				t("معادلات N وانتشار الحزمة هنا تقريبية لبلورة دائرية piston-like.", "Near-field and beam-spread formulas here are approximations for a circular piston-like crystal."),
				t("تأثيرات الهندسة، الحبيبات، عدم التجانس، وسطح الدخول قد تغير سلوك الحزمة فعلياً.", "Geometry, grain structure, inhomogeneity and entry surface can alter real beam behavior."),
				t("اختيار الاقتران والزاوية يجب أن يتبع الإجراء المعتمد والتحقق العملي.", "Couplant and angle selection must follow the approved procedure and practical verification.")
			],
			referenceTrace: [
				RT_READING("nde-ut-beamspread", "مرجع قراءة داعم لانتشار الحزمة.", "Supporting reading for beam spread."),
				RT_READING("nde-ut-fields", "مرجع قراءة داعم للمجال الإشعاعي.", "Supporting reading for radiated fields."),
				RT_READING("nde-ut-formulas", "مرجع قراءة داعم للمعادلات.", "Supporting reading for formulas."),
				RT_READING("nde-ut-couplant", "مرجع قراءة داعم للاقتران.", "Supporting reading for couplant."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "للتحقق من متطلبات المعايرة/الحزمة/الإجراء حسب الإصدار المطبق.", "Verify calibration/beam/procedure requirements against the applicable edition.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_ut"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 2
			}
		},
		{
			id: "ut-presentation",
			title: t("عرض البيانات: A-Scan وB-Scan وC-Scan", "Data presentation: A, B and C scans"),
			summary: t("كيف تقرأ الشاشة قبل أن تثق بالرقم؟", "How to read the screen before trusting the number."),
			minutes: 20,
			objectives: [
				t("تفسير محاور A-Scan والبوابات.", "Interpret A-Scan axes and gates."),
				t("التمييز بين B-Scan وC-Scan.", "Distinguish B-Scan and C-Scan."),
				t("استخدام dB ومقارنة السعة.", "Use dB and amplitude comparison.")
			],
			sections: [
				{
					heading: t("A-Scan", "A-Scan"),
					body: t("A-Scan يعرض السعة مقابل الزمن/المسافة على خط واحد. المحور الأفقي يمثل المسار أو الزمن، والرأسي السعة. البوابة (gate) تحدد نافذة زمنية لالتقاط إشارة وقياسها. إشارة البداية هي النبضة الأولية، وإشارة السطح قد تكون قريبة منها، ثم تأتي إشارات العيوب والظهر. ضبط البوابات والمعايرة يحدد معنى القراءة.", "A-Scan shows amplitude versus time/distance along one line. The horizontal axis is path or time; the vertical is amplitude. A gate defines a time window for capturing and measuring a signal. The initial pulse is at the start, a surface echo may follow, then flaw and back-wall echoes. Gate setup and calibration define what the reading means.")
				},
				{
					heading: t("B-Scan وC-Scan", "B-Scan and C-Scan"),
					body: t("B-Scan يعرض مقطعاً رأسياً (المسافة مقابل العمق) ويظهر امتداد العيب في العمق. C-Scan يعرض خريطة مسقطية للسطح ويظهر توزيع العيوب أفقياً. كلاهما يحتاج ترميز موضع المسبار. الصورة لا تلغي الحاجة إلى معايرة وسرعة صوت صحيحة وتفسير مؤهل.", "B-Scan shows a vertical section (distance versus depth) and reveals flaw extent in depth. C-Scan shows a plan view and reveals lateral distribution. Both require probe position encoding. An image does not remove the need for calibration, correct velocity and qualified interpretation.")
				},
				{
					heading: t("السعة والـ dB", "Amplitude and dB"),
					body: t("تُقارن السعات عادة بالديسيبل: ΔdB = 20 log(A2/A1). مضاعفة السعة تعني +6 dB تقريباً، ونصفها −6 dB. منحنى DAC يعوض تغير السعة مع المسافة، لذا تُقارن الإشارات بعد التصحيح لا قبلها. لا تقارن ارتفاع شاشة من أجهزة مختلفة دون معايرة، ولا تحول فرق dB مباشرة إلى حجم عيب دون طريقة تقييم معتمدة.", "Amplitudes are commonly compared in decibels: ΔdB = 20 log(A2/A1). Doubling amplitude is about +6 dB; halving is −6 dB. A DAC curve compensates amplitude change with distance, so signals are compared after correction, not before. Do not compare screen heights from different instruments without calibration, and do not convert dB difference directly to flaw size without an approved evaluation method.")
				}
			],
			workedExample: {
				prompt: t("إشارة 80% وأخرى 40% على نفس المعايرة. ما فرق dB؟", "Signals of 80% and 40% on the same calibration. What is the dB difference?"),
				solution: t("ΔdB = 20 log(80/40) = 20 log 2 ≈ 6 dB. الأولى أعلى بـ6 dB، وليست «ضعف العيب» بالضرورة؛ السعة تعتمد على الحجم والاتجاه والمسافة والعاكسية.", "ΔdB = 20 log(80/40) = 20 log 2 ≈ 6 dB. The first is 6 dB higher, not necessarily twice the flaw size; amplitude depends on size, orientation, distance and reflectivity.")
			},
			exercise: {
				prompt: t("إشارة 60% وأخرى 120% (بعد التصحيح). ما فرق dB؟", "Signals of 60% and 120% after correction. What is the dB difference?"),
				hint: t("20 log(120/60) = 20 log 2.", "20 log(120/60) = 20 log 2."),
				answer: t("نحو 6 dB، لأن النسبة 2:1.", "About 6 dB, because the ratio is 2:1.")
			},
			quiz: quiz("ut-presentation-q1", "ماذا يمثل المحور الأفقي في A-Scan؟", "What does the horizontal axis of an A-Scan represent?", [
				["السعة", "Amplitude"],
				["الزمن أو المسار", "Time or path"],
				["التردد", "Frequency"],
				["درجة الحرارة", "Temperature"]
			], 1, "A-Scan يرسم السعة رأسياً مقابل الزمن/المسافة أفقياً.", "A-Scan plots amplitude vertically against time/distance horizontally.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-presentation-q2", "إشارتان على نفس الإعداد: الأولى 40% والثانية 20%. ما الفرق التقريبي؟", "Two signals on the same setup: 40% and 20%. What is the approximate difference?", [
				["+6 dB", "+6 dB"],
				["-6 dB", "-6 dB"],
				["+20 dB", "+20 dB"],
				["0 dB", "0 dB"]
			], 1, "النسبة 20/40 = 0.5، و20 log(0.5) ≈ -6 dB.", "Ratio 20/40 = 0.5, and 20 log(0.5) ≈ -6 dB.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-presentation-q3", "لماذا لا تكفي صورة C-Scan وحدها لاتخاذ قرار قبول نهائي؟", "Why is a C-Scan image alone insufficient for a final acceptance decision?", [
				["لأن C-Scan لا يمكن عرضها على الكمبيوتر", "Because C-Scan cannot be displayed on a computer"],
				["لأن القرار يحتاج معايرة صحيحة، تفسير مؤهل، ومعيار قبول/إجراء معتمد", "Because the decision needs correct calibration, qualified interpretation, and an approved acceptance criterion/procedure"],
				["لأن C-Scan يلغي الحاجة للمعايرة", "Because C-Scan removes the need for calibration"],
				["لأن جميع إشارات C-Scan هي عيوب مرفوضة", "Because all C-Scan signals are rejectable defects"]
			], 1, "العرض المرئي أداة تفسير؛ قرار القبول يحتاج سياق معايرة وإجراء وكود ومؤهل.", "A visual display is an interpretation tool; acceptance needs calibration context, procedure/code and qualified personnel.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-presentation",
				"nde-ut-dac",
				"nde-ut-normal"
			],
			prerequisiteLessonIds: ["ut-principles"],
			assumptionsAndLimits: [
				t("مقارنات dB صالحة فقط ضمن نفس الإعداد/المعايرة أو بعد تصحيح مناسب.", "dB comparisons are valid only within the same setup/calibration or after appropriate correction."),
				t("فرق السعة ليس قياساً مباشراً لحجم العيب.", "Amplitude difference is not a direct flaw-size measurement."),
				t("العروض B/C تحتاج ترميز موضع ومعايرة صحيحة.", "B/C-scan displays require position encoding and correct calibration.")
			],
			referenceTrace: [
				RT_READING("nde-ut-presentation", "مرجع قراءة داعم لعروض A/B/C.", "Supporting reading for A/B/C-scan presentation."),
				RT_READING("nde-ut-dac", "مرجع قراءة داعم لمقارنة السعة بعد التصحيح.", "Supporting reading for corrected amplitude comparison."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "تحقق من متطلبات التسجيل والعرض حسب الإصدار والإجراء.", "Verify recording/display requirements against applicable edition and procedure.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 3
			},
			labId: "ut_lab"
		},
		{
			id: "ut-calibration",
			title: t("المعايرة ومنحنى DAC", "Calibration and the DAC curve"),
			summary: t("كيف تجعل السعة قابلة للمقارنة؟", "How to make amplitude comparable."),
			minutes: 22,
			objectives: [
				t("شرح خطوات المعايرة بالكتل المرجعية.", "Explain calibration with reference blocks."),
				t("بناء DAC من عاكسات معروفة.", "Build a DAC from known reflectors."),
				t("تحديد المنطقة الميتة والدقة وحدود استخدام DAC.", "Identify dead zone, resolution and DAC use limits.")
			],
			sections: [
				{
					heading: t("المعايرة", "Calibration"),
					body: t("المعايرة تضبط سرعة الصوت وتأخير المسبار والمدى قبل الفحص. تُستخدم كتلة مرجعية بمادة وحالة سطح قريبة من القطعة قدر الإمكان. المعايرة ليست «ضبط الصفر» فقط؛ تشمل التحقق من الدقة، الخطية، المنطقة الميتة، الدقة المحورية، والتكرارية حسب الإجراء. تُعاد أو يُتحقق منها عند تغيير المسبار، الكابل، الوتد، الوسيط، الجهاز، أو أي إعداد مؤثر.", "Calibration sets velocity, probe delay and range before inspection. A reference block with material and surface condition as close as practical to the part is used. Calibration is not just zeroing; it includes verifying accuracy, linearity, dead zone, resolution and repeatability as required by procedure. Recalibrate or verify when probe, cable, wedge, couplant, instrument or any influencing setting changes.")
				},
				{
					heading: t("منحنى DAC", "DAC curve"),
					body: t("السعة المنعكسة من عاكس مرجعي مماثل تقل مع زيادة المسافة بسبب الانتشار والتوهين. يربط DAC السعة بالمسافة لعاكسات مرجعية معروفة، ويُستخدم كخط أساس للمقارنة. تُقيّم إشارة العيب بالنسبة لمنحنى DAC (مثلاً +6 dB أو −6 dB) ضمن نفس الإعداد. DAC ليس وحيداً دائماً: قد يستخدم الإجراء TCG أو DGS أو طرق تقييم أخرى. يجب توثيق نوع العاكس المرجعي، الكتلة، الإعدادات، وأي تصحيحات مطلوبة.", "Echo amplitude from a similar reference reflector falls with distance because of beam spread and attenuation. A DAC links amplitude to distance for known reference reflectors and provides a comparison baseline. A flaw signal is evaluated relative to DAC (for example +6 dB or −6 dB) within the same setup. DAC is not always the only method: procedures may use TCG, DGS or other evaluation methods. Document reflector type, block, settings and any required corrections.")
				},
				{
					heading: t("المنطقة الميتة والدقة وحدود القرار", "Dead zone, resolution and decision limits"),
					body: t("المنطقة الميتة هي المسافة بعد النبضة الأولية التي لا يمكن فيها تمييز إشارة قريبة. تزداد مع النبضة الطويلة والتردد المنخفض. الدقة هي القدرة على فصل إشارتين متقاربتين. العيوب القريبة من السطح قد تحتاج مسبار تأخير، حزمة مزدوجة، أو تقنية أخرى. الأهم: قراءة بالنسبة لـ DAC ليست قرار قبول/رفض؛ قرار القبول يتبع الكود/الإجراء المعتمد وسياق العيب.", "The dead zone is the distance after the initial pulse where a nearby echo cannot be resolved. It increases with long pulses and lower frequency. Resolution is the ability to separate two close echoes. Near-surface flaws may need a delay-line, dual-element probe, or another technique. Critically: a DAC-relative reading is not an accept/reject decision; acceptance follows the approved code/procedure and flaw context.")
				}
			],
			workedExample: {
				prompt: t("إشارة عيب 50% ومنحنى DAC عند 25% لنفس المسافة. ما القراءة؟", "A flaw signal is 50% and DAC is 25% at the same distance. What is the reading?"),
				solution: t("النسبة 2:1 تعني +6 dB فوق DAC تقريباً (20 log 2). سجّل «+6 dB relative to DAC» مع المسافة، الإعداد، ونوع العاكس المرجعي. لا تحوّل ذلك إلى قبول/رفض دون معيار الكود/الإجراء المعتمد.", "A 2:1 ratio is about +6 dB above DAC (20 log 2). Record “+6 dB relative to DAC” with distance, setup, and reference reflector type. Do not convert that into accept/reject without the approved code/procedure criterion.")
			},
			exercise: {
				prompt: t("إشارة 100% وDAC 50%. ما الفرق dB؟", "A 100% signal with DAC at 50%. What is the dB difference?"),
				hint: t("20 log(100/50).", "20 log(100/50)."),
				answer: t("+6 dB فوق DAC.", "+6 dB above DAC.")
			},
			quiz: quiz("ut-calibration-q1", "لماذا لا تُقارن السعة المطلقة بين أعماق مختلفة؟", "Why is absolute amplitude not compared across different depths?", [
				["لأن التردد يتغير تلقائياً", "Because frequency changes automatically"],
				["لأن السعة تقل مع المسافة بسبب الانتشار والتوهين", "Because amplitude falls with distance due to spread and attenuation"],
				["لأن الشاشة لا تعرض السعة", "Because the screen does not show amplitude"],
				["لأن العيب يتغير حجمه", "Because the flaw changes size"]
			], 1, "DAC يعوض هذا التغير لتصبح المقارنة ذات معنى.", "DAC compensates this change so comparison is meaningful.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [
				quiz("ut-calibration-q2", "أي إجراء مطلوب بعد تغيير الوتد أو الكابل أو وسيط الاقتران؟", "Which action is required after changing wedge, cable or couplant?", [
					["لا شيء إذا كانت الإشارة مرئية", "Nothing if the signal is visible"],
					["إعادة تحقق/معايرة حسب الإجراء قبل الاستمرار", "Re-verify/recalibrate per procedure before continuing"],
					["زيادة الكسب فقط", "Only increase gain"],
					["تغيير لون الشاشة", "Change screen color"]
				], 1, "أي تغيير مؤثر قد يغير الاستجابة أو المسار؛ يجب التحقق قبل تسجيل قرارات فحص.", "Influencing changes can alter response/path; verification is needed before recording inspection decisions.", {
					category: "application",
					difficulty: "medium",
					reviewStatus: "approved"
				}),
				quiz("ut-calibration-q3", "إشارة مسجلة عند +6 dB DAC. ما العبارة الأدق؟", "A signal is recorded at +6 dB DAC. Which statement is most accurate?", [
					["العيب مرفوض تلقائياً", "The flaw is automatically rejectable"],
					["القطعة مقبولة لأن DAC تم بناؤه", "The part is accepted because DAC was built"],
					["السعة أعلى من مرجع DAC بنفس الإعداد؛ قرار القبول يحتاج الكود/الإجراء المعتمد", "Amplitude is above DAC reference in the same setup; acceptance needs approved code/procedure"],
					["قياس +6 dB يعني أن طول العيب 6 مم", "A +6 dB reading means flaw length is 6 mm"]
				], 2, "قراءة DAC تصف السعة بالنسبة لمرجع؛ القبول/الرفض قرار كودي/إجرائي منفصل.", "A DAC reading describes amplitude relative to a reference; accept/reject is a separate code/procedure decision.", {
					category: "critical_thinking",
					difficulty: "hard",
					reviewStatus: "approved"
				}),
				quiz("ut-calibration-q4", "متى قد يكون DAC غير كافٍ وحده؟", "When might DAC alone be insufficient?", [
					["عندما نحتاج تعويض كسب متغير مع الزمن/العمق أو طريقة تقييم أخرى حسب الإجراء", "When time/depth gain compensation or another evaluation method is required by procedure"],
					["عندما تكون المادة معدنية", "When the material is metal"],
					["عندما يكون المسبار 5 MHz", "When the probe is 5 MHz"],
					["دائماً DAC يكفي لكل الحالات", "DAC is always sufficient for all cases"]
				], 0, "بعض الإجراءات تستخدم TCG/DGS أو متطلبات خاصة؛ اختيار الطريقة يتبع الإجراء والمعيار المطبق.", "Some procedures use TCG/DGS or special requirements; method selection follows the procedure and applicable standard.", {
					category: "understanding",
					difficulty: "medium",
					reviewStatus: "approved"
				})
			],
			sources: [
				"nde-ut-calibration",
				"nde-ut-dac",
				"nde-ut-formulas"
			],
			prerequisiteLessonIds: ["ut-principles", "ut-presentation"],
			assumptionsAndLimits: [
				t("أمثلة DAC هنا تعليمية ولا تمثل منحنى قبول كودي.", "DAC examples here are educational and do not represent a code acceptance curve."),
				t("يجب توثيق نوع العاكس المرجعي والكتلة والإعدادات وأي تصحيحات نقل/سطح مطلوبة بالإجراء.", "Reference reflector type, block, settings and any required transfer/surface corrections must be documented per procedure."),
				t("قراءة فوق/تحت DAC ليست قرار قبول أو رفض.", "A reading above/below DAC is not an accept/reject decision."),
				t("قرب العيب من السطح قد يتأثر بالمنطقة الميتة ويحتاج تقنية مناسبة.", "Near-surface flaws may be affected by dead zone and need an appropriate technique.")
			],
			referenceTrace: [
				RT_READING("nde-ut-calibration", "مرجع قراءة داعم للمعايرة.", "Supporting reading for calibration."),
				RT_READING("nde-ut-dac", "مرجع قراءة داعم لمنحنى DAC.", "Supporting reading for DAC curve."),
				RT_READING("nde-ut-formulas", "مرجع قراءة داعم للعلاقات الرياضية.", "Supporting reading for mathematical relations."),
				NORM_PENDING("ASME Section V, Article 4 (verify edition)", "تحقق من متطلبات الكتل المرجعية، DAC/TCG، والتحقق الدوري حسب الإصدار المطبق.", "Verify reference block, DAC/TCG and periodic verification requirements against the applicable edition.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 4
			},
			labId: "ut_lab"
		},
		{
			id: "ut-welds",
			title: t("فحص اللحام بالحزمة المائلة", "Angle-beam weld inspection"),
			summary: t("كيف تحدد موقع العيب من مسار الصوت؟", "How to locate a flaw from the sound path."),
			minutes: 24,
			objectives: [
				t("تطبيق قانون سنيل لاختيار الزاوية.", "Apply Snell’s law to select the angle."),
				t("حساب المسار والعمق والمسافة السطحية.", "Calculate path, depth and surface distance."),
				t("شرح أنماط المسح وتغطية منطقة اللحام.", "Explain scanning patterns and weld coverage.")
			],
			sections: [
				{
					heading: t("الزاوية والوضع", "Angle and setup"),
					body: t("تُستخدم حزمة قصية بزاوية 45° أو 60° أو 70° غالباً. يجب أن تكون الحزمة موجهة للكشف عن العيب المتوقع، وأن تغطي منطقة اللحام والمنطقة المتأثرة حرارياً. يحدد الإجراء والكود زوايا ومسافات وعواكس مرجعية. قبل المسح يجب التحقق من نقطة الخروج، زاوية الحزمة، معايرة المدى، والحساسية.", "A shear beam at 45°, 60° or 70° is common. The beam should be oriented to detect the expected flaw and cover the weld and heat-affected zone. Procedure and code define angles, distances and reference reflectors. Before scanning, verify exit point, beam angle, range calibration and sensitivity.")
				},
				{
					heading: t("حساب الموقع", "Location calculation"),
					body: t("لنفترض سماكة T وسطحين متوازيين وانتشار مستقيم: مسار نصف القفزة إلى الخلفية S = T / cos θ، والمسافة السطحية x = T tan θ. لقفزة كاملة S = 2T/cos θ و x = 2T tan θ. لإشارة عند مسار صوت Sᵢ داخل القفزة الأولى، العمق التقريبي d = Sᵢ cos θ والمسافة السطحية = Sᵢ sin θ (مع مراعاة أي نصف قفزة). هذه علاقات مبسطة؛ يجب تأكيدها برسم skip chart والتحقق العملي.", "Assuming thickness T, parallel surfaces and straight propagation: half-skip path to backwall S = T / cos θ, surface distance x = T tan θ. Full skip: S = 2T/cos θ, x = 2T tan θ. For an echo at sound path Sᵢ in the first leg, approximate depth d = Sᵢ cos θ and surface distance = Sᵢ sin θ (accounting for leg). These are simplified relations; confirm with a skip chart and practical verification.")
				},
				{
					heading: t("المسح والتغطية", "Scanning and coverage"),
					body: t("يشمل المسح الحركة على طول اللحام وعبره، مع اتجاهات متقابلة وزوايا مناسبة. يلزم تداخل كافٍ بين التمريرات لتغطية الحجم. العيوب الاتجاهية قد تظهر في اتجاه واحد فقط. يجب تمييز إشارات الهندسة (جذر، تاج، Hi-Lo، لحام خلفي) من إشارات العيوب باستخدام الرسم، الموقع، الحركة، وتأكيد من اتجاهات أخرى.", "Scanning includes movement along and across the weld with opposing directions and suitable angles. Sufficient overlap between passes is needed for volumetric coverage. Oriented flaws may appear in only one direction. Geometry echoes (root, cap, Hi-Lo, backing) must be distinguished from flaws using drawing, position, movement and confirmation from other directions.")
				},
				{
					heading: t("القبول والرفض حسب الكود", "Acceptance and rejection per code"),
					body: t("تحديد موقع العيب وتقدير حجمه ليس قرار قبول أو رفض. هل كل عيب مرفوض؟ لا. تُرفض الشقوق ونقص الانصهار ونقص التغلغل دون شرط حسب ASME Section VIII ‏Div 1 وB31.3، بينما تُرفض الدلالات الخطية فقط إذا تجاوزت خط المرجع (100% DAC) وحدود الطول في الكود (6 مم للسماكات حتى 19 مم، وثلث السماكة حتى 57 مم، و19 مم للسماكات الأكبر). في AWS D1.1 تُصنَّف الدلالات A–D حسب التقييم بالديسيبل، والفئة A مرفوضة دون شرط. الحكم يأتي دائمًا من الكود أو الإجراء المعتمد ونوع العيب وحجمه وموقعه، لا من السعة وحدها.", "Locating and sizing a flaw is not the accept/reject decision. Is every flaw rejected? No. Cracks, lack of fusion and incomplete penetration are rejectable unconditionally under ASME Sec VIII Div 1 and B31.3, while linear indications are rejected only when they exceed the reference level (100% DAC) and the code length limits (6 mm for t up to 19 mm, t/3 up to 57 mm, 19 mm above). In AWS D1.1 indications are classified A–D by decibel rating, Class A being unconditionally rejected. The verdict always comes from the approved code/procedure and the flaw type, size and location — never from amplitude alone.")
				}
			],
			workedExample: {
				prompt: t("سماكة 20 mm، زاوية 45°. احسب مسار نصف القفزة والمسافة السطحية.", "Thickness 20 mm, angle 45°. Calculate half-skip path and surface distance."),
				solution: t("S = 20/cos45° = 28.3 mm. x = 20×tan45° = 20 mm. القفزة الكاملة تعطي 56.6 mm و40 mm. إذا ظهرت الإشارة عند 28.3 mm وكانت على القفزة الأولى فقد تتوافق مع عمق قريب من 20 mm (مثل جذر)، لكن يجب تأكيد طبيعة الإشارة بالحركة والاتجاهات الأخرى.", "S = 20/cos45° = 28.3 mm. x = 20×tan45° = 20 mm. A full skip gives 56.6 mm and 40 mm. An echo at 28.3 mm on the first leg may correspond to near 20 mm depth (e.g. root), but signal character must be confirmed by movement and other directions.")
			},
			exercise: {
				prompt: t("زاوية 60° وسماكة 20 mm. احسب مسار نصف القفزة.", "Angle 60°, thickness 20 mm. Calculate the half-skip path."),
				hint: t("cos60° = 0.5.", "cos60° = 0.5."),
				answer: t("S = 20/0.5 = 40 mm، والمسافة السطحية 20×tan60° ≈ 34.6 mm.", "S = 20/0.5 = 40 mm, and surface distance 20×tan60° ≈ 34.6 mm.")
			},
			quiz: quiz("ut-welds-q1", "لماذا تُستخدم زوايا متعددة في فحص اللحام؟", "Why are multiple angles used in weld inspection?", [
				["لأن الصوت يتوقف عند 45°", "Because sound stops at 45°"],
				["للكشف عن عيوب باتجاهات وأعماق مختلفة", "To detect flaws at different orientations and depths"],
				["لتغيير سرعة الصوت", "To change sound velocity"],
				["لإلغاء الحاجة للمعايرة", "To remove the need for calibration"]
			], 1, "اتجاه العيب وعمقه يحددان الزاوية والمسار المناسبين؛ زاوية واحدة لا تغطي كل الحالات.", "Flaw orientation and depth determine suitable angle and path; one angle cannot cover everything.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-welds-q2", "إشارة تظهر عند مسار الصوت المتوقع لجذر اللحام. ما الخطوة الصحيحة التالية؟", "An echo appears at the expected root sound path. What is the next correct step?", [
				["تسجيلها كعيب رفض فوراً", "Record it immediately as a rejectable flaw"],
				["تجاهلها لأنها دائماً هندسة", "Ignore it because it is always geometry"],
				["تأكيد طبيعتها بالحركة، الاتجاه، الطول، والمقارنة مع رسم الوصلة", "Confirm its nature by movement, direction, length and comparison with weld drawing"],
				["رفع الكسب حتى تختفي", "Increase gain until it disappears"]
			], 2, "إشارات الجذر قد تكون هندسية أو عيباً؛ يجب تأكيدها قبل التصنيف.", "Root signals may be geometry or flaws; they must be characterized before classification.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-welds-q3", "ما الافتراض الأساسي في حسابات skip المبسطة؟", "What is a key assumption in simplified skip calculations?", [
				["سطوح متوازية وانتشار مستقيم وسرعة معروفة", "Parallel surfaces, straight propagation and known velocity"],
				["أن جميع العيوب كروية", "All flaws are spherical"],
				["أن الكسب لا يؤثر", "Gain has no effect"],
				["أن الاقتران غير مطلوب", "Couplant is not required"]
			], 0, "تغير الهندسة أو السطح أو السرعة يغير المسار الفعلي ويستلزم حذراً.", "Changes in geometry, surface or velocity change the actual path and require caution.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-angle1",
				"nde-ut-angle2",
				"nde-ut-weldments"
			],
			prerequisiteLessonIds: ["ut-beam", "ut-calibration"],
			assumptionsAndLimits: [
				t("حسابات skip المبسطة تفترض سماكة ثابتة، سطوح متوازية، وانتشار مستقيم.", "Simplified skip calculations assume constant thickness, parallel surfaces and straight propagation."),
				t("يجب التحقق من exit point/زاوية الحزمة/المعايرة قبل المسح.", "Exit point, beam angle and calibration must be verified before scanning."),
				t("تمييز إشارة الهندسة عن العيب يتطلب تحليل حركة وإتجاهات متعددة، وليس السعة وحدها.", "Distinguishing geometry from flaw signals requires movement/direction analysis, not amplitude alone.")
			],
			referenceTrace: [
				RT_READING("nde-ut-angle1", "مرجع قراءة داعم للحزمة المائلة وقانون سنيل.", "Supporting reading for angle beam and Snell’s law."),
				RT_READING("nde-ut-angle2", "مرجع قراءة داعم لحساب الموقع.", "Supporting reading for flaw location calculation."),
				RT_READING("nde-ut-weldments", "مرجع قراءة داعم لفحص اللحامات.", "Supporting reading for weld inspection."),
				NORM_PENDING("ISO 17640 / AWS D1.1 / ASME Section V Article 4 (verify editions)", "المعيار المطبق يعتمد على العقد والإجراء؛ تحقق من الإصدار والنطاق قبل أي استشهاد.", "Applicable standard depends on contract/procedure; verify edition and scope before citation.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-ut",
				pageNumber: 5
			},
			labId: "ut_lab"
		},
		{
			id: "ut-advanced",
			title: t("الغمر وEMAT وPAUT/TOFD", "Immersion, EMAT and PAUT/TOFD"),
			summary: t("ما الذي تضيفه التقنيات المتقدمة وما حدودها؟", "What advanced techniques add and where they stop."),
			minutes: 22,
			objectives: [
				t("شرح مبدأ الفحص بالغمر.", "Explain immersion testing."),
				t("تحديد مزايا EMAT وحدوده.", "Identify EMAT advantages and limits."),
				t("تمييز PAUT وTOFD عن UT التقليدي.", "Distinguish PAUT and TOFD from conventional UT.")
			],
			sections: [
				{
					heading: t("الغمر", "Immersion"),
					body: t("في الفحص بالغمر يكون المسبار والمعدة داخل سائل، ويُستخدم الماء غالباً كوسيط. يسمح ذلك بمسح آلي وتركيز جيد وزوايا متعددة، ويناسب القطع المعقدة والإنتاج الكبير. يحتاج التحكم في المسافة والزاوية ونظافة الماء وفقاعات الهواء التي تشوش الإشارة، كما يحتاج إعداد معايرة مناسب لمسار الماء/المعدن.", "In immersion testing the probe and part are in a liquid, often water. This enables automated scanning, good focusing and multiple angles, suitable for complex parts and production. It needs control of distance, angle and water cleanliness, since bubbles scatter the signal, and requires calibration setup appropriate for the water/metal path.")
				},
				{
					heading: t("EMAT", "EMAT"),
					body: t("محولات EMAT تولد الصوت كهرومغناطيسياً في السطح، ولا تحتاج وسيط اقتران سائلاً. تناسب الأسطح الساخنة أو الخشنة أو البعيدة، لكنها أقل كفاءة وقد تحتاج طاقة أعلى، وتعمل فقط على مواد موصلة/مغناطيسية حسب التصميم. لا تغني عن المعايرة والتحقق، وقد تكون الحساسية محدودة مقارنة بتقنيات تلامسية معينة.", "EMATs generate sound electromagnetically at the surface and need no fluid couplant. They suit hot, rough or remote surfaces, but are less efficient, may need higher power, and work only on conductive/magnetic materials depending on design. They do not replace calibration and verification, and sensitivity may be limited compared with some contact techniques.")
				},
				{
					heading: t("PAUT وTOFD", "PAUT and TOFD"),
					body: t("PAUT يستخدم مصفوفة عناصر ويوجه الحزمة إلكترونياً لتغطية زوايا ومسارات متعددة، ويحتاج معايرة، focal laws، ترميز موضع، وبرامج تحليل وإجراء مؤهل. TOFD يعتمد على حيود أطراف العيب ويستخدم غالباً لتقدير الارتفاع، لكنه حساس للهندسة ويحتاج إعداداً خاصاً وله حدود قرب السطح/الظهر (dead zones) تتطلب تقنيات مكملة حسب الإجراء. كلاهما ليس «تصويراً مباشراً» ولا يلغي الحاجة إلى إجراء مؤهل ومراجع مؤهل.", "PAUT uses an element array and steers the beam electronically for multiple angles and paths, requiring calibration, focal laws, position encoding, analysis software and a qualified procedure. TOFD uses tip diffraction and is often used for height sizing, but is sensitive to geometry, needs specific setup, and has near-surface/back-wall dead-zone limitations that may require complementary techniques per procedure. Neither is direct imaging, and neither removes the need for a qualified procedure and qualified personnel.")
				}
			],
			workedExample: {
				prompt: t("سطح ساخن 300°C ولا يمكن استخدام وسيط سائل. ما الخيار؟", "A 300°C surface prevents liquid couplant. What option?"),
				solution: t("قد يكون EMAT مناسباً إن كانت المادة موصلة/مغناطيسية وكان التصميم يتحمل الحرارة، مع التحقق من الحساسية والإجراء. البديل قد يكون فحصاً بصرياً أو تقنية غير تلامسية أخرى وفق الإجراء؛ لا تفترض أن EMAT يحل كل الحالات.", "EMAT may suit if the material is conductive/magnetic and the design tolerates heat, with sensitivity verification and procedure control. Alternatives may be visual or another non-contact technique per procedure; do not assume EMAT solves every case.")
			},
			exercise: {
				prompt: t("اذكر ميزة واحدة وحداً واحداً لـ EMAT.", "Name one advantage and one limit of EMAT."),
				hint: t("لا يحتاج وسيطاً؛ كفاءته منخفضة.", "No couplant; lower efficiency."),
				answer: t("ميزة: لا يحتاج اقتراناً سائلاً ويعمل على أسطح ساخنة/خشنة. حد: كفاءة أقل، يحتاج مادة مناسبة وطاقة أعلى، ولا يناسب كل الأشكال.", "Advantage: no liquid couplant and works on hot/rough surfaces. Limit: lower efficiency, needs suitable material and higher power, and not all geometries.")
			},
			quiz: quiz("ut-advanced-q1", "أي عبارة صحيحة عن PAUT؟", "Which statement about PAUT is correct?", [
				["لا يحتاج معايرة", "It needs no calibration"],
				["يوجه الحزمة إلكترونياً ويحتاج إجراءً مؤهلاً", "It steers the beam electronically and needs a qualified procedure"],
				["يعمل فقط على الألومنيوم", "It works only on aluminium"],
				["يغني عن تحليل الإشارة", "It removes the need for signal analysis"]
			], 1, "PAUT تقنية متقدمة تحتاج معايرة وبرامج وإجراءً وتحليلاً، وليست بديلاً عن التأهيل.", "PAUT is advanced and needs calibration, software, procedure and analysis; it is not a substitute for qualification.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}),
			quizBank: [quiz("ut-advanced-q2", "ما أحد حدود TOFD التي يجب أن يعرفها المتعلم؟", "What is one TOFD limitation a learner should know?", [
				["لا يمكن استخدامه على المعادن", "It cannot be used on metals"],
				["له مناطق عمياء قرب السطح والخلفية وقد يحتاج تقنية مكملة", "It has near-surface/back-wall dead zones and may need complementary technique"],
				["لا يحتاج أي إعداد", "It needs no setup"],
				["يعطي دائماً قرار قبول تلقائي", "It always gives automatic acceptance"]
			], 1, "TOFD قوي في تقدير الارتفاع في حالات مناسبة، لكن dead zones والهندسة تحد من تغطيته.", "TOFD is strong for height sizing in suitable cases, but dead zones and geometry limit coverage.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("ut-advanced-q3", "متى تختار تقنية متقدمة بدلاً من UT تقليدي؟", "When should an advanced technique be chosen over conventional UT?", [
				["دائماً، لأنها أحدث", "Always, because it is newer"],
				["عندما توفر تغطية/قدرة تقييم مطلوبة بالإجراء وتكون القيود مقبولة ومؤهلة", "When it provides required coverage/evaluation capability, with acceptable and qualified limitations per procedure"],
				["عندما لا يوجد إجراء", "When there is no procedure"],
				["لإلغاء الحاجة للمعايرة", "To eliminate calibration"]
			], 1, "اختيار التقنية قرار هندسي/إجرائي يعتمد على الهدف، الهندسة، القيود، والتأهيل.", "Technique selection is an engineering/procedural decision based on objective, geometry, limitations and qualification.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-ut-immersion",
				"nde-ut-emat",
				"nde-ut-presentation"
			],
			prerequisiteLessonIds: ["ut-welds"],
			assumptionsAndLimits: [
				t("هذا الدرس توعية تقنية متقدمة وليس تأهيلاً PAUT/TOFD/EMAT.", "This lesson is advanced-tech awareness, not PAUT/TOFD/EMAT qualification."),
				t("TOFD له dead zones قرب السطح والخلفية؛ PAUT يحتاج focal laws وترميز وتحليل مؤهل.", "TOFD has near-surface/back-wall dead zones; PAUT needs focal laws, encoding and qualified analysis."),
				t("اختيار التقنية المتقدمة يتبع الإجراء، الكود المطبق، التأهيل، والقدرة على التحقق.", "Advanced technique selection follows procedure, applicable code, qualification and verification capability.")
			],
			referenceTrace: [
				RT_READING("nde-ut-immersion", "مرجع قراءة داعم للفحص بالغمر.", "Supporting reading for immersion testing."),
				RT_READING("nde-ut-emat", "مرجع قراءة داعم لـ EMAT.", "Supporting reading for EMAT."),
				RT_READING("nde-ut-presentation", "مرجع قراءة داعم لعرض البيانات المتقدمة.", "Supporting reading for advanced data presentation."),
				NORM_PENDING("ASME Section V / ISO 13588 / ISO 19285 (verify editions and scope)", "مراجع محتملة حسب التقنية؛ يجب التحقق من الإصدار والنطاق والتطبيق قبل الاستشهاد.", "Potential references depending on technique; verify edition, scope and applicability before citation.")
			],
			governance: UT_GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_ut"
			},
			textbook: {
				bookId: "book-paut-tofd",
				pageNumber: 1
			}
		}
	],
	standards: [
		"ASME Sec V Art. 4",
		"ASME Sec VIII Div. 1",
		"AWS D1.1",
		"ISO 17640"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/Ultrasonics/index.xhtml",
	limits: t("المقرر لا يمنح تأهيل UT ولا يحدد حدود قبول. القيم والمعايرة والزوايا والمقارنة بـDAC تخضع لإجراء معتمد ومواصفة العقد ونسخة الكود. النسخة الحالية للمراجعة التعليمية وتحتاج مراجعة فنية Level III قبل اعتمادها مرجعاً نهائياً.", "The course does not qualify a UT inspector or set acceptance limits. Values, calibration, angles and DAC comparison follow an approved procedure, contract specification and code edition. The current version is for educational review and requires Level III technical review before authoritative publication.")
};
//#endregion
//#region src/data/ndeEd/utApplications.ts
/**
* Original INSCO supplement: practical angle-beam geometry for weld examination.
* Draft status is intentional until reviewed by a qualified UT Level III.
*/
var utApplicationLessons = [{
	id: "ut-angle-beam-location",
	curriculum: {
		disciplineId: "conventional_ndt",
		levelId: "level1",
		moduleId: "mod_c_ut"
	},
	title: t("تحديد موقع الدلالات بالحزمة المائلة", "Locating indications with angle-beam UT"),
	summary: t("تحويل مسار الصوت وزاوية الانكسار إلى إحداثيات مفهومة على وصلة اللحام.", "Convert sound path and refracted angle into interpretable coordinates on a weld."),
	minutes: 32,
	objectives: [
		t("التمييز بين مسار الصوت والمسافة السطحية والعمق.", "Distinguish sound path, surface distance and depth."),
		t("حساب الإسقاط الأفقي والعمق من مسار الصوت والزاوية.", "Calculate horizontal projection and depth from sound path and angle."),
		t("تفسير موقع الدلالة مع مراعاة نقطة خروج الحزمة وهندسة الوصلة.", "Interpret indication location while accounting for beam index and joint geometry."),
		t("تحديد متى يلزم مسح إضافي أو استخدام اتجاه مسح/حزمة مختلف.", "Identify when additional scanning or a different beam direction is needed.")
	],
	sections: [
		{
			heading: t("تعريفات هندسية أساسية", "Essential geometry terms"),
			body: t("في فحص الحزمة المائلة، مسار الصوت S هو طول المسار الصوتي من نقطة خروج الحزمة إلى العاكس، بينما الزاوية θ هي زاوية الحزمة المنكسرة داخل المعدن مقاسة من العمود على السطح. في نموذج مسطح وبزاوية ثابتة: الإسقاط الأفقي x = S × sin(θ)، والعمق z = S × cos(θ). لا تخلط بين مسار الصوت والمسافة التي تحركها المسبار على سطح القطعة.", "In angle-beam testing, sound path S is the acoustic path length from the beam exit point to the reflector. The refracted angle θ is measured inside the material from the normal to the surface. For a flat geometry and constant angle: horizontal projection x = S × sin(θ), and depth z = S × cos(θ). Do not confuse sound path with probe travel along the component surface.")
		},
		{
			heading: t("نقطة خروج الحزمة والمرجع السطحي", "Beam index point and surface reference"),
			body: t("ابدأ بتحديد نقطة خروج الحزمة (Index/Exit Point) على الوتد باستخدام الكتلة المرجعية والطريقة المعتمدة، ثم اربط قياس المسافة السطحية بهذه النقطة لا بحافة جسم المسبار. تحقق من زاوية الوتد وسرعة الموجة وتأخير الوتد وصحة معايرة مسار الصوت. أي خطأ في نقطة الخروج أو الزاوية ينتقل مباشرة إلى إحداثيات الموقع المحسوبة.", "First establish the beam index/exit point on the wedge using the reference block and approved method. Reference surface-distance measurements to this point, not to the probe housing edge. Verify wedge angle, wave velocity, wedge delay and sound-path calibration. Errors in index point or angle transfer directly into calculated location coordinates.")
		},
		{
			heading: t("الانعكاسات والقفزات في اللوح", "Legs and skips in plate geometry"),
			body: t("قد ينعكس الصوت عن السطح المقابل ثم يعود إلى منطقة اللحام، مكوّناً مساراً بنصف قفزة أو قفزة كاملة. لا تستخدم معادلة الإسقاط البسيطة وحدها لتحديد موضع الدلالة بعد انعكاس غير محسوب؛ حدّد أولاً عدد الانعكاسات ومسار الحزمة بالنسبة لسمك اللوح. يجب أن يغطي المسح مناطق الجذر والوجه والحجم المتوقع للعيوب وفق رسم الوصلة وإجراء الفحص.", "Sound may reflect from the opposite surface and return toward the weld, creating half-skip or full-skip paths. Do not use the simple projection equation alone after an unaccounted reflection; first identify the number of reflections and the beam path relative to plate thickness. Scanning must cover the root, face and expected flaw volume according to the joint drawing and inspection procedure.")
		},
		{
			heading: t("من الإشارة إلى قرار الفحص", "From signal to inspection decision"),
			body: t("الإحداثيات المحسوبة تساعد على توجيه إعادة المسح وتوثيق موضع الدلالة، لكنها لا تثبت وحدها نوع العيب أو قبوله أو رفضه. افحص استجابة الدلالة عند تغيير موضع المسبار واتجاهه، وقارنها بمراجع المعايرة، وسجّل السعة والمسار والموقع والاتجاه وأي قيود هندسية. استخدم معايير القبول المحددة في الكود والمواصفة والعقد والإجراء المعتمد فقط.", "Calculated coordinates help guide rescanning and document indication location, but do not by themselves prove flaw identity or acceptance/rejection. Examine response as probe position and direction change, compare with calibration references, and record amplitude, path, location, orientation and geometric limitations. Apply only acceptance criteria specified by the governing code, specification, contract and approved procedure.")
		}
	],
	workedExample: {
		prompt: t("أظهر الجهاز مساراً صوتياً S = 80 mm عند زاوية انكسار 60° من العمود على السطح، دون انعكاس سابق. احسب الإسقاط الأفقي والعمق التقريبي.", "The instrument shows a sound path S = 80 mm at a refracted angle of 60° from the surface normal, with no prior reflection. Calculate the approximate horizontal projection and depth."),
		solution: t("x = 80 × sin 60° ≈ 69.3 mm. العمق z = 80 × cos 60° = 40 mm. هذه إحداثيات هندسية تقريبية من نقطة خروج الحزمة، وليست مسافة حركة المسبار على السطح. يجب التحقق من نقطة الخروج والزاوية والمعايرة وهندسة الوصلة قبل اعتماد الموقع.", "x = 80 × sin 60° ≈ 69.3 mm. Depth z = 80 × cos 60° = 40 mm. These are approximate geometric coordinates from the beam index point, not probe travel along the surface. Verify index point, angle, calibration and joint geometry before recording the location as final.")
	},
	exercise: {
		prompt: t("مسار الصوت 50 mm والزاوية 45° من العمود. احسب الإسقاط الأفقي والعمق.", "Sound path is 50 mm and the angle is 45° from the normal. Calculate horizontal projection and depth."),
		hint: t("sin 45° وcos 45° يساويان تقريباً 0.707.", "sin 45° and cos 45° are both approximately 0.707."),
		answer: t("الإسقاط الأفقي ≈ 35.4 mm والعمق ≈ 35.4 mm، قبل احتساب أي انعكاسات أو تصحيحات هندسية.", "Horizontal projection ≈ 35.4 mm and depth ≈ 35.4 mm, before accounting for reflections or geometric corrections.")
	},
	quiz: quiz("ut-angle-beam-location-q1", "في معادلة x = S × sin(θ)، من أين تقاس الزاوية θ؟", "In x = S × sin(θ), from where is angle θ measured?", [
		["من سطح القطعة", "From the component surface"],
		["من العمود على السطح داخل المادة", "From the surface normal inside the material"],
		["من محور المسبار الخارجي دائماً", "Always from the external probe axis"],
		["من اتجاه اللحام", "From the weld direction"]
	], 1, "المعادلات هنا تستخدم زاوية الحزمة المنكسرة داخل المادة مقاسة من العمود على السطح.", "These equations use the refracted beam angle inside the material measured from the surface normal.", {
		category: "understanding",
		difficulty: "medium",
		reviewStatus: "draft"
	}),
	quizBank: [quiz("ut-angle-beam-location-q2", "مسار الصوت 100 mm والزاوية 60° من العمود، دون انعكاس. ما العمق الهندسي؟", "Sound path is 100 mm at 60° from the normal, with no reflection. What is the geometric depth?", [
		["50 mm", "50 mm"],
		["86.6 mm", "86.6 mm"],
		["100 mm", "100 mm"],
		["173.2 mm", "173.2 mm"]
	], 0, "z = S × cos(60°) = 100 × 0.5 = 50 mm.", "z = S × cos(60°) = 100 × 0.5 = 50 mm.", {
		category: "application",
		difficulty: "medium",
		reviewStatus: "draft"
	}), quiz("ut-angle-beam-location-q3", "لماذا يجب تحديد نقطة خروج الحزمة قبل حساب الموقع على السطح؟", "Why must the beam index point be established before calculating surface location?", [
		["لأن حافة جسم المسبار هي دائماً نقطة خروج الحزمة", "Because the probe housing edge is always the beam exit point"],
		["لأن خطأ نقطة المرجع يسبب خطأً مباشراً في الإحداثيات", "Because reference-point error directly shifts the calculated coordinates"],
		["لأنها تلغي الحاجة إلى المعايرة", "Because it removes the need for calibration"],
		["لأنها تحدد قبول العيب تلقائياً", "Because it automatically determines flaw acceptance"]
	], 1, "يجب ربط القياس بنقطة خروج الحزمة الفعلية، وليس بحافة جسم المسبار.", "Measurements must be referenced to the actual beam index point, not the probe housing edge.", {
		category: "critical_thinking",
		difficulty: "medium",
		reviewStatus: "draft"
	})],
	sources: [
		"nde-ut-angle2",
		"nde-ut-weldments",
		"nde-ut-calibration"
	],
	prerequisiteLessonIds: [
		"ut-principles",
		"ut-beam",
		"ut-calibration"
	],
	assumptionsAndLimits: [
		t("المعادلات تفترض مساراً مستقيماً في مادة متجانسة وزاوية انكسار معروفة، ودون انعكاس غير محسوب.", "Equations assume a straight path in a reasonably homogeneous material, a known refracted angle and no unaccounted reflection."),
		t("الهندسة المعقدة أو تغير السمك أو الانحناء أو اختلاف الخواص قد يتطلب رسماً شعاعياً أو حساباً متخصصاً.", "Complex geometry, thickness changes, curvature or material variation may require ray diagrams or specialist calculation."),
		t("الدرس تعليمي ولا يحدد إعدادات الجهاز أو مدى المسح أو معايير القبول؛ اتبع الإجراء والكود المعتمدين.", "This is educational and does not set instrument settings, scan extent or acceptance criteria; follow the approved procedure and code.")
	],
	referenceTrace: [
		{
			kind: "reading_support",
			sourceId: "nde-ut-angle2",
			note: t("قراءة داعمة لحساب مسار الحزمة وتحديد موضع الدلالة.", "Supporting reading for beam-path calculations and indication location.")
		},
		{
			kind: "reading_support",
			sourceId: "nde-ut-weldments",
			note: t("قراءة داعمة لتطبيق الحزمة المائلة على وصلات اللحام.", "Supporting reading for angle-beam application to weldments.")
		},
		{
			kind: "reading_support",
			sourceId: "nde-ut-calibration",
			note: t("قراءة داعمة للمعايرة والكتل المرجعية؛ لا تحل محل الإجراء المعتمد.", "Supporting reading for calibration and reference blocks; it does not replace the approved procedure.")
		}
	],
	governance: {
		status: "draft",
		technicalReviewerRole: "UT Level III / Weld UT specialist",
		lastUpdatedAt: "2026-12-05",
		changeLog: ["2026-12-05: Initial original INSCO lesson draft; technical and educational review pending."]
	}
}];
//#endregion
//#region src/data/ndeEd/rt.ts
var GOV$1 = {
	status: "under_technical_review",
	technicalReviewerRole: "RT Level III",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var rtCourse = {
	id: "nde-rt",
	disciplineId: "conventional_ndt",
	code: "RT",
	level: "level1",
	accent: "#a78bfa",
	title: t("التصوير الإشعاعي الصناعي (RT)", "Industrial Radiographic Testing (RT)"),
	subtitle: t("المصادر، التوهين، الفيلم، الجودة، التفسير، والسلامة", "Sources, attenuation, film, quality, interpretation and safety"),
	description: t("مقرر RT يغطي فيزياء الفوتونات ومصادر الإشعاع والفيلم والتصوير الرقمي وحسابات التعرض ومؤشرات الجودة وتفسير صور اللحام، مع فصل واضح بين حدود الطريقة ومتطلبات السلامة. هيكل الموضوعات متتبع لـnde-ed.org.", "An RT course covering photon physics, sources, film and digital imaging, exposure calculations, image quality indicators and weld interpretation, with clear separation of method limits and safety requirements. Topic structure follows nde-ed.org."),
	prerequisites: t("إكمال phy-radiation، وأساسيات اللوغاريتمات.", "Complete phy-radiation and basic logarithms."),
	outcomes: [
		t("تفسير التوهين واختيار مصدر مناسب لسماكة.", "Explain attenuation and select a source for a thickness."),
		t("ضبط التعرض وكثافة الفيلم وقراءة منحنى الخصائص.", "Control exposure and film density and read a characteristic curve."),
		t("استخدام IQI وتقييم جودة الصورة.", "Use IQIs and assess image quality."),
		t("تمييز عيوب اللحام من آرتيفاكت الصورة.", "Distinguish weld flaws from image artefacts."),
		t("تطبيق مبادئ الوقت والمسافة والتدريع.", "Apply time, distance and shielding principles.")
	],
	lessons: [
		{
			id: "rt-physics",
			title: t("مصادر الإشعاع والتفاعل والتوهين", "Radiation sources, interaction and attenuation"),
			summary: t("لماذا تخترق أشعة إكس الفولاذ ولا تخترق الرصاص بنفس السهولة؟", "Why X-rays cross steel more easily than lead."),
			minutes: 22,
			objectives: [
				t("مقارنة أنبوب الأشعة والنظير المشع.", "Compare an X-ray tube with a radioisotope."),
				t("شرح التفاعلات الثلاثة الرئيسية.", "Explain the three main interactions."),
				t("تطبيق قانون التوهين وHVL.", "Apply the attenuation law and HVL.")
			],
			sections: [
				{
					heading: t("المصادر", "Sources"),
					body: t("أنبوب الأشعة السينية يولد طيفاً قابلاً للضبط بالجهد والتيار. النظائر المشعة تصدر طاقات محددة: Ir-192 وCo-60 وSe-75 أمثلة شائعة، ولكل منها نطاق سماكة مناسب. اختيار المصدر يوازن بين الاختراق والتباين وزمن التعرض. المصادر المغلقة تحتاج تصريحاً وضوابط خاصة.", "An X-ray tube produces an adjustable spectrum via voltage and current. Radioisotopes emit discrete energies: Ir-192, Co-60 and Se-75 are common, each with a suitable thickness range. Source selection balances penetration, contrast and exposure time. Sealed sources require authorisation and specific controls.")
				},
				{
					heading: t("التفاعل", "Interaction"),
					body: t("في نطاق RT الصناعي يهيمن الامتصاص الكهروضوئي عند الطاقات المنخفضة، واستطارة كومبتون عند المتوسطة والعالية، وقد يحدث إنتاج أزواج فوق 1.022 MeV. الامتصاص يزيد مع العدد الذري والكثافة؛ لذلك يظهر الفولاذ أكثف من البلاستيك بنفس السمك. الاستطارة تقلل التباين وتحتاج تدريعاً وتقييداً.", "In industrial RT, photoelectric absorption dominates at low energy, Compton scattering at medium/high energy, and pair production can occur above 1.022 MeV. Absorption rises with atomic number and density, so steel appears denser than plastic at equal thickness. Scatter reduces contrast and needs shielding and collimation.")
				},
				{
					heading: t("التوهين", "Attenuation"),
					body: t("I = I0 e^(−μx) للشعاع أحادي الطاقة، وHVL = ln2/μ. القيم الفعلية تعتمد على الطيف والسمك والهندسة؛ لذلك تُستخدم بيانات الكود والجداول المعتمدة. لا تستخدم HVL واحداً لكل الطاقات. الفوتونات المتناثرة قد تصل إلى الكاشف وتقلل التباين.", "I = I0 e^(−μx) for monoenergetic radiation, and HVL = ln2/μ. Real values depend on spectrum, thickness and geometry, so code data and approved tables are used. Do not apply one HVL to every energy. Scattered photons can reach the detector and reduce contrast.")
				}
			],
			workedExample: {
				prompt: t("HVL = 6 mm، ما نسبة الشدة بعد 18 mm؟", "HVL = 6 mm; what intensity fraction remains after 18 mm?"),
				solution: t("18/6 = 3 طبقات نصف، فتبقى (1/2)^3 = 1/8. هذا تقدير لشعاع أحادي الطاقة؛ الطيف الواقعي يعقّد الحساب.", "18/6 = 3 half-value layers, leaving (1/2)^3 = 1/8. This assumes monoenergetic radiation; a real spectrum complicates the calculation.")
			},
			exercise: {
				prompt: t("بنفس HVL، ما النسبة بعد 24 mm؟", "With the same HVL, what fraction remains after 24 mm?"),
				hint: t("24/6 = 4.", "24/6 = 4."),
				answer: t("(1/2)^4 = 1/16 من الشدة الأصلية.", "(1/2)^4 = 1/16 of the original intensity.")
			},
			quiz: quiz("rt-physics-q1", "لماذا يزيد الامتصاص الكهروضوئي في المواد ذات العدد الذري الأعلى؟", "Why is photoelectric absorption stronger in higher-atomic-number materials?", [
				["لأنها أخف", "Because they are lighter"],
				["لأن احتمال التفاعل يرتفع مع Z والكثافة", "Because interaction probability rises with Z and density"],
				["لأنها لا تنتج استطارة", "Because they produce no scatter"],
				["لأن طاقتها أقل دائماً", "Because their energy is always lower"]
			], 1, "الامتصاص الكهروضوئي يعتمد بقوة على العدد الذري والكثافة، ما يزيد التباين في المعادن الثقيلة.", "Photoelectric absorption depends strongly on atomic number and density, increasing contrast in heavy metals."),
			quizBank: [quiz("rt-physics-q2", "ما الذي يحدد مقدار امتصاص الإشعاع في المادة؟", "What affects radiation absorption in material?", [
				["سماكة المادة وكثافتها وطاقة الإشعاع", "Material thickness, density and radiation energy"],
				["لون الفيلم فقط", "Film color only"],
				["اسم المفتش", "Inspector name"],
				["اتجاه الرياح", "Wind direction"]
			], 0, "الامتصاص يعتمد على خصائص المادة والطاقة.", "Absorption depends on material properties and energy.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-physics-q3", "لماذا يجب موازنة الطاقة مع السماكة؟", "Why must energy be balanced with thickness?", [
				["طاقة منخفضة جداً قد لا تخترق؛ عالية جداً قد تقلل التباين", "Too low may not penetrate; too high may reduce contrast"],
				["الطاقة لا تؤثر", "Energy has no effect"],
				["لزيادة الضوضاء دائماً", "Always to increase noise"],
				["لتقليل زمن التعريض دائماً", "Always to reduce exposure time"]
			], 0, "اختيار الطاقة يؤثر على جودة الصورة.", "Energy selection affects image quality.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-xray",
				"nde-rt-interaction",
				"nde-rt-penetration",
				"nde-rt-sources"
			],
			prerequisiteLessonIds: ["phy-radiation"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-xray",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — X-Rays.", "Supporting reading: Physics — X-Rays.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-interaction",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Interaction of Radiation and Matter.", "Supporting reading: Radiography — Interaction of Radiation and Matter.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-penetration",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Depth of Penetration.", "Supporting reading: Radiography — Depth of Penetration.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-sources",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiation Sources.", "Supporting reading: Radiography — Radiation Sources.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level1",
				moduleId: "mod_c_rt"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 1
			},
			labId: "rt_illuminator"
		},
		{
			id: "rt-imaging",
			title: t("الفيلم والكثافة والتباين والتصوير الرقمي", "Film, density, contrast and digital imaging"),
			summary: t("كيف تتحول الفوتونات إلى صورة قابلة للتفسير؟", "How photons become an interpretable image."),
			minutes: 22,
			objectives: [
				t("شرح بنية الفيلم وتكوين الصورة.", "Explain film structure and image formation."),
				t("قراءة منحنى الخصائص وكثافة الفيلم.", "Read a characteristic curve and film density."),
				t("مقارنة CR/DR بالفيلم.", "Compare CR/DR with film.")
			],
			sections: [
				{
					heading: t("الفيلم", "Film"),
					body: t("يتكون الفيلم من قاعدة وطبقة مستحلب تحتوي حبيبات هاليد الفضة. الفوتونات أو الضوء المنبعث من الشاشة المكثفة يحوّل بعض الحبيبات إلى صورة كامنة، تتحول إلى فضة معدنية عند التحميض. المناطق الأكثر تعرضاً تصبح أغمق؛ لذلك يُعكس تفسير «الداكن» عند قراءة العيب.", "Film has a base and an emulsion with silver halide grains. Photons or light from an intensifying screen form a latent image, converted to metallic silver during development. More exposed areas become darker; this reverses the intuitive reading of a dark indication.")
				},
				{
					heading: t("الكثافة والتباين", "Density and contrast"),
					body: t("الكثافة البصرية D = log10(I0/I). التباين هو فرق الكثافة بين منطقتين. منحنى الخصائص يربط التعرض بالكثافة ويظهر منطقة الخطية والتشبع. زيادة التعرض قد ترفع الكثافة لكنها لا تزيد التباين دائماً؛ التباين يعتمد أيضاً على طاقة الإشعاع والسمك والاستطارة.", "Optical density D = log10(I0/I). Contrast is the density difference between two areas. The characteristic curve links exposure to density and shows the linear and saturation regions. More exposure may raise density but not always contrast; contrast also depends on radiation energy, thickness and scatter.")
				},
				{
					heading: t("CR وDR", "CR and DR"),
					body: t("التصوير المحوسب يستخدم صفيحة فوسفورية تُقرأ بالليزر، والرقمي المباشر يستخدم كاشفاً إلكترونياً. كلاهما يسمح بمعالجة وعرض أسرع ونطاق ديناميكي أوسع، لكنه يحتاج معايرة وجودة صورة وتوثيقاً. المعالجة الرقمية قد تخفي عيباً أو تخلق آرتيفاكت؛ لا تعدل الصورة بما يغير الدلالة.", "Computed radiography uses a photostimulable plate read by laser; direct digital radiography uses an electronic detector. Both allow faster processing and display with wider dynamic range, but need calibration, image-quality checks and records. Digital processing can hide a flaw or create artefacts; do not alter an image in a way that changes the indication.")
				}
			],
			workedExample: {
				prompt: t("كثافة 2.0 و2.6 في منطقتين. ما فرق الكثافة؟", "Densities of 2.0 and 2.6 in two areas. What is the density difference?"),
				solution: t("ΔD = 0.6. الكثافة ليست خطية مع التعرض في كل النطاق؛ يجب البقاء في منطقة منحنى الخصائص المناسبة للقراءة.", "ΔD = 0.6. Density is not linear with exposure across the whole range; stay in the suitable region of the characteristic curve.")
			},
			exercise: {
				prompt: t("إذا زادت الكثافة من 2.2 إلى 2.8، ما الفرق؟", "If density rises from 2.2 to 2.8, what is the difference?"),
				hint: t("اطرح القيمتين.", "Subtract the two values."),
				answer: t("ΔD = 0.6.", "ΔD = 0.6.")
			},
			quiz: quiz("rt-imaging-q1", "ماذا يعني منحنى خصائص الفيلم؟", "What does a film characteristic curve describe?", [
				["علاقة التعرض بالكثافة البصرية", "The relationship between exposure and optical density"],
				["علاقة السمك بالسرعة", "Thickness versus velocity"],
				["علاقة الجهد بالتيار", "Voltage versus current"],
				["علاقة التردد بالطول الموجي", "Frequency versus wavelength"]
			], 0, "المنحنى يعرض استجابة الفيلم للتعرض ويساعد في اختيار الكثافة والتباين.", "The curve shows film response to exposure and guides density and contrast selection."),
			quizBank: [quiz("rt-imaging-q2", "ما دور IQI في التصوير الإشعاعي؟", "What is the role of an IQI in radiography?", [
				["مؤشر لجودة الصورة/الحساسية المحققة", "An indicator of achieved image quality/sensitivity"],
				["مصدر إشعاعي إضافي", "An additional radiation source"],
				["جهاز قياس سمك فقط", "Only a thickness gauge"],
				["بديل عن الفيلم", "A replacement for film"]
			], 0, "IQI يساعد على إثبات جودة الصورة المحققة.", "IQI helps demonstrate achieved image quality.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-imaging-q3", "هل رؤية IQI تعني اكتشاف كل العيوب؟", "Does seeing the IQI mean all flaws are detected?", [
				["لا، IQI مؤشر جودة وليس ضماناً لاكتشاف كل العيوب", "No, IQI is a quality indicator, not a guarantee of detecting all flaws"],
				["نعم دائماً", "Yes always"],
				["يعني فقط أن السمك صحيح", "It only means thickness is correct"],
				["يلغي الحاجة للتفسير", "It removes need for interpretation"]
			], 0, "جودة الصورة ضرورية لكنها ليست كافية وحدها.", "Image quality is necessary but not sufficient alone.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-film",
				"nde-rt-density",
				"nde-rt-curves",
				"nde-rt-contrast"
			],
			prerequisiteLessonIds: ["rt-physics"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-film",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Film.", "Supporting reading: Radiography — Radiographic Film.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-density",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Density.", "Supporting reading: Radiography — Radiographic Density.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-curves",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Film Characteristic Curves.", "Supporting reading: Radiography — Film Characteristic Curves.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-contrast",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Contrast.", "Supporting reading: Radiography — Radiographic Contrast.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 2
			}
		},
		{
			id: "rt-technique",
			title: t("التعرض وهندسة التصوير وجودة الصورة", "Exposure, geometry and image quality"),
			summary: t("كيف تختار المسافة والزمن والـIQI؟", "How to choose distance, time and the IQI."),
			minutes: 24,
			objectives: [
				t("تطبيق قانون التربيع العكسي على زمن التعرض.", "Apply the inverse-square law to exposure time."),
				t("شرح تأثير الحجم البؤري والمسافة على الحدّة.", "Explain focal spot and distance effects on sharpness."),
				t("اختيار IQI وتقييم الجودة.", "Select an IQI and assess quality.")
			],
			sections: [
				{
					heading: t("الهندسة", "Geometry"),
					body: t("المسافة بين المصدر والقطعة والكاشف تحدد التكبير والحدّة. الحجم البؤري الصغير يحسن الحدّة، لكنه يقلل الشدة المتاحة. يجب أن يكون المصدر والقطعة والكاشف في ترتيب مناسب، وأن يقلل التكبير والانحراف قدر الإمكان. التشوه الهندسي قد يوحي بعيب غير موجود.", "Source-to-object and object-to-detector distances set magnification and sharpness. A small focal spot improves sharpness but reduces available intensity. Source, object and detector must be arranged appropriately, minimising magnification and distortion. Geometric distortion can mimic a flaw.")
				},
				{
					heading: t("التعرض والمسافة", "Exposure and distance"),
					body: t("الشدة تتناسب مع 1/r²، لذا للحفاظ على التعرض عند مضاعفة المسافة يلزم زمن أكبر أربع مرات. التعرض الفعلي يعتمد أيضاً على التيار والجهد والفيلم والتدريع. استخدم مخطط التعرض المعتمد أو حسابات الإجراء، وتحقق بالكثافة المقاسة.", "Intensity follows 1/r², so doubling distance requires four times the time to maintain exposure. Actual exposure also depends on current, voltage, film and filtration. Use the approved exposure chart or procedure calculation and verify with measured density.")
				},
				{
					heading: t("مؤشرات جودة الصورة", "Image quality indicators"),
					body: t("تُستخدم أسلاك أو ألواح IQI لقياس حساسية التقنية. موضع المؤشر واتجاهه مهمان، ويجب أن يظهر السلك المطلوب أو الثقب المطلوب وفق المعيار. قلة التعرض أو الاستطارة أو سوء الهندسة تظهر كفقدان في الجودة. لا تعتمد على «صورة جميلة» بدلاً من مؤشر قابل للقياس.", "Wire or plaque IQIs measure technique sensitivity. Their position and orientation matter, and the required wire or hole must be visible per the standard. Under-exposure, scatter or poor geometry show as lost quality. Do not substitute a “nice image” for a measurable indicator.")
				}
			],
			workedExample: {
				prompt: t("المسافة من 700 mm إلى 1000 mm. كم يزيد زمن التعرض تقريباً؟", "Distance changes from 700 mm to 1000 mm. How much must exposure time increase?"),
				solution: t("(1000/700)² ≈ 2.04، أي نحو ضعف الزمن للحفاظ على نفس التعرض. تحقق بالكثافة المقاسة ولا تفترض تساوي الشدة.", "(1000/700)² ≈ 2.04, about double the time to maintain exposure. Verify with measured density; do not assume equal intensity.")
			},
			exercise: {
				prompt: t("إذا تضاعفت المسافة، كيف يتغير الزمن؟", "If distance doubles, how does time change?"),
				hint: t("1/r².", "1/r²."),
				answer: t("يزيد أربع مرات للحفاظ على نفس الشدة عند الكاشف.", "It becomes four times longer to keep the same detector intensity.")
			},
			quiz: quiz("rt-technique-q1", "ما الهدف من IQI؟", "What is the purpose of an IQI?", [
				["قياس سمك المادة", "Measure material thickness"],
				["التحقق من حساسية جودة الصورة", "Verify image-quality sensitivity"],
				["تحديد نوع النظير", "Identify the isotope"],
				["قياس الجرعة", "Measure dose"]
			], 1, "IQI مؤشر قابل للقياس على جودة التقنية وحساسية الصورة، وليس مقياس سمك.", "An IQI is a measurable indicator of technique and image sensitivity, not a thickness gauge."),
			quizBank: [quiz("rt-technique-q2", "ما تأثير عدم الوضوح الهندسي؟", "What is the effect of geometric unsharpness?", [
				["تقليل وضوح حواف الدلالات والتفاصيل", "Reducing sharpness of indication edges and details"],
				["زيادة التباين دائماً", "Always increasing contrast"],
				["تحسين جودة الصورة", "Improving image quality"],
				["لا تأثير", "No effect"]
			], 0, "الهندسة تؤثر على وضوح الصورة.", "Geometry affects image sharpness.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-technique-q3", "ما عامل يمكن ضبطه لتقليل عدم الوضوح الهندسي؟", "Which factor can be adjusted to reduce geometric unsharpness?", [
				["تقليل حجم المصدر/زيادة SFD أو تحسين الهندسة حسب القيود", "Reduce source size/increase SFD or improve geometry within constraints"],
				["زيادة الاهتزاز", "Increase vibration"],
				["تقليل المسافة بين الفيلم والقطعة بشكل عشوائي", "Randomly reduce film-object distance"],
				["إزالة IQI", "Remove IQI"]
			], 0, "الهندسة الجيدة تقلل Ug.", "Good geometry reduces Ug.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-exposure",
				"nde-rt-quality",
				"nde-rt-curves",
				"nde-rt-sources"
			],
			prerequisiteLessonIds: ["rt-imaging"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-exposure",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Exposure Calculations.", "Supporting reading: Radiography — Exposure Calculations.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-quality",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Controlling Radiographic Quality.", "Supporting reading: Radiography — Controlling Radiographic Quality.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-curves",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Film Characteristic Curves.", "Supporting reading: Radiography — Film Characteristic Curves.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-sources",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiation Sources.", "Supporting reading: Radiography — Radiation Sources.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 3
			},
			labId: "rt_illuminator"
		},
		{
			id: "rt-interpretation",
			title: t("تفسير صور اللحام والآرتيفاكت", "Weld radiograph interpretation and artefacts"),
			summary: t("كيف تميز المسامية من الخبث من الشرخ؟", "How to tell porosity from slag from a crack."),
			minutes: 24,
			objectives: [
				t("ربط شكل الدلالة بنوع العيب المحتمل.", "Relate indication shape to likely flaw type."),
				t("تمييز آرتيفاكت الفيلم والمعالجة.", "Recognise film and processing artefacts."),
				t("تسجيل الموقع والمقاس والمرجع.", "Record location, size and reference.")
			],
			sections: [
				{
					heading: t("العيوب الشائعة", "Common flaws"),
					body: t("المسامية تظهر كدوائر داكنة متفرقة أو تجمعات. الخبث يظهر كخط داكن غير منتظم متقطع. عدم الانصهار يظهر كخط داكن حاد بطول الوصلة. الشروخ قد تكون خطوطاً دقيقة متعرجة، وقد تحتاج زاوية أو طريقة أخرى لتأكيدها. التنغستن يظهر كبقع فاتحة شديدة الامتصاص.", "Porosity appears as scattered dark rounded spots or clusters. Slag appears as irregular, interrupted dark lines. Lack of fusion appears as a sharp dark line along the joint. Cracks may be fine irregular lines and may need another angle or method to confirm. Tungsten appears as bright, highly absorbing spots.")
				},
				{
					heading: t("الآرتيفاكت", "Artefacts"),
					body: t("قد تنتج الخطوط من خدوش الفيلم أو المعالجة أو الشاشة أو الاستطارة. البقع قد تكون من غبار أو قطرات. الحواف الداكنة قد تكون أثراً هندسياً. لا تفسر صورة واحدة دون التحقق من الإعداد والفيلم والمعالجة والمقارنة مع صور مرجعية.", "Lines may come from film scratches, processing, screens or scatter. Spots may be dust or drips. Dark edges may be geometric effects. Do not interpret a single image without checking setup, film, processing and comparison with reference images.")
				},
				{
					heading: t("التسجيل", "Recording"),
					body: t("سجل رقم الصورة والقطعة والموقع والاتجاه والمصدر والمسافة والزمن والكثافة وIQI والتاريخ والمفسر. استخدم رسماً أو صورة مرجعية لتحديد الموقع بدقة. القبول والرفض يعودان إلى معيار الكود والخدمة، وليس إلى مظهر الصورة وحده.", "Record image number, part, location, direction, source, distance, time, density, IQI, date and interpreter. Use a drawing or reference image to locate the indication precisely. Acceptance and rejection follow the code criterion and service, not appearance alone.")
				}
			],
			workedExample: {
				prompt: t("خط داكن حاد بطول الوصلة في صورة لحام تناكبي. ما الاحتمال؟", "A sharp dark line along a butt weld in a radiograph. What is likely?"),
				solution: t("قد يكون عدم انصهار أو شرخاً. تحقق من الاتجاه والامتداد والزوايا الأخرى، واستخدم UT أو MT/PT للتأكيد حسب المادة والموقع. لا تعلن الرفض من الصورة وحدها؛ اربطها بالمعيار والفحص المكمل.", "It may be lack of fusion or a crack. Check orientation, extent and other angles, and use UT or MT/PT for confirmation as appropriate. Do not reject from the image alone; link it to the criterion and complementary examination.")
			},
			exercise: {
				prompt: t("كيف يظهر الخبث عادة في الصورة؟", "How does slag typically appear?"),
				hint: t("خط داكن غير منتظم، وليس دوائر منتظمة.", "Irregular dark line, not regular circles."),
				answer: t("خط داكن غير منتظم/متقطع، بخلاف المسامية الدائرية والشق الحاد.", "An irregular/interrupted dark line, unlike rounded porosity or a sharp crack.")
			},
			quiz: quiz("rt-interpretation-q1", "أي دلالة تظهر كدوائر داكنة متفرقة؟", "Which indication appears as scattered dark rounded spots?", [
				["الخبث", "Slag"],
				["المسامية", "Porosity"],
				["عدم الانصهار", "Lack of fusion"],
				["التنغستن", "Tungsten"]
			], 1, "الغاز المحبوس ينتج تجاويف كروية تظهر كدوائر داكنة في الصورة.", "Trapped gas forms rounded cavities that appear as dark circles."),
			quizBank: [quiz("rt-interpretation-q2", "لماذا يجب تمييز آثار الفيلم/المعالجة من عيوب اللحام؟", "Why distinguish film/processing artifacts from weld flaws?", [
				["لأن بعض العلامات قد تكون ناتجة عن معالجة أو خدش وليست عيباً", "Because some marks may be processing/scratch artifacts, not flaws"],
				["لأن كل علامة هي شرخ", "Because every mark is a crack"],
				["لأن الفيلم لا يظهر عيوباً", "Because film shows no flaws"],
				["لتجنب حفظ الصورة", "To avoid saving image"]
			], 0, "التفسير الخاطئ قد يسبب رفضاً أو قبولاً خاطئاً.", "Misinterpretation can cause false reject or accept.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("rt-interpretation-q3", "عند الاشتباه في دلالة، ما أفضل إجراء؟", "When an indication is suspected, what is the best action?", [
				["التحقق من الموقع/الكثافة/المصدر المحتمل وتوثيقها وطلب مراجعة مؤهلة عند الحاجة", "Verify location/density/possible source, document it, and seek qualified review when needed"],
				["تجاهلها فوراً", "Ignore immediately"],
				["افتراض أنها مقبولة دائماً", "Assume always acceptable"],
				["حذف الصورة", "Delete image"]
			], 0, "الشك يتطلب تحققاً وتوثيقاً، لا تخميناً.", "Uncertainty requires verification and documentation, not guessing.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-interp",
				"nde-rt-quality",
				"nde-rt-contrast"
			],
			prerequisiteLessonIds: ["rt-technique"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-interp",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Interpretation of Welds.", "Supporting reading: Radiography — Interpretation of Welds.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-quality",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Controlling Radiographic Quality.", "Supporting reading: Radiography — Controlling Radiographic Quality.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-contrast",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Radiographic Contrast.", "Supporting reading: Radiography — Radiographic Contrast.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 4
			}
		},
		{
			id: "rt-safety",
			title: t("السلامة الإشعاعية وإدارة الموقع", "Radiation safety and site control"),
			summary: t("الوقت والمسافة والتدريع ليست شعارات.", "Time, distance and shielding are not slogans."),
			minutes: 20,
			objectives: [
				t("تطبيق مبادئ ALARA والوقت والمسافة والتدريع.", "Apply ALARA, time, distance and shielding."),
				t("شرح وظيفة أجهزة المسح والجرعات.", "Explain survey meters and dosimeters."),
				t("تحديد عناصر السيطرة على الموقع.", "Identify site-control elements.")
			],
			sections: [
				{
					heading: t("المبادئ", "Principles"),
					body: t("قلل زمن التعرض، زد المسافة، واستخدم التدريع المناسب. الشدة تتناسب مع 1/r²، والتدريع يقلل الشدة حسب المادة والطاقة. تُحدد حدود المنطقة المحظورة بواسطة شخص مؤهل وأجهزة معايرة، لا بالتقدير. لا تفترض أن جداراً عادياً يحقق التدريع المطلوب.", "Reduce exposure time, increase distance and use suitable shielding. Intensity follows 1/r², and shielding attenuates according to material and energy. Controlled-area boundaries are set by a qualified person using calibrated instruments, not estimation. Do not assume an ordinary wall provides the required shielding.")
				},
				{
					heading: t("القياس والمراقبة", "Measurement and monitoring"),
					body: t("مقاييس المعدل (survey meters) تقيس شدة الإشعاع في الموقع، ومقاييس الجرعة الشخصية تسجل التعرض الفردي. يجب التحقق من معايرة الأجهزة واستجابة الطاقة، واستخدام مقياس مناسب للنطاق. السجلات والتصاريح والمراقبة جزء من العمل، لا إجراء شكلي.", "Survey meters measure site dose rate; personal dosimeters record individual exposure. Verify calibration and energy response and use an instrument suited to the range. Records, permits and monitoring are part of the job, not paperwork.")
				},
				{
					heading: t("السيطرة على الموقع", "Site control"),
					body: t("تشمل الحواجز واللافتات والتحكم في الدخول والاتصال والتنسيق مع الآخرين. المصدر المفتوح يحتاج إجراءات خاصة، والمصدر المغلق يحتاج التأكد من إعادته إلى الحاوية بعد العمل. لا تترك مصدراً دون تأمين أو تبدأ عملاً دون تصريح.", "Controls include barriers, signs, access control, communication and coordination with others. Open sources need special procedures; sealed sources must be confirmed back in their shielded container after work. Never leave a source unsecured or start without authorisation.")
				}
			],
			workedExample: {
				prompt: t("معدل الجرعة 40 µSv/h على متر. ما القيمة على مترين (مع تجاهل التدريع)؟", "A dose rate of 40 µSv/h at one metre. What is it at two metres, ignoring shielding?"),
				solution: t("1/r² يقلل المعدل إلى الربع: 10 µSv/h. على 4 أمتار يصبح 2.5 µSv/h. القياس الفعلي قد يختلف بسبب الاستطارة والتدريع.", "1/r² reduces it to one quarter: 10 µSv/h. At 4 m it becomes 2.5 µSv/h. Actual readings may differ due to scatter and shielding.")
			},
			exercise: {
				prompt: t("إذا كان المعدل 80 µSv/h على متر، فما المتوقع على 4 أمتار؟", "If the rate is 80 µSv/h at one metre, what is expected at 4 m?"),
				hint: t("المسافة تضاعفت مرتين، أي 1/16.", "Distance increased twice, so 1/16."),
				answer: t("80/16 = 5 µSv/h تقريباً.", "80/16 = 5 µSv/h approximately.")
			},
			quiz: quiz("rt-safety-q1", "ما الأنسب عند الحاجة لتقليل الجرعة في موقع تصوير؟", "What is most appropriate to reduce dose at a radiographic site?", [
				["زيادة زمن التعرض", "Increase exposure time"],
				["الاعتماد على المسافة والتدريع وتقليل الزمن", "Use distance, shielding and reduced time"],
				["إزالة الحواجز لتسهيل الحركة", "Remove barriers for movement"],
				["إيقاف أجهزة المسح", "Switch off survey meters"]
			], 1, "الوقت والمسافة والتدريع هي ضوابط الجرعة الأساسية، مع القياس والمراقبة.", "Time, distance and shielding are the core dose controls, supported by measurement and monitoring."),
			quizBank: [quiz("rt-safety-q2", "ما المبادئ الثلاثة الأساسية للحماية الإشعاعية؟", "What are the three basic radiation protection principles?", [
				["الزمن، المسافة، الحماية", "Time, distance, shielding"],
				["السرعة، الحرارة، الضغط", "Speed, heat, pressure"],
				["التردد، السعة، الطور", "Frequency, amplitude, phase"],
				["اللون، الكثافة، التباين", "Color, density, contrast"]
			], 0, "هذه مبادئ أساسية لتقليل الجرعة.", "These are basic principles to reduce dose.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("rt-safety-q3", "قبل التعريض الإشعاعي، ما الإجراء المهم؟", "Before radiographic exposure, what is important?", [
				["تأمين المنطقة، التحكم في الوصول، والتحقق من إجراءات السلامة المعتمدة", "Secure area, control access, and verify approved safety procedures"],
				["بدء التعريض فوراً لتوفير الوقت", "Start exposure immediately to save time"],
				["السماح لأي شخص بالاقتراب", "Allow anyone nearby"],
				["إلغاء حدود الجرعة", "Ignore dose limits"]
			], 0, "السلامة الإشعاعية شرط مسبق لا يمكن تجاوزه.", "Radiation safety is a non-negotiable prerequisite.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-rt-safety",
				"nde-xray",
				"nde-rt-penetration"
			],
			prerequisiteLessonIds: ["rt-physics"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-rt-safety",
					verified: true,
					note: t("مرجع قراءة داعم: NDE Engineering — Radiation Detectors.", "Supporting reading: NDE Engineering — Radiation Detectors.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-xray",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — X-Rays.", "Supporting reading: Physics — X-Rays.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-rt-penetration",
					verified: true,
					note: t("مرجع قراءة داعم: Radiography — Depth of Penetration.", "Supporting reading: Radiography — Depth of Penetration.")
				}
			],
			governance: GOV$1,
			curriculum: {
				disciplineId: "conventional_ndt",
				levelId: "level2",
				moduleId: "mod_c2_1"
			},
			textbook: {
				bookId: "book-rt",
				pageNumber: 5
			},
			labId: "rt_illuminator"
		}
	],
	standards: [
		"ASME Sec V Art. 2",
		"ASTM E94 / E1742",
		"ISO 17636"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/Radiography/index.xhtml",
	limits: t("المقرر لا يؤهل مشغّل تصوير إشعاعي ولا يحدد حدود جرعة أو تدريع ملزمة. العمل الميداني يتطلب ترخيصاً وتدريباً وإشرافاً وفق اللوائح المحلية.", "The course does not qualify a radiographer or set binding dose or shielding limits. Field work requires licensing, training and supervision under local regulations.")
};
//#endregion
//#region src/data/ndeEd/et.ts
var GOV = {
	status: "under_technical_review",
	technicalReviewerRole: "ET Level III",
	lastUpdatedAt: "2026-11-24",
	changeLog: ["2026-11-24: Baseline governance metadata and prerequisiteLessonIds added by educational audit pilot. SME/Level III review required."]
};
var etCourse = {
	id: "nde-et",
	disciplineId: "ndt_advanced",
	code: "ET",
	level: "level1",
	accent: "#a78bfa",
	title: t("التيارات الدوامية المتقدمة (ET)", "Advanced Eddy Current Testing (ET)"),
	subtitle: t("الحث الكهرومغناطيسي، المستوى الممانعي، المسابر، والقياس دون تلامس", "Electromagnetic induction, the impedance plane, probes and non-contact measurement"),
	description: t("مقرر في الفحص بالتيارات الدوامية للأسطح الموصلة: كيف يتولد التيار الدوامي، وكيف يغيّر العيب ممانعة الملف، وكيف تُقرأ الإشارة على المستوى الممانعي. تستخدم صفحات nde-ed.org لهيكلة الموضوعات، والصياغة والأمثلة والأسئلة أصلية لإنسكو.", "A course on eddy current testing of conductive surfaces: how eddy currents are induced, how a flaw changes coil impedance, and how the impedance-plane signal is read. Topic structure follows the nde-ed.org pages; wording, examples and questions are original INSCO work."),
	prerequisites: t("أساسيات الكهرباء والمغناطيسية (قانون فاراداي، النفاذية، الموصلية) ووحدات القياس.", "Electrical and magnetic fundamentals (Faraday’s law, permeability, conductivity) and measurement units."),
	outcomes: [
		t("شرح توليد التيار الدوامي وعمق الاختراق وحسابه.", "Explain eddy current induction, depth of penetration and its calculation."),
		t("اختيار المسافة والتردد والمسبار المناسب لكل تطبيق.", "Select frequency, lift-off and probe type for each application."),
		t("قراءة الإشارة على المستوى الممانعي وربط الطور بالعمق.", "Read the impedance-plane signal and relate phase to depth."),
		t("كشف شرخ سطحي وقياس موصلية وقياس سماكة طلاء غير موصل.", "Detect a surface crack, measure conductivity and measure non-conductive coating thickness."),
		t("بيان حدود ET: المواد الموصلة فقط، والعمق المحدود، وتأثير النفاذية.", "State ET limits: conductive materials only, limited depth, permeability effects.")
	],
	lessons: [
		{
			id: "et-principles",
			title: t("مبدأ الحث وعمق الاختراق", "Induction and depth of penetration"),
			summary: t("لماذا يتكون التيار الدوامي، وإلى أي عمق يصل؟", "Why eddy currents form and how deep they reach."),
			minutes: 24,
			objectives: [
				t("شرح قانون فاراداي وتوليد التيار الدوامي في موصل.", "Explain Faraday’s law and eddy current generation in a conductor."),
				t("حساب عمق الاختراق القياسي من التردد والموصلية والنفاذية.", "Calculate standard depth of penetration from frequency, conductivity and permeability."),
				t("تفسير لماذا لا يصلح ET للمواد غير الموصلة.", "Explain why ET does not apply to non-conductive materials.")
			],
			sections: [
				{
					heading: t("من الملف إلى المعدن", "From coil to metal"),
					body: t("يمر تيار متردد في ملف فينشأ مجال مغناطيسي متغير. عند تقريب الملف من موصل، يحث هذا المجال تيارات دوامية مغلقة داخل المعدن وفق قانون فاراداي. تنتج هذه التيارات مجالاً معاكساً يغيّر ممانعة الملف الظاهرة (المقاومة والمفاعلة). أي تغيير في الموصلية أو النفاذية أو الهندسة أو وجود عيب يعدّل المسار، فيتغير ما يقيسه الجهاز.", "An alternating current in a coil creates a changing magnetic field. Brought near a conductor, that field induces closed eddy currents by Faraday’s law. The currents produce an opposing field that changes the coil’s apparent impedance (resistance and reactance). Any change in conductivity, permeability, geometry or a discontinuity alters the path, and therefore what the instrument measures.")
				},
				{
					heading: t("عمق الاختراق", "Depth of penetration"),
					body: t("تقل كثافة التيار الدوامي مع العمق. عمق الاختراق القياسي δ هو العمق الذي تهبط عنده الكثافة إلى نحو 37% من قيمتها السطحية، ويُقدر بـ δ = 1/√(π f μ σ)، حيث f التردد وσ الموصلية وμ النفاذية. زيارة التردد أو الموصلية أو النفاذية تقلل δ. في المواد الحديدية تسيطر النفاذية العالية فيصبح الاختراق ضحلاً جداً مقارنة بالألومنيوم أو النحاس.", "Eddy current density decays with depth. The standard depth of penetration δ is where density falls to about 37% of its surface value, approximately δ = 1/√(π f μ σ), with f frequency, σ conductivity and μ permeability. Increasing frequency, conductivity or permeability reduces δ. In ferromagnetic steel, high permeability dominates and penetration becomes very shallow compared with aluminium or copper.")
				},
				{
					heading: t("حدود المبدأ", "Principle limits"),
					body: t("لا يمكن توليد تيار دوامي في عازل، لذلك لا يستخدم ET على البلاستيك أو الزجاج أو الخرسانة. وحتى في المعادن، الاختراق الفعلي محدود عادة ببضعة ملليمترات، كما أن التغيّر في النفاذية أو الهندسة أو المسافة ينتج إشارة تشبه إشارة العيب. لذلك يجب فصل هذه المتغيرات بمعايرة مرجعية وثابتة.", "No eddy current can be induced in an insulator, so ET is not used on plastics, glass or concrete. Even in metals, practical penetration is usually limited to a few millimetres, and changes in permeability, geometry or lift-off produce signals resembling a flaw. These variables must be separated with a stable reference calibration.")
				}
			],
			workedExample: {
				prompt: t("قارن عمق الاختراق في ألومنيوم عند 100 kHz وعند 400 kHz.", "Compare penetration depth in aluminium at 100 kHz and at 400 kHz."),
				solution: t("من δ = 1/√(π f μ σ) نجد أن δ يتناسب عكسياً مع الجذر التربيعي للتردد. رفع التردد أربع مرات يخفض δ إلى النصف. التردد المنخفض يفحص أعمق لكنه أقل حساسية للعيوب الصغيرة السطحية.", "From δ = 1/√(π f μ σ), δ is inversely proportional to the square root of frequency. Raising frequency four times halves δ. Lower frequency inspects deeper but is less sensitive to small surface flaws.")
			},
			exercise: {
				prompt: t("لماذا لا يمكن فحص أنبوب PVC بتيارات دوامية؟", "Why can a PVC pipe not be inspected with eddy currents?"),
				hint: t("فكر في شرط وجود وسط موصل.", "Think about the requirement for a conductive medium."),
				answer: t("لأن PVC عازل، ولا يمكن حث تيارات دوامية فيه. ET يحتاج مادة موصلة كهربائياً.", "PVC is an insulator and cannot carry induced eddy currents. ET requires an electrically conductive material.")
			},
			quiz: quiz("et-principles-q1", "ما الذي يحدث لعمق الاختراق عند رفع تردد الفحص؟", "What happens to depth of penetration when test frequency is increased?", [
				["يزداد خطياً", "It increases linearly"],
				["ينخفض", "It decreases"],
				["لا يتأثر", "It is unaffected"],
				["ينعدم تماماً", "It becomes zero"]
			], 1, "δ يتناسب عكسياً مع الجذر التربيعي للتردد، لذا رفع التردد يقلل العمق.", "δ is inversely proportional to the square root of frequency, so a higher frequency reduces depth."),
			quizBank: [quiz("et-principles-q2", "ما الذي يولد التيارات الدوامية في قطعة موصلة؟", "What generates eddy currents in a conductive part?", [
				["مجال مغناطيسي متغير", "A changing magnetic field"],
				["ضوء مرئي", "Visible light"],
				["وسط اقتران مائي فقط", "Only water couplant"],
				["ضغط ميكانيكي ثابت", "Constant mechanical pressure"]
			], 0, "ET يعتمد على الحث الكهرومغناطيسي.", "ET relies on electromagnetic induction.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("et-principles-q3", "لماذا يقتصر ET تقليدياً على المواد الموصلة؟", "Why is conventional ET limited to conductive materials?", [
				["لأنه يحتاج تيارات مستحثة في المادة", "Because it needs induced currents in the material"],
				["لأنه يحتاج مغنطة دائمة", "Because it needs permanent magnetization"],
				["لأنه يستخدم نافذاً سائلاً", "Because it uses liquid penetrant"],
				["لأنه يعتمد على فيلم إشعاعي", "Because it depends on radiographic film"]
			], 0, "الموصلية شرط لتكوين eddy currents.", "Conductivity is required for eddy current generation.", {
				category: "understanding",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-et-principles",
				"nde-magnetism",
				"nde-et-formulas"
			],
			prerequisiteLessonIds: ["phy-waves"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-et-principles",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current Testing — Basic Principles.", "Supporting reading: Eddy Current Testing — Basic Principles.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-magnetism",
					verified: true,
					note: t("مرجع قراءة داعم: Physics — Magnetism.", "Supporting reading: Physics — Magnetism.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-formulas",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Inspection Formulas.", "Supporting reading: Eddy Current — Inspection Formulas.")
				}
			],
			governance: GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_et"
			}
		},
		{
			id: "et-probes",
			title: t("المسابر والتلامس ورفع الملف", "Probes, coupling and lift-off"),
			summary: t("مسابر مطلقة وتفاضلية، وملفات داخل الأنابيب، وأثر رفع الملف.", "Absolute and differential probes, tube coils and the lift-off effect."),
			minutes: 24,
			objectives: [
				t("التمييز بين المسبار المطلق والتفاضلي واختيار المناسب.", "Distinguish absolute and differential probes and select appropriately."),
				t("شرح أثر رفع الملف ومعامل الامتلاء على الحساسية.", "Explain lift-off and fill factor effects on sensitivity."),
				t("ضبط المسافة والزاوية والتغطية في فحص سطح.", "Set distance, angle and coverage for a surface scan.")
			],
			sections: [
				{
					heading: t("أنماط التشغيل", "Modes of operation"),
					body: t("المسبار المطلق يقيس الممانعة المطلقة للمنطقة تحت الملف، وهو حساس للتغيرات التدريجية مثل الموصلية والسماكة، لكنه ينزاح مع الحرارة والاستقرار. المسبار التفاضلي يقارن ملفين متجاورين، فيلغي التغيرات البطيئة المشتركة ويبرز العيوب الموضعية الحادة، لكنه قد يخفي عيباً طويلاً منتظماً تحت الملفين معاً.", "An absolute probe measures the absolute impedance under the coil. It is sensitive to gradual changes such as conductivity and thickness but drifts with temperature and instrument stability. A differential probe compares two adjacent coils, cancelling common slow drift and emphasising sharp local flaws, but it can hide a long uniform defect spanning both coils.")
				},
				{
					heading: t("الملفات الداخلية والخارجية", "Inside and outside coils"),
					body: t("فحص الأنابيب يستخدم غالباً ملفاً داخلياً (bobbin) يمر داخل الأنبوب. كلما اقترب قطر الملف من القطر الداخلي ارتفع معامل الامتلاء وتحسنت الحساسية. الملفات الخارجية (pancake) تناسب المسح اليدوي على الأسطح واللحامات. يجب أن تكون المسافة ثابتة أثناء المسح، وإلا تغيرت الإشارة بسبب رفع الملف لا بسبب العيب.", "Tube inspection commonly uses an internal bobbin coil pulled through the tube. The closer the coil diameter to the bore, the higher the fill factor and the better the sensitivity. Surface (pancake) coils suit manual scanning of plates and welds. The gap must stay constant during the scan, otherwise the signal changes from lift-off rather than from a flaw.")
				},
				{
					heading: t("رفع الملف والتدريع", "Lift-off and shielding"),
					body: t("زيادة المسافة بين الملف والسطح تخفض الاقتران وتغيّر الممانعة. هذا يفسد الكشف إذا تغيرت المسافة، لكنه يُستغل لقياس سماكة طلاء غير موصل. التدريع يقلل المجال الخارجي ويحسّن التركيز. يجب معايرة المسبار على سطح مرجعي من نفس المادة وبمسافة مماثلة لمسافة الفحص.", "Increasing the coil-to-surface gap reduces coupling and changes impedance. This spoils detection when the gap varies, but it is exploited to measure non-conductive coating thickness. Shielding reduces stray field and improves focus. Calibrate the probe on a reference of the same material and at a stand-off similar to the inspection.")
				}
			],
			workedExample: {
				prompt: t("مسبار مطلق يُظهر انزياحاً تدريجياً أثناء مسح طويل. كيف تفرّق بينه وبين عيب؟", "An absolute probe drifts steadily across a long scan. How do you separate drift from a flaw?"),
				solution: t("أعد المسح في الاتجاه المعاكس وبسرعة مختلفة. الانزياح التدريجي المرتبط بالزمن أو الحرارة يتكرر ولا يرتبط بموقع، بينما العيب يظهر في الموضع نفسه. يمكن أيضاً استخدام مسبار تفاضلي أو ضبط التوازن قبل كل مقطع.", "Rescan in the opposite direction and at a different speed. Time- or temperature-related drift recurs without a fixed location, whereas a flaw appears at the same position. A differential probe or rebalancing before each section also helps.")
			},
			exercise: {
				prompt: t("ما فائدة معامل الامتلاء العالي في فحص أنبوب بملف داخلي؟", "What is the benefit of a high fill factor in internal tube inspection?"),
				hint: t("فكر في قوة الاقتران بين الملف والجدار.", "Think about coupling between coil and wall."),
				answer: t("يرفع الاقتران ويحسّن نسبة الإشارة إلى الضوضاء، فيزيد احتمال كشف العيوب الصغيرة.", "It improves coupling and signal-to-noise, increasing the chance of detecting small flaws.")
			},
			quiz: quiz("et-probes-q1", "أي ميزة يقدمها المسبار التفاضلي؟", "Which advantage does a differential probe offer?", [
				["كشف العيوب الطويلة المنتظمة بسهولة أكبر", "Easier detection of long uniform defects"],
				["تقليل الانزياح المشترك والتغيرات التدريجية", "Reducing common drift and gradual changes"],
				["قياس السماكة المطلقة مباشرة", "Direct absolute thickness measurement"],
				["العمل على المواد العازلة", "Working on insulating materials"]
			], 1, "مقارنة ملفين متجاورين تلغي التغيرات المشتركة البطيئة.", "Comparing two adjacent coils cancels common slow changes."),
			quizBank: [quiz("et-probes-q2", "ما الفرق العام بين المسبار المطلق والتفاضلي؟", "What is a general difference between absolute and differential probes?", [
				["المطلق يقيس استجابة ملف واحد؛ التفاضلي يقارن بين ملفين/منطقتين", "Absolute measures one coil response; differential compares two coils/areas"],
				["لا فرق", "No difference"],
				["التفاضلي للإشعاع فقط", "Differential is for radiation only"],
				["المطلق لا يستخدم في ET", "Absolute is not used in ET"]
			], 0, "تصميم المسبار يؤثر على الاستجابة والضوضاء.", "Probe design affects response and noise.", {
				category: "knowledge",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("et-probes-q3", "متى يكون lift-off مشكلة في ET؟", "When is lift-off a problem in ET?", [
				["عندما تغير مسافة المسبار يغير الإشارة ويخفي أو يحاكي عيباً", "When probe distance changes signal and masks or mimics a flaw"],
				["عندما يكون السطح نظيفاً", "When surface is clean"],
				["عندما تكون المادة موصلة", "When material is conductive"],
				["لا يكون مشكلة أبداً", "Never a problem"]
			], 0, "lift-off متغير مهم يجب فصله.", "Lift-off is an important variable to separate.", {
				category: "application",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: ["nde-et-probes", "nde-et-principles"],
			prerequisiteLessonIds: ["et-principles"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [{
				kind: "reading_support",
				sourceId: "nde-et-probes",
				verified: true,
				note: t("مرجع قراءة داعم: Eddy Current — Probe Mode of Operation.", "Supporting reading: Eddy Current — Probe Mode of Operation.")
			}, {
				kind: "reading_support",
				sourceId: "nde-et-principles",
				verified: true,
				note: t("مرجع قراءة داعم: Eddy Current Testing — Basic Principles.", "Supporting reading: Eddy Current Testing — Basic Principles.")
			}],
			governance: GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_et"
			},
			labId: "ut_lab"
		},
		{
			id: "et-impedance",
			title: t("المستوى الممانعي والطور والترشيح", "The impedance plane, phase and filtering"),
			summary: t("كيف تُقرأ الإشارة: الاتجاه يعني العمق والمسافة تعني الحجم.", "How to read the signal: direction for depth, magnitude for size."),
			minutes: 26,
			objectives: [
				t("قراءة إشارة على مستوي المقاومة والمفاعلة.", "Read a signal on the resistance–reactance plane."),
				t("ربط زاوية الطور بعمق العيب وتأثير رفع الملف.", "Relate phase angle to flaw depth and lift-off."),
				t("ضبط المرشحات ومراجع المعايرة دون إخفاء العيب.", "Set filters and reference standards without masking a flaw.")
			],
			sections: [
				{
					heading: t("لماذا المستوي الممانعي؟", "Why the impedance plane?"),
					body: t("يعرض الجهاز الممانعة كمتجه: المحور الأفقي للمقاومة والرأسي للمفاعلة. تُعاير نقطة الصفر على سطح سليم، ثم يرسم تغير الإشارة عند العيب. الطول والعرض يعطيان فكرة عن الحجم، والاتجاه (الطور) يعطي فكرة عن العمق ونوع التغير. عرض المستوي الممانعي أهم من مجرد سهم على شاشة رقمية.", "The instrument displays impedance as a vector: resistance on the horizontal axis, reactance on the vertical. The null is set on sound material, then the signal change is traced. Magnitude and width suggest size, while direction (phase) suggests depth and the type of change. The impedance-plane display carries more information than a single numeric arrow.")
				},
				{
					heading: t("الطور وعمق الاختراق", "Phase and depth"),
					body: t("يتأخر طور التيار الدوامي مع العمق بنحو 45 درجة لكل عمق اختراق قياسي. لذلك تظهر العيوب الأعمق بزوايا طور مختلفة عن العيوب السطحية، ويستخدم ذلك لتقدير العمق النسبي بعد معايرة على عيوب مرجعية معروفة. لا تعتمد زاوية الطور وحدها لتحديد العمق بدقة مطلقة؛ فهي تقدير يعتمد على المادة والهندسة والتردد.", "Eddy current phase lags with depth by roughly 45° per standard depth of penetration. Deeper flaws therefore appear at different phase angles from surface flaws, which is used to estimate relative depth after calibration on known reference flaws. Do not treat phase alone as an absolute depth measurement; it is an estimate that depends on material, geometry and frequency.")
				},
				{
					heading: t("المراجع والترشيح", "References and filtering"),
					body: t("المعايرة تكون على عيب مرجعي أو كتلة مرجعية مطابقة للمادة والهندسة. المرشحات تخفض الضوضاء والدوران والاهتزاز، لكن الترشيح الزائد يخفض السعة ويُزيح الطور وقد يخفي عيباً صغيراً. اضبط أقل ترشيح يحقق استقراراً مقبولاً، ووثّق إعداداته. أعد المعايرة عند تغيير المسبار أو السطح أو التردد.", "Calibrate on a reference flaw or block matched to the material and geometry. Filters suppress noise, wobble and vibration, but excessive filtering reduces amplitude, shifts phase and may hide a small flaw. Use the least filtering that gives acceptable stability, and record the settings. Recalibrate after changing probe, surface or frequency.")
				}
			],
			workedExample: {
				prompt: t("عيبان: أحدهما سطحي والآخر على عمق قريب من δ. أيهما يظهر بطور أكبر ولماذا؟", "Two flaws: one surface-breaking and one near a depth of δ. Which shows the larger phase angle and why?"),
				solution: t("العيب الأعمق يظهر عند طور متأخر أكبر، لأن الطور يتأخر مع العمق بنحو 45° لكل δ. يجب مقارنة الزوايا على نفس المعايرة والتردد والمادة.", "The deeper flaw appears at a larger lagging phase angle because phase lags with depth by about 45° per δ. Compare angles only under the same calibration, frequency and material.")
			},
			exercise: {
				prompt: t("اذكر خطرين للترشيح المفرط.", "Name two risks of excessive filtering."),
				hint: t("فكر في السعة والطور والعيوب الصغيرة.", "Think amplitude, phase and small flaws."),
				answer: t("خفض سعة الإشارة وتغيير الطور، مما يقلل احتمال كشف العيوب الصغيرة أو يجعل تقدير العمق خاطئاً.", "It reduces signal amplitude and shifts phase, lowering the chance of detecting small flaws or biasing depth estimates.")
			},
			quiz: quiz("et-impedance-q1", "ماذا يمثل اتجاه متجه الإشارة على المستوي الممانعي بعد المعايرة؟", "After calibration, what does the direction of the signal vector on the impedance plane represent?", [
				["لون السطح", "Surface colour"],
				["الطور، المرتبط بالعمق ونوع التغيّر", "Phase, related to depth and type of change"],
				["سماكة الطلاء فقط", "Coating thickness only"],
				["سرعة المسح حصراً", "Scan speed exclusively"]
			], 1, "الطور يقدم تقديراً للعمق ونوع التغيّر بعد معايرة مناسبة.", "Phase gives an estimate of depth and type of change after suitable calibration."),
			quizBank: [quiz("et-impedance-q2", "ما فائدة impedance plane في ET؟", "What is the value of the impedance plane in ET?", [
				["يساعد على تمييز استجابات مختلفة مثل العيب، lift-off، والتوصيلية", "It helps distinguish responses such as flaw, lift-off and conductivity"],
				["يقيس درجة الحرارة فقط", "It only measures temperature"],
				["يستبدل المعايرة", "It replaces calibration"],
				["يعرض صورة إشعاعية", "It displays a radiographic image"]
			], 0, "عرض الطور/السعة يساعد في التفسير.", "Phase/amplitude display aids interpretation.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("et-impedance-q3", "لماذا المعايرة على عينة مرجعية ضرورية؟", "Why is calibration on a reference standard necessary?", [
				["لضبط الاستجابة وفهم اتجاه/طور إشارات العيوب والمتغيرات", "To set response and understand phase/direction of flaw and variable signals"],
				["لزيادة الضوضاء", "To increase noise"],
				["لإلغاء الحاجة للمشغل", "To remove operator need"],
				["لجعل كل الإشارات متساوية", "To make all signals identical"]
			], 0, "بدون مرجع تصبح الإشارة صعبة التفسير.", "Without reference, signal interpretation is unreliable.", {
				category: "application",
				difficulty: "easy",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-et-impedance",
				"nde-et-procedures",
				"nde-et-formulas"
			],
			prerequisiteLessonIds: ["et-probes"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-et-impedance",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Complex Impedance Plane.", "Supporting reading: Eddy Current — Complex Impedance Plane.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-procedures",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Phase Lag and Reference Standards.", "Supporting reading: Eddy Current — Phase Lag and Reference Standards.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-formulas",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Inspection Formulas.", "Supporting reading: Eddy Current — Inspection Formulas.")
				}
			],
			governance: GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_et"
			}
		},
		{
			id: "et-applications",
			title: t("التطبيقات: الشروخ والأنابيب والقياس", "Applications: cracks, tubes and measurement"),
			summary: t("أين يعمل ET فعلاً، وأين تخدعه الهندسة؟", "Where ET works, and where geometry misleads it."),
			minutes: 24,
			objectives: [
				t("اختيار المسبار والتردد لكشف شرخ سطحي.", "Choose probe and frequency for surface crack detection."),
				t("شرح فحص الأنابيب بملف داخلي وحدوده.", "Explain bobbin tube inspection and its limits."),
				t("قياس الموصلية والتحقق من المعالجة الحرارية.", "Measure conductivity and verify heat treatment.")
			],
			sections: [
				{
					heading: t("الشروخ السطحية", "Surface-breaking cracks"),
					body: t("الشق السطحي يقطع مسار التيار الدوامي فيزيد المقاومة ويُنتج إشارة حادة. كلما كان الشق أعمق أو أطول كانت الإشارة أكبر، لكن اتجاه الشق بالنسبة لاتجاه التيار مهم: شق موازٍ للتيار ينتج إشارة أضعف بكثير من شق عمودي عليه. لهذا يُمسح باتجاهين متعامدين على الأقل.", "A surface crack interrupts the eddy current path, raising resistance and producing a sharp signal. Deeper or longer cracks give larger signals, but orientation relative to current matters: a crack parallel to the current produces a much weaker signal than one perpendicular to it. Scan in at least two perpendicular directions.")
				},
				{
					heading: t("الأنابيب", "Tubes"),
					body: t("ملف bobbin داخلي يتجاوب مع تآكل الجدار والشروخ الطولية والدائرية بدرجات متفاوتة، ويعطي صورة على شكل شريط. الألواح الداعمة والحواجز والانحناءات تنتج إشارات هندسية يجب تمييزها. الترددات المتعددة أو الطور يمكن أن يساعدا في فصل دعم الأنبوب عن العيب، لكن ذلك يحتاج معايرة وكتلاً مرجعية.", "An internal bobbin coil responds differently to wall loss and to longitudinal or circumferential cracks, producing a strip-chart trace. Support plates, baffles and bends create geometric signals that must be distinguished. Multiple frequencies or phase analysis can help separate a support from a flaw, but this requires calibration and reference blocks.")
				},
				{
					heading: t("القياس دون تلامس", "Non-contact measurement"),
					body: t("يمكن قياس الموصلية الكهربائية كمؤشر على السبيكة أو المعالجة الحرارية، وقياس سماكة طلاء غير موصل عبر رفع الملف، وقياس سماكة رقائق موصلة. القيم تتأثر بالحرارة والسطح والهندسة، لذا يُعاير الجهاز على عينات معروفة ويُصحح لدرجة الحرارة. لا تُستخدم قراءة واحدة كدليل قبول دون حد مرجعي.", "Conductivity can be measured as an indicator of alloy or heat treatment, non-conductive coating thickness via lift-off, and thin conductive sheet thickness. Values are affected by temperature, surface and geometry, so calibrate on known samples and correct for temperature. A single reading is not acceptance evidence without a reference limit.")
				}
			],
			workedExample: {
				prompt: t("فحص أنبوب: إشارة متكررة عند كل لوح داعم. كيف تتعامل؟", "Tube inspection shows a signal repeating at every support plate. How do you proceed?"),
				solution: t("الموقع المتكرر والدوري يوحي بإشارة هندسية من الدعم. استخدم تردداً أو طوراً مختلفاً أو مسباراً آخر، وقارن بإشارة لوح داعم مرجعي. لا تُسجل عيباً قبل استبعاد المصدر الهندسي.", "A repeating, periodic location suggests a geometric support signal. Use another frequency, phase or probe and compare against a reference support. Do not record a flaw before excluding the geometric source.")
			},
			exercise: {
				prompt: t("لماذا يُمسح السطح باتجاهين متعامدين؟", "Why scan a surface in two perpendicular directions?"),
				hint: t("فكر في اتجاه الشق بالنسبة للتيار.", "Think about crack orientation relative to current."),
				answer: t("لأن الشق الموازي للتيار يعطي إشارة ضعيفة؛ المسح المتعامد يضمن قطع مسار التيار في أحد الاتجاهين.", "A crack parallel to the current gives a weak signal; crossing directions ensures the current path is interrupted in one of them.")
			},
			quiz: quiz("et-applications-q1", "أي إشارة قد تكون هندسية لا عيباً في فحص أنبوب بملف داخلي؟", "Which signal may be geometric rather than a flaw in bobbin tube inspection?", [
				["إشارة عند كل لوح داعم بموضع متكرر", "A signal at every support plate in a repeating position"],
				["إشارة حادة عشوائية في جدار سليم", "A sharp random signal in an undamaged wall"],
				["إشارة تتغير مع زيادة العمق", "A signal that changes with increasing depth"],
				["إشارة عند تغيير المعايرة", "A signal when calibration changes"]
			], 0, "التكرار الدوري عند الدعامات مؤشر هندسي شائع يجب استبعاده قبل تسجيل عيب.", "Periodic repetition at supports is a common geometric indication that must be excluded before recording a flaw."),
			quizBank: [quiz("et-applications-q2", "أي تطبيق شائع لـ ET؟", "Which is a common ET application?", [
				["كشف شروخ سطحية وفحص الأنابيب/المبادلات الحرارية", "Surface crack detection and tube/heat exchanger inspection"],
				["تصوير فيلم لحام سميك فقط", "Only thick weld film radiography"],
				["قياس المغنطة المتبقية فقط", "Only residual magnetism measurement"],
				["فحص PT للعيوب تحت السطح", "PT for subsurface flaws"]
			], 0, "ET قوي في تطبيقات موصلة محددة.", "ET is strong in specific conductive applications.", {
				category: "knowledge",
				difficulty: "easy",
				reviewStatus: "approved"
			}), quiz("et-applications-q3", "ما قيد مهم عند فحص المواد الحديدية المغناطيسية بـ ET؟", "What is an important limitation when inspecting ferromagnetic materials with ET?", [
				["تغير النفاذية المغناطيسية قد يؤثر على الإشارة ويحتاج تقنية/إعداد مناسب", "Magnetic permeability variation can affect signal and needs suitable technique/setup"],
				["لا يوجد أي قيد", "No limitation"],
				["تصبح المادة شفافة", "Material becomes transparent"],
				["يزداد عمق الاختراق بلا حدود", "Penetration depth becomes unlimited"]
			], 0, "النفاذية عامل مؤثر يجب التحكم فيه.", "Permeability is an influencing factor to control.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-et-applications",
				"nde-et-standards",
				"nde-et-procedures"
			],
			prerequisiteLessonIds: ["et-impedance"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-et-applications",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Surface Cracks and Tube Inspection.", "Supporting reading: Eddy Current — Surface Cracks and Tube Inspection.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-standards",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Standards and Methods.", "Supporting reading: Eddy Current — Standards and Methods.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-procedures",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Phase Lag and Reference Standards.", "Supporting reading: Eddy Current — Phase Lag and Reference Standards.")
				}
			],
			governance: GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_et"
			},
			textbook: {
				bookId: "book-et",
				pageNumber: 1
			}
		},
		{
			id: "et-advanced",
			title: t("تقنيات متقدمة وحدود صريحة", "Advanced techniques and explicit limits"),
			summary: t("ترددات متعددة ونبضية وحقل بعيد، ومتى لا يُستخدم ET.", "Multi-frequency, pulsed and remote-field, and when ET is not suitable."),
			minutes: 26,
			objectives: [
				t("شرح دور الترددات المتعددة في فصل الإشارات المتداخلة.", "Explain multi-frequency mixing to separate overlapping signals."),
				t("وصف التيار النبضي والحقل البعيد وحالات استخدامهما.", "Describe pulsed eddy current and remote-field sensing and their uses."),
				t("كتابة بيان حدود لفحص ET قبل التنفيذ.", "Write a limits statement for an ET inspection before execution.")
			],
			sections: [
				{
					heading: t("الترددات المتعددة", "Multiple frequencies"),
					body: t("قياس واحد عند تردد واحد يخلط بين العيب والدعم والرفع والهندسة. القياس عند ترددات مختلفة يعطي إشارات تتفاعل مع هذه المتغيرات بطرق مختلفة، ثم تُدمج (mix) لإلغاء أحدها وإبراز الآخر. اختيار الترددات والدمج يحتاج دراسة ونماذج مرجعية؛ الخلط الخاطئ قد يلغي العيب نفسه.", "A single frequency mixes flaw, support, lift-off and geometry. Different frequencies interact with these variables differently; they can be mixed to suppress one and highlight another. Selecting frequencies and mixing requires study and reference samples, since an incorrect mix can cancel the flaw itself.")
				},
				{
					heading: t("النبضي والحقل البعيد", "Pulsed and remote field"),
					body: t("التيار النبضي يستخدم نبضة عريضة النطاق تخترق أعمق وتسمح بقياس سماكة الجدار تحت العزل أو الطلاء، وهو مفيد في خطوط الأنابيب المعزولة. الحقل البعيد يستخدم ملف إثارة وملف التقاط متباعدين بمسافة، ويناسب الأنابيب الحديدية السميكة والمناطق التي يتعذر فيها الوصول إلى السطح الداخلي. كلاهما أبطأ وأقل دقة من الفحص السطحي الموضعي.", "Pulsed eddy current uses a broadband pulse that penetrates deeper and allows wall-thickness measurement under insulation or coating, useful on insulated piping. Remote-field sensing uses separated exciter and detector coils at a distance and suits thick ferromagnetic tubes and areas with no internal access. Both are slower and less precise than local surface ET.")
				},
				{
					heading: t("حدود يجب كتابتها", "Limits that must be written"),
					body: t("قبل الفحص اكتب: المواد الموصلة فقط، والحد الأقصى للعمق المتوقع، وتأثير النفاذية في الفولاذ، وحساسية الاتجاه (الشروخ الموازية للتيار)، وأثر الرفع والهندسة والدعم، وحدود دقة تقدير العمق، والحاجة إلى معايرة مرجعية. هذه ليست تفاصيل إدارية؛ إنها شرط لصلاحية النتيجة.", "Before inspection, state: conductive materials only, expected maximum depth, permeability effects in steel, orientation sensitivity (cracks parallel to current), lift-off and geometric effects including supports, accuracy limits of depth estimation, and the need for reference calibration. These are not administrative details; they are conditions for a valid result.")
				}
			],
			workedExample: {
				prompt: t("خط أنابيب معزول تريد قياس تآكل الجدار دون إزالة العزل. ما التقنية الأنسب؟", "An insulated pipeline needs wall-loss measurement without removing insulation. Which technique fits?"),
				solution: t("التيار النبضي (pulsed eddy current) هو المرشح الشائع، لأنه يخترق العزل والطلاء ويكوّن تقديراً للتآكل. يجب معايرة على عينات بسماكات معروفة وتوثيق حدود الدقة والمناطق التي لا يصلها الفحص.", "Pulsed eddy current is the usual candidate because it penetrates insulation and coating to estimate wall loss. Calibrate on known thickness samples and document accuracy limits and inaccessible areas.")
			},
			exercise: {
				prompt: t("اذكر ثلاثة حدود يجب ذكرها في تقرير ET.", "Name three limits that must appear in an ET report."),
				hint: t("فكر في المادة والعمق والاتجاه والهندسة.", "Think material, depth, orientation and geometry."),
				answer: t("أي ثلاثة من: المواد الموصلة فقط، العمق المحدود، تأثير النفاذية، حساسية الاتجاه، أثر رفع الملف، الإشارات الهندسية، دقة تقدير العمق.", "Any three of: conductive materials only, limited depth, permeability effects, orientation sensitivity, lift-off, geometric signals, depth-estimation accuracy.")
			},
			quiz: quiz("et-advanced-q1", "ما الفكرة الأساسية في دمج الترددات (frequency mixing)؟", "What is the core idea of frequency mixing?", [
				["زيادة عدد المسابر فقط", "Only increasing the number of probes"],
				["إلغاء إشارة غير مرغوبة مثل الدعم أو الرفع وإبراز العيب", "Suppressing an unwanted signal such as a support or lift-off while highlighting the flaw"],
				["تحويل ET إلى طريقة صوتية", "Converting ET into an acoustic method"],
				["الاستغناء عن المعايرة", "Eliminating calibration"]
			], 1, "الدمج يجمع إشارات ترددات مختلفة لإلغاء متغير هندسي أو رفع وإبقاء إشارة العيب.", "Mixing combines signals from different frequencies to cancel a geometric or lift-off variable while retaining the flaw signal."),
			quizBank: [quiz("et-advanced-q2", "ما فائدة تعدد الترددات في ET؟", "What is a benefit of multi-frequency ET?", [
				["المساعدة على فصل متغيرات مثل الدعم/الرفع عن إشارة العيب", "Helping separate variables like support/lift-off from flaw signal"],
				["إلغاء الحاجة للمعايرة", "Eliminating calibration"],
				["جعل ET يعمل على البلاستيك", "Making ET work on plastic"],
				["زيادة سماكة المادة", "Increasing material thickness"]
			], 0, "الترددات المتعددة أداة لفصل التأثيرات.", "Multi-frequency is a tool for separating effects.", {
				category: "understanding",
				difficulty: "medium",
				reviewStatus: "approved"
			}), quiz("et-advanced-q3", "قبل استخدام تقنية ET متقدمة، ما القرار الصحيح؟", "Before using an advanced ET technique, what is the correct decision?", [
				["التأكد من ملاءمتها للهدف والقيود والمعايرة والإجراء المعتمد", "Confirm suitability for objective, limitations, calibration and approved procedure"],
				["استخدامها لأنها متقدمة فقط", "Use it only because it is advanced"],
				["إلغاء تقرير الحدود", "Skip limits reporting"],
				["استبدال كل طرق NDT الأخرى دائماً", "Always replace all other NDT methods"]
			], 0, "اختيار التقنية يعتمد على الملاءمة والقيود.", "Technique selection depends on suitability and limitations.", {
				category: "critical_thinking",
				difficulty: "medium",
				reviewStatus: "approved"
			})],
			sources: [
				"nde-et-advanced",
				"nde-et-standards",
				"nde-et-formulas"
			],
			prerequisiteLessonIds: ["et-applications"],
			assumptionsAndLimits: [t("هذا الدرس تعليمي ويحتاج تطبيقه في الميدان إلى إجراء معتمد ومؤهل مختص.", "This lesson is educational; field application requires an approved procedure and qualified personnel."), t("أي قرار قبول/رفض أو صلاحية للخدمة يتبع الكود/الإجراء المعتمد وليس هذا الملخص.", "Any acceptance/rejection or fitness-for-service decision follows the approved code/procedure, not this summary.")],
			referenceTrace: [
				{
					kind: "reading_support",
					sourceId: "nde-et-advanced",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Multiple Frequency Techniques.", "Supporting reading: Eddy Current — Multiple Frequency Techniques.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-standards",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Standards and Methods.", "Supporting reading: Eddy Current — Standards and Methods.")
				},
				{
					kind: "reading_support",
					sourceId: "nde-et-formulas",
					verified: true,
					note: t("مرجع قراءة داعم: Eddy Current — Inspection Formulas.", "Supporting reading: Eddy Current — Inspection Formulas.")
				}
			],
			governance: GOV,
			curriculum: {
				disciplineId: "ndt_advanced",
				levelId: "level1",
				moduleId: "mod_adv_et"
			}
		}
	],
	standards: [
		"ASME Sec V Art. 8",
		"ISO 15548",
		"ASTM E426",
		"ASTM E309"
	],
	sourceLanding: "https://www.nde-ed.org/NDETechniques/EddyCurrent/index.xhtml",
	limits: t("هذا المقرر تعليمي ولا يؤهل فاحص ET ولا يعتمد إجراءً أو حداً لتآكل الجدار. القيم والأمثلة لا تُستخدم كقرار قبول. يتطلب الفحص إجراءً معتمداً ومعايرة مرجعية ومواصفة عقد ونسخة كود مرخصة.", "This course is educational and does not qualify an ET inspector or approve a procedure or wall-loss limit. Values and examples are not acceptance decisions. Inspection requires an approved procedure, reference calibration, a contract specification and a licensed code edition.")
};
//#endregion
//#region src/data/ndeEd/index.ts
var ndeEd_exports = /* @__PURE__ */ __exportAll({
	NDE_ED_ATTRIBUTION: () => NDE_ED_ATTRIBUTION,
	NDE_ED_COURSES: () => NDE_ED_COURSES,
	NDE_ED_EDITORIAL_DATE: () => NDE_ED_EDITORIAL_DATE,
	NDE_ED_LESSONS: () => NDE_ED_LESSONS,
	NDE_ED_SOURCES: () => NDE_ED_SOURCES,
	NDE_ED_SOURCE_MAP: () => NDE_ED_SOURCE_MAP,
	NDE_ED_TOTAL_MINUTES: () => NDE_ED_TOTAL_MINUTES,
	courseAssessment: () => courseAssessment,
	courseLessons: () => courseLessons,
	courseMinutes: () => courseMinutes,
	disciplineCoverage: () => disciplineCoverage,
	getCourse: () => getCourse,
	getLesson: () => getLesson,
	getSource: () => getSource,
	lessonQuestions: () => lessonQuestions
});
physicsCourse.lessons.push(...physicsMeasurementLessons);
utCourse.lessons.push(...utApplicationLessons);
var NDE_ED_COURSES = [
	physicsCourse,
	vtCourse,
	ptCourse,
	mtCourse,
	utCourse,
	rtCourse,
	etCourse
];
var NDE_ED_LESSONS = NDE_ED_COURSES.flatMap((course) => course.lessons);
var NDE_ED_TOTAL_MINUTES = NDE_ED_LESSONS.reduce((sum, lesson) => sum + lesson.minutes, 0);
var NDE_ED_EDITORIAL_DATE = "2026-10-21";
var NDE_ED_ATTRIBUTION = {
	publisher: "Iowa State University — Center for Nondestructive Evaluation",
	site: "https://www.nde-ed.org/",
	statement: {
		ar: "استُخدمت صفحات nde-ed.org لتحديد هيكل الموضوعات والقراءة الداعمة. الصياغة والأمثلة وأسئلة الفحص أصلية لإنسكو ولم تُنسخ من الموقع. لا يعني ذلك اعتماداً أو شراكة من جامعة ولاية آيوا.",
		en: "nde-ed.org pages were used to structure topics and provide supporting reading. Wording, examples and assessment questions are original INSCO work, not copied from the site. This does not imply endorsement or partnership by Iowa State University."
	}
};
function getCourse(courseId) {
	return NDE_ED_COURSES.find((course) => course.id === courseId);
}
function getLesson(lessonId) {
	return NDE_ED_LESSONS.find((lesson) => lesson.id === lessonId);
}
function getSource(sourceId) {
	return NDE_ED_SOURCE_MAP[sourceId];
}
function courseLessons(courseId) {
	return getCourse(courseId)?.lessons || [];
}
function courseMinutes(course) {
	return course.lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);
}
/** All questions for a lesson: primary quiz + optional quizBank. */
function lessonQuestions(lesson) {
	return [lesson.quiz, ...lesson.quizBank || []];
}
/** Quiz items used by the course-level self-check; one per lesson, in order. */
function courseAssessment(course) {
	return course.lessons.map((lesson) => ({
		lessonId: lesson.id,
		lessonTitle: lesson.title,
		quiz: lesson.quiz,
		questionBank: lessonQuestions(lesson)
	}));
}
/** Coverage of the existing eight-discipline curriculum, shown in the catalog. */
function disciplineCoverage() {
	const map = /* @__PURE__ */ new Map();
	NDE_ED_COURSES.forEach((course) => {
		const item = map.get(course.disciplineId) || {
			courseIds: [],
			lessonCount: 0,
			minutes: 0
		};
		item.courseIds.push(course.id);
		item.lessonCount += course.lessons.length;
		item.minutes += courseMinutes(course);
		map.set(course.disciplineId, item);
	});
	return map;
}
//#endregion
//#region src/data/academyKnowledge.ts
var text = (ar, en) => ({
	ar,
	en
});
var ACADEMY_SOURCES = [
	{
		id: "ae",
		publisher: "ASNT",
		title: "Acoustic Emission Testing",
		url: "https://www.asnt.org/what-is-nondestructive-testing/methods/acoustic-emission-testing",
		kind: text("شرح رسمي للطريقة", "Official method overview")
	},
	{
		id: "lt",
		publisher: "ASNT",
		title: "Leak Testing",
		url: "https://www.asnt.org/what-is-nondestructive-testing/methods/leak-testing",
		kind: text("شرح رسمي للطريقة", "Official method overview")
	},
	{
		id: "iaea",
		publisher: "IAEA",
		title: "TECDOC-628/Rev.2 — Training Guidelines in NDT",
		url: "https://www-pub.iaea.org/MTCD/Publications/PDF/TE_628_Rev_2_web.pdf",
		kind: text("دليل مناهج • مرجع تأسيسي", "Syllabus guide • foundational reference")
	},
	{
		id: "surface",
		publisher: "IAEA",
		title: "TCS-11 — Liquid Penetrant and Magnetic Particle Testing at Level 2 (2000)",
		url: "https://www-pub.iaea.org/MTCD/Publications/PDF/TCS-11.pdf",
		kind: text("كتاب تدريبي قديم • ليس مرجعاً للحدود التنظيمية الحالية", "Historical training manual • not current regulatory limits")
	},
	{
		id: "asnt",
		publisher: "ASNT",
		title: "What is Nondestructive Testing? Methods & Certification",
		url: "https://www.asnt.org/what-is-nondestructive-testing",
		kind: text("شرح رسمي للطرق والتأهيل", "Official methods and certification overview")
	},
	{
		id: "paut",
		publisher: "TWI",
		title: "Phased Array Ultrasonic Testing",
		url: "https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/phased-array-ultrasonic-testing",
		kind: text("مرجع تقني", "Technical overview")
	},
	{
		id: "tofd",
		publisher: "TWI",
		title: "Time of Flight Diffraction",
		url: "https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/time-of-flight-diffraction",
		kind: text("مرجع تقني", "Technical overview")
	},
	{
		id: "welding",
		publisher: "TWI",
		title: "Weldability — Carbon Manganese and Low Alloy Steels",
		url: "https://www.twi-global.com/technical-knowledge/job-knowledge/weldability-of-materials-carbon-manganese-and-low-alloy-steels-019",
		kind: text("شرح علم المعادن وقابلية اللحام", "Metallurgy and weldability guidance")
	},
	{
		id: "hydrogen",
		publisher: "TWI",
		title: "Hydrogen Cracks in Steels — Prevention and Best Practice",
		url: "https://www.twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-prevention-and-best-practice-046",
		kind: text("مرجع تقني • ليس إجراء لحام", "Technical guidance • not a welding procedure")
	},
	{
		id: "api",
		publisher: "API",
		title: "API 570 — Piping Inspector / Body of Knowledge",
		url: "https://www.api.org/products-and-services/individual-certification-programs/certifications/api570",
		kind: text("متطلبات رسمية • راجع إصدار نافذة الامتحان", "Official requirements • check exam window edition")
	},
	{
		id: "rbi",
		publisher: "API",
		title: "API 580 — Risk Based Inspection / Body of Knowledge",
		url: "https://www.api.org/products-and-services/individual-certification-programs/certifications/api580",
		kind: text("متطلبات رسمية", "Official requirements")
	},
	{
		id: "ampp",
		publisher: "AMPP",
		title: "Coating Inspector Program — Level 1",
		url: "https://www.ampp.org/education/education-resources/courses-by-program/coating-inspector-program/cip-1",
		kind: text("مسار تدريب وتأهيل رسمي", "Official training and qualification pathway")
	},
	{
		id: "iso",
		publisher: "ISO",
		title: "ISO/IEC 17025 — Laboratory Competence",
		url: "https://www.iso.org/publication/PUB100424.html",
		kind: text("تعريف رسمي بكفاءة المختبرات", "Official laboratory competence introduction")
	},
	{
		id: "safety",
		publisher: "IAEA",
		title: "Radiation Protection Optimization in Industrial Radiography",
		url: "https://www.iaea.org/resources/webinar/radiation-protection-optimization-in-industrial-radiography",
		kind: text("توعية بالسلامة • يتناول SSG-11", "Safety awareness • discusses SSG-11")
	}
];
var KNOWLEDGE_LESSONS = [];
function lesson(id, discipline, title, summary, prerequisites, principle, practice, limits, example, question, options, answer, explanation, sources, optionFeedback, mistakeSim) {
	KNOWLEDGE_LESSONS.push({
		id,
		discipline,
		title,
		summary,
		prerequisites,
		minutes: 10,
		sections: [
			{
				heading: text("المبدأ العلمي", "Scientific principle"),
				body: principle
			},
			{
				heading: text("التطبيق الهندسي", "Engineering application"),
				body: practice
			},
			{
				heading: text("الحدود والأخطاء الشائعة", "Limitations and common mistakes"),
				body: limits
			}
		],
		example,
		question,
		options,
		answer,
		explanation,
		optionFeedback,
		mistakeSim,
		sources
	});
}
lesson("measurement", "conventional_ndt", text("القياس والوحدات وعدم اليقين", "Measurement, units & uncertainty"), text("ابدأ هنا: كيف تتحول قراءة الجهاز إلى نتيجة يمكن الوثوق بها؟", "Start here: turn an instrument reading into a defensible result."), text("لا توجد متطلبات سابقة", "No prerequisites"), text("القيمة المقاسة ليست القيمة الحقيقية بالضرورة. الدقة تعبر عن قرب القياس من القيمة المرجعية، والتكرارية تعبر عن تقارب القراءات المتكررة. المعايرة تربط الجهاز بمرجع معروف مع توثيق عدم اليقين؛ والتحقق الدوري يؤكد استمرار الأداء ضمن المتطلبات.", "A measured value is not necessarily the true value. Accuracy describes closeness to a reference; repeatability describes agreement between repeated readings. Calibration relates the instrument to known references with documented uncertainty; periodic verification checks continued performance."), text("سجل الوحدة ودقة العرض ورقم الجهاز ومرجع المعايرة وحالة السطح والحرارة. حوّل الوحدات قبل التعويض في المعادلات؛ 1 MHz يساوي مليون Hz و1 mm يساوي 0.001 m. عند الحكم قرب حد القبول، اتبع قاعدة القرار المتفق عليها ولا تتجاهل عدم اليقين.", "Record units, resolution, instrument ID, calibration reference, surface condition and temperature. Convert units before using equations: 1 MHz is one million Hz and 1 mm is 0.001 m. Near an acceptance boundary, follow the agreed decision rule rather than ignoring uncertainty."), text("زيادة الأرقام بعد العلامة العشرية لا تجعل القياس أكثر دقة. تكرار القياس بنفس الخطأ في سرعة الصوت يعطي نتائج متقاربة لكنها منحازة.", "More decimal places do not improve accuracy. Repeating a measurement with an incorrect sound velocity can produce consistent but biased results."), text("قراءات سمك 10.1، 10.2، 10.1 mm: المتوسط نحو 10.13 mm، لكن عرض 10.133333 ليس مبرراً دون معرفة عدم اليقين ودقة الجهاز.", "Thickness readings of 10.1, 10.2 and 10.1 mm average about 10.13 mm; reporting 10.133333 is not justified without considering uncertainty and resolution."), text("عند تسجيل قراءات متطابقة تقريباً للسماكة (10.11 و10.12 و10.11 mm) على عينة مرجعية سماكتها الحقيقية 12.00 mm، أي وصف هندسي يفسر الحالة؟", "When thickness readings cluster tightly (10.11, 10.12, 10.11 mm) on a 12.00 mm reference block, which metrological diagnosis applies?"), [
	text("تكرارية منخفضة ودقة عالية لأن الجهاز مستقر", "Low repeatability and high accuracy because the display is stable"),
	text("تكرارية عالية مع انحياز منتظم (خطأ معايرة مثل سرعة الصوت)", "High repeatability with systematic bias (e.g., wrong velocity calibration)"),
	text("دقة معتمدة تلقائياً ما دامت الدقة الرقمية 0.01 mm", "Guaranteed true accuracy because digital resolution reaches 0.01 mm"),
	text("تلاشي عدم اليقين بمجرد أخذ المتوسط الحسابي لثلاث قراءات", "Zero measurement uncertainty once three readings are averaged")
], 1, text("التكرارية العالية (Precision) تعني تقارب القراءات فقط، ولا تستبعد الانحياز المنتظم (Bias) الناتج عن خطأ المعايرة؛ يلزم مرجع معايرة مطابق للتحقق من الدقة.", "High repeatability confirms precision only; it never eliminates systematic bias caused by miscalibration. Accuracy requires traceable reference verification."), ["iso", "iaea"], [
	text("خطأ: تجمّع القراءات يعبر عن تكرارية عالية، بينما البعد عن 12.00 mm يكشف انخفاض الدقة.", "Incorrect: tight clustering shows high repeatability, whereas the offset from 12.00 mm reveals poor accuracy."),
	text("صحيح: تقارب القراءات يثبت التكرارية بينما الفرق الثابت (-1.89 mm) يكشف خطأً منتظماً مثل ضبط سرعة صوت خاطئة.", "Correct: tight clustering proves repeatability while the consistent -1.89 mm shift reveals systematic bias such as wrong velocity calibration."),
	text("خطأ: دقة العرض (Resolution) إلى 0.01 mm لا تمنع انحياز القراءة إذا كان الصفر أو السرعة غير معايرَين.", "Incorrect: display resolution (0.01 mm) cannot cure a miscalibrated zero offset or sound velocity."),
	text("خطأ: المتوسط الحسابي يقلل التشتت العشوائي لكنه لا يزيل الانحياز المنتظم.", "Incorrect: averaging reduces random scatter only; it leaves systematic bias untouched.")
], {
	experimentId: "exp-measurement-uncertainty",
	topicFocus: "accuracy_repeatability",
	preset: {
		systematicBias: 1.9,
		spread: .08
	},
	mistakeLabel: {
		ar: "انحياز معايرة منتظم (+1.9 mm) مع تكرارية عالية",
		en: "Systematic bias (+1.9 mm) despite tight repeatability"
	}
});
lesson("waves", "conventional_ndt", text("فيزياء الموجات وحساب زمن الرحلة", "Wave physics & time of flight"), text("السرعة والتردد والطول الموجي قبل تشغيل UT.", "Velocity, frequency and wavelength before UT operation."), text("الوحدات والجبر الأساسي", "Units and basic algebra"), text("الموجة الطولية تهتز موازية للانتشار، والقصية عمودياً عليه. العلاقة λ = v/f تربط الطول الموجي بالسرعة والتردد. تتغير السرعة باختلاف المادة ونوع الموجة والحرارة، لذلك لا تستخدم قيمة فولاذ واحدة لكل المواد.", "Longitudinal waves vibrate parallel to propagation; shear waves vibrate transversely. The relationship λ = v/f connects wavelength, velocity and frequency. Velocity depends on material, wave mode and temperature; one steel value is not universal."), text("في pulse-echo يقطع الصوت المسافة إلى العاكس ثم يعود؛ لذا السمك t = v × Δt / 2 بعد تصحيح تأخير المسبار. التردد الأعلى قد يحسن الفصل لكنه يزيد التوهين في بعض المواد. يحدد التطبيق المفاضلة بين الاختراق والدقة.", "In pulse-echo the wave travels to the reflector and back, so thickness t = v × Δt / 2 after probe-delay correction. Higher frequency can improve resolution but increases attenuation in some materials. The application determines the penetration–resolution trade-off."), text("نسيان القسمة على اثنين يضاعف السمك. خشونة السطح والحبيبات الكبيرة وضعف الاقتران قد تخفض الإشارة دون وجود عيب.", "Omitting the factor of two doubles thickness. Surface roughness, coarse grains and poor coupling can reduce a signal without a flaw."), text("عند v = 5920 m/s وf = 4 MHz يكون λ = 1.48 mm. وإذا كان زمن الذهاب والعودة 10 µs فالسمك النظري 29.6 mm.", "At v = 5920 m/s and f = 4 MHz, λ = 1.48 mm. A 10 µs round-trip time corresponds to a theoretical thickness of 29.6 mm."), text("في فحص السماكة بنبضة-صدى (Pulse-Echo)، ما الخطأ الذي يقع فيه الفاحص إذا عوّض بالزمن المقاس مباشرة في t = v × Δt دون القسمة على 2؟", "In pulse-echo thickness gauging, what error occurs if Δt is entered directly into t = v × Δt without dividing by 2?"), [
	text("الحصول على نصف السماكة الحقيقية بسبب انعكاس الطور", "Reading half the actual wall thickness due to phase reversal"),
	text("قراءة ضعف السماكة الحقيقية لأن الموجة قطعت المسافة ذهاباً وإياباً", "Reading double the true wall thickness because the pulse traveled out and back"),
	text("تعويض تأخير الإسفين تلقائياً دون الحاجة لكتلة المعايرة", "Automatically compensating wedge delay without a calibration block"),
	text("انخفاض تردد المسبار إلى النصف داخل الفولاذ الكربوني", "Halving the transducer frequency inside carbon steel")
], 1, text("الموجة في نمط Pulse-Echo تقطع جدار العينة ذهاباً نحو السطح الخلفي ثم إياباً للمسبار (2t)، لذا إهمال القسمة على 2 يضاعف السماكة المحسوبة.", "In pulse-echo testing the wave traverses the wall thickness twice (to backwall and back); omitting the factor of 2 doubles the calculated thickness."), ["iaea"], [
	text("خطأ: السماكة المقاسة تتضاعف ولا تتنصف لأن الزمن يشمل مسارين كاملين.", "Incorrect: computed thickness doubles rather than halves because Δt spans two full traverses."),
	text("صحيح: المسار المقطوع هو 2t، لذا القسمة على 2 أساسية لإيجاد السماكة الفعلية t.", "Correct: total path is 2t, so dividing by 2 is mandatory to recover true thickness t."),
	text("خطأ: تأخير الإسفين أو غشاء التلامس يتطلب معايرة منفصلة لـ Zero Offset.", "Incorrect: probe/wedge wear-plate delay requires separate zero-offset calibration."),
	text("خطأ: التردد ثابت يحدده المسبار والنبضة ولا يتغير بقانون زمن الرحلة.", "Incorrect: transducer frequency is governed by the crystal and pulser, not travel-time arithmetic.")
], {
	experimentId: "exp-acoustic-impedance",
	topicFocus: "near_field_spread",
	preset: {
		frequencyMHz: 10,
		velocityMs: 5920
	},
	mistakeLabel: {
		ar: "معايرة سرعة وزمن غير متوافقة مع المادة",
		en: "Mismatched sound velocity & path timing check"
	}
});
lesson("vt", "conventional_ndt", text("الفحص البصري وقراءة الوصلات VT", "Visual testing & weld geometry"), text("تعرف على العينة قبل اختيار الاختبار التالي.", "Understand the component before choosing another test."), text("أساسيات القياس", "Measurement basics"), text("الفحص البصري يعتمد على الضوء والرؤية وخط النظر والتباين. يمكنه كشف عدم الاستقامة والتآكل الظاهر وشكل اللحام، لكنه لا يثبت خلو الحجم الداخلي من العيوب.", "VT relies on lighting, vision, line of sight and contrast. It can reveal misalignment, visible corrosion and weld profile, but cannot establish that the internal volume is defect-free."), text("راجع الرسم وهوية المادة ورقم الوصلة ومرحلة الفحص. نظف السطح، تحقق من الإضاءة وأدوات القياس، ثم سجل الموضع والأبعاد بصور ذات مقياس. افصل وصف الملاحظة عن قرار قبولها طبقاً للكود المحدد.", "Review drawings, material identity, weld ID and inspection stage. Clean the surface, verify lighting and gauges, then record location and dimensions with scaled photographs. Separate the observation from acceptance under the specified code."), text("لا تعتبر كل اختلاف شكلي عيباً مرفوضاً، ولا تطبق حدود كود على مشروع يستخدم كوداً آخر. الوصول المحدود قد يستلزم منظاراً أو طريقة مكملة.", "Not every visible imperfection is rejectable, and limits from one code cannot be transferred to another project. Limited access may require a borescope or complementary method."), text("سجل: وصلة W-12، ملاحظة عند الساعة 3، انخفاض سطحي مقاس، أداة القياس ورقمها، ومرجع بند التقييم بدلاً من عبارة «لحام سيئ».", "Record weld W-12, indication at the 3 o’clock position, measured depression, gauge ID and evaluation clause instead of “bad weld”."), text("ما القيد الفيزيائي الجوهري الذي يحدد نطاق الفحص البصري المباشر (Direct VT) عند تقييم وصلات اللحام؟", "What fundamental physical limitation defines the scope of Direct Visual Testing (VT) on weldments?"), [
	text("لا يطبق على المعادن غير الحديدية مثل الألومنيوم أو الستانلس", "It cannot inspect non-ferromagnetic alloys such as aluminium or stainless steel"),
	text("يكشف فقط الانقطاعات المفتوحة على الأسطح المتاحة ضمن خط النظر ولا يقيّم الحجم الداخلي", "It detects only discontinuities open to accessible line-of-sight surfaces and cannot verify internal volume"),
	text("يتطلب إزالة المعدن بالصقل الميكانيكي بعمق 2 mm قبل كل قراءة", "It requires grinding off 2 mm of weld cap metal prior to every inspection"),
	text("يعتمد على نفاذ الضوء فوق البنفسجي بعمق 5 mm تحت السطح", "It relies on UV light penetrating 5 mm beneath the solid weld face")
], 1, text("الفحص البصري محصور بالأسطح التي يصلها الضوء وخط النظر (مسافة ≤ 600 mm وزاوية ≥ 30° وفق ASME V)، لذا لا يستبعد وجود نقص انصهار أو مسامية مغلقة بالداخل دون فحص حجمي.", "VT is limited to accessible illuminated surfaces within line of sight; hidden subsurface fusion gaps or internal voids require volumetric NDE (UT/RT)."), ["iaea", "asnt"], [
	text("خطأ: الفحص البصري يطبق على كافة المعادن واللدائن والمركبات دون اشتراط المغناطيسية.", "Incorrect: VT works equally on carbon steel, stainless steel, aluminium, and composites."),
	text("صحيح: أي عيب مغلق تحت الغطاء أو في الجذر غير المرئي يظل خارج قدرة VT المباشر.", "Correct: flaws sealed beneath the weld surface or inside inaccessible bores lie beyond direct VT line of sight."),
	text("خطأ: يُمنع إزالة معدن سليم بالصقل بدون موافقة؛ المطلوب إزالة الخبث والأوساخ السطحية فقط.", "Incorrect: grinding sound weld metal removes structural cross section; only slag, scale, and spatter are cleaned."),
	text("خطأ: الأشعة فوق البنفسجية لا تخترق المعادن المصمتة وهي خاصة فقط بإثارة الصبغات الفلورية في PT/MT.", "Incorrect: UV radiation cannot penetrate solid metal; it excites surface fluorescent dyes in PT/MT.")
], {
	experimentId: "exp-vt-optics-lab",
	topicFocus: "optics_distance_angle",
	preset: {
		distanceMm: 850,
		angleDeg: 18,
		lux: 420
	},
	mistakeLabel: {
		ar: "تجاوز مسافة 600mm وزاوية <30° وإضاءة <1000 lux",
		en: "Exceeding 600 mm standoff, <30° angle & <1000 lux"
	}
});
lesson("pt", "conventional_ndt", text("السائل النافذ PT: البلل والخاصية الشعرية", "PT: wetting & capillary action"), text("الكشف عن الانقطاعات المفتوحة على السطح.", "Detect discontinuities open to the surface."), text("الفحص البصري والسلامة الكيميائية", "VT and chemical safety"), text("يدخل السائل النافذ في الفتحات السطحية بالبلل والخاصية الشعرية. بعد إزالة الزائد يسحب المظهر جزءاً من السائل ليكوّن دلالة مرئية أو فلورية. الطريقة لا تكشف عيباً مغلقاً تحت السطح.", "Penetrant enters surface openings through wetting and capillary action. After excess removal, developer draws out penetrant to create a visible or fluorescent indication. A closed subsurface flaw cannot be detected."), text("التسلسل التعليمي: تنظيف وتجفيف، تطبيق النافذ وزمن مكوث حسب الإجراء، إزالة الزائد دون غسل العيب، تجفيف مناسب ثم مظهر وفحص في ظروف إضاءة محددة. سجل عائلة المواد وحرارة السطح والأزمنة والنتائج.", "The teaching sequence is cleaning and drying, penetrant application and procedure-defined dwell, excess removal without flushing the flaw, suitable drying, development and inspection under specified lighting. Record product family, surface temperature, times and results."), text("الأسطح المسامية أو الطلاء أو تلطيخ المعدن قد تخفي الفتحات أو تزيد الخلفية. لا تختلق أزمنة موحدة لجميع المواد والحرارات؛ ارجع للإجراء ونشرة المنتج واحتياطات التهوية.", "Porosity, coatings or smeared metal can mask openings or increase background. Do not assume universal dwell times across products and temperatures; use the procedure, product data and ventilation precautions."), text("شروخ سطحية في ألومنيوم غير مسامي: PT خيار مناسب؛ MT غير مناسب للألومنيوم لأنه غير حديدي مغناطيسي.", "Surface cracks in nonporous aluminium: PT is suitable; MT is unsuitable because aluminium is not ferromagnetic."), text("أي خطأ تشغيلي أثناء خطوة التنظيف والإزالة في اختبار PT يهدد بفقدان دلالة شق سطحي دقيق؟", "Which operational mistake during PT surface preparation or excess removal risks missing a tight surface crack?"), [
	text("التجفيف اللطيف بالهواء الدافئ وفق درجة الحرارة المقررة في الإجراء", "Warm-air drying controlled within procedural limits"),
	text("تنظيف السطح بالتجليخ الميكانيكي العنيف أو رش المذيب مباشرة فوق الشق عند إزالة الزائد", "Aggressive abrasive blasting/grinding that smears metal over cracks, or spraying solvent directly into the crack"),
	text("الانتظار طوال فترة المكوث المحددة (Dwell Time) حسب نشرة الكود", "Allowing the full code-specified penetrant dwell time"),
	text("استخدام مادة إزالة معتمدة ومتوافقة مع عائلة النافذ على قطعة ممسوحة جيداً", "Wiping excess penetrant with a clean lint-free cloth slightly dampened with cleaner")
], 1, text("تشويه المعدن بالتجليخ الثقيل (Metal Smearing) يسد فوهة الشق، كما أن رش المذيب مباشرة على الشق يغسل السائل النافذ من داخله فيختفي العيب.", "Abrasive peening smears metal over crack mouths, while spraying solvent directly onto the part flushes penetrant out of tight flaws."), ["surface"], [
	text("خطأ: التجفيف المحكوم في نطاق الحرارة المعتمدة ضروري قبل تطبيق المطوّر الجاف أو المذيب.", "Incorrect: controlled warm drying within procedural limits prepares the surface for developer."),
	text("صحيح: الصقل العنيف يغلق الفوهة بالمعادن الملطخة، والغسل المباشر بالمذيب يجرف النافذ من الشق.", "Correct: aggressive grinding smears metal shut and direct solvent spraying flushes penetrant out of the opening."),
	text("خطأ: إتمام زمن المكوث ضروري لانتشار النافذ شعرياً إلى أعمق الشق.", "Incorrect: full dwell allows capillary penetration into tight crack tips."),
	text("خطأ: المسح بخرقة خالية من الوبر مرطبة قليلاً بالمزيل هو الإجراء الصحيح لـ Method C.", "Incorrect: wiping with a cleaner-dampened lint-free cloth is standard practice for solvent-removable PT.")
], {
	experimentId: "exp-pt-capillary",
	topicFocus: "process_cycle",
	preset: {
		overWash: true,
		dwellSec: 120
	},
	mistakeLabel: {
		ar: "غسل مفرط يفرغ الشق قبل وضع المطوّر",
		en: "Over-washing flushing penetrant from crack"
	}
});
lesson("mt", "conventional_ndt", text("الجسيمات المغناطيسية MT واتجاه المجال", "MT & magnetic field direction"), text("لماذا تحتاج المغنطة في أكثر من اتجاه؟", "Why use more than one magnetisation direction?"), text("مبادئ المغناطيسية", "Basic magnetism"), text("في المواد الحديدية المغناطيسية يؤدي الانقطاع إلى تسرب الفيض، فتتجمع الجسيمات لتكوين دلالة. حساسية الكشف تعتمد على اتجاه العيب بالنسبة للمجال؛ الانقطاع الأقرب إلى العمودية على المجال عادة أسهل كشفاً.", "In ferromagnetic materials a discontinuity can cause flux leakage, attracting particles into an indication. Sensitivity depends on flaw orientation relative to the field; a discontinuity closer to perpendicular is generally easier to detect."), text("تحقق من صلاحية الجهاز وكفاية المجال واتجاهه وفق الإجراء. افحص باتجاهين مناسبين لتقليل احتمال فقد عيوب موازية للمجال الأول، وراقب الإضاءة وتركيز المعلق وحالة السطح. قد تلزم إزالة مغنطة بعد الفحص.", "Verify equipment performance, field adequacy and direction under the procedure. Inspect in suitable directions to reduce missed flaws parallel to the first field; control lighting, suspension concentration and surface condition. Demagnetisation may be required afterwards."), text("MT لا يصلح لكل المعادن؛ معظم أنواع الستانلس الأوستنيتي والألومنيوم لا تناسبه. الدلالات قرب تغيرات الشكل قد تكون هندسية وليست شروخاً.", "MT is not suitable for all metals; most austenitic stainless steels and aluminium are unsuitable. Indications near geometry changes may be nonrelevant rather than cracks."), text("إذا كان المجال الأول طولياً، أعد الفحص بمجال عرضي مناسب طبقاً للإجراء بدلاً من افتراض أن فحصاً واحداً يكشف جميع الاتجاهات.", "If the initial field is longitudinal, use a suitable transverse field under the procedure rather than assuming one direction detects all flaws."), text("لماذا يفشل فحص MT غالباً في كشف شرخ حاد إذا كان محور الشرخ موازياً تماماً لاتجاه خطوط الفيض المغناطيسي؟", "Why does MT frequently fail to detect a sharp crack when the crack axis lies completely parallel to the magnetic flux lines?"), [
	text("لأن الجسيمات المغناطيسية تذوب عند محاذاة المجال الطولي", "Because magnetic particles dissolve along longitudinal lines"),
	text("لأن الشرخ لا يقطع خطوط الفيض بزاوية كافية فلا يتكون تسرب فيض أو أقطاب جاذبة على السطح", "Because the crack barely interrupts flux lines, producing negligible surface flux leakage and magnetic poles"),
	text("لأن الفولاذ يتحول من فيرومغناطيسي إلى بارامغناطيسي في ذلك الاتجاه", "Because steel switches from ferromagnetic to paramagnetic along that axis"),
	text("لأن شريحة القطب المغناطيسي تمنع الإضاءة فوق البنفسجية من الوصول للشق", "Because the magnetic pole deflects ultraviolet light away from the surface")
], 1, text("يتكون تسرب الفيض بأقصى شدة عند الزاوية 90° (عمودي على المجال)، ويضعف دون حدود التمييز عند الاقتراب من 0° (موازٍ)، ولذلك تُنفَّذ المغنطة في اتجاهين متعامدين.", "Flux leakage peaks at 90° to field lines and drops below detection thresholds near 0° (parallel); hence two roughly orthogonal magnetization passes are required."), ["surface"], [
	text("خطأ: الجسيمات لا تذوب؛ عدم تجمعها سببه انعدام القوة الجاذبة الناتجة عن تسرب الفيض.", "Incorrect: particles do not dissolve; lack of build-up reflects zero flux-leakage gradient."),
	text("صحيح: عند الزاوية ~0° تمر خطوط الفيض بمحاذاة جدار الشرخ دون تسرب للخارج، فتتلاشى الدلالة.", "Correct: at ~0° flux lines flow beside the crack faces without breaking into air, eliminating the leakage field."),
	text("خطأ: قابلية التمغنط لا تنقلب بتغيير اتجاه الساق المغناطيسي في الفولاذ المتجانس.", "Incorrect: carbon steel remains ferromagnetic in all directions; leakage geometry is the cause."),
	text("خطأ: خطوط الفيض لا تحجب الأشعة فوق البنفسجية (UV-A).", "Incorrect: magnetic flux does not absorb or deflect UV-A illumination.")
], {
	experimentId: "exp-mt-flux",
	topicFocus: "flux_angle",
	preset: {
		angleDeg: 5,
		currentMode: "AC"
	},
	mistakeLabel: {
		ar: "مغنطة موازية للشرخ (زاوية ~5°) تؤدي لاختفاء التسرب",
		en: "Field nearly parallel to crack (~5°) suppresses leakage"
	}
});
lesson("ut", "conventional_ndt", text("UT: المعايرة وتفسير A-scan", "UT: calibration & A-scan interpretation"), text("فرّق بين صدى العيب وصدى الشكل الهندسي.", "Distinguish flaw echoes from geometry echoes."), text("درس فيزياء الموجات", "Wave physics lesson"), text("عرض A-scan يربط سعة الإشارة بزمن الرحلة أو المسافة المحولة منه. شدة الصدى تتأثر بالحجم والاتجاه والمسافة والاقتران؛ لذلك ارتفاع الإشارة وحده ليس قياساً مباشراً لحجم العيب.", "An A-scan plots signal amplitude against transit time or derived distance. Echo amplitude depends on size, orientation, distance and coupling; amplitude alone is not a direct flaw-size measurement."), text("اضبط التأخير والسرعة والمدى والحساسية باستخدام مرجع مناسب. تحقق من نقطة خروج وزاوية المسبار عند الفحص الزاوي، ثم افحص التغطية من اتجاهات مناسبة وسجل مسار الصوت والموضع واستجابة المرجع.", "Set delay, velocity, range and sensitivity using a suitable reference. For angle-beam testing verify probe index and angle, examine coverage from appropriate directions and record sound path, position and reference response."), text("DAC وTCG وسائل لتعويض تغير الاستجابة مع المسافة ضمن إعداد محدد وليسا معيار قبول مستقلين. التمييز بين صدى الجذر والشرخ يحتاج معرفة الرسم وحركة الإشارة ومسحاً تكميلياً.", "DAC and TCG compensate distance-dependent response within a defined setup; neither is an independent acceptance standard. Distinguishing root geometry from a crack requires drawings, echo movement and complementary scanning."), text("مسار صوت 50 mm بزاوية 60° من العمود: العمق النظري في الرجل الأولى = 50 cos60° = 25 mm، والمسافة السطحية ≈ 43.3 mm.", "A 50 mm sound path at 60° from the normal gives a first-leg depth of 50 cos60° = 25 mm and surface projection about 43.3 mm."), text("أعطى شرخ مستوٍ مائل بزاوية غير مواتية للحزمة صدى بارتفاع 30% فقط من الشاشة، بينما أعطى ثقب مسطح القاع صغير صدى بارتفاع 90%. ما الاستنتاج العلمي السليم؟", "A large planar crack oriented obliquely produces only 30% screen height (FSH), whereas a small flat-bottom reflector hits 90% FSH. What conclusion is valid?"), [
	text("العاكس ذو صدى 90% أكبر حجماً قطعاً لأن ارتفاع الصدى يتناسب طردياً ومطلقاً مع المساحة", "The 90% FSH reflector is strictly larger because amplitude always equals area"),
	text("ارتفاع الصدى وحده لا يقيس الحجم الفعلي؛ فالصدى يتأثر بتوجيه العيب وانعكاسه والمسافة والاقتران", "Echo amplitude alone does not prove true flaw size; orientation, reflectivity, distance, and coupling govern amplitude"),
	text("الشرخ المائل غير موجود فعلياً ما دام دون 50% من الشاشة", "The oblique crack can be ignored as non-relevant whenever below 50% FSH"),
	text("يجب زيادة تردد المسبار ثلاث مرات حتى تتساوى سعة الشرخ المائل بالصدى الخلفي", "Tripling probe frequency guarantees specular amplitude from any tilt angle")
], 1, text("يعكس العيب المائل الطاقة بعيداً عن المسبار المرسل المستقبِل مثل مرآة مائلة، لذا لا يُحكم على الحجم بالسعة وحدها بل بأساليب تقاطع الحزم و6 dB drop أو الحيود (TOFD).", "An off-angle planar crack reflects energy specularly away from a single pulse-echo probe; sizing requires multi-angle scanning, 6 dB drop, or tip diffraction."), ["iaea"], [
	text("خطأ: قد يعكس عيب صغير عمودي على الحزمة صدى أعلى بكثير من شرخ مائل خطير.", "Incorrect: a small perpendicular reflector easily out-reflects a large, adversely tilted planar crack."),
	text("صحيح: زاوية الورود، خشونة وجه العيب، المسار، وتماسك الاقتران كلها تغير السعة بشدة.", "Correct: beam incidence angle, flaw surface roughness, path length, and coupling quality all strongly modulate amplitude."),
	text("خطأ: الشروخ المستوية ذات السعة المنخفضة قد تمثل أخطر العيوب الإنشائية وتستوجب الفحص من زاوية أخرى.", "Incorrect: low-amplitude specular cracks are critical structural hazards requiring complementary angles."),
	text("خطأ: التردد الأعلى يضيق تشتت الحزمة وقد يفاقم انخفاض الصدى من عيب مائل!", "Incorrect: higher frequency narrows beam spread and can make off-angle specular drop-off even sharper.")
], {
	experimentId: "exp-ut-dac-sweep",
	topicFocus: "dac",
	preset: {
		angleDeg: 60,
		attenDb: .25
	},
	mistakeLabel: {
		ar: "مقارنة السعة في العمق دون تعويض المسافة بـ DAC",
		en: "Evaluating deep echoes without DAC compensation"
	}
});
lesson("rt", "conventional_ndt", text("RT: تكوين الصورة وجودتها", "RT: image formation & quality"), text("التوهين والتباين وIQI دون تشغيل مصدر إشعاعي.", "Attenuation, contrast and IQIs without operating a radiation source."), text("أساسيات الفيزياء والسلامة الإشعاعية", "Basic physics and radiation safety"), text("التصوير الإشعاعي يسجل اختلاف توهين الأشعة خلال المادة على فيلم أو كاشف رقمي. التوهين يتغير مع الطاقة والكثافة والسمك. الصورة إسقاط ثنائي الأبعاد لحجم ثلاثي الأبعاد؛ تراكب الأشكال واتجاه الشروخ يؤثران في الكشف.", "Radiography records differences in radiation attenuation on film or a digital detector. Attenuation depends on energy, density and thickness. The image is a two-dimensional projection of a three-dimensional volume; superposition and crack orientation affect detection."), text("راجع تعريف الصورة والتغطية وجودة الصورة وظهور IQI وفق التقنية والإجراء المعتمد قبل تقييم الدلالات. تحقق من التباين وعدم الحدة وآثار المعالجة. افصل صلاحية الصورة عن قبول اللحام.", "Check image identification, coverage, image quality and IQI visibility against the approved technique and procedure before evaluating indications. Assess contrast, unsharpness and processing artefacts. Image validity and weld acceptance are separate decisions."), text("ظهور IQI لا يضمن كشف كل شرخ، والصورة الداكنة ليست دليلاً كافياً على الجودة. هذا شرح نظري فقط؛ تشغيل المصادر أو تحديد مناطق العزل عمل لمختصين مرخصين.", "A visible IQI does not guarantee detection of every crack, and a dark image alone does not prove quality. This is theory only; source operation and controlled-area design require authorised specialists."), text("دلالة داكنة مستديرة قد تتفق مع مسامية، لكن يلزم استبعاد أثر الفيلم والتحقق من الموقع والشكل قبل التصنيف والتقييم.", "A rounded dark indication may be consistent with porosity, but film artefacts must be excluded and location and shape checked before classification and evaluation."), text("ماذا يثبت ظهور السلك المحدد في مؤشر جودة الصورة (IQI) على فيلم التصوير الإشعاعي؟", "What does seeing the designated essential wire of an Image Quality Indicator (IQI) on a radiograph establish?"), [
	text("أن الوصلة خالية تماماً من أي شرخ مائل بنسبة 100%", "That the weld is 100% free of misaligned planar cracks"),
	text("أن تقنية التصوير حققت مستوى التباين والتفصيل الهندسي المحدد بالكود لصلاحية الفيلم", "That the radiographic technique achieved the required contrast and definition sensitivity specified by the code"),
	text("أن الجرعة الشخصية لمشغل الإشعاع بقيت تحت الحد السنوي", "That the radiographer’s personal dosimeter stayed below annual exposure limits"),
	text("تقدير السماكة المتبقية للتآكل بدقة ±0.1 mm دون معايرة", "Direct wall thickness measurement to ±0.1 mm without step calibration")
], 1, text("مؤشر IQI يقيس حساسية جودة الصورة الإشعاعية (التباين والحدة)، ولا يضمن كشف شرخ متعامد مع الحزمة الإشعاعية أو يحل محل مقاييس الجرعة.", "An IQI verifies radiographic sensitivity (contrast & spatial definition); it neither guarantees catching badly oriented planar cracks nor measures dose."), ["iaea", "safety"], [
	text("خطأ: الشق العمودي على الحزمة الإشعاعية (ضيق عرضياً) قد يغيب عن الصورة رغم وضوح سلك IQI.", "Incorrect: a tight crack perpendicular to the X-ray beam may remain invisible even when the essential wire is clear."),
	text("صحيح: يثبت IQI استيفاء جودة الصورة لمعيار الإجراء (مثل التباين وعدم التضبب الهندسي Ug) قبل تقييم العيوب.", "Correct: IQI visibility confirms radiographic contrast and geometric definition meet code sensitivity requirements before flaw reading."),
	text("خطأ: قياس الجرعة يتم عبر التيرمولومينسنت (TLD) أو شارة الفيلم والجرعات التراكمية للمفتش، وليس IQI.", "Incorrect: personnel radiation dose is tracked via TLD/OSL badges and pocket dosimeters, never IQIs."),
	text("خطأ: IQI مؤشر مقارنة تباين ولا يقيس سماكة الجدار المطلقة دون شريط سُلّمي معاير.", "Incorrect: IQI checks contrast/definition sensitivity rather than absolute thickness gauging.")
], {
	experimentId: "exp-rt-shielding-lab",
	topicFocus: "film_density",
	preset: {
		kvOrEnergy: 300,
		steelMm: 18
	},
	mistakeLabel: {
		ar: "تجاوز الجهد (kV) يضعف التباين ويخفي السلك الأساسي لـ IQI",
		en: "Excess kV energy flattens radiographic contrast & hides IQI wire"
	}
});
lesson("et", "ndt_advanced", text("ET: الحث الكهرومغناطيسي والتيارات الدوامية", "ET: electromagnetic induction & eddy currents"), text("اختبار المواد الموصلة ومفهوم عمق الاختراق.", "Conductive-material testing and penetration depth."), text("مبادئ الكهرباء والمغناطيسية", "Basic electricity and magnetism"), text("ملف بتيار متردد يولد مجالاً يثير تيارات دوامية في مادة موصلة. العيوب وتغيرات التوصيلية والنفاذية والمسافة بين الملف والسطح تغير ممانعة الملف. يتركز التيار قرب السطح بسبب التأثير الجلدي.", "An alternating-current coil induces eddy currents in a conductive material. Flaws, conductivity, permeability and coil-to-surface spacing change coil impedance. Skin effect concentrates current near the surface."), text("اختر المسبار والتردد والمرجع لنوع المادة والعيب المستهدف، واضبط الرفع lift-off والاستجابة المرجعية. التردد الأعلى يقلل عمق الاختراق القياسي غالباً؛ مزج الترددات قد يساعد على فصل المتغيرات في تطبيقات الأنابيب.", "Select probe, frequency and reference for the material and target flaw. Balance lift-off and reference response. Higher frequency generally reduces standard penetration depth; frequency mixing can help separate variables in tube applications."), text("تغير الإشارة لا يعني دائماً شرخاً؛ قد ينشأ من رفع المسبار أو اختلاف المعالجة الحرارية أو النفاذية. لا يصلح ET التقليدي للمواد غير الموصلة.", "A changed signal is not necessarily a crack; lift-off, heat treatment or permeability may be responsible. Conventional ET is unsuitable for nonconductors."), text("عند زيادة التردد أربعة أمثال مع ثبات التوصيلية والنفاذية، ينخفض عمق الاختراق القياسي إلى النصف لأن δ يتناسب عكسياً مع الجذر التربيعي للتردد.", "Quadrupling frequency at constant conductivity and permeability halves standard penetration depth because δ varies inversely with the square root of frequency."), text("ما أثر مضاعفة تردد التيار المتردد في مسبار ET (أربع مرات، أي 4× f) مع بقاء المعدن ثابتاً؟", "What happens to standard eddy-current penetration depth (δ) when probe frequency quadruples (4×) on the same alloy?"), [
	text("ينخفض عمق الاختراق القياسي δ إلى النصف مع زيادة الحساسية للعيوب السطحية الضحلة", "Standard penetration depth halves while sensitivity to shallow surface flaws increases"),
	text("يتضاعف عمق الاختراق أربع مرات ليدخل حتى 25 mm في الفولاذ", "Penetration depth quadruples deep into thick steel sections"),
	text("تختفي إشارة رفع المسبار (Lift-off) كلياً من مستوى الممانعة", "Probe lift-off disappears completely from the impedance plane"),
	text("تنعكس توصيلية المادة الموصلة لتصبح عازلة كهربائياً", "Electrical conductivity inverts, turning the metal into an insulator")
], 0, text("بحسب معادلة عمق الاختراق الجلدي δ = 1 / sqrt(π · f · μ · σ)، زيادة f أربع مرات تخفض δ إلى النصف (1/√4 = 1/2) وترفع التركيز قرب السطح.", "From skin depth δ = 1/√(πfμσ), 4× frequency shrinks δ by 1/√4 = 1/2, concentrating sensitivity right at the surface."), ["iaea", "asnt"], [
	text("صحيح: يتركز الفيض والدوامة قرب السطح عند الترددات العالية مما ينصف δ ويرفع التمييز السطحي.", "Correct: skin effect compresses eddy currents closer to the surface, halving δ and boosting shallow-crack resolution."),
	text("خطأ: التردد الأعلى يقلص العمق، بينما نحتاج ترددات منخفضة جداً لاختراق جدران أسمك.", "Incorrect: higher frequencies penetrate less deeply; low frequencies are used for deeper/subsurface inspection."),
	text("خطأ: حساسية رفع المسبار (Lift-off) تشتد غالباً عند الترددات العالية وتحتاج ضبط زاوية الطور.", "Incorrect: lift-off separation must still be phase-rotated cleanly on the impedance plane."),
	text("خطأ: الخواص الكهربائية للمعدن (σ) لا تنقلب عازلة بتغيير تردد المسبار.", "Incorrect: bulk alloy conductivity does not turn insulating with probe frequency.")
], {
	experimentId: "exp-et-skin-impedance",
	topicFocus: "skin_depth",
	preset: {
		freqKHz: 450,
		targetDepthMm: 1.8
	},
	mistakeLabel: {
		ar: "تردد مفرط يمنع وصول التيار لعمق العيب المستهدف",
		en: "Excess frequency fails to penetrate to subsurface flaw depth"
	}
});
lesson("paut", "ndt_advanced", text("PAUT: التأخيرات وقوانين التركيز", "PAUT: delays & focal laws"), text("من عناصر المصفوفة إلى خطة تغطية اللحام.", "From array elements to a weld coverage plan."), text("UT والمعايرة والانكسار", "UT, calibration and refraction"), text("تُثار عناصر المصفوفة بتأخيرات محسوبة لتوجيه الحزمة وتركيزها. المسح القطاعي يجمع زوايا متعددة؛ والمسح الخطي يحرك الفتحة الفعالة إلكترونياً. الصورة الملونة تمثيل لبيانات صوتية وليست صورة فوتوغرافية للعيب.", "Calculated delays steer and focus the array beam. Sectorial scanning collects multiple angles; linear scanning moves the active aperture electronically. The colour display represents acoustic data, not a photograph of the flaw."), text("ابدأ بالرسم والسمك وشطفة اللحام والعيوب المستهدفة، ثم صمم خطة المسح وحدد المسبار والإسفين والفتحة والزوايا والتغطية. تحقق من العناصر وتأخير الإسفين والحساسية وموضع المشفر واحتفظ بالبيانات الخام.", "Start with drawings, thickness, bevel and target flaws, then design the scan plan and select probe, wedge, aperture, angles and coverage. Verify elements, wedge delay, sensitivity and encoder position; preserve raw data."), text("المناطق غير المغطاة وضعف الاقتران وظلال الهندسة قد تنتج ثقة زائفة. تعدد الزوايا لا يضمن اكتشاف كل اتجاه أو إزالة كل منطقة ميتة.", "Uncovered regions, poor coupling and geometry shadows can create false confidence. Multiple angles do not guarantee every orientation is detected or eliminate all dead zones."), text("في وصلة على شكل V، ارسم مسارات الحزم نحو وجهي الشطفة والجذر وتحقق بعاكسات مرجعية ممثلة؛ لا تعتمد على منظر S-scan الجميل وحده.", "For a V-groove weld, plot beam paths to both bevel faces and the root and verify representative reflectors; an attractive S-scan alone is insufficient."), text("عند فحص لحام بسماكة 25 mm بـ PAUT، ما أثر وضع الإسفين (Index Offset) بعيداً جداً عن خط مركز اللحام دون مراجعة خطة المسح؟", "In PAUT on a 25 mm weld, what risk occurs if probe Index Offset is placed far back without verifying the scan plan?"), [
	text("تحول جميع العناصر النشطة تلقائياً إلى وضع TOFD التكميلي", "Automatic conversion of all active elements into TOFD diffraction"),
	text("خروج حزم الرجل الأولى عن وجه الشطفة العلوي أو الغطاء وترك منطقة غير مغطاة", "First-leg beams overshoot the upper bevel or weld cap, leaving blind coverage gaps"),
	text("اختفاء الحاجة إلى معايرة تأخير الإسفين والسرعة", "Elimination of wedge-delay and velocity calibration steps"),
	text("ارتفاع تردد المشفر الخطي لتسجيل البيانات بدون سائل اقتران", "Higher encoder resolution allowing dry scanning without couplant")
], 1, text("إزاحة المسبار تحدد موضع تقاطع الحزم الزاوية (مثل 40°–70°) مع وجهي الشطفة والجذر؛ أي خطأ في الإزاحة يخرج الحزمة خارج منطقة اللحام المستهدفة.", "Index offset positions where the 40°–70° beam fan intersects root and bevel faces; wrong offset creates unexamined blind zones."), ["paut", "iaea"], [
	text("خطأ: مسبار PAUT يظل يعمل بنبض-صدى حسب قوانين التأخير ما لم يُضبط بنظام إرسال-استقبال منفصل.", "Incorrect: PAUT keeps pulse-echo focal laws unless reconfigured as pitch-catch TOFD."),
	text("صحيح: يختل تقاطع الحزم مع الشطفة أو الجذر وتنشأ ثغرات تغطية غير ممسوحة.", "Correct: beam paths fail to sweep the target bevel/root volume, creating missed detection zones."),
	text("خطأ: يجب دائماً معايرة تأخير الإسفين (Wedge Delay) وتساوي الحساسية TCG/ACG قبل الفحص.", "Incorrect: wedge delay and TCG calibration remain strictly mandatory."),
	text("خطأ: سائل الاقتران الكافي ومراقبة المشفر ضروريان لضمان جودة بيانات S-Scan.", "Incorrect: continuous couplant and calibrated encoder tracking remain mandatory.")
], {
	experimentId: "exp-paut-beam-steering",
	topicFocus: "s_scan_coverage",
	preset: {
		steeringAngle: 68,
		focalDepthMm: 10
	},
	mistakeLabel: {
		ar: "إزاحة وبؤرة غير متوافقتين مع شطفة اللحام",
		en: "Mismatched sweep angle and focal depth missing weld bevel"
	}
});
lesson("tofd", "ndt_advanced", text("TOFD: الحيود والمناطق القريبة من السطح", "TOFD: diffraction & near-surface zones"), text("تقدير ارتفاع العيب من أزمنة إشارات أطرافه.", "Estimate flaw height from tip-signal arrival times."), text("الموجات وUT وهندسة المثلثات", "Waves, UT and trigonometry"), text("يرسل مسبار وتستقبل وحدة مقابلة الإشارات المحيدة من أطراف العيب. تُستخدم أزمنة الوصول وهندسة المسابير لتقدير العمق والارتفاع بدلاً من الاعتماد أساساً على سعة الصدى.", "A transmitter and an opposing receiver collect signals diffracted from flaw tips. Arrival times and probe geometry estimate depth and height rather than relying primarily on echo amplitude."), text("حدد فصل المسابير والتغطية والمرجع وسرعة الصوت. تعرف على الموجة الجانبية وصدى الجدار الخلفي، ثم ابحث عن إشارات الأطراف مع مراعاة جودة الاقتران والتحقق من التوقيت والمشفر.", "Define probe separation, coverage, reference and velocity. Identify the lateral wave and backwall signal, then interpret tip signals while checking coupling, timing and encoder performance."), text("تداخل الإشارات قرب السطح أو الجدار الخلفي يحد الكشف في بعض المناطق. قد تحتاج PAUT أو فحصاً سطحياً مكملاً؛ TOFD ليس بديلاً تلقائياً لكل متطلبات الفحص.", "Signal overlap near the surface or backwall limits detection in some regions. PAUT or surface testing may be needed; TOFD is not automatically a replacement for all inspection requirements."), text("إذا ظهر طرف علوي عند عمق 12 mm وسفلي عند 17 mm، فالارتفاع المقدر 5 mm، بشرط صحة تحديد الإشارات والمعايرة.", "If the upper tip is at 12 mm and the lower at 17 mm, estimated height is 5 mm, provided signal identification and calibration are valid."), text("في فحص TOFD، كيف تعالج المنطقة الميتة القريبة من السطح (Lateral Wave Dead Zone) والمنطقة الميتة عند الجدار الخلفي؟", "In TOFD inspection, how should the near-surface lateral wave dead zone and backwall dead zone be addressed?"), [
	text("اعتبار أول 5 mm وأسفل 3 mm خاليين من العيوب افتراضياً في التقرير", "Assume the top 5 mm and bottom 3 mm are defect-free by default"),
	text("تغطية المنطقتين بفحص مكمل موثق مثل PAUT عالي الزاوية وفحص سطحي MT/PT", "Cover both dead zones using a documented complementary technique such as PAUT and surface MT/PT"),
	text("زيادة تباعد المسبارين (PCS) لأربعة أضعاف لضغط الإشارات في البداية", "Quadruple probe center separation (PCS) to compress signals toward t=0"),
	text("إلغاء إشارة الموجة الجانبية من الشاشة بحذف الكابل المستقبل", "Disconnect the receiver cable to erase the lateral wave ring-down")
], 1, text("الموجة الجانبية وصدى الجدار الخلفي يخفيان الإشارات الضحلة والعميقة جداً خلال عرض النبضة؛ لذا يشترط ASME V و ISO 10863 تغطية المنطقتين الميتتين بتقنية مكملة.", "Pulse ring-down from the lateral wave and backwall hides shallow and root tips; ASME V and ISO 10863 require complementary PAUT/MT/PT coverage."), ["tofd"], [
	text("خطأ: المناطق الميتة مناطق عمى مؤقتة وليست مناطق سلامة؛ الشروخ تحت الغطاء قد تمر دون كشف.", "Incorrect: dead zones are blind zones, not flaw-free zones; shallow crown cracks can go undetected."),
	text("صحيح: يجمع الفحص الصناعي بين TOFD للكتلة الداخلية وPAUT + MT/PT لتغطية المناطق الميتة.", "Correct: best practice combines TOFD sizing with PAUT and surface MT/PT over the crown and root dead zones."),
	text("خطأ: إبعاد المسبارين كثيراً قد يوسع المنطقة الميتة تحت الموجة الجانبية ويضعف إشارات الحيود.", "Incorrect: excessive PCS widens the near-surface dead zone and attenuates diffracted energy."),
	text("خطأ: إشارة الموجة الجانبية مرجع توقيت أساسي لمعايرة السطح في TOFD.", "Incorrect: the lateral wave is the indispensable t=0 top-surface reference signal.")
], {
	experimentId: "exp-tofd-diffraction-lab",
	topicFocus: "tofd_deadzone",
	preset: {
		flawDepthMm: 2.5,
		probeFreqMHz: 5
	},
	mistakeLabel: {
		ar: "عيب ضحل داخل المنطقة الميتة للموجة الجانبية عند تردد 5 MHz",
		en: "Shallow flaw hidden inside 5 MHz lateral wave dead zone"
	}
});
lesson("materials", "pwht_metallurgy", text("علم المعادن والبنية المجهرية", "Metallurgy & microstructure"), text("اربط التبريد والصلادة والمتانة بقابلية اللحام.", "Connect cooling, hardness and toughness with weldability."), text("مبادئ المواد والحرارة", "Basic materials and heat"), text("خواص الفولاذ تعتمد على التركيب الكيميائي والبنية المجهرية وتاريخ التصنيع. قد ينتج التبريد السريع بنى أكثر صلادة في أنواع قابلة للتصلد. منطقة HAZ تتغير حرارياً دون أن تنصهر بالكامل، وتختلف خواصها عن معدن الأساس واللحام.", "Steel properties depend on chemistry, microstructure and manufacturing history. Rapid cooling can produce harder structures in hardenable steels. The HAZ is thermally altered without fully melting and can differ from both weld and parent metal."), text("راجع شهادة المادة وربطها بالقطعة، ثم قيم متطلبات التسخين المسبق وحرارة ما بين الطبقات والمعالجة وفق WPS والكود. اختبارات الصلادة وPMI والمجهر تكمل بعضها؛ ولا يعطي أي منها بمفرده تعريفاً كاملاً للخواص.", "Trace the material certificate to the component, then assess preheat, interpass and treatment requirements under the WPS and code. Hardness, PMI and microscopy complement each other; none alone fully characterises properties."), text("الصلادة ليست المتانة. كما أن تحويلات الصلادة تقريبية وتعتمد على المادة والطريقة؛ لا تستنتج مقاومة كسر مؤكدة من قراءة واحدة.", "Hardness is not toughness. Hardness conversions are approximate and material- and method-dependent; a single reading cannot establish fracture resistance."), text("منطقتان لهما تركيب كيميائي متقارب قد تختلف صلادتهما بسبب اختلاف تاريخ التبريد؛ راجع التاريخ الحراري قبل استنتاج خطأ في هوية المادة.", "Two regions of similar chemistry may have different hardness due to cooling history; examine thermal history before assuming material misidentification."), text("ما السبب الميتالورجي وراء ارتفاع صلادة وهشاشة منطقة التأثر الحراري (HAZ) مقارنة بمعدن الأساس عند التبريد السريع لفولاذ عالي المكافئ الكربوني؟", "What metallurgical mechanism explains elevated HAZ hardness and brittleness when a high Carbon-Equivalent steel cools rapidly?"), [
	text("ذوبان معدن الأساس كلياً وتبخر عنصر الحديد", "Total remelting of base metal and evaporation of iron"),
	text("احتباس ذرات الكربون وتحول الأوستينيت إلى طور المارتنسيت الصلد عالي الإجهاد", "Carbon entrapment transforming austenite into hard, strained untempered martensite"),
	text("انتشار النيتروجين الجوي لتحويل الفولاذ إلى ألومنيوم متبلور", "Atmospheric nitrogen converting steel into crystalline aluminium"),
	text("زيادة المتانة الانصدامية تلقائياً مع انخفاض زمن التبريد t8/5", "Automatic rise in Charpy impact toughness as cooling time t8/5 decreases")
], 1, text("التبريد السريع (انخفاض t8/5) يمنع انتشار الكربون لتكوين الفريت والبيرلايت اللينين، فيتحول الأوستينيت قصرياً إلى مارتنسيت صلد وقابل للتشقق الهيدروجيني.", "Fast cooling limits carbon diffusion needed for soft ferrite/pearlite, shearing austenite into brittle untempered martensite vulnerable to hydrogen cracking."), ["welding", "hydrogen"], [
	text("خطأ: منطقة HAZ لا تنصهر بالكامل (بعكس حوض الانصهار)، وإنما تتعرض لدورة تسخين وتبريد فائقة.", "Incorrect: the HAZ stays solid below the melting line while undergoing extreme thermal cycles."),
	text("صحيح: تشكل المارتنسيت غير المطبّع يرفع الصلادة (HV/HRC) ويخفض المتانة الانصدامية بشدة.", "Correct: untempered martensite spikes hardness and severely lowers fracture toughness."),
	text("خطأ: التغير هو تحول طوري في شبكة الحديد-كربون وليس تحولاً لعنصر آخر.", "Incorrect: this is a solid-state Fe-C crystal lattice shift, not transmutation."),
	text("خطأ: التبريد السريع المفرط (t8/5 قصير جداً) يرفع الهشاشة ولا يزيد المتانة في الفولاذ القابل للتصلد.", "Incorrect: excessively fast cooling raises hardness and crack risk rather than toughness.")
], {
	experimentId: "exp-materials-phase-lab",
	topicFocus: "fe_c_phase",
	preset: {
		carbonPct: .45,
		tempC: 850,
		coolingFast: true
	},
	mistakeLabel: {
		ar: "تبريد سريع لفولاذ %0.45C يشكّل مارتنسيت عالي الصلادة في HAZ",
		en: "Rapid quench of 0.45% C steel producing brittle HAZ martensite"
	}
});
lesson("wps", "welding_inspection", text("WPS وPQR وتأهيل اللحّام", "WPS, PQR & welder qualification"), text("ثلاث وثائق مختلفة لا تحل إحداها محل الأخرى.", "Three distinct records with different purposes."), text("عمليات اللحام وعلم المعادن", "Welding processes and metallurgy"), text("WPS تعليمات الإنتاج ضمن نطاق محدد. PQR يسجل ظروف اختبار تأهيل الإجراء ونتائجه. تأهيل اللحّام يثبت القدرة على تنفيذ لحامات ضمن نطاق التأهيل المعتمد؛ لا يثبت وحده صلاحية كل إجراء.", "The WPS gives production instructions within a defined range. The PQR records procedure-qualification test variables and results. Welder qualification demonstrates performance within its qualified range, not the validity of every procedure."), text("قبل اللحام تحقق من توافق العملية والمادة والسمك والوضعية ومعدن الحشو ومتطلبات الحرارة مع الوثائق المطبقة. أثناء التنفيذ راقب المتغيرات المحددة وسجل أي خروج، ثم اتبع ITP للفحوص التالية.", "Before welding check process, material, thickness, position, filler and thermal requirements against applicable documents. Monitor specified variables during production, record deviations and follow the ITP for subsequent inspections."), text("نطاقات التأهيل تختلف حسب كود المشروع والإصدار. لا تستخدم جدولاً عاماً بديلاً عن مراجعة المتغيرات الأساسية والإضافية ومتطلبات الخدمة.", "Qualification ranges differ by project code and edition. Generic tables cannot replace review of essential, supplementary and service-specific requirements."), text("وجود لحّام مؤهل لا يبرر استخدام WPS غير مناسب لمجموعة المادة أو العملية المطلوبة؛ يلزم التحقق من كلا النطاقين.", "A qualified welder does not justify an unsuitable WPS for the material group or process; both ranges must be checked."), text("إذا تقرر في الموقع تغيير مجموعة المعدن الأساسي من P-No. 1 إلى سبيكة P-No. 5A (Cr-Mo) دون أي تغيير في مهارة اللحّام، ما الإجراء التنظيمي الصحيح وفق ASME IX؟", "If a field job switches base metal from P-No. 1 carbon steel to P-No. 5A Cr-Mo alloy, what does ASME Sec IX require?"), [
	text("الاستمرار بنفس WPS بشرط استخدام لحّام مؤهل على وضع 6G", "Proceed on the existing WPS provided the welder holds a 6G WPQ"),
	text("إجراء تأهيل إجراء جديد (PQR) وإصدار WPS مغطى لهذا المتغير الأساسي", "Perform a new Procedure Qualification Record (PQR) and issue a qualified WPS covering P-No. 5A"),
	text("تعديل نطاق الفولت كتابياً على نسخة WPS بالورشة فقط", "Manually annotate a revised voltage note on the shop WPS copy"),
	text("إعفاء الوصلة من التفتيش الإشعاعي بدلاً من تحديث الوثائق", "Waive radiographic testing instead of requalifying the procedure")
], 1, text("تغيير P-Number للمعدن الأساسي متغير أساسي (Essential Variable) في ASME Sec IX يستلزم إعادة تأهيل الإجراء باختبار PQR ميكانيكي جديد قبل الإنتاج.", "Base-metal P-Number is an Essential Variable under ASME Sec IX; switching to P-No. 5A mandates a new mechanical PQR qualification and WPS."), ["iaea", "welding"], [
	text("خطأ: تأهيل اللحّام (WPQ) يثبت مهارته اليدوية لكنه لا يحل محل تأهيل الإجراء الميتالورجي (PQR).", "Incorrect: a welder’s WPQ verifies manual skill, never metallurgical procedure suitability."),
	text("صحيح: تغيير رقم المجموعة المعدنية P-No. متغير أساسي حتمي لإجراء PQR جديد واختبارات شد وانحناء.", "Correct: P-Number change is an Essential Variable triggering fresh PQR mechanical testing and revised WPS issuance."),
	text("خطأ: لا يجوز تعديل متغيرات أساسية في WPS دون إثباتها في سجل PQR داعم.", "Incorrect: Essential Variables cannot be edited on a WPS without supporting PQR test evidence."),
	text("خطأ: الفحص غير الإتلافي يراقب العيوب ولا يثبت الخواص الميكانيكية (الشد والصدم) التي يثبتها PQR.", "Incorrect: NDE cannot substitute for PQR destructive tensile, bend, and toughness tests.")
], {
	experimentId: "exp-welding-heat-wps",
	topicFocus: "wps_pqr_vars",
	preset: {
		voltage: 26,
		current: 185
	},
	mistakeLabel: {
		ar: "الخروج عن متغير أساسي مسجل في WPS/PQR",
		en: "Breaching WPS/PQR Essential Variable limits"
	}
});
lesson("heat", "welding_inspection", text("طاقة القوس ومدخل الحرارة", "Arc energy & heat input"), text("مثال حسابي بوحدات صحيحة وحدود واضحة.", "A worked example with correct units and clear limits."), text("الجبر والكهرباء الأساسية", "Basic algebra and electricity"), text("طاقة القوس لكل وحدة طول عند سرعة بوحدة mm/min تساوي V × I × 60 / (1000 × s) بوحدة kJ/mm. بعض المراجع تعرف مدخل الحرارة بضرب طاقة القوس في كفاءة العملية η؛ يجب معرفة تعريف الكود قبل المقارنة.", "With travel speed in mm/min, arc energy per unit length is V × I × 60 / (1000 × s) in kJ/mm. Some references define heat input by multiplying arc energy by process efficiency η; establish the code definition before comparing values."), text("قِس الجهد والتيار وسرعة الحركة بطريقة مناسبة، وراجع حدود WPS. في العمليات النبضية قد لا يكفي حاصل ضرب متوسط الجهد في متوسط التيار لتقدير القدرة الفعلية.", "Measure voltage, current and travel speed appropriately and check WPS limits. For pulsed processes, multiplying average voltage by average current may not adequately estimate actual power."), text("الزيادة ليست أفضل دائماً؛ قد تؤثر الطاقة على البنية والمتانة والتشوه. لا تخلط mm/s مع mm/min أو تستخدم كفاءة افتراضية بوصفها قيمة معتمدة.", "Higher is not always better: energy affects microstructure, toughness and distortion. Do not confuse mm/s with mm/min or treat an assumed efficiency as an approved value."), text("24 V، 140 A، 180 mm/min تعطي طاقة قوس 1.12 kJ/mm. عند افتراض η = 0.8 يصبح مدخل الحرارة 0.896 kJ/mm؛ الافتراض للتعليم وليس لإقرار إجراء.", "24 V, 140 A and 180 mm/min give arc energy of 1.12 kJ/mm. Assuming η = 0.8 gives 0.896 kJ/mm heat input; this assumption is educational, not procedure approval."), text("في لحام سبيكة حساسة للتضخم الحبيبي، هبطت سرعة يد اللحّام إلى النصف فجأة مع بقاء الجهد والتيار ثابتين. ما الأثر الفوري على الدخل الحراري (kJ/mm)؟", "When a welder’s travel speed suddenly halves while voltage and amperage stay fixed, what happens to heat input (kJ/mm)?"), [
	text("ينخفض الدخل الحراري إلى النصف ويصبح التبريد أسرع", "Heat input halves and the weld cools more rapidly"),
	text("يتضاعف الدخل الحراري مرتين مما قد يخشن الحبيبات ويُضعف متانة الصدم في HAZ", "Heat input doubles, risking coarse HAZ grains and degraded notch toughness"),
	text("لا يتغير الدخل الحراري لأن الجهد والتيار ثابتان", "Heat input stays identical since V and I did not change"),
	text("ينخفض الجهد الكهربائي للقوس تلقائياً لتعويض السرعة", "Arc voltage automatically drops in proportion to keep heat input constant")
], 1, text("تقع سرعة السير (S) في مقام معادلة طاقة القوس (V × I × 60 / 1000 × S)، لذا فإن تقليل السرعة إلى النصف يضاعف الدخل الحراري ويوسع HAZ.", "Travel speed sits in the denominator of (V × I × 60)/(1000 × S); halving speed doubles heat input and risks violating toughness caps."), ["welding", "hydrogen"], [
	text("خطأ: تقليل السرعة يعني بقاء القوس مدة أطول فوق كل مليمتر مما يضاعف الحرارة المُدخلة لا ينصفها.", "Incorrect: slower motion leaves the arc over each millimeter longer, doubling rather than halving heat per mm."),
	text("صحيح: S في المقام، فمضاعفة زمن البقاء تضاعف kJ/mm وتهدد حدود WPS الصدمية.", "Correct: with S in the denominator, halving travel speed doubles heat input and threatens Charpy toughness."),
	text("خطأ: الدخل الحراري لكل وحدة طول دالة مباشرة في سرعة الحركة إلى جانب V وI.", "Incorrect: energy per unit weld length depends inversely on travel speed as well as V and I."),
	text("خطأ: مصدر القدرة لا يعوّض تغير سرعة اليد تلقائياً بهذا الشكل.", "Incorrect: welding power supplies do not reduce voltage proportionally when a welder slows down.")
], {
	experimentId: "exp-welding-heat-wps",
	topicFocus: "heat_input",
	preset: {
		voltage: 26,
		current: 210,
		travelSpeed: 95
	},
	mistakeLabel: {
		ar: "بطء سرعة السير (95 mm/min) يرفع الدخل الحراري خارج الحد",
		en: "Slow travel speed (95 mm/min) driving excessive heat input"
	}
});
lesson("pwht", "pwht_metallurgy", text("PWHT والتسخين المسبق: أهداف مختلفة", "PWHT & preheat: different objectives"), text("قراءة منحنى حراري لا إعداد وصفة تشغيل.", "Read a thermal chart, not a universal operating recipe."), text("علم المعادن وWPS", "Metallurgy and WPS"), text("التسخين المسبق يبطئ التبريد وقد يساعد خروج الهيدروجين ويقلل البنية الحساسة للشروخ. المعالجة بعد اللحام قد تستهدف تقليل الإجهادات أو مراجعة البنية حسب نوع السبيكة. إزالة الهيدروجين ليست مرادفاً تلقائياً لكل PWHT.", "Preheat slows cooling and can promote hydrogen escape and reduce crack-sensitive structures. PWHT may relieve stresses or temper microstructure depending on alloy. Hydrogen removal is not automatically synonymous with every PWHT cycle."), text("راجع المادة والسمك والتقييد والكود وWPS وإجراء المعالجة المعتمد. اقرأ منحنى التسخين والمكوث والتبريد، توزيع الترموكبلات، معايرة المسجل وتجانس الحرارة. وثق أي انقطاع وقدمه للمسؤول الفني.", "Review material, thickness, restraint, code, WPS and approved treatment procedure. Examine ramps, soak, cooling, thermocouple distribution, recorder calibration and temperature uniformity. Document interruptions for technical review."), text("لا توجد درجة أو ساعة لكل بوصة تصلح لكل الحالات. معالجة غير مناسبة قد تضر المتانة أو خواص سبائك معينة؛ منحنى المحاكاة ليس تعليمات موقع.", "No single temperature or hours-per-inch rule covers all cases. Inappropriate treatment can damage toughness or alloy properties; a simulated curve is not a site instruction."), text("إذا حقق ترموكبل واحد المكوث المطلوب بينما آخر لم يحققه، فلا تعتمد الدورة من متوسط القراءتين؛ راجع متطلبات التجانس والإجراء.", "If one thermocouple achieves the required soak and another does not, do not approve the cycle from their average; review uniformity and procedure requirements."), text("أي مخالفة في مخطط المعالجة الحرارية (PWHT) تستوجب رفض الدورة أو إعادة التقييم الهندسي لعدم تحقيق التمبير الموحد؟", "Which PWHT chart anomaly requires rejecting or re-evaluating the thermal cycle for failure to achieve uniform stress relief?"), [
	text("استخدام مزدوجات حرارية (Type K) مثبتة بلحام التفريغ السعوي المباشر", "Attaching Type K thermocouples by capacitive-discharge spot welding"),
	text("بقاء أحد المزدوجات الحرارية أبرد من الحد الأدنى للنقع رغم أن متوسط المزدوجين يبلغ الحد الأدنى", "One thermocouple sitting below minimum soak temperature even though the two-sensor average meets target"),
	text("الالتزام بمعدل التسخين المقيد الأبطأ من الحد الأقصى المحسوب للسماكة", "Ramping slower than the calculated maximum ASME heating rate limit"),
	text("تمديد عزل منطقة التدرج الحراري حول الوصلة وفق متطلب 6√(Rt)", "Maintaining full thermal gradient insulation past 6√(Rt)")
], 1, text("لا يجوز تبرير قبول دورة PWHT بالمتوسط الحسابي؛ فكل جزء من الوصلة الممثَّل بالمزدوجات الحرارية يجب أن يبلغ درجة النقع الدنيا طوال زمن النقع.", "Code compliance prohibits averaging thermocouples to pass an under-heated zone; every soak-band sensor must hold above minimum code soak temperature."), ["hydrogen", "welding"], [
	text("خطأ: لحام التفريغ السعوي هو الطريقة المعيارية المعتمدة لتثبيت رأس المزدوج الحراري Type K.", "Incorrect: capacitive discharge welding is the standard compliant method for mounting Type K thermocouples."),
	text("صحيح: المنطقة الأبرد بقيت غير معالجة أو منقوصة التمبير؛ يجب تحقيق الحد الأدنى عند كافة المزدوجات.", "Correct: the cooler quadrant remained under-tempered with unrelieved stresses; every sensor must meet minimum soak."),
	text("خطأ: التسخين الأبطأ من الحد الأقصى الكودي أكثر أماناً ويقلل الصدمة والتدرج الحراري.", "Incorrect: heating slower than the maximum code ramp cap lowers thermal distortion risk."),
	text("خطأ: توسيع العزل يحمي من التدرجات الحرارية الحادة عند الحواف.", "Incorrect: extending insulation guards against steep axial thermal stress gradients.")
], {
	experimentId: "exp-pwht-thermal-lab",
	topicFocus: "soak_curve",
	preset: {
		soakTempC: 560,
		rampRateC: 250
	},
	mistakeLabel: {
		ar: "نقع ناقص الحرارة (560°C) ومعدل تسخين سريع",
		en: "Under-temperature soak (560°C) and steep heating ramp"
	}
});
lesson("corrosion", "coating_corrosion", text("التآكل وآليات التلف", "Corrosion & damage mechanisms"), text("حدد الآلية قبل تحديد وسيلة القياس.", "Identify the mechanism before choosing measurement."), text("أساسيات المواد والكيمياء", "Basic materials and chemistry"), text("التآكل الكهروكيميائي يحتاج مناطق أنودية وكاثودية ومساراً إلكترونياً وإلكتروليتاً. الفقد قد يكون عاماً أو موضعياً مثل التنقر، وقد تحدث شروخ مرتبطة بالبيئة والإجهاد. ليست كل آليات التلف فقداً منتظماً للسمك.", "Electrochemical corrosion involves anodic and cathodic regions, an electronic path and an electrolyte. Loss may be general or localised, such as pitting; environmental and stress-assisted cracking can also occur. Not every damage mechanism produces uniform thinning."), text("اجمع بيانات المادة والمائع والحرارة والتاريخ التشغيلي. حدد المواقع الأكثر تعرضاً ثم اختر قياسات سمك أو خرائط تآكل أو فحوص شروخ بحسب الآلية. اربط النتائج بخريطة مواقع قابلة للتكرار.", "Collect material, fluid, temperature and operating-history data. Identify susceptible locations, then select thickness readings, corrosion mapping or crack examinations to match the mechanism. Link results to reproducible locations."), text("متوسط السمك قد يخفي حفرة عميقة، كما أن قياس السمك وحده لا يستبعد SCC. لا تعمم معدل تآكل واحداً على كل دوائر الخدمة.", "Average thickness can hide a deep pit, and thickness testing alone cannot exclude SCC. Do not apply one corrosion rate to all service circuits."), text("شبكة قياسات واسعة قد تفوت تآكلاً موضعياً صغير المساحة؛ يمكن أن تستلزم الحالة مسحاً أدق أو طريقة تصوير مناسبة.", "A coarse measurement grid may miss small localised attack; finer mapping or suitable imaging may be required."), text("لماذا لا يكفي قياس السماكة المتوسط في 4 نقاط نقطية (Spot UT) لتأمين خط أنابيب معرّض لتنقر موضعي أو Cl-SCC؟", "Why is averaging 4 spot UT thickness points insufficient for monitoring a line vulnerable to localized pitting or Cl-SCC?"), [
	text("لأن متوسط السماكة يخفي الحفر العميقة الموضعية، والقياس العمودي للسماكة لا يرصد الشروخ الضيقة الرأسية", "Because averages mask deep isolated pits, and 0° UT thickness spots miss tight vertical cracking"),
	text("لأن جهاز قياس السماكة UT لا يعمل على الأنابيب المعرضة لأي تآكل", "Because ultrasonic gauges stop functioning on corroded piping"),
	text("لأن معدل التآكل في الفولاذ يكون متطابقاً في كل نقاط الشبكة تلقائياً", "Because pipeline corrosion loss is always strictly uniform everywhere"),
	text("لأن Cl-SCC يرفع السماكة المقاسة بمقدار الضعف في الأوستنيتي", "Because Cl-SCC doubles apparent measured wall thickness in stainless steel")
], 0, text("الاعتماد على المتوسط الحسابي يطمس الحفر التنقرية الحرجة التي تثقب الجدار، كما يتطلب كشف Cl-SCC مسحاً سطحياً (PT/ET) أو PAUT مائلاً لا 0° UT نقطي.", "Averaging masks worst-case localized pitting that causes sudden leaks, while SCC demands surface PT/ET or angle-beam PAUT rather than 0° spot thickness."), [
	"api",
	"rbi",
	"ampp"
], [
	text("صحيح: التنقر يثقب نقطة واحدة رغم سلامة المتوسط، والشرخ العمودي يحتاج PT/ET أو فحصاً زاوياً.", "Correct: localized pitting causes pinhole failure despite healthy mean wall, while SCC needs PT/ET or angle-beam scanning."),
	text("خطأ: أجهزة UT الثنائية العناصر وخرائط المسح C-Scan تعمل بكفاءة مع التآكل إذا أُحسن تحضير السطح والمسح.", "Incorrect: dual-element UT gauges and C-scan mapping work well when grid spacing matches the damage mode."),
	text("خطأ: التآكل تحت العزل والتنقر الموضعي هما الأكثر خطورة وعدم انتظاماً.", "Incorrect: localized pitting and CUI are highly non-uniform across circuits."),
	text("خطأ: الشرخ الإجهادي يقطع النسيج المعدني ولا يضاعف السماكة.", "Incorrect: stress cracking fractures the wall and does not thicken steel.")
], {
	experimentId: "exp-api-rbi-ffs-lab",
	topicFocus: "corrosion_cell",
	preset: {
		pittingFactor: 3.5,
		activeElectrolyte: true
	},
	mistakeLabel: {
		ar: "تآكل تنقري موضعي مخفي لا يظهر في المتوسط العام للسماكة",
		en: "Localized pitting outpacing average wall thinning"
	}
});
lesson("coating", "coating_corrosion", text("فحص الدهانات وتجهيز السطح", "Coating inspection & surface preparation"), text("النظافة والخشونة والبيئة والسماكة منظومة واحدة.", "Cleanliness, profile, environment and thickness form one system."), text("القياس والتآكل", "Measurement and corrosion"), text("الطلاء يعمل حاجزاً واقياً، لكن أداءه يعتمد على الالتصاق ونظافة السطح والخشونة والتوافق والإنضاج. سماكة جيدة على سطح ملوث لا تعني نظام حماية جيداً.", "A coating acts as a protective barrier, but performance depends on adhesion, surface cleanliness and profile, compatibility and curing. Good thickness on a contaminated surface does not establish a sound protective system."), text("راجع مواصفة المشروع ونشرة المنتج. افحص النظافة والأملاح والغبار والخشونة والظروف البيئية قبل التطبيق، ثم الخلط ومدة الاستخدام والسماكة الرطبة والجافة والإنضاج. قارن DFT بخطة أخذ القراءات المعتمدة.", "Review project specifications and product data. Check cleanliness, salts, dust, profile and environmental conditions before application, then mixing, pot life, wet and dry thickness and cure. Evaluate DFT against the approved sampling plan."), text("لا تعتمد حداً واحداً لفارق نقطة الندى أو سماكة لكل المنتجات. اختبار المسامية الكهربائي يحتاج نوعاً وجهداً مناسبين للنظام وإجراءات سلامة؛ لا يستخدم عشوائياً.", "Do not assume a single dew-point margin or thickness limit for every product. Holiday testing requires suitable equipment, voltage and safety controls for the coating system; it is not applied indiscriminately."), text("إذا كانت سماكة الدهان مقبولة لكن تجهيز السطح لم يوثق، فملف الجودة غير مكتمل؛ اطلب أدلة المرحلة السابقة ولا تعتمد السماكة وحدها.", "If DFT is acceptable but surface preparation was not documented, the quality record is incomplete; seek evidence rather than relying on thickness alone."), text("أظهرت قراءات SSPC-PA 2 سماكة طلاء جافة DFT = 260 µm مطابقة للمواصفة، لكن سجل المشروع يكشف وجود كلوريدات وأملاح ذائبة لم تُفحص وسفع بدرجة Sa 1 بدلاً من Sa 2½. ما التقييم الهندسي؟", "SSPC-PA 2 DFT measures 260 µm within target, yet pre-blast records show untested soluble chlorides and only Sa 1 blast cleanliness instead of Sa 2½. What is the valid engineering conclusion?"), [
	text("قبول النظام فوراً لأن السماكة الجافة وحدها كافية لحماية المعدن في الخدمة البحرية", "Accept immediately because DFT alone governs marine barrier protection"),
	text("رفض/حجز الإطلاق (Hold)؛ لأن قراءة DFT الجيدة فوق أملاح وسطح غير نظيف تنذر بفشل الالتصاق والتقرح الأسموزي", "Hold / reject; compliant DFT over contaminated steel fails via delamination and osmotic blistering"),
	text("معالجة السطح باختبار شرارة 15 kV لتعويض نقص درجة التنظيف", "Run a 15 kV spark holiday test to compensate for insufficient blasting"),
	text("رفع نسبة التنر في الطبقة التالية لكي تغسل الأملاح من تحت البرايمر", "Add more thinner to the topcoat to dissolve salts through the cured primer")
], 1, text("نجاح منظومة الطلاء يعتمد على السلسلة الكاملة: نظافة السفع، إزالة الأملاح (Bresle)، البروفيل (Testex)، ثم ضبط البيئة وDFT؛ ولا تُغني السماكة عن تحضير السطح.", "Protective coating life relies on the entire chain—blast cleanliness, salt removal, anchor profile, dew-point margin, and DFT; thickness never compensates for contaminated prep."), ["ampp"], [
	text("خطأ: الطلاء السميك فوق صدأ أو أملاح سرعان ما يتقشر كصفائح بسبب الرطوبة والضغط الأسموزي.", "Incorrect: thick coatings over mill scale and soluble salts rapidly delaminate or blister osmotically."),
	text("صحيح: لا قيمة لسماكة DFT مطابقة فوق سطح ملوث بالأملاح أو دون درجة النظافة Sa 2½ المطلوبة.", "Correct: compliant DFT cannot rescue poor adhesion or osmotic blistering caused by residual salts and inadequate blast prep."),
	text("خطأ: الجهد العالي فوق طلاء بسماكة 260 µm يثقب الطبقة السليمة ولا يعالج التلوث الكيميائي.", "Incorrect: applying high-voltage spark over a 260 µm film burns holes through intact dielectric coating without fixing contamination."),
	text("خطأ: إضافة المذيب لطبقة تالية لا تزيل الأملاح المحبوسة أسفل البرايمر.", "Incorrect: thinning topcoats never extracts salts trapped beneath cured primer.")
], {
	experimentId: "exp-coating-dewpoint-dft",
	topicFocus: "dewpoint",
	preset: {
		steelTempC: 21,
		airTempC: 24,
		rhPct: 86
	},
	mistakeLabel: {
		ar: "فارق حرارة عن نقطة الندى أقل من +3°C قبل الطلاء",
		en: "Insufficient <3°C spread above dew point before blasting/coating"
	}
});
lesson("remaining-life", "api_inspection", text("معدل التآكل والعمر المتبقي: مثال تعليمي", "Corrosion rate & remaining life: teaching example"), text("تعلم الحساب دون تحويله إلى تصريح تشغيل.", "Learn the calculation without treating it as operating approval."), text("القياس والتآكل والجبر", "Measurement, corrosion and algebra"), text("معدل الفقد البسيط CR = (t_old − t_now) / Δyears بوحدة mm/year، بشرط قابلية مقارنة المواضع والقياسات. العمر الاسمي المبسط RL = (t_now − t_required) / CR عندما CR موجب؛ السمك المطلوب تحدده مراجعة هندسية وفق الكود.", "A simple loss rate is CR = (t_old − t_now) / Δyears in mm/year, provided readings and locations are comparable. Simplified nominal life is RL = (t_now − t_required) / CR for positive CR; required thickness comes from an engineering code assessment."), text("راجع قراءات قصيرة وطويلة المدى وصحة بيانات التشغيل والتغيرات في الآلية. افصل العمر المحسوب عن موعد الفحص الذي تحكمه متطلبات الكود والمخاطر وحدود أخرى. أدخل عدم اليقين والتآكل الموضعي في المراجعة.", "Review short- and long-term readings, operating data and changes in mechanism. Separate calculated life from inspection intervals governed by code, risk and other limits. Include uncertainty and local damage in the review."), text("CR صفر أو سالب لا يعني عمراً لا نهائياً؛ قد يعكس خطأ قياس أو اختلاف الموضع. المعادلة المبسطة لا تغطي الشروخ أو الزحف أو الانبعاج أو كل تفاصيل الأنابيب.", "Zero or negative CR does not mean infinite life; it can reflect measurement or location differences. The simplified equation does not cover cracking, creep, buckling or all piping details."), text("سمك قديم 10 mm وحالي 9 mm بعد 5 سنوات: CR = 0.2 mm/year. مع سمك مطلوب افتراضي 7 mm يكون RL = 10 سنوات؛ هذا ليس تصريحاً بالتشغيل 10 سنوات أو موعد فحص معتمداً.", "From 10 mm to 9 mm in five years, CR = 0.2 mm/year. With a hypothetical required thickness of 7 mm, RL = 10 years; this is neither ten-year operating approval nor an approved inspection interval."), text("أعطت مقارنة قراءتي UT بفارق سنتين معدل تآكل سالباً (-0.10 mm/yr) نتيجة ترحيل طفيف لموضع المجس؛ ما الإجراء الصحيح في تقييم API 510/570؟", "Two UT thickness readings taken 2 years apart produce a negative corrosion rate (-0.10 mm/yr) due to slight probe offset. What is proper API 510/570 practice?"), [
	text("تسجيل عمر متبقٍ لا نهائي وإيقاف الفحص الدوري للأبد", "Record infinite remaining life and suspend future UT inspections"),
	text("مراجعة دقة المعايرة وتطابق موضع CML واعتماد معدل التآكل طويل المدى أو التصميمي الأكثر تحفظاً", "Audit calibration, CML relocation repeatability, and apply the conservative long-term or design rate"),
	text("طرح 50% من السماكة الدنيا t_min لتعويض التغير الإيجابي", "Reduce minimum required wall thickness t_min by 50%"),
	text("افتراض أن المعدن ترسّب تلقائياً من داخل أنبوب التشغيل", "Assume carbon steel deposited uniformly back onto the pipe wall")
], 1, text("الزيادة الظاهرية في السماكة تنشأ غالباً من تباين موضع المجس أو معايرة السرعة أو سماكة الطلاء؛ لذا يجب التدقيق وعدم استخدام معدل سالب أبداً لمد فترة التفتيش.", "Apparent wall growth stems from probe relocation, velocity drift, or coating offset; never accept a negative CR to justify extending service life."), ["api"], [
	text("خطأ: لا يوجد عمر لا نهائي لأنابيب الكربون العاملة؛ القيم السالبة تعني خطأ قياس أو مرجع.", "Incorrect: operating carbon piping does not have infinite life; negative CR signals measurement variance."),
	text("صحيح: التقييم المحافظ يراجع تكرارية CML ويستخدم أعلى معدل تآكل حقيقي (ST أو LT أو التقديري).", "Correct: conservative engineering verifies probe repeatability and defaults to the governing positive LT/design corrosion rate."),
	text("خطأ: السماكة الدنيا t_min يحددها الضغط وقطر الوعاء وإجهاد المعدن بالكود، ولا تُخفض بظاهرة قياس.", "Incorrect: t_min is fixed by design pressure, diameter, and allowable code stress."),
	text("خطأ: التآكل يتلف المعدن ولا يبني سماكة الفولاذ من جديد في الخدمة.", "Incorrect: corrosion consumes base steel rather than regenerating alloy wall thickness.")
], {
	experimentId: "exp-corrosion-remaining-life",
	topicFocus: "remaining_life",
	preset: {
		tOld: 9.8,
		tNow: 10,
		tMin: 6.4
	},
	mistakeLabel: {
		ar: "قراءة حالية أعلى من السابقة (CR سالب) بسبب عدم تطابق CML",
		en: "Apparent thickness increase (negative CR) from CML variance"
	}
});
lesson("rbi", "asset_integrity_rope", text("RBI وFFS: الأولويات وصلاحية الخدمة", "RBI & FFS: priorities and service fitness"), text("المخاطر ليست مجرد ترتيب حسب العمر.", "Risk is more than an age-based ranking."), text("آليات التلف والتفتيش أثناء الخدمة", "Damage mechanisms and in-service inspection"), text("RBI يربط احتمال الفشل بعواقبه لتوجيه خطة الفحص. FFS يقيّم صلاحية مكون به تلف معروف باستخدام منهج هندسي مناسب. تقليل عدم اليقين بالفحص لا يزيل التلف الموجود بنفسه.", "RBI combines failure likelihood and consequences to guide inspection planning. FFS assesses the fitness of a component with known damage using an appropriate engineering method. Inspection can reduce uncertainty but does not itself remove damage."), text("حدد حدود النظام وآليات التلف وجودة البيانات والعواقب على الأفراد والبيئة والإنتاج. اختر فحصاً فعالاً لكل آلية، وحدد مسؤوليات تحديث التقييم بعد تغير الخدمة أو ظهور نتائج جديدة.", "Define system boundaries, damage mechanisms, data quality and consequences for people, environment and production. Choose effective inspection for each mechanism and assign responsibility for reassessment after service changes or new findings."), text("مصفوفة ألوان وحدها ليست دراسة RBI، وفحص ممتاز لآلية خاطئة لا يوفر تغطية مفيدة. قرارات FFS والإصلاح تحتاج مختصين وبيانات كافية والكود المناسب.", "A colour matrix alone is not an RBI assessment, and excellent testing for the wrong mechanism gives little value. FFS and repair decisions require competent specialists, adequate data and applicable codes."), text("خطان لهما احتمال تسرب متشابه لكن أحدهما يحمل مادة شديدة الخطورة قرب منطقة مأهولة؛ قد تكون أولوية الخطر فيه أعلى بسبب العواقب.", "Two lines may have similar leakage likelihood, but one carrying a hazardous substance near occupied areas may have higher risk because of consequences."), text("في منظومة إدارة المخاطر API 580 RBI، ماذا يفعل تطبيق برنامج فحص متقدم دقيق مثل PAUT/TOFD لمعدة تعاني من تآكل نشط؟", "Within an API 580 RBI framework, what exact effect does executing a high-effectiveness NDE inspection (e.g., PAUT/TOFD) have on component risk?"), [
	text("يزيل التآكل فيزيائياً بمجرد مسح المسبار فوق منطقة التلف", "It physically repairs the metal loss as the probe scans across it"),
	text("يخفض عدم اليقين حول حالة التلف مما يضبط/يخفض احتمالية الفشل المفاجئ (PoF) دون تغيير العواقب CoF", "It reduces damage-state uncertainty to lower Probability of Failure (PoF), while Consequence (CoF) stays unchanged"),
	text("يخفض سمية الغاز الكيميائي المخزن داخل المعدة (CoF)", "It reduces the chemical toxicity of the process fluid inside (lowering CoF)"),
	text("يلغي الحاجة لإجراء تقييم صلاحية الخدمة API 579 مهما كانت السماكة المتبقية", "It eliminates any need for API 579 FFS evaluation regardless of wall loss")
], 1, text("التفتيش الجيد يقلل عدم اليقين ويمنع المفاجآت فيخفض PoF، بينما تخفيض CoF يتطلب تعديلاً عملياً في نوع المائع أو العزل أو الكمية المحتواة، وحال كشف التلف تبقى الحاجة لـ FFS أو الإصلاح.", "High-POD inspection reduces state uncertainty to control PoF; mitigating CoF demands inventory isolation or fluid modification, and confirmed flaws still require FFS/repair."), ["rbi", "api"], [
	text("خطأ: التفتيش اللاإتلافي أداة تشخيص ورصد لا وسيلة لحام أو إصلاح ميكانيكي.", "Incorrect: NDE is diagnostic monitoring, not physical metal repair."),
	text("صحيح: يعتمد RBI على تقليل عدم اليقين بفعالية الفحص لخفض PoF وتوجيه التدخل قبل الانهيار.", "Correct: effective NDE narrows damage uncertainty to drive down PoF while CoF remains governed by process fluid/hazard inventory."),
	text("خطأ: العواقب CoF ترتبط بخصائص المائع والضغط والموقع، ولا تتغير بنوع جهاز الفحص.", "Incorrect: Consequence of Failure depends on fluid hazard, pressure, and proximity, not NDE hardware."),
	text("خطأ: إذا أظهر الفحص تناقصاً دون t_min وجب التقييم وفق API 579 أو الإصلاح الفوري.", "Incorrect: when NDE detects wall loss below t_min, API 579 FFS or repair becomes mandatory.")
], {
	experimentId: "exp-api-rbi-ffs-lab",
	topicFocus: "rbi_matrix",
	preset: {
		effScore: 2,
		pof: 4,
		cof: 4
	},
	mistakeLabel: {
		ar: "فحص غير فعال على معدة ذات PoF و CoF مرتفعين",
		en: "Low-effectiveness inspection on a high-PoF / high-CoF asset"
	}
});
lesson("quality", "qa_qc", text("QA/QC وITP والتتبّع الفني", "QA/QC, ITP & technical traceability"), text("حوّل نتيجة الفحص إلى سجل قابل للمراجعة.", "Turn inspection results into an auditable record."), text("القياس وقراءة الوثائق", "Measurement and document reading"), text("ضمان الجودة QA يهتم بالنظام والعمليات، وضبط الجودة QC يتحقق من مطابقة المخرجات. خطة ITP تربط مراحل العمل بالفحوص والمسؤوليات ونقاط التوقف والشهود والمستندات المطلوبة.", "QA addresses systems and processes; QC verifies output conformity. An ITP links work stages to inspections, responsibilities, hold and witness points and required records."), text("اربط رقم المادة وشهادة الصهر والوصلة والإجراء وإصداره والجهاز ومعايرته والمفتش وتأهيله بالنتيجة. سجل معايير القبول والقيود والخرائط والتوقيعات. عالج عدم المطابقة عبر وصف واضح وتصحيح وتحليل سبب وإجراء مناسب.", "Link material and heat certificate, weld ID, procedure revision, instrument calibration and inspector qualification to the result. Record acceptance criteria, limitations, maps and approvals. Address nonconformity with clear description, correction, cause analysis and appropriate action."), text("ملء النموذج لا يثبت تنفيذ الفحص. لا تعدل نتيجة لإرضاء التسليم؛ أي تعديل يحتاج سبباً وأثراً تدقيقياً وموافقة مناسبة. اعتماد المختبر لا يعني تأهيل كل فرد لكل طريقة.", "Completing a form does not prove an inspection occurred. Never alter results to satisfy delivery; revisions need reasons, traceability and approval. Laboratory accreditation does not qualify every individual for every method."), text("تقرير UT بلا رقم وصلة أو مرجع معايرة لا يسمح بتتبع موثوق، حتى لو احتوى على عبارة «مقبول».", "A UT report without weld identification or calibration reference is not reliably traceable, even if it says “acceptable”."), text("أكمل المقاول تغليف أنبوب بالعزل الحراري قبل حضور مفتش العميل لنقطة توقف (Hold Point - H) في خطة ITP؛ ما الإجراء الرقابي القياسي؟", "A contractor insulated piping before Client sign-off on a designated Hold Point (H) in the ITP. What is the mandatory QC disposition?"), [
	text("القبول التلقائي للعمل باعتبار نقطة التوقف مجرد إخطار اختياري", "Auto-accept the stage because Hold Points are optional notifications"),
	text("فتح تقرير عدم مطابقة (NCR) وإيقاف الاستكمال وإلزام كشف/إزالة العزل لتنفيذ وتوثيق الفحص بحضور المصادقين", "Issue a Non-Conformance Report (NCR), halt continuation, and strip insulation to complete and witness the Hold Point"),
	text("استبدال رمز نقطة التوقف (H) بنقطة مراجعة مستندية (R) بأثر رجعي في التقرير", "Retroactively alter the ITP Hold (H) code to Review (R) in the final turnover file"),
	text("تحصيل توقيع من فني السلامة بدلاً من مفتش الجودة المخول في خطة ITP", "Obtain a site safety officer signature in place of the designated QA/QC inspector")
], 1, text("نقطة التوقف (Hold Point) تجميد إلزامي لمسار التنفيذ حتى الفحص والتوقيع؛ تجاوزها ينسف التتبع ويستدعي NCR وكشف الوصلة لإتمام المعاينة.", "A Hold Point strictly prohibits proceeding without documented inspection and sign-off; bypassing it mandates an NCR and uncovering the component."), ["iso", "iaea"], [
	text("خطأ: التجاوز دون حضور ينطبق أحياناً على نقطة المشاهدة (Witness) بعد الإخطار فقط، لا نقطة التوقف (Hold).", "Incorrect: proceeding without attendance after notice applies only to waived Witness Points, never Hold Points."),
	text("صحيح: يثبت NCR المخالفة ويعيد التنفيذ للمسار النظامي قبل إغلاق ملف التسليم (MDR).", "Correct: an NCR restores traceability and enforces physical verification prior to MDR turnover."),
	text("خطأ: تعديل الخطة بأثر رجعي لإخفاء تجاوز نقطة توقف يعد مخالفة نزاهة وتدقيق جسيمة.", "Incorrect: retroactively altering ITP intervention codes violates ISO quality and audit integrity."),
	text("خطأ: التوقيع يجب أن يصدر من الجهة المؤهلة والمعتمدة تحديداً في عمود المسؤوليات بالـ ITP.", "Incorrect: sign-off is valid only from the authorized discipline organization assigned in the ITP matrix.")
], {
	experimentId: "exp-qaqc-safety-qual",
	topicFocus: "qual",
	preset: {
		mode: "snt",
		holdBypass: true
	},
	mistakeLabel: {
		ar: "تجاوز نقطة توقف (Hold Point) وضعف تتبع تقرير الفحص",
		en: "Bypassed Hold Point and missing report traceability"
	}
});
lesson("safety", "asset_integrity_rope", text("السلامة وحدود المحاكاة التعليمية", "Safety & limits of educational simulation"), text("الإشعاع والكهرباء والكيماويات والعمل في الأماكن الخطرة.", "Radiation, electricity, chemicals and hazardous work areas."), text("ابدأ بهذا الدرس قبل أي معمل", "Read before any laboratory"), text("اختيار وسيلة فحص لا يقتصر على قدرتها على الكشف؛ بل يشمل مخاطر المصدر والطاقة والبيئة والوصول. المحاكاة تشرح المفهوم ولا تمنح تصريح عمل أو كفاءة تشغيل.", "Method selection includes source, energy, environment and access risks as well as detection capability. Simulation explains concepts; it does not grant a work permit or operating competence."), text("العمل الحقيقي يحتاج تقييماً للمخاطر وتصاريح وعزلاً للطاقة وتأهيلاً وإشرافاً وخطة طوارئ تناسب الموقع. في RT يلزم مختصون مرخصون وضوابط مراقبة وتعرض؛ وفي الأماكن المحصورة والارتفاعات يلزم تدريب وإنقاذ متخصص.", "Real work requires risk assessment, permits, energy isolation, competence, supervision and a site-specific emergency plan. RT requires authorised personnel and exposure controls; confined-space and work-at-height operations require specialist training and rescue arrangements."), text("لا تحاول استرجاع مصدر إشعاعي أو دخول منطقة محظورة استناداً إلى درس على الإنترنت. عند الاشتباه في حادث، ابتعد واتبع خطة الموقع وأبلغ المسؤول المختص دون تدخل غير مؤهل.", "Do not attempt radioactive-source recovery or enter restricted areas based on an online lesson. If an incident is suspected, withdraw, follow the site plan and notify responsible specialists without unqualified intervention."), text("نجاحك في محاكي RT لا يسمح لك بتشغيل جهاز أشعة. الخطوة التالية تدريب عملي معتمد ومتطلبات الجهة التنظيمية وصاحب العمل.", "Passing an RT simulation does not authorise radiation equipment operation. The next step is appropriate supervised practical training and regulator and employer requirements."), text("في موقع تصوير إشعاعي صناعي ليلي، إذا علق مصدر Ir-192 خارج الحاوية المصفحة (Camera) في أنبوب التوجيه، ما التصرف السليم فوراً؟", "During night industrial radiography, if an Ir-192 sealed source fails to retract into its shielded camera, what is the immediate safe response?"), [
	text("الالتقاط السريع للمصدر باليد المجردة خلال 5 ثوانٍ لإعادته إلى الحاوية", "Quickly grab the source pigtail with bare fingers (<5 s) to push it back inside"),
	text("الانسحاب الفوري، تأمين وإبعاد الحواجز، قياس الجرعة عن بُعد، وإبلاغ ضابط الوقاية الإشعاعية (RSO) وفريق الطوارئ المرخص", "Withdraw immediately, expand & guard the barrier perimeter using survey meters, and notify the licensed RSO/emergency team"),
	text("اجتياز هذه الدورات النظرية في المحاكي يمنح تصريح استرجاع المصدر فوراً", "Completing an online RT simulation authorizes manual source recovery"),
	text("إطفاء مصابيح التنبيه فقط وإكمال التصوير على الجزء المجاور", "Switch off warning beacons and resume exposures on the adjacent joint")
], 1, text("ملامسة مصدر جاما باليد تُسبب حروقاً إشعاعية شديدة وبتر أطراف في ثوانٍ؛ الاسترداد حصراً لمختصين مرخصين بملاقط طويلة وتدريع وخطة طوارئ معتمدة.", "Direct contact with an unshielded gamma source causes severe localized radiation burns within seconds; recovery belongs strictly to licensed specialists using long-handled tongs, shielding, and emergency procedures."), ["safety", "asnt"], [
	text("خطأ مميت: معدل الجرعة قرب مصدر Ir-192 مكشوف يسبب أضراراً إشعاعية حادة خلال لحظات معدودة.", "Critical hazard: contact dose rate near an exposed Ir-192 source inflicts severe tissue injury within seconds."),
	text("صحيح: تطبيق ALARA (المسافة، الحاجز، الوقت) وتأمين المحيط واستدعاء ضابط السلامة RSO هو الواجب الفوري.", "Correct: withdrawing to establish a guarded dose-rate perimeter and alerting the licensed RSO prevents severe overexposure."),
	text("خطأ: المحاكاة التعليمية لا تمنح أبداً ترخيصاً نووياً أو أهلية طوارئ إشعاعية.", "Incorrect: educational simulators never confer regulatory radiation licenses or source-recovery competence."),
	text("خطأ: تجاهل الحادث وإبقاء المصدر مكشوفاً يعرض جميع العاملين بالموقع لجرعات عالية غير محسوبة.", "Incorrect: leaving an exposed source unguarded endangers all nearby workers.")
], {
	experimentId: "exp-rt-shielding-lab",
	topicFocus: "shielding",
	preset: {
		distanceM: 2,
		leadMm: 0
	},
	mistakeLabel: {
		ar: "اقتراب دون مسافة وتدريع يرفع معدل الجرعة أضعافاً مضاعفة",
		en: "Close approach with zero lead shielding drives severe dose rates"
	}
});
lesson("qualification", "qa_qc", text("خريطة التأهيل وقراءة الأكواد", "Qualification map & reading codes"), text("فرّق بين التعلم والشهادة والتفويض.", "Separate learning, certification and authorisation."), text("لا توجد متطلبات؛ مناسب لكل المسارات", "No prerequisites; relevant to every pathway"), text("SNT-TC-1A توصية لنظام تأهيل وشهادة قائم على صاحب العمل وممارسته المكتوبة. ISO 9712 إطار للشهادة المركزية المستقلة. المتطلبات تختلف حسب الطريقة والمستوى والقطاع والجهة المانحة؛ إنهاء درس لا يساوي Level II أو III.", "SNT-TC-1A guides employer-based qualification and certification under a written practice. ISO 9712 provides a central independent certification framework. Requirements vary by method, level, sector and certification body; completing a lesson is not Level II or III certification."), text("حدد الدور والطريقة ونظام التأهيل، ثم راجع التدريب والخبرة الموثقة والإبصار والاختبارات والتجديد والتفويض المطلوب. في API راجع Body of Knowledge وPublications Effectivity Sheet لنافذة الامتحان. فرق بين كود طريقة الفحص وكود قبول المكون.", "Choose role, method and certification scheme, then check training, documented experience, vision, examinations, renewal and authorisation requirements. For API consult the Body of Knowledge and Publications Effectivity Sheet for the exam window. Distinguish examination-method rules from component acceptance rules."), text("الأكواد غالباً محمية بحقوق نشر؛ استخدم نسخة مرخصة بالإصدار المحدد في العقد. الأرقام الموجودة في المناهج الحالية خطة إرشادية وليست حكماً رسمياً بالأهلية أو ساعات معتمدة.", "Codes are generally copyrighted; use a licensed copy of the contract-specified edition. Existing curriculum figures are planning guidance, not official eligibility decisions or accredited hours."), text("قبل قبول وصلة افحص: كود الإنشاء وإصداره، مرجع طريقة الفحص، الإجراء المعتمد، ثم بند القبول المناسب للخدمة ونوع الوصلة.", "Before accepting a weld check the construction code and edition, method reference, approved procedure and acceptance clause for the service and joint type."), text("عند انتقال فني فحص حاصل على شهادة ASNT SNT-TC-1A Level II من شركة مقاولات (أ) إلى شركة (ب)، ما الوضع النظامي لشهادته في الشركة الجديدة؟", "When an inspector holding an ASNT SNT-TC-1A Level II card moves from Contractor A to Contractor B, what is the status of that certification?"), [
	text("تسري الشهادة تلقائياً مدى الحياة في أي شركة بدون مراجعة أو ممارسة مكتوبة", "The certificate automatically transfers permanently to any employer without review"),
	text("تنتهي صلاحية تفويض الشركة (أ) بالانتقال؛ ويجب على الشركة (ب) إعادة التقييم والاختبار وفق ممارستها المكتوبة قبل التفويض", "Authorization from Employer A terminates upon leaving; Employer B must evaluate/re-examine under its own Written Practice"),
	text("يكفي إرسال صورة شهادة حضور دورة نظرية عبر الإنترنت لتحل محل امتحان العملي", "Uploading an online course attendance PDF replaces practical examination"),
	text("تتحول الشهادة تلقائياً إلى ISO 9712 Level III بمجرد مرور عامين", "The card converts automatically into central ISO 9712 Level III after 2 years")
], 1, text("نظام SNT-TC-1A مرتبط بصاحب العمل وممارسته المكتوبة (Employer-Based)، بخلاف نظام ISO 9712 الذي تمنحه هيئة اعتماد مركزية مستقلة ويبقى مع الشخص.", "SNT-TC-1A certifications are employer-specific and lapse upon termination; ISO 9712 is a portable central third-party certification."), [
	"asnt",
	"api",
	"rbi"
], [
	text("خطأ: بطاقات SNT-TC-1A غير قابلة للنقل التلقائي بين الشركات لأن كل صاحب عمل يتحمل مسؤولية تأهيل فحصه.", "Incorrect: SNT-TC-1A cards are non-portable because each employer owns its qualification liability under its Written Practice."),
	text("صحيح: يعتمد صاحب العمل الجديد الفاحص وفق ممارسته المكتوبة (Written Practice) بعد مراجعة الخبرة والاختبار وفحص النظر.", "Correct: Employer B must verify experience, vision, and Written Practice examinations before issuing authorization."),
	text("خطأ: التدريب وحده لا يكفي دون اختبار نظري وعملي موثق وساعات خبرة فعلية.", "Incorrect: classroom training alone never fulfills general, specific, and practical exam requirements."),
	text("خطأ: التحول إلى ISO 9712 أو Level III يتطلب تقدماً رسمياً وامتحانات مركزية أو مهنية معتمدة.", "Incorrect: upgrading schemes or to Level III demands separate formal examinations and experience thresholds.")
], {
	experimentId: "exp-qaqc-safety-qual",
	topicFocus: "qual",
	preset: {
		mode: "snt",
		transferredEmployee: true
	},
	mistakeLabel: {
		ar: "افتراض صلاحية بطاقة SNT-TC-1A بعد تغيير صاحب العمل",
		en: "Treating employer-tied SNT-TC-1A as portable across employers"
	}
});
lesson("lt", "ndt_advanced", text("اختبار التسرب LT ومعدل التسريب", "Leak testing & leakage rate"), text("اختيار التقنية بحسب الحساسية ونوع النظام.", "Select a technique for the sensitivity and system."), text("الضغط والحرارة والقياس والسلامة", "Pressure, temperature, measurement and safety"), text("التسرب انتقال غاز أو سائل خلال مسار نافذ تحت فرق ضغط. معدل التسريب يصف كمية المائع مع الزمن، ولا يساوي قطر الفتحة مباشرة؛ يتأثر بفرق الضغط ونوع المائع وظروف القياس.", "Leakage is gas or liquid flow through a path under a pressure difference. Leakage rate describes flow over time, not hole diameter directly; it depends on pressure difference, fluid and test conditions."), text("توجد تقنيات الفقاعات وتغير الضغط والغاز المتتبع. حدد هل المطلوب تحديد الموقع أم قياس المعدل، ثم الحساسية وزمن الاستقرار والتحقق بمرجع مناسب. اختبار ضغط أو تفريغ فعلي يحتاج خطة معتمدة وضوابط للطاقة المختزنة.", "Techniques include bubbles, pressure change and tracer gas. Establish whether location or rate is needed, then sensitivity, stabilisation time and reference verification. Actual pressure or vacuum testing requires an approved plan and stored-energy controls."), text("تغير حرارة الغاز قد يغير الضغط دون تسرب، كما أن عدم رؤية فقاعات لا يعني صفراً مطلقاً؛ النتيجة محدودة بحساسية التقنية وظروفها.", "Gas temperature changes can change pressure without leakage, and no visible bubbles does not mean absolute zero leakage; results are limited by technique sensitivity and conditions."), text("إذا انخفض الضغط بعد تبريد الغاز، تحقق من الاستقرار الحراري قبل نسبة الانخفاض كله إلى تسرب؛ لا تُعد رفع الضغط دون خطة آمنة.", "If pressure falls as gas cools, verify thermal stabilisation before attributing the entire drop to leakage; do not repressurise without a safe plan."), text("في اختبار تغيّر الضغط (Pressure Change LT) لوعاء مغلق، انخفض الضغط المقروء ليلاً بمقدار 0.15 bar دون وجود أي تسرب فعلي؛ ما السبب الفيزيائي الأرجح؟", "In a closed-vessel pressure-change leak test, recorded pressure dropped 0.15 bar overnight despite zero actual leak. What physical mechanism explains this?"), [
	text("انخفاض درجة حرارة الغاز المحصور وفق قانون الغازات المثالية P ∝ T", "Cooling of the enclosed gas lowering absolute pressure per Ideal Gas Law (P ∝ T)"),
	text("تغير الرقم التسلسلي لمقياس الضغط الرقمي بعد منتصف الليل", "Serial number drift in the digital manometer after midnight"),
	text("تبخر الجدار الفولاذي لوعاء الضغط تحت ضغط الاختبار المنخفض", "Sublimation of the carbon steel wall under test pressure"),
	text("فقدان جزيئات النيتروجين لكتلتها الذرية خلال فترة التثبيت", "Loss of atomic mass from trapped nitrogen molecules over the hold period")
], 0, text("وفق العلاقة P1/T1 = P2/T2 (بالكلفن)، أي هبوط ليلي في حرارة الغاز يخفض الضغط ظاهرياً؛ لذا يشترط ASME Sec V Art. 10 استقراراً وتصحيحاً حرارياً.", "By P1/T1 = P2/T2 (in Kelvin), night cooling drops gas pressure directly; ASME Sec V Art. 10 requires temperature stabilization and barometric/thermal compensation."), ["lt", "iaea"], [
	text("صحيح: يعتمد الضغط طردياً على درجة الحرارة المطلقة بالكلفن؛ لذا يجب تعويض تغير الحرارة قبل إعلان وجود تسرب.", "Correct: gas pressure scales with Kelvin temperature, demanding temperature stabilization and compensation before declaring leakage."),
	text("خطأ: قراءة الضغط تتأثر بدرجة حرارة الغاز لا بتاريخ الجهاز أو رقمه.", "Incorrect: physical pressure responds to gas thermodynamics, not instrument serial metadata."),
	text("خطأ: الصلب لا يتبخر عند درجات الحرارة المحيطة.", "Incorrect: steel vessel walls do not sublimate at ambient conditions."),
	text("خطأ: الكتلة الذرية للغاز المحصور ثابتة ما دام الوعاء محكم الإغلاق.", "Incorrect: gas molecular mass remains conserved in a leak-tight boundary.")
], {
	experimentId: "exp-ae-kaiser-felicity",
	topicFocus: "tdoa_location",
	preset: {
		tempDropC: 18,
		holdMode: true
	},
	mistakeLabel: {
		ar: "هبوط الضغط والضوضاء أثناء تبريد غير مستقر حرارياً",
		en: "Apparent pressure/activity drift before thermal stabilization"
	}
});
lesson("ae", "ndt_advanced", text("الانبعاث الصوتي AE ومراقبة النشاط", "Acoustic emission & activity monitoring"), text("الاستماع لطاقة تتولد داخل المنشأ.", "Listen for energy released within a structure."), text("الموجات والسلامة وآليات التلف", "Waves, safety and damage mechanisms"), text("AE يستقبل موجات مرنة عابرة ناتجة عن إطلاق طاقة أثناء تغير أو نمو تلف في المادة. بخلاف UT النشط، يستمع AE إلى نشاط المنشأ تحت ظروف تشغيل أو تحميل محددة بدلاً من إرسال نبضة فحص إلى كل نقطة.", "AE receives transient elastic waves from energy release during material changes or damage growth. Unlike active UT, it listens to structural activity under defined operating or loading conditions rather than sending an inspection pulse to every location."), text("تُستخدم حساسات متعددة وتوقيت الوصول للمساعدة في تحديد مواقع المصادر. تحقق من الاقتران واستجابة القنوات وسرعة الانتشار والضوضاء. قد تحدد النتائج منطقة تحتاج فحصاً موضعياً مكملاً لتوصيف التلف.", "Multiple sensors and arrival times help locate sources. Verify coupling, channel response, propagation velocity and noise. Results may identify an area needing complementary local examination to characterise damage."), text("العيب غير النشط قد لا يرسل إشارة، والاحتكاك والضوضاء قد يقلدان نشاط التلف. لا ترفع الحمل أو الضغط لتحفيز الإشارات خارج خطة معتمدة.", "An inactive flaw may produce no signal; friction and noise can resemble damage activity. Never increase loading or pressure to stimulate signals outside an approved plan."), text("تجمع أحداث قرب دعامة قد يكون نشاط تلف أو احتكاكاً؛ راجع التوقيت والتحميل والموقع ثم استخدم وسيلة تحقق مناسبة.", "An event cluster near a support may indicate damage or friction; review timing, loading and location, then use suitable verification."), text("أثناء اختبار AE لوعاء ضغط لم يظهر أي حدث انبعاث صوتي مهم تحت ضغط التشغيل الاعتيادي الثابت. ماذا تستنتج؟", "During AE surveillance at steady low operating pressure, zero significant AE bursts are recorded. What can an engineer conclude?"), [
	text("الوعاء خالٍ تماماً من جميع العيوب والانقطاعات الساكنة بنسبة 100%", "The vessel is 100% free of all dormant or stationary cracks and inclusions"),
	text("غياب إشارات AE يعني عدم وجود نمو نشط للعيب أثناء ظروف هذا التحميل، ولا ينفي وجود عيب ساكن أو منخفض النشاط", "Absence of AE means no active crack propagation under this load, not absence of dormant flaws"),
	text("أن مجسات AE التقطت إشارات ولكنها حوّلتها تلقائياً إلى قراءات سمك UT", "The AE sensors converted dormant voids into UT thickness grids"),
	text("تأكيد وجود نسبة فيليسيتي أقل من 0.5 في جدار الوعاء", "Confirmation of a Felicity Ratio below 0.5 across the vessel wall")
], 1, text("الانبعاث الصوتي يلتقط الطاقة المتحررة لحظة التمدد أو التصدع النشط؛ أما العيوب المستقرة التي لم تنمُ أثناء فترة الاختبار فتظل صامتة وتتطلب فحصاً نشطاً مثل UT أو PAUT.", "AE listens passively for active stress-driven energy release; dormant flaws remain acoustically silent at steady low load and require active UT/RT/MT detection."), ["ae"], [
	text("خطأ: العيب الساكن أو الذي سبق أن وصل لحمل أعلى قد لا يُصدر أي موجات (تأثير كايزر) ولا يمكن نفي وجوده بـ AE وحده.", "Incorrect: dormant flaws or those below prior max load emit nothing (Kaiser effect) and remain invisible to passive AE."),
	text("صحيح: يثبت الصمت عدم النشاط في نطاق الاختبار فقط؛ لتقييم الحجم يلزم تكامل مع UT أو PAUT.", "Correct: acoustic silence proves low/no activity under current load only; active sizing requires UT/PAUT."),
	text("خطأ: AE لا يرسل نبضات صوتية لقياس سماكة الجدار.", "Incorrect: passive AE sensors do not pulse the wall to gauge thickness."),
	text("خطأ: نسبة فيليسيتي تُقاس فقط عند ظهور انبعاثات متسارعة قبل بلوغ الحمل السابق.", "Incorrect: a low Felicity Ratio requires active bursts resuming prior to peak historical load.")
], {
	experimentId: "exp-ae-kaiser-felicity",
	topicFocus: "kaiser_felicity",
	preset: {
		loadPct: 65,
		felicityRatio: 1
	},
	mistakeLabel: {
		ar: "غياب التحميل الكافي أو ضوضاء احتكاك تحجب نشاط العيوب الساكنة",
		en: "Low load below Kaiser threshold leaves dormant defects silent"
	}
});
lesson("vt_geometry", "conventional_ndt", text("VT: قياس هندسة الوصلة وقبولها", "VT: weld geometry measurement & acceptance"), text("حوّل ملاحظة بصرية إلى قياس موثق وقرار قبول.", "Turn a visual observation into a documented measurement and acceptance decision."), text("الوحدات والقياس والفحص البصري", "Units, measurement and visual testing"), text("هندسة الوصلة (misalignment Hi-Lo، undercut depth، cap height، toe angle) تُقاس بأدوات معايرة (Cambridge gauge، Hi-Lo gauge). القياس يُسجّل بالوحدات والدقة والمرجع؛ قرار القبول يُتخذ وفق الكود (ASME/AWS/API) ونوع الخدمة.", "Joint geometry (misalignment Hi-Lo, undercut depth, cap height, toe angle) is measured with calibrated gauges (Cambridge, Hi-Lo). Measurements are recorded with units, resolution and reference; acceptance follows the applicable code (ASME/AWS/API) and service type."), text("راجع الرسم وهوية الوصلة ومرحلة الفحص. نظف السطح، تحقق من الإضاءة والأداة، قِس في 3 مواضع على الأقل، سجّل القيم والوحدات ورقم الأداة ومرجع البند. قارن بالحد (limit) في الكود (مثلاً undercut ≤ 1mm for certain categories). افصل الملاحظة عن قرار القبول.", "Review drawing, weld ID and inspection stage. Clean surface, verify lighting and gauge, measure at ≥3 locations, record values, units, gauge ID and clause reference. Compare to code limit (e.g., undercut ≤ 1 mm for certain categories). Separate observation from acceptance decision."), text("لا تطبق حدود كود على مشروع يستخدم كوداً آخر. لا تعمّم \"مقبول\" دون قياس. الوصول المحدود قد يستلزم منظاراً أو طريقة مكملة.", "Do not apply one code’s limits to a project using another code. Do not generalise \"acceptable\" without measurement. Limited access may require a borescope or complementary method."), text("وصلة W-12: Hi-Lo = 0.8 mm (حد 1.0)، undercut = 0.5 mm (حد 1.0)، cap height = 2.0 mm (حد 3.0). قرار: مقبول وفق AWS D1.1 (مثال تعليمي).", "Weld W-12: Hi-Lo = 0.8 mm (limit 1.0), undercut = 0.5 mm (limit 1.0), cap height = 2.0 mm (limit 3.0). Decision: acceptable per AWS D1.1 (educational example)."), text("عند فحص لحام تراكبي/إفريزي أو تناكبي بصرياً، أي خطوة هندسية يجب توثيقها قبل إعلان قرار \"مقبول/مرفوض\" وفق الكود؟", "During dimensional VT of a weld, which technical step must always be documented prior to declaring Accept/Reject per code?"), [
	text("تصوير فني للوصلة دون مقياس أبعاد والاكتفاء بالخبرة النظرية", "Taking unscaled surface photos without calibrated gauge readings"),
	text("القياس المباشر بمحدد معاير (Bridge Cam / Hi-Lo) وتوثيق القيمة والوحدة ورقم الأداة ومقارنتها ببند الكود التعاقدي", "Calibrated measurement (Bridge Cam / Hi-Lo) recording numerical values, units, gauge ID, and governing code clause"),
	text("تطبيق حدود أبسط كود إنشائي متاح حتى لو نص العقد على خدمة دورية أشد", "Applying the most lenient structural threshold regardless of contract cyclic service"),
	text("تأجيل الفحص البعدي لما بعد دهان السطح بالكامل بالإيبوكسي", "Deferring weld geometry gauging until after thick epoxy priming")
], 1, text("الفصل المنهجي بين القياس الفعلي بالوحدات والأداة المعايرة وبين المقارنة ببند القبول التعاقدي يمنع الخلط بين الملاحظة البصرية والتحيز الشخصي.", "Separating objective calibrated gauge measurement from contractual code-clause comparison eliminates subjective disposition errors."), ["asnt", "iaea"], [
	text("خطأ: الصورة بلا مقياس مرجعي أو قياس ميكانيكي لا تحسم أعماق القضم وتفاوت Hi-Lo بالمليمتر.", "Incorrect: unscaled photographs cannot reliably establish undercut depth or Hi-Lo misalignment in millimeters."),
	text("صحيح: القيم الرقمية الموثقة بالأداة المعايرة وبند الكود الحقيقي هي أساس القرار التدقيقي.", "Correct: recorded calibrated gauge values cross-referenced against the governing contract code clause make disposition auditable."),
	text("خطأ: تختلف حدود القبول جذرياً بين الإستاتيكي والدوري (مثل قضم 1 mm مقابل 0.25 mm في AWS D1.1).", "Incorrect: cyclic/dynamic limits tighten sharply (e.g., 0.25 mm vs 1.0 mm undercut in AWS D1.1)."),
	text("خطأ: طبقة الطلاء تطمس حواف اللحام وتمنع ملامسة محدّد القياس للمعدن.", "Incorrect: epoxy topcoats bridge weld toes and falsify mechanical gauge measurements.")
], {
	experimentId: "exp-vt-weld-geometry",
	topicFocus: "hi_lo_undercut",
	preset: {
		undercutMm: .8,
		hiLoMm: 1.5
	},
	mistakeLabel: {
		ar: "تطبيق حدود كود ثابت على وصلة دورية بها قضم 0.8mm",
		en: "Accepting 0.8 mm undercut on a cyclic weld where limit is 0.25 mm"
	}
});
//#endregion
//#region src/data/ndeEd/review.ts
var ROLES = {
	"nde-physics": { technicalRole: "NDT Level III — cross-method physics" },
	"nde-vt": { technicalRole: "VT Level III" },
	"nde-pt": {
		technicalRole: "PT Level III",
		safetyRole: "Chemical safety / ventilation"
	},
	"nde-mt": {
		technicalRole: "MT Level III",
		safetyRole: "Electrical and magnetic field safety"
	},
	"nde-ut": { technicalRole: "UT Level III" },
	"nde-rt": {
		technicalRole: "RT Level III",
		safetyRole: "Radiation protection"
	},
	"nde-et": { technicalRole: "ET Level III" }
};
var NDE_ED_REVIEW_REGISTER = NDE_ED_COURSES.map((course) => {
	const roles = ROLES[course.id] || { technicalRole: `${course.code} Level III` };
	return {
		courseId: course.id,
		stage: "pending",
		technicalRole: roles.technicalRole,
		safetyRole: roles.safetyRole,
		editorRole: "Arabic technical editor"
	};
});
var REVIEW_STAGE_LABEL = {
	pending: {
		ar: "مراجعة فنية معلّقة",
		en: "Technical review pending"
	},
	assigned: {
		ar: "مُعيَّن — بانتظار التوقيع",
		en: "Assigned — awaiting signature"
	},
	reviewed: {
		ar: "راجعها المستوى الثالث",
		en: "Level III reviewed"
	}
};
var CHECKSUM = /^[a-f0-9]{64}$/;
var ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
function validateReviewEntry(entry) {
	const errors = [];
	if (!entry.courseId) errors.push("courseId is required");
	if (!entry.technicalRole || !entry.editorRole) errors.push("roles must be named for every course");
	if (entry.stage === "pending") {
		if (entry.reviewer || entry.safetyReviewer || entry.reviewedAt || entry.checksum) errors.push("a pending review cannot carry a reviewer, date or checksum");
	}
	if (entry.stage === "assigned") {
		if (!entry.reviewer) errors.push("an assigned review needs a reviewer");
		if (!entry.assignedOn || !ISO_DATE.test(entry.assignedOn)) errors.push("an assigned review needs an ISO assignment date");
		if (entry.checksum) errors.push("an assigned review cannot carry a checksum before signature");
	}
	if (entry.stage === "reviewed") {
		if (!entry.reviewer) errors.push("a reviewed course needs a named reviewer");
		if (!entry.reviewedAt || !ISO_DATE.test(entry.reviewedAt)) errors.push("a reviewed course needs an ISO review date");
		if (!entry.checksum || !CHECKSUM.test(entry.checksum)) errors.push("a reviewed course needs the signed 64-hex checksum");
		if (entry.safetyRole && !entry.safetyReviewer) errors.push("a course with a safety role needs a safety reviewer");
	}
	return errors;
}
function reviewFor(courseId) {
	return NDE_ED_REVIEW_REGISTER.find((entry) => entry.courseId === courseId);
}
/** Checksum of a signed build, read from the generated EDB index when available. */
function checksumForCourse(index, courseId) {
	if (!index || !Array.isArray(index.books)) return void 0;
	return index.books.find((book) => book?.id === `edb-course-${courseId}`)?.checksum;
}
/** A signature in the register is only current for the exact published edition. */
function reviewedCourseIds(index, register = NDE_ED_REVIEW_REGISTER, now = /* @__PURE__ */ new Date()) {
	const day = now.toISOString().slice(0, 10);
	return new Set(register.filter((entry) => {
		if (entry.stage !== "reviewed" || validateReviewEntry(entry).length || !entry.reviewedAt) return false;
		const signedDate = /* @__PURE__ */ new Date(`${entry.reviewedAt}T00:00:00Z`);
		if (!Number.isFinite(signedDate.getTime()) || signedDate.toISOString().slice(0, 10) !== entry.reviewedAt || entry.reviewedAt > day) return false;
		return checksumForCourse(index, entry.courseId) === entry.checksum;
	}).map((entry) => entry.courseId));
}
//#endregion
//#region src/data/ndeEncyclopediaData.ts
var SYLLABUS_CHAPTERS = [
	{
		id: "chap-1",
		chapterNumber: 1,
		titleAr: "الباب الأول: الأسس العامة وفلسفة التقييم غير الإتلافي",
		titleEn: "Chapter 1: Fundamentals & Scope of NDT / NDE",
		descriptionAr: "المفاهيم التأسيسية للاختبار والتقييم، الفرق الجوهري بين الانقطاع والعيب، ومصفوفة اختيار الطريقة المثلى.",
		descriptionEn: "Foundations of NDT/NDE, discontinuity vs defect, code criteria, and method selection matrix.",
		badgeAr: "التأسيس والمفاهيم",
		badgeEn: "Scope & Intro",
		articleIds: ["intro-ndt-fundamentals"]
	},
	{
		id: "chap-2",
		chapterNumber: 2,
		titleAr: "الباب الثاني: العلوم والفيزياء التأسيسية لـ NDT",
		titleEn: "Chapter 2: Physics & Foundational Sciences",
		descriptionAr: "الكهرومغناطيسية، ميكانيكا الموجات الصوتية وقانون سنيل، فيزياء الإشعاع وتوليد الأشعة، البصريات والضوء، والخاصية الشعرية.",
		descriptionEn: "Electromagnetism, acoustic wave mechanics, radiation physics, optics, and capillary surface tension.",
		badgeAr: "الفيزياء والرياضيات",
		badgeEn: "Physics & Foundations",
		articleIds: [
			"sci-electricity-magnetism",
			"sci-wave-mechanics-acoustics",
			"sci-radiation-physics-decay",
			"sci-light-optics-vision",
			"sci-capillary-action-surface-tension"
		]
	},
	{
		id: "chap-3",
		chapterNumber: 3,
		titleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية (6 طرق)",
		titleEn: "Chapter 3: Primary NDT Inspection Methods",
		descriptionAr: "الموسوعات المتكاملة للفحص البصري VT، السوائل النافذة PT، الجسيمات المغناطيسية MT، الموجات فوق الصوتية UT، التصوير الإشعاعي RT، والتيارات الدوامية ET.",
		descriptionEn: "Comprehensive handbooks for VT, PT, MT, UT, RT, and ET.",
		badgeAr: "طرق الفحص الستة",
		badgeEn: "Core Methods",
		articleIds: [
			"method-vt-comprehensive",
			"method-pt-comprehensive",
			"method-mt-comprehensive",
			"method-ut-comprehensive",
			"method-rt-comprehensive",
			"method-et-comprehensive"
		]
	},
	{
		id: "chap-4",
		chapterNumber: 4,
		titleAr: "الباب الرابع: التقنيات الحديثة والمتقدمة (PAUT, TOFD, AE, LT, MFL)",
		titleEn: "Chapter 4: Advanced & Specialized NDT Technologies",
		descriptionAr: "مصفوفات الموجات الطورية، حيود زمن الرحلة للشقوق، الانبعاث الصوتي تحت الإجهاد، اختبارات التسرب، وتشتت الفيض المغناطيسي.",
		descriptionEn: "Phased Array UT, TOFD crack sizing, Acoustic Emission, Leak Testing, and MFL inspection.",
		badgeAr: "التقنيات المتقدمة",
		badgeEn: "Advanced NDT",
		articleIds: ["method-advanced-ndt"]
	},
	{
		id: "chap-5",
		chapterNumber: 5,
		titleAr: "الباب الخامس: علم المواد وهندسة التصنيع وتشكيل العيوب",
		titleEn: "Chapter 5: Materials Science, Metallurgy & Flaw Formation",
		descriptionAr: "البنى البلورية ومخطط Fe-C، عيوب السباكة والدرفلة، أطلس عيوب اللحام الشامل، وآليات التلف أثناء الخدمة طبقاً لمواصفة API 571.",
		descriptionEn: "Crystal structures, Fe-C phase diagram, casting and wrought flaws, weld defects, and API 571 in-service damage.",
		badgeAr: "المعادن والتصنيع",
		badgeEn: "Materials & Metallurgy",
		articleIds: [
			"mat-crystal-phases-iron-carbon",
			"mat-casting-forging-discontinuities",
			"mat-welding-discontinuities-catalog",
			"mat-damage-mechanisms"
		]
	},
	{
		id: "chap-6",
		chapterNumber: 6,
		titleAr: "الباب السادس: السلامة والوقاية الإشعاعية الصناعية المتقدمة",
		titleEn: "Chapter 6: Industrial Radiation Safety & ALARA",
		descriptionAr: "مبادئ ALARA، حسابات التدريع وطبقة نصف القيمة HVL، حدود الجرعات السنوية، والبروتوكول المعياري لطوارئ انحشار المصادر المشعة.",
		descriptionEn: "ALARA principles, shielding and HVL calculations, annual dose limits, and emergency source recovery procedures.",
		badgeAr: "السلامة الإشعاعية",
		badgeEn: "Radiation Protection",
		articleIds: ["rad-safety-alara-protection"]
	}
];
var ARTICLE_CHAPTER_MAP = {
	"intro-ndt-fundamentals": {
		chapterNumber: 1,
		lessonNumber: "1.1",
		chapterTitleAr: "الباب الأول: الأسس العامة وفلسفة التقييم غير الإتلافي",
		chapterTitleEn: "Chapter 1: Fundamentals & Scope of NDT"
	},
	"sci-electricity-magnetism": {
		chapterNumber: 2,
		lessonNumber: "2.1",
		chapterTitleAr: "الباب الثاني: العلوم والفيزياء التأسيسية لـ NDT",
		chapterTitleEn: "Chapter 2: Physics & Foundational Sciences"
	},
	"sci-wave-mechanics-acoustics": {
		chapterNumber: 2,
		lessonNumber: "2.2",
		chapterTitleAr: "الباب الثاني: العلوم والفيزياء التأسيسية لـ NDT",
		chapterTitleEn: "Chapter 2: Physics & Foundational Sciences"
	},
	"sci-radiation-physics-decay": {
		chapterNumber: 2,
		lessonNumber: "2.3",
		chapterTitleAr: "الباب الثاني: العلوم والفيزياء التأسيسية لـ NDT",
		chapterTitleEn: "Chapter 2: Physics & Foundational Sciences"
	},
	"sci-light-optics-vision": {
		chapterNumber: 2,
		lessonNumber: "2.4",
		chapterTitleAr: "الباب الثاني: العلوم والفيزياء التأسيسية لـ NDT",
		chapterTitleEn: "Chapter 2: Physics & Foundational Sciences"
	},
	"sci-capillary-action-surface-tension": {
		chapterNumber: 2,
		lessonNumber: "2.5",
		chapterTitleAr: "الباب الثاني: العلوم والفيزياء التأسيسية لـ NDT",
		chapterTitleEn: "Chapter 2: Physics & Foundational Sciences"
	},
	"method-vt-comprehensive": {
		chapterNumber: 3,
		lessonNumber: "3.1",
		chapterTitleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية",
		chapterTitleEn: "Chapter 3: Primary NDT Inspection Methods"
	},
	"method-pt-comprehensive": {
		chapterNumber: 3,
		lessonNumber: "3.2",
		chapterTitleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية",
		chapterTitleEn: "Chapter 3: Primary NDT Inspection Methods"
	},
	"method-mt-comprehensive": {
		chapterNumber: 3,
		lessonNumber: "3.3",
		chapterTitleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية",
		chapterTitleEn: "Chapter 3: Primary NDT Inspection Methods"
	},
	"method-ut-comprehensive": {
		chapterNumber: 3,
		lessonNumber: "3.4",
		chapterTitleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية",
		chapterTitleEn: "Chapter 3: Primary NDT Inspection Methods"
	},
	"method-rt-comprehensive": {
		chapterNumber: 3,
		lessonNumber: "3.5",
		chapterTitleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية",
		chapterTitleEn: "Chapter 3: Primary NDT Inspection Methods"
	},
	"method-et-comprehensive": {
		chapterNumber: 3,
		lessonNumber: "3.6",
		chapterTitleAr: "الباب الثالث: طرق الفحص غير الإتلافي الأساسية",
		chapterTitleEn: "Chapter 3: Primary NDT Inspection Methods"
	},
	"method-advanced-ndt": {
		chapterNumber: 4,
		lessonNumber: "4.1",
		chapterTitleAr: "الباب الرابع: التقنيات الحديثة والمتقدمة",
		chapterTitleEn: "Chapter 4: Advanced & Specialized NDT Technologies"
	},
	"mat-crystal-phases-iron-carbon": {
		chapterNumber: 5,
		lessonNumber: "5.1",
		chapterTitleAr: "الباب الخامس: علم المواد وهندسة التصنيع وتشكيل العيوب",
		chapterTitleEn: "Chapter 5: Materials Science, Metallurgy & Flaw Formation"
	},
	"mat-casting-forging-discontinuities": {
		chapterNumber: 5,
		lessonNumber: "5.2",
		chapterTitleAr: "الباب الخامس: علم المواد وهندسة التصنيع وتشكيل العيوب",
		chapterTitleEn: "Chapter 5: Materials Science, Metallurgy & Flaw Formation"
	},
	"mat-welding-discontinuities-catalog": {
		chapterNumber: 5,
		lessonNumber: "5.3",
		chapterTitleAr: "الباب الخامس: علم المواد وهندسة التصنيع وتشكيل العيوب",
		chapterTitleEn: "Chapter 5: Materials Science, Metallurgy & Flaw Formation"
	},
	"mat-damage-mechanisms": {
		chapterNumber: 5,
		lessonNumber: "5.4",
		chapterTitleAr: "الباب الخامس: علم المواد وهندسة التصنيع وتشكيل العيوب",
		chapterTitleEn: "Chapter 5: Materials Science, Metallurgy & Flaw Formation"
	},
	"rad-safety-alara-protection": {
		chapterNumber: 6,
		lessonNumber: "6.1",
		chapterTitleAr: "الباب السادس: السلامة والوقاية الإشعاعية الصناعية المتقدمة",
		chapterTitleEn: "Chapter 6: Industrial Radiation Safety & ALARA"
	}
};
var ENCYCLOPEDIA_ARTICLES = [
	{
		id: "intro-ndt-fundamentals",
		category: "introduction",
		categoryTitleAr: "مقدمة وفلسفة وتاريخ الاختبارات غير الإتلافية",
		categoryTitleEn: "Introduction & Philosophy of NDT",
		titleAr: "مدخل شامل لعلم وفلسفة الاختبارات غير الإتلافية (NDT / NDE / NDI)",
		titleEn: "Comprehensive Introduction to NDT, NDE & Structural Integrity",
		summaryAr: "المفاهيم التأسيسية للاختبار والتقييم غير الإتلافي، الفرق بين الانقطاع والعيب، دور الفحص في منع الكوارث وتمديد العمر الافتراضي ومصفوفة اختيار الطريقة.",
		summaryEn: "Foundational concepts of NDT/NDE, distinguishing discontinuity vs defect, disaster prevention, asset life extension, and method selection matrix.",
		badge: "Introduction & Scope",
		readTimeMin: 12,
		tags: [
			"NDT Intro",
			"Quality Control",
			"Asset Integrity",
			"Safety",
			"Method Selection"
		],
		sections: [{
			headingAr: "تعريف علم الاختبارات غير الإتلافية ومستوياته الثلاثة",
			headingEn: "Definition and the Three Tiers: NDT, NDI, NDE",
			contentAr: "الاختبارات غير الإتلافية (Nondestructive Testing - NDT) هي مجموعة من التقنيات الهندسية والفيزيائية المستخدمة لفحص واختبار المواد والوصلات والمكونات دون إحداث أي تغيير دائم أو تدمير في خواصها أو صلاحيتها للخدمة المستمرة.\nيتدرج العلم في ثلاثة مستويات:\n1. الاختبار (NDT - Testing): تطبيق الإجراء الفيزيائي للحصول على إشارات ودلالات (Indications).\n2. الفحص والتفتيش (NDI - Inspection): مقارنة الدلالات المسجلة بحدود ومعايير الكود لتحديد مدى قبولها أو رفضها.\n3. التقييم الهندسي الشامل (NDE - Evaluation): قياس حجم العيب ومكانه بدقة واستخدام ميكانيكا الكسر لتقييم العمر المتبقي وصلاحية المكون للخدمة (Fitness-for-Service FFS).",
			contentEn: "Nondestructive Testing (NDT) encompasses physical techniques to examine materials and components without impairing their future usefulness.\nThree progressive tiers exist:\n1. NDT (Testing): Applying the physical technique to produce indications.\n2. NDI (Inspection): Comparing indications against code acceptance standards to decide pass/fail.\n3. NDE (Evaluation): Sizing flaw geometry and using fracture mechanics to evaluate fitness-for-service and remaining operational lifespan.",
			keyPointsAr: [
				"الانقطاع (Discontinuity): أي تغير أو انقطاع في التركيب الفيزيائي أو المورفولوجي للمعدن.",
				"الدلالة (Indication): استجابة جهاز الفحص (صدى صوتي، تغير ألوان، ظل داكن على الفيلم) التي تتطلب فحصاً لمعرفة سببها.",
				"العيب (Defect): انقطاع يتجاوز حجمه أو خطورته حدود القبول المسموح بها في كود الإنشاء (ASME / AWS / API)، مما يستوجب الرفض والإصلاح."
			],
			keyPointsEn: [
				"Discontinuity: Any interruption in typical physical or metallurgical structure.",
				"Indication: A physical response or signal recorded by an NDT method requiring analysis.",
				"Defect: A discontinuity exceeding rejection limits of the governing engineering code, mandating repair or replacement."
			]
		}, {
			headingAr: "مصفوفة اختيار طريقة الفحص المثلى (Method Selection Matrix)",
			headingEn: "Method Selection Decision Matrix",
			contentAr: "لا توجد طريقة NDT واحدة قادرة على كشف كل العيوب في كل المواد؛ اختيار الطريقة يحكمه موقع العيب وطبيعة المادة:\n- الشروخ السطحية المفتوحة في أي مادة مصمتة غير مسامية: السوائل النافذة (PT).\n- الشروخ السطحية وتحت السطحية في الفولاذ الكربوني الحديدي: الجسيمات المغناطيسية (MT).\n- العيوب السطحية من خلال الدهان أو في أنابيب المبادلات الحرارية: التيارات الدوامية (ET).\n- العيوب الحجمية الداخلية (مسامية، خبث، نقص اختراق) وتوثيق الفيلم الدائم: التصوير الإشعاعي (RT).\n- العيوب المستوية الشديدة الخطورة (شروخ، نقص انصهار) مع تحديد العمق والحجم ثلاثي الأبعاد: الموجات فوق الصوتية (UT / PAUT / TOFD).",
			contentEn: "No single NDT method inspects every flaw in every material; method selection depends on flaw depth, orientation, and material properties:\n- Surface breaking flaws in nonporous materials: Liquid Penetrant (PT).\n- Surface and near-subsurface flaws in ferromagnetic steel: Magnetic Particle (MT).\n- Surface flaws through paint or heat exchanger tubing: Eddy Current (ET).\n- Internal volumetric voids with permanent record: Radiography (RT).\n- Planar cracks/fusion defects with 3D sizing: Ultrasonic Testing (UT / PAUT / TOFD).",
			keyPointsAr: ["الجمع بين طريقتين مكملتين (Complementary Methods) هو المعيار الهندسي في المشاريع الحرجة (مثل VT + MT للسطح مع PAUT + TOFD للحجم).", "التكلفة، توفر الوصول من جهة واحدة أو جهتين، ومخاطر السلامة الإشعاعية تحكم قرار اختيار الطريقة."],
			keyPointsEn: ["Combining complementary methods (e.g., surface MT + volumetric PAUT/TOFD) is standard practice for high-integrity components.", "Access constraints, single-side vs dual-side requirements, and radiation safety heavily influence method selection."]
		}],
		practicalInspectionTipsAr: ["راجع دائماً إجراء الفحص المعتمد (Written Procedure) المعتمد من قبل Level III قبل بدء التفتيش في الموقع.", "افصل بين خطوة كشف الدلالة (Detection) وخطوة تفسيرها (Interpretation) وخطوة تقييمها وقبولها (Evaluation) لتجنب الانحياز المبكر."],
		practicalInspectionTipsEn: ["Always verify you are working to an approved Level III procedure specific to the contract code edition.", "Maintain rigorous separation between detection, interpretation, and code evaluation to avoid premature diagnostic bias."],
		applicableCodes: [
			"ASNT SNT-TC-1A",
			"ISO 9712",
			"ASME Sec V",
			"API 577"
		]
	},
	{
		id: "sci-electricity-magnetism",
		category: "physics_science",
		categoryTitleAr: "فيزياء وعلوم الاختبارات غير الإتلافية",
		categoryTitleEn: "Physics & Science of NDT",
		titleAr: "الكهرباء والمغناطيسية وحلقة التخلفية المغناطيسية (B-H Curve)",
		titleEn: "Electricity, Magnetism & The Magnetic Hysteresis Loop (B-H Curve)",
		summaryAr: "الأساس الفيزيائي لاختبارات الجسيمات المغناطيسية MT والتيارات الدوامية ET، وسلوك النطاقات المغناطيسية وتشبع الفيرومغناطيسية.",
		summaryEn: "The foundational physics behind Magnetic Particle (MT) and Eddy Current (ET) testing, domain theory, and ferromagnetic saturation.",
		badge: "Physics Foundation",
		readTimeMin: 12,
		tags: [
			"Magnetism",
			"MT",
			"ET",
			"Hysteresis",
			"Permeability",
			"Flux Leakage"
		],
		sections: [{
			headingAr: "المجالات المغناطيسية ونظرية النطاقات (Domain Theory)",
			headingEn: "Magnetic Fields and Domain Theory",
			contentAr: "تتميز المواد الفيرومغناطيسية (كالحديد والكوبالت والنيكل ومعظم سبائك الصلب الكربوني) بوجود نطاقات مغناطيسية مجهرية (Magnetic Domains). في الحالة غير الممغنطة، تكون اتجاهات العزوم المغناطيسية لهذه النطاقات عشوائية مما يجعل المحصلة الكلية للمجال صفراً. عند تطبيق مجال مغناطيسي خارجي (H)، تصطف هذه النطاقات في اتجاه المجال الخارجي وتندمج جدرانها (Bloch Walls)، مما يولد فيضاً مغناطيسياً داخلياً كثيفاً (B).",
			contentEn: "Ferromagnetic materials (iron, cobalt, nickel, and carbon steels) consist of microscopic magnetic domains. In an unmagnetized state, their moments point randomly, canceling net magnetization. When an external field (H) is applied, domains rotate into alignment and expand, creating high internal magnetic flux density (B).",
			keyPointsAr: [
				"النفاذية المغناطيسية (μ = B / H) هي مقياس سهولة تدفق الخطوط المغناطيسية داخل المادة.",
				"الصلب عالي الكربون يمتلك نفاذية أقل وقوة قسرية (Coercive force) أعلى مقارنة بالحديد النقي.",
				"فوق درجة حرارة كوري (Curie Temperature ≈ 770°C للصلب)، تفقد المادة خاصيتها الفيرومغناطيسية وتتحول لبارامغناطيسية."
			],
			keyPointsEn: [
				"Magnetic permeability (μ = B / H) indicates how easily flux lines penetrate a material.",
				"High carbon steel has lower permeability and higher coercive force than soft iron.",
				"Above Curie temperature (~770°C for steel), ferromagnetism is completely lost."
			]
		}, {
			headingAr: "منحنى التخلفية المغناطيسية (Hysteresis Loop)",
			headingEn: "The Magnetic Hysteresis Loop",
			contentAr: "يمثل منحنى B-H العلاقة بين شدة المجال المطبق H وكثافة الفيض المغناطيسي الناتج B. عند زيادة H يصل المنحنى إلى نقطة التشبع المغناطيسي (Saturation). عند خفض H إلى الصفر، يتبقى جزء من المغناطيسية يسمى المغناطيسية المتبقية (Residual Magnetism أو Retentivity Br). ولإلغاء هذا الفيض يلزم تطبيق مجال عكسي يعادل القوة القسرية (Coercive Force Hc).",
			contentEn: "The B-H loop graphs induced flux density B against applied magnetizing force H. As H increases, the material reaches saturation. When H drops to zero, residual magnetism (Br) remains. Applying a reversed field equal to the coercive force (Hc) is required to reduce net flux to zero.",
			formula: "B = \\mu \\cdot H = \\mu_0 (H + M)",
			keyPointsAr: ["المواد ذات القوة القسرية العالية تتطلب جهداً كبيراً في إزالة المغنطة (Demagnetization).", "تسرب الفيض المغناطيسي (Magnetic Flux Leakage) عند الشروخ يحدث لأن هواء الشرخ يمتلك نفاذية مغناطيسية أقل بكثير من المعدن."],
			keyPointsEn: ["High coercivity steels require substantial demagnetization energy.", "Magnetic flux leakage occurs at cracks because air has drastically lower permeability than the surrounding metal."]
		}],
		practicalInspectionTipsAr: [
			"استخدم دائماً مؤشر اتجاه المجال (Pie Gauge أو QQI Shims) للتأكد من وصول كثافة الفيض للحد الأدنى (30 إلى 60 Gauss) واتجاهه المتعامد مع الشروخ المتوقعة.",
			"في الفحص بالمغنطة المتناوبة (AC Yoke)، يتركز الفيض في السطح (Skin Effect) مما يمنحه حساسية قصوى للشروخ السطحية الدقيقة وقدرة رفع 4.5 كجم (10 lbs).",
			"في الفحص بالتيار المستمر (DC / HWAC)، يخترق الفيض تحت السطح حتى 6 مم، ويتطلب فحص رفع للأذرع 18 كجم (40 lbs)."
		],
		practicalInspectionTipsEn: [
			"Always verify field adequacy and orientation using QQI shims or a Pie Gauge (target 30-60 Gauss perpendicular to anticipated flaw).",
			"AC Yokes concentrate flux on the outer surface (skin effect), yielding superior sensitivity for tight surface cracks (requires 10 lb dead-weight lift).",
			"DC / HWAC achieves subsurface penetration up to 6mm, requiring an 18 kg (40 lb) dead-weight lift test."
		],
		applicableCodes: [
			"ASME Sec V Art. 7",
			"ASTM E1444",
			"ASTM E709",
			"ISO 9934-1"
		]
	},
	{
		id: "sci-wave-mechanics-acoustics",
		category: "physics_science",
		categoryTitleAr: "فيزياء وعلوم الاختبارات غير الإتلافية",
		categoryTitleEn: "Physics & Science of NDT",
		titleAr: "ميكانيكا الموجات الصوتية وقوانين الانكسار والانعكاس (Snell’s Law)",
		titleEn: "Acoustic Wave Mechanics, Impedance & Refraction (Snell’s Law)",
		summaryAr: "السلوك الفيزيائي للموجات فوق الصوتية UT، أنماط الموجات (طولية، قصية، رايلي)، الممانعة الصوتية وقانون سنيل لتحويل الأنماط.",
		summaryEn: "Physics of ultrasonic waves, longitudinal vs shear vs surface modes, acoustic impedance, and Snell’s Law for mode conversion.",
		badge: "Acoustics & UT",
		readTimeMin: 14,
		tags: [
			"Acoustics",
			"Ultrasonics",
			"UT",
			"PAUT",
			"Snell Law",
			"Impedance"
		],
		sections: [
			{
				headingAr: "أنماط الموجات الصوتية وسرعاتها في المواد",
				headingEn: "Wave Modes and Velocities",
				contentAr: "الموجات فوق الصوتية هي موجات ميكانيكية تتطلب وسطاً مادياً للانتشار بتردد أعلى من 20 كيلوهرتز (وعادة بين 0.5 و15 ميجاهرتز في NDT). تنتشر الموجات بأنماط رئيسية:\n1. الموجات الطولية (Longitudinal / Compression): تهتز الجزيئات موازية لاتجاه انتشار الموجة، وتنتشر في المواد الصلبة والسوائل والغازات. سرعتها في الفولاذ الكربوني ≈ 5920 م/ث.\n2. الموجات القصية أو العرضية (Shear / Transverse): تهتز الجزيئات عمودياً على اتجاه الانتشار، وتنتشر فقط في المواد الصلبة لأن السوائل لا تتحمل إجهادات القص. سرعتها في الفولاذ ≈ 3240 م/ث (حوالي نصف السرعة الطولية).\n3. موجات رايلي السطحية (Rayleigh Waves): تنتشر على السطح بعمق يعادل طول موجي واحد λ، سرعتها ≈ 2980 م/ث في الفولاذ.\n4. موجات لامب (Lamb Waves): موجات صفائحية تنتشر في الألواح الرقيقة التي يقل سمكها عن بضعة أطوال موجية.",
				contentEn: "Ultrasonic waves are mechanical vibrations propagating above 20 kHz (typically 0.5-15 MHz in NDT). Primary wave modes:\n1. Longitudinal waves: Particle motion is parallel to wave direction; travels in solids, liquids, and gases (~5920 m/s in steel).\n2. Shear (transverse) waves: Particle motion is perpendicular to wave direction; travels only in solids (~3240 m/s in steel).\n3. Rayleigh (surface) waves: Confined to within 1 wavelength of the surface (~2980 m/s in steel).\n4. Lamb waves: Plate waves propagating in thin geometries.",
				formula: "\\lambda = \\frac{v}{f}",
				keyPointsAr: ["الطول الموجي λ هو المسافة بين قمتين متتاليتين؛ أصغر عيب يمكن كشفه نظرياً يساوي λ/2.", "التردد العالي (مثل 5 أو 10 MHz) يعطي طول موجي أقصر وقدرة تمييز (Resolution) أعلى، ولكنه يعاني من توهين أكبر في المواد ذات الحبيبات الكبيرة."],
				keyPointsEn: ["Wavelength λ is distance between wave peaks; theoretical smallest detectable flaw size is approximately λ/2.", "Higher frequencies yield shorter wavelengths and superior resolution, but suffer greater attenuation in coarse-grained materials."]
			},
			{
				headingAr: "الممانعة الصوتية (Acoustic Impedance) والانعكاس",
				headingEn: "Acoustic Impedance and Reflection",
				contentAr: "الممانعة الصوتية Z هي حاصل ضرب كثافة المادة في سرعة الصوت داخلها (Z = ρ · v). عندما تقابل الموجة حداً فاصلاً بين وسطين مختلفين في الممانعة (Z1 وZ2)، ينعكس جزء وينفذ الآخر. الفارق الهائل بين ممانعة الفولاذ (Z ≈ 45 × 10^6 kg/m²s) والهواء (Z ≈ 400 kg/m²s) يؤدي إلى انعكاس ما يقارب 100% من الطاقة الصوتية، ولهذا السبب يلزم استخدام وسيط اقتران (Couplant) كالجِل أو الزيت لإلغاء الهواء بين المسبار والقطعة.",
				contentEn: "Acoustic impedance Z is the product of density and acoustic velocity (Z = ρ · v). At an interface between two media, the reflection coefficient R depends on the impedance mismatch. The vast mismatch between steel (Z ~45 MRayls) and air (Z ~0.0004 MRayls) causes ~100% sound reflection, requiring liquid couplant to transmit sound.",
				formula: "R = \\left( \\frac{Z_2 - Z_1}{Z_2 + Z_1} \\right)^2, \\quad T = \\frac{4 Z_1 Z_2}{(Z_1 + Z_2)^2}",
				keyPointsAr: ["الشرخ الهوائي داخل المعدن يمثل عاكساً تاماً (100% Reflection) بسبب التفاوت الهائل في الممانعة.", "معامل النفاذ T يوضح نسبة الطاقة العابرة عبر الحد الفاصل."],
				keyPointsEn: ["An air-filled crack inside steel acts as a near-perfect 100% acoustic reflector.", "Transmission coefficient T represents sound energy transferred across the boundary."]
			},
			{
				headingAr: "قانون سنيل والانكسار والزوايا الحرجة (Snell’s Law)",
				headingEn: "Snell’s Law and Critical Angles",
				contentAr: "عندما تسقط موجة صوتية بزاوية مائلة على واجهة بين وسطين، ينكسر الصوت وتتغير زاويته طبقاً لنسبة السرعات. الزاوية الحرجة الأولى هي زاوية السقوط التي تنكسر عندها الموجة الطولية بزاوية 90° (مما يترك فقط موجات قصية في القطعة). والزاوية الحرجة الثانية هي زاوية السقوط التي تنكسر عندها الموجة القصية بزاوية 90° (مما يحولها لموجات رايلي سطحية). فحص اللحام بزوايا (45°، 60°، 70°) يُصمم في الإسفين البلاستيكي (Lucite/Perspex) بحيث يقع بين الزاويتين الحرجتين الأولى والثانية لضمان إنتاج موجة قصية نقية فقط دون تشويش من موجات طولية.",
				contentEn: "When sound strikes an interface at an oblique angle, refraction and mode conversion occur per Snell’s Law. First critical angle is when refracted longitudinal wave reaches 90° (leaving only shear waves in the steel). Second critical angle is when shear wave reaches 90° (converting to Rayleigh surface waves). Angle beam wedges (45°, 60°, 70°) are engineered between the 1st and 2nd critical angles to generate pure shear waves.",
				formula: "\\frac{\\sin \\theta_1}{v_1} = \\frac{\\sin \\theta_2}{v_2}",
				keyPointsAr: ["الزاوية الحرجة الأولى لإسفين البليكسيجلاس على الفولاذ ≈ 27.5°.", "الزاوية الحرجة الثانية لإسفين البليكسيجلاس على الفولاذ ≈ 57.5°."],
				keyPointsEn: ["First critical angle for acrylic on carbon steel is ~27.5°.", "Second critical angle for acrylic on carbon steel is ~57.5°."]
			}
		],
		practicalInspectionTipsAr: ["احسب مسافة الحقل القريب (Near Field N = D²·f / 4v) وتذكر أن التقييم الكمي لحجم العيب لا يمكن الاعتماد عليه داخل الحقل القريب بسبب التذبذبات الشديدة في ضغط الصوت.", "افصل دائماً صدى جذر اللحام الهندسي (Root Geometry Echo) عن صدى نقص الاختراق (Lack of Penetration) بحساب مسار الصوت والمسافة السطحية بدقة."],
		practicalInspectionTipsEn: ["Calculate near field distance (N = D²f / 4v); quantitative amplitude evaluation is unreliable inside the near zone due to sound pressure fluctuations.", "Differentiate geometrical root echoes from lack of penetration by rigorously calculating sound path and surface projection distance."],
		applicableCodes: [
			"ASME Sec V Art. 4",
			"AWS D1.1 Clause 8",
			"ISO 17640",
			"API 1104 Sec 9"
		]
	},
	{
		id: "sci-radiation-physics-decay",
		category: "physics_science",
		categoryTitleAr: "فيزياء وعلوم الاختبارات غير الإتلافية",
		categoryTitleEn: "Physics & Science of NDT",
		titleAr: "فيزياء الإشعاع وتوليد الأشعة السينية والنظائر المشعة (X-Ray & Gamma)",
		titleEn: "Radiation Physics, X-Ray Generation & Radioisotopes (Gamma)",
		summaryAr: "طبيعة الأشعة الكهرومغناطيسية المؤينة، أنبوب الأشعة السينية، طاقة وتلاشي النظائر (Ir-192, Co-60, Se-75)، وقوانين التوهين والتربيع العكسي.",
		summaryEn: "Physics of ionizing electromagnetic radiation, X-ray generation, gamma isotope decay, Beer-Lambert attenuation, and the Inverse Square Law.",
		badge: "Radiation Physics",
		readTimeMin: 15,
		tags: [
			"Radiography",
			"RT",
			"X-Ray",
			"Gamma",
			"Inverse Square Law",
			"Safety"
		],
		sections: [
			{
				headingAr: "توليد الأشعة السينية (X-Ray Generation)",
				headingEn: "X-Ray Generation Mechanics",
				contentAr: "تتولد الأشعة السينية عند اصطدام إلكترونات عالية السرعة منبعثة من مهبط مسخن (Cathode) بمصعد من مادة ذات عدد ذري مرتفع كالتنجستن (Tungsten Anode). ينتج عن هذا الاصطدام نوعان من الإشعاع:\n1. إشعاع الكبح (Bremsstrahlung / Braking Radiation): ينتج عند تباطؤ الإلكترونات بالقرب من نواة ذرة التنجستن، ويشكل الطيف المستمر للأشعة السينية (Continuous Spectrum).\n2. الإشعاع المميز (Characteristic Radiation): ينتج عند اقتلاع إلكترون من المدارات الداخلية (مثل K-Shell) وهبوط إلكترون من مدار أعلى لشغل الفراغ، مما يطلق فوتوناً بطاقة محددة تميز عنصر الهدف.",
				contentEn: "X-rays are generated when high-energy electrons accelerated from a heated cathode filament bombard a refractory tungsten anode. Two radiation types emerge:\n1. Bremsstrahlung (Continuous spectrum): Generated as incoming electrons are decelerated by the electric field of tungsten nuclei.\n2. Characteristic X-rays: Produced when an incoming electron ejects an inner-shell electron (K-shell), and an outer electron drops in, emitting a photon of precise elemental energy.",
				keyPointsAr: ["جهد الأنبوب بالكيلوفولت (kVp) يتحكم في طاقة وقدرة اختراق الأشعة (Radiation Quality).", "تيار الأنبوب بالميلي أمبير وزمن التعريض (mA · s) يتحكمان في كمية وكثافة الفوتونات المنبعثة (Radiation Quantity)."],
				keyPointsEn: ["Tube voltage (kVp) dictates photon energy and penetrating power (Radiation Quality).", "Tube current and exposure time (mAs) control photon flux and beam intensity (Radiation Quantity)."]
			},
			{
				headingAr: "النظائر المشعة الصناعية وخصائصها (Gamma Ray Isotopes)",
				headingEn: "Industrial Radioisotopes and Properties",
				contentAr: "تنتج أشعة جاما عن التحلل التلقائي لنواة ذرات النظائر المشعة غير المستقرة. النظائر الأكثر استخداماً في الفحص الصناعي:\n1. إيريديوم 192 (Ir-192): عمر النصف 73.8 يوماً، طاقة الفوتونات 0.31 - 0.61 MeV، مثالي لسمك الفولاذ بين 12 و65 مم. ثابت الجرعة RHM = 0.48 R/h عند متر لكل كوري.\n2. كوبالت 60 (Co-60): عمر النصف 5.27 سنة، طاقة فوتونات عالية جداً (1.17 و1.33 MeV)، يستخدم للأجزاء السميكة جداً من 50 إلى 200 مم. ثابت الجرعة RHM = 1.30 R/h.\n3. سيلينيوم 75 (Se-75): عمر النصف 119.8 يوماً، طاقة منخفضة إلى متوسطة (0.066 - 0.40 MeV)، ممتاز للأنابيب الرقيقة والصلب الأوستنيتي من 4 إلى 30 مم.",
				contentEn: "Gamma rays are emitted from unstable atomic nuclei undergoing radioactive decay. Core industrial isotopes:\n1. Iridium-192 (Ir-192): Half-life 73.8 days; photon energy 0.31-0.61 MeV; steel range 12-65mm; RHM = 0.48 R/h at 1m per Ci.\n2. Cobalt-60 (Co-60): Half-life 5.27 years; high energy 1.17 & 1.33 MeV; steel range 50-200mm; RHM = 1.30 R/h.\n3. Selenium-75 (Se-75): Half-life 119.8 days; soft-to-medium energy 0.066-0.40 MeV; ideal for thin-wall piping 4-30mm.",
				formula: "A_t = A_0 \\cdot e^{-\\lambda t} = A_0 \\cdot (0.5)^{t / T_{1/2}}",
				keyPointsAr: ["النشاط الإشعاعي يقاس بالكوري (Curie Ci) أو البيكرل (Becquerel Bq حيث 1 Ci = 3.7 × 10^10 Bq).", "عمر النصف T1/2 هو الزمن اللازم لتناقص النشاط الإشعاعي إلى النصف."],
				keyPointsEn: ["Activity is measured in Curies (Ci) or Becquerels (Bq, 1 Ci = 37 GBq).", "Half-life T1/2 is the elapsed time for source activity to decay by 50%."]
			},
			{
				headingAr: "قوانين التوهين والتربيع العكسي وعدم الحدة الهندسية",
				headingEn: "Attenuation Laws, Inverse Square & Geometric Unsharpness",
				contentAr: "تخضع شدة الإشعاع لقانون بير-لامبرت (Beer-Lambert Law) حيث تتناقص الشدة أسياً مع السمك، وقيمة النصف (HVL) هي سمك المادة الذي يقلل شدة الإشعاع إلى النصف (HVL للفولاذ مع الإيريديوم-192 ≈ 12.5 مم). وقانون التربيع العكسي ينص على أن شدة الإشعاع تتناسب عكسياً مع مربع المسافة من المصدر.\nكما تحسب عدم الحدة الهندسية (Geometric Unsharpness Ug) من حاصل ضرب حجم البؤرة F في المسافة بين الجسم والفيلم d مقسوماً على مسافة المصدر من الجسم D.",
				contentEn: "Radiation intensity attenuates exponentially per Beer-Lambert law. Half-Value Layer (HVL) is the absorber thickness reducing intensity by 50% (~12.5 mm steel for Ir-192). The Inverse Square Law states intensity drops inversely with distance squared. Geometric unsharpness Ug governs boundary penumbra blur.",
				formula: "I = I_0 \\cdot e^{-\\mu x}, \\quad \\frac{I_1}{I_2} = \\frac{d_2^2}{d_1^2}, \\quad U_g = \\frac{F \\cdot d}{D}",
				keyPointsAr: ["قيمة العُشر (TVL) هي السمك اللازم لتخفيض الإشعاع إلى 10% (TVL = 3.32 × HVL).", "الحد الأقصى المسموح لعدم الحدة الهندسية Ug في ASME Sec V هو 0.51 مم للسمك أقل من 50 مم."],
				keyPointsEn: ["Tenth-Value Layer (TVL) reduces radiation to 10% (TVL = 3.32 × HVL).", "ASME Sec V limits maximum geometric unsharpness Ug to 0.51mm (0.020 in) for thickness under 50mm."]
			}
		],
		practicalInspectionTipsAr: ["طبق قاعدة الأمان الذهبية: الزمن (Time)، المسافة (Distance)، التدريع (Shielding) لتقليل الجرعة الإشعاعية التراكمية طبقاً لمبدأ ALARA.", "تأكد من استخدام سلك مؤشر جودة الصورة (IQI Wire) المناسب للسمك، وظهور السلك المطلوب بكثافة بصرية بين 1.8 و4.0 على الفيلم طبقاً لـ ASME Sec V Art. 2."],
		practicalInspectionTipsEn: ["Enforce the radiation safety triad: Time, Distance, and Shielding to keep personal exposure As Low As Reasonably Achievable (ALARA).", "Verify designated essential IQI wire is visible and radiographic film optical density is within 1.8 to 4.0 per ASME Sec V Art. 2."],
		applicableCodes: [
			"ASME Sec V Art. 2",
			"ISO 17636-1/2",
			"AWS D1.1 Clause 8",
			"10 CFR Part 34"
		]
	},
	{
		id: "sci-light-optics-vision",
		category: "physics_science",
		categoryTitleAr: "فيزياء وعلوم الاختبارات غير الإتلافية",
		categoryTitleEn: "Physics & Science of NDT",
		titleAr: "فيزياء الضوء والبصريات وحدّة الإبصار في الفحص البصري VT",
		titleEn: "Light, Optical Physics & Visual Acuity in Visual Testing (VT)",
		summaryAr: "مستويات الإضاءة المطلوبة (لوكس وشمعة/قدم)، الإضاءة المائلة لكشف الشروخ، حدة الإبصار Snellen وJaeger، واختبار عمى الألوان.",
		summaryEn: "Required illuminance levels (Lux and Foot-candles), grazing angle lighting, visual acuity (Jaeger J1/J2), and Ishihara color testing.",
		badge: "Light & Optics",
		readTimeMin: 10,
		tags: [
			"Visual Testing",
			"VT",
			"Lighting",
			"Lux",
			"Vision Acuity",
			"Jaeger"
		],
		sections: [{
			headingAr: "القياس الضوئي والإضاءة الدنيا في موقع الفحص",
			headingEn: "Photometry and Minimum Illuminance Standards",
			contentAr: "يعتمد الفحص البصري الهندسي على جودة الإضاءة وخط النظر. وحدة شدة الإضاءة هي اللوكس (Lux) أو الشمعة-قدم (Foot-candle حيث 1 fc ≈ 10.76 Lux). تشترط المواصفات القياسية (ASME Section V Art. 9 وAWS D1.1) ألا تقل شدة الإضاءة على السطح المفحوص عن 1000 لوكس (100 foot-candles) للفحوص الدقيقة والحرجة، وتسمح بحد أدنى 500 لوكس للفحوصات العامة. يجب معايرة مقياس شدة الضوء (Light Meter) سنوياً على الأقل.",
			contentEn: "Visual testing depends on lighting quality and line of sight. Illuminance is measured in Lux or Foot-candles (1 fc ~10.76 Lux). ASME Sec V Art. 9 and AWS D1.1 require minimum 1000 Lux (100 fc) on the inspection surface for critical evaluation, and minimum 500 Lux for general work. Light meters require annual calibration.",
			keyPointsAr: [
				"زاوية النظر: يجب ألا تقل زاوية رؤية المفتش عن السطح عن 30 درجة.",
				"مسافة الفحص: يجب ألا تزيد مسافة العين عن السطح المفحوص عن 600 مم (24 بوصة).",
				"الإضاءة المائلة (Grazing Angle Lighting): تسليط الضوء بزاوية حادة (5° إلى 25°) يبرز التضاريس والخدوش والشروخ الدقيقة بفضل الظلال المتكونة."
			],
			keyPointsEn: [
				"Viewing angle must not be less than 30° to the examination surface.",
				"Maximum viewing distance must not exceed 600 mm (24 inches).",
				"Glancing / oblique lighting (5° to 25°) reveals tight cracks by creating distinct shadow relief."
			]
		}, {
			headingAr: "متطلبات حدة الإبصار والتأهيل الطبي للمفتشين",
			headingEn: "Visual Acuity and Medical Qualification",
			contentAr: "تشترط معايير ASNT SNT-TC-1A وISO 9712 اجتياز مفتش الاختبارات غير الإتلافية لاختبارات سنوية لحدة الإبصار القريب (Near Vision Acuity) باستخدام لوحة جاجر (Jaeger J1 أو J2 على مسافة لا تقل عن 12 بوصة) أو مكافئاتها بنظارة أو بدونها. كما تشترط فحص تمييز الألوان (Color Contrast & Discrimination) كل 3 إلى 5 سنوات باستخدام لوحات إيشيهارا (Ishihara 24/38 Plates) لضمان القدرة على تمييز صبغات PT ومؤشرات MT.",
			contentEn: "ASNT SNT-TC-1A and ISO 9712 mandate annual near-vision examination with Jaeger J1 or J2 text at >=12 inches (with or without corrective lenses). Color differentiation must be retested every 3-5 years using Ishihara pseudo-isochromatic plates to verify ability to distinguish dye penetrant indications.",
			keyPointsAr: ["يجب إعادة فحص الإبصار فوراً إذا شعر المفتش بأي تغير في الرؤية.", "المناظير البصرية (Borescopes, Fiberscopes, Videoscopes) تستخدم للفحص غير المباشر (Remote Visual Inspection - RVI) للمناطق المعزولة داخل التوربينات والمبادلات."],
			keyPointsEn: ["Vision must be retested immediately if the inspector experiences vision changes.", "Rigid and flexible borescopes / videoscopes provide Remote Visual Inspection (RVI) for heat exchanger tubes and turbine internals."]
		}],
		practicalInspectionTipsAr: ["استخدم أدوات قياس محددة ومعايرة: مقياس كامبريدج (Cambridge Gage)، ومقياس فرق المحاذاة (Hi-Lo Gage) لقياس نقص المحاذاة وارتفاع غطاء اللحام وعمق الحفر السفلي (Undercut).", "لا تحكم بالعين المجردة أبداً على عيب شكلي؛ استخدم المقياس وسجل القيمة بالمليمتر وراجع معيار القبول المحدد في الكود."],
		practicalInspectionTipsEn: ["Use calibrated mechanical gauges: Cambridge Weld Gauge and Hi-Lo Gauge to measure weld reinforcement, misalignment, and undercut depth.", "Never estimate defect dimensions by unassisted eye; measure in millimeters and evaluate against the governing code criteria."],
		applicableCodes: [
			"ASME Sec V Art. 9",
			"AWS D1.1 Clause 8",
			"ISO 17637",
			"SNT-TC-1A / ISO 9712"
		]
	},
	{
		id: "sci-capillary-action-surface-tension",
		category: "physics_science",
		categoryTitleAr: "فيزياء وعلوم الاختبارات غير الإتلافية",
		categoryTitleEn: "Physics & Science of NDT",
		titleAr: "الخاصية الشعرية والتوتر السطحي في اختبار السوائل النافذة PT",
		titleEn: "Capillary Action, Surface Tension & Contact Angle in Penetrant Testing (PT)",
		summaryAr: "القوى الفيزيائية الحاكمة لاختراق السوائل النافذة في الشروخ السطحية، زاوية التلامس، معادلة واشبورن، ودور المظهر في سحب السائل.",
		summaryEn: "Physics governing liquid penetrant entry into surface flaws, wetting phenomena, contact angle, Washburn’s equation, and developer blotting.",
		badge: "Fluid Dynamics & PT",
		readTimeMin: 11,
		tags: [
			"PT",
			"Capillary Action",
			"Surface Tension",
			"Wetting",
			"Contact Angle",
			"AMS 2644"
		],
		sections: [{
			headingAr: "البلل وزاوية التلامس (Wetting and Contact Angle)",
			headingEn: "Wetting Ability and Contact Angle",
			contentAr: "تعتمد طريقة السائل النافذ PT كلياً على قدرة السائل على بلل السطح والدخول في الشقوق الدقيقة المفتوحة على السطح بفعل الخاصية الشعرية (Capillary Action). زاوية التلامس θ هي الزاوية المقاسة بين سطح السائل وسطح المعدن. لكي يعتبر السائل مبللاً ممتازاً، يجب أن تكون زاوية التلامس حادة جداً وتفضل أن تقترب من الصفر (θ < 10°). التوتر السطحي المنخفض للسائل مع طاقة سطحية عالية للمعدن النظيف يسمحان للسائل بالزحف والدخول في شروخ مجهرية يقل عرضها عن 1 ميكرومتر.",
			contentEn: "Liquid Penetrant Testing relies on a fluid’s capability to wet a solid surface and enter micro-flaws via capillary action. Contact angle θ between liquid and solid determines wetting; optimal penetrants feature contact angles approaching zero (θ < 10°). Low liquid surface tension combined with high solid surface energy enables penetrant to enter cracks narrower than 1 micron.",
			formula: "\\Delta P = \\frac{2 \\gamma \\cos \\theta}{r}, \\quad l^2 = \\frac{\\gamma \\cdot r \\cdot t \\cdot \\cos \\theta}{2 \\eta}",
			keyPointsAr: ["معادلة واشبورن (Washburn Equation) توضح أن عمق دخول السائل l يتناسب طردياً مع التوتر السطحي γ ونصف قطر الفتحة r وزمن المكوث t، وعكسياً مع اللزوجة η.", "اللزوجة العالية تبطئ دخول السائل، ولذلك تتطلب الشروخ الدقيقة جداً زمناً أطول للمكوث (Dwell Time)."],
			keyPointsEn: ["Washburn’s equation demonstrates penetration depth l increases with surface tension γ, flaw width r, and dwell time t, and decreases with viscosity η.", "Higher viscosity slows capillary penetration, necessitating longer dwell times for tight defects."]
		}, {
			headingAr: "آلية عمل المظهر (Developer Blotting Action)",
			headingEn: "Developer Blotting Action and Indication Bleed-Out",
			contentAr: "بعد إزالة السائل النافذ الزائد من على السطح وتجفيف القطعة، يطبق المظهر (Developer). يعمل المظهر كوسط مسامي ذي مساحات بينية دقيقة تمارس قوة شعرية عكسية تسحب السائل النافذ المحتجز داخل الشرخ إلى السطح (Blotting Effect). انتشار السائل داخل المظهر يضاعف العرض الظاهري للدلالة (Bleed-out)، مما يحول شرخاً مجهرياً غير مرئي عرضه 1 ميكرومتر إلى دلالة مرئية واضحة بعرض 1 إلى 2 مم.",
			contentEn: "After excess penetrant removal and drying, developer is applied. The developer particles form a fine porous matrix exerting reverse capillary suction, drawing entrapped penetrant out of the defect (blotting effect). The resulting lateral bleed-out magnifies a 1-micron crack into a visible 1-2 mm indication.",
			keyPointsAr: ["المظهر غير المائي (Form d / Form e Nonaqueous) هو الأكثر حساسية لأن المذيب يتبخر تاركاً طبقة مسامية نشطة جداً.", "الطبقة السميكة جداً من المظهر تخفي الدلالات الدقيقة وتمنع ظهورها؛ يجب أن يكون الرش خفيفاً ومتجانساً كطبقة ضبابية بيضاء شفافة."],
			keyPointsEn: ["Nonaqueous solvent developers (Form d / e) offer maximum sensitivity as evaporating solvent leaves an exceptionally active capillary blotting layer.", "Excessively heavy developer masks faint indications; application should be a light, translucent uniform dusting."]
		}],
		practicalInspectionTipsAr: ["التنظيف المسبق هو أهم خطوة: الصدأ، الزيوت، الكربون، أو آثار التجليخ المسدودة تمنع السائل من دخول الشرخ وتعطي نتيجة سلبية كاذبة.", "في الفحص الفلوري (Type I)، تحقق دائماً من شدة الضوء الأسود UV-A: يجب ألا تقل عن 1000 µW/cm² عند مسافة 15 بوصة (38 سم)، مع إظلام للمكان يقل فيه الضوء الأبيض عن 20 لوكس."],
		practicalInspectionTipsEn: ["Pre-cleaning is paramount: grease, paint, scale, and smeared metal prevent penetrant entry, causing false-negative evaluations.", "In fluorescent testing (Type I), ensure UV-A blacklight intensity >=1000 µW/cm² at 15 inches with ambient white light kept under 20 Lux."],
		applicableCodes: [
			"ASME Sec V Art. 6",
			"ASTM E1417",
			"ASTM E165",
			"ISO 3452-1",
			"AMS 2644"
		]
	},
	{
		id: "method-vt-comprehensive",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "الموسوعة الشاملة للفحص البصري والهندسي المباشر وغير المباشر (VT & RVI)",
		titleEn: "Comprehensive Visual Testing (VT) & Remote Visual Inspection (RVI)",
		summaryAr: "التقنية الأساسية الأولى في NDT: فحص الأبعاد، قراءة المحاذاة، استخدام المناظير الصلبة والمرنة (Borescopes)، وفحص الوصلات طبقا لـ AWS D1.1 وASME.",
		summaryEn: "The primary foundation of all NDT: dimensional verification, alignment gauges, rigid/flexible borescopes, and weld acceptance per AWS D1.1 and ASME.",
		badge: "VT Methodology",
		readTimeMin: 14,
		tags: [
			"VT",
			"RVI",
			"Borescopes",
			"Welding Inspection",
			"Cambridge Gauge"
		],
		sections: [{
			headingAr: "الفحص المباشر وغير المباشر (Direct vs Remote Visual Inspection)",
			headingEn: "Direct Visual vs Remote Visual Inspection (RVI)",
			contentAr: "يقسم الفحص البصري إلى نوعين رئيسيين:\n1. الفحص البصري المباشر (Direct VT): يتم عندما يكون خط الرؤية متاحاً للعين بزاوية لا تقل عن 30° ومسافة لا تزيد عن 600 مم (24 بوصة).\n2. الفحص البصري غير المباشر (Remote Visual Inspection - RVI): يطبق عندما تكون الأجزاء الداخلية محصورة أو خطرة (كالريش الداخلية لتوربينات الغاز، أنابيب المبادلات الحرارية، والأوعية المغلقة). تُستخدم أدوات متقدمة تشمل:\n - المناظير الصلبة (Rigid Borescopes): عدسات زجاجية تنقل صورة عالية الدقة للأنابيب المستقيمة.\n - المناظير المرنة (Fiberscopes): ألياف بصرية كوارتزية تسمح بالتوجيه عبر المسارات المنحنية.\n - مناظير الفيديو الرقمية (Videoscopes): كاميرات دقيقة مع مستشعر CCD/CMOS وإضاءة LED وتوجيه رباعي المحاور مع قياس ثلاثي الأبعاد بالليزر (Phase Dot 3D Measurement).",
			contentEn: "VT is categorized into two modalities:\n1. Direct Visual Inspection: Conducted when line of sight is unobstructed within 600mm (24 in) and >=30° viewing angle.\n2. Remote Visual Inspection (RVI): Deployed for inaccessible internals (gas turbine blading, boiler tubes, reactors) utilizing:\n - Rigid Borescopes: High-resolution optical train for straight cavities.\n - Fiberscopes: Flexible quartz fiber-optic bundles for tortuous conduits.\n - Videoscopes: Tip-mounted CCD/CMOS micro-sensors with articulating steering and laser 3D defect sizing.",
			keyPointsAr: ["يجب معايرة مقياس شدة الضوء للتأكد من توفر 1000 لوكس كحد أدنى.", "التقاط الصور الرقمية يجب أن يتضمن مقياس مرجعي معروف الأبعاد لتحديد الحجم الحقيقي للدلالة."],
			keyPointsEn: ["Calibrate photometer to ensure >=1000 Lux on inspection surfaces.", "Digital image capture must include calibrated optical scaling reference."]
		}, {
			headingAr: "أدوات القياس الميكانيكية ومعايير هندسة الوصلة",
			headingEn: "Mechanical Gauging & Joint Geometry Criteria",
			contentAr: "يتطلب الفحص البصري أدوات متخصصة لمعايرة أبعاد الوصلات:\n- مقياس كامبريدج (Cambridge Weld Gauge): يقاس به زاوية الشطفة، ارتفاع غطاء اللحام، عمق الحفر السفلي (Undercut)، وحجم لحام الزاوية (Fillet Weld Throat).\n- مقياس فرق المحاذاة (Hi-Lo Gauge): يقاس به الفارق في المحاذاة الداخلية بين أنبوبين قبل اللحام وبعده، وفجوة الجذر (Root Gap).\n- محددات التباين والعدسات المكبرة (Magnifiers 2x-10x): لكشف الشروخ الشعرية والخدوش السطحية.",
			contentEn: "Mechanical gauges quantify weld profile metrics:\n- Cambridge Weld Gauge: Measures bevel prep angle, reinforcement height, undercut depth, and fillet throat.\n- Hi-Lo Gauge: Quantifies internal/external pipe wall offset and root gap spacing.\n- Optical comparators and 2x-10x magnifiers: Resolve micro-cracking and root crevices.",
			keyPointsAr: ["ASME B31.3 يمنع أي شرخ أو نقص انصهار أو نقص اختراق في الخدمة الدورية الشديدة (Severe Cyclic).", "الحفر السفلي (Undercut) المسموح به في AWS D1.1 للهياكل المحملة استاتيكياً لا يتجاوز 1 مم للسمك حتى 25 مم."],
			keyPointsEn: ["ASME B31.3 specifies zero allowable tolerance for cracks, LOF, or LOP in severe cyclic piping.", "AWS D1.1 restricts undercut depth to <=1mm for statically loaded structures up to 25mm thickness."]
		}],
		practicalInspectionTipsAr: ["نظف سطح اللحام بفرشاة سلكية من الخبث وطرطشة اللحام (Weld Spatter) قبل الحكم على المظهر؛ الطرطشة قد تعطي انطباعاً خادعاً بوجود عيوب.", "سجل قياسات الحفر السفلي ومحاذاة Hi-Lo في تقرير الفحص بالأرقام الملموسة وليس بكلمات وصفية عامة مثل \"مقبول\" أو \"لحام جيد\"."],
		practicalInspectionTipsEn: ["Mechanically wire-brush interpass slag and spatter prior to visual acceptance; spatter can mask critical toe cracking.", "Record Hi-Lo and undercut metrics in quantitative millimeters rather than generic subjective statements."],
		applicableCodes: [
			"ASME Sec V Art. 9",
			"AWS D1.1 Clause 8",
			"ISO 17637",
			"API 1104 Sec 9"
		]
	},
	{
		id: "method-pt-comprehensive",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "الموسوعة الشاملة لاختبار السوائل النافذة PT والتصنيف الدولي AMS 2644",
		titleEn: "Comprehensive Liquid Penetrant Testing (PT) & AMS 2644 Standard",
		summaryAr: "الكشف عن الشروخ السطحية المفتوحة: مقارنة السائل الفلوري والملون، الطرق الأربعة A وB وC وD، أشكال المظهر ومستويات الحساسية.",
		summaryEn: "Surface-breaking flaw detection: Fluorescent vs Visible, Methods A through D, developer forms, sensitivity levels, and dwell parameters.",
		badge: "PT Methodology",
		readTimeMin: 15,
		tags: [
			"PT",
			"AMS 2644",
			"Fluorescent",
			"Solvent Removable",
			"Water Washable"
		],
		sections: [{
			headingAr: "تصنيف أنظمة السوائل النافذة طبقاً للمواصفة القياسية AMS 2644",
			headingEn: "AMS 2644 / ASTM E1417 System Classifications",
			contentAr: "تصنف السوائل النافذة هندسياً طبقاً لمواصفة الفضاء AMS 2644 إلى:\n1. النوع (Type):\n - Type I: سائل نافذ فلوري (Fluorescent) يفحص تحت الضوء فوق البنفسجي UV-A (365 nm)، وهو الأعلى حساسية عالمياً.\n - Type II: سائل نافذ ملون مرئي (Visible / Red Dye) يفحص تحت الضوء الأبيض الطبيعي.\n2. طريقة إزالة السائل الزائد (Method):\n - Method A: قابل للغسل بالماء مباشرة (Water Washable) يحتوي على مستحلب مدمج.\n - Method B: ما بعد الاستحلاب الزيتي (Post-Emulsified Lipophilic).\n - Method C: قابل للإزالة بالمذيبات العضوية (Solvent Removable) وهو الأكثر شيوعاً في الفحوصات الميدانية.\n - Method D: ما بعد الاستحلاب المائي (Post-Emulsified Hydrophilic).\n3. مستويات الحساسية للفلوري (Sensitivity Levels):\n - Level 1/2: حساسية منخفضة جداً.\n - Level 1: حساسية منخفضة.\n - Level 2: حساسية متوسطة.\n - Level 3: حساسية عالية.\n - Level 4: حساسية فائقة (Ultra-High) لأجزاء التوربينات الجوية وتطبيقات الفضاء.",
			contentEn: "AMS 2644 categorizes penetrant systems:\n1. Type:\n - Type I: Fluorescent penetrant inspected under UV-A (365 nm); benchmark sensitivity.\n - Type II: Visible dye inspected under white light (>=1000 Lux).\n2. Removal Method:\n - Method A: Water-washable (built-in emulsifier).\n - Method B: Post-emulsified lipophilic.\n - Method C: Solvent removable (standard field inspection kit).\n - Method D: Post-emulsified hydrophilic.\n3. Fluorescent Sensitivity Levels: Level 1/2 (Ultra-low) up to Level 4 (Ultra-high for aerospace blading).",
			keyPointsAr: ["أشكال المظهر (Developer Forms): Form a (بودرة جافة)، Form b (قابل للذوبان بالماء)، Form c (معلق مائي)، Form d (غير مائي للملون والفلوري)، Form e (غير مائي للصبغة المرئية).", "درجة حرارة الفحص المعتمدة: بين 4°C و52°C (40°F إلى 125°F)."],
			keyPointsEn: ["Developer Forms: Form a (Dry powder), b (Water soluble), c (Water suspendible), d/e (Nonaqueous solvent suspension).\nStandard temperature window: 4°C to 52°C (40°F to 125°F)."]
		}, {
			headingAr: "الخطوات الست الإلزامية لتنفيذ اختبار PT",
			headingEn: "The Six Mandatory Steps of PT Processing",
			contentAr: "1. التنظيف المسبق والتجفيف (Pre-cleaning & Drying): إزالة الزيوت والشحوم بالتنظيف بالمذيب ثم الانتظار حتى يجف السطح تماماً.\n2. تطبيق السائل النافذ (Penetrant Application): غمر، رش أو طلاء مع الالتزام بزمن المكوث (Dwell Time عادة بين 10 و30 دقيقة طبقاً للكود والمادة).\n3. إزالة السائل الزائد (Removal of Excess Penetrant): في الطريقة C، يُمسح الفائض بقماش نظيف وجاف أولاً، ثم بقماش مبلل قليلاً بالمذيب (يحظر رش المذيب مباشرة على السطح لمنع غسل السائل من داخل الشروخ).\n4. التجفيف (Drying): تجفيف طبيعي أو بهواء دافئ مضغوط بضغط منخفض.\n5. تطبيق المظهر (Developer Application): رش طبقة رقيقة ضبابية متجانسة وزمن مكوث للمظهر يعادل نصف زمن مكوث النافذ على الأقل (10 دقائق كحد أدنى).\n6. الفحص والتنظيف البعدي (Inspection & Post-cleaning): تقييم الدلالات فوراً ومتابعة الانتشار (Bleed-out)، ثم إزالة بقايا المظهر والنافذ لمنع تآكل المعدن.",
			contentEn: "1. Pre-cleaning & Drying: Degreasing and solvent purging of flaw throats.\n2. Penetrant Application: Spray, brush, or immerse; enforce procedure dwell time (10-30 mins).\n3. Excess Penetrant Removal: In Method C, wipe with dry lint-free cloth, followed by solvent-dampened rag. Never spray solvent directly onto workpiece.\n4. Drying: Evaporate residual surface moisture.\n5. Developer Application: Apply light, uniform translucent veil; observe minimum developer dwell.\n6. Inspection & Post-cleaning: Real-time bleed-out monitoring, followed by removal of chemical residue.",
			keyPointsAr: ["رش المذيب مباشرة على السطح بعد النافذ يعد خطأ جسيماً يؤدي لغسل الشرخ وفقدان العيب.", "الضوء الأسود UV-A: شدة >= 1000 µW/cm² مع ضوء محيطي أبيض يقل عن 20 لوكس."],
			keyPointsEn: ["Spraying solvent directly onto the test surface flushes penetrant out of cracks, causing catastrophic false-negatives.", "UV-A intensity must exceed 1000 µW/cm² at 15 inches with ambient white light < 20 Lux."]
		}],
		practicalInspectionTipsAr: ["تجنب تجليخ السطح المفرط بقرص خشن قبل PT؛ التجليخ يشوه الحواف المعدنية ويسد فتحات الشروخ (Metal Smearing) مما يمنع دخول النافذ، ويفضل الحت الكيميائي (Etching) إذا لزم الأمر.", "في الفحص الفلوري، انتظر دقيقتين على الأقل في الغرفة المظلمة لتتكيف عيناك مع الظلام قبل فحص القطعة."],
		practicalInspectionTipsEn: ["Aggressive grinding causes metal smearing across defect orifices; chemical etching is required if smearing is suspected.", "Allow minimum 2-minute dark adaptation in the inspection booth before evaluating fluorescent indications."],
		applicableCodes: [
			"ASME Sec V Art. 6",
			"ASTM E1417",
			"ASTM E165",
			"ISO 3452",
			"AMS 2644"
		]
	},
	{
		id: "method-mt-comprehensive",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "الموسوعة الشاملة لاختبار الجسيمات المغناطيسية MT والمغنطة المزدوجة",
		titleEn: "Comprehensive Magnetic Particle Testing (MT) & Magnetization Techniques",
		summaryAr: "الكشف عن الشروخ السطحية وتحت السطحية في المواد الحديدية: الحقل الدائري والطولي، التيار المتناوب AC والمستمر DC، أدوات القياس، وإزالة المغنطة.",
		summaryEn: "Surface and subsurface flaw detection in ferromagnetic steels: Circular vs longitudinal fields, AC vs DC, field indicators (QQI), and demagnetization.",
		badge: "MT Methodology",
		readTimeMin: 16,
		tags: [
			"MT",
			"Magnetic Particle",
			"Yoke",
			"AC vs DC",
			"QQI",
			"Demagnetization"
		],
		sections: [{
			headingAr: "أنماط المغنطة واتجاهات خطوط الفيض (Circular vs Longitudinal Fields)",
			headingEn: "Magnetization Modes: Circular and Longitudinal Fields",
			contentAr: "شرط كشف العيب في MT هو أن تقطع خطوط الفيض المغناطيسي مستوى الشرخ بزاوية تقترب من 90° (على الأقل بين 45° و90°).\n1. المغنطة الدائرية (Circular Magnetization): تدور خطوط الفيض المغناطيسي في مسارات دائرية مغلقة داخل القطعة دون تكوين أقطاب خارجية. تُولد باستخدام:\n - إمرار التيار المباشر (Head Shot) بين ملامسين.\n - الموصل المركزي (Central Conductor): إمرار شريط نحاسي في تجويف الأنبوب لفحص السطحين الداخلي والخارجي دون حرق السطح.\n - الأقطاب الموضعية (Prods).\n2. المغنطة الطولية (Longitudinal Magnetization): تسير خطوط الفيض موازية للمحور الطولي للقطعة وتخرج لتشكل أقطاباً شمالية وجنوبية. تُولد باستخدام:\n - الملف المغناطيسي (Coil / Cable Wrap).\n - الذراع الكهرومغناطيسي (Electromagnetic Yoke).",
			contentEn: "Flaw detection requires magnetic flux lines to intersect the flaw plane at 45° to 90°:\n1. Circular Magnetization: Flux forms concentric loops inside the conductor without external poles. Generated via:\n - Direct contact head shot.\n - Central Conductor: Copper bar through hollow bores to test ID/OD without arc strikes.\n - Portable contact prods.\n2. Longitudinal Magnetization: Flux runs parallel to the axis with distinct North and South poles. Generated via:\n - Encircling coils or cable wraps.\n - Electromagnetic AC/DC yokes.",
			keyPointsAr: ["يجب مغنطة كل منطقة في اتجاهين متعامدين (على الأقل بزاوية 90°) لضمان كشف الشروخ الطولية والعرضية.", "التيار المتناوب (AC) ممتاز للسطح بفضل التأثير الجلدي؛ بينما التيار المقوم نصف موجة (HWAC) والتيار المستمر (DC) يخترقان حتى عمق 6 مم تحت السطح."],
			keyPointsEn: ["Every component must be magnetized in two orthogonal directions (90° offset) to detect all crack orientations.", "AC concentrates on the outer skin; Half-Wave Rectified AC (HWAC) and DC provide deep subsurface penetration up to 6mm."]
		}, {
			headingAr: "التحقق من كفاية المجال وإزالة المغنطة (Field Adequacy & Demagnetization)",
			headingEn: "Field Verification & Demagnetization Protocol",
			contentAr: "1. التحقق من كفاية المجال المغناطيسي:\n - رقائق QQI (Quantitative Quality Indicators): رقائق معدنية رقيقة تحتوي على عيوب اصطناعية تلصق على القطعة للتحقق من شدة واتجاه المجال.\n - مقياس الكعكة (Pie Gauge): قرص نحاسي مقسم لـ 8 قطاعات حديدية يوضع على السطح.\n - مقياس تدرج المجال المغناطيسي (Hall-Effect Tangential Field Meter): يقيس شدة المجال بالجاوس (المطلوب 30 إلى 60 Gauss).\n2. إزالة المغنطة (Demagnetization):\nتصبح إزالة المغنطة إلزامية عند لحام القطعة لاحقاً لمنع ظاهرة انحراف القوس الكهربي (Arc Blow)، أو في الأجزاء الدوارة والمحامل لمنع التصاق برادة الحديد وتلف المحامل. يتم تطبيق مجال متناوب متناقص تدريجياً بسحب القطعة ببطء من داخل ملف AC نشط حتى مسافة مترين على الأقل.",
			contentEn: "1. Field Adequacy Verification:\n - QQI Shims: Miniature foils with artificial flaws taped to the surface under active field.\n - Pie Gauge: 8-pie segmented copper-faced flux indicator.\n - Hall-effect Gaussmeter: Verifies 30 to 60 Gauss tangential field strength.\n2. Demagnetization:\nMandatory prior to subsequent welding to prevent magnetic arc blow, or on rotating machinery to prevent metallic wear debris adhesion. Achieved by subjecting the component to a reversing, decaying AC field (withdrawing through an AC coil >=2 meters).",
			keyPointsAr: ["الحد الأقصى للمغناطيسية المتبقية بعد إزالة المغنطة عادة يقل عن 3 Gauss طبقاً لمعظم المواصفات.", "اختبار رفع الوزن للذراع (Yoke Lift Test): 4.5 كجم (10 lbs) للتيار المتناوب AC، و18 كجم (40 lbs) للتيار المستمر DC."],
			keyPointsEn: ["Residual magnetism after demagnetization must typically fall below 3 Gauss per API and ASME.", "Yoke dead-weight lift requirement: 4.5 kg (10 lbs) for AC, and 18 kg (40 lbs) for DC."]
		}],
		practicalInspectionTipsAr: ["تجنب حدوث شرر كهربي (Arc Strikes) عند استخدام الأقطاب (Prods) على الأنابيب عالية الضغط لأن الشرر يخلق بقع تصلد موضعية تؤدي لتشقق سريع.", "في فحص الوصلات الملحومة بالذراع AC Yoke، حرك الذراع بزاوية 45° في الاتجاه الأول ثم بزاوية -45° في الاتجاه الثاني لضمان تغطية شروخ الجذر وأصابع اللحام المتعامدة."],
		practicalInspectionTipsEn: ["Avoid prod arc strikes on pressure piping; copper contamination and localized quenching create micro-martensitic crack sites.", "Orient AC yokes at +45° and -45° across the weld axis to reliably intersect both longitudinal and transverse toe cracks."],
		applicableCodes: [
			"ASME Sec V Art. 7",
			"ASTM E1444",
			"ASTM E709",
			"API 1104",
			"ISO 9934"
		]
	},
	{
		id: "method-ut-comprehensive",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "الموسوعة الشاملة لاختبار الموجات فوق الصوتية UT ومعايرة A-Scan وDAC وDGS",
		titleEn: "Comprehensive Ultrasonic Testing (UT): Calibration, DAC Curves & DGS Sizing",
		summaryAr: "الفحص بالموجات فوق الصوتية التقليدية والمتقدمة: المحولات الكهروضغطية، قوالب المعايرة IIW V1/V2، منحنيات DAC وTCG وDGS، وقياس سمك الجدران.",
		summaryEn: "Ultrasonic testing fundamentals: Piezoelectric crystals, IIW V1/V2 calibration blocks, DAC/TCG/DGS sizing methodologies, and precision thickness gauging.",
		badge: "UT Methodology",
		readTimeMin: 18,
		tags: [
			"UT",
			"Ultrasonics",
			"A-Scan",
			"DAC",
			"DGS",
			"Calibration Blocks"
		],
		sections: [{
			headingAr: "المحولات الكهروضغطية وبنية المسبار (Piezoelectric Transducers)",
			headingEn: "Piezoelectric Effect and Transducer Construction",
			contentAr: "تعتمد مسابر UT على خاصية الكهروإجهادية (Piezoelectricity) في بلورات تيتانات زركونات الرصاص (PZT) أو المركبات البلورية (Piezocomposites). عند تطبيق نبضة جهد كهربي عالي التردد تتمدد البلورة وتنكمش لتولد موجات صوتية؛ وعند عودة الصدى المرتد من العيب تنضغط البلورة مولدة إشارة كهربية ميكروية تظهر على شاشة A-Scan كارتفاع في سعة الإشارة (Amplitude).\nتتكون وحدة المسبار من:\n1. العنصر الفعال (Active Element) بقطر D وتردد رنيني f.\n2. مادة التخميد الخلفية (Backing Material): تمنع تذبذب البلورة الحر للحصول على نبضة قصيرة ذات قدرة تمييز عالية (Resolution).\n3. طبقة التوافق الأمامية (Matching Layer): تحسن انتقال الطاقة الصوتية بين البلورة والوسط الخارجي.",
			contentEn: "UT probes operate via the piezoelectric effect using Lead Zirconate Titanate (PZT) or 1-3 piezocomposites. High-voltage electrical pulses cause cyclic crystal expansion, transmitting sound; returning echo pressure generates micro-voltages displayed as A-scan amplitude peaks.\nProbe assembly components:\n1. Active element with diameter D and resonant frequency f.\n2. Backing material to damp crystal ringing, generating short pulses for high near-surface resolution.\n3. Acoustic matching layer optimizing impedance transfer into couplants.",
			formula: "f_0 = \\frac{v}{2 \\cdot t_{crystal}}",
			keyPointsAr: ["سمك البلورة يساوي نصف الطول الموجي للصوت داخل مادة البلورة (t = v / 2f).", "المسابر المزدوجة (Dual Element / TR): تحتوي على بلورتين منفصلتين (إحداهما مرسلة والأخرى مستقبلة) مفصولتين بحاجز صوتي، وهي الخيار الأفضل لقياس السمك وكشف التآكل تحت السطحي القريب دون منطقة ميتة (Dead Zone)."],
			keyPointsEn: ["Crystal thickness equals half acoustic wavelength within the piezoelectric material (t = v / 2f).", "Dual element (TR) probes house separate transmit and receive elements isolated by an acoustic barrier, eliminating dead zones for near-surface corrosion."]
		}, {
			headingAr: "معايرة الأجهزة وقوالب المعايرة القياسية (IIW V1 & V2 Blocks)",
			headingEn: "Instrument Standardization & IIW Calibration Blocks",
			contentAr: "تتم معايرة جهاز UT قبل أي فحص على ثلاثة محاور:\n1. معايرة مدى السرعة وتأخير المسبار (Velocity & Zero Delay): لضبط دقة قياس المسافة والسمك.\n2. تعيين نقطة خروج الحزمة (Probe Index Point) وزاوية الانكسار الفعلية للمسبار الزاوي باستخدام قوس نصف القطر 100 مم في قالب IIW Type 1 (V1) أو قوس 25/50 مم في قالب IIW Type 2 (V2).\n3. معايرة الحساسية ومنحنى تصحيح السعة مع المسافة (DAC - Distance Amplitude Correction):\nتنخفض سعة الصدى مع زيادة مسافة انتشار الصوت بفعل التوهين وتشتت الحزمة. يُرسم منحنى DAC بتسجيل قمم الصدى القادمة من ثقوب حفر جانبية متطابقة (Side-Drilled Holes - SDH) على أعماق مختلفة (مثلاً 1/4T, 1/2T, 3/4T) لربط سعة العيب بنسبة مئوية من المنحنى المرجعي (مثلاً 100% DAC أو 50% DAC).",
			contentEn: "UT instruments require three-axis standardization:\n1. Sound velocity & zero delay calibration for precise digital distance readout.\n2. Beam index point & actual refracted angle verification using the 100mm radius on IIW Type 1 (V1) or 25/50mm radius on IIW Type 2 (V2) blocks.\n3. Sensitivity calibration via Distance Amplitude Correction (DAC):\nSound amplitude attenuates and spreads with distance. A DAC curve connects echo peaks from identical Side-Drilled Holes (SDH) at 1/4T, 1/2T, and 3/4T depths, establishing a distance-compensated evaluation reference.",
			keyPointsAr: ["منحنى TCG (Time Corrected Gain) هو المكافئ الإلكتروني لـ DAC، حيث يتم رفع تكبير الجهاز تدريجياً مع الزمن لتظهر كل العيوب المرجعية بنفس الارتفاع على الشاشة (مثلاً 80% FSH).", "طريقة DGS / AVG الألمانية: تربط سعة الصدى بمخطط نظري مكافئ لعاكس قرصي مستوٍ (Flat Bottom Hole - FBH) دون الحاجة لرسم DAC يدوياً."],
			keyPointsEn: ["Time Corrected Gain (TCG) electronically amplifies deep signals, displaying equal-sized reference reflectors at uniform screen height (e.g., 80% FSH).", "The DGS/AVG diagram correlates flaw amplitude directly to an Equivalent Flat-Bottomed Hole (FBH) disk diameter without physical multi-hole calibration."]
		}],
		practicalInspectionTipsAr: ["احسب مسار تخطي الحزمة (Skip Distance = 2 · t · tan θ) ومسار الصوت لكل رجل (Leg 1 & Leg 2) قبل فحص اللحام لمعرفة مكان سقوط الحزمة في الشطفة بدقة.", "استخدم تقنية هبوط الـ 6 ديسيبل (-6 dB Drop Technique) لتعيين أطراف ونهايات العيوب ذات الامتداد الخطي الأكبر من عرض الحزمة."],
		practicalInspectionTipsEn: ["Calculate surface skip distance (2 · t · tan θ) and leg sound paths prior to weld scanning to map beam coverage against weld bevels.", "Deploy the -6 dB amplitude drop method to establish physical termination boundaries of extended planar flaws exceeding beam width."],
		applicableCodes: [
			"ASME Sec V Art. 4",
			"AWS D1.1 Clause 8",
			"ISO 17640",
			"API 1104 Sec 9"
		]
	},
	{
		id: "method-rt-comprehensive",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "الموسوعة الشاملة للتصوير الإشعاعي الصناعي RT وتفسير الأفلام والرقمي",
		titleEn: "Comprehensive Radiographic Testing (RT): Film Interpretation & Digital DR",
		summaryAr: "التصوير بالأشعة السينية وأشعة جاما، تكوين الصورة، الكثافة الضوئية، مؤشرات جودة الصورة IQI، التصوير الرقمي CR وDDA، وقراءة عيوب اللحام.",
		summaryEn: "X-ray and gamma radiography: Image formation, film optical density, IQI penetrameters, digital phosphor plates (CR) and flat panels (DDA), and weld film reading.",
		badge: "RT Methodology",
		readTimeMin: 18,
		tags: [
			"RT",
			"Radiography",
			"Film Reading",
			"IQI",
			"Digital Radiography",
			"CR/DDA"
		],
		sections: [{
			headingAr: "تكوين الصورة والكثافة الضوئية (Optical Density & Screens)",
			headingEn: "Radiographic Film Formation & Optical Density",
			contentAr: "يسجل فيلم الأشعة الفارق في امتصاص الإشعاع عبر المادة:\n1. بنية الفيلم الإشعاعي: قاعدة بوليستر مرنة مطلية على الوجهين بمستحلب حساس يحتوي على حبيبات هاليد الفضة (Silver Halide). عند سقوط الفوتونات تتكون صورة كامنة (Latent Image) تظهر بالتحميض الكيميائي.\n2. الكثافة الضوئية (Optical Density - D): تعبر عن درجة سواد الفيلم وتقاس بمقياس الكثافة (Densitometer):\n D = log10 (I0 / It)\nحيث تشترط ASME Sec V أن تقع الكثافة على اللحام بين 1.8 و4.0 لأشعة X-Ray، وبين 2.0 و4.0 لأشعة جاما Gamma Ray.\n3. رقائق الرصاص المقوية (Lead Screens): توضع رقائق رصاصية (Front Screen 0.125 mm وBack Screen 0.125-0.25 mm) ملامسة للفيلم. تمتص الرقائق الإشعاع المشتت منخفض الطاقة وتطلق إلكترونات كهروضوئية ثانوية تضاعف سرعة الفيلم وتباين الصورة.",
			contentEn: "Radiographic film maps differential attenuation:\n1. Film structure: Polyester base double-coated with silver halide emulsion forming latent images resolved during chemical development.\n2. Optical Density D = log10(I0/It): ASME Sec V mandates transmitted film density between 1.8 and 4.0 for X-ray, and 2.0 to 4.0 for gamma sources.\n3. Lead Intensifying Screens: 0.125mm front and back lead foils absorb soft scatter and emit secondary photoelectrons, sharpening contrast and reducing exposure time.",
			formula: "D = \\log_{10}\\left(\\frac{I_0}{I_t}\\right)",
			keyPointsAr: ["التباين الإشعاعي (Radiographic Contrast) يعتمد على تدرج الفيلم وفرق الامتصاص بين العيب والمعدن السليم.", "الرقائق الرصاصية الخلفية توضع خلفها شفرة حرف B رصاصية للتأكد من عدم وجود إشعاع خلفي مشتت (Backscatter) على الفيلم."],
			keyPointsEn: ["Radiographic contrast relies on film gradient and differential absorption between defect void and sound parent metal.", "A lead letter \"B\" mounted on film holder backs confirms absence of fogging backscatter."]
		}, {
			headingAr: "مؤشرات جودة الصورة (IQI / Penetrameters) والتصوير الرقمي",
			headingEn: "Image Quality Indicators (IQI) and Digital Modalities",
			contentAr: "1. مؤشرات جودة الصورة (IQI):\n - نوع الأسلاك (Wire Type per ASTM E747 / ISO 19232-1): مجموعة من 6 أسلاك بأقطار متدرجة موضوعة داخل غلاف بلاستيكي. يشترط الكود ظهور \"السلك الأساسي\" (Essential Wire) عبر منطقة اللحام بكثافة موثقة لإثبات حساسية الصورة (غالباً 2%).\n - نوع الثقوب (Hole Type per ASTM E1025): صفيحة معدنية بسمك 2% من سمك العينة بها ثلاثة ثقوب (1T, 2T, 4T).\n2. التصوير الإشعاعي الرقمي الحديث:\n - الأشعة المحوسبة (Computed Radiography - CR): استخدام ألواح فوسفورية قابلة لإعادة الاستخدام تخزن الطاقة ثم تمسح بماسح ليزري رقمي.\n - مصفوفات الكواشف الرقمية المباشرة (Direct Digital Radiography - DDA / Flat Panel Detectors): تحويل فوتونات الأشعة مباشرة إلى إشارات رقمية فورية دون حاجة للتحميض الكيميائي مع قدرة ديناميكية عالية (16-bit Gray Scale).",
			contentEn: "1. Image Quality Indicators (IQI):\n - Wire IQIs (ASTM E747 / ISO 19232-1): Encapsulated graded wires. Acceptance mandates the \"Essential Wire\" be clearly discernible across the weld (typically 2% sensitivity).\n - Hole-type plaques (ASTM E1025): 2% thickness plates with 1T, 2T, 4T calibrated apertures.\n2. Digital Radiography Modalities:\n - Computed Radiography (CR): Photostimulable phosphor plates scanned via laser digitizer.\n - Direct Digital Arrays (DDA): Solid-state flat panel detectors providing instant, high-dynamic-range (16-bit) radioscopic image acquisition without chemistry.",
			keyPointsAr: ["ظهور السلك المطلوب على الفيلم لا يثبت خلو الوصلة من الشروخ؛ بل يثبت فقط أن جودة التصوير وحساسيته مستوفية لمعايير الكود.", "التحول الرقمي لـ DDA يلغي استهلاك أفلام الفضة ومواد التحميض الكيميائية الخطرة ويوفر أرشيفاً رقمياً مشفراً طبقاً لمعيار DICONDE."],
			keyPointsEn: ["Visible essential IQI wire certifies imaging technique quality, not total absence of discontinuities.", "Digital DDA systems eliminate silver halide film and toxic chemistry, archiving inspections under the DICONDE open medical/NDT standard."]
		}],
		practicalInspectionTipsAr: ["تأكد من وضع حرف \"B\" الرصاصي خلف كل كاسيت فيلم؛ إذا ظهر ظل فاتح للحرف B على الفيلم المحمض، فإن الفيلم مرفوض بسبب التشتت الخلفي (Backscatter) ويجب إعادة التصوير مع تدريع رصاصي إضافي.", "افحص عيوب اللحام على شاشة فحص الأفلام المضيئة (Film Illuminator / Viewer) بشدة إضاءة معتمدة ومعايرة تكفي لاختراق الكثافة البصرية للفيلم."],
		practicalInspectionTipsEn: ["Verify a lead \"B\" letter is taped to the back of every cassette; if a light \"B\" image appears on the developed radiograph, backscatter invalidates the exposure.", "Interpret films using variable high-intensity viewers calibrated to penetrate optical densities up to 4.0."],
		applicableCodes: [
			"ASME Sec V Art. 2",
			"ASTM E1742",
			"ISO 17636-1/2",
			"AWS D1.1",
			"API 1104"
		]
	},
	{
		id: "method-et-comprehensive",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "الموسوعة الشاملة لاختبار التيارات الدوامية ET ومستوى الممانعة المركبة",
		titleEn: "Comprehensive Eddy Current Testing (ET) & Impedance Plane Analysis",
		summaryAr: "الحث الكهرومغناطيسي، التأثير الجلدي، عمق الاختراق القياسي، مستوى الممانعة (R وXL)، مسابر الأنابيب الداخلية (Bobbin Probes)، وفرز السبائك.",
		summaryEn: "Electromagnetic induction, skin effect, standard depth of penetration, impedance plane display, heat exchanger tube bobbin probes, and alloy sorting.",
		badge: "ET Methodology",
		readTimeMin: 15,
		tags: [
			"ET",
			"Eddy Current",
			"Impedance Plane",
			"Skin Effect",
			"Tubing Inspection",
			"Conductivity"
		],
		sections: [{
			headingAr: "الحث الكهرومغناطيسي والتأثير الجلدي (Skin Effect)",
			headingEn: "Electromagnetic Induction and Skin Effect",
			contentAr: "عند إمرار تيار متناوب في ملف اختبار، يتولد مجال مغناطيسي أولي متغير. عند تقريب الملف من مادة موصلة للكهرباء، يولد هذا المجال تيارات كهربية دائرية مقفلة داخل المادة تسمى التيارات الدوامية (Eddy Currents) طبقاً لقانون فاراداي. تولد هذه التيارات مجالاً مغناطيسياً ثانوياً يعاكس المجال الأصلي طبقاً لقانون لينز، مما يغير ممانعة الملف الكلية (Impedance Z).\nبفعل التأثير الجلدي (Skin Effect)، تتركز التيارات الدوامية بأعلى كثافة على السطح الخارجي المقابل للملف وتتناقص أسياً مع العمق. عمق الاختراق القياسي (Standard Depth of Penetration - δ) هو العمق الذي تنخفض عنده كثافة التيارات إلى 37% (1/e) من قيمتها السطحية.",
			contentEn: "Alternating current through an inspection coil establishes a primary alternating magnetic field. In proximity to a conductive specimen, this field induces closed circular loops of eddy currents per Faraday’s Law. These currents generate a secondary opposing magnetic field per Lenz’s Law, altering coil impedance Z.\nDue to the skin effect, eddy currents concentrate at the outer boundary and decay exponentially into the depth. The Standard Depth of Penetration δ is where current density drops to 37% (1/e) of its surface magnitude.",
			formula: "\\delta = 50 \\cdot \\sqrt{\\frac{\\rho}{f \\cdot \\mu_r}} \\quad (\\text{mm})",
			keyPointsAr: ["زيادة تردد الاختبار f تقلل عمق الاختراق، وتزيد الحساسية للشروخ السطحية المجهرية.", "العمق الفعال للكشف (Effective Depth) يصل إلى 3 أضعاف عمق الاختراق القياسي (3δ) حيث تنخفض التيارات إلى 5%."],
			keyPointsEn: ["Higher test frequency f compresses currents nearer the surface, enhancing sensitivity for micro-cracks while reducing depth reach.", "Effective inspection depth reaches 3δ, where current density drops to 5%."]
		}, {
			headingAr: "مستوى الممانعة المركبة ومسابر فحص الأنابيب (Impedance Plane & Bobbin Probes)",
			headingEn: "Impedance Plane Analysis and Tubing Examination",
			contentAr: "1. شاشة مستوى الممانعة (Impedance Plane Display):\nتُمثل الممانعة كمتجه له مركبتان: المقاومة الكهربية R على المحور الأفقي، والمفاعلة الحثية XL على المحور الرأسي. يتيح هذا التمثيل فصل المتغيرات:\n - حركة الرفع (Lift-off): تغير المسافة بين المسبار والسطح تظهر كمتجه بزاوية محددة يتم ضبطها أفقياً على الشاشة.\n - الشروخ والتآكل: تظهر كإشارات ذات زاوية طور (Phase Angle) ترتبط مباشرة بعمق العيب في جدار القطعة.\n - تغيرات التوصيلية والنفاذية: تمكن من فرز السبائك والتحقق من المعالجة الحرارية.\n2. فحص أنابيب المبادلات الحرارية بمسابر Bobbin:\nيتم دفع مسابر أسطوانية داخل أنابيب المبادلات الحرارية وتوليد ترددات متعددة متزامنة (Multi-frequency ET) للكشف عن التآكل الخارجي والتنقر وتآكل صفائح الدعم (Baffle Cut).",
			contentEn: "1. Impedance Plane Display:\nPlots resistance R (horizontal) vs inductive reactance XL (vertical). Allows vector separation of variables:\n - Lift-off: Coil-to-specimen spacing rotated to horizontal axis.\n - Flaws and wall thinning: Produce distinct phase angle trajectories directly correlating with depth percentage.\n - Electrical conductivity variations: Used for alloy sorting and heat-treat verification.\n2. Tubing Bobbin Probe Inspection:\nInternal bobbin coils driven at multiple simultaneous frequencies detect OD/ID corrosion pitting, baffle plate wear, and cracking in steam generator and heat exchanger tubing.",
			keyPointsAr: ["ET يمكنها فحص الشروخ السطحية من خلال الطلاء والدهان بسماكة تصل إلى 2 مم دون الحاجة لإزالته.", "تقتصر طريقة ET على المواد الموصلة للكهرباء فقط؛ ولا تصلح للعوازل كالبلاستيك والسيراميك."],
			keyPointsEn: ["ET detects tight cracks through nonconductive paint coatings up to 2mm thick without paint stripping.", "ET is restricted exclusively to electrical conductors; insulators (plastics, ceramics) cannot be tested."]
		}],
		practicalInspectionTipsAr: ["استخدم كتلة المعايرة ذات الشقوق المحفورة بالشرارة (EDM Notches) بنفس السبيكة لضبط زاوية دوران الطور وموازنة الجهاز قبل بدء الفحص.", "في فحص الأنابيب، تأكد من سرعة سحب المسبار الثابتة (بين 0.3 و0.9 م/ث) للحفاظ على معايرة زمن الاستجابة والإشارات."],
		practicalInspectionTipsEn: ["Standardize on reference blocks with EDM notches manufactured from identical alloy metallurgy to establish phase rotation.", "Maintain steady bobbin pull speed (0.3-0.9 m/s) to ensure repeatable instrument phase-plane response."],
		applicableCodes: [
			"ASME Sec V Art. 8",
			"ASTM E243",
			"ASTM E426",
			"ISO 15549"
		]
	},
	{
		id: "method-advanced-ndt",
		category: "methods_encyclopedia",
		categoryTitleAr: "الموسوعة التخصصية لطرق الفحص الـ 12",
		categoryTitleEn: "12 NDT Methods Comprehensive Encyclopedia",
		titleAr: "التقنيات المتقدمة: مصفوفات الموجات PAUT، حيود زمن الرحلة TOFD، الانبعاث الصوتي AE واختبار التسرب LT",
		titleEn: "Advanced NDT: Phased Array (PAUT), TOFD, Acoustic Emission (AE) & Leak Testing (LT)",
		summaryAr: "طرق الفحص المتقدمة والحديثة: قوانين التركيز لمصفوفات PAUT، قياس ارتفاع الشروخ الدقيق بـ TOFD، مراقبة سلامة المنشآت بـ AE، وحساسية اختبارات التسرب.",
		summaryEn: "Cutting-edge advanced NDT: PAUT electronic focal laws, TOFD diffraction tip sizing, AE passive structural monitoring, and precision mass spec Leak Testing.",
		badge: "Advanced NDT",
		readTimeMin: 18,
		tags: [
			"PAUT",
			"TOFD",
			"Acoustic Emission",
			"Leak Testing",
			"MFL",
			"Advanced NDT"
		],
		sections: [
			{
				headingAr: "الموجات فوق الصوتية متعددة المصفوفات (Phased Array UT - PAUT)",
				headingEn: "Phased Array Ultrasonic Testing (PAUT)",
				contentAr: "تستخدم تقنية PAUT مسابر تحتوي على عدد من العناصر الكهروضغطية المستقلة (عادة 16، 32، 64 أو 128 عنصراً). يتم إطلاق النبضات بتأخيرات زمنية مبرمجة بدقة النانوثانية تسمى قوانين التركيز (Focal Laws).\nالمزايا الهندسية لـ PAUT:\n- المسح القطاعي (Sectorial / S-Scan): تحريك زاوية الحزمة الصوتية إلكترونياً (مثلاً من 40° إلى 70°) من موضع ثابت دون تحريك المسبار ذهاباً وإياباً.\n- المسح الخطي الإلكتروني (Electronic / E-Scan): تحريك الحزمة على طول المسبار لزيادة سرعة التفتيش.\n- التركيز البؤري الديناميكي (Dynamic Depth Focusing): تركيز طاقة الصوت على أعماق متعددة للحصول على قدرة تمييز غير مسبوقة.\n- تسجيل البيانات الرقمية الكاملة (A-Scan, B-Scan, C-Scan, S-Scan) مع تشفير الموضع (Encoder) للتحقق وإعادة الفحص.",
				contentEn: "PAUT utilizes multi-element transducers (16 to 128 elements) triggered with nanosecond delay profiles termed Focal Laws.\nCore PAUT engineering capabilities:\n- Sectorial Scanning (S-Scan): Sweeping sound beam angles (e.g., 40° to 70°) electronically from a fixed probe position.\n- Electronic Linear Scanning (E-Scan): Multiplexing active apertures along the array for rapid coverage.\n- Dynamic Depth Focusing (DDF): Focusing energy across multiple depths simultaneously.\n- Full raw data encoding (A, B, C, S-Scans) synchronized with mechanical encoders for auditable record preservation.",
				keyPointsAr: ["تسمح تقنية PAUT بتصميم خطة مسح (Scan Plan) هندسية مسبقة تحاكي شطفة اللحام وتضمن تغطية 100% لحجم الوصلة دون مناطق ميتة.", "تعتبر بديلاً معتمداً في كود ASME Sec VIII Code Case 2235 للتصوير الإشعاعي RT في أوعية الضغط السميكة دون مخاطر السلامة الإشعاعية."],
				keyPointsEn: ["Enables Ray-Tracing scan plans modeling exact bevel geometries to guarantee 100% volumetric coverage without shadows.", "Approved per ASME Code Case 2235 as a code-compliant alternative to RT for heavy pressure vessels without radiation risks."]
			},
			{
				headingAr: "تقنية حيود زمن الرحلة (Time-of-Flight Diffraction - TOFD)",
				headingEn: "Time-of-Flight Diffraction (TOFD)",
				contentAr: "تعتمد تقنية TOFD على فيزياء حيود الموجات الصوتية (Diffraction) بدلاً من الانعكاس المرآوي. يُوضع مسباران بزاوية متقابلة على جانبي اللحام (مسبار إرسال ومسبار استقبال Transmitter-Receiver):\n1. الموجة الجانبية (Lateral Wave): تسير تحت السطح العلوي مباشرة وتحدد بداية السمك.\n2. إشارات حيود أطراف العيب (Tip Diffracted Signals): عندما تصطدم الحزمة الصوتية العريضة بأطراف الشرخ العلوية والسفلية، تعمل أطراف الشرخ كمصادر نقطية تشع موجات حيود كروية.\n3. صدى الجدار الخلفي (Backwall Echo): يحدد الحد السفلي للسمك.\nمن خلال قياس الفارق الزمني الدقيق بين إشارة الطرف العلوي والطرف السفلي، يُحسب ارتفاع الشرخ (Flaw Height) وعمقه بدقة مليمترية متناهية (تصل إلى ±0.5 مم) بصرف النظر عن زاوية ميل الشرخ أو خشونته.",
				contentEn: "TOFD relies on acoustic edge diffraction rather than specular reflection. Two opposing probes operate in pitch-catch across the weld:\n1. Lateral Wave: Propagates just beneath the scanning surface.\n2. Tip Diffracted Signals: Upper and lower crack tips act as cylindrical secondary emitters upon acoustic wave arrival.\n3. Backwall Echo: Establishes bottom boundary baseline.\nBy calculating exact arrival time differentials between upper and lower tip signals, crack vertical height and depth are sized with sub-millimeter precision (+/-0.5mm) independent of flaw orientation.",
				formula: "d = \\sqrt{ \\left(\\frac{v \\cdot t}{2}\\right)^2 - s^2 }",
				keyPointsAr: ["أدق طريقة NDT عالمياً لقياس ارتفاع العيوب الرأسية لحسابات تقييم الصلاحية الهندسية للخدمة (Fitness-for-Service FFS).", "المنطقة الميتة القريبة من السطح (Dead Zone) لـ TOFD تُغطى دائماً بواسطة فحص تكميلي سطحي (كـ PAUT أو MT)."],
				keyPointsEn: ["World-standard benchmark for flaw height sizing required by fitness-for-service (API 579 / BS 7910) assessments.", "Near-surface and backwall dead zones inherent to TOFD require complementary coverage via surface methods or high-angle PAUT."]
			},
			{
				headingAr: "الانبعاث الصوتي AE واختبارات التسرب LT وفحص القيعان MFL",
				headingEn: "Acoustic Emission (AE), Leak Testing (LT) & MFL",
				contentAr: "1. الانبعاث الصوتي (Acoustic Emission - AE):\nطريقة مراقبة سلبية (Passive Monitoring) تستمع للموجات المرنة الصادرة تلقائياً عند نمو الشروخ أو تسرب السوائل أو التشوه اللدن تحت الحمل. ظاهرة كايزر (Kaiser Effect): لا يصدر المنشأ انبعاثات جديدة إلا بعد تجاوز أقصى حمل تعرض له تاريخياً.\n2. اختبارات التسرب (Leak Testing - LT):\nتحديد مسارات التسرب في الأنظمة المضغوطة والأوعية. تتراوح من اختبار الفقاعات (Bubble Leak) بحساسية 10^-4 std cc/s، إلى اختبار مطياف كتلة الهيليوم (Helium Mass Spectrometer) بحساسية فائقة تصل إلى 10^-10 std cc/s.\n3. فحص تسرب الفيض المغناطيسي لقيعان الخزانات (MFL Floor Scanners):\nمغنطة قيعان خزانات النفط (API 653) بمغناطيس قوي وكشف التآكل والتنقر السفلي والعلوي بواسطة حساسات هول المدمجة.",
				contentEn: "1. Acoustic Emission (AE): Passive monitoring listening to elastic transient bursts from growing cracks or leaks under stress. Governed by Kaiser and Felicity effects.\n2. Leak Testing (LT): Quantifies boundary fluid containment from bubble emission (10^-4 std cc/s) down to Helium mass spectrometry (10^-10 std cc/s).\n3. Magnetic Flux Leakage (MFL): High-speed motorized scanners saturating storage tank bottom plates (API 653) to detect underside soil-side pitting.",
				keyPointsAr: ["AE تراقب المنشأ ككل أثناء اختبار الضغط الهيدروستاتيكي وتحدد موقع الشروخ النشطة لحظياً.", "MFL تفحص 100% من مساحة قيعان الخزانات الكبرى بسرعة فائقة وتحدد أماكن فقد السمك المتبقي."],
				keyPointsEn: ["AE provides real-time full-vessel surveillance during hydrostatic proof testing, locating active flaw growth.", "MFL maps 100% of large atmospheric tank floor plates, locating sub-surface soil-side corrosion."]
			}
		],
		practicalInspectionTipsAr: ["عند الجمع بين PAUT وTOFD، استخدم مسار فحص مشترك مع مشفر موحد (Single-pass dual-technology encoded scan) لدمج بيانات الحجم والعمق في ملف تقرير رقمي واحد.", "في اختبارات التسرب بالهيليوم، طبق غاز الهيليوم من الأعلى إلى الأسفل لأن غاز الهيليوم أخف من الهواء ويصعد للأعلى مما قد يعطي قراءات خاطئة."],
		practicalInspectionTipsEn: ["Couple PAUT and TOFD on a single encoded crawler frame to simultaneously acquire volumetric characterization and precision tip sizing.", "In helium leak testing, apply tracer gas starting from high elevation down, as buoyant helium floats upward causing false indications."],
		applicableCodes: [
			"ASME Sec V Art. 4, 10, 11, 12",
			"API 579",
			"API 653",
			"ISO 13588",
			"ISO 10863"
		]
	},
	{
		id: "mat-crystal-phases-iron-carbon",
		category: "materials_processes",
		categoryTitleAr: "علم المواد وعمليات التصنيع وتشكيل العيوب",
		categoryTitleEn: "Materials & Manufacturing Processes",
		titleAr: "علم المعادن، البنى البلورية ومخطط طور الحديد والكربون (Fe-C Diagram)",
		titleEn: "Physical Metallurgy, Crystal Structures & Iron-Carbon Phase Diagram",
		summaryAr: "الشبكات البلورية (BCC, FCC)، تحولات الفريت والأوستنيت والبيرليت والمارتنسيت، والمنطقة المتأثرة بالحرارة (HAZ) أثناء اللحام.",
		summaryEn: "Crystal lattices (BCC, FCC), phase transformations (ferrite, austenite, pearlite, martensite), and heat-affected zone (HAZ) metallurgy.",
		badge: "Metallurgy Science",
		readTimeMin: 14,
		tags: [
			"Metallurgy",
			"Iron-Carbon",
			"Martensite",
			"HAZ",
			"Phase Diagram",
			"Hardness"
		],
		sections: [{
			headingAr: "البنى البلورية وتحولات الحديد النقية",
			headingEn: "Crystal Lattices and Allotropic Transformations",
			contentAr: "يمتلك الحديد خاصية التآصل (Allotropy) حيث يغير بنيته البلورية مع تغير درجة الحرارة:\n1. حديد ألفا (Alpha Ferrite - α): شبكة مكعبة ممركزة الجسم (BCC)، مستقرة حتى 912°C، ذائبية الكربون فيها منخفضة جداً (أقصاها 0.022%)، وتمتاز بليونة عالية ومغناطيسية حديدية قوية.\n2. حديد جاما أو الأوستنيت (Gamma Austenite - γ): شبكة مكعبة ممركزة الأوجه (FCC)، مستقرة بين 912°C و1394°C، ذائبية الكربون فيها عالية (حتى 2.14%)، وتكون غير مغناطيسية (Non-magnetic).\n3. حديد دلتا (Delta Ferrite - δ): شبكة BCC مستقرة بين 1394°C ودرجة الانصهار 1538°C.",
			contentEn: "Pure iron is allotropic, transforming crystal structure with temperature:\n1. Alpha Ferrite (BCC): Stable up to 912°C; carbon solubility very low (max 0.022%); ductile and ferromagnetic.\n2. Gamma Austenite (FCC): Stable 912-1394°C; high carbon solubility (up to 2.14%); non-magnetic.\n3. Delta Ferrite (BCC): Stable 1394-1538°C (melting point).",
			keyPointsAr: ["الصلب الأوستنيتي المقاوم للصدأ (مثل 304 و316) يحتفظ ببنية FCC في درجة حرارة الغرفة بفضل النيكل، ولهذا لا يمكن فحصه بجهاز MT المغناطيسي.", "الصلب الفيريتي والمارتنسيتي يمتلك بنية مغناطيسية ويصلح تماماً لفحص MT."],
			keyPointsEn: ["Austenitic stainless steels (304, 316) retain FCC structure at room temperature due to nickel, rendering them non-magnetic and uninspectable with MT.", "Ferritic and martensitic steels are strongly ferromagnetic and readily tested with MT."]
		}, {
			headingAr: "تحول المارتنسيت والشروخ الباردة في المنطقة المتأثرة بالحرارة (HAZ)",
			headingEn: "Martensitic Transformation and HAZ Cold Cracking",
			contentAr: "عند تبريد الأوستنيت ببطء يتحول إلى فريت وبيرليت متوازن. أما إذا كان معدل التبريد سريعاً جداً (Quenching)، ينحبس الكربون داخل الشبكة البلورية ويحدث تشوه قصي سريع ينتج عنه طور المارتنسيت (Martensite - BCT). يمتاز المارتنسيت بصلادة وقوة فائقتين ولكن بمتانة كسر متدنية للغاية وهشاشة عالية. في اللحام، تتعرض المنطقة الملاصقة لخط الانصهار (Coarse-Grained HAZ) لدرجات حرارة تزيد عن 1100°C، مما يسبب نمو حبيبي كبير؛ وإذا كان التبريد سريعاً يتشكل المارتنسيت الهش مما يهيئ المعدن لحدوث الشروخ الهيدروجينية الباردة (HICC).",
			contentEn: "Slow cooling allows austenite to transform into equilibrium ferrite and pearlite. Rapid cooling (quenching) traps carbon, forcing a shear transformation into hard, brittle Body-Centered Tetragonal (BCT) martensite. In welding, the coarse-grained HAZ reaches >1100°C; rapid cooling transforms this zone into martensite, drastically increasing susceptibility to Hydrogen-Induced Cold Cracking (HICC).",
			keyPointsAr: ["المكافئ الكربوني (Carbon Equivalent CE) يحدد قابلية الصلب للتصلد؛ فإذا زاد CE عن 0.40%، يصبح التسخين المسبق (Preheat) إلزامياً.", "المعالجة الحرارية بعد اللحام (PWHT) تخفف الإجهادات المتبقية وتكسر بنية المارتنسيت الهشة محولة إياها إلى مارتنسيت مهدأ (Tempered Martensite) عالي المتانة."],
			keyPointsEn: ["Carbon Equivalent (CE) quantifies steel hardenability; CE >0.40% generally mandates preheat.", "Post-Weld Heat Treatment (PWHT) relieves residual stresses and tempers brittle martensite into tough tempered structures."]
		}],
		practicalInspectionTipsAr: ["عند فحص أجزاء اللحام عالية الكربون أو السبائكية، ركز فحصك على خط صهر اللحام والمنطقة المتأثرة بالحرارة (HAZ) حيث تتركز الشروخ الطولية وتحت التغطية (Underbead Cracks).", "تذكر أن الشروخ الباردة بفعل الهيدروجين قد تتأخر في الظهور حتى 24 إلى 48 ساعة بعد اكتمال اللحام؛ تنص المواصفات على إجراء الفحص النهائي بعد انقضاء زمن الانتظار المحدد."],
		practicalInspectionTipsEn: ["Focus inspection along the fusion boundary and HAZ in high-strength steels where underbead hydrogen cracking typically initiates.", "Hydrogen cold cracks can experience delayed incubation up to 24-48 hours post-welding; codes require final NDT inspection after the designated delay window."],
		applicableCodes: [
			"ASME Sec IX",
			"AWS D1.1 Annex H",
			"API 577",
			"ISO 15614-1"
		]
	},
	{
		id: "mat-casting-forging-discontinuities",
		category: "materials_processes",
		categoryTitleAr: "علم المواد وعمليات التصنيع وتشكيل العيوب",
		categoryTitleEn: "Materials & Manufacturing Processes",
		titleAr: "عيوب وانقطاعات السباكة والدرفلة والطرق (Casting & Wrought Flaws)",
		titleEn: "Manufacturing Discontinuities: Ingot, Casting, Rolling & Forging",
		summaryAr: "العيوب التأسيسية: فجوات الانكماش، الخبث، الانفصال البارد، المسامية، التورق (Laminations)، طيات الطرق (Forging Laps) وتصدعات التشكيل.",
		summaryEn: "Inherent and primary processing flaws: shrinkage cavities, cold shuts, porosity, ingot pipe, laminations, forging bursts, and seams.",
		badge: "Manufacturing Flaws",
		readTimeMin: 13,
		tags: [
			"Casting",
			"Forging",
			"Laminations",
			"Shrinkage",
			"Bursts",
			"Defects"
		],
		sections: [{
			headingAr: "عيوب وانقطاعات السباكة والصب (Casting Discontinuities)",
			headingEn: "Casting and Foundry Discontinuities",
			contentAr: "تنشأ عيوب السباكة أثناء تجمد المعدن المنصهر داخل القالب:\n1. فجوات الانكماش (Shrinkage Cavities): تحدث بسبب تقلص حجم المعدن عند التحول من الحالة السائلة للصلبة ونقص التغذية من المصاعد (Risers). تظهر في RT كظلال داكنة متفرعة تشبه الأشجار أو خطوط مسننة.\n2. الفجوات الغازية والمسامية (Gas Holes & Porosity): تنشأ من حبس الغازات داخل المصهور، وتكون كروية أو بيضاوية ملساء الجدران، وتكشف بوضوح في RT وUT.\n3. الانفصال البارد (Cold Shut): يحدث عندما يلتقي تياران من المعدن المنصهر دون اندماج حراري كامل بسبب برودة أحدهما، ويظهر في السطح كأخدود أو خط مستمر.\n4. التمزق الحار (Hot Tear): شروخ متعرجة تنشأ عند درجات حرارة قريبة من التجمد بسبب إعاقة القالب لانكماش المعدن.",
			contentEn: "Casting flaws arise during mold filling and solidification:\n1. Shrinkage cavities: Caused by volumetric contraction during phase change without riser feeding; visible in RT as jagged dendritic branch voids.\n2. Gas porosity: Trapped gases creating smooth-walled spherical or elongated voids, readily detected by RT and UT.\n3. Cold shuts: Formed when two metal streams fail to fuse due to insufficient temperature, appearing as distinct surface crevices.\n4. Hot tears: Jagged, ragged ruptures occurring near solidus due to mechanical mold restraint against thermal contraction.",
			keyPointsAr: ["السباكة تمتاز بحبيبات خشنة، مما يسبب تشتتاً صوتياً عالياً وتوهيناً يجعل فحص UT بزوايا عالية صعباً، ويفضل استخدام مسابر مزدوجة (TR) بتردد منخفض (1 إلى 2 MHz).", "العيوب السطحية كالتمزق الحار والانفصال البارد تكشف بكفاءة فائقة بواسطة MT أو PT."],
			keyPointsEn: ["Coarse grain structure in cast metals causes severe ultrasonic scattering, favoring lower frequencies (1-2 MHz) and dual-element (TR) probes.", "Surface breaking casting defects (hot tears, cold shuts) are rapidly identified with MT or PT."]
		}, {
			headingAr: "عيوب عمليات الدرفلة والتشكيل والطرق (Wrought Discontinuities)",
			headingEn: "Wrought, Rolling and Forging Discontinuities",
			contentAr: "عند تشكيل قوالب الصب بالدرفلة أو الطرق لتصنيع الألواح والمواسير والمطروقات:\n1. التورق الصفيحي (Laminations): ينشأ عند تسطيح فجوات الانكماش والخبث الأصلي للسبائك أثناء الدرفلة لتصبح انفصالات مستوية موازية لأسطح الألواح. تكشف بسهولة باستخدام UT بالموجات الطولية (0° Straight Beam).\n2. طيات الطرق (Forging Laps): تتكون عند انثناء أو انطباق جزء من المعدن الساخن فوق بعضه دون اندماج، وتكون مائلة على السطح وتكشف بـ MT وPT.\n3. تصدعات الطرق الداخلية (Forging Bursts): شروخ وتمزقات داخلية تنشأ في قلب القطعة المطروقة نتيجة الطرق عند درجات حرارة غير مناسبة، وتكشف بحساسية قصوى بواسطة UT.",
			contentEn: "During mechanical deformation into plates, pipes, and forgings:\n1. Laminations: Ingot piping or inclusions flattened into planar separations parallel to plate surfaces; easily mapped with 0° straight beam UT.\n2. Forging Laps: Folds of metal pressed into the workpiece without welding together, entering the surface at an angle; found with MT/PT.\n3. Forging Bursts: Internal ruptures inside thick forgings from excessive stress or incorrect forging temperatures; readily located with straight beam UT.",
			keyPointsAr: ["قبل لحام حواف الألواح السميكة، يجب إجراء فحص UT بالمسبار المستقيم (0°) لشريط بعرض 50 مم على الحافة للتأكد من خلوها من التورق الذي قد يسبب تمزقاً صفيحياً (Lamellar Tearing).", "التورق الموازي لسطح اللوحة لا يمكن كشفه بواسطة RT لأن شعاع الأشعة يكون عمودياً عليه."],
			keyPointsEn: ["Prior to welding bevels on heavy plate, a 50mm strip must be scanned with 0° UT to exclude laminations that could trigger lamellar tearing.", "Laminations parallel to plate surfaces cannot be detected by RT because the radiation beam passes perpendicular to the flaw plane."]
		}],
		practicalInspectionTipsAr: ["في فحص الألواح بـ UT المستقيم، راقب انخفاض صدى الجدار الخلفي (Backwall Echo Loss) بالتزامن مع ظهور صدى العيب للتأكد من عمق وامتداد التورق.", "في المطروقات الدائرية (Shafts)، افحص محورياً وشعاعياً لضمان كشف كل من الشروخ الطولية والتمزقات المركزية."],
		practicalInspectionTipsEn: ["In straight-beam plate UT, correlate the emergence of an intermediate flaw echo with backwall signal attenuation to size laminations.", "On cylindrical shafts, scan both axially and radially to detect transverse forging bursts and longitudinal seams."],
		applicableCodes: [
			"ASME Sec V Art. 4 & 5",
			"ASTM A435",
			"ASTM A578",
			"ISO 10893-9"
		]
	},
	{
		id: "mat-welding-discontinuities-catalog",
		category: "materials_processes",
		categoryTitleAr: "علم المواد وعمليات التصنيع وتشكيل العيوب",
		categoryTitleEn: "Materials & Manufacturing Processes",
		titleAr: "موسوعة عيوب اللحام الشاملة: الآليات والتصنيف ومعايير القبول",
		titleEn: "Comprehensive Welding Discontinuities: Formation, Detection & Acceptance",
		summaryAr: "الدليل الهندسي الكامل لعيوب اللحام: نقص الاختراق، نقص الانصهار، الخبث، مسامية الأنابيب، الحفر السفلي، الشروخ، والتمزق الصفيحي.",
		summaryEn: "Complete engineering catalog of weld flaws: LOP, LOF, slag, wormhole porosity, undercut, transverse/longitudinal cracks, and lamellar tearing.",
		badge: "Welding Defects",
		readTimeMin: 16,
		tags: [
			"Welding",
			"Weld Defects",
			"ASME Sec VIII",
			"AWS D1.1",
			"LOP",
			"LOF",
			"Undercut"
		],
		sections: [{
			headingAr: "العيوب المستوية الخطرة (Planar Discontinuities)",
			headingEn: "Planar / Linear Flaws (Cracks, LOF, LOP)",
			contentAr: "تعتبر العيوب المستوية هي الأخطر على سلامة المنشآت الهندسية لأنها تعمل كمراكز لتركيز الإجهادات (Stress Concentrators) مما يؤدي إلى الانهيار المفاجئ بالكسر الهش أو الكلال:\n1. شروخ اللحام (Weld Cracks): سواء كانت طولية، عرضية، شروخ الفوهة (Crater Cracks)، أو شروخ تحت الغطاء (Underbead Cracks). مرفوضة رفضاً باتاً في جميع الأكواد الهندسية أياً كان حجمها.\n2. نقص الانصهار (Lack of Fusion - LOF): عدم حدوث التحام وتداخل بين معدن اللحام ومعدن الأساس، أو بين طبقات اللحام المتجاورة. يمتاز بجدران مستوية رقيقة يصعب كشفها بـ RT إذا لم يكن الشعاع موازياً للشطفة، ولكنه يكشف بحساسية مطلقة بواسطة UT وPAUT الزاوي.\n3. نقص الاختراق (Lack of Penetration - LOP): فشل معدن اللحام في الوصول إلى جذر الوصلة وصهر حواف الجذر بالكامل. يظهر في RT كخط داكن مستقيم ذي حواف حادة في مركز اللحام.",
			contentEn: "Planar flaws act as severe stress risers, precipitating catastrophic brittle fracture or fatigue propagation:\n1. Cracks (longitudinal, transverse, crater, toe, underbead): Universally rejected across all major fabrication codes regardless of length.\n2. Lack of Fusion (LOF): Absence of metallurgical bond between weld and base metal, or between passes. Features tight planar boundaries; poorly oriented for RT unless beam matches bevel angle, but exceptionally detectable by angle beam UT/PAUT.\n3. Lack of Penetration (LOP): Incomplete fusion through joint root thickness; shows on RT as a sharp, straight dark line running through the weld center.",
			keyPointsAr: ["الشروخ ونقص الانصهار تسمى \"عيوب خطية حادة\" ولا يسمح بأي تفاوت فيها في ASME B31.3 للمشاريع النفطية الحرجة.", "توجيه مسبار PAUT بزاوية متطابقة مع شطفة التحضير (Bevel Angle) يضمن أقصى انعكاس من نقص انصهار جانب الشطفة (Side-wall LOF)."],
			keyPointsEn: ["Cracks and lack of fusion are planar flaws with zero tolerance under severe cyclic service (ASME B31.3).", "Aligning PAUT beam angles to coincide with the joint bevel angle delivers maximum specular reflection from side-wall LOF."]
		}, {
			headingAr: "العيوب الحجمية والهندسية (Volumetric & Geometric Flaws)",
			headingEn: "Volumetric and Geometrical Weld Flaws",
			contentAr: "1. شمولات الخبث (Slag Inclusions): بقايا مادة التدفق (Flux) المحبوسة في اللحامات المنجزة بطرق SMAW أو FCAW أو SAW. تظهر بأشكال متعرجة وغير منتظمة، وتسمح الأكواد بحدود معينة منها طبقاً لسمك الوصلة.\n2. شمولات التنجستن (Tungsten Inclusions): جزيئات متناثرة من قطب التنجستن في لحام TIG/GTAW نتيجة التلامس المباشر مع المصهور. تظهر في RT كبقع بيضاء شديدة النصوع لأن كثافة التنجستن (19.3 g/cm³) أعلى بكثير من الفولاذ (7.8 g/cm³).\n3. الحفر السفلي (Undercut): أخدود محفور في معدن الأساس عند حافة اللحام (Toe). يحدد عمقه المسموح عادة بـ 1 مم أو 10% من السمك أيهما أقل.\n4. عدم المحاذاة (Hi-Lo / Misalignment): اختلاف في استواء سطحي الأنبوبين أو اللوحين قبل اللحام، ويقاس بمقياس Hi-Lo.",
			contentEn: "1. Slag inclusions: Nonmetallic solid flux residue entrapped in SMAW, FCAW, or SAW welds; irregular, jagged geometry; permitted within length limits per code.\n2. Tungsten inclusions: Particles from tungsten electrode contacting molten puddle in GTAW/TIG; shows as brilliant white spots on RT because tungsten density (19.3 g/cm³) exceeds steel (7.8 g/cm³).\n3. Undercut: Groove melted into base metal adjacent to weld toe; allowable depth typically limited to <=1mm or 10% of nominal thickness.\n4. Hi-Lo misalignment: Offset between adjoining pipe or plate surfaces; measured with dedicated Hi-Lo gauge.",
			keyPointsAr: ["المسامية المتجمعة (Cluster Porosity) ومسامية الأنابيب المتعرجة (Wormhole Porosity) تنشأ من تلوث الرطوبة أو الرياح العاتية التي تبدد غاز الحماية.", "ارتفاع غطاء اللحام (Weld Reinforcement / Cap Height) المقبول عادة بين 1.5 و3.5 مم طبقاً للسمك لمنع حدوث تركيز إجهادات عند أصابع اللحام."],
			keyPointsEn: ["Cluster and piping porosity stem from damp electrodes, joint contamination, or wind blowing away shielding gas.", "Weld cap reinforcement is strictly governed (typically 1.5-3.5 mm depending on thickness) to limit stress concentrations at weld toes."]
		}],
		practicalInspectionTipsAr: ["استخدم تقنية الفحص بالموجات فوق الصوتية المتقدمة PAUT وTOFD معاً لتغطية الوصلة: TOFD لقياس عمق وارتفاع الشروخ بدقة، وPAUT لتوصيف نوع العيب ومكانه.", "عند تصوير RT، ميز دائماً بين دلالات الخبث (حواف متموجة غير حادة) ودلالات شروخ الجذر (خطوط دقيقة متعرجة حادة الأطراف)."],
		practicalInspectionTipsEn: ["Deploy complementary PAUT and TOFD: TOFD provides unparalleled depth and sizing accuracy, while PAUT characterizes flaw orientation and nature.", "On radiographs, distinguish rounded irregular slag from sharp jagged root cracks by edge sharpness and branching characteristics."],
		applicableCodes: [
			"ASME Sec VIII Div 1 App. 4 & 12",
			"AWS D1.1 Table 8.1",
			"API 1104 Sec 9",
			"ISO 5817"
		]
	},
	{
		id: "mat-damage-mechanisms",
		category: "materials_processes",
		categoryTitleAr: "علم المواد وعمليات التصنيع وتشكيل العيوب",
		categoryTitleEn: "Materials & Manufacturing Processes",
		titleAr: "آليات التلف والتدهور أثناء الخدمة في المنشآت النفطية والصناعية (API 571)",
		titleEn: "In-Service Damage Mechanisms in Refining & Petrochemicals (API 571)",
		summaryAr: "شروخ التآكل الإجهادي SCC، الهجوم الهيدروجيني HTHA، التآكل تحت العزل CUI، كلال الاهتزازات، التآكل النفاث، وزحف المعادن Creep.",
		summaryEn: "Stress Corrosion Cracking (SCC), High Temperature Hydrogen Attack (HTHA), Corrosion Under Insulation (CUI), vibration fatigue, and creep rupture.",
		badge: "API 571 Mechanisms",
		readTimeMin: 16,
		tags: [
			"API 571",
			"Damage Mechanisms",
			"SCC",
			"HTHA",
			"CUI",
			"Creep",
			"Fatigue"
		],
		sections: [{
			headingAr: "الشروخ البيئية والإجهادية (Environmental Cracking: SCC & HIC)",
			headingEn: "Environmental Assisted Cracking: SCC and HIC",
			contentAr: "تحدث آليات التلف البيئي نتيجة التفاعل المشترك بين الإجهادات الميكانيكية والبيئات الكيميائية الأكالة:\n1. التشقق التآكلي الإجهادي (Stress Corrosion Cracking - SCC):\nيتطلب ثلاثة عناصر متزامنة: معدن حساس، إجهاد شد متبقي أو تشغيلي، وبيئة محددة (مثل الكلوريدات للصلب الأوستنيتي المقاوم للصدأ، أو الأمين/الكاوستك للصلب الكربوني). تمتاز الشروخ بتفرعات شجرية دقيقة مجهرية تنمو عبر الحبيبات (Transgranular) أو بين الحبيبات (Intergranular).\n2. التشقق الناجم عن الهيدروجين (Hydrogen-Induced Cracking - HIC):\nفي بيئات كبريتيد الهيدروجين الرطب (Wet H2S / Sour Service)، تتغلغل ذرات الهيدروجين الذرية داخل الفولاذ وتتجمع عند شمولات المنجنيز وتجاويف التورق لتشكل جزيئات H2 الغازية بضغوط هائلة تسبب انتفاخات هيدروجينية (Hydrogen Blisters) وشروخاً متدرجة الخطوات (Stepwise Cracking).",
			contentEn: "Environmental degradation requires synergy between tensile stress, susceptible metallurgy, and corrosive chemistry:\n1. Stress Corrosion Cracking (SCC): Requires susceptible alloy, tensile stress, and specific electrolyte (chlorides for 300-series stainless, amine/caustic for carbon steel). Characterized by multi-branched transgranular or intergranular crack networks.\n2. Hydrogen Induced Cracking (HIC): In wet H2S (sour service), atomic hydrogen diffuses into steel, recombining at planar inclusions into high-pressure molecular gas, generating blisters and stepwise cracking.",
			keyPointsAr: ["فحص PAUT المتقدم بموجات طولية عالية التردد يكشف تفرعات SCC وتدرجات HIC بكفاءة فائقة.", "تطبيق التسخين لإزالة الإجهادات بعد اللحام (PWHT) يقلل إجهادات الشد المتبقية إلى ما دون العتبة الحرجة لحدوث SCC."],
			keyPointsEn: ["High-frequency longitudinal PAUT maps planar HIC stepwise laminations and SCC branching.", "PWHT stress-relieving reduces tensile residual stresses below the critical threshold required to drive SCC."]
		}, {
			headingAr: "التآكل تحت العزل (CUI) والزحف عالي الحرارة (Creep)",
			headingEn: "Corrosion Under Insulation (CUI) and High Temperature Creep",
			contentAr: "1. التآكل تحت العزل (CUI - Corrosion Under Insulation):\nأحد أخطر أسباب الحوادث في المصافي؛ ينشأ عند تسرب مياه الأمطار أو مياه الإطفاء تحت العوازل الحرارية للأنابيب والأوعية العاملة بين -4°C و175°C، مما يسبب تآكلاً موضعياً حاداً وتنقر تحت الغطاء دون ظهور علامات خارجية. يُفحص باستخدام الأشعة الرقمية العابرة (Profile RT)، أو الموجات الموجهة طويلة المدى (LRUT / GWT)، أو التيارات الدوامية النبضية (PEC) من فوق العازل دون إزالته.\n2. الزحف والتمزق الإجهادي (Creep & Stress Rupture):\nتشوه لدن بطيء وتدريجي يحدث للمعدن المعرض لإجهاد ميكانيكي مستمر عند درجات حرارة مرتفعة تزيد عن 40% من درجة الانصهار المطلقة للمعدن (أعلى من 400°C للصلب الكربوني). يبدأ بتكون فجوات مجهرية دقيقة عند حدود الحبيبات (Cavities) تندمج لتشكل شروخاً دقيقة ثم انهياراً مفاجئاً.",
			contentEn: "1. Corrosion Under Insulation (CUI): Concealed aggressive loss on carbon and low-alloy steel operating between -4°C and 175°C beneath damp insulation. Inspected non-invasively via Pulsed Eddy Current (PEC), Profile Radiography, and Guided Wave UT (LRUT).\n2. Creep: Time-dependent permanent deformation under sustained stress above homologous temperature (>0.4 Tm, ~400°C for steel). Microscopic grain boundary void coalescence leads to micro-fissuring and rupture.",
			keyPointsAr: ["تقنية التيارات الدوامية النبضية (PEC) تقيس متوسط السمك المتبقي لجدار الأنبوب من فوق طبقة العازل وغلاف الألمنيوم الواقي.", "فحص الزحف في أنابيب الأفران يتطلب قياس التمدد القطري (Diametral Creep Strain) ونسخ البنية السطحية المجهرية (In-situ Metallographic Replication)."],
			keyPointsEn: ["Pulsed Eddy Current (PEC) determines remaining wall thickness through insulation and weather jacketing without stripping.", "Creep surveillance on furnace tubes relies on laser diametral swelling checks and in-situ replica metallography."]
		}],
		practicalInspectionTipsAr: ["حدد أولويات فحص CUI في المناطق الأكثر عرضة للرطوبة: الأكواع السفلية، مخارج السقالات، المناطق الملاصقة للدعامات، ونهايات التغطية العازلة.", "في فحص الشروخ الإجهادية SCC، استخدم فحص التيارات الدوامية ET أو الفحص المغناطيسي الفلوري الرطب WFMET كطرق أولية فائقة الحساسية."],
		practicalInspectionTipsEn: ["Prioritize CUI screening at moisture traps: pipe hangers, insulation termination caps, low-point deadlegs, and penetration fittings.", "Deploy wet fluorescent MT or high-frequency surface ET as primary screening tools for tight SCC networks."],
		applicableCodes: [
			"API 571",
			"API 570",
			"API 510",
			"API 580 / 581"
		]
	},
	{
		id: "rad-safety-alara-protection",
		category: "radiation_safety",
		categoryTitleAr: "السلامة الإشعاعية والفيزياء الصحية",
		categoryTitleEn: "Radiation Safety & Health Physics",
		titleAr: "السلامة الإشعاعية الصناعية: مبادئ ALARA، الجرعات وحدود الطوارئ",
		titleEn: "Industrial Radiation Protection: ALARA, Dosimetry & Emergency Protocol",
		summaryAr: "المبادئ الأساسية للوقاية من الإشعاع، وحدات القياس (Sievert, Gray, Roentgen)، أجهزة المسح الإشعاعي وإجراءات الطوارئ عند انحشار المصدر.",
		summaryEn: "Core radiation safety, ALARA guidelines, exposure limits (Sievert, Rem), survey instrumentation, and emergency source recovery procedures.",
		badge: "Radiation Safety",
		readTimeMin: 15,
		tags: [
			"Radiation Safety",
			"ALARA",
			"Dosimetry",
			"Gamma",
			"Emergency",
			"Collimators"
		],
		sections: [{
			headingAr: "المبادئ الثلاثة للوقاية الإشعاعية ومبدأ ALARA",
			headingEn: "The Three Golden Rules and ALARA",
			contentAr: "يهدف مبدأ ALARA (As Low As Reasonably Achievable) إلى تقليل التعرض الإشعاعي إلى أدنى حد ممكن عملياً واقتصادياً. ويعتمد على ثلاثة محاور رئيسية:\n1. الزمن (Time): يتناسب التعرض الإشعاعي التراكمي طردياً مع زمن التواجد في الحقل الإشعاعي. تقليل زمن العمل يعني تقليل الجرعة.\n2. المسافة (Distance): العامل الأكثر فاعلية؛ طبقاً لقانون التربيع العكسي، مضاعفة المسافة من المصدر إلى الضعف تخفض شدة الإشعاع إلى الربع (1/4)، ومضاعفتها عشر مرات تخفض الإشعاع إلى 1/100.\n3. التدريع (Shielding): استخدام مواد كثيفة ذات عدد ذري مرتفع كالرصاص (Lead) أو اليورانيوم المستنفد (Depleted Uranium) أو التنجستن لامتصاص الإشعاع. استخدام الموجهات الرصاصية (Collimators) يخفض مستويات الإشعاع بنسبة تزيد عن 95% في الاتجاهات غير المستهدفة.",
			contentEn: "ALARA (As Low As Reasonably Achievable) dictates minimizing exposure through three cardinal controls:\n1. Time: Accumulated dose is directly proportional to exposure duration. Minimize working time.\n2. Distance: The most potent control; per Inverse Square Law, doubling distance cuts dose rate to 1/4th; tenfold distance cuts it to 1/100th.\n3. Shielding: High-density, high-Z absorbers (lead, tungsten, depleted uranium) attenuate photons. Collimators slash unwanted scatter by >95%.",
			formula: "Dose = \\text{Dose Rate} \\times \\text{Time}, \\quad I_2 = I_1 \\cdot \\left(\\frac{d_1}{d_2}\\right)^2",
			keyPointsAr: ["الحد السنوي الأقصى للجرعة المهنية للعاملين بالإشعاع هو 20 ملي سيفرت (20 mSv/year) طبقاً لـ ICRP والوكالة الدولية للطاقة الذرية IAEA.", "الحد الأقصى للجمهور العام هو 1 ملي سيفرت في السنة (1 mSv/year)."],
			keyPointsEn: ["Maximum occupational annual dose limit for radiographers is 20 mSv/year per ICRP and IAEA guidelines.", "Annual dose limit for the general public is 1 mSv/year."]
		}, {
			headingAr: "أجهزة قياس الإشعاع والجرعات الشخصية (Dosimetry)",
			headingEn: "Radiation Survey Meters and Personal Dosimeters",
			contentAr: "1. أجهزة المسح الإشعاعي (Survey Meters): كاشفات غازية من نوع جيجر-مولر (Geiger-Müller GM) أو غرف التأين (Ion Chambers) لقياس معدل الجرعة الموضعية بوحدات µSv/h أو mR/h. يجب فحصها ومعايرتها دورياً.\n2. أجهزة قياس الجرعات الشخصية التراكمية:\n - مقياس الجرعة الرقمي الإلكتروني (PED / EPD): يعطي قراءة فورية للجرعة التراكمية ومعدل الجرعة مع إنذار صوتي عند تجاوز الحدود.\n - شارات التلألؤ الحراري (TLD) أو الضوئي (OSL): شارات سلبية ترسل شهرياً للمختبر المعتمد لتوثيق السجل الإشعاعي القانوني للمفتش.",
			contentEn: "1. Survey Meters: Geiger-Müller (GM) counters and ion chambers measuring instant dose rates (µSv/h or mR/h); requires daily battery verification and periodic calibration.\n2. Personal Dosimeters:\n - Personal Electronic Dosimeters (PED): Direct-reading active monitors with programmable audible rate/dose alarms.\n - TLD / OSL badges: Passive legal dosimeters processed periodically by accredited labs to document lifetime occupational dose.",
			keyPointsAr: ["يجب تطويق منطقة الفحص بشريط تحذيري عند نقطة يتساوى عندها معدل الإشعاع مع 20 µSv/h (أو 2.5 µSv/h لحدود الجمهور العام).", "وضع لافتات تحذيرية باللغتين العربية والإنجليزية مع شعار الخطر الإشعاعي ثلاثي الشفرات (Trefoil Symbol)."],
			keyPointsEn: ["Establish barricaded controlled boundaries where the dose rate does not exceed 20 µSv/h (or 2.5 µSv/h for public boundary).", "Post illuminated warning signs and radioactive trefoil symbols at all perimeter access points."]
		}],
		practicalInspectionTipsAr: ["قبل فتح كاميرا الإشعاع أو تشغيل أنبوب الأشعة، قِس دائماً الإشعاع حول الكاميرا بمقياس المسح للتأكد من أن المصدر في وضع الأمان المغلق.", "في حالة انحشار المصدر (Source Hang-up): لا تتصرف بمفردك أو تقترب من المصدر بالأيدي المجردة؛ أخلِ المكان فوراً، وسع حدود الطوق الأمني، وأبلغ مسؤول الوقاية الإشعاعية (RSO) لتنفيذ خطة الطوارئ المعتمدة."],
		practicalInspectionTipsEn: ["Prior to handling radiography cameras, measure perimeter dose rate with a calibrated survey meter to confirm source is fully shielded and locked.", "In a source hang-up emergency: Never attempt manual recovery; immediately retreat, expand physical barricade perimeter, and notify the designated Radiation Safety Officer (RSO)."],
		applicableCodes: [
			"10 CFR Part 20 & 34",
			"IAEA SSG-11",
			"ISO 3999",
			"ASME Sec V Art. 2"
		]
	}
];
var NDT_DEFECT_ATLAS = [
	{
		id: "defect-lack-of-fusion",
		nameAr: "نقص الانصهار (Lack of Fusion - LOF)",
		nameEn: "Lack of Fusion (LOF)",
		origin: "Welding",
		originAr: "أثناء اللحام (عمليات التصنيع)",
		criticality: "Critical (Rejection Mandatory)",
		criticalityAr: "حرج جداً (مرفوض قطعياً)",
		morphologyAr: "انفصال مستوي ثنائي الأبعاد ذو أطراف حادة وضيق جداً، يمتد بمحاذاة شطفة الوصلة أو بين مسارات اللحام المتجاورة.",
		morphologyEn: "Tight two-dimensional planar separation with sharp tips running parallel to joint bevel or between weld passes.",
		rootCausesAr: [
			"طاقة قوس منخفضة جداً (مدخل حرارة غير كافٍ لصهر جدار الشطفة).",
			"سرعة حركة اللحام أسرع من اللازم، مما يسمح للبركة بالتقدم فوق معدن بارد.",
			"توجيه خاطئ لقطب اللحام أو عدم إزالة طبقة الأكسيد أو الخبث بين المسارات."
		],
		rootCausesEn: [
			"Insufficient heat input to melt base metal bevel face.",
			"Excessive travel speed allowing weld pool to roll ahead of arc.",
			"Incorrect electrode angle or failure to grind interpass slag/oxides."
		],
		detectionMatrix: [
			{
				method: "UT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يكشف بحساسية قصوى بالمسبار الزاوي (Angle Beam) عند توجيه الحزمة بزاوية متعامدة مع شطفة التحضير، ويعطي صدى حاداً ذا سعة عالية.",
				descriptionEn: "Superior sensitivity with angle beam UT when beam angle strikes perpendicular to the weld bevel face."
			},
			{
				method: "RT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "يصعب كشفه إذا لم يكن شعاع الإشعاع موازياً تماماً لمستوى الانفصال، حيث يظهر كخط رفيع داكن ذي حافة حادة واحدة.",
				descriptionEn: "Difficult to detect unless radiation beam is aligned within ~5° of the flaw plane; appears as a fine, sharp dark line."
			},
			{
				method: "VT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "لا يرى بالعين إلا إذا كان مفتوحاً على السطح الخارجي عند أصابع اللحام أو غطاء الوصلة.",
				descriptionEn: "Visible only if breaking out to the weld cap toe or root surface."
			},
			{
				method: "PT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "ممتاز للشروخ ونقص الانصهار السطحي عند شطفة الجذر أو الغطاء بعد إزالة الخبث.",
				descriptionEn: "High detectability if discontinuity is open to an accessible surface."
			},
			{
				method: "MT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "حساسية مطلقة لنقص الانصهار السطحي وتحت السطحي القريب في المواد الفيرومغناطيسية.",
				descriptionEn: "Highly sensitive for surface and near-subsurface fusion defects in ferromagnetic steels."
			},
			{
				method: "ET",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "يكشف الشقوق السطحية ونقص الانصهار عند أصابع اللحام في المواد الموصلة حتى عمق 3-5 مم.",
				descriptionEn: "Effective for surface-breaking weld toe fusion defects in conductive alloys."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "مرفوض كلياً في ASME Sec VIII Div 1 (UW-51), ASME B31.3 (Severe Cyclic & Normal), وAWS D1.1 أياً كان طوله.",
		asmeAwsAcceptanceCriteriaEn: "Zero tolerance: completely rejectable under ASME Sec VIII UW-51, ASME B31.3 Table 341.3.2, and AWS D1.1.",
		preventionMethodAr: "زيادة تيار اللحام، تقليل سرعة الحركة، المحافظة على زاوية قطب سليمة، والتنظيف الجيد بين الطبقات بالتجليخ.",
		preventionMethodEn: "Increase amperage, optimize travel speed, ensure proper electrode oscillation, and thoroughly grind interpass surfaces."
	},
	{
		id: "defect-lack-of-penetration",
		nameAr: "نقص الاختراق في الجذر (Lack of Root Penetration - LOP)",
		nameEn: "Lack of Penetration (LOP)",
		origin: "Welding",
		originAr: "أثناء اللحام في منطقة الجذر",
		criticality: "Critical (Rejection Mandatory)",
		criticalityAr: "حرج جداً (مرفوض قطعياً)",
		morphologyAr: "فجوة طولية مستقيمة في مركز جذر اللحام تمتد بطول الوصلة وتنتج عن عدم انصهار وجه الجذر (Root Face).",
		morphologyEn: "Straight longitudinal linear void located precisely at weld root center, leaving unfused root faces.",
		rootCausesAr: [
			"فجوة جذر ضيقة جداً (Root Gap too small).",
			"وجه جذر عريض أكثر من اللازم (Root Face / Land too thick).",
			"تيار لحام منخفض جداً في مسار الجذر (Root Pass).",
			"قطب لحام كبير القطر لا يصل لعمق الجذر."
		],
		rootCausesEn: [
			"Root gap too narrow for electrode access.",
			"Root face/land excessively thick.",
			"Insufficient welding current during root pass deposition.",
			"Electrode diameter too large for the joint preparation."
		],
		detectionMatrix: [
			{
				method: "RT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يكشف بوضوح تام كخط داكن ومستقيم ذي حواف حادة متوازية في منتصف اللحام على طول الجذر.",
				descriptionEn: "Readily identified as a sharp, straight dark linear indication centered in the weld root."
			},
			{
				method: "UT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يعطي صدى ذا سعة عالية جداً عند مسح الجذر بالمسبار الزاوي، ويثبت مكانه عند عمق الجذر الاسمي.",
				descriptionEn: "High amplitude corner reflection at root depth; easily mapped with angle beam UT/PAUT."
			},
			{
				method: "VT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يكشف بالعين المجردة أو بالمنظار من داخل الأنبوب كأخدود مرئي غير مصهور في الجذر.",
				descriptionEn: "Easily observed from inside open-bore piping using direct visual or borescope inspection."
			},
			{
				method: "PT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يكشف بوضوح إذا كان سطح الجذر متاحاً للتطبيق والتنظيف.",
				descriptionEn: "Immediately detected if the root side is accessible for penetrant processing."
			},
			{
				method: "MT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يكشف على سطح الجذر، وفي بعض الحالات الرقيقة من السطح المقابل باستخدام HWAC/DC.",
				descriptionEn: "Excellent on accessible root; occasionally detectable from cap side in thin walls using HWAC."
			},
			{
				method: "ET",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "مطبق من داخل الأنابيب ذات القطر الصغير بمسابر داخلية (Bobbin Probes).",
				descriptionEn: "Useful from ID using internal rotating or bobbin probes."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "مرفوض كلياً في معظم أوعية الضغط والمواسير الحرجة؛ تسمح API 1104 بطول تراكمي محدد (مثلاً 25 مم لكل 300 مم لحام) في خطوط الأنابيب العامة.",
		asmeAwsAcceptanceCriteriaEn: "Zero allowance under ASME Sec VIII & B31.3; API 1104 permits up to 25mm aggregate in 300mm length for cross-country pipelines.",
		preventionMethodAr: "ضبط فجوة الجذر بدقة (2.5 إلى 3.2 مم)، ترقيق وجه الجذر (1.5 مم)، وضمان وصول قطب اللحام لعمق الجذر مع تيار ملائم.",
		preventionMethodEn: "Ensure adequate root gap (2.5-3.2 mm), correct root face height (~1.5 mm), and proper root pass amperage."
	},
	{
		id: "defect-thermal-fatigue-cracks",
		nameAr: "شروخ الكلال الحراري والميكانيكي (Fatigue Cracking)",
		nameEn: "Mechanical & Thermal Fatigue Cracks",
		origin: "In-Service Degradation",
		originAr: "أثناء الخدمة والتشغيل الدوري",
		criticality: "Critical (Rejection Mandatory)",
		criticalityAr: "حرج جداً (مرفوض قطعياً)",
		morphologyAr: "شروخ دقيقة تبدأ من السطح عند نقاط تركيز الإجهاد (أصابع اللحام، التآكل، الثقوب) وتنتشر عمودياً على اتجاه الإجهادات المتكررة.",
		morphologyEn: "Fine, tight cracks initiating at surface stress concentrators and propagating perpendicular to cyclic principal tensile stress.",
		rootCausesAr: [
			"أحمال ميكانيكية متذبذبة ومتكررة تتجاوز حد الكلال (Endurance Limit).",
			"دورات تسخين وتبريد سريعة متكررة تسبب تمدداً وانكماشاً حرارياً مقيداً.",
			"وجود عيوب هندسية كالحفر السفلي أو شروخ تصنيعية عملت كبادئ للشرخ."
		],
		rootCausesEn: [
			"Repetitive cyclic loading exceeding structural fatigue threshold.",
			"Cyclic thermal transients generating restrained expansion and contraction.",
			"Pre-existing geometrical notches (undercut, excess weld toe angle) serving as initiation sites."
		],
		detectionMatrix: [
			{
				method: "MT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "الطريقة الأفضل عالمياً للشروخ السطحية في الفولاذ الكربوني باستخدام التيار المتناوب AC والمساحيق المضيئة.",
				descriptionEn: "Benchmark method for ferromagnetic materials using AC yoke and fluorescent wet magnetic particles."
			},
			{
				method: "PT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "ممتازة للسبائك غير المغناطيسية (ستانلس ستيل، ألومنيوم، إنكونيل) باستخدام النوع الفلوري Type I.",
				descriptionEn: "Superior for non-magnetic alloys (austenitic stainless, nickel alloys) using Type I fluorescent penetrant."
			},
			{
				method: "ET",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "قادرة على كشف شروخ الكلال السطحية حتى من خلال طبقات الطلاء والدهان بسماكة تصل إلى 2 مم دون الحاجة لإزالته.",
				descriptionEn: "Can detect tight surface fatigue cracks through non-conductive paint coatings up to 2mm thick without paint stripping."
			},
			{
				method: "UT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "ضرورية لتحديد عمق الشرخ داخل الجدار (Depth Sizing) باستخدام تقنيات TOFD وPAUT.",
				descriptionEn: "Crucial for determining crack propagation depth and remaining wall ligament using TOFD and PAUT."
			},
			{
				method: "RT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "ضعيفة جداً لأن شروخ الكلال ضيقة ومحكمة (Tight) ولا تظهر إلا إذا كانت عميقة جداً وبمحاذاة تامة مع حزمة الأشعة.",
				descriptionEn: "Low probability of detection due to tight crack closure unless beam orientation matches crack plane exactly."
			},
			{
				method: "VT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "ممكنة عند استخدام عدسات مكبرة (5x إلى 10x) وإضاءة مائلة مساعدة بعد تنظيف السطح.",
				descriptionEn: "Detects macro-cracks with high magnification and angled lighting after rigorous cleaning."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "مرفوض كلياً تحت جميع ظروف التشغيل؛ يتطلب تقييم صلاحية الخدمة (FFS per API 579) أو الاستبدال الفوري.",
		asmeAwsAcceptanceCriteriaEn: "Zero tolerance under any code; requires engineering fitness-for-service assessment (API 579) or repair/replacement.",
		preventionMethodAr: "تنعيم أصابع اللحام بالتجليخ (Toe Grinding / TIG Dressing) لتقليل تركيز الإجهاد، وعزل الاهتزازات الميكانيكية.",
		preventionMethodEn: "Weld toe profile grinding / TIG dressing to eliminate stress risers, vibration dampening, and cyclic thermal control."
	},
	{
		id: "defect-porosity-wormhole",
		nameAr: "المسامية ومسامية الأنابيب المتعرجة (Porosity & Wormholes)",
		nameEn: "Porosity & Wormhole Porosity",
		origin: "Welding",
		originAr: "أثناء اللحام (حبس الغازات)",
		criticality: "Minor / Acceptable within limits",
		criticalityAr: "ثانوي (مقبول ضمن حدود هندسية محددة)",
		morphologyAr: "تجاويف كروية أو أسطوانية ناعمة الجدران محبوسة في باطن اللحام تنشأ عن انحباس الغازات المنبعثة أثناء التجمد.",
		morphologyEn: "Smooth-walled spherical or cylindrical voids entrapped within solidifying weld metal from evolving gases.",
		rootCausesAr: [
			"رطوبة على أقطاب اللحام أو داخل بودرة الفلكس.",
			"رياح شديدة تشتت غاز الحماية (Shielding Gas) في لحام MIG أو TIG.",
			"وجود زيوت، صدأ، دهان، أو رطوبة على أسطح شطفة اللحام قبل البدء."
		],
		rootCausesEn: [
			"Moisture on welding electrodes or submerged arc flux.",
			"Wind drafts blowing away shielding gas in GMAW or GTAW processes.",
			"Contaminants (oil, rust, paint, grease) on joint preparation faces."
		],
		detectionMatrix: [
			{
				method: "RT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "الطريقة المثالية لكشف المسامية؛ تظهر كبقع دائرية داكنة ذات حدود ناعمة محددة بوضوح على الفيلم أو الكاشف الرقمي.",
				descriptionEn: "Benchmark method; appears as distinct, well-defined dark rounded spots on radiographs."
			},
			{
				method: "UT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "تعطي أصداء صغيرة نسبياً ذات سعة متذبذبة لأن الأسطح الكروية تشتت الصوت في جميع الاتجاهات دون انعكاس مرآوي قوي.",
				descriptionEn: "Moderate amplitude echoes; spherical geometry scatters ultrasound omnidirectionally."
			},
			{
				method: "VT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "تكشف فقط إذا وصلت المسامية إلى غطاء اللحام السطحي (Surface Porosity).",
				descriptionEn: "Detects only surface-breaking pinholes on the weld cap."
			},
			{
				method: "PT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "تكشف بحساسية فائقة المسامية والفتحات الميكروية المفتوحة على السطح وتظهر كنقاط دائرية متوهجة.",
				descriptionEn: "Highly sensitive for pinholes breaking out to accessible surfaces."
			},
			{
				method: "MT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "ضعيفة للمسامية العميقة؛ تكشف فقط المسام المفتوحة على السطح مباشرة.",
				descriptionEn: "Poor for internal porosity; resolves only surface-breaking pores."
			},
			{
				method: "ET",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "غير مخصصة للمسامية الحجمية العميقة.",
				descriptionEn: "Not recommended for buried volumetric gas voids."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "تسمح ASME Sec VIII وAWS D1.1 بمسامية متفرقة بأقطار تقل عن 1/4 السمك وبحد أقصى 4 مم، مع شروط للمسافات التراكمية.",
		asmeAwsAcceptanceCriteriaEn: "ASME Sec VIII App. 4 charts allow isolated spherical porosity under 1/4 thickness (max 4mm); piping codes regulate cluster spacing.",
		preventionMethodAr: "تجفيف أقطاب اللحام في الأفران المعتمدة، تنظيف الشطفة حتى اللمعان المعدني، وتوفير حواجز واقية من الرياح.",
		preventionMethodEn: "Bake low-hydrogen electrodes in holding ovens, grind joint prep to bright metal, and install wind shelters."
	},
	{
		id: "defect-slag-inclusions",
		nameAr: "شمولات الخبث غير المعدني (Slag Inclusions)",
		nameEn: "Non-Metallic Slag Inclusions",
		origin: "Welding",
		originAr: "أثناء اللحام (عمليات اللحام بالقوس المغطى)",
		criticality: "Major",
		criticalityAr: "رئيسي (يسمح بحدود طولية محددة)",
		morphologyAr: "مركبات أكسيدية وغير معدنية محتجزة في باطن اللحام ذات حواف متموجة أو غير منتظمة بين مسارات اللحام المتجاورة.",
		morphologyEn: "Nonmetallic solid oxides and flux residues entrapped within weld metal, featuring irregular or jagged boundaries.",
		rootCausesAr: [
			"عدم إزالة الخبث بالشاكوش والفرشاة والتجليخ بين مسارات اللحام المتتالية.",
			"تذبذب تيار اللحام أو زاوية سلك اللحام غير المناسبة مما يؤدي لسبق الخبث لحمام المصهور.",
			"وجود شطفات ضيقة جداً ذات زوايا حادة يصعب تنظيفها."
		],
		rootCausesEn: [
			"Inadequate deslagging and wire brushing between successive weld passes.",
			"Incorrect electrode angle allowing molten slag to run ahead of the arc.",
			"Narrow joint bevel groove preventing complete slag clearing."
		],
		detectionMatrix: [
			{
				method: "RT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "تظهر كدلالات داكنة متموجة غير منتظمة الحواف تتبع عادة خط مسارات اللحام.",
				descriptionEn: "Appears as elongated dark indications with irregular, wavy boundaries parallel to weld passes."
			},
			{
				method: "UT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "تعطي أصداء متعددة القمم (Multi-peaked signals) عند تحريك المسبار بسبب خشونة أسطح الخبث.",
				descriptionEn: "Produces jagged, multi-peaked echoes as probe traverses across rough irregular slag interfaces."
			},
			{
				method: "VT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "لا تكشف الخبث الداخلي المدفون تحت السطح.",
				descriptionEn: "Cannot detect internal subsurface slag."
			},
			{
				method: "PT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "تكشف الخبث المفتوح على السطح فقط بعد إزالة التدفق الخارجي.",
				descriptionEn: "Detects surface-exposed slag cavities."
			},
			{
				method: "MT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "تكشف الخبث القريب من السطح حتى عمق 2-3 مم بتيار HWAC.",
				descriptionEn: "Detects near-surface slag using HWAC."
			},
			{
				method: "ET",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "غير مخصصة لكشف الخبث في اللحامات الفولاذية.",
				descriptionEn: "Not suited for weld slag detection."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "تحدد ASME Sec VIII وAWS D1.1 طول الخبث المسموح به كدالة في سمك الجدار (مثلاً طول فردي لا يتجاوز 6 مم للسمك حتى 19 مم).",
		asmeAwsAcceptanceCriteriaEn: "Governed by length charts in ASME UW-51 and AWS D1.1 (isolated slag <= 6mm for thicknesses up to 19mm).",
		preventionMethodAr: "التنظيف والتجليخ الميكانيكي الدقيق للخبث بين كل مسار وآخر، والتحكم في زاوية وحركة القطب.",
		preventionMethodEn: "Rigorous interpass deslagging with chipping hammer and power grinder, plus optimal electrode progression."
	},
	{
		id: "defect-undercut-groove",
		nameAr: "الحفر السفلي عند أصابع اللحام (Undercut)",
		nameEn: "Weld Toe Undercut",
		origin: "Welding",
		originAr: "أثناء اللحام (أصابع وغطاء اللحام)",
		criticality: "Major",
		criticalityAr: "رئيسي (محدد بعمق وأطوال دقيقة في الكود)",
		morphologyAr: "أخدود أو حفرة ميكانيكية انصهرت في معدن الأساس بمحاذاة أصابع اللحام (Toe) دون أن تملأ بمعدن اللحام.",
		morphologyEn: "A sharp groove or notch melted into base metal adjacent to the weld toe and left unfilled by weld puddle.",
		rootCausesAr: [
			"تيار لحام مرتفع جداً (Amperage too high).",
			"جهد القوس الكهربي عالي جداً (Arc length too long).",
			"سرعة حركة اللحام مفرطة أو توجيه خاطئ للقطب نحو حافة الشطفة دون وقوف كافٍ عند الأطراف (Dwell Time)."
		],
		rootCausesEn: [
			"Excessive welding current (amperage too high).",
			"Excessive arc voltage / arc length too long.",
			"Excessive travel speed or improper weaving dwell at joint edges."
		],
		detectionMatrix: [
			{
				method: "VT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "الطريقة الأساسية للكشف والقياس؛ يُقاس عمقه بدقة باستخدام مقياس كامبريدج أو مقياس الحفر الميكانيكي.",
				descriptionEn: "Primary inspection method; depth is measured directly using Cambridge gauge or dial pit gauge."
			},
			{
				method: "PT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يظهر كخط متصل ملون أو فلوري بمحاذاة حافة اللحام.",
				descriptionEn: "Shows as a distinct continuous linear indication running along the weld toe."
			},
			{
				method: "MT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "تتجمع الجسيمات المغناطيسية بكثافة داخل أخدود الحفر السفلي بفضل تسرب الفيض.",
				descriptionEn: "Magnetic particles gather densely in the undercut notch due to localized flux leakage."
			},
			{
				method: "RT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "يظهر كشريط داكن عريض نوعاً ما ذي حافة خارجية غير حادة بمحاذاة خط اللحام.",
				descriptionEn: "Appears on radiographs as an irregular dark band along the outer weld edge boundary."
			},
			{
				method: "UT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "يكشف بالمسبار الزاوي كصدى سطحي يقع عند موضع أصابع اللحام في الرجل الأولى أو الثانية.",
				descriptionEn: "Identified by angle beam shear wave as a surface toe echo."
			},
			{
				method: "ET",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "يكشف الأخدود بدقة ويفصل بين عمق الحفر السفلي والشروخ السطحية المرافقة.",
				descriptionEn: "Resolves notch depth and distinguishes undercut from toe fatigue cracking."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "تشترط AWS D1.1 ألا يتجاوز عمق الحفر 1 مم للسمك حتى 25 مم، وبحد أقصى 1.6 مم للألواح الأسمك؛ وASME B31.3 يمنع تجاوزه 1 مم أو 10% من السمك.",
		asmeAwsAcceptanceCriteriaEn: "AWS D1.1 limits depth to <= 1mm for t <= 25mm (max 1.6mm for thicker plate); ASME B31.3 restricts to <= 1mm or 10% of nominal wall.",
		preventionMethodAr: "خفض تيار اللحام، تقليل طول القوس الكهربي، تهدئة سرعة الحركة، والوقوف عند حواف المسار لملء الحفر.",
		preventionMethodEn: "Reduce welding amperage, shorten arc length, moderate travel speed, and increase weaving dwell at groove edges."
	},
	{
		id: "defect-lamellar-tearing",
		nameAr: "التمزق الصفيحي في الألواح السميكة (Lamellar Tearing)",
		nameEn: "Lamellar Tearing in Heavy Plate",
		origin: "Welding",
		originAr: "أثناء اللحام (إجهادات الانكماش عبر السمك Z-Direction)",
		criticality: "Critical (Rejection Mandatory)",
		criticalityAr: "حرج جداً (مرفوض قطعياً)",
		morphologyAr: "تمزقات وانفصالات مدرجة تشبه السلالم (Terraced / Stepped Cracks) تنمو موازية لأسطح الألواح المدرفلة أسفل خط اللحام مباشرة.",
		morphologyEn: "Stepped, terraced subterranean ruptures propagating parallel to plate rolling direction beneath high-restraint T- and corner welds.",
		rootCausesAr: [
			"إجهادات شد وانكماش عالية جداً في اتجاه سمك اللوحة (Through-Thickness / Z-Direction).",
			"وجود شمولات غير معدنية مفلطحة من كبريتيدات المنجنيز وسيليكات الألومنيوم موازية لسطح الدرفلة.",
			"تصميم وصلات زاوية (T-Joints / Corner Joints) ذات تقييد عالي وألواح سميكة (>25 مم)."
		],
		rootCausesEn: [
			"High through-thickness (Z-direction) tensile contraction shrinkage stresses.",
			"Elongated planar non-metallic inclusions (manganese sulfides, silicates) from rolling.",
			"Highly restrained full-penetration T- and corner joint geometries on heavy plate (>25mm)."
		],
		detectionMatrix: [
			{
				method: "UT",
				detectability: "High",
				detectabilityAr: "عالية جداً",
				descriptionAr: "الطريقة الأساسية لكشف التمزق الصفيحي المدفون تحت اللحام بالموجات الطولية المستقيمة (0°) والمسابر الزاوية.",
				descriptionEn: "Primary inspection method; straight-beam (0°) and angle-beam UT detect stepped subsurface tears."
			},
			{
				method: "VT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "لا يرى إلا إذا امتد التمزق وخرج إلى حافة اللوحة المكشوفة.",
				descriptionEn: "Invisible unless tearing propagates to plate exterior edges."
			},
			{
				method: "PT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "تكشف التمزقات الواصلة إلى حواف اللوحة الجانبية.",
				descriptionEn: "Detects tears emerging onto edge surfaces."
			},
			{
				method: "MT",
				detectability: "Moderate",
				detectabilityAr: "متوسطة",
				descriptionAr: "تكشف التمزقات عند حواف الألواح المكشوفة.",
				descriptionEn: "Detects edge-breaking lamellar indications."
			},
			{
				method: "RT",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "ضعيفة جداً لأن اتجاه التمزقات الموازي لسطح اللوحة يكون متعامداً مع شعاع الأشعة.",
				descriptionEn: "Low detectability because tearing plane is perpendicular to radiation beam."
			},
			{
				method: "ET",
				detectability: "Low",
				detectabilityAr: "منخفضة",
				descriptionAr: "غير مخصصة لكشف التمزق الصفيحي العميق.",
				descriptionEn: "Not applicable for deep lamellar tearing."
			}
		],
		asmeAwsAcceptanceCriteriaAr: "مرفوض كلياً؛ يعتبر عيباً إنشائياً مدمراً يستلزم إزالة اللحام ومعدن الأساس المتضرر واستبداله أو إعادة تصميمه.",
		asmeAwsAcceptanceCriteriaEn: "Zero tolerance under AWS D1.1 and ASME; constitutes severe structural failure requiring excavation and redesign.",
		preventionMethodAr: "استخدام فولاذ عالي المطيلية في اتجاه السمك (Z-Grade Steel per ASTM A770)، وتعديل تصميم الوصلة لتوزيع إجهادات الانكماش.",
		preventionMethodEn: "Specify through-thickness ductile steel (Z-quality per ASTM A770), buttering layers, and joint redesign to relieve Z-strain."
	}
];
var NDT_INTERACTIVE_FORMULAS = [
	{
		id: "formula-ut-near-field",
		nameAr: "حساب مسافة الحقل القريب للمسبار فوق الصوتي (Near Field - N)",
		nameEn: "Ultrasonic Transducer Near Field Distance (N)",
		method: "UT",
		formulaLatex: "N = \\frac{D^2 - \\lambda^2}{4\\lambda} \\approx \\frac{D^2 \\cdot f}{4 \\cdot v}",
		descriptionAr: "تحسب مسافة الحقل القريب (منطقة فرينل) التي تتذبذب فيها سعة ضغط الصوت بشدة، حيث لا يجوز الاعتماد على سعة الصدى لتقدير حجم العيوب داخل هذه المنطقة.",
		descriptionEn: "Calculates the Fresnel near-field distance where acoustic pressure oscillates heavily; flaw sizing by amplitude is invalid inside this zone.",
		variables: [
			{
				symbol: "D",
				nameAr: "قطر الكريستالة الفعال",
				nameEn: "Transducer Element Diameter",
				unit: "mm",
				defaultValue: 12.7,
				min: 3,
				max: 50,
				step: .5
			},
			{
				symbol: "f",
				nameAr: "التردد الاسمي للمسبار",
				nameEn: "Probe Frequency",
				unit: "MHz",
				defaultValue: 4,
				min: .5,
				max: 20,
				step: .5
			},
			{
				symbol: "v",
				nameAr: "سرعة الصوت في المادة",
				nameEn: "Acoustic Sound Velocity",
				unit: "m/s",
				defaultValue: 5920,
				min: 1e3,
				max: 7e3,
				step: 10
			}
		],
		calculate: (inputs) => {
			const D = inputs.D;
			const f = inputs.f * 1e6;
			const lambda = inputs.v * 1e3 / f;
			const N = D * D / (4 * lambda);
			return {
				result: parseFloat(N.toFixed(2)),
				unit: "mm",
				formattedAr: `مسافة الحقل القريب (N) = ${N.toFixed(1)} مم (الطول الموجي λ = ${lambda.toFixed(2)} مم)`,
				formattedEn: `Near Field (N) = ${N.toFixed(1)} mm (Wavelength λ = ${lambda.toFixed(2)} mm)`,
				explanationAr: `حتى مسافة ${N.toFixed(1)} مم من وجه المسبار تقع منطقة الحقل القريب (Fresnel Zone). أي عيوب تقع بعد هذه المسافة تقع في الحقل البعيد (Fraunhofer Zone) حيث يتناقص الضغط بانتظام مع المسافة ويمكن تطبيق منحنيات DAC وDGS بدقة.`,
				explanationEn: `Up to ${N.toFixed(1)} mm from probe face is the near field (Fresnel zone). Flaws beyond this boundary reside in the far field (Fraunhofer zone) where sound decays smoothly and DAC/DGS sizing is valid.`
			};
		}
	},
	{
		id: "formula-snells-law",
		nameAr: "قانون سنيل للانكسار وحساب زوايا مسابر الفحص (Snell’s Law)",
		nameEn: "Snell’s Law & Refracted Angle Calculator",
		method: "UT",
		formulaLatex: "\\frac{\\sin \\theta_1}{v_1} = \\frac{\\sin \\theta_2}{v_2} \\implies \\theta_2 = \\arcsin\\left( \\frac{v_2}{v_1} \\cdot \\sin \\theta_1 \\right)",
		descriptionAr: "حساب زاوية انكسار الموجة القصية أو الطولية داخل المعدن بمعرفة زاوية ميل الإسفين وسرعات الصوت في الوسطين.",
		descriptionEn: "Calculates the refracted wave angle inside steel given the wedge incident angle and material velocities.",
		variables: [
			{
				symbol: "theta1",
				nameAr: "زاوية السقوط في الإسفين",
				nameEn: "Incident Angle in Wedge",
				unit: "deg",
				defaultValue: 38,
				min: 0,
				max: 80,
				step: .5
			},
			{
				symbol: "v1",
				nameAr: "سرعة الصوت في الإسفين (Lucite)",
				nameEn: "Wedge Velocity (Lucite)",
				unit: "m/s",
				defaultValue: 2730,
				min: 2e3,
				max: 3500,
				step: 10
			},
			{
				symbol: "v2",
				nameAr: "سرعة الصوت القصية في المعدن",
				nameEn: "Refracted Velocity (Steel Shear)",
				unit: "m/s",
				defaultValue: 3240,
				min: 2500,
				max: 6500,
				step: 10
			}
		],
		calculate: (inputs) => {
			const theta1Rad = inputs.theta1 * Math.PI / 180;
			const sinTheta2 = inputs.v2 / inputs.v1 * Math.sin(theta1Rad);
			if (sinTheta2 > 1) return {
				result: 90,
				unit: "deg (Total Reflection)",
				formattedAr: `تجاوزت الزاوية الحرجة (انعكاس كلي داخل الإسفين)`,
				formattedEn: `Beyond critical angle (Total internal reflection)`,
				explanationAr: `زاوية السقوط ${inputs.theta1}° تجاوزت الزاوية الحرجة لهذا النمط من الموجات، وبالتالي لن ينفذ الصوت إلى داخل القطعة.`,
				explanationEn: `Incident angle ${inputs.theta1}° exceeds the critical angle for this velocity pairing; no refraction occurs.`
			};
			const theta2Deg = Math.asin(sinTheta2) * 180 / Math.PI;
			return {
				result: parseFloat(theta2Deg.toFixed(1)),
				unit: "deg",
				formattedAr: `زاوية الانكسار في المعدن (θ₂) = ${theta2Deg.toFixed(1)}°`,
				formattedEn: `Refracted Angle (θ₂) = ${theta2Deg.toFixed(1)}°`,
				explanationAr: `زاوية انكسار الصوت الناتجة داخل المعدن هي ${theta2Deg.toFixed(1)}°. وهي زاوية المسح الفعلية التي يجب ضبط جهاز الـ UT عليها.`,
				explanationEn: `The actual refracted inspection angle inside the steel is ${theta2Deg.toFixed(1)}°. Configure instrument calibration angle to this value.`
			};
		}
	},
	{
		id: "formula-acoustic-beam-divergence",
		nameAr: "حساب زاوية تشتت الحزمة الصوتية (Beam Spread Angle - θ)",
		nameEn: "Ultrasonic Beam Divergence Angle (θ)",
		method: "UT",
		formulaLatex: "\\sin \\theta_0 = 1.22 \\cdot \\frac{\\lambda}{D}, \\quad \\sin \\theta_{-6\\text{dB}} = 0.51 \\cdot \\frac{\\lambda}{D}",
		descriptionAr: "حساب زاوية تشتت وانفراج الحزمة الصوتية في الحقل البعيد لتحديد مدى تغطية العيوب وتجنب الانعكاسات الكاذبة من جدران القطعة.",
		descriptionEn: "Calculates the Fraunhofer beam spread half-angle to evaluate inspection coverage and avoid sidewall reflections.",
		variables: [
			{
				symbol: "D",
				nameAr: "قطر الكريستالة الفعال",
				nameEn: "Crystal Diameter",
				unit: "mm",
				defaultValue: 12.7,
				min: 3,
				max: 35,
				step: .5
			},
			{
				symbol: "f",
				nameAr: "تردد المسبار",
				nameEn: "Probe Frequency",
				unit: "MHz",
				defaultValue: 4,
				min: .5,
				max: 15,
				step: .5
			},
			{
				symbol: "v",
				nameAr: "سرعة الصوت في المادة",
				nameEn: "Sound Velocity",
				unit: "m/s",
				defaultValue: 5920,
				min: 1e3,
				max: 7e3,
				step: 10
			}
		],
		calculate: (inputs) => {
			const D = inputs.D;
			const lambda = inputs.v * 1e3 / (inputs.f * 1e6);
			const sinEdge = 1.22 * lambda / D;
			const sin6dB = .51 * lambda / D;
			const degEdge = sinEdge <= 1 ? Math.asin(sinEdge) * 180 / Math.PI : 90;
			const deg6dB = sin6dB <= 1 ? Math.asin(sin6dB) * 180 / Math.PI : 90;
			return {
				result: parseFloat(deg6dB.toFixed(1)),
				unit: "deg",
				formattedAr: `زاوية انفراج الحزمة عند -6dB = ${deg6dB.toFixed(1)}° (إلى الحافة = ${degEdge.toFixed(1)}°)`,
				formattedEn: `Beam Spread (-6dB) = ${deg6dB.toFixed(1)}° (Zero-edge = ${degEdge.toFixed(1)}°)`,
				explanationAr: `تنفرج الحزمة الصوتية بزاوية نصف انفراج ${deg6dB.toFixed(1)}° عند انخفاض سعة الإشارة إلى النصف (-6 dB). القطر الأكبر والتردد الأعلى يقللان الانفراج ويجعلان الحزمة أكثر تركيزاً.`,
				explanationEn: `The acoustic beam diverges with a half-angle of ${deg6dB.toFixed(1)}° at -6dB drop. Larger crystal diameter and higher frequency minimize beam spread.`
			};
		}
	},
	{
		id: "formula-inverse-square-law",
		nameAr: "قانون التربيع العكسي للإشعاع وحساب زمن التعريض والمسافة",
		nameEn: "Inverse Square Law for Radiation & Exposure Time",
		method: "RT",
		formulaLatex: "\\frac{I_1}{I_2} = \\frac{d_2^2}{d_1^2} \\implies T_2 = T_1 \\cdot \\left(\\frac{d_2}{d_1}\\right)^2",
		descriptionAr: "حساب زمن التعريض الجديد أو معدل الجرعة الإشعاعية عند تغيير مسافة المصدر عن الفيلم (SFD) أو حساب المسافة الآمنة للطوق.",
		descriptionEn: "Calculates adjusted exposure time or radiation intensity when Source-to-Film Distance (SFD) changes.",
		variables: [
			{
				symbol: "t1",
				nameAr: "زمن التعريض الأولي",
				nameEn: "Initial Exposure Time",
				unit: "min",
				defaultValue: 3,
				min: .1,
				max: 60,
				step: .1
			},
			{
				symbol: "d1",
				nameAr: "المسافة الأولية (SFD 1)",
				nameEn: "Initial Distance (SFD 1)",
				unit: "cm",
				defaultValue: 50,
				min: 10,
				max: 300,
				step: 5
			},
			{
				symbol: "d2",
				nameAr: "المسافة الجديدة (SFD 2)",
				nameEn: "Target Distance (SFD 2)",
				unit: "cm",
				defaultValue: 70,
				min: 10,
				max: 300,
				step: 5
			}
		],
		calculate: (inputs) => {
			const t1 = inputs.t1;
			const d1 = inputs.d1;
			const d2 = inputs.d2;
			const t2 = t1 * Math.pow(d2 / d1, 2);
			return {
				result: parseFloat(t2.toFixed(2)),
				unit: "min",
				formattedAr: `زمن التعريض الجديد (T₂) = ${t2.toFixed(2)} دقيقة (${(t2 * 60).toFixed(0)} ثانية)`,
				formattedEn: `New Exposure Time (T₂) = ${t2.toFixed(2)} min (${(t2 * 60).toFixed(0)} sec)`,
				explanationAr: `بزيادة المسافة من ${d1} سم إلى ${d2} سم، زاد زمن التعريض المطلوب للحصول على نفس الكثافة البصرية على الفيلم بمقدار ${(t2 / t1).toFixed(2)} ضعفاً.`,
				explanationEn: `Increasing distance from ${d1} cm to ${d2} cm requires exposure time to scale by ${(t2 / t1).toFixed(2)}x to maintain identical film density.`
			};
		}
	},
	{
		id: "formula-radiation-attenuation-hvl",
		nameAr: "توهين الإشعاع وحساب سمك النصف (Half-Value Layer - HVL)",
		nameEn: "Radiation Attenuation & Half-Value Layer (HVL)",
		method: "RT",
		formulaLatex: "I = I_0 \\cdot e^{-\\mu x} = I_0 \\cdot (0.5)^{\\frac{x}{HVL}}",
		descriptionAr: "حساب الشدة الإشعاعية المتبقية بعد المرور في درع واقٍ أو جدار معدني، وتحديد عدد طبقات HVL المطلوبة للسلامة.",
		descriptionEn: "Calculates residual radiation intensity penetrating an absorber and counts required HVL shielding layers.",
		variables: [
			{
				symbol: "I0",
				nameAr: "الشدة الإشعاعية الابتدائية",
				nameEn: "Initial Intensity (I₀)",
				unit: "µSv/h",
				defaultValue: 1e3,
				min: 1,
				max: 1e5,
				step: 10
			},
			{
				symbol: "x",
				nameAr: "سمك الدرع أو الجدار",
				nameEn: "Shield Thickness (x)",
				unit: "mm",
				defaultValue: 37.5,
				min: 1,
				max: 200,
				step: .5
			},
			{
				symbol: "hvl",
				nameAr: "سمك النصف للمادة (HVL)",
				nameEn: "Half-Value Layer (HVL)",
				unit: "mm",
				defaultValue: 12.5,
				min: 1,
				max: 50,
				step: .5
			}
		],
		calculate: (inputs) => {
			const I0 = inputs.I0;
			const x = inputs.x;
			const n = x / inputs.hvl;
			const I = I0 * Math.pow(.5, n);
			return {
				result: parseFloat(I.toFixed(2)),
				unit: "µSv/h",
				formattedAr: `الشدة النافذة (I) = ${I.toFixed(1)} µSv/h (عدد طبقات النصف = ${n.toFixed(2)} HVL)`,
				formattedEn: `Transmitted Intensity (I) = ${I.toFixed(1)} µSv/h (${n.toFixed(2)} HVLs)`,
				explanationAr: `سمك ${x} مم يمثل ${n.toFixed(1)} طبقات نصف، مما يخفض الإشعاع بنسبة ${(100 - I / I0 * 100).toFixed(1)}% من الشدة الأصلية.`,
				explanationEn: `Thickness of ${x} mm provides ${n.toFixed(1)} HVLs, blocking ${(100 - I / I0 * 100).toFixed(1)}% of original radiation.`
			};
		}
	},
	{
		id: "formula-geometric-unsharpness",
		nameAr: "حساب عدم الحدة الهندسية في التصوير الإشعاعي (Geometric Unsharpness Ug)",
		nameEn: "Geometric Unsharpness Calculator (Ug)",
		method: "RT",
		formulaLatex: "U_g = \\frac{F \\cdot d}{D}",
		descriptionAr: "حساب ضبابية حواف الصورة الناتجة عن حجم البؤرة المشعة ومقارنتها بالحد الأقصى المسموح في كود ASME Sec V.",
		descriptionEn: "Calculates penumbra blurring based on focal spot size and validates against ASME Sec V limits.",
		variables: [
			{
				symbol: "F",
				nameAr: "حجم البؤرة الفعالة للمصدر",
				nameEn: "Effective Focal Spot Size",
				unit: "mm",
				defaultValue: 3,
				min: .5,
				max: 8,
				step: .1
			},
			{
				symbol: "d",
				nameAr: "المسافة من العيب إلى الفيلم (OFD)",
				nameEn: "Object-to-Film Distance (d)",
				unit: "mm",
				defaultValue: 25,
				min: 2,
				max: 150,
				step: 1
			},
			{
				symbol: "D",
				nameAr: "المسافة من المصدر إلى العيب (SOD)",
				nameEn: "Source-to-Object Distance (D)",
				unit: "mm",
				defaultValue: 475,
				min: 50,
				max: 1500,
				step: 10
			}
		],
		calculate: (inputs) => {
			const F = inputs.F;
			const d = inputs.d;
			const D = inputs.D;
			const Ug = F * d / D;
			const passes = Ug <= .51;
			return {
				result: parseFloat(Ug.toFixed(3)),
				unit: "mm",
				formattedAr: `عدم الحدة (Ug) = ${Ug.toFixed(3)} مم [${passes ? "مقبول طبقاً لـ ASME" : "مرفوض - يتجاوز الحد"}]`,
				formattedEn: `Unsharpness (Ug) = ${Ug.toFixed(3)} mm [${passes ? "PASS per ASME" : "FAIL - Exceeds limit"}]`,
				explanationAr: `حد ASME Sec V لعدم الحدة الهندسية للسمك حتى 50 مم هو 0.51 مم (0.020 بوصة). القيمة المحسوبة ${Ug.toFixed(3)} مم تعتبر ${passes ? "مقبولة وتضمن جودة صورة حادة" : "مرفوضة ويلزم زيادة مسافة المصدر D"}.`,
				explanationEn: `ASME Sec V Article 2 limits Ug to 0.51 mm (0.020 in) for thickness <= 50mm. Computed Ug of ${Ug.toFixed(3)} mm is ${passes ? "acceptable and sharp" : "unacceptable; increase Source-to-Object Distance (SOD)"}.`
			};
		}
	},
	{
		id: "formula-eddy-current-depth",
		nameAr: "عمق الاختراق القياسي للتيارات الدوامية (Standard Depth of Penetration - δ)",
		nameEn: "Eddy Current Standard Depth of Penetration (δ)",
		method: "ET",
		formulaLatex: "\\delta = \\frac{1}{\\sqrt{\\pi \\cdot f \\cdot \\mu \\cdot \\sigma}} \\approx 50 \\cdot \\sqrt{\\frac{\\rho}{f \\cdot \\mu_r}}",
		descriptionAr: "حساب العمق الذي تنخفض عنده كثافة التيارات الدوامية إلى 37% بفعل التأثير الجلدي (Skin Effect)، لتحديد التردد المناسب.",
		descriptionEn: "Calculates the depth where eddy current density drops to 37% (1/e) due to the skin effect.",
		variables: [
			{
				symbol: "f",
				nameAr: "تردد الاختبار",
				nameEn: "Test Frequency",
				unit: "kHz",
				defaultValue: 100,
				min: 1,
				max: 2e3,
				step: 5
			},
			{
				symbol: "rho",
				nameAr: "المقاومة الكهربية للمعدن",
				nameEn: "Resistivity (ρ)",
				unit: "µΩ·cm",
				defaultValue: 2.82,
				min: 1.5,
				max: 120,
				step: .1
			},
			{
				symbol: "mur",
				nameAr: "النفاذية المغناطيسية النسبية",
				nameEn: "Relative Permeability (μr)",
				unit: "ratio",
				defaultValue: 1,
				min: 1,
				max: 500,
				step: 1
			}
		],
		calculate: (inputs) => {
			const fKhz = inputs.f;
			const rho = inputs.rho;
			const mur = inputs.mur;
			const delta = 50 * Math.sqrt(rho / (fKhz * mur));
			const effectiveDepth = 3 * delta;
			return {
				result: parseFloat(delta.toFixed(2)),
				unit: "mm",
				formattedAr: `عمق الاختراق القياسي (δ) = ${delta.toFixed(2)} مم (العمق الفعال 3δ = ${effectiveDepth.toFixed(1)} مم)`,
				formattedEn: `Standard Depth (δ) = ${delta.toFixed(2)} mm (Effective Depth 3δ = ${effectiveDepth.toFixed(1)} mm)`,
				explanationAr: `عند عمق ${delta.toFixed(2)} مم، تنخفض التيارات الدوامية إلى 37% من قيمتها السطحية. العمق الفعال للكشف (3δ) يصل إلى ${effectiveDepth.toFixed(1)} مم حيث تنخفض التيارات إلى 5%.`,
				explanationEn: `At depth ${delta.toFixed(2)} mm, current density drops to 37% of surface value. Effective penetration depth (3δ) reaches ${effectiveDepth.toFixed(1)} mm (5% density threshold).`
			};
		}
	},
	{
		id: "formula-welding-heat-input",
		nameAr: "حساب مدخل الحرارة وطاقة القوس في اللحام (Welding Heat Input)",
		nameEn: "Welding Heat Input & Arc Energy Calculator",
		method: "WELD",
		formulaLatex: "H = \\frac{V \\cdot I \\cdot 60}{1000 \\cdot S} \\cdot \\eta",
		descriptionAr: "حساب كمية الطاقة الحرارية المدخلة لكل وحدة طول من وصلة اللحام للتحكم في بنية المنطقة المتأثرة بالحرارة HAZ والصلادة.",
		descriptionEn: "Calculates electrical thermal energy input per millimeter of weld bead to regulate cooling rate, microstructure and HAZ hardness.",
		variables: [
			{
				symbol: "V",
				nameAr: "جهد القوس الكهربي",
				nameEn: "Arc Voltage (V)",
				unit: "Volts",
				defaultValue: 24,
				min: 10,
				max: 45,
				step: .5
			},
			{
				symbol: "I",
				nameAr: "تيار اللحام",
				nameEn: "Welding Current (I)",
				unit: "Amps",
				defaultValue: 160,
				min: 40,
				max: 500,
				step: 5
			},
			{
				symbol: "S",
				nameAr: "سرعة حركة اللحام",
				nameEn: "Travel Speed (S)",
				unit: "mm/min",
				defaultValue: 180,
				min: 30,
				max: 1e3,
				step: 10
			},
			{
				symbol: "eta",
				nameAr: "كفاءة العملية الحرارية (η)",
				nameEn: "Process Thermal Efficiency (η)",
				unit: "ratio",
				defaultValue: .8,
				min: .5,
				max: 1,
				step: .05
			}
		],
		calculate: (inputs) => {
			const V = inputs.V;
			const I = inputs.I;
			const S = inputs.S;
			const eta = inputs.eta;
			const arcEnergy = V * I * 60 / (1e3 * S);
			const heatInput = arcEnergy * eta;
			return {
				result: parseFloat(heatInput.toFixed(2)),
				unit: "kJ/mm",
				formattedAr: `مدخل الحرارة (Heat Input) = ${heatInput.toFixed(2)} kJ/mm (طاقة القوس = ${arcEnergy.toFixed(2)} kJ/mm)`,
				formattedEn: `Heat Input = ${heatInput.toFixed(2)} kJ/mm (Arc Energy = ${arcEnergy.toFixed(2)} kJ/mm)`,
				explanationAr: `مدخل الحرارة ${heatInput.toFixed(2)} kJ/mm يحكم معدل تبريد الوصلة. المدخل المنخفض جداً (<0.8) يسبب تبريداً سريعاً وتصلداً (شروخ باردة)، بينما المدخل المرتفع جداً (>2.5) يسبب نمواً حبيبياً وانخفاضاً في متانة الصدم (Impact Toughness).`,
				explanationEn: `Heat input of ${heatInput.toFixed(2)} kJ/mm dictates cooling rate. Excessively low heat input (<0.8 kJ/mm) risks martensitic embrittlement, while excessive heat input (>2.5 kJ/mm) promotes grain coarsening and degrades impact toughness.`
			};
		}
	}
];
//#endregion
export { book_welding_codes_exports as A, book_et_exports as B, NDE_ED_SOURCE_MAP as C, textbook$1 as D, book_api_integrity_exports as E, textbook$5 as F, textbook$10 as G, book_rt_exports as H, book_materials_exports as I, book_ut_exports as J, book_pt_exports as K, textbook$6 as L, book_paut_tofd_exports as M, textbook$4 as N, book_ae_lt_exports as O, book_intro_exports as P, book_vt_exports as R, NDE_ED_SOURCES as S, textbook as T, textbook$9 as U, textbook$8 as V, book_mt_exports as W, textbook$12 as Y, NDE_ED_TOTAL_MINUTES as _, SYLLABUS_CHAPTERS as a, getSource as b, reviewFor as c, KNOWLEDGE_LESSONS as d, text as f, NDE_ED_LESSONS as g, NDE_ED_EDITORIAL_DATE as h, NDT_INTERACTIVE_FORMULAS as i, textbook$3 as j, textbook$2 as k, reviewedCourseIds as l, NDE_ED_COURSES as m, ENCYCLOPEDIA_ARTICLES as n, NDE_ED_REVIEW_REGISTER as o, NDE_ED_ATTRIBUTION as p, textbook$11 as q, NDT_DEFECT_ATLAS as r, REVIEW_STAGE_LABEL as s, ARTICLE_CHAPTER_MAP as t, ACADEMY_SOURCES as u, courseAssessment as v, book_coating_qaqc_exports as w, ndeEd_exports as x, courseMinutes as y, textbook$7 as z };
