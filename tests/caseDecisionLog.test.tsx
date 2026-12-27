import React from 'react';
import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { INTEGRATED_CASES, CASE_CYCLE_STAGES } from '../src/data/competencyFramework';
import {
  CASE_DECISION_KEY,
  CASE_DECISION_LIMITS,
  CASE_DECISION_MAX_ENTRIES,
  CASE_DECISION_MIN_LENGTH,
  CASE_DECISION_LOG_ID,
  CASE_STAGE_ORDER,
  caseDecisionKey,
  clearAllCaseDecisions,
  clearCaseDecision,
  readCaseDecisions,
  saveCaseDecision,
  summariseCaseDecisions,
  validateCaseDecisionInput,
  validateCaseDecisionLog,
} from '../src/data/caseDecisionLog';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import { IntegratedCaseBookView } from '../src/components/academy/IntegratedCaseBookView';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/#academy/learn/knowledge' });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
});

const { render, fireEvent, cleanup } = await import('@testing-library/react');

const FIELD_EXPERIENCE_DENIAL = /ليس[ت]?\s+إثبات خبرة/;
const FIELD_EXPERIENCE_DENIAL_EN = /not proof of field experience/i;
const NUMERIC_LIMIT_PATTERN = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;

const CASE_ID = INTEGRATED_CASES[0].id;
const STAGE_ID = CASE_CYCLE_STAGES[0].id;
const LONG_RATIONALE =
  'أختار قياس سماكة لأن الطلب قياس لا تقييم قبول، وقرار القبول يحتاج الكود وإصداره وسياق الخدمة ويتخذه مختص مؤهل.';

beforeEach(() => {
  localStorage.clear();
});
afterEach(() => {
  cleanup();
  clearAllCaseDecisions();
});

/* ------------------------------------------------------------------ */
/* البيانات                                                            */
/* ------------------------------------------------------------------ */

test('the decision log module validates against the live case book', () => {
  assert.deepEqual(validateCaseDecisionLog(), []);
  assert.equal(CASE_STAGE_ORDER.length, 5);
  assert.deepEqual(CASE_STAGE_ORDER, CASE_CYCLE_STAGES.map((stage) => stage.id));
  for (const item of INTEGRATED_CASES) {
    assert.deepEqual(item.stages.map((stage) => stage.stageId), CASE_STAGE_ORDER, `${item.id}: fixed stage order`);
    assert.ok(item.documentationAr.length > 0 && item.documentationEn.length > 0, `${item.id}: documentation items`);
  }
});

test('input validation rejects unknown cases, unknown stages, thin rationales and bad documents', () => {
  const unknownCase = validateCaseDecisionInput('case-does-not-exist', STAGE_ID, LONG_RATIONALE, [0]);
  assert.equal(unknownCase[0].field, 'case');
  assert.ok(unknownCase[0].messageAr.trim() && unknownCase[0].messageEn.trim());

  const unknownStage = validateCaseDecisionInput(CASE_ID, 'closeout', LONG_RATIONALE, [0]);
  assert.equal(unknownStage[0].field, 'stage');

  const thin = validateCaseDecisionInput(CASE_ID, STAGE_ID, 'قصير', [0]);
  assert.equal(thin[0].field, 'rationale');
  assert.ok(LONG_RATIONALE.length >= CASE_DECISION_MIN_LENGTH, 'the shared rationale must exceed the UX minimum');

  const noDocs = validateCaseDecisionInput(CASE_ID, STAGE_ID, LONG_RATIONALE, []);
  assert.equal(noDocs[0].field, 'documents');

  const outOfRange = validateCaseDecisionInput(CASE_ID, STAGE_ID, LONG_RATIONALE, [99]);
  assert.equal(outOfRange[0].field, 'documents');

  assert.deepEqual(validateCaseDecisionInput(CASE_ID, STAGE_ID, LONG_RATIONALE, [0]), []);
});

test('saving, reading and clearing a decision round-trips through local storage', () => {
  clearAllCaseDecisions();
  const saved = saveCaseDecision(CASE_ID, STAGE_ID, `  ${LONG_RATIONALE}  `, [1, 0, 0]);
  assert.equal(saved.ok, true);
  if (!saved.ok) return;
  assert.equal(saved.record.rationale, LONG_RATIONALE.trim());
  assert.deepEqual(saved.record.documentIndexes, [0, 1], 'document indexes are unique and sorted');

  const stored = readCaseDecisions();
  assert.equal(Object.keys(stored).length, 1);
  assert.ok(localStorage.getItem(CASE_DECISION_KEY), 'the log must persist locally');
  assert.equal(stored[caseDecisionKey(CASE_ID, STAGE_ID)].stageId, STAGE_ID);

  const afterClear = clearCaseDecision(CASE_ID, STAGE_ID);
  assert.equal(Object.keys(afterClear).length, 0);
  assert.equal(Object.keys(readCaseDecisions()).length, 0);
});

test('a rejected save writes nothing to the log', () => {
  clearAllCaseDecisions();
  const rejected = saveCaseDecision(CASE_ID, STAGE_ID, 'قصير', []);
  assert.equal(rejected.ok, false);
  if (rejected.ok) return;
  assert.ok(rejected.problems.length >= 2);
  assert.equal(Object.keys(readCaseDecisions()).length, 0);
});

test('completeness is measured per case and overall, never as a technical score', () => {
  clearAllCaseDecisions();
  const item = INTEGRATED_CASES[0];
  for (const stage of item.stages) {
    const result = saveCaseDecision(item.id, stage.stageId, LONG_RATIONALE, [0]);
    assert.equal(result.ok, true);
  }
  const summary = summariseCaseDecisions();
  assert.equal(summary.totalStages, INTEGRATED_CASES.reduce((sum, entry) => sum + entry.stages.length, 0));
  assert.equal(summary.stagesRecorded, item.stages.length);
  assert.equal(summary.casesCompleted, 1);
  const perCase = summary.perCase.find((entry) => entry.caseId === item.id);
  assert.ok(perCase?.complete);
  assert.equal(summary.perCase.length, INTEGRATED_CASES.length);
  // No score field exists: the module reports completeness only.
  assert.equal(Object.keys(summary).sort().join(','), 'casesCompleted,perCase,stagesRecorded,totalStages');
});

test('malformed or foreign storage never throws and is sanitised on read', () => {
  localStorage.setItem(CASE_DECISION_KEY, '{not json');
  assert.deepEqual(readCaseDecisions(), {});

  localStorage.setItem(
    CASE_DECISION_KEY,
    JSON.stringify({
      'case-does-not-exist::request': { caseId: 'case-does-not-exist', stageId: 'request', rationale: LONG_RATIONALE, documentIndexes: [0], recordedAt: '' },
      [`${CASE_ID}::request`]: { caseId: CASE_ID, stageId: 'request', rationale: LONG_RATIONALE, documentIndexes: [0, 42], recordedAt: '2026-01-01T00:00:00.000Z' },
      [`${CASE_ID}::closeout`]: { caseId: CASE_ID, stageId: 'closeout', rationale: LONG_RATIONALE, documentIndexes: [0], recordedAt: '' },
    })
  );
  const sanitised = readCaseDecisions();
  assert.equal(Object.keys(sanitised).length, 1);
  assert.deepEqual(sanitised[caseDecisionKey(CASE_ID, 'request')].documentIndexes, [0], 'out-of-range documents are dropped');
});

test('the log stays capped so it cannot grow without bound', () => {
  clearAllCaseDecisions();
  const seeded: Record<string, unknown> = {};
  for (let index = 0; index < CASE_DECISION_MAX_ENTRIES; index += 1) {
    const caseItem = INTEGRATED_CASES[index % INTEGRATED_CASES.length];
    const stage = caseItem.stages[index % caseItem.stages.length];
    seeded[`${caseItem.id}::${stage.stageId}`] = {
      caseId: caseItem.id,
      stageId: stage.stageId,
      rationale: `${LONG_RATIONALE} ${index}`,
      documentIndexes: [0],
      recordedAt: new Date(2026, 0, 1, 0, 0, index).toISOString(),
    };
  }
  localStorage.setItem(CASE_DECISION_KEY, JSON.stringify(seeded));
  saveCaseDecision(CASE_ID, STAGE_ID, LONG_RATIONALE, [0]);
  const stored = JSON.parse(localStorage.getItem(CASE_DECISION_KEY) || '{}') as Record<string, unknown>;
  assert.ok(Object.keys(stored).length <= CASE_DECISION_MAX_ENTRIES);
});

/* ------------------------------------------------------------------ */
/* الضوابط                                                             */
/* ------------------------------------------------------------------ */

test('decision-log limits deny field experience, separate the two systems and carry no numbers', () => {
  assert.match(CASE_DECISION_LIMITS.ar, FIELD_EXPERIENCE_DENIAL);
  assert.match(CASE_DECISION_LIMITS.en, FIELD_EXPERIENCE_DENIAL_EN);
  assert.match(CASE_DECISION_LIMITS.ar, /ISO 9712/);
  assert.match(CASE_DECISION_LIMITS.ar, /SNT-TC-1A/);
  assert.match(CASE_DECISION_LIMITS.en, /two separate systems/i);
  assert.ok(!NUMERIC_LIMIT_PATTERN.test(CASE_DECISION_LIMITS.ar) && !NUMERIC_LIMIT_PATTERN.test(CASE_DECISION_LIMITS.en));
});

test('the coverage matrix row records the decision log as an existing resource and keeps the gate planned', () => {
  const row = ACADEMY_COVERAGE_MATRIX.find((candidate) => candidate.id === 'asm-integrated-cases');
  assert.ok(row);
  assert.equal(row!.status, 'partial');
  assert.ok(row!.resources.some((resource) => resource.kind === 'path' && resource.id === CASE_DECISION_LOG_ID && resource.status === 'existing'));
  assert.ok(row!.resources.some((resource) => resource.status === 'planned' && resource.id === 'case-request-to-report'));
  assert.ok(row!.gapAr.includes('case-request-to-report') && row!.gapEn.includes('case-request-to-report'));
});

/* ------------------------------------------------------------------ */
/* الواجهة                                                             */
/* ------------------------------------------------------------------ */

test('the case book shows decision progress before anything is recorded', () => {
  clearAllCaseDecisions();
  const ui = render(<IntegratedCaseBookView language="en" />);
  assert.ok(ui.getByTestId('case-book-decisions-count').textContent?.includes('Documented decisions: 0/'));
  assert.ok(ui.getByTestId('case-decision-limits').textContent?.match(FIELD_EXPERIENCE_DENIAL_EN));
  for (const item of INTEGRATED_CASES) {
    assert.ok(ui.getByTestId(`case-decision-progress-${item.id}`).textContent?.includes(`0/${item.stages.length}`));
    assert.equal(ui.getByTestId(`case-decision-state-${item.id}-${item.stages[0].stageId}`).textContent, 'Decision pending');
  }
});

test('a decision is recorded through the form and the counters follow', () => {
  clearAllCaseDecisions();
  const ui = render(<IntegratedCaseBookView language="en" />);
  const item = INTEGRATED_CASES[0];
  const stage = item.stages[0];

  fireEvent.click(ui.getByTestId(`case-decision-start-${item.id}-${stage.stageId}`));
  // Saving with an empty rationale surfaces the validation message and records nothing.
  fireEvent.click(ui.getByTestId(`case-decision-save-${item.id}-${stage.stageId}`));
  assert.ok(ui.getByTestId(`case-decision-error-${item.id}-${stage.stageId}`).textContent?.length);

  fireEvent.change(ui.getByTestId(`case-decision-input-${item.id}-${stage.stageId}`), { target: { value: LONG_RATIONALE } });
  fireEvent.click(ui.getByTestId(`case-decision-doc-${item.id}-${stage.stageId}-0`));
  fireEvent.click(ui.getByTestId(`case-decision-save-${item.id}-${stage.stageId}`));

  assert.equal(ui.getByTestId(`case-decision-state-${item.id}-${stage.stageId}`).textContent, 'Decision recorded');
  assert.ok(ui.getByTestId(`case-decision-record-${item.id}-${stage.stageId}`).textContent?.includes(LONG_RATIONALE));
  assert.ok(ui.getByTestId(`case-decision-progress-${item.id}`).textContent?.includes(`1/${item.stages.length}`));
  assert.ok(ui.getByTestId('case-book-decisions-count').textContent?.includes('1/'));
  assert.equal(Object.keys(readCaseDecisions()).length, 1);

  fireEvent.click(ui.getByTestId(`case-decision-clear-${item.id}-${stage.stageId}`));
  assert.equal(ui.getByTestId(`case-decision-state-${item.id}-${stage.stageId}`).textContent, 'Decision pending');
  assert.equal(Object.keys(readCaseDecisions()).length, 0);
});

test('the existing review toggle and reviewed counter keep working alongside decisions', () => {
  clearAllCaseDecisions();
  localStorage.removeItem('insco_case_book_reviewed_v1');
  const ui = render(<IntegratedCaseBookView language="ar" />);
  const item = INTEGRATED_CASES[0];
  assert.ok(ui.getByTestId('case-book-reviewed-count').textContent?.includes('الحالات المراجعة: 0/'));
  const toggle = ui.getByTestId(`case-review-toggle-${item.id}`);
  assert.equal(toggle.getAttribute('aria-pressed'), 'false');
  fireEvent.click(toggle);
  assert.equal(ui.getByTestId(`case-review-toggle-${item.id}`).getAttribute('aria-pressed'), 'true');
  assert.ok(ui.getByTestId('case-book-reviewed-count').textContent?.includes('1/'));
});
