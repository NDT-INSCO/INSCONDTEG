/**
 * Admin → AI Agents → *The notebook ceiling*.
 *
 * An operations view, not a second lab: the academy page is where the bundle is
 * downloaded, and this panel states what an operator may and may not conclude
 * from it. The two numbers that matter are printed as measured facts:
 *
 *  * the export the site ships (lessons / train / held-out examples), read from
 *    the same builder the academy page uses — not typed in by hand;
 *  * the best benchmark report loaded in a browser session is *not* stored here,
 *    because reports live on the reviewer's machine and the admin API is not a
 *    file store. Saying that is better than showing a stale or invented score.
 */
import React, { useMemo, useState } from 'react';
import { BookOpenCheck, Download, ExternalLink, FlaskConical, Gauge, ShieldCheck, TriangleAlert } from 'lucide-react';
import type { Language } from '../../types';
import {
  buildNotebookDatasetFiles,
  buildNotebookStarterZip,
  NOTEBOOK_BASE_MODEL,
  NOTEBOOK_CASES,
  NOTEBOOK_GATEWAY,
} from '../../ai/notebookHub';

interface AdminNotebooksPanelProps { language: Language }

export function AdminNotebooksPanel({ language }: AdminNotebooksPanelProps) {
  const ar = language === 'ar';
  const [saved, setSaved] = useState(false);
  const exportStats = useMemo(() => {
    try {
      const dataset = buildNotebookDatasetFiles();
      return {
        lessons: dataset.lessons,
        train: dataset.trainExamples,
        validation: dataset.validationExamples,
      };
    } catch {
      return null;
    }
  }, []);

  function downloadBundle() {
    const bundle = buildNotebookStarterZip({ gatewayBase: NOTEBOOK_GATEWAY.hosted });
    const url = URL.createObjectURL(new Blob([bundle.zip as unknown as BlobPart], { type: 'application/zip' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = bundle.fileName;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    setSaved(true);
  }

  return (
    <div className="ad-stack">
      <section className="ad-panel">
        <div className="ad-panel-heading">
          <div>
            <h2><FlaskConical size={19} aria-hidden="true" />{ar ? 'سقف النوتبوكس (Kaggle)' : 'The notebook ceiling (Kaggle)'}</h2>
            <p>
              {ar
                ? 'ما يمكن استنتاجه فعليًا من مسار التدريب والتقييم المجاني — وما لا يمكن.'
                : 'What the free training and benchmark path can actually establish — and what it cannot.'}
            </p>
          </div>
          <button type="button" className="ad-button ad-button-muted" onClick={downloadBundle}>
            <Download size={15} aria-hidden="true" />{saved ? (ar ? 'نُزّلت مرة أخرى' : 'Downloaded again') : (ar ? 'تنزيل الحزمة' : 'Download the bundle')}
          </button>
        </div>
        {exportStats ? (
          <div className="ad-agent-summary">
            <div><small>{ar ? 'دروس مُؤلَّفة' : 'Authored lessons'}</small><strong><bdi>{exportStats.lessons}</bdi></strong></div>
            <div><small>{ar ? 'أمثلة تدريب' : 'Train examples'}</small><strong><bdi>{exportStats.train}</bdi></strong></div>
            <div><small>{ar ? 'أمثلة محجوزة' : 'Held-out examples'}</small><strong><bdi>{exportStats.validation}</bdi></strong></div>
          </div>
        ) : (
          <p>{ar ? 'تعذّر بناء التصدير من بيانات المستودع؛ هذا خلل بيانات يجب إصلاحه قبل أي تدريب.' : 'The export could not be built from repository data; that is a data bug to fix before any training.'}</p>
        )}
        <p style={{ marginTop: 12, fontSize: '.82rem' }}>
          {ar ? 'النموذج الأساس المثبّت: ' : 'Pinned base model: '}
          <bdi dir="ltr">{NOTEBOOK_BASE_MODEL}</bdi> · {ar ? 'حد الأسئلة ' : 'question limit '}
          <bdi dir="ltr">{NOTEBOOK_CASES.min}–{NOTEBOOK_CASES.max}</bdi>
        </p>
      </section>

      <section className="ad-panel">
        <div className="ad-panel-heading">
          <div>
            <h2><Gauge size={19} aria-hidden="true" />{ar ? 'أين توجد الأرقام' : 'Where the numbers live'}</h2>
            <p>{ar ? 'تقرير التقييم يُقرأ ويُتحقق منه في متصفح المراجع، لا يُخزَّن هنا.' : 'A benchmark report is read and validated in the reviewer’s browser; it is not stored here.'}</p>
          </div>
        </div>
        <ul className="ad-services">
          <li><span>{ar ? 'من ينشئ التقرير' : 'Who produces the report'}</span><span>{ar ? 'نوتبوك Kaggle يشغّله المراجع' : 'A Kaggle notebook run by the reviewer'}</span></li>
          <li><span>{ar ? 'أين يُقرأ' : 'Where it is read'}</span><span>{ar ? 'الأكاديمية ← اسأل المدرّس ← معمل النوتبوكس' : 'Academy → Ask the mentor → Notebooks lab'}</span></li>
          <li><span>{ar ? 'ما يقيسه' : 'What it measures'}</span><span>{ar ? 'استرجاع واستشهادات وثقة وزمن — لا حكم على الصياغة' : 'Retrieval, citations, confidence, latency — no wording judgement'}</span></li>
          <li><span>{ar ? 'تخزين من الخادم' : 'Server-side storage'}</span><span>{ar ? 'لا يوجد — لا يُرفع التقرير إلى بوابة الإدارة' : 'None — the report is not uploaded to the admin gateway'}</span></li>
        </ul>
      </section>

      <section className="ad-panel">
        <div className="ad-panel-heading">
          <div>
            <h2><ShieldCheck size={19} aria-hidden="true" />{ar ? 'حدود الاستخدام المقبول' : 'Acceptable-use limits'}</h2>
          </div>
        </div>
        <ul className="ad-services">
          <li><span>{ar ? 'البيانات' : 'Data'}</span><span>{ar ? 'دروس تعليمية مؤلَّفة فقط؛ لا محادثات ولا Drive خاص' : 'Authored study notes only; no conversations, no private Drive'}</span></li>
          <li><span>{ar ? 'الرفع' : 'Upload'}</span><span>{ar ? 'Dataset خاص؛ لا نشر علني' : 'Private dataset; never public'}</span></li>
          <li><span>{ar ? 'المراجعة قبل التدريب' : 'Review before training'}</span><span>{ar ? 'إلزامية لكل مثال ولكل مصدر' : 'Required for every example and source'}</span></li>
          <li><span>{ar ? 'قرارات القبول' : 'Acceptance decisions'}</span><span>{ar ? 'خارج نطاق النموذج تمامًا' : 'Out of scope for the model entirely'}</span></li>
        </ul>
        <p style={{ marginTop: 12, display: 'flex', gap: 8, fontSize: '.82rem' }}>
          <TriangleAlert size={15} aria-hidden="true" />
          {ar
            ? 'انخفاض الخسارة إشارة على تعلّم الصيغة، وليس دليلًا على دقة هندسية. التكامل مع أي مسار إنتاج يحتاج بوابات التقييم القائمة.'
            : 'A lower loss signals the format was learned; it is not proof of engineering accuracy. Wiring any adapter into production needs the existing evaluation gates.'}
        </p>
      </section>

      <section className="ad-panel">
        <div className="ad-panel-heading">
          <div>
            <h2><BookOpenCheck size={19} aria-hidden="true" />{ar ? 'المراجع' : 'References'}</h2>
            <p>{ar ? 'النشر والتفاصيل في المستودع، لا في هذه الصفحة.' : 'Deployment and details live in the repository, not on this page.'}</p>
          </div>
        </div>
        <ul className="ad-services">
          <li><span><bdi dir="ltr">documentation/NOTEBOOKS_KAGGLE_AR.md</bdi></span><span><bdi dir="ltr">training/README.md</bdi></span></li>
          <li><span><bdi dir="ltr">npm run ai:notebooks:build</bdi></span><span>{ar ? 'بناء الحزمة من سطر الأوامر' : 'Build the bundle from the CLI'}</span></li>
          <li><span><bdi dir="ltr">npm run test:notebooks</bdi></span><span>{ar ? 'اختبارات التصدير والتقييم' : 'Export and benchmark tests'}</span></li>
        </ul>
        <p style={{ marginTop: 12, display: 'flex', gap: 8, fontSize: '.82rem' }}>
          <ExternalLink size={15} aria-hidden="true" />
          <bdi dir="ltr">{NOTEBOOK_GATEWAY.hosted}{NOTEBOOK_GATEWAY.tutor}</bdi>
        </p>
      </section>
    </div>
  );
}
