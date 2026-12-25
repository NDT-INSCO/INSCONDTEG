import React from 'react';
import { BookOpen, CheckCircle2, ClipboardCheck, FlaskConical, Layers, Lock, Target } from 'lucide-react';
import type { Language } from '../../types';
import {
  COMPETENCY_LEVEL_LABELS,
  competencyObjectivesForDiscipline,
  type CompetencyObjective,
} from '../../data/competencyFramework';
import type { MethodPathLink, MethodPathLinkKind } from '../../data/methodCoverageMap';
import { reviewEntryFor } from '../../data/academicReviewRegister';
import { navigateToCompanionCourse, navigateToCompanionTextbook } from '../../utils/labLessonBridge';

const LINK_ICON: Record<MethodPathLinkKind, React.ElementType> = {
  book: BookOpen,
  'nde-ed': Layers,
  knowledge: Layers,
  simulator: FlaskConical,
  quiz: CheckCircle2,
  practical: ClipboardCheck,
};

const LEVEL_CLASS: Record<CompetencyObjective['level'], string> = {
  foundation: 'border-emerald-400/40 text-emerald-300',
  application: 'border-amber-400/40 text-amber-300',
  analysis: 'border-violet-400/40 text-violet-300',
};

interface CompetencyObjectivesCardProps {
  language: Language;
  disciplineId: string;
  onOpenHash: (hash: string) => void;
}

/**
 * مصفوفة أهداف الكفاءة للتخصص: الهدف ← الدرس ← المحاكي/المهمة ← الاختبار،
 * موسومة بمستويات (تمهيدي/تطبيق/تحليل) وبتغطية صادقة — تظهر في تبويب
 * «الاختبارات والتقييم» بصفحة التخصص حيث موضع التقييم.
 */
export const CompetencyObjectivesCard: React.FC<CompetencyObjectivesCardProps> = ({ language, disciplineId, onOpenHash }) => {
  const isAr = language === 'ar';
  const objectives = competencyObjectivesForDiscipline(disciplineId);
  if (objectives.length === 0) return null;
  const local = (value: { ar: string; en: string }) => (isAr ? value.ar : value.en);

  const openLink = (link: MethodPathLink) => {
    if (link.kind === 'book') navigateToCompanionTextbook(link.id, link.pageNumber ?? 1, () => onOpenHash('#academy/learn/encyclopedia'));
    else if (link.kind === 'nde-ed') navigateToCompanionCourse(link.id, () => onOpenHash('#academy/learn/courses'));
    else if (link.kind === 'knowledge') onOpenHash('#academy/learn/knowledge');
    else if (link.kind === 'simulator') onOpenHash('#academy/practice/workshops');
    else if (link.kind === 'practical') onOpenHash('#academy/test/practical');
    else if (link.kind === 'quiz') onOpenHash('#academy/test/quiz');
  };

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid={`competency-objectives-${disciplineId}`}
      aria-label={isAr ? 'أهداف الكفاءة' : 'Competency objectives'}
      className="rounded-xl border border-emerald-400/25 bg-[#0b0d1e] p-3.5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-emerald-300" aria-hidden="true" />
          <h4 className="text-xs font-black text-emerald-200">
            {isAr ? 'أهداف الكفاءة: الهدف ← الدرس ← المحاكي/المهمة ← الاختبار' : 'Competency objectives: objective → lesson → simulator/task → test'}
          </h4>
        </div>
        <span className="rounded-md border border-[#303961] px-2 py-0.5 text-[10px] text-slate-300">
          {objectives.length} {isAr ? 'هدفاً' : 'objectives'}
        </span>
      </div>

      <ul className="space-y-2">
        {objectives.map((objective) => (
          <li key={objective.id} data-testid={`competency-objective-${objective.id}`} className="rounded-lg border border-[#212752] bg-[#10132b] p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-white">{local({ ar: objective.statementAr, en: objective.statementEn })}</p>
              <span className="flex items-center gap-1.5">
                <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${LEVEL_CLASS[objective.level]}`}>
                  {local(COMPETENCY_LEVEL_LABELS[objective.level])}
                </span>
                <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${objective.coverage === 'complete' ? 'border-emerald-400/40 text-emerald-300' : 'border-slate-500/50 text-slate-300'}`}>
                  {objective.coverage === 'complete' ? (isAr ? 'مكتمل' : 'Complete') : (isAr ? 'جزئي' : 'Partial')}
                </span>
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {objective.links.map((link, index) => {
                const Icon = LINK_ICON[link.kind];
                const gated = link.gatedRegisterId
                  ?? (link.kind === 'book' && link.pageNumber !== undefined ? reviewEntryFor(link.id, link.pageNumber)?.id : undefined);
                return (
                  <button
                    key={`${objective.id}-${index}`}
                    type="button"
                    onClick={() => openLink(link)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-start text-[11px] font-semibold transition cursor-pointer ${link.canonical ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-100 hover:border-cyan-300' : 'border-[#303961] bg-[#0b0d1e] text-slate-300 hover:border-slate-400'}`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? link.labelAr : link.labelEn}</span>
                    {link.canonical && (
                      <span className="rounded bg-cyan-400/20 px-1.5 py-0.5 text-[9px] font-black text-cyan-200">{isAr ? 'مرجع رئيسي' : 'canonical'}</span>
                    )}
                    {gated && (
                      <span data-testid="competency-gated-link" className="inline-flex items-center gap-0.5 rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-black text-red-200">
                        <Lock className="w-3 h-3" aria-hidden="true" />{isAr ? 'محجوز للمراجعة الفنية' : 'review-blocked'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {objective.coverage === 'partial' && (objective.noteAr || objective.noteEn) && (
              <p className="text-[10px] leading-5 text-amber-200/80">{isAr ? objective.noteAr : objective.noteEn}</p>
            )}
          </li>
        ))}
      </ul>

      <p className="text-[10px] leading-5 text-slate-500">
        {isAr
          ? 'تدريب وتقييم تعليمي — ليس إثبات خبرة ميدانية ولا تأهيلاً مهنياً؛ امتحانات المستوى المستقلة لكل تخصص ما زالت مخططة.'
          : 'Educational training and assessment — not proof of field experience nor a professional qualification; standalone level exams per specialty remain planned.'}
      </p>
    </section>
  );
};
