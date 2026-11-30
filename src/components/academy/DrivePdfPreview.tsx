import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Loader2, ZoomIn, ZoomOut } from 'lucide-react';
import type { PDFDocumentLoadingTask, PDFDocumentProxy, RenderTask } from 'pdfjs-dist';
import type { Language } from '../../types';

interface DrivePdfPreviewProps {
  language: Language;
  title: string;
  loadBytes: (signal: AbortSignal) => Promise<Uint8Array<ArrayBuffer>>;
  onSessionExpired: () => void;
}

/** Render the original PDF page, including scanned pages, without text extraction or reflow. */
export default function DrivePdfPreview({ language, title, loadBytes, onSessionExpired }: DrivePdfPreviewProps) {
  const isAr = language === 'ar';
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState<number | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageField, setPageField] = useState('1');
  const [paintedPage, setPaintedPage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    let task: PDFDocumentLoadingTask | undefined;
    void (async () => {
      const [pdfjs, worker] = await Promise.all([
        import('pdfjs-dist'),
        import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
      ]);
      if (controller.signal.aborted) return;
      const bytes = await loadBytes(controller.signal);
      if (controller.signal.aborted) return;
      pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      task = pdfjs.getDocument({ data: bytes, useSystemFonts: true, verbosity: 0 });
      const document = await task.promise;
      if (!controller.signal.aborted) setPdf(document);
    })().catch(failure => {
      if (controller.signal.aborted) return;
      const status = (failure as { status?: number })?.status;
      if (status === 401) onSessionExpired();
      else setError(status ?? 0);
      controller.abort();
      void task?.destroy().catch(() => {});
      task = undefined;
    });
    return () => {
      controller.abort();
      void task?.destroy().catch(() => {});
    };
  }, [loadBytes, onSessionExpired]);

  useEffect(() => {
    if (!pdf) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let render: RenderTask | undefined;
    void pdf.getPage(pageNumber).then(async page => {
      if (disposed) return;
      const base = page.getViewport({ scale: 1 });
      // Keep the canvas bounded even for very large engineering drawings.
      const viewport = page.getViewport({ scale: Math.min(2.5, 1600 / base.width, 2200 / base.height) });
      canvas.width = Math.max(1, Math.ceil(viewport.width));
      canvas.height = Math.max(1, Math.ceil(viewport.height));
      render = page.render({ canvas, viewport });
      await render.promise;
      if (!disposed) setPaintedPage(pageNumber);
    }).catch(() => {
      if (!disposed) setError(0);
    });
    return () => {
      disposed = true;
      render?.cancel();
      canvas.width = canvas.height = 1;
    };
  }, [pdf, pageNumber]);

  const goTo = (target: number) => {
    if (!pdf) return;
    const page = Number.isInteger(target) ? Math.max(1, Math.min(target, pdf.numPages)) : pageNumber;
    if (page !== pageNumber) setPaintedPage(0);
    setPageNumber(page);
    setPageField(String(page));
  };

  if (error !== null) {
    const message = error === 413
      ? (isAr ? 'الملف أكبر من حد المعاينة. افتح الأصل على Drive.' : 'This file is too large for inline preview. Open the original in Drive.')
      : error === 403 || error === 404
        ? (isAr ? 'تعذّر جلب هذا الملف. تحقق من صلاحية الوصول وافتح الأصل على Drive.' : 'This file could not be accessed. Check your permissions and open the original in Drive.')
        : (isAr ? 'لم تُعرض صفحات الملف هنا. جرّب فتح الأصل على Drive.' : 'The PDF could not be displayed here. Try opening the original in Drive.');
    return <p role="alert" className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">{message}</p>;
  }

  if (!pdf) return (
    <p role="status" className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/60 p-6 text-sm text-slate-200">
      <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
      {isAr ? 'جارٍ جلب نسخة PDF الأصلية من Drive…' : 'Loading the original PDF from Drive…'}
    </p>
  );

  const Previous = isAr ? ChevronRight : ChevronLeft;
  const Next = isAr ? ChevronLeft : ChevronRight;
  const button = 'inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-600 bg-slate-900 px-3 text-sm font-semibold text-white hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-sky-300 disabled:opacity-40';
  const pageLabel = isAr ? `صفحة ${pageNumber} من ${pdf.numPages}` : `Page ${pageNumber} of ${pdf.numPages}`;
  return (
    <div className="min-w-0 space-y-3">
      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-700 bg-[#10172b] p-2 sm:p-3">
        <button type="button" className={button} disabled={pageNumber === 1} onClick={() => goTo(pageNumber - 1)}>
          <Previous className="size-4" aria-hidden="true" /> {isAr ? 'السابق' : 'Previous'}
        </button>
        <button type="button" className={button} disabled={pageNumber === pdf.numPages} onClick={() => goTo(pageNumber + 1)}>
          {isAr ? 'التالي' : 'Next'} <Next className="size-4" aria-hidden="true" />
        </button>
        <form className="flex items-center gap-1.5" onSubmit={event => { event.preventDefault(); goTo(Number(pageField)); }}>
          <input type="number" min={1} max={pdf.numPages} required dir="ltr" value={pageField}
            onChange={event => setPageField(event.target.value)} aria-label={isAr ? 'رقم صفحة PDF' : 'PDF page number'}
            className="min-h-11 w-17 rounded-lg border border-slate-600 bg-slate-950 px-2 text-center text-sm text-white focus-visible:outline-2 focus-visible:outline-sky-300" />
          <button className={button} type="submit">{isAr ? 'اذهب' : 'Go'}</button>
        </form>
        <button type="button" aria-pressed={zoomed} className={button} onClick={() => setZoomed(value => !value)}>
          {zoomed ? <ZoomOut className="size-4" aria-hidden="true" /> : <ZoomIn className="size-4" aria-hidden="true" />}
          {zoomed ? (isAr ? 'ملاءمة العرض' : 'Fit width') : (isAr ? 'تكبير' : 'Zoom in')}
        </button>
        <span role="status" className="px-1 text-sm tabular-nums text-slate-300">{pageLabel}</span>
      </div>
      <div dir="ltr" tabIndex={0} aria-label={isAr ? 'معاينة الصفحة الأصلية' : 'Original page preview'} aria-busy={paintedPage !== pageNumber}
        className="max-h-[72vh] min-h-28 overflow-auto rounded-2xl border border-slate-700 bg-[#050914] p-2 focus-visible:outline-2 focus-visible:outline-sky-300 sm:p-4">
        {paintedPage !== pageNumber && <p role="status" className="p-3 text-center text-sm text-slate-300">{isAr ? 'جارٍ عرض الصفحة…' : 'Rendering page…'}</p>}
        <canvas key={pageNumber} ref={canvasRef} role="img" aria-label={`${pageLabel} — ${title}`} hidden={paintedPage !== pageNumber}
          className={`mx-auto h-auto bg-white shadow-xl ${zoomed ? 'w-[68rem] max-w-none' : 'w-full max-w-[48rem]'}`} />
      </div>
    </div>
  );
}
