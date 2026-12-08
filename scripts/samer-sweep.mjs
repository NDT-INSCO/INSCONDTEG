#!/usr/bin/env node
/**
 * ═══════════════════════════════════════════════════════════════════════════
 * سامر — روبوت كنس الأخطاء (Samer — the error sweeper)
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * يمسح الكود والنظام كل ٦ ساعات ويحصر المشاكل في تقرير مجدول:
 *   - أخطاء الكود (imports مكسورة، أخطاء الأنواع في الوضع العميق)
 *   - مشاكل الأداء التي تُبطئ تصفح الموقع (أصول ثقيلة، حزم ضخمة)
 *   - البرمجيات الخاملة: ملفات ميتة غير مستخدمة، ملفات منسوخة، حزم خاملة
 *   - مخلفات وملفات مؤقتة لا لازمة لها
 *
 * الاستخدام:
 *   node scripts/samer-sweep.mjs            فحص بنيوي سريع (لا يحتاج node_modules)
 *   node scripts/samer-sweep.mjs --deep     + فحص الأنواع tsc (يحتاج node_modules)
 *   node scripts/samer-sweep.mjs --no-write يطبع الملخص فقط دون كتابة الملفات
 *
 * المخرجات (تُكتب في مجلد samer/):
 *   samer/report.json   بيانات الآلة — تقرأها الوكالات بأمر «نفذ اوامر سامر»
 *   samer/REPORT.md     التقرير البشري المجدول بالعربية
 *   samer/QUEUE.md      طابور الإصلاح مرتبًا حسب الأولوية
 *
 * خالٍ من الاعتماديات تمامًا (يعمل بدون npm install).
 */

import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'samer');

// ── إعدادات الفحص ──────────────────────────────────────────────────────────
const SKIP_DIRS = new Set([
  '.git', 'node_modules', 'dist', 'build', 'coverage', 'release',
  '.vercel', '.vercel-sim', '.netlify', '.admin-data', '.aistudio',
  'google_drive', '.cache', '.turbo', '.next', '.output', '.svelte-kit',
  'Unselected files', 'samer',
]);

/** الأدلة التي تُنسخ تلقائيًا عند البناء — نفحص أوزانها لكن لا نعتبرها مصادر. */
const BUILD_OUTPUT_DIRS = ['docs'];

const CODE_DIRS = ['src', 'server', 'api', 'scripts', 'tests', 'netlify'];
const CODE_EXTS = new Set(['.ts', '.tsx', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs']);
const TEXT_EXTS = new Set([...CODE_EXTS, '.json', '.yml', '.yaml', '.md', '.html', '.css', '.rules', '.toml']);

const HEAVY_PUB_WARN = 400 * 1024;      // 400KB — يُبطئ التصفح
const HEAVY_PUB_CRIT = 2 * 1024 * 1024; // 2MB — يُبطئ التصفح بشدة
const HEAVY_CHUNK_WARN = 1024 * 1024;   // حزمة JS أكبر من 1MB
const HEAVY_SRC_WARN = 300 * 1024;      // أصول داخل src/
const DUP_MIN_SIZE = 1024;              // الحد الأدنى لحجم الملف في كشف النسخ

// ── أدوات مساعدة ───────────────────────────────────────────────────────────
const issues = [];
let idCounter = 0;

// قائمة استثناءات موثّقة (أخطاء معروفة مقصودة — تُراجع يدويًا وتُوثّق بسببها)
let allowlist = { imports: [], files: [] };
try {
  allowlist = JSON.parse(fs.readFileSync(path.join(ROOT, 'samer', 'allowlist.json'), 'utf8'));
} catch { /* لا قائمة بعد */ }

function isImportAllowed(file, spec) {
  return (allowlist.imports || []).some((a) => a.file === file && a.spec === spec);
}
function isFileAllowed(file) {
  return (allowlist.files || []).some((a) => a.file === file);
}

function addIssue({ category, severity, file, detail, action, autoFixable = false, evidence = '' }) {
  idCounter += 1;
  issues.push({
    id: `SAM-${String(idCounter).padStart(3, '0')}`,
    category,
    severity, // critical | high | medium | low
    file: file || '',
    detail,
    action,
    autoFixable,
    evidence,
  });
}

function walk(dir, out = []) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    if (entry.name === '.DS_Store') {
      addIssue({
        category: 'junk', severity: 'low', file: rel(path.join(dir, entry.name)),
        detail: 'ملف .DS_Store نظامي متخلف داخل المستودع', action: 'حذف الملف وإضافته لـ .gitignore', autoFixable: true,
      });
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      walk(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function rel(p) {
  return path.relative(ROOT, p).split(path.sep).join('/');
}

function sizeOf(p) {
  try {
    return fs.statSync(p).size;
  } catch {
    return 0;
  }
}

function human(n) {
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)}MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(0)}KB`;
  return `${n}B`;
}

function readText(p) {
  try {
    return fs.readFileSync(p, 'utf8');
  } catch {
    return '';
  }
}

// ── جمع الملفات ─────────────────────────────────────────────────────────────
const allFiles = walk(ROOT);
const repoFiles = allFiles.filter((f) => !BUILD_OUTPUT_DIRS.some((d) => rel(f).startsWith(`${d}/`)));
const codeFiles = repoFiles.filter((f) => CODE_EXTS.has(path.extname(f)));
const textFiles = repoFiles.filter((f) => TEXT_EXTS.has(path.extname(f)));

// ═══════════════════════════════════════════════════════════════════════════
// 1) كشف الـ imports المكسورة (أخطاء كود — بدون الحاجة لـ node_modules)
// ═══════════════════════════════════════════════════════════════════════════
const IMPORT_RE = /(?:import|export)\s[^'"]*?from\s+['"]([^'"]+)['"]|import\s+['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|require\s*\(\s*['"]([^'"]+)['"]\s*\)/g;

/** يزيل التعليقات قبل التحليل حتى لا تُحسب الاستيرادات المعلَّقة كاستيرادات حية. */
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:])\/\/[^\n]*/g, '$1 ');
}

function extractImports(source) {
  const specs = [];
  for (const m of stripComments(source).matchAll(IMPORT_RE)) {
    const spec = m[1] || m[2] || m[3] || m[4];
    if (spec) {
      // النمط الذي عُثر عليه: from=static, side-effect, dynamic import, require
      const kind = m[1] ? 'static' : m[2] ? 'side' : m[3] ? 'dynamic' : 'require';
      specs.push({ spec, kind });
    }
  }
  return specs;
}

function resolveRelative(fromFile, spec) {
  if (!spec.startsWith('.') && !spec.startsWith('/')) return null; // حزمة خارجية
  const base = spec.startsWith('/')
    ? path.join(ROOT, spec)
    : path.resolve(path.dirname(fromFile), spec);
  const candidates = [
    base,
    `${base}.ts`, `${base}.tsx`, `${base}.mts`, `${base}.js`, `${base}.jsx`, `${base}.mjs`, `${base}.cjs`,
    path.join(base, 'index.ts'), path.join(base, 'index.tsx'), path.join(base, 'index.js'), path.join(base, 'index.mjs'),
  ];
  // أسلوب TypeScript ESM: './gateway.js' يشير عمليًا إلى gateway.ts أو .tsx
  const stem = base.replace(/\.(js|jsx|mjs|cjs)$/, '');
  if (stem !== base) {
    candidates.push(`${stem}.ts`, `${stem}.tsx`, `${stem}.mts`, `${stem}.cts`);
  }
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null; // غير قابلة للحل
}

const importGraph = new Map(); // file -> [resolved files]
for (const f of codeFiles) {
  const src = readText(f);
  const resolved = [];
  for (const { spec, kind } of extractImports(src)) {
    const target = resolveRelative(f, spec);
    if (target) {
      resolved.push(target);
    } else if (spec.startsWith('.') || spec.startsWith('/')) {
      if (isImportAllowed(rel(f), spec)) continue; // استثناء موثّق في allowlist
      // الاستيراد الديناميكي/require قد يكون داخل نص قالب اختبار — شدة أقل للمراجعة
      const dynamic = kind === 'dynamic' || kind === 'require';
      addIssue({
        category: 'error',
        severity: dynamic ? 'medium' : 'critical',
        file: rel(f),
        detail: dynamic
          ? `استيراد ديناميكي/require لا يُحل إلى ملف: '${spec}' — قد يكون داخل نص قالب؛ يحتاج مراجعة`
          : `استيراد مكسور لا يُحل إلى أي ملف: '${spec}'`,
        action: 'إصلاح المسار أو حذف الاستيراد الميت', autoFixable: false,
        evidence: spec,
      });
    }
  }
  importGraph.set(f, resolved);
}

// ═══════════════════════════════════════════════════════════════════════════
// 2) البرمجيات الخاملة: ملفات غير قابلة للوصول من أي نقطة دخول
// ═══════════════════════════════════════════════════════════════════════════
function buildRoots() {
  const roots = new Set();
  const addIf = (p) => {
    const full = path.join(ROOT, p);
    if (fs.existsSync(full)) roots.add(full);
  };

  // نقطة دخول المتصفح
  const indexHtml = readText(path.join(ROOT, 'index.html'));
  for (const m of indexHtml.matchAll(/src=["']([^"']+\.tsx?)["']/g)) {
    addIf(m[1].replace(/^\//, ''));
  }
  addIf('src/main.tsx');
  addIf('src/vite-env.d.ts');

  // دوال الخوادم (نقاط دخول تلقائية)
  for (const f of repoFiles) {
    const r = rel(f);
    if (r.startsWith('api/') && CODE_EXTS.has(path.extname(f))) roots.add(f);
    if (r.startsWith('netlify/functions/') && CODE_EXTS.has(path.extname(f))) roots.add(f);
    if (r === 'server.ts') roots.add(f);
  }

  // الملفات المذكورة في package.json (سكربتات + postinstall + اختبارات)
  // أي مسار ينتهي بامتداد كود ويحتوي مجلدًا يُعتبر نقطة دخول محتملة
  const pathLikeRe = /[\w@./-]+\/[\w./-]+\.(?:ts|tsx|mjs|cjs|js)\b/g;
  const pkgText = readText(path.join(ROOT, 'package.json'));
  for (const m of pkgText.matchAll(pathLikeRe)) {
    addIf(m[0]);
  }

  // الملفات المذكورة في سير العمل (GitHub Actions)
  for (const f of repoFiles) {
    const r = rel(f);
    if (!r.startsWith('.github/')) continue;
    for (const m of readText(f).matchAll(pathLikeRe)) {
      addIf(m[0]);
    }
  }

  // ملفات الإعداد في الجذر
  for (const name of ['vite.config.ts', 'eslint.config.mjs', 'firebase.json', 'firebase.emulator.json']) {
    addIf(name);
  }
  return roots;
}

const entryRoots = buildRoots();

// انتشار قابلية الوصول من نقاط الدخول (BFS على رسم الاستيرادات)
const reachable = new Set();
const queue = [...entryRoots].filter((f) => fs.existsSync(f));
while (queue.length > 0) {
  const cur = queue.pop();
  if (reachable.has(cur)) continue;
  reachable.add(cur);
  for (const next of importGraph.get(cur) || []) {
    if (!reachable.has(next)) queue.push(next);
  }
}

// ملفات النصوص الكاملة — لكشف الاستيرادات الديناميكية بالاسم
const allTextJoined = codeFiles.map((f) => readText(f)).join('\n');

for (const f of repoFiles) {
  const r = rel(f);
  const ext = path.extname(f).toLowerCase();
  const inCodeScope = CODE_DIRS.some((d) => r.startsWith(`${d}/`));
  const isRootConfig = !r.includes('/') && CODE_EXTS.has(ext);
  if (!CODE_EXTS.has(ext) && ext !== '.css') continue; // الكود والأنماط فقط
  if (!inCodeScope && !isRootConfig) continue;
  if (reachable.has(f)) continue;
  if (isFileAllowed(r)) continue; // استثناء موثّق في allowlist
  // حماية من الإيجابيات الكاذبة: أسماء ملفات تُذكر كسلاسل (تحميل ديناميكي)
  const base = path.basename(f);
  const weaklyReferenced = allTextJoined.includes(base) && allTextJoined.includes(base.replace(path.extname(f), ''));

  // ملفات الاختبارات مرجعها الوحيد npm scripts — تم تغطيتها في buildRoots
  const isTest = r.startsWith('tests/');
  const isHelper = r.startsWith('tests/helpers/');

  if (weaklyReferenced && !isTest) {
    addIssue({
      category: 'dead-code', severity: 'low', file: r,
      detail: 'الملف لا يُستورد مباشرة لكن اسمه يُذكر في الكود (تحميل ديناميكي محتمل) — يحتاج مراجعة نشاطه',
      action: 'التأكد من استخدامه فعليًا وإلا حذفه', autoFixable: false,
    });
  } else if (!isHelper) {
    addIssue({
      category: 'dead-code', severity: isTest || isRootConfig ? 'medium' : 'high', file: r,
      detail: isTest
        ? 'ملف اختبار غير مذكور في أي أمر npm — اختبار خامل لا يُنفَّذ'
        : 'ملف غير قابل للوصول من أي نقطة دخول — برمجية خاملة بلا نشاط أو تأثير',
      action: isTest ? 'ربطه بأمر test مناسب أو حذفه' : 'حذف الملف أو ربطه بالمشروع إذا كان مطلوبًا',
      autoFixable: false,
    });
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 3) الملفات المنسوخة (محتوى متطابق)
// ═══════════════════════════════════════════════════════════════════════════
const hashGroups = new Map();
for (const f of repoFiles) {
  const r = rel(f);
  if (r === 'package.json' || r === 'tsconfig.json') continue;
  const sz = sizeOf(f);
  if (sz < DUP_MIN_SIZE) continue;
  const hash = createHash('sha256').update(fs.readFileSync(f)).digest('hex');
  if (!hashGroups.has(hash)) hashGroups.set(hash, []);
  hashGroups.get(hash).push({ file: r, size: sz });
}
for (const [hash, group] of hashGroups) {
  if (group.length < 2) continue;
  const names = group.map((g) => g.file).join(' , ');
  addIssue({
    category: 'duplicates', severity: group[0].size > 100 * 1024 ? 'high' : 'medium',
    file: group[0].file,
    detail: `${group.length} نسخ متطابقة (${human(group[0].size)} لكل نسخة): ${names}`,
    action: 'إبقاء نسخة واحدة وحذف الباقي أو استبدالها بروابط',
    autoFixable: false,
    evidence: hash.slice(0, 12),
  });
}

// ═══════════════════════════════════════════════════════════════════════════
// 4) الأصول الثقيلة التي تُبطئ تصفح الموقع
// ═══════════════════════════════════════════════════════════════════════════
for (const f of allFiles) {
  const r = rel(f);
  const sz = sizeOf(f);
  const ext = path.extname(f).toLowerCase();

  // أصول تُحمَّل تلقائيًا مع الصفحة (صور/خطوط/فيديو) — تؤثر مباشرة في سرعة التصفح
  const autoLoaded = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.woff2'].includes(ext);
  // مستندات تُحمَّل عند الطلب فقط (رابط تحميل) — لا تؤثر في تحميل الصفحة ما لم يضغطها المستخدم
  const onDemand = ['.pdf', '.zip', '.epub', '.docx', '.xlsx'].includes(ext);

  if (r.startsWith('public/') && autoLoaded && sz > HEAVY_PUB_WARN) {
    addIssue({
      category: 'perf', severity: sz > HEAVY_PUB_CRIT ? 'critical' : 'high', file: r,
      detail: `أصل ثقيل يصل للمتصفح تلقائيًا (${human(sz)}) — يُبطئ تحميل الموقع`,
      action: 'ضغطه (webp/avif/أبعاد أقل) أو نقله خارج المسارات الأساسية أو حذفه',
      autoFixable: false,
    });
  }
  if (r.startsWith('public/') && onDemand && sz > HEAVY_PUB_WARN) {
    addIssue({
      category: 'perf', severity: sz > 5 * 1024 * 1024 ? 'high' : 'medium', file: r,
      detail: `مستند تحميل عند الطلب بحجم ${human(sz)} — يُبطئ التنزيل عند الضغط (لا يمنع تحميل الصفحة)`,
      action: 'ضغطه (جودة صور أقل/أبعاد أصغر) أو تقسيمه أو حذفه إن كان مخلفًا',
      autoFixable: false,
    });
  }
  if (r.startsWith('docs/assets/') && ext === '.js' && sz > HEAVY_CHUNK_WARN) {
    addIssue({
      category: 'perf', severity: 'high', file: r,
      detail: `حزمة JS منشورة بحجم ${human(sz)} — تُبطئ فتح الصفحات`,
      action: 'تقسيم الكود (code splitting) أو تحميله كسولة ثم إعادة البناء',
      autoFixable: false,
    });
  }
  if (r.startsWith('src/') && (autoLoaded || onDemand) && sz > HEAVY_SRC_WARN) {
    addIssue({
      category: 'perf', severity: 'medium', file: r,
      detail: `أصل ثقيل داخل src/ (${human(sz)}) يدخل في البناء`,
      action: 'نقله إلى public/ مضغوطًا أو استبداله بنسخة أصغر', autoFixable: false,
    });
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 5) الحزم الخاملة + ملفات القفل المكررة
// ═══════════════════════════════════════════════════════════════════════════
const pkg = JSON.parse(readText(path.join(ROOT, 'package.json')) || '{}');
const allDeps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };

// نص كل الملفات النصية خارج ملفات القفل و package.json نفسه — لبحث الاستخدام
const searchableText = [
  ...textFiles.filter((f) => !['package-lock.json', 'bun.lock', 'package.json'].includes(rel(f))),
  ...repoFiles.filter((f) => rel(f).startsWith('.github/')),
].map((f) => readText(f)).join('\n');

// نص سطر الأوامر (سكربتات npm + سير العمل) — لكشف استخدام الحزم كأدوات CLI
const cliText = [
  ...Object.values(pkg.scripts || {}),
  ...repoFiles.filter((f) => rel(f).startsWith('.github/')).map((f) => readText(f)),
].join('\n');

for (const dep of Object.keys(allDeps)) {
  // @types/x يُعتبر مستخدمًا إذا كانت الحزمة x نفسها مستخدمة
  const probe = dep.startsWith('@types/')
    ? [dep, dep.slice('@types/'.length)]
    : [dep];
  // أسماء أوامر CLI الشائعة التي تختلف عن اسم الحزمة
  const BIN_ALIASES = { typescript: ['tsc'], 'firebase-tools': ['firebase'] };
  const names = [...probe, ...(BIN_ALIASES[dep] || [])];
  const used = names.some((name) => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
    // استيراد صريح في أي كود
    const imported = new RegExp(`['"\`]${escaped}(/|['"\`])`).test(searchableText);
    // استخدام كأداة سطر أوامر (eslint, firebase-tools, tsx ...)
    const asCli = new RegExp(`(^|[^\\w@/-])${escaped}([^\\w@/-]|$)`).test(cliText);
    return imported || asCli;
  });
  if (!used) {
    addIssue({
      category: 'deps', severity: 'medium', file: 'package.json',
      detail: `الحزمة '${dep}' غير مستوردة في أي كود أو سكربت — حزمة خاملة`,
      action: `التحقق ثم إزالتها: npm uninstall ${dep}`,
      autoFixable: true,
      evidence: dep,
    });
  }
}

const hasNpmLock = fs.existsSync(path.join(ROOT, 'package-lock.json'));
const hasBunLock = fs.existsSync(path.join(ROOT, 'bun.lock'));
if (hasNpmLock && hasBunLock) {
  addIssue({
    category: 'deps', severity: 'medium', file: 'bun.lock',
    detail: 'ملفا قفل مكرران (package-lock.json + bun.lock) — مصدر حيرة وتضارب للتبعيات',
    action: 'تثبيت مدير حزم واحد وحذف ملف القفل الآخر', autoFixable: true,
    evidence: 'package-lock.json + bun.lock',
  });
}

// ═══════════════════════════════════════════════════════════════════════════
// 6) المخلفات: ملفات مؤقتة/عالقة في الجذر
// ═══════════════════════════════════════════════════════════════════════════
for (const f of repoFiles) {
  const r = rel(f);
  const base = path.basename(f);
  const ext = path.extname(f).toLowerCase();

  // ملفات مؤقتة بأي مكان
  if (/(^|[._-])(tmp|temp|backup|bak|old|copy)([._-]|$)/i.test(base) || base.endsWith('~') || ext === '.log') {
    addIssue({
      category: 'junk', severity: 'medium', file: r,
      detail: 'ملف مؤقت/نسخة احتياطية داخل المستودع — مخلفة لا لازمة لها',
      action: 'حذفه من المستودع', autoFixable: true,
    });
    continue;
  }

  // ملفات ثنائية عالقة في جذر المستودع
  if (!r.includes('/') && ['.pdf', '.zip', '.png', '.jpg', '.jpeg', '.mp4', '.docx', '.xlsx'].includes(ext)) {
    addIssue({
      category: 'junk', severity: 'high', file: r,
      detail: `ملف ${ext.slice(1).toUpperCase()} عالق في جذر المستودع (${human(sizeOf(f))}) — مخرَج فحص منشور بالخطأ`,
      action: 'نقله إلى مجلد أرشيفي خارج المستودع أو حذفه إن كان مخرَج تشغيل',
      autoFixable: true,
    });
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// 7) بقايا التصحيح + TODO داخل المصدر
// ═══════════════════════════════════════════════════════════════════════════
let debugCount = 0;
let todoCount = 0;
for (const f of codeFiles) {
  const r = rel(f);
  if (r.startsWith('tests/') || r.startsWith('scripts/')) continue;
  const src = readText(f);
  for (const line of src.split('\n')) {
    if (/\bconsole\.(log|debug|dir|trace)\s*\(/.test(line) && !/eslint|samer:allow/.test(line)) {
      debugCount += 1;
      if (debugCount <= 15) {
        addIssue({
          category: 'hygiene', severity: 'low', file: r,
          detail: `أثر تصحيح console.* في الإنتاج: ${line.trim().slice(0, 90)}`,
          action: 'حذفه أو استبداله بـ logger مناسب', autoFixable: true,
        });
      }
    }
    if (/(?:\/\/|\/\*|#)\s*[^\n]*\b(TODO|FIXME|HACK|XXX)\b/.test(line)) {
      todoCount += 1;
      if (todoCount <= 15) {
        addIssue({
          category: 'hygiene', severity: 'low', file: r,
          detail: `تعليق معلَّق غير مُنجز: ${line.trim().slice(0, 90)}`,
          action: 'تنفيذه أو حذف التعليق', autoFixable: false,
        });
      }
    }
  }
}
if (debugCount > 15) {
  addIssue({
    category: 'hygiene', severity: 'low', file: '(متعدد)',
    detail: `إجمالي آثار console.* غير المعروضة: ${debugCount - 15} إضافية`,
    action: 'حذفها جميعًا', autoFixable: true,
  });
}
if (todoCount > 15) {
  addIssue({
    category: 'hygiene', severity: 'low', file: '(متعدد)',
    detail: `إجمالي TODO/FIXME غير المعروضة: ${todoCount - 15} إضافية`,
    action: 'مطابقتها وتنفيذها', autoFixable: false,
  });
}

// ═══════════════════════════════════════════════════════════════════════════
// 8) الوضع العميق: فحص الأنواع tsc (يحتاج node_modules)
// ═══════════════════════════════════════════════════════════════════════════
const deep = process.argv.includes('--deep');
const hasNodeModules = fs.existsSync(path.join(ROOT, 'node_modules', 'typescript'));
let typecheckStatus = 'skipped';
if (deep && hasNodeModules) {
  try {
    execSync('npx tsc --noEmit --pretty false', { cwd: ROOT, stdio: 'pipe', encoding: 'utf8', timeout: 240_000 });
    typecheckStatus = 'pass';
  } catch (err) {
    typecheckStatus = 'fail';
    const out = `${err.stdout || ''}\n${err.stderr || ''}`;
    const lines = out.split('\n').filter((l) => /error TS\d+/.test(l));
    for (const line of lines.slice(0, 30)) {
      const m = line.match(/^(.+?)\((\d+),(\d+)\): error (TS\d+): (.*)$/);
      addIssue({
        category: 'error', severity: 'critical',
        file: m ? m[1] : '(tsc)',
        detail: m ? `${m[4]}: ${m[5].trim()}` : line.trim(),
        action: 'إصلاح خطأ الأنواع', autoFixable: false,
      });
    }
    if (lines.length > 30) {
      addIssue({
        category: 'error', severity: 'critical', file: '(tsc)',
        detail: `أخطاء أنواع إضافية غير معروضة: ${lines.length - 30}`,
        action: 'تشغيل npm run lint لعرضها كاملة', autoFixable: false,
      });
    }
  }
} else if (deep && !hasNodeModules) {
  typecheckStatus = 'unavailable';
}

// ═══════════════════════════════════════════════════════════════════════════
// التصنيف والترتيب
// ═══════════════════════════════════════════════════════════════════════════
const SEV_ORDER = { critical: 0, high: 1, medium: 2, low: 3 };
const SEV_AR = { critical: '🔴 حرج', high: '🟠 عالي', medium: '🟡 متوسط', low: '🔵 منخفض' };
const CAT_AR = {
  error: 'أخطاء كود',
  perf: 'أداء التصفح',
  'dead-code': 'برمجيات خاملة',
  duplicates: 'نسخ مكررة',
  deps: 'حزم خاملة',
  junk: 'مخلفات وملفات مؤقتة',
  hygiene: 'نظافة الكود',
};

issues.sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity] || a.category.localeCompare(b.category));

const bySeverity = { critical: 0, high: 0, medium: 0, low: 0 };
const byCategory = {};
for (const i of issues) {
  bySeverity[i.severity] += 1;
  byCategory[i.category] = (byCategory[i.category] || 0) + 1;
}

const report = {
  tool: 'سامر (Samer sweep)',
  version: 1,
  generatedAt: new Date().toISOString(),
  mode: deep ? 'deep' : 'structural',
  typecheckStatus,
  entryPoints: entryRoots.size,
  summary: { total: issues.length, bySeverity, byCategory },
  issues,
  queue: issues.map((i) => i.id),
};

// ═══════════════════════════════════════════════════════════════════════════
// كتابة المخرجات
// ═══════════════════════════════════════════════════════════════════════════
function renderReportMd() {
  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const rows = issues.map((i) =>
    `| ${i.id} | ${CAT_AR[i.category] || i.category} | ${SEV_AR[i.severity]} | \`${i.file}\` | ${i.detail.replace(/\|/g, '\\|')} | ${i.action.replace(/\|/g, '\\|')} |`);

  const summaryRows = Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .map(([cat, n]) => `| ${CAT_AR[cat] || cat} | ${n} |`);

  return `# تقرير سامر — كنس الأخطاء والبرمجيات الخاملة

> **هذا مستند آلي.** يُحدَّث كل ٦ ساعات تلقائيًا. لا تعدّله يدويًا — عدّل الكود ثم أعد الكنس.

- **وقت الفحص:** ${now} (UTC)
- **الوضع:** ${deep ? 'عميق (يشمل فحص الأنواع)' : 'بنيوي'} — حالة فحص الأنواع: **${report.typecheckStatus}**
- **نقاط الدخول المكتشفة:** ${report.entryPoints}
- **إجمالي المشاكل:** ${report.summary.total}

## الملخص حسب الخطورة

| الخطورة | العدد |
|---|---|
| 🔴 حرج | ${bySeverity.critical} |
| 🟠 عالي | ${bySeverity.high} |
| 🟡 متوسط | ${bySeverity.medium} |
| 🔵 منخفض | ${bySeverity.low} |

## الملخص حسب الفئة

| الفئة | العدد |
|---|---|
${summaryRows.join('\n')}

## جدول المشاكل (حصر وجدولة)

| المعرّف | الفئة | الخطورة | الملف | وصف المشكلة | الإجراء المطلوب |
|---|---|---|---|---|---|
${rows.join('\n')}

---

**طابور الإصلاح:** يُنفَّذ بأمر «**نفذ اوامر سامر**» — يقرأ الوكيل ملف \`samer/report.json\` ويطبّق الإجراءات حسب الأولوية المذكورة في [\`samer/QUEUE.md\`](QUEUE.md).
`;
}

function renderQueueMd() {
  const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
  const blocks = issues.map((i) =>
    `- [ ] **${i.id}** (${SEV_AR[i.severity]} — ${CAT_AR[i.category] || i.category}) \`${i.file}\`
  - المشكلة: ${i.detail}
  - الإجراء: ${i.action}${i.autoFixable ? ' _(قابل للإصلاح الآلي)_' : ''}`);
  return `# طابور إصلاح سامر

> يُنفَّذ هذا الطابور بأمر «**نفذ اوامر سامر**» — يقرأ الوكيل \`samer/report.json\` ثم يُصلح العناصر بالترتيب.
> بعد كل جلسة إصلاح أعد تشغيل \`npm run samer\` لإقفال العناصر المنقشعة.

**آخر تحديث:** ${now} (UTC) — **المتبقي:** ${issues.length} عنصرًا

## الأولوية القصوى (حرج/عالي) — تُنفَّذ أولًا

${blocks.filter((_, idx) => issues[idx].severity === 'critical' || issues[idx].severity === 'high').join('\n') || '- لا يوجد'}

## أولوية متوسطة

${blocks.filter((_, idx) => issues[idx].severity === 'medium').join('\n') || '- لا يوجد'}

## أولوية منخفضة (نظافة)

${blocks.filter((_, idx) => issues[idx].severity === 'low').join('\n') || '- لا يوجد'}
`;
}

const write = !process.argv.includes('--no-write');
if (write) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, 'report.json'), `${JSON.stringify(report, null, 2)}\n`);
  fs.writeFileSync(path.join(OUT_DIR, 'REPORT.md'), renderReportMd());
  fs.writeFileSync(path.join(OUT_DIR, 'QUEUE.md'), renderQueueMd());
}

// الملخص على الطرفية
console.log('══════════════ سامر — كنس الأخطاء ══════════════');
console.log(`الوقت: ${report.generatedAt}  |  الوضع: ${report.mode}  |  فحص الأنواع: ${report.typecheckStatus}`);
console.log(`نقاط الدخول: ${report.entryPoints}  |  إجمالي المشاكل: ${report.summary.total}`);
for (const [sev, n] of Object.entries(bySeverity)) {
  if (n > 0) console.log(`  ${SEV_AR[sev]}: ${n}`);
}
for (const [cat, n] of Object.entries(byCategory)) {
  console.log(`  ${CAT_AR[cat] || cat}: ${n}`);
}
if (write) console.log('التقارير مكتوبة في samer/ (REPORT.md, QUEUE.md, report.json)');
console.log('الأمر التالي: «نفذ اوامر سامر» — ليقرأ الوكيل الطابور ويصلحه.');
