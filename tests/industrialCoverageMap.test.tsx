/**
 * خريطة تعميق التخصصات الصناعية — integrity tests (المرحلة 3، الدفعة 2).
 *
 * تتحقق هذه الاختبارات من أن:
 * 1) الخريطة تغطي صفوف المسار الصناعي الخمسة في مصفوفة التغطية حرفياً.
 * 2) حالة كل تخصص ومعرّفه تعكس صف المصفوفة — بلا ادعاء تغطية أعلى.
 * 3) كل مورد مرتبط موجود فعلاً (كتب بصفحاتها، دروس، محاكيات، اختبارات، مهام).
 * 4) لكل تخصص مرجع واحد (canonical) بالضبط.
 * 5) الصفحات المحجوزة تُربط بوسم بوابتها ولا يُدَّعى حظر على غير محجوز.
 * 6) لا حدود قبول رقمية في أي نص، والبطاقة تُعرض باللغتين مع وسوم الحظر.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

import {
  INDUSTRIAL_COVERAGE_MAP,
  INDUSTRIAL_COVERAGE_MAP_ID,
  industrialCoverageForDiscipline,
  industrialCoverageSummary,
  validateIndustrialCoverageMap,
} from '../src/data/industrialCoverageMap';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import { ACADEMIC_REVIEW_REGISTER, reviewEntryFor } from '../src/data/academicReviewRegister';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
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

const { IndustrialCoverageCard } = await import('../src/components/academy/IndustrialCoverageCard');
const { render, cleanup } = await import('@testing-library/react');

test('the industrial coverage map passes its own structural validator', () => {
  assert.deepEqual(validateIndustrialCoverageMap(), []);
});

test('five entries match the five industrial matrix rows exactly', () => {
  const rows = ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === 'industrial');
  assert.equal(rows.length, 5);
  assert.equal(INDUSTRIAL_COVERAGE_MAP.length, 5);
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    const row = rows.find((item) => item.id === entry.id);
    assert.ok(row, `${entry.id} is not an industrial matrix row`);
    assert.equal(entry.status, row!.status, `${entry.id}: status must mirror the matrix`);
    assert.equal(entry.disciplineId, row!.disciplineId, `${entry.id}: discipline must mirror the matrix`);
    assert.ok(ENGINEERING_DISCIPLINES.some((discipline) => discipline.id === entry.disciplineId), `${entry.id}: unknown discipline`);
    assert.ok(
      row!.resources.some((resource) => resource.kind === 'path' && resource.id === INDUSTRIAL_COVERAGE_MAP_ID && resource.status === 'existing'),
      `${entry.id} row must record the map as an existing resource`,
    );
  }
  for (const row of rows) {
    assert.ok(INDUSTRIAL_COVERAGE_MAP.some((entry) => entry.id === row.id), `missing entry for ${row.id}`);
  }
});

test('every book link resolves to a real volume and a real page', async () => {
  const books = new Map<string, Awaited<ReturnType<typeof loadNdtTextbook>>>();
  let checked = 0;
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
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
  assert.ok(checked >= 20, 'the map should link the real book library extensively');
});

test('every non-book link resolves to a real lesson, simulator, quiz or practical task', () => {
  const ndeEdIds = new Set([...NDE_ED_LESSONS.map((lesson) => lesson.id), ...NDE_ED_COURSES.map((course) => course.id)]);
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const practicalIds = new Set(PRACTICAL_TASKS.map((task) => task.id));
  const quizModules = new Set<string>();
  for (const discipline of ENGINEERING_DISCIPLINES) {
    for (const level of discipline.levels) for (const module of level.modules) quizModules.add(module.id);
  }
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    for (const link of entry.studyPath) {
      const where = `${entry.id} → ${link.kind}:${link.id}`;
      if (link.kind === 'nde-ed') assert.ok(ndeEdIds.has(link.id), where);
      if (link.kind === 'knowledge') assert.ok(knowledgeIds.has(link.id), where);
      if (link.kind === 'simulator') assert.ok(simulatorIds.has(link.id), where);
      if (link.kind === 'practical') assert.ok(practicalIds.has(link.id), where);
      if (link.kind === 'quiz') {
        const [scope, id] = link.id.split(':');
        assert.ok(scope && id, where);
        if (scope === 'curriculum') assert.ok(quizModules.has(id), where);
        else if (scope === 'knowledge') assert.ok(knowledgeIds.has(id), where);
        else if (scope === 'nde_ed') assert.ok(ndeEdIds.has(id), where);
        else assert.fail(`${where}: unknown quiz scope`);
      }
    }
  }
});

test('each specialty names exactly one canonical reference and declares covered areas and gaps', () => {
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    const canonical = entry.studyPath.filter((link) => link.canonical);
    assert.equal(canonical.length, 1, `${entry.id} must have exactly one canonical reference`);
    assert.ok(entry.coveredAr.length >= 1 && entry.coveredAr.length === entry.coveredEn.length, `${entry.id}: covered areas required`);
    assert.ok(entry.gapsAr.length >= 1 && entry.gapsAr.length === entry.gapsEn.length, `${entry.id}: declared gaps required`);
    assert.ok(entry.limitsAr.trim() && entry.limitsEn.trim(), `${entry.id}: limits required`);
  }
});

test('gated pages carry their register badge and only real gates are claimed', () => {
  const registerIds = new Set(ACADEMIC_REVIEW_REGISTER.map((entry) => entry.id));
  let gatedLinks = 0;
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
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
      assert.ok(entry.studyPath.some((link) => link.gatedRegisterId === gateId), `${entry.id}: gate ${gateId} must badge a real link`);
    }
  }
  // بوابات اللحام وPWHT وAPI (بوابتان) والطلاء (بوابتان) موسومة.
  assert.ok(gatedLinks >= 6, 'the industrial gates must all be visibly badged');
});

test('no text in the map carries an acceptance-limit-like number', () => {
  const bannedNumbers = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    const texts: string[] = [
      entry.nameAr, entry.nameEn, entry.scopeAr, entry.scopeEn, entry.limitsAr, entry.limitsEn,
      ...entry.coveredAr, ...entry.coveredEn, ...entry.gapsAr, ...entry.gapsEn,
    ];
    for (const source of entry.sources) texts.push(source.ref);
    for (const link of entry.studyPath) texts.push(link.labelAr, link.labelEn);
    for (const text of texts) {
      assert.ok(!bannedNumbers.test(text), `${entry.id}: acceptance-like number in: ${text.slice(0, 60)}…`);
    }
  }
});

test('QA/QC limits separate ISO 9712 from ASNT SNT-TC-1A in both languages', () => {
  const entry = INDUSTRIAL_COVERAGE_MAP.find((item) => item.id === 'ind-qaqc')!;
  assert.match(entry.limitsAr, /ISO 9712/);
  assert.match(entry.limitsAr, /SNT-TC-1A/);
  assert.match(entry.limitsEn, /ISO 9712/);
  assert.match(entry.limitsEn, /SNT-TC-1A/);
});

test('coverage summary counts what the data declares', () => {
  const summary = industrialCoverageSummary();
  assert.equal(summary.total, 5);
  assert.ok(summary.existingLinks >= 45, 'the map must link existing resources extensively');
  assert.ok(summary.declaredGaps >= 15, 'gaps must stay visible, never hidden');
  assert.ok(summary.gatedReferences >= 6, 'gated references must be counted and visible');
});

test('the card renders for each of the five specialties in Arabic with gate badges and honest gaps', () => {
  for (const entry of INDUSTRIAL_COVERAGE_MAP) {
    const ui = render(<IndustrialCoverageCard language="ar" disciplineId={entry.disciplineId} onOpenHash={() => {}} />);
    const text = ui.container.textContent || '';
    assert.ok(ui.getByTestId(`industrial-coverage-${entry.disciplineId}`), `${entry.disciplineId} card must render`);
    assert.ok(text.includes(entry.scopeAr), `${entry.id} Arabic scope missing`);
    assert.ok(text.includes('الفجوات المعلنة'));
    assert.ok(text.includes('الشروط والحدود'));
    if (entry.gateIds.length > 0) {
      assert.ok(ui.getAllByTestId('industrial-gated-link').length >= entry.gateIds.length, `${entry.id}: gate badges missing`);
      assert.ok(text.includes('محجوز للمراجعة الفنية'));
    }
    cleanup();
  }
});

test('the card renders in English and stays silent for unmapped disciplines', () => {
  const ui = render(<IndustrialCoverageCard language="en" disciplineId="welding_inspection" onOpenHash={() => {}} />);
  const text = ui.container.textContent || '';
  assert.ok(text.includes('Deepening path — existing resources and declared gaps'));
  assert.ok(text.includes('Declared gaps (planned)'));
  assert.ok(text.includes('review-blocked'));
  cleanup();

  const empty = render(<IndustrialCoverageCard language="en" disciplineId="conventional_ndt" onOpenHash={() => {}} />);
  assert.equal(empty.container.textContent, '', 'unmapped disciplines must render nothing, not an empty shell');
  cleanup();
});

test('study-path buttons navigate through the host hash opener', () => {
  const opened: string[] = [];
  const ui = render(<IndustrialCoverageCard language="en" disciplineId="qa_qc" onOpenHash={(hash) => opened.push(hash)} />);
  const card = ui.getByTestId('industrial-coverage-qa_qc');
  const buttons = card.querySelectorAll('button');
  assert.ok(buttons.length >= 5, 'QA/QC card should expose its full study path');
  // آخر زر في المسار هو اختبار الوحدة — يفتح تبويب الاختبارات عبر المضيف.
  buttons[buttons.length - 1].click();
  assert.ok(opened.some((hash) => hash.startsWith('#academy/')), 'host hash opener must be used');
  cleanup();
});

test('industrialCoverageForDiscipline resolves exactly the five mapped disciplines', () => {
  for (const discipline of ENGINEERING_DISCIPLINES) {
    const entry = industrialCoverageForDiscipline(discipline.id);
    const isMapped = ['welding_inspection', 'pwht_metallurgy', 'api_inspection', 'coating_corrosion', 'qa_qc'].includes(discipline.id);
    assert.equal(Boolean(entry), isMapped, `${discipline.id}: mapping mismatch`);
  }
});
