/**
 * The generated banner must be visible even when the upload is refused.
 *
 * Drawing succeeds in the browser; the upload is a second, separate step that can
 * fail for reasons the member cannot fix (rules not deployed, bucket missing). The
 * old screen replaced the whole thing with a red sentence, so “توليد بانر” looked
 * broken. It now keeps the picture on screen as a device-only preview, offers the
 * download, and says in words that it is not published yet.
 */
import React from 'react';
import test, { mock } from 'node:test';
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
  IS_REACT_ACT_ENVIRONMENT: true,
});
Object.assign(dom.window, {
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
});
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
dom.window.URL.createObjectURL = () => 'blob:local-preview';
dom.window.URL.revokeObjectURL = () => {};

// jsdom cannot draw; the drawing itself is covered by the canvas spec in production.
mock.module('/home/user/INSCONDTEG/src/network/bannerCanvas.ts', {
  namedExports: {
    drawBanner: () => {},
    renderBannerBlob: async () => new Blob([new Uint8Array([1, 2, 3])], { type: 'image/jpeg' }),
  },
});

const { render, cleanup, fireEvent, waitFor } = await import('@testing-library/react');
const form = await import('../src/network/networkProfileForm');
const { NetworkIdentityFields } = await import('../src/components/network/NetworkIdentityFields');

const draft = {
  ...form.EMPTY_NETWORK_PROFILE,
  displayName: 'أحمد محمود',
  organizationName: 'مستقل',
  headline: 'مفتش PAUT II',
};

test('a generated banner stays visible locally when there is no storage to upload to', async () => {
  const ui = render(
    <NetworkIdentityFields
      language="ar"
      draft={draft}
      user={null}
      uploadEnabled={false}
      errors={new Map()}
      onChange={() => {}}
    />
  );

  fireEvent.click(ui.getByTestId('network-generate-banner'));

  await waitFor(() => {
    assert.ok(ui.getByTestId('network-identity-banner'), 'the generated banner must be shown');
  });

  assert.match(
    ui.getByTestId('network-identity-banner').getAttribute('src') ?? '',
    /^blob:/,
    'the preview is the generated image itself, not the old URL'
  );
  assert.ok(ui.getByTestId('network-banner-local-only'), 'the screen must say it is not published');
  assert.ok(ui.getByTestId('network-banner-download'), 'and it must still be downloadable');

  const status = ui.getByTestId('network-identity-status');
  assert.match(status.textContent ?? '', /لم يُنشر|معاينة/);
  assert.equal(status.getAttribute('role'), 'status', 'a device-only preview is a warning, not an error');

  cleanup();
});
