import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as createLucideIcon } from "./createLucideIcon-Cyy1bEkm.js";
import { t as ArrowDown } from "./arrow-down-BmMkiT_n.js";
import { t as GitBranch } from "./git-branch-C1EFumaC.js";
import { t as Inbox } from "./inbox-DP3Rsymp.js";
import { t as LockKeyhole } from "./lock-keyhole-pjjign0a.js";
import { t as Plus } from "./plus-CZjdWV3u.js";
import { t as ShieldCheck } from "./shield-check-BseoenC-.js";
import { At as Trash2, Ln as Bot, Pt as Sparkles, Sn as Download, Wt as Play, cn as Layers } from "./index-CTYvj17h.js";
import { _ as normaliseFactoryRequest, a as shortDate, c as DEFAULT_FACTORY_NEURON, d as FACTORY_LIMITS, f as FACTORY_OUTPUTS, g as factoryBundle, h as FACTORY_TRIGGERS, i as numberText, l as FACTORY_CELLS, m as FACTORY_TASKS, n as AdminMessage, o as useAdminClient, p as FACTORY_SAMPLES, r as adminError, s as AdminApiError, u as FACTORY_CELL_COPY, v as simulateFactory, y as CircuitBoard } from "./AdminPortal-DSTyfjRV.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ArrowUp = createLucideIcon("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Braces = createLucideIcon("braces", [["path", {
	d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1",
	key: "ezmyqa"
}], ["path", {
	d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
	key: "e1hn23"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Clipboard = createLucideIcon("clipboard", [["rect", {
	width: "8",
	height: "4",
	x: "8",
	y: "2",
	rx: "1",
	ry: "1",
	key: "tgr4d6"
}], ["path", {
	d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
	key: "116196"
}]]);
//#endregion
//#region src/admin/factoryTemplates.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var FACTORY_TASK_COPY = {
	inbox: {
		ar: "متابعة طلبات الأسعار",
		en: "Quote follow-up"
	},
	announcement: {
		ar: "مراجعة إعلان الموقع",
		en: "Site announcement review"
	},
	custom: {
		ar: "مهمة مخصّصة",
		en: "Custom task"
	}
};
var FACTORY_OUTPUT_COPY = {
	scenario: {
		ar: "سيناريو",
		en: "Scenario"
	},
	block: {
		ar: "بلوك كود",
		en: "Code block"
	},
	bot: {
		ar: "مخطط روبوت",
		en: "Bot blueprint"
	},
	neuron: {
		ar: "خلية عصبية",
		en: "Neural cell"
	}
};
var FACTORY_TRIGGER_COPY = {
	manual: {
		ar: "بطلب من المشرف",
		en: "Staff request"
	},
	daily: {
		ar: "متابعة يومية مقترحة",
		en: "Suggested daily review"
	},
	snapshot: {
		ar: "عند مراجعة لقطة جديدة",
		en: "When reviewing a new snapshot"
	}
};
/** Each offline snippet is a pure, input-driven threshold check. No I/O or connections. */
var BLOCKS = {
	TypeScript: `export function needsReview(signal: number, threshold = 1): boolean {
  return Number.isFinite(signal) && signal >= threshold;
}
`,
	JavaScript: `export function needsReview(signal, threshold = 1) {
  return Number.isFinite(signal) && signal >= threshold;
}
`,
	Python: `from math import isfinite


def needs_review(signal: float, threshold: float = 1.0) -> bool:
    return isfinite(signal) and signal >= threshold
`,
	Go: `package review

import "math"

func NeedsReview(signal, threshold float64) bool {
    return !math.IsInf(signal, 0) && !math.IsNaN(signal) && signal >= threshold
}
`,
	Rust: `pub fn needs_review(signal: f64, threshold: f64) -> bool {
    signal.is_finite() && signal >= threshold
}
`,
	Java: `final class Review {
    static boolean needsReview(double signal, double threshold) {
        return Double.isFinite(signal) && signal >= threshold;
    }
}
`,
	"C#": `public static class Review {
    public static bool NeedsReview(double signal, double threshold = 1) =>
        double.IsFinite(signal) && signal >= threshold;
}
`,
	"C++": `#include <cmath>

bool needs_review(double signal, double threshold = 1) {
    return std::isfinite(signal) && signal >= threshold;
}
`,
	PHP: `<?php
function needsReview(float $signal, float $threshold = 1.0): bool {
    return is_finite($signal) && $signal >= $threshold;
}
`,
	Ruby: `def needs_review?(signal, threshold = 1)
  signal.is_a?(Numeric) && signal.finite? && signal >= threshold
end
`,
	Kotlin: `fun needsReview(signal: Double, threshold: Double = 1.0): Boolean =
    signal.isFinite() && signal >= threshold
`,
	Swift: `func needsReview(_ signal: Double, threshold: Double = 1) -> Bool {
    signal.isFinite && signal >= threshold
}
`,
	"SQL (SQLite)": `-- Bind both parameters as numbers. Read-only: no table is modified.
SELECT CASE WHEN :signal >= :threshold THEN 1 ELSE 0 END AS needs_review;
`
};
var FACTORY_LANGUAGES = Object.keys(BLOCKS);
function starterCells(task) {
	return (task === "custom" ? [
		"input",
		"neuron",
		"draft"
	] : [
		"input",
		"rule",
		"draft"
	]).map((kind, index) => ({
		id: `starter-${index}`,
		kind,
		label: "",
		...kind === "neuron" ? { neuron: { ...DEFAULT_FACTORY_NEURON } } : {}
	}));
}
var cellLabel = (cell, locale) => cell.label.trim() || FACTORY_CELL_COPY[cell.kind][locale];
function neuronBlock(language, { queueWeight, delayWeight, bias, threshold }) {
	const n = (value, fallback, min, max) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
	const wq = n(queueWeight, 1, -3, 3);
	const wd = n(delayWeight, 2, -3, 3);
	const b = n(bias, -1, -3, 3);
	const t = n(threshold, .6, 0, 1);
	if (language === "Python") return `from math import exp, isfinite


def unit(value: float) -> float:
    return min(1, max(0, value)) if isfinite(value) else 0


def neuron(queue: float, delay: float) -> tuple[float, bool]:
    weighted = (${wq}) * unit(queue) + (${wd}) * unit(delay) + (${b})
    score = 1 / (1 + exp(-weighted))
    return score, score >= ${t}
`;
	if (language === "TypeScript" || language === "JavaScript") {
		const type = language === "TypeScript" ? ": number" : "";
		return `const unit = (x${type}) => Number.isFinite(x) ? Math.min(1, Math.max(0, x)) : 0;

export function neuron(queue${type}, delay${type}) {
  const weighted = (${wq}) * unit(queue) + (${wd}) * unit(delay) + (${b});
  const score = 1 / (1 + Math.exp(-weighted));
  return { score, recommendReview: score >= ${t} };
}
`;
	}
	return null;
}
function localFactoryDraft(request, cells) {
	const { task, output, locale } = request;
	const ar = locale === "ar";
	const readSignal = `${ar ? "المدخل المقترح:" : "Proposed input:"} ${task === "announcement" ? ar ? "حالة إظهار الإعلان (٠ أو ١)" : "announcement visibility (0 or 1)" : task === "inbox" ? ar ? "عدد الطلبات المتأخرة" : "the overdue count" : ar ? "إشارة رقمية تجريبية" : "a sample numeric signal"}.`;
	const summary = {
		scenario: `${readSignal} ${ar ? "رتّب خطوات القراءة والمتابعة وإعداد المسودة، ثم اعرض النتيجة على المشرف." : "Arrange the read, follow-up and draft steps, then present the result to a reviewer."}`,
		block: `${readSignal} ${ar ? "البلوك يأخذ رقمًا وعتبة ويرجع نتيجة منطقية، من غير اتصال أو تغيير بيانات." : "The block takes a number and a threshold and returns a boolean, without connecting to a service or changing data."}`,
		bot: `${readSignal} ${ar ? "استخدم بلوك الفرز لتحديد هل يلزم اقتراح تقرير داخلي. المشرف يراجع التقرير؛ المحفّز وصف فقط ولا يرسل شيء تلقائيًا." : "Use the starter rule to decide whether to propose an internal follow-up report. Staff review the report; the trigger is descriptive and sends nothing automatically."}`,
		neuron: ar ? "خلية رقمية تعليمية تجمع الإشارات بالأوزان وتحسب درجة بين ٠ و١. ليست نموذجًا مدرّبًا ولا تتخذ قرارات في الموقع." : "An educational neuron combines weighted inputs into a score between 0 and 1. It is not trained and does not make site decisions."
	}[output];
	const code = output === "scenario" ? null : output === "neuron" ? neuronBlock(request.language, cells.find((cell) => cell.kind === "neuron")?.neuron ?? DEFAULT_FACTORY_NEURON) : Object.prototype.hasOwnProperty.call(BLOCKS, request.language) ? BLOCKS[request.language].trimEnd() : null;
	return {
		title: `${FACTORY_OUTPUT_COPY[output][locale]} · ${FACTORY_TASK_COPY[task][locale]}`,
		summary,
		steps: cells.map((cell) => ({
			kind: cell.kind,
			label: cellLabel(cell, locale)
		})),
		code,
		checks: ar ? [
			"جرّب حالة عادية وحالة تحتاج متابعة ببيانات اصطناعية.",
			"تأكد أن الخرج مقترح داخلي فقط وأن آخر خطوة للمشرف.",
			"افحص الكود في بيئة اختبار منفصلة قبل أي استخدام فعلي."
		] : [
			"Try one quiet and one follow-up case on synthetic inputs.",
			"Verify that the result is internal and the last step is for staff review.",
			"Review and test the code separately before real use."
		]
	};
}
//#endregion
//#region src/components/admin/AdminFactory.tsx
var import_jsx_runtime = require_jsx_runtime();
var outputIcon = {
	scenario: GitBranch,
	block: Braces,
	bot: Bot,
	neuron: CircuitBoard
};
var cellIcon = {
	input: Inbox,
	rule: GitBranch,
	neuron: CircuitBoard,
	draft: Layers
};
var traceCopy = {
	read: {
		ar: "قُرئت العيّنة",
		en: "Sample read"
	},
	flagged: {
		ar: "متابعة مقترحة",
		en: "Follow-up suggested"
	},
	clear: {
		ar: "لا إشارة متابعة",
		en: "No follow-up signal"
	},
	drafted: {
		ar: "مسودة داخلية مقترحة",
		en: "Internal draft proposed"
	},
	no_input: {
		ar: "أضف القراءة قبل هذه الخطوة",
		en: "Read a signal before this step"
	},
	review: {
		ar: "بانتظار مراجعة المشرف",
		en: "Waiting for human review"
	}
};
function failureText(error, language) {
	if (error instanceof AdminApiError) {
		const ar = language === "ar";
		switch (error.code) {
			case "factory_not_configured": return ar ? "التوليد بالذكاء غير مهيّأ على الخادم. القوالب المحلية متاحة." : "AI drafting is not configured on the server. Local templates are available.";
			case "factory_invalid_request": return ar ? "راجع الوصف واللغة والخطوات قبل التوليد." : "Check the brief, language and steps before drafting.";
			case "factory_invalid_draft": return ar ? "ردّ النموذج لم يطابق صيغة المسودة. جرّب وصفًا أقصر أو استخدم قالبًا محليًا." : "The model returned an invalid draft. Try a shorter brief or a local template.";
			case "factory_timeout": return ar ? "استغرق التوليد وقتًا طويلًا. تقدر تجرّب تاني أو تستخدم قالبًا محليًا." : "Drafting timed out. Retry or use a local template.";
			case "factory_unavailable": return ar ? "تعذّر اتصال المصنع بالنموذج. لم تتغيّر المسودة الحالية." : "The factory could not reach the model. Your current draft was not changed.";
		}
	}
	return adminError(error, language);
}
function NeuronControls({ language, neuron, onChange }) {
	const ar = language === "ar";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
		className: "factory-neuron",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: ar ? "ضبط الخلية التجريبية" : "Tune the sample neuron" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "factory-neuron-grid",
				children: [
					{
						id: "queueWeight",
						label: ar ? "وزن الطلبات الجديدة" : "New requests weight",
						min: -3,
						max: 3
					},
					{
						id: "delayWeight",
						label: ar ? "وزن التأخير" : "Overdue weight",
						min: -3,
						max: 3
					},
					{
						id: "bias",
						label: ar ? "الانحياز" : "Bias",
						min: -3,
						max: 3
					},
					{
						id: "threshold",
						label: ar ? "عتبة المتابعة" : "Review threshold",
						min: 0,
						max: 1
					}
				].map(({ id, label, min, max }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "range",
					min,
					max,
					step: .05,
					value: neuron[id],
					onChange: (event) => onChange({
						...neuron,
						[id]: event.target.valueAsNumber
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("output", {
					dir: "ltr",
					children: neuron[id].toFixed(2)
				})] })] }, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ar ? "نوزن إشارتين، نجمعهما، ونحوّل الناتج إلى درجة بين ٠ و١. لا يوجد تدريب أو قرار تلقائي." : "Two weighted sample signals are combined into a score from 0 to 1. No training or automatic decision." })
		]
	});
}
function AdminFactory({ language, snapshot, aiConfigured, active = true, onSessionError }) {
	const adminClient = useAdminClient();
	const ar = language === "ar";
	const t = (arabic, english) => ar ? arabic : english;
	const heading = (0, import_react.useId)();
	const [task, setTask] = (0, import_react.useState)("inbox");
	const [output, setOutput] = (0, import_react.useState)("bot");
	const [trigger, setTrigger] = (0, import_react.useState)("daily");
	const [programming, setProgramming] = (0, import_react.useState)("TypeScript");
	const [otherLanguage, setOtherLanguage] = (0, import_react.useState)("");
	const [brief, setBrief] = (0, import_react.useState)("");
	const [includeSnapshot, setIncludeSnapshot] = (0, import_react.useState)(false);
	const [cells, setCells] = (0, import_react.useState)(() => starterCells("inbox"));
	const [nextKind, setNextKind] = (0, import_react.useState)("neuron");
	const [sample, setSample] = (0, import_react.useState)("busy");
	const [showTrace, setShowTrace] = (0, import_react.useState)(false);
	const [prepared, setPrepared] = (0, import_react.useState)(null);
	const [pending, setPending] = (0, import_react.useState)(false);
	const [problem, setProblem] = (0, import_react.useState)("");
	const [notice, setNotice] = (0, import_react.useState)("");
	const sequence = (0, import_react.useRef)(0);
	const inflight = (0, import_react.useRef)(null);
	const rawInput = {
		task,
		output,
		trigger,
		locale: language,
		language: programming === "other" ? otherLanguage : programming,
		brief,
		includeSnapshot,
		cells: cells.map((cell) => cell.kind)
	};
	const signature = (steps) => JSON.stringify({
		...rawInput,
		cells: steps
	});
	const stale = prepared !== null && prepared.signature !== signature(cells);
	const trace = showTrace ? simulateFactory(cells, task, sample) : [];
	(0, import_react.useEffect)(() => () => inflight.current?.abort(), []);
	(0, import_react.useEffect)(() => {
		if (!active && inflight.current) {
			inflight.current.abort();
			inflight.current = null;
			setPending(false);
		}
	}, [active]);
	const designCell = (kind, label = "") => ({
		id: `cell-${++sequence.current}`,
		kind,
		label,
		...kind === "neuron" ? { neuron: { ...DEFAULT_FACTORY_NEURON } } : {}
	});
	function chooseOutput(next) {
		setOutput(next);
		if (next === "neuron" && !cells.some((cell) => cell.kind === "neuron") && cells.length < FACTORY_LIMITS.cells) {
			const added = designCell("neuron");
			setCells((current) => {
				const index = current.findIndex((cell) => cell.kind === "draft");
				return index < 0 ? [...current, added] : [
					...current.slice(0, index),
					added,
					...current.slice(index)
				];
			});
		}
	}
	function moveCell(index, delta) {
		setCells((current) => {
			const target = index + delta;
			if (target < 0 || target >= current.length) return current;
			const next = [...current];
			[next[index], next[target]] = [next[target], next[index]];
			return next;
		});
	}
	function updateCell(id, changes) {
		setCells((current) => current.map((cell) => cell.id === id ? {
			...cell,
			...changes
		} : cell));
	}
	function cancelDraft() {
		inflight.current?.abort();
		inflight.current = null;
		setPending(false);
		setNotice(t("تم إيقاف انتظار المسودة.", "Stopped waiting for the draft."));
	}
	async function generate(source) {
		if (!active || inflight.current) return;
		setNotice("");
		setProblem("");
		const input = normaliseFactoryRequest(rawInput, source === "ai");
		if (!input) {
			setProblem(t("حدّد لغة صحيحة وخطوة واحدة على الأقل. للتوليد بالذكاء اكتب هدفًا لا يقل عن ٨ أحرف.", "Choose a valid language and at least one cell. AI drafting needs a brief of at least 8 characters."));
			return;
		}
		const seed = {
			input,
			cells,
			signature: signature(cells),
			source
		};
		if (source === "template") {
			setPrepared({
				...seed,
				draft: localFactoryDraft(input, cells)
			});
			return;
		}
		const controller = new AbortController();
		inflight.current = controller;
		setPending(true);
		try {
			const draft = await adminClient.factoryDraft(input, controller.signal);
			if (!controller.signal.aborted) setPrepared({
				...seed,
				draft
			});
		} catch (error) {
			if (!controller.signal.aborted && !onSessionError(error)) setProblem(failureText(error, language));
		} finally {
			if (inflight.current === controller) {
				inflight.current = null;
				setPending(false);
			}
		}
	}
	function applySteps() {
		if (!prepared || stale || !prepared.draft.steps.length) return;
		const next = prepared.draft.steps.map(({ kind, label }) => designCell(kind, label));
		setCells(next);
		setShowTrace(false);
		setPrepared({
			...prepared,
			cells: next,
			input: {
				...prepared.input,
				cells: next.map((cell) => cell.kind)
			},
			signature: signature(next)
		});
		setNotice(t("تم اعتماد ترتيب الخطوات في المسودة فقط.", "The suggested steps are now in your draft."));
	}
	function download() {
		if (!prepared || stale) return;
		const exportCells = prepared.cells.map((cell) => ({
			...cell,
			label: cellLabel(cell, prepared.input.locale)
		}));
		const bundle = factoryBundle(prepared.input, exportCells, prepared.draft, prepared.source);
		const url = URL.createObjectURL(new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" }));
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = `insco-${prepared.input.output}-draft.json`;
		try {
			anchor.click();
		} finally {
			setTimeout(() => URL.revokeObjectURL(url), 1e3);
		}
	}
	async function copy() {
		if (!prepared?.draft.code || stale) return;
		try {
			await navigator.clipboard.writeText(prepared.draft.code);
			setNotice(t("اتنسخ الكود. راجعه قبل الاستخدام.", "Code copied. Review it before use."));
		} catch {
			setNotice(t("النسخ التلقائي غير متاح؛ حدّد الكود وانسخه يدويًا.", "Clipboard unavailable; select the code to copy it manually."));
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "factory-studio",
		"aria-labelledby": heading,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "factory-hero",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "factory-hero-intro",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "factory-kicker",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircuitBoard, {
								size: 15,
								"aria-hidden": "true"
							}), " INSCO / BUILD STUDIO"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: heading,
							children: t("من مهمة متابعة إلى حل برمجي", "Turn an operations task into a build plan")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("صمّم الخطوات، جرّبها بعيّنة، وصدّر مسودة كود أو روبوت للمراجعة.", "Compose steps, rehearse them with a sample, and export a code or bot draft for review.") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "factory-badge",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								size: 14,
								"aria-hidden": "true"
							}), t("مسودات فقط · بدون تشغيل أو نشر", "Drafts only · no execution or deployment")]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "factory-snapshot",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("لقطة متابعة الموقع", "Site operations snapshot") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							dateTime: snapshot.capturedAt,
							children: shortDate(snapshot.capturedAt, language, {
								dateStyle: "short",
								timeStyle: "short"
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: [
							[t("جديدة", "New"), snapshot.newRequests],
							[t("قيد المتابعة", "In follow-up"), snapshot.inProgress],
							[t("متأخرة", "Overdue"), snapshot.overdue]
						].map(([label, value], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: i === 2 && snapshot.overdue > 0 ? "factory-metric-attention" : "",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: numberText(Number(value), language) })]
						}, label)) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ad-dot" }), snapshot.announcementEnabled ? t("إعلان الموقع ظاهر", "Site announcement visible") : t("إعلان الموقع مخفي", "Site announcement hidden")] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "factory-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "ad-panel factory-brief",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-panel-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("موجز العمل", "Work brief") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("اختار مهمة ومخرجها.", "Choose a task and its deliverable.") })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: t("المهمة", "Task") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "factory-presets",
							children: FACTORY_TASKS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pending,
								"aria-pressed": task === key,
								onClick: () => setTask(key),
								children: FACTORY_TASK_COPY[key][language]
							}, key))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: t("نوع المخرج", "Deliverable") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "factory-modes",
							children: FACTORY_OUTPUTS.map((key) => {
								const Icon = outputIcon[key];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: pending,
									"aria-pressed": output === key,
									onClick: () => chooseOutput(key),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 18,
										"aria-hidden": "true"
									}), FACTORY_OUTPUT_COPY[key][language]]
								}, key);
							})
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "factory-field",
							children: [t("هدف المهمة", "Task objective"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "ad-input",
								rows: 4,
								maxLength: FACTORY_LIMITS.brief,
								value: brief,
								disabled: pending,
								onChange: (event) => setBrief(event.target.value),
								placeholder: t("مثلاً: جهّز مسودة تقرير يومي عن الطلبات المتأخرة للفريق…", "Example: draft a daily report for staff about overdue requests…")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-selects",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "factory-field",
								children: [t("لغة البرمجة", "Programming language"), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "ad-input",
									value: programming,
									disabled: pending,
									onChange: (event) => setProgramming(event.target.value),
									children: [FACTORY_LANGUAGES.map((name) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: name }, name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "other",
										children: t("لغة أخرى…", "Other language…")
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "factory-field",
								children: [t("محفّز مقترح", "Proposed trigger"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "ad-input",
									value: trigger,
									disabled: pending,
									onChange: (event) => setTrigger(event.target.value),
									children: FACTORY_TRIGGERS.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: key,
										children: FACTORY_TRIGGER_COPY[key][language]
									}, key))
								})]
							})]
						}),
						programming === "other" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "factory-field",
							children: [t("اسم اللغة", "Language name"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "ad-input",
								dir: "auto",
								maxLength: FACTORY_LIMITS.language,
								value: otherLanguage,
								disabled: pending,
								onChange: (event) => setOtherLanguage(event.target.value)
							})]
						}),
						aiConfigured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "factory-consent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: includeSnapshot,
								disabled: pending,
								onChange: (event) => setIncludeSnapshot(event.target.checked)
							}), t("أرفق إجماليات الموقع مع طلب الذكاء (بدون بيانات العملاء)", "Include aggregate site counts in the AI request (no customer details)")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "factory-hint",
							children: aiConfigured ? t("زر الذكاء يرسل الوصف إلى Gemini. ما تدخلش مفاتيح أو معلومات خاصة.", "AI drafting sends your brief to Gemini. Do not enter keys or private information.") : t("القوالب متاحة بدون مفتاح. التوليد من وصفك يحتاج Gemini على الخادم.", "Templates need no key. Drafting from your brief requires Gemini on the server.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "ad-button ad-button-muted",
									disabled: pending,
									onClick: () => void generate("template"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {
										size: 16,
										"aria-hidden": "true"
									}), t("إنشاء من قالب", "Build from template")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "ad-button ad-primary",
									disabled: !aiConfigured || pending,
									onClick: () => void generate("ai"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										size: 16,
										"aria-hidden": "true"
									}), pending ? t("جارٍ تجهيز المسودة…", "Drafting…") : t("مسودة بالذكاء", "Draft with AI")]
								}),
								pending && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ad-text-button",
									onClick: cancelDraft,
									children: t("إلغاء", "Cancel")
								})
							]
						}),
						problem && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminMessage, { children: problem })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "ad-panel factory-board",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-panel-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("لوحة السيناريو", "Scenario board") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("ركّب الخلايا بالترتيب. المراجعة البشرية ثابتة في النهاية.", "Arrange the cells. Human review always stays at the end.") })] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-add",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "factory-field",
								children: [t("نوع الخلية", "Cell type"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "ad-input",
									value: nextKind,
									disabled: pending,
									onChange: (event) => setNextKind(event.target.value),
									children: FACTORY_CELLS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: kind,
										children: FACTORY_CELL_COPY[kind][language]
									}, kind))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ad-button ad-button-muted",
								disabled: pending || cells.length >= FACTORY_LIMITS.cells,
								onClick: () => {
									const added = designCell(nextKind);
									setCells((current) => [...current, added]);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									size: 16,
									"aria-hidden": "true"
								}), t("أضف خلية", "Add cell")]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "factory-pipeline",
							children: [cells.map((cell, index) => {
								const Icon = cellIcon[cell.kind];
								const result = trace.find((item) => item.id === cell.id);
								const number = numberText(index + 1, language);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "factory-cell-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											size: 18,
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "factory-cell-body",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "factory-cell-label",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													number,
													" · ",
													FACTORY_CELL_COPY[cell.kind][language]
												] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													className: "ad-input",
													"aria-label": t(`اسم الخلية ${number}`, `Cell ${number} name`),
													value: cell.label,
													placeholder: FACTORY_CELL_COPY[cell.kind][language],
													maxLength: 100,
													disabled: pending,
													onChange: (event) => updateCell(cell.id, { label: event.target.value })
												})]
											}),
											cell.neuron && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
												disabled: pending,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NeuronControls, {
													language,
													neuron: cell.neuron,
													onChange: (neuron) => updateCell(cell.id, { neuron })
												})
											}),
											result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: `factory-trace factory-trace-${result.state}`,
												children: [traceCopy[result.state][language], result.score !== void 0 ? ` · ${numberText(Math.round(result.score * 100), language)}%` : ""]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "factory-cell-actions",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "ad-icon-button",
												title: t("حرّك لأعلى", "Move up"),
												"aria-label": t(`حرّك الخلية ${number} لأعلى`, `Move cell ${number} up`),
												disabled: pending || index === 0,
												onClick: () => moveCell(index, -1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
													size: 15,
													"aria-hidden": "true"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "ad-icon-button",
												title: t("حرّك لأسفل", "Move down"),
												"aria-label": t(`حرّك الخلية ${number} لأسفل`, `Move cell ${number} down`),
												disabled: pending || index === cells.length - 1,
												onClick: () => moveCell(index, 1),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
													size: 15,
													"aria-hidden": "true"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "ad-icon-button",
												title: t("احذف الخلية", "Remove cell"),
												"aria-label": t(`احذف الخلية ${number}`, `Remove cell ${number}`),
												disabled: pending,
												onClick: () => setCells((current) => current.filter((item) => item.id !== cell.id)),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
													size: 15,
													"aria-hidden": "true"
												})
											})
										]
									})
								] }, cell.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "factory-review",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "factory-cell-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, {
										size: 18,
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: FACTORY_CELL_COPY.review[language] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: showTrace ? traceCopy.review[language] : t("لا إجراء على الموقع من هنا", "No live action from this workspace") })] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-simulation",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "factory-field",
								children: [t("عيّنة اصطناعية", "Synthetic sample"), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									className: "ad-input",
									value: sample,
									onChange: (event) => setSample(event.target.value),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "quiet",
										children: t("يوم هادئ", "Quiet day")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "busy",
										children: t("طلبات تحتاج متابعة", "Follow-up queue")
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ad-button ad-button-muted",
								onClick: () => setShowTrace(true),
								disabled: !cells.length,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									size: 16,
									"aria-hidden": "true"
								}), t("حاكِ الخطوات", "Rehearse steps")]
							})]
						}),
						showTrace && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "factory-hint",
							role: "status",
							children: [
								t("محاكاة محلية ببيانات اصطناعية، من غير تشغيل الكود:", "Local rehearsal on synthetic data; no code was run:"),
								" ",
								numberText(FACTORY_SAMPLES[sample].newRequests, language),
								" ",
								t("جديدة،", "new,"),
								" ",
								numberText(FACTORY_SAMPLES[sample].overdue, language),
								" ",
								t("متأخرة.", "overdue.")
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "ad-panel factory-output",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "factory-panel-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("مخرجات المصنع", "Factory output") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("راجع المسودة قبل ما تنسخها أو تشاركها.", "Review the draft before copying or sharing it.") })] })]
					}),
					!prepared ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "factory-empty",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {
							size: 27,
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("مفيش مسودة لسه. اختار مخرجًا واعمل قالبًا، أو اطلب مسودة بالذكاء.", "No draft yet. Choose a deliverable and build a template or request an AI draft.") })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						stale && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminMessage, { children: t("المدخلات اتغيّرت. أنشئ مسودة جديدة قبل النسخ أو التنزيل.", "The design changed. Generate a fresh draft before copying or downloading.") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-draft-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								dir: "auto",
								children: prepared.draft.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "factory-badge",
								children: prepared.source === "ai" ? t("مسودة Gemini", "Gemini draft") : t("قالب محلي", "Local template")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "factory-summary",
							children: prepared.draft.summary
						}),
						prepared.input.output === "bot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "factory-hint",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, {
									size: 15,
									"aria-hidden": "true"
								}),
								t("محفّز مقترح، مش روبوت شغّال:", "Proposed trigger, not a running bot:"),
								" ",
								FACTORY_TRIGGER_COPY[prepared.input.trigger][language]
							]
						}),
						prepared.source === "ai" && prepared.draft.steps.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-suggestions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("خطوات مقترحة", "Proposed steps") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", { children: prepared.draft.steps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									dir: "auto",
									children: step.label
								}, index)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "ad-text-button",
									onClick: applySteps,
									disabled: stale || pending,
									children: t("استبدل السيناريو بالخطوات المقترحة", "Replace scenario with proposed steps")
								})
							]
						}),
						prepared.draft.code ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-code",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Braces, {
								size: 16,
								"aria-hidden": "true"
							}), prepared.input.language] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
								dir: "ltr",
								tabIndex: 0,
								"aria-label": t("مسودة الكود", "Code draft"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: prepared.draft.code })
							})]
						}) : prepared.input.output !== "scenario" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "factory-hint",
							children: t("المسودة دي مفيهاش كود باللغة المختارة. جرّب قالبًا بلغة مدعومة أو التوليد بالذكاء لو متاح.", "This draft has no code in the chosen language. Try a supported template language or AI drafting if available.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-checks",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("قائمة المراجعة", "Review checklist") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: prepared.draft.checks.map((check, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								dir: "auto",
								children: check
							}, index)) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "factory-actions",
							children: [prepared.draft.code && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ad-button ad-button-muted",
								disabled: stale || pending,
								onClick: () => void copy(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clipboard, {
									size: 16,
									"aria-hidden": "true"
								}), t("انسخ الكود", "Copy code")]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "ad-button ad-primary",
								disabled: stale || pending,
								onClick: download,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									size: 16,
									"aria-hidden": "true"
								}), t("نزّل المسودة JSON", "Download draft JSON")]
							})]
						})
					] }),
					notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminMessage, {
						error: false,
						children: notice
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "factory-hint",
						children: t("التغييرات مؤقتة لحد ما تخرج من بوابة الإدارة. نزّل المسودة لو عايز تحتفظ بيها.", "Changes are temporary until you leave the admin portal. Download a draft to keep it.")
					})
				]
			})
		]
	});
}
//#endregion
export { AdminFactory as default };
