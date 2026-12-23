import React from 'react';
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://ndt-insco.github.io/-Project-/#ask_ai', pretendToBeVisual: true });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  MouseEvent: dom.window.MouseEvent,
  KeyboardEvent: dom.window.KeyboardEvent,
  requestAnimationFrame: (cb: FrameRequestCallback) => setTimeout(() => cb(Date.now()), 16).unref(),
  cancelAnimationFrame: (id: ReturnType<typeof setTimeout>) => clearTimeout(id),
  IS_REACT_ACT_ENVIRONMENT: true,
});

// A static deployment has no /api/ai/* at all: fetch fails on the network layer.
const failingFetch = async (): Promise<Response> => {
  throw new TypeError('Failed to fetch');
};
Object.assign(globalThis, { fetch: failingFetch });
const FAILING_FETCH = globalThis.fetch;

const { EducationalAcademy } = await import('../src/components/EducationalAcademy');
const { VirtualEngineer } = await import('../src/components/academy/VirtualEngineer');
const { VirtualEngineerClassroomBoard, inferBoardTopic, deriveExplanationSteps } = await import('../src/components/academy/VirtualEngineerClassroomBoard');
const { SemanticSearchBar } = await import('../src/components/academy/SemanticSearchBar');
const { LAB_LESSON_BRIDGE_EVENT } = await import('../src/utils/labLessonBridge');
const { render, cleanup, fireEvent, waitFor } = await import('@testing-library/react');

const OLD_CANNED_TEXT = 'في تقنيات الفحص غير الإتلافي والمعالجة الحرارية، يتم تطبيق مواصفات ASME';


test('the virtual engineer identifies the current page section and offers page-aware prompts', async () => {
  const originalRect = HTMLElement.prototype.getBoundingClientRect;
  HTMLElement.prototype.getBoundingClientRect = () => ({
    x: 0, y: 10, width: 100, height: 20, top: 10, right: 100, bottom: 30, left: 0,
    toJSON: () => ({}),
  }) as DOMRect;
  const ui = render(
    <div data-portal="academy">
      <main>
        <h1>Ultrasonic Testing</h1>
        <section><h2>Angle Beam Sound Path</h2><p>Refracted shear waves travel through the test piece and reflect from boundaries.</p></section>
        <VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />
      </main>
    </div>
  );
  try {
    const launcher = buttonWith(ui.container, /Virtual Engineer/);
    assert.ok(launcher);
    fireEvent.click(launcher!);
    assert.match(ui.container.textContent || '', /Angle Beam Sound Path/);
    assert.match(ui.container.textContent || '', /Explain this page/);
    assert.match(ui.container.textContent || '', /Explain current section/);
    await waitFor(() => {
      assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'ut', 'the opening diagram follows the visible UT lesson');
    });
  } finally {
    cleanup();
    HTMLElement.prototype.getBoundingClientRect = originalRect;
  }
});

test('the virtual engineer keeps its classroom visible for general lessons and can explicitly search public sources', async () => {
  const originalFetch = globalThis.fetch;
  const requests: Array<Record<string, unknown>> = [];
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>);
      return new Response(sseAnswer([
        'WPS and PQR explanation with external research.',
        '',
        '$$N = \\frac{D^2 \\cdot f}{4 \\cdot v}$$',
        '',
        '| Term | Meaning |',
        '| --- | --- |',
        '| PQR | Qualification record |',
      ].join('\n')), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  };

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    assert.ok(ui.container.querySelector('[data-testid="ve-classroom"]'), 'classroom is not hidden on general lesson routes');
    assert.ok(ui.container.querySelector('.ve-instructor'), 'the animated instructor is always part of the classroom');

    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain WPS and PQR qualification requirements' } });
    fireEvent.click(ui.container.querySelector('[data-testid="ve-external-research"]') as HTMLButtonElement);

    await waitFor(() => assert.equal(requests.length, 1));
    assert.equal(requests[0].externalResearch, true, 'the explicit research action must reach the tutor gateway');
    await waitFor(() => assert.match(ui.container.textContent || '', /external research/));
    assert.ok(ui.container.querySelector('.ve-answer .katex'), 'Virtual Engineer equations are typeset');
    assert.ok(ui.container.querySelector('.ve-answer table'), 'Virtual Engineer Markdown tables render');
    await waitFor(() => {
      assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'welding');
      assert.ok(ui.container.querySelector('svg[aria-label="Weld joint teaching cross-section"]'));
    });
    assert.ok(ui.container.querySelector('[data-testid="ve-research-platform-links"]'), 'external scholarly search platforms are always offered for a usable question');
  } finally {
    cleanup();
    globalThis.fetch = originalFetch;
  }
});

test('the virtual engineer renders Google Search suggestions and grounded sources separately', async () => {
  const suggestion = '<style>.chip{font:14px Arial}</style><a href="https://www.google.com/search?q=ultrasonic+testing">Search ultrasonic testing</a>';
  const googleUrl = 'https://asnt.org/ndt-resources';
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, init) => {
    const url = String(input);
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify({
        configured: true,
        reason: 'ok',
        model: 'test-model',
        deepModel: 'test-deep-model',
        limits: { messages: 20 },
        retrieval: { documents: 12, ready: true },
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      const meta = {
        model: 'test-model',
        citations: [{
          id: 'google-1',
          kind: 'web',
          title: { ar: 'موارد الفحص غير الإتلافي', en: 'NDT resources' },
          bookId: 'google-search-grounding',
          score: 0,
          reviewed: false,
          sourceType: 'web-search',
          researchProvider: 'google',
          url: googleUrl,
        }],
        retrieved: 1,
        confident: true,
        elapsedMs: 10,
        source: 'web',
        googleSearchSuggestionHtml: suggestion,
      };
      const events = [
        { type: 'meta', meta },
        { type: 'delta', text: 'Grounded explanation from Google sources.' },
        { type: 'done' },
      ];
      const body = events.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('');
      return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } });
    }
    return new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } });
  };

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    const launcher = buttonWith(ui.container, /Virtual Engineer/);
    assert.ok(launcher);
    fireEvent.click(launcher!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    assert.ok(input, 'tutor input is shown');
    fireEvent.change(input, { target: { value: 'Explain ultrasonic testing using current sources.' } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => {
      assert.match(ui.container.textContent || '', /Grounded explanation from Google sources/);
      assert.ok(ui.container.querySelector('.ve-google-search-suggestions iframe'));
    });

    const frame = ui.container.querySelector('.ve-google-search-suggestions iframe') as HTMLIFrameElement;
    assert.equal(frame.getAttribute('srcdoc'), suggestion);
    assert.match(frame.getAttribute('sandbox') || '', /allow-popups/);
    assert.doesNotMatch(frame.getAttribute('sandbox') || '', /allow-same-origin|allow-scripts/);
    const sourceLink = [...ui.container.querySelectorAll('.ve-google-citations a')].find(a => a.getAttribute('href') === googleUrl);
    assert.ok(sourceLink, 'the Google grounded URL is displayed in the separate citation group');
    assert.match(ui.container.textContent || '', /Google Search suggestion/);
  } finally {
    cleanup();
    globalThis.fetch = originalFetch;
  }
});

test('the virtual engineer offers direct academic platform searches beside scholarly citations', async () => {
  const originalFetch = globalThis.fetch;
  const query = 'Find recent PAUT research on corrosion';
  const citations = [
    {
      id: 'crossref-1',
      kind: 'web',
      title: { ar: 'بحث Crossref', en: 'Crossref paper record' },
      bookId: 'crossref-search',
      score: 0,
      reviewed: false,
      sourceType: 'web-search',
      researchProvider: 'crossref',
      url: 'https://doi.org/10.1234/example.paut.paper',
    },
    {
      id: 'openalex-1',
      kind: 'web',
      title: { ar: 'بحث OpenAlex', en: 'OpenAlex paper record' },
      bookId: 'openalex-search',
      score: 0,
      reviewed: false,
      sourceType: 'web-search',
      researchProvider: 'openalex',
      url: 'https://openalex.org/W123456',
    },
  ];
  globalThis.fetch = async input => {
    const url = String(input);
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      const events = [
        { type: 'meta', meta: { model: 'insco-local-1', citations, retrieved: 2, confident: true, elapsedMs: 1, source: 'web', provider: 'local' } },
        { type: 'delta', text: 'Scholarly discovery links for PAUT research.' },
        { type: 'done' },
      ];
      const body = events.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('');
      return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } });
    }
    return new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } });
  };

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    const launcher = buttonWith(ui.container, /Virtual Engineer/);
    assert.ok(launcher);
    fireEvent.click(launcher!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    assert.ok(input);
    fireEvent.change(input, { target: { value: query } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => {
      assert.ok(ui.container.querySelector('[data-testid="ve-research-platform-links"]'));
    });
    const links = [...ui.container.querySelectorAll('[data-testid="ve-research-platform-links"] a')];
    const byLabel = (label: string) => links.find(link => link.textContent === label);
    assert.equal(byLabel('Google Scholar')?.getAttribute('href'), `https://scholar.google.com/scholar?q=${encodeURIComponent(query)}`);
    assert.equal(byLabel('Semantic Scholar')?.getAttribute('href'), `https://www.semanticscholar.org/search?q=${encodeURIComponent(query)}`);
    assert.equal(byLabel('OpenAlex')?.getAttribute('href'), `https://openalex.org/works?search=${encodeURIComponent(query)}`);
    assert.equal(byLabel('Crossref')?.getAttribute('href'), `https://search.crossref.org/?q=${encodeURIComponent(query)}`);
    assert.ok(links.every(link => link.getAttribute('target') === '_blank'));
  } finally {
    cleanup();
    globalThis.fetch = originalFetch;
  }
});

test('tutor citations open their exact textbook page or university course', async () => {
  const originalFetch = globalThis.fetch;
  const query = 'Explain ultrasonic calibration';
  const citations = [
    {
      id: 'book-ut#p7',
      kind: 'textbook',
      title: { ar: 'أساسيات الموجات فوق الصوتية', en: 'Ultrasonic Testing Fundamentals' },
      bookId: 'book-ut',
      pageNumber: 7,
      score: 9,
      reviewed: true,
      sourceType: 'site-library',
    },
    {
      id: 'course-nde-vt#lesson-2',
      kind: 'lesson',
      title: { ar: 'الدرس الثاني في الفحص البصري', en: 'Visual Testing — Lesson 2' },
      bookId: 'course-nde-vt',
      courseId: 'course-nde-vt',
      score: 8,
      reviewed: true,
      sourceType: 'university-seed',
    },
  ];
  globalThis.fetch = async input => {
    const url = String(input);
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      const events = [
        { type: 'meta', meta: { model: 'insco-local-1', citations, retrieved: 2, confident: true, elapsedMs: 1, source: 'mixed', provider: 'local' } },
        { type: 'delta', text: 'Grounded answer from the university and textbook corpus.' },
        { type: 'done' },
      ];
      const body = events.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('');
      return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } });
    }
    return new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } });
  };

  const bridgeEvents: Array<{ type?: string; bookId?: string; pageNumber?: number; courseId?: string }> = [];
  const onBridge = (event: Event) => bridgeEvents.push((event as CustomEvent).detail);
  window.addEventListener(LAB_LESSON_BRIDGE_EVENT, onBridge);
  const openedHashes: string[] = [];
  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={hash => openedHashes.push(hash)} />);
  try {
    const launcher = buttonWith(ui.container, /Virtual Engineer/);
    assert.ok(launcher);
    fireEvent.click(launcher!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    assert.ok(input);
    fireEvent.change(input, { target: { value: query } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => {
      assert.equal(ui.container.querySelectorAll('[data-testid="ve-open-book-citation"]').length, 1);
      assert.equal(ui.container.querySelectorAll('[data-testid="ve-open-course-citation"]').length, 1);
    });

    fireEvent.click(ui.container.querySelector('[data-testid="ve-open-book-citation"]')!);
    assert.deepEqual(bridgeEvents.at(-1), { type: 'textbookTarget', bookId: 'book-ut', pageNumber: 7 });
    assert.equal(window.location.hash, '#academy/learn/textbooks');

    fireEvent.click(ui.container.querySelector('[data-testid="ve-open-course-citation"]')!);
    assert.deepEqual(bridgeEvents.at(-1), { type: 'courseTarget', courseId: 'course-nde-vt' });
    assert.equal(window.location.hash, '#academy/learn/courses');
  } finally {
    cleanup();
    window.removeEventListener(LAB_LESSON_BRIDGE_EVENT, onBridge);
    globalThis.fetch = originalFetch;
  }
});

test('the virtual engineer uses the honest tutor gateway status instead of canned answers', async () => {
  const ui = render(<VirtualEngineer language="ar" route="learn" onOpenHash={() => undefined} />);
  const launcher = [...ui.container.querySelectorAll('button')].find(button =>
    /المهندس الافتراضي/.test(button.textContent || '')
  );
  assert.ok(launcher, 'the virtual engineer launcher must be visible');
  fireEvent.click(launcher!);

  const topic = [...ui.container.querySelectorAll('button')].find(button =>
    /اشرح مبدأ UT/.test(button.textContent || '')
  );
  assert.ok(topic, 'a UT starter question must be available');
  fireEvent.click(topic!);

  await waitFor(() => {
    assert.match(ui.container.textContent || '', /المستشار الذكي غير مُهيّأ|تعذّر الوصول إلى النموذج/);
  });

  assert.doesNotMatch(ui.container.textContent || '', /في فحص UT نرسل نبضة/);
  cleanup();
});

/* ---------------------------------------------------------------- */
/* learner-controlled explanation pacing                             */
/* ---------------------------------------------------------------- */

const TUTOR_ONLINE = {
  configured: true,
  reason: 'no_key',
  model: 'gemini-3.5-flash-lite',
  deepModel: 'gemini-4-argon',
  limits: { messageChars: 4000, messages: 20, outputTokens: 1600, passages: 5, contextChars: 9000, minScore: 4.2 },
  retrieval: { documents: 132, ready: true, source: 'academy' },
  transport: 'auto',
};

const sseAnswer = (text: string) => [
  `data: ${JSON.stringify({ type: 'delta', text })}`,
  `data: ${JSON.stringify({ type: 'done' })}`,
].join('\n\n') + '\n\n';

const buttonWith = (root: HTMLElement, label: RegExp) =>
  [...root.querySelectorAll('button')].find(button => label.test(button.textContent || ''));

test('the teaching board automatically changes its diagram to match the current lesson', async () => {
  const ui = render(
    <VirtualEngineerClassroomBoard
      isAr={false}
      answer={'WPS defines the production welding instructions.\n\nPQR records the procedure qualification test.'}
      lesson="ascan"
      topic="Explain the difference between WPS and PQR"
      isStreaming
      onAsk={() => undefined}
    />
  );
  try {
    assert.equal(inferBoardTopic('Review WPS and PQR essential variables'), 'welding');
    assert.equal(inferBoardTopic('Explain radiographic film interpretation'), 'rt');
    assert.equal(inferBoardTopic('Explain phased array beam steering'), 'paut');
    assert.equal(inferBoardTopic('Explain TOFD diffraction'), 'tofd');
    assert.equal(inferBoardTopic('Explain post weld heat treatment'), 'pwht');
    assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'welding');
    assert.match(ui.container.textContent || '', /WPS \/ PQR & welding/);
    assert.ok(ui.container.querySelector('svg[aria-label="Weld joint teaching cross-section"]'));
    assert.match(ui.container.querySelector('[data-testid="ve-board-sync-status"]')?.textContent || '', /SYNCING/);
    assert.match(ui.container.querySelector('[data-testid="ve-board-current-step"]')?.textContent || '', /PQR records/);

    ui.rerender(
      <VirtualEngineerClassroomBoard
        isAr={false}
        answer={'Radiographic testing uses a source and a detector to create an image.'}
        lesson="ascan"
        topic="Explain radiographic testing"
        onAsk={() => undefined}
      />
    );
    await waitFor(() => {
      assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'rt');
      assert.ok(ui.container.querySelector('svg[aria-label="Radiography arrangement"]'));
    });
  } finally {
    cleanup();
  }
});

test('the board follows new explanation stages but preserves a learner-selected earlier stage', () => {
  const ui = render(
    <VirtualEngineerClassroomBoard
      isAr={false}
      answer={'Step one.\n\nStep two.'}
      lesson="ut"
      topic="Explain ultrasonic testing"
      onAsk={() => undefined}
    />
  );
  try {
    assert.equal(deriveExplanationSteps('1. First principle\n2. Second principle').length, 2);
    assert.match(ui.container.querySelector('[data-testid="ve-board-current-step"]')?.textContent || '', /Step two/);
    fireEvent.click(ui.container.querySelector('[data-testid="ve-board-previous"]') as HTMLButtonElement);
    assert.match(ui.container.querySelector('[data-testid="ve-board-current-step"]')?.textContent || '', /Step one/);

    ui.rerender(
      <VirtualEngineerClassroomBoard
        isAr={false}
        answer={'Step one.\n\nStep two.\n\nStep three.'}
        lesson="ut"
        topic="Explain ultrasonic testing"
        isStreaming
        onAsk={() => undefined}
      />
    );
    assert.match(ui.container.querySelector('[data-testid="ve-board-current-step"]')?.textContent || '', /Step one/);
    assert.match(ui.container.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow') || '', /^1$/);
    fireEvent.click(ui.container.querySelector('[data-testid="ve-board-next"]') as HTMLButtonElement);
    assert.match(ui.container.querySelector('[data-testid="ve-board-current-step"]')?.textContent || '', /Step two/);
  } finally {
    cleanup();
  }
});

test('the interactive classroom board sends topic and live control values to the tutor', () => {
  const asks: Array<{ question: string; focus: string }> = [];
  const ui = render(
    <VirtualEngineerClassroomBoard
      isAr={false}
      answer={'Step one\nStep two'}
      lesson="ascan"
      onAsk={(question, focus) => asks.push({ question, focus })}
    />
  );
  try {
    const dac = buttonWith(ui.container, /DAC curve/);
    assert.ok(dac, 'the DAC lesson tab must be available');
    fireEvent.click(dac!);
    assert.equal(dac!.getAttribute('aria-pressed'), 'true');
    assert.equal(asks[0]?.focus, 'dac');
    assert.match(asks[0]?.question ?? '', /Teach DAC construction/);

    const gain = ui.container.querySelector('input[aria-label="Gain control"]') as HTMLInputElement;
    const depth = ui.container.querySelector('input[aria-label="Echo position control"]') as HTMLInputElement;
    assert.ok(gain && depth, 'gain and echo-position controls must be available');
    fireEvent.change(gain, { target: { value: '82' } });
    fireEvent.change(depth, { target: { value: '74' } });
    fireEvent.click(buttonWith(ui.container, /Explain these settings/)!);
    assert.equal(asks[1]?.focus, 'dac');
    assert.match(asks[1]?.question ?? '', /gain 82% and echo position 74%/);

    const grid = buttonWith(ui.container, /^Grid/);
    assert.ok(grid);
    fireEvent.click(grid!);
    assert.equal(grid!.getAttribute('aria-pressed'), 'false');

    const previous = buttonWith(ui.container, /^Previous step$/);
    const next = buttonWith(ui.container, /^Next step$/);
    assert.ok(previous && next, 'multi-step explanations need working step controls');
    assert.match(ui.container.textContent || '', /Step 2 of 2/);
    fireEvent.click(previous!);
    assert.match(ui.container.textContent || '', /Step 1 of 2/);
    assert.match(ui.container.textContent || '', /Step one/);
    fireEvent.click(next!);
    assert.match(ui.container.textContent || '', /Step 2 of 2/);
  } finally {
    cleanup();
  }
});

test('virtual engineer simulator handoff maps A-Scan and Arabic UT sound paths to the UT lab', async () => {
  const scenarios = [
    { language: 'en' as const, question: 'How do I read an A-Scan?', expected: '#weld_simulator' },
    { language: 'ar' as const, question: 'اشرح مسار الموجة فوق الصوتية', expected: '#weld_simulator' },
    { language: 'en' as const, question: 'Explain DAC calibration', expected: '#dac_builder' },
    { language: 'en' as const, question: 'Explain radiographic film reading', expected: '#rt_lab' },
    { language: 'en' as const, question: 'Explain phased array PAUT inspection', expected: '#paut_controller' },
    { language: 'en' as const, question: 'Explain V1 and V2 calibration', expected: '#v1_v2_calibration' },
  ];

  for (const scenario of scenarios) {
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
      if (url.includes('/api/ai/status')) {
        return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (url.includes('/api/ai/tutor')) {
        return new Response(sseAnswer('Training response'), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      return new Response('{}', { status: 404 });
    }) as typeof fetch;

    const opened: string[] = [];
    const ui = render(
      <VirtualEngineer
        language={scenario.language}
        route="learn"
        onOpenHash={hash => opened.push(hash)}
      />
    );
    try {
      const launcher = buttonWith(
        ui.container,
        scenario.language === 'ar' ? /المهندس الافتراضي/ : /Virtual Engineer/
      );
      assert.ok(launcher, 'the virtual engineer launcher must be visible');
      fireEvent.click(launcher!);

      const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
      assert.ok(input, 'the tutor question input must be available');
      fireEvent.change(input, { target: { value: scenario.question } });
      fireEvent.click(ui.container.querySelector('.ve-input button[type="submit"]') as HTMLButtonElement);

      await waitFor(() => assert.match(ui.container.textContent || '', /Training response/));
      const handoff = buttonWith(ui.container, /Show me the simulator|ورّيني المحاكي/);
      assert.ok(handoff, 'the learner must be offered a simulator handoff');
      fireEvent.click(handoff!);
      assert.deepEqual(opened, [scenario.expected], `wrong simulator for: ${scenario.question}`);
    } finally {
      cleanup();
      globalThis.fetch = FAILING_FETCH;
    }
  }
});

test('the simulator handoff follows the original lesson after a continuation', async () => {
  const requests: { messages: { role: string; content: string }[] }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')));
      return new Response(sseAnswer('PAUT explanation'), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const opened: string[] = [];
  const ui = render(
    <VirtualEngineer language="en" route="practice" onOpenHash={hash => opened.push(hash)} />
  );
  try {
    const launcher = buttonWith(ui.container, /Virtual Engineer/);
    assert.ok(launcher, 'the virtual engineer launcher must be visible');
    fireEvent.click(launcher!);

    const input = ui.container.querySelector('.ve-input input[aria-label="Your question"]') as HTMLInputElement;
    assert.ok(input, 'the question input must exist');
    fireEvent.change(input, { target: { value: 'Explain PAUT principles' } });
    const send = ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement;
    assert.ok(send, 'the send button must exist');
    fireEvent.click(send);

    await waitFor(() => {
      assert.match(ui.container.textContent || '', /PAUT explanation/);
    });
    const simulator = buttonWith(ui.container, /Show me the simulator/);
    assert.ok(simulator, 'the learner must be offered a simulator handoff');
    fireEvent.click(simulator!);
    assert.deepEqual(opened, ['#paut_controller'], 'the PAUT simulator opens for a PAUT lesson');

    const next = buttonWith(ui.container, /^Continue$/);
    assert.ok(next, 'the learner must be offered a continuation');
    fireEvent.click(next!);
    await waitFor(() => assert.equal(requests.length, 2));
    const history = requests[1].messages;
    assert.match(history[history.length - 1].content, /Continue from where you stopped/);
    assert.ok(
      history.some(message => /Explain PAUT principles/.test(message.content)),
      'the original lesson topic stays in the conversation'
    );

    await waitFor(() => {
      assert.match(ui.container.textContent || '', /PAUT explanation/);
    });
    fireEvent.click(buttonWith(ui.container, /Show me the simulator/)!);
    assert.deepEqual(opened, ['#paut_controller', '#paut_controller'], 'continuation must not change the simulator');
    assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'paut', 'the teaching board matches the PAUT topic');
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

test('TOFD and RT questions get method-specific diagrams and simulator links', async () => {
  const requests: { messages: { role: string; content: string }[] }[] = [];
  const opened: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')));
      const text = requests.length === 1 ? 'TOFD teaching answer' : 'RT teaching answer';
      return new Response(sseAnswer(text), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="practice" onOpenHash={hash => opened.push(hash)} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain TOFD tip diffraction' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);
    await waitFor(() => assert.match(ui.container.textContent || '', /TOFD teaching answer/));
    assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'tofd');
    assert.match(ui.container.querySelector('svg[aria-label="TOFD probe arrangement"]')?.getAttribute('aria-label') || '', /TOFD/i);
    fireEvent.click(buttonWith(ui.container, /Show me the simulator/)!);
    assert.deepEqual(opened, ['#paut_controller']);

    fireEvent.change(input, { target: { value: 'Explain radiographic testing RT' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);
    await waitFor(() => assert.match(ui.container.textContent || '', /RT teaching answer/));
    assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'rt');
    assert.ok(ui.container.querySelector('svg[aria-label="Radiography arrangement"]'));
    fireEvent.click(buttonWith(ui.container, /Show me the simulator/)!);
    assert.deepEqual(opened, ['#paut_controller', '#rt_lab']);
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

test('a full-length DAC question stays intact and selects the matching teaching diagram', async () => {
  const requests: { messages: { role: string; content: string }[] }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')));
      return new Response(sseAnswer('DAC explanation'), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="practice" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    const longQuestion = `Explain DAC calibration ${'x'.repeat(3976)}`;
    fireEvent.change(input, { target: { value: longQuestion } });
    assert.equal(input.value.length, 4000);
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);
    await waitFor(() => assert.match(ui.container.textContent || '', /DAC explanation/));
    assert.equal(requests[0].messages.at(-1)?.content, longQuestion, 'the exact question is sent separately from structured page context');
    assert.equal(ui.container.querySelector('[data-testid="ve-live-board"]')?.getAttribute('data-board-topic'), 'dac');
    assert.ok(ui.container.querySelector('svg[aria-label="DAC reference curve"]'));
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

test('a terminal event ends the stream even if the transport stays open', async () => {
  const encoder = new TextEncoder();
  const requests: { messages: { role: string; content: string }[] }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')));
      if (requests.length === 1) {
        const body = new ReadableStream<Uint8Array>({ start(controller) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'delta', text: 'Complete answer' })}\n\n`));
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'done' })}\n\n`));
        } });
        return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      return new Response(sseAnswer('Next answer'), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain UT basics' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);
    await waitFor(() => assert.ok(buttonWith(ui.container, /^Continue$/)), { timeout: 1500 });
    fireEvent.click(buttonWith(ui.container, /^Continue$/)!);
    await waitFor(() => assert.equal(requests.length, 2));
    await waitFor(() => assert.match(ui.container.textContent || '', /Next answer/));
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

test('an interrupted stream keeps its partial explanation for the next turn', async () => {
  const encoder = new TextEncoder();
  const requests: { messages: { role: string; content: string }[] }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')));
      if (requests.length === 1) {
        const body = new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'delta', text: 'Partial explanation' })}\n\n`));
            setTimeout(() => controller.error(new Error('simulated disconnect')), 30);
          },
        });
        return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      return new Response(sseAnswer('Next step'), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain UT basics' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);
    await waitFor(() => assert.match(ui.container.textContent || '', /model is unreachable right now/i));
    assert.match(ui.container.textContent || '', /Partial explanation/);
    fireEvent.click(buttonWith(ui.container, /^Continue$/)!);
    await waitFor(() => assert.equal(requests.length, 2));
    assert.ok(requests[1].messages.some(message => message.role === 'assistant' && /Partial explanation/.test(message.content)));
    await waitFor(() => assert.match(ui.container.textContent || '', /Next step/));
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

test('stopping a stream keeps the partial answer and ignores chunks that arrive later', async () => {
  const encoder = new TextEncoder();
  const requests: { messages: { role: string; content: string }[] }[] = [];
  let sendLateChunk: (() => void) | null = null;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      if (init?.body) requests.push(JSON.parse(String(init.body)));
      const body = new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'delta', text: 'First part' })}\n\n`));
          sendLateChunk = () => {
            try {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'delta', text: ' later part' })}\n\n`));
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'done' })}\n\n`));
              controller.close();
            } catch {
              // The reader was cancelled after the learner stopped the stream.
            }
          };
        },
      });
      return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input[aria-label="Your question"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain UT principles' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);

    await waitFor(() => {
      assert.match(ui.container.textContent || '', /First part/);
    });
    const stop = buttonWith(ui.container, /Stop explanation/);
    assert.ok(stop, 'a streaming answer must offer an immediate stop control');
    fireEvent.click(stop!);

    assert.match(ui.container.textContent || '', /The explanation ends here/);
    assert.equal(ui.container.querySelector('[role="alert"]'), null, 'stopping is not a gateway failure');
    sendLateChunk?.();
    await new Promise(resolve => setTimeout(resolve, 30));
    assert.doesNotMatch(ui.container.textContent || '', /later part/, 'late chunks cannot edit a stopped answer');

    fireEvent.click(buttonWith(ui.container, /^Continue$/)!);
    await waitFor(() => assert.equal(requests.length, 2));
    assert.ok(
      requests[1].messages.some(message => message.role === 'assistant' && /First part/.test(message.content)),
      'the partial explanation is kept in the session for the continuation'
    );
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

/* ---------------------------------------------------------------- */
/* tutor tab                                                         */
/* ---------------------------------------------------------------- */

test('closing during a stream preserves partial context when the tutor is reopened', async () => {
  const encoder = new TextEncoder();
  const requests: { messages: { role: string; content: string }[] }[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    if (url.includes('/api/ai/tutor')) {
      requests.push(JSON.parse(String(init?.body ?? '{}')));
      if (requests.length === 1) {
        const body = new ReadableStream<Uint8Array>({ start(controller) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ type: 'delta', text: 'Saved before close' })}\n\n`));
        } });
        return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
      }
      return new Response(sseAnswer('Continued after reopen'), { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain one UT principle' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);
    await waitFor(() => assert.match(ui.container.textContent || '', /Saved before close/));
    fireEvent.click(ui.container.querySelector('button[aria-label="Close"]') as HTMLButtonElement);
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    fireEvent.click(buttonWith(ui.container, /^Continue$/)!);
    await waitFor(() => assert.equal(requests.length, 2));
    assert.ok(requests[1].messages.some(message => message.role === 'assistant' && /Saved before close/.test(message.content)));
    await waitFor(() => assert.match(ui.container.textContent || '', /Continued after reopen/));
  } finally {
    cleanup();
    globalThis.fetch = FAILING_FETCH;
  }
});

test('without a gateway the tutor tab says so and prints no answer', async () => {
  const ui = render(<EducationalAcademy language="ar" initialSubTab="ask_ai" />);

  await waitFor(() => {
    assert.match(ui.container.textContent || '', /غير مُهيّأ/);
  });

  const text = ui.container.textContent || '';
  assert.doesNotMatch(text, new RegExp(OLD_CANNED_TEXT), 'the canned paragraph must never be shown as an answer');
  assert.match(text, /ابحث في المكتبة بدلاً من ذلك/, 'learners get a working library alternative');
  assert.equal(ui.container.querySelector('input[placeholder*="الاستفسار"]'), null, 'the form is hidden when nothing can answer');
  cleanup();
});

test('the same tab in English explains the same limitation', async () => {
  const ui = render(<EducationalAcademy language="en" initialSubTab="ask_ai" />);
  await waitFor(() => {
    assert.match(ui.container.textContent || '', /not configured/i);
  });
  assert.match(ui.container.textContent || '', /Search the library instead/);
  cleanup();
});

/* ---------------------------------------------------------------- */
/* library search                                                    */
/* ---------------------------------------------------------------- */

test('search returns real library hits and opens the exact page', async () => {
  const opened: { tab: string; bookId?: string; pageNumber?: number }[] = [];
  const ui = render(
    <SemanticSearchBar language="ar" onOpenTarget={target => opened.push(target)} />
  );

  const input = ui.container.querySelector('input[type="search"]') as HTMLInputElement;
  assert.ok(input, 'the search input must exist');

  fireEvent.change(input, { target: { value: 'Jaeger' } });

  await waitFor(() => {
    assert.ok(ui.container.querySelectorAll('[role="option"]').length > 0, 'no results rendered');
  });

  const options = ui.container.querySelectorAll('[role="option"]');
  assert.ok(options.length >= 1);
  assert.match(options[0].textContent || '', /متطلبات الإضاءة/);

  fireEvent.click(options[0].querySelector('button') as HTMLButtonElement);
  assert.equal(opened.length, 1);
  assert.equal(opened[0].tab, 'edb');
  assert.equal(opened[0].bookId, 'book-vt');
  assert.equal(opened[0].pageNumber, 1);
  cleanup();
});

test('a course lesson hit opens the course, not a book page', async () => {
  const opened: { tab: string; courseId?: string }[] = [];
  const ui = render(<SemanticSearchBar language="ar" onOpenTarget={target => opened.push(target)} />);
  const input = ui.container.querySelector('input[type="search"]') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'الإضاءة' } });

  await waitFor(() => {
    assert.ok(ui.container.querySelectorAll('[role="option"]').length > 0);
  });

  /**
   * «الإضاءة» also matches textbook pages (the illumination/lux requirements), and
   * those legitimately outrank the lesson. The rule under test is about the lesson
   * rows: a lesson hit must open the course, never a book page.
   */
  const options = Array.from(ui.container.querySelectorAll('[role="option"]'));
  const lessonOption = options.find(option => /درس|Lesson/i.test(option.textContent || ''));
  assert.ok(lessonOption, 'a lesson hit is listed for «الإضاءة»');
  fireEvent.click(lessonOption!.querySelector('button') as HTMLButtonElement);
  assert.equal(opened[0].tab, 'courses');
  assert.ok(opened[0].courseId);
  cleanup();
});

test('an English query works in the English UI', async () => {
  const ui = render(<SemanticSearchBar language="en" />);
  const input = ui.container.querySelector('input[type="search"]') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'illumination' } });
  await waitFor(() => {
    assert.ok(ui.container.querySelectorAll('[role="option"]').length > 0);
  });
  assert.match(ui.container.textContent || '', /Illumination/i);
  cleanup();
});

test('a query with no match says so instead of showing unrelated pages', async () => {
  const ui = render(<SemanticSearchBar language="ar" />);
  const input = ui.container.querySelector('input[type="search"]') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'مطعم كشري' } });
  await waitFor(() => {
    assert.match(ui.container.textContent || '', /لا تطابق مؤكد/);
  });
  assert.equal(ui.container.querySelectorAll('[role="option"]').length, 0);
  cleanup();
});

test('the search offers to hand the question to the tutor', async () => {
  const asked: string[] = [];
  const ui = render(<SemanticSearchBar language="ar" onAskTutor={question => asked.push(question)} />);
  const input = ui.container.querySelector('input[type="search"]') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'PWHT' } });

  await waitFor(() => {
    assert.match(ui.container.textContent || '', /اسأل المستشار/);
  });

  const button = [...ui.container.querySelectorAll('button')].find(item => /اسأل المستشار/.test(item.textContent || ''));
  assert.ok(button);
  fireEvent.click(button!);
  assert.deepEqual(asked, ['PWHT']);
  cleanup();
});


test('local tutor feedback sends only the public citation IDs and vote, never learner text', async () => {
  const originalFetch = globalThis.fetch;
  const feedbackPayloads: Array<Record<string, unknown>> = [];
  const aggregatePayloads: Array<Record<string, unknown>> = [];
  const tutorRequests: Array<Record<string, unknown>> = [];
  const citation = {
    id: 'book-ut#p3',
    kind: 'textbook',
    title: { ar: 'مبادئ UT', en: 'UT principles' },
    bookId: 'book-ut',
    pageNumber: 3,
    score: 8.2,
    reviewed: true,
    sourceType: 'site-library',
  };
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify({
        configured: true,
        reason: 'ok',
        provider: 'local',
        external: false,
        model: 'insco-local-1',
        deepModel: 'insco-local-1',
        limits: { messages: 20 },
        retrieval: { documents: 132, ready: true, source: 'reviewed' },
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      tutorRequests.push(JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>);
      const events = [
        { type: 'meta', meta: {
          model: 'insco-local-1',
          citations: [citation],
          retrieved: 1,
          confident: true,
          elapsedMs: 1,
          source: 'reviewed',
          provider: 'local',
          kind: 'library',
        } },
        { type: 'delta', text: 'Local explanation from INSCO.' },
        { type: 'done' },
      ];
      const body = events.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('');
      return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } });
    }
    if (url.includes('/api/ai/feedback')) {
      feedbackPayloads.push(JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>);
      return new Response(JSON.stringify({
        accepted: true,
        duplicate: false,
        appliedTo: 1,
        persistence: 'memory-only',
      }), { status: 202, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/learning/feedback')) {
      aggregatePayloads.push(JSON.parse(String(init?.body ?? '{}')) as Record<string, unknown>);
      return new Response('{"accepted":true}', { status: 202, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const ui = render(<VirtualEngineer language="en" route="learn" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /Virtual Engineer/)!);
    const input = ui.container.querySelector('.ve-input input[aria-label="Your question"]') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Explain UT principles without sending my text.' } });
    fireEvent.click(ui.container.querySelector('button[aria-label="Send"]') as HTMLButtonElement);

    await waitFor(() => {
      assert.match(ui.container.textContent || '', /Local explanation from INSCO/);
      assert.ok(ui.container.querySelector('[data-testid="ve-local-feedback"]'));
    });
    fireEvent.click(ui.container.querySelector('[data-testid="ve-feedback-helpful"]') as HTMLButtonElement);
    await waitFor(() => assert.match(ui.container.textContent || '', /Your rating was applied in this server session/));

    assert.equal(feedbackPayloads.length, 1);
    assert.equal(tutorRequests[0].learningSurface, 'virtual_engineer');
    assert.deepEqual(Object.keys(feedbackPayloads[0]).sort(), ['citationIds', 'feedbackId', 'rating']);
    assert.equal(feedbackPayloads[0].rating, 'helpful');
    assert.deepEqual(feedbackPayloads[0].citationIds, ['book-ut#p3']);
    assert.deepEqual(aggregatePayloads, [{ agent: 'virtual_engineer', rating: 'helpful', category: 'other', consent: true }]);
    assert.doesNotMatch(JSON.stringify([feedbackPayloads, aggregatePayloads]), /Explain UT principles|Local explanation from INSCO/);
  } finally {
    cleanup();
    globalThis.fetch = originalFetch;
  }
});


test('the virtual engineer separates a directly opened webpage from internal book citations and hides unrelated UT teaching UI', async () => {
  const originalFetch = globalThis.fetch;
  const externalUrl = 'https://www.asme.org/codes-standards';
  const citations = [
    {
      id: 'direct-page',
      kind: 'web',
      title: { ar: 'List of ASME Codes & Standards', en: 'List of ASME Codes & Standards' },
      bookId: 'direct-page',
      score: 0,
      reviewed: false,
      sourceType: 'web-search',
      researchProvider: 'direct',
      url: externalUrl,
    },
    {
      id: 'book-welding-codes#p6',
      kind: 'textbook',
      title: { ar: 'تأهيل إجراءات اللحام', en: 'Welding Procedure Qualification' },
      bookId: 'book-welding-codes',
      pageNumber: 6,
      score: 8,
      reviewed: true,
      sourceType: 'site-library',
      url: externalUrl,
    },
  ];
  globalThis.fetch = async input => {
    const url = String(input);
    if (url.includes('/api/ai/status')) {
      return new Response(JSON.stringify(TUTOR_ONLINE), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }
    if (url.includes('/api/ai/tutor')) {
      const events = [
        { type: 'meta', meta: { model: 'insco-local-1', citations, retrieved: 2, confident: true, elapsedMs: 1, source: 'mixed', provider: 'local', kind: 'page' } },
        { type: 'delta', text: 'شرح بوابة معايير ASME ومجالاتها وأدوات البحث عن المواصفات.' },
        { type: 'done' },
      ];
      const body = events.map(event => 'data: ' + JSON.stringify(event) + '\n\n').join('');
      return new Response(body, { status: 200, headers: { 'Content-Type': 'text/event-stream; charset=utf-8' } });
    }
    return new Response('{}', { status: 404, headers: { 'Content-Type': 'application/json' } });
  };

  const ui = render(<VirtualEngineer language="ar" route="encyclopedia" onOpenHash={() => undefined} />);
  try {
    fireEvent.click(buttonWith(ui.container, /المهندس الافتراضي/)!);
    const input = ui.container.querySelector('.ve-input input') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'اشرحلي الصفحة دي ' + externalUrl } });
    fireEvent.submit(input.closest('form')!);

    await waitFor(() => {
      assert.ok(ui.container.querySelector('[data-testid="ve-direct-page-citations"]'));
      assert.match(ui.container.textContent || '', /بوابة معايير ASME/);
    });

    const directLink = ui.container.querySelector('[data-testid="ve-direct-page-citations"] a');
    assert.equal(directLink?.getAttribute('href'), externalUrl);
    const bookTitle = [...ui.container.querySelectorAll('.ve-citations:not(.ve-direct-page-citations) span')]
      .find(node => /تأهيل إجراءات اللحام/.test(node.textContent || ''));
    assert.ok(bookTitle, 'the internal book citation remains visible');
    assert.equal(bookTitle?.querySelector('a'), null, 'a local book title must not link out to an unrelated external URL');
    assert.ok(ui.container.querySelector('[data-testid="ve-open-book-citation"]'), 'the book citation opens its exact internal page');
    assert.ok(ui.container.querySelector('.ve-classroom'), 'the interactive classroom remains available on standards pages');
    assert.ok(ui.container.querySelector('.ve-instructor'), 'the instructor remains visible independently of lesson topic');
    const scholarLink = [...ui.container.querySelectorAll('[data-testid="ve-research-platform-links"] a')]
      .find(link => link.textContent === 'Google Scholar') as HTMLAnchorElement | undefined;
    assert.ok(scholarLink, 'a direct scholarly search link is available after page reading');
    const scholarQuery = new URL(scholarLink!.href).searchParams.get('q') || '';
    assert.match(scholarQuery, /List of ASME Codes & Standards/);
    assert.doesNotMatch(scholarQuery, /https?:\/\//i, 'pasted page URLs must not pollute scholarly search terms');
    assert.match(ui.container.textContent || '', /كيف أبحث عن معيار ASME محدد/);
  } finally {
    cleanup();
    globalThis.fetch = originalFetch;
  }
});
