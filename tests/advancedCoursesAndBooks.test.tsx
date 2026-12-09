import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLTextAreaElement: dom.window.HTMLTextAreaElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  Event: dom.window.Event,
  CustomEvent: dom.window.CustomEvent,
});

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const { ADVANCED_NDE_COURSES, ADVANCED_NDE_LESSONS, ADVANCED_COURSE_SOURCE_MAP } = await import('../src/data/inscoAdvancedCourses');
const { ALL_LESSON_EXPERIMENT_IDS, NDE_ED_LESSON_SIMULATOR_MAP } = await import('../src/data/lessonSimulatorMap');
const { ENGINEERING_DISCIPLINES } = await import('../src/data/academyCurriculum');
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');
const { textbookToEdb } = await import('../src/edb/convert');
const { validateEdb } = await import('../src/edb/validate');
const { NdtTextbookReader } = await import('../src/components/academy/NdtTextbookReader');
const { NdeEncyclopediaView } = await import('../src/components/academy/NdeEncyclopediaView');
const { BookViewer } = await import('../src/components/BookViewer');

afterEach(() => {
  cleanup();
  dom.window.localStorage.clear();
});

test('all 7 advanced engineering courses and 28 lessons link to valid curriculum modules, sources, and simulators', () => {
  assert.equal(ADVANCED_NDE_COURSES.length, 7);
  assert.equal(ADVANCED_NDE_LESSONS.length, 28);

  const validExpIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const curriculumModuleSet = new Set<string>();
  for (const d of ENGINEERING_DISCIPLINES) {
    for (const lvl of d.levels) {
      for (const m of lvl.modules) {
        curriculumModuleSet.add(`${d.id}:${m.id}`);
      }
    }
  }

  for (const course of ADVANCED_NDE_COURSES) {
    assert.ok(course.lessons.length >= 3, `${course.id} must have lessons`);
    for (const lesson of course.lessons) {
      assert.ok(
        curriculumModuleSet.has(`${lesson.curriculum.disciplineId}:${lesson.curriculum.moduleId}`),
        `Invalid curriculum ref in ${lesson.id}: ${lesson.curriculum.disciplineId}:${lesson.curriculum.moduleId}`
      );
      const expId = NDE_ED_LESSON_SIMULATOR_MAP[lesson.id];
      assert.ok(expId && validExpIds.has(expId), `Missing/invalid simulator for ${lesson.id}: ${expId}`);
      for (const srcId of lesson.sources) {
        assert.ok(ADVANCED_COURSE_SOURCE_MAP[srcId], `Missing source ${srcId} in ${lesson.id}`);
      }
    }
  }
});

test('book-api-integrity and book-coating-qaqc textbooks convert to valid EDB documents', () => {
  const apiBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-api-integrity');
  const coatBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-coating-qaqc');
  assert.ok(apiBook, 'book-api-integrity missing');
  assert.ok(coatBook, 'book-coating-qaqc missing');

  for (const book of [apiBook!, coatBook!]) {
    assert.equal(book.pages.length, 8);
    const edb = textbookToEdb(book);
    const res = validateEdb(edb);
    assert.deepEqual(res.errors, [], `${book.id}: ${res.errors.join(' | ')}`);
  }
});

test('NdtTextbookReader supports curated shelf filtering, archival paper themes, 2-page spread, and margin study notes', () => {
  const ui = render(<NdtTextbookReader language="en" />);

  // Filter by Integrity & QA/QC shelf category
  fireEvent.click(ui.getByTestId('shelf-filter-integrity_qaqc'));
  assert.ok(ui.getByTestId('book-shelf-card-book-api-integrity'));
  assert.ok(ui.getByTestId('book-shelf-card-book-coating-qaqc'));
  assert.equal(ui.queryByTestId('book-shelf-card-book-ut'), null);

  // Open API Integrity book
  const apiCard = ui.getByTestId('book-shelf-card-book-api-integrity');
  fireEvent.click(apiCard.querySelector('button')!);

  const stage = ui.getByTestId('archival-book-stage');
  assert.equal(stage.getAttribute('data-paper-theme'), 'parchment');
  assert.equal(stage.getAttribute('data-spread-mode'), 'spread');

  // Switch paper theme to Studio White
  fireEvent.click(ui.getByTestId('reader-theme-studio-white'));
  assert.equal(ui.getByTestId('archival-book-stage').getAttribute('data-paper-theme'), 'studio-white');

  // Toggle 1-page / 2-page spread
  fireEvent.click(ui.getByTestId('reader-toggle-spread'));
  assert.equal(ui.getByTestId('archival-book-stage').getAttribute('data-spread-mode'), 'single');

  // Open and write margin study note
  fireEvent.click(ui.getByTestId('reader-toggle-notes'));
  const notesPanel = ui.getByTestId('reader-margin-notes-panel');
  const textarea = notesPanel.querySelector('textarea')!;
  fireEvent.change(textarea, { target: { value: 'API 510 Half-Life rule check' } });
  const savedNotes = JSON.parse(dom.window.localStorage.getItem('insco_ndt_textbook_notes_v1') || '{}');
  assert.equal(savedNotes['book-api-integrity_1'], 'API 510 Half-Life rule check');
});


test('merged textbook overviews link to a single canonical page without duplicating the full explanation', () => {
  const bookById = new Map(NDT_TEXTBOOKS.map(book => [book.id, book]));
  const linkedPages = NDT_TEXTBOOKS.flatMap(book =>
    book.pages.flatMap(page => (page.relatedReferences || []).map(reference => ({ source: book.id, reference })))
  );
  assert.ok(linkedPages.length >= 5, 'the reviewed duplicate topics should point to canonical references');
  for (const { source, reference } of linkedPages) {
    const target = bookById.get(reference.bookId);
    assert.ok(target, `${source} points to missing book ${reference.bookId}`);
    assert.ok(target!.pages.some(page => page.pageNumber === reference.pageNumber), `${source} points to missing page ${reference.bookId}:${reference.pageNumber}`);
  }

  const ui = render(
    <NdtTextbookReader language="en" initialBookId="book-materials" initialPageNumber={5} />
  );
  const link = ui.getByTestId('book-cross-reference-book-api-integrity-3');
  fireEvent.click(link);
  assert.ok(ui.getByText('Corrosion Under Insulation (CUI), Chloride SCC & HTHA'));
});


test('technical acceptance guidance avoids universal thresholds and blanket code claims', () => {
  const page = (bookId: string, pageNumber: number) =>
    NDT_TEXTBOOKS.find(book => book.id === bookId)?.pages.find(item => item.pageNumber === pageNumber);
  const et = page('book-et', 6)!;
  const vt = page('book-vt', 6)!;
  const pwht = page('book-materials', 6)!;
  const ffs = page('book-api-integrity', 5)!;
  const cui = page('book-api-integrity', 3)!;
  assert.ok(et && vt && pwht && ffs && cui);
  assert.doesNotMatch(et.contentEn, /Fully acceptable for continued service|Wall loss < 20%/i);
  assert.doesNotMatch(vt.contentEn, /Unconditionally rejected across all welding codes/i);
  assert.doesNotMatch(pwht.contentEn, /1 hour per inch|<= 220°C\/hr|200-225 HB for NACE/i);
  assert.doesNotMatch(ffs.contentEn, /RSFa defaults to 0\.90|typically 0\.90/i);
  assert.doesNotMatch(cui.contentEn, /Active in carbon steel between -12°C and 175°C/i);
  assert.match(et.contentEn, /no single wall-loss percentage/i);
  assert.match(vt.contentEn, /current code text/i);
  assert.match(pwht.contentEn, /governing code edition/i);
  assert.match(ffs.contentEn, /allowable RSFa/i);
  assert.doesNotMatch(et.keyPointsEn?.join(' ') || '', /40%|10-15%|standard across global/i);
  assert.doesNotMatch(pwht.keyPointsEn?.join(' ') || '', /200-225|mandatory/i);
  assert.doesNotMatch(ffs.keyPointsEn?.join(' ') || '', /RSFa defaults to 0\\.90/i);
});

test('BookViewer supports Studio White theme and NdeEncyclopediaView switches cleanly to Shelf view', () => {
  const bv = render(<BookViewer language="en" initialBookId="book-coating-qaqc" />);
  fireEvent.click(bv.getByTestId('bookviewer-theme-studio'));
  assert.equal(bv.container.querySelector('.insco-book-reader')?.getAttribute('data-paper-theme'), 'studio-white');
  cleanup();

  const enc = render(<NdeEncyclopediaView language="en" />);
  fireEvent.click(enc.getByTestId('textbook-mode-shelf'));
  assert.ok(enc.getByTestId('bookshelf-search-input'));
});
