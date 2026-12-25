/**
 * المقرر المركزي للعلوم الأساسية — integrity tests (المرحلة 2).
 *
 * تتحقق هذه الاختبارات من أن:
 * 1) المقرر يغطي المسارات الستة في مصفوفة التغطية بوحدات حقيقية ثنائية اللغة.
 * 2) كل مورد مرتبط (كتاب/صفحة، درس، محاكي، اختبار، قسم جامعة) موجود فعلاً.
 * 3) كل تخصص من الثمانية مربوط بوحدات أساسية معلنة، بلا مفاتيح مجهولة.
 * 4) مصفوفة «الخاصية ← الطريقة» مرجع حقيقي بصفوف صحيحة وبلا حدود قبول رقمية.
 * 5) الصفحات المحجوزة تُربط بوسم حظرها الصريح ولا تُقدَّم كمراجع معتمدة.
 * 6) المقرر لا يمنح تأهيلاً ويفصل ISO 9712 عن ASNT SNT-TC-1A في اللغتين.
 * 7) الواجهة تعرض المسارات الستة والجدول ووسوم الحظر وتعمل بالعربية.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

import {
  DISCIPLINE_FOUNDATION_MAP,
  FOUNDATIONS_CURRICULUM_ID,
  FOUNDATIONS_LIMITS,
  FOUNDATION_UNITS,
  PROPERTY_METHOD_MATRIX,
  foundationUnitById,
  foundationUnitsForDiscipline,
  foundationsCoverageSummary,
  validateFoundationsCurriculum,
} from '../src/data/foundationsCurriculum';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import { ACADEMIC_REVIEW_REGISTER, reviewEntryFor } from '../src/data/academicReviewRegister';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
import { loadNdtTextbook } from '../src/data/ndeTextbookLibrary';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from '../src/data/ndeEd';
import { KNOWLEDGE_LESSONS } from '../src/data/academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from '../src/data/lessonSimulatorMap';
import { UNIVERSITY_DEPARTMENTS } from '../src/data/university';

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

const { FoundationsCurriculumView } = await import('../src/components/academy/FoundationsCurriculumView');
const { render, cleanup } = await import('@testing-library/react');

test('the central foundations curriculum passes its own structural validator', () => {
  assert.deepEqual(validateFoundationsCurriculum(), []);
});

test('six units match the six foundations rows of the coverage matrix exactly', () => {
  const rowIds = new Set(ACADEMY_COVERAGE_MATRIX.filter((row) => row.track === 'foundations').map((row) => row.id));
  assert.equal(FOUNDATION_UNITS.length, 6);
  for (const unit of FOUNDATION_UNITS) assert.ok(rowIds.has(unit.id), `${unit.id} is not a foundations row`);
  for (const rowId of rowIds) assert.ok(foundationUnitById(rowId), `missing unit for ${rowId}`);
  // The matrix must record the curriculum as an existing resource on every foundations row.
  for (const row of ACADEMY_COVERAGE_MATRIX.filter((item) => item.track === 'foundations')) {
    assert.ok(
      row.resources.some((resource) => resource.kind === 'path' && resource.id === FOUNDATIONS_CURRICULUM_ID && resource.status === 'existing'),
      `${row.id} must link the central curriculum as an existing resource`,
    );
  }
});

test('every book link resolves to a real volume and a real page', async () => {
  const books = new Map<string, Awaited<ReturnType<typeof loadNdtTextbook>>>();
  let checked = 0;
  for (const unit of FOUNDATION_UNITS) {
    for (const module of unit.modules) {
      for (const link of module.links) {
        if (link.kind !== 'book') continue;
        if (!books.has(link.id)) books.set(link.id, await loadNdtTextbook(link.id));
        if (link.pageNumber !== undefined) {
          const page = books.get(link.id)!.pages.find((item) => item.pageNumber === link.pageNumber);
          assert.ok(page, `${unit.id}/${module.id}: ${link.id} has no page ${link.pageNumber}`);
        }
        checked += 1;
      }
    }
  }
  assert.ok(checked >= 10, 'the curriculum should link the real book library extensively');
});

test('every non-book link resolves to a real lesson, simulator, quiz or department', () => {
  const ndeEdIds = new Set([...NDE_ED_LESSONS.map((lesson) => lesson.id), ...NDE_ED_COURSES.map((course) => course.id)]);
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const departmentIds = new Set(UNIVERSITY_DEPARTMENTS.map((department) => department.id));
  const quizModules = new Set<string>();
  for (const discipline of ENGINEERING_DISCIPLINES) {
    for (const level of discipline.levels) for (const module of level.modules) quizModules.add(module.id);
  }
  for (const unit of FOUNDATION_UNITS) {
    for (const module of unit.modules) {
      for (const link of module.links) {
        const where = `${unit.id}/${module.id} → ${link.kind}:${link.id}`;
        if (link.kind === 'nde-ed') assert.ok(ndeEdIds.has(link.id), where);
        if (link.kind === 'knowledge') assert.ok(knowledgeIds.has(link.id), where);
        if (link.kind === 'simulator') assert.ok(simulatorIds.has(link.id), where);
        if (link.kind === 'university') assert.ok(departmentIds.has(link.id), where);
        if (link.kind === 'quiz') {
          const [scope, id] = link.id.split(':');
          assert.ok(scope && id, where);
          if (scope === 'curriculum') assert.ok(quizModules.has(id), where);
          else if (scope === 'nde_ed') assert.ok(ndeEdIds.has(id), where);
          else if (scope === 'knowledge') assert.ok(knowledgeIds.has(id), where);
          else assert.fail(`${where}: unknown quiz scope`);
        }
      }
    }
  }
});

test('each concept module names exactly one canonical reference, and blocked pages carry their gate', () => {
  for (const unit of FOUNDATION_UNITS) {
    for (const module of unit.modules) {
      if (module.coverage === 'planned') continue;
      const canonical = module.links.filter((link) => link.canonical);
      if (module.embeddedReference) {
        assert.equal(canonical.length, 0, `${unit.id}/${module.id}`);
      } else {
        assert.equal(canonical.length, 1, `${unit.id}/${module.id} must have exactly one canonical reference`);
      }
    }
  }
  // Every link to a register-gated page must name its gate, and only real gates may be named.
  let gatedLinks = 0;
  for (const unit of FOUNDATION_UNITS) {
    for (const module of unit.modules) {
      for (const link of module.links) {
        if (link.kind !== 'book' || link.pageNumber === undefined) continue;
        const entry = reviewEntryFor(link.id, link.pageNumber);
        if (entry) {
          assert.equal(link.gatedRegisterId, entry.id, `${unit.id}/${module.id}: gated page must carry ${entry.id}`);
          gatedLinks += 1;
        } else {
          assert.equal(link.gatedRegisterId, undefined, `${unit.id}/${module.id}: ungated page must not claim a gate`);
        }
      }
    }
  }
  assert.ok(gatedLinks >= 3, 'the mechanics and materials units must openly carry their gated references');
});

test('all eight disciplines link to declared foundation units with bilingual relevance', () => {
  for (const discipline of ENGINEERING_DISCIPLINES) {
    const links = DISCIPLINE_FOUNDATION_MAP[discipline.id];
    assert.ok(links && links.length >= 2, `${discipline.id} needs at least two foundation units`);
    const resolved = foundationUnitsForDiscipline(discipline.id);
    assert.equal(resolved.length, links.length, `${discipline.id}: every mapped unit must resolve`);
    for (const { unit, relevance } of resolved) {
      assert.ok(unit.titleAr && unit.titleEn);
      assert.ok(relevance.relevanceAr.length > 10 && relevance.relevanceEn.length > 10, `${discipline.id}/${unit.id}`);
    }
  }
  for (const key of Object.keys(DISCIPLINE_FOUNDATION_MAP)) {
    assert.ok(ENGINEERING_DISCIPLINES.some((discipline) => discipline.id === key), `unknown discipline key ${key}`);
  }
});

test('the property-to-method matrix is a real design reference without numeric acceptance limits', () => {
  assert.ok(PROPERTY_METHOD_MATRIX.length >= 6);
  const knowledgeIds = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
  const simulatorIds = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
  const ndeEdIds = new Set(NDE_ED_LESSONS.map((lesson) => lesson.id));
  const bannedNumbers = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;
  for (const row of PROPERTY_METHOD_MATRIX) {
    assert.ok(row.methods.length >= 1, row.id);
    assert.ok(row.limitsAr.trim() && row.limitsEn.trim(), `${row.id}: conditional limits required`);
    assert.ok(!bannedNumbers.test(row.rationaleAr) && !bannedNumbers.test(row.rationaleEn), `${row.id}: numeric limit in rationale`);
    assert.ok(!bannedNumbers.test(row.limitsAr) && !bannedNumbers.test(row.limitsEn), `${row.id}: numeric limit in conditions`);
    const canonicalOk =
      (row.canonical.kind === 'knowledge' && knowledgeIds.has(row.canonical.id)) ||
      (row.canonical.kind === 'simulator' && simulatorIds.has(row.canonical.id)) ||
      (row.canonical.kind === 'nde-ed' && ndeEdIds.has(row.canonical.id));
    assert.ok(canonicalOk, `${row.id}: canonical reference must exist`);
  }
  // The physics unit must embed the matrix as its declared reference.
  const physics = foundationUnitById('fnd-ndt-physics');
  assert.ok(physics);
  assert.ok(physics!.modules.some((module) => module.embeddedReference === 'property-method-matrix'));
});

test('no text in the curriculum carries an acceptance-limit-like number', () => {
  const bannedNumbers = /\d+(?:[.,]\d+)?\s*(?:%|MPa|GPa|HB\b|HRC\b|HV\b|°C)/;
  const texts: string[] = [FOUNDATIONS_LIMITS.ar, FOUNDATIONS_LIMITS.en];
  for (const unit of FOUNDATION_UNITS) {
    texts.push(unit.goalAr, unit.goalEn, unit.pathwayAr, unit.pathwayEn, unit.limitsAr, unit.limitsEn);
    for (const source of unit.sources) texts.push(source.ref);
    for (const module of unit.modules) {
      texts.push(module.titleAr, module.titleEn, module.purposeAr, module.purposeEn);
      texts.push(...module.outcomesAr, ...module.outcomesEn);
      if (module.noteAr) texts.push(module.noteAr);
      if (module.noteEn) texts.push(module.noteEn);
      for (const link of module.links) texts.push(link.labelAr, link.labelEn);
    }
  }
  for (const text of texts) {
    assert.ok(!bannedNumbers.test(text), `acceptance-like number found in: ${text.slice(0, 60)}…`);
  }
});

test('the limits statement separates ISO 9712 from ASNT SNT-TC-1A in both languages and grants nothing', () => {
  for (const text of [FOUNDATIONS_LIMITS.ar, FOUNDATIONS_LIMITS.en]) {
    assert.match(text, /ISO 9712/);
    assert.match(text, /SNT-TC-1A/);
  }
  assert.match(FOUNDATIONS_LIMITS.ar, /لا يمنح تأهيلاً/);
  assert.match(FOUNDATIONS_LIMITS.en, /grants no qualification/);
});

test('coverage summary counts what the data declares', () => {
  const summary = foundationsCoverageSummary();
  const modules = FOUNDATION_UNITS.flatMap((unit) => unit.modules);
  assert.equal(summary.units, 6);
  assert.equal(summary.modules, modules.length);
  assert.equal(summary.covered, modules.filter((module) => module.coverage === 'covered').length);
  assert.equal(summary.partial, modules.filter((module) => module.coverage === 'partial').length);
  assert.equal(summary.planned, modules.filter((module) => module.coverage === 'planned').length);
  assert.ok(summary.covered >= 8, 'most foundation modules must rest on existing resources');
  assert.ok(summary.planned >= 1, 'remaining gaps must stay visible as planned, never hidden');
});

test('foundations rows never mark a review-gated page as present', () => {
  const gated = new Set(ACADEMIC_REVIEW_REGISTER.map((entry) => `${entry.bookId}#${entry.pageNumber}`));
  for (const row of ACADEMY_COVERAGE_MATRIX.filter((item) => item.track === 'foundations')) {
    if (row.status !== 'present') continue;
    for (const resource of row.resources) {
      if (resource.kind !== 'book' || resource.pageNumber === undefined) continue;
      assert.ok(!gated.has(`${resource.id}#${resource.pageNumber}`), `${row.id} must not mark a gated page present`);
    }
  }
});

test('the view renders six units, the matrix, the limits banner and gate badges in Arabic', () => {
  const ui = render(<FoundationsCurriculumView language="ar" />);
  const text = ui.container.textContent || '';
  assert.ok(ui.getByTestId('foundations-curriculum'));
  assert.ok(ui.getByTestId('foundations-limits'));
  assert.match(text, /ISO 9712/);
  assert.match(text, /SNT-TC-1A/);
  for (const unit of FOUNDATION_UNITS) {
    assert.ok(ui.getByTestId(`foundation-unit-${unit.id}`), `${unit.id} must render`);
    assert.ok(text.includes(unit.titleAr), `${unit.id} Arabic title missing`);
  }
  assert.ok(ui.getByTestId('property-method-matrix'));
  for (const row of PROPERTY_METHOD_MATRIX) {
    assert.ok(ui.getByTestId(`property-method-row-${row.id}`), `${row.id} must render`);
  }
  assert.ok(ui.getAllByTestId('foundation-gated-link').length >= 3, 'gated pages must render their block badge');
  assert.ok(text.includes('محجوز للمراجعة الفنية'));
  cleanup();
});

test('the view renders in English without leaking Arabic labels in the table', () => {
  const ui = render(<FoundationsCurriculumView language="en" />);
  const text = ui.container.textContent || '';
  assert.ok(text.includes('Property → suitable-method matrix'));
  assert.ok(text.includes('review-blocked'));
  assert.ok(!/الخاصية \/ الظاهرة/.test(text), 'English table header must not fall back to Arabic');
  for (const unit of FOUNDATION_UNITS) {
    assert.ok(text.includes(unit.titleEn), `${unit.id} English title missing`);
  }
  cleanup();
});

test('discipline chips navigate through the host when a hash opener is supplied', () => {
  const opened: string[] = [];
  const ui = render(<FoundationsCurriculumView language="en" onOpenHash={(hash) => opened.push(hash)} />);
  const nav = ui.getByTestId('foundations-discipline-links');
  assert.ok(nav);
  const buttons = nav.querySelectorAll('button');
  assert.equal(buttons.length, ENGINEERING_DISCIPLINES.length);
  buttons[0].click();
  assert.equal(opened.length, 1);
  assert.match(opened[0], /^#academy\/disciplines\//);
  cleanup();
});
