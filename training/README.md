# INSCO model-training preparation

This repository supports two separate levers:

1. **In-product behavior improvement**: shared response contracts, curated retrieval, guarded web grounding, and automated quality tests. This changes what the app supplies to models; it does not alter model weights.
2. **Supervised fine-tuning (SFT)**: the export script below prepares a reviewable Gemini Vertex AI dataset from the repository's authored bilingual Academy lessons. It does not submit a tuning job or upload data.

## Prepare the dataset

```sh
npm run ai:finetune:prepare
```

Outputs (ignored by Git) are written under `training/generated/`:

- `train.jsonl` / `validation.jsonl` — Vertex GenerateContent examples
- `kaggle_train.jsonl` / `kaggle_validation.jsonl` — chat `messages` examples for Hugging Face Datasets/TRL/Unsloth workflows on Kaggle
- `manifest.json` — counts and lesson-level split

The exporter creates four task families in Arabic and English (knowledge check, principle, application, limitations). Splitting is deterministic and happens by whole lesson, so neither translations nor task variants of a lesson leak between training and validation. It only uses `src/data/academyKnowledge.ts`, whose lessons are authored bilingual study notes with explicit source metadata. The exporter rejects lessons with missing/unknown sources and deliberately excludes the broader unreviewed academy corpus and user conversations. The prompt does not expose the quiz answer key.

## Use with Kaggle (manual upload; no account linking)

Kaggle is not connected to Arena or this repository. Keep the account password and API token private; they are not needed for this manual path.

1. Run the export command above in the workspace and download `kaggle_train.jsonl` and `kaggle_validation.jsonl` from `training/generated/` to your computer.
2. In Kaggle, create a **private Dataset** and upload those two files. Do not publish it publicly.
3. Create a Notebook, attach the private Dataset as input, and select an available GPU accelerator. Kaggle's free GPU can be queued/limited, so save checkpoints to the notebook output.
4. Load the JSONL with Hugging Face `datasets` and use a chat-tuning notebook compatible with the chosen open model (for example TRL/Unsloth). The uploaded files are only the examples; the notebook still needs a compatible base model, a training configuration, and evaluation.
5. Keep the held-out validation file separate from training. Check privacy, source permissions, and technical review before uploading; do not treat a successful training run as proof of engineering accuracy.

## The same export, as a one-click Kaggle bundle

The site builds this bundle in the browser (`src/ai/notebookHub.ts`) and serves it
from *Academy → Ask the mentor → Notebooks lab* (`#notebooks_lab`). From a
checkout:

```sh
npm run ai:notebooks:build   # → training/bundle/ (ignored by Git)
```

It writes `insco_train.jsonl`, `insco_validation.jsonl`, `dataset-metadata.json`,
`README.md`, `insco_train_lora.ipynb`, `insco_benchmark.ipynb` and a single
`insco-kaggle-<date>.zip`. The notebooks are generated from the same contract the
page uses, so they cannot drift from it; `npm run test:notebooks` checks the
bundle by unzipping it and by validating a benchmark report.

The two notebooks cover the two directions:

* `insco_train_lora.ipynb` — LoRA on `Qwen/Qwen2.5-1.5B-Instruct` on a free Kaggle
  GPU, loss masked to the assistant turn, validation leak refused, artifact in
  `/kaggle/working` only.
* `insco_benchmark.ipynb` — asks the **live** gateway (`/api/ai/tutor`) a fixed set
  of lesson questions and writes `insco-benchmark.json`; the site validates that
  file and shows the numbers. It measures retrieval, citations, confidence and
  latency — it does not grade wording.

See [`documentation/NOTEBOOKS_KAGGLE_AR.md`](../documentation/NOTEBOOKS_KAGGLE_AR.md).

## The wider corpus (books, NDE-Ed, University) — review bundle, not training data

```sh
npm run ai:corpus:build -- --train   # → training/corpus/ (ignored by Git)
```

Today that export is **384 samples, of which only 96 are trainable**: the authored
lessons and the `reviewed` University records. Textbook pages and NDE-Ed lessons are
exported with their content and their locator so a reviewer can work on them, but
they stay `needs-source` — a page carries no source of its own, and the NDE-Ed topic
structure comes from nde-ed.org. Clearing one is a reviewed change in
`src/ai/trainingCorpus.ts`, never something the exporter does by itself.

### The work the block actually is: `--sheet`

The 288 blocked samples are **144 decisions**, because a page and its translation
are one decision. `--sheet` writes `review-sheet.md` and `review-sheet.csv`: one
line per decision with the blocked reason, the claim the sample would teach, what
reference is needed, and blank boxes for reference / edition / reviewer / date.
Both are also downloadable from the Notebooks lab.

The guardian counts the same backlog every 12 hours (`guardian/summary.md`, step 5) so
the queue is visible on a schedule rather than only when someone remembers it. That
count never clears a sample: it has no review field, and the report is not an input to
this exporter.

The sheet is the evidence for a review, not the review. Its columns are exported
empty on purpose, and nothing in it can open a gate — that stays a change to
`corpusGates()` in a reviewed pull request.

## Required review before tuning

The export is a **candidate dataset**, not a claim that all technical statements have been independently audited. A qualified INSCO reviewer must check every training and validation example, its source rights, technical correctness, translation, and intended use. Do not use it to teach code acceptance limits, qualification decisions, or site procedures. If sources conflict or are obsolete, correct/remove the source lesson and regenerate. Maintain a separate held-out set when iterating; never tune on validation examples.

Google AI Studio / the Gemini API no longer offer Gemini fine-tuning. Google documents supervised tuning through Gemini Enterprise Agent Platform / Vertex AI for a limited set of model IDs, with dataset upload to Cloud Storage. This export therefore requires a compatible GCP project, billing, region, permissions, and model selection before a human starts a paid cloud job. The current application uses a Gemini API key; that key alone is not sufficient to run a Vertex tuning job. Do not upload the generated files or start a paid job without explicit operational approval.

After tuning, quality must be compared against the base model on the held-out set and the existing INSCO AI regression suite (Arabic/English quality, source-grounding, code-safety, hallucination, privacy, and latency). A fine-tuned endpoint should only be integrated after it passes those gates. The fine-tuned model would not automatically update every other provider/agent; those routes need provider-specific support and separate evaluation.

## Measuring quality instead of claiming it

The one number this repository can defend with no GPU and no paid key is **retrieval**:

```sh
npm run ai:eval:retrieval                       # scoreboard, offline and deterministic
npm run ai:eval:retrieval -- --write            # + eval/retrieval-latest.json / .md
npm run ai:eval:retrieval -- --compare eval/retrieval-latest.json
```

Today: **28/29 correct at rank 1 (96.6%) · 29/29 within top 3 · 0 confident-but-wrong**
(was 23/29 · 27/29 · 2 on the re-imported main before this patch).
The review/exam pages were damped by 0.4 after measuring it on the golden set (rank 1 went
18 → 20 with no case lost), and the damping switches off when the reader asks for an exam.
The second round, re-measured on the current corpus: phrase coverage (a contiguous run of
the question in the body) and course-overview damping 0.7 took rank 1 from 23 to 27, and a
missing acceptance section in the UT welds lesson — sourced from the in-library codes page —
took it to 28 with confident-but-wrong at 0. Title coverage, useful on the old corpus,
measured harmful on this one (27 → 22) and was rejected; every rejected experiment is
recorded in `documentation/AI_QUALITY_AR.md`.
CI runs both commands: a drop in recall, or a rise in confident-but-wrong, fails the build.

Wording quality and any comparison with another platform are **not** measured — see
[`documentation/AI_QUALITY_AR.md`](../documentation/AI_QUALITY_AR.md).
