import React, { useState } from 'react';
import { BookOpenCheck, CheckCircle2, ClipboardList, FileText, GitBranch, ShieldAlert, TriangleAlert } from 'lucide-react';
import type { Language } from '../../types';
import {
  CASE_BOOK_LIMITS,
  CASE_CYCLE_STAGES,
  INTEGRATED_CASES,
  integratedCaseById,
} from '../../data/competencyFramework';
import { ACADEMY_CASES } from '../../data/academyCases';
import { COMPETENCY_LEVEL_LABELS } from '../../data/competencyFramework';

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

/**
 * دفتر الحالات المتكامل — يرقّي «دفتر الحالات» القديم (كان عدّاداً فارغاً)
 * إلى حالات تمر بالدورة الكاملة من طلب الفحص إلى التقرير فوق موارد قائمة،
 * مع نقاط قرار موثقة وإفصاح صريح أنها تدريب تعليمي لا إثبات خبرة.
 */
export const IntegratedCaseBookView: React.FC<IntegratedCaseBookViewProps> = ({ language }) => {
  const isAr = language === 'ar';
  const local = (value: { ar: string; en: string }) => (isAr ? value.ar : value.en);
  const [reviewed, setReviewed] = useState<string[]>(() => readReviewed());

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

  const reviewedCount = reviewed.filter((id) => integratedCaseById(id)).length;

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
      </header>

      <div className="flex gap-2 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-xs text-amber-100 leading-relaxed" data-testid="case-book-limits">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
        <p>{local(CASE_BOOK_LIMITS)}</p>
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
          return (
            <article key={item.id} data-testid={`integrated-case-${item.id}`} className={`rounded-xl border p-4 space-y-3 ${isReviewed ? 'border-emerald-400/30 bg-emerald-400/5' : 'border-[#212752] bg-[#0b0d1e]'}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="text-sm font-black text-white">{isAr ? item.titleAr : item.titleEn}</h5>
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
              <p className="text-xs leading-6 text-slate-300">{isAr ? item.contextAr : item.contextEn}</p>

              <ol className="space-y-1.5">
                {item.stages.map((stage) => (
                  <li key={stage.stageId} className="rounded-lg border border-[#161b3d] bg-[#10132b] p-2.5">
                    <p className="text-[10px] font-black text-cyan-300">
                      {(() => {
                        const stageMeta = CASE_CYCLE_STAGES.find((candidate) => candidate.id === stage.stageId);
                        return stageMeta ? local({ ar: stageMeta.titleAr, en: stageMeta.titleEn }) : stage.stageId;
                      })()}
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-slate-300">{local({ ar: stage.guidanceAr, en: stage.guidanceEn })}</p>
                    <p className="mt-1 flex items-start gap-1 text-[11px] leading-5 text-amber-200/90">
                      <TriangleAlert className="w-3 h-3 shrink-0 mt-1 text-amber-300" aria-hidden="true" />
                      <span>{local({ ar: stage.decisionAr, en: stage.decisionEn })}</span>
                    </p>
                  </li>
                ))}
              </ol>

              <div className="grid gap-2 md:grid-cols-2">
                <div className="rounded-lg border border-[#212752] bg-[#10132b] p-2.5">
                  <p className="mb-1 flex items-center gap-1 text-[10px] font-black text-slate-300">
                    <ClipboardList className="w-3 h-3" aria-hidden="true" />{isAr ? 'ما توثقه في كل حالة' : 'What you document'}
                  </p>
                  <ul className="space-y-0.5 text-[11px] leading-5 text-slate-400">
                    {(isAr ? item.documentationAr : item.documentationEn).map((line) => (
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
