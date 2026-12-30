/**
 * Every formula on the site must be *typeset*, never printed as TeX source.
 *
 * The symptom that started this: pages showed
 * `N = \frac{D^2 \cdot f}{4 V} = \frac{D^2}{4 \lambda}` — the reader was printing
 * the source instead of the fraction. Three separate things caused that:
 *
 *   1. a hand-written micro-renderer that only understood a few commands;
 *   2. formula strings in the encyclopedia, the curriculum and the CBT sheet that
 *      were dropped straight into JSX as text;
 *   3. no guard, so any new payload could reintroduce it.
 *
 * These tests are the guard:
 *   • the normaliser turns every stored payload into canonical LaTeX;
 *   • KaTeX accepts **every** formula in the repository (so no page can render a
 *     red error box or an empty area);
 *   • `MathText` routes TeX to the typesetter and leaves plain Unicode alone;
 *   • the whole data tree is audited for doubled backslashes and stray delimiters.
 */
import React from 'react';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import katex from 'katex';
import fs from 'node:fs';
import path from 'node:path';

const dom = new JSDOM('<!doctype html><html><body></body></html>', { url: 'https://ndt-insco.github.io/INSCONDTEG/' });
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  HTMLElement: dom.window.HTMLElement,
  Event: dom.window.Event,
  CustomEvent: dom.window.CustomEvent,
  localStorage: dom.window.localStorage,
});

const { normaliseLatex, latexToPlainText, hasLatexHygieneProblem } = await import('../src/utils/latex');
const { FormulaDisplay } = await import('../src/components/FormulaDisplay');
const { MathText, looksLikeLatex } = await import('../src/components/MathText');
const { formatFormula } = await import('../src/edb/format');
const { render, cleanup } = await import('@testing-library/react');
const { NDT_TEXTBOOKS } = await import('../src/data/ndeTextbooksData');
const { NDT_INTERACTIVE_FORMULAS } = await import('../src/data/ndeEncyclopediaData');
const { ENCYCLOPEDIA_ARTICLES } = await import('../src/data/ndeEncyclopediaData');
const { ENGINEERING_DISCIPLINES } = await import('../src/data/academyCurriculum');
const { METHOD_FORMULA_SHEET } = await import('../src/utils/curriculumExamGenerator');
const { ACADEMIC_BOOK_ENRICHMENTS } = await import('../src/data/academicEnrichment');

const BS = String.fromCharCode(92);
const DOUBLE = BS + BS;

/* ------------------------------------------------------------------ */
/* the normaliser                                                     */
/* ------------------------------------------------------------------ */
test('a doubly escaped payload becomes canonical LaTeX', () => {
  const broken = `${BS}${BS}frac{D^2 ${BS}${BS}cdot f}{4 V}`;
  const fixed = normaliseLatex(broken);
  assert.ok(!fixed.includes(DOUBLE), 'no doubled backslash survives');
  assert.match(fixed, /\bfrac\{/);
  assert.equal(fixed, `${BS}frac{D^2 ${BS}cdot f}{4 V}`);
});

test('math delimiters and escaped spaces are removed', () => {
  assert.equal(
    normaliseLatex('$$' + BS + 'lambda = ' + BS + 'frac{V}{f}' + '$$'),
    `${BS}lambda = ${BS}frac{V}{f}`,
  );
  assert.equal(normaliseLatex(`${BS}(a + b${BS})`), 'a + b');
  assert.equal(normaliseLatex(`${BS}frac{1}{2}${BS} ${BS}mu`), `${BS}frac{1}{2} ${BS}mu`);
});

test('the hygiene check flags exactly the payloads that used to break pages', () => {
  assert.equal(hasLatexHygieneProblem(`${BS}${BS}frac{D}{2}`), true);
  assert.equal(hasLatexHygieneProblem(`$${BS}lambda$`), true);
  assert.equal(hasLatexHygieneProblem(`${BS}frac{D}{2}`), false);
});

test('the plain-text projection stays readable where TeX cannot be typeset', () => {
  const plain = latexToPlainText(`${BS}lambda = ${BS}frac{V}{f} ${BS}approx 0.81${BS}text{ mm}`);
  assert.equal(plain, 'λ = (V)/(f) ≈ 0.81 mm');
});

/* ------------------------------------------------------------------ */
/* the renderer                                                       */
/* ------------------------------------------------------------------ */
test('the near-field formula typesets as a real fraction, not as source text', () => {
  const source = `${BS}frac{D^2 - ${BS}lambda^2}{4${BS}lambda} ${BS}approx ${BS}frac{D^2 ${BS}cdot f}{4 ${BS}cdot v}`;
  const ui = render(<FormulaDisplay latex={source} />);
  const display = ui.container.querySelector('.insco-math-display')!;

  assert.ok(display.querySelector('.katex'), 'KaTeX renders it');
  assert.ok(display.querySelector('.mfrac'), 'the fraction is stacked (MathML)');
  assert.ok(display.querySelector('math'), 'MathML is exposed to assistive technology');

  const visible = display.querySelector('.katex-html')!;
  assert.equal(visible.textContent?.includes(BS), false, 'no backslash is visible');
  assert.equal(visible.textContent?.includes('frac'), false, 'no command name is visible');
  cleanup();
});

test('a broken payload degrades to readable text instead of a red error box', () => {
  const ui = render(<FormulaDisplay latex={`${BS}frac{a}{${BS}undefinedcommand{}}`} />);
  const display = ui.container.querySelector('.insco-math-display')!;
  assert.equal(display.querySelector('.katex-error'), null, 'no KaTeX error is shown');
  assert.ok((display.textContent || '').length > 0, 'something readable remains');
  cleanup();
});

test('MathText typesets TeX and leaves Unicode formulas untouched', () => {
  assert.equal(looksLikeLatex(`${BS}frac{a}{b}`), true);
  assert.equal(looksLikeLatex('sin(θ₁)/V₁ = sin(θ₂)/V₂'), false);

  const tex = render(<MathText source={`${BS}lambda = ${BS}frac{v}{f}`} />);
  assert.ok(tex.container.querySelector('.katex'));
  cleanup();

  const plain = render(<MathText source="sin(θ₁)/V₁ = sin(θ₂)/V₂" />);
  assert.equal(plain.container.querySelector('.katex'), null);
  assert.match(plain.container.textContent || '', /sin\(θ₁\)\/V₁/);
  cleanup();
});

/* ------------------------------------------------------------------ */
/* every formula in the repository                                    */
/* ------------------------------------------------------------------ */
/** Every stored formula the pages can display, with where it comes from. */
function collectFormulas(): Array<{ where: string; value: string }> {
  const out: Array<{ where: string; value: string }> = [];

  for (const book of NDT_TEXTBOOKS) {
    for (const page of book.pages) {
      if (page.formula?.latex) out.push({ where: `${book.id}#p${page.pageNumber}`, value: page.formula.latex });
    }
  }

  for (const article of ENCYCLOPEDIA_ARTICLES) {
    for (const section of article.sections || []) {
      if (section.formula) out.push({ where: `encyclopedia:${article.id}`, value: section.formula });
    }
  }

  for (const discipline of ENGINEERING_DISCIPLINES) {
    for (const level of discipline.levels) {
      for (const key of level.keyFormulas || []) {
        if (key.formula) out.push({ where: `${discipline.id}:${level.levelId}:key`, value: key.formula });
      }
      for (const module of level.modules) {
        for (const example of module.workedExamples || []) {
          if (example.formula) out.push({ where: `${discipline.id}:${module.id}`, value: example.formula });
        }
      }
    }
  }

  // The interactive formula lab (encyclopedia) — the panel the follow-up report
  // pointed at when it said «صفحات مبتكتبش المعادلة صح».
  for (const formula of NDT_INTERACTIVE_FORMULAS) {
    if (formula.formulaLatex) out.push({ where: `formula-lab:${formula.id}`, value: formula.formulaLatex });
  }

  for (const item of METHOD_FORMULA_SHEET) {
    if (item.formula) out.push({ where: `exam:${item.code}`, value: item.formula });
  }

  // The academic companion panels (deep topics + worked equations) sit behind
  // `AcademicCompanionPanel` and were the largest set of formulas the first pass
  // never audited.
  for (const [bookId, enrichment] of Object.entries(ACADEMIC_BOOK_ENRICHMENTS)) {
    for (const topic of enrichment.deepTopics || []) {
      if (topic.formulaLatex) out.push({ where: `companion:${bookId}:${topic.id}`, value: topic.formulaLatex });
    }
    for (const equation of enrichment.equations || []) {
      if (equation.latex) out.push({ where: `companion:${bookId}:eq`, value: equation.latex });
    }
  }

  return out;
}

test('no stored formula still carries doubled backslashes or math delimiters', () => {
  const formulas = collectFormulas();
  assert.ok(formulas.length > 100, `expected the whole catalogue, got ${formulas.length}`);
  const broken = formulas.filter(item => hasLatexHygieneProblem(item.value));
  assert.deepEqual(broken.map(item => item.where), [], 'these would print TeX source on the page');
});

test('KaTeX accepts every formula the site stores — no page can show an error', () => {
  const failures: string[] = [];
  for (const item of collectFormulas()) {
    const source = normaliseLatex(item.value);
    if (!looksLikeLatex(item.value)) continue; // Unicode formulas go down the plain path
    try {
      katex.renderToString(source, {
        displayMode: true,
        throwOnError: true,
        trust: false,
        strict: 'ignore',
        maxExpand: 1000,
        maxSize: 30,
      });
    } catch (error) {
      failures.push(`${item.where}: ${(error as Error).message}`);
    }
  }
  assert.deepEqual(failures, []);
});

test('the encyclopedia — the page that used to print raw TeX — is fully typesettable', () => {
  const latexFormulas = ENCYCLOPEDIA_ARTICLES
    .flatMap(article => (article.sections || []).map(section => section.formula))
    .filter((formula): formula is string => Boolean(formula) && looksLikeLatex(String(formula)));
  assert.ok(latexFormulas.length >= 10, `expected the LaTeX articles, got ${latexFormulas.length}`);
  const ui = render(<MathText source={latexFormulas[0]} />);
  assert.ok(ui.container.querySelector('.katex'), 'the first encyclopedia formula is typeset');
  cleanup();
});

test('the data tree contains no line that would reintroduce the bug', () => {
  const root = path.resolve(import.meta.dirname, '../src/data');
  const offenders: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!entry.name.endsWith('.ts')) continue;
      for (const line of fs.readFileSync(full, 'utf8').split('\n')) {
        if (!/(latex|formula)\s*:/.test(line)) continue;
        // In a single-quoted TS string a command is written with a doubled backslash;
        // four of them means the value itself carries a doubling.
        if (line.includes(BS.repeat(4) + 'frac') || line.includes(BS.repeat(4) + 'text')) {
          offenders.push(`${path.relative(root, full)}: ${line.trim().slice(0, 60)}`);
        }
      }
    }
  };
  walk(root);
  assert.deepEqual(offenders, [], 'these lines store an escaped backslash inside a formula');
});

test('EPUB/quiz text keeps the readable projection of the same formulas', () => {
  const plain = formatFormula(`${BS}lambda = ${BS}frac{V}{f}`);
  assert.equal(plain, 'λ = (V)/(f)');
  assert.equal(formatFormula(`${BS}${BS}frac{D}{2}`), '(D)/(2)', 'an escaped payload is normalised first');
});

/* ------------------------------------------------------------------ */
/* the second leak: raw TeX inside *sentences* and bare JSX text      */
/* ------------------------------------------------------------------ */
const { generateKnowledgeCheckQuestions } = await import('../src/utils/knowledgeCheckGenerator');

test('quiz sentences carry the readable formula while the panel typesets the TeX', () => {
  const pages = NDT_TEXTBOOKS.flatMap(book =>
    book.pages.map(page => ({ book, page }))
  ).filter(({ page }) => page.formula && looksLikeLatex(page.formula.latex));
  assert.ok(pages.length >= 20, `expected formula pages, got ${pages.length}`);

  const offenders: string[] = [];
  let withFormula = 0;

  for (const { book, page } of pages) {
    for (const question of generateKnowledgeCheckQuestions(page, 'ar', book.discipline)) {
      const text = [
        question.questionAr,
        question.questionEn,
        question.explanationAr,
        question.explanationEn,
        ...(question.optionsAr || []),
        ...(question.optionsEn || []),
        ...(question.optionFeedbackAr || []),
        ...(question.optionFeedbackEn || []),
      ].join(' \n ');

      if (text.includes(BS)) {
        offenders.push(`${book.id}#p${page.pageNumber}: ${text.slice(0, 90).replace(/\n/g, ' ')}`);
      }
      if (question.formulaLatex) {
        withFormula += 1;
        assert.ok(looksLikeLatex(question.formulaLatex), 'the typeset field keeps real LaTeX');
        // the reader-facing sentence must be the projection, not the source
        assert.ok(
          text.includes(latexToPlainText(question.formulaLatex).split(' ')[0]),
          'the question text shows a readable projection of the same formula'
        );
      }
    }
  }

  assert.ok(withFormula > 0, 'the generator exposes the LaTeX it typesets');
  assert.deepEqual(offenders, [], 'these quiz strings still print TeX source to the reader');
});

test('no component prints a formula payload as bare JSX text', () => {
  // Payloads known to be Unicode pseudo-notation (no commands) and asserted below.
  const unicodeOnly = new Set<string>([
    'academy/virtuallab/EtMechanismAndTrainingPanel.tsx', // ET_MECHANISM_STEPS: `δ = 50 · √(ρ / (f · μᵣ))`
    'academy/virtuallab/GeRadiographicExposureTimeApp.tsx', // `Ug = (F × d) / D`, `t2 / t1 = (SFD2 / SFD1)^2`
  ]);

  const root = path.resolve(import.meta.dirname, '../src');
  const offenders: string[] = [];
  const bare = /\{[a-zA-Z_$][\w.$[\]'()]*\.(formula|formulaLatex|expression|latex)\s*\}/;

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.tsx$/.test(entry.name)) continue;
      const rel = path.relative(path.resolve(root, 'components'), full).split(path.sep).join('/');
      const lines = fs.readFileSync(full, 'utf8').split('\n');
      lines.forEach((line, index) => {
        const match = bare.exec(line);
        if (!match) return;
        // `expression={...}` is a prop being handed over, not printed text.
        if (line[match.index - 1] === '=') return;
        const context = lines.slice(Math.max(0, index - 4), index + 1).join(' ');
        if (/MathText|FormulaDisplay|latexToPlainText|aria-label|data-formula|title=/.test(context)) return;
        if (unicodeOnly.has(rel)) {
          // the exemption is only valid while the payloads really are plain Unicode
          for (const literal of line.matchAll(/formula:\s*'([^']*)'/g)) {
            assert.ok(
              !literal[1].includes(BS),
              `${rel}:${index + 1} holds TeX and can no longer skip the typesetter`
            );
          }
          return;
        }
        offenders.push(`${path.relative(root, full)}:${index + 1}: ${line.trim().slice(0, 80)}`);
      });
    }
  };
  walk(path.resolve(root, 'components'));

  assert.deepEqual(offenders, [], 'route these through <MathText>/<FormulaDisplay> instead of printing them');
});

const { NdeEncyclopediaView } = await import('../src/components/academy/NdeEncyclopediaView');
const { QuickKnowledgeCheckQuiz } = await import('../src/components/academy/QuickKnowledgeCheckQuiz');
const { fireEvent } = await import('@testing-library/react');

test('what the reader actually sees: no view prints a backslash', () => {
  /** Visible text only — KaTeX keeps the TeX it rendered inside the MathML annotation. */
  const visibleText = (root: HTMLElement) => {
    const clone = root.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('.katex-mathml, annotation, script, style').forEach(el => el.remove());
    return clone.textContent || '';
  };

  for (const language of ['ar', 'en'] as const) {
    const view = render(<NdeEncyclopediaView language={language} />);
    const text = visibleText(view.container);
    assert.ok(text.length > 500, 'the encyclopedia rendered');
    const lines = text.split('\n').filter(line => line.includes(BS));
    assert.deepEqual(lines.slice(0, 3), [], `${language}: the encyclopedia prints TeX commands`);
    cleanup();
  }

  const utBook = NDT_TEXTBOOKS.find(book => book.id === 'book-ut')!;
  const quiz = render(
    <QuickKnowledgeCheckQuiz language="en" textbook={utBook} activePageNumber={1} maxQuestions={12} />
  );

  let sawFormulaQuestion = 0;
  for (let step = 0; step < 12; step += 1) {
    const question = quiz.queryByTestId('quick-check-question-text');
    if (!question) break;
    const asked = visibleText(question as HTMLElement);
    assert.ok(!asked.includes(BS), `quiz question prints TeX: ${asked.slice(0, 90)}`);

    fireEvent.click(quiz.getByTestId('quick-check-option-0'));
    const explanation = quiz.getByTestId('quick-check-explanation');
    const shown = visibleText(explanation);
    assert.ok(!shown.includes(BS), `quiz explanation prints TeX: ${shown.slice(0, 90)}`);
    if (/governing engineering equation/i.test(asked)) {
      sawFormulaQuestion += 1;
      assert.ok(explanation.querySelector('.katex'), 'the governing formula is typeset in the panel');
    }

    const next = quiz.queryByTestId('quick-check-next');
    if (!next) break;
    fireEvent.click(next);
  }
  assert.ok(sawFormulaQuestion > 0, 'the quiz actually reached a governing-formula question');
  cleanup();
});
