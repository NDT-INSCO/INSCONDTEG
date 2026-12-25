/**
 * المقرر المركزي للعلوم الهندسية وعلوم المواد للتفتيش — Central Foundations Curriculum.
 *
 * تنفيذ المرحلة الثانية من خطة التطوير: مقرر مركزي واحد للعلوم الأساسية الستة
 * ترتبط به المناهج الثمانية بدل إعادة شرح المبادئ في كل تخصص.
 *
 * قواعد هذا الملف (ملتزمة بتوجيهات التطوير):
 * - لا صفحات ولا محاكيات جديدة: كل وحدة تربط موارد موجودة فعلاً في المستودع
 *   (كتب صفحةً صفحة، دروس NDE-Ed، دروس مكتبة المعرفة، محاكيات، اختبارات،
 *   وأقسام الجامعة الروبوتية) بمرجع علمي واحد (canonical) لكل مفهوم،
 *   والبقية روابط مساندة تشير ولا تنسخ.
 * - لا حدود قبول رقمية ولا توسع عددي: النصوص وصفية، وأي قرار قبول يُقرأ من
 *   الكود وإصداره ومواصفة المشروع.
 * - الصفحات المحجوزة في سجل المراجعة الفنية تُربط مع وسم حظرها الصريح
 *   (gatedRegisterId) ولا تُقدَّم كمرجع معتمد للقبول.
 * - ISO 9712 وASNT SNT-TC-1A يُشرحان كنظامين منفصلين، وهذا المقرر لا يمنح
 *   أياً منهما.
 * - ما لا يوجد له مورد قائم يُعلَّم planned بوضوح ولا يُقدَّم كموجود.
 */

import { ACADEMY_COVERAGE_MATRIX, type CoverageRow } from './academyCoverageMatrix';
import { reviewEntryFor } from './academicReviewRegister';
import { ENGINEERING_DISCIPLINES } from './academyCurriculum';
import { NDT_TEXTBOOK_MANIFEST } from './ndeTextbookManifest';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from './ndeEd';
import { KNOWLEDGE_LESSONS } from './academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from './lessonSimulatorMap';
import { UNIVERSITY_DEPARTMENTS } from './university';

export const FOUNDATIONS_CURRICULUM_ID = 'foundations-core';

/** نص ثنائي اللغة. */
export interface FoundationText {
  ar: string;
  en: string;
}

export type FoundationLinkKind = 'book' | 'nde-ed' | 'knowledge' | 'simulator' | 'quiz' | 'university';

export interface FoundationLink {
  kind: FoundationLinkKind;
  id: string;
  /** للكتب: رقم الصفحة المستهدفة (وجودها يُتحقق منه في الاختبارات). */
  pageNumber?: number;
  /** المرجع العلمي الواحد لهذا المفهوم داخل الوحدة. */
  canonical?: boolean;
  /** معرّف بوابة المراجعة عندما يكون الهدف صفحة محجوزة النشر الفني. */
  gatedRegisterId?: string;
  labelAr: string;
  labelEn: string;
}

export type FoundationCoverage = 'covered' | 'partial' | 'planned';

export interface FoundationModule {
  id: string;
  titleAr: string;
  titleEn: string;
  /** ما الذي يربطه هذا الدرس التأسيسي — النص الجامع الذي لا يُعاد في التخصصات. */
  purposeAr: string;
  purposeEn: string;
  outcomesAr: string[];
  outcomesEn: string[];
  links: FoundationLink[];
  coverage: FoundationCoverage;
  /** مطلوبة عندما يكون الدرس مخططاً بلا مورد قائم. */
  noteAr?: string;
  noteEn?: string;
  /** مرجع مدمج داخل هذا الملف نفسه (مصفوفة الخاصية ← الطريقة). */
  embeddedReference?: 'property-method-matrix';
}

export interface FoundationUnit {
  /** مطابق لمعرّف صف المصفوفة في مسار foundations. */
  id: string;
  titleAr: string;
  titleEn: string;
  pathwayAr: string;
  pathwayEn: string;
  goalAr: string;
  goalEn: string;
  /** المصادر العلمية الحاكمة للمسار (كما في مصفوفة التغطية). */
  sources: { ref: string; roleAr: string }[];
  modules: FoundationModule[];
  /** أقسام الجامعة الروبوتية الداعمة (أقسام قائمة فقط). */
  universityDepartmentIds: string[];
  limitsAr: string;
  limitsEn: string;
}

export interface PropertyMethodRow {
  id: string;
  propertyAr: string;
  propertyEn: string;
  /** رموز الطرق كما تُعرض؛ يُتحقق منها مقابل قائمة معروفة. */
  methods: string[];
  rationaleAr: string;
  rationaleEn: string;
  canonical: { kind: 'nde-ed' | 'knowledge' | 'simulator'; id: string };
  limitsAr: string;
  limitsEn: string;
}

export interface DisciplineFoundationLink {
  unitId: string;
  relevanceAr: string;
  relevanceEn: string;
}

const t = (ar: string, en: string): FoundationText => ({ ar, en });

/** بيان حدود المقرر — يظهر في الواجهة وتتحقق الاختبارات من صياغته. */
export const FOUNDATIONS_LIMITS: FoundationText = t(
  'هذا المقرر تنظيم تعليمي ذاتي لموارد قائمة، ولا يمنح تأهيلاً وفق ISO 9712 (نظام مركزي بشهادة طرف ثالث) ولا اعتماداً وفق ASNT SNT-TC-1A (برنامج تأهيل صاحب العمل)؛ كلاهما إطار مهني منفصل يُشرح في موضعه. لا يتضمن المقرر أي حدود قبول رقمية — قرارات القبول تُقرأ من الكود وإصداره ومواصفة المشروع، والصفحات المحجوزة في سجل المراجعة الفنية تُعرض موسومة بحظرها ولا تُعتمد لقرار.',
  'This curriculum is a self-study organisation of existing resources. It grants no qualification under ISO 9712 (central scheme with third-party certification) and no employer-based certification under ASNT SNT-TC-1A; each is a separate professional framework explained in its own place. The curriculum carries no numeric acceptance limits — acceptance decisions are read from the governing code, its edition and the project specification, and pages blocked in the technical review register are shown with their block, never relied upon for a decision.',
);

export const FOUNDATION_UNITS: FoundationUnit[] = [
  /* ------------------------------------------------------------------ */
  /* 1) علم المواد                                                       */
  /* ------------------------------------------------------------------ */
  {
    id: 'fnd-materials-science',
    titleAr: 'علم المواد',
    titleEn: 'Materials science',
    pathwayAr: 'بنية بلورية ← خواص ميكانيكية ← سبائك ومعالجة ← اختيار هندسي',
    pathwayEn: 'Crystal structure → mechanical properties → alloys & treatment → engineering selection',
    goalAr:
      'مسار تأسيسي متدرج واحد لعلم المواد يسبق كل التخصصات: يفهم المفتش لماذا تستجيب المادة لكل طريقة فحص كما تستجيب، بدل إعادة شرح البنية والخواص في كل منهج.',
    goalEn:
      'One graded materials-science track preceding every specialty: the inspector understands why a material responds to each NDT method the way it does, instead of re-explaining structure and properties inside every programme.',
    sources: [
      { ref: 'ASM Handbook Vol. 2 (Properties & Selection)', roleAr: 'الخواص واختيار المواد المرجعي' },
      { ref: 'ASTM E8/E8M', roleAr: 'قياس الخواص الميكانيكية القياسية' },
      { ref: 'ASTM A370', roleAr: 'اختبارات المنتجات الفولاذية' },
    ],
    universityDepartmentIds: ['materials', 'science'],
    limitsAr:
      'الخواص تُذاكر كمفاهيم وعلاقات؛ أي حد صلادة أو متانة في التطبيق يُقرأ من الكود والإصدار ومواصفة المادة، وصفحة PWHT في كتاب المواد محجوزة للمراجعة الفنية وتُعرض موسومة بذلك.',
    limitsEn:
      'Properties are taught as concepts and relationships; any applied hardness or toughness limit is read from the code, edition and material specification, and the PWHT page in the Materials book is publication-blocked and shown as such.',
    modules: [
      {
        id: 'mat-structure',
        titleAr: 'البنية البلورية والأطوار',
        titleEn: 'Crystal structure and phases',
        purposeAr:
          'يربط الشبكات البلورية ومراحل تحول الصلب (أوستنيت، فيريت، مارتنسيت) بما يراه المفتش فعلاً: البنية المجهرية تحدد الخواص واستجابة المادة للفحص والمعالجة.',
        purposeEn:
          'Links crystal lattices and steel transformation phases (austenite, ferrite, martensite) to what the inspector actually meets: microstructure governs properties and the material response to inspection and treatment.',
        outcomesAr: [
          'تمييز الأطوار الأساسية في الفولاذ وأثر كل طور على الخواص.',
          'ربط البنية المجهرية بسلوك المادة أثناء الفحص وفي الخدمة.',
        ],
        outcomesEn: [
          'Distinguish the principal phases in steel and each phase’s effect on properties.',
          'Connect microstructure to material behaviour during inspection and in service.',
        ],
        links: [
          { kind: 'book', id: 'book-materials', pageNumber: 1, canonical: true, labelAr: 'كتاب المواد ص1 — الشبكات البلورية ومراحل تحول الصلب', labelEn: 'Materials book p1 — crystal lattices and steel transformation phases' },
          { kind: 'knowledge', id: 'materials', labelAr: 'درس مكتبة المعرفة — علم المعادن والبنية المجهرية', labelEn: 'Knowledge lesson — metallurgy & microstructure' },
        ],
        coverage: 'covered',
      },
      {
        id: 'mat-properties',
        titleAr: 'الخواص الميكانيكية وطرق قياسها',
        titleEn: 'Mechanical properties and their standard measurement',
        purposeAr:
          'يربط الشد والصلادة والمتانة بطرق قياسها القياسية وبما تعنيه نتيجة الاختبار للمفتش: الخاصية المقاسة مشروطة بطريقة قياسها وشروطها، وليست رقماً مجرداً يُنقل بين السياقات.',
        purposeEn:
          'Ties tensile, hardness and toughness to their standard measurement methods and to what a result means for the inspector: a measured property is conditional on its method and conditions, not a bare number transplanted between contexts.',
        outcomesAr: [
          'تفسير نتائج الشد والصلادة ضمن شروط الاختبار القياسية.',
          'التمييز بين خاصية المادة وحد القبول الذي يضعه الكود للتطبيق.',
        ],
        outcomesEn: [
          'Interpret tensile and hardness results within standard test conditions.',
          'Separate a material property from the acceptance limit a code sets for the application.',
        ],
        links: [
          { kind: 'knowledge', id: 'materials', canonical: true, labelAr: 'درس مكتبة المعرفة — التبريد والصلادة والمتانة', labelEn: 'Knowledge lesson — cooling, hardness and toughness' },
          { kind: 'book', id: 'book-materials', pageNumber: 2, labelAr: 'كتاب المواد ص2 — معمل مخطط طور الحديد والكربون', labelEn: 'Materials book p2 — iron–carbon phase-diagram lab' },
        ],
        coverage: 'partial',
        noteAr: 'لا يوجد درس NDE-Ed مستقل للخواص الميكانيكية بعد؛ المقرر التأسيسي الموسع nde-materials-foundations ما زال مخططاً في مصفوفة التغطية.',
        noteEn: 'No dedicated NDE-Ed lesson for mechanical properties yet; the wider nde-materials-foundations course remains planned in the coverage matrix.',
      },
      {
        id: 'mat-alloys-treatment',
        titleAr: 'السبائك والمعالجة الحرارية',
        titleEn: 'Alloys and heat treatment',
        purposeAr:
          'يربط تركيب السبيكة ودورة المعالجة الحرارية بالبنية الناتجة وخواصها، ويميز بين الفهم الميتالورجي العام وبين شروط PWHT التي يحددها الكود والإصدار لكل مادة وسماكة.',
        purposeEn:
          'Connects alloy composition and heat-treatment cycles to the resulting structure and properties, and separates general metallurgical understanding from PWHT conditions set by code and edition for each material and thickness.',
        outcomesAr: [
          'ربط السبيكة ودورة المعالجة بالبينة والخواص الناتجة.',
          'تمييز الشرح الميتالورجي العام عن شروط الكود الملزمة للمعالجة.',
        ],
        outcomesEn: [
          'Relate alloy and treatment cycle to resulting structure and properties.',
          'Separate general metallurgical explanation from binding code conditions for treatment.',
        ],
        links: [
          { kind: 'book', id: 'book-materials', pageNumber: 2, canonical: true, labelAr: 'كتاب المواد ص2 — مخطط الأطوار ومراحل المعالجة الحرارية', labelEn: 'Materials book p2 — phase diagram and heat-treatment stages' },
          { kind: 'simulator', id: 'exp-materials-phase-lab', labelAr: 'معمل الأطوار والمعالجة الحرارية', labelEn: 'Phases & heat-treatment lab' },
          { kind: 'book', id: 'book-materials', pageNumber: 6, gatedRegisterId: 'rev-materials-pwht', labelAr: 'كتاب المواد ص6 — أسس PWHT (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Materials book p6 — PWHT basics (page blocked pending technical review)' },
        ],
        coverage: 'partial',
        noteAr: 'صفحة PWHT محجوزة حتى توقيع المراجع الفني؛ تُقرأ كمفهوم تأسيسي ولا تُستخدم وصفةً تشغيلية.',
        noteEn: 'The PWHT page stays blocked until specialist sign-off; it is read as foundational concept, never as an operating recipe.',
      },
      {
        id: 'mat-selection',
        titleAr: 'الاختيار الهندسي للمواد',
        titleEn: 'Engineering material selection',
        purposeAr:
          'يربط اختيار المادة بظروف الخدمة وآليات التلف المتوقعة وبقرارات الفحص اللاحقة: اختيار المادة قرار هندسي يسبق الفحص ويحدد ما يمكن كشفه وكيف.',
        purposeEn:
          'Connects material selection to service conditions, expected damage mechanisms and later inspection decisions: selection is an engineering decision that precedes inspection and shapes what can be detected and how.',
        outcomesAr: [
          'ربط ظروف الخدمة بآليات التلف المرجّحة للمادة المختارة.',
          'شرح أثر اختيار المادة على خطة الفحص اللاحقة.',
        ],
        outcomesEn: [
          'Relate service conditions to the likely damage mechanisms of the chosen material.',
          'Explain how material selection shapes the subsequent inspection plan.',
        ],
        links: [
          { kind: 'university', id: 'materials', canonical: true, labelAr: 'قسم علوم المواد والمعادن واللحام — السجلات التأسيسية', labelEn: 'Materials, metallurgy & welding department — foundation records' },
          { kind: 'book', id: 'book-materials', pageNumber: 5, gatedRegisterId: 'rev-materials-cui', labelAr: 'كتاب المواد ص5 — آليات التلف في الخدمة (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Materials book p5 — in-service damage mechanisms (page blocked pending technical review)' },
        ],
        coverage: 'partial',
        noteAr: 'مرجع الاختيار التفصيلي ASM Vol. 2 خارج المستودع؛ يُستشهد به اسمًا ولا يُنقل محتواه، والسجلات التأسيسية في قسم المواد هي المرجع الداخلي الحالي.',
        noteEn: 'The detailed selection reference (ASM Vol. 2) is outside the repository; it is cited by name, not copied, and the materials department foundation records are the current internal reference.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 2) عمليات التصنيع                                                   */
  /* ------------------------------------------------------------------ */
  {
    id: 'fnd-manufacturing-processes',
    titleAr: 'عمليات التصنيع وعيوبها',
    titleEn: 'Manufacturing processes & defects',
    pathwayAr: 'عملية التصنيع ← العيب الناتج ← طريقة الكشف المناسبة ← قرار المفتش',
    pathwayEn: 'Manufacturing process → resulting flaw → suitable NDT method → inspector decision',
    goalAr:
      'ربط كل عيب بعملية التصنيع التي أنتجته — سباكة، درفلة، تشكيل، لحام — بدل سرد العيوب قائمةً مجردة، لأن توقع العيب يبدأ من معرفة العملية.',
    goalEn:
      'Ties every flaw to the manufacturing process that produced it — casting, rolling, forming, welding — instead of listing flaws in the abstract, because anticipating a flaw starts from knowing the process.',
    sources: [
      { ref: 'ASM Handbook Vol. 14B (Forging & Forming)', roleAr: 'عمليات التشكيل وعيوبها' },
      { ref: 'ISO 9001:2015 §8.5', roleAr: 'التحكم في الإنتاج وشروط التصنيع' },
      { ref: 'ASTM A370', roleAr: 'اختبارات مخرجات العمليات' },
    ],
    universityDepartmentIds: ['engineering', 'materials'],
    limitsAr:
      'الوحدة تربط العيب بمصنعه كفهم تأسيسي؛ قبول العيب نفسه يخضع للكود والإجراء المعتمد، ولا يتضمن هذا المسار أي حدود قبول.',
    limitsEn:
      'The unit links flaws to their producing process as foundational understanding; acceptance of any flaw follows the governing code and procedure, and this track carries no acceptance limits.',
    modules: [
      {
        id: 'mfg-casting-forming',
        titleAr: 'عيوب السباكة والدرفلة والتشكيل',
        titleEn: 'Casting, rolling and forming defects',
        purposeAr:
          'يربط الانكماش والصفائحية والتطبق بعمليات السباكة والدرفلة التي تنتجها، ويبدأ من التصنيف القائم في كتاب المواد بدل إنشاء تصنيف مكرر.',
        purposeEn:
          'Links shrinkage, lamination and forging laps to the casting and rolling processes that produce them, starting from the existing classification in the Materials book rather than duplicating it.',
        outcomesAr: [
          'ربط كل عيب تشكيلي بالعملية التي أنتجته وموضعه المرجح.',
          'اختيار عائلة طرق الفحص المناسبة لهندسة العيب وموقعه.',
        ],
        outcomesEn: [
          'Connect each forming defect to its producing process and likely location.',
          'Choose the NDT method family suited to the flaw’s geometry and position.',
        ],
        links: [
          { kind: 'book', id: 'book-materials', pageNumber: 3, canonical: true, labelAr: 'كتاب المواد ص3 — تصنيف العيوب المتأصلة والتشكيلية', labelEn: 'Materials book p3 — inherent and forming defect classification' },
          { kind: 'university', id: 'engineering', labelAr: 'قسم الهندسة — السجلات التأسيسية', labelEn: 'Engineering department — foundation records' },
        ],
        coverage: 'partial',
      },
      {
        id: 'mfg-welding-processes',
        titleAr: 'اللحام كعملية تصنيع',
        titleEn: 'Welding as a manufacturing process',
        purposeAr:
          'يعامل اللحام عمليةَ تصنيع لها عيوبها المميزة (شروخ الهيدروجين، نقص الانصهار، نقص التغلغل)، ويحيل التصنيف التفصيلي لعيوب اللحام إلى مرجعه الواحد في كتاب الأكواد بدل تكراره هنا.',
        purposeEn:
          'Treats welding as a manufacturing process with its characteristic flaws (hydrogen cracks, lack of fusion, lack of penetration), and defers detailed weld-flaw classification to its single reference in the Codes book instead of repeating it here.',
        outcomesAr: [
          'ربب عيوب اللحام المميزة بظروف العملية التي تنشئها.',
          'الانتقال من هذا التمهيد إلى مرجع تصنيف عيوب اللحام دون إعادة شرحه.',
        ],
        outcomesEn: [
          'Relate characteristic weld flaws to the process conditions that create them.',
          'Move from this primer to the weld-flaw classification reference without re-explaining it.',
        ],
        links: [
          { kind: 'book', id: 'book-materials', pageNumber: 4, canonical: true, labelAr: 'كتاب المواد ص4 — شروخ الهيدروجين ونقص الانصهار ونقص التغلغل', labelEn: 'Materials book p4 — hydrogen cracks, lack of fusion and penetration' },
          { kind: 'book', id: 'book-welding-codes', pageNumber: 2, labelAr: 'كتاب أكواد اللحام ص2 — التصنيف التفصيلي لعيوب اللحام (المرجع الواحد)', labelEn: 'Welding Codes book p2 — detailed weld discontinuity classification (single reference)' },
          { kind: 'knowledge', id: 'wps', labelAr: 'درس مكتبة المعرفة — WPS وتأهيل الإجراء', labelEn: 'Knowledge lesson — WPS and procedure qualification' },
        ],
        coverage: 'covered',
      },
      {
        id: 'mfg-machining',
        titleAr: 'عيوب التشغيل على البارد',
        titleEn: 'Machining and cold-forming defects',
        purposeAr:
          'يغطي عيوب التشغيل الآلي والقطع والتشكيل على البارد (علامات التشغيل، شروخ الطحن) وعلاقتها بطريقة الكشف السطحي.',
        purposeEn:
          'Covers machining, cutting and cold-forming defects (tool marks, grinding cracks) and their relation to surface NDT methods.',
        outcomesAr: ['تمييز عيوب التشغيل السطحية عن العيوب التشكيلية المتأصلة.'],
        outcomesEn: ['Distinguish surface machining defects from inherent forming defects.'],
        links: [],
        coverage: 'planned',
        noteAr: 'لا توجد صفحة أو درس قائم يربط عيوب التشغيل بالعملية بعد؛ يُنفّذ ضمن مقرر عمليات التصنيع المخطع دون إضافة صفحات في هذه المرحلة.',
        noteEn: 'No existing page or lesson links machining defects to their process yet; it is implemented within the planned manufacturing course, with no new pages added at this stage.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 3) ميكانيكا المواد                                                  */
  /* ------------------------------------------------------------------ */
  {
    id: 'fnd-mechanics-of-materials',
    titleAr: 'ميكانيكا المواد والكسر',
    titleEn: 'Mechanics of materials & fracture',
    pathwayAr: 'إجهاد وانفعال ← تعب وزحف ← كسر ← قرار فحص وصلاحية',
    pathwayEn: 'Stress & strain → fatigue & creep → fracture → inspection & fitness decision',
    goalAr:
      'مسار تأسيسي يربط الإجهاد بالتعب فالكسر فقرارات الفحص والصلاحية، بحيث يفهم المفتش لماذا يُفحص هذا الموضع بهذه الطريقة — ضمن شروط الكود والإصدار لا كحدود عامة.',
    goalEn:
      'A foundation track linking stress to fatigue to fracture to inspection and fitness decisions, so the inspector understands why this location is inspected by this method — within code and edition conditions, never as universal limits.',
    sources: [
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'تطبيق ميكانيكا الكسر في قرارات الخدمة' },
      { ref: 'BS 7910', roleAr: 'إطار تقييم العيوب الإجهادي' },
      { ref: 'ASTM E399 / E1820', roleAr: 'شروط قياس صلادة الكسر مخبرياً' },
    ],
    universityDepartmentIds: ['engineering', 'materials'],
    limitsAr:
      'صفحتا المرجع الحاليتان (مقدمة الكتاب ص4 وسلامة الأصول ص5) محجوزتان للمراجعة الفنية وتُعرضان موسومتين؛ تُدرَّس المفاهيم منهما، أما أي قرار صلاحية فيتبع شروط API 579-1 بإصداره ومستوى تقييمه.',
    limitsEn:
      'Both current reference pages (Intro book p4 and Integrity book p5) are publication-blocked and shown with their block; concepts are studied from them, while any fitness decision follows API 579-1 conditions, edition and assessment level.',
    modules: [
      {
        id: 'mech-stress-strain',
        titleAr: 'الإجهاد والانفعال وتركيز الإجهاد',
        titleEn: 'Stress, strain and stress concentration',
        purposeAr:
          'يربط منحنى الإجهاد–الانفعال وتركيز الإجهاد بما يعنيانه عملياً للمفتش: أين تتوقع الضرر ولماذا تُركز خطة الفحص عند نقاط تركيز الإجهاد.',
        purposeEn:
          'Connects the stress–strain curve and stress concentration to practical inspection meaning: where damage is expected and why inspection plans concentrate at stress raisers.',
        outcomesAr: [
          'قراءة منحنى الإجهاد–الانفعال وربطه بخواص المادة.',
          'تحديد مواضع تركيز الإجهاد التي تستهدفها خطة الفحص.',
        ],
        outcomesEn: [
          'Read the stress–strain curve and relate it to material properties.',
          'Identify stress-concentration locations targeted by an inspection plan.',
        ],
        links: [
          { kind: 'book', id: 'book-intro', pageNumber: 4, canonical: true, gatedRegisterId: 'rev-intro-lefm', labelAr: 'كتاب المقدمة ص4 — شدة الإجهاد K_I ومواصفة API 579 (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Intro book p4 — stress intensity K_I and API 579 (page blocked pending technical review)' },
          { kind: 'knowledge', id: 'materials', labelAr: 'درس مكتبة المعرفة — صلادة المادة ومتانتها', labelEn: 'Knowledge lesson — material hardness and toughness' },
        ],
        coverage: 'partial',
      },
      {
        id: 'mech-fatigue-creep',
        titleAr: 'التعب والزحف',
        titleEn: 'Fatigue and creep',
        purposeAr:
          'يؤسّس لفهم التعب والزحف كآليتي تلف تعتمدان على الزمن والتحميل والحرارة، تمهيداً لربطهما بآليات التلف في الخدمة وبقرارات الفحص الدوري.',
        purposeEn:
          'Establishes fatigue and creep as time-, load- and temperature-dependent damage mechanisms, preparing their link to in-service damage mechanisms and periodic inspection decisions.',
        outcomesAr: ['وصف آليتي التعب والزحف والعوامل التي تسرّع كلاً منهما.'],
        outcomesEn: ['Describe fatigue and creep mechanisms and the factors accelerating each.'],
        links: [
          { kind: 'simulator', id: 'exp-rbi-ffs-lab', labelAr: 'معمل RBI وFFS — سياق قرارات التقييم', labelEn: 'RBI & FFS lab — assessment-decision context' },
          { kind: 'book', id: 'book-api-integrity', pageNumber: 3, gatedRegisterId: 'rev-api-cui-scenario', labelAr: 'كتاب سلامة الأصول ص3 — آليات التلف في الخدمة (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p3 — in-service damage mechanisms (page blocked pending technical review)' },
        ],
        coverage: 'planned',
        noteAr: 'لا يوجد درس قائم للتعب والزحف كمسار تأسيسي بعد؛ المقرر nde-mechanics مخطط في مصفوفة التغطية، والروابط الحالية سياق مساند لا بديل عن الدرس.',
        noteEn: 'No existing fatigue-and-creep foundation lesson yet; the nde-mechanics course is planned in the coverage matrix, and the current links are supporting context, not a substitute.',
      },
      {
        id: 'mech-fracture',
        titleAr: 'الكسر ومقاومة الكسر وصلاحية الخدمة',
        titleEn: 'Fracture, fracture resistance and fitness-for-service',
        purposeAr:
          'يربط مبادئ الكسر الهش والمطيلي بتقييم الصلاحية للخدمة: شدة الإجهاد ومقاومة الكسر مفاهيم مشروطة بصلاحية نموذجها، وقرار الصلاحية يُبنى بشروط الكود والإصدار ومستوى التقييم — لا برقم حد يُعمَّم.',
        purposeEn:
          'Links brittle and ductile fracture principles to fitness-for-service assessment: stress intensity and fracture resistance are concepts conditional on their model validity, and a fitness decision is built under code, edition and assessment-level conditions — never a universal threshold number.',
        outcomesAr: [
          'شرح متى يصلح نموذج ميكانيكا الكسر الخطي ومتى لا يصلح.',
          'ربط قرار الصلاحية للخدمة بشروط الكود والإصدار ومستوى التقييم.',
        ],
        outcomesEn: [
          'Explain when linear-elastic fracture mechanics applies and when it does not.',
          'Tie a fitness-for-service decision to code, edition and assessment-level conditions.',
        ],
        links: [
          { kind: 'book', id: 'book-api-integrity', pageNumber: 5, canonical: true, gatedRegisterId: 'rev-api-rsf', labelAr: 'كتاب سلامة الأصول ص5 — مصفوفة المخاطر ومستويات تقييم FFS (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p5 — risk matrix and FFS assessment levels (page blocked pending technical review)' },
          { kind: 'simulator', id: 'exp-rbi-ffs-lab', labelAr: 'معمل RBI وFFS', labelEn: 'RBI & FFS lab' },
        ],
        coverage: 'partial',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 4) الرياضيات الهندسية                                               */
  /* ------------------------------------------------------------------ */
  {
    id: 'fnd-engineering-mathematics',
    titleAr: 'الرياضيات الهندسية',
    titleEn: 'Engineering mathematics',
    pathwayAr: 'مثلثات ومتجهات ← إحصاء ← تحليل الخطأ ← طرق عددية',
    pathwayEn: 'Trigonometry & vectors → statistics → error analysis → numerical methods',
    goalAr:
      'تجميع الرياضيات التي يستخدمها المفتش فعلاً — في مسارات الحزمة الصوتية وفي قرارات الجودة وفي تحليل الخطأ — كمسار واحد يسبق التخصصات، بدل بعثرتها في أمثلة متفرقة.',
    goalEn:
      'Gathers the mathematics inspectors actually use — in ultrasonic beam paths, quality decisions and error analysis — into one track preceding the specialties, instead of scattering it across isolated examples.',
    sources: [
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'المتطلبات الرياضية في مناهج تدريب NDT' },
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'إطار تحليل الخطأ وعدم اليقين' },
    ],
    universityDepartmentIds: ['mathematics', 'algebra'],
    limitsAr:
      'الرياضيات هنا أداة فهم لا مصدر حدود قبول؛ أي معادلة قبول أو تقييم عددية في التطبيق تُستمد من الكود والإجراء المعتمد.',
    limitsEn:
      'Mathematics here is a tool for understanding, not a source of acceptance limits; any applied acceptance or evaluation formula is taken from the governing code and procedure.',
    modules: [
      {
        id: 'math-trig-vectors',
        titleAr: 'المثلثات والمتجهات في حسابات الفحص',
        titleEn: 'Trigonometry and vectors in inspection calculations',
        purposeAr:
          'يجمّع حسابات مسارات الحزمة وزوايا الانكسار ومواضع الانعكاس في وحدة واحدة، مرجعها درس الحزمة في UT، وتطبّقها بقية الطرق بالرابط لا بالنسخ.',
        purposeEn:
          'Collects beam-path, refraction-angle and skip-distance calculations into one unit, referenced to the UT beam lesson, with other methods linking to it rather than copying it.',
        outcomesAr: [
          'تطبيق قانون سنيل على مسارات الحزمة المائلة.',
          'حساب مواضع الانعكاس من هندسة الوصلة.',
        ],
        outcomesEn: [
          'Apply Snell’s law to angle-beam paths.',
          'Calculate skip positions from joint geometry.',
        ],
        links: [
          { kind: 'nde-ed', id: 'ut-beam', canonical: true, labelAr: 'درس NDE-Ed — الحزمة والمنطقة القريبة والاقتران', labelEn: 'NDE-Ed lesson — beam, near field and coupling' },
          { kind: 'simulator', id: 'exp-ut-snell-beam', labelAr: 'معمل سنيل ومسار الحزمة', labelEn: 'Snell & beam-path lab' },
          { kind: 'nde-ed', id: 'ut-angle-beam-location', labelAr: 'درس NDE-Ed — تحديد الموضع بالحزمة المائلة', labelEn: 'NDE-Ed lesson — angle-beam location' },
        ],
        coverage: 'covered',
      },
      {
        id: 'math-statistics',
        titleAr: 'الإحصاء في قرارات الجودة',
        titleEn: 'Statistics in quality decisions',
        purposeAr:
          'يربط المتوسط والتشتت وقرارات أخذ العينات بعمل المفتش وضبط الجودة، عبر مرجع الإسناد والارتياب القائم في كتاب الطلاء والجودة ووحدة الإحصاء في منهج QA/QC.',
        purposeEn:
          'Connects average, scatter and sampling decisions to inspection and quality-control work, via the existing traceability-and-uncertainty reference in the Coating/QA-QC book and the statistics unit in the QA/QC programme.',
        outcomesAr: [
          'استخدام المتوسط والتشتت لوصف مجموعة قراءات.',
          'تمييز القرار الإحصائي عن الحكم الفني المشروط بالكود.',
        ],
        outcomesEn: [
          'Use average and scatter to describe a set of readings.',
          'Separate a statistical decision from a code-conditional technical judgement.',
        ],
        links: [
          { kind: 'book', id: 'book-coating-qaqc', pageNumber: 7, canonical: true, labelAr: 'كتاب الطلاء والجودة ص7 — الإسناد القياسي وحساب الارتياب ومنحنيات POD', labelEn: 'Coating/QA-QC book p7 — traceability, uncertainty and POD curves' },
          { kind: 'quiz', id: 'curriculum:mod_qaqc_2_stats', labelAr: 'اختبار وحدة الإحصاء في منهج QA/QC', labelEn: 'QA/QC programme statistics-unit quiz' },
          { kind: 'knowledge', id: 'quality', labelAr: 'درس مكتبة المعرفة — إدارة الجودة', labelEn: 'Knowledge lesson — quality management' },
        ],
        coverage: 'partial',
      },
      {
        id: 'math-error-analysis',
        titleAr: 'تحليل الخطأ وعدم اليقين',
        titleEn: 'Error analysis and uncertainty',
        purposeAr:
          'يوحد التمييز بين الخطأ المنهجي والعشوائي وبين الدقة والتكرارية، مرجعه درس القياس وعدم اليقين، وتُبنى عليه كل قراءة يُتخذ بها قرار.',
        purposeEn:
          'Unifies the distinction between systematic and random error, and between accuracy and repeatability, referenced to the measurement-and-uncertainty lesson, on which every decision-bearing reading is built.',
        outcomesAr: [
          'التمييز بين الخطأ المنهجي والخطأ العشوائي في قراءات الفحص.',
          'توثيق عدم اليقين مع أي قراءة تُبنى عليها نتيجة.',
        ],
        outcomesEn: [
          'Distinguish systematic from random error in inspection readings.',
          'Document uncertainty with any reading on which a result is built.',
        ],
        links: [
          { kind: 'nde-ed', id: 'phy-measurement-uncertainty', canonical: true, labelAr: 'درس NDE-Ed — القياس وعدم اليقين', labelEn: 'NDE-Ed lesson — measurement uncertainty' },
          { kind: 'simulator', id: 'exp-measurement-uncertainty', labelAr: 'معمل عدم اليقين في القياس', labelEn: 'Measurement-uncertainty lab' },
          { kind: 'knowledge', id: 'measurement', labelAr: 'درس مكتبة المعرفة — القياس والوحدات وعدم اليقين', labelEn: 'Knowledge lesson — measurement, units & uncertainty' },
        ],
        coverage: 'covered',
      },
      {
        id: 'math-numerical',
        titleAr: 'الطرق العددية والتفاضل التطبيقي',
        titleEn: 'Numerical methods and applied calculus',
        purposeAr:
          'يجمع ما يحتاجه المفتش من طرق عددية وتفاضل (ميل المنحنيات، التكامل في تجميع الإشارة، الاستيفاء) في وحدة واحدة بدل بعثرتها في أمثلة TOFD والحسابات.',
        purposeEn:
          'Gathers the numerical methods and applied calculus an inspector needs (curve slopes, integration in signal aggregation, interpolation) into one unit instead of scattering them through TOFD and calculation examples.',
        outcomesAr: ['تفسير الميل والتجميع والاستيفاء في منحنيات الفحص.'],
        outcomesEn: ['Interpret slope, aggregation and interpolation in inspection curves.'],
        links: [],
        coverage: 'planned',
        noteAr: 'المحتوى موجود متفرقاً في أمثالة الكتب والمحاكيات؛ الوحدة المستقلة تُنفّذ ضمن مقرر الرياضيات الهندسية المخطط، ولا تُضاف صفحات الآن.',
        noteEn: 'The material exists scattered across book and simulator examples; the standalone unit is implemented within the planned engineering-mathematics course, with no pages added now.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 5) القياس والمعايرة                                                 */
  /* ------------------------------------------------------------------ */
  {
    id: 'fnd-metrology-uncertainty',
    titleAr: 'القياس والمعايرة وعدم اليقين',
    titleEn: 'Metrology, calibration & uncertainty',
    pathwayAr: 'تتبّع مترولوجي ← عدم يقين ← معايرة الأجهزة الميدانية ← قواعد القرار',
    pathwayEn: 'Traceability → uncertainty → field instrument calibration → decision rules',
    goalAr:
      'منهج قياس موحد يربط دروس القياس القائمة بمعايرة أجهزة NDT الميدانية وبقواعد اتخاذ القرار، بدل بقاء عدم اليقين درساً نظرياً منفصلاً عن الميدان.',
    goalEn:
      'One metrology track tying existing measurement lessons to field NDT instrument calibration and decision rules, instead of leaving uncertainty as a theory lesson detached from the field.',
    sources: [
      { ref: 'ISO/IEC Guide 98-3 (GUM)', roleAr: 'حساب عدم اليقين الموحد' },
      { ref: 'ISO 10012', roleAr: 'نظم إدارة القياس والمعايرة' },
      { ref: 'ISO/IEC 17025:2017', roleAr: 'كفاءة المختبرات وصلاحية القياس' },
    ],
    universityDepartmentIds: ['standards', 'science'],
    limitsAr:
      'قواعد القرار تُشرح كمبدأ (اتفاق مسبق، توثيق، مراعاة عدم اليقين)؛ أما أرقام حدود القبول نفسها فمن الكود والإصدار ومواصفة المشروع، وليست من هذا المقرر.',
    limitsEn:
      'Decision rules are taught as principles (prior agreement, documentation, uncertainty awareness); the numeric acceptance limits themselves come from the code, edition and project specification, not from this curriculum.',
    modules: [
      {
        id: 'met-traceability',
        titleAr: 'التتبّع المترولوجي وسلسلة المعايرة',
        titleEn: 'Metrological traceability and the calibration chain',
        purposeAr:
          'يشرح كيف ترتبط قراءة الجهاز بمرجع معلوم عبر سلسلة معايرة موثقة، وما الذي يجب تسجيله مع كل قراءة: الوحدة، دقة العرض، رقم الجهاز، ومرجع المعايرة.',
        purposeEn:
          'Explains how an instrument reading connects to a known reference through a documented calibration chain, and what must be recorded with every reading: unit, resolution, instrument ID and calibration reference.',
        outcomesAr: [
          'وصف سلسلة التتبّع من الجهاز إلى المرجع.',
          'تسجيل بيانات القياس الكاملة مع كل نتيجة.',
        ],
        outcomesEn: [
          'Describe the traceability chain from instrument to reference.',
          'Record complete measurement data with every result.',
        ],
        links: [
          { kind: 'knowledge', id: 'measurement', canonical: true, labelAr: 'درس مكتبة المعرفة — القياس والوحدات وعدم اليقين', labelEn: 'Knowledge lesson — measurement, units & uncertainty' },
          { kind: 'university', id: 'standards', labelAr: 'قسم الأكواد والمعايير — السجلات التأسيسية', labelEn: 'Codes & standards department — foundation records' },
        ],
        coverage: 'covered',
      },
      {
        id: 'met-uncertainty',
        titleAr: 'حساب عدم اليقين وتوثيقه',
        titleEn: 'Calculating and documenting uncertainty',
        purposeAr:
          'ينقل عدم اليقين من الفكرة إلى التطبيق: مصادر عدم اليقين في قراءات الفحص وكيف يُوثَّق مع النتيجة بدل إهماله أو إخفائه خلف أرقام عشرية زائدة.',
        purposeEn:
          'Moves uncertainty from idea to practice: its sources in inspection readings and how it is documented with the result instead of being ignored or hidden behind extra decimal places.',
        outcomesAr: [
          'تحديد مصادر عدم اليقين في قراءة فحص ميدانية.',
          'الإبلاغ عن نتيجة مع عدم يقينها ضمن شروط القياس.',
        ],
        outcomesEn: [
          'Identify uncertainty sources in a field inspection reading.',
          'Report a result with its uncertainty under stated measurement conditions.',
        ],
        links: [
          { kind: 'nde-ed', id: 'phy-measurement-uncertainty', canonical: true, labelAr: 'درس NDE-Ed — القياس وعدم اليقين', labelEn: 'NDE-Ed lesson — measurement uncertainty' },
          { kind: 'simulator', id: 'exp-measurement-uncertainty', labelAr: 'معمل عدم اليقين في القياس', labelEn: 'Measurement-uncertainty lab' },
          { kind: 'book', id: 'book-coating-qaqc', pageNumber: 7, labelAr: 'كتاب الطلاء والجودة ص7 — الإسناد والارتياب وPOD', labelEn: 'Coating/QA-QC book p7 — traceability, uncertainty and POD' },
        ],
        coverage: 'covered',
      },
      {
        id: 'met-field-calibration',
        titleAr: 'معايرة أجهزة NDT الميدانية',
        titleEn: 'Field NDT instrument calibration',
        purposeAr:
          'يربط مفاهيم المعايرة العامة بممارسة الميدان: ضبط الصفر والمدى ومنحنيات السعة في أجهزة الفحص، مع بقاء تفاصيل كل طريقة في درسها — هذه الوحدة هي الجامع لا البديل.',
        purposeEn:
          'Connects general calibration concepts to field practice: zero, range and amplitude-curve setting in inspection instruments, with each method’s detail staying in its own lesson — this unit is the unifier, not a replacement.',
        outcomesAr: [
          'ربط مفهوم المعايرة العام بضبط الصفر والمدى في جهاز الفحص.',
          'التمييز بين معايرة الجهاز والتحقق الدوري من أدائه.',
        ],
        outcomesEn: [
          'Relate general calibration to zero and range setting on an inspection instrument.',
          'Distinguish instrument calibration from periodic performance verification.',
        ],
        links: [
          { kind: 'nde-ed', id: 'ut-calibration', canonical: true, labelAr: 'درس NDE-Ed — المعايرة ومنحنى DAC (النموذج المرجعي الحالي)', labelEn: 'NDE-Ed lesson — calibration and the DAC curve (current reference model)' },
          { kind: 'quiz', id: 'nde_ed:ut-calibration', labelAr: 'اختبار درس معايرة UT', labelEn: 'UT calibration lesson quiz' },
          { kind: 'knowledge', id: 'ut', labelAr: 'درس مكتبة المعرفة — الموجات فوق الصوتية', labelEn: 'Knowledge lesson — ultrasonic testing' },
        ],
        coverage: 'partial',
        noteAr: 'المعايرة الميدانية موثقة نموذجياً في درس UT؛ معايرة بقية أجهزة الطرق موزعة على دروسها وتُجمع في مقرر القياس الموحد المخطط nde-metrology.',
        noteEn: 'Field calibration is modelled in the UT lesson; calibration of other method instruments stays in their own lessons and is gathered in the planned unified nde-metrology course.',
      },
      {
        id: 'met-decision-rules',
        titleAr: 'قواعد اتخاذ القرار قرب حدود القبول',
        titleEn: 'Decision rules near acceptance boundaries',
        purposeAr:
          'يشرح المبدأ: القرار قرب حد القبول يتبع قاعدة قرار متفقاً عليها مسبقاً مع مراعاة عدم اليقين — أما قيمة الحد نفسه فتُقرأ من الكود والإصدار ومواصفة المشروع ولا تُذكر في هذا المقرر.',
        purposeEn:
          'Teaches the principle: a decision near an acceptance boundary follows a pre-agreed decision rule that accounts for uncertainty — while the limit value itself is read from the code, edition and project specification and is never stated in this curriculum.',
        outcomesAr: [
          'شرح لماذا تُتفق قاعدة القرار قبل القياس لا بعده.',
          'تطبيق مبدأ عدم اليقين على حالة حدّية دون اختراع حد قبول.',
        ],
        outcomesEn: [
          'Explain why the decision rule is agreed before measuring, not after.',
          'Apply the uncertainty principle to a boundary case without inventing an acceptance limit.',
        ],
        links: [
          { kind: 'knowledge', id: 'measurement', canonical: true, labelAr: 'درس مكتبة المعرفة — قاعدة القرار قرب حد القبول', labelEn: 'Knowledge lesson — decision rule near acceptance boundaries' },
          { kind: 'knowledge', id: 'quality', labelAr: 'درس مكتبة المعرفة — إدارة الجودة والتوثيق', labelEn: 'Knowledge lesson — quality management and records' },
        ],
        coverage: 'partial',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* 6) فيزياء التفتيش                                                   */
  /* ------------------------------------------------------------------ */
  {
    id: 'fnd-ndt-physics',
    titleAr: 'فيزياء التفتيش',
    titleEn: 'Inspection physics',
    pathwayAr: 'خاصية فيزيائية ← ظاهرة قابلة للقياس ← طريقة مناسبة ← حدود الطريقة',
    pathwayEn: 'Physical property → measurable phenomenon → suitable method → method limits',
    goalAr:
      'فيزياء تفتيش موحدة تربط كل طريقة بخاصية فيزيائية تستغلها، وتقدم جدول «الخاصية ← الطريقة المناسبة» كمرجع تصميم واحد يُربط من دروس الطرق بدل شرح كل طريقة بمعزل.',
    goalEn:
      'One inspection-physics frame tying each method to the physical property it exploits, presenting the property-to-method matrix as a single design reference linked from the method lessons, instead of teaching each method in isolation.',
    sources: [
      { ref: 'IAEA TECDOC-628 Rev.2', roleAr: 'الإطار النظري لمناهج NDT' },
      { ref: 'ASNT CP-189', roleAr: 'إطار الكفاءات الأساسية' },
    ],
    universityDepartmentIds: ['science', 'nde'],
    limitsAr:
      'الجدول أداة تصميم تعليمية مشروطة: الاختيار النهائي للطريقة يجمع بين الكود والإجراء المعتمد والمادة والهندسة وإمكانية الوصول — ولا يتضمن الجدول أي حدود قبول.',
    limitsEn:
      'The matrix is a conditional educational design tool: final method selection combines the code, approved procedure, material, geometry and access — and the matrix carries no acceptance limits.',
    modules: [
      {
        id: 'phy-waves-impedance',
        titleAr: 'الموجات والمقاومة الصوتية',
        titleEn: 'Waves and acoustic impedance',
        purposeAr:
          'المرجع الواحد لفيزياء الموجات في التفتيش: التردد والطول الموجي والانعكاس عند الحدود، ومنه تُربط طرق UT وPAUT وTOFD دون إعادة شرح الفيزياء في كل مسار.',
        purposeEn:
          'The single reference for wave physics in inspection: frequency, wavelength and reflection at boundaries, from which UT, PAUT and TOFD are linked without re-explaining the physics in every track.',
        outcomesAr: [
          'شرح توليد الموجة وانعكاسها عند اختلاف المقاومة الصوتية.',
          'ربط اختلاف المعاوقة بسلوك الإشارة في الفحص.',
        ],
        outcomesEn: [
          'Explain wave generation and reflection at acoustic-impedance boundaries.',
          'Relate impedance differences to signal behaviour in inspection.',
        ],
        links: [
          { kind: 'nde-ed', id: 'phy-waves', canonical: true, labelAr: 'درس NDE-Ed — فيزياء الموجات', labelEn: 'NDE-Ed lesson — wave physics' },
          { kind: 'nde-ed', id: 'phy-impedance', labelAr: 'درس NDE-Ed — المقاومة الصوتية', labelEn: 'NDE-Ed lesson — acoustic impedance' },
          { kind: 'simulator', id: 'exp-acoustic-impedance', labelAr: 'معمل المقاومة الصوتية', labelEn: 'Acoustic-impedance lab' },
          { kind: 'knowledge', id: 'waves', labelAr: 'درس مكتبة المعرفة — فيزياء الموجات وزمن الرحلة', labelEn: 'Knowledge lesson — wave physics & time of flight' },
        ],
        coverage: 'covered',
      },
      {
        id: 'phy-magnetism-induction',
        titleAr: 'المغناطيسية والحث الكهرومغناطيسي',
        titleEn: 'Magnetism and electromagnetic induction',
        purposeAr:
          'المرجع الواحد للمغناطيسية والحث: النفاذية والتدفق والتيارات الدوامية، ومنه تُربط طرق MT وET وPEC دون تكرار الأساس.',
        purposeEn:
          'The single reference for magnetism and induction: permeability, flux and eddy currents, from which MT, ET and PEC are linked without repeating the basics.',
        outcomesAr: [
          'شرح العلاقة بين النفاذية المغناطيسية وتسرب التدفق عند العيوب.',
          'شرح نشوء التيارات الدوامية والعوامل المؤثرة في توزيعها.',
        ],
        outcomesEn: [
          'Explain the relation between magnetic permeability and flux leakage at flaws.',
          'Explain eddy-current generation and the factors affecting their distribution.',
        ],
        links: [
          { kind: 'nde-ed', id: 'phy-magnetism', canonical: true, labelAr: 'درس NDE-Ed — المغناطيسية في التفتيش', labelEn: 'NDE-Ed lesson — magnetism in inspection' },
          { kind: 'nde-ed', id: 'phy-magnetism-basics', labelAr: 'درس NDE-Ed — أساسيات المغناطيسية', labelEn: 'NDE-Ed lesson — magnetism basics' },
          { kind: 'simulator', id: 'exp-mt-flux-leakage', labelAr: 'معمل تسرب التدفق المغناطيسي', labelEn: 'Magnetic flux-leakage lab' },
          { kind: 'knowledge', id: 'mt', labelAr: 'درس مكتبة المعرفة — الجسيمات المغناطيسية', labelEn: 'Knowledge lesson — magnetic particle testing' },
        ],
        coverage: 'covered',
      },
      {
        id: 'phy-radiation-safety',
        titleAr: 'الإشعاع المؤيّن والوقاية منه',
        titleEn: 'Ionising radiation and protection',
        purposeAr:
          'المرجع الواحد لفيزياء الإشعاع في التفتيش وحدوده الوقائية، ومنه يُربط التصوير الإشعاعي RT ومتطلبات السلامة دون فصل الفيزياء عن الوقاية.',
        purposeEn:
          'The single reference for radiation physics in inspection and its protection boundaries, from which radiography and safety requirements are linked without separating physics from protection.',
        outcomesAr: [
          'وصف توليد الإشعاع وتفاعله مع المادة وأساس تكوين الصورة.',
          'ربط مبادئ الوقاية (الزمن، المسافة، الحجب) بممارسة التصوير.',
        ],
        outcomesEn: [
          'Describe radiation generation, its interaction with matter and image formation basics.',
          'Relate protection principles (time, distance, shielding) to radiography practice.',
        ],
        links: [
          { kind: 'nde-ed', id: 'phy-radiation', canonical: true, labelAr: 'درس NDE-Ed — فيزياء الإشعاع', labelEn: 'NDE-Ed lesson — radiation physics' },
          { kind: 'simulator', id: 'exp-rt-shielding-lab', labelAr: 'معمل الحجب الإشعاعي', labelEn: 'Radiation-shielding lab' },
          { kind: 'knowledge', id: 'safety', labelAr: 'درس مكتبة المعرفة — السلامة الإشعاعية', labelEn: 'Knowledge lesson — radiation safety' },
        ],
        coverage: 'covered',
      },
      {
        id: 'phy-capillary-thermal',
        titleAr: 'الخاصية الشعرية والظواهر الحرارية',
        titleEn: 'Capillarity and thermal phenomena',
        purposeAr:
          'المرجع الواحد للخاصية الشعرية التي يقوم عليها PT، وللانبعاثية والتوزيع الحراري اللذين يقوم عليهما التصوير الحراري IRT — كخاصيتين فيزيائيتين تُربط بهما الطرق.',
        purposeEn:
          'The single reference for capillarity underlying PT, and for emissivity and thermal distribution underlying infrared thermography — two physical properties the methods link back to.',
        outcomesAr: [
          'شرح دور التوتر السطحي والبلل في كشف العيوب المفتوحة.',
          'شرح الانبعاثية وأثرها على قراءة التصوير الحراري.',
        ],
        outcomesEn: [
          'Explain the role of surface tension and wetting in open-flaw detection.',
          'Explain emissivity and its effect on a thermographic reading.',
        ],
        links: [
          { kind: 'nde-ed', id: 'phy-capillary', canonical: true, labelAr: 'درس NDE-Ed — الخاصية الشعرية', labelEn: 'NDE-Ed lesson — capillarity' },
          { kind: 'simulator', id: 'exp-pt-capillary-lab', labelAr: 'معمل الخاصية الشعرية', labelEn: 'Capillarity lab' },
          { kind: 'simulator', id: 'exp-irt-blackbody-emissivity', labelAr: 'معمل الانبعاثية والجسم الأسود', labelEn: 'Blackbody & emissivity lab' },
        ],
        coverage: 'covered',
      },
      {
        id: 'phy-property-method-matrix',
        titleAr: 'مصفوفة «الخاصية ← الطريقة المناسبة»',
        titleEn: 'The property → suitable-method matrix',
        purposeAr:
          'مرجع التصميم الموحد الذي كان مفقوداً: لكل خاصية أو ظاهرة فيزيائية، الطرق التي تستغلها، ومبرر الاختيار، والدرس المرجعي — يُقرأ بشروطه ويُربط من دروس الطرق ولا يُنسخ فيها.',
        purposeEn:
          'The single design reference that was missing: for each physical property or phenomenon, the methods that exploit it, the selection rationale and the canonical lesson — read with its conditions and linked from method lessons, never copied into them.',
        outcomesAr: [
          'اختيار عائلة الطرق المرشحة من خاصية العيب والمادة.',
          'تبرير الاختيار الفيزيائي مع التصريح بشروطه وحدوده.',
        ],
        outcomesEn: [
          'Derive candidate method families from flaw and material properties.',
          'Justify the physical selection while stating its conditions and limits.',
        ],
        links: [
          { kind: 'book', id: 'book-intro', pageNumber: 2, labelAr: 'كتاب المقدمة ص2 — المزايا والقيود الهندسية لكل طريقة', labelEn: 'Intro book p2 — engineering advantages and limits of each method' },
        ],
        coverage: 'covered',
        embeddedReference: 'property-method-matrix',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* مصفوفة «الخاصية ← الطريقة المناسبة» — مرجع التصميم الموحد           */
/* ------------------------------------------------------------------ */

export const PROPERTY_METHOD_MATRIX: PropertyMethodRow[] = [
  {
    id: 'pm-open-surface',
    propertyAr: 'انقطاع مفتوح على السطح',
    propertyEn: 'Discontinuity open to the surface',
    methods: ['VT', 'PT', 'MT'],
    rationaleAr: 'الرؤية المباشرة تكشف الانقطاع الظاهر، والخاصية الشعرية تكشف المفتوح غير المرئي، والتدفق المغناطيسي يكشفه في المواد الحديدية.',
    rationaleEn: 'Direct vision reveals visible discontinuities, capillarity reveals non-visible open ones, and magnetic flux reveals them in ferromagnetic materials.',
    canonical: { kind: 'knowledge', id: 'vt' },
    limitsAr: 'MT للمواد الحديدية فقط، وPT للعيوب المفتوحة فقط؛ القبول يُحدد بالكود والإجراء المعتمد.',
    limitsEn: 'MT applies to ferromagnetic materials only and PT to open flaws only; acceptance follows the governing code and procedure.',
  },
  {
    id: 'pm-near-surface',
    propertyAr: 'انقطاع سطحي وتحت سطحي قريب',
    propertyEn: 'Surface and near-surface discontinuity',
    methods: ['MT', 'ET'],
    rationaleAr: 'تسرب التدفق يكشف ما تحت السطح في المواد الحديدية، والتيارات الدوامية تكشفه في المواد الموصلة مع مراعاة عمق النفاذ.',
    rationaleEn: 'Flux leakage detects subsurface discontinuities in ferromagnetic materials; eddy currents detect them in conductive materials, accounting for depth of penetration.',
    canonical: { kind: 'knowledge', id: 'mt' },
    limitsAr: 'عمق الكشف الفعلي مشروط بالمادة والتردد والهندسة ويُحدد في إجراء الطريقة؛ لا يُعمَّم رقم عمق واحد.',
    limitsEn: 'Effective detection depth depends on material, frequency and geometry and is defined in the method procedure; no single depth figure is generalised.',
  },
  {
    id: 'pm-internal-volumetric',
    propertyAr: 'عدم اتصال داخلي حجمي',
    propertyEn: 'Internal volumetric discontinuity',
    methods: ['UT', 'RT'],
    rationaleAr: 'الموجات الصوتية تكشف الانقطاع الداخلي بالانعكاس، والإشعاع يكشفه بفارق النفاذية عبر السماكة.',
    rationaleEn: 'Ultrasonic waves detect internal discontinuities by reflection; ionising radiation detects them by transmission difference through the thickness.',
    canonical: { kind: 'knowledge', id: 'ut' },
    limitsAr: 'المفاضلة بين الطريقتين تخضع للمادة والسماكة والهندسة وإمكانية الوصول ومتطلبات الكود؛ لكل طريقة درجات فحصها ومعايير قبولها في مرجعها.',
    limitsEn: 'The choice between the two depends on material, thickness, geometry, access and code requirements; each method carries its own examination grades and acceptance criteria in its reference.',
  },
  {
    id: 'pm-wall-thickness',
    propertyAr: 'سماكة الجدار وفقد المعدن العام',
    propertyEn: 'Wall thickness and general metal loss',
    methods: ['UT', 'ET'],
    rationaleAr: 'زمن رحلة الموجة يقيس السماكة من سطح واحد، وتغير المعاوقة يقيس فقد الجدار في الأنابيب الموصلة.',
    rationaleEn: 'Wave travel time gauges thickness from one surface; impedance change gauges wall loss in conductive tubing.',
    canonical: { kind: 'knowledge', id: 'ut' },
    limitsAr: 'دقة القياس مشروطة بالمعايرة واقتران السطح والمادة؛ قرار قبول السماكة المتبقية يُقرأ من كود التقييم وإصداره.',
    limitsEn: 'Measurement accuracy depends on calibration, surface coupling and material; acceptance of remaining thickness is read from the assessment code and edition.',
  },
  {
    id: 'pm-conductivity-permeability',
    propertyAr: 'تغير الموصلية الكهربائية أو النفاذية المغناطيسية',
    propertyEn: 'Change in electrical conductivity or magnetic permeability',
    methods: ['ET'],
    rationaleAr: 'الحث الكهرومغناطيسي حساس لتغير الموصلية والنفاذية، فيكشف تغيرات المادة والعيوب في المواد الموصلة.',
    rationaleEn: 'Electromagnetic induction is sensitive to conductivity and permeability changes, revealing material variations and flaws in conductive materials.',
    canonical: { kind: 'knowledge', id: 'et' },
    limitsAr: 'الطريقة للمواد الموصلة، وفصل إشارة العيب عن أثر رفع الملف والنفاذية مهارة تُدرَّب في معمل الطريقة.',
    limitsEn: 'The method applies to conductive materials, and separating flaw signals from lift-off and permeability effects is a skill drilled in the method lab.',
  },
  {
    id: 'pm-thermal-emission',
    propertyAr: 'انبعاثية سطحية أو توزيع حراري شاذ',
    propertyEn: 'Surface emissivity or abnormal thermal distribution',
    methods: ['IRT'],
    rationaleAr: 'التصوير الحراري يرصد الأشعة تحت الحمراء المنبعثة فيكشف الشذوذ الحراري المرتبط بمقاومة شاذة أو عزل متدهور.',
    rationaleEn: 'Infrared thermography detects emitted infrared radiation, revealing thermal anomalies linked to abnormal resistance or degraded insulation.',
    canonical: { kind: 'simulator', id: 'exp-irt-blackbody-emissivity' },
    limitsAr: 'القراءة مشروطة بانبعاثية السطح والانعكاسات وظروف القياس الموثقة؛ القرار يُبنى على مقارنة بشروط معروفة لا على لون الصورة وحده.',
    limitsEn: 'Readings depend on surface emissivity, reflections and documented measurement conditions; decisions rest on comparison under known conditions, not on image colour alone.',
  },
  {
    id: 'pm-leak-tightness',
    propertyAr: 'تسريب أو فقد إحكام',
    propertyEn: 'Leakage or loss of tightness',
    methods: ['LT'],
    rationaleAr: 'اختبارات التسريب تكشف خسارة الإحكام مباشرة بالفقاعات أو تغير الضغط أو الغازات المتتبعة.',
    rationaleEn: 'Leak tests reveal loss of tightness directly through bubbles, pressure change or tracer gases.',
    canonical: { kind: 'knowledge', id: 'lt' },
    limitsAr: 'حساسية الكشف تختلف بتقنية الاختبار وإعداده وتوثق في الإجراء؛ لا تُعمَّم حساسية تقنية على أخرى.',
    limitsEn: 'Detection sensitivity varies with test technique and setup and is documented in the procedure; one technique’s sensitivity is never generalised to another.',
  },
  {
    id: 'pm-dynamic-acoustic',
    propertyAr: 'إشارات صوتية ديناميكية أثناء التحميل',
    propertyEn: 'Dynamic acoustic signals under load',
    methods: ['AE'],
    rationaleAr: 'الانبعاث الصوتي يرصد الموجات الناتجة عن نمو عيب أو نشاط تلف أثناء الاختبار أو التشغيل.',
    rationaleEn: 'Acoustic emission detects waves generated by flaw growth or damage activity during a test or in operation.',
    canonical: { kind: 'knowledge', id: 'ae' },
    limitsAr: 'الطريقة ترصد النشاط أثناء حدوثه وتحتاج تحققاً من النظام وتحليلاً للضوضاء؛ تقييم النتيجة يتبع الكود والإجراء المعتمد.',
    limitsEn: 'The method detects activity as it occurs and requires system verification and noise analysis; result evaluation follows the governing code and procedure.',
  },
];

/* ------------------------------------------------------------------ */
/* ربط المناهج الثمانية بالمقرر التأسيسي                               */
/* ------------------------------------------------------------------ */

export const DISCIPLINE_FOUNDATION_MAP: Readonly<Record<string, DisciplineFoundationLink[]>> = {
  conventional_ndt: [
    { unitId: 'fnd-ndt-physics', relevanceAr: 'الأساس الفيزيائي المشترك الذي تقوم عليه الطرق الست قبل أي إجراء.', relevanceEn: 'The shared physical basis the six methods rest on before any procedure.' },
    { unitId: 'fnd-metrology-uncertainty', relevanceAr: 'المعايرة وصلاحية القياس شرطا الثقة في أي قراءة فحص.', relevanceEn: 'Calibration and measurement fitness preconditions for trusting any reading.' },
    { unitId: 'fnd-materials-science', relevanceAr: 'استجابة المادة — حديدية، موصلة، حبيبية — تحدد الطريقة الممكنة.', relevanceEn: 'Material response — ferromagnetic, conductive, grained — determines the feasible method.' },
  ],
  ndt_advanced: [
    { unitId: 'fnd-ndt-physics', relevanceAr: 'الموجات والمغناطيسية أساس PAUT/TOFD/ET المتقدمة؛ يُربط بها ولا يُعاد شرحها.', relevanceEn: 'Waves and magnetism underlie advanced PAUT/TOFD/ET; link to them, never re-teach them.' },
    { unitId: 'fnd-engineering-mathematics', relevanceAr: 'تحليل الإشارات والمصفوفات يبدأ من المثلثات والمتجهات والإحصاء.', relevanceEn: 'Signal and array analysis starts from trigonometry, vectors and statistics.' },
    { unitId: 'fnd-metrology-uncertainty', relevanceAr: 'معايرة الأنظمة المشفرة وتوثيق عدم يقين القياس.', relevanceEn: 'Calibrating encoded systems and documenting measurement uncertainty.' },
  ],
  welding_inspection: [
    { unitId: 'fnd-materials-science', relevanceAr: 'البنية المجهرية وقابلية اللحام أساسا فحص اللحام.', relevanceEn: 'Microstructure and weldability are the basis of weld inspection.' },
    { unitId: 'fnd-manufacturing-processes', relevanceAr: 'اللحام عملية تصنيع لها عيوبها المميزة المربوطة بظروفها.', relevanceEn: 'Welding is a manufacturing process whose characteristic flaws tie to its conditions.' },
    { unitId: 'fnd-mechanics-of-materials', relevanceAr: 'الإجهادات المتبقية والكسر يفسران لماذا تُفحص وصلة وكيف.', relevanceEn: 'Residual stress and fracture explain why and how a weld is inspected.' },
  ],
  pwht_metallurgy: [
    { unitId: 'fnd-materials-science', relevanceAr: 'علم المواد هو قلب هذا التخصص؛ المسار التأسيسي يسبقه ويُربط به.', relevanceEn: 'Materials science is this specialty’s core; the foundation track precedes and links to it.' },
    { unitId: 'fnd-manufacturing-processes', relevanceAr: 'المعالجة الحرارية عملية تصنيع تغير البنية والخواص.', relevanceEn: 'Heat treatment is a manufacturing process altering structure and properties.' },
    { unitId: 'fnd-mechanics-of-materials', relevanceAr: 'الخواص المطلوبة بعد المعالجة تُفهم بسياق الإجهاد والكسر.', relevanceEn: 'Post-treatment property requirements are understood in stress and fracture context.' },
  ],
  api_inspection: [
    { unitId: 'fnd-mechanics-of-materials', relevanceAr: 'FFS والصلاحية للخدمة تطبيق مباشر لمسار الإجهاد←الكسر.', relevanceEn: 'FFS and fitness-for-service are direct applications of the stress→fracture track.' },
    { unitId: 'fnd-materials-science', relevanceAr: 'آليات التلف في الخدمة تبدأ من فهم المادة واستجابتها.', relevanceEn: 'In-service damage mechanisms start from understanding the material and its response.' },
    { unitId: 'fnd-metrology-uncertainty', relevanceAr: 'قياسات السماكة وCML قرارات قياس مشروطة بعدم اليقين.', relevanceEn: 'Thickness and CML measurements are decisions conditional on uncertainty.' },
  ],
  coating_corrosion: [
    { unitId: 'fnd-materials-science', relevanceAr: 'التآكل ظاهرة كهروكيميائية تشرحها وحدة علم المواد.', relevanceEn: 'Corrosion is an electrochemical phenomenon explained by the materials unit.' },
    { unitId: 'fnd-metrology-uncertainty', relevanceAr: 'قياسات الطلاء — سماكة والتصاق — قياسات ميدانية مشروطة.', relevanceEn: 'Coating measurements — thickness and adhesion — are conditional field measurements.' },
  ],
  qa_qc: [
    { unitId: 'fnd-metrology-uncertainty', relevanceAr: 'القياس وعدم اليقين والتتبّع جوهر عمل الجودة في التفتيش.', relevanceEn: 'Measurement, uncertainty and traceability are the essence of quality work in inspection.' },
    { unitId: 'fnd-engineering-mathematics', relevanceAr: 'الإحصاء أداة قرارات القبول والعينات في QA/QC.', relevanceEn: 'Statistics is the tool of acceptance and sampling decisions in QA/QC.' },
  ],
  asset_integrity_rope: [
    { unitId: 'fnd-mechanics-of-materials', relevanceAr: 'مسار الإجهاد←الكسر←الصلاحية هو الأساس العلمي لسلامة الأصول.', relevanceEn: 'The stress→fracture→fitness track is the scientific basis of asset integrity.' },
    { unitId: 'fnd-materials-science', relevanceAr: 'فقد المعدن وآليات التلف تُفهم من المادة والخدمة معاً.', relevanceEn: 'Metal loss and damage mechanisms are understood from material and service together.' },
    { unitId: 'fnd-ndt-physics', relevanceAr: 'طرق الفحص التي تغذي بيانات السلامة تُختار من جدول الخاصية←الطريقة.', relevanceEn: 'The inspection methods feeding integrity data are selected from the property→method matrix.' },
  ],
};

/* ------------------------------------------------------------------ */
/* دوال مساعدة                                                         */
/* ------------------------------------------------------------------ */

export function foundationUnitById(unitId: string): FoundationUnit | undefined {
  return FOUNDATION_UNITS.find((unit) => unit.id === unitId);
}

export function foundationUnitsForDiscipline(disciplineId: string): Array<{ unit: FoundationUnit; relevance: DisciplineFoundationLink }> {
  const links = DISCIPLINE_FOUNDATION_MAP[disciplineId] ?? [];
  return links
    .map((relevance) => {
      const unit = foundationUnitById(relevance.unitId);
      return unit ? { unit, relevance } : null;
    })
    .filter((item): item is { unit: FoundationUnit; relevance: DisciplineFoundationLink } => item !== null);
}

export function foundationsCoverageSummary(): { units: number; modules: number; covered: number; partial: number; planned: number } {
  const modules = FOUNDATION_UNITS.flatMap((unit) => unit.modules);
  return {
    units: FOUNDATION_UNITS.length,
    modules: modules.length,
    covered: modules.filter((module) => module.coverage === 'covered').length,
    partial: modules.filter((module) => module.coverage === 'partial').length,
    planned: modules.filter((module) => module.coverage === 'planned').length,
  };
}

export const KNOWN_METHOD_TOKENS = ['VT', 'PT', 'MT', 'UT', 'RT', 'ET', 'IRT', 'LT', 'AE'] as const;

/* ------------------------------------------------------------------ */
/* مدقّق بنيوي — يعيد قائمة مشكلات نصية بدل أن يفشل صامتاً             */
/* ------------------------------------------------------------------ */

/** أنماط حدود القبول الرقمية المحظورة في نصوص هذا المقرر. */
const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateFoundationsCurriculum(): string[] {
  const problems: string[] = [];

  const foundationRowIds = new Set(
    ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === 'foundations').map((row) => row.id),
  );
  const unitIds = new Set(FOUNDATION_UNITS.map((unit) => unit.id));
  if (FOUNDATION_UNITS.length !== 6) problems.push(`expected six foundation units, found ${FOUNDATION_UNITS.length}`);
  for (const rowId of foundationRowIds) {
    if (!unitIds.has(rowId)) problems.push(`foundation matrix row ${rowId} has no curriculum unit`);
  }
  for (const unit of FOUNDATION_UNITS) {
    if (!foundationRowIds.has(unit.id)) problems.push(`unit ${unit.id} is not a foundations matrix row`);
  }

  const bookIds = new Set(NDT_TEXTBOOK_MANIFEST.map((book) => book.id));
  const ndeEdLessonIds = new Set(NDE_ED_LESSONS.map((lesson) => lesson.id));
  const ndeEdCourseIds = new Set(NDE_ED_COURSES.map((course) => course.id));
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const departmentIds = new Set(UNIVERSITY_DEPARTMENTS.map((department) => department.id));
  const disciplineIds = new Set(ENGINEERING_DISCIPLINES.map((discipline) => discipline.id));
  const quizModuleIds = new Set<string>();
  for (const discipline of ENGINEERING_DISCIPLINES) {
    for (const level of discipline.levels) for (const module of level.modules) quizModuleIds.add(module.id);
  }

  const checkText = (where: string, ar: string, en: string) => {
    if (!ar.trim() || !en.trim()) problems.push(`${where}: bilingual text required`);
    if (NUMERIC_LIMIT_PATTERN.test(ar)) problems.push(`${where}: numeric acceptance-like value in Arabic text`);
    if (NUMERIC_LIMIT_PATTERN.test(en)) problems.push(`${where}: numeric acceptance-like value in English text`);
  };

  const checkLink = (where: string, link: FoundationLink) => {
    checkText(`${where} label`, link.labelAr, link.labelEn);
    switch (link.kind) {
      case 'book': {
        if (!bookIds.has(link.id)) problems.push(`${where}: unknown book ${link.id}`);
        if (link.pageNumber !== undefined) {
          const entry = reviewEntryFor(link.id, link.pageNumber);
          if (entry && link.gatedRegisterId !== entry.id) {
            problems.push(`${where}: links gated page ${link.id}#${link.pageNumber} without its register id`);
          }
          if (!entry && link.gatedRegisterId) {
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
      case 'university':
        if (!departmentIds.has(link.id)) problems.push(`${where}: unknown university department ${link.id}`);
        break;
      case 'quiz': {
        const [scope, id] = link.id.split(':');
        const ok =
          (scope === 'curriculum' && quizModuleIds.has(id ?? '')) ||
          (scope === 'nde_ed' && ndeEdLessonIds.has(id ?? '')) ||
          (scope === 'knowledge' && knowledgeIds.has(id ?? ''));
        if (!ok) problems.push(`${where}: unknown quiz reference ${link.id}`);
        break;
      }
      default:
        problems.push(`${where}: unsupported link kind`);
    }
  };

  const moduleIds = new Set<string>();
  for (const unit of FOUNDATION_UNITS) {
    checkText(`${unit.id} goal`, unit.goalAr, unit.goalEn);
    checkText(`${unit.id} pathway`, unit.pathwayAr, unit.pathwayEn);
    checkText(`${unit.id} limits`, unit.limitsAr, unit.limitsEn);
    if (unit.sources.length < 1) problems.push(`${unit.id}: needs at least one canonical source`);
    if (unit.modules.length < 2) problems.push(`${unit.id}: needs at least two graded modules`);
    if (unit.universityDepartmentIds.length < 1) problems.push(`${unit.id}: needs a supporting university department`);
    for (const departmentId of unit.universityDepartmentIds) {
      if (!departmentIds.has(departmentId)) problems.push(`${unit.id}: unknown university department ${departmentId}`);
    }
    for (const module of unit.modules) {
      const where = `${unit.id}/${module.id}`;
      if (moduleIds.has(module.id)) problems.push(`duplicate module id ${module.id}`);
      moduleIds.add(module.id);
      checkText(`${where} title`, module.titleAr, module.titleEn);
      checkText(`${where} purpose`, module.purposeAr, module.purposeEn);
      if (module.outcomesAr.length < 1 || module.outcomesAr.length !== module.outcomesEn.length) {
        problems.push(`${where}: aligned bilingual outcomes required`);
      }
      if (module.coverage === 'planned') {
        checkText(`${where} planned note`, module.noteAr ?? '', module.noteEn ?? '');
      } else {
        if (module.links.length < 1 && !module.embeddedReference) problems.push(`${where}: existing module needs links or an embedded reference`);
        const canonicalCount = module.links.filter((link) => link.canonical).length;
        if (!module.embeddedReference && canonicalCount !== 1) {
          problems.push(`${where}: exactly one canonical reference per concept (found ${canonicalCount})`);
        }
        if (module.embeddedReference && canonicalCount > 0) {
          problems.push(`${where}: embedded-reference module must not also claim a canonical link`);
        }
      }
      module.links.forEach((link, index) => checkLink(`${where} link#${index}`, link));
    }
  }

  // كل التخصصات الثمانية مربوطة، بلا مفاتيح مجهولة.
  for (const disciplineId of disciplineIds) {
    const links = DISCIPLINE_FOUNDATION_MAP[disciplineId];
    if (!links || links.length < 2) problems.push(`discipline ${disciplineId} must link at least two foundation units`);
  }
  for (const key of Object.keys(DISCIPLINE_FOUNDATION_MAP)) {
    if (!disciplineIds.has(key)) problems.push(`unknown discipline in foundation map: ${key}`);
    for (const link of DISCIPLINE_FOUNDATION_MAP[key]) {
      if (!unitIds.has(link.unitId)) problems.push(`${key}: unknown foundation unit ${link.unitId}`);
      checkText(`${key} relevance`, link.relevanceAr, link.relevanceEn);
    }
  }

  // مصفوفة الخاصية ← الطريقة.
  if (PROPERTY_METHOD_MATRIX.length < 6) problems.push('property→method matrix needs at least six rows');
  const rowIds = new Set<string>();
  for (const row of PROPERTY_METHOD_MATRIX) {
    if (rowIds.has(row.id)) problems.push(`duplicate property-method row ${row.id}`);
    rowIds.add(row.id);
    const where = `property-method ${row.id}`;
    checkText(`${where} property`, row.propertyAr, row.propertyEn);
    checkText(`${where} rationale`, row.rationaleAr, row.rationaleEn);
    checkText(`${where} limits`, row.limitsAr, row.limitsEn);
    if (row.methods.length < 1) problems.push(`${where}: needs at least one method`);
    for (const method of row.methods) {
      if (!(KNOWN_METHOD_TOKENS as readonly string[]).includes(method)) problems.push(`${where}: unknown method token ${method}`);
    }
    const canonicalOk =
      (row.canonical.kind === 'knowledge' && knowledgeIds.has(row.canonical.id)) ||
      (row.canonical.kind === 'nde-ed' && (ndeEdLessonIds.has(row.canonical.id) || ndeEdCourseIds.has(row.canonical.id))) ||
      (row.canonical.kind === 'simulator' && simulatorIds.has(row.canonical.id));
    if (!canonicalOk) problems.push(`${where}: unknown canonical reference ${row.canonical.kind}:${row.canonical.id}`);
  }

  // بيان الحدود يجب أن يفصل ISO 9712 عن ASNT SNT-TC-1A في اللغتين.
  for (const lang of ['ar', 'en'] as const) {
    const limitsText = FOUNDATIONS_LIMITS[lang];
    if (!/ISO 9712/.test(limitsText) || !/SNT-TC-1A/.test(limitsText)) {
      problems.push(`foundations limits (${lang}) must separate ISO 9712 from ASNT SNT-TC-1A`);
    }
  }

  return problems;
}
