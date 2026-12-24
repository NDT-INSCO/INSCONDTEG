## guardian cycle — warn

- run: `2026-12-24T21:25:13.222Z` (1s)
- entry bundle: **844 KB** (`assets/index-DmfeF2Df.js`)
- largest chunk: **1784 KB** (`assets/AcademyContent-CPN_8tKr.js`)
- total JS: **12973 KB** · published site: **31668 KB** in 209 files
- previous cycle: `2026-12-24T18:16:24.127Z`

### Steps

- ✅ measure
- ❌ docs:check
- ✅ corpus:review-queue

### Budgets

| entry bundle | 844 KB | 844 KB | 0% | ok |
| largest chunk | 1784 KB | 1792 KB | -0.4% | ok |
| total JavaScript | 12973 KB | 12641 KB | +2.6% | warn |
| total published site | 31668 KB | 31138 KB | +1.7% | warn |
| published file count | 209 | 209 | 0% | ok |

### Needs attention (a breach fails the cycle; a warning does not)

- total JavaScript: 12973 KB — Over the warning limit 12600
- total published site: 31668 KB — Over the warning limit 31600

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · missing from the fresh build: docs/assets/calculator-DIWemMSR.js
  · not committed: docs/assets/academy-academic-CrEM6GIt.js
  · content differs: docs/assets/AcademyContent-BTag-bF9.js (committed 8fa8b871c3d7) vs docs/assets/AcademyContent-CPN_8tKr.js (build f5a181059c9b)
  · content differs: docs/assets/AccountVerificationCard-BYlaKBq-.js (committed 23bb10f25989) vs docs/assets/AccountVerificationCard-N2vub4Bh.js (build 7b30811997a7)
  · content differs: docs/assets/AdminFactory-DLQAy02R.js (committed d83558975bf9) vs docs/assets/AdminFactory-gMSSBaC1.js (build 2263954f961c)
  · content differs: docs/assets/AdminPortal-BshVNAHL.js (committed f55c13d08288) vs docs/assets/AdminPortal-D2DfdA6E.js (build 9e2ab59b795e)
  · content differs: docs/assets/AdvancedMotionVisualizerSection-CtjOPBqa.js (committed 748c9aecc55d) vs docs/assets/AdvancedMotionVisualizerSection-DVfWZ7vM.js (build 175a369cef7b)
  · content differs: docs/assets/ClientAuthOnboardingCard-CeVcw0o2.js (committed f3436048ab89) vs docs/assets/ClientAuthOnboardingCard-BQnHjCOp.js (build 1d3e1bab27bd)
  · content differs: docs/assets/ClientPortal-DrzyL_aO.js (committed 01f74bb911d6) vs docs/assets/ClientPortal-B0SroxBu.js (build ae7fb4994a8e)
  · content differs: docs/assets/CompanyCertificationsSection-DrkX6Yre.js (committed ff7f6a58e704) vs docs/assets/CompanyCertificationsSection-DhdupKmy.js (build f3a32460849f)
  · content differs: docs/assets/CompanyDemoPortal-DPqLmcaW.js (committed 5e9a77605f45) vs docs/assets/CompanyDemoPortal-DfTg3dW2.js (build 1eb94d8eb1cd)
  · content differs: docs/assets/CompanyDestination-B6p12aQH.js (committed e1e6b783e17a) vs docs/assets/CompanyDestination-BlB1U2M2.js (build de43d83a7417)
  · content differs: docs/assets/CompanyFieldTools-CbN17-gB.js (committed 6a56b3b380bc) vs docs/assets/CompanyFieldTools-Pei5NrXM.js (build 502e49348ca4)
  · content differs: docs/assets/CompanyFleetInspector-2FaYqHfU.js (committed 1066f357921a) vs docs/assets/CompanyFleetInspector-BnsGcrJC.js (build 3cc900be682c)
  · content differs: docs/assets/CompanyProjectsSection-DQ6w-l2X.js (committed d5c09af20562) vs docs/assets/CompanyProjectsSection-dKLL9_5h.js (build 6e25a2288811)
  · content differs: docs/assets/CompanyQuotePage-CHTHz6RW.js (committed cba44bc46bd8) vs docs/assets/CompanyQuotePage-DRex0fVA.js (build d1661223f7f2)
  · content differs: docs/assets/CompanyServicesSection-DYxiFtt0.js (committed e6ae0c57e1f2) vs docs/assets/CompanyServicesSection-DIJa2PIQ.js (build 1612edf7e207)
  · content differs: docs/assets/CompanyStandardsMatrix-CvasHAQ6.js (committed e40a50d323c7) vs docs/assets/CompanyStandardsMatrix-Dgx-lXGx.js (build 8473b6cca927)
  · content differs: docs/assets/CompanyTestimonialsSection-BN_c8SmW.js (committed d690f1fea028) vs docs/assets/CompanyTestimonialsSection-BKGNR3-T.js (build 990e8311e832)
  · content differs: docs/assets/CompanyUltrasonicLabSection-U3yPyaya.js (committed d95639528392) vs docs/assets/CompanyUltrasonicLabSection-Ei7tcSaB.js (build 443ca58737f4)
  · content differs: docs/assets/CompanyVendorVaultSection-Bse-3mJJ.js (committed 84796207a972) vs docs/assets/CompanyVendorVaultSection-BLBjnzsc.js (build 154449af0a5b)
  · content differs: docs/assets/DrivePdfPreview-CuFaXMVM.js (committed c1eef601e211) vs docs/assets/DrivePdfPreview-F5H-tXwP.js (build b8563bb670ab)
  · content differs: docs/assets/DriveReferenceLibrary-DBOzFePw.js (committed 57d6e3e5ebd8) vs docs/assets/DriveReferenceLibrary-BYbJsAVc.js (build 19fe7ce57c2d)
  · content differs: docs/assets/EmployeeAttendanceTimeline-D_aBstSy.js (committed 6438bbcb9448) vs docs/assets/EmployeeAttendanceTimeline-BVKtpcXw.js (build 6fa34bd90284)
  · content differs: docs/assets/InscoHero3dBanner-Db2FYWwb.js (committed 837a19d5b617) vs docs/assets/InscoHero3dBanner-CsjCwkKr.js (build 128a0aff2b6b)

99 problem(s) across 209 committed file(s).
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
