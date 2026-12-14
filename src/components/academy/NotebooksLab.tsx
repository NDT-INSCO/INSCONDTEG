/**
 * The Notebooks lab — the Kaggle path, wired to what the site actually has.
 *
 * Three things happen here and nothing else does:
 *
 *  1. **Export** — the authored bilingual Academy lessons become the four files a
 *     Kaggle Dataset needs. Built in the browser from data already in the bundle,
 *     so there is no server, no key and no account to connect.
 *  2. **Train** — the same bundle ships `insco_train_lora.ipynb`, a real notebook
 *     pinned to a small open model, a free Kaggle GPU and `/kaggle/working` output.
 *  3. **Benchmark** — `insco_benchmark.ipynb` asks the *live* tutor a fixed set of
 *     questions and writes `insco-benchmark.json`; this page validates that report
 *     and shows the numbers it contains. Nothing is scored here: retrieval,
 *     confidence and latency are measured by the gateway, not judged by us.
 *
 * The honest limits are printed on the page, not hidden in a tooltip: Kaggle is
 * not connected to the site, the export never leaves the browser, and a lower
 * loss is a signal — never engineering approval.
 */
import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FileJson,
  FileUp,
  FlaskConical,
  Gauge,
  GraduationCap,
  Loader2,
  Package,
  PlayCircle,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { Language } from '../../types';
import {
  buildBenchmarkCases,
  buildNotebookDatasetFiles,
  buildNotebookStarterZip,
  buildZip,
  NOTEBOOK_BASE_MODEL,
  NOTEBOOK_CASES,
  NOTEBOOK_GATEWAY,
  parseBenchmarkReport,
  type BenchmarkReport,
} from '../../ai/notebookHub';
import { compareBenchmarkReports, type DriftReport } from '../../ai/notebookDrift';
import { parseGuardianReport, type GuardianCycle } from '../../ai/siteGuardian';
import { loadTrainingCorpus, type CorpusResult } from '../../ai/trainingCorpusLoader';
import type { ReviewSheet } from '../../ai/corpusReview';

interface NotebooksLabProps {
  language: Language;
  /** Where the training path goes next: the academy's lesson library. */
  onOpenLibrary?: () => void;
}

type Status = { tone: 'ok' | 'warn' | 'error'; text: string } | null;

const KAGGLE = {
  home: 'https://www.kaggle.com/',
  datasets: 'https://www.kaggle.com/datasets',
  newNotebook: 'https://www.kaggle.com/code',
  learn: 'https://www.kaggle.com/learn',
} as const;

const CARD = 'rounded-2xl border border-slate-700/70 bg-[#0d1028]/90 p-4 sm:p-5 space-y-3';
const BTN = 'inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-black transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed';
const PRIMARY = `${BTN} bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 hover:brightness-110`;
const GHOST = `${BTN} border border-slate-600 bg-slate-900 text-slate-200 hover:border-cyan-400 hover:text-white`;

function download(text: string | Uint8Array, name: string, mime: string): void {
  // A Blob URL is created and revoked in the same click: nothing is uploaded, and
  // nothing is left in memory after the download starts.
  const part: BlobPart = typeof text === 'string' ? text : (text as unknown as BlobPart);
  const url = URL.createObjectURL(new Blob([part], { type: mime }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = name;
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

const int = (value: number) => new Intl.NumberFormat('en-US').format(value);

export const NotebooksLab: React.FC<NotebooksLabProps> = ({ language, onOpenLibrary }) => {
  const isAr = language === 'ar';
  const tr = (ar: string, en: string) => (isAr ? ar : en);

  const [caseLimit, setCaseLimit] = useState(12);
  const [busy, setBusy] = useState<'zip' | 'dataset' | null>(null);
  const [status, setStatus] = useState<Status>(null);
  const [reportStatus, setReportStatus] = useState<Status>(null);
  const [report, setReport] = useState<BenchmarkReport | null>(null);
  const [reportName, setReportName] = useState('');
  const reportInput = useRef<HTMLInputElement>(null);
  const cycleInput = useRef<HTMLInputElement>(null);
  // The previous accepted run stays in this browser session only: no server keeps it.
  const [previous, setPrevious] = useState<{ report: BenchmarkReport; name: string } | null>(null);
  const [drift, setDrift] = useState<DriftReport | null>(null);
  // The 12-hour cycle report, if someone loads the committed guardian/latest.json.
  const [cycle, setCycle] = useState<{ cycle: GuardianCycle; name: string } | null>(null);
  // The wider training corpus: heavy data, so it is loaded on request only.
  const [corpus, setCorpus] = useState<CorpusResult | null>(null);
  const [corpusStatus, setCorpusStatus] = useState<Status>(null);
  const [corpusBusy, setCorpusBusy] = useState(false);
  // Built once with the corpus, not on every render: 144 rows is cheap but pointless to redo.
  const [sheet, setSheet] = useState<ReviewSheet | null>(null);
  const [cycleStatus, setCycleStatus] = useState<Status>(null);

  // Built once per session: the dataset is a few hundred KB of deterministic text.
  const dataset = useMemo(() => {
    try {
      return buildNotebookDatasetFiles();
    } catch {
      return null;
    }
  }, []);
  const cases = useMemo(() => buildBenchmarkCases(caseLimit), [caseLimit]);
  const gateway = NOTEBOOK_GATEWAY.hosted;

  const say = useCallback((tone: 'ok' | 'warn' | 'error', ar: string, en: string) => {
    setStatus({ tone, text: isAr ? ar : en });
  }, [isAr]);

  const saveBundle = useCallback(() => {
    setBusy('zip');
    try {
      const bundle = buildNotebookStarterZip({ gatewayBase: gateway, cases: caseLimit });
      download(bundle.zip, bundle.fileName, 'application/zip');
      say('ok',
        `تم إنشاء الحزمة (${Math.round(bundle.zip.byteLength / 1024)} ك.ب): بيانات + نوتبوك التدريب + نوتبوك التقييم.`,
        `Bundle written (${Math.round(bundle.zip.byteLength / 1024)} KB): data + training notebook + benchmark notebook.`);
    } catch {
      say('error', 'تعذر إنشاء الحزمة في هذا المتصفح.', 'The bundle could not be built in this browser.');
    } finally {
      setBusy(null);
    }
  }, [caseLimit, gateway, say]);

  const saveDataset = useCallback(() => {
    if (!dataset) return;
    setBusy('dataset');
    try {
      const stamp = dataset.generatedAt.slice(0, 10);
      // One ZIP for the dataset alone: Kaggle accepts a multi-file upload, not
      // four separate browser downloads you then have to find again.
      const zip = buildZip(dataset.files.map(file => ({ name: file.name, text: file.text, date: new Date(dataset.generatedAt) })));
      download(zip, `insco-kaggle-dataset-${stamp}.zip`, 'application/zip');
      say('ok',
        `جاهز للرفع على Kaggle كـ Dataset خاص: ${dataset.trainExamples} مثال تدريب و${dataset.validationExamples} مثال تحقق.`,
        `Ready for a private Kaggle Dataset: ${dataset.trainExamples} train and ${dataset.validationExamples} validation examples.`);
    } finally {
      setBusy(null);
    }
  }, [dataset, say]);

  const openReport = useCallback(async (file: File) => {
    setReportName(file.name);
    setReport(null);
    if (file.size > 512 * 1024) {
      setReportStatus({ tone: 'error', text: isAr ? 'الملف أكبر من 512 ك.ب؛ تأكد أنه تقرير المعمل.' : 'The file is larger than 512 KB; check that it is a lab report.' });
      return;
    }
    const text = await file.text();
    const parsed = parseBenchmarkReport(text);
    if (!parsed.ok || !parsed.report) {
      setReportStatus({ tone: 'error', text: (isAr ? 'تقرير غير صالح: ' : 'Invalid report: ') + parsed.errors.slice(0, 3).join(' · ') });
      return;
    }
    setDrift(previous ? compareBenchmarkReports(previous.report, parsed.report) : compareBenchmarkReports(null, parsed.report));
    setReport(parsed.report);
    setReportStatus({ tone: 'ok', text: isAr ? 'تقرير مقبول — الأرقام محسوبة من الصفوف نفسها.' : 'Report accepted — totals recomputed from the rows.' });
  }, [isAr, previous]);

  const openGuardianReport = useCallback(async (file: File) => {
    const parsed = parseGuardianReport(await file.text());
    if (!parsed.ok || !parsed.report || parsed.report.cycles.length === 0) {
      setCycle(null);
      setCycleStatus({ tone: 'error', text: (isAr ? 'تقرير حارس غير صالح: ' : 'Invalid guardian report: ') + parsed.errors.slice(0, 3).join(' · ') });
      return;
    }
    setCycle({ cycle: parsed.report.cycles[parsed.report.cycles.length - 1], name: file.name });
    setCycleStatus({ tone: 'ok', text: isAr ? 'تقرير الحارس مقبول — الأرقام مقاسة من ملفات الموقع.' : 'Guardian report accepted — measured from the site files.' });
  }, [isAr]);

  const runCorpus = useCallback(async () => {
    if (corpus || corpusBusy) return;
    setCorpusBusy(true);
    setCorpusStatus(null);
    const loaded = await loadTrainingCorpus();
    setCorpusBusy(false);
    if (!loaded.ok) {
      setCorpusStatus({
        tone: 'error',
        text: (isAr ? 'تعذّر تحميل بيانات المصادر: ' : 'The source data could not be loaded: ') + loaded.error,
      });
      return;
    }
    setCorpus(loaded.result);
    setSheet(loaded.result.reviewSheet());
    const trainable = loaded.result.trainable.length;
    const total = loaded.result.samples.length;
    setCorpusStatus({
      tone: trainable < total ? 'warn' : 'ok',
      text: isAr
        ? `${total} عيّنة من كل المصادر، منها ${trainable} صالحة للتدريب فقط — الباقي ينتظر مرجعًا.`
        : `${total} samples across all sources, of which only ${trainable} are trainable — the rest wait for a reference.`,
    });
  }, [corpus, corpusBusy, isAr]);

  const saveSheet = useCallback((which: 'md' | 'csv') => {
    if (!corpus) return;
    if (which === 'md') download(corpus.reviewMarkdown(), 'insco-corpus-review-sheet.md', 'text/markdown');
    else download(corpus.reviewCsv(), 'insco-corpus-review-sheet.csv', 'text/csv');
  }, [corpus]);

  const saveCorpus = useCallback((which: 'all' | 'trainable') => {
    if (!corpus) return;
    const jsonl = which === 'all' ? corpus.samplesJsonl() : corpus.trainableJsonl();
    download(jsonl, which === 'all' ? 'insco-corpus-review.jsonl' : 'insco-corpus-trainable.jsonl', 'application/x-ndjson');
  }, [corpus]);

  const acceptAsBaseline = useCallback(() => {
    if (!report) return;
    setPrevious({ report, name: reportName || 'report' });
    setDrift(null);
    setReportStatus({
      tone: 'ok',
      text: isAr
        ? 'حُفظ هذا التشغيل كخط أساس في الجلسة الحالية فقط. حمّل التقرير القادم وسيُقارن به تلقائيًا.'
        : 'Saved as the baseline for this browser session only. Load the next report and it is compared automatically.',
    });
  }, [isAr, report, reportName]);

  const pct = report && report.totals.answered > 0
    ? Math.round((report.totals.confident / report.totals.answered) * 100)
    : 0;

  return (
    <div className="space-y-5" data-testid="notebooks-lab">
      {/* ── header ─────────────────────────────────────────────── */}
      <div className="rounded-2xl border-2 border-emerald-500/40 bg-gradient-to-br from-[#0b1b1d] to-[#0b0c1c] p-5 sm:p-7 space-y-3">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 font-mono">
          <FlaskConical className="w-4 h-4" aria-hidden="true" />
          <span>INSCO · NOTEBOOKS LAB · KAGGLE</span>
        </div>
        <h3 className="text-2xl font-black text-white">
          {tr('معمل النوتبوكس: من مكتبة الأكاديمية إلى Kaggle — مجانًا وبدون مفاتيح', 'Notebooks lab: from the Academy library to Kaggle — free, no keys')}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-3xl">
          {tr(
            'يصدر المعمل الدروس ثنائية اللغة بصيغة تدريب، ويولّد نوتبوك تدريب LoRA على كرت شاشة مجاني في Kaggle، ونوتبوك تقييم يسأل مستشار الموقع الحقيقي ويقيس ما أجاب. لا يُرفع شيء تلقائيًا ولا يحتاج الموقع إلى حسابك أو توكن Kaggle.',
            'The lab exports the bilingual lessons as tuning data, writes a LoRA training notebook for a free Kaggle GPU, and a benchmark notebook that asks the live site tutor and measures what it answered. Nothing uploads by itself, and the site never needs your Kaggle account or token.')}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <a className={GHOST} href={KAGGLE.datasets} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />{tr('Kaggle Datasets', 'Kaggle Datasets')}
          </a>
          <a className={GHOST} href={KAGGLE.newNotebook} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />{tr('Kaggle Notebooks', 'Kaggle Notebooks')}
          </a>
          <a className={GHOST} href={KAGGLE.learn} target="_blank" rel="noopener noreferrer">
            <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />{tr('تعلّم Kaggle مجانًا', 'Kaggle Learn (free)')}
          </a>
        </div>
      </div>

      {/* ── 1 · bundle ─────────────────────────────────────────── */}
      <section className={CARD} aria-labelledby="lab-step-1">
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-cyan-400" aria-hidden="true" />
          <h4 id="lab-step-1" className="text-sm font-black text-white">
            {tr('1 · الحزمة الكاملة (بيانات + نوتبوكان)', '1 · The full bundle (data + two notebooks)')}
          </h4>
        </div>
        <p className="text-xs text-slate-400">
          {tr(
            'ملف ZIP واحد: train/validation بصيغة JSONL، وملف وصف Dataset، ونوتبوك التدريب، ونوتبوك التقييم، وملف بدء سريع. كل شيء مبني في المتصفح من دروس الأكاديمية المُؤلَّفة فقط.',
            'One ZIP: train/validation JSONL, the Dataset descriptor, the training notebook, the benchmark notebook and a quick-start file. Built in the browser from the authored Academy lessons only.')}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" className={PRIMARY} onClick={saveBundle} disabled={busy !== null} data-testid="notebooks-download-bundle">
            {busy === 'zip' ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Download className="w-4 h-4" aria-hidden="true" />}
            {tr('تنزيل الحزمة (ZIP)', 'Download the bundle (ZIP)')}
          </button>
          <label className="flex items-center gap-2 text-[11px] text-slate-400" htmlFor="notebooks-case-limit">
            {tr('أسئلة التقييم', 'Benchmark questions')}
            <select
              id="notebooks-case-limit"
              className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 text-xs font-bold text-slate-200"
              value={caseLimit}
              onChange={event => setCaseLimit(Number(event.target.value))}
            >
              {[6, 12, 24].map(value => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </label>
        </div>
        {dataset && (
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
            {[
              { label: tr('دروس مُؤلَّفة', 'authored lessons'), value: int(dataset.lessons) },
              { label: tr('أمثلة تدريب', 'train examples'), value: int(dataset.trainExamples) },
              { label: tr('أمثلة تحقق', 'held-out examples'), value: int(dataset.validationExamples) },
              { label: tr('أسئلة التقييم', 'benchmark questions'), value: int(cases.length) },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/60 px-2 py-2">
                <dt className="text-[10px] text-slate-400">{item.label}</dt>
                <dd className="text-sm font-black text-cyan-300 font-mono tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <details className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
          <summary className="cursor-pointer text-[11px] font-bold text-slate-300">
            {tr('4 خطوات فقط على Kaggle (مجانًا)', 'Four steps on Kaggle (free)')}
          </summary>
          <ol className="mt-2 list-decimal ms-5 space-y-1 text-[11px] text-slate-400">
            <li>{tr('فُكّ الحزمة، وارفع ملفَي JSONL وملف وصف Dataset كـ Dataset خاص.', 'Unzip, then upload the two JSONL files and the Dataset descriptor as a private Dataset.')}</li>
            <li>{tr('افتح Notebook جديد وأضف الـ Dataset وأختر Accelerator ← GPU (T4 مجاني).', 'Create a Notebook, attach the Dataset, Settings → Accelerator → GPU (free T4).')}</li>
            <li>{tr('استورد insco_train_lora.ipynb وشغّل كل الخلايا — ينتج مجلد adapter.', 'Import insco_train_lora.ipynb and Run all — it writes an adapter folder.')}</li>
            <li>{tr('استورد insco_benchmark.ipynb وشغّل — ثم نزّل insco-benchmark.json وارفعه هنا.', 'Import insco_benchmark.ipynb and Run all — download insco-benchmark.json and load it below.')}</li>
          </ol>
        </details>
        {status && <StatusLine tone={status.tone} text={status.text} />}
      </section>

      {/* ── 2 · training ───────────────────────────────────────── */}
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={CARD} aria-labelledby="lab-step-2">
          <div className="flex items-center gap-2">
            <PlayCircle className="w-5 h-5 text-emerald-400" aria-hidden="true" />
            <h4 id="lab-step-2" className="text-sm font-black text-white">
              {tr('2 · التدريب (LoRA على GPU مجاني)', '2 · Training (LoRA on a free GPU)')}
            </h4>
          </div>
          <p className="text-xs text-slate-400">
            {tr(
              `النوتبوك يثبّت إصدارات المكتبات، يقنّع دور المستخدم من دالة الخسارة (فلا يتعلم النموذج تقليد السؤال)، يرفض التدريب إذا تسرّب درس بين الملفين، ويكتب الـ adapter في /kaggle/working فقط.`,
              'The notebook pins library versions, masks the user turn out of the loss (so the model cannot learn to imitate the prompt), refuses to train if a lesson leaked across the split, and writes the adapter only under /kaggle/working.')}
          </p>
          <ul className="space-y-1.5 text-[11px] text-slate-300">
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />{tr('نموذج أساس مفتوح صغير', 'Small open base model')}: <code className="text-cyan-300">{NOTEBOOK_BASE_MODEL}</code></li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />{tr('تقييم على الدروس المحجوزة فقط', 'Evaluated on held-out lessons only')}</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />{tr('بدون خدمة مدفوعة أو مفتاح', 'No paid service, no API key')}</li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" className={GHOST} onClick={saveBundle} disabled={busy !== null} data-testid="notebooks-download-training">
              <Download className="w-3.5 h-3.5" aria-hidden="true" />{tr('تنزيل الحزمة (فيها النوتبوك)', 'Download the bundle (includes it)')}
            </button>
            {onOpenLibrary && (
              <button type="button" className={GHOST} onClick={onOpenLibrary}>
                <BookOpenCheck className="w-3.5 h-3.5" aria-hidden="true" />{tr('راجع الدروس قبل التدريب', 'Review the lessons first')}
              </button>
            )}
          </div>
        </section>

        <section className={CARD} aria-labelledby="lab-step-3">
          <div className="flex items-center gap-2">
            <Gauge className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <h4 id="lab-step-3" className="text-sm font-black text-white">
              {tr('3 · تقييم المستشار الحقيقي', '3 · Benchmark the live tutor')}
            </h4>
          </div>
          <p className="text-xs text-slate-400">
            {tr(
              `نوتبوك التقييم يسأل بوابة الذكاء الفعلية ${cases.length} سؤالًا ثابتًا من الدروس، مع فاصل 6.5 ثانية احترامًا لحد 10 طلبات/دقيقة، ويكتب تقريرًا بالاسترجاع والاستشهادات والثقة وزمن الاستجابة.`,
              `The benchmark notebook asks the real AI gateway ${cases.length} fixed lesson questions, spaced 6.5 s apart to respect the 10/min limit, and writes retrieval, citations, confidence and latency to a report.`)}
          </p>
          <p className="text-[11px] text-slate-500">
            {tr('البوابة:', 'Gateway:')} <code className="text-slate-300" dir="ltr">{gateway}{NOTEBOOK_GATEWAY.tutor}</code>
          </p>
          <ul className="space-y-1 text-[11px] text-slate-400">
            <li>• {tr('لا يحكم النوتبوك على جودة الصياغة — يقيس ما أبلغت عنه البوابة فقط.', 'The notebook does not grade wording quality — it measures only what the gateway reported.')}</li>
            <li>• {tr('كثرة «غير واثق» نتيجة عن المكتبة، لا عيب في النوتبوك.', 'Many “not confident” rows are a finding about the library, not a notebook bug.')}</li>
          </ul>
          <button type="button" className={GHOST} onClick={() => reportInput.current?.click()} data-testid="notebooks-open-report">
            <FileUp className="w-3.5 h-3.5" aria-hidden="true" />{tr('تحميل تقرير insco-benchmark.json', 'Load insco-benchmark.json')}
          </button>
          <input
            ref={reportInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            data-testid="notebooks-report-input"
            onChange={event => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) void openReport(file);
            }}
          />
          <div className="border-t border-slate-800 pt-3 space-y-2">
            <p className="text-[11px] text-slate-400">
              {tr(
                'تقرير الدورة المجدولة (كل 12 ساعة): حجم الحِزم مقابل الميزانية، ونضارة مجلد النشر، وصحة الروابط.',
                'The scheduled cycle report (every 12 hours): bundle size against budget, release freshness, link health.')}
            </p>
            <button type="button" className={GHOST} onClick={() => cycleInput.current?.click()} data-testid="notebooks-open-guardian">
              <FileUp className="w-3.5 h-3.5" aria-hidden="true" />{tr('تحميل guardian/latest.json', 'Load guardian/latest.json')}
            </button>
            <input
              ref={cycleInput}
              type="file"
              accept="application/json,.json"
              className="hidden"
              data-testid="notebooks-guardian-input"
              onChange={event => {
                const file = event.target.files?.[0];
                event.target.value = '';
                if (file) void openGuardianReport(file);
              }}
            />
            {cycleStatus && <StatusLine tone={cycleStatus.tone} text={cycleStatus.text} />}
          </div>
        </section>
      </div>

      {/* ── dataset files ──────────────────────────────────────── */}
      <section className={CARD} aria-labelledby="lab-dataset">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileJson className="w-5 h-5 text-cyan-400" aria-hidden="true" />
            <h4 id="lab-dataset" className="text-sm font-black text-white">
              {tr('ملفات الـ Dataset وحدها', 'The Dataset files on their own')}
            </h4>
          </div>
          <button type="button" className={GHOST} onClick={saveDataset} disabled={!dataset || busy !== null} data-testid="notebooks-download-dataset">
            {busy === 'dataset' ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <Download className="w-3.5 h-3.5" aria-hidden="true" />}
            {tr('تنزيل ملفات الـ Dataset (ZIP)', 'Download the Dataset files (ZIP)')}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px] text-slate-300">
            <thead>
              <tr className="text-slate-400">
                <th scope="col" className="text-start font-bold py-1">{tr('الملف', 'File')}</th>
                <th scope="col" className="text-start font-bold py-1">{tr('المحتوى', 'Contents')}</th>
                <th scope="col" className="text-start font-bold py-1">{tr('الحجم', 'Size')}</th>
              </tr>
            </thead>
            <tbody>
              {(dataset?.files ?? []).map(file => (
                <tr key={file.name} className="border-t border-slate-800">
                  <td className="py-1.5"><code className="text-cyan-300" dir="ltr">{file.name}</code></td>
                  <td className="py-1.5 text-slate-400">
                    {file.kind === 'train' && tr('تدريب — درس كامل لكل عيّنة', 'train — whole-lesson split')}
                    {file.kind === 'validation' && tr('تحقق محجوز — لا تدريب عليه', 'held-out validation — never trained on')}
                    {file.kind === 'datasetMeta' && tr('وصف Kaggle Dataset', 'Kaggle Dataset descriptor')}
                    {file.kind === 'readme' && tr('تحذيرات ومراجعة قبل الرفع', 'review and cautions before upload')}
                  </td>
                  <td className="py-1.5 font-mono text-slate-400">{Math.max(1, Math.round(file.text.length / 1024))} KB</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[10px] text-amber-200/80 flex items-start gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />
          {tr('ارفع الـ Dataset «خاصًا». البيانات دروس تعليمية مؤلَّفة، وليست اعتمادًا هندسيًا ولا حدود قبول.', 'Upload the Dataset as private. The data is authored study material, not engineering approval and not acceptance limits.')}
        </p>
      </section>

      {/* ── report ─────────────────────────────────────────────── */}
      {reportStatus && <StatusLine tone={reportStatus.tone} text={reportStatus.text} />}
      {report && (
        <section className={CARD} aria-labelledby="lab-report" data-testid="notebooks-report">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" aria-hidden="true" />
              <h4 id="lab-report" className="text-sm font-black text-white">
                {tr('نتيجة التقييم', 'Benchmark result')}
              </h4>
            </div>
            <p className="text-[10px] text-slate-500">
              {reportName} · {new Date(report.generatedAt).toLocaleString(isAr ? 'ar-EG' : 'en-GB')}
            </p>
          </div>
          {report.placeholder && (
            <p className="flex items-start gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-100" role="alert">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />
              {tr('هذا التقرير مُعلَّم كعيّنة (placeholder): قيس على بوابة اختبار وليس على الموقع المنشور — لا تنشر أرقامه.',
                'This report is flagged as a placeholder: it was recorded against a test double, not the deployed site — do not quote its numbers.')}
            </p>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 text-center">
            {[
              { label: tr('أسئلة', 'cases'), value: int(report.totals.cases) },
              { label: tr('أجاب', 'answered'), value: int(report.totals.answered) },
              { label: tr('واثق', 'confident'), value: int(report.totals.confident) },
              { label: tr('مع استشهاد', 'with citations'), value: int(report.totals.withCitations) },
              { label: tr('متوسط الزمن', 'avg latency'), value: `${int(report.totals.avgLatencyMs)} ms` },
              { label: tr('متوسط الطول', 'avg length'), value: `${int(report.totals.avgChars)}` },
            ].map(item => (
              <div key={item.label} className="rounded-xl border border-slate-800 bg-slate-950/60 px-2 py-2">
                <p className="text-[10px] text-slate-400">{item.label}</p>
                <p className="text-sm font-black text-cyan-300 font-mono tabular-nums" dir="ltr">{item.value}</p>
              </div>
            ))}
          </div>
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
              <span>{tr('نسبة الإجابات الواثقة من الإجابات', 'confident share of answered cases')}</span>
              <span className="font-mono text-slate-200" dir="ltr">{pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden" role="img" aria-label={`${pct}%`}>
              <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400" style={{ width: `${pct}%` }} />
            </div>
          </div>
          <div className="overflow-x-auto max-h-72">
            <table className="w-full text-[11px] text-slate-300">
              <thead className="sticky top-0 bg-[#0d1028]">
                <tr className="text-slate-400">
                  <th scope="col" className="text-start font-bold py-1">{tr('الحالة', 'Status')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('السؤال', 'Case')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('اللغة', 'Lang')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('مقاطع', 'Hits')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('استشهاد', 'Cites')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('الزمن', 'ms')}</th>
                </tr>
              </thead>
              <tbody>
                {report.results.map(row => (
                  <tr key={row.id} className="border-t border-slate-800">
                    <td className="py-1">
                      {row.ok
                        ? (row.confident
                          ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-label={tr('واثق', 'confident')} />
                          : <AlertTriangle className="w-3.5 h-3.5 text-amber-400" aria-label={tr('غير واثق', 'not confident')} />)
                        : <XCircle className="w-3.5 h-3.5 text-rose-400" aria-label={tr('فشل', 'failed')} />}
                    </td>
                    <td className="py-1"><code className="text-slate-300" dir="ltr">{row.id}</code>{row.error ? <span className="text-rose-300"> · {row.error}</span> : null}</td>
                    <td className="py-1 font-mono">{row.language}</td>
                    <td className="py-1 font-mono tabular-nums">{row.retrieved}</td>
                    <td className="py-1 font-mono tabular-nums">{row.citations}</td>
                    <td className="py-1 font-mono tabular-nums">{row.latencyMs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-slate-500">{tr('الأرقام محسوبة من صفوف التقرير نفسها، لا من حقول الإجمالي. لا يحكم هذا المعمل على جودة الصياغة.', 'Totals are computed from the rows themselves, not from the summary fields. The lab does not judge wording quality.')}</p>
        </section>
      )}

      {/* ── the wider corpus, gated by review ──────────────────── */}
      <section className={CARD} aria-labelledby="lab-corpus" data-testid="notebooks-corpus">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BookOpenCheck className="w-5 h-5 text-cyan-400" aria-hidden="true" />
            <h4 id="lab-corpus" className="text-sm font-black text-white">
              {tr('بيانات التدريب من كل المصادر — ببوابة مراجعة', 'Training data from every source — behind a review gate')}
            </h4>
          </div>
          <button type="button" className={GHOST} onClick={() => void runCorpus()} disabled={corpusBusy || corpus !== null} data-testid="notebooks-load-corpus">
            {corpusBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <Database className="w-3.5 h-3.5" aria-hidden="true" />}
            {corpus ? tr('تم التحميل', 'Loaded') : tr('تحميل بيانات المصادر', 'Load the source data')}
          </button>
        </div>
        <p className="text-xs text-slate-400">
          {tr(
            'يشمل الدروس المؤلَّفة وصفحات الكتب ومقررات NDE-Ed وسجلات الجامعة الروبوتية. لا تُعدّ العيّنة صالحة للتدريب إلا إذا كان مصدرها يصرّح بذلك؛ الباقي يُصدَّر للمراجعة ويُعلَّم أنه ينتظر مرجعًا.',
            'Covers authored lessons, textbook pages, NDE-Ed lessons and University records. A sample is trainable only when its source says so; the rest are exported for review and flagged as waiting for a reference.')}
        </p>
        {corpusStatus && <StatusLine tone={corpusStatus.tone} text={corpusStatus.text} />}
        {corpus && (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-[11px] text-slate-300">
                <thead>
                  <tr className="text-slate-400">
                    <th scope="col" className="text-start font-bold py-1">{tr('المصدر', 'Source')}</th>
                    <th scope="col" className="text-start font-bold py-1">{tr('الكل', 'Total')}</th>
                    <th scope="col" className="text-start font-bold py-1">{tr('مُراجَع', 'Reviewed')}</th>
                    <th scope="col" className="text-start font-bold py-1">{tr('ينتظر مرجعًا', 'Needs a source')}</th>
                    <th scope="col" className="text-start font-bold py-1">{tr('مستبعد', 'Excluded')}</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(corpus.manifest.counts).map(([source, count]) => (
                    <tr key={source} className="border-t border-slate-800">
                      <td className="py-1"><code className="text-cyan-300" dir="ltr">{source}</code></td>
                      <td className="py-1 font-mono tabular-nums">{count.total}</td>
                      <td className="py-1 font-mono tabular-nums text-emerald-300">{count.reviewed}</td>
                      <td className="py-1 font-mono tabular-nums text-amber-300">{count.needsSource}</td>
                      <td className="py-1 font-mono tabular-nums text-slate-500">{count.excluded}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <details className="rounded-xl border border-slate-800 bg-slate-950/50 p-3">
              <summary className="cursor-pointer text-[11px] font-bold text-slate-300">
                {tr('ما الذي يمنع كل مصدر من التدريب؟', 'What blocks each source from training?')}
              </summary>
              <ul className="mt-2 space-y-2 text-[11px] text-slate-400">
                {corpus.manifest.gates.map(gate => (
                  <li key={gate.source}>
                    <code className="text-slate-300" dir="ltr">{gate.source}</code>
                    {' · '}
                    <span className={gate.state === 'reviewed' ? 'text-emerald-300' : 'text-amber-300'}>
                      {gate.state === 'reviewed' ? tr('مُراجَع', 'reviewed') : tr('ينتظر مرجعًا', 'needs a source')}
                    </span>
                    <span className="block">{isAr ? gate.ar : gate.en}</span>
                    <span className="block text-[10px] text-slate-500">{tr('يمنعه:', 'Blocked by:')} {gate.blocks}</span>
                  </li>
                ))}
              </ul>
            </details>
            <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3 space-y-2">
              <p className="text-[11px] font-bold text-slate-200">
                {tr('ورقة المراجعة — لكل قرار سطر واحد', 'The review sheet — one line per decision')}
              </p>
              <p className="text-[11px] text-slate-400">
                {tr(
                  `العيّنات المحظورة ${corpus.samples.length - corpus.trainable.length} عيّنة، لكن القرارات ${sheet?.rows.length ?? 0} فقط: الصفحة وعربيّها وإنجليزيّها قرار واحد. كل سطر فيه خانة للمرجع والإصدار والتاريخ.`,
                  `${corpus.samples.length - corpus.trainable.length} blocked samples are only ${sheet?.rows.length ?? 0} decisions: a page and its translation are one decision. Each line has blank boxes for the reference, edition, reviewer and date.`)}
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={GHOST} onClick={() => saveSheet('md')} data-testid="notebooks-download-sheet-md">
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />{tr('ورقة المراجعة (Markdown)', 'Review sheet (Markdown)')}
                </button>
                <button type="button" className={GHOST} onClick={() => saveSheet('csv')} data-testid="notebooks-download-sheet-csv">
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />{tr('ورقة المراجعة (CSV للجدول)', 'Review sheet (CSV for a spreadsheet)')}
                </button>
              </div>
              <p className="text-[10px] text-slate-500">
                {tr(
                  'تعبئة الورقة دليل على المراجعة، وليست المراجعة نفسها: فتح البوابة يبقى تعديلًا في `corpusGates()` داخل PR مُراجَع، والورقة لا تفتح شيئًا.',
                  'Filling the sheet is evidence of a review, not the review: opening a gate stays a change to `corpusGates()` in a reviewed PR, and this sheet opens nothing.')}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={GHOST} onClick={() => saveCorpus('all')} data-testid="notebooks-download-corpus">
                <Download className="w-3.5 h-3.5" aria-hidden="true" />{tr('تنزيل حزمة المراجعة (JSONL)', 'Download the review bundle (JSONL)')}
              </button>
              <button type="button" className={GHOST} onClick={() => saveCorpus('trainable')} data-testid="notebooks-download-trainable">
                <Download className="w-3.5 h-3.5" aria-hidden="true" />{tr('الصالح للتدريب فقط', 'Trainable subset only')}
              </button>
            </div>
            <p className="text-[10px] text-slate-500">
              {tr(
                '«الصالح للتدريب» الآن = دروس الأكاديمية + سجلات الجامعة الروبوتية المُراجَعة فقط. رفع بوابة أي مصدر تغيير مُراجَع في الكود، لا زر في هذه الصفحة.',
                '“Trainable” today means the authored lessons plus reviewed University records only. Widening a source gate is a reviewed code change, not a button on this page.')}
            </p>
          </>
        )}
      </section>

      {/* ── drift between runs ─────────────────────────────────── */}
      {report && drift && (
        <section className={CARD} aria-labelledby="lab-drift" data-testid="notebooks-drift">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingDownValue verdict={drift.verdict} />
              <h4 id="lab-drift" className="text-sm font-black text-white">
                {tr('مقارنة بالتشغيل السابق', 'Compared with the previous run')}
              </h4>
            </div>
            <span className={`rounded-lg px-2 py-0.5 text-[10px] font-black ${
              drift.verdict === 'regressed' ? 'bg-rose-500/20 text-rose-200'
                : drift.verdict === 'improved' ? 'bg-emerald-500/20 text-emerald-200'
                  : drift.verdict === 'stable' ? 'bg-slate-700/50 text-slate-200'
                    : 'bg-amber-500/20 text-amber-100'
            }`}>
              {drift.verdict === 'regressed' ? tr('تراجع', 'regressed')
                : drift.verdict === 'improved' ? tr('تحسّن', 'improved')
                  : drift.verdict === 'stable' ? tr('مستقر', 'stable')
                    : tr('غير قابل للمقارنة', 'incomparable')}
            </span>
          </div>

          {drift.verdict === 'incomparable' ? (
            <div className="space-y-2">
              <p className="text-[11px] text-amber-100/90">
                {previous
                  ? tr(`لا يمكن حساب اتجاه مقابل «${previous.name}».`, `No trend can be computed against “${previous.name}”.`)
                  : tr('هذا أول تشغيل مقبول في الجلسة — لا يوجد ما يُقارن به بعد.', 'This is the first accepted run in this session — there is nothing to compare it with yet.')}
              </p>
              {drift.reasons.map(reason => (
                <p key={reason.en} className="text-[11px] text-amber-100/80">• {isAr ? reason.ar : reason.en}</p>
              ))}
              <button type="button" className={GHOST} onClick={acceptAsBaseline} data-testid="notebooks-set-baseline">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                {tr('اتخاذ هذا التشغيل خط أساس', 'Use this run as the baseline')}
              </button>
            </div>
          ) : (
            <>
              <p className="text-[11px] text-slate-400">
                {tr(
                  `مقابل «${previous?.name ?? ''}» · ${drift.overlap} سؤالًا مشتركًا`,
                  `Against “${previous?.name ?? ''}” · ${drift.overlap} shared cases`,
                )}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-[11px] text-slate-300">
                  <thead>
                    <tr className="text-slate-400">
                      <th scope="col" className="text-start font-bold py-1">{tr('المقياس', 'Metric')}</th>
                      <th scope="col" className="text-start font-bold py-1">{tr('السابق', 'Previous')}</th>
                      <th scope="col" className="text-start font-bold py-1">{tr('الحالي', 'Current')}</th>
                      <th scope="col" className="text-start font-bold py-1">{tr('الفرق', 'Change')}</th>
                      <th scope="col" className="text-start font-bold py-1">{tr('الحكم', 'Read as')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {drift.metrics.map(metric => {
                      const better = metric.change === 'flat' ? null : (metric.delta > 0) === metric.higherIsBetter;
                      return (
                        <tr key={metric.key} className="border-t border-slate-800">
                          <td className="py-1">{isAr ? metric.ar : metric.en}</td>
                          <td className="py-1 font-mono tabular-nums" dir="ltr">{metric.previous}{metric.unit === 'percent' ? '%' : ''}</td>
                          <td className="py-1 font-mono tabular-nums" dir="ltr">{metric.current}{metric.unit === 'percent' ? '%' : ''}</td>
                          <td className={`py-1 font-mono tabular-nums ${better === null ? 'text-slate-400' : better ? 'text-emerald-300' : 'text-rose-300'}`} dir="ltr">
                            {metric.delta > 0 ? '+' : ''}{metric.delta}
                          </td>
                          <td className="py-1 text-slate-400">
                            {better === null
                              ? tr('داخل هامش الضجيج', 'within noise')
                              : better ? tr('أفضل', 'better') : tr('أسوأ', 'worse')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              {drift.reasons.length > 0 && (
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-3 space-y-1">
                  <p className="text-[11px] font-black text-rose-200">
                    {tr('يحتاج مراجعة بشرية قبل نشر الرقم الجديد', 'A human should look before the new figure is quoted')}
                  </p>
                  {drift.reasons.map(reason => (
                    <p key={reason.en} className="text-[11px] text-rose-100/80">• {isAr ? reason.ar : reason.en}</p>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <button type="button" className={GHOST} onClick={acceptAsBaseline}>
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {tr('اجعل التشغيل الحالي هو الأساس', 'Make the current run the baseline')}
                </button>
              </div>
            </>
          )}
          <p className="text-[10px] text-slate-500">
            {tr(
              'المقارنة على الأسئلة المشتركة فقط، ولا تُحسب أبدًا بين بوابتين مختلفتين. لا شيء من هذا يُدرَّب أو يُحفظ على خادم.',
              'Only shared questions are compared, and never across two different gateways. None of this trains anything or is stored on a server.',
            )}
          </p>
        </section>
      )}

      {/* ── the 12-hour cycle ──────────────────────────────────── */}
      {cycle && (
        <section className={CARD} aria-labelledby="lab-cycle" data-testid="notebooks-cycle">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-cyan-400" aria-hidden="true" />
              <h4 id="lab-cycle" className="text-sm font-black text-white">
                {tr('دورة الحارس (كل 12 ساعة)', 'Guardian cycle (every 12 hours)')}
              </h4>
            </div>
            <span className={`rounded-lg px-2 py-0.5 text-[10px] font-black ${
              cycle.cycle.verdict === 'breach' ? 'bg-rose-500/20 text-rose-200'
                : cycle.cycle.verdict === 'warn' ? 'bg-amber-500/20 text-amber-100'
                  : 'bg-emerald-500/20 text-emerald-200'
            }`}>
              {cycle.cycle.verdict === 'breach' ? tr('تجاوز', 'breach')
                : cycle.cycle.verdict === 'warn' ? tr('تحذير', 'warn') : tr('داخل الميزانية', 'inside budget')}
            </span>
          </div>
          <p className="text-[10px] text-slate-500">
            {cycle.name} · {new Date(cycle.cycle.at).toLocaleString(isAr ? 'ar-EG' : 'en-GB')}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-[11px] text-slate-300">
              <thead>
                <tr className="text-slate-400">
                  <th scope="col" className="text-start font-bold py-1">{tr('المقياس', 'Metric')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('القيمة', 'Value')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('السابق', 'Previous')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('النمو', 'Growth')}</th>
                  <th scope="col" className="text-start font-bold py-1">{tr('الحكم', 'Read as')}</th>
                </tr>
              </thead>
              <tbody>
                {cycle.cycle.metrics.map(metric => (
                  <tr key={metric.key} className="border-t border-slate-800">
                    <td className="py-1">{isAr ? metric.ar : metric.en}</td>
                    <td className="py-1 font-mono tabular-nums" dir="ltr">{metric.value}{metric.unit === 'kb' ? ' KB' : ''}</td>
                    <td className="py-1 font-mono tabular-nums" dir="ltr">{metric.previous === null ? '—' : `${metric.previous}${metric.unit === 'kb' ? ' KB' : ''}`}</td>
                    <td className={`py-1 font-mono tabular-nums ${metric.deltaPercent === null ? 'text-slate-500' : metric.deltaPercent > 0 ? 'text-amber-300' : 'text-emerald-300'}`} dir="ltr">
                      {metric.deltaPercent === null ? '—' : `${metric.deltaPercent > 0 ? '+' : ''}${metric.deltaPercent}%`}
                    </td>
                    <td className="py-1">
                      <span className={
                        metric.severity === 'breach' ? 'text-rose-300'
                          : metric.severity === 'warn' ? 'text-amber-300' : 'text-emerald-300'
                      }>
                        {metric.severity === 'breach' ? tr('تجاوز', 'over') : metric.severity === 'warn' ? tr('قريب من الحد', 'near limit') : tr('سليم', 'ok')}
                      </span>
                      {metric.reason && <span className="block text-[10px] text-slate-500">{isAr ? metric.reason.ar : metric.reason.en}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {cycle.cycle.corpus && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-3 space-y-1" data-testid="notebooks-cycle-corpus">
              <p className="text-[11px] font-bold text-slate-200">
                {tr('حاجز المراجعة في هذه الدورة', 'The review backlog in this cycle')}
              </p>
              <p className="text-[11px] text-slate-400">
                {tr(
                  `${cycle.cycle.corpus.trainableSamples} من ${cycle.cycle.corpus.totalSamples} عيّنة صالحة · ${cycle.cycle.corpus.blockedSamples} محظورة = ${cycle.cycle.corpus.decisions} قرارًا.`,
                  `${cycle.cycle.corpus.trainableSamples} of ${cycle.cycle.corpus.totalSamples} samples trainable · ${cycle.cycle.corpus.blockedSamples} blocked = ${cycle.cycle.corpus.decisions} decisions.`)}
              </p>
              {cycle.cycle.corpus.next.length > 0 && (
                <p className="text-[10px] text-slate-500">
                  {tr('ابدأ من:', 'Start with:')}{' '}
                  {cycle.cycle.corpus.next.map(item => item.locator).join(' · ')}
                </p>
              )}
              <p className="text-[10px] text-slate-500">
                {tr(
                  'العدّ لا يفتح بوابة: الحارس يحسب الحاجز ولا يمسح منه شيئًا.',
                  'Counting never opens a gate: the guardian measures the backlog and clears nothing from it.')}
              </p>
            </div>
          )}
          <div className="text-[11px] text-slate-400 space-y-1">
            <p>{tr('أكبر حزمة:', 'Largest chunk:')} <code className="text-slate-300" dir="ltr">{cycle.cycle.snapshot.largestChunk}</code></p>
            <p>{tr('حزمة الدخول:', 'Entry bundle:')} <code className="text-slate-300" dir="ltr">{cycle.cycle.snapshot.entryBundle}</code></p>
            <p>{tr(`عدد الملفات المنشورة: ${cycle.cycle.snapshot.docsFiles}`, `Published files: ${cycle.cycle.snapshot.docsFiles}`)}</p>
          </div>
          <p className="text-[10px] text-slate-500">
            {tr(
              'الحارس يقيس ويبلّغ فقط: لا يعدّل ميزانية ولا محتوى ولا وزنًا. تجاوز الحد يفتح Issue ويحتاج إنسانًا.',
              'The guardian measures and reports only: it changes no budget, content or weight. A breach opens an issue and needs a human.')}
          </p>
        </section>
      )}

      {/* ── honest limits ──────────────────────────────────────── */}
      <section className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-4 space-y-2">
        <p className="flex items-center gap-2 text-xs font-black text-amber-200">
          <ShieldAlert className="w-4 h-4" aria-hidden="true" />
          {tr('ما لا يفعله هذا الربط — بصراحة', 'What this connection does not do — plainly')}
        </p>
        <ul className="space-y-1 text-[11px] text-amber-100/80">
          <li>• {tr('Kaggle ليس مرتبطًا بالموقع: لا تسجيل دخول، ولا حساب، ولا توكن يُحفظ هنا.', 'Kaggle is not linked to the site: no login, no account, no token is stored here.')}</li>
          <li>• {tr('التصدير يعمل داخل المتصفح فقط؛ الموقع الثابت لا يرفع شيئًا نيابة عنك.', 'The export runs in the browser only; the static site uploads nothing for you.')}</li>
          <li>• {tr(`النوتبوك مقيّد بـ 1–${NOTEBOOK_CASES.max} سؤالًا، وحصة GPU/الطلبات المجانية قد تنفد أو تُصطف.`, `The notebook is limited to 1–${NOTEBOOK_CASES.max} questions, and the free GPU/request quota can run out or queue.`)}</li>
          <li>• {tr('نجاح التدريب ليس دليلًا على دقة هندسية: قرارات القبول تحتاج الكود والإصدار ومراجعًا مؤهلًا.', 'A successful training run is not proof of engineering accuracy: acceptance decisions need the code, its edition and a qualified reviewer.')}</li>
        </ul>
      </section>
    </div>
  );
};

const TrendingDownValue: React.FC<{ verdict: DriftReport['verdict'] }> = ({ verdict }) => {
  const Icon = verdict === 'regressed' ? AlertTriangle : verdict === 'improved' ? Sparkles : Gauge;
  const tone = verdict === 'regressed' ? 'text-rose-400' : verdict === 'improved' ? 'text-emerald-400' : 'text-cyan-400';
  return <Icon className={`w-5 h-5 ${tone}`} aria-hidden="true" />;
};

const StatusLine: React.FC<{ tone: 'ok' | 'warn' | 'error'; text: string }> = ({ tone, text }) => {
  const styles = tone === 'ok'
    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
    : tone === 'warn'
      ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
      : 'border-rose-500/40 bg-rose-500/10 text-rose-200';
  const Icon = tone === 'ok' ? CheckCircle2 : tone === 'error' ? XCircle : AlertTriangle;
  return (
    <p className={`flex items-start gap-2 rounded-xl border px-3 py-2 text-[11px] ${styles}`} role="status">
      <Icon className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />
      <span>{text}</span>
    </p>
  );
};

export default NotebooksLab;
