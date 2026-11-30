/**
 * The voice studio, guarded end to end.
 *
 * Four guarantees, each a real way this feature can silently rot:
 *
 *  1. **Every lab is narrated.** A new simulator in the workbench that has no
 *     script would be a silent lab; the mode list is read from the source and
 *     compared with `LAB_NARRATIONS`.
 *  2. **A voice exists for every language the studio claims**, male and female,
 *     with a dialect tag and a sample line in that language.
 *  3. **The contract refuses what it cannot speak** — empty text, punctuation
 *     only, an unknown voice — and clamps the rate instead of trusting it.
 *  4. **The gateway is honest.** With no key the status says `browser` and the
 *     speak route answers 503 `not_configured`; nothing pretends to be audio.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import express from 'express';
import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';

const ROOT = path.resolve(import.meta.dirname, '..');

const {
  INSCO_VOICES,
  VOICE_IDS,
  VOICE_RATE,
  buildVoiceStatus,
  findVoice,
  normaliseSpeakRequest,
  splitForSpeech,
} = await import('../src/ai/voiceContract');
const { LAB_NARRATIONS, narrationFor, narrationText } = await import('../src/ai/labNarration');
const {
  buildAzureSsml,
  escapeSsml,
  readVoiceEngineConfig,
  resolveVoiceEngine,
  synthesise,
  VoiceError,
} = await import('../server/ai/voiceEngine');

/* ------------------------------------------------------------------ */
/* every lab speaks                                                    */
/* ------------------------------------------------------------------ */

test('every simulator in the workbench has a narration script', () => {
  const source = fs.readFileSync(
    path.join(ROOT, 'src/components/academy/virtuallab/NdtVirtualLabWorkbench.tsx'),
    'utf8'
  );
  // The union is the source of truth for "which labs exist".
  const union = source.slice(source.indexOf('useState<'), source.indexOf('>(() => (initialAr4dBranch'));
  const modes = Array.from(union.matchAll(/\|\s*'([a-z0-9_]+)'/g)).map(match => match[1]);
  assert.ok(modes.length >= 14, `expected the workbench mode union, parsed ${modes.length}`);

  const missing = modes.filter(mode => !narrationFor(mode));
  assert.deepEqual(missing, [], `simulators with no narration: ${missing.join(', ')}`);

  const unknown = LAB_NARRATIONS.filter(item => !modes.includes(item.mode)).map(item => item.mode);
  assert.deepEqual(unknown, [], `narration for a simulator that does not exist: ${unknown.join(', ')}`);
});

test('every narration step is bilingual, specific, and ordered', () => {
  for (const narration of LAB_NARRATIONS) {
    assert.ok(narration.steps.length >= 3, `${narration.mode} must guide the method, not just greet`);
    narration.steps.forEach((step, index) => {
      assert.ok(step.ar.trim().length > 40, `${narration.mode} step ${index + 1} Arabic is too thin`);
      assert.ok(step.en.trim().length > 40, `${narration.mode} step ${index + 1} English is too thin`);
      // A script that repeats a sentence teaches nothing.
      assert.notEqual(step.ar.trim(), step.en.trim());
    });
    const first = narration.steps[0];
    assert.match(
      `${first.ar} ${first.en}`,
      /مرحب|أمامك|هذا|هذه|Welcome|looking at|This is|In front of you/i,
      `${narration.mode} must orient the learner before instructing`
    );
    assert.ok(narrationText(narration.mode, 'ar').length > narration.steps[0].ar.length);
  }
});

/* ------------------------------------------------------------------ */
/* the catalogue is real                                              */
/* ------------------------------------------------------------------ */

test('the catalogue covers both genders, several dialects, and no duplicate ids', () => {
  assert.equal(new Set(VOICE_IDS).size, VOICE_IDS.length, 'voice ids must be unique');
  assert.ok(INSCO_VOICES.some(voice => voice.gender === 'male'));
  assert.ok(INSCO_VOICES.some(voice => voice.gender === 'female'));

  const arabic = INSCO_VOICES.filter(voice => voice.lang.startsWith('ar'));
  const dialects = new Set(arabic.map(voice => voice.lang));
  assert.ok(dialects.size >= 3, 'at least Egyptian, Gulf and Standard Arabic');
  assert.ok(arabic.some(voice => voice.gender === 'male') && arabic.some(voice => voice.gender === 'female'));

  for (const voice of INSCO_VOICES) {
    assert.match(voice.browserLang, /^[a-z]{2}(-[A-Z]{2})?$/, `${voice.id} needs a BCP-47 browser tag`);
    assert.ok(voice.sample.ar.length > 20 && voice.sample.en.length > 20, `${voice.id} needs a real sample line`);
    assert.ok(voice.dialect.ar && voice.dialect.en);
  }
});

/* ------------------------------------------------------------------ */
/* request normalisation                                              */
/* ------------------------------------------------------------------ */

test('the speak request refuses text it cannot speak', () => {
  assert.equal(normaliseSpeakRequest(null).ok, false);
  assert.equal(normaliseSpeakRequest({ text: '', voiceId: 'ar-eg-female' }).ok, false);
  assert.equal(normaliseSpeakRequest({ text: '   ... !! ', voiceId: 'ar-eg-female' }).ok, false);
  const unknown = normaliseSpeakRequest({ text: 'مرحبا', voiceId: 'klingon' });
  assert.equal(unknown.ok, false);
  if (!unknown.ok) assert.match(unknown.error, /Unknown voice id/);
});

test('the speak request clamps the rate and strips markdown', () => {
  const parsed = normaliseSpeakRequest({
    text: '## عنوان\n**نص** مهم',
    voiceId: 'ar-eg-female',
    rate: 9,
  });
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.equal(parsed.value.rate, VOICE_RATE.max);
  assert.doesNotMatch(parsed.value.text, /[#*]/);

  const slow = normaliseSpeakRequest({ text: 'slow down', voiceId: 'en-us-male', rate: 0.1 });
  assert.equal(slow.ok, true);
  if (slow.ok) assert.equal(slow.value.rate, VOICE_RATE.min);
});

test('long narration is split on sentence boundaries, never mid-word', () => {
  const sentence = 'الفحص بالموجات فوق الصوتية يحتاج سطحاً نظيفاً ومجساً معايراً. ';
  const chunks = splitForSpeech(sentence.repeat(60), 200);
  assert.ok(chunks.length > 1);
  for (const chunk of chunks) {
    assert.ok(chunk.length <= 200, `chunk of ${chunk.length} exceeds the limit`);
    assert.ok(chunk.trim().length > 0);
  }
  // Rejoining restores the original text: nothing is dropped by the split.
  assert.equal(chunks.join(' ').replace(/\s+/g, ' '), sentence.repeat(60).replace(/\s+/g, ' ').trim());
});

/* ------------------------------------------------------------------ */
/* engine selection and honesty                                       */
/* ------------------------------------------------------------------ */

test('the engine is chosen by what the deployment actually has', () => {
  assert.equal(resolveVoiceEngine(readVoiceEngineConfig({})), 'browser');
  assert.equal(resolveVoiceEngine(readVoiceEngineConfig({ GEMINI_API_KEY: 'k' })), 'gemini');
  assert.equal(
    resolveVoiceEngine(readVoiceEngineConfig({ AZURE_SPEECH_KEY: 'k', AZURE_SPEECH_REGION: 'westeurope' })),
    'azure'
  );
  // A key without a region cannot reach Azure, so it must not claim to.
  assert.equal(resolveVoiceEngine(readVoiceEngineConfig({ AZURE_SPEECH_KEY: 'k' })), 'browser');
});

test('per-voice overrides are read from the environment', () => {
  const config = readVoiceEngineConfig({
    AZURE_SPEECH_KEY: 'k',
    AZURE_SPEECH_REGION: 'westeurope',
    INSCO_VOICE_AR_EG_FEMALE: 'ar-EG-CustomNeural',
  });
  assert.equal(config.voiceOverrides['ar-eg-female'], 'ar-EG-CustomNeural');
});

test('SSML escapes user text instead of letting it become markup', () => {
  assert.equal(escapeSsml('a & b < c > d'), 'a &amp; b &lt; c &gt; d');
  const voice = findVoice('ar-eg-female');
  assert.ok(voice);
  const ssml = buildAzureSsml('شد & <حذر>', voice!, 'ar-EG-SalmaNeural', 1.2);
  assert.match(ssml, /<prosody rate="120%">/);
  assert.match(ssml, /ar-EG-SalmaNeural/);
  assert.match(ssml, /&amp;/);
  assert.doesNotMatch(ssml, /<حذر>/);
});

test('the status never claims a neural voice it does not have', () => {
  const browser = buildVoiceStatus({ engine: 'browser' });
  assert.equal(browser.configured, false);
  assert.deepEqual(browser.neuralVoices, []);

  const azure = buildVoiceStatus({ engine: 'azure' });
  assert.equal(azure.configured, true);
  assert.ok(azure.neuralVoices.length > 0);
  assert.match(azure.message.ar, /عصبي/);

  const none = buildVoiceStatus({ engine: 'none' });
  assert.equal(none.configured, false);
  assert.match(none.message.en, /browser voices only/);
});

test('synthesis without a neural engine refuses instead of returning silence', async () => {
  await assert.rejects(
    () => synthesise(readVoiceEngineConfig({}), 'ar-eg-female', 'مرحبا', 1),
    (error: unknown) => error instanceof VoiceError && error.code === 'not_configured'
  );
});

/* ------------------------------------------------------------------ */
/* the routes                                                         */
/* ------------------------------------------------------------------ */

test('the voice routes answer honestly with no key and never invent audio', async () => {
  const saved = { ...process.env };
  delete process.env.AZURE_SPEECH_KEY;
  delete process.env.AZURE_SPEECH_REGION;
  delete process.env.GEMINI_API_KEY;
  delete process.env.API_KEY;
  process.env.AI_PROVIDER = 'local';

  const { createAiGateway } = await import('../server/ai/gateway');
  const app = express();
  app.use(express.json({ limit: '64kb' }));
  app.use(createAiGateway(ROOT));
  let server: Server | undefined;
  try {
    server = app.listen(0);
    await new Promise<void>(resolve => server!.once('listening', () => resolve()));
    const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    /**
     * One request per socket, no keep-alive. A pooled undici connection would keep
     * the server from closing, and a test that hangs the runner is worse than one
     * that fails: on CI the whole suite would sit in "Unit tests" until it is
     * cancelled.
     */
    const call = (url: string, init?: RequestInit) =>
      fetch(url, { ...init, headers: { ...(init?.headers ?? {}), Connection: 'close' } });

    const status = await call(`${base}/api/ai/voice/status`);
    assert.equal(status.status, 200);
    const statusBody = (await status.json()) as {
      configured: boolean;
      engine: string;
      voices: string[];
      neuralVoices: string[];
    };
    assert.equal(statusBody.configured, false);
    assert.equal(statusBody.engine, 'browser');
    assert.deepEqual(statusBody.voices, VOICE_IDS);
    assert.deepEqual(statusBody.neuralVoices, []);

    const speakResponse = await call(`${base}/api/ai/voice/speak`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'اختبار الصوت', voiceId: 'ar-eg-female', rate: 1 }),
    });
    assert.equal(speakResponse.status, 503);
    const speakBody = (await speakResponse.json()) as { error: { code: string }; audio?: string };
    assert.equal(speakBody.error.code, 'not_configured');
    assert.equal(speakBody.audio, undefined, 'no clip may be returned when nothing was synthesised');

    // The tutor status publishes the same truth, so the UI never has to ask twice.
    const tutorStatus = await call(`${base}/api/ai/status`);
    const tutorBody = (await tutorStatus.json()) as { voice?: { engine: string; configured: boolean } };
    assert.equal(tutorBody.voice?.engine, 'browser');
    assert.equal(tutorBody.voice?.configured, false);

    const badVoice = await call(`${base}/api/ai/voice/speak`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: 'hello', voiceId: 'no-such-voice' }),
    });
    // Not configured comes first: the route says why before it validates the voice.
    assert.equal(badVoice.status, 503);
  } finally {
    if (server) {
      // Close the sockets first: `close()` alone waits for idle keep-alive clients
      // that undici may still hold, which is exactly how a suite hangs on CI.
      server.closeAllConnections?.();
      await new Promise<void>(resolve => server!.close(() => resolve()));
    }
    for (const key of Object.keys(process.env)) if (!(key in saved)) delete process.env[key];
    Object.assign(process.env, saved);
  }
});
