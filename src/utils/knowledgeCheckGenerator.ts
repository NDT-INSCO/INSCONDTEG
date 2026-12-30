import type { BookPage } from '../data/ndeTextbookTypes';
import { latexToPlainText } from './latex';
import { MistakeSimSpec } from '../data/ndeEd';
import { Language } from '../types';

export interface KnowledgeCheckQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
  optionFeedbackAr?: string[];
  optionFeedbackEn?: string[];
  mistakeSim?: MistakeSimSpec;
  conceptTagAr: string;
  conceptTagEn: string;
  /**
   * Optional LaTeX for the governing formula. The question *text* keeps a readable
   * projection (`latexToPlainText`) so a copy/paste or a screen reader never gets
   * `\frac{...}`; the quiz panel typesets this field with KaTeX.
   */
  formulaLatex?: string;
}

// Curated high-precision technical question bank mapped by textbook discipline & page numbers
const CURATED_PAGE_QUESTIONS: Record<string, KnowledgeCheckQuestion[]> = {
  // --- Ultrasonic Testing (UT) ---
  'ut_p1': [
    {
      id: 'ut-q1-1',
      questionAr: 'ما هو التردد المعتمد عادة للأمواج فوق الصوتية في الفحوصات الهندسية اللاإتلافية (NDT)؟',
      questionEn: 'What is the standard frequency range for ultrasonic non-destructive testing (NDT)?',
      optionsAr: ['أقل من 20 هرتز (تحت صوتي)', 'بين 20 هرتز و 20 كيلوهرتز (مجال سمعي)', 'من 0.5 إلى 25 ميجاهرتز (MHz)', 'أعلى من 500 جيجاهرتز'],
      optionsEn: ['Below 20 Hz (Infrasound)', 'Between 20 Hz and 20 kHz (Audible)', 'From 0.5 to 25 MHz', 'Above 500 GHz'],
      correctIndex: 2,
      explanationAr: 'تستخدم فحوصات NDT ترددات تتراوح عادة بين 0.5 و 25 ميجاهرتز (MHz) لتحقيق التوازن بين عمق الاختراق وقوة الفصل لاكتشاف العيوب الدقيقة.',
      explanationEn: 'Industrial NDT ultrasonic testing operates in the 0.5 to 25 MHz range to balance penetration depth with flaw resolution.',
      conceptTagAr: 'أسس الأمواج فوق الصوتية',
      conceptTagEn: 'Ultrasonic Wave Fundamentals'
    },
    {
      id: 'ut-q1-2',
      questionAr: 'ما العلاقة بين التردد (f) والطول الموجي (λ) وسرعة الصوت (v) في المادة؟',
      questionEn: 'What is the relationship between frequency (f), wavelength (λ), and sound velocity (v)?',
      optionsAr: ['λ = v / f', 'λ = v × f', 'λ = f / v', 'λ = v² / f'],
      optionsEn: ['λ = v / f', 'λ = v × f', 'λ = f / v', 'λ = v² / f'],
      correctIndex: 0,
      explanationAr: 'العلاقة الفيزيائية الحاكمة هي λ = v / f؛ حيث يتناسب الطول الموجي عكسياً مع التردد عند ثبات سرعة انتشار الموجة في الوسط.',
      explanationEn: 'The governing equation is λ = v / f, where wavelength is inversely proportional to frequency for a given medium velocity.',
      conceptTagAr: 'معادلة الطول الموجي',
      conceptTagEn: 'Wavelength Equation'
    }
  ],
  'ut_p2': [
    {
      id: 'ut-q2-1',
      questionAr: 'وفقاً لقانون سنيل (Snell’s Law)، متى تحدث الزاوية الحرجة الأولى في فحص UT للصلب؟',
      questionEn: "According to Snell's Law, when does the first critical angle occur in ultrasonic testing of steel?",
      optionsAr: ['عندما تنكسر الموجة الطولية بزاوية 90° داخل المادة', 'عندما تنكسر الموجة القصية بزاوية 90°', 'عند وصول زاوية السقوط إلى 0° بالضبط', 'عندما تتلاشى موجة ريليه السطحية'],
      optionsEn: ['When the longitudinal refracted wave reaches 90°', 'When the shear wave reaches 90°', 'When the incident angle is exactly 0°', 'When the Rayleigh wave disappears'],
      correctIndex: 0,
      explanationAr: 'تحدث الزاوية الحرجة الأولى عندما تصبح زاوية انكسار الموجة الطولية 90 درجة، مما يترك فقط الأمواج القصية (Transverse/Shear waves) لتنتشر في المادة.',
      explanationEn: 'The first critical angle occurs when the refracted longitudinal wave reaches 90 degrees, leaving only shear waves in the test piece.',
      conceptTagAr: 'قانون سنيل والزوايا الحرجة',
      conceptTagEn: "Snell's Law & Critical Angles"
    }
  ],
  'ut_p3': [
    {
      id: 'ut-q3-1',
      questionAr: 'ما هي المقاومة الصوتية النوعية (Acoustic Impedance Z) وكيف تُحسب؟',
      questionEn: 'What is Acoustic Impedance (Z) and how is it calculated?',
      optionsAr: ['Z = ρ × v (حاصل ضرب الكثافة في سرعة الصوت)', 'Z = ρ / v (الكثافة مقسومة على السرعة)', 'Z = v / f (السرعة مقسومة على التردد)', 'Z = f² × ρ'],
      optionsEn: ['Z = ρ × v (Density multiplied by velocity)', 'Z = ρ / v (Density divided by velocity)', 'Z = v / f (Velocity divided by frequency)', 'Z = f² × ρ'],
      correctIndex: 0,
      explanationAr: 'تُعرف المقاومة الصوتية بأنها حاصل ضرب كثافة الوسط (ρ) في سرعة الصوت فيه (v)، وتحدد نسبة الطاقة الصوتية المنعكسة والمنقولة عبر السطوح البينية.',
      explanationEn: 'Acoustic impedance Z is the product of material density (ρ) and acoustic velocity (v), governing reflection and transmission at boundaries.',
      conceptTagAr: 'المقاومة الصوتية ومعامل الانعكاس',
      conceptTagEn: 'Acoustic Impedance & Reflection'
    }
  ],

  // --- Radiographic Testing (RT) ---
  'rt_p1': [
    {
      id: 'rt-q1-1',
      questionAr: 'وفقاً لقانون التربيع العكسي، إذا تضاعفت المسافة من المصدر الإشعاعي مرتين، فكم تصبح شدة الإشعاع؟',
      questionEn: 'According to the Inverse Square Law, if the distance from the radiation source is doubled, the radiation intensity becomes:',
      optionsAr: ['نصف القيمة الأصلية (1/2)', 'ربع القيمة الأصلية (1/4)', 'ضعف القيمة الأصلية (2x)', 'ثُمن القيمة الأصلية (1/8)'],
      optionsEn: ['Half the original value (1/2)', 'One-quarter of the original value (1/4)', 'Twice the original value (2x)', 'One-eighth of the original value (1/8)'],
      correctIndex: 1,
      explanationAr: 'ينص قانون التربيع العكسي (I₁/I₂ = D₂²/D₁²) على أن الشدة تتناسب عكسياً مع مربع المسافة؛ لذا فمضاعفة المسافة مرتين تقلل الشدة إلى الربع (1/4).',
      explanationEn: 'The Inverse Square Law states intensity is inversely proportional to distance squared; doubling distance reduces intensity to 1/4.',
      conceptTagAr: 'قانون التربيع العكسي',
      conceptTagEn: 'Inverse Square Law'
    }
  ],
  'rt_p2': [
    {
      id: 'rt-q2-1',
      questionAr: 'ما هو تعريف سُمك نصف القيمة (Half-Value Layer - HVL) في الفيزياء الإشعاعية؟',
      questionEn: 'What is the definition of Half-Value Layer (HVL) in radiation physics?',
      optionsAr: ['سُمك المادة الذي يقلل شدة الإشعاع إلى النصف (50%)', 'سُمك فيلم الأشعة المطلوب للتصوير', 'نصف قطر بؤرة أنبوب الأشعة السينية', 'عمق النفاذ الأقصى للشعاع'],
      optionsEn: ['Material thickness that attenuates radiation intensity by 50%', 'Radiographic film thickness required for exposure', 'Half the focal spot radius', 'Maximum penetration depth'],
      correctIndex: 0,
      explanationAr: 'طبقة نصف القيمة (HVL) هي سُمك الدرع الواقي الذي يخفّض شدة الحزمة الإشعاعية إلى 50% من شدتها الابتدائية وفق معادلة الامتصاص الأسي.',
      explanationEn: 'HVL is the thickness of a specific shielding material that reduces beam intensity to 50% of its initial value.',
      conceptTagAr: 'طبقة نصف القيمة والتوهين',
      conceptTagEn: 'Half-Value Layer & Attenuation'
    }
  ],

  // --- Magnetic Particle Testing (MT) ---
  'mt_p1': [
    {
      id: 'mt-q1-1',
      questionAr: 'ما هو الشرط الأساسي في المادة لتكون قابلة للفحص بجزيئات المغناطيسية (MT)؟',
      questionEn: 'What is the primary material requirement for Magnetic Particle Testing (MT)?',
      optionsAr: ['أن تكون المادة ذات موصلية كهربائية عالية جداً', 'أن تكون المادة ذات مغناطيسية حديدية (Ferromagnetic)', 'أن تكون المادة شفافة بصرياً', 'أن تكون المادة غير مغناطيسية كالألومنيوم'],
      optionsEn: ['Extremely high electrical conductivity', 'Ferromagnetic material properties', 'Optical transparency', 'Non-magnetic material such as aluminum'],
      correctIndex: 1,
      explanationAr: 'يقتصر فحص MT على المواد ذات المغناطيسية الحديدية (Ferromagnetic) كالصلب الكربوني وحديد الصب، التي تسمح بتشكيل خطوط فيض مغناطيسي كافية لتكوين تسرب مغناطيسي (Flux Leakage).',
      explanationEn: 'MT requires ferromagnetic materials (e.g., carbon steel) capable of sustaining magnetic flux leakage at discontinuities.',
      conceptTagAr: 'المغناطيسية الحديدية وتسرب الفيض',
      conceptTagEn: 'Ferromagnetism & Flux Leakage'
    }
  ],
  'mt_p2': [
    {
      id: 'mt-q2-1',
      questionAr: 'ما الفرق الرئيسي بين المغنطة بالتيار المتردد (AC) والتيار المستمر (DC) في فحص MT؟',
      questionEn: 'What is the main difference between AC and DC magnetization in MT inspection?',
      optionsAr: ['التيار المتردد يكشف العيوب العميقة والتيار المستمر يكشف السطحية', 'التيار المتردد يتركز على السطح بسبب الظاهرة الجلدية، بينما التيار المستمر يخترق لعمق أكبر', 'لا يوجد أي فرق بينهما في الاستجابة', 'التيار المتردد يلغي المغناطيسية فقط'],
      optionsEn: ['AC detects deep subsurface flaws while DC detects surface', 'AC concentrates on the surface due to skin effect, whereas DC penetrates deeper', 'No operational difference exists', 'AC is solely used for demagnetization'],
      correctIndex: 1,
      explanationAr: 'بفعل الظاهرة الجلدية (Skin Effect)، تتركز خطوط الفيض المغناطيسي للتيار المتردد (AC) على السطح مما يمنحه حساسية قصوى للشقوق السطحية، بينما يخترق التيار المستمر (DC) إلى عمق تحت السطح.',
      explanationEn: 'Due to the skin effect, AC magnetic fields concentrate near the surface providing high surface flaw sensitivity, while DC penetrates into the subsurface.',
      conceptTagAr: 'الظاهرة الجلدية واختيار نوع التيار',
      conceptTagEn: 'Skin Effect & Current Selection'
    }
  ],

  // --- Liquid Penetrant Testing (PT) ---
  'pt_p1': [
    {
      id: 'pt-q1-1',
      questionAr: 'ما هي الخاصية الفيزيائية الأساسية التي يعتمد عليها فحص السائل النافذ (PT) لدخول الشقوق الدقيقة؟',
      questionEn: 'What fundamental physical property enables penetrant to enter fine surface cracks in PT?',
      optionsAr: ['الحث الكهرومغناطيسي', 'الخاصية الشعرية (Capillary Action)', 'النشاط الإشعاعي', 'الانكسار الصوتي'],
      optionsEn: ['Electromagnetic induction', 'Capillary action', 'Radioactive decay', 'Acoustic refraction'],
      correctIndex: 1,
      explanationAr: 'يعتمد فحص PT بالكامل على الخاصية الشعرية (Capillary Action) الناتجة عن قوى التلاصق والتوتر السطحي لجذب السائل النافذ واحتجازه داخل الشقوق المفتوحة للسطح.',
      explanationEn: 'PT relies entirely on capillary action driven by surface tension and wetting ability to draw penetrant into surface-breaking discontinuities.',
      conceptTagAr: 'الخاصية الشعرية والتوتر السطحي',
      conceptTagEn: 'Capillary Action & Surface Tension'
    }
  ],
  'pt_p2': [
    {
      id: 'pt-q2-1',
      questionAr: 'ما هو زمن التغلغل (Dwell Time) في فحص السائل النافذ؟',
      questionEn: 'What is Dwell Time in Liquid Penetrant Testing?',
      optionsAr: ['الزمن المسموح به لجفاف المظهر (Developer)', 'الزمن الكلي لفحص العينة بالمجهر', 'الزمن المطلوب لبقاء السائل النافذ مبللاً على السطح ليتغلغل داخل العيوب', 'زمن تنظيف القطعة بالمذيب'],
      optionsEn: ['Time for developer drying', 'Total microscopy inspection time', 'Time the penetrant remains wet on the surface to infiltrate flaws', 'Solvent pre-cleaning duration'],
      correctIndex: 2,
      explanationAr: 'زمن التغلغل (Dwell Time) هو المدة الزمنية المحددة في الإجراء القياسي (مثل ASME Sec V) لترك السائل النافذ مبللاً على السطح لضمان اختراقه الكامل لأضيق الشقوق.',
      explanationEn: 'Dwell time is the specified duration the penetrant must remain wet on the part surface to ensure full infiltration into discontinuities.',
      conceptTagAr: 'زمن التغلغل واشتراطات ASME',
      conceptTagEn: 'Dwell Time & ASME Requirements'
    }
  ],

  // --- Eddy Current Testing (ET) ---
  'et_p1': [
    {
      id: 'et-q1-1',
      questionAr: 'ما هو القانون الكهرومغناطيسي الأساسي الذي يصف توليد التيارات الدوامية داخل المادة الموصلة؟',
      questionEn: "What fundamental electromagnetic law describes the induction of eddy currents in conductive materials?",
      optionsAr: ["قانون فاراداي للحث الكهرومغناطيسي وقانون لينز", "قانون كولوم الكهروستاتيكي", "قانون سنيل للانكسار", "قانون بوييل للغازات"],
      optionsEn: ["Faraday's Law of Induction & Lenz's Law", "Coulomb's Law of Electrostatics", "Snell's Law of Refraction", "Boyle's Ideal Gas Law"],
      correctIndex: 0,
      explanationAr: "ينص قانون فاراداي على أن التغير في المجال المغناطيسي يولد قوة دافعة كهربائية تستحث تيارات دوامية، ويعاكس اتجاهها المجال الأصلي طبقاً لقانون لينز.",
      explanationEn: "Faraday's Law establishes that changing magnetic flux induces an EMF driving circulating eddy currents, oriented to oppose the source by Lenz's Law.",
      conceptTagAr: "قانون فاراداي ولينز",
      conceptTagEn: "Faraday's & Lenz's Laws"
    }
  ],
  'et_p2': [
    {
      id: 'et-q2-1',
      questionAr: 'عند زيادة تردد الفحص (Frequency) في اختبار التيارات الدوامية، ماذا يحدث لعمق النفاذ القياسي (δ)؟',
      questionEn: 'When the inspection frequency is increased in Eddy Current testing, what happens to standard depth of penetration (δ)?',
      optionsAr: ['يزداد عمق النفاذ إلى الضعف', 'يقل عمق النفاذ وتتركز التيارات بالقرب من السطح', 'يبقى عمق النفاذ ثابتاً دون أي تغيير', 'تتلاشى الموصلية الكهربائية'],
      optionsEn: ['Depth of penetration doubles', 'Depth of penetration decreases, concentrating currents near surface', 'Penetration depth remains unchanged', 'Electrical conductivity drops to zero'],
      correctIndex: 1,
      explanationAr: 'يتناسب عمق النفاذ القياسي δ = 1 / √(π f μ σ) عكسياً مع الجذر التربيعي للتردد؛ لذا فإن رفع التردد يقلل عمق النفاذ ويركز الطاقة في الطبقة السطحية.',
      explanationEn: 'Standard depth δ = 1 / √(π f μ σ) is inversely proportional to √frequency, meaning higher frequencies produce shallower penetration.',
      conceptTagAr: 'معادلة عمق النفاذ القياسي',
      conceptTagEn: 'Standard Depth of Penetration Formula'
    }
  ],

  // --- Visual Testing (VT) ---
  'vt_p1': [
    {
      id: 'vt-q1-1',
      questionAr: 'وفقاً لمتطلبات كود ASME Section V Article 9، ما هو الحد الأدنى لمستوى الإضاءة المطلوب لإجراء الفحص البصري المباشر (Direct Visual)؟',
      questionEn: 'According to ASME Section V Article 9, what is the minimum illumination level required for direct visual examination?',
      optionsAr: ['100 لوكس (Lux)', '500 لوكس (Lux)', '1000 لوكس (100 foot-candles / 1076 Lux)', '50 لوكس فقط في الغرف المظلمة'],
      optionsEn: ['100 Lux (10 fc)', '500 Lux (50 fc)', '1000 Lux (100 foot-candles / 1076 Lux)', '50 Lux in darkened area'],
      correctIndex: 2,
      explanationAr: 'يشترط كود ASME Section V ألا يقل مستوى الإضاءة على سطح الفحص عن 1000 لوكس (100 foot-candles) لضمان وضوح وتمييز أدق العيوب والتشققات.',
      explanationEn: 'ASME Section V mandates a minimum light intensity of 1000 Lux (100 foot-candles) at the inspection surface for direct visual examination.',
      conceptTagAr: 'متطلبات الإضاءة لكود ASME',
      conceptTagEn: 'ASME Illumination Criteria'
    },
    {
      id: 'vt-q1-2',
      questionAr: 'ما هي المسافة والزاوية المعيارية للرؤية في الفحص البصري المباشر وفق المعايير القياسية؟',
      questionEn: 'What are the standard distance and viewing angle limits for direct visual inspection?',
      optionsAr: ['مسافة لا تتجاوز 600 ملم (24 بوصة) وزاوية لا تقل عن 30 درجة مع السطح', 'مسافة مترين وزاوية 10 درجات', 'مسافة 10 أمتار باستخدام منظار مقرب', 'الزاوية يجب أن تكون 90 درجة فقط على بعد 5 سم'],
      optionsEn: ['Distance <= 600 mm (24 in) and angle >= 30 degrees to the surface', 'Distance 2 meters and angle 10 degrees', 'Distance 10 meters with binoculars', 'Angle must be exactly 90 degrees at 5 cm distance'],
      correctIndex: 0,
      explanationAr: 'تنص المواصفات الدولية كـ ASME و AWS على أن تكون العين على مسافة لا تزيد عن 600 ملم (24 in) وبزاوية نظر لا تقل عن 30° عن سطح القطعة المفحوصة.',
      explanationEn: 'Standards require the inspector eye to be within 600 mm (24 in) of the examination surface at an angle of not less than 30 degrees.',
      conceptTagAr: 'زوايا ومسافات الرؤية المباشرة',
      conceptTagEn: 'Viewing Angles & Distance Limits'
    }
  ],

  // --- Phased Array & TOFD ---
  'paut / tofd_p1': [
    {
      id: 'paut-q1-1',
      questionAr: 'ما هو الشرط الهندسي لتجنب تكون فصوص التعرج الزائفة (Grating Lobes) في محولات PAUT؟',
      questionEn: 'What is the design condition to avoid grating lobes in phased array transducers?',
      optionsAr: [
        'أن تكون خطوة العناصر (Pitch) أصغر من أو تساوي نصف الطول الموجي (p ≤ λ/2)',
        'أن يتم طلاء الإسفين بطبقة من الزيت الثقيل',
        'أن يكون عدد العناصر 4 عناصر فقط',
        'أن تكون زاوية الانكسار 90 درجة دائماً'
      ],
      optionsEn: [
        'Element pitch must be less than or equal to half the wavelength (p <= lambda / 2)',
        'Wedge must be coated with heavy grease',
        'Total element count must be strictly 4',
        'Refracted angle must always be 90 degrees'
      ],
      correctIndex: 0,
      explanationAr: 'تشترط المعايير الهندسية لكود ASME Sec V Art 4 ألا تتجاوز خطوة العناصر (Pitch) نصف الطول الموجي λ/2 لمنع تداخل الموجات الجانبية المشكلة لفصوص التعرج.',
      explanationEn: 'ASME Sec V mandates element pitch p <= lambda / 2 to suppress spatial aliasing grating lobes.',
      conceptTagAr: 'معيار تجنب فصوص التعرج',
      conceptTagEn: 'Grating Lobe Suppression'
    }
  ],
  'paut / tofd_p4': [
    {
      id: 'tofd-q4-1',
      questionAr: 'ما الترتيب الزمني الصحيح لوصول الإشارات الصوتية على شاشة فحص TOFD؟',
      questionEn: 'What is the correct temporal sequence of acoustic signals on a TOFD A-scan?',
      optionsAr: [
        'الموجة الجانبية (LW) ← حيود القمة العلوية ← حيود القاع السفلي ← صدى القاع (BW)',
        'صدى القاع (BW) ← الموجة الجانبية (LW) ← الشق',
        'حيود القمة العلوية أولاً ثم الموجة الجانبية',
        'لا يوجد أي ترتيب ثابت وتصل جميعها في نفس الوقت'
      ],
      optionsEn: [
        'Lateral Wave (LW) -> Upper Tip -> Lower Tip -> Backwall Echo (BW)',
        'Backwall Echo (BW) -> Lateral Wave -> Flaw tips',
        'Upper Tip first, followed by Lateral Wave',
        'No chronological sequence; all signals arrive concurrently'
      ],
      correctIndex: 0,
      explanationAr: 'تصل الموجة الجانبية السطحية أولاً لأنها تقطع أقصر مسار مستقيم تحت السطح، تليها إشارة حيود قمة الشق العلوية (ب Secara معكوس)، ثم القاع السفلي، وأخيراً صدى الجدار الخلفي.',
      explanationEn: 'The lateral wave arrives first taking the shortest direct surface path, followed by upper tip (phase inverted), lower tip, and lastly specular backwall reflection.',
      conceptTagAr: 'تسلسل إشارات TOFD',
      conceptTagEn: 'TOFD Signal Chronology'
    }
  ],

  // --- Welding Quality & Acceptance Codes ---
  'welding & codes_p1': [
    {
      id: 'weld-q1-1',
      questionAr: 'ما هو العيب الداخلي المميز لعملية لحام TIG (GTAW) والذي يظهر في صور الأشعة كنقاط بيضاء ناصعة؟',
      questionEn: 'Which internal discontinuity is distinctive to GTAW (TIG) and appears as bright white spots on radiographs?',
      optionsAr: [
        'شوائب التنجستن (Tungsten Inclusions)',
        'احتباس الخبث الفلكسي (Slag Inclusions)',
        'المسامية الدودية السطحية',
        'تقويض باص الوجه (Undercut)'
      ],
      optionsEn: [
        'Tungsten Inclusions',
        'Flux Slag Inclusions',
        'Surface Wormhole Porosity',
        'Face Undercut'
      ],
      correctIndex: 0,
      explanationAr: 'تنتج شوائب التنجستن عن تلامس قطب التنجستن غير المستهلك مع حوض اللحام، وتظهر ناصعة البياض في أفلام الأشعة لأن كثافة التنجستن العالية توهن الأشعة بدرجة أكبر بكثير من الفولاذ.',
      explanationEn: 'Tungsten inclusions result from electrode dip, appearing as bright white spots on radiographs due to tungsten high atomic density attenuating X-rays far more than steel.',
      conceptTagAr: 'شوائب التنجستن في GTAW',
      conceptTagEn: 'GTAW Tungsten Inclusions'
    }
  ],
  'welding & codes_p3': [
    {
      id: 'weld-q3-1',
      questionAr: 'وفق كود أوعية الضغط ASME Section VIII UW-51، ما حكم الشروخ ونقص الانصهار؟',
      questionEn: 'Under ASME Section VIII Div 1 UW-51 full radiography, what is the disposition of cracks and lack of fusion?',
      optionsAr: [
        'مرفوضة رفضاً قاطعاً بغض النظر عن طولها (Rejectable)',
        'مقبولة إذا كان طولها أقل من 6 ملم',
        'مقبولة في الألواح التي تزيد سماكتها عن 50 ملم',
        'يُسمح بنقص الانصهار في باص الجذر فقط'
      ],
      optionsEn: [
        'Strictly rejectable regardless of length (Zero tolerance)',
        'Acceptable if length is under 6 mm',
        'Acceptable in plates thicker than 50 mm',
        'Lack of fusion is tolerated in root pass only'
      ],
      correctIndex: 0,
      explanationAr: 'تنص الفقرة UW-51(b)(1) و (2) على أن الشروخ ونقص الانصهار ونقص الاختراق تعتبر عيوباً مرفوضة قطعاً دون أي سماحية لطولها في أوعية الضغط.',
      explanationEn: 'UW-51 mandates zero tolerance for cracks, lack of fusion, and incomplete penetration; any presence is non-negotiably rejectable.',
      conceptTagAr: 'معايير رفض الشروخ في ASME',
      conceptTagEn: 'ASME Section VIII UW-51 Mandates'
    }
  ],

  // --- Acoustic Emission & Leak Testing ---
  'ae_lt_p1': [
    {
      id: 'ae-q1-1',
      questionAr: 'ما هو التفسير الفيزيائي لظاهرة فيليسيتي (Felicity Effect) في فحص الانبعاث الصوتي؟',
      questionEn: 'What is the physical interpretation of the Felicity Effect in Acoustic Emission?',
      optionsAr: [
        'ظهور انبعاثات صوتية مبكرة عند حمل أقل من الحمل الأقصى السابق نتيجة وجود شرخ ميكانيكي نشط',
        'انعدام الصوت تماماً حتى ينكسر الوعاء فجأة',
        'زيادة سرعة الصوت إلى الضعف داخل السائل الهيدروليكي',
        'تلاشي الإشارات بسبب حرارة الوسط'
      ],
      optionsEn: [
        'Early acoustic emissions occurring at loads below previous peak due to active defect growth',
        'Total acoustic silence until catastrophic structural failure',
        'Acoustic velocity doubling inside hydraulic fluid',
        'Signal extinction caused by thermal ambient effects'
      ],
      correctIndex: 0,
      explanationAr: 'تحدث ظاهرة فيليسيتي عندما تبدأ الانبعاثات الصوتية عند مستوى حمل أقل من الحمل الأقصى السابق (نسبة فيليسيتي FR < 1)، وهي علامة تشخيصية قاطعة على وجود شرخ نشط ينمو في المعدة.',
      explanationEn: 'The Felicity Effect occurs when emissions start below the prior peak load (FR < 1), definitively diagnosing active defect propagation under stress.',
      conceptTagAr: 'ظاهرة ونسبة فيليسيتي',
      conceptTagEn: 'Felicity Effect & Ratio'
    }
  ],
  'ae_lt_p4': [
    {
      id: 'ae-q4-1',
      questionAr: 'كم هو الحد الأدنى الهندسي لعدد مجسات AE غير المتسامتة اللازمة لتحديد موقع مصدر الشروخ على سطح مستوٍ عبر خوارزمية TDOA؟',
      questionEn: 'What is the geometric minimum number of non-collinear AE sensors required for 2D planar source location via TDOA?',
      optionsAr: [
        '3 مجسات على الأقل (Triangular array)',
        'مجسان فقط على خط مستقيم',
        'مجس واحد مركزي',
        '50 مجساً'
      ],
      optionsEn: [
        'Minimum of 3 non-collinear sensors (Triangular array)',
        'Only 2 sensors along a straight line',
        'A single central transducer',
        '50 sensors'
      ],
      correctIndex: 0,
      explanationAr: 'يتطلب التثليث المستوي لتقاطع خطوط القطوع الزائدة TDOA وجود ما لا يقل عن 3 مجسات في مصفوفة غير متسامتة على خط واحد لتعيين الإحداثيات (x, y) بدون غموض مكاني.',
      explanationEn: '2D planar triangulation via intersecting hyperbolic TDOA curves geometrically mandates a minimum of 3 non-collinear sensors to resolve (x, y) coordinates.',
      conceptTagAr: 'هندسة تثليث مصادر AE',
      conceptTagEn: 'AE Planar Triangulation'
    }
  ],
  'ae_lt_p6': [
    {
      id: 'lt-q6-1',
      questionAr: 'في أي نمط تدفق غازي يخضع تسريب الهيليوم لقانون غراهام ويتناسب معدل التسريب عكسياً مع الجذر التربيعي للكتلة الجزيئية (1/√M)؟',
      questionEn: "In which gas flow regime does helium leakage follow Graham's Law, with leak rate scaling inversely with √M?",
      optionsAr: [
        'التدفق الجزيئي الحر (Molecular Flow حيث رقم كنودسن Kn > 1)',
        'التدفق اللزج الصفائحي (Viscous Laminar)',
        'التدفق المضطرب العاصف (Turbulent)',
        'التدفق دون الصوتي في الضغط الجوي المرتفع'
      ],
      optionsEn: [
        'Molecular Flow regime (Knudsen number Kn > 1)',
        'Viscous Laminar flow regime',
        'Turbulent choked flow',
        'High-pressure atmospheric subsonic bulk flow'
      ],
      correctIndex: 0,
      explanationAr: 'في التخلخل العالي حيث Kn > 1، يسود التدفق الجزيئي الحر وتتحرك الجزيئات دون تصادمات بينية، لذا ينفذ الهيليوم الخفيف (M=4) أسرع بكثير من الهواء (M=28.9) وفق قانون غراهام 1/√M.',
      explanationEn: "In high vacuum where Kn > 1, molecular flow dominates; lighter helium gas (M=4) passes ~2.7x faster than air (M=28.9) according to Graham's Law.",
      conceptTagAr: 'التدفق الجزيئي وقانون غراهام',
      conceptTagEn: "Molecular Flow & Graham's Law",
      mistakeSim: {
        experimentId: 'exp-lt-vacuum-leak',
        topicFocus: 'flow_regimes',
        preset: { knudsenMode: 'viscous' },
        mistakeLabel: { ar: 'افتراض التدفق اللزج عند اختبار تخلخل عميق Kn > 1', en: 'Assuming viscous flow in high-vacuum molecular testing' }
      }
    }
  ],
  // --- Materials & Metallurgy ---
  'materials_p1': [
    {
      id: 'mat-q1-1',
      questionAr: 'عند التبريد السريع (Quenching) للفولاذ الأوستنيتي الغني بالكربون متجاوزاً معدل التبريد الحرج، ما البنية المجهرية الصلبة والهشة المتكونة؟',
      questionEn: 'When high-carbon austenite cools faster than the critical cooling rate, which hard, brittle needle-like microstructure forms?',
      optionsAr: [
        'المارتنسيت (Martensite) الحساس للتشقق الهيدروجيني ما لم تجرَ معالجة حرارية PWHT',
        'الفيريت المطيلي الناعم منخفض الصلادة',
        'البرليت الخشن المتكون بالتبريد داخل الفرن',
        'الأوستنيت المستقر غير الحديدي عند حرارة الغرفة'
      ],
      optionsEn: [
        'Untempered Martensite, highly susceptible to hydrogen cracking without PWHT tempering',
        'Soft ductile ferrite with low hardness',
        'Coarse furnace-cooled pearlite',
        'Non-ferromagnetic stable room-temperature austenite'
      ],
      correctIndex: 0,
      explanationAr: 'يحاصر التبريد الخاطف ذرات الكربون داخل شبكة رباعية مشوهة (BCT Martensite) شديدة الصلادة والهشاشة ما يستوجب التسخين المسبق والمعالجة الحرارية.',
      explanationEn: 'Rapid quenching traps carbon in a distorted BCT martensite lattice, creating high hardness and hydrogen-cracking susceptibility.',
      conceptTagAr: 'تحولات الأطوار والمعالجة الحرارية',
      conceptTagEn: 'Phase Transformations & Martensite',
      mistakeSim: {
        experimentId: 'exp-pwht-thermal-lab',
        topicFocus: 'p91_martensite',
        preset: { preheatC: 20, ceqPct: 0.52 },
        mistakeLabel: { ar: 'لحام فولاذ مرتفع Ceq بدون تسخين مسبق يولّد مارتنسيت هشاً', en: 'Welding high-Ceq steel without preheat yields brittle martensite' }
      }
    }
  ],
  // --- API 510/570/653 Integrity ---
  'api_p1': [
    {
      id: 'api-book-q1',
      questionAr: 'إذا كان معدل التآكل المقاس لوعاء ضغط هو 0.25 مم/سنة، والسماكة الفعلية 14.0 مم، والسماكة الدنيا التصميمية t_min = 9.0 مم، فما أقصى فترة فحص وفق قاعدة نصف العمر في API 510؟',
      questionEn: 'A pressure vessel has t_actual = 14.0 mm, t_min = 9.0 mm, and corrosion rate = 0.25 mm/yr. What is the maximum half-life internal/thickness inspection interval per API 510?'
    ,
      optionsAr: [
        'العمر المتبقي 20 سنة، وبالتالي قاعدة نصف العمر (1/2 RL) = 10 سنوات (أو الحد الكودي الأقصى 10 سنوات للداخلي و5 سنوات للسماكة)',
        'العمر المتبقي 40 سنة والحد الأقصى 20 سنة دائماً',
        'فترة الفحص 2.5 سنة فقط بقسمة السماكة الدنيا على معدل التآكل',
        'لا حاجة للفحص طالما أن السماكة الفعلية أكبر من 12 مم'
      ],
      optionsEn: [
        'Remaining Life = (14.0 − 9.0) / 0.25 = 20 years -> half-life = 10 years (capped by code 10-yr internal / 5-yr UT limits)',
        'Remaining life = 40 years with a 20-year un-capped interval',
        'Interval = 2.5 years from dividing t_min by corrosion rate',
        'No inspection required while thickness exceeds 12 mm'
      ],
      correctIndex: 0,
      explanationAr: 'RL = (14 − 9) / 0.25 = 20 سنة؛ وتفرض API 510 أن لا يتعدى موعد الفحص القادم نصف العمر المتبقي (10 سنوات) أو السقف الكودي.',
      explanationEn: 'RL = (14 − 9)/0.25 = 20 years; API 510 restricts interval to min(RL/2 = 10 yr, statutory code cap).',
      conceptTagAr: 'حساب العمر المتبقي API 510',
      conceptTagEn: 'API Remaining Life & Intervals',
      mistakeSim: {
        experimentId: 'exp-corrosion-remaining-life',
        topicFocus: 'remaining_life',
        preset: { actualThicknessMm: 14, tMinMm: 9, corrosionRateMmYr: 0.25 },
        mistakeLabel: { ar: 'تعيين فترة الفحص مساوية لكامل العمر المتبقي بدلاً من نصفه', en: 'Setting inspection interval equal to full RL instead of RL/2' }
      }
    }
  ],
  // --- Protective Coatings & QA/QC ---
  'coating_p1': [
    {
      id: 'coat-book-q1',
      questionAr: 'في تطبيق الطلاء الصناعي الواقي، ما الهامش الحراري الإلزامي لدرجة حرارة المعدن فوق نقطة الندى، وما قاعدة بقاع القياس في SSPC-PA 2؟',
      questionEn: 'Before applying protective industrial coatings, what minimum steel margin above Dew Point applies, and what spot minimum governs SSPC-PA 2?'
    ,
      optionsAr: [
        'حرارة المعدن ≥ نقطة الندى + 3°C (5°F)، وبمتوسط بقعة واحدة ≥ 80% من السماكة المحددة مع متوسط منطقة ≥ 100%',
        'حرارة المعدن ≥ نقطة الندى − 3°C، والحد الأدنى للبقعة 40% فقط',
        'تُؤخذ قراءة واحدة لكل خزان بدون اشتراط حرارة السطح',
        'يُطبق الطلاء أثناء المطر لزيادة التصاق الإيبوكسي'
      ],
      optionsEn: [
        'Steel temperature ≥ Dew Point + 3°C (5°F), and single SSPC-PA 2 spot average ≥ 80% of target minimum DFT while area mean ≥ 100%',
        'Steel temperature ≥ Dew Point − 3°C, and spot floor at 40%',
        'Single spot reading per tank with no dew-point restriction',
        'Spray epoxy directly over damp wet steel to improve cure'
      ],
      correctIndex: 0,
      explanationAr: 'قاعدة +3°C تحمي من التكثف المجهري (Flash Rust)، وتضبط قاعدة SSPC-PA 2 توزيع السماكة الجافة عبر 5 بقع/10م² بحد أدنى 80% لكل بقعة.',
      explanationEn: 'The +3°C spread stops invisible surface condensation, while SSPC-PA 2 enforces 80% spot floor and 100% area-average DFT.',
      conceptTagAr: 'نقطة الندى و SSPC-PA 2',
      conceptTagEn: 'Dew Point & SSPC-PA 2 Rules',
      mistakeSim: {
        experimentId: 'exp-coating-dewpoint-lab',
        topicFocus: 'surface_prep',
        preset: { steelTempC: 22, dewPointC: 20.5 },
        mistakeLabel: { ar: 'الطلاء بفارق +1.5°C فقط فوق نقطة الندى يؤدي لتقشر الطلاء', en: 'Coating at only +1.5°C dew-point spread causes delamination' }
      }
    }
  ],
  // --- IRT & Guided Waves ---
  'irt_p1': [
    {
      id: 'irt-book-q1',
      questionAr: 'لماذا يعطي التصوير الحراري بالأشعة تحت الحمراء (IRT) قراءة درجة حرارة خاطئة منخفضة جداً عند توجيهه نحو أنبوب ألومنيوم أو ستانلس ستيل لامع بدون ضبط الانبعاثية (ε)؟',
      questionEn: 'Why does an infrared thermography camera read artificially low temperatures on bare shiny aluminum or stainless steel if emissivity (ε) is left at 0.95?'
    ,
      optionsAr: [
        'لأن السطح اللامع ذو انبعاثية منخفضة جداً (ε ≈ 0.05–0.20) وانعكاسية عالية؛ فيعكس برودة المحيط بدلاً من إشعاع حرارته الحقيقية',
        'لأن الأشعة تحت الحمراء لا تنتقل في الهواء المحيط بالمعادن',
        'لأن الألومنيوم يمتص 100% من الحرارة دون إشعاع',
        'لأن الكاميرا الحرارية تقيس الموجات فوق الصوتية بدل الطيف الحراري'
      ],
      optionsEn: [
        'Polished metals have very low emissivity (ε ≈ 0.05–0.20) and high reflectivity, reflecting cooler surroundings rather than radiating true thermal energy',
        'Infrared photons cannot propagate through air near metals',
        'Aluminum absorbs 100% thermal radiation with zero reflection',
        'Thermal imagers sense ultrasonic shear echoes instead of IR radiance'
      ],
      correctIndex: 0,
      explanationAr: 'الأجسام اللامعة تعكس الخلفية الباردة فتخفي حرارتها الحقيقية؛ لذا يلزم ضبط معامل الانبعاثية ε أو وضع شريط قياس معروف الانبعاثية (ε ≈ 0.95).',
      explanationEn: 'Low-emissivity bright metals mirror ambient room temperature; engineers use calibrated ε targets or matte black reference tape (ε ≈ 0.95).',
      conceptTagAr: 'الانبعاثية والانعكاس الحراري',
      conceptTagEn: 'IR Emissivity & Reflectance Error',
      mistakeSim: {
        experimentId: 'exp-irt-blackbody-emissivity',
        topicFocus: 'emissivity_wien',
        preset: { targetEmissivity: 0.12, cameraEmissivity: 0.95 },
        mistakeLabel: { ar: 'ترك إعداد الكاميرا عند ε=0.95 على سطح مصقول يسبب خطأ قياس حاداً', en: 'Leaving camera ε=0.95 on polished ε=0.12 metal gives false cold reading' }
      }
    }
  ]
};

interface DisciplineTrapBank {
  formulaDistractorsAr: string[];
  formulaDistractorsEn: string[];
  formulaFeedbackAr: string[];
  formulaFeedbackEn: string[];
  keyPointDistractorsAr: string[];
  keyPointDistractorsEn: string[];
  keyPointFeedbackAr: string[];
  keyPointFeedbackEn: string[];
  fallbackDistractorsAr: string[];
  fallbackDistractorsEn: string[];
  defaultSim?: MistakeSimSpec;
}

const DEFAULT_TRAPS: DisciplineTrapBank = {
  formulaDistractorsAr: [
    'التوهين الخطي الثابت في الفراغ دون الاعتماد على خصائص المادة أو الهندسة',
    'تحويل القراءة المباشرة من النظام الإمبراطوري إلى المتري عبر قسمتها على معامل الانعكاس',
    'تحديد زمن صلاحية شهادة التأهيل السنوية للفاحص في كود التفتيش'
  ],
  formulaDistractorsEn: [
    'Linear vacuum attenuation independent of material constants or beam geometry',
    'Converting imperial gauge readings to metric by dividing by the reflection factor',
    'Determining the inspector annual certification renewal window in the governing code'
  ],
  formulaFeedbackAr: [
    'خطأ: الفيزياء المعروضة في المعادلة تحكم تغيراً كمياً محدداً لمتغيرات الاختبار وليست توهيناً في الفراغ.',
    'خطأ: المعادلة تمثل علاقة فيزيائية هندسية وليست معامل تحويل وحدات.',
    'خطأ: فترات التأهيل تحددها مواصفات الأفراد (SNT-TC-1A / ISO 9712) لا معادلات الفحص.'
  ],
  formulaFeedbackEn: [
    'Incorrect: the governing equation links physical inspection variables rather than vacuum propagation.',
    'Incorrect: this equation models physical behavior, not a unit-conversion shortcut.',
    'Incorrect: certification renewal schedules belong to personnel codes, not physical wave/field equations.'
  ],
  keyPointDistractorsAr: [
    'الاعتماد على الكسب الافتراضي للمصنع دون التحقق بالكتلة المرجعية عند بدء الوردية',
    'تعميم حدود القبول نفسها لجميع الأكواد دون التفريق بين أوعية الضغط وخطوط الأنابيب',
    'استبعاد الفحص المرجعي عندما يبدو مظهر اللحام الخارجي منتظماً بصرياً'
  ],
  keyPointDistractorsEn: [
    'Relying on factory default instrument sensitivity without shift-start reference verification',
    'Applying identical defect acceptance tables across pressure vessels and cross-country pipelines indiscriminately',
    'Waiving required volumetric or surface NDE whenever the external weld cap looks smooth'
  ],
  keyPointFeedbackAr: [
    'خطأ: المعايرة والتحقق على المرجع القياسي شرط إلزامي قبل كل فحص في جميع مواصفات ASME و ISO.',
    'خطأ: تختلف حدود القبول جذرياً بين ASME VIII و API 1104 و AWS D1.1.',
    'خطأ: المظهر الخارجي السليم لا ينفي وجود نقص انصهار أو شقوق جذرية أو مسامية داخلية.'
  ],
  keyPointFeedbackEn: [
    'Incorrect: shift-start verification on reference standards is mandatory in every NDE code.',
    'Incorrect: acceptance criteria differ significantly across ASME VIII, API 1104, and AWS D1.1.',
    'Incorrect: a smooth external weld cap cannot guarantee absence of subsurface cracks or lack of fusion.'
  ],
  fallbackDistractorsAr: [
    'استبدال خطة الفحص المعتمدة بالاختبارات الإتلافية لكل وصلة إنتاجية',
    'تفويض التقييم النهائي للعيوب إلى مشغل غير مؤهل دون مرجع كودي مكتوب',
    'تجاوز خطوات التحضير والمعايرة للاكتفاء بالتخمين الميداني السريع'
  ],
  fallbackDistractorsEn: [
    'Replacing accredited NDE procedures with destructive couponing on every production weld',
    'Delegating final flaw disposition without a written procedure or qualification record',
    'Skipping preparation and calibration verification in favor of uncalibrated spot estimates'
  ],
};

const DISCIPLINE_TRAPS_BY_KEY: Record<string, Partial<DisciplineTrapBank>> = {
  ut: {
    formulaDistractorsAr: [
      'معامل التوهين المغناطيسي بالتيار المتردد AC في السبائك الحديدية السطحية',
      'نسبة الجرعة الإشعاعية الآمنة عند مسافة العزل لمصادر Ir-192',
      'معدل تبخر المذيب في اختبارات السائل النافذ فوق 52°C'
    ],
    formulaDistractorsEn: [
      'Alternating-current skin-depth attenuation in ferromagnetic surface layers',
      'Safe radiation boundary dose rate at controlled barriers for Ir-192 sources',
      'Solvent penetrant evaporation rate when surface exceeds 52°C'
    ],
    defaultSim: { experimentId: 'exp-ut-snell-beam', topicFocus: 'critical_angles', preset: { wedgeAngle: 39 } },
  },
  rt: {
    formulaDistractorsAr: [
      'قانون سنيل لانكسار الموجات الصوتية القصية داخل إسفين الأكريليك',
      'حساب عمق النفاذ القياسي للتيارات الدوامية عالية التردد',
      'فارق نقطة الندى الأدنى المسموح به قبل رش البرايمر الإيبوكسي'
    ],
    formulaDistractorsEn: [
      'Snell’s Law refraction of ultrasonic shear waves inside an acrylic wedge',
      'Standard depth of penetration for high-frequency eddy current coils',
      'Minimum steel-to-dew-point temperature margin prior to epoxy priming'
    ],
    defaultSim: { experimentId: 'exp-rt-shielding-lab', topicFocus: 'ug_iqi', preset: { focalSpotMm: 3, sodMm: 90 } },
  },
  mt: {
    formulaDistractorsAr: [
      'حساب الكثافة الضوئية H&D لفيلم التصوير الإشعاعي بعد التحميض',
      'الخاصية الشعرية العكسية لامتصاص المظهر الجاف في الشقوق المفتوحة',
      'زاوية انكسار الموجة الطولية عند الزاوية الحرجة الأولى في الفولاذ'
    ],
    formulaDistractorsEn: [
      'H&D optical density calculation for processed radiographic film',
      'Reverse capillary blotting of developer powder from surface cracks',
      'First critical angle refraction of longitudinal ultrasonic beams in steel'
    ],
    defaultSim: { experimentId: 'exp-mt-flux-leakage', topicFocus: 'ac_vs_dc', preset: { currentType: 'AC', flawDepthMm: 3.5 } },
  },
  pt: {
    formulaDistractorsAr: [
      'نسبة أمبير-لفة المغنطة الطولية لقطعة اسطوانية حسب L/D',
      'حساب اللاتحديدية الهندسية Ug لمصدر أشعة جاما Se-75',
      'معدل فقد السماكة السنوي لحساب العمر المتبقي في API 510'
    ],
    formulaDistractorsEn: [
      'Coil Ampere-Turns magnetization ratio for cylindrical parts via L/D',
      'Geometric unsharpness Ug for a Se-75 gamma radiography projector',
      'Annual wall-loss corrosion rate for API 510 remaining life'
    ],
    defaultSim: { experimentId: 'exp-pt-capillary-lab', topicFocus: 'surface_prep', preset: { partTempC: 65 } },
  },
  et: {
    formulaDistractorsAr: [
      'سماكة نصف القيمة HVL لحجب إشعاع كوبالت-60 بالرصاص',
      'تحويل قراءات مقياس Hi-Lo إلى عمق تحزز حافي وفق AWS D1.1',
      'نسبة الحلق النظري إلى طول الساق في لحام الزاوية'
    ],
    formulaDistractorsEn: [
      'Half-value layer (HVL) lead shielding thickness for Co-60 gamma sources',
      'Converting Hi-Lo pipe alignment gauge readings into AWS undercut limits',
      'Theoretical throat-to-leg thickness ratio in equal fillet welds'
    ],
    defaultSim: { experimentId: 'exp-et-skin-depth', topicFocus: 'skin_depth', preset: { frequencyKhz: 20 } },
  },
};

export function resolveDisciplineTrapBank(discipline: string): DisciplineTrapBank {
  const key = (discipline || '').toLowerCase();
  const matchedKey = Object.keys(DISCIPLINE_TRAPS_BY_KEY).find((k) => key.includes(k));
  const partial = matchedKey ? DISCIPLINE_TRAPS_BY_KEY[matchedKey] : {};
  return {
    ...DEFAULT_TRAPS,
    ...partial,
  };
}

/**
 * Intelligent Dynamic Question Generator:
 * Generates tailored multiple-choice questions from any page's text, formulas, and key points
 */
export function generateKnowledgeCheckQuestions(
  page: BookPage,
  _language: Language = 'ar',
  bookDiscipline: string = 'NDT'
): KnowledgeCheckQuestion[] {
  const result: KnowledgeCheckQuestion[] = [];
  const pageIdKey = `${bookDiscipline.toLowerCase()}_p${page.pageNumber}`;
  const traps = resolveDisciplineTrapBank(bookDiscipline);

  // 1. Check curated high-fidelity questions for this specific discipline & page
  if (CURATED_PAGE_QUESTIONS[pageIdKey] && CURATED_PAGE_QUESTIONS[pageIdKey].length > 0) {
    result.push(...CURATED_PAGE_QUESTIONS[pageIdKey]);
  }

  // 2. If the page already has a predefined quizQuestion, incorporate it
  if (page.quizQuestion) {
    const pq = page.quizQuestion;
    const fbAr = pq.optionsAr.map((_, idx) =>
      idx === pq.correctIndex
        ? `صحيح: ${pq.explanationAr}`
        : `خطأ: هذا الاختيار لا يتوافق مع المبدأ المعتمد (${pq.explanationAr})`
    );
    const fbEn = pq.optionsEn.map((_, idx) =>
      idx === pq.correctIndex
        ? `Correct: ${pq.explanationEn}`
        : `Incorrect: conflicts with the verified page principle (${pq.explanationEn})`
    );
    result.push({
      id: `page-def-q-${page.pageNumber}`,
      questionAr: pq.questionAr,
      questionEn: pq.questionEn,
      optionsAr: pq.optionsAr,
      optionsEn: pq.optionsEn,
      correctIndex: pq.correctIndex,
      explanationAr: pq.explanationAr,
      explanationEn: pq.explanationEn,
      optionFeedbackAr: fbAr,
      optionFeedbackEn: fbEn,
      mistakeSim: traps.defaultSim,
      conceptTagAr: page.chapterTitleAr,
      conceptTagEn: page.chapterTitleEn
    });
  }

  // 3. Dynamic Generation based on Governing Formula (if present)
  if (page.formula) {
    // The question sentences carry a readable formula (`λ = (v)/(f)`); the TeX
    // itself is handed to the quiz panel, which typesets it. Embedding raw TeX in
    // the sentence is what printed `\lambda = \frac{v}{f}` in the quiz.
    const formulaText = latexToPlainText(page.formula.latex);
    const formulaQ: KnowledgeCheckQuestion = {
      formulaLatex: page.formula.latex,
      id: `dyn-formula-${page.pageNumber}`,
      questionAr: `بناءً على المعادلة الهندسية الحاكمة في هذه الصفحة: [ ${formulaText} ]، ما المبدأ الفيزيائي المباشر الذي تحسبه؟`,
      questionEn: `Based on the governing engineering equation on this page: [ ${formulaText} ], what physical relationship does it define?`,
      optionsAr: [
        page.formula.descriptionAr,
        ...traps.formulaDistractorsAr.slice(0, 3),
      ],
      optionsEn: [
        page.formula.descriptionEn,
        ...traps.formulaDistractorsEn.slice(0, 3),
      ],
      correctIndex: 0,
      explanationAr: `المعادلة الرياضية المعروضة [ ${formulaText} ] تمثل بدقة: ${page.formula.descriptionAr}، وهي ركيزة أساسية في التحليل الحسابي لهذا الباب.`,
      explanationEn: `The mathematical equation [ ${formulaText} ] specifically defines: ${page.formula.descriptionEn}, serving as a key analytical baseline for this chapter.`,
      optionFeedbackAr: [
        `صحيح: هذه هي العلاقة الفيزيائية المباشرة للمعادلة [ ${formulaText} ].`,
        ...traps.formulaFeedbackAr.slice(0, 3),
      ],
      optionFeedbackEn: [
        `Correct: this is the exact physical relationship quantified by [ ${formulaText} ].`,
        ...traps.formulaFeedbackEn.slice(0, 3),
      ],
      mistakeSim: traps.defaultSim,
      conceptTagAr: 'المعادلة الهندسية الحاكمة',
      conceptTagEn: 'Governing Engineering Formula'
    };
    result.push(formulaQ);
  }

  // 4. Dynamic Generation from Key Engineering Points (if present)
  if (page.keyPointsAr && page.keyPointsAr.length > 0) {
    const primaryTakeawayAr = page.keyPointsAr[0];
    const primaryTakeawayEn = (page.keyPointsEn && page.keyPointsEn[0]) || primaryTakeawayAr;

    const keyPointQ: KnowledgeCheckQuestion = {
      id: `dyn-keypoint-${page.pageNumber}`,
      questionAr: `وفقاً للمفاهيم الهندسية المقررة في صفحة "${page.pageTitleAr}"، أي من العبارات التالية صحيحة علمياً وتطبيقياً؟`,
      questionEn: `According to the technical concepts established on page "${page.pageTitleEn}", which of the following statements is scientifically accurate?`,
      optionsAr: [
        primaryTakeawayAr,
        ...traps.keyPointDistractorsAr.slice(0, 3),
      ],
      optionsEn: [
        primaryTakeawayEn,
        ...traps.keyPointDistractorsEn.slice(0, 3),
      ],
      correctIndex: 0,
      explanationAr: `العبارة الصحيحة المؤكدة في محتوى الصفحة هي: "${primaryTakeawayAr}". أما بقية الخيارات فتمثل أخطاء تشغيلية أو كودية شائعة.`,
      explanationEn: `The verified fact highlighted in this page is: "${primaryTakeawayEn}". The remaining choices represent common operational or code traps.`,
      optionFeedbackAr: [
        `صحيح: ${primaryTakeawayAr}`,
        ...traps.keyPointFeedbackAr.slice(0, 3),
      ],
      optionFeedbackEn: [
        `Correct: ${primaryTakeawayEn}`,
        ...traps.keyPointFeedbackEn.slice(0, 3),
      ],
      mistakeSim: traps.defaultSim,
      conceptTagAr: 'المفاهيم الهندسية الجوهرية',
      conceptTagEn: 'Core Engineering Takeaways'
    };
    result.push(keyPointQ);
  }

  // 5. Fallback generator if fewer than 2 questions exist for this page
  if (result.length < 2) {
    const pageTitleAr = page.pageTitleAr;
    const pageTitleEn = page.pageTitleEn;
    const fallbackQ: KnowledgeCheckQuestion = {
      id: `dyn-concept-${page.pageNumber}`,
      questionAr: `ما هو الهدف الفني الرئيسي من دراسة "${pageTitleAr}" ضمن فحص ${bookDiscipline}؟`,
      questionEn: `What is the primary technical objective of studying "${pageTitleEn}" within ${bookDiscipline} inspection?`,
      optionsAr: [
        `فهم آليات التشغيل والتحكم في المتغيرات الفيزيائية لضمان دقة كشف وتوصيف العيوب وفق الكود`,
        ...traps.fallbackDistractorsAr.slice(0, 3),
      ],
      optionsEn: [
        `Understanding physical mechanisms and variable control to ensure code-compliant flaw detection and sizing`,
        ...traps.fallbackDistractorsEn.slice(0, 3),
      ],
      correctIndex: 0,
      explanationAr: `الهدف الهندسي المحوري لموضوع "${pageTitleAr}" هو ضبط المتغيرات وتطبيق المبادئ الفيزيائية لاكتشاف العيوب بدقة معيارية عالية تتوافق مع اشتراطات السلامة.`,
      explanationEn: `The core objective of "${pageTitleEn}" is controlling variables and applying physical principles for accurate flaw evaluation meeting safety codes.`,
      optionFeedbackAr: [
        'صحيح: التحكم المنهجي في المتغيرات المعايرة هو شرط الكشف الموثوق.',
        ...traps.keyPointFeedbackAr.slice(0, 3),
      ],
      optionFeedbackEn: [
        'Correct: disciplined variable control and calibration drive reliable NDE detection.',
        ...traps.keyPointFeedbackEn.slice(0, 3),
      ],
      mistakeSim: traps.defaultSim,
      conceptTagAr: 'أهداف الفحص المعياري',
      conceptTagEn: 'Inspection Objectives'
    };
    result.push(fallbackQ);
  }

  return result;
}
