const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pdf-BLGzTajR.js","assets/preload-helper-B6u0oZm0.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { T as ZoomIn } from "./PautOmniScanDevice-RPtvm5lr.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { An as ChevronLeft, kn as ChevronRight } from "./index-YqanijLY.js";
import { a as ZoomOut } from "./AcademyContent-z2XZBbJH.js";
//#region src/components/academy/DrivePdfPreview.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/** Render the original PDF page, including scanned pages, without text extraction or reflow. */
function DrivePdfPreview({ language, title, loadBytes, onSessionExpired }) {
	const isAr = language === "ar";
	const [pdf, setPdf] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [pageNumber, setPageNumber] = (0, import_react.useState)(1);
	const [pageField, setPageField] = (0, import_react.useState)("1");
	const [paintedPage, setPaintedPage] = (0, import_react.useState)(0);
	const [zoomed, setZoomed] = (0, import_react.useState)(false);
	const canvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const controller = new AbortController();
		let task;
		(async () => {
			const [pdfjs, worker] = await Promise.all([__vitePreload(() => import("./pdf-BLGzTajR.js"), __vite__mapDeps([0,1])), __vitePreload(() => import("./pdf.worker.min-BfFOY7XW.js"), [])]);
			if (controller.signal.aborted) return;
			const bytes = await loadBytes(controller.signal);
			if (controller.signal.aborted) return;
			pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
			task = pdfjs.getDocument({
				data: bytes,
				useSystemFonts: true,
				verbosity: 0
			});
			const document = await task.promise;
			if (!controller.signal.aborted) setPdf(document);
		})().catch((failure) => {
			if (controller.signal.aborted) return;
			const status = failure?.status;
			if (status === 401) onSessionExpired();
			else setError(status ?? 0);
			controller.abort();
			task?.destroy().catch(() => {});
			task = void 0;
		});
		return () => {
			controller.abort();
			task?.destroy().catch(() => {});
		};
	}, [loadBytes, onSessionExpired]);
	(0, import_react.useEffect)(() => {
		if (!pdf) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		let disposed = false;
		let render;
		pdf.getPage(pageNumber).then(async (page) => {
			if (disposed) return;
			const base = page.getViewport({ scale: 1 });
			const viewport = page.getViewport({ scale: Math.min(2.5, 1600 / base.width, 2200 / base.height) });
			canvas.width = Math.max(1, Math.ceil(viewport.width));
			canvas.height = Math.max(1, Math.ceil(viewport.height));
			render = page.render({
				canvas,
				viewport
			});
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
	const goTo = (target) => {
		if (!pdf) return;
		const page = Number.isInteger(target) ? Math.max(1, Math.min(target, pdf.numPages)) : pageNumber;
		if (page !== pageNumber) setPaintedPage(0);
		setPageNumber(page);
		setPageField(String(page));
	};
	if (error !== null) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		role: "alert",
		className: "rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100",
		children: error === 413 ? isAr ? "الملف أكبر من حد المعاينة. افتح الأصل على Drive." : "This file is too large for inline preview. Open the original in Drive." : error === 403 || error === 404 ? isAr ? "تعذّر جلب هذا الملف. تحقق من صلاحية الوصول وافتح الأصل على Drive." : "This file could not be accessed. Check your permissions and open the original in Drive." : isAr ? "لم تُعرض صفحات الملف هنا. جرّب فتح الأصل على Drive." : "The PDF could not be displayed here. Try opening the original in Drive."
	});
	if (!pdf) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		role: "status",
		className: "flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-950/60 p-6 text-sm text-slate-200",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
			className: "size-4 animate-spin motion-reduce:animate-none",
			"aria-hidden": "true"
		}), isAr ? "جارٍ جلب نسخة PDF الأصلية من Drive…" : "Loading the original PDF from Drive…"]
	});
	const Previous = isAr ? ChevronRight : ChevronLeft;
	const Next = isAr ? ChevronLeft : ChevronRight;
	const button = "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-slate-600 bg-slate-900 px-3 text-sm font-semibold text-white hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-sky-300 disabled:opacity-40";
	const pageLabel = isAr ? `صفحة ${pageNumber} من ${pdf.numPages}` : `Page ${pageNumber} of ${pdf.numPages}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center gap-2 rounded-xl border border-slate-700 bg-[#10172b] p-2 sm:p-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: button,
					disabled: pageNumber === 1,
					onClick: () => goTo(pageNumber - 1),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Previous, {
							className: "size-4",
							"aria-hidden": "true"
						}),
						" ",
						isAr ? "السابق" : "Previous"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: button,
					disabled: pageNumber === pdf.numPages,
					onClick: () => goTo(pageNumber + 1),
					children: [
						isAr ? "التالي" : "Next",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Next, {
							className: "size-4",
							"aria-hidden": "true"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "flex items-center gap-1.5",
					onSubmit: (event) => {
						event.preventDefault();
						goTo(Number(pageField));
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "number",
						min: 1,
						max: pdf.numPages,
						required: true,
						dir: "ltr",
						value: pageField,
						onChange: (event) => setPageField(event.target.value),
						"aria-label": isAr ? "رقم صفحة PDF" : "PDF page number",
						className: "min-h-11 w-17 rounded-lg border border-slate-600 bg-slate-950 px-2 text-center text-sm text-white focus-visible:outline-2 focus-visible:outline-sky-300"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: button,
						type: "submit",
						children: isAr ? "اذهب" : "Go"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": zoomed,
					className: button,
					onClick: () => setZoomed((value) => !value),
					children: [zoomed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, {
						className: "size-4",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, {
						className: "size-4",
						"aria-hidden": "true"
					}), zoomed ? isAr ? "ملاءمة العرض" : "Fit width" : isAr ? "تكبير" : "Zoom in"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					role: "status",
					className: "px-1 text-sm tabular-nums text-slate-300",
					children: pageLabel
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			dir: "ltr",
			tabIndex: 0,
			"aria-label": isAr ? "معاينة الصفحة الأصلية" : "Original page preview",
			"aria-busy": paintedPage !== pageNumber,
			className: "max-h-[72vh] min-h-28 overflow-auto rounded-2xl border border-slate-700 bg-[#050914] p-2 focus-visible:outline-2 focus-visible:outline-sky-300 sm:p-4",
			children: [paintedPage !== pageNumber && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "p-3 text-center text-sm text-slate-300",
				children: isAr ? "جارٍ عرض الصفحة…" : "Rendering page…"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				role: "img",
				"aria-label": `${pageLabel} — ${title}`,
				hidden: paintedPage !== pageNumber,
				className: `mx-auto h-auto bg-white shadow-xl ${zoomed ? "w-[68rem] max-w-none" : "w-full max-w-[48rem]"}`
			}, pageNumber)]
		})]
	});
}
//#endregion
export { DrivePdfPreview as default };
