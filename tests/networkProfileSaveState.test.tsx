import React from 'react';
import { afterEach, beforeEach, mock, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.test', pretendToBeVisual: true });
Object.assign(globalThis, { window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, HTMLElement: dom.window.HTMLElement, CustomEvent: dom.window.CustomEvent, Event: dom.window.Event, IS_REACT_ACT_ENVIRONMENT: true });
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const user = { uid: 'member', emailVerified: true };
let onData: ((data: any) => void) | undefined;
let onError: ((error: Error) => void) | undefined;
let writes: any[] = [];
let resolveWrite: (() => void) | undefined;
let deferred = false;
mock.module('../src/account/SiteAccountContext.tsx', { namedExports: { useOptionalSiteAccount: () => ({ user, ready: true, available: true, verified: true }) } });
mock.module('../src/client/firestoreClientService.ts', { namedExports: {
  subscribeMyCommunityWorkspace: (_uid: string, data: typeof onData, error: typeof onError) => { onData = data; onError = error; return () => {}; },
  upsertCommunityWorkspace: async (...args: any[]) => {
    writes.push(args);
    if (deferred) await new Promise<void>(resolve => { resolveWrite = resolve; });
  },
} });
const { NetworkProfileSection } = await import('../src/components/network/NetworkProfileSection');
const { render, cleanup, fireEvent, waitFor, act } = await import('@testing-library/react');
const profile = { uid: user.uid, displayName: 'أحمد محمود', organizationName: 'إنسكو', sector: 'الفحص غير الإتلافي', companiesManaged: 0, isPublished: true };
beforeEach(() => { onData = undefined; onError = undefined; writes = []; deferred = false; resolveWrite = undefined; });
afterEach(() => cleanup());
const mount = () => render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} />);

test('profile cannot be edited or saved before it is loaded; read errors offer retry', async () => {
  const ui = mount();
  await waitFor(() => assert.ok(onError));
  const name = ui.getByLabelText('الاسم الكامل') as HTMLInputElement;
  assert.ok(name.closest('fieldset')?.disabled);
  act(() => onError!(new Error('offline')));
  assert.match(ui.getByRole('alert').textContent || '', /تعذّر تحميل/);
  assert.ok(name.closest('fieldset')?.disabled);
  fireEvent.click(ui.getByText('إعادة المحاولة'));
  await waitFor(() => assert.ok(onData));
  act(() => onData!(profile));
  assert.equal(name.closest('fieldset')?.disabled, false);
  assert.equal(name.value, profile.displayName);
  assert.equal(writes.length, 0);
});

test('a snapshot and edits made while saving do not erase the newer draft', async () => {
  deferred = true;
  const ui = mount();
  await waitFor(() => assert.ok(onData));
  act(() => onData!(profile));
  const name = ui.getByLabelText('الاسم الكامل') as HTMLInputElement;
  fireEvent.change(name, { target: { value: 'أحمد الأول' } });
  fireEvent.click(ui.getByRole('button', { name: 'حفظ التعديلات' }));
  await waitFor(() => assert.equal(writes.length, 1));
  fireEvent.change(name, { target: { value: 'أحمد الأحدث' } });
  act(() => onData!({ ...profile, displayName: 'أحمد الأول' }));
  await act(async () => { resolveWrite!(); });
  act(() => onData!({ ...profile, displayName: 'أحمد الأول' }));
  assert.equal(name.value, 'أحمد الأحدث');
  assert.equal(ui.queryByText('تم الحفظ في حسابك.'), null);
  assert.match(ui.getByRole('status').textContent || '', /تعديلات أحدث لم تُحفظ/);
  assert.equal((ui.getByRole('button', { name: 'حفظ التعديلات' }) as HTMLButtonElement).disabled, false);
});
