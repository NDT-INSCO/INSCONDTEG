## guardian cycle — warn

- run: `2026-12-11T04:09:27.363Z` (1s)
- entry bundle: **1485 KB** (`assets/index-O3Q6RkM1.js`)
- largest chunk: **5682 KB** (`assets/AcademyContent-BqpuyFIv.js`)
- total JS: **12187 KB** · published site: **30668 KB** in 249 files
- previous cycle: `2026-12-11T03:59:31.002Z`

### Steps

- ✅ measure
- ❌ docs:check

### Budgets

| entry bundle | 1485 KB | 1828 KB | -18.8% | ok |
| largest chunk | 5682 KB | 5666 KB | +0.3% | ok |
| total JavaScript | 12187 KB | 12159 KB | +0.2% | ok |
| total published site | 30668 KB | 30639 KB | +0.1% | ok |
| published file count | 249 | 234 | +6.4% | warn |

### Needs a human

- published file count: 249 files — Grew 6.4% in one cycle (warning limit 4%)

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · not committed: docs/assets/book-ae-lt-snSJLW1I.js
  · not committed: docs/assets/book-api-integrity-DhD5Esp6.js
  · not committed: docs/assets/book-coating-qaqc-vHL2zTy0.js
  · not committed: docs/assets/book-et-DEsEJWLH.js
  · not committed: docs/assets/book-intro-D7B7lOOH.js
  · not committed: docs/assets/book-materials-BO5mYVhK.js
  · not committed: docs/assets/book-mt-ByzeFKuS.js
  · not committed: docs/assets/book-paut-tofd-B0mx1a0M.js
  · not committed: docs/assets/book-pt-OriT9mMd.js
  · not committed: docs/assets/book-rt-C2KJxZKY.js
  · not committed: docs/assets/book-ut-D8tE8mCx.js
  · not committed: docs/assets/book-vt--_zVD2wK.js
  · not committed: docs/assets/book-welding-codes-DarKISe9.js
  · not committed: docs/assets/ndeEd-BhL9_cGV.js
  · not committed: docs/assets/universitySeed-Ck2llAHi.js
  · content differs: docs/assets/AcademyContent-BuqrDk-x.js (committed c9e13cca0225) vs docs/assets/AcademyContent-BqpuyFIv.js (build 913ccd2fec40)
  · content differs: docs/assets/AccountVerificationCard-DIT7-q7_.js (committed 3e7ee32965b0) vs docs/assets/AccountVerificationCard-Mqeo0GfR.js (build 825bba7ebe7a)
  · content differs: docs/assets/AdminFactory-KHXoXtAV.js (committed bab8c274b1b8) vs docs/assets/AdminFactory-CgrN4Fb9.js (build be2532dda6c6)
  · content differs: docs/assets/AdminPortal-gBEhrBkd.js (committed 3ffdbc132dcc) vs docs/assets/AdminPortal-DjkQ6BSN.js (build 665030380a67)
  · content differs: docs/assets/AdvancedMotionVisualizerSection-NJ3jsvxU.js (committed 449dc2c575d8) vs docs/assets/AdvancedMotionVisualizerSection-BqTsFM4S.js (build e428a81a5334)
  · content differs: docs/assets/ClientAuthOnboardingCard-DN3m7X4t.js (committed 10f2e2e1fe68) vs docs/assets/ClientAuthOnboardingCard-Cm2fLmWd.js (build d25bdd55434a)
  · content differs: docs/assets/ClientPortal-wJii7VbV.js (committed da09512a2295) vs docs/assets/ClientPortal-jl2nIfcg.js (build 0360377f623d)
  · content differs: docs/assets/CompanyCertificationsSection-3xBU6uDY.js (committed 0d61f2998973) vs docs/assets/CompanyCertificationsSection-CKSvg26M.js (build 622e361dde1a)
  · content differs: docs/assets/CompanyDemoPortal-i85zGyqX.js (committed 61d40bde2fef) vs docs/assets/CompanyDemoPortal-kEyLAEes.js (build fe8f37e09f3a)
  · content differs: docs/assets/CompanyDestination-CeddlE2j.js (committed 89a48f81dc5b) vs docs/assets/CompanyDestination-B2Zjimj8.js (build 5e7a22f26cda)

59 problem(s) across 234 committed file(s).
Run 'npm run build' and commit the result.



_Measured from files on disk. This bot reports; it never changes content, weights or thresholds._
