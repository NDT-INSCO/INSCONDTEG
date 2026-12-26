import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { NDE_ED_LESSONS, lessonQuestions } from '../src/data/ndeEd';
import { getAllCurriculumQuizPacks, getModuleQuizPack, type LessonQuizPack } from '../src/data/curriculumLessonQuizzes';
import { KNOWLEDGE_LESSONS } from '../src/data/academyKnowledge';
import { ARTICLE_QUIZZES } from '../src/data/ndeCurriculumQuizzes';
import { ACADEMY_COVERAGE_MATRIX } from '../src/data/academyCoverageMatrix';
import {
  ERROR_KINDS,
  ERROR_KIND_FOR_THINKING,
  QUESTION_BANKS,
  QUESTION_TAXONOMY_GAPS,
  THINKING_KINDS,
  questionTaxonomy,
  questionTaxonomyReport,
  validateQuestionTaxonomy,
} from '../src/data/questionTaxonomy';
import { PERFORMANCE_LOG_LIMITS, REMEDIATION_PATHS, validateRemediationLibrary } from '../src/data/performanceRemediation';
import {
  MISTAKE_LOG_KEY,
  MISTAKE_LOG_MAX_ENTRIES,
  clearMistakeLog,
  readMistakeLog,
  recordQuizAttemptOutcomes,
  summariseMistakeLog,
} from '../src/utils/quizMistakeLog';
import { submitLessonQuizAttempt } from '../src/utils/lessonQuizStore';
import { PerformanceLogCard } from '../src/components/academy/PerformanceLogCard';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://example.org/#academy/progress' });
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

afterEach(() => {
  cleanup();
  clearMistakeLog();
});

function liveNdeEdQuestionCount(): number {
  let total = 0;
  for (const lesson of NDE_ED_LESSONS) total += lessonQuestions(lesson).length;
  return total;
}

function liveExplicitTagCount(): number {
  let total = 0;
  for (const lesson of NDE_ED_LESSONS) {
    for (const question of lessonQuestions(lesson)) {
      if (question.category) total += 1;
    }
  }
  return total;
}

function liveDifficultyTagCount(): number {
  let total = 0;
  for (const lesson of NDE_ED_LESSONS) {
    for (const question of lessonQuestions(lesson)) {
      if (question.difficulty) total += 1;
    }
  }
  return total;
}

function liveCurriculumQuestionCount(): number {
  return getAllCurriculumQuizPacks().reduce((sum, pack) => sum + pack.questions.length, 0);
}

function liveArticleQuestionCount(): number {
  return Object.values(ARTICLE_QUIZZES).reduce((sum, questions) => sum + questions.length, 0);
}

function answersWithMistakes(pack: LessonQuizPack): Record<string, number> {
  const answers: Record<string, number> = {};
  pack.questions.forEach((question, index) => {
    answers[question.id] = index % 2 === 0 ? question.correctIndex : (question.correctIndex + 1) % question.options.length;
  });
  return answers;
}

function writeSyntheticLog(records: Array<{ packId: string; questionId: string; errorKind: string; attempts: number; wrong: number }>) {
  const log: Record<string, unknown> = {};
  for (const record of records) {
    log[`${record.packId}::${record.questionId}`] = {
      packId: record.packId,
      questionId: record.questionId,
      sourceKind: 'curriculum_module',
      disciplineId: 'conventional_ndt',
      moduleId: 'mod_c_acad_1',
      thinking: record.errorKind === 'calculation' ? 'calculation' : 'concept',
      errorKind: record.errorKind,
      attempts: record.attempts,
      wrong: record.wrong,
      lastAt: new Date().toISOString(),
    };
  }
  localStorage.setItem(MISTAKE_LOG_KEY, JSON.stringify(log));
}

/* ------------------------------------------------------------------ */
/* التصنيف                                                             */
/* ------------------------------------------------------------------ */

test('question taxonomy validates cleanly against the live banks', () => {
  assert.deepEqual(validateQuestionTaxonomy(), []);
});

test('taxonomy covers exactly the four live question banks with live-computed counts', () => {
  const report = questionTaxonomyReport();
  const expectedTotal = liveNdeEdQuestionCount() + liveCurriculumQuestionCount() + KNOWLEDGE_LESSONS.length + liveArticleQuestionCount();
  assert.equal(report.questions, expectedTotal);
  assert.deepEqual(
    report.banks.map((bank) => bank.bank),
    QUESTION_BANKS
  );
  const byBank = new Map(report.banks.map((bank) => [bank.bank, bank.questions]));
  assert.equal(byBank.get('nde_ed'), liveNdeEdQuestionCount());
  assert.equal(byBank.get('curriculum_module'), liveCurriculumQuestionCount());
  assert.equal(byBank.get('knowledge_lesson'), KNOWLEDGE_LESSONS.length);
  assert.equal(byBank.get('knowledge_article'), liveArticleQuestionCount());
  assert.equal(
    report.banks.reduce((sum, bank) => sum + bank.questions, 0),
    report.questions
  );
});

test('every question lands in exactly one thinking kind and the distribution sums to the total', () => {
  const report = questionTaxonomyReport();
  const entries = questionTaxonomy();
  assert.equal(entries.length, report.questions);
  for (const entry of entries) assert.ok(THINKING_KINDS.includes(entry.thinking), `unknown thinking ${entry.thinking}`);
  const sum = THINKING_KINDS.reduce((total, kind) => total + report.byThinking[kind], 0);
  assert.equal(sum, report.questions);
  for (const kind of THINKING_KINDS) assert.ok(report.byThinking[kind] > 0, `expected at least one ${kind} question`);
  // Decision questions must actually exist for the coverage row to be honestly "partial".
  assert.ok(report.byThinking.decision > 0);
  assert.ok(report.byThinking.calculation > 0);
});

test('explicit NDEEd tags win over the heuristic and are counted live', () => {
  const report = questionTaxonomyReport();
  assert.equal(report.explicitTags, liveExplicitTagCount());
  assert.equal(report.difficultyTagged, liveDifficultyTagCount());
  assert.equal(report.derivedTags, report.questions - report.explicitTags);
  const ndeEdEntries = questionTaxonomy().filter((entry) => entry.bank === 'nde_ed');
  assert.equal(ndeEdEntries.filter((entry) => entry.thinkingSource === 'explicit').length, liveExplicitTagCount());
  const otherBanks = questionTaxonomy().filter((entry) => entry.bank !== 'nde_ed');
  for (const entry of otherBanks) assert.equal(entry.thinkingSource, 'derived', 'only NDE-Ed carries authored tags');
});

test('code and edition citation is measured from the authored reference fields', () => {
  const report = questionTaxonomyReport();
  const codePattern = /\b(ASME|API|AWS|ASTM|ASNT|SNT-TC-1A|ISO|EN|BS|DIN|NACE|AMPP|IAEA|GUM|TECDOC)\b/i;
  const editionPattern = /((?:19|20)\d{2})|(Rev\.?\s?\d)|(:\s?\d{4})|(edition)/i;
  let codeCited = 0;
  let both = 0;
  for (const pack of getAllCurriculumQuizPacks()) {
    for (const question of pack.questions) {
      const reference = question.codeReference || '';
      const hasCode = codePattern.test(reference);
      if (hasCode) codeCited += 1;
      if (hasCode && editionPattern.test(reference)) both += 1;
    }
  }
  assert.equal(report.codeCited, codeCited);
  assert.equal(report.codeAndEditionCited, both);
  assert.ok(report.codeAndEditionCited > 0);
  // Honest gap: most authored references name a code without an edition.
  assert.ok(report.codeAndEditionCited < report.codeCited);
});

test('every thinking kind maps to a declared error kind and every error kind is reachable', () => {
  for (const kind of THINKING_KINDS) assert.ok(ERROR_KINDS.includes(ERROR_KIND_FOR_THINKING[kind]));
  const reached = new Set(THINKING_KINDS.map((kind) => ERROR_KIND_FOR_THINKING[kind]));
  for (const kind of ERROR_KINDS) assert.ok(reached.has(kind), `${kind} must be reachable from a thinking kind`);
});

test('taxonomy gaps are bilingual, numeric-free and close on real planned resources', () => {
  const planned = new Set<string>();
  for (const row of ACADEMY_COVERAGE_MATRIX) {
    for (const resource of row.resources) if (resource.status === 'planned') planned.add(resource.id);
  }
  assert.ok(QUESTION_TAXONOMY_GAPS.length >= 3);
  for (const gap of QUESTION_TAXONOMY_GAPS) {
    assert.ok(gap.textAr.trim().length > 0 && gap.textEn.trim().length > 0, `${gap.id}: bilingual`);
    assert.ok(!NUMERIC_LIMIT_PATTERN.test(gap.textAr) && !NUMERIC_LIMIT_PATTERN.test(gap.textEn), `${gap.id}: numeric-free`);
    assert.ok(planned.has(gap.plannedResourceId), `${gap.id}: planned resource ${gap.plannedResourceId} must exist in the matrix`);
  }
});

/* ------------------------------------------------------------------ */
/* المعالجة                                                            */
/* ------------------------------------------------------------------ */

test('remediation library is valid with one canonical link per error kind', () => {
  assert.deepEqual(validateRemediationLibrary(), []);
  for (const kind of ERROR_KINDS) {
    const path = REMEDIATION_PATHS[kind];
    assert.equal(path.errorKind, kind);
    assert.equal(path.links.filter((link) => link.canonical).length, 1, `${kind}: exactly one canonical link`);
    // No gated (publication-blocked) page may be recommended for self-study.
    assert.equal(path.links.filter((link) => link.gatedRegisterId).length, 0, `${kind}: no gated links`);
    assert.ok(path.links.length >= 2, `${kind}: at least one supporting link`);
  }
  assert.match(REMEDIATION_PATHS.code.noteAr + REMEDIATION_PATHS.code.noteEn, /ISO 9712/);
  assert.match(REMEDIATION_PATHS.code.noteEn, /ASNT SNT-TC-1A/);
});

/* ------------------------------------------------------------------ */
/* سجل الأخطاء                                                         */
/* ------------------------------------------------------------------ */

test('recording an attempt aggregates per-question outcomes with error kinds', () => {
  clearMistakeLog();
  const pack = getModuleQuizPack('mod_weld_1', 'welding_inspection');
  const answers = answersWithMistakes(pack);
  recordQuizAttemptOutcomes(pack, answers);

  const log = readMistakeLog();
  assert.equal(Object.keys(log).length, pack.questions.length);
  assert.ok(localStorage.getItem(MISTAKE_LOG_KEY), 'log must persist locally');

  const summary = summariseMistakeLog(log);
  assert.equal(summary.attempts, pack.questions.length);
  const expectedWrong = pack.questions.filter((question) => answers[question.id] !== question.correctIndex).length;
  assert.equal(summary.wrong, expectedWrong);
  const kindAttempts = ERROR_KINDS.reduce((sum, kind) => sum + summary.byErrorKind[kind].attempts, 0);
  assert.equal(kindAttempts, summary.attempts);
  assert.ok(summary.weakestKind !== null);
  assert.ok(summary.remediation !== null);
  assert.equal(summary.remediation?.errorKind, summary.weakestKind);

  // Second attempt on the same pack accumulates rather than duplicating entries.
  recordQuizAttemptOutcomes(pack, answers);
  const second = summariseMistakeLog();
  assert.equal(second.attempts, pack.questions.length * 2);
  assert.equal(second.questionsSeen, pack.questions.length);
});

test('the existing quiz submission path records outcomes automatically', () => {
  clearMistakeLog();
  const pack = getModuleQuizPack('mod_qaqc_2_audit', 'qa_qc');
  const answers = answersWithMistakes(pack);
  submitLessonQuizAttempt(pack, answers);
  const log = readMistakeLog();
  const records = Object.values(log);
  assert.equal(records.length, pack.questions.length);
  for (const record of records) {
    assert.equal(record.attempts, 1);
    assert.ok(ERROR_KINDS.includes(record.errorKind));
  }
  const summary = summariseMistakeLog();
  assert.equal(summary.attempts, pack.questions.length);
});

test('fully correct attempts leave no weak questions and no remediation', () => {
  clearMistakeLog();
  const pack = getModuleQuizPack('mod_weld_1', 'welding_inspection');
  const answers: Record<string, number> = {};
  for (const question of pack.questions) answers[question.id] = question.correctIndex;
  recordQuizAttemptOutcomes(pack, answers);
  const summary = summariseMistakeLog();
  assert.equal(summary.wrong, 0);
  assert.equal(summary.weakQuestions.length, 0);
  assert.equal(summary.weakestKind, null);
  assert.equal(summary.remediation, null);
});

test('the log is capped so it cannot grow without bound', () => {
  clearMistakeLog();
  const log: Record<string, unknown> = {};
  for (let index = 0; index < MISTAKE_LOG_MAX_ENTRIES + 40; index += 1) {
    const id = `q-${index}`;
    log[`pack::${id}`] = {
      packId: 'pack',
      questionId: id,
      sourceKind: 'curriculum_module',
      disciplineId: 'conventional_ndt',
      moduleId: 'mod_c_acad_1',
      thinking: 'concept',
      errorKind: 'concept',
      attempts: 1,
      wrong: 1,
      lastAt: new Date(2026, 0, 1, 0, 0, index).toISOString(),
    };
  }
  localStorage.setItem(MISTAKE_LOG_KEY, JSON.stringify(log));
  const pack = getModuleQuizPack('mod_weld_1', 'welding_inspection');
  recordQuizAttemptOutcomes(pack, answersWithMistakes(pack));
  const stored = JSON.parse(localStorage.getItem(MISTAKE_LOG_KEY) || '{}') as Record<string, unknown>;
  assert.ok(Object.keys(stored).length <= MISTAKE_LOG_MAX_ENTRIES, 'log must stay capped');
});

/* ------------------------------------------------------------------ */
/* البطاقة                                                             */
/* ------------------------------------------------------------------ */

test('the performance card shows an honest empty state before any attempt', () => {
  clearMistakeLog();
  const { getByTestId, queryByTestId } = render(<PerformanceLogCard language="ar" onOpenHash={() => {}} />);
  assert.ok(getByTestId('performance-log-empty'));
  assert.equal(queryByTestId('performance-log-remediation'), null);
  const limits = getByTestId('performance-log-limits').textContent || '';
  assert.match(limits, FIELD_EXPERIENCE_DENIAL);
  assert.match(limits, /localStorage/);
});

test('the performance card classifies mistakes and offers remediation that navigates existing pages', () => {
  clearMistakeLog();
  writeSyntheticLog([
    { packId: 'mod_weld_1', questionId: 'q1', errorKind: 'concept', attempts: 3, wrong: 3 },
    { packId: 'mod_weld_1', questionId: 'q2', errorKind: 'concept', attempts: 3, wrong: 2 },
    { packId: 'mod_weld_1', questionId: 'q3', errorKind: 'calculation', attempts: 2, wrong: 1 },
  ]);
  const opened: string[] = [];
  const { getByTestId, getByText } = render(<PerformanceLogCard language="en" onOpenHash={(hash) => opened.push(hash)} />);

  assert.equal(getByTestId('performance-log-attempts').textContent, '8');
  assert.equal(getByTestId('performance-log-wrong').textContent, '6');
  const weakest = getByTestId('performance-log-remediation');
  assert.match(weakest.textContent || '', /Suggested remediation — Concept/);
  assert.match(weakest.textContent || '', /canonical/);
  assert.match(getByTestId('performance-kind-concept').textContent || '', /Concept/);
  assert.match(getByTestId('performance-kind-calculation').textContent || '', /Calculation/);
  assert.match(getByTestId('performance-kind-code').textContent || '', /Code/);
  assert.match(getByTestId('performance-kind-procedure').textContent || '', /Procedure/);

  fireEvent.click(getByTestId('performance-remediation-link-knowledge-waves'));
  assert.deepEqual(opened, ['#academy/learn/knowledge']);

  fireEvent.click(getByTestId('performance-remediation-link-simulator-exp-acoustic-impedance'));
  assert.deepEqual(opened[1], '#academy/practice/workshops');

  assert.ok(getByText(/not proof of field experience/i));
});

test('the card reset clears the local log and returns to the empty state', () => {
  clearMistakeLog();
  writeSyntheticLog([{ packId: 'mod_weld_1', questionId: 'q1', errorKind: 'concept', attempts: 1, wrong: 1 }]);
  const { getByTestId } = render(<PerformanceLogCard language="ar" onOpenHash={() => {}} />);
  fireEvent.click(getByTestId('performance-log-reset'));
  assert.ok(getByTestId('performance-log-empty'));
  assert.equal(Object.keys(readMistakeLog()).length, 0);
});

/* ------------------------------------------------------------------ */
/* الضوابط                                                             */
/* ------------------------------------------------------------------ */

test('phase 4 batch 2 texts keep the denial and numeric bans, and the reading stays honest', () => {
  for (const kind of ERROR_KINDS) {
    const path = REMEDIATION_PATHS[kind];
    const text = `${path.labelAr} ${path.labelEn} ${path.diagnosisAr} ${path.diagnosisEn} ${path.noteAr} ${path.noteEn}`;
    assert.ok(!NUMERIC_LIMIT_PATTERN.test(text), `${kind}: numeric acceptance-like value`);
    assert.ok(text.trim().length > 0);
  }
  // The limits banner is the only place that must carry the field-experience denial, in both languages.
  const limits = PERFORMANCE_LOG_LIMITS;
  assert.match(limits.ar, FIELD_EXPERIENCE_DENIAL);
  assert.match(limits.en, FIELD_EXPERIENCE_DENIAL_EN);
  assert.match(limits.ar, /ISO 9712/);
  assert.match(limits.en, /SNT-TC-1A/);
  assert.ok(!NUMERIC_LIMIT_PATTERN.test(limits.ar) && !NUMERIC_LIMIT_PATTERN.test(limits.en));
  const report = questionTaxonomyReport();
  assert.equal(report.questions, questionTaxonomy().length);
  assert.ok(report.gaps.every((gap) => gap.plannedResourceId.length > 0));
});
