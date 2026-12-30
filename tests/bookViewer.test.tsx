import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { BookViewer } from '../src/components/BookViewer';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData';
import { loadNdtTextbook } from '../src/data/ndeTextbookLibrary';
import { generateKnowledgeCheckQuestions } from '../src/utils/knowledgeCheckGenerator';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/-Project-/#textbooks' });
Object.assign(globalThis, { 
  window: dom.window, 
  document: dom.window.document, 
  localStorage: dom.window.localStorage, 
  HTMLElement: dom.window.HTMLElement,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
});

// Provide fallback 2D context for JSDOM canvas tests
if (!dom.window.HTMLCanvasElement.prototype.getContext) {
  dom.window.HTMLCanvasElement.prototype.getContext = (() => ({
    fillRect() {},
    clearRect() {},
    getImageData() { return { data: [] }; },
    putImageData() {},
    createImageData() { return []; },
    setTransform() {},
    drawImage() {},
    save() {},
    fillText() {},
    restore() {},
    beginPath() {},
    moveTo() {},
    lineTo() {},
    closePath() {},
    stroke() {},
    fill() {},
    arc() {},
    createLinearGradient() {
      return { addColorStop() {} };
    },
    setLineDash() {}
  })) as any;
}

const { act, render, fireEvent, cleanup, within } = await import('@testing-library/react');

async function renderLoadedBook(props: React.ComponentProps<typeof BookViewer>) {
  let ui: ReturnType<typeof render> | undefined;
  await act(async () => {
    ui = render(<BookViewer {...props} />);
    await loadNdtTextbook(props.initialBookId || 'book-ut');
  });
  return ui!;
}
afterEach(() => { cleanup(); localStorage.clear(); });

test('knowledge check generator produces valid bilingual questions for every textbook page', () => {
  for (const book of NDT_TEXTBOOKS) {
    for (const page of book.pages) {
      const questions = generateKnowledgeCheckQuestions(page, 'ar', book.discipline);
      assert.ok(questions.length > 0, `Page ${page.pageNumber} in ${book.id} must have questions`);
      for (const q of questions) {
        assert.ok(q.questionAr.length > 10);
        assert.ok(q.questionEn.length > 10);
        assert.equal(q.optionsAr.length, 4);
        assert.equal(q.optionsEn.length, 4);
        assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
        assert.ok(q.explanationAr.length > 10);
        assert.ok(q.explanationEn.length > 10);
      }
    }
  }
});

test('BookViewer preserves the paper layout and turns both printed faces in order', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const ui = await renderLoadedBook({ language: 'en', initialBookId: 'book-ut' });
  const page = ui.container.querySelector<HTMLElement>(
    '.insco-book-reader > .insco-book-stage > .insco-book-frame > .insco-book-spread > .insco-book-page',
  );
  assert.ok(page);
  const controls = page.querySelector<HTMLElement>(':scope > .insco-book-page-controls');
  assert.ok(controls);
  const spread = page.parentElement;
  assert.ok(spread);

  assert.ok(ui.getByText(NDT_TEXTBOOKS[0].titleEn));
  assert.ok(within(page).getByRole('heading', { name: NDT_TEXTBOOKS[0].pages[0].pageTitleEn }));
  assert.ok(within(spread).getByLabelText('Book opening'));

  // Formulas are typeset by KaTeX: a real stacked fraction with MathML, never the
  // raw TeX source the book data is written in.
  if (NDT_TEXTBOOKS[0].pages[0].formula) {
    const formula = page.querySelector('.insco-math-display');
    assert.ok(formula);
    assert.ok(formula.querySelector('.katex'), 'KaTeX is used for the page formula');
    assert.ok(formula.querySelector('math'), 'MathML is present for assistive technology');
    assert.ok(formula.querySelector('.mfrac'), 'the fraction is a stacked fraction');
    // The MathML annotation keeps the TeX source on purpose (copy/screen readers);
    // what the reader *sees* must not contain a single TeX command.
    const visible = formula.querySelector('.katex-html');
    assert.ok(visible, 'KaTeX ships the visual layer');
    assert.equal(visible!.textContent?.includes('\\'), false, 'no TeX command reaches the visible text');
  }

  const tools = ui.getByRole('region', { name: 'Learning tools for the current page' });
  assert.ok(within(tools).getByText('Knowledge Check Quiz'));
  assert.equal(tools.closest('.insco-book-stage'), null);

  const [first, second] = NDT_TEXTBOOKS[0].pages;
  const nextBtn = within(controls).getByRole('button', { name: /Flip to Next Page/i });
  fireEvent.click(nextBtn);
  const layer = page.querySelector(':scope > .insco-page-turn-layer');
  assert.ok(layer);
  assert.equal(layer.getAttribute('aria-hidden'), 'true');
  assert.equal(layer.querySelector('.insco-page-turn-leaf')?.getAttribute('data-hinge'), 'left');
  assert.equal(layer.querySelector('.insco-page-turn-front strong')?.textContent, first.pageTitleEn);
  assert.equal(layer.querySelector('.insco-page-turn-back strong')?.textContent, second.pageTitleEn);
  assert.equal(layer.querySelector('.insco-page-turn-back .insco-page-turn-number')?.textContent, '2');
  assert.equal((nextBtn as HTMLButtonElement).disabled, true);

  act(() => t.mock.timers.tick(719));
  assert.ok(within(page).getByRole('heading', { name: first.pageTitleEn }));
  act(() => t.mock.timers.tick(1));
  assert.ok(within(page).getByRole('heading', { name: second.pageTitleEn }));
  assert.equal(page.querySelector('.insco-page-turn-layer'), null);

  fireEvent.click(within(controls).getByRole('button', { name: /Flip to Previous Page/i }));
  assert.equal(page.querySelector('.insco-page-turn-leaf')?.getAttribute('data-hinge'), 'right');
  assert.equal(page.querySelector('.insco-page-turn-front strong')?.textContent, second.pageTitleEn);
  assert.equal(page.querySelector('.insco-page-turn-back strong')?.textContent, first.pageTitleEn);
  act(() => t.mock.timers.tick(720));
  assert.ok(within(page).getByRole('heading', { name: first.pageTitleEn }));
  assert.equal(page.querySelector('.insco-page-turn-layer'), null);
});

test('BookViewer mirrors the Arabic keyboard turn and cancels it on a deep link', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const ui = await renderLoadedBook({ language: 'ar', initialBookId: 'book-ut' });
  const page = ui.container.querySelector<HTMLElement>('.insco-book-page');
  assert.ok(page);

  fireEvent.keyDown(window, { key: 'ArrowLeft' });
  assert.equal(page.querySelector('.insco-page-turn-leaf')?.getAttribute('data-hinge'), 'right');
  assert.equal(page.querySelector('.insco-page-turn-back strong')?.textContent, NDT_TEXTBOOKS[0].pages[1].pageTitleAr);

  await act(async () => {
    ui.rerender(<BookViewer language="ar" initialBookId="book-ut" initialPageNumber={3} />);
    await loadNdtTextbook('book-ut');
  });
  assert.equal(page.querySelector('.insco-page-turn-layer'), null);
  act(() => t.mock.timers.tick(1000));
  assert.ok(within(page).getByRole('heading', { name: NDT_TEXTBOOKS[0].pages[2].pageTitleAr }));
  assert.equal(JSON.parse(localStorage.getItem('insco_book_reading_progress') || '{}')['book-ut'], 3);
});

test('BookViewer turns immediately without a decorative leaf when reduced motion is preferred', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const previous = Object.getOwnPropertyDescriptor(window, 'matchMedia');
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (query: string) => ({ matches: query === '(prefers-reduced-motion: reduce)' }),
  });
  t.after(() => {
    if (previous) Object.defineProperty(window, 'matchMedia', previous);
    else Reflect.deleteProperty(window, 'matchMedia');
  });

  const ui = await renderLoadedBook({ language: 'en', initialBookId: 'book-ut' });
  fireEvent.click(ui.getByRole('button', { name: /Flip to Next Page/i }));
  assert.ok(ui.getByRole('heading', { name: NDT_TEXTBOOKS[0].pages[1].pageTitleEn }));
  assert.equal(ui.container.querySelector('.insco-page-turn-layer'), null);
});

test('BookViewer allows direct page navigation and exposes reading progress', async () => {
  const ui = await renderLoadedBook({ language: 'en', initialBookId: 'book-ut' });
  const pageInput = ui.getByRole('spinbutton', { name: /Go to page/i });
  assert.equal((pageInput as HTMLInputElement).value, '1');
  assert.ok(ui.getByRole('progressbar', { name: /Reading progress/i }));
  fireEvent.change(pageInput, { target: { value: '2' } });
  assert.equal((ui.getByRole('spinbutton', { name: /Go to page/i }) as HTMLInputElement).value, '2');
  assert.ok(ui.getByText(NDT_TEXTBOOKS[0].pages[1].pageTitleEn));
  assert.ok(ui.getByLabelText(/Previous page: Wave Propagation Mechanics/i));
});

test('BookViewer restores the last-read page for the same textbook', async () => {
  const firstRender = await renderLoadedBook({ language: 'en', initialBookId: 'book-ut' });
  const pageInput = firstRender.getByRole('spinbutton', { name: /Go to page/i });
  fireEvent.change(pageInput, { target: { value: '2' } });
  assert.equal(JSON.parse(localStorage.getItem('insco_book_reading_progress') || '{}')['book-ut'], 2);
  firstRender.unmount();

  const resumed = await renderLoadedBook({ language: 'en', initialBookId: 'book-ut' });
  assert.equal((resumed.getByRole('spinbutton', { name: /Go to page/i }) as HTMLInputElement).value, '2');
  assert.ok(resumed.getByText(NDT_TEXTBOOKS[0].pages[1].pageTitleEn));
});

test('BookViewer Knowledge Check interactive feedback allows option selection and provides explanation', async () => {
  const ui = await renderLoadedBook({ language: 'en', initialBookId: 'book-ut' });
  
  // Find option 0 in the Knowledge Check
  const option0 = ui.getByTestId('knowledge-check-option-0');
  assert.ok(option0);

  // Click option
  fireEvent.click(option0);

  // Check that the educational explanation appears
  assert.ok(ui.getByText(/Educational Engineering Explanation:/i));
});

test('NdeReferenceTablesView renders acoustic properties and engineering tables correctly', async () => {
  const { NdeReferenceTablesView } = await import('../src/components/academy/NdeReferenceTablesView');
  const ui = render(<NdeReferenceTablesView language="en" />);
  
  // Confirms acoustic materials table is shown
  assert.ok(ui.getByText(/Carbon Steel \(AISI 1020\)/i));
  assert.ok(ui.getByText(/Aircraft Aluminum \(7075-T6\)/i));

  // Switch to Radioisotopes tab
  const isotopesTab = ui.getByRole('button', { name: /Radioisotopes & Shielding/i });
  assert.ok(isotopesTab);
  fireEvent.click(isotopesTab);

  // Confirms radioisotopes are rendered
  assert.ok(ui.getByText(/Iridium-192/i));
  assert.ok(ui.getByText(/Cobalt-60/i));
});

test('VirtualLab experiments data and CalibrationReportModal render correctly', async () => {
  const { VIRTUAL_LAB_EXPERIMENTS } = await import('../src/data/virtualLabData');
  const { CalibrationReportModal } = await import('../src/components/academy/virtuallab/CalibrationReportModal');

  // Verify all experiments are defined with required properties
  assert.equal(VIRTUAL_LAB_EXPERIMENTS.length, 4);
  for (const exp of VIRTUAL_LAB_EXPERIMENTS) {
    assert.ok(exp.id.length > 0);
    assert.ok(exp.titleAr.length > 5);
    assert.ok(exp.titleEn.length > 5);
    assert.ok(exp.steps.length >= 3);
    assert.ok(exp.objectivesAr.length >= 3);
    assert.ok(exp.standard.length > 0);
  }

  // Render CalibrationReportModal and verify official compliance text
  const mockReport = {
    certificateId: 'INSC-CAL-2026-001',
    technicianName: 'Eng. Ahmad NDT Specialist',
    companyName: 'INSCO NDT International',
    discipline: 'Ultrasonic Testing (UT Level II)',
    experimentTitle: 'Range & Sound Velocity Calibration on IIW V1 Block',
    standard: 'ASME Sec V Art. 4 / ISO 2400',
    date: '2026-10-21',
    equipmentModel: 'INSCO EPOCH 650',
    equipmentSerial: 'USM-98442',
    transducerModel: 'N0-5MHz-Longitudinal',
    transducerFreqMHz: 5.0,
    transducerSizeMm: 12.7,
    transducerAngleDeg: 0,
    blockType: 'IIW Type 1 (ISO 2400)',
    calibratedVelocity: 5920,
    calibratedZeroDelay: 0.8,
    calibratedGainDb: 44.0,
    referenceEchoFshPercent: 80.0,
    status: 'PASSED' as const,
    evaluatorNotesAr: 'تمت المعايرة بنجاح تام وفق متطلبات الكود المعياري ASME Sec V.',
    evaluatorNotesEn: 'Calibration fully verified according to ASME Sec V code requirements.'
  };

  const modalUi = render(
    <CalibrationReportModal
      isOpen={true}
      onClose={() => {}}
      language="ar"
      reportData={mockReport}
    />
  );

  assert.ok(modalUi.getByText(/INSC-CAL-2026-001/i));
  assert.ok(modalUi.getByText(/Eng. Ahmad NDT Specialist/i));
  assert.ok(modalUi.getAllByText(/5920 m\/s/i).length > 0);
  assert.ok(modalUi.getAllByText(/PASSED/i).length > 0);
  assert.ok(modalUi.getByText(/CALIBRATION VERIFIED/i));
});

