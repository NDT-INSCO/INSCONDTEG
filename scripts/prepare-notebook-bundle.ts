/**
 * Write the Kaggle starter bundle to disk without a browser.
 *
 * The page builds the same bundle in the browser (see `src/ai/notebookHub.ts`), so
 * this script exists for two reasons: a CI check that the bundle builds from the
 * committed data, and an offline path for someone who would rather not click
 * "download" on a GitHub Pages site that cannot run a server anyway.
 *
 * Output goes to `training/bundle/` (ignored by Git) unless a directory is given.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildNotebookDatasetFiles,
  buildEvaluationNotebook,
  buildNotebookStarterZip,
  buildTrainingNotebook,
  NOTEBOOK_FILE_NAMES,
  NOTEBOOK_GATEWAY,
} from '../src/ai/notebookHub.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.resolve(process.argv[2] || path.join(here, '..', 'training', 'bundle'));
const gateway = (process.env.INSCO_AI_GATEWAY || NOTEBOOK_GATEWAY.hosted).replace(/\/+$/, '');

await mkdir(outputDir, { recursive: true });

// Human-readable copies, so the notebooks can be reviewed as text in a diff.
const dataset = buildNotebookDatasetFiles();
await Promise.all([
  ...dataset.files.map(file => writeFile(path.join(outputDir, file.name), file.text, 'utf8')),
  writeFile(path.join(outputDir, NOTEBOOK_FILE_NAMES.training), buildTrainingNotebook(), 'utf8'),
  writeFile(path.join(outputDir, NOTEBOOK_FILE_NAMES.evaluation), buildEvaluationNotebook(gateway), 'utf8'),
]);

// …and the one-click ZIP the site serves.
const bundle = buildNotebookStarterZip({ gatewayBase: gateway });
await writeFile(path.join(outputDir, bundle.fileName), bundle.zip);

console.log(`Wrote ${bundle.fileName} (${Math.round(bundle.zip.byteLength / 1024)} KB) to ${outputDir}`);
console.log(`Dataset: ${bundle.dataset.trainExamples} train / ${bundle.dataset.validationExamples} validation examples across ${bundle.dataset.lessons} authored lessons.`);
console.log(`Benchmark notebook: ${bundle.cases} questions against ${gateway}${NOTEBOOK_GATEWAY.tutor}.`);
console.log('No Kaggle account, API token, cloud job or upload was used.');
