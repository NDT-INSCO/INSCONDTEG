/**
 * معالجة فجوات الأداء — Performance Remediation (المرحلة 4، الدفعة 2).
 *
 *يربط كل نوع خطأ (مفهوم/حساب/كود/إجراء) بمسار معالجة من موارد *موجودة فعلاً*،
 * بمرجع canonical واحد لكل نوع — بلا صفحات ولا محاكيات ولا دروس جديدة.
 *
 * قواعد هذا الملف:
 * - لا حدود قبول رقمية ولا ادعاء تأهيل: المسارات تعليمية فقط.
 * - صفحة محجوزة لا تُوصى بها هنا؛ كل الروابط المختارة غير محجوزة وتُقرأ من مواردها.
 * - فصل ISO 9712 عن ASNT SNT-TC-1A مذكور صراحةً في مسار «الكود».
 */

import type { MethodPathLink } from './methodCoverageMap';
import type { ErrorKind } from './questionTaxonomy';
import { ERROR_KINDS, ERROR_KIND_LABELS } from './questionTaxonomy';
import { ACADEMIC_REVIEW_REGISTER } from './academicReviewRegister';
import { NDT_TEXTBOOK_MANIFEST } from './ndeTextbookManifest';
import { NDE_ED_LESSONS } from './ndeEd';
import { KNOWLEDGE_LESSONS } from './academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from './lessonSimulatorMap';
import { PRACTICAL_TASKS } from './practicalAssessment';

export const PERFORMANCE_REMEDIATION_ID = 'performance-remediation';

export interface RemediationPath {
  errorKind: ErrorKind;
  labelAr: string;
  labelEn: string;
  /** تشخيص قصير لما يعنيه تكرار هذا النوع من الخطأ. */
  diagnosisAr: string;
  diagnosisEn: string;
  /** مورد واحد canonical + مسارات مساندة، كلها قائمة فعلاً. */
  links: MethodPathLink[];
  noteAr: string;
  noteEn: string;
}

export const REMEDIATION_PATHS: Record<ErrorKind, RemediationPath> = {
  concept: {
    errorKind: 'concept',
    labelAr: 'خطأ مفهوم',
    labelEn: 'Concept error',
    diagnosisAr: 'الخطأ في تفسير الخاصية الفيزيائية أو سبب الظاهرة لا في الإجراء: يُعاد الأساس النظري ثم يُختبر التفسير.',
    diagnosisEn: 'The error is in the physical explanation rather than the procedure: rebuild the theory then re-test the interpretation.',
    links: [
      {
        kind: 'knowledge',
        id: 'waves',
        canonical: true,
        labelAr: 'درس المعرفة — فيزياء الموجات (المرجع الموحّد للخاصية الموجية)',
        labelEn: 'Knowledge lesson — wave physics (canonical reference for the wave property)',
      },
      { kind: 'nde-ed', id: 'phy-waves', labelAr: 'مقرر NDE-Ed — أساسيات الموجات', labelEn: 'NDE-Ed lesson — wave fundamentals' },
      { kind: 'simulator', id: 'exp-acoustic-impedance', labelAr: 'محاكي المعاوقة الصوتية (تجربة الخاصية عملياً)', labelEn: 'Acoustic impedance simulator (hands-on property lab)' },
    ],
    noteAr: 'المعالجة تعليمية: إعادة شرح ثم اختبار تفسير، ولا تُقرأ منها حدود قبول.',
    noteEn: 'Remediation is educational: re-explain then re-test interpretation; acceptance limits are never read from it.',
  },
  calculation: {
    errorKind: 'calculation',
    labelAr: 'خطأ حساب',
    labelEn: 'Calculation error',
    diagnosisAr: 'الخطأ في المعادلة أو الوحدات أو في تقدير عدم اليقين: يُعاد الاشتقاق ثم تُدقق الأرقام بلا حفظ.',
    diagnosisEn: 'The error is in the formula, units or uncertainty estimate: re-derive it, then verify numbers rather than memorise them.',
    links: [
      {
        kind: 'knowledge',
        id: 'measurement',
        canonical: true,
        labelAr: 'درس المعرفة — القياس وعدم اليقين (المرجع الموحّد للحسابات)',
        labelEn: 'Knowledge lesson — measurement and uncertainty (canonical reference for calculations)',
      },
      { kind: 'simulator', id: 'exp-measurement-uncertainty', labelAr: 'محاكي عدم اليقين (تكرار القياس وتحليل الانحراف)', labelEn: 'Uncertainty simulator (repeatability and deviation analysis)' },
      { kind: 'practical', id: 'pa-ut-calibration', labelAr: 'مهمة عملية — معايرة جهاز UT', labelEn: 'Practical task — UT instrument calibration' },
    ],
    noteAr: 'كل قيمة تُحسب من المعادلة الأصلية ومن مرجعها، ولا تُنسخ من هذه المعالجة.',
    noteEn: 'Every value is computed from the governing formula and its reference, never copied from this remediation text.',
  },
  code: {
    errorKind: 'code',
    labelAr: 'خطأ كود',
    labelEn: 'Code error',
    diagnosisAr: 'الخطأ في نسبة الحكم إلى الكود أو في إهمال الإصدار والبند: يُعاد قراءة خريطة الأكواد والاستشهاد بالكود وإصداره.',
    diagnosisEn: 'The error is misattributing a judgement to a code or ignoring its edition and clause: re-read the code map and cite code plus edition.',
    links: [
      {
        kind: 'book',
        id: 'book-intro',
        pageNumber: 5,
        canonical: true,
        labelAr: 'كتاب المقدمة ص5 — خريطة الأكواد ونطاق كل نظام',
        labelEn: 'Intro book p5 — code map and the scope of each system',
      },
      { kind: 'knowledge', id: 'quality', labelAr: 'درس المعرفة — الجودة وضبط الوثائق', labelEn: 'Knowledge lesson — quality and document control' },
      { kind: 'book', id: 'book-welding-codes', pageNumber: 6, labelAr: 'كتاب أكواد اللحام ص6 — WPS/PQR وربط الإجراء بالكود', labelEn: 'Welding codes book p6 — WPS/PQR linking procedure to code' },
    ],
    noteAr: 'ISO 9712 وASNT SNT-TC-1A نظامان منفصلان: يُشرح كل منهما من مصدره، ولا يُبنى على أحدهما حكم قبول.',
    noteEn: 'ISO 9712 and ASNT SNT-TC-1A are separate systems: each is explained from its own source, and neither is used to derive an acceptance judgement.',
  },
  procedure: {
    errorKind: 'procedure',
    labelAr: 'خطأ إجراء',
    labelEn: 'Procedure error',
    diagnosisAr: 'الخطأ في ترتيب الخطوات أو التسجيل أو القرار الوسيط: يُعاد تنفيذ المهمة العملية بالترتيب ثم تُراجع نقطة القرار في دفتر الحالات.',
    diagnosisEn: 'The error is in step order, recording or an intermediate decision: re-run the practical task in order, then review the matching decision point in the case book.',
    links: [
      {
        kind: 'practical',
        id: 'pa-ut-weld-scan',
        canonical: true,
        labelAr: 'مهمة عملية — مسح لحام UT بالترتيب والتسجيل',
        labelEn: 'Practical task — UT weld scan in order with recording',
      },
      { kind: 'knowledge', id: 'wps', labelAr: 'درس المعرفة — إجراءات اللحام', labelEn: 'Knowledge lesson — welding procedures' },
      { kind: 'simulator', id: 'exp-welding-heat-wps', labelAr: 'محاكي مدخلات الحرارة وربطها بالإجراء', labelEn: 'Heat-input simulator tied to the procedure' },
    ],
    noteAr: 'المهمة العملية تدريب تعليمي لا إثبات خبرة ميدانية ولا تأهيل مهني.',
    noteEn: 'The practical task is educational training, not proof of field experience and not a professional qualification.',
  },
};

export const PERFORMANCE_LOG_LIMITS = {
  ar: 'سجل الأداء محفوظ في هذا المتصفح فقط (localStorage) وليس سجلاً موثقاً ولا مُزامناً: تدريب تعليمي، وليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A.',
  en: 'The performance log is stored in this browser only (localStorage); it is not an audited or synced record. It is educational training, not proof of field experience and not a professional qualification, and grants neither ISO 9712 nor ASNT SNT-TC-1A.',
};

export function remediationForKind(kind: ErrorKind): RemediationPath {
  return REMEDIATION_PATHS[kind];
}

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateRemediationLibrary(): string[] {
  const problems: string[] = [];

  const bookIds = new Set(NDT_TEXTBOOK_MANIFEST.map((book) => book.id));
  const ndeEdIds = new Set(NDE_ED_LESSONS.map((lesson) => lesson.id));
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const practicalIds = new Set(PRACTICAL_TASKS.map((task) => task.id));

  const checkText = (where: string, ar: string, en: string) => {
    if (!ar.trim() || !en.trim()) problems.push(`${where}: bilingual text required`);
    if (NUMERIC_LIMIT_PATTERN.test(ar)) problems.push(`${where}: numeric acceptance-like value in Arabic text`);
    if (NUMERIC_LIMIT_PATTERN.test(en)) problems.push(`${where}: numeric acceptance-like value in English text`);
  };

  for (const kind of ERROR_KINDS) {
    const path = REMEDIATION_PATHS[kind];
    const where = `remediation ${kind}`;
    if (!path) {
      problems.push(`${where}: missing remediation path`);
      continue;
    }
    if (path.errorKind !== kind) problems.push(`${where}: errorKind mismatch`);
    checkText(where, path.labelAr, path.labelEn);
    if (!path.labelAr.includes(ERROR_KIND_LABELS[kind].ar)) problems.push(`${where}: label must name its error kind`);
    checkText(where, path.diagnosisAr, path.diagnosisEn);
    checkText(where, path.noteAr, path.noteEn);
    if (path.links.length === 0) problems.push(`${where}: at least one link required`);
    const canonical = path.links.filter((link) => link.canonical);
    if (canonical.length !== 1) problems.push(`${where}: exactly one canonical link required`);
    for (const link of path.links) {
      const linkWhere = `${where} link ${link.kind}:${link.id}`;
      checkText(linkWhere, link.labelAr, link.labelEn);
      if (link.kind === 'book') {
        if (!bookIds.has(link.id)) problems.push(`${linkWhere}: unknown book`);
        if (typeof link.pageNumber !== 'number') problems.push(`${linkWhere}: book link requires a page number`);
      } else if (link.kind === 'nde-ed') {
        if (!ndeEdIds.has(link.id)) problems.push(`${linkWhere}: unknown NDE-Ed lesson`);
      } else if (link.kind === 'knowledge') {
        if (!knowledgeIds.has(link.id)) problems.push(`${linkWhere}: unknown knowledge lesson`);
      } else if (link.kind === 'simulator') {
        if (!simulatorIds.has(link.id)) problems.push(`${linkWhere}: unknown simulator`);
      } else if (link.kind === 'practical') {
        if (!practicalIds.has(link.id)) problems.push(`${linkWhere}: unknown practical task`);
      }
      if (link.gatedRegisterId && !ACADEMIC_REVIEW_REGISTER.some((item) => item.id === link.gatedRegisterId)) {
        problems.push(`${linkWhere}: unknown gate register entry`);
      }
    }
  }

  return problems;
}
