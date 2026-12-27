import React, { useMemo, useState } from 'react';
import { AlertTriangle, Award, BookOpen, CheckCircle2, ClipboardCheck, FlaskConical, Layers, Target } from 'lucide-react';
import type { Language } from '../../types';
import { ENGINEERING_DISCIPLINES } from '../../data/academyCurriculum';
import { COMPETENCY_LEVEL_LABELS, type CompetencyLevel } from '../../data/competencyFramework';
import {
  LEVEL_EXAM_LEVELS,
  LEVEL_EXAM_LIMITS,
  LEVEL_EXAM_MIN_QUESTIONS,
  LEVEL_EXAM_UI_TEXT,
  buildLevelExam,
  gradeLevelExam,
  levelExamCoverage,
  readLevelExamResults,
  recordLevelExamResult,
  type LevelExam,
  type LevelExamGrade,
} from '../../data/levelExams';
import { ERROR_KIND_LABELS, THINKING_LABELS, type ErrorKind } from '../../data/questionTaxonomy';
import { remediationForKind } from '../../data/performanceRemediation';
import type { MethodPathLink, MethodPathLinkKind } from '../../data/methodCoverageMap';
import { navigateToCompanionCourse, navigateToCompanionTextbook } from '../../utils/labLessonBridge';

const LINK_ICON: Record<MethodPathLinkKind, React.ElementType> = {
  book: BookOpen,
  'nde-ed': Layers,
  knowledge: Layers,
  simulator: FlaskConical,
  practical: ClipboardCheck,
  quiz: CheckCircle2,
};

interface LevelExamPanelProps {
  language: Language;
  initialDisciplineId?: string;
  onOpenHash?: (hash: string) => void;
}

/**
 * لوحة امتحانات المستوى — تُعرض داخل محرك الاختبارات القائم (تبويب «اختبر نفسك»)
 * بلا صفحة ولا مسار جديد. تبني امتحاناً حتمياً لكل تخصص × مستوى من الأسئلة القائمة،
 * وتقريرها عدد صحيح + نوع التفكير المخفق + مسار المعالجة، بلا نجاح/رسوب وبلا حد قبول.
 */
export const LevelExamPanel: React.FC<LevelExamPanelProps> = ({ language, initialDisciplineId, onOpenHash }) => {
  const isAr = language === 'ar';
  const local = (value: { ar: string; en: string }) => (isAr ? value.ar : value.en);

  const coverage = useMemo(() => levelExamCoverage(), []);
  const defaultDiscipline =
    coverage.rows.find((row) => row.disciplineId === initialDisciplineId)?.disciplineId ??
    ENGINEERING_DISCIPLINES[0]?.id ??
    '';

  const [disciplineId, setDisciplineId] = useState<string>(defaultDiscipline);
  const [level, setLevel] = useState<CompetencyLevel>('foundation');
  const [exam, setExam] = useState<LevelExam | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [grade, setGrade] = useState<LevelExamGrade | null>(null);
  const [results, setResults] = useState(() => readLevelExamResults());
  const [notice, setNotice] = useState('');

  const coverageRow = coverage.rows.find((row) => row.disciplineId === disciplineId);
  const availableHere = coverageRow ? coverageRow.counts[level] : 0;
  const lastAttempt = results[`${disciplineId}::${level}`];

  const reset = () => {
    setExam(null);
    setAnswers({});
    setGrade(null);
    setNotice('');
  };

  const chooseDiscipline = (next: string) => {
    setDisciplineId(next);
    reset();
  };

  const chooseLevel = (next: CompetencyLevel) => {
    setLevel(next);
    reset();
  };

  const start = () => {
    const built = buildLevelExam(disciplineId, level);
    if (!built) {
      setNotice(isAr ? 'تعذّر بناء امتحان لهذا التخصص والمستوى.' : 'Could not build an exam for this discipline and level.');
      return;
    }
    setNotice('');
    setExam(built);
    setAnswers({});
    setGrade(null);
  };

  const submit = () => {
    if (!exam) return;
    const result = gradeLevelExam(exam, answers);
    if (!result.complete) {
      setNotice(isAr ? 'أجب عن كل الأسئلة قبل الإرسال — لا إرسال جزئي.' : 'Answer every question before submitting — no partial submissions.');
      return;
    }
    setNotice('');
    setGrade(result);
    setResults(recordLevelExamResult(exam.disciplineId, exam.level, result.correct, result.total));
  };

  const openLink = (link: MethodPathLink) => {
    if (!onOpenHash) return;
    if (link.kind === 'book') navigateToCompanionTextbook(link.id, link.pageNumber ?? 1, () => onOpenHash('#academy/learn/encyclopedia'));
    else if (link.kind === 'nde-ed') navigateToCompanionCourse(link.id, () => onOpenHash('#academy/learn/courses'));
    else if (link.kind === 'knowledge') onOpenHash('#academy/learn/knowledge');
    else if (link.kind === 'simulator') onOpenHash('#academy/practice/workshops');
    else if (link.kind === 'practical') onOpenHash('#academy/test/practical');
    else if (link.kind === 'quiz') onOpenHash('#academy/test/quiz');
  };

  const remediationFor = (kind: ErrorKind) => remediationForKind(kind);

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid="level-exam-panel"
      aria-label={local(LEVEL_EXAM_UI_TEXT.title)}
      className="rounded-2xl border border-violet-400/25 bg-[#10132b] p-5 space-y-4"
    >
      <header className="space-y-1.5">
        <div className="flex items-center gap-2 text-violet-300 text-xs font-bold">
          <Award className="w-4 h-4" aria-hidden="true" />
          {local(LEVEL_EXAM_UI_TEXT.title)}
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-3xl">{local(LEVEL_EXAM_UI_TEXT.intro)}</p>
      </header>

      <div className="rounded-xl border border-amber-500/25 bg-amber-500/5 p-3 text-[11px] text-amber-100 leading-relaxed" data-testid="level-exam-limits">
        {local(LEVEL_EXAM_LIMITS)}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[11px] text-slate-300">
          <span className="mb-1 block">{isAr ? 'التخصص' : 'Discipline'}</span>
          <select
            data-testid="level-exam-discipline"
            value={disciplineId}
            onChange={(event) => chooseDiscipline(event.target.value)}
            className="w-full rounded-lg border border-[#29315b] bg-[#0b0d1e] px-2 py-1.5 text-xs text-white"
          >
            {coverage.rows.map((row) => (
              <option key={row.disciplineId} value={row.disciplineId}>
                {isAr ? row.nameAr : row.nameEn}
              </option>
            ))}
          </select>
        </label>
        <div className="block text-[11px] text-slate-300">
          <span className="mb-1 block">{isAr ? 'المستوى' : 'Level'}</span>
          <div className="flex flex-wrap gap-1.5">
            {LEVEL_EXAM_LEVELS.map((item) => {
              const active = item === level;
              const count = coverageRow ? coverageRow.counts[item] : 0;
              return (
                <button
                  key={item}
                  type="button"
                  data-testid={`level-exam-level-${item}`}
                  aria-pressed={active}
                  onClick={() => chooseLevel(item)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold tabular-nums transition-colors cursor-pointer ${
                    active ? 'border-violet-400 bg-violet-400/15 text-violet-100' : 'border-[#303961] text-slate-300 hover:border-violet-400/50'
                  }`}
                >
                  {isAr ? COMPETENCY_LEVEL_LABELS[item].ar : COMPETENCY_LEVEL_LABELS[item].en} · {count}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p data-testid="level-exam-coverage" className="text-[11px] text-slate-400">
        {isAr
          ? `أسئلة قائمة في هذا التخصص/المستوى: ${availableHere} — يُطلب ${LEVEL_EXAM_MIN_QUESTIONS} على الأقل لبناء امتحان.`
          : `Existing questions in this discipline/level: ${availableHere} — at least ${LEVEL_EXAM_MIN_QUESTIONS} are required to build an exam.`}
      </p>

      {!exam && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            data-testid="level-exam-start"
            onClick={start}
            disabled={availableHere < LEVEL_EXAM_MIN_QUESTIONS}
            className="rounded-lg bg-violet-400 px-3 py-2 text-[11px] font-black text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            {isAr ? 'ابدأ امتحان المستوى' : 'Start the level exam'}
          </button>
          {lastAttempt && (
            <span data-testid="level-exam-last-attempt" className="text-[11px] text-slate-400 tabular-nums">
              {isAr ? 'آخر محاولة: ' : 'Last attempt: '}
              {lastAttempt.correct}/{lastAttempt.total}
            </span>
          )}
        </div>
      )}

      {notice && (
        <p data-testid="level-exam-notice" className="text-[11px] text-rose-300">
          {notice}
        </p>
      )}

      {exam && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="tabular-nums" data-testid="level-exam-meta">
              {isAr
                ? `${exam.questions.length} سؤالاً من ${exam.availableCount} متاحاً — ${COMPETENCY_LEVEL_LABELS[exam.level].ar}`
                : `${exam.questions.length} questions of ${exam.availableCount} available — ${COMPETENCY_LEVEL_LABELS[exam.level].en}`}
            </span>
            <button type="button" onClick={reset} className="rounded border border-[#303961] px-2 py-1 text-[10px] font-bold text-slate-300 cursor-pointer">
              {isAr ? 'إلغاء' : 'Cancel'}
            </button>
          </div>

          <ol className="space-y-2">
            {exam.questions.map((question, index) => {
              const options = isAr ? question.optionsAr : question.optionsEn;
              const chosen = answers[question.id];
              return (
                <li key={question.id} data-testid={`level-exam-question-${index}`} className="rounded-xl border border-[#212752] bg-[#0b0d1e] p-3 space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
                    <span className="rounded bg-[#181d45] px-1.5 py-0.5 font-mono text-violet-300">{isAr ? THINKING_LABELS[question.thinking].ar : THINKING_LABELS[question.thinking].en}</span>
                    <span className="font-mono">{question.packId}</span>
                  </div>
                  <p className="text-xs text-slate-100 leading-6">{isAr ? question.questionAr : question.questionEn}</p>
                  <div className="space-y-1">
                    {options.map((option, optionIndex) => (
                      <label key={`${question.id}-opt-${optionIndex}`} className="flex items-start gap-1.5 text-[11px] leading-5 text-slate-300">
                        <input
                          type="radio"
                          name={`level-exam-${question.id}`}
                          data-testid={`level-exam-option-${index}-${optionIndex}`}
                          checked={chosen === optionIndex}
                          onChange={() => setAnswers((current) => ({ ...current, [question.id]: optionIndex }))}
                          disabled={Boolean(grade)}
                          className="mt-1"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {grade && (
                    <p className="text-[10px] leading-5 text-slate-400">
                      <span className={chosen === question.correctIndex ? 'text-emerald-300' : 'text-rose-300'}>
                        {chosen === question.correctIndex ? (isAr ? 'صحيح — ' : 'Correct — ') : (isAr ? 'خطأ — ' : 'Incorrect — ')}
                      </span>
                      {isAr ? question.explanationAr : question.explanationEn}
                    </p>
                  )}
                </li>
              );
            })}
          </ol>

          {!grade && (
            <button
              type="button"
              data-testid="level-exam-submit"
              onClick={submit}
              className="rounded-lg bg-teal-400 px-3 py-2 text-[11px] font-black text-slate-950 cursor-pointer"
            >
              {isAr ? 'أرسل الإجابات' : 'Submit answers'}
            </button>
          )}

          {grade && (
            <div data-testid="level-exam-result" className="rounded-xl border border-emerald-400/25 bg-emerald-400/5 p-3 space-y-2">
              <p className="text-xs font-black text-emerald-200 tabular-nums">
                {isAr ? 'النتيجة: ' : 'Result: '}
                {grade.correct}/{grade.total}
                <span className="ms-2 text-[10px] font-normal text-slate-300">{local(LEVEL_EXAM_UI_TEXT.noPassClaim)}</span>
              </p>
              <p className="text-[11px] text-slate-300">
                {isAr ? 'حسب نوع التفكير: ' : 'By thinking type: '}
                {(Object.keys(grade.byThinking) as (keyof typeof grade.byThinking)[])
                  .map((kind) => `${isAr ? THINKING_LABELS[kind].ar : THINKING_LABELS[kind].en} ${grade.byThinking[kind].correct}/${grade.byThinking[kind].total}`)
                  .join(' · ')}
              </p>
              {grade.missedThinking.length > 0 ? (
                <p data-testid="level-exam-missed" className="flex items-start gap-1 text-[11px] text-amber-200">
                  <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {isAr ? 'أنواع تفكير تحتاج إعادة: ' : 'Thinking types to revisit: '}
                    {grade.missedThinking.map((kind) => (isAr ? THINKING_LABELS[kind].ar : THINKING_LABELS[kind].en)).join(' · ')}
                  </span>
                </p>
              ) : (
                <p data-testid="level-exam-missed" className="text-[11px] text-emerald-300">
                  {isAr ? 'لا نوع تفكير مخفق في هذه المحاولة — يبقى الحد: لا نجاح ولا رسوب.' : 'No missed thinking type in this attempt — the limit stands: no pass and no fail.'}
                </p>
              )}
              {grade.errorKinds.length > 0 && (
                <div data-testid="level-exam-remediation" className="space-y-1.5">
                  <p className="flex items-center gap-1 text-[11px] font-bold text-emerald-200">
                    <Target className="w-3.5 h-3.5" aria-hidden="true" />
                    {isAr ? 'المعالجة المقترحة — ' : 'Suggested remediation — '}
                    {grade.errorKinds.map((kind) => (isAr ? ERROR_KIND_LABELS[kind].ar : ERROR_KIND_LABELS[kind].en)).join(' · ')}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {grade.errorKinds.map((kind) => {
                      const path = remediationFor(kind);
                      return path.links.map((link) => {
                        const Icon = LINK_ICON[link.kind];
                        return (
                          <button
                            key={`${kind}-${link.kind}-${link.id}`}
                            type="button"
                            onClick={() => openLink(link)}
                            data-testid={`level-exam-remediation-link-${kind}-${link.kind}-${link.id}`}
                            className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[10px] font-bold cursor-pointer ${
                              link.canonical ? 'border-emerald-400/40 text-emerald-200' : 'border-[#343d65] text-slate-200'
                            }`}
                          >
                            <Icon className="w-3 h-3" aria-hidden="true" />
                            <span>{isAr ? link.labelAr : link.labelEn}</span>
                          </button>
                        );
                      });
                    })}
                  </div>
                </div>
              )}
              <button type="button" onClick={reset} data-testid="level-exam-retry" className="rounded border border-[#303961] px-2.5 py-1 text-[10px] font-bold text-slate-200 cursor-pointer">
                {isAr ? 'امتحان آخر' : 'Another exam'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
