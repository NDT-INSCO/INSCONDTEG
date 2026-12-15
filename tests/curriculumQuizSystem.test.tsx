import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { ENGINEERING_DISCIPLINES } from '../src/data/academyCurriculum';
import { SPECIALTY_TEACHING_EXPANSION_IDS } from '../src/data/curriculum/enrichment/specialtyTeachingExpansion';
import { SPECIALTY_MODULE_QUIZZES } from '../src/data/curriculum/enrichment/specialtyModuleQuizzes';
import { NDE_ED_COURSES, NDE_ED_LESSONS } from '../src/data/ndeEd';
import {
  getAllCurriculumQuizPacks,
  getModuleQuizPack,
  getNdeEdLessonQuizPack,
} from '../src/data/curriculumLessonQuizzes';
import {
  getTotalEarnedQuizXp,
  submitLessonQuizAttempt,
} from '../src/utils/lessonQuizStore';
import { getKnowledgeLeaderboard } from '../src/utils/knowledgeLeaderboardService';
import { isModuleCompleted } from '../src/utils/curriculumProgress';
import { buildTrainingSyllabusDocument } from '../src/utils/trainingSyllabusGenerator';
import { NDE_ED_PROGRESS_KEY } from '../src/utils/ndeEdProgress';
import { DisciplineCurriculumView } from '../src/components/academy/DisciplineCurriculumView';
import { CurriculumQuizEngine } from '../src/components/academy/CurriculumQuizEngine';
import { NdeEdCourseCatalog } from '../src/components/academy/NdeEdCourseCatalog';
import { KnowledgeLeaderboard } from '../src/components/academy/KnowledgeLeaderboard';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
});

const { render, fireEvent, cleanup } = await import('@testing-library/react');

afterEach(() => {
  cleanup();
  dom.window.localStorage.clear();
});

test('Every accredited curriculum module across all 8 disciplines and every NDE-Ed lesson has a multi-question quiz pack', () => {
  const curriculumPacks = getAllCurriculumQuizPacks();
  assert.equal(ENGINEERING_DISCIPLINES.length, 8);
  assert.equal(curriculumPacks.length, 56, `Expected 56 module quiz packs across all 8 disciplines, got ${curriculumPacks.length}`);

  const seenQuestionIds = new Set<string>();
  for (const pack of curriculumPacks) {
    assert.ok(pack.questions.length >= 3, `Pack ${pack.packId} should have >=3 questions`);
    for (const q of pack.questions) {
      assert.ok(!seenQuestionIds.has(q.id), `Duplicate or fallback quiz question id ${q.id} in ${pack.packId}`);
      seenQuestionIds.add(q.id);
      assert.ok(q.question.ar.length > 10 && q.question.en.length > 10);
      assert.ok(q.options.length >= 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      assert.ok(q.explanation.ar.length > 10 && q.explanation.en.length > 10);
    }
  }

  let ndeLessonCount = 0;
  for (const course of NDE_ED_COURSES) {
    for (const lesson of course.lessons) {
      const ndePack = getNdeEdLessonQuizPack(course, lesson);
      assert.equal(ndePack.questions.length, 4);
      ndeLessonCount += 1;
    }
  }
  // Counted from the catalogue itself: the constant 35 went stale the moment a course
  // gained a lesson, and a red build then said «curriculum broken» about a curriculum
  // that had simply grown. Every lesson still has to carry a four-question pack.
  const catalogueLessons = NDE_ED_COURSES.reduce((total, course) => total + course.lessons.length, 0);
  assert.ok(catalogueLessons >= 35, 'the NDE-Ed catalogue must not shrink');
  assert.equal(ndeLessonCount, catalogueLessons);
});

test('submitLessonQuizAttempt awards XP, prevents duplicate retake farming, awards improvement deltas, and climbs Leaderboard', () => {
  const initialBoard = getKnowledgeLeaderboard({ timeframe: 'all_time', sortMetric: 'xp' });
  const initialXp = initialBoard.currentUser.xp;

  const pack = getModuleQuizPack('mod_weld_1', 'welding_inspection');
  assert.equal(isModuleCompleted('mod_weld_1'), false);

  // 1st attempt: 1 out of 4 correct (25% -> fail)
  const partialAnswers: Record<string, number> = {};
  pack.questions.forEach((q, idx) => {
    partialAnswers[q.id] = idx === 0 ? q.correctIndex : (q.correctIndex + 1) % q.options.length;
  });

  const firstAttempt = submitLessonQuizAttempt(pack, partialAnswers);
  assert.equal(firstAttempt.correctCount, 1);
  assert.equal(firstAttempt.passed, false);
  assert.equal(firstAttempt.xpEarnedNow, 25);
  assert.equal(isModuleCompleted('mod_weld_1'), false);

  // 2nd attempt with identical 1/3 score -> 0 additional XP (anti-farming)
  const repeatSame = submitLessonQuizAttempt(pack, partialAnswers);
  assert.equal(repeatSame.xpEarnedNow, 0);
  assert.equal(getTotalEarnedQuizXp(), 25);

  // 3rd attempt: 4 out of 4 correct (100% -> pass + mastery bonus = 4*25 + 40 + 35 = 175 XP -> delta +150 XP)
  const perfectAnswers: Record<string, number> = {};
  pack.questions.forEach((q) => {
    perfectAnswers[q.id] = q.correctIndex;
  });

  const improvedAttempt = submitLessonQuizAttempt(pack, perfectAnswers);
  assert.equal(improvedAttempt.scorePct, 100);
  assert.equal(improvedAttempt.passed, true);
  assert.equal(improvedAttempt.xpEarnedNow, 150);
  assert.equal(getTotalEarnedQuizXp(), 175);
  assert.equal(isModuleCompleted('mod_weld_1'), true);
  assert.ok(improvedAttempt.newTotalXp > initialXp);

  // Pass 6 more discipline modules (total 7 passed -> >1940 XP, surpassing #8 at 1840 XP) and verify Leaderboard XP & Rank advance
  for (const modId of [
    'mod_pwht_1',
    'mod_api_1',
    'mod_coat_1',
    'mod_adv_ut',
    'mod_qaqc_1',
    'mod_integrity_1',
  ]) {
    const p = getModuleQuizPack(modId);
    const ans: Record<string, number> = {};
    p.questions.forEach((q) => {
      ans[q.id] = q.correctIndex;
    });
    submitLessonQuizAttempt(p, ans);
  }

  const finalBoard = getKnowledgeLeaderboard({ timeframe: 'all_time', sortMetric: 'xp' });
  assert.ok(finalBoard.currentUser.xp > initialXp + 1000);
  assert.ok(finalBoard.currentUserRank < initialBoard.currentUserRank);
});

test('DisciplineCurriculumView (Arabic RTL) lets trainee complete post-lesson quiz with instant results and XP leaderboard navigation', () => {
  let leaderboardOpened = false;
  const ui = render(
    <DisciplineCurriculumView
      language="ar"
      targetDisciplineId="api_inspection"
      onOpenLeaderboard={() => {
        leaderboardOpened = true;
      }}
    />
  );

  assert.equal(ui.container.firstElementChild?.getAttribute('dir'), 'rtl');

  // Open post-lesson quiz for first API module (mod_api_1)
  const openQuizButtons = ui.getAllByText(/اختبر معلوماتك بعد الدرس \(\+XP\)/i);
  assert.ok(openQuizButtons.length >= 2);
  fireEvent.click(openQuizButtons[0]);

  const pack = getModuleQuizPack('mod_api_1', 'api_inspection');

  // Answer Q1 correctly and click instant answer check
  fireEvent.click(ui.getByTestId(`quiz-option-${pack.questions[0].correctIndex}`));
  fireEvent.click(ui.getByText(/تحقق من الإجابة الفورية/));
  assert.ok(ui.getByText(/إجابة صحيحة \(\+25 XP\)/));

  // Answer remaining questions
  for (let i = 1; i < pack.questions.length; i++) {
    fireEvent.click(ui.getByText(/السؤال التالي/));
    const q = pack.questions[i];
    fireEvent.click(ui.getByTestId(`quiz-option-${q.correctIndex}`));
  }

  // Submit quiz & claim XP
  fireEvent.click(ui.getByText(/إنهاء الاختبار واحتساب XP/));

  // Instant final results & XP banner displayed
  assert.ok(ui.getByText(/اجتزت اختبار الدرس بنجاح/));
  assert.ok(ui.getAllByText(/\+175 XP/).length > 0);

  // Navigate to Leaderboard CTA
  const lbButtons = ui.getAllByText(/عرض لوحة المتصدرين \(XP\)/);
  fireEvent.click(lbButtons[0]);
  assert.equal(leaderboardOpened, true);
});

test('NdeEdCourseCatalog embeds interactive Post-Lesson Quiz (+XP) inside LessonPlayer and updates KnowledgeLeaderboard', () => {
  const targetCourse = NDE_ED_COURSES[4]; // Ultrasonic Testing course
  const firstLesson = targetCourse.lessons[0];

  /**
   * Lessons carry explicit `prerequisiteLessonIds`, so a fresh browser shows them
   * locked and the row is (correctly) disabled — a click would be a no-op and the
   * test would silently assert nothing. Mark the transitive prerequisite chain as
   * completed the way a learner's stored progress would, then open the lesson.
   */
  const prerequisiteIds = new Set<string>();
  const pending = [...(firstLesson.prerequisiteLessonIds || [])];
  while (pending.length > 0) {
    const id = pending.pop() as string;
    if (prerequisiteIds.has(id)) continue;
    prerequisiteIds.add(id);
    const required = NDE_ED_LESSONS.find(lesson => lesson.id === id);
    pending.push(...(required?.prerequisiteLessonIds || []));
  }
  dom.window.localStorage.setItem(NDE_ED_PROGRESS_KEY, JSON.stringify({
    completedLessons: [...prerequisiteIds],
    quizAnswers: {},
    exercisesRevealed: [],
    finalScores: {},
    updatedAt: new Date().toISOString(),
  }));

  const courseUi = render(<NdeEdCourseCatalog language="en" initialCourseId={targetCourse.id} />);

  /**
   * The title appears twice by design — once as a catalogue row, once as the player
   * heading — so `getByText` matched two elements. What the test means is “open the
   * lesson”, which is the occurrence that is actually a control.
   */
  const lessonEntries = courseUi.getAllByText(firstLesson.title.en);
  assert.ok(lessonEntries.length >= 1, 'the lesson is listed');
  const lessonRow = lessonEntries
    .map(entry => entry.closest('button, [role="button"]'))
    .find((element): element is HTMLElement => Boolean(element));
  assert.ok(lessonRow, 'the catalogue row is a real control');
  fireEvent.click(lessonRow!);

  // Expand post-lesson interactive quiz
  fireEvent.click(courseUi.getByText(/Start Interactive Lesson Quiz \(\+XP\)/i));

  const pack = getNdeEdLessonQuizPack(targetCourse, firstLesson);

  for (let i = 0; i < pack.questions.length; i++) {
    if (i > 0) {
      fireEvent.click(courseUi.getByText(/Next Question/i));
    }
    fireEvent.click(courseUi.getByTestId(`quiz-option-${pack.questions[i].correctIndex}`));
  }

  fireEvent.click(courseUi.getByText(/Submit Quiz & Claim XP/i));
  assert.ok(courseUi.getByText(/Lesson Quiz Passed/i));
  assert.ok(courseUi.getAllByText(/\+175 XP/).length >= 2);

  cleanup();

  // Render CurriculumQuizEngine & KnowledgeLeaderboard to confirm live synced XP & recent activity
  const engineUi = render(<CurriculumQuizEngine language="en" />);
  assert.ok(engineUi.getByText(/\+175 XP from lesson quizzes/i));
  cleanup();

  const boardAfter = getKnowledgeLeaderboard({ timeframe: 'all_time', sortMetric: 'xp' });
  assert.match(boardAfter.currentUser.recentActivity.actionEn, /Sound generation/i);

  const lbUi = render(<KnowledgeLeaderboard language="en" />);
  assert.ok(lbUi.getAllByText(new RegExp(boardAfter.currentUser.xp.toLocaleString())).length > 0);
  assert.ok(lbUi.getAllByText(/100% Code Mastery|Curriculum Quiz Qualifier/i).length > 0);
});

test('All 8 disciplines include Level 1-3 stages with developmental explanations, worked examples, and interactive Code Study drills', () => {
  let totalModules = 0;

  for (const disc of ENGINEERING_DISCIPLINES) {
    const levelIds = disc.levels.map((l) => l.levelId);
    assert.ok(levelIds.includes('level1'), `${disc.id} missing level1`);
    assert.ok(levelIds.includes('level2'), `${disc.id} missing level2`);
    assert.ok(levelIds.includes('level3'), `${disc.id} missing level3`);

    for (const lvl of disc.levels) {
      assert.ok(lvl.modules.length >= 2, `${disc.id}:${lvl.levelId} should have >=2 modules`);
      assert.ok((lvl.keyFormulas?.length || 0) >= 1, `${disc.id}:${lvl.levelId} missing keyFormulas`);
      assert.ok((lvl.practicalSkillsChecklist?.length || 0) >= 1, `${disc.id}:${lvl.levelId} missing practicalSkillsChecklist`);
      assert.ok((lvl.referenceTextbooks?.length || 0) >= 1, `${disc.id}:${lvl.levelId} missing referenceTextbooks`);

      for (const mod of lvl.modules) {
        totalModules += 1;
        assert.ok((mod.explanationSections?.length || 0) >= 1, `${mod.id} missing explanationSections`);
        assert.ok((mod.workedExamples?.length || 0) >= 1, `${mod.id} missing workedExamples`);
        assert.ok(mod.codeTraining, `${mod.id} missing codeTraining`);
        assert.ok(mod.codeTraining.clauseGuide.length >= 1, `${mod.id} missing clauseGuide`);
        assert.ok(mod.codeTraining.drills.length >= 1, `${mod.id} missing code drills`);
        for (const drill of mod.codeTraining.drills) {
          assert.ok(drill.optionsAr.length >= 4 && drill.optionsEn.length >= 4);
          assert.ok(drill.correctIndex >= 0 && drill.correctIndex < drill.optionsAr.length);
          assert.ok(drill.governingClause.length > 2);
        }
      }
    }
  }

  assert.equal(totalModules, 56);
});


test('All 56 engineering modules receive expanded teaching, worked examples, practical drills and a dedicated fourth question', () => {
  const allModules = ENGINEERING_DISCIPLINES
    .flatMap((discipline) => discipline.levels.flatMap((level) => level.modules.map((module) => module.id)))
    .sort();

  assert.equal(allModules.length, 56);
  assert.deepEqual([...SPECIALTY_TEACHING_EXPANSION_IDS].sort(), allModules);
  assert.deepEqual(Object.keys(SPECIALTY_MODULE_QUIZZES).sort(), allModules);

  for (const discipline of ENGINEERING_DISCIPLINES) {
    for (const level of discipline.levels) {
      for (const module of level.modules) {
        assert.ok((module.explanationSections?.length || 0) >= 2, `${module.id} needs at least two explanation sections`);
        assert.ok((module.workedExamples?.length || 0) >= 2, `${module.id} needs at least two worked examples`);
        assert.ok((module.codeTraining?.drills.length || 0) >= 2, `${module.id} needs at least two practical decision drills`);
        const pack = getModuleQuizPack(module.id, discipline.id);
        assert.equal(pack.questions.length, 4, `${module.id} should have four topic-specific questions`);
      }
    }
  }
});

test('A newly added curriculum module cannot silently inherit a generic foundation quiz', () => {
  assert.throws(
    () => getModuleQuizPack('unmapped_new_module_for_test'),
    /No curriculum-specific quiz bank found/
  );
});


test('The downloadable syllabus includes expanded explanations, worked examples and practical drills', () => {
  const document = buildTrainingSyllabusDocument('ar');
  assert.equal(document.stats.disciplineCount, 8);
  assert.equal(document.stats.moduleCount, 56);
  assert.ok(document.content.includes('التسلسل التطبيقي: من المتطلب إلى الدليل والقرار'));
  assert.ok(document.content.includes('أمثلة محلولة'));
  assert.ok(document.content.includes('التدريبات العملية واتخاذ القرار'));
  assert.ok(document.content.includes('مثال تطبيقي: تدقيق سلسلة WPS/PQR/WPQ قبل بدء وصلة إنتاج'));
  // The enrichment set was rewritten in the curriculum expansion: assert the drill
  // that exists now (a rescue plan that cannot be executed), not the retired wording.
  assert.ok(
    document.content.includes('تمرين خطة إنقاذ غير قابلة للتنفيذ'),
    'practical drills must name a real scenario, not a heading'
  );
});

test('DisciplineCurriculumView renders Level 2/3 dossier, worked examples, and interactive Code Study drills with instant feedback', () => {
  const ui = render(
    <DisciplineCurriculumView
      language="ar"
      targetDisciplineId="welding_inspection"
      targetLevelIdx={2}
    />
  );

  // Open Level 3 dossier (formulas, skills, textbooks)
  fireEvent.click(ui.getByTestId('toggle-level-dossier'));
  assert.ok(ui.getByText(/المعادلات الهندسية/));

  // Locate first Level 3 module (mod_weld_3_eng) and inspect Explanations, Examples, and Code Drills
  const modId = 'mod_weld_3_eng';
  fireEvent.click(ui.getByTestId(`module-tab-explanations-${modId}`));
  assert.ok(ui.getByTestId(`module-study-workbench-${modId}`));

  fireEvent.click(ui.getByTestId(`module-tab-examples-${modId}`));
  // Every module renders its own engineering conclusion, so more than one match is
  // the correct state of a page listing modules.
  assert.ok(ui.getAllByText(/الخلاصة الهندسية:/).length > 0);

  fireEvent.click(ui.getByTestId(`module-tab-code-${modId}`));

  const weldDisc = ENGINEERING_DISCIPLINES.find((d) => d.id === 'welding_inspection')!;
  const l3Mod = weldDisc.levels[2].modules[0];
  const drill = l3Mod.codeTraining!.drills[0];

  fireEvent.click(ui.getByTestId(`drill-option-${drill.id}-${drill.correctIndex}`));
  fireEvent.click(ui.getByTestId(`drill-check-${drill.id}`));

  const feedback = ui.getByTestId(`drill-feedback-${drill.id}`);
  assert.match(feedback.textContent || '', /قرار كودي سليم/);
  assert.ok(feedback.textContent?.includes(drill.governingClause));
});
