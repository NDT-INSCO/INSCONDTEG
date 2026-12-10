import assert from 'node:assert/strict';
import test from 'node:test';
import { buildTutorLearningPlan, buildTutorBehaviorInstruction } from '../src/ai/brain/tutorOrchestrator.ts';
import { normaliseTutorRequest } from '../src/ai/contract.ts';

test('page context and selected passage are separated from the learner question', () => {
  const plan = buildTutorLearningPlan([{
    role: 'user',
    content: [
      'Live page context:',
      'Page title: INSCO UT Academy',
      'Exact URL/route: /academy/ut#angle-beam',
      'Current visible heading: Angle Beam Sound Path',
      'Nearby page content: Refracted shear waves travel through the test piece.',
      'Content type: lesson text',
      'Text selected by learner: The probe introduces a refracted shear wave.',
      '',
      'Learner question: Explain this part scientifically.',
    ].join('\n'),
  }]);
  assert.equal(plan.intent, 'selected_text');
  assert.equal(plan.page?.heading, 'Angle Beam Sound Path');
  assert.equal(plan.page?.selectedText, 'The probe introduces a refracted shear wave.');
  assert.match(plan.retrievalQuery, /Angle Beam Sound Path/);
  assert.match(plan.retrievalQuery, /refracted shear wave/i);
  assert.match(plan.resolvedQuestion, /Explain this part scientifically/);
});

test('page-only questions are routed to the current section when no text is selected', () => {
  const plan = buildTutorLearningPlan([{
    role: 'user',
    content: [
      'Live page context:',
      'Page title: INSCO UT Academy',
      'Exact URL/route: /academy/ut',
      'Current visible heading: Beam Spread',
      'Nearby page content: The beam diverges as it propagates.',
      'Content type: lesson text',
      'Learner question: Explain the section currently visible.',
    ].join('\\n'),
  }]);
  assert.equal(plan.intent, 'page_explanation');
  assert.equal(plan.page?.heading, 'Beam Spread');
});


test('structured page context preserves the exact learner question', () => {
  const question = 'Why does the sound path change at the interface?';
  const plan = buildTutorLearningPlan([{ role: 'user', content: question }], {
    title: 'INSCO UT Academy',
    url: '/academy/ut#refraction',
    heading: 'Angle Beam Refraction',
    contentType: 'lesson text',
    selectedText: 'The wave changes direction when it crosses the interface.',
    nearbyText: 'The incident and refracted angles depend on propagation velocities.',
  });
  assert.equal(plan.currentQuestion, question);
  assert.equal(plan.page?.heading, 'Angle Beam Refraction');
  assert.equal(plan.intent, 'selected_text');
  assert.match(plan.retrievalQuery, /sound path change/);
  assert.match(plan.retrievalQuery, /Angle Beam Refraction/);
});

test('Arabic learner confusion cues select foundational, stepwise teaching', () => {
  const plan = buildTutorLearningPlan([{
    role: 'user',
    content: 'مش فاهم الفكرة دي، اشرح ببساطة خطوة بخطوة مع مثال.',
  }]);
  assert.equal(plan.depth, 'foundational');
  assert.equal(plan.pace, 'stepwise');
  assert.ok(plan.signals.includes('explicit_confusion_signal'));
  assert.ok(plan.signals.includes('example_requested'));
  const instruction = buildTutorBehaviorInstruction(plan, 'ar');
  assert.match(instruction, /ابدأ من الأساس/);
  assert.match(instruction, /خطوات قصيرة/);
});

test('short follow-up inherits the immediately preceding learner question', () => {
  const plan = buildTutorLearningPlan([
    { role: 'user', content: 'Explain ultrasonic angle beam inspection and refraction.' },
    { role: 'assistant', content: 'The probe introduces a refracted wave into the material.' },
    { role: 'user', content: 'Why does the angle change?' },
    { role: 'assistant', content: 'The wave refracts at the interface.' },
    { role: 'user', content: 'Why?' },
  ]);
  assert.equal(plan.intent, 'follow_up');
  assert.match(plan.resolvedQuestion, /Why does the angle change/);
  assert.match(plan.resolvedQuestion, /Why\?/);
});

test('live web research is routed for current information, not ordinary definitions', () => {
  const stable = buildTutorLearningPlan([{ role: 'user', content: 'Explain the basic principle of ultrasonic testing.' }]);
  const live = buildTutorLearningPlan([{ role: 'user', content: 'Find the latest edition and recent updates for the applicable ASME standard.' }]);
  const codeQuestion = buildTutorLearningPlan([{ role: 'user', content: 'Explain the ASME acceptance criterion and governing clause.' }]);
  assert.equal(stable.shouldUseLiveResearch, false);
  assert.equal(live.shouldUseLiveResearch, true);
  assert.equal(live.style, 'research');
  assert.equal(codeQuestion.shouldUseLiveResearch, true, 'standard/code questions should seek current primary references when available');
});

test('web query excludes nearby page text and unrelated conversation history', () => {
  const plan = buildTutorLearningPlan([
    { role: 'user', content: 'My earlier unrelated private case details must not go to public search.' },
    { role: 'assistant', content: 'Understood.' },
    { role: 'user', content: [
      'Live page context:',
      'Page title: INSCO Academy',
      'Exact URL/route: /academy/codes',
      'Current visible heading: ASME edition',
      'Nearby page content: confidential customer report should never be sent to search.',
      'Content type: lesson text',
      'Learner question: Find the latest edition and recent changes.',
    ].join('\n') },
  ]);
  assert.match(plan.researchQuery, /latest edition and recent changes/i);
  assert.match(plan.researchQuery, /ASME edition/i);
  assert.doesNotMatch(plan.researchQuery, /confidential|customer report|private case details/i);
});

test('page context is normalised separately and external page URLs are rejected', () => {
  const parsed = normaliseTutorRequest({
    messages: [{ role: 'user', content: 'Why does the wave refract?' }],
    language: 'en',
    pageContext: {
      title: 'UT Academy',
      url: 'https://outside.example/route',
      heading: 'Refraction',
      selectedText: 'The wave changes direction.',
      nearbyText: 'The two media have different propagation velocities.',
      contentType: 'lesson text',
    },
  });
  assert.equal(parsed.ok, true);
  assert.equal(parsed.value?.messages[0]?.content, 'Why does the wave refract?');
  assert.equal(parsed.value?.pageContext?.heading, 'Refraction');
  assert.equal(parsed.value?.pageContext?.url, '');
});



test('an explicit external URL is treated as a page-reading task and removed from search text', () => {
  const url = 'https://www.asme.org/codes-standards';
  const plan = buildTutorLearningPlan([{
    role: 'user',
    content: 'اشرحلي الصفحة دي ' + url,
  }], {
    title: 'List of ASME Codes & Standards',
    url,
    heading: 'Standards',
    contentType: 'external webpage',
    selectedText: '',
    nearbyText: 'ASME offers standards for pressure technology, piping and power plants.',
  });
  assert.equal(plan.intent, 'webpage_explanation');
  assert.equal(plan.shouldUseLiveResearch, true);
  assert.match(plan.retrievalQuery, /Standards/);
  assert.match(plan.researchQuery, /List of ASME Codes & Standards/);
  assert.doesNotMatch(plan.researchQuery, /https?:\/\//i);
});
