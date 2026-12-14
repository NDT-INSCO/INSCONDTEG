const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firestoreClientService-CVM1-C-i.js","assets/rolldown-runtime-oLLnCvco.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as Bookmark } from "./bookmark-Bj6h-3rd.js";
import { t as Briefcase } from "./briefcase-Dv_sjYzX.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { En as FileCheck2, G as useOptionalSiteAccount, Gt as Send, Kt as Search, Pt as UserPlus, Vn as Check, fn as MapPin, q as useTheme } from "./index-CcEURx7E.js";
import { b as networkSurface } from "./NetworkPortal-Bx_8E94x.js";
//#region src/network/networkJobsForm.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var NETWORK_JOB_LIMITS = {
	titleMin: 3,
	titleMax: 180,
	locationMin: 2,
	locationMax: 140,
	requirementsMin: 5,
	requirementsMax: 1500,
	methodMax: 32,
	methodsMax: 8
};
var NETWORK_OPPORTUNITY_TYPES = [
	{
		id: "job",
		ar: "وظيفة",
		en: "Job",
		accent: "text-emerald-300 border-emerald-500/40 bg-emerald-500/10"
	},
	{
		id: "tender",
		ar: "مناقصة / عقد",
		en: "Tender / contract",
		accent: "text-amber-300 border-amber-500/40 bg-amber-500/10"
	},
	{
		id: "equipment",
		ar: "معدات ومهام",
		en: "Equipment & assignments",
		accent: "text-cyan-300 border-cyan-500/40 bg-cyan-500/10"
	}
];
function opportunityTypeById(id) {
	return NETWORK_OPPORTUNITY_TYPES.find((type) => type.id === id);
}
var NETWORK_EMPLOYMENT_TYPES = [
	{
		id: "full_time",
		ar: "دوام كامل",
		en: "Full-time"
	},
	{
		id: "contract",
		ar: "عقد مشروع",
		en: "Project contract"
	},
	{
		id: "shutdown",
		ar: "إيقاف تشغيل (Shutdown / TAR)",
		en: "Shutdown / Turnaround"
	},
	{
		id: "freelance",
		ar: "مهمة مستقلة / مفتش حر",
		en: "Freelance / Independent"
	},
	{
		id: "internship",
		ar: "تدريب مهني",
		en: "Internship"
	}
];
var NETWORK_EXPERIENCE_LEVELS = [
	{
		id: "junior",
		ar: "مبتدئ / Level I",
		en: "Junior / Level I"
	},
	{
		id: "mid",
		ar: "متوسط / Level II",
		en: "Mid / Level II"
	},
	{
		id: "senior",
		ar: "خبير / Senior Level II-III",
		en: "Senior / Level II–III"
	},
	{
		id: "lead",
		ar: "قيادي / Level III & مدير",
		en: "Lead / Level III & Manager"
	}
];
var EMPTY_JOB_DRAFT = {
	type: "job",
	title: "",
	location: "",
	methods: "",
	requirements: "",
	employmentType: "full_time",
	experienceLevel: "mid",
	salaryRange: ""
};
var trimmed = (value) => value.trim();
/**
* Method codes, cleaned the same way tags are: over-long codes are dropped rather
* than truncated, duplicates collapse, and the list is capped at eight.
*/
function normaliseMethods(raw) {
	const seen = /* @__PURE__ */ new Set();
	const methods = [];
	for (const part of raw.split(/[,،\n]+/)) {
		const method = part.trim().replace(/\s+/g, " ");
		if (!method) continue;
		if (method.length > NETWORK_JOB_LIMITS.methodMax) continue;
		const key = method.toUpperCase();
		if (seen.has(key)) continue;
		seen.add(key);
		methods.push(method);
		if (methods.length === NETWORK_JOB_LIMITS.methodsMax) break;
	}
	return methods;
}
function validateJobDraft(draft) {
	const errors = [];
	const push = (field, ar, en) => errors.push({
		field,
		ar,
		en
	});
	if (!opportunityTypeById(draft.type)) push("type", "اختر نوع الفرصة.", "Choose the opportunity type.");
	const title = trimmed(draft.title);
	if (title.length < NETWORK_JOB_LIMITS.titleMin) push("title", "العنوان قصير جداً (3 أحرف على الأقل).", "The title is too short (at least three characters).");
	else if (title.length > NETWORK_JOB_LIMITS.titleMax) push("title", `العنوان أطول من ${NETWORK_JOB_LIMITS.titleMax} حرفاً.`, `The title is longer than ${NETWORK_JOB_LIMITS.titleMax} characters.`);
	const location = trimmed(draft.location);
	if (location.length < NETWORK_JOB_LIMITS.locationMin) push("location", "اكتب المكان (المدينة/الموقع).", "Enter the location (city or site).");
	else if (location.length > NETWORK_JOB_LIMITS.locationMax) push("location", `المكان أطول من ${NETWORK_JOB_LIMITS.locationMax} حرفاً.`, `The location is longer than ${NETWORK_JOB_LIMITS.locationMax} characters.`);
	if (normaliseMethods(draft.methods).length === 0) push("methods", "اذكر طريقة فحص واحدة على الأقل (مثل PAUT أو RT).", "Name at least one method (e.g. PAUT or RT).");
	const requirements = trimmed(draft.requirements);
	if (requirements.length < NETWORK_JOB_LIMITS.requirementsMin) push("requirements", "اكتب المتطلبات (5 أحرف على الأقل): الشهادات والخبرة.", "Describe the requirements (at least five characters): certificates and experience.");
	else if (requirements.length > NETWORK_JOB_LIMITS.requirementsMax) push("requirements", `المتطلبات أطول من ${NETWORK_JOB_LIMITS.requirementsMax} حرفاً.`, `The requirements are longer than ${NETWORK_JOB_LIMITS.requirementsMax} characters.`);
	return errors;
}
/** Draft → the exact input `createCommunityOpportunity` accepts. */
function toOpportunityInput(draft, author) {
	const salaryRange = trimmed(draft.salaryRange ?? "");
	return {
		authorName: trimmed(author.displayName),
		authorOrg: trimmed(author.organizationName),
		...author.companyCode ? { companyCode: author.companyCode } : {},
		opportunityType: draft.type,
		...draft.employmentType ? { employmentType: draft.employmentType } : {},
		...draft.experienceLevel ? { experienceLevel: draft.experienceLevel } : {},
		...salaryRange ? { salaryRange: salaryRange.slice(0, 80) } : {},
		title: trimmed(draft.title),
		location: trimmed(draft.location),
		methods: normaliseMethods(draft.methods),
		requirements: trimmed(draft.requirements)
	};
}
function matchesJobFilter(opportunity, filter) {
	if (filter.type !== "all" && opportunity.opportunityType !== filter.type) return false;
	const method = filter.method.trim().toUpperCase();
	if (method) {
		if (!(opportunity.methods ?? []).map((entry) => entry.toUpperCase()).some((entry) => entry.includes(method))) return false;
	}
	const text = filter.text.trim().toLowerCase();
	if (!text) return true;
	return [
		opportunity.title,
		opportunity.location,
		opportunity.requirements,
		...opportunity.methods ?? []
	].join(" ").toLowerCase().includes(text);
}
//#endregion
//#region src/components/network/NetworkJobsSection.tsx
var import_jsx_runtime = require_jsx_runtime();
var relativeDate = (value, isAr) => {
	const millis = value && typeof value === "object" && "toMillis" in value && typeof value.toMillis === "function" ? value.toMillis() : 0;
	if (!millis) return isAr ? "الآن" : "now";
	return new Date(millis).toLocaleDateString(isAr ? "ar-EG" : "en-GB");
};
var appStatusLabel = (status, isAr) => {
	switch (status) {
		case "shortlisted": return isAr ? "قائمة مختصرة" : "Shortlisted";
		case "contacted": return isAr ? "تم التواصل" : "Contacted";
		case "rejected": return isAr ? "غير مناسب حالياً" : "Declined";
		default: return isAr ? "تم التقديم" : "Submitted";
	}
};
/**
* `#network/jobs` — real opportunities, formal applications, saved jobs & employer triage.
*/
var NetworkJobsSection = ({ language, onOpenAccount, onOpenProfile, slowAfterMs = 8e3 }) => {
	const account = useOptionalSiteAccount();
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [opportunities, setOpportunities] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [slow, setSlow] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [card, setCard] = (0, import_react.useState)(null);
	const [connections, setConnections] = (0, import_react.useState)([]);
	const [connecting, setConnecting] = (0, import_react.useState)(null);
	const [actionError, setActionError] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(EMPTY_JOB_DRAFT);
	const [touched, setTouched] = (0, import_react.useState)(false);
	const [publishing, setPublishing] = (0, import_react.useState)(false);
	const [published, setPublished] = (0, import_react.useState)(false);
	const [closing, setClosing] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)({
		text: "",
		type: "all",
		method: "",
		employmentType: "all",
		savedOnly: false
	});
	const [myApps, setMyApps] = (0, import_react.useState)([]);
	const [employerApps, setEmployerApps] = (0, import_react.useState)([]);
	const [bookmarkedIds, setBookmarkedIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [applyingOppId, setApplyingOppId] = (0, import_react.useState)(null);
	const [coverNote, setCoverNote] = (0, import_react.useState)("");
	const [cvSummary, setCvSummary] = (0, import_react.useState)("");
	const [submittingApp, setSubmittingApp] = (0, import_react.useState)(false);
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const canPublish = Boolean(uid) && verified && Boolean(card);
	const connectedUids = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const connection of connections) if (connection.status === "connected") set.add(connection.toUid);
		return set;
	}, [connections]);
	const myAppByOpp = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const app of myApps) map.set(app.opportunityId, app);
		return map;
	}, [myApps]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		let stop;
		setLoading(true);
		setSlow(false);
		const timer = setTimeout(() => {
			if (active) setSlow(true);
		}, slowAfterMs);
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stop = api.subscribeCommunityOpportunities((next) => {
				if (!active) return;
				setOpportunities(next);
				setLoading(false);
				setSlow(false);
			}, (nextError) => {
				if (!active) return;
				setError(nextError.message);
				setLoading(false);
				setSlow(false);
			});
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		return () => {
			active = false;
			clearTimeout(timer);
			stop?.();
		};
	}, [serviceReady, slowAfterMs]);
	(0, import_react.useEffect)(() => {
		setCard(null);
		setConnections([]);
		setMyApps([]);
		setEmployerApps([]);
		setBookmarkedIds(/* @__PURE__ */ new Set());
		if (!uid || !serviceReady) return;
		let active = true;
		const stops = [];
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stops.push(api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {}));
			stops.push(api.subscribeMyConnections(uid, (next) => {
				if (active) setConnections(next);
			}, () => {}));
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			if (api.subscribeMyJobApplications) stops.push(api.subscribeMyJobApplications(uid, (list) => {
				if (active) setMyApps(list);
			}));
			if (api.subscribeEmployerJobApplications) stops.push(api.subscribeEmployerJobApplications(uid, (list) => {
				if (active) setEmployerApps(list);
			}));
			if (api.subscribeMyBookmarks) stops.push(api.subscribeMyBookmarks(uid, (list) => {
				if (active) setBookmarkedIds(new Set(list.map((b) => b.postId)));
			}));
		}), __vite__mapDeps([25,22,1,23,24])).catch(() => {});
		return () => {
			active = false;
			stops.forEach((fn) => fn());
		};
	}, [uid, serviceReady]);
	const errors = (0, import_react.useMemo)(() => validateJobDraft(draft), [draft]);
	const previewMethods = (0, import_react.useMemo)(() => normaliseMethods(draft.methods), [draft.methods]);
	const update = (0, import_react.useCallback)((key, value) => {
		setTouched(true);
		setPublished(false);
		setActionError(null);
		setDraft((current) => ({
			...current,
			[key]: value
		}));
	}, []);
	const publish = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		setTouched(true);
		const user = account?.user;
		if (!user || !card || errors.length > 0) return;
		setPublishing(true);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))).createCommunityOpportunity(user, toOpportunityInput(draft, {
				displayName: card.displayName,
				organizationName: card.organizationName,
				companyCode: card.companyCode
			}));
			setDraft(EMPTY_JOB_DRAFT);
			setTouched(false);
			setPublished(true);
		} catch (failure) {
			setActionError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setPublishing(false);
		}
	}, [
		account?.user,
		card,
		draft,
		errors.length
	]);
	const toggleStatus = (0, import_react.useCallback)(async (opportunity) => {
		setClosing(opportunity.id);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))).updateCommunityOpportunityStatus(opportunity.id, opportunity.status === "open" ? "closed" : "open");
		} catch (failure) {
			setActionError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setClosing(null);
		}
	}, []);
	const contactPublisher = (0, import_react.useCallback)(async (opportunity) => {
		const user = account?.user;
		if (!user || !card || connecting) return;
		setConnecting(opportunity.id);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))).connectWithCommunityMember(user, card.displayName, {
				uid: opportunity.authorUid,
				displayName: opportunity.authorName
			});
		} catch (failure) {
			setActionError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setConnecting(null);
		}
	}, [
		account?.user,
		card,
		connecting
	]);
	const toggleSaveJob = (0, import_react.useCallback)(async (opportunity) => {
		const user = account?.user;
		if (!user) return;
		try {
			const next = await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).toggleBookmark(user, opportunity.id, opportunity.title);
			setBookmarkedIds((prev) => {
				const updated = new Set(prev);
				if (next) updated.add(opportunity.id);
				else updated.delete(opportunity.id);
				return updated;
			});
		} catch {}
	}, [account?.user]);
	const submitApplication = (0, import_react.useCallback)(async (e, opportunity) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !card || coverNote.trim().length < 5 || submittingApp) return;
		setSubmittingApp(true);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).submitJobApplication(user, {
				opportunityId: opportunity.id,
				opportunityTitle: opportunity.title,
				employerUid: opportunity.authorUid,
				applicantName: card.displayName,
				applicantHeadline: card.headline,
				applicantOrg: card.organizationName,
				coverNote: coverNote.trim(),
				cvSummary: cvSummary.trim() || card.experienceSummary || card.certifications || void 0
			});
			setCoverNote("");
			setCvSummary("");
			setApplyingOppId(null);
		} catch (failure) {
			setActionError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setSubmittingApp(false);
		}
	}, [
		account?.user,
		card,
		coverNote,
		cvSummary,
		submittingApp
	]);
	const updateApplicantStatus = (0, import_react.useCallback)(async (appId, status) => {
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).updateJobApplicationStatus(appId, status);
		} catch (failure) {
			setActionError(failure instanceof Error ? failure.message : String(failure));
		}
	}, []);
	const visible = (0, import_react.useMemo)(() => opportunities.filter((opportunity) => {
		if (!matchesJobFilter(opportunity, {
			text: filter.text,
			type: filter.type,
			method: filter.method
		})) return false;
		if (filter.employmentType !== "all" && opportunity.employmentType !== filter.employmentType) return false;
		if (filter.savedOnly && !bookmarkedIds.has(opportunity.id)) return false;
		return true;
	}), [
		opportunities,
		filter,
		bookmarkedIds
	]);
	if (!serviceReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-jobs-unavailable",
		className: `${s.card} p-4`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0 text-violet-400",
				"aria-hidden": "true"
			}), isAr ? "لوحة الفرص غير متاحة في هذه النسخة" : "The jobs board is not available in this build"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم يُهيَّأ اتصال Firebase، فلا توجد فرص حقيقية — ولن نعرض وظائف تجريبية بدلاً منها." : "Firebase is not initialised, so there are no real opportunities — and we will not show trial jobs instead."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-jobs-live",
		className: "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,280px)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 space-y-3",
			children: [
				canPublish ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: publish,
					className: `${s.card} min-w-0 p-3`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5 text-xs font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
									className: "h-4 w-4 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.heading,
									children: isAr ? "نشر فرصة" : "Publish an opportunity"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `ms-auto text-[10px] font-normal ${s.muted}`,
									children: isAr ? `باسم ${card?.displayName} · ${card?.organizationName}` : `as ${card?.displayName} · ${card?.organizationName}`
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid min-w-0 gap-2 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "النوع" : "Type"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.type,
										onChange: (event) => update("type", event.target.value),
										className: s.input,
										"aria-label": isAr ? "نوع الفرصة" : "Opportunity type",
										children: NETWORK_OPPORTUNITY_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: type.id,
											children: isAr ? type.ar : type.en
										}, type.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "نظام التعاقد" : "Employment type"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.employmentType ?? "full_time",
										onChange: (event) => update("employmentType", event.target.value),
										className: s.input,
										children: NETWORK_EMPLOYMENT_TYPES.map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: emp.id,
											children: isAr ? emp.ar : emp.en
										}, emp.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "المستوى المطلوب" : "Experience level"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.experienceLevel ?? "mid",
										onChange: (event) => update("experienceLevel", event.target.value),
										className: s.input,
										children: NETWORK_EXPERIENCE_LEVELS.map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: lvl.id,
											children: isAr ? lvl.ar : lvl.en
										}, lvl.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "المكان" : "Location"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft.location,
										onChange: (event) => update("location", event.target.value),
										maxLength: NETWORK_JOB_LIMITS.locationMax,
										className: s.input,
										"aria-label": isAr ? "مكان الفرصة" : "Opportunity location",
										placeholder: isAr ? "مثال: الجيزة / موقع البرلس" : "e.g. Giza / El-Burullus site"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "العنوان" : "Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft.title,
										onChange: (event) => update("title", event.target.value),
										maxLength: NETWORK_JOB_LIMITS.titleMax,
										className: s.input,
										"aria-label": isAr ? "عنوان الفرصة" : "Opportunity title",
										placeholder: isAr ? "مفتش PAUT — المستوى II" : "PAUT inspector — Level II"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "طرق الفحص (حتى 8)" : "Methods (up to 8)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft.methods,
										onChange: (event) => update("methods", event.target.value),
										className: s.input,
										"aria-label": isAr ? "طرق الفحص المطلوبة" : "Required methods",
										placeholder: "PAUT, TOFD, RT"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "نطاق التعويض / اليومية (اختياري)" : "Compensation range (optional)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft.salaryRange ?? "",
										onChange: (event) => update("salaryRange", event.target.value),
										maxLength: 80,
										className: s.input,
										placeholder: isAr ? "مثال: تنافسي + بدلات موقع" : "e.g. Competitive + site allowance"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: [isAr ? "المتطلبات" : "Requirements", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `ms-1 font-normal ${s.muted}`,
											children: isAr ? "(الشهادات · الخبرة · المدة)" : "(certificates · experience · duration)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: draft.requirements,
										onChange: (event) => update("requirements", event.target.value),
										maxLength: NETWORK_JOB_LIMITS.requirementsMax,
										rows: 3,
										className: `${s.input} resize-none`,
										"aria-label": isAr ? "متطلبات الفرصة" : "Opportunity requirements"
									})]
								})
							]
						}),
						previewMethods.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1.5 flex flex-wrap gap-1",
							children: previewMethods.map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: s.chip,
								children: method
							}, method))
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: publishing || errors.length > 0,
									className: s.buttonPrimary,
									children: [publishing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-3.5 w-3.5 shrink-0 animate-spin",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "نشر الفرصة" : "Publish"]
								}),
								touched && errors.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									role: "alert",
									className: "text-[10px] text-rose-400",
									children: isAr ? errors[0].ar : errors[0].en
								}) : null,
								published ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									role: "status",
									className: "text-[10px] font-bold text-emerald-400",
									children: isAr ? "نُشرت الفرصة." : "Published."
								}) : null
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-jobs-gate",
					className: `${s.card} p-3`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
								className: "h-4 w-4 shrink-0 text-violet-400",
								"aria-hidden": "true"
							}), isAr ? "نشر فرصة" : "Publish an opportunity"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
							children: !account?.ready ? isAr ? "جارٍ التحقق من جلسة حسابك…" : "Checking your account session…" : !uid ? isAr ? "سجّل الدخول لنشر فرصة. التصفح متاح للجميع." : "Sign in to publish. Browsing is open to everyone." : !verified ? isAr ? "أكّد بريدك أولاً — القواعد ترفض النشر قبله." : "Confirm your email first — the rules refuse to publish before it." : isAr ? "أنشئ بطاقتك المهنية أولاً: الفرصة تُنشر باسمك وجهة عملك." : "Create your card first: an opportunity carries your name and organisation."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap gap-2",
							children: [
								account?.ready && !uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenAccount("signin"),
									className: s.buttonPrimary,
									children: isAr ? "تسجيل الدخول" : "Sign in"
								}) : null,
								account?.ready && uid && !verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => onOpenAccount("account"),
									className: "rounded-lg border border-amber-400/50 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-300 transition cursor-pointer hover:border-amber-300",
									children: isAr ? "فتح حسابي" : "Open my account"
								}) : null,
								account?.ready && uid && verified && !card ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onOpenProfile,
									className: s.buttonPrimary,
									children: isAr ? "إنشاء البطاقة" : "Create the card"
								}) : null
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${s.card} min-w-0 space-y-2 p-2.5`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-1.5 sm:flex-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex min-w-0 flex-1 items-center gap-1.5 ${s.subCard} px-2 py-1.5`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									className: "h-3.5 w-3.5 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: filter.text,
									onChange: (event) => setFilter((current) => ({
										...current,
										text: event.target.value
									})),
									"aria-label": isAr ? "ابحث في الفرص" : "Search opportunities",
									placeholder: isAr ? "ابحث بالعنوان أو المكان أو المتطلبات…" : "Search title, location or requirements…",
									className: `min-w-0 flex-1 bg-transparent text-[11px] focus:outline-none ${s.heading}`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: filter.type,
								onChange: (event) => setFilter((current) => ({
									...current,
									type: event.target.value
								})),
								"aria-label": isAr ? "تصفية بالنوع" : "Filter by type",
								className: `${s.input} sm:w-36`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: isAr ? "كل الأنواع" : "All types"
								}), NETWORK_OPPORTUNITY_TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: type.id,
									children: isAr ? type.ar : type.en
								}, type.id))]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: filter.method,
								onChange: (event) => setFilter((current) => ({
									...current,
									method: event.target.value
								})),
								"aria-label": isAr ? "تصفية بطريقة الفحص" : "Filter by method",
								placeholder: isAr ? "طريقة: PAUT" : "Method: PAUT",
								className: `${s.input} sm:w-32`
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: filter.employmentType,
							onChange: (e) => setFilter((curr) => ({
								...curr,
								employmentType: e.target.value
							})),
							className: `${s.input} sm:w-44`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: isAr ? "كل أنظمة التعاقد" : "All employment types"
							}), NETWORK_EMPLOYMENT_TYPES.map((emp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: emp.id,
								children: isAr ? emp.ar : emp.en
							}, emp.id))]
						}), uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setFilter((curr) => ({
								...curr,
								savedOnly: !curr.savedOnly
							})),
							className: filter.savedOnly ? s.buttonPrimary : s.buttonSecondary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
								className: "h-3 w-3 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "الوظائف المحفوظة" : "Saved jobs"]
						}) : null]
					})]
				}),
				actionError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-300",
					children: isAr ? `تعذّر تنفيذ الإجراء: ${actionError}` : `Action failed: ${actionError}`
				}) : null,
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-300",
					children: isAr ? `تعذّر تحميل الفرص: ${error}` : `Could not load opportunities: ${error}`
				}) : null,
				loading && slow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-jobs-slow",
					className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs font-bold text-amber-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
							className: "h-4 w-4 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "الاتصال بالتخزين بطيء أو محجوب" : "The store is slow or blocked"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
						children: isAr ? "لم تصل أي فرصة بعد — هذا ليس لوحاً فارغاً، بل اتصال لم يكتمل." : "No opportunity has arrived yet — this is not an empty board, but an unfinished connection."
					})]
				}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "status",
					className: `flex items-center gap-2 p-3 text-[11px] ${s.subtext}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 shrink-0 animate-spin",
						"aria-hidden": "true"
					}), isAr ? "جارٍ تحميل الفرص…" : "Loading opportunities…"]
				}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-jobs-empty",
					className: `${s.subCard} border-dashed p-6 text-center`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
							className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-2 text-xs font-bold ${s.heading}`,
							children: opportunities.length === 0 ? isAr ? "لا توجد فرص منشورة بعد" : "No published opportunities yet" : isAr ? "لا نتائج مطابقة للفلاتر" : "No opportunities match the filters"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mx-auto mt-1 max-w-md text-[10px] leading-relaxed ${s.muted}`,
							children: opportunities.length === 0 ? isAr ? "أول فرصة حقيقية تظهر هنا بمجرد نشرها من عضو مؤكَّد البريد. لا وظائف وهمية." : "The first real opportunity appears here once a confirmed member publishes it. No invented jobs." : isAr ? "جرّب نوعاً آخر أو طريقة أخرى، أو امسح كلمة البحث." : "Try another type or method, or clear the search."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-testid": "network-jobs-list",
					className: "space-y-2.5",
					children: visible.map((opportunity) => {
						const type = opportunityTypeById(opportunity.opportunityType);
						const mine = opportunity.authorUid === uid;
						const already = connectedUids.has(opportunity.authorUid);
						const myApp = myAppByOpp.get(opportunity.id);
						const saved = bookmarkedIds.has(opportunity.id);
						const empLabel = NETWORK_EMPLOYMENT_TYPES.find((e) => e.id === opportunity.employmentType);
						const lvlLabel = NETWORK_EXPERIENCE_LEVELS.find((l) => l.id === opportunity.experienceLevel);
						const applicantsForOpp = mine ? employerApps.filter((app) => app.opportunityId === opportunity.id) : [];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							"data-testid": "network-job-card",
							className: `${s.card} min-w-0 p-3 ${opportunity.status === "closed" ? "opacity-75" : ""}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex min-w-0 flex-wrap items-start justify-between gap-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-1.5",
												children: [
													type ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded border px-1.5 py-0.5 text-[9px] font-bold ${type.accent}`,
														children: isAr ? type.ar : type.en
													}) : null,
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded px-1.5 py-0.5 text-[9px] font-bold ${opportunity.status === "open" ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border border-slate-500/40 bg-slate-500/20 text-slate-300"}`,
														children: opportunity.status === "open" ? isAr ? "مفتوحة" : "Open" : isAr ? "مغلقة" : "Closed"
													}),
													empLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: s.chip,
														children: isAr ? empLabel.ar : empLabel.en
													}) : null,
													lvlLabel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: s.chip,
														children: isAr ? lvlLabel.ar : lvlLabel.en
													}) : null,
													mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded border border-violet-500/40 bg-violet-500/10 px-1 text-[9px] font-bold text-violet-300",
														children: isAr ? "فرصتك" : "Yours"
													}) : null
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: `mt-1 text-sm font-bold leading-snug ${s.heading}`,
												children: opportunity.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: `mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] ${s.subtext}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-0.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
															className: "h-2.5 w-2.5 shrink-0",
															"aria-hidden": "true"
														}), opportunity.location]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "min-w-0 truncate",
														children: [
															opportunity.authorOrg,
															" · ",
															relativeDate(opportunity.createdAt, isAr)
														]
													}),
													opportunity.salaryRange ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-emerald-400",
														children: opportunity.salaryRange
													}) : null
												]
											})
										]
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1.5 flex flex-wrap gap-1",
									children: (opportunity.methods ?? []).map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: s.chip,
										children: method
									}, method))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-1.5 whitespace-pre-wrap text-[10px] leading-relaxed ${s.subtext}`,
									children: opportunity.requirements
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `mt-2 flex flex-wrap items-center gap-1.5 border-t pt-2 ${s.divider}`,
									children: [mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void toggleStatus(opportunity),
										disabled: closing === opportunity.id,
										className: s.buttonSecondary,
										children: [closing === opportunity.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-3 w-3 shrink-0 animate-spin",
											"aria-hidden": "true"
										}) : null, opportunity.status === "open" ? isAr ? "إغلاق الفرصة" : "Close it" : isAr ? "إعادة فتحها" : "Reopen it"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [already ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										"data-testid": "network-job-connected",
										className: "inline-flex items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "الناشر في شبكتك" : "Publisher is in your network"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void contactPublisher(opportunity),
										disabled: !uid || !verified || !card || connecting === opportunity.id,
										"aria-disabled": !uid || !verified || !card || connecting === opportunity.id,
										title: !uid ? isAr ? "سجّل الدخول للتواصل مع الناشر" : "Sign in to contact the publisher" : !verified ? isAr ? "أكّد بريدك أولاً" : "Confirm your email first" : !card ? isAr ? "أنشئ بطاقتك المهنية أولاً" : "Create your card first" : isAr ? "إضافة الناشر إلى شبكتك كي يصل لملفك" : "Add the publisher to your network",
										"data-testid": "network-job-contact",
										className: `inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold transition ${uid && verified && card ? "border-violet-400/50 bg-violet-500/10 text-violet-300 cursor-pointer hover:border-violet-300" : `${s.buttonSecondary} opacity-60 cursor-not-allowed`}`,
										children: [connecting === opportunity.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-3 w-3 shrink-0 animate-spin",
											"aria-hidden": "true"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "تواصل مع الناشر" : "Contact the publisher"]
									}), myApp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										"data-testid": "network-job-applied",
										className: "inline-flex items-center gap-1 rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 text-[10px] font-bold text-sky-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), appStatusLabel(myApp.status, isAr)]
									}) : opportunity.status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "network-job-apply",
										disabled: !uid || !verified || !card,
										onClick: () => setApplyingOppId((curr) => curr === opportunity.id ? null : opportunity.id),
										className: s.buttonPrimary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "تقديم رسمي للفرصة" : "Apply now"]
									}) : null] }), uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void toggleSaveJob(opportunity),
										"aria-pressed": saved,
										className: saved ? s.buttonPrimary : s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
											className: `h-3 w-3 shrink-0 ${saved ? "fill-current" : ""}`,
											"aria-hidden": "true"
										}), saved ? isAr ? "محفوظة" : "Saved" : isAr ? "حفظ" : "Save"]
									}) : null]
								}),
								applyingOppId === opportunity.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: (e) => void submitApplication(e, opportunity),
									className: `mt-2 space-y-1.5 ${s.subCard} p-2.5`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: coverNote,
											onChange: (e) => setCoverNote(e.target.value),
											rows: 2,
											required: true,
											placeholder: isAr ? "نبذة تعريفية عن ملاءمتك لهذه الفرصة (5 أحرف على الأقل)…" : "Cover note & key qualifications (min 5 chars)…",
											className: `${s.input} resize-none`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: cvSummary,
											onChange: (e) => setCvSummary(e.target.value),
											placeholder: isAr ? "ملخص السيرة/الشهادات المرفقة (اختياري)" : "Optional CV / certifications highlight",
											className: s.input
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "submit",
												disabled: submittingApp || coverNote.trim().length < 5,
												className: s.buttonPrimary,
												children: isAr ? "إرسال الطلب" : "Submit application"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setApplyingOppId(null),
												className: s.buttonSecondary,
												children: isAr ? "إلغاء" : "Cancel"
											})]
										})
									]
								}) : null,
								mine && applicantsForOpp.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `mt-2 space-y-1.5 border-t pt-2 ${s.divider}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-[10px] font-bold ${s.heading}`,
										children: isAr ? `المتقدمون (${applicantsForOpp.length})` : `Applicants (${applicantsForOpp.length})`
									}), applicantsForOpp.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `${s.subCard} flex flex-wrap items-center justify-between gap-2 p-2 text-[10px]`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `font-bold ${s.heading}`,
												children: app.applicantName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: s.subtext,
												children: app.coverNote
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: app.status,
											onChange: (e) => void updateApplicantStatus(app.id, e.target.value),
											className: `${s.input} sm:w-36`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "submitted",
													children: isAr ? "مُرسَل" : "Submitted"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "shortlisted",
													children: isAr ? "قائمة مختصرة" : "Shortlisted"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "contacted",
													children: isAr ? "تم التواصل" : "Contacted"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "rejected",
													children: isAr ? "معتذَر" : "Declined"
												})
											]
										})]
									}, app.id))]
								}) : null
							]
						}) }, opportunity.id);
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "min-w-0 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-[10px] leading-relaxed text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mb-1 text-[11px] font-bold text-emerald-200",
						children: isAr ? "تقديم مهني وتتبع للحالة" : "Live Applications & Tracking"
					}), isAr ? "يمكنك التقديم رسمياً على الفرص المفتوحة مع إرفاق نبذة خبرتك، أو التواصل المهني المباشر مع الناشر، ومتابعة حالة طلبك لحظياً." : "Apply directly to open opportunities with your professional summary, or connect with the publisher, and track status updates live."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `${s.card} p-3 text-[10px] leading-relaxed ${s.subtext}`,
					children: isAr ? "كل الفرص المعلنة هنا عامة وشفافة لتمكين جميع المهندسين المعتمدين من التنافس المهني." : "All published career opportunities here are transparent and visible to confirmed network engineers."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `${s.card} p-3 text-[10px] leading-relaxed ${s.subtext}`,
					children: isAr ? "الاستفسارات التعاقدية التجارية والوثائق السرية للعملاء تبقى منفصلة في بوابة العملاء المخصصة لها." : "Commercial procurement workflows remain strictly separated in the dedicated Client Portal."
				})
			]
		})]
	});
};
//#endregion
export { NetworkJobsSection, NetworkJobsSection as default };
