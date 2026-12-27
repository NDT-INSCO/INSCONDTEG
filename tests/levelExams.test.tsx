import React from 'react';
import { afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
import { COMPETENCY_LEVEL_LABELS } from '../src/data/competencyFramework';
import {
  LEVEL_EXAM_DEFAULT_QUESTIONS,
  LEVEL_EXAM_LEVELS,
  LEVEL_EXAM_LIMITS,
  LEVEL_EXAM_MAX_RESULTS,
  LEVEL_EXAM_MIN_QUESTIONS,
  LEVEL_EXAM_RESULTS_KEY,
  LEVEL_EXAM_UI_TEXT,
  buildLevelExam,
  clearLevelExamResults,
  disciplineQuestionPool,
  gradeLevelExam,
  levelExamCoverage,
  levelForThinking,
  readLevelExamResults,
  recordLevelExamResult,
  validateLevelExams,
} from '../src/data/levelExams';
import { THINKING_KINDS } from '../src/data/questionTaxonomy';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import { LevelExamPanel } from '../src/components/academy/LevelExamPanel';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/#academy/test/quiz' });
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

beforeEach(() => localStorage.clear());
afterEach(() => {
  cleanup();
  clearLevelExamResults();
});

/* ------------------------------------------------------------------ */
/* البيانات                                                            */
/* ------------------------------------------------------------------ */

test('level exams validate against the live question banks', () => {
  assert.deepEqual(validateLevelExams(), []);
});

test('the level split is the single declared rule and covers every thinking kind', () => {
  const mapping: Record<string, string> = {};
  for (const kind of THINKING_KINDS) {
    const level = levelForThinking(kind);
    assert.ok(LEVEL_EXAM_LEVELS.includes(level), `${kind} must map to a declared level`);
    mapping[kind] = level;
  }
  assert.equal(mapping.recall, 'foundation');
  assert.equal(mapping.concept, 'foundation');
  assert.equal(mapping.application, 'application');
  assert.equal(mapping.calculation, 'application');
  assert.equal(mapping.code, 'analysis');
  assert.equal(mapping.decision, 'analysis');
});

test('every discipline offers a level exam in every level from existing questions only', () => {
  const coverage = levelExamCoverage();
  assert.equal(coverage.rows.length, ENGINEERING_DISCIPLINES.length);
  assert.deepEqual(coverage.gaps, [], 'no discipline may fall below the structural minimum');
  for (const row of coverage.rows) {
    for (const level of LEVEL_EXAM_LEVELS) {
      assert.ok(row.counts[level] >= LEVEL_EXAM_MIN_QUESTIONS, `${row.disciplineId}/${level} needs enough questions`);
      const exam = buildLevelExam(row.disciplineId, level);
      assert.ok(exam, `${row.disciplineId}/${level} must build`);
      assert.equal(exam!.availableCount, row.counts[level]);
      assert.ok(exam!.meetsMinimum);
      assert.ok(exam!.questions.length > 0);
      assert.ok(exam!.questions.length <= LEVEL_EXAM_DEFAULT_QUESTIONS);
      for (const question of exam!.questions) {
        assert.equal(question.level, level, `${question.id} must belong to ${level}`);
        assert.equal(question.disciplineId, row.disciplineId);
        assert.equal(question.optionsAr.length, question.optionsEn.length);
        assert.ok(question.optionsAr.length >= 2);
        assert.ok(question.correctIndex >= 0 && question.correctIndex < question.optionsAr.length);
        assert.ok(question.questionAr.trim() && question.questionEn.trim());
        assert.ok(question.explanationAr.trim() && question.explanationEn.trim());
      }
    }
  }
});

test('exam construction is deterministic and drawn from more than one pack when available', () => {
  const first = buildLevelExam('conventional_ndt', 'analysis');
  const second = buildLevelExam('conventional_ndt', 'analysis');
  assert.deepEqual(first!.questions.map((q) => q.id), second!.questions.map((q) => q.id));
  assert.ok(new Set(first!.questions.map((q) => q.packId)).size > 1, 'questions should not come from a single module');
  // The pool itself must never contain duplicate ids.
  const pool = disciplineQuestionPool('conventional_ndt');
  assert.equal(new Set(pool.map((q) => q.id)).size, pool.length);
  assert.equal(buildLevelExam('does-not-exist', 'foundation'), null);
});

test('grading reports a correct count and missed thinking types, never a pass or a score', () => {
  const exam = buildLevelExam('qa_qc', 'analysis')!;
  const allCorrect: Record<string, number> = {};
  for (const question of exam.questions) allCorrect[question.id] = question.correctIndex;
  const perfect = gradeLevelExam(exam, allCorrect);
  assert.equal(perfect.correct, perfect.total);
  assert.equal(perfect.unanswered, 0);
  assert.equal(perfect.complete, true);
  assert.deepEqual(perfect.missedThinking, []);
  assert.deepEqual(perfect.errorKinds, []);
  assert.deepEqual(Object.keys(perfect).sort(), ['answered', 'byThinking', 'complete', 'correct', 'errorKinds', 'missedThinking', 'total', 'unanswered']);

  const allWrong: Record<string, number> = {};
  for (const question of exam.questions) allWrong[question.id] = (question.correctIndex + 1) % question.optionsAr.length;
  const failing = gradeLevelExam(exam, allWrong);
  assert.equal(failing.correct, 0);
  assert.ok(failing.missedThinking.length > 0);
  assert.ok(failing.errorKinds.length > 0);

  const partial = gradeLevelExam(exam, { [exam.questions[0].id]: exam.questions[0].correctIndex });
  assert.equal(partial.complete, false);
  assert.equal(partial.answered, 1);
  assert.equal(partial.unanswered, exam.questions.length - 1);
});

test('last attempt is stored locally, capped, sanitised and never treated as an audited record', () => {
  clearLevelExamResults();
  recordLevelExamResult('conventional_ndt', 'foundation', 4, 6);
  const stored = readLevelExamResults();
  assert.equal(Object.keys(stored).length, 1);
  assert.equal(stored['conventional_ndt::foundation'].correct, 4);
  assert.ok(localStorage.getItem(LEVEL_EXAM_RESULTS_KEY));

  localStorage.setItem(LEVEL_EXAM_RESULTS_KEY, '{broken');
  assert.deepEqual(readLevelExamResults(), {});

  const seeded: Record<string, unknown> = {};
  for (let index = 0; index < LEVEL_EXAM_MAX_RESULTS + 5; index += 1) {
    const discipline = ENGINEERING_DISCIPLINES[index % ENGINEERING_DISCIPLINES.length];
    const level = LEVEL_EXAM_LEVELS[index % LEVEL_EXAM_LEVELS.length];
    seeded[`${discipline.id}::${level}`] = { disciplineId: discipline.id, level, correct: 1, total: 2, at: new Date(2026, 0, 1, 0, 0, index).toISOString() };
  }
  localStorage.setItem(LEVEL_EXAM_RESULTS_KEY, JSON.stringify(seeded));
  recordLevelExamResult('conventional_ndt', 'analysis', 2, 6);
  const capped = JSON.parse(localStorage.getItem(LEVEL_EXAM_RESULTS_KEY) || '{}') as Record<string, unknown>;
  assert.ok(Object.keys(capped).length <= LEVEL_EXAM_MAX_RESULTS);
});

test('level-exam limits deny field experience, separate the two systems and carry no numbers', () => {
  assert.match(LEVEL_EXAM_LIMITS.ar, FIELD_EXPERIENCE_DENIAL);
  assert.match(LEVEL_EXAM_LIMITS.en, FIELD_EXPERIENCE_DENIAL_EN);
  assert.match(LEVEL_EXAM_LIMITS.ar, /ISO 9712/);
  assert.match(LEVEL_EXAM_LIMITS.ar, /SNT-TC-1A/);
  assert.match(LEVEL_EXAM_LIMITS.ar, /نظامان منفصلان/);
  assert.match(LEVEL_EXAM_LIMITS.ar, /لا يعطي نجاحاً أو رسوباً/);
  assert.ok(!NUMERIC_LIMIT_PATTERN.test(LEVEL_EXAM_LIMITS.ar) && !NUMERIC_LIMIT_PATTERN.test(LEVEL_EXAM_LIMITS.en));
  assert.match(LEVEL_EXAM_UI_TEXT.noPassClaim.ar, /لا نجاح ولا رسوب/);
  assert.match(LEVEL_EXAM_UI_TEXT.noPassClaim.en, /no pass, no fail/i);
});

test('the levels coverage row in the matrix still stays honest about what remains', () => {
  const row = ACADEMY_COVERAGE_MATRIX.find((candidate) => candidate.id === 'asm-level-separated-tests');
  assert.ok(row);
  assert.ok(row!.gapAr.trim() && row!.gapEn.trim());
  assert.ok(row!.resources.some((resource) => resource.status === 'planned' && resource.id === 'exam-discipline-levels'));
});

/* ------------------------------------------------------------------ */
/* الواجهة                                                             */
/* ------------------------------------------------------------------ */

test('the panel renders the limits, the coverage counts and the level choices', () => {
  const ui = render(<LevelExamPanel language="en" />);
  assert.ok(ui.getByTestId('level-exam-panel'));
  assert.match(ui.getByTestId('level-exam-limits').textContent || '', FIELD_EXPERIENCE_DENIAL_EN);
  for (const level of LEVEL_EXAM_LEVELS) {
    assert.ok(ui.getByTestId(`level-exam-level-${level}`));
    assert.ok(ui.getByTestId(`level-exam-level-${level}`).textContent?.includes(COMPETENCY_LEVEL_LABELS[level].en));
  }
  assert.match(ui.getByTestId('level-exam-coverage').textContent || '', /Existing questions/);
  assert.ok(ui.getByTestId('level-exam-start'));
});

test('starting an exam renders its questions and refuses a partial submission', () => {
  const ui = render(<LevelExamPanel language="en" />);
  fireEvent.click(ui.getByTestId('level-exam-start'));
  assert.ok(ui.getByTestId('level-exam-meta').textContent?.includes('questions of'));
  assert.ok(ui.getAllByTestId(/^level-exam-question-/).length > 0);
  fireEvent.click(ui.getByTestId('level-exam-submit'));
  assert.match(ui.getByTestId('level-exam-notice').textContent || '', /Answer every question/);
  assert.equal(ui.queryByTestId('level-exam-result'), null);
});

test('a full submission produces a result with remediation but no pass claim', () => {
  const ui = render(<LevelExamPanel language="en" />);
  fireEvent.click(ui.getByTestId('level-exam-start'));
  const questions = ui.getAllByTestId(/^level-exam-question-/);
  for (let index = 0; index < questions.length; index += 1) {
    fireEvent.click(ui.getByTestId(`level-exam-option-${index}-0`));
  }
  fireEvent.click(ui.getByTestId('level-exam-submit'));
  const result = ui.getByTestId('level-exam-result');
  assert.match(result.textContent || '', /Result:/);
  assert.match(result.textContent || '', /no pass, no fail/i);
  assert.ok(ui.getByTestId('level-exam-missed'));
  // Selecting option zero on every question cannot be all-correct for every exam, so remediation must exist.
  assert.ok(ui.getByTestId('level-exam-remediation'));
  assert.ok(ui.getAllByTestId(/^level-exam-remediation-link-/).length > 0);
});

test('the panel reports the last attempt stored in the browser', () => {
  clearLevelExamResults();
  const ui = render(<LevelExamPanel language="en" />);
  assert.equal(ui.queryByTestId('level-exam-last-attempt'), null);
  fireEvent.click(ui.getByTestId('level-exam-start'));
  const questions = ui.getAllByTestId(/^level-exam-question-/);
  for (let index = 0; index < questions.length; index += 1) {
    fireEvent.click(ui.getByTestId(`level-exam-option-${index}-0`));
  }
  fireEvent.click(ui.getByTestId('level-exam-submit'));
  fireEvent.click(ui.getByTestId('level-exam-retry'));
  assert.match(ui.getByTestId('level-exam-last-attempt').textContent || '', /Last attempt:/);
});

test('level exam remediation links navigate existing pages', () => {
  const opened: string[] = [];
  const ui = render(<LevelExamPanel language="en" onOpenHash={(hash) => opened.push(hash)} />);
  fireEvent.click(ui.getByTestId('level-exam-start'));
  const questions = ui.getAllByTestId(/^level-exam-question-/);
  for (let index = 0; index < questions.length; index += 1) {
    fireEvent.click(ui.getByTestId(`level-exam-option-${index}-0`));
  }
  fireEvent.click(ui.getByTestId('level-exam-submit'));
  const links = ui.getAllByTestId(/^level-exam-remediation-link-/) as HTMLElement[];
  fireEvent.click(links[0]);
  assert.equal(opened.length, 1);
  assert.match(opened[0], /^#academy\//);
});
