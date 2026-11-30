/**
 * What each simulator says out loud.
 *
 * The narration is written here, not scraped from the screen: a screen reader
 * that reads a live gauge says "forty-two" forty times a second, while an
 * instructor explains what the gauge *means*. Each mode therefore has a short
 * guided sequence — an orientation, then the steps of the method — and the
 * studio can play one step, the whole sequence, or loop the mode.
 *
 * Every line is written twice, in Arabic and English, because the labs are
 * bilingual and a translated script reads better than a machine translation of
 * one. Technical terms stay in their international form (DAC, TCG, IIW) since
 * those are what the instruments and the codes print.
 *
 * Adding a lab mode to `NdtVirtualLabWorkbench` without adding it here fails
 * `tests/voiceStudio.test.tsx` — a silent lab is a bug, not an omission.
 */

export type LabModeId =
  | 'weld_ray_tracing'
  | 'rt_gamma_xray_lab'
  | 'rt_techniques_sim'
  | 'v1_v2_calibration'
  | 'virtual_3d_lab'
  | 'dac_builder'
  | 'ut_conventional'
  | 'paut_phased_array'
  | 'beam_cone_defects'
  | 'ar_camera_ndt'
  | 'ar_4d_all_branches'
  | 'vt_mt_pt_pwht_ar4d'
  | 'missing_ndt_tests'
  | 'ge_exposure_calc'
  | 'rt_advanced_suite'
  | 'ut_advanced_suite';

export interface LabNarration {
  mode: LabModeId;
  /** The tab label, so the studio can show what it is narrating. */
  title: { ar: string; en: string };
  method: string;
  /** Ordered steps. The first is the orientation, the rest are the procedure. */
  steps: Array<{ ar: string; en: string }>;
}

export const LAB_NARRATIONS: LabNarration[] = [
  {
    mode: 'weld_ray_tracing',
    title: { ar: 'الورشة الشاملة: UT و PAUT على اللحام', en: 'Master Weld UT & PAUT Workshop' },
    method: 'UT / PAUT',
    steps: [
      {
        ar: 'مرحباً بك في الورشة الشاملة. أمامك لحام تناكبي على لوحة فولاذية، والمجس مثبت على سطح الفحص. سنقيس أولاً سماكة اللوحة وسرعة الصوت، ثم نرسم منحنى DAC، وبعدها نمسح الحام ونقيّم أي عيب مقابل كود القبول.',
        en: 'Welcome to the master workshop. You are looking at a butt weld on a steel plate with the probe on the inspection surface. We will measure the plate thickness and the sound velocity first, then build the DAC curve, scan the weld, and judge any indication against the acceptance code.',
      },
      {
        ar: 'ابدأ بالمعايرة: اضبط سرعة الموجة القصية على ثلاثة آلاف ومئتين وأربعين متراً في الثانية، ثم اضبط تأخير المجس وصفر الويدج على بلوك IIW من نوع V1. لو أخطأت هذه الخطوة، كل قياس بعدها سيكون خاطئاً بنفس النسبة.',
        en: 'Start with calibration: set the shear wave velocity to three thousand two hundred and forty metres per second, then set the probe delay and the wedge zero on an IIW type V1 block. If this step is wrong, every measurement afterwards inherits the same error.',
      },
      {
        ar: 'ارسم منحنى DAC من ثلاث نقاط على ثقوب مرجعية، ثم فعّل TCG حتى يصبح خط المرجع أفقياً على الشاشة. الآن أي إشارة تتجاوز الخط الأحمر هي عيب يستحق التسجيل، وما دون ذلك يُسجل فقط إذا تجاوز عشرين في المئة من المرجع.',
        en: 'Build the DAC curve from three points on reference holes, then switch on TCG so the reference line stays flat across the screen. Any echo above the red line is now a recordable indication; anything below is recorded only if it exceeds twenty percent of reference.',
      },
      {
        ar: 'امسح الحام بزاوية سبعين درجة مع تدوير المجس يميناً ويساراً، وحركة متعرجة لا تزيد عن نصف قطر المجس في كل تمريرة. عند ظهور إشارة، ثبّت المجس، واقرأ المسافة والعمق والسعة، ثم تحقق من الطول بأسلوب الستة ديسيبل.',
        en: 'Scan the weld at seventy degrees, rocking the probe left and right, with a zig-zag advance no greater than half the probe width per pass. When an echo appears, hold the probe steady, read the distance, depth and amplitude, then measure the length using the six decibel drop technique.',
      },
    ],
  },
  {
    mode: 'rt_gamma_xray_lab',
    title: { ar: 'معمل التصوير الإشعاعي: جاما وإكس راي', en: 'Gamma & X-Ray Radiography Lab' },
    method: 'RT',
    steps: [
      {
        ar: 'هذا معمل التصوير الإشعاعي. المصدر على اليسار، والعينة في المنتصف، وفيلم التصوير خلفها. قبل أي تشغيل نتأكد من حساب منطقة الإخلاء ووضع اللافتات، لأن الجرعة لا تُرى ولا تُحس.',
        en: 'This is the radiography lab. The source is on the left, the specimen in the middle, and the film behind it. Before any exposure we confirm the exclusion zone and the warning signs, because dose is invisible and cannot be felt.',
      },
      {
        ar: 'اختر مصدر الأشعة حسب السماكة: إيريديوم واحد وتسعون لعشرين إلى ستين مليمتراً من الفولاذ، وسيزيوم واحد وثلاثون للقطع الأسمك، والسيلينيوم للأنابيب الرقيقة. زمن التعرض يُحسب من منحنى الأسلاك، ثم يُعدل بمعامل كثافة الفيلم.',
        en: 'Choose the source by thickness: iridium one ninety-two for twenty to sixty millimetres of steel, caesium one thirty-seven for thicker sections, and selenium for thin pipe. The exposure time comes from the wire IQI curve and is then corrected by the film density factor.',
      },
      {
        ar: 'اقرأ الفيلم على النيجاتوسكوب في غرفة مظلمة. مربع الكثافة يجب أن يقع بين واحد وثمانية وأربعة. ابحث عن الخط الأسود المستقيم: الشق الناقص الاختراق، والخط المتعرج: شق الإجهاد، والسحابة الداكنة المستديرة: المسامية.',
        en: 'Read the film on the negatoscope in a darkened room. Density must fall between one point eight and four point zero. Look for a straight dark line, which is lack of penetration, a wandering line, which is a stress crack, and a rounded dark cloud, which is porosity.',
      },
    ],
  },
  {
    mode: 'rt_techniques_sim',
    title: { ar: 'تقنيات تصوير اللحام', en: 'Weld Radiographic Techniques' },
    method: 'RT',
    steps: [
      {
        ar: 'في هذا المحاكي تختار تقنية التصوير: الجدار المفرد مع مصدر من الداخل، أو الجدار المزدوج، أو التصوير الإهليلجي للأنابيب الصغيرة. كل تقنية تعطي صورة مختلفة لنفس العيب.',
        en: 'Here you choose the exposure technique: single wall with an internal source, double wall, or elliptical exposure for small bore pipe. Each technique produces a different image of the same defect.',
      },
      {
        ar: 'للأنابيب الأقل من ثلاث بوصات استخدم التصوير الإهليلجي بثلاث صور على الأقل، وبزاوية مائلة قليلاً حتى لا يتراكب الجداران. احسب المسافة بين المصدر والسطح، واجعلها لا تقل عن سبعة أضعاف سماكة العينة للتقليل من التشوه.',
        en: 'For pipe under three inches use elliptical exposure with at least three views, tilted slightly so the two walls do not overlap. Compute the source to object distance and keep it at least seven times the specimen thickness to limit geometric unsharpness.',
      },
      {
        ar: 'بعد التحميض قيّم جودة الصورة: هل الأسلاك المرجعية واضحة؟ هل يوجد حجب؟ هل كثافة الخلفية مناسبة؟ صورة غير مقبولة تُعاد، ولا تُقرأ.',
        en: 'After development, judge image quality: are the IQI wires visible, is there any fogging, is the background density acceptable? An image that fails quality is re-shot, never read.',
      },
    ],
  },
  {
    mode: 'v1_v2_calibration',
    title: { ar: 'كالبريشن بلوكات V1 و V2', en: 'V1 & V2 Blocks + Start Check' },
    method: 'UT',
    steps: [
      {
        ar: 'أمامك بلوكا المعايرة V1 و V2. بلوك V1 هو المرجع الأساسي: فيه قوس مئة بوصة لقياس نصف قطر المجس، وثقب واحد عشر لمعايرة السرعة، ودرجات لعرض الحزمة. وبلوك V2 يستخدم لضبط زاوية المجس على قوس الخمسين والستين.',
        en: 'In front of you are the two calibration blocks, V1 and V2. The V1 block is the primary reference: its hundred millimetre arc measures probe index, its one point five millimetre hole calibrates velocity, and its steps reveal the beam spread. The V2 block sets the probe angle on its fifty and sixty degree notches.',
      },
      {
        ar: 'ابدأ بضبط السرعة: اجعل أول صدى في الموقع الصحيح للثقب المرجعي، ثم كرر الضبط حتى تتحرك صدى السماكة بالكامل بين العلامات. بعدها اضبط الصفر على القوس، بحيث تصل قمة الإشارة إلى المئة بالضبط.',
        en: 'Begin with velocity: bring the first echo to the correct position of the reference hole, then repeat until the thickness echoes move together between the markers. Then set the zero on the arc so the peak lands exactly on one hundred.',
      },
      {
        ar: 'افحص زاوية المجس على V2: يجب أن تتطابق قمة الإشارة مع درجة المجس المكتوبة عليه بفارق لا يزيد عن درجتين. سجّل النتيجة في ورقة المعايرة لأنها جزء من التقرير.',
        en: 'Check the probe angle on V2: the echo peak must match the angle printed on the probe within two degrees. Record the result on the calibration sheet, because it becomes part of the report.',
      },
    ],
  },
  {
    mode: 'virtual_3d_lab',
    title: { ar: 'المعمل ثلاثي الأبعاد', en: '3D Virtual Lab' },
    method: 'UT',
    steps: [
      {
        ar: 'هذا معمل ثلاثي الأبعاد يسمح لك بتدوير العينة والمجس في الفضاء. حرّك المجس بالفأرة أو باللمس وشاهد كيف يتشكل مخروط الصوت داخل المعدن.',
        en: 'This is a three dimensional lab where you can rotate the specimen and the probe in space. Drag with the mouse or a finger and watch the sound cone form inside the metal.',
      },
      {
        ar: 'لاحظ أن مخروط الصوت ينتشر بزاوية معينة حسب المجس، وأن منطقة التقاطع مع العيب تصبح أقوى انعكاساً. كلما اقترب العيب من المحور، زادت سعة الإشارة.',
        en: 'Notice that the sound cone spreads at an angle set by the probe, and that where it intersects a defect the reflection is strongest. The closer the defect is to the axis, the higher the echo amplitude.',
      },
      {
        ar: 'غيّر سماكة العينة وسرعة الصوت وشاهد كيف يتغير الانكسار عند السطح البيني. هذا هو الفرق بين الفحص الهندسي وبين النظر إلى صورة ثابتة.',
        en: 'Change the specimen thickness and the sound velocity and watch the refraction change at the interface. This is the difference between engineering inspection and looking at a static picture.',
      },
    ],
  },
  {
    mode: 'dac_builder',
    title: { ar: 'باني منحنى DAC', en: 'DAC Calibration Builder' },
    method: 'UT',
    steps: [
      {
        ar: 'أمامك شاشة باني منحنى DAC. منحنى DAC هو المرجع الذي تقاس به كل الإشارات: يربط بين المسافة والسعة. نبنيه من ثلاثة ثقوب جانبية على أعماق مختلفة داخل بلوك مرجعي من نفس مادة العينة.',
        en: 'In front of you is the DAC builder display. The DAC curve is the reference every echo is judged against: it links distance to amplitude. We build it from three side drilled holes at different depths in a reference block made of the same material as the specimen.',
      },
      {
        ar: 'ضع المجس فوق الثقب الأول، أقصى إشارة، وضع علامة عند عشرين في المئة من الشاشة. كرر للثقب الثاني وحدد نقطة ثانية، ثم الثالث. ارسم المنحنى بينها بخط انسيابي، وأضف خط التحذير على سالب ستة ديسيبل وخط القبول على سالب اثني عشر.',
        en: 'Place the probe over the first hole, maximise the echo, and mark it at twenty percent of screen height. Repeat for the second hole for a second point, then the third. Join them with a smooth curve, then add the recording line at minus six decibels and the acceptance line at minus twelve.',
      },
      {
        ar: 'تذكر أن المنحنى مرتبط بالمادة والسماكة والزاوية: تغيير أي منها يعني إعادة البناء. واستخدم TCG إذا كانت العينة ذات سماكة متغيرة حتى تحصل على خط مرجعي أفقي.',
        en: 'Remember the curve belongs to one material, one thickness and one angle: changing any of them means rebuilding it. Use TCG on a variable thickness specimen so the reference line stays horizontal.',
      },
    ],
  },
  {
    mode: 'ut_conventional',
    title: { ar: 'جهاز UT المستقل', en: 'Standalone UT Console' },
    method: 'UT',
    steps: [
      {
        ar: 'أمامك جهاز USM 35X. في الأعلى شاشة A-Scan، وعلى اليمين مقابض الكسب والمدى، وفي الأسفل اختيار المجس. ابدأ من الشاشة: المحور الأفقي مسافة أو زمن، والمحور الرأسي سعة بالديسيبل.',
        en: 'In front of you is a USM 35X. The A-scan display is at the top, the gain and range controls are on the right, and the probe selection is at the bottom. Start with the display: the horizontal axis is distance or time, the vertical axis is amplitude in decibels.',
      },
      {
        ar: 'اضبط الكسب حتى يصل أول صدى مرجعي إلى ثمانين في المئة، ثم استخدم زر التكبير للتشبع. مرّر المجس ببطء، وثبّته عند كل إشارة، واقرأ المسافة والعمق والسعة قبل أن تستمر.',
        en: 'Adjust the gain so the first reference echo reaches eighty percent, then use the expand control for saturation. Move the probe slowly, stop at every indication, and read the distance, depth and amplitude before moving on.',
      },
      {
        ar: 'سجّل كل قياس مع الصورة، لأن التقرير يُقرأ بعد أيام. وأخيراً طابق القراءات مع كود القبول المستخدم: ASME أو AWS أو EN، فكل كود له حدود مختلفة لنفس العيب.',
        en: 'Record every reading together with the screen image, because the report is read days later. Finally compare the readings against the acceptance code in force: ASME, AWS or EN, because each code sets different limits for the same defect.',
      },
    ],
  },
  {
    mode: 'paut_phased_array',
    title: { ar: 'جهاز PAUT المستقل', en: 'Standalone PAUT Console' },
    method: 'PAUT',
    steps: [
      {
        ar: 'هذا OmniScan X3. الفرق الجوهري عن UT التقليدي أن المجس مصفوفة من العناصر، وكل عنصر يُطلق نبضة بتأخير محسوب، فتتشكل حزمة موجهة إلكترونياً دون تحريك المجس.',
        en: 'This is an OmniScan X3. The essential difference from conventional UT is that the probe is an array of elements, each fired with a computed delay, so the beam is steered electronically without moving the probe.',
      },
      {
        ar: 'اضبط قانون التركيز: الزاوية، والمدى، وخطوات المسح. ابدأ بقانون خطي من خمسة وأربعين إلى سبعين درجة، ثم استخدم S-Scan لمشاهدة المقطع كاملاً بنظرة واحدة بدل عشرين تمريرة.',
        en: 'Set the focal law: angle, range and scan steps. Start with a linear law from forty-five to seventy degrees, then use the S-scan to see the whole section in one view instead of twenty passes.',
      },
      {
        ar: 'عند التقييم، لا تنسَ الفحص من الاتجاهين: عيب عمودي على السطح قد يختفي من اتجاه واحد. واقرأ الطول من مجموع المدى في العرضين، ثم قارن بكود القبول. وإذا استخدمت التصوير المسقط، تحقق من تغطية الحجم كاملاً.',
        en: 'When evaluating, do not skip the two directional scan: a defect perpendicular to the surface can vanish from one side. Read the length from the total extent in both views, then compare with the acceptance code. If you use the focused image, verify full volume coverage.',
      },
    ],
  },
  {
    mode: 'beam_cone_defects',
    title: { ar: 'مخروط الأشعة وموسوعة العيوب', en: '3D Beam Cone & Defect Atlas' },
    method: 'UT',
    steps: [
      {
        ar: 'هذه موسوعة الستة عشر عيباً. كل عيب له شكل هندسي مميز وانعكاس مميز: الشق يعطي إشارة حادة، والمسامية تعطي إشارة مبعثرة، وعدم الاندماج يعطي إشارة عريضة عند الجدار.',
        en: 'This is the sixteen defect atlas. Every defect has a characteristic geometry and a characteristic reflection: a crack gives a sharp echo, porosity gives a scattered one, and lack of fusion gives a broad echo at the wall.',
      },
      {
        ar: 'اختر عيباً وشاهد مخروط الصوت وهو يصطدم به. لاحظ أن الزاوية الحرجة تحدد ما إذا كانت الموجة ستنعكس أو تتحول: فوق الزاوية الحرجة الأولى تختفي الموجة الطولية ويبقى القص.',
        en: 'Pick a defect and watch the sound cone strike it. Notice how the critical angle decides whether the wave reflects or mode converts: above the first critical angle the longitudinal wave disappears and only shear remains.',
      },
      {
        ar: 'ثم انتقل من النظرية إلى الجهاز: كل عيب هنا مرتبط بإشارة ستسمعها وتقرأها في المحاكي المقابل. هذا الربط هو ما يجعل التقييم أسرع في الميدان.',
        en: 'Then move from theory to the instrument: every defect here is tied to an echo you will hear and read in the matching simulator. That link is what makes field evaluation fast.',
      },
    ],
  },
  {
    mode: 'ar_camera_ndt',
    title: { ar: 'كاميرا الواقع المعزز', en: 'AR Camera Overlay Lab' },
    method: 'AR',
    steps: [
      {
        ar: 'هذا المعمل يستخدم كاميرا جهازك ليعرض طبقة واقع معزز فوق السطح الحقيقي: محور الحزمة، وزاوية الفحص، ومسار المسح. الهدف تدريب العين قبل اليد.',
        en: 'This lab uses your camera to overlay augmented reality on a real surface: the beam axis, the inspection angle and the scan path. The goal is to train the eye before the hand.',
      },
      {
        ar: 'ثبّت الجهاز أفقياً فوق القطعة واضغط بدء المعايرة. ستظهر الشبكة على السطح، حرّكها حتى تنطبق على خط اللحام، ثم ثبّت. أي انحراف في التثبيت سيُظهر عيباً في غير مكانه.',
        en: 'Hold the device level over the part and start calibration. A grid appears on the surface; move it until it aligns with the weld line, then lock it. Any misalignment will place a defect where it is not.',
      },
      {
        ar: 'بعد التثبيت، اتبع السهم على الشاشة: هو يوجهك إلى مسار المسح الصحيح. علّم كل إشارة بلمسة، وستُحفظ الإحداثيات مع الصورة في تقرير التدريب.',
        en: 'Once locked, follow the arrow on screen: it guides you along the correct scan path. Mark every indication with a tap, and the coordinates are saved with the image in the training report.',
      },
    ],
  },
  {
    mode: 'ar_4d_all_branches',
    title: { ar: 'ورشة AR و 4D لكل الفروع', en: 'All Branches AR + 4D Workshop' },
    method: 'AR / 4D',
    steps: [
      {
        ar: 'هذه الورشة تجمع ثمانية فروع للفحص في مشهد واحد متحرك. البُعد الرابع هنا هو الزمن: ترى كيف يتغير العيب مع مراحل اللحام، لا كيف يبدو بعد أن برد.',
        en: 'This workshop gathers eight inspection branches into one moving scene. The fourth dimension here is time: you see how a defect forms through the welding passes, not only how it looks once the joint has cooled.',
      },
      {
        ar: 'اختر الفرع: UT أو PAUT أو RT أو VT أو MT أو PT أو PWHT. سيظهر لك المشهد المقابل بمساره الصحيح، مع الأدوات والخطوات المطلوبة قبل التشغيل.',
        en: 'Choose the branch: UT, PAUT, RT, VT, MT, PT or PWHT. The matching scene appears with its correct sequence, including the tools and the checks required before you start.',
      },
      {
        ar: 'راقب الجدول الزمني في الأسفل: كل مرحلة لها وقت ودرجة حرارة ونوع عيب محتمل. إذا اخترت PWHT بعد اللحام مباشرة بلا تبريد تدريجي، سترى تشقق الإجهاد يتكون أمامك.',
        en: 'Watch the timeline below: each stage has a time, a temperature and the defect it tends to produce. If you run PWHT straight after welding with no controlled cooling, you will see stress cracking form in front of you.',
      },
    ],
  },
  {
    mode: 'vt_mt_pt_pwht_ar4d',
    title: { ar: 'VT و MT و PT و PWHT', en: 'VT · MT · PT · PWHT & Codes' },
    method: 'VT / MT / PT / PWHT',
    steps: [
      {
        ar: 'هذه أربع طرق لا تعتمد على الموجات: الفحص البصري، والجزيئات المغناطيسية، والسوائل المخترقة، والمعالجة الحرارية بعد اللحام. كل واحدة تكشف ما لا تكشفه الأخرى.',
        en: 'These are four methods that do not rely on sound waves: visual inspection, magnetic particle, penetrant testing and post weld heat treatment. Each reveals what the others cannot.',
      },
      {
        ar: 'في MT، المادة يجب أن تكون حديدية، والمجال المغناطيسي عمودياً على اتجاه العيب المطلوب. في PT، السطح يجب أن يكون نظيفاً تماماً، ووقت الانتظار جزء من الإجراء. في VT، الإضاءة والزاوية أهم من أي جهاز.',
        en: 'In MT the material must be ferromagnetic and the magnetic field perpendicular to the expected defect direction. In PT the surface must be perfectly clean and the dwell time is part of the procedure. In VT, lighting and viewing angle matter more than any instrument.',
      },
      {
        ar: 'أما PWHT فهو علاج لا فحص: يرفع درجة الحرارة ثم يخفضها بمعدل محدد حسب السماكة، لتخفيف الإجهاد المتبقي. تذكر أن معدل التسخين والتبريد هما ما يحدد النتيجة، لا الدرجة العظمى وحدها.',
        en: 'PWHT is a treatment rather than an inspection: it raises the temperature and lowers it at a rate set by the thickness, to relieve residual stress. Remember it is the heating and cooling rates that decide the outcome, not the peak temperature alone.',
      },
    ],
  },
  {
    mode: 'missing_ndt_tests',
    title: { ar: 'الاختبارات التكميلية: ET و LT و TOFD و MFL', en: 'ET · LT · TOFD · MFL · Coating · PMI' },
    method: 'ET / LT / TOFD / MFL / PMI',
    steps: [
      {
        ar: 'هذه الطرق تغطي ما لا يغطيه UT: التيارات الدوامية للأنابيب الموصلة، والتسرب للخزانات، وTOFD للحام، وتسرب الفيض المغناطيسي للأنابيب، وقياس الطلاء، وتحليل الهوية المعدنية.',
        en: 'These methods cover what UT does not: eddy current for conductive tube, leak testing for tanks, TOFD for welds, magnetic flux leakage for pipe, coating thickness measurement, and positive material identification.',
      },
      {
        ar: 'في ET، التردد يحدد العمق: كلما زاد التردد قلّ الاختراق وزادت الحساسية للسطح. وفي TOFD، تقيس زمن الطيران بين مجسين فتحدد ارتفاع العيب بدقة أفضل من السعة.',
        en: 'In ET the frequency sets the depth: higher frequency means less penetration and more sensitivity to the surface. In TOFD you measure time of flight between two probes, which sizes defect height more accurately than amplitude does.',
      },
      {
        ar: 'اختر الطريقة حسب نوع العيب المتوقع: إذا كان العيب سطحياً استخدم PT أو MT، وإذا كان حجماً في الحام استخدم TOFD أو PAUT، وإذا كان تآكلاً في أنبوب استخدم MFL أو UT بسماكة.',
        en: 'Choose the method by the defect you expect: surface breaking goes to PT or MT, volumetric in the weld goes to TOFD or PAUT, and wall loss in pipe goes to MFL or thickness gauging UT.',
      },
    ],
  },
  {
    mode: 'ge_exposure_calc',
    title: { ar: 'حاسبة زمن التعرض الإشعاعي', en: 'Radiographic Exposure Calculator' },
    method: 'RT',
    steps: [
      {
        ar: 'هذه الحاسبة تحسب زمن التعرض من أربعة مدخلات: السماكة، والنشاط الإشعاعي، والمسافة من المصدر، وكثافة الفيلم المطلوبة. لا يوجد رقم واحد صحيح لكل الحالات.',
        en: 'This calculator derives exposure time from four inputs: thickness, source activity, source to film distance, and the film density you want. There is no single correct number for every case.',
      },
      {
        ar: 'القاعدة العملية: الزمن يتناسب مع مربع المسافة ومع معامل التوهين للسماكة، ويتناسب عكسياً مع النشاط. لذلك مضاعفة المسافة تُربّع الزمن أربع مرات. غيّر مسافة واحدة في الحاسبة وشاهد الرقم يقفز.',
        en: 'The working rule: time scales with the square of the distance and with the attenuation factor of the thickness, and inversely with activity. So doubling the distance quadruples the time. Change one distance in the calculator and watch the number jump.',
      },
      {
        ar: 'بعد الحساب، راجع حدود الجرعة ومساحة الإخلاء قبل التشغيل. الحاسبة تعطي زمناً صحيحاً لصورة جيدة، لكن السلامة شرط منفصل غير قابل للتفاوض.',
        en: 'After the calculation, re-check the dose limits and the exclusion zone before exposing. The calculator gives a correct time for a good image, but safety is a separate and non negotiable condition.',
      },
    ],
  },
  {
    mode: 'rt_advanced_suite',
    title: { ar: 'حزمة RT المتقدمة', en: 'Advanced RT Suite' },
    method: 'RT',
    steps: [
      {
        ar: 'هذه الحزمة تغطي ما بعد الصورة: حساب زمن التعرض بدقة، وتصحيح الكثافة، وتقييم المؤشرات حسب الأكواد، وقراءة الأفلام الملتقطة بمصادر مختلفة.',
        en: 'This suite goes beyond taking the image: precise exposure time calculation, density correction, IQI based quality assessment, and reading films exposed with different sources.',
      },
      {
        ar: 'استخدم منحنى الأسلاك للتأكد من حساسية الصورة، ثم طابق المؤشر المطلوب مع سماكة العينة وكودها. صورة بلا مؤشر واضح لا تُقبل ولو كانت جميلة.',
        en: 'Use the wire IQI curve to confirm image sensitivity, then match the required IQI to the specimen thickness and code. An image without a clear indicator is rejected even if it looks good.',
      },
      {
        ar: 'وأخيراً سجّل كل المعاملات: المصدر، النشاط، المسافة، الزمن، كثافة الفيلم. تقرير بلا معاملات لا يمكن الدفاع عنه في المراجعة.',
        en: 'Finally record every parameter: source, activity, distance, time and film density. A report without parameters cannot be defended in an audit.',
      },
    ],
  },
  {
    mode: 'ut_advanced_suite',
    title: { ar: 'حزمة UT المتقدمة', en: 'Advanced UT Suite' },
    method: 'UT',
    steps: [
      {
        ar: 'هذه الحزمة للمستوى المتقدم: قانون سنيل والزوايا الحرجة، ومنحنيات DGS لتقدير حجم العيب، ومسح التآكل بطريقة C-Scan.',
        en: 'This suite is for the advanced level: Snell law and critical angles, DGS curves for defect sizing, and corrosion mapping in a C-scan view.',
      },
      {
        ar: 'الزاوية الحرجة الأولى هي الزاوية التي تختفي عندها الموجة الطولية المنعكسة، والثانية تختفي عندها الموجة القصية أيضاً. بينهما نعمل في الفحص، وبعد الثانية لا يبقى إلا الموجة السطحية.',
        en: 'The first critical angle is where the reflected longitudinal wave disappears, and the second is where the shear wave disappears as well. We inspect between them, and beyond the second only a surface wave remains.',
      },
      {
        ar: 'في مسح التآكل، حرّك المجس في شبكة منتظمة لا تتجاوز عشرة مليمترات بين الخطوط، وسجّل السماكة عند كل نقطة. الخريطة الناتجة تُظهر منطقة التآكل شكلها وحجمها، وهذا ما يحدد قرار الاستبدال.',
        en: 'When mapping corrosion, move the probe on a regular grid no wider than ten millimetres between lines and record the thickness at every point. The resulting map shows the shape and size of the loss, and that is what drives the replacement decision.',
      },
    ],
  },
];

const BY_MODE = new Map<string, LabNarration>(LAB_NARRATIONS.map(item => [item.mode, item]));

export function narrationFor(mode: string): LabNarration | undefined {
  return BY_MODE.get(mode);
}

/** The mode's script in one string — what "play the whole lab" speaks. */
export function narrationText(mode: string, language: 'ar' | 'en'): string {
  const narration = narrationFor(mode);
  if (!narration) return '';
  return narration.steps.map(step => step[language]).join(' ');
}
