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
  Event: dom.window.Event,
});

const { render, fireEvent, cleanup } = await import('@testing-library/react');
const { KNOWLEDGE_LESSONS } = await import('../src/data/academyKnowledge');
const { NDE_ED_LESSONS } = await import('../src/data/ndeEd');
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');
const {
  ALL_LESSON_EXPERIMENT_IDS,
  KNOWLEDGE_LESSON_SIMULATOR_MAP,
  NDE_ED_LESSON_SIMULATOR_MAP,
  getKnowledgeLessonExperimentId,
  getNdeEdLessonExperimentId,
} = await import('../src/data/lessonSimulatorMap');
const {
  REMAINING_EXPERIMENT_TITLES,
} = await import('../src/components/academy/RemainingLessonSimulators');
const { InteractiveBookExperiment } = await import('../src/components/academy/InteractiveBookExperiment');
const { AcademyKnowledgeLibrary } = await import('../src/components/academy/AcademyKnowledgeLibrary');
const { NdeEdCourseCatalog } = await import('../src/components/academy/NdeEdCourseCatalog');

afterEach(() => {
  cleanup();
  localStorage.clear();
});

test('all KNOWLEDGE_LESSONS and NDE_ED_LESSONS map to valid implemented simulator IDs', () => {
  const validSet = new Set<string>(ALL_LESSON_EXPERIMENT_IDS);

  assert.equal(KNOWLEDGE_LESSONS.length, 24);
  for (const lesson of KNOWLEDGE_LESSONS) {
    assert.ok(
      lesson.id in KNOWLEDGE_LESSON_SIMULATOR_MAP,
      `Missing mapping for KNOWLEDGE_LESSON: ${lesson.id}`
    );
    const expId = getKnowledgeLessonExperimentId(lesson.id);
    assert.ok(validSet.has(expId), `Invalid experimentId ${expId} for ${lesson.id}`);
  }

  assert.equal(NDE_ED_LESSONS.length, 38);
  for (const lesson of NDE_ED_LESSONS) {
    assert.ok(
      lesson.id in NDE_ED_LESSON_SIMULATOR_MAP,
      `Missing mapping for NDE_ED_LESSON: ${lesson.id}`
    );
    const expId = getNdeEdLessonExperimentId(lesson.id);
    assert.ok(validSet.has(expId), `Invalid experimentId ${expId} for ${lesson.id}`);
  }

  const introBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-intro');
  assert.ok(introBook);
  assert.equal(introBook!.pages[2].experimentId, 'exp-safety-qualification-lab');
  assert.equal(introBook!.pages[3].experimentId, 'exp-rbi-ffs-lab');
  assert.equal(introBook!.pages[5].experimentId, 'exp-qaqc-itp-lab');

  const materialsBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-materials');
  assert.ok(materialsBook);
  const pwhtPage = materialsBook!.pages.find((p) => p.pageNumber === 6);
  assert.equal(pwhtPage?.experimentId, 'exp-pwht-thermal-lab');

  const ptBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-pt');
  assert.ok(ptBook);
  assert.equal(ptBook!.pages.find((p) => p.pageNumber === 4)?.experimentId, 'exp-pt-capillary-lab');

  const mtBook = NDT_TEXTBOOKS.find((b) => b.id === 'book-mt');
  assert.ok(mtBook);
  assert.equal(mtBook!.pages.find((p) => p.pageNumber === 3)?.experimentId, 'exp-mt-flux-leakage');
  assert.equal(mtBook!.pages.find((p) => p.pageNumber === 5)?.experimentId, 'exp-mt-flux-leakage');
});

test('all 10 remaining lesson simulators render in EN & AR and respond to user interaction', () => {
  const remainingIds = Object.keys(REMAINING_EXPERIMENT_TITLES) as Array<
    keyof typeof REMAINING_EXPERIMENT_TITLES
  >;
  assert.equal(remainingIds.length, 10);

  for (const expId of remainingIds) {
    const enUi = render(<InteractiveBookExperiment experimentId={expId} language="en" />);
    assert.ok(enUi.getByTestId(`simulator-${expId}`));
    cleanup();

    const arUi = render(<InteractiveBookExperiment experimentId={expId} language="ar" />);
    assert.ok(arUi.getByTestId(`simulator-${expId}`));
    cleanup();
  }

  // Test interactive state transition in QA/QC ITP Gate Auditor
  const itpUi = render(<InteractiveBookExperiment experimentId="exp-qaqc-itp-lab" language="en" />);
  assert.ok(itpUi.getByText(/HOLD POINT BLOCK/));
  fireEvent.click(itpUi.getByRole('button', { name: /Hold Point Sign-off Before PWHT/ }));
  assert.ok(itpUi.getByText(/TRACEABILITY COMPLETE/));
  cleanup();

  // Test interactive state transition in Safety & Qualification Scope Lab
  const qualUi = render(
    <InteractiveBookExperiment experimentId="exp-safety-qualification-lab" language="en" />
  );
  fireEvent.click(qualUi.getByRole('button', { name: /ISO 9712 \/ SNT-TC-1A Scope/ }));
  assert.ok(qualUi.getByText(/Approve Procedures/));
});

test('PWHT Thermal Lab illustrates inside-the-weld stress relief, tempering, and hydrogen outgassing in AR & EN', () => {
  const arUi = render(<InteractiveBookExperiment experimentId="exp-pwht-thermal-lab" language="ar" />);
  assert.ok(arUi.getByTestId('pwht-inside-weld-panel'));
  assert.ok(arUi.getByTestId('pwht-stage-badge'));

  // Jump to As-Welded (0%) -> high stress, untempered martensite
  fireEvent.click(arUi.getByTestId('pwht-lab-stage-0'));
  assert.ok(arUi.getByTestId('pwht-zone-explanation-box').textContent?.includes('التبريد السريع'));

  // Jump to Preheat (12%) -> hydrogen escape stage
  fireEvent.click(arUi.getByTestId('pwht-lab-stage-12'));
  assert.ok(arUi.getByTestId('pwht-stage-badge').textContent?.includes('الهيدروجين'));

  // Jump to Soak (54%) & switch zone to Weld Metal
  fireEvent.click(arUi.getByTestId('pwht-lab-stage-54'));
  fireEvent.click(arUi.getByTestId('pwht-zone-btn-weld_metal'));
  assert.ok(arUi.getByTestId('pwht-zone-explanation-box').textContent?.includes('معدن اللحام'));
  cleanup();

  // Check English mode
  const enUi = render(<InteractiveBookExperiment experimentId="exp-pwht-thermal-lab" language="en" />);
  fireEvent.click(enUi.getByTestId('pwht-lab-stage-54'));
  fireEvent.click(enUi.getByTestId('pwht-zone-btn-fusion_cghaz'));
  assert.ok(enUi.getByTestId('pwht-zone-explanation-box').textContent?.includes('BCT martensite'));
});

test('MT and PT interactive labs illustrate internal magnetic domains, flux leakage, capillary action, and over-wash hazards in AR & EN', () => {
  // MT Lab AR
  const mtAr = render(<InteractiveBookExperiment experimentId="exp-mt-flux-leakage" language="ar" />);
  assert.ok(mtAr.getByTestId('mt-inside-part-panel'));
  fireEvent.click(mtAr.getByTestId('mt-lab-dc-btn'));
  fireEvent.click(mtAr.getByTestId('mt-zone-btn-skin_depth'));
  assert.ok(mtAr.getByTestId('mt-zone-explanation-box').textContent?.includes('~6'));
  fireEvent.click(mtAr.getByTestId('mt-lab-stage-88'));
  assert.ok(mtAr.getByTestId('mt-stage-badge').textContent?.includes('المغنطة'));
  cleanup();

  // PT Lab AR + Over-wash hazard
  const ptAr = render(<InteractiveBookExperiment experimentId="exp-pt-capillary-lab" language="ar" />);
  assert.ok(ptAr.getByTestId('pt-inside-crack-panel'));
  fireEvent.click(ptAr.getByTestId('pt-lab-stage-88'));
  assert.ok(ptAr.getByTestId('pt-stage-badge').textContent?.includes('المظهر'));
  fireEvent.click(ptAr.getByTestId('pt-lab-overwash-checkbox'));
  assert.ok(ptAr.getByTestId('pt-stage-badge').textContent?.includes('الغسيل الجائر'));
  cleanup();

  // PT Lab EN
  const ptEn = render(<InteractiveBookExperiment experimentId="exp-pt-capillary-lab" language="en" />);
  fireEvent.click(ptEn.getByTestId('pt-zone-btn-developer_bleed'));
  assert.ok(ptEn.getByTestId('pt-zone-explanation-box').textContent?.includes('reverse capillary'));
});

test('AcademyKnowledgeLibrary embeds lesson simulator inside opened lessons', () => {
  const ui = render(<AcademyKnowledgeLibrary language="ar" onCurriculum={() => {}} />);
  fireEvent.click(ui.getAllByRole('button', { name: /القياس والوحدات وعدم اليقين/ })[0]);
  assert.ok(ui.getByTestId('knowledge-lesson-simulator'));
  assert.ok(ui.getByTestId('simulator-exp-measurement-uncertainty'));
});

test('NdeEdCourseCatalog embeds lesson simulator inside LessonPlayer', () => {
  localStorage.setItem(
    'insco_nde_ed_progress_v1',
    JSON.stringify({
      completedLessons: ['vt-perception'],
      quizAnswers: {},
      exercisesRevealed: [],
      finalScores: {},
      updatedAt: new Date().toISOString(),
    })
  );
  const ui = render(<NdeEdCourseCatalog language="en" initialCourseId="nde-vt" />);
  fireEvent.click(ui.getAllByRole('button', { name: /Measuring weld joint geometry/i })[0]);
  assert.ok(ui.getByTestId('nde-ed-lesson-simulator'));
  assert.ok(ui.getByTestId('simulator-exp-vt-weld-geometry'));
});

test('topicFocus renders only the page topic micro-simulation and companion bars link simulator pages back to textbooks', async () => {
  const { SimulatorLessonCompanionBar } = await import('../src/components/academy/SimulatorLessonCompanionBar');

  // RT Page 3 (Ug & IQI) shows focused Ug/IQI micro-sim, NOT full spatial panel
  const ugUi = render(
    <InteractiveBookExperiment
      experimentId="exp-rt-shielding-lab"
      language="en"
      scope="lesson"
      topicFocus="ug_iqi"
    />
  );
  assert.ok(ugUi.getByTestId('rt-ug-iqi-micro-sim'));
  assert.equal(ugUi.queryByTestId('book-spatial-ar-4d-7d-exp-rt-shielding-lab'), null);
  assert.ok(ugUi.getByTestId('lesson-open-full-simulator-btn'));
  cleanup();

  // Coating Page 1 (Corrosion Cell) shows interactive 4-element corrosion cell breaker
  const cellUi = render(
    <InteractiveBookExperiment
      experimentId="exp-coating-dewpoint-lab"
      language="en"
      scope="lesson"
      topicFocus="corrosion_cell"
    />
  );
  const cellPanel = cellUi.getByTestId('coating-corrosion-cell-micro-sim');
  assert.ok(cellPanel);
  assert.ok(cellPanel.textContent?.includes('active galvanic corrosion proceeds'));
  fireEvent.click(cellUi.getByTestId('corr-cell-electrolyte'));
  assert.ok(cellPanel.textContent?.includes('Corrosion Halted'));
  cleanup();

  // Focused qual topic hides the ALARA switcher button
  const qualUi = render(
    <InteractiveBookExperiment
      experimentId="exp-safety-qualification-lab"
      language="en"
      scope="lesson"
      topicFocus="qual"
    />
  );
  assert.ok(qualUi.getByText(/Approve Procedures/));
  assert.equal(qualUi.queryByRole('button', { name: /ALARA Radiation Safety/i }), null);
  cleanup();

  // Companion bar on simulator pages opens the exact textbook bookId & pageNumber
  let navigated: { bookId: string; pageNumber: number } | null = null;
  const companionUi = render(
    <SimulatorLessonCompanionBar
      language="ar"
      practiceKey="eddy_current_console"
      onOpenTextbook={(bookId, pageNumber) => {
        navigated = { bookId, pageNumber };
      }}
    />
  );
  assert.ok(companionUi.getByTestId('simulator-lesson-companion-bar'));
  fireEvent.click(companionUi.getByTestId('companion-open-textbook-btn'));
  assert.deepEqual(navigated, { bookId: 'book-et', pageNumber: 2 });
});

test('remaining and core lesson simulators render animated SVG visualizers and responsive 4D scrub controls', () => {
  const sliderIds = [
    'exp-measurement-uncertainty',
    'exp-vt-weld-geometry',
    'exp-acoustic-impedance',
    'exp-welding-heat-wps',
    'exp-corrosion-remaining-life',
    'exp-coating-dewpoint-lab',
  ] as const;

  for (const expId of sliderIds) {
    const ui = render(<InteractiveBookExperiment experimentId={expId} language="ar" scope="lesson" />);
    assert.ok(ui.getByTestId(`sim-4d-play-${expId}`), `Missing 4D play toggle for ${expId}`);
    const slider = ui.getByTestId(`sim-4d-slider-${expId}`) as HTMLInputElement;
    fireEvent.change(slider, { target: { value: '75' } });
    assert.equal(slider.value, '75');
    assert.ok(ui.container.querySelector('svg'), `Missing SVG visualizer in ${expId}`);
    assert.equal(ui.queryByTestId(`book-spatial-ar-4d-7d-${expId}`), null);
    cleanup();
  }

  const svgLessonIds = [
    'exp-rbi-ffs-lab',
    'exp-qaqc-itp-lab',
    'exp-safety-qualification-lab',
    'exp-vt-optics-lab',
    'exp-materials-phase-lab',
    'exp-tofd-diffraction-lab',
    'exp-welding-flaw-evaluator',
    'exp-ae-kaiser-felicity',
    'exp-lt-vacuum-leak',
    'exp-irt-blackbody-emissivity',
    'exp-irt-electrical-hotspot',
  ] as const;

  for (const expId of svgLessonIds) {
    const ui = render(<InteractiveBookExperiment experimentId={expId} language="en" scope="lesson" />);
    assert.ok(ui.container.querySelector('svg'), `Missing animated SVG diagram for ${expId}`);
    assert.equal(ui.queryByTestId(`book-spatial-ar-4d-7d-${expId}`), null);
    cleanup();
  }
});

