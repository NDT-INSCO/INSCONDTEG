## guardian cycle — breach

- run: `2026-12-12T05:03:09.179Z` (38s)
- entry bundle: **1712 KB** (`assets/index-DtVOW9Oz.js`)
- largest chunk: **5757 KB** (`assets/AcademyContent-D_ARwuLZ.js`)
- total JS: **12498 KB** · published site: **30979 KB** in 249 files
- previous cycle: `2026-12-12T00:48:53.167Z`

### Steps

- ✅ measure
- ❌ docs:check
- ✅ links:check:online
- ✅ benchmark
- ✅ corpus:review-queue

### Budgets

| entry bundle | 1712 KB | 1485 KB | +15.3% | breach |
| largest chunk | 5757 KB | 5698 KB | +1% | ok |
| total JavaScript | 12498 KB | 12209 KB | +2.4% | ok |
| total published site | 30979 KB | 30690 KB | +0.9% | ok |
| published file count | 249 | 249 | 0% | ok |

### Needs a human

- entry bundle: 1712 KB — Grew 15.3% in one cycle (growth limit 10%)

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · content differs: docs/assets/AcademyContent-BJhSjDhW.js (committed d91895140fd0) vs docs/assets/AcademyContent-D_ARwuLZ.js (build b7f554154b6f)
  · content differs: docs/assets/index-C4eZnpzD.js (committed 00feae52649b) vs docs/assets/index-DtVOW9Oz.js (build cb46b52e62fd)
  · content differs: docs/assets/trainingSyllabusGenerator-0riv20b6.js (committed a164e4a85606) vs docs/assets/trainingSyllabusGenerator-vT7t0kJo.js (build 943a4a48eb1f)

3 problem(s) across 249 committed file(s).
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
