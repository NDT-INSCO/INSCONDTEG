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

```sh
npm run guardian:cycle                    # one full cycle
npm run guardian:cycle -- --skip-online    # faster, no network links check
npm run guardian:cycle -- --skip-benchmark # no requests to the live gateway
```

Exit codes: `0` inside budget · `1` a breach, a stale `docs/`, an unreachable source, or a
failed step · `2` the cycle could not run (no `docs/`, no build).

**The budgets are committed numbers in `src/ai/siteGuardian.ts`**, measured on
2026-12-11 (entry 1828 KB · largest chunk 5659 KB · total JS 12152 KB · docs 30631 KB /
234 files). Raising one is a reviewed code change: the bot cannot move its own limits,
edit content, retrain a model or publish a fix by itself. That is the difference between a
guardian and an unsupervised optimiser.

GitHub's scheduler is best-effort — a cycle may start a few minutes late, so read this as
"about twice a day", not as a precision timer.
