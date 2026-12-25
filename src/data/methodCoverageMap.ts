/**
 * خريطة تعميق تغطية طرق الفحص — Method Coverage Map (المرحلة 3).
 *
 * تنظيم مرجعي واحد للطرق الخمس عشرة المذكورة في مصفوفة التغطية
 * (ست تقليدية + تسع متقدمة ومستقلة): لكل طريقة نطاقها المشروط، ومسار
 * دراستها القائم فعلاً في الموقع بمرجع واحد (canonical)، وما يغطيه هذا
 * المسار، وفجواته المعلنة كما في المصفوفة، ومصادره الحاكمة، وحدوده.
 *
 * قواعد هذا الملف (ملتزمة بتوجيهات التطوير):
 * - لا صفحات ولا محاكيات ولا محتوى رقمي جديد: الخريطة تعيد هيكلة الموجود
 *   وتربطه؛ الموارد المخططة تبقى مخططة ومعلنة.
 * - لا حدود قبول رقمية ولا توسع عددي؛ قرارات القبول تُقرأ من الكود وإصداره.
 * - صفحات القبول المحجوزة في سجل المراجعة الفنية تُربط بوسم حظرها الصريح.
 * - الطرق التي لا مورد لها إطلاقاً (ACFM، مجسات الانفعال) تُعلن ذلك بصدق
 *   مع إرشاد مصادرها — ولا يُقدَّم الإرشاد كتدريب قائم.
 */

import { ACADEMY_COVERAGE_MATRIX } from './academyCoverageMatrix';
import { ACADEMIC_REVIEW_REGISTER, reviewEntryFor } from './academicReviewRegister';
import { NDT_TEXTBOOK_MANIFEST } from './ndeTextbookManifest';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from './ndeEd';
import { KNOWLEDGE_LESSONS } from './academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from './lessonSimulatorMap';
import { PRACTICAL_TASKS } from './practicalAssessment';

export const METHOD_COVERAGE_MAP_ID = 'method-coverage-map';

export type MethodPathLinkKind = 'book' | 'nde-ed' | 'knowledge' | 'simulator' | 'quiz' | 'practical';

export interface MethodPathLink {
  kind: MethodPathLinkKind;
  id: string;
  /** للكتب: رقم الصفحة المستهدفة (وجودها يُتحقق منه في الاختبارات). */
  pageNumber?: number;
  /** المرجع العلمي الواحد للطريقة في هذه الخريطة. */
  canonical?: boolean;
  /** معرّف بوابة المراجعة عندما يكون الهدف صفحة محجوزة النشر الفني. */
  gatedRegisterId?: string;
  labelAr: string;
  labelEn: string;
}

export interface MethodCoverageEntry {
  /** مطابق لمعرّف صف المصفوفة (mtd-* أو adv-*). */
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  group: 'conventional' | 'advanced';
  scopeAr: string;
  scopeEn: string;
  /** مسار الدراسة القائم — فارغ فقط عندما لا يوجد أي مورد قائم للطريقة. */
  studyPath: MethodPathLink[];
  coveredAr: string[];
  coveredEn: string[];
  gapsAr: string[];
  gapsEn: string[];
  sources: { ref: string; roleAr: string }[];
  /** يعكس حالة صف المصفوفة: partial أو missing فقط — بلا ادعاء تغطية كاملة. */
  status: 'partial' | 'missing';
  /** بوابات المراجعة الفنية المرتبطة بالطريقة (إن وجدت). */
  gateIds: string[];
  limitsAr: string;
  limitsEn: string;
  /** مطلوب عندما تكون الحالة missing: ماذا يفعل الدارسة الآن. */
  guidanceAr?: string;
  guidanceEn?: string;
}

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export const METHOD_COVERAGE_MAP_LIMITS = {
  ar: 'هذه الخريطة تنظيم تعليمي لموارد قائمة ولا تضيف محتوى جديداً ولا حدود قبول؛ قرارات القبول تُقرأ من الكود وإصداره ومواصفة المشروع، وصفحات القبول المحجوزة في سجل المراجعة الفنية تُعرض موسومة بحظرها ولا تُعتمد لقرار.',
  en: 'This map is an educational organisation of existing resources; it adds no new content and no acceptance limits. Acceptance decisions are read from the governing code, its edition and the project specification, and acceptance pages blocked in the technical review register are shown with their block, never relied upon for a decision.',
};

export const METHOD_COVERAGE_MAP: MethodCoverageEntry[] = [
  /* ------------------------- الطرق التقليدية الست ------------------------- */
  {
    id: 'mtd-vt',
    code: 'VT',
    nameAr: 'الفحص البصري',
    nameEn: 'Visual Testing',
    group: 'conventional',
    scopeAr: 'فحص بصري مباشر أو عن بُعد للأسطح والوصلات؛ يصف الحالة الظاهرة ويوثقها ولا يثبت خلو الحجم الداخلي.',
    scopeEn: 'Direct or remote visual examination of surfaces and welds; it describes and records visible condition and never proves the interior sound.',
    studyPath: [
      { kind: 'nde-ed', id: 'vt-perception', canonical: true, labelAr: 'درس NDE-Ed — الإبصار: الحدّة والتباين والتكيف', labelEn: 'NDE-Ed lesson — vision: acuity, contrast and adaptation' },
      { kind: 'book', id: 'book-vt', pageNumber: 1, labelAr: 'كتاب VT ص1 — متطلبات الإضاءة واختبارات الرؤية', labelEn: 'VT book p1 — lighting requirements and vision tests' },
      { kind: 'book', id: 'book-vt', pageNumber: 3, labelAr: 'كتاب VT ص3 — محددات ومقاييس اللحام', labelEn: 'VT book p3 — weld gauges and measurement' },
      { kind: 'book', id: 'book-vt', pageNumber: 4, labelAr: 'كتاب VT ص4 — البوروسكوب والفيديوسكوب والكاميرات الزاحفة (أساس RVI القائم)', labelEn: 'VT book p4 — borescopes, videoscopes and crawlers (existing RVI basis)' },
      { kind: 'book', id: 'book-vt', pageNumber: 7, labelAr: 'كتاب VT ص7 — توثيق تقارير الفحص البصري', labelEn: 'VT book p7 — visual inspection reporting' },
      { kind: 'book', id: 'book-vt', pageNumber: 6, gatedRegisterId: 'rev-vt-crack-rejection', labelAr: 'كتاب VT ص6 — حدود القبول البصري (صفحة محجوزة للمراجعة الفنية)', labelEn: 'VT book p6 — visual acceptance limits (page blocked pending technical review)' },
      { kind: 'nde-ed', id: 'vt-lighting-surface', labelAr: 'درس NDE-Ed — الإضاءة وحالة السطح', labelEn: 'NDE-Ed lesson — lighting and surface condition' },
      { kind: 'nde-ed', id: 'vt-weld-geometry', labelAr: 'درس NDE-Ed — هندسة الوصلة', labelEn: 'NDE-Ed lesson — weld geometry' },
      { kind: 'nde-ed', id: 'vt-records', labelAr: 'درس NDE-Ed — التوثيق والسجلات', labelEn: 'NDE-Ed lesson — records' },
      { kind: 'simulator', id: 'exp-vt-optics-lab', labelAr: 'معمل البصريات والإضاءة', labelEn: 'Optics & lighting lab' },
      { kind: 'simulator', id: 'exp-vt-weld-geometry', labelAr: 'معمل هندسة وصلة اللحام', labelEn: 'Weld-geometry lab' },
      { kind: 'quiz', id: 'knowledge:vt', labelAr: 'اختبار المعرفة — VT', labelEn: 'Knowledge quiz — VT' },
      { kind: 'practical', id: 'pa-vt-geometry', labelAr: 'مهمة عملية — قياس هندسة وصلة', labelEn: 'Practical task — weld geometry measurement' },
    ],
    coveredAr: [
      'الإضاءة واختبارات الرؤية ومقاييس اللحام.',
      'أساس الفحص قبل اللحام وأثناءه وبعده، والتوثيق.',
      'أساس RVI: البوروسكوب والفيديوسكوب والكاميرات الزاحفة (ص4).',
    ],
    coveredEn: [
      'Lighting, vision tests and weld gauges.',
      'Before/during/after weld inspection basics and reporting.',
      'RVI basis: borescopes, videoscopes and crawlers (p4).',
    ],
    gapsAr: [
      'بروتوكولات تصوير العيوب المنظمة غير موجودة كوحدة.',
      'ترميز ظروف الرؤية في قرارات القبول غير معروض كمسار.',
      'تعميم RVI وأنظمة الكاميرات يحتاج وحدة متقدمة (مخططة).',
      'أثر بوابة rev-vt-crack-rejection: الرفض مشروط بالكود والإصدار والوصلة.',
    ],
    gapsEn: [
      'Structured defect-photography protocols do not exist as a unit.',
      'Encoding vision conditions into acceptance decisions is not covered.',
      'RVI and camera systems need an advanced unit (planned).',
      'Gate rev-vt-crack-rejection: rejection is conditional on code, edition and joint.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 9', roleAr: 'إجراءات VT المباشرة والعن بُعد' },
      { ref: 'ISO 17637', roleAr: 'الفحص البصري لوصلات اللحام' },
      { ref: 'AWS B1.11', roleAr: 'الفحص البصري للحامات' },
      { ref: 'ISO 5817', roleAr: 'مستويات القبول البصري للعيوب' },
    ],
    status: 'partial',
    gateIds: ['rev-vt-crack-rejection'],
    limitsAr: 'القبول البصري يُقرأ من جدول الكود وإصداره ونوع الوصلة والخدمة — صفحة حدود القبول محجوزة للمراجعة الفنية وتُعرض موسومة.',
    limitsEn: 'Visual acceptance is read from the governing code table, edition, joint type and service — the acceptance page is publication-blocked and shown as such.',
  },
  {
    id: 'mtd-pt',
    code: 'PT',
    nameAr: 'الفحص بالسائل النافذ',
    nameEn: 'Liquid Penetrant Testing',
    group: 'conventional',
    scopeAr: 'كشف العيوب السطحية المفتوحة في المواد غير المسامية عبر الخاصية الشعرية؛ لا يكشف العيوب المغلقة أو تحت السطحية.',
    scopeEn: 'Detects surface-breaking flaws in non-porous materials via capillarity; it does not reveal closed or subsurface flaws.',
    studyPath: [
      { kind: 'nde-ed', id: 'pt-principles', canonical: true, labelAr: 'درس NDE-Ed — مبادئ السائل النافذ', labelEn: 'NDE-Ed lesson — penetrant principles' },
      { kind: 'book', id: 'book-pt', pageNumber: 1, labelAr: 'كتاب PT ص1 — التوتر السطحي وزاوية التلامس', labelEn: 'PT book p1 — surface tension and contact angle' },
      { kind: 'book', id: 'book-pt', pageNumber: 3, labelAr: 'كتاب PT ص3 — عائلات السوائل وطرق الإزالة والمطوّر', labelEn: 'PT book p3 — penetrant families, removal and developer' },
      { kind: 'book', id: 'book-pt', pageNumber: 4, labelAr: 'كتاب PT ص4 — دورة الفحص الكاملة', labelEn: 'PT book p4 — the full inspection cycle' },
      { kind: 'book', id: 'book-pt', pageNumber: 5, labelAr: 'كتاب PT ص5 — الضوء الأبيض وUV-A', labelEn: 'PT book p5 — white light and UV-A' },
      { kind: 'book', id: 'book-pt', pageNumber: 6, labelAr: 'كتاب PT ص6 — الدلالات الحقيقية والزائفة وغير ذات الصلة', labelEn: 'PT book p6 — true, false and irrelevant indications' },
      { kind: 'book', id: 'book-pt', pageNumber: 7, gatedRegisterId: 'rev-pt-acceptance', labelAr: 'كتاب PT ص7 — قبول الدلالات (صفحة محجوزة للمراجعة الفنية)', labelEn: 'PT book p7 — indication acceptance (page blocked pending technical review)' },
      { kind: 'nde-ed', id: 'pt-materials', labelAr: 'درس NDE-Ed — المواد النافذة', labelEn: 'NDE-Ed lesson — penetrant materials' },
      { kind: 'nde-ed', id: 'pt-control', labelAr: 'درس NDE-Ed — التحكم بالعملية', labelEn: 'NDE-Ed lesson — process control' },
      { kind: 'nde-ed', id: 'pt-interpretation', labelAr: 'درس NDE-Ed — تفسير الدلالات', labelEn: 'NDE-Ed lesson — interpretation' },
      { kind: 'simulator', id: 'exp-pt-capillary-lab', labelAr: 'معمل الخاصية الشعرية', labelEn: 'Capillarity lab' },
      { kind: 'quiz', id: 'knowledge:pt', labelAr: 'اختبار المعرفة — PT', labelEn: 'Knowledge quiz — PT' },
      { kind: 'practical', id: 'pa-pt-cycle', labelAr: 'مهمة عملية — دورة سائل نافذ', labelEn: 'Practical task — penetrant cycle' },
      { kind: 'practical', id: 'pa-pt-indication-evaluation', labelAr: 'مهمة عملية — تقييم دلالات', labelEn: 'Practical task — indication evaluation' },
    ],
    coveredAr: [
      'دورة الفحص كاملة من التنظيف حتى التقييم.',
      'عائلات المواد وطرق الإزالة والإضاءة.',
      'تمييز الدلالات الحقيقية والزائفة وغير ذات الصلة.',
    ],
    coveredEn: [
      'The full inspection cycle from cleaning to evaluation.',
      'Material families, removal methods and lighting.',
      'Distinguishing true, false and irrelevant indications.',
    ],
    gapsAr: [
      'جدولات أداء المواد لكل عائلة غير موجودة.',
      'اختبارات التحقق من أداء النظام والحساسية المرجعية غير مغطاة (المعمل مخطط).',
      'إجراءات الحرارة المنخفضة والمرتفعة غير معروضة.',
      'قواعد التقييم المكتوبة لكل كود تُقرأ من مرجعها — صفحة القبول محجوزة.',
    ],
    gapsEn: [
      'Per-family material performance tables do not exist.',
      'System performance verification and reference sensitivity are uncovered (lab planned).',
      'Low- and high-temperature procedures are not presented.',
      'Written per-code evaluation rules are read from their reference — the acceptance page is blocked.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 6', roleAr: 'إجراءات PT والمواد والأزمنة' },
      { ref: 'ISO 3452-1/-2', roleAr: 'المبادئ وتصنيف الأنظمة' },
      { ref: 'ASTM E165', roleAr: 'الممارسة القياسية للسوائل النافذة' },
      { ref: 'AMS 2644', roleAr: 'تصنيف عائلات المواد النافذة' },
      { ref: 'ISO 23277', roleAr: 'قبول دلالات PT' },
    ],
    status: 'partial',
    gateIds: ['rev-pt-acceptance'],
    limitsAr: 'القبول يُفصل لكل كود وإصدار مع تعريف الدلالة ذات الصلة ونوع الفحص — صفحة القبول محجوزة للمراجعة الفنية.',
    limitsEn: 'Acceptance is separated per code and edition with the relevant-indication definition and examination type — the acceptance page is publication-blocked.',
  },
  {
    id: 'mtd-mt',
    code: 'MT',
    nameAr: 'الفحص بالجسيمات المغناطيسية',
    nameEn: 'Magnetic Particle Testing',
    group: 'conventional',
    scopeAr: 'كشف العيوب السطحية وتحت السطحية القريبة في المواد الحديدية عبر تسرب التدفق المغناطيسي؛ لا يصلح للمواد غير الحديدية.',
    scopeEn: 'Detects surface and near-surface flaws in ferromagnetic materials via magnetic flux leakage; unsuitable for non-ferromagnetic materials.',
    studyPath: [
      { kind: 'nde-ed', id: 'mt-principles', canonical: true, labelAr: 'درس NDE-Ed — مبادئ الجسيمات المغناطيسية', labelEn: 'NDE-Ed lesson — MT principles' },
      { kind: 'book', id: 'book-mt', pageNumber: 1, labelAr: 'كتاب MT ص1 — النطاقات المغناطيسية وتسرب الفيض', labelEn: 'MT book p1 — magnetic fields and flux leakage' },
      { kind: 'book', id: 'book-mt', pageNumber: 3, labelAr: 'كتاب MT ص3 — التيار المتردد والمستمر ومواصفات الحاضنة', labelEn: 'MT book p3 — AC/DC currents and yoke specifications' },
      { kind: 'book', id: 'book-mt', pageNumber: 4, labelAr: 'كتاب MT ص4 — الجسيمات الجافة والمعلقة والفلورية', labelEn: 'MT book p4 — dry, wet and fluorescent particles' },
      { kind: 'book', id: 'book-mt', pageNumber: 5, labelAr: 'كتاب MT ص5 — إزالة المغنطة المتبقية وقياسها', labelEn: 'MT book p5 — demagnetisation and residual-field measurement' },
      { kind: 'book', id: 'book-mt', pageNumber: 6, gatedRegisterId: 'rev-mt-acceptance', labelAr: 'كتاب MT ص6 — حدود الرفض (صفحة محجوزة للمراجعة الفنية)', labelEn: 'MT book p6 — rejection limits (page blocked pending technical review)' },
      { kind: 'nde-ed', id: 'mt-magnetization', labelAr: 'درس NDE-Ed — المغنطة واتجاهاتها', labelEn: 'NDE-Ed lesson — magnetisation' },
      { kind: 'nde-ed', id: 'mt-media', labelAr: 'درس NDE-Ed — وسائط الفحص', labelEn: 'NDE-Ed lesson — media' },
      { kind: 'nde-ed', id: 'mt-equipment', labelAr: 'درس NDE-Ed — معدات الفحص', labelEn: 'NDE-Ed lesson — equipment' },
      { kind: 'nde-ed', id: 'mt-interpretation', labelAr: 'درس NDE-Ed — التفسير', labelEn: 'NDE-Ed lesson — interpretation' },
      { kind: 'simulator', id: 'exp-mt-flux-leakage', labelAr: 'معمل تسرب التدفق المغناطيسي', labelEn: 'Magnetic flux-leakage lab' },
      { kind: 'quiz', id: 'knowledge:mt', labelAr: 'اختبار المعرفة — MT', labelEn: 'Knowledge quiz — MT' },
      { kind: 'practical', id: 'pa-mt-current', labelAr: 'مهمة عملية — تمغنط وحساب تيار', labelEn: 'Practical task — magnetisation and current calculation' },
    ],
    coveredAr: [
      'المغنطة والتيار واتجاهات المجال.',
      'الجسيمات ووسائط الفحص، وإزالة المغنطة وقياس المجال المتبقي.',
      'تفسير الدلالات ضمن أساس الطريقة.',
    ],
    coveredEn: [
      'Magnetisation, current and field directions.',
      'Particles and media, demagnetisation and residual-field measurement.',
      'Indication interpretation within the method basics.',
    ],
    gapsAr: [
      'تصميم اتجاهين متكاملين كمهارة مدربة غير موجود (المعمل مخطط).',
      'جداول اختيار التيار والقطبية لكل هندسة غير موجودة كمرجع.',
      'مؤشرات المجال QQI وقياس شدة المجال كوحدات عملية غير مغطاة.',
      'تركيز المعلق وقياسه والتحقق الدوري غير معروض كوحدة.',
    ],
    gapsEn: [
      'Two-direction magnetisation design as a drilled skill is absent (lab planned).',
      'Current/polarity selection tables per geometry do not exist as a reference.',
      'QQI field indicators and field-strength measurement as practical units are uncovered.',
      'Slurry concentration control and verification are not presented as a unit.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 7', roleAr: 'إجراءات MT والتحقق من الحساسية' },
      { ref: 'ASTM E709', roleAr: 'الدليل الشامل لممارسات MT' },
      { ref: 'ISO 9934-1/-2/-3', roleAr: 'المبادئ والمواد والتفسير' },
      { ref: 'ISO 23278', roleAr: 'قبول دلالات MT' },
    ],
    status: 'partial',
    gateIds: ['rev-mt-acceptance'],
    limitsAr: 'الرفض يُربط بجدول القبول وبند الفئة في الإصدار المعتمد مع نوع الفحص — صفحة الرفض محجوزة للمراجعة الفنية.',
    limitsEn: 'Rejection ties to the acceptance table and class clause of the adopted edition with the examination type — the rejection page is publication-blocked.',
  },
  {
    id: 'mtd-ut',
    code: 'UT',
    nameAr: 'الفحص بالموجات فوق الصوتية',
    nameEn: 'Ultrasonic Testing',
    group: 'conventional',
    scopeAr: 'فحص حجمي داخلي بالنبضات الصوتية: كشف العيوب وقياس السماكة وتحديد الموضع — النتائج مشروطة بالمعايرة والاقتران والمادة.',
    scopeEn: 'Internal volumetric examination with sound pulses: flaw detection, thickness gauging and locating — results are conditional on calibration, coupling and material.',
    studyPath: [
      { kind: 'nde-ed', id: 'ut-principles', canonical: true, labelAr: 'درس NDE-Ed — مبادئ الموجات فوق الصوتية', labelEn: 'NDE-Ed lesson — UT principles' },
      { kind: 'book', id: 'book-ut', pageNumber: 1, labelAr: 'كتاب UT ص1 — انتشار الموجات وسرعة الصوت', labelEn: 'UT book p1 — wave propagation and sound velocity' },
      { kind: 'book', id: 'book-ut', pageNumber: 3, labelAr: 'كتاب UT ص3 — قانون سنيل والزوايا الحرجة', labelEn: 'UT book p3 — Snell’s law and critical angles' },
      { kind: 'book', id: 'book-ut', pageNumber: 5, labelAr: 'كتاب UT ص5 — الحقل القريب والتباعد', labelEn: 'UT book p5 — near field and divergence' },
      { kind: 'book', id: 'book-ut', pageNumber: 6, labelAr: 'كتاب UT ص6 — منحنى DAC وتقنية DGS/AVG', labelEn: 'UT book p6 — DAC curve and DGS/AVG' },
      { kind: 'book', id: 'book-ut', pageNumber: 7, labelAr: 'كتاب UT ص7 — المسح العرضي والمتقاطع وتحديد أبعاد العيوب', labelEn: 'UT book p7 — scanning and flaw sizing' },
      { kind: 'book', id: 'book-ut', pageNumber: 8, gatedRegisterId: 'rev-ut-acceptance', labelAr: 'كتاب UT ص8 — حدود الرفض (صفحة محجوزة للمراجعة الفنية)', labelEn: 'UT book p8 — rejection limits (page blocked pending technical review)' },
      { kind: 'nde-ed', id: 'ut-beam', labelAr: 'درس NDE-Ed — الحزمة والمنطقة القريبة', labelEn: 'NDE-Ed lesson — beam and near field' },
      { kind: 'nde-ed', id: 'ut-calibration', labelAr: 'درس NDE-Ed — المعايرة ومنحنى DAC', labelEn: 'NDE-Ed lesson — calibration and DAC' },
      { kind: 'nde-ed', id: 'ut-welds', labelAr: 'درس NDE-Ed — فحص اللحامات', labelEn: 'NDE-Ed lesson — weld examination' },
      { kind: 'nde-ed', id: 'ut-angle-beam-location', labelAr: 'درس NDE-Ed — تحديد الموضع بالحزمة المائلة', labelEn: 'NDE-Ed lesson — angle-beam location' },
      { kind: 'simulator', id: 'exp-ut-snell-beam', labelAr: 'معمل سنيل ومسار الحزمة', labelEn: 'Snell & beam-path lab' },
      { kind: 'simulator', id: 'exp-acoustic-impedance', labelAr: 'معمل المقاومة الصوتية', labelEn: 'Acoustic-impedance lab' },
      { kind: 'quiz', id: 'knowledge:ut', labelAr: 'اختبار المعرفة — UT', labelEn: 'Knowledge quiz — UT' },
      { kind: 'practical', id: 'pa-ut-calibration', labelAr: 'مهمة عملية — معايرة UT', labelEn: 'Practical task — UT calibration' },
      { kind: 'practical', id: 'pa-ut-weld-scan', labelAr: 'مهمة عملية — مسح لحام', labelEn: 'Practical task — weld scan' },
    ],
    coveredAr: [
      'الفيزياء والسنيل ومعايرة DAC/DGS.',
      'المسح بالحزمة المائلة وتحديد الموضع، وفحص اللحامات.',
      'معايرة الأجهزة عملياً في مهمتين.',
    ],
    coveredEn: [
      'Physics, Snell and DAC/DGS calibration.',
      'Angle-beam scanning, locating and weld examination.',
      'Hands-on calibration in two practical tasks.',
    ],
    gapsAr: [
      'فحص السماكات كمسار منفصل غير موجود (المعمل مخطط).',
      'مناطق الحقل القريب والميت كسيناريوهات مدربة غير مغطاة.',
      'التوهين والتشتت كمعاملات قرار غير معروضين كوحدة.',
      'تقدير أخطاء قياس حجم العيب وقواعد تفسير إضافية ناقصة.',
    ],
    gapsEn: [
      'Thickness gauging as a separate track is absent (lab planned).',
      'Near-field and dead-zone drilled scenarios are uncovered.',
      'Attenuation and scattering as decision parameters are not unit-covered.',
      'Sizing uncertainty estimation and additional interpretation rules are missing.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 4', roleAr: 'إجراءات UT ومعايرة الكتل' },
      { ref: 'ISO 17640 / ISO 11666', roleAr: 'درجات الفحص ومستويات القبول' },
      { ref: 'ASME Sec VIII Div 1 UW-51', roleAr: 'قبول لحامات الأوعية' },
      { ref: 'AWS D1.1 Clause 6 / API 1104', roleAr: 'حدود الرفض حسب النظام' },
    ],
    status: 'partial',
    gateIds: ['rev-ut-acceptance'],
    limitsAr: 'حدود الرفض تُفصل لكل كود مع السماكة ودرجة الفحص والإصدار — صفحة الرفض محجوزة للمراجعة الفنية.',
    limitsEn: 'Rejection limits are separated per code with thickness, examination grade and edition — the rejection page is publication-blocked.',
  },
  {
    id: 'mtd-rt',
    code: 'RT',
    nameAr: 'التصوير الإشعاعي',
    nameEn: 'Radiographic Testing',
    group: 'conventional',
    scopeAr: 'فحص حجمي بالتصوير الإشعاعي: الفيلمي والرقمي، مع متطلبات وقاية إشعاعية ملزمة — جودة الصورة شرط أي تفسير.',
    scopeEn: 'Volumetric radiographic examination, film and digital, under binding radiation-protection requirements — image quality precondition for any interpretation.',
    studyPath: [
      { kind: 'nde-ed', id: 'rt-physics', canonical: true, labelAr: 'درس NDE-Ed — فيزياء التصوير الإشعاعي', labelEn: 'NDE-Ed lesson — RT physics' },
      { kind: 'book', id: 'book-rt', pageNumber: 1, labelAr: 'كتاب RT ص1 — الأشعة واضمحلال النظائر', labelEn: 'RT book p1 — rays and isotope decay' },
      { kind: 'book', id: 'book-rt', pageNumber: 3, labelAr: 'كتاب RT ص3 — اللاتماثل الهندسي ومؤشرات جودة الصورة IQI', labelEn: 'RT book p3 — geometric unsharpness and IQI' },
      { kind: 'book', id: 'book-rt', pageNumber: 4, labelAr: 'كتاب RT ص4 — الكثافة الضوئية والمعالجة', labelEn: 'RT book p4 — density and processing' },
      { kind: 'book', id: 'book-rt', pageNumber: 5, labelAr: 'كتاب RT ص5 — المظاهر الإشعاعية لعيوب اللحام', labelEn: 'RT book p5 — radiographic appearance of weld flaws' },
      { kind: 'book', id: 'book-rt', pageNumber: 6, gatedRegisterId: 'rev-rt-acceptance', labelAr: 'كتاب RT ص6 — حدود القبول والرفض (صفحة محجوزة للمراجعة الفنية)', labelEn: 'RT book p6 — acceptance and rejection limits (page blocked pending technical review)' },
      { kind: 'book', id: 'book-rt', pageNumber: 7, labelAr: 'كتاب RT ص7 — الجرعات ومسافة الأمان', labelEn: 'RT book p7 — dose and safe distance' },
      { kind: 'nde-ed', id: 'rt-imaging', labelAr: 'درس NDE-Ed — تكوين الصورة', labelEn: 'NDE-Ed lesson — image formation' },
      { kind: 'nde-ed', id: 'rt-technique', labelAr: 'درس NDE-Ed — تقنيات التصوير', labelEn: 'NDE-Ed lesson — techniques' },
      { kind: 'nde-ed', id: 'rt-interpretation', labelAr: 'درس NDE-Ed — تفسير الصور', labelEn: 'NDE-Ed lesson — interpretation' },
      { kind: 'nde-ed', id: 'rt-safety', labelAr: 'درس NDE-Ed — الوقاية الإشعاعية', labelEn: 'NDE-Ed lesson — radiation safety' },
      { kind: 'simulator', id: 'exp-rt-shielding-lab', labelAr: 'معمل الحجب الإشعاعي', labelEn: 'Radiation-shielding lab' },
      { kind: 'quiz', id: 'knowledge:rt', labelAr: 'اختبار المعرفة — RT', labelEn: 'Knowledge quiz — RT' },
      { kind: 'practical', id: 'pa-rt-image-quality', labelAr: 'مهمة عملية — جودة صورة إشعاعية', labelEn: 'Practical task — radiographic image quality' },
    ],
    coveredAr: [
      'تكوين الصورة وIQI والكثافة والمعالجة.',
      'مظاهر عيوب اللحام على الفيلم، وأساسيات الوقاية.',
    ],
    coveredEn: [
      'Image formation, IQI, density and processing.',
      'Radiographic appearance of weld flaws, and protection basics.',
    ],
    gapsAr: [
      'مسار CR/DR الرقمي بمؤشرات جودة الصورة غير موجود كوحدة (المعمل مخطط).',
      'أثر المعالجة الرقمية على القرار غير معروض.',
      'العيوب الصورية (artefacts) كمصادر خطأ غير مغطاة.',
      'حسابات التغطية والكثافة المتقدمة ناقصة.',
    ],
    gapsEn: [
      'The digital CR/DR track with image-quality indicators is absent (lab planned).',
      'Digital processing effects on decisions are not presented.',
      'Image artefacts as error sources are uncovered.',
      'Advanced coverage and density calculations are missing.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 2', roleAr: 'إجراءات التصوير وجودة الصورة' },
      { ref: 'ISO 17636-1/-2', roleAr: 'التصوير الفيلمي (-1) والرقمي (-2)' },
      { ref: 'ISO 10675-1/-2', roleAr: 'مستويات قبول الصور' },
      { ref: 'ASTM E747 / E1742', roleAr: 'مؤشرات جودة الصورة IQI' },
      { ref: 'IAEA SSG-11', roleAr: 'الوقاية الإشعاعية في التصوير الصناعي' },
    ],
    status: 'partial',
    gateIds: ['rev-rt-acceptance'],
    limitsAr: 'القبول يُفصل لكل كود مع السماكة والخدمة، وحفظ الأفلام للكود والإصدار والعقد — صفحة القبول محجوزة للمراجعة الفنية.',
    limitsEn: 'Acceptance is separated per code with thickness and service, and film retention follows code, edition and contract — the acceptance page is publication-blocked.',
  },
  {
    id: 'mtd-et',
    code: 'ET',
    nameAr: 'الفحص بالتيارات الدوامية',
    nameEn: 'Eddy Current Testing',
    group: 'conventional',
    scopeAr: 'كشف العيوب وتغيرات المادة في المواد الموصلة بالحث الكهرومغناطيسي؛ النتائج مشروطة بالتردد والاقتران والنفاذية.',
    scopeEn: 'Detects flaws and material changes in conductive materials by electromagnetic induction; results are conditional on frequency, coupling and permeability.',
    studyPath: [
      { kind: 'nde-ed', id: 'et-principles', canonical: true, labelAr: 'درس NDE-Ed — مبادئ التيارات الدوامية', labelEn: 'NDE-Ed lesson — ET principles' },
      { kind: 'book', id: 'book-et', pageNumber: 1, labelAr: 'كتاب ET ص1 — فاراداي ولينز وتوليد التيارات', labelEn: 'ET book p1 — Faraday, Lenz and eddy-current generation' },
      { kind: 'book', id: 'book-et', pageNumber: 3, labelAr: 'كتاب ET ص3 — حساب عمق التغلغل وتأثير التردد', labelEn: 'ET book p3 — skin-depth calculation and frequency' },
      { kind: 'book', id: 'book-et', pageNumber: 4, labelAr: 'كتاب ET ص4 — زاوية الطور والتمييز', labelEn: 'ET book p4 — phase angle and discrimination' },
      { kind: 'book', id: 'book-et', pageNumber: 5, labelAr: 'كتاب ET ص5 — مجسات البوبين وفحص الأنابيب', labelEn: 'ET book p5 — bobbin probes and tubing' },
      { kind: 'book', id: 'book-et', pageNumber: 6, gatedRegisterId: 'rev-et-wall-loss', labelAr: 'كتاب ET ص6 — تقييم أنابيب المبادلات وقرار السد (صفحة محجوزة للمراجعة الفنية)', labelEn: 'ET book p6 — heat-exchanger tubing assessment and plugging (page blocked pending technical review)' },
      { kind: 'book', id: 'book-et', pageNumber: 7, labelAr: 'كتاب ET ص7 — المعايرة والمزج متعدد الترددات', labelEn: 'ET book p7 — calibration and frequency mixing' },
      { kind: 'nde-ed', id: 'et-probes', labelAr: 'درس NDE-Ed — المجسات', labelEn: 'NDE-Ed lesson — probes' },
      { kind: 'nde-ed', id: 'et-impedance', labelAr: 'درس NDE-Ed — المستوى الممانعي', labelEn: 'NDE-Ed lesson — impedance plane' },
      { kind: 'nde-ed', id: 'et-applications', labelAr: 'درس NDE-Ed — التطبيقات', labelEn: 'NDE-Ed lesson — applications' },
      { kind: 'nde-ed', id: 'et-advanced', labelAr: 'درس NDE-Ed — التقنيات المتقدمة', labelEn: 'NDE-Ed lesson — advanced techniques' },
      { kind: 'simulator', id: 'exp-et-skin-depth', labelAr: 'معمل عمق التغلغل', labelEn: 'Skin-depth lab' },
      { kind: 'simulator', id: 'exp-et-probes-liftoff', labelAr: 'معمل المجسات ورفع الملف', labelEn: 'Probes & lift-off lab' },
      { kind: 'simulator', id: 'exp-et-impedance-phase', labelAr: 'معمل المعاوقة والطور', labelEn: 'Impedance & phase lab' },
      { kind: 'simulator', id: 'exp-et-applications-crack-tube', labelAr: 'معمل التطبيقات: شرخ وأنبوب', labelEn: 'Applications lab: crack & tube' },
      { kind: 'simulator', id: 'exp-et-advanced-multifreq-pec-rft', labelAr: 'معمل تعدد الترددات وPEC وRFT', labelEn: 'Multi-frequency, PEC & RFT lab' },
      { kind: 'quiz', id: 'knowledge:et', labelAr: 'اختبار المعرفة — ET', labelEn: 'Knowledge quiz — ET' },
      { kind: 'practical', id: 'pa-et-surface-crack', labelAr: 'مهمة عملية — كشف شرخ سطحي', labelEn: 'Practical task — surface-crack detection' },
    ],
    coveredAr: [
      'الفيزياء والمجسات والمستوى الممانعي وتحليل الطور.',
      'فحص الأنابيب، وتعدد الترددات وPEC/RFT أساساً بخمسة محاكيات.',
    ],
    coveredEn: [
      'Physics, probes, impedance plane and phase analysis.',
      'Tubing, and multi-frequency with PEC/RFT basics across five labs.',
    ],
    gapsAr: [
      'تعدد الترددات كمهارة قرار غير مغطى كمسار (المعمل مخطط).',
      'فصل Lift-off والنفاذية كتمارين تشخيص ناقص.',
      'معايرة فحص السماكات وحدود التطبيق لكل مادة غير معروضين.',
      'أثر بوابة rev-et-wall-loss: قرار السد مشروط بمواصفة المبادل والمالك ومرجعه.',
    ],
    gapsEn: [
      'Multi-frequency as a decision skill is not covered as a track (lab planned).',
      'Lift-off/permeability diagnostic drills are incomplete.',
      'Thickness-gauging calibration and per-material applicability limits are not presented.',
      'Gate rev-et-wall-loss: plugging decisions are conditional on exchanger spec, owner rules and their reference.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 8', roleAr: 'فحص الأنابيب والمبادلات' },
      { ref: 'ISO 15549', roleAr: 'المبادئ العامة لـ ET' },
      { ref: 'ASME Sec XI', roleAr: 'فحص أنابيب البواخر في الخدمة' },
      { ref: 'TEMA / API 510 (owner rules)', roleAr: 'حدود سد الأنابيب — محور rev-et-wall-loss' },
    ],
    status: 'partial',
    gateIds: ['rev-et-wall-loss'],
    limitsAr: 'لا توجد نسبة فقد جدار واحدة تصلح كحد قبول عام لكل المبادلات — القرار يُربط بمواصفة المبادل/المصنع/الخدمة ومعيار المالك وبمرجعه وإصداره، والصفحة محجوزة للمراجعة الفنية.',
    limitsEn: 'No single wall-loss percentage serves as a universal acceptance limit for all exchangers — the decision ties to the exchanger/fabricator/service specification and owner rules with their reference and edition, and the page is publication-blocked.',
  },

  /* --------------------- الطرق المتقدمة والمستقلة التسع --------------------- */
  {
    id: 'adv-paut',
    code: 'PAUT',
    nameAr: 'المصفوفة الطورية',
    nameEn: 'Phased Array Ultrasonic Testing',
    group: 'advanced',
    scopeAr: 'تصوير بالموجات فوق الصوتية بمصفوفة عناصر موجهة إلكترونياً؛ التخطيط والتركيز والتغطية مشروطة بهندسة الوصلة والكود.',
    scopeEn: 'Ultrasonic imaging with an electronically steered array; planning, focusing and coverage are conditional on joint geometry and code.',
    studyPath: [
      { kind: 'knowledge', id: 'paut', canonical: true, labelAr: 'درس المعرفة — PAUT', labelEn: 'Knowledge lesson — PAUT' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 1, labelAr: 'كتاب PAUT/TOFD ص1 — المصفوفات والتداخل البناء', labelEn: 'PAUT/TOFD book p1 — arrays and constructive interference' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 2, labelAr: 'كتاب PAUT/TOFD ص2 — حسابات توجيه وتركيز الحزمة', labelEn: 'PAUT/TOFD book p2 — beam steering and focusing math' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 3, labelAr: 'كتاب PAUT/TOFD ص3 — المسح القطاعي S والخطي E', labelEn: 'PAUT/TOFD book p3 — S-scan and E-scan' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 6, labelAr: 'كتاب PAUT/TOFD ص6 — تصحيح الإسفين ومخططات TCG', labelEn: 'PAUT/TOFD book p6 — wedge correction and TCG' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 7, labelAr: 'كتاب PAUT/TOFD ص7 — اشتراطات الكود لاعتماد الفحص المتقدم', labelEn: 'PAUT/TOFD book p7 — code requirements for advanced examination' },
      { kind: 'simulator', id: 'exp-paut-beam-steering', labelAr: 'معمل توجيه الحزمة', labelEn: 'Beam-steering lab' },
      { kind: 'quiz', id: 'knowledge:paut', labelAr: 'اختبار المعرفة — PAUT', labelEn: 'Knowledge quiz — PAUT' },
      { kind: 'practical', id: 'pa-paut-sscan-tcg', labelAr: 'مهمة عملية — S-Scan وTCG', labelEn: 'Practical task — S-scan & TCG' },
    ],
    coveredAr: ['المصفوفات وقوانين التركيز وتوجيه الحزمة، المسح، تصحيح الإسفين وTCG.'],
    coveredEn: ['Arrays, focal laws and beam steering, scans, wedge correction and TCG.'],
    gapsAr: [
      'FMC/TFM وTRL كمسار مستقل غير موجودة (المعمل مخطط).',
      'تحليل البيانات المشفرة غير مغطى.',
      'صياغة حدود التقييم المشروطة بالكود ناقصة.',
    ],
    gapsEn: [
      'FMC/TFM and TRL as a standalone track are absent (lab planned).',
      'Encoded-data analysis is uncovered.',
      'Code-conditional evaluation-limit wording is incomplete.',
    ],
    sources: [
      { ref: 'ISO 13588', roleAr: 'فحص اللحامات بـ PAUT' },
      { ref: 'ASME Sec V Art 4 App. IV/V', roleAr: 'قواعد PAUT وTOFD الإلزامية' },
      { ref: 'API 1104 App A', roleAr: 'PAUT لوصلات خطوط الأنابيب' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'تقييم النتائج مشروط بالكود والإجراء المعتمد وإصدارهما؛ لا تُعمَّم حدود تقييم بين الأكواد.',
    limitsEn: 'Result evaluation is conditional on the governing code, procedure and their editions; evaluation limits are never generalised across codes.',
  },
  {
    id: 'adv-tofd',
    code: 'TOFD',
    nameAr: 'حيود زمن الرحلة',
    nameEn: 'Time of Flight Diffraction',
    group: 'advanced',
    scopeAr: 'قياس بالحيود من أطراف العيوب؛ دقة الارتفاع مشروطة بالتوقيت وPCS ومعالجة المناطق الميتة.',
    scopeEn: 'Sizing by diffraction from flaw tips; height accuracy is conditional on timing, PCS and dead-zone handling.',
    studyPath: [
      { kind: 'knowledge', id: 'tofd', canonical: true, labelAr: 'درس المعرفة — TOFD', labelEn: 'Knowledge lesson — TOFD' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 4, labelAr: 'كتاب PAUT/TOFD ص4 — حيود قمة الشق وانعكاس الطور', labelEn: 'PAUT/TOFD book p4 — tip diffraction and phase reversal' },
      { kind: 'book', id: 'book-paut-tofd', pageNumber: 5, labelAr: 'كتاب PAUT/TOFD ص5 — حساب الارتفاع والمناطق الميتة', labelEn: 'PAUT/TOFD book p5 — height sizing and dead zones' },
      { kind: 'simulator', id: 'exp-tofd-diffraction-lab', labelAr: 'معمل الحيود', labelEn: 'Diffraction lab' },
      { kind: 'quiz', id: 'knowledge:tofd', labelAr: 'اختبار المعرفة — TOFD', labelEn: 'Knowledge quiz — TOFD' },
      { kind: 'practical', id: 'pa-tofd-pcs-diffraction', labelAr: 'مهمة عملية — PCS والحيود', labelEn: 'Practical task — PCS & diffraction' },
    ],
    coveredAr: ['الحيود وأزمنة الأطراف وأساسيات المناطق القريبة وحساب الارتفاع أولياً.'],
    coveredEn: ['Diffraction, tip times, near-surface basics and first-pass height sizing.'],
    gapsAr: [
      'جدولة ارتفاع العيب من التوقيت كمسار متدرج ناقصة.',
      'تحقق قياسي متعدد PCS غير مغطى (المعمل مخطط).',
      'دمج نتائج TOFD مع UT/PAUT في قرار واحد غير معروض.',
    ],
    gapsEn: [
      'A graded timing-to-height sizing track is incomplete.',
      'Multi-PCS standardised sizing verification is uncovered (lab planned).',
      'Merging TOFD results with UT/PAUT in one decision is not presented.',
    ],
    sources: [
      { ref: 'ISO 10863', roleAr: 'فحص اللحامات بـ TOFD' },
      { ref: 'ASME Sec V Art 4', roleAr: 'الإطار الحاكم للـ UT بما فيه TOFD' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'قبول نتائج TOFD يتبع الكود والإجراء المعتمد ونطاق الفحص المؤهل — لا تُستنتج حدود ارتفاع عامة من أمثلة تدريبية.',
    limitsEn: 'TOFD acceptance follows the governing code, approved procedure and qualified examination scope; no universal height limits are inferred from training examples.',
  },
  {
    id: 'adv-ae',
    code: 'AE',
    nameAr: 'الانبعاث الصوتي',
    nameEn: 'Acoustic Emission',
    group: 'advanced',
    scopeAr: 'رصد الموجات الناتجة عن نشاط عيب أثناء التحميل أو التشغيل؛ الطريقة ترصد النشاط لحظة حدوثه وتحتاج تحققاً من النظام.',
    scopeEn: 'Detects waves from flaw activity under load or in operation; the method catches activity as it happens and requires system verification.',
    studyPath: [
      { kind: 'knowledge', id: 'ae', canonical: true, labelAr: 'درس المعرفة — الانبعاث الصوتي', labelEn: 'Knowledge lesson — AE' },
      { kind: 'book', id: 'book-ae-lt', pageNumber: 1, labelAr: 'كتاب AE/LT ص1 — الطاقة المرنة وتأثير كايزر وفيليسيتي', labelEn: 'AE/LT book p1 — elastic energy, Kaiser and Felicity' },
      { kind: 'book', id: 'book-ae-lt', pageNumber: 2, labelAr: 'كتاب AE/LT ص2 — المحولات ومعالم نبضات Hits', labelEn: 'AE/LT book p2 — sensors and hit features' },
      { kind: 'book', id: 'book-ae-lt', pageNumber: 4, labelAr: 'كتاب AE/LT ص4 — TDOA وتوليف مصفوفات المجسات', labelEn: 'AE/LT book p4 — TDOA and sensor arrays' },
      { kind: 'book', id: 'book-ae-lt', pageNumber: 5, labelAr: 'كتاب AE/LT ص5 — اشتراطات ASME Art 11 و12', labelEn: 'AE/LT book p5 — ASME Art 11 & 12 requirements' },
      { kind: 'simulator', id: 'exp-ae-kaiser-felicity', labelAr: 'معمل كايزر وفيليسيتي', labelEn: 'Kaiser–Felicity lab' },
      { kind: 'quiz', id: 'knowledge:ae', labelAr: 'اختبار المعرفة — AE', labelEn: 'Knowledge quiz — AE' },
    ],
    coveredAr: ['المبدأ وتأثير كايزر وفيليسيتي وأساس التموضع TDOA واشتراطات الكود.'],
    coveredEn: ['The principle, Kaiser–Felicity, TDOA locating basics and code requirements.'],
    gapsAr: [
      'تصميم مواقع الحساسات كمهارة غير مغطى (المهمة مخططة).',
      'بروتوكولات التحقق من النظام وتحليل الضوضاء والمصادر ناقصة (المعمل مخطط).',
      'لا توجد مهمة عملية قائمة لـ AE.',
    ],
    gapsEn: [
      'Sensor-placement design as a skill is uncovered (task planned).',
      'System verification protocols and noise/source analysis are incomplete (lab planned).',
      'No existing practical task for AE.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 11 & 12', roleAr: 'متطلبات AE ومواقبته أثناء الاختبار' },
      { ref: 'ASTM E1316', roleAr: 'مصطلحات وممارسات AE القياسية' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'تقييم نتائج اختبار الضغط بالانبعاث يتبع الكود والإجراء المعتمدين؛ حساسية النظام وإعداده يوثقان قبل الاختبار.',
    limitsEn: 'AE pressure-test result evaluation follows the governing code and approved procedure; system sensitivity and setup are documented before the test.',
  },
  {
    id: 'adv-lt',
    code: 'LT',
    nameAr: 'اختبار التسريب',
    nameEn: 'Leak Testing',
    group: 'advanced',
    scopeAr: 'كشف فقد الإحكام بالفقاعات أو تغير الضغط أو الغازات المتتبعة؛ حساسية كل تقنية خاصة بها وتوثق في إجرائها.',
    scopeEn: 'Detects loss of tightness via bubbles, pressure change or tracer gases; each technique’s sensitivity is its own and documented in its procedure.',
    studyPath: [
      { kind: 'knowledge', id: 'lt', canonical: true, labelAr: 'درس المعرفة — اختبار التسريب', labelEn: 'Knowledge lesson — leak testing' },
      { kind: 'book', id: 'book-ae-lt', pageNumber: 6, labelAr: 'كتاب AE/LT ص6 — ديناميكا الغازات ورقم كنودسن', labelEn: 'AE/LT book p6 — gas dynamics and Knudsen number' },
      { kind: 'book', id: 'book-ae-lt', pageNumber: 7, labelAr: 'كتاب AE/LT ص7 — القبعة المفرغة مقابل المجس الجوي', labelEn: 'AE/LT book p7 — vacuum hood vs sniffer' },
      { kind: 'simulator', id: 'exp-lt-vacuum-leak', labelAr: 'معمل التسريب بالفراغ', labelEn: 'Vacuum leak lab' },
      { kind: 'quiz', id: 'knowledge:lt', labelAr: 'اختبار المعرفة — LT', labelEn: 'Knowledge quiz — LT' },
    ],
    coveredAr: ['فيزياء التدفق والغطاء المفرغ والمجس الجوي.'],
    coveredEn: ['Flow physics, vacuum hood and sniffer.'],
    gapsAr: [
      'قياس معدلات التسريب بوحدات قياسية كمسار غير موجود.',
      'اختبارات الهيليوم غير مغطاة (المهمة مخططة).',
      'حدود الحساسية لكل تقنية غير مجموعة في مرجع واحد.',
    ],
    gapsEn: [
      'A leak-rate measurement track in standard units is absent.',
      'Helium methods are uncovered (task planned).',
      'Per-technique sensitivity limits are not gathered in one reference.',
    ],
    sources: [
      { ref: 'ASME Sec V Art 10', roleAr: 'إجراءات اختبار التسريب' },
      { ref: 'ISO 20485', roleAr: 'اختبار الفقاعات' },
      { ref: 'ISO 16148', roleAr: 'إرشادات اختبار التسريب' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'حساسية الكشف تُحدد وتوثق لكل تقنية في إجرائها؛ لا تُعمَّم حساسية تقنية على أخرى ولا تُستنتج من أمثلة تدريبية.',
    limitsEn: 'Detection sensitivity is defined and documented per technique in its procedure; one technique’s sensitivity is never generalised to another or inferred from training examples.',
  },
  {
    id: 'adv-irt',
    code: 'IRT',
    nameAr: 'التصوير الحراري',
    nameEn: 'Infrared Thermography',
    group: 'advanced',
    scopeAr: 'رصد الأشعة تحت الحمراء لكشف الشذوذ الحراري؛ القراءة مشروطة بالانبعاثية والانعكاسات وظروف قياس موثقة.',
    scopeEn: 'Detects infrared radiation to reveal thermal anomalies; readings are conditional on emissivity, reflections and documented measurement conditions.',
    studyPath: [
      { kind: 'simulator', id: 'exp-irt-blackbody-emissivity', canonical: true, labelAr: 'معمل الانبعاثية والجسم الأسود (المرجع القائم)', labelEn: 'Blackbody & emissivity lab (current reference)' },
      { kind: 'simulator', id: 'exp-irt-electrical-hotspot', labelAr: 'معمل النقاط الساخنة الكهربائية', labelEn: 'Electrical hot-spot lab' },
    ],
    coveredAr: ['الانبعاثية والنقاط الساخنة معملياً — وهذان موردان قائمان اثنان فقط.'],
    coveredEn: ['Emissivity and hot spots in two labs — the only two existing resources.'],
    gapsAr: [
      'لا يوجد كتاب أو مقرر IRT مستقل.',
      'معايرة الكاميرا وظروف القياس الموثقة غير مغطاة.',
      'ربط النتائج بقرارات العزل والتآكل غير معروض، ولا توجد مهمة عملية.',
    ],
    gapsEn: [
      'No standalone IRT book or course exists.',
      'Camera calibration and documented measurement conditions are uncovered.',
      'Linking results to insulation/corrosion decisions is not presented, and no practical task exists.',
    ],
    sources: [
      { ref: 'ISO 18434-1', roleAr: 'التصوير الحراري في فحص الحالة' },
      { ref: 'ASTM E1933', roleAr: 'ممارسات التصوير الحراري الصناعي' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'القرار يُبنى على مقارنة تحت شروط قياس معروفة وموثقة — لا على لون الصورة وحده، وأي حد حراري للتطبيق يُقرأ من مواصفته.',
    limitsEn: 'Decisions rest on comparison under known, documented measurement conditions — never on image colour alone, and any applied thermal limit is read from its specification.',
  },
  {
    id: 'adv-mfl',
    code: 'MFL',
    nameAr: 'التدفق المغناطيسي',
    nameEn: 'Magnetic Flux Leakage',
    group: 'advanced',
    scopeAr: 'مسح فقد المعدن مغناطيسياً — تطبيقه القائم في الموقع مسح قيعان الخزانات؛ تفسير الخرائط قرار فني مشروط.',
    scopeEn: 'Magnetic scanning of metal loss — its existing site application is tank-floor scanning; map interpretation is a conditional technical decision.',
    studyPath: [
      { kind: 'book', id: 'book-api-integrity', pageNumber: 4, canonical: true, labelAr: 'كتاب سلامة الأصول ص4 — مسح قاع الخزان MFL (المورد القائم الوحيد)', labelEn: 'Integrity book p4 — MFL tank-floor scanning (the only existing resource)' },
    ],
    coveredAr: ['مقدمة مسح قيعان الخزانات MFL ضمن كتاب سلامة الأصول — مورد قائم واحد فقط.'],
    coveredEn: ['An MFL tank-floor scanning intro inside the Integrity book — a single existing resource.'],
    gapsAr: [
      'تفسير خرائط فقد المعدن غير مغطى (المعمل مخطط).',
      'تمييز الإشارات الكاذبة غير معروض.',
      'ربط الخريطة بقرارات السد والاستبدال وجدول CML غير موجود (المهمة مخططة).',
    ],
    gapsEn: [
      'Metal-loss map interpretation is uncovered (lab planned).',
      'False-indication discrimination is not presented.',
      'Tying maps to patching/replacement decisions and CML plans is absent (task planned).',
    ],
    sources: [
      { ref: 'API 653', roleAr: 'فحص وصيانة خزانات التخزين' },
      { ref: 'ASTM E570', roleAr: 'ممارسات فحص التدفق المغناطيسي' },
      { ref: 'API 571', roleAr: 'آليات التلف المطبقة على قيعان الخزانات' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'قرارات السد والاستبدال وجدول CML تُبنى على تقييم الكود والإصدار وحالة الخزان — لا على قراءة خريطة منفردة.',
    limitsEn: 'Patching, replacement and CML decisions are built on code-and-edition assessment and tank condition — never on a single map reading.',
  },
  {
    id: 'adv-acfm',
    code: 'ACFM',
    nameAr: 'المجال المتناوب وقياس الشروخ',
    nameEn: 'Alternating Current Field Measurement',
    group: 'advanced',
    scopeAr: 'كشف الشروخ السطحية وقياس أطوالها بالحث الكهرومغناطيسي — تطبيقات بحرية وأنابيب.',
    scopeEn: 'Detects surface cracks and sizes their lengths by electromagnetic induction — marine and piping applications.',
    studyPath: [],
    coveredAr: [],
    coveredEn: [],
    gapsAr: [
      'لا توجد صفحة ولا درس ولا محاكي — الطريقة مذكورة اسماً فقط.',
      'المبدأ وتطبيقات البحرية والأنابيب وقياس طول العيب والحدود مقابل MT/ET: كلها مطلوبة.',
    ],
    gapsEn: [
      'No page, lesson or simulator exists — the method is named only.',
      'Principle, marine/piping applications, crack sizing and limits vs MT/ET: all required.',
    ],
    sources: [
      { ref: 'BS 7910', roleAr: 'تقييم العيوب الإجهادية من إشارات ACFM' },
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'ربط قياس العيب بقرار الصلاحية' },
    ],
    status: 'missing',
    gateIds: [],
    limitsAr: 'لا يُقدَّم أي محتنى في الموقع عن ACFM كتدريب قائم؛ المرجعان أعلاه يُقرآن بإصداريهما عند الحاجة.',
    limitsEn: 'Nothing on the site presents ACFM content as existing training; the two references above are read in their editions when needed.',
    guidanceAr:
      'عند الحاجة العملية: اقرأ BS 7910 وAPI 579-1 بإصداريهما المعتمدين مباشرة، وانتبه أن قياس الشرخ وربطه بقرار الصلاحية عمل مختص مؤهل. المسار الكامل (كتاب/معمل) مخطط في مصفوفة التغطية ولم يُنفذ بعد.',
    guidanceEn:
      'For practical need: read BS 7910 and API 579-1 directly in their adopted editions, and note that crack sizing and linking it to a fitness decision is qualified-specialist work. The full track (book/lab) is planned in the coverage matrix and not yet implemented.',
  },
  {
    id: 'adv-pec',
    code: 'PEC',
    nameAr: 'النبضات الكهرومغناطيسية',
    nameEn: 'Pulsed Eddy Current',
    group: 'advanced',
    scopeAr: 'كشف فقد المعدن عبر العزل والكسوات بالنبضات الكهرومغناطيسية — تطبيقه الأبرز التآكل تحت العزل CUI.',
    scopeEn: 'Detects metal loss through insulation and lagging with pulsed electromagnetics — its foremost application is corrosion under insulation.',
    studyPath: [
      { kind: 'simulator', id: 'exp-et-advanced-multifreq-pec-rft', canonical: true, labelAr: 'معمل تعدد الترددات وPEC وRFT (المورد القائم)', labelEn: 'Multi-frequency, PEC & RFT lab (the existing resource)' },
      { kind: 'book', id: 'book-et', pageNumber: 8, labelAr: 'كتاب ET ص8 — أسئلة الباب (تلمح إلى PEC دون مسار مستقل)', labelEn: 'ET book p8 — chapter questions (hints at PEC without a standalone track)' },
    ],
    coveredAr: ['PEC ضمن وحدة ET المتقدمة ومعمل واحد — ذكر وتطبيق أولي لا مسار مخصص.'],
    coveredEn: ['PEC within the advanced ET unit and one lab — mention and first application, not a dedicated track.'],
    gapsAr: [
      'مسار CUI مخصص غير موجود (المعمل مخطط).',
      'حدود تقييم السماكة والسرعة غير معروضة.',
      'الربط بمسار CUI في السلامة والأصول ناقص.',
    ],
    gapsEn: [
      'A dedicated CUI track is absent (lab planned).',
      'Wall-thickness and speed evaluation limits are not presented.',
      'Linkage to the CUI path in integrity is incomplete.',
    ],
    sources: [
      { ref: 'ISO 20669', roleAr: 'فحص PEC القياسي' },
      { ref: 'ASTM E2491', roleAr: 'إرشادات أداء معدات النبضات الكهرومغناطيسية' },
      { ref: 'API RP 571 (CUI)', roleAr: 'سياق آليات التلف المطابق' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'نطاقات CUI الحرارية وحدودها تُقرأ من API RP 571 بإصداره وافتراضات العزل والخدمة — لا كحدود مطلقة.',
    limitsEn: 'CUI temperature ranges and their limits are read from API RP 571 in its edition with insulation and service assumptions — never as absolute limits.',
  },
  {
    id: 'adv-strain-gauge',
    code: 'SG',
    nameAr: 'قياس الانفعال بالمجسات',
    nameEn: 'Strain Gauge Testing',
    group: 'advanced',
    scopeAr: 'قياس الانفعال النقطي بمجسات مقاومة كهربائية لربط الإجهاد الفعلي بقرارات الحمل والصلاحية.',
    scopeEn: 'Point strain measurement with electrical-resistance gauges tying actual stress to load and fitness decisions.',
    studyPath: [],
    coveredAr: [],
    coveredEn: [],
    gapsAr: [
      'لا يوجد درس ولا محاكي — الطريقة غير موجودة في المحتوى إطلاقاً.',
      'التركيب والتعويض والتبريد والقراءة في التشغيل والربط بقرارات FFS: كلها مطلوبة (مخططة).',
    ],
    gapsEn: [
      'No lesson or simulator exists — the method is entirely absent from the content.',
      'Installation, compensation, balancing, in-operation reading and FFS linkage: all required (planned).',
    ],
    sources: [
      { ref: 'ASTM E251', roleAr: 'أداء مقاومات مجسات الانفعال' },
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'تقييم مبني على الانفعال المقيس' },
    ],
    status: 'missing',
    gateIds: [],
    limitsAr: 'لا يُقدَّم أي محتنى في الموقع عن مجسات الانفعال كتدريب قائم؛ المرجعان أعلاه يُقرآن بإصداريهما عند الحاجة.',
    limitsEn: 'Nothing on the site presents strain-gauge content as existing training; the two references above are read in their editions when needed.',
    guidanceAr:
      'عند الحاجة العملية: ارجع إلى ASTM E251 لأداء المجسات وAPI 579-1 بإصداره للتقييم المبني على الانفعال المقيس، واعلم أن تركيب المجسات وربط القياس بقرار الحمل عمل مختص. المساران (الدرس والمعمل) مخططان في مصفوفة التغطية.',
    guidanceEn:
      'For practical need: refer to ASTM E251 for gauge performance and API 579-1 in its edition for measured-strain-based assessment, noting that gauge installation and load-decision linkage is specialist work. The lesson and lab are planned in the coverage matrix.',
  },
];

export function methodCoverageById(id: string): MethodCoverageEntry | undefined {
  return METHOD_COVERAGE_MAP.find((entry) => entry.id === id);
}

export function methodCoverageSummary(): {
  total: number;
  conventional: number;
  advanced: number;
  partial: number;
  missing: number;
  existingLinks: number;
  declaredGaps: number;
} {
  return {
    total: METHOD_COVERAGE_MAP.length,
    conventional: METHOD_COVERAGE_MAP.filter((entry) => entry.group === 'conventional').length,
    advanced: METHOD_COVERAGE_MAP.filter((entry) => entry.group === 'advanced').length,
    partial: METHOD_COVERAGE_MAP.filter((entry) => entry.status === 'partial').length,
    missing: METHOD_COVERAGE_MAP.filter((entry) => entry.status === 'missing').length,
    existingLinks: METHOD_COVERAGE_MAP.reduce((sum, entry) => sum + entry.studyPath.length, 0),
    declaredGaps: METHOD_COVERAGE_MAP.reduce((sum, entry) => sum + entry.gapsAr.length, 0),
  };
}

/** كل صفوف المصفوفة التي تمثل طرقاً (تقليدية + متقدمة). */
function matrixMethodRowIds(): Set<string> {
  return new Set(
    ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === 'methods' || row.track === 'advanced-methods').map((row) => row.id),
  );
}

/** مدقّق بنيوي — يعيد قائمة مشكلات نصية بدل أن يفشل صامتاً. */
export function validateMethodCoverageMap(): string[] {
  const problems: string[] = [];

  const rowIds = matrixMethodRowIds();
  const entryIds = new Set(METHOD_COVERAGE_MAP.map((entry) => entry.id));
  if (METHOD_COVERAGE_MAP.length !== 15) problems.push(`expected fifteen method entries, found ${METHOD_COVERAGE_MAP.length}`);
  for (const rowId of rowIds) {
    if (!entryIds.has(rowId)) problems.push(`matrix method row ${rowId} has no coverage entry`);
  }
  for (const entry of METHOD_COVERAGE_MAP) {
    if (!rowIds.has(entry.id)) problems.push(`entry ${entry.id} is not a matrix method row`);
  }

  const bookIds = new Set(NDT_TEXTBOOK_MANIFEST.map((book) => book.id));
  const ndeEdLessonIds = new Set(NDE_ED_LESSONS.map((lesson) => lesson.id));
  const ndeEdCourseIds = new Set(NDE_ED_COURSES.map((course) => course.id));
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const practicalIds = new Set(PRACTICAL_TASKS.map((task) => task.id));
  const registerIds = new Set(ACADEMIC_REVIEW_REGISTER.map((registerEntry) => registerEntry.id));
  const matrixRowsById = new Map(ACADEMY_COVERAGE_MATRIX.map((row) => [row.id, row]));

  const checkText = (where: string, ar: string, en: string) => {
    if (!ar.trim() || !en.trim()) problems.push(`${where}: bilingual text required`);
    if (NUMERIC_LIMIT_PATTERN.test(ar)) problems.push(`${where}: numeric acceptance-like value in Arabic text`);
    if (NUMERIC_LIMIT_PATTERN.test(en)) problems.push(`${where}: numeric acceptance-like value in English text`);
  };

  const codes = new Set<string>();
  for (const entry of METHOD_COVERAGE_MAP) {
    if (codes.has(entry.code)) problems.push(`duplicate method code ${entry.code}`);
    codes.add(entry.code);
    checkText(`${entry.id} name`, entry.nameAr, entry.nameEn);
    checkText(`${entry.id} scope`, entry.scopeAr, entry.scopeEn);
    checkText(`${entry.id} limits`, entry.limitsAr, entry.limitsEn);
    if (entry.sources.length < 1) problems.push(`${entry.id}: needs at least one governing source`);
    if (entry.gapsAr.length < 1 || entry.gapsAr.length !== entry.gapsEn.length) {
      problems.push(`${entry.id}: aligned bilingual gaps required`);
    }
    if (entry.coveredAr.length !== entry.coveredEn.length) {
      problems.push(`${entry.id}: aligned bilingual covered lists required`);
    }

    // الحالة تعكس صف المصفوفة حرفياً — لا ادعاء تغطية أعلى منها.
    const row = matrixRowsById.get(entry.id);
    if (!row) problems.push(`${entry.id}: matrix row missing`);
    else if (row.status !== entry.status) problems.push(`${entry.id}: status ${entry.status} must mirror matrix status ${row.status}`);

    if (entry.status === 'partial') {
      if (entry.studyPath.length < 1) problems.push(`${entry.id}: a partial method needs at least one existing resource`);
      if (entry.coveredAr.length < 1) problems.push(`${entry.id}: a partial method must state what it covers`);
      const canonicalCount = entry.studyPath.filter((link) => link.canonical).length;
      if (canonicalCount !== 1) problems.push(`${entry.id}: exactly one canonical reference required (found ${canonicalCount})`);
    } else {
      if (entry.studyPath.length !== 0) problems.push(`${entry.id}: a missing method must not claim existing study resources`);
      if (entry.coveredAr.length !== 0) problems.push(`${entry.id}: a missing method must not claim covered areas`);
      checkText(`${entry.id} guidance`, entry.guidanceAr ?? '', entry.guidanceEn ?? '');
    }

    for (const gateId of entry.gateIds) {
      if (!registerIds.has(gateId)) problems.push(`${entry.id}: unknown review gate ${gateId}`);
      const carried = entry.studyPath.some((link) => link.gatedRegisterId === gateId);
      if (!carried) problems.push(`${entry.id}: gate ${gateId} must badge its gated page link`);
    }

    entry.studyPath.forEach((link, index) => {
      const where = `${entry.id} link#${index}`;
      checkText(`${where} label`, link.labelAr, link.labelEn);
      if (link.gatedRegisterId && !registerIds.has(link.gatedRegisterId)) {
        problems.push(`${where}: unknown gate ${link.gatedRegisterId}`);
      }
      switch (link.kind) {
        case 'book': {
          if (!bookIds.has(link.id)) problems.push(`${where}: unknown book ${link.id}`);
          if (link.pageNumber !== undefined) {
            const registerEntry = reviewEntryFor(link.id, link.pageNumber);
            if (registerEntry && link.gatedRegisterId !== registerEntry.id) {
              problems.push(`${where}: links gated page ${link.id}#${link.pageNumber} without its register id`);
            }
            if (!registerEntry && link.gatedRegisterId) {
              problems.push(`${where}: claims gate ${link.gatedRegisterId} on an ungated page`);
            }
          }
          break;
        }
        case 'nde-ed':
          if (!ndeEdLessonIds.has(link.id) && !ndeEdCourseIds.has(link.id)) problems.push(`${where}: unknown NDE-Ed id ${link.id}`);
          break;
        case 'knowledge':
          if (!knowledgeIds.has(link.id)) problems.push(`${where}: unknown knowledge lesson ${link.id}`);
          break;
        case 'simulator':
          if (!simulatorIds.has(link.id)) problems.push(`${where}: unknown simulator ${link.id}`);
          break;
        case 'practical':
          if (!practicalIds.has(link.id)) problems.push(`${where}: unknown practical task ${link.id}`);
          break;
        case 'quiz': {
          const [scope, id] = link.id.split(':');
          const ok = (scope === 'knowledge' && knowledgeIds.has(id ?? '')) || (scope === 'nde_ed' && ndeEdLessonIds.has(id ?? ''));
          if (!ok) problems.push(`${where}: unknown quiz reference ${link.id}`);
          break;
        }
        default:
          problems.push(`${where}: unsupported link kind`);
      }
    });
  }

  return problems;
}
