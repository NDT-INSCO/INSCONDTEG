/**
 * تصنيف بنك الأسئلة — Question Taxonomy (المرحلة 4، الدفعة 2).
 *
 * يقيس *المحتوى القائم* ولا يعيد كتابته: يمر على بنوك الأسئلة الأربعة الموجودة فعلاً
 * ويصنّف كل سؤال بمحورين:
 *
 *  1) نوع التفكير: حفظ / مفهوم / تطبيق إجرائي / حساب / كود / قرار.
 *  2) التوثيق: هل يحمل السؤال مرجع كود؟ وهل يذكر إصداراً صريحاً؟
 *
 * قاعدة الأمانة: الوسم الصريح الموجود في البيانات (category/difficulty في أسئلة
 * NDE-Ed) يتقدّم دائماً على التصنيف الآلي، والآلي موسوم بـ derived ولا يُقدَّم
 * كتصنيف معتمد. التصنيف الآلي مبني على أنماط معلنة في هذا الملف فقط (انظر
 * DERIVATION_RULES_TEXT) بترتيب ثابت، حتى يكون قابلاً للمراجعة وللتكرار بنفس النتيجة.
 *
 * قواعد هذا الملف:
 * - لا صفحات ولا محاكيات ولا أسئلة جديدة: قياس فقط.
 * - لا حدود قبول رقمية في أي نص مؤلَّف هنا.
 * - فصل ISO 9712 عن ASNT SNT-TC-1A قائم في النصوص الموروثة ولا يُعاد وصف حكم أي كود.
 */

import { NDE_ED_LESSONS, lessonQuestions, type NdeEdQuiz } from './ndeEd';
import { getAllCurriculumQuizPacks } from './curriculumLessonQuizzes';
import { KNOWLEDGE_LESSONS } from './academyKnowledge';
import { ARTICLE_QUIZZES } from './ndeCurriculumQuizzes';
import { ACADEMY_COVERAGE_MATRIX } from './academyCoverageMatrix';

export const QUESTION_TAXONOMY_ID = 'question-taxonomy';

/* ------------------------------------------------------------------ */
/* الأنواع                                                             */
/* ------------------------------------------------------------------ */

export type ThinkingKind = 'recall' | 'concept' | 'application' | 'calculation' | 'code' | 'decision';

/** تصنيف الخطأ في سجل الأداء — يطابق نص فجوة المصفوفة (مفهوم/حساب/كود/إجراء). */
export type ErrorKind = 'concept' | 'calculation' | 'code' | 'procedure';

export const THINKING_KINDS: ThinkingKind[] = ['recall', 'concept', 'application', 'calculation', 'code', 'decision'];
export const ERROR_KINDS: ErrorKind[] = ['concept', 'calculation', 'code', 'procedure'];

export const THINKING_LABELS: Record<ThinkingKind, { ar: string; en: string }> = {
  recall: { ar: 'استرجاع', en: 'Recall' },
  concept: { ar: 'مفهوم', en: 'Concept' },
  application: { ar: 'تطبيق إجرائي', en: 'Application' },
  calculation: { ar: 'حساب', en: 'Calculation' },
  code: { ar: 'كود', en: 'Code' },
  decision: { ar: 'قرار', en: 'Decision' },
};

export const ERROR_KIND_LABELS: Record<ErrorKind, { ar: string; en: string }> = {
  concept: { ar: 'مفهوم', en: 'Concept' },
  calculation: { ar: 'حساب', en: 'Calculation' },
  code: { ar: 'كود', en: 'Code' },
  procedure: { ar: 'إجراء', en: 'Procedure' },
};

/** كل نوع تفكير يُسقط إلى نوع خطأ واحد حتى يمكن اقتراح معالجة محددة. */
export const ERROR_KIND_FOR_THINKING: Record<ThinkingKind, ErrorKind> = {
  recall: 'concept',
  concept: 'concept',
  application: 'procedure',
  calculation: 'calculation',
  code: 'code',
  decision: 'procedure',
};

export type QuestionBankId = 'nde_ed' | 'curriculum_module' | 'knowledge_lesson' | 'knowledge_article';

export const QUESTION_BANKS: QuestionBankId[] = ['nde_ed', 'curriculum_module', 'knowledge_lesson', 'knowledge_article'];

export const QUESTION_BANK_LABELS: Record<QuestionBankId, { ar: string; en: string }> = {
  nde_ed: { ar: 'أسئلة دروس NDE-Ed', en: 'NDE-Ed lesson questions' },
  curriculum_module: { ar: 'اختبارات وحدات المناهج الثمانية', en: 'Eight-curriculum module quizzes' },
  knowledge_lesson: { ar: 'أسئلة مكتبة المعرفة', en: 'Knowledge library questions' },
  knowledge_article: { ar: 'أسئلة مقالات الموسوعة', en: 'Encyclopedia article questions' },
};

export interface TaxonomyQuestion {
  bank: QuestionBankId;
  /** معرّف الحزمة/الدرس المستخدم للتنقل — موجود في النظام القائم. */
  packId: string;
  questionId: string;
  thinking: ThinkingKind;
  thinkingSource: 'explicit' | 'derived';
  /** الصعوبة لا تُشتق آلياً هنا؛ تُقرأ فقط إن كانت موسومة صراحةً. */
  difficulty?: 'easy' | 'medium' | 'hard';
  /** نص المرجع المتاح في البنك نفسه (codeReference في حزم الاختبارات، referenceNote في NDE-Ed). */
  referenceText: string;
  hasCodeCitation: boolean;
  hasEditionCitation: boolean;
}

export interface BankTaxonomySummary {
  bank: QuestionBankId;
  labelAr: string;
  labelEn: string;
  questions: number;
  explicitTags: number;
  codeCited: number;
  codeAndEditionCited: number;
  byThinking: Record<ThinkingKind, number>;
}

export interface TaxonomyGap {
  id: string;
  textAr: string;
  textEn: string;
  /** مورد مخطط موجود فعلاً في مصفوفة التغطية ويغلق الفجوة. */
  plannedResourceId: string;
}

export interface QuestionTaxonomyReport {
  questions: number;
  banks: BankTaxonomySummary[];
  byThinking: Record<ThinkingKind, number>;
  explicitTags: number;
  derivedTags: number;
  codeCited: number;
  codeAndEditionCited: number;
  difficultyTagged: number;
  gaps: TaxonomyGap[];
}

/* ------------------------------------------------------------------ */
/* أنماط التصنيف الآلي (معلنة ومقصودة)                                  */
/* ------------------------------------------------------------------ */

const CALCULATION_PATTERN =
  /(احسب|احسبي|ما القيمة|كم تبلغ|كم يكون|نسبة|معامل|قانون|معادلة|تُحسب|يحسب|calculate|compute|what is the value|how much|ratio|coefficient|formula)/i;
const DECISION_PATTERN =
  /(أفضل|أنسب|الأنسب|الأولى|قرار|تقرر|تقبل|ترفض|مقبول|غير مقبول|تختار|يعتمد|الحكم|best|most appropriate|prefer|decision|accept|reject|which method|should be used)/i;
const STANDARD_IN_QUESTION_PATTERN = /\b(ASME|API|AWS|ASTM|ASNT|SNT-TC-1A|ISO|EN\s?\d|TECDOC|AMPP)\b/i;
const APPLICATION_PATTERN =
  /(كيف|خطوات|إجراء|ترتيب|يسجل|تُسجل|التسلسل|procedure|steps|how (?:do|do you|to)|sequence|record)/i;
const CONCEPT_PATTERN =
  /(لماذا|السبب|يفسر|الفرق|العلاقة|يعني|مبدأ|يعتمد على|why|reason|difference|relationship|explain|principle|means)/i;

const CODE_CITATION_PATTERN = /\b(ASME|API|AWS|ASTM|ASNT|SNT-TC-1A|ISO|EN|BS|DIN|NACE|AMPP|IAEA|GUM|TECDOC)\b/i;
const EDITION_CITATION_PATTERN = /((?:19|20)\d{2})|(Rev\.?\s?\d)|(:\s?\d{4})|(edition)/i;

export const DERIVATION_RULES_TEXT = {
  ar: 'التصنيف الآلي يتبع هذا الترتيب الثابت: حساب ← قرار ← كود (عند ذكر رقم مواصفة في نص السؤال) ← تطبيق إجرائي ← مفهوم ← استرجاع، ويأتي بعد الوسم الصريح عند وجوده.',
  en: 'Derived classification follows this fixed order: calculation → decision → code (only when the question names a standard designation) → application → concept → recall, and always yields to an explicit tag when present.',
};

/** تصنيف تقديري لنص سؤال ثنائي اللغة — يُستخدم أيضاً عند تسجيل محاولة اختبار. */
export function deriveThinkingFromText(textAr: string, textEn: string): ThinkingKind {
  const text = `${textAr}\n${textEn}`;
  if (CALCULATION_PATTERN.test(text)) return 'calculation';
  if (DECISION_PATTERN.test(text)) return 'decision';
  if (STANDARD_IN_QUESTION_PATTERN.test(text)) return 'code';
  if (APPLICATION_PATTERN.test(text)) return 'application';
  if (CONCEPT_PATTERN.test(text)) return 'concept';
  return 'recall';
}

const EXPLICIT_THINKING: Record<NonNullable<NdeEdQuiz['category']>, ThinkingKind> = {
  recall: 'recall',
  knowledge: 'concept',
  understanding: 'concept',
  application: 'application',
  critical_thinking: 'decision',
  analysis: 'decision',
};

function citationFlags(referenceText: string): { hasCodeCitation: boolean; hasEditionCitation: boolean } {
  if (!referenceText.trim()) return { hasCodeCitation: false, hasEditionCitation: false };
  return {
    hasCodeCitation: CODE_CITATION_PATTERN.test(referenceText),
    hasEditionCitation: hasCodeCitation(referenceText) && EDITION_CITATION_PATTERN.test(referenceText),
  };
}

function hasCodeCitation(referenceText: string): boolean {
  return CODE_CITATION_PATTERN.test(referenceText);
}

function emptyThinkingCounts(): Record<ThinkingKind, number> {
  return { recall: 0, concept: 0, application: 0, calculation: 0, code: 0, decision: 0 };
}

/* ------------------------------------------------------------------ */
/* بناء التصنيف من البيانات الحية                                       */
/* ------------------------------------------------------------------ */

function collectNdeEdQuestions(): TaxonomyQuestion[] {
  const entries: TaxonomyQuestion[] = [];
  for (const lesson of NDE_ED_LESSONS) {
    for (const question of lessonQuestions(lesson)) {
      const referenceText = question.referenceNote?.en || question.referenceNote?.ar || '';
      const flags = citationFlags(referenceText);
      const explicit = question.category ? EXPLICIT_THINKING[question.category] : undefined;
      entries.push({
        bank: 'nde_ed',
        packId: `nde_ed:${lesson.id}`,
        questionId: `${lesson.id}::${question.id}`,
        thinking: explicit ?? deriveThinkingFromText(question.question.ar, question.question.en),
        thinkingSource: explicit ? 'explicit' : 'derived',
        difficulty: question.difficulty,
        referenceText,
        ...flags,
      });
    }
  }
  return entries;
}

function collectCurriculumQuestions(): TaxonomyQuestion[] {
  const entries: TaxonomyQuestion[] = [];
  for (const pack of getAllCurriculumQuizPacks()) {
    for (const question of pack.questions) {
      const referenceText = question.codeReference || '';
      const flags = citationFlags(referenceText);
      entries.push({
        bank: 'curriculum_module',
        packId: pack.packId,
        questionId: `${pack.packId}::${question.id}`,
        thinking: deriveThinkingFromText(question.question.ar, question.question.en),
        thinkingSource: 'derived',
        referenceText,
        ...flags,
      });
    }
  }
  return entries;
}

function collectKnowledgeLessonQuestions(): TaxonomyQuestion[] {
  return KNOWLEDGE_LESSONS.map((lesson) => {
    const flags = citationFlags('');
    return {
      bank: 'knowledge_lesson' as const,
      packId: `knowledge:${lesson.id}`,
      questionId: `knowledge:${lesson.id}::q1`,
      thinking: deriveThinkingFromText(lesson.question.ar, lesson.question.en),
      thinkingSource: 'derived' as const,
      referenceText: '',
      ...flags,
    };
  });
}

function collectArticleQuestions(): TaxonomyQuestion[] {
  const entries: TaxonomyQuestion[] = [];
  for (const [articleId, questions] of Object.entries(ARTICLE_QUIZZES)) {
    for (const question of questions) {
      const flags = citationFlags('');
      entries.push({
        bank: 'knowledge_article',
        packId: `article:${articleId}`,
        questionId: `article:${articleId}::${question.id}`,
        thinking: deriveThinkingFromText(question.questionAr, question.questionEn),
        thinkingSource: 'derived',
        referenceText: '',
        ...flags,
      });
    }
  }
  return entries;
}

let cachedTaxonomy: TaxonomyQuestion[] | null = null;

/** كل الأسئلة القائمة مصنّفة — محسوبة مرة واحدة من البيانات نفسها. */
export function questionTaxonomy(): TaxonomyQuestion[] {
  if (cachedTaxonomy) return cachedTaxonomy;
  cachedTaxonomy = [
    ...collectNdeEdQuestions(),
    ...collectCurriculumQuestions(),
    ...collectKnowledgeLessonQuestions(),
    ...collectArticleQuestions(),
  ];
  return cachedTaxonomy;
}

/* ------------------------------------------------------------------ */
/* الفجوات المُعلنة                                                    */
/* ------------------------------------------------------------------ */

export const QUESTION_TAXONOMY_GAPS: TaxonomyGap[] = [
  {
    id: 'tax-gap-explicit-tags',
    textAr: 'الوسم الصريح لنوع التفكير والصعوبة موجود في أسئلة دروس NDE-Ed فقط؛ بقية البنوك تُصنَّف تقديرياً بنمط آلي معلن حتى تُوسم صراحةً.',
    textEn: 'Explicit thinking-type and difficulty tagging exists only in NDE-Ed lesson questions; the remaining banks are classified by a declared heuristic until they are tagged explicitly.',
    plannedResourceId: 'data-question-taxonomy',
  },
  {
    id: 'tax-gap-code-edition',
    textAr: 'حقلا المرجع في حزم الاختبارات وNDE-Ed يذكران الكود غالباً دون إصدار؛ إلزام ذكر الكود والإصدار معاً في الإجابة الصحيحة يبقى مطلوباً ومخططاً.',
    textEn: 'Reference fields in quiz packs and NDE-Ed frequently name the code without an edition; requiring code plus edition inside every correct answer remains required and planned.',
    plannedResourceId: 'data-question-taxonomy',
  },
  {
    id: 'tax-gap-difficulty',
    textAr: 'الصعوبة موسومة صراحةً في جزء من أسئلة NDE-Ed ولا تُشتق آلياً هنا حتى لا تُنسب مستويات لم تُعتمد؛ التوسع في وسم الصعوبة لكل البنوك مخطط.',
    textEn: 'Difficulty is explicitly tagged in part of the NDE-Ed questions and is never derived here so unapproved levels are not asserted; extending difficulty tagging to every bank is planned.',
    plannedResourceId: 'data-question-taxonomy',
  },
  {
    id: 'tax-gap-case-book-questions',
    textAr: 'دفتر الحالات المتكامل يعرض نقاط قرار إرشادية بنصوصه ولا يحتوي أسئلة مُقيَّمة؛ تحويل نقاط القرار إلى سيناريو مسجَّل مُصحَّح يبقى مخططاً.',
    textEn: 'The integrated case book presents guided decision points in its copy without graded questions; turning those decision points into a scored recorded scenario remains planned.',
    plannedResourceId: 'case-request-to-report',
  },
];

/* ------------------------------------------------------------------ */
/* التقرير                                                             */
/* ------------------------------------------------------------------ */

export function questionTaxonomyReport(): QuestionTaxonomyReport {
  const entries = questionTaxonomy();
  const byThinking = emptyThinkingCounts();
  const bankSummaries: BankTaxonomySummary[] = QUESTION_BANKS.map((bank) => {
    const label = QUESTION_BANK_LABELS[bank];
    return {
      bank,
      labelAr: label.ar,
      labelEn: label.en,
      questions: 0,
      explicitTags: 0,
      codeCited: 0,
      codeAndEditionCited: 0,
      byThinking: emptyThinkingCounts(),
    };
  });
  const bankIndex = new Map(bankSummaries.map((summary) => [summary.bank, summary]));

  let explicitTags = 0;
  let codeCited = 0;
  let codeAndEditionCited = 0;
  let difficultyTagged = 0;

  for (const entry of entries) {
    byThinking[entry.thinking] += 1;
    if (entry.thinkingSource === 'explicit') explicitTags += 1;
    if (entry.hasCodeCitation) codeCited += 1;
    if (entry.hasCodeCitation && entry.hasEditionCitation) codeAndEditionCited += 1;
    if (entry.difficulty) difficultyTagged += 1;
    const bank = bankIndex.get(entry.bank);
    if (!bank) continue;
    bank.questions += 1;
    bank.byThinking[entry.thinking] += 1;
    if (entry.thinkingSource === 'explicit') bank.explicitTags += 1;
    if (entry.hasCodeCitation) bank.codeCited += 1;
    if (entry.hasCodeCitation && entry.hasEditionCitation) bank.codeAndEditionCited += 1;
  }

  return {
    questions: entries.length,
    banks: bankSummaries,
    byThinking,
    explicitTags,
    derivedTags: entries.length - explicitTags,
    codeCited,
    codeAndEditionCited,
    difficultyTagged,
    gaps: QUESTION_TAXONOMY_GAPS,
  };
}

/** التصنيف والمرجع لسؤال داخل حزمة اختبار — يُستخدم عند تسجيل محاولة. */
export function classifyPackQuestion(question: { question: { ar: string; en: string }; codeReference?: string }): TaxonomyQuestion {
  const referenceText = question.codeReference || '';
  const flags = citationFlags(referenceText);
  return {
    bank: 'curriculum_module',
    packId: '',
    questionId: '',
    thinking: deriveThinkingFromText(question.question.ar, question.question.en),
    thinkingSource: 'derived',
    referenceText,
    ...flags,
  };
}

/* ------------------------------------------------------------------ */
/* المدقّق البنيوي                                                     */
/* ------------------------------------------------------------------ */

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateQuestionTaxonomy(): string[] {
  const problems: string[] = [];
  const entries = questionTaxonomy();

  if (entries.length === 0) problems.push('taxonomy: no questions collected from live banks');

  const seen = new Set<string>();
  for (const entry of entries) {
    const where = `taxonomy ${entry.bank}:${entry.questionId}`;
    if (!entry.questionId.trim() || !entry.packId.trim()) problems.push(`${where}: empty id`);
    if (!THINKING_KINDS.includes(entry.thinking)) problems.push(`${where}: unknown thinking kind ${entry.thinking}`);
    if (entry.thinkingSource !== 'explicit' && entry.thinkingSource !== 'derived') problems.push(`${where}: unknown thinking source`);
    if (seen.has(entry.questionId)) problems.push(`${where}: duplicate question id`);
    seen.add(entry.questionId);
  }

  const report = questionTaxonomyReport();
  const thinkingTotal = THINKING_KINDS.reduce((sum, kind) => sum + report.byThinking[kind], 0);
  if (thinkingTotal !== report.questions) problems.push('taxonomy: thinking distribution does not sum to question total');
  const bankTotal = report.banks.reduce((sum, bank) => sum + bank.questions, 0);
  if (bankTotal !== report.questions) problems.push('taxonomy: bank totals do not sum to question total');
  if (report.banks.length !== QUESTION_BANKS.length) problems.push('taxonomy: bank list differs from declared banks');
  if (report.explicitTags > report.questions) problems.push('taxonomy: explicit tags exceed question total');
  if (report.codeAndEditionCited > report.codeCited) problems.push('taxonomy: edition citations exceed code citations');

  const plannedIds = new Set<string>();
  for (const row of ACADEMY_COVERAGE_MATRIX) {
    for (const resource of row.resources) {
      if (resource.status === 'planned') plannedIds.add(resource.id);
    }
  }

  for (const gap of QUESTION_TAXONOMY_GAPS) {
    const where = `taxonomy gap ${gap.id}`;
    if (!gap.textAr.trim() || !gap.textEn.trim()) problems.push(`${where}: bilingual text required`);
    if (NUMERIC_LIMIT_PATTERN.test(gap.textAr) || NUMERIC_LIMIT_PATTERN.test(gap.textEn)) problems.push(`${where}: numeric acceptance-like value`);
    if (!plannedIds.has(gap.plannedResourceId)) problems.push(`${where}: unknown planned resource ${gap.plannedResourceId}`);
  }

  for (const bank of QUESTION_BANKS) {
    const label = QUESTION_BANK_LABELS[bank];
    if (!label.ar.trim() || !label.en.trim()) problems.push(`taxonomy bank ${bank}: bilingual label required`);
  }

  return problems;
}
