/**
 * سجل أخطاء الاختبارات ومعالجتها — Quiz Mistake Log (المرحلة 4، الدفعة 2).
 *
 * يسجّل نتيجة كل سؤال داخل كل محاولة اختبار (صحيح/خطأ) في هذا المتصفح فقط، ويُجمّعها
 * لكل سؤال، ثم يلخّصها بنوع الخطأ (مفهوم/حساب/كود/إجراء) ليقترح معالجة من موارد
 * قائمة. لا يخزّن اسم متعلم ولا هوية ولا يزعم أنه سجل موثق.
 *
 * قواعد:
 * - التصنيف يأتي من data/questionTaxonomy (نمط آلي معلن) ولا يُخترع مستوى.
 * - أي فشل في التخزين (بيئة بلا localStorage) يُبتلع بصمت ولا يعطل الاختبار.
 */

import type { LessonQuizPack } from '../data/curriculumLessonQuizzes';
import {
  ERROR_KINDS,
  ERROR_KIND_FOR_THINKING,
  deriveThinkingFromText,
  type ErrorKind,
  type ThinkingKind,
} from '../data/questionTaxonomy';
import { remediationForKind, type RemediationPath } from '../data/performanceRemediation';

export const MISTAKE_LOG_KEY = 'insco_quiz_mistake_log_v1';
export const MISTAKE_LOG_MAX_ENTRIES = 300;

export interface MistakeRecord {
  packId: string;
  questionId: string;
  sourceKind: string;
  disciplineId: string;
  moduleId: string;
  thinking: ThinkingKind;
  errorKind: ErrorKind;
  attempts: number;
  wrong: number;
  lastAt: string;
}

export interface ErrorKindStat {
  attempts: number;
  wrong: number;
}

export interface MistakeSummary {
  attempts: number;
  wrong: number;
  questionsSeen: number;
  byErrorKind: Record<ErrorKind, ErrorKindStat>;
  weakestKind: ErrorKind | null;
  weakQuestions: MistakeRecord[];
  remediation: RemediationPath | null;
}

function storage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

export function readMistakeLog(): Record<string, MistakeRecord> {
  const store = storage();
  if (!store) return {};
  try {
    const raw = store.getItem(MISTAKE_LOG_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Record<string, MistakeRecord> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const record = value as Partial<MistakeRecord> | null;
      if (!record || typeof record !== 'object') continue;
      if (typeof record.questionId !== 'string' || typeof record.packId !== 'string') continue;
      if (typeof record.attempts !== 'number' || typeof record.wrong !== 'number') continue;
      const thinking = (record.thinking as ThinkingKind) ?? 'recall';
      out[key] = {
        packId: record.packId,
        questionId: record.questionId,
        sourceKind: typeof record.sourceKind === 'string' ? record.sourceKind : 'unknown',
        disciplineId: typeof record.disciplineId === 'string' ? record.disciplineId : '',
        moduleId: typeof record.moduleId === 'string' ? record.moduleId : '',
        thinking,
        errorKind: (record.errorKind as ErrorKind) ?? ERROR_KIND_FOR_THINKING[thinking] ?? 'concept',
        attempts: record.attempts,
        wrong: record.wrong,
        lastAt: typeof record.lastAt === 'string' ? record.lastAt : '',
      };
    }
    return out;
  } catch {
    return {};
  }
}

function writeMistakeLog(log: Record<string, MistakeRecord>): void {
  const store = storage();
  if (!store) return;
  try {
    const keys = Object.keys(log);
    const trimmed: Record<string, MistakeRecord> = {};
    if (keys.length > MISTAKE_LOG_MAX_ENTRIES) {
      keys
        .sort((a, b) => (log[a].lastAt < log[b].lastAt ? 1 : -1))
        .slice(0, MISTAKE_LOG_MAX_ENTRIES)
        .forEach((key) => {
          trimmed[key] = log[key];
        });
    } else {
      keys.forEach((key) => {
        trimmed[key] = log[key];
      });
    }
    store.setItem(MISTAKE_LOG_KEY, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota / privacy-mode failures: logging must never block a quiz.
  }
}

/**
 * يسجّل نتيجة كل سؤال في المحاولة. يُستدعى من مسار تصحيح الاختبار القائم فقط.
 */
export function recordQuizAttemptOutcomes(pack: LessonQuizPack, selectedAnswers: Record<string, number>, now = new Date()): void {
  try {
    const log = readMistakeLog();
    const at = now.toISOString();
    for (const question of pack.questions) {
      const key = `${pack.packId}::${question.id}`;
      const thinking = deriveThinkingFromText(question.question.ar, question.question.en);
      const isCorrect = selectedAnswers[question.id] === question.correctIndex;
      const existing = log[key];
      log[key] = {
        packId: pack.packId,
        questionId: question.id,
        sourceKind: pack.sourceKind,
        disciplineId: pack.disciplineId,
        moduleId: pack.moduleId,
        thinking: existing?.thinking ?? thinking,
        errorKind: existing?.errorKind ?? ERROR_KIND_FOR_THINKING[thinking],
        attempts: (existing?.attempts ?? 0) + 1,
        wrong: (existing?.wrong ?? 0) + (isCorrect ? 0 : 1),
        lastAt: at,
      };
    }
    writeMistakeLog(log);
  } catch {
    // Never let analytics break grading.
  }
}

export function clearMistakeLog(): void {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(MISTAKE_LOG_KEY);
  } catch {
    // Ignore.
  }
}

export function summariseMistakeLog(log: Record<string, MistakeRecord> = readMistakeLog()): MistakeSummary {
  const byErrorKind = ERROR_KINDS.reduce((acc, kind) => {
    acc[kind] = { attempts: 0, wrong: 0 };
    return acc;
  }, {} as Record<ErrorKind, ErrorKindStat>);

  let attempts = 0;
  let wrong = 0;
  const records = Object.values(log);

  for (const record of records) {
    attempts += record.attempts;
    wrong += record.wrong;
    const bucket = byErrorKind[record.errorKind];
    bucket.attempts += record.attempts;
    bucket.wrong += record.wrong;
  }

  let weakestKind: ErrorKind | null = null;
  let weakestScore = -1;
  let weakestAccuracy = 2;
  for (const kind of ERROR_KINDS) {
    const stat = byErrorKind[kind];
    if (stat.attempts === 0) continue;
    const accuracy = (stat.attempts - stat.wrong) / stat.attempts;
    if (stat.wrong > weakestScore || (stat.wrong === weakestScore && accuracy < weakestAccuracy)) {
      weakestKind = kind;
      weakestScore = stat.wrong;
      weakestAccuracy = accuracy;
    }
  }
  if (weakestKind !== null && byErrorKind[weakestKind].wrong === 0) weakestKind = null;

  const weakQuestions = records
    .filter((record) => record.wrong > 0)
    .sort((a, b) => (b.wrong === a.wrong ? b.attempts - a.attempts : b.wrong - a.wrong))
    .slice(0, 5);

  return {
    attempts,
    wrong,
    questionsSeen: records.length,
    byErrorKind,
    weakestKind,
    weakQuestions,
    remediation: weakestKind ? remediationForKind(weakestKind) : null,
  };
}
