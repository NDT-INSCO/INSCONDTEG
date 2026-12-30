/**
 * مصفوفة التغطية العلمية وسجل المراجعة الفنية — integrity tests.
 *
 * تتحقق هذه الاختبارات من أن:
 * 1) المصفوفة تغطي التخصصات الثمانية والمسارات السبعة بلا صفوف مكررة أو بلا مصدر علمي.
 * 2) كل مورد existing يشير إلى معرّف موجود فعلاً (كتاب/صفحة، درس، محاكي، اختبار، مهمة عملية).
 * 3) سجل المراجعة الفنية متطابق مع صفوف المرحلة الأولى، وكل صفحة محجوزة موجودة فعلاً بعنوانها.
 * 4) لا يُرفع حظر النشر بلا توقيع مراجع وبصمة محتوى، ولا يُقدَّم أي صف بلا سياق كود.
 */
import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

import {
  ACADEMY_COVERAGE_MATRIX,
  COVERAGE_PHASE_LABELS,
  COVERAGE_STATUS_LABELS,
  coverageByDiscipline,
  coverageByPhase,
  coverageByTrack,
  criticalGaps,
  governanceRows,
  matrixBookReferences,
  type CoverageRow,
} from '../src/data/academyCoverageMatrix';
import {
  ACADEMIC_REVIEW_REGISTER,
  REQUIRED_CODE_CONTEXT_BASELINE,
  canLiftPublicationBlock,
  isPublicationBlocked,
  reviewEntryFor,
} from '../src/data/academicReviewRegister';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
import { NDT_TEXTBOOK_MANIFEST } from '../src/data/ndeTextbookManifest';
import { loadNdtTextbook } from '../src/data/ndeTextbookLibrary';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from '../src/data/ndeEd';
import { KNOWLEDGE_LESSONS } from '../src/data/academyKnowledge';
import { ALL_LESSON_EXPERIMENT_IDS } from '../src/data/lessonSimulatorMap';
import { PRACTICAL_TASKS } from '../src/data/practicalAssessment';
import { UNIVERSITY_DEPARTMENTS } from '../src/data/university';
import { LEARNING_PATHS } from '../src/data/learningPaths';
import { FOUNDATIONS_CURRICULUM_ID } from '../src/data/foundationsCurriculum';
import { METHOD_COVERAGE_MAP_ID } from '../src/data/methodCoverageMap';
import { INDUSTRIAL_COVERAGE_MAP_ID } from '../src/data/industrialCoverageMap';
import { CASE_BOOK_ID, COMPETENCY_FRAMEWORK_ID } from '../src/data/competencyFramework';
import { QUESTION_TAXONOMY_ID } from '../src/data/questionTaxonomy';
import { PERFORMANCE_REMEDIATION_ID } from '../src/data/performanceRemediation';
import { CASE_DECISION_LOG_ID } from '../src/data/caseDecisionLog';
import { LEVEL_EXAM_ID } from '../src/data/levelExams';
import { CASE_REPORT_ID } from '../src/data/caseReport';

const DISCIPLINE_IDS = new Set(ENGINEERING_DISCIPLINES.map((discipline) => discipline.id));
const VALID_TRACK_DISCIPLINES = new Set([...DISCIPLINE_IDS, 'core_foundations', 'robotic_university']);
const VALID_PHASES = new Set(Object.keys(COVERAGE_PHASE_LABELS));
const VALID_STATUSES = new Set(Object.keys(COVERAGE_STATUS_LABELS));
const VALID_PRIORITIES = new Set(['critical', 'high', 'medium']);
const VALID_BOOK_IDS = new Set(NDT_TEXTBOOK_MANIFEST.map((book) => book.id));
const VALID_NDE_ED_LESSONS = new Set(NDE_ED_LESSONS.map((lesson) => lesson.id));
const VALID_NDE_ED_COURSES = new Set(NDE_ED_COURSES.map((course) => course.id));
const VALID_KNOWLEDGE_LESSONS = new Set(KNOWLEDGE_LESSONS.map((lesson) => lesson.id));
const VALID_SIMULATORS = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);
const VALID_PRACTICALS = new Set(PRACTICAL_TASKS.map((task) => task.id));
const VALID_REGISTER_IDS = new Set(ACADEMIC_REVIEW_REGISTER.map((entry) => entry.id));
const VALID_SEED_DEPARTMENTS = new Set(UNIVERSITY_DEPARTMENTS.map((department) => department.id));
const VALID_PATH_IDS = new Set<string>([
  FOUNDATIONS_CURRICULUM_ID,
  METHOD_COVERAGE_MAP_ID,
  INDUSTRIAL_COVERAGE_MAP_ID,
  CASE_BOOK_ID,
  COMPETENCY_FRAMEWORK_ID,
  QUESTION_TAXONOMY_ID,
  PERFORMANCE_REMEDIATION_ID,
  CASE_DECISION_LOG_ID,
  LEVEL_EXAM_ID,
  CASE_REPORT_ID,
  ...LEARNING_PATHS.map((path) => path.id),
]);
const VALID_QUIZ_MODULES = new Set<string>();
for (const discipline of ENGINEERING_DISCIPLINES) {
  for (const level of discipline.levels) {
    for (const module of level.modules) VALID_QUIZ_MODULES.add(module.id);
  }
}

function assertUniqueRowIds(rows: CoverageRow[]) {
  const seen = new Set<string>();
  for (const row of rows) {
    assert.ok(!seen.has(row.id), `duplicate coverage row id: ${row.id}`);
    seen.add(row.id);
  }
}

test('coverage matrix carries source, priority, phase and resources on every row', () => {
  assertUniqueRowIds(ACADEMY_COVERAGE_MATRIX);
  assert.ok(ACADEMY_COVERAGE_MATRIX.length >= 50, 'matrix should cover the full review scope');
  for (const row of ACADEMY_COVERAGE_MATRIX) {
    assert.ok(VALID_TRACK_DISCIPLINES.has(row.disciplineId), `${row.id}: unknown discipline ${row.disciplineId}`);
    assert.ok(VALID_PHASES.has(row.phase), `${row.id}: invalid phase`);
    assert.ok(VALID_STATUSES.has(row.status), `${row.id}: invalid status`);
    assert.ok(VALID_PRIORITIES.has(row.priority), `${row.id}: invalid priority`);
    assert.ok(row.topicAr.trim().length > 0 && row.topicEn.trim().length > 0, `${row.id}: bilingual topic required`);
    assert.ok(row.gapAr.trim().length > 0 && row.gapEn.trim().length > 0, `${row.id}: bilingual gap required`);
    assert.ok(row.sources.length >= 1, `${row.id}: needs at least one scientific source`);
    for (const source of row.sources) {
      assert.ok(source.ref.trim().length > 0, `${row.id}: empty source ref`);
      assert.ok(source.roleAr.trim().length > 0, `${row.id}: empty source role`);
    }
    assert.ok(row.resources.length >= 1, `${row.id}: needs at least one linked resource`);
    for (const resource of row.resources) {
      if (resource.status === 'planned') {
        assert.ok(resource.noteAr && resource.noteAr.trim().length > 0, `${row.id}: planned resource needs a note`);
      }
    }
  }
});

test('matrix tracks match the review plan: governance, foundations, methods, industrial, assessment, university', () => {
  const registerSize = ACADEMIC_REVIEW_REGISTER.length;
  assert.equal(coverageByTrack('governance').length, registerSize, 'one governance row per register entry');
  assert.equal(coverageByTrack('foundations').length, 6, 'six foundational-science rows');
  assert.equal(coverageByTrack('methods').length, 6, 'six conventional-method rows');
  assert.equal(coverageByTrack('advanced-methods').length, 9, 'PAUT/TOFD/AE/LT/IRT + MFL/ACFM/PEC/strain gauge');
  assert.equal(coverageByTrack('industrial').length, 5, 'welding/PWHT/API/coating/QA-QC rows');
  assert.equal(coverageByTrack('assessment').length, 6, 'phase-4 assessment rows');
  assert.equal(coverageByTrack('university').length, 12, 'one row per existing university department');
});

test('every one of the eight professional disciplines is represented with study gaps', () => {
  for (const discipline of ENGINEERING_DISCIPLINES) {
    const rows = coverageByDiscipline(discipline.id);
    assert.ok(rows.length >= 1, `${discipline.id} missing from coverage matrix`);
    assert.ok(
      rows.some((row) => row.phase === 'phase1' || row.phase === 'phase3'),
      `${discipline.id} should carry at least a phase-1 or phase-3 row`,
    );
  }
});

test('phase-1 governance rows mirror the technical review register exactly', () => {
  const rows = governanceRows();
  assert.equal(rows.length, ACADEMIC_REVIEW_REGISTER.length);
  for (const entry of ACADEMIC_REVIEW_REGISTER) {
    const row = rows.find((item) => item.id === `gov-${entry.id}`);
    assert.ok(row, `missing governance row for ${entry.id}`);
    assert.equal(row!.phase, 'phase1');
    assert.equal(row!.status, 'blocked');
    assert.ok(row!.priority === 'critical' || row!.priority === 'high');
    assert.ok(
      row!.resources.some((resource) => resource.kind === 'register' && resource.id === entry.id),
      `${row!.id} must link its register entry`,
    );
    assert.ok(
      row!.resources.some(
        (resource) => resource.kind === 'book' && resource.id === entry.bookId && resource.pageNumber === entry.pageNumber,
      ),
      `${row!.id} must link the gated book page`,
    );
    assert.equal(row!.gapAr, entry.issueAr, `${row!.id} gap must state the register issue`);
  }
});

test('every existing book reference resolves to a real volume and a real page title', async () => {
  const bookRefs = matrixBookReferences().filter((ref) => ref.status === 'existing');
  assert.ok(bookRefs.length >= 20, 'matrix should reference the existing library extensively');
  const loaded = new Map<string, Awaited<ReturnType<typeof loadNdtTextbook>>>();
  for (const ref of bookRefs) {
    assert.ok(VALID_BOOK_IDS.has(ref.bookId), `unknown book ${ref.bookId}`);
    if (ref.pageNumber === undefined) continue;
    if (!loaded.has(ref.bookId)) loaded.set(ref.bookId, await loadNdtTextbook(ref.bookId));
    const book = loaded.get(ref.bookId)!;
    const page = book.pages.find((item) => item.pageNumber === ref.pageNumber);
    assert.ok(page, `${ref.bookId} has no page ${ref.pageNumber}`);
  }
});

test('register entries point at real pages whose titles match the books', async () => {
  const books = new Map<string, Awaited<ReturnType<typeof loadNdtTextbook>>>();
  for (const entry of ACADEMIC_REVIEW_REGISTER) {
    assert.ok(VALID_BOOK_IDS.has(entry.bookId), `register ${entry.id}: unknown book ${entry.bookId}`);
    if (!books.has(entry.bookId)) books.set(entry.bookId, await loadNdtTextbook(entry.bookId));
    const book = books.get(entry.bookId)!;
    const page = book.pages.find((item) => item.pageNumber === entry.pageNumber);
    assert.ok(page, `register ${entry.id}: ${entry.bookId} page ${entry.pageNumber} missing`);
    assert.equal(page!.pageTitleAr, entry.pageTitleAr, `register ${entry.id}: title drift`);
    assert.ok(entry.issueAr.trim().length > 0 && entry.issueEn.trim().length > 0, `${entry.id}: bilingual issue`);
    assert.ok(entry.requiredActionAr.trim().length > 0 && entry.requiredActionEn.trim().length > 0, `${entry.id}: bilingual action`);
    assert.ok(entry.requiredCodeContext.length >= 5, `${entry.id}: code context checklist too short`);
    assert.ok(entry.sources.length >= 1, `${entry.id}: needs governing references`);
  }
});

test('publication block cannot be lifted without signature, date and content fingerprint', () => {
  assert.ok(REQUIRED_CODE_CONTEXT_BASELINE.length >= 6);
  for (const entry of ACADEMIC_REVIEW_REGISTER) {
    assert.ok(isPublicationBlocked(entry), `${entry.id} must stay blocked while unsigned`);
    assert.ok(!canLiftPublicationBlock(entry), `${entry.id} must not pass the lift gate`);
  }
  const signed = {
    ...ACADEMIC_REVIEW_REGISTER[0],
    status: 'technically-reviewed' as const,
    reviewedBy: 'Level III (test)',
    reviewedAt: '2026-12-25',
    contentFingerprint: 'fp-test',
  };
  assert.ok(canLiftPublicationBlock(signed), 'a fully signed entry must pass the lift gate');
  const unsigned = { ...signed, reviewedBy: undefined };
  assert.ok(!canLiftPublicationBlock(unsigned), 'removing the signature must re-block');
  assert.ok(reviewEntryFor(signed.bookId, signed.pageNumber), 'lookup helper resolves gated pages');
});

test('existing resources point to real lessons, simulators, quizzes, tasks and seeds', () => {
  for (const row of ACADEMY_COVERAGE_MATRIX) {
    for (const resource of row.resources) {
      if (resource.status !== 'existing') continue;
      const where = `${row.id} → ${resource.kind}:${resource.id}`;
      switch (resource.kind) {
        case 'book':
          assert.ok(VALID_BOOK_IDS.has(resource.id), where);
          break;
        case 'nde-ed':
          assert.ok(VALID_NDE_ED_LESSONS.has(resource.id) || VALID_NDE_ED_COURSES.has(resource.id), where);
          break;
        case 'knowledge':
          assert.ok(VALID_KNOWLEDGE_LESSONS.has(resource.id), where);
          break;
        case 'simulator':
          assert.ok(VALID_SIMULATORS.has(resource.id), where);
          break;
        case 'practical':
          assert.ok(VALID_PRACTICALS.has(resource.id), where);
          break;
        case 'register':
          assert.ok(VALID_REGISTER_IDS.has(resource.id), where);
          break;
        case 'seed':
          assert.ok(VALID_SEED_DEPARTMENTS.has(resource.id), where);
          break;
        case 'path':
          assert.ok(VALID_PATH_IDS.has(resource.id), where);
          break;
        case 'quiz': {
          const [scope, id] = resource.id.split(':');
          assert.ok(scope && id, `${where}: quiz id must be scoped (curriculum|nde_ed|knowledge)`);
          if (scope === 'curriculum') assert.ok(VALID_QUIZ_MODULES.has(id), where);
          else if (scope === 'nde_ed') assert.ok(VALID_NDE_ED_LESSONS.has(id), where);
          else if (scope === 'knowledge') assert.ok(VALID_KNOWLEDGE_LESSONS.has(id), where);
          else assert.ok(false, `${where}: unknown quiz scope`);
          break;
        }
        default:
          assert.fail(`${where}: ${resource.kind} must not be marked existing`);
      }
    }
  }
});

test('university rows follow the twelve existing departments without adding new ones', () => {
  const rows = coverageByTrack('university');
  const expected = new Set(UNIVERSITY_DEPARTMENTS.map((department) => `uni-${department.id}`));
  assert.equal(rows.length, expected.size);
  for (const row of rows) assert.ok(expected.has(row.id), `unexpected university row ${row.id}`);
  for (const departmentId of expected) {
    assert.ok(rows.some((row) => row.id === departmentId), `missing university row ${departmentId}`);
  }
});

test('phase ordering holds: governance first, expansions never before confidence review', () => {
  assert.equal(coverageByPhase('phase1').length, ACADEMIC_REVIEW_REGISTER.length);
  for (const row of coverageByPhase('phase1')) {
    assert.ok(row.priority === 'critical' || row.status === 'blocked', `${row.id}: phase-1 must gate publication`);
  }
  const critical = criticalGaps();
  assert.ok(critical.length >= ACADEMIC_REVIEW_REGISTER.length, 'critical gaps include the review gates');
  assert.ok(
    critical.some((row) => row.id === 'fnd-materials-science'),
    'foundational materials science is a critical gap',
  );
  assert.ok(
    critical.some((row) => row.id === 'ind-welding' || row.id === 'ind-pwht'),
    'industrial depth gaps stay critical',
  );
  // Acceptance-limit pages are blocked, so no phase-2/3/4 row may claim they are 'present'.
  const gatedBookIds = new Set(ACADEMIC_REVIEW_REGISTER.map((entry) => `${entry.bookId}#${entry.pageNumber}`));
  for (const row of ACADEMY_COVERAGE_MATRIX) {
    if (row.status !== 'present') continue;
    for (const resource of row.resources) {
      if (resource.kind !== 'book' || resource.pageNumber === undefined) continue;
      assert.ok(
        !gatedBookIds.has(`${resource.id}#${resource.pageNumber}`),
        `${row.id} must not mark a gated page as present`,
      );
    }
  }
});

test('method rows cover the six conventional and nine advanced techniques named in the review', () => {
  const required = [
    'mtd-vt', 'mtd-pt', 'mtd-mt', 'mtd-ut', 'mtd-rt', 'mtd-et',
    'adv-paut', 'adv-tofd', 'adv-ae', 'adv-lt', 'adv-irt',
    'adv-mfl', 'adv-acfm', 'adv-pec', 'adv-strain-gauge',
  ];
  const ids = new Set(ACADEMY_COVERAGE_MATRIX.map((row) => row.id));
  for (const id of required) assert.ok(ids.has(id), `missing method row ${id}`);
});

test('every register entry records its content revision while the technical sign-off stays open', () => {
  for (const entry of ACADEMIC_REVIEW_REGISTER) {
    assert.equal(entry.contentRevisedAt, '2026-12-25', `${entry.id}: revision date required`);
    assert.ok(entry.contentRevisedBy && entry.contentRevisedBy.length > 0, `${entry.id}: revision author required`);
    assert.ok(entry.revisionNoteAr && entry.revisionNoteAr.length > 20, `${entry.id}: bilingual revision note required (ar)`);
    assert.ok(entry.revisionNoteEn && entry.revisionNoteEn.length > 20, `${entry.id}: bilingual revision note required (en)`);
    // A content revision never lifts the publication block by itself.
    assert.ok(isPublicationBlocked(entry), `${entry.id} must stay blocked without a specialist signature`);
    assert.equal(entry.reviewedBy, undefined, `${entry.id} must not claim a review signature`);
  }
});

test('gated pages keep the corrected scope language and no longer carry the audited blanket claims', async () => {
  const rules: Array<{ id: string; banned: RegExp[]; required: RegExp[] }> = [
    {
      id: 'rev-et-wall-loss',
      banned: [/مقبول تماماً/, /20\s*[-–]\s*39%/, /fully acceptable/],
      required: [/لا توجد نسبة فقد جدار واحدة تصلح كحد قبول عام/, /no single wall-loss percentage/i],
    },
    {
      id: 'rev-intro-lefm',
      banned: [/بسرعة الصوت/, /speed of sound/i],
      required: [/شروط صلاحية النموذج/, /Model validity/],
    },
    {
      id: 'rev-api-rsf',
      banned: [/RSF\s*=\s*0\.90\s*(كحد قبول عام|as a universal)/],
      required: [/لا تعتمد 0\.90 كحد قبول عام/, /Do not treat 0\.90 as a universal/],
    },
    {
      id: 'rev-materials-pwht',
      banned: [/وصفة عامة/, /universal recipe/i],
      required: [/لا يجوز اعتماد نطاق 200–225 HB كحد شامل/, /must not be presented as a universal limit/],
    },
    {
      id: 'rev-vt-crack-rejection',
      banned: [/في جميع الكودات/, /جميع كودات/, /across pressure vessel and piping codes/],
      required: [/لا يُستمد من قاعدة موحدة/, /cannot be reduced to one rule/],
    },
    {
      id: 'rev-materials-cui',
      banned: [/حدود مطلقة لجميع/, /absolute limits for all/],
      required: [/تُراجع في مرجع API 571/, /belong in the detailed API 571 reference/],
    },
    {
      id: 'rev-api-cui-scenario',
      banned: [/حد عالمي لجميع/, /universal limit for all/],
      required: [/لا يُستخدم نطاق درجة حرارة منفرد كحد عالمي/, /not a universal limit/],
    },
    {
      id: 'rev-pt-acceptance',
      banned: [/جميع كودات الأوعية/, /under any circumstance/i],
      required: [/الإصدار المعتمد/, /Appendix 8/, /AWS D1\.1/],
    },
    {
      id: 'rev-rt-acceptance',
      banned: [/طبقاً لمتطلبات الكود/, /for at least 5 years per code/],
      required: [/الكود والإصدار والعقد/, /API 1104/, /set by the code, edition, contract/],
    },
    {
      id: 'rev-mt-acceptance',
      banned: [/تحت أي ظرف/, /جميع كودات الضغط/, /unconditionally rejectable under all/],
      required: [/القسم 6 من الإصدار المعتمد/, /Clause 6 of the adopted edition/],
    },
    {
      id: 'rev-ut-acceptance',
      banned: [/تنص الكودات العالمية/, /Code thresholds for ultrasonic testing/],
      required: [/الإصدار المعتمد/, /Table 341\.3\.2/],
    },
    {
      id: 'rev-welding-ncr',
      banned: [/بنفس الطريقة وبمعايير متطابقة أو أشد/, /same method.*or stricter/i],
      required: [/مواصفة المالك/, /owner specification/],
    },
  ];
  assert.equal(rules.length, ACADEMIC_REVIEW_REGISTER.length, 'every register entry needs a phrase rule');

  const books = new Map<string, Awaited<ReturnType<typeof loadNdtTextbook>>>();
  for (const rule of rules) {
    const entry = ACADEMIC_REVIEW_REGISTER.find((item) => item.id === rule.id)!;
    assert.ok(entry, `unknown register entry ${rule.id}`);
    if (!books.has(entry.bookId)) books.set(entry.bookId, await loadNdtTextbook(entry.bookId));
    const page = books.get(entry.bookId)!.pages.find((item) => item.pageNumber === entry.pageNumber)!;
    assert.ok(page, `${rule.id}: page missing`);
    const ar = `${page.contentAr}\n${(page.keyPointsAr || []).join('\n')}`;
    const en = `${page.contentEn}\n${(page.keyPointsEn || []).join('\n')}`;
    for (const pattern of rule.banned) {
      assert.ok(!pattern.test(ar), `${rule.id} (ar): banned audited phrase still present: ${pattern}`);
      assert.ok(!pattern.test(en), `${rule.id} (en): banned audited phrase still present: ${pattern}`);
    }
    for (const pattern of rule.required) {
      const hit = pattern.test(ar) || pattern.test(en);
      assert.ok(hit, `${rule.id}: required scope language missing: ${pattern}`);
    }
  }
});

/* ------------------------------------------------------------------ */
/* Phase-1 banner in the reader (rendered)                             */
/* ------------------------------------------------------------------ */

const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  SVGElement: dom.window.SVGElement,
  CustomEvent: dom.window.CustomEvent,
  ResizeObserver: class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(cb, 16).unref(),
  cancelAnimationFrame: (id: NodeJS.Timeout) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});
if (!dom.window.scrollTo) {
  dom.window.scrollTo = (() => {}) as typeof dom.window.scrollTo;
}
Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });

const { render, cleanup, act } = await import('@testing-library/react');
const { NdtTextbookReader } = await import('../src/components/academy/NdtTextbookReader');

test('a publication-blocked page declares its review gate inside the reader', async () => {
  const ui = render(<NdtTextbookReader language="ar" initialBookId="book-vt" initialPageNumber={6} />);
  const banner = await ui.findByTestId('page-technical-review-banner');
  const text = banner.textContent ?? '';
  assert.match(text, /بوابة المراجعة الفنية/, 'banner must name the gate');
  assert.match(text, /خطر مرتفع/, 'banner must show the register risk level');
  assert.match(text, /مراجعة تعليمية|مسودة/, 'banner must show the review status');
  assert.match(text, /الإجراء المطلوب/, 'banner must carry the required action');
  assert.match(text, /حالة الإصلاح/, 'banner must show the recorded content revision');
  assert.match(text, /لا تُستخدم كحد قبول مرجعي/, 'banner must warn against use as an acceptance limit');
  cleanup();
});

test('a clean page of the same book renders no review banner', async () => {
  let ui!: ReturnType<typeof render>;
  await act(async () => {
    ui = render(<NdtTextbookReader language="ar" initialBookId="book-vt" initialPageNumber={1} />);
    await loadNdtTextbook('book-vt');
  });
  const markers = ui.getAllByText(/صفحة 1 من 8/);
  assert.ok(markers.length >= 1, 'page 1 must be rendered before asserting banner absence');
  assert.equal(ui.queryByTestId('page-technical-review-banner'), null, 'ungated page must stay banner-free');
  cleanup();
});
