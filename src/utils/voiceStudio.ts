/**
 * «استوديو إنسكو الصوتي» — INSCO voice studio, browser side.
 *
 * Reads the book page / lesson / simulator text aloud with the **Web Speech API**
 * that ships inside the browser. That choice is deliberate:
 *   • it costs nothing and needs no key, so it works on the static GitHub Pages
 *     build and on the free Vercel plan with no billing account;
 *   • the text never leaves the device, so reading a member-restricted page does
 *     not upload it to a third-party TTS service;
 *   • nothing is stored on a server: preferences are a small localStorage entry.
 *
 * The honest limit of that choice: the voice inventory belongs to the device, so
 * quality and Arabic support vary (Chrome/Edge on desktop and Android are the
 * strongest). The UI therefore states which voices were found and never pretends
 * a voice exists when the browser reports none.
 */

import type { Language } from '../types';

export const VOICE_STUDIO_STORAGE_KEY = 'insco_voice_studio_prefs_v1';

export interface VoiceStudioPrefs {
  /** `SpeechSynthesisVoice.voiceURI` of the chosen voice, null = best match for the language. */
  voiceURI: string | null;
  /** 0.5 … 2, 1 = normal. */
  rate: number;
  /** 0.5 … 2, 1 = normal. */
  pitch: number;
}

export const DEFAULT_VOICE_PREFS: VoiceStudioPrefs = { voiceURI: null, rate: 1, pitch: 1 };

export const VOICE_RATE_OPTIONS = [0.8, 1, 1.25] as const;

/** Minimal shape we need from `SpeechSynthesisVoice` — keeps this file testable. */
export interface VoiceLike {
  name: string;
  lang: string;
  voiceURI: string;
  localService?: boolean;
}

function clamp(value: unknown, min: number, max: number, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;
}

/** True when this browser can speak locally; false on jsdom, in Node and in locked-down webviews. */
export function isSpeechSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const speech = (window as unknown as { speechSynthesis?: unknown }).speechSynthesis;
  const Utterance = (window as unknown as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance;
  return Boolean(speech) && typeof Utterance === 'function';
}

export function readVoicePrefs(): VoiceStudioPrefs {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_VOICE_PREFS };
    const raw = localStorage.getItem(VOICE_STUDIO_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_VOICE_PREFS };
    const parsed = JSON.parse(raw) as Partial<VoiceStudioPrefs>;
    return {
      voiceURI: typeof parsed.voiceURI === 'string' && parsed.voiceURI ? parsed.voiceURI : null,
      rate: clamp(parsed.rate, 0.5, 2, DEFAULT_VOICE_PREFS.rate),
      pitch: clamp(parsed.pitch, 0.5, 2, DEFAULT_VOICE_PREFS.pitch),
    };
  } catch {
    return { ...DEFAULT_VOICE_PREFS };
  }
}

export function writeVoicePrefs(patch: Partial<VoiceStudioPrefs>): VoiceStudioPrefs {
  const next: VoiceStudioPrefs = { ...readVoicePrefs(), ...patch };
  const safe: VoiceStudioPrefs = {
    voiceURI: typeof next.voiceURI === 'string' && next.voiceURI ? next.voiceURI : null,
    rate: clamp(next.rate, 0.5, 2, DEFAULT_VOICE_PREFS.rate),
    pitch: clamp(next.pitch, 0.5, 2, DEFAULT_VOICE_PREFS.pitch),
  };
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(VOICE_STUDIO_STORAGE_KEY, JSON.stringify(safe));
    }
  } catch {
    // A blocked storage (private mode) must not break reading aloud.
  }
  return safe;
}

/** `ar-SA` style voices match `ar`; a device may also expose `ar_EG`, so compare on the base tag. */
export function voiceMatchesLanguage(voice: VoiceLike, language: Language): boolean {
  const base = String(voice.lang || '').toLowerCase().replace('_', '-').split('-')[0];
  return base === language;
}

/**
 * Choose the voice to use: the remembered one if it is still installed, else the
 * first voice for the language (local/offline voices first, they work without a
 * network and are the ones present on every platform), else null.
 */
export function pickVoice(voices: VoiceLike[], language: Language, preferredURI: string | null): VoiceLike | null {
  if (preferredURI) {
    const preferred = voices.find(voice => voice.voiceURI === preferredURI);
    if (preferred) return preferred;
  }
  const matching = voices.filter(voice => voiceMatchesLanguage(voice, language));
  if (matching.length === 0) return null;
  return matching.find(voice => voice.localService) ?? matching[0];
}

/** Lines a formula-heavy page should not be read as `backslash frac ...`. */
const MATH_FRAGMENT = /\$[^$]*\$|\\[a-zA-Z]+\{[^}]*\}|\\[a-zA-Z]+/g;

/**
 * One page of a textbook is far longer than a single utterance may safely be on
 * Android (it truncates), so split on sentence boundaries into ≤ `maxChars`
 * chunks and let the caller queue them.
 */
export function chunkForSpeech(text: string, maxChars = 220): string[] {
  const cleaned = String(text || '')
    .replace(MATH_FRAGMENT, ' ')
    .replace(/[`*_#>|]+/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
  if (!cleaned) return [];

  const sentences = cleaned
    .split(/(?<=[.!?؟;؛:])\s+|\n+/)
    .map(part => part.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = '';
  const push = () => {
    if (current.trim()) chunks.push(current.trim());
    current = '';
  };

  for (const sentence of sentences) {
    if (sentence.length > maxChars) {
      push();
      // A single endless sentence: cut on word boundaries rather than mid-word.
      let rest = sentence;
      while (rest.length > maxChars) {
        const cut = rest.lastIndexOf(' ', maxChars);
        const at = cut > 40 ? cut : maxChars;
        chunks.push(rest.slice(0, at).trim());
        rest = rest.slice(at).trim();
      }
      if (rest) current = rest;
      continue;
    }
    if (`${current} ${sentence}`.trim().length > maxChars) push();
    current = current ? `${current} ${sentence}` : sentence;
  }
  push();
  return chunks;
}

/** Join the visible pieces of a page/lesson into the text that will be spoken. */
export function speakableText(...parts: Array<string | null | undefined>): string {
  return parts
    .map(part => (typeof part === 'string' ? part.trim() : ''))
    .filter(Boolean)
    .join('. ')
    .replace(/\.\s*\./g, '.');
}

/** Short, honest description of what the device offers, shown next to the picker. */
export function describeVoiceSupport(voices: VoiceLike[], language: Language): { ar: string; en: string } {
  if (voices.length === 0) {
    return {
      ar: 'لم يبلّغ المتصفح عن أي صوت بعد؛ بعض المتصفحات تُحمّل الأصوات عند أول استخدام.',
      en: 'The browser has not reported any voice yet; some browsers populate them on first use.',
    };
  }
  const matching = voices.filter(voice => voiceMatchesLanguage(voice, language)).length;
  if (matching === 0) {
    return {
      ar: `لا يوجد صوت ${language === 'ar' ? 'عربي' : 'إنجليزي'} على هذا الجهاز — سيُقرأ النص بأقرب صوت متاح.`,
      en: `No ${language === 'ar' ? 'Arabic' : 'English'} voice on this device — the closest available voice will read it.`,
    };
  }
  return {
    ar: `${matching} صوت ${language === 'ar' ? 'عربي' : 'إنجليزي'} متاح على هذا الجهاز.`,
    en: `${matching} ${language === 'ar' ? 'Arabic' : 'English'} voice(s) on this device.`,
  };
}
