import React from 'react';
import { BookOpen, GraduationCap, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Language } from '../../types';
import { getCompanionLessonForPractice } from '../../data/simulatorLessonAlignment';
import { navigateToCompanionTextbook } from '../../utils/labLessonBridge';

interface SimulatorLessonCompanionBarProps {
  language: Language;
  practiceKey: string;
  onOpenTextbook?: (bookId: string, pageNumber: number) => void;
  onOpenDiscipline?: (disciplineId: string) => void;
  className?: string;
}

export const SimulatorLessonCompanionBar: React.FC<SimulatorLessonCompanionBarProps> = ({
  language,
  practiceKey,
  onOpenTextbook,
  onOpenDiscipline,
  className = '',
}) => {
  const isAr = language === 'ar';
  const refLesson = getCompanionLessonForPractice(practiceKey);

  const handleOpenBook = () => {
    navigateToCompanionTextbook(refLesson.bookId, refLesson.pageNumber, onOpenTextbook);
  };

  const handleOpenDiscipline = () => {
    if (onOpenDiscipline) {
      onOpenDiscipline(refLesson.disciplineId);
      return;
    }
    if (typeof window !== 'undefined') {
      window.location.hash = `#academy/disciplines/${refLesson.disciplineId}`;
    }
  };

  return (
    <aside
      data-testid="simulator-lesson-companion-bar"
      data-practice-key={practiceKey}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`rounded-xl border border-amber-500/35 bg-[#0b1228] px-4 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 ${className}`}
    >
      <div className="min-w-0 flex items-start gap-2.5">
        <span
          className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-amber-400/40 bg-amber-500/15 text-amber-300"
          aria-hidden="true"
        >
          <BookOpen className="h-4 w-4 shrink-0" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-amber-300 font-bold">
            <span>{isAr ? 'الدرس النظري المرافق لهذا المحاكي' : 'Companion Theory Lesson'}</span>
            <span className="text-slate-500">·</span>
            <span>
              {isAr ? refLesson.bookTitleAr : refLesson.bookTitleEn}{' '}
              ({isAr ? `ص ${refLesson.pageNumber}` : `p.${refLesson.pageNumber}`})
            </span>
          </div>
          <p className="text-xs sm:text-sm font-black text-white leading-snug">
            {isAr ? refLesson.lessonTitleAr : refLesson.lessonTitleEn}
          </p>
          <p className="text-[11px] text-slate-300 leading-relaxed">
            {isAr ? refLesson.summaryAr : refLesson.summaryEn}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          data-testid="companion-open-textbook-btn"
          onClick={handleOpenBook}
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 px-3 py-2 text-xs font-black text-slate-950 transition cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{isAr ? `اقرأ الدرس (ص ${refLesson.pageNumber})` : `Read Lesson (p.${refLesson.pageNumber})`}</span>
          {isAr ? (
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          data-testid="companion-open-discipline-btn"
          onClick={handleOpenDiscipline}
          className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 hover:bg-sky-500/20 px-3 py-2 text-xs font-bold text-sky-200 transition cursor-pointer"
        >
          <GraduationCap className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{isAr ? 'صفحة التخصص' : 'Discipline Path'}</span>
        </button>
      </div>
    </aside>
  );
};
