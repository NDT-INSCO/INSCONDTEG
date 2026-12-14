/**
 * Measure the tutor's retrieval against the golden set — offline, free, deterministic.
 *
 *   npm run ai:eval:retrieval                 # print the scoreboard
 *   npm run ai:eval:retrieval -- --write      # also write eval/retrieval-latest.json (+ .md)
 *   npm run ai:eval:retrieval -- --compare eval/retrieval-latest.json
 *
 * The engine under test is the real one: `searchLibrary` for the ranked documents, and
 * `composeTutorAnswer` to know whether an answer would be composed at all. Nothing is
 * mocked and nothing is tuned here — this is a thermometer, not a dial.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getCorpusStats } from '../src/ai/corpus.js';
import { searchLibrary } from '../src/ai/search.js';
import { composeTutorAnswer, type ComposeMode } from '../src/ai/brain/compose.js';
import { GOLDEN_CASES } from '../src/ai/goldenSet.js';
import {
  compareRetrieval,
  evaluateRetrieval,
  RETRIEVAL_EVAL_FORMAT,
  summarise,
  toEvalMarkdown,
  type EvalCaseResult,
  type RetrievalEvalReport,
} from '../src/ai/retrievalEval.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const value = (name: string, fallback: string): string => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
const outPath = path.resolve(value('--out', path.join(here, '..', 'eval', 'retrieval-latest.json')));
const comparePath = args.includes('--compare') ? path.resolve(value('--compare', '')) : null;

/** The same heuristic the gateway uses to pick a composition mode. */
function modeFor(question: string): ComposeMode {
  if (/(compare|difference|versus|\bvs\b|فرق|الفرق|مقارنة|قارن)/i.test(question)) return 'compare';
  if (/(code|accept|reject|limit|كود|قبول|رفض|حدود)/i.test(question)) return 'code';
  if (/(practice|example|تمرين|مثال|تدريب)/i.test(question)) return 'practice';
  return 'explain';
}

const stats = getCorpusStats();
const report = evaluateRetrieval({
  cases: GOLDEN_CASES,
  corpus: {
    documents: stats.documents,
    books: stats.books,
    pages: stats.pages,
    courses: stats.courses,
    lessons: stats.lessons,
  },
  run: (question, language) => {
    const result = searchLibrary(question, { limit: 5 });
    const composed = composeTutorAnswer({ question, hits: result.hits, language, mode: modeFor(question) });
    return {
      ids: result.hits.map(hit => hit.document.id),
      confident: result.confident,
      answered: Boolean(composed),
    };
  },
});

if (report.format !== RETRIEVAL_EVAL_FORMAT) throw new Error('eval format changed unexpectedly');

let comparison;
if (comparePath) {
  try {
    const previous = JSON.parse(await readFile(comparePath, 'utf8')) as RetrievalEvalReport;
    if (previous?.format === RETRIEVAL_EVAL_FORMAT && Array.isArray(previous.results)) {
      // Recompute from the stored rows so an edited totals block cannot fake a baseline.
      const previousTotals = summarise(previous.results as EvalCaseResult[]);
      comparison = compareRetrieval(previousTotals, report.totals);
    }
  } catch {
    console.warn(`No readable baseline at ${comparePath}; nothing to compare.`);
  }
}

const markdown = toEvalMarkdown(report, comparison);
console.log(markdown);

if (args.includes('--write')) {
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  await writeFile(outPath.replace(/\.json$/, '.md'), `${markdown}\n`, 'utf8');
  console.log(`Wrote ${path.relative(process.cwd(), outPath)} and its .md`);
}

if (comparison?.verdict === 'regressed') {
  console.error('Retrieval regressed against the baseline — see the change lines above.');
  process.exit(1);
}
