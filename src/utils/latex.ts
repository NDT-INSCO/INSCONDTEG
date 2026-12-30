/**
 * LaTeX hygiene for the textbook/EDB formula payloads.
 *
 * Why this file exists: the book data was written with **double-escaped**
 * backslashes (`'\\frac'` inside a JS string produces `\\frac`, two characters),
 * which every renderer then showed literally — the page read
 * `N = \\frac{D^2 ...}` instead of a fraction. The data is being corrected, but a
 * single normalisation point keeps old exports, EDB files baked before the fix and
 * any future copy/paste from a JSON editor from bringing the bug back.
 *
 * The rules are deliberately narrow. These payloads are engineering expressions,
 * never matrices, so a doubled backslash can only mean "escaped by mistake".
 */

/** Delimiters that carry no meaning once the string is already known to be math. */
const DELIMITERS: Array<[RegExp, string]> = [
  [/^\s*\$\$([\s\S]*?)\$\$\s*$/, '$1'],
  [/^\s*\$([\s\S]*?)\$\s*$/, '$1'],
  [/^\s*\\\[([\s\S]*?)\\\]\s*$/, '$1'],
  [/^\s*\\\(([\s\S]*?)\\\)\s*$/, '$1'],
];

/**
 * Canonical LaTeX for display: one backslash per command, no math delimiters,
 * `\ ` (escaped space) turned into a plain space, and collapsed whitespace.
 */
export function normaliseLatex(source: string): string {
  if (typeof source !== 'string') return '';
  let output = source.trim();
  for (const [pattern, replacement] of DELIMITERS) {
    output = output.replace(pattern, replacement);
  }
  // Two (or more) backslashes before a command name are always an escaping slip here.
  output = output.replace(/\\{2,}(?=\s*[A-Za-z])/g, '\\');
  // `\\ ` and `\ ` are LaTeX spacing; on screen they are just a space.
  output = output.replace(/\\{1,2}\s/g, ' ');
  // Leftover doubling that is not followed by a letter (e.g. `A \\ B` line breaks).
  output = output.replace(/\\{2,}/g, '\\');
  return output.replace(/[ \t]+/g, ' ').trim();
}

/** True when the payload still carries the double-escaping bug or stray delimiters. */
export function hasLatexHygieneProblem(source: string): boolean {
  if (typeof source !== 'string') return false;
  return /\\{2,}\s*[A-Za-z]/.test(source) || /^\s*\$|\$\s*$/.test(source);
}

/**
 * A readable, non-TeX rendering of a formula for places that cannot typeset
 * (EPUB `<code>`, quiz stems, `aria` text). Fractions become `(a)/(b)`, Greek
 * letters become their glyphs.
 */
export function latexToPlainText(source: string): string {
  let output = normaliseLatex(source);
  const symbols: Record<string, string> = {
    '\\lambda': 'λ', '\\theta': 'θ', '\\rho': 'ρ', '\\mu': 'μ', '\\pi': 'π',
    '\\Delta': 'Δ', '\\delta': 'δ', '\\gamma': 'γ', '\\sigma': 'σ', '\\omega': 'ω',
    '\\Omega': 'Ω', '\\alpha': 'α', '\\beta': 'β', '\\epsilon': 'ε', '\\tau': 'τ',
    '\\phi': 'φ', '\\Phi': 'Φ', '\\infty': '∞', '\\times': '×', '\\cdot': '·',
    '\\approx': '≈', '\\le': '≤', '\\leq': '≤', '\\ge': '≥', '\\geq': '≥',
    '\\neq': '≠', '\\pm': '±', '\\%': '%',
  };
  // Nested braces appear in real payloads (`\frac{D^2}{4 \lambda}`), so unwrap
  // groups from the inside out instead of with a non-nesting regex.
  for (let guard = 0; guard < 12; guard += 1) {
    const next = output.replace(
      /\\(frac|dfrac|tfrac)\{([^{}]*)\}\{([^{}]*)\}/g,
      '($2)/($3)',
    );
    if (next === output) break;
    output = next;
  }
  output = output.replace(/\\(text|mathrm|operatorname)\{([^{}]*)\}/g, '$2');
  output = output.replace(/\\sqrt\{([^{}]*)\}/g, '√($1)');
  output = output.replace(/\\left|\\right|\\quad|\\qquad|\\displaystyle/g, ' ');
  Object.entries(symbols).forEach(([from, to]) => {
    output = output.split(from).join(to);
  });
  output = output.replace(/\^\{([^{}]*)\}/g, '^($1)').replace(/_\{([^{}]*)\}/g, '_($1)');
  output = output.replace(/[{}]/g, '').replace(/\\/g, ' ');
  return output.replace(/\s+/g, ' ').trim();
}
