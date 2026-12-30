/**
 * تقرير الحالة — Case Report (المرحلة 4، الدفعة 6).
 *
 * يحوّل سجل قرارات الحالة (caseDecisionLog) إلى **تقرير حالة** قابل للقراءة والتصدير:
 * لكل مرحلة: نص نقطة القرار، سبب القرار كما كتبه المتعلم، بنود التوثيق المرفقة،
 * والزمن — مع ملخّص اكتمال وحدود صريحة.
 *
 * ما هذا التقرير وما ليس هو:
 * - مخرَج تعليمي من بيانات محلية يكتبها المتعلم، غير مُدقَّق وغير مُزامن وغير موقع.
 * - لا يصحح صحة القرار الهندسي، ولا يمنح درجة، ولا يصدر توصية قبول أو ملاءمة.
 * - ليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A
 *   (نظامان منفصلان)، ولا يُقدَّم لأي جهة اعتماد.
 * - لا حدود قبول رقمية في أي نص مؤلَّف هنا.
 */

import { CASE_CYCLE_STAGES, integratedCaseById, type CaseCycleStageId } from './competencyFramework';
import { caseDecisionKey, summariseCaseDecisions, type CaseDecisionMap } from './caseDecisionLog';
import { readCaseDecisions } from './caseDecisionLog';

export const CASE_REPORT_ID = 'case-report';
export const CASE_REPORT_SCHEMA = 1;

export const CASE_REPORT_LIMITS = {
  ar: 'هذا التقرير مخرَج تعليمي من سجل قرارات محلي كتبه المتعلم في هذا المتصفح: غير مُدقَّق وغير مُزامن وغير موقَّع، ولا يصحح صحة القرار الهندسي ولا يمنح درجة ولا يصدر توصية قبول أو ملاءمة. ليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً، ولا يمنح ISO 9712 ولا ASNT SNT-TC-1A — وهما نظامان منفصلان — ولا يُقدَّم لأي جهة اعتماد. القرار الفني الحقيقي يُقرأ من الكود وإصداره وسياق الخدمة ويتخذه مختص مؤهل.',
  en: 'This report is an educational output generated from a local decision log written by the learner in this browser: unaudited, unsynced and unsigned, and it neither grades the engineering correctness of a decision nor awards a score nor issues an acceptance or fitness recommendation. It is not proof of field experience nor a professional qualification, grants neither ISO 9712 nor ASNT SNT-TC-1A — two separate systems — and is not submitted to any accreditation body. A real technical decision is read from the code, its edition and the service context and is made by a qualified specialist.',
};

export interface CaseReportStage {
  stageId: CaseCycleStageId;
  stageTitleAr: string;
  stageTitleEn: string;
  promptAr: string;
  promptEn: string;
  recorded: boolean;
  rationale: string;
  documentationAr: string[];
  documentationEn: string[];
  recordedAt: string;
}

export interface CaseReport {
  schema: number;
  id: typeof CASE_REPORT_ID;
  caseId: string;
  disciplineId: string;
  methodCode: string;
  titleAr: string;
  titleEn: string;
  contextAr: string;
  contextEn: string;
  generatedAt: string;
  status: 'empty' | 'partial' | 'complete';
  recordedStages: number;
  totalStages: number;
  stages: CaseReportStage[];
  limitsAr: string;
  limitsEn: string;
}

function stageMeta(stageId: CaseCycleStageId) {
  return CASE_CYCLE_STAGES.find((stage) => stage.id === stageId);
}

export function buildCaseReport(
  caseId: string,
  decisions: CaseDecisionMap = readCaseDecisions(),
  now = new Date()
): CaseReport | null {
  const item = integratedCaseById(caseId);
  if (!item) return null;

  const stages: CaseReportStage[] = item.stages.map((stage) => {
    const record = decisions[caseDecisionKey(item.id, stage.stageId)];
    const meta = stageMeta(stage.stageId);
    const documentsAr = record ? record.documentIndexes.map((index) => item.documentationAr[index]).filter(Boolean) : [];
    const documentsEn = record ? record.documentIndexes.map((index) => item.documentationEn[index]).filter(Boolean) : [];
    return {
      stageId: stage.stageId,
      stageTitleAr: meta?.titleAr ?? stage.stageId,
      stageTitleEn: meta?.titleEn ?? stage.stageId,
      promptAr: stage.decisionAr,
      promptEn: stage.decisionEn,
      recorded: Boolean(record),
      rationale: record?.rationale ?? '',
      documentationAr: documentsAr,
      documentationEn: documentsEn,
      recordedAt: record?.recordedAt ?? '',
    };
  });

  const recordedStages = stages.filter((stage) => stage.recorded).length;
  const status: CaseReport['status'] = recordedStages === 0 ? 'empty' : recordedStages === stages.length ? 'complete' : 'partial';

  return {
    schema: CASE_REPORT_SCHEMA,
    id: CASE_REPORT_ID,
    caseId: item.id,
    disciplineId: item.disciplineId,
    methodCode: item.methodCode,
    titleAr: item.titleAr,
    titleEn: item.titleEn,
    contextAr: item.contextAr,
    contextEn: item.contextEn,
    generatedAt: now.toISOString(),
    status,
    recordedStages,
    totalStages: stages.length,
    stages,
    limitsAr: CASE_REPORT_LIMITS.ar,
    limitsEn: CASE_REPORT_LIMITS.en,
  };
}

/** تصدير نصي مقروء — يعرض ما كُتب فقط ولا يستنتج أي نتيجة فنية. */
export function renderCaseReportText(report: CaseReport, language: 'ar' | 'en'): string {
  const isAr = language === 'ar';
  const lines: string[] = [];
  const push = (line = '') => lines.push(line);

  push(isAr ? `تقرير حالة تعليمي — ${report.titleAr}` : `Educational case report — ${report.titleEn}`);
  push(isAr ? `معرّف الحالة: ${report.caseId} · الطريقة: ${report.methodCode}` : `Case id: ${report.caseId} · Method: ${report.methodCode}`);
  push(isAr ? `تاريخ التوليد: ${report.generatedAt}` : `Generated at: ${report.generatedAt}`);
  push(isAr ? `الاكتمال: ${report.recordedStages} من ${report.totalStages} مراحل` : `Completeness: ${report.recordedStages} of ${report.totalStages} stages`);
  push();
  push(isAr ? 'السياق:' : 'Context:');
  push(isAr ? report.contextAr : report.contextEn);
  push();

  report.stages.forEach((stage) => {
    push(`— ${isAr ? stage.stageTitleAr : stage.stageTitleEn} —`);
    push(isAr ? `نقطة القرار: ${stage.promptAr}` : `Decision point: ${stage.promptEn}`);
    if (stage.recorded) {
      push(isAr ? `سبب القرار: ${stage.rationale}` : `Rationale: ${stage.rationale}`);
      const docs = isAr ? stage.documentationAr : stage.documentationEn;
      push(isAr ? `بنود التوثيق المرفقة: ${docs.join(' · ')}` : `Attached documentation items: ${docs.join(' · ')}`);
      if (stage.recordedAt) push(isAr ? `وقت التسجيل: ${stage.recordedAt}` : `Recorded at: ${stage.recordedAt}`);
    } else {
      push(isAr ? 'لا قرار موثق لهذه المرحلة بعد.' : 'No documented decision for this stage yet.');
    }
    push();
  });

  push(isAr ? 'الحدود:' : 'Limits:');
  push(isAr ? report.limitsAr : report.limitsEn);
  return lines.join('\n');
}

/** تصدير JSON للقراءة الآلية والمراجعة — بلا هوية وبلا درجة. */
export function caseReportToJson(report: CaseReport): string {
  return JSON.stringify(
    {
      schema: report.schema,
      id: report.id,
      generatedAt: report.generatedAt,
      case: {
        caseId: report.caseId,
        disciplineId: report.disciplineId,
        methodCode: report.methodCode,
        titleAr: report.titleAr,
        titleEn: report.titleEn,
      },
      completeness: { recordedStages: report.recordedStages, totalStages: report.totalStages, status: report.status },
      stages: report.stages.map((stage) => ({
        stageId: stage.stageId,
        recorded: stage.recorded,
        rationale: stage.rationale,
        documentationAr: stage.documentationAr,
        documentationEn: stage.documentationEn,
        recordedAt: stage.recordedAt,
      })),
      limits: { ar: report.limitsAr, en: report.limitsEn },
    },
    null,
    2
  );
}

/** ملخّص لكل الحالات — مفيد لبطاقة المكتبة، ولا يُسمّى تقريراً معتمداً. */
export function caseReportSummary(decisions: CaseDecisionMap = readCaseDecisions()): {
  cases: { caseId: string; recordedStages: number; totalStages: number; status: CaseReport['status'] }[];
  casesComplete: number;
  stagesRecorded: number;
  totalStages: number;
} {
  const summary = summariseCaseDecisions(decisions);
  return {
    cases: summary.perCase.map((entry) => ({
      caseId: entry.caseId,
      recordedStages: entry.stagesRecorded,
      totalStages: entry.totalStages,
      status: entry.stagesRecorded === 0 ? 'empty' : entry.complete ? 'complete' : 'partial',
    })),
    casesComplete: summary.casesCompleted,
    stagesRecorded: summary.stagesRecorded,
    totalStages: summary.totalStages,
  };
}

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

export function validateCaseReport(): string[] {
  const problems: string[] = [];

  for (const [language, text] of Object.entries(CASE_REPORT_LIMITS)) {
    if (!text.trim()) problems.push(`case-report: empty ${language} limits`);
    if (NUMERIC_LIMIT_PATTERN.test(text)) problems.push(`case-report: numeric acceptance-like value in ${language} limits`);
  }
  if (!/ليس[ت]?\s+إثبات خبرة/.test(CASE_REPORT_LIMITS.ar)) problems.push('case-report: Arabic limits must deny field-experience proof');
  if (!/not proof of field experience/i.test(CASE_REPORT_LIMITS.en)) problems.push('case-report: English limits must deny field-experience proof');
  if (!/ISO 9712/.test(CASE_REPORT_LIMITS.ar) || !/SNT-TC-1A/.test(CASE_REPORT_LIMITS.ar)) problems.push('case-report: limits must separate ISO 9712 from ASNT SNT-TC-1A');
  if (!/غير مُدقَّق|غير مدقق/.test(CASE_REPORT_LIMITS.ar)) problems.push('case-report: Arabic limits must state it is unaudited');
  if (!/unaudited/i.test(CASE_REPORT_LIMITS.en)) problems.push('case-report: English limits must state it is unaudited');

  // Every case must build an honest empty report when nothing is recorded.
  for (const caseId of ['case-ut-thickness', 'case-pt-crack', 'case-mt-orientation', 'case-rt-density', 'case-weld-heat', 'case-api-life']) {
    const report = buildCaseReport(caseId, {});
    if (!report) {
      problems.push(`case-report: cannot build ${caseId}`);
      continue;
    }
    if (report.status !== 'empty') problems.push(`case-report: ${caseId} must report empty without decisions`);
    if (report.stages.length !== CASE_CYCLE_STAGES.length) problems.push(`case-report: ${caseId} must carry every stage`);
    if (report.stages.some((stage) => stage.recorded)) problems.push(`case-report: ${caseId} must not invent recorded stages`);
    const text = renderCaseReportText(report, 'en');
    if (!/No documented decision for this stage yet/.test(text)) problems.push(`case-report: ${caseId} text must state pending stages`);
    if (!/unaudited/i.test(text)) problems.push(`case-report: ${caseId} text must carry the limits`);
    const json = JSON.parse(caseReportToJson(report)) as { stages?: unknown[]; completeness?: { status?: string } };
    if (!Array.isArray(json.stages) || json.stages.length !== CASE_CYCLE_STAGES.length) problems.push(`case-report: ${caseId} json must carry every stage`);
    if (json.completeness?.status !== 'empty') problems.push(`case-report: ${caseId} json status must be empty`);
  }

  if (buildCaseReport('case-does-not-exist', {}) !== null) problems.push('case-report: unknown case must not build a report');

  return problems;
}
