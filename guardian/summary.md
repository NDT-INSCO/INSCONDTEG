## guardian cycle — breach

- run: `2026-12-31T04:55:54.015Z` (38s)
- entry bundle: **593 KB** (`assets/index-DU3T83sR.js`)
- largest chunk: **2172 KB** (`assets/AcademyContent-CQQ09reY.js`)
- total JS: **13471 KB** · published site: **32195 KB** in 210 files
- previous cycle: `2026-12-30T19:00:06.420Z`

### Steps

- ✅ measure
- ❌ docs:check
- ✅ links:check:online
- ✅ benchmark
- ✅ corpus:review-queue

### Budgets

| entry bundle | 593 KB | 847 KB | -30% | ok |
| largest chunk | 2172 KB | 2158 KB | +0.6% | ok |
| total JavaScript | 13471 KB | 13453 KB | +0.1% | breach |
| total published site | 32195 KB | 32173 KB | +0.1% | warn |
| published file count | 210 | 210 | 0% | ok |

### Needs attention (a breach fails the cycle; a warning does not)

- total JavaScript: 13471 KB — Over the hard limit 13400
- total published site: 32195 KB — Over the warning limit 31600

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · content differs: docs/assets/AcademyContent-0I-r-64v.js (committed 1982e7f74018) vs docs/assets/AcademyContent-CQQ09reY.js (build d3627a761cd8)

1 problem(s) across 210 committed file(s).
Run 'npm run build' and commit the result.


### Answer benchmark

- benchmark completed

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
