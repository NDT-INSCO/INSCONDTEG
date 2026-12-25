import React, { useMemo } from 'react';
import {
  Atom,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  Landmark,
  Layers,
  Lock,
  Ruler,
  ShieldAlert,
  Star,
} from 'lucide-react';
import type { Language } from '../../types';
import {
  DISCIPLINE_FOUNDATION_MAP,
  FOUNDATIONS_LIMITS,
  FOUNDATION_UNITS,
  PROPERTY_METHOD_MATRIX,
  foundationUnitById,
  foundationsCoverageSummary,
  type FoundationCoverage,
  type FoundationLink,
  type FoundationLinkKind,
} from '../../data/foundationsCurriculum';
import { ENGINEERING_DISCIPLINES } from '../../data/academyCurriculum';
import { reviewEntryFor } from '../../data/academicReviewRegister';
import { disciplineHash } from '../../utils/portalRoutes';

export interface FoundationsCurriculumViewProps {
  language: Language;
  onOpenTextbook?: (bookId: string, pageNumber?: number) => void;
  onOpenCourse?: (courseId: string) => void;
  onOpenKnowledge?: (lessonId: string) => void;
  onOpenLab?: () => void;
  onOpenUniversity?: (departmentId: string) => void;
  onOpenHash?: (hash: string) => void;
}

const COVERAGE_LABEL: Record<FoundationCoverage, { ar: string; en: string; className: string }> = {
  covered: { ar: 'مغطى بمورد قائم', en: 'Covered by existing resource', className: 'border-emerald-400/40 text-emerald-300' },
  partial: { ar: 'جزئي — والمخطط معلَّم', en: 'Partial — planned items marked', className: 'border-amber-400/40 text-amber-300' },
  planned: { ar: 'مخطط — لا مورد قائم بعد', en: 'Planned — no existing resource yet', className: 'border-slate-500/50 text-slate-300' },
};

const LINK_ICON: Record<FoundationLinkKind, React.ElementType> = {
  book: BookOpen,
  'nde-ed': ClipboardList,
  knowledge: Layers,
  simulator: FlaskConical,
  quiz: CheckCircle2,
  university: Landmark,
};

/**
 * المقرر المركزي للعلوم الأساسية الستة.
 *
 * These cards organise existing resources only — no new pages, books or
 * simulators are created here, and blocked review-gate pages always render
 * with their block badge so the curriculum never presents them as approved.
 */
export const FoundationsCurriculumView: React.FC<FoundationsCurriculumViewProps> = ({
  language,
  onOpenTextbook,
  onOpenCourse,
  onOpenKnowledge,
  onOpenLab,
  onOpenUniversity,
  onOpenHash,
}) => {
  const isAr = language === 'ar';
  const local = (value: { ar: string; en: string }) => (isAr ? value.ar : value.en);
  const summary = useMemo(() => foundationsCoverageSummary(), []);

  const openLink = (link: FoundationLink) => {
    if (link.kind === 'book' && onOpenTextbook) onOpenTextbook(link.id, link.pageNumber);
    else if (link.kind === 'nde-ed' && onOpenCourse) onOpenCourse(link.id);
    else if (link.kind === 'knowledge' && onOpenKnowledge) onOpenKnowledge(link.id);
    else if (link.kind === 'simulator' && onOpenLab) onOpenLab();
    else if (link.kind === 'university' && onOpenUniversity) onOpenUniversity(link.id);
  };

  return (
    <section dir={isAr ? 'rtl' : 'ltr'} data-testid="foundations-curriculum" className="space-y-5">
      <header className="rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-[#0d1b3d] via-[#0b1028] to-[#060812] p-5 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-cyan-300">
          <Atom className="w-4 h-4" aria-hidden="true" />
          {isAr ? 'المرحلة التأسيسية · تسبق التخصصات الثمانية' : 'Foundation stage · precedes the eight specialties'}
        </div>
        <h2 className="mt-4 text-2xl font-black text-white sm:text-3xl">
          {isAr ? 'المقرر المركزي للعلوم الهندسية وعلوم المواد للتفتيش' : 'Central curriculum: engineering & materials science for inspection'}
        </h2>
        <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-300">
          {isAr
            ? 'ستة مسارات تأسيسية متدرجة ترتبط بها المناهج الثمانية: كل مفهوم له مرجع علمي واحد من موارد الموقع القائمة، والبقية تشير إليه ولا تعيد شرحه.'
            : 'Six graded foundation tracks the eight specialties link to: every concept has one scientific reference among the site’s existing resources; everything else points to it instead of re-explaining it.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-200">
          <span className="rounded-lg border border-[#303961] px-3 py-1.5">{summary.units} {isAr ? 'مسارات تأسيسية' : 'foundation tracks'}</span>
          <span className="rounded-lg border border-[#303961] px-3 py-1.5">{summary.modules} {isAr ? 'وحدة' : 'units'}</span>
          <span className="rounded-lg border border-emerald-400/30 px-3 py-1.5 text-emerald-300">{summary.covered} {isAr ? 'مغطى' : 'covered'}</span>
          <span className="rounded-lg border border-amber-400/30 px-3 py-1.5 text-amber-300">{summary.partial} {isAr ? 'جزئي' : 'partial'}</span>
          <span className="rounded-lg border border-slate-500/50 px-3 py-1.5">{summary.planned} {isAr ? 'مخطط' : 'planned'}</span>
        </div>
      </header>

      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-4 text-xs leading-6 text-amber-100/90 flex gap-2" data-testid="foundations-limits">
        <ShieldAlert className="w-5 h-5 shrink-0 text-amber-300" aria-hidden="true" />
        <p><strong className="text-amber-200">{isAr ? 'حدود المقرر: ' : 'Curriculum limits: '}</strong>{local(FOUNDATIONS_LIMITS)}</p>
      </div>

      {onOpenHash && (
        <nav aria-label={isAr ? 'التخصصات الثمانية المرتبطة' : 'The eight linked specialties'} className="flex flex-wrap items-center gap-1.5" data-testid="foundations-discipline-links">
          <span className="me-1 text-[11px] font-bold text-slate-400">{isAr ? 'أساسيات تخصصك:' : 'Foundations for your specialty:'}</span>
          {ENGINEERING_DISCIPLINES.map((discipline) => (
            <button
              key={discipline.id}
              type="button"
              onClick={() => onOpenHash(disciplineHash(discipline.id))}
              className="rounded-lg border border-[#212752] bg-[#10132b] px-2.5 py-1 text-[11px] font-bold text-slate-300 transition hover:border-cyan-400/50 hover:text-white cursor-pointer"
            >
              {isAr ? discipline.titleAr : discipline.titleEn}
            </button>
          ))}
        </nav>
      )}

      <div className="space-y-4">
        {FOUNDATION_UNITS.map((unit) => (
          <article key={unit.id} data-testid={`foundation-unit-${unit.id}`} className="rounded-2xl border border-[#29315b] bg-[#10132b] p-4 sm:p-5 space-y-4">
            <div>
              <p className="text-[11px] font-mono text-cyan-300" dir={isAr ? 'rtl' : 'ltr'}>{local({ ar: unit.pathwayAr, en: unit.pathwayEn })}</p>
              <h3 className="mt-1 text-lg font-black text-white">{local({ ar: unit.titleAr, en: unit.titleEn })}</h3>
              <p className="mt-1 text-xs leading-6 text-slate-300">{local({ ar: unit.goalAr, en: unit.goalEn })}</p>
              <p className="mt-2 text-[10px] text-slate-500">
                {isAr ? 'المصادر الحاكمة: ' : 'Governing sources: '}
                {unit.sources.map((source) => source.ref).join(' · ')}
              </p>
            </div>

            <div className="space-y-2.5">
              {unit.modules.map((module) => {
                const coverage = COVERAGE_LABEL[module.coverage];
                return (
                  <div key={module.id} data-testid={`foundation-module-${module.id}`} className="rounded-xl border border-[#212752] bg-[#0b0d1e] p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-white">{isAr ? module.titleAr : module.titleEn}</h4>
                      <span className={`rounded-md border px-2 py-0.5 text-[10px] font-bold ${coverage.className}`}>{isAr ? coverage.ar : coverage.en}</span>
                    </div>
                    <p className="text-xs leading-6 text-slate-300">{isAr ? module.purposeAr : module.purposeEn}</p>
                    <ul className="space-y-0.5 text-[11px] text-slate-400">
                      {(isAr ? module.outcomesAr : module.outcomesEn).map((outcome) => (
                        <li key={outcome} className="flex gap-1.5"><span aria-hidden="true">◆</span><span>{outcome}</span></li>
                      ))}
                    </ul>
                    {module.links.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {module.links.map((link, index) => {
                          const Icon = LINK_ICON[link.kind];
                          const gated = link.gatedRegisterId
                            ?? (link.kind === 'book' && link.pageNumber !== undefined
                              ? reviewEntryFor(link.id, link.pageNumber)?.id
                              : undefined);
                          return (
                            <button
                              key={`${module.id}-${index}`}
                              type="button"
                              onClick={() => openLink(link)}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${link.canonical ? 'border-cyan-400/50 bg-cyan-400/10 text-cyan-100 hover:border-cyan-300' : 'border-[#303961] bg-[#10132b] text-slate-300 hover:border-slate-400'}`}
                            >
                              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>{isAr ? link.labelAr : link.labelEn}</span>
                              {link.canonical && (
                                <span className="inline-flex items-center gap-0.5 rounded bg-cyan-400/20 px-1.5 py-0.5 text-[9px] font-black text-cyan-200">
                                  <Star className="w-3 h-3" aria-hidden="true" />{isAr ? 'مرجع رئيسي' : 'canonical'}
                                </span>
                              )}
                              {gated && (
                                <span data-testid="foundation-gated-link" className="inline-flex items-center gap-0.5 rounded bg-red-500/20 px-1.5 py-0.5 text-[9px] font-black text-red-200">
                                  <Lock className="w-3 h-3" aria-hidden="true" />{isAr ? 'محجوز للمراجعة الفنية' : 'review-blocked'}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                    {module.embeddedReference === 'property-method-matrix' && (
                      <p className="text-[11px] font-semibold text-cyan-200">
                        {isAr ? 'المرجع مدمج أدناه: جدول «الخاصية ← الطريقة المناسبة».' : 'Reference embedded below: the property → suitable-method matrix.'}
                      </p>
                    )}
                    {module.coverage === 'planned' && (module.noteAr || module.noteEn) && (
                      <p className="rounded-lg border border-slate-600/50 bg-slate-800/40 p-2 text-[11px] leading-5 text-slate-300">
                        {isAr ? module.noteAr : module.noteEn}
                      </p>
                    )}
                    {module.coverage === 'partial' && (module.noteAr || module.noteEn) && (
                      <p className="text-[11px] leading-5 text-amber-200/80">{isAr ? module.noteAr : module.noteEn}</p>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="text-[10px] leading-5 text-slate-500">
              <strong className="text-slate-400">{isAr ? 'حدود المسار: ' : 'Track limits: '}</strong>
              {local({ ar: unit.limitsAr, en: unit.limitsEn })}
            </p>
          </article>
        ))}
      </div>

      <section data-testid="property-method-matrix" aria-label={isAr ? 'مصفوفة الخاصية والطريقة' : 'Property to method matrix'} className="rounded-2xl border border-cyan-400/25 bg-[#0b0d1e] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Ruler className="w-4 h-4 text-cyan-300" aria-hidden="true" />
          <h3 className="text-base font-black text-white">{isAr ? 'جدول «الخاصية ← الطريقة المناسبة» — مرجع تصميم الفحص' : 'Property → suitable-method matrix — the inspection design reference'}</h3>
        </div>
        <p className="text-[11px] leading-5 text-slate-400">
          {isAr
            ? 'أداة تصميم تعليمية مشروطة: الاختيار النهائي يجمع الكود والإجراء المعتمد والمادة والهندسة وإمكانية الوصول، ولا يتضمن الجدول أي حدود قبول.'
            : 'A conditional educational design tool: final selection combines the code, approved procedure, material, geometry and access, and the matrix carries no acceptance limits.'}
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-start text-[11px]">
            <thead>
              <tr className="border-b border-[#29315b] text-slate-400">
                <th className="py-2 pe-3 text-start font-bold">{isAr ? 'الخاصية / الظاهرة' : 'Property / phenomenon'}</th>
                <th className="py-2 pe-3 text-start font-bold">{isAr ? 'الطرق المناسبة' : 'Suitable methods'}</th>
                <th className="py-2 pe-3 text-start font-bold">{isAr ? 'المبرر' : 'Rationale'}</th>
                <th className="py-2 text-start font-bold">{isAr ? 'شروط وحدود' : 'Conditions & limits'}</th>
              </tr>
            </thead>
            <tbody>
              {PROPERTY_METHOD_MATRIX.map((row) => (
                <tr key={row.id} data-testid={`property-method-row-${row.id}`} className="border-b border-[#161b3d] align-top">
                  <td className="py-2.5 pe-3 font-semibold text-white">{isAr ? row.propertyAr : row.propertyEn}</td>
                  <td className="py-2.5 pe-3">
                    <span className="flex flex-wrap gap-1">
                      {row.methods.map((method) => (
                        <span key={method} className="rounded bg-cyan-400/15 border border-cyan-400/30 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200">{method}</span>
                      ))}
                    </span>
                  </td>
                  <td className="py-2.5 pe-3 leading-5 text-slate-300">{isAr ? row.rationaleAr : row.rationaleEn}</td>
                  <td className="py-2.5 leading-5 text-amber-200/80">{isAr ? row.limitsAr : row.limitsEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
};

/** عدد وحدات كل تخصص — يُستخدم في شارة صفحة التخصص. */
export function disciplineFoundationCount(disciplineId: string): number {
  return (DISCIPLINE_FOUNDATION_MAP[disciplineId] ?? []).filter((link) => foundationUnitById(link.unitId)).length;
}
