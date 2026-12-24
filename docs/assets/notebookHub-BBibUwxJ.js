import { w as createLucideIcon } from "./academy-academic-gei_EsxR.js";
import { d as KNOWLEDGE_LESSONS, u as ACADEMY_SOURCES } from "./academy-library-BQk5WAp-.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookOpenCheck = createLucideIcon("book-open-check", [
	["path", {
		d: "M12 21V7",
		key: "gj6g52"
	}],
	["path", {
		d: "m16 12 2 2 4-4",
		key: "mdajum"
	}],
	["path", {
		d: "M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3",
		key: "8arnkb"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BrainCircuit = createLucideIcon("brain-circuit", [
	["path", {
		d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
		key: "l5xja"
	}],
	["path", {
		d: "M9 13a4.5 4.5 0 0 0 3-4",
		key: "10igwf"
	}],
	["path", {
		d: "M6.003 5.125A3 3 0 0 0 6.401 6.5",
		key: "105sqy"
	}],
	["path", {
		d: "M3.477 10.896a4 4 0 0 1 .585-.396",
		key: "ql3yin"
	}],
	["path", {
		d: "M6 18a4 4 0 0 1-1.967-.516",
		key: "2e4loj"
	}],
	["path", {
		d: "M12 13h4",
		key: "1ku699"
	}],
	["path", {
		d: "M12 18h6a2 2 0 0 1 2 2v1",
		key: "105ag5"
	}],
	["path", {
		d: "M12 8h8",
		key: "1lhi5i"
	}],
	["path", {
		d: "M16 8V5a2 2 0 0 1 2-2",
		key: "u6izg6"
	}],
	["circle", {
		cx: "16",
		cy: "13",
		r: ".5",
		key: "ry7gng"
	}],
	["circle", {
		cx: "18",
		cy: "3",
		r: ".5",
		key: "1aiba7"
	}],
	["circle", {
		cx: "20",
		cy: "21",
		r: ".5",
		key: "yhc1fs"
	}],
	["circle", {
		cx: "20",
		cy: "8",
		r: ".5",
		key: "1e43v0"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LockKeyhole = createLucideIcon("lock-keyhole", [
	["circle", {
		cx: "12",
		cy: "16",
		r: "1",
		key: "1au0dj"
	}],
	["rect", {
		x: "3",
		y: "10",
		width: "18",
		height: "12",
		rx: "2",
		key: "6s8ecr"
	}],
	["path", {
		d: "M7 10V7a5 5 0 0 1 10 0v3",
		key: "1pqi11"
	}]
]);
//#endregion
//#region src/ai/fineTuneDataset.ts
var INSTRUCTIONS = {
	ar: [
		"أجب بلغة السؤال، مباشرة وبوضوح، وبالاعتماد على الملاحظات التعليمية المرفقة فقط.",
		"هذه ملاحظات تعليمية من INSCO وليست نص كود أو إجراء مشروع معتمداً. لا تستنتج منها حدود قبول حالية أو أرقام بنود أو متطلبات إلزامية غير مذكورة.",
		"إذا سأل المستخدم عن قبول/رفض أو قيمة كودية أو إصدار نافذ، اطلب الكود والإصدار والإجراء الحاكم أو تحقّق من مصدر رسمي قبل الجزم. لا تختلق مصادر أو روابط أو أرقاماً.",
		"ميّز بين المبدأ التعليمي والقرار الهندسي للموقع، ولا تعرض التفكير الداخلي الخاص. استخدم إجابة موجزة منظمة."
	].join("\n"),
	en: [
		"Answer in the language of the question, directly and clearly, using only the supplied educational notes.",
		"These are INSCO study notes, not an approved code text or project procedure. Do not infer current acceptance limits, clause numbers, or mandatory requirements that are not explicitly supplied.",
		"For accept/reject decisions, code values, or effective editions, ask for the governing code, edition, and procedure or verify an official source before asserting. Never invent sources, URLs, or numbers.",
		"Separate educational principles from site engineering decisions, do not expose private reasoning, and keep the answer concise and structured."
	].join("\n")
};
var n = (lesson, lang) => ({
	title: lesson.title[lang],
	summary: lesson.summary[lang],
	principle: lesson.sections[0]?.body[lang] ?? "",
	practice: lesson.sections[1]?.body[lang] ?? "",
	limitations: lesson.sections[2]?.body[lang] ?? "",
	question: lesson.question[lang],
	options: lesson.options.map((option) => option[lang]),
	answer: lesson.answer,
	explanation: lesson.explanation[lang],
	example: lesson.example[lang]
});
function sourceLabel(ids) {
	const sources = new Map(ACADEMY_SOURCES.map((source) => [source.id, source]));
	return ids.map((id) => {
		const source = sources.get(id);
		if (!source) throw new Error(`Unknown academy source "${id}" in AI training lesson.`);
		return `${source.publisher}: ${source.title} (${id})`;
	}).join("; ");
}
var SHA256_K = new Uint32Array([
	1116352408,
	1899447441,
	3049323471,
	3921009573,
	961987163,
	1508970993,
	2453635748,
	2870763221,
	3624381080,
	310598401,
	607225278,
	1426881987,
	1925078388,
	2162078206,
	2614888103,
	3248222580,
	3835390401,
	4022224774,
	264347078,
	604807628,
	770255983,
	1249150122,
	1555081692,
	1996064986,
	2554220882,
	2821834349,
	2952996808,
	3210313671,
	3336571891,
	3584528711,
	113926993,
	338241895,
	666307205,
	773529912,
	1294757372,
	1396182291,
	1695183700,
	1986661051,
	2177026350,
	2456956037,
	2730485921,
	2820302411,
	3259730800,
	3345764771,
	3516065817,
	3600352804,
	4094571909,
	275423344,
	430227734,
	506948616,
	659060556,
	883997877,
	958139571,
	1322822218,
	1537002063,
	1747873779,
	1955562222,
	2024104815,
	2227730452,
	2361852424,
	2428436474,
	2756734187,
	3204031479,
	3329325298
]);
function rotr(value, bits) {
	return value >>> bits | value << 32 - bits;
}
function sha256FirstWord(input) {
	const bytes = new TextEncoder().encode(input);
	const bitLenHi = Math.floor(bytes.length * 8 / 4294967296);
	const bitLenLo = bytes.length * 8 >>> 0;
	const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
	const padded = new Uint8Array(paddedLen);
	padded.set(bytes);
	padded[bytes.length] = 128;
	const view = new DataView(padded.buffer);
	view.setUint32(paddedLen - 8, bitLenHi, false);
	view.setUint32(paddedLen - 4, bitLenLo, false);
	let h0 = 1779033703;
	let h1 = 3144134277;
	let h2 = 1013904242;
	let h3 = 2773480762;
	let h4 = 1359893119;
	let h5 = 2600822924;
	let h6 = 528734635;
	let h7 = 1541459225;
	const w = /* @__PURE__ */ new Uint32Array(64);
	for (let offset = 0; offset < paddedLen; offset += 64) {
		for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
		for (let i = 16; i < 64; i++) {
			const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
			const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
			w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
		}
		let a = h0;
		let b = h1;
		let c = h2;
		let d = h3;
		let e = h4;
		let f = h5;
		let g = h6;
		let h = h7;
		for (let i = 0; i < 64; i++) {
			const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
			const ch = e & f ^ ~e & g;
			const temp1 = h + S1 + ch + SHA256_K[i] + w[i] >>> 0;
			const temp2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + (a & b ^ a & c ^ b & c) >>> 0;
			h = g;
			g = f;
			f = e;
			e = d + temp1 >>> 0;
			d = c;
			c = b;
			b = a;
			a = temp1 + temp2 >>> 0;
		}
		h0 = h0 + a >>> 0;
		h1 = h1 + b >>> 0;
		h2 = h2 + c >>> 0;
		h3 = h3 + d >>> 0;
		h4 = h4 + e >>> 0;
		h5 = h5 + f >>> 0;
		h6 = h6 + g >>> 0;
		h7 = h7 + h >>> 0;
	}
	return h0 >>> 0;
}
function lessonBucket(id) {
	return sha256FirstWord(id) % 5;
}
function makeRecord(lesson, language, task, reference, prompt, target) {
	const context = [
		`INSCO lesson: ${n(lesson, language).title} [${lesson.id}]`,
		`Study-note source metadata: ${sourceLabel(lesson.sources)}`,
		reference
	].join("\n");
	const userText = `${language === "ar" ? "ملاحظات مرجعية تعليمية:" : "Educational reference notes:"}\n${context}\n\n${prompt}`;
	return {
		lessonId: lesson.id,
		language,
		task,
		sources: [...lesson.sources],
		example: {
			systemInstruction: {
				role: "system",
				parts: [{ text: INSTRUCTIONS[language] }]
			},
			contents: [{
				role: "user",
				parts: [{ text: userText }]
			}, {
				role: "model",
				parts: [{ text: target }]
			}]
		}
	};
}
function recordsForLesson(lesson, language) {
	const d = n(lesson, language);
	const isAr = language === "ar";
	const correctAnswer = d.options[d.answer];
	if (!correctAnswer || !d.explanation || !d.principle || !d.practice || !d.limitations) return [];
	const label = (name, value) => `${name}: ${value}`;
	return [
		makeRecord(lesson, language, "quiz", [
			label(isAr ? "الملخص" : "Summary", d.summary),
			label(isAr ? "المبدأ" : "Principle", d.principle),
			label(isAr ? "التطبيق" : "Application", d.practice),
			label(isAr ? "القيود" : "Limitations", d.limitations),
			label(isAr ? "مثال" : "Example", d.example),
			label(isAr ? "سؤال" : "Question", d.question),
			label(isAr ? "الاختيارات" : "Options", d.options.map((option, index) => `${index + 1}. ${option}`).join(" | "))
		].join("\\n"), isAr ? `أجب عن سؤال التحقق، واختر إجابة واحدة ثم فسّرها بجملة. السؤال: ${d.question}` : `Answer the knowledge check with one choice and a brief explanation. Question: ${d.question}`, isAr ? `الإجابة: ${correctAnswer}.\\nالتفسير: ${d.explanation}` : `Answer: ${correctAnswer}.\\nExplanation: ${d.explanation}`),
		makeRecord(lesson, language, "principle", [
			label(isAr ? "الملخص" : "Summary", d.summary),
			label(isAr ? "التطبيق" : "Application", d.practice),
			label(isAr ? "القيود" : "Limitations", d.limitations)
		].join("\\n"), isAr ? `اشرح المبدأ الأساسي في درس «${d.title}» باختصار.` : `Briefly explain the core principle in the lesson “${d.title}”.`, d.principle),
		makeRecord(lesson, language, "application", [
			label(isAr ? "الملخص" : "Summary", d.summary),
			label(isAr ? "المبدأ" : "Principle", d.principle),
			label(isAr ? "القيود" : "Limitations", d.limitations)
		].join("\\n"), isAr ? `ما خطوات التطبيق العملي التعليمية في درس «${d.title}»؟` : `What educational application steps does the lesson “${d.title}” describe?`, d.practice),
		makeRecord(lesson, language, "limitations", [
			label(isAr ? "الملخص" : "Summary", d.summary),
			label(isAr ? "المبدأ" : "Principle", d.principle),
			label(isAr ? "التطبيق" : "Application", d.practice)
		].join("\\n"), isAr ? `ما أهم القيود أو الأخطاء الشائعة المذكورة في درس «${d.title}»؟` : `What key limitations or common mistakes does the lesson “${d.title}” identify?`, d.limitations)
	];
}
/**
* Builds context-conditioned SFT examples only from authored bilingual Academy lessons.
* Train/validation splitting is by lesson ID so translated and related examples never leak
* across the split. No API, cloud upload, paid job, or credentials are used here.
*/
function buildFineTuneDataset() {
	const train = [];
	const validation = [];
	const skipped = [];
	for (const lesson of KNOWLEDGE_LESSONS) {
		if (!lesson.sources.length || lesson.sources.some((id) => !ACADEMY_SOURCES.some((source) => source.id === id))) throw new Error(`Lesson "${lesson.id}" has missing or unknown source metadata.`);
		const generated = ["ar", "en"].flatMap((language) => recordsForLesson(lesson, language));
		if (generated.length !== 8) {
			skipped.push(lesson.id);
			continue;
		}
		(lessonBucket(lesson.id) === 0 ? validation : train).push(...generated);
	}
	if (train.length < 100 || validation.length < 16) throw new Error(`Insufficient authored lesson data: ${train.length} train / ${validation.length} validation examples.`);
	return {
		train,
		validation,
		skipped
	};
}
/** Chat messages JSONL for Kaggle notebooks using Hugging Face Datasets/TRL/Unsloth. */
function toChatMessagesJsonl(records) {
	return records.map(({ example, lessonId, language, task }) => {
		const [user, assistant] = example.contents;
		return JSON.stringify({
			lesson_id: lessonId,
			language,
			task,
			messages: [
				{
					role: "system",
					content: example.systemInstruction.parts.map((part) => part.text).join("\n")
				},
				{
					role: "user",
					content: user.parts.map((part) => part.text).join("\n")
				},
				{
					role: "assistant",
					content: assistant.parts.map((part) => part.text).join("\n")
				}
			]
		});
	}).join("\n") + "\n";
}
//#endregion
//#region src/ai/notebookHub.ts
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
/**
* Bumping a version is the only way a report becomes invalid: the notebook
* stamps it into the JSON, and the page refuses anything it does not know.
*/
var NOTEBOOK_BENCHMARK_FORMAT = "insco-kaggle-benchmark/1";
var NOTEBOOK_DATASET_FORMAT = "insco-kaggle-sft/1";
/** The open base model the training notebook is pinned to. Free-tier friendly. */
var NOTEBOOK_BASE_MODEL = "Qwen/Qwen2.5-1.5B-Instruct";
var NOTEBOOK_CASES = {
	/** Questions drawn from authored lessons. */
	min: 1,
	/** A run above this is not a benchmark, it is a crawl of someone's quota. */
	max: 60
};
var NOTEBOOK_FILE_NAMES = {
	train: "insco_train.jsonl",
	validation: "insco_validation.jsonl",
	datasetMeta: "dataset-metadata.json",
	training: "insco_train_lora.ipynb",
	evaluation: "insco_benchmark.ipynb",
	readme: "README.md"
};
function kaggleDatasetMetadata(generatedAt, lessons) {
	return `${JSON.stringify({
		title: "INSCO Academy SFT (private)",
		id: "insco/insco-academy-sft-private",
		licenses: [{ name: "other" }],
		description: "Bilingual authored INSCO Academy study notes exported as supervised fine-tuning chat examples. Not an engineering code, procedure or acceptance-limit authority. Review every example before use.",
		resources: [{
			path: NOTEBOOK_FILE_NAMES.train,
			description: "chat `messages` training split (lesson-level split)"
		}, {
			path: NOTEBOOK_FILE_NAMES.validation,
			description: "held-out validation split — never train on this file"
		}],
		keywords: [
			"ndt",
			"academy",
			"sft",
			"bilingual",
			"insco"
		],
		notes: {
			lessons,
			format: NOTEBOOK_DATASET_FORMAT,
			generatedAt
		}
	}, null, 2)}\n`;
}
var DATASET_README = `# INSCO Academy — supervised fine-tuning export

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
function buildNotebookDatasetFiles(generatedAt = (/* @__PURE__ */ new Date()).toISOString()) {
	const { train, validation, skipped } = buildFineTuneDataset();
	if (skipped.length) throw new Error(`Refusing to export: ${skipped.length} lesson(s) missing required fields.`);
	const covered = new Set([...train, ...validation].map((record) => record.lessonId));
	const lessons = KNOWLEDGE_LESSONS.length;
	if (covered.size !== lessons) throw new Error(`Split covers ${covered.size} of ${lessons} lessons; refusing a partial export.`);
	return {
		files: [
			{
				kind: "train",
				name: NOTEBOOK_FILE_NAMES.train,
				text: toChatMessagesJsonl(train),
				mime: "application/x-ndjson"
			},
			{
				kind: "validation",
				name: NOTEBOOK_FILE_NAMES.validation,
				text: toChatMessagesJsonl(validation),
				mime: "application/x-ndjson"
			},
			{
				kind: "datasetMeta",
				name: NOTEBOOK_FILE_NAMES.datasetMeta,
				text: kaggleDatasetMetadata(generatedAt, lessons),
				mime: "application/json"
			},
			{
				kind: "readme",
				name: NOTEBOOK_FILE_NAMES.readme,
				text: DATASET_README,
				mime: "text/markdown"
			}
		],
		trainExamples: train.length,
		validationExamples: validation.length,
		lessons,
		generatedAt
	};
}
/** Jupyter wants a list of lines that keep their trailing newline. */
function lines(text) {
	const split = text.split("\n");
	return split.map((line, index) => index === split.length - 1 ? line : `${line}\n`).filter((line) => line.length > 0);
}
function md(text) {
	return {
		cell_type: "markdown",
		metadata: {},
		source: lines(text.trim() + "\n")
	};
}
function code(text) {
	return {
		cell_type: "code",
		metadata: {},
		execution_count: null,
		outputs: [],
		source: lines(text.trim() + "\n")
	};
}
function notebook(cells, title) {
	return `${JSON.stringify({
		cells,
		metadata: {
			kernelspec: {
				display_name: "Python 3",
				language: "python",
				name: "python3"
			},
			language_info: {
				name: "python",
				version: "3.11",
				mimetype: "text/x-python",
				codemirror_mode: {
					name: "ipython",
					version: 3
				},
				pygments_lexer: "ipython3",
				nbconvert_exporter: "python",
				file_extension: ".py"
			},
			kaggle: {
				accelerator: "gpu",
				dataSources: [],
				isInternetEnabled: true
			},
			insco: {
				title,
				format: NOTEBOOK_DATASET_FORMAT
			}
		},
		nbformat: 4,
		nbformat_minor: 5
	}, null, 2)}\n`;
}
var SAFETY_NOTE = `## What this notebook is not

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
function buildTrainingNotebook(baseModel = NOTEBOOK_BASE_MODEL) {
	return notebook([
		md(`# INSCO — LoRA tuning on a free Kaggle GPU

Fine-tunes a small \`LoRA\` **adapter** on top of \`${baseModel}\` using the INSCO
Academy chat export. Data is read from a **private** Kaggle Dataset you attach to
this notebook; nothing is uploaded by this file.

Run order: Dataset attached → GPU selected → *Run all*.

The only artifact produced is \`insco-lora-<timestamp>/\` in \`/kaggle/working\`.
${SAFETY_NOTE}`),
		md("## 1 · Runtime checks\n\nFail early with a clear message instead of an OOM ten minutes in."),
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
		md("## 2 · Pinned libraries\n\nVersions are pinned so a run in six months reproduces this one."),
		code(`%pip -q install "transformers==4.49.0" "datasets==3.3.2" "peft==0.14.0" "trl==0.15.2" "accelerate==1.3.0"`),
		md("## 3 · Load and audit the data\n\nThe audit is part of the notebook on purpose: you should see the lesson count,\nboth languages and both splits before a single gradient is computed."),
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
		md("## 4 · Chat template and loss masking\n\nOnly the **assistant** tokens contribute to the loss. Training on the user turn or\non the system instruction teaches the model to imitate the prompt."),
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
		md("## 5 · Train the adapter\n\nOne epoch on a few hundred examples is enough to show whether the format is learned;\nit is not enough to claim quality. Raise the epoch count only after a reviewer has\nchecked the data."),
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
		md("## 6 · Evaluate on the held-out lessons\n\nLoss on lessons the adapter never saw. Compare it with the base model before you\nclaim improvement — a lower loss is a signal, not a proof."),
		code(`import math
metrics = trainer.evaluate()
print(json.dumps(metrics, indent=2, default=float))
print('perplexity:', math.exp(metrics['eval_loss']))`),
		md("## 7 · Save the adapter (and where it is allowed to live)\n\nA timestamped folder in `/kaggle/working`. Do not publish it publicly; it is\ntrained on the same private notes."),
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
print(gen(prompt)[0]['generated_text'][len(prompt):])`)
	], "INSCO LoRA training");
}
/** Total, stable order: the benchmark must be reproducible and resumable. */
function benchmarkQuestion(lesson, language, index) {
	const title = lesson.title[language];
	const prompts = language === "ar" ? [
		`اشرح المبدأ الأساسي في درس «${title}».`,
		`ما خطوات التطبيق العملي في درس «${title}»؟`,
		`ما أهم قيود وأخطاء درس «${title}»؟`
	] : [
		`Briefly explain the core principle of the lesson "${title}".`,
		`What are the practical application steps in the lesson "${title}"?`,
		`What are the key limitations of the lesson "${title}"?`
	];
	return {
		id: `${lesson.id}:${language}:${index % prompts.length}`,
		lessonId: lesson.id,
		language,
		question: prompts[index % prompts.length],
		sources: [...lesson.sources]
	};
}
/**
* Which questions the notebook asks. Authored lessons only, both languages,
* hardest-first would need a difficulty model — so the order is the lesson order,
* which is stable and reviewable.
*/
function buildBenchmarkCases(limit = 12) {
	const capped = Math.max(NOTEBOOK_CASES.min, Math.min(NOTEBOOK_CASES.max, Math.floor(limit)));
	const cases = [];
	for (const lesson of KNOWLEDGE_LESSONS) for (const language of ["ar", "en"]) {
		cases.push(benchmarkQuestion(lesson, language, cases.length));
		if (cases.length >= capped) return cases;
	}
	return cases;
}
/**
* The cell that measures the *live* INSCO gateway. It runs in the notebook, so the
* gateway address is a literal here — the notebook is not the site and must not
* import site code.
*/
function notebookBenchmarkCell(gatewayBase, cases, endpoint) {
	return `import json, time, urllib.request, urllib.error
from pathlib import Path

GATEWAY = '${gatewayBase}'.rstrip('/')
ENDPOINT = '${endpoint}'
CASES = json.loads(r"""${JSON.stringify(cases.map((item) => ({
		id: item.id,
		question: item.question,
		language: item.language
	})), null, 1)}""")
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
function buildEvaluationNotebook(gatewayBase, endpoint = "/api/ai/tutor", limit = 12) {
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
		md("## 1 · Environment"),
		code(`import sys
assert sys.version_info >= (3, 9), sys.version
print('python', sys.version.split()[0])`),
		md("## 2 · Stay inside the published rate limit\n\nThe gateway allows **10 requests/minute per IP**. The cell below sleeps 6.5 s\nbetween cases, so the run is slow on purpose: a set of ${cases.length} questions\ntakes about ${Math.ceil(cases.length * 6.5 / 60)} minutes. A `429` is recorded as a\nfailure in the report rather than retried in a loop."),
		md("## 3 · Ask the live site"),
		code(notebookBenchmarkCell(gatewayBase, cases, endpoint)),
		md("## 4 · What the numbers mean\n\n| Field | Where it comes from |\n| --- | --- |\n| `retrieved` / `citations` | the gateway's `meta` event — real library hits |\n| `confident` | the gateway's own threshold; `false` means it refused to answer |\n| `latencyMs` | measured here, wall clock, including network |\n| `chars` | answer length; a long answer is not a better one |\n\nA run where most cases are `confident: false` is a **finding about the library**, not\na failure of the notebook.")
	], "INSCO answer benchmark");
}
var MAX_REPORT_BYTES = 524288;
function isRecord(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}
function int(value, fallback = 0) {
	return typeof value === "number" && Number.isFinite(value) ? Math.max(0, Math.round(value)) : fallback;
}
/**
* A report is untrusted input: it arrives from a file the user downloaded, and the
* numbers are shown as a score. Every field is checked; a report is accepted only
* when the totals actually agree with the rows, so a hand-edited `confident` cannot
* disagree with its own evidence.
*/
function parseBenchmarkReport(raw) {
	const errors = [];
	if (raw.length > MAX_REPORT_BYTES) return {
		ok: false,
		errors: ["report is larger than 512 KB"]
	};
	let value;
	try {
		value = JSON.parse(raw);
	} catch {
		return {
			ok: false,
			errors: ["not valid JSON"]
		};
	}
	if (!isRecord(value)) return {
		ok: false,
		errors: ["report must be a JSON object"]
	};
	if (value.format !== "insco-kaggle-benchmark/1") errors.push(`unsupported format (expected ${NOTEBOOK_BENCHMARK_FORMAT})`);
	if (typeof value.generatedAt !== "string" || Number.isNaN(Date.parse(value.generatedAt))) errors.push("generatedAt is not an ISO timestamp");
	if (typeof value.gateway !== "string" || !/^https?:\/\//.test(value.gateway)) errors.push("gateway is not an http(s) URL");
	const results = [];
	if (!Array.isArray(value.results)) errors.push("results is not an array");
	else if (value.results.length > 500) errors.push("results has more than 500 rows");
	else for (const entry of value.results) {
		if (!isRecord(entry)) {
			errors.push("a result row is not an object");
			continue;
		}
		const row = {
			id: typeof entry.id === "string" ? entry.id.slice(0, 120) : "",
			language: entry.language === "en" ? "en" : "ar",
			ok: entry.ok === true,
			error: typeof entry.error === "string" ? entry.error.slice(0, 60) : null,
			latencyMs: int(entry.latencyMs),
			chars: int(entry.chars),
			retrieved: int(entry.retrieved),
			confident: entry.confident === true,
			citations: int(entry.citations),
			model: typeof entry.model === "string" ? entry.model.slice(0, 60) : null,
			provider: typeof entry.provider === "string" ? entry.provider.slice(0, 40) : null
		};
		if (!row.id) errors.push("a result row has no id");
		results.push(row);
	}
	if (errors.length) return {
		ok: false,
		errors: [...new Set(errors)]
	};
	const answered = results.filter((row) => row.ok);
	const totals = {
		cases: results.length,
		answered: answered.length,
		confident: answered.filter((row) => row.confident).length,
		withCitations: answered.filter((row) => row.citations > 0).length,
		avgLatencyMs: answered.length ? Math.round(answered.reduce((sum, row) => sum + row.latencyMs, 0) / answered.length) : 0,
		avgChars: answered.length ? Math.round(answered.reduce((sum, row) => sum + row.chars, 0) / answered.length) : 0
	};
	return {
		ok: true,
		errors: [],
		report: {
			format: NOTEBOOK_BENCHMARK_FORMAT,
			generatedAt: value.generatedAt,
			gateway: value.gateway,
			endpoint: typeof value.endpoint === "string" ? value.endpoint.slice(0, 120) : "",
			totals,
			results,
			note: typeof value.note === "string" ? value.note.slice(0, 500) : void 0,
			placeholder: value.placeholder === true ? true : void 0
		}
	};
}
var crcTable = null;
function crc32(bytes) {
	if (!crcTable) {
		crcTable = /* @__PURE__ */ new Uint32Array(256);
		for (let index = 0; index < 256; index += 1) {
			let value = index;
			for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 3988292384 ^ value >>> 1 : value >>> 1;
			crcTable[index] = value >>> 0;
		}
	}
	let crc = 4294967295;
	for (const byte of bytes) crc = crcTable[(crc ^ byte) & 255] ^ crc >>> 8;
	return (crc ^ 4294967295) >>> 0;
}
var utf8 = (text) => new TextEncoder().encode(text);
/**
* A stored (uncompressed) ZIP. The files are small text, so a correct 2 KB writer
* beats pulling a compression library into the browser bundle for a download
* button — and it is testable against any unzip tool.
*/
function buildZip(entries) {
	const chunks = [];
	const central = [];
	let offset = 0;
	for (const entry of entries) {
		const name = utf8(entry.name);
		const body = utf8(entry.text);
		const date = entry.date ?? /* @__PURE__ */ new Date();
		const dosTime = (date.getHours() << 11 | date.getMinutes() << 5 | Math.floor(date.getSeconds() / 2)) & 65535;
		const dosDate = (Math.max(1980, date.getFullYear()) - 1980 << 9 | date.getMonth() + 1 << 5 | date.getDate()) & 65535;
		const crc = crc32(body);
		const local = new Uint8Array(30 + name.length);
		const localView = new DataView(local.buffer);
		localView.setUint32(0, 67324752, true);
		localView.setUint16(4, 20, true);
		localView.setUint16(6, 0, true);
		localView.setUint16(8, 0, true);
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
		centralView.setUint32(0, 33639248, true);
		centralView.setUint16(4, 20, true);
		centralView.setUint16(6, 20, true);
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
	const end = /* @__PURE__ */ new Uint8Array(22);
	const endView = new DataView(end.buffer);
	endView.setUint32(0, 101010256, true);
	endView.setUint16(8, entries.length, true);
	endView.setUint16(10, entries.length, true);
	endView.setUint32(12, centralSize, true);
	endView.setUint32(16, offset, true);
	const all = [
		...chunks,
		...central,
		end
	];
	const total = all.reduce((sum, part) => sum + part.length, 0);
	const zip = new Uint8Array(total);
	let cursor = 0;
	for (const part of all) {
		zip.set(part, cursor);
		cursor += part.length;
	}
	return zip;
}
/**
* The one-click bundle: dataset files + both notebooks + a short README. Built in
* the browser, so "connect to Kaggle" never means "hand us your password".
*/
function buildNotebookStarterZip(options) {
	const generatedAt = options.generatedAt ?? (/* @__PURE__ */ new Date()).toISOString();
	const dataset = buildNotebookDatasetFiles(generatedAt);
	const cases = buildBenchmarkCases(options.cases ?? 12).length;
	const date = new Date(generatedAt);
	return {
		zip: buildZip([
			...dataset.files.map((file) => ({
				name: file.name,
				text: file.text,
				date
			})),
			{
				name: NOTEBOOK_FILE_NAMES.training,
				text: buildTrainingNotebook(options.baseModel),
				date
			},
			{
				name: NOTEBOOK_FILE_NAMES.evaluation,
				text: buildEvaluationNotebook(options.gatewayBase, options.endpoint, options.cases ?? 12),
				date
			},
			{
				name: "START-HERE.md",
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
`
			}
		]),
		fileName: `insco-kaggle-${generatedAt.slice(0, 10)}.zip`,
		dataset,
		cases
	};
}
/**
* The handful of gateway literals a notebook needs, kept together so the client
* and the tests read the same values.
*/
var NOTEBOOK_GATEWAY = {
	/** The deployment that runs the tutor route (holds the key). */
	hosted: "https://inscondteg.vercel.app",
	tutor: "/api/ai/tutor"
};
//#endregion
export { buildNotebookDatasetFiles as a, parseBenchmarkReport as c, BookOpenCheck as d, buildBenchmarkCases as i, LockKeyhole as l, NOTEBOOK_CASES as n, buildNotebookStarterZip as o, NOTEBOOK_GATEWAY as r, buildZip as s, NOTEBOOK_BASE_MODEL as t, BrainCircuit as u };
