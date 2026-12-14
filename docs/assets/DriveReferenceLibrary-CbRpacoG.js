const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/DrivePdfPreview-pRDpumYt.js","assets/rolldown-runtime-oLLnCvco.js","assets/jsx-runtime-CJAQq89J.js","assets/PautOmniScanDevice-By_576A6.js","assets/createLucideIcon-Cyy1bEkm.js","assets/bell-Bl8gP0ak.js","assets/circle-check-C1rtQ7NC.js","assets/circle-x-uOqfXyjf.js","assets/crosshair-XjwIZtWZ.js","assets/flame-DuWslMqX.js","assets/folder-open-D1wS67ic.js","assets/lightbulb-CTcVa_Xg.js","assets/lock-open-DIp7Zxgu.js","assets/lock-Bn00vS2Q.js","assets/save-Bt8Ogdlf.js","assets/shield-check-BseoenC-.js","assets/index-CcEURx7E.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/academyAccountProgress-mT_56yJq.js","assets/three.module-CHXy-biC.js","assets/OrbitControls-Cyl-yuJZ.js","assets/loader-circle-BuW2oL63.js","assets/AcademyContent-Bu7Wsbxk.js","assets/archive-restore-ChKDF3bd.js","assets/archive-BsUCFfUa.js","assets/arrow-down-BmMkiT_n.js","assets/notebookHub-CNCtkDGG.js","assets/bookmark-Bj6h-3rd.js","assets/film-DtNt53Rt.js","assets/calendar-Dz5HIQpk.js","assets/circle-alert-BqP2ljBW.js","assets/circle-question-mark-Dii57cw2.js","assets/clock-B9C0lWAm.js","assets/video-off-CAFfZPZz.js","assets/file-check-DxS4P9sC.js","assets/flag-QznPmX9a.js","assets/list-checks-3PdhwBZP.js","assets/printer-DaNiHhDu.js","assets/plus-CZjdWV3u.js","assets/upload-CENY4Gxd.js","assets/user-check-D3m-wSgB.js","assets/jspdf.es.min-Cjiilahk.js","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/src-DPCcOsKy.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { p as LockKeyhole } from "./notebookHub-CNCtkDGG.js";
import { t as FolderOpen } from "./folder-open-D1wS67ic.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { Jn as BookOpen, Kt as Search, Qn as ArrowLeft, Zn as ArrowRight, kn as ExternalLink } from "./index-CcEURx7E.js";
import { E as deleteApp, k as initializeApp } from "./index.esm-D2Q-HN6p.js";
import { T as signInWithPopup, _ as inMemoryPersistence, a as auth, d as GoogleAuthProvider, l as isFirebaseConfigured, m as browserPopupRedirectResolver, u as firebase_applet_config_default, v as initializeAuth, y as onAuthStateChanged } from "./config-cGOJsf7_.js";
import { i as parseDriveFolderId, n as DEFAULT_INSCO_DRIVE_FOLDER_URL, r as formatFileSize, t as listDriveFolderTree } from "./AcademyContent-Bu7Wsbxk.js";
//#region src/utils/driveReferenceCatalog.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var REFERENCE_TOPICS = {
	ndt: {
		ar: "الفحوصات غير الإتلافية",
		en: "Non-destructive testing",
		accent: "#7dd3fc",
		code: "NDT"
	},
	welding: {
		ar: "اللحام والتفتيش",
		en: "Welding & inspection",
		accent: "#fcd34d",
		code: "WLD"
	},
	piping: {
		ar: "الأنابيب وأوعية الضغط",
		en: "Piping & pressure vessels",
		accent: "#6ee7b7",
		code: "PIP"
	},
	coatings: {
		ar: "الطلاء والحماية",
		en: "Coatings & protection",
		accent: "#c4b5fd",
		code: "CIP"
	},
	standards: {
		ar: "الأكواد والمعايير",
		en: "Codes & standards",
		accent: "#fda4af",
		code: "STD"
	},
	general: {
		ar: "مراجع هندسية عامة",
		en: "General engineering",
		accent: "#cbd5e1",
		code: "REF"
	}
};
var REFERENCE_TITLE_SCRIPTS = {
	arabic: {
		ar: "عربي",
		en: "Arabic script"
	},
	latin: {
		ar: "لاتيني",
		en: "Latin script"
	},
	other: {
		ar: "أخرى",
		en: "Other"
	}
};
var nameOrder = new Intl.Collator("en", {
	numeric: true,
	sensitivity: "base"
});
function normalize(value) {
	return value.normalize("NFKD").toLowerCase().replace(/[\p{M}\u0640]/gu, "").replace(/ى/g, "ي").replace(/[٠-٩۰-۹]/g, (digit) => String(digit.charCodeAt(0) & 15)).replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function detectTopic(name) {
	const text = normalize(name);
	if (/\b(?:cip\d*|coat(?:ing|ings)|ampp|nace)\b|الطلاء|التاكل/.test(text)) return "coatings";
	if (/\b(?:b31|dnv st f101|pip(?:e|es|ing|eline)|pressure vessels?|sec(?:tion)? viii)\b|انابيب|اوعيه الضغط|اوعية الضغط/.test(text)) return "piping";
	if (/\b(?:aws|cswip|weld\w*|hardfacing|15609|sec(?:tion)? ix)\b|اللحام/.test(text)) return "welding";
	if (/\b(?:nd[et]|non destructive|nondestructive|sec(?:tion)? v|ut|rt|mt|pt|vt|et|paut|tofd|ultrasonic|radiograph\w*)\b|اتلافي|الموجات فوق/.test(text)) return "ndt";
	if (/\b(?:asme|iso|dnv|astm|api|codes?|standards?)\b|معايير|مواصفات/.test(text)) return "standards";
	return "general";
}
function driveReferenceOriginal(id) {
	return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}
function canPreviewDriveReference(book) {
	return book.canDownload && !(book.sizeBytes && book.sizeBytes > 67108864);
}
function buildDriveReferenceCatalog(files) {
	const pdfs = files.filter((file) => file.mimeType === "application/pdf" && /^[\w-]+$/.test(file.id) && file.name.trim()).sort((a, b) => Number(b.canDownload === true) - Number(a.canDownload === true) || nameOrder.compare(a.name, b.name) || a.id.localeCompare(b.id));
	const ids = /* @__PURE__ */ new Set();
	const checksums = /* @__PURE__ */ new Set();
	const books = [];
	for (const file of pdfs) {
		const hash = /^[a-f\d]{32}$/i.test(file.md5Checksum ?? "") ? file.md5Checksum.toLowerCase() : void 0;
		if (ids.has(file.id) || hash && checksums.has(hash)) continue;
		ids.add(file.id);
		if (hash) checksums.add(hash);
		const title = file.name.replace(/[\u202a-\u202e\u2066-\u2069]/g, "").replace(/\.pdf$/i, "").replace(/_/g, " ").replace(/\s+/g, " ").trim() || file.name;
		const topic = detectTopic(title);
		books.push({
			id: file.id,
			title,
			sourceName: file.name,
			description: file.description?.trim(),
			topic: topic === "general" ? detectTopic(file.folderPath ?? "") : topic,
			titleScript: /\p{Script=Arabic}/u.test(title) ? "arabic" : /\p{Script=Latin}/u.test(title) ? "latin" : "other",
			year: normalize(title).match(/\b(?:19|20)\d{2}\b/)?.[0],
			folderPath: file.folderPath,
			sizeBytes: typeof file.sizeBytes === "number" && file.sizeBytes > 0 && Number.isFinite(file.sizeBytes) ? file.sizeBytes : void 0,
			canDownload: file.canDownload === true
		});
	}
	return {
		books: books.sort((a, b) => nameOrder.compare(a.title, b.title)),
		duplicateCount: pdfs.length - books.length
	};
}
function filterDriveReferences(books, query, topic, titleScript) {
	const terms = normalize(query).split(" ").filter(Boolean);
	return books.filter((book) => {
		if (topic && topic !== book.topic) return false;
		if (titleScript && titleScript !== book.titleScript) return false;
		if (!terms.length) return true;
		const labels = REFERENCE_TOPICS[book.topic];
		const haystack = normalize(`${book.title} ${book.description ?? ""} ${book.folderPath ?? ""} ${labels.ar} ${labels.en} ${labels.code}`);
		return terms.every((term) => haystack.includes(term));
	});
}
//#endregion
//#region src/client/driveReferenceService.ts
var connectionNumber = 0;
/** The reference shelf does not use the organizer's write scope or change the site login. */
async function connectDriveReferenceReader() {
	if (!isFirebaseConfigured) throw new Error("Google sign-in is not configured.");
	const readerApp = initializeApp(firebase_applet_config_default, `insco-reference-reader-${++connectionNumber}`);
	try {
		const readerAuth = initializeAuth(readerApp, {
			persistence: inMemoryPersistence,
			popupRedirectResolver: browserPopupRedirectResolver
		});
		const provider = new GoogleAuthProvider();
		provider.addScope("https://www.googleapis.com/auth/drive.readonly");
		provider.setCustomParameters({ prompt: "select_account consent" });
		const result = await signInWithPopup(readerAuth, provider);
		const token = GoogleAuthProvider.credentialFromResult(result)?.accessToken;
		if (!token) throw new Error("Google did not return a Drive token.");
		return token;
	} finally {
		await deleteApp(readerApp).catch(() => {});
	}
}
function onReferenceAccountChange(close) {
	if (!auth) return () => {};
	let previousUid;
	return onAuthStateChanged(auth, (user) => {
		const uid = user?.uid ?? null;
		if (previousUid !== void 0 && previousUid !== uid) close();
		previousUid = uid;
	});
}
async function loadDriveReferenceCatalog(token, folderId, signal) {
	const tree = await listDriveFolderTree(token, folderId, {
		pdfCatalog: true,
		signal
	});
	return {
		folderName: tree.folderName,
		truncated: tree.truncated,
		...buildDriveReferenceCatalog(tree.files)
	};
}
async function loadDriveReferencePdf(token, book, signal) {
	if (!canPreviewDriveReference(book)) throw Object.assign(/* @__PURE__ */ new Error("Preview not available"), { status: book.canDownload ? 413 : 403 });
	const response = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(book.id)}?alt=media&supportsAllDrives=true`, {
		headers: { Authorization: `Bearer ${token}` },
		credentials: "omit",
		cache: "no-store",
		signal
	});
	const reader = response.body?.getReader();
	let complete = false;
	try {
		if (!response.ok) throw Object.assign(/* @__PURE__ */ new Error("Drive could not read the PDF"), { status: response.status });
		if (!reader) throw new Error("The browser did not receive the file.");
		const exceedsLimit = () => Object.assign(/* @__PURE__ */ new Error("The PDF exceeds the preview limit"), { status: 413 });
		if (Number(response.headers.get("Content-Length")) > 67108864) throw exceedsLimit();
		const chunks = [];
		let size = 0;
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			size += value.byteLength;
			if (size > 67108864) throw exceedsLimit();
			chunks.push(value);
		}
		complete = true;
		const bytes = new Uint8Array(size);
		let offset = 0;
		for (const chunk of chunks) {
			bytes.set(chunk, offset);
			offset += chunk.byteLength;
		}
		return bytes;
	} finally {
		if (!complete) await reader?.cancel().catch(() => {});
		reader?.releaseLock();
	}
}
//#endregion
//#region src/components/academy/DriveReferenceLibrary.tsx
var import_jsx_runtime = require_jsx_runtime();
var DrivePdfPreview = (0, import_react.lazy)(() => __vitePreload(() => import("./DrivePdfPreview-pRDpumYt.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59])));
var ERRORS = {
	folder: {
		ar: "أدخل رابط مجلد Google Drive أو معرّفه.",
		en: "Enter a Google Drive folder link or ID."
	},
	expired: {
		ar: "انتهت جلسة Drive. افتح المكتبة من جديد بحسابك.",
		en: "Your Drive session expired. Reconnect to open the library again."
	},
	access: {
		ar: "تعذّر فتح المجلد. تأكد من الرابط ومن صلاحية حسابك للقراءة.",
		en: "Could not open the folder. Check the link and your account’s read access."
	},
	popup: {
		ar: "المتصفح منع نافذة تسجيل الدخول. اسمح بالنوافذ المنبثقة وحاول مرة أخرى.",
		en: "The browser blocked the sign-in popup. Allow popups and try again."
	},
	domain: {
		ar: "تسجيل دخول Google غير متاح على نطاق المعاينة هذا. افتح المكتبة من نطاق الموقع المصرّح به.",
		en: "Google sign-in is not allowed on this preview domain. Open the library on an authorized site domain."
	},
	cancelled: {
		ar: "لم يكتمل تسجيل الدخول. اختر حساب Google الذي يمكنه فتح المجلد.",
		en: "Sign-in was not completed. Choose the Google account that can access the folder."
	},
	unavailable: {
		ar: "تعذّر فهرسة الكتب الآن. تأكد من الاتصال وحاول مرة أخرى.",
		en: "The folder could not be indexed. Check your connection and try again."
	}
};
var field = "min-h-11 w-full rounded-xl border border-[#394568] bg-[#091123] px-3 text-sm text-white placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-sky-300";
var secondary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#485577] bg-[#131d33] px-3 py-2 text-sm font-semibold text-slate-100 hover:border-sky-300 focus-visible:outline-2 focus-visible:outline-sky-300";
var primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-sky-300 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-sky-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 disabled:opacity-60";
function DriveReferenceLibrary({ language }) {
	const isAr = language === "ar";
	const titleId = (0, import_react.useId)();
	const [folder, setFolder] = (0, import_react.useState)(DEFAULT_INSCO_DRIVE_FOLDER_URL);
	const [catalog, setCatalog] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [connected, setConnected] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [query, setQuery] = (0, import_react.useState)("");
	const [topic, setTopic] = (0, import_react.useState)("");
	const [script, setScript] = (0, import_react.useState)("");
	const [selected, setSelected] = (0, import_react.useState)(null);
	const token = (0, import_react.useRef)(null);
	const activeScan = (0, import_react.useRef)(null);
	const previewHeading = (0, import_react.useRef)(null);
	const opener = (0, import_react.useRef)(null);
	const resetFilters = () => {
		setQuery("");
		setTopic("");
		setScript("");
	};
	const closeSession = (0, import_react.useCallback)(() => {
		activeScan.current?.abort();
		activeScan.current = null;
		token.current = null;
		opener.current = null;
		setConnected(false);
		setCatalog(null);
		setSelected(null);
		setBusy(null);
		setError(null);
		setQuery("");
		setTopic("");
		setScript("");
	}, []);
	const expireSession = (0, import_react.useCallback)(() => {
		closeSession();
		setError("expired");
	}, [closeSession]);
	(0, import_react.useEffect)(() => {
		const unsubscribe = onReferenceAccountChange(closeSession);
		return () => {
			unsubscribe();
			activeScan.current?.abort();
			activeScan.current = null;
			token.current = null;
		};
	}, [closeSession]);
	(0, import_react.useEffect)(() => {
		if (selected) previewHeading.current?.focus();
		else if (opener.current?.isConnected) {
			opener.current.focus();
			opener.current = null;
		}
	}, [selected]);
	const results = (0, import_react.useMemo)(() => filterDriveReferences(catalog?.books ?? [], query, topic, script), [
		catalog,
		query,
		topic,
		script
	]);
	const topics = (0, import_react.useMemo)(() => Object.keys(REFERENCE_TOPICS).filter((key) => catalog?.books.some((book) => book.topic === key)), [catalog]);
	const scripts = (0, import_react.useMemo)(() => Object.keys(REFERENCE_TITLE_SCRIPTS).filter((key) => catalog?.books.some((book) => book.titleScript === key)), [catalog]);
	const readPdf = (0, import_react.useCallback)((signal) => {
		if (selected && token.current) return loadDriveReferencePdf(token.current, selected, signal);
		return Promise.reject(Object.assign(/* @__PURE__ */ new Error("Drive session unavailable"), { status: 401 }));
	}, [selected]);
	async function scan(event) {
		event.preventDefault();
		if (activeScan.current) return;
		const folderId = parseDriveFolderId(folder);
		if (!folderId) {
			setError("folder");
			return;
		}
		const controller = new AbortController();
		activeScan.current = controller;
		setCatalog(null);
		setSelected(null);
		setError(null);
		try {
			if (!token.current) {
				setBusy("connecting");
				const accessToken = await connectDriveReferenceReader();
				if (controller.signal.aborted) return;
				token.current = accessToken;
				setConnected(true);
			}
			setBusy("indexing");
			const next = await loadDriveReferenceCatalog(token.current, folderId, controller.signal);
			if (controller.signal.aborted) return;
			resetFilters();
			setCatalog(next);
		} catch (failure) {
			if (controller.signal.aborted) return;
			const { code, status } = failure ?? {};
			if (status === 401) expireSession();
			else if (status === 403 || status === 404) setError("access");
			else if (code === "auth/popup-blocked") setError("popup");
			else if (code === "auth/unauthorized-domain") setError("domain");
			else if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") setError("cancelled");
			else setError("unavailable");
		} finally {
			if (activeScan.current === controller) {
				activeScan.current = null;
				setBusy(null);
			}
		}
	}
	const Back = isAr ? ArrowRight : ArrowLeft;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"aria-labelledby": titleId,
		className: "min-w-0 overflow-hidden rounded-3xl border border-[#34415f] bg-[#0b1224] text-slate-100 shadow-xl",
		dir: isAr ? "rtl" : "ltr",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex flex-wrap items-start justify-between gap-4 border-b border-[#34415f] bg-gradient-to-br from-[#1a3151] via-[#14203b] to-[#10172a] p-5 sm:p-7",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 max-w-2xl space-y-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-xs font-bold text-sky-200",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								className: "size-4",
								"aria-hidden": "true"
							}),
							" ",
							isAr ? "مكتبة إنسكو الهندسية  /  INSCO" : "INSCO ENGINEERING LIBRARY"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						id: titleId,
						className: "text-xl font-black text-white sm:text-3xl",
						children: isAr ? "مكتبة المراجع الهندسية" : "Engineering reference library"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-slate-200",
						children: isAr ? "ابحث في كتب ومعايير المجلد، واقرأ الصفحات الأصلية دون تحويلها إلى نص. تظهر المراجع فقط بعد اتصال حساب مصرح له بالقراءة." : "Find books and standards from your Drive folder and read the original pages. The shelf is visible only after connecting an account with read access."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 bg-emerald-300/10 px-3 py-1.5 text-xs font-bold text-emerald-200",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, {
						className: "size-3.5",
						"aria-hidden": "true"
					}),
					" ",
					isAr ? "وصول خاص • قراءة فقط" : "PRIVATE · READ ONLY"
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 p-4 sm:p-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				hidden: Boolean(selected),
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: scan,
						"aria-busy": busy !== null,
						className: "flex flex-wrap items-end gap-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex min-w-0 basis-full flex-col gap-1.5 text-sm font-semibold text-slate-200 sm:flex-1",
								children: [isAr ? "مجلد المصدر على Drive" : "Drive source folder", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: field,
									dir: "ltr",
									value: folder,
									disabled: Boolean(busy),
									onChange: (event) => setFolder(event.target.value),
									spellCheck: false,
									autoComplete: "off"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: primary,
								type: "submit",
								disabled: Boolean(busy),
								children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "size-4 animate-spin motion-reduce:animate-none",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
									className: "size-4",
									"aria-hidden": "true"
								}), busy === "connecting" ? isAr ? "جارٍ الاتصال…" : "Connecting…" : busy === "indexing" ? isAr ? "جارٍ الفهرسة…" : "Indexing…" : connected ? isAr ? "تحديث الفهرس" : "Refresh catalogue" : isAr ? "اتصل واعرض الكتب" : "Connect & show books"]
							}),
							connected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: secondary,
								type: "button",
								onClick: closeSession,
								children: isAr ? "إنهاء الجلسة" : "End session"
							})
						]
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-3 text-sm text-amber-100",
						children: ERRORS[error][language]
					}),
					busy && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: "text-sm text-sky-200",
						children: busy === "connecting" ? isAr ? "اختر الحساب المصرّح له في نافذة Google." : "Choose the authorized account in the Google window." : isAr ? "نقرأ بيانات ملفات PDF فقط؛ الصفحات تُحمّل عند فتحها." : "Reading PDF metadata only. Pages are loaded when opened."
					}),
					!catalog && !busy && !error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-dashed border-[#435274] bg-[#10192e] p-4 text-sm leading-relaxed text-slate-300",
						children: isAr ? "يبقى الأصل على Drive. لا تُنشر الكتب أو تُحفظ بياناتها على الموقع، ويُزال الفهرس عند إنهاء الجلسة أو مغادرة هذا التبويب." : "Originals stay in Drive. No books or book records are published or stored by the site; the shelf is cleared when you end the session or leave this tab."
					}),
					catalog && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-t border-[#34415f] pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "flex min-w-0 items-center gap-2 text-sm font-bold text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
									className: "size-4 shrink-0 text-sky-300",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
									className: "break-all",
									children: catalog.folderName
								})]
							}), catalog.duplicateCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs text-sky-100",
								children: isAr ? `النسخ المتطابقة المخفية: ${catalog.duplicateCount}` : `Identical copies hidden: ${catalog.duplicateCount}`
							})]
						}),
						catalog.truncated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "text-sm text-amber-200",
							children: isAr ? "المجلد كبير؛ تظهر نتائج جزئية. اختر مجلدًا فرعيًا لفهرسته." : "This folder is large. Results are partial; choose a subfolder to index it."
						}),
						catalog.books.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid min-w-0 gap-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0 space-y-1.5 text-sm font-semibold text-slate-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "ابحث في المراجع" : "Search references" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative block",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
												className: "pointer-events-none absolute start-3 top-3.5 size-4 text-slate-400",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: `${field} ps-9`,
												value: query,
												onChange: (event) => setQuery(event.target.value),
												placeholder: isAr ? "العنوان أو الكود أو الموضوع" : "Title, code, or subject"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0 space-y-1.5 text-sm font-semibold text-slate-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "التخصص" : "Discipline" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: field,
											value: topic,
											onChange: (event) => setTopic(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: isAr ? "كل التخصصات" : "All disciplines"
											}), topics.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: key,
												children: REFERENCE_TOPICS[key][language]
											}, key))]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0 space-y-1.5 text-sm font-semibold text-slate-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "لغة العنوان" : "Title script" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											className: field,
											value: script,
											onChange: (event) => setScript(event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: isAr ? "الكل" : "All scripts"
											}), scripts.map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: key,
												children: REFERENCE_TITLE_SCRIPTS[key][language]
											}, key))]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "status",
									className: "text-sm text-slate-300",
									children: isAr ? `المراجع: ${results.length} من ${catalog.books.length}` : `References: ${results.length} of ${catalog.books.length}`
								}), (query || topic || script) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: secondary,
									onClick: resetFilters,
									children: isAr ? "مسح التصفية" : "Clear filters"
								})]
							}),
							results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-xl border border-dashed border-[#435274] p-5 text-center text-sm text-slate-200",
								children: isAr ? "لا توجد مراجع تطابق البحث." : "No references match your filters."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid gap-4 md:grid-cols-2 xl:grid-cols-3",
								children: results.map((book) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReferenceCard, {
									book,
									language,
									open: (button) => {
										opener.current = button;
										setSelected(book);
									}
								}, book.id))
							})
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "rounded-xl border border-dashed border-[#435274] p-5 text-sm text-slate-300",
							children: isAr ? "لا توجد ملفات PDF متاحة لهذا الحساب في المجلد." : "No PDF files are available to this account in the folder."
						})
					] })
				]
			}), selected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: secondary,
							onClick: () => setSelected(null),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Back, {
								className: "size-4",
								"aria-hidden": "true"
							}), isAr ? "رجوع للفهرس" : "Back to catalogue"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: driveReferenceOriginal(selected.id),
							target: "_blank",
							rel: "noopener noreferrer",
							className: secondary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								className: "size-4",
								"aria-hidden": "true"
							}), isAr ? "فتح الأصل على Drive" : "Open original in Drive"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs font-bold text-sky-200",
								children: [REFERENCE_TOPICS[selected.topic][language], " · PDF"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								ref: previewHeading,
								tabIndex: -1,
								className: "break-words text-xl font-bold text-white",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: selected.title })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "break-all text-xs text-slate-300",
								children: [
									isAr ? "الملف الأصلي:" : "Original file:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: selected.sourceName }),
									selected.sizeBytes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: formatFileSize(selected.sizeBytes) })] }) : null
								]
							}),
							selected.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "whitespace-pre-line break-words text-sm text-slate-300",
								dir: "auto",
								children: selected.description
							})
						]
					}),
					canPreviewDriveReference(selected) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "text-sm text-slate-300",
							children: isAr ? "جارٍ تجهيز قارئ PDF…" : "Preparing the PDF reader…"
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DrivePdfPreview, {
							language,
							title: selected.title,
							loadBytes: readPdf,
							onSessionExpired: expireSession
						}, selected.id)
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-xl border border-[#435274] bg-[#10192e] p-4 text-sm leading-relaxed text-slate-200",
						children: selected.canDownload ? isAr ? "الملف أكبر من حد المعاينة داخل الموقع (64 MiB). افتح الأصل على Drive لقراءة كل الصفحات." : "The file exceeds the 64 MiB inline limit. Open the original in Drive to read all pages." : isAr ? "هذا الملف لا يسمح بجلب نسخة للمعاينة. افتح الأصل على Drive بصلاحيات حسابك." : "This file does not allow downloading a preview copy. Open it in Drive with your existing permissions."
					})
				]
			})]
		})]
	});
}
function ReferenceCard({ book, language, open }) {
	const isAr = language === "ar";
	const topic = REFERENCE_TOPICS[book.topic];
	const titleId = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"aria-labelledby": titleId,
		className: "flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#3d4969] bg-[#131d33]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"aria-hidden": "true",
			className: "relative isolate flex min-h-[9.5rem] flex-col justify-between gap-4 overflow-hidden border-b border-[#3d4969] bg-[#1b2c49] bg-[linear-gradient(120deg,transparent,rgba(0,0,0,0.35))] px-5 py-4",
			style: { color: topic.accent },
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-y-0 start-0 w-1.5 bg-current opacity-80" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -end-10 -top-16 size-44 rounded-full border border-current opacity-20" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex justify-between gap-2 font-mono text-xs font-bold tracking-widest",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [topic.code, " / PDF"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "size-4" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-8 opacity-90" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-2 text-xs font-semibold",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "فهرس إنسكو  /  مراجع" : "INSCO  /  REFERENCE SHELF" }), book.year && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: book.year })]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col gap-3 p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold",
							style: { color: topic.accent },
							children: topic[language]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							id: titleId,
							className: "break-words font-bold leading-snug text-white",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: book.title })
						}),
						book.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "auto",
							className: "line-clamp-2 break-words text-xs leading-relaxed text-slate-300",
							children: book.description
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-slate-300",
					children: [REFERENCE_TITLE_SCRIPTS[book.titleScript][language], book.sizeBytes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: formatFileSize(book.sizeBytes) })] }) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-describedby": titleId,
					onClick: (event) => open(event.currentTarget),
					className: `${secondary} mt-auto w-fit`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: "size-4 text-sky-300",
						"aria-hidden": "true"
					}), canPreviewDriveReference(book) ? isAr ? "اقرأ المرجع" : "Read reference" : isAr ? "تفاصيل المرجع" : "Reference details"]
				})
			]
		})]
	});
}
//#endregion
export { DriveReferenceLibrary as default };
