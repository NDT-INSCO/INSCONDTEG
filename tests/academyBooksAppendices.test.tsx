/**
 * The encyclopedia used to be its own academy section (`#encyclopedia`). It is
 * gone as a section: its lessons, formula lab, defect atlas and reference tables
 * are now filed as original INSCO appendices **inside the books**, on the
 * textbooks page, and the old links must still land somewhere sensible.
 *
 * These tests pin both halves of that move: the section disappears from the
 * academy (tab list, journey map, default tab) while `#encyclopedia` keeps
 * resolving to the textbooks page, and the appendices stay reachable in the DOM.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

class MemoryStorage {
  private store = new Map<string, string>();
  getItem(key: string) {
    return this.store.has(key) ? this.store.get(key)! : null;
  }
  setItem(key: string, value: string) {
    this.store.set(key, String(value));
  }
  removeItem(key: string) {
    this.store.delete(key);
  }
  clear() {
    this.store.clear();
  }
  key(index: number) {
    return [...this.store.keys()][index] ?? null;
  }
  get length() {
    return this.store.size;
  }
}

const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: new MemoryStorage(),
  HTMLElement: dom.window.HTMLElement,
  SVGElement: dom.window.SVGElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  HTMLCanvasElement: dom.window.HTMLCanvasElement,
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

const { ACADEMY_TABS, isAcademyTab, readAcademyTab } = await import('../src/academyTabs');
const routes = await import('../src/utils/portalRoutes');
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');
const { render, cleanup, fireEvent } = await import('@testing-library/react');
const { NdeEncyclopediaView } = await import('../src/components/academy/NdeEncyclopediaView');
const { appendicesForTextbook } = await import('../src/utils/textbookAppendices');

test('the encyclopedia is no longer an academy tab', () => {
  assert.equal(isAcademyTab('encyclopedia'), false, '#encyclopedia must not be a live tab any more');
  assert.equal(isAcademyTab('textbooks'), true, 'the textbooks tab must exist');
  assert.equal(
    (ACADEMY_TABS as readonly string[]).includes('encyclopedia'),
    false,
    'the tab list must not carry the retired id'
  );
});

test('an old #encyclopedia link still opens the textbooks page', () => {
  assert.equal(readAcademyTab('#encyclopedia'), 'textbooks');

  const bare = routes.parseRoute('#encyclopedia');
  assert.equal(bare.portal, 'academy', 'a legacy link must not fall through to the company home');
  assert.equal(bare.page, 'section');
  assert.equal((bare as { section?: string }).section, 'learn');
  assert.equal((bare as { tab?: string }).tab, 'textbooks');

  const nested = routes.parseRoute('#academy/learn/encyclopedia');
  assert.equal(nested.portal, 'academy');
  assert.equal((nested as { tab?: string }).tab, 'textbooks');
});

test('the books are the first thing the learn station opens', () => {
  assert.deepEqual(routes.ACADEMY_SECTION_TABS.learn, [
    'textbooks',
    'knowledge',
    'edb',
    'flashcards',
    'standards',
  ]);
  assert.equal(routes.ACADEMY_SECTION_DEFAULT_TAB.learn, 'textbooks');
});

test('the books page files the encyclopedia material as appendices of the open book', () => {
  const ui = render(<NdeEncyclopediaView language="ar" />);
  const shelf = ui.getByTestId('textbook-appendices');

  const firstBook = NDT_TEXTBOOKS[0];
  assert.match(
    shelf.textContent ?? '',
    new RegExp(firstBook.titleAr.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    'the appendix shelf must name the book that is open'
  );

  for (const id of [
    'appendix-lessons-tab',
    'appendix-formulas-tab',
    'appendix-defect-atlas-tab',
    'appendix-tables-tab',
  ]) {
    assert.ok(ui.getByTestId(id), `${id} must stay reachable inside the books`);
  }

  // The old section heading must be gone: this page is the books library now.
  assert.equal(
    ui.queryByText(/الموسوعة والمنهاج الأكاديمي التخصصي/),
    null,
    'the encyclopedia heading must not be rendered as a page title'
  );
  assert.ok(ui.getByText(/الكتب الدراسية التفاعلية ومكتبة إنسكو الهندسية/));

  cleanup();
});

test('the appendix tabs still open their content — nothing was deleted', () => {
  const ui = render(<NdeEncyclopediaView language="en" />);

  fireEvent.click(ui.getByTestId('appendix-formulas-tab'));
  assert.ok(ui.getByTestId('encyclopedia-calculator-workspace'), 'the formula lab must still work');

  const lessonsTab = ui.getByTestId('appendix-lessons-tab');
  fireEvent.click(lessonsTab);
  assert.equal(lessonsTab.getAttribute('aria-pressed'), 'true');
  assert.ok(
    ui.queryAllByText(/Academic Syllabus Index/i).length > 0,
    'the academic lessons index must still render'
  );

  cleanup();
});

test('every book opens its own appendix, not the same generic pile', () => {
  for (const book of NDT_TEXTBOOKS) {
    const lessons = appendicesForTextbook(book);
    assert.ok(lessons.length > 0, `${book.id} must have at least one appendix lesson`);
    assert.equal(
      new Set(lessons.map(l => l.id)).size,
      lessons.length,
      `${book.id} must not repeat a lesson`
    );
  }

  const ids = new Set(
    NDT_TEXTBOOKS.map(book => appendicesForTextbook(book).map(l => l.id).join(','))
  );
  assert.ok(ids.size >= 8, `the appendices must be discipline-specific, got ${ids.size} distinct sets`);

  const ut = appendicesForTextbook({ discipline: 'UT' }).map(l => l.id);
  assert.ok(ut.includes('method-ut-comprehensive'), 'the UT volume must carry the UT lesson');
  assert.ok(ut.includes('sci-wave-mechanics-acoustics'), 'the UT volume must carry its physics');
  assert.equal(ut.includes('method-rt-comprehensive'), false, 'the UT volume must not carry the RT lesson');

  const rt = appendicesForTextbook({ discipline: 'RT' }).map(l => l.id);
  assert.ok(rt.includes('method-rt-comprehensive'));
  assert.ok(rt.includes('rad-safety-alara-protection'), 'radiation safety belongs with the RT volume');
});

test('opening a book files the lessons appendix under that book', () => {
  const utBook = NDT_TEXTBOOKS.find(b => b.id === 'book-ut')!;
  const utLessons = appendicesForTextbook(utBook);

  const ui = render(<NdeEncyclopediaView language="en" initialBookId="book-ut" />);

  const lessonsTab = ui.getByTestId('appendix-lessons-tab');
  assert.match(
    lessonsTab.textContent ?? '',
    new RegExp(`\\(${utLessons.length} of ${16 + 2}\\)|\\(${utLessons.length} of \\d+\\)`),
    'the lessons appendix must count the lessons of this book'
  );

  fireEvent.click(lessonsTab);
  assert.ok(ui.queryAllByText(/Academic Syllabus Index/i).length > 0);

  const scope = ui.getByTestId('appendix-book-scope');
  assert.match(scope.textContent ?? '', /Ultrasonic Testing \(UT\)/, 'the appendix shelf must name the open book');

  const toggle = ui.getByTestId('appendix-scope-toggle');
  assert.equal(toggle.getAttribute('aria-pressed'), 'true', 'the appendix opens scoped to the open book');

  // Out-of-scope lessons drop out of the index; in-scope ones stay.
  assert.ok(ui.queryAllByText(new RegExp(utLessons[0].titleEn.slice(0, 24), 'i')).length > 0);
  assert.equal(
    ui.queryAllByText(/Comprehensive Radiographic Testing/i).length,
    0,
    'the RT lesson must not appear inside the UT book'
  );

  // ...and the toggle restores the full curriculum.
  fireEvent.click(toggle);
  assert.equal(toggle.getAttribute('aria-pressed'), 'false');
  assert.ok(
    ui.queryAllByText(/Comprehensive Radiographic Testing/i).length > 0,
    'unscoped mode must still reach every lesson'
  );

  cleanup();
});
