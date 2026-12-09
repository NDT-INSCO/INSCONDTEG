import type { LessonQuizQuestion, BilingualQuizText } from '../../curriculumLessonQuizzes';

const bt = (ar: string, en: string): BilingualQuizText => ({ ar, en });

export const ADVANCED_MODULE_QUIZZES_PART1: Record<string, LessonQuizQuestion[]> = {
  mod_adv_ae_lt: [
    {
      id: 'q_advaelt_1',
      codeReference: 'ASME Sec V Art. 12 / Felicity Effect',
      question: bt(
        'عند إعادة تحميل وعاء ضغط حتى 10 MPa وظهور انبعاثات صوتية متزايدة مبكراً عند 7.6 MPa، ماذا تمثل قيمة Felicity Ratio = 0.76؟',
        'During an AE reload test up to 10 MPa, emissions resume early at 7.6 MPa. What does Felicity Ratio = 0.76 indicate?'
      ),
      options: [
        bt('انهيار تأثير كايزر ووجود تلف هيكلي نشط أو نمو شقّ يستوجب فحصاً موضعياً بـ PAUT/MT', 'Breakdown of the Kaiser effect proving active crack growth or structural damage requiring follow-up PAUT/MT'),
        bt('ثبات الوعاء تماماً وعدم وجود أي إجهادات داخلية', 'Complete structural soundness with zero active discontinuities'),
        bt('ارتفاع درجة حرارة الماء المستخدم في الاختبار', 'Normal hydrostatic test water warming'),
        bt('تلف البطارية الاحتياطية لجهاز PAUT', 'Low battery charge on an array instrument'),
      ],
      correctIndex: 0,
      explanation: bt(
        'طبقاً لـ ASME Sec V Art. 12، هبوط نسبة فيليسيتي عن 1.0 يثبت فقدان الذاكرة الإجهادية للمعدن ونشاط نمو العيب قبل بلوغ الحمل السابق.',
        'Per ASME Sec V Art. 12, a Felicity Ratio < 1.0 confirms stress-memory loss caused by actively growing damage.'
      ),
    },
    {
      id: 'q_advaelt_2',
      codeReference: 'ASME Sec V Art. 10 (HMSLD Leak Testing)',
      question: bt(
        'في اختبار التسرب بمطياف كتلة الهيليوم بتقنية مِجَسّ الاستنشاق (Sniffer Technique)، ما الحد الأقصى الموصى به لسرعة تمرير المسبار على اللحام؟',
        'Under ASME Sec V Art. 10 Helium Mass Spectrometer Sniffer testing, what maximum probe traverse speed is typically enforced?'
      ),
      options: [
        bt('25 مم/ثانية (نحو 1 بوصة/ثانية) وعلى مسافة ≤ 3 مم من اللحام', '25 mm/s (~1 in./s) maintained within ≤ 3 mm of the weld seam'),
        bt('500 مم/ثانية على بعد 100 مم من السطح', '500 mm/s held 100 mm away from the weld'),
        bt('لا توجد قيود على السرعة أو المسافة', 'No limit on scan speed or probe standoff'),
        bt('تثبيت المسبار داخل صندوق خشبي مغلق', 'Sealing the sniffer tip inside a wooden box'),
      ],
      correctIndex: 0,
      explanation: bt(
        'التحرك السريع أو البعيد يشتت غاز الهيليوم في الهواء ويفوت التسربات المجهرية قبل استجابة المطياف.',
        'Moving faster than ~25 mm/s or pulling away dilutes escaping tracer gas before analyzer response time.'
      ),
    },
    {
      id: 'q_advaelt_3',
      codeReference: 'ISO 18434 / Stefan-Boltzmann IRT & LRUT',
      question: bt(
        'عند فحص موصل نحاسي لامع (ε ≈ 0.10) بكاميرا أشعة تحت حمراء مضبوطة خطأً على انبعاثية 0.95، كيف تتشوه قراءة الحرارة؟',
        'When imaging a polished copper busbar (true ε ≈ 0.10) with an IR camera left set at ε = 0.95, how is temperature distorted?'
      ),
      options: [
        bt('تقرأ الكاميرا حرارة ظاهرية منخفضة جداً تعكس حرارة الجو المحيط وتخفي السخونة الخطيرة', 'The camera displays a falsely cool apparent temperature dominated by reflected ambient background, masking a dangerous hotspot'),
        bt('تقرأ الكاميرا ضعف الحرارة الحقيقية دائماً', 'The camera automatically doubles the actual conductor temperature'),
        bt('تتحول الصورة إلى مسح موجات موجهة LRUT', 'The thermogram converts into a torsional guided-wave A-scan'),
        bt('لا تؤثر قيمة الانبعاثية ε على قياس الكاميرات الحرارية', 'Emissivity ε does not affect infrared thermometry'),
      ],
      correctIndex: 0,
      explanation: bt(
        'المعادن اللامعة منخفضة الانبعاثية عالية الانعكاسية؛ لذا يجب لصق شريط عالي الانبعاثية أو معايرة ε قبل تقييم ΔT.',
        'Shiny bare metals reflect ambient infrared energy rather than radiating their own heat; compensating ε or applying high-ε targets is mandatory.'
      ),
    },
  ],

  mod_adv_2_paut: [
    {
      id: 'q_adv2p_1',
      codeReference: 'ASME Sec V Art. 4 Mandatory App. IV / S-Scan',
      question: bt(
        'ما المقصود بمنحنى تصحيح الكسب الزاوي (Angle Corrected Gain - ACG) في فحص PAUT بالمسح القطاعي (S-Scan)؟',
        'What is the function of Angle Corrected Gain (ACG) during multi-angle Phased Array (S-Scan) calibration?'
      ),
      options: [
        bt('توحيد حساسية السعة المرجعية عبر كافة زوايا الشعاع (مثلاً 40° إلى 70°) لتعويض تغير كفاءة الإرسال والاستقبال في الحذاء البلاستيكي', 'Equalizing reference echo sensitivity across all swept refracted angles (e.g., 40°–70°) to compensate for wedge/snell attenuation variations'),
        bt('إغلاق عرض A-scan من شاشة الجهاز تماماً', 'Disabling A-scan traces on the flaw detector'),
        bt('زيادة تردد البلورة إلى 25 MHz لكل زاوية', 'Stepping probe frequency up to 25 MHz automatically'),
        bt('استبدال سائل الاقتران بالهواء المضغوط', 'Eliminating acoustic couplant during pipe scanning'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تفقد الزوايا العالية كفاءتها بسبب اختلاف طول المسار داخل الـ Wedge ومعامل النقل عند الواجهة؛ يضبط ACG استجابة SDH متساوية لكل زاوية.',
        'Beam transmission drops at extreme steering angles; ACG calibrates equalized gain per focal law across equal-depth side-drilled holes.'
      ),
    },
    {
      id: 'q_adv2p_2',
      codeReference: 'ASME Sec V Art. 4 / TFM Aperture',
      question: bt(
        'ما الميزة الفيزيائية الرئيسية لتقنية التصوير بالتركيز الكامل (TFM / FMC) مقارنة بالمسح القطاعي PAUT التقليدي ذي البؤرة الواحدة؟',
        'What is the key imaging advantage of Total Focusing Method (TFM / FMC) over single-focal-depth PAUT?'
      ),
      options: [
        bt('توليد تركيز اصطناعي ديناميكي عند كل بكسل في الشبكة فيحافظ على دقة تفصيلية متجانسة على كامل السماكة ويعالج تعدد المسارات والأنماط', 'Synthetically focusing every pixel in the ROI grid dynamically, maintaining uniform lateral resolution across all depths and supporting multi-mode paths'),
        bt('العمل دون ملامسة السطح أو وسط اقتران عبر الهواء لمسافة 5 أمتار', 'Air-coupled operation from 5 meters away without a transducer'),
        bt('إلغاء الحاجة للمعايرة على كتل مرجعية تماماً', 'Eliminating reference block verification completely'),
        bt('استخدام عنصر واحد فقط بدون مصفوفة', 'Using a single-element monolithic crystal'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يسجل Full Matrix Capture كل أزواج الإرسال والاستقبال لإعادة تشكيل بؤرة دقيقة عند كل نقطة باللحام بدلاً من تلاشي تركيز الحزمة الصوتية خارج عمق بؤرة واحدة.',
        'FMC+TFM collects every element-pair A-scan and focuses mathematically at every pixel, resolving small crack facets and HTHA micro-fissures across full wall depth.'
      ),
    },
    {
      id: 'q_adv2p_3',
      codeReference: 'ASME Sec V Art. 4 / Encoded Line Scan',
      question: bt(
        'عند مراجعة ملف مسح مشفر (Encoded PAUT B/C-Scan) لاحظ المستوى الثاني فقدان بيانات لأكثر من 5% من الخطوط بسبب رفع المسبار (Dropouts)، ما القرار؟',
        'When reviewing an encoded PAUT weld file showing >5% missing scan lines from coupling dropouts, what must Level II rule?'
      ),
      options: [
        bt('رفض الملف وإعادة مسح المناطق الفارغة بالمشفر لأن بيانات التغطية الحجمية غير مكتملة كودياً', 'Reject data file and mandate re-scan of lost zones because volumetric coverage verification is incomplete'),
        bt('نسخ بيانات الأسطر المجاورة رقمياً لملء الفراغ', 'Copy adjacent scan lines to interpolate the missing gap'),
        bt('اعتماد الملف طالما أن خطاً واحداً فقط سليم', 'Accept the scan if at least one line looks clean'),
        bt('خفض التردد إلى 0.5 MHz وتقديم التقرير بدون مسح', 'Lower frequency to 0.5 MHz and issue report without rescanning'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يشترط الكود ألا تتجاوز خطوط الفقد الحدود الضيقة دون فحص بديل، كما يُمنع أي تلاعب بالملف الخام.',
        'Code data-quality rules mandate strict re-scanning whenever uncoupled dropouts exceed allowable percentage limits.'
      ),
    },
  ],

  mod_adv_2_et_pec: [
    {
      id: 'q_adv2et_1',
      codeReference: 'ISO 20669 / Pulsed Eddy Current (PEC)',
      question: bt(
        'كيف تختلف تقنية التيارات الدوامية النبضية (PEC) عن التيار الدوامي التقليدي أحادي التردد عند فحص أنابيب معزولة حرارياً مع تغليف معدني؟',
        'How does Pulsed Eddy Current (PEC) differ from conventional continuous-wave ET when screening insulated piping through weather jacketing?'
      ),
      options: [
        bt('تطلق نبضة تيار متدرجة وتحلل اضمحلال التيارات العميقة عبر الزمن لتقدير متوسط سماكة الجدار المتبقية دون إزالة العزل أو التغليف الألومنيومي', 'It excites a step-function pulse and tracks late-time eddy-current diffusion decay to measure average steel wall thickness right through insulation & aluminum cladding'),
        bt('تتطلب إزالة العزل والصنفرة حتى لمعة Sa 3 قبل التمرير', 'It requires stripping all insulation and Sa 3 grit blasting first'),
        bt('تكشف الشقوق المجهرية بطول 0.1 مم عبر فولاذ بسمك 200 مم', 'It sizes 0.1 mm surface cracks through 200 mm thick plate'),
        bt('تستخدم أشعة جاما لتصوير الغلاف الخارجي فقط', 'It relies on Ir-192 gamma transmission'),
      ],
      correctIndex: 0,
      explanation: bt(
        'زمن اضمحلال التيار الدوامي المتأخر داخل الجدار الفولاذي يرتبط مباشرة بمتوسط السماكة داخل مساحة بصمة المجس (Footprint) دون إزالة العزل.',
        'PEC analyzes the time-domain diffusion tail after pulse cutoff, directly correlating decay curves with remaining pipe wall thickness underneath insulation.'
      ),
    },
    {
      id: 'q_adv2et_2',
      codeReference: 'ASME Sec V Art. 8 / ECA & ACFM',
      question: bt(
        'ما الميزة العملية لتقنية مصفوفة التيارات الدوامية (ECA) أو قياس المجال المتردد (ACFM) مقارنة بفحص MT التقليدي في فحص اللحامات المطلية؟',
        'What key advantage do Eddy Current Array (ECA) and ACFM provide over conventional MT on coated structural welds?'
      ),
      options: [
        bt('تقيس الطول والعمق المحتمل للشقّ عبر طبقات طلاء سميكة (حتى ~5 mm في ACFM) دون إزالة الطلاء ومع تسجيل خريطة C-Scan رقمية', 'They detect cracks through thick non-conductive coatings (up to ~5 mm in ACFM), estimate crack depth, and store permanent C-Scan records without paint stripping'),
        bt('تخترق سماكة جدار 150 مم لكشف المسامية في الجذر الداخلي', 'They inspect 150 mm mid-wall embedded slag inclusions'),
        bt('تعمل على الخشب والخرسانة والزجاج', 'They work equally well on timber and concrete'),
        bt('تلغي الحاجة لتأهيل الفاحص أو الإجراء المكتوب', 'They exempt personnel from Level II qualification'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تسمح ACFM و ECA بالمسح عبر الطلاءات البحرية السميكة وتوفر تقدير عمق الشقّ وأرشفة رقمية للبيانات بدلاً من إزالة الطلاء بـ MT.',
        'Both ECA and ACFM bypass paint-stripping rework while furnishing crack length/depth outputs and auditable scan records.'
      ),
    },
    {
      id: 'q_adv2et_3',
      codeReference: 'ASME Sec V Art. 8 / RFT & IRIS',
      question: bt(
        'متى يوصى بالتحول من Bobbin ET القياسي إلى مسبار IRIS بالموجات فوق الصوتية أو التيار البعيد RFT في فحص أنابيب مبادل حراري؟',
        'When inspecting ferromagnetic carbon-steel heat-exchanger tubes, why does standard high-frequency Bobbin ET fail and require RFT/IRIS?'
      ),
      options: [
        bt('لأن النفاذية المغناطيسية العالية غير المنتظمة للفولاذ الكربوني تحد عمق الاختراق في ET التقليدي، بينما يخترق RFT الجدار بالمجال البعيد ويقيس IRIS الجدار بدقة بالصدى المغمور بالماء', 'High, variable magnetic permeability in carbon steel restricts skin depth and creates noise in conventional ET; RFT penetrates full walls via remote coupling and flooded IRIS measures OD/ID loss directly'),
        bt('لأن Bobbin ET يكسر أنابيب الفولاذ الكربوني مغناطيسياً', 'Because Bobbin coils shatter carbon steel tubes'),
        bt('لأن IRIS أرخص ولا يستخدم ماء أو تدوير توربيني', 'Because IRIS works dry in air without turbine rotation'),
        bt('لأن RFT يعمل أسرع من التصوير الفوتوغرافي بعشر مرات', 'Because RFT relies on optical flash photography'),
      ],
      correctIndex: 0,
      explanation: bt(
        'النفاذية المغناطيسية العالية (μ_r ≫ 1) في الفولاذ الكربوني تمنع اختراق ET التقليدي؛ يتجاوز RFT/NFT أو IRIS هذه العقبة لكشف التآكل الخارجي بدقة.',
        'Strong ferromagnetic permeability throttles standard eddy-current penetration depth; Remote Field Testing (RFT), Magnetic Flux Leakage (MFL), or ultrasonic IRIS overcome it.'
      ),
    },
  ],

  mod_adv_2_ae_lt_irt: [
    {
      id: 'q_adv2aelt_1',
      codeReference: 'ASME Sec V Art. 12 / AE Cluster Grading',
      question: bt(
        'كيف تُصنّف مناطق التجمع العنقودي لإشارات AE (Source Clusters) قبل تحديد حاجتها لإيقاف المعدة والفحص الموضعي PAUT؟',
        'Under ASME Sec V Art. 12 AE monitoring, how are localized hit clusters evaluated for follow-up NDE priority?'
      ),
      options: [
        bt('وفق شدة النشاط (Hit Rate) أثناء تثبيت الضغط، ومستوى الشدة والطاقة (Historic/Severity Index)، والـ Felicity Ratio المقاس', 'By activity rate during pressure holds, Historic/Severity energy indices, and measured Felicity Ratio'),
        bt('بناءً على لون طلاء المجسات البيزوكهربائية', 'Strictly by transducer housing color'),
        bt('بحذف الإشارات التي تتكرر في نفس الإحداثي (x,y)', 'By discarding repeated hits originating from the exact same coordinate'),
        bt('بقبول جميع التجمعات دون فحص تأكيدي متابعةً بالصدى', 'By approving all clusters without ultrasonic follow-up'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الشقّ النشط يولّد عنقوداً كثيفاً عالي الطاقة تستمر نبضاته أثناء تثبيت الضغط وتظهر عند إجهاد أقل عند إعادة التحميل.',
        'Active defects generate high-energy localized TDOA clusters exhibiting emission during load holds and Felicity ratios below 1.0.'
      ),
    },
    {
      id: 'q_adv2aelt_2',
      codeReference: 'ASME Sec V Art. 10 / Vacuum Hood Calibration',
      question: bt(
        'في اختبار التسرب بنظام الحجرة المفرغة بالكامل (Helium Vacuum Hood Technique)، كيف يُعاير معدل التسرب الفعلي للنظام؟',
        'In Outside-In Helium Mass Spectrometer Vacuum Hood leak testing per ASME Sec V Art. 10, how is system sensitivity calibrated?'
      ),
      options: [
        bt('بتوصيل منبع تسرب هيليوم قياسي معاير (Calibrated Standard Leak) عند أبعد نقطة من المضخة وحساب عامل التصحيح وزمن الاستجابة', 'Connecting a traceable Calibrated Standard Leak at the furthest point from the detector to measure response time and system calibration factor'),
        bt('بسحب الهواء بالمضخة دون أي مرجع قياسي', 'Running the vacuum pump alone with no calibrated standard leak'),
        bt('بقراءة ضغط البارومتر الجوي فقط', 'Reading atmospheric barometer charts'),
        bt('برش سائل صابوني داخل حجرة التفريغ العالي', 'Spraying soap bubbles inside the high-vacuum chamber'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يُثبّت التسرب القياسي المعاير (مثل 10⁻⁷ std·cm³/s) عند أقصى مسافة لتحديد زمن التحول وتصحيح قراءة القنوات.',
        'ASME Art. 10 requires verifying system response factor and lag time using a traceable calibrated leak attached at the test volume’s farthest port.'
      ),
    },
    {
      id: 'q_adv2aelt_3',
      codeReference: 'ISO 18211 / LRUT Guided Waves',
      question: bt(
        'عند ظهور صدى بمقدار 12% فاقد مقطعي (CSC%) عند مسافة 18 متراً في مسح موجات موجهة LRUT، ما الخطوة الهندسية الإلزامية؟',
        'When a torsional T(0,1) Guided Wave (LRUT) collar displays a 12% Cross-Sectional Change (CSC%) reflection 18 m down an insulated pipe, what is mandatory?'
      ),
      options: [
        bt('فتح العزل عند مسافة 18 متراً وإجراء فحص UT موضعي أو تصوير إشعاعي قياسي لتحديد عمق النقر الدقيق لأن LRUT أداة فرز ولا تقيس السماكة المتبقية مباشرة', 'Strip insulation at 18 m and verify with localized UT thickness mapping or RT, because LRUT measures average cross-section loss rather than exact pit depth'),
        bt('الاكتفاء بقراءة CSC% لتحديد العمر المتبقي بدقة 0.1 مم', 'Plug 12% directly into ASME B31G as exact depth without verification'),
        bt('إغلاق التقرير على أن النقص أقل من 50% ولا يهم موقع النقر', 'Ignore any signal under 50% CSC without digging/stripping'),
        bt('رفع تردد طوق LRUT إلى 10 MHz', 'Switch collar excitation frequency to 10 MHz'),
      ],
      correctIndex: 0,
      explanation: bt(
        'فقد 12% من كامل محيط الأنبوب قد يكون تآكلاً سطحياً خفيفاً على 360° أو حفرة عميقة توشك على الثقب في ربع المحيط؛ لذا يلزم الكشف المباشر.',
        'A 12% CSC% reflection could represent shallow 360° thinning OR one catastrophic deep pit approaching perforation—mandating localized follow-up prove-up.'
      ),
    },
  ],

  mod_adv_3_proc: [
    {
      id: 'q_adv3p_1',
      codeReference: 'ASME Sec V Art. 4 / T-421 Written Procedure Variables',
      question: bt(
        'بصفتك مستوى ثالثاً يكتب إجراء PAUT معتمداً وفق ASME Sec V Art. 4 Table T-421، ما أثر تعديل نوع المسبار (مثلاً من 5 MHz إلى 2.25 MHz) أو سماكة التغطية خارج النطاق المؤهل؟',
        'Under ASME Sec V Art. 4 Table T-421, how are changes to nominal probe frequency or weld thickness beyond the qualified procedure range treated?'
      ),
      options: [
        bt('متغيرات أساسية (Essential Variables) تستوجب مراجعة الإجراء وإعادة إثبات الأداء (Requalification Demonstration) قبل تطبيقه في الفحص', 'Essential Variables requiring formal procedure revision and re-qualification demonstration before production use'),
        bt('تعديلات غير أساسية يغيرها فاحص المستوى الأول شفهياً', 'Non-essential tweaks a Level I operator can change verbally'),
        bt('لا تدخل الترددات ضمن جدول T-421', 'Frequency is excluded from Table T-421'),
        bt('يكفي تغيير اسم العميل في غلاف الإجراء', 'Changing only the cover page title suffices'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الجدول T-421 يحدد بدقة المتغيرات الأساسية التي تؤثر في كفاءة الكشف والقدرة التفصيلية؛ أي خروج عنها يتطلب إعادة إثبات على كتلة العيب المرجعية.',
        'Essential variables in ASME Sec V Table T-421 directly impact defect detectability and must be re-qualified by demonstration when altered.'
      ),
    },
    {
      id: 'q_adv3p_2',
      codeReference: 'ASNT SNT-TC-1A / ISO 9712 Level III',
      question: bt(
        'ما الوثيقة المؤسسية العليا التي يعتمدها المستوى الثالث للشركة في نظام ASNT SNT-TC-1A لتنظيم تأهيل وامتحان فاحصيها؟',
        'Under ASNT SNT-TC-1A, which foundational corporate governance document must the employer’s NDT Level III approve to govern training and exams?'
      ),
      options: [
        bt('الممارسة المكتوبة الخاصة بصاحب العمل (Employer’s Written Practice)', 'The Employer’s Written Practice'),
        bt('فاتورة شراء كتل المعايرة', 'The calibration block purchase invoice'),
        bt('دليل المستخدم السريع لشاشة الجهاز', 'The instrument’s quick-start brochure'),
        bt('بطاقة السلامة اليومية للموقع', 'The daily tailgate safety sheet'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تنص SNT-TC-1A على أن صاحب العمل يضع ممارسة مكتوبة تُحدد متطلبات التعليم والخبرة والامتحانات والرقابة ويصادق عليها المستوى الثالث المعيّن.',
        'SNT-TC-1A requires a Written Practice detailing training hours, experience, vision, and examination rules approved by the designated NDT Level III.'
      ),
    },
    {
      id: 'q_adv3p_3',
      codeReference: 'ASME Sec V / Essential Variable Audit',
      question: bt(
        'لماذا يتحقق المستوى الثالث من تغطية خطة المسح الشعاعية (Scan Plan Ray Tracing) لللحامات من نوع Double-V أو تغيرات القطر الكبيرة قبل الموافقة على الإجراء؟',
        'Why does the Level III audit ray-tracing scan plans on compound bevels (e.g., Double-V) and thick nozzles before approving a PAUT procedure?'
      ),
      options: [
        bt('للتأكد من وصول الحزمة بزوايا انعكاس ملائمة (قريبة من التعامد على وجه الشطفة وجذر اللحام) وعدم وجود مناطق ميتة دون تغطية بسبب تغيرات الهندسة والانحناء', 'To verify specular/near-perpendicular beam impingement along every fusion face and root without uninspected geometric shadow zones'),
        bt('لتحديد لون طلاء المسبار المطلوب', 'To match wedge acrylic dye color to the paint spec'),
        bt('لحساب سرعة إنترنت المختبر لنقل الملفات', 'To compute office broadband upload bandwidth'),
        bt('للاستغناء عن فحص كتلة المعايرة الأساسية تماماً', 'To eliminate calibration blocks altogether'),
      ],
      correctIndex: 0,
      explanation: bt(
        'إن لم ينعكس الشعاع بزاوية مناسبة على وجه الصهر، يفشل PAUT تماماً في كشف قصور الانصهار المستوي رغم وضوح الشاشة.',
        'Planar fusion-face flaws reflect directionally; rigorous ray-tracing verifies beam perpendicularity and double-skip reach across full weld volume.'
      ),
    },
  ],

  mod_adv_3_pod_arbitration: [
    {
      id: 'q_adv3pod_1',
      codeReference: 'ASME VIII App. 7.5.5 / ECA Defect Sizing vs POD',
      question: bt(
        'ماذا يمثل منحنى POD (Probability of Detection) وعتبة a₉₀/₉₅ عند استبدال التصوير الإشعاعي بالـ PAUT/TOFD الهندسي؟',
        'In Fracture-Mechanics-based NDT qualification (e.g., ASME Sec VIII Div. 2 / BS 7910), what does the a₉₀/₉₅ POD metric define?'
      ),
      options: [
        bt('أصغر حجم عيب يمتلك احتمال كشف لا يقل عن 90% بمستوى ثقة إحصائي 95%؛ ويجب أن يكون أصغر بهامش آمن من الحجم الحرج لعدم الكسر', 'The minimum flaw size detected with ≥90% probability at 95% statistical confidence—which must stay safely below critical ECA flaw height'),
        bt('عدد الأفلام المحروقة في الغرفة المظلمة خلال 90 دقيقة', 'Number of darkroom film rejects over 90 minutes'),
        bt('نسبة الفولاذ في سبيكة الفولاذ المقاوم للصدأ', 'Stainless alloy iron concentration'),
        bt('سعر ساعة فني المستوى الثالث في العقود البحرية', 'Contractual day-rate for Level III supervisors'),
      ],
      correctIndex: 0,
      explanation: bt(
        'لا وجود لاحتمال كشف 100%؛ تقيس اختبارات احتمال الكشف (POD) محجوبة المعالم في كتل الاختبار أصغر عيب مضمون الكشف لتصميم فترات الفحص الآمنة قبل الانهيار.',
        'No NDE method has 100% detection; blind performance trials establish a₉₀/₉₅ so fracture mechanics engineers can guarantee flaws are caught before critical rupture.'
      ),
    },
    {
      id: 'q_adv3pod_2',
      codeReference: 'ASME Sec VIII Div. 1 Code Case 2235 / Div. 2',
      question: bt(
        'في التحكيم الهندسي بين التصوير الإشعاعي (RT) و PAUT/TOFD وفق ASME VIII Code Case 2235، متى يتفوق الـ PAUT/TOFD وتُعتمد معايير القبول البديلة المعتمدة على الميكانيكا؟',
        'Under ASME VIII Code Case 2235 / Sec VIII fracture-mechanics ultrasonic acceptance criteria, why is PAUT/TOFD uniquely effective over RT for planar cracks?'
      ),
      options: [
        bt('لأن التصوير الإشعاعي قد يفوّت الشقوق الضيقة غير المحاذية لاتجاه الأشعة في الجدران السميكة ولا يقيس ارتفاع العيب (Through-Wall Height)، بينما يقيسه TOFD/PAUT ثلاثي الأبعاد لتقييمه وفق جداول الطول والارتفاع', 'Because tight planar fusion cracks misaligned with the X-ray beam vanish on thick-wall RT (which also lacks height sizing), whereas PAUT/TOFD captures and height-sizes planar flaws against fracture-mechanics limits'),
        bt('لأن RT لا يصور المعادن الحديدية نهائياً', 'Because RT cannot image steel alloys at all'),
        bt('لأن PAUT يتجاهل وجود الشقوق تماماً ويركز على المسامية', 'Because PAUT intentionally ignores planar cracks'),
        bt('لأن كود ASME يلزم إزالة الـ PWHT إذا استُخدم PAUT', 'Because using PAUT eliminates required PWHT'),
      ],
      correctIndex: 0,
      explanation: bt(
        'في السماكات الكبيرة (>50 mm) تفوق حساسية الموجات فوق الصوتية المشفرة و TOFD للعيوب المستوية الضيقة التصويرَ الإشعاعي بمراحل، وتتيح التقييم الهيكلي بالارتفاع والعمق.',
        'On thick pressure-vessel seams, oblique lack-of-fusion cracks parallel to bevels frequently escape RT yet produce crisp diffracted/specular ultrasonic signals.'
      ),
    },
    {
      id: 'q_adv3pod_3',
      codeReference: 'ISO 9712 / Arbitration Between Divergent NDE Calls',
      question: bt(
        'إذا اختلف فريقا PAUT (مقاول وطرف ثالث) على مؤشر داخلي، أحدهما يقول "جيب هندسي لجذر اللحام" والآخر يقول "قصور انصهار بيني LOF"، كيف يحسم المستوى الثالث النزاع؟',
        'When a contractor Level II calls a signal a "geometric root contour echo" while a third-party auditor calls it "root Lack of Fusion (LOF)", how does Level III arbitrate?'
      ),
      options: [
        bt('توقيع المسار الصوتي على رسم هندسي دقيق بمقياس 1:1 للوصلة ومطابقة ملف B/S/TOFD الخام من الجانبين والانحراف الدوراني أو استخدام TFM الموضعي قبل إصدار حكم نهائي بالقطع أو القبول', 'Audit raw encoded multi-group S/TOFD data from both sides, overlay exact 1:1 weld prep geometry, perform rotational skew / TFM verification, and document objective evidence before disposition'),
        bt('رمي عملة نقدية أو اختيار التقرير الأقل تكلفة', 'Accept whichever report lowers project cost'),
        bt('إجبار الطرفين على حذف التقريرين دون فحص إضافي', 'Delete both records without re-examination'),
        bt('طلاء الوصلة وتأجيل النزاع لبعد الاختبار الهيدروستاتيكي', 'Paint over the weld and wait until after hydrotest'),
      ],
      correctIndex: 0,
      explanation: bt(
        'توثيق الإحداثيات السطحية والعمق (Index Offset & True Depth) عبر التخطيط 1:1 وإشارة الـ TOFD الطرفية والجانب المعاكس يحسم علمياً الفرق بين هندسة الجذر والعيب المستوي.',
        'Rigorous raw-data overlay onto true weld cross-section drawings combined with TOFD phase-reversal checks provides objective physical proof rather than opinion.'
      ),
    },
  ],

  mod_weld_2_met: [
    {
      id: 'q_w2met_1',
      codeReference: 'IIW CEV / EN 1011-2 Weldability',
      question: bt(
        'إذا أظهر حساب الكربون المكافئ القياسي IIW CEV لسبيكة فولاذية قيمة تساوي 0.56، فما الدلالة الميتالورجية الفورية؟',
        'If an MTR chemical analysis produces an IIW Carbon Equivalent (CEV) of 0.56, what metallurgical implication follows?'
      ),
      options: [
        bt('قابلية عالية لتكوّن المارتنسيت الهش في منطقة HAZ وارتفاع خطر التشقق البارد الهيدروجيني، مما يفرض تسخيناً مسبقاً صارماً وأقطاب H4 منخفضة الهيدروجين', 'High HAZ hardenability and cold hydrogen cracking susceptibility—requiring controlled preheat, interpass limits, and extra-low-hydrogen H4 consumables'),
        bt('إمكانية لحامه بالماء دون أي تسخين مسبق أو عناية بالهيدروجين', 'Zero hardenability—allowing freezing-weather welding with wet cellulosic rods'),
        bt('تحول الفولاذ الكربوني إلى أوستنيتي مستقر عند الغرفة', 'Full stabilization into non-hardenable austenite'),
        bt('عدم الحاجة لأي فحص NDT بعد اللحام', 'Exemption from all post-weld NDT'),
      ],
      correctIndex: 0,
      explanation: bt(
        'عند تجاوز CEV عتبة ~0.43–0.45 تتصلد منطقة HAZ بالتبريد السريع وتتطلب ضبط معدل التبريد بالتسخين المسبق وحفظ الهيدروجين.',
        'Above ~0.45 CEV, rapid weld cooling produces crack-sensitive HAZ martensite unless preheat slows cooling rates and promotes hydrogen effusion.'
      ),
    },
    {
      id: 'q_w2met_2',
      codeReference: 'ASME Sec IX QW-163 / Guided Bend Acceptance',
      question: bt(
        'في شهادة تأهيل إجراء لحام ASME IX (PQR)، ما أكبر طول مسموح لشقّ مفتوح على السطح المحدب لعينة الثني الموجه (Guided Bend Specimen)؟',
        'Per ASME Section IX QW-163, what is the maximum allowable open discontinuity length on the convex surface of a PQR guided bend specimen?'
      ),
      options: [
        bt('3.2 مم (1/8 بوصة) في أي اتجاه على السطح المحدب', '3.2 mm (1/8 in.) measured in any direction on the convex surface'),
        bt('12.5 مم (1/2 بوصة)', '12.5 mm (1/2 in.)'),
        bt('25 مم على طول جذر اللحام', '25 mm along the weld centerline'),
        bt('يُقبل أي شقّ طالما لم تنكسر العينة إلى نصفين', 'Any crack length passes unless the specimen breaks cleanly into two halves'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يُعد بند QW-163 قاطعاً: أي فتحة عيب تتعدى 3.2 mm (باستثناء شقوق الزوايا غير المرتبطة بعيب صهر) تُرسب اختبار PQR بالكامل.',
        'ASME IX QW-163 rejects any guided bend specimen containing an open flaw >3.2 mm (1/8 in.), regardless of tensile strength passing.'
      ),
    },
    {
      id: 'q_w2met_3',
      codeReference: 'AWS A4.2 / Stainless & Duplex Ferrite Control',
      question: bt(
        'لماذا يُشترط عادةً بقاء رقم الفيريت (Ferrite Number) بين 3 و 8 FN في لحام الفولاذ الأوستنيتي المقاوم للصدأ 308L/316L؟',
        'Why is delta-ferrite controlled within ~3–8 FN in austenitic 308L/316L stainless steel weld deposits?'
      ),
      options: [
        bt('لأن القليل من الدلتا-فيريت يذيب الشوائب ويمنع التشقق الساخن أثناء التجمد (Hot Cracking)، بينما الإفراط فيه يسبب هبوط المتانة وتحوله إلى طور سيجما الهش عند التسخين', 'Trace delta-ferrite dissolves sulfur/phosphorus to prevent solidification hot cracking, while excessive ferrite degrades cryogenic toughness and transforms to brittle Sigma phase at elevated service'),
        bt('لزيادة المغناطيسية لتسهيل حمل الأنبوب بالرافعات المغناطيسية', 'To maximize ferromagnetism for electromagnetic lifting cranes'),
        bt('لتحويل الفولاذ المقاوم للصدأ إلى فولاذ كربوني رخيص', 'To reduce alloy nickel to carbon steel levels'),
        bt('لتغيير لون اللحام إلى الأزرق الدائم', 'Purely to turn the bead bright blue'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الموازنة الدقيقة في مخطط WRC-1992 تحمي اللحام من تشققات التجمد عند 0 FN ومن هشة طور سيجما وتآكل الأوستنيت فوق 10–12 FN.',
        'WRC-1992 ferrite balancing avoids zero-ferrite hot solidification cracks while preventing high-ferrite embrittlement.'
      ),
    },
  ],

  mod_weld_2_codes: [
    {
      id: 'q_w2cod_1',
      codeReference: 'API 1104 Clause 10.2 / Crack Repair Policy',
      question: bt(
        'ما الموقف التنظيمي لكود خطوط الأنابيب API 1104 تجاه إصلاح الشقوق (Cracks) المكتشفة في وصلات اللحام؟',
        'Under API 1104 Section 10, how are weld cracks treated regarding repair eligibility?'
      ),
      options: [
        bt('تُقطع الوصلة كاملةً (Cut-Out) ما لم تأذن الشركة المالكة صراحة بإصلاحها ووفق إجراء إصلاح مؤهل منفصل (Qualified Repair Procedure)', 'The weld must be completely cut out UNLESS repair is explicitly authorized by the Company using a separately qualified Repair Procedure'),
        bt('يسمح لكل لحّام بحفر وإصلاح أي شقّ حتى 5 مرات بنفس الإجراء العادي', 'Any welder may repair cracks up to 5 times under the original production WPS'),
        bt('تُترك الشقوق تحت 10 مم دون إصلاح في خطوط الغاز', 'Cracks shorter than 10 mm are left in service as acceptable'),
        bt('يكفي تغطيتها بطلاء إيبوكسي قبل الدفن', 'Coating cracks with epoxy waives repair'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الشقوق تمثل أعلى خطورة في خطوط الضغط؛ لذا يحظر API 1104 إصلاحها الروتيني بدون موافقة الشركة وتأهيل إجراء إصلاح مخصص.',
        'API 1104 treats cracks with extreme caution: full cylinder cut-out is default unless Company-approved under a qualified repair procedure.'
      ),
    },
    {
      id: 'q_w2cod_2',
      codeReference: 'ASME B31.3 / Multi-Cycle Repair Limits',
      question: bt(
        'لماذا تفرض مواصفات المصافي حداً أقصى لمحاولات إصلاح نفس موضع اللحام (عادةً مرتين كحد أقصى) وبنسبة طول محدودة من المحيط؟',
        'Why do process piping specs cap cumulative excavation length and restrict re-repair attempts at the same spot (typically max 2 repairs)?'
      ),
      options: [
        bt('لأن تكرار التجويف وإعادة الصهر يرفع الإجهادات المتبقية ويسبب خشونة حبيبات منطقة HAZ وانهيار متانة الصدم والصلابة المقاومة للتشقق', 'Repeated arc gouging and thermal cycling coarsen HAZ grain structure, escalate restraint tensile stresses, and destroy fracture toughness'),
        bt('لتقليل استهلاك الكهرباء في الورش فقط', 'Solely to save electricity costs'),
        bt('لأن القطر الداخلي للأنبوب يكبر 50 مم مع كل إصلاح', 'Because weld repair expands pipe bore by 50 mm'),
        bt('لمنع الأنبوب من الانصهار في ضوء الشمس', 'To protect stainless pipe from UV sunlight'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الإجهادات الموضعية وتكرار الصدمات الحرارية تتلف البنية الدقيقة لمنطقة HAZ؛ إذا فشل الإصلاح الثاني يُفرض القص الكامل واستبدال قطعة أنبوب بديلة (Pup Piece).',
        'Multiple localized thermal repair cycles embrittle the HAZ; exceeding max repair attempts mandates complete joint cut-out.'
      ),
    },
    {
      id: 'q_w2cod_3',
      codeReference: 'Excavation Pre-Weld Verification (MT/PT)',
      question: bt(
        'ما الفحص الإلزامي داخل تجويف الحفر (Excavation Groove) بعد تجليخ عيب داخلي وقبل البدء بإعادة ملئه باللحام؟',
        'Before depositing repair weld metal into an excavated crack or LOF cavity, what verification is mandatory inside the ground groove?'
      ),
      options: [
        bt('فحص التجويف بالجسيمات المغناطيسية MT أو السوائل المخترقة PT وتنظيف حواف الكربون القوسي بالكامل لإثبات الإزالة التامة لجذر العيب', 'Full grinding cleanup of arc-gouging carbon/slag followed by MT or PT proving 100% complete flaw removal prior to re-welding'),
        bt('رش ماء بارد على التجويف الساخن وتغطيته مباشرة', 'Quenching the cavity with cold water and welding immediately'),
        bt('إغلاق الحفرة بالإيبوكسي قبل اللحام فوقها', 'Filling the bottom of the cavity with epoxy putty'),
        bt('البدء باللحام مباشرة فور توقف لمبة التصوير الإشعاعي دون تنظيف', 'Welding directly over carbon-arc gouge slag'),
      ],
      correctIndex: 0,
      explanation: bt(
        'إذا بقي طرف شقّ صغير مدفوناً في قاع التجويف دون فحص MT/PT قبل اللحام، فسينتشر الشقّ من خلال معدن الإصلاح الجديد فور التبريد.',
        'Re-welding over an unverified cavity leaves residual crack tips that re-propagate straight back through the fresh repair deposit.'
      ),
    },
  ],

  mod_weld_3_eng: [
    {
      id: 'q_w3eng_1',
      codeReference: 'API RP 582 / ASME IX DMW & Buttering',
      question: bt(
        'ما الوظيفة الهندسية من ترسيب الطبقة التمهيدية المبطِّنة من سبيكة النيكل (Nickel-Based Buttering ERNiCr-3) على فوهة فولاذ Cr-Mo وإجرائها لمعالجة PWHT قبل وصلها بأنبوب فولاذ أوستنيتي مقاوم للصدأ؟',
        'In a Dissimilar Metal Weld (DMW) between Cr-Mo ferritic nozzles and austenitic piping, why apply an ERNiCr-3 nickel-alloy buttering layer BEFORE nozzle PWHT?'
      ),
      options: [
        bt('لتنفيذ المعالجة الحرارية PWHT للمعدن الفريتي دون تحسيس الأوستنيتي لاحقاً، وبناء منطقة انتقال تمنع هجرة الكربون وتخفض إجهادات التمدد الحراري المتباين', 'It allows required ferritic PWHT prior to closure welding—avoiding austenitic sensitization/sigma phase—while blocking carbon migration and bridging CTE expansion mismatch'),
        bt('لرفع نسبة الكبريت والفسفور في واجهة اللحام', 'To maximize sulfur and phosphorus content at the bond line'),
        bt('لتخفيض سرعة الصوت في الأنبوب إلى النصف', 'To halve acoustic shear velocity inside the pipe'),
        bt('لتوفير تكلفة غاز الأرجون في الورشة', 'To eliminate argon purge gas'),
      ],
      correctIndex: 0,
      explanation: bt(
        'إجراء PWHT بعد لحام الأوستنيتي يحسّسه ويخلق طور سيجما، أما التبطين التمهيدي بالنيكل قبل PWHT فيحل معضلة الحرارة ويقضي على الهجرة الكربونية وفرق التمدد.',
        'Buttering allows high-temperature ferritic PWHT before joining the austenitic pipe—protecting the stainless side and keeping the DMW weld interface ductile.'
      ),
    },
    {
      id: 'q_w3eng_2',
      codeReference: 'ASME Sec IX QW-214 / Corrosion-Resistant Overlay',
      question: bt(
        'في تأهيل بطانة مقاومة للتآكل (CRA Weld Overlay) بـ 309L + 316L على صفيحة كربونية وفق ASME IX QW-214، أين تؤخذ عينة التحليل الكيميائي المطلوبة؟',
        'Under ASME Sec IX QW-214 / QW-453 Corrosion-Resistant Weld Metal Overlay qualification, where must chemical analysis specimens be sampled?'
      ),
      options: [
        bt('عند أقل سماكة مؤهلة من السطح النهائي لإثبات بقاء التركيب الكيميائي المقاوم للتآكل (Cr/Ni/Mo) دون إفساده بالتخفيف المعدني Dilution مع القاعدة الكربونية', 'At or below the specified minimum qualified overlay thickness distance from the fusion line to verify corrosion-resistant alloy chemistry despite base-metal dilution'),
        bt('من قلب الصفيحة الكربونية الأساسية على عمق 25 مم', 'At 25 mm deep inside the carbon steel backing plate'),
        bt('من سلك اللحام غير المنصهر داخل العلبة فقط', 'From unused bare welding wire prior to arc melting'),
        bt('من غبار التجليخ المجمع على أرضية الورشة', 'From workshop floor grinding dust'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يخفف انصهار الطبقة الأولى (309L) نسبة الكروم والنيكل بدخول الحديد من الكربون (Dilution ~20–30%)؛ يضمن QW-214 الوصول لتركيب 316L النقي فوق المسافة الدنيا المطلوبة.',
        'Dilution from carbon steel melts down Cr/Ni in Layer 1; QW-214 chemical tests verify full CRA chemistry (e.g., ≥16% Cr, ≥10% Ni, ≥2% Mo) within qualified overlay depth.'
      ),
    },
    {
      id: 'q_w3eng_3',
      codeReference: 'Schaeffler / WRC-1992 Dilution Balancing',
      question: bt(
        'إذا لحمنا فولاذاً كربونياً (A36) بسلك 308L مباشرة دون الانتقال عبر 309L عالي السبائك أو ERNiCr-3، ما البنية الخطيرة المتكوّنة على طول خط الانصهار بسبب التخفيف Dilution؟',
        'If carbon steel is welded directly with standard E308L stainless filler instead of over-alloyed E309L or ERNiCr-3, what fragile microstructure forms via dilution?'
      ),
      options: [
        bt('نطاق مارتنسيت صلب وهش جداً عالي التصلد عرضة للكسر الفوري عند خط الانصهار (Fusion-Boundary Martensite)', 'Hard, brittle untempered Martensite along the weld interface prone to immediate bend/service cracking'),
        bt('ألومنيوم نقي مرن تماماً', 'Pure ductile aluminum'),
        bt('بنية نحاسية خالية من الكربون', 'Carbon-free pure copper'),
        bt('معدل فيريت مستقر بمقدار 50 FN بدون أي مارتنسيت', 'Stable 50 FN duplex ferrite with zero brittle phases'),
      ],
      correctIndex: 0,
      explanation: bt(
        'حسب مخطط Schaeffler، تخفيف E308L بحديد الكربون يسقط النقطة مباشرة في حقل المارتنسيت الهش؛ يلزم سلك غني بـ Cr/Ni مثل 309L أو سبائك النيكل لتجاوز منطقة المارتنسيت.',
        'Diluting 308L with low-alloy carbon steel pushes chemistry directly into the Schaeffler martensite zone; 309L or Ni-alloy fillers carry extra Cr/Ni buffer.'
      ),
    },
  ],

  mod_weld_3_forensic: [
    {
      id: 'q_w3for_1',
      codeReference: 'TWI / API 571 Lamellar Tearing Forensics',
      question: bt(
        'ما المظهر الميكروسكوبي والماكروسكوبي الفريد لظاهرة التمزق الصفائحي (Lamellar Tearing) تحت لحامات T و Corner السميكة، وما سببها الجوهري؟',
        'What distinctive fracture morphology and material cause characterize Lamellar Tearing beneath highly restrained T-joint or nozzle welds?'
      ),
      options: [
        bt('شقّ متدرج يشبه الدرج (Step-Like Terraced Crack) يمتد موازياً لسطح درفلة الصفيحة تحت منطقة HAZ بسبب شوائب الكبريتيد المفلطحة وضعف الليونة عبر السماكة (Through-Thickness Z-Direction Ductility)', 'A step-like terraced fracture running parallel to plate rolling planes beneath the HAZ, driven by flat MnS inclusions and poor short-transverse (Z-direction) ductility under weld shrinkage strain'),
        bt('فقاعات غازية دائرية لامعة داخل قمة التاج فقط', 'Bright spherical gas pores strictly inside the weld cap'),
        bt('تآكل أخضر ناتج عن طحالب بحرية', 'Green biological slime pitting on stainless steel'),
        bt('شقّ عرضي نتيجة استخدام قفازات ملوثة بالزيت', 'Transverse cracking caused solely by oily welder gloves'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الوقاية الأساسية في التصميم المستوى الثالث هي تحديد صلب منخفض الكبريت باختبار شد عبر السماكة ASTM A770 / EN 10164 فئة Z25/Z35 ووضع طبقة تمهيدية مبطِّنة (Buttering).',
        'Terraced cracks follow elongated MnS stringers parallel to plate faces; Level 3 prevention mandates through-thickness Z-quality steel (Z25/Z35) and buttering/groove design.'
      ),
    },
    {
      id: 'q_w3for_2',
      codeReference: 'ISO 17639 / RCFA Weld Failure Investigation',
      question: bt(
        'في تحقيق جذري لفشل كلالي (Fatigue Failure) في قاعدة دعامة أنبوب ملحومة، كيف نميز بصرياً ومجهرياً شقّ الكلال عن الكسر الهش المفاجئ (Brittle Cleavage)?',
        'During an RCFA fracture-surface audit of a failed welded nozzle lug, how is Fatigue distinguished from sudden Brittle Cleavage?'
      ),
      options: [
        bt('يُظهر الكلال خطوط شاطئ متحدة المركز (Beach Marks) ونطاقاً أملس يمتد تدريجياً من طرف اللحام أو الـ Undercut حتى منطقة الكسر النهائي الخشنة (Fast Fracture), بينما يُظهر الكسر الهش علامات شيفرون وأسطح بلورية لامعة مفاجئة', 'Fatigue displays concentric clamshell Beach Marks & striations propagating smoothly from a weld-toe stress riser to final overload, whereas brittle fracture exhibits radial Chevron ridges and sparkling cleavage facets'),
        bt('الكسر الهش يحدث دائماً على مدار 20 سنة ببطء', 'Brittle cleavage always progresses slowly over 20 years'),
        bt('الكلال لا علاقة له بتركيز الإجهاد عند حافة درز اللحام (Weld Toe)', 'Fatigue never initiates at sharp weld-toe undercut'),
        bt('التمييز مستحيل إلا عبر اختبار بريسلي للأملاح', 'Only Bresle salt patches distinguish fatigue from cleavage'),
      ],
      correctIndex: 0,
      explanation: bt(
        'خطوط الشاطئ (Beach Marks) تسجل مراحل توقف وتغير الأحمال الدورية على مدار آلاف الدورات قبل اللحظة النهائية التي يتبقى فيها مقطع صغير ينكسر فجأة.',
        'Macroscopic beach marks trace cyclic crack progression outward from toe undercuts, allowing forensic engineers to separate service fatigue from cold overload.'
      ),
    },
    {
      id: 'q_w3for_3',
      codeReference: 'ASME Sec IX / Weld Repair & Code Arbitration',
      question: bt(
        'في نزاع حول تشققات دقيقة تحت اللحام بعمق 2 mm متجهة عمودياً داخل HAZ لفولاذ P11 بعد 36 ساعة من التبريد مع قساوة محلية 340 HV10، ما التشخيص الأرجح؟',
        'Sub-surface underbead cracks discovered 36 hours post-welding in a hardened (340 HV10) Cr-Mo HAZ indicate which root failure mechanism?'
      ),
      options: [
        bt('التشقق البارد المتأخر المستحث بالهيدروجين (Hydrogen-Induced Cold Cracking - HICC) الناتج عن اجتماع الهيدروجين المنتشر والبنية الصلبة وإجهادات الشد', 'Delayed Hydrogen-Induced Cold Cracking (HICC) triggered by the lethal triad: diffusible hydrogen + hard untempered martensite + tensile restraint'),
        bt('تآكل جلفاني بحري في مياه الخليج', 'Marine galvanic corrosion'),
        bt('تحول الأوستنيت في سبيكة ألومنيوم 6061', 'Aluminum 6061 age-hardening distortion'),
        bt('توسع حراري أثناء اختبار صبغة الطلاء', 'Paint-thickness calibration drift'),
      ],
      correctIndex: 0,
      explanation: bt(
        'اجتماع الثلاثي: هيدروجين منتشر، صلالة >300 HV (مارتنسيت)، وإجهادات التقييد مع التأخير الزمني 24–72 ساعة هي بصمة HICC الصريحة.',
        'The classic time delay (24–72 hr), underbead HAZ path, and 340 HV hardness pinpoint Hydrogen-Induced Cold Cracking.'
      ),
    },
  ],

  mod_pwht_2_alloys: [
    {
      id: 'q_pwht2a_1',
      codeReference: 'AWS D10.10 / WRC Bulletin 452',
      question: bt(
        'ما الهدف الفيزيائي من توسيع عرض نطاق التسخين (Heated Band HB = SB + Hi·√[Rt]) في المعالجة الحرارية الموضعية للأنابيب وفق WRC-452؟',
        'Why does WRC-452 / AWS D10.10 size the local Heated Band width using HB = SB + Hi·√(R·t)?'
      ),
      options: [
        bt('لتقليل انحناء الجدار القطري الناتج عن فرق التمدد الحراري المفاجئ ومنع توليد إجهادات شد متبقية وتشوه دائري حول حافة التسخين', 'To widen the axial thermal transition enough to prevent localized radial bending stresses, plastic distortion, and re-introduced residual stresses'),
        bt('لرفع حرارة منتصف اللحام فوق نقطة الانصهار 1500°C', 'To melt the weld cap above 1500°C'),
        bt('لاستبدال المزدوجات الحرارية بالكامل', 'To eliminate thermocouples completely'),
        bt('لسرعة التبريد المباشر برش الماء السريع', 'To facilitate sudden water-quench cooling'),
      ],
      correctIndex: 0,
      explanation: bt(
        'التدرج الحراري المفاجئ عبر مسافة محورية قصيرة يحصر المعدن المتمدد ضد بارد مجاور؛ توسيع HB والعزل يتدرج بالانحناء فيمنع الإجهادات المتبقية والتشوه.',
        'Sharp axial temperature drops induce shell bending moments proportional to √(Rt); proper heated and gradient bands attenuate bending stresses safely.'
      ),
    },
    {
      id: 'q_pwht2a_2',
      codeReference: 'ASME B31.3 Table 331.1.1 / P-No. 15E (Grade 91)',
      question: bt(
        'كيف يؤثر ارتفاع مجموع محتوى النيكل والمنجنيز (Ni + Mn) في معدن لحام Grade P91 (9Cr-1Mo-V) على حرارة المعالجة الحرارية PWHT؟',
        'How does higher Ni + Mn alloy content in Grade 91 (P-No. 15E) weld consumables impact safe PWHT soak temperature?'
      ),
      options: [
        bt('يخفض درجة التحول الحرجة الدنيا Ac1 بشكل ملموس، ما يضيق نافذة الأمان ويستلزم ضبط سقف النقع عند 760–775°C لتفادي التحول الأوستنيتي الجزئي المدمر لمقاومة الزحف', 'It significantly depresses the lower critical transformation temperature Ac1, compressing the safe PWHT ceiling (~760–775°C) to avoid catastrophic partial re-austenitization'),
        bt('يرفع نقطة الانصهار إلى 2200°C', 'It pushes steel melting temperature to 2200°C'),
        bt('يسمح بتبريد P91 بدون أي معالجة حرارية نهائياً', 'It eliminates PWHT requirement on thick P91 headers'),
        bt('يحول المادة إلى تيتانيوم خالص', 'It converts P91 into Grade 2 titanium'),
      ],
      correctIndex: 0,
      explanation: bt(
        'عناصر الأوستنيت مثل Ni و Mn تخفض Ac1 في فولاذ P91 أحياناً لقرب 785–800°C؛ ولذلك يقيد الكود Ni+Mn في سلك اللحام بـ ≤ 1.50% (يفضل ≤ 1.0%) ويمنع تجاوز السقف الحراري.',
        'Ni and Mn are austenite stabilizers that pull P91 Ac1 downward; ASME limits Ni+Mn in filler wires and strictly caps soak ceilings to protect creep rupture strength.'
      ),
    },
    {
      id: 'q_pwht2a_3',
      codeReference: 'AWS D10.10 Sec 5.2 (Convection & Thermal Sink)',
      question: bt(
        'لماذا يجب تقسيم سخانات PWHT إلى مناطق تحكم مستقلة (Top & Bottom Control Zones) وسد طرفي الأنبوب الأفقي كبير القطر بالداخل؟',
        'Why does AWS D10.10 mandate multi-zone circumferential control (Top/Bottom) and internal pipe baffles on horizontal large-bore PWHT?'
      ),
      options: [
        bt('لمنع تيارات الحمل الحراري الصاعدة (Chimney/Convection Effect) من تسخين أعلى الأنبوب (الساعة 12) وإيقاف التسخين بينما قاعه (الساعة 6) لم يبلغ حرارة النقع بعد', 'To counter buoyancy-driven thermal stratification that overheats the 12 o’clock crown while leaving the 6 o’clock bottom under-soaked and brittle'),
        bt('لزيادة ضغط الغاز داخل الأنبوب أثناء اللحام', 'To pressurize the pipe during heat soak'),
        bt('لجعل قاع الأنبوب أبرد من السقف بـ 150°C عمداً', 'To deliberately cool 6 o’clock by 150°C'),
        bt('لإلغاء استخدام العزل الصخري تماماً', 'To skip mineral wool insulation blankets'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الهواء الساخن يصعد لأعلى الأنبوب مسبباً فرقاً قد يتعدى 80°C بين 12 و 6 o’clock؛ التحكم المنفصل بالمنطقة السفلية وسد التيار الهوائي يضمنان تجانس النقع.',
        'Internal natural convection carries heat up to 12 o’clock; independent lower-quadrant heater power and end baffles restore circumferential uniformity.'
      ),
    },
  ],

  mod_pwht_2_verification: [
    {
      id: 'q_pwht2v_1',
      codeReference: 'ASME VIII UCS-85 / Simulated Coupon Hours',
      question: bt(
        'وفق قاعدة ASME VIII Div. 1 UCS-85، ما الحد الأدنى من ساعات المعالجة الحرارية التراكمية الذي يجب أن تخضع له عينات الاختبار الميكانيكي (Simulated Coupons) مقارنة بالوعاء المنتج؟',
        'Per ASME VIII Div. 1 UCS-85, what minimum proportion of aggregate production/repair PWHT holding time must test material coupons simulate?'
      ),
      options: [
        bt('80% على الأقل من إجمالي زمن النقع الفعلي الذي سيتعرض له الوعاء أثناء التصنيع والإصلاحات المجمعة', 'At least 80% of the aggregate total soak time at temperature experienced by the production vessel'),
        bt('10% فقط من زمن النقع الكلي', 'Only 10% of actual vessel soak hours'),
        bt('عينات الاختبار المعيارية (Coupons) لا يشترط توافق زمنها مع الوعاء', 'Coupon soak hours have no relation to vessel hours'),
        bt('500% ضعف الزمن دائماً', 'Strictly 500% of vessel hours'),
      ],
      correctIndex: 0,
      explanation: bt(
        'يمنع شرط الـ 80% في UCS-85 تليين الوعاء وهبوط مقاومة الشد والخضوع تحت الحد التصميمي نتيجة تكرار دورات المعالجة دون محاكاتها مخبرياً.',
        'UCS-85’s 80% cumulative thermal budget gate ensures prolonged shop and field PWHT cycles do not soften base steel below design UTS.'
      ),
    },
    {
      id: 'q_pwht2v_2',
      codeReference: 'Hollomon-Jaffe / Larson-Miller Tempering Parameter',
      question: bt(
        'كيف تُستخدم معادلة معامل التطبيع TP = T(K) · (20 + log₁₀ t_hr) عملياً من قِبل مهندس الميتالورجيا؟',
        'How is the Hollomon-Jaffe Tempering Parameter TP = T(K) · (C + log₁₀ t) applied practically during PWHT engineering?'
      ),
      options: [
        bt('لمقارنة التكافؤ الميتالورجي بين دورات نقع مختلفة الحرارة والزمن وضبط الميزانية الحرارية التراكمية لمنع ضعف المتانة Over-tempering', 'Calculating metallurgical equivalence across differing soak temperature/time cycles to track cumulative tempering without losing yield strength'),
        bt('لحساب مسافة المزدوجات الحرارية بالسنتيمتر', 'Measuring thermocouple spacing in centimeters'),
        bt('لضبط سرعة حفر الجارنت في طلاء الإيبوكسي', 'Selecting garnet blast grit size'),
        bt('لحساب تيار النير المغناطيسي بالتيار المتردد', 'Sizing AC yoke magnetic current'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الجمع اللوغاريتمي للزمن والخطي للحرارة المطلقة (K) يكشف حساسية التطبيع الشديدة لدرجة الحرارة ويسمح بتبديل دورة منخفضة الحرارة بزمن أطول بدقة.',
        'Because time enters logarithmically while absolute temperature enters linearly, TP provides exact metallurgical trade-offs across alternative thermal schedules.'
      ),
    },
    {
      id: 'q_pwht2v_3',
      codeReference: 'ASTM E1351 / Field Metallographic Replication',
      question: bt(
        'أي دلائل مجهرية يبحث عنها المختص عند قراءة نسخة ميتالوجرافية ميدانية (FMR Replica) لمفصل أنبوب بخار ساخن من سبيكة Cr-Mo؟',
        'Which high-temperature microstructural degradation stages are tracked via Field Metallographic Replication (ASTM E1351) on Cr-Mo steam piping?'
      ),
      options: [
        bt('تحلل وتكروي الكربيدات (Carbide Spheroidization) ونمو فجوات الزحف المصطفة وتشققات حدود الحبيبات (Neubauer Creep Cavitation)', 'Carbide spheroidization, coarsening, oriented creep cavity formation, and grain-boundary micro-fissuring (Neubauer damage classes)'),
        bt('سمك طبقة الطلاء الإيبوكسي بالملليمتر فقط', 'Dry film paint thickness in millimeters'),
        bt('نسبة الأملاح الذائبة وفق اختبار بريسلي', 'Water-soluble Bresle salt conductivity'),
        bt('تركيز غاز الهيليوم في اختبار التفريغ', 'Vacuum hood helium background ppm'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تسمح تقنية FMR بفحص البنية المجهرية بدقة الميكرون دون قطع الأنبوب، لتحديد مرحلة عمر الزحف المتبقي قبل نشوء شقوق مرئية.',
        'Non-destructive acetate replication resolves micron-level creep cavities on grain boundaries long before macro-cracks appear on UT or MT.'
      ),
    },
  ],

  mod_pwht_3_exemptions: [
    {
      id: 'q_pwht3ex_1',
      codeReference: 'ASME Sec IX QW-290 / Temper-Bead Principles',
      question: bt(
        'كيف ينجح إجراء اللحام بالطبقة المطبّعة (Controlled-Deposition / Temper-Bead QW-290) في تنعيم وتحسين منطقة HAZ دون تسخين في الفرن؟',
        'How does Controlled-Deposition / Temper-Bead welding (ASME IX QW-290) refine and temper HAZ microstructure without furnace heating?'
      ),
      options: [
        bt('بتحكم صارم في زيادة الدخل الحراري من الطبقة الأولى إلى الثانية بنسبة محددة بحيث تخترق أيزوثيرمات 600–680°C الطبقة الأولى وتُطَبّع مارتنسيتها الهش أثناء الترسيب', 'By precisely stepping up layer-to-layer heat-input ratios so Layer 2’s thermal cycle heats Layer 1’s hard HAZ into the ~600–680°C tempering range without re-austenitizing parent steel'),
        bt('برش الأسياخ بماء بارد بين التمريرات', 'Water-quenching passes immediately after arc break'),
        bt('بإلغاء التسخين المسبق واستخدام تيار منخفض دائماً في آخر تمريرة', 'Skipping preheat and dropping amps on every pass arbitrarily'),
        bt('بصهر الجدار الخلفي بالكامل بعد التبريد', 'Remelting the root from inside at ambient temperature'),
      ],
      correctIndex: 0,
      explanation: bt(
        'تعتمد آلية QW-290 على تراكب 50% ونسبة الدخل الحراري المتصاعدة بين الطبقات؛ أي خلل في ذلك يترك مارتنسيت صلب غير مطبع.',
        'Precise bead overlap and ascending heat-input ratios align the sub-critical tempering isotherm precisely onto the prior HAZ boundary.'
      ),
    },
    {
      id: 'q_pwht3ex_2',
      codeReference: 'NBIC Part 3 Supplement / Environmental Exclusions',
      question: bt(
        'في أي بيئة تشغيلية يُمنع غالباً استبدال PWHT التقليدي بإجراء Temper Bead Welding طبقاً لممارسات المصافي و NBIC؟',
        'In which process service is replacing conventional thermal PWHT with Temper-Bead welding typically PROHIBITED?'
      ),
      options: [
        bt('الخدمات المسببة للتشقق التآكلي الإجهادي كالصودا الكاوية والأمين (Caustic / Amine / Wet H2S Severe SCC) لأن Temper Bead لا يزيل الإجهادات المتبقية الإجمالية', 'Environmental stress-corrosion services (Amine, Caustic, Carbonates) because temper-bead lowers hardness ONLY and does NOT relieve bulk tensile residual stresses'),
        bt('خطوط الهواء المضغوط النظيف عند حرارة 25°C', 'Low-pressure ambient compressed instrument air'),
        bt('أوعية تخزين مياه الإطفاء العذبة', 'Atmospheric fresh fire-water storage tanks'),
        bt('هياكل السلالم والدرابزين الثانوية', 'Non-pressurized walkway handrails'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الإجهادات الشدية المتبقية هي الوقود الرئيسي لتشقق الأمين والصودا الكاوية؛ لذا فإن تقليل الصلابة وحده بالـ Temper Bead لا يكفي للحماية في تلك الخدمات.',
        'Alkaline/Amine SCC requires bulk tensile stress below threshold levels; only thermal PWHT relaxes global weldment residual stress.'
      ),
    },
    {
      id: 'q_pwht3ex_3',
      codeReference: 'ASME Sec IX QW-290 / Surface Toe Beads',
      question: bt(
        'عند تنفيذ آخر طبقة تغطية في إجراء Temper Bead لإزالة تأثير التصلد عند حافة درز اللحام (Weld Toe)، ما القاعدة التنظيمية الحاكمة؟',
        'How is the hard un-tempered HAZ at the outer weld cap toes prevented in a Temper-Bead repair procedure?'
      ),
      options: [
        bt('إبقاء التمريرة الأخيرة بعيدة بمسافة محددة (مثل ≥ 3 mm) عن حافة المعدن الأساسي أو إزالة الطبقة المضحّاة السطحية بالتجليخ بعد انتهاء اللحام (Half-Bead / Sacrificial Layer)', 'Stopping temper passes short of bare base metal (leaving ≥ 3 mm toe buffer) or grinding off the sacrificial surface tempering layer per qualified PQR'),
        bt('توسيع الخرزة الأخيرة قدر الإمكان خارج حافة التجويف على المعدن البارد', 'Spreading final cap weaves broadly onto cold un-tempered parent steel'),
        bt('ترك خبث اللحام مغطياً التاج للأبد', 'Leaving welding slag permanently on the weld cap'),
        bt('طرق التاج بمطرقة هوائية بقوة عالية بعد التبريد فقط', 'Cold-peening with a sledgehammer only'),
      ],
      correctIndex: 0,
      explanation: bt(
        'وضع خرزة سطحية مباشرة على المعدن الأساسي دون خرزة فوقها لتطبيعها يُنشئ خطاً رفيعاً هشاً من المارتنسيت عند حافة درز اللحام يبدأ منه الكلال والتشقق.',
        'Any final bead fusing raw parent metal without a subsequent tempering pass leaves untempered HAZ martensite right at the high-stress weld toe.'
      ),
    },
  ],

  mod_pwht_3_damage: [
    {
      id: 'q_pwht3d_1',
      codeReference: 'API RP 934-A (X-bar & J-Factor Purity)',
      question: bt(
        'في مواصفات مفاعلات الهدرجة 2.25Cr-1Mo وفق API RP 934-A، ما الغرض من تقييد معامل بروسكاتو (X-bar ≤ 15 ppm) ومعامل واتانابي (J ≤ 100)؟',
        'Under API RP 934-A, why are Bruscato X-bar (≤ 15 ppm) and Watanabe J-Factor (≤ 100) rigidly enforced on 2.25Cr-1Mo reactor steels?'
      ),
      options: [
        bt('الحد من شوائب P و Sn و Sb و As التي تهاجر لحدود الحبيبات في نطاق 370–570°C مسببة تقصف التطبيع (Temper Embrittlement) وخطر الكسر الهش عند البرودة', 'Limiting trace P, Sn, Sb, and As tramp elements that segregate to grain boundaries during 370–570°C service, preventing Temper Embrittlement and cold startup brittle fracture'),
        bt('تحسين لون الطلاء الخارجي للمفاعل', 'Improving exterior high-temp aluminum paint gloss'),
        bt('زيادة نسبة الكربون لرفع الصلابة فوق 40 HRC', 'Raising weld metal hardness above 40 HRC'),
        bt('خفض التوصيل الكهربائي خلال اختبار التيارات الدوامية', 'Lowering eddy current conductivity for testing'),
      ],
      correctIndex: 0,
      explanation: bt(
        'انخفاض الشوائب في X-bar و J-Factor واختبار Step-Cooling يحافظ على لدونة حدود الحبيبات طوال عمر المفاعل الذي يتجاوز 25 عاماً.',
        'Controlling tramp chemistry prevents grain-boundary embrittlement shift (ΔvTr54) so hydroprocessing reactors stay ductile during cold shutdowns and hydrotests.'
      ),
    },
    {
      id: 'q_pwht3d_2',
      codeReference: 'API RP 571 (Reheat / Stress-Relief Cracking)',
      question: bt(
        'ما الشروط الثلاثية التي تُحدث "تشققات إعادة التسخين" (Stress-Relief / Reheat Cracking) داخل منطقة HAZ الخشنة في سبائك Cr-Mo-V أو بعض السبائك المقاومة؟',
        'What combination triggers Stress-Relief (Reheat) Cracking in coarse-grained HAZs during PWHT of Cr-Mo-V or stabilized austenitic alloys?'
      ),
      options: [
        bt('تصلب حبيبات داخلية بالترسيب أثناء التسخين نحو ~550–700°C بحيث تتركز إجهادات الاسترخاء كاملة على حدود حبيبات أضعف لا تستطيع الزحف فتتشقق بينياً', 'Precipitation hardening of grain interiors around 550–700°C forces thermal relaxation strain exclusively onto weakened grain boundaries, causing intergranular tearing'),
        bt('التبريد داخل الفرن لمدة 48 ساعة في درجة 20°C', 'Ambient 20°C furnace storage for 48 hours'),
        bt('استخدام أسلاك نقية جداً منخفضة الكربون والسبائك في الفولاذ الطري', 'Welding ultra-pure mild low-carbon sheet steel'),
        bt('زيادة سماكة العزل الخارجي إلى 150 مم', 'Wrapping overly thick mineral wool insulation'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الفولاذ المحتوي على فاناديوم أو تيتانيوم أو كولومبيوم يترسب داخل الحبيبات عند حرارة PWHT فتقسو الحبة من الداخل وتنفتح الحدود الحبيبية؛ لذا يجب فحص UT/MT بعد PWHT واختيار سلك وتجهيز مناسبين.',
        'Intra-granular carbide precipitation stiffens grains faster than residual stress can relax, concentrating creep strain at grain boundaries until intergranular fissures open.'
      ),
    },
    {
      id: 'q_pwht3d_3',
      codeReference: 'EPRI / ASME B31.1 Grade 91 Ac1 Overshoot',
      question: bt(
        'إذا تعطل متحكم التسخين أثناء PWHT لوصلة بخار رئيسية P91 وتجاوزت الحرارة Ac1 لتصل 845°C لمدة 30 دقيقة ثم بردت، لماذا لا يكفي إعادة التطبيع عند 760°C وحدها؟',
        'If a Grade 91 (P91) steam weldment accidentally spikes to 845°C (exceeding Ac1) for 30 min during local PWHT, why will a simple 760°C re-temper NOT restore safe creep life?'
      ),
      options: [
        bt('لأن تجاوز Ac1 أحلّ جزءاً من الرواسب المقوية وكون أوستنيت جديد غير متجانس ومارتنسيت هش لا تنصلح بنيته للزحف إلا بإعادة المعالجة الكاملة Normalize (~1050°C) + Temper أو قص واستبدال الوصلة', 'Exceeding Ac1 partially dissolves strengthening precipitates and forms fresh untempered martensite with degraded creep life—requiring full 1040–1080°C re-normalization + temper or full cut-out/replacement'),
        bt('لأن الـ 760°C تصهر سبيكة الفولاذ تماماً', 'Because 760°C melts Grade 91 steel'),
        bt('الوصلة تعود ممتازة إذا أعيد التسخين إلى 600°C لمدة 5 دقائق', 'Five minutes at 600°C restores 100% original design life'),
        bt('يكفي طلاء الوصلة بطلاء حراري فضي', 'Brushing high-temp silver paint fixes the microstructure'),
      ],
      correctIndex: 0,
      explanation: bt(
        'الانحراف فوق Ac1 في Grade 91 يُنهي توازن بنية MX النانوية المسؤولة عن مقاومة الزحف عند 600°C؛ الاستمرار دون قص أو تطبيع كامل ينتج عنه فشل مبكر من النوع Type IV.',
        'Partial re-austenitization permanently degrades P91 creep rupture strength unless erased by full austenitization (normalizing) + tempering or cutout replacement.'
      ),
    },
  ],
};
