import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Headphones, Loader2, Pause, Play, Square } from 'lucide-react';
import type { Language } from '../../types';
import {
  VOICE_RATE_OPTIONS,
  chunkForSpeech,
  describeVoiceSupport,
  isSpeechSupported,
  pickVoice,
  readVoicePrefs,
  type VoiceLike,
  type VoiceStudioPrefs,
  writeVoicePrefs,
} from '../../utils/voiceStudio';

export interface VoiceStudioBarProps {
  language: Language;
  /**
   * Text supplier. A function, not a string: the reader uses it at the moment the
   * user presses play, so it always reads the page that is on screen.
   */
  getText: () => string;
  /** Changing this (page number, lesson id) stops playback instead of reading the wrong page. */
  resetKey?: string | number;
  className?: string;
  testId?: string;
}

type PlaybackStatus = 'idle' | 'speaking' | 'paused';

/**
 * «استوديو إنسكو الصوتي» — read the current page/lesson aloud.
 *
 * Uses the browser voice engine (free, offline, no key). When the browser has no
 * Web Speech API the bar says so in words instead of showing a dead button — a
 * disabled control without a reason is the failure mode this project avoids.
 */
export const VoiceStudioBar: React.FC<VoiceStudioBarProps> = ({
  language,
  getText,
  resetKey,
  className = '',
  testId = 'voice-studio',
}) => {
  const isAr = language === 'ar';
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<VoiceLike[]>([]);
  const [prefs, setPrefs] = useState<VoiceStudioPrefs>(() => readVoicePrefs());
  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [notice, setNotice] = useState<string | null>(null);

  const queueRef = useRef<string[]>([]);
  const indexRef = useRef(0);
  const cancelledRef = useRef(false);

  useEffect(() => {
    setSupported(isSpeechSupported());
  }, []);

  // Voices arrive asynchronously in Chrome; listen for the event instead of polling.
  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    const read = () => setVoices(Array.from(synth.getVoices() || []) as unknown as VoiceLike[]);
    read();
    synth.addEventListener?.('voiceschanged', read);
    return () => synth.removeEventListener?.('voiceschanged', read);
  }, [supported]);

  const selectedVoice = useMemo(
    () => pickVoice(voices, language, prefs.voiceURI),
    [voices, language, prefs.voiceURI],
  );

  const stop = useCallback(() => {
    cancelledRef.current = true;
    queueRef.current = [];
    indexRef.current = 0;
    if (isSpeechSupported()) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Cancelling an idle engine throws in some WebViews; nothing to report.
      }
    }
    setStatus('idle');
  }, []);

  // Never keep speaking after the component disappears or the page changes.
  useEffect(() => stop, [stop]);
  useEffect(() => {
    stop();
    setNotice(null);
  }, [resetKey, stop]);

  const speakFrom = useCallback(
    (index: number) => {
      const queue = queueRef.current;
      if (cancelledRef.current || index >= queue.length) {
        setStatus('idle');
        queueRef.current = [];
        indexRef.current = 0;
        return;
      }
      indexRef.current = index;
      // Build the utterance from the window constructor, not the bare global: the bar
      // must work in any host that injects a speech engine (and stay safe under SSR).
      const Utterance = (window as unknown as {
        SpeechSynthesisUtterance: new (text: string) => SpeechSynthesisUtterance;
      }).SpeechSynthesisUtterance;
      const utterance = new Utterance(queue[index]);
      utterance.lang = language === 'ar' ? 'ar-SA' : 'en-US';
      utterance.rate = prefs.rate;
      utterance.pitch = prefs.pitch;
      if (selectedVoice) utterance.voice = selectedVoice as unknown as SpeechSynthesisVoice;
      utterance.onend = () => {
        if (cancelledRef.current) return;
        speakFrom(index + 1);
      };
      utterance.onerror = event => {
        if (cancelledRef.current) return;
        // `interrupted`/`canceled` follow our own stop() — not an error worth showing.
        if (event?.error === 'interrupted' || event?.error === 'canceled') return;
        cancelledRef.current = true;
        setStatus('idle');
        setNotice(
          isAr
            ? 'تعذّر تشغيل الصوت على هذا الجهاز. جرّب صوتًا آخر أو متصفح Chrome/Edge.'
            : 'This device could not play the voice. Try another voice, or Chrome/Edge.',
        );
      };
      window.speechSynthesis.speak(utterance);
      setStatus('speaking');
    },
    [isAr, language, prefs.pitch, prefs.rate, selectedVoice],
  );

  const play = useCallback(() => {
    if (!isSpeechSupported()) return;
    setNotice(null);
    cancelledRef.current = false;
    queueRef.current = chunkForSpeech(getText());
    if (queueRef.current.length === 0) {
      setNotice(isAr ? 'لا يوجد نص في هذه الصفحة لقراءته.' : 'There is no text on this page to read.');
      return;
    }
    window.speechSynthesis.cancel();
    speakFrom(0);
  }, [getText, isAr, speakFrom]);

  const pause = useCallback(() => {
    if (!isSpeechSupported()) return;
    window.speechSynthesis.pause();
    setStatus('paused');
  }, []);

  const resume = useCallback(() => {
    if (!isSpeechSupported()) return;
    window.speechSynthesis.resume();
    setStatus('speaking');
  }, []);

  const changePrefs = useCallback((patch: Partial<VoiceStudioPrefs>) => {
    setPrefs(writeVoicePrefs(patch));
  }, []);

  const support = describeVoiceSupport(voices, language);
  const statusText =
    status === 'speaking'
      ? isAr
        ? 'جارٍ القراءة…'
        : 'Reading aloud…'
      : status === 'paused'
        ? isAr
          ? 'متوقف مؤقتًا'
          : 'Paused'
        : '';

  if (!supported) {
    return (
      <section
        dir={isAr ? 'rtl' : 'ltr'}
        data-testid={`${testId}-unsupported`}
        className={`flex items-start gap-2 rounded-xl border border-[#2a3260] bg-[#0b0d1e] px-3 py-2 text-[11px] leading-5 text-slate-300 ${className}`}
      >
        <Headphones className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
        <span>
          {isAr
            ? 'القراءة الصوتية غير متاحة في هذا المتصفح: لا يوفّر Web Speech API. لا حاجة لأي مفتاح مدفوع — افتح الصفحة في Chrome أو Edge أو سفاري للاستماع.'
            : 'Read-aloud is unavailable in this browser: it has no Web Speech API. No paid key is involved — open this page in Chrome, Edge or Safari to listen.'}
        </span>
      </section>
    );
  }

  return (
    <section
      dir={isAr ? 'rtl' : 'ltr'}
      data-testid={testId}
      aria-label={isAr ? 'استوديو إنسكو الصوتي' : 'INSCO voice studio'}
      className={`flex flex-wrap items-center gap-2 rounded-xl border border-[#2a3260] bg-[#0b0d1e] px-3 py-2 text-[11px] text-slate-300 ${className}`}
    >
      <span className="flex items-center gap-1.5 font-bold text-amber-300">
        <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
        {isAr ? 'استمع' : 'Listen'}
      </span>

      {status === 'idle' && (
        <button
          type="button"
          onClick={play}
          className="flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 font-bold text-amber-200 hover:bg-amber-500/25"
          aria-label={isAr ? 'اقرأ هذه الصفحة بصوت عالٍ' : 'Read this page aloud'}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          {isAr ? 'قراءة' : 'Read'}
        </button>
      )}
      {status === 'speaking' && (
        <button
          type="button"
          onClick={pause}
          className="flex items-center gap-1 rounded-lg border border-[#343d65] px-2.5 py-1 font-bold hover:border-amber-400"
          aria-label={isAr ? 'إيقاف مؤقت للقراءة' : 'Pause reading'}
        >
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          {isAr ? 'إيقاف مؤقت' : 'Pause'}
        </button>
      )}
      {status === 'paused' && (
        <button
          type="button"
          onClick={resume}
          className="flex items-center gap-1 rounded-lg border border-[#343d65] px-2.5 py-1 font-bold hover:border-amber-400"
          aria-label={isAr ? 'استئناف القراءة' : 'Resume reading'}
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          {isAr ? 'استئناف' : 'Resume'}
        </button>
      )}
      {status !== 'idle' && (
        <button
          type="button"
          onClick={stop}
          className="flex items-center gap-1 rounded-lg border border-[#343d65] px-2.5 py-1 font-bold hover:border-rose-400"
          aria-label={isAr ? 'إنهاء القراءة' : 'Stop reading'}
        >
          <Square className="h-3.5 w-3.5" aria-hidden="true" />
          {isAr ? 'إنهاء' : 'Stop'}
        </button>
      )}

      <label className="flex items-center gap-1">
        <span className="text-slate-400">{isAr ? 'الصوت' : 'Voice'}</span>
        <select
          value={selectedVoice?.voiceURI ?? ''}
          onChange={event => changePrefs({ voiceURI: event.target.value || null })}
          aria-label={isAr ? 'اختيار الصوت' : 'Choose a voice'}
          className="max-w-[10rem] rounded-lg border border-[#29315b] bg-[#10132b] px-2 py-1 text-[11px] text-white"
        >
          {selectedVoice && !voices.some(voice => voice.voiceURI === prefs.voiceURI) && (
            <option value={selectedVoice.voiceURI}>{selectedVoice.name}</option>
          )}
          {voices.map(voice => (
            <option key={voice.voiceURI} value={voice.voiceURI}>
              {voice.name} ({voice.lang})
            </option>
          ))}
          {voices.length === 0 && <option value="">{isAr ? 'لا أصوات بعد' : 'No voices yet'}</option>}
        </select>
      </label>

      <label className="flex items-center gap-1">
        <span className="text-slate-400">{isAr ? 'السرعة' : 'Speed'}</span>
        <select
          value={String(prefs.rate)}
          onChange={event => changePrefs({ rate: Number(event.target.value) })}
          aria-label={isAr ? 'سرعة القراءة' : 'Reading speed'}
          className="rounded-lg border border-[#29315b] bg-[#10132b] px-2 py-1 text-[11px] text-white"
        >
          {VOICE_RATE_OPTIONS.map(rate => (
            <option key={rate} value={rate}>
              {rate}×
            </option>
          ))}
        </select>
      </label>

      <span role="status" aria-live="polite" className="flex items-center gap-1 text-slate-400">
        {status === 'speaking' && <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />}
        {notice || statusText || (isAr ? support.ar : support.en)}
      </span>
    </section>
  );
};

export default VoiceStudioBar;
