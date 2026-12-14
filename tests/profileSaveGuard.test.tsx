/**
 * «حفظ التعديلات» must never be a button that does nothing.
 *
 * A card loaded from the database can be invalid on arrival — an old sector value, a
 * link the rules no longer accept, an inline photo over budget. The button used to be
 * *disabled* in that state, and the only explanation appeared after the member had
 * already typed something, so the page looked broken instead of insistent. These
 * tests pin the replacement:
 *
 *   1. the button is clickable whenever the form is not mid-save;
 *   2. the reasons are on screen before any typing (a named list, not a count);
 *   3. clicking save while invalid explains itself, jumps to the field, and writes
 *      nothing at all.
 *
 * The pure half of the mapping (labels, anchors, the sentence) is tested here too,
 * because the wording is the contract: a blocker without a name is a silent failure
 * with extra steps.
 */
import React from 'react';
import { afterEach, beforeEach, mock, test } from 'node:test';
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
  history: dom.window.history,
  IS_REACT_ACT_ENVIRONMENT: true,
});
dom.window.scrollTo = () => {};
const jumps: string[] = [];
dom.window.HTMLElement.prototype.scrollIntoView = function scrollIntoView(this: HTMLElement) {
  if (this.id) jumps.push(this.id);
};

const { saveBlockers, fieldLabel, PROFILE_FIELD_ANCHORS } = await import('../src/network/profileSaveBlockers');
const form = await import('../src/network/networkProfileForm');

// A signed-in, verified member whose account service is up. Nothing here touches a
// real database: the point is what the screen says, and what it does not write.
const writes: unknown[] = [];
/** 'silent' reproduces a listener that never reports anything — a blocked network. */
let listener: 'settle' | 'silent' = 'settle';
mock.module('../src/account/SiteAccountContext.tsx', {
  namedExports: {
    useOptionalSiteAccount: () => ({
      available: true,
      ready: true,
      verified: true,
      user: { uid: 'member-1', email: 'member@example.com', emailVerified: true },
      profile: { displayName: 'أحمد محمود', email: 'member@example.com' },
    }),
  },
});
mock.module('../src/client/firestoreClientService.ts', {
  namedExports: {
    subscribeMyCommunityWorkspace: (_uid: string, next: (value: null) => void) => {
      if (listener === 'settle') next(null);
      return () => {};
    },
    upsertCommunityWorkspace: async (...args: unknown[]) => {
      writes.push(args);
    },
  },
});

const { NetworkProfileSection } = await import('../src/components/network/NetworkProfileSection');
const { render, cleanup, fireEvent, waitFor } = await import('@testing-library/react');

beforeEach(() => {
  listener = 'settle';
  writes.length = 0;
  jumps.length = 0;
  localStorage.clear();
  dom.window.history.replaceState(null, '', '/INSCONDTEG/');
});

afterEach(() => cleanup());

test('a blocker names its field, its reason, and where to find it', () => {
  const errors = [
    { field: 'displayName', ar: 'الاسم قصير جداً.', en: 'The name is too short.' },
    { field: 'sector', ar: 'اختر قطاعاً.', en: 'Choose a sector.' },
    { field: 'bio', ar: 'النبذة أطول من المسموح.', en: 'The bio is too long.' },
    { field: 'photoURL', ar: 'الرابط غير مقبول.', en: 'The link is not accepted.' },
  ];
  const arabic = saveBlockers(errors as never, true, 3);
  assert.equal(arabic.count, 4, 'every field counts, even beyond the listed three');
  assert.equal(arabic.items.length, 3);
  assert.deepEqual(
    arabic.items.map(item => item.label),
    ['الاسم الكامل', 'القطاع', 'النبذة']
  );
  assert.equal(arabic.items[0].anchor, 'np-name', 'the anchor is the control the form gives that field');
  assert.match(arabic.title, /4/);
  assert.match(arabic.hint, /اضغط/);

  const english = saveBlockers(errors as never, false, 2);
  assert.deepEqual(
    english.items.map(item => item.label),
    ['Full name', 'Sector']
  );
  assert.match(english.title, /Nothing was saved/);
  // A field nobody mapped is still nameable; showing the key beats showing nothing.
  assert.equal(fieldLabel('unknownField', true), 'unknownField');
  assert.ok(Object.keys(PROFILE_FIELD_ANCHORS).length >= 12);
});

test('an invalid card explains itself before the member types, and the button still works', async () => {
  const ui = render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} />);

  // The card has to load first: a wall of red over a screen that has no data yet
  // would be a different bug.
  const blockers = await ui.findByTestId('network-save-blockers');
  assert.ok(blockers.textContent && blockers.textContent.includes('لم يُحفظ شيء بعد'), 'the reason is on screen');
  // The old behaviour: a disabled button with no explanation anywhere near it.
  const button = ui.getByText('إنشاء البطاقة').closest('button');
  assert.ok(button, 'the save button exists');
  assert.equal((button as HTMLButtonElement).disabled, false, 'a blocked save is clickable, then explained');
});

test('clicking save while invalid writes nothing and jumps to the first field', async () => {
  const ui = render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} />);

  await ui.findByTestId('network-save-blockers');
  const button = ui.getByText('إنشاء البطاقة').closest('button') as HTMLButtonElement;
  fireEvent.click(button);
  await waitFor(() => assert.ok(jumps.includes('np-name')), 'the member is taken to the first field');

  assert.equal(writes.length, 0, 'an invalid card must never reach the database');
  const blockers = ui.getByTestId('network-save-blockers');
  assert.ok(blockers.textContent?.includes('لم يُحفظ شيء بعد'));
  // And the status line under the button says the same thing, so a member who only
  // looks at the button does not miss it.
  assert.match(document.body.textContent ?? '', /لا يُحفظ أي تغيير حتى تصحّ/);
});

test('a valid card saves exactly once', async () => {
  const draft = {
    ...form.EMPTY_NETWORK_PROFILE,
    displayName: 'أحمد محمود',
    organizationName: 'مستقل',
    sector: form.NETWORK_SECTORS[0],
    headline: 'مفتش PAUT — المستوى II',
    availabilityStatus: 'active_field' as const,
    profileVisibility: 'public' as const,
  };
  assert.deepEqual(form.validateNetworkProfileDraft(draft), [], 'the fixture is valid before it is used');

  const { getByText } = render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} />);
  // The form unlocks once the (empty) card has loaded; filling it is what a member does.
  await waitFor(() => assert.equal((document.querySelector('#np-name') as HTMLInputElement | null)?.disabled ?? true, false));
  const { container } = { container: document.body };
  const setValue = (id: string, value: string) => {
    const input = container.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement | null;
    assert.ok(input, `${id} is on screen`);
    fireEvent.change(input, { target: { value } });
  };
  setValue('np-name', draft.displayName);
  setValue('np-org', draft.organizationName);
  setValue('np-sector', draft.sector);

  fireEvent.click(getByText('إنشاء البطاقة').closest('button') as HTMLButtonElement);
  await waitFor(() => assert.equal(writes.length, 1, 'a valid card reaches the service once'));
});

test('a listener that never answers does not lock the form: the page stops waiting and says why', async () => {
  listener = 'silent';
  const ui = render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} loadTimeoutMs={30} />);

  // The bug this replaces: `loading` stayed true for ever, so every field was
  // disabled and nothing on screen explained it.
  const alert = await ui.findByTestId('network-profile-load-error', {}, { timeout: 3000 });
  assert.match(alert.textContent || '', /١٠ ثوانٍ|لم تصل/);
  assert.match(alert.textContent || '', /سيُحدَّث ما تكتبه فقط/);

  const name = document.querySelector('#np-name') as HTMLInputElement | null;
  assert.ok(name, 'the form is on screen');
  assert.equal(name!.disabled, false, 'the member can type again');
  fireEvent.change(name!, { target: { value: 'أحمد محمود' } });
  assert.equal(name!.value, 'أحمد محمود');
});

test('saving over an unread card updates the document instead of replacing it', async () => {
  listener = 'silent';
  const ui = render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} loadTimeoutMs={30} />);
  await ui.findByTestId('network-profile-load-error', {}, { timeout: 3000 });

  const setValue = (id: string, value: string) => {
    const input = document.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement | null;
    assert.ok(input, `${id} is on screen`);
    fireEvent.change(input, { target: { value } });
  };
  setValue('np-name', 'أحمد محمود');
  setValue('np-org', 'مستقل');
  setValue('np-sector', form.NETWORK_SECTORS[0]);

  fireEvent.click(ui.getByText('إنشاء البطاقة').closest('button') as HTMLButtonElement);
  await waitFor(() => assert.equal(writes.length, 1));

  const [, payload, existing, options] = writes[0] as [unknown, Record<string, unknown>, unknown, { updateOnly?: boolean }];
  assert.equal(existing, null, 'nothing was read, so nothing is treated as known');
  assert.equal(payload.displayName, 'أحمد محمود');
  assert.equal(options?.updateOnly, true, 'an unread card must be updated, never replaced with setDoc');
});

test('a card that does arrive keeps the ordinary create path', async () => {
  const ui = render(<NetworkProfileSection language="ar" onOpenAccount={() => {}} loadTimeoutMs={5000} />);
  await ui.findByTestId('network-save-blockers');
  assert.equal(document.querySelector('#np-name')?.disabled ?? true, false);
  // No error banner, and no "unread" escape: the card loaded normally.
  assert.equal(ui.queryByTestId('network-profile-load-error'), null);
});
