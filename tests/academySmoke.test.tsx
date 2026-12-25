import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/-Project-/#academy', pretendToBeVisual: true });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16).unref(),
  cancelAnimationFrame: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});

const { EducationalAcademy } = await import('../src/components/EducationalAcademy');
const { render, cleanup, fireEvent } = await import('@testing-library/react');
const { EngineeringMissionControl } = await import('../src/components/academy/EngineeringMissionControl');

test('the academy opens the NDE-Ed courses tab without crashing', () => {
  const ui = render(<EducationalAcademy language="ar" initialSubTab="courses" />);
  assert.ok(ui.container.textContent && ui.container.textContent.length > 100);
  cleanup();
});

test('the academy opens the EDB library tab without crashing', () => {
  const ui = render(<EducationalAcademy language="en" initialSubTab="edb" />);
  assert.ok(ui.container.textContent && ui.container.textContent.length > 100);
  cleanup();
});

test('the academy opens the learning paths tab without crashing', () => {
  const ui = render(<EducationalAcademy language="ar" initialSubTab="paths" />);
  assert.match(ui.container.textContent || '', /مسارات التعلم|مسار/);
  cleanup();
});

test('the academy opens the practical assessment tab without crashing', () => {
  const ui = render(<EducationalAcademy language="en" initialSubTab="practical" />);
  assert.match(ui.container.textContent || '', /Training practical assessment/i);
  cleanup();
});

test('the academy opens the self-study statement tab without crashing', () => {
  const ui = render(<EducationalAcademy language="en" initialSubTab="certificates" />);
  assert.match(ui.container.textContent || '', /Self-study learning statement/i);
  cleanup();
});


test('the learner progress dashboards appear in Progress, not again in Learn', () => {
  const learn = render(<EducationalAcademy language="en" section="learn" initialSubTab="textbooks" />);
  assert.equal(learn.queryByText('Curriculum Progress & XP Tracker'), null);
  assert.equal(learn.queryByTestId('academy-user-progress-dashboard'), null);
  cleanup();

  const progress = render(<EducationalAcademy language="en" section="progress" initialSubTab="completion_map" />);
  assert.ok(progress.getByText('Curriculum Progress & XP Tracker'));
  assert.ok(progress.getByTestId('academy-user-progress-dashboard'));
  cleanup();
});

test('engineering mission control guides a learner through evidence-based UT decisions', () => {
  const ui = render(<EngineeringMissionControl language="ar" onOpenHash={() => undefined} />);
  assert.match(ui.container.textContent || '', /غرفة المهمة الهندسية/);
  fireEvent.click(ui.getByRole('button', { name: /إيقاف قرار القبول/ }));
  assert.match(ui.container.textContent || '', /قرار سليم/);
  fireEvent.click(ui.getByRole('button', { name: /المرحلة التالية/ }));
  fireEvent.click(ui.getByRole('button', { name: /مراجعة المعايرة والتحقق المرجعي/ }));
  fireEvent.click(ui.getByRole('button', { name: /المرحلة التالية/ }));
  fireEvent.click(ui.getByRole('button', { name: /موقع اللحام وبيانات المؤشر/ }));
  fireEvent.click(ui.getByRole('button', { name: /إنهاء المهمة/ }));
  assert.match(ui.container.textContent || '', /اكتملت المهمة/);
  assert.match(ui.container.textContent || '', /3\/3/);
  cleanup();
});


test('engineering mission control explains unsafe shortcuts and supports replay in English', () => {
  const ui = render(<EngineeringMissionControl language="en" onOpenHash={() => undefined} />);
  fireEvent.click(ui.getByRole('button', { name: /Accept the weld because it may be geometric/i }));
  assert.match(ui.container.textContent || '', /Never assume an indication is geometric/i);
  fireEvent.click(ui.getByRole('button', { name: /Next stage/i }));
  fireEvent.click(ui.getByRole('button', { name: /Rely only on the indication shape/i }));
  assert.match(ui.container.textContent || '', /Display shape alone is insufficient/i);
  fireEvent.click(ui.getByRole('button', { name: /Next stage/i }));
  fireEvent.click(ui.getByRole('button', { name: /A final accept\/reject decision/i }));
  fireEvent.click(ui.getByRole('button', { name: /Complete mission/i }));
  assert.match(ui.container.textContent || '', /Mission completed/i);
  fireEvent.click(ui.getByRole('button', { name: /Replay mission/i }));
  assert.match(ui.container.textContent || '', /Stage 1/i);
  cleanup();
});
