import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/INSCONDTEG/#textbooks',
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
});

if (!dom.window.scrollTo) {
  dom.window.scrollTo = (() => {}) as typeof dom.window.scrollTo;
}

const { act, render, fireEvent, cleanup, within } = await import('@testing-library/react');
const { NDT_TEXTBOOK_MANIFEST } = await import('../src/data/ndeTextbookManifest');
const { loadNdtTextbook } = await import('../src/data/ndeTextbookLibrary');
const {
  ACADEMIC_BOOK_ENRICHMENTS,
  ACADEMIC_AUDIT_STATS,
  UNIVERSITY_CORE_REFERENCES,
} = await import('../src/data/academicEnrichment');
const {
  AcademicAuditShelfBanner,
  AcademicCompanionPanel,
} = await import('../src/components/academy/AcademicCompanionPanel');
const { NdtTextbookReader } = await import('../src/components/academy/NdtTextbookReader');

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('all 13 manifest textbooks have complete bilingual academic enrichments', () => {
  assert.equal(NDT_TEXTBOOK_MANIFEST.length, 13);
  assert.equal(ACADEMIC_AUDIT_STATS.booksCovered, 13);

  for (const meta of NDT_TEXTBOOK_MANIFEST) {
    const entry = ACADEMIC_BOOK_ENRICHMENTS[meta.id];
    assert.ok(entry, `missing academic enrichment for ${meta.id}`);
    assert.equal(entry.bookId, meta.id);
    assert.ok([1, 2, 3].includes(entry.priorityTier));
    assert.ok(entry.targetStudyHours >= meta.estimatedHours);
    assert.ok(entry.learningObjectivesAr.length >= 2 && entry.learningObjectivesEn.length >= 2);
    assert.ok(entry.deepTopics.length >= 8, `${meta.id} needs >= 8 deep topics`);
    assert.ok(entry.equations.length >= 1, `${meta.id} needs >= 1 governing equation`);
    assert.ok(entry.workedExamples.length >= 1, `${meta.id} needs >= 1 worked example`);
    assert.ok(entry.practiceProblems.length >= 2, `${meta.id} needs >= 2 practice problems`);
    assert.ok(entry.labProtocol.stepsAr.length >= 3 && entry.labProtocol.stepsEn.length >= 3);
    assert.ok(entry.standardsScope.length >= 1);
    assert.ok(entry.references.length >= 1);
    assert.ok(entry.glossary.length >= 2);
    assert.ok(entry.capstoneProject.deliverablesAr.length >= 2);
    assert.ok(entry.examQuestions.length >= 2);
    assert.ok(entry.technicalReviewNoteAr.trim().length > 10);
    assert.ok(entry.technicalReviewNoteEn.trim().length > 10);
  }

  const refCitations = UNIVERSITY_CORE_REFERENCES.map((r) => `${r.title} ${r.authorOrBody}`).join(' | ');
  assert.match(refCitations, /ASM/i);
  assert.match(refCitations, /ASNT/i);
  assert.match(refCitations, /Hellier/i);
  assert.match(refCitations, /Baldev Raj/i);
  assert.match(refCitations, /NPTEL/i);
});

test('AcademicAuditShelfBanner expands, filters priorities P1-P3, and opens syllabus', () => {
  let openedBookId: string | null = null;
  const ui = render(
    <AcademicAuditShelfBanner
      language="en"
      onOpenBookSyllabus={(id) => {
        openedBookId = id;
      }}
    />
  );

  assert.ok(ui.getByTestId('academic-audit-shelf-banner'));
  assert.equal(ui.queryByTestId('academic-audit-expanded-panel'), null);

  fireEvent.click(ui.getByTestId('academic-audit-toggle-btn'));
  const panel = ui.getByTestId('academic-audit-expanded-panel');
  assert.ok(panel);

  // Filter P1 (6 core methods)
  fireEvent.click(within(panel).getByRole('button', { name: /Priority 1/i }));
  const openBtnsP1 = within(panel).getAllByRole('button', { name: /Open Syllabus/i });
  assert.equal(openBtnsP1.length, 6);

  // Click first P1 book syllabus button
  fireEvent.click(openBtnsP1[0]);
  assert.ok(openedBookId, 'expected onOpenBookSyllabus to be invoked');
  assert.equal(ACADEMIC_BOOK_ENRICHMENTS[openedBookId!].priorityTier, 1);
});

test('AcademicCompanionPanel navigates all 6 tabs in AR/EN, reveals solutions, filters glossary, and grades MCQ', () => {
  const ui = render(
    <AcademicCompanionPanel
      bookId="book-ut"
      bookTitle="Ultrasonic Testing"
      language="en"
      paperTheme="parchment"
    />
  );

  assert.ok(ui.getByTestId('academic-companion-book-ut'));
  assert.ok(ui.getByText(/Course Learning Objectives/i));

  // Math tab
  fireEvent.click(ui.getByTestId('academic-tab-math'));
  assert.ok(ui.getByText(/Step-by-Step Worked Examples/i));

  // Problems tab + solution toggle
  fireEvent.click(ui.getByTestId('academic-tab-problems'));
  fireEvent.click(ui.getByTestId('academic-problem-solution-btn-0'));
  assert.ok(ui.getByText(/Hide Solution/i));

  // Lab tab
  fireEvent.click(ui.getByTestId('academic-tab-lab'));
  assert.ok(ui.getByText(/Required Deliverables/i));

  // Standards tab
  fireEvent.click(ui.getByTestId('academic-tab-standards'));
  assert.ok(ui.getByText(/Standards & Code Scope Matrix/i));

  // Glossary & Exam tab
  fireEvent.click(ui.getByTestId('academic-tab-glossary'));
  const utData = ACADEMIC_BOOK_ENRICHMENTS['book-ut'];
  const firstGlossaryTerm = utData.glossary[0].termEn;
  const searchInput = ui.getByPlaceholderText(/Search glossary terms/i);
  fireEvent.change(searchInput, { target: { value: firstGlossaryTerm } });
  assert.ok(ui.getByText(firstGlossaryTerm));

  const mcq = utData.examQuestions.find((q) => q.type === 'mcq' && q.optionsEn);
  if (mcq && mcq.optionsEn) {
    fireEvent.click(ui.getByRole('button', { name: mcq.optionsEn[mcq.correctIndex ?? 0] }));
    assert.ok(ui.getByText(mcq.answerEn));
  }

  // Arabic rerender check
  ui.rerender(
    <AcademicCompanionPanel
      bookId="book-ut"
      bookTitle="الموجات فوق الصوتية"
      language="ar"
      paperTheme="midnight-ink"
    />
  );
  assert.ok(ui.getByText(/القاموس الهندسي/i));
});

test('NdtTextbookReader opens academic companion from shelf banner and switches cleanly back to pages', async () => {
  let ui!: ReturnType<typeof render>;
  await act(async () => {
    ui = render(<NdtTextbookReader language="ar" />);
  });

  // Expand shelf audit banner and open first syllabus (book-ut)
  fireEvent.click(ui.getByTestId('academic-audit-toggle-btn'));
  const panel = ui.getByTestId('academic-audit-expanded-panel');
  const openButtons = within(panel).getAllByRole('button', { name: /فتح المنهج الجامعي/i });
  assert.equal(openButtons.length, 13);

  await act(async () => {
    fireEvent.click(openButtons[0]);
    await loadNdtTextbook(NDT_TEXTBOOK_MANIFEST[0].id);
  });

  assert.equal(ui.getByTestId('reader-mode-academic').getAttribute('aria-selected'), 'true');
  assert.ok(ui.getByTestId(`academic-companion-${NDT_TEXTBOOK_MANIFEST[0].id}`));

  // Switch back to book pages
  fireEvent.click(ui.getByTestId('reader-mode-pages'));
  assert.equal(ui.getByTestId('reader-mode-pages').getAttribute('aria-selected'), 'true');
  assert.ok(ui.getByTestId('archival-book-stage'));
  assert.ok(ui.getByTestId('chapter-learning-objectives'));
});

test('every chapter start across all 13 textbooks defines clear bilingual Learning Objectives', async () => {
  let totalChaptersChecked = 0;
  for (const meta of NDT_TEXTBOOK_MANIFEST) {
    const book = await loadNdtTextbook(meta.id);
    const seenChapters = new Set<string>();
    for (const page of book.pages) {
      const isChapterStart = !seenChapters.has(page.chapterTitleEn);
      if (isChapterStart) {
        seenChapters.add(page.chapterTitleEn);
        totalChaptersChecked += 1;
        assert.ok(
          Array.isArray(page.learningObjectivesAr) && page.learningObjectivesAr.length >= 3,
          `${meta.id} p${page.pageNumber} (${page.chapterTitleEn}) must define >= 3 Arabic learning objectives`
        );
        assert.ok(
          Array.isArray(page.learningObjectivesEn) && page.learningObjectivesEn.length >= 3,
          `${meta.id} p${page.pageNumber} (${page.chapterTitleEn}) must define >= 3 English learning objectives`
        );
        assert.equal(
          page.learningObjectivesAr!.length,
          page.learningObjectivesEn!.length,
          `${meta.id} p${page.pageNumber} AR/EN learning objective counts must match`
        );
        for (const obj of [...page.learningObjectivesAr!, ...page.learningObjectivesEn!]) {
          assert.ok(obj.trim().length > 15, `objective text too short in ${meta.id} p${page.pageNumber}`);
        }
      } else {
        assert.equal(
          page.learningObjectivesAr,
          undefined,
          `${meta.id} p${page.pageNumber} continuation page should not duplicate chapter-opening objectives`
        );
      }
    }
  }
  assert.equal(totalChaptersChecked, 105);
});

test('BookViewer renders chapter Learning Objectives at the start of chapters', async () => {
  const { BookViewer } = await import('../src/components/BookViewer');
  let ui!: ReturnType<typeof render>;
  await act(async () => {
    ui = render(<BookViewer language="en" initialBookId="book-ut" initialPageNumber={1} />);
    await loadNdtTextbook('book-ut');
  });
  const block = ui.getByTestId('book-chapter-learning-objectives');
  assert.ok(block);
  assert.match(block.textContent || '', /Chapter Learning Objectives/i);
  assert.match(block.textContent || '', /longitudinal, shear, and Rayleigh/i);
});

test('all 13 textbooks and manifest use Educational Edition 2026 wording', async () => {
  for (const meta of NDT_TEXTBOOK_MANIFEST) {
    assert.equal(meta.edition, 'الإصدار التعليمي - 2026', `manifest edition mismatch for ${meta.id}`);
    const book = await loadNdtTextbook(meta.id);
    assert.equal(book.edition, 'الإصدار التعليمي - 2026', `book edition mismatch for ${meta.id}`);
  }
});

test('textbookToEdb exports chapter Learning Objectives and University Appendix worked examples', async () => {
  const { textbookToEdb } = await import('../src/edb/convert');
  const ut = await loadNdtTextbook('book-ut');
  const edb = textbookToEdb(ut, { createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' });
  assert.equal(edb.metadata.edition, 'الإصدار التعليمي - 2026');

  const ch1Page = edb.pages.find((p) => p.id === 'book-ut-p2');
  assert.ok(ch1Page);
  assert.equal(ch1Page.blocks[0].type, 'heading');
  if (ch1Page.blocks[0].type === 'heading') {
    assert.match(ch1Page.blocks[0].text.en, /Chapter Learning Objectives/i);
  }
  assert.equal(ch1Page.blocks[1].type, 'list');

  const appendix = edb.pages.find((p) => p.id === 'book-ut-appendix-p1');
  assert.ok(appendix, 'expected University Appendix page in EDB output');
  assert.ok(appendix.blocks.some((b) => b.type === 'formula'));
  assert.ok(appendix.blocks.some((b) => b.type === 'callout' && b.tone === 'success'));
});

test('AcademicCompanionPanel persists solved problems and MCQ scores in localStorage and resets cleanly', () => {
  const ui = render(
    <AcademicCompanionPanel
      bookId="book-ut"
      bookTitle="Ultrasonic Testing"
      language="en"
      paperTheme="parchment"
    />
  );

  // Mark problem 0 solved
  fireEvent.click(ui.getByTestId('academic-tab-problems'));
  fireEvent.click(ui.getByTestId('academic-problem-complete-btn-0'));
  assert.ok(ui.getByTestId('academic-problem-complete-btn-0').textContent?.includes('Solved'));

  // Answer MCQ correctly
  fireEvent.click(ui.getByTestId('academic-tab-glossary'));
  const utData = ACADEMIC_BOOK_ENRICHMENTS['book-ut'];
  const mcq = utData.examQuestions.find((q) => q.type === 'mcq' && q.optionsEn);
  assert.ok(mcq && mcq.optionsEn);
  fireEvent.click(ui.getByRole('button', { name: mcq.optionsEn[mcq.correctIndex ?? 0] }));
  assert.match(ui.getByTestId('academic-progress-summary').textContent || '', /1 \/ 1/);

  // Remount verifies persistence
  ui.unmount();
  const remounted = render(
    <AcademicCompanionPanel
      bookId="book-ut"
      bookTitle="Ultrasonic Testing"
      language="en"
      paperTheme="parchment"
    />
  );
  assert.match(remounted.getByTestId('academic-progress-summary').textContent || '', /1 \/ 3/);
  assert.match(remounted.getByTestId('academic-progress-summary').textContent || '', /1 \/ 1/);

  // Reset clears local progress
  fireEvent.click(remounted.getByTestId('academic-reset-progress'));
  assert.match(remounted.getByTestId('academic-progress-summary').textContent || '', /0 \/ 3/);
});

test('NdtTextbookReader opens and closes the printable Chapter Study Sheet modal', async () => {
  let ui!: ReturnType<typeof render>;
  await act(async () => {
    ui = render(<NdtTextbookReader language="en" initialBookId="book-ut" initialPageNumber={1} />);
    await loadNdtTextbook('book-ut');
  });

  fireEvent.click(ui.getByTestId('reader-open-study-sheet'));
  const modal = ui.getByTestId('chapter-study-sheet-modal');
  assert.ok(modal);
  assert.match(modal.textContent || '', /Chapter Learning Objectives/i);
  assert.match(modal.textContent || '', /Worked Example/i);
  assert.match(modal.textContent || '', /Educational Edition 2026/i);

  fireEvent.keyDown(window, { key: 'Escape' });
  assert.equal(ui.queryByTestId('chapter-study-sheet-modal'), null);
});


