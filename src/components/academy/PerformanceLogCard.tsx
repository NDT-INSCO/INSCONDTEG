import React, { useCallback, useEffect, useState } from 'react';
import { Activity, AlertTriangle, BookOpen, CheckCircle2, ClipboardCheck, FlaskConical, Layers, RotateCcw, Target } from 'lucide-react';
import type { Language } from '../../types';
import {
  ERROR_KINDS,
  ERROR_KIND_LABELS,
  THINKING_KINDS,
  THINKING_LABELS,
  questionTaxonomyReport,
  type ErrorKind,
} from '../../data/questionTaxonomy';
import { PERFORMANCE_LOG_LIMITS, type RemediationPath } from '../../data/performanceRemediation';
import type { MethodPathLink, MethodPathLinkKind } from '../../data/methodCoverageMap';
import { clearMistakeLog, summariseMistakeLog, type MistakeSummary } from '../../utils/quizMistakeLog';
import { navigateToCompanionCourse, navigateToCompanionTextbook } from '../../utils/labLessonBridge';

const LINK_ICON: Record<MethodPathLinkKind, React.ElementType> = {
  book: BookOpen,
  'nde-ed': Layers,
  knowledge: Layers,
  simulator: FlaskConical,
  practical: ClipboardCheck,
  quiz: CheckCircle2,
};

interface PerformanceLogCardProps {
  language: Language;
  onOpenHash?: (hash: string) => void;
}

/**
 * سجل الأداء ومعالجة الفجوات — يقرأ سجل أخطاء الاختبارات المحلي ويصنّف الخطأ
 * (مفهوم/حساب/كود/إجراء) ثم يقترح مسار معالجة من موارد قائمة.
 * يظهر داخل «خريطة الاستكمال» القائمة — لا صفحة ولا مسار جديد.
 */
export const PerformanceLogCard: React.FC<PerformanceLogCardProps> = ({ language, onOpenHash }) => {
  const isAr = language === 'ar';
  const [summary, setSummary] = useState<MistakeSummary>(() => summariseMistakeLog());
  const [taxonomy] = useState(() => questionTaxonomyReport());

  const refresh = useCallback(() => setSummary(summariseMistakeLog()), []);

  useEffect(() => {
    refresh();
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    window.addEventListener('insco_quiz_completed', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('insco_quiz_completed', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [refresh]);

  const open = (hash: string) => {
    if (onOpenHash) onOpenHash(hash);
  };

  const openLink = (link: MethodPathLink) => {
    if (link.kind === 'book') navigateToCompanionTextbook(link.id, link.pageNumber ?? 1, () => open('#academy/learn/encyclopedia'));
    else if (link.kind === 'nde-ed') navigateToCompanionCourse(link.id, () => open('#academy/learn/courses'));
    else if (link.kind === 'knowledge') open('#academy/learn/knowledge');
    else if (link.kind === 'simulator') open('#academy/practice/workshops');
    else if (link.kind === 'practical') open('#academy/test/practical');
    else if (link.kind === 'quiz') open('#academy/test/quiz');
  };

  const remediation: RemediationPath | null = summary.remediation;
  const statFor = (kind: ErrorKind) => summary.byErrorKind[kind];
  const accuracy = (kind: ErrorKind) => {
    const stat = statFor(kind);
    if (stat.attempts === 0) return 0;
    return Math.round(((stat.attempts - stat.wrong) / stat.attempts) * 100);
  };

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid="performance-log"
      aria-label={isAr ? 'سجل الأداء ومعالجة الفجوات' : 'Performance log and remediation'}
      className="rounded-2xl border border-amber-400/25 bg-[#10132b] p-5 space-y-4"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-amber-300 text-xs font-semibold">
            <Activity className="w-4 h-4" />
            <span>{isAr ? 'سجل الأداء ومعالجة الفجوات' : 'Performance log & remediation'}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            {isAr ? 'أين يخطئ المتعلم ولماذا — لا الدرجة فقط' : 'Where the learner errs and why — not just the score'}
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
            {isAr
              ? 'كل محاولة اختبار تُصنّف أخطاءها إلى مفهوم/حساب/كود/إجراء، ثم تُفتح المعالجة من موارد قائمة بمرجع واحد لكل نوع.'
              : 'Every quiz attempt classifies its mistakes as concept/calculation/code/procedure, then opens remediation from existing resources with one canonical reference per kind.'}
          </p>
        </div>
        {summary.attempts > 0 && (
          <button
            type="button"
            onClick={() => {
              clearMistakeLog();
              refresh();
            }}
            data-testid="performance-log-reset"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#343d65] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-slate-400 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isAr ? 'مسح السجل المحلي' : 'Clear local log'}</span>
          </button>
        )}
      </header>

      <div data-testid="question-taxonomy-summary" className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-3.5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
          <span className="font-semibold text-slate-200">
            {isAr ? 'بنك الأسئلة القائم — توزيع أنواع التفكير' : 'Existing question bank — thinking-type distribution'}
          </span>
          <span className="tabular-nums">
            {isAr
              ? `${taxonomy.questions} سؤالاً في ${taxonomy.banks.length} بنوك`
              : `${taxonomy.questions} questions across ${taxonomy.banks.length} banks`}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {THINKING_KINDS.map((kind) => (
            <span
              key={kind}
              data-testid={`taxonomy-thinking-${kind}`}
              className="rounded-lg border border-[#303961] px-2 py-1 text-[11px] text-slate-200 tabular-nums"
            >
              {isAr ? THINKING_LABELS[kind].ar : THINKING_LABELS[kind].en} · {taxonomy.byThinking[kind]}
            </span>
          ))}
        </div>
        <p data-testid="question-taxonomy-citations" className="text-[11px] text-slate-400 leading-relaxed">
          {isAr
            ? `مرجع الكود مذكور في ${taxonomy.codeCited} سؤالاً، ومذكور مع الإصدار في ${taxonomy.codeAndEditionCited} فقط؛ والوسم الصريح لنوع التفكير في ${taxonomy.explicitTags} سؤالاً والباقي تصنيف آلي معلن.`
            : `A code reference appears in ${taxonomy.codeCited} questions and code plus edition in only ${taxonomy.codeAndEditionCited}; explicit thinking tags cover ${taxonomy.explicitTags} questions while the rest are declared heuristic classification.`}
        </p>
      </div>

      {summary.attempts === 0 ? (
        <div data-testid="performance-log-empty" className="rounded-xl border border-dashed border-[#343d65] p-4 text-xs text-slate-300 leading-relaxed">
          {isAr
            ? 'لا توجد محاولات مسجّلة بعد. ابدأ أي اختبار درس من «اختبر نفسك»؛ ستُسجَّل نتيجة كل سؤال هنا تلقائياً ويُصنَّف نوع الخطأ.'
            : 'No recorded attempts yet. Start any lesson quiz from “Test yourself”; each question outcome is logged here automatically and classified by error type.'}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
            <div className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-3">
              <div className="text-[11px] text-slate-400">{isAr ? 'محاولات مسجّلة' : 'Logged attempts'}</div>
              <div className="text-lg font-black text-white" data-testid="performance-log-attempts">{summary.attempts}</div>
            </div>
            <div className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-3">
              <div className="text-[11px] text-slate-400">{isAr ? 'إجابات خاطئة' : 'Wrong answers'}</div>
              <div className="text-lg font-black text-rose-300" data-testid="performance-log-wrong">{summary.wrong}</div>
            </div>
            <div className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-3">
              <div className="text-[11px] text-slate-400">{isAr ? 'أسئلة مُقاسة' : 'Questions measured'}</div>
              <div className="text-lg font-black text-cyan-300">{summary.questionsSeen}</div>
            </div>
            <div className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-3">
              <div className="text-[11px] text-slate-400">{isAr ? 'أسئلة تحتاج إعادة' : 'Questions to revisit'}</div>
              <div className="text-lg font-black text-amber-300">{summary.weakQuestions.length}</div>
            </div>
          </div>

          <div data-testid="performance-log-by-kind" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ERROR_KINDS.map((kind) => {
              const label = isAr ? ERROR_KIND_LABELS[kind].ar : ERROR_KIND_LABELS[kind].en;
              const stat = statFor(kind);
              const pct = accuracy(kind);
              const isWeakest = summary.weakestKind === kind;
              return (
                <div
                  key={kind}
                  data-testid={`performance-kind-${kind}`}
                  className={`rounded-xl border p-3 space-y-1.5 ${isWeakest ? 'border-amber-400/50 bg-amber-400/5' : 'border-[#242c54] bg-[#0b0d1e]'}`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{label}</span>
                    <span className="text-slate-400 tabular-nums">
                      {stat.attempts - stat.wrong}/{stat.attempts}
                    </span>
                  </div>
                  <div role="progressbar" aria-label={label} aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} className="h-1.5 rounded bg-slate-800 overflow-hidden">
                    <div className={`h-full ${pct >= 75 ? 'bg-emerald-400' : pct >= 50 ? 'bg-amber-400' : 'bg-rose-400'}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {remediation && summary.weakestKind && (
            <div data-testid="performance-log-remediation" className="rounded-xl border border-emerald-400/25 bg-[#0b0d1e] p-4 space-y-3">
              <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold">
                <Target className="w-4 h-4" />
                <span>
                  {isAr ? 'المعالجة المقترحة — ' : 'Suggested remediation — '}
                  {isAr ? ERROR_KIND_LABELS[summary.weakestKind].ar : ERROR_KIND_LABELS[summary.weakestKind].en}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{isAr ? remediation.diagnosisAr : remediation.diagnosisEn}</p>
              <div className="flex flex-wrap gap-2">
                {remediation.links.map((link) => {
                  const Icon = LINK_ICON[link.kind];
                  return (
                    <button
                      key={`${link.kind}:${link.id}:${link.pageNumber ?? 0}`}
                      type="button"
                      onClick={() => openLink(link)}
                      data-testid={`performance-remediation-link-${link.kind}-${link.id}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                        link.canonical
                          ? 'border-emerald-400/40 text-emerald-200 hover:border-emerald-300'
                          : 'border-[#343d65] text-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{isAr ? link.labelAr : link.labelEn}</span>
                      {link.canonical && <span className="text-[10px] text-emerald-400/80">{isAr ? '· مرجع' : '· canonical'}</span>}
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">{isAr ? remediation.noteAr : remediation.noteEn}</p>
            </div>
          )}

          {summary.weakQuestions.length > 0 && (
            <ul data-testid="performance-log-weak-questions" className="space-y-1.5 text-[11px] text-slate-300">
              {summary.weakQuestions.map((record) => (
                <li key={`${record.packId}::${record.questionId}`} className="flex flex-wrap items-center gap-2 rounded-lg border border-[#242c54] bg-[#0b0d1e] px-2.5 py-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-300" />
                  <span className="font-mono text-slate-400">{record.questionId}</span>
                  <span className="text-slate-500">·</span>
                  <span>{isAr ? THINKING_LABELS[record.thinking].ar : THINKING_LABELS[record.thinking].en}</span>
                  <span className="text-slate-500">·</span>
                  <span className="tabular-nums">
                    {isAr ? `${record.wrong} من ${record.attempts}` : `${record.wrong} of ${record.attempts}`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <p data-testid="performance-log-limits" className="text-[11px] text-slate-400 leading-relaxed border-t border-[#242c54] pt-3">
        {isAr ? PERFORMANCE_LOG_LIMITS.ar : PERFORMANCE_LOG_LIMITS.en}
      </p>
    </section>
  );
};
