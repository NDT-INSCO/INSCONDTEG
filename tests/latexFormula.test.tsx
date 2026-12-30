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
const { ENCYCLOPEDIA_ARTICLES } = await import('../src/data/ndeEncyclopediaData');
const { ENGINEERING_DISCIPLINES } = await import('../src/data/academyCurriculum');
const { METHOD_FORMULA_SHEET } = await import('../src/utils/curriculumExamGenerator');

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

  for (const item of METHOD_FORMULA_SHEET) {
    if (item.formula) out.push({ where: `exam:${item.code}`, value: item.formula });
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
