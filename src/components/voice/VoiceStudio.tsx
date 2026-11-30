import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  GraduationCap,
  Info,
  Loader2,
  Mic,
  Play,
  Radio,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { Language } from '../../types';
import { fetchVoiceStatus, downloadClip, voiceUrl } from '../../ai/voiceClient';
import {
  findVoice,
  VOICE_ENDPOINTS,
  VOICE_LIMITS,
  VOICE_RATE,
  type InscoVoice,
  type VoiceSpeakResponse,
  type VoiceStatus,
} from '../../ai/voiceContract';
import { narrationFor, narrationText } from '../../ai/labNarration';
import { NDT_TEXTBOOKS } from '../../data/ndeTextbooksData';
import { useVoiceStudio } from '../../ai/useVoiceStudio';

type StudioTab = 'voices' | 'labs' | 'books' | 'academy';

interface VoiceStudioProps {
  language: Language;
  /**
   * Opens a book page in the reader when the studio is told about one; the
   * academy host passes its own navigation, the academy tab uses the hash.
   */
  onOpenBook?: (bookId: string, pageNumber: number) => void;
}

/** Every simulator the workbench can open, in the order the workbench lists them. */
const LAB_MODES = [
  'weld_ray_tracing',
  'rt_gamma_xray_lab',
  'rt_techniques_sim',
  'v1_v2_calibration',
  'virtual_3d_lab',
  'dac_builder',
  'ut_conventional',
  'paut_phased_array',
  'beam_cone_defects',
  'ar_camera_ndt',
  'ar_4d_all_branches',
  'vt_mt_pt_pwht_ar4d',
  'missing_ndt_tests',
  'ge_exposure_calc',
  'rt_advanced_suite',
  'ut_advanced_suite',
] as const;

/**
 * The INSCO Voice Studio: listen to any voice, narrate any lab, and turn a
 * lesson or a book page into audio you can keep.
 *
 * It is deliberately one page with four tabs rather than four pages: the point
 * of the studio is that the same voice follows the reader from the sample line,
 * through the simulator, into the book, and out as a downloaded clip.
 */
export const VoiceStudio: React.FC<VoiceStudioProps> = ({ language, onOpenBook }) => {
  const isAr = language === 'ar';
  const [tab, setTab] = useState<StudioTab>('voices');
  const [status, setStatus] = useState<VoiceStatus | null>(null);
  const [statusError, setStatusError] = useState(false);
  const { voice, voices, rate, autoNarrate, speaking, narrate, stop, setVoiceId, setRate, setAutoNarrate } =
    useVoiceStudio(language);

  useEffect(() => {
    let cancelled = false;
    void fetchVoiceStatus({ fresh: true }).then(value => {
      if (!cancelled) setStatus(value);
    }).catch(() => {
      if (!cancelled) setStatusError(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const engineBadge = useMemo(() => {
    if (!status) return { label: isAr ? 'جارٍ الفحص' : 'Checking', tone: 'text-slate-400 border-slate-700' };
    if (status.engine === 'azure') {
      return {
        label: isAr ? 'أصوات عصبية · Azure' : 'Neural voices · Azure',
        tone: 'text-emerald-300 border-emerald-500/50 bg-emerald-950/30',
      };
    }
    if (status.engine === 'gemini') {
      return {
        label: isAr ? 'أصوات عصبية · Gemini' : 'Neural voices · Gemini',
        tone: 'text-emerald-300 border-emerald-500/50 bg-emerald-950/30',
      };
    }
    if (status.engine === 'browser') {
      return {
        label: isAr ? 'أصوات المتصفح (بديل)' : 'Browser voices (fallback)',
        tone: 'text-amber-300 border-amber-500/50 bg-amber-950/30',
      };
    }
    return {
      label: isAr ? 'بدون بوابة صوت' : 'No speech gateway',
      tone: 'text-slate-300 border-slate-600 bg-slate-900',
    };
  }, [isAr, status]);

  return (
    <section
      data-testid="voice-studio"
      dir={isAr ? 'rtl' : 'ltr'}
      className="space-y-5 text-slate-200"
    >
      <header className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-950/40 p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="mb-2 flex items-center gap-2 text-xs font-mono text-cyan-400">
              <Mic className="w-4 h-4" aria-hidden="true" />
              {isAr ? 'استوديو إنسكو الصوتي' : 'INSCO Voice Studio'}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {isAr ? 'أصوات بشرية احترافية لكل المحاكيات والكتب' : 'Professional voices for every lab and book'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {isAr
                ? 'اختر الصوت مرة واحدة: يشرح كل محاكي خطوة بخطوة، ويقرأ صفحات الكتاب، ويحوّل أي درس إلى ملف صوتي تنزّله. الترتيب والسرعة واللهجة كلها بيدك.'
                : 'Choose the voice once: it narrates every simulator step by step, reads book pages aloud, and turns any lesson into an audio file you keep. Order, speed and dialect are yours.'}
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <span
              data-testid="voice-engine-badge"
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-bold ${engineBadge.tone}`}
            >
              <Radio className="w-3.5 h-3.5" aria-hidden="true" />
              {engineBadge.label}
            </span>
            {status && (
              <p className="max-w-xs text-[11px] leading-relaxed text-slate-400">
                {isAr ? status.message.ar : status.message.en}
              </p>
            )}
            {statusError && (
              <p className="text-[11px] text-amber-300">
                {isAr ? 'تعذّر قراءة حالة الصوت؛ جرّب إعادة التحميل.' : 'The voice status could not be read; reload to retry.'}
              </p>
            )}
          </div>
        </div>

        {status && !status.configured && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-950/20 p-3 text-[12px] leading-relaxed text-amber-200">
            <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {isAr
                ? 'لتشغيل الأصوات الاحترافية للجميع، أضف AZURE_SPEECH_KEY و AZURE_SPEECH_REGION في إعدادات Vercel. الآن يعمل النطق بأقرب صوت مثبّت على جهاز الزائر، ولن يظهر زر صامت.'
                : 'To give every visitor the professional voices, add AZURE_SPEECH_KEY and AZURE_SPEECH_REGION in the Vercel settings. Until then narration uses the closest voice installed on the visitor device, and no button ever plays silence.'}
            </span>
          </p>
        )}
      </header>

      <nav className="flex flex-wrap gap-2" aria-label={isAr ? 'أقسام الاستوديو' : 'Studio sections'}>
        {([
          { id: 'voices', ar: 'الأصوات', en: 'Voices', icon: Volume2 },
          { id: 'labs', ar: 'المحاكيات', en: 'Simulators', icon: Sparkles },
          { id: 'books', ar: 'الكتب', en: 'Books', icon: BookOpen },
          { id: 'academy', ar: 'حصة مسموعة', en: 'Listen & learn', icon: GraduationCap },
        ] as const).map(item => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                stop();
                setTab(item.id);
              }}
              aria-pressed={tab === item.id}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition cursor-pointer ${
                tab === item.id
                  ? 'border-cyan-500/60 bg-cyan-950/50 text-cyan-200'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {isAr ? item.ar : item.en}
            </button>
          );
        })}
      </nav>

      {tab === 'voices' && (
        <VoiceCatalogue
          isAr={isAr}
          voices={voices}
          activeVoiceId={voice.id}
          rate={rate}
          autoNarrate={autoNarrate}
          speaking={speaking}
          onPick={setVoiceId}
          onRate={setRate}
          onAutoNarrate={setAutoNarrate}
          onSpeak={text => void narrate(text, { id: `sample:${text.slice(0, 24)}` })}
          onStop={stop}
        />
      )}

      {tab === 'labs' && (
        <LabNarrationPanel
          isAr={isAr}
          voiceId={voice.id}
          rate={rate}
          speaking={speaking}
          onSpeak={(text, id) => void narrate(text, { id })}
          onStop={stop}
        />
      )}

      {tab === 'books' && <BookReaderPanel isAr={isAr} language={language} onOpenBook={onOpenBook} />}

      {tab === 'academy' && (
        <LessonPanel
          isAr={isAr}
          voiceId={voice.id}
          rate={rate}
          speaking={speaking}
          onSpeak={(text, id) => void narrate(text, { id })}
          onStop={stop}
        />
      )}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* voices                                                             */
/* ------------------------------------------------------------------ */

interface VoiceCatalogueProps {
  isAr: boolean;
  voices: InscoVoice[];
  activeVoiceId: string;
  rate: number;
  autoNarrate: boolean;
  speaking: string | null;
  onPick: (id: string) => void;
  onRate: (rate: number) => void;
  onAutoNarrate: (on: boolean) => void;
  onSpeak: (text: string) => void;
  onStop: () => void;
}

const VoiceCatalogue: React.FC<VoiceCatalogueProps> = ({
  isAr,
  voices,
  activeVoiceId,
  rate,
  autoNarrate,
  speaking,
  onPick,
  onRate,
  onAutoNarrate,
  onSpeak,
  onStop,
}) => (
  <div className="space-y-4">
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3 text-xs">
      <label className="inline-flex items-center gap-2 text-slate-400">
        <span>{isAr ? 'سرعة النطق' : 'Speech rate'}</span>
        <input
          type="range"
          min={VOICE_RATE.min}
          max={VOICE_RATE.max}
          step={0.1}
          value={rate}
          onChange={event => onRate(Number(event.target.value))}
          aria-label={isAr ? 'سرعة النطق' : 'Speech rate'}
          className="w-28 accent-cyan-500 cursor-pointer"
        />
        <span className="tabular-nums text-slate-200">{rate.toFixed(1)}×</span>
      </label>

      <label className="inline-flex items-center gap-2 text-slate-400 cursor-pointer">
        <input
          type="checkbox"
          checked={autoNarrate}
          onChange={event => onAutoNarrate(event.target.checked)}
          className="accent-cyan-500 cursor-pointer"
        />
        <span>{isAr ? 'رواية تلقائية متتابعة في المحاكيات' : 'Auto-advance lab narration'}</span>
      </label>

      <span className="ms-auto flex items-center gap-1.5 text-slate-500">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
        {isAr
          ? `حد ${VOICE_LIMITS.textChars} حرفاً للطلب`
          : `${VOICE_LIMITS.textChars} characters per request`}
      </span>
    </div>

    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {voices.map(item => {
        const active = item.id === activeVoiceId;
        const isSpeaking = speaking?.startsWith('sample:') && active;
        return (
          <article
            key={item.id}
            data-testid={`voice-card-${item.id}`}
            className={`rounded-xl border p-3 transition ${
              active ? 'border-cyan-500/60 bg-cyan-950/25' : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white">{isAr ? item.ar : item.en}</h3>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {isAr ? item.dialect.ar : item.dialect.en} ·{' '}
                  {item.gender === 'female' ? (isAr ? 'صوت نسائي' : 'female') : isAr ? 'صوت رجالي' : 'male'}
                </p>
              </div>
              {active && <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />}
            </div>

            <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-slate-500" dir={item.lang.startsWith('ar') ? 'rtl' : 'ltr'}>
              {isAr ? item.sample.ar : item.sample.en}
            </p>

            <div className="mt-3 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onPick(item.id);
                  if (isSpeaking) {
                    onStop();
                  } else {
                    onSpeak(isAr ? item.sample.ar : item.sample.en);
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold cursor-pointer border ${
                  isSpeaking
                    ? 'bg-amber-500 text-slate-950 border-amber-400'
                    : 'bg-slate-800 text-cyan-200 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {isSpeaking ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isSpeaking ? (isAr ? 'إيقاف' : 'Stop') : isAr ? 'تجربة' : 'Preview'}
              </button>

              <button
                type="button"
                onClick={() => onPick(item.id)}
                aria-pressed={active}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] cursor-pointer ${
                  active
                    ? 'border-cyan-500/60 text-cyan-200'
                    : 'border-slate-700 text-slate-400 hover:text-slate-200'
                }`}
              >
                {active ? (isAr ? 'مختار' : 'Selected') : isAr ? 'اختيار' : 'Select'}
              </button>

              <span className="ms-auto rounded border border-slate-700 px-1.5 py-0.5 font-mono text-[10px] text-slate-500">
                {item.lang}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* labs                                                               */
/* ------------------------------------------------------------------ */

interface SpeakProps {
  isAr: boolean;
  voiceId: string;
  rate: number;
  speaking: string | null;
  onSpeak: (text: string, id: string) => void;
  onStop: () => void;
}

const LabNarrationPanel: React.FC<SpeakProps> = ({ isAr, speaking, onSpeak, onStop }) => {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-slate-400">
        {isAr
          ? 'كل محاكي له سكربت شرح مكتوب هندسياً — لا قراءة آلية لأرقام الشاشة. اسمع الخطوة، أو شغّل السكربت كاملاً قبل الدخول للمعمل.'
          : 'Every simulator has a written engineering script — never a machine reading of screen numbers. Hear one step, or play the whole script before you enter the lab.'}
      </p>

      <div className="grid gap-3 lg:grid-cols-2">
        {LAB_MODES.map(mode => {
          const narration = narrationFor(mode);
          if (!narration) return null;
          const title = isAr ? narration.title.ar : narration.title.en;
          const fullText = narrationText(mode, isAr ? 'ar' : 'en');
          const isOpen = open === mode;
          const isSpeaking = speaking?.startsWith(`lab:${mode}`) || (isOpen && speaking === `lab-all:${mode}`);
          return (
            <article key={mode} className="rounded-xl border border-slate-800 bg-slate-900/50 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-white">{title}</h3>
                  <p className="mt-0.5 font-mono text-[10px] text-cyan-400">{narration.method}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => (isSpeaking ? onStop() : onSpeak(fullText, `lab-all:${mode}`))}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold cursor-pointer ${
                      isSpeaking
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-cyan-600 text-white border-cyan-500 hover:bg-cyan-500'
                    }`}
                  >
                    {isSpeaking ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    {isAr ? 'اسمع الكل' : 'Play all'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : mode)}
                    aria-expanded={isOpen}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer"
                  >
                    {isOpen ? (isAr ? 'إخفاء' : 'Hide') : isAr ? 'الخطوات' : 'Steps'}
                  </button>
                </div>
              </div>

              {isOpen && (
                <ol className="mt-2 space-y-1.5">
                  {narration.steps.map((step, index) => {
                    const text = isAr ? step.ar : step.en;
                    const id = `lab:${mode}:${index}`;
                    const stepSpeaking = speaking === id;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          onClick={() => (stepSpeaking ? onStop() : onSpeak(text, id))}
                          className={`w-full rounded-lg border px-2.5 py-2 text-start text-[11.5px] leading-relaxed cursor-pointer ${
                            stepSpeaking
                              ? 'border-amber-500/60 bg-amber-950/30 text-amber-100'
                              : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <span className="me-1.5 font-bold text-cyan-400">{index + 1}.</span>
                          {text}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* books                                                              */
/* ------------------------------------------------------------------ */

/**
 * Read a book page aloud.
 *
 * The academy's 18 books / 157 reviewed pages are already text in the bundle,
 * so the studio lazily loads the same reader data the book view uses. Nothing is
 * fetched from outside; if the data cannot be loaded the panel says so.
 */
const BookReaderPanel: React.FC<{ isAr: boolean; language: Language; onOpenBook?: (bookId: string, page: number) => void }> = ({
  isAr,
  language,
  onOpenBook,
}) => {
  const [bookId, setBookId] = useState(NDT_TEXTBOOKS[0]?.id ?? '');
  const [pageNumber, setPageNumber] = useState(1);
  const { narrate, stop, speaking } = useVoiceStudio(language);

  const activeBook = NDT_TEXTBOOKS.find(book => book.id === bookId) ?? NDT_TEXTBOOKS[0];
  const pages = activeBook?.pages ?? [];
  const page = pages.find(item => item.pageNumber === pageNumber) ?? pages[0];

  /** The page as a narrator reads it: title, body, then the key points. */
  const spokenText = page
    ? [
        language === 'ar' ? page.pageTitleAr : page.pageTitleEn,
        language === 'ar' ? page.contentAr : page.contentEn,
        ...(language === 'ar' ? page.keyPointsAr ?? [] : page.keyPointsEn ?? []),
      ]
        .filter(Boolean)
        .join('. ')
    : '';

  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-slate-400">
        {isAr
          ? 'اختر كتاباً وصفحة، واسمعها بالصوت المختار. النص هو نص الصفحة المراجَعة نفسها، لا ملخصاً مولّداً.'
          : 'Pick a book and a page and hear it in the selected voice. The text is the reviewed page itself, not a generated summary.'}
      </p>

      <div className="flex flex-wrap items-end gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-3">
        <label className="text-[11px] text-slate-400">
          <span className="mb-1 block">{isAr ? 'الكتاب' : 'Book'}</span>
          <select
            value={activeBook?.id ?? ''}
            onChange={event => {
              setBookId(event.target.value);
              setPageNumber(1);
              stop();
            }}
            aria-label={isAr ? 'اختيار الكتاب' : 'Choose book'}
            className="max-w-[20rem] rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200 cursor-pointer"
          >
            {NDT_TEXTBOOKS.map(book => (
              <option key={book.id} value={book.id}>
                {isAr ? book.titleAr : book.titleEn}
              </option>
            ))}
          </select>
        </label>

        <label className="text-[11px] text-slate-400">
          <span className="mb-1 block">{isAr ? 'الصفحة' : 'Page'}</span>
          <input
            type="number"
            min={1}
            max={pages.length || 1}
            value={pageNumber}
            onChange={event => {
              setPageNumber(Math.max(1, Number(event.target.value) || 1));
              stop();
            }}
            aria-label={isAr ? 'رقم الصفحة' : 'Page number'}
            className="w-20 rounded-lg border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200"
          />
        </label>

        <button
          type="button"
          disabled={!page}
          onClick={() => {
            if (!spokenText) return;
            if (speaking) {
              stop();
              return;
            }
            void narrate(spokenText, { id: `book:${activeBook?.id}:${page?.pageNumber}` });
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/50 bg-cyan-600 px-3 py-2 text-xs font-bold text-white hover:bg-cyan-500 disabled:opacity-40 cursor-pointer"
        >
          {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          {speaking ? (isAr ? 'إيقاف' : 'Stop') : isAr ? 'اقرأ الصفحة' : 'Read page'}
        </button>

        {activeBook && onOpenBook && (
          <button
            type="button"
            onClick={() => onOpenBook(activeBook.id, pageNumber)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            {isAr ? 'افتح في القارئ' : 'Open in reader'}
          </button>
        )}

        <span className="ms-auto text-[11px] text-slate-500">
          {pages.length} {isAr ? 'صفحة' : 'pages'}
        </span>
      </div>

      {page && (
        <article className="max-h-72 space-y-2 overflow-auto rounded-xl border border-slate-800 bg-slate-950/70 p-4 text-sm leading-relaxed text-slate-300">
          <h3 className="text-sm font-bold text-white">
            {isAr ? page.pageTitleAr : page.pageTitleEn}
          </h3>
          <p className="whitespace-pre-wrap">{isAr ? page.contentAr : page.contentEn}</p>
          {(isAr ? page.keyPointsAr : page.keyPointsEn)?.length ? (
            <ul className="list-disc space-y-1 ps-5 text-[12.5px] text-slate-400">
              {(isAr ? page.keyPointsAr : page.keyPointsEn)?.map(point => <li key={point}>{point}</li>)}
            </ul>
          ) : null}
        </article>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* lesson synthesizer                                                 */
/* ------------------------------------------------------------------ */

interface LessonState {
  audio: string;
  mime: string;
  engine: string;
  chars: number;
  cached: boolean;
}

/**
 * Paste a lesson, choose a voice, and keep the MP3.
 *
 * This is the "large interactive audio project" surface: a trainer writes a
 * briefing, the studio speaks it, and the file downloads with a name that says
 * which voice read it — so a course bundle can hold the same briefing in an
 * Egyptian and a Gulf voice without anyone guessing which is which.
 */
const LessonPanel: React.FC<SpeakProps> = ({ isAr, voiceId, rate, speaking, onSpeak, onStop }) => {
  const [text, setText] = useState('');
  const [clip, setClip] = useState<LessonState | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  const voice = findVoice(voiceId);

  const generate = async () => {
    const content = text.trim();
    if (!content) return;
    setBusy(true);
    setError(null);
    setClip(null);
    const controller = new AbortController();
    abort.current = controller;
    try {
      const response = await fetch(voiceUrl(VOICE_ENDPOINTS.speak), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: content, voiceId, rate }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const detail = (await response.json().catch(() => null)) as { error?: { code?: string; message?: string } } | null;
        if (detail?.error?.code === 'not_configured') {
          // No neural engine: speak it now rather than pretending to save a file.
          onSpeak(content, 'lesson:preview');
          setError(
            isAr
              ? 'لا يوجد محرك عصبي على هذه النسخة، لذلك شُغّل النطق بأصوات المتصفح. أضف مفتاح Azure للحصول على ملف MP3 قابل للتنزيل.'
              : 'This deployment has no neural engine, so the browser voice read it instead. Add an Azure key to get a downloadable MP3.'
          );
          return;
        }
        throw new Error(detail?.error?.message ?? `speak ${response.status}`);
      }
      const payload = (await response.json()) as VoiceSpeakResponse;
      setClip({
        audio: payload.audio,
        mime: payload.mime,
        engine: payload.engine,
        chars: payload.chars,
        cached: payload.cached,
      });
    } catch (failure) {
      if ((failure as Error).name === 'AbortError') return;
      setError(isAr ? 'تعذّر توليد الملف الصوتي. جرّب نصاً أقصر.' : 'The audio file could not be generated. Try a shorter text.');
    } finally {
      setBusy(false);
      abort.current = null;
    }
  };

  const ext = clip?.mime.includes('wav') ? 'wav' : 'mp3';

  return (
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-slate-400">
        {isAr
          ? 'حوّل أي شرح أو مقدمة دورة إلى ملف صوتي بالصوت المختار. الطلب يُقسَّم تلقائياً على الجُمل، والنص المتكرر لا يُحسب مرتين.'
          : 'Turn any briefing or course intro into an audio file in the selected voice. Long text is split on sentence boundaries, and repeated text is not billed twice.'}
      </p>

      <label className="block">
        <span className="mb-1 block text-[11px] font-bold text-slate-400">
          {isAr ? 'النص المراد نطقه' : 'Text to speak'}
        </span>
        <textarea
          value={text}
          onChange={event => setText(event.target.value.slice(0, VOICE_LIMITS.textChars * 4))}
          rows={6}
          dir={voice?.lang.startsWith('ar') ? 'rtl' : 'ltr'}
          placeholder={
            isAr
              ? 'اكتب مقدمة الدرس هنا… مثال: في هذا الدرس نتعلم كيف نقرأ منحنى DAC ونحدد طول العيب بأسلوب الستة ديسيبل.'
              : 'Write the lesson intro here… for example: in this lesson we learn to read the DAC curve and size an indication with the six decibel drop technique.'
          }
          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
        />
      </label>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => void generate()}
          disabled={busy || text.trim().length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/50 bg-cyan-600 px-3 py-2 text-xs font-bold text-white hover:bg-cyan-500 disabled:opacity-40 cursor-pointer"
        >
          {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
          {isAr ? 'ولّد الملف' : 'Generate audio'}
        </button>

        <button
          type="button"
          onClick={() => (speaking ? onStop() : onSpeak(text, 'lesson:preview'))}
          disabled={!text.trim()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
        >
          {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          {isAr ? 'معاينة فورية' : 'Quick preview'}
        </button>

        <span className="text-[11px] text-slate-500 tabular-nums">
          {text.length} / {VOICE_LIMITS.textChars * 4}
        </span>

        {clip && (
          <button
            type="button"
            onClick={() =>
              downloadClip(
                { audio: clip.audio, mime: clip.mime },
                `insco-${voiceId}-${new Date().toISOString().slice(0, 10)}.${ext}`
              )
            }
            className="ms-auto inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/50 bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-600 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {isAr ? `تنزيل ${ext.toUpperCase()}` : `Download ${ext.toUpperCase()}`}
          </button>
        )}
      </div>

      {clip && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
          <p className="text-[11px] text-emerald-200">
            {isAr
              ? `تم التوليد بمحرك ${clip.engine} — ${clip.chars} حرفاً${clip.cached ? ' (من الذاكرة، بدون تكلفة)' : ''}.`
              : `Generated with the ${clip.engine} engine — ${clip.chars} characters${clip.cached ? ' (served from cache, no cost)' : ''}.`}
          </p>
          <audio controls src={`data:${clip.mime};base64,${clip.audio}`} className="mt-2 w-full" />
        </div>
      )}

      {error && <p className="text-[11px] leading-relaxed text-amber-300">{error}</p>}
    </div>
  );
};

export default VoiceStudio;

/** The language/dialect tags the studio can speak, for the academy overview. */
export const VOICE_STUDIO_LANGS = [
  'ar-EG', 'ar-SA', 'ar', 'en-US', 'en-GB', 'fr-FR', 'de-DE', 'es-ES', 'tr-TR', 'hi-IN', 'id-ID',
];
