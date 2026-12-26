import React from 'react';
import { afterEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', {
  url: 'https://example.org/-Project-/#academy',
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLInputElement: dom.window.HTMLInputElement,
  HTMLSelectElement: dom.window.HTMLSelectElement,
  SVGElement: dom.window.SVGElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
});

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const { KNOWLEDGE_LESSONS } = await import('../src/data/academyKnowledge');
const { NDE_ED_COURSES, NDE_ED_LESSONS } = await import('../src/data/ndeEd');
const { ADVANCED_NDE_LESSONS } = await import('../src/data/inscoAdvancedCourses');
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');
const {
  getNdeEdLessonQuizPack,
  getKnowledgeLessonQuizPack,
} = await import('../src/data/curriculumLessonQuizzes');
const {
  buildExamQuestionPool,
  generateRandomizedCertificationExam,
} = await import('../src/utils/curriculumExamGenerator');
const {
  ALL_LESSON_EXPERIMENT_IDS,
  KNOWLEDGE_LESSON_SIMULATOR_MAP,
  NDE_ED_LESSON_SIMULATOR_MAP,
  KNOWLEDGE_LESSON_FOCUS_MAP,
  NDE_ED_LESSON_FOCUS_MAP,
} = await import('../src/data/lessonSimulatorMap');
const { PRACTICAL_METHODS, PRACTICAL_TASKS } = await import('../src/data/practicalAssessment');
const { QuizDistractorDiscussion } = await import('../src/components/academy/QuizDistractorDiscussion');
const { InteractiveBookExperiment } = await import('../src/components/academy/InteractiveBookExperiment');
const { PracticalAssessmentView } = await import('../src/components/academy/PracticalAssessmentView');

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('NDE-Ed lesson quiz routing stays strictly on-topic without peer leakage', () => {
  assert.equal(NDE_ED_LESSONS.length, 38, 'includes three INSCO supplementary lessons');
  const packsByLessonId = new Map<string, ReturnType<typeof getNdeEdLessonQuizPack>>();

  for (const course of NDE_ED_COURSES) {
    for (const lesson of course.lessons) {
      const pack = getNdeEdLessonQuizPack(course, lesson);
      packsByLessonId.set(lesson.id, pack);
      assert.ok(pack, `Missing quiz pack for ${lesson.id}`);
      assert.equal(pack.questions.length, 4, `${lesson.id} should have exactly 4 on-topic questions`);
      const ids = new Set(pack.questions.map((q) => q.id));
      assert.equal(ids.size, 4, `${lesson.id} contains duplicate question IDs`);
    }
  }
  assert.equal(packsByLessonId.size, NDE_ED_LESSONS.length);

  // vt-perception must never leak bridge-cam / hi-lo / fillet weld gauge questions
  const vtPerceptionPack = packsByLessonId.get('vt-perception')!;
  const vtPerceptionBlob = vtPerceptionPack.questions
    .map((q) => `${q.question.en} ${q.options.map((o) => o.en).join(' ')}`)
    .join(' ')
    .toLowerCase();
  assert.equal(
    /bridge\s*cam|hi-?lo\s*gauge|fillet\s*leg/.test(vtPerceptionBlob),
    false,
    'vt-perception leaked weld-geometry peer questions'
  );

  // ut-principles must never leak calibration block / V1 / DAC questions
  const utPrinciplesPack = packsByLessonId.get('ut-principles')!;
  const utPrinciplesBlob = utPrinciplesPack.questions
    .map((q) => `${q.question.en} ${q.options.map((o) => o.en).join(' ')}`)
    .join(' ')
    .toLowerCase();
  assert.equal(
    /dac\s*curve|iiw\s*v1|basic\s*calibration\s*block/.test(utPrinciplesBlob),
    false,
    'ut-principles leaked calibration peer questions'
  );

  // All 24 knowledge lessons resolve to dedicated 4-question packs and valid modules
  assert.equal(KNOWLEDGE_LESSONS.length, 24);
  for (const kl of KNOWLEDGE_LESSONS) {
    const kPack = getKnowledgeLessonQuizPack(kl);
    assert.ok(kPack.moduleId.length > 0, `Missing default moduleId for ${kl.id}`);
    assert.equal(kPack.questions.length, 4, `Expected 4 questions for ${kl.id}`);
  }
});

test('Level I-III exam pools expand VT/MT/PT and preserve synchronous optionFeedback', () => {
  const level3Pool = buildExamQuestionPool('level3', 'all');
  assert.ok(level3Pool.length >= 12, `Expected >= 12 Level III questions, got ${level3Pool.length}`);
  assert.ok(level3Pool.every((q) => q.level === 'level3'));

  const bothPool = buildExamQuestionPool('both', 'all');
  assert.ok(bothPool.every((q) => q.level !== 'level3'), 'both pool should stay L1+L2 only');

  const allPool = buildExamQuestionPool('all', 'all');
  assert.ok(allPool.some((q) => q.level === 'level1'));
  assert.ok(allPool.some((q) => q.level === 'level2'));
  assert.ok(allPool.some((q) => q.level === 'level3'));

  for (const method of ['VT', 'MT', 'PT'] as const) {
    const methodPool = buildExamQuestionPool('all', method);
    assert.ok(methodPool.length >= 8, `Expected expanded pool for ${method}, got ${methodPool.length}`);
  }

  // Option feedback stays synchronized after randomized option shuffling
  const exam = generateRandomizedCertificationExam({
    level: 'all',
    method: 'all',
    questionCount: allPool.length,
    mode: 'practice',
  });
  assert.equal(exam.passingThresholdPct, 80);
  for (const q of exam.questions) {
    if (q.optionFeedback) {
      assert.equal(q.optionFeedback.ar.length, q.options.ar.length);
      assert.equal(q.optionFeedback.en.length, q.options.en.length);
    }
  }
});

test('QuizDistractorDiscussion renders option analysis and mounts mistake simulator lazily', () => {
  const arUi = render(
    <QuizDistractorDiscussion
      language="ar"
      question="ما أثر تجاوز الحد الأدنى لمسافة الفحص في RT؟"
      options={['يزيد اللاتماثل الهندسي Ug', 'ينعدم اللاتماثل تماماً', 'تقل الحاجة للـ IQI', 'تتحول أشعة جاما إلى صوتية']}
      selectedIndex={1}
      correctIndex={0}
      explanation="زيادة الاقتراب تزيد Ug وفق المعادلة Ug = F*d/D."
      codeReference="ASME Sec V Art 2"
      mistakeSim={{
        experimentId: 'exp-rt-shielding-lab',
        topicFocus: 'ug_iqi',
        preset: { ugF: 3.0, ugD: 250 },
        promptAr: 'شاهد تضخم Ug عند تقليل مسافة المصدر D إلى 250 mm.',
        promptEn: 'Observe Ug growth when reducing D to 250 mm.',
      }}
    />
  );

  assert.ok(arUi.getByText(/ركن مناقشة الخيارات وتفادي الأخطاء/));
  assert.ok(arUi.getByText(/اختيارك \(فخ شائع\)/));
  assert.ok(arUi.getByText(/الصواب المعتمد/));
  assert.equal(arUi.queryByTestId('mistake-simulator-panel'), null);

  fireEvent.click(arUi.getByTestId('try-mistake-sim-btn'));
  assert.ok(arUi.getByTestId('mistake-simulator-panel'));
  assert.ok(arUi.getByTestId('rt-ug-iqi-micro-sim'));
  cleanup();

  const enUi = render(
    <QuizDistractorDiscussion
      language="en"
      question="Why is density checked near the IQI?"
      options={['Confirms 2.0-4.0 H&D contrast window', 'Optional cosmetic note', 'Only for dry PT', 'Replaces calibration']}
      selectedIndex={2}
      correctIndex={0}
      explanation="ASME V T-282 specifies density bounds at the IQI and area of interest."
      mistakeSim={{
        experimentId: 'exp-rt-shielding-lab',
        topicFocus: 'film_density',
        promptAr: 'اختبر تغيّر الكثافة البصرية.',
        promptEn: 'Inspect optical density variation.',
      }}
    />
  );
  assert.ok(enUi.getByText(/Option Discussion & Field Mistake Lab/));
  fireEvent.click(enUi.getByTestId('try-mistake-sim-btn'));
  assert.ok(enUi.getByTestId('rt-film-density-micro-sim'));
});

test('all 24 Knowledge + 66 NDE-Ed/Advanced lessons map cleanly with granular focus and micro-simulators', () => {
  const validExpSet = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);

  assert.equal(Object.keys(KNOWLEDGE_LESSON_FOCUS_MAP).length, 24);
  for (const kl of KNOWLEDGE_LESSONS) {
    const expId = KNOWLEDGE_LESSON_SIMULATOR_MAP[kl.id];
    const focus = KNOWLEDGE_LESSON_FOCUS_MAP[kl.id];
    assert.ok(validExpSet.has(expId), `Invalid experimentId ${expId} for ${kl.id}`);
    assert.ok(focus && focus.length > 0, `Missing KNOWLEDGE_LESSON_FOCUS_MAP entry for ${kl.id}`);
  }

  const allAdvancedAndEd = [...NDE_ED_LESSONS, ...ADVANCED_NDE_LESSONS];
  assert.equal(allAdvancedAndEd.length, 66);
  for (const lesson of allAdvancedAndEd) {
    const expId = NDE_ED_LESSON_SIMULATOR_MAP[lesson.id];
    const focus = NDE_ED_LESSON_FOCUS_MAP[lesson.id];
    assert.ok(validExpSet.has(expId), `Invalid experimentId ${expId} for ${lesson.id}`);
    assert.ok(focus && focus.length > 0, `Missing NDE_ED_LESSON_FOCUS_MAP entry for ${lesson.id}`);
  }

  // New granular micro-simulators render without throwing
  const filmUi = render(
    <InteractiveBookExperiment
      experimentId="exp-rt-shielding-lab"
      language="en"
      scope="lesson"
      topicFocus="film_density"
      initialPreset={{ filmDensity: 3.1 }}
    />
  );
  assert.ok(filmUi.getByTestId('rt-film-density-micro-sim'));
  cleanup();

  const ferriteUi = render(
    <InteractiveBookExperiment
      experimentId="exp-materials-phase-lab"
      language="ar"
      scope="lesson"
      topicFocus="ferrite_pmi"
      initialPreset={{ ferritePct: 8 }}
    />
  );
  assert.ok(ferriteUi.getByTestId('materials-ferrite-pmi-micro-sim'));
});

test('textbook closing pages are substantively enriched and PracticalAssessment spans 11 disciplines', () => {
  assert.equal(NDT_TEXTBOOKS.length, 13);
  for (const book of NDT_TEXTBOOKS) {
    const closingPage = book.pages[book.pages.length - 1];
    const enWords = closingPage.contentEn.trim().split(/\s+/).filter(Boolean).length;
    const arWords = closingPage.contentAr.trim().split(/\s+/).filter(Boolean).length;
    assert.ok(enWords >= 45, `${book.id} closing page contentEn too short (${enWords} words)`);
    assert.ok(arWords >= 45, `${book.id} closing page contentAr too short (${arWords} words)`);
    assert.ok((closingPage.keyPointsEn?.length ?? 0) >= 2, `${book.id} closing page needs keyPointsEn`);
    assert.ok((closingPage.keyPointsAr?.length ?? 0) >= 2, `${book.id} closing page needs keyPointsAr`);

    for (const p of book.pages) {
      if (p.experimentId) {
        assert.ok(p.experimentFocus, `${book.id} p${p.pageNumber} links experimentId without experimentFocus`);
      }
    }
  }

  // Phase 4 batch 3: the bank now covers every declared method, computed from the data.
  const taskMethods = new Set(PRACTICAL_TASKS.map((t) => t.method));
  assert.equal(PRACTICAL_METHODS.length, taskMethods.size, 'every declared method must have at least one task');
  for (const method of PRACTICAL_METHODS) {
    assert.ok(PRACTICAL_TASKS.some((t) => t.method === method), `Missing practical task for ${method}`);
  }
  for (const method of ['PAUT', 'TOFD', 'PWHT', 'COAT', 'CORR', 'AE', 'LT', 'IRT', 'RBI', 'API', 'QAQC'] as const) {
    assert.ok(PRACTICAL_METHODS.includes(method), `Missing practical method ${method}`);
  }

  const ppaUi = render(<PracticalAssessmentView language="en" initialMethod="PAUT" />);
  assert.ok(ppaUi.getByText(/PAUT calibration and encoded S-Scan weld examination/i));
});
