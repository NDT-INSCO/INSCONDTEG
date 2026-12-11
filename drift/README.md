# Benchmark baseline (the free "continuous" loop)

`latest.json` is the last accepted answer-quality run of the live tutor, in the same
`insco-kaggle-benchmark/1` format the Notebooks lab validates. The scheduled workflow
`.github/workflows/notebooks-drift.yml` runs the same fixed lesson questions, compares
against this file, and commits the new run when it finishes.

```sh
npm run drift:benchmark            # measure the deployed gateway against this file
npm run drift:benchmark -- --gateway http://localhost:3000 --cases 6 --spacing-ms 0
```

Exit codes: `0` baseline/stable/improved · `1` regression or incomparable pair (a human
must look) · `2` the run produced nothing usable (gateway down) — a failed run is written
as `latest.failed.json` so it can never become the baseline by accident.

**The committed file is a placeholder.** It was recorded against a local test double to
publish the format, has `"placeholder": true`, and must be replaced by the first real
scheduled run. Read `summary.md` before quoting any number.

This loop never trains a model and never stores a question or an answer from a real
learner: the questions are the authored Academy lessons, and the artifacts are counts.
