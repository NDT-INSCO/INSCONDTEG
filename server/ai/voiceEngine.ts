/**
 * The INSCO voice engine: one place that turns text into speech.
 *
 * Two providers, tried in this order, because the product needs a voice that
 * works for *every* visitor and not only for the one who owns an API key:
 *
 *  1. **Azure Speech** (`AZURE_SPEECH_KEY` + `AZURE_SPEECH_REGION`). 140+ languages
 *     and dialects, male and female neural voices, SSML so the rate and the
 *     dialect are part of the request. This is the engine the INSCO voices are
 *     designed around.
 *  2. **Gemini speech** (`GEMINI_API_KEY`, optional). Used when Azure is not
 *     configured but the tutor's key is: the same key that answers the tutor can
 *     read a paragraph aloud. Voices are Gemini's prebuilt ones, so the dialect
 *     is a hint rather than a guarantee — the status object says so.
 *
 * When neither is configured the gateway reports `engine: 'browser'` and the page
 * speaks with the device voice. It never returns silence pretending to be audio.
 *
 * Nothing here is billed twice for the same sentence: identical
 * (voice, rate, text) triples are cached in memory for the life of the instance,
 * and a cached clip is labelled `cached: true`.
 */
import { GoogleGenAI } from '@google/genai';
import {
  findVoice,
  splitForSpeech,
  VOICE_LIMITS,
  type InscoVoice,
  type VoiceEngine,
} from '../../src/ai/voiceContract.js';

/* ------------------------------------------------------------------ */
/* errors                                                              */
/* ------------------------------------------------------------------ */

export type VoiceErrorCode =
  | 'not_configured'
  | 'invalid_request'
  | 'rate_limited'
  | 'timeout'
  | 'key_rejected'
  | 'provider_error';

export class VoiceError extends Error {
  readonly code: VoiceErrorCode;
  constructor(code: VoiceErrorCode, message: string) {
    super(message);
    this.name = 'VoiceError';
    this.code = code;
  }
}

/* ------------------------------------------------------------------ */
/* engine selection                                                    */
/* ------------------------------------------------------------------ */

export interface VoiceEngineConfig {
  azureKey: string;
  azureRegion: string;
  geminiKey: string;
  /** Overrides the Azure voice name per INSCO voice id, e.g. `INSCO_VOICE_AR_EG_FEMALE`. */
  voiceOverrides: Record<string, string>;
  /** Request timeout per synthesis call. */
  timeoutMs: number;
  /** Model used when only the Gemini key is present. */
  geminiModel: string;
}

export function readVoiceEngineConfig(env: Record<string, string | undefined>): VoiceEngineConfig {
  const overrides: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    if (!key.startsWith('INSCO_VOICE_') || !value) continue;
    const id = key
      .slice('INSCO_VOICE_'.length)
      .toLowerCase()
      .replace(/_/g, '-');
    overrides[id] = value.trim();
  }
  return {
    azureKey: String(env.AZURE_SPEECH_KEY ?? '').trim(),
    azureRegion: String(env.AZURE_SPEECH_REGION ?? '').trim(),
    geminiKey: String(env.GEMINI_API_KEY || env.API_KEY || '').trim(),
    voiceOverrides: overrides,
    timeoutMs: Math.max(5000, parseInt(String(env.VOICE_TIMEOUT_MS ?? '25000'), 10) || 25000),
    geminiModel: String(env.VOICE_GEMINI_MODEL ?? '').trim() || 'gemini-2.5-flash-preview-tts',
  };
}

export function resolveVoiceEngine(config: VoiceEngineConfig): VoiceEngine {
  if (config.azureKey && config.azureRegion) return 'azure';
  if (config.geminiKey) return 'gemini';
  return 'browser';
}

/** The Azure voice name for an INSCO voice, with the env override applied. */
export function azureVoiceName(voice: InscoVoice, config: VoiceEngineConfig): string | undefined {
  return config.voiceOverrides[voice.id] || voice.azure;
}

/* ------------------------------------------------------------------ */
/* SSML                                                                */
/* ------------------------------------------------------------------ */

/** Escape the five characters SSML treats as markup. */
export function escapeSsml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Wrap one paragraph in SSML for Azure.
 *
 * `rate` is a percentage the engine understands; the `<lang>` element makes the
 * dialect explicit so a mixed-language answer is read in the right voice rather
 * than the default one.
 */
export function buildAzureSsml(text: string, voice: InscoVoice, voiceName: string, rate: number): string {
  const percent = Math.round(rate * 100);
  return [
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice.lang}">`,
    `<voice name="${escapeSsml(voiceName)}">`,
    `<lang xml:lang="${voice.lang}">`,
    `<prosody rate="${percent}%">${escapeSsml(text)}</prosody>`,
    '</lang>',
    '</voice>',
    '</speak>',
  ].join('');
}

/* ------------------------------------------------------------------ */
/* cache                                                               */
/* ------------------------------------------------------------------ */

interface CachedClip {
  audio: string;
  mime: string;
  engine: VoiceEngine;
}

/** A clip plus whether this call paid for it. */
interface ClipResult extends CachedClip {
  cached: boolean;
}

const clipCache = new Map<string, CachedClip>();

function cacheKey(engine: VoiceEngine, voiceName: string, rate: number, text: string): string {
  return `${engine}|${voiceName}|${rate}|${text}`;
}

function readClip(key: string): CachedClip | undefined {
  const hit = clipCache.get(key);
  if (!hit) return undefined;
  // Refresh insertion order so the eviction below drops the coldest clip.
  clipCache.delete(key);
  clipCache.set(key, hit);
  return hit;
}

function writeClip(key: string, clip: CachedClip): void {
  clipCache.set(key, clip);
  while (clipCache.size > VOICE_LIMITS.cacheEntries) {
    const oldest = clipCache.keys().next().value;
    if (oldest === undefined) break;
    clipCache.delete(oldest);
  }
}

/** Test hook: the cache is per-instance state and must be resettable. */
export function resetVoiceCache(): void {
  clipCache.clear();
}

/* ------------------------------------------------------------------ */
/* Azure                                                              */
/* ------------------------------------------------------------------ */

const AZURE_MIME = 'audio/mpeg';

async function speakWithAzure(
  config: VoiceEngineConfig,
  voice: InscoVoice,
  voiceName: string,
  text: string,
  rate: number
): Promise<ClipResult> {
  const key = cacheKey('azure', voiceName, rate, text);
  const cached = readClip(key);
  if (cached) return { ...cached, cached: true };

  const url = `https://${config.azureRegion}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        // `X-Microsoft-OutputFormat` is what decides the container; asking for MP3
        // keeps the clip playable in a plain <audio> element with no decoder work.
        'Ocp-Apim-Subscription-Key': config.azureKey,
        'Content-Type': 'application/ssml+xml',
        'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3',
        'User-Agent': 'INSCO-Voice-Studio',
      },
      body: buildAzureSsml(text, voice, voiceName, rate),
      signal: controller.signal,
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => '');
      const status = response.status;
      if (status === 401 || status === 403) {
        throw new VoiceError('key_rejected', 'The Azure Speech key was rejected for this region.');
      }
      if (status === 429) {
        throw new VoiceError('rate_limited', 'The speech engine is rate limiting this deployment.');
      }
      if (status === 400 && /voice/i.test(detail)) {
        throw new VoiceError('provider_error', `The speech engine does not offer the voice ${voiceName}.`);
      }
      throw new VoiceError('provider_error', `Speech engine answered ${status}.`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.length === 0) {
      throw new VoiceError('provider_error', 'The speech engine returned an empty clip.');
    }
    const clip: CachedClip = { audio: buffer.toString('base64'), mime: AZURE_MIME, engine: 'azure' };
    writeClip(key, clip);
    return { ...clip, cached: false };
  } catch (error) {
    if (error instanceof VoiceError) throw error;
    if (error instanceof Error && error.name === 'AbortError') {
      throw new VoiceError('timeout', 'The speech engine did not answer in time.');
    }
    throw new VoiceError('provider_error', 'The speech engine is unreachable.');
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* Gemini                                                             */
/* ------------------------------------------------------------------ */

/**
 * Gemini's prebuilt voices are not dialect-labelled, so each INSCO voice maps to
 * a named voice with the closest character. `Kore` is firm and neutral, `Puck`
 * is warm — the two poles a training narrator needs.
 */
const GEMINI_VOICE: Record<string, string> = {
  'ar-eg-male': 'Puck',
  'ar-eg-female': 'Kore',
  'ar-sa-male': 'Puck',
  'ar-sa-female': 'Kore',
  'ar-msa-male': 'Orus',
  'ar-msa-female': 'Aoede',
  'en-us-male': 'Puck',
  'en-us-female': 'Kore',
  'en-gb-male': 'Fenrir',
  'en-gb-female': 'Aoede',
  'fr-fr-female': 'Aoede',
  'de-de-male': 'Orus',
  'es-es-male': 'Puck',
  'tr-tr-female': 'Kore',
  'hi-in-female': 'Aoede',
  'id-id-male': 'Orus',
};

const geminiClients = new Map<string, GoogleGenAI>();

function geminiClient(config: VoiceEngineConfig): GoogleGenAI {
  const existing = geminiClients.get(config.geminiKey);
  if (existing) return existing;
  const client = new GoogleGenAI({
    apiKey: config.geminiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
  geminiClients.set(config.geminiKey, client);
  return client;
}

/**
 * Speech pacing lives in the prompt because Gemini's TTS interface takes the
 * style as prose. It is the one place where the rate is a request, not a knob.
 */
function geminiPrompt(text: string, voice: InscoVoice, rate: number): string {
  const pace =
    rate <= 0.85 ? 'slowly and very clearly' : rate >= 1.15 ? ' briskly but clearly' : 'clearly and evenly';
  return `Read the following ${voice.dialect.en} text aloud ${pace}, as a professional NDT instructor. Read only the text, with no introduction and no closing remark:\n\n${text}`;
}

async function speakWithGemini(
  config: VoiceEngineConfig,
  voice: InscoVoice,
  text: string,
  rate: number
): Promise<ClipResult> {
  const voiceName = GEMINI_VOICE[voice.id] || 'Kore';
  const key = cacheKey('gemini', `${voiceName}:${voice.lang}`, rate, text);
  const cached = readClip(key);
  if (cached) return { ...cached, cached: true };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);
  try {
    const client = geminiClient(config);
    const response = await client.models.generateContent({
      model: config.geminiModel,
      contents: [{ role: 'user', parts: [{ text: geminiPrompt(text, voice, rate) }] }],
      config: {
        responseModalities: ['audio'],
        speechConfig: {
          languageCode: voice.lang,
          voiceConfig: { prebuiltVoiceConfig: { voiceName } },
        },
        abortSignal: controller.signal,
      },
    });

    const parts = response.candidates?.[0]?.content?.parts ?? [];
    const audioPart = parts.find(part => part.inlineData?.data);
    const data = audioPart?.inlineData?.data;
    if (!data) {
      throw new VoiceError('provider_error', 'The speech model returned no audio for this text.');
    }
    const clip: CachedClip = {
      audio: data,
      mime: audioPart?.inlineData?.mimeType || 'audio/wav',
      engine: 'gemini',
    };
    writeClip(key, clip);
    return { ...clip, cached: false };
  } catch (error) {
    if (error instanceof VoiceError) throw error;
    if (error instanceof Error && error.name === 'AbortError') {
      throw new VoiceError('timeout', 'The speech model did not answer in time.');
    }
    const message = error instanceof Error ? error.message : '';
    if (/api key|permission|unauthor/i.test(message)) {
      throw new VoiceError('key_rejected', 'The speech model rejected the API key.');
    }
    if (/quota|rate/i.test(message)) {
      throw new VoiceError('rate_limited', 'The speech model quota is exhausted.');
    }
    throw new VoiceError('provider_error', 'The speech model request failed.');
  } finally {
    clearTimeout(timer);
  }
}

/* ------------------------------------------------------------------ */
/* public API                                                          */
/* ------------------------------------------------------------------ */

export interface SpeakResult {
  audio: string;
  mime: string;
  engine: VoiceEngine;
  voiceId: string;
  chars: number;
  cached: boolean;
}

/**
 * Synthesise one clip.
 *
 * Long text is split into sentences and synthesised piece by piece, then the
 * pieces are concatenated — an MP3 stream of MP3 streams plays fine in every
 * browser, and this keeps each upstream call inside its limits instead of
 * failing a three-paragraph narration. The caller is told the engine that spoke.
 */
export async function synthesise(
  config: VoiceEngineConfig,
  voiceId: string,
  text: string,
  rate: number
): Promise<SpeakResult> {
  const voice = findVoice(voiceId);
  if (!voice) throw new VoiceError('invalid_request', 'Unknown voice id.');

  const engine = resolveVoiceEngine(config);
  if (engine === 'browser') {
    throw new VoiceError(
      'not_configured',
      'No neural speech engine is configured on this deployment; the browser must speak.'
    );
  }

  const chunks = splitForSpeech(text);
  if (chunks.length === 0) throw new VoiceError('invalid_request', 'Nothing to speak.');

  const clips: ClipResult[] =
    engine === 'azure'
      ? await (async () => {
          const voiceName = azureVoiceName(voice, config);
          if (!voiceName) {
            throw new VoiceError('not_configured', `The Azure engine has no voice mapped for ${voiceId}.`);
          }
          const out: ClipResult[] = [];
          for (const chunk of chunks) out.push(await speakWithAzure(config, voice, voiceName, chunk, rate));
          return out;
        })()
      : await (async () => {
          const out: ClipResult[] = [];
          for (const chunk of chunks) out.push(await speakWithGemini(config, voice, chunk, rate));
          return out;
        })();

  return {
    audio: clips.map(clip => clip.audio).join(''),
    mime: clips[0]?.mime ?? (engine === 'azure' ? AZURE_MIME : 'audio/wav'),
    engine: clips[0]?.engine ?? engine,
    voiceId,
    chars: text.length,
    // Every piece came from the cache: nothing was billed for this call.
    cached: clips.every(clip => clip.cached),
  };
}
