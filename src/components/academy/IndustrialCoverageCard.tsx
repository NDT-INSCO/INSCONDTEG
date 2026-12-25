import React from 'react';
import { BookOpen, CheckCircle2, ClipboardCheck, FlaskConical, Layers, Lock, Radar, ShieldAlert, Star } from 'lucide-react';
import type { Language } from '../../types';
import {
  INDUSTRIAL_COVERAGE_MAP_ID,
  industrialCoverageForDiscipline,
  type IndustrialCoverageEntry,
} from '../../data/industrialCoverageMap';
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

interface IndustrialCoverageCardProps {
  language: Language;
  disciplineId: string;
  onOpenHash: (hash: string) => void;
}

/**
 * بطاقة تعميق التخصص الصناعي — تظهر في تبويب «الدراسة والشرح» بصفحة التخصص
 * للتخصصات الخمسة الصناعية: مسار الدراسة القائم بمرجع واحد، وما يغطيه،
 * وفجواته المعلنة، وحدوده — بلا ادعاء تغطية غير موجودة.
 */
export const IndustrialCoverageCard: React.FC<IndustrialCoverageCardProps> = ({ language, disciplineId, onOpenHash }) => {
  const isAr = language === 'ar';
  const entry: IndustrialCoverageEntry | undefined = industrialCoverageForDiscipline(disciplineId);
  if (!entry) return null;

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
      data-testid={`industrial-coverage-${entry.disciplineId}`}
      data-coverage-id={INDUSTRIAL_COVERAGE_MAP_ID}
      aria-label={isAr ? 'مسار تعميق التخصص' : 'Specialty deepening path'}
      className="rounded-xl border border-violet-400/25 bg-[#0b0d1e] p-3.5 space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Radar className="w-4 h-4 text-violet-300" aria-hidden="true" />
          <h4 className="text-xs font-black text-violet-200">
            {isAr ? 'مسار التعميق — الموارد القائمة والفجوات المعلنة' : 'Deepening path — existing resources and declared gaps'}
          </h4>
        </div>
        <span className="rounded-md border border-amber-400/40 px-2 py-0.5 text-[10px] font-bold text-amber-300">
          {isAr ? 'جزئي — مسار قائم وفجوات معلنة' : 'Partial — existing path, declared gaps'}
        </span>
      </div>

      <p className="text-[11px] leading-6 text-slate-300">{local({ ar: entry.scopeAr, en: entry.scopeEn })}</p>

      <div>
        <p className="mb-1.5 text-[10px] font-mono uppercase tracking-wider text-cyan-400">{isAr ? 'مسار الدراسة القائم' : 'Existing study path'}</p>
        <div className="flex flex-wrap gap-1.5">
          {entry.studyPath.map((link, index) => {
            const Icon = LINK_ICON[link.kind];
            const gated = link.gatedRegisterId
              ?? (link.kind === 'book' && link.pageNumber !== undefined ? reviewEntryFor(link.id, link.pageNumber)?.id : undefined);
            return (
              <button
                key={`${entry.id}-${index}`}
                type="button"
                onClick={() => openLink(link)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-start text-[11px] font-semibold transition cursor-pointer ${link.canonical ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-100 hover:border-cyan-300' : 'border-[#303961] bg-[#10132b] text-slate-300 hover:border-slate-400'}`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isAr ? link.labelAr : link.labelEn}</span>
                {link.canonical && (
                  <span className="inline-flex items-center gap-0.5 rounded bg-cyan-400/20 px-1.5 py-0.5 text-[9px] font-black text-cyan-200">
                    <Star className="w-3 h-3" aria-hidden="true" />{isAr ? 'مرجع رئيسي' : 'canonical'}
                  </span>
                )}
                {gated && (
                  <span data-testid="industrial-gated-link" className="inline-flex items-center gap-0.5 rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-black text-red-200">
                    <Lock className="w-3 h-3" aria-hidden="true" />{isAr ? 'محجوز للمراجعة الفنية' : 'review-blocked'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-2 md:grid-cols-2">
        <div className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 p-2.5">
          <p className="mb-1 text-[10px] font-black text-emerald-300">{isAr ? 'يغطيه المسار الحالي' : 'What the current path covers'}</p>
          <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
            {(isAr ? entry.coveredAr : entry.coveredEn).map((item) => (
              <li key={item} className="flex gap-1.5"><span aria-hidden="true" className="text-emerald-400">✓</span><span>{item}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-amber-400/20 bg-amber-400/5 p-2.5">
          <p className="mb-1 text-[10px] font-black text-amber-300">{isAr ? 'الفجوات المعلنة (مخططة)' : 'Declared gaps (planned)'}</p>
          <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
            {(isAr ? entry.gapsAr : entry.gapsEn).map((item) => (
              <li key={item} className="flex gap-1.5"><span aria-hidden="true" className="text-amber-400">◆</span><span>{item}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-[10px] leading-5 text-slate-500">
        <strong className="text-slate-400">{isAr ? 'المصادر الحاكمة: ' : 'Governing sources: '}</strong>
        {entry.sources.map((source) => source.ref).join(' · ')}
      </p>
      <p className="flex items-start gap-1.5 text-[10px] leading-5 text-amber-200/80">
        <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-300" aria-hidden="true" />
        <span><strong>{isAr ? 'الشروط والحدود: ' : 'Conditions & limits: '}</strong>{local({ ar: entry.limitsAr, en: entry.limitsEn })}</span>
      </p>
    </section>
  );
};
