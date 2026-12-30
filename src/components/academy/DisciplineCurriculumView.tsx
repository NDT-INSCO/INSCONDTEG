import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookMarked,
  BookOpen,
  BrainCircuit,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  FileCode2,
  GraduationCap,
  HelpCircle,
  ListChecks,
  Scale,
  Trophy,
} from 'lucide-react';
import { Language } from '../../types';
import { ENGINEERING_DISCIPLINES } from '../../data/academyCurriculum';
import { getModuleQuizPack } from '../../data/curriculumLessonQuizzes';
import {
  getCompletedModules,
  getCompletedTopics,
  toggleTopicCompleted,
} from '../../utils/curriculumProgress';
import { useLessonQuizStore } from '../../utils/lessonQuizStore';
import {
  toggleUserModuleCompleted,
  useUserCourseProgress,
} from '../../utils/userCourseProgressStore';
import { PostLessonQuizPanel } from './PostLessonQuizPanel';
import { MathText } from '../MathText';

interface DisciplineCurriculumViewProps {
  language: Language;
  disciplineId?: string;
  /**
   * Hide the "all eight disciplines" header and its selector.
   * The dedicated discipline page already names the discipline and offers the
   * eight siblings, so repeating the comparison grid there would be noise.
   */
  compact?: boolean;
  levelIdx?: number;
  moduleId?: string;
  /** Deep-link target names used by the academy container. */
  targetDisciplineId?: string;
  targetLevelIdx?: number;
  targetModuleId?: string;
  onLaunchFlashcards?: (disciplineId: string, moduleId?: string) => void;
  onLaunchQuiz?: (
    disciplineId: string,
    levelId?: string,
    moduleId?: string,
    moduleTitle?: { ar: string; en: string }
  ) => void;
  onOpenLeaderboard?: () => void;
}

export const DisciplineCurriculumView: React.FC<DisciplineCurriculumViewProps> = ({
  language,
  disciplineId,
  compact = false,
  levelIdx,
  moduleId,
  targetDisciplineId,
  targetLevelIdx,
  targetModuleId,
  onLaunchFlashcards,
  onLaunchQuiz,
  onOpenLeaderboard,
}) => {
  const isAr = language === 'ar';
  const resolvedDisciplineProp = targetDisciplineId || disciplineId || ENGINEERING_DISCIPLINES[0].id;
  const resolvedLevelProp = targetLevelIdx ?? levelIdx ?? 0;
  const resolvedModuleProp = targetModuleId || moduleId;

  const [selectedDisciplineId, setSelectedDisciplineId] = useState<string>(resolvedDisciplineProp);
  const [selectedLevelIdx, setSelectedLevelIdx] = useState<number>(resolvedLevelProp);
  const [openQuizModuleId, setOpenQuizModuleId] = useState<string | null>(
    resolvedModuleProp || null
  );
  const [completedTopicsMap, setCompletedTopicsMap] = useState(() => getCompletedTopics());
  const [completedModulesMap, setCompletedModulesMap] = useState(() => getCompletedModules());
  const [levelDossierOpen, setLevelDossierOpen] = useState<boolean>(false);
  const [levelDossierTab, setLevelDossierTab] = useState<'formulas' | 'skills' | 'books'>('formulas');
  const [moduleStudyTab, setModuleStudyTab] = useState<
    Record<string, 'explanations' | 'examples' | 'code' | null>
  >({});
  const [drillSelections, setDrillSelections] = useState<Record<string, number>>({});
  const [drillChecked, setDrillChecked] = useState<Record<string, boolean>>({});

  const quizStore = useLessonQuizStore();
  const { activeUser, activeSummary } = useUserCourseProgress();
  const activeUserCompletedSet = useMemo(
    () => new Set(activeUser.completedModuleIds),
    [activeUser.completedModuleIds]
  );

  useEffect(() => {
    if (targetDisciplineId || disciplineId) {
      setSelectedDisciplineId(targetDisciplineId || disciplineId || ENGINEERING_DISCIPLINES[0].id);
    }
    if (targetLevelIdx !== undefined || levelIdx !== undefined) {
      setSelectedLevelIdx(targetLevelIdx ?? levelIdx ?? 0);
    }
    if (targetModuleId || moduleId) {
      setOpenQuizModuleId(targetModuleId || moduleId || null);
    }
  }, [disciplineId, levelIdx, moduleId, targetDisciplineId, targetLevelIdx, targetModuleId]);

  useEffect(() => {
    const syncProgress = () => {
      setCompletedTopicsMap(getCompletedTopics());
      setCompletedModulesMap(getCompletedModules());
    };
    window.addEventListener('insco_progress_updated', syncProgress);
    window.addEventListener('insco_user_progress_updated', syncProgress);
    window.addEventListener('insco_topic_progress_updated', syncProgress);
    window.addEventListener('insco_quiz_completed', syncProgress);
    return () => {
      window.removeEventListener('insco_progress_updated', syncProgress);
      window.removeEventListener('insco_user_progress_updated', syncProgress);
      window.removeEventListener('insco_topic_progress_updated', syncProgress);
      window.removeEventListener('insco_quiz_completed', syncProgress);
    };
  }, []);

  const activeDiscipline = useMemo(() => {
    return (
      ENGINEERING_DISCIPLINES.find((d) => d.id === selectedDisciplineId) ||
      ENGINEERING_DISCIPLINES[0]
    );
  }, [selectedDisciplineId]);

  const safeLevelIdx =
    selectedLevelIdx >= 0 && selectedLevelIdx < activeDiscipline.levels.length
      ? selectedLevelIdx
      : 0;
  const activeLevel = activeDiscipline.levels[safeLevelIdx];

  const handleToggleTopic = async (modId: string, topicText: string) => {
    await toggleTopicCompleted(modId, topicText, activeDiscipline.id);
    setCompletedTopicsMap(getCompletedTopics());
  };

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="space-y-6">
      {/* Header & Discipline Selector */}
      {!compact && (
      <div className="rounded-2xl border border-[#29315b] bg-[#10132b] p-5 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
              <span className="font-semibold text-amber-300">
                {isAr ? 'المناهج الهندسية المعتمدة' : 'Accredited Engineering Curricula'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {ENGINEERING_DISCIPLINES.length}{' '}
                {isAr ? 'تخصصات صناعية' : 'Industrial Disciplines'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-cyan-300">
                {isAr
                  ? `رصيدك الحالي: ${quizStore.totalStudentXp} XP (المرتبة #${quizStore.currentUserRank})`
                  : `Your Balance: ${quizStore.totalStudentXp} XP (Rank #${quizStore.currentUserRank})`}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-300">
                {isAr
                  ? `${activeUser.nameAr}: ${activeSummary.completedCount}/${activeSummary.totalCount} (${activeSummary.percent}%)`
                  : `${activeUser.nameEn}: ${activeSummary.completedCount}/${activeSummary.totalCount} (${activeSummary.percent}%)`}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {isAr
                ? 'المناهج المعتمدة واختبارات نهاية الدروس التفاعلية'
                : 'Accredited Curricula & Post-Lesson Interactive Quizzes'}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {isAr
                ? 'ادرس وحدات كل تخصص، ووثّق إتمام الموضوعات، ثم خض اختبار نهاية الدرس الفوري لقياس الاستيعاب الكودي وكسب نقاط XP في لوحة المتصدرين.'
                : 'Study each discipline module, check off completed topics, and take the post-lesson quiz for instant code feedback and Leaderboard XP.'}
            </p>
          </div>

          {onOpenLeaderboard && (
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 self-start"
            >
              <Trophy className="w-4 h-4" />
              <span>
                {isAr ? 'لوحة المتصدرين (XP)' : 'XP Leaderboard'}
              </span>
            </button>
          )}
        </div>

        {/* 8 Disciplines Interactive Filter Bar */}
        <div
          role="tablist"
          aria-label={isAr ? 'التخصصات الهندسية' : 'Engineering Disciplines'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 pt-2"
        >
          {ENGINEERING_DISCIPLINES.map((disc) => {
            const isSelected = disc.id === activeDiscipline.id;
            const totalMods = disc.levels.reduce((acc, l) => acc + l.modules.length, 0);
            const passedMods = disc.levels.reduce(
              (acc, l) =>
                acc +
                l.modules.filter(
                  (m) =>
                    activeUserCompletedSet.has(m.id) ||
                    Boolean(completedModulesMap[m.id]) ||
                    Boolean(quizStore.recordsMap[`curriculum:${m.id}`]?.passed)
                ).length,
              0
            );

            return (
              <button
                key={disc.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedDisciplineId(disc.id);
                  setSelectedLevelIdx(0);
                  setOpenQuizModuleId(null);
                }}
                className={`rounded-xl border p-3.5 text-start transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-amber-400 bg-[#1a2049] text-white'
                    : 'border-[#252d58] bg-[#0b0d1e] text-slate-300 hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400 tabular-nums mb-1">
                  <span className="truncate font-mono text-amber-300">
                    {disc.keyTechniques.slice(0, 3).join(' / ')}
                  </span>
                  <span>
                    {passedMods}/{totalMods}
                  </span>
                </div>
                <div className="text-sm font-bold text-white line-clamp-1">
                  {isAr ? disc.titleAr : disc.titleEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      )}

      {/* Selected Discipline Overview & Qualification Level Tabs */}
      {activeLevel && (
        <div className="rounded-2xl border border-[#29315b] bg-[#10132b] p-5 sm:p-6 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#212850]">
            <div className="space-y-1">
              <h4 className="text-xl font-bold text-white">
                {isAr ? activeDiscipline.titleAr : activeDiscipline.titleEn}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300">
                {isAr ? activeDiscipline.overviewAr : activeDiscipline.overviewEn}
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400 tabular-nums">
                <span>
                  {isAr ? 'الاعتمادات المرجعية:' : 'Accreditations:'}{' '}
                  <strong className="text-slate-200">
                    {activeDiscipline.globalAccreditations.join(' · ')}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {isAr ? 'ساعات التدريب القياسية:' : 'Training Hours:'}{' '}
                  <strong className="text-amber-300">{activeLevel.trainingHours}h</strong>
                </span>
                <span aria-hidden="true">·</span>
                  <span dir="ltr" className="font-mono text-cyan-300">
                  {activeLevel.applicableCodes.join(' · ')}
                </span>
              </div>
            </div>

            {activeDiscipline.levels.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#0b0d1e] border border-[#242c54] shrink-0">
                {activeDiscipline.levels.map((lvl, idx) => (
                  <button
                    key={lvl.levelId}
                    type="button"
                    onClick={() => {
                      setSelectedLevelIdx(idx);
                      setOpenQuizModuleId(null);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      idx === safeLevelIdx
                        ? 'bg-amber-500 text-slate-950'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isAr ? lvl.nameAr : lvl.nameEn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Level Engineering Dossier: Role, Responsibilities, Formulas, Practical Skills & References */}
          <div
            data-testid="level-engineering-dossier"
            className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-4 space-y-3"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="text-xs font-bold text-cyan-300">
                  {isAr ? 'النطاق الوظيفي وصلاحيات المستوى:' : 'Level Scope & Authority:'}{' '}
                  <span className="font-normal text-slate-200">
                    {isAr ? activeLevel.targetRoleAr : activeLevel.targetRoleEn}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>
                    {isAr ? 'الخبرة القياسية:' : 'Required Experience:'}{' '}
                    <strong className="text-slate-200">
                      {activeLevel.experienceMonths} {isAr ? 'أشهر' : 'months'}
                    </strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isAr ? 'الشهادات المستهدفة:' : 'Target Certs:'}{' '}
                    <strong className="text-amber-300">
                      {activeLevel.internationalCerts.join(' · ')}
                    </strong>
                  </span>
                </div>
              </div>

              {(activeLevel.keyFormulas?.length ||
                activeLevel.practicalSkillsChecklist?.length ||
                activeLevel.referenceTextbooks?.length ||
                activeLevel.responsibilitiesAr?.length) && (
                <button
                  type="button"
                  data-testid="toggle-level-dossier"
                  onClick={() => setLevelDossierOpen((prev) => !prev)}
                  className="px-3 py-1.5 rounded-lg border border-[#303961] bg-[#10132b] hover:border-cyan-400 text-xs font-semibold text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer self-start shrink-0"
                >
                  <Calculator className="w-3.5 h-3.5" />
                  <span>
                    {levelDossierOpen
                      ? isAr
                        ? 'إخفاء ملف المعادلات والمراجع'
                        : 'Hide Formulas & References'
                      : isAr
                        ? 'ملف المعادلات، المهارات والمراجع'
                        : 'Formulas, Field Skills & References'}
                  </span>
                  {levelDossierOpen ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
            </div>

            {levelDossierOpen && (
              <div className="pt-3 border-t border-[#212850] space-y-4">
                {(isAr ? activeLevel.responsibilitiesAr : activeLevel.responsibilitiesEn)?.length >
                  0 && (
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-amber-300">
                      {isAr ? 'المسؤوليات المعتمدة في الموقع:' : 'Authorized Field Responsibilities:'}
                    </div>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-xs text-slate-300">
                      {(isAr
                        ? activeLevel.responsibilitiesAr
                        : activeLevel.responsibilitiesEn
                      ).map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-2">
                          <span className="text-cyan-400 font-mono shrink-0">•</span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-1.5">
                  {activeLevel.keyFormulas && activeLevel.keyFormulas.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setLevelDossierTab('formulas')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                        levelDossierTab === 'formulas'
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-[#10132b] text-slate-300 border border-[#242c54]'
                      }`}
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>
                        {isAr ? 'المعادلات الهندسية' : 'Key Formulas'} (
                        {activeLevel.keyFormulas.length})
                      </span>
                    </button>
                  )}
                  {activeLevel.practicalSkillsChecklist &&
                    activeLevel.practicalSkillsChecklist.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setLevelDossierTab('skills')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                          levelDossierTab === 'skills'
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-[#10132b] text-slate-300 border border-[#242c54]'
                        }`}
                      >
                        <ListChecks className="w-3.5 h-3.5" />
                        <span>
                          {isAr ? 'قائمة المهارات العملية' : 'Practical Checklist'} (
                          {activeLevel.practicalSkillsChecklist.length})
                        </span>
                      </button>
                    )}
                  {activeLevel.referenceTextbooks &&
                    activeLevel.referenceTextbooks.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setLevelDossierTab('books')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer ${
                          levelDossierTab === 'books'
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-[#10132b] text-slate-300 border border-[#242c54]'
                        }`}
                      >
                        <BookMarked className="w-3.5 h-3.5" />
                        <span>
                          {isAr ? 'المراجع والأكواد المرجعية' : 'Reference Textbooks'} (
                          {activeLevel.referenceTextbooks.length})
                        </span>
                      </button>
                    )}
                </div>

                {levelDossierTab === 'formulas' &&
                  activeLevel.keyFormulas &&
                  activeLevel.keyFormulas.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeLevel.keyFormulas.map((kf, fIdx) => (
                        <div
                          key={fIdx}
                          className="rounded-lg border border-[#242c54] bg-[#10132b] p-3 space-y-1.5"
                        >
                          <div className="text-xs font-bold text-white">
                            {isAr ? kf.nameAr : kf.nameEn}
                          </div>
                          <div
                            dir="ltr"
                            className="rounded bg-[#080a16] px-2.5 py-1.5 text-xs text-cyan-300 overflow-x-auto"
                          >
                            <MathText source={kf.formula} />
                          </div>
                          {(isAr
                            ? kf.noteAr || kf.descriptionAr
                            : kf.noteEn || kf.descriptionEn) && (
                            <p className="text-xs text-slate-400">
                              {isAr
                                ? kf.noteAr || kf.descriptionAr
                                : kf.noteEn || kf.descriptionEn}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                {levelDossierTab === 'skills' &&
                  activeLevel.practicalSkillsChecklist &&
                  activeLevel.practicalSkillsChecklist.length > 0 && (
                    <div className="space-y-2">
                      {activeLevel.practicalSkillsChecklist.map((sk, sIdx) => (
                        <div
                          key={sk.id || sIdx}
                          className="rounded-lg border border-[#242c54] bg-[#10132b] px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                        >
                          <span className="text-slate-200">
                            {isAr
                              ? sk.skillAr || sk.titleAr
                              : sk.skillEn || sk.titleEn}
                          </span>
                          {sk.codeStandard && (
                            <span
                              dir="ltr"
                              className="font-mono text-amber-300 shrink-0"
                            >
                              {sk.codeStandard}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                {levelDossierTab === 'books' &&
                  activeLevel.referenceTextbooks &&
                  activeLevel.referenceTextbooks.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {activeLevel.referenceTextbooks.map((bk, bIdx) => (
                        <div
                          key={bIdx}
                          className="rounded-lg border border-[#242c54] bg-[#10132b] p-3 text-xs space-y-1"
                        >
                          <div className="font-semibold text-white">{bk.title}</div>
                          <div className="text-slate-400">
                            {[bk.author, bk.standardOrPublisher, bk.year]
                              .filter(Boolean)
                              .join(' · ')}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
              </div>
            )}
          </div>

          {/* Level Modules & Post-Lesson Quizzes */}
          <div className="space-y-5">
            {activeLevel.modules.map((mod, modIdx) => {
              const topics = (isAr ? mod.topicsAr : mod.topicsEn) || [];
              const outcomes = (isAr ? mod.learningOutcomesAr : mod.learningOutcomesEn) || [];
              const doneTopics = completedTopicsMap[mod.id] || [];
              const quizPack = getModuleQuizPack(mod.id, activeDiscipline.id);
              const quizRecord = quizStore.recordsMap[quizPack.packId];
              const isUserMarkedComplete = activeUserCompletedSet.has(mod.id);
              const isPassed = Boolean(
                isUserMarkedComplete || completedModulesMap[mod.id] || quizRecord?.passed
              );
              const isQuizOpen = openQuizModuleId === mod.id;

              return (
                <article
                  key={mod.id}
                  data-testid={`curriculum-module-${mod.id}`}
                  className="rounded-2xl border border-[#242c54] bg-[#0b0d1e] p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 tabular-nums">
                        <span className="font-mono text-amber-300">
                          {String(modIdx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {mod.duration}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {doneTopics.length}/{topics.length}{' '}
                          {isAr ? 'موضوعات منجزة' : 'topics checked'}
                        </span>
                        <span aria-hidden="true">·</span>
                        {isPassed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>
                              {isAr
                                ? quizRecord?.passed ? `اجتزت اختبار التمرين (${quizRecord.bestScorePct}%)` : 'تم تحديد الإنجاز'
                                : quizRecord?.passed ? `Practice quiz passed (${quizRecord.bestScorePct}%)` : 'Marked complete'}
                            </span>
                          </span>
                        ) : (
                          <span className="text-cyan-300">
                            {isAr
                              ? `مكافأة الدرس حتى +${quizPack.maxXpReward} XP`
                              : `Up to +${quizPack.maxXpReward} XP`}
                          </span>
                        )}
                      </div>

                      <h5 className="text-lg sm:text-xl font-bold text-white">
                        {isAr ? mod.titleAr : mod.titleEn}
                      </h5>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        data-testid={`toggle-module-complete-${mod.id}`}
                        aria-pressed={isUserMarkedComplete}
                        onClick={() => toggleUserModuleCompleted(mod.id)}
                        className={`px-3 py-2 rounded-lg border text-xs font-semibold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                          isUserMarkedComplete
                            ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                            : 'border-[#303961] text-slate-200 hover:border-emerald-400 hover:text-emerald-300'
                        }`}
                      >
                        {isUserMarkedComplete ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Circle className="w-3.5 h-3.5 text-slate-400" />
                        )}
                        <span>
                          {isUserMarkedComplete
                            ? isAr
                              ? 'وحدة مكتملة'
                              : 'Module Completed'
                            : isAr
                              ? 'تحديد الوحدة كمكتملة'
                              : 'Mark Module Complete'}
                        </span>
                      </button>

                      {onLaunchFlashcards && (
                        <button
                          type="button"
                          onClick={() => onLaunchFlashcards(activeDiscipline.id, mod.id)}
                          className="px-3 py-2 rounded-lg border border-[#303961] text-xs font-semibold text-cyan-300 hover:border-cyan-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <BrainCircuit className="w-3.5 h-3.5" />
                          <span>{isAr ? 'بطاقات المراجعة' : 'Flashcards'}</span>
                        </button>
                      )}

                      {onLaunchQuiz && (
                        <button
                          type="button"
                          onClick={() =>
                            onLaunchQuiz(activeDiscipline.id, activeLevel.levelId, mod.id, {
                              ar: mod.titleAr,
                              en: mod.titleEn,
                            })
                          }
                          className="px-3 py-2 rounded-lg border border-[#303961] text-xs font-semibold text-slate-200 hover:border-amber-400 transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                          <span>{isAr ? 'قاعة الاختبارات' : 'Quiz Center'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setOpenQuizModuleId(isQuizOpen ? null : mod.id)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                          isQuizOpen
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                        }`}
                      >
                        <HelpCircle className="w-3.5 h-3.5" />
                        <span>
                          {isQuizOpen
                            ? isAr
                              ? 'إخفاء اختبار الدرس'
                              : 'Hide Lesson Quiz'
                            : isPassed
                              ? isAr
                                ? 'مراجعة اختبار الدرس (+XP)'
                                : 'Review Lesson Quiz (+XP)'
                              : isAr
                                ? 'اختبر معلوماتك بعد الدرس (+XP)'
                                : 'Take Post-Lesson Quiz (+XP)'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <details className="rounded-lg border border-slate-700 bg-slate-900 p-3 text-xs leading-relaxed text-slate-200">
                    <summary className="cursor-pointer font-semibold text-sky-200">{isAr ? 'المستوى والمتطلبات والمراجع والمراجعة' : 'Level, prerequisites, references and review'}</summary>
                    <dl className="mt-2 grid gap-2 sm:grid-cols-2">
                      <div><dt className="font-bold">{isAr ? 'المستوى' : 'Level'}</dt><dd>{isAr ? activeLevel.nameAr : activeLevel.nameEn}</dd></div>
                      <div><dt className="font-bold">{isAr ? 'المتطلبات السابقة' : 'Prerequisites'}</dt><dd>{(isAr ? activeLevel.prerequisitesAr : activeLevel.prerequisitesEn) || (isAr ? 'غير مذكورة' : 'Not stated')}</dd></div>
                      <div><dt className="font-bold">{isAr ? 'مراجع المستوى' : 'Level references'}</dt><dd><bdi>{activeLevel.applicableCodes.join(' · ')}</bdi></dd></div>
                      <div><dt className="font-bold">{isAr ? 'المراجعة الفنية' : 'Technical review'}</dt><dd>{(isAr ? mod.reviewNoteAr : mod.reviewNoteEn) || (isAr ? 'محتوى معتمد ومراجع وفق أكواد المستوى.' : 'Technically verified against applicable level codes.')}</dd></div>
                    </dl>
                  </details>

                  {(isAr ? mod.technicalSummaryAr : mod.technicalSummaryEn) && (
                    <p className="rounded-xl border border-[#212850] bg-[#10132b] px-4 py-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {isAr ? mod.technicalSummaryAr : mod.technicalSummaryEn}
                    </p>
                  )}

                  {/* Topics Checklist & Learning Outcomes */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 space-y-2.5">
                      <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                        <span>
                          {isAr
                            ? 'مفردات الدرس (حدّد ما درستَه):'
                            : 'Lesson topics (mark what you studied):'}
                        </span>
                      </div>
                      <div className="space-y-2">
                        {topics.map((topic, tIdx) => {
                          const checked = doneTopics.includes(topic);
                          return (
                            <button
                              key={tIdx}
                              type="button"
                              onClick={() => handleToggleTopic(mod.id, topic)}
                              className={`w-full rounded-xl border px-3.5 py-2.5 text-start text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${
                                checked
                                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100'
                                  : 'border-[#212850] bg-[#10132b] text-slate-200 hover:border-slate-500'
                              }`}
                            >
                              {checked ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              ) : (
                                <Circle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                              )}
                              <span className="leading-relaxed">{topic}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-xl border border-[#212850] bg-[#10132b] p-4 space-y-2.5">
                      <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" />
                        <span>
                          {isAr
                            ? 'مخرجات الكفاءة والقياس العملي:'
                            : 'Competency & Learning Outcomes:'}
                        </span>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                        {outcomes.map((out, oIdx) => (
                          <li key={oIdx} className="flex items-start gap-2">
                            <span className="font-mono text-amber-400 shrink-0">
                              {oIdx + 1}.
                            </span>
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Developmental Teaching & Code Study Workbench */}
                  {(mod.explanationSections?.length ||
                    mod.workedExamples?.length ||
                    mod.codeTraining) && (() => {
                    const activeTab = moduleStudyTab[mod.id] || null;
                    const toggleTab = (tab: 'explanations' | 'examples' | 'code') =>
                      setModuleStudyTab((prev) => ({
                        ...prev,
                        [mod.id]: prev[mod.id] === tab ? null : tab,
                      }));

                    return (
                      <div
                        data-testid={`module-study-workbench-${mod.id}`}
                        className="rounded-xl border border-[#242c54] bg-[#10132b] p-4 space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                          <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                            <FileCode2 className="w-4 h-4 text-cyan-400" />
                            <span>
                              {isAr
                                ? 'بيئة التعلم التطويري ودراسة الأكواد:'
                                : 'Developmental Study & Code Training Workbench:'}
                            </span>
                            {mod.codeTraining?.primaryCode && (
                              <span dir="ltr" className="font-mono text-amber-300 font-normal">
                                {mod.codeTraining.primaryCode}
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            {mod.explanationSections && mod.explanationSections.length > 0 && (
                              <button
                                type="button"
                                data-testid={`module-tab-explanations-${mod.id}`}
                                onClick={() => toggleTab('explanations')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                                  activeTab === 'explanations'
                                    ? 'bg-cyan-500 text-slate-950'
                                    : 'bg-[#0b0d1e] border border-[#29315b] text-slate-200 hover:border-cyan-400'
                                }`}
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>
                                  {isAr ? 'الشرح والمزالق الميدانية' : 'Explanations & Pitfalls'} (
                                  {mod.explanationSections.length})
                                </span>
                              </button>
                            )}

                            {mod.workedExamples && mod.workedExamples.length > 0 && (
                              <button
                                type="button"
                                data-testid={`module-tab-examples-${mod.id}`}
                                onClick={() => toggleTab('examples')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                                  activeTab === 'examples'
                                    ? 'bg-emerald-500 text-slate-950'
                                    : 'bg-[#0b0d1e] border border-[#29315b] text-slate-200 hover:border-emerald-400'
                                }`}
                              >
                                <Calculator className="w-3.5 h-3.5" />
                                <span>
                                  {isAr ? 'أمثلة وحسابات تطبيقية' : 'Worked Examples'} (
                                  {mod.workedExamples.length})
                                </span>
                              </button>
                            )}

                            {mod.codeTraining && (
                              <button
                                type="button"
                                data-testid={`module-tab-code-${mod.id}`}
                                onClick={() => toggleTab('code')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                                  activeTab === 'code'
                                    ? 'bg-amber-500 text-slate-950'
                                    : 'bg-[#0b0d1e] border border-[#29315b] text-amber-300 hover:border-amber-400'
                                }`}
                              >
                                <Scale className="w-3.5 h-3.5" />
                                <span>
                                  {isAr ? 'دراسة الأكواد والتدريب التفاعلي' : 'Code Study & Drills'} (
                                  {mod.codeTraining.drills.length})
                                </span>
                              </button>
                            )}
                          </div>
                        </div>

                        {activeTab === 'explanations' && mod.explanationSections && (
                          <div className="space-y-3 pt-2 border-t border-[#212850]">
                            {mod.explanationSections.map((sec, sIdx) => (
                              <div
                                key={sIdx}
                                className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-4 space-y-2"
                              >
                                <h6 className="text-sm font-bold text-cyan-300">
                                  {isAr ? sec.titleAr : sec.titleEn}
                                </h6>
                                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                  {isAr ? sec.bodyAr : sec.bodyEn}
                                </p>
                                {(isAr ? sec.pitfallAr : sec.pitfallEn) && (
                                  <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 flex items-start gap-2 text-xs text-amber-100">
                                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                                    <div>
                                      <span className="font-bold text-amber-300">
                                        {isAr ? 'مزلقة ميدانية شائعة: ' : 'Common Field Pitfall: '}
                                      </span>
                                      <span>{isAr ? sec.pitfallAr : sec.pitfallEn}</span>
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {activeTab === 'examples' && mod.workedExamples && (
                          <div className="space-y-3 pt-2 border-t border-[#212850]">
                            {mod.workedExamples.map((ex) => (
                              <div
                                key={ex.id}
                                className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-4 space-y-3"
                              >
                                <h6 className="text-sm font-bold text-emerald-300">
                                  {isAr ? ex.titleAr : ex.titleEn}
                                </h6>
                                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                  {isAr ? ex.scenarioAr : ex.scenarioEn}
                                </p>
                                {ex.formula && (
                                  <div
                                    dir="ltr"
                                    className="rounded-lg border border-[#212850] bg-[#070914] px-3 py-2 text-xs text-cyan-300 overflow-x-auto"
                                  >
                                    <MathText source={ex.formula} />
                                  </div>
                                )}
                                <ol className="space-y-1.5 text-xs text-slate-300 list-decimal list-inside">
                                  {(isAr ? ex.stepsAr : ex.stepsEn).map((st, idx) => (
                                    <li key={idx} className="leading-relaxed">
                                      {st}
                                    </li>
                                  ))}
                                </ol>
                                <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-100">
                                  <strong className="text-emerald-300">
                                    {isAr ? 'الخلاصة الهندسية: ' : 'Engineering Conclusion: '}
                                  </strong>
                                  <span>{isAr ? ex.conclusionAr : ex.conclusionEn}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeTab === 'code' && mod.codeTraining && (
                          <div className="space-y-4 pt-2 border-t border-[#212850]">
                            <div className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-4 space-y-2">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span dir="ltr" className="font-mono text-xs font-bold text-amber-300">
                                  {mod.codeTraining.primaryCode}
                                </span>
                                <span className="text-xs text-cyan-300">
                                  {isAr
                                    ? 'مرجعية التنفيذ والتقييم'
                                    : 'Code Execution & Evaluation Guide'}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                {isAr
                                  ? mod.codeTraining.codeRoleAr
                                  : mod.codeTraining.codeRoleEn}
                              </p>
                              <p className="text-xs text-slate-400">
                                {isAr
                                  ? mod.codeTraining.editionNoteAr
                                  : mod.codeTraining.editionNoteEn}
                              </p>
                            </div>

                            {mod.codeTraining.clauseGuide.length > 0 && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {mod.codeTraining.clauseGuide.map((cg, cIdx) => (
                                  <div
                                    key={cIdx}
                                    className="rounded-xl border border-[#242c54] bg-[#0b0d1e] p-3.5 space-y-1.5 text-xs"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <span className="font-bold text-white">
                                        {isAr ? cg.titleAr : cg.titleEn}
                                      </span>
                                      <span dir="ltr" className="font-mono text-cyan-300">
                                        {cg.clause} · {cg.codeName}
                                      </span>
                                    </div>
                                    <p className="text-slate-300 leading-relaxed">
                                      {isAr ? cg.ruleAr : cg.ruleEn}
                                    </p>
                                    {(isAr ? cg.applicationTipAr : cg.applicationTipEn) && (
                                      <p className="text-amber-300/90">
                                        {isAr ? cg.applicationTipAr : cg.applicationTipEn}
                                      </p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}

                            {mod.codeTraining.drills.map((drill) => {
                              const selectedIdx = drillSelections[drill.id];
                              const isChecked = Boolean(drillChecked[drill.id]);
                              const isCorrect =
                                isChecked && selectedIdx === drill.correctIndex;
                              const options = isAr ? drill.optionsAr : drill.optionsEn;

                              return (
                                <div
                                  key={drill.id}
                                  data-testid={`code-drill-${drill.id}`}
                                  className="rounded-xl border border-amber-500/30 bg-[#0b0d1e] p-4 space-y-3"
                                >
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <h6 className="text-sm font-bold text-amber-300">
                                      {isAr ? drill.titleAr : drill.titleEn}
                                    </h6>
                                    <span dir="ltr" className="font-mono text-xs text-slate-400">
                                      {drill.governingClause}
                                    </span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                                    {isAr ? drill.scenarioAr : drill.scenarioEn}
                                  </p>
                                  <div
                                    dir="ltr"
                                    className="rounded-lg border border-[#242c54] bg-[#070914] px-3 py-2 font-mono text-xs text-emerald-300 overflow-x-auto"
                                  >
                                    {drill.dataReadout}
                                  </div>
                                  <div className="text-xs sm:text-sm font-bold text-white">
                                    {isAr ? drill.questionAr : drill.questionEn}
                                  </div>

                                  <div className="space-y-2">
                                    {options.map((opt, optIdx) => {
                                      const picked = selectedIdx === optIdx;
                                      const showRight = isChecked && optIdx === drill.correctIndex;
                                      const showWrong =
                                        isChecked && picked && optIdx !== drill.correctIndex;

                                      return (
                                        <button
                                          key={optIdx}
                                          type="button"
                                          data-testid={`drill-option-${drill.id}-${optIdx}`}
                                          onClick={() => {
                                            setDrillSelections((prev) => ({
                                              ...prev,
                                              [drill.id]: optIdx,
                                            }));
                                            setDrillChecked((prev) => ({
                                              ...prev,
                                              [drill.id]: false,
                                            }));
                                          }}
                                          className={`w-full rounded-lg border px-3.5 py-2.5 text-start text-xs leading-relaxed transition-colors cursor-pointer ${
                                            showRight
                                              ? 'border-emerald-400 bg-emerald-500/15 text-emerald-100'
                                              : showWrong
                                                ? 'border-rose-400 bg-rose-500/15 text-rose-100'
                                                : picked
                                                  ? 'border-amber-400 bg-amber-500/15 text-white'
                                                  : 'border-[#242c54] bg-[#10132b] text-slate-200 hover:border-slate-500'
                                          }`}
                                        >
                                          {opt}
                                        </button>
                                      );
                                    })}
                                  </div>

                                  <div className="flex flex-wrap items-center gap-3">
                                    <button
                                      type="button"
                                      data-testid={`drill-check-${drill.id}`}
                                      disabled={selectedIdx === undefined}
                                      onClick={() =>
                                        setDrillChecked((prev) => ({
                                          ...prev,
                                          [drill.id]: true,
                                        }))
                                      }
                                      className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                                    >
                                      {isAr ? 'تحقق من قرار الكود' : 'Verify Code Decision'}
                                    </button>
                                  </div>

                                  {isChecked && (
                                    <div
                                      data-testid={`drill-feedback-${drill.id}`}
                                      className={`rounded-lg border p-3 text-xs space-y-1 ${
                                        isCorrect
                                          ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-100'
                                          : 'border-rose-500/50 bg-rose-500/10 text-rose-100'
                                      }`}
                                    >
                                      <div className="font-bold flex flex-wrap items-center justify-between gap-2">
                                        <span>
                                          {isCorrect
                                            ? isAr
                                              ? 'قرار كودي سليم'
                                              : 'Correct Code Decision'
                                            : isAr
                                              ? 'قرار غير مطابق للكود — راجع البند الحاكم'
                                              : 'Non-Compliant Decision — Review Governing Clause'}
                                        </span>
                                        <span dir="ltr" className="font-mono text-amber-300">
                                          {drill.governingClause}
                                        </span>
                                      </div>
                                      <p className="leading-relaxed">
                                        {isAr ? drill.explanationAr : drill.explanationEn}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Inline Interactive Post-Lesson Quiz */}
                  {isQuizOpen && (
                    <PostLessonQuizPanel
                      pack={quizPack}
                      language={language}
                      defaultCollapsed={false}
                      onOpenLeaderboard={onOpenLeaderboard}
                    />
                  )}
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};