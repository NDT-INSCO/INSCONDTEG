/**
 * «استوديو إنسكو الصوتي» — read-aloud on the free Web Speech API.
 *
 * The contract these tests pin, in order of how badly it can break the product:
 *
 *   1. A browser without Web Speech API must say so in words. A dead or disabled
 *      button with no explanation is the failure mode this project keeps fixing.
 *   2. Long pages must be split before they reach the engine (Android truncates a
 *      single long utterance) and the text must be read one language at a time.
 *   3. Playback must be stoppable, and must stop when the page changes — otherwise
 *      the reader keeps narrating a page the member has already left.
 *   4. Preferences are a small localStorage entry, clamped, and must never throw
 *      in private mode.
 */
import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/',
  pretendToBeVisual: true,
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
});

const { render, fireEvent, cleanup, act } = await import('@testing-library/react');
const {
  VOICE_STUDIO_STORAGE_KEY,
  chunkForSpeech,
  describeVoiceSupport,
  isSpeechSupported,
  pickVoice,
  readVoicePrefs,
  speakableText,
  writeVoicePrefs,
} = await import('../src/utils/voiceStudio');
const { VoiceStudioBar } = await import('../src/components/voice/VoiceStudioBar');

interface SpokenCheck {
  text: string;
  lang?: string;
  rate?: number;
}

/** Install a fake browser speech engine and return what it was asked to say. */
function installFakeSpeech(voices: Array<{ name: string; lang: string; voiceURI: string; localService?: boolean }>) {
  const spoken: SpokenCheck[] = [];
  const utterances: Array<{ text: string; onend: (() => void) | null; onerror: ((event: { error: string }) => void) | null }> = [];
  let cancelled = 0;
  let paused = 0;
  let resumed = 0;

  class FakeUtterance {
    text: string;
    lang = '';
    rate = 1;
    pitch = 1;
    voice: unknown = null;
    onend: (() => void) | null = null;
    onerror: ((event: { error: string }) => void) | null = null;
    constructor(text: string) {
      this.text = text;
    }
  }

  const synth = {
    getVoices: () => voices,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    speak: (utterance: FakeUtterance) => {
      spoken.push({ text: utterance.text, lang: utterance.lang, rate: utterance.rate });
      utterances.push(utterance as unknown as { text: string; onend: (() => void) | null });
    },
    cancel: () => {
      cancelled += 1;
    },
    pause: () => {
      paused += 1;
    },
    resume: () => {
      resumed += 1;
    },
  };

  (window as unknown as { speechSynthesis: unknown }).speechSynthesis = synth;
  (window as unknown as { SpeechSynthesisUtterance: unknown }).SpeechSynthesisUtterance = FakeUtterance;

  return {
    spoken,
    counters: () => ({ cancelled, paused, resumed }),
    /** Finish the utterance the engine is holding, the way a real engine would. */
    finishCurrent: () => {
      const current = utterances[utterances.length - 1];
      current?.onend?.();
    },
  };
}

function removeFakeSpeech() {
  delete (window as unknown as { speechSynthesis?: unknown }).speechSynthesis;
  delete (window as unknown as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance;
}

afterEach(() => {
  cleanup();
  removeFakeSpeech();
  dom.window.localStorage.clear();
});

/* ------------------------------------------------------------------ */
/* pure helpers                                                       */
/* ------------------------------------------------------------------ */
test('a long page is split into speakable chunks instead of one giant utterance', () => {
  const page = 'أولًا: الإضاءة السطحية. '.repeat(3) + 'ثانيًا: زاوية الرؤية. '.repeat(3);
  const chunks = chunkForSpeech(page, 80);
  assert.ok(chunks.length > 1, 'a long page must be split');
  assert.ok(chunks.every(chunk => chunk.length <= 80), 'no chunk may exceed the limit');
  assert.ok(chunks.every(chunk => chunk.trim().length > 0), 'no empty chunk is queued');
});

test('formula and markdown noise is not read aloud', () => {
  const chunks = chunkForSpeech('**Near field** is $N = D^2/4\\lambda$ and \u005cfrac{D}{2}. Then continue.');
  const joined = chunks.join(' ');
  assert.ok(!joined.includes('$'), 'the inline formula must be dropped');
  assert.ok(!joined.includes('\\lambda'), 'the LaTeX command must be dropped');
  assert.ok(!joined.includes('**'), 'markdown emphasis must be dropped');
  assert.match(joined, /Near field/);
  assert.match(joined, /Then continue/);
});

test('a single endless sentence is cut on word boundaries, never mid-word', () => {
  const words = Array.from({ length: 60 }, (_, index) => `word${index}`).join(' ');
  const chunks = chunkForSpeech(words, 100);
  assert.ok(chunks.length > 1);
  for (const chunk of chunks) {
    assert.ok(!/^\s|\s$/.test(chunk), 'chunks are trimmed');
    assert.match(chunk, /^word\d+/);
  }
  assert.equal(chunks.join(' ').split(' ').length, 60, 'no word is lost or duplicated');
});

test('speakableText joins only the parts that exist', () => {
  assert.equal(speakableText('العنوان', undefined, '', 'المحتوى'), 'العنوان. المحتوى');
  assert.equal(speakableText(null, undefined), '');
});

test('preferences are clamped, persisted and survive a corrupt entry', () => {
  dom.window.localStorage.setItem(VOICE_STUDIO_STORAGE_KEY, '{not json');
  assert.deepEqual(readVoicePrefs(), { voiceURI: null, rate: 1, pitch: 1 });

  const saved = writeVoicePrefs({ rate: 9, pitch: -4, voiceURI: 'voice-ar' });
  assert.deepEqual(saved, { voiceURI: 'voice-ar', rate: 2, pitch: 0.5 });
  assert.deepEqual(readVoicePrefs(), saved, 'the clamped values are what is stored');
});

test('voice selection prefers the remembered voice, then a local voice for the language', () => {
  const voices = [
    { name: 'English', lang: 'en-US', voiceURI: 'en-us' },
    { name: 'Arabic remote', lang: 'ar-EG', voiceURI: 'ar-remote', localService: false },
    { name: 'Arabic local', lang: 'ar-SA', voiceURI: 'ar-local', localService: true },
  ];
  assert.equal(pickVoice(voices, 'ar', 'en-us')?.voiceURI, 'en-us', 'a remembered voice wins');
  assert.equal(pickVoice(voices, 'ar', null)?.voiceURI, 'ar-local', 'a local Arabic voice wins over a remote one');
  assert.equal(pickVoice(voices, 'ar', 'uninstalled')?.voiceURI, 'ar-local', 'an uninstalled choice falls back');
  assert.equal(pickVoice([voices[0]], 'ar', null), null, 'no Arabic voice is not silently English');
});

test('missing voices for the language are reported, not hidden', () => {
  const englishOnly = [{ name: 'English', lang: 'en-US', voiceURI: 'en-us' }];
  assert.match(describeVoiceSupport(englishOnly, 'ar').ar, /لا يوجد صوت عربي/);
  assert.match(describeVoiceSupport(englishOnly, 'ar').en, /No Arabic voice/);
  assert.match(describeVoiceSupport(englishOnly, 'en').en, /1 English voice/);
  assert.match(describeVoiceSupport([], 'ar').en, /has not reported any voice/);
});

/* ------------------------------------------------------------------ */
/* component                                                          */
/* ------------------------------------------------------------------ */
test('a browser without Web Speech API explains itself instead of showing a dead button', () => {
  assert.equal(isSpeechSupported(), false, 'jsdom has no speech engine');
  const ui = render(<VoiceStudioBar language="ar" getText={() => 'نص'} />);
  const notice = ui.getByTestId('voice-studio-unsupported');
  assert.match(notice.textContent || '', /Web Speech API/);
  assert.match(notice.textContent || '', /Chrome|Edge|Safari/);
  assert.equal(ui.queryAllByRole('button').length, 0, 'no button that cannot work');
  assert.equal(ui.queryByTestId('voice-studio'), null);
});

test('read aloud speaks the current text, one chunk at a time, in the UI language', () => {
  const engine = installFakeSpeech([{ name: 'Arabic local', lang: 'ar-SA', voiceURI: 'ar-local', localService: true }]);
  const ui = render(<VoiceStudioBar language="ar" getText={() => 'الإضاءة السطحية مهمة. زاوية الرؤية تحدد الوضوح.'} />);

  assert.ok(ui.queryByTestId('voice-studio'), 'the bar renders when speech is available');
  fireEvent.click(ui.getByRole('button', { name: /اقرأ هذه الصفحة/ }));

  assert.equal(engine.spoken.length, 1, 'one chunk is queued at a time');
  assert.match(engine.spoken[0].text, /الإضاءة السطحية/);
  assert.equal(engine.spoken[0].lang, 'ar-SA');
  assert.match(ui.getByRole('status').textContent || '', /جارٍ القراءة/);
});

test('a page longer than one utterance is read to the end, chunk after chunk', () => {
  const engine = installFakeSpeech([{ name: 'Arabic local', lang: 'ar-SA', voiceURI: 'ar-local', localService: true }]);
  const longPage = Array.from({ length: 14 }, (_, index) => `الجملة رقم ${index} تشرح خطوة من خطوات الفحص.`).join(' ');
  const ui = render(<VoiceStudioBar language="ar" getText={() => longPage} />);

  fireEvent.click(ui.getByRole('button', { name: /اقرأ هذه الصفحة/ }));
  assert.equal(engine.spoken.length, 1, 'the engine is fed one chunk at a time');

  act(() => engine.finishCurrent());
  assert.equal(engine.spoken.length, 2, 'finishing a chunk queues the next one');

  // Read to the end: the bar must return to idle by itself.
  for (let guard = 0; guard < 20 && ui.queryByRole('button', { name: /إنهاء القراءة/ }); guard += 1) {
    act(() => engine.finishCurrent());
  }
  assert.ok(ui.queryByRole('button', { name: /اقرأ هذه الصفحة/ }), 'the bar is idle after the last chunk');
  assert.ok(engine.spoken.length > 2, 'the whole page was spoken, not just the first chunk');
});

test('stop cancels the engine and returns to the idle state', () => {
  const engine = installFakeSpeech([{ name: 'Arabic local', lang: 'ar-SA', voiceURI: 'ar-local', localService: true }]);
  const ui = render(<VoiceStudioBar language="ar" getText={() => 'نص طويل للقراءة.'} />);

  fireEvent.click(ui.getByRole('button', { name: /اقرأ هذه الصفحة/ }));
  fireEvent.click(ui.getByRole('button', { name: /إنهاء القراءة/ }));

  assert.ok(engine.counters().cancelled >= 1, 'the engine is cancelled');
  assert.ok(ui.getByRole('button', { name: /اقرأ هذه الصفحة/ }), 'the read button is back');
});

test('changing the page stops playback instead of reading the previous page', () => {
  const engine = installFakeSpeech([{ name: 'English', lang: 'en-GB', voiceURI: 'en-gb' }]);
  const ui = render(<VoiceStudioBar language="en" resetKey="page-1" getText={() => 'Page one text.'} />);

  fireEvent.click(ui.getByRole('button', { name: /Read this page aloud/ }));
  const before = engine.counters().cancelled;

  act(() => {
    ui.rerender(<VoiceStudioBar language="en" resetKey="page-2" getText={() => 'Page two text.'} />);
  });

  assert.ok(engine.counters().cancelled > before, 'the previous page is silenced');
  assert.ok(ui.getByRole('button', { name: /Read this page aloud/ }), 'the bar is idle again');
});

test('the reading speed is remembered between visits', () => {
  installFakeSpeech([{ name: 'English', lang: 'en-US', voiceURI: 'en-us' }]);
  const ui = render(<VoiceStudioBar language="en" getText={() => 'Speed test.'} />);
  const speed = ui.getByLabelText('Reading speed') as HTMLSelectElement;

  fireEvent.change(speed, { target: { value: '1.25' } });
  assert.equal(readVoicePrefs().rate, 1.25, 'the choice is stored');
  assert.equal((ui.getByLabelText('Reading speed') as HTMLSelectElement).value, '1.25');
});

test('an empty page says there is nothing to read instead of failing silently', () => {
  installFakeSpeech([{ name: 'English', lang: 'en-US', voiceURI: 'en-us' }]);
  const ui = render(<VoiceStudioBar language="en" getText={() => '   '} />);

  fireEvent.click(ui.getByRole('button', { name: /Read this page aloud/ }));
  assert.match(ui.getByRole('status').textContent || '', /no text on this page/i);
});
