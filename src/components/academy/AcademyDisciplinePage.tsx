import React from 'react';
import { Award, BookOpen, Clock, Layers, Target, FlaskConical } from 'lucide-react';
import type { Language } from '../../types';
import { ENGINEERING_DISCIPLINES } from '../../data/academyCurriculum';
import { useUserCourseProgress } from '../../utils/userCourseProgressStore';
import { AcademyPageHeader } from './AcademyShell';
import { DisciplineCurriculumView } from './DisciplineCurriculumView';
import { disciplineHash } from '../../utils/portalRoutes';
import { mapDisciplineToAr4dBranch } from '../../data/workshopAr4dBranchesData';
import { setPendingAr4dBranch } from '../../utils/workshopAr4dSelection';
import type { DisciplineArea } from '../../utils/portalRoutes';
import { getDisciplineBooks, DISCIPLINE_LAB_LINKS } from '../../data/academyDisciplineResources';
import { foundationUnitsForDiscipline } from '../../data/foundationsCurriculum';
import { IndustrialCoverageCard } from './IndustrialCoverageCard';
import { CompetencyObjectivesCard } from './CompetencyObjectivesCard';
import { NDE_ED_COURSES } from '../../data/ndeEd';
import { CurriculumQuizEngine } from './CurriculumQuizEngine';
import { navigateToCompanionCourse, navigateToCompanionTextbook } from '../../utils/labLessonBridge';

interface AcademyDisciplinePageProps {
  language: Language;
  disciplineId: string;
  area?: DisciplineArea;
  onOpenHash: (hash: string) => void;
}

/**
 * One discipline, one page.
 *
 * The page owns the discipline's own hierarchy: the eight siblings at the top,
 * then the levels, modules, topics and post-lesson quizzes of this discipline
 * only, then the doors to its labs, its tests and its progress. Nothing from
 * another discipline is mixed in, and no commercial content is present.
 */
export const AcademyDisciplinePage: React.FC<AcademyDisciplinePageProps> = ({
  language,
  disciplineId,
  area = 'study',
  onOpenHash,
}) => {
  const isAr = language === 'ar';
  const discipline = ENGINEERING_DISCIPLINES.find(item => item.id === disciplineId);
  const { activeSummary } = useUserCourseProgress();

  if (!discipline) {
    return (
      <div data-testid="academy-discipline-not-found" className="space-y-4">
        <AcademyPageHeader
          eyebrow={isAr ? 'تخصص غير معروف' : 'Unknown discipline'}
          title={isAr ? 'هذا التخصص غير موجود في المناهج الثمانية' : 'This discipline is not one of the eight'}
          description={
            isAr
              ? 'الرابط قد يكون قديماً أو مكتوباً خطأً. اختر من قائمة التخصصات المتاحة.'
              : 'The link may be old or mistyped. Pick one of the available disciplines.'
          }
          actions={
            <button
              type="button"
              onClick={() => onOpenHash('#academy/disciplines')}
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 hover:bg-amber-400 px-3.5 py-2 text-xs font-black text-slate-950 transition cursor-pointer"
            >
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'كل التخصصات' : 'All disciplines'}</span>
            </button>
          }
        />
      </div>
    );
  }

  const modules = discipline.levels.reduce((sum, level) => sum + level.modules.length, 0);
  const hours = discipline.levels.reduce((sum, level) => sum + level.trainingHours, 0);
  const stat = activeSummary.byDiscipline.find(item => item.disciplineId === discipline.id);
  const percent = stat?.percent ?? 0;

  return (
    <div data-testid={`academy-discipline-page-${discipline.id}`} className="space-y-6">
      {/* Siblings: the eight disciplines, this one current. */}
      <nav
        aria-label={isAr ? 'التخصصات الشقيقة' : 'Sibling disciplines'}
        className="flex items-center gap-1.5 overflow-x-auto pb-1"
      >
        <button
          type="button"
          onClick={() => onOpenHash('#academy/disciplines')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#212752] bg-[#10132b] hover:border-amber-400/50 px-3 py-1.5 text-[11px] font-bold text-slate-300 transition cursor-pointer whitespace-nowrap"
        >
          <Layers className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
          <span>{isAr ? 'كل التخصصات' : 'All disciplines'}</span>
        </button>
        {ENGINEERING_DISCIPLINES.map(item => {
          const isCurrent = item.id === discipline.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenHash(disciplineHash(item.id))}
              aria-current={isCurrent ? 'page' : undefined}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition cursor-pointer whitespace-nowrap ${
                isCurrent
                  ? 'bg-amber-500 text-slate-950'
                  : 'border border-[#212752] bg-[#10132b] text-slate-300 hover:border-amber-400/50 hover:text-white'
              }`}
            >
              {isAr ? item.titleAr : item.titleEn}
            </button>
          );
        })}
      </nav>

      <AcademyPageHeader
        eyebrow={isAr ? `تخصص · ${discipline.category}` : `Discipline · ${discipline.category}`}
        title={isAr ? discipline.titleAr : discipline.titleEn}
        description={isAr ? discipline.overviewAr : discipline.overviewEn}
        actions={
          <button type="button" data-testid={`discipline-ar4d-launch-${discipline.id}`}
            onClick={() => { setPendingAr4dBranch(mapDisciplineToAr4dBranch(discipline.id)); onOpenHash('#academy/practice/sim_labs_ar'); }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 px-3.5 py-2 text-xs font-black text-slate-950 transition cursor-pointer whitespace-nowrap">
            <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'محاكي التخصص AR + 4D' : 'Branch AR + 4D Sim'}</span>
          </button>

        }
      />

      {/* Facts about this programme */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {[
          { label: isAr ? 'المستويات' : 'Levels', value: String(discipline.levels.length) },
          { label: isAr ? 'الوحدات' : 'Modules', value: String(modules) },
          { label: isAr ? 'ساعات التدريب' : 'Training hours', value: `${hours}h` },
          {
            label: isAr ? 'إنجازك' : 'Your progress',
            value: stat ? `${stat.completed}/${stat.total}` : `0/${modules}`,
          },
        ].map(fact => (
          <div
            key={fact.label}
            className="rounded-xl border border-[#29315b] bg-[#10132b] p-3.5"
          >
            <div className="text-[10px] text-slate-500">{fact.label}</div>
            <div className="text-lg font-black text-white tabular-nums">{fact.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="rounded-2xl border border-[#29315b] bg-[#10132b] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-400">
            <Target className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'التقنيات' : 'Key techniques'}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {discipline.keyTechniques.map(technique => (
              <span
                key={technique}
                className="rounded-md bg-[#181d45] border border-cyan-500/25 px-2 py-0.5 text-[10px] font-mono text-cyan-200"
              >
                {technique}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#29315b] bg-[#10132b] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-400">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'الاعتمادات المرجعية' : 'Accreditations'}</span>
          </div>
          <ul className="text-[11px] text-slate-300 space-y-1">
            {discipline.globalAccreditations.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#29315b] bg-[#10132b] p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-400">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isAr ? 'القطاعات المستهدفة' : 'Target industries'}</span>
          </div>
          <ul className="text-[11px] text-slate-300 space-y-1">
            {discipline.targetIndustries.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <nav aria-label={isAr ? 'أقسام التخصص' : 'Discipline areas'} className="grid grid-cols-2 lg:grid-cols-4 gap-2" data-testid="discipline-workspace-tabs">
        {([
          { id: 'study' as const, label: isAr ? 'الدراسة والشرح' : 'Study & lessons', icon: BookOpen },
          { id: 'books' as const, label: isAr ? 'الكتب والمراجع' : 'Books & references', icon: BookOpen },
          { id: 'labs' as const, label: isAr ? 'المعامل والمحاكيات' : 'Labs & simulators', icon: FlaskConical },
          { id: 'exams' as const, label: isAr ? 'الاختبارات والتقييم' : 'Exams & assessment', icon: Award },
        ]).map(item => {
          const Icon = item.icon;
          const selected = area === item.id;
          return <button key={item.id} type="button" aria-current={selected ? 'page' : undefined}
            onClick={() => onOpenHash(disciplineHash(discipline.id, item.id))}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-black transition ${selected ? 'border-amber-400 bg-amber-500 text-slate-950' : 'border-[#303961] bg-[#10132b] text-slate-200 hover:border-cyan-400'}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />{item.label}
          </button>;
        })}
      </nav>

      {area === 'study' && <section aria-label={isAr ? 'الدراسة والشرح' : 'Study and lessons'} className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-bold text-white">{isAr ? 'المستويات والوحدات والشرح التطبيقي' : 'Levels, modules and applied lessons'}</h3>
          <span className="text-[11px] text-slate-400 tabular-nums">{isAr ? `${percent}% مكتمل` : `${percent}% complete`}</span>
        </div>
        {(() => {
          const foundations = foundationUnitsForDiscipline(discipline.id);
          if (foundations.length === 0) return null;
          return (
            <div data-testid={`discipline-foundations-strip-${discipline.id}`} className="rounded-xl border border-cyan-400/25 bg-[#0b0d1e] p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-black text-cyan-200">{isAr ? 'العلوم الأساسية لهذا التخصص — تُدرَس مرة واحدة في المقرر المركزي ولا يُعاد شرحها هنا' : 'Foundation sciences for this specialty — studied once in the central curriculum, not re-taught here'}</h4>
                <button type="button" onClick={() => onOpenHash('#academy/choose/paths')} className="shrink-0 rounded-lg border border-cyan-400/40 px-2.5 py-1.5 text-[11px] font-bold text-cyan-200 hover:border-cyan-300 transition cursor-pointer">{isAr ? 'افتح المقرر التأسيسي' : 'Open foundations curriculum'}</button>
              </div>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                {foundations.map(({ unit, relevance }) => (
                  <li key={unit.id} className="rounded-lg border border-[#212752] bg-[#10132b] p-2.5">
                    <button type="button" onClick={() => onOpenHash('#academy/choose/paths')} className="text-start cursor-pointer">
                      <span className="block text-[11px] font-bold text-white">{isAr ? unit.titleAr : unit.titleEn}</span>
                      <span className="mt-0.5 block text-[10px] leading-5 text-slate-400">{isAr ? relevance.relevanceAr : relevance.relevanceEn}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          );
        })()}
        <IndustrialCoverageCard language={language} disciplineId={discipline.id} onOpenHash={onOpenHash} />
        <DisciplineCurriculumView language={language} disciplineId={discipline.id} compact
          onLaunchQuiz={() => onOpenHash(disciplineHash(discipline.id, 'exams'))}
          onLaunchFlashcards={() => onOpenHash('#academy/learn/flashcards')} />
      </section>}

      {area === 'books' && (() => {
        const selectedBooks = getDisciplineBooks(discipline.id);
        const courses = NDE_ED_COURSES.filter(course => course.disciplineId === discipline.id);
        return <section className="space-y-4" aria-label={isAr ? 'الكتب والمراجع' : 'Books and references'}>
          <div className="rounded-xl border border-[#29315b] bg-[#10132b] p-4"><h3 className="text-sm font-black text-white">{isAr ? 'مراجع هذا التخصص' : 'References for this discipline'}</h3>
            <p className="mt-1 text-xs leading-6 text-slate-400">{isAr ? 'كل كتاب يُفتح مباشرة على صفحة القراءة، ولا نكرر محتوى المرجع داخل صفحات المنهج.' : 'Each volume opens in the reader. Reference content is linked rather than duplicated inside curriculum pages.'}</p></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{selectedBooks.map(book => <article key={book.id} className="rounded-xl border border-[#29315b] bg-[#10132b] p-4 space-y-2">
            <h4 className="text-sm font-bold text-white">{isAr ? book.titleAr : book.titleEn}</h4><p className="text-xs text-slate-400 leading-5">{isAr ? book.subtitleAr : book.subtitleEn}</p>
            <p className="text-[10px] text-slate-500">{book.totalPages} {isAr ? 'صفحة مسجلة' : 'indexed pages'} · {book.edition}</p>
            <button type="button" onClick={() => navigateToCompanionTextbook(book.id, 1, () => onOpenHash('#academy/learn/encyclopedia'))} className="rounded-lg bg-amber-500 px-3 py-2 text-xs font-black text-slate-950">{isAr ? 'افتح الكتاب' : 'Open textbook'}</button>
          </article>)}</div>
          {courses.length > 0 && <div className="space-y-2"><h3 className="text-sm font-black text-white">{isAr ? 'المقررات المرتبطة' : 'Linked courses'}</h3>
            {courses.map(course => <article key={course.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#29315b] bg-[#10132b] p-3">
              <div><h4 className="text-xs font-bold text-white">{isAr ? course.title.ar : course.title.en}</h4><p className="text-[10px] text-slate-500">{course.lessons.length} {isAr ? 'دروس' : 'lessons'}</p></div>
              <button type="button" onClick={() => navigateToCompanionCourse(course.id, () => onOpenHash('#academy/learn/courses'))} className="rounded-lg border border-cyan-500/40 px-3 py-2 text-xs font-bold text-cyan-200">{isAr ? 'افتح المقرر' : 'Open course'}</button>
            </article>)}</div>}
          {selectedBooks.length === 0 && courses.length === 0 && <p className="text-sm text-slate-400">{isAr ? 'لا توجد مراجع مربوطة بهذا التخصص بعد.' : 'No references are linked to this discipline yet.'}</p>}
        </section>;
      })()}

      {area === 'labs' && (() => {
        const labs = DISCIPLINE_LAB_LINKS[discipline.id] || [];
        return <section className="space-y-3" aria-label={isAr ? 'المعامل والمحاكيات' : 'Labs and simulators'}>
          <p className="text-xs leading-6 text-slate-400">{isAr ? 'المعامل مرتبطة بالتخصص، مع توضيح هدف كل معمل. المحاكاة تدريب تعليمي ولا تحل محل التدريب العملي والإشراف المؤهل.' : 'Labs are grouped by discipline and show their learning purpose. Simulation is educational and does not replace supervised hands-on training.'}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">{labs.map(lab => <article key={lab.tab} className="rounded-xl border border-[#29315b] bg-[#10132b] p-4 flex items-center justify-between gap-3">
            <div className="min-w-0"><h4 className="text-sm font-bold text-white">{isAr ? lab.titleAr : lab.titleEn}</h4><p className="mt-1 text-xs text-slate-400">{isAr ? lab.purposeAr : lab.purposeEn}</p></div>
            <button type="button" onClick={() => onOpenHash(`#academy/practice/${lab.tab}`)} className="shrink-0 rounded-lg bg-cyan-500 px-3 py-2 text-xs font-black text-slate-950">{isAr ? 'افتح المعمل' : 'Open lab'}</button>
          </article>)}</div>
        </section>;
      })()}

      {area === 'exams' && <section aria-label={isAr ? 'اختبارات التخصص' : 'Discipline exams'} className="space-y-3">
        <div className="rounded-xl border border-[#29315b] bg-[#10132b] p-4"><h3 className="text-sm font-black text-white">{isAr ? 'اختبارات هذا التخصص فقط' : 'Assessments for this discipline only'}</h3>
          <p className="mt-1 text-xs leading-6 text-slate-400">{isAr ? 'تم ضبط بنك الأسئلة على التخصص الحالي؛ يمكنك اختيار اختبار الوحدة أو مراجعة شرح الإجابة بعد كل محاولة.' : 'The question bank is filtered to the current discipline. Choose a module assessment and review the rationale after each attempt.'}</p></div>
        <CompetencyObjectivesCard language={language} disciplineId={discipline.id} onOpenHash={onOpenHash} />
        <CurriculumQuizEngine language={language} initialDisciplineId={discipline.id} onNavigateToDiscipline={() => onOpenHash(disciplineHash(discipline.id, 'study'))} />
      </section>}

    </div>
  );
};
