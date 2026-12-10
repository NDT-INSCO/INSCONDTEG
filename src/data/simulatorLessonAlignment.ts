/**
 * Bi-directional mapping between:
 *  1) Lesson micro-simulators (experimentId + topicFocus) -> Full comprehensive simulator page & mode
 *  2) Full simulator pages (#academy/practice/* + workbench mode) -> Companion textbook & discipline lesson
 */

export interface FullSimulatorTarget {
  practiceHash: string;
  workbenchMode?: string;
  titleAr: string;
  titleEn: string;
}

export interface CompanionLessonReference {
  bookId: string;
  pageNumber: number;
  disciplineId: string;
  bookTitleAr: string;
  bookTitleEn: string;
  lessonTitleAr: string;
  lessonTitleEn: string;
  summaryAr: string;
  summaryEn: string;
}

const DEFAULT_FULL_TARGET: FullSimulatorTarget = {
  practiceHash: '#academy/practice/workshops',
  workbenchMode: 'ar_4d_all_branches',
  titleAr: 'معمل المحاكاة الشامل وأجهزة NDT (3D/4D/AR)',
  titleEn: 'Full Comprehensive NDT Workbench (3D/4D/AR)',
};

const EXPERIMENT_TO_FULL_SIM: Record<string, FullSimulatorTarget> = {
  'exp-safety-qualification-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'vt_mt_pt_pwht_ar4d',
    titleAr: 'محاكي التأهيل وسلامة الإشعاع AR/4D الشامل',
    titleEn: 'Full Qualification & Radiation Safety AR/4D Simulator',
  },
  'exp-defect-morphology-lab': {
    practiceHash: '#academy/practice/defects',
    titleAr: 'موسوعة ومحاكاة العيوب وقبول الأكواد الشاملة',
    titleEn: 'Full Weld Discontinuity & Code Tolerance Simulator',
  },
  'exp-steel-phases-lab': {
    practiceHash: '#academy/practice/pwht_curve',
    titleAr: 'محاكي منحنيات المعالجة الحرارية PWHT الشامل',
    titleEn: 'Full PWHT Thermal Curve & Metallurgy Simulator',
  },
  'exp-pwht-thermal-lab': {
    practiceHash: '#academy/practice/pwht_curve',
    titleAr: 'محاكي منحنيات المعالجة الحرارية PWHT الشامل',
    titleEn: 'Full PWHT Thermal Cycle Simulator',
  },
  'exp-rbi-ffs-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'missing_ndt_tests',
    titleAr: 'ورشة سلامة الأصول والتفتيش التكميلي الشاملة',
    titleEn: 'Full Integrity & Supplementary NDT Workbench',
  },
  'exp-qaqc-itp-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'vt_mt_pt_pwht_ar4d',
    titleAr: 'ورشة الفحص الميداني والتوثيق الشاملة',
    titleEn: 'Full Field QA/QC & Inspection Workbench',
  },
  'exp-vt-optics-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'vt_mt_pt_pwht_ar4d',
    titleAr: 'محاكي الفحص البصري VT الواقعي الشامل (4D/AR)',
    titleEn: 'Full Visual Testing (VT) 4D/AR Workbench',
  },
  'exp-pt-capillary-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'vt_mt_pt_pwht_ar4d',
    titleAr: 'محاكي السوائل النافذة PT الشامل (4D/AR)',
    titleEn: 'Full Liquid Penetrant (PT) 4D/AR Workbench',
  },
  'exp-mt-flux-leakage': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'vt_mt_pt_pwht_ar4d',
    titleAr: 'محاكي الجسيمات المغناطيسية MT الشامل (4D/AR)',
    titleEn: 'Full Magnetic Particle (MT) 4D/AR Workbench',
  },
  'exp-ut-snell-beam': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'ut_conventional',
    titleAr: 'ورشة جهاز UT التقليدي ومسار الأشعة الكامل',
    titleEn: 'Full Conventional UT Hardware & Ray-Tracing Workbench',
  },
  'exp-ut-waves-physics-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'beam_cone_defects',
    titleAr: 'محاكي مخروط الحزمة 3D وفيزياء الموجات الشامل',
    titleEn: 'Full 3D Beam Cone & Wave Physics Simulator',
  },
  'exp-ut-calibration-dac-lab': {
    practiceHash: '#academy/practice/dac_builder',
    titleAr: 'معمل بناء منحنيات DAC/TCG والمعايرة الكامل',
    titleEn: 'Full ASME DAC Calibration Builder Lab',
  },
  'exp-ut-weld-flaw-sizing-lab': {
    practiceHash: '#academy/practice/weld_simulator',
    titleAr: 'محاكي فحص اللحام الشامل وتحجيم العيوب بـ UT',
    titleEn: 'Full Weld UT Ray-Tracing & Defect Sizing Simulator',
  },
  'exp-rt-shielding-lab': {
    practiceHash: '#academy/practice/rt_lab',
    titleAr: 'معمل التصوير الإشعاعي الكامل وغرفة التحميض وقراءة الأفلام',
    titleEn: 'Full Radiographic Testing Lab & Interactive Film Viewer',
  },
  'exp-paut-beam-steering': {
    practiceHash: '#academy/practice/paut_controller',
    titleAr: 'جهاز OmniScan X4 الواقعي الشامل للمصفوفات الطورية',
    titleEn: 'Full Realistic PAUT OmniScan X4 Controller Simulator',
  },
  'exp-tofd-diffraction-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'missing_ndt_tests',
    titleAr: 'ورشة TOFD وحيود الحواف الشاملة',
    titleEn: 'Full TOFD & Advanced Diffraction Workbench',
  },
  'exp-welding-heat-wps': {
    practiceHash: '#academy/practice/weld_simulator',
    titleAr: 'محاكي فحص اللحام الشامل وتحقق عيوب الجذر والجانب',
    titleEn: 'Full Weld Inspection & Defect Simulation Lab',
  },
  'exp-ae-lt-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'missing_ndt_tests',
    titleAr: 'ورشة الانبعاث الصوتي واختبار التسريب LT/AE الشاملة',
    titleEn: 'Full Acoustic Emission & Leak Testing Workbench',
  },
  'exp-corrosion-remaining-life': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'missing_ndt_tests',
    titleAr: 'محاكي قياس التآكل و MFL الشامل',
    titleEn: 'Full Corrosion Mapping & MFL Tank Floor Workbench',
  },
  'exp-coating-dewpoint-lab': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'missing_ndt_tests',
    titleAr: 'ورشة فحص الطلاء والعزل والتآكل الشاملة',
    titleEn: 'Full Coating Inspection & Corrosion Workbench',
  },
  'exp-et-skin-depth': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي جهاز التيارات الدوامية ET الواقعي الشامل',
    titleEn: 'Full Eddy Current Hardware Console Simulator',
  },
  'exp-et-impedance-phase': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي جهاز التيارات الدوامية ومستوى المعاوقة الشامل',
    titleEn: 'Full Eddy Current Impedance Plane Console',
  },
  'exp-et-probes-liftoff': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي مجسات ET وإزاحة Lift-Off الشامل',
    titleEn: 'Full Eddy Current Probes & Lift-Off Console',
  },
  'exp-et-applications-crack-tube': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي فحص المواسير والشروخ السطحية بـ ET',
    titleEn: 'Full Eddy Current Tube & Crack Inspection Console',
  },
  'exp-et-advanced-multifreq-pec-rft': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي الترددات المتعددة و PEC/RFT الشامل',
    titleEn: 'Full Multi-Frequency, PEC & RFT Eddy Current Lab',
  },
  'exp-et-standards-calibration': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي معايرة بلوكات ET والأكواد الشامل',
    titleEn: 'Full Eddy Current Reference Standard & Code Console',
  },
  'exp-et-acfm-mfl-lotis': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي ACFM و MFL و LOTIS الشامل',
    titleEn: 'Full ACFM, MFL & LOTIS Electromagnetic Console',
  },
  'exp-et-field-inspect-report': {
    practiceHash: '#academy/practice/workshops',
    workbenchMode: 'eddy_current_console',
    titleAr: 'محاكي تقارير وفرز التيارات الدوامية الميدانية',
    titleEn: 'Full Eddy Current Field Inspection & Reporting Lab',
  },
};

export function getFullSimulatorTarget(experimentId: string, topicFocus?: string): FullSimulatorTarget {
  if (experimentId === 'exp-rt-shielding-lab' && topicFocus === 'ug_iqi') {
    return {
      practiceHash: '#academy/practice/rt_techniques',
      titleAr: 'محاكي تكنيكات RT وحساب اللاحدة الهندسية (Panorama/Ellipse)',
      titleEn: 'Full RT Techniques & Geometric Unsharpness Simulator',
    };
  }
  if (experimentId === 'exp-ut-snell-beam' && topicFocus === 'calibration') {
    return {
      practiceHash: '#academy/practice/v1_v2_calibration',
      titleAr: 'معمل معايرة بلوكات IIW V1 و V2 الكامل',
      titleEn: 'Full IIW V1 & V2 Calibration Block Lab',
    };
  }
  if (experimentId === 'exp-safety-qualification-lab' && topicFocus === 'alara') {
    return {
      practiceHash: '#academy/practice/ge_exposure_time',
      titleAr: 'حاسبة وقت التعريض ومسافات الأمان الإشعاعي GE',
      titleEn: 'Full GE Radiographic Exposure & Radiation Safety Lab',
    };
  }
  return EXPERIMENT_TO_FULL_SIM[experimentId] ?? DEFAULT_FULL_TARGET;
}

const PRACTICE_TO_LESSON: Record<string, CompanionLessonReference> = {
  // Workbench LabModeId values
  eddy_current_console: {
    bookId: 'book-et',
    pageNumber: 2,
    disciplineId: 'et',
    bookTitleAr: 'التيارات الدوامية (ET) وتحليل المعاوقة',
    bookTitleEn: 'Eddy Current Testing (ET) & Impedance',
    lessonTitleAr: 'الحث الكهرومغناطيسي وعمق التغلغل ومستوى المعاوقة',
    lessonTitleEn: 'Electromagnetic Induction, Skin Depth & Impedance Plane',
    summaryAr: 'راجع معادلة عمق التغلغل القياسي δ وتأثير التردد والموصلية ومستوى المعاوقة المعقد قبل ضبط الجهاز.',
    summaryEn: 'Review standard depth of penetration δ, frequency/conductivity response, and impedance phase separation.',
  },
  paut_phased_array: {
    bookId: 'book-paut-tofd',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية المتقدمة (PAUT & TOFD)',
    bookTitleEn: 'Advanced Ultrasonics (PAUT & TOFD)',
    lessonTitleAr: 'توجيه الحزمة بقوانين التأخير والمسح القطاعي S-Scan',
    lessonTitleEn: 'Focal Laws, Beam Steering & Sectorial S-Scan',
    summaryAr: 'اربط إعدادات Focal Law و ACG/TCG ومسح S-Scan في OmniScan بالأساس الرياضي لتأخير العناصر.',
    summaryEn: 'Connect Focal Law delay rules, ACG/TCG balancing, and S-Scan geometry in OmniScan to the theory page.',
  },
  paut_controller: {
    bookId: 'book-paut-tofd',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية المتقدمة (PAUT & TOFD)',
    bookTitleEn: 'Advanced Ultrasonics (PAUT & TOFD)',
    lessonTitleAr: 'جهاز OmniScan X4 وقوانين البؤرة S-Scan',
    lessonTitleEn: 'OmniScan X4 Architecture & Phased Array Focal Laws',
    summaryAr: 'راجع فيزياء التداخل الموجي وتشكيل الحزمة القطاعية ومعايرة الويدج وفق ASME Sec V Art. 4.',
    summaryEn: 'Review phased wave interference, sectorial steering, and wedge delay calibration per ASME Sec V Art. 4.',
  },
  ut_conventional: {
    bookId: 'book-ut',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'فيزياء الموجات، قانون سنل، والمجال القريب',
    lessonTitleEn: 'Acoustic Waves, Snell’s Law & Near Field',
    summaryAr: 'استذكر معادلات قانون سنل للانكسار والممانعة الصوتية وزاوية الانكسار الحرجة قبل معايرة شاشة A-Scan.',
    summaryEn: 'Review Snell’s Law refraction, acoustic impedance Z, and critical angles alongside A-Scan testing.',
  },
  weld_ray_tracing: {
    bookId: 'book-ut',
    pageNumber: 3,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'تتبع أشعة اللحام ومسافة القفزة الكاملة (Skip Distance)',
    lessonTitleEn: 'Weld Ray Tracing, Depth & Skip Distance Geometry',
    summaryAr: 'راجع حسابات مسافة القفزة والعمق الحقيقي وطرق تحجيم العيوب -6dB قبل تتبع الصدى على وصلة اللحام.',
    summaryEn: 'Review skip-distance geometry, true defect depth equations, and -6dB sizing before scanning weld joints.',
  },
  weld_simulator: {
    bookId: 'book-ut',
    pageNumber: 3,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'تتبع أشعة اللحام وتقييم العيوب بـ UT',
    lessonTitleEn: 'Weld Ray Tracing & Ultrasonic Defect Evaluation',
    summaryAr: 'راجع قواعد حساب العمق، الساق الأول والثاني (Leg 1/2)، وتمييز انعكاسات الجذر عن الشروخ.',
    summaryEn: 'Review first/second leg sound paths, corner-trap geometry, and root-geometry discrimination.',
  },
  dac_builder: {
    bookId: 'book-ut',
    pageNumber: 2,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'منحنى DAC ومكسب الإشارة بالديسيبل (dB)',
    lessonTitleEn: 'DAC Curve Construction & Decibel Gain Ratio',
    summaryAr: 'راجع نظرية التوهين والمجال القريب وعلاقة النسبة اللوغاريتمية dB لبناء منحنى مرجعي مطابق لـ ASME.',
    summaryEn: 'Review beam attenuation, near-field boundary, and dB amplitude ratios for ASME DAC curves.',
  },
  v1_v2_calibration: {
    bookId: 'book-ut',
    pageNumber: 2,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'معايرة السرعة وصفر المجس على بلوكات V1 / V2',
    lessonTitleEn: 'Velocity & Probe Zero Calibration on V1 / V2 Blocks',
    summaryAr: 'راجع خطوات معايرة R100/R200 واستخراج نقطة الخروج والزاوية الفعلية قبل بدء المعايرة العملية.',
    summaryEn: 'Review R100/R200 zero calibration, beam index verification, and actual refracted angle determination.',
  },
  beam_cone_defects: {
    bookId: 'book-ut',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'مخروط تباعد الحزمة 3D وتشتت العيوب الـ 16',
    lessonTitleEn: '3D Beam Spread Cone & 16 Defect Scattering Profiles',
    summaryAr: 'راجع حساب زاوية التباعد النصفية والمجال البعيد وتأثير شكل العيب على اتجاه الانعكاس.',
    summaryEn: 'Review half-angle beam spread sin(γ), far-field divergence, and flaw-orientation reflectivity.',
  },
  rt_lab: {
    bookId: 'book-rt',
    pageNumber: 4,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'التحميض وقراءة الأفلام ومؤشرات الجودة IQI',
    lessonTitleEn: 'Film Processing, Optical Density & IQI Film Reading',
    summaryAr: 'راجع الكثافة الضوئية (2.0-4.0)، وحساب التعريض، وتمييز ظلال العيوب على الفيلم الإشعاعي.',
    summaryEn: 'Review optical film density limits (2.0-4.0), exposure factors, and radiographic defect interpretation.',
  },
  rt_gamma_xray_lab: {
    bookId: 'book-rt',
    pageNumber: 1,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'فيزياء الإشعاع وقانون التربيع العكسي وطبقة النصف HVL',
    lessonTitleEn: 'Radiation Physics, Inverse Square Law & HVL Shielding',
    summaryAr: 'راجع التوهين الأسي I=I₀e^(-μx) ومعدلات الجرعة الآمنة قبل تشغيل مصدر جاما أو الأشعة السينية.',
    summaryEn: 'Review exponential attenuation, HVL shielding rules, and controlled-area boundaries prior to exposure.',
  },
  rt_techniques: {
    bookId: 'book-rt',
    pageNumber: 3,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'تكنيكات التصوير (SWSI / DWSI / DWDI) واللاحدة الهندسية Ug',
    lessonTitleEn: 'Shooting Techniques (SWSI/DWSI/DWDI) & Unsharpness Ug',
    summaryAr: 'راجع معادلة Ug = (F·d)/D وشروط استخدام التصوير البانورامي والإهليلجي واللقطة المستقيمة.',
    summaryEn: 'Review geometric unsharpness Ug = (F·d)/D and geometric rules for panoramic vs elliptical shots.',
  },
  rt_techniques_sim: {
    bookId: 'book-rt',
    pageNumber: 3,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'تكنيكات التصوير (SWSI / DWSI / DWDI) واللاحدة الهندسية Ug',
    lessonTitleEn: 'Shooting Techniques & Geometric Unsharpness Ug',
    summaryAr: 'اربط زوايا التماس والتصوير البانورامي بحدود اللاحدة الهندسية المسموحة في ASME Sec V Art. 2.',
    summaryEn: 'Connect panoramic, elliptical, and double-wall exposures to ASME Sec V Art. 2 unsharpness limits.',
  },
  rt_panorama_ellipse_street: {
    bookId: 'book-rt',
    pageNumber: 3,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'تكنيكات البانوراما والإهليلج والخط المستقيم (RT)',
    lessonTitleEn: 'Panorama, Ellipse & Straight RT Geometric Techniques',
    summaryAr: 'راجع متى تتحول اللقطة إلى بانوراما داخلية ومتى يلزم إزاحة المصدر في التصوير الإهليلجي DWDI.',
    summaryEn: 'Review internal panoramic placement vs DWDI elliptical offset rules and Ug distortion control.',
  },
  ar_rt_all_codes: {
    bookId: 'book-rt',
    pageNumber: 2,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'أكواد التصوير الإشعاعي والوقاية من الإشعاع (ALARA)',
    lessonTitleEn: 'Radiographic Codes, Shielding & ALARA Principles',
    summaryAr: 'قارن متطلبات الكثافة الضوئية و IQI ومسافات الأمان بين ASME و AWS و ISO في مرجع الـ RT.',
    summaryEn: 'Compare film density, IQI sensitivity, and ALARA barriers across ASME, AWS, and ISO standards.',
  },
  ar_rt_codes: {
    bookId: 'book-rt',
    pageNumber: 2,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'أكواد التصوير الإشعاعي والوقاية (ALARA)',
    lessonTitleEn: 'Radiographic Codes & Radiation Safety',
    summaryAr: 'استعرض المبادئ التنظيمية وحسابات الحجب الإشعاعي ومسافات السيطرة في الكتاب الدراسي.',
    summaryEn: 'Review regulatory dose limits, shielding calculations, and barrier geometry in the RT textbook.',
  },
  ge_exposure_time: {
    bookId: 'book-rt',
    pageNumber: 1,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'حساب زمن التعريض الإشعاعي وقانون التربيع العكسي',
    lessonTitleEn: 'Radiographic Exposure Time & Inverse Square Law',
    summaryAr: 'راجع تأثير نشاط المصدر (Ci) والسمك المكافئ ومعامل الفيلم على زمن التعريض وتشتت الإلكترونات.',
    summaryEn: 'Review activity (Ci), half-value thickness, film factor, and SFD scaling before shooting.',
  },
  ge_exposure_calc: {
    bookId: 'book-rt',
    pageNumber: 1,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'حساب زمن التعريض وقانون التربيع العكسي',
    lessonTitleEn: 'Exposure Time & Inverse Square Physics',
    summaryAr: 'اربط منحنى التوهين الأسي وحاسبة Agfa/GE بمبدأ الجرعة اللازمة لكثافة فيلم D=2.5.',
    summaryEn: 'Relate exponential attenuation and Agfa exposure factors to achieving target film density D=2.5.',
  },
  vt_mt_pt_pwht_ar4d: {
    bookId: 'book-pt',
    pageNumber: 2,
    disciplineId: 'pt',
    bookTitleAr: 'موسوعة الفحوصات السطحية (VT · PT · MT)',
    bookTitleEn: 'Surface Methods Textbooks (VT · PT · MT)',
    lessonTitleAr: 'الخاصية الشعرية في PT، الفيض المغناطيسي MT، والبصريات VT',
    lessonTitleEn: 'PT Capillary Action, MT Flux Leakage & VT Illumination',
    summaryAr: 'راجع شروط الإضاءة (1000 لوكس)، زوايا البلل الشعرية، واتجاه خطوط الفيض العمودي قبل التطبيق 4D.',
    summaryEn: 'Review 1000 lux visual requirements, capillary wetting angles, and perpendicular magnetic flux rules.',
  },
  missing_ndt_tests: {
    bookId: 'book-ae-lt',
    pageNumber: 1,
    disciplineId: 'api',
    bookTitleAr: 'التفتيش التكميلي وسلامة الأصول (AE · LT · MFL · Coating)',
    bookTitleEn: 'Supplementary NDT & Asset Integrity Textbooks',
    lessonTitleAr: 'الانبعاث الصوتي والتسريب والطلاء والحيود المتقدم',
    lessonTitleEn: 'Acoustic Emission, Leak Testing, Coatings & TOFD',
    summaryAr: 'استكشف الفيزياء النظرية خلف فحوصات الضغط AE والتسريب والطلاء ومعدل التآكل قبل تشغيل المحاكيات.',
    summaryEn: 'Study the governing physics behind AE, bubble/helium LT, coating holiday voltage, and MFL.',
  },
  defects: {
    bookId: 'book-welding-codes',
    pageNumber: 2,
    disciplineId: 'welding',
    bookTitleAr: 'تكنولوجيا اللحام والأكواد (Welding & Codes)',
    bookTitleEn: 'Welding Technology & Inspection Codes',
    lessonTitleAr: 'مورفولوجيا عيوب اللحام وقواعد القبول والرفض بالكود',
    lessonTitleEn: 'Weld Discontinuity Morphology & Code Acceptance Limits',
    summaryAr: 'راجع أسباب تشكل الشروخ ونقص الانصهار والمسامية وشوائب الخبث في مبحث عيوب اللحام.',
    summaryEn: 'Review root metallurgical causes of cracks, lack of fusion, porosity, and slag inclusions.',
  },
  pwht_curve: {
    bookId: 'book-materials',
    pageNumber: 6,
    disciplineId: 'materials',
    bookTitleAr: 'علم المواد والمعادن (Materials & Metallurgy)',
    bookTitleEn: 'Materials Science & Metallurgy',
    lessonTitleAr: 'المعالجة الحرارية بعد اللحام (PWHT) وتخفيف الإجهادات',
    lessonTitleEn: 'Post-Weld Heat Treatment (PWHT) & Stress Relief',
    summaryAr: 'راجع تحولات الأطوار الحرجة في الفولاذ ومنطقة HAZ وحدود التسخين والتبريد في ASME B31.3.',
    summaryEn: 'Review steel phase transformations, HAZ hardening, and ASME B31.3 heating/cooling limits.',
  },
  ar_camera_overlay: {
    bookId: 'book-vt',
    pageNumber: 1,
    disciplineId: 'vt',
    bookTitleAr: 'الفحص البصري المتقدم والقياسات (VT)',
    bookTitleEn: 'Visual Testing & Dimensional Metrology (VT)',
    lessonTitleAr: 'هندسة البصريات ومسافة الفحص وزوايا الرؤية المباشرة',
    lessonTitleEn: 'Visual Optics, Direct Viewing Distance & Angle Standards',
    summaryAr: 'راجع شروط ASME Sec V Art. 9 (مسافة لا تزيد عن 600 مم وزاوية لا تقل عن 30°) مع طبقة الكاميرا.',
    summaryEn: 'Review ASME Sec V Art. 9 direct visual rules (<= 600 mm, >= 30 deg angle) before using live camera AR.',
  },
  ar_camera_ndt: {
    bookId: 'book-vt',
    pageNumber: 1,
    disciplineId: 'vt',
    bookTitleAr: 'الفحص البصري المتقدم والقياسات (VT)',
    bookTitleEn: 'Visual Testing & Dimensional Metrology (VT)',
    lessonTitleAr: 'هندسة البصريات ومسافة الفحص وزوايا الرؤية',
    lessonTitleEn: 'Visual Optics & Direct Viewing Limits',
    summaryAr: 'اربط القياسات الميدانية المباشرة بالكاميرا بشروط الإضاءة والبعد البؤري المعتمدة في VT.',
    summaryEn: 'Pair live camera overlays with code-compliant illumination and viewing distance limits.',
  },
  ar_4d_all_branches: {
    bookId: 'book-intro',
    pageNumber: 1,
    disciplineId: 'intro',
    bookTitleAr: 'مدخل الفحوصات غير الإتلافية (NDT Foundations)',
    bookTitleEn: 'Foundations of Non-Destructive Testing',
    lessonTitleAr: 'اختيار طريقة الفحص المناسبة وخريطة الفروع الكاملة',
    lessonTitleEn: 'Selecting the Optimal NDT Method Across All Branches',
    summaryAr: 'راجع مصفوفة اختيار طريقة الفحص حسب نوع المادة والعيوب المستهدفة قبل التجول في مشهد 4D.',
    summaryEn: 'Review method-selection capability matrices by material and discontinuity before exploring the 4D scene.',
  },
  digital_3d_lab: {
    bookId: 'book-ut',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'المفاهيم ثلاثية الأبعاد للمجال الصوتي والأشعة',
    lessonTitleEn: '3D Acoustic Wavefields & Radiation Geometry',
    summaryAr: 'راجع المفاهيم الفيزيائية الأساسية للانكسار والتوهين قبل تشغيل النماذج ثلاثية الأبعاد.',
    summaryEn: 'Review core wave-refraction and attenuation equations before manipulating the 3D laboratory.',
  },
  virtual_3d_lab: {
    bookId: 'book-ut',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'المختبر ثلاثي الأبعاد للتحكم بالمتغيرات الفيزيائية',
    lessonTitleEn: '3D Digital Lab & Acoustic Physics Parameters',
    summaryAr: 'تحكم بالمتغيرات الفيزيائية وراجع معادلات التردد والطول الموجي في كتاب UT.',
    summaryEn: 'Correlate frequency, wavelength, and acoustic impedance changes in the UT textbook.',
  },
  rt_advanced_suite: {
    bookId: 'book-rt',
    pageNumber: 3,
    disciplineId: 'rt',
    bookTitleAr: 'التصوير الإشعاعي الصناعي (RT)',
    bookTitleEn: 'Industrial Radiographic Testing (RT)',
    lessonTitleAr: 'حزمة محاكيات التصوير الإشعاعي المتقدمة',
    lessonTitleEn: 'Advanced Radiographic Techniques & Film Interpretation',
    summaryAr: 'راجع دروس التوهين واللاحدة الهندسية Ug واختيار أفلام وكثافة التعريض.',
    summaryEn: 'Review attenuation, Ug geometry, and film characteristic curves in the RT textbook.',
  },
  ut_advanced_suite: {
    bookId: 'book-paut-tofd',
    pageNumber: 2,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية المتقدمة (PAUT & TOFD)',
    bookTitleEn: 'Advanced Ultrasonics (PAUT & TOFD)',
    lessonTitleAr: 'حيود TOFD والمسح المتقدم للأنابيب واللحام',
    lessonTitleEn: 'TOFD Lateral Wave Diffraction & Sizing',
    summaryAr: 'راجع الفرق بين الموجة الجانبية وإشارات قمم العيوب وانعكاس الجدار الخلفي قبل قياس العمق.',
    summaryEn: 'Review lateral wave, tip-diffracted echoes, and backwall timing equations before sizing.',
  },
  ndt_workbench: {
    bookId: 'book-ut',
    pageNumber: 1,
    disciplineId: 'ut',
    bookTitleAr: 'الموجات فوق الصوتية (UT)',
    bookTitleEn: 'Ultrasonic Testing (UT)',
    lessonTitleAr: 'ورشة أجهزة الفحص المتكاملة والأساس النظري',
    lessonTitleEn: 'Integrated Hardware Workbench & Governing Theory',
    summaryAr: 'راجع المبادئ النظرية والمعادلات لكل جهاز قبل إجراء المعايرة والقياس داخل الورشة.',
    summaryEn: 'Open the matching textbook chapter to cross-check formulas while running hardware calibrations.',
  },
};

export function getCompanionLessonForPractice(practiceKey?: string): CompanionLessonReference {
  if (!practiceKey) return PRACTICE_TO_LESSON.ndt_workbench;
  return PRACTICE_TO_LESSON[practiceKey] ?? PRACTICE_TO_LESSON.ndt_workbench;
}
