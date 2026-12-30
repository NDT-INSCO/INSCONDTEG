/**
 * مصفوفة التغطية العلمية — Academy Coverage Matrix.
 *
 * تُترجم نتائج المراجعة العامة (تقرير 2026-12-25) إلى صفوف قابلة للتحقق:
 * لكل موضوع: الحالة، الأولوية، المرحلة التطويرية، المصدر العلمي (الكود)،
 * والموارد المرتبطة (كتاب / درس NDE-Ed / درس مكتبة المعرفة / محاكي /
 * اختبار / مهمة عملية / سجل مراجعة) بحالتها existing أو planned.
 *
 * القواعد:
 * - لا صف بلا مصدر علمي واحد على الأقل.
 * - صفوف المرحلة الأولى (حوكمة الثقة) مرتبطة بسجل المراجعة الفنية.
 * - روابط existing تشير إلى معرّفات موجودة فعلاً في المستودع؛ وأي مورد
 *   غير موجود يُعلَّم planned ولا يُقدَّم كمورد قائم.
 * - التوسع العددي في صفحات القبول والحسابات محظور حتى إغلاق المرحلة الأولى.
 */

import { ACADEMIC_REVIEW_REGISTER } from './academicReviewRegister';

export type CoveragePhase = 'phase1' | 'phase2' | 'phase3' | 'phase4';
export type CoverageStatus = 'present' | 'partial' | 'missing' | 'planned' | 'blocked';
export type CoveragePriority = 'critical' | 'high' | 'medium';
export type CoverageTrack =
  | 'governance'
  | 'foundations'
  | 'methods'
  | 'advanced-methods'
  | 'industrial'
  | 'assessment'
  | 'university';

export type CoverageResourceKind =
  | 'book'
  | 'nde-ed'
  | 'knowledge'
  | 'simulator'
  | 'quiz'
  | 'practical'
  | 'register'
  | 'seed'
  | 'case-file'
  | 'dataset'
  | 'exam'
  | 'path';

export interface CoverageSource {
  /** اسم الكود/المرجع العلمي كما يُستشهد به. */
  ref: string;
  /** دور المرجع في هذا الموضوع. */
  roleAr: string;
}

export interface CoverageResource {
  kind: CoverageResourceKind;
  id: string;
  status: 'existing' | 'planned';
  /** للكتب: رقم الصفحة المستهدفة (يُتحقق منها في الاختبارات). */
  pageNumber?: number;
  noteAr?: string;
}

export interface CoverageRow {
  id: string;
  track: CoverageTrack;
  /** معرّف التخصص من ENGINEERING_DISCIPLINES أو 'core_foundations' / 'robotic_university'. */
  disciplineId: string;
  topicAr: string;
  topicEn: string;
  status: CoverageStatus;
  priority: CoveragePriority;
  phase: CoveragePhase;
  /** ما ينقص فعلياً الآن. */
  gapAr: string;
  gapEn: string;
  sources: CoverageSource[];
  resources: CoverageResource[];
}

/** انزياح الكتب إلى التخصص الحاكم (لصفوف الحوكمة). */
const BOOK_DISCIPLINE: Record<string, string> = {
  'book-intro': 'conventional_ndt',
  'book-vt': 'conventional_ndt',
  'book-pt': 'conventional_ndt',
  'book-mt': 'conventional_ndt',
  'book-ut': 'conventional_ndt',
  'book-rt': 'conventional_ndt',
  'book-et': 'ndt_advanced',
  'book-paut-tofd': 'ndt_advanced',
  'book-ae-lt': 'ndt_advanced',
  'book-welding-codes': 'welding_inspection',
  'book-materials': 'pwht_metallurgy',
  'book-api-integrity': 'api_inspection',
  'book-coating-qaqc': 'coating_corrosion',
};

const b = (id: string, pageNumber?: number, noteAr?: string): CoverageResource =>
  pageNumber === undefined
    ? { kind: 'book', id, status: 'existing', noteAr }
    : { kind: 'book', id, status: 'existing', pageNumber, noteAr };

const sim = (id: string, status: 'existing' | 'planned' = 'existing', noteAr?: string): CoverageResource => ({
  kind: 'simulator',
  id,
  status,
  noteAr,
});

const ndeEd = (id: string): CoverageResource => ({ kind: 'nde-ed', id, status: 'existing' });
const know = (id: string): CoverageResource => ({ kind: 'knowledge', id, status: 'existing' });
const quiz = (id: string, status: 'existing' | 'planned' = 'existing'): CoverageResource => ({
  kind: 'quiz',
  id,
  status,
});
const prac = (id: string): CoverageResource => ({ kind: 'practical', id, status: 'existing' });
const planned = (kind: CoverageResourceKind, id: string, noteAr: string): CoverageResource => ({
  kind,
  id,
  status: 'planned',
  noteAr,
});

/* ------------------------------------------------------------------ */
/* المرحلة 1 — حوكمة الثقة العلمية (من سجل المراجعة الفنية)            */
/* ------------------------------------------------------------------ */

const GOVERNANCE_ROWS: CoverageRow[] = ACADEMIC_REVIEW_REGISTER.map((entry) => ({
  id: `gov-${entry.id}`,
  track: 'governance' as const,
  disciplineId: BOOK_DISCIPLINE[entry.bookId] ?? 'conventional_ndt',
  topicAr: `بوابة مراجعة: ${entry.pageTitleAr}`,
  topicEn: `Review gate: ${entry.bookId} page ${entry.pageNumber}`,
  status: 'blocked' as const,
  priority: entry.risk === 'critical' ? ('critical' as const) : ('high' as const),
  phase: 'phase1' as const,
  gapAr: entry.issueAr,
  gapEn: entry.issueEn,
  sources: entry.sources.map((source) => ({ ref: source.ref, roleAr: source.roleAr })),
  resources: [
    { kind: 'register' as const, id: entry.id, status: 'existing' as const },
    b(entry.bookId, entry.pageNumber, 'صفحة محجوزة من النشر الفني حتى رفع الحظر'),
  ],
}));

/* ------------------------------------------------------------------ */
/* المرحلة 2 — العلوم الهندسية الأساسية                                */
/* ------------------------------------------------------------------ */

const FOUNDATION_ROWS: CoverageRow[] = [
  {
    id: 'fnd-materials-science',
    track: 'foundations',
    disciplineId: 'core_foundations',
    topicAr: 'علم المواد: الخواص الميكانيكية، البنية البلورية، السبائك، المعالجة الحرارية، والاختيار الهندسي للمواد',
    topicEn: 'Materials science: mechanical properties, crystal structure, alloys, heat treatment, engineering selection',
    status: 'partial',
    priority: 'critical',
    phase: 'phase2',
    gapAr:
      'المسار المتدرج (بنية ← خواص ← سبائك ← معالجة ← اختيار مواد) صار موجوداً كوحدة في المقرر المركزي للعلوم الأساسية بمرجع واحد لكل مفهوم؛ يبقى المقرر المستقل الموسع nde-materials-foundations مخططاً.',
    gapEn:
      'The graded track (structure → properties → alloys → treatment → selection) now exists as a unit in the central foundations curriculum with one reference per concept; the wider standalone nde-materials-foundations course remains planned.',
    sources: [
      { ref: 'ASM Handbook Vol. 2 (Properties & Selection)', roleAr: 'الخواص واختيار المواد المرجعي' },
      { ref: 'ASTM E8/E8M', roleAr: 'قياس الخواص الميكانيكية القياسية' },
      { ref: 'ASTM A370', roleAr: 'اختبارات المنتجات الفولاذية' },
    ],
    resources: [
      b('book-materials'),
      know('materials'),
      sim('exp-materials-phase-lab'),
      quiz('knowledge:materials'),
      { kind: 'path', id: 'foundations-core', status: 'existing', noteAr: 'وحدة علم المواد في المقرر المركزي للعلوم الأساسية' },
      planned('nde-ed', 'nde-materials-foundations', 'مقرر تأسيسي مركزي لعلم المواد للتفتيش'),
    ],
  },
  {
    id: 'fnd-manufacturing-processes',
    track: 'foundations',
    disciplineId: 'core_foundations',
    topicAr: 'عمليات التصنيع: السباكة والحدادة والدرفلة والبثق والتشغيل والتشكيل والمعالجة الحرارية، وعيوب كل عملية',
    topicEn: 'Manufacturing processes: casting, forging, rolling, extrusion, machining, forming, heat treatment and their defects',
    status: 'partial',
    priority: 'high',
    phase: 'phase2',
    gapAr:
      'أُنشئت وحدة عمليات التصنيع في المقرر المركزي تربط عيوب السباكة والدرفلة واللحام القائمة بعملياتها وبمرجع تصنيف واحد؛ تبقى عيوب التشغيل بلا مورد قائم، والكتاب والمعمل والمقرر المستقل مخططة.',
    gapEn:
      'A manufacturing-processes unit now exists in the central curriculum linking existing casting, rolling and welding defects to their processes with one classification reference; machining defects still lack an existing resource, and the standalone book, lab and course remain planned.',
    sources: [
      { ref: 'ASM Handbook Vol. 14B (Forging & Forming)', roleAr: 'عمليات التشكيل وعيوبها' },
      { ref: 'ISO 9001:2015 §8.5', roleAr: 'التحكم في الإنتاج وشروط التصنيع' },
      { ref: 'ASTM A370', roleAr: 'اختبارات مخرجات العمليات' },
    ],
    resources: [
      know('materials'),
      { kind: 'path', id: 'foundations-core', status: 'existing', noteAr: 'وحدة عمليات التصنيع في المقرر المركزي للعلوم الأساسية' },
      planned('book', 'book-manufacturing', 'كتاب عمليات التصنيع وعيوبها'),
      planned('simulator', 'exp-manufacturing-defects-lab', 'محاكي عيوب السباكة والدرفلة والتشغيل'),
      planned('nde-ed', 'nde-manufacturing', 'مقرر عمليات التصنيع للتفتيش'),
    ],
  },
  {
    id: 'fnd-mechanics-of-materials',
    track: 'foundations',
    disciplineId: 'core_foundations',
    topicAr: 'ميكانيكا المواد: الإجهاد والانفعال، التعب، الزحف، الكسر الهش والمطيلي، تركيز الإجهاد، ومقاومة الكسر',
    topicEn: 'Mechanics of materials: stress–strain, fatigue, creep, brittle/ductile fracture, stress concentration, fracture resistance',
    status: 'partial',
    priority: 'critical',
    phase: 'phase2',
    gapAr:
      'مسار الإجهاد ← التعب ← الكسر ← قرارات الفحص صار وحدة في المقرر المركزي يربط الصفحات القائمة بوسم حظرها الصريح (rev-intro-lefm وrev-api-rsf)؛ يبقى درسا التعب والزحف بلا مورد قائم، ومقرر nde-mechanics مخططاً.',
    gapEn:
      'The stress → fatigue → fracture → inspection chain now exists as a unit in the central curriculum linking existing pages with their explicit block badges (rev-intro-lefm and rev-api-rsf); fatigue-and-creep still lacks an existing lesson, and the nde-mechanics course remains planned.',
    sources: [
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'تطبيق ميكانيكا الكسر في قرارات الخدمة' },
      { ref: 'BS 7910', roleAr: 'إطار تقييم العيوب الإجهادي' },
      { ref: 'ASTM E399 / E1820', roleAr: 'شروط قياس صلادة الكسر مخبرياً' },
    ],
    resources: [
      b('book-intro', 4, 'محور المراجعة rev-intro-lefm'),
      b('book-api-integrity', 5, 'تطبيق FFS — محور المراجعة rev-api-rsf'),
      sim('exp-rbi-ffs-lab'),
      { kind: 'path', id: 'foundations-core', status: 'existing', noteAr: 'وحدة ميكانيكا المواد والكسر في المقرر المركزي' },
      planned('nde-ed', 'nde-mechanics', 'مقرر ميكانيكا المواد للتفتيش'),
    ],
  },
  {
    id: 'fnd-engineering-mathematics',
    track: 'foundations',
    disciplineId: 'core_foundations',
    topicAr: 'الرياضيات الهندسية: المثلثات والمتجهات والتفاضل والتكامل والإحصاء وتحليل الخطأ والطرق العددية',
    topicEn: 'Engineering mathematics: trigonometry, vectors, calculus, statistics, error analysis, numerical methods',
    status: 'partial',
    priority: 'medium',
    phase: 'phase2',
    gapAr:
      'أُنشئت وحدة الرياضيات الهندسية في المقرر المركزي تجمع مثلثات الحزمة وإحصاء الجودة وتحليل الخطأ من موارد قائمة بمرجع لكل مفهوم؛ تبقى الطرق العددية بلا وحدة مستقلة، والمقرر والمعمل مخططان.',
    gapEn:
      'An engineering-mathematics unit now exists in the central curriculum gathering beam trigonometry, quality statistics and error analysis from existing resources with a reference per concept; numerical methods still lack a standalone unit, and the course and lab remain planned.',
    sources: [
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'المتطلبات الرياضية في مناهج تدريب NDT' },
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'إطار تحليل الخطأ وعدم اليقين' },
    ],
    resources: [
      know('measurement'),
      { kind: 'path', id: 'foundations-core', status: 'existing', noteAr: 'وحدة الرياضيات الهندسية في المقرر المركزي' },
      planned('nde-ed', 'nde-engineering-math', 'مقرر الرياضيات الهندسية للتفتيش'),
      planned('simulator', 'exp-error-analysis-lab', 'معمل تحليل الخطأ والطرق العددية'),
    ],
  },
  {
    id: 'fnd-metrology-uncertainty',
    track: 'foundations',
    disciplineId: 'core_foundations',
    topicAr: 'القياس والمعايرة: التتبّع المترولوجي، عدم اليقين، دقة الجهاز، الانحياز، قواعد اتخاذ القرار، وصلاحية القياس',
    topicEn: 'Metrology & calibration: traceability, uncertainty, instrument accuracy, bias, decision rules, measurement fitness',
    status: 'partial',
    priority: 'high',
    phase: 'phase2',
    gapAr:
      'وحدة القياس والمعايرة في المقرر المركزي تربط دروس القياس وعدم اليقين القائمة بمعايرة الأجهزة الميدانية وبمبدأ قواعد القرار المشروط؛ يبقى مقرر القياس الموحد nde-metrology مخططاً لجمع معايرة بقية الأجهزة.',
    gapEn:
      'The metrology unit in the central curriculum now ties the existing measurement and uncertainty lessons to field instrument calibration and conditional decision-rule principles; the unified nde-metrology course remains planned to gather calibration of the remaining instruments.',
    sources: [
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'حساب عدم اليقين الموحد' },
      { ref: 'ISO 10012', roleAr: 'نظم إدارة القياس والمعايرة' },
      { ref: 'ISO/IEC 17025:2017', roleAr: 'كفاءة المختبرات وصلاحية القياس' },
    ],
    resources: [
      know('measurement'),
      sim('exp-measurement-uncertainty'),
      quiz('knowledge:measurement'),
      { kind: 'path', id: 'foundations-core', status: 'existing', noteAr: 'وحدة القياس والمعايرة في المقرر المركزي' },
      planned('nde-ed', 'nde-metrology', 'مقرر القياس والمعايرة الموحد'),
    ],
  },
  {
    id: 'fnd-ndt-physics',
    track: 'foundations',
    disciplineId: 'core_foundations',
    topicAr: 'فيزياء التفتيش: ربط خواص المادة بالطريقة المناسبة للفحص بدل شرح كل طريقة بمعزل',
    topicEn: 'Inspection physics: mapping material properties to the suitable NDT method instead of isolated method lectures',
    status: 'partial',
    priority: 'high',
    phase: 'phase2',
    gapAr:
      'جدول «الخاصية ← الطريقة المناسبة» أُنشئ كمرجع تصميم موحد داخل وحدة فيزياء التفتيش في المقرر المركزي، مربوطاً بدروس الطرق؛ تبقى الصفحة المرجعية داخل كتاب المقدمة مخططة حتى رفع حظر المراجعة الفنية عن صفحاتها.',
    gapEn:
      'The property → suitable-method matrix now exists as a single design reference inside the inspection-physics unit of the central curriculum, linked from the method lessons; a reference page inside the Intro book remains planned until the review block on its pages is lifted.',
    sources: [
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'الإطار النظري لمناهج NDT' },
      { ref: 'ASNT CP-189', roleAr: 'إطار الكفاءات الأساسية' },
    ],
    resources: [
      ndeEd('phy-waves'),
      ndeEd('phy-magnetism'),
      ndeEd('phy-radiation'),
      ndeEd('phy-capillary'),
      know('waves'),
      sim('exp-acoustic-impedance'),
      quiz('nde_ed:phy-waves'),
      { kind: 'path', id: 'foundations-core', status: 'existing', noteAr: 'وحدة فيزياء التفتيش وجدول الخاصية ← الطريقة في المقرر المركزي' },
      planned('book', 'book-intro', 'إضافة جدول «الخاصية ← الطريقة» كصفحة مرجعية داخل المقدمة'),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* المرحلة 3 — الطرق التقليدية المتقدمة                                */
/* ------------------------------------------------------------------ */

const METHOD_ROWS: CoverageRow[] = [
  {
    id: 'mtd-vt',
    track: 'methods',
    disciplineId: 'conventional_ndt',
    topicAr: 'الفحص البصري VT: التقييم البصري المتقدم، أنظمة القياس، RVI، الكاميرات والمناظير، التوثيق بالصور، وتقييم ظروف الرؤية',
    topicEn: 'VT: advanced visual evaluation, measurement systems, RVI, cameras/probes, photographic records, vision-condition assessment',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'الأساس (الإضاءة، المقاييس، التوثيق) موجود في الكتاب ومقرر NDE-Ed؛ ينقص: الفحص البصري عن بُعد RVI وأنظمة الكاميرات، بروتوكولات تصوير العيوب، وترميز ظروف الرؤية في قرارات القبول — إضافة إلى أثر مراجعة rev-vt-crack-rejection.',
    gapEn:
      'Basics (lighting, gauges, records) exist in the book and NDE-Ed course; missing: RVI and camera systems, defect photography protocols, and encoding vision conditions into acceptance decisions — plus review gate rev-vt-crack-rejection.',
    sources: [
      { ref: 'ASME Sec V Art 9', roleAr: 'إجراءات VT المباشرة والعن بُعد' },
      { ref: 'ISO 17637', roleAr: 'الفحص البصري لوصلات اللحام' },
      { ref: 'AWS B1.11', roleAr: 'الفحص البصري للحامات' },
      { ref: 'ISO 5817', roleAr: 'مستويات القبول البصري للعيوب' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-vt'),
      ndeEd('vt-perception'),
      ndeEd('vt-weld-geometry'),
      ndeEd('vt-lighting-surface'),
      ndeEd('vt-records'),
      know('vt'),
      know('vt_geometry'),
      sim('exp-vt-optics-lab'),
      sim('exp-vt-weld-geometry'),
      quiz('knowledge:vt'),
      prac('pa-vt-geometry'),
      { kind: 'register', id: 'rev-vt-crack-rejection', status: 'existing' },
      planned('nde-ed', 'nde-vt-advanced', 'وحدة RVI والتصوير المتقدم وتقييم ظروف الرؤية'),
    ],
  },
  {
    id: 'mtd-pt',
    track: 'methods',
    disciplineId: 'conventional_ndt',
    topicAr: 'السائل النافذ PT: أداء المواد النافذة، قابلية البلل، مراحل الإزالة، المطوّر، الإضاءة، التحقق من أداء النظام، وتطبيقات الحرارة',
    topicEn: 'PT: penetrant performance, wetting, removal stages, developer, lighting, system performance verification, temperature applications',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'دورة التنفيذ والتفسير موجودتان؛ ينقص عمق: جدولات أداء المواد لكل عائلة، اختبارات التحقق من أداء النظام (حساسية الكشف المرجعي)، إجراءات الحرارة المنخفضة/المرتفعة، وقواعد التقييم المكتوبة — مع مراجعة rev-pt-acceptance.',
    gapEn:
      'Cycle execution and interpretation exist; missing depth: per-family material performance tables, system performance verification (reference defect sensitivity), low/high temperature procedures, and written evaluation rules — plus review gate rev-pt-acceptance.',
    sources: [
      { ref: 'ASME Sec V Art 6', roleAr: 'إجراءات PT والمواد والأزمنة' },
      { ref: 'ISO 3452-1/-2', roleAr: 'المبادئ وتصنيف الأنظمة' },
      { ref: 'ASTM E165', roleAr: 'الممارسة القياسية للسوائل النافذة' },
      { ref: 'AMS 2644', roleAr: 'تصنيف عائلات المواد النافذة' },
      { ref: 'ISO 23277', roleAr: 'قبول دلالات PT' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-pt'),
      ndeEd('pt-principles'),
      ndeEd('pt-materials'),
      ndeEd('pt-control'),
      ndeEd('pt-application'),
      ndeEd('pt-interpretation'),
      know('pt'),
      sim('exp-pt-capillary-lab'),
      quiz('knowledge:pt'),
      prac('pa-pt-cycle'),
      prac('pa-pt-indication-evaluation'),
      { kind: 'register', id: 'rev-pt-acceptance', status: 'existing' },
      planned('simulator', 'exp-pt-system-verification', 'معمل التحقق من أداء نظام PT والكشف المرجعي'),
    ],
  },
  {
    id: 'mtd-mt',
    track: 'methods',
    disciplineId: 'conventional_ndt',
    topicAr: 'الجسيمات المغناطيسية MT: تصميم اتجاهات المغنطة، خواص المواد، اختيار التيار، مؤشرات المجال، تركيز المعلق، شدة المجال، وإزالة المغنطة والتحقق',
    topicEn: 'MT: magnetisation direction design, material properties, current selection, field indicators, particle concentration, field strength, demagnetisation & verification',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'المبادئ والمغنطة والتفسير موجودة؛ ينقص: تصميم اتجاهين متكامل كمهارة، جداول اختيار التيار والقطبية، مؤشرات QQI وشدة المجال كوحدات عملية، تركيز المعلق وقياسه، وإزالة المغنطة المتبقية والتحقق منها — مع مراجعة rev-mt-acceptance.',
    gapEn:
      'Principles, magnetisation and interpretation exist; missing: two-direction design as a skill, current/polarity selection tables, QQI and field-strength as practical units, slurry concentration control, residual-field removal and verification — plus review gate rev-mt-acceptance.',
    sources: [
      { ref: 'ASME Sec V Art 7', roleAr: 'إجراءات MT والتحقق من الحساسية' },
      { ref: 'ASTM E709', roleAr: 'الدليل الشامل لممارسات MT' },
      { ref: 'ISO 9934-1/-2/-3', roleAr: 'المبادئ والمواد والتفسير' },
      { ref: 'ISO 23278', roleAr: 'قبول دلالات MT' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-mt'),
      ndeEd('mt-principles'),
      ndeEd('mt-magnetization'),
      ndeEd('mt-media'),
      ndeEd('mt-equipment'),
      ndeEd('mt-interpretation'),
      know('mt'),
      sim('exp-mt-flux-leakage'),
      quiz('knowledge:mt'),
      prac('pa-mt-current'),
      { kind: 'register', id: 'rev-mt-acceptance', status: 'existing' },
      planned('simulator', 'exp-mt-direction-design', 'معمل تصميم اتجاهات المغنطة وقياس QQI'),
    ],
  },
  {
    id: 'mtd-ut',
    track: 'methods',
    disciplineId: 'conventional_ndt',
    topicAr: 'الموجات فوق الصوتية UT: فحص السماكات، الحزمة المستقيمة والمائلة، التوهين، التشتت، المناطق الميتة، المعايرة، قياس حجم العيب، وتفسير الإشارات',
    topicEn: 'UT: thickness gauging, straight/angle beam, attenuation, scattering, dead zones, calibration, flaw sizing, signal interpretation',
    status: 'partial',
    priority: 'critical',
    phase: 'phase3',
    gapAr:
      'الفيزياء والسنيل وDAC/DGS والمسح بالزاوية موجودة؛ ينقص: فحص السماكات كمسار منفصل، مناطق الحقل القريب/الميت كأثر تدريبي، التوهين والتشتت كمعاملات قرار، تقدير أخطاء القياس، وقواعد تفسير إضافية — مع مراجعة rev-ut-acceptance.',
    gapEn:
      'Wave physics, Snell, DAC/DGS and angle-beam scanning exist; missing: thickness gauging as a separate track, near/dead-field zones as drilled scenarios, attenuation/scattering as decision parameters, sizing uncertainty, extra interpretation rules — plus review gate rev-ut-acceptance.',
    sources: [
      { ref: 'ASME Sec V Art 4', roleAr: 'إجراءات UT ومعايرة الكتل' },
      { ref: 'ISO 17640 / ISO 11666', roleAr: 'درجات الفحص ومستويات القبول' },
      { ref: 'ASME Sec VIII Div 1 UW-51', roleAr: 'قبول لحامات الأوعية' },
      { ref: 'AWS D1.1 Clause 6 / API 1104', roleAr: 'حدود الرفض حسب النظام' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-ut'),
      ndeEd('ut-principles'),
      ndeEd('ut-beam'),
      ndeEd('ut-presentation'),
      ndeEd('ut-calibration'),
      ndeEd('ut-welds'),
      ndeEd('ut-advanced'),
      know('ut'),
      sim('exp-ut-snell-beam'),
      sim('exp-acoustic-impedance'),
      quiz('knowledge:ut'),
      prac('pa-ut-calibration'),
      prac('pa-ut-weld-scan'),
      { kind: 'register', id: 'rev-ut-acceptance', status: 'existing' },
      planned('simulator', 'exp-ut-thickness-deadzone', 'معمل فحص السماكات والمناطق الميتة وأخطاء القياس'),
    ],
  },
  {
    id: 'mtd-rt',
    track: 'methods',
    disciplineId: 'conventional_ndt',
    topicAr: 'التصوير الإشعاعي RT: التصوير الفيلمي والرقمي، CR وDR، جودة الصورة، IQI، المعالجة الرقمية، العيوب الصورية، والهندسة الإشعاعية',
    topicEn: 'RT: film & digital imaging, CR/DR, image quality, IQI, digital processing, image artefacts, radiation engineering',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'تكوين الصورة والسلامة موجودان؛ ينقص: مسار CR/DR منفصل بجودة الصورة ومؤشراته، المعالجة الرقمية وتأثيرها على القرار، العيوب الصورية (artefacts) كمصادر خطأ، وحسابات التغطية/الكثافة المتقدمة — مع مراجعة rev-rt-acceptance.',
    gapEn:
      'Image formation and safety exist; missing: a separate CR/DR track with image-quality indicators, digital processing effects on the decision, image artefacts as error sources, advanced coverage/density calculations — plus review gate rev-rt-acceptance.',
    sources: [
      { ref: 'ASME Sec V Art 2', roleAr: 'إجراءات التصوير وجودة الصورة' },
      { ref: 'ISO 17636-1/-2', roleAr: 'التصوير الفيلمي (-1) والرقمي (-2)' },
      { ref: 'ISO 10675-1/-2', roleAr: 'مستويات قبول الصور' },
      { ref: 'ASTM E747 / E1742', roleAr: 'مؤشرات جودة الصورة IQI' },
      { ref: 'IAEA SSG-11', roleAr: 'الوقاية الإشعاعية في التصوير الصناعي' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-rt'),
      ndeEd('rt-physics'),
      ndeEd('rt-imaging'),
      ndeEd('rt-technique'),
      ndeEd('rt-interpretation'),
      ndeEd('rt-safety'),
      know('rt'),
      sim('exp-rt-shielding-lab'),
      quiz('knowledge:rt'),
      prac('pa-rt-image-quality'),
      { kind: 'register', id: 'rev-rt-acceptance', status: 'existing' },
      planned('simulator', 'exp-rt-cr-dr-quality', 'معمل جودة الصورة الرقمية CR/DR والعيوب الصورية'),
    ],
  },
  {
    id: 'mtd-et',
    track: 'methods',
    disciplineId: 'conventional_ndt',
    topicAr: 'التيارات الدوامية ET: فحص الأنابيب، تعدد الترددات، تحليل الطور، Lift-off، اختلاف النفاذية، والتمييز بين العيوب وإشارات الضوضاء',
    topicEn: 'ET: tubing inspection, multi-frequency, phase analysis, lift-off, permeability differences, flaw-vs-noise discrimination',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'الفيزياء والمجسات وتحليل الطور والأنابيب موجودة؛ ينقص: مسارات تعدد الترددات كمهارة قرار، فصل Lift-off/النفاذية كتمارين تشخيص، معايرة فحص السماكات، وحدود التطبيق لكل مادة — مع مراجعة rev-et-wall-loss.',
    gapEn:
      'Physics, probes, phase analysis and tubing exist; missing: multi-frequency as a decision skill, lift-off/permeability as diagnostic drills, wall-thickness calibration, material applicability limits — plus review gate rev-et-wall-loss.',
    sources: [
      { ref: 'ASME Sec V Art 8', roleAr: 'فحص الأنابيب والمبادلات' },
      { ref: 'ISO 15549', roleAr: 'المبادئ العامة لـ ET' },
      { ref: 'ASME Sec XI', roleAr: 'فحص أنابيب البواخر في الخدمة' },
      { ref: 'TEMA / API 510 (owner rules)', roleAr: 'حدود سد الأنابيب — محور rev-et-wall-loss' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-et'),
      ndeEd('et-principles'),
      ndeEd('et-probes'),
      ndeEd('et-impedance'),
      ndeEd('et-applications'),
      ndeEd('et-advanced'),
      know('et'),
      sim('exp-et-skin-depth'),
      sim('exp-et-probes-liftoff'),
      sim('exp-et-impedance-phase'),
      sim('exp-et-applications-crack-tube'),
      sim('exp-et-advanced-multifreq-pec-rft'),
      quiz('knowledge:et'),
      prac('pa-et-surface-crack'),
      { kind: 'register', id: 'rev-et-wall-loss', status: 'existing' },
      planned('simulator', 'exp-et-multi-frequency-decision', 'معمل تعدد الترددات وفصل الإشارات'),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* المرحلة 3 — الطرق المتقدمة والمستقلة                                */
/* ------------------------------------------------------------------ */

const ADVANCED_METHOD_ROWS: CoverageRow[] = [
  {
    id: 'adv-paut',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'PAUT: تخطيط المسح، قوانين البؤرة، تغطية الوصلات، FMC/TFM، TRL، تحليل البيانات المشفرة، وحدود التقييم',
    topicEn: 'PAUT: scan planning, focal laws, weld coverage, FMC/TFM, TRL, encoded data analysis, evaluation limits',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'التأخيرات وقوانين التركيز وتغطية اللحام موجودة في المعرفة والكتاب والمعمل؛ ينقص: تخطيط FMC/TFM وTRL كمسار مستقل، تحليل البيانات المشفرة، وصياغة حدود التقييم المشروطة بالكود.',
    gapEn:
      'Delays, focal laws and weld coverage exist in knowledge/book/lab; missing: FMC/TFM and TRL planning as a standalone track, encoded-data analysis, and code-conditional evaluation limits.',
    sources: [
      { ref: 'ISO 13588', roleAr: 'فحص اللحامات بـ PAUT' },
      { ref: 'ASME Sec V Art 4 App. IV/V', roleAr: 'قواعد PAUT وTOFD الإلزامية' },
      { ref: 'API 1104 App A', roleAr: 'PAUT لوصلات خطوط الأنابيب' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-paut-tofd'),
      know('paut'),
      sim('exp-paut-beam-steering'),
      quiz('knowledge:paut'),
      prac('pa-paut-sscan-tcg'),
      planned('simulator', 'exp-paut-fmc-tfm-trl', 'معمل FMC/TFM وTRL وتحليل البيانات المشفرة'),
    ],
  },
  {
    id: 'adv-tofd',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'TOFD: التفسير المتقدم، تحديد ارتفاع العيب، المناطق الميتة، التحقق من القياس، وربط النتائج بالطرق المكملة',
    topicEn: 'TOFD: advanced interpretation, flaw height sizing, dead zones, sizing verification, correlation with complementary methods',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'الحيود وأزمنة الأطراف والمناطق القريبة موجودة؛ ينقص: جدولة ارتفاع العيب من التوقيت كمسار متدرج، معالجة المناطق الميتة، تحقق قياسي من القياس (PCS متعدد)، ودمج النتائج مع UT/PAUT في قرار واحد.',
    gapEn:
      'Diffraction, tip times and near-surface zones exist; missing: height-sizing track, dead-zone treatment, standardised sizing verification (multi-PCS), and merging TOFD with UT/PAUT in one decision.',
    sources: [
      { ref: 'ISO 10863', roleAr: 'فحص اللحامات بـ TOFD' },
      { ref: 'ASME Sec V Art 4', roleAr: 'الإطار الحاكم للـ UT بما فيه TOFD' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-paut-tofd'),
      know('tofd'),
      sim('exp-tofd-diffraction-lab'),
      quiz('knowledge:tofd'),
      prac('pa-tofd-pcs-diffraction'),
      planned('simulator', 'exp-tofd-sizing-verification', 'معمل تحقق القياس متعدد PCS ومعالجة المناطق الميتة'),
    ],
  },
  {
    id: 'adv-ae',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'الانبعاث الصوتي AE: اختيار مواقع الحساسات، التحقق من النظام، تحليل المصادر، الضوضاء، وتفسير نتائج اختبارات الضغط',
    topicEn: 'AE: sensor placement, system verification, source analysis, noise, interpretation of pressure-test results',
    status: 'partial',
    priority: 'medium',
    phase: 'phase3',
    gapAr:
      'كتاب AE/LT ومعمل كايزر-فيلسيتي ودرس المعرفة موجودان؛ ينقص: تصميم مواقع الحساسات كمهارة، بروتوكولات التحقق من النظام، تحليل الضوضاء والمصادر، ومهمة عملية مستقلة للتقييم.',
    gapEn:
      'The AE/LT book, Kaiser–Felicity lab and knowledge lesson exist; missing: sensor placement as a skill, system verification protocols, noise/source analysis, and a standalone practical assessment task.',
    sources: [
      { ref: 'ASME Sec V Art 11 & 12', roleAr: 'متطلبات AE ومواقبته أثناء الاختبار' },
      { ref: 'ASTM E1316', roleAr: 'مصطلحات وممارسات AE القياسية' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-ae-lt'),
      know('ae'),
      sim('exp-ae-kaiser-felicity'),
      quiz('knowledge:ae'),
      planned('practical', 'pa-ae-sensor-placement', 'مهمة عملية: تصميم مواقع الحساسات والتحقق من النظام'),
      planned('simulator', 'exp-ae-noise-source-analysis', 'معمل تحليل الضوضاء ومصادر الانبعاث'),
    ],
  },
  {
    id: 'adv-lt',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'اختبار التسريب LT: اختبارات الفقاعات والتفريغ والضغط، الهيليوم، قياس معدلات التسريب، وحدود الحساسية',
    topicEn: 'Leak testing: bubble, vacuum and pressure methods, helium, leak-rate measurement, sensitivity limits',
    status: 'partial',
    priority: 'medium',
    phase: 'phase3',
    gapAr:
      'الغطاء المفرغ والمجس الجوي موجودان في الكتاب ومعمل الفراغ؛ ينقص: مسار قياس معدلات التسريب بوحدات قياسية، اختبارات الهيليوم، تحديد حدود الحساسية لكل تقنية، ومهمة عملية مستقلة.',
    gapEn:
      'Vacuum hood and sniffer modes exist in the book and vacuum lab; missing: leak-rate measurement track in standard units, helium methods, per-technique sensitivity limits, and a standalone practical task.',
    sources: [
      { ref: 'ASME Sec V Art 10', roleAr: 'إجراءات اختبار التسريب' },
      { ref: 'ISO 20485', roleAr: 'اختبار الفقاعات' },
      { ref: 'ISO 16148', roleAr: 'إرشادات اختبار التسريب' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-ae-lt'),
      know('lt'),
      sim('exp-lt-vacuum-leak'),
      quiz('knowledge:lt'),
      planned('practical', 'pa-lt-helium-rate', 'مهمة عملية: قياس معدل التسريب بالهيليوم وتحديد الحساسية'),
    ],
  },
  {
    id: 'adv-irt',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'التصوير الحراري IRT: الانبعاثية، الانعكاسات، العزل الحراري، كشف النقاط الساخنة، ومعايرة الكاميرا',
    topicEn: 'IRT: emissivity, reflections, thermal insulation, hot-spot detection, camera calibration',
    status: 'partial',
    priority: 'medium',
    phase: 'phase3',
    gapAr:
      'معملانا الانبعاثية والنقاط الساخنة موجودان؛ ينقص: كتاب/مقرر IRT مستقل، معايرة الكاميرا وظروف القياس الموثقة، ربط النتائج بقرارات الكشف عن العزل والتآكل، ومهمة عملية مستقلة.',
    gapEn:
      'The emissivity and hot-spot labs exist; missing: a standalone IRT book/course, camera calibration and documented measurement conditions, linking results to insulation/corrosion decisions, and a standalone practical task.',
    sources: [
      { ref: 'ISO 18434-1', roleAr: 'التصوير الحراري في فحص الحالة' },
      { ref: 'ASTM E1933', roleAr: 'ممارسات التصوير الحراري الصناعي' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      sim('exp-irt-blackbody-emissivity'),
      sim('exp-irt-electrical-hotspot'),
      planned('book', 'book-irt', 'كتاب مرجعي في التصوير الحراري للتفتيش'),
      planned('practical', 'pa-irt-calibration-hotspot', 'مهمة عملية: معايرة الكاميرا وكشف النقاط الساخنة'),
    ],
  },
  {
    id: 'adv-mfl',
    track: 'advanced-methods',
    disciplineId: 'api_inspection',
    topicAr: 'التدفق المغناطيسي MFL: فحص قيعان الخزانات ورسم خرائط فقد المعدن',
    topicEn: 'MFL: tank-floor scanning and metal-loss mapping',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'صفحة قيعان الخزان MFL موجودة في كتاب سلامة الأصول كمقدمة؛ ينقصها مسار مستقل: تفسير خرائط فقد المعدن، تمييز الإشارات الكاذبة، وربط الخريطة بقرارات السد/الاستبدال وجدول CML.',
    gapEn:
      'A tank-floor MFL page exists in the integrity book as an intro; missing: a standalone track on metal-loss map interpretation, false-indication discrimination, and tying maps to patching/replacement decisions and CML plans.',
    sources: [
      { ref: 'API 653', roleAr: 'فحص وصيانة خزانات التخزين' },
      { ref: 'ASTM E570', roleAr: 'ممارسات فحص التدفق المغناطيسي' },
      { ref: 'API 571', roleAr: 'آليات التلف المطبقة على قيعان الخزانات' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-api-integrity', 4, 'مسح قاع الخزان MFL — مقدمة موجودة'),
      planned('simulator', 'exp-mfl-metal-loss-map', 'معمل تفسير خرائط فقد المعدن MFL'),
      planned('practical', 'pa-mfl-floor-scan', 'مهمة عملية: مسح قاع خزان وتقرير خريطة فقد المعدن'),
    ],
  },
  {
    id: 'adv-acfm',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'ACFM: كشف الشروخ السطحية في التطبيقات المناسبة',
    topicEn: 'ACFM: surface-crack detection in suitable applications',
    status: 'missing',
    priority: 'medium',
    phase: 'phase3',
    gapAr:
      'لا توجد صفحة أو درس أو محاكي؛ يُذكر العرض فقط ضمن الطرق المتقدمة. يلزم مسار: مبدأ ACFM، تطبيقات البحرية/الأنابيب، قياس طول العيب، وحدود التطبيق مقابل MT/ET.',
    gapEn:
      'No page, lesson or simulator exists; only listed among advanced techniques. Needed: ACFM principle, marine/piping applications, crack-length sizing, and applicability limits vs MT/ET.',
    sources: [
      { ref: 'BS 7910', roleAr: 'تقييم العيوب الإجهادية من إشارات ACFM' },
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'ربط قياس العيب بقرار الصلاحية' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      planned('book', 'book-acfm', 'وحدة/كتاب ACFM ضمن الطرق المتقدمة'),
      planned('simulator', 'exp-acfm-crack-sizing', 'معمل إشارات ACFM وقياس الشروخ'),
    ],
  },
  {
    id: 'adv-pec',
    track: 'advanced-methods',
    disciplineId: 'ndt_advanced',
    topicAr: 'PEC: فحص التآكل تحت العزل وتقييم حدوده',
    topicEn: 'PEC: corrosion-under-insulation inspection and its evaluation limits',
    status: 'partial',
    priority: 'medium',
    phase: 'phase3',
    gapAr:
      'وحدة ET المتقدمة تغطي PEC ضمن تعدد الترددات ومعمل واحد؛ ينقصها تخصيص: كشف التآكل تحت العزل كمسار، تقييم حدود السماكة/السرعة، وربطها بمسار CUI في السلامة والأصول.',
    gapEn:
      'The advanced ET unit covers PEC within multi-frequency plus one lab; missing: CUI inspection as a dedicated track, wall-speed evaluation limits, and linkage to the CUI path in integrity.',
    sources: [
      { ref: 'ISO 20669', roleAr: 'فحص PEC القياسية' },
      { ref: 'ASTM E2491', roleAr: 'إرشادات أداء معدات النبضات الكهرومغناطيسية' },
      { ref: 'API RP 571 (CUI)', roleAr: 'سياق آليات التلف المطابق' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      sim('exp-et-advanced-multifreq-pec-rft'),
      b('book-et', 8, 'أسئلة الباب تلمح إلى PEC دون مسار مستقل'),
      planned('simulator', 'exp-pec-cui-limits', 'معمل PEC للـ CUI وحدود التقييم'),
    ],
  },
  {
    id: 'adv-strain-gauge',
    track: 'advanced-methods',
    disciplineId: 'asset_integrity_rope',
    topicAr: 'قياس الانفعال Strain Gauge Testing: القياس والتطبيقات المرتبطة به',
    topicEn: 'Strain gauge testing: measurement and associated applications',
    status: 'missing',
    priority: 'medium',
    phase: 'phase3',
    gapAr:
      'لا يوجد درس أو محاكي؛ يلزم مسار: تركيب المجسات، التعويض والتبريد، قراءة الانفعال في التشغيل، وربط القياس بقرارات الحمل/الإجهاد المسموح في تقييمات FFS.',
    gapEn:
      'No lesson or simulator exists; needed: gauge installation, balancing/zeroing, operating strain readings, and tying measurements to load/stress limits in FFS assessments.',
    sources: [
      { ref: 'ASTM E251', roleAr: 'أداء مقاومات مجسات الانفعال' },
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'تقييم مبني على الانفعال المقيس' },
    ],
    resources: [
      { kind: 'path', id: 'method-coverage-map', status: 'existing', noteAr: 'خريطة تعميق الطرق — مسار الدراسة القائم والفجوات المعلنة' },
      planned('nde-ed', 'nde-strain-gauge', 'وحدة قياس الانفعال'),
      planned('simulator', 'exp-strain-gauge-basics', 'معمل تركيب وقراءة مجسات الانفعال'),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* المرحلة 3 — التخصصات الصناعية                                       */
/* ------------------------------------------------------------------ */

const INDUSTRIAL_ROWS: CoverageRow[] = [
  {
    id: 'ind-welding',
    track: 'industrial',
    disciplineId: 'welding_inspection',
    topicAr: 'فحص اللحام: من عمليات اللحام والمستهلكات وFit-Up وWPS/PQR/WPQ حتى Metallurgy والعيوب والإصلاح والتقارير واختيار الكود',
    topicEn: 'Welding inspection: processes, consumables, fit-up, WPS/PQR/WPQ, metallurgy, defects, repair, reports, code selection',
    status: 'partial',
    priority: 'critical',
    phase: 'phase3',
    gapAr:
      'المسار موجود عبر ثلاثة مستويات وأمثلة محلولة؛ ينقص عمق: جدول اختيار الكود حسب التطبيق (ASME/AWS/API/ISO)، تأثير الإصلاح المتكرر على الخواص كوحدة، تتبع المواد واللحامات كسلسلة تقرير واحدة، وربط CEV/Pcm/FN بقرارات مسبقة.',
    gapEn:
      'The track exists across three levels with worked examples; missing depth: code-selection matrix by application (ASME/AWS/API/ISO), repeated-repair metallurgy as a unit, material/weld traceability as one report chain, and CEV/Pcm/FN tied to prequalification decisions.',
    sources: [
      { ref: 'ASME Sec IX', roleAr: 'تأهيل الإجراءات واللحامين' },
      { ref: 'AWS D1.1', roleAr: 'اللحام الإنشائي وقبوله' },
      { ref: 'API 1104 / ISO 15614', roleAr: 'أنابيب وطرق تأهيل مقابلة' },
      { ref: 'API RP 582', roleAr: 'إرشادات معدات اللحام والـ DMW' },
    ],
    resources: [
      { kind: 'path', id: 'industrial-coverage-map', status: 'existing', noteAr: 'خريطة تعميق التخصصات الصناعية — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-welding-codes'),
      know('wps'),
      know('heat'),
      sim('exp-welding-flaw-evaluator'),
      sim('exp-welding-heat-wps'),
      quiz('curriculum:mod_weld_1'),
      quiz('curriculum:mod_weld_2_met'),
      { kind: 'register', id: 'rev-welding-ncr', status: 'existing' },
      planned('simulator', 'exp-welding-code-selection', 'معمل اختيار الكود حسب التطبيق وسلسلة الإصلاح'),
    ],
  },
  {
    id: 'ind-pwht',
    track: 'industrial',
    disciplineId: 'pwht_metallurgy',
    topicAr: 'PWHT وعلم المعادن: مخططات الأطوار، HAZ والبنية المجهرية، الفولاذ وCr-Mo وP91، التوزيع الحراري، الصلادة وPMI، وأسباب فشل المعالجة',
    topicEn: 'PWHT & metallurgy: phase diagrams, HAZ microstructure, C-steel/Cr-Mo/P91, thermal distribution, hardness/PMI, heat-treatment failure analysis',
    status: 'partial',
    priority: 'critical',
    phase: 'phase3',
    gapAr:
      'المسار والمنحنيات والتحقق موجودان؛ ينقص: تعمق P91/سبائك Cr-Mo، توزيع الثرموكبلات والتحكم كمعمل ميداني، النسخ الميتالوجرافي، تحليل فشل المعالجة كحالات، وكل ذلك مقيد بسياق مراجعة rev-materials-pwht.',
    gapEn:
      'The track, curves and verification exist; missing: P91/Cr-Mo depth, thermocouple layout and control as a field lab, metallurgical replication, heat-treatment failure cases — all scoped under review gate rev-materials-pwht.',
    sources: [
      { ref: 'AWS D10.10 / WRC-452', roleAr: 'تصميم نطاقات PWHT والتوزيع الحراري' },
      { ref: 'API RP 934 / API RP 584', roleAr: 'أوعية عالية والعزل الحراري' },
      { ref: 'ISO 15156 (NACE MR0175)', roleAr: 'حدود الصلادة في البيئات السامة' },
      { ref: 'ASME Sec VIII Div 1 UCS-56', roleAr: 'شرائط PWHT حسب المادة والسماكة' },
    ],
    resources: [
      { kind: 'path', id: 'industrial-coverage-map', status: 'existing', noteAr: 'خريطة تعميق التخصصات الصناعية — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-materials', 6, 'صفحة PWHT محجوزة عبر rev-materials-pwht'),
      know('pwht'),
      know('materials'),
      sim('exp-pwht-thermal-lab'),
      sim('exp-materials-phase-lab'),
      quiz('curriculum:mod_pwht_2_verification'),
      prac('pa-pwht-tc-chart'),
      { kind: 'register', id: 'rev-materials-pwht', status: 'existing' },
      planned('simulator', 'exp-pwht-thermocouple-layout', 'معمل توزيع الثرموكبلات وتحليل فشل المعالجة'),
    ],
  },
  {
    id: 'ind-api',
    track: 'industrial',
    disciplineId: 'api_inspection',
    topicAr: 'فحص API وسلامة الأصول: ملفات معدات فعلية من ملف المعدة حتى تقرير الفحص والتوصية (أوعية/خزانات/أنابيب، API 571، السماكة والعمر، RBI، FFS، ILI/MFL/B31G، NII، صمامات الأمان)',
    topicEn: 'API inspection & asset integrity: real equipment files from data sheet to inspection report & recommendation (vessels/tanks/piping, API 571, thickness/remaining life, RBI, FFS, ILI/MFL/B31G, NII, relief valves)',
    status: 'partial',
    priority: 'critical',
    phase: 'phase3',
    gapAr:
      'الموضوعات موجودة في الوحدات والكتاب؛ ينقص التنفيذ كملفات حالات متكاملة تبدأ من ملف المعدة وتنتهي بتقرير وتوصية فنية، وبيانات تعليمية ممثلة لحسابات CML والعمر وPoF×CoF، وصيانة صمامات الأمان ضمن المسار.',
    gapEn:
      'Topics exist in units and the book; missing: integrated case files running from equipment data sheet to report and recommendation, representative teaching data for CML/life calculations and PoF×CoF, and relief-valve management in the track.',
    sources: [
      { ref: 'API 510 / API 570 / API 653', roleAr: 'إطار الفحص في الخدمة' },
      { ref: 'API RP 571', roleAr: 'آليات التلف' },
      { ref: 'API 580/581', roleAr: 'RBI وتحليل PoF×CoF' },
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'تقييم الصلاحية والـ RSF المشروط' },
      { ref: 'API 574 / API 576', roleAr: 'أنابيب وصمامات — إدارة الإصلاحات' },
    ],
    resources: [
      { kind: 'path', id: 'industrial-coverage-map', status: 'existing', noteAr: 'خريطة تعميق التخصصات الصناعية — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-api-integrity'),
      know('remaining-life'),
      know('rbi'),
      sim('exp-corrosion-remaining-life'),
      sim('exp-rbi-ffs-lab'),
      quiz('curriculum:mod_api_3_rbi_iow'),
      { kind: 'register', id: 'rev-api-rsf', status: 'existing' },
      { kind: 'register', id: 'rev-api-cui-scenario', status: 'existing' },
      planned('case-file', 'case-vessel-inspection', 'ملف معدة متكامل: وعاء/خط أنبوب من الملف إلى التقرير'),
      planned('simulator', 'exp-api-nii-relief-valve', 'معمل NII وفحص صمامات الأمان'),
    ],
  },
  {
    id: 'ind-coating',
    track: 'industrial',
    disciplineId: 'coating_corrosion',
    topicAr: 'الدهانات والتآكل: التحليل الكهروكيميائي، الحماية الكاثودية والتداخل مع الطلاء، خشونة السطح والأملاح، DFT/Holiday/Pull-Off، فشل الطلاء وتحليله، CUI والتآكل تحت الرواسب، وأنظمة البحرية/الصناعية/HSEC',
    topicEn: 'Coatings & corrosion: electrochemical analysis, CP–coating interference, surface profile/salts, DFT/Holiday/pull-off, coating failure analysis, CUI & under-deposit corrosion, marine/industrial/fire systems',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'التحضير وDFT/Holiday وال_cp والمواصفات موجودة؛ ينقص: قياس الأملاح والخشونة كوحدات معملية، تداخل CP-الطلاء كحالات، تحليل فشل الطلاء بجذر السبب، أنظمة HSEC، ونطاقات CUI مشروطة (rev-materials-cui / rev-api-cui-scenario).',
    gapEn:
      'Preparation, DFT/Holiday, CP and specs exist; missing: salt/profile measurement as lab units, CP–coating interference cases, coating failure root-cause analysis, fire-protection systems, and conditional CUI windows (rev-materials-cui / rev-api-cui-scenario).',
    sources: [
      { ref: 'ISO 8501-1 / SSPC-PA 2', roleAr: 'تحضير السطح وقياس السماكة' },
      { ref: 'NACE SP0169 / ISO 15589', roleAr: 'الحماية الكاثودية' },
      { ref: 'ISO 12944', roleAr: 'فئات الانهدام وأنظمة الطلاء' },
      { ref: 'ASTM D4541 / ASTM D3359', roleAr: 'الالتصاق و.Pull-Off' },
      { ref: 'API RP 571 (CUI)', roleAr: 'آليات CUI ونطاقاتها — محوري المراجعة' },
    ],
    resources: [
      { kind: 'path', id: 'industrial-coverage-map', status: 'existing', noteAr: 'خريطة تعميق التخصصات الصناعية — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-coating-qaqc'),
      know('corrosion'),
      know('coating'),
      sim('exp-coating-dewpoint-lab'),
      sim('exp-corrosion-remaining-life'),
      quiz('knowledge:coating'),
      prac('pa-coat-dewpoint-dft'),
      prac('pa-corr-tml-rl'),
      { kind: 'register', id: 'rev-materials-cui', status: 'existing' },
      { kind: 'register', id: 'rev-api-cui-scenario', status: 'existing' },
      planned('simulator', 'exp-coating-salts-profile', 'معمل الأملاح والخشونة وفشل الطلاء'),
    ],
  },
  {
    id: 'ind-qaqc',
    track: 'industrial',
    disciplineId: 'qa_qc',
    topicAr: 'QA/QC بدورة المشروع كاملة: MTR واستلام المواد، التتبع، ITP ونقاط الحجز، إجراءات الفحص وتأهيل المفتشين، تدقيق المقاولين، NCR/CAPA/RCA، مراجعة تقارير NDT، وملف التسليم',
    topicEn: 'QA/QC across the project lifecycle: MTR & receiving, traceability, ITP hold/witness points, inspection procedures & inspector qualification, contractor audits, NCR/CAPA/RCA, NDT report review, turnover dossier',
    status: 'partial',
    priority: 'high',
    phase: 'phase3',
    gapAr:
      'وحدات ITP والتدقيق والإحصاء موجودة؛ ينقص: ربطها بدورة مشروع واحدة كملف حالة، مراجعة تقارير NDT كمهارة مقيَّمة، NCR/CAPA كمرجع موحد مع روابط من التخصصات، وتدقيق موردين عملي بملفات.',
    gapEn:
      'ITP, audit and statistics units exist; missing: one project-lifecycle case file, NDT report review as an assessed skill, NCR/CAPA as a canonical reference linked from specialties, and practical vendor audits with files.',
    sources: [
      { ref: 'ISO 9001:2015 / ISO 19011', roleAr: 'النظام والتدقيق' },
      { ref: 'ISO/IEC 17020', roleAr: 'كفاءة أجهزة التفتيش' },
      { ref: 'EN 10204', roleAr: 'شهادات المطابقة وMTR' },
      { ref: 'ISO 10012 / GUM', roleAr: 'القياس وعدم اليقين' },
    ],
    resources: [
      { kind: 'path', id: 'industrial-coverage-map', status: 'existing', noteAr: 'خريطة تعميق التخصصات الصناعية — مسار الدراسة القائم والفجوات المعلنة' },
      b('book-coating-qaqc'),
      know('quality'),
      know('qualification'),
      sim('exp-qaqc-itp-lab'),
      quiz('curriculum:mod_qaqc_2_audit'),
      planned('case-file', 'case-project-itp-turnover', 'ملف مشروع من ITP إلى ملف التسليم النهائي'),
      planned('practical', 'pa-qaqc-ndt-report-review', 'مهمة عملية: مراجعة تقرير NDT وإصدار ملاحظات'),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* المرحلة 4 — تحويل المعرفة إلى كفاءة                                 */
/* ------------------------------------------------------------------ */

const ASSESSMENT_ROWS: CoverageRow[] = [
  {
    id: 'asm-integrated-cases',
    track: 'assessment',
    disciplineId: 'core_foundations',
    topicAr: 'حالات عملية متكاملة: طلب الفحص ← مراجعة المستندات ← اختيار الطريقة ← التنفيذ ← إصدار التقرير',
    topicEn: 'Integrated cases: inspection request → document review → method selection → execution → report issuance',
    status: 'partial',
    priority: 'critical',
    phase: 'phase4',
    gapAr:
      'دفتر الحالات قائم بست حالات، ولكل مرحلة سجل قرار بالسبب وبنود التوثيق، ويُولَّد منه تقرير حالة نصي/JSON قابل للتنزيل من السجل نفسه (تعليمي، غير مدقق، بلا درجة ولا توصية قبول)؛ يبقى ما هو خارج نطاق النظام: مراجعة مُقيِّم مؤهل للتقرير وتوقيعه وربطه بسجل اعتماد (case-request-to-report, case-assessor-review).',
    gapEn:
      'The case book is in place with six cases, every stage carries a decision record with its rationale and attached documentation items, and a text/JSON case report can be generated from that log and downloaded (educational, unaudited, with no score and no acceptance recommendation); what remains outside this system is review and signature by a qualified assessor and linkage to an accreditation record (case-request-to-report, case-assessor-review).',
    sources: [
      { ref: 'ISO/IEC 17020', roleAr: 'إطار أعمال جهاز التفتيش' },
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'التدريب النظري والعملي المتكامل' },
    ],
    resources: [
      { kind: 'path', id: 'integrated-case-book', status: 'existing', noteAr: 'دفتر الحالات المتكامل — الدورة الكاملة بنقاط قرار موثقة' },
      { kind: 'path', id: 'case-decision-log', status: 'existing', noteAr: 'سجل قرارات الحالات — سبب القرار وبنود التوثيق لكل مرحلة (محلي، يقيس الاكتمال لا الصحة)' },
      { kind: 'path', id: 'case-report', status: 'existing', noteAr: 'تقرير حالة مولَّد من السجل — نصي وJSON قابل للتنزيل، تعليمي غير مدقق' },
      planned('case-file', 'case-assessor-review', 'مراجعة مُقيِّم مؤهل للتقرير وتوقيعه وربطه بسجل اعتماد'),
      prac('pa-vt-geometry'),
      prac('pa-ut-weld-scan'),
      planned('case-file', 'case-request-to-report', 'السيناريو المسجَّل الموسوم بالتحقق الآلي ومُقيِّم مستقل على منصة تقييم'),
    ],
  },
  {
    id: 'asm-method-datasets',
    track: 'assessment',
    disciplineId: 'core_foundations',
    topicAr: 'بيانات فحص تعليمية موثقة: صور RT، إشارات UT، ملفات PAUT/TOFD، ونتائج MFL للتفسير والتحليل',
    topicEn: 'Documented teaching inspection data: RT films, UT signals, PAUT/TOFD files, MFL results for interpretation',
    status: 'partial',
    priority: 'high',
    phase: 'phase4',
    gapAr:
      'المحاكيات تولّد إشارات وصور محاكاة؛ ينقص ما يمكن تداوله كأرشيف بيانات موثق بأرقام مرجعية وأخطاء معروفة لتقييم التفسير خارج المحاكاة المباشرة.',
    gapEn:
      'Simulators generate synthetic signals and images; missing a distributable documented data archive with reference values and known errors to assess interpretation outside live simulation.',
    sources: [
      { ref: 'ISO 17636-1/-2', roleAr: 'جودة صور RT المرجعية' },
      { ref: 'ASTM E747', roleAr: 'مؤشرات جودة صورة مرجعية' },
      { ref: 'ISO 13588 / ISO 10863', roleAr: 'بيانات PAUT/TOFD قياسية' },
    ],
    resources: [
      sim('exp-rt-shielding-lab'),
      sim('exp-ut-snell-beam'),
      sim('exp-paut-beam-steering'),
      sim('exp-tofd-diffraction-lab'),
      planned('dataset', 'data-rt-ut-interpretation-set', 'أرشيف بيانات تفسير موثق (RT/UT/PAUT/MFL)'),
    ],
  },
  {
    id: 'asm-standalone-practicals',
    track: 'assessment',
    disciplineId: 'core_foundations',
    topicAr: 'تقييم عملي مستقل لـ AE وLT وIRT وRBI وAPI Inspection وQA/QC إلى جانب VT/PT/MT/UT/RT/ET/PAUT/TOFD/PWHT/طلاء/تآكل',
    topicEn: 'Standalone practical assessment for AE, LT, IRT, RBI, API inspection and QA/QC alongside the existing 11 methods',
    status: 'partial',
    priority: 'high',
    phase: 'phase4',
    gapAr:
      'صار لكل الطرق الـ17 مهمة عملية موثقة بمعايير أداء ودليل مطلوب وخطوات حرجة، بما فيها AE وLT وIRT وRBI وAPI وQA/QC في حزمتين مسجلتين؛ يبقى ما هو خارج نطاق النظام: مُقيِّم مؤهل مستقل لكل حزمة، وسجل تقييم قابل للاعتماد، وتغطية مهام متعددة داخل كل حزمة بدل مهمة واحدة.',
    gapEn:
      'All 17 methods now have a documented practical task with performance criteria, required evidence and critical steps, including AE, LT, IRT, RBI, API and QA/QC in two registered batteries; what remains outside this system is an independent qualified assessor per battery, an auditable assessment record, and multiple tasks per battery instead of one.',
    sources: [
      { ref: 'ASME Sec V Art 10/11/12', roleAr: 'إطار LT وAE للإسناد العملي' },
      { ref: 'API 510/580', roleAr: 'مهام API/RBI الميدانية' },
      { ref: 'ISO 19011', roleAr: 'مهام تدقيق QA/QC' },
    ],
    resources: [
      prac('pa-pwht-tc-chart'),
      prac('pa-ae-channel-sensitivity'),
      prac('pa-lt-vacuum-bubble'),
      prac('pa-irt-emissivity-check'),
      prac('pa-rbi-risk-ranking'),
      prac('pa-api-remaining-life-calc'),
      prac('pa-qaqc-itp-holds'),
      planned('practical', 'pa-assessor-evaluation', 'مُقيِّم مؤهل مستقل وسجل تقييم قابل للاعتماد لكل حزمة'),
    ],
  },
  {
    id: 'asm-level-separated-tests',
    track: 'assessment',
    disciplineId: 'core_foundations',
    topicAr: 'اختبارات منفصلة لكل مستوى تعليمي بدل أسئلة معرفة عامة واحدة',
    topicEn: 'Separate tests per learning level instead of one general-knowledge question pool',
    status: 'partial',
    priority: 'high',
    phase: 'phase4',
    gapAr:
      'صار لكل تخصص من الثمانية امتحان مستقل لكل مستوى (تمهيدي/تطبيق/تحليل) يُبنى حتمياً من الأسئلة القائمة بحسب تصنيف نوع التفكير المعلن، ويعطي عدداً صحيحاً وأنواع التفكير المخفقة ومسار معالجة بلا نجاح أو رسوب؛ يبقى ما هو خارج نطاق النظام: بنك أسئلة موسوم صراحةً بالمستوى، ومحتوى امتحان منفصل لكل من ISO 9712 وASNT SNT-TC-1A، والتحقق بمُقيِّم.',
    gapEn:
      'Each of the eight specialties now has an independent exam per level (foundation/application/analysis) built deterministically from existing questions by the declared thinking-type classification, reporting a correct count, the missed thinking types and a remediation path with no pass or fail; what remains outside this system is an item bank explicitly tagged by level, exam content separated for ISO 9712 and ASNT SNT-TC-1A, and assessor verification.',
    sources: [
      { ref: 'ISO 9712 (levels 1–3 — تعليمي فقط)', roleAr: 'هيكل المستويات للتطوير التعليمي لا للتأهيل' },
      { ref: 'ASNT SNT-TC-1A', roleAr: 'إطار صاحب العمل — يُشرح منفصلاً عن ISO 9712' },
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'مستويات أسئلة التدريب' },
    ],
    resources: [
      quiz('curriculum:mod_api_2_vessels_tanks'),
      quiz('nde_ed:ut-calibration'),
      quiz('knowledge:rbi'),
      { kind: 'path', id: 'competency-framework', status: 'existing', noteAr: 'مصفوفة أهداف الكفاءة موسومة بمستويات تمهيدي/تطبيق/تحليل' },
      { kind: 'path', id: 'level-exams', status: 'existing', noteAr: 'امتحان مستقل لكل تخصص × مستوى، مبني حتمياً من الأسئلة القائمة بلا نجاح/رسوب' },
      planned('exam', 'exam-discipline-levels', 'بنك أسئلة موسوم صراحةً بالمستوى ومحتوى منفصل لـ ISO 9712 وASNT SNT-TC-1A بمُقيِّم'),
    ],
  },
  {
    id: 'asm-decision-questions',
    track: 'assessment',
    disciplineId: 'core_foundations',
    topicAr: 'أسئلة تفسير وتحليل واتخاذ قرار بجانب أسئلة الحفظ',
    topicEn: 'Interpretation, analysis and decision questions alongside recall questions',
    status: 'partial',
    priority: 'medium',
    phase: 'phase4',
    gapAr:
      'صار التصنيف معمّماً على بنوك الأسئلة الأربعة القائمة (NDE-Ed، وحدات المناهج الثمانية، دروس المعرفة، مقالات الموسوعة) بتقرير حي يفرّق بين وسم صريح وتصنيف آلي معلن ويقيس ذكر الكود والإصدار؛ يبقى وسم الصعوبة الصريح لكل البنوك وإلزام الكود والإصدار في كل إجابة صحيحة مخططين، ولا يُقرأ من التصنيف الآلي حكم على أي سؤال.',
    gapEn:
      'Classification now spans all four live question banks (NDE-Ed, eight-curriculum modules, knowledge lessons, encyclopedia articles) with a live report separating explicit tags from declared heuristic classification and measuring code plus edition citation; explicit difficulty tagging for every bank and requiring code + edition in every correct answer remain planned, and the heuristic classification passes no judgement on any question.',
    sources: [
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'تصميم أسئلة التدريب' },
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'أسئلة تحليل الخطأ والقرار' },
    ],
    resources: [
      quiz('curriculum:mod_weld_2_codes'),
      quiz('curriculum:mod_qaqc_3_arbitration'),
      { kind: 'path', id: 'competency-framework', status: 'existing', noteAr: 'تقرير تغطية وسم الأسئلة (نوع التفكير × الصعوبة) من البيانات الحية' },
      { kind: 'path', id: 'question-taxonomy', status: 'existing', noteAr: 'تصنيف الأسئلة عبر البنوك الأربعة: نوع التفكير × ذكر الكود والإصدار (وسم صريح مقابل آلي معلن)' },
      planned('dataset', 'data-question-taxonomy', 'تصنيف بنك الأسئلة: نوع التفكير × الصعوبة × الكود'),
    ],
  },
  {
    id: 'asm-performance-log',
    track: 'assessment',
    disciplineId: 'core_foundations',
    topicAr: 'سجل أداء يوضح نقاط ضعف المتعلم بدل الدرجة النهائية فقط',
    topicEn: 'Learner performance log exposing weak points instead of a final score only',
    status: 'partial',
    priority: 'medium',
    phase: 'phase4',
    gapAr:
      'أُنشئ سجل أداء محلي يسجّل نتيجة كل سؤال في كل محاولة ويصنّفها إلى مفهوم/حساب/كود/إجراء ثم يقترح معالجة من موارد قائمة بمرجع واحد؛ يبقى تصدير السجل كتقرير موثق قابل للمشاركة وربطه بمقيم مخططاً، والسجل محلي وغير مُزامن ولا يُعد سجلاً موثقاً.',
    gapEn:
      'A local performance log now records every question outcome per attempt, classifies it as concept/calculation/code/procedure and prescribes remediation from existing resources with one canonical reference; exporting it as a shareable audited report and tying it to an assessor remain planned, and the log stays local, unsynced and non-audited.',
    sources: [
      { ref: 'ISO/IEC 17025:2017 §7.2 (competence records)', roleAr: 'نموذج سجلات الكفاءة والتقييم' },
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'سجلات تقدم المتدرب' },
    ],
    resources: [
      { kind: 'path', id: 'performance-remediation', status: 'existing', noteAr: 'سجل أداء مصنَّف بمعالجة مقترحة (مفهوم/حساب/كود/إجراء) فوق موارد قائمة' },
      planned('dataset', 'data-performance-remediation', 'سجل أداء وتحليل فجوات ومعالجة مقترحة'),
    ],
  },
];

/* ------------------------------------------------------------------ */
/* الجامعة الروبوتية — تعميق المحتوى داخل الأقسام الحالية              */
/* ------------------------------------------------------------------ */

interface UniversitySeed {
  departmentId: string;
  nameAr: string;
  nameEn: string;
  gapAr: string;
  priority: CoveragePriority;
  phase: CoveragePhase;
  sources: CoverageSource[];
}

const UNIVERSITY_SEEDS: UniversitySeed[] = [
  {
    departmentId: 'science',
    nameAr: 'العلوم الأساسية والتطبيقية',
    nameEn: 'Basic & applied sciences',
    gapAr: 'سجلان تأسيسيان فقط؛ يحتاج كتب ودروس ومراجع وواجبات ومسارات متدرجة في الفيزياء والكيمياء والعلوم التطبيقية للتفتيش.',
    priority: 'high',
    phase: 'phase2',
    sources: [
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'الإطار العلمي لمناهج NDT' },
      { ref: 'ASM Handbook Vol. 2', roleAr: 'العلوم التطبيقية للمواد' },
    ],
  },
  {
    departmentId: 'engineering',
    nameAr: 'الهندسة',
    nameEn: 'Engineering',
    gapAr: 'سجلان فقط؛ يحتاج مسارات هندسية (تصميم، إنشاءات، طاقة) تربط العلم بالتطبيق الصناعي بكتب ودروس وتمارين.',
    priority: 'high',
    phase: 'phase2',
    sources: [
      { ref: 'ASME BPVC / ASME B31', roleAr: 'الإطار الهندسي المعمول' },
      { ref: 'ISO 9001:2015', roleAr: 'هندسة الجودة والعمليات' },
    ],
  },
  {
    departmentId: 'mathematics',
    nameAr: 'الرياضيات',
    nameEn: 'Mathematics',
    gapAr: 'سجلان فقط؛ يحتاج مسارات: مثلثات ومتجهات للموجات، إحصاء للقرار، تفاضل وتكامل للحسابات، وطرق عددية للتفسير.',
    priority: 'high',
    phase: 'phase2',
    sources: [
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'تحليل الخطأ وعدم اليقين' },
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'المتطلبات الرياضية في التدريب' },
    ],
  },
  {
    departmentId: 'algebra',
    nameAr: 'الجبر والرياضيات التطبيقية',
    nameEn: 'Algebra & applied mathematics',
    gapAr: 'سجلان فقط؛ يحتاج تمارين مربوطة بحسابات UT/RT (سنيل، انتشار، توقيت) وRBI (احتمالات) بدل جبر منفصل.',
    priority: 'medium',
    phase: 'phase2',
    sources: [
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'جبر الخطأ والاحتمالات' },
      { ref: 'API 581 (PoF)', roleAr: 'حسابات الاحتمالات التطبيقية' },
    ],
  },
  {
    departmentId: 'materials',
    nameAr: 'علوم المواد والمعادن واللحام',
    nameEn: 'Materials, metallurgy & welding',
    gapAr: 'سجلان فقط؛ وهو القلب العلمي لثلاثة تخصصات (مواد/PWHT/لحام) — يحتاج كتب ودروس ومخططات أطور وتمارين ميتالورجية متدرجة.',
    priority: 'critical',
    phase: 'phase2',
    sources: [
      { ref: 'ASM Handbook Vol. 2/4/6', roleAr: 'المواد والسبائك والمعالجة' },
      { ref: 'ASME Sec IX / AWS D1.1', roleAr: 'اللحام وتأهيله' },
    ],
  },
  {
    departmentId: 'construction',
    nameAr: 'الإنشاء والتركيب الصناعي',
    nameEn: 'Industrial construction & erection',
    gapAr: 'سجلان فقط؛ يحتاج مسارات تركيب ورفع وشد وتثبيت وفحوصات التغطية الإنشائية بربط الأكواد بالتطبيق الميداني.',
    priority: 'medium',
    phase: 'phase3',
    sources: [
      { ref: 'AWS D1.1 / EN 1090', roleAr: 'التنفيذ الإنشائي' },
      { ref: 'ASME B31.3', roleAr: 'تركيب الأنابيب' },
    ],
  },
  {
    departmentId: 'standards',
    nameAr: 'الأكواد والمعايير',
    nameEn: 'Codes & standards',
    gapAr: 'سجلان فقط؛ يحتاج مكتبة أكواد موصوفة (نطاق/إصدار/بند/سياق تطبيق) تغذي صفوف المصفوفة وتمنع الخلط بين الأنظمة.',
    priority: 'critical',
    phase: 'phase2',
    sources: [
      { ref: 'ISO/IEC Directives (Structures)', roleAr: 'بناء المعايير الدولية' },
      { ref: 'ASME/API/AWS/ISO — لكل منها نطاقه', roleAr: 'فهرس الأكواد وحدود كل نظام' },
    ],
  },
  {
    departmentId: 'hse',
    nameAr: 'السلامة والصحة المهنية والبيئة',
    nameEn: 'HSE',
    gapAr: 'سجلان فقط؛ يحتاج وحدات سلامة الإشعاع والكيمياء والارتفاع والعملية بربط مباشر بمقررات الفحص الميدانية.',
    priority: 'high',
    phase: 'phase3',
    sources: [
      { ref: 'IAEA SSG-11', roleAr: 'الوقاية الإشعاعية في التصوير' },
      { ref: 'ISO 45001:2018', roleAr: 'نظم إدارة الصحة والسلامة' },
    ],
  },
  {
    departmentId: 'nde',
    nameAr: 'الفحص والاختبار غير الإتلافي',
    nameEn: 'Nondestructive testing',
    gapAr: 'سجلان فقط رغم أنه القلب التطبيقي؛ يحتاج ربطاً منظماً بالكتب السبعة عشرة والسنين التدريبية والمحاكيات بدل سجلين موجزين.',
    priority: 'critical',
    phase: 'phase2',
    sources: [
      { ref: 'ISO 9712 / ASNT SNT-TC-1A', roleAr: 'إطارا التأهيل — يُشرحان منفصلين' },
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'دليل المناهج التدريبية' },
    ],
  },
  {
    departmentId: 'programming',
    nameAr: 'البرمجة والحاسوب والذكاء الاصطناعي',
    nameEn: 'Programming, computing & AI',
    gapAr: 'سجلان فقط؛ يحتاج مسارات معالجة إشارات وصور، أنظمة مدمجة للأجهزة، ونماذج تفسير مدعومة بالبيانات بربطها بلابرات الموقع.',
    priority: 'medium',
    phase: 'phase3',
    sources: [
      { ref: 'ISO/IEC/IEEE 25010 (system quality)', roleAr: 'جودة الأنظمة البرمجية' },
      { ref: 'ISO/IEC 17025 §7 (data integrity)', roleAr: 'سلامة البيانات العلمية' },
    ],
  },
  {
    departmentId: 'pr',
    nameAr: 'العلاقات العامة',
    nameEn: 'Public relations',
    gapAr: 'سجلان فقط؛ يحتاج مسارات تواصل فنّي داخلي وخارجي مربوطة بمتطلبات السلامة وإبلاغ النتائج الفنية.',
    priority: 'medium',
    phase: 'phase4',
    sources: [
      { ref: 'ISO 45001:2018 §7.4', roleAr: 'الاتصال والاستشارة في السلامة' },
      { ref: 'ISO 9001:2015 §7.4', roleAr: 'الاتصال الداخلي والخارجي للجودة' },
    ],
  },
  {
    departmentId: 'marketing',
    nameAr: 'التسويق الصناعي',
    nameEn: 'Industrial marketing',
    gapAr: 'سجلان فقط؛ يحتاج مسارات عرض الخدمات الفنية ومواصفات العقود وربط RFQ بقدرات الفحص الفعلية.',
    priority: 'medium',
    phase: 'phase4',
    sources: [
      { ref: 'ISO 9001:2015 §8.2', roleAr: 'متطلبات المنتج/الخدمة للعميل' },
      { ref: 'EN 10204', roleAr: 'ربط العرض بشهادات المطابقة' },
    ],
  },
];

const UNIVERSITY_ROWS: CoverageRow[] = UNIVERSITY_SEEDS.map((seed) => ({
  id: `uni-${seed.departmentId}`,
  track: 'university' as const,
  disciplineId: 'robotic_university',
  topicAr: `قسم ${seed.nameAr} — تعميق المحتوى داخل القسم الحالي`,
  topicEn: `Department: ${seed.nameEn} — deepen content inside the existing department`,
  status: 'partial' as const,
  priority: seed.priority,
  phase: seed.phase,
  gapAr: seed.gapAr,
  gapEn:
    'Only two seed records exist; expand with books, lessons, references, homework, tests and graded pathways inside the same department — not by adding departments.',
  sources: seed.sources,
  resources: [
    { kind: 'seed' as const, id: seed.departmentId, status: 'existing' as const, noteAr: 'سجلان تأسيسيان في SEED_KNOWLEDGE' },
    planned('book', `uni-book-${seed.departmentId}`, 'كتاب القسم المخطط'),
    planned('nde-ed', `uni-course-${seed.departmentId}`, 'مقرر القسم المخطط'),
    planned('simulator', `exp-${seed.departmentId}-lab`, 'معمل القسم المخطط'),
    planned('quiz', `uni-exam-${seed.departmentId}`, 'اختبار القسم المخطط'),
  ],
}));

/* ------------------------------------------------------------------ */

export const ACADEMY_COVERAGE_MATRIX: CoverageRow[] = [
  ...GOVERNANCE_ROWS,
  ...FOUNDATION_ROWS,
  ...METHOD_ROWS,
  ...ADVANCED_METHOD_ROWS,
  ...INDUSTRIAL_ROWS,
  ...ASSESSMENT_ROWS,
  ...UNIVERSITY_ROWS,
];

export const COVERAGE_PHASE_LABELS: Record<CoveragePhase, { ar: string; en: string }> = {
  phase1: { ar: 'المرحلة 1 — تصحيح الثقة العلمية', en: 'Phase 1 — scientific confidence' },
  phase2: { ar: 'المرحلة 2 — استكمال العلوم الأساسية', en: 'Phase 2 — foundational sciences' },
  phase3: { ar: 'المرحلة 3 — تعميق المناهج المهنية', en: 'Phase 3 — professional depth' },
  phase4: { ar: 'المرحلة 4 — تحويل المعرفة إلى كفاءة', en: 'Phase 4 — knowledge to competence' },
};

export const COVERAGE_STATUS_LABELS: Record<CoverageStatus, { ar: string; en: string }> = {
  present: { ar: 'موجود', en: 'Present' },
  partial: { ar: 'جزئي', en: 'Partial' },
  missing: { ar: 'ناقص', en: 'Missing' },
  planned: { ar: 'مخطط', en: 'Planned' },
  blocked: { ar: 'محظور نشراً حتى المراجعة', en: 'Publication-blocked' },
};

export function coverageByPhase(phase: CoveragePhase): CoverageRow[] {
  return ACADEMY_COVERAGE_MATRIX.filter((row) => row.phase === phase);
}

export function coverageByTrack(track: CoverageTrack): CoverageRow[] {
  return ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === track);
}

export function coverageByDiscipline(disciplineId: string): CoverageRow[] {
  return ACADEMY_COVERAGE_MATRIX.filter((row) => row.disciplineId === disciplineId);
}

/** فجوات الأولوية الحرجة (أو المحجوزة) التي تُسبق أي توسع عددي. */
export function criticalGaps(): CoverageRow[] {
  return ACADEMY_COVERAGE_MATRIX.filter(
    (row) => row.priority === 'critical' && row.status !== 'present',
  );
}

/** كل معرّف كتاب مذكور في المصفوفة (مع أرقام الصفحات المستهدفة وحالته). */
export function matrixBookReferences(): Array<{
  bookId: string;
  status: 'existing' | 'planned';
  pageNumber?: number;
}> {
  const refs: Array<{ bookId: string; status: 'existing' | 'planned'; pageNumber?: number }> = [];
  ACADEMY_COVERAGE_MATRIX.forEach((row) => {
    row.resources
      .filter((resource) => resource.kind === 'book')
      .forEach((resource) =>
        refs.push({ bookId: resource.id, status: resource.status, pageNumber: resource.pageNumber }),
      );
  });
  return refs;
}

/** كل محاكي مذكور في المصفوفة بحالته. */
export function matrixSimulatorReferences(): Array<{ id: string; status: 'existing' | 'planned' }> {
  const refs: Array<{ id: string; status: 'existing' | 'planned' }> = [];
  ACADEMY_COVERAGE_MATRIX.forEach((row) => {
    row.resources
      .filter((resource) => resource.kind === 'simulator')
      .forEach((resource) => refs.push({ id: resource.id, status: resource.status }));
  });
  return refs;
}

/** صفوف مرتبطة بسجل المراجعة الفنية. */
export function governanceRows(): CoverageRow[] {
  return coverageByTrack('governance');
}
