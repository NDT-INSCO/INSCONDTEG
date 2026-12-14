/**
 * The Notebooks hub — the Kaggle path must be real, not a mock.
 *
 * These tests pin the four promises the page makes:
 *   1. the export is the authored-lesson dataset, whole-lesson split, nothing else;
 *   2. the two notebooks are valid `.ipynb` documents that never train on validation;
 *   3. the ZIP bundle a browser builds is a real ZIP (checked by reading it back);
 *   4. a benchmark report is validated and its totals recomputed, never trusted.
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildBenchmarkCases,
  buildEvaluationNotebook,
  buildNotebookDatasetFiles,
  buildNotebookStarterZip,
  buildTrainingNotebook,
  buildZip,
  NOTEBOOK_BASE_MODEL,
  NOTEBOOK_BENCHMARK_FORMAT,
  NOTEBOOK_DATASET_FORMAT,
  NOTEBOOK_FILE_NAMES,
  NOTEBOOK_GATEWAY,
  parseBenchmarkReport,
} from '../src/ai/notebookHub.js';
import { KNOWLEDGE_LESSONS } from '../src/data/academyKnowledge.js';

/* ---------------------------------------------------------------- */
/* a minimal reader, written independently of the writer above        */
/* ---------------------------------------------------------------- */
function readZip(zip: Uint8Array): Map<string, string> {
  const view = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  // Find the end-of-central-directory record (no comment in our files).
  let eocd = -1;
  for (let index = zip.length - 22; index >= 0; index -= 1) {
    if (view.getUint32(index, true) === 0x06054b50) { eocd = index; break; }
  }
  assert.ok(eocd >= 0, 'no end-of-central-directory record');
  const count = view.getUint16(eocd + 10, true);
  let cursor = view.getUint32(eocd + 16, true);
  const files = new Map<string, string>();
  for (let entry = 0; entry < count; entry += 1) {
    assert.equal(view.getUint32(cursor, true), 0x02014b50, 'bad central directory signature');
    const method = view.getUint16(cursor + 10, true);
    assert.equal(method, 0, 'expected a stored (uncompressed) entry');
    const crc = view.getUint32(cursor + 16, true);
    const size = view.getUint32(cursor + 20, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const name = new TextDecoder().decode(zip.subarray(cursor + 46, cursor + 46 + nameLength));

    assert.equal(view.getUint32(localOffset, true), 0x04034b50, 'bad local header signature');
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    const body = zip.subarray(dataStart, dataStart + size);
    assert.equal(crc32(body), crc, `CRC mismatch for ${name}`);
    files.set(name, new TextDecoder().decode(body));

    cursor += 46 + nameLength + extraLength + commentLength;
  }
  return files;
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

/* ---------------------------------------------------------------- */
/* dataset                                                           */
/* ---------------------------------------------------------------- */
const dataset = buildNotebookDatasetFiles('2026-12-11T00:00:00.000Z');

test('the export is the authored-lesson SFT set with a whole-lesson split', () => {
  assert.equal(dataset.lessons, KNOWLEDGE_LESSONS.length);
  assert.equal(dataset.files.length, 4);
  assert.deepEqual(
    dataset.files.map(file => file.name),
    [NOTEBOOK_FILE_NAMES.train, NOTEBOOK_FILE_NAMES.validation, NOTEBOOK_FILE_NAMES.datasetMeta, NOTEBOOK_FILE_NAMES.readme]
  );
  const train = dataset.files[0].text.trimEnd().split('\n').map(line => JSON.parse(line));
  const validation = dataset.files[1].text.trimEnd().split('\n').map(line => JSON.parse(line));
  assert.equal(train.length, dataset.trainExamples);
  assert.equal(validation.length, dataset.validationExamples);
  assert.ok(train.length > validation.length);

  const trainLessons = new Set(train.map((row: { lesson_id: string }) => row.lesson_id));
  const validationLessons = new Set(validation.map((row: { lesson_id: string }) => row.lesson_id));
  for (const lesson of trainLessons) assert.equal(validationLessons.has(lesson), false, 'a lesson leaked across the split');
  assert.equal(trainLessons.size + validationLessons.size, KNOWLEDGE_LESSONS.length);

  for (const row of [...train, ...validation]) {
    assert.deepEqual(row.messages.map((message: { role: string }) => message.role), ['system', 'user', 'assistant']);
    assert.ok(row.messages.every((message: { content: string }) => message.content.trim().length > 0));
    assert.ok(['ar', 'en'].includes(row.language));
  }

  const quiz = [...train, ...validation].find((row: { task: string }) => row.task === 'quiz');
  assert.doesNotMatch(quiz.messages[1].content, /Answer key:|مفتاح الإجابة:/, 'the quiz key must not be in the prompt');
});

test('the Kaggle dataset metadata is valid, private-by-instruction, and lists both splits', () => {
  const meta = JSON.parse(dataset.files.find(file => file.kind === 'datasetMeta')!.text);
  assert.equal(typeof meta.title, 'string');
  assert.match(meta.description, /private|Review every example/i);
  assert.deepEqual(
    meta.resources.map((resource: { path: string }) => resource.path),
    [NOTEBOOK_FILE_NAMES.train, NOTEBOOK_FILE_NAMES.validation]
  );
  assert.equal(meta.notes.format, NOTEBOOK_DATASET_FORMAT);
  assert.equal(meta.notes.lessons, KNOWLEDGE_LESSONS.length);
  assert.equal(meta.notes.generatedAt, '2026-12-11T00:00:00.000Z');
});

test('the export is deterministic apart from its timestamp', () => {
  const again = buildNotebookDatasetFiles('2026-12-11T00:00:00.000Z');
  assert.deepEqual(again.files.map(file => file.text), dataset.files.map(file => file.text));
});

/* ---------------------------------------------------------------- */
/* notebooks                                                         */
/* ---------------------------------------------------------------- */
function notebookText(raw: string): string {
  const parsed = JSON.parse(raw);
  assert.equal(parsed.nbformat, 4);
  assert.equal(parsed.nbformat_minor, 5);
  assert.ok(Array.isArray(parsed.cells) && parsed.cells.length > 5);
  for (const cell of parsed.cells) {
    assert.ok(['markdown', 'code'].includes(cell.cell_type));
    assert.ok(Array.isArray(cell.source) && cell.source.length > 0);
    for (const line of cell.source) assert.doesNotMatch(line, /TODO|TBD|your[-_ ]?code[-_ ]?here/i);
  }
  return parsed.cells.map((cell: { source: string[] }) => cell.source.join('')).join('\n');
}

test('the training notebook is a real, pinned, free-GPU notebook', () => {
  const text = notebookText(buildTrainingNotebook());
  assert.match(text, /torch\.cuda\.is_available\(\)/);
  assert.match(text, /transformers==4\.49\.0/);
  assert.match(text, /trl==0\.15\.2/);
  assert.ok(text.includes(NOTEBOOK_BASE_MODEL), 'the base model is pinned');
  assert.match(text, /labels\[i\] = -100/, 'the prompt must be masked out of the loss');
  assert.match(text, /insco_validation\.jsonl/);
  assert.match(text, /trainer\.evaluate\(\)/);
  assert.match(text, /insco-lora-/);
  assert.match(text, /Not an engineering authority|not an engineering/i);
});

test('the training notebook refuses a leaked split and only reads /kaggle/input', () => {
  const text = notebookText(buildTrainingNotebook());
  assert.match(text, /leak = train_lessons & valid_lessons/);
  assert.match(text, /assert not leak/);
  assert.match(text, /load_dataset\('json'/);
  // Nothing in the training cell writes outside /kaggle/working.
  for (const line of text.split('\n')) {
    if (/open\(|write_text\(|save_pretrained\(/.test(line)) {
      assert.doesNotMatch(line, /\/kaggle\/input/, 'the notebook must never write into its input dataset');
    }
  }
});

test('the benchmark cases are deterministic, unique and bilingual', () => {
  const cases = buildBenchmarkCases(10);
  assert.equal(cases.length, 10);
  assert.deepEqual(buildBenchmarkCases(10), cases);
  assert.equal(new Set(cases.map(item => item.id)).size, cases.length);
  assert.deepEqual([...new Set(cases.map(item => item.language))].sort(), ['ar', 'en']);
  for (const item of cases) assert.ok(item.sources.length > 0, 'every case keeps its lesson sources');
  assert.equal(buildBenchmarkCases(0).length, 1, 'the minimum is one case');
  assert.equal(buildBenchmarkCases(10_000).length <= 60, true, 'the maximum is sixty cases');
});

test('the evaluation notebook defines its cases before it uses them and measures the live gateway', () => {
  const raw = buildEvaluationNotebook(NOTEBOOK_GATEWAY.hosted, NOTEBOOK_GATEWAY.tutor, 8);
  const text = notebookText(raw);
  const defines = text.indexOf('CASES = json.loads');
  const uses = text.indexOf('for index, case in enumerate(CASES)');
  assert.ok(defines > -1 && uses > -1 && defines < uses, 'the notebook would raise NameError');
  assert.match(text, /https:\/\/inscondteg\.vercel\.app/);
  assert.match(text, /\/api\/ai\/tutor/);
  assert.match(text, /time\.sleep\(6\.5\)/, 'must respect the published rate limit');
  assert.match(text, new RegExp(NOTEBOOK_BENCHMARK_FORMAT.replace(/[/.]/g, '\\$&')));
  assert.match(text, /insco-benchmark\.json/);
});

/* ---------------------------------------------------------------- */
/* zip                                                               */
/* ---------------------------------------------------------------- */
test('the browser-built ZIP is a real ZIP with the whole starter bundle', () => {
  const bundle = buildNotebookStarterZip({
    generatedAt: '2026-12-11T00:00:00.000Z',
    gatewayBase: NOTEBOOK_GATEWAY.hosted,
    cases: 12,
  });
  assert.match(bundle.fileName, /^insco-kaggle-2026-12-11\.zip$/);
  const files = readZip(bundle.zip);
  assert.deepEqual([...files.keys()].sort(), [
    'README.md',
    'START-HERE.md',
    'dataset-metadata.json',
    'insco_benchmark.ipynb',
    'insco_train.jsonl',
    'insco_train_lora.ipynb',
    'insco_validation.jsonl',
  ].sort());
  assert.equal(files.get('insco_train.jsonl'), bundle.dataset.files.find(file => file.kind === 'train')!.text);
  assert.equal(JSON.parse(files.get('insco_benchmark.ipynb')!).nbformat, 4);
  assert.match(files.get('START-HERE.md')!, /private/);
});

test('the zip writer handles an empty archive and non-ASCII names', () => {
  assert.deepEqual([...readZip(buildZip([])).keys()], []);
  const files = readZip(buildZip([{ name: 'مرحبا.txt', text: 'اختبار UTF-8\n' }]));
  assert.equal(files.get('مرحبا.txt'), 'اختبار UTF-8\n');
});

/* ---------------------------------------------------------------- */
/* report validation                                                 */
/* ---------------------------------------------------------------- */
function report(overrides: Record<string, unknown> = {}): string {
  return JSON.stringify({
    format: NOTEBOOK_BENCHMARK_FORMAT,
    generatedAt: '2026-12-11T00:00:00Z',
    gateway: NOTEBOOK_GATEWAY.hosted,
    endpoint: NOTEBOOK_GATEWAY.tutor,
    totals: { cases: 999, answered: 999, confident: 999, withCitations: 999, avgLatencyMs: 1, avgChars: 1 },
    results: [
      { id: 'a', language: 'ar', ok: true, error: null, latencyMs: 900, chars: 400, retrieved: 5, confident: true, citations: 5, model: 'gemini', provider: 'gemini' },
      { id: 'b', language: 'en', ok: true, error: null, latencyMs: 1100, chars: 200, retrieved: 2, confident: false, citations: 2, model: 'gemini', provider: 'gemini' },
      { id: 'c', language: 'ar', ok: false, error: 'rate_limited', latencyMs: 0, chars: 0, retrieved: 0, confident: false, citations: 0, model: null, provider: null },
    ],
    ...overrides,
  });
}

test('a valid report is accepted and its totals are recomputed, not trusted', () => {
  const parsed = parseBenchmarkReport(report());
  assert.equal(parsed.ok, true, parsed.errors.join('; '));
  assert.deepEqual(parsed.report!.totals, {
    cases: 3,
    answered: 2,
    confident: 1,
    withCitations: 2,
    avgLatencyMs: 1000,
    avgChars: 300,
  });
});

test('a forged or broken report is rejected with a reason', () => {
  assert.equal(parseBenchmarkReport('not json').ok, false);
  assert.match(parseBenchmarkReport('not json').errors[0], /not valid JSON/);
  assert.equal(parseBenchmarkReport(report({ format: 'something/else' })).ok, false);
  assert.equal(parseBenchmarkReport(report({ gateway: 'javascript:alert(1)' })).ok, false);
  assert.equal(parseBenchmarkReport(report({ generatedAt: 'yesterday' })).ok, false);
  assert.equal(parseBenchmarkReport(report({ results: 'nope' })).ok, false);
  assert.equal(parseBenchmarkReport('[]').ok, false);
  assert.equal(parseBenchmarkReport('x'.repeat(600 * 1024)).ok, false);
  const noId = parseBenchmarkReport(report({ results: [{ language: 'ar', ok: true }] }));
  assert.equal(noId.ok, false);
  assert.match(noId.errors.join(' '), /no id/);
});

test('an empty run is legal and reports zeroes instead of NaN', () => {
  const parsed = parseBenchmarkReport(report({ results: [] }));
  assert.equal(parsed.ok, true);
  assert.deepEqual(parsed.report!.totals, {
    cases: 0, answered: 0, confident: 0, withCitations: 0, avgLatencyMs: 0, avgChars: 0,
  });
});

test('a report that says it is a placeholder keeps that flag — and only true flags it', () => {
  const flagged = parseBenchmarkReport(report({ placeholder: true }));
  assert.equal(flagged.ok, true);
  assert.equal(flagged.report!.placeholder, true);
  assert.equal(parseBenchmarkReport(report()).report!.placeholder, undefined);
  // A string is not a claim: only the boolean survives validation.
  assert.equal(parseBenchmarkReport(report({ placeholder: 'yes' })).report!.placeholder, undefined);
});
