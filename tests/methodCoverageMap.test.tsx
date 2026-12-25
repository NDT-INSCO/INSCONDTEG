/**
 * خريطة تعميق تغطية الطرق — integrity tests (المرحلة 3).
 *
 * تتحقق هذه الاختبارات من أن:
 * 1) الخريطة تغطي صفوف الطرق الخمس عشرة في مصفوفة التغطية بلا زيادة ولا نقصان.
 * 2) حالة كل طريقة تعكس صف المصفوفة — لا ادعاء تغطية أعلى من الحقيقة.
 * 3) كل مورد مرتبط (كتاب/صفحة، درس، محاكي، اختبار، مهمة عملية) موجود فعلاً.
 * 4) لكل طريقة قائمة مرجع واحد (canonical) بالضبط، والناقصتان تعلنان ذلك بصدق.
 * 5) الصفحات المحجوزة تُربط بوسم بوابتها ولا يُدَّعى حظر على صفحة غير محجوزة.
 * 6) لا حدود قبول رقمية في أي نص، والواجهة تعرض البطاقات ووسوم الحظر باللغتين.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

import {
  METHOD_COVERAGE_MAP,
  METHOD_COVERAGE_MAP_ID,
  METHOD_COVERAGE_MAP_LIMITS,
  methodCoverageById,
  methodCoverageSummary,
  validateMethodCoverageMap,
} from '../src/data/methodCoverageMap';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import { ACADEMIC_REVIEW_REGISTER, reviewEntryFor } from '../src/data/academicReviewRegister';
import { loadNdtTextbook } from '../src/data/ndeTextbookLibrary';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from '../src/data/ndeEd';
import { KNOWLEDGE_LESSONS } from '../src/data/academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from '../src/data/lessonSimulatorMap';
import { PRACTICAL_TASKS } from '../src/data/practicalAssessment';

class MemoryStorage {
  private store = new Map<string, string>();
  getItem(key: string) { return this.store.has(key) ? this.store.get(key)! : null; }
  setItem(key: string, value: string) { this.store.set(key, String(value)); }
  removeItem(key: string) { this.store.delete(key); }
  clear() { this.store.clear(); }
  key(index: number) { return [...this.store.keys()][index] ?? null; }
  get length() { return this.store.size; }
}

const storage = new MemoryStorage();
const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/#academy', pretendToBeVisual: true });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: storage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  IS_REACT_ACT_ENVIRONMENT: true,
});

const { MethodCoverageMapView } = await import('../src/components/academy/MethodCoverageMapView');
const { render, cleanup } = await import('@testing-library/react');

test('the method coverage map passes its own structural validator', () => {
  assert.deepEqual(validateMethodCoverageMap(), []);
});

test('fifteen entries match the fifteen matrix method rows exactly', () => {
  const rowIds = new Set(
    ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === 'methods' || row.track === 'advanced-methods').map((row) => row.id),
  );
  assert.equal(METHOD_COVERAGE_MAP.length, 15);
  assert.equal(rowIds.size, 15);
  for (const entry of METHOD_COVERAGE_MAP) assert.ok(rowIds.has(entry.id), `${entry.id} is not a matrix method row`);
  for (const rowId of rowIds) assert.ok(methodCoverageById(rowId), `missing entry for ${rowId}`);
  // The matrix must record the map itself as an existing resource on every method row.
  for (const row of ACADEMY_COVERAGE_MATRIX.filter((item) => item.track === 'methods' || item.track === 'advanced-methods')) {
    assert.ok(
      row.resources.some((resource) => resource.kind === 'path' && resource.id === METHOD_COVERAGE_MAP_ID && resource.status === 'existing'),
      `${row.id} must link the method coverage map as an existing resource`,
    );
  }
});

test('every entry status mirrors its matrix row — no method claims more coverage than the matrix', () => {
  for (const entry of METHOD_COVERAGE_MAP) {
    const row = ACADEMY_COVERAGE_MATRIX.find((item) => item.id === entry.id)!;
    assert.equal(entry.status, row.status, `${entry.id}: map must not diverge from matrix status`);
  }
  // The two honestly-missing methods stay missing and claim nothing.
  for (const id of ['adv-acfm', 'adv-strain-gauge']) {
    const entry = methodCoverageById(id)!;
    assert.equal(entry.status, 'missing');
    assert.equal(entry.studyPath.length, 0, `${id} must not claim existing study resources`);
    assert.equal(entry.coveredAr.length, 0);
    assert.ok(entry.guidanceAr && entry.guidanceAr.length > 40, `${id} must give honest guidance`);
  }
});

test('every book link resolves to a real volume and a real page', async () => {
  const books = new Map<string, Awaited<ReturnType<typeof loadNdtTextbook>>>();
  let checked = 0;
  for (const entry of METHOD_COVERAGE_MAP) {
    for (const link of entry.studyPath) {
      if (link.kind !== 'book') continue;
      if (!books.has(link.id)) books.set(link.id, await loadNdtTextbook(link.id));
      if (link.pageNumber !== undefined) {
        const page = books.get(link.id)!.pages.find((item) => item.pageNumber === link.pageNumber);
        assert.ok(page, `${entry.id}: ${link.id} has no page ${link.pageNumber}`);
      }
      checked += 1;
    }
  }
  assert.ok(checked >= 30, 'the map should link the real book library extensively');
});

test('every non-book link resolves to a real lesson, simulator, quiz or practical task', () => {
  const ndeEdIds = new Set([...NDE_ED_LESSONS.map((lesson) => lesson.id), ...NDE_ED_COURSES.map((course) => course.id)]);
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const practicalIds = new Set(PRACTICAL_TASKS.map((task) => task.id));
  for (const entry of METHOD_COVERAGE_MAP) {
    for (const link of entry.studyPath) {
      const where = `${entry.id} → ${link.kind}:${link.id}`;
      if (link.kind === 'nde-ed') assert.ok(ndeEdIds.has(link.id), where);
      if (link.kind === 'knowledge') assert.ok(knowledgeIds.has(link.id), where);
      if (link.kind === 'simulator') assert.ok(simulatorIds.has(link.id), where);
      if (link.kind === 'practical') assert.ok(practicalIds.has(link.id), where);
      if (link.kind === 'quiz') {
        const [scope, id] = link.id.split(':');
        assert.ok(scope && id, where);
        if (scope === 'knowledge') assert.ok(knowledgeIds.has(id), where);
        else if (scope === 'nde_ed') assert.ok(ndeEdIds.has(id), where);
        else assert.fail(`${where}: unknown quiz scope`);
      }
    }
  }
});

test('each covered method names exactly one canonical reference', () => {
  for (const entry of METHOD_COVERAGE_MAP) {
    const canonical = entry.studyPath.filter((link) => link.canonical);
    if (entry.status === 'partial') {
      assert.equal(canonical.length, 1, `${entry.id} must have exactly one canonical reference`);
      assert.ok(entry.coveredAr.length >= 1, `${entry.id} must state what it covers`);
      assert.ok(entry.gapsAr.length >= 1, `${entry.id} must declare its gaps`);
    } else {
      assert.equal(canonical.length, 0, `${entry.id}: a missing method must not name a canonical reference`);
    }
  }
});

test('gated acceptance pages carry their register badge and only real gates are named', () => {
  let gatedLinks = 0;
  const registerIds = new Set(ACADEMIC_REVIEW_REGISTER.map((entry) => entry.id));
  for (const entry of METHOD_COVERAGE_MAP) {
    for (const link of entry.studyPath) {
      if (link.kind !== 'book' || link.pageNumber === undefined) continue;
      const registerEntry = reviewEntryFor(link.id, link.pageNumber);
      if (registerEntry) {
        assert.equal(link.gatedRegisterId, registerEntry.id, `${entry.id}: gated page must carry ${registerEntry.id}`);
        gatedLinks += 1;
      } else {
        assert.equal(link.gatedRegisterId, undefined, `${entry.id}: ungated page must not claim a gate`);
      }
    }
    for (const gateId of entry.gateIds) {
      assert.ok(registerIds.has(gateId), `${entry.id}: unknown gate ${gateId}`);
      assert.ok(
        entry.studyPath.some((link) => link.gatedRegisterId === gateId),
        `${entry.id}: gate ${gateId} must appear as a badge on a real link`,
      );
    }
  }
  // الست التقليدية كلها تحمل بوابة قبول موسومة.
  assert.ok(gatedLinks >= 6, 'all six conventional acceptance pages must be linked with their gate badge');
});

test('no text in the map carries an acceptance-limit-like number', () => {
  const bannedNumbers = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;
  const texts: string[] = [METHOD_COVERAGE_MAP_LIMITS.ar, METHOD_COVERAGE_MAP_LIMITS.en];
  for (const entry of METHOD_COVERAGE_MAP) {
    texts.push(entry.nameAr, entry.nameEn, entry.scopeAr, entry.scopeEn, entry.limitsAr, entry.limitsEn);
    texts.push(...entry.coveredAr, ...entry.coveredEn, ...entry.gapsAr, ...entry.gapsEn);
    if (entry.guidanceAr) texts.push(entry.guidanceAr);
    if (entry.guidanceEn) texts.push(entry.guidanceEn);
    for (const source of entry.sources) texts.push(source.ref);
    for (const link of entry.studyPath) texts.push(link.labelAr, link.labelEn);
  }
  for (const text of texts) {
    assert.ok(!bannedNumbers.test(text), `acceptance-like number found in: ${text.slice(0, 60)}…`);
  }
});

test('coverage summary counts what the data declares', () => {
  const summary = methodCoverageSummary();
  assert.equal(summary.total, 15);
  assert.equal(summary.conventional, 6);
  assert.equal(summary.advanced, 9);
  assert.equal(summary.partial, 13);
  assert.equal(summary.missing, 2);
  assert.ok(summary.existingLinks >= 100, 'the map must link existing resources extensively');
  assert.ok(summary.declaredGaps >= 40, 'gaps must stay visible and numerous, never hidden');
});

test('the view renders fifteen method cards with statuses, gates and honest missing guidance in Arabic', () => {
  const ui = render(<MethodCoverageMapView language="ar" />);
  const text = ui.container.textContent || '';
  assert.ok(ui.getByTestId('method-coverage-map'));
  assert.ok(ui.getByTestId('method-coverage-limits'));
  assert.match(text, /قرارات القبول تُقرأ من الكود وإصداره/);
  for (const entry of METHOD_COVERAGE_MAP) {
    assert.ok(ui.getByTestId(`method-coverage-${entry.id}`), `${entry.id} must render`);
    assert.ok(text.includes(entry.nameAr), `${entry.id} Arabic name missing`);
    assert.ok(ui.getByTestId(`method-status-${entry.id}`));
  }
  assert.ok(ui.getAllByTestId('method-gated-link').length >= 6, 'gated acceptance pages must render their block badge');
  assert.ok(ui.getByTestId('method-guidance-adv-acfm'), 'ACFM must render its honest guidance');
  assert.ok(ui.getByTestId('method-guidance-adv-strain-gauge'), 'strain gauge must render its honest guidance');
  assert.ok(text.includes('محجوز للمراجعة الفنية'));
  cleanup();
});

test('the view renders in English without Arabic fallbacks in the card headers', () => {
  const ui = render(<MethodCoverageMapView language="en" />);
  const text = ui.container.textContent || '';
  assert.ok(text.includes('Coverage map of the fifteen inspection methods'));
  assert.ok(text.includes('review-blocked'));
  assert.ok(text.includes('What to do now:'));
  assert.ok(!/الفجوات المعلنة/.test(text), 'English card headers must not fall back to Arabic');
  for (const entry of METHOD_COVERAGE_MAP) {
    assert.ok(text.includes(entry.nameEn), `${entry.id} English name missing`);
  }
  cleanup();
});

test('study-path buttons call the host openers with real targets', () => {
  const opened: string[] = [];
  const ui = render(
    <MethodCoverageMapView
      language="en"
      onOpenTextbook={(bookId, pageNumber) => opened.push(`book:${bookId}#${pageNumber}`)}
      onOpenCourse={(courseId) => opened.push(`course:${courseId}`)}
      onOpenPractical={(taskId) => opened.push(`practical:${taskId}`)}
    />,
  );
  const vtCard = ui.getByTestId('method-coverage-mtd-vt');
  const buttons = vtCard.querySelectorAll('button');
  assert.ok(buttons.length >= 10, 'VT card should expose its full study path');
  buttons[0].click();
  buttons[buttons.length - 1].click();
  assert.ok(opened.length >= 2);
  assert.ok(opened.some((item) => item.startsWith('course:') || item.startsWith('book:')));
  assert.ok(opened.some((item) => item.startsWith('practical:')));
  cleanup();
});
