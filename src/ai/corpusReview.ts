/**
 * The reviewer's work sheet for the training corpus.
 *
 * `trainingCorpus.ts` answers *whether* a sample may be trained on. This module
 * answers the next question: *what exactly does a human have to look at* before that
 * answer can change. It turns every blocked sample into one check line — the locator,
 * the claim the sample would teach, and empty boxes for the reference that would
 * justify it.
 *
 * Three rules, and they are the reason this is a separate module:
 *
 *  1. A row exists **only** for a sample that is not trainable. Clearing a source
 *     never adds rows; it removes them.
 *  2. A row is **never** the thing that opens a gate. The sheet is read by a person;
 *     `corpusGates()` is changed by a reviewed code change. Nothing here writes.
 *  3. Rows are grouped **per locator**, not per sample: an Arabic page and its English
 *     translation are one decision, not two. Counting them twice would inflate the
 *     work and invite two reviewers to clear half a page each.
 */
import type { CorpusSample, CorpusSourceId } from './trainingCorpus.js';

export type ReviewSkill = 'book' | 'nde-ed' | 'university' | 'academy';

export interface ReviewRow {
  /** Stable id for the row — the locator, so re-running the export keeps the ids. */
  id: string;
  source: CorpusSourceId;
  locator: string;
  /** The human-facing title, in both languages, when the source has one. */
  title: { ar: string; en: string };
  /** The claim the sample would train the model to answer. */
  claim: { ar: string; en: string };
  /** What a reviewer must attach. Written as the question they have to answer. */
  needs: { ar: string; en: string };
  languages: Array<'ar' | 'en'>;
  /** Stable anchor for a spreadsheet / issue link. */
  link: string;
}

export interface ReviewSheet {
  generatedAt: string;
  /** Every blocked locator, grouped, in a deterministic order. */
  rows: ReviewRow[];
  /** Rows per source, so "212 pages" can never be read as "212 decisions". */
  bySource: Record<CorpusSourceId, { rows: number; samples: number }>;
  totalSamples: number;
  trainableSamples: number;
}

const NEEDS: Record<CorpusSourceId, { ar: string; en: string }> = {
  'textbook-page': {
    ar: 'الكود والمعيار مع الإصدار/السنة ورقم البند أو الصفحة في المرجع الذي يثبت العبارة التقنية في هذه الصفحة.',
    en: 'The code/standard with its edition or year, and the clause or page number in the reference that supports this page’s technical statement.',
  },
  'nde-ed-lesson': {
    ar: 'رابط nde-ed.org المقابل لهذا الدرس، وتأكيد أن الصياغة أصلية لإنسكو وليست منقولة، وأن الموضوع مقابل بشكل صحيح.',
    en: 'The matching nde-ed.org page for this lesson, plus confirmation that the wording is original INSCO text rather than copied, and that the topic mapping is right.',
  },
  'university-record': {
    ar: 'مصدر HTTPS واحد على الأقل لمحرر بشري، مع تاريخ التحقق — الادعاء بالمراجعة وحده لا يكفي.',
    en: 'At least one HTTPS source that a human has checked, with the date checked — a claim of review is not enough on its own.',
  },
  'academy-lesson': {
    ar: 'لا شيء: هذا المصدر يمرّ بالفعل. ظهوره هنا يعني أن حالته تغيّرت، فراجع الدرس.',
    en: 'Nothing: this source already passes. Seeing it here means its state changed — check the lesson.',
  },
};

/** FNV-1a, so the anchor is stable across exports without pulling in a hash. */
function stableId(text: string): string {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

const ALL_SOURCES: CorpusSourceId[] = ['academy-lesson', 'university-record', 'textbook-page', 'nde-ed-lesson'];

/**
 * Builds the work sheet from a built corpus. Deterministic: the same corpus, in any
 * order, produces the same rows in the same order.
 */
export function buildReviewSheet(
  samples: CorpusSample[],
  trainable: CorpusSample[],
  generatedAt = new Date().toISOString(),
): ReviewSheet {
  const blocked = samples.filter(sample => sample.review !== 'reviewed');

  const order: CorpusSourceId[] = ['textbook-page', 'nde-ed-lesson', 'university-record', 'academy-lesson'];
  const groups = new Map<string, CorpusSample[]>();
  for (const sample of blocked) {
    const key = `${sample.source}|${sample.locator}`;
    const list = groups.get(key);
    if (list) list.push(sample);
    else groups.set(key, [sample]);
  }

  const rows: ReviewRow[] = [...groups.values()]
    .map(group => {
      const [first] = group;
      const prompt = first.messages.find(message => message.role === 'user')?.content ?? '';
      const answer = first.messages.find(message => message.role === 'assistant')?.content ?? '';
      return {
        id: `${first.source}:${stableId(`${first.source}|${first.locator}`)}`,
        source: first.source,
        locator: first.locator,
        title: {
          ar: first.reason.ar,
          en: first.reason.en,
        },
        claim: {
          ar: prompt,
          en: answer || prompt,
        },
        needs: NEEDS[first.source],
        languages: group.map(sample => sample.language).sort() as Array<'ar' | 'en'>,
        link: first.id.split('/').slice(0, 2).join('/'),
      };
    })
    .sort((left, right) => {
      const bySource = order.indexOf(left.source) - order.indexOf(right.source);
      return bySource !== 0 ? bySource : left.locator.localeCompare(right.locator, 'en');
    });

  const bySource = Object.fromEntries(ALL_SOURCES.map(source => [source, {
    rows: rows.filter(row => row.source === source).length,
    samples: blocked.filter(sample => sample.source === source).length,
  }])) as ReviewSheet['bySource'];

  return {
    generatedAt,
    rows,
    bySource,
    totalSamples: samples.length,
    trainableSamples: trainable.length,
  };
}

function cell(text: string): string {
  return text.replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').trim();
}

/** The sheet a person reads: one block per decision, boxes to tick, blank for a reference. */
export function toReviewMarkdown(sheet: ReviewSheet): string {
  const lines: string[] = [
    '# Training corpus — review sheet',
    '',
    `Generated: ${sheet.generatedAt}`,
    `Blocked: **${sheet.rows.length} decisions** covering ${sheet.totalSamples - sheet.trainableSamples} samples.`,
    `Trainable today: **${sheet.trainableSamples}** samples.`,
    '',
    '> This sheet is read by a reviewer. It cannot open a gate by itself: clearing a',
    '> source is a reviewed change in `src/ai/trainingCorpus.ts`. Filling a box here is',
    '> the evidence for that change, not the change.',
    '',
    '| Source | Decisions (locators) | Samples |',
    '| --- | --- | --- |',
    ...ALL_SOURCES.map(source => `| ${source} | ${sheet.bySource[source].rows} | ${sheet.bySource[source].samples} |`),
    '',
    'Each block below is one decision. Arabic and English of the same page or lesson are',
    'one decision: if the two languages disagree, that is a finding too.',
    '',
  ];

  let current: CorpusSourceId | null = null;
  for (const row of sheet.rows) {
    if (row.source !== current) {
      current = row.source;
      lines.push(`## ${current}`, '', `**Needs:** ${NEEDS[current].en}`, '', `**المطلوب:** ${NEEDS[current].ar}`, '');
    }
    lines.push(
      `### \`${row.locator}\`${row.languages.length > 1 ? '' : ` · ${row.languages.join(', ')}`}`,
      '',
      `- id: \`${row.id}\``,
      `- why it is blocked: ${cell(row.title.en)}`,
      `- what it would teach: ${cell(row.claim.ar)}`,
      '- [ ] opened the source itself',
      '- [ ] statement matches the reference',
      '- [ ] reference: ____________',
      '- [ ] edition / year: ______  (checksum or clause: ______)',
      '- [ ] reviewer initials + date: ______',
      '',
    );
  }
  return `${lines.join('\n')}\n`;
}

/**
 * CSV for a spreadsheet. `locator` is first so sorting keeps a page's rows together;
 * `reference`, `edition`, `reviewer` and `date` are left blank for the human.
 */
export function toReviewCsv(sheet: ReviewSheet): string {
  const header = [
    'locator', 'id', 'source', 'languages', 'blocked_reason',
    'what_it_would_teach', 'needs', 'reference', 'edition_or_year', 'reviewer', 'date', 'cleared',
  ];
  const rows = sheet.rows.map(row => [
    row.locator,
    row.id,
    row.source,
    row.languages.join('+'),
    `"${row.title.en.replace(/"/g, '""')}"`,
    `"${row.claim.ar.replace(/"/g, '""')}"`,
    `"${row.needs.en.replace(/"/g, '""')}"`,
    '', '', '', '', '',
  ].join(','));
  // A leading marker line keeps Excel from guessing the encoding wrong for Arabic.
  return `\uFEFF${[header.join(','), ...rows].join('\r\n')}\r\n`;
}
