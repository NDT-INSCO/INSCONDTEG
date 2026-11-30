/**
 * The studio UI in a real DOM: the bar exists in the workbench, it speaks the
 * mode's script through the browser voice when no gateway can answer, and the
 * voice preference follows the reader across the page.
 */
import React from 'react';
import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/#voice_studio',
  pretendToBeVisual: true,
});

/** Spoken lines, in order: the browser voice is stubbed, nothing else is. */
const spoken: string[] = [];

class FakeUtterance {
  text: string;
  lang = '';
  rate = 1;
  voice: unknown = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor(text: string) {
    this.text = text;
  }
}

const fakeSpeech = {
  cancel() {},
  speak(utterance: FakeUtterance) {
    spoken.push(utterance.text);
    queueMicrotask(() => utterance.onend?.());
  },
  getVoices: () => [{ name: 'Microsoft Salma', lang: 'ar-EG', default: true }],
  speaking: false,
  pending: false,
  paused: false,
  onvoiceschanged: null,
  pause() {},
  resume() {},
  addEventListener() {},
  removeEventListener() {},
  dispatchEvent: () => true,
};

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  MouseEvent: dom.window.MouseEvent,
  KeyboardEvent: dom.window.KeyboardEvent,
  SpeechSynthesisUtterance: FakeUtterance,
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16),
  cancelAnimationFrame: (id: number) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});
// `speechSynthesis` must be on the jsdom window for the client to find it.
Object.defineProperty(dom.window, 'speechSynthesis', { value: fakeSpeech, configurable: true });

const { render, cleanup, fireEvent, waitFor } = await import('@testing-library/react');
const { VoiceNarrator } = await import('../src/components/voice/VoiceNarrator');
const { VoiceStudio } = await import('../src/components/voice/VoiceStudio');
const { readVoicePrefs, writeVoicePrefs, VOICE_PREFS_KEY } = await import('../src/ai/useVoiceStudio');
const { narrationFor } = await import('../src/ai/labNarration');

test.afterEach(() => {
  cleanup();
  spoken.length = 0;
  localStorage.clear();
});

test('the lab bar names the current simulator and speaks its first step', async () => {
  const ui = render(<VoiceNarrator language="ar" mode="ut_conventional" />);
  const bar = ui.getByTestId('voice-narrator');
  assert.equal(bar.getAttribute('data-mode'), 'ut_conventional');

  const narration = narrationFor('ut_conventional');
  assert.ok(narration);
  // The current step is on screen before anything is played.
  assert.match(ui.getByTestId('voice-current-step').textContent || '', new RegExp(narration!.steps[0].ar.slice(0, 24)));

  fireEvent.click(ui.getByTestId('voice-play-step'));
  await waitFor(() => assert.equal(spoken.length, 1));
  assert.equal(spoken[0], narration!.steps[0].ar, 'the first step is read verbatim');
});

test('next moves the text quietly, and auto-advance is what makes it speak', async () => {
  const ui = render(<VoiceNarrator language="ar" mode="paut_phased_array" />);
  const narration = narrationFor('paut_phased_array');
  const next = () =>
    Array.from(ui.container.querySelectorAll('button')).find(button =>
      (button.getAttribute('aria-label') || '').includes('الخطوة التالية')
    ) as HTMLButtonElement;

  // Browsing the transcript must not start talking on its own.
  fireEvent.click(next());
  await waitFor(() => {
    assert.match(ui.getByTestId('voice-current-step').textContent || '', /قانون التركيز/);
  });
  assert.equal(spoken.length, 0, 'a step change alone speaks nothing');

  // Speaking marks which engine actually answered.
  fireEvent.click(ui.getByTestId('voice-play-step'));
  await waitFor(() => assert.equal(spoken.length, 1));
  assert.equal(spoken[0], narration!.steps[1].ar);
  await waitFor(() => assert.match(ui.getByTestId('voice-engine').textContent || '', /المتصفح/));
});

test('the transcript lists every step and playing one speaks exactly that one', async () => {
  const ui = render(<VoiceNarrator language="en" mode="rt_gamma_xray_lab" variant="full" />);
  const narration = narrationFor('rt_gamma_xray_lab');
  const steps = ui.container.querySelectorAll('ol li button');
  assert.equal(steps.length, narration!.steps.length);

  fireEvent.click(steps[2] as HTMLElement);
  await waitFor(() => assert.equal(spoken.length, 1));
  assert.equal(spoken[0], narration!.steps[2].en);
});

test('the voice choice persists and is shared across the page', async () => {
  writeVoicePrefs({ voiceId: 'en-gb-male', rate: 1.2 });
  assert.equal(readVoicePrefs().voiceId, 'en-gb-male');
  assert.equal(JSON.parse(localStorage.getItem(VOICE_PREFS_KEY) || '{}').rate, 1.2);

  // A second bar on the same page reads the same preference.
  const ui = render(<VoiceNarrator language="en" mode="dac_builder" />);
  const select = ui.container.querySelector('select') as HTMLSelectElement;
  assert.equal(select.value, 'en-gb-male');
});

test('the studio renders the catalogue, states the engine, and previews a sample', async () => {
  const ui = render(<VoiceStudio language="ar" />);
  await waitFor(() => assert.ok(ui.getByTestId('voice-engine-badge')));
  // No gateway in this DOM: the studio must say so rather than promise a neural voice.
  assert.match(ui.getByTestId('voice-engine-badge').textContent || '', /بدون بوابة صوت|المتصفح/);

  assert.ok(ui.getByTestId('voice-card-ar-eg-female'));
  assert.ok(ui.getByTestId('voice-card-ar-eg-male'));
  assert.ok(ui.getByTestId('voice-card-en-gb-male'));

  const preview = ui.getByTestId('voice-card-ar-eg-female').querySelector('button') as HTMLButtonElement;
  fireEvent.click(preview);
  await waitFor(() => assert.equal(spoken.length, 1));
  // The card speaks that voice's own sample line, not the previously selected one.
  assert.match(spoken[0], /راقب منحنى DAC/);
});

test('the studio opens the simulator scripts and can play a whole lab', async () => {
  const ui = render(<VoiceStudio language="ar" />);
  const labsTab = Array.from(ui.container.querySelectorAll('nav button')).find(button =>
    (button.textContent || '').includes('المحاكيات')
  ) as HTMLButtonElement;
  fireEvent.click(labsTab);

  const playAll = Array.from(ui.container.querySelectorAll('button')).find(button =>
    (button.textContent || '').includes('اسمع الكل')
  ) as HTMLButtonElement;
  assert.ok(playAll, 'each lab offers a full-script play button');
  fireEvent.click(playAll);

  await waitFor(() => assert.equal(spoken.length, 1));
  const full = spoken[0];
  // The whole script, not one step: every step's opening is inside it.
  for (const step of narrationFor('weld_ray_tracing')!.steps) {
    assert.ok(full.includes(step.ar.slice(0, 20)), 'the full narration concatenates the steps');
  }
});
