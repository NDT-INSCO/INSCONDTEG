import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Layers,
  Lock,
  Radar,
  ShieldAlert,
  Star,
} from 'lucide-react';
import type { Language } from '../../types';
import {
  METHOD_COVERAGE_MAP,
  METHOD_COVERAGE_MAP_LIMITS,
  methodCoverageSummary,
  type MethodCoverageEntry,
  type MethodPathLink,
  type MethodPathLinkKind,
} from '../../data/methodCoverageMap';
import { reviewEntryFor } from '../../data/academicReviewRegister';

export interface MethodCoverageMapViewProps {
  language: Language;
  onOpenTextbook?: (bookId: string, pageNumber?: number) => void;
  onOpenCourse?: (courseId: string) => void;
  onOpenKnowledge?: (lessonId: string) => void;
  onOpenLab?: () => void;
  onOpenPractical?: (taskId: string) => void;
}

const LINK_ICON: Record<MethodPathLinkKind, React.ElementType> = {
  book: BookOpen,
  'nde-ed': Layers,
  knowledge: Layers,
  simulator: FlaskConical,
  quiz: CheckCircle2,
  practical: ClipboardCheck,
};

/**
 * خريطة تعميق تغطية الطرق — تعيد هيكلة تبويب «الطرق» القائم بدل الاكتفاء
 * ببطاقات اسمية: لكل طريقة مسارها القائم وفجواتها المعلنة وحدودها.
 */
export const MethodCoverageMapView: React.FC<MethodCoverageMapViewProps> = ({
  language,
  onOpenTextbook,
  onOpenCourse,
  onOpenKnowledge,
  onOpenLab,
  onOpenPractical,
}) => {
  const isAr = language === 'ar';
  const local = (value: { ar: string; en: string }) => (isAr ? value.ar : value.en);
  const summary = methodCoverageSummary();

  const openLink = (link: MethodPathLink) => {
    if (link.kind === 'book' && onOpenTextbook) onOpenTextbook(link.id, link.pageNumber);
    else if (link.kind === 'nde-ed' && onOpenCourse) onOpenCourse(link.id);
    else if (link.kind === 'knowledge' && onOpenKnowledge) onOpenKnowledge(link.id);
    else if (link.kind === 'simulator' && onOpenLab) onOpenLab();
    else if (link.kind === 'practical' && onOpenPractical) onOpenPractical(link.id);
    else if (link.kind === 'quiz' && onOpenKnowledge) onOpenKnowledge(link.id.split(':')[1] ?? '');
  };

  const renderCard = (entry: MethodCoverageEntry) => {
    const isMissing = entry.status === 'missing';
    return (
      <article
        key={entry.id}
        data-testid={`method-coverage-${entry.id}`}
        className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${isMissing ? 'border-slate-600/60 bg-[#0d1020]' : 'border-[#29315b] bg-[#10132b]'}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-12 items-center justify-center rounded-lg border border-amber-500/30 bg-amber-500/15 font-mono text-xs font-black text-amber-300">
              {entry.code}
            </span>
            <h4 className="text-sm font-black text-white">{isAr ? entry.nameAr : entry.nameEn}</h4>
          </div>
          <span
            data-testid={`method-status-${entry.id}`}
            className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${isMissing ? 'border-slate-500/60 text-slate-300' : 'border-amber-400/40 text-amber-300'}`}
          >
            {isAr ? (isMissing ? 'ناقص — لا مورد قائم' : 'جزئي — مسار قائم وفجوات معلنة') : (isMissing ? 'Missing — no existing resource' : 'Partial — existing path, declared gaps')}
          </span>
        </div>

        <p className="text-xs leading-6 text-slate-300">{isAr ? entry.scopeAr : entry.scopeEn}</p>

        {entry.studyPath.length > 0 && (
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
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-start text-[11px] font-semibold transition cursor-pointer ${link.canonical ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-100 hover:border-cyan-300' : 'border-[#303961] bg-[#0b0d1e] text-slate-300 hover:border-slate-400'}`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{isAr ? link.labelAr : link.labelEn}</span>
                    {link.canonical && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-cyan-400/20 px-1.5 py-0.5 text-[9px] font-black text-cyan-200">
                        <Star className="w-3 h-3" aria-hidden="true" />{isAr ? 'مرجع رئيسي' : 'canonical'}
                      </span>
                    )}
                    {gated && (
                      <span data-testid="method-gated-link" className="inline-flex items-center gap-0.5 rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-black text-red-200">
                        <Lock className="w-3 h-3" aria-hidden="true" />{isAr ? 'محجوز للمراجعة الفنية' : 'review-blocked'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid gap-2 sm:grid-cols-2">
          {entry.coveredAr.length > 0 && (
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-3">
              <p className="mb-1 text-[10px] font-black text-emerald-300">{isAr ? 'يغطيه المسار الحالي' : 'What the current path covers'}</p>
              <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
                {(isAr ? entry.coveredAr : entry.coveredEn).map((item) => (
                  <li key={item} className="flex gap-1.5"><span aria-hidden="true" className="text-emerald-400">✓</span><span>{item}</span></li>
                ))}
              </ul>
            </div>
          )}
          <div className={`rounded-xl border border-amber-400/20 bg-amber-400/5 p-3 ${entry.coveredAr.length === 0 ? 'sm:col-span-2' : ''}`}>
            <p className="mb-1 text-[10px] font-black text-amber-300">{isAr ? 'الفجوات المعلنة (مخططة — غير مقدَّمة كموجود)' : 'Declared gaps (planned — never presented as existing)'}</p>
            <ul className="space-y-1 text-[11px] leading-5 text-slate-300">
              {(isAr ? entry.gapsAr : entry.gapsEn).map((item) => (
                <li key={item} className="flex gap-1.5"><span aria-hidden="true" className="text-amber-400">◆</span><span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>

        {isMissing && (entry.guidanceAr || entry.guidanceEn) && (
          <p data-testid={`method-guidance-${entry.id}`} className="rounded-xl border border-slate-600/50 bg-slate-800/40 p-3 text-[11px] leading-6 text-slate-300">
            <strong className="text-slate-200">{isAr ? 'ماذا تفعل الآن: ' : 'What to do now: '}</strong>
            {isAr ? entry.guidanceAr : entry.guidanceEn}
          </p>
        )}

        <p className="text-[10px] leading-5 text-slate-500">
          <strong className="text-slate-400">{isAr ? 'المصادر الحاكمة: ' : 'Governing sources: '}</strong>
          {entry.sources.map((source) => source.ref).join(' · ')}
        </p>
        <p className="text-[10px] leading-5 text-slate-500">
          <strong className="text-slate-400">{isAr ? 'الشروط والحدود: ' : 'Conditions & limits: '}</strong>
          {isAr ? entry.limitsAr : entry.limitsEn}
        </p>
      </article>
    );
  };

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} data-testid="method-coverage-map" className="space-y-5">
      <header className="rounded-3xl border border-violet-400/25 bg-gradient-to-br from-[#171236] via-[#0b1028] to-[#060812] p-5 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-violet-300">
          <Radar className="w-4 h-4" aria-hidden="true" />
          {isAr ? 'المرحلة 3 · تعميق تغطية الطرق' : 'Phase 3 · deepening method coverage'}
        </div>
        <h3 className="mt-4 text-xl font-black text-white sm:text-2xl">
          {isAr ? 'خريطة تغطية طرق الفحص الخمس عشرة' : 'Coverage map of the fifteen inspection methods'}
        </h3>
        <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-300">
          {isAr
            ? 'لكل طريقة: نطاقها المشروط، ومسار دراستها القائم بمرجع واحد، وما يغطيه فعلاً، وفجواتها المعلنة بصدق — بدون ادعاء تغطية غير موجودة.'
            : 'For each method: its conditional scope, its existing study path with one canonical reference, what it actually covers, and its honestly declared gaps — never claiming coverage that does not exist.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-200">
          <span className="rounded-lg border border-[#303961] px-3 py-1.5">{summary.total} {isAr ? 'طريقة' : 'methods'}</span>
          <span className="rounded-lg border border-[#303961] px-3 py-1.5">{summary.conventional} {isAr ? 'تقليدية' : 'conventional'}</span>
          <span className="rounded-lg border border-[#303961] px-3 py-1.5">{summary.advanced} {isAr ? 'متقدمة ومستقلة' : 'advanced & standalone'}</span>
          <span className="rounded-lg border border-amber-400/30 px-3 py-1.5 text-amber-300">{summary.partial} {isAr ? 'جزئي' : 'partial'}</span>
          <span className="rounded-lg border border-slate-500/50 px-3 py-1.5">{summary.missing} {isAr ? 'ناقص' : 'missing'}</span>
          <span className="rounded-lg border border-cyan-400/30 px-3 py-1.5 text-cyan-300">{summary.existingLinks} {isAr ? 'مورداً قائماً مربوطاً' : 'existing resources linked'}</span>
          <span className="rounded-lg border border-[#303961] px-3 py-1.5">{summary.declaredGaps} {isAr ? 'فجوة معلنة' : 'declared gaps'}</span>
        </div>
      </header>

      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-4 text-xs leading-6 text-amber-100/90 flex gap-2" data-testid="method-coverage-limits">
        <ShieldAlert className="w-5 h-5 shrink-0 text-amber-300" aria-hidden="true" />
        <p><strong className="text-amber-200">{isAr ? 'حدود الخريطة: ' : 'Map limits: '}</strong>{local(METHOD_COVERAGE_MAP_LIMITS)}</p>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-black text-white">{isAr ? 'الطرق التقليدية الست' : 'The six conventional methods'}</h4>
        {METHOD_COVERAGE_MAP.filter((entry) => entry.group === 'conventional').map(renderCard)}
      </div>
      <div className="space-y-3">
        <h4 className="text-sm font-black text-white">{isAr ? 'الطرق المتقدمة والمستقلة التسع' : 'The nine advanced & standalone methods'}</h4>
        {METHOD_COVERAGE_MAP.filter((entry) => entry.group === 'advanced').map(renderCard)}
      </div>
    </section>
  );
};
