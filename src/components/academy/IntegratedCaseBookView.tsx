import React, { useMemo, useState } from 'react';
import { BookOpenCheck, CheckCircle2, ClipboardList, Download, FileText, GitBranch, Save, ShieldAlert, Trash2, TriangleAlert } from 'lucide-react';
import type { Language } from '../../types';
import {
  CASE_BOOK_LIMITS,
  CASE_CYCLE_STAGES,
  INTEGRATED_CASES,
  integratedCaseById,
  type CaseCycleStageId,
  type IntegratedCase,
} from '../../data/competencyFramework';
import { ACADEMY_CASES } from '../../data/academyCases';
import { COMPETENCY_LEVEL_LABELS } from '../../data/competencyFramework';
import {
  CASE_REPORT_LIMITS,
  buildCaseReport,
  caseReportToJson,
  renderCaseReportText,
  type CaseReport,
} from '../../data/caseReport';
import {
  CASE_DECISION_LIMITS,
  CASE_DECISION_MIN_LENGTH,
  caseDecisionKey,
  clearCaseDecision,
  readCaseDecisions,
  saveCaseDecision,
  summariseCaseDecisions,
  type CaseDecisionMap,
} from '../../data/caseDecisionLog';

const REVIEWED_KEY = 'insco_case_book_reviewed_v1';

function readReviewed(): string[] {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(REVIEWED_KEY) : null;
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

interface IntegratedCaseBookViewProps {
  language: Language;
}

interface DecisionDraft {
  open: boolean;
  rationale: string;
  documents: number[];
  errorAr: string;
  errorEn: string;
}

/**
 * دفتر الحالات المتكامل — يرقّي «دفتر الحالات» القديم (كان عدّاداً فارغاً)
 * إلى حالات تمر بالدورة الكاملة من طلب الفحص إلى التقرير فوق موارد قائمة،
 * مع نقاط قرار موثقة تُسجَّل في سجل قرارات محلي (المرحلة 4، الدفعة 4).
 *
 * السجل يقيس اكتمال التوثيق وسبب القرار، ولا يصحح صحته الهندسية ولا يمنح درجة.
 */
export const IntegratedCaseBookView: React.FC<IntegratedCaseBookViewProps> = ({ language }) => {
  const isAr = language === 'ar';
  const local = (value: { ar: string; en: string }) => (isAr ? value.ar : value.en);
  const [reviewed, setReviewed] = useState<string[]>(() => readReviewed());
  const [decisions, setDecisions] = useState<CaseDecisionMap>(() => readCaseDecisions());
  const [drafts, setDrafts] = useState<Record<string, DecisionDraft>>({});
  const [reports, setReports] = useState<Record<string, CaseReport>>({});
  const [reportStatus, setReportStatus] = useState('');

  const summary = useMemo(() => summariseCaseDecisions(decisions), [decisions]);

  const toggleReviewed = (caseId: string) => {
    setReviewed((current) => {
      const next = current.includes(caseId) ? current.filter((item) => item !== caseId) : [...current, caseId];
      try {
        localStorage.setItem(REVIEWED_KEY, JSON.stringify(next));
      } catch {
        /* التقدم يبقى لهذه الجلسة فقط عند تعذر التخزين */
      }
      return next;
    });
  };

  const draftFor = (key: string): DecisionDraft => drafts[key] ?? { open: false, rationale: '', documents: [], errorAr: '', errorEn: '' };
  const patchDraft = (key: string, patch: Partial<DecisionDraft>) => {
    setDrafts((current) => ({ ...current, [key]: { ...draftFor(key), ...patch } }));
  };

  const startDraft = (caseId: string, stageId: CaseCycleStageId) => {
    const key = caseDecisionKey(caseId, stageId);
    const existing = decisions[key];
    patchDraft(key, {
      open: true,
      rationale: existing?.rationale ?? '',
      documents: existing?.documentIndexes ?? [],
      errorAr: '',
      errorEn: '',
    });
  };

  const toggleDocument = (caseId: string, stageId: CaseCycleStageId, index: number) => {
    const key = caseDecisionKey(caseId, stageId);
    const draft = draftFor(key);
    const documents = draft.documents.includes(index)
      ? draft.documents.filter((item) => item !== index)
      : [...draft.documents, index];
    patchDraft(key, { documents });
  };

  const saveDraft = (caseId: string, stageId: CaseCycleStageId) => {
    const key = caseDecisionKey(caseId, stageId);
    const draft = draftFor(key);
    const result = saveCaseDecision(caseId, stageId, draft.rationale, draft.documents);
    if (!result.ok) {
      const first = result.problems[0];
      patchDraft(key, { errorAr: first?.messageAr ?? '', errorEn: first?.messageEn ?? '' });
      return;
    }
    setDecisions(readCaseDecisions());
    setDrafts((current) => ({ ...current, [key]: { open: false, rationale: '', documents: [], errorAr: '', errorEn: '' } }));
  };

  const removeDecision = (caseId: string, stageId: CaseCycleStageId) => {
    const next = clearCaseDecision(caseId, stageId);
    setDecisions(next);
    setDrafts((current) => ({
      ...current,
      [caseDecisionKey(caseId, stageId)]: { open: false, rationale: '', documents: [], errorAr: '', errorEn: '' },
    }));
  };

  const buildReport = (caseId: string) => {
    const report = buildCaseReport(caseId, decisions);
    if (!report) return;
    setReports((current) => ({ ...current, [caseId]: report }));
    setReportStatus(
      isAr
        ? `أُنشئ تقرير الحالة — ${report.recordedStages}/${report.totalStages} مرحلة موثقة (تعليمي غير مدقق).`
        : `Case report generated — ${report.recordedStages}/${report.totalStages} documented stages (educational, unaudited).`
    );
  };

  const downloadReport = (report: CaseReport, format: 'text' | 'json') => {
    try {
      const payload = format === 'text' ? renderCaseReportText(report, language) : caseReportToJson(report);
      const blob = new Blob([payload], { type: format === 'text' ? 'text/plain;charset=utf-8' : 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `insco-case-report-${report.caseId}-${report.generatedAt.slice(0, 10)}.${format === 'text' ? 'txt' : 'json'}`;
      anchor.click();
      URL.revokeObjectURL(url);
      setReportStatus(isAr ? 'تم تصدير التقرير. الملف يحمل نص الحدود أنه تعليمي غير مدقق.' : 'Report exported. The file carries the unaudited, educational limits.');
    } catch {
      setReportStatus(isAr ? 'تعذر التصدير.' : 'Export failed.');
    }
  };

  const reviewedCount = reviewed.filter((id) => integratedCaseById(id)).length;
  const progressFor = (item: IntegratedCase) => summary.perCase.find((entry) => entry.caseId === item.id);

  const stageTitle = (stageId: CaseCycleStageId) => {
    const stageMeta = CASE_CYCLE_STAGES.find((candidate) => candidate.id === stageId);
    return stageMeta ? local({ ar: stageMeta.titleAr, en: stageMeta.titleEn }) : stageId;
  };

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} data-testid="integrated-case-book" className="rounded-2xl border border-[#29315b] bg-[#10132b] p-5 space-y-5">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold tracking-wider">
          <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
          {isAr ? 'المرحلة 4 · دفتر الحالات المتكامل' : 'Phase 4 · integrated case book'}
        </div>
        <h4 className="text-white font-bold text-xl">{isAr ? 'دفتر الحالات: من طلب الفحص إلى التقرير' : 'Case workbook: from inspection request to report'}</h4>
        <p className="text-slate-300 text-sm leading-relaxed">
          {isAr
            ? 'ست حالات مبنية على موارد الموقع القائمة، تمر بكل مراحل دورة الفحص مع نقاط قرار وسيطة توثقها بنفسك.'
            : 'Six cases built from existing site resources, walking every stage of the inspection cycle with intermediate decision points you document yourself.'}
        </p>
        <p className="text-slate-200 text-sm" data-testid="case-book-reviewed-count">
          {isAr ? 'الحالات المراجعة: ' : 'Cases reviewed: '}{reviewedCount}/{INTEGRATED_CASES.length}
        </p>
        <p className="text-slate-200 text-sm" data-testid="case-book-decisions-count">
          {isAr ? 'القرارات الموثقة: ' : 'Documented decisions: '}{summary.stagesRecorded}/{summary.totalStages}
          <span className="text-slate-400">
            {' · '}
            {isAr ? `حالات مكتملة القرارات: ${summary.casesCompleted}/${INTEGRATED_CASES.length}` : `cases with all decisions: ${summary.casesCompleted}/${INTEGRATED_CASES.length}`}
          </span>
        </p>
      </header>

      {reportStatus && (
        <p data-testid="case-report-status" className="text-[11px] text-emerald-300">
          {reportStatus}
        </p>
      )}

      <div className="flex gap-2 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-xs text-amber-100 leading-relaxed" data-testid="case-book-limits">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
        <p>{local(CASE_BOOK_LIMITS)}</p>
      </div>

      <div className="flex gap-2 rounded-xl border border-sky-500/25 bg-sky-500/5 p-3 text-xs text-sky-100 leading-relaxed" data-testid="case-decision-limits">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-sky-300" aria-hidden="true" />
        <p>{local(CASE_DECISION_LIMITS)}</p>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-[11px] font-black text-cyan-300">
          <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
          {isAr ? 'دورة الفحص المتكاملة — خمس مراحل' : 'The integrated inspection cycle — five stages'}
        </p>
        <ol className="grid gap-2 md:grid-cols-5" data-testid="case-cycle-stages">
          {CASE_CYCLE_STAGES.map((stage) => (
            <li key={stage.id} className="rounded-lg border border-[#212752] bg-[#0b0d1e] p-2.5">
              <p className="text-[11px] font-bold text-white">{local({ ar: stage.titleAr, en: stage.titleEn })}</p>
              <p className="mt-1 text-[10px] leading-5 text-slate-400">{local({ ar: stage.purposeAr, en: stage.purposeEn })}</p>
              <p className="mt-1 text-[10px] text-cyan-300/90">{isAr ? 'المرجع: ' : 'Reference: '}{isAr ? stage.canonical.labelAr : stage.canonical.labelEn}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="space-y-4">
        {INTEGRATED_CASES.map((item) => {
          const isReviewed = reviewed.includes(item.id);
          const progress = progressFor(item);
          const documents = isAr ? item.documentationAr : item.documentationEn;
          return (
            <article key={item.id} data-testid={`integrated-case-${item.id}`} className={`rounded-xl border p-4 space-y-3 ${isReviewed ? 'border-emerald-400/30 bg-emerald-400/5' : 'border-[#212752] bg-[#0b0d1e]'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="text-sm font-black text-white">{isAr ? item.titleAr : item.titleEn}</h5>
                <div className="flex flex-wrap items-center gap-2">
                  <span data-testid={`case-decision-progress-${item.id}`} className="rounded-lg border border-[#303961] px-2.5 py-1.5 text-[11px] font-bold text-slate-300 tabular-nums">
                    {isAr ? 'قرارات هذه الحالة: ' : 'Decisions in this case: '}
                    {progress?.stagesRecorded ?? 0}/{progress?.totalStages ?? item.stages.length}
                  </span>
                  <button
                    type="button"
                    data-testid={`case-review-toggle-${item.id}`}
                    onClick={() => toggleReviewed(item.id)}
                    aria-pressed={isReviewed}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer ${isReviewed ? 'border-emerald-400/50 bg-emerald-400/10 text-emerald-200' : 'border-[#303961] bg-[#10132b] text-slate-300 hover:border-amber-400/50'}`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    {isReviewed ? (isAr ? 'تمت مراجعتها' : 'Reviewed') : (isAr ? 'علّم كمراجَعة' : 'Mark reviewed')}
                  </button>
                </div>
              </div>
              <p className="text-xs leading-6 text-slate-300">{isAr ? item.contextAr : item.contextEn}</p>

              <ol className="space-y-1.5">
                {item.stages.map((stage) => {
                  const key = caseDecisionKey(item.id, stage.stageId);
                  const record = decisions[key];
                  const draft = draftFor(key);
                  return (
                    <li key={stage.stageId} className="rounded-lg border border-[#161b3d] bg-[#10132b] p-2.5" data-testid={`case-stage-${item.id}-${stage.stageId}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[10px] font-black text-cyan-300">{stageTitle(stage.stageId)}</p>
                        <span
                          data-testid={`case-decision-state-${item.id}-${stage.stageId}`}
                          className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${record ? 'bg-emerald-400/10 text-emerald-300' : 'bg-[#181d45] text-slate-400'}`}
                        >
                          {record ? (isAr ? 'قرار موثق' : 'Decision recorded') : (isAr ? 'بانتظار قرار' : 'Decision pending')}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-5 text-slate-300">{local({ ar: stage.guidanceAr, en: stage.guidanceEn })}</p>
                      <p className="mt-1 flex items-start gap-1 text-[11px] leading-5 text-amber-200/90" data-testid={`case-decision-prompt-${item.id}-${stage.stageId}`}>
                        <TriangleAlert className="w-3 h-3 shrink-0 mt-1 text-amber-300" aria-hidden="true" />
                        <span>{local({ ar: stage.decisionAr, en: stage.decisionEn })}</span>
                      </p>

                      {record ? (
                        <div data-testid={`case-decision-record-${item.id}-${stage.stageId}`} className="mt-2 rounded-lg border border-emerald-400/25 bg-emerald-400/5 p-2 space-y-1.5">
                          <p className="text-[11px] leading-5 text-emerald-100">{record.rationale}</p>
                          <p className="text-[10px] text-emerald-200/80">
                            {isAr ? 'بنود التوثيق المرفقة: ' : 'Attached documentation items: '}
                            {record.documentIndexes.map((index) => documents[index]).filter(Boolean).join(' · ')}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              data-testid={`case-decision-edit-${item.id}-${stage.stageId}`}
                              onClick={() => startDraft(item.id, stage.stageId)}
                              className="rounded border border-[#303961] px-2 py-1 text-[10px] font-bold text-slate-200 hover:border-slate-400 cursor-pointer"
                            >
                              {isAr ? 'تعديل القرار' : 'Edit decision'}
                            </button>
                            <button
                              type="button"
                              data-testid={`case-decision-clear-${item.id}-${stage.stageId}`}
                              onClick={() => removeDecision(item.id, stage.stageId)}
                              className="inline-flex items-center gap-1 rounded border border-rose-400/30 px-2 py-1 text-[10px] font-bold text-rose-200 hover:border-rose-300 cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" aria-hidden="true" />
                              {isAr ? 'مسح' : 'Remove'}
                            </button>
                          </div>
                        </div>
                      ) : draft.open ? (
                        <div className="mt-2 space-y-2 rounded-lg border border-[#242c54] bg-[#0b0d1e] p-2">
                          <label className="block text-[10px] text-slate-300">
                            <span className="mb-1 block">{isAr ? 'سبب القرار (لماذا؟)' : 'Rationale (why?)'}</span>
                            <textarea
                              data-testid={`case-decision-input-${item.id}-${stage.stageId}`}
                              value={draft.rationale}
                              onChange={(event) => patchDraft(key, { rationale: event.target.value })}
                              rows={2}
                              className="w-full rounded border border-[#29315b] bg-[#10132b] px-2 py-1.5 text-[11px] text-white"
                            />
                          </label>
                          <fieldset className="space-y-1">
                            <legend className="text-[10px] text-slate-300">{isAr ? 'بنود التوثيق التي ترفقها' : 'Documentation items you attach'}</legend>
                            {documents.map((line, index) => (
                              <label key={`${key}-doc-${index}`} className="flex items-start gap-1.5 text-[10px] leading-5 text-slate-400">
                                <input
                                  type="checkbox"
                                  data-testid={`case-decision-doc-${item.id}-${stage.stageId}-${index}`}
                                  checked={draft.documents.includes(index)}
                                  onChange={() => toggleDocument(item.id, stage.stageId, index)}
                                  className="mt-1"
                                />
                                <span>{line}</span>
                              </label>
                            ))}
                          </fieldset>
                          {(draft.errorAr || draft.errorEn) && (
                            <p data-testid={`case-decision-error-${item.id}-${stage.stageId}`} className="text-[10px] text-rose-300">
                              {isAr ? draft.errorAr : draft.errorEn}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              data-testid={`case-decision-save-${item.id}-${stage.stageId}`}
                              onClick={() => saveDraft(item.id, stage.stageId)}
                              className="inline-flex items-center gap-1 rounded bg-teal-400 px-2.5 py-1 text-[10px] font-black text-slate-950 cursor-pointer"
                            >
                              <Save className="w-3 h-3" aria-hidden="true" />
                              {isAr ? 'حفظ القرار' : 'Save decision'}
                            </button>
                            <button
                              type="button"
                              onClick={() => patchDraft(key, { open: false, errorAr: '', errorEn: '' })}
                              className="rounded border border-[#303961] px-2.5 py-1 text-[10px] font-bold text-slate-300 cursor-pointer"
                            >
                              {isAr ? 'إلغاء' : 'Cancel'}
                            </button>
                          </div>
                          <p className="text-[10px] text-slate-500">
                            {isAr
                              ? `الحد الأدنى لسبب القرار ${CASE_DECISION_MIN_LENGTH} حرفاً — اكتب السبب لا الخطوة.`
                              : `Minimum rationale length is ${CASE_DECISION_MIN_LENGTH} characters — write the reason, not the step.`}
                          </p>
                        </div>
                      ) : (
                        <button
                          type="button"
                          data-testid={`case-decision-start-${item.id}-${stage.stageId}`}
                          onClick={() => startDraft(item.id, stage.stageId)}
                          className="mt-2 inline-flex items-center gap-1 rounded border border-[#303961] px-2.5 py-1 text-[10px] font-bold text-slate-200 hover:border-teal-400/60 cursor-pointer"
                        >
                          <ClipboardList className="w-3 h-3" aria-hidden="true" />
                          {isAr ? 'سجّل قرارك لهذه المرحلة' : 'Record your decision for this stage'}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ol>

              <div className="grid gap-2 md:grid-cols-2">
                <div className="rounded-lg border border-[#212752] bg-[#10132b] p-2.5">
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-black text-slate-300">
                    <ClipboardList className="w-3 h-3" aria-hidden="true" />{isAr ? 'ما توثقه في كل حالة' : 'What you document'}
                  </p>
                  <ul className="space-y-0.5 text-[11px] leading-5 text-slate-400">
                    {documents.map((line) => (
                      <li key={line} className="flex gap-1.5"><span aria-hidden="true">◆</span><span>{line}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-[#212752] bg-[#10132b] p-2.5">
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-black text-slate-300">
                    <FileText className="w-3 h-3" aria-hidden="true" />{isAr ? 'الموارد القائمة التي تسندها' : 'Existing resources supporting it'}
                  </p>
                  <ul className="space-y-0.5 text-[11px] leading-5 text-slate-400">
                    {item.resources.map((link, index) => (
                      <li key={`${item.id}-res-${index}`}>
                        {isAr ? link.labelAr : link.labelEn}
                        {link.canonical ? (isAr ? ' — (مرجع رئيسي)' : ' — (canonical)') : ''}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div data-testid={`case-report-tools-${item.id}`} className="rounded-lg border border-emerald-400/20 bg-[#0b0d1e] p-2.5 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    data-testid={`case-report-build-${item.id}`}
                    onClick={() => buildReport(item.id)}
                    className="inline-flex items-center gap-1 rounded bg-emerald-400 px-2.5 py-1 text-[10px] font-black text-slate-950 cursor-pointer"
                  >
                    <FileText className="w-3 h-3" aria-hidden="true" />
                    {isAr ? 'أنشئ تقرير الحالة' : 'Generate case report'}
                  </button>
                  {reports[item.id] && (
                    <>
                      <button
                        type="button"
                        data-testid={`case-report-download-text-${item.id}`}
                        onClick={() => downloadReport(reports[item.id], 'text')}
                        className="inline-flex items-center gap-1 rounded border border-[#303961] px-2 py-1 text-[10px] font-bold text-slate-200 cursor-pointer"
                      >
                        <Download className="w-3 h-3" aria-hidden="true" />
                        {isAr ? 'تنزيل نصي' : 'Download text'}
                      </button>
                      <button
                        type="button"
                        data-testid={`case-report-download-json-${item.id}`}
                        onClick={() => downloadReport(reports[item.id], 'json')}
                        className="inline-flex items-center gap-1 rounded border border-[#303961] px-2 py-1 text-[10px] font-bold text-slate-200 cursor-pointer"
                      >
                        <Download className="w-3 h-3" aria-hidden="true" />
                        {isAr ? 'تنزيل JSON' : 'Download JSON'}
                      </button>
                    </>
                  )}
                </div>
                {reports[item.id] && (
                  <pre data-testid={`case-report-preview-${item.id}`} className="max-h-56 overflow-auto whitespace-pre-wrap rounded border border-[#212752] bg-[#10132b] p-2 text-[10px] leading-5 text-slate-300">
                    {renderCaseReportText(reports[item.id], language)}
                  </pre>
                )}
                <p className="text-[10px] leading-5 text-slate-500">{local(CASE_REPORT_LIMITS)}</p>
              </div>

              <p className="text-[10px] leading-5 text-amber-200/80">{local({ ar: item.limitsAr, en: item.limitsEn })}</p>
              <p className="text-[10px] leading-5 text-slate-500">{isAr ? 'ما يبقى مخططاً: ' : 'What remains planned: '}{local({ ar: item.plannedAr, en: item.plannedEn })}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export { ACADEMY_CASES, COMPETENCY_LEVEL_LABELS };
