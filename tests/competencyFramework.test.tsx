import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { JSDOM } from 'jsdom';
import {
  CASE_BOOK_ID,
  CASE_BOOK_LIMITS,
  CASE_CYCLE_STAGES,
  COMPETENCY_FRAMEWORK_ID,
  COMPETENCY_LEVEL_LABELS,
  COMPETENCY_OBJECTIVES,
  INTEGRATED_CASES,
  competencyObjectivesForDiscipline,
  integratedCaseById,
  quizTaxonomySummary,
  validateCompetencyFramework,
} from '../src/data/competencyFramework';
import { ACADEMY_CASES } from '../src/data/academyCases';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
import { NDE_ED_LESSONS, lessonQuestions } from '../src/data/ndeEd';
import { loadNdtTextbook } from '../src/data/ndeTextbookLibrary';
import { NDT_TEXTBOOK_MANIFEST } from '../src/data/ndeTextbookManifest';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import { ACADEMIC_REVIEW_REGISTER, canLiftPublicationBlock } from '../src/data/academicReviewRegister';
import { IntegratedCaseBookView } from '../src/components/academy/IntegratedCaseBookView';
import { CASE_DECISION_LOG_ID } from '../src/data/caseDecisionLog';
import { CompetencyObjectivesCard } from '../src/components/academy/CompetencyObjectivesCard';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/#academy' });
Object.assign(globalThis, { window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, HTMLElement: dom.window.HTMLElement });
const { render, fireEvent, cleanup } = await import('@testing-library/react');
const FIELD_EXPERIENCE_DENIAL = /ليس[ت]?\s+إثبات خبرة/;

const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

test('competency framework validates cleanly against live data', () => {
  assert.deepEqual(validateCompetencyFramework(), []);
});

test('17 competency objectives covering every discipline with at least two each', () => {
  assert.equal(COMPETENCY_OBJECTIVES.length, 17);
  for (const discipline of ENGINEERING_DISCIPLINES) {
    const objectives = competencyObjectivesForDiscipline(discipline.id);
    assert.ok(objectives.length >= 2, `${discipline.id} must carry at least two objectives`);
  }
  assert.equal(new Set(COMPETENCY_OBJECTIVES.map((objective) => objective.id)).size, COMPETENCY_OBJECTIVES.length);
});

test('every objective links objective → lesson → simulator/task → test with exactly one canonical reference', () => {
  for (const objective of COMPETENCY_OBJECTIVES) {
    const canonicals = objective.links.filter((link) => link.canonical);
    assert.equal(canonicals.length, 1, `${objective.id} must carry exactly one canonical link`);
    const kinds = new Set(objective.links.map((link) => link.kind));
    assert.ok(kinds.size >= 2, `${objective.id} must span lesson and assessment resource kinds`);
    if (objective.coverage === 'complete') {
      assert.ok(kinds.has('simulator') || kinds.has('practical'), `${objective.id} complete needs a simulator or practical link`);
      assert.ok(kinds.has('quiz') || kinds.has('practical'), `${objective.id} complete needs a quiz or practical link`);
    } else {
      assert.ok((objective.noteAr ?? '').length > 10 && (objective.noteEn ?? '').length > 10, `${objective.id} partial must name the planned closer`);
    }
    assert.ok(COMPETENCY_LEVEL_LABELS[objective.level]);
  }
});

test('integrated cases mirror ACADEMY_CASES ids exactly in both directions', () => {
  const bookIds = INTEGRATED_CASES.map((item) => item.id);
  const sourceIds = ACADEMY_CASES.map((item) => item.id);
  assert.deepEqual(bookIds, sourceIds);
  for (const item of INTEGRATED_CASES) assert.ok(integratedCaseById(item.id));
});

test('case cycle keeps the fixed five-stage order request → report', () => {
  assert.deepEqual(CASE_CYCLE_STAGES.map((stage) => stage.id), ['request', 'documents', 'method-selection', 'execution', 'reporting']);
  for (const stage of CASE_CYCLE_STAGES) assert.equal(stage.canonical.canonical, true);
  for (const item of INTEGRATED_CASES) {
    assert.deepEqual(item.stages.map((stage) => stage.stageId), CASE_CYCLE_STAGES.map((stage) => stage.id));
    assert.ok(item.stages.every((stage) => stage.decisionAr.includes('قرار') && stage.decisionEn.length > 0), `${item.id} needs a decision point in every stage`);
    assert.ok(item.resources.filter((link) => link.canonical).length === 1);
    assert.ok(item.documentationAr.length >= 2 && item.documentationEn.length >= 2);
  }
});

test('every book link resolves against the real textbook manifest pages', async () => {
  const bookLinks = [
    ...COMPETENCY_OBJECTIVES.flatMap((objective) => objective.links),
    ...CASE_CYCLE_STAGES.flatMap((stage) => [stage.canonical, ...stage.supporting]),
    ...INTEGRATED_CASES.flatMap((item) => item.resources),
  ].filter((link) => link.kind === 'book');
  assert.ok(bookLinks.length >= 5);
  for (const link of bookLinks) {
    const manifestEntry = NDT_TEXTBOOK_MANIFEST.find((book) => book.id === link.id);
    assert.ok(manifestEntry, `unknown book ${link.id}`);
    if (link.pageNumber !== undefined) {
      const book = await loadNdtTextbook(link.id);
      assert.ok(book && book.pages.length >= link.pageNumber, `${link.id} p${link.pageNumber} must exist`);
    }
  }
});

test('gated book pages carry their register id and stay blocked until signed', () => {
  for (const objective of COMPETENCY_OBJECTIVES) {
    for (const link of objective.links) {
      if (link.gatedRegisterId) {
        const entry = ACADEMIC_REVIEW_REGISTER.find((candidate) => candidate.id === link.gatedRegisterId);
        assert.ok(entry, `${objective.id} gate ${link.gatedRegisterId} must exist in the register`);
        assert.equal(entry!.status, 'draft');
        assert.equal(canLiftPublicationBlock(entry!), false);
      }
    }
  }
});

test('case book limits state educational training, no field-experience proof, and ISO 9712 separated from SNT-TC-1A', () => {
  assert.ok(CASE_BOOK_LIMITS.ar.includes('ليس إثبات خبرة'));
  assert.ok(CASE_BOOK_LIMITS.en.includes('not proof of field experience'));
  assert.ok(CASE_BOOK_LIMITS.ar.includes('لا يمنح ISO 9712') && CASE_BOOK_LIMITS.ar.includes('ASNT SNT-TC-1A'));
  assert.ok(CASE_BOOK_LIMITS.en.includes('neither ISO 9712') && CASE_BOOK_LIMITS.en.includes('ASNT SNT-TC-1A'));
  for (const item of INTEGRATED_CASES) {
    assert.ok(FIELD_EXPERIENCE_DENIAL.test(item.limitsAr), `${item.id} Arabic limit must deny field-experience proof`);
    assert.ok(item.limitsEn.includes('not proof of field experience'), `${item.id} English limit must deny field-experience proof`);
    assert.ok(item.plannedAr.includes('case-request-to-report') && item.plannedEn.includes('case-request-to-report'));
  }
});

test('no numeric acceptance-like values anywhere in the framework texts', () => {
  const texts: string[] = [
    CASE_BOOK_LIMITS.ar,
    CASE_BOOK_LIMITS.en,
    ...Object.values(COMPETENCY_LEVEL_LABELS).flatMap((label) => [label.ar, label.en]),
    ...CASE_CYCLE_STAGES.flatMap((stage) => [stage.titleAr, stage.titleEn, stage.purposeAr, stage.purposeEn]),
    ...COMPETENCY_OBJECTIVES.flatMap((objective) => [objective.statementAr, objective.statementEn, objective.noteAr ?? '', objective.noteEn ?? '', ...objective.links.flatMap((link) => [link.labelAr, link.labelEn])]),
    ...INTEGRATED_CASES.flatMap((item) => [
      item.titleAr, item.titleEn, item.contextAr, item.contextEn, item.limitsAr, item.limitsEn, item.plannedAr, item.plannedEn,
      ...item.documentationAr, ...item.documentationEn,
      ...item.stages.flatMap((stage) => [stage.guidanceAr, stage.guidanceEn, stage.decisionAr, stage.decisionEn]),
    ]),
  ];
  for (const text of texts) assert.equal(NUMERIC_LIMIT_PATTERN.test(text), false, `numeric acceptance-like value in: ${text.slice(0, 60)}`);
});

test('quiz taxonomy summary equals a live recomputation over NDE-Ed lessons', () => {
  const summary = quizTaxonomySummary();
  let questions = 0;
  let withCategory = 0;
  let withDifficulty = 0;
  const byCategory: Record<string, number> = {};
  const byDifficulty: Record<string, number> = {};
  for (const lesson of NDE_ED_LESSONS) {
    for (const question of lessonQuestions(lesson)) {
      questions += 1;
      if (question.category) { withCategory += 1; byCategory[question.category] = (byCategory[question.category] ?? 0) + 1; }
      if (question.difficulty) { withDifficulty += 1; byDifficulty[question.difficulty] = (byDifficulty[question.difficulty] ?? 0) + 1; }
    }
  }
  assert.equal(summary.lessons, NDE_ED_LESSONS.length);
  assert.equal(summary.questions, questions);
  assert.equal(summary.withCategory, withCategory);
  assert.equal(summary.withDifficulty, withDifficulty);
  assert.deepEqual(summary.byCategory, byCategory);
  assert.deepEqual(summary.byDifficulty, byDifficulty);
  assert.ok(summary.questions > 0 && summary.withCategory > 0 && summary.withDifficulty > 0);
});

test('coverage matrix references the case book, decision log and framework honestly after phase 4 batch 4', () => {
  const casesRow = ACADEMY_COVERAGE_MATRIX.find((row) => row.id === 'asm-integrated-cases');
  assert.ok(casesRow);
  assert.equal(casesRow!.status, 'partial');
  assert.ok(casesRow!.resources.some((resource) => resource.kind === 'path' && resource.id === CASE_BOOK_ID && resource.status === 'existing'));
  assert.ok(casesRow!.resources.some((resource) => resource.status === 'planned'));
  assert.ok(casesRow!.gapAr.includes('case-request-to-report') && casesRow!.gapEn.includes('case-request-to-report'));
  assert.ok(casesRow!.resources.some((resource) => resource.kind === 'path' && resource.id === CASE_DECISION_LOG_ID && resource.status === 'existing'));
  assert.ok(casesRow!.resources.some((resource) => resource.status === 'planned' && resource.id === 'case-request-to-report'));
  const levelsRow = ACADEMY_COVERAGE_MATRIX.find((row) => row.id === 'asm-level-separated-tests');
  assert.ok(levelsRow && levelsRow!.status === 'partial');
  assert.ok(levelsRow!.resources.some((resource) => resource.kind === 'path' && resource.id === COMPETENCY_FRAMEWORK_ID));
  const decisionRow = ACADEMY_COVERAGE_MATRIX.find((row) => row.id === 'asm-decision-questions');
  assert.ok(decisionRow && decisionRow!.status === 'partial');
  assert.ok(decisionRow!.resources.some((resource) => resource.kind === 'path' && resource.id === COMPETENCY_FRAMEWORK_ID));
  assert.equal(ACADEMY_COVERAGE_MATRIX.filter((row) => row.id.startsWith('asm-')).length, 6);
});

test('case book view renders bilingual, counts reviewed cases and persists the toggle', () => {
  localStorage.removeItem('insco_case_book_reviewed_v1');
  const ui = render(<IntegratedCaseBookView language="en" />);
  assert.ok(ui.getByText(`Cases reviewed: 0/${INTEGRATED_CASES.length}`));
  assert.equal(ui.getByTestId('integrated-case-book').getAttribute('dir'), 'ltr');
  assert.equal(ui.getAllByTestId(/^integrated-case-case-/).length, INTEGRATED_CASES.length);
  assert.equal(ui.getByTestId('case-cycle-stages').querySelectorAll('li').length, 5);
  assert.ok(ui.getByTestId('case-book-limits').textContent?.includes('not proof of field experience'));
  fireEvent.click(ui.getByTestId('case-review-toggle-case-ut-thickness'));
  assert.ok(ui.getByText(`Cases reviewed: 1/${INTEGRATED_CASES.length}`));
  assert.equal(localStorage.getItem('insco_case_book_reviewed_v1'), JSON.stringify(['case-ut-thickness']));
  cleanup();
  const ar = render(<IntegratedCaseBookView language="ar" />);
  assert.ok(ar.getByText(`الحالات المراجعة: 1/${INTEGRATED_CASES.length}`));
  assert.equal(ar.getByTestId('integrated-case-book').getAttribute('dir'), 'rtl');
  fireEvent.click(ar.getByTestId('case-review-toggle-case-ut-thickness'));
  assert.ok(ar.getByText(`الحالات المراجعة: 0/${INTEGRATED_CASES.length}`));
  localStorage.removeItem('insco_case_book_reviewed_v1');
  cleanup();
});

test('competency card renders for every discipline and navigation buttons call onOpenHash', () => {
  for (const discipline of ENGINEERING_DISCIPLINES) {
    const calls: string[] = [];
    const ui = render(
      <CompetencyObjectivesCard language="en" disciplineId={discipline.id} onOpenHash={(hash) => calls.push(hash)} />,
    );
    assert.ok(ui.getByTestId(`competency-objectives-${discipline.id}`), discipline.id);
    for (const objective of competencyObjectivesForDiscipline(discipline.id)) {
      assert.ok(ui.getByTestId(`competency-objective-${objective.id}`));
    }
    cleanup();
  }
  const calls: string[] = [];
  const ui = render(<CompetencyObjectivesCard language="ar" disciplineId="conventional_ndt" onOpenHash={(hash) => calls.push(hash)} />);
  const buttons = ui.getByTestId('competency-objectives-conventional_ndt').querySelectorAll('li button');
  assert.ok(buttons.length >= 6);
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[1]);
  fireEvent.click(buttons[buttons.length - 1]);
  assert.equal(calls.length, 3);
  for (const hash of calls) assert.ok(hash.startsWith('#academy/'), hash);
  assert.equal(ui.getByTestId('competency-objectives-conventional_ndt').getAttribute('dir'), 'rtl');
  cleanup();
});
