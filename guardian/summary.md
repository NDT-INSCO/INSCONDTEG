## guardian cycle — ok

- run: `2026-12-11T04:34:56.390Z` (1s)
- entry bundle: **1485 KB** (`assets/index-8xmBw_pQ.js`)
- largest chunk: **5692 KB** (`assets/AcademyContent-Dlu6plkd.js`)
- total JS: **12197 KB** · published site: **30678 KB** in 249 files
- previous cycle: `2026-12-11T04:34:41.307Z`

### Steps

- ✅ measure
- ❌ docs:check
- ✅ corpus:review-queue

### Budgets

| entry bundle | 1485 KB | 1485 KB | 0% | ok |
| largest chunk | 5692 KB | 5692 KB | 0% | ok |
| total JavaScript | 12197 KB | 12197 KB | 0% | ok |
| total published site | 30678 KB | 30678 KB | 0% | ok |
| published file count | 249 | 249 | 0% | ok |

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · content differs: docs/assets/AcademyContent-4fkSqkqa.js (committed 297f6878082e) vs docs/assets/AcademyContent-Dlu6plkd.js (build 9d234843512b)

1 problem(s) across 249 committed file(s).
Run 'npm run build' and commit the result.


### Training corpus backlog

- Training corpus: 96 of 384 samples trainable; 288 blocked = 144 decisions to review.
- بيانات التدريب: 96 من 384 عيّنة صالحة، و288 محظورة = 144 قرارًا للمراجعة.
- `academy-lesson`: 0 blocked samples · 0 decisions
- `university-record`: 0 blocked samples · 0 decisions
- `textbook-page`: 212 blocked samples · 106 decisions
- `nde-ed-lesson`: 76 blocked samples · 38 decisions
- next: `book-ae-lt#p1` (textbook-page)
- next: `book-ae-lt#p2` (textbook-page)
- next: `book-ae-lt#p3` (textbook-page)
- next: `book-ae-lt#p4` (textbook-page)
- next: `book-ae-lt#p5` (textbook-page)
- this count never clears a sample: a gate opens only in a reviewed code change


_Measured from files on disk. This bot reports; it never changes content, weights or thresholds._
