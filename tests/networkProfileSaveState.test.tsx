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
let resolveMedia: ((url: string) => void) | undefined;
let mediaDeferred = false;
let mediaFails = false;
mock.module('../src/client/profileMediaService.ts', { namedExports: {
  isMediaUploadAvailable: () => false,
  describeMediaAvailability: () => ({ configured: false, bucket: '', mode: 'inline' }),
  uploadProfileImage: async () => { if (mediaFails) throw new Error('failed'); return mediaDeferred ? await new Promise<string>(resolve => { resolveMedia = resolve; }) : 'https://example.test/banner.jpg'; },
} });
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
beforeEach(() => { onData = undefined; onError = undefined; writes = []; deferred = false; resolveWrite = undefined; mediaDeferred = false; mediaFails = false; resolveMedia = undefined; });
afterEach(() => cleanup());
const mount = () => render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} />);

test('nothing is editable before the card is loaded; a read error opens the form with an explanation and a retry', async () => {
  const ui = mount();
  await waitFor(() => assert.ok(onError));
  const name = ui.getByLabelText('الاسم الكامل') as HTMLInputElement;
  assert.ok(name.closest('fieldset')?.disabled);
  act(() => onError!(new Error('offline')));
  assert.match(ui.getByRole('alert').textContent || '', /تعذّرت قراءة بطاقتك المحفوظة/);
  // A read failure no longer seals the page: the fields open with an explanation
  // (the saved card could not be read, so what is typed is an update, not a replace).
  assert.equal(name.closest('fieldset')?.disabled, false);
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


test('empty CV fields stay editable after the first character', async () => {
  const ui = mount();
  await waitFor(() => assert.ok(onData));
  act(() => onData!(profile));
  for (const placeholder of ['أبرز الأدوار والمشاريع السابقة…', 'الدرجة العلمية / الدورات المرجعية…', 'مشاريع الفحص والاختبارات…']) {
    const input = ui.getByPlaceholderText(placeholder) as HTMLTextAreaElement;
    fireEvent.change(input, { target: { value: 'أ' } });
    assert.equal(ui.getByPlaceholderText(placeholder), input, 'typing must not replace the textarea');
    fireEvent.change(input, { target: { value: 'أحمد' } });
    assert.equal(input.value, 'أحمد');
  }
});

test('saving waits for a selected banner and then includes it in the profile write', async () => {
  mediaDeferred = true;
  const ui = mount();
  await waitFor(() => assert.ok(onData));
  act(() => onData!(profile));
  const input = ui.container.querySelector('input[type=file]') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [new dom.window.File(['image'], 'banner.jpg', { type: 'image/jpeg' })] } });
  await waitFor(() => assert.ok(resolveMedia));
  assert.equal((ui.getByRole('button', { name: 'حفظ التعديلات' }) as HTMLButtonElement).disabled, true);
  assert.match(ui.container.textContent || '', /انتظر انتهاء تجهيز الصورة/);
  await act(async () => resolveMedia!('https://example.test/banner.jpg'));
  const save = ui.getByRole('button', { name: 'حفظ التعديلات' }) as HTMLButtonElement;
  assert.equal(save.disabled, false);
  fireEvent.click(save);
  await waitFor(() => assert.equal(writes.length, 1));
  assert.equal(writes[0][1].bannerURL, 'https://example.test/banner.jpg');
});


test('an image upload failure restores the save button and explains failure', async () => {
  mediaFails = true;
  const ui = mount();
  await waitFor(() => assert.ok(onData));
  act(() => onData!(profile));
  const input = ui.container.querySelector('input[type=file]') as HTMLInputElement;
  fireEvent.change(input, { target: { files: [new dom.window.File(['image'], 'banner.jpg', { type: 'image/jpeg' })] } });
  await waitFor(() => assert.match(ui.getByTestId('network-identity-status').textContent || '', /تعذّر الرفع/));
  assert.equal((ui.getByRole('button', { name: 'حفظ التعديلات' }) as HTMLButtonElement).disabled, false);
  assert.equal(writes.length, 0);
});
