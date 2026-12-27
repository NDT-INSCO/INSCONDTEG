/**
 * إطار الكفاءة — Competency Framework (المرحلة 4، الدفعة 1).
 *
 * يحول المعرفة القائمة إلى كفاءة عبر بنيتين، كلتاهما مبنيتان من موارد موجودة فعلاً:
 *
 * 1) مصفوفة الأهداف (الهدف ← الدرس ← المحاكي/المهمة ← الاختبار): لكل تخصص من
 *    الثمانية أهداف كفاءة موسومة بمستوى (تمهيدي/تطبيق/تحليل) بمرجع واحد لكل هدف،
 *    مع تغطية صادقة: complete أو جزئي بسبب معلن.
 *
 * 2) دفتر الحالات المتكامل: ست حالات (هي نفسها ACADEMY_CASES بعد ترقيتها) تمر
 *    بالدورة الكاملة: طلب الفحص ← مراجعة المستندات والكود ← اختيار الطريقة ←
 *    التنفيذ والتسجيل ← التقييم وإصدار التقرير — بنقاط قرار وسيطة موثقة.
 *
 * قواعد هذا الملف (ملتزمة بتوجيهات التطوير):
 * - لا صفحات ولا محاكيات ولا مهام جديدة: الحالات إرشادات دراسية فوق موارد قائمة،
 *   والسيناريو التفاعلي المسجل يبقى مخططاً (case-request-to-report).
 * - التقييم العملي والحالات تدريب تعليمي — ليست إثبات خبرة ميدانية ولا تأهيلاً
 *   مهنياً، ولا تمنح ISO 9712 ولا ASNT SNT-TC-1A.
 * - لا حدود قبول رقمية في أي نص.
 */

import { ACADEMY_COVERAGE_MATRIX } from './academyCoverageMatrix';
import { ACADEMY_CASES } from './academyCases';
import { ACADEMIC_REVIEW_REGISTER, reviewEntryFor } from './academicReviewRegister';
import { ENGINEERING_DISCIPLINES } from './academyCurriculum';
import { NDT_TEXTBOOK_MANIFEST } from './ndeTextbookManifest';
import { NDE_ED_COURSES, NDE_ED_LESSONS, lessonQuestions } from './ndeEd';
import { KNOWLEDGE_LESSONS } from './academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from './lessonSimulatorMap';
import { PRACTICAL_TASKS } from './practicalAssessment';
import type { MethodPathLink } from './methodCoverageMap';

export const COMPETENCY_FRAMEWORK_ID = 'competency-framework';
export const CASE_BOOK_ID = 'integrated-case-book';

export type CompetencyLevel = 'foundation' | 'application' | 'analysis';

export const COMPETENCY_LEVEL_LABELS: Record<CompetencyLevel, { ar: string; en: string }> = {
  foundation: { ar: 'تمهيدي', en: 'Foundation' },
  application: { ar: 'تطبيق', en: 'Application' },
  analysis: { ar: 'تحليل', en: 'Analysis' },
};

export interface CompetencyObjective {
  id: string;
  disciplineId: string;
  level: CompetencyLevel;
  statementAr: string;
  statementEn: string;
  /** الهدف ← الدرس ← المحاكي/المهمة ← الاختبار؛ مرجع واحد canonical للهدف. */
  links: MethodPathLink[];
  coverage: 'complete' | 'partial';
  /** مطلوبة عندما تكون التغطية جزئية: ما المورد المخطط الذي يغلقها. */
  noteAr?: string;
  noteEn?: string;
}

/* ------------------------------------------------------------------ */
/* مصفوفة أهداف الكفاءة                                                */
/* ------------------------------------------------------------------ */

export const COMPETENCY_OBJECTIVES: CompetencyObjective[] = [
  /* conventional_ndt */
  {
    id: 'cnd-select-method',
    disciplineId: 'conventional_ndt',
    level: 'foundation',
    statementAr: 'اختيار عائلة طريقة الفحص من خاصية العيب ونوع المادة وهندسة الجزء.',
    statementEn: 'Select the NDT method family from flaw property, material type and part geometry.',
    links: [
      { kind: 'book', id: 'book-intro', pageNumber: 2, canonical: true, labelAr: 'كتاب المقدمة ص2 — مزايا كل طريقة وقيودها ومناطق تطبيقها', labelEn: 'Intro book p2 — advantages, limits and application areas of each method' },
      { kind: 'knowledge', id: 'waves', labelAr: 'درس المعرفة — فيزياء الموجات (مثال ربط الخاصية بالطريقة)', labelEn: 'Knowledge lesson — wave physics (property-to-method example)' },
    ],
    coverage: 'partial',
    noteAr: 'لا يوجد اختبار قرار مستقل لاختيار الطريقة؛ يُغلق ببنك أسئلة القرار المخطط في مصفوفة التغطية.',
    noteEn: 'No standalone method-selection decision test exists; closed by the planned decision-question bank in the coverage matrix.',
  },
  {
    id: 'cnd-calibrate-verify',
    disciplineId: 'conventional_ndt',
    level: 'application',
    statementAr: 'معايرة جهاز الفحص والتحقق من أدائه قبل القياس وتوثيق ذلك.',
    statementEn: 'Calibrate the inspection instrument, verify its performance before measuring, and document it.',
    links: [
      { kind: 'nde-ed', id: 'ut-calibration', canonical: true, labelAr: 'درس NDE-Ed — المعايرة ومنحنى DAC', labelEn: 'NDE-Ed lesson — calibration and the DAC curve' },
      { kind: 'simulator', id: 'exp-measurement-uncertainty', labelAr: 'معمل عدم اليقين في القياس', labelEn: 'Measurement-uncertainty lab' },
      { kind: 'practical', id: 'pa-ut-calibration', labelAr: 'مهمة عملية — معايرة UT', labelEn: 'Practical task — UT calibration' },
      { kind: 'quiz', id: 'nde_ed:ut-calibration', labelAr: 'اختبار درس المعايرة', labelEn: 'Calibration lesson quiz' },
    ],
    coverage: 'complete',
  },
  {
    id: 'cnd-report-record',
    disciplineId: 'conventional_ndt',
    level: 'foundation',
    statementAr: 'توثيق الملاحظة وفصل وصفها عن قرار القبول الذي يحكمه الكود.',
    statementEn: 'Record the observation and separate its description from the acceptance decision governed by the code.',
    links: [
      { kind: 'nde-ed', id: 'vt-records', canonical: true, labelAr: 'درس NDE-Ed — التوثيق والسجلات', labelEn: 'NDE-Ed lesson — records' },
      { kind: 'practical', id: 'pa-vt-geometry', labelAr: 'مهمة عملية — قياس هندسة وصلة وتسجيلها', labelEn: 'Practical task — weld geometry measurement and recording' },
    ],
    coverage: 'partial',
    noteAr: 'لا يوجد اختبار مستقل لمهارة التوثيق؛ يُغلق ضمن امتحانات المستوى المخططة.',
    noteEn: 'No standalone recording-skill test; closed within the planned level exams.',
  },
  /* ndt_advanced */
  {
    id: 'adv-plan-scan',
    disciplineId: 'ndt_advanced',
    level: 'application',
    statementAr: 'تخطيط مسح المصفوفة الطورية وقوانين التركيز وتحقيق التغطية.',
    statementEn: 'Plan a phased-array scan, its focal laws and coverage verification.',
    links: [
      { kind: 'knowledge', id: 'paut', canonical: true, labelAr: 'درس المعرفة — PAUT', labelEn: 'Knowledge lesson — PAUT' },
      { kind: 'simulator', id: 'exp-paut-beam-steering', labelAr: 'معمل توجيه الحزمة', labelEn: 'Beam-steering lab' },
      { kind: 'practical', id: 'pa-paut-sscan-tcg', labelAr: 'مهمة عملية — S-Scan وTCG', labelEn: 'Practical task — S-scan & TCG' },
      { kind: 'quiz', id: 'knowledge:paut', labelAr: 'اختبار المعرفة — PAUT', labelEn: 'Knowledge quiz — PAUT' },
    ],
    coverage: 'complete',
  },
  {
    id: 'adv-size-verify',
    disciplineId: 'ndt_advanced',
    level: 'analysis',
    statementAr: 'التحقق من قياس ارتفاع العيب بالحيود ومعالجة حدوده.',
    statementEn: 'Verify diffraction-based flaw height sizing and handle its limits.',
    links: [
      { kind: 'knowledge', id: 'tofd', canonical: true, labelAr: 'درس المعرفة — TOFD', labelEn: 'Knowledge lesson — TOFD' },
      { kind: 'simulator', id: 'exp-tofd-diffraction-lab', labelAr: 'معمل الحيود', labelEn: 'Diffraction lab' },
      { kind: 'practical', id: 'pa-tofd-pcs-diffraction', labelAr: 'مهمة عملية — PCS والحيود', labelEn: 'Practical task — PCS & diffraction' },
      { kind: 'quiz', id: 'knowledge:tofd', labelAr: 'اختبار المعرفة — TOFD', labelEn: 'Knowledge quiz — TOFD' },
    ],
    coverage: 'complete',
  },
  /* welding_inspection */
  {
    id: 'weld-procedure-qual',
    disciplineId: 'welding_inspection',
    level: 'application',
    statementAr: 'قراءة WPS وPQR وتمييز المتغيرات الجوهرية التي تحكم الإجراء.',
    statementEn: 'Read a WPS/PQR and identify the essential variables governing the procedure.',
    links: [
      { kind: 'knowledge', id: 'wps', canonical: true, labelAr: 'درس المعرفة — WPS وتأهيل الإجراء', labelEn: 'Knowledge lesson — WPS and procedure qualification' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 6, labelAr: 'كتاب أكواد اللحام ص6 — WPS وPQR والمتغيرات الجوهرية', labelEn: 'Welding Codes book p6 — WPS, PQR and essential variables' },
      { kind: 'simulator', id: 'exp-welding-heat-wps', labelAr: 'معمل المدخلات الحرارية وWPS — تطبيق عملي على متغيرات الإجراء', labelEn: 'Heat-input & WPS lab — hands-on practice on procedure variables' },
      { kind: 'quiz', id: 'curriculum:mod_weld_1', labelAr: 'اختبار وحدة أساسيات فحص اللحام', labelEn: 'Welding-inspection basics unit quiz' },
    ],
    coverage: 'complete',
  },
  {
    id: 'weld-heat-control',
    disciplineId: 'welding_inspection',
    level: 'analysis',
    statementAr: 'ربط المدخلات الحرارية بالبنية المجهرية والخواص الناتجة.',
    statementEn: 'Relate heat input to the resulting microstructure and properties.',
    links: [
      { kind: 'knowledge', id: 'heat', canonical: true, labelAr: 'درس المعرفة — المدخلات الحرارية', labelEn: 'Knowledge lesson — heat input' },
      { kind: 'simulator', id: 'exp-welding-heat-wps', labelAr: 'معمل المدخلات الحرارية وWPS', labelEn: 'Heat-input & WPS lab' },
      { kind: 'quiz', id: 'curriculum:mod_weld_2_met', labelAr: 'اختبار وحدة ميتالورجيا اللحام', labelEn: 'Weld-metallurgy unit quiz' },
    ],
    coverage: 'complete',
  },
  /* pwht_metallurgy */
  {
    id: 'pwht-cycle-verify',
    disciplineId: 'pwht_metallurgy',
    level: 'application',
    statementAr: 'التحقق من تنفيذ دورة المعالجة الحرارية وتوثيقها.',
    statementEn: 'Verify and document the execution of a heat-treatment cycle.',
    links: [
      { kind: 'knowledge', id: 'pwht', canonical: true, labelAr: 'درس المعرفة — المعالجة الحرارية بعد اللحام', labelEn: 'Knowledge lesson — PWHT' },
      { kind: 'simulator', id: 'exp-pwht-thermal-lab', labelAr: 'معمل الدورة الحرارية PWHT', labelEn: 'PWHT thermal-cycle lab' },
      { kind: 'practical', id: 'pa-pwht-tc-chart', labelAr: 'مهمة عملية — مخطط الثرموكبلات', labelEn: 'Practical task — thermocouple chart' },
      { kind: 'quiz', id: 'curriculum:mod_pwht_2_verification', labelAr: 'اختبار وحدة التحقق من المعالجة', labelEn: 'Treatment-verification unit quiz' },
    ],
    coverage: 'complete',
  },
  {
    id: 'pwht-structure-property',
    disciplineId: 'pwht_metallurgy',
    level: 'foundation',
    statementAr: 'ربط البنية المجهرية الناتجة عن المعالجة بخواص المادة.',
    statementEn: 'Relate the treatment-produced microstructure to material properties.',
    links: [
      { kind: 'knowledge', id: 'materials', canonical: true, labelAr: 'درس المعرفة — علم المعادن والبنية المجهرية', labelEn: 'Knowledge lesson — metallurgy & microstructure' },
      { kind: 'simulator', id: 'exp-materials-phase-lab', labelAr: 'معمل الأطوار والمعالجة', labelEn: 'Phases & treatment lab' },
    ],
    coverage: 'partial',
    noteAr: 'لا يوجد اختبار وحدة مستقل للبنية والخواص؛ يُغلق ضمن مقرر المواد التأسيسي المخطط.',
    noteEn: 'No standalone structure-and-properties unit test; closed within the planned materials foundation course.',
  },
  /* api_inspection */
  {
    id: 'api-remaining-life',
    disciplineId: 'api_inspection',
    level: 'application',
    statementAr: 'تقدير العمر المتبقي من قراءات السماكة ضمن شروط الكود وإصداره.',
    statementEn: 'Estimate remaining life from thickness readings under code-and-edition conditions.',
    links: [
      { kind: 'knowledge', id: 'remaining-life', canonical: true, labelAr: 'درس المعرفة — العمر المتبقي', labelEn: 'Knowledge lesson — remaining life' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 1, labelAr: 'كتاب سلامة الأصول ص1 — مرجع الحسابات وCML', labelEn: 'Integrity book p1 — calculations & CML reference' },
      { kind: 'simulator', id: 'exp-corrosion-remaining-life', labelAr: 'معمل التآكل والعمر المتبقي', labelEn: 'Corrosion & remaining-life lab' },
    ],
    coverage: 'partial',
    noteAr: 'اختبار الوحدة الحالي يغطي RBI وIOW لا حساب العمر؛ امتحان المستوى المستقل مخطط.',
    noteEn: 'The current unit quiz covers RBI/IOW, not life calculation; the standalone level exam is planned.',
  },
  {
    id: 'api-rbi-prioritise',
    disciplineId: 'api_inspection',
    level: 'analysis',
    statementAr: 'تفسير تحليل المخاطر RBI وترتيب أولويات الفحص.',
    statementEn: 'Interpret RBI analysis and prioritise inspection.',
    links: [
      { kind: 'knowledge', id: 'rbi', canonical: true, labelAr: 'درس المعرفة — RBI', labelEn: 'Knowledge lesson — RBI' },
      { kind: 'simulator', id: 'exp-rbi-ffs-lab', labelAr: 'معمل RBI وFFS', labelEn: 'RBI & FFS lab' },
      { kind: 'quiz', id: 'curriculum:mod_api_3_rbi_iow', labelAr: 'اختبار وحدة RBI وIOW', labelEn: 'RBI & IOW unit quiz' },
    ],
    coverage: 'complete',
  },
  /* coating_corrosion */
  {
    id: 'coat-measure-verify',
    disciplineId: 'coating_corrosion',
    level: 'application',
    statementAr: 'قياس سماكة الطلاء والتحقق من شروط القياس الميدانية.',
    statementEn: 'Measure coating thickness and verify field measurement conditions.',
    links: [
      { kind: 'knowledge', id: 'coating', canonical: true, labelAr: 'درس المعرفة — أنظمة الطلاء', labelEn: 'Knowledge lesson — coating systems' },
      { kind: 'simulator', id: 'exp-coating-dewpoint-lab', labelAr: 'معمل نقطة الندى', labelEn: 'Dew-point lab' },
      { kind: 'practical', id: 'pa-coat-dewpoint-dft', labelAr: 'مهمة عملية — نقطة الندى وDFT', labelEn: 'Practical task — dew point & DFT' },
      { kind: 'quiz', id: 'knowledge:coating', labelAr: 'اختبار المعرفة — الطلاء', labelEn: 'Knowledge quiz — coatings' },
    ],
    coverage: 'complete',
  },
  {
    id: 'corr-rate-life',
    disciplineId: 'coating_corrosion',
    level: 'analysis',
    statementAr: 'تقدير معدل التآكل من قراءات المتابعة وربطه بقرار العمر.',
    statementEn: 'Estimate corrosion rate from monitoring readings and tie it to the life decision.',
    links: [
      { kind: 'knowledge', id: 'corrosion', canonical: true, labelAr: 'درس المعرفة — التآكل', labelEn: 'Knowledge lesson — corrosion' },
      { kind: 'simulator', id: 'exp-corrosion-remaining-life', labelAr: 'معمل التآكل والعمر المتبقي', labelEn: 'Corrosion & remaining-life lab' },
      { kind: 'practical', id: 'pa-corr-tml-rl', labelAr: 'مهمة عملية — سماكة TML والعمر المتبقي', labelEn: 'Practical task — TML thickness & remaining life' },
    ],
    coverage: 'complete',
  },
  /* qa_qc */
  {
    id: 'qaqc-itp-holds',
    disciplineId: 'qa_qc',
    level: 'application',
    statementAr: 'قراءة ITP وتحديد نقاط الحجز والشهود وشهاداتها.',
    statementEn: 'Read an ITP and identify hold/witness points and their certificates.',
    links: [
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 6, canonical: true, labelAr: 'كتاب الطلاء والجودة ص6 — نقاط التوقف والشهود وشهادات EN 10204', labelEn: 'Coating/QA-QC book p6 — hold/witness points and EN 10204' },
      { kind: 'simulator', id: 'exp-qaqc-itp-lab', labelAr: 'معمل ITP', labelEn: 'ITP lab' },
      { kind: 'quiz', id: 'curriculum:mod_qaqc_2_audit', labelAr: 'اختبار وحدة التدقيق', labelEn: 'Audit unit quiz' },
    ],
    coverage: 'complete',
  },
  {
    id: 'qaqc-uncertainty-doc',
    disciplineId: 'qa_qc',
    level: 'foundation',
    statementAr: 'توثيق الإسناد القياسي وعدم اليقين مع نتائج الفحص.',
    statementEn: 'Document traceability and uncertainty with inspection results.',
    links: [
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 7, canonical: true, labelAr: 'كتاب الطلاء والجودة ص7 — الإسناد والارتياب وPOD', labelEn: 'Coating/QA-QC book p7 — traceability, uncertainty and POD' },
      { kind: 'knowledge', id: 'measurement', labelAr: 'درس المعرفة — القياس وعدم اليقين', labelEn: 'Knowledge lesson — measurement & uncertainty' },
    ],
    coverage: 'partial',
    noteAr: 'لا يوجد اختبار مستقل للتوثيق الإحصائي؛ يُغلق ضمن امتحانات المستوى المخططة.',
    noteEn: 'No standalone statistical-documentation test; closed within the planned level exams.',
  },
  /* asset_integrity_rope */
  {
    id: 'int-damage-mechanism',
    disciplineId: 'asset_integrity_rope',
    level: 'foundation',
    statementAr: 'ربط آلية التلف في الخدمة بطريقة الفحص المناسبة لها.',
    statementEn: 'Link the in-service damage mechanism to its suitable inspection method.',
    links: [
      { kind: 'book', id: 'book-api-integrity', pageNumber: 3, canonical: true, gatedRegisterId: 'rev-api-cui-scenario', labelAr: 'كتاب سلامة الأصول ص3 — مرجع آليات التلف (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p3 — damage-mechanism reference (page blocked pending technical review)' },
      { kind: 'knowledge', id: 'corrosion', labelAr: 'درس المعرفة — التآكل', labelEn: 'Knowledge lesson — corrosion' },
    ],
    coverage: 'partial',
    noteAr: 'الصفحة المرجعية محجوزة للمراجعة الفنية وتُدرَّس كمفهوم؛ اختبار الآليات المستقل مخطط.',
    noteEn: 'The reference page is publication-blocked and studied as concept; the standalone mechanisms test is planned.',
  },
  {
    id: 'int-ffs-conditions',
    disciplineId: 'asset_integrity_rope',
    level: 'analysis',
    statementAr: 'شرح شروط تقييم الصلاحية للخدمة ومستوياته دون إصدار قرار فني.',
    statementEn: 'Explain fitness-for-service assessment conditions and levels without issuing a technical decision.',
    links: [
      { kind: 'book', id: 'book-api-integrity', pageNumber: 5, canonical: true, gatedRegisterId: 'rev-api-rsf', labelAr: 'كتاب سلامة الأصول ص5 — مستويات FFS (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p5 — FFS levels (page blocked pending technical review)' },
      { kind: 'simulator', id: 'exp-rbi-ffs-lab', labelAr: 'معمل RBI وFFS — سياق تعليمي', labelEn: 'RBI & FFS lab — educational context' },
    ],
    coverage: 'partial',
    noteAr: 'القرار الفني الكامل عمل مختص مؤهل وفق API 579-1 بإصداره؛ المحتوى هنا تعليمي والصفحة محجوزة.',
    noteEn: 'The full technical decision is qualified-specialist work under API 579-1 in its edition; content here is educational and the page is blocked.',
  },
];

/* ------------------------------------------------------------------ */
/* الدورة المتكاملة: من طلب الفحص إلى التقرير                          */
/* ------------------------------------------------------------------ */

export type CaseCycleStageId = 'request' | 'documents' | 'method-selection' | 'execution' | 'reporting';

export interface CaseCycleStage {
  id: CaseCycleStageId;
  titleAr: string;
  titleEn: string;
  purposeAr: string;
  purposeEn: string;
  canonical: MethodPathLink;
  supporting: MethodPathLink[];
}

export const CASE_CYCLE_STAGES: CaseCycleStage[] = [
  {
    id: 'request',
    titleAr: '1 · طلب الفحص وتحديد نطاقه',
    titleEn: '1 · Inspection request and scope',
    purposeAr: 'صياغة ما طلبه صاحب العمل فعلاً: ما الجزء، ما العيب المشتبه، وماذا يستطيع الفحص أن يجيب — قبل أي اختيار.',
    purposeEn: 'State what the client actually requested: which part, which suspected flaw, and what inspection can answer — before any selection.',
    canonical: { kind: 'book', id: 'book-intro', pageNumber: 2, canonical: true, labelAr: 'كتاب المقدمة ص2 — ماذا تخدم كل طريقة ومناطق تطبيقها', labelEn: 'Intro book p2 — what each method serves and its application areas' },
    supporting: [
      { kind: 'knowledge', id: 'safety', labelAr: 'درس المعرفة — السلامة وحدود المحاكاة التعليمية', labelEn: 'Knowledge lesson — safety and educational-simulation limits' },
    ],
  },
  {
    id: 'documents',
    titleAr: '2 · مراجعة المستندات والكود والإجراء',
    titleEn: '2 · Reviewing documents, code and procedure',
    purposeAr: 'تحديد الكود الحاكم وإصداره والإجراء المعتمد ونقاط الحجز — قرار القبول يُبنى عليها لا على الذاكرة.',
    purposeEn: 'Identify the governing code and edition, the approved procedure and hold points — acceptance is built on them, never from memory.',
    canonical: { kind: 'book', id: 'book-intro', pageNumber: 5, canonical: true, labelAr: 'كتاب المقدمة ص5 — خارطة الكودات: أي كود يحكم هذا العمل', labelEn: 'Intro book p5 — the code map: which code governs this job' },
    supporting: [
      { kind: 'book', id: 'book-intro', pageNumber: 6, labelAr: 'كتاب المقدمة ص6 — مراجعة واعتماد الإجراءات المكتوبة', labelEn: 'Intro book p6 — reviewing and approving written procedures' },
    ],
  },
  {
    id: 'method-selection',
    titleAr: '3 · اختيار الطريقة وتبريرها',
    titleEn: '3 · Method selection and justification',
    purposeAr: 'اختيار عائلة الطريقة من خاصية العيب والمادة والهندسة والوصول، مع التصريح بالشروط — وجدول «الخاصية ← الطريقة» في المقرر التأسيسي مرجع التصميم.',
    purposeEn: 'Select the method family from flaw property, material, geometry and access, stating the conditions — the property→method matrix in the foundations curriculum is the design reference.',
    canonical: { kind: 'nde-ed', id: 'nde-physics', canonical: true, labelAr: 'مقرر NDE-Ed — الفيزياء: كل طريقة وخاصيتها', labelEn: 'NDE-Ed course — physics: each method and its property' },
    supporting: [
      { kind: 'book', id: 'book-intro', pageNumber: 2, labelAr: 'كتاب المقدمة ص2 — القيود الهندسية لكل طريقة', labelEn: 'Intro book p2 — engineering limits of each method' },
    ],
  },
  {
    id: 'execution',
    titleAr: '4 · التنفيذ والتسجيل',
    titleEn: '4 · Execution and recording',
    purposeAr: 'تنفيذ الفحص وفق الإجراء المعتمد وتسجيل ما يلزم مع كل قراءة: الوحدة والجهاز والمرجع وشروط السطح.',
    purposeEn: 'Execute per the approved procedure and record what belongs with every reading: unit, instrument, reference and surface conditions.',
    canonical: { kind: 'knowledge', id: 'measurement', canonical: true, labelAr: 'درس المعرفة — ما يُسجَّل مع كل قراءة', labelEn: 'Knowledge lesson — what is recorded with every reading' },
    supporting: [
      { kind: 'simulator', id: 'exp-measurement-uncertainty', labelAr: 'معمل عدم اليقين في القياس', labelEn: 'Measurement-uncertainty lab' },
    ],
  },
  {
    id: 'reporting',
    titleAr: '5 · التقييم وإصدار التقرير',
    titleEn: '5 · Evaluation and report issuance',
    purposeAr: 'تقييم النتيجة مقابل متطلب الكود وإصداره، وتوثيق القرار وما يترتب على عدم المطابقة — التقرير يصف ويقرر ضمن صلاحيته.',
    purposeEn: 'Evaluate the result against the code requirement and edition, document the decision and what nonconformity triggers — the report describes and decides within its authority.',
    canonical: { kind: 'book', id: 'book-coating-qaqc', pageNumber: 8, canonical: true, labelAr: 'كتاب الطلاء والجودة ص8 — NCR/CAPA: ماذا يترتب على عدم المطابقة', labelEn: 'Coating/QA-QC book p8 — NCR/CAPA: what nonconformity triggers' },
    supporting: [
      { kind: 'nde-ed', id: 'vt-records', labelAr: 'درس NDE-Ed — التوثيق والسجلات', labelEn: 'NDE-Ed lesson — records' },
      { kind: 'knowledge', id: 'quality', labelAr: 'درس المعرفة — إدارة الجودة والتوثيق', labelEn: 'Knowledge lesson — quality management & records' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* دفتر الحالات المتكامل — الحالات الست القائمة بعد ترقيتها           */
/* ------------------------------------------------------------------ */

export interface CaseStageGuidance {
  stageId: CaseCycleStageId;
  guidanceAr: string;
  guidanceEn: string;
  /** نقطة القرار الوسيطة: ما الذي يقرره المتعلم ويوثقه هنا. */
  decisionAr: string;
  decisionEn: string;
}

export interface IntegratedCase {
  /** مطابق لمعرّف الحالة في ACADEMY_CASES. */
  id: string;
  disciplineId: string;
  methodCode: string;
  titleAr: string;
  titleEn: string;
  contextAr: string;
  contextEn: string;
  /** موارد قائمة فعلاً تسند الحالة؛ مرجع واحد canonical. */
  resources: MethodPathLink[];
  stages: CaseStageGuidance[];
  documentationAr: string[];
  documentationEn: string[];
  limitsAr: string;
  limitsEn: string;
  plannedAr: string;
  plannedEn: string;
}

export const INTEGRATED_CASES: IntegratedCase[] = [
  {
    id: 'case-ut-thickness',
    disciplineId: 'conventional_ndt',
    methodCode: 'UT',
    titleAr: 'حالة UT: قياس سماكة جدار بقراءات متعددة',
    titleEn: 'Case UT: wall-thickness measurement with multiple readings',
    contextAr: 'طلب فحص سماكة جدار وعاء من نقاط محددة؛ القراءات المتكررة متقاربة لكنها قد تخفي انحيازاً منهجياً.',
    contextEn: 'A wall-thickness request on a vessel at defined points; repeated readings cluster tightly yet may hide systematic bias.',
    resources: [
      { kind: 'knowledge', id: 'measurement', canonical: true, labelAr: 'درس المعرفة — الدقة والتكرارية والانحياز', labelEn: 'Knowledge lesson — accuracy, repeatability and bias' },
      { kind: 'knowledge', id: 'ut', labelAr: 'درس المعرفة — UT وقياس السماكة', labelEn: 'Knowledge lesson — UT and thickness gauging' },
      { kind: 'simulator', id: 'exp-measurement-uncertainty', labelAr: 'معمل عدم اليقين في القياس', labelEn: 'Measurement-uncertainty lab' },
      { kind: 'practical', id: 'pa-ut-calibration', labelAr: 'مهمة عملية — معايرة UT', labelEn: 'Practical task — UT calibration' },
    ],
    stages: [
      { stageId: 'request', guidanceAr: 'حدد نقاط القياس المطلوبة ولماذا، وما الذي سيجيب عنه القياس وما لن يجيب عنه.', guidanceEn: 'Define the requested measurement points and why, and what the measurement will and will not answer.', decisionAr: 'قرار: هل الطلب قياس سماكة أم تقييم قبول؟ ومن يملك قرار القبول؟', decisionEn: 'Decision: is the request a measurement or an acceptance assessment — and who owns the acceptance decision?' },
      { stageId: 'documents', guidanceAr: 'حدد الكود والإجراء المعتمدين لقياس السماكة ونقاط الحجز المطلوبة.', guidanceEn: 'Identify the code and approved procedure for thickness measurement and required hold points.', decisionAr: 'قرار: أي كود وإصدار يحكمان هذا القياس، وأي إجراء معتمد يُتبع؟', decisionEn: 'Decision: which code and edition govern this measurement, and which approved procedure applies?' },
      { stageId: 'method-selection', guidanceAr: 'برر اختيار UT لقياس السماكة من خاصية المادة والوصول من سطح واحد.', guidanceEn: 'Justify choosing UT for thickness from material property and single-surface access.', decisionAr: 'قرار: هل تكفي الطريقة وحدها أم يلزم قياس مكمل؟ ولماذا؟', decisionEn: 'Decision: does the method suffice alone or is a complementary measurement needed, and why?' },
      { stageId: 'execution', guidanceAr: 'عاير الجهاز، سجل الوحدة والجهاز والمرجع وحالة السطح مع كل قراءة، وكرر القياس.', guidanceEn: 'Calibrate, record unit, instrument, reference and surface condition with every reading, and repeat.', decisionAr: 'قرار: هل القراءات المتقاربة تعني دقة — أم يلزم تحقق من الانحياز المرجعي؟', decisionEn: 'Decision: does tight clustering mean accuracy — or is reference-bias verification required?' },
      { stageId: 'reporting', guidanceAr: 'احسب المتوسط والتشتت مع عدم اليقين، وأصدر تقريراً يصف النتيجة ضمن شروطها.', guidanceEn: 'Compute average and scatter with uncertainty, and issue a report describing the result within its conditions.', decisionAr: 'قرار: ماذا يُذكر في التقرير عن شروط القياس، ومتى يُرفع عدم مطابقة بدل إصدار نتيجة؟', decisionEn: 'Decision: what measurement conditions must the report state, and when is a nonconformity raised instead of issuing a result?' },
    ],
    documentationAr: ['نقاط القياس وإحداثياتها', 'هوية الجهاز ومرجع المعايرة وتاريخها', 'القراءات الخام والمتوسط والتشتت وعدم اليقين', 'شروط السطح والحرارة والاقتران'],
    documentationEn: ['Measurement points and coordinates', 'Instrument ID, calibration reference and date', 'Raw readings, average, scatter and uncertainty', 'Surface, temperature and coupling conditions'],
    limitsAr: 'هذه الحالة تدريب تعليمي من موارد قائمة — ليست إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا تمنح ISO 9712 ولا ASNT SNT-TC-1A.',
    limitsEn: 'This case is educational training built from existing resources — not proof of field experience nor a professional qualification, and it grants neither ISO 9712 nor ASNT SNT-TC-1A.',
    plannedAr: 'تسجيل القرارات الوسيطة صار متاحاً في سجل قرارات محلي؛ يبقى التحقق بمُقيِّم وتقرير الحالة المولَّد آلياً مخططين (case-request-to-report).',
    plannedEn: 'Logging intermediate decisions is now available in a local decision log; assessor verification and an auto-generated case report remain planned (case-request-to-report).',
  },
  {
    id: 'case-pt-crack',
    disciplineId: 'conventional_ndt',
    methodCode: 'PT',
    titleAr: 'حالة PT: تشخيص شرخ سطحي في ألومنيوم',
    titleEn: 'Case PT: diagnosing a surface crack in aluminium',
    contextAr: 'دلالة خطية ظهرت بعد دورة سائل نافذ على وصلة ألومنيوم؛ المطلوب تشخيصها وتوثيقها وفصل الوصف عن القبول.',
    contextEn: 'A linear indication appeared after a penetrant cycle on an aluminium weld; diagnose and record it, separating description from acceptance.',
    resources: [
      { kind: 'knowledge', id: 'pt', canonical: true, labelAr: 'درس المعرفة — السائل النافذ', labelEn: 'Knowledge lesson — penetrant testing' },
      { kind: 'book', id: 'book-pt', pageNumber: 6, labelAr: 'كتاب PT ص6 — الدلالات الحقيقية والزائفة وغير ذات الصلة', labelEn: 'PT book p6 — true, false and irrelevant indications' },
      { kind: 'simulator', id: 'exp-pt-capillary-lab', labelAr: 'معمل الخاصية الشعرية', labelEn: 'Capillarity lab' },
      { kind: 'practical', id: 'pa-pt-cycle', labelAr: 'مهمة عملية — دورة سائل نافذ', labelEn: 'Practical task — penetrant cycle' },
    ],
    stages: [
      { stageId: 'request', guidanceAr: 'حدد الوصلة المشتبه بها ونوع العيب المتوقع من الخدمة.', guidanceEn: 'Define the suspected joint and the flaw type expected from service.', decisionAr: 'قرار: لماذا PT هو المناسب هنا — وما الذي لا يكشفه؟', decisionEn: 'Decision: why is PT the right method here — and what can it not reveal?' },
      { stageId: 'documents', guidanceAr: 'حدد الكود والإجراء وعائلة المادة النافذة المعتمدة ونوع الفحص.', guidanceEn: 'Identify the code, procedure, approved penetrant family and examination type.', decisionAr: 'قرار: أي كود وإصدار يحكمان قبول الدلالات في هذه الوصلة؟', decisionEn: 'Decision: which code and edition govern indication acceptance on this joint?' },
      { stageId: 'method-selection', guidanceAr: 'برر الطريقة من كون العيب مفتوحاً على السطح والمادة غير مسامية.', guidanceEn: 'Justify the method from the flaw being surface-breaking and the material non-porous.', decisionAr: 'قرار: هل حالة السطح تسمح بالفحص أم يلزم تحضير؟', decisionEn: 'Decision: does the surface condition permit examination or is preparation required?' },
      { stageId: 'execution', guidanceAr: 'نفذ الدورة بأزمنتها الموثقة وتحقق من الإضاءة والإزالة.', guidanceEn: 'Run the cycle with documented timings and verify lighting and removal.', decisionAr: 'قرار: هل الدلالة حقيقية أم زائفة أو أثر إزالة ناقصة — وكيف تتحقق؟', decisionEn: 'Decision: is the indication true, false, or incomplete-removal artefact — and how do you verify?' },
      { stageId: 'reporting', guidanceAr: 'صف الدلالة (موضع، طول، شكل) وافصل الوصف عن قرار الكود.', guidanceEn: 'Describe the indication (location, length, shape) and separate description from the code decision.', decisionAr: 'قرار: ماذا يُكتب في التقرير كوصف، وماذا يُترك لجدول الكود وإصداره؟', decisionEn: 'Decision: what goes in the report as description, and what is left to the code table and edition?' },
    ],
    documentationAr: ['حالة السطح وتحضيره', 'عائلة المادة وأزمنة الدورة والإضاءة', 'وصف الدلالة وموضعها وأبعادها', 'مرجع الكود وإصداره ونوع الفحص'],
    documentationEn: ['Surface condition and preparation', 'Material family, cycle timings and lighting', 'Indication description, location and dimensions', 'Code reference, edition and examination type'],
    limitsAr: 'هذه الحالة تدريب تعليمي من موارد قائمة — ليست إثبات خبرة ميدانية ولا تأهيلاً مهنياً، وقرار القبول نفسه من الكود وإصداره لا من الحالة.',
    limitsEn: 'This case is educational training from existing resources — not proof of field experience nor a professional qualification, and the acceptance decision itself comes from the code and edition, not from the case.',
    plannedAr: 'السيناريو التفاعلي الكامل بتسجيل القرارات الوسيطة ما زال مخططاً (case-request-to-report).',
    plannedEn: 'Logging intermediate decisions is now available in a local decision log; assessor verification and an auto-generated case report remain planned (case-request-to-report).',
  },
  {
    id: 'case-mt-orientation',
    disciplineId: 'conventional_ndt',
    methodCode: 'MT',
    titleAr: 'حالة MT: عيب مفقود موازٍ للمجال',
    titleEn: 'Case MT: a flaw missed because it lay parallel to the field',
    contextAr: 'فحص جسيمات مغناطيسية لم يُظهر عيباً اكتُشف لاحقاً بطريقة أخرى؛ السبب اتجاه المغنطة.',
    contextEn: 'A magnetic-particle examination missed a flaw later found by another method; the cause was magnetisation direction.',
    resources: [
      { kind: 'knowledge', id: 'mt', canonical: true, labelAr: 'درس المعرفة — الجسيمات المغناطيسية', labelEn: 'Knowledge lesson — magnetic particle testing' },
      { kind: 'book', id: 'book-mt', pageNumber: 1, labelAr: 'كتاب MT ص1 — النطاقات المغناطيسية وتسرب الفيض', labelEn: 'MT book p1 — magnetic fields and flux leakage' },
      { kind: 'practical', id: 'pa-mt-current', labelAr: 'مهمة عملية — تمغنط وحساب تيار', labelEn: 'Practical task — magnetisation and current' },
    ],
    stages: [
      { stageId: 'request', guidanceAr: 'أعد بناء ما طُلب أصلاً: أي عيب كان متوقعاً وبأي اتجاه؟', guidanceEn: 'Reconstruct the original request: which flaw was expected and in which orientation?', decisionAr: 'قرار: هل حدد الطلب اتجاه العيب المشتبه — ومن يحدده؟', decisionEn: 'Decision: did the request state the suspected flaw orientation — and who defines it?' },
      { stageId: 'documents', guidanceAr: 'راجع الإجراء المعتمد: هل تطلب اتجاهي مغنطة متعامدين؟', guidanceEn: 'Review the approved procedure: does it require two orthogonal magnetisation directions?', decisionAr: 'قرار: ماذا نص الإجراء المعتمد على اتجاهات المغنطة لهذه الهندسة؟', decisionEn: 'Decision: what did the approved procedure require for magnetisation directions on this geometry?' },
      { stageId: 'method-selection', guidanceAr: 'اربط حساسية الطريقة باتجاه العيب بالنسبة للمجال المغناطيسي.', guidanceEn: 'Tie the method sensitivity to flaw orientation relative to the magnetic field.', decisionAr: 'قرار: متى يكون العيب غير قابل للكشف بهذه الطريقة مهما كانت شدة المجال؟', decisionEn: 'Decision: when is a flaw undetectable by this method regardless of field strength?' },
      { stageId: 'execution', guidanceAr: 'خطط اتجاهي مغنطة متعامدين ووثق كل اتجاه وشدة المجال المستخدمة.', guidanceEn: 'Plan two orthogonal magnetisation directions and document each with the field strength used.', decisionAr: 'قرار: كيف تثبت أن المجال كان كافياً وبالاتجاه الصحيح؟', decisionEn: 'Decision: how do you demonstrate the field was adequate and correctly oriented?' },
      { stageId: 'reporting', guidanceAr: 'وثق درس الحالة: ماذا يُذكر عن حدود الطريقة واتجاه الكشف في التقرير؟', guidanceEn: 'Document the lesson: what must the report state about method limits and detection orientation?', decisionAr: 'قرار: هل يُبلغ التقرير عن اتجاه الكشف المستخدم وحدوده؟', decisionEn: 'Decision: does the report state the detection orientation used and its limits?' },
    ],
    documentationAr: ['اتجاهات المغنطة وشهادتها', 'شدة المجال وطريقة التحقق', 'اتجاه العيب المتوقع وفعلي المكتشف', 'حدود الطريقة كما وردت في الإجراء'],
    documentationEn: ['Magnetisation directions and their verification', 'Field strength and verification method', 'Expected and actual flaw orientation', 'Method limits as stated in the procedure'],
    limitsAr: 'هذه الحالة تدريب تعليمي من موارد قائمة — ليست إثبات خبرة ميدانية ولا تأهيلاً مهنياً.',
    limitsEn: 'This case is educational training from existing resources — not proof of field experience nor a professional qualification.',
    plannedAr: 'السيناريو التفاعلي الكامل بتسجيل القرارات الوسيطة ما زال مخططاً (case-request-to-report).',
    plannedEn: 'Logging intermediate decisions is now available in a local decision log; assessor verification and an auto-generated case report remain planned (case-request-to-report).',
  },
  {
    id: 'case-rt-density',
    disciplineId: 'conventional_ndt',
    methodCode: 'RT',
    titleAr: 'حالة RT: قراءة كثافة فلم خارج نطاق الإجراء',
    titleEn: 'Case RT: a film-density reading outside the procedure range',
    contextAr: 'قراءة كثافة على فيلم إشعاعي خارج ما يسمح به الإجراء المعتمد؛ المطلوب تشخيص السبب والتصرف الصحيح.',
    contextEn: 'A density reading on a radiographic film falls outside what the approved procedure allows; diagnose the cause and act correctly.',
    resources: [
      { kind: 'knowledge', id: 'rt', canonical: true, labelAr: 'درس المعرفة — التصوير الإشعاعي', labelEn: 'Knowledge lesson — radiography' },
      { kind: 'book', id: 'book-rt', pageNumber: 4, labelAr: 'كتاب RT ص4 — الكثافة الضوئية والمعالجة', labelEn: 'RT book p4 — optical density and processing' },
      { kind: 'practical', id: 'pa-rt-image-quality', labelAr: 'مهمة عملية — جودة صورة إشعاعية', labelEn: 'Practical task — radiographic image quality' },
    ],
    stages: [
      { stageId: 'request', guidanceAr: 'حدد ما إذا كانت الصورة أُنتجت أصلاً لتلبية طلب فحص قائم وبأي إجراء.', guidanceEn: 'Establish whether the image was produced for an existing inspection request and under which procedure.', decisionAr: 'قرار: هل القراءة الشاذة تخص فيلماً معتمداً ضمن طلب قائم — أم صورة تدريبية؟', decisionEn: 'Decision: does the abnormal reading belong to a film under an existing request — or a training image?' },
      { stageId: 'documents', guidanceAr: 'ارجع إلى الإجراء المعتمد: ما نطاق الكثافة المطلوب ومن يحدده؟', guidanceEn: 'Consult the approved procedure: what density range is required and who defines it?', decisionAr: 'قرار: أي مستند يحدد نطاق الكثافة المقبول — الإجراء أم الكود أم العقد؟', decisionEn: 'Decision: which document defines the acceptable density range — procedure, code or contract?' },
      { stageId: 'method-selection', guidanceAr: 'اربط جودة الصورة بقدرتها على إظهار العيوب المطلوب كشفها — لا بالكثافة وحدها.', guidanceEn: 'Tie image quality to its ability to reveal the required flaws — not to density alone.', decisionAr: 'قرار: هل الكثافة وحدها تكفي للحكم على صلاحية الصورة؟', decisionEn: 'Decision: is density alone sufficient to judge image usability?' },
      { stageId: 'execution', guidanceAr: 'تحقق من المعالجة والتعريض وسجلاتهما قبل أي استنتاج.', guidanceEn: 'Verify processing and exposure and their records before any conclusion.', decisionAr: 'قرار: هل السبب في التعريض أم المعالجة — وما الدليل من السجلات؟', decisionEn: 'Decision: is the cause exposure or processing — and what evidence do the records show?' },
      { stageId: 'reporting', guidanceAr: 'وثق النتيجة وقرار إعادة التصوير أو عدم المطابقة حسب الإجراء.', guidanceEn: 'Document the result and the re-shoot or nonconformity decision per the procedure.', decisionAr: 'قرار: متى تُعاد الصورة ومتى يُرفع عدم مطابقة — ومن يقرر؟', decisionEn: 'Decision: when is the image re-shot and when is a nonconformity raised — and who decides?' },
    ],
    documentationAr: ['قراءة الكثافة والجهاز المستخدم ومعايرته', 'سجلات التعريض والمعالجة', 'مرجع الإجراء ونطاقه', 'قرار الإعادة أو عدم المطابقة ومبرره'],
    documentationEn: ['Density reading, instrument used and its calibration', 'Exposure and processing records', 'Procedure reference and its range', 'Re-shoot or nonconformity decision and its rationale'],
    limitsAr: 'هذه الحالة تدريب تعليمي من موارد قائمة — ليست إثبات خبرة ميدانية ولا تأهيلاً مهنياً، وأرقام النطاقات تُقرأ من الإجراء والكود بإصداريهما.',
    limitsEn: 'This case is educational training from existing resources — not proof of field experience nor a professional qualification, and range values are read from the procedure and code in their editions.',
    plannedAr: 'السيناريو التفاعلي الكامل بتسجيل القرارات الوسيطة ما زال مخططاً (case-request-to-report).',
    plannedEn: 'Logging intermediate decisions is now available in a local decision log; assessor verification and an auto-generated case report remain planned (case-request-to-report).',
  },
  {
    id: 'case-weld-heat',
    disciplineId: 'welding_inspection',
    methodCode: 'WELDING',
    titleAr: 'حالة لحام: مدخلات حرارة وصلة وأثرها على الإجراء',
    titleEn: 'Case weld: joint heat input and its effect on the procedure',
    contextAr: 'قيمة مدخلات حرارة منفذة خارج ما يغطيه سجل تأهيل الإجراء؛ المطلوب تحديد التصرف ضمن الكود.',
    contextEn: 'An executed heat-input value falls outside what the procedure qualification record covers; determine the action within the code.',
    resources: [
      { kind: 'knowledge', id: 'heat', canonical: true, labelAr: 'درس المعرفة — المدخلات الحرارية', labelEn: 'Knowledge lesson — heat input' },
      { kind: 'knowledge', id: 'wps', labelAr: 'درس المعرفة — WPS وPQR والمتغيرات', labelEn: 'Knowledge lesson — WPS, PQR and variables' },
      { kind: 'simulator', id: 'exp-welding-heat-wps', labelAr: 'معمل المدخلات الحرارية وWPS', labelEn: 'Heat-input & WPS lab' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 6, labelAr: 'كتاب أكواد اللحام ص6 — المتغيرات الجوهرية', labelEn: 'Welding Codes book p6 — essential variables' },
    ],
    stages: [
      { stageId: 'request', guidanceAr: 'حدد الوصلة والعملية والمعاملة الحرارية المطلوبة من خدمة الوصلة.', guidanceEn: 'Define the joint, process and what the joint service demands.', decisionAr: 'قرار: هل الانحراف في وصلة خدمة عادية أم حرجة — ومن يحدد؟', decisionEn: 'Decision: is the deviation on a normal or critical-service joint — and who determines that?' },
      { stageId: 'documents', guidanceAr: 'ارجع إلى WPS وPQR: أي متغير جوهري تأثر بقيمة المدخلات الحرارية؟', guidanceEn: 'Consult the WPS/PQR: which essential variable is affected by the heat-input value?', decisionAr: 'قرار: هل القيمة خارج نطاق متغير جوهري أم متغير غير جوهري — حسب الكود والإصدار؟', decisionEn: 'Decision: is the value outside an essential or non-essential variable — per the code and edition?' },
      { stageId: 'method-selection', guidanceAr: 'حدد الفحص الإضافي الذي قد يتطلبه الكود عند خروج متغير جوهري عن نطاقه.', guidanceEn: 'Identify the additional examination the code may require when an essential variable leaves its range.', decisionAr: 'قرار: هل يلزم فحص إضافي أم إعادة تأهيل إجراء — وما المرجع؟', decisionEn: 'Decision: is additional examination required or procedure requalification — and from which reference?' },
      { stageId: 'execution', guidanceAr: 'وثق القيم المنفذة الفعلية وظروف الوصلة كما نُفذت.', guidanceEn: 'Document the actual executed values and joint conditions as welded.', decisionAr: 'قرار: كيف تثبت ما نُفذ فعلاً لا ما خُطط له؟', decisionEn: 'Decision: how do you evidence what was actually executed, not what was planned?' },
      { stageId: 'reporting', guidanceAr: 'أصدر تقرير عدم المطابقة أو القبول حسب ما يقرره الكود وإصداره.', guidanceEn: 'Issue a nonconformity or acceptance report per what the code and edition decide.', decisionAr: 'قرار: من يملك قرار قبول الانحراف — المفتش أم المهندس أم صاحب العمل؟', decisionEn: 'Decision: who owns the deviation-acceptance decision — inspector, engineer or client?' },
    ],
    documentationAr: ['القيم المنفذة للمدخلات الحرارة', 'مرجع WPS/PQR ومتغيراتهما', 'بند الكود وإصداره المنطبقان', 'قرار عدم المطابقة أو القبول ومالكه'],
    documentationEn: ['Executed heat-input values', 'WPS/PQR reference and its variables', 'Applicable code clause and edition', 'Nonconformity or acceptance decision and its owner'],
    limitsAr: 'هذه الحالة تدريب تعليمي من موارد قائمة — ليست إثبات خبرة ميدانية ولا تأهيلاً مهنياً، وحدود المتغيرات تُقرأ من الكود وإصداره.',
    limitsEn: 'This case is educational training from existing resources — not proof of field experience nor a professional qualification, and variable limits are read from the code and edition.',
    plannedAr: 'السيناريو التفاعلي الكامل بتسجيل القرارات الوسيطة ما زال مخططاً (case-request-to-report).',
    plannedEn: 'Logging intermediate decisions is now available in a local decision log; assessor verification and an auto-generated case report remain planned (case-request-to-report).',
  },
  {
    id: 'case-api-life',
    disciplineId: 'api_inspection',
    methodCode: 'API',
    titleAr: 'حالة API: عمر متبقٍ من قراءات سماكة',
    titleEn: 'Case API: remaining life from thickness readings',
    contextAr: 'قراءات سماكة دورية على خط أنابيب؛ المطلوب تقدير العمر المتبقي ضمن شروط الكود وإصداره واتخاذ توصية فحص.',
    contextEn: 'Periodic thickness readings on a piping line; estimate remaining life under code-and-edition conditions and make an inspection recommendation.',
    resources: [
      { kind: 'knowledge', id: 'remaining-life', canonical: true, labelAr: 'درس المعرفة — العمر المتبقي', labelEn: 'Knowledge lesson — remaining life' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 1, labelAr: 'كتاب سلامة الأصول ص1 — مرجع الحسابات وCML', labelEn: 'Integrity book p1 — calculations & CML reference' },
      { kind: 'simulator', id: 'exp-corrosion-remaining-life', labelAr: 'معمل التآكل والعمر المتبقي', labelEn: 'Corrosion & remaining-life lab' },
    ],
    stages: [
      { stageId: 'request', guidanceAr: 'حدد الجزء والخدمة وسبب طلب التقييم: فحص دوري أم تغير خدمة أم ملاحظة.', guidanceEn: 'Define the part, service and reason for the assessment: periodic inspection, service change or a finding.', decisionAr: 'قرار: ما سؤال صاحب العمل الحقيقي — ومن يعتمد التوصية؟', decisionEn: 'Decision: what is the client’s real question — and who approves the recommendation?' },
      { stageId: 'documents', guidanceAr: 'حدد الكود الحاكم للتقييم وإصداره وبيانات التصميم المتاحة.', guidanceEn: 'Identify the governing assessment code and edition and available design data.', decisionAr: 'قرار: أي كود وإصدار يحكمان حساب العمر — وما البيانات الناقصة؟', decisionEn: 'Decision: which code and edition govern the life calculation — and what data is missing?' },
      { stageId: 'method-selection', guidanceAr: 'تحقق أن القراءات من نقاط CML صالحة وبطريقة قياس موثقة.', guidanceEn: 'Verify readings come from valid CMLs with a documented measurement method.', decisionAr: 'قرار: هل القراءات ممثلة لمعدل تآكل — أم يلزم تحقق إضافي؟', decisionEn: 'Decision: do the readings represent a corrosion rate — or is additional verification needed?' },
      { stageId: 'execution', guidanceAr: 'احسب معدل التآكل والعمر المتبقي بشروط الكود وإصداره — لا بذاكرة الأرقام.', guidanceEn: 'Compute corrosion rate and remaining life under the code and edition conditions — never from remembered numbers.', decisionAr: 'قرار: هل الشروط الافتراضية للحساب محققة في هذه الحالة؟', decisionEn: 'Decision: are the calculation’s assumed conditions actually met in this case?' },
      { stageId: 'reporting', guidanceAr: 'أصدر توصية الفحص التالية وفترتها ضمن صلاحيتك التعليمية وحدودها.', guidanceEn: 'Issue the next-inspection recommendation and its interval within your educational authority and limits.', decisionAr: 'قرار: ماذا تذكر التوصية عن شروط الحساب وحدودها — ومتى يُحال القرار لمختص؟', decisionEn: 'Decision: what must the recommendation state about calculation conditions and limits — and when is the decision referred to a specialist?' },
    ],
    documentationAr: ['نقاط CML وسجل قراءاتها وتواريخها', 'الكود وإصداره وبيانات التصميم المستخدمة', 'طريقة الحساب وافتراضاتها', 'التوصية وفترتها ومالك القرار'],
    documentationEn: ['CML points, reading records and dates', 'Code, edition and design data used', 'Calculation method and assumptions', 'Recommendation, interval and decision owner'],
    limitsAr: 'هذه الحالة تدريب تعليمي من موارد قائمة — ليست إثبات خبرة ميدانية ولا تأهيلاً مهنياً، وقرار الصلاحية النهائي عمل مختص مؤهل وفق الكود وإصداره.',
    limitsEn: 'This case is educational training from existing resources — not proof of field experience nor a professional qualification, and the final fitness decision is qualified-specialist work under the code and edition.',
    plannedAr: 'السيناريو التفاعلي الكامل بتسجيل القرارات الوسيطة ما زال مخططاً (case-request-to-report).',
    plannedEn: 'Logging intermediate decisions is now available in a local decision log; assessor verification and an auto-generated case report remain planned (case-request-to-report).',
  },
];

/* ------------------------------------------------------------------ */
/* تقرير تغطية وسم الأسئلة (نوع التفكير × الصعوبة) — من البيانات الحية */
/* ------------------------------------------------------------------ */

export interface QuizTaxonomySummary {
  lessons: number;
  questions: number;
  withCategory: number;
  withDifficulty: number;
  byCategory: Record<string, number>;
  byDifficulty: Record<string, number>;
}

/** يحسب تغطية وسم الأسئلة من دروس NDE-Ed الحية — بلا أرقام مدعاة. */
export function quizTaxonomySummary(): QuizTaxonomySummary {
  const summary: QuizTaxonomySummary = {
    lessons: NDE_ED_LESSONS.length,
    questions: 0,
    withCategory: 0,
    withDifficulty: 0,
    byCategory: {},
    byDifficulty: {},
  };
  for (const lesson of NDE_ED_LESSONS) {
    for (const question of lessonQuestions(lesson)) {
      summary.questions += 1;
      if (question.category) {
        summary.withCategory += 1;
        summary.byCategory[question.category] = (summary.byCategory[question.category] ?? 0) + 1;
      }
      if (question.difficulty) {
        summary.withDifficulty += 1;
        summary.byDifficulty[question.difficulty] = (summary.byDifficulty[question.difficulty] ?? 0) + 1;
      }
    }
  }
  return summary;
}

/* ------------------------------------------------------------------ */
/* دوال مساعدة ومدقّق بنيوي                                            */
/* ------------------------------------------------------------------ */

export function competencyObjectivesForDiscipline(disciplineId: string): CompetencyObjective[] {
  return COMPETENCY_OBJECTIVES.filter((objective) => objective.disciplineId === disciplineId);
}

export function integratedCaseById(caseId: string): IntegratedCase | undefined {
  return INTEGRATED_CASES.find((item) => item.id === caseId);
}

export const CASE_BOOK_LIMITS = {
  ar: 'دفتر الحالات تدريب تعليمي مبني على موارد قائمة: ليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A. قرارات القبول والصلاحية تُقرأ من الكود وإصداره ويتخذها مختص مؤهل.',
  en: 'The case book is educational training built from existing resources: not proof of field experience nor a professional qualification, and it grants neither ISO 9712 nor ASNT SNT-TC-1A. Acceptance and fitness decisions are read from the code and edition and made by a qualified specialist.',
};

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateCompetencyFramework(): string[] {
  const problems: string[] = [];

  const disciplineIds = new Set(ENGINEERING_DISCIPLINES.map((discipline) => discipline.id));
  const bookIds = new Set(NDT_TEXTBOOK_MANIFEST.map((book) => book.id));
  const ndeEdLessonIds = new Set(NDE_ED_LESSONS.map((lesson) => lesson.id));
  const ndeEdCourseIds = new Set(NDE_ED_COURSES.map((course) => course.id));
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const practicalIds = new Set(PRACTICAL_TASKS.map((task) => task.id));
  const registerIds = new Set(ACADEMIC_REVIEW_REGISTER.map((entry) => entry.id));

  const checkText = (where: string, ar: string, en: string) => {
    if (!ar.trim() || !en.trim()) problems.push(`${where}: bilingual text required`);
    if (NUMERIC_LIMIT_PATTERN.test(ar)) problems.push(`${where}: numeric acceptance-like value in Arabic text`);
    if (NUMERIC_LIMIT_PATTERN.test(en)) problems.push(`${where}: numeric acceptance-like value in English text`);
  };

  const checkLink = (where: string, link: MethodPathLink) => {
    checkText(`${where} label`, link.labelAr, link.labelEn);
    if (link.gatedRegisterId && !registerIds.has(link.gatedRegisterId)) problems.push(`${where}: unknown gate ${link.gatedRegisterId}`);
    switch (link.kind) {
      case 'book': {
        if (!bookIds.has(link.id)) problems.push(`${where}: unknown book ${link.id}`);
        if (link.pageNumber !== undefined) {
          const registerEntry = reviewEntryFor(link.id, link.pageNumber);
          if (registerEntry && link.gatedRegisterId !== registerEntry.id) {
            problems.push(`${where}: links gated page ${link.id}#${link.pageNumber} without its register id`);
          }
          if (!registerEntry && link.gatedRegisterId) problems.push(`${where}: claims gate ${link.gatedRegisterId} on an ungated page`);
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
        const ok = (scope === 'curriculum' && Boolean(id)) || (scope === 'knowledge' && knowledgeIds.has(id ?? '')) || (scope === 'nde_ed' && ndeEdLessonIds.has(id ?? ''));
        if (!ok) problems.push(`${where}: unknown quiz reference ${link.id}`);
        break;
      }
      default:
        problems.push(`${where}: unsupported link kind`);
    }
  };

  // الأهداف
  if (COMPETENCY_OBJECTIVES.length < 16) problems.push(`expected at least 16 objectives, found ${COMPETENCY_OBJECTIVES.length}`);
  const objectiveIds = new Set<string>();
  const objectivesByDiscipline = new Map<string, number>();
  for (const objective of COMPETENCY_OBJECTIVES) {
    if (objectiveIds.has(objective.id)) problems.push(`duplicate objective id ${objective.id}`);
    objectiveIds.add(objective.id);
    if (!disciplineIds.has(objective.disciplineId)) problems.push(`${objective.id}: unknown discipline ${objective.disciplineId}`);
    objectivesByDiscipline.set(objective.disciplineId, (objectivesByDiscipline.get(objective.disciplineId) ?? 0) + 1);
    if (!COMPETENCY_LEVEL_LABELS[objective.level]) problems.push(`${objective.id}: invalid level`);
    checkText(`${objective.id} statement`, objective.statementAr, objective.statementEn);
    const canonicalCount = objective.links.filter((link) => link.canonical).length;
    if (canonicalCount !== 1) problems.push(`${objective.id}: exactly one canonical reference required (found ${canonicalCount})`);
    if (objective.links.length < 2) problems.push(`${objective.id}: needs at least a lesson and one practice/assessment link`);
    objective.links.forEach((link, index) => checkLink(`${objective.id} link#${index}`, link));
    if (objective.coverage === 'complete') {
      const hasPractice = objective.links.some((link) => link.kind === 'simulator' || link.kind === 'practical');
      const hasAssessment = objective.links.some((link) => link.kind === 'quiz' || link.kind === 'practical');
      if (!hasPractice || !hasAssessment) problems.push(`${objective.id}: complete coverage needs practice and assessment links`);
    } else {
      checkText(`${objective.id} partial note`, objective.noteAr ?? '', objective.noteEn ?? '');
    }
  }
  for (const disciplineId of disciplineIds) {
    if ((objectivesByDiscipline.get(disciplineId) ?? 0) < 2) problems.push(`discipline ${disciplineId} needs at least two competency objectives`);
  }

  // مراحل الدورة
  const stageOrder: CaseCycleStageId[] = ['request', 'documents', 'method-selection', 'execution', 'reporting'];
  if (CASE_CYCLE_STAGES.length !== 5) problems.push('the case cycle must have exactly five stages');
  CASE_CYCLE_STAGES.forEach((stage, index) => {
    if (stage.id !== stageOrder[index]) problems.push(`stage #${index} out of order`);
    checkText(`${stage.id} title`, stage.titleAr, stage.titleEn);
    checkText(`${stage.id} purpose`, stage.purposeAr, stage.purposeEn);
    if (!stage.canonical.canonical) problems.push(`${stage.id}: canonical link must be marked`);
    checkLink(`${stage.id} canonical`, stage.canonical);
    stage.supporting.forEach((link, linkIndex) => checkLink(`${stage.id} supporting#${linkIndex}`, link));
  });

  // الحالات
  const academyCaseIds = new Set(ACADEMY_CASES.map((item) => item.id));
  if (INTEGRATED_CASES.length !== academyCaseIds.size) problems.push('integrated cases must mirror the existing case list');
  for (const academyCaseId of academyCaseIds) {
    if (!INTEGRATED_CASES.some((item) => item.id === academyCaseId)) problems.push(`missing integrated case for ${academyCaseId}`);
  }
  for (const item of INTEGRATED_CASES) {
    const where = `case ${item.id}`;
    if (!academyCaseIds.has(item.id)) problems.push(`${where}: not an existing academy case`);
    if (!disciplineIds.has(item.disciplineId)) problems.push(`${where}: unknown discipline ${item.disciplineId}`);
    checkText(`${where} title`, item.titleAr, item.titleEn);
    checkText(`${where} context`, item.contextAr, item.contextEn);
    checkText(`${where} limits`, item.limitsAr, item.limitsEn);
    checkText(`${where} planned`, item.plannedAr, item.plannedEn);
    if (!/ليس[ت]?\s+إثبات خبرة/.test(item.limitsAr) || !/not proof of field experience/.test(item.limitsEn)) {
      problems.push(`${where}: limits must disclaim field-experience proof in both languages`);
    }
    if (item.resources.length < 3) problems.push(`${where}: needs at least three existing resources`);
    const canonicalCount = item.resources.filter((link) => link.canonical).length;
    if (canonicalCount !== 1) problems.push(`${where}: exactly one canonical reference required (found ${canonicalCount})`);
    item.resources.forEach((link, index) => checkLink(`${where} resource#${index}`, link));
    if (item.stages.length !== 5 || item.stages.some((stage, index) => stage.stageId !== stageOrder[index])) {
      problems.push(`${where}: must guide all five cycle stages in order`);
    }
    for (const stage of item.stages) {
      checkText(`${where}/${stage.stageId} guidance`, stage.guidanceAr, stage.guidanceEn);
      checkText(`${where}/${stage.stageId} decision`, stage.decisionAr, stage.decisionEn);
    }
    if (item.documentationAr.length < 2 || item.documentationAr.length !== item.documentationEn.length) {
      problems.push(`${where}: aligned bilingual documentation checklist required`);
    } else {
      item.documentationAr.forEach((text, index) => checkText(`${where} documentation#${index}`, text, item.documentationEn[index]));
    }
  }

  // بيان الدفتر يفصل ويصرّح
  checkText('case book limits', CASE_BOOK_LIMITS.ar, CASE_BOOK_LIMITS.en);
  if (!/لا يمنح ISO 9712/.test(CASE_BOOK_LIMITS.ar) || !/neither ISO 9712/.test(CASE_BOOK_LIMITS.en)) {
    problems.push('case book limits must disclaim ISO 9712 and SNT-TC-1A in both languages');
  }

  return problems;
}
