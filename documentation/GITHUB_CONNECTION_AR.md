# الاتصال مع GitHub — ما كان معطوباً فعلاً، وما أُصلح، وما يحتاج مالك الحساب

> سؤال هذا الملف: **«صلّح مشكلة الاتصال مع جيت هب» — أي اتصال؟**
> الفحص أجري على المستودع الحقيقي (`NDT-INSCO/INSCONDTEG`) في 2026-12-04.
> الخلاصة: **الوصل نفسه سليم**، والمعطوب كان ثلاثة أشياء حوله: بناء غير حتمي،
> اختبارات قديمة، وصلاحيات حساب الروبوت. تفصيل كل واحد أدناه.

---

## 1. ما كان سليماً من البداية (لا يحتاج إصلاحاً)

| الفحص | النتيجة |
| --- | --- |
| `gh auth status` | ✓ مسجّل الدخول كـ `NDT-INSCO` |
| `git fetch` / `git push` | ✓ يعملان، والفرع `arena/082bfe2a-inscondteg` مدفوع فعلاً |
| ربط Vercel بـ GitHub | ✓ كل دفع يُنتج نشر معاينة تلقائياً (ظهر على الالتزام `a20bac6`) |
| GitHub Pages | ✓ مبنيّ (`status: built`) من `main` / `docs` |
| الفروع | ✓ 96 فرعاً، `main` هو الافتراضي |

لذلك لا يوجد «انقطاع اتصال» بالمعنى الحرفي. المشكلة كانت **إشارات حمراء في CI**
تُقرأ كعطل اتصال.

---

## 2. العطل الأول: بناء EDB غير حتمي — وهذا هو الجذر

`scripts/build-edb.ts` كان يختم الكتب بـ:

```ts
createdAt: new Date().toISOString()
// و
generatedAt: new Date().toISOString()
```

والكتب **ملتزمة داخل المستودع** في `public/edb/` و`docs/edb/`. وكلا
`npm run edb:check` و`scripts/compare-docs-build.ts` يعيدان توليدها ثم يقارنانها
**بايت ببايت** مع الملتزم. النتيجة: كل بناء جديد يختلف عن الملتزم **دائماً**، فيفشل
الفحص على شجرة سليمة تماماً ويقول «المكتبة قديمة».

هذا بالضبط ما جعل `verify` أحمر على `main` وعلى كل PR — وبدا كأنه عطل وصل.

**الإصلاح:** تثبيت التاريخ كما يفعل `build-epub.ts` أصلاً:

```ts
const RELEASE = process.env.EDB_RELEASE_DATE || '2026-10-21T00:00:00Z';
```

**التحقق:** بناءان كاملان متتاليان (`edb` + `epub` + `vite`) أنتجا `docs/` متطابقاً
بايت ببايت (`diff -rq` = صفر فروق).

---

## 3. العطل الثاني: اختباران يشيران إلى ماضٍ لم يعد موجوداً

### أ. `tests/driveOrganizer.test.tsx`

كان يرسم `<EducationalAcademy section="learn" />` ويبحث عن
`drive-learn-curricula-hub`. تلك الواجهة استُبدلت بـ `EdbLibraryView`، فالعنصر
المبحوث عنه لم يعد يُرسم أبداً. الاختبار صُحّح ليتابع التدفق الحقيقي
(الدخول إلى Drive → استيراد المناهج → ظهور أقسام «منهج UT» و«منهج RT»).

### ب. `tests/aiSearch.test.tsx`

كان يثبّت عدد صفحات الكتب على `90`، والبيانات الحالية فيها **106** صفحة.
`getCorpusStats()` موجود تحديداً لاشتقاق هذه الأعداد (تعليقه في `src/ai/corpus.ts`
يقول إن الأرقام المكتوبة يدوياً «تشيخ» فور تغيّر مصدر). صار الاختبار يقارن
الإحصاءات المشتقة بالبيانات ولا يثبّت رقماً.

---

## 4. العطل الثالث: `docs/` المنشور كان أقدم من المصدر

GitHub Pages هنا ينشر **الفرع** `main` ← المجلد `/docs` (وليس Actions). أي أن
المجلد الملتزم **هو الموقع الحيّ**. وقد كان متأخراً عن المصدر:

- 46 فرقاً في الملفات، منها 3 ملفات EDB/EPUB **غائبة** عن الموقع.
- حالته القاعدة `legacy` بينما `deploy.yml` يفترض مصدراً من نوع Actions.

**الإصلاح:** أُعيد توليد `docs/` بالكامل من المصدر الحالي والتُزم.

**للمالك — خطوة واحدة لا يستطيعها الروبوت:** تغيير مصدر Pages إلى
**GitHub Actions** من:
`https://github.com/NDT-INSCO/INSCONDTEG/settings/pages`
(واجهة GitHub ترفض هذا التعديل من حساب الروبوت: `403`). بعدها يصبح `deploy.yml`
هو الناشر، ولا حاجة لتحديث `docs/` يدوياً.

---

## 5. ما تبقّى ويحتاج مالك الحساب (لا يُصلح من هنا)

### أ. `firebase-rules` يفشل عند كل دفع إلى `main`

الخطوة الفاشلة هي **«Publish Firestore and Storage rules»** (بعد نجاح قراءة
الاعتماد ونجاح lint). أي أن السرّ `FIREBASE_SERVICE_ACCOUNT` موجود لكن الحساب
الخادم لا يملك دور **Firebase Admin** الكافي (أو انتهت صلاحيته).

الإصلاح من تبويب Secrets على GitHub (الروبوت لا يقرأ ولا يكتب الأسرار — `403`):

1. Firebase Console → Project settings → Service accounts → **Generate new private key**
2. GitHub → `settings/secrets/actions` → تحديث `FIREBASE_SERVICE_ACCOUNT` بمحتوى الملف
3. Actions → `firebase-rules` → **Run workflow**

التفاصيل الكاملة في [FIREBASE_RULES_DEPLOY_AR.md](FIREBASE_RULES_DEPLOY_AR.md).

### أ-٢. سير العمل يقف عند `in_progress` ولا يبدأ خطوة واحدة

هذه هي أهم ملاحظة عملية، ومرشّحة قوية لأن تكون «مشكلة الاتصال» التي رآها المالك:

| التشغيل | بدأ | الخطوات المنفَّذة |
| --- | --- | --- |
| `verify` على `fix/agent-task-atomic-audit` | 00:24 | توقّف في «Unit tests» |
| `verify` على `fix/ndt-evidence-first-playbooks` | 01:13 | **0** — لا خطوة واحدة |
| `verify` على هذا الفرع (3 تشغيلات) | 01:20–01:21 | **0** — لا خطوة واحدة |

ستة تشغيلات مفتوحة في الوقت نفسه، أقدمها 00:24، ولا واحد منها يتقدّم — بينما
مُسنَّد لكل منها runner باسم `GitHub Actions 1000001785…`، أي أنها **ليست** في
طابور بلا runner.

للمقارنة: آخر `verify` نجح في التنفيذ على `main` استغرق **32 دقيقة**
(21:33 ← 22:05). و`npm test` وحده هنا يستغرق ~13 دقيقة محلياً، وأطول بكثير على
runner مشترك أبطأ.

القراءة المرجّحة: **منافسة على runners أو مشكلة في حساب Actions**، وليست عطلاً في
الكود — الدليل أن نفس الشجرة تنجح محلياً بكل خطوات `verify` (القسم 6).

**ما يفعله المالك:**

1. `Settings → Actions → General`: تأكيد أن Actions مفعّلة وسياسة الـrunners مناسبة.
2. `https://www.githubstatus.com` — التأكد من عدم وجود حادث على Actions.
3. إعادة تشغيل أحد التشغيلات العالقة من الواجهة لمعرفة إن كانت ستبدأ الآن.

### ب. صلاحيات الوصول للروبوت (وهذا هو «الاتصال» بالمعنى الإداري)

هذه الاستدعاءات ترجع `403 Resource not accessible by integration`:

```
repos/.../actions/permissions
repos/.../actions/permissions/workflow
repos/.../actions/secrets
repos/.../hooks
repos/.../branches/main/protection
```

أي أن التوكن الحالي **fine-grained** بصلاحيات قراءة/كتابة كود فقط. النتيجة:

- لا يمكن فحص إعدادات Actions ولا الأسرار ولا الـwebhooks.
- لا يمكن إصلاح بند (أ) من داخل الجلسة.

**ليلاحظ المالك أيضاً:** الدفع إلى فرع `arena/082bfe2a-inscondteg` **لم يُشغّل أي
سير عمل**، رغم أن `verify.yml` و`account-privacy.yml` يعلنان
`on.push.branches: [main, 'arena/**']`، ورغم أن Vercel رأى الدفع ونشر. راجع
`Settings → Actions → General` (هل Actions مفعّلة؟ وهل الافتراضي
«Allow all actions»؟). هذه إعدادات لا يقرأها التوكن الحالي.

الحد الأدنى المطلوب من التوكن لتشخيص كل ما سبق: صلاحيات
**Actions: read/write** و**Secrets: read/write** و**Administration: read** و
**Webhooks: read** على هذا المستودع.

---

## 6. حالة `verify` بعد الإصلاح — مُتحقَّق منها محلياً بالكامل

| الخطوة في `verify.yml` | الأمر | النتيجة |
| --- | --- | --- |
| Type-check | `npm run lint` | ✓ |
| Unit tests | `npm test` | ✓ **صفر فشل** (كان يفشل) |
| EDB up to date | `npm run edb:check` | ✓ 20 كتاباً / 175 صفحة |
| Production build | `npm run build` | ✓ |
| docs/ matches build | `compare-docs-build.ts` | ✓ 172 ملفاً |
| EDB published | `npm run edb:verify:published` | ✓ 0 مشاكل |
| EPUB | `npm run epub:check` | ✓ |
| Links | `npm run links:check` | ✓ |

أي أن سبب احمرار `verify` كان في المستودع، وقد أُصلح.

---

## 7. ملاحظة عن نطاق الجلسة

الجلسة تعمل على فرعها `arena/082bfe2a-inscondteg` فقط، ولا تدفع إلى `main` ولا
إلى غيره. لكي يصل الإصلاح إلى الإنتاج: افتح Pull Request من هذا الفرع إلى `main`
ثم ادمجه — عندها يعيد Pages نشر `docs/` المحدّث.
