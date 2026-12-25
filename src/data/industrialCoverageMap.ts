/**
 * خريطة تعميق التخصصات الصناعية الخمسة — Industrial Coverage Map (المرحلة 3، الدفعة 2).
 *
 * بالبنية الصادقة نفسها لخريطة الطرق: لكل تخصص صناعي من صفوف المصفوفة
 * (فحص اللحام، PWHT والمعادن، فحص API وسلامة الأصول، الدهانات والتآكل،
 * وQA/QC) — نطاقه المشروط، ومسار دراسته القائم من موارد موجودة فعلاً
 * بمرجع واحد (canonical)، وما يغطيه، وفجواته المعلنة، ومصادره الحاكمة،
 * وحدوده، وبوابات المراجعة الفنية المرتبطة به.
 *
 * القواعد نفسها: لا صفحات/محاكيات/محتوى عددي جديد، والحالات المتكاملة
 * وملفات المعدات تبقى مخططة ومعلنة حتى تُنفذ في مرحلتها.
 */

import { ACADEMY_COVERAGE_MATRIX } from './academyCoverageMatrix';
import { ACADEMIC_REVIEW_REGISTER, reviewEntryFor } from './academicReviewRegister';
import { ENGINEERING_DISCIPLINES } from './academyCurriculum';
import { NDT_TEXTBOOK_MANIFEST } from './ndeTextbookManifest';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from './ndeEd';
import { KNOWLEDGE_LESSONS } from './academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from './lessonSimulatorMap';
import { PRACTICAL_TASKS } from './practicalAssessment';
import type { MethodPathLink } from './methodCoverageMap';

export const INDUSTRIAL_COVERAGE_MAP_ID = 'industrial-coverage-map';

export interface IndustrialCoverageEntry {
  /** مطابق لمعرّف صف المصفوفة في مسار industrial. */
  id: string;
  /** معرّف التخصص من ENGINEERING_DISCIPLINES. */
  disciplineId: string;
  code: string;
  nameAr: string;
  nameEn: string;
  scopeAr: string;
  scopeEn: string;
  studyPath: MethodPathLink[];
  coveredAr: string[];
  coveredEn: string[];
  gapsAr: string[];
  gapsEn: string[];
  sources: { ref: string; roleAr: string }[];
  /** يعكس حالة صف المصفوفة — الصفوف الصناعية الخمسة كلها جزئية. */
  status: 'partial';
  gateIds: string[];
  limitsAr: string;
  limitsEn: string;
}

export const INDUSTRIAL_COVERAGE_MAP: IndustrialCoverageEntry[] = [
  {
    id: 'ind-welding',
    disciplineId: 'welding_inspection',
    code: 'WELDING',
    nameAr: 'فحص اللحام',
    nameEn: 'Welding Inspection',
    scopeAr: 'من عمليات اللحام وميكانيكا الصهر إلى WPS/PQR والعيوب والإصلاح والتقارير — ضمن الكود المختار وإصداره.',
    scopeEn: 'From welding processes and fusion mechanics to WPS/PQR, defects, repair and reporting — within the chosen code and its edition.',
    studyPath: [
      { kind: 'book', id: 'book-welding-codes', pageNumber: 6, canonical: true, labelAr: 'كتاب أكواد اللحام ص6 — WPS وPQR والمتغيرات الجوهرية', labelEn: 'Welding Codes book p6 — WPS, PQR and essential variables' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 1, labelAr: 'كتاب أكواد اللحام ص1 — ميكانيكا الصهر والغازات الحامية', labelEn: 'Welding Codes book p1 — fusion mechanics and shielding gases' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 2, labelAr: 'كتاب أكواد اللحام ص2 — العيوب المستوية مقابل الحجمية (مرجع التصنيف الواحد)', labelEn: 'Welding Codes book p2 — planar vs volumetric flaws (single classification reference)' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 4, labelAr: 'كتاب أكواد اللحام ص4 — تصنيف خدمات الموائع', labelEn: 'Welding Codes book p4 — fluid service classification' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 7, gatedRegisterId: 'rev-welding-ncr', labelAr: 'كتاب أكواد اللحام ص7 — NCR وهندسة الإصلاح (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Welding Codes book p7 — NCR and repair engineering (page blocked pending technical review)' },
      { kind: 'knowledge', id: 'wps', labelAr: 'درس المعرفة — WPS وتأهيل الإجراء', labelEn: 'Knowledge lesson — WPS and procedure qualification' },
      { kind: 'knowledge', id: 'heat', labelAr: 'درس المعرفة — المدخلات الحرارية', labelEn: 'Knowledge lesson — heat input' },
      { kind: 'simulator', id: 'exp-welding-flaw-evaluator', labelAr: 'معمل تقييم عيوب اللحام', labelEn: 'Weld-flaw evaluator lab' },
      { kind: 'simulator', id: 'exp-welding-heat-wps', labelAr: 'معمل المدخلات الحرارية وWPS', labelEn: 'Heat-input & WPS lab' },
      { kind: 'quiz', id: 'curriculum:mod_weld_1', labelAr: 'اختبار وحدة أساسيات فحص اللحام', labelEn: 'Welding-inspection basics unit quiz' },
      { kind: 'quiz', id: 'curriculum:mod_weld_2_met', labelAr: 'اختبار وحدة ميتالورجيا اللحام', labelEn: 'Weld-metallurgy unit quiz' },
    ],
    coveredAr: [
      'عمليات اللحام وميكانيكا الصهر والغازات الحامية.',
      'تصنيف عيوب اللحام بمرجعه الواحد، وWPS/PQR ومتغيراتهما.',
      'المدخلات الحرارية معملياً، وتصنيف خدمات الموائع.',
    ],
    coveredEn: [
      'Welding processes, fusion mechanics and shielding gases.',
      'Weld-flaw classification in its single reference, and WPS/PQR with their variables.',
      'Heat input in labs, and fluid-service classification.',
    ],
    gapsAr: [
      'جدول اختيار الكود حسب التطبيق (ASME/AWS/API/ISO) غير موجود كمسار.',
      'تأثير الإصلاح المتكرر على الخواص كوحدة مستقلة ناقص.',
      'تتبع المواد واللحامات كسلسلة تقرير واحدة غير معروض.',
      'ربط CEV/Pcm/FN بقرارات ما قبل التأهيل غير مغطى (المعمل مخطط).',
    ],
    gapsEn: [
      'A code-selection matrix by application (ASME/AWS/API/ISO) does not exist as a track.',
      'Repeated-repair metallurgical effects as a standalone unit are missing.',
      'Material/weld traceability as one report chain is not presented.',
      'Tying CEV/Pcm/FN to prequalification decisions is uncovered (lab planned).',
    ],
    sources: [
      { ref: 'ASME Sec IX', roleAr: 'تأهيل الإجراءات واللحامين' },
      { ref: 'AWS D1.1', roleAr: 'اللحام الإنشائي وقبوله' },
      { ref: 'API 1104 / ISO 15614', roleAr: 'أنابيب وطرق تأهيل مقابلة' },
      { ref: 'API RP 582', roleAr: 'إرشادات معدات اللحام والـ DMW' },
    ],
    status: 'partial',
    gateIds: ['rev-welding-ncr'],
    limitsAr: 'إعادة الفحص بعد الإصلاح تتبع الكود والإجراء المعتمد ومتطلبات المالك ونقاط الحجز — لا قاعدة موحدة، وصفحة NCR محجوزة للمراجعة الفنية.',
    limitsEn: 'Re-examination after repair follows the governing code, approved procedure, owner requirements and hold points — no single rule, and the NCR page is publication-blocked.',
  },
  {
    id: 'ind-pwht',
    disciplineId: 'pwht_metallurgy',
    code: 'PWHT',
    nameAr: 'المعالجة الحرارية وعلم المعادن',
    nameEn: 'PWHT & Metallurgy',
    scopeAr: 'مخططات الأطوار والبنية المجهرية ودورة المعالجة والتحقق منها — الشروط تُقيد بالمادة والسماكة والكود والإصدار.',
    scopeEn: 'Phase diagrams, microstructure, treatment cycles and their verification — conditions are bound to material, thickness, code and edition.',
    studyPath: [
      { kind: 'knowledge', id: 'pwht', canonical: true, labelAr: 'درس المعرفة — المعالجة الحرارية بعد اللحام', labelEn: 'Knowledge lesson — PWHT' },
      { kind: 'book', id: 'book-materials', pageNumber: 2, labelAr: 'كتاب المواد ص2 — مخطط الأطوار ومراحل المعالجة', labelEn: 'Materials book p2 — phase diagram and treatment stages' },
      { kind: 'book', id: 'book-materials', pageNumber: 6, gatedRegisterId: 'rev-materials-pwht', labelAr: 'كتاب المواد ص6 — أسس PWHT (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Materials book p6 — PWHT basics (page blocked pending technical review)' },
      { kind: 'knowledge', id: 'materials', labelAr: 'درس المعرفة — علم المعادن والبنية المجهرية', labelEn: 'Knowledge lesson — metallurgy & microstructure' },
      { kind: 'simulator', id: 'exp-pwht-thermal-lab', labelAr: 'معمل الدورة الحرارية PWHT', labelEn: 'PWHT thermal-cycle lab' },
      { kind: 'simulator', id: 'exp-materials-phase-lab', labelAr: 'معمل الأطوار والمعالجة', labelEn: 'Phases & treatment lab' },
      { kind: 'quiz', id: 'curriculum:mod_pwht_2_verification', labelAr: 'اختبار وحدة التحقق من المعالجة', labelEn: 'Treatment-verification unit quiz' },
      { kind: 'practical', id: 'pa-pwht-tc-chart', labelAr: 'مهمة عملية — مخطط الثرموكبلات', labelEn: 'Practical task — thermocouple chart' },
    ],
    coveredAr: [
      'مخططات الأطوار ومراحل المعالجة حرارياً.',
      'التحقق من المعالجة عملياً عبر مخطط الثرموكبلات.',
      'أساس البنية المجهرية المرتبط بالصلادة والمتانة.',
    ],
    coveredEn: [
      'Phase diagrams and treatment stages.',
      'Practical treatment verification via the thermocouple chart.',
      'Microstructure basics tied to hardness and toughness.',
    ],
    gapsAr: [
      'تعمق P91 وسبائك Cr-Mo غير موجود كمسار.',
      'توزيع الثرموكبلات والتحكم كمعمل ميداني غير مغطى (المعمل مخطط).',
      'النسخ الميتالوجرافي غير معروض كوحدة.',
      'تحليل فشل المعالجة كحالات غير موجود — وكل ذلك مقيد ببوابة rev-materials-pwht.',
    ],
    gapsEn: [
      'P91 and Cr-Mo alloy depth does not exist as a track.',
      'Thermocouple layout and control as a field lab are uncovered (lab planned).',
      'Metallurgical replication is not presented as a unit.',
      'Treatment-failure case analysis is absent — all scoped under gate rev-materials-pwht.',
    ],
    sources: [
      { ref: 'AWS D10.10 / WRC-452', roleAr: 'تصميم نطاقات PWHT والتوزيع الحراري' },
      { ref: 'API RP 934 / API RP 584', roleAr: 'أوعية عالية والعزل الحراري' },
      { ref: 'ISO 15156 (NACE MR0175)', roleAr: 'حدود الصلادة في البيئات السامة' },
      { ref: 'ASME Sec VIII Div 1 UCS-56', roleAr: 'شرائط PWHT حسب المادة والسماكة' },
    ],
    status: 'partial',
    gateIds: ['rev-materials-pwht'],
    limitsAr: 'لا توجد وصفة PWHT عامة — الشروط تُقيد بالمادة والسماكة والكود والإصدار ومواصفة المشروع ومتطلبات ISO 15156 عند انطباقها، والصفحة محجوزة للمراجعة الفنية.',
    limitsEn: 'No universal PWHT recipe exists — conditions are bound to material, thickness, code, edition, project specification and ISO 15156 requirements where applicable, and the page is publication-blocked.',
  },
  {
    id: 'ind-api',
    disciplineId: 'api_inspection',
    code: 'API',
    nameAr: 'فحص API وسلامة الأصول',
    nameEn: 'API Inspection & Asset Integrity',
    scopeAr: 'من ملف المعدة إلى تقرير الفحص والتوصية: أوعية وخزانات وأنابيب، آليات التلف، السماكة والعمر، RBI وFFS وIOW — بشروط كل كود وإصداره.',
    scopeEn: 'From equipment data sheet to inspection report and recommendation: vessels, tanks and piping, damage mechanisms, thickness and life, RBI, FFS and IOW — each under its code and edition.',
    studyPath: [
      { kind: 'book', id: 'book-api-integrity', pageNumber: 1, canonical: true, labelAr: 'كتاب سلامة الأصول ص1 — السماكة الدنيا والعمر المتبقي (مرجع الحسابات)', labelEn: 'Integrity book p1 — minimum thickness and remaining life (the calculation reference)' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 2, labelAr: 'كتاب سلامة الأصول ص2 — اختيار CML ومعالجة التآكل الموضعي', labelEn: 'Integrity book p2 — CML selection and localised corrosion' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 3, gatedRegisterId: 'rev-api-cui-scenario', labelAr: 'كتاب سلامة الأصول ص3 — سيناريو CUI (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p3 — CUI scenario (page blocked pending technical review)' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 5, gatedRegisterId: 'rev-api-rsf', labelAr: 'كتاب سلامة الأصول ص5 — مصفوفة المخاطر ومستويات FFS (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p5 — risk matrix and FFS levels (page blocked pending technical review)' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 6, labelAr: 'كتاب سلامة الأصول ص6 — حدود التشغيل الآمنة API 584 وفحوصات الإيقاف', labelEn: 'Integrity book p6 — safe operating limits API 584 and turnaround inspections' },
      { kind: 'knowledge', id: 'remaining-life', labelAr: 'درس المعرفة — العمر المتبقي', labelEn: 'Knowledge lesson — remaining life' },
      { kind: 'knowledge', id: 'rbi', labelAr: 'درس المعرفة — RBI', labelEn: 'Knowledge lesson — RBI' },
      { kind: 'simulator', id: 'exp-corrosion-remaining-life', labelAr: 'معمل التآكل والعمر المتبقي', labelEn: 'Corrosion & remaining-life lab' },
      { kind: 'simulator', id: 'exp-rbi-ffs-lab', labelAr: 'معمل RBI وFFS', labelEn: 'RBI & FFS lab' },
      { kind: 'quiz', id: 'curriculum:mod_api_3_rbi_iow', labelAr: 'اختبار وحدة RBI وIOW', labelEn: 'RBI & IOW unit quiz' },
    ],
    coveredAr: [
      'حسابات السماكة الدنيا والعمر المتبقي وفترة الفحص.',
      'اختيار CML، وأساسيات RBI وFFS وIOW.',
      'آليات التلف في الخدمة بمرجعها التفصيلي (ص3 — موسومة بحظرها).',
    ],
    coveredEn: [
      'Minimum thickness, remaining life and inspection interval calculations.',
      'CML selection, and RBI, FFS and IOW fundamentals.',
      'In-service damage mechanisms in their detailed reference (p3 — shown with its block).',
    ],
    gapsAr: [
      'ملفات معدات متكاملة من ملف المعدة إلى التقرير غير موجودة (ملف الحالة مخطط).',
      'بيانات تعليمية ممثلة لحسابات CML والعمر وPoF×CoF غير متوفرة.',
      'صيانة صمامات الأمان NII ضمن المسار غير مغطاة (المعمل مخطط).',
      'أثر بوابتَي rev-api-rsf وrev-api-cui-scenario: كل الحدود مشروطة بالجزء والآلية والمستوى والإصدار.',
    ],
    gapsEn: [
      'Integrated equipment files from data sheet to report do not exist (case file planned).',
      'Representative teaching data for CML, life and PoF×CoF calculations is unavailable.',
      'Relief-valve NII maintenance within the track is uncovered (lab planned).',
      'Gates rev-api-rsf and rev-api-cui-scenario: every limit is conditional on part, mechanism, level and edition.',
    ],
    sources: [
      { ref: 'API 510 / API 570 / API 653', roleAr: 'إطار الفحص في الخدمة' },
      { ref: 'API RP 571', roleAr: 'آليات التلف' },
      { ref: 'API 580/581', roleAr: 'RBI وتحليل PoF×CoF' },
      { ref: 'API 579-1/ASME FFS-1', roleAr: 'تقييم الصلاحية والـ RSF المشروط' },
      { ref: 'API 574 / API 576', roleAr: 'أنابيب وصمامات — إدارة الإصلاحات' },
    ],
    status: 'partial',
    gateIds: ['rev-api-rsf', 'rev-api-cui-scenario'],
    limitsAr: 'قيمة RSF وكل حدود الصلاحية للخدمة مشروطة بجداول API 579-1 للجزء والآلية والمستوى وبإصدارها — لا يُعتمد حد قبول عام، والصفحتان محجوزتان للمراجعة الفنية.',
    limitsEn: 'RSF and every fitness-for-service limit is conditional on API 579-1 tables for the part, mechanism and assessment level, in their edition — no universal acceptance limit, and both pages are publication-blocked.',
  },
  {
    id: 'ind-coating',
    disciplineId: 'coating_corrosion',
    code: 'COATING',
    nameAr: 'الدهانات والتآكل',
    nameEn: 'Coatings & Corrosion',
    scopeAr: 'من التحضير وقياس الطلاء إلى الحماية الكاثودية وتحليل الفشل وCUI — كل نطاق وشروطه من مواصفته وإصدارها.',
    scopeEn: 'From preparation and coating measurement to cathodic protection, failure analysis and CUI — every range and condition from its specification and edition.',
    studyPath: [
      { kind: 'knowledge', id: 'coating', canonical: true, labelAr: 'درس المعرفة — أنظمة الطلاء', labelEn: 'Knowledge lesson — coating systems' },
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 1, labelAr: 'كتاب الطلاء والجودة ص1 — الخلية الجلفانية والحماية', labelEn: 'Coating/QA-QC book p1 — galvanic cell and protection' },
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 2, labelAr: 'كتاب الطلاء والجودة ص2 — نقطة الندى والتحضير والخشونة', labelEn: 'Coating/QA-QC book p2 — dew point, preparation and profile' },
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 3, labelAr: 'كتاب الطلاء والجودة ص3 — WFT إلى DFT والفحص الإحصائي', labelEn: 'Coating/QA-QC book p3 — WFT to DFT and statistical inspection' },
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 4, labelAr: 'كتاب الطلاء والجودة ص4 — الالتصاق Pull-Off وCross-Cut', labelEn: 'Coating/QA-QC book p4 — adhesion, pull-off and cross-cut' },
      { kind: 'knowledge', id: 'corrosion', labelAr: 'درس المعرفة — التآكل', labelEn: 'Knowledge lesson — corrosion' },
      { kind: 'simulator', id: 'exp-coating-dewpoint-lab', labelAr: 'معمل نقطة الندى', labelEn: 'Dew-point lab' },
      { kind: 'simulator', id: 'exp-corrosion-remaining-life', labelAr: 'معمل التآكل والعمر المتبقي', labelEn: 'Corrosion & remaining-life lab' },
      { kind: 'quiz', id: 'knowledge:coating', labelAr: 'اختبار المعرفة — الطلاء', labelEn: 'Knowledge quiz — coatings' },
      { kind: 'practical', id: 'pa-coat-dewpoint-dft', labelAr: 'مهمة عملية — نقطة الندى وDFT', labelEn: 'Practical task — dew point & DFT' },
      { kind: 'practical', id: 'pa-corr-tml-rl', labelAr: 'مهمة عملية — سماكة TML والعمر المتبقي', labelEn: 'Practical task — TML thickness & remaining life' },
      { kind: 'book', id: 'book-materials', pageNumber: 5, gatedRegisterId: 'rev-materials-cui', labelAr: 'كتاب المواد ص5 — CUI وSCC وHTHA (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Materials book p5 — CUI, SCC and HTHA (page blocked pending technical review)' },
      { kind: 'book', id: 'book-api-integrity', pageNumber: 3, gatedRegisterId: 'rev-api-cui-scenario', labelAr: 'كتاب سلامة الأصول ص3 — مرجع CUI التفصيلي (صفحة محجوزة للمراجعة الفنية)', labelEn: 'Integrity book p3 — detailed CUI reference (page blocked pending technical review)' },
    ],
    coveredAr: [
      'التحضير ونقطة الندى وقياس DFT/WFT إحصائياً والالتصاق.',
      'الحماية الكاثودية أساساً، والتآكل والعمر المتبقي عملياً.',
      'مرجعا CUI مربوطان بوسم حظرهما الصريح.',
    ],
    coveredEn: [
      'Preparation, dew point, statistical DFT/WFT measurement and adhesion.',
      'Cathodic protection basics, and corrosion with remaining life in practice.',
      'Both CUI references linked with their explicit block badges.',
    ],
    gapsAr: [
      'قياس الأملاح والخشونة كوحدات معملية غير مغطى (المعمل مخطط).',
      'تداخل الحماية الكاثودية مع الطلاء كحالات غير معروض.',
      'تحليل فشل الطلاء بجذر السبب وأنظمة HSEC غير موجودين.',
      'نطاقات CUI تبقى مشروطة بمرجعيها المحجوزين — لا حدود مطلقة.',
    ],
    gapsEn: [
      'Salt and profile measurement as lab units are uncovered (lab planned).',
      'CP–coating interference as cases is not presented.',
      'Coating failure root-cause analysis and fire-protection systems are absent.',
      'CUI ranges stay conditional on their two blocked references — never absolute limits.',
    ],
    sources: [
      { ref: 'ISO 8501-1 / SSPC-PA 2', roleAr: 'تحضير السطح وقياس السماكة' },
      { ref: 'NACE SP0169 / ISO 15589', roleAr: 'الحماية الكاثودية' },
      { ref: 'ISO 12944', roleAr: 'فئات الانهدام وأنظمة الطلاء' },
      { ref: 'ASTM D4541 / ASTM D3359', roleAr: 'الالتصاق وPull-Off' },
      { ref: 'API RP 571 (CUI)', roleAr: 'آليات CUI ونطاقاتها — محورا المراجعة' },
    ],
    status: 'partial',
    gateIds: ['rev-materials-cui', 'rev-api-cui-scenario'],
    limitsAr: 'نطاقات CUI الحرارية تُقرأ من API RP 571 بإصداره وافتراضات العزل والخدمة — لا كحدود مطلقة، والصفحتان محجوزتان للمراجعة الفنية.',
    limitsEn: 'CUI temperature ranges are read from API RP 571 in its edition with insulation and service assumptions — never as absolute limits, and both pages are publication-blocked.',
  },
  {
    id: 'ind-qaqc',
    disciplineId: 'qa_qc',
    code: 'QA/QC',
    nameAr: 'ضبط وتوكيد الجودة',
    nameEn: 'Quality Assurance & Control',
    scopeAr: 'طبقة حوكمة مشتركة لكل التخصصات: ITP ونقاط الحجز، الشهادات، الإسناد والارتياب، وNCR/CAPA — والتأهيل المهني يُشرح منفصلاً.',
    scopeEn: 'A shared governance layer for all specialties: ITP and hold points, certificates, traceability and uncertainty, and NCR/CAPA — with professional qualification explained separately.',
    studyPath: [
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 8, canonical: true, labelAr: 'كتاب الطلاء والجودة ص8 — NCR/CAPA ومقارنة ISO 9712 مع SNT-TC-1A', labelEn: 'Coating/QA-QC book p8 — NCR/CAPA and ISO 9712 vs SNT-TC-1A' },
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 6, labelAr: 'كتاب الطلاء والجودة ص6 — نقاط التوقف والشهود وشهادات EN 10204', labelEn: 'Coating/QA-QC book p6 — hold/witness points and EN 10204 certificates' },
      { kind: 'book', id: 'book-coating-qaqc', pageNumber: 7, labelAr: 'كتاب الطلاء والجودة ص7 — الإسناد القياسي والارتياب وPOD', labelEn: 'Coating/QA-QC book p7 — traceability, uncertainty and POD' },
      { kind: 'knowledge', id: 'quality', labelAr: 'درس المعرفة — إدارة الجودة', labelEn: 'Knowledge lesson — quality management' },
      { kind: 'knowledge', id: 'qualification', labelAr: 'درس المعرفة — التأهيل والكفاءة', labelEn: 'Knowledge lesson — qualification' },
      { kind: 'simulator', id: 'exp-qaqc-itp-lab', labelAr: 'معمل ITP', labelEn: 'ITP lab' },
      { kind: 'quiz', id: 'curriculum:mod_qaqc_2_audit', labelAr: 'اختبار وحدة التدقيق', labelEn: 'Audit unit quiz' },
    ],
    coveredAr: [
      'ITP ونقاط الحجز وشهادات المطابقة.',
      'الإسناد والارتياب، وNCR/CAPA كمرجع موحد.',
      'شرح منفصل لنظامي ISO 9712 وASNT SNT-TC-1A (ص8).',
    ],
    coveredEn: [
      'ITP, hold points and conformity certificates.',
      'Traceability and uncertainty, and NCR/CAPA as a single reference.',
      'Separate explanation of ISO 9712 and ASNT SNT-TC-1A (p8).',
    ],
    gapsAr: [
      'ربط الوحدات بدورة مشروع واحدة كملف حالة غير موجود (ملف الحالة مخطط).',
      'مراجعة تقارير NDT كمهارة مقيَّمة غير مغطاة (المهمة مخططة).',
      'تدقيق موردين عملي بملفات غير متوفر.',
    ],
    gapsEn: [
      'Tying the units into one project-lifecycle case file does not exist (case file planned).',
      'NDT report review as an assessed skill is uncovered (task planned).',
      'Practical vendor audits with files are unavailable.',
    ],
    sources: [
      { ref: 'ISO 9001:2015 / ISO 19011', roleAr: 'النظام والتدقيق' },
      { ref: 'ISO/IEC 17020', roleAr: 'كفاءة أجهزة التفتيش' },
      { ref: 'EN 10204', roleAr: 'شهادات المطابقة وMTR' },
      { ref: 'ISO 10012 / GUM', roleAr: 'القياس وعدم اليقين' },
    ],
    status: 'partial',
    gateIds: [],
    limitsAr: 'هذه طبقة حوكمة تعليمية؛ لا تمنح تأهيلاً — وISO 9712 (نظام مركزي) وASNT SNT-TC-1A (نظام صاحب العمل) إطاران منفصلان يُشرح كل منهما في مرجعه.',
    limitsEn: 'This is an educational governance layer granting no qualification — ISO 9712 (central scheme) and ASNT SNT-TC-1A (employer-based) are separate frameworks, each explained in its own reference.',
  },
];

export function industrialCoverageForDiscipline(disciplineId: string): IndustrialCoverageEntry | undefined {
  return INDUSTRIAL_COVERAGE_MAP.find((entry) => entry.disciplineId === disciplineId);
}

export function industrialCoverageSummary(): {
  total: number;
  existingLinks: number;
  declaredGaps: number;
  gatedReferences: number;
} {
  return {
    total: INDUSTRIAL_COVERAGE_MAP.length,
    existingLinks: INDUSTRIAL_COVERAGE_MAP.reduce((sum, entry) => sum + entry.studyPath.length, 0),
    declaredGaps: INDUSTRIAL_COVERAGE_MAP.reduce((sum, entry) => sum + entry.gapsAr.length, 0),
    gatedReferences: INDUSTRIAL_COVERAGE_MAP.reduce(
      (sum, entry) => sum + entry.studyPath.filter((link) => link.gatedRegisterId).length,
      0,
    ),
  };
}

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

/** مدقّق بنيوي — يعيد قائمة مشكلات نصية بدل أن يفشل صامتاً. */
export function validateIndustrialCoverageMap(): string[] {
  const problems: string[] = [];

  const industrialRowIds = new Set(
    ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === 'industrial').map((row) => row.id),
  );
  const entryIds = new Set(INDUSTRIAL_COVERAGE_MAP.map((entry) => entry.id));
  if (INDUSTRIAL_COVERAGE_MAP.length !== 5) problems.push(`expected five industrial entries, found ${INDUSTRIAL_COVERAGE_MAP.length}`);
  for (const rowId of industrialRowIds) {
    if (!entryIds.has(rowId)) problems.push(`industrial matrix row ${rowId} has no coverage entry`);
  }
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    if (!industrialRowIds.has(entry.id)) problems.push(`entry ${entry.id} is not an industrial matrix row`);
  }

  const disciplineIds = new Set(ENGINEERING_DISCIPLINES.map((discipline) => discipline.id));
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

  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    if (!disciplineIds.has(entry.disciplineId)) problems.push(`${entry.id}: unknown discipline ${entry.disciplineId}`);
    checkText(`${entry.id} name`, entry.nameAr, entry.nameEn);
    checkText(`${entry.id} scope`, entry.scopeAr, entry.scopeEn);
    checkText(`${entry.id} limits`, entry.limitsAr, entry.limitsEn);
    if (entry.sources.length < 1) problems.push(`${entry.id}: needs at least one governing source`);
    if (entry.gapsAr.length < 1 || entry.gapsAr.length !== entry.gapsEn.length) {
      problems.push(`${entry.id}: aligned bilingual gaps required`);
    }
    if (entry.coveredAr.length < 1 || entry.coveredAr.length !== entry.coveredEn.length) {
      problems.push(`${entry.id}: aligned bilingual covered lists required`);
    }
    if (entry.studyPath.length < 2) problems.push(`${entry.id}: needs a real study path`);
    const canonicalCount = entry.studyPath.filter((link) => link.canonical).length;
    if (canonicalCount !== 1) problems.push(`${entry.id}: exactly one canonical reference required (found ${canonicalCount})`);

    const row = matrixRowsById.get(entry.id);
    if (!row) problems.push(`${entry.id}: matrix row missing`);
    else if (row.status !== entry.status) problems.push(`${entry.id}: status ${entry.status} must mirror matrix status ${row.status}`);
    else if (row.disciplineId !== entry.disciplineId) problems.push(`${entry.id}: discipline must mirror the matrix row`);

    for (const gateId of entry.gateIds) {
      if (!registerIds.has(gateId)) problems.push(`${entry.id}: unknown review gate ${gateId}`);
      if (!entry.studyPath.some((link) => link.gatedRegisterId === gateId)) {
        problems.push(`${entry.id}: gate ${gateId} must badge its gated page link`);
      }
    }

    entry.studyPath.forEach((link, index) => {
      const where = `${entry.id} link#${index}`;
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
          const ok =
            (scope === 'curriculum' && Boolean(id)) ||
            (scope === 'knowledge' && knowledgeIds.has(id ?? '')) ||
            (scope === 'nde_ed' && ndeEdLessonIds.has(id ?? ''));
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
