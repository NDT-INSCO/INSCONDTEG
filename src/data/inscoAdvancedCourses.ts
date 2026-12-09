import { NdeEdCourse, NdeEdLesson, NdeEdSource } from './ndeEd/types.js';

/**
 * Authoritative technical reading anchors for applied and advanced engineering courses.
 * Kept separate from NDE_ED_SOURCES so NDE-Ed catalog audit invariants remain unchanged.
 */
export const ADVANCED_COURSE_SOURCES: NdeEdSource[] = [
  {
    id: 'adv-src-paut',
    publisher: 'TWI Global',
    title: 'Phased Array Ultrasonic Testing (PAUT) & FMC/TFM',
    url: 'https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/phased-array-ultrasonic-testing',
    covers: { ar: 'قوانين التركيز، المسح القطاعي S-Scan، والتصوير الكامل FMC/TFM', en: 'Focal laws, S-Scan beam steering, and FMC/TFM imaging' },
  },
  {
    id: 'adv-src-tofd',
    publisher: 'TWI Global',
    title: 'Time of Flight Diffraction (TOFD)',
    url: 'https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/time-of-flight-diffraction',
    covers: { ar: 'حيود الأطراف، الموجة الجانبية، وتحديد ارتفاع العيب', en: 'Tip diffraction, lateral wave, and accurate flaw height sizing' },
  },
  {
    id: 'adv-src-ae',
    publisher: 'ASNT',
    title: 'Acoustic Emission Testing (AE)',
    url: 'https://www.asnt.org/what-is-nondestructive-testing/methods/acoustic-emission-testing',
    covers: { ar: 'تأثير كايزر وفيليسيتي، وتثليث مصادر النشاط TDOA', en: 'Kaiser & Felicity effects and TDOA active flaw triangulation' },
  },
  {
    id: 'adv-src-lt',
    publisher: 'ASNT',
    title: 'Leak Testing (LT) & Helium Mass Spectrometry',
    url: 'https://www.asnt.org/what-is-nondestructive-testing/methods/leak-testing',
    covers: { ar: 'تدفق الغاز، مطياف كتلة الهيليوم، واختبارات التخلخل', en: 'Gas flow regimes, helium mass spectrometry, and vacuum hood tests' },
  },
  {
    id: 'adv-src-irt',
    publisher: 'ASNT',
    title: 'Thermal / Infrared Testing (TIR) & Guided Waves',
    url: 'https://www.asnt.org/what-is-nondestructive-testing',
    covers: { ar: 'الإشعاع الحراري، الانبعاثية، والفحص الموجه للأنابيب', en: 'Infrared thermography, emissivity correction, and guided wave screening' },
  },
  {
    id: 'adv-src-weld',
    publisher: 'TWI Global',
    title: 'Weldability of Carbon-Manganese & Low Alloy Steels',
    url: 'https://www.twi-global.com/technical-knowledge/job-knowledge/weldability-of-materials-carbon-manganese-and-low-alloy-steels-019',
    covers: { ar: 'التركيب المكافئ للكربون، الدخل الحراري، ومتطلبات WPS/PQR', en: 'Carbon equivalent, heat input limits, and WPS/PQR control' },
  },
  {
    id: 'adv-src-hydrogen',
    publisher: 'TWI Global',
    title: 'Hydrogen Cracking in Steels — Prevention & PWHT',
    url: 'https://www.twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-prevention-and-best-practice-046',
    covers: { ar: 'التشقق الهيدروجيني، التسخين المسبق، والمعالجة الحرارية PWHT', en: 'Hydrogen-induced cracking prevention, preheat, and PWHT tempering' },
  },
  {
    id: 'adv-src-api',
    publisher: 'API',
    title: 'API 510 / 570 / 653 Static Equipment Inspection Body of Knowledge',
    url: 'https://www.api.org/products-and-services/individual-certification-programs/certifications/api570',
    covers: { ar: 'حسابات السماكة الدنيا t_min والعمر المتبقي وآليات التلف', en: 'Minimum thickness, remaining life calculations, and damage mechanisms' },
  },
  {
    id: 'adv-src-rbi',
    publisher: 'API',
    title: 'API 580 Risk-Based Inspection & Fitness-For-Service',
    url: 'https://www.api.org/products-and-services/individual-certification-programs/certifications/api580',
    covers: { ar: 'مصفوفات المخاطر PoF×CoF وتقييم الصلاحية للخدمة API 579', en: 'Risk matrices (PoF × CoF) and API 579 Fitness-For-Service assessment' },
  },
  {
    id: 'adv-src-ampp',
    publisher: 'AMPP (NACE / SSPC)',
    title: 'Coating Inspector Program — Surface Prep, DFT & Holiday Testing',
    url: 'https://www.ampp.org/education/education-resources/courses-by-program/coating-inspector-program/cip-1',
    covers: { ar: 'نقطة الندى، ISO 8501-1، قاعدة SSPC-PA 2، وفحص المسامية', en: 'Dew point margin, ISO 8501-1 blast grades, SSPC-PA 2 DFT, and holiday testing' },
  },
  {
    id: 'adv-src-iso17025',
    publisher: 'ISO',
    title: 'ISO/IEC 17025 Testing & Calibration Laboratory Competence',
    url: 'https://www.iso.org/publication/PUB100424.html',
    covers: { ar: 'سلسلة الإسناد القياسي، الارتياب، خطط ITP، وسجلات EN 10204', en: 'Metrological traceability, uncertainty, ITP hold points, and EN 10204 MTRs' },
  },
  {
    id: 'adv-src-safety',
    publisher: 'IAEA',
    title: 'Radiation Protection Optimization & NDT Qualification Frameworks',
    url: 'https://www.iaea.org/resources/webinar/radiation-protection-optimization-in-industrial-radiography',
    covers: { ar: 'السلامة الإشعاعية، الوصول بالحبال IRATA، وأطر ISO 9712', en: 'Radiation optimization, rope access controls, and ISO 9712 qualification' },
  },
];

export const ADVANCED_COURSE_SOURCE_MAP: Record<string, NdeEdSource> = Object.fromEntries(
  ADVANCED_COURSE_SOURCES.map(source => [source.id, source])
);

export const ADVANCED_NDE_COURSES: NdeEdCourse[] = [
  // =========================================================================
  // 1. PAUT & TOFD (Advanced Ultrasonic Phased Array & Diffraction)
  // =========================================================================
  {
    id: 'insco-paut-tofd',
    code: 'PAUT / TOFD',
    disciplineId: 'ndt_advanced',
    level: 'level2',
    accent: '#0ea5e9',
    title: {
      ar: 'الموجات فوق الصوتية المصفوفية PAUT وحيود زمن الطيران TOFD',
      en: 'Phased Array Ultrasonic (PAUT) & Time of Flight Diffraction (TOFD)',
    },
    subtitle: {
      ar: 'قوانين التأخير الزمني، المسح القطاعي S-Scan، التصوير الكامل FMC/TFM، وتقدير الارتفاع',
      en: 'Focal Delay Laws, S-Scan Sectorial Imaging, FMC/TFM, and Tip-Diffraction Sizing',
    },
    description: {
      ar: 'مقرر متقدم يغطي الانتقال من المسبار أحادي العنصر إلى مصفوفات العناصر المتعددة وتقنيات التركيز الإلكتروني وتكامل PAUT مع TOFD لتغطية لحامات الجدران السميكة وفق ASME Sec V Art. 4.',
      en: 'Advanced applied syllabus transitioning from single-element probes to phased arrays, electronic focal-law steering, FMC/TFM, and combined PAUT/TOFD heavy-wall weld coverage per ASME Sec V Art. 4.',
    },
    prerequisites: {
      ar: 'إتمام مقرر UT الأساسي وإتقان حسابات قانون سنيل ومعايرة المدى.',
      en: 'Completion of foundational UT course, Snell’s Law trigonometry, and range calibration.',
    },
    limits: {
      ar: 'هذا المقرر للتعلم الذاتي والتدريب على تخطيط المسح؛ لا يُعد تأهيلاً رسمياً لـ PAUT/TOFD Level II ولا يغني عن الاختبار العملي على عينات ملحومة.',
      en: 'Self-study syllabus for scan-plan engineering; does not confer PAUT/TOFD Level II qualification or replace practical examination on flawed weld coupons.',
    },
    standards: ['ASME Sec V Art. 4', 'ISO 13588', 'ISO 10863', 'ASTM E2491'],
    sourceLanding: 'https://www.twi-global.com/what-we-do/services-and-support/asset-management/non-destructive-testing/ndt-techniques/phased-array-ultrasonic-testing',
    outcomes: [
      { ar: 'حساب تأخيرات الإثارة لقوانين التركيز (Focal Laws) لإنشاء حزم مائلة ومركزة إلكترونياً', en: 'Calculate per-element excitation delays (focal laws) to steer and focus phased-array beams' },
      { ar: 'تصميم خطة مسح (Scan Plan) متكاملة لوصلات الشطف V و Double-V لضمان التغطية الكاملة للجذر والسطح', en: 'Design complete weld scan plans verifying beam coverage along bevel faces and root zones' },
      { ar: 'تحليل أزمنة الموجة الجانبية وإشارات الأطراف العلوية والسفلية في TOFD لقياس ارتفاع العيب بدقة مليمترية', en: 'Interpret TOFD lateral wave, backwall, and tip diffraction arrival times to size defect height' },
      { ar: 'التمييز بين المسح القطاعي التقليدي والتصوير بالمصفوفة الكاملة FMC/TFM وحدود المناطق الميتة', en: 'Contrast conventional sectorial PAUT with FMC/TFM reconstruction and dead-zone boundaries' },
    ],
    lessons: [
      {
        id: 'adv-paut-laws',
        title: { ar: 'قوانين التركيز والتوجيه الإلكتروني للحزمة', en: 'Focal Laws & Electronic Beam Steering' },
        minutes: 25,
        summary: {
          ar: 'كيف تتداخل موجات هيجنز المنبعثة من 16 إلى 64 عنصراً مستقلاً بتأخيرات نانو-ثانية لتشكيل زاوية وبؤرة محددة.',
          en: 'How Huygens wavelets fired from 16–64 independent piezocomposite elements interfere via nanosecond delays to steer and focus beams.',
        },
        objectives: [
          { ar: 'الربط بين المسافة البينية للعناصر (Pitch) وظاهرة الفصوص الجانبية (Grating Lobes)', en: 'Relate element pitch to steering range and grating lobe suppression limits' },
          { ar: 'التمييز بين المسح الخطي (Linear / E-Scan) والمسح القطاعي (Sectorial / S-Scan)', en: 'Differentiate linear electronic scanning (E-Scan) from sectorial sweeping (S-Scan)' },
        ],
        sections: [
          {
            heading: { ar: 'توليف جبهة الموجة عبر التأخيرات الزمنية', en: 'Wavefront Synthesis via Precision Time Delays' },
            body: {
              ar: 'يتألف مسبار PAUT من مجموعة عناصر دقيقة متجاورة. عند تطبيق نبضات متزامنة بتأخير زمني متدرج (Δt) من اليسار إلى اليمين، تنحرف جبهة الموجة بزاوية محددة؛ وإذا أضيف تأخير مقعر تصبح الحزمة مركزة عند عمق بؤري محسوب، مما يضاعف نسبة الإشارة إلى الضوضاء في فحص اللحامات السميكة.',
              en: 'A phased-array transducer integrates dozens of miniature piezo elements. Applying a linear excitation delay ramp (Δt) across the active aperture steers the combined Huygens wavefront obliquely, while adding a parabolic delay curvature focuses acoustic energy tightly at a target depth—sharpening flaw resolution across thick weld bevels.',
            },
          },
          {
            heading: { ar: 'التحكم في الفتحة الفعالة (Active Aperture)', en: 'Active Aperture & Near-Field Control' },
            body: {
              ar: 'زيادة عدد العناصر المفعّلة (n) تزيد عرض الفتحة الفعالة (A = n × p)، مما يطيل المنطقة القريبة ويسمح بتركيز أعمق وتقليل تشتت الحزمة، شرط تجنب بقاء المسافة البينية p أكبر من نصف الطول الموجي حتى لا تنشأ فصوص جانبية مضللة.',
              en: 'Increasing the number of active elements widens aperture A, extending the natural near field so focusing remains effective deeper in the weld. Designers keep element pitch below half a wavelength in the wedge/test piece to suppress spurious grating lobes at steep steering angles.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'احسب الفتحة الفعالة لمسبار PAUT يحتوي على 16 عنصراً مفعّلاً وبُعد بيني (Pitch) مقداره 0.6 مم.', en: 'Compute the active aperture width for a 16-element PAUT focal law with an element pitch of 0.6 mm.' },
          solution: { ar: 'العرض الفعال التقريبي للفتحة: A = n × p = 16 × 0.6 = 9.6 مم. تتيح هذه الفتحة عند تردد 5 MHz تركيز الحزمة بفعالية حتى عمق 35–45 مم في الفولاذ.', en: 'Active aperture A ≈ n × p = 16 × 0.6 = 9.6 mm. At 5 MHz in steel, this provides sharp focal control down through ~35–45 mm weld depth.' },
        },
        exercise: {
          prompt: { ar: 'لماذا ينخفض أقصى عمق تركيز متاح عندما نصغّر الفتحة الفعالة إلى 4 عناصر فقط؟', en: 'Why does maximum effective focal depth shrink dramatically when reducing active aperture to only 4 elements?' },
          hint: { ar: 'تذكّر علاقة المنطقة القريبة N = D²f / 4v وأن التركيز لا يتحقق إلا داخل المنطقة القريبة.', en: 'Recall the near-field formula N = D²f / 4v and that focusing only operates inside the near field.' },
          answer: { ar: 'لأن طول المنطقة القريبة يتناسب طردياً مع مربع عرض الفتحة (D²)؛ تصغير الفتحة إلى الربع يقلص المنطقة القريبة إلى 1/16 مما يُفقد المسبار قدرته على تجميع الحزمة عند الأعماق المتوسطة.', en: 'Near-field length scales with aperture squared (D²); reducing aperture to one-quarter shrinks near-field depth by 16×, preventing effective beam convergence at mid-wall depths.' },
        },
        quiz: {
          id: 'adv-paut-laws-q1',
          question: { ar: 'في فحص PAUT، ماذا يحدد شكل التأخير المقوس (Parabolic Delay Profile) بين عناصر الفتحة الفعالة؟', en: 'In PAUT, what does a parabolic time-delay profile across the active aperture establish?' },
          options: [
            { ar: 'موقع البؤرة وتركيز الطاقة الصوتية عند عمق محدد', en: 'Focal spot position and acoustic beam concentration at a chosen depth' },
            { ar: 'درجة حرارة سائل الاقتران فقط', en: 'Couplant viscosity and surface temperature only' },
            { ar: 'سرعة سحب المشفر الميكانيكي', en: 'Mechanical encoder travel speed' },
          ],
          answer: 0,
          explanation: { ar: 'التدرج الخطي يوجّه زاوية الحزمة، بينما يضيف التدرج المقوس تقارباً بؤرياً لتصغير قطر الحزمة عند العمق المستهدف.', en: 'A linear delay ramp steers beam angle, whereas a parabolic delay curve converges wavefronts to a tight focal spot at target depth.' },
        },
        sources: ['adv-src-paut'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ut' },
        textbook: { bookId: 'book-paut-tofd', pageNumber: 1 },
      },
      {
        id: 'adv-paut-fmc',
        title: { ar: 'تخطيط المسح (Scan Plan) ومعايرة FMC/TFM', en: 'Weld Scan Planning & FMC/TFM Imaging' },
        minutes: 25,
        summary: {
          ar: 'تصميم المسارات الضامنة لتغطية جدار الشطفة والانتقال إلى التصوير الكامل FMC/TFM في الشروخ المعقدة.',
          en: 'Designing scan offset plans for full bevel coverage and leveraging Full Matrix Capture / Total Focusing Method (FMC/TFM).',
        },
        objectives: [
          { ar: 'تحديد مسافة إزاحة الإسفين (Index Offset) لتغطية الجذر والغطاء بنطاق 40° إلى 70°', en: 'Position probe index offset so the 40°–70° S-Scan sweep covers root, bevel face, and cap' },
          { ar: 'فهم آلية التقاط المصفوفة الكاملة FMC وإعادة التركيز البعدي TFM', en: 'Understand how FMC acquires all Tx-Rx element pairs for TFM pixel-by-pixel focusing' },
        ],
        sections: [
          {
            heading: { ar: 'إزاحة المسبار والتحقق من التغطية الميدانية', en: 'Index Offset & Coverage Verification' },
            body: {
              ar: 'قبل فحص وصلة لحام بسماكة T، يُرسم مسار الحزمة القطاعي (مثلاً 40° إلى 70°) على مقطع الوصلة. إذا وضع الإسفين أقرب مما ينبغي قد تفوت الشعاع منطقة الغطاء العلوي (Cap) في الرجل الأولى؛ وإذا ابتعد أكثر مما يلزم يتطلب الفحص قفزتين أو استخدام زاويتين متكاملتين من جهتَي اللحام.',
              en: 'Before scanning a weld of thickness T, the 40°–70° sectorial fan is ray-traced across the weld bevel profile. Setting index offset too close misses the weld cap or upper bevel; setting it too far demands second-leg reflection paths and dual-side scanning to maintain specular detection.',
            },
          },
          {
            heading: { ar: 'المصفوفة الكاملة FMC والتصوير التجميعي الكلي TFM', en: 'Full Matrix Capture (FMC) & TFM Reconstruction' },
            body: {
              ar: 'على عكس PAUT الذي يركز عند عمق واحد في اللحظة، ترسل تقنية FMC نبضة من كل عنصر على حدة وتستقبل الإشارات عبر جميع العناصر بالتوازي لتسجيل مصفوفة N×N كاملة. بعد ذلك، يعيد معالج TFM تجميع أزمنة الرحلة لكل بكسل في منطقة الفحص، ما ينتج صورة مركزة في كل نقطة (Every-Pixel Focus) تكشف تفرعات الشروخ الإجهادية أو HTHA.',
              en: 'Unlike standard PAUT focused at a single depth, FMC fires each element sequentially while recording echoes on all N elements simultaneously (an N×N A-scan matrix). TFM software then delays-and-sums every pixel in the ROI, delivering uniform high-resolution focusing everywhere—critical for HTHA micro-cracking and branched fatigue flaws.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'مسبار بزاوية بدء 45° ومسار رجل أولى في لوح سماكته 20 مم؛ عند أي مسافة سطحية يلامس الشعاع 45° جذر اللحام في أسفل اللوح؟', en: 'On a 20 mm thick plate, at what surface projection distance does a 45° shear beam intersect the bottom root?' },
          solution: { ar: 'مسافة الإسقاط للرجل الأولى = T × tan(45°) = 20 × 1.0 = 20 مم من خط مركز الجذر (قبل احتساب المسافة الداخلية للإسفين Front Wedge Length).', en: 'First-leg surface projection = T × tan(45°) = 20 × 1.0 = 20 mm from the root centerline (plus the probe front-to-index distance).' },
        },
        exercise: {
          prompt: { ar: 'ما الميزة الحاسمة لتقنية TFM مقارنة بـ S-Scan التقليدي عند تقييم عيوب تمتد من عمق 4 مم إلى 38 مم؟', en: 'What critical imaging advantage does TFM hold over a standard fixed-focus S-Scan when sizing flaws spanning 4 mm to 38 mm depth?' },
          hint: { ar: 'فكّر في عدد البؤر المتاحة في كل لقطة.', en: 'Think about how many depths are simultaneously in true acoustic focus.' },
          answer: { ar: 'S-Scan التقليدي يركز الطاقة عند عمق بؤري واحد بينما تتسع الحزمة خارجه؛ أما TFM فيطبق التركيز الحسابي على كل بكسل من 4 مم حتى 38 مم في آن واحد مما يحسن دقة توصيف الأطراف.', en: 'Conventional S-Scans hold sharp focus only around one programmed focal depth, whereas TFM synthetically focuses every single pixel from 4 mm to 38 mm simultaneously.' },
        },
        quiz: {
          id: 'adv-paut-fmc-q1',
          question: { ar: 'ما الذي تحفظه تقنية المصفوفة الكاملة FMC قبل تطبيق خوارزمية إعادة بناء الصورة TFM؟', en: 'What raw dataset does Full Matrix Capture (FMC) record prior to TFM reconstruction?' },
          options: [
            { ar: 'جميع الإشارات الزمنية بين كل زوج إرسال واستقبال (N × N)', en: 'Every individual transmitter-receiver element pair waveform (N × N matrix)' },
            { ar: 'متوسط إشارة عنصرين في المنتصف فقط', en: 'Only the averaged signal of the two center elements' },
            { ar: 'قراءات سمك السماكة العمودية فقط', en: 'Zero-degree thickness gauge values only' },
          ],
          answer: 0,
          explanation: { ar: 'تسجل FMC مصفوفة كاملة من الإشارات بين كل عنصر مُرسِل وكل عنصر مُستقبِل، مما يتيح التركيز على أي نقطة في الصورة لاحقاً.', en: 'FMC captures the complete N×N matrix of elementary time-domain A-scans across every transmitter-receiver pair.' },
        },
        sources: ['adv-src-paut'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ut' },
        textbook: { bookId: 'book-paut-tofd', pageNumber: 4 },
      },
      {
        id: 'adv-tofd-diffraction',
        title: { ar: 'فيزياء حيود الأطراف TOFD وقياس ارتفاع العيب', en: 'TOFD Tip Diffraction & Precision Flaw Height Sizing' },
        minutes: 25,
        summary: {
          ar: 'استخدام أزمنة وصول الموجات المحيّدة من حافة الشرخ العلوية والسفلية لحساب الارتفاع باستقلالية عن سعة الإشارة.',
          en: 'Measuring defect through-wall height from upper and lower tip-diffracted arrival times largely independent of signal amplitude.',
        },
        objectives: [
          { ar: 'تحديد الموجة الجانبية (Lateral Wave) وصدى الجدار الخلفي وإشارتي الحيود مع انعكاس الطور 180°', en: 'Identify the lateral wave, backwall reflection, and phase-inverted upper/lower tip signals' },
          { ar: 'حساب عمق طرف الشرخ انطلاقاً من نصف المسافة بين المسبارين S وزمن الوصول t', en: 'Calculate tip depth d from half-probe separation S and longitudinal transit time t' },
        ],
        sections: [
          {
            heading: { ar: 'الموجة الجانبية مقابل إشارات الحيود', en: 'Lateral Wave, Backwall & Phase Reversal' },
            body: {
              ar: 'يعتمد TOFD على مسبار إرسال ومسبار استقبال متقابلين (Pitch-Catch) بموجة طولية سريعة. تسير الموجة الجانبية مباشرة على السطح بين المسبارين وتكون أول إشارة واصلة، بينما ينعكس صدى الجدار الخلفي كآخر إشارة رئيسية. أي شرخ داخلي بينهما يولد موجات حيود كروية عند طرفه العلوي (بقطبية معاكسة للموجة الجانبية) وطرفه السفلي (بنفس قطبية الموجة الجانبية).',
              en: 'TOFD places an opposing longitudinal transmitter and receiver pair straddling the weld. The lateral wave skims directly along the top surface arriving first, while the backwall echo arrives last. Embedded flaws diffract spherical wavelets from their upper tip (phase-inverted 180° vs lateral wave) and lower tip (same phase), permitting unambiguous sizing.',
            },
          },
          {
            heading: { ar: 'المعادلة المثلثية لحساب العمق والارتفاع', en: 'Trigonometric Depth & Through-Wall Height Equations' },
            body: {
              ar: 'لعمق طرف d عند منتصف المسافة بين المسبارين (PCS = 2S)، يُحسب العمق بدلالة سرعة الموجة الطولية v وزمن الطيران داخل الفولاذ t_tip بالعلاقة d = sqrt((v × t_tip / 2)² - S²). وبحساب عمق الطرف العلوي d1 والسفلي d2 نحصل على ارتفاع العيب h = d2 - d1.',
              en: 'For a flaw centered between probes separated by PCS = 2S, tip depth d is computed from longitudinal velocity v and material transit time t_tip via d = sqrt((v × t_tip / 2)² - S²). Subtracting upper tip depth d1 from lower tip depth d2 yields exact through-wall flaw height h = d2 - d1.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'في فحص TOFD على لوح فولاذي، سُجل عمق الطرف العلوي للشرخ عند d1 = 11.4 مم والطرف السفلي عند d2 = 18.9 مم. ما ارتفاع العيب؟', en: 'During TOFD inspection of a carbon steel weld, upper tip depth measures d1 = 11.4 mm and lower tip measures d2 = 18.9 mm. What is flaw height?' },
          solution: { ar: 'ارتفاع الشرخ عبر الجدار h = d2 - d1 = 18.9 - 11.4 = 7.5 مم بدقة مستقلة عن ارتفاع الشاشة أو تغير الاقتران البسيط.', en: 'Through-wall height h = d2 - d1 = 18.9 - 11.4 = 7.5 mm, independent of echo amplitude variations.' },
        },
        exercise: {
          prompt: { ar: 'كيف تميز على شاشة D-Scan في TOFD بين الطرف العلوي والطرف السفلي لشرخ داخلي مدمج؟', en: 'On a TOFD D-Scan B-image, how do you distinguish the upper diffraction arc from the lower tip arc?' },
          hint: { ar: 'راقب تتابع اللونين الأبيض والأسود في النبضة مقارنة بالموجة الجانبية.', en: 'Compare the black/white polarity sequence of each tip wavelet against the lateral wave.' },
          answer: { ar: 'يحدث انعكاس طور 180° بينهما: يظهر الطرف العلوي بنفس تسلسل ألوان صدى الجدار الخلفي ومعاكساً للموجة الجانبية، بينما يظهر الطرف السفلي بنفس قطبية الموجة الجانبية.', en: 'A 180° phase inversion separates them: the upper tip exhibits reversed polarity relative to the lateral wave (matching the backwall), while the lower tip shares lateral-wave polarity.' },
        },
        quiz: {
          id: 'adv-tofd-diff-q1',
          question: { ar: 'في تقنية TOFD، أي نمط موجي يُستخدم كمرجع أساسي لحساب العمق بسبب سرعته العالية وتقليل التداخل؟', en: 'In TOFD, which wave mode serves as the primary diffraction carrier due to highest speed and earliest arrival?' },
          options: [
            { ar: 'الموجة الطولية (Longitudinal Compression Wave)', en: 'Longitudinal compression wave' },
            { ar: 'موجة ريليه السطحية البطيئة', en: 'Slow Rayleigh surface wave' },
            { ar: 'موجات لامب الصفائحية فقط', en: 'Lamb plate waves only' },
          ],
          answer: 0,
          explanation: { ar: 'الموجات الطولية أسرع أنماط الصوت (~5920 m/s في الصلب)، لذا تصل إشاراتها محيّدة قبل الموجات القصية المتحولة وتبقي صورة D-Scan نظيفة.', en: 'Longitudinal waves travel fastest (~5920 m/s in steel), ensuring tip-diffracted signals arrive cleanly ahead of slower mode-converted shear echoes.' },
        },
        sources: ['adv-src-tofd'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ut' },
        textbook: { bookId: 'book-paut-tofd', pageNumber: 6 },
      },
      {
        id: 'adv-tofd-deadzone',
        title: { ar: 'المناطق الميتة في TOFD والتكامل مع الفحوص المكملة', en: 'TOFD Dead Zones & Complementary Inspection Coverage' },
        minutes: 20,
        summary: {
          ar: 'حساب سمك المنطقة الميتة تحت الموجة الجانبية وقرب الجدار الخلفي وتغطيتها عبر PAUT أو MT/PT.',
          en: 'Quantifying lateral-wave and backwall dead zones and closing coverage gaps with PAUT or surface NDT.',
        },
        objectives: [
          { ar: 'تقدير عمق المنطقة الميتة القريبة من السطح بناءً على عرض النبضة الترددية', en: 'Estimate the near-surface lateral-wave dead zone from probe pulse duration and frequency' },
          { ar: 'اختيار تقنية مكملة (PAUT/UT/MT/PT) لتغطية الجذر والغطاء الخارجي وفق ASME V', en: 'Specify complementary PAUT/MT/PT techniques to inspect root and crown dead zones per ASME V' },
        ],
        sections: [
          {
            heading: { ar: 'المنطقة الميتة للموجة الجانبية والجدار الخلفي', en: 'Lateral-Wave & Backwall Dead Zones' },
            body: {
              ar: 'بما أن الموجة الجانبية والصدى الخلفي يمتدان زمنياً لـ 1.5 إلى 2 دورة نبضية، فإن أي عيب يقع طرفه قريباً جداً من السطح العلوي (أول 3–6 مم) أو الجذر السفلي (آخر 2–4 مم) تبتلع نبضة السطح إشارته وتخفيه. تقليص المسافة بين المسبارين واستخدام تردد أعلى (10–15 MHz) يضيقان المنطقة الميتة لكنهما لا يلغيانها تماماً.',
              en: 'Because the lateral wave and backwall echo span finite ring-down durations (1.5–2 cycles), tip signals originating within the top 3–6 mm or bottom 2–4 mm merge indistinguishably into those reference pulses. Higher probe frequency (10–15 MHz) and narrower PCS shrink—but never eliminate—dead zones.',
            },
          },
          {
            heading: { ar: 'إلزامية التكامل في اللحامات الحرجة', en: 'Mandatory Complementary Scanning Strategy' },
            body: {
              ar: 'تنص مواصفات ASME Sec V Art. 4 Mandatory Appendix III و ISO 10863 على عدم الاعتماد على TOFD منفرداً في المناطق الميتة؛ بل يدمج في عربة الماسح (Scanner) نفسها زوج من مسابير PAUT أو مسح سطحي MT/PT لتأكيد خلو الجذر والسطح الخارجي من الشروخ.',
              en: 'ASME Sec V Art. 4 and ISO 10863 mandate covering TOFD dead zones via complementary methods—typically integrating dual-sided PAUT probes on the same encoded crawler carriage plus MT/PT surface checks on weld crown and accessible roots.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'في وعاء ضغط بسماكة 40 مم، أظهر فحص TOFD منطقة ميتة علوية 4.5 مم ومنطقة جذر ميتة 3.0 مم. ما الإجراء الصحيح في التقرير الهندسي؟', en: 'On a 40 mm pressure vessel weld, TOFD exhibits a 4.5 mm lateral dead zone and a 3.0 mm root dead zone. What must the procedure enforce?' },
          solution: { ar: 'لا يُسجَّل الغطاء أو الجذر كمقبولَين بـ TOFD وحده؛ يجب تغطية أول 5 مم وأسفل 3.5 مم بحزمة PAUT عالية الزاوية (مثلاً 65°–70°) وفحص MT على السطح.', en: 'Crown and root cannot be cleared by TOFD alone; high-angle PAUT (65°–70°) plus surface MT/PT must examine the upper 5 mm and bottom 3.5 mm.' },
        },
        exercise: {
          prompt: { ar: 'إذا رفعنا تردد مسبار TOFD من 5 MHz إلى 10 MHz في نفس السماكة، كيف تتغير المنطقة الميتة القريبة من السطح؟', en: 'If TOFD probe frequency increases from 5 MHz to 10 MHz at equal thickness, how does the near-surface dead zone change?' },
          hint: { ar: 'التردد الأعلى يعني دورة نبضة أقصر زمناً.', en: 'Higher frequency corresponds to a shorter acoustic pulse duration.' },
          answer: { ar: 'تتقلص المنطقة الميتة لأن زمن استمرارية نبضة الموجة الجانبية يقصر إلى النصف تقريباً، مما يتيح فصل طرف العيب الأقرب إلى السطح.', en: 'The near-surface dead zone shrinks because the lateral-wave pulse duration roughly halves, improving near-surface axial resolution.' },
        },
        quiz: {
          id: 'adv-tofd-dz-q1',
          question: { ar: 'ما السبب الفيزيائي لوجود المنطقة الميتة القريبة من السطح العلوي في فحص TOFD؟', en: 'What causes the near-surface dead zone in TOFD weld examination?' },
          options: [
            { ar: 'تداخل وتغطية العرض الزمني لنبضة الموجة الجانبية فوق إشارات العيوب الضحلة', en: 'Finite pulse duration of the lateral wave masking shallow diffraction signals' },
            { ar: 'نقص الطاقة الكهربائية للبطارية', en: 'Low instrument battery voltage' },
            { ar: 'انعكاس الصوت من التغليف الخارجي للبلاستيك', en: 'Acoustic reflection from external plastic paint' },
          ],
          answer: 0,
          explanation: { ar: 'تغطي الموجة الجانبية المباشرة أول عدة مليميترات تحت السطح، لذا يلزم تكاملها بـ PAUT أو فحص سطحي.', en: 'The direct lateral wave ring-down masks echoes from the first few millimeters below the scanning face.' },
        },
        sources: ['adv-src-tofd'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ut' },
        textbook: { bookId: 'book-paut-tofd', pageNumber: 7 },
      },
    ],
  },

  // =========================================================================
  // 2. AE, LT, IRT & GUIDED WAVES (Advanced Monitoring & Screening)
  // =========================================================================
  {
    id: 'insco-ae-lt-irt',
    code: 'AE / LT / IRT',
    disciplineId: 'ndt_advanced',
    level: 'level2',
    accent: '#06b6d4',
    title: {
      ar: 'الانبعاث الصوتي AE، اختبار التسرب LT، والتصوير الحراري والموجات الموجهة',
      en: 'Acoustic Emission (AE), Leak Testing (LT), Thermography & Guided Waves',
    },
    subtitle: {
      ar: 'مراقبة التلف النشط (تأثير كايزر وفيليسيتي)، مطياف الهيليوم، الأشعة تحت الحمراء، وLRUT',
      en: 'Active Flaw Monitoring (Kaiser/Felicity), Helium HMSLD, Infrared Emissivity, and LRUT',
    },
    description: {
      ar: 'تغطي هذه الوحدة تقنيات المراقبة الشاملة واللاإتلافية غير الملامسة أو السلبية التي تفتقر إليها الكلاسيكيات: الانبعاث الصوتي أثناء الضغط الهيدروستاتيكي، قياس التسرب الجزيئي، الفحص الحراري بالأشعة تحت الحمراء، وفحص الأنابيب بالموجات الموجهة طويلة المدى.',
      en: 'Comprehensive engineering coverage of passive structural surveillance and screening NDE: hydrostatic AE monitoring, helium mass spectrometry leak quantification, quantitative infrared thermography, and long-range guided wave screening.',
    },
    prerequisites: {
      ar: 'معرفة بفيزياء الموجات، أساسيات الضغط والديناميكا الحرارية، ومعايرة الأجهزة.',
      en: 'Foundational wave physics, gas pressure/thermodynamics, and instrument verification.',
    },
    limits: {
      ar: 'المحتوى تعليمي للمبادئ وتحليل الإشارات؛ تشغيل مصادر التخلخل أو اختبارات الضغط والكهرباء الحية يخضع لتصاريح الموقع والمختصين المعتمدين.',
      en: 'Educational signal-interpretation course; live pressure hydrotesting, high-voltage electrical thermography, and vacuum trials require site permits and qualified personnel.',
    },
    standards: ['ASME Sec V Art. 10', 'ASME Sec V Art. 11/12', 'ISO 18434-1', 'ASTM E1316'],
    sourceLanding: 'https://www.asnt.org/what-is-nondestructive-testing/methods/acoustic-emission-testing',
    outcomes: [
      { ar: 'تطبيق تأثير كايزر ونسبة فيليسيتي لتصنيف الشروخ المستقرة مقابل الشروخ النشطة أثناء التحميل', en: 'Apply the Kaiser effect and Felicity ratio to distinguish dormant vs actively growing flaws' },
      { ar: 'تمييز أنماط التدفق اللزج مقابل التدفق الجزيئي (رقم كنودسن) وضبط مطياف كتلة الهيليوم HMSLD', en: 'Evaluate Knudsen flow regimes and select Vacuum Hood vs Sniffer Helium Mass Spectrometry' },
      { ar: 'تصحيح قراءات الكاميرا الحرارية لقيمة الانبعاثية (Emissivity ε) وانعكاس الخلفية', en: 'Correct infrared radiometric temperatures for surface emissivity (ε) and ambient reflections' },
      { ar: 'تخطيط فحص الأنابيب المعزولة والمدفونة بالموجات الموجهة LRUT وتحديد العيوب الساعية', en: 'Plan guided-wave (LRUT) torsional screening to locate axial corrosion under insulation or road crossings' },
    ],
    lessons: [
      {
        id: 'adv-ae-kaiser',
        title: { ar: 'الانبعاث الصوتي AE: تأثير كايزر ونسبة فيليسيتي', en: 'Acoustic Emission: Kaiser Effect & Felicity Ratio' },
        minutes: 25,
        summary: {
          ar: 'الفرق الجوهري بين الفحص السلبي للطاقة المنبعثة من نمو الشرخ وبين الفحص النشط بـ UT.',
          en: 'Passive elastic energy listening vs active ultrasonic pulsing, and diagnostic load-history memory.',
        },
        objectives: [
          { ar: 'حساب نسبة فيليسيتي (Felicity Ratio) وتفسير قيمها أقل من 1.0', en: 'Compute the Felicity Ratio and diagnose structural damage when FR < 1.0' },
          { ar: 'تمييز النشاط المستمر أثناء تثبيت الضغط (Hold Period) عن ضوضاء الاحتكاك', en: 'Distinguish crack growth creep during pressure holds from mechanical rubbing noise' },
        ],
        sections: [
          {
            heading: { ar: 'تأثير كايزر مقابل انهياره في ظاهرة فيليسيتي', en: 'Kaiser Stability vs Felicity Breakdown' },
            body: {
              ar: 'عند تحميل وعاء ضغط حتى 10 MPa ثم تفريغه وإعادة تحميله، لا تصدر المادة السليمة نبضات AE جديدة إلا بعد تجاوز الحمل السابق (10 MPa)؛ هذا هو تأثير كايزر (FR ≥ 1.0). أما إذا بدأت الانبعاثات مبكراً عند 7.8 MPa مثلاً، فإن نسبة فيليسيتي = 7.8 / 10 = 0.78 وهي دليل هندسي قاطع على تدهور هيكلي أو نمو شرخ نشط.',
              en: 'If a sound vessel is loaded to 10 MPa, unloaded, and reloaded, no significant AE bursts reappear until exceeding the previous 10 MPa peak—known as the Kaiser Effect (FR ≥ 1.0). If emissions resume early at 7.8 MPa, the Felicity Ratio is 0.78 (< 1.0), proving active microstructural damage or crack extension.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'بلغ أقصى ضغط اختبار سابق لخزان كروي 24 bar. في الدورة الثانية ظهرت حزم AE عند ضغط 19.2 bar. احسب نسبة فيليسيتي وحدد القرار.', en: 'A spherical vessel previously reached 24 bar. During reload, significant AE bursts initiate at 19.2 bar. Calculate the Felicity Ratio.' },
          solution: { ar: 'FR = 19.2 / 24 = 0.80 (< 1.0). يدل ذلك على وجود تلف نشط يتطلب تثبيت بؤرة التجمع العنقودي ومتابعتها بـ PAUT/MT فوراً.', en: 'FR = 19.2 / 24 = 0.80 (< 1.0), indicating active damage (Felicity Effect) requiring localized PAUT/MT follow-up at clustered coordinates.' },
        },
        exercise: {
          prompt: { ar: 'لماذا يُلزم كود ASME Sec V بفترات تثبيت للضغط (Hold Periods) لمدة 10–30 دقيقة أثناء فحص AE؟', en: 'Why does ASME Sec V require 10–30 minute constant-pressure holds during AE hydrotest monitoring?' },
          hint: { ar: 'هل يتوقف الشرخ السليم عن إطلاق الموجات عندما يتوقف رفع الضغط؟', en: 'Does an undamaged component keep emitting when load stops rising?' },
          answer: { ar: 'في الوعاء السليم تتلاشى الإشارات فور تثبيت الحمل؛ أما استمرار الانبعاثات أثناء ثبات الضغط فيُثبت وجود زحف ونمو ذاتي مستمر للشرخ (Crack Creep).', en: 'In a sound structure emissions decay rapidly during constant hold; persistent hits during a hold prove ongoing unstable crack creep.' },
        },
        quiz: {
          id: 'adv-ae-kaiser-q1',
          question: { ar: 'ماذا يعني ظهور انبعاثات صوتية متسارعة عند حمل أقل من الحمل الأقصى السابق (Felicity Ratio = 0.82)؟', en: 'What does significant AE emission resuming at 82% of the previous maximum load (FR = 0.82) indicate?' },
          options: [
            { ar: 'وجود ضرر هيكلي متراكم أو شرخ نشط ينمو داخل المادة', en: 'Accumulated structural damage or an actively propagating flaw' },
            { ar: 'إثبات أن المادة خالية تماماً من الإجهادات والعيوب', en: 'Proof that the component is 100% defect-free' },
            { ar: 'ارتفاع جودة الاقتران دون وجود عيب', en: 'Improved sensor couplant thickness without flaws' },
          ],
          answer: 0,
          explanation: { ar: 'ظاهرة فيليسيتي (FR < 1.0) هي المؤشر التشخيصي الأساسي في AE لوجود تلف نشط يتفاقم.', en: 'A Felicity Ratio below 1.0 confirms loss of material stress-memory caused by active flaw progression.' },
        },
        sources: ['adv-src-ae'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ae_lt' },
        textbook: { bookId: 'book-ae-lt', pageNumber: 2 },
      },
      {
        id: 'adv-ae-tdoa',
        title: { ar: 'تثليث المصادر TDOA واختبار الضغط الهيدروستاتيكي', en: 'TDOA Source Triangulation & Proof Test Surveillance' },
        minutes: 20,
        summary: {
          ar: 'استخدام مصفوفة 3 مجسات على الأقل لتحديد إحداثيات الشرخ (x, y) على جدار الوعاء لحظياً.',
          en: 'Deploying non-collinear sensor arrays to pinpoint active flaw coordinates via arrival time deltas.',
        },
        objectives: [
          { ar: 'تفسير منحنيات القطع الزائد لفارق زمن الوصول (Δt_ij) بين أزواج المجسات', en: 'Understand how sensor arrival deltas Δt_ij intersect along hyperbolic loci to locate flaws' },
          { ar: 'التحقق من حساسية القنوات الميدانية عبر اختبار كسر قلم الرصاص (Hsu-Nielsen Source)', en: 'Verify sensor coupling and channel sensitivity via Hsu-Nielsen pencil-lead breaks' },
        ],
        sections: [
          {
            heading: { ar: 'معايرة مصفوفة المجسات واختبار Hsu-Nielsen', en: 'Array Calibration & Pencil-Lead Break (PLB)' },
            body: {
              ar: 'لتحديد موضع ثنائي الأبعاد على وعاء أسطواني، يُشترط استقبال الحدث بواسطة 3 مجسات غير واقعة على خط مستقيم واحد. قبل التحميل، تُختبر استجابة كل قناة عبر كسر سن قلم رصاص ميكانيكي (2H بقطر 0.5 مم وبزاوية 30°) لتوليد نبضة مرجعية قياسية تتحقق من الاقتران وسرعة الانتشار.',
              en: 'Unambiguous 2D location requires at least three non-collinear sensors detecting each burst. Prior to pressurization, field sensitivity and wave speed are verified using a standardized Hsu-Nielsen pencil-lead break (0.5 mm 2H lead broken at 30°).',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'إذا وصلت إشارة AE إلى المجس A قبل المجس B بـ 100 ميكروثانية وكانت سرعة موجة اللوح 3000 m/s، فما فارق المسافة؟', en: 'An AE burst reaches sensor A 100 µs ahead of sensor B at a plate wave velocity of 3000 m/s. Find the path difference.' },
          solution: { ar: 'Δd = v × Δt = 3000 m/s × 0.0001 s = 0.30 متر (300 مم أقرب إلى المجس A على طول القطع الزائد).', en: 'Δd = v × Δt = 3000 m/s × 100×10⁻⁶ s = 0.30 m (300 mm closer to sensor A).' },
        },
        exercise: {
          prompt: { ar: 'ما أقل عدد من المجسات اللازمة لتحديد إحداثيات نقطة تسرب أو شرخ على سطح مستوٍ ثنائي الأبعاد (x, y)؟', en: 'What minimum number of non-collinear AE sensors is needed for unique 2D planar source location?' },
          hint: { ar: 'معادلة واحدة لفرق الزمن تعطي خط قطع زائد؛ يلزم تقاطع خطين أو ثلاثة.', en: 'Two sensors give one hyperbola; how many sensors yield intersecting loci?' },
          answer: { ar: '3 مجسات على الأقل غير متسامتة على خط واحد لتقاطع القطوع الزائدة في نقطة واحدة.', en: 'At least 3 non-collinear sensors so two independent hyperbolic loci intersect unambiguously.' },
        },
        quiz: {
          id: 'adv-ae-tdoa-q1',
          question: { ar: 'ما الغرض من كسر سن القلم الرصاص القياسي (Hsu-Nielsen Source) قبل بدء اختبار AE؟', en: 'What is the purpose of performing a Hsu-Nielsen pencil-lead break prior to an AE test?' },
          options: [
            { ar: 'التحقق من اقتران المجسات ومعايرة حساسية القنوات وسرعة الموجة', en: 'Verify sensor coupling, channel sensitivity, and propagation wave speed' },
            { ar: 'ترقيم لحامات الوعاء بالحبر الدائم', en: 'Mark weld numbers on the vessel shell' },
            { ar: 'زيادة الضغط داخل الوعاء', en: 'Increase vessel hydrostatic pressure' },
          ],
          answer: 0,
          explanation: { ar: 'يوفر كسر القلم (0.5 مم 2H) مصدر نبضة مرنة متكرر لفحص سلامة التركيب والاقتران.', en: 'A 0.5 mm 2H lead break supplies a reproducible broadband elastic impulse for channel verification.' },
        },
        sources: ['adv-src-ae'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ae_lt' },
        textbook: { bookId: 'book-ae-lt', pageNumber: 4 },
      },
      {
        id: 'adv-lt-hmsld',
        title: { ar: 'فحص التسرب (LT) ومطياف كتلة الهيليوم HMSLD', en: 'Leak Testing Dynamics & Helium Mass Spectrometry' },
        minutes: 25,
        summary: {
          ar: 'رقم كنودسن، مقارنة التدفق الجزيئي باللزج، ولماذا تصل حساسية الهيليوم إلى 10⁻¹² mbar·L/s.',
          en: 'Knudsen number flow regimes and why Helium Mass Spectrometer Leak Detection achieves 10⁻¹² mbar·L/s sensitivity.',
        },
        objectives: [
          { ar: 'تصنيف نمط التدفق (لزج، انتقالي، جزيئي) باستخدام رقم كنودسن Kn = λ / d', en: 'Classify viscous, transitional, and molecular leak flow using Knudsen number Kn = λ / d' },
          { ar: 'الاختيار بين تقنية القبعة المفرغة (Vacuum Hood) والمشمام (Sniffer Probe)', en: 'Select between Vacuum Hood (Outside-In) and Sniffer Probe (Inside-Out) ASME Art. 10 tests' },
        ],
        sections: [
          {
            heading: { ar: 'رقم كنودسن وقانون غراهام للتدفق الجزيئي', en: 'Knudsen Flow & Graham’s Diffusion Law' },
            body: {
              ar: 'عند الضغوط العادية في الثقوب الواسعة (Kn < 0.01) يكون التدفق لزجاً تحكمه لزوجة الغاز. أما في التخلخل العالي والثقوب المجهرية (Kn > 1.0) يصبح التدفق جزيئياً حراً ويتناسب طردياً مع مقلوب الجذر التربيعي للكتلة الجزيئية (1/√M)، لذا يتسرب الهيليوم (M=4) أسرع من الهواء بنحو 2.7 مرة.',
              en: 'For large orifices at atmospheric pressure (Kn < 0.01), viscous Poiseuille flow dominates. Under high vacuum through micro-pores (Kn > 1.0), free molecular flow scales as 1/√M per Graham’s law, allowing low-mass Helium (M=4) to traverse micro-leaks ~2.7× faster than air.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'في تقنية المشمام (Sniffer Technique) وفق ASME Sec V Art. 10، ما السرعة والمسافة القصوى الموصى بهما لتمرير المسبار على خط اللحام؟', en: 'Under ASME Sec V Art. 10 Sniffer Probe testing, what scan speed and standoff distance are maintained?' },
          solution: { ar: 'تُحفظ سرعة التمرير ≤ 25 مم/ثانية وعلى مسافة لا تتجاوز 3 مم من سطح اللحام لضمان سحب غاز التتبع قبل تشتته في الهواء.', en: 'Traverse speed ≤ 25 mm/s and standoff ≤ 3 mm from the weld seam so escaping helium enters the sniffer tip before ambient dilution.' },
        },
        exercise: {
          prompt: { ar: 'اذكر سببين فيزيائيين يجعلون غاز الهيليوم الخيار العالمي الأول لاختبارات التسرب فائقة الدقة.', en: 'Give two physical reasons why helium is the universal tracer gas for ultra-sensitive leak detection.' },
          hint: { ar: 'قارن تركيزه في الجو الجوي بخصائصه الكيميائية وحجم ذرته.', en: 'Consider atmospheric background concentration, chemical reactivity, and atomic size.' },
          answer: { ar: '1) ذرته صغيرة جداً وينتشر بسرعة عالية (M=4)، 2) تركيزه في الهواء الجوي ضئيل جداً (~5 ppm) مما يخفض الضوضاء الخلفية وهو غاز نبيل غير سام وغير قابل للاشتعال.', en: '1) Tiny atomic radius and rapid diffusion (M=4); 2) Trace atmospheric background (~5 ppm) yields high signal-to-noise while being inert and non-flammable.' },
        },
        quiz: {
          id: 'adv-lt-hmsld-q1',
          question: { ar: 'ما الوحدة المعيارية الدولية لقياس معدل التسريب القياسي في فحوصات HMSLD؟', en: 'Which standardized unit quantifies gas leak throughput rate in ASME HMSLD testing?' },
          options: [
            { ar: 'mbar·L/s (أو std·cm³/s)', en: 'mbar·L/s (or std·cm³/s)' },
            { ar: 'dB/mm', en: 'dB/mm' },
            { ar: 'µm DFT', en: 'µm DFT' },
          ],
          answer: 0,
          explanation: { ar: 'معدل التسريب القياسي يُعبَّر عنه بحاصل ضرب الضغط والحجم مقسوماً على الزمن (mbar·L/s).', en: 'Standard leak rate represents pressure-volume gas throughput per unit time (mbar·L/s).' },
        },
        sources: ['adv-src-lt'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ae_lt' },
        textbook: { bookId: 'book-ae-lt', pageNumber: 7 },
      },
      {
        id: 'adv-irt-guided',
        title: { ar: 'التصوير الحراري (IRT) والموجات الموجهة للأنابيب (LRUT)', en: 'Infrared Thermography (IRT) & Long-Range Guided Waves' },
        minutes: 25,
        summary: {
          ar: 'معادلة ستيفان-بولتزمان وتصحيح الانبعاثية ε مقابل كشف الفقد الموضعي بالأنابيب المعزولة عبر LRUT.',
          en: 'Stefan-Boltzmann emissivity compensation for electrical/refractory hotspots and torsional LRUT screening for insulated pipelines.',
        },
        objectives: [
          { ar: 'فهم أثر الانبعاثية المنخفضة للأسطح اللامعة على قراءة كاميرا الأشعة تحت الحمراء', en: 'Explain how low-emissivity shiny metals distort radiometric temperature unless compensated' },
          { ar: 'فهم استخدام حزام المحولات الحلقية (LRUT) لمسح عشرات الأمتار من الأنابيب من نقطة واحدة', en: 'Explain how torsional guided-wave transducer rings screen tens of meters of pipe from a single collar' },
        ],
        sections: [
          {
            heading: { ar: 'فيزياء الإشعاع الحراري وتصحيح الانبعاثية (Emissivity)', en: 'Thermography Physics & Emissivity Compensation' },
            body: {
              ar: 'تنبعث الطاقة الحرارية طبقاً لقانون ستيفان-بولتزمان E = ε · σ · T⁴. الأسطح المعدنية المصقولة ذات انبعاثية منخفضة جداً (ε ≈ 0.05–0.15) وتعكس حرارة المحيط كالمرآة، مما يعطي قراءات كاذبة منخفضة. يجب ضبط قيمة ε أو استخدام شريط عالي الانبعاثية (ε ≈ 0.95) عند فحص لوحات الكهرباء أو أنابيب الأفران.',
              en: 'Emitted radiant power follows E = ε · σ · T⁴. Bare polished metals exhibit low emissivity (ε ≈ 0.05–0.15) and reflect surrounding radiation like mirrors. Inspectors apply known high-emissivity targets (ε ≈ 0.95) or dual-thermogram compensation before reporting ΔT severity.',
            },
          },
          {
            heading: { ar: 'الموجات الموجهة طويلة المدى (Guided Wave / LRUT)', en: 'Long-Range Ultrasonic Guided Wave Screening (LRUT)' },
            body: {
              ar: 'ترسل أطواق محولات منخفضة التردد (20–100 kHz) موجات التفافية (Torsional T(0,1)) تنتشر على طول جدار الأنبوب لمسافة 20–50 متراً في كل اتجاه، لتكتشف التآكل تحت العزل (CUI) أو تحت معابر الطرق من نافذة إزالة عزل صغيرة، مع تحديد نسبة الفقد المقطعي CSC% ثم التحقق الموضعي بـ UT.',
              en: 'Piezoelectric collar arrays operating at 20–100 kHz launch torsional T(0,1) waves that travel 20–50 m axially in both directions along the pipe wall—screening road crossings and insulated lines for cross-sectional metal loss (CSC%) requiring localized UT verification.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'وصلة كابل كهربائي في لوحة جهد متوسط حرارتها الفعلية 85°C لكن الكاميرا مضبوطة على ε=0.95 والسطح نحاسي لامع (ε=0.10). ما الخطأ الناتج؟', en: 'A shiny copper busbar actually at 85°C is imaged with camera emissivity left at 0.95 instead of 0.10. What happens to the reading?' },
          solution: { ar: 'تقرأ الكاميرا حرارة ظاهرية منخفضة جداً قريبة من حرارة الجو المنعكسة (~25–30°C)، مما قد يخفي سخونة حرجة خطيرة!', en: 'The camera reads a falsely cool temperature dominated by reflected ambient background (~25–30°C), dangerously masking a severe electrical hotspot.' },
        },
        exercise: {
          prompt: { ar: 'هل تحدد موجات LRUT السماكة المتبقية بدقة المليمتر مباشرة عند نقطة التآكل أم هي أداة فرز وتوجيه (Screening)؟', en: 'Does LRUT directly measure millimeter remaining wall thickness at a pit, or act as a screening tool?' },
          hint: { ar: 'ماذا تقيس موجة T(0,1) عند اصطدامها بتغير في المقطع العرضي للأنبوب؟', en: 'What geometric change reflects a torsional guided wave?' },
          answer: { ar: 'هي أداة فرز سريعة تقدر نسبة النقص في مساحة المقطع العرضي للأنبوب (CSC%) وموقعه المحوري، ويُلزم بعدها كشف موضعي بـ UT أو RT لقياس العمق المتبقي بدقة.', en: 'LRUT is a screening tool estimating cross-sectional area loss (CSC%) and axial distance; follow-up UT thickness mapping or RT is mandatory for exact pit depth.' },
        },
        quiz: {
          id: 'adv-irt-guided-q1',
          question: { ar: 'أي متغير مادي يسبب أكبر خطأ في قياس درجة الحرارة بالأشعة تحت الحمراء على المعادن غير المطلية اللامعة؟', en: 'Which surface parameter causes the largest radiometric error on bare shiny metals during IRT inspection?' },
          options: [
            { ar: 'انخفاض الانبعاثية (Emissivity ε) وارتفاع الانعكاسية الحرارية للخلفية', en: 'Low emissivity (ε) combined with high ambient background reflectance' },
            { ar: 'الوزن الجزيئي لهواء الغرفة', en: 'Molecular weight of ambient air' },
            { ar: 'نفاذية الفولاذ المغناطيسية', en: 'Magnetic permeability of carbon steel' },
          ],
          answer: 0,
          explanation: { ar: 'الأسطح اللامعة ذات ε منخفضة تعكس الأشعة المحيطة بدلاً من إشعاع حرارتها الذاتية؛ لذا يلزم تصحيح ε قبل تقييم شدة التسخين.', en: 'Low-emissivity metals act as thermal mirrors reflecting surroundings; compensating ε is mandatory for valid temperature measurements.' },
        },
        sources: ['adv-src-irt'],
        curriculum: { disciplineId: 'ndt_advanced', levelId: 'level1', moduleId: 'mod_adv_ae_lt' },
        textbook: { bookId: 'book-ae-lt', pageNumber: 1 },
      },
    ],
  },

  // =========================================================================
  // 3. WELDING INSPECTION, WPS/PQR & AWS D1.1
  // =========================================================================
  {
    id: 'insco-welding',
    code: 'WELD / CWI',
    disciplineId: 'welding_inspection',
    level: 'level1',
    accent: '#f97316',
    title: {
      ar: 'هندسة وتفتيش اللحام: WPS/PQR والدخل الحراري ومعايير AWS D1.1',
      en: 'Welding Inspection: WPS/PQR, Heat Input & AWS D1.1 Acceptance',
    },
    subtitle: {
      ar: 'مراقبة ما قبل وأثناء وبعد اللحام، المتغيرات الأساسية لـ ASME IX، وتقييم العيوب',
      en: 'Pre/During/Post-Weld Controls, ASME IX Essential Variables, and Visual Weld Criteria',
    },
    description: {
      ar: 'مسار تطبيقي متكامل لمفتش اللحام يغطي عمليات اللحام القوسي، مراجعة وثائق التأهيل WPS/PQR/WPQ، حساب الدخل الحراري الفعلي، وفحص أبعاد وتجاوزات الوصلات وفق AWS D1.1 و ISO 5817.',
      en: 'Applied welding inspection course covering arc welding processes, auditing WPS/PQR/WPQ qualification records, heat-input thermal limits, fit-up geometry, and AWS D1.1 / ISO 5817 flaw disposition.',
    },
    prerequisites: {
      ar: 'مبادئ الفحص البصري VT والقياس الدقيق وقراءة الرسومات الهندسية.',
      en: 'Visual inspection (VT) basics, dimensional gauging, and engineering blueprint reading.',
    },
    limits: {
      ar: 'مقرر دراسي محاكي؛ لا يمنح شهادة AWS CWI أو CSWIP 3.1 دون اجتياز اختبارات الهيئات المعتمدة.',
      en: 'Educational training module; does not issue AWS CWI or CSWIP 3.1 credentials without accredited examination.',
    },
    standards: ['ASME Sec IX', 'AWS D1.1', 'ISO 5817', 'API 1104'],
    sourceLanding: 'https://www.twi-global.com/technical-knowledge/job-knowledge/weldability-of-materials-carbon-manganese-and-low-alloy-steels-019',
    outcomes: [
      { ar: 'التفريق الدقيق بين وثيقة تعليمات اللحام (WPS) وسجل التأهيل (PQR) وشهادة اللحّام (WPQ)', en: 'Distinguish WPS production parameters, PQR qualification evidence, and WPQ welder performance limits' },
      { ar: 'حساب طاقة القوس والدخل الحراري (kJ/mm) ومطابقته مع حدود متانة منطقة HAZ', en: 'Calculate arc energy and heat input (kJ/mm) to safeguard HAZ impact toughness' },
      { ar: 'فحص تجهيز الوصلة (الشطف، فتحة الجذر، Hi-Lo) قبل السماح ببدء اللحام', en: 'Audit pre-weld joint fit-up (bevel angle, root gap, Hi-Lo misalignment) before arc strike' },
      { ar: 'تطبيق معايير القبول البصري والبعدي على القضم والمسامية والتدعيم الزائد وفق AWS D1.1', en: 'Evaluate undercut, porosity, overlap, and weld reinforcement against AWS D1.1 Table 6.1' },
    ],
    lessons: [
      {
        id: 'weld-processes',
        title: { ar: 'عمليات اللحام القوسي والقطبية والتحكم في الهيدروجين', en: 'Arc Welding Processes, Polarity & Hydrogen Control' },
        minutes: 20,
        summary: {
          ar: 'مقارنة SMAW وGTAW وGMAW وSAW وتأثير القطبية DCEP/DCEN وحفظ الأقطاب منخفضة الهيدروجين.',
          en: 'Comparing SMAW, GTAW, GMAW, and SAW heat/penetration profiles, DC polarity, and low-hydrogen electrode baking.',
        },
        objectives: [
          { ar: 'التمييز بين DCEP (القطبية المعكوسة لاختراق أعمق) و DCEN (اختراق أخف ومعدل ترسيب أعلى)', en: 'Contrast DCEP deep-penetration behavior with DCEN electrode melting rate' },
          { ar: 'فهم دور أفران حفظ الأسلاك E7018 في منع التشقق الهيدروجيني البارد (HICC)', en: 'Apply E7018 holding oven controls (120–150°C) to prevent hydrogen-induced cold cracking' },
        ],
        sections: [
          {
            heading: { ar: 'اختيار العملية ومناطق التلامس', en: 'Process Mechanics & Shielding Selection' },
            body: {
              ar: 'يوفر اللحام بالتنجستن المحمي بغاز خامل (GTAW / TIG باستخدام DCEN) أنظف جذر وأعلى تحكم في الأنابيب الحرجة، بينما يمنح لحام القوس المغطى (SMAW) مرونة ميدانية عالية، ويقدم القوس المغمور (SAW) أعلى معدل ترسيب للخزانات والهياكل السميكة.',
              en: 'GTAW (DCEN) yields clean, slag-free root passes in critical process piping; SMAW provides rugged field portability using basic low-hydrogen fluxes (E7018); and SAW achieves massive deposition rates on pressure vessel shells.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'وجد مفتش لحام علبة أقطاب E7018 مفتوحة في رطوبة جوية عالية دون سخان محمول (Quiver) لمدة 8 ساعات. ما القرار الصحيح؟', en: 'An inspector finds E7018 electrodes left out in humid ambient air outside a holding oven for 8 hours. What is required?' },
          solution: { ar: 'يجب عزل الأقطاب وإعادة تجفيفها (Re-baking) في فرن عند ~350–400°C حسب توصية المصنع (عادة لمرة واحدة فقط) لمنع المسامية وتشققات الهيدروجين.', en: 'Quarantine and re-bake per manufacturer specification (~350–400°C, typically max one re-bake cycle) before re-issuing to prevent HICC.' },
        },
        exercise: {
          prompt: { ar: 'أي غاز حماية في لحام GTAW يسبب عادة أعطالاً إذا نُسيت إزالة الصدأ والرطوبة من شطفة الوصلة؟', en: 'Why is meticulous bevel cleaning essential prior to GTAW root welding?' },
          hint: { ar: 'الرطوبة والصدأ يتحللان في القوس لإطلاق أي غاز ذري خطير؟', en: 'Moisture and oxides dissociate in the arc to release which diffusing element?' },
          answer: { ar: 'ينطلق الهيدروجين الذري ويذوب في معدن اللحام المنصهر مسبباً مسامية فورية وتشققات متأخرة في منطقة HAZ.', en: 'Dissociated atomic hydrogen dissolves into the weld pool causing immediate porosity and delayed HAZ cold cracking.' },
        },
        quiz: {
          id: 'weld-proc-q1',
          question: { ar: 'لماذا تُحفظ أقطاب اللحام منخفضة الهيدروجين مثل E7018 في أفران ساخنة قبل الاستخدام الميداني؟', en: 'Why are low-hydrogen electrodes such as E7018 stored in heated holding ovens prior to welding?' },
          options: [
            { ar: 'لمنع امتصاص غلاف الفلكس للرطوبة وبالتالي تفادي التشقق الهيدروجيني والمسامية', en: 'To prevent flux moisture absorption that triggers hydrogen cold cracking and porosity' },
            { ar: 'لتغيير التركيب الكيميائي للقلب الفولاذي إلى ستانلس', en: 'To convert carbon steel core wire into stainless steel' },
            { ar: 'لزيادة التوصيل الكهربائي للقفازات', en: 'To improve electrical conductivity of welder gloves' },
          ],
          answer: 0,
          explanation: { ar: 'امتصاص الرطوبة في فلكس القطب يضاعف الهيدروجين القابل للانتشار في الحوض المنصهر مما يهدد بحدوث تشقق بارد في HAZ.', en: 'Moisture in basic flux generates diffusible hydrogen in the arc, risking delayed HAZ underbead cracking.' },
        },
        sources: ['adv-src-weld'],
        curriculum: { disciplineId: 'welding_inspection', levelId: 'level1', moduleId: 'mod_weld_1' },
        textbook: { bookId: 'book-welding-codes', pageNumber: 1 },
      },
      {
        id: 'weld-wps-pqr',
        title: { ar: 'تدقيق وثائق WPS و PQR وتأهيل اللحامين (ASME Sec IX)', en: 'Auditing WPS, PQR & Welder Qualifications per ASME IX' },
        minutes: 25,
        summary: {
          ar: 'التمييز الصارم بين المتغيرات الأساسية وغير الأساسية والتكميلية ونطاق تأهيل اللحّام.',
          en: 'Mastering Essential, Non-Essential, and Supplementary Essential Variables plus WPQ thickness/position limits.',
        },
        objectives: [
          { ar: 'تحديد متى يُشترط إعادة تأهيل الإجراء بـ PQR جديد عند تغيير متغير أساسي مثل P-Number أو العملية', en: 'Identify when changing an Essential Variable (e.g., P-No., process, PWHT) requires a new PQR' },
          { ar: 'مراجعة نطاق السماكات والأوضاع المؤهلة للحام (مثل 6G يؤهل جميع الأوضاع)', en: 'Verify WPQ qualified pipe diameter, thickness, and positions (e.g., 6G qualifies all positions)' },
        ],
        sections: [
          {
            heading: { ar: 'مثلث التأهيل الوثائقي في المشاريع الهندسية', en: 'The Qualification Document Triad' },
            body: {
              ar: '1. PQR (Procedure Qualification Record): سجل غير قابل للتعديل للقيم الفعلية المقاسة ونتائج الشد والانحناء والصدم أثناء اختبار اللوح القياسي.\n2. WPS (Welding Procedure Specification): التعليمات المكتوبة المشتقة من PQR لتوجيه اللحّام في الورشة ضمن النطاق المسموح.\n3. WPQ: شهادة مهارة اللحّام الفردي وفق حدود سماكة القطر، رقم الـ F-Number، والوضعية.',
              en: '1. PQR records unalterable actual test parameters and destructive mechanical test results (tensile, guided bend, Charpy impact).\n2. WPS translates PQR limits into shop-floor parameter ranges.\n3. WPQ certifies an individual welder’s manual skill over specific filler F-numbers, thickness, and welding positions.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'هل يستطيع تغيير رقم P-Number من P-No. 1 (كربون) إلى P-No. 5A (Cr-Mo) باستخدام نفس WPS دون PQR جديد؟', en: 'Can a shop switch from P-No. 1 carbon steel to P-No. 5A Cr-Mo alloy on the same WPS without requalifying?' },
          solution: { ar: 'لا؛ القاعدة المعدنية (P-Number) متغير أساسي حاسم في ASME Sec IX يستوجب تأهيل PQR جديد بالكامل واختبارات ميكانيكية مطابقة.', en: 'No. Base metal P-Number is an Essential Variable under ASME Sec IX requiring a completely new PQR and mechanical qualification.' },
        },
        exercise: {
          prompt: { ar: 'إذا كان المشروع يتطلب اختبار صدم Charpy V-Notch لدرجة حرارة منخفضة، أي فئة من متغيرات ASME IX تصبح إلزامية مثل الأساسية؟', en: 'When notch toughness (Charpy impact) testing is required by the construction code, which variable class becomes mandatory?' },
          hint: { ar: 'تسمى بالمتغيرات التكميلية...', en: 'They supplement essential variables...' },
          answer: { ar: 'المتغيرات الأساسية التكميلية (Supplementary Essential Variables) مثل الحد الأقصى للدخل الحراري ومجموعة المعالجة الحرارية تصبح ملزمة.', en: 'Supplementary Essential Variables—including maximum heat input and group numbers—become mandatory alongside essential variables.' },
        },
        quiz: {
          id: 'weld-wps-q1',
          question: { ar: 'أي وثيقة تسجل القيم الحقيقية المُقاسة لحظياً ونتائج اختبارات الشد والانحناء أثناء تأهيل إجراء اللحام؟', en: 'Which document records actual measured welding values and mechanical test results during procedure qualification?' },
          options: [
            { ar: 'PQR (Procedure Qualification Record)', en: 'PQR (Procedure Qualification Record)' },
            { ar: 'خريطة اللحام (Weld Map)', en: 'Weld Map' },
            { ar: 'تصريح العمل الساخن (Hot Work Permit)', en: 'Hot Work Permit' },
          ],
          answer: 0,
          explanation: { ar: 'الـ PQR هو السجل التجريبي الواقعي الموثق الذي يثبت صلاحية WPS ويدعمه بنتائج مختبرية.', en: 'The PQR is the factual laboratory record supporting a WPS with destructive test results.' },
        },
        sources: ['adv-src-weld'],
        curriculum: { disciplineId: 'welding_inspection', levelId: 'level1', moduleId: 'mod_weld_1' },
        textbook: { bookId: 'book-welding-codes', pageNumber: 2 },
      },
      {
        id: 'weld-heat-input',
        title: { ar: 'حساب الدخل الحراري والتحكم البيني (Heat Input)', en: 'Arc Energy, Heat Input & Interpass Temperature' },
        minutes: 20,
        summary: {
          ar: 'تطبيق معادلة طاقة القوس V × I × 60 / (1000 × S) ومراقبة تأثير التبريد السريع أو البطيء على HAZ.',
          en: 'Computing pass-by-pass heat input (kJ/mm) and balancing cooling rates across the Heat-Affected Zone.',
        },
        objectives: [
          { ar: 'حساب الدخل الحراري من قراءات الفولت والأمبير وسرعة السير بالملليمتر/دقيقة', en: 'Calculate arc energy and thermal efficiency adjusted heat input in kJ/mm' },
          { ar: 'فهم أضرار الدخل الحراري الزائد (تضخم الحبيبات وفقد المتانة) مقابل القليل جداً (تشقق هيدروجيني)', en: 'Explain both excessive heat input grain coarsening and low heat input HAZ martensite cracking' },
        ],
        sections: [
          {
            heading: { ar: 'المعادلة القياسية والرقابة الميدانية', en: 'Field Calculation & Metallurgical Impact' },
            body: {
              ar: 'تُحسب طاقة القوس بالمعادلة: AE = (V × I × 60) / (1000 × Travel Speed mm/min) بوحدة kJ/mm، ويدخل معامل الكفاءة الحرارية η في كود EN/ISO ليصبح Heat Input = η × AE. تفرض إجراءات WPS لسبائك الفولاذ المطفأ والمطبع أو الفولاذ المقاوم للصدأ المزدوج (Duplex) حدوداً صارمة لمدخل الحرارة وحرارة ما بين التمريرات لضمان حفظ البنية المجهرية.',
              en: 'Arc energy equals (V × I × 60) / (1000 × travel speed in mm/min) in kJ/mm, scaled by process efficiency factor η when code specifies thermal efficiency. Strict upper and lower bounds protect notch toughness in duplex stainless, quenched-and-tempered, and fine-grain steels.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'لحام تمريرة بجهد 25 V وتيار 160 A وبسرعة سير 200 mm/min. احسب طاقة القوس (kJ/mm) والدخل الحراري إذا كان معامل الكفاءة η = 0.8.', en: 'A weld pass runs at 25 V, 160 A, and 200 mm/min travel speed. Calculate arc energy and heat input at η = 0.8.' },
          solution: { ar: 'طاقة القوس = (25 × 160 × 60) / (1000 × 200) = 240,000 / 200,000 = 1.20 kJ/mm. الدخل الحراري الفعلي = 1.20 × 0.8 = 0.96 kJ/mm.', en: 'Arc energy = (25 × 160 × 60) / (1000 × 200) = 1.20 kJ/mm. Heat input = 1.20 × 0.8 = 0.96 kJ/mm.' },
        },
        exercise: {
          prompt: { ar: 'إذا انخفضت سرعة يد اللحّام إلى النصف فجأة مع ثبات الفولت والتيار، فماذا يحدث لمدخل الحرارة؟', en: 'If a welder slows travel speed by half while voltage and current remain fixed, what happens to heat input?' },
          hint: { ar: 'سرعة السير S في مقام معادلة الدخل الحراري.', en: 'Travel speed S sits in the denominator.' },
          answer: { ar: 'يتضاعف الدخل الحراري مرتين مما يوسع منطقة التأثر الحراري HAZ وقد يكسر حدود WPS المقررة للصدم والتشوه.', en: 'Heat input doubles, widening the HAZ and risking grain coarsening, distortion, or WPS breach.' },
        },
        quiz: {
          id: 'weld-heat-q1',
          question: { ar: 'ما الخطر الأساسي لتجاوز الحد الأقصى لدرجة حرارة ما بين التمريرات (Max Interpass Temperature) في الفولاذ المقاوم للصدأ الأوستنيتي أو المزدوج؟', en: 'What primary risk occurs if Maximum Interpass Temperature is exceeded on austenitic or duplex stainless steels?' },
          options: [
            { ar: 'بطء التبريد وترسيب أطوار هشة (مثل Sigma Phase أو كربيدات الكروم) مما يضعف مقاومة التآكل والمتانة', en: 'Slow cooling precipitating brittle intermetallics/carbides (sigma phase), degrading corrosion resistance & toughness' },
            { ar: 'زيادة مقاومة التآكل تلقائياً دون فحص', en: 'Automatic improvement of corrosion resistance without inspection' },
            { ar: 'تلاشي المجال المغناطيسي للأرض', en: 'Elimination of Earth’s magnetic field' },
          ],
          answer: 0,
          explanation: { ar: 'تجاوز حرارة ما بين التمريرات يبطئ التبريد في النطاق الحرج فيسمح بترسب أطوار ضارة تُفقد السبيكة مقاومتها للصدأ ومتانتها.', en: 'Excessive interpass temperatures delay cooling through sensitization ranges, promoting sigma phase and chromium carbide precipitation.' },
        },
        sources: ['adv-src-weld'],
        curriculum: { disciplineId: 'welding_inspection', levelId: 'level1', moduleId: 'mod_weld_1' },
        textbook: { bookId: 'book-welding-codes', pageNumber: 4 },
      },
      {
        id: 'weld-aws-acceptance',
        title: { ar: 'فحص التجهيز والعيوب ومعايير قبول AWS D1.1', en: 'Fit-Up Geometry, Flaws & AWS D1.1 Acceptance' },
        minutes: 25,
        summary: {
          ar: 'استخدام مقاييس اللحام المعايرة (Hi-Lo، Cambridge) والحكم على القضم والشوائب والشروخ وفق الجدول 6.1.',
          en: 'Measuring joint fit-up with Bridge Cam & Hi-Lo gauges and enforcing AWS D1.1 Table 6.1 visual acceptance rules.',
        },
        objectives: [
          { ar: 'قياس التفاوت المحوري Hi-Lo وعمق القضم (Undercut) وارتفاع الغطاء (Reinforcement)', en: 'Measure Hi-Lo misalignment, undercut depth, and weld crown height using calibrated weld gauges' },
          { ar: 'تطبيق قاعدة الرفض الصفرية للشروخ ونقص الانصهار وOverlap في الهياكل المحملة ديناميكياً', en: 'Enforce zero-tolerance rejection on cracks, incomplete fusion, and overlap under AWS D1.1' },
        ],
        sections: [
          {
            heading: { ar: 'معايرة العيوب السطحية وفق AWS D1.1 Table 6.1', en: 'AWS D1.1 Table 6.1 Visual Acceptance Criteria' },
            body: {
              ar: 'تنص جداول القبول الهيكلي في AWS D1.1 على الرفض الفوري التام لأي شرخ أو فجوة غير مندمجة أو تراكب بارد (Overlap) أو حفرة فوهية (Crater Pipe). أما القضم الجانبي (Undercut) فيُقيَّد عادةً بـ ≤ 1 مم (1/32 بوصة) في المنشآت الثابتة، ويهبط إلى ≤ 0.25 مم عند التعامد مع الإجهاد الأساسي في الجسور والمنشآت الدورية.',
              en: 'AWS D1.1 Table 6.1 imposes zero tolerance on cracks, lack of fusion, and overlap. Undercut is capped at ≤ 1 mm (1/32 in.) in standard static members (up to 2 mm locally over short spans), tightening sharply to ≤ 0.25 mm when transverse to primary cyclic tension.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'أثناء فحص وصلة تناكبية محملة بإجهاد دوري في جسر وفق AWS D1.1، قيِّس عمق قضم جانبي بمقدار 0.8 مم متعامداً على اتجاه الشد الرئيسي. ما الحكم؟', en: 'On a cyclically loaded bridge girder weld per AWS D1.1, undercut measures 0.8 mm transverse to primary tensile stress. What is the disposition?' },
          solution: { ar: 'مرفوض (Reject)؛ لأن الحد الأقصى المسموح للقضم المتعامد مع الإجهاد الرئيسي في التحميل الدوري هو 0.25 مم (0.01 in.) فقط لتفادي بدء شرخ التعب.', en: 'REJECT. For cyclically loaded joints where undercut is transverse to primary stress, AWS D1.1 restricts depth to 0.25 mm (0.01 in.) max to prevent fatigue crack initiation.' },
        },
        exercise: {
          prompt: { ar: 'ما أخطر عيبين بصريين يجب رفضهما بنسبة 100% دون أي طول مسموح به في أي كود لحام؟', en: 'Name two surface discontinuities that carry zero allowable tolerance across all structural and pressure welding codes.' },
          hint: { ar: 'الأول يتركز عنده الإجهاد الحاد، والثاني عدم التحام حافة المعدن المنصهر بالأساس.', en: 'One is a sharp planar fracture; the other is lack of metallurgical bonding at the toe.' },
          answer: { ar: 'الشروخ السطحية (Cracks) ونقص الانصهار/الاختراق (Incomplete Fusion / Overlap)؛ لا يُقبل أي منهما بأي طول.', en: 'Any Crack and Lack of Fusion / Incomplete Joint Penetration—both carry zero allowable length.' },
        },
        quiz: {
          id: 'weld-aws-q1',
          question: { ar: 'وفق AWS D1.1 للوصلات المحملة إستاتيكياً، أي عيب يؤدي وجوده بأي طول إلى رفض الوصلة فوراً؟', en: 'Under AWS D1.1 statically loaded criteria, which discontinuity causes immediate weld rejection regardless of length?' },
          options: [
            { ar: 'أي شرخ سطحي (Crack) أو تراكب بارد (Overlap) أو نقص انصهار', en: 'Any crack, overlap, or incomplete fusion' },
            { ar: 'ارتفاع غطاء لحام 1.5 مم', en: '1.5 mm weld reinforcement crown' },
            { ar: 'أثر علامة لحام منتظم من الصنف المقبول', en: 'Uniform weld ripple within contour limits' },
          ],
          answer: 0,
          explanation: { ar: 'الشروخ والتراكب البارد ونقص الانصهار تمثل مركزات إجهاد حادة ومرفوضة تماماً في جميع بنود AWS D1.1.', en: 'Cracks, overlap, and lack of fusion act as sharp stress risers and are unconditionally prohibited.' },
        },
        sources: ['adv-src-weld'],
        curriculum: { disciplineId: 'welding_inspection', levelId: 'level1', moduleId: 'mod_weld_2' },
        textbook: { bookId: 'book-welding-codes', pageNumber: 6 },
      },
    ],
  },

  // =========================================================================
  // 4. PWHT & METALLURGY (Cr-Mo / P91, Thermal Cycles, Hardness & PMI)
  // =========================================================================
  {
    id: 'insco-pwht-metallurgy',
    code: 'PWHT / MET',
    disciplineId: 'pwht_metallurgy',
    level: 'level1',
    accent: '#ef4444',
    title: {
      ar: 'المعالجة الحرارية PWHT وميتالورجيا السبائك (Cr-Mo / P91) والصلادة وPMI',
      en: 'PWHT, Metallurgy (Cr-Mo / P91), Field Hardness & PMI',
    },
    subtitle: {
      ar: 'منحنى الحديد-كربون، المارتنسيت في HAZ، برامج التسخين والنقع ASME VIII/B31.3، وفحص NACE',
      en: 'Fe-C Phases, HAZ Martensite Tempering, ASME Thermal Cycles, Sour Hardness & XRF/OES PMI',
    },
    description: {
      ar: 'تغطي هذه الوحدة الفهم الميتالورجي الدقيق لما يحدث داخل اللحام أثناء التسخين والنقع والتبريد، وضوابط المعالجة للسبائك المقاومة للزحف مثل Grade 91 (P91)، مع تدريبات ميدانية على الصلادة وPMI.',
      en: 'Deep metallurgical study of weld thermal transformation during heating, soak, and controlled cooling—including Cr-Mo and Grade 91 creep steels, NACE MR0175 hardness thresholds, and XRF/OES alloy verification.',
    },
    prerequisites: {
      ar: 'أساسيات علم المواد واللحام ومفاهيم درجة الحرارة والصلادة.',
      en: 'Foundational materials science, welding basics, and mechanical hardness concepts.',
    },
    limits: {
      ar: 'منحنيات المحاكاة تعليمية لشرح الفيزياء المعدنية ولا تحل محل إجراء PWHT المعتمد أو تعليمات الأفران الموقعية.',
      en: 'Simulated thermal charts teach metallurgical principles and do not substitute for project-approved PWHT procedures.',
    },
    standards: ['ASME B31.3', 'ASME Sec VIII Div 1', 'NACE MR0175 / ISO 15156', 'API 578'],
    sourceLanding: 'https://www.twi-global.com/technical-knowledge/job-knowledge/defects-hydrogen-cracks-in-steels-prevention-and-best-practice-046',
    outcomes: [
      { ar: 'تفسير تحول الأوستينيت والمارتنسيت والتمبير داخل منطقة HAZ أثناء التسخين والتبريد', en: 'Explain austenite, martensite, and tempered-martensite transformations in weld HAZ regions' },
      { ar: 'برمجة ومراجعة مخططات المعالجة الحرارية (معدل التسخين، حرارة النقع، ومعدل التبريد) حسب P-Number والسمك', en: 'Verify PWHT heating rate, soak band temperature/duration, and cooling rate per ASME P-Number' },
      { ar: 'تجنب أخطاء المعالجة الحرجة في فولاذ P91 (تجاوز Ac1 إلى التطبيع غير المقصود أو بقاء الأوستينيت غير متحول)', en: 'Prevent catastrophic Grade 91 PWHT failures (exceeding Ac1 or incomplete martensite finish)' },
      { ar: 'تنفيذ اختبارات الصلادة (UCI / Leeb) ومطابقة السبائك (PMI XRF/OES) للوقاية من SSC', en: 'Execute post-PWHT hardness checks (≤ 22 HRC NACE) and XRF/OES PMI alloy verification' },
    ],
    lessons: [
      {
        id: 'pwht-phase-diagram',
        title: { ar: 'مخطط الحديد-كربون وما يحدث داخل HAZ أثناء اللحام', en: 'Fe-C Phase Transformations & Weld HAZ Metallurgy' },
        minutes: 25,
        summary: {
          ar: 'كيف يؤدي التبريد السريع بعد القوس إلى احتباس الكربون وتشكيل المارتنسيت الهش وإجهادات الشد المتبقية.',
          en: 'How rapid weld cooling traps carbon in BCT martensite and locks tensile residual stresses inside the HAZ.',
        },
        objectives: [
          { ar: 'فهم العلاقة بين المكافئ الكربوني CE ومخاطر تشكل المارتنسيت الصلد في HAZ', en: 'Relate Carbon Equivalent (CE) to hardenability and martensite formation in the HAZ' },
          { ar: 'تمييز درجات الحرارة الحرجة Ac1 (~727°C في الصلب الكربوني) وحد التطبيع دون الانصهار', en: 'Identify lower critical temperature Ac1 and why stress-relief tempering stays strictly below Ac1' },
        ],
        sections: [
          {
            heading: { ar: 'لماذا تصبح منطقة HAZ بؤرة الانهيار بدون معالجة؟', en: 'Why Untempered HAZ Becomes Crack-Prone' },
            body: {
              ar: 'أثناء اللحام تصل منطقة HAZ لحرارة تتعدى Ac3 (طور الأوستينيت)، ثم تبرد فجأة بانتقال الحرارة للمعدن المحيط البارد؛ فيُحبَس الكربون دون وقت كافٍ للانتشار وينتج طور المارتنسيت شديد الصلادة والهشاشة، مقترناً بإجهادات شد متبقية قد تصل لحد الخضوع (Yield Strength). يقوم التسخين اللاحق تحت Ac1 بتحرير الكربون على هيئة كربيدات دقيقة مطمئنة (Tempered Martensite) وإرخاء الشبكة البلورية بالزحف.',
              en: 'During welding, the HAZ reaches austenitizing temperatures above Ac3 before cold adjacent base metal quenches it rapidly—trapping carbon into brittle untempered martensite under yield-level residual tension. Sub-critical PWHT (below Ac1) relaxes stresses through high-temperature creep while precipitating fine carbides that restore toughness.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'إذا وصلت درجة حرارة معالجة فولاذ كربوني عن طريق الخطأ إلى 760°C (فوق Ac1)، فماذا يحدث عند التبريد؟', en: 'If a carbon steel PWHT cycle accidentally overshoots to 760°C (above Ac1), what occurs during subsequent cooling?' },
          solution: { ar: 'يعود جزء من البنية إلى طور الأوستينيت ثم يتصلد مجدداً أو يتفحم، مما يفقد الوصلة تجانسها ومتانتها المصممة ويتطلب إعادة تقييم ميتالورجي أو استبدالاً.', en: 'Partial re-austenitization destroys prior tempered toughness and may form fresh hard constituents or coarse ferrite—requiring metallurgical NDE/mechanical re-evaluation.' },
        },
        exercise: {
          prompt: { ar: 'ما الهدفان الفيزيائيان الرئيسيان للمعالجة الحرارية بعد اللحام PWHT؟', en: 'State the two primary metallurgical objectives of Post-Weld Heat Treatment (PWHT).' },
          hint: { ar: 'الأول يرتبط بالإجهادات الميكانيكية المحبوسة، والثاني بالبنية المجهرية الصلدة.', en: 'One addresses locked mechanical residual forces; the other softens brittle HAZ phases.' },
          answer: { ar: '1) خفض الإجهادات المتبقية الناتجة عن التقلص الحراري بنسبة 70–85%، 2) تطبيع (Tempering) المارتنسيت الهش في منطقة HAZ لتحسين المتانة وخفض الصلادة.', en: '1) Relax locked tensile residual stresses via thermal creep; 2) Temper brittle HAZ martensite to reduce hardness and restore fracture toughness.' },
        },
        quiz: {
          id: 'pwht-phase-q1',
          question: { ar: 'لماذا يجب أن تبقى درجة حرارة النقع (Soak) في PWHT أقل من درجة التحول الحرجة السفلية Ac1؟', en: 'Why must PWHT soaking temperature strictly remain below the lower critical transformation temperature Ac1?' },
          options: [
            { ar: 'لمنع تحول البنية إلى أوستينيت مجدداً وإفساد الخواص الميكانيكية المصممة', en: 'To prevent unintended re-austenitization that degrades specified strength and toughness' },
            { ar: 'لتسريع ذوبان معدن اللحام بالكامل', en: 'To remelt the weld fusion zone' },
            { ar: 'لزيادة الإجهادات المتبقية داخل الأنبوب', en: 'To maximize tensile residual stress' },
          ],
          answer: 0,
          explanation: { ar: 'تتم المعالجة في نطاق دون الحرج (Sub-critical Tempering) لتحرير الإجهادات وتليين المارتنسيت دون إعادة تشكيل الأوستينيت.', en: 'PWHT is a sub-critical tempering process designed to relieve stress without triggering austenite phase change.' },
        },
        sources: ['adv-src-hydrogen'],
        curriculum: { disciplineId: 'pwht_metallurgy', levelId: 'level1', moduleId: 'mod_pwht_1' },
        textbook: { bookId: 'book-materials', pageNumber: 2 },
      },
      {
        id: 'pwht-thermal-cycles',
        title: { ar: 'برمجة دورات PWHT وقواعد ASME B31.3 & VIII', en: 'Programming ASME PWHT Thermal Cycles & Thermocouples' },
        minutes: 25,
        summary: {
          ar: 'حساب معدلات التسخين والتبريد المقيدة فوق 315°C/400°C، زمن النقع بالبوصة، وعرض نطاق التسخين.',
          en: 'Computing thickness-governed ramp/cool rates above 315°C/400°C, soak durations, and heated band / gradient widths.',
        },
        objectives: [
          { ar: 'حساب معدل التسخين/التبريد الأقصى (مثلاً 222°C/hr ÷ السماكة بالبوصة بحد أقصى 222°C/hr) وفق ASME', en: 'Compute code maximum heating/cooling rates (e.g., 222°C/h divided by thickness in inches)' },
          { ar: 'توزيع المزدوجات الحرارية Type K (Chromel-Alumel) باللحام السعوي ومنع القراءات المضللة', en: 'Attach Type K thermocouples via capacitive discharge and verify heated band uniformity' },
        ],
        sections: [
          {
            heading: { ar: 'عناصر الدورة الحرارية الرباعية', en: 'The Four Phases of a Compliant PWHT Chart' },
            body: {
              ar: 'تبدأ المراقبة الدقيقة من نقطة التحكم (~315°C في ASME VIII أو ~425°C في B31.3): تحت هذه العتبة يكون التمدد غير مقيد؛ وفوقها يُقيَّد معدل التسخين ومعدل التبريد لمنع التشوه الحراري والتشقق. في مرحلة النقع (Soak) للفولاذ الكربوني (P-No. 1) عند 595–650°C يلزم عادة ساعة لكل بوصة سمك (بحد أدنى ساعة واحدة)، مع تغطية نطاق العزل الحراري لمسافة لا تقل عن 6√(Rt) لمنع التدرج الحراري الحاد.',
              en: 'Controlled ramping begins above the code threshold (~315°C/425°C) using restricted heating/cooling rates inversely proportional to wall thickness. During soak (e.g., 595–650°C for P-No. 1), ASME requires holding at least 1 hr/inch (minimum 1 hr) across the full soak band while insulating an adequate gradient control band.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'لماسورة كربون ستيل P-No. 1 بسمك جدار 50.8 مم (2 بوصة)، احسب معدل التسخين الأقصى وزمن النقع وفق قاعدة ASME VIII (222°C/hr ÷ t_inch و 1 hr/in).', en: 'For a 50.8 mm (2.0 in) thick P-No. 1 carbon steel vessel nozzle, calculate max heating rate and soak time using 222°C/h ÷ t_in and 1 hr/in.' },
          solution: { ar: 'معدل التسخين الأقصى = 222 / 2 = 111°C/ساعة. زمن النقع عند 595–650°C = 2 × 1 = ساعتان كاملتان على الأقل مع تحقق كافة الترموكبلات.', en: 'Max heating rate = 222 / 2 = 111°C/hr. Minimum soak duration at 595–650°C = 2.0 hrs across all control thermocouples.' },
        },
        exercise: {
          prompt: { ar: 'إذا سجلت أحد المزدوجات الحرارية 610°C وسجل آخر 575°C أثناء النقع (والحد الأدنى للكود 595°C)، فهل يجوز اعتماد المتوسط الحسابي 592.5°C؟', en: 'If thermocouple TC1 reads 610°C and TC2 reads 575°C (code minimum 595°C), can the cycle be approved based on the average?' },
          hint: { ar: 'هل متوسط الحرارة يعني أن كل نقطة حول المحيط قد وصلت لدرجة التمبير؟', en: 'Did the cooler quadrant actually achieve required stress-relief temperature?' },
          answer: { ar: 'ممنوع تماماً؛ يجب أن تتجاوز كل مزدوجة حرارية الحد الأدنى المطلوب طوال فترة النقع وإلا ظلت المنطقة الأبرد غير معالَجة.', en: 'Strictly NO. Every individual thermocouple across the soak band must meet or exceed the minimum code soak temperature for the entire holding duration.' },
        },
        quiz: {
          id: 'pwht-cyc-q1',
          question: { ar: 'كيف تُثبّت المزدوجة الحرارية (Thermocouple Type K) بشكل صحيح على معدن الأنبوب قبل PWHT؟', en: 'How must Type K thermocouple wires be attached to the pipe surface prior to PWHT?' },
          options: [
            { ar: 'بلحام تفريغ المكثف (Capacitive Discharge Welding) المباشر مع تغطية رأسها بـ Putty عازل عن ملفات التسخين', en: 'Direct capacitive-discharge spot welding to the base metal with thermal putty shielding the junction' },
            { ar: 'بربطها بشريط لاصق بلاستيكي فوق العزل الصوفي', en: 'Taped over the mineral wool insulation with plastic tape' },
            { ar: 'بتعليقها في الهواء على بُعد 10 سم من الأنبوب', en: 'Suspended in ambient air 10 cm off the pipe' },
          ],
          answer: 0,
          explanation: { ar: 'اللحام التفريغي السعوي يضمن تلامس الوصلة الفعلي مع معدن الجدار، بينما يمنع المعجون الحراري تأثر القياس بإشعاع مقاومات التسخين.', en: 'Capacitive discharge welding couples the bead directly to the steel wall while insulating putty prevents direct heater radiant pick-up.' },
        },
        sources: ['adv-src-hydrogen'],
        curriculum: { disciplineId: 'pwht_metallurgy', levelId: 'level1', moduleId: 'mod_pwht_1' },
        textbook: { bookId: 'book-materials', pageNumber: 5 },
      },
      {
        id: 'pwht-crmo-p91',
        title: { ar: 'معادن سبائك الزحف Cr-Mo و Grade 91 (P91)', en: 'Cr-Mo & Grade 91 (P91) Creep-Resistant Metallurgy' },
        minutes: 25,
        summary: {
          ar: 'الاشتراطات القاسية لتبريد P91 قبل المعالجة (Martensite Finish) وحرارة النقع الحرجة 745–775°C.',
          en: 'Mandatory intermediate cooling below Ms/Mf prior to PWHT and tight 745–775°C soak control for Grade 91 (P-No. 15E).',
        },
        objectives: [
          { ar: 'فهم سبب إلزام تبريد وصلة P91 إلى أقل من 100°C قبل بدء التسخين لدورة PWHT', en: 'Explain why Grade 91 welds must cool below ~100°C (below Mf) before PWHT ramping starts' },
          { ar: 'إدراك حساسية P91 لأدنى تجاوز لدرجة حرارة Ac1 (~800°C) وفقدان مقاومة الزحف', en: 'Identify the narrow PWHT window (745–775°C) preventing Ac1 austenite reversion in P91' },
        ],
        sections: [
          {
            heading: { ar: 'فخ الأوستينيت المتبقي في سبائك P91 (9Cr-1Mo-V)', en: 'The Grade 91 Retained-Austenite Trap' },
            body: {
              ar: 'تعتمد قوة الزحف الفائقة لفولاذ P91 على تحول كامل إلى مارتنسيت دقيق مطبّع. إذا نُفذت دورة PWHT مباشرة من درجة حرارة التمرير البيني (~200°C) دون السماح للوصلة بالهبوط تحت ~95°C (تحت Mf)، يتبقى أوستينيت غير متحول لا ينضج أثناء النقع ثم يتحول عند التبريد النهائي إلى مارتنسيت غير معالج هش ينهار في الخدمة!',
              en: 'Grade 91 creep strength depends on 100% martensite formation followed by tempering at 745–775°C. Launching PWHT directly from a 200°C interpass without first cooling below ~95°C leaves untransformed retained austenite—which later converts into brittle, untempered martensite upon final cooldown, causing premature weld cracking.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'سجل تقرير PWHT لوصلة P91 درجة نقع قصوى بلغت 815°C لمدة ساعتين. ما أثر ذلك على المعدن؟', en: 'A Grade 91 PWHT chart shows a thermal excursion reaching 815°C for two hours. What is the metallurgical consequence?' },
          solution: { ar: 'تجاوزت الحرارة عتبة Ac1 (~790–805°C)، مما أدى لتخريب البنية المارتنسيتية المطبّعة وفقدان مقاومة الزحف الدائمة؛ يجب قطع الوصلة أو إعادة تأهيل المعالجة الحرارية الكاملة (Normalizing + Tempering) حسب المواصفة.', en: 'The excursion breached Ac1 (~800°C), ruining tempered martensite precipitates and causing severe creep strength loss. Replacement or full re-normalizing/tempering is required.' },
        },
        exercise: {
          prompt: { ar: 'لماذا يجب الحفاظ على تسخين ما بعد اللحام (Post-Heating / Hydrogen Bakeout) لسبائك Cr-Mo إذا لم تبدأ دورة PWHT فورياً، بينما يُبرد P91 أولاً؟', en: 'Why is P91 cooled below ~95°C before PWHT whereas thick P-No. 5A Cr-Mo often enters immediate hydrogen bakeout?' },
          hint: { ar: 'أين تقع نقطة انتهاء تحول المارتنسيت Mf في سبائك P91؟', en: 'Where does the Martensite Finish temperature Mf sit in 9Cr-1Mo-V steel?' },
          answer: { ar: 'في P91 تقترب نهاية تحول المارتنسيت Mf من 100°C؛ يجب النزول دونها لتحويل الأوستينيت بالكامل إلى مارتنسيت ثم رفعه للتمبير عند 760°C، بينما مع سبائك 2.25Cr-1Mo (Mf أعلى من 250°C) يمكن عمل Dehydrogenation مباشرة.', en: 'In P91, Mf sits near 100°C so the weld must cool below Mf to convert austenite into martensite before tempering; 2.25Cr-1Mo finishes transformation hotter (~250°C+) permitting immediate bakeout.' },
        },
        quiz: {
          id: 'pwht-p91-q1',
          question: { ar: 'ما الخطوة الإلزامية الفريدة قبل بدء دورة PWHT مباشرة في لحامات سبائك Grade 91 (P-No. 15E)؟', en: 'Which unique cooling step is mandatory immediately prior to starting PWHT on Grade 91 (P-No. 15E) welds?' },
          options: [
            { ar: 'السماح بتبريد الوصلة تحت ~95°C (تحت نقطة Mf) لضمان اكتمال تحول الأوستينيت لمارتنسيت قبل النقع', en: 'Controlled cooling below ~95°C (below Mf) to complete martensite transformation before tempering' },
            { ar: 'رش الوصلة بالماء المثلج فور إطفاء القوس عند 400°C', en: 'Water quenching immediately from 400°C' },
            { ar: 'التسخين السريع إلى 1050°C فوق سطح الأنبوب', en: 'Flash heating to 1050°C' },
          ],
          answer: 0,
          explanation: { ar: 'بدون التبريد تحت Mf (~95°C) يبقى أوستينيت محبوساً يتحول عند التبريد النهائي إلى مارتنسيت غير مطبع بالغ الهشاشة.', en: 'Without cooling below Mf (~95°C), retained austenite transforms upon final cooldown into brittle untempered martensite.' },
        },
        sources: ['adv-src-hydrogen'],
        curriculum: { disciplineId: 'pwht_metallurgy', levelId: 'level1', moduleId: 'mod_pwht_1' },
        textbook: { bookId: 'book-materials', pageNumber: 6 },
      },
      {
        id: 'pwht-hardness-pmi',
        title: { ar: 'فحص الصلادة الميداني (NACE) ومطابقة السبائك PMI', en: 'Field Hardness Testing (NACE MR0175) & Alloy PMI' },
        minutes: 20,
        summary: {
          ar: 'التحقق من فعالية PWHT عبر اختبارات الصلادة (≤ 22 HRC) ومنع خلط السبائك في المصافي بـ XRF و OES.',
          en: 'Validating PWHT efficacy via portable UCI/Leeb hardness (≤ 22 HRC sour limit) and preventing alloy mix-ups with XRF/OES PMI.',
        },
        objectives: [
          { ar: 'تطبيق حدود NACE MR0175 القصوى (≤ 22 HRC / 248 HV / ~237 HB) لخدمة الغاز الحامضي H2S', en: 'Apply NACE MR0175 / ISO 15156 sour-service hardness thresholds (≤ 22 HRC / 248 HV)' },
          { ar: 'معرفة الفرق بين XRF (السريع غير القادر على قراءة الكربون) و OES (القادر على قياس نسبة الكربون %C)', en: 'Distinguish portable XRF (cannot measure light carbon) from OES spark spectroscopy (%C verification)' },
        ],
        sections: [
          {
            heading: { ar: 'تحضير السطح والحدود الحاكمة للصلادة وPMI', en: 'Surface Preparation, Sour Hardness & PMI Limits' },
            body: {
              ar: 'لا يكتمل قبول PWHT بمخطط الورق وحده، بل بفحص الصلادة في 3 مناطق: معدن الأساس، اللحام، وHAZ، بعد تجليخ السطح لنعومة #240–400 وإزالة أي قشرة مؤكسدة منزوعة الكربون. وفي خدمة الغاز الحامضي (Sour Service)، أي قراءة تتخطى 22 HRC / 248 HV تشير إلى صلادة عالية قد تنهار بتشقق الإجهاد الكبريتيדי SSC. كما يؤكد فحص PMI عدم تركيب كوع كربوني محل كوع P11 أو P22.',
              en: 'Paper thermal charts alone never confirm heat treatment; hardness must be verified across weld metal, HAZ, and base metal on finely ground (#240–400 grit) scale-free surfaces. Exceeding 22 HRC (248 HV) in sour H₂S service risks Sulfide Stress Cracking. Portable XRF/OES PMI per API 578 guarantees alloy identity (Cr, Mo, Ni) before commissioning.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'طلب العميل فحص PMI للتمييز بين فولاذ لا يصدأ 304 و 304L (فرق الكربون ≤ 0.03%). أي جهاز تختار؟', en: 'A client requires PMI to separate 304 from low-carbon 304L stainless steel (%C ≤ 0.03%). Which analyzer must be selected?' },
          solution: { ar: 'مطياف الانبعاث البصري بالشرارة (Spark OES PMI)؛ لأن أجهزة الأشعة السينية الفلورية المحمولة XRF لا تستطيع قياس العناصر الخفيفة جداً مثل الكربون (%C).', en: 'Optical Emission Spectrometry (Spark OES); handheld XRF analyzers cannot accurately quantify ultra-light elements such as Carbon (%C).' },
        },
        exercise: {
          prompt: { ar: 'بعد دورة PWHT لوصلة P-No. 4 (1.25Cr-0.5Mo) في خط غاز حامضي، أعطت منطقة HAZ قراءة 275 HV. هل الوصلة مقبولة وفق NACE MR0175؟', en: 'After PWHT on a 1.25Cr-0.5Mo sour gas weld, HAZ hardness measures 275 HV. Does it satisfy NACE MR0175?' },
          hint: { ar: 'تذكر الحد الأقصى العالمي في NACE لـ HRC/HV.', en: 'Check the NACE MR0175 max limit (22 HRC / 248 HV).' },
          answer: { ar: 'مرفوض (275 HV يتجاوز حد 248 HV / 22 HRC). يجب إعادة المعالجة الحرارية (Re-PWHT) أو تقييم الوصلة هندسياً وفق الإجراء.', en: 'REJECTED (275 HV exceeds the 248 HV / 22 HRC limit). Re-tempering PWHT or engineering cut-out is required.' },
        },
        quiz: {
          id: 'pwht-hard-q1',
          question: { ar: 'ما الحد الأقصى التقليدي للصلادة المعتمدة لصلب الكربون وسبائكه في خدمة الغاز الحامضي H2S وفق NACE MR0175؟', en: 'What is the classical maximum allowable weld/HAZ hardness for carbon steel in sour H2S service per NACE MR0175?' },
          options: [
            { ar: '22 HRC (ما يعادل نحو 248 HV / 237 HB)', en: '22 HRC (~248 HV / 237 HB)' },
            { ar: '45 HRC (~450 HV)', en: '45 HRC (~450 HV)' },
            { ar: '60 HRC (~700 HV)', en: '60 HRC (~700 HV)' },
          ],
          answer: 0,
          explanation: { ar: 'الصلادة فوق 22 HRC تجعل الفولاذ عرضة للتشقق الهيدروجيني الإجهادي الكبريتيدي SSC في بيئات H2S الرطبة.', en: 'Hardness above 22 HRC creates acute susceptibility to Sulfide Stress Cracking (SSC) in wet sour environments.' },
        },
        sources: ['adv-src-hydrogen'],
        curriculum: { disciplineId: 'pwht_metallurgy', levelId: 'level1', moduleId: 'mod_pwht_2' },
        textbook: { bookId: 'book-materials', pageNumber: 7 },
      },
    ],
  },

  // =========================================================================
  // 5. API 510 / 570 / 653, DAMAGE MECHANISMS & RBI / FFS
  // =========================================================================
  {
    id: 'insco-api-integrity',
    code: 'API / RBI',
    disciplineId: 'api_inspection',
    level: 'level2',
    accent: '#10b981',
    title: {
      ar: 'تفتيش API 510/570/653 وآليات التلف API 571 وتقييم المخاطر RBI و FFS',
      en: 'API 510/570/653 Integrity, API 571 Mechanisms, RBI & FFS',
    },
    subtitle: {
      ar: 'السماكة الدنيا t_min، العمر المتبقي، CUI و HTHA، فحص قيعان الخزانات، وAPI 580/579',
      en: 'Minimum Wall t_min, Remaining Life, CUI & HTHA, Tank MFL/Vacuum Box, and API 580/579',
    },
    description: {
      ar: 'مقرر مهندسي التفتيش أثناء الخدمة وسلامة الأصول: من حساب سماكات الأوعية والأنابيب ومواعيد التفتيش القادمة حتى تقييم آليات التآكل الخطرة وإدارة المخاطر PoF×CoF والصلاحية للخدمة FFS.',
      en: 'In-service static equipment & asset integrity engineering: calculating minimum required wall thickness and remaining life, diagnosing API 571 damage mechanisms (CUI, SCC, HTHA), API 653 tank bottoms, and API 580/579 risk & fitness.',
    },
    prerequisites: {
      ar: 'إلمام بقياسات السماكة UT وأساسيات التآكل والضغط الداخلي.',
      en: 'Familiarity with UT thickness gauging, corrosion concepts, and pressure design basics.',
    },
    limits: {
      ar: 'أمثلة حسابية تعليمية؛ حسابات قرارات التشغيل والترخيص الرسمي تظل من اختصاص مهندس الفحص المعتمد API ووفق أحدث Publications Effectivity Sheet.',
      en: 'Educational engineering models; real fitness-for-service and re-rating decisions must follow certified API inspector review and contract code editions.',
    },
    standards: ['API 510', 'API 570', 'API 653', 'API 571', 'API 580', 'API 579-1'],
    sourceLanding: 'https://www.api.org/products-and-services/individual-certification-programs/certifications/api570',
    outcomes: [
      { ar: 'حساب السماكة الدنيا المطلوبة (t_min) ومعدلات التآكل القصير والطويل المدى (ST / LT) وتحديد نصف العمر المتبقي', en: 'Calculate t_min, short-term vs long-term corrosion rates, remaining life, and next due interval' },
      { ar: 'تحديد نقاط مراقبة التآكل CMLs والمناطق عالية الخطورة (Deadlegs ونقاط الحقن)', en: 'Establish Condition Monitoring Locations (CMLs) prioritizing injection points and deadlegs' },
      { ar: 'التشخيص المبكر لآليات API 571 مثل التآكل تحت العزل CUI، التشقق الكلوريدي Cl-SCC، والهجوم الهيدروجيني HTHA', en: 'Screen API 571 damage mechanisms including CUI, Chloride-SCC, and HTHA' },
      { ar: 'بناء مصفوفة مخاطر RBI (PoF × CoF) وتحديد مستوى تقييم الصلاحية للخدمة API 579 (Levels 1/2/3)', en: 'Construct API 580 PoF×CoF risk rankings and select API 579-1 Level 1/2/3 FFS assessments' },
    ],
    lessons: [
      {
        id: 'api-tmin-life',
        title: { ar: 'حساب t_min والعمر المتبقي ومواعيد التفتيش (API 510/570)', en: 't_min, Corrosion Rate & Remaining Life (API 510/570)' },
        minutes: 25,
        summary: {
          ar: 'تطبيق معادلة جهد الأسطوانة ومعادلة العمر المتبقي RL = (t_actual - t_min) / CR وقاعدة نصف العمر.',
          en: 'Computing pressure minimum thickness, short/long-term corrosion rates, and statutory half-life inspection intervals.',
        },
        objectives: [
          { ar: 'حساب السماكة الدنيا للأوعية الأسطوانية t_min = PR / (SE - 0.6P)', en: 'Solve cylindrical shell t_min = PR / (SE - 0.6P) under internal pressure' },
          { ar: 'اختيار القيمة الأكبر بين معدل التآكل طويل المدى LT وقصير المدى ST لتحديد العمر المتبقي الآمن', en: 'Use the governing (higher) of ST and LT corrosion rates to schedule half-life intervals' },
        ],
        sections: [
          {
            heading: { ar: 'موازنة المراقبة الدورية عند نقاط CMLs', en: 'Governing Corrosion Rate & Half-Life Rule' },
            body: {
              ar: 'يحسب المفتش معدل التآكل طويل المدى (من البداية إلى اليوم) وقصير المدى (من القراءة السابقة إلى اليوم) ويعتمد القيمة الأكبر (الأكثر تحفظاً) لحساب العمر المتبقي: RL = (t_actual - t_min) / CR. ووفق API 510/570 لا يتجاوز موعد التفتيش الداخلي أو السماكة القادم نصف العمر المتبقي (0.5 × RL) أو الحد الأقصى المقرر بالكود (مثل 5 أو 10 سنوات) أيهما أقل.',
              en: 'Inspectors compare Long-Term and Short-Term corrosion rates across Condition Monitoring Locations (CMLs) and adopt the larger (conservative) rate to determine Remaining Life: RL = (t_actual - t_min) / CR. The next ultrasonic thickness inspection cannot exceed half the remaining life (0.5 × RL) or the code maximum cap (e.g., 5 or 10 years), whichever is shorter.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'أنبوب قيست سماكته الحالية 9.4 مم (وسماكته قبل سنتين كانت 10.0 مم). إذا كانت السماكة الدنيا التصميمية t_min = 6.4 مم، فما العمر المتبقي وأقصى فترة للفحص القادم؟', en: 'A pipe CML measures 9.4 mm today (down from 10.0 mm 2 years ago). With t_min = 6.4 mm, compute remaining life and maximum half-life interval.' },
          solution: { ar: 'معدل التآكل CR = (10.0 - 9.4) / 2 = 0.30 مم/سنة. العمر المتبقي RL = (9.4 - 6.4) / 0.30 = 10 سنوات. نصف العمر المتبقي = 5 سنوات للفحص القادم.', en: 'CR = (10.0 - 9.4) / 2 = 0.30 mm/yr. Remaining Life RL = (9.4 - 6.4) / 0.30 = 10.0 yrs. Half-life next inspection due in 5.0 years.' },
        },
        exercise: {
          prompt: { ar: 'إذا جاءت قراءة UT الجديدة أكبر من القراءة السابقة بـ 0.15 مم (مما يعطي CR سالباً)، فهل يعني ذلك أن المعدن نما وعمره لا نهائي؟', en: 'If a new CML thickness reading is 0.15 mm thicker than the prior year (yielding negative CR), does the pipe have infinite life?' },
          hint: { ar: 'راجع دقة جهاز القياس وتحديد نفس موضع المجس بالضبط وحالة الطلاء.', en: 'Consider UT probe coupling, paint thickness offset, and exact CML alignment.' },
          answer: { ar: 'لا؛ الزيادة الظاهرية ناتجة غالباً عن عدم تطابق موضع المجس تماماً أو اختلاف السماكة الاسمية للدهان أو تغير معايرة السرعة؛ يجب فحص التباين واعتماد معدل التآكل طويل المدى.', en: 'No—apparent thickening stems from probe relocation variance, coating thickness interference, or velocity drift. Audit measurement repeatability and use LT/design rate.' },
        },
        quiz: {
          id: 'api-tmin-q1',
          question: { ar: 'إذا كان العمر المتبقي المحسوب لوعاء ضغط هو 6 سنوات، فما أقصى فترة مسموح بها قبل التفتيش القادم وفق قاعدة نصف العمر في API 510؟', en: 'If a pressure vessel’s calculated Remaining Life is 6 years, what is the maximum next inspection interval under API 510 half-life rules?' },
          options: [
            { ar: '3 سنوات (نصف العمر المتبقي)', en: '3 years (one-half remaining life)' },
            { ar: '10 سنوات كحد أدنى', en: '10 years minimum' },
            { ar: '12 سنة', en: '12 years' },
          ],
          answer: 0,
          explanation: { ar: 'يلزم API 510 بأن لا تتخطى فترة الفحص القادم نصف العمر المتبقي (3 سنوات) أو 10 سنوات أيهما أقل.', en: 'API 510 caps inspection intervals at the lesser of 10 years or half remaining life (3 years here).' },
        },
        sources: ['adv-src-api'],
        curriculum: { disciplineId: 'api_inspection', levelId: 'level1', moduleId: 'mod_api_1' },
        textbook: { bookId: 'book-api-integrity', pageNumber: 1 },
      },
      {
        id: 'api-damage-571',
        title: { ar: 'آليات تلف المصافي API 571: CUI و Cl-SCC و HTHA', en: 'API 571 Refinery Damage Mechanisms: CUI, SCC & HTHA' },
        minutes: 25,
        summary: {
          ar: 'الربط بين درجة الحرارة ونوع السبيكة والمادة المتآكلة لاختيار وسيلة الفحص المناسبة.',
          en: 'Matching operating temperatures and alloy metallurgy to CUI, chloride stress corrosion cracking, and HTHA screening.',
        },
        objectives: [
          { ar: 'تحديد النافذة الحرارية الأخطر للتآكل تحت العزل CUI في الصلب الكربوني (-12°C إلى 175°C)', en: 'Identify the peak CUI susceptibility window for carbon steel (-12°C to 175°C)' },
          { ar: 'اختيار تقنية NDT المناسبة لتشقق Cl-SCC الأوستنيتي وهجوم الهيدروجين عالي الحرارة HTHA', en: 'Specify proper NDE (PT/ET vs TFM/AUBT) for Cl-SCC and HTHA micro-fissuring' },
        ],
        sections: [
          {
            heading: { ar: 'تآكل تحت العزل (CUI) مقابل الهجوم الهيدروجيني HTHA', en: 'CUI Thermal Windows vs HTHA Nelson Curves' },
            body: {
              ar: 'يحدث CUI عندما يتسرب ماء المطر أو البخار داخل الصوف العازل ويتجمع على السطح المعدني في المدى -12°C إلى 175°C (خصوصاً 60–120°C حيث لا يتبخر الماء بسرعة)، ويُكشف بالمسح الإشعاعي للظل (Profile RT) أو التيارات الدوامية النبضية PEC أو إزالة العزل. أما HTHA فيتطلب حرارة فوق ~205°C وضغطاً جزئياً عالياً للهيدروجين (مخططات نيلسون API 941)، حيث ينفذ الهيدروجين ويتفاعل مع الكربون مكوناً غاز الميثان الممزق للحدود الحبيبية، ويفحص بتقنيات TFM/PAUT/TOFD عالية التردد.',
              en: 'Corrosion Under Insulation (CUI) attacks carbon steel aggressively between 10°C and 175°C when moisture penetrates jacketing—screened via PEC, tangent RT, or LRUT. Conversely, High-Temperature Hydrogen Attack (HTHA) strikes above ~205°C inside Nelson-curve regimes as atomic hydrogen reacts with carbides into internal methane voids, demanding high-frequency TFM/AUBT/TOFD.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'خط أنابيب ستانلس ستيل 316L معزول يعمل في منطقة ساحلية عند 85°C. ما أخطر آلية تلف محتملة وما طريقة الفحص الأنسب بعد نزع العزل؟', en: 'An insulated 316L stainless line operates near marine air at 85°C. What is the dominant API 571 hazard and preferred surface NDE?' },
          solution: { ar: 'تشقق التآكل الإجهادي الكلوريدي الخارجي (External Cl-SCC)؛ يُفحص بنزع العزل عند مواضع الخطر ثم تطبيق فحص السائل النافذ PT منخفض الهالوجينات أو التيارات الدوامية ET.', en: 'External Chloride Stress Corrosion Cracking (Cl-SCC). Inspect via insulation stripping at moisture traps followed by halogen-controlled PT or multi-frequency ET.' },
        },
        exercise: {
          prompt: { ar: 'لماذا لا ينصح بفحص خط ستانلس ستيل 304/316 للكشف عن Cl-SCC باستخدام الجسيمات المغناطيسية MT؟', en: 'Why cannot Magnetic Particle Testing (MT) detect Cl-SCC on 304/316 austenitic stainless steel?' },
          hint: { ar: 'تذكّر الخواص المغناطيسية للبنية البلورية الأوستنيتية.', en: 'Recall the magnetic permeability of austenitic FCC steel.' },
          answer: { ar: 'لأن الفولاذ الأوستنيتي 304/316 غير حديدي المغناطيسية (Non-ferromagnetic)، وبالتالي لا يتولد فيه تسرب فيض يجذب الجسيمات المغناطيسية؛ البديل هو PT أو ET.', en: 'Austenitic 304/316 stainless steel is non-ferromagnetic and cannot sustain flux leakage; PT or ET must be used instead.' },
        },
        quiz: {
          id: 'api-571-q1',
          question: { ar: 'في أي نطاق حراري يبلغ التآكل تحت العزل (CUI) في الفولاذ الكربوني أعلى معدلاته طبقاً لـ API 571؟', en: 'Within what operating temperature range is Corrosion Under Insulation (CUI) of carbon steel most severe per API 571?' },
          options: [
            { ar: 'من -12°C حتى 175°C (خاصة في نطاق التكثف والغليان ~50–120°C)', en: '-12°C to 175°C (peaking around ~50–120°C where trapped moisture stays liquid)' },
            { ar: 'فوق 450°C فقط', en: 'Strictly above 450°C' },
            { ar: 'أقل من -60°C فقط', en: 'Strictly below -60°C' },
          ],
          answer: 0,
          explanation: { ar: 'تحت 175°C تتوافر الرطوبة السائلة داخل العزل مع بقاء الحرارة محفزة للتآكل دون تبخير فوري.', en: 'Below 175°C moisture stays liquid against warm steel, accelerating corrosion before flashing off.' },
        },
        sources: ['adv-src-api'],
        curriculum: { disciplineId: 'api_inspection', levelId: 'level1', moduleId: 'mod_api_2' },
        textbook: { bookId: 'book-api-integrity', pageNumber: 3 },
      },
      {
        id: 'api-tank-653',
        title: { ar: 'فحص الخزانات الأرضية وفق API 653: MFL وصندوق التفريغ', en: 'API 653 Storage Tank Inspection: MFL & Vacuum Box' },
        minutes: 20,
        summary: {
          ar: 'كشف تآكل الجانب السفلي لقاع الخزان بتسرب الفيض المغناطيسي MFL واختبار اللحامات بصندوق التفريغ.',
          en: 'Detecting soil-side tank floor pitting via Magnetic Flux Leakage (MFL) and testing lap welds by Vacuum Box.',
        },
        objectives: [
          { ar: 'تمييز دور جهاز MFL (المسح الكمي السريع) عن جهاز UT بالصدمة الحرجة (التحقق الفردي للعمق)', en: 'Separate MFL rapid soil-side floor mapping from follow-up UT A-Scan depth proving' },
          { ar: 'تطبيق ضوابط اختبار صندوق التفريغ Vacuum Box بالضغط السالب (3–5 psi أو أعلى حسب الكود) ومحلول الرغوة', en: 'Apply API 653 Vacuum Box differential pressure and soap-solution dwell checks on floor lap welds' },
        ],
        sections: [
          {
            heading: { ar: 'فحص قاع الخزانات من السطحين', en: 'Combined Top-Side & Soil-Side Floor Integrity' },
            body: {
              ar: 'يتعرض قاع خزانات التخزين الكبيرة لخطرين: التآكل الخفي من جهة التربة (Soil-side Pitting) ويُكتشف بمسح عربة MFL المغناطيسية التي تحدد التنقر العميق لتتبع بـ UT A-scan؛ وتسربات لحامات التراكب وتُختبر بالضغط السالب عبر صندوق التفريغ مع ربط حزام الإضاءة ورغوة الصابون.',
              en: 'Large above-ground tank floors face hidden soil-side pitting screened across entire plates using Magnetic Flux Leakage (MFL) sleds (with UT A-scan depth proving at flagged pits), plus lap-seam pinhole leaks verified via Vacuum Box suction (typically ≥ 3–5 psig partial vacuum) and soap-bubble dwell.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'أثناء مسح قاع خزان سماكته الاسمية 6.35 مم بـ MFL ظهرت إشارة تآكل عند 55% فقد من السماكة. ما الخطوة الهندسية الفورية؟', en: 'An MFL floor scan flags a 55% wall-loss pit on a 6.35 mm nominal tank plate. What must the inspector do before repair disposition?' },
          solution: { ar: 'إزالة الصدأ السطحي وفحص البقعة بمسبار UT مزدوج العنصر (Dual-Element UT) لتحديد أقل سماكة متبقية حقيقية (MRT) وتحديد إن كانت تحت حد API 653 للإصلاح أو الطلاء بالصفائح.', en: 'Grind/clean the top surface and measure exact Minimum Remaining Thickness (MRT) with a dual-element UT probe to evaluate against API 653 floor repair thresholds.' },
        },
        exercise: {
          prompt: { ar: 'ماذا يحدث إذا كان فاحص صندوق التفريغ يستخدم ماءً مثلجاً أو يفحص لحاماً جافاً تماماً بدون محلول رغوة؟', en: 'Why is a specialized bubble-forming surfactant solution mandatory during Vacuum Box floor testing?' },
          hint: { ar: 'الفقاعات لا تتشكل من دون خفض التوتر السطحي.', en: 'Stable bubbles require reduced surface tension over micro-leaks.' },
          answer: { ar: 'لن تظهر فقاعات واضحة عند الثقوب الدقيقة وقد ينفلت التسرب دون رصد؛ يجب تغطية اللحام برغوة معتمدة والتأكد من نظافة الإطار العازل للصندوق.', en: 'Micro-leaks will escape silently without forming persistent bubbles; proper foaming surfactant and intact gasket seals are mandatory.' },
        },
        quiz: {
          id: 'api-653-q1',
          question: { ar: 'ما التقنية الأساسية المستخدمة لمسح كامل ألواح قاع الخزان سريعاً بحثاً عن تآكل الجانب السفلي الملامس للتربة (Soil-Side Pitting)؟', en: 'Which primary technique rapidly screens full storage tank floor plates for hidden soil-side pitting corrosion?' },
          options: [
            { ar: 'ماسح تسرب الفيض المغناطيسي (Magnetic Flux Leakage - MFL) متبوعاً بالتحقق بـ UT', en: 'Magnetic Flux Leakage (MFL) floor scanning followed by UT depth proving' },
            { ar: 'فحص الجسيمات المغناطيسية الجافة من الأعلى فقط', en: 'Dry powder MT from the top surface only' },
            { ar: 'التصوير الإشعاعي العمودي عبر الخرسانة والتربة', en: 'Vertical radiography through concrete and soil' },
          ],
          answer: 0,
          explanation: { ar: 'تخترق دوائر المغنطة القوية في عربات MFL سمك اللوح (6–12 مم) لتلتقط انبعاج الفيض الناتج عن الحفر السفلية دون إزالة اللوح.', en: 'High-flux MFL carts saturate 6–12 mm steel plates to detect far-side pitting flux leakage rapidly across 100% floor plates.' },
        },
        sources: ['adv-src-api'],
        curriculum: { disciplineId: 'api_inspection', levelId: 'level1', moduleId: 'mod_api_2' },
        textbook: { bookId: 'book-api-integrity', pageNumber: 4 },
      },
      {
        id: 'api-rbi-ffs',
        title: { ar: 'التفتيش المبني على المخاطر API 580 وتقييم الصلاحية API 579 FFS', en: 'Risk-Based Inspection (API 580) & Fitness-for-Service (API 579)' },
        minutes: 25,
        summary: {
          ar: 'معادلة الخطر PoF × CoF لتوجيه الفحوص، ومستويات تقييم العيوب أثناء الخدمة (Levels 1, 2, 3 FFS).',
          en: 'Driving inspection priorities via Risk = PoF × CoF matrices and evaluating known damage per API 579-1 FFS levels.',
        },
        objectives: [
          { ar: 'التفريق بين احتمالية الفشل PoF وعواقب الفشل CoF (البيئة، السلامة، الإنتاج)', en: 'Decompose Risk = Probability of Failure (PoF) × Consequence of Failure (CoF)' },
          { ar: 'تحديد متى يُلجأ إلى API 579 المستوى 1 (المحافظ) مقابل المستوى 2 أو 3 (العناصر المحدودة FEA)', en: 'Choose between API 579-1 Level 1 screening, Level 2 analytical, and Level 3 FEA evaluations' },
        ],
        sections: [
          {
            heading: { ar: 'توظيف الفحص الذكي لتقليص عدم اليقين', en: 'Inspection Effectiveness & Risk Mitigation' },
            body: {
              ar: 'الفحص لا يمنع التآكل بذاته ولا يغير عواقب التسرب (CoF)، لكنه يقلل عدم اليقين حول حالة المعدة ويكشف التلف مبكراً مما يخفض احتمالية الفشل (PoF). وعند رصد منطقة تآكل محلي دون t_min أو شرخ مستقر، يسمح معيار API 579-1 / ASME FFS-1 بإجراء تقييم هندسي من 3 مستويات متدرجة لإثبات صلاحية استمرار التشغيل بأمان حتى التوقف المخطط.',
              en: 'Inspection does not stop corrosion or shrink CoF, but high-effectiveness NDE lowers uncertainty around damage severity—cutting PoF dramatically. When localized metal loss breaches nominal t_min or planar flaws appear, API 579-1 / ASME FFS-1 provides three progressive assessment levels to verify safe continued run-to-turnaround or assign repair limits.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'مضختان متماثلتان تماماً في معدل التآكل (PoF متوسطة)؛ الأولى تضخ ماء تبريد (CoF منخفضة) والثانية تضخ H2S مسالاً قرب منطقة سكنية (CoF حرجة). أيهما له أولوية فحص عليا؟', en: 'Two lines share identical moderate corrosion PoF: Line A carries cooling water (Low CoF) and Line B carries sour H2S near control rooms (Critical CoF). Which holds top RBI rank?' },
          solution: { ar: 'الخط B؛ لأن الخطر = PoF × CoF. ارتفاع العواقب الصحية والبيئية يضع الخط B في المربع الأحمر بأقصى أولوية وتقنية فحص عالية الفعالية.', en: 'Line B—because Risk = PoF × CoF. Critical safety/environmental consequences escalate Line B into the High-Risk quadrant requiring immediate high-POD NDE.' },
        },
        exercise: {
          prompt: { ar: 'أي مستوى من مستويات API 579 يُستخدم لإجراء مسح سريع محافظ من قِبل المفتش الميداني عند الموقع، وأي مستوى يستخدم تحليل العناصر المحدودة FEA؟', en: 'Which API 579 assessment level uses conservative inspector hand/chart screening, and which requires nonlinear Finite Element Analysis (FEA)?' },
          hint: { ar: 'المستويات مرتبة تصاعدياً في التعقيد الهندسي من 1 إلى 3.', en: 'Complexity rises from Level 1 to Level 3.' },
          answer: { ar: 'المستوى 1 (Level 1) يستخدم معادلات ومنحنيات محافظة بسيطة للتقييم المبدئي، بينما يستخدم المستوى 3 (Level 3) نماذج العناصر المحدودة FEA وميكانيكا الكسر المتقدمة.', en: 'Level 1 supplies conservative screening charts/equations suitable for field evaluation; Level 3 applies detailed numerical Finite Element Analysis (FEA).' },
        },
        quiz: {
          id: 'api-rbi-q1',
          question: { ar: 'كيف يؤثر إجراء فحص NDT عالي الفعالية على معادلة المخاطر (Risk = PoF × CoF) في برنامج API 580 RBI؟', en: 'How does executing high-effectiveness NDE affect the API 580 Risk equation (Risk = PoF × CoF)?' },
          options: [
            { ar: 'يخفض عدم اليقين وبالتالي يضبط أو يخفض احتمالية الفشل المفاجئ (PoF)، دون تغيير عواقب التسرب CoF', en: 'It reduces knowledge uncertainty to control Probability of Failure (PoF), while CoF remains unchanged' },
            { ar: 'يقلل العواقب البيئية ودرجة سمية الغاز CoF', en: 'It lowers fluid toxicity and Consequence of Failure (CoF)' },
            { ar: 'يزيل التآكل فيزيائياً فور مرور المجس', en: 'It physically removes corrosion metal loss on contact' },
          ],
          answer: 0,
          explanation: { ar: 'التفتيش الدقيق يكشف التلف قبل الفشل فيقلص احتمالية الانهيار PoF، أما خفض CoF فيتطلب تغييرات عملية مثل العزل أو خفض الحجم أو السائل.', en: 'Effective inspection manages PoF by reducing damage-state uncertainty; mitigating CoF requires process/containment engineering controls.' },
        },
        sources: ['adv-src-rbi'],
        curriculum: { disciplineId: 'asset_integrity_rope', levelId: 'level1', moduleId: 'mod_integrity_1' },
        textbook: { bookId: 'book-api-integrity', pageNumber: 5 },
      },
    ],
  },

  // =========================================================================
  // 6. COATING & CORROSION INSPECTION (NACE / AMPP / SSPC-PA 2)
  // =========================================================================
  {
    id: 'insco-coating-corrosion',
    code: 'COAT / AMPP',
    disciplineId: 'coating_corrosion',
    level: 'level1',
    accent: '#eab308',
    title: {
      ar: 'هندسة الطلاءات الواقية والتآكل: نقطة الندى، السفع ISO 8501، وSSPC-PA 2',
      en: 'Protective Coatings & Corrosion: Dew Point, ISO 8501-1 & SSPC-PA 2',
    },
    subtitle: {
      ar: 'مقاييس السيكرومتري، اختبار الأملاح الذائبة، السماكة الجافة DFT، وفحص المسامية Holiday Test',
      en: 'Psychrometrics, Soluble Salts, Anchor Profile, SSPC-PA 2 DFT Rules & NACE SP0188 Holiday Testing',
    },
    description: {
      ar: 'دليل مفتش الطلاءات والحماية الكاثودية والتآكل من إعداد السطح وتجاوز نقطة الندى وصولاً إلى اختبار الالتصاق وفحص الثقوب الدقيقة في خزانات ومواسير البترول والمنشآت البحرية.',
      en: 'Complete coating inspector curriculum covering electrochemical corrosion, dew-point environmental clearance, ISO 8501-1 blast grades, replica-tape profile, SSPC-PA 2 DFT statistics, and NACE SP0188 pinhole detection.',
    },
    prerequisites: {
      ar: 'مفاهيم أساسية في القياس، الرطوبة، وحماية الأسطح المعدنية.',
      en: 'Basic measurement, environmental humidity, and surface metallurgy principles.',
    },
    limits: {
      ar: 'مقرر تدريبي تفاعلي؛ التأهيل المعتمد يتبع برامج AMPP CIP (NACE/SSPC سابقاً) والخبرة الميدانية الموثقة.',
      en: 'Interactive educational syllabus; professional certification requires accredited AMPP CIP examination and logged field hours.',
    },
    standards: ['ISO 8501-1', 'ASTM D4417', 'SSPC-PA 2', 'NACE SP0188', 'ISO 8502-6'],
    sourceLanding: 'https://www.ampp.org/education/education-resources/courses-by-program/coating-inspector-program/cip-1',
    outcomes: [
      { ar: 'حسم السماح أو إيقاف السفع والدهان بتطبيق قاعدة +3°C فوق نقطة الندى والرطوبة النسبية < 85%', en: 'Enforce ambient stop/go rules: substrate ≥ 3°C above dew point and RH below product limit' },
      { ar: 'التفريق بين درجات النظافة ISO 8501-1 (Sa 2, Sa 2½, Sa 3) وقياس البروفيل بشريط Testex', en: 'Verify ISO 8501-1 blast grades (Sa 2, Sa 2½, Sa 3) and measure anchor profile with Testex tape' },
      { ar: 'حساب السماكة الرطبة المطلوبة من نسبة المواد الصلبة وتطبيق قاعدة 80/100/120 في SSPC-PA 2', en: 'Calculate WFT targets from Volume Solids and enforce SSPC-PA 2 Level 1–5 DFT rules' },
      { ar: 'ضبط جهد اختبار الثقوب الكهربائية (Wet Sponge vs High Voltage Spark) وفق NACE SP0188 دون حرق الطلاء', en: 'Select safe NACE SP0188 Wet Sponge and High-Voltage Holiday detector settings' },
    ],
    lessons: [
      {
        id: 'coat-electrochem',
        title: { ar: 'خلايا التآكل الكهروكيميائي وآليات التنقر الموضعي', en: 'Electrochemical Corrosion Cells & Pitting Attack' },
        minutes: 20,
        summary: {
          ar: 'عناصر الخلية الجلفانية الأربعة، سلسلة الجهد الجلفاني، ولماذا يهدد التنقر الموضعي الخطوط أكثر من التآكل العام.',
          en: 'The four corrosion cell elements, galvanic coupling risks, and why localized pitting punctures lines rapidly.',
        },
        objectives: [
          { ar: 'تحديد العناصر الأربعة اللازمة لحدوث التآكل (أنود، كاثود، مسار معدني، إلكتروليت)', en: 'Identify the four mandatory components of every corrosion cell (Anode, Cathode, Metallic Path, Electrolyte)' },
          { ar: 'فهم خطورة اقتران أنود صغير بمساحة كاثودية ضخمة (Small Anode / Large Cathode Effect)', en: 'Prevent catastrophic galvanic attack from small-anode / large-cathode area ratios' },
        ],
        sections: [
          {
            heading: { ar: 'كسر الخلية الجلفانية بالدهانات والحماية', en: 'Breaking the Corrosion Cell via Barrier Coatings' },
            body: {
              ar: 'يتآكل المعدن عند الأنود فقط بينما يُحمى الكاثود. إذا طلي معدن كربوني بدهان ناقص أو به ثقب صغير ولامس ماءً مالحاً (إلكتروليت)، تتركز كثافة التيار التآكلي في مساحة الثقب الضئيلة فتخترق الجدار بسرعة فائقة تفوق التآكل المنتظم بعشرات المرات.',
              en: 'Corrosion occurs exclusively at the anode where iron oxidizes into solution. When a barrier coating has a small pinhole defect in saltwater service, the tiny exposed metal pit becomes an intense anode coupled to any bare flange/cathode—driving rapid through-wall perforation far faster than uniform rusting.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'ثُبتت مسامير فولاذ كربوني لربط صفائح ستانلس ستيل كبيرة مغمورة في مياه البحر. أي جزء سيتآكل بشدة؟', en: 'Carbon steel bolts fasten large stainless steel plates submerged in seawater. Which component corrodes violently?' },
          solution: { ar: 'المسامير الكربونية ستنهار بسرعة بالغة؛ لأنها الأنود الأنشط جهدياً وبمساحة صغيرة جداً متصلة بكاثود ضخم من الستانلس ستيل.', en: 'The carbon steel bolts fail rapidly because they act as a tiny anodic area electrically coupled to a massive stainless steel cathode.' },
        },
        exercise: {
          prompt: { ar: 'اذكر العنصرين اللذين يوقف إزالتهما التآكل الكهروكيميائي كلياً.', en: 'Name two elements of the corrosion cell whose removal stops electrochemical attack.' },
          hint: { ar: 'تذكر دور الدهان العازل ودور تجفيف الرطوبة.', en: 'Think about removing the conducting liquid or breaking the electrical circuit.' },
          answer: { ar: '1) إزالة الإلكتروليت (عبر الدهان العازل التام أو التجفيف)، 2) فصل المسار الإلكتروني (باستخدام عوازل الفلانشات Dielectrics بين المعادن المختلفة).', en: '1) Removing the electrolyte via intact barrier coating/dehumidification; 2) Interrupting the metallic path via flange isolation kits.' },
        },
        quiz: {
          id: 'coat-cell-q1',
          question: { ar: 'في أي منطقة من الخلية الكهروكيميائية يحدث ذوبان وفقدان المعدن الفعلي؟', en: 'At which electrode in an electrochemical corrosion cell does metal dissolution occur?' },
          options: [
            { ar: 'الأنود (Anode)', en: 'The Anode' },
            { ar: 'الكاثود (Cathode)', en: 'The Cathode' },
            { ar: 'العازل الخارجي الجاف', en: 'The dry dielectric gasket' },
          ],
          answer: 0,
          explanation: { ar: 'تتأكسد ذرات المعدن وتتحول إلى أيونات عند الأنود، بينما يُختزل الأكسجين أو الهيدروجين عند الكاثود المحمي.', en: 'Metal oxidation and thickness loss take place at the anode, whereas the cathode remains protected.' },
        },
        sources: ['adv-src-ampp'],
        curriculum: { disciplineId: 'coating_corrosion', levelId: 'level1', moduleId: 'mod_coat_1' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 1 },
      },
      {
        id: 'coat-dewpoint-blast',
        title: { ar: 'نقطة الندى وتحضير السطح ISO 8501-1 وخشونة Testex', en: 'Dew Point Control, ISO 8501-1 Blasting & Testex Profile' },
        minutes: 25,
        summary: {
          ar: 'قاعدة فارق +3°C عن نقطة الندى، درجات السفع Sa 2 / Sa 2½ / Sa 3، وقياس البروفيل والأملاح الذائبة.',
          en: 'Enforcing the +3°C (5°F) steel-to-dew-point margin, abrasive blast grades, Testex anchor profile, and Bresle salt limits.',
        },
        objectives: [
          { ar: 'قراءة مقياس السيكرومتري والتأكد من أن حرارة المعدن ≥ نقطة الندى + 3°C قبل السفع والطلاء', en: 'Verify steel surface temperature stays ≥ 3°C above dew point prior to blasting and coating' },
          { ar: 'التمييز بين Sa 2½ (سفع قريب من البياض Near-White) و Sa 3 (سفع المعدن الأبيض للغمر الكيميائي)', en: 'Distinguish ISO 8501-1 Sa 2½ (Near-White) from Sa 3 (White Metal for immersion linings)' },
        ],
        sections: [
          {
            heading: { ar: 'منع التكثف الخفي (Flash Rust) والأملاح غير المرئية', en: 'Preventing Invisible Condensation & Soluble Salts' },
            body: {
              ar: 'حتى لو بدت الصفيحة جافة للعين المجردة، يتكون فيلم رطوبة ميكروسكوبي (Flash Rust) يفسد الالتصاق إذا هبطت حرارتها قرب نقطة الندى. يشترط معيار ISO 8502 / AMPP إبقاء المعدن ≥ 3°C فوق نقطة الندى مع رطوبة نسبية < 85%. وبعد السفع لدرجة Sa 2½، يُقاس بروفيل الخشونة بشريط Testex (عادة 50–75 ميكرون) وتُفحص أملاح الكلوريد بطريقة Bresle Patch.',
              en: 'Microscopic condensation destroys coating adhesion long before visible droplets form. Standards require substrate temperature ≥ 3°C above dew point and RH < 85%. After achieving ISO 8501-1 Sa 2½ cleanliness, inspectors gauge anchor tooth height (typically 50–75 µm) using ASTM D4417 Testex replica tape and verify low soluble chlorides via Bresle patches.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'سجلت القياسات الميدانية: حرارة الهواء 26°C، نقطة الندى 21°C، وحرارة جدار الخزان 23°C. هل يُسمح بالبدء في الطلاء؟', en: 'Field psychrometer readings show Air Temp = 26°C, Dew Point = 21°C, Steel Temp = 23°C. May priming proceed?' },
          solution: { ar: 'مرفوض (STOP). الفارق = 23°C - 21°C = +2°C فقط، وهو أقل من الحد الإلزامي (+3°C)؛ يجب التسخين أو الانتظار حتى ترتفع حرارة المعدن إلى ≥ 24°C.', en: 'STOP WORK. The spread is only 23°C - 21°C = +2°C, failing the mandatory ≥ 3°C clearance above dew point.' },
        },
        exercise: {
          prompt: { ar: 'ما اسم الاختبار الميداني الذي يُلصق فيه كيس لاصق بالماء المقطر على السطح المسفوع لقياس ملوحة الكلوريدات قبل الدهان؟', en: 'What standardized field test uses an adhesive cell filled with deionized water to extract soluble salts from blasted steel?' },
          hint: { ar: 'يُعرف بنسبة إلى مخترعه ومعيار ISO 8502-6.', en: 'Named after its inventor under ISO 8502-6.' },
          answer: { ar: 'اختبار رقعة بريسلي (Bresle Patch Test) وفق ISO 8502-6، لقياس التوصيل الكهربائي أو تركيز أيونات الكلوريد بالملليجرام/م² لمنع التقرح الأسموزي (Osmotic Blistering).', en: 'The Bresle Patch Test (ISO 8502-6), quantifying mg/m² chloride/salt contamination to prevent osmotic blistering beneath linings.' },
        },
        quiz: {
          id: 'coat-dew-q1',
          question: { ar: 'ما الحد الأدنى القياسي لفارق درجة حرارة السطح المعدني فوق نقطة الندى للسماح بتطبيق أنظمة الدهان الصناعي؟', en: 'What is the universal minimum steel temperature margin above Dew Point required prior to industrial coating?' },
          options: [
            { ar: '3°C (5°F) على الأقل فوق نقطة الندى', en: 'At least 3°C (5°F) above Dew Point' },
            { ar: '0°C (مساوٍ تماماً لنقطة الندى)', en: '0°C (equal to Dew Point)' },
            { ar: 'أقل بـ 5°C من نقطة الندى', en: '5°C below Dew Point' },
          ],
          answer: 0,
          explanation: { ar: 'يضمن هامش الأمان 3°C فوق نقطة الندى عدم تكوّن طبقة تكثف مجهرية تعزل البرايمر عن الفولاذ.', en: 'Maintaining steel at least 3°C warmer than dew point prevents microscopic moisture condensation during curing.' },
        },
        sources: ['adv-src-ampp'],
        curriculum: { disciplineId: 'coating_corrosion', levelId: 'level1', moduleId: 'mod_coat_1' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 2 },
      },
      {
        id: 'coat-dft-sspc',
        title: { ar: 'السماكة الرطبة والجافة WFT/DFT وتطبيق قاعدة SSPC-PA 2', en: 'WFT/DFT Calculations & SSPC-PA 2 Thickness Auditing' },
        minutes: 25,
        summary: {
          ar: 'الربط الحسابي بين نسبة المواد الصلبة بالحجم (%VS) والتنر، ومعايرة مقياس الحث الجاف وقاعدة 80%.',
          en: 'Converting Volume Solids + thinner dilution to target WFT and verifying cured DFT statistically per SSPC-PA 2.',
        },
        objectives: [
          { ar: 'حساب السماكة الرطبة المطلوبة WFT = DFT_target ÷ (%VS بعد التخفيف)', en: 'Compute required Wet Film Thickness using adjusted Volume Solids after thinner addition' },
          { ar: 'تطبيق قاعدة SSPC-PA 2: كل نقطة قياس (Spot) تتكون من 3 قراءات مجهرية وبحد أدنى 80% من القيمة المحددة', en: 'Apply SSPC-PA 2: 3 gage readings per spot, 5 spots per 10 m², and the 80% minimum spot threshold' },
        ],
        sections: [
          {
            heading: { ar: 'حسابات المخفف والقبول الإحصائي للسماكة الجافة', en: 'Thinner Dilution & SSPC-PA 2 Acceptance' },
            body: {
              ar: 'عند إضافة مخفف (Thinner) بنسبة T%، تنخفض نسبة المواد الصلبة الفعالة إلى: VS_adj = VS_base / (1 + T/100)، وبالتالي يلزم رش فيلم رطب أسمك للوصول لنفس DFT. وبعد الجفاف، يأخذ المفتش 5 بقاع (Spots) لكل 10 م² (كل بقعة متوسط 3 قراءات مقياس): يُقبل متوسط كل بقعة إذا لم يقل عن 80% من السماكة التصميمية ولم يتعدَ 120% عادة (أو وفق المستوى المحدد)، على أن يحقق متوسط الـ 5 بقاع الكلي 100% فأكثر.',
              en: 'Adding T% thinner dilutes effective Volume Solids to VS_adj = VS_base / (1 + T/100), requiring thicker wet passes. After curing, SSPC-PA 2 requires 5 spot averages (3 gage readings each) per 10 m²: the area mean must meet 100% of specified DFT, while no single spot falls below 80% of target minimum.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'دهان إيبوكسي نسبة مواده الصلبة 70%، والمطلوب الوصول لسماكة جافة DFT = 210 µm (دون تخفيف). كم يجب أن يقرأ مشط السماكة الرطبة WFT؟', en: 'An unthinned epoxy with 70% Volume Solids requires 210 µm DFT. What Wet Film Thickness (WFT) must the comb gauge verify?' },
          solution: { ar: 'WFT = 210 / 0.70 = 300 µm رطباً؛ يتبخر 30% من المذيبات ليتبقى 210 µm جافاً.', en: 'WFT = 210 / 0.70 = 300 µm wet. After 30% solvent evaporation, 210 µm DFT remains.' },
        },
        exercise: {
          prompt: { ar: 'في فحص SSPC-PA 2، حد المواصفة 250 µm. كانت متوسطات البقاع الخمس: 255، 260، 248، 252، و 190 µm. هل البقعة الخامسة مقبولة؟', en: 'Under SSPC-PA 2 for a 250 µm target DFT, 5 spot averages read 255, 260, 248, 252, and 190 µm. Is the 5th spot acceptable?' },
          hint: { ar: 'احسب 80% من 250 µm أولاً.', en: 'Compute 80% of 250 µm.' },
          answer: { ar: 'مرفوضة؛ الحد الأدنى للبقعة الواحدة (80% × 250) = 200 µm، وقراءة 190 µm سقطت دون العتبة المسموحة وتستوجب طبقة تصحيح.', en: 'REJECTED. The 80% spot minimum is 0.80 × 250 = 200 µm; 190 µm violates SSPC-PA 2 and requires touch-up.' },
        },
        quiz: {
          id: 'coat-dft-q1',
          question: { ar: 'طبقاً لمعيار SSPC-PA 2 (المستوى الأساسي الافتراضي)، ما أقل قيمة مسموحة لمتوسط بقعة واحدة (Spot Measurement) كنسبة من السماكة الدنيا المحددة؟', en: 'Under SSPC-PA 2 standard criteria, what is the minimum allowable single Spot Measurement percentage of specified DFT?' },
          options: [
            { ar: '80% من السماكة المحددة (شرط أن يكون متوسط المنطقة 100% فأكثر)', en: '80% of specified minimum DFT (with overall area mean ≥ 100%)' },
            { ar: '50% فقط', en: '50% only' },
            { ar: '150% في كل قراءة مفردة', en: '150% on every single spot' },
          ],
          answer: 0,
          explanation: { ar: 'تسمح SSPC-PA 2 بأن تنخفض البقعة المنفردة حتى 80% من الحد الأدنى طالما بقي متوسط المنطقة الكلي عند ≥ 100%.', en: 'SSPC-PA 2 allows individual spots down to 80% of target minimum provided the 5-spot area average reaches ≥ 100%.' },
        },
        sources: ['adv-src-ampp'],
        curriculum: { disciplineId: 'coating_corrosion', levelId: 'level1', moduleId: 'mod_coat_2' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 3 },
      },
      {
        id: 'coat-holiday-testing',
        title: { ar: 'اختبار الثقوب الكهربائية (Holiday Test) والالتصاق NACE SP0188', en: 'Holiday Pinhole Detection (NACE SP0188) & Adhesion' },
        minutes: 20,
        summary: {
          ar: 'الاختيار الآمن بين الإسفنجة الرطبة منخفضة الجهد (< 500 µm) والشرارة عالية الجهد للخزانات والمواسير.',
          en: 'Choosing Wet Sponge low-voltage (< 500 µm) vs High-Voltage Spark holiday testing and Pull-Off adhesion validation.',
        },
        objectives: [
          { ar: 'اختيار الإسفنجة الرطبة (5–90V DC) للطلاءات الرقيقة ≤ 500 µm وتجنب تلف العازل بالشرارة العالية', en: 'Use Low-Voltage Wet Sponge (≤ 500 µm / 20 mils) to prevent dielectric burn-through' },
          { ar: 'حساب جهد اختبار الشرارة الآمن (V = 1250√T_mils أو 5 V/µm) وفحص الالتصاق ASTM D4541', en: 'Calculate NACE SP0188 high-voltage spark test settings and interpret ASTM D4541 dolly pull-off failure modes' },
        ],
        sections: [
          {
            heading: { ar: 'ضبط جهد الشرارة وسرعة التمرير', en: 'Spark Voltage Calibration & Travel Speed' },
            body: {
              ar: 'يهدف اختبار Holiday إلى رصد أي ثقب أو فقاعة مفتوحة (Pinhole / Void) تصل للصلب العاري في التبطين الداخلي للخزانات والأنابيب المدفونة. للطلاءات تحت 500 ميكرون يُلزم NACE SP0188 بالإسفنجة المبللة بماء + عامل مرطب لتجنب حرق الطلاء. أما التبطينات السميكة (> 500 µm مثل FBE أو الإيبوكسي عالي البناء) فتُفحص بالشرارة عالية الجهد المضبوطة بدقة بمعدل سرعة لا يتجاوز 0.3 م/ث مع وجود سلك تأريض متصل بالهيكل المعدني.',
              en: 'Holiday detection locates pinholes reaching bare steel in tank linings and buried pipe coatings. For thin-film non-conductive coats ≤ 500 µm, NACE SP0188 specifies a Low-Voltage Wet Sponge (≤ 90V) with surfactant water. Thick linings (> 500 µm) require calibrated High-Voltage Spark brush/ring testing traversed below ~0.3 m/s with verified substrate grounding.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'لماذا تفشل تجربة كاشف الشرارة إذا احتوى الدهان على مسحوق الزنك الغني (Zinc-Rich Primer) أو ألمنيوم موصل للكهرباء؟', en: 'Why does electrical Holiday Detection produce continuous false alarms over an exposed Zinc-Rich or metallic-flake primer?' },
          solution: { ar: 'لأن جسيمات الزنك أو الجرافيت تجعل الطبقة موصلة كهربائياً مما يفرّغ التيار عبر السطح كاملاً؛ اختبار Holiday مخصص للطلاءات العازلة كهربائياً (Dielectric) فقط.', en: 'Conductive zinc/graphite pigments short-circuit the detector across the entire surface; Holiday testing only works on non-conductive dielectric topcoats.' },
        },
        exercise: {
          prompt: { ar: 'في اختبار الالتصاق ASTM D4541 (Dolly Pull-Off)، حصلت على قراءة 12 MPa مع انفصال من نوع "Cohesive failure within topcoat". ماذا يعني ذلك مقارنة بـ "Adhesive failure to steel"؟', en: 'In an ASTM D4541 dolly pull-off test, failure occurred at 12 MPa with "50% Cohesive within topcoat" rather than "Adhesive to steel". Interpret this.' },
          hint: { ar: 'هل انخلع الطلاء عن الحديد نفسه أم انشق وسط الطبقة بعد تجاوز 12 MPa؟', en: 'Did the bond to steel hold stronger than the topcoat’s own internal cohesion?' },
          answer: { ar: 'انفصال متماسك داخل الطبقة (Cohesive) عند 12 MPa يعني أن الترابط بين الطلاء والفولاذ السفع أمتن من 12 MPa وهو مؤشر جودة ممتاز، بعكس الفشل اللاصق (Adhesive to Steel) الذي يفضح ضعف التحضير أو وجود أملاح.', en: 'Cohesive failure at 12 MPa confirms interfacial steel-to-primer adhesion exceeded 12 MPa (excellent surface prep), whereas adhesive failure at bare steel exposes poor blasting or contamination.' },
        },
        quiz: {
          id: 'coat-holiday-q1',
          question: { ar: 'أي جهاز اختبار مسامية يُستخدم لنظام طلاء عازل بسماكة 250 ميكرون (أقل من 500 µm) وفق معيار NACE SP0188؟', en: 'Which holiday detector must be used on a 250 µm (10 mil, < 500 µm) non-conductive coating per NACE SP0188?' },
          options: [
            { ar: 'كاشف الإسفنجة الرطبة منخفض الجهد (Low-Voltage Wet Sponge)', en: 'Low-Voltage Wet Sponge detector (5–90V DC)' },
            { ar: 'كاشف الشرارة عالي الجهد عند 15,000 فولت', en: 'High-Voltage Spark tester set at 15,000 Volts' },
            { ar: 'جهاز التصوير المغناطيسي MFL', en: 'MFL floor crawler' },
          ],
          answer: 0,
          explanation: { ar: 'استخدام شرارة عالية الجهد على دهان رقيق 250 µm قد يثقب الطبقة السليمة كهربائياً (Dielectric Breakdown)؛ الإسفنجة الرطبة هي الآمنة والمعيارية.', en: 'High-voltage sparks can punch holes through sound thin films < 500 µm; low-voltage wet sponge testing avoids dielectric damage.' },
        },
        sources: ['adv-src-ampp'],
        curriculum: { disciplineId: 'coating_corrosion', levelId: 'level1', moduleId: 'mod_coat_2' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 5 },
      },
    ],
  },

  // =========================================================================
  // 7. QA/QC, ITP, ISO 17025, POD & IRATA / QUALIFICATION SAFETY
  // =========================================================================
  {
    id: 'insco-qaqc-safety',
    code: 'QA/QC / ISO',
    disciplineId: 'qa_qc',
    level: 'level2',
    accent: '#8b5cf6',
    title: {
      ar: 'ضمان الجودة QA/QC: خطط ITP، EN 10204، مختبرات ISO 17025، وPOD والسلامة',
      en: 'QA/QC: ITP Controls, EN 10204 MTRs, ISO 17025, POD & Safety Governance',
    },
    subtitle: {
      ar: 'نقاط التوقف والمشاهدة، تتبع الصبات، ارتياب القياس واحتمال الكشف POD، والوصول بالحبال IRATA',
      en: 'Hold/Witness Points, Traceability, Measurement Uncertainty, POD Curves, IRATA & ISO 9712 Duties',
    },
    description: {
      ar: 'المقرر النهائي لإدارة جودة التفتيش الهندسي: ربط خطط ITP بشهادات المواد EN 10204 3.1/3.2، إدارة تقارير عدم المطابقة CAPA، اعتماد المختبرات ISO/IEC 17025، إحصاءات احتمالية الكشف POD، وضوابط العمل الميداني الآمن IRATA و ISO 9712.',
      en: 'Senior engineering QA/QC governance course covering ITP Hold/Witness protocols, EN 10204 3.1 vs 3.2 material certification, 5-Whys NCR closure, ISO/IEC 17025 metrological traceability, POD statistical reliability, IRATA rope access, and SNT-TC-1A vs ISO 9712 duties.',
    },
    prerequisites: {
      ar: 'أساسيات القياس وطرق الفحص والتعرف على هيكل الأكواد الصناعية.',
      en: 'Measurement uncertainty basics, NDT methods familiarity, and engineering code literacy.',
    },
    limits: {
      ar: 'محتوى توعوي وهندسي؛ لا يحل محل تدريب مدققي ISO 9001/17025 الرسميين أو تراخيص IRATA والوقاية الإشعاعية.',
      en: 'Educational QA/QC framework; does not substitute for accredited Lead Auditor courses, IRATA practicals, or regulatory radiation licenses.',
    },
    standards: ['ISO 9001', 'ISO/IEC 17025', 'EN 10204', 'ISO 9712', 'IRATA ICOP'],
    sourceLanding: 'https://www.iso.org/publication/PUB100424.html',
    outcomes: [
      { ar: 'إدارة نقاط التوقف (Hold - H) والمشاهدة (Witness - W) والمراجعة (R) في خطة الفحص ITP', en: 'Enforce ITP Hold (H), Witness (W), and Document Review (R) milestones without bypass' },
      { ar: 'تدقيق شهادات اختبار المصنع MTRs والتمييز بين EN 10204 3.1 و 3.2 ومطابقة رقم الصبة Heat Number', en: 'Audit EN 10204 Type 3.1 vs third-party Type 3.2 certificates and verify heat-number traceability' },
      { ar: 'فهم سلسلة الإسناد القياسي ISO/IEC 17025 وتحليل منحنى احتمالية الكشف POD a90/95', en: 'Apply ISO/IEC 17025 calibration traceability and interpret a90/95 POD detection reliability curves' },
      { ar: 'ضبط قواعد العمل الآمن بالحبال (حبلان مستقلان IRATA) وتحديد صلاحيات ISO 9712 و SNT-TC-1A', en: 'Enforce IRATA two-rope safety redundancy and ISO 9712 / SNT-TC-1A level duties' },
    ],
    lessons: [
      {
        id: 'qaqc-itp-mtr',
        title: { ar: 'خطط الفحص ITP وشهادات المواد EN 10204 3.1 vs 3.2', en: 'Inspection & Test Plans (ITP) & EN 10204 Material MTRs' },
        minutes: 25,
        summary: {
          ar: 'متى يتوقف التنفيذ إلزامياً عند Hold Point وكيف تتحقق من مصداقية شهادة المصنع وتطابق الصبة.',
          en: 'Mandatory work stoppage at Hold Points vs Witness Points, and validating EN 10204 Type 3.1/3.2 heat traceability.',
        },
        objectives: [
          { ar: 'التمييز التعاقدي الصارم بين نقطة التوقف (Hold - H) ونقطة المشاهدة (Witness - W)', en: 'Distinguish mandatory Hold Points (H) from notifiable Witness Points (W)' },
          { ar: 'التفريق بين شهادة EN 10204 3.1 (موقعة من مسؤول جودة المصنع المستقل عن الإنتاج) و 3.2 (معتمدة بطرف ثالث)', en: 'Compare EN 10204 Type 3.1 (independent mill QA) vs Type 3.2 (third-party inspector endorsed)' },
        ],
        sections: [
          {
            heading: { ar: 'تشريح خطة ITP ونظام التتبع بالصبة الحرارية', en: 'Anatomy of an Auditable ITP & Heat Traceability' },
            body: {
              ar: 'خطة ITP هي خارطة طريق الجودة التي تربط كل عملية تصنيع بالفحوصات المطلوبة وأكواد القبول وأدوار الأطراف (المقاول، العميل، الطرف الثالث). عند نقطة التوقف (Hold Point) يُحظر قانونياً وتقنياً استكمال اللحام أو الإغلاق قبل الحضور الفعلي وتوقيع الفحص. أما في شهادة 3.2 فيوقع مفتش الطرف الثالث (TPI) على شهادة المصنع بعد التحقق من العينة والهوية.',
              en: 'An ITP links every fabrication activity to governing acceptance codes, verification records, and inspection intervention tiers. At a Hold Point (H), work is legally frozen until written sign-off; at a Witness Point (W), work may proceed after timely RFI notification if the client waives attendance. EN 10204 3.2 certificates additionally carry external third-party inspector endorsement.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'غلف مقاول خط أنابيب بالعزل الحراري قبل حضور مفتش العميل لنقطة توقف (Hold Point) اختبار الهيدروتست. ما الإجراء القياسي؟', en: 'A contractor insulated piping before Client sign-off on a designated Hydrotest Hold Point. What is required?' },
          solution: { ar: 'يصدر المفتش تقرير عدم مطابقة NCR فوراً ويُجبر المقاول على نزع العزل وإعادة الفحص بحضور الطرف المعني قبل التوقيع.', en: 'Issue a formal Non-Conformance Report (NCR) immediately; insulation must be stripped and the Hold Point test witnessed and signed off.' },
        },
        exercise: {
          prompt: { ar: 'لماذا نُبقي على نقل رقم الصبة (Heat Number Transfer) عند قص لوح فولاذي إلى 4 قطع بالورشة؟', en: 'Why must Heat Numbers be permanently transferred before flame-cutting a parent steel plate into smaller pieces?' },
          hint: { ar: 'ماذا يحدث إذا ضاعت الصلة بين القطعة الملحومة وشهادة MTR؟', en: 'What happens to EN 10204 MTR traceability once the original stamp is cut off?' },
          answer: { ar: 'لأن القطع الثلاث غير المختومة تصبح مجهولة الهوية أمام المراجعة (Unidentifiable Material) وتفقد صلاحيتها التركيبية في المشروع ما لم تُثبّت بتتبع موثق أو إعادة اختبار.', en: 'Cut offcuts without stamped/recorded Heat Numbers lose traceability to their EN 10204 certificate and must be quarantined.' },
        },
        quiz: {
          id: 'qaqc-itp-q1',
          question: { ar: 'ما الفارق التعاقدي الجوهري في شهادة المواد EN 10204 Type 3.2 مقارنة بـ Type 3.1؟', en: 'What key verification step separates an EN 10204 Type 3.2 material certificate from Type 3.1?' },
          options: [
            { ar: 'تصادق شهادة 3.2 بتوقيع مزدوج من مسؤول الفحص المستقل بالمصنع ومفتش طرف ثالث مستقل أو ممثل المشتري', en: 'Type 3.2 is verified and countersigned by both independent mill QA and the buyer’s authorized third-party inspector' },
            { ar: 'شهادة 3.2 لا تحتوي على قيم تحليل كيميائي أو شد', en: 'Type 3.2 omits actual chemical and tensile test values' },
            { ar: 'شهادة 3.1 تصدرها مصلحة الضرائب فقط', en: 'Type 3.1 is issued only by tax authorities' },
          ],
          answer: 0,
          explanation: { ar: '3.1 يصدقها مسؤول جودة المصنع المستقل عن الإنتاج، بينما ترفع 3.2 الموثوقية بإشراف ومصادقة طرف ثالث خارجي (TPI).', en: 'Type 3.1 is validated by the manufacturer’s independent inspection rep; Type 3.2 adds validation by the purchaser’s rep or third-party inspector.' },
        },
        sources: ['adv-src-iso17025'],
        curriculum: { disciplineId: 'qa_qc', levelId: 'level1', moduleId: 'mod_qaqc_1' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 6 },
      },
      {
        id: 'qaqc-lab-pod',
        title: { ar: 'اعتماد المختبرات ISO/IEC 17025 ومنحنيات احتمال الكشف POD', en: 'ISO/IEC 17025 Metrology & Probability of Detection (POD)' },
        minutes: 25,
        summary: {
          ar: 'الارتياب القياسي وقاعدة القرار Decision Rule، وكيف يُحسب حد الكشف الموثوق a90/95 في دراسات POD.',
          en: 'Calibration uncertainty chains, conformity decision rules, and statistical a90/95 Probability of Detection thresholds.',
        },
        objectives: [
          { ar: 'تطبيق سلسلة الإسناد القياسي الموثقة (Metrological Traceability) وحساب الارتياب عند حدود القبول', en: 'Verify ISO/IEC 17025 traceability chains and apply uncertainty guard-bands near acceptance limits' },
          { ar: 'تفسير قيمة a90/95 في منحنيات POD لتحديد أصغر عيب يمكن كشفه بموثوقية إحصائية 90% وبثقة 95%', en: 'Interpret a90/95 POD metrics representing the flaw size detected with 90% probability at 95% confidence' },
        ],
        sections: [
          {
            heading: { ar: 'الموثوقية الإحصائية للفحص اللاإتلافي POD', en: 'Statistical Inspection Reliability (POD a90/95)' },
            body: {
              ar: 'لا توجد تقنية فحص تكتشف 100% من الشروخ مهما صغرت؛ إذ تتداخل ضوضاء الخلفية والأخطاء البشرية. تُعبر دراسات POD عن احتمالية رصد عيب كدالة لحجمه (a)، ويُعتمد المعيار الصناعي a90/95 (حجم العيب الذي يُكتشف باحتمال 90% عند مستوى ثقة إحصائية 95%) لتحديد فترات فحص التصدع بالكلال وتقييم المخاطر RBI.',
              en: 'No NDT technique achieves 100% detection down to zero size. Probability of Detection (POD) curves plot hit-miss probability vs flaw size a, anchored by the a90/95 metric—the smallest flaw reliably caught 90% of the time with 95% statistical confidence, driving fracture-mechanics inspection intervals.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'حد القبول الأقصى لقضم اللحام هو 1.00 مم، ومقياس الفاحص له ارتياب قياسي ±0.10 مم وقرأ 0.96 مم. كيف تتعامل ISO/IEC 17025 مع القرار؟', en: 'Acceptance limit is 1.00 mm max; a gauge with ±0.10 mm uncertainty reads 0.96 mm. How does ISO/IEC 17025 govern acceptance?' },
          solution: { ar: 'بسبب تداخل مجال الارتياب (0.86–1.06 مم) مع حد 1.00 مم، يجب تطبيق "قاعدة القرار المتفق عليها" (Decision Rule — مثل التسامح البسيط أو الحماية المتشددة Guard-banding) المعلنة مسبقاً في العقد.', en: 'Because the uncertainty band (0.86–1.06 mm) straddles 1.00 mm, the laboratory must apply the documented Decision Rule (simple acceptance vs guard-banded rejection) agreed with the client.' },
        },
        exercise: {
          prompt: { ar: 'ماذا يعني القول بأن تقنية PAUT تحقق a90/95 = 2.0 مم لشرخ إجهادي في قاعدة لحام؟', en: 'What does an engineering claim that PAUT achieves a90/95 = 2.0 mm mean?' },
          hint: { ar: 'فسّر الرقمين 90 و 95 إحصائياً.', en: 'Break down the 90% detection rate and 95% confidence level.' },
          answer: { ar: 'يعني أنه بدرجة ثقة إحصائية 95%، ستنجح طريقة PAUT في كشف ما لا يقل عن 90% من الشروخ التي يبلغ عمقها 2.0 مم فأكثر في هذه الهندسة.', en: 'With 95% statistical confidence, at least 90% of cracks 2.0 mm deep or larger will be detected under that validated procedure.' },
        },
        quiz: {
          id: 'qaqc-pod-q1',
          question: { ar: 'في إحصاءات موثوقية الفحص اللاإتلافي، ماذا يمثل المعيار a90/95؟', en: 'In NDT reliability engineering, what does the POD benchmark a90/95 signify?' },
          options: [
            { ar: 'حجم العيب الذي يتم اكتشافه باحتمالية 90% بمستوى ثقة إحصائية 95%', en: 'The flaw size detected with 90% probability at a 95% statistical confidence level' },
            { ar: 'حجم العيب الذي يفوته الفحص 95% من المرات', en: 'A flaw missed 95% of the time' },
            { ar: 'نسبة 90% من سعر عقد التفتيش', en: '90% of total inspection contract value' },
          ],
          answer: 0,
          explanation: { ar: 'a90/95 هو الحد الذهبي المعتمد لتقدير الحد الأدنى الموثوق لاكتشاف العيوب في المفاعلات والطيران وتقييمات الكلال.', en: 'a90/95 defines the benchmark flaw size reliably detected 90% of the time with 95% confidence bounds.' },
        },
        sources: ['adv-src-iso17025'],
        curriculum: { disciplineId: 'qa_qc', levelId: 'level1', moduleId: 'mod_qaqc_2' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 7 },
      },
      {
        id: 'qaqc-ncr-capa',
        title: { ar: 'دورة NCR وتحليل السبب الجذري CAPA وملفات التسليم MDR', en: 'NCR Closure, 5-Whys Root Cause (CAPA) & Turnover MDRs' },
        minutes: 20,
        summary: {
          ar: 'معالجة حالات عدم المطابقة دون التستر، والفرق بين التصحيح الفوري Correction والإجراء الوقائي CAPA.',
          en: 'Transparent non-conformance disposition, separating immediate Correction from systemic Root-Cause Corrective Action.',
        },
        objectives: [
          { ar: 'التمييز بين التصحيح (إصلاح اللحام المعيب) والإجراء التصحيحي (تغيير عملية لمنع تكرار الخطأ)', en: 'Separate Correction (weld repair) from Corrective Action (systemic prevention of recurrence)' },
          { ar: 'تنظيم مكونات ملف تسليم المشروع النهائي (MDR) بما يشمل خرائط اللحام، المعايرات، وتقارير NDT', en: 'Compile a complete Manufacturing Data Record (MDR) linking weld maps, MTRs, and NDE sign-offs' },
        ],
        sections: [
          {
            heading: { ar: 'النزاهة الهندسية في تقارير عدم المطابقة', en: 'Engineering Integrity in Non-Conformance Control' },
            body: {
              ar: 'التستر على قراءة فاشلة أو تعديل رقم شهادة معايرة ينسف منظومة السلامة. عند اكتشاف مخالفة، يُفتح NCR ويعزل الجزء بوضع علامة Hold واضحة، ثم تُطبق تقنية الأسئلة الخمسة (5 Whys) لمعرفة الجذر الحقيقي (مثل رطوبة فرن الأقطاب لا مجرد توبيخ اللحّام)، وتُقفل الدائرة بالتحقق الفعلي من فعالية الإجراء.',
              en: 'Falsifying calibration logs or concealing failed welds destroys engineering safety. Valid QC quarantines non-conforming parts under a traceable NCR, investigates systemic root causes (e.g., broken oven thermostats rather than blaming the welder) via 5-Whys / Ishikawa tools, and verifies CAPA efficacy prior to MDR dossier handover.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'تكرر ظهور مسامية زائدة في 5 وصلات متتالية على نفس الماكينة. اللحّام أصلح الوصلات بالصقل واللحام، فهل هذا يكفي لإغلاق السبب الجذري؟', en: 'Porosity repeated on 5 consecutive welds on the same station. The welder ground and re-welded them. Does that close Corrective Action?' },
          solution: { ar: 'لا؛ إعادة اللحام هي "تصحيح" (Correction) للنتيجة فقط. يجب تطبيق "إجراء تصحيحي" (CAPA) مثل فحص تسريب غاز الأرجون من خرطوم المشعل أو تهوية تيار الهواء المحيط لمنع التكرار.', en: 'No—re-welding is only immediate Correction. Systemic Corrective Action (CAPA) must fix the root cause (e.g., cracked shielding gas hose or wind draft).' },
        },
        exercise: {
          prompt: { ar: 'ما الوثائق الأربع التي يجب وجودها في تقرير UT لتكون نتيجته قابلة للتدقيق في ملف MDR؟', en: 'List four mandatory traceability links on an auditable UT report inside an MDR dossier.' },
          hint: { ar: 'المادة/الوصلة، الجهاز، الإجراء، والفاحص.', en: 'Component ID, Instrument, Procedure, and Inspector.' },
          answer: { ar: '1) رقم الوصلة والخريطة (Weld ID)، 2) رقم وموعد معايرة الجهاز وكتلة المعايرة، 3) رقم ومراجعة الإجراء المكتوب، 4) توقيع ورقم شهادة وتأهيل الفاحص الساري.', en: '1) Traceable Weld/Component ID; 2) Instrument & calibration block serial/expiry; 3) Approved Procedure ID & revision; 4) Inspector valid certification & signature.' },
        },
        quiz: {
          id: 'qaqc-ncr-q1',
          question: { ar: 'وفق نظام الجودة ISO 9001، ما الفرق بين "التصحيح (Correction)" و"الإجراء التصحيحي (Corrective Action)"؟', en: 'In ISO 9001 quality governance, how does "Correction" differ from "Corrective Action"?' },
          options: [
            { ar: 'التصحيح يعالج الحالة المعيبة الحالية، بينما الإجراء التصحيحي يزيل السبب الجذري لمنع تكرارها مستقبلاً', en: 'Correction fixes the immediate defect; Corrective Action eliminates the root cause to prevent recurrence' },
            { ar: 'كلاهما يعني طباعة الفاتورة النهائية للمشروع', en: 'Both refer solely to invoicing procedures' },
            { ar: 'الإجراء التصحيحي هو تجاهل المشكلة وعدم توثيقها', en: 'Corrective Action means deleting the inspection record' },
          ],
          answer: 0,
          explanation: { ar: 'لا تكفي معالجة القطعة المعيبة وحدها دون معالجة السبب الجذري في النظام الذي أنتج العيب.', en: 'Fixing the symptom alone leaves the process defect active; root-cause Corrective Action prevents future repeats.' },
        },
        sources: ['adv-src-iso17025'],
        curriculum: { disciplineId: 'qa_qc', levelId: 'level1', moduleId: 'mod_qaqc_2' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 8 },
      },
      {
        id: 'qaqc-safety-irata',
        title: { ar: 'الوصول الصناعي بالحبال IRATA، السلامة، ومقارنة ISO 9712 بـ SNT-TC-1A', en: 'IRATA Rope Access Safety & ISO 9712 vs SNT-TC-1A Governance' },
        minutes: 25,
        summary: {
          ar: 'مبدأ الحبلين المستقلين IRATA، الحدود التنظيمية للإشعاع والكهرباء، وفهم الفروق الحقيقية للتأهيل الدولي.',
          en: 'Twin-rope IRATA redundancy, hazardous-work boundary controls, and employer-based vs central NDT certification.',
        },
        objectives: [
          { ar: 'تطبيق قاعدة الحبلين المستقلين وتأمين أدوات الفحص ضد السقوط (Dropped Object Lanyards) وفق IRATA ICOP', en: 'Verify independent Working/Backup rope anchoring and tool tethering per IRATA ICOP' },
          { ar: 'التمييز الدقيق بين نظام صاحب العمل (ASNT SNT-TC-1A) والشهادة المركزية المستقلة (ISO 9712 / PCN)', en: 'Distinguish employer-based certification (SNT-TC-1A) from independent central certification (ISO 9712)' },
        ],
        sections: [
          {
            heading: { ar: 'ضوابط السلامة الميدانية ومسارات التأهيل المهني', en: 'Field Safety Boundaries & Certification Pathways' },
            body: {
              ar: 'عند إجراء فحص UT أو MT على أبراج عالية أو أرجل منصات بحرية باستخدام الحبال (Rope Access)، يُلزم معيار IRATA ICOP بوجود نظامي حبلين مستقلين تماماً (Working Line & Backup Line) بنقطتي تثبيت مستقلتين وخطط إنقاذ مع مشرف Level 3 في الموقع. أما مهنياً: تمنح شهادة SNT-TC-1A من صاحب العمل بموجب ممارسته المكتوبة (Written Practice) وتنتهي بانتهاء العمل لديه، بينما تظل شهادة ISO 9712 (مثل PCN أو ASNT 9712) شهادة مركزية شخصية تبقى مع الفاحص عند انتقاله.',
              en: 'Elevated NDT on flares or offshore jackets under IRATA ICOP enforces strict Twin-Rope redundancy (independently anchored Working and Backup lines), mandatory on-site Level 3 supervision, tool-drop lanyards, and pre-rigged rescue plans. Professionally, SNT-TC-1A is employer-based under a company Written Practice (non-portable between employers), whereas ISO 9712 confers personal third-party central certification.',
            },
          },
        ],
        workedExample: {
          prompt: { ar: 'انتقل فني حاصل على شهادة ASNT SNT-TC-1A Level II MT من شركة (أ) إلى شركة (ب). هل يحق له توقيع تقارير في شركة (ب) بنفس البطاقة القديمة فوراً؟', en: 'A technician holding an employer-issued SNT-TC-1A Level II MT card from Company A joins Company B. Can he sign Company B reports immediately using that card?' },
          solution: { ar: 'لا؛ لأن تأهيل SNT-TC-1A يرتبط بصاحب العمل وممارسته المكتوبة، لذا يجب على شركة (ب) مراجعة سجل خبرته وإعادة تقييمه وتوثيقه أو اختباره وفق إجراء الشركة الجديدة قبل التفويض.', en: 'No—SNT-TC-1A certification is tied to the issuing employer’s Written Practice and terminates upon departure; Company B must evaluate/re-examine and issue fresh authorization.' },
        },
        exercise: {
          prompt: { ar: 'اذكر شرطين أساسيين لتنفيذ فحص NDT بالحبال على ارتفاع 40 متراً وفق مدونة IRATA ICOP.', en: 'Name two mandatory safety rules when executing elevated NDT via IRATA Rope Access.' },
          hint: { ar: 'تذكر عدد الحبال المستقلة ومستوى المشرف الحاضر.', en: 'Recall the number of independent anchor lines and required supervisor level.' },
          answer: { ar: '1) استخدام حبلين مستقلين كلياً (حبل عمل وحبل أمان احتياطي) بنقاط تثبيت مستقلة، 2) وجود مشرف IRATA Level 3 وخطة إنقاذ فعالة مع تقييد كافة أجهزة الفحص بحبال منع السقوط.', en: '1) Two independently anchored ropes (working + backup safety line); 2) Active on-site IRATA Level 3 supervision, rescue plan, and tethered NDE gear.' },
        },
        quiz: {
          id: 'qaqc-irata-q1',
          question: { ar: 'ما الفارق الأساسي بين نظام تأهيل ISO 9712 ونظام ASNT SNT-TC-1A؟', en: 'What is the fundamental structural difference between ISO 9712 and ASNT SNT-TC-1A?' },
          options: [
            { ar: 'ISO 9712 نظام شهادة مركزية مستقلة وشخصية، بينما SNT-TC-1A وثيقة توصية يقوم فيها صاحب العمل بتأهيل واعتماد موظفيه', en: 'ISO 9712 provides independent third-party personal certification; SNT-TC-1A is an employer-based written practice framework' },
            { ar: 'SNT-TC-1A يمنع صاحب العمل من كتابة ممارسة مكتوبة', en: 'SNT-TC-1A prohibits employers from having a Written Practice' },
            { ar: 'ISO 9712 خاص بالتصوير الفوتوغرافي المدني فقط', en: 'ISO 9712 applies only to civilian photography' },
          ],
          answer: 0,
          explanation: { ar: 'تمنح ISO 9712 شهادة شخصية عبر هيئة اعتماد ثالثة مستقلة؛ بينما يظل التأهيل في SNT-TC-1A مسؤولية صاحب العمل وتحت إشراف Level III.', en: 'ISO 9712 uses independent Certification Bodies issuing portable personal certificates; SNT-TC-1A relies on employer-administered written practices.' },
        },
        sources: ['adv-src-safety'],
        curriculum: { disciplineId: 'asset_integrity_rope', levelId: 'level1', moduleId: 'mod_integrity_2' },
        textbook: { bookId: 'book-coating-qaqc', pageNumber: 8 },
      },
    ],
  },
];

export const ADVANCED_NDE_LESSONS: NdeEdLesson[] = ADVANCED_NDE_COURSES.flatMap(course => course.lessons);
