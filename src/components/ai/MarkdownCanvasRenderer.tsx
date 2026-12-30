import React, { useMemo, useState } from 'react';
import katex from 'katex';
import { Check, Copy, PanelRightOpen } from 'lucide-react';
import { normaliseSafeExternalUrl, type ChatGptCanvasArtifact } from '../../ai/agentsContract';
import { resolveCommunityMediaSource, resolveImageSource, resolveVideoSource } from '../../ai/richMedia';
import { RichMediaEmbed } from '../content/RichMediaEmbed';
import { normaliseLatex } from '../../utils/latex';

interface MarkdownCanvasRendererProps {
  content: string;
  isAr?: boolean;
  onOpenInCanvas?: (artifact: ChatGptCanvasArtifact) => void;
}

const MathExpression: React.FC<{ expression: string; display?: boolean }> = ({ expression, display = false }) => {
  const html = useMemo(() => {
    // Author/model output arrives escaped in different ways; normalise before typesetting.
    const tex = normaliseLatex(expression).slice(0, 4000);
    if (!tex) return null;
    try {
      // KaTeX is deliberately untrusted-mode: commands that can create arbitrary
      // HTML/links are disabled, and no authored HTML is passed through this renderer.
      return katex.renderToString(tex, {
        displayMode: display,
        output: 'htmlAndMathml',
        throwOnError: true,
        trust: false,
        strict: 'warn',
        maxExpand: 500,
        maxSize: 20,
      });
    } catch {
      return null;
    }
  }, [display, expression]);

  if (!html) {
    return (
      <code dir="ltr" className="rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[11px] text-amber-200">
        {expression}
      </code>
    );
  }

  if (display) {
    return (
      <div
        dir="ltr"
        aria-label="Mathematical formula"
        className="my-2 overflow-x-auto rounded-lg border border-cyan-500/20 bg-slate-950/55 px-3 py-3 text-center text-slate-100"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      dir="ltr"
      aria-label="Mathematical expression"
      className="mx-0.5 inline-block max-w-full align-middle text-slate-100"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

function mathExpressionFromToken(token: string): string | null {
  if (token.startsWith('$$') && token.endsWith('$$')) return token.slice(2, -2);
  if (token.startsWith('\\(') && token.endsWith('\\)')) return token.slice(2, -2);
  if (token.startsWith('\\[') && token.endsWith('\\]')) return token.slice(2, -2);
  if (token.startsWith('$') && token.endsWith('$') && !token.startsWith('$$')) {
    const expression = token.slice(1, -1);
    // Avoid treating common currency such as "$4 each" as math. Single-dollar
    // delimiters are recognized when the contents look mathematical; use $$ for
    // an unambiguous displayed equation.
    return /[\\=^_{}+*/<>]|\b(?:frac|sqrt|sum|int|cdot|times|alpha|beta)\b/i.test(expression)
      ? expression
      : null;
  }
  return null;
}

function parseInlineImage(token: string): { alt: string; url: string } | null {
  const match = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(token);
  if (!match || !resolveImageSource(match[2]) && !resolveVideoSource(match[2])) return null;
  return { alt: match[1], url: match[2] };
}

function renderInlineSegments(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(`[^`]+`|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\]|\$(?!\$)[^$\n]+?\$(?!\$)|!\[[^\]]*\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const token = match[0];
    const key = `inline-${keyIdx++}`;

    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code key={key} className="rounded bg-slate-800/90 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300">
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('$$') || token.startsWith('\\(') || token.startsWith('\\[') || token.startsWith('$')) {
      const expression = mathExpressionFromToken(token);
      parts.push(expression === null ? token : <MathExpression key={key} expression={expression} />);
    } else if (token.startsWith('![')) {
      const image = parseInlineImage(token);
      const video = image ? resolveVideoSource(image.url) : null;
      const safeImage = image && !video ? resolveImageSource(image.url) : null;
      parts.push(video ? (
        <a key={key} href={video.href} target="_blank" rel="noopener noreferrer nofollow" className="text-cyan-300 underline">{image?.alt || 'Open video'}</a>
      ) : safeImage ? (
        <a key={key} href={safeImage.href} target="_blank" rel="noopener noreferrer nofollow" className="inline-block max-w-full align-middle">
          <img src={safeImage.src} alt={image?.alt ?? ''} loading="lazy" decoding="async" className="max-h-80 max-w-full rounded-lg border border-slate-700 object-contain" />
        </a>
      ) : token.slice(2, token.indexOf(']')));
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={key} className="font-bold text-white">{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={key} className="italic text-slate-200">{token.slice(1, -1)}</em>);
    } else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const safeUrl = normaliseSafeExternalUrl(linkMatch[2]);
        parts.push(safeUrl ? (
          <a
            key={key}
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300"
          >
            {linkMatch[1]}
          </a>
        ) : linkMatch[1]);
      } else {
        parts.push(token);
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function blockMathAt(lines: string[], startIndex: number): { expression: string; nextIndex: number } | null {
  const opening = lines[startIndex].trim();
  const delimiter = opening.startsWith('$$') ? '$$' : opening.startsWith('\\[') ? '\\]' : null;
  const openLength = opening.startsWith('$$') ? 2 : opening.startsWith('\\[') ? 2 : 0;
  if (!delimiter) return null;

  const afterOpen = opening.slice(openLength);
  const sameLineClose = afterOpen.indexOf(delimiter);
  if (sameLineClose >= 0 && afterOpen.slice(sameLineClose + delimiter.length).trim() === '') {
    return { expression: afterOpen.slice(0, sameLineClose), nextIndex: startIndex + 1 };
  }

  const expressions = [afterOpen];
  for (let i = startIndex + 1; i < lines.length; i += 1) {
    const current = lines[i].trim();
    const closeIndex = current.lastIndexOf(delimiter);
    if (closeIndex >= 0 && current.slice(closeIndex + delimiter.length).trim() === '') {
      expressions.push(current.slice(0, closeIndex));
      return { expression: expressions.join('\n'), nextIndex: i + 1 };
    }
    expressions.push(lines[i]);
  }
  return null;
}

function standaloneMarkdownImageAt(line: string): { url: string; alt: string } | null {
  const image = parseInlineImage(line.trim());
  return image ? { url: image.url, alt: image.alt } : null;
}

function standaloneVideoAt(line: string): { url: string; title: string } | null {
  const trimmed = line.trim();
  const markdownLink = /^\[([^\]]+)\]\((https:\/\/[^\s)]+)\)$/.exec(trimmed);
  const url = markdownLink?.[2] ?? (/^https:\/\/\S+$/.test(trimmed) ? trimmed : '');
  const source = resolveVideoSource(url);
  return source ? { url, title: markdownLink?.[1] ?? '' } : null;
}

const CodeBlock: React.FC<{
  language: string;
  code: string;
  isAr: boolean;
  onOpenInCanvas?: (artifact: ChatGptCanvasArtifact) => void;
}> = ({ language, code, isAr, onOpenInCanvas }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-2 overflow-hidden rounded-xl border border-slate-800 bg-[#050a18] text-left" dir="ltr">
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-[10px] text-slate-400">
        <span className="font-bold uppercase text-cyan-400">{language || 'text'}</span>
        <div className="flex items-center gap-1.5">
          {onOpenInCanvas && (
            <button
              type="button"
              onClick={() => onOpenInCanvas({
                id: `code-${Date.now()}`,
                title: `${(language || 'Snippet').toUpperCase()} Artifact`,
                kind: language === 'html' ? 'html' : language === 'svg' ? 'svg' : 'code',
                language: language || 'text',
                content: code,
              })}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-700 px-2 py-0.5 text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
            >
              <PanelRightOpen className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{isAr ? 'فتح في Canvas' : 'Open Canvas'}</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-slate-700 px-2 py-0.5 text-slate-300 hover:border-cyan-500 hover:text-cyan-300"
          >
            {copied ? <Check className="h-3 w-3 shrink-0 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3 w-3 shrink-0" aria-hidden="true" />}
            <span>{copied ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ' : 'Copy'}</span>
          </button>
        </div>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-slate-200"><code>{code}</code></pre>
    </div>
  );
};

export const MarkdownCanvasRenderer: React.FC<MarkdownCanvasRendererProps> = ({
  content,
  isAr = false,
  onOpenInCanvas,
}) => {
  if (!content) return null;

  // Keep fenced code isolated so formula markers and Markdown inside code stay literal.
  const segments = content.split(/(```[a-zA-Z0-9_-]*\n[\s\S]*?```)/g);

  return (
    <div dir={isAr ? 'rtl' : 'auto'} className="space-y-2 text-xs leading-relaxed text-slate-200 sm:text-[13px]">
      {segments.map((seg, segIdx) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const firstNl = seg.indexOf('\n');
          const lang = firstNl > 3 ? seg.slice(3, firstNl).trim() : '';
          const body = firstNl !== -1 ? seg.slice(firstNl + 1, -3) : seg.slice(3, -3);
          return <CodeBlock key={`cb-${segIdx}`} language={lang} code={body.trimEnd()} isAr={isAr} onOpenInCanvas={onOpenInCanvas} />;
        }

        const lines = seg.split('\n');
        const nodes: React.ReactNode[] = [];
        let i = 0;

        while (i < lines.length) {
          const line = lines[i];
          const trimmed = line.trim();
          if (!trimmed) {
            i += 1;
            continue;
          }

          const formula = blockMathAt(lines, i);
          if (formula) {
            nodes.push(<MathExpression key={`math-${segIdx}-${i}`} expression={formula.expression} display />);
            i = formula.nextIndex;
            continue;
          }

          const markdownImage = standaloneMarkdownImageAt(trimmed);
          if (markdownImage) {
            nodes.push(<RichMediaEmbed key={`media-${segIdx}-${i}`} url={markdownImage.url} alt={markdownImage.alt} isAr={isAr} />);
            i += 1;
            continue;
          }

          // A stand-alone video URL is rendered as a responsive player; inline links
          // remain links so they do not break sentence layout.
          const video = standaloneVideoAt(trimmed);
          if (video) {
            nodes.push(<RichMediaEmbed key={`video-${segIdx}-${i}`} url={video.url} alt={video.title} isAr={isAr} />);
            i += 1;
            continue;
          }

          // Markdown table (header row + separator row).
          if (trimmed.startsWith('|') && i + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[i + 1].trim())) {
            const cells = (value: string) => value.trim().slice(1, value.trim().endsWith('|') ? -1 : undefined).split('|').map(cell => cell.trim());
            const headers = cells(trimmed);
            i += 2;
            const rows: string[][] = [];
            while (i < lines.length && lines[i].trim().startsWith('|')) {
              rows.push(cells(lines[i]));
              i += 1;
            }
            nodes.push(
              <div key={`tbl-${segIdx}-${i}`} className="my-2 overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full border-collapse text-[11px]">
                  <thead className="bg-slate-900 font-bold text-cyan-300">
                    <tr>{headers.map((header, idx) => <th key={idx} className="border-b border-slate-800 px-2.5 py-1.5 text-start">{renderInlineSegments(header)}</th>)}</tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70 bg-slate-950/60">
                    {rows.map((row, rowIdx) => (
                      <tr key={rowIdx}>
                        {row.map((cell, cellIdx) => <td key={cellIdx} className="px-2.5 py-1.5 text-slate-300">{renderInlineSegments(cell)}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
            continue;
          }

          if (trimmed.startsWith('### ')) {
            nodes.push(<h4 key={`h3-${segIdx}-${i}`} className="pt-1 text-xs font-black text-cyan-300">{renderInlineSegments(trimmed.slice(4))}</h4>);
            i += 1;
            continue;
          }
          if (trimmed.startsWith('## ')) {
            nodes.push(<h3 key={`h2-${segIdx}-${i}`} className="pt-1.5 text-sm font-black text-white">{renderInlineSegments(trimmed.slice(3))}</h3>);
            i += 1;
            continue;
          }
          if (trimmed.startsWith('# ')) {
            nodes.push(<h2 key={`h1-${segIdx}-${i}`} className="pt-2 text-base font-black text-white">{renderInlineSegments(trimmed.slice(2))}</h2>);
            i += 1;
            continue;
          }
          if (trimmed.startsWith('> ')) {
            nodes.push(
              <blockquote key={`bq-${segIdx}-${i}`} className="rounded-lg border border-cyan-500/30 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300">
                {renderInlineSegments(trimmed.slice(2))}
              </blockquote>
            );
            i += 1;
            continue;
          }
          if (/^[-*]\s+/.test(trimmed)) {
            const items: string[] = [];
            while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
              items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
              i += 1;
            }
            nodes.push(<ul key={`ul-${segIdx}-${i}`} className="list-disc space-y-1 ps-5">{items.map((item, idx) => <li key={idx}>{renderInlineSegments(item)}</li>)}</ul>);
            continue;
          }
          if (/^\d+\.\s+/.test(trimmed)) {
            const items: string[] = [];
            while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
              items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
              i += 1;
            }
            nodes.push(<ol key={`ol-${segIdx}-${i}`} className="list-decimal space-y-1 ps-5">{items.map((item, idx) => <li key={idx}>{renderInlineSegments(item)}</li>)}</ol>);
            continue;
          }

          nodes.push(<p key={`p-${segIdx}-${i}`} className="leading-relaxed">{renderInlineSegments(trimmed)}</p>);
          i += 1;
        }

        return <React.Fragment key={`seg-${segIdx}`}>{nodes}</React.Fragment>;
      })}
    </div>
  );
};
