import React, { lazy, Suspense, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, FolderOpen, Loader2, LockKeyhole, Search } from 'lucide-react';
import type { Language } from '../../types';
import {
  connectDriveReferenceReader,
  loadDriveReferenceCatalog,
  loadDriveReferencePdf,
  onReferenceAccountChange,
  type DriveReferenceCatalog,
} from '../../client/driveReferenceService';
import { DEFAULT_INSCO_DRIVE_FOLDER_URL, formatFileSize, parseDriveFolderId } from '../../utils/driveOrganizer';
import {
  canPreviewDriveReference,
  driveReferenceOriginal,
  filterDriveReferences,
  REFERENCE_TITLE_SCRIPTS,
  REFERENCE_TOPICS,
  type DriveReference,
  type ReferenceTopic,
} from '../../utils/driveReferenceCatalog';

const DrivePdfPreview = lazy(() => import('./DrivePdfPreview'));
type ShelfError = 'folder' | 'expired' | 'access' | 'popup' | 'domain' | 'cancelled' | 'unavailable';
const ERRORS: Record<ShelfError, { ar: string; en: string }> = {
  folder: { ar: 'أدخل رابط مجلد Google Drive أو معرّفه.', en: 'Enter a Google Drive folder link or ID.' },
  expired: { ar: 'انتهت جلسة Drive. افتح المكتبة من جديد بحسابك.', en: 'Your Drive session expired. Reconnect to open the library again.' },
  access: { ar: 'تعذّر فتح المجلد. تأكد من الرابط ومن صلاحية حسابك للقراءة.', en: 'Could not open the folder. Check the link and your account’s read access.' },
  popup: { ar: 'المتصفح منع نافذة تسجيل الدخول. اسمح بالنوافذ المنبثقة وحاول مرة أخرى.', en: 'The browser blocked the sign-in popup. Allow popups and try again.' },
  domain: { ar: 'تسجيل دخول Google غير متاح على نطاق المعاينة هذا. افتح المكتبة من نطاق الموقع المصرّح به.', en: 'Google sign-in is not allowed on this preview domain. Open the library on an authorized site domain.' },
  cancelled: { ar: 'لم يكتمل تسجيل الدخول. اختر حساب Google الذي يمكنه فتح المجلد.', en: 'Sign-in was not completed. Choose the Google account that can access the folder.' },
  unavailable: { ar: 'تعذّر فهرسة الكتب الآن. تأكد من الاتصال وحاول مرة أخرى.', en: 'The folder could not be indexed. Check your connection and try again.' },
};

const field = 'min-h-11 w-full rounded-xl border border-[#394568] bg-[#091123] px-3 text-sm text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-sky-300';
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#485577] bg-[#131d33] px-3 py-2 text-sm font-semibold text-slate-100 hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-sky-300';
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-sky-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 disabled:opacity-60';

export default function DriveReferenceLibrary({ language }: { language: Language }) {
  const isAr = language === 'ar';
  const titleId = useId();
  const [folder, setFolder] = useState(DEFAULT_INSCO_DRIVE_FOLDER_URL);
  const [catalog, setCatalog] = useState<DriveReferenceCatalog | null>(null);
  const [busy, setBusy] = useState<'connecting' | 'indexing' | null>(null);
  const [connected, setConnected] = useState(false);
  const [error, setError] = useState<ShelfError | null>(null);
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState<ReferenceTopic | ''>('');
  const [script, setScript] = useState<keyof typeof REFERENCE_TITLE_SCRIPTS | ''>('');
  const [selected, setSelected] = useState<DriveReference | null>(null);
  const token = useRef<string | null>(null);
  const activeScan = useRef<AbortController | null>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const resetFilters = () => { setQuery(''); setTopic(''); setScript(''); };
  const closeSession = useCallback(() => {
    activeScan.current?.abort();
    activeScan.current = null;
    token.current = null;
    opener.current = null;
    setConnected(false);
    setCatalog(null);
    setSelected(null);
    setBusy(null);
    setError(null);
    setQuery('');
    setTopic('');
    setScript('');
  }, []);
  const expireSession = useCallback(() => { closeSession(); setError('expired'); }, [closeSession]);

  useEffect(() => {
    const unsubscribe = onReferenceAccountChange(closeSession);
    return () => {
      unsubscribe();
      activeScan.current?.abort();
      activeScan.current = null;
      token.current = null;
    };
  }, [closeSession]);

  useEffect(() => {
    if (selected) {
      previewHeading.current?.focus();
    } else if (opener.current?.isConnected) {
      opener.current.focus();
      opener.current = null;
    }
  }, [selected]);

  const results = useMemo(() => filterDriveReferences(catalog?.books ?? [], query, topic, script), [catalog, query, topic, script]);
  const topics = useMemo(() => Object.keys(REFERENCE_TOPICS).filter(key => catalog?.books.some(book => book.topic === key)) as ReferenceTopic[], [catalog]);
  const scripts = useMemo(() => Object.keys(REFERENCE_TITLE_SCRIPTS).filter(key => catalog?.books.some(book => book.titleScript === key)) as (keyof typeof REFERENCE_TITLE_SCRIPTS)[], [catalog]);
  const readPdf = useCallback((signal: AbortSignal) => {
    if (selected && token.current) return loadDriveReferencePdf(token.current, selected, signal);
    return Promise.reject(Object.assign(new Error('Drive session unavailable'), { status: 401 }));
  }, [selected]);

  async function scan(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeScan.current) return;
    const folderId = parseDriveFolderId(folder);
    if (!folderId) { setError('folder'); return; }
    const controller = new AbortController();
    activeScan.current = controller;
    setCatalog(null);
    setSelected(null);
    setError(null);
    try {
      if (!token.current) {
        setBusy('connecting');
        const accessToken = await connectDriveReferenceReader();
        if (controller.signal.aborted) return;
        token.current = accessToken;
        setConnected(true);
      }
      setBusy('indexing');
      const next = await loadDriveReferenceCatalog(token.current, folderId, controller.signal);
      if (controller.signal.aborted) return;
      resetFilters();
      setCatalog(next);
    } catch (failure) {
      if (controller.signal.aborted) return;
      const { code, status } = (failure ?? {}) as { code?: string; status?: number };
      if (status === 401) expireSession();
      else if (status === 403 || status === 404) setError('access');
      else if (code === 'auth/popup-blocked') setError('popup');
      else if (code === 'auth/unauthorized-domain') setError('domain');
      else if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') setError('cancelled');
      else setError('unavailable');
    } finally {
      if (activeScan.current === controller) {
        activeScan.current = null;
        setBusy(null);
      }
    }
  }

  const Back = isAr ? ArrowRight : ArrowLeft;
  return (
    <section aria-labelledby={titleId} className="min-w-0 overflow-hidden rounded-3xl border border-[#34415f] bg-[#0b1224] text-slate-100 shadow-xl" dir={isAr ? 'rtl' : 'ltr'}>
      <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[#34415f] bg-gradient-to-br from-[#1a3151] via-[#14203b] to-[#10172a] p-5 sm:p-7">
        <div className="min-w-0 max-w-2xl space-y-2">
          <p className="flex items-center gap-2 text-xs font-bold text-sky-200"><BookOpen className="size-4" aria-hidden="true" /> {isAr ? 'مكتبة إنسكو الهندسية  /  INSCO' : 'INSCO ENGINEERING LIBRARY'}</p>
          <h3 id={titleId} className="text-xl font-black text-white sm:text-3xl">{isAr ? 'مكتبة المراجع الهندسية' : 'Engineering reference library'}</h3>
          <p className="text-sm leading-relaxed text-slate-200">{isAr
            ? 'ابحث في كتب ومعايير المجلد، واقرأ الصفحات الأصلية دون تحويلها إلى نص. تظهر المراجع فقط بعد اتصال حساب مصرح له بالقراءة.'
            : 'Find books and standards from your Drive folder and read the original pages. The shelf is visible only after connecting an account with read access.'}</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1.5 text-xs font-bold text-emerald-200">
          <LockKeyhole className="size-3.5" aria-hidden="true" /> {isAr ? 'وصول خاص • قراءة فقط' : 'PRIVATE · READ ONLY'}
        </span>
      </header>

      <div className="space-y-5 p-4 sm:p-6">
        <div hidden={Boolean(selected)} className="space-y-5">
          <form onSubmit={scan} aria-busy={busy !== null} className="flex flex-wrap items-end gap-2.5">
            <label className="flex min-w-0 basis-full flex-col gap-1.5 text-sm font-semibold text-slate-200 sm:flex-1">
              {isAr ? 'مجلد المصدر على Drive' : 'Drive source folder'}
              <input className={field} dir="ltr" value={folder} disabled={Boolean(busy)} onChange={event => setFolder(event.target.value)} spellCheck={false} autoComplete="off" />
            </label>
            <button className={primary} type="submit" disabled={Boolean(busy)}>
              {busy ? <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" /> : <FolderOpen className="size-4" aria-hidden="true" />}
              {busy === 'connecting' ? (isAr ? 'جارٍ الاتصال…' : 'Connecting…')
                : busy === 'indexing' ? (isAr ? 'جارٍ الفهرسة…' : 'Indexing…')
                  : connected ? (isAr ? 'تحديث الفهرس' : 'Refresh catalogue') : (isAr ? 'اتصل واعرض الكتب' : 'Connect & show books')}
            </button>
            {connected && <button className={secondary} type="button" onClick={closeSession}>{isAr ? 'إنهاء الجلسة' : 'End session'}</button>}
          </form>
          {error && <p role="alert" className="rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">{ERRORS[error][language]}</p>}
          {busy && <p role="status" className="text-sm text-sky-200">{busy === 'connecting'
            ? (isAr ? 'اختر الحساب المصرّح له في نافذة Google.' : 'Choose the authorized account in the Google window.')
            : (isAr ? 'نقرأ بيانات ملفات PDF فقط؛ الصفحات تُحمّل عند فتحها.' : 'Reading PDF metadata only. Pages are loaded when opened.')}</p>}
          {!catalog && !busy && !error && (
            <p className="rounded-xl border border-dashed border-[#435274] bg-[#10192e] p-4 text-sm leading-relaxed text-slate-300">
              {isAr ? 'يبقى الأصل على Drive. لا تُنشر الكتب أو تُحفظ بياناتها على الموقع، ويُزال الفهرس عند إنهاء الجلسة أو مغادرة هذا التبويب.'
                : 'Originals stay in Drive. No books or book records are published or stored by the site; the shelf is cleared when you end the session or leave this tab.'}
            </p>
          )}

          {catalog && <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#34415f] pt-4">
              <p className="flex min-w-0 items-center gap-2 text-sm font-bold text-white"><FolderOpen className="size-4 shrink-0 text-sky-300" aria-hidden="true" /><bdi className="break-all">{catalog.folderName}</bdi></p>
              {catalog.duplicateCount > 0 && <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs text-sky-100">
                {isAr ? `النسخ المتطابقة المخفية: ${catalog.duplicateCount}` : `Identical copies hidden: ${catalog.duplicateCount}`}
              </span>}
            </div>
            {catalog.truncated && <p role="status" className="text-sm text-amber-200">{isAr ? 'المجلد كبير؛ تظهر نتائج جزئية. اختر مجلدًا فرعيًا لفهرسته.' : 'This folder is large. Results are partial; choose a subfolder to index it.'}</p>}
            {catalog.books.length ? <>
              <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
                <label className="min-w-0 space-y-1.5 text-sm font-semibold text-slate-200">
                  <span>{isAr ? 'ابحث في المراجع' : 'Search references'}</span>
                  <span className="relative block"><Search className="pointer-events-none absolute start-3 top-3.5 size-4 text-slate-400" aria-hidden="true" />
                    <input className={`${field} ps-9`} value={query} onChange={event => setQuery(event.target.value)} placeholder={isAr ? 'العنوان أو الكود أو الموضوع' : 'Title, code, or subject'} /></span>
                </label>
                <label className="min-w-0 space-y-1.5 text-sm font-semibold text-slate-200"><span>{isAr ? 'التخصص' : 'Discipline'}</span>
                  <select className={field} value={topic} onChange={event => setTopic(event.target.value as typeof topic)}>
                    <option value="">{isAr ? 'كل التخصصات' : 'All disciplines'}</option>
                    {topics.map(key => <option key={key} value={key}>{REFERENCE_TOPICS[key][language]}</option>)}
                  </select>
                </label>
                <label className="min-w-0 space-y-1.5 text-sm font-semibold text-slate-200"><span>{isAr ? 'لغة العنوان' : 'Title script'}</span>
                  <select className={field} value={script} onChange={event => setScript(event.target.value as typeof script)}>
                    <option value="">{isAr ? 'الكل' : 'All scripts'}</option>
                    {scripts.map(key => <option key={key} value={key}>{REFERENCE_TITLE_SCRIPTS[key][language]}</option>)}
                  </select>
                </label>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p role="status" className="text-sm text-slate-300">{isAr ? `المراجع: ${results.length} من ${catalog.books.length}` : `References: ${results.length} of ${catalog.books.length}`}</p>
                {(query || topic || script) && <button type="button" className={secondary} onClick={resetFilters}>{isAr ? 'مسح التصفية' : 'Clear filters'}</button>}
              </div>
              {results.length === 0 ? <p className="rounded-xl border border-dashed border-[#435274] p-5 text-center text-sm text-slate-200">{isAr ? 'لا توجد مراجع تطابق البحث.' : 'No references match your filters.'}</p>
                : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {results.map(book => (
                    <ReferenceCard key={book.id} book={book} language={language} open={button => { opener.current = button; setSelected(book); }} />
                  ))}
                </div>}
            </> : <p role="status" className="rounded-xl border border-dashed border-[#435274] p-5 text-sm text-slate-300">{isAr ? 'لا توجد ملفات PDF متاحة لهذا الحساب في المجلد.' : 'No PDF files are available to this account in the folder.'}</p>}
          </>}
        </div>

        {selected && <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button type="button" className={secondary} onClick={() => setSelected(null)}><Back className="size-4" aria-hidden="true" />{isAr ? 'رجوع للفهرس' : 'Back to catalogue'}</button>
            <a href={driveReferenceOriginal(selected.id)} target="_blank" rel="noopener noreferrer" className={secondary}><ExternalLink className="size-4" aria-hidden="true" />{isAr ? 'فتح الأصل على Drive' : 'Open original in Drive'}</a>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-bold text-sky-200">{REFERENCE_TOPICS[selected.topic][language]} · PDF</p>
            <h4 ref={previewHeading} tabIndex={-1} className="break-words text-xl font-bold text-white"><bdi>{selected.title}</bdi></h4>
            <p className="break-all text-xs text-slate-300">
              {isAr ? 'الملف الأصلي:' : 'Original file:'} <bdi>{selected.sourceName}</bdi>
              {selected.sizeBytes ? <> · <bdi>{formatFileSize(selected.sizeBytes)}</bdi></> : null}
            </p>
            {selected.description && <p className="whitespace-pre-line break-words text-sm text-slate-300" dir="auto">{selected.description}</p>}
          </div>
          {canPreviewDriveReference(selected) ? (
            <Suspense fallback={<p role="status" className="text-sm text-slate-300">{isAr ? 'جارٍ تجهيز قارئ PDF…' : 'Preparing the PDF reader…'}</p>}>
              <DrivePdfPreview key={selected.id} language={language} title={selected.title} loadBytes={readPdf} onSessionExpired={expireSession} />
            </Suspense>
          ) : <p className="rounded-xl border border-[#435274] bg-[#10192e] p-4 text-sm leading-relaxed text-slate-200">{selected.canDownload
            ? (isAr ? 'الملف أكبر من حد المعاينة داخل الموقع (64 MiB). افتح الأصل على Drive لقراءة كل الصفحات.' : 'The file exceeds the 64 MiB inline limit. Open the original in Drive to read all pages.')
            : (isAr ? 'هذا الملف لا يسمح بجلب نسخة للمعاينة. افتح الأصل على Drive بصلاحيات حسابك.' : 'This file does not allow downloading a preview copy. Open it in Drive with your existing permissions.')}</p>}
        </div>}
      </div>
    </section>
  );
}

function ReferenceCard({ book, language, open }: { book: DriveReference; language: Language; open: (opener: HTMLButtonElement) => void }) {
  const isAr = language === 'ar';
  const topic = REFERENCE_TOPICS[book.topic];
  const titleId = useId();
  return (
    <article aria-labelledby={titleId} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#3d4969] bg-[#131d33]">
      <div aria-hidden="true" className="relative isolate flex min-h-[9.5rem] flex-col justify-between gap-4 overflow-hidden border-b border-[#3d4969] bg-[#1b2c49] bg-[linear-gradient(120deg,transparent,rgba(0,0,0,0.35))] px-5 py-4" style={{ color: topic.accent }}>
        <div className="absolute inset-y-0 start-0 w-1.5 bg-current opacity-80" />
        <div className="absolute -end-10 -top-16 size-44 rounded-full border border-current opacity-20" />
        <div className="flex justify-between gap-2 font-mono text-xs font-bold tracking-widest"><span>{topic.code} / PDF</span><LockKeyhole className="size-4" /></div>
        <BookOpen className="size-8 opacity-90" />
        <div className="flex items-end justify-between gap-2 text-xs font-semibold"><span>{isAr ? 'فهرس إنسكو  /  مراجع' : 'INSCO  /  REFERENCE SHELF'}</span>{book.year && <span>{book.year}</span>}</div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold" style={{ color: topic.accent }}>{topic[language]}</p>
          <h4 id={titleId} className="break-words font-bold leading-snug text-white"><bdi>{book.title}</bdi></h4>
          {book.description && <p dir="auto" className="line-clamp-2 break-words text-xs leading-relaxed text-slate-300">{book.description}</p>}
        </div>
        <p className="text-xs text-slate-300">{REFERENCE_TITLE_SCRIPTS[book.titleScript][language]}{book.sizeBytes ? <> · <bdi>{formatFileSize(book.sizeBytes)}</bdi></> : null}</p>
        <button type="button" aria-describedby={titleId} onClick={event => open(event.currentTarget)} className={`${secondary} mt-auto w-fit`}>
          <BookOpen className="size-4 text-sky-300" aria-hidden="true" />{canPreviewDriveReference(book) ? (isAr ? 'اقرأ المرجع' : 'Read reference') : (isAr ? 'تفاصيل المرجع' : 'Reference details')}
        </button>
      </div>
    </article>
  );
}
