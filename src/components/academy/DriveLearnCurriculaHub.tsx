import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FolderKanban,
  FolderSync,
  FolderTree,
  Layers,
  Loader2,
  LogOut,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { Language } from '../../types';
import type { AcademyTab } from '../../academyTabs';
import type { EdbDocument, EdbIndexEntry } from '../../edb/types';
import {
  DEFAULT_INSCO_DRIVE_FOLDER_URL,
  classifyDriveItem,
  parseDriveFolderId,
} from '../../utils/driveOrganizer';
import {
  disconnectGoogleDrive,
  fetchDriveFileContent,
  getCachedDriveAccessToken,
  listDriveFolderTree,
  observeDriveAuth,
  signInWithGoogleDrive,
} from '../../client/googleDriveService';
import {
  buildDriveBookEntry,
  buildImportedSimulatorLab,
  type ImportedDriveSimulator,
  type ImportedVocationalBookEntry,
} from '../../utils/driveAcademyImporter';
import {
  getDriveCurriculumTracks,
  removeImportedVocationalBook,
  upsertDriveAcademyImport,
  useDriveAcademyLibrary,
} from '../../utils/driveAcademyStore';
import { getEdbProgress, readEdbProgress, textOf } from '../../utils/edbLibrary';
import { EdbFlipbook } from './EdbFlipbook';

interface DriveLearnCurriculaHubProps {
  language: Language;
  /** Compact mode avoids duplicating Drive auth/folder controls when EdbLibraryView renders GoogleDriveOrganizer. */
  compact?: boolean;
  onOpenLab?: (tab: AcademyTab) => void;
  onOpenEdbTab?: () => void;
}

export const DriveLearnCurriculaHub: React.FC<DriveLearnCurriculaHubProps> = ({
  language,
  compact = false,
  onOpenLab,
  onOpenEdbTab,
}) => {
  const isAr = language === 'ar';
  const driveLibrary = useDriveAcademyLibrary();

  const [folderInput, setFolderInput] = useState(DEFAULT_INSCO_DRIVE_FOLDER_URL);
  const [needsAuth, setNeedsAuth] = useState(() => !getCachedDriveAccessToken());
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState<{ done: number; total: number; folderName?: string }>({
    done: 0,
    total: 0,
  });
  const [includeInteractiveAsCurricula, setIncludeInteractiveAsCurricula] = useState(false);
  const [showFolderInput, setShowFolderInput] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [activeBook, setActiveBook] = useState<{ doc: EdbDocument; entry: EdbIndexEntry } | null>(null);
  const [progressMap, setProgressMap] = useState<Record<string, ReturnType<typeof getEdbProgress>>>(() =>
    readEdbProgress()
  );

  useEffect(() => {
    return observeDriveAuth(
      user => {
        setNeedsAuth(false);
        setAuthEmail(user.email);
      },
      user => {
        setNeedsAuth(true);
        setAuthEmail(user?.email ?? null);
      }
    );
  }, []);

  useEffect(() => {
    if (!activeBook) setProgressMap(readEdbProgress());
  }, [activeBook, driveLibrary.books.length]);

  const tracks = useMemo(() => getDriveCurriculumTracks(driveLibrary.books), [driveLibrary.books]);

  const disciplines = useMemo(() => {
    const set = new Set<string>();
    for (const b of driveLibrary.books) set.add(b.discipline);
    return Array.from(set).sort();
  }, [driveLibrary.books]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return driveLibrary.books.filter(entry => {
      const path = (entry.folderPath || '/').trim() || '/';
      if (selectedTrack !== 'all' && path !== selectedTrack) return false;
      if (selectedDiscipline !== 'all' && entry.discipline !== selectedDiscipline) return false;
      if (!q) return true;
      return `${entry.book.metadata.title.ar} ${entry.book.metadata.title.en} ${entry.discipline} ${path} ${(entry.indexEntry.standards ?? []).join(' ')}`
        .toLowerCase()
        .includes(q);
    });
  }, [driveLibrary.books, searchQuery, selectedDiscipline, selectedTrack]);

  const handleSyncAllDriveCurricula = async () => {
    const folderId = parseDriveFolderId(folderInput);
    if (!folderId) {
      setError(isAr ? 'رابط أو معرّف مجلد Google Drive غير صالح.' : 'Invalid Google Drive folder URL or ID.');
      return;
    }

    setSyncing(true);
    setError(null);
    setNotice(null);
    setSyncProgress({ done: 0, total: 0 });

    try {
      let token = getCachedDriveAccessToken();
      if (!token) {
        const session = await signInWithGoogleDrive();
        token = session.accessToken;
        setNeedsAuth(false);
        setAuthEmail(session.user.email);
      }

      const tree = await listDriveFolderTree(token, folderId);
      const classified = tree.files.map(classifyDriveItem);

      if (classified.length === 0) {
        setNotice(
          isAr
            ? `تم مسح «${tree.folderName}» ولم يتم العثور على ملفات مناهج حالياً.`
            : `Scanned "${tree.folderName}" and found no curriculum files yet.`
        );
        setSyncing(false);
        return;
      }

      setSyncProgress({ done: 0, total: classified.length, folderName: tree.folderName });

      const newBooks: ImportedVocationalBookEntry[] = [];
      const newSims: ImportedDriveSimulator[] = [];

      for (let i = 0; i < classified.length; i += 1) {
        const item = classified[i];
        const extracted = await fetchDriveFileContent(token, item);
        if (item.category === 'simulators') {
          newSims.push(buildImportedSimulatorLab(item, extracted));
          if (includeInteractiveAsCurricula) {
            newBooks.push(buildDriveBookEntry(item, extracted));
          }
        } else {
          newBooks.push(buildDriveBookEntry(item, extracted));
        }
        setSyncProgress({ done: i + 1, total: classified.length, folderName: tree.folderName });
      }

      upsertDriveAcademyImport(newBooks, newSims);
      setSelectedTrack('all');
      setSelectedDiscipline('all');

      const folderCount = tree.subfolders?.length ?? getDriveCurriculumTracks(newBooks).length;
      setNotice(
        isAr
          ? `تمت إضافة كل مناهج «${tree.folderName}» في قسم تعلّم: ${newBooks.length} منهجاً/مادة عبر ${Math.max(1, folderCount)} مساراً${newSims.length ? ` (+ ${newSims.length} محاكي للمعامل)` : ''}.`
          : `Added all curricula from "${tree.folderName}" into Learn: ${newBooks.length} curriculum module(s) across ${Math.max(1, folderCount)} folder track(s)${newSims.length ? ` (+ ${newSims.length} lab simulator(s))` : ''}.`
      );
    } catch (err) {
      const status = (err as { status?: number } | null)?.status;
      if (status === 401) setNeedsAuth(true);
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSyncing(false);
    }
  };

  const handleDisconnect = async () => {
    await disconnectGoogleDrive();
    setNeedsAuth(true);
    setAuthEmail(null);
    setNotice(null);
  };

  if (activeBook) {
    return (
      <div className="space-y-3" dir={isAr ? 'rtl' : 'ltr'} data-testid="drive-learn-reader">
        <EdbFlipbook
          language={language}
          book={activeBook.doc}
          onClose={() => {
            setActiveBook(null);
            setProgressMap(readEdbProgress());
          }}
          onOpenLab={tab => {
            setActiveBook(null);
            onOpenLab?.(tab as AcademyTab);
          }}
        />
      </div>
    );
  }

  if (compact) {
    return (
      <div
        data-testid="drive-learn-curricula-compact"
        className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sky-500/30 bg-[#0d142c] px-4 py-3 text-xs"
        dir={isAr ? 'rtl' : 'ltr'}
      >
        <div className="flex items-center gap-2 text-sky-200 font-bold">
          <FolderTree className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? `مناهج Google Drive في قسم تعلّم: ${driveLibrary.books.length} منهجاً في ${Math.max(1, tracks.length)} مسار`
              : `Google Drive Curricula in Learn: ${driveLibrary.books.length} module(s) across ${Math.max(1, tracks.length)} track(s)`}
          </span>
        </div>
        <span className="text-[11px] text-slate-400">
          {isAr
            ? 'أداة المزامنة والرفع الكامل متاحة أدناه في هذه الصفحة'
            : 'Full sync & organizer controls are directly below on this page'}
        </span>
      </div>
    );
  }

  return (
    <section
      data-testid="drive-learn-curricula-hub"
      aria-label={isAr ? 'مناهج Google Drive في قسم تعلّم' : 'Google Drive curricula in Learn'}
      className="mb-6 rounded-3xl border border-sky-500/35 bg-gradient-to-br from-[#0e1630] via-[#0b1024] to-[#080b18] p-5 sm:p-6 space-y-4 shadow-xl"
      dir={isAr ? 'rtl' : 'ltr'}
    >
      {/* Top Banner */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-black tracking-wider text-sky-300">
            <FolderKanban className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isAr ? 'مناهج Google Drive · مدمجة داخل قسم تعلّم' : 'Google Drive Curricula · Integrated in Learn'}</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black text-white">
            {isAr
              ? 'مكتبة مناهج Drive الكاملة داخل قسم تعلّم'
              : 'All Google Drive Curricula Inside Learn'}
          </h3>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            {isAr
              ? 'استورد كل المناهج والكتب والمحاضرات من جميع المجلدات الفرعية على Google Drive بضغطة واحدة لتُحفظ وتُقرأ بالكامل داخل قسم تعلّم.'
              : 'Sync every curriculum, textbook, and lecture deck across all Google Drive subfolders into Learn with one click — stored locally and opened natively inside INSCO.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void handleSyncAllDriveCurricula()}
            disabled={syncing}
            data-testid="drive-learn-sync-all-btn"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-4 py-2.5 text-xs font-black text-slate-950 shadow-md transition cursor-pointer disabled:opacity-60"
          >
            {syncing ? (
              <Loader2 className="w-4 h-4 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <FolderSync className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {syncing
                ? isAr
                  ? `جارٍ إضافة المناهج (${syncProgress.done}/${Math.max(1, syncProgress.total)})...`
                  : `Syncing curricula (${syncProgress.done}/${Math.max(1, syncProgress.total)})...`
                : isAr
                ? 'إضافة كل المناهج من Google Drive'
                : 'Add All Curricula from Google Drive'}
            </span>
          </button>

          {!needsAuth && authEmail && (
            <button
              type="button"
              onClick={() => void handleDisconnect()}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-600 bg-slate-900/80 px-3 py-2 text-[11px] font-bold text-slate-200 hover:bg-slate-800 cursor-pointer"
              title={authEmail}
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'فصل الحساب' : 'Disconnect'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowFolderInput(prev => !prev)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#2d3666] bg-[#101633] px-3 py-2 text-[11px] font-bold text-sky-200 hover:border-sky-400 cursor-pointer"
          >
            {showFolderInput ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{isAr ? 'رابط المجلد' : 'Folder Link'}</span>
          </button>

          {onOpenEdbTab && (
            <button
              type="button"
              onClick={onOpenEdbTab}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-[11px] font-bold text-amber-200 hover:bg-amber-500/20 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'إدارة مكتبة EDB' : 'EDB Organizer'}</span>
            </button>
          )}
        </div>
      </div>

      {showFolderInput && (
        <div className="rounded-2xl border border-[#252e58] bg-[#0a0f24] p-3.5 space-y-2.5">
          <label className="block text-[11px] font-bold text-slate-300">
            {isAr ? 'رابط أو معرّف مجلد المناهج الرئيسي على Google Drive' : 'Google Drive Root Curricula Folder URL or ID'}
            <input
              type="text"
              dir="ltr"
              value={folderInput}
              onChange={e => setFolderInput(e.target.value)}
              placeholder="https://drive.google.com/drive/folders/..."
              className="mt-1.5 w-full rounded-xl border border-[#2d3666] bg-[#070b1a] px-3 py-2 text-xs font-mono text-slate-100 focus:border-sky-400 focus:outline-none"
            />
          </label>
          <label className="inline-flex items-center gap-2 text-[11px] text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeInteractiveAsCurricula}
              onChange={e => setIncludeInteractiveAsCurricula(e.target.checked)}
              className="accent-amber-500"
            />
            <span>
              {isAr
                ? 'تضمين جداول البيانات وملفات المعامل التفاعلية أيضاً ضمن قائمة المناهج المقروءة في تعلّم'
                : 'Also include interactive worksheets/simulators as readable curriculum modules in Learn'}
            </span>
          </label>
        </div>
      )}

      {syncing && syncProgress.total > 0 && (
        <div className="space-y-1 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3">
          <p className="text-[11px] font-bold text-amber-200">
            {isAr
              ? `جارٍ استيراد كل المناهج من «${syncProgress.folderName || 'Drive'}» (${syncProgress.done} / ${syncProgress.total})...`
              : `Importing all curricula from "${syncProgress.folderName || 'Drive'}" (${syncProgress.done} / ${syncProgress.total})...`}
          </p>
          <progress
            value={syncProgress.done}
            max={Math.max(1, syncProgress.total)}
            className="w-full h-2 overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-slate-800 [&::-webkit-progress-value]:bg-amber-400 [&::-moz-progress-bar]:bg-amber-400"
          />
        </div>
      )}

      {error && (
        <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {notice && (
        <div role="status" className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200 flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      {/* Imported Curricula Grid & Track Filters */}
      {driveLibrary.books.length > 0 ? (
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {driveLibrary.books.length} {isAr ? 'منهج مدمج' : 'imported curricula'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-[11px] font-bold text-sky-200">
                <FolderTree className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {tracks.length} {isAr ? 'مسار مجلدات' : 'folder tracks'}
                </span>
              </span>
            </div>

            <div className="relative min-w-[200px] flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 start-3" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                aria-label={isAr ? 'ابحث في مناهج Drive' : 'Search Drive curricula'}
                placeholder={isAr ? 'ابحث باسم المنهج أو المسار...' : 'Filter curricula or track...'}
                className="w-full rounded-xl border border-[#2d3666] bg-[#090e21] ps-8 pe-3 py-1.5 text-xs text-slate-100 focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Folder Track Filter Pills */}
          {tracks.length > 1 && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label={isAr ? 'مسارات مجلدات Drive' : 'Drive folder tracks'}>
              <button
                type="button"
                onClick={() => setSelectedTrack('all')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                  selectedTrack === 'all'
                    ? 'bg-sky-500 text-slate-950'
                    : 'border border-[#26305c] bg-[#0b1024] text-slate-300 hover:border-sky-400/50'
                }`}
              >
                {isAr ? `كل المسارات (${driveLibrary.books.length})` : `All Tracks (${driveLibrary.books.length})`}
              </button>
              {tracks.map(track => (
                <button
                  key={track.trackPath}
                  type="button"
                  onClick={() => setSelectedTrack(track.trackPath)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                    selectedTrack === track.trackPath
                      ? 'bg-sky-500 text-slate-950'
                      : 'border border-[#26305c] bg-[#0b1024] text-slate-300 hover:border-sky-400/50'
                  }`}
                >
                  {isAr ? track.labelAr : track.labelEn} ({track.books.length})
                </button>
              ))}
            </div>
          )}

          {/* Discipline Filter Pills */}
          {disciplines.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedDiscipline('all')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                  selectedDiscipline === 'all'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-[#131938] text-slate-300 hover:text-white'
                }`}
              >
                {isAr ? 'كل التخصصات' : 'All Disciplines'}
              </button>
              {disciplines.map(disc => (
                <button
                  key={disc}
                  type="button"
                  onClick={() => setSelectedDiscipline(disc)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    selectedDiscipline === disc
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-[#131938] text-slate-300 hover:text-white'
                  }`}
                >
                  {disc}
                </button>
              ))}
            </div>
          )}

          {/* Curricula Cards */}
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredBooks.map(entry => {
              const p = progressMap[entry.indexEntry.id] || getEdbProgress(entry.indexEntry.id);
              const pct = Math.min(100, Math.round((p.readPages.length / Math.max(1, entry.indexEntry.pages)) * 100));
              const trackLabel = entry.folderPath && entry.folderPath !== '/' ? entry.folderPath : isAr ? 'المجلد الرئيسي' : 'Root';

              return (
                <article
                  key={entry.indexEntry.id}
                  data-testid="drive-learn-curriculum-card"
                  className="rounded-2xl border border-[#29315b] bg-[#0b1024] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px]">
                      <span className="rounded border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 font-mono font-bold text-amber-300">
                        {entry.discipline}
                      </span>
                      <span className="rounded border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 text-sky-200 truncate max-w-[170px]" title={trackLabel}>
                        {trackLabel}
                      </span>
                    </div>

                    <h4 className="text-sm font-black text-white leading-snug line-clamp-2">
                      {textOf(entry.book.metadata.title, language)}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-2">
                      {textOf(entry.book.metadata.subtitle, language)}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-amber-400" aria-hidden="true" />
                        {entry.indexEntry.pages} {isAr ? 'صفحة' : 'pp'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3 text-sky-400" aria-hidden="true" />
                        {entry.indexEntry.estimatedMinutes} {isAr ? 'د' : 'min'}
                      </span>
                      <span className="font-mono text-emerald-300">{pct}%</span>
                    </div>

                    <div className="h-1 rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-amber-400 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveBook({ doc: entry.book, entry: entry.indexEntry })}
                      className="flex-1 rounded-xl bg-amber-500 hover:bg-amber-400 px-3 py-2 text-xs font-black text-slate-950 transition cursor-pointer"
                    >
                      {isAr ? 'فتح المنهج في القارئ' : 'Open Curriculum'}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeImportedVocationalBook(entry.indexEntry.id)}
                      aria-label={isAr ? `إزالة ${textOf(entry.book.metadata.title, 'ar')}` : `Remove ${textOf(entry.book.metadata.title, 'en')}`}
                      className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#2f3b6e] bg-[#090d1f] p-4 text-xs text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            {isAr
              ? 'لم تتم مزامنة مناهج Google Drive بعد في هذا المتصفح. اضغط «إضافة كل المناهج من Google Drive» لجلب كافة المجلدات والملفات مباشرة داخل قسم تعلّم.'
              : 'No Google Drive curricula synced in this browser yet. Click "Add All Curricula from Google Drive" to pull every folder & manual directly into Learn.'}
          </span>
        </div>
      )}
    </section>
  );
};
