## guardian cycle — breach

- run: `2027-01-02T04:46:04.510Z` (38s)
- entry bundle: **593 KB** (`assets/index-C3Bx0RTB.js`)
- largest chunk: **2172 KB** (`assets/AcademyContent-Bml01A9l.js`)
- total JS: **13542 KB** · published site: **32274 KB** in 212 files
- previous cycle: `2027-01-01T19:25:13.471Z`

### Steps

- ✅ measure
- ❌ docs:check
- ✅ links:check:online
- ✅ benchmark
- ✅ corpus:review-queue

### Budgets

| entry bundle | 593 KB | 593 KB | 0% | ok |
| largest chunk | 2172 KB | 2172 KB | 0% | ok |
| total JavaScript | 13542 KB | 13471 KB | +0.5% | breach |
| total published site | 32274 KB | 32195 KB | +0.2% | warn |
| published file count | 212 | 210 | +1% | ok |

### Needs attention (a breach fails the cycle; a warning does not)

- total JavaScript: 13542 KB — Over the hard limit 13400
- total published site: 32274 KB — Over the warning limit 31600

### Published folder

- ❌ `docs/` does not match a fresh build — run `npm run build` and commit it.

### Failures

- docs:check: Command failed: node --import tsx scripts/compare-docs-build.ts
docs/ is stale or unrelated to the current source.
  · content differs: docs/assets/AcademyContent-BF1rQvCw.js (committed 176220b16f60) vs docs/assets/AcademyContent-Bml01A9l.js (build 48c9594bd9f4)
  · content differs: docs/assets/AdminFactory-CrtAMqVI.js (committed 6c254748d8c0) vs docs/assets/AdminFactory-BoBZuduI.js (build dde23f72d4a1)
  · content differs: docs/assets/AdvancedMotionVisualizerSection-retfnYxx.js (committed eaa90c901947) vs docs/assets/AdvancedMotionVisualizerSection-Bq0jLHus.js (build abc6b600a1fe)
  · content differs: docs/assets/ClientAuthOnboardingCard-WitGyKll.js (committed 0aeffa541689) vs docs/assets/ClientAuthOnboardingCard-CViBDur1.js (build bc643c3a8a3c)
  · content differs: docs/assets/ClientPortal-CVqxfvkM.js (committed 8238e45edb37) vs docs/assets/ClientPortal-BJdFlfZg.js (build 1c3c9451ae2e)
  · content differs: docs/assets/CompanyCertificationsSection-DGTAn6SR.js (committed 4576e97ec0df) vs docs/assets/CompanyCertificationsSection-CnlNWYDs.js (build 028b55f69e0e)
  · content differs: docs/assets/CompanyDestination-WKB37TBm.js (committed 958c5932aa97) vs docs/assets/CompanyDestination-pBgTYkiv.js (build 51b69c2ba0f5)
  · content differs: docs/assets/CompanyFieldTools-DDAkFTpu.js (committed 5ee6630928a9) vs docs/assets/CompanyFieldTools-CMTijoH0.js (build 6232b5d490b4)
  · content differs: docs/assets/CompanyFleetInspector-Dt9UNN3q.js (committed 078a48deb5ca) vs docs/assets/CompanyFleetInspector-Db2vmVGg.js (build 4debe8b9fd40)
  · content differs: docs/assets/CompanyStandardsMatrix-DJG8yVpF.js (committed 95d5f3343443) vs docs/assets/CompanyStandardsMatrix-DA3Wqg4L.js (build 1cc6b1991018)
  · content differs: docs/assets/CompanyUltrasonicLabSection-mo0cci6x.js (committed db6202b9cdeb) vs docs/assets/CompanyUltrasonicLabSection-CbDLjB0a.js (build c58aeebfa864)
  · content differs: docs/assets/CompanyVendorVaultSection-BfNlQOaO.js (committed 4232b6ea69cb) vs docs/assets/CompanyVendorVaultSection-DgzmlLrJ.js (build db0c5ec18713)
  · content differs: docs/assets/DriveReferenceLibrary-DG3t9Sx9.js (committed 1effa5a0fd0a) vs docs/assets/DriveReferenceLibrary-C1YCZMkY.js (build 88aca010fe97)
  · content differs: docs/assets/EmployeeAttendanceTimeline-DO_YiWff.js (committed 673251c4c96e) vs docs/assets/EmployeeAttendanceTimeline-0GV-bUwi.js (build 845d9238f622)
  · content differs: docs/assets/NetworkArticlesSection-ywi7ZVaw.js (committed d6ba07cfc986) vs docs/assets/NetworkArticlesSection-cas2hSdp.js (build 226fd0348fe4)
  · content differs: docs/assets/NetworkCompaniesSection-DBn9pYQR.js (committed 7cd8a819e15a) vs docs/assets/NetworkCompaniesSection-CNVYDO4S.js (build ec6ad73e090f)
  · content differs: docs/assets/NetworkDirectorySection-reKbyxHD.js (committed 5537ca02638e) vs docs/assets/NetworkDirectorySection-CigzSgl8.js (build 10aace2740c4)
  · content differs: docs/assets/NetworkEventsSection-D-kRkgdD.js (committed bad3baaf51bb) vs docs/assets/NetworkEventsSection-CNbgUNvL.js (build 2bb36e1db143)
  · content differs: docs/assets/NetworkFeedSection-Co_kOZbT.js (committed aaf6651ad87e) vs docs/assets/NetworkFeedSection-Z3nayZ9q.js (build 9e90d2e0dc80)
  · content differs: docs/assets/NetworkGroupPage-D_yc74WZ.js (committed 617e84c7e7d5) vs docs/assets/NetworkGroupPage-CA9BqLQQ.js (build 436ae9230dfd)
  · content differs: docs/assets/NetworkGroupsSection-K05Dtg2D.js (committed 8cb2a99dd310) vs docs/assets/NetworkGroupsSection-Cok4LXH-.js (build 7a2873f23511)
  · content differs: docs/assets/NetworkJobsSection-hRtXr1Zv.js (committed 785d77984efd) vs docs/assets/NetworkJobsSection-C0fZSwgD.js (build 7be650b1a458)
  · content differs: docs/assets/NetworkMemberProfile-DnM5XKor.js (committed ba72e6558f0b) vs docs/assets/NetworkMemberProfile-Cbi2onRl.js (build c67507518140)
  · content differs: docs/assets/NetworkMessagesSection-BOnRr8jb.js (committed f4d25fcf875c) vs docs/assets/NetworkMessagesSection-D9HDAHL-.js (build 3ded128a4a60)
  · content differs: docs/assets/NetworkNotificationsSection-U9Gj6ZeF.js (committed 6917d45fdb86) vs docs/assets/NetworkNotificationsSection-DoPzaFea.js (build b51adbc4c5a5)

40 problem(s) across 296 committed file(s).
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
