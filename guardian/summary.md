## guardian cycle — ok

- run: `2026-12-11T04:20:03.153Z` (2s)
- entry bundle: **1485 KB** (`assets/index-B533CsvJ.js`)
- largest chunk: **5690 KB** (`assets/AcademyContent-4fkSqkqa.js`)
- total JS: **12195 KB** · published site: **30676 KB** in 249 files
- previous cycle: `2026-12-11T04:09:35.041Z`

### Steps

- ✅ measure
- ❌ docs:check

### Budgets

| entry bundle | 1485 KB | 1485 KB | 0% | ok |
| largest chunk | 5690 KB | 5682 KB | +0.1% | ok |
| total JavaScript | 12195 KB | 12187 KB | +0.1% | ok |
| total published site | 30676 KB | 30668 KB | 0% | ok |
| published file count | 249 | 249 | 0% | ok |

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · content differs: docs/assets/AcademyContent-BqpuyFIv.js (committed 913ccd2fec40) vs docs/assets/AcademyContent-4fkSqkqa.js (build 297f6878082e)

1 problem(s) across 249 committed file(s).
Run 'npm run build' and commit the result.



_Measured from files on disk. This bot reports; it never changes content, weights or thresholds._
