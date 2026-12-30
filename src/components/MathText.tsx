import React from 'react';
import { FormulaDisplay } from './FormulaDisplay';

/**
 * One entry point for the dozens of stored formula strings across the site.
 *
 * Not every payload is TeX: the academy curriculum and the CBT formula sheet ship
 * readable Unicode (`sin(θ₁)/V₁ = sin(θ₂)/V₂`), while the textbooks, the
 * encyclopedia and the EDB books ship LaTeX (`\frac{D^2}{4\lambda}`). Rendering
 * the second group as plain text is what put raw `\frac` on the page, and running
 * the first group through TeX would italicise `sin` and lose their layout. So the
 * decision is made per string, once, here.
 */
const LATEX_COMMAND = /\\[a-zA-Z]+/;
const LATEX_STRUCTURE = /[_^]\{|\\frac|\\sqrt|\\left|\\right/;

export function looksLikeLatex(source: string): boolean {
  if (typeof source !== 'string' || !source.trim()) return false;
  return LATEX_COMMAND.test(source) || LATEX_STRUCTURE.test(source);
}

export interface MathTextProps {
  /** The stored formula, TeX or Unicode. */
  source: string;
  className?: string;
  /** Accessible name for the plain-text path (TeX gets MathML from KaTeX). */
  label?: string;
}

export const MathText: React.FC<MathTextProps> = ({ source, className = '', label }) => {
  if (looksLikeLatex(source)) {
    return <FormulaDisplay latex={source} className={className} label={label} />;
  }
  return (
    <span dir="ltr" className={`inline-block ${className}`} aria-label={label}>
      {source}
    </span>
  );
};

export default MathText;
