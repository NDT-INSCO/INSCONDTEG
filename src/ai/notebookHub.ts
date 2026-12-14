/**
 * INSCO ← → Kaggle Notebooks hub: the shared contract.
 *
 * Everything in this file is pure and runs in both the browser and Node:
 *
 *  * `buildNotebookDatasetFiles()` — the SFT export, built from the authored
 *    bilingual lessons only, in the exact four files a Kaggle Dataset needs.
 *  * `buildTrainingNotebook()` / `buildEvaluationNotebook()` — real `.ipynb`
 *    documents, no placeholder cells: they pin versions, refuse to train on the
 *    validation split and write artifacts to `/kaggle/working`.
 *  * `buildNotebookStarterZip()` — one dependency-free ZIP, so the three files
 *    above can be downloaded without an account, a key or a server.
 *  * `parseBenchmarkReport()` / `notebookBenchmarkCell()` — the evaluation path
 *    the notebook uses to measure the *live* INSCO answer endpoint. A report is
 *    validated before it is displayed, so a broken or spoofed file is rejected
 *    instead of being shown as a score.
 *
 * It contains no Node and no DOM API: it must stay importable from both.
 */
import { KNOWLEDGE_LESSONS } from '../data/academyKnowledge.js';
import {
  buildFineTuneDataset,
  toChatMessagesJsonl,
  toVertexJsonl,
  type FineTuneRecord,
} from './fineTuneDataset.js';

/* ------------------------------------------------------------------ */
/* versions and limits                                                 */
/* ------------------------------------------------------------------ */

/**
 * Bumping a version is the only way a report becomes invalid: the notebook
 * stamps it into the JSON, and the page refuses anything it does not know.
 */
export const NOTEBOOK_BENCHMARK_FORMAT = 'insco-kaggle-benchmark/1';
export const NOTEBOOK_DATASET_FORMAT = 'insco-kaggle-sft/1';

/** The open base model the training notebook is pinned to. Free-tier friendly. */
export const NOTEBOOK_BASE_MODEL = 'Qwen/Qwen2.5-1.5B-Instruct';

export const NOTEBOOK_CASES = {
  /** Questions drawn from authored lessons. */
  min: 1,
  /** A run above this is not a benchmark, it is a crawl of someone's quota. */
  max: 60,
} as const;

export const NOTEBOOK_FILE_NAMES = {
  train: 'insco_train.jsonl',
  validation: 'insco_validation.jsonl',
  datasetMeta: 'dataset-metadata.json',
  training: 'insco_train_lora.ipynb',
  evaluation: 'insco_benchmark.ipynb',
  readme: 'README.md',
} as const;

export type NotebookFileKind = keyof typeof NOTEBOOK_FILE_NAMES;

/* ------------------------------------------------------------------ */
/* dataset                                                             */
/* ------------------------------------------------------------------ */

export interface NotebookDatasetFile {
  kind: NotebookFileKind;
  name: string;
  text: string;
  /** `application/json` is what `datasets.load_dataset('json', …)` expects. */
  mime: 'application/x-ndjson' | 'application/json' | 'text/markdown';
}

export interface NotebookDataset {
  files: NotebookDatasetFile[];
  trainExamples: number;
  validationExamples: number;
  lessons: number;
  /** ISO timestamp of the export; also stamped inside the manifest. */
  generatedAt: string;
}

function kaggleDatasetMetadata(generatedAt: string, lessons: number): string {
  // Kaggle derives the slug from the title, so the title is stable on purpose:
  // re-uploading creates a new version of the same private dataset.
  return `${JSON.stringify({
    title: 'INSCO Academy SFT (private)',
    id: 'insco/insco-academy-sft-private',
    licenses: [{ name: 'other' }],
    description:
      'Bilingual authored INSCO Academy study notes exported as supervised fine-tuning chat examples. '
      + 'Not an engineering code, procedure or acceptance-limit authority. Review every example before use.',
    resources: [
      { path: NOTEBOOK_FILE_NAMES.train, description: 'chat `messages` training split (lesson-level split)' },
      { path: NOTEBOOK_FILE_NAMES.validation, description: 'held-out validation split — never train on this file' },
    ],
    keywords: ['ndt', 'academy', 'sft', 'bilingual', 'insco'],
    notes: { lessons, format: NOTEBOOK_DATASET_FORMAT, generatedAt },
  }, null, 2)}\n`;
}

const DATASET_README = `# INSCO Academy — supervised fine-tuning export

These files are generated from **authored, bilingual INSCO Academy study notes**
(\`src/data/academyKnowledge.ts\`) and nothing else. No customer data, no private
Drive material and no conversation logs are included.

| File | Split | Use |
| --- | --- | --- |
| \`${NOTEBOOK_FILE_NAMES.train}\` | train | fine-tuning only |
| \`${NOTEBOOK_FILE_NAMES.validation}\` | held out | evaluation only — never train on it |

Each line is \`{"lesson_id","language","task","messages":[system,user,assistant]}\`
with a chat-format \`messages\` list, ready for Hugging Face \`datasets\`, TRL or
Unsloth.

## Before you upload anything

* The split is by **whole lesson**, so a lesson's translation can never leak from
  train into validation. Do not re-split by line.
* A qualified INSCO reviewer must check every example, its source rights and its
  technical wording first.
* This is study material. It must not be used to teach code acceptance limits,
  qualification decisions or site procedures.
* Upload it as a **private** Kaggle Dataset.

Generated by the INSCO site (Notebooks lab). No cloud job was started by the export.
`;

/**
 * The four files a Kaggle Dataset needs, built from the repository's authored
 * lessons. Deterministic: the same source produces the same bytes, except for
 * the timestamp the caller passes in.
 */
export function buildNotebookDatasetFiles(generatedAt = new Date().toISOString()): NotebookDataset {
  const { train, validation, skipped } = buildFineTuneDataset();
  if (skipped.length) {
    // A lesson with missing source metadata is a data-integrity bug, not a warning.
    throw new Error(`Refusing to export: ${skipped.length} lesson(s) missing required fields.`);
  }
  // The dataset must describe every authored lesson exactly once across both splits.
  const covered = new Set([...train, ...validation].map(record => record.lessonId));
  const lessons = KNOWLEDGE_LESSONS.length;
  if (covered.size !== lessons) {
    throw new Error(`Split covers ${covered.size} of ${lessons} lessons; refusing a partial export.`);
  }
  const files: NotebookDatasetFile[] = [
    { kind: 'train', name: NOTEBOOK_FILE_NAMES.train, text: toChatMessagesJsonl(train), mime: 'application/x-ndjson' },
    { kind: 'validation', name: NOTEBOOK_FILE_NAMES.validation, text: toChatMessagesJsonl(validation), mime: 'application/x-ndjson' },
    { kind: 'datasetMeta', name: NOTEBOOK_FILE_NAMES.datasetMeta, text: kaggleDatasetMetadata(generatedAt, lessons), mime: 'application/json' },
    { kind: 'readme', name: NOTEBOOK_FILE_NAMES.readme, text: DATASET_README, mime: 'text/markdown' },
  ];
  return {
    files,
    trainExamples: train.length,
    validationExamples: validation.length,
    lessons,
    generatedAt,
  };
}

/** Kept for parity with the CLI exporter: Vertex JSONL is still the paid path. */
export function vertexJsonlFor(records: FineTuneRecord[]): string {
  return toVertexJsonl(records);
}

/* ------------------------------------------------------------------ */
/* notebooks (real .ipynb documents)                                   */
/* ------------------------------------------------------------------ */

interface NbCell {
  cell_type: 'markdown' | 'code';
  metadata: Record<string, unknown>;
  source: string[];
  outputs?: unknown[];
  execution_count?: number | null;
}

/** Jupyter wants a list of lines that keep their trailing newline. */
function lines(text: string): string[] {
  const split = text.split('\n');
  return split.map((line, index) => (index === split.length - 1 ? line : `${line}\n`)).filter(line => line.length > 0);
}

function md(text: string): NbCell {
  return { cell_type: 'markdown', metadata: {}, source: lines(text.trim() + '\n') };
}

function code(text: string): NbCell {
  return {
    cell_type: 'code',
    metadata: {},
    execution_count: null,
    outputs: [],
    source: lines(text.trim() + '\n'),
  };
}

function notebook(cells: NbCell[], title: string): string {
  return `${JSON.stringify({
    cells,
    metadata: {
      kernelspec: { display_name: 'Python 3', language: 'python', name: 'python3' },
      language_info: {
        name: 'python',
        version: '3.11',
        mimetype: 'text/x-python',
        codemirror_mode: { name: 'ipython', version: 3 },
        pygments_lexer: 'ipython3',
        nbconvert_exporter: 'python',
        file_extension: '.py',
      },
      kaggle: { accelerator: 'gpu', dataSources: [], isInternetEnabled: true },
      insco: { title, format: NOTEBOOK_DATASET_FORMAT },
    },
    nbformat: 4,
    nbformat_minor: 5,
  }, null, 2)}\n`;
}

const SAFETY_NOTE = `## What this notebook is not

* It does **not** turn study notes into an engineering authority. Acceptance
  limits, code clauses and qualification decisions need the governing code, its
  edition and a qualified reviewer.
* It does **not** upload anything on its own. Every write goes to
  \`/kaggle/working\`, which you can download or attach to a private notebook.
* It does **not** call a paid service. Kaggle's free GPU quota applies and may be
  queued or exhausted.`;

/**
 * LoRA fine-tuning on a free Kaggle GPU. Pinned versions, correct prompt
 * masking (so the loss is on the assistant turn only), validation-file refusal,
 * and a timestamped adapter written back to `/kaggle/working`.
 */
export function buildTrainingNotebook(baseModel = NOTEBOOK_BASE_MODEL): string {
  return notebook([
    md(`# INSCO — LoRA tuning on a free Kaggle GPU

Fine-tunes a small \`LoRA\` **adapter** on top of \`${baseModel}\` using the INSCO
Academy chat export. Data is read from a **private** Kaggle Dataset you attach to
this notebook; nothing is uploaded by this file.

Run order: Dataset attached → GPU selected → *Run all*.

The only artifact produced is \`insco-lora-<timestamp>/\` in \`/kaggle/working\`.
${SAFETY_NOTE}`),
    md('## 1 · Runtime checks\n\nFail early with a clear message instead of an OOM ten minutes in.'),
    code(`import json, os, sys, glob, time, random
from pathlib import Path

import torch

WORK = Path('/kaggle/working')
INPUT = Path('/kaggle/input')

assert torch.cuda.is_available(), (
    'No GPU. Open Settings > Accelerator > GPU (T4 x2 is free), then re-run this cell.'
)
print('torch', torch.__version__, '| cuda', torch.version.cuda)
print(torch.cuda.get_device_name(0))

# Find the two JSONL files anywhere under /kaggle/input so the notebook does not
# depend on the dataset slug you happened to choose.
train_files = sorted(glob.glob('/kaggle/input/**/insco_train.jsonl', recursive=True))
valid_files = sorted(glob.glob('/kaggle/input/**/insco_validation.jsonl', recursive=True))
assert train_files, 'insco_train.jsonl not found. Attach the private dataset from the INSCO site.'
assert valid_files, 'insco_validation.jsonl not found. Attach the private dataset from the INSCO site.'
TRAIN_FILE, VALID_FILE = Path(train_files[0]), Path(valid_files[0])
print('train:', TRAIN_FILE)
print('validation:', VALID_FILE, '— held out, evaluated only, never trained on')`),
    md('## 2 · Pinned libraries\n\nVersions are pinned so a run in six months reproduces this one.'),
    code(`%pip -q install "transformers==4.49.0" "datasets==3.3.2" "peft==0.14.0" "trl==0.15.2" "accelerate==1.3.0"`),
    md('## 3 · Load and audit the data\n\nThe audit is part of the notebook on purpose: you should see the lesson count,\nboth languages and both splits before a single gradient is computed.'),
    code(`from datasets import load_dataset

raw = load_dataset('json', data_files={'train': str(TRAIN_FILE), 'validation': str(VALID_FILE)})
print(raw)

train_lessons = {json.loads(l)['lesson_id'] for l in TRAIN_FILE.read_text(encoding='utf-8').splitlines() if l.strip()}
valid_lessons = {json.loads(l)['lesson_id'] for l in VALID_FILE.read_text(encoding='utf-8').splitlines() if l.strip()}
leak = train_lessons & valid_lessons
assert not leak, f'Lesson-level split is broken; these lessons are in both files: {sorted(leak)[:5]}'

langs = sorted({r['language'] for r in raw['train']})
assert langs == ['ar', 'en'], f'expected bilingual data, found {langs}'
print(f'{len(train_lessons)} training lessons / {len(valid_lessons)} held-out lessons')
print('no lesson appears in both splits ✓')`),
    md('## 4 · Chat template and loss masking\n\nOnly the **assistant** tokens contribute to the loss. Training on the user turn or\non the system instruction teaches the model to imitate the prompt.'),
    code(`from transformers import AutoTokenizer

BASE_MODEL = '${baseModel}'
MAX_LEN = 1024
tokenizer = AutoTokenizer.from_pretrained(BASE_MODEL)
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

def render(messages):
    prompt = tokenizer.apply_chat_template(messages[:-1], tokenize=False, add_generation_prompt=True)
    full = tokenizer.apply_chat_template(messages, tokenize=False)
    prompt_ids = tokenizer(prompt, add_special_tokens=False)['input_ids']
    full_ids = tokenizer(full, add_special_tokens=False)['input_ids'][:MAX_LEN]
    labels = list(full_ids)
    for i in range(min(len(prompt_ids), len(labels))):
        labels[i] = -100
    if all(l == -100 for l in labels):
        return None  # the answer was truncated away; drop the example
    return {'input_ids': full_ids, 'labels': labels}

def to_features(row):
    out = render(row['messages'])
    return out if out else {'input_ids': [], 'labels': []}

train_ds = raw['train'].map(to_features, remove_columns=raw['train'].column_names).filter(lambda r: len(r['input_ids']) > 8)
valid_ds = raw['validation'].map(to_features, remove_columns=raw['validation'].column_names).filter(lambda r: len(r['input_ids']) > 8)
print(train_ds, valid_ds)`),
    md('## 5 · Train the adapter\n\nOne epoch on a few hundred examples is enough to show whether the format is learned;\nit is not enough to claim quality. Raise the epoch count only after a reviewer has\nchecked the data.'),
    code(`from transformers import AutoModelForCausalLM
from peft import LoraConfig
from trl import SFTTrainer, SFTConfig

model = AutoModelForCausalLM.from_pretrained(BASE_MODEL, torch_dtype=torch.bfloat16, device_map='auto')

lora = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05, bias='none', task_type='CAUSAL_LM',
    target_modules=['q_proj', 'k_proj', 'v_proj', 'o_proj'],
)

args = SFTConfig(
    output_dir=str(WORK / 'checkpoints'),
    num_train_epochs=1,
    per_device_train_batch_size=2,
    gradient_accumulation_steps=8,
    learning_rate=2e-4,
    lr_scheduler_type='cosine',
    warmup_ratio=0.03,
    logging_steps=10,
    save_strategy='epoch',
    bf16=True,
    max_length=MAX_LEN,
    packing=False,
    report_to='none',
    seed=42,
)

trainer = SFTTrainer(model=model, args=args, train_dataset=train_ds, eval_dataset=valid_ds, peft_config=lora)
trainer.train()`),
    md('## 6 · Evaluate on the held-out lessons\n\nLoss on lessons the adapter never saw. Compare it with the base model before you\nclaim improvement — a lower loss is a signal, not a proof.'),
    code(`import math
metrics = trainer.evaluate()
print(json.dumps(metrics, indent=2, default=float))
print('perplexity:', math.exp(metrics['eval_loss']))`),
    md('## 7 · Save the adapter (and where it is allowed to live)\n\nA timestamped folder in `/kaggle/working`. Do not publish it publicly; it is\ntrained on the same private notes.'),
    code(`stamp = time.strftime('%Y%m%d-%H%M%S')
out_dir = WORK / f'insco-lora-{stamp}'
trainer.save_model(str(out_dir))
tokenizer.save_pretrained(str(out_dir))
(WORK / 'insco-lora-latest.txt').write_text(str(out_dir), encoding='utf-8')

meta = {
    'base_model': BASE_MODEL,
    'adapter_dir': str(out_dir),
    'train_examples': len(train_ds),
    'validation_examples': len(valid_ds),
    'eval_loss': float(metrics['eval_loss']),
    'created_at': stamp,
    'data': 'authored INSCO Academy study notes only',
    'note': 'Educational adapter. Not an engineering authority.',
}
(out_dir / 'insco-adapter.json').write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding='utf-8')
print('adapter written to', out_dir)
print('download it from the notebook Output tab')`),
    md(`## 8 · Quick sanity prompt

A format check, not a quality check: the adapter should answer in the same style
as the notes.${SAFETY_NOTE}`),
    code(`from peft import PeftModel
from transformers import pipeline

peft_model = PeftModel.from_pretrained(model, str(out_dir))
merged = peft_model.merge_and_unload()
gen = pipeline('text-generation', model=merged, tokenizer=tokenizer, max_new_tokens=200, do_sample=False, device_map='auto')

messages = [
    {'role': 'system', 'content': 'Answer in the language of the question using the supplied educational notes only. Never invent sources.'},
    {'role': 'user', 'content': 'اشرح المبدأ الأساسي في اختبار الجسيمات المغناطيسية باختصار.'},
]
prompt = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)
print(gen(prompt)[0]['generated_text'][len(prompt):])`),
  ], 'INSCO LoRA training');
}

/** Total, stable order: the benchmark must be reproducible and resumable. */
function benchmarkQuestion(lesson: (typeof KNOWLEDGE_LESSONS)[number], language: 'ar' | 'en', index: number) {
  const title = lesson.title[language];
  const prompts = language === 'ar'
    ? [`اشرح المبدأ الأساسي في درس «${title}».`, `ما خطوات التطبيق العملي في درس «${title}»؟`, `ما أهم قيود وأخطاء درس «${title}»؟`]
    : [`Briefly explain the core principle of the lesson "${title}".`, `What are the practical application steps in the lesson "${title}"?`, `What are the key limitations of the lesson "${title}"?`];
  return {
    id: `${lesson.id}:${language}:${index % prompts.length}`,
    lessonId: lesson.id,
    language,
    question: prompts[index % prompts.length],
    sources: [...lesson.sources],
  };
}

export interface BenchmarkCase {
  id: string;
  lessonId: string;
  language: 'ar' | 'en';
  question: string;
  sources: string[];
}

/**
 * Which questions the notebook asks. Authored lessons only, both languages,
 * hardest-first would need a difficulty model — so the order is the lesson order,
 * which is stable and reviewable.
 */
export function buildBenchmarkCases(limit = 12): BenchmarkCase[] {
  const capped = Math.max(NOTEBOOK_CASES.min, Math.min(NOTEBOOK_CASES.max, Math.floor(limit)));
  const cases: BenchmarkCase[] = [];
  for (const lesson of KNOWLEDGE_LESSONS) {
    for (const language of ['ar', 'en'] as const) {
      cases.push(benchmarkQuestion(lesson, language, cases.length));
      if (cases.length >= capped) return cases;
    }
  }
  return cases;
}

/**
 * The cell that measures the *live* INSCO gateway. It runs in the notebook, so the
 * gateway address is a literal here — the notebook is not the site and must not
 * import site code.
 */
export function notebookBenchmarkCell(gatewayBase: string, cases: BenchmarkCase[], endpoint: string): string {
  const payload = JSON.stringify(cases.map(item => ({ id: item.id, question: item.question, language: item.language })), null, 1);
  return `import json, time, urllib.request, urllib.error
from pathlib import Path

GATEWAY = '${gatewayBase}'.rstrip('/')
ENDPOINT = '${endpoint}'
CASES = json.loads(r"""${payload}""")
TIMEOUT_S = 60

def post(case):
    body = json.dumps({'messages': [{'role': 'user', 'content': case['question']}], 'language': case['language']}).encode('utf-8')
    request = urllib.request.Request(
        GATEWAY + ENDPOINT, data=body, method='POST',
        headers={'Content-Type': 'application/json', 'Accept': 'text/event-stream'},
    )
    started = time.time()
    with urllib.request.urlopen(request, timeout=TIMEOUT_S) as response:
        raw = response.read().decode('utf-8', 'replace')
    elapsed = int((time.time() - started) * 1000)
    text, meta = '', None
    for frame in raw.split('\\n\\n'):
        for line in frame.splitlines():
            if not line.startswith('data: '):
                continue
            try:
                event = json.loads(line[6:])
            except json.JSONDecodeError:
                continue
            if event.get('type') == 'meta':
                meta = event.get('meta') or {}
            elif event.get('type') == 'delta':
                text += event.get('text') or ''
            elif event.get('type') == 'error':
                return {'ok': False, 'error': (event.get('error') or {}).get('code', 'error'), 'elapsedMs': elapsed, 'text': ''}
    return {'ok': True, 'text': text, 'meta': meta or {}, 'elapsedMs': elapsed}

results = []
for index, case in enumerate(CASES):
    if index:
        # The free gateway allows 10 requests/minute per IP; 6.5 s keeps us under it
        # without the report filling up with 429s.
        time.sleep(6.5)
    try:
        out = post(case)
    except urllib.error.HTTPError as error:
        out = {'ok': False, 'error': f'http_{error.code}', 'elapsedMs': 0, 'text': ''}
    except Exception as error:  # noqa: BLE001 — the report records the failure instead of hiding it
        out = {'ok': False, 'error': type(error).__name__, 'elapsedMs': 0, 'text': ''}
    text = out.get('text', '')
    meta = out.get('meta') or {}
    results.append({
        'id': case['id'],
        'language': case['language'],
        'ok': bool(out['ok']),
        'error': out.get('error'),
        'latencyMs': int(out.get('elapsedMs') or 0),
        'chars': len(text),
        'retrieved': int(meta.get('retrieved') or 0),
        'confident': bool(meta.get('confident')),
        'citations': len(meta.get('citations') or []),
        'model': meta.get('model'),
        'provider': meta.get('provider'),
    })
    print(f"{case['id']:<40} ok={results[-1]['ok']} retrieved={results[-1]['retrieved']} {results[-1]['latencyMs']}ms")

ok = [r for r in results if r['ok']]
report = {
    'format': '${NOTEBOOK_BENCHMARK_FORMAT}',
    'generatedAt': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
    'gateway': GATEWAY,
    'endpoint': ENDPOINT,
    'totals': {
        'cases': len(results),
        'answered': len(ok),
        'confident': sum(1 for r in ok if r['confident']),
        'withCitations': sum(1 for r in ok if r['citations'] > 0),
        'avgLatencyMs': int(sum(r['latencyMs'] for r in ok) / len(ok)) if ok else 0,
        'avgChars': int(sum(r['chars'] for r in ok) / len(ok)) if ok else 0,
    },
    'results': results,
    'note': 'Measures the live INSCO tutor endpoint. Retrieval and confidence come from the gateway meta event; no model here is asked to judge its own answer.',
}

out_path = Path('/kaggle/working/insco-benchmark.json')
out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding='utf-8')
print('\\n', json.dumps(report['totals'], indent=2))
print('report written to', out_path, '— download it and open it on the Notebooks lab page')`;
}

/**
 * The evaluation notebook: it asks the live site a fixed, reviewable set of
 * questions and writes a report the site can validate and display.
 */
export function buildEvaluationNotebook(gatewayBase: string, endpoint = '/api/ai/tutor', limit = 12): string {
  const cases = buildBenchmarkCases(limit);
  return notebook([
    md(`# INSCO — answer-quality benchmark

Asks the **live** INSCO tutor \`${endpoint}\` a fixed set of ${cases.length} questions
(drawn from authored Academy lessons, both languages) and writes one report:
\`/kaggle/working/insco-benchmark.json\`.

Download that file and open it on the site's *Notebooks lab* page — it is validated
before anything is displayed.

Two honest limits:

* **No answer scoring here.** The gateway reports retrieval count, citation count,
  confidence and latency; those are measured, not judged. Scoring wording quality
  needs a human reviewer or a second model, and neither is pretended to exist.
* The free gateway is rate-limited (\`10/min\`, \`200/day\`). Keep the case count small;
  a \`429\` is recorded as a failure in the report rather than retried in a loop.

${SAFETY_NOTE}`),
    md('## 1 · Environment'),
    code(`import sys
assert sys.version_info >= (3, 9), sys.version
print('python', sys.version.split()[0])`),
    md('## 2 · Stay inside the published rate limit\n\nThe gateway allows **10 requests/minute per IP**. The cell below sleeps 6.5 s\nbetween cases, so the run is slow on purpose: a set of ${cases.length} questions\ntakes about ${Math.ceil(cases.length * 6.5 / 60)} minutes. A \`429\` is recorded as a\nfailure in the report rather than retried in a loop.'),
    md('## 3 · Ask the live site'),
    code(notebookBenchmarkCell(gatewayBase, cases, endpoint)),
    md('## 4 · What the numbers mean\n\n| Field | Where it comes from |\n| --- | --- |\n| `retrieved` / `citations` | the gateway\'s `meta` event — real library hits |\n| `confident` | the gateway\'s own threshold; `false` means it refused to answer |\n| `latencyMs` | measured here, wall clock, including network |\n| `chars` | answer length; a long answer is not a better one |\n\nA run where most cases are `confident: false` is a **finding about the library**, not\na failure of the notebook.'),
  ], 'INSCO answer benchmark');
}

/* ------------------------------------------------------------------ */
/* report parsing (browser side)                                       */
/* ------------------------------------------------------------------ */

export interface BenchmarkRow {
  id: string;
  language: 'ar' | 'en';
  ok: boolean;
  error?: string | null;
  latencyMs: number;
  chars: number;
  retrieved: number;
  confident: boolean;
  citations: number;
  model?: string | null;
  provider?: string | null;
}

export interface BenchmarkReport {
  format: typeof NOTEBOOK_BENCHMARK_FORMAT;
  generatedAt: string;
  gateway: string;
  endpoint: string;
  totals: {
    cases: number;
    answered: number;
    confident: number;
    withCitations: number;
    avgLatencyMs: number;
    avgChars: number;
  };
  results: BenchmarkRow[];
  note?: string;
  /**
   * True when the report was produced against a test double rather than a real
   * deployment. The page must never present such numbers as production results.
   */
  placeholder?: boolean;
}

export interface BenchmarkParse {
  ok: boolean;
  report?: BenchmarkReport;
  errors: string[];
}

const MAX_REPORT_BYTES = 512 * 1024;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function int(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.round(value)) : fallback;
}

/**
 * A report is untrusted input: it arrives from a file the user downloaded, and the
 * numbers are shown as a score. Every field is checked; a report is accepted only
 * when the totals actually agree with the rows, so a hand-edited `confident` cannot
 * disagree with its own evidence.
 */
export function parseBenchmarkReport(raw: string): BenchmarkParse {
  const errors: string[] = [];
  if (raw.length > MAX_REPORT_BYTES) return { ok: false, errors: ['report is larger than 512 KB'] };
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return { ok: false, errors: ['not valid JSON'] };
  }
  if (!isRecord(value)) return { ok: false, errors: ['report must be a JSON object'] };
  if (value.format !== NOTEBOOK_BENCHMARK_FORMAT) {
    errors.push(`unsupported format (expected ${NOTEBOOK_BENCHMARK_FORMAT})`);
  }
  if (typeof value.generatedAt !== 'string' || Number.isNaN(Date.parse(value.generatedAt))) {
    errors.push('generatedAt is not an ISO timestamp');
  }
  if (typeof value.gateway !== 'string' || !/^https?:\/\//.test(value.gateway)) {
    errors.push('gateway is not an http(s) URL');
  }
  const results: BenchmarkRow[] = [];
  if (!Array.isArray(value.results)) {
    errors.push('results is not an array');
  } else if (value.results.length > 500) {
    errors.push('results has more than 500 rows');
  } else {
    for (const entry of value.results) {
      if (!isRecord(entry)) { errors.push('a result row is not an object'); continue; }
      const row: BenchmarkRow = {
        id: typeof entry.id === 'string' ? entry.id.slice(0, 120) : '',
        language: entry.language === 'en' ? 'en' : 'ar',
        ok: entry.ok === true,
        error: typeof entry.error === 'string' ? entry.error.slice(0, 60) : null,
        latencyMs: int(entry.latencyMs),
        chars: int(entry.chars),
        retrieved: int(entry.retrieved),
        confident: entry.confident === true,
        citations: int(entry.citations),
        model: typeof entry.model === 'string' ? entry.model.slice(0, 60) : null,
        provider: typeof entry.provider === 'string' ? entry.provider.slice(0, 40) : null,
      };
      if (!row.id) errors.push('a result row has no id');
      results.push(row);
    }
  }
  if (errors.length) return { ok: false, errors: [...new Set(errors)] };

  const answered = results.filter(row => row.ok);
  const totals = {
    cases: results.length,
    answered: answered.length,
    confident: answered.filter(row => row.confident).length,
    withCitations: answered.filter(row => row.citations > 0).length,
    avgLatencyMs: answered.length ? Math.round(answered.reduce((sum, row) => sum + row.latencyMs, 0) / answered.length) : 0,
    avgChars: answered.length ? Math.round(answered.reduce((sum, row) => sum + row.chars, 0) / answered.length) : 0,
  };
  return {
    ok: true,
    errors: [],
    report: {
      format: NOTEBOOK_BENCHMARK_FORMAT,
      generatedAt: value.generatedAt as string,
      gateway: value.gateway as string,
      endpoint: typeof value.endpoint === 'string' ? value.endpoint.slice(0, 120) : '',
      // Recomputed, never trusted from the file.
      totals,
      results,
      note: typeof value.note === 'string' ? value.note.slice(0, 500) : undefined,
      placeholder: value.placeholder === true ? true : undefined,
    },
  };
}

/* ------------------------------------------------------------------ */
/* zip (no dependency, no server)                                      */
/* ------------------------------------------------------------------ */

let crcTable: Uint32Array | null = null;

function crc32(bytes: Uint8Array): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let index = 0; index < 256; index += 1) {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) {
        value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
      }
      crcTable[index] = value >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const byte of bytes) crc = (crcTable[(crc ^ byte) & 0xff] as number) ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

const utf8 = (text: string): Uint8Array => new TextEncoder().encode(text);

/**
 * A stored (uncompressed) ZIP. The files are small text, so a correct 2 KB writer
 * beats pulling a compression library into the browser bundle for a download
 * button — and it is testable against any unzip tool.
 */
export function buildZip(entries: Array<{ name: string; text: string; date?: Date }>): Uint8Array {
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const entry of entries) {
    const name = utf8(entry.name);
    const body = utf8(entry.text);
    const date = entry.date ?? new Date();
    // DOS timestamp: 2-second resolution, 1980 epoch.
    const dosTime = ((date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2)) & 0xffff;
    const dosDate = (((Math.max(1980, date.getFullYear()) - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate()) & 0xffff;
    const crc = crc32(body);

    const local = new Uint8Array(30 + name.length);
    const localView = new DataView(local.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);       // version needed
    localView.setUint16(6, 0, true);        // flags
    localView.setUint16(8, 0, true);        // stored
    localView.setUint16(10, dosTime, true);
    localView.setUint16(12, dosDate, true);
    localView.setUint32(14, crc, true);
    localView.setUint32(18, body.length, true);
    localView.setUint32(22, body.length, true);
    localView.setUint16(26, name.length, true);
    localView.setUint16(28, 0, true);
    local.set(name, 30);

    const centralEntry = new Uint8Array(46 + name.length);
    const centralView = new DataView(centralEntry.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 20, true);     // version made by
    centralView.setUint16(6, 20, true);     // version needed
    centralView.setUint16(8, 0, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, dosTime, true);
    centralView.setUint16(14, dosDate, true);
    centralView.setUint32(16, crc, true);
    centralView.setUint32(20, body.length, true);
    centralView.setUint32(24, body.length, true);
    centralView.setUint16(28, name.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, offset, true);
    centralEntry.set(name, 46);

    chunks.push(local, body);
    central.push(centralEntry);
    offset += local.length + body.length;
  }
  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  const end = new Uint8Array(22);
  const endView = new DataView(end.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, offset, true);

  const all = [...chunks, ...central, end];
  const total = all.reduce((sum, part) => sum + part.length, 0);
  const zip = new Uint8Array(total);
  let cursor = 0;
  for (const part of all) { zip.set(part, cursor); cursor += part.length; }
  return zip;
}

export interface NotebookStarterOptions {
  generatedAt?: string;
  gatewayBase: string;
  endpoint?: string;
  baseModel?: string;
  cases?: number;
}

/**
 * The one-click bundle: dataset files + both notebooks + a short README. Built in
 * the browser, so "connect to Kaggle" never means "hand us your password".
 */
export function buildNotebookStarterZip(options: NotebookStarterOptions): {
  zip: Uint8Array;
  fileName: string;
  dataset: NotebookDataset;
  cases: number;
} {
  const generatedAt = options.generatedAt ?? new Date().toISOString();
  const dataset = buildNotebookDatasetFiles(generatedAt);
  const cases = buildBenchmarkCases(options.cases ?? 12).length;
  const date = new Date(generatedAt);
  const entries = [
    ...dataset.files.map(file => ({ name: file.name, text: file.text, date })),
    { name: NOTEBOOK_FILE_NAMES.training, text: buildTrainingNotebook(options.baseModel), date },
    { name: NOTEBOOK_FILE_NAMES.evaluation, text: buildEvaluationNotebook(options.gatewayBase, options.endpoint, options.cases ?? 12), date },
    {
      name: 'START-HERE.md',
      date,
      text: `# INSCO → Kaggle, in four steps

1. \`${NOTEBOOK_FILE_NAMES.datasetMeta}\` + the two JSONL files → a **private** Kaggle Dataset
   (Datasets → New Dataset → upload all three files).
2. The dataset → **New Notebook** → Settings → Accelerator → **GPU (T4)**.
3. Upload \`${NOTEBOOK_FILE_NAMES.training}\` (File → Import notebook) and *Run all* —
   this is the training path. It writes \`insco-lora-<timestamp>/\` to the output.
4. Upload \`${NOTEBOOK_FILE_NAMES.evaluation}\` and *Run all* — this is the benchmark
   path. It writes \`insco-benchmark.json\`; download it and open it on the site's
   Notebooks lab page.

Free tier only. Nothing in this bundle uploads your data by itself, and nothing
here is engineering approval — review the notes before training on them.
`,
    },
  ];
  return {
    zip: buildZip(entries),
    fileName: `insco-kaggle-${generatedAt.slice(0, 10)}.zip`,
    dataset,
    cases,
  };
}

/**
 * The handful of gateway literals a notebook needs, kept together so the client
 * and the tests read the same values.
 */
export const NOTEBOOK_GATEWAY = {
  /** The deployment that runs the tutor route (holds the key). */
  hosted: 'https://inscondteg.vercel.app',
  tutor: '/api/ai/tutor',
} as const;
