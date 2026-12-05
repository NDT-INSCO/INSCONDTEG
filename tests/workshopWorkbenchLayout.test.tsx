/**
 * Containment guard for the master workbench page (`#workshops`).
 *
 * That page is the one with seventeen lab switches plus the five workshop stages
 * inside the first lab. Every switch used to be a single-line chip (`whitespace-nowrap`
 * inside a `flex flex-wrap` row), and several Arabic labels are wider than a
 * phone screen — the row stretched past the card and the icons landed outside the
 * page. This file pins the layout that replaced it: one bounded grid per
 * discipline family, an icon tile of a fixed size, and labels that wrap.
 *
 * The tests read the rendered DOM, so a class change that brings the overflow
 * back fails here instead of on the user's phone.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
  SVGElement: dom.window.SVGElement,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16).unref(),
  cancelAnimationFrame: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});

Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
Object.assign(dom.window, { ResizeObserver: globalThis.ResizeObserver });
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

const { render, cleanup } = await import('@testing-library/react');
const { NdtVirtualLabWorkbench } = await import(
  '../src/components/academy/virtuallab/NdtVirtualLabWorkbench'
);

const EXPECTED_MODES = [
  'lab-mode-ge-exposure-calc',
  'lab-mode-ar-4d-all-branches',
  'lab-mode-vt-mt-pt-pwht-ar4d',
  'lab-mode-missing-ndt-tests',
  'lab-mode-rt-advanced-suite',
  'lab-mode-ut-advanced-suite',
  'lab-mode-eddy-current-console',
];

function classes(el: Element): string[] {
  return (el.getAttribute('class') ?? '').split(/\s+/).filter(Boolean);
}

function isFixedSizeIcon(svg: Element): boolean {
  const cls = classes(svg);
  const width = cls.some(name => /^w-(\[?\d|full$)/.test(name) && !name.includes('w-full'));
  const height = cls.some(name => /^h-\[?\d/.test(name) && !name.includes('h-auto'));
  return width && height;
}

test('the seventeen lab switches live in bounded per-discipline grids', () => {
  const ui = render(<NdtVirtualLabWorkbench language="ar" />);
  const switcher = ui.getByTestId('workbench-mode-switcher');

  assert.ok(classes(switcher).includes('min-w-0'), 'the switcher must be allowed to shrink');

  const grids = ['ut', 'rt', 'ar', 'aux'].map(key => ui.getByTestId(`lab-modes-${key}`));
  for (const grid of grids) {
    const cls = classes(grid);
    assert.ok(cls.includes('grid'), 'each family must use a grid, not a free-flowing row');
    assert.ok(cls.includes('min-w-0'), 'each grid must be able to shrink inside the card');
    assert.ok(cls.includes('grid-cols-2'), 'each grid must declare a phone column count');
  }

  const buttons = Array.from(switcher.querySelectorAll('button'));
  assert.equal(buttons.length, 17, 'all seventeen labs must still be reachable');
  for (const id of EXPECTED_MODES) {
    assert.ok(ui.getByTestId(id), `${id} must keep its test id`);
  }

  cleanup();
});

test('no lab switch asks for a single line or squeezes its icon', () => {
  const ui = render(<NdtVirtualLabWorkbench language="ar" />);
  const buttons = Array.from(ui.getByTestId('workbench-mode-switcher').querySelectorAll('button'));

  for (const button of buttons) {
    const cls = classes(button);
    const label = button.textContent?.slice(0, 32) ?? '';
    assert.ok(cls.includes('min-w-0'), `${label} must shrink instead of pushing the row`);
    assert.ok(!cls.includes('whitespace-nowrap'), `${label} must let its label wrap`);
    assert.ok(button.getAttribute('aria-pressed') !== null, `${label} must expose its pressed state`);
    assert.ok(button.getAttribute('title'), `${label} needs its full name on hover`);

    const tile = button.querySelector('span');
    assert.ok(tile, `${label} needs its icon tile`);
    const tileClasses = classes(tile!);
    assert.ok(tileClasses.includes('shrink-0'), `${label} icon tile must not be squeezed`);
    assert.ok(
      tileClasses.some(name => /^h-(7|8|9|10)$/.test(name)) &&
        tileClasses.some(name => /^w-(7|8|9|10)$/.test(name)),
      `${label} icon tile needs a fixed square size`
    );
    assert.ok(tile!.getAttribute('aria-hidden') === 'true', `${label} tile is decoration`);

    const icon = button.querySelector('svg');
    assert.ok(icon, `${label} needs its icon`);
    assert.ok(classes(icon!).includes('shrink-0'), `${label} icon must not be squeezed`);
    assert.ok(isFixedSizeIcon(icon!), `${label} icon needs an explicit width and height`);

    const text = Array.from(button.querySelectorAll('span')).at(-1)!;
    const textClasses = classes(text);
    assert.ok(textClasses.includes('line-clamp-2'), `${label} must be clamped to two lines on a phone`);
    assert.ok(textClasses.includes('break-words'), `${label} must break long words instead of overflowing`);
  }

  cleanup();
});

test('the five workshop stages are a bounded grid, not a single-line chip row', () => {
  const ui = render(<NdtVirtualLabWorkbench language="ar" />);
  const stages = ui.getByTestId('weld-workshop-stages');

  assert.ok(classes(stages).includes('grid'), 'the stages must be a grid');
  assert.ok(classes(stages).includes('min-w-0'), 'the stages grid must be able to shrink');
  assert.ok(classes(stages).includes('grid-cols-2'), 'the phone layout gets two stages per row');

  const buttons = Array.from(stages.querySelectorAll('button'));
  assert.equal(buttons.length, 5, 'all five workshop stages must stay on the page');
  for (const button of buttons) {
    const cls = classes(button);
    assert.ok(cls.includes('min-w-0'), 'a stage must shrink with the card');
    assert.ok(!cls.includes('whitespace-nowrap'), 'a stage label must wrap');
    const icon = button.querySelector('svg');
    assert.ok(icon && classes(icon).includes('shrink-0'), 'stage icons must not be squeezed');
    assert.ok(icon && isFixedSizeIcon(icon), 'stage icons need an explicit size');
  }

  cleanup();
});

test('nothing in the workbench asks for a single-line layout', () => {
  const ui = render(<NdtVirtualLabWorkbench language="ar" />);
  const nowrap = Array.from(ui.container.querySelectorAll('.whitespace-nowrap')).map(
    el => `${el.tagName}: ${el.textContent?.slice(0, 50) ?? ''}`
  );
  assert.deepEqual(nowrap, [], `single-line labels that cannot fit a phone:\n${nowrap.join('\n')}`);

  cleanup();
});

test('every icon in the workbench switcher and stage grids is sized and cannot be squeezed', () => {
  const ui = render(<NdtVirtualLabWorkbench language="ar" />);
  const regions = [
    ui.getByTestId('workbench-mode-switcher'),
    ui.getByTestId('weld-workshop-stages'),
  ];

  const icons = regions.flatMap(region => Array.from(region.querySelectorAll('svg.lucide')));
  assert.ok(icons.length >= 22, `expected the switchers to draw their icons, found ${icons.length}`);

  const offenders = icons
    .filter(icon => !classes(icon).includes('shrink-0') || !isFixedSizeIcon(icon))
    .map(icon => `${classes(icon).join(' ')} :: ${icon.parentElement?.textContent?.slice(0, 40) ?? ''}`);

  assert.deepEqual(offenders, [], `icons that can escape their box:\n${offenders.join('\n')}`);

  cleanup();
});
