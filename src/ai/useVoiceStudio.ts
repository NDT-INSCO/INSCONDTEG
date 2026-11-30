/**
 * The voice preferences and playback state shared by the studio and every lab.
 *
 * One hook, one store: a reader who chooses "Egyptian female, slower" in the
 * studio hears the same instructor in the UT workbench, because both read the
 * same persisted preference and subscribe to the same event.
 *
 * The store is deliberately tiny — `localStorage` + a `CustomEvent` — so a lab
 * can use it without pulling the studio (or a context provider) into the bundle.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_VOICE_ID,
  findVoice,
  INSCO_VOICES,
  VOICE_RATE,
  type InscoVoice,
  type VoiceEngine,
} from './voiceContract';
import { speak, stopSpeaking } from './voiceClient';

export const VOICE_PREFS_KEY = 'insco_voice_prefs_v1';
export const VOICE_PREFS_EVENT = 'insco:voice-prefs';

export interface VoicePrefs {
  voiceId: string;
  rate: number;
  /** Read a lab's steps aloud without the reader asking, step by step. */
  autoNarrate: boolean;
}

export function readVoicePrefs(): VoicePrefs {
  const fallback: VoicePrefs = {
    voiceId: DEFAULT_VOICE_ID,
    rate: VOICE_RATE.default,
    autoNarrate: false,
  };
  try {
    const raw = localStorage.getItem(VOICE_PREFS_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<VoicePrefs>;
    return {
      voiceId: parsed.voiceId && findVoice(parsed.voiceId) ? parsed.voiceId : fallback.voiceId,
      rate: typeof parsed.rate === 'number' ? parsed.rate : fallback.rate,
      autoNarrate: Boolean(parsed.autoNarrate),
    };
  } catch {
    return fallback;
  }
}

export function writeVoicePrefs(next: Partial<VoicePrefs>): VoicePrefs {
  const merged = { ...readVoicePrefs(), ...next };
  try {
    localStorage.setItem(VOICE_PREFS_KEY, JSON.stringify(merged));
  } catch {
    /* storage disabled: the choice still applies for this page */
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(VOICE_PREFS_EVENT, { detail: merged }));
  }
  return merged;
}

export interface VoiceStudioState {
  voice: InscoVoice;
  voices: InscoVoice[];
  rate: number;
  autoNarrate: boolean;
  /** The line or step currently being spoken, if any. */
  speaking: string | null;
  /** Which engine spoke last — the UI states this, it never guesses. */
  lastEngine: VoiceEngine | null;
  setVoiceId: (id: string) => void;
  setRate: (rate: number) => void;
  setAutoNarrate: (on: boolean) => void;
  /** Speak one line; a second call stops the first. */
  narrate: (text: string, options?: { id?: string; onEnd?: () => void }) => Promise<void>;
  stop: () => void;
}

/**
 * @param language only used to pick the fallback voice when the reader has not
 *   chosen one: an English page starts with an English instructor.
 */
export function useVoiceStudio(language: 'ar' | 'en' = 'ar'): VoiceStudioState {
  const [prefs, setPrefs] = useState<VoicePrefs>(() =>
    typeof window === 'undefined'
      ? { voiceId: language === 'en' ? 'en-us-female' : DEFAULT_VOICE_ID, rate: 1, autoNarrate: false }
      : readVoicePrefs()
  );
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [lastEngine, setLastEngine] = useState<VoiceEngine | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      stopSpeaking();
    };
  }, []);

  // A preference change in one place is a preference change everywhere.
  useEffect(() => {
    const onPrefs = (event: Event) => {
      const detail = (event as CustomEvent<VoicePrefs>).detail;
      if (detail) setPrefs(detail);
    };
    window.addEventListener(VOICE_PREFS_EVENT, onPrefs);
    return () => window.removeEventListener(VOICE_PREFS_EVENT, onPrefs);
  }, []);

  const voice = useMemo(
    () => findVoice(prefs.voiceId) ?? INSCO_VOICES.find(item => item.id === DEFAULT_VOICE_ID) ?? INSCO_VOICES[0],
    [prefs.voiceId]
  );

  const setVoiceId = useCallback((id: string) => {
    setPrefs(writeVoicePrefs({ voiceId: id }));
  }, []);

  const setRate = useCallback((rate: number) => {
    setPrefs(writeVoicePrefs({ rate: Math.min(VOICE_RATE.max, Math.max(VOICE_RATE.min, rate)) }));
  }, []);

  const setAutoNarrate = useCallback((on: boolean) => {
    setPrefs(writeVoicePrefs({ autoNarrate: on }));
  }, []);

  const stop = useCallback(() => {
    stopSpeaking();
    setSpeaking(null);
  }, []);

  const narrate = useCallback(
    async (text: string, options: { id?: string; onEnd?: () => void } = {}) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const id = options.id ?? trimmed.slice(0, 48);
      setSpeaking(id);
      try {
        const result = await speak({
          text: trimmed,
          voiceId: prefs.voiceId,
          rate: prefs.rate,
          language,
          onEngine: engine => {
            if (mounted.current) setLastEngine(engine);
          },
          onEnd: () => {
            if (mounted.current) setSpeaking(current => (current === id ? null : current));
            options.onEnd?.();
          },
        });
        if (mounted.current) setLastEngine(result.engine);
      } finally {
        if (mounted.current) setSpeaking(current => (current === id ? null : current));
      }
    },
    [language, prefs.rate, prefs.voiceId]
  );

  return {
    voice,
    voices: INSCO_VOICES,
    rate: prefs.rate,
    autoNarrate: prefs.autoNarrate,
    speaking,
    lastEngine,
    setVoiceId,
    setRate,
    setAutoNarrate,
    narrate,
    stop,
  };
}
