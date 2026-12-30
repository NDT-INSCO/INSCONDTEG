import React from 'react';
import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { CASE_CYCLE_STAGES, INTEGRATED_CASES } from '../src/data/competencyFramework';
import {
  CASE_REPORT_ID,
  CASE_REPORT_LIMITS,
  CASE_REPORT_SCHEMA,
  buildCaseReport,
  caseReportSummary,
  caseReportToJson,
  renderCaseReportText,
  validateCaseReport,
} from '../src/data/caseReport';
import { CASE_DECISION_MIN_LENGTH, saveCaseDecision, clearAllCaseDecisions, readCaseDecisions } from '../src/data/caseDecisionLog';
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
const RATIONALE =
  'أختار قياس سماكة لأن الطلب قياس لا تقييم قبول، وقرار القبول يحتاج الكود وإصداره وسياق الخدمة ويتخذه مختص مؤهل.';

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  clearAllCaseDecisions();
});

/* ------------------------------------------------------------------ */
/* التقرير                                                             */
/* ------------------------------------------------------------------ */

test('the case report module validates against the live case book', () => {
  assert.deepEqual(validateCaseReport(), []);
});

test('an empty case builds an honest empty report and never invents recorded stages', () => {
  const report = buildCaseReport(CASE_ID, {})!;
  assert.equal(report.id, CASE_REPORT_ID);
  assert.equal(report.schema, CASE_REPORT_SCHEMA);
  assert.equal(report.status, 'empty');
  assert.equal(report.recordedStages, 0);
  assert.equal(report.totalStages, CASE_CYCLE_STAGES.length);
  assert.equal(report.stages.length, CASE_CYCLE_STAGES.length);
  assert.ok(report.stages.every((stage) => !stage.recorded && stage.rationale === ''));
  const text = renderCaseReportText(report, 'en');
  assert.match(text, /No documented decision for this stage yet/);
  assert.match(text, /Completeness: 0 of/);
  assert.equal(buildCaseReport('case-does-not-exist', {}), null);
});

test('recorded decisions flow into the report with their documentation items', () => {
  clearAllCaseDecisions();
  const item = INTEGRATED_CASES[0];
  saveCaseDecision(item.id, item.stages[0].stageId, RATIONALE, [0, 1]);
  saveCaseDecision(item.id, item.stages[1].stageId, RATIONALE, [2]);
  const report = buildCaseReport(item.id, readCaseDecisions())!;
  assert.equal(report.status, 'partial');
  assert.equal(report.recordedStages, 2);
  assert.equal(report.stages[0].recorded, true);
  assert.equal(report.stages[0].rationale, RATIONALE);
  assert.deepEqual(report.stages[0].documentationEn, [item.documentationEn[0], item.documentationEn[1]]);
  assert.ok(report.stages[0].recordedAt.length > 0);
  assert.equal(report.stages[4].recorded, false);

  const text = renderCaseReportText(report, 'en');
  assert.match(text, new RegExp(`Rationale: ${RATIONALE.slice(0, 20)}`));
  assert.match(text, /Completeness: 2 of/);
  assert.match(text, /unaudited/i);

  const arabic = renderCaseReportText(report, 'ar');
  assert.match(arabic, /سبب القرار/);
  assert.match(arabic, /الاكتمال: 2 من/);
  assert.match(arabic, /بنود التوثيق المرفقة/);
});

test('a fully documented case is reported complete and the summary counts it', () => {
  clearAllCaseDecisions();
  const item = INTEGRATED_CASES[1];
  for (const stage of item.stages) saveCaseDecision(item.id, stage.stageId, RATIONALE, [0]);
  const report = buildCaseReport(item.id, readCaseDecisions())!;
  assert.equal(report.status, 'complete');
  assert.equal(report.recordedStages, report.totalStages);

  const summary = caseReportSummary();
  assert.equal(summary.cases.length, INTEGRATED_CASES.length);
  assert.equal(summary.casesComplete, 1);
  assert.equal(summary.totalStages, INTEGRATED_CASES.reduce((sum, entry) => sum + entry.stages.length, 0));
  const completed = summary.cases.find((entry) => entry.caseId === item.id);
  assert.equal(completed?.status, 'complete');
});

test('the JSON export is parseable, bilingual on limits and free of identity or score fields', () => {
  clearAllCaseDecisions();
  const item = INTEGRATED_CASES[0];
  saveCaseDecision(item.id, item.stages[0].stageId, RATIONALE, [0]);
  const report = buildCaseReport(item.id, readCaseDecisions())!;
  const parsed = JSON.parse(caseReportToJson(report)) as Record<string, unknown>;
  assert.equal(parsed.id, CASE_REPORT_ID);
  assert.equal(parsed.schema, CASE_REPORT_SCHEMA);
  assert.ok(Array.isArray(parsed.stages));
  assert.equal((parsed.stages as unknown[]).length, CASE_CYCLE_STAGES.length);
  const limits = parsed.limits as { ar: string; en: string };
  assert.match(limits.ar, FIELD_EXPERIENCE_DENIAL);
  assert.match(limits.en, FIELD_EXPERIENCE_DENIAL_EN);
  const collectKeys = (value: unknown, keys: string[] = []): string[] => {
    if (Array.isArray(value)) {
      for (const entry of value) collectKeys(entry, keys);
    } else if (value && typeof value === 'object') {
      for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
        keys.push(key);
        collectKeys(entry, keys);
      }
    }
    return keys;
  };
  const keys = collectKeys(parsed);
  for (const forbidden of ['candidate', 'assessor', 'score', 'grade', 'passed', 'studentName', 'result']) {
    assert.ok(!keys.includes(forbidden), `JSON must not carry a ${forbidden} field`);
  }
});

test('report limits deny field experience, separate the two systems and carry no numbers', () => {
  assert.match(CASE_REPORT_LIMITS.ar, FIELD_EXPERIENCE_DENIAL);
  assert.match(CASE_REPORT_LIMITS.en, FIELD_EXPERIENCE_DENIAL_EN);
  assert.match(CASE_REPORT_LIMITS.ar, /ISO 9712/);
  assert.match(CASE_REPORT_LIMITS.ar, /SNT-TC-1A/);
  assert.match(CASE_REPORT_LIMITS.ar, /غير مُدقَّق|غير مدقق/);
  assert.match(CASE_REPORT_LIMITS.en, /unaudited/i);
  assert.ok(!NUMERIC_LIMIT_PATTERN.test(CASE_REPORT_LIMITS.ar) && !NUMERIC_LIMIT_PATTERN.test(CASE_REPORT_LIMITS.en));
  // The rendered text must always end with the limits block.
  const report = buildCaseReport(CASE_ID, {})!;
  const textEn = renderCaseReportText(report, 'en');
  const textAr = renderCaseReportText(report, 'ar');
  assert.ok(textEn.includes(CASE_REPORT_LIMITS.en));
  assert.ok(textAr.includes(CASE_REPORT_LIMITS.ar));
});

test('the coverage matrix keeps the report as a delivered local output and the assessor gate planned', () => {
  const row = ACADEMY_COVERAGE_MATRIX.find((candidate) => candidate.id === 'asm-integrated-cases');
  assert.ok(row);
  assert.ok(row!.resources.some((resource) => resource.kind === 'path' && resource.id === 'case-report' && resource.status === 'existing'));
  assert.ok(row!.resources.some((resource) => resource.status === 'planned' && resource.id === 'case-request-to-report'));
  assert.ok(row!.resources.some((resource) => resource.status === 'planned' && resource.id === 'case-assessor-review'));
});

/* ------------------------------------------------------------------ */
/* الواجهة                                                             */
/* ------------------------------------------------------------------ */

test('the case book generates a report preview from recorded decisions', () => {
  clearAllCaseDecisions();
  const ui = render(<IntegratedCaseBookView language="en" />);
  const item = INTEGRATED_CASES[0];
  assert.equal(ui.queryByTestId(`case-report-preview-${item.id}`), null);

  // Empty report is still honest and states the pending stages.
  fireEvent.click(ui.getByTestId(`case-report-build-${item.id}`));
  assert.match(ui.getByTestId(`case-report-preview-${item.id}`).textContent || '', /Completeness: 0 of/);
  assert.match(ui.getByTestId(`case-report-preview-${item.id}`).textContent || '', /No documented decision/);

  // Record one decision, regenerate and confirm it appears in the preview.
  fireEvent.click(ui.getByTestId(`case-decision-start-${item.id}-${item.stages[0].stageId}`));
  fireEvent.change(ui.getByTestId(`case-decision-input-${item.id}-${item.stages[0].stageId}`), { target: { value: RATIONALE } });
  fireEvent.click(ui.getByTestId(`case-decision-doc-${item.id}-${item.stages[0].stageId}-0`));
  fireEvent.click(ui.getByTestId(`case-decision-save-${item.id}-${item.stages[0].stageId}`));
  fireEvent.click(ui.getByTestId(`case-report-build-${item.id}`));
  const preview = ui.getByTestId(`case-report-preview-${item.id}`).textContent || '';
  assert.match(preview, /Completeness: 1 of/);
  assert.ok(preview.includes(RATIONALE));
  assert.match(ui.getByTestId('case-report-status').textContent || '', /educational, unaudited/);
  assert.match(ui.getByTestId(`case-report-tools-${item.id}`).textContent || '', FIELD_EXPERIENCE_DENIAL_EN);
});

test('exporting the report writes an anchor and never throws in a headless DOM', () => {
  clearAllCaseDecisions();
  const created: { href?: string; download?: string }[] = [];
  const originalCreate = URL.createObjectURL;
  const originalRevoke = URL.revokeObjectURL;
  const originalClick = dom.window.HTMLAnchorElement.prototype.click;
  (URL as unknown as { createObjectURL: (blob: Blob) => string }).createObjectURL = () => 'blob:mock';
  (URL as unknown as { revokeObjectURL: (url: string) => void }).revokeObjectURL = () => undefined;
  dom.window.HTMLAnchorElement.prototype.click = function click(this: HTMLAnchorElement) {
    created.push({ href: this.href, download: this.download });
  };

  try {
    const ui = render(<IntegratedCaseBookView language="en" />);
    const item = INTEGRATED_CASES[0];
    fireEvent.click(ui.getByTestId(`case-report-build-${item.id}`));
    fireEvent.click(ui.getByTestId(`case-report-download-text-${item.id}`));
    fireEvent.click(ui.getByTestId(`case-report-download-json-${item.id}`));
    assert.equal(created.length, 2);
    assert.ok(created[0].download?.endsWith('.txt'));
    assert.ok(created[1].download?.endsWith('.json'));
    assert.match(ui.getByTestId('case-report-status').textContent || '', /Report exported/);
  } finally {
    URL.createObjectURL = originalCreate;
    URL.revokeObjectURL = originalRevoke;
    dom.window.HTMLAnchorElement.prototype.click = originalClick;
  }
});

test('the report stays readable in Arabic and keeps the decision prompt text', () => {
  clearAllCaseDecisions();
  const item = INTEGRATED_CASES[0];
  saveCaseDecision(item.id, item.stages[0].stageId, RATIONALE, [0]);
  const ui = render(<IntegratedCaseBookView language="ar" />);
  fireEvent.click(ui.getByTestId(`case-report-build-${item.id}`));
  const preview = ui.getByTestId(`case-report-preview-${item.id}`).textContent || '';
  assert.match(preview, /تقرير حالة تعليمي/);
  assert.match(preview, /نقطة القرار/);
  assert.match(preview, /الحدود/);
  assert.ok(preview.length > 0);
  assert.match(preview, /سبب القرار/);
  assert.ok(CASE_DECISION_MIN_LENGTH > 0);
});
