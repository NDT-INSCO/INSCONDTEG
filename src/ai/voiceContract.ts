/**
 * One contract for the INSCO Voice Studio: the catalogue of voices, the
 * request/response shapes, the limits and the honest status object.
 *
 * It is imported by `server/ai/voiceStudio.ts` (the routes) and by the browser
 * (`src/ai/voiceClient.ts`, the academy tab), so renaming a voice or a field
 * breaks the build instead of the reader's ear.
 *
 * Two rules, inherited from the tutor contract:
 *
 *  1. **Nothing is faked.** If no neural engine is configured the status says
 *     `configured: false` with a reason and the browser's own voice is used —
 *     the UI says which engine spoke, every time.
 *  2. **The browser never holds a key.** It posts text to our gateway; the
 *     gateway talks to the neural engine.
 *
 * Node & browser safe — no DOM, no Node imports.
 */

/**
 * The voices INSCO ships with.
 *
 * `azure` is the SSML voice name the neural engine expects; `browserLang` is the
 * BCP-47 tag the on-device fallback matches against. A voice without an `azure`
 * name still works through the browser fallback — it is simply not available on
 * the neural engine, and the status object says so rather than pretending.
 */
export interface InscoVoice {
  id: string;
  /** Arabic name shown on the card. */
  ar: string;
  /** English name shown on the card. */
  en: string;
  gender: 'male' | 'female';
  /** Language + dialect, e.g. `ar-EG`, `en-GB`. */
  lang: string;
  /** Human label for the dialect/accent. */
  dialect: { ar: string; en: string };
  /** Region-qualified tag handed to the on-device synthesiser. */
  browserLang: string;
  /** Neural voice name (Azure Speech). Absent when the engine has no match. */
  azure?: string;
  /** A line the card can speak as a sample, in the voice's own language. */
  sample: { ar: string; en: string };
}

export const INSCO_VOICES: InscoVoice[] = [
  {
    id: 'ar-eg-male',
    ar: 'إنسكو — رجل مصري',
    en: 'INSCO — Egyptian male',
    gender: 'male',
    lang: 'ar-EG',
    dialect: { ar: 'العربية · مصر', en: 'Arabic · Egypt' },
    browserLang: 'ar-EG',
    azure: 'ar-EG-ShakirNeural',
    sample: {
      ar: 'أهلاً بك في مختبر إنسكو. سنبدأ بمعايرة السرعة وصفر المجس على بلوك V1.',
      en: 'Welcome to the INSCO lab. We start with velocity calibration and probe zero on the V1 block.',
    },
  },
  {
    id: 'ar-eg-female',
    ar: 'إنسكو — سيدة مصرية',
    en: 'INSCO — Egyptian female',
    gender: 'female',
    lang: 'ar-EG',
    dialect: { ar: 'العربية · مصر', en: 'Arabic · Egypt' },
    browserLang: 'ar-EG',
    azure: 'ar-EG-SalmaNeural',
    sample: {
      ar: 'راقب منحنى DAC: العيب الظاهر عند ٤٥ مليمتراً يقع تحت خط المرجع.',
      en: 'Watch the DAC curve: the indication at 45 millimetres sits below the reference line.',
    },
  },
  {
    id: 'ar-sa-male',
    ar: 'إنسكو — رجل سعودي',
    en: 'INSCO — Saudi male',
    gender: 'male',
    lang: 'ar-SA',
    dialect: { ar: 'العربية · الخليج', en: 'Arabic · Gulf' },
    browserLang: 'ar-SA',
    azure: 'ar-SA-HamedNeural',
    sample: {
      ar: 'الفحص بالأمواج فوق الصوتية يتطلب سطحاً نظيفاً وسماكة معروفة قبل البدء.',
      en: 'Ultrasonic testing needs a clean surface and a known thickness before you begin.',
    },
  },
  {
    id: 'ar-sa-female',
    ar: 'إنسكو — سيدة خليجية',
    en: 'INSCO — Gulf female',
    gender: 'female',
    lang: 'ar-SA',
    dialect: { ar: 'العربية · الخليج', en: 'Arabic · Gulf' },
    browserLang: 'ar-SA',
    azure: 'ar-SA-ZariyahNeural',
    sample: {
      ar: 'أعد ترقيم الصفحات في سجل العيوب بعد كل مسحة قبل حفظ التقرير.',
      en: 'Re-number the indications in the defect log after each scan before saving the report.',
    },
  },
  {
    id: 'ar-msa-male',
    ar: 'إنسكو — فصحى رجالي',
    en: 'INSCO — Modern Standard Arabic (male)',
    gender: 'male',
    lang: 'ar',
    dialect: { ar: 'العربية · فصحى', en: 'Arabic · Standard' },
    browserLang: 'ar',
    azure: 'ar-EG-ShakirNeural',
    sample: {
      ar: 'يُعد التصوير الإشعاعي من أقدم طرق الفحص غير المُدمِّر وأكثرها توثيقاً.',
      en: 'Radiographic testing is among the oldest and best documented non-destructive methods.',
    },
  },
  {
    id: 'ar-msa-female',
    ar: 'إنسكو — فصحى نسائي',
    en: 'INSCO — Modern Standard Arabic (female)',
    gender: 'female',
    lang: 'ar',
    dialect: { ar: 'العربية · فصحى', en: 'Arabic · Standard' },
    browserLang: 'ar',
    azure: 'ar-EG-SalmaNeural',
    sample: {
      ar: 'تُقاس زاوية الشعاع المنكسر بقانون سنيل اعتماداً على سرعتي الصوت في الوسطين.',
      en: 'The refracted beam angle follows Snell’s law from the sound speeds in both media.',
    },
  },
  {
    id: 'en-us-male',
    ar: 'إنسكو — أمريكي رجالي',
    en: 'INSCO — US male',
    gender: 'male',
    lang: 'en-US',
    dialect: { ar: 'الإنجليزية · أمريكا', en: 'English · United States' },
    browserLang: 'en-US',
    azure: 'en-US-AndrewNeural',
    sample: {
      ar: 'Welcome to the phased array console. Set the focal law before the first scan.',
      en: 'Welcome to the phased array console. Set the focal law before the first scan.',
    },
  },
  {
    id: 'en-us-female',
    ar: 'إنسكو — أمريكية نسائي',
    en: 'INSCO — US female',
    gender: 'female',
    lang: 'en-US',
    dialect: { ar: 'الإنجليزية · أمريكا', en: 'English · United States' },
    browserLang: 'en-US',
    azure: 'en-US-AvaNeural',
    sample: {
      ar: 'The acceptance criteria come from ASME Section VIII, not from the display.',
      en: 'The acceptance criteria come from ASME Section VIII, not from the display.',
    },
  },
  {
    id: 'en-gb-male',
    ar: 'إنسكو — بريطاني رجالي',
    en: 'INSCO — UK male',
    gender: 'male',
    lang: 'en-GB',
    dialect: { ar: 'الإنجليزية · بريطانيا', en: 'English · United Kingdom' },
    browserLang: 'en-GB',
    azure: 'en-GB-RyanNeural',
    sample: {
      ar: 'Check the couplant coverage; a dry patch will hide a lamination.',
      en: 'Check the couplant coverage; a dry patch will hide a lamination.',
    },
  },
  {
    id: 'en-gb-female',
    ar: 'إنسكو — بريطانية نسائي',
    en: 'INSCO — UK female',
    gender: 'female',
    lang: 'en-GB',
    dialect: { ar: 'الإنجليزية · بريطانيا', en: 'English · United Kingdom' },
    browserLang: 'en-GB',
    azure: 'en-GB-SoniaNeural',
    sample: {
      ar: 'Record the gain, the probe angle and the reference block in the same line.',
      en: 'Record the gain, the probe angle and the reference block in the same line.',
    },
  },
  {
    id: 'fr-fr-female',
    ar: 'إنسكو — فرنسي نسائي',
    en: 'INSCO — French female',
    gender: 'female',
    lang: 'fr-FR',
    dialect: { ar: 'الفرنسية · فرنسا', en: 'French · France' },
    browserLang: 'fr-FR',
    azure: 'fr-FR-DeniseNeural',
    sample: {
      ar: 'Le contrôle par ultrasons exige une surface propre et un couplant adapté.',
      en: 'Ultrasonic inspection requires a clean surface and a suitable couplant.',
    },
  },
  {
    id: 'de-de-male',
    ar: 'إنسكو — ألماني رجالي',
    en: 'INSCO — German male',
    gender: 'male',
    lang: 'de-DE',
    dialect: { ar: 'الألمانية · ألمانيا', en: 'German · Germany' },
    browserLang: 'de-DE',
    azure: 'de-DE-ConradNeural',
    sample: {
      ar: 'Die Prüfgeschwindigkeit wird vor dem Scan am Referenzblock kalibriert.',
      en: 'The test velocity is calibrated on the reference block before the scan.',
    },
  },
  {
    id: 'es-es-male',
    ar: 'إنسكو — إسباني رجالي',
    en: 'INSCO — Spanish male',
    gender: 'male',
    lang: 'es-ES',
    dialect: { ar: 'الإسبانية · إسبانيا', en: 'Spanish · Spain' },
    browserLang: 'es-ES',
    azure: 'es-ES-AlvaroNeural',
    sample: {
      ar: 'Comprueba el acoplamiento antes de registrar la indicación.',
      en: 'Check the coupling before recording the indication.',
    },
  },
  {
    id: 'tr-tr-female',
    ar: 'إنسكو — تركي نسائي',
    en: 'INSCO — Turkish female',
    gender: 'female',
    lang: 'tr-TR',
    dialect: { ar: 'التركية · تركيا', en: 'Turkish · Türkiye' },
    browserLang: 'tr-TR',
    azure: 'tr-TR-EmelNeural',
    sample: {
      ar: 'Kaynak dikişini taramadan önce prob açısını doğrula.',
      en: 'Verify the probe angle before scanning the weld seam.',
    },
  },
  {
    id: 'hi-in-female',
    ar: 'إنسكو — هندي نسائي',
    en: 'INSCO — Hindi female',
    gender: 'female',
    lang: 'hi-IN',
    dialect: { ar: 'الهندية · الهند', en: 'Hindi · India' },
    browserLang: 'hi-IN',
    azure: 'hi-IN-SwaraNeural',
    sample: {
      ar: 'वेल्ड सीम को स्कैन करने से पहले प्रोब कोण जाँचें।',
      en: 'Check the probe angle before scanning the weld seam.',
    },
  },
  {
    id: 'id-id-male',
    ar: 'إنسكو — إندونيسي رجالي',
    en: 'INSCO — Indonesian male',
    gender: 'male',
    lang: 'id-ID',
    dialect: { ar: 'الإندونيسية · إندونيسيا', en: 'Indonesian · Indonesia' },
    browserLang: 'id-ID',
    azure: 'id-ID-ArdiNeural',
    sample: {
      ar: 'Periksa kopling sebelum mencatat indikasi pada las.',
      en: 'Check the couplant before recording the weld indication.',
    },
  },
];

export const VOICE_IDS = INSCO_VOICES.map(voice => voice.id);

export function findVoice(id: string): InscoVoice | undefined {
  return INSCO_VOICES.find(voice => voice.id === id);
}

/** The voice the studio picks when the reader has chosen nothing yet. */
export const DEFAULT_VOICE_ID = 'ar-eg-female';

/* ------------------------------------------------------------------ */
/* limits                                                              */
/* ------------------------------------------------------------------ */

export const VOICE_LIMITS = {
  /**
   * Characters per synthesis call. The neural engines bill per character and a
   * single MP3 response has to stay small enough to return inside one Vercel
   * response, so a long narration is split into sentences by the client.
   */
  textChars: 1200,
  /** Synthesis calls one client may make per minute. */
  perMinute: 30,
  /**
   * Synthesised clips kept in memory per instance. The same sentence is spoken
   * many times (a mission intro, a sample line), so the second call is free.
   */
  cacheEntries: 120,
} as const;

/** Speed (rate) bounds the engines accept; the UI slider maps onto these. */
export const VOICE_RATE = { min: 0.6, max: 1.4, default: 1 } as const;

/* ------------------------------------------------------------------ */
/* endpoints                                                           */
/* ------------------------------------------------------------------ */

export const VOICE_ENDPOINTS = {
  status: '/api/ai/voice/status',
  speak: '/api/ai/voice/speak',
} as const;

/* ------------------------------------------------------------------ */
/* requests & responses                                                */
/* ------------------------------------------------------------------ */

export type VoiceEngine = 'azure' | 'gemini' | 'browser' | 'none';

export interface VoiceSpeakRequest {
  /** The text to speak, already in the voice's language. */
  text: string;
  voiceId: string;
  /** Playback rate, clamped to `VOICE_RATE`. */
  rate: number;
}

export interface VoiceSpeakResponse {
  /** Base64 MP3 (or WAV) returned by the neural engine. */
  audio: string;
  mime: string;
  engine: VoiceEngine;
  voiceId: string;
  chars: number;
  /** True when this exact clip was already synthesised on this instance. */
  cached: boolean;
}

export type VoiceStatusReason = 'ok' | 'not_configured' | 'no_browser_voice' | 'client_init_failed';

export interface VoiceStatus {
  /** True when a neural engine can synthesise right now. */
  configured: boolean;
  reason: VoiceStatusReason;
  /**
   * `azure` / `gemini` when a neural engine is configured; `browser` when the
   * page itself must speak (the gateway is reachable but has no key); `none`
   * when there is no gateway at all — the static build.
   */
  engine: VoiceEngine;
  /** The voice ids this deployment can synthesise neurally. */
  neuralVoices: string[];
  /** Every voice in the catalogue, browser fallback included. */
  voices: string[];
  model?: string;
  limits: typeof VOICE_LIMITS;
  /** One line the reader can act on, in the requested language. */
  message: { ar: string; en: string };
}

/* ------------------------------------------------------------------ */
/* normalisation                                                       */
/* ------------------------------------------------------------------ */

function trimStr(value: unknown, max: number): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

/**
 * Accept a request from the browser and return something the engine can use.
 *
 * The text is normalised, not rejected, for whitespace; it is rejected when it
 * is empty or only punctuation, because speaking nothing looks like a broken
 * button.
 */
export function normaliseSpeakRequest(
  raw: unknown
): { ok: true; value: VoiceSpeakRequest } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Request body must be a JSON object.' };
  }
  const obj = raw as Record<string, unknown>;
  const text = trimStr(obj.text, VOICE_LIMITS.textChars)
    .replace(/[`*#_>]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length < 1) {
    return { ok: false, error: 'Text must contain at least one spoken character.' };
  }
  if (!/[\p{L}\p{N}]/u.test(text)) {
    return { ok: false, error: 'Text must contain words, not only punctuation.' };
  }

  const requested = trimStr(obj.voiceId, 40);
  const voice = findVoice(requested);
  if (!voice) {
    return { ok: false, error: `Unknown voice id. Use one of: ${VOICE_IDS.join(', ')}.` };
  }

  const rawRate = typeof obj.rate === 'number' && Number.isFinite(obj.rate) ? obj.rate : VOICE_RATE.default;
  const rate = Math.min(VOICE_RATE.max, Math.max(VOICE_RATE.min, Math.round(rawRate * 100) / 100));

  return { ok: true, value: { text, voiceId: voice.id, rate } };
}

/**
 * Split a long narration into synthesis-sized pieces on sentence boundaries.
 *
 * Arabic sentence punctuation is included: a narrator that ignores the Arabic
 * question mark reads the whole paragraph as one flat sentence.
 */
export function splitForSpeech(text: string, max = VOICE_LIMITS.textChars): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  if (clean.length <= max) return [clean];

  const sentences = clean.split(/(?<=[.!?؟।،;:])\s+/u).filter(Boolean);
  const chunks: string[] = [];
  let current = '';
  for (const sentence of sentences) {
    if (!current) {
      current = sentence;
    } else if (current.length + sentence.length + 1 <= max) {
      current = `${current} ${sentence}`;
    } else {
      chunks.push(current);
      current = sentence;
    }
    while (current.length > max) {
      chunks.push(current.slice(0, max));
      current = current.slice(max);
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

/** Build the honest status for a deployment that may or may not have a key. */
export function buildVoiceStatus(options: {
  engine: VoiceEngine;
  model?: string;
  reason?: VoiceStatusReason;
}): VoiceStatus {
  const neural = options.engine === 'azure' || options.engine === 'gemini';
  const neuralVoices = neural ? INSCO_VOICES.filter(voice => voice.azure).map(voice => voice.id) : [];
  const reason: VoiceStatusReason =
    options.reason ?? (neural ? 'ok' : options.engine === 'none' ? 'no_browser_voice' : 'not_configured');
  return {
    configured: neural,
    reason,
    engine: options.engine,
    neuralVoices,
    voices: VOICE_IDS,
    ...(options.model ? { model: options.model } : {}),
    limits: VOICE_LIMITS,
    message:
      options.engine === 'azure'
        ? {
            ar: 'المحرك العصبي متصل: أصوات بشرية احترافية رجالية ونسائية بكل اللهجات المتاحة.',
            en: 'Neural engine connected: professional male and female voices across the available dialects.',
          }
        : options.engine === 'gemini'
          ? {
              ar: 'محرك الصوت العصبي (Gemini TTS) متصل. جودة الصوت تعتمد على الموديل المتاح لمفتاحك.',
              en: 'Neural speech (Gemini TTS) is connected. Voice quality depends on the model your key can use.',
            }
          : options.engine === 'browser'
            ? {
                ar: 'لا يوجد مفتاح صوت عصبي على الخادم، لذلك ينطق متصفحك بأقرب صوت مثبّت على جهازك. أضف مفتاح Azure Speech لتشغيل الأصوات الاحترافية للجميع.',
                en: 'No neural speech key on the server, so your browser speaks with the closest voice installed on this device. Add an Azure Speech key to give every visitor the professional voices.',
              }
            : {
                ar: 'هذه النسخة الثابتة لا تحتوي بوابة صوت؛ يعمل النطق بأصوات المتصفح فقط.',
                en: 'This static build ships no speech gateway; narration uses the browser voices only.',
              },
  };
}
