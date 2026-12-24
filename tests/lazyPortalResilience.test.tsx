import assert from 'node:assert/strict';
import test from 'node:test';
import React, { Suspense } from 'react';
import { JSDOM } from 'jsdom';
import { cleanup, fireEvent, render, waitFor } from '@testing-library/react';
import { isDynamicImportError, lazyWithRetry } from '../src/utils/lazyWithRetry';
import { PortalErrorBoundary } from '../src/components/PortalErrorBoundary';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'http://localhost:3000/'
});

Object.defineProperty(globalThis, 'window', { value: dom.window, configurable: true });
Object.defineProperty(globalThis, 'document', { value: dom.window.document, configurable: true });
Object.defineProperty(globalThis, 'HTMLElement', { value: dom.window.HTMLElement, configurable: true });
Object.defineProperty(globalThis, 'Event', { value: dom.window.Event, configurable: true });
Object.defineProperty(globalThis, 'CustomEvent', { value: dom.window.CustomEvent, configurable: true });

test('isDynamicImportError recognizes dynamic import and chunk load errors', () => {
  assert.equal(
    isDynamicImportError(
      new TypeError('Failed to fetch dynamically imported module: https://example.com/AcademyContent.tsx')
    ),
    true
  );
  assert.equal(isDynamicImportError(new Error('Importing a module script failed.')), true);
  assert.equal(isDynamicImportError(new Error('504 Outdated Optimize Dep')), true);
  assert.equal(isDynamicImportError(new Error('Regular application error')), false);
});

test('lazyWithRetry recovers automatically from transient dynamic import failure', async () => {
  let calls = 0;
  const LazyOk = lazyWithRetry(
    async () => {
      calls += 1;
      if (calls === 1) {
        throw new TypeError('Failed to fetch dynamically imported module: /AcademyContent.tsx');
      }
      return {
        default: () => <div data-testid="recovered-portal">Loaded Academy</div>,
      };
    },
    { retries: 2, retryDelayMs: 10 }
  );

  const ui = render(
    <PortalErrorBoundary language="en">
      <Suspense fallback={<div>Loading...</div>}>
        <LazyOk />
      </Suspense>
    </PortalErrorBoundary>
  );

  await waitFor(() => {
    assert.equal(ui.getByTestId('recovered-portal').textContent, 'Loaded Academy');
  });
  assert.equal(calls, 2);
  cleanup();
});

test('PortalErrorBoundary displays bilingual recovery UI on persistent dynamic import error and resets on standard render errors', async () => {
  const origError = console.error;
  console.error = () => {};
  try {
    const LazyFail = lazyWithRetry(
      async () => {
        throw new TypeError('Failed to fetch dynamically imported module: /AcademyContent.tsx');
      },
      { retries: 0, retryDelayMs: 0 }
    );

    const ui = render(
      <PortalErrorBoundary language="ar">
        <Suspense fallback={<div>Loading...</div>}>
          <LazyFail />
        </Suspense>
      </PortalErrorBoundary>
    );

    const alert = await waitFor(() => ui.getByTestId('portal-error-boundary'));
    assert.ok((alert.textContent || '').includes('تعذّر تحميل هذا القسم مؤقتًا'));
    assert.ok(ui.getByRole('button', { name: 'تحديث الصفحة' }));
    assert.equal(ui.queryByRole('button', { name: 'إعادة المحاولة' }), null);
    cleanup();

    let shouldThrow = true;
    const Flaky = () => {
      if (shouldThrow) {
        throw new Error('Render boom');
      }
      return <div data-testid="retry-recovered">Recovered</div>;
    };

    const ui2 = render(
      <PortalErrorBoundary language="en">
        <Flaky />
      </PortalErrorBoundary>
    );

    assert.ok(ui2.getByTestId('portal-error-boundary'));
    shouldThrow = false;
    fireEvent.click(ui2.getByRole('button', { name: 'Retry' }));
    assert.equal(ui2.getByTestId('retry-recovered').textContent, 'Recovered');
    cleanup();
  } finally {
    console.error = origError;
  }
});
