import { Language } from '../types';
import { ENGINEERING_DISCIPLINES } from '../data/academyCurriculum';

export type ExamCertificationLevel = 'level1' | 'level2' | 'both';
export type ExamMethod =
  | 'all'
  | 'UT'
  | 'RT'
  | 'MT'
  | 'PT'
  | 'VT'
  | 'ET'
  | 'PAUT'
  | 'WELD'
  | 'PWHT'
  | 'API'
  | 'COAT'
  | 'QAQC';
export type ExamMode = 'timed' | 'study';
export type ExamDifficultyLevel = 'training' | 'standard' | 'strict_proctored' | 'speed_challenge';

export interface ExamBlueprintPreset {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  level: ExamCertificationLevel;
  method: ExamMethod;
  difficulty: ExamDifficultyLevel;
  questionCount: number;
  mode: ExamMode;
}

export const EXAM_BLUEPRINT_PRESETS: ExamBlueprintPreset[] = [
  {
    id: 'asnt_composite',
    titleAr: 'شامل ASNT التقليدي + الشروط العامة',
    titleEn: 'ASNT Composite (All Disciplines)',
    subtitleAr: '20 سؤالاً · 90 ث/س · L1 & L2',
    subtitleEn: '20 Qs · 90s/Q · L1 & L2',
    level: 'both',
    method: 'all',
    difficulty: 'standard',
    questionCount: 20,
    mode: 'timed',
  },
  {
    id: 'et_specialist',
    titleAr: 'التيارات الدوامية ET (مسبار/أنابيب/PEC)',
    titleEn: 'Eddy Current ET Specialist',
    subtitleAr: '10 أسئلة · معياري',
    subtitleEn: '10 Qs · Standard',
    level: 'both',
    method: 'ET',
    difficulty: 'standard',
    questionCount: 10,
    mode: 'timed',
  },
  {
    id: 'paut_tofd',
    titleAr: 'PAUT & TOFD مشدد',
    titleEn: 'PAUT / TOFD Proctored',
    subtitleAr: '10 أسئلة · 60 ث/س مشدد',
    subtitleEn: '10 Qs · 60s/Q Strict',
    level: 'both',
    method: 'PAUT',
    difficulty: 'strict_proctored',
    questionCount: 10,
    mode: 'timed',
  },
  {
    id: 'api_turnaround',
    titleAr: 'مفتش سلامة الأصول API 510/570/653',
    titleEn: 'API 510/570/653 Integrity',
    subtitleAr: '10 أسئلة · إيقافات الصيانة',
    subtitleEn: '10 Qs · Turnaround Focus',
    level: 'both',
    method: 'API',
    difficulty: 'strict_proctored',
    questionCount: 10,
    mode: 'timed',
  },
  {
    id: 'aws_cwi_pwht',
    titleAr: 'اللحام CWI & المعالجة PWHT',
    titleEn: 'Welding WPS/CWI Track',
    subtitleAr: '10 أسئلة · قياس ومعايير',
    subtitleEn: '10 Qs · Codes & Heat Input',
    level: 'both',
    method: 'WELD',
    difficulty: 'standard',
    questionCount: 10,
    mode: 'timed',
  },
  {
    id: 'coat_qaqc',
    titleAr: 'هندسة الطلاء SSPC & جودة QA/QC',
    titleEn: 'Coatings NACE & QA/QC Lab',
    subtitleAr: '10 أسئلة · تدريبي',
    subtitleEn: '10 Qs · Study & Prep',
    level: 'both',
    method: 'COAT',
    difficulty: 'training',
    questionCount: 10,
    mode: 'timed',
  },
];

export interface ExamFormulaRefItem {
  code: string;
  formula: string;
  titleAr: string;
  titleEn: string;
  noteAr: string;
  noteEn: string;
}

export const METHOD_FORMULA_SHEET: ExamFormulaRefItem[] = [
  {
    code: 'UT / PAUT',
    formula: 'sin(θ₁)/V₁ = sin(θ₂)/V₂  |  Full Skip = 2·T·tan(θ)',
    titleAr: 'قانون سنيل ومسافة القفزة الكاملة',
    titleEn: 'Snell’s Law & Full Skip Distance',
    noteAr: 'سرعة الفولاذ: طولي ~5920 m/s، قص ~3240 m/s، والحد الأدنى للخشونة ~λ/2.',
    noteEn: 'Carbon steel velocities: V_L ≈ 5920 m/s, V_S ≈ 3240 m/s; theoretical resolution ≈ λ/2.',
  },
  {
    code: 'RT',
    formula: 'Ug = F·d / D  |  I₂/I₁ = (d₁/d₂)²',
    titleAr: 'اللاتحديدية الهندسية وقانون التربيع العكسي',
    titleEn: 'Geometric Unsharpness & Inverse Square Law',
    noteAr: 'كثافة ASME T-282.1: X-Ray ≥ 1.8، Gamma ≥ 2.0، والحد الأقصى 4.0.',
    noteEn: 'ASME T-282.1 Density limits: X-ray ≥ 1.8, Gamma ≥ 2.0, Max = 4.0.',
  },
  {
    code: 'ET',
    formula: 'δ = 1 / √(π · f · μ · σ)',
    titleAr: 'عمق التغلغل القياسي للتيارات الدوامية',
    titleEn: 'Eddy Current Standard Depth of Penetration',
    noteAr: 'انفصال الطور بين الشق والرفع (Lift-Off) المثالي ≥ 40° إلى 90° في مستوي المعاوقة.',
    noteEn: 'Ideal impedance-plane phase separation between crack and lift-off ≥ 40°–90°.',
  },
  {
    code: 'WELD / PWHT',
    formula: 'HI (kJ/mm) = (η · V · I · 60) / (1000 · S)',
    titleAr: 'الدخل الحراري للحام ومعامل الكربون المكافئ',
    titleEn: 'Arc Welding Heat Input & Carbon Equivalent',
    noteAr: 'حد صلادة NACE MR0175 الشائع ≤ 22 HRC (248 HV). لحام P91 يلزمه PWHT عند 750–760°C.',
    noteEn: 'NACE MR0175 sour-service limit typically ≤ 22 HRC (248 HV); P91 PWHT max 760°C.',
  },
  {
    code: 'API 510/570',
    formula: 'RL = (t_actual - t_min) / CR_max  |  Max Int = min(RL/2, Code Cap)',
    titleAr: 'العمر المتبقي وقاعدة نصف العمر للـ API',
    titleEn: 'API Remaining Life & Half-Life Inspection Interval',
    noteAr: 'نطاق تآكل CUI الحرج للفولاذ -12°C إلى 175°C؛ ولستانلس 300 تشقق كلوريدي فوق 60°C.',
    noteEn: 'Carbon steel CUI band: -12°C to 175°C; Austenitic SS Cl-SCC risk peaks > 60°C.',
  },
  {
    code: 'COAT / QAQC',
    formula: 'T_steel ≥ T_dew + 3°C  |  WFT = DFT / VS%',
    titleAr: 'هامش نقطة الندى ومعادلة الفيلم الرطب والجاف',
    titleEn: 'Dew Point Margin & Wet/Dry Film Thickness',
    noteAr: 'إحصاء SSPC-PA 2: 5 بقع/10m² × 3 قراءات، نقطة توقف H إجبارية vs شاهد W.',
    noteEn: 'SSPC-PA 2: 5 spots/10m² x 3 readings; ITP Hold Point (H) stops work, Witness (W) notifies.',
  },
];

export interface ExamDifficultyConfig {
  id: ExamDifficultyLevel;
  nameAr: string;
  nameEn: string;
  secondsPerQuestion: number;
  descriptionAr: string;
  descriptionEn: string;
  allowPause: boolean;
}

export const EXAM_DIFFICULTY_TIERS: Record<ExamDifficultyLevel, ExamDifficultyConfig> = {
  training: {
    id: 'training',
    nameAr: 'تدريبي مريح (Training / Relaxed)',
    nameEn: 'Training / Relaxed Pace (120s/Q)',
    secondsPerQuestion: 120,
    descriptionAr: '120 ثانية لكل سؤال - وتيرة هادئة تتيح تحليل المعادلات والفقرات الكودية ومراجعة النظريات.',
    descriptionEn: '120 seconds/question - generous buffer to analyze formulas, clauses, and underlying physics.',
    allowPause: true
  },
  standard: {
    id: 'standard',
    nameAr: 'معياري كودي (Standard ASNT / ISO)',
    nameEn: 'Standard ASNT / ISO Benchmark (90s/Q)',
    secondsPerQuestion: 90,
    descriptionAr: '90 ثانية لكل سؤال - المعيار الرسمي المعتمد في اختبارات ASNT SNT-TC-1A و ISO 9712.',
    descriptionEn: '90 seconds/question - standard accredited benchmark used in ASNT and ISO 9712 exams.',
    allowPause: true
  },
  strict_proctored: {
    id: 'strict_proctored',
    nameAr: 'رسمي مشدد مع مراقب (Strict Proctored Prometric)',
    nameEn: 'Strict Proctored / Prometric (60s/Q)',
    secondsPerQuestion: 60,
    descriptionAr: '60 ثانية لكل سؤال - بيئة اختبار حقيقية محوسبة تحاكي مراكز الاختبارات الدولية دون إمكانية إيقاف مؤقت.',
    descriptionEn: '60 seconds/question - authentic computer-based testing pace under strict proctored rules without pause.',
    allowPause: false
  },
  speed_challenge: {
    id: 'speed_challenge',
    nameAr: 'تحدي السرعة الميدانية (Field Shutdown Crunch)',
    nameEn: 'Rapid Field Shutdown Challenge (45s/Q)',
    secondsPerQuestion: 45,
    descriptionAr: '45 ثانية لكل سؤال - محاكاة لضغوط العمل الميداني في إيقافات المصافي وتقييم العيوب الفوري.',
    descriptionEn: '45 seconds/question - high-pressure turnaround simulation demanding rapid decision-making.',
    allowPause: false
  }
};

export interface ExamQuestion {
  id: string;
  level: 'level1' | 'level2';
  method:
    | 'UT'
    | 'RT'
    | 'MT'
    | 'PT'
    | 'VT'
    | 'ET'
    | 'PAUT'
    | 'WELD'
    | 'PWHT'
    | 'API'
    | 'COAT'
    | 'QAQC'
    | 'General';
  sourceModuleId: string;
  sourceModuleName: { ar: string; en: string };
  codeReference: string;
  category: 'principles_physics' | 'calibration_equipment' | 'inspection_procedure' | 'flaw_sizing_evaluation' | 'acceptance_criteria' | 'duties_responsibility';
  question: { ar: string; en: string };
  options: { ar: string[]; en: string[] };
  correctIndex: number;
  explanation: { ar: string; en: string };
  needsSmeReview?: boolean;
  reviewStatus?: 'draft' | 'needs_sme_review' | 'approved';
  reviewNote?: { ar: string; en: string };
}

export interface GeneratedExam {
  examId: string;
  generatedAt: string;
  targetLevel: ExamCertificationLevel;
  targetMethod: ExamMethod;
  difficulty: ExamDifficultyLevel;
  mode: ExamMode;
  secondsPerQuestion: number;
  timeLimitSeconds: number;
  passingThresholdPct: number;
  questions: ExamQuestion[];
  sourceModulesSummary: {
    id: string;
    nameAr: string;
    nameEn: string;
    level: string;
    questionCount: number;
  }[];
}

export interface ExamResultSummary {
  totalQuestions: number;
  answeredQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  scorePct: number;
  passingThresholdPct: number;
  isPassed: boolean;
  timeSpentSeconds: number;
  allocatedTimeSeconds: number;
  averageSecondsPerQuestion: number;
  pacingEvaluation: {
    grade: 'optimal' | 'moderate' | 'rushed' | 'overtime';
    labelAr: string;
    labelEn: string;
    feedbackAr: string;
    feedbackEn: string;
  };
  difficulty: ExamDifficultyLevel;
  methodBreakdown: Record<string, { total: number; correct: number; pct: number }>;
  levelBreakdown: Record<string, { total: number; correct: number; pct: number }>;
  categoryBreakdown: Record<string, { total: number; correct: number; pct: number }>;
  flaggedIndices: number[];
  userAnswers: Record<number, number>;
  recommendedModules: {
    moduleId: string;
    nameAr: string;
    nameEn: string;
    reasonAr: string;
    reasonEn: string;
  }[];
}

// -----------------------------------------------------------------------------
// Comprehensive Master Question Pool Grounded in Curriculum Modules & Codes
// -----------------------------------------------------------------------------
const MASTER_CURRICULUM_QUESTIONS: ExamQuestion[] = [
  // ===========================================================================
  // LEVEL 1: ULTRASONIC TESTING (UT)
  // ===========================================================================
  {
    id: 'l1_ut_01',
    level: 'level1',
    method: 'UT',
    sourceModuleId: 'mod_c_ut',
    sourceModuleName: { ar: 'الوحدة UT-1: أساسيات الموجات فوق الصوتية والمعايرة', en: 'Module UT-1: Ultrasonic Fundamentals & Calibration' },
    codeReference: 'ASTM E1316 / SNT-TC-1A Level 1 UT',
    category: 'principles_physics',
    question: {
      ar: 'ما هي السرعة الصوتية التقريبية للموجات الطولية (Longitudinal Waves) في الصلب الكربوني عند درجة حرارة الغرفة؟',
      en: 'What is the approximate longitudinal acoustic wave velocity in carbon steel at ambient temperature?'
    },
    options: {
      ar: ['5920 متر/ثانية (5.92 مم/ميكروثانية)', '3240 متر/ثانية (3.24 مم/ميكروثانية)', '1480 متر/ثانية (1.48 مم/ميكروثانية)', '6400 متر/ثانية (6.40 مم/ميكروثانية)'],
      en: ['5920 m/s (5.92 mm/µs)', '3240 m/s (3.24 mm/µs)', '1480 m/s (1.48 mm/µs)', '6400 m/s (6.40 mm/µs)']
    },
    correctIndex: 0,
    explanation: {
      ar: 'تبلغ سرعة الموجات الطولية في الفولاذ الكربوني حوالي 5920 م/ث (أو 0.233 بوصة/ميكروثانية)، بينما سرعة موجات القص المستعرضة هي 3240 م/ث.',
      en: 'Longitudinal wave velocity in standard carbon steel is approximately 5920 m/s (0.233 in/µs), whereas transverse shear wave velocity is roughly 3240 m/s.'
    }
  },
  {
    id: 'l1_ut_02',
    level: 'level1',
    method: 'UT',
    sourceModuleId: 'mod_c_ut',
    sourceModuleName: { ar: 'الوحدة UT-1: أساسيات الموجات فوق الصوتية والمعايرة', en: 'Module UT-1: Ultrasonic Fundamentals & Calibration' },
    codeReference: 'ASME Section V Art. 4 T-434.1',
    category: 'calibration_equipment',
    question: {
      ar: 'على قالب المعايرة القياسي V1 (IIW Type 1 Block)، ما هو نصف القطر المستخدم لمعايرة المدى ونقطة خروج المسبار (Index Point)؟',
      en: 'On the standard V1 (IIW Type 1) calibration block, what radius curved surface is used to calibrate range and verify probe index point?'
    },
    options: {
      ar: ['نصف قطر 100 مم', 'نصف قطر 25 مم', 'نصف قطر 50 مم', 'نصف قطر 200 مم'],
      en: ['100 mm radius curve', '25 mm radius curve', '50 mm radius curve', '200 mm radius curve']
    },
    correctIndex: 0,
    explanation: {
      ar: 'يتميز قالب IIW V1 بقوس نصف قطره 100 مم يعكس صدى رئيسياً عند 100 مم، ويستخدم لتحديد نقطة انبعاث الحزمة وزمن تأخير الإسفين بدقة.',
      en: 'The IIW V1 block features a 100 mm radius cylindrical quadrant reflecting an echo at exactly 100 mm, used to zero probe delay and locate the probe beam index point.'
    }
  },
  {
    id: 'l1_ut_03',
    level: 'level1',
    method: 'UT',
    sourceModuleId: 'mod_c_ut',
    sourceModuleName: { ar: 'الوحدة UT-1: أساسيات الموجات فوق الصوتية والمعايرة', en: 'Module UT-1: Ultrasonic Fundamentals & Calibration' },
    codeReference: 'ASNT SNT-TC-1A Scope of Level 1',
    category: 'duties_responsibility',
    question: {
      ar: 'وفقاً لـ ASNT SNT-TC-1A، ما هي حدود صلاحية فني المستوى الأول (Level 1 Technician) في الفحص بالموجات فوق الصوتية؟',
      en: 'According to ASNT SNT-TC-1A, what is the authoritative scope of a certified Level 1 UT technician?'
    },
    options: {
      ar: [
        'معايرة الجهاز وتنفيذ الفحص وتسجيل القياسات وفق إجراء مكتوب وتحت إشراف، دون إصدار قرار قبول أو رفض نهائي',
        'صياغة إجراءات الفحص واعتماد تقارير القبول والرفض الرسمية أمام العميل مباشرة',
        'تعديل كود القبول والرفض وتحديد نسبة العيوب المسموح بها حسب تقديره الفني',
        'تدريب وتأهيل فنيي المستوى الثاني واعتماد شهاداتهم'
      ],
      en: [
        'Calibrate instruments, conduct tests, and record readings per written procedure under supervision, without final pass/reject disposition',
        'Draft examination procedures and independently sign official client acceptance reports',
        'Alter contract acceptance codes and modify defect tolerances at personal discretion',
        'Train and qualify Level II personnel and sign their central credentials'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تنص توصيات SNT-TC-1A على أن فني المستوى الأول مؤهل لإجراء المعايرة المحددة وتنفيذ الفحص وتسجيل النتائج فقط، بينما يتطلب تفسير وتقييم العيوب وتوقيع التقارير مستوى ثانياً على الأقل.',
      en: 'SNT-TC-1A specifies Level 1 technicians perform specific calibrations and tests under supervision and document results, while final flaw interpretation and report endorsement require Level 2 certification.'
    }
  },
  {
    id: 'l1_ut_04',
    level: 'level1',
    method: 'UT',
    sourceModuleId: 'mod_c_acad_1',
    sourceModuleName: { ar: 'الوحدة الأكاديمية 1: فيزياء الموجات الصوتية وقانون سنيل', en: 'Academic Module 1: Acoustic Physics & Snell’s Law' },
    codeReference: 'ASME Sec V Art. 4 Mandatory App.',
    category: 'principles_physics',
    question: {
      ar: 'ماذا تسمى ظاهرة تحول جزء من طاقة الموجة الطولية الساقطة بزاوية مائلة على السطح الفاصل إلى موجة قص مستعرضة؟',
      en: 'What phenomenon describes the conversion of incident longitudinal wave energy at an oblique boundary into transverse shear wave energy?'
    },
    options: {
      ar: ['التحويل النمطي (Mode Conversion)', 'التشتت الحيودي (Diffraction Scattering)', 'التخميد الكهروإجهادي (Piezoelectric Damping)', 'الرنين التوافقي (Harmonic Resonance)'],
      en: ['Mode Conversion', 'Diffraction Scattering', 'Piezoelectric Damping', 'Harmonic Resonance']
    },
    correctIndex: 0,
    explanation: {
      ar: 'عندما تسقط موجة صوتية بزاوية مائلة على حد فاصل بين وسطين مختلفي الكثافة والسرعة، يحدث تحويل نمطي (Mode Conversion) تنشأ عنه موجات طولية ومستعرضة منعكسة ومنكسرة.',
      en: 'When acoustic waves strike a boundary between media of differing acoustic impedances at an oblique angle, Mode Conversion generates both longitudinal and shear components.'
    }
  },

  // ===========================================================================
  // LEVEL 1: RADIOGRAPHIC TESTING (RT)
  // ===========================================================================
  {
    id: 'l1_rt_01',
    level: 'level1',
    method: 'RT',
    sourceModuleId: 'mod_c_rt',
    sourceModuleName: { ar: 'الوحدة RT-1: التصوير الإشعاعي والسلامة الإشعاعية', en: 'Module RT-1: Radiographic Testing & Radiation Safety' },
    codeReference: 'IAEA SSG-11 / 10 CFR 20 Radiation Safety',
    category: 'principles_physics',
    question: {
      ar: 'إذا كانت شدة الإشعاع المقاسة على مسافة 2 متر من مصدر إشعاعي هي 100 mR/h، فما هي الشدة عند مسافة 4 أمتار طبقاً لقانون التربيع العكسي؟',
      en: 'If radiation intensity measured at 2 meters from a radioactive source is 100 mR/h, what is the intensity at 4 meters per Inverse Square Law?'
    },
    options: {
      ar: ['25 mR/h (تنخفض إلى الربع)', '50 mR/h (تنخفض إلى النصف)', '12.5 mR/h (تنخفض إلى الثمن)', '200 mR/h (تتضاعف مرتين)'],
      en: ['25 mR/h (drops to one-quarter)', '50 mR/h (drops by half)', '12.5 mR/h (drops to one-eighth)', '200 mR/h (doubles)']
    },
    correctIndex: 0,
    explanation: {
      ar: 'وفق قانون التربيع العكسي (I1 × d1² = I2 × d2²)، عند مضاعفة المسافة من 2م إلى 4م، تنخفض الشدة بمقدار 2² = 4 أضعاف: 100 / 4 = 25 mR/h.',
      en: 'By the Inverse Square Law (I1 × d1² = I2 × d2²), doubling the distance from 2m to 4m reduces intensity by a factor of 2² = 4, yielding 100 / 4 = 25 mR/h.'
    }
  },
  {
    id: 'l1_rt_02',
    level: 'level1',
    method: 'RT',
    sourceModuleId: 'mod_c_rt',
    sourceModuleName: { ar: 'الوحدة RT-1: التصوير الإشعاعي والسلامة الإشعاعية', en: 'Module RT-1: Radiographic Testing & Radiation Safety' },
    codeReference: 'ASME Section V Art. 2 T-277.1',
    category: 'inspection_procedure',
    question: {
      ar: 'أين يجب وضع مؤشر جودة الصورة السلكي (Wire IQI) طبقاً لكود ASME Section V Article 2 كقاعدة عامة؟',
      en: 'Where should the wire image quality indicator (Wire IQI) generally be placed per ASME Section V Article 2?'
    },
    options: {
      ar: [
        'على جانب المصدر (Source Side) مع توجيه الأسلاك عمودياً على محور اللحام',
        'على جانب الفيلم (Film Side) أسفل شريط الرصاص الواقي دائماً',
        'داخل علبة الفيلم بين شاشتي الرصاص الأمامية والخلفية',
        'في أي مكان عشوائي على سطح العينة دون اشتراط اتجاه معين'
      ],
      en: [
        'On the source side with wires oriented perpendicular to the weld axis',
        'On the film side underneath the backing lead sheet at all times',
        'Inside the film cassette between front and rear lead screens',
        'Any random location on the component surface with no directional requirement'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط ASME Sec V Art. 2 وضع الـ IQI على جانب المصدر (Source Side) موجهاً عمودياً على خط اللحام، ولا يُسمح بوضعه على جانب الفيلم إلا في حال تعذر الوصول لجانب المصدر مع وضع حرف F الرصاصي.',
      en: 'ASME Sec V Art. 2 mandates placing the IQI on the source side with wires perpendicular to the weld seam. Film-side placement is only permitted when source side is inaccessible, accompanied by a lead letter F.'
    }
  },
  {
    id: 'l1_rt_03',
    level: 'level1',
    method: 'RT',
    sourceModuleId: 'mod_c_rt',
    sourceModuleName: { ar: 'الوحدة RT-1: التصوير الإشعاعي والسلامة الإشعاعية', en: 'Module RT-1: Radiographic Testing & Radiation Safety' },
    codeReference: 'ASME Section V Art. 2 T-284',
    category: 'calibration_equipment',
    question: {
      ar: 'ما هو الغرض من وضع حرف الرصاص "B" خلف كاسيت الفيلم أثناء التصوير الإشعاعي؟',
      en: 'What is the purpose of placing a lead letter "B" behind the film cassette during radiographic exposure?'
    },
    options: {
      ar: [
        'التحقق من عدم وجود إشعاع خلفي متشتت (Backscatter Radiation) قد يضبب الفيلم',
        'قياس الكثافة البصرية الأساسية لمعدن الأساس',
        'تحديد اتجاه سريان المائع داخل الأنبوب',
        'تحديد نوع النظير المشع المستخدم تلقائياً'
      ],
      en: [
        'To verify absence of excessive backscatter radiation fogging the radiograph',
        'To measure base metal radiographic optical density',
        'To indicate fluid flow direction inside the pipe spool',
        'To automatically identify the radioisotope energy spectrum'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'إذا ظهر خيال الحرف B الخفيف (Light image of B) على خلفية الفيلم بعد التحميض، فهذا دليل على وصول إشعاع مرتد من الخلف يستوجب إعادة التصوير مع تدريع إضافي.',
      en: 'If a light image of the lead letter "B" appears on the darker radiograph background, excessive backscatter radiation reached the film, invalidating the exposure.'
    }
  },

  // ===========================================================================
  // LEVEL 1: MAGNETIC PARTICLE TESTING (MT)
  // ===========================================================================
  {
    id: 'l1_mt_01',
    level: 'level1',
    method: 'MT',
    sourceModuleId: 'mod_c_mt',
    sourceModuleName: { ar: 'الوحدة MT-1: فحص الجسيمات المغناطيسية', en: 'Module MT-1: Magnetic Particle Testing' },
    codeReference: 'ASME Section V Art. 7 T-762 / ASTM E709',
    category: 'calibration_equipment',
    question: {
      ar: 'ما هي قوة الرفع الميكانيكية (Lifting Power) الدنيا المطلوبة للشوكة الكهرومغناطيسية بالتيار المتردد (AC Yoke) عند أقصى تباعد قطبي؟',
      en: 'What is the minimum lifting power required for an AC electromagnetic yoke at maximum pole spacing per ASME Section V Article 7?'
    },
    options: {
      ar: ['10 رطل (4.5 كجم)', '40 رطل (18.1 كجم)', '20 رطل (9.1 كجم)', '5 رطل (2.3 كجم)'],
      en: ['10 lb (4.5 kg)', '40 lb (18.1 kg)', '20 lb (9.1 kg)', '5 lb (2.3 kg)']
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط كود ASME Sec V Art. 7 فحص قدرة رفع الـ AC Yoke بوزن معاير لا يقل عن 10 أرطال (4.5 كجم) عند تباعد الأقطاب المستخدم، بينما شوكة التيار المستمر DC تتطلب 40 رطلاً (18.1 كجم).',
      en: 'ASME Section V Art. 7 mandates that an AC electromagnetic yoke must lift at least 10 lb (4.5 kg) at maximum operating pole spacing, whereas a DC yoke must lift 40 lb (18.1 kg).'
    }
  },
  {
    id: 'l1_mt_02',
    level: 'level1',
    method: 'MT',
    sourceModuleId: 'mod_c_mt',
    sourceModuleName: { ar: 'الوحدة MT-1: فحص الجسيمات المغناطيسية', en: 'Module MT-1: Magnetic Particle Testing' },
    codeReference: 'ASTM E709 / ISO 9934-1',
    category: 'inspection_procedure',
    question: {
      ar: 'لكشف العيوب السطحية في جميع الاتجاهات بواسطة الشوكة الكهرومغناطيسية (Yoke)، كم شوط فحص يلزم لكل موقع؟',
      en: 'To reliably detect surface discontinuities in all orientations using an electromagnetic yoke, how many inspection passes are required at each location?'
    },
    options: {
      ar: [
        'شوطان متعامدان بزاوية 90 درجة تقريباً لتغطية خطوط الفيض المغناطيسي في الاتجاهين',
        'شوط واحد طولي فقط يكفي إذا كانت شدة التيار عالية',
        'أربعة أشواط دائرية متتالية بزاوية 45 درجة',
        'شوط سطحي وشوط عكسي من الجهة المقابلة للمعدن فقط'
      ],
      en: [
        'Two perpendicular passes (~90 degrees) to orient magnetic flux across all flaw directions',
        'A single longitudinal pass is sufficient if amperage is high',
        'Four consecutive circular passes at 45 degree increments',
        'One front pass and one opposite-side back pass only'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تظهر مؤشرات الجسيمات المغناطيسية فقط عندما تقطع خطوط الفيض العيب بزاوية قائمة تقريباً، لذا يجب إجراء فحصين متعامدين (90°) لضمان كشف الشروخ الطولية والعرضية.',
      en: 'Magnetic flux leakage is maximized when flux lines cross discontinuities perpendicularly. Therefore, codes mandate two mutually perpendicular examinations (~90°) per area.'
    }
  },

  // ===========================================================================
  // LEVEL 1: LIQUID PENETRANT TESTING (PT)
  // ===========================================================================
  {
    id: 'l1_pt_01',
    level: 'level1',
    method: 'PT',
    sourceModuleId: 'mod_c_pt',
    sourceModuleName: { ar: 'الوحدة PT-1: فحص السائل النافذ ومراقبة التغلغل', en: 'Module PT-1: Penetrant Testing & Dwell Control' },
    codeReference: 'ASME Section V Art. 6 T-652 / ASTM E165',
    category: 'inspection_procedure',
    question: {
      ar: 'ما هو نطاق درجة الحرارة المعتمد لسطح قطعة الاختبار وسائل التغلغل وفق ASME Section V Article 6 دون الحاجة لمعايرة إضافية؟',
      en: 'What is the standard qualified temperature range for component surface and penetrant materials per ASME Section V Article 6 without special qualification?'
    },
    options: {
      ar: ['من 50°F إلى 125°F (من 10°C إلى 52°C)', 'من 32°F إلى 100°F (من 0°C إلى 38°C)', 'من 70°F إلى 150°F (من 21°C إلى 65°C)', 'من 0°F إلى 200°F (من -18°C إلى 93°C)'],
      en: ['50°F to 125°F (10°C to 52°C)', '32°F to 100°F (0°C to 38°C)', '70°F to 150°F (21°C to 65°C)', '0°F to 200°F (-18°C to 93°C)']
    },
    correctIndex: 0,
    explanation: {
      ar: 'ينص ASME Section V Art. 6 على أن الفحص القياسي يتم بين 50°F و 125°F (10°C إلى 52°C). وإذا تجاوزت الحرارة هذا النطاق، يجب تأهيل الإجراء بمقارنة شريحة ألمنيوم متشققة (Comparator Block).',
      en: 'ASME Section V Art. 6 specifies standard penetrant examination temperatures between 50°F and 125°F (10°C to 52°C). Operations outside this range require comparator block qualification.'
    }
  },
  {
    id: 'l1_pt_02',
    level: 'level1',
    method: 'PT',
    sourceModuleId: 'mod_c_pt',
    sourceModuleName: { ar: 'الوحدة PT-1: فحص السائل النافذ ومراقبة التغلغل', en: 'Module PT-1: Penetrant Testing & Dwell Control' },
    codeReference: 'ASME Section V Art. 6 T-673.3',
    category: 'inspection_procedure',
    question: {
      ar: 'عند إزالة سائل التغلغل الزائد القابل للإزالة بالمذيب (Method C)، كيف يجب مسح السطح؟',
      en: 'When removing excess solvent-removable penetrant (Method C), how must the surface be wiped?'
    },
    options: {
      ar: [
        'مسح السطح أولاً بقطعة قماش جافة ونظيفة، ثم بقطعة قماش مبللة بالمذيب بشكل خفيف دون رش المذيب مباشرة على القطعة',
        'رش المذيب السائل بضغط عالٍ مباشرة على وصلة اللحام لإذابة السائل النافذ سريعاً',
        'غسل السطح بتيار ماء ساخن عند 60 درجة مئوية',
        'فرك السطح بفرشاة سلكية خشنة لإزالة كل أثر للصبغة'
      ],
      en: [
        'Wipe first with clean dry cloth, then with a cloth lightly moistened with solvent—never spraying solvent directly on the surface',
        'Spray liquid solvent at high pressure directly onto the weld seam to flush penetrant quickly',
        'Wash surface with high-velocity hot water rinse at 60°C',
        'Scrub the surface with a stiff wire wheel to strip all residual dye'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يُحظر تماماً رش المذيب مباشرة على سطح الفحص لأنه يؤدي إلى غسيل مفرط (Over-washing) واستخلاص السائل النافذ من داخل الشروخ والعيوب الدقيقة.',
      en: 'Flushing or spraying solvent directly onto the test surface is strictly forbidden because it washes penetrant out of shallow discontinuities, masking defects.'
    }
  },

  // ===========================================================================
  // LEVEL 1: VISUAL TESTING (VT)
  // ===========================================================================
  {
    id: 'l1_vt_01',
    level: 'level1',
    method: 'VT',
    sourceModuleId: 'mod_c_vt',
    sourceModuleName: { ar: 'الوحدة VT-1: الفحص البصري والإضاءة وتوثيق اللحام', en: 'Module VT-1: Visual Testing & Weld Geometry' },
    codeReference: 'ASME Section V Art. 9 T-952 / ISO 17637',
    category: 'inspection_procedure',
    question: {
      ar: 'ما هي شدة الإضاءة الدنيا (Illumination) المطلوبة على سطح الفحص البصري المباشر وفق ASME Section V Article 9؟',
      en: 'What is the minimum surface illumination required for direct visual examination per ASME Section V Article 9?'
    },
    options: {
      ar: ['1000 لوكس (100 foot-candles)', '500 لوكس (50 foot-candles)', '250 لوكس (25 foot-candles)', '1500 لوكس (150 foot-candles)'],
      en: ['1000 lux (100 foot-candles)', '500 lux (50 foot-candles)', '250 lux (25 foot-candles)', '1500 lux (150 foot-candles)']
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط ASME Section V Art. 9 توفير إضاءة لا تقل عن 1000 lux (100 foot-candles) على السطح المفحوص، ويتم التحقق منها بمقياس لوكس معاير قبل وأثناء الفحص.',
      en: 'ASME Section V Art. 9 mandates a minimum illumination of 1000 lux (100 fc) on the inspection surface, verified using a calibrated light meter.'
    }
  },
  {
    id: 'l1_vt_02',
    level: 'level1',
    method: 'VT',
    sourceModuleId: 'mod_c_vt',
    sourceModuleName: { ar: 'الوحدة VT-1: الفحص البصري والإضاءة وتوثيق اللحام', en: 'Module VT-1: Visual Testing & Weld Geometry' },
    codeReference: 'ASME Section V Art. 9 T-952',
    category: 'inspection_procedure',
    question: {
      ar: 'في الفحص البصري المباشر (Direct Visual Examination)، ما هي أقصى مسافة وأصغر زاوية نظر مسموح بها للعين بالنسبة للسطح المفحوص؟',
      en: 'In direct visual examination per ASME Sec V Art. 9, what are the maximum viewing distance and minimum viewing angle?'
    },
    options: {
      ar: [
        'مسافة لا تزيد عن 24 بوصة (600 مم) وزاوية لا تقل عن 30 درجة مع السطح',
        'مسافة لا تزيد عن 36 بوصة (900 مم) وزاوية لا تقل عن 45 درجة مع السطح',
        'مسافة لا تزيد عن 12 بوصة (300 مم) وزاوية قائمة 90 درجة حصراً',
        'مسافة لا تزيد عن 48 بوصة (1200 مم) بدون اشتراط زاوية محددة'
      ],
      en: [
        'Distance not exceeding 24 inches (600 mm) at an angle not less than 30 degrees to the surface',
        'Distance not exceeding 36 inches (900 mm) at an angle not less than 45 degrees to the surface',
        'Distance not exceeding 12 inches (300 mm) strictly at 90 degrees',
        'Distance not exceeding 48 inches (1200 mm) with no angular restriction'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط كود ASME Sec V Art. 9 أن تكون عين الفاحص على مسافة لا تتجاوز 24 بوصة (600 مم) من سطح الفحص وبزاوية لا تقل عن 30 درجة بالنسبة لمستوي السطح.',
      en: 'ASME Sec V Art. 9 defines direct visual inspection as placing the inspector eye within 24 inches (600 mm) of the surface at an angle not less than 30 degrees.'
    }
  },

  // ===========================================================================
  // LEVEL 2: ULTRASONIC TESTING (UT) - FLAW SIZING & CODES
  // ===========================================================================
  {
    id: 'l2_ut_01',
    level: 'level2',
    method: 'UT',
    sourceModuleId: 'mod_c2_1',
    sourceModuleName: { ar: 'الوحدة 1: تحليل وتفسير مؤشرات العيوب ومعايرة الأجهزة', en: 'Module 1: Flaw Sizing, DAC Curves & Interpretation' },
    codeReference: 'ASME Section V Art. 4 Mandatory App. I',
    category: 'calibration_equipment',
    question: {
      ar: 'عند بناء منحنى تصحيح السعة مع المسافة (DAC Curve) على بلوك ASME الأساسي ذو الثقوب الجانبية (SDH)، ما هي وظيفة المنحنى الأساسية؟',
      en: 'When establishing a Distance-Amplitude Correction (DAC) curve on an ASME basic block with side-drilled holes, what is its primary engineering purpose?'
    },
    options: {
      ar: [
        'تعويض التوهين الهندسي وتشتت الحزمة الصوتية عبر المسار الصوتي لمقارنة أحجام العيوب على أعماق مختلفة',
        'زيادة تردد المسبار الصوتي تلقائياً كلما زاد سمك المعدن',
        'تحويل الموجة المستعرضة إلى موجة طولية داخل المعدن المفحوص',
        'قياس سرعة انتشار الصوت بدقة خالية من الأخطاء'
      ],
      en: [
        'Compensate for attenuation and beam spread across sound path to evaluate equal reflector sizes at varying depths',
        'Automatically raise probe frequency as component thickness increases',
        'Convert transverse shear waves to longitudinal waves inside the test specimen',
        'Measure acoustic propagation velocity with zero experimental bias'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يعوض منحنى DAC التوهين الصوتي وتشتت الحزمة في المجال البعيد، مما يتيح تقييم سعة الإشارة الناتجة عن عيب معين بالنسبة لمرجع قياسي عند أي عمق.',
      en: 'A DAC curve equalizes echo amplitude variations caused by material attenuation and beam spreading, allowing standardized flaw evaluation regardless of depth.'
    }
  },
  {
    id: 'l2_ut_02',
    level: 'level2',
    method: 'UT',
    sourceModuleId: 'mod_c2_1',
    sourceModuleName: { ar: 'الوحدة 1: تحليل وتفسير مؤشرات العيوب ومعايرة الأجهزة', en: 'Module 1: Flaw Sizing, DAC Curves & Interpretation' },
    codeReference: 'BS EN ISO 16826 / ASME Sec V Art. 4',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'في تحديد طول العيوب المستوية (Planar Flaws) بتقنية هبوط الـ 6 ديسيبل (6dB Drop Technique)، متى يتم تسجيل حافتي العيب؟',
      en: 'In sizing planar flaw length via the 6dB Drop technique, when are the two boundary edges of the discontinuity recorded?'
    },
    options: {
      ar: [
        'عندما تهبط سعة الصدى إلى 50% من أقصى سعة مسجلة عند تحريك المسبار على جانبي العيب',
        'عندما تتلاشى إشارة الصدى بالكامل داخل خط الضوضاء الخلفية (Grass noise)',
        'عندما تتضاعف سعة الصدى وتصل إلى 100% من ارتفاع الشاشة الكامل',
        'عندما ترتفع الإشارة بمقدار 6 dB فوق مستوى الـ DAC الأساسي'
      ],
      en: [
        'When echo amplitude drops to 50% (-6dB) of peak amplitude as probe traverses past flaw extremities',
        'When the echo signal completely disappears into basegrass noise',
        'When echo amplitude doubles and saturates 100% full screen height',
        'When the signal rises 6dB above the baseline DAC reference'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تقنية هبوط الـ 6 dB تعتمد على أن نصف طاقة الحزمة الصوتية تسقط خارج طرف العيب عند هبوط الإشارة إلى 50% (-6dB)، مما يحدد أطراف العيب المستوي بدقة.',
      en: 'The 6dB drop method assumes the center of the beam is positioned over the physical edge of a planar reflector when the echo drops by half (-6dB / 50% FSH).'
    }
  },
  {
    id: 'l2_ut_03',
    level: 'level2',
    method: 'UT',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'ASME Section VIII Div 1 Mandatory App. 12',
    category: 'acceptance_criteria',
    needsSmeReview: false,
    reviewStatus: 'approved',
    reviewNote: {
      ar: 'تمت المراجعة بناءً على تأكيد المالك؛ يُنصح بالتحقق من إصدار الكود ونطاقه قبل النشر الخارجي.',
      en: 'Reviewed per owner confirmation; verify applicable code edition and scope before external publication.'
    },
    question: {
      ar: 'وفق كود ASME Section VIII Div 1 Appendix 12 للفحص بالموجات فوق الصوتية، ما هو معيار الرفض للمؤشرات الخطية ذات السعة التي تتجاوز مستوى المرجع (100% DAC)؟',
      en: 'Under ASME Section VIII Div 1 Appendix 12 for Ultrasonic Examination, what is the rejection criterion for linear indications exceeding 100% DAC?'
    },
    options: {
      ar: [
        'تُرفض أي مؤشرات شروخ أو نقص تغلغل أو نقص اندماج خطي بغض النظر عن طولها',
        'تُقبل جميع الشروخ إذا كان طولها أقل من 19 مم (0.75 بوصة)',
        'تُقبل المؤشرات الخطية إذا لم يتجاوز ارتفاع الصدى 120% من الشاشة',
        'يُسمح بنقص التغلغل حتى 25% من سمك الجدار في جميع الظروف'
      ],
      en: [
        'All cracks, lack of penetration, and lack of fusion are strictly rejectable regardless of length',
        'All cracks are acceptable provided their length is less than 19 mm (0.75 in)',
        'Linear indications are acceptable if echo amplitude remains under 120% FSH',
        'Lack of penetration is permitted up to 25% of nominal wall thickness under all conditions'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يحظر ASME Section VIII Div 1 Appendix 12 وجود أي شروخ (Cracks) أو نقص تغلغل (Lack of Penetration) أو نقص اندماج (Lack of Fusion) أياً كان طولها، وتعتبر عيوباً مرفوضة حتماً.',
      en: 'ASME Section VIII Div 1 Appendix 12 explicitly classifies all cracks, lack of penetration, and lack of fusion as unconditionally rejectable regardless of measured length.'
    }
  },

  // ===========================================================================
  // LEVEL 2: RADIOGRAPHIC TESTING (RT) - FILM INTERPRETATION & DENSITY
  // ===========================================================================
  {
    id: 'l2_rt_01',
    level: 'level2',
    method: 'RT',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'ASME Section V Art. 2 T-282.1',
    category: 'inspection_procedure',
    question: {
      ar: 'ما هو المدى المسموح به للكثافة الضوئية (Transmitted Optical Density) عبر جسم اللحام عند التصوير بأشعة جاما وفق ASME Section V Article 2؟',
      en: 'What is the acceptable transmitted optical density range through weld area for gamma radiography per ASME Section V Article 2?'
    },
    options: {
      ar: ['من 2.0 إلى 4.0', 'من 1.5 إلى 3.0', 'من 1.0 إلى 2.5', 'من 2.5 إلى 5.0'],
      en: ['2.0 to 4.0', '1.5 to 3.0', '1.0 to 2.5', '2.5 to 5.0']
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط ASME Section V Art. 2 أن تكون الكثافة البصرية بين 1.8 و 4.0 لأشعة إكس، وبين 2.0 و 4.0 لأشعة جاما عند فحص الفيلم بمفرده (Single Film Viewing).',
      en: 'ASME Section V Art. 2 mandates optical density between 1.8 and 4.0 for X-radiographs, and 2.0 to 4.0 for gamma radiographs during single-film viewing.'
    }
  },
  {
    id: 'l2_rt_02',
    level: 'level2',
    method: 'RT',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'API 1104 Section 9 / ASME B31.3',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'على فيلم أشعة لحام، ظهر مؤشر داكن ومستقيم ذو حواف غير منتظمة ويقع موازياً لخط منتصف اللحام على طول الجذر. ما هو العيب المرجح؟',
      en: 'On a weld radiograph, a dark, straight linear indication with irregular edges appears parallel to the weld centerline along the root. What is the most probable defect?'
    },
    options: {
      ar: [
        'نقص تغلغل في الجذر (Incomplete Root Penetration)',
        'تداخل معدن التنجستن (Tungsten Inclusion)',
        'قضم خارجي في التاج (External Undercut)',
        'مسامية كروية مبعثرة (Scattered Porosity)'
      ],
      en: [
        'Incomplete Root Penetration (Inadequate Penetration)',
        'Tungsten Inclusion',
        'External Crown Undercut',
        'Scattered Spherical Porosity'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'نقص التغلغل يظهر كخط داكن ومستقيم ومستمر أو متقطع على طول مركز جذر اللحام ناتج عن عدم انصهار حافتي الجذر معاً، بينما التنجستن يظهر أبيض ساطعاً.',
      en: 'Incomplete penetration manifests as a continuous or intermittent dark straight line along the root center due to unfused root faces. Tungsten appears bright white due to high density.'
    }
  },
  {
    id: 'l2_rt_03',
    level: 'level2',
    method: 'RT',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'ASME Section VIII Div 1 UW-51',
    category: 'acceptance_criteria',
    needsSmeReview: false,
    reviewStatus: 'approved',
    reviewNote: {
      ar: 'تمت المراجعة بناءً على تأكيد المالك؛ يُنصح بالتحقق من إصدار الكود ونطاقه قبل النشر الخارجي.',
      en: 'Reviewed per owner confirmation; verify applicable code edition and scope before external publication.'
    },
    question: {
      ar: 'طبقاً لـ ASME Section VIII Div 1 الفقرة UW-51 للتصوير الإشعاعي الكامل (100% RT)، ما هو الحد الأقصى المسموح به لطول خبث اللحام المتطاول (Elongated Slag) لسماكة جدار t = 24 مم؟',
      en: 'Under ASME Section VIII Div 1 UW-51 for full radiography, what is the maximum permissible length of an elongated slag inclusion for wall thickness t = 24 mm?'
    },
    options: {
      ar: ['8 مم (t/3)', '6 مم (t/4)', '12 مم (t/2)', '24 مم (t بالكامل)'],
      en: ['8 mm (t/3)', '6 mm (t/4)', '12 mm (t/2)', '24 mm (equal to t)']
    },
    correctIndex: 0,
    explanation: {
      ar: 'تنص UW-51 على أن أقصى طول مسموح به للمؤشرات الخطية المحتوية على خبث هو t/3 للسماكات بين 19 مم و 57 مم، وبالتالي 24 / 3 = 8 مم.',
      en: 'Per ASME VIII UW-51, maximum allowable length for elongated slag inclusions in welds with 19 mm < t ≤ 57 mm is 1/3 t. Here, 24 / 3 = 8 mm.'
    }
  },

  // ===========================================================================
  // LEVEL 2: MULTI-CODE ACCEPTANCE & EVALUATION (ASME, API, AWS, ISO)
  // ===========================================================================
  {
    id: 'l2_code_01',
    level: 'level2',
    method: 'General',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'ASME B31.3 Table 341.3.2',
    category: 'acceptance_criteria',
    needsSmeReview: false,
    reviewStatus: 'approved',
    reviewNote: {
      ar: 'تمت المراجعة بناءً على تأكيد المالك؛ يُنصح بالتحقق من إصدار الكود ونطاقه قبل النشر الخارجي.',
      en: 'Reviewed per owner confirmation; verify applicable code edition and scope before external publication.'
    },
    question: {
      ar: 'في كود أنابيب العمليات البترولية ASME B31.3 (Normal Fluid Service)، ما هو حد القبول المسموح به لعيوب الشروخ (Cracks)؟',
      en: 'In petroleum process piping code ASME B31.3 (Normal Fluid Service), what is the acceptance limit for crack indications?'
    },
    options: {
      ar: [
        'صفر - غير مسموح بوجود أي شروخ إطلاقاً (Zero tolerance)',
        'مسموح بالشروخ السطحية حتى طول 3 مم',
        'مسموح بالشروخ الداخلية إذا كان عمقها أقل من 10% من سمك الجدار',
        'مسموح بالشروخ في منطقة التأثر الحراري فقط حتى 6 مم'
      ],
      en: [
        'Zero - No cracks are permitted under any circumstances (Zero tolerance)',
        'Surface cracks are acceptable up to 3 mm in length',
        'Internal cracks are acceptable if depth is less than 10% of nominal wall thickness',
        'HAZ cracks are permitted up to 6 mm length'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط جدول 341.3.2 في ASME B31.3 عدم وجود أي شروخ (Zero Tolerance) في جميع أنواع الخدمات (العادية والحرجة والسامة).',
      en: 'ASME B31.3 Table 341.3.2 strictly enforces zero tolerance for cracks across all service categories (Normal, Severe Cyclic, and Category M Fluid Service).'
    }
  },
  {
    id: 'l2_code_02',
    level: 'level2',
    method: 'General',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'API 1104 Section 9.3',
    category: 'acceptance_criteria',
    needsSmeReview: false,
    reviewStatus: 'approved',
    reviewNote: {
      ar: 'تمت المراجعة بناءً على تأكيد المالك؛ يُنصح بالتحقق من إصدار الكود ونطاقه قبل النشر الخارجي.',
      en: 'Reviewed per owner confirmation; verify applicable code edition and scope before external publication.'
    },
    question: {
      ar: 'في كود خطوط الأنابيب البترولية API 1104، ما هو الحد الأقصى المسموح به لنقص التغلغل بسبب عدم المحاذاة (IPD - Inadequate Penetration due to High-Low) في طول لحام مستمر قدره 300 مم (12 بوصة)؟',
      en: 'In cross-country pipeline code API 1104, what is the maximum aggregate length of Inadequate Penetration due to High-Low (IPD) allowed in any continuous 300 mm (12 in) weld length?'
    },
    options: {
      ar: ['50 مم (2 بوصة)', '25 مم (1 بوصة)', '75 مم (3 بوصات)', 'غير مسموح به إطلاقاً'],
      en: ['50 mm (2 inches)', '25 mm (1 inch)', '75 mm (3 inches)', 'Strictly prohibited']
    },
    correctIndex: 0,
    explanation: {
      ar: 'يسمح API 1104 الفقرة 9.3.2 بعيب IPD بأقصى طول مجمع قدره 50 مم (2 بوصة) في أي 300 مم (12 بوصة) من طول اللحام المستمر.',
      en: 'API 1104 Clause 9.3.2 permits IPD with a maximum aggregate length of 50 mm (2.0 in) in any continuous 300 mm (12 in) weld length.'
    }
  },
  {
    id: 'l2_code_03',
    level: 'level2',
    method: 'General',
    sourceModuleId: 'mod_c2_2',
    sourceModuleName: { ar: 'الوحدة 2: تطبيق أكواد القبول والرفض العالمية', en: 'Module 2: International Acceptance Standards & Reporting' },
    codeReference: 'AWS D1.1 Table 6.1 (Visual Inspection)',
    category: 'acceptance_criteria',
    needsSmeReview: false,
    reviewStatus: 'approved',
    reviewNote: {
      ar: 'تمت المراجعة بناءً على تأكيد المالك؛ يُنصح بالتحقق من إصدار الكود ونطاقه قبل النشر الخارجي.',
      en: 'Reviewed per owner confirmation; verify applicable code edition and scope before external publication.'
    },
    question: {
      ar: 'في كود اللحام الإنشائي AWS D1.1 (Structural Welding Code - Steel)، ما هو الحد الأقصى المسموح به لعمق القضم (Undercut) في الوصلات الخاضعة لأحمال ديناميكية دورية (Cyclically Loaded Connections) عندما يكون سمك المعدن الأساسي t ≥ 25 مم؟',
      en: 'In AWS D1.1 Structural Welding Code, what is the maximum permitted undercut depth for cyclically loaded nontubular connections when base metal thickness t ≥ 25 mm?'
    },
    options: {
      ar: ['1.0 مم (0.04 بوصة)', '0.5 مم (0.02 بوصة)', '2.0 مم (0.08 بوصة)', 'غير مسموح بأي قضم إطلاقاً'],
      en: ['1.0 mm (0.04 in)', '0.5 mm (0.02 in)', '2.0 mm (0.08 in)', 'Undercut is completely prohibited']
    },
    correctIndex: 0,
    explanation: {
      ar: 'وفق جدول 6.1 في AWS D1.1 للوصلات الدورية ذات السماكات t ≥ 25 مم، لا يجوز أن يتجاوز عمق القضم 1.0 مم (1/32 بوصة)، ولا يزيد عن 0.5 مم للسماكات الأقل.',
      en: 'AWS D1.1 Table 6.1 mandates that undercut depth shall not exceed 1 mm (0.04 in) for materials t ≥ 25 mm, and 0.5 mm for thinner cyclically loaded structural joints.'
    }
  },
  {
    id: 'l2_duty_01',
    level: 'level2',
    method: 'General',
    sourceModuleId: 'mod_c2_1',
    sourceModuleName: { ar: 'الوحدة 1: تحليل وتفسير مؤشرات العيوب ومعايرة الأجهزة', en: 'Module 1: Flaw Sizing, DAC Curves & Interpretation' },
    codeReference: 'ASNT SNT-TC-1A / ISO 9712 Clause 5.3',
    category: 'duties_responsibility',
    question: {
      ar: 'ما هي المسؤولية الحصرية التي يمتلكها مفتش المستوى الثاني (Level 2 Inspector) ولا يمتلكها فني المستوى الأول (Level 1)؟',
      en: 'What exclusive technical authority does an NDT Level 2 Inspector possess that a Level 1 technician does not?'
    },
    options: {
      ar: [
        'تفسير وتقييم نتائج الفحص وإصدار قرار القبول أو الرفض وصياغة تعليمات الفحص وتوقيع التقارير الرسمية',
        'تنظيف السطح وتطبيق سائل التغلغل وتشغيل مفتاح تشغيل الجهاز فقط',
        'تحديد رواتب الفنيين واعتماد ميزانية الشركة للمعدات الرأسمالية',
        'إصدار شهادات اعتماد المستوى الثالث الدولية'
      ],
      en: [
        'Interpret and evaluate test results, issue accept/reject dispositions, draft work instructions, and endorse official reports',
        'Only clean surfaces, apply penetrant spray, and switch instrument power on/off',
        'Set technician compensation and approve corporate capital equipment budgets',
        'Issue central Level III certification credentials'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'مفتش المستوى الثاني مؤهل حصرياً لتقييم المؤشرات وفق الأكواد التعاقدية، وإصدار قرار القبول/الرفض النهائي، وصياغة تعليمات الفحص وتوقيع التقارير المعتمدة.',
      en: 'NDT Level II certified personnel hold exclusive authority to interpret indications against contract acceptance codes, determine pass/fail dispositions, and endorse test reports.'
    }
  },

  // ===========================================================================
  // EDDY CURRENT TESTING (ET) — PRINCIPLES, PROBES, TUBING, PEC & RFT
  // ===========================================================================
  {
    id: 'et_exam_01',
    level: 'level1',
    method: 'ET',
    sourceModuleId: 'mod_adv_et',
    sourceModuleName: { ar: 'الوحدة المتقدمة: الفحص بالتيارات الدوامية ET', en: 'Advanced ET: Electromagnetic Skin Depth & Impedance' },
    codeReference: 'ASME Sec V Art. 8 / ASTM E1004',
    category: 'principles_physics',
    question: {
      ar: 'في معادلة عمق التغلغل القياسي للتيارات الدوامية (δ = 1 / √(π·f·μ·σ))، ماذا يحدث لعمق التغلغل عند زيادة التردد التشغيلي 4 أضعاف؟',
      en: 'In the Eddy Current standard depth of penetration equation (δ = 1 / √(π·f·μ·σ)), what happens to δ when test frequency f increases fourfold (4x)?'
    },
    options: {
      ar: [
        'ينخفض عمق التغلغل إلى النصف (50%) وتزداد حساسية العيوب السطحية الضحلة',
        'يتضاعف عمق التغلغل أربع مرات ويكشف العيوب العميقة أفضل',
        'ينخفض عمق التغلغل إلى الربع (25%) مع ثبات الممانعة',
        'لا يتأثر عمق التغلغل بالتردد بل بقطر الكابل فقط'
      ],
      en: [
        'Depth of penetration decreases to half (50%), concentrating sensitivity near the surface',
        'Depth of penetration quadruples to resolve deep subsurface defects',
        'Depth of penetration drops to one-quarter (25%)',
        'Frequency has zero effect on skin depth'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يتناسب عمق التغلغل القياسي δ عكسياً مع الجذر التربيعي للتردد (1/√f)؛ لذا مضاعفة التردد 4 مرات تعطي √4 = 2 في المقام، فينخفض عمق الاختراق إلى النصف.',
      en: 'Skin depth δ scales inversely with √f. Increasing frequency by 4x increases √f by 2x, halving standard penetration depth δ while sharpening surface resolution.'
    }
  },
  {
    id: 'et_exam_02',
    level: 'level1',
    method: 'ET',
    sourceModuleId: 'mod_adv_et',
    sourceModuleName: { ar: 'الوحدة المتقدمة: الفحص بالتيارات الدوامية ET', en: 'Advanced ET: Probes, Lift-Off & Impedance Plane' },
    codeReference: 'ASME Sec V Art. 8 Appendix I',
    category: 'calibration_equipment',
    question: {
      ar: 'كيف يقوم الفاحص بضبط زاوية الطور (Phase Rotation) على مستوي المعاوقة عند معايرة مسبار سطحي على الألومنيوم؟',
      en: 'How does an Eddy Current inspector orient Phase Rotation on the impedance-plane display when calibrating a surface probe on aluminum?'
    },
    options: {
      ar: [
        'تدوير إشارة الرفع (Lift-Off Signal) لتصبح أفقية تماماً نحو اليسار حتى يسهل تمييزها عن شروخ السطح ذات الزاوية المرتفعة',
        'توجيه إشارة الرفع رأسياً للأعلى عند 90° بحيث تتطابق مع الشروخ العميقة',
        'ضبط التردد على 0 Hz لإلغاء المفاعلة الحثية كلياً',
        'فصل ملف التعويض المرجعي وتشغيل المسبار في الهواء فقط'
      ],
      en: [
        'Rotate the lift-off signal horizontally (typically along negative X-axis) so upward-pointing surface crack signals maintain clear phase separation',
        'Align lift-off vertically along the +Y axis directly on top of shallow cracks',
        'Set test frequency to 0 Hz to eliminate inductive reactance',
        'Short-circuit the reference coil during calibration'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تُضبط إشارة Lift-Off أفقياً (عادة 180° نحو اليسار) بحيث تنفصل عمودياً وبوضوح عن مؤشرات الشقوق السطحية والتآكل تحت السطح التي تمتاز بتأخر طوري أكبر.',
      en: 'Orienting lift-off horizontally leaves surface and subsurface defect phase angles clearly separated vertically above/around the horizontal axis.'
    }
  },
  {
    id: 'et_exam_03',
    level: 'level2',
    method: 'ET',
    sourceModuleId: 'mod_adv_et',
    sourceModuleName: { ar: 'الوحدة المتقدمة: فحص أنابيب المبادلات الحرارية ET', en: 'Advanced ET: Heat Exchanger Tubing & Phase Curves' },
    codeReference: 'ASME Sec V Art. 8 App. I (T-860)',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'في فحص أنابيب المبادلات الحرارية من النحاس-نيكل بمسبار داخلي Bobbin Coil عند تردد f90، أي مؤشر يظهر بتأخر طوري قريب من 40°–50° بينما إشارة الثقب الكامل 100% تقارب 40° مقابل ثقب جزئي 20% عند 135°؟',
      en: 'During ASME Art. 8 bobbin-coil inspection of non-ferromagnetic tubing at optimum f90 frequency, how do ID vs OD wall-loss flaws separate on the impedance phase display?'
    },
    options: {
      ar: [
        'العيوب الداخلية ID تكون قريبة من طور الثقب الكامل بزاوية أصغر، بينما يتزايد التأخر الطوري كلما عمق العيب أو انتقل للسطح الخارجي OD',
        'جميع العيوب الداخلية والخارجية تملك زاوية طور متطابقة 0° ولا يمكن التمييز بينها إلا بـ UT',
        'عيوب السطح الخارجي OD تملك أصغر تأخر طوري وتسبق إشارة ID',
        'أحواض الصفيحة الداعمة Baffle Plates تلغي زاوية الطور دائماً'
      ],
      en: [
        'ID pits exhibit smaller phase lag near the through-hole baseline, while phase lag progressively increases for deeper subsurface and OD defects',
        'ID and OD defects display identical 0° phase lag and cannot be distinguished by ET',
        'OD flaws always exhibit zero phase lag relative to ID flaws',
        'Through-wall holes produce 180° phase angle by definition'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'بسبب التأخر الطوري للتيارات الدوامية داخل السماكة (تقريباً راديان واحد عند عمق δ)، تتأخر إشارة العيب الخارجي OD بزاوية أكبر مقارنة بالعيب الداخلي ID الأقرب للملف.',
      en: 'Because eddy currents experience progressive phase lag (~57° per skin depth δ) moving radially outward, OD wall loss yields a substantially larger phase lag than shallow ID pitting.'
    }
  },
  {
    id: 'et_exam_04',
    level: 'level2',
    method: 'ET',
    sourceModuleId: 'mod_adv_et',
    sourceModuleName: { ar: 'الوحدة المتقدمة: فحص أنابيب المبادلات بالترددات المتعددة RFT/PEC', en: 'Advanced ET: Multi-Frequency Mix, RFT & PEC' },
    codeReference: 'ASME Sec V Art. 17 (RFT) & Art. 8',
    category: 'inspection_procedure',
    question: {
      ar: 'لماذا تُستخدم تقنية المجال البعيد (Remote Field Testing - RFT) أو مسبار التشبع المغناطيسي بدلاً من Bobbin ET القياسي لفحص أنابيب مبادلات الفولاذ الكربوني؟',
      en: 'Why is Remote Field Testing (RFT) or Partial/Full Saturation ET required instead of conventional bobbin ET for carbon-steel heat exchanger tubes?'
    },
    options: {
      ar: [
        'لأن النفاذية المغناطيسية العالية μr للفولاذ الكربوني تحد من عمق التغلغل وتولد تشويشاً مغناطيسياً كبيراً يمنع كشف عيوب السطح الخارجي بـ ET التقليدي',
        'لأن الفولاذ الكربوني غير موصل للكهرباء نهائياً',
        'لأن RFT يعمل بالليزر دون أي ملفات كهرومغناطيسية',
        'لأن RFT يقيس سماكة الطلاء فقط'
      ],
      en: [
        'High relative permeability (μr) in carbon steel severely limits skin depth δ and creates permeability noise, whereas RFT achieves equal sensitivity to ID and OD walls across the full thickness',
        'Carbon steel is electrically insulating so eddy currents cannot form',
        'RFT operates using acoustic Rayleigh waves rather than magnetic coils',
        'Conventional ET only works above 100 MHz'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يملك الفولاذ الكربوني نفاذية مغناطيسية μr مرتفعة ومتغيرة تمنع اختراق التيار الدوامي التقليدي؛ في حين تستقبل ملفات RFT المجال الكهرومغناطيسي العابر لجدار الأنبوب مرتين فتكشف العيوب الداخلية والخارجية بتساوٍ.',
      en: 'High permeability in ferromagnetic carbon steel restricts conventional ET to the ID skin; RFT senses the indirect field that penetrates through the tube wall twice, providing full-wall ID/OD sensitivity.'
    }
  },
  {
    id: 'et_exam_05',
    level: 'level2',
    method: 'ET',
    sourceModuleId: 'mod_adv_et',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات ECA والتيارات النبضية PEC', en: 'Advanced ET: Pulsed Eddy Current (PEC) & Array' },
    codeReference: 'ISO 20669 / API 571 CUI Screening',
    category: 'inspection_procedure',
    question: {
      ar: 'ما الميزة الحاسمة لتقنية التيارات الدوامية النبضية (Pulsed Eddy Current - PEC) عند فحص أنابيب معزولة بالكامل لمكافحة CUI؟',
      en: 'What is the principal operational advantage of Pulsed Eddy Current (PEC) when screening insulated process piping for CUI?'
    },
    options: {
      ar: [
        'قياس متوسط سماكة الجدار المتبقية عبر العزل والكسوة المعدنية غير الحديدية (Lift-Off يصل إلى 100+ مم) دون إزالة العزل الحراري',
        'استبدال الفحص الإشعاعي للكشف عن المسامية الغازية الدقيقة 0.5 مم في لحام الجذر',
        'إجراء اختبار الصلادة الصغرية HV مباشرة من خلال الصوف الصخري',
        'تنظيف الصدأ كهرومغناطيسياً أثناء المسح'
      ],
      en: [
        'Measures average remaining wall thickness directly through thermal insulation and non-ferromagnetic jacketing (high lift-off) without stripping insulation',
        'Resolves 0.5 mm root cluster porosity inside multipass butt welds',
        'Performs Vickers micro-hardness testing through rockwool lagging',
        'Strips corrosion scale magnetically during scanning'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تحلل PEC زمن اضمحلال التيارات الدوامية العابرة عبر كامل السماكة، ما يجعلها شبه مستقلة عن مسافة الرفع (Insulation Lift-Off) وممتازة لفرز خطوط الأنابيب المعزولة المعرضة للتآكل تحت العزل CUI.',
      en: 'PEC analyzes late-time eddy-current diffusion decay, making it effective across thick thermal insulation and aluminum/stainless jacketing to flag thinned zones prior to stripping.'
    }
  },
  {
    id: 'et_exam_06',
    level: 'level1',
    method: 'ET',
    sourceModuleId: 'mod_adv_et',
    sourceModuleName: { ar: 'الوحدة المتقدمة: الفحص بالتيارات الدوامية ET', en: 'Advanced ET: Differential vs Absolute Coils' },
    codeReference: 'ASNT Level II ET Study Guide',
    category: 'calibration_equipment',
    question: {
      ar: 'أي نوع من ملفات المسبار يعطي إشارة حادة بشكل رقم 8 (Figure-of-Eight) للعيوب الحادة الموضعية بينما يتجاهل التغيرات التدريجية البطيئة في السماكة أو الحرارة؟',
      en: 'Which eddy current coil arrangement generates a characteristic figure-of-eight signal for sharp localized flaws while rejecting gradual thickness, alloy, or temperature drift?'
    },
    options: {
      ar: [
        'الملفات التفاضلية (Differential Coils) الموصولة بقطبية متعاكسة',
        'الملف المطلق الفردي (Absolute Single Coil) دون تعويض',
        'محول الرنين المغناطيسي الخطي',
        'هوائي الميكروويف المفتوح'
      ],
      en: [
        'Differential Coils wound in opposition (comparative adjacent sensing)',
        'Uncompensated Absolute Single Coil',
        'Piezo-composite zero-degree crystal',
        'Ultrasonic immersion bubbler'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'في الملفات التفاضلية يُلغي جهد الملف الأول جهد الملف الثاني عند التماثل؛ وعند مرور عيب مفاجئ تنقلب القطبية مولدةً شكل 8، بينما تتغير المعادن التدريجية على الملفين معاً فتُلغى تلقائياً.',
      en: 'Opposing differential windings cancel common-mode slow variations (temperature drift, gradual thinning) and respond selectively to sharp localized discontinuities via bipolar figure-of-eight excursions.'
    }
  },

  // ===========================================================================
  // ADVANCED ULTRASONICS — PAUT & TOFD
  // ===========================================================================
  {
    id: 'paut_exam_01',
    level: 'level1',
    method: 'PAUT',
    sourceModuleId: 'mod_adv_ut',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات الطورية PAUT و TOFD', en: 'Module ADV-UT: PAUT & TOFD' },
    codeReference: 'ASME Sec V Art. 4 Mandatory App. V / ISO 13588',
    category: 'principles_physics',
    question: {
      ar: 'كيف يتمكن مسبار الموجات فوق الصوتية المصفوفي (PAUT) من توجيه وتركيز الشعاع الصوتي بزاويا متعددة إلكترونياً دون تحريك الحذاء ميكانيكياً؟',
      en: 'How does a Phased Array Ultrasonic Testing (PAUT) probe electronically steer and focus acoustic beams across multiple angles without physically rotating the wedge?'
    },
    options: {
      ar: [
        'بتطبيق تأخيرات زمنية محسوبة بدقة بالنانوثانية (Focal Laws) على كل عنصر كهرضغطي مستقل لتوليف جبهة الموجة بتداخل هيجنز',
        'بتغيير نوع السائل الموصل أوتوماتيكياً أثناء المسح',
        'بتسخين الحذاء البلاستيكي لتغيير معامل انكساره',
        'بزيادة ضغط اليد على المسبار من جانب واحد'
      ],
      en: [
        'By applying nanosecond-precision excitation delay progressions (Focal Laws) across independent piezo elements to synthesize steered/focused Huygens wavefronts',
        'By heating the acrylic wedge continuously to alter refractive velocity',
        'By switching longitudinal couplant fluids dynamically during scanning',
        'By applying asymmetric manual finger pressure'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يحتوي المسبار المصفوفي على 16 إلى 128 عنصراً؛ بتشغيلها وفق قانون تأخير زمني خطي تنحرف جبهة الموجة، وبإضافة تقوس مكافئ تتركز الطاقة عند عمق بؤري محدد.',
      en: 'Linear phase delay progressions across array elements steer the resultant wavefront angle, while parabolic delay curvatures focus acoustic pressure at a chosen focal depth.'
    }
  },
  {
    id: 'paut_exam_02',
    level: 'level2',
    method: 'PAUT',
    sourceModuleId: 'mod_adv_ut',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات الطورية PAUT و TOFD', en: 'Module ADV-UT: PAUT & TOFD' },
    codeReference: 'ASME Sec V Art. 4 / ISO 13588 Scan Planning',
    category: 'calibration_equipment',
    question: {
      ar: 'في تصميم مسبار PAUT خطي، ما الشرط المتعلق بالمسافة البينية بين مراكز العناصر (Element Pitch p) لمنع ظهور الفصوص الجانبية المضللة (Grating Lobes) عند الزوايا الكبيرة؟',
      en: 'In phased-array probe design, what constraint applies to element center-to-center Pitch (p) to suppress unwanted off-axis Grating Lobes at steep steering angles?'
    },
    options: {
      ar: [
        'أن تكون المسافة البينية p صغيرة ومساوية لنصف الطول الموجي تقريباً (p ≤ λ/2) في الوسط المختبر',
        'أن تكون p أكبر من 10 أضعاف الطول الموجي (p ≥ 10λ)',
        'لا علاقة بين المسافة البينية والطول الموجي',
        'يجب أن تتساوى p مع سماكة جدار الأنبوب بالكامل'
      ],
      en: [
        'Keep element pitch small relative to wavelength—ideally p ≤ λ/2 inside the test material to suppress grating lobes',
        'Make element pitch at least 10 wavelengths (p ≥ 10λ)',
        'Pitch is unrelated to acoustic wavelength or grating lobe formation',
        'Match element pitch to total weld cap width'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'إذا تجاوز التباعد بين العناصر نصف الطول الموجي تتداخل الموجات بنّاءً في اتجاهات ثانوية خارج المحور مسببة فصوصاً جانبية (Grating Lobes) تنتج صدى كاذباً.',
      en: 'When element spacing exceeds λ/2, constructive off-axis interference produces grating lobes that radiate unwanted parasitic acoustic energy and create ghost indications.'
    }
  },
  {
    id: 'paut_exam_03',
    level: 'level2',
    method: 'PAUT',
    sourceModuleId: 'mod_adv_ut',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات الطورية PAUT و TOFD', en: 'Module ADV-UT: PAUT & TOFD' },
    codeReference: 'ISO 10863 / ASME Sec V Art. 4 App. III (TOFD)',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'في فحص حيود زمن الطيران (TOFD)، ما الظاهرة الطورية الدقيقة التي تسمح بتمييز إشارة القمة العلوية (Upper Tip) عن القمة السفلية (Lower Tip) لشرخ مدفون، وبأي موجة نبدأ القياس؟',
      en: 'In Time of Flight Diffraction (TOFD), how are the upper-tip and lower-tip diffracted signals from an embedded crack distinguished from one another, relative to the Lateral Wave?'
    },
    options: {
      ar: [
        'تعاني إشارة القمة العلوية انقلاباً طورياً بمقدار 180° مقارنة بالموجة الجانبية (Lateral Wave) وتظهر معاكسة لطور إشارة القمة السفلية التي تطابق طور الجدار الخلفي',
        'إشارتا القمة العلوية والسفلية تظهران قبل الموجة الجانبية دائماً',
        'تقيس TOFD ارتفاع العيب من سعة الصدى بالديسيبل وليس من أزمنة الوصول',
        'تختفي الموجة الجانبية عند وجود أي شرخ مدفون'
      ],
      en: [
        'Upper-tip diffraction exhibits a 180° phase inversion relative to the Lateral Wave and opposite polarity to the lower-tip signal (which matches backwall phase)',
        'Both crack tip signals always arrive ahead of the lateral wave',
        'TOFD measures flaw height strictly by decibel echo amplitude rather than arrival time',
        'The lateral wave vanishes whenever an embedded slag inclusion exists'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تصل الموجة الجانبية أولاً ثم القمة العلوية ثم السفلية ثم الجدار الخلفي؛ ويُحسب العمق والارتفاع هندسياً عبر زمن الوصول بغض النظر عن اتجاه العيب، مع انقلاب طور مميز 180° بين القمتين.',
      en: 'TOFD sizing relies on diffracted arrival times rather than amplitude: lateral wave arrives first, followed by phase-inverted upper crack tip, in-phase lower crack tip, and backwall echo.'
    }
  },
  {
    id: 'paut_exam_04',
    level: 'level2',
    method: 'PAUT',
    sourceModuleId: 'mod_adv_ut',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات الطورية PAUT و TOFD', en: 'Module ADV-UT: PAUT & TOFD' },
    codeReference: 'ASME Sec V Art. 4 / ISO 10863 Dead Zones',
    category: 'inspection_procedure',
    question: {
      ar: 'أين تقع المنطقة الميتة السطحية في فحص TOFD، ولماذا يدمج المهندسون مسح PAUT معه في خطة فحص واحدة؟',
      en: 'Where are the acoustic dead zones located in standard TOFD inspection, and why is PAUT routinely combined with TOFD in a single encoded scan?'
    },
    options: {
      ar: [
        'تحت السطح مباشرة ضمن نطاق الموجة الجانبية وفوق الجدار الخلفي مباشرة؛ لذلك يغطي PAUT منطقة الجذر والغطاء السطحي بدقة كاملة',
        'في منتصف السماكة بالضبط حيث لا تمر الموجات الطولية',
        'في المناطق المظللة بالمسامير الميكانيكية فقط',
        'لا توجد أي منطقة ميتة في TOFD على الإطلاق'
      ],
      en: [
        'Directly beneath the scan surface (masked by Lateral Wave ring-down) and near the backwall/root; paired PAUT sweeps cover both near-surface cap and root dead zones',
        'Exclusively at mid-wall depth where longitudinal beams cannot converge',
        'Only outside the heat-affected zone in austenitic alloys',
        'TOFD has zero dead zones regardless of pulse width or PCS'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'طول نبضة الموجة الجانبية والانعكاس الخلفي يحجبان أول 3–6 مم تحت السطح وآخر 1–2 مم فوق الجدار؛ ويأتي دور PAUT بدمج المسح القطاعي S-Scan لتعويض تلك المناطق.',
      en: 'Lateral-wave pulse duration creates a 3–6 mm near-surface dead zone and backwall reflection creates a root dead zone; combined PAUT + TOFD delivers 100% volumetric coverage.'
    }
  },
  {
    id: 'paut_exam_05',
    level: 'level2',
    method: 'PAUT',
    sourceModuleId: 'mod_adv_ut',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات الطورية PAUT و TOFD', en: 'Module ADV-UT: FMC/TFM Reconstruction' },
    codeReference: 'ASME Sec V Art. 4 Mandatory App. XI / ISO 23864',
    category: 'principles_physics',
    question: {
      ar: 'كيف تختلف تقنية الالتقاط بالمصفوفة الكاملة والتركيز الشامل (FMC/TFM) عن تقنية PAUT القطاعي التقليدية؟',
      en: 'How does Full Matrix Capture / Total Focusing Method (FMC/TFM) fundamentally differ from conventional PAUT sectorial scanning?'
    },
    options: {
      ar: [
        'تُطلق كل عنصر منفرداً وتُسجل إشارات الاستقبال من جميع العناصر (مصفوفة N×N)، ثم تُركز رياضياً في كل نقطة بكسل من شبكة التصوير بعد الالتقاط',
        'تستخدم عنصراً واحداً ثابت الزاوية دون معالجة رقمية',
        'تستغني عن المحولات وتعتمد على التصوير الإشعاعي الرقمي DR',
        'تركز على عمق واحد ثابت في الحزمة وتهمل باقي السماكة'
      ],
      en: [
        'Every element transmits sequentially while all N elements receive simultaneously (N×N matrix), mathematically focusing at every pixel point across the ROI in reconstruction',
        'Fires all elements at a fixed 45° delay law without post-processing',
        'Uses gamma radiation rather than acoustic transducers',
        'Focuses strictly at one single depth without multi-path modes'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'بدلاً من التركيز عند عمق مادي وحيد وقت الإرسال كما في PAUT، تسجل FMC كامل المسارات الأولية وتعيد حساب التركيز المثالي لكل بكسل عبر خوارزمية TFM.',
      en: 'Whereas PAUT uses fixed focal depths during acquisition, FMC records every transmit-receive time trace so TFM computationally focuses at every pixel in the target region.'
    }
  },
  {
    id: 'paut_exam_06',
    level: 'level1',
    method: 'PAUT',
    sourceModuleId: 'mod_adv_ut',
    sourceModuleName: { ar: 'الوحدة المتقدمة: المصفوفات الطورية PAUT و TOFD', en: 'Module ADV-UT: Encoder Calibration & TCG' },
    codeReference: 'ASME Sec V Art. 4 Mandatory App. V',
    category: 'calibration_equipment',
    question: {
      ar: 'في معايرات PAUT ذات المسح المشفّر (Encoded B/S-Scan)، أي خطوتين إلزاميتين تضمنان دقة الموضع والحساسية قبل تسجيل البيانات على لحام فعلي؟',
      en: 'Before recording encoded PAUT weld scan files per ASME Sec V Art. 4, which two calibration verifications are mandatory?'
    },
    options: {
      ar: [
        'التحقق من دقة مشفر المسافة (Encoder Check مثلاً ±1% على 500 مم) وتوحيد حساسية جميع الزوايا عبر ACG و TCG',
        'ضبط شاشة الجهاز على 100 Hz وإزالة السائل الموصل',
        'توحيد الزاوية على 0° فقط دون تحقق من المشفر',
        'معايرة شدة الأشعة فوق البنفسجية بالراديومتر'
      ],
      en: [
        'Verifying wheel encoder distance accuracy (e.g., within ±1% over calibration length) plus Angle-Corrected Gain (ACG) and Time-Corrected Gain (TCG) equalization',
        'Scanning without couplant and ignoring wedge velocity delay',
        'Calibrating only at 0° without checking steered laws',
        'Checking ambient white-light intensity at 1000 lux only'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'بدون ACG تتفاوت حساسية العناصر مع زاوية التوجيه، وبدون TCG يضعف الصدى مع العمق، وبدون معايرة المشفر لا يتطابق طول العيب المسجل في الملف مع الواقع.',
      en: 'ACG equalizes beam sensitivity across all steered angles, TCG compensates path attenuation across depth, and encoder calibration guarantees true axial flaw length recording.'
    }
  },

  // ===========================================================================
  // WELDING ENGINEERING, WPS/PQR & AWS D1.1 / ASME IX
  // ===========================================================================
  {
    id: 'weld_exam_01',
    level: 'level2',
    method: 'WELD',
    sourceModuleId: 'mod_weld_1',
    sourceModuleName: { ar: 'الوحدة WELD-1: عمليات اللحام وإجراءات WPS/PQR', en: 'Module WELD-1: Processes, WPS/PQR & Essential Variables' },
    codeReference: 'ASME BPVC Section IX (QW-200 / QW-250)',
    category: 'inspection_procedure',
    question: {
      ar: 'وفقاً لكود ASME Section IX، ما الأثر التنظيمي لتغيير متغير أساسي (Essential Variable) عن النطاق المؤهل في سجل تأهيل الإجراء PQR؟',
      en: 'Under ASME BPVC Section IX, what is the mandatory code consequence of changing an Essential Variable outside the qualified range supported by the PQR?'
    },
    options: {
      ar: [
        'يلزم إعادة تأهيل إجراء اللحام بعمل وصلة اختبار جديدة PQR واختبارات ميكانيكية؛ ولا يكفي مجرد تعديل نص الـ WPS',
        'يكفي تعديل نص WPS يدوياً بتوقيع اللحام دون اختبار جديد',
        'تُؤخذ فقط صورة فوتوغرافية للدرزة بديلاً عن PQR',
        'ينطبق القيد على اختبار اختراق السوائل فقط'
      ],
      en: [
        'The WPS must be requalified by welding and destructively testing a new test coupon documented on a new PQR',
        'The shop supervisor can redline the existing WPS without mechanical retesting',
        'Only an additional visual check is required for non-impact service',
        'Essential variables only govern welder appearance and not weld soundness'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'المتغير الأساسي في ASME IX (مثل تغيير رقم P-Number أو عملية اللحام أو حذف PWHT) يؤثر مباشرة على الخواص الميكانيكية للوصلة، لذا يوجب الكود إعادة التأهيل الكاملة بـ PQR جديد.',
      en: 'Changing an Essential Variable (e.g., P-Number, welding process, addition/deletion of PWHT) directly alters mechanical properties, mandating full requalification with a new PQR.'
    }
  },
  {
    id: 'weld_exam_02',
    level: 'level1',
    method: 'WELD',
    sourceModuleId: 'mod_weld_2',
    sourceModuleName: { ar: 'الوحدة WELD-2: الدخل الحراري وقابلية اللحام', en: 'Module WELD-2: Weldability & Heat Input Control' },
    codeReference: 'ASME IX QW-409.1 / EN 1011-1 Heat Input',
    category: 'principles_physics',
    question: {
      ar: 'إذا تم اللحام بتيار 160 A وجهد 25 V وبسرعة تقدم 200 mm/min باستخدام معامل كفاءة حرارية η = 0.8 (SMAW)، فكم يبلغ الدخل الحراري بالـ kJ/mm؟',
      en: 'If a welder deposits an SMAW pass at 160 A, 25 V, travel speed 200 mm/min with arc thermal efficiency η = 0.8, what is the net Heat Input in kJ/mm?'
    },
    options: {
      ar: ['0.96 kJ/mm', '1.20 kJ/mm', '0.48 kJ/mm', '2.40 kJ/mm'],
      en: ['0.96 kJ/mm', '1.20 kJ/mm', '0.48 kJ/mm', '2.40 kJ/mm']
    },
    correctIndex: 0,
    explanation: {
      ar: 'الدخل الحراري القوسي الصافي = (0.8 × 25 × 160 × 60) / (1000 × 200) = 192,000 / 200,000 = 0.96 kJ/mm (بينما بدون معامل كفاءة ASME = 1.20 kJ/mm).',
      en: 'Net heat input HI = (η × V × I × 60) / (1000 × S) = (0.8 × 25 × 160 × 60) / (1000 × 200) = 0.96 kJ/mm (or 1.20 kJ/mm gross arc energy).'
    }
  },
  {
    id: 'weld_exam_03',
    level: 'level1',
    method: 'WELD',
    sourceModuleId: 'mod_weld_1',
    sourceModuleName: { ar: 'الوحدة WELD-1: عمليات اللحام وإجراءات WPS/PQR', en: 'Module WELD-1: Low-Hydrogen Consumable Control' },
    codeReference: 'AWS D1.1 Clause 7.3.2 (E7018 Control)',
    category: 'inspection_procedure',
    question: {
      ar: 'ما الغرض الحقيقي من حفظ أقطاب اللحام منخفضة الهيدروجين مثل E7018 في أفران حفظ ساخنة عند 120°C–150°C ونقلها في حافظات محمولة (Quivers) بالموقع؟',
      en: 'Why must low-hydrogen SMAW electrodes such as AWS E7018 be stored in heated holding ovens and field quivers?'
    },
    options: {
      ar: [
        'لمنع امتصاص الرطوبة الجوية في الغلاف المغذي وتفادي تحللها إلى هيدروجين منتشر يسبب التشقق البارد (Cold / Hydrogen Cracking)',
        'لتسهيل إذابة سلك الألومنيوم داخل خرزة اللحام',
        'لزيادة محتوى الكبريت لتحسين شكل التموجات السطحية',
        'لتبريد حوض الانصهار بسرعة فائقة'
      ],
      en: [
        'To prevent flux moisture absorption that dissociates in the arc into diffusible hydrogen causing HAZ hydrogen-induced cold cracking',
        'To soften the steel core wire so it bends around tight nozzles',
        'To intentionally add sulfur for flatter bead appearance',
        'To quench the molten weld pool rapidly'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تمتص أغلفة الأقطاب القاعدية الرطوبة بسهولة؛ فتتحول الرطوبة في القوس إلى ذرات هيدروجين تنفذ إلى منطقة HAZ المشدودة وتطلق شروخاً باردة متأخرة بعد التبريد.',
      en: 'Hygroscopic basic flux absorbs atmospheric humidity; moisture breaks down in the arc into atomic hydrogen that diffuses into stressed HAZ martensite to trigger delayed cold cracking.'
    }
  },
  {
    id: 'weld_exam_04',
    level: 'level2',
    method: 'WELD',
    sourceModuleId: 'mod_weld_2',
    sourceModuleName: { ar: 'الوحدة WELD-2: الدخل الحراري وقابلية اللحام', en: 'Module WELD-2: Carbon Equivalent & Preheat' },
    codeReference: 'IIW Carbon Equivalent / EN 1011-2',
    category: 'principles_physics',
    question: {
      ar: 'عندما تتجاوز قيمة المكافئ الكربوني CE(IIW) للفولاذ عالي المقاومة حاجز 0.45% مع زيادة سماكة اللوح، ما الخطر المعدني الأبرز وكيف نواجهه؟',
      en: 'When IIW Carbon Equivalent (CE) exceeds 0.45% in thick carbon-manganese steel plate, what metallurgical risk increases sharply and how is it controlled?'
    },
    options: {
      ar: [
        'تكوّن مارتنسيت هش في HAZ وارتفاع خطر التشقق الهيدروجيني؛ ويُواجه بالتسخين المسبق (Preheat) وخفض الهيدروجين والحد الأدنى للدخل الحراري',
        'انخفاض مقاومة الشد وظهور أوستنيت لين؛ ويُواجه بالتبريد السريع بالماء',
        'تحول الفولاذ إلى نحاس أحمر على الحواف',
        'زيادة التمدد الحراري دون حاجة لأي تحكم قبل اللحام'
      ],
      en: [
        'Elevated HAZ hardenability (martensite formation) and hydrogen cold cracking; mitigated by specified Preheat, low-hydrogen consumables, and minimum heat input',
        'Excessive weld softness; mitigated by water quenching immediately after the root pass',
        'Loss of all iron content inside the fusion zone',
        'Higher conductivity requiring zero preheat'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'المكافئ الكربوني العالي يرفع صلادة منطقة HAZ أثناء التبريد السريع باللوح السميك، لذا يبطئ التسخين المسبق معدل التبريد (t8/5) ويسمح بهروب الهيدروجين المتبقي.',
      en: 'High CE combined with thick heat-sink plates produces rapid cooling and brittle HAZ martensite; preheat slows the cooling rate and accelerates hydrogen effusion.'
    }
  },
  {
    id: 'weld_exam_05',
    level: 'level2',
    method: 'WELD',
    sourceModuleId: 'mod_weld_2',
    sourceModuleName: { ar: 'الوحدة WELD-2: فحص ومعايير قبول اللحام AWS D1.1', en: 'Module WELD-2: AWS D1.1 Weld Acceptance' },
    codeReference: 'AWS D1.1 Table 8.1 / Table 6.1',
    category: 'acceptance_criteria',
    question: {
      ar: 'في فحص وصلة تناكبية معرضة لأحمال ديناميكية دورية وفق AWS D1.1، كيف يُقيَّم وجود ثقب دودي مفتوح بالسطح (Piping Porosity) بطول مجموع 6 مم في كل 25 مم من اللحام على فولاذ 20 مم؟',
      en: 'Under AWS D1.1 visual inspection criteria for cyclically loaded nontubular connections, what is the disposition of surface piping porosity or lack of fusion at weld toes?'
    },
    options: {
      ar: [
        'أي شق أو نقص انصهار غير مقبول قطعياً، كما تقيد الوصلات الدورية وجود المسامية السطحية بشدة (صفر مسامية مفتوحة في الجذر/السحب الدوري في كثير من الفئات أو حدود دقيقة صارمة)',
        'مقبول بالكامل حتى 50 مم طالما طُلي السطح لاحقاً',
        'يُقبل كل نقص انصهار إذا لم يظهر في التصوير البصري فقط',
        'يُقبل تلقائياً في الأعمدة الرئيسية فقط'
      ],
      en: [
        'Cracks and lack of fusion are strictly prohibited, and cyclic tension butt welds tolerate zero surface piping porosity per AWS D1.1 Table 8.1',
        'Up to 50 mm of lack of fusion is allowed in cyclic butt joints',
        'Piping porosity is unconditionally accepted once coated',
        'Only lack of reinforcement requires rejection'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تفرض AWS D1.1 معايير أكثر صرامة في المنشآت المحملة دورياً (Cyclically Loaded) مقارنة بالمنشآت الساكنة: فلا شقوق ولا عدم انصهار، ومسامية السطح مرفوضة في وصلات الشد التناكبية.',
      en: 'AWS D1.1 Table 8.1 differentiates static from cyclically loaded structures: cyclic butt joints carrying tension disallow cracks, lack of fusion, and surface piping porosity.'
    }
  },
  {
    id: 'weld_exam_06',
    level: 'level1',
    method: 'WELD',
    sourceModuleId: 'mod_weld_1',
    sourceModuleName: { ar: 'الوحدة WELD-1: عمليات اللحام وإجراءات WPS/PQR', en: 'Module WELD-1: GTAW / GMAW / SAW Polarity & Shielding' },
    codeReference: 'AWS Welding Handbook / ASME IX',
    category: 'inspection_procedure',
    question: {
      ar: 'ما القطبية القياسية المستخدمة عند لحام الفولاذ الكربوني والستانلس ستيل بعملية التنجستن الغازي GTAW (TIG)، ولماذا؟',
      en: 'What electrical polarity is standard for GTAW (TIG) welding of carbon and stainless steels, and why?'
    },
    options: {
      ar: [
        'التيار المستمر مع قطب سالب DCEN (القطب سالب والقطعة موجبة) لتركيز 70% من الحرارة على القطعة وحماية قطب التنجستن من الذوبان',
        'التيار المتردد AC فقط لكل المعادن الحديدية',
        'قطب التنجستن الموجب DCEP لتسخين طرف التنجستن إلى 4000°C',
        'قطب مجوف بغاز الأكسجين النقي بديلاً عن الأرجون'
      ],
      en: [
        'DCEN (Direct Current Electrode Negative) to direct ~70% of arc heat into the workpiece for deep penetration while preventing tungsten tip melting',
        'AC high-frequency exclusively for carbon steel root passes',
        'DCEP exclusively so 70% of heat overheats the tungsten electrode',
        'Pure oxygen shielding to oxidize the root bead'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تتدفق الإلكترونات من الكاثود السالب (التنجستن) لتصطدم بالمصعد الموجب (قطعة العمل)، ما يركز الحرارة داخل حوض اللحام ويبقي قطب التنجستن بارداً نسبياً دون انصهار.',
      en: 'With DCEN, electrons leave the negative tungsten cathode and bombard the positive workpiece, delivering deep weld penetration while preserving tungsten tip integrity.'
    }
  },
  {
    id: 'weld_exam_07',
    level: 'level1',
    method: 'WELD',
    sourceModuleId: 'mod_weld_2',
    sourceModuleName: { ar: 'الوحدة WELD-2: فحص ومعايير قبول اللحام AWS D1.1', en: 'Module WELD-2: Visual & Dimensional Weld Gauging' },
    codeReference: 'AWS D1.1 Clause 8.9 / Table 8.1',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'أظهر مقياس اللحام (Fillet Weld Gauge) لوصلة زاوية مقاسها الاسمي 8 مم أن طول الساق الفعلي هو 7 مم والحلق الفعلي 5.6 مم، بينما لم يُسجل أي قرض طرفي (Undercut). ما التقييم الصحيح وفق AWS D1.1 للمنشآت الساكنة؟',
      en: 'A fillet weld with an 8 mm specified leg size measures 7 mm leg on a bridge cam gauge (1 mm undersize) over a 60 mm run inside a 1,000 mm continuous weld. How does AWS D1.1 Table 8.1 evaluate minor fillet undersize?'
    },
    options: {
      ar: [
        'يُسمح بنقص ساق حتى 1.6 مم على ألا يتجاوز طول النقص 10% من طول اللحام، بشرط بقاء باقي الوصلة مطابقاً؛ لكن في طول 60 مم (<10% من 1000 مم) يُعد مقبولاً دون إصلاح',
        'يُرفض اللحام كله ويجب إزالته بالكامل عند أول مليمتر نقص مهما كان الطول',
        'يُسمح بنقص ساق يصل إلى 6 مم في كل الوصلات الحاملة للحمل',
        'تُقبل الوصلة فقط إذا طُليت بطبقة إيبوكسي سميكة'
      ],
      en: [
        'A fillet weld may be undersized by up to 1.6 mm (1/16 in.) for not more than 10% of the weld length (60 mm ≤ 100 mm allowable here), so it meets AWS D1.1 criteria',
        'Any 1 mm undersize over any length requires immediate full gouging of the entire 1,000 mm weld',
        'Fillet welds may be undersized by up to 6 mm across 100% of their length',
        'Only radiographic testing can measure fillet weld leg length'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تسمح فقرة AWS D1.1 Table 8.1 Item 7 بنقص في ساق لحام الزاوية لا يتعدى 1/16 بوصة (~1.6 مم) بشرط ألا يمتد هذا النقص أكثر من 10% من طول اللحام.',
      en: 'AWS D1.1 Table 8.1 Item 7 permits up to 1.6 mm (1/16 in.) undersize in fillet welds provided the undersize portion does not exceed 10% of the weld length.'
    }
  },
  {
    id: 'weld_exam_08',
    level: 'level2',
    method: 'WELD',
    sourceModuleId: 'mod_weld_1',
    sourceModuleName: { ar: 'الوحدة WELD-1: عمليات اللحام وإجراءات WPS/PQR', en: 'Module WELD-1: GMAW Transfer Modes & Lack of Fusion' },
    codeReference: 'ASME IX QW-409 / AWS D1.1 Clause 5',
    category: 'principles_physics',
    question: {
      ar: 'ما الخطر الرئيسي لاستخدام وضع النقل بالدائرة القصيرة (GMAW Short-Circuiting Transfer / GMAW-S) في لحام الألواح السميكة ≥ 12 مم دون تأهيل خاص؟',
      en: 'What is the primary weld-quality risk when using GMAW Short-Circuiting transfer (GMAW-S) on thick structural plate ≥ 12 mm?'
    },
    options: {
      ar: [
        'عدم كفاية الانصهار الجانبي (Lack of Sidewall Fusion / Cold Lap) بسبب انخفاض مدخل الحرارة اللحظي وانقطاع القوس عند التماس',
        'انصهار عميق مفرط يتجاوز 25 مم في مسار واحد',
        'تكوّن تغلغل زائد من شوائب التنجستن في جذر اللحام',
        'تبخر كامل لعنصر الكروم في الفولاذ الكربوني'
      ],
      en: [
        'High susceptibility to Lack of Sidewall Fusion (cold lap) due to low average heat input and periodic arc extinction during short-circuiting',
        'Excessive deep keyhole penetration through 25 mm plate in a single pass',
        'Tungsten inclusions trapped inside the weld root',
        'Guaranteed solidification cracking in pure austenitic weld metal'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يعمل نمط GMAW-S بتيارات منخفضة وانقطاعات متكررة للقوس، لذا تفرض الأكواد (مثل AWS D1.1 و ASME VIII) اختبارات إضافية أو تمنعه في الجدران السميكة لتجنب عيوب Lack of Fusion الخفية.',
      en: 'GMAW-S operates at low average arc power; cold droplets deposited onto thick heat-sink plates easily bridge the bevel without fusing sidewalls, prompting strict code restrictions.'
    }
  },
  {
    id: 'weld_exam_09',
    level: 'level2',
    method: 'WELD',
    sourceModuleId: 'mod_weld_2',
    sourceModuleName: { ar: 'الوحدة WELD-2: الدخل الحراري وقابلية اللحام', en: 'Module WELD-2: Crater Cracks & Interpass Temperature' },
    codeReference: 'ASME BPVC IX QW-406 / API 1104',
    category: 'inspection_procedure',
    question: {
      ar: 'أثناء لحام فولاذ مقاوم للحرارة أو ستانلس أستنيتي 316L، لماذا يفرض إجراء اللحام WPS حداً أقصى لدرجة الحرارة البينية بين التمريرات (Max Interpass Temperature ≈ 150°C–175°C)؟',
      en: 'Why does a qualified WPS for 316L austenitic stainless steel specify a strict Maximum Interpass Temperature (typically 150°C–175°C)?'
    },
    options: {
      ar: [
        'لمنع نمو الحبيبات، وتقليل ترسيب كربيدات الكروم (التحسس Sensitization)، وتفادي التشقق الساخن وضعف مقاومة التآكل بين الحبيبات',
        'لضمان تكوّن 100% مارتنسيت هش في معدن اللحام',
        'لأن الستانلس ستيل يفقد مغناطيسيته فوق 175°C فقط',
        'لتسريع تبخر غاز الأرجون من أسطوانة اللحام'
      ],
      en: [
        'To limit prolonged thermal dwell that promotes carbide precipitation (sensitization), grain coarsening, hot cracking, and loss of intergranular corrosion resistance',
        'To convert the weld metal into hard brittle martensite',
        'Because Type 316L melts at 220°C',
        'To increase ferrite number above 50 FN'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تجاوز درجة الحرارة البينية في الستانلس الأستنيتي يبقي الوصلة طويلاً في نطاق التحسس (425°C–850°C) ويرفع التشقق الساخن؛ أما في الفولاذ المعالج حرارياً TMCP فقد يُضعف مقاومة الصدم.',
      en: 'Excessive interpass temperature keeps austenitic stainless steel in the sensitization/sigma-prone range longer, degrading toughness and intergranular corrosion resistance.'
    }
  },
  {
    id: 'weld_exam_10',
    level: 'level1',
    method: 'WELD',
    sourceModuleId: 'mod_weld_1',
    sourceModuleName: { ar: 'الوحدة WELD-1: تأهيل اللحامين WPQ', en: 'Module WELD-1: Welder Performance Qualification (WPQ)' },
    codeReference: 'ASME BPVC Section IX (QW-304 / QW-322)',
    category: 'duties_responsibility',
    question: {
      ar: 'وفق كود ASME Section IX الفقرة QW-322، متى تسقط صلاحية تأهيل اللحام (Welder Continuity Expiration) لإحدى عمليات اللحام؟',
      en: 'Under ASME BPVC Section IX QW-322, when does a welder’s qualification for a specific welding process expire if no continuity is logged?'
    },
    options: {
      ar: [
        'إذا لم يمارس اللحام بتلك العملية لمدة تتجاوز 6 أشهر متواصلة (أو عند وجود سبب وجيه للشك في قدرته)',
        'بعد 7 أيام فقط من تاريخ اجتياز وصلة الاختبار',
        'بعد 10 سنوات حتى لو لم يلحم يوماً واحداً',
        'كلما تغير لون خوذة اللحام'
      ],
      en: [
        'When the welder has not welded using that process for a period exceeding 6 months (or if there is a specific reason to question ability)',
        'Automatically 30 days after passing the coupon',
        'Never — continuity logs are optional under ASME IX',
        'Every time the shop ambient temperature changes'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تنص فقرة QW-322.1 في ASME IX على استمرار صلاحية اللحام طالما يزاول العملية كل 6 أشهر على الأقل مع توثيق سجل الاستمرارية (Welder Continuity Log).',
      en: 'ASME IX QW-322.1 states that a welder’s qualification remains in effect indefinitely unless the welder has not welded with that process for >6 months or ability is questioned.'
    }
  },

  // ===========================================================================
  // PWHT & METALLURGY (PHASE DIAGRAM, Cr-Mo / P91, HARDNESS, PMI)
  // ===========================================================================
  {
    id: 'pwht_exam_01',
    level: 'level1',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_1',
    sourceModuleName: { ar: 'الوحدة PWHT-1: مخطط الأطوار والمعالجة الحرارية', en: 'Module PWHT-1: Fe-Fe3C Phases & Thermal Stress Relief' },
    codeReference: 'ASME VIII Div. 1 UCS-56 / ASTM E384',
    category: 'principles_physics',
    question: {
      ar: 'أين تقع درجة حرارة التسخين (Soaking Temperature) في المعالجة الحرارية لتخفيف الإجهادات بعد اللحام PWHT بالنسبة لدرجة التحول الحرجة السفلى A1 (≈727°C) في الفولاذ الكربوني؟',
      en: 'Where is the PWHT stress-relief soaking temperature intentionally positioned relative to the lower critical transformation temperature Ac1 (~727°C) in carbon steel?'
    },
    options: {
      ar: [
        'تحت درجة A1 (عادة 595°C–650°C) لتخفيف الإجهاد المتبقي وتطبيع المارتنسيت دون إحداث إعادة أوستنة تغير البنية أو تشوه الأبعاد',
        'فوق درجة A3 عند 950°C لإذابة البنية وتحويلها لأوستنيت بالكامل',
        'تحت 200°C لإزالة بخار الماء فقط دون أي أثر على الإجهادات',
        'عند نقطة الانصهار الكاملة 1500°C'
      ],
      en: [
        'Sub-critical below Ac1 (typically 595°C–650°C) so residual stresses relax and HAZ hard phases temper without re-austenitizing or distorting geometry',
        'Above Ac3 at 950°C for full normalizing re-austenitization',
        'Below 200°C solely as moisture drying bake-out',
        'Right at liquidus temperature 1500°C'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'PWHT لتخفيف الإجهاد في الفولاذ الكربوني هو تسخين دون الحرج (Subcritical) تحت Ac1 لتمكين الزحف الحراري الموضعي لتفريغ إجهاد اللحام وتليين HAZ دون تشويه.',
      en: 'Sub-critical PWHT stays safely below Ac1, tempering brittle HAZ martensite and relieving locked-in welding residual stresses via controlled creep without phase transformation distortion.'
    }
  },
  {
    id: 'pwht_exam_02',
    level: 'level2',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_2',
    sourceModuleName: { ar: 'الوحدة PWHT-2: سبائك Cr-Mo/P91 والصلادة و PMI', en: 'Module PWHT-2: Cr-Mo, Grade 91 Metallurgy & Hardness' },
    codeReference: 'ASME B31.3 Table 331.1.1 / API 582 (Grade 91)',
    category: 'inspection_procedure',
    question: {
      ar: 'عند تنفيذ المعالجة الحرارية PWHT للصلب السبائكي P91 (9Cr-1Mo-V)، ما الخطأ الحراري الحرج الذي يؤدي تجاوز 770°C–800°C فيه إلى تلف ميكانيكي غير قابل للإصلاح؟',
      en: 'During PWHT of Creep-Strength-Enhanced Ferritic Grade 91 (P91, 9Cr-1Mo-V) piping, why must soaking temperature never exceed its lower critical Ac1 (~785°C–800°C)?'
    },
    options: {
      ar: [
        'التحول الجزئي إلى أوستنيت غير متجانس وتكوين مارتنسيت غير مُطَبّع هش أثناء التبريد أو تليين مفرط يفقد السبيكة مقاومة الزحف',
        'تصبح السبيكة أكثر مقاومة للتآكل الحامضي بدرجة مضاعفة',
        'ينخفض محتوى الكروم من 9% إلى 0% بالتبخر',
        'يتحول الحديد إلى حالة غير موصلة للكهرباء'
      ],
      en: [
        'Partial re-austenitization creates untempered martensite on cooling or over-softened ferrite, permanently destroying P91 creep-rupture strength',
        'Thermal exposure above Ac1 doubles creep strength permanently',
        'Chromium evaporates completely from the outer skin',
        'Thermal cycles convert ferrite into pure aluminum'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'معدن P91 يمتلك Ac1 منخفضة نسبياً عند نحو 790°C؛ يجب إبقاء PWHT محصوراً غالباً عند 750°C–760°C بعد تبريد الوصلة إلى حرارة تحويل المارتنسيت (Ms/Mf ~ 90°C) قبل بدء المعالجة.',
      en: 'Grade 91 has a tight PWHT window (750–760°C max): exceeding Ac1 induces partial re-austenitization, creating brittle untempered martensite or soft ferrite that fails prematurely in high-temperature steam creep.'
    }
  },
  {
    id: 'pwht_exam_03',
    level: 'level2',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_2',
    sourceModuleName: { ar: 'الوحدة PWHT-2: سبائك Cr-Mo/P91 والصلادة و PMI', en: 'Module PWHT-2: NACE Hardness & P91 Cool-Down' },
    codeReference: 'NACE MR0175 / ISO 15156-2',
    category: 'acceptance_criteria',
    question: {
      ar: 'ما أقصى حد مقبول لصلادة معدن اللحام ومنطقة التأثر الحراري HAZ في الفولاذ الكربوني المخصص للخدمة الحامضية المحتوية على H₂S وفق NACE MR0175؟',
      en: 'What is the widely mandated maximum weld & HAZ hardness limit for carbon steel equipment in wet H2S sour service per NACE MR0175 / ISO 15156?'
    },
    options: {
      ar: ['22 HRC (ما يكافئ 248 HV أو ~237 HBW)', '45 HRC (440 HV)', '60 HRC (700 HV)', '10 HRC فقط دون استثناء'],
      en: ['22 HRC (248 HV / ~237 HBW)', '45 HRC (440 HV)', '60 HRC (700 HV)', '10 HRC strictly'],
    },
    correctIndex: 0,
    explanation: {
      ar: 'تحد صلادة النطاق الملحوم بأقصى 22 HRC (أو 248 HV10) لمنع التشقق الإجهادي الكبريتيدي SSC الناجم عن هجرة ذرات الهيدروجين في وجود كبريتيد الهيدروجين الرطب.',
      en: 'Capping weld and HAZ hardness at ≤ 22 HRC (248 HV) prevents Sulfide Stress Cracking (SSC) when atomic hydrogen enters steel in sour wet H2S environments.'
    }
  },
  {
    id: 'pwht_exam_04',
    level: 'level1',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_2',
    sourceModuleName: { ar: 'الوحدة PWHT-2: تحديد هوية السبائك PMI', en: 'Module PWHT-2: Positive Material Identification (PMI)' },
    codeReference: 'API RP 578 (Material Verification Program)',
    category: 'calibration_equipment',
    question: {
      ar: 'متى يُفضَّل استخدام مطياف الانبعاث البصري المحمول (OES) بدلاً من جهاز فلورة الأشعة السينية (XRF) في فحوصات تأكيد السبائك PMI الميدانية؟',
      en: 'When MUST a field inspector deploy portable Optical Emission Spectroscopy (OES) rather than handheld X-Ray Fluorescence (XRF) for Positive Material Identification (PMI)?'
    },
    options: {
      ar: [
        'عند الحاجة للتمييز الدقيق بين درجات الستانلس ستيل منخفضة الكربون (مثل 304 vs 304L أو 316 vs 316L) لقياس نسبة الكربون المنخفضة بدقة',
        'عند فحص سبيكة النيكل من فوق طبقة عزل صوف زجاجي بسمك 50 مم',
        'عندما يكون المطلوب قياس سماكة جدار الوعاء بالمليمتر',
        'عند منع ترك أي أثر حرق قوسي صغير حتى على قطع غير حيوية'
      ],
      en: [
        'Whenever carbon quantification is required—such as distinguishing L-grade 304L/316L from standard 304/316 or verifying carbon content in P-number steels',
        'When measuring wall thickness through 50 mm thermal insulation',
        'When zero surface cleaning is allowed and non-contact scanning is mandatory',
        'Strictly for plastic PVC pipe verification'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'جهاز XRF لا يكشف العناصر الخفيفة جداً مثل الكربون (C ≤ 0.03%)؛ لذا لتمييز الفولاذ 316 من 316L أو كشف الكربون الدقيق يُستخدم OES بالقوس الكهربائي الدقيق.',
      en: 'Standard handheld XRF analyzers cannot detect light elements like carbon; OES spark spectroscopy quantitatively measures carbon content to distinguish 316 from 316L.'
    }
  },
  {
    id: 'pwht_exam_05',
    level: 'level2',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_1',
    sourceModuleName: { ar: 'الوحدة PWHT-1: مخطط الأطوار والمعالجة الحرارية', en: 'Module PWHT-1: Heating/Cooling Ramps & Gradient Bands' },
    codeReference: 'ASME BPVC VIII Div. 1 UCS-56(d)',
    category: 'inspection_procedure',
    question: {
      ar: 'في خط أنابيب بسمك جدار 38 مم (1.5 بوصة)، لماذا تفرض الأكواد حداً أقصى لمعدل التسخين والتبريد فوق 315°C (مثل 220°C/ساعة مقسومة على السماكة بالبوصة)؟',
      en: 'On heavy-wall pressure equipment (e.g., 38 mm / 1.5 in.), why does ASME Section VIII limit heating and cooling rates above 315°C (600°F)?'
    },
    options: {
      ar: [
        'لمنع التدرجات الحرارية الحادة بين الجدار الداخلي والخارجي التي تولّد إجهادات حرارية جديدة وتشوهات أو تشققاً خلال المعالجة',
        'لتقليل استهلاك وقود أفران الورشة فقط',
        'لضمان أكسدة السطح الخارجي للأنبوب بسرعة',
        'لرفع صلادة الفولاذ فوق 45 HRC'
      ],
      en: [
        'To prevent steep through-wall thermal gradients that generate new thermal stresses, geometric distortion, or stress-relief cracking',
        'Solely to minimize electrical power tariff billing',
        'To intentionally form brittle sigma phase in carbon steel',
        'To magnetize the flange faces uniformly'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'السمك الأكبر ينقل الحرارة ببطء أكبر؛ لذا يُقسم الحد الأساسي (~222°C/h) على السماكة بالبوصة لتجنب فروق التمدد بين السطح واللب الداخلي.',
      en: 'Thicker sections lag thermally; capping ramp rate inversely with thickness prevents severe temperature differentials between hot OD and lagging ID walls.'
    }
  },
  {
    id: 'pwht_exam_06',
    level: 'level1',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_1',
    sourceModuleName: { ar: 'الوحدة PWHT-1: فحص النسخ المعدني وقياس الصلادة', en: 'Module PWHT-1: Field Hardness Leeb/UCI vs Brinell' },
    codeReference: 'ASTM A956 / ASTM A1038',
    category: 'calibration_equipment',
    question: {
      ar: 'ما الخطأ الأكثر شيوعاً عند استخدام جهاز الصلادة المرتد المحمول (Leeb Rebound / Equotip) على قطعة أنبوب رقيق الجدار سمكه 6 مم دون تثبيت مناسب؟',
      en: 'What is the most frequent measurement error when taking field Leeb Rebound (ASTM A956) hardness readings on thin 6 mm piping walls?'
    },
    options: {
      ar: [
        'انخفاض القراءة الظاهرية بشدة نتيجة اهتزاز وارتخاء الجدار الرقيق وامتصاص طاقة الصدم بدلاً من ارتداد الكرة',
        'ارتفاع القراءة تلقائياً إلى 80 HRC',
        'تغير التركيب الكيميائي للأنبوب عند نقطة الضرب',
        'عدم تأثر القراءة نهائياً بسمك الجدار أو كتلته'
      ],
      en: [
        'Artificially low hardness readings caused by thin-wall flexing absorbing impact kinetic energy instead of rebounding cleanly',
        'Artificially high readings near 80 HRC',
        'Conversion of carbon steel into austenite',
        'Leeb testers require zero mass coupling or wall rigidity'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يعتمد مقياس Leeb على طاقة ارتداد الصادم؛ إذا اهتز الجدار الرقيق دون كتلة داعمة كافية أو سُمك ≥ 20 مم تقريباً فإنه يمتص الطاقة فتظهر صلادة مضللة منخفضة.',
      en: 'Thin or uncoupled components flex under the impact body, robbing rebound velocity and reporting falsely soft hardness values unless coupled to rigid mass or tested via UCI/Brinell.'
    }
  },
  {
    id: 'pwht_exam_07',
    level: 'level2',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_2',
    sourceModuleName: { ar: 'الوحدة PWHT-2: معالجة سبائك Cr-Mo و P91', en: 'Module PWHT-2: P91 (9Cr-1Mo-V) Ac1 & Tempering Control' },
    codeReference: 'ASME Sec I / ASME B31.1 & B31.3 Table 331.1.1',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'أظهر مخطط مسجل الحرارة (PWHT Chart) أن لوحاً حرارياً على وصلة أنبوب P91 (P-No. 15E) ارتفع عن طريق الخطأ إلى 835°C لمدة ساعتين (متجاوزاً Ac1 ≈ 810°C). ما الأثر المعدني وما القرار الهندسي؟',
      en: 'A thermocouple chart reveals that a local PWHT band on a Grade P91 (P-No. 15E) pipe weld accidentally soaked at 835°C for 2 hours (exceeding Ac1 ≈ 810°C). What happened metallurgically and what is required?'
    },
    options: {
      ar: [
        'تحولت البنية جزئياً إلى أوستنيت ثم مارتنسيت غير مُطرّى (Untempered Martensite) هش عند التبريد وتفقد الوصلة مقاومة الزحف؛ ويجب استبدال الوصلة أو إعادة المعالجة الكاملة بالتطبيع والتطرية (Normalize & Temper) وفق موافقة هندسية صارمة',
        'تتحسن مقاومة الزحف بنسبة 50% ويُقبل المخطط فوراً',
        'يكفي مسح الوصلة بالماء البارد لتصحيح الموقف',
        'تنخفض الصلادة لكن لا يتغير الطور البلوري نهائياً'
      ],
      en: [
        'Partial re-austenitization occurred, forming fresh brittle untempered martensite upon cooling and destroying creep strength; the weld must be cut out/replaced or subjected to full engineered normalizing + tempering',
        'Creep rupture resistance improves by 50% and requires no action',
        'Only an additional 1-hour soak at 600°C is needed',
        'Ac1 overshoot only affects surface oxide color without microstructural change'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تتمتع سبيكة P91 بنافذة حرارة PWHT ضيقة جداً (عادة 750–775°C ولا تتعدى 790°C) لأن Ac1 فيها منخفض (~800–815°C)؛ وتجاوزه يدمر بنية المارتنسيت المطرّى الدقيقة.',
      en: 'Grade P91 has a lower critical transformation temperature (Ac1 ~800–815°C); exceeding it creates untempered martensite during cooling, severely degrading toughness and high-temperature creep life.'
    }
  },
  {
    id: 'pwht_exam_08',
    level: 'level1',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_1',
    sourceModuleName: { ar: 'الوحدة PWHT-1: معدلات التسخين والتبريد والتحكم الحراري', en: 'Module PWHT-1: ASME Sec VIII Heating/Cooling Rates' },
    codeReference: 'ASME BPVC Sec VIII Div 1 (UCS-56)',
    category: 'calibration_equipment',
    question: {
      ar: 'عند تنفيذ معالجة PWHT لوعاء ضغط من الفولاذ الكربوني بسمك جدار 50 مم (حوالي 2 بوصة) وفق ASME VIII Div. 1 UCS-56، ما أقصى معدل تسخين مسموح فوق 425°C (800°F) تقريباً؟',
      en: 'For a 50 mm (2-inch) thick P-No. 1 carbon steel vessel under ASME VIII Div. 1 UCS-56, what is the maximum allowable heating rate above 425°C (800°F)?'
    },
    options: {
      ar: [
        'حوالي 110°C/ساعة (222°C ÷ 2 بوصة ≈ 111°C/hr، أو بالنظام الإمبراطوري 400°F/2 in = 200°F/hr)',
        '550°C في الساعة بغض النظر عن السماكة',
        '5°C في الساعة فقط',
        'لا توجد قيود على سرعة التسخين فوق 425°C'
      ],
      en: [
        'Approximately 111°C/hr (derived from 222°C/hr divided by thickness in inches, i.e., 200°F/hr for 2 in.)',
        '550°C/hr regardless of wall thickness',
        '10°C/hr mandatory minimum for thin plates',
        'Unlimited ramp rate above 425°C'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تحد قاعدة UCS-56 معدل التسخين فوق 425°C بـ 222°C/hr مقسوماً على السماكة بالبوصة (الحد الأقصى 222°C/hr، ولـ 2 بوصة = 111°C/hr) لمنع التشوه والإجهاد الحراري التفاضلي.',
      en: 'ASME VIII UCS-56(d) limits heating above 425°C (800°F) to 400°F/hr (~222°C/hr) divided by max thickness in inches (111°C/hr for a 50 mm / 2 in. shell) to avoid thermal distortion and cracking.'
    }
  },
  {
    id: 'pwht_exam_09',
    level: 'level2',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_2',
    sourceModuleName: { ar: 'الوحدة PWHT-2: فحص البصمة المعدنية والنسخ Replica', en: 'Module PWHT-2: Field Metallographic Replication (FMR)' },
    codeReference: 'ASTM E1351 / ASME Sec VIII / API 571',
    category: 'inspection_procedure',
    question: {
      ar: 'ما الدور الهندسي الدقيق لفحص النسخ المعدني الميداني (Field Metallographic Replication - ASTM E1351) في تقييم معدات الضغط العاملة عند درجات حرارة عالية؟',
      en: 'What is the specific engineering purpose of Field Metallographic Replication (FMR per ASTM E1351) on high-temperature boilers and refinery vessels?'
    },
    options: {
      ar: [
        'رصد التغيرات المجهرية غير الإتلافية مثل تجوّف الزحف (Creep Voids/Cavitation)، التكور الكربيدي (Spheroidization)، أو شقوق HTHA الدقيقة في الموقع',
        'قياس سماكة الطلاء الرطب قبل الجفاف',
        'إصلاح الشقوق العميقة بصهر السطح',
        'تحديد رقم الباتش للمادة بدون تحضير أو حكّ'
      ],
      en: [
        'Non-destructively capturing polished/etched microstructure on acetate film to detect creep cavitation voids, carbide spheroidization, and early HTHA fissuring',
        'Measuring wet paint film thickness on cold storage tanks',
        'Determining volumetric weld root porosity depth',
        'Replacing ultrasonic phased array inspection of thick nozzles'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يتيح فحص Replica نقل تفاصيل البنية المجهرية (بصقل وتخريش موضعي حتى 1 ميكرون) إلى فيلم أسيتات لفحصها بالمجهر الميداني أو المخبري وتصنيف مراحل الزحف وتلف الهيدروجين الساخن.',
      en: 'By polishing and etching a local spot and lifting the impression onto softened cellulose acetate film, FMR reveals microstructural creep voids and HTHA attack without cutting out metal.'
    }
  },
  {
    id: 'pwht_exam_10',
    level: 'level1',
    method: 'PWHT',
    sourceModuleId: 'mod_pwht_1',
    sourceModuleName: { ar: 'الوحدة PWHT-1: التحليل الطيفي للمواد PMI', en: 'Module PWHT-1: Positive Material Identification (PMI)' },
    codeReference: 'API RP 578 (Material Verification)',
    category: 'calibration_equipment',
    question: {
      ar: 'وفق الممارسة القياسية API RP 578، متى تكون تقنية LIBS أو OES المحمولة أفضل من جهاز XRF التقليدي في فحص PMI الميداني؟',
      en: 'Under API RP 578, when is portable OES (Spark Optical Emission) or LIBS required instead of standard handheld XRF?'
    },
    options: {
      ar: [
        'عند الحاجة لقياس نسبة الكربون بدقة (مثل التمييز بين 304 و 304L أو تقييم الفولاذ الكربوني ومنخفض السبيكة) لأن XRF القياسي لا يكشف عنصر الكربون الخفيف',
        'عندما نريد فحص المعدن دون تلامس أو إزالة الطلاء نهائياً',
        'عند فحص نسبة اليورانيوم فقط',
        'لأن XRF لا يكشف عنصري الكروم والنيكل في الستانلس'
      ],
      en: [
        'When Carbon content must be quantified (e.g., differentiating 304 from 304L or checking carbon steel C wt%), because handheld XRF cannot detect light element Carbon',
        'Whenever thick epoxy paint covers the steel pipe',
        'Only for measuring Chromium and Nickel above 10%',
        'To replace hydrostatic leak testing'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يقيس جهاز XRF العناصر الأثقل من المغنيسيوم/الألومنيوم بدقة ممتازة (Cr, Mo, Ni, Nb)، لكنه عاجز عن قياس الكربون؛ لذا يلزم OES أو LIBS للفصل بين الدرجات L و H أو تحديد درجة الفولاذ الكربوني.',
      en: 'Standard XRF cannot resolve Carbon (Z=6); spark-OES or modern LIBS analyzers are mandatory whenever low-carbon L-grade verification or carbon quantification is specified.'
    }
  },

  // ===========================================================================
  // API ASSET INTEGRITY (API 510, 570, 653, 571, 580, 579)
  // ===========================================================================
  {
    id: 'api_exam_01',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_api_1',
    sourceModuleName: { ar: 'الوحدة API-1: حسابات السماكة الدنيا والعمر المتبقي', en: 'Module API-1: API 510/570 Calculations & CMLs' },
    codeReference: 'API 510 Sec. 7.1.1 / ASME VIII UG-27',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'وعاء ضغط مقاس تآكله طويل الأمد 0.20 mm/yr وقصير الأمد 0.40 mm/yr، سماكته الحالية 15.0 mm والحد الإنشائي الأدنى t_min هو 11.0 mm. كم يبلغ العمر المتبقي وأقصى فترة لفحص السماكة؟',
      en: 'A vessel shell has LTCR = 0.20 mm/yr, STCR = 0.40 mm/yr, actual wall = 15.0 mm, and t_min = 11.0 mm. What are the governing remaining life and max thickness interval per API 510?'
    },
    options: {
      ar: [
        'العمر المتبقي 10 سنوات، وأقصى فترة للفحص 5 سنوات (قاعدة نصف العمر)',
        'العمر المتبقي 20 سنة، وأقصى فترة للفحص 10 سنوات',
        'العمر المتبقي 5 سنوات، وأقصى فترة للفحص 10 سنوات',
        'العمر المتبقي 37.5 سنة دون حاجة لفحص مستقبلي'
      ],
      en: [
        'Remaining life = 10.0 years; maximum UT thickness interval = 5.0 years (Half-Life Rule)',
        'Remaining life = 20.0 years; maximum UT thickness interval = 10.0 years',
        'Remaining life = 5.0 years; maximum UT thickness interval = 10.0 years',
        'Remaining life = 37.5 years; no inspection required'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'نختار المعدل الأعلى STCR = 0.40 mm/yr؛ فيكون العمر المتبقي = (15.0 − 11.0) / 0.40 = 10 سنوات، وأقصى فاصل للفحص وفق قاعدة نصف العمر = 10 / 2 = 5 سنوات.',
      en: 'Using the governing higher STCR of 0.40 mm/yr: RL = (15.0 − 11.0) / 0.40 = 10.0 yrs. Half-remaining-life caps the inspection interval at 5.0 yrs (which is also below the 10-yr API 510 cap).'
    }
  },
  {
    id: 'api_exam_02',
    level: 'level1',
    method: 'API',
    sourceModuleId: 'mod_api_1',
    sourceModuleName: { ar: 'الوحدة API-1: نقاط المراقبة CMLs ونقاط الحقن', en: 'Module API-1: API 570 Injection Point Circuits' },
    codeReference: 'API 570 Sec. 5.3.2',
    category: 'inspection_procedure',
    question: {
      ar: 'وفق معيار API 570، ما النطاق القياسي الأدنى لتحديد دائرة فحص نقطة الحقن (Injection Point Circuit) في أنابيب العمليات؟',
      en: 'According to API 570, what are the recommended upstream and downstream boundaries of a piping Injection Point inspection circuit?'
    },
    options: {
      ar: [
        'من 3 أقطار أنبوبية (أو 12 بوصة أيهما أكبر) قبل نقطة الحقن إلى مسافة 10 أقطار بعد الحقن (أو ثاني تغير اتجاه)',
        'مسافة 50 مم حول لحام فوهة الحقن فقط',
        'كامل المصنع بقطر واحد 100 متر دائماً',
        'الجزء العلوي قبل الصمام فقط مع استبعاد ما بعد الحقن'
      ],
      en: [
        'Minimum 12 in. or 3 pipe diameters upstream of the injection point to at least 10 pipe diameters downstream (or second change in flow direction)',
        'Only 50 mm around the injection nozzle weld',
        'Strictly upstream of the valve while excluding downstream mixing zones',
        'Only the first elbow regardless of mixing length'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'اضطراب الخلط وارتفاع التركيز الموضعي للمواد الكيماوية أو الماء بعد نقطة الحقن يسرّعان التآكل والتعرية، لذا يمتد التفتيش المكثف إلى 10 أقطار أنبوبية على الأقل بعد الحقن.',
      en: 'High localized velocity turbulence and acid/water condensation downstream of an injection nozzle accelerate wall thinning across the 3D-upstream to 10D-downstream mixing envelope.'
    }
  },
  {
    id: 'api_exam_03',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_api_2',
    sourceModuleName: { ar: 'الوحدة API-2: آليات التلف API 571 و RBI/FFS', en: 'Module API-2: API RP 571 Damage Mechanisms' },
    codeReference: 'API RP 571 Sec. 3.22 / 3.17',
    category: 'principles_physics',
    question: {
      ar: 'ما نطاق درجة حرارة التشغيل الأكثر خطورة لنشاط التآكل تحت العزل (CUI) في الفولاذ الكربوني مقابل التشقق الإجهادي الكلوريدي Cl-SCC في الستانلس ستيل الأوستنيتي؟',
      en: 'What operating temperature window poses peak Corrosion Under Insulation (CUI) risk in carbon steel versus Chloride SCC under insulation in 300-series austenitic stainless steel per API RP 571?'
    },
    options: {
      ar: [
        'للفولاذ الكربوني من -12°C إلى 175°C (ذروتها 50–120°C)، وللستانلس الأوستنيتي يبدأ خطر Cl-SCC غالباً فوق 60°C (140°F)',
        'للفولاذ الكربوني فوق 500°C فقط، وللستانلس ستيل تحت -40°C فقط',
        'كلاهما ينحصر حصراً بين 0°C و 10°C',
        'لا يحدث CUI في الفولاذ الكربوني إلا فوق 350°C'
      ],
      en: [
        '-12°C to 175°C for carbon steel metal loss (peaking ~50–120°C), whereas 300-series stainless steel becomes susceptible to Cl-SCC above ~60°C (140°F)',
        'Exclusively above 500°C for carbon steel and below -40°C for stainless steel',
        'Strictly between 0°C and 10°C for both alloys',
        'Only above 350°C once water turns into superheated steam'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'بين 12°C تحت الصفر و 175°C تتوافر الرطوبة السائلة المحبوسة تحت العزل دون تبخر فوري، وفوق 60°C تتسارع شروخ الكلوريد المتشعبة في سبائك 304/316.',
      en: 'Moisture stays liquid against steel below 175°C, driving rapid carbon steel pitting, while chloride evaporation concentration above 60°C triggers branched Cl-SCC in austenitic alloys.'
    }
  },
  {
    id: 'api_exam_04',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_api_2',
    sourceModuleName: { ar: 'الوحدة API-2: صهاريج التخزين API 653', en: 'Module API-2: API 653 Tank Bottom MFL & Vacuum Box' },
    codeReference: 'API Standard 653 / 650 Sec. 7.3',
    category: 'inspection_procedure',
    question: {
      ar: 'أثناء فحص قاع صهريج تخزين جوّي وفق API 653، لماذا يلزم تأكيد إشارات جهاز MFL (تسرب التدفق المغناطيسي) بجهاز UT A-Scan تقليدي؟',
      en: 'During an API 653 out-of-service tank floor inspection, why must Magnetic Flux Leakage (MFL) indications be verified using ultrasonic (UT) A-scan proving?'
    },
    options: {
      ar: [
        'لأن MFL أداة مسح سريعة تكتشف المناطق المشتبه بتآكلها السفلي أو العلوي لكنها لا تقيس السماكة المتبقية الحقيقية بالمليمتر بدقة منفردة مثل UT',
        'لأن MFL يزيل طبقة الإيبوكسي ويحتاج لـ UT لإعادتها',
        'لأن MFL يعمل على قاع الخرسانة ولا يقرأ الفولاذ',
        'لقياس الضغط الجوي داخل الخزان'
      ],
      en: [
        'MFL is a qualitative/semi-quantitative screening scanner that detects soil-side or top-side flux perturbations; hand-held UT proving quantifies actual remaining plate thickness',
        'MFL strips epoxy lining and UT re-cures the primer',
        'MFL only detects weld cap height while ignoring soil-side pits',
        'UT is required solely to demagnetize the tank shell'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يغطي ماسح MFL كامل القاع بسرعة فائقة لكن إشارته تتأثر بحجم النقرة وهندستها وحالة السطح؛ لذا يتدخل فاحص UT لإثبات السماكة المتبقية الفعلية بدقة قبل قرار التصليح باللحام أو الإحلال.',
      en: 'MFL excels at 100% floor screening speed, while localized UT A-scan proving establishes exact remaining thickness at call thresholds for API 653 repair decisions.'
    }
  },
  {
    id: 'api_exam_05',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_integrity_1',
    sourceModuleName: { ar: 'الوحدة INT-1: التفتيش المبني على المخاطر RBI و API 579', en: 'Module INT-1: API RP 580 RBI & API 579 FFS' },
    codeReference: 'API RP 580 / API 579-1 Sec. 2.4',
    category: 'acceptance_criteria',
    question: {
      ar: 'في تقييم الصلاحية للخدمة (Fitness-For-Service) وفق API 579-1 لوعاء به فقدان سماكة موضعي (LTA)، إذا بلغ معامل القوة المتبقية المحسوب RSF = 0.82 وكان الحد المسموح RSFa = 0.90، ما الإجراء الهندسي الصحيح؟',
      en: 'In an API 579-1 Level 1/2 Fitness-For-Service assessment of Local Thin Area (LTA), if computed Remaining Strength Factor RSF = 0.82 versus allowable RSFa = 0.90, what is required?'
    },
    options: {
      ar: [
        'المعدة غير مقبولة عند ضغط التصميم الحالي MAWP؛ يجب إصلاحها أو استبدالها أو خفض ضغط التشغيل الأقصى المسموح (Rerate MAWP) أو الترقية لتحليل Level 3 FEA',
        'تُقبل المعدة فوراً عند نفس الضغط مع مضاعفة فترة الفحص',
        'يُطلى موضع التآكل بالبرايمر الإيبوكسي ويُعتبر مقبولاً إنشائياً',
        'يُرفع ضغط التشغيل بنسبة 18% للتعويض'
      ],
      en: [
        'Component fails acceptance at current MAWP; must be repaired, replaced, rerated to reduced MAWP (0.82 / 0.90 scaling), or evaluated via Level 3 FEA',
        'Acceptable without restriction at full design pressure',
        'Coating over the thin area restores structural RSF above 0.90',
        'Increase operating pressure by 18% to verify yield'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'شرط القبول في API 579 هو RSF ≥ RSFa (القيمة الافتراضية 0.90). هبوط RSF إلى 0.82 يعني انخفاض قدرة التحمل، فيلزم خفض ضغط التشغيل (Rerate) أو الإصلاح المعتمد أو إجراء تحليل متقدم Level 3.',
      en: 'API 579 acceptance requires RSF ≥ RSFa (typically 0.90). When RSF = 0.82, the equipment cannot safely retain full MAWP without rerating, structural repair, or higher-tier FEA validation.'
    }
  },
  {
    id: 'api_exam_06',
    level: 'level1',
    method: 'API',
    sourceModuleId: 'mod_integrity_1',
    sourceModuleName: { ar: 'الوحدة INT-1: نوافذ سلامة التشغيل IOWs', en: 'Module INT-1: API RP 584 Integrity Operating Windows' },
    codeReference: 'API RP 584 Sec. 4 & 5',
    category: 'duties_responsibility',
    question: {
      ar: 'ما الدور الهندسي المباشر لتجاوز نافذة سلامة التشغيل الحرجة (Critical IOW Exceedance) في برنامج API 580/584؟',
      en: 'What is the immediate engineering trigger when a Critical Integrity Operating Window (Critical IOW) limit is exceeded per API RP 584?'
    },
    options: {
      ar: [
        'اتخاذ إجراء تصحيحي تشغيلي فوري لوقف تسارع التلف وإطلاق فحص NDT مستهدف أو تقييم هندسي موثق للأصل المتأثر',
        'الانتظار 10 سنوات حتى موعد الصيانة العادي دون توثيق',
        'إلغاء جميع نقاط CML في الدائرة تلقائياً',
        'استبدال شاشة غرفة التحكم فقط'
      ],
      en: [
        'Prompt operational intervention to restore safe process bounds, plus documented engineering review and targeted NDE inspection of affected circuits',
        'Defer any action for 10 years until routine scheduled turnaround',
        'Delete all CML stations from the database',
        'Reclassify the equipment to non-pressurized status automatically'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'ترتبط حدود Critical IOW بآليات تلف سريعة قد تؤدي لفقدان الاحتواء (مثل تجاوز منحنى نيلسون HTHA أو ارتفاع الكلوريدات)، لذا تستدعي استجابة فورية وفحصاً مستهدفاً.',
      en: 'Critical IOW excursions carry near-term containment failure hazards (e.g., thermal runaway, HTHA, sour corrosion spikes), requiring prompt operational stabilization and NDE verification.'
    }
  },
  {
    id: 'api_exam_07',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_integrity_1',
    sourceModuleName: { ar: 'الوحدة INT-1: حسابات API 510 و 570 (السمك الأدنى والعمر المتبقي)', en: 'Module INT-1: API 510/570 Corrosion Rate & t_min' },
    codeReference: 'API 570 Sec. 7.1 / ASME B31.3',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'مقطع أنبوب كربوني قيست سماكته الأصلية سنة 2016 بـ 10.0 مم، وفي سنة 2021 بـ 8.5 مم، وفي 2025 بـ 7.3 مم. إذا كان الحد الأدنى المطلوب t_min = 4.9 مم، فما معدل التآكل قصير الأمد (Short-Term CR) والعمر المتبقي على أساسه؟',
      en: 'A carbon steel piping CML measured 10.0 mm in 2016, 8.5 mm in 2021, and 7.3 mm in 2025. Given t_min = 4.9 mm, what are the Short-Term Corrosion Rate (ST-CR) and corresponding Remaining Life?'
    },
    options: {
      ar: [
        'معدل التآكل قصير الأمد = 0.30 mm/yr، والعمر المتبقي = 8.0 سنوات',
        'معدل التآكل قصير الأمد = 0.15 mm/yr، والعمر المتبقي = 16.0 سنة',
        'معدل التآكل قصير الأمد = 1.20 mm/yr، والعمر المتبقي = 2.0 سنة',
        'معدل التآكل قصير الأمد = 0.30 mm/yr، والعمر المتبقي = 24.3 سنة'
      ],
      en: [
        'Short-Term CR = 0.30 mm/yr, and Remaining Life = 8.0 years',
        'Short-Term CR = 0.15 mm/yr, and Remaining Life = 16.0 years',
        'Short-Term CR = 1.20 mm/yr, and Remaining Life = 2.0 years',
        'Short-Term CR = 0.30 mm/yr, and Remaining Life = 24.3 years'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'ST-CR = (8.5 - 7.3) / (2025 - 2021) = 1.2 / 4 = 0.30 mm/yr. والعمر المتبقي = (7.3 - 4.9) / 0.30 = 2.4 / 0.30 = 8.0 سنوات (ملاحظة: LT-CR = 2.7/9 = 0.30 mm/yr أيضاً).',
      en: 'Short-Term CR = (t_previous − t_actual) / years = (8.5 − 7.3) / 4 = 0.30 mm/yr. Remaining Life = (7.3 − 4.9) / 0.30 = 2.4 / 0.30 = 8.0 years.'
    }
  },
  {
    id: 'api_exam_08',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_integrity_1',
    sourceModuleName: { ar: 'الوحدة INT-1: فحص الخزانات API 653', en: 'Module INT-1: API 653 Aboveground Storage Tanks' },
    codeReference: 'API 653 Sec. 4.3 & 6.4',
    category: 'inspection_procedure',
    question: {
      ar: 'وفق كود API 653 لخزانات التخزين الأسطوانية، لماذا يفرض الكود فحصاً دقيقاً باستخدام MFL (تسرب الفيض المغناطيسي) على كامل أرضية الخزان (Tank Bottom Plates) مع التوثيق الهندسي؟',
      en: 'Under API 653, why is Magnetic Flux Leakage (MFL) floor scanning paired with ultrasonic verification widely required across aboveground tank bottom plates?'
    },
    options: {
      ar: [
        'للكشف السريع عن التنقّر التآكلي على الوجه السفلي الملامس للتربة (Soil-Side Under-Bottom Pitting) غير المرئي من داخل الخزان، ثم تحديد أعمق بقعة بـ UT',
        'لقياس ضغط البخار داخل السقف العائم فقط',
        'لتبديل ألواح السقف بدون تفريغ الخزان',
        'لأن X-Ray يكلف أقل ويعمل من تحت التربة'
      ],
      en: [
        'To rapidly screen entire floor plates for hidden soil-side corrosion pitting underneath the plate, followed by UT prove-up of remaining ligament thickness',
        'To measure roof vapor pressure while filling',
        'To eliminate the need for internal surface cleaning',
        'Because MFL measures exact coating DFT in mils'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يُظهر مسح MFL تغيرات السماكة والتنقر التحتي (Soil-Side Corrosion) على كامل مساحة الأرضية بسرعة عالية، بينما يؤكد UT بالبقعة الدقيقة السماكة المتبقية لحساب صلاحية الإبقاء في الخدمة.',
      en: 'MFL floor scanners rapidly detect topside and underside soil-side pitting across large tank floors; ultrasonic spot prove-up then measures minimum remaining plate thickness per API 653.'
    }
  },
  {
    id: 'api_exam_09',
    level: 'level2',
    method: 'API',
    sourceModuleId: 'mod_integrity_2',
    sourceModuleName: { ar: 'الوحدة INT-2: تقييم المخاطر API 580 و الصلاحية للخدمة API 579', en: 'Module INT-2: API 571 Damage Mechanisms (HTHA & SSC)' },
    codeReference: 'API RP 571 / API RP 941 (Nelson Curves)',
    category: 'principles_physics',
    question: {
      ar: 'ما آلية التلف التي تتنبأ بها "منحنيات نيلسون" في API RP 941 وما أحدث طرق الفحص غير الإتلافي الموصى بها لرصد مراحلها المبكرة؟',
      en: 'Which high-temperature damage mechanism is governed by the Nelson Curves in API RP 941, and which advanced NDE methods are effective for early detection?'
    },
    options: {
      ar: [
        'التقصف بالهيدروجين الساخن HTHA (تكوّن فقاعات ميثان مجهرية وتشقق بين الحبيبات)؛ ويُفحص مبكراً بتقنيات PAUT المتقدمة / FMC-TFM و TOFD وتشتت الموجات العالي التردد',
        'التآكل الجلفاني في مياه البحر الباردة عند 20°C؛ ويُفحص بالعين المجردة فقط',
        'الصدأ الجوي السطحي تحت الطلاء؛ ويُفحص بمقياس DFT',
        'تآكل الصقيع عند -40°C؛ ويُفحص بصبغة PT'
      ],
      en: [
        'High-Temperature Hydrogen Attack (HTHA — methane micro-fissuring along grain boundaries); detected early via advanced PAUT/FMC-TFM, TOFD, and AUBT backscatter analysis',
        'Galvanic seawater corrosion at 20°C; detected solely by visual inspection',
        'Atmospheric rusting under epoxy primer; detected by DFT gauge',
        'Cryogenic brittle fracture at -100°C; detected by penetrant testing'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'ينفذ الهيدروجين الذري عند درجات حرارة عالية (>205°C) وضغوط جزئية مرتفعة ليتفاعل مع كربيدات الفولاذ مكوّناً غاز الميثان المحبوس، مما يطلق شقوقاً مجهرية لا تكشفها قياسات السمك التقليدية بل تتطلب FMC/TFM أو TOFD.',
      en: 'In HTHA (API 941), atomic hydrogen reacts with steel carbides above ~205°C to form trapped methane pockets and intergranular micro-cracks, requiring TFM/TOFD/AUBT rather than plain wall-thickness UT.'
    }
  },
  {
    id: 'api_exam_10',
    level: 'level1',
    method: 'API',
    sourceModuleId: 'mod_integrity_2',
    sourceModuleName: { ar: 'الوحدة INT-2: تقييم الصلاحية للخدمة API 579-1', en: 'Module INT-2: API 579-1 FFS Levels 1–3' },
    codeReference: 'API 579-1 / ASME FFS-1 Part 2 & 5',
    category: 'duties_responsibility',
    question: {
      ar: 'متى يلجأ مهندس السلامة الإنشائية إلى التقييم وفق API 579-1 / ASME FFS-1 عند اكتشاف نقص سماكة محلي (Local Metal Loss) دون t_min أثناء الفحص؟',
      en: 'When does an integrity engineer apply API 579-1 / ASME FFS-1 Fitness-For-Service assessment upon discovering Local Metal Loss (LML) below nominal t_min?'
    },
    options: {
      ar: [
        'لإثبات هندسياً عبر تحليل المستوى 1 أو 2 أو 3 (شاملاً عامل القوة المتبقي RSF وإعادة تصنيف MAWP) ما إذا كان الوعاء آمناً للاستمرار في الخدمة حتى الإيقاف القادم أو يتطلب إصلاحاً فورياً',
        'لتفادي كتابة تقارير NDT مستقبلاً نهائياً',
        'لتغيير مادة الوعاء في ملف التصميم على الورق',
        'لرفع ضغط التصميم تلقائياً بنسبة 200% فوق المسموح'
      ],
      en: [
        'To quantitatively demonstrate via Level 1–3 remaining strength factor (RSF) analysis whether the degraded component can safely operate at current/rerated MAWP or requires immediate repair',
        'To waive all future thickness monitoring permanently',
        'To double the vessel design MAWP without pressure testing',
        'To avoid recording the corrosion reading in inspection files'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يوفر معيار API 579-1 مساراً هندسياً من ثلاث مستويات لتقدير السلامة الميكانيكية (RSF) للعيوب المحلية أو الانتفاخات أو الشقوق دون الحاجة لإيقاف المصنع فوراً إذا أثبت التحليل كفاية الهامش الإنشائي.',
      en: 'API 579-1 provides graded Level 1–3 analytical procedures computing Remaining Strength Factor (RSF) for corroded, dented, or cracked pressure equipment to support run-repair-replace decisions.'
    }
  },

  // ===========================================================================
  // COATING & CORROSION PROTECTION (ISO 8501-1, SSPC-PA 2, NACE SP0188)
  // ===========================================================================
  {
    id: 'coat_exam_01',
    level: 'level1',
    method: 'COAT',
    sourceModuleId: 'mod_coat_1',
    sourceModuleName: { ar: 'الوحدة COAT-1: الكيمياء الكهربائية وتجهيز السطح', en: 'Module COAT-1: Surface Prep & Dew Point Rules' },
    codeReference: 'ISO 8502-4 / SSPC-PA 1',
    category: 'inspection_procedure',
    question: {
      ar: 'درجة حرارة الهواء المحيط 26°C، والرطوبة النسبية 75% (نقطة الندى المحسوبة 21.2°C)، وحرارة سطح اللوح الفولاذي المقاسة 23.0°C. هل يُسمح بالبدء في السفع الرملي والطلاء؟',
      en: 'Ambient air is 26°C at 75% RH (calculated Dew Point = 21.2°C), while steel substrate temperature measures 23.0°C. Is blasting/priming permitted?'
    },
    options: {
      ar: [
        'مرفوض (Hold)؛ لأن الفارق بين سطح الفولاذ ونقطة الندى هو 1.8°C فقط وهو أقل من الحد الأدنى الإلزامي (≥ 3°C / 5°F)',
        'مقبول تماماً لأن الفارق موجب 1.8°C وفوق الصفر المئوي',
        'مقبول بشرط إضافة ضعف كمية المخفف Thinner',
        'يُقبل إذا كان نوع الطلاء غنياً بالزنك العضوي فقط'
      ],
      en: [
        'NO — Hold applied; steel temperature is only 1.8°C above Dew Point, violating the mandatory ≥ 3°C (5°F) safety margin',
        'YES — because substrate is still slightly warmer than the dew point',
        'YES — provided extra solvent thinner is mixed into the epoxy',
        'YES — dew point rules only apply below 0°C'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يجب أن تفوق حرارة المعدن درجة نقطة الندى بمقدار 3°C على الأقل طوال عمليات السفع وتطبيق الطلاء لمنع تكون طبقة رطوبة مجهرية تسبب فشل الالتصاق والتقرح لاحقاً.',
      en: 'Codes mandate Steel Temp ≥ Dew Point + 3°C (5°F) so radiant cooling does not condense invisible moisture films that destroy primer adhesion.'
    }
  },
  {
    id: 'coat_exam_02',
    level: 'level1',
    method: 'COAT',
    sourceModuleId: 'mod_coat_1',
    sourceModuleName: { ar: 'الوحدة COAT-1: الكيمياء الكهربائية وتجهيز السطح', en: 'Module COAT-1: ISO 8501-1 Blast Grades & Salts' },
    codeReference: 'ISO 8501-1 / ISO 8502-6 (Bresle Method)',
    category: 'inspection_procedure',
    question: {
      ar: 'ما المقابل الأمريكي المباشر لدرجة تنظيف السطح بالسفع الكاشط Sa 2.5 (Very Thorough Blast Cleaning) في معيار ISO 8501-1؟',
      en: 'In ISO 8501-1 blast cleaning standards, which SSPC/NACE specification directly equates to Sa 2.5 (Very Thorough Blast Cleaning)?'
    },
    options: {
      ar: [
        'SSPC-SP 10 / NACE No. 2 (سفع شبه أبيض Near-White Metal Blast Cleaning)',
        'SSPC-SP 5 / NACE No. 1 (معدن أبيض ناصع White Metal)',
        'SSPC-SP 6 / NACE No. 3 (سفع تجاري Commercial Blast)',
        'SSPC-SP 2 (تنظيف يدوي بالفرشاة السلكية)'
      ],
      en: [
        'SSPC-SP 10 / NACE No. 2 (Near-White Metal Blast Cleaning)',
        'SSPC-SP 5 / NACE No. 1 (White Metal Blast Cleaning)',
        'SSPC-SP 6 / NACE No. 3 (Commercial Blast Cleaning)',
        'SSPC-SP 2 (Hand Tool Cleaning)'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تعادل درجة Sa 2.5 معيار SSPC-SP 10 / NACE No. 2 (95% نظافة، آثار طفيفة لا تتجاوز 5% لكل بوصة مربعة)، بينما تعادل Sa 3 معيار SSPC-SP 5 / NACE No. 1.',
      en: 'ISO Sa 2.5 equates to SSPC-SP 10 / NACE No. 2 (Near-White Metal), while Sa 3 equates to SSPC-SP 5 / NACE No. 1 (White Metal).'
    }
  },
  {
    id: 'coat_exam_03',
    level: 'level2',
    method: 'COAT',
    sourceModuleId: 'mod_coat_2',
    sourceModuleName: { ar: 'الوحدة COAT-2: سماكة DFT و Holiday Testing', en: 'Module COAT-2: WFT/DFT Calculations & SSPC-PA 2' },
    codeReference: 'SSPC-PA 2 / Coating Volume Solids',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'المطلوب تحقيق سماكة طلاء جاف DFT = 150 µm باستخدام إيبوكسي نسبة مواده الصلبة بالحجم (Volume Solids) = 75% دون إضافة مخفف. كم يجب أن تكون سماكة الفيلم الرطب WFT أثناء الرش؟',
      en: 'Target Dry Film Thickness is 150 µm using an un-thinned epoxy with 75% Volume Solids. What Wet Film Thickness (WFT) must the painter spray?'
    },
    options: {
      ar: ['200 µm', '112.5 µm', '150 µm', '250 µm'],
      en: ['200 µm', '112.5 µm', '150 µm', '250 µm']
    },
    correctIndex: 0,
    explanation: {
      ar: 'WFT = DFT / (VS% / 100) = 150 / 0.75 = 200 µm. إذا خُفف الطلاء بنسبة 20% مثلاً فستحتاج لتطبيق WFT أكبر لتعويض حجم المذيب المتطاير.',
      en: 'WFT = Target DFT / Volume Solids = 150 / 0.75 = 200 µm. Volatile solvent evaporates during cure, leaving 75% solid thickness behind.'
    }
  },
  {
    id: 'coat_exam_04',
    level: 'level2',
    method: 'COAT',
    sourceModuleId: 'mod_coat_2',
    sourceModuleName: { ar: 'الوحدة COAT-2: سماكة DFT و Holiday Testing', en: 'Module COAT-2: SSPC-PA 2 Statistical Rules' },
    codeReference: 'SSPC-PA 2 Section 6 & 8',
    category: 'acceptance_criteria',
    question: {
      ar: 'وفق منهجية القياس الإحصائي SSPC-PA 2 لكل مساحة مرجعية قدرها 10 m² (100 ft²)، كم عدداً من البقع (Spots) وكم قراءة لكل بقعة يجب أخذها؟',
      en: 'Under SSPC-PA 2 Dry Film Thickness conformity testing per 10 m² (100 ft²) area, how many Spot measurements and individual gauge readings per Spot are required?'
    },
    options: {
      ar: [
        '5 بقع (Spots) موزعة عشوائياً، وبداخل كل بقعة يُؤخذ متوسط 3 قراءات مجاورة على الأقل',
        'قراءة واحدة فقط في مركز اللوح المعدني',
        '20 بقعة بقراءة واحدة في كل بوصة مربعة',
        '3 بقع بقراءتين في الزوايا فقط'
      ],
      en: [
        '5 randomly distributed Spots, each consisting of the average of at least 3 individual gauge readings within a 4-cm circle',
        'A single spot reading at the geometric center of the plate',
        '20 individual un-averaged spot readings',
        '3 corner-only spot measurements'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط SSPC-PA 2 أخذ 3 قراءات مجهرية متقاربة داخل دائرة بقطر ~4 سم لحساب متوسط الـ Spot، وتكرار ذلك في 5 Spots لكل 10 أمتار مربعة مع مراعاة قواعد الحد الأدنى والأقصى.',
      en: 'SSPC-PA 2 mandates 5 spot measurements per 10 m², with each spot averaged from at least 3 gage readings within a 4 cm diameter circle.'
    }
  },
  {
    id: 'coat_exam_05',
    level: 'level2',
    method: 'COAT',
    sourceModuleId: 'mod_coat_2',
    sourceModuleName: { ar: 'الوحدة COAT-2: اختبار الفجوات الكهربائية NACE SP0188', en: 'Module COAT-2: NACE SP0188 Holiday Detection' },
    codeReference: 'NACE SP0188 / ISO 29601',
    category: 'calibration_equipment',
    question: {
      ar: 'متى يجب الانتقال من كاشف الإسفنجة المبللة منخفض الجهد (Low-Voltage Wet Sponge) إلى كاشف الشرارة عالي الجهد (High-Voltage Spark Tester) وفق NACE SP0188؟',
      en: 'At what Dry Film Thickness threshold does NACE SP0188 transition from Low-Voltage Wet-Sponge holiday testing to High-Voltage Spark Detection?'
    },
    options: {
      ar: [
        'عندما يتجاوز سمك البطانة غير الموصلة 500 µm (20 mils)، لأن الإسفنجة منخفضة الجهد قد لا تخترق الفجوات العميقة في الطلاءات السميكة',
        'عندما يقل سمك الطلاء عن 25 µm فقط',
        'عند وجود طبقة أساس غنية بالزنك الموصل',
        'عند استخدام طلاء مائي على الخشب'
      ],
      en: [
        'Above 500 µm (20 mils) non-conductive lining thickness, where low-voltage wet-sponge lacks dielectric reach through deep pinhole capillaries',
        'Below 25 µm thin primer coats only',
        'Whenever conductive inorganic zinc primers are exposed',
        'Only after hydrostatic vessel pressurization'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يعمل فحص الإسفنجة منخفض الجهد (5–90V) بأمان حتى 500 ميكرون دون إتلاف العازل، أما البطانات السميكة (>500 µm) كبطانات الإيبوكسي بالرقائق الزجاجية فتلزمها شرارة جهد عالٍ مضبوطة السماكة.',
      en: 'Low-voltage wet-sponge units cover thin non-conductive films up to 500 µm (20 mils), while thick glass-flake or tank linings >500 µm require calibrated high-voltage spark detectors.'
    }
  },
  {
    id: 'coat_exam_06',
    level: 'level1',
    method: 'COAT',
    sourceModuleId: 'mod_coat_2',
    sourceModuleName: { ar: 'الوحدة COAT-2: اختبار الالتصاق ASTM D4541', en: 'Module COAT-2: Pull-Off Adhesion & Failure Modes' },
    codeReference: 'ASTM D4541 / ISO 4624',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'في تقرير اختبار شد الالتصاق ASTM D4541 (Pull-Off)، ظهرت النتيجة 8.5 MPa مع "100% فشل في الصمغ (Glue Failure)" وكان الحد الأدنى للمشروع 5.0 MPa. ما التفسير الصحيح؟',
      en: 'An ASTM D4541 pull-off adhesion test yields 8.5 MPa with 100% Glue (Adhesive-to-Dolly) failure against a 5.0 MPa minimum project spec. What is the valid QA interpretation?'
    },
    options: {
      ar: [
        'الاختبار مقبول وناجح؛ لأنه يثبت أن التماسك الفعلي بين الطلاء والمعدن يتجاوز 8.5 MPa وهو أعلى بكثير من المطلوب 5.0 MPa',
        'الاختبار مرفوض فوراً ويجب إعادة سفع كامل الخزان',
        'يُخفض رقم القبول في المواصفة إلى 1.0 MPa',
        'يُعاد السحب باستخدام مطرقة ميكانيكية'
      ],
      en: [
        'PASS — because the epoxy adhesive gave way at 8.5 MPa while the coating system remained intact, proving real adhesion exceeds 5.0 MPa',
        'FAIL — any glue failure invalidates the entire coated structure',
        'Requires re-blasting to Sa 3 immediately',
        'Indicates excessive substrate surface profile'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'بما أن الصمغ نفسه لم ينفصل إلا عند 8.5 MPa وظل الطلاء ملتصقاً بالفولاذ، فهذا برهان تجريبي على أن قوة التصاق الطلاء ≥ 8.5 MPa وتتعدى الحد التعاقدي (5.0 MPa).',
      en: 'If the dolly glue fails above the specified acceptance stress without delaminating the coating, the coating-to-substrate bond strength necessarily exceeds that measured threshold.'
    }
  },
  {
    id: 'coat_exam_07',
    level: 'level1',
    method: 'COAT',
    sourceModuleId: 'mod_coat_1',
    sourceModuleName: { ar: 'الوحدة COAT-1: تجهيز السطح ودرجات النظافة ISO 8501-1', en: 'Module COAT-1: Soluble Salts (Bresle Test) & Flash Rust' },
    codeReference: 'ISO 8502-6 / ISO 8502-9 (Bresle Method)',
    category: 'inspection_procedure',
    question: {
      ar: 'لماذا يُجرى اختبار الأملاح الذائبة بطريقة رُقعة بريسلي (Bresle Patch ISO 8502-6/9) مباشرة بعد السفع الرملي وقبل وضع الطبقة التمهيدية (Primer) في البيئات البحرية والصناعية؟',
      en: 'Why is the Bresle Patch soluble salt test (ISO 8502-6 / 8502-9) performed after abrasive blasting and before priming in marine/refinery environments?'
    },
    options: {
      ar: [
        'لأن الكلوريدات والكبريتات المتبقية على الفولاذ تجذب الرطوبة بالتناضح تحت الطلاء وتُسبب تبثّراً مبكراً (Osmotic Blistering) وتقشراً كارثياً حتى فوق طلاء سليم السماكة',
        'لقياس خشونة القمم والوديان (Surface Profile Rz)',
        'لتحديد سرعة جفاف المذيب في الـ Airless Spray',
        'لرفع لمعان الطبقة النهائية من البولي يوريثان'
      ],
      en: [
        'Because residual invisible chloride/sulfate salts trap moisture by osmosis beneath the primer, causing severe osmotic blistering and early coating delamination',
        'To measure blast anchor profile peak-to-valley height (Rz)',
        'To accelerate two-component epoxy pot life',
        'To polish the steel finish to Sa 3 gloss'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تبقى أملاح الكلوريد غير مرئية للعين بعد السفع بالرمل النظيف؛ وإذا تجاوزت الحد المسموح (مثلاً 20–50 mg/m²) تخلق خلايا تآكل نشطة وتقشراً بالفقاعات تحت الطلاء.',
      en: 'Invisible soluble chlorides left in blast pits create osmotic pressure cells once coated, driving rapid blistering and under-film corrosion unless washed below spec (e.g., ≤20–50 mg/m²).'
    }
  },
  {
    id: 'coat_exam_08',
    level: 'level2',
    method: 'COAT',
    sourceModuleId: 'mod_coat_2',
    sourceModuleName: { ar: 'الوحدة COAT-2: حساب سماكة الفيلم الرطب WFT والجاف DFT', en: 'Module COAT-2: Volume Solids & WFT-to-DFT Calculation' },
    codeReference: 'SSPC-PA 2 / ISO 2808',
    category: 'calibration_equipment',
    question: {
      ar: 'يراد تطبيق طبقة إيبوكسي بنسبة جوامد حجمية (Volume Solids) مقدارها 75% وبدون إضافة مخفف، لتحقيق سماكة فيلم جاف مستهدفة DFT = 150 µm. كم يجب أن تكون سماكة الفيلم الرطب (WFT) أثناء الرش؟',
      en: 'An epoxy intermediate coat has 75% Volume Solids (unthinned). To achieve a target Dry Film Thickness (DFT) of 150 µm, what Wet Film Thickness (WFT) should the painter spray?'
    },
    options: {
      ar: ['200 µm', '112.5 µm', '150 µm', '300 µm'],
      en: ['200 µm', '112.5 µm', '150 µm', '300 µm']
    },
    correctIndex: 0,
    explanation: {
      ar: 'سماكة الفيلم الرطب المطلوبة WFT = DFT / (% Volume Solids) = 150 / 0.75 = 200 µm. وبعد تبخر الـ 25% مذيبات يستقر الجفاف عند 150 µm.',
      en: 'WFT = DFT ÷ Volume Solids fraction = 150 µm ÷ 0.75 = 200 µm. As the 25% solvent fraction evaporates, the cured film shrinks to 150 µm DFT.'
    }
  },
  {
    id: 'coat_exam_09',
    level: 'level1',
    method: 'COAT',
    sourceModuleId: 'mod_coat_1',
    sourceModuleName: { ar: 'الوحدة COAT-1: تجهيز السطح ودرجات النظافة ISO 8501-1', en: 'Module COAT-1: Surface Profile Replica Tape (ASTM D4417)' },
    codeReference: 'ASTM D4417 Method C / ISO 8503',
    category: 'calibration_equipment',
    question: {
      ar: 'ما خطوة التصحيح الضرورية عند قياس خشونة السطح المسفوع بشريط البصمة (Testex Press-O-Film Replica Tape) وفق ASTM D4417 Method C؟',
      en: 'When measuring blast anchor profile with Testex Press-O-Film replica tape per ASTM D4417 Method C, what must be subtracted from the spring micrometer reading?'
    },
    options: {
      ar: [
        'طرح سماكة الغلاف البلاستيكي المرجعي غير القابل للانضغاط البالغة 50 µm (أو 2 mils) المسجلة على الوجه العكسي للشريط',
        'ضرب القراءة في 2.5 دائماً',
        'إضافة سماكة الطبقة التمهيدية فوق الشريط',
        'عدم طرح أي قيمة وقراءة الميكرومتر مباشرة كما هو'
      ],
      en: [
        'Subtract the 50 µm (2.0 mils) incompressible polyester backing thickness from the gauge reading (or zero the gauge at -50 µm)',
        'Multiply the micrometer dial reading by 2.5',
        'Add the ambient relative humidity percentage',
        'Read the gauge directly without accounting for the backing film'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يتكون شريط Testex من طبقة رغوية تنضغط فوق القمم فوق غلاف بوليستر ثابت سماكته 50 µm (2 mils)، لذا يجب طرح 50 µm للحصول على ارتفاع القمة للوادي الفعلي.',
      en: 'Press-O-Film tape consists of compressible foam bonded to a fixed 50 µm (2 mil) Mylar backing; subtracting 50 µm (or setting -2 mil zero) yields true surface profile.'
    }
  },
  {
    id: 'coat_exam_10',
    level: 'level2',
    method: 'COAT',
    sourceModuleId: 'mod_coat_2',
    sourceModuleName: { ar: 'الوحدة COAT-2: الحماية الكاثودية والتوافق مع الطلاء', en: 'Module COAT-2: Cathodic Protection & Disbondment' },
    codeReference: 'NACE SP0169 / ISO 15589-1',
    category: 'principles_physics',
    question: {
      ar: 'في خطوط الأنابيب المدفونة المحمية بالحماية الكاثودية (CP)، ماذا يحدث إذا طُبّق جهد حماية مفرط السلبية (Over-Protection أكثر سلبية من -1.20 V مقابل CSE)؟',
      en: 'On a buried coated pipeline under Impressed Current Cathodic Protection (ICCP), what occurs if polarized pipe-to-soil potential becomes overly negative (e.g., more negative than -1.20 V vs CSE)?'
    },
    options: {
      ar: [
        'تتزايد تفاعلات تصاعد غاز الهيدروجين والقلوية عند العيوب الدقيقة مما يسبب تقشر الطلاء كاثودياً (Cathodic Disbondment) وخطر تقصف الفولاذ عالي المقاومة',
        'يتوقف تيار الحماية عن الحماية تماماً بسبب ارتفاع الفولاذ في سلسلة الجهد',
        'يتحول الطلاء إلى ذهب خالص في التربة',
        'يقل معدل استهلاك الأنود التضحي إلى الصفر دائماً'
      ],
      en: [
        'Excessive hydrogen evolution and high alkalinity at coating holidays drive Cathodic Disbondment (peeling) and potential hydrogen embrittlement of high-strength steel',
        'The steel instantaneously melts into the groundwater',
        'Protective current stops flowing and turns the steel noble',
        'The soil electrical resistivity drops to negative values'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تحقق الحماية الكاثودية القياسية عند ~ -850 mV مقابل قطب النحاس/كبريتات النحاس، لكن المبالغة في الجهد السالب تنتج فقاعات هيدروجين وهيدروكسيد قلوية تسلخ الطلاء حول المسامات.',
      en: 'Normal steel protection targets -850 mV vs CSE; excessive negative over-polarization generates hydroxyl ions and H₂ gas bubbles at pinholes, stripping the coating (cathodic disbondment).'
    }
  },

  // ===========================================================================
  // QA/QC, METROLOGY, POD, IRATA & CERTIFICATION GOVERNANCE
  // ===========================================================================
  {
    id: 'qaqc_exam_01',
    level: 'level1',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_1',
    sourceModuleName: { ar: 'الوحدة QA/QC-1: خطط ITP وتوثيق المواد MTR', en: 'Module QA/QC-1: ITP Hold/Witness Points' },
    codeReference: 'ISO 9001 / Project ITP Governance',
    category: 'duties_responsibility',
    question: {
      ar: 'ما الفرق الإجرائي القاطع بين نقطة التوقف الإلزامية (Hold Point - H) ونقطة الشهود (Witness Point - W) في خطة الفحص والاختبار ITP؟',
      en: 'What is the binding contractual distinction between a Hold Point (H) and a Witness Point (W) inside an Inspection & Test Plan (ITP)?'
    },
    options: {
      ar: [
        'في نقطة Hold يُحظر مواصلة التصنيع دون حضور/تنازل مكتوب من الجهة المعينة؛ أما في Witness فيُخطر العميل ويجوز المتابعة إذا لم يحضر بعد انقضاء مهلة الإخطار',
        'كلاهما يسمح بمتابعة العمل دون إخطار أو انتظار أي طرف',
        'نقطة Witness أكثر تشدداً من Hold وتوقف المصنع أسبوعاً كاملاً',
        'نقطة Hold تطبق فقط على المشتريات المكتبية'
      ],
      en: [
        'Work MUST halt at a Hold Point until formal written witness or waiver is obtained; at a Witness Point, work may proceed after proper advance notice if the client does not attend',
        'Both points permit skipping client notification during shutdowns',
        'Witness Points permanently halt production until signed by regulatory ministries',
        'Hold Points apply only to final paint color inspection'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تجاوز نقطة Hold بدون توقيع يولّد عدم مطابقة جسيماً (Critical NCR) وقد يستدعي إعادة التفكيك والقطع؛ بينما تمنح نقطة Witness حق الحضور مع استمرار الجدول عند التعذر بعد الإشعار الرسمي.',
      en: 'Bypassing an unsigned Hold Point triggers a mandatory NCR; Witness Points protect client inspection rights via advance notification while keeping fabrication flowing if attendance is waived.'
    }
  },
  {
    id: 'qaqc_exam_02',
    level: 'level2',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_1',
    sourceModuleName: { ar: 'الوحدة QA/QC-1: شهادات الخامات EN 10204', en: 'Module QA/QC-1: EN 10204 3.1 vs 3.2 Traceability' },
    codeReference: 'EN 10204 Metallic Products Inspection Documents',
    category: 'acceptance_criteria',
    question: {
      ar: 'ما الفرق الرئيسي الذي يميز شهادة اختبار المواد من النوع EN 10204 3.2 عن النوع 3.1 عند توريد ألواح أوعية الضغط الحرجة؟',
      en: 'What differentiates an EN 10204 Type 3.2 Material Test Certificate from a Type 3.1 certificate for critical pressure vessel plate?'
    },
    options: {
      ar: [
        'شهادة 3.2 تصادَق وتُوَقَّع من مفتش مستقل عن المصنع (ممثل المشتري أو طرف ثالث TPI) إضافةً لضابط جودة المصنع، مع ربط النتائج الكيميائية والميكانيكية برقم الصب Heat Number',
        'شهادة 3.2 تكتفي بمتوسطات إنتاج عامة دون اختبارات فعلية للدفعة',
        'شهادة 3.1 تصدر عن المشتري بينما 3.2 يكتبها السائق',
        'لا يوجد أي فرق توقيعي بين 3.1 و 3.2'
      ],
      en: [
        'Type 3.2 requires validation and counter-signature by both the manufacturer’s independent QA rep AND the purchaser’s authorized inspector or independent third party (TPI)',
        'Type 3.2 reports generic annual mill averages without heat-specific tests',
        'Type 3.1 requires third-party witnessing whereas 3.2 does not',
        'EN 10204 only certifies polymeric gaskets'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'بينما يصادق قسم الجودة المستقل بالمصنع وحده على شهادة 3.1، تضيف شهادة 3.2 تحقّقاً ومصادقةً مستقلة من طرف ثالث (TPI) لضمان الحياد التام.',
      en: 'Type 3.1 is signed solely by the mill’s QA representative independent of production; Type 3.2 adds mandatory verification and countersignature by the buyer or an independent Third-Party Inspector.'
    }
  },
  {
    id: 'qaqc_exam_03',
    level: 'level2',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_2',
    sourceModuleName: { ar: 'الوحدة QA/QC-2: مختبرات ISO 17025 واحتمالية الكشف POD', en: 'Module QA/QC-2: ISO/IEC 17025 Metrology & POD' },
    codeReference: 'ISO/IEC 17025:2017 / MIL-HDBK-1823A (POD)',
    category: 'principles_physics',
    question: {
      ar: 'ماذا يعبر عنه الرمز الهندسي a₉₀/₉₅ في تحليل منحنيات احتمالية الكشف (POD Curves) لتقييم موثوقية إجراء فحص غير إتلافي؟',
      en: 'What does the statistical reliability parameter a₉₀/₉₅ signify on an NDT Probability of Detection (POD) curve?'
    },
    options: {
      ar: [
        'أصغر حجم عيب يُتوقع كشفه باحتمالية 90% على الأقل وبمستوى ثقة إحصائية 95% عند الحفاظ على الإجراء المؤهل',
        'أن 90% من الفاحصين نجحوا في اختبار مستوى أول خلال 95 دقيقة',
        'حد رفض 90% من الإنتاج في المصنع',
        'الحد الأقصى لعرض الشق قبل الانهيار البلاستيكي'
      ],
      en: [
        'The smallest flaw size detectable with at least 90% probability at a 95% lower statistical confidence bound under the qualified procedure',
        '90% of operators passed Level I within 95 minutes',
        '90% rejection rate across 95 batches',
        'Maximum allowed plate width in UT scanning'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يمثل معامل a_90/95 الحد المعياري الحافظ في ميكانيكا الكسر واحتساب فترات الفحص المبني على المخاطر (RBI) لأنه يأخذ في الحسبان تشتت الأداء البشري والمعدات.',
      en: 'a₉₀/₉₅ establishes the conservative flaw-detection threshold used in damage-tolerant design and quantitative RBI inspection effectiveness modeling.'
    }
  },
  {
    id: 'qaqc_exam_04',
    level: 'level1',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_2',
    sourceModuleName: { ar: 'الوحدة QA/QC-2: مختبرات ISO 17025 واحتمالية الكشف POD', en: 'Module QA/QC-2: Calibration vs Verification & Uncertainty' },
    codeReference: 'ISO/IEC 17025 Clause 6.5 & 7.6',
    category: 'calibration_equipment',
    question: {
      ar: 'في نظام إدارة المختبرات ISO/IEC 17025، إذا كان الارتياب المعياري المشترك (u_c) لقياس سماكة هو 0.04 mm، فما قيمة الارتياب الموسع (Expanded Uncertainty U) عند مستوى ثقة 95% (k = 2)؟',
      en: 'Under ISO/IEC 17025 uncertainty budgeting, if combined standard uncertainty u_c for a thickness gauge equals 0.04 mm, what is Expanded Uncertainty U at ~95% confidence (k = 2)?'
    },
    options: {
      ar: ['±0.08 mm', '±0.02 mm', '±0.16 mm', '±0.04 mm'],
      en: ['±0.08 mm', '±0.02 mm', '±0.16 mm', '±0.04 mm']
    },
    correctIndex: 0,
    explanation: {
      ar: 'الارتياب الموسع U = معامل التغطية k × الارتياب المشترك u_c = 2 × 0.04 = ±0.08 mm عند مستوى ثقة قريب من 95%.',
      en: 'Expanded uncertainty U = k × u_c. Multiplying 0.04 mm by coverage factor k = 2 yields ±0.08 mm at roughly 95% confidence.'
    }
  },
  {
    id: 'qaqc_exam_05',
    level: 'level1',
    method: 'QAQC',
    sourceModuleId: 'mod_integrity_2',
    sourceModuleName: { ar: 'الوحدة INT-2: السلامة الصناعية و IRATA وتأهيل الأفراد', en: 'Module INT-2: IRATA Rope Access & Safety' },
    codeReference: 'IRATA ICOP / ISO 22846',
    category: 'duties_responsibility',
    question: {
      ar: 'ما القاعدة الذهبية الإلزامية في نظام العمل بالحبال الصناعية (IRATA Rope Access) أثناء فحص المنشآت البحرية والمرتفعات؟',
      en: 'What is the mandatory dual-protection baseline rule of the IRATA International Code of Practice (ICOP) during rope-access NDT?'
    },
    options: {
      ar: [
        'الاعتماد دائماً على خطَي حبال مستقلين في نقطة التثبيت (خط عمل Working Line + خط أمان احتياطي Safety Line) مع وجود خطة إنقاذ موقعية نشطة',
        'استخدام حبل واحد فقط لتقليل الوزن عند حمل جهاز UT',
        'السماح للفاحص بالعمل منفرداً بدون فريق مراقبة أو خطة إنقاذ',
        'إلغاء الحاجة لفحص الحزام قبل الصعود'
      ],
      en: [
        'Continuous two-rope redundancy anchored independently (Main Working Line + Backup Safety Line) with pre-use inspection and an active site rescue plan',
        'Single-rope rigging whenever carrying portable NDT instruments',
        'Solo elevated NDT work without ground backup personnel',
        'Skipping harness checks if ropes are less than 1 year old'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يشترط نظام IRATA الحماية المزدوجة (Double Protection) بنقطتي تثبيت مستقلتين، ولا يُسمح بالعمل بحبل واحد أو العمل المنفرد لأي سبب حتى لا تتعرض حياة الفاحص للخطر.',
      en: 'IRATA mandates fail-safe double protection (independent working and safety lines/anchors) plus a trained team capable of immediate rescue.'
    }
  },
  {
    id: 'qaqc_exam_06',
    level: 'level2',
    method: 'QAQC',
    sourceModuleId: 'mod_integrity_2',
    sourceModuleName: { ar: 'الوحدة INT-2: مقارنة ISO 9712 و SNT-TC-1A و NCR/CAPA', en: 'Module INT-2: ISO 9712 vs SNT-TC-1A & NCR/CAPA' },
    codeReference: 'ISO 9712:2022 vs ASNT SNT-TC-1A',
    category: 'duties_responsibility',
    question: {
      ar: 'أي عبارة تلخص بدقة الفارق المؤسسي بين شهادة التأهيل وفق معيار ISO 9712 مقابل ممارسة ASNT SNT-TC-1A؟',
      en: 'Which statement accurately contrasts ISO 9712 personnel certification against ASNT SNT-TC-1A?'
    },
    options: {
      ar: [
        'ISO 9712 نظام شهادات مركزية يصدر عن جهة اعتماد مستقلة (Central Certification) تبقى صالحة للمفتش عند انتقاله، بينما SNT-TC-1A نظام صاحب عمل بموجب Written Practice وتنتهي صلاحية تفويضه بمغادرة الشركة',
        'شهادة SNT-TC-1A تصدر من الأمم المتحدة وتبقى مدى الحياة بلا فحص نظر',
        'معيار ISO 9712 لا يشترط اختباراً عملياً أو فحص حدة الإبصار',
        'لا توجد مستويات I و II و III في ISO 9712'
      ],
      en: [
        'ISO 9712 is a Third-Party Central Certification system portable across employers (though employer work authorization is still issued), whereas SNT-TC-1A is an employer-based system terminated upon leaving that employer',
        'SNT-TC-1A is centrally issued and remains valid indefinitely without a Written Practice',
        'ISO 9712 eliminates practical flaw-detection specimen exams',
        'ISO 9712 applies solely to radiography'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تمنح شهادة ISO 9712 تأهيلاً مركزياً محمولاً صادرًا عن هيئة اعتماد طرف ثالث (مع تفويض تشغيلي من صاحب العمل)، بخلاف شهادة SNT-TC-1A المقيدة بممارسة صاحب العمل المكتوبة.',
      en: 'ISO 9712 third-party central certification proves baseline competence across employers, while SNT-TC-1A certification is issued by and valid only within the certifying employer’s Written Practice.'
    }
  },
  {
    id: 'qaqc_exam_07',
    level: 'level1',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_1',
    sourceModuleName: { ar: 'الوحدة QAQC-1: توثيق المواد EN 10204', en: 'Module QAQC-1: EN 10204 Material Test Certificates' },
    codeReference: 'EN 10204 Section 3 (3.1 vs 3.2)',
    category: 'duties_responsibility',
    question: {
      ar: 'ما الفارق الحاسم بين شهادة فحص المواد EN 10204 Type 3.1 وشهادة EN 10204 Type 3.2 لمكونات أوعية الضغط الحرجة؟',
      en: 'What is the critical legal/QA difference between an EN 10204 Type 3.1 inspection certificate and a Type 3.2 inspection certificate?'
    },
    options: {
      ar: [
        'تصادق شهادة 3.1 من ممثل الفحص المستقل التابع للمُصنّع عن الإنتاج الفعلي، بينما تُصادَق شهادة 3.2 بشكل مشترك من ممثل المُصنّع بالإضافة إلى مفتش طرف ثالث مستقل أو ممثل المشتري',
        'شهادة 3.1 لا تحتوي على نتائج اختبار كيميائية بل إعلان نوايا فقط',
        'شهادة 3.2 تصدر مجاناً دون أي اختبارات ميكانيكية',
        'شهادة 3.1 تغطي الفولاذ وشهادة 3.2 تغطي البلاستيك فقط'
      ],
      en: [
        'Type 3.1 is validated solely by the manufacturer’s independent inspection representative, whereas Type 3.2 is co-validated by both the manufacturer’s authorized representative and an independent third-party/purchaser inspector',
        'Type 3.1 omits actual heat chemistry and relies on typical values',
        'Type 3.2 eliminates tensile and Charpy impact testing',
        'Type 3.2 is issued exclusively by the shipping company'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'كل من 3.1 و 3.2 يوثق اختبارات محددة على دفعة الشحنة الفعلية (Specific Inspection)، ولكن 3.2 تضيف توقيع وشاهد جهة تفتيش طرف ثالث أو ممثل العميل لمضاعفة الضمان.',
      en: 'Both 3.1 and 3.2 report specific tests on the delivered heat/lot; Type 3.2 requires independent verification and countersignature by the purchaser’s or third-party inspector (NoBo).'
    }
  },
  {
    id: 'qaqc_exam_08',
    level: 'level2',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_1',
    sourceModuleName: { ar: 'الوحدة QAQC-1: حسابات الارتياب والمعايرة ISO/IEC 17025', en: 'Module QAQC-1: Metrology Traceability & Decision Rules' },
    codeReference: 'ISO/IEC 17025:2017 Clause 6.5 & 7.8.6',
    category: 'calibration_equipment',
    question: {
      ar: 'تطلب مواصفة عميل ألا يتجاوز سمك طلاء أو معدن معين 10.00 مم، وقاس المختبر القيمة 9.95 مم بارتياب موسع (Expanded Uncertainty, k=2) قدره ±0.10 مم. باستخدام قاعدة القرار بالتحقق البسيط مقابل نطاق الحماية (Guard Banding)، متى يجب التحذير؟',
      en: 'A customer specification caps a critical dimension at ≤ 10.00 mm. A lab measures 9.95 mm with an expanded measurement uncertainty (k=2) of ±0.10 mm. Under ISO/IEC 17025 Clause 7.8.6, why is Guard Banding critical here?'
    },
    options: {
      ar: [
        'لأن القيمة المقاسة (9.95 ± 0.10 مم) تمتد فعلياً حتى 10.05 مم متجاوزة الحد 10.00 مم، لذا لا يمكن إعلان مطابقة مضمونة بنسبة 95% دون تطبيق قاعدة قرار متفق عليها (Guard Band)',
        'لأن الارتياب ±0.10 مم يعني أن الجهاز مكسور ويجب إعدامه فوراً',
        'لأن 9.95 أصغر من 10 فيُقبل دائماً دون ذكر الارتياب في السجلات',
        'لأن ISO/IEC 17025 يمنع حساب الارتياب للمنتجات الهندسية'
      ],
      en: [
        'Because the uncertainty interval [9.85, 10.05 mm] straddles the 10.00 mm tolerance upper limit, preventing a high-confidence PASS declaration unless a defined Guard Banding decision rule is agreed',
        'Because any uncertainty > 0.01 mm invalidates the ISO 17025 accreditation',
        'Because ISO/IEC 17025 requires rounding 9.95 down to 9.0',
        'Because decision rules only apply to electrical multimeters'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'تفرض فقرة ISO/IEC 17025 7.8.6 تحديد "قاعدة القرار" (Decision Rule) مسبقاً مع العميل لتوضيح كيفية احتساب ارتياب القياس عند إصدار بيان المطابقة Pass/Fail قرب حدود المواصفة.',
      en: 'ISO/IEC 17025 Clause 7.8.6 mandates documenting the agreed Decision Rule (e.g., Simple Acceptance vs Guard Banding) whenever measurement uncertainty overlaps a specification limit.'
    }
  },
  {
    id: 'qaqc_exam_09',
    level: 'level2',
    method: 'QAQC',
    sourceModuleId: 'mod_integrity_2',
    sourceModuleName: { ar: 'الوحدة INT-2: مقارنة ISO 9712 و SNT-TC-1A و NCR/CAPA', en: 'Module INT-2: NCR, Root Cause & CAPA Effectiveness' },
    codeReference: 'ISO 9001 Clause 10.2 / Quality Governance',
    category: 'duties_responsibility',
    question: {
      ar: 'ما الفارق الجوهري بين "الإجراء التصحيحي" (Corrective Action) و "التصحيح الفوري" (Correction) عند معالجة تقرير عدم مطابقة NCR؟',
      en: 'In ISO 9001 / QA/QC NCR management, what distinguishes a "Correction" from a true "Corrective Action"?'
    },
    options: {
      ar: [
        'التصحيح هو معالجة العيب القائم نفسه (إعادة لحام أو إصلاح القطعة)، بينما الإجراء التصحيحي يستأصل السبب الجذري في النظام (Root Cause) لمنع تكرار الخطأ مستقبلاً',
        'التصحيح يتطلب تعديل العقد، أما الإجراء التصحيحي فهو توقيع المفتش فقط',
        'لا يوجد أي فارق، فكلاهما يعني التخلص من القطعة في الخردة',
        'الإجراء التصحيحي يسبق اكتشاف العيب قبل تصنيع المعدة'
      ],
      en: [
        'Correction fixes the specific nonconforming item right now (e.g., rework/scrap), whereas Corrective Action eliminates the underlying system Root Cause to prevent recurrence',
        'Correction requires changing the engineering code, while Corrective Action only paints over the defect',
        'There is no difference; both mean discarding the weld coupon',
        'Corrective Action is applied only before an NCR exists'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'إصلاح اللحام المعيب هو "تصحيح" (Correction)؛ أما اكتشاف أن سبب العيب كان تعطل منظم تسخين فرن الأقطاب ثم تغييره ووضع جدول معايرة يومي فذلك هو "الإجراء التصحيحي" (CAPA).',
      en: 'Grinding and re-welding a cracked joint is a Correction; discovering failed electrode oven thermostats caused it and adding daily thermal audits is the Corrective Action.'
    }
  },
  {
    id: 'qaqc_exam_10',
    level: 'level2',
    method: 'QAQC',
    sourceModuleId: 'mod_qaqc_2',
    sourceModuleName: { ar: 'الوحدة QAQC-2: احتمالية الكشف POD والإحصاء', en: 'Module QAQC-2: Sample Size & Zero-Defect Acceptance' },
    codeReference: 'MIL-HDBK-1823A / ASME Sec V Sampling',
    category: 'flaw_sizing_evaluation',
    question: {
      ar: 'في نظام تقييم موثوقية الفحص POD (Probability of Detection)، ماذا تعني العبارة المعيارية a90/95 في مواصفات الطيران والطاقة؟',
      en: 'In NDT reliability engineering (MIL-HDBK-1823A), what does the benchmark metric "a90/95" signify?'
    },
    options: {
      ar: [
        'أصغر حجم عيب يُتوقع اكتشافه باحتمالية لا تقل عن 90% وبمستوى ثقة إحصائية قدره 95%',
        'أن 90% من المفتشين يتوقفون عن العمل بعد سن 95 عاماً',
        'نسبة نجاح 95% في اختبار اللغة الإنجليزية لمفتشي المستوى 90',
        'طول الكابل المسموح به بين الجهاز والمسبار هو 90 إلى 95 متراً'
      ],
      en: [
        'The smallest flaw size detectable with at least 90% probability at a 95% lower statistical confidence bound',
        'A 90-minute exam passed at 95% score',
        '90 mm scan width covered in 95 seconds',
        'An equipment calibration valid for 90 to 95 months'
      ]
    },
    correctIndex: 0,
    explanation: {
      ar: 'يمثل مؤشر a90/95 الحد الأعلى للثقة الإحصائية لحجم العيب الذي يضمن النظام كشفه باحتمال 90% وبثقة 95%، وهو حجر الزاوية في تصميم فترات التفتيش المبنية على تحمل التلف.',
      en: 'The a90/95 flaw size defines the crack size at which a given NDE procedure achieves 90% detection probability with 95% confidence—essential for Damage Tolerance inspection intervals.'
    }
  }
];

// -----------------------------------------------------------------------------
// Helper to extract and format curriculum source modules
// -----------------------------------------------------------------------------
export function getCurriculumSourceModules() {
  const result: { id: string; nameAr: string; nameEn: string; level: 'level1' | 'level2' | 'academic'; discipline: string }[] = [];

  ENGINEERING_DISCIPLINES.forEach((disc) => {
    disc.levels.forEach((lvl) => {
      lvl.modules.forEach((mod) => {
        result.push({
          id: mod.id,
          nameAr: mod.titleAr,
          nameEn: mod.titleEn,
          level: (lvl.levelId === 'level1' ? 'level1' : lvl.levelId === 'level2' ? 'level2' : 'academic') as any,
          discipline: disc.id
        });
      });
    });
  });

  return result;
}

// -----------------------------------------------------------------------------
// Build Filtered Master Question Pool
// -----------------------------------------------------------------------------
export function buildExamQuestionPool(
  targetLevel: ExamCertificationLevel,
  targetMethod: ExamMethod,
  includeNeedsSmeReview = false
): ExamQuestion[] {
  const ndtConventionalOrAdv = new Set<ExamMethod>(['UT', 'RT', 'MT', 'PT', 'VT', 'ET', 'PAUT']);
  return MASTER_CURRICULUM_QUESTIONS.filter((q) => {
    if (!includeNeedsSmeReview && (q.needsSmeReview || q.reviewStatus === 'needs_sme_review')) {
      return false;
    }
    // Level filter
    if (targetLevel !== 'both' && q.level !== targetLevel) {
      return false;
    }
    // Method filter
    if (targetMethod !== 'all') {
      if (q.method === 'General' && ndtConventionalOrAdv.has(targetMethod)) {
        return true;
      }
      if (q.method !== targetMethod) {
        return false;
      }
    }
    return true;
  });
}

// -----------------------------------------------------------------------------
// Fisher-Yates In-Place Shuffle with Optional Seed-Like Predictability
// -----------------------------------------------------------------------------
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// -----------------------------------------------------------------------------
// Randomized Question Generator (shuffles questions & option positions)
// -----------------------------------------------------------------------------
export function generateRandomizedCertificationExam(config: {
  level: ExamCertificationLevel;
  method: ExamMethod;
  questionCount: number;
  mode: ExamMode;
  difficulty?: ExamDifficultyLevel;
  customSecondsPerQuestion?: number;
  includeNeedsSmeReview?: boolean;
}): GeneratedExam {
  const pool = buildExamQuestionPool(config.level, config.method, config.includeNeedsSmeReview === true);
  
  if (pool.length === 0) {
    throw new Error('No curriculum questions found matching the selected filters');
  }

  // Shuffle master questions
  const shuffledPool = shuffleArray(pool);
  const selectedQuestions = shuffledPool.slice(0, Math.min(config.questionCount, shuffledPool.length));

  // Also randomize the 4 options of each selected question while tracking correct answer
  const randomizedQuestions: ExamQuestion[] = selectedQuestions.map((origQ, qIdx) => {
    const indices = [0, 1, 2, 3];
    const shuffledIndices = shuffleArray(indices);
    const newCorrectIndex = shuffledIndices.indexOf(origQ.correctIndex);

    const newOptionsAr = shuffledIndices.map(i => origQ.options.ar[i]);
    const newOptionsEn = shuffledIndices.map(i => origQ.options.en[i]);

    return {
      ...origQ,
      id: `${origQ.id}_rand_${qIdx + 1}`,
      options: {
        ar: newOptionsAr,
        en: newOptionsEn
      },
      correctIndex: newCorrectIndex
    };
  });

  // Calculate allocated time limit configurable by difficulty level
  const difficulty = config.difficulty || 'standard';
  const tierConfig = EXAM_DIFFICULTY_TIERS[difficulty] || EXAM_DIFFICULTY_TIERS.standard;
  const secondsPerQuestion = config.customSecondsPerQuestion && config.customSecondsPerQuestion > 0
    ? config.customSecondsPerQuestion
    : tierConfig.secondsPerQuestion;

  const timeLimitSeconds = config.mode === 'timed' ? randomizedQuestions.length * secondsPerQuestion : 0;

  // Passing threshold: 70% for standard Level 1 / single method, 80% for Level 2 composite
  const passingThresholdPct = config.level === 'level2' || config.level === 'both' ? 80 : 70;

  // Summarize curriculum modules contributing to this exam
  const moduleCounts: Record<string, number> = {};
  randomizedQuestions.forEach(q => {
    moduleCounts[q.sourceModuleId] = (moduleCounts[q.sourceModuleId] || 0) + 1;
  });

  const sourceModulesSummary = Object.entries(moduleCounts).map(([modId, count]) => {
    const sample = randomizedQuestions.find(q => q.sourceModuleId === modId)!;
    return {
      id: modId,
      nameAr: sample.sourceModuleName.ar,
      nameEn: sample.sourceModuleName.en,
      level: sample.level,
      questionCount: count
    };
  });

  return {
    examId: `insco_exam_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    generatedAt: new Date().toISOString(),
    targetLevel: config.level,
    targetMethod: config.method,
    difficulty,
    mode: config.mode,
    secondsPerQuestion,
    timeLimitSeconds,
    passingThresholdPct,
    questions: randomizedQuestions,
    sourceModulesSummary
  };
}

// -----------------------------------------------------------------------------
// Evaluate Candidate Submission & Provide Diagnostic Curriculum Recommendations
// -----------------------------------------------------------------------------
export function evaluateExamSubmission(
  exam: GeneratedExam,
  userAnswers: Record<number, number>,
  timeSpentSeconds: number,
  flaggedIndices: number[] = []
): ExamResultSummary {
  const totalQuestions = exam.questions.length;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const methodBreakdown: Record<string, { total: number; correct: number; pct: number }> = {};
  const levelBreakdown: Record<string, { total: number; correct: number; pct: number }> = {};
  const categoryBreakdown: Record<string, { total: number; correct: number; pct: number }> = {};

  const missedModulesMap: Record<string, { nameAr: string; nameEn: string; count: number }> = {};

  exam.questions.forEach((q, idx) => {
    const chosen = userAnswers[idx];
    const isAnswered = chosen !== undefined && chosen !== null;
    const isCorrect = isAnswered && chosen === q.correctIndex;

    // Method breakdown tally
    const mKey = q.method;
    if (!methodBreakdown[mKey]) methodBreakdown[mKey] = { total: 0, correct: 0, pct: 0 };
    methodBreakdown[mKey].total += 1;
    if (isCorrect) methodBreakdown[mKey].correct += 1;

    // Level breakdown tally
    const lKey = q.level === 'level1' ? 'Level I' : 'Level II';
    if (!levelBreakdown[lKey]) levelBreakdown[lKey] = { total: 0, correct: 0, pct: 0 };
    levelBreakdown[lKey].total += 1;
    if (isCorrect) levelBreakdown[lKey].correct += 1;

    // Category breakdown tally
    const cKey = q.category;
    if (!categoryBreakdown[cKey]) categoryBreakdown[cKey] = { total: 0, correct: 0, pct: 0 };
    categoryBreakdown[cKey].total += 1;
    if (isCorrect) categoryBreakdown[cKey].correct += 1;

    if (!isAnswered) {
      unansweredCount += 1;
      if (!missedModulesMap[q.sourceModuleId]) {
        missedModulesMap[q.sourceModuleId] = { nameAr: q.sourceModuleName.ar, nameEn: q.sourceModuleName.en, count: 0 };
      }
      missedModulesMap[q.sourceModuleId].count += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
      if (!missedModulesMap[q.sourceModuleId]) {
        missedModulesMap[q.sourceModuleId] = { nameAr: q.sourceModuleName.ar, nameEn: q.sourceModuleName.en, count: 0 };
      }
      missedModulesMap[q.sourceModuleId].count += 1;
    }
  });

  // Calculate percentages
  Object.keys(methodBreakdown).forEach(k => {
    const item = methodBreakdown[k];
    item.pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
  });
  Object.keys(levelBreakdown).forEach(k => {
    const item = levelBreakdown[k];
    item.pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
  });
  Object.keys(categoryBreakdown).forEach(k => {
    const item = categoryBreakdown[k];
    item.pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
  });

  const scorePct = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const isPassed = scorePct >= exam.passingThresholdPct;

  // Real-world pacing analytics
  const allocatedTimeSeconds = exam.timeLimitSeconds > 0
    ? exam.timeLimitSeconds
    : totalQuestions * (exam.secondsPerQuestion || 90);
  const averageSecondsPerQuestion = totalQuestions > 0
    ? Math.round(timeSpentSeconds / totalQuestions)
    : 0;

  let pacingGrade: 'optimal' | 'moderate' | 'rushed' | 'overtime' = 'optimal';
  let pacingLabelAr = 'إدارة وقت مثالية (Optimal Pacing)';
  let pacingLabelEn = 'Optimal Pacing Performance';
  let pacingFeedbackAr = `أنجزت الاختبار بمعدل ${averageSecondsPerQuestion} ثانية/سؤال مع إدارة وقت متوازنة.`;
  let pacingFeedbackEn = `Completed at ${averageSecondsPerQuestion}s/question with disciplined exam time budgeting.`;

  if (exam.timeLimitSeconds > 0 && timeSpentSeconds >= exam.timeLimitSeconds) {
    pacingGrade = 'overtime';
    pacingLabelAr = 'انتهاء كامل الوقت المخصص (Time Cap Reached)';
    pacingLabelEn = 'Time Cap Reached';
    pacingFeedbackAr = 'تم استهلاك كامل الوقت المتاح حتى آخر ثانية؛ يُوصى بزيادة سرعة القراءة والحل.';
    pacingFeedbackEn = 'The examination timer expired; focus on rapid question scanning and formula recall.';
  } else if (exam.timeLimitSeconds > 0 && timeSpentSeconds <= allocatedTimeSeconds * 0.45) {
    pacingGrade = 'rushed';
    pacingLabelAr = 'حل فائق السرعة (Rapid / Accelerated Pace)';
    pacingLabelEn = 'Accelerated Speed Pace';
    pacingFeedbackAr = `أنهيت الأسئلة في أقل من نصف الوقت المتاح (${averageSecondsPerQuestion} ثانية/سؤال). تأكد من دقة مراجعة الأكواد.`;
    pacingFeedbackEn = `Finished in under half the allotted time (${averageSecondsPerQuestion}s/question). Double-check code clause details.`;
  } else if (exam.timeLimitSeconds > 0 && timeSpentSeconds > allocatedTimeSeconds * 0.85) {
    pacingGrade = 'moderate';
    pacingLabelAr = 'إنجاز في الدقائق الأخيرة (Final Buffer Finish)';
    pacingLabelEn = 'Final Buffer Completion';
    pacingFeedbackAr = 'تم تسليم الاختبار في الدقائق الأخيرة من الوقت المحدد.';
    pacingFeedbackEn = 'Completed within the final allotted time buffer.';
  }

  // Recommended modules for further study based on missed questions
  const recommendedModules = Object.entries(missedModulesMap)
    .sort((a, b) => b[1].count - a[1].count)
    .map(([modId, info]) => ({
      moduleId: modId,
      nameAr: info.nameAr,
      nameEn: info.nameEn,
      reasonAr: `تم تسجيل ${info.count} إجابة بحاجة لمراجعة في هذه الوحدة المنهجية.`,
      reasonEn: `${info.count} questions in this syllabus module require review.`
    }));

  return {
    totalQuestions,
    answeredQuestions: totalQuestions - unansweredCount,
    correctCount,
    incorrectCount,
    unansweredCount,
    scorePct,
    passingThresholdPct: exam.passingThresholdPct,
    isPassed,
    timeSpentSeconds,
    allocatedTimeSeconds,
    averageSecondsPerQuestion,
    pacingEvaluation: {
      grade: pacingGrade,
      labelAr: pacingLabelAr,
      labelEn: pacingLabelEn,
      feedbackAr: pacingFeedbackAr,
      feedbackEn: pacingFeedbackEn
    },
    difficulty: exam.difficulty || 'standard',
    methodBreakdown,
    levelBreakdown,
    categoryBreakdown,
    flaggedIndices,
    userAnswers,
    recommendedModules
  };
}
