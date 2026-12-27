/**
 * امتحانات المستوى — Level Exams (المرحلة 4، الدفعة 5).
 *
 * يبني امتحاناً مستقلاً لكل تخصص × مستوى (تمهيدي/تطبيق/تحليل) من **الأسئلة القائمة
 * نفسها** بلا سؤال جديد: كل سؤال يُصنَّف بنوع تفكير بنمط معلن (questionTaxonomy)،
 * ثم يُسقَط على مستوى واحد:
 *
 *   استرجاع/مفهوم ← تمهيدي · تطبيق إجرائي/حساب ← تطبيق · كود/قرار ← تحليل.
 *
 * حدود صريحة:
 * - الفصل بين المستويات مشتق من التصنيف المعلن، وليس بنك أسئلة معتمداً؛ ولا يُقدَّم
 *   الامتحان على أنه امتحان تأهيل، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A (نظامان منفصلان).
 * - لا نتيجة «نجاح/رسوب» ولا حد قبول: التقرير يعدّ الصحيح والمفقود ونوع التفكير
 *   الذي أُخطئ فيه، ثم يحيل إلى مسار المعالجة القائم.
 * - لا حفظ تلقائي في سجل موثق: آخر محاولة تُحفظ محلياً في هذا المتصفح فقط.
 * - لا حدود قبول رقمية في أي نص مؤلَّف هنا.
 */

import { ENGINEERING_DISCIPLINES } from './academyCurriculum';
import { NDE_ED_COURSES } from './ndeEd';
import {
  getAllCurriculumQuizPacks,
  getNdeEdLessonQuizPack,
  type LessonQuizPack,
} from './curriculumLessonQuizzes';
import {
  ERROR_KIND_FOR_THINKING,
  deriveThinkingFromText,
  type ErrorKind,
  type ThinkingKind,
} from './questionTaxonomy';
import { COMPETENCY_LEVEL_LABELS, type CompetencyLevel } from './competencyFramework';

export const LEVEL_EXAM_ID = 'level-exams';
export const LEVEL_EXAM_RESULTS_KEY = 'insco_level_exam_results_v1';

/** أقل عدد أسئلة يجعل امتحان المستوى صالحاً للعرض — حد بنيوي لا حد قبول فني. */
export const LEVEL_EXAM_MIN_QUESTIONS = 3;
export const LEVEL_EXAM_DEFAULT_QUESTIONS = 6;
export const LEVEL_EXAM_MAX_RESULTS = 48;

export const LEVEL_EXAM_LEVELS: CompetencyLevel[] = ['foundation', 'application', 'analysis'];

export const LEVEL_EXAM_SOURCE_LABELS = {
  curriculum_module: { ar: 'اختبارات وحدات المناهج', en: 'Curriculum module quizzes' },
  'nde_ed_pack': { ar: 'مقررات NDE-Ed', en: 'NDE-Ed courses' },
} as const;

/** إسقاط نوع التفكير على مستوى واحد — القاعدة المعلنة الوحيدة في هذا الملف. */
export function levelForThinking(kind: ThinkingKind): CompetencyLevel {
  if (kind === 'recall' || kind === 'concept') return 'foundation';
  if (kind === 'application' || kind === 'calculation') return 'application';
  return 'analysis';
}

export type LevelExamSource = 'curriculum_module' | 'nde_ed_pack';

export interface LevelExamQuestion {
  id: string;
  source: LevelExamSource;
  packId: string;
  moduleId: string;
  disciplineId: string;
  thinking: ThinkingKind;
  level: CompetencyLevel;
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface LevelExam {
  disciplineId: string;
  level: CompetencyLevel;
  questions: LevelExamQuestion[];
  /** كل الأسئلة القائمة في هذا التخصص وهذا المستوى. */
  availableCount: number;
  meetsMinimum: boolean;
}

interface NormalisedQuestion extends LevelExamQuestion {
  /** ترتيب ثابت للاختيار الحتمي. */
  order: number;
}

const QUESTION_CACHE: Map<string, NormalisedQuestion[]> = new Map();

function normalisePack(pack: LessonQuizPack, source: LevelExamSource): LevelExamQuestion[] {
  return pack.questions.map((question) => {
    const thinking = deriveThinkingFromText(question.question.ar, question.question.en);
    return {
      id: `${pack.packId}::${question.id}`,
      source,
      packId: pack.packId,
      moduleId: pack.moduleId,
      disciplineId: pack.disciplineId,
      thinking,
      level: levelForThinking(thinking),
      questionAr: question.question.ar,
      questionEn: question.question.en,
      optionsAr: question.options.map((option) => option.ar),
      optionsEn: question.options.map((option) => option.en),
      correctIndex: question.correctIndex,
      explanationAr: question.explanation.ar,
      explanationEn: question.explanation.en,
    };
  });
}

/** كل أسئلة تخصص واحد من البنوك القائمة، بلا تكرار معرّف. */
export function disciplineQuestionPool(disciplineId: string): LevelExamQuestion[] {
  const cached = QUESTION_CACHE.get(disciplineId);
  if (cached) return cached.map(({ order: _order, ...rest }) => rest);

  const collected: NormalisedQuestion[] = [];
  const seen = new Set<string>();
  let order = 0;

  const push = (questions: LevelExamQuestion[]) => {
    for (const question of questions) {
      if (question.disciplineId !== disciplineId) continue;
      if (seen.has(question.id)) continue;
      seen.add(question.id);
      collected.push({ ...question, order: order++ });
    }
  };

  for (const pack of getAllCurriculumQuizPacks()) {
    if (pack.disciplineId !== disciplineId) continue;
    push(normalisePack(pack, 'curriculum_module'));
  }
  for (const course of NDE_ED_COURSES) {
    if (course.disciplineId !== disciplineId) continue;
    for (const lesson of course.lessons) {
      push(normalisePack(getNdeEdLessonQuizPack(course, lesson), 'nde_ed_pack'));
    }
  }

  QUESTION_CACHE.set(disciplineId, collected);
  return collected.map(({ order: _order, ...rest }) => rest);
}

/**
 * يبني امتحان مستوى حتمياً: دورات متناوبة على الحزم حتى لا يأتي الامتحان من وحدة واحدة،
 * بنفس الترتيب في كل مرة (لا عشوائية ولا اختيار من المتعلم).
 */
export function buildLevelExam(
  disciplineId: string,
  level: CompetencyLevel,
  limit: number = LEVEL_EXAM_DEFAULT_QUESTIONS
): LevelExam | null {
  if (!ENGINEERING_DISCIPLINES.some((discipline) => discipline.id === disciplineId)) return null;
  if (!LEVEL_EXAM_LEVELS.includes(level)) return null;

  const pool = disciplineQuestionPool(disciplineId).filter((question) => question.level === level);
  const byPack = new Map<string, LevelExamQuestion[]>();
  for (const question of pool) {
    const bucket = byPack.get(question.packId) ?? [];
    bucket.push(question);
    byPack.set(question.packId, bucket);
  }

  const selected: LevelExamQuestion[] = [];
  const packIds = [...byPack.keys()];
  let round = 0;
  while (selected.length < Math.min(limit, pool.length) && packIds.length > 0) {
    let progressed = false;
    for (const packId of packIds) {
      if (selected.length >= Math.min(limit, pool.length)) break;
      const bucket = byPack.get(packId) ?? [];
      const candidate = bucket[round];
      if (candidate) {
        selected.push(candidate);
        progressed = true;
      }
    }
    if (!progressed) break;
    round += 1;
  }

  return {
    disciplineId,
    level,
    questions: selected,
    availableCount: pool.length,
    meetsMinimum: pool.length >= LEVEL_EXAM_MIN_QUESTIONS,
  };
}

export interface LevelExamCoverageRow {
  disciplineId: string;
  nameAr: string;
  nameEn: string;
  counts: Record<CompetencyLevel, number>;
  meetsAllLevels: boolean;
}

export interface LevelExamCoverage {
  rows: LevelExamCoverageRow[];
  gaps: { disciplineId: string; level: CompetencyLevel; available: number }[];
}

export function levelExamCoverage(): LevelExamCoverage {
  const rows: LevelExamCoverageRow[] = [];
  const gaps: LevelExamCoverage['gaps'] = [];
  for (const discipline of ENGINEERING_DISCIPLINES) {
    const pool = disciplineQuestionPool(discipline.id);
    const counts: Record<CompetencyLevel, number> = { foundation: 0, application: 0, analysis: 0 };
    for (const question of pool) counts[question.level] += 1;
    for (const level of LEVEL_EXAM_LEVELS) {
      if (counts[level] < LEVEL_EXAM_MIN_QUESTIONS) {
        gaps.push({ disciplineId: discipline.id, level, available: counts[level] });
      }
    }
    rows.push({
      disciplineId: discipline.id,
      nameAr: discipline.titleAr,
      nameEn: discipline.titleEn,
      counts,
      meetsAllLevels: LEVEL_EXAM_LEVELS.every((level) => counts[level] >= LEVEL_EXAM_MIN_QUESTIONS),
    });
  }
  return { rows, gaps };
}

export interface LevelExamGrade {
  total: number;
  answered: number;
  correct: number;
  unanswered: number;
  complete: boolean;
  byThinking: Record<ThinkingKind, { total: number; correct: number }>;
  missedThinking: ThinkingKind[];
  errorKinds: ErrorKind[];
}

export function gradeLevelExam(exam: LevelExam, answers: Record<string, number>): LevelExamGrade {
  const byThinking = {} as Record<ThinkingKind, { total: number; correct: number }>;
  let correct = 0;
  let answered = 0;
  for (const question of exam.questions) {
    const bucket = byThinking[question.thinking] ?? { total: 0, correct: 0 };
    bucket.total += 1;
    const answer = answers[question.id];
    if (typeof answer === 'number') answered += 1;
    if (answer === question.correctIndex) {
      correct += 1;
      bucket.correct += 1;
    }
    byThinking[question.thinking] = bucket;
  }
  const missedThinking = (Object.keys(byThinking) as ThinkingKind[]).filter(
    (kind) => byThinking[kind].correct < byThinking[kind].total
  );
  const errorKinds = [...new Set(missedThinking.map((kind) => ERROR_KIND_FOR_THINKING[kind]))];
  return {
    total: exam.questions.length,
    answered,
    correct,
    unanswered: exam.questions.length - answered,
    complete: answered === exam.questions.length && exam.questions.length > 0,
    byThinking,
    missedThinking,
    errorKinds,
  };
}

/* ------------------------------------------------------------------ */
/* آخر محاولة (محلي فقط)                                               */
/* ------------------------------------------------------------------ */

export interface LevelExamResultRecord {
  disciplineId: string;
  level: CompetencyLevel;
  correct: number;
  total: number;
  at: string;
}

export type LevelExamResults = Record<string, LevelExamResultRecord>;

function storage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

function resultKey(disciplineId: string, level: CompetencyLevel): string {
  return `${disciplineId}::${level}`;
}

export function readLevelExamResults(): LevelExamResults {
  const store = storage();
  if (!store) return {};
  try {
    const raw = store.getItem(LEVEL_EXAM_RESULTS_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: LevelExamResults = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const record = value as Partial<LevelExamResultRecord> | null;
      if (!record || typeof record !== 'object') continue;
      if (typeof record.disciplineId !== 'string') continue;
      if (!ENGINEERING_DISCIPLINES.some((discipline) => discipline.id === record.disciplineId)) continue;
      if (!record.level || !LEVEL_EXAM_LEVELS.includes(record.level as CompetencyLevel)) continue;
      if (typeof record.correct !== 'number' || typeof record.total !== 'number') continue;
      if (resultKey(record.disciplineId, record.level as CompetencyLevel) !== key) continue;
      out[key] = {
        disciplineId: record.disciplineId,
        level: record.level as CompetencyLevel,
        correct: record.correct,
        total: record.total,
        at: typeof record.at === 'string' ? record.at : '',
      };
    }
    return out;
  } catch {
    return {};
  }
}

export function recordLevelExamResult(
  disciplineId: string,
  level: CompetencyLevel,
  correct: number,
  total: number,
  now = new Date()
): LevelExamResults {
  const next = {
    ...readLevelExamResults(),
    [resultKey(disciplineId, level)]: { disciplineId, level, correct, total, at: now.toISOString() },
  };
  const store = storage();
  if (store) {
    try {
      const keys = Object.keys(next);
      const trimmed: LevelExamResults = {};
      keys
        .sort((a, b) => (next[a].at < next[b].at ? 1 : -1))
        .slice(0, LEVEL_EXAM_MAX_RESULTS)
        .forEach((key) => {
          trimmed[key] = next[key];
        });
      store.setItem(LEVEL_EXAM_RESULTS_KEY, JSON.stringify(trimmed));
    } catch {
      // التخزين قد يكون معطلاً — النتيجة تبقى لهذه الجلسة.
    }
  }
  return next;
}

export function clearLevelExamResults(): void {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(LEVEL_EXAM_RESULTS_KEY);
  } catch {
    // تجاهل
  }
}

/* ------------------------------------------------------------------ */
/* الحدود والمدقق                                                      */
/* ------------------------------------------------------------------ */

export const LEVEL_EXAM_LIMITS = {
  ar: 'امتحان المستوى تدريب تعليمي مبني على الأسئلة القائمة: الفصل بين تمهيدي/تطبيق/تحليل مشتق من تصنيف نوع التفكير المعلن وليس بنكاً معتمداً. لا يعطي نجاحاً أو رسوباً ولا حد قبول، وليس امتحان تأهيل، وليس إثبات خبرة ميدانية، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A — وهما نظامان منفصلان. آخر محاولة تُحفظ في هذا المتصفح فقط وغير موثقة وغير مُزامنة.',
  en: 'A level exam is educational training built on existing questions: the foundation/application/analysis split is derived from the declared thinking-type classification, not an accredited item bank. It gives no pass or fail and no acceptance limit, is not a qualification exam and not proof of field experience, and grants neither ISO 9712 nor ASNT SNT-TC-1A — two separate systems. The last attempt is stored in this browser only, unsynced and unaudited.',
};

export const LEVEL_EXAM_UI_TEXT = {
  title: { ar: 'امتحانات المستوى — بنك مفصول تمهيدي/تطبيق/تحليل', en: 'Level exams — foundation/application/analysis split bank' },
  intro: {
    ar: 'اختر التخصص والمستوى: يُبنى الامتحان حتمياً من الأسئلة القائمة التي صنّفها نمط التفكير المعلن في هذا المستوى، بلا أسئلة جديدة.',
    en: 'Pick a discipline and a level: the exam is built deterministically from existing questions that the declared thinking-type rule assigns to that level, with no new questions.',
  },
  noPassClaim: {
    ar: 'النتيجة عدد صحيح ونوع التفكير المخفق فقط — لا نجاح ولا رسوب ولا نسبة قبول.',
    en: 'The result is a correct count plus the missed thinking types — no pass, no fail, no acceptance ratio.',
  },
};

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateLevelExams(): string[] {
  const problems: string[] = [];

  for (const level of LEVEL_EXAM_LEVELS) {
    if (!COMPETENCY_LEVEL_LABELS[level]) problems.push(`level-exams: missing label for ${level}`);
  }

  const coverage = levelExamCoverage();
  if (coverage.rows.length !== ENGINEERING_DISCIPLINES.length) problems.push('level-exams: coverage must span every discipline');
  for (const gap of coverage.gaps) {
    problems.push(`level-exams: declared gap ${gap.disciplineId}/${gap.level} has ${gap.available} questions`);
  }

  for (const discipline of ENGINEERING_DISCIPLINES) {
    for (const level of LEVEL_EXAM_LEVELS) {
      const exam = buildLevelExam(discipline.id, level);
      if (!exam) {
        problems.push(`level-exams: cannot build ${discipline.id}/${level}`);
        continue;
      }
      if (exam.questions.length > LEVEL_EXAM_DEFAULT_QUESTIONS) problems.push(`level-exams: ${discipline.id}/${level} exceeds the question limit`);
      const ids = new Set<string>();
      for (const question of exam.questions) {
        if (ids.has(question.id)) problems.push(`level-exams: duplicate question ${question.id}`);
        ids.add(question.id);
        if (question.level !== level) problems.push(`level-exams: ${question.id} leaks into level ${level}`);
        if (question.optionsAr.length !== question.optionsEn.length) problems.push(`level-exams: ${question.id} option languages differ`);
        if (question.correctIndex < 0 || question.correctIndex >= question.optionsAr.length) problems.push(`level-exams: ${question.id} correct index out of range`);
      }
      if (exam.meetsMinimum && exam.questions.length === 0) problems.push(`level-exams: ${discipline.id}/${level} claims availability without questions`);
    }
  }

  for (const [language, text] of Object.entries(LEVEL_EXAM_LIMITS)) {
    if (!text.trim()) problems.push(`level-exams: empty ${language} limits`);
    if (NUMERIC_LIMIT_PATTERN.test(text)) problems.push(`level-exams: numeric acceptance-like value in ${language} limits`);
  }
  if (!/ليس[ت]?\s+إثبات خبرة/.test(LEVEL_EXAM_LIMITS.ar)) {
    problems.push('level-exams: Arabic limits must deny field-experience proof');
  }
  if (!/not proof of field experience/i.test(LEVEL_EXAM_LIMITS.en)) problems.push('level-exams: English limits must deny field-experience proof');
  if (!/ISO 9712/.test(LEVEL_EXAM_LIMITS.ar) || !/SNT-TC-1A/.test(LEVEL_EXAM_LIMITS.ar)) {
    problems.push('level-exams: limits must separate ISO 9712 from ASNT SNT-TC-1A');
  }
  for (const [key, value] of Object.entries(LEVEL_EXAM_UI_TEXT)) {
    if (!value.ar.trim() || !value.en.trim()) problems.push(`level-exams: ui text ${key} must be bilingual`);
    if (NUMERIC_LIMIT_PATTERN.test(value.ar) || NUMERIC_LIMIT_PATTERN.test(value.en)) problems.push(`level-exams: ui text ${key} carries a numeric acceptance-like value`);
  }

  return problems;
}
