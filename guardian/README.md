# The 12-hour guardian

`latest.json` + `summary.md` are written by `.github/workflows/site-guardian.yml` every
12 hours (and on demand). One cycle does four things and nothing else:

1. **Measures** the published bundle — entry JS, largest chunk, total JS, total `docs/`,
   file count — from the files on disk, after a fresh build.
2. **Compares** with the previous cycle in `latest.json`, so gradual bloat is caught
   while it is a trend and not only when it crosses an absolute limit.
3. **Checks the release**: `docs/` still matches a fresh build, and the external reading
   links are still reachable.
4. **Re-runs the answer benchmark** (`npm run drift:benchmark`) and its drift verdict.
5. **Counts the training-corpus review backlog** from the committed data: how many
   samples are trainable, how many are blocked, how many *decisions* that is, and the
   first five locators to open.

```sh
npm run guardian:cycle                    # one full cycle
npm run guardian:cycle -- --skip-online    # faster, no network links check
npm run guardian:cycle -- --skip-benchmark # no requests to the live gateway
npm run guardian:cycle -- --skip-corpus    # no corpus count
```

Exit codes: `0` inside budget · `1` a breach, a stale `docs/`, an unreachable source, or a
failed step · `2` the cycle could not run (no `docs/`, no build).

**The budgets are committed numbers in `src/ai/siteGuardian.ts`**, measured on
2026-12-11 (entry 1828 KB · largest chunk 5659 KB · total JS 12152 KB · docs 30631 KB /
234 files). Raising one is a reviewed code change: the bot cannot move its own limits,
edit content, retrain a model or publish a fix by itself. That is the difference between a
guardian and an unsupervised optimiser.

## The corpus backlog (step 5)

Today's number: **96 of 384 samples trainable · 288 blocked = 144 decisions**. A page
and its translation are one decision, so the queue is half the sample count — the
number a reviewer can actually plan around.

It is reported every cycle and **never fails one**. A standing backlog that reds every
run is noise, and noise is how a real breach gets ignored. What should go down over
time is `blockedSamples`/`decisions`; the section prints the next five `locator`s from
the review sheet so there is always a concrete place to start.

The count cannot clear anything. The queue shape carries no review field, the report
is not an input to the exporter, and `parseGuardianReport` re-derives the arithmetic on
read — a hand-edited `latest.json` that shrinks the backlog is rejected, not displayed.
Opening a gate stays a reviewed change in `src/ai/trainingCorpus.ts`.

GitHub's scheduler is best-effort — a cycle may start a few minutes late, so read this as
"about twice a day", not as a precision timer.
