/**
 * Export the wider training corpus **for review** — not for uploading.
 *
 *   npm run ai:corpus:build            # training/corpus/ (ignored by Git)
 *   npm run ai:corpus:build -- --train   # also write train/validation JSONL of the
 *                                        # trainable subset only
 *
 * The default output is a review bundle: every sample with its review state, its
 * locator and the source it claims. That is what a reviewer reads. Nothing is sent
 * anywhere and no tuning job is started.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NDT_TEXTBOOKS } from '../src/data/ndeTextbooksData.js';
import { NDE_ED_COURSES } from '../src/data/ndeEd/index.js';
import { SEED_KNOWLEDGE } from '../src/data/universitySeed.js';
import { buildCorpus, toCorpusJsonl, type CorpusSample } from '../src/ai/trainingCorpus.js';
import { buildReviewSheet, toReviewCsv, toReviewMarkdown } from '../src/ai/corpusReview.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.resolve(process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : path.join(here, '..', 'training', 'corpus'));
const withSplit = process.argv.includes('--train');
const withSheet = process.argv.includes('--sheet');

const { samples, trainable, manifest } = buildCorpus({
  books: NDT_TEXTBOOKS,
  courses: NDE_ED_COURSES,
  records: SEED_KNOWLEDGE,
});

await mkdir(outputDir, { recursive: true });

const byState = {
  reviewed: samples.filter(sample => sample.review === 'reviewed'),
  needsSource: samples.filter(sample => sample.review === 'needs-source'),
  excluded: samples.filter(sample => sample.review === 'excluded'),
};

const reviewGuide = [
  '# Training corpus — review bundle',
  '',
  `Generated: ${manifest.generatedAt}`,
  '',
  '| Source | Total | Reviewed | Needs a source | Excluded |',
  '| --- | --- | --- | --- | --- |',
  ...Object.entries(manifest.counts).map(([source, count]) =>
    `| ${source} | ${count.total} | ${count.reviewed} | ${count.needsSource} | ${count.excluded} |`),
  '',
  '## How to clear a sample',
  '',
  '1. Open the sample by `locator` (e.g. `book-ut#p3`) in the site itself.',
  '2. Check the technical statement against the code/edition you would cite, and attach that',
  '   reference to the page or lesson in the source data.',
  '3. Only then change that source\'s gate — a code change in `src/ai/trainingCorpus.ts`, in a',
  '   reviewed pull request. The exporter will not promote a sample by itself.',
  '',
  '## What is excluded and why',
  '',
  ...manifest.gates.map(gate => `- **${gate.source}** — ${gate.state}: ${gate.en}\n  - blocked by: ${gate.blocks}`),
  '',
  '## Files',
  '',
  '- `samples.jsonl` — every sample with `review`, `reason` and `messages` (a review bundle;',
  '  not a training file).',
  '- `train.jsonl` / `validation.jsonl` — only when built with `--train`, and only the',
  '  `reviewed` subset, split per source so a page and its translation never straddle the',
  '  two files.',
  '- `manifest.json` — counts and gates as data.',
  '- `review-sheet.md` / `review-sheet.csv` — one line per **decision** (a page and its',
  '  translation are one decision), with a blank for the reference. Built with `--sheet`.',
  '  Filling this sheet is evidence for a reviewed change; it does not open a gate.',
  '',
  '> Study material only. Not a code, procedure or acceptance-limit authority.',
  '',
].join('\n');

const files: Array<Promise<void>> = [
  writeFile(path.join(outputDir, 'samples.jsonl'), toCorpusJsonl(samples), 'utf8'),
  writeFile(path.join(outputDir, 'README.md'), reviewGuide, 'utf8'),
  writeFile(path.join(outputDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8'),
  writeFile(path.join(outputDir, 'reviewed.jsonl'), toCorpusJsonl(byState.reviewed), 'utf8'),
  writeFile(path.join(outputDir, 'needs-source.jsonl'), toCorpusJsonl(byState.needsSource), 'utf8'),
];

if (withSplit) {
  // Split by locator, not by sample: both languages of one lesson stay together.
  const locators = [...new Set(trainable.map(sample => sample.locator))].sort();
  const validation = new Set<string>();
  // Deterministic: every fifth locator, by stable order — same input, same split.
  locators.forEach((locator, index) => { if (index % 5 === 0) validation.add(locator); });
  const train = trainable.filter(sample => !validation.has(sample.locator));
  const held = trainable.filter(sample => validation.has(sample.locator));
  files.push(
    writeFile(path.join(outputDir, 'train.jsonl'), toCorpusJsonl(train), 'utf8'),
    writeFile(path.join(outputDir, 'validation.jsonl'), toCorpusJsonl(held), 'utf8'),
  );
  console.log(`Split: ${train.length} train / ${held.length} validation examples (${locators.length - validation.size} / ${validation.size} locators).`);
}

if (withSheet) {
  const sheet = buildReviewSheet(samples, trainable, manifest.generatedAt);
  files.push(
    writeFile(path.join(outputDir, 'review-sheet.md'), toReviewMarkdown(sheet), 'utf8'),
    writeFile(path.join(outputDir, 'review-sheet.csv'), toReviewCsv(sheet), 'utf8'),
  );
  console.log(`Review sheet: ${sheet.rows.length} decisions covering ${sheet.totalSamples - sheet.trainableSamples} blocked samples.`);
}

await Promise.all(files);

console.log(`Wrote ${samples.length} samples (${trainable.length} trainable) to ${outputDir}`);
for (const [source, count] of Object.entries(manifest.counts)) {
  console.log(`  ${source.padEnd(18)} ${count.total} total · ${count.reviewed} reviewed · ${count.needsSource} needs a source · ${count.excluded} excluded`);
}
console.log('No upload, no tuning job, no credentials. Review `needs-source.jsonl` before widening any gate.');
void (samples as CorpusSample[]);
