/**
 * سجل قرارات الحالات — Case Decision Log (المرحلة 4، الدفعة 4).
 *
 * يرقّي نقاط القرار «الإرشادية» في دفتر الحالات إلى **سجل قرارات** يكتب فيه المتعلم
 * سبب كل قرار ويختار بنود التوثيق التي يرفقها، لكل مرحلة من مراحل الدورة الخمس.
 *
 * حدود صريحة ومقصودة:
 * - السجل يقيس **الاكتمال والتوثيق** لا صحة القرار الهندسي: لا تصحيح آلي ولا درجة
 *   تقنية مدّعاة، والتحقق بمُقيِّم يبقى مخططاً (case-request-to-report).
 * - الحفظ في هذا المتصفح فقط (localStorage)، لا مزامنة ولا هوية ولا رقابة.
 * - تدريب تعليمي: ليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا يمنح ISO 9712 ولا
 *   ASNT SNT-TC-1A (نظامان منفصلان).
 * - لا حدود قبول رقمية في أي نص مؤلَّف هنا.
 */

import {
  CASE_CYCLE_STAGES,
  INTEGRATED_CASES,
  integratedCaseById,
  type CaseCycleStageId,
  type IntegratedCase,
} from './competencyFramework';

export const CASE_DECISION_LOG_ID = 'case-decision-log';
export const CASE_DECISION_KEY = 'insco_case_decision_log_v1';
export const CASE_DECISION_MAX_ENTRIES = 60;

/** أقل طول لسبب القرار — حد كتابة (UX) وليس حد قبول فني. */
export const CASE_DECISION_MIN_LENGTH = 40;

export interface CaseDecisionRecord {
  caseId: string;
  stageId: CaseCycleStageId;
  /** سبب القرار بصياغة المتعلم. */
  rationale: string;
  /** فهارس بنود التوثيق التي قرر إرفاقها (ضمن قائمة الحالة). */
  documentIndexes: number[];
  recordedAt: string;
}

export type CaseDecisionMap = Record<string, CaseDecisionRecord>;

export interface CaseDecisionProblem {
  field: 'case' | 'stage' | 'rationale' | 'documents';
  messageAr: string;
  messageEn: string;
}

export const CASE_DECISION_LIMITS = {
  ar: 'سجل القرارات تدريب تعليمي: يقيس اكتمال التوثيق وسبب القرار كما كتبته، ولا يصحح صحته الهندسية ولا يمنح درجة تقنية. محفوظ في هذا المتصفح فقط وغير موثق ولا مُزامن، وليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A — وهما نظامان منفصلان. القرار الفني الحقيقي يُقرأ من الكود وإصداره وسياق الخدمة ويتخذه مختص مؤهل.',
  en: 'The decision log is educational training: it measures documentation completeness and your stated rationale, and neither grades the engineering correctness nor awards a technical score. It is stored in this browser only, unsynced and unaudited, and is not proof of field experience nor a professional qualification, and grants neither ISO 9712 nor ASNT SNT-TC-1A — two separate systems. A real technical decision is read from the code, its edition and the service context and is made by a qualified specialist.',
};

export const CASE_STAGE_ORDER: CaseCycleStageId[] = ['request', 'documents', 'method-selection', 'execution', 'reporting'];

export function caseDecisionKey(caseId: string, stageId: CaseCycleStageId): string {
  return `${caseId}::${stageId}`;
}

function storage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

function stageExists(stageId: string): stageId is CaseCycleStageId {
  return CASE_STAGE_ORDER.includes(stageId as CaseCycleStageId);
}

function documentCountFor(item: IntegratedCase): number {
  return Math.max(item.documentationAr.length, item.documentationEn.length);
}

export function validateCaseDecisionInput(
  caseId: string,
  stageId: string,
  rationale: string,
  documentIndexes: number[]
): CaseDecisionProblem[] {
  const problems: CaseDecisionProblem[] = [];
  const item = integratedCaseById(caseId);
  if (!item) {
    problems.push({
      field: 'case',
      messageAr: 'حالة غير معروفة — لا يُسجَّل قرار خارج حالات الدفتر الست.',
      messageEn: 'Unknown case — a decision is only recorded inside the six case-book cases.',
    });
    return problems;
  }
  if (!item.stages.some((stage) => stage.stageId === stageId) || !stageExists(stageId)) {
    problems.push({
      field: 'stage',
      messageAr: 'مرحلة غير معروفة داخل دورة الحالة.',
      messageEn: 'Unknown stage inside the case cycle.',
    });
  }
  const trimmed = rationale.trim();
  if (trimmed.length < CASE_DECISION_MIN_LENGTH) {
    problems.push({
      field: 'rationale',
      messageAr: 'سبب القرار مطلوب بجملة واضحة: اكتب لماذا اخترت هذا القرار لا ماذا ستفعل فقط.',
      messageEn: 'A rationale is required: write why you chose the decision, not only what you will do.',
    });
  }
  if (!Array.isArray(documentIndexes) || documentIndexes.length === 0) {
    problems.push({
      field: 'documents',
      messageAr: 'اختر بند توثيق واحداً على الأقل مما توثقه هذه الحالة.',
      messageEn: 'Select at least one documentation item this case requires.',
    });
  } else {
    const limit = documentCountFor(item);
    const invalid = documentIndexes.some((index) => !Number.isInteger(index) || index < 0 || index >= limit);
    if (invalid) {
      problems.push({
        field: 'documents',
        messageAr: 'بند توثيق غير موجود في هذه الحالة.',
        messageEn: 'A documentation item that does not belong to this case.',
      });
    }
  }
  return problems;
}

export function readCaseDecisions(): CaseDecisionMap {
  const store = storage();
  if (!store) return {};
  try {
    const raw = store.getItem(CASE_DECISION_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: CaseDecisionMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      const record = value as Partial<CaseDecisionRecord> | null;
      if (!record || typeof record !== 'object') continue;
      if (typeof record.caseId !== 'string' || typeof record.stageId !== 'string') continue;
      if (typeof record.rationale !== 'string') continue;
      const item = integratedCaseById(record.caseId);
      if (!item) continue;
      if (!item.stages.some((stage) => stage.stageId === record.stageId) || !stageExists(record.stageId)) continue;
      const limit = documentCountFor(item);
      const indexes = Array.isArray(record.documentIndexes)
        ? record.documentIndexes.filter((index): index is number => Number.isInteger(index) && index >= 0 && index < limit)
        : [];
      const rationale = record.rationale.trim();
      if (!rationale) continue;
      const safeKey = caseDecisionKey(record.caseId, record.stageId as CaseCycleStageId);
      if (safeKey !== key) continue;
      out[safeKey] = {
        caseId: record.caseId,
        stageId: record.stageId as CaseCycleStageId,
        rationale,
        documentIndexes: [...new Set(indexes)].sort((a, b) => a - b),
        recordedAt: typeof record.recordedAt === 'string' ? record.recordedAt : '',
      };
    }
    return out;
  } catch {
    return {};
  }
}

function writeCaseDecisions(next: CaseDecisionMap): void {
  const store = storage();
  if (!store) return;
  try {
    const keys = Object.keys(next);
    const trimmed: CaseDecisionMap = {};
    if (keys.length > CASE_DECISION_MAX_ENTRIES) {
      keys
        .sort((a, b) => (next[a].recordedAt < next[b].recordedAt ? 1 : -1))
        .slice(0, CASE_DECISION_MAX_ENTRIES)
        .forEach((key) => {
          trimmed[key] = next[key];
        });
    } else {
      keys.forEach((key) => {
        trimmed[key] = next[key];
      });
    }
    store.setItem(CASE_DECISION_KEY, JSON.stringify(trimmed));
  } catch {
    // التخزين قد يكون معطلاً — الحالة تبقى لهذه الجلسة فقط.
  }
}

export type SaveCaseDecisionResult = { ok: true; record: CaseDecisionRecord } | { ok: false; problems: CaseDecisionProblem[] };

export function saveCaseDecision(
  caseId: string,
  stageId: string,
  rationale: string,
  documentIndexes: number[],
  now = new Date()
): SaveCaseDecisionResult {
  const problems = validateCaseDecisionInput(caseId, stageId, rationale, documentIndexes);
  if (problems.length > 0) return { ok: false, problems };
  const record: CaseDecisionRecord = {
    caseId,
    stageId: stageId as CaseCycleStageId,
    rationale: rationale.trim(),
    documentIndexes: [...new Set(documentIndexes)].sort((a, b) => a - b),
    recordedAt: now.toISOString(),
  };
  const next = { ...readCaseDecisions(), [caseDecisionKey(caseId, record.stageId)]: record };
  writeCaseDecisions(next);
  return { ok: true, record };
}

export function clearCaseDecision(caseId: string, stageId: CaseCycleStageId): CaseDecisionMap {
  const next = { ...readCaseDecisions() };
  delete next[caseDecisionKey(caseId, stageId)];
  writeCaseDecisions(next);
  return next;
}

export function clearAllCaseDecisions(): void {
  const store = storage();
  if (!store) return;
  try {
    store.removeItem(CASE_DECISION_KEY);
  } catch {
    // تجاهل
  }
}

export interface CaseDecisionSummary {
  totalStages: number;
  stagesRecorded: number;
  casesCompleted: number;
  perCase: { caseId: string; stagesRecorded: number; totalStages: number; complete: boolean }[];
}

export function summariseCaseDecisions(map: CaseDecisionMap = readCaseDecisions()): CaseDecisionSummary {
  const perCase = INTEGRATED_CASES.map((item) => {
    const stageCount = item.stages.length;
    const stagesRecorded = item.stages.filter((stage) => Boolean(map[caseDecisionKey(item.id, stage.stageId)])).length;
    return { caseId: item.id, stagesRecorded, totalStages: stageCount, complete: stageCount > 0 && stagesRecorded === stageCount };
  });
  return {
    totalStages: perCase.reduce((sum, entry) => sum + entry.totalStages, 0),
    stagesRecorded: perCase.reduce((sum, entry) => sum + entry.stagesRecorded, 0),
    casesCompleted: perCase.filter((entry) => entry.complete).length,
    perCase,
  };
}

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateCaseDecisionLog(): string[] {
  const problems: string[] = [];

  if (CASE_CYCLE_STAGES.length !== CASE_STAGE_ORDER.length) problems.push('case-decision-log: stage list differs from the declared five stages');
  CASE_STAGE_ORDER.forEach((stageId, index) => {
    if (CASE_CYCLE_STAGES[index]?.id !== stageId) problems.push(`case-decision-log: stage ${index} must be ${stageId}`);
  });

  for (const item of INTEGRATED_CASES) {
    if (item.stages.length !== CASE_STAGE_ORDER.length) problems.push(`case-decision-log: ${item.id} must expose five stages`);
    item.stages.forEach((stage, index) => {
      if (stage.stageId !== CASE_STAGE_ORDER[index]) problems.push(`case-decision-log: ${item.id} stage order is wrong at ${index}`);
      if (!stage.decisionAr.trim() || !stage.decisionEn.trim()) problems.push(`case-decision-log: ${item.id}/${stage.stageId} needs a bilingual decision prompt`);
    });
    if (item.documentationAr.length === 0 || item.documentationEn.length === 0) {
      problems.push(`case-decision-log: ${item.id} needs documentation items to attach decisions to`);
    }
  }

  if (!CASE_DECISION_LIMITS.ar.trim() || !CASE_DECISION_LIMITS.en.trim()) problems.push('case-decision-log: bilingual limits required');
  for (const [language, text] of Object.entries(CASE_DECISION_LIMITS)) {
    if (NUMERIC_LIMIT_PATTERN.test(text)) problems.push(`case-decision-log: numeric acceptance-like value in ${language} limits`);
  }
  if (!/ليس[ت]?\s+إثبات خبرة/.test(CASE_DECISION_LIMITS.ar)) problems.push('case-decision-log: Arabic limits must deny field-experience proof');
  if (!/not proof of field experience/i.test(CASE_DECISION_LIMITS.en)) problems.push('case-decision-log: English limits must deny field-experience proof');
  if (!/ISO 9712/.test(CASE_DECISION_LIMITS.ar) || !/SNT-TC-1A/.test(CASE_DECISION_LIMITS.ar)) problems.push('case-decision-log: limits must separate ISO 9712 from ASNT SNT-TC-1A');

  return problems;
}
