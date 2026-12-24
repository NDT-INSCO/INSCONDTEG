import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Compass,
  FlaskConical,
  GraduationCap,
  HelpCircle,
  Layers,
  Library,
  RotateCcw,
  Search,
  ShieldCheck,
  Target,
} from 'lucide-react';
import type { Language } from '../../types';
import { FormulaDisplay } from '../FormulaDisplay';
import {
  ACADEMIC_AUDIT_STATS,
  ACADEMIC_BOOK_ENRICHMENTS,
  UNIVERSITY_CORE_REFERENCES,
  type AcademicBookEnrichment,
} from '../../data/academicEnrichment';
import { NDT_TEXTBOOK_MANIFEST } from '../../data/ndeTextbookManifest';

type CompanionTab = 'syllabus' | 'math' | 'problems' | 'lab' | 'standards' | 'glossary';

const ACADEMIC_PROGRESS_KEY = 'insco_academic_progress_v1';

interface BookAcademicProgress {
  solvedProblems: number[];
  examSelections: Record<number, number>;
  openExamDone: number[];
}

const EMPTY_BOOK_PROGRESS: BookAcademicProgress = {
  solvedProblems: [],
  examSelections: {},
  openExamDone: [],
};

function readAllAcademicProgress(): Record<string, BookAcademicProgress> {
  try {
    const raw = localStorage.getItem(ACADEMIC_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function readBookAcademicProgress(bookId: string): BookAcademicProgress {
  const entry = readAllAcademicProgress()[bookId];
  if (!entry) return { solvedProblems: [], examSelections: {}, openExamDone: [] };
  return {
    solvedProblems: Array.isArray(entry.solvedProblems) ? entry.solvedProblems : [],
    examSelections: entry.examSelections && typeof entry.examSelections === 'object' ? entry.examSelections : {},
    openExamDone: Array.isArray(entry.openExamDone) ? entry.openExamDone : [],
  };
}

function writeBookAcademicProgress(bookId: string, progress: BookAcademicProgress): void {
  try {
    const all = readAllAcademicProgress();
    all[bookId] = progress;
    localStorage.setItem(ACADEMIC_PROGRESS_KEY, JSON.stringify(all));
  } catch {
    // Ignore storage quota/availability errors
  }
}

function computeBookCompletionPct(enrichment: AcademicBookEnrichment, progress: BookAcademicProgress): number {
  const totalTasks = enrichment.practiceProblems.length + enrichment.examQuestions.length;
  if (totalTasks === 0) return 0;
  const solvedSet = new Set(progress.solvedProblems);
  const doneOpenSet = new Set(progress.openExamDone);
  let completed = solvedSet.size;
  enrichment.examQuestions.forEach((q, idx) => {
    if (q.type === 'mcq') {
      if (progress.examSelections[idx] !== undefined) completed += 1;
    } else if (doneOpenSet.has(idx)) {
      completed += 1;
    }
  });
  return Math.min(100, Math.round((completed / totalTasks) * 100));
}

interface AcademicAuditShelfBannerProps {
  language: Language;
  onOpenBookSyllabus: (bookId: string) => void;
}

export const AcademicAuditShelfBanner: React.FC<AcademicAuditShelfBannerProps> = ({
  language,
  onOpenBookSyllabus,
}) => {
  const isAr = language === 'ar';
  const [expanded, setExpanded] = useState(false);
  const [tierFilter, setTierFilter] = useState<'all' | 1 | 2 | 3>('all');

  const booksByTier = useMemo(() => {
    const entries = NDT_TEXTBOOK_MANIFEST.map((meta) => ({
      meta,
      enrichment: ACADEMIC_BOOK_ENRICHMENTS[meta.id],
    })).filter((item): item is { meta: typeof item.meta; enrichment: AcademicBookEnrichment } => Boolean(item.enrichment));

    if (tierFilter === 'all') return entries;
    return entries.filter((item) => item.enrichment.priorityTier === tierFilter);
  }, [tierFilter]);

  return (
    <section
      data-testid="academic-audit-shelf-banner"
      dir={isAr ? 'rtl' : 'ltr'}
      className="rounded-3xl border border-amber-500/30 bg-[#0b1026] overflow-hidden shadow-xl"
    >
      <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>
              {isAr
                ? 'برنامج التطوير الأكاديمي الجامعي للمكتبة (13 مرجعاً)'
                : 'University-Grade Academic Curriculum Expansion (13 Volumes)'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {isAr
              ? `أُضيف ملحق جامعي متكامل لكل كتاب يغطي ${ACADEMIC_AUDIT_STATS.totalDeepTopics} موضوعاً علمياً متقدماً، ${ACADEMIC_AUDIT_STATS.totalWorkedExamples} مثالاً محلولاً، ${ACADEMIC_AUDIT_STATS.totalPracticeProblems} مسألة تدريبية، معامل وتجارب، مشاريع تخرج، وبنك أسئلة بإجمالي ${ACADEMIC_AUDIT_STATS.totalTargetHours} ساعة دراسية مستهدفة.`
              : `Every volume now includes a university companion covering ${ACADEMIC_AUDIT_STATS.totalDeepTopics} deep topics, ${ACADEMIC_AUDIT_STATS.totalWorkedExamples} worked numerical examples, ${ACADEMIC_AUDIT_STATS.totalPracticeProblems} graded problems, lab protocols, capstones, and exam banks (${ACADEMIC_AUDIT_STATS.totalTargetHours} target study hours).`}
          </p>
        </div>

        <button
          type="button"
          data-testid="academic-audit-toggle-btn"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0"
        >
          <Library className="w-4 h-4" />
          <span>
            {expanded
              ? isAr ? 'إخفاء خطة التطوير والمراجع' : 'Hide Roadmap & References'
              : isAr ? 'استعراض مصفوفة التطوير والمراجع' : 'View Audit Matrix & References'}
          </span>
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {expanded && (
        <div
          data-testid="academic-audit-expanded-panel"
          className="border-t border-white/10 p-5 sm:p-6 space-y-6 bg-[#070b1d]"
        >
          {/* Priority Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { labelAr: 'المراجع المغطاة', labelEn: 'Volumes Covered', value: `${ACADEMIC_AUDIT_STATS.booksCovered} / 13` },
              { labelAr: 'الموضوعات العلمية المضافة', labelEn: 'Deep Topics Added', value: ACADEMIC_AUDIT_STATS.totalDeepTopics },
              { labelAr: 'أمثلة محلولة + مسائل', labelEn: 'Examples & Problems', value: ACADEMIC_AUDIT_STATS.totalWorkedExamples + ACADEMIC_AUDIT_STATS.totalPracticeProblems },
              { labelAr: 'المصطلحات وبنك الأسئلة', labelEn: 'Glossary & Exam Items', value: ACADEMIC_AUDIT_STATS.totalGlossaryTerms + ACADEMIC_AUDIT_STATS.totalExamQuestions },
            ].map((stat, idx) => (
              <div key={idx} className="rounded-xl border border-[#1f295c] bg-[#0d1230] p-3">
                <div className="text-[11px] text-slate-400">{isAr ? stat.labelAr : stat.labelEn}</div>
                <div className="text-lg font-black text-amber-300 font-mono mt-0.5">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Priority Filter */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-black text-white">
                {isAr ? 'أولويات تطوير الكتب (P1 – P3)' : 'Textbook Development Priorities (P1 – P3)'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', ar: 'الكل (13)', en: 'All (13)' },
                    { id: 1, ar: 'الأولوية 1: الطرق الأساسية', en: 'Priority 1: Core Methods' },
                    { id: 2, ar: 'الأولوية 2: متقدم ومواد ولحام', en: 'Priority 2: Advanced & API' },
                    { id: 3, ar: 'الأولوية 3: الجودة والطلاء', en: 'Priority 3: QA/QC & Coating' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={String(opt.id)}
                    type="button"
                    onClick={() => setTierFilter(opt.id)}
                    className={`px-3 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
                      tierFilter === opt.id
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-[#0e1435] border-[#25306b] text-slate-300 hover:border-amber-400/60'
                    }`}
                  >
                    {isAr ? opt.ar : opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#1f295c]">
              <table className="w-full text-xs text-start">
                <thead className="bg-[#0e1435] text-slate-300 border-b border-[#1f295c]">
                  <tr>
                    <th className="p-3 text-start font-bold">{isAr ? 'المرجع' : 'Volume'}</th>
                    <th className="p-3 text-start font-bold">{isAr ? 'الأولوية' : 'Priority'}</th>
                    <th className="p-3 text-start font-bold">{isAr ? 'الحجم الحالي / المستهدف' : 'Current / Target Hrs'}</th>
                    <th className="p-3 text-start font-bold">{isAr ? 'الموضوعات المضافة' : 'Topics Added'}</th>
                    <th className="p-3 text-start font-bold">{isAr ? 'الإنجاز' : 'Progress'}</th>
                    <th className="p-3 text-start font-bold">{isAr ? 'فتح الملحق' : 'Action'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a224d]">
                  {booksByTier.map(({ meta, enrichment }) => {
                    const pct = computeBookCompletionPct(enrichment, readBookAcademicProgress(meta.id));
                    return (
                    <tr key={meta.id} className="hover:bg-[#101638] transition">
                      <td className="p-3">
                        <div className="font-bold text-white">{isAr ? meta.titleAr : meta.titleEn}</div>
                        <div className="text-[11px] text-slate-400">{isAr ? enrichment.auditGapLabelAr : enrichment.auditGapLabelEn}</div>
                      </td>
                      <td className="p-3 font-mono font-bold">
                        <span
                          className={
                            enrichment.priorityTier === 1
                              ? 'text-rose-300'
                              : enrichment.priorityTier === 2
                              ? 'text-amber-300'
                              : 'text-sky-300'
                          }
                        >
                          P{enrichment.priorityTier}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-slate-300">
                        {meta.totalPages}p · {meta.estimatedHours}h → <span className="text-emerald-300 font-bold">{enrichment.targetStudyHours}h</span>
                      </td>
                      <td className="p-3 font-mono text-slate-200">{enrichment.deepTopics.length}</td>
                      <td className="p-3 font-mono font-bold text-emerald-300 tabular-nums">{pct}%</td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => onOpenBookSyllabus(meta.id)}
                          className="px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 hover:text-slate-950 border border-amber-400/40 text-amber-300 font-bold transition cursor-pointer whitespace-nowrap"
                        >
                          {isAr ? 'فتح المنهج الجامعي' : 'Open Syllabus'}
                        </button>
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Core University References + Technical Review Checklist */}
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#1f295c] bg-[#0b102a] p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-black text-white">
                <BookMarked className="w-4 h-4 text-sky-400" />
                <span>{isAr ? 'المراجع الجامعية القياسية الموصى بها' : 'Recommended University Core References'}</span>
              </div>
              <ul className="space-y-2 text-xs">
                {UNIVERSITY_CORE_REFERENCES.map((ref) => (
                  <li key={ref.title} className="border-b border-white/5 pb-2 last:border-b-0 last:pb-0">
                    <div className="font-bold text-slate-100">{ref.title}</div>
                    <div className="text-[11px] text-amber-300/90">{ref.authorOrBody}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{isAr ? ref.relevanceAr : ref.relevanceEn}</div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-black text-amber-200">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span>{isAr ? 'ضوابط المراجعة العلمية قبل الاعتماد الميداني' : 'Scientific Verification Checklist'}</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-200 leading-relaxed">
                {(isAr
                  ? [
                      'التحقق من كل معادلة ووحدة وافتراض هندسي (الوسط، السماكة، التردد).',
                      'مراجعة أرقام وإصدارات الأكواد (ASME / API / AWS / ISO) قبل أي قرار قبول.',
                      'تجنب العبارات المطلقة حول قدرة أي طريقة فحص على اكتشاف كل العيوب.',
                      'توضيح أن المراجع التعليمية لا تُغني عن مواصفة المشروع أو مراجعة Level III المختص.',
                    ]
                  : [
                      'Verify every equation, unit, and physical assumption (medium, thickness, frequency).',
                      'Check exact code edition numbers (ASME / API / AWS / ISO) before acceptance calls.',
                      'Avoid absolute claims about any method detecting 100% of discontinuities.',
                      'Treat educational editions as study aids—never substitutes for project specs or Level III review.',
                    ]
                ).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

interface AcademicCompanionPanelProps {
  bookId: string;
  bookTitle: string;
  language: Language;
  paperTheme: 'parchment' | 'studio-white' | 'midnight-ink';
}

export const AcademicCompanionPanel: React.FC<AcademicCompanionPanelProps> = ({
  bookId,
  bookTitle,
  language,
  paperTheme,
}) => {
  const isAr = language === 'ar';
  const data = ACADEMIC_BOOK_ENRICHMENTS[bookId];
  const [activeTab, setActiveTab] = useState<CompanionTab>('syllabus');
  const [topicFilter, setTopicFilter] = useState<'all' | 'core' | 'applied' | 'advanced'>('all');
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [progress, setProgress] = useState<BookAcademicProgress>(() => readBookAcademicProgress(bookId));

  const updateProgress = (updater: (prev: BookAcademicProgress) => BookAcademicProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      writeBookAcademicProgress(bookId, next);
      return next;
    });
  };

  React.useEffect(() => {
    setProgress(readBookAcademicProgress(bookId));
    setRevealedHints({});
    setRevealedSolutions({});
  }, [bookId]);

  const examSelections = progress.examSelections;

  const filteredGlossary = useMemo(() => {
    if (!data) return [];
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return data.glossary;
    return data.glossary.filter(
      (item) =>
        item.termEn.toLowerCase().includes(q) ||
        item.termAr.toLowerCase().includes(q) ||
        item.definitionAr.toLowerCase().includes(q) ||
        item.definitionEn.toLowerCase().includes(q)
    );
  }, [data, glossaryQuery]);

  if (!data) return null;

  const isLight = paperTheme === 'parchment' || paperTheme === 'studio-white';
  const cardCls = isLight
    ? 'bg-white/90 border-slate-300 text-slate-900'
    : 'bg-[#0b1029] border-[#212b63] text-slate-100';
  const mutedCls = isLight ? 'text-slate-600' : 'text-slate-400';
  const subCardCls = isLight
    ? 'bg-slate-50 border-slate-200 text-slate-800'
    : 'bg-[#0f1536] border-[#232f6d] text-slate-200';

  const filteredTopics = topicFilter === 'all'
    ? data.deepTopics
    : data.deepTopics.filter((t) => t.priority === topicFilter);

  const tabs: { id: CompanionTab; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'syllabus', labelAr: `الأهداف والموضوعات (${data.deepTopics.length})`, labelEn: `Syllabus (${data.deepTopics.length})`, icon: <Target className="w-3.5 h-3.5" /> },
    { id: 'math', labelAr: `المعادلات والأمثلة (${data.workedExamples.length})`, labelEn: `Math & Examples (${data.workedExamples.length})`, icon: <Calculator className="w-3.5 h-3.5" /> },
    { id: 'problems', labelAr: `المسائل (${data.practiceProblems.length})`, labelEn: `Problems (${data.practiceProblems.length})`, icon: <ClipboardList className="w-3.5 h-3.5" /> },
    { id: 'lab', labelAr: 'المعمل والمشروع', labelEn: 'Lab & Capstone', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'standards', labelAr: 'المعايير والمراجع', labelEn: 'Standards & Refs', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'glossary', labelAr: 'القاموس والاختبار', labelEn: 'Glossary & Exam', icon: <HelpCircle className="w-3.5 h-3.5" /> },
  ];

  const completionPct = computeBookCompletionPct(data, progress);
  const mcqQuestions = data.examQuestions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => q.type === 'mcq');
  const mcqAnswered = mcqQuestions.filter(({ idx }) => examSelections[idx] !== undefined).length;
  const mcqCorrect = mcqQuestions.filter(({ q, idx }) => examSelections[idx] === q.correctIndex).length;

  return (
    <div
      data-testid={`academic-companion-${bookId}`}
      dir={isAr ? 'rtl' : 'ltr'}
      className={`rounded-3xl border p-5 sm:p-7 space-y-6 shadow-xl ${cardCls}`}
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-current/10 pb-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-500">
            <GraduationCap className="w-4 h-4" />
            <span>{isAr ? 'الملحق الأكاديمي الجامعي المتكامل' : 'Integrated University Companion'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">P{data.priorityTier} · ~{data.targetStudyHours}h</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black">{bookTitle}</h3>
          <p className={`text-xs ${mutedCls}`}>
            {isAr ? data.auditGapLabelAr : data.auditGapLabelEn}
          </p>
        </div>

        {/* Local Progress & Exam Score Summary */}
        <div
          data-testid="academic-progress-summary"
          className={`rounded-2xl border px-4 py-3 flex flex-wrap items-center gap-4 text-xs shrink-0 ${subCardCls}`}
        >
          <div>
            <span className={`block text-[10px] ${mutedCls}`}>{isAr ? 'المسائل المحلولة' : 'Problems Solved'}</span>
            <span className="font-mono font-black text-emerald-500">
              {progress.solvedProblems.length} / {data.practiceProblems.length}
            </span>
          </div>
          <div>
            <span className={`block text-[10px] ${mutedCls}`}>{isAr ? 'درجة الاختبار (MCQ)' : 'MCQ Score'}</span>
            <span className="font-mono font-black text-sky-500">
              {mcqCorrect} / {mcqQuestions.length}
              {mcqAnswered > 0 ? ` (${Math.round((mcqCorrect / mcqAnswered) * 100)}%)` : ''}
            </span>
          </div>
          <div>
            <span className={`block text-[10px] ${mutedCls}`}>{isAr ? 'التقدم الكلي' : 'Completion'}</span>
            <span className="font-mono font-black text-amber-500 tabular-nums">{completionPct}%</span>
          </div>
          {(progress.solvedProblems.length > 0 || mcqAnswered > 0 || progress.openExamDone.length > 0) && (
            <button
              type="button"
              data-testid="academic-reset-progress"
              onClick={() => updateProgress(() => ({ ...EMPTY_BOOK_PROGRESS }))}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-current/20 text-[11px] font-bold hover:border-rose-500 hover:text-rose-500 cursor-pointer transition"
              title={isAr ? 'إعادة ضبط التقدم لهذا الكتاب' : 'Reset progress for this volume'}
            >
              <RotateCcw className="w-3 h-3" />
              <span>{isAr ? 'إعادة ضبط' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              data-testid={`academic-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                active
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : isLight
                  ? 'bg-slate-100 border-slate-300 text-slate-700 hover:border-amber-500'
                  : 'bg-[#101638] border-[#25306b] text-slate-300 hover:border-amber-400/60'
              }`}
            >
              {tab.icon}
              <span>{isAr ? tab.labelAr : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* 1. SYLLABUS & DEEP TOPICS */}
      {activeTab === 'syllabus' && (
        <div className="space-y-6">
          <div className={`rounded-2xl border p-4 space-y-2.5 ${subCardCls}`}>
            <h4 className="text-sm font-black flex items-center gap-2 text-amber-500">
              <Layers className="w-4 h-4" />
              <span>{isAr ? 'أهداف التعلم الأكاديمية للمقرر' : 'Course Learning Objectives'}</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm leading-relaxed">
              {(isAr ? data.learningObjectivesAr : data.learningObjectivesEn).map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-black">
                {isAr ? 'الموضوعات العلمية المضافة لتغطية النواقص' : 'Expanded Scientific Topics Closing Curriculum Gaps'}
              </h4>
              <div className="flex gap-1.5 text-[11px] font-bold">
                {(['all', 'core', 'applied', 'advanced'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setTopicFilter(lvl)}
                    className={`px-2.5 py-1 rounded-lg border cursor-pointer ${
                      topicFilter === lvl
                        ? 'bg-sky-500 text-slate-950 border-sky-400'
                        : isLight
                        ? 'bg-white border-slate-300 text-slate-600'
                        : 'bg-[#0e1435] border-[#25306b] text-slate-300'
                    }`}
                  >
                    {lvl === 'all'
                      ? isAr ? 'الكل' : 'All'
                      : lvl === 'core'
                      ? isAr ? 'أساسي' : 'Core'
                      : lvl === 'applied'
                      ? isAr ? 'تطبيقي' : 'Applied'
                      : isAr ? 'متقدم' : 'Advanced'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              {filteredTopics.map((topic, idx) => (
                <article key={topic.id} className={`rounded-2xl border p-4 space-y-2 ${subCardCls}`}>
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-xs sm:text-sm font-black">
                      {idx + 1}. {isAr ? topic.titleAr : topic.titleEn}
                    </h5>
                    <span className="text-[10px] font-mono uppercase text-amber-500 shrink-0">
                      {topic.priority}
                    </span>
                  </div>
                  <p className={`text-xs leading-relaxed ${mutedCls}`}>
                    {isAr ? topic.summaryAr : topic.summaryEn}
                  </p>
                  {topic.formulaLatex && (
                    <div className="pt-2 border-t border-current/10" dir="ltr">
                      <FormulaDisplay latex={topic.formulaLatex} />
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. EQUATIONS & WORKED EXAMPLES */}
      {activeTab === 'math' && (
        <div className="space-y-6">
          {data.equations.map((eq, idx) => (
            <div key={idx} className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${subCardCls}`}>
              <h4 className="text-sm font-black text-amber-500">
                {isAr ? eq.titleAr : eq.titleEn}
              </h4>
              <div dir="ltr" className="py-2">
                <FormulaDisplay latex={eq.latex} />
              </div>
              <p className={`text-xs italic ${mutedCls}`}>
                {isAr ? `الافتراضات: ${eq.assumptionsAr}` : `Assumptions: ${eq.assumptionsEn}`}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-current/10 text-start">
                      <th className="py-1.5 text-start font-mono">{isAr ? 'الرمز' : 'Symbol'}</th>
                      <th className="py-1.5 text-start">{isAr ? 'المعنى الفيزيائي' : 'Meaning'}</th>
                      <th className="py-1.5 text-start font-mono">{isAr ? 'الوحدة' : 'Unit'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-current/5">
                    {eq.symbols.map((sym) => (
                      <tr key={sym.symbol}>
                        <td className="py-1.5 font-mono font-bold text-sky-500">{sym.symbol}</td>
                        <td className="py-1.5">{isAr ? sym.meaningAr : sym.meaningEn}</td>
                        <td className="py-1.5 font-mono">{sym.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div className="space-y-3">
            <h4 className="text-sm font-black">{isAr ? 'الأمثلة الرقمية المحلولة خطوة بخطوة' : 'Step-by-Step Worked Examples'}</h4>
            {data.workedExamples.map((ex, idx) => (
              <div key={idx} className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${subCardCls}`}>
                <h5 className="text-sm font-black">{isAr ? ex.titleAr : ex.titleEn}</h5>
                <p className="text-xs sm:text-sm leading-relaxed">{isAr ? ex.problemAr : ex.problemEn}</p>
                <ol className="list-decimal list-inside space-y-1.5 text-xs leading-relaxed">
                  {(isAr ? ex.stepsAr : ex.stepsEn).map((st, sIdx) => (
                    <li key={sIdx}>{st}</li>
                  ))}
                </ol>
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-500">
                  {isAr ? ex.resultAr : ex.resultEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. GRADED PRACTICE PROBLEMS */}
      {activeTab === 'problems' && (
        <div className="space-y-4">
          {data.practiceProblems.map((prob, idx) => (
            <div key={idx} className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${subCardCls}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black">
                  {isAr ? `مسألة ${idx + 1}` : `Problem ${idx + 1}`}
                </span>
                <span className="text-[10px] font-mono uppercase text-amber-500">
                  {prob.level}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">{isAr ? prob.promptAr : prob.promptEn}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRevealedHints((p) => ({ ...p, [idx]: !p[idx] }))}
                  className="px-3 py-1.5 rounded-lg border border-sky-500/40 text-sky-500 text-xs font-bold cursor-pointer hover:bg-sky-500/10"
                >
                  {revealedHints[idx] ? (isAr ? 'إخفاء التلميح' : 'Hide Hint') : (isAr ? 'عرض التلميح' : 'Show Hint')}
                </button>
                <button
                  type="button"
                  data-testid={`academic-problem-solution-btn-${idx}`}
                  onClick={() => setRevealedSolutions((p) => ({ ...p, [idx]: !p[idx] }))}
                  className="px-3 py-1.5 rounded-lg border border-emerald-500/40 text-emerald-500 text-xs font-bold cursor-pointer hover:bg-emerald-500/10"
                >
                  {revealedSolutions[idx] ? (isAr ? 'إخفاء الحل' : 'Hide Solution') : (isAr ? 'إظهار الحل النموذجي' : 'Reveal Solution')}
                </button>
                <button
                  type="button"
                  data-testid={`academic-problem-complete-btn-${idx}`}
                  onClick={() =>
                    updateProgress((prev) => ({
                      ...prev,
                      solvedProblems: prev.solvedProblems.includes(idx)
                        ? prev.solvedProblems.filter((i) => i !== idx)
                        : [...prev.solvedProblems, idx],
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${
                    progress.solvedProblems.includes(idx)
                      ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                      : 'border-amber-500/40 text-amber-500 hover:bg-amber-500/10'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {progress.solvedProblems.includes(idx)
                      ? isAr ? 'تم الحل ✓' : 'Solved ✓'
                      : isAr ? 'تحديد كمُحلولة' : 'Mark Solved'}
                  </span>
                </button>
              </div>
              {revealedHints[idx] && (
                <p className="text-xs text-sky-500 border-s-2 border-sky-500 ps-3">
                  {isAr ? prob.hintAr : prob.hintEn}
                </p>
              )}
              {revealedSolutions[idx] && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-semibold">
                  {isAr ? prob.solutionAr : prob.solutionEn}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 4. LAB PROTOCOL & CAPSTONE PROJECT */}
      {activeTab === 'lab' && (
        <div className="grid lg:grid-cols-2 gap-4">
          <div className={`rounded-2xl border p-5 space-y-3 ${subCardCls}`}>
            <h4 className="text-sm font-black text-sky-500 flex items-center gap-2">
              <FlaskConical className="w-4 h-4" />
              <span>{isAr ? data.labProtocol.titleAr : data.labProtocol.titleEn}</span>
            </h4>
            <p className="text-xs leading-relaxed">
              <strong>{isAr ? 'الهدف: ' : 'Objective: '}</strong>
              {isAr ? data.labProtocol.objectiveAr : data.labProtocol.objectiveEn}
            </p>
            <div>
              <div className="text-xs font-bold mb-1">{isAr ? 'الأجهزة والمعدات:' : 'Equipment:'}</div>
              <ul className="list-disc list-inside text-xs space-y-1">
                {(isAr ? data.labProtocol.equipmentAr : data.labProtocol.equipmentEn).map((eq, idx) => (
                  <li key={idx}>{eq}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs font-bold mb-1">{isAr ? 'خطوات التنفيذ:' : 'Procedure:'}</div>
              <ol className="list-decimal list-inside text-xs space-y-1 leading-relaxed">
                {(isAr ? data.labProtocol.stepsAr : data.labProtocol.stepsEn).map((st, idx) => (
                  <li key={idx}>{st}</li>
                ))}
              </ol>
            </div>
            <p className="text-xs leading-relaxed border-t border-current/10 pt-2">
              <strong>{isAr ? 'تفسير النتائج: ' : 'Interpretation: '}</strong>
              {isAr ? data.labProtocol.interpretationAr : data.labProtocol.interpretationEn}
            </p>
            <p className="text-[11px] text-amber-500">{isAr ? data.labProtocol.acceptanceNoteAr : data.labProtocol.acceptanceNoteEn}</p>
          </div>

          <div className={`rounded-2xl border p-5 space-y-3 ${subCardCls}`}>
            <h4 className="text-sm font-black text-amber-500 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>{isAr ? data.capstoneProject.titleAr : data.capstoneProject.titleEn}</span>
            </h4>
            <p className="text-xs sm:text-sm leading-relaxed">
              {isAr ? data.capstoneProject.briefAr : data.capstoneProject.briefEn}
            </p>
            <div>
              <div className="text-xs font-bold mb-1.5">{isAr ? 'مخرجات المشروع المطلوبة:' : 'Required Deliverables:'}</div>
              <ul className="space-y-1.5 text-xs">
                {(isAr ? data.capstoneProject.deliverablesAr : data.capstoneProject.deliverablesEn).map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 5. STANDARDS SCOPE & ACADEMIC REFERENCES */}
      {activeTab === 'standards' && (
        <div className="space-y-5">
          <div className={`rounded-2xl border p-4 space-y-3 ${subCardCls}`}>
            <h4 className="text-sm font-black">{isAr ? 'مجال تطبيق المعايير والأكواد' : 'Standards & Code Scope Matrix'}</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-current/10">
                    <th className="py-2 text-start font-mono">{isAr ? 'المعيار' : 'Code'}</th>
                    <th className="py-2 text-start">{isAr ? 'مجال التطبيق' : 'Scope'}</th>
                    <th className="py-2 text-start">{isAr ? 'ملاحظة الإصدار' : 'Edition Note'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/5">
                  {data.standardsScope.map((st) => (
                    <tr key={st.code}>
                      <td className="py-2 font-mono font-bold text-amber-500">{st.code}</td>
                      <td className="py-2">{isAr ? st.scopeAr : st.scopeEn}</td>
                      <td className={`py-2 ${mutedCls}`}>{isAr ? st.editionNoteAr : st.editionNoteEn}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={`rounded-2xl border p-4 space-y-2.5 ${subCardCls}`}>
            <h4 className="text-sm font-black">{isAr ? 'المراجع العلمية لهذا الكتاب' : 'Volume Academic References'}</h4>
            <ul className="space-y-2 text-xs">
              {data.references.map((ref) => (
                <li key={ref.title} className="border-b border-current/5 pb-2 last:border-b-0 last:pb-0">
                  <div className="font-bold">{ref.title}</div>
                  <div className="text-amber-500 text-[11px]">{ref.authorOrBody}</div>
                  <div className={`text-[11px] ${mutedCls}`}>{isAr ? ref.relevanceAr : ref.relevanceEn}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs leading-relaxed flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>{isAr ? data.technicalReviewNoteAr : data.technicalReviewNoteEn}</span>
          </div>
        </div>
      )}

      {/* 6. GLOSSARY & EXAM BANK */}
      {activeTab === 'glossary' && (
        <div className="grid lg:grid-cols-2 gap-5">
          <div className={`rounded-2xl border p-4 space-y-3 ${subCardCls}`}>
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-sm font-black">{isAr ? 'القاموس الهندسي (AR/EN)' : 'Bilingual Glossary (AR/EN)'}</h4>
            </div>
            <div className="relative">
              <Search className={`absolute top-2.5 ${isAr ? 'right-3' : 'left-3'} w-3.5 h-3.5 ${mutedCls}`} />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder={isAr ? 'ابحث في المصطلحات...' : 'Search glossary terms...'}
                className={`w-full rounded-xl border border-current/15 bg-transparent py-2 text-xs focus:outline-none focus:border-amber-500 ${
                  isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
                }`}
              />
            </div>
            <dl className="space-y-3">
              {filteredGlossary.map((item) => (
                <div key={item.termEn} className="border-b border-current/10 pb-2 last:border-b-0">
                  <dt className="text-xs font-black">
                    <span>{item.termEn}</span>
                    <span className="mx-2 opacity-40">·</span>
                    <span className="text-amber-500">{item.termAr}</span>
                  </dt>
                  <dd className={`text-xs mt-0.5 leading-relaxed ${mutedCls}`}>
                    {isAr ? item.definitionAr : item.definitionEn}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={`rounded-2xl border p-4 space-y-4 ${subCardCls}`}>
            <h4 className="text-sm font-black">{isAr ? 'بنك أسئلة نهاية الكتاب (اختيار / حسابي / مقالي)' : 'End-of-Volume Exam Bank'}</h4>
            {data.examQuestions.map((q, idx) => (
              <div key={idx} className="border-b border-current/10 pb-3 last:border-b-0 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase text-amber-500">
                  <span>{q.type}</span>
                  <span>Q{idx + 1}</span>
                </div>
                <p className="text-xs font-bold leading-relaxed">{isAr ? q.promptAr : q.promptEn}</p>
                {q.type === 'mcq' && q.optionsAr && q.optionsEn && (
                  <div className="space-y-1.5">
                    {(isAr ? q.optionsAr : q.optionsEn).map((opt, oIdx) => {
                      const chosen = examSelections[idx];
                      const answered = chosen !== undefined;
                      const isCorrect = oIdx === q.correctIndex;
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() =>
                            updateProgress((prev) => ({
                              ...prev,
                              examSelections: { ...prev.examSelections, [idx]: oIdx },
                            }))
                          }
                          className={`w-full text-start px-3 py-2 rounded-lg border text-xs cursor-pointer transition ${
                            answered && isCorrect
                              ? 'border-emerald-500 bg-emerald-500/15 font-bold'
                              : answered && chosen === oIdx
                              ? 'border-rose-500 bg-rose-500/15'
                              : 'border-current/15 hover:border-amber-500'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}
                {q.type !== 'mcq' && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealedSolutions((p) => ({ ...p, [1000 + idx]: !p[1000 + idx] }))}
                      className="px-3 py-1 rounded-lg border border-emerald-500/40 text-emerald-500 text-xs font-bold cursor-pointer"
                    >
                      {revealedSolutions[1000 + idx] ? (isAr ? 'إخفاء الإجابة' : 'Hide Answer') : (isAr ? 'إظهار الإجابة النموذجية' : 'Show Model Answer')}
                    </button>
                    <button
                      type="button"
                      data-testid={`academic-open-exam-done-${idx}`}
                      onClick={() =>
                        updateProgress((prev) => ({
                          ...prev,
                          openExamDone: prev.openExamDone.includes(idx)
                            ? prev.openExamDone.filter((i) => i !== idx)
                            : [...prev.openExamDone, idx],
                        }))
                      }
                      className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg border text-xs font-bold cursor-pointer transition ${
                        progress.openExamDone.includes(idx)
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                          : 'border-amber-500/40 text-amber-500 hover:bg-amber-500/10'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>
                        {progress.openExamDone.includes(idx)
                          ? isAr ? 'تمت المراجعة ✓' : 'Reviewed ✓'
                          : isAr ? 'تحديد كمُراجع' : 'Mark Reviewed'}
                      </span>
                    </button>
                  </div>
                )}
                {((q.type === 'mcq' && examSelections[idx] !== undefined) || revealedSolutions[1000 + idx]) && (
                  <div className="text-xs text-emerald-500 font-semibold pt-1">
                    {isAr ? q.answerAr : q.answerEn}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
