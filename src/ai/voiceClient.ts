/**
 * Browser side of the INSCO Voice Studio.
 *
 * Two engines, one API:
 *
 *  - `speakNeural` posts to our gateway, which holds the key and returns a clip.
 *  - `speakBrowser` uses `speechSynthesis`, which needs no key and works on the
 *    static build. The catalogue's `browserLang` picks the closest installed
 *    voice, and the gender preference is honoured when the device exposes one.
 *
 * `speak` decides between them from the status the gateway reported, and always
 * tells the caller which engine spoke, so the UI can be honest about it.
 *
 * Playback is one shared audio element: a second clip stops the first, which is
 * what a training narration must do rather than mixing two instructors.
 */
import { gatewayBase } from './client';
import { isStaticPages } from '../utils/staticPages';
import {
  buildVoiceStatus,
  findVoice,
  VOICE_ENDPOINTS,
  VOICE_RATE,
  type InscoVoice,
  type VoiceEngine,
  type VoiceSpeakResponse,
  type VoiceStatus,
} from './voiceContract';

export interface SpeakOptions {
  text: string;
  voiceId: string;
  /** Base language of the page, used only to pick the status message. */
  language?: 'ar' | 'en';
  rate?: number;
  /** Called when playback starts, with the engine that is actually speaking. */
  onEngine?: (engine: VoiceEngine, cached: boolean) => void;
  /** Called when playback ends, is stopped, or fails. */
  onEnd?: () => void;
  signal?: AbortSignal;
}

const REAL_FETCH: typeof fetch | undefined =
  typeof globalThis.fetch === 'function' ? globalThis.fetch.bind(globalThis) : undefined;

function fetchImpl(): typeof fetch {
  return (typeof globalThis.fetch === 'function' ? globalThis.fetch : REAL_FETCH) as typeof fetch;
}

export function voiceUrl(path: string): string {
  return `${gatewayBase()}${path}`;
}

/* ------------------------------------------------------------------ */
/* status                                                             */
/* ------------------------------------------------------------------ */

let statusCache: { at: number; value: VoiceStatus } | null = null;

/**
 * Ask the gateway what it can do. A static build has no gateway at all, and the
 * answer is the honest `browser` engine rather than a failed request.
 */
export async function fetchVoiceStatus(options: { fresh?: boolean } = {}): Promise<VoiceStatus> {
  if (isStaticPages()) return buildVoiceStatus({ engine: 'none' });
  if (!options.fresh && statusCache && Date.now() - statusCache.at < 5 * 60_000) {
    return statusCache.value;
  }
  try {
    const response = await fetchImpl()(voiceUrl(VOICE_ENDPOINTS.status), {
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`status ${response.status}`);
    const value = (await response.json()) as VoiceStatus;
    statusCache = { at: Date.now(), value };
    return value;
  } catch {
    // An unreachable gateway is not an error the reader can act on: the device
    // voices still work, so report that instead of a dead button.
    const value = buildVoiceStatus({ engine: 'none', reason: 'not_configured' });
    statusCache = { at: Date.now(), value };
    return value;
  }
}

/** Test hook: the cache is per-page state. */
export function resetVoiceStatusCache(): void {
  statusCache = null;
}

/* ------------------------------------------------------------------ */
/* browser speech                                                     */
/* ------------------------------------------------------------------ */

export interface BrowserVoicePick {
  voice?: SpeechSynthesisVoice;
  /** True when the exact dialect was found rather than a fallback. */
  exact: boolean;
}

function synthesis(): SpeechSynthesis | undefined {
  if (typeof window === 'undefined') return undefined;
  return 'speechSynthesis' in window ? window.speechSynthesis : undefined;
}

/**
 * Pick the closest installed voice for a catalogue voice.
 *
 * Order of preference: exact region tag (and the requested gender when the name
 * gives it away), the base language with the right gender, the base language,
 * then nothing — in which case the caller keeps the default voice and says so.
 */
export function pickBrowserVoice(voice: InscoVoice, available?: SpeechSynthesisVoice[]): BrowserVoicePick {
  const list = available ?? synthesis()?.getVoices?.() ?? [];
  if (list.length === 0) return { exact: false };
  const lang = voice.browserLang.toLowerCase();
  const base = lang.split('-')[0];
  const genderHint =
    voice.gender === 'female' ? /female|woman|zira|samantha|kore|salma|sonia/i : /male|man|david|mark|daniel|shakir|ryan/i;

  const exact = list.filter(item => item.lang.toLowerCase().replace('_', '-') === lang);
  const exactGendered = exact.find(item => genderHint.test(item.name));
  if (exactGendered) return { voice: exactGendered, exact: true };
  if (exact.length > 0) return { voice: exact[0], exact: true };

  const related = list.filter(item => item.lang.toLowerCase().replace('_', '-').startsWith(base));
  const relatedGendered = related.find(item => genderHint.test(item.name));
  if (relatedGendered) return { voice: relatedGendered, exact: false };
  if (related.length > 0) return { voice: related[0], exact: false };
  return { exact: false };
}

let activeUtterance: SpeechSynthesisUtterance | null = null;

export function stopSpeaking(): void {
  const engine = synthesis();
  if (engine) engine.cancel();
  activeUtterance = null;
  stopAudio();
}

/** Speak through the device. Resolves when the utterance ends or fails. */
export function speakBrowser(options: SpeakOptions): Promise<'browser' | 'none'> {
  const engine = synthesis();
  if (!engine || typeof SpeechSynthesisUtterance === 'undefined') {
    options.onEnd?.();
    return Promise.resolve('none');
  }
  const voice = findVoice(options.voiceId);
  const pick = voice ? pickBrowserVoice(voice) : { exact: false };
  const rate = Math.min(VOICE_RATE.max, Math.max(VOICE_RATE.min, options.rate ?? VOICE_RATE.default));

  engine.cancel();
  const utterance = new SpeechSynthesisUtterance(options.text);
  if (pick.voice) utterance.voice = pick.voice;
  utterance.lang = voice?.browserLang ?? (options.language === 'en' ? 'en-US' : 'ar-EG');
  utterance.rate = rate;
  activeUtterance = utterance;

  return new Promise(resolve => {
    const done = () => {
      if (activeUtterance === utterance) activeUtterance = null;
      options.onEnd?.();
      resolve('browser');
    };
    utterance.onend = done;
    utterance.onerror = done;
    options.onEngine?.('browser', false);
    engine.speak(utterance);
  });
}

/* ------------------------------------------------------------------ */
/* neural playback                                                    */
/* ------------------------------------------------------------------ */

let audioElement: HTMLAudioElement | null = null;

function stopAudio(): void {
  if (!audioElement) return;
  audioElement.pause();
  audioElement.removeAttribute('src');
  audioElement = null;
}

function playClip(response: VoiceSpeakResponse, options: SpeakOptions): Promise<VoiceEngine> {
  const audio = typeof Audio !== 'undefined' ? new Audio() : (document.createElement('audio') as HTMLAudioElement);
  audioElement = audio;
  audio.src = `data:${response.mime};base64,${response.audio}`;
  // The clip is a real response, not a stream: preload it so a slow network does
  // not leave the button in a "playing" state with silence behind it.
  audio.preload = 'auto';

  return new Promise((resolve, reject) => {
    const finish = () => {
      options.onEnd?.();
      resolve(response.engine);
    };
    audio.onended = finish;
    audio.onerror = () => {
      options.onEnd?.();
      reject(new Error('The generated clip could not be played.'));
    };
    if (options.signal) {
      options.signal.addEventListener('abort', () => {
        audio.pause();
        options.onEnd?.();
        resolve(response.engine);
      }, { once: true });
    }
    options.onEngine?.(response.engine, response.cached);
    void audio.play().catch(error => {
      options.onEnd?.();
      reject(error instanceof Error ? error : new Error('Playback was blocked by the browser.'));
    });
  });
}

/* ------------------------------------------------------------------ */
/* public API                                                         */
/* ------------------------------------------------------------------ */

export interface SpeakResult {
  engine: VoiceEngine;
  /** True when the device answered instead of the neural engine. */
  fellBack: boolean;
}

/**
 * Speak one paragraph with the best engine this deployment has.
 *
 * A neural failure is not shown as an error: the reader asked to hear something,
 * so the device speaks instead and the result says `fellBack: true`. That beats a
 * button that reports a 502 and stays silent.
 */
export async function speak(options: SpeakOptions): Promise<SpeakResult> {
  const text = options.text.trim();
  if (!text) {
    options.onEnd?.();
    return { engine: 'none', fellBack: false };
  }
  stopSpeaking();

  if (isStaticPages()) {
    const engine = await speakBrowser({ ...options, text });
    return { engine, fellBack: engine === 'browser' };
  }

  const status = await fetchVoiceStatus();
  if (!status.configured) {
    const engine = await speakBrowser({ ...options, text });
    return { engine, fellBack: engine === 'browser' };
  }

  try {
    const response = await fetchImpl()(voiceUrl(VOICE_ENDPOINTS.speak), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text,
        voiceId: options.voiceId,
        rate: options.rate ?? VOICE_RATE.default,
      }),
      signal: options.signal,
    });
    if (!response.ok) throw new Error(`speak ${response.status}`);
    const payload = (await response.json()) as VoiceSpeakResponse;
    if (!payload.audio) throw new Error('empty clip');
    const engine = await playClip(payload, { ...options, text });
    return { engine, fellBack: false };
  } catch {
    const engine = await speakBrowser({ ...options, text });
    return { engine, fellBack: engine === 'browser' };
  }
}

/** Download what the studio just spoke, keeping whatever name the reader chose. */
export function downloadClip(clip: { audio: string; mime: string }, filename: string): void {
  const binary = atob(clip.audio);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  const blob = new Blob([bytes], { type: clip.mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
