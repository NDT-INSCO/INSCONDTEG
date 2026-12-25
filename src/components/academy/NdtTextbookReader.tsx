import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Bookmark,
  Maximize2,
  ShieldAlert,
  Minimize2,
  CheckCircle2,
  HelpCircle,
  Clock,
  ArrowRight,
  ArrowLeft,
  X,
  Menu,
  GraduationCap,
  Search,
  Columns2,
  FileText,
  Printer,
  StickyNote,
  LayoutGrid,
  List,
  Sparkles,
  Target,
} from 'lucide-react';
import { Language } from '../../types';
import { NDT_TEXTBOOK_MANIFEST } from '../../data/ndeTextbookManifest';
import { loadNdtTextbook } from '../../data/ndeTextbookLibrary';
import type { NdtTextbook, NdtTextbookManifestEntry, BookPage } from '../../data/ndeTextbookTypes';
import { searchNdtTextbookPages } from '../../utils/ndtTextbookSearch';
import { InteractiveBookExperiment } from './InteractiveBookExperiment';
import { FormulaDisplay } from '../FormulaDisplay';
import { AcademicAuditShelfBanner, AcademicCompanionPanel } from './AcademicCompanionPanel';
import { ACADEMIC_BOOK_ENRICHMENTS } from '../../data/academicEnrichment';
import {
  reviewEntryFor,
  isPublicationBlocked,
  reviewStatusLabel,
  reviewRiskLabel,
  type AcademicReviewEntry,
} from '../../data/academicReviewRegister';

export interface NdtTextbookReaderProps {
  language: Language;
  initialBookId?: string;
  initialPageNumber?: number;
  onOpenQuiz?: (disciplineId: string) => void;
  onOpenIn3DBook?: (bookId: string, pageNumber?: number) => void;
}

type ShelfCategory = 'all' | 'core_ndt' | 'advanced_ndt' | 'welding_metallurgy' | 'integrity_qaqc';
type PaperTheme = 'parchment' | 'studio-white' | 'midnight-ink';

const SHELF_CATEGORIES: Array<{
  id: ShelfCategory;
  labelAr: string;
  labelEn: string;
  disciplines: NdtTextbook['discipline'][];
}> = [
  { id: 'all', labelAr: 'كل المجلدات', labelEn: 'All Volumes', disciplines: [] },
  { id: 'core_ndt', labelAr: 'الاختبارات الأساسية', labelEn: 'Core NDT', disciplines: ['INTRO', 'UT', 'RT', 'MT', 'PT', 'VT'] },
  { id: 'advanced_ndt', labelAr: 'الطرق المتقدمة', labelEn: 'Advanced NDT', disciplines: ['ET', 'PAUT_TOFD', 'AE_LT'] },
  { id: 'welding_metallurgy', labelAr: 'اللحام والمعادن', labelEn: 'Welding & Metallurgy', disciplines: ['WELDING_CODES', 'MATERIALS'] },
  { id: 'integrity_qaqc', labelAr: 'سلامة الأصول والجودة', labelEn: 'Integrity & QA/QC', disciplines: ['API_INTEGRITY', 'COATING_QAQC'] },
];

export const NdtTextbookReader: React.FC<NdtTextbookReaderProps> = ({
  language,
  initialBookId,
  initialPageNumber,
  onOpenQuiz,
  onOpenIn3DBook,
}) => {
  const isAr = language === 'ar';

  // Shelf Controls
  const [shelfCategory, setShelfCategory] = useState<ShelfCategory>('all');
  const [shelfSearch, setShelfSearch] = useState<string>('');
  const [shelfViewMode, setShelfViewMode] = useState<'covers' | 'ledger'>('covers');

  // The shelf is metadata-only; the selected volume body loads on demand.
  const [activeBookId, setActiveBookId] = useState<string | null>(initialBookId || null);
  const [activeBook, setActiveBook] = useState<NdtTextbook | null>(null);
  const [isBookLoading, setIsBookLoading] = useState(Boolean(initialBookId));

  useEffect(() => {
    if (!activeBookId) {
      setActiveBook(null);
      setIsBookLoading(false);
      return;
    }
    let current = true;
    setActiveBook(null);
    setIsBookLoading(true);
    loadNdtTextbook(activeBookId)
      .then(book => { if (current) setActiveBook(book); })
      .catch(() => { if (current) setActiveBook(null); })
      .finally(() => { if (current) setIsBookLoading(false); });
    return () => { current = false; };
  }, [activeBookId]);

  const [currentPageIndex, setCurrentPageIndex] = useState<number>(() =>
    initialPageNumber && initialPageNumber >= 1 ? initialPageNumber - 1 : 0
  );

  useEffect(() => {
    if (!initialBookId) return;
    const book = NDT_TEXTBOOK_MANIFEST.find((b) => b.id === initialBookId);
    if (!book) return;
    setActiveBookId(book.id);
    if (initialPageNumber && initialPageNumber >= 1 && initialPageNumber <= book.totalPages) {
      setCurrentPageIndex(initialPageNumber - 1);
    }
  }, [initialBookId, initialPageNumber]);

  // Reader appearance & tools
  const [readerView, setReaderView] = useState<'pages' | 'academic'>('pages');
  const [paperTheme, setPaperTheme] = useState<PaperTheme>('parchment');
  const [spreadMode, setSpreadMode] = useState<'single' | 'spread'>('spread');
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);
  const [isBookSearchOpen, setIsBookSearchOpen] = useState<boolean>(false);
  const [bookSearchQuery, setBookSearchQuery] = useState<string>('');
  const [isNotesOpen, setIsNotesOpen] = useState<boolean>(false);
  const [isStudySheetOpen, setIsStudySheetOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<'sm' | 'md' | 'lg'>('md');

  // Bookmarks in localStorage: Record<bookId, pageNumber[]>
  const BOOKMARK_STORAGE_KEY = 'insco_ndt_textbook_bookmarks_v1';
  const [bookmarks, setBookmarks] = useState<Record<string, number[]>>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARK_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const toggleBookmark = (bookId: string, pageNum: number) => {
    setBookmarks((prev) => {
      const currentList = prev[bookId] || [];
      const updatedList = currentList.includes(pageNum)
        ? currentList.filter((p) => p !== pageNum)
        : [...currentList, pageNum];
      const next = { ...prev, [bookId]: updatedList };
      try {
        localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Margin notes in localStorage: Record<`${bookId}_${pageNumber}`, string>
  const NOTES_STORAGE_KEY = 'insco_ndt_textbook_notes_v1';
  const [marginNotes, setMarginNotes] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const updateMarginNote = (bookId: string, pageNum: number, text: string) => {
    const key = `${bookId}_${pageNum}`;
    setMarginNotes((prev) => {
      const next = { ...prev, [key]: text };
      if (!text.trim()) delete next[key];
      try {
        localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // Completed / Read pages tracking
  const READ_PAGES_KEY = 'insco_ndt_read_pages_v1';
  const [readPages, setReadPages] = useState<Record<string, number[]>>(() => {
    try {
      const saved = localStorage.getItem(READ_PAGES_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const markPageRead = (bookId: string, pageNum: number) => {
    setReadPages((prev) => {
      const currentList = prev[bookId] || [];
      if (currentList.includes(pageNum)) return prev;
      const next = { ...prev, [bookId]: [...currentList, pageNum] };
      try {
        localStorage.setItem(READ_PAGES_KEY, JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  // User answers for embedded quizzes in pages: Record<`${bookId}_${pageNumber}`, selectedIndex>
  const [pageQuizAnswers, setPageQuizAnswers] = useState<Record<string, number>>({});
  const handleQuizAnswer = (bookId: string, pageNum: number, optionIdx: number) => {
    setPageQuizAnswers((prev) => ({
      ...prev,
      [`${bookId}_${pageNum}`]: optionIdx,
    }));
  };

  // Page turning animation state
  const [isFlipping, setIsFlipping] = useState<boolean>(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  const openBookAt = useCallback((book: NdtTextbookManifestEntry, targetPageNum?: number) => {
    setActiveBook(null);
    setIsBookLoading(true);
    setReaderView('pages');
    setActiveBookId(book.id);
    setIsTocOpen(false);
    setIsBookSearchOpen(false);
    if (targetPageNum && targetPageNum >= 1 && targetPageNum <= book.totalPages) {
      setCurrentPageIndex(targetPageNum - 1);
    } else {
      try {
        const saved = JSON.parse(localStorage.getItem('insco_book_reading_progress') || '{}');
        const lastPage = Number(saved[book.id]);
        if (Number.isInteger(lastPage) && lastPage >= 1 && lastPage <= book.totalPages) {
          setCurrentPageIndex(lastPage - 1);
        } else {
          setCurrentPageIndex(0);
        }
      } catch {
        setCurrentPageIndex(0);
      }
    }
    if (typeof window !== 'undefined' && window.scrollTo) {
      window.scrollTo({ top: 220, behavior: 'smooth' });
    }
  }, []);

  const goToNextPage = useCallback(() => {
    if (!activeBook) return;
    if (currentPageIndex < activeBook.pages.length - 1) {
      setFlipDirection('next');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPageIndex((prev) => {
          const nextIdx = prev + 1;
          markPageRead(activeBook.id, activeBook.pages[nextIdx].pageNumber);
          return nextIdx;
        });
        setIsFlipping(false);
      }, 150);
    }
  }, [activeBook, currentPageIndex]);

  const goToPrevPage = useCallback(() => {
    if (!activeBook) return;
    if (currentPageIndex > 0) {
      setFlipDirection('prev');
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPageIndex((prev) => prev - 1);
        setIsFlipping(false);
      }, 150);
    }
  }, [activeBook, currentPageIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isStudySheetOpen) {
        setIsStudySheetOpen(false);
        return;
      }
      if (!activeBook || readerView === 'academic' || isStudySheetOpen || isTocOpen || isBookSearchOpen) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.matches('input, textarea, select') || target.isContentEditable)) return;
      if (e.key === 'ArrowRight') {
        if (isAr) goToPrevPage();
        else goToNextPage();
      } else if (e.key === 'ArrowLeft') {
        if (isAr) goToNextPage();
        else goToPrevPage();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBook, readerView, isStudySheetOpen, isAr, isTocOpen, isBookSearchOpen, goToNextPage, goToPrevPage]);

  const currentPage: BookPage | null = useMemo(() => {
    if (!activeBook) return null;
    return activeBook.pages[currentPageIndex] || activeBook.pages[0];
  }, [activeBook, currentPageIndex]);

  const facingPage: BookPage | null = useMemo(() => {
    if (!activeBook || currentPageIndex <= 0) return null;
    return activeBook.pages[currentPageIndex - 1] || null;
  }, [activeBook, currentPageIndex]);

  // Phase-1 scientific-confidence gate: is this page on the technical review register?
  const pageReviewEntry: AcademicReviewEntry | undefined = useMemo(() => {
    if (!activeBook || !currentPage) return undefined;
    return reviewEntryFor(activeBook.id, currentPage.pageNumber);
  }, [activeBook, currentPage]);
  const pageReviewBlocked = pageReviewEntry ? isPublicationBlocked(pageReviewEntry) : false;

  // Sync read state & reading progress
  useEffect(() => {
    if (activeBook && currentPage) {
      markPageRead(activeBook.id, currentPage.pageNumber);
      try {
        const saved = JSON.parse(localStorage.getItem('insco_book_reading_progress') || '{}');
        localStorage.setItem(
          'insco_book_reading_progress',
          JSON.stringify({ ...saved, [activeBook.id]: currentPage.pageNumber })
        );
      } catch {
        // Ignore storage errors
      }
    }
  }, [activeBook, currentPage]);

  // Filtered textbooks for Shelf
  const filteredBooks = useMemo(() => {
    const q = shelfSearch.trim().toLowerCase();
    const catConfig = SHELF_CATEGORIES.find((c) => c.id === shelfCategory);

    return NDT_TEXTBOOK_MANIFEST.filter((book) => {
      if (catConfig && catConfig.id !== 'all' && !catConfig.disciplines.includes(book.discipline)) {
        return false;
      }
      if (!q) return true;
      return (
        book.titleAr.toLowerCase().includes(q) ||
        book.titleEn.toLowerCase().includes(q) ||
        book.subtitleAr.toLowerCase().includes(q) ||
        book.subtitleEn.toLowerCase().includes(q) ||
        book.discipline.toLowerCase().includes(q) ||
        book.applicableStandards.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [shelfCategory, shelfSearch]);

  // In-book search matches
  const bookSearchMatches = useMemo(() => {
    if (!activeBook) return [];
    return searchNdtTextbookPages(activeBook.pages, bookSearchQuery);
  }, [activeBook, bookSearchQuery]);

  // Font size classes
  const fontClasses = useMemo(() => {
    if (fontSize === 'sm') return 'text-xs sm:text-sm leading-relaxed';
    if (fontSize === 'lg') return 'text-base sm:text-lg leading-loose';
    return 'text-sm sm:text-base leading-loose';
  }, [fontSize]);

  // Paper theme palette
  const paperPalette = useMemo(() => {
    if (paperTheme === 'studio-white') {
      return {
        sheet: 'bg-white text-slate-900 border-slate-200 shadow-[0_24px_60px_rgba(0,0,0,0.22)]',
        facing: 'bg-[#F8FAFC] text-slate-800 border-slate-200',
        border: 'border-slate-200',
        heading: 'text-slate-900',
        kicker: 'text-amber-700',
        muted: 'text-slate-500',
        body: 'text-slate-800',
        formulaBox: 'bg-slate-50 border-slate-200 text-slate-900',
        keyPointsBox: 'bg-amber-50/60 border-amber-200/80 text-slate-800',
        quizBox: 'bg-slate-50 border-slate-200 text-slate-900',
        quizOpt: 'bg-white border-slate-200 text-slate-800 hover:border-amber-500',
        gutter: 'from-slate-300/40 via-white/80 to-slate-300/40',
      };
    }
    if (paperTheme === 'midnight-ink') {
      return {
        sheet: 'bg-gradient-to-br from-[#0c102b] via-[#090c20] to-[#060817] text-slate-100 border-[#202859] shadow-2xl',
        facing: 'bg-[#080b1d] text-slate-200 border-[#1c234f]',
        border: 'border-[#1d2554]',
        heading: 'text-white',
        kicker: 'text-amber-400',
        muted: 'text-slate-400',
        body: 'text-slate-200',
        formulaBox: 'bg-[#060714] border-amber-500/40 text-amber-300',
        keyPointsBox: 'bg-[#0d1230] border-[#1e265c] text-slate-200',
        quizBox: 'bg-[#090c24] border-[#21295e] text-white',
        quizOpt: 'bg-[#0e1233] border-[#1e2759] text-slate-200 hover:bg-[#151c4a]',
        gutter: 'from-black/50 via-slate-800/30 to-black/50',
      };
    }
    // Archival Parchment (default)
    return {
      sheet: 'bg-[#FBF8F1] text-[#28231c] border-[#E4D9C7] shadow-[0_24px_60px_rgba(20,14,6,0.28)]',
      facing: 'bg-[#F6F0E3] text-[#352E25] border-[#DFD2BE]',
      border: 'border-[#E2D6C2]',
      heading: 'text-[#241C14]',
      kicker: 'text-[#92561B]',
      muted: 'text-[#736759]',
      body: 'text-[#312A21]',
      formulaBox: 'bg-[#F3ECE0] border-[#D9C8B2] text-[#6B3710]',
      keyPointsBox: 'bg-[#F4ECDF] border-[#DDD0BC] text-[#312A21]',
      quizBox: 'bg-[#F5EDE0] border-[#DCCDB8] text-[#241C14]',
      quizOpt: 'bg-[#FFFDF8] border-[#D8C8B2] text-[#2C241B] hover:border-[#A66A2B]',
      gutter: 'from-[#C8B9A3]/35 via-[#FFFDF7]/65 to-[#C8B9A3]/35',
    };
  }, [paperTheme]);

  // Progress store helper for "Continue Page X"
  const savedLastPages = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('insco_book_reading_progress') || '{}') as Record<string, number>;
    } catch {
      return {};
    }
  }, [activeBookId]);

  const currentNoteKey = activeBook && currentPage ? `${activeBook.id}_${currentPage.pageNumber}` : '';
  const currentNoteText = currentNoteKey ? marginNotes[currentNoteKey] || '' : '';

  return (
    <div dir={isAr ? 'rtl' : 'ltr'} className="space-y-6 animate-fadeIn text-slate-100">
      {/* ========================================================================= */}
      {/* VIEW 1: CURATED HARDCOVER LIBRARY SHELF */}
      {/* ========================================================================= */}
      {isBookLoading ? (
        <div role="status" aria-live="polite" className="rounded-2xl border border-[#29315b] bg-[#0b0d1e] p-6 text-center text-sm text-slate-300">
          {isAr ? 'جارٍ تحميل صفحات المجلد المختار…' : 'Loading the selected textbook pages…'}
        </div>
      ) : !activeBook ? (
        <div className="space-y-6">
          {/* Library Hero Header */}
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-[#101538] via-[#0b0e26] to-[#070918] p-6 sm:p-8 shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-amber-300">
                  <BookOpen className="w-4 h-4 text-amber-400" />
                  <span>{isAr ? 'مكتبة المراجع التعليمية الهندسية' : 'INSCO EDUCATIONAL ENGINEERING LIBRARY'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{NDT_TEXTBOOK_MANIFEST.length} {isAr ? 'مجلدات تفاعلية' : 'Interactive Volumes'}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {isAr ? 'مكتبة المراجع والكتب الدراسية لعلوم NDT وسلامة الأصول' : 'NDT, Metallurgy & Asset Integrity Textbooks Shelf'}
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {isAr
                    ? 'اختر أي كتاب للتصفح بنمط الكتاب المفتوح (صفحة أو صفحتين) مع معادلات هندسية منسقة، تدوين الملاحظات الهامشية، معامل محاكاة حية، واختبارات فهم ذاتي لكل فصل.'
                    : 'Open any textbook in curated archival spread view (1-page or 2-page), inspect typeset equations, record margin study notes, run embedded virtual labs, or launch the 3D flip-book.'}
                </p>
                <p
                  role="note"
                  data-testid="book-review-boundary"
                  className="rounded-xl border border-amber-400/30 bg-amber-400/5 px-3 py-2 text-[10px] leading-5 text-amber-100/90"
                >
                  {isAr
                    ? 'تنبيه أكاديمي: هذه المجلدات مصادر تعليمية داخل إنسكو، وليست إصدارات معتمدة فنيًا. يجب مراجعة أحدث إصدار من الكود ومواصفات المشروع ومراجعة Level III المختص قبل أي قرار فحص أو قبول.'
                    : 'Academic notice: these are INSCO learning references, not technically approved editions. Check the current code edition, project specification and competent Level III review before any inspection or acceptance decision.'}
                </p>
              </div>

              {/* Search & Layout Mode Controls */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <div className="relative min-w-[230px]">
                  <Search className={`absolute top-2.5 ${isAr ? 'right-3' : 'left-3'} w-3.5 h-3.5 text-slate-400`} />
                  <input
                    type="search"
                    data-testid="bookshelf-search-input"
                    value={shelfSearch}
                    onChange={(e) => setShelfSearch(e.target.value)}
                    placeholder={isAr ? 'ابحث باسم الكتاب أو الكود (API, UT, SSPC)…' : 'Search titles, standards, topics…'}
                    className={`w-full bg-[#0a0d24] border border-[#232c66] rounded-xl py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 ${
                      isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
                    }`}
                  />
                </div>

                <div className="flex items-center bg-[#0a0d24] border border-[#232c66] rounded-xl p-1">
                  <button
                    type="button"
                    data-testid="shelf-view-covers"
                    onClick={() => setShelfViewMode('covers')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                      shelfViewMode === 'covers' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                    title={isAr ? 'عرض الأغلفة المجلدة' : 'Hardcover Cards View'}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{isAr ? 'أغلفة' : 'Covers'}</span>
                  </button>
                  <button
                    type="button"
                    data-testid="shelf-view-ledger"
                    onClick={() => setShelfViewMode('ledger')}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                      shelfViewMode === 'ledger' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                    title={isAr ? 'عرض الفهرس المضغوط' : 'Compact Ledger View'}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{isAr ? 'فهرس' : 'Ledger'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Discipline Category Filter Strip */}
            <div className="relative z-10 flex flex-wrap items-center gap-2 pt-5 mt-5 border-t border-white/10">
              {SHELF_CATEGORIES.map((cat) => {
                const isActive = shelfCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-testid={`shelf-filter-${cat.id}`}
                    onClick={() => setShelfCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-sm'
                        : 'bg-[#0b102c] text-slate-300 border-[#222a60] hover:border-amber-400/50 hover:text-white'
                    }`}
                  >
                    {isAr ? cat.labelAr : cat.labelEn}
                  </button>
                );
              })}
              <span className="ms-auto text-xs font-mono text-amber-400/90">
                {filteredBooks.length} / {NDT_TEXTBOOK_MANIFEST.length} {isAr ? 'مجلد' : 'Volumes'}
              </span>
            </div>
          </div>

          {/* University Academic Expansion Audit Banner */}
          <AcademicAuditShelfBanner
            language={language}
            onOpenBookSyllabus={(bookId) => {
              const target = NDT_TEXTBOOK_MANIFEST.find((b) => b.id === bookId);
              if (!target) return;
              setActiveBook(null);
              setIsBookLoading(true);
              setReaderView('academic');
              setActiveBookId(target.id);
              setCurrentPageIndex(0);
              setIsTocOpen(false);
              setIsBookSearchOpen(false);
              if (typeof window !== 'undefined' && window.scrollTo) {
                window.scrollTo({ top: 220, behavior: 'smooth' });
              }
            }}
          />

          {/* Shelf Grid or Compact Ledger */}
          {filteredBooks.length === 0 ? (
            <div className="rounded-3xl border border-[#1e265c] bg-[#0a0d24] p-10 text-center space-y-2">
              <p className="text-sm font-bold text-slate-300">
                {isAr ? 'لا توجد مجلدات مطابقة لعبارة البحث الحالية.' : 'No textbook volumes match the current filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setShelfCategory('all');
                  setShelfSearch('');
                }}
                className="text-xs font-bold text-amber-400 hover:underline cursor-pointer"
              >
                {isAr ? 'إعادة ضبط البحث والفلاتر' : 'Reset search and filters'}
              </button>
            </div>
          ) : shelfViewMode === 'covers' ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book) => {
                const bookReadPages = readPages[book.id] || [];
                const readProgressPct = Math.min(100, Math.round((new Set(bookReadPages).size / book.totalPages) * 100));
                const resumePage = savedLastPages[book.id];

                return (
                  <article
                    key={book.id}
                    data-testid={`book-shelf-card-${book.id}`}
                    className="group relative bg-[#0c102a] hover:bg-[#111639] border border-[#202960] hover:border-amber-400/70 rounded-3xl p-5 transition-all duration-300 shadow-xl flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      {/* Hardcover Embossed Book Cover Plate */}
                      <button
                        type="button"
                        onClick={() => openBookAt(book)}
                        className={`relative w-full text-start p-5 rounded-2xl bg-gradient-to-br ${book.colorTheme.gradient} border ${book.colorTheme.border} shadow-lg overflow-hidden cursor-pointer transition-transform group-hover:-translate-y-0.5`}
                      >
                        {/* Cloth spine binding groove & headband */}
                        <div className="absolute inset-y-0 start-0 w-3.5 bg-gradient-to-r from-black/45 via-black/15 to-transparent border-e border-white/15 pointer-events-none" />
                        <div className="ps-2 space-y-2.5">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-amber-300/90">
                            <span>{book.discipline.replace('_', ' ')}</span>
                            <span>{isAr ? 'إصدار تعليمي · 2026' : 'Educational Edition · 2026'}</span>
                          </div>
                          <div className="h-px w-12 bg-amber-400/60" />
                          <h4 className="text-base font-black text-white group-hover:text-amber-300 transition leading-snug">
                            {isAr ? book.titleAr : book.titleEn}
                          </h4>
                          <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                            {isAr ? book.subtitleAr : book.subtitleEn}
                          </p>
                        </div>
                      </button>

                      {/* Editorial Metadata Line (Zero Pill Clutter) */}
                      <div className="text-[11px] font-mono text-slate-400 flex flex-wrap items-center gap-1.5">
                        <span>{book.totalPages} {isAr ? 'صفحة' : 'Pages'}</span>
                        <span aria-hidden="true">·</span>
                        <span>~{book.estimatedHours}h</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate text-slate-300">{book.applicableStandards.slice(0, 2).join(' · ')}</span>
                      </div>

                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {isAr ? book.coverSummaryAr : book.coverSummaryEn}
                      </p>
                    </div>

                    {/* Footer Progress & Actions */}
                    <div className="pt-4 mt-4 border-t border-[#1b224d] space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400">
                            {resumePage && resumePage > 1
                              ? (isAr ? `متابعة من صفحة ${resumePage}` : `Resume Page ${resumePage}`)
                              : (isAr ? 'جاهز للقراءة' : 'Ready to Study')}
                          </span>
                          <span className="text-amber-400 font-mono font-bold tabular-nums">{readProgressPct}%</span>
                        </div>
                        <div className="w-full bg-[#141838] h-1.5 rounded-full overflow-hidden">
                          <div className="bg-amber-400 h-full rounded-full transition-all" style={{ width: `${readProgressPct}%` }} />
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => openBookAt(book)}
                          className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <span>{isAr ? 'افتح القارئ التحريري' : 'Open Reader'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                        </button>

                        {onOpenIn3DBook && (
                          <button
                            type="button"
                            onClick={() => onOpenIn3DBook(book.id, resumePage || 1)}
                            title={isAr ? 'فتح في الكتاب ثلاثي الأبعاد' : 'Open in 3D Spread'}
                            className="py-2 px-2.5 rounded-xl bg-[#141a42] hover:bg-[#1e265c] border border-[#2a3578] text-[11px] font-bold text-amber-300 transition cursor-pointer"
                          >
                            3D
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            /* Compact Ledger View */
            <div className="rounded-3xl border border-[#1e265c] bg-[#0a0d24] divide-y divide-[#19204d] overflow-hidden">
              {filteredBooks.map((book) => {
                const bookReadPages = readPages[book.id] || [];
                const readProgressPct = Math.min(100, Math.round((new Set(bookReadPages).size / book.totalPages) * 100));
                return (
                  <div
                    key={book.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#101538] transition"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-bold text-amber-400">{book.discipline}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="font-bold text-white">{isAr ? book.titleAr : book.titleEn}</span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono truncate">
                        {book.applicableStandards.join(' · ')} · {book.totalPages} {isAr ? 'صفحة' : 'pages'} · {readProgressPct}%
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => openBookAt(book)}
                        className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition cursor-pointer"
                      >
                        {isAr ? 'فتح الكتاب' : 'Open'}
                      </button>
                      {onOpenIn3DBook && (
                        <button
                          type="button"
                          onClick={() => onOpenIn3DBook(book.id, savedLastPages[book.id] || 1)}
                          className="px-3 py-2 rounded-xl bg-[#141a42] hover:bg-[#1d2660] border border-[#293575] text-amber-300 font-bold text-xs transition cursor-pointer"
                        >
                          {isAr ? 'عرض 3D' : '3D View'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* ========================================================================= */
        /* VIEW 2: ARCHIVAL EDITORIAL BOOK READER (1-PAGE & 2-PAGE SPREAD) */
        /* ========================================================================= */
        <div className={`space-y-4 ${isFullscreen ? 'fixed inset-0 z-50 bg-[#060814] p-4 sm:p-8 overflow-y-auto' : ''}`}>
          {/* Reader Top Utility Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0a0d24] border border-[#1e265c] p-3 sm:p-4 rounded-2xl shadow-xl">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                data-testid="reader-back-to-shelf"
                onClick={() => setActiveBookId(null)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#141b47] hover:bg-[#1d2766] text-xs font-bold text-amber-300 transition cursor-pointer shrink-0"
              >
                <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                <span>{isAr ? 'رف الكتب' : 'Bookshelf'}</span>
              </button>

              <div className="hidden sm:block border-s border-[#202758] ps-3 min-w-0">
                <span className="text-xs font-bold text-white block truncate max-w-xs lg:max-w-md">
                  {isAr ? activeBook.titleAr : activeBook.titleEn}
                </span>
                <span className="text-[10px] text-slate-400 font-mono block truncate">
                  {isAr ? 'مرجع تعليمي · 2026' : 'Educational reference · 2026'} · {isAr ? activeBook.authorAr : activeBook.authorEn}
                </span>
              </div>
            </div>

            {/* Reader Controls */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Paper Theme Selector */}
              <div className="flex items-center bg-[#12163b] border border-[#232c66] rounded-xl p-0.5 text-[11px] font-bold">
                {(
                  [
                    { id: 'parchment', labelAr: 'ورقي', labelEn: 'Parchment' },
                    { id: 'studio-white', labelAr: 'أبيض', labelEn: 'Studio' },
                    { id: 'midnight-ink', labelAr: 'ليلي', labelEn: 'Night' },
                  ] as const
                ).map((themeOpt) => (
                  <button
                    key={themeOpt.id}
                    type="button"
                    data-testid={`reader-theme-${themeOpt.id}`}
                    onClick={() => setPaperTheme(themeOpt.id)}
                    className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                      paperTheme === themeOpt.id
                        ? 'bg-amber-500 text-slate-950 font-black'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {isAr ? themeOpt.labelAr : themeOpt.labelEn}
                  </button>
                ))}
              </div>

              {/* 1-Page / 2-Page Spread Toggle */}
              {readerView === 'pages' && (
                <button
                  type="button"
                  data-testid="reader-toggle-spread"
                  onClick={() => setSpreadMode((prev) => (prev === 'spread' ? 'single' : 'spread'))}
                  className={`hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    spreadMode === 'spread'
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400/50'
                      : 'bg-[#12163b] text-slate-300 border-[#232c66]'
                  }`}
                  title={isAr ? 'تبديل بين صفحة مفردة وصفحتين متقابلتين' : 'Toggle Single Page / 2-Page Book Spread'}
                >
                  {spreadMode === 'spread' ? <Columns2 className="w-3.5 h-3.5" /> : <FileText className="w-3.5 h-3.5" />}
                  <span>{spreadMode === 'spread' ? (isAr ? 'صفحتان' : '2-Page') : (isAr ? 'صفحة' : '1-Page')}</span>
                </button>
              )}

              {/* In-book Search */}
              <button
                type="button"
                data-testid="reader-toggle-search"
                onClick={() => {
                  setIsBookSearchOpen((prev) => !prev);
                  setIsTocOpen(false);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs transition cursor-pointer ${
                  isBookSearchOpen
                    ? 'bg-sky-500/20 text-sky-300 border-sky-400'
                    : 'bg-[#12163b] text-slate-200 border-[#232c66] hover:bg-[#191f52]'
                }`}
                title={isAr ? 'البحث داخل صفحات الكتاب' : 'Search Inside Book'}
              >
                <Search className="w-3.5 h-3.5 text-sky-400" />
              </button>

              {/* Table of Contents */}
              <button
                type="button"
                onClick={() => {
                  setIsTocOpen((prev) => !prev);
                  setIsBookSearchOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#12163b] hover:bg-[#191f52] border border-[#232c66] text-xs text-slate-200 transition cursor-pointer"
                title={isAr ? 'فهرس الكتاب' : 'Table of Contents'}
              >
                <Menu className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden md:inline">{isAr ? 'فهرس الكتاب' : 'Index'}</span>
              </button>

              {/* Margin Study Notes Toggle */}
              {currentPage && (
                <button
                  type="button"
                  data-testid="reader-toggle-notes"
                  onClick={() => setIsNotesOpen((prev) => !prev)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    isNotesOpen || currentNoteText
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/60'
                      : 'bg-[#12163b] text-slate-300 border-[#232c66] hover:text-white'
                  }`}
                  title={isAr ? 'ملاحظات الدراسة الهامشية' : 'Page Margin Study Notes'}
                >
                  <StickyNote className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="hidden xl:inline">{isAr ? 'ملاحظات' : 'Notes'}</span>
                </button>
              )}

              {/* Bookmark Toggle */}
              {currentPage && (
                <button
                  type="button"
                  onClick={() => toggleBookmark(activeBook.id, currentPage.pageNumber)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    (bookmarks[activeBook.id] || []).includes(currentPage.pageNumber)
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                      : 'bg-[#12163b] text-slate-400 border-[#232c66] hover:text-white'
                  }`}
                  title={isAr ? 'علامة مرجعية' : 'Bookmark Page'}
                >
                  <Bookmark className="w-3.5 h-3.5 text-amber-400" />
                </button>
              )}

              {/* Font Size Adjuster */}
              <div className="flex items-center bg-[#12163b] border border-[#232c66] rounded-xl p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setFontSize('sm')}
                  className={`px-2 py-1 rounded-lg cursor-pointer ${fontSize === 'sm' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400 hover:text-white'}`}
                >
                  A-
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize('md')}
                  className={`px-2 py-1 rounded-lg cursor-pointer ${fontSize === 'md' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400 hover:text-white'}`}
                >
                  A
                </button>
                <button
                  type="button"
                  onClick={() => setFontSize('lg')}
                  className={`px-2 py-1 rounded-lg cursor-pointer ${fontSize === 'lg' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400 hover:text-white'}`}
                >
                  A+
                </button>
              </div>

              {/* Printable Chapter Study Sheet */}
              {currentPage && (
                <button
                  type="button"
                  data-testid="reader-open-study-sheet"
                  onClick={() => setIsStudySheetOpen(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#12163b] hover:bg-[#191f52] border border-[#232c66] text-xs font-bold text-sky-300 transition cursor-pointer"
                  title={isAr ? 'ورقة دراسة قابلة للطباعة لهذا الفصل' : 'Printable Chapter Study Sheet'}
                >
                  <FileText className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden xl:inline">{isAr ? 'ورقة دراسة' : 'Study Sheet'}</span>
                </button>
              )}

              {/* Print Chapter */}
              <button
                type="button"
                onClick={() => window.print()}
                className="p-2 rounded-xl bg-[#12163b] hover:bg-[#191f52] border border-[#232c66] text-slate-200 transition cursor-pointer"
                title={isAr ? 'طباعة الفصل' : 'Print Chapter'}
              >
                <Printer className="w-3.5 h-3.5 text-slate-300" />
              </button>

              {/* Fullscreen Toggle */}
              <button
                type="button"
                onClick={() => setIsFullscreen((prev) => !prev)}
                className="p-2 rounded-xl bg-[#12163b] hover:bg-[#191f52] border border-[#232c66] text-slate-200 transition cursor-pointer"
                title={isAr ? 'ملء الشاشة' : 'Fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 text-emerald-400" /> : <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>

              {onOpenIn3DBook && currentPage && (
                <button
                  type="button"
                  onClick={() => onOpenIn3DBook(activeBook.id, currentPage.pageNumber)}
                  className="px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-xs font-bold text-amber-300 transition cursor-pointer"
                >
                  {isAr ? 'الوضع 3D' : '3D Spread'}
                </button>
              )}
            </div>
          </div>

          {/* Reader Mode Switch: Book Pages vs. University Syllabus & Worked Problems */}
          <div
            role="tablist"
            aria-label={isAr ? 'وضع قراءة المرجع' : 'Textbook study mode'}
            className="flex flex-wrap items-center gap-2 bg-[#0a0d24] border border-[#1e265c] p-2 rounded-2xl"
          >
            <button
              type="button"
              role="tab"
              aria-selected={readerView === 'pages'}
              data-testid="reader-mode-pages"
              onClick={() => setReaderView('pages')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                readerView === 'pages'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'bg-[#12163b] text-slate-300 hover:text-white border border-[#232c66]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isAr ? `صفحات الكتاب (${activeBook.totalPages})` : `Book Pages (${activeBook.totalPages})`}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={readerView === 'academic'}
              data-testid="reader-mode-academic"
              onClick={() => {
                setReaderView('academic');
                setIsTocOpen(false);
                setIsBookSearchOpen(false);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                readerView === 'academic'
                  ? 'bg-amber-500 text-slate-950 font-black shadow-sm'
                  : 'bg-[#12163b] text-slate-300 hover:text-white border border-[#232c66]'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>{isAr ? 'المنهج الجامعي والمسائل والمعمل' : 'University Syllabus, Math & Lab'}</span>
            </button>
          </div>

          {/* Search Inside Book Panel */}
          {isBookSearchOpen && (
            <div className="bg-[#0c0f2b] border border-sky-500/40 rounded-3xl p-5 shadow-2xl space-y-3 animate-fadeIn">
              <div className="flex items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className={`absolute top-2.5 ${isAr ? 'right-3' : 'left-3'} w-4 h-4 text-sky-400`} />
                  <input
                    type="search"
                    value={bookSearchQuery}
                    onChange={(e) => setBookSearchQuery(e.target.value)}
                    placeholder={isAr ? 'ابحث داخل فصول ونصوص الكتاب الحالي…' : 'Search inside this textbook…'}
                    className={`w-full bg-[#090c22] border border-[#242e68] rounded-xl py-2 text-xs text-white focus:outline-none focus:border-sky-400 ${
                      isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
                    }`}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsBookSearchOpen(false)}
                  className="p-2 rounded-xl bg-[#14193d] text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {bookSearchMatches.map(({ page, index }) => (
                  <button
                    key={page.pageNumber}
                    type="button"
                    onClick={() => {
                      setCurrentPageIndex(index);
                      setIsBookSearchOpen(false);
                    }}
                    className="text-start p-3 rounded-xl bg-[#090c22] hover:bg-[#141a44] border border-[#1f275c] text-xs transition cursor-pointer"
                  >
                    <span className="font-mono text-amber-400 font-bold block">
                      {isAr ? `صفحة ${page.pageNumber}` : `Page ${page.pageNumber}`} · {isAr ? page.chapterTitleAr : page.chapterTitleEn}
                    </span>
                    <span className="text-white font-bold block truncate mt-0.5">
                      {isAr ? page.pageTitleAr : page.pageTitleEn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Table of Contents Drawer */}
          {isTocOpen && (
            <div className="bg-[#0c0f2b] border-2 border-amber-500/50 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between pb-3 border-b border-[#21295c]">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  <h4 className="text-base font-black text-white">
                    {isAr ? 'فهرس فصول ومحتويات الكتاب' : 'Textbook Table of Contents'}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTocOpen(false)}
                  className="p-1.5 rounded-lg bg-[#14193d] hover:bg-[#1e2554] text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 max-h-96 overflow-y-auto pr-1">
                {activeBook.pages.map((p, idx) => {
                  const isCurrent = idx === currentPageIndex;
                  const isBookmarked = (bookmarks[activeBook.id] || []).includes(p.pageNumber);
                  const isRead = (readPages[activeBook.id] || []).includes(p.pageNumber);

                  return (
                    <button
                      key={p.pageNumber}
                      type="button"
                      onClick={() => {
                        setCurrentPageIndex(idx);
                        setIsTocOpen(false);
                      }}
                      className={`text-start p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isCurrent
                          ? 'bg-[#1e2554] border-amber-400 text-white font-bold'
                          : 'bg-[#090c24] border-[#1d234d] text-slate-300 hover:bg-[#14193d] hover:text-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono text-amber-400 block font-bold">
                          {isAr ? `صفحة ${p.pageNumber}` : `Page ${p.pageNumber}`} · {isAr ? p.chapterTitleAr : p.chapterTitleEn}
                        </span>
                        <span className="text-xs font-bold truncate block">
                          {isAr ? p.pageTitleAr : p.pageTitleEn}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isBookmarked && <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />}
                        {isRead && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Margin Study Notes Panel */}
          {isNotesOpen && currentPage && (
            <div
              data-testid="reader-margin-notes-panel"
              className="bg-[#0b1128] border border-emerald-500/40 rounded-2xl p-4 sm:p-5 space-y-2.5 shadow-xl animate-fadeIn"
            >
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-bold text-emerald-300 flex items-center gap-2">
                  <StickyNote className="w-4 h-4" />
                  <span>
                    {isAr
                      ? `ملاحظات هامشية — صفحة ${currentPage.pageNumber}: ${currentPage.pageTitleAr}`
                      : `Personal Margin Notes — Page ${currentPage.pageNumber}: ${currentPage.pageTitleEn}`}
                  </span>
                </label>
                <span className="text-[10px] font-mono text-slate-400">
                  {isAr ? 'تُحفظ تلقائياً محلياً' : 'Auto-saved locally'}
                </span>
              </div>
              <textarea
                rows={3}
                value={currentNoteText}
                onChange={(e) => updateMarginNote(activeBook.id, currentPage.pageNumber, e.target.value)}
                placeholder={
                  isAr
                    ? 'سجّل هنا تلخيص المعادلات، حدود الكود ASME/API، أو ملاحظاتك الميدانية…'
                    : 'Record governing formulas, ASME/API limits, or inspection notes for this page…'
                }
                className="w-full rounded-xl bg-[#070a18] border border-[#1d2852] p-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-400 leading-relaxed"
              />
            </div>
          )}

          {/* ================= UNIVERSITY ACADEMIC COMPANION VIEW ================= */}
          {readerView === 'academic' && (
            <AcademicCompanionPanel
              bookId={activeBook.id}
              bookTitle={isAr ? activeBook.titleAr : activeBook.titleEn}
              language={language}
              paperTheme={paperTheme}
            />
          )}

          {/* ================= ARCHIVAL EDITORIAL BOOK SPREAD ================= */}
          {readerView === 'pages' && currentPage && (
            <div
              data-testid="archival-book-stage"
              data-paper-theme={paperTheme}
              data-spread-mode={spreadMode}
              className="relative rounded-[28px] p-2 sm:p-3 bg-gradient-to-br from-[#2a1f16] via-[#4a3522] to-[#231911] border border-[#6e5034]/60 shadow-[0_28px_70px_rgba(0,0,0,0.45)]"
            >
              <div
                className={`relative rounded-2xl overflow-hidden grid ${
                  spreadMode === 'spread' ? 'lg:grid-cols-2' : 'grid-cols-1 max-w-4xl mx-auto'
                } transition-all duration-200 ${
                  isFlipping
                    ? flipDirection === 'next'
                      ? 'opacity-60 scale-[0.995]'
                      : 'opacity-60 scale-[0.995]'
                    : 'opacity-100 scale-100'
                }`}
              >
                {/* Central Book Spine Gutter Shadow in 2-Page Spread */}
                {spreadMode === 'spread' && (
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block pointer-events-none absolute inset-y-0 start-1/2 -translate-x-1/2 w-8 z-20 bg-gradient-to-r ${paperPalette.gutter}`}
                  />
                )}

                {/* FACING LEFT/RIGHT PREVIOUS PAGE IN 2-PAGE SPREAD */}
                {spreadMode === 'spread' && (
                  <aside
                    aria-label={isAr ? 'الصفحة المقابلة في الكتاب المفتوح' : 'Facing previous page'}
                    className={`hidden lg:flex flex-col justify-between p-8 xl:p-10 border ${paperPalette.facing} min-h-[640px]`}
                  >
                    {facingPage ? (
                      <>
                        <div className="space-y-5">
                          <div className={`flex items-center justify-between gap-2 pb-3 border-b text-[11px] font-mono ${paperPalette.border}`}>
                            <span className={`font-bold ${paperPalette.kicker}`}>
                              {isAr ? facingPage.chapterTitleAr : facingPage.chapterTitleEn}
                            </span>
                            <span className={paperPalette.muted}>{facingPage.pageNumber}</span>
                          </div>
                          <h3 className={`text-xl font-serif font-bold leading-snug ${paperPalette.heading}`}>
                            {isAr ? facingPage.pageTitleAr : facingPage.pageTitleEn}
                          </h3>
                          {((isAr ? facingPage.learningObjectivesAr : facingPage.learningObjectivesEn) || facingPage.learningObjectivesAr)?.length ? (
                            <div
                              data-testid="facing-chapter-learning-objectives"
                              className={`p-3.5 rounded-xl border space-y-1.5 ${
                                paperTheme === 'midnight-ink'
                                  ? 'bg-sky-950/35 border-sky-500/35 text-slate-200'
                                  : paperTheme === 'studio-white'
                                  ? 'bg-sky-50 border-sky-200 text-slate-800'
                                  : 'bg-[#EDE6D6] border-[#C9B89B] text-[#2C241B]'
                              }`}
                            >
                              <span className={`text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 ${paperTheme === 'midnight-ink' ? 'text-sky-300' : 'text-sky-800'}`}>
                                <Target className="w-3.5 h-3.5 shrink-0" />
                                <span>{isAr ? 'أهداف التعلم لهذا الفصل:' : 'Chapter Learning Objectives:'}</span>
                              </span>
                              <ul className="space-y-1 text-[11px] leading-relaxed list-disc list-inside">
                                {((isAr ? facingPage.learningObjectivesAr : facingPage.learningObjectivesEn) || facingPage.learningObjectivesAr || []).map((obj, idx) => (
                                  <li key={idx}>{obj}</li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                          <p className={`text-sm font-serif leading-[1.95] whitespace-pre-line ${paperPalette.body}`}>
                            {isAr ? facingPage.contentAr : facingPage.contentEn}
                          </p>
                          {facingPage.formula && (
                            <div className={`p-4 rounded-xl border text-center space-y-1.5 ${paperPalette.formulaBox}`}>
                              <FormulaDisplay latex={facingPage.formula.latex} />
                              <span className={`text-[11px] block ${paperPalette.muted}`}>
                                {isAr ? facingPage.formula.descriptionAr : facingPage.formula.descriptionEn}
                              </span>
                            </div>
                          )}
                          {facingPage.keyPointsAr && (
                            <div className={`p-4 rounded-xl border space-y-2 ${paperPalette.keyPointsBox}`}>
                              <span className={`text-[11px] font-black uppercase tracking-wider block ${paperPalette.kicker}`}>
                                {isAr ? 'مبادئ الفصل:' : 'Chapter Highlights:'}
                              </span>
                              <ul className="space-y-1.5 text-xs">
                                {(isAr ? facingPage.keyPointsAr : facingPage.keyPointsEn || facingPage.keyPointsAr).map((kp, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <span className="text-amber-600 font-bold">◆</span>
                                    <span>{kp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        <div className={`pt-4 mt-6 border-t flex items-center justify-between text-[11px] font-mono ${paperPalette.border} ${paperPalette.muted}`}>
                          <span>{isAr ? activeBook.titleAr : activeBook.titleEn}</span>
                          <span>{facingPage.pageNumber}</span>
                        </div>
                      </>
                    ) : (
                      /* Engraved Inside Front Cover Flyleaf on Page 1 */
                      <div className="h-full flex flex-col items-center justify-center text-center px-6 py-10 space-y-4">
                        <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center ${paperPalette.border}`}>
                          <BookOpen className={`w-8 h-8 ${paperPalette.kicker}`} />
                        </div>
                        <span className={`text-[11px] font-mono tracking-[0.22em] uppercase ${paperPalette.muted}`}>
                          INSCO EDUCATIONAL REFERENCE · 2026
                        </span>
                        <h3 className={`text-2xl font-serif font-bold leading-snug max-w-sm ${paperPalette.heading}`}>
                          {isAr ? activeBook.titleAr : activeBook.titleEn}
                        </h3>
                        <p className={`text-xs max-w-sm leading-relaxed ${paperPalette.muted}`}>
                          {isAr ? activeBook.coverSummaryAr : activeBook.coverSummaryEn}
                        </p>
                        <div className={`pt-3 border-t w-48 text-[11px] font-mono ${paperPalette.border} ${paperPalette.muted}`}>
                          {activeBook.applicableStandards.slice(0, 3).join(' · ')}
                        </div>
                      </div>
                    )}
                  </aside>
                )}

                {/* ACTIVE READING SHEET */}
                <article
                  className={`p-6 sm:p-9 xl:p-11 border flex flex-col justify-between min-h-[640px] ${paperPalette.sheet}`}
                >
                  <div className="space-y-6">
                    {/* Running Chapter Header */}
                    <div className={`border-b pb-4 ${paperPalette.border}`}>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className={`font-bold tracking-wider ${paperPalette.kicker}`}>
                          {isAr ? currentPage.chapterTitleAr : currentPage.chapterTitleEn}
                        </span>
                        <span className={paperPalette.muted}>
                          {isAr
                            ? `صفحة ${currentPage.pageNumber} من ${activeBook.totalPages}`
                            : `Page ${currentPage.pageNumber} of ${activeBook.totalPages}`}
                        </span>
                      </div>

                      <h2 className={`text-2xl sm:text-3xl font-serif font-black mt-3 leading-tight ${paperPalette.heading}`}>
                        {isAr ? currentPage.pageTitleAr : currentPage.pageTitleEn}
                      </h2>
                    </div>

                    {/* Phase-1 technical review gate — publication-blocked pages declare themselves */}
                    {pageReviewEntry && pageReviewBlocked ? (
                      <section
                        data-testid="page-technical-review-banner"
                        aria-label={isAr ? 'بوابة المراجعة الفنية للصفحة' : 'Page technical review gate'}
                        className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${
                          pageReviewEntry.risk === 'critical'
                            ? 'border-red-500/50 bg-red-950/40 text-red-100'
                            : 'border-amber-500/50 bg-amber-950/40 text-amber-100'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs font-black">
                          <ShieldAlert className="w-4 h-4 shrink-0" />
                          <span>
                            {isAr ? 'بوابة المراجعة الفنية' : 'Technical review gate'}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full border text-[11px] ${
                            pageReviewEntry.risk === 'critical'
                              ? 'border-red-400/60 text-red-200'
                              : 'border-amber-400/60 text-amber-200'
                          }`}>
                            {reviewRiskLabel(pageReviewEntry.risk, isAr)}
                          </span>
                          <span className="px-2 py-0.5 rounded-full border border-slate-400/50 text-[11px] text-slate-200">
                            {reviewStatusLabel(pageReviewEntry.status, isAr)}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm leading-relaxed">
                          {isAr ? pageReviewEntry.issueAr : pageReviewEntry.issueEn}
                        </p>
                        <p className={`text-xs leading-relaxed font-semibold ${
                          pageReviewEntry.risk === 'critical' ? 'text-red-200' : 'text-amber-200'
                        }`}>
                          <span className="font-black">
                            {isAr ? 'الإجراء المطلوب: ' : 'Required action: '}
                          </span>
                          {isAr ? pageReviewEntry.requiredActionAr : pageReviewEntry.requiredActionEn}
                        </p>
                        {pageReviewEntry.revisionNoteAr ? (
                          <p className="text-[11px] leading-relaxed opacity-90">
                            <span className="font-black">
                              {isAr ? 'حالة الإصلاح: ' : 'Revision status: '}
                            </span>
                            {isAr
                              ? `${pageReviewEntry.revisionNoteAr} (${pageReviewEntry.contentRevisedAt})`
                              : `${pageReviewEntry.revisionNoteEn} (${pageReviewEntry.contentRevisedAt})`}
                          </p>
                        ) : null}
                        <p className="text-[11px] opacity-80">
                          {isAr
                            ? 'هذه مادة تعليمية غير معتمدة فنياً؛ لا تُستخدم كحد قبول مرجعي قبل رفع الحظر بمراجعة موقّعة وبصمة محتوى.'
                            : 'Educational content not yet technically approved; do not use it as a reference acceptance limit until the block is lifted by a signed review with a content fingerprint.'}
                        </p>
                      </section>
                    ) : null}

                    {/* Chapter Learning Objectives (Start of Chapter) */}
                    {((isAr ? currentPage.learningObjectivesAr : currentPage.learningObjectivesEn) || currentPage.learningObjectivesAr)?.length ? (
                      <section
                        data-testid="chapter-learning-objectives"
                        aria-label={isAr ? 'أهداف التعلم لهذا الفصل' : 'Chapter Learning Objectives'}
                        className={`p-4 sm:p-5 rounded-2xl border space-y-2.5 ${
                          paperTheme === 'midnight-ink'
                            ? 'bg-sky-950/35 border-sky-500/40 text-slate-100'
                            : paperTheme === 'studio-white'
                            ? 'bg-sky-50/90 border-sky-200 text-slate-900'
                            : 'bg-[#EDE6D6] border-[#C9B89B] text-[#282018]'
                        }`}
                      >
                        <div className={`text-xs font-black uppercase tracking-wider flex items-center gap-2 ${paperTheme === 'midnight-ink' ? 'text-sky-300' : 'text-sky-800'}`}>
                          <Target className="w-4 h-4 shrink-0" />
                          <span>{isAr ? 'أهداف التعلم لهذا الفصل' : 'Chapter Learning Objectives'}</span>
                        </div>
                        <p className={`text-[11px] ${paperPalette.muted}`}>
                          {isAr
                            ? 'بعد دراسة هذا الفصل، يُتوقع أن يكون الطالب قادراً على:'
                            : 'Upon completing this chapter, you will be able to:'}
                        </p>
                        <ul className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
                          {((isAr ? currentPage.learningObjectivesAr : currentPage.learningObjectivesEn) || currentPage.learningObjectivesAr || []).map((obj, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className={`font-mono font-bold text-xs mt-0.5 shrink-0 ${paperTheme === 'midnight-ink' ? 'text-sky-300' : 'text-sky-800'}`}>
                                {idx + 1}.
                              </span>
                              <span>{obj}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ) : null}

                    {/* Editorial Body Typography with First-Letter Drop Cap */}
                    <div className={`space-y-6 ${fontClasses}`}>
                      <p
                        className={`whitespace-pre-line font-serif leading-[2.05] ${paperPalette.body} first-letter:text-4xl first-letter:font-black first-letter:float-start first-letter:me-2.5 first-letter:leading-none ${
                          paperTheme === 'midnight-ink' ? 'first-letter:text-amber-400' : 'first-letter:text-[#92561B]'
                        }`}
                      >
                        {isAr ? currentPage.contentAr : currentPage.contentEn}
                      </p>

                      {currentPage.relatedReferences && currentPage.relatedReferences.length > 0 && (
                        <div data-testid="book-cross-references" className={`rounded-2xl border p-4 space-y-2 ${paperPalette.keyPointsBox}`}>
                          <h4 className={`text-xs font-black ${paperPalette.kicker}`}>{isAr ? 'استكمل الموضوع في المرجع الرئيسي' : 'Continue in the canonical reference'}</h4>
                          {currentPage.relatedReferences.map(reference => (
                            <button key={`${reference.bookId}-${reference.pageNumber}`} type="button"
                              data-testid={`book-cross-reference-${reference.bookId}-${reference.pageNumber}`}
                              onClick={() => {
                                const targetBook = NDT_TEXTBOOK_MANIFEST.find(book => book.id === reference.bookId);
                                if (!targetBook) return;
                                setActiveBook(null);
                                setIsBookLoading(true);
                                setActiveBookId(targetBook.id);
                                setCurrentPageIndex(Math.min(Math.max(reference.pageNumber - 1, 0), targetBook.totalPages - 1));
                                setIsTocOpen(false);
                                setIsBookSearchOpen(false);
                              }}
                              className="block w-full rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-start text-xs font-bold text-cyan-700 hover:border-cyan-500 dark:text-cyan-200">
                              {isAr ? reference.labelAr : reference.labelEn} · {isAr ? `صفحة ${reference.pageNumber}` : `Page ${reference.pageNumber}`}
                            </button>
                          ))}
                        </div>
                      )}
                      {/* Typeset Governing Formula */}
                      {currentPage.formula && (
                        <div className={`p-5 rounded-2xl border text-center space-y-2 shadow-inner ${paperPalette.formulaBox}`}>
                          <span className={`text-[11px] block font-sans ${paperPalette.muted}`}>
                            {isAr ? currentPage.formula.descriptionAr : currentPage.formula.descriptionEn}
                          </span>
                          <FormulaDisplay latex={currentPage.formula.latex} />
                        </div>
                      )}

                      {/* Governing Key Principles */}
                      {currentPage.keyPointsAr && (
                        <div className={`p-4 sm:p-5 rounded-2xl border space-y-2 ${paperPalette.keyPointsBox}`}>
                          <span className={`text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${paperPalette.kicker}`}>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{isAr ? 'النقاط الهندسية الحاكمة:' : 'Governing Engineering Principles:'}</span>
                          </span>
                          <ul className="space-y-2 text-xs sm:text-sm">
                            {(isAr ? currentPage.keyPointsAr : currentPage.keyPointsEn || currentPage.keyPointsAr).map((kp, kIdx) => (
                              <li key={kIdx} className="flex items-start gap-2">
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{kp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Embedded Page-Focused Micro-Simulator */}
                      {currentPage.experimentId && (
                        <InteractiveBookExperiment
                          experimentId={currentPage.experimentId}
                          language={language}
                          scope="lesson"
                          topicFocus={currentPage.experimentFocus}
                          lessonTitleAr={currentPage.pageTitleAr}
                          lessonTitleEn={currentPage.pageTitleEn}
                        />
                      )}

                      {/* Page Self-Assessment Quiz */}
                      {currentPage.quizQuestion && (
                        <div className={`p-5 rounded-2xl border space-y-4 ${paperPalette.quizBox}`}>
                          <div className="flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-amber-500" />
                            <h4 className="text-sm sm:text-base font-bold">
                              {isAr ? 'اختبار الفهم المعياري للصفحة' : 'Page Self-Assessment Review'}
                            </h4>
                          </div>

                          <p className="text-xs sm:text-sm font-semibold">
                            {isAr ? currentPage.quizQuestion.questionAr : currentPage.quizQuestion.questionEn}
                          </p>

                          <div className="space-y-2">
                            {(isAr ? currentPage.quizQuestion.optionsAr : currentPage.quizQuestion.optionsEn).map((opt, oIdx) => {
                              const answerKey = `${activeBook.id}_${currentPage.pageNumber}`;
                              const selected = pageQuizAnswers[answerKey];
                              const hasAnswered = selected !== undefined;
                              const isCorrect = oIdx === currentPage.quizQuestion?.correctIndex;

                              let btnClasses = paperPalette.quizOpt;
                              if (hasAnswered) {
                                if (isCorrect) {
                                  btnClasses = 'bg-emerald-600/20 border-emerald-500 text-emerald-700 dark:text-emerald-200 font-bold';
                                } else if (selected === oIdx) {
                                  btnClasses = 'bg-rose-600/20 border-rose-500 text-rose-700 dark:text-rose-200 font-bold';
                                } else {
                                  btnClasses = `${paperPalette.quizOpt} opacity-50`;
                                }
                              }

                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => handleQuizAnswer(activeBook.id, currentPage.pageNumber, oIdx)}
                                  className={`w-full text-start p-3 rounded-xl border text-xs leading-relaxed transition-all cursor-pointer flex items-center justify-between gap-3 ${btnClasses}`}
                                >
                                  <span>{opt}</span>
                                  {hasAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
                                </button>
                              );
                            })}
                          </div>

                          {pageQuizAnswers[`${activeBook.id}_${currentPage.pageNumber}`] !== undefined && (
                            <div className={`p-3.5 rounded-xl border text-xs leading-relaxed ${paperPalette.formulaBox}`}>
                              <strong className="block mb-1">
                                {isAr ? 'التفسير العلمي:' : 'Technical Explanation:'}
                              </strong>
                              {isAr ? currentPage.quizQuestion.explanationAr : currentPage.quizQuestion.explanationEn}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Running Folio Footer & Navigation Controls */}
                  <div className={`border-t pt-5 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 ${paperPalette.border}`}>
                    <button
                      type="button"
                      onClick={goToPrevPage}
                      disabled={currentPageIndex === 0}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                        currentPageIndex === 0
                          ? 'opacity-40 cursor-not-allowed'
                          : 'bg-slate-800/10 hover:bg-slate-800/20 dark:bg-white/10 dark:hover:bg-white/15'
                      }`}
                    >
                      <ChevronLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                      <span>{isAr ? 'الصفحة السابقة' : 'Previous Page'}</span>
                    </button>

                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-mono font-bold ${paperPalette.kicker}`}>
                        {currentPage.pageNumber} / {activeBook.totalPages}
                      </span>
                      <div className="w-28 bg-black/15 dark:bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-amber-500 h-full rounded-full transition-all"
                          style={{ width: `${(currentPage.pageNumber / activeBook.totalPages) * 100}%` }}
                        />
                      </div>
                      {onOpenQuiz && (
                        <button
                          type="button"
                          onClick={() => onOpenQuiz(activeBook.discipline)}
                          className={`text-[11px] font-bold hover:underline cursor-pointer ${paperPalette.kicker}`}
                        >
                          {isAr ? 'اختبار التخصص' : 'Track Exam'}
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={goToNextPage}
                      disabled={currentPageIndex === activeBook.pages.length - 1}
                      className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition cursor-pointer ${
                        currentPageIndex === activeBook.pages.length - 1
                          ? 'opacity-40 cursor-not-allowed bg-amber-500/40 text-slate-900'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-md'
                      }`}
                    >
                      <span>{isAr ? 'الصفحة التالية' : 'Next Page'}</span>
                      <ChevronRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </article>
              </div>
            </div>
          )}

          {/* Printable Chapter Study Sheet Modal */}
          {isStudySheetOpen && currentPage && (() => {
            const chapterStartPage =
              activeBook.pages.find((p) => p.chapterTitleEn === currentPage.chapterTitleEn) || currentPage;
            const objectives =
              (isAr ? chapterStartPage.learningObjectivesAr : chapterStartPage.learningObjectivesEn) ||
              chapterStartPage.learningObjectivesAr ||
              [];
            const enrichment = ACADEMIC_BOOK_ENRICHMENTS[activeBook.id];
            const firstExample = enrichment?.workedExamples[0];

            return (
              <div
                data-testid="chapter-study-sheet-modal"
                role="dialog"
                aria-modal="true"
                aria-label={isAr ? 'ورقة دراسة الفصل القابلة للطباعة' : 'Printable Chapter Study Sheet'}
                className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-4 sm:p-8 print:static print:bg-white print:p-0"
              >
                <div className="w-full max-w-3xl rounded-3xl bg-white text-slate-900 shadow-2xl border border-slate-200 p-6 sm:p-9 space-y-6 print:shadow-none print:border-0 print:rounded-none">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
                    <div className="space-y-1">
                      <div className="text-[11px] font-mono font-bold text-amber-700 uppercase tracking-wider">
                        {isAr ? activeBook.titleAr : activeBook.titleEn} · {isAr ? 'الإصدار التعليمي 2026' : 'Educational Edition 2026'}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                        {isAr ? currentPage.chapterTitleAr : currentPage.chapterTitleEn}
                      </h3>
                      <p className="text-xs text-slate-600">
                        {isAr ? currentPage.pageTitleAr : currentPage.pageTitleEn} · {activeBook.applicableStandards.slice(0, 4).join(' · ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 print:hidden">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>{isAr ? 'طباعة / PDF' : 'Print / PDF'}</span>
                      </button>
                      <button
                        type="button"
                        data-testid="close-study-sheet-btn"
                        onClick={() => setIsStudySheetOpen(false)}
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                        aria-label={isAr ? 'إغلاق ورقة الدراسة' : 'Close study sheet'}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {objectives.length > 0 && (
                    <section className="rounded-2xl border border-sky-200 bg-sky-50 p-4 space-y-2">
                      <h4 className="text-xs font-black uppercase tracking-wider text-sky-900 flex items-center gap-1.5">
                        <Target className="w-4 h-4" />
                        <span>{isAr ? 'أهداف التعلم لهذا الفصل' : 'Chapter Learning Objectives'}</span>
                      </h4>
                      <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {objectives.map((obj, idx) => (
                          <li key={idx}>{obj}</li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {currentPage.keyPointsAr && currentPage.keyPointsAr.length > 0 && (
                    <section className="space-y-2">
                      <h4 className="text-xs font-black uppercase tracking-wider text-slate-700">
                        {isAr ? 'النقاط الهندسية الحاكمة' : 'Governing Engineering Principles'}
                      </h4>
                      <ul className="list-disc list-inside space-y-1 text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {(isAr ? currentPage.keyPointsAr : currentPage.keyPointsEn || currentPage.keyPointsAr).map((kp, idx) => (
                          <li key={idx}>{kp}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {currentPage.formula && (
                    <section className="rounded-2xl border border-slate-300 bg-slate-50 p-4 text-center space-y-1.5">
                      <span className="text-xs font-bold text-slate-600 block">
                        {isAr ? currentPage.formula.descriptionAr : currentPage.formula.descriptionEn}
                      </span>
                      <FormulaDisplay latex={currentPage.formula.latex} />
                    </section>
                  )}

                  {firstExample && (
                    <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
                      <h4 className="text-xs font-black text-emerald-900">
                        {isAr ? `مثال محلول: ${firstExample.titleAr}` : `Worked Example: ${firstExample.titleEn}`}
                      </h4>
                      <p className="text-xs text-slate-800">{isAr ? firstExample.problemAr : firstExample.problemEn}</p>
                      <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700">
                        {(isAr ? firstExample.stepsAr : firstExample.stepsEn).map((st, idx) => (
                          <li key={idx}>{st}</li>
                        ))}
                      </ol>
                      <p className="text-xs font-bold text-emerald-900 pt-1">
                        {isAr ? firstExample.resultAr : firstExample.resultEn}
                      </p>
                    </section>
                  )}

                  {currentNoteText && (
                    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 space-y-1">
                      <h4 className="text-xs font-black text-amber-900">
                        {isAr ? 'ملاحظات الطالب الهامشية' : 'Personal Margin Notes'}
                      </h4>
                      <p className="text-xs text-slate-800 whitespace-pre-line">{currentNoteText}</p>
                    </section>
                  )}

                  <footer className="border-t border-slate-200 pt-3 text-[11px] text-slate-500 leading-relaxed">
                    {isAr
                      ? 'ملاحظة أكاديمية: ورقة الدراسة هذه مرجع تعليمي للمذاكرة الذاتية فقط، وليست بديلاً عن أحدث إصدار مرخص من الكود أو مواصفة المشروع أو مراجعة Level III المختص.'
                      : 'Academic notice: this study sheet is an educational self-study aid only, not a substitute for the licensed current code edition, project specification, or qualified Level III review.'}
                  </footer>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};
