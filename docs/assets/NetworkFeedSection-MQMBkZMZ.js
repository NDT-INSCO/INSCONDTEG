const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firestoreClientService-CVM1-C-i.js","assets/rolldown-runtime-oLLnCvco.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as Bookmark } from "./bookmark-Bj6h-3rd.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { t as CircleCheck } from "./circle-check-C1rtQ7NC.js";
import { t as CircleQuestionMark } from "./circle-question-mark-Dii57cw2.js";
import { t as Flag } from "./flag-QznPmX9a.js";
import { t as Heart } from "./heart-BO7IIg0X.js";
import { t as Lightbulb } from "./lightbulb-CTcVa_Xg.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as ShieldCheck } from "./shield-check-BseoenC-.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { G as useOptionalSiteAccount, Gt as Send, Ht as Sparkles, Kt as Search, N as runCommunityAssist, Nt as UserRound, Rt as ThumbsUp, Vn as Check, Yn as Award, _ as RichMediaEmbed, g as MarkdownCanvasRenderer, jn as Copy, kn as ExternalLink, on as MessageSquare, q as useTheme, tn as PenLine, xn as GraduationCap } from "./index-CcEURx7E.js";
import { b as networkSurface, g as filterAndRankPosts, h as detectDuplicatePostRisk, i as ACADEMY_LINKABLE_COURSES, o as NDT_METHOD_TAXONOMY, t as AiGeneratedBadge } from "./NetworkPortal-Bx_8E94x.js";
//#region src/network/networkFeedForm.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** Mirrors `isValidCommunityPost` / `isValidCommunityComment` in firestore.rules. */
var NETWORK_POST_LIMITS = {
	titleMin: 3,
	titleMax: 180,
	bodyMin: 5,
	bodyMax: 3e3,
	commentMin: 1,
	commentMax: 1500,
	tagMax: 32,
	tagsMax: 6,
	authorNameMax: 120,
	authorOrgMax: 160,
	authorHeadlineMax: 160
};
/** The eight kinds a member chooses from, each mapped to a stored post type. */
var NETWORK_POST_KINDS = [
	{
		id: "technical",
		ar: "نقاش فني",
		en: "Technical discussion",
		stored: "discussion",
		accent: "text-cyan-300 border-cyan-500/40 bg-cyan-500/10"
	},
	{
		id: "knowledge",
		ar: "معرفة هندسية",
		en: "Engineering knowledge",
		stored: "technical_case",
		accent: "text-emerald-300 border-emerald-500/40 bg-emerald-500/10"
	},
	{
		id: "case_study",
		ar: "دراسة حالة",
		en: "Case study",
		stored: "technical_case",
		accent: "text-amber-300 border-amber-500/40 bg-amber-500/10"
	},
	{
		id: "news",
		ar: "أخبار القطاع",
		en: "Industry news",
		stored: "announcement",
		accent: "text-slate-300 border-slate-600 bg-slate-700/30"
	},
	{
		id: "career",
		ar: "مسيرة مهنية",
		en: "Career update",
		stored: "discussion",
		accent: "text-violet-300 border-violet-500/40 bg-violet-500/10"
	},
	{
		id: "jobs",
		ar: "وظائف وفرص",
		en: "Jobs & opportunities",
		stored: "job_tender",
		accent: "text-rose-300 border-rose-500/40 bg-rose-500/10"
	},
	{
		id: "training",
		ar: "تدريب وورش",
		en: "Training & workshops",
		stored: "announcement",
		accent: "text-sky-300 border-sky-500/40 bg-sky-500/10"
	},
	{
		id: "research",
		ar: "أبحاث ومنشورات",
		en: "Research & publications",
		stored: "technical_case",
		accent: "text-teal-300 border-teal-500/40 bg-teal-500/10"
	}
];
function postKindById(id) {
	return NETWORK_POST_KINDS.find((kind) => kind.id === id);
}
/**
* Stored type → the label a reader sees.
*
* Several network kinds collapse into one stored type, so this picks the most
* specific label that still tells the truth about what was stored.
*/
function displayKindForStored(stored) {
	return postKindById(stored === "discussion" ? "technical" : stored === "technical_case" ? "case_study" : stored === "announcement" ? "news" : stored === "job_tender" ? "jobs" : "knowledge") ?? NETWORK_POST_KINDS[0];
}
/** The nine methods the database accepts, with the labels engineers use. */
var NETWORK_METHODS = [
	{
		id: "GENERAL",
		ar: "عام",
		en: "General"
	},
	{
		id: "UT",
		ar: "موجات فوق صوتية UT",
		en: "Ultrasonic UT"
	},
	{
		id: "PAUT",
		ar: "مصفوفات PAUT",
		en: "Phased array PAUT"
	},
	{
		id: "TOFD",
		ar: "حيود الطيران TOFD",
		en: "Time-of-Flight TOFD"
	},
	{
		id: "RT",
		ar: "تصوير إشعاعي RT",
		en: "Radiography RT"
	},
	{
		id: "MT",
		ar: "جسيمات مغناطيسية MT",
		en: "Magnetic particle MT"
	},
	{
		id: "PT",
		ar: "سوائل نافذة PT",
		en: "Penetrant PT"
	},
	{
		id: "VT",
		ar: "فحص بصري VT",
		en: "Visual VT"
	},
	{
		id: "ET",
		ar: "تيارات دوامية ET",
		en: "Eddy current ET"
	},
	{
		id: "PWHT",
		ar: "معالجة حرارية PWHT",
		en: "Heat treatment PWHT"
	},
	{
		id: "AR",
		ar: "مركبات وأتمتة AR",
		en: "AR & automation"
	}
];
var EMPTY_POST_DRAFT = {
	kind: "technical",
	method: "GENERAL",
	title: "",
	body: "",
	tags: "",
	visibility: "public",
	postFormat: "standard",
	pollOptionsText: "",
	externalLink: "",
	mediaUrl: "",
	academyCourseId: "",
	academyLessonTitle: "",
	aiGenerated: false
};
var trimmed = (value) => value.trim();
/**
* Split whatever the member typed into the tag list the rules accept.
*
* The rules only bound the first tag's length, so this bounds all of them; a
* long tag is dropped rather than silently truncated, because a truncated word
* is worse than a missing one.
*/
function normaliseTags(raw) {
	const seen = /* @__PURE__ */ new Set();
	const tags = [];
	for (const part of raw.split(/[,،#\n]+/)) {
		const tag = part.trim().replace(/\s+/g, " ");
		if (!tag) continue;
		if (tag.length > NETWORK_POST_LIMITS.tagMax) continue;
		const key = tag.toLowerCase();
		if (seen.has(key)) continue;
		seen.add(key);
		tags.push(tag);
		if (tags.length === NETWORK_POST_LIMITS.tagsMax) break;
	}
	return tags;
}
function validatePostDraft(draft) {
	const errors = [];
	const push = (field, ar, en) => errors.push({
		field,
		ar,
		en
	});
	if (!postKindById(draft.kind)) push("kind", "اختر نوع المنشور.", "Choose a post type.");
	if (!NETWORK_METHODS.some((method) => method.id === draft.method)) push("method", "اختر طريقة فحص صحيحة.", "Choose a valid NDT method.");
	const title = trimmed(draft.title);
	if (title.length < NETWORK_POST_LIMITS.titleMin) push("title", "العنوان قصير جداً (3 أحرف على الأقل).", "The title is too short (at least three characters).");
	else if (title.length > NETWORK_POST_LIMITS.titleMax) push("title", `العنوان أطول من ${NETWORK_POST_LIMITS.titleMax} حرفاً.`, `The title is longer than ${NETWORK_POST_LIMITS.titleMax} characters.`);
	const body = trimmed(draft.body);
	if (body.length < NETWORK_POST_LIMITS.bodyMin) push("body", "النص قصير جداً (5 أحرف على الأقل).", "The body is too short (at least five characters).");
	else if (body.length > NETWORK_POST_LIMITS.bodyMax) push("body", `النص أطول من ${NETWORK_POST_LIMITS.bodyMax} حرفاً.`, `The body is longer than ${NETWORK_POST_LIMITS.bodyMax} characters.`);
	if (draft.visibility !== "public" && draft.visibility !== "members_only") push("visibility", "اختر نطاق الظهور.", "Choose who can see this.");
	return errors;
}
function validateCommentDraft(body) {
	const value = trimmed(body);
	if (value.length < NETWORK_POST_LIMITS.commentMin) return [{
		field: "body",
		ar: "اكتب تعليقاً أولاً.",
		en: "Write a comment first."
	}];
	if (value.length > NETWORK_POST_LIMITS.commentMax) return [{
		field: "body",
		ar: `التعليق أطول من ${NETWORK_POST_LIMITS.commentMax} حرفاً.`,
		en: `The comment is longer than ${NETWORK_POST_LIMITS.commentMax} characters.`
	}];
	return [];
}
/**
* Draft → the exact input `createCommunityPost` accepts.
*
* `authorOrg` is required by the rules even for an independent engineer, so the
* caller must have a card; the component refuses to open the composer without
* one instead of inventing an organisation name.
*/
function toPostInput(draft, author) {
	const kind = postKindById(draft.kind);
	const tags = normaliseTags(draft.tags);
	const headline = trimmed(author.headline ?? "");
	const pollOptions = (draft.pollOptionsText ?? "").split("\n").map((line) => line.trim()).filter(Boolean).slice(0, 5);
	const extLink = trimmed(draft.externalLink ?? "");
	const mediaUrl = trimmed(draft.mediaUrl ?? "");
	const academyCourseId = trimmed(draft.academyCourseId ?? "");
	const academyLessonTitle = trimmed(draft.academyLessonTitle ?? "");
	return {
		authorName: trimmed(author.displayName),
		...headline ? { authorHeadline: headline.slice(0, NETWORK_POST_LIMITS.authorHeadlineMax) } : {},
		authorOrg: trimmed(author.organizationName),
		...author.companyCode ? { authorCompanyCode: author.companyCode } : {},
		postType: kind ? kind.stored : "discussion",
		...draft.postFormat && draft.postFormat !== "standard" ? { postFormat: draft.postFormat } : {},
		...pollOptions.length >= 2 && draft.postFormat === "poll" ? { pollOptions } : {},
		...extLink && /^https:\/\//i.test(extLink) ? { externalLink: extLink.slice(0, 300) } : {},
		...mediaUrl && /^https:\/\//i.test(mediaUrl) ? { mediaUrl: mediaUrl.slice(0, 300) } : {},
		...academyCourseId ? { academyCourseId: academyCourseId.slice(0, 80) } : {},
		...academyLessonTitle ? { academyLessonTitle: academyLessonTitle.slice(0, 140) } : {},
		...draft.aiGenerated ? { aiGenerated: true } : {},
		ndtMethod: draft.method,
		title: trimmed(draft.title),
		body: trimmed(draft.body),
		...tags.length > 0 ? { tags } : {},
		visibility: draft.visibility,
		isPinnedAnnouncement: false
	};
}
//#endregion
//#region src/components/network/NetworkFeedSection.tsx
var import_jsx_runtime = require_jsx_runtime();
var FEED_TABS = [
	{
		id: "latest",
		ar: "الأحدث",
		en: "Latest"
	},
	{
		id: "for_you",
		ar: "لك",
		en: "For You"
	},
	{
		id: "following",
		ar: "المتابَعون",
		en: "Following"
	},
	{
		id: "technical",
		ar: "نقاشات وحالات",
		en: "Technical Q&A"
	},
	{
		id: "companies",
		ar: "المؤسسات",
		en: "Companies"
	},
	{
		id: "academy",
		ar: "الأكاديمية",
		en: "Academy"
	},
	{
		id: "groups",
		ar: "المجموعات",
		en: "Groups"
	}
];
var POST_FORMATS = [
	{
		id: "standard",
		ar: "منشور قياسي",
		en: "Standard Post"
	},
	{
		id: "question",
		ar: "سؤال فني (Q&A)",
		en: "Technical Question (Q&A)"
	},
	{
		id: "case_study",
		ar: "دراسة حالة ميدانية",
		en: "Field Case Study"
	},
	{
		id: "poll",
		ar: "استطلاع رأي هندسي",
		en: "Engineering Poll"
	},
	{
		id: "article",
		ar: "مقال تقني مطوّل",
		en: "Technical Article"
	},
	{
		id: "academy_share",
		ar: "مشاركة من الأكاديمية",
		en: "Academy Share"
	}
];
function relativeTime(value, isAr) {
	const millis = value && typeof value === "object" && "toMillis" in value && typeof value.toMillis === "function" ? value.toMillis() : 0;
	if (!millis) return isAr ? "الآن" : "just now";
	const minutes = Math.floor((Date.now() - millis) / 6e4);
	if (minutes < 1) return isAr ? "الآن" : "just now";
	if (minutes < 60) return isAr ? `قبل ${minutes} دقيقة` : `${minutes} min ago`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return isAr ? `قبل ${hours} ساعة` : `${hours} h ago`;
	const days = Math.floor(hours / 24);
	if (days < 30) return isAr ? `قبل ${days} يوم` : `${days} d ago`;
	return new Date(millis).toLocaleDateString(isAr ? "ar-EG" : "en-GB");
}
/**
* `#network/feed` — multi-format live engineering feed, Q&A answers, polls, reactions, and Community AI.
*/
var NetworkFeedSection = ({ language, onOpenAccount, onOpenProfile, onOpenAcademy, onOpenMember, onOpenCompany, slowAfterMs = 8e3 }) => {
	const account = useOptionalSiteAccount();
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [card, setCard] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [slow, setSlow] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(EMPTY_POST_DRAFT);
	const [touched, setTouched] = (0, import_react.useState)(false);
	const [publishing, setPublishing] = (0, import_react.useState)(false);
	const [publishError, setPublishError] = (0, import_react.useState)(null);
	const [published, setPublished] = (0, import_react.useState)(false);
	const [openComments, setOpenComments] = (0, import_react.useState)(null);
	const [openAnswers, setOpenAnswers] = (0, import_react.useState)(null);
	const [copied, setCopied] = (0, import_react.useState)(null);
	const [myReactions, setMyReactions] = (0, import_react.useState)({});
	const [reacting, setReacting] = (0, import_react.useState)(null);
	const [reactionError, setReactionError] = (0, import_react.useState)(null);
	const [feedTab, setFeedTab] = (0, import_react.useState)("latest");
	const [searchText, setSearchText] = (0, import_react.useState)("");
	const [methodFilter, setMethodFilter] = (0, import_react.useState)("ALL");
	const [showAdvancedFields, setShowAdvancedFields] = (0, import_react.useState)(false);
	const [followedUids, setFollowedUids] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [followedCompanyIds, setFollowedCompanyIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [bookmarkedIds, setBookmarkedIds] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [aiLoading, setAiLoading] = (0, import_react.useState)(false);
	const [aiError, setAiError] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(false);
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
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
			if (api.isVerifiedAdminUser && account?.user) setIsAdmin(api.isVerifiedAdminUser(account.user));
			stop = api.subscribeCommunityPosts(false, (next) => {
				if (!active) return;
				setPosts(next);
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
	}, [
		serviceReady,
		slowAfterMs,
		account?.user
	]);
	(0, import_react.useEffect)(() => {
		setCard(null);
		if (!uid || !serviceReady) return;
		let active = true;
		let stopCard;
		let stopFollows;
		let stopBookmarks;
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stopCard = api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {});
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			if (api.subscribeMyFollows) stopFollows = api.subscribeMyFollows(uid, (rows) => {
				if (!active) return;
				setFollowedUids(new Set(rows.filter((r) => r.targetType === "member").map((r) => r.targetId)));
				setFollowedCompanyIds(new Set(rows.filter((r) => r.targetType === "company").map((r) => r.targetId)));
			});
			if (api.subscribeMyBookmarks) stopBookmarks = api.subscribeMyBookmarks(uid, (rows) => {
				if (!active) return;
				setBookmarkedIds(new Set(rows.map((r) => r.postId)));
			});
		}), __vite__mapDeps([25,22,1,23,24])).catch(() => {});
		return () => {
			active = false;
			stopCard?.();
			stopFollows?.();
			stopBookmarks?.();
		};
	}, [uid, serviceReady]);
	const errors = (0, import_react.useMemo)(() => validatePostDraft(draft), [draft]);
	const canPublish = Boolean(uid) && verified && Boolean(card);
	const ownRecentPosts = (0, import_react.useMemo)(() => uid ? posts.filter((p) => p.authorUid === uid).slice(0, 10) : [], [posts, uid]);
	const duplicateRisk = (0, import_react.useMemo)(() => detectDuplicatePostRisk(draft.title, draft.body, ownRecentPosts), [
		draft.body,
		draft.title,
		ownRecentPosts
	]);
	const visiblePosts = (0, import_react.useMemo)(() => filterAndRankPosts(posts, {
		tab: feedTab,
		followedUids,
		followedCompanyIds,
		preferredMethod: card?.specialtyTrades?.split(/[·,\s]+/)[0],
		methodFilter,
		searchText
	}), [
		posts,
		feedTab,
		followedUids,
		followedCompanyIds,
		card?.specialtyTrades,
		methodFilter,
		searchText
	]);
	const update = (0, import_react.useCallback)((key, value) => {
		setTouched(true);
		setPublished(false);
		setPublishError(null);
		setDraft((current) => ({
			...current,
			[key]: value
		}));
	}, []);
	const runAiAssist = (0, import_react.useCallback)(async (action) => {
		const seed = draft.body.trim() || draft.title.trim();
		if (seed.length < 3 || aiLoading) return;
		setAiLoading(true);
		setAiError(null);
		try {
			const res = await runCommunityAssist({
				action,
				language: isAr ? "ar" : "en",
				ndtMethod: draft.method,
				title: draft.title.trim() || void 0,
				body: seed
			});
			const generated = (res.body ?? res.reply ?? "").trim();
			setDraft((current) => ({
				...current,
				title: !current.title.trim() && res.title ? res.title.slice(0, NETWORK_POST_LIMITS.titleMax) : current.title,
				body: action === "code_check" ? `${current.body.trim()}\n\n---\n${generated}`.slice(0, NETWORK_POST_LIMITS.bodyMax) : generated.slice(0, NETWORK_POST_LIMITS.bodyMax),
				aiGenerated: true
			}));
			setTouched(true);
		} catch (err) {
			setAiError(err instanceof Error ? err.message : String(err));
		} finally {
			setAiLoading(false);
		}
	}, [
		aiLoading,
		draft.body,
		draft.method,
		draft.title,
		isAr
	]);
	const publish = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		setTouched(true);
		const user = account?.user;
		if (!user || !card || errors.length > 0) return;
		setPublishing(true);
		setPublishError(null);
		try {
			const api = await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
			const nextKind = draft.postFormat === "question" ? "technical" : draft.postFormat === "case_study" ? "case_study" : draft.kind;
			await api.createCommunityPost(user, toPostInput({
				...draft,
				kind: nextKind
			}, {
				displayName: card.displayName,
				organizationName: card.organizationName,
				headline: card.headline,
				companyCode: card.companyCode
			}));
			setDraft({
				...EMPTY_POST_DRAFT,
				method: draft.method,
				kind: draft.kind
			});
			setTouched(false);
			setShowAdvancedFields(false);
			setPublished(true);
		} catch (publishFailure) {
			setPublishError(publishFailure instanceof Error ? publishFailure.message : String(publishFailure));
		} finally {
			setPublishing(false);
		}
	}, [
		account?.user,
		card,
		draft,
		errors.length
	]);
	const toggleReaction = (0, import_react.useCallback)(async (postId, type) => {
		const user = account?.user;
		if (!user || reacting) return;
		setReacting(postId);
		setReactionError(null);
		try {
			const api = await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
			const mine = await api.getCommunityPostReaction(postId, user.uid);
			await api.setCommunityPostReaction(user, postId, type, mine);
			setMyReactions((current) => {
				const next = { ...current };
				if (mine && mine.reactionType === type) delete next[postId];
				else next[postId] = type;
				return next;
			});
		} catch (failure) {
			setReactionError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setReacting(null);
		}
	}, [account?.user, reacting]);
	const handleToggleBookmark = (0, import_react.useCallback)(async (post) => {
		const user = account?.user;
		if (!user) return;
		try {
			const added = await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).toggleBookmark(user, post.id, post.title);
			setBookmarkedIds((prev) => {
				const next = new Set(prev);
				if (added) next.add(post.id);
				else next.delete(post.id);
				return next;
			});
		} catch {}
	}, [account?.user]);
	const copyLink = (0, import_react.useCallback)(async (postId) => {
		const url = `${window.location.origin}${window.location.pathname}#network/feed/${postId}`;
		try {
			await navigator.clipboard?.writeText(url);
			setCopied(postId);
			setTimeout(() => setCopied(null), 2e3);
		} catch {
			setCopied(null);
		}
	}, []);
	if (!serviceReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-feed-unavailable",
		className: `${s.card} p-4`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0 text-violet-400",
				"aria-hidden": "true"
			}), isAr ? "المنشورات غير متاحة في هذه النسخة" : "The feed is not available in this build"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم يُهيَّأ اتصال Firebase، لذلك لا توجد منشورات حقيقية — ولن نعرض منشورات تجريبية بدلاً منها." : "Firebase is not initialised, so there are no real posts — and we will not show trial posts instead."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-feed-live",
		className: "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,240px)]",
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
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {
									className: "h-4 w-4 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.heading,
									children: isAr ? "منشور جديد" : "New post"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setShowAdvancedFields((v) => !v),
									className: `ms-2 ${s.buttonSecondary}`,
									children: showAdvancedFields ? isAr ? "إخفاء الخيارات الإضافية" : "Hide extras" : isAr ? "وسائط / أكاديمية / استطلاع" : "Media / Academy / Poll"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `ms-auto text-[10px] font-normal ${s.muted}`,
									children: isAr ? `نشر باسم ${card?.displayName}` : `Posting as ${card?.displayName}`
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 grid min-w-0 gap-2 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "نوع المنشور" : "Post type"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.kind,
										onChange: (event) => update("kind", event.target.value),
										className: s.input,
										"aria-label": isAr ? "نوع المنشور" : "Post type",
										children: NETWORK_POST_KINDS.map((kind) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: kind.id,
											children: isAr ? kind.ar : kind.en
										}, kind.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "صيغة التفاعل" : "Format"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.postFormat ?? "standard",
										onChange: (event) => {
											const fmt = event.target.value;
											update("postFormat", fmt);
											if (fmt === "poll" || fmt === "academy_share") setShowAdvancedFields(true);
										},
										className: s.input,
										"aria-label": isAr ? "صيغة المنشور" : "Post format",
										children: POST_FORMATS.map((fmt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: fmt.id,
											children: isAr ? fmt.ar : fmt.en
										}, fmt.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "طريقة الفحص" : "NDT method"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: draft.method,
										onChange: (event) => update("method", event.target.value),
										className: s.input,
										"aria-label": isAr ? "طريقة الفحص" : "NDT method",
										children: NETWORK_METHODS.map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: method.id,
											children: isAr ? method.ar : method.en
										}, method.id))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0 sm:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "العنوان" : "Title"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft.title,
										onChange: (event) => update("title", event.target.value),
										maxLength: NETWORK_POST_LIMITS.titleMax,
										className: s.input,
										"aria-label": isAr ? "عنوان المنشور" : "Post title",
										placeholder: isAr ? "مثال: قراءة إشارة على شطف 30° في P91" : "e.g. reading an indication on a 30° bevel in P91"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0 sm:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: [isAr ? "النص" : "Body", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `ms-1 font-normal ${s.muted}`,
											children: isAr ? "(القطر، السماكة، الزاوية، الكود المرجعي…)" : "(diameter, thickness, angle, reference code…)"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: draft.body,
										onChange: (event) => update("body", event.target.value),
										maxLength: NETWORK_POST_LIMITS.bodyMax,
										rows: 4,
										className: `${s.input} resize-none`,
										"aria-label": isAr ? "نص المنشور" : "Post body"
									})]
								}),
								showAdvancedFields || draft.postFormat === "poll" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
									draft.postFormat === "poll" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0 sm:col-span-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `block text-[10px] font-bold ${s.subtext}`,
											children: isAr ? "خيارات الاستطلاع (خيار في كل سطر، 2 إلى 5 خيارات)" : "Poll options (one per line, 2 to 5 options)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: draft.pollOptionsText ?? "",
											onChange: (e) => update("pollOptionsText", e.target.value),
											rows: 3,
											className: `${s.input} resize-none`,
											placeholder: isAr ? "ASME V Art. 4\nISO 17640\nAWS D1.1" : "ASME V Art. 4\nISO 17640\nAWS D1.1"
										})]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `block text-[10px] font-bold ${s.subtext}`,
											children: isAr ? "رابط مرجع / ملف (HTTPS)" : "Reference / PDF Link (HTTPS)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.externalLink ?? "",
											onChange: (e) => update("externalLink", e.target.value),
											className: s.input,
											placeholder: "https://..."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `block text-[10px] font-bold ${s.subtext}`,
											children: isAr ? "رابط صورة أو فيديو (HTTPS)" : "Image or video URL (HTTPS)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: draft.mediaUrl ?? "",
											onChange: (e) => update("mediaUrl", e.target.value),
											className: s.input,
											placeholder: "https://..."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `block text-[10px] font-bold ${s.subtext}`,
											children: isAr ? "ربط مقرر من الأكاديمية" : "Attach Academy Course"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: draft.academyCourseId ?? "",
											onChange: (e) => {
												const chosen = ACADEMY_LINKABLE_COURSES.find((c) => c.id === e.target.value);
												update("academyCourseId", e.target.value);
												update("academyLessonTitle", chosen ? isAr ? chosen.ar : chosen.en : "");
											},
											className: s.input,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: isAr ? "بدون ربط" : "None"
											}), ACADEMY_LINKABLE_COURSES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: c.id,
												children: isAr ? c.ar : c.en
											}, c.id))]
										})]
									})
								] }) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "وسوم (حتى 6)" : "Tags (up to 6)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: draft.tags,
										onChange: (event) => update("tags", event.target.value),
										className: s.input,
										"aria-label": isAr ? "وسوم المنشور" : "Post tags",
										placeholder: "ASME-V · TOFD · P91"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[10px] font-bold ${s.subtext}`,
										children: isAr ? "من يرى المنشور" : "Who can see it"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: draft.visibility,
										onChange: (event) => update("visibility", event.target.value),
										className: s.input,
										"aria-label": isAr ? "نطاق ظهور المنشور" : "Post visibility",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "public",
											children: isAr ? "عام" : "Public"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "members_only",
											children: isAr ? "الأعضاء فقط" : "Members only"
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: aiLoading || draft.body.trim().length < 3 && draft.title.trim().length < 3,
									onClick: () => void runAiAssist("draft_from_topic"),
									className: s.buttonSecondary,
									children: [aiLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-3 w-3 shrink-0 animate-spin",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										className: "h-3 w-3 shrink-0 text-fuchsia-400",
										"aria-hidden": "true"
									}), isAr ? "صياغة مسودة AI" : "AI Draft"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: aiLoading || draft.body.trim().length < 3,
									onClick: () => void runAiAssist("enhance_post"),
									className: s.buttonSecondary,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										className: "h-3 w-3 shrink-0 text-fuchsia-400",
										"aria-hidden": "true"
									}), isAr ? "تحسين الصياغة" : "AI Enhance"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: aiLoading || draft.body.trim().length < 3,
									onClick: () => void runAiAssist("code_check"),
									className: s.buttonSecondary,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										className: "h-3 w-3 shrink-0 text-fuchsia-400",
										"aria-hidden": "true"
									}), isAr ? "تدقيق الكود المعياري AI" : "AI Technical Check"]
								}),
								draft.aiGenerated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
									language,
									isLight
								}) : null
							]
						}),
						aiError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "mt-1.5 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-300",
							children: aiError
						}) : null,
						duplicateRisk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "mt-1.5 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-300",
							children: isAr ? "تنبيه مكافحة التكرار: يبدو أنك نشرت محتوى مطابقاً مؤخراً — تحقّق قبل إعادة النشر." : "Duplicate warning: you recently published nearly identical content."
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
									}), isAr ? "نشر" : "Publish"]
								}),
								touched && errors.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									role: "alert",
									className: "text-[10px] text-rose-400",
									children: isAr ? errors[0].ar : errors[0].en
								}) : null,
								published ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									role: "status",
									className: "text-[10px] font-bold text-emerald-400",
									children: isAr ? "نُشر المنشور." : "Published."
								}) : null,
								publishError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									role: "alert",
									className: "text-[10px] text-rose-400",
									children: isAr ? `لم يُنشر: ${publishError}` : `Not published: ${publishError}`
								}) : null
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ComposerGate, {
					language,
					isLight,
					signedIn: Boolean(uid),
					verified,
					hasCard: Boolean(card),
					ready: account?.ready ?? false,
					onOpenAccount,
					onOpenProfile
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${s.card} space-y-2 p-2.5`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-1",
						role: "tablist",
						children: FEED_TABS.map((tabItem) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": feedTab === tabItem.id,
							"data-testid": `network-feed-tab-${tabItem.id}`,
							onClick: () => setFeedTab(tabItem.id),
							className: `rounded-lg px-2 py-1 text-[10px] font-bold transition cursor-pointer ${feedTab === tabItem.id ? s.navActive : s.navInactive}`,
							children: isAr ? tabItem.ar : tabItem.en
						}, tabItem.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col gap-1.5 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex min-w-0 flex-1 items-center gap-1.5 ${s.subCard} px-2 py-1`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "h-3.5 w-3.5 shrink-0 text-violet-400",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: searchText,
								onChange: (e) => setSearchText(e.target.value),
								"aria-label": isAr ? "تصفية التغذية" : "Filter feed",
								placeholder: isAr ? "ابحث في المنشورات والوسوم والأكواد…" : "Filter posts, tags, codes…",
								className: `min-w-0 flex-1 bg-transparent text-[11px] focus:outline-none ${s.heading}`
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: methodFilter,
							onChange: (e) => setMethodFilter(e.target.value),
							"aria-label": isAr ? "تصفية بطريقة الفحص" : "Filter by NDT method",
							className: `${s.input} sm:w-44`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "ALL",
								children: isAr ? "كل طرق الفحص" : "All NDT methods"
							}), NDT_METHOD_TAXONOMY.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: m.id,
								children: isAr ? m.ar : m.en
							}, m.id))]
						})]
					})]
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-300",
					children: isAr ? `تعذّر تحميل المنشورات: ${error}` : `Could not load posts: ${error}`
				}) : null,
				reactionError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-300",
					children: isAr ? `تعذّر تسجيل التفاعل: ${reactionError}` : `Could not record reaction: ${reactionError}`
				}) : null,
				loading && slow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-feed-slow",
					className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs font-bold text-amber-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
							className: "h-4 w-4 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "الاتصال بالتخزين بطيء أو محجوب" : "The store is slow or blocked"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
						children: isAr ? "لم يصل أي منشور بعد — هذا ليس منشوراً محذوفاً ولا منشوراً تجريبياً، بل اتصال لم يكتمل." : "No post has arrived yet — this is neither a deleted nor a trial post, but an unfinished connection."
					})]
				}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					role: "status",
					className: `flex items-center gap-2 p-3 text-[11px] ${s.subtext}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 shrink-0 animate-spin",
						"aria-hidden": "true"
					}), isAr ? "جارٍ تحميل المنشورات…" : "Loading posts…"]
				}) : visiblePosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-feed-empty",
					className: `${s.subCard} border-dashed p-6 text-center`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
							className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-2 text-xs font-bold ${s.heading}`,
							children: posts.length === 0 ? isAr ? "لا توجد منشورات بعد" : "No posts yet" : isAr ? "لا نتائج مطابقة للتصفية" : "No matching posts for current filter"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mx-auto mt-1 max-w-md text-[10px] leading-relaxed ${s.muted}`,
							children: isAr ? "أول منشور حقيقي يظهر هنا بمجرد نشره من عضو مؤكَّد البريد. لا نملأ الفراغ بمنشورات تجريبية." : "The first real post appears here as soon as a verified member publishes it. We do not fill the gap with trial posts."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					"data-testid": "network-feed-list",
					className: "space-y-2.5",
					children: visiblePosts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, {
						language,
						isLight,
						post,
						mine: post.authorUid === uid,
						isAdmin,
						canComment: canPublish,
						commentsOpen: openComments === post.id,
						answersOpen: openAnswers === post.id,
						onToggleComments: () => setOpenComments((current) => current === post.id ? null : post.id),
						onToggleAnswers: () => setOpenAnswers((current) => current === post.id ? null : post.id),
						onCopyLink: () => void copyLink(post.id),
						copied: copied === post.id,
						canReact: Boolean(uid) && verified,
						myReaction: myReactions[post.id],
						reacting: reacting === post.id,
						onToggleReaction: (type) => void toggleReaction(post.id, type),
						bookmarked: bookmarkedIds.has(post.id),
						onToggleBookmark: () => void handleToggleBookmark(post),
						onOpenAccount,
						onOpenProfile,
						onOpenAcademy,
						onOpenMember,
						onOpenCompany,
						author: card,
						user: account?.user ?? null
					}) }, post.id))
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "min-w-0 space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-3`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}), isAr ? "قواعد النشر" : "Posting rules"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: `mt-1.5 space-y-1 text-[10px] leading-relaxed ${s.subtext}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isAr ? "· سؤال فني واضح مع الكود المرجعي." : "· A clear technical question with the reference code." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isAr ? "· لا إعلانات تجارية ولا تسعير تعاقدي." : "· No advertising and no commercial pricing." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isAr ? "· لا صور مصدر مشع ولا بيانات عملاء." : "· No radiation-source photos and no client data." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isAr ? "· الشهادات تُذكر كإقرار، لا كشارة تحقق." : "· Certificates are stated as a claim, not as a verified badge." })
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-[10px] leading-relaxed text-emerald-300",
				children: isAr ? "التفاعل يُقرأ قبل أن يُكتب: نتحقق من تفاعلك على المنشور أولاً، فلا تُحسب ضغطة مرتين ولا يبتعد العدّاد عن عدد التفاعلات الحقيقي." : "Reactions are checked before writing so a tap is never double-counted and counters always stay accurate."
			})]
		})]
	});
};
var ComposerGate = ({ language, isLight, signedIn, verified, hasCard, ready, onOpenAccount, onOpenProfile }) => {
	const isAr = language === "ar";
	const s = networkSurface(isLight);
	const message = !ready ? isAr ? "جارٍ التحقق من جلسة حسابك…" : "Checking your account session…" : !signedIn ? isAr ? "سجّل الدخول لتكتب منشوراً. القراءة متاحة للجميع." : "Sign in to write a post. Reading is open to everyone." : !verified ? isAr ? "أكّد بريدك أولاً — قواعد الحماية لا تسمح بالنشر قبله." : "Confirm your email first — the rules refuse to publish before it." : isAr ? "أنشئ بطاقتك المهنية أولاً: المنشور يُنشر باسمك وجهة عملك، ولا نختلق اسماً بدلاً." : "Create your professional card first: a post carries your name and organisation.";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-composer-gate",
		className: `${s.card} p-3`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {
					className: "h-4 w-4 shrink-0 text-violet-400",
					"aria-hidden": "true"
				}), isAr ? "منشور جديد" : "New post"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
				children: message
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 flex flex-wrap gap-2",
				children: [
					ready && !signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenAccount("signin"),
						className: s.buttonPrimary,
						children: isAr ? "تسجيل الدخول" : "Sign in"
					}) : null,
					ready && signedIn && !verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenAccount("account"),
						className: "rounded-lg border border-amber-400/50 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-300 transition cursor-pointer hover:border-amber-300",
						children: isAr ? "فتح حسابي" : "Open my account"
					}) : null,
					ready && signedIn && verified && !hasCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onOpenProfile,
						className: s.buttonPrimary,
						children: isAr ? "إنشاء البطاقة" : "Create the card"
					}) : null
				]
			})
		]
	});
};
var PostCard = ({ language, isLight, post, mine, isAdmin, canComment, commentsOpen, answersOpen, copied, canReact, myReaction, reacting, bookmarked, onToggleReaction, onToggleBookmark, author, user, onToggleComments, onToggleAnswers, onCopyLink, onOpenAccount, onOpenProfile, onOpenAcademy, onOpenMember, onOpenCompany }) => {
	const isAr = language === "ar";
	const s = networkSurface(isLight);
	const kind = displayKindForStored(post.postType);
	const method = NETWORK_METHODS.find((item) => item.id === post.ndtMethod);
	const [pollVotes, setPollVotes] = (0, import_react.useState)([]);
	const [reporting, setReporting] = (0, import_react.useState)(false);
	const [reportReason, setReportReason] = (0, import_react.useState)("");
	const [reported, setReported] = (0, import_react.useState)(false);
	const hasPoll = Array.isArray(post.pollOptions) && post.pollOptions.length >= 2;
	(0, import_react.useEffect)(() => {
		if (!hasPoll) return;
		let active = true;
		let stop;
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active || !api.subscribePollVotes) return;
			stop = api.subscribePollVotes(post.id, (rows) => {
				if (active) setPollVotes(rows);
			});
		}), __vite__mapDeps([25,22,1,23,24])).catch(() => {});
		return () => {
			active = false;
			stop?.();
		};
	}, [hasPoll, post.id]);
	const handleVote = async (idx) => {
		if (!user) return;
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).castPollVote(user, post.id, idx);
		} catch {}
	};
	const handleReport = async (e) => {
		e.preventDefault();
		if (!user || !reportReason.trim()) return;
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).submitModerationReport(user, {
				reporterName: author?.displayName || user.displayName || user.uid,
				targetType: "post",
				targetId: post.id,
				targetTitle: post.title,
				reason: reportReason.trim()
			});
			setReported(true);
			setReporting(false);
			setReportReason("");
		} catch {}
	};
	const myPollVote = user ? pollVotes.find((v) => v.uid === user.uid) : void 0;
	const totalVotes = pollVotes.length;
	const extUrl = post.externalLink || post.linkUrl;
	const courseTitle = post.academyLessonTitle || post.academyCourseTitle;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"data-testid": "network-post-card",
		className: `${s.card} min-w-0 p-3`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-start gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10 text-[11px] font-bold text-violet-400",
					children: (post.authorName ?? "?").trim().charAt(0)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-center gap-1.5",
						children: [
							onOpenMember && post.authorUid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onOpenMember(post.authorUid),
								className: `min-w-0 truncate text-xs font-bold hover:text-violet-400 hover:underline cursor-pointer ${s.heading}`,
								children: post.authorName
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `min-w-0 truncate text-xs font-bold ${s.heading}`,
								children: post.authorName
							}),
							mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 rounded border border-violet-500/40 bg-violet-500/10 px-1 text-[9px] font-bold text-violet-300",
								children: isAr ? "منشورك" : "Yours"
							}) : null,
							post.isAiAssisted || post.aiGenerated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
								language,
								isLight
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `shrink-0 text-[10px] ${s.muted}`,
								children: relativeTime(post.createdAt, isAr)
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `min-w-0 truncate text-[10px] ${s.subtext}`,
						children: [post.authorHeadline, post.authorOrg].filter(Boolean).join(" · ")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-1.5 flex flex-wrap items-center gap-1",
				children: [
					kind ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `rounded border px-1.5 py-0.5 text-[9px] font-bold ${kind.accent}`,
						children: isAr ? kind.ar : kind.en
					}) : null,
					method ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: s.chip,
						children: isAr ? method.ar : method.en
					}) : null,
					post.visibility === "members_only" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[9px] text-amber-300",
						children: isAr ? "الأعضاء فقط" : "Members only"
					}) : null,
					post.companyName ? onOpenCompany && post.companyId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenCompany(post.companyId),
						className: "rounded border border-sky-500/40 bg-sky-500/10 px-1.5 py-0.5 text-[9px] font-semibold text-sky-300 hover:border-sky-300 cursor-pointer",
						children: post.companyName
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded border border-sky-500/40 bg-sky-500/10 px-1.5 py-0.5 text-[9px] text-sky-300",
						children: post.companyName
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: `mt-1.5 text-sm font-bold leading-snug ${s.heading}`,
				children: post.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
					content: post.body,
					isAr
				})
			}),
			post.mediaUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMediaEmbed, {
				url: post.mediaUrl,
				alt: post.title,
				isAr
			}) : null,
			extUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: extUrl,
				target: "_blank",
				rel: "noopener noreferrer nofollow",
				className: `mt-2 inline-flex items-center gap-1 ${s.buttonSecondary}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
					className: "h-3 w-3 shrink-0",
					"aria-hidden": "true"
				}), isAr ? "فتح المرجع المرفق" : "Open attached reference"]
			}) : null,
			post.academyCourseId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => {
					if (onOpenAcademy) onOpenAcademy();
					else window.location.hash = "#academy/choose/courses";
				},
				className: "mt-2 ms-1 inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[10px] font-bold text-amber-400 cursor-pointer hover:border-amber-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
					className: "h-3 w-3 shrink-0",
					"aria-hidden": "true"
				}), courseTitle || (isAr ? "دورة مرتبطة في الأكاديمية" : "Linked INSCO Academy Course")]
			}) : null,
			hasPoll && post.pollOptions ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `mt-2 space-y-1.5 ${s.subCard} p-2.5`,
				"data-testid": "network-post-poll",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-[10px] font-bold ${s.heading}`,
					children: isAr ? `استطلاع (${totalVotes} صوت)` : `Poll (${totalVotes} votes)`
				}), post.pollOptions.map((opt, idx) => {
					const count = pollVotes.filter((v) => v.optionIndex === idx).length;
					const pct = totalVotes > 0 ? Math.round(count / totalVotes * 100) : 0;
					const picked = myPollVote?.optionIndex === idx;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: !canReact,
						onClick: () => void handleVote(idx),
						className: `relative w-full overflow-hidden rounded-lg border px-2.5 py-1.5 text-start text-[11px] transition cursor-pointer ${picked ? "border-violet-400 bg-violet-500/20 font-bold text-violet-200" : isLight ? "border-slate-300 bg-white text-slate-800 hover:border-violet-400" : "border-[#2a2a4d] bg-[#14142a] text-slate-200 hover:border-violet-400/50"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-[10px]",
								children: [
									pct,
									"% (",
									count,
									")"
								]
							})]
						})
					}, `${post.id}-opt-${idx}`);
				})]
			}) : null,
			post.tags && post.tags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1.5 flex flex-wrap gap-1",
				children: post.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: s.chip,
					children: ["#", tag]
				}, tag))
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `mt-2 flex flex-wrap items-center gap-1.5 border-t pt-2 ${s.divider}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onToggleReaction("like"),
						disabled: !canReact || reacting,
						"aria-pressed": myReaction === "like",
						"aria-disabled": !canReact || reacting,
						title: canReact ? isAr ? myReaction === "like" ? "إلغاء الإعجاب" : "إعجاب — يُقرأ تفاعلك أولاً فلا يُحسب مرتين" : "Like post" : isAr ? "الإعجاب يحتاج حساباً مؤكَّد البريد" : "Liking needs a confirmed account",
						"data-testid": "network-like",
						className: `inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold transition ${myReaction === "like" ? "border-violet-400/60 bg-violet-500/20 text-violet-200" : isLight ? "border-slate-300 bg-white text-slate-700" : "border-[#2a2a4d] bg-[#14142a] text-slate-300"} ${canReact && !reacting ? "cursor-pointer hover:border-violet-400" : "cursor-not-allowed opacity-60"}`,
						children: [reacting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "h-3 w-3 shrink-0 animate-spin",
							"aria-hidden": "true"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
							className: `h-3 w-3 shrink-0 ${myReaction === "like" ? "fill-current" : ""}`,
							"aria-hidden": "true"
						}), isAr ? `إعجاب ${post.likesCount}` : `Like ${post.likesCount}`]
					}),
					[
						{
							id: "insightful",
							icon: Lightbulb,
							ar: "مفيد",
							en: "Insightful"
						},
						{
							id: "verified",
							icon: CircleCheck,
							ar: "دقيق فنياً",
							en: "Verified Tech"
						},
						{
							id: "celebrate",
							icon: Award,
							ar: "إنجاز",
							en: "Celebrate"
						}
					].map((rx) => {
						const Icon = rx.icon;
						const active = myReaction === rx.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !canReact || reacting,
							onClick: () => onToggleReaction(rx.id),
							"aria-pressed": active,
							"data-testid": `network-reaction-${rx.id}`,
							className: `inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold transition ${active ? "border-amber-400 bg-amber-500/20 text-amber-300" : s.buttonSecondary}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "h-3 w-3 shrink-0",
								"aria-hidden": "true"
							}), isAr ? rx.ar : rx.en]
						}, rx.id);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onToggleAnswers,
						"aria-expanded": answersOpen,
						"data-testid": "network-answers-toggle",
						className: s.buttonSecondary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
							className: "h-3 w-3 shrink-0 text-emerald-400",
							"aria-hidden": "true"
						}), isAr ? `إجابات Q&A (${post.answersCount ?? 0})` : `Q&A Answers (${post.answersCount ?? 0})`]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onToggleComments,
						"aria-expanded": commentsOpen,
						className: s.buttonSecondary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						}), isAr ? `التعليقات ${post.commentsCount}` : `Comments ${post.commentsCount}`]
					}),
					user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onToggleBookmark,
						"aria-pressed": bookmarked,
						className: bookmarked ? s.buttonPrimary : s.buttonSecondary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {
							className: `h-3 w-3 shrink-0 ${bookmarked ? "fill-current" : ""}`,
							"aria-hidden": "true"
						}), bookmarked ? isAr ? "محفوظ" : "Saved" : isAr ? "حفظ" : "Save"]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onCopyLink,
						className: s.buttonSecondary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						}), copied ? isAr ? "نُسخ الرابط" : "Link copied" : isAr ? "رابط المنشور" : "Post link"]
					}),
					user && !mine ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setReporting((v) => !v),
						className: s.buttonSecondary,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						})
					}) : null
				]
			}),
			reported ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-[10px] text-emerald-400",
				children: isAr ? "تم إرسال البلاغ للإدارة." : "Report submitted."
			}) : null,
			reporting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleReport,
				className: `mt-2 flex flex-wrap gap-1.5 ${s.subCard} p-2`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: reportReason,
					onChange: (e) => setReportReason(e.target.value),
					placeholder: isAr ? "سبب الإبلاغ عن المنشور…" : "Reason for reporting…",
					className: `${s.input} flex-1`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: s.buttonPrimary,
					children: isAr ? "إبلاغ" : "Report"
				})]
			}) : null,
			answersOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QnAAnswersDrawer, {
				language,
				isLight,
				post,
				isAuthor: mine,
				isAdmin,
				canAnswer: canComment,
				author,
				user
			}) : null,
			commentsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comments, {
				language,
				isLight,
				postId: post.id,
				canComment,
				author,
				user,
				onOpenAccount,
				onOpenProfile
			}) : null
		]
	});
};
var QnAAnswersDrawer = ({ language, isLight, post, isAuthor, isAdmin, canAnswer, author, user }) => {
	const isAr = language === "ar";
	const s = networkSurface(isLight);
	const [answers, setAnswers] = (0, import_react.useState)([]);
	const [body, setBody] = (0, import_react.useState)("");
	const [refs, setRefs] = (0, import_react.useState)("");
	const [sending, setSending] = (0, import_react.useState)(false);
	const [aiWorking, setAiWorking] = (0, import_react.useState)(false);
	const [aiUsed, setAiUsed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		let stop;
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active || !api.subscribePostAnswers) return;
			stop = api.subscribePostAnswers(post.id, (rows) => {
				if (active) setAnswers(rows);
			});
		}), __vite__mapDeps([25,22,1,23,24])).catch(() => {});
		return () => {
			active = false;
			stop?.();
		};
	}, [post.id]);
	const submitAnswer = async (e) => {
		e.preventDefault();
		if (!user || !author || body.trim().length < 5) return;
		setSending(true);
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).addPostAnswer(user, post.id, {
				authorName: author.displayName,
				authorHeadline: author.headline,
				body: body.trim(),
				references: refs.trim() || void 0,
				isAiAssisted: aiUsed
			});
			setBody("");
			setRefs("");
			setAiUsed(false);
		} catch {} finally {
			setSending(false);
		}
	};
	const askAiAnswer = async () => {
		if (aiWorking) return;
		setAiWorking(true);
		try {
			const res = await runCommunityAssist({
				action: "suggest_reply",
				language: isAr ? "ar" : "en",
				ndtMethod: post.ndtMethod,
				title: post.title,
				body: post.body
			});
			setBody((res.body ?? res.reply ?? "").slice(0, 2800));
			setAiUsed(true);
		} catch {} finally {
			setAiWorking(false);
		}
	};
	const canExpertReview = isAdmin || Boolean(author?.credentialVerified);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-qa-answers",
		className: `mt-2 space-y-2 border-t pt-2 ${s.divider}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: `text-[11px] font-bold ${s.heading}`,
				children: isAr ? "الإجابات الهندسية المُنظّمة" : "Structured Technical Answers"
			}),
			answers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `text-[10px] ${s.muted}`,
				children: isAr ? "لا توجد إجابات بعد. كن أول من يقدّم حلاً موثقاً بالكود." : "No technical answers yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1.5",
				children: answers.map((ans) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: `rounded-lg border p-2 ${ans.isAccepted ? "border-emerald-500/50 bg-emerald-500/10" : ans.expertReviewed ? "border-amber-500/40 bg-amber-500/5" : isLight ? "border-slate-200 bg-slate-50" : "border-[#232345] bg-[#0b0b18]"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] font-bold ${s.heading}`,
									children: ans.authorName
								}),
								ans.isAccepted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-0.5 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "h-2.5 w-2.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "إجابة معتمدة" : "Accepted"]
								}) : null,
								ans.expertReviewed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded bg-amber-500/20 px-1.5 py-0.5 text-[9px] font-bold text-amber-300",
									children: isAr ? "مراجعة خبير" : "Expert Reviewed"
								}) : null,
								ans.isAiAssisted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
									language,
									isLight
								}) : null
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `mt-1 text-[11px] ${s.subtext}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
								content: ans.body,
								isAr
							})
						}),
						ans.references ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-[9px] ${s.muted}`,
							children: isAr ? `المرجع: ${ans.references}` : `Ref: ${ans.references}`
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 flex flex-wrap items-center gap-1.5",
							children: [
								user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => api.toggleAnswerUpvote(user, post.id, ans.id)), __vite__mapDeps([25,22,1,23,24]));
									},
									className: s.buttonSecondary,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, {
										className: "h-2.5 w-2.5 shrink-0",
										"aria-hidden": "true"
									}), ans.upvotesCount]
								}) : null,
								isAuthor ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => api.setAnswerAccepted(post.id, ans.id, !ans.isAccepted)), __vite__mapDeps([25,22,1,23,24]));
									},
									className: s.buttonSecondary,
									children: ans.isAccepted ? isAr ? "إلغاء الاعتماد" : "Unaccept" : isAr ? "اعتماد الإجابة" : "Accept Answer"
								}) : null,
								canExpertReview && user && author ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => api.toggleAnswerExpertReview(user, author.displayName, post.id, ans.id, !ans.expertReviewed)), __vite__mapDeps([25,22,1,23,24]));
									},
									className: s.buttonSecondary,
									children: ans.expertReviewed ? isAr ? "إزالة مراجعة الخبير" : "Remove Expert Badge" : isAr ? "وسم مراجعة خبير" : "Mark Expert Reviewed"
								}) : null
							]
						})
					]
				}, ans.id))
			}),
			canAnswer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submitAnswer,
				className: `space-y-1.5 ${s.subCard} p-2`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: body,
						onChange: (e) => setBody(e.target.value),
						rows: 2,
						placeholder: isAr ? "أضف إجابة فنية موثقة بالمعايير…" : "Write a technical answer grounded in codes…",
						className: `${s.input} resize-none`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: refs,
						onChange: (e) => setRefs(e.target.value),
						placeholder: isAr ? "المرجع (مثل: ASME V T-434)" : "Reference (e.g. ASME V T-434)",
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: sending || body.trim().length < 5,
								className: s.buttonPrimary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "إرسال الإجابة" : "Submit Answer"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: aiWorking,
								onClick: () => void askAiAnswer(),
								className: s.buttonSecondary,
								children: [aiWorking ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									className: "h-3 w-3 shrink-0 text-fuchsia-400",
									"aria-hidden": "true"
								}), isAr ? "مسودة إجابة AI" : "AI Draft Answer"]
							}),
							aiUsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
								language,
								isLight
							}) : null
						]
					})
				]
			}) : null
		]
	});
};
var Comments = ({ language, isLight, postId, canComment, author, user, onOpenAccount, onOpenProfile }) => {
	const isAr = language === "ar";
	const s = networkSurface(isLight);
	const [comments, setComments] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [body, setBody] = (0, import_react.useState)("");
	const [replyTo, setReplyTo] = (0, import_react.useState)(null);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sendError, setSendError] = (0, import_react.useState)(null);
	const errors = validateCommentDraft(body);
	(0, import_react.useEffect)(() => {
		let active = true;
		let stop;
		setLoading(true);
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stop = api.subscribePostComments(postId, (next) => {
				if (!active) return;
				setComments(next);
				setLoading(false);
			}, (nextError) => {
				if (!active) return;
				setError(nextError.message);
				setLoading(false);
			});
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		return () => {
			active = false;
			stop?.();
		};
	}, [postId]);
	const submit = async (event) => {
		event.preventDefault();
		if (!user || !author || errors.length > 0) return;
		setSending(true);
		setSendError(null);
		try {
			await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))).addCommunityPostComment(user, postId, {
				authorName: author.displayName,
				...author.headline ? { authorHeadline: author.headline } : {},
				...replyTo ? { parentCommentId: replyTo.id } : {},
				body
			});
			setBody("");
			setReplyTo(null);
		} catch (failure) {
			setSendError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setSending(false);
		}
	};
	const topLevel = comments.filter((c) => !c.parentCommentId);
	const repliesFor = (parentId) => comments.filter((c) => c.parentCommentId === parentId);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-comments",
		className: `mt-2 border-t pt-2 ${s.divider}`,
		children: [loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			role: "status",
			className: `flex items-center gap-1.5 text-[10px] ${s.muted}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "h-3 w-3 shrink-0 animate-spin",
				"aria-hidden": "true"
			}), isAr ? "جارٍ تحميل التعليقات…" : "Loading comments…"]
		}) : error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			role: "alert",
			className: "text-[10px] text-rose-400",
			children: isAr ? `تعذّر تحميل التعليقات: ${error}` : `Could not load comments: ${error}`
		}) : comments.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-[10px] ${s.muted}`,
			children: isAr ? "لا تعليقات بعد." : "No comments yet."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "space-y-1.5",
			children: topLevel.map((comment) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: `min-w-0 ${s.subCard} px-2 py-1.5`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `min-w-0 truncate text-[10px] font-bold ${s.heading}`,
								children: comment.authorName
							}),
							comment.isAiAssisted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
								language,
								isLight
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `shrink-0 text-[9px] ${s.muted}`,
								children: relativeTime(comment.createdAt, isAr)
							}),
							canComment ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setReplyTo(comment),
								className: `ms-auto text-[9px] font-bold text-violet-400 cursor-pointer hover:underline`,
								children: isAr ? "رد" : "Reply"
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `mt-0.5 text-[10px] leading-relaxed ${s.subtext}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
							content: comment.body,
							isAr
						})
					}),
					repliesFor(comment.id).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: `mt-1.5 space-y-1 border-s-2 border-violet-500/30 ps-2`,
						children: repliesFor(comment.id).map((reply) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "text-[10px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `font-bold ${s.heading}`,
								children: [reply.authorName, ": "]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `mt-0.5 ${s.subtext}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
									content: reply.body,
									isAr
								})
							})]
						}, reply.id))
					}) : null
				]
			}, comment.id))
		}), canComment ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: submit,
			className: "mt-1.5 flex min-w-0 flex-wrap items-center gap-1.5",
			children: [
				replyTo ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex w-full items-center justify-between text-[9px] text-violet-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? `رد على ${replyTo.authorName}` : `Replying to ${replyTo.authorName}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setReplyTo(null),
						className: "underline cursor-pointer",
						children: isAr ? "إلغاء" : "Cancel"
					})]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: body,
					onChange: (event) => setBody(event.target.value),
					maxLength: NETWORK_POST_LIMITS.commentMax,
					"aria-label": isAr ? "اكتب تعليقاً" : "Write a comment",
					placeholder: isAr ? "اكتب تعليقاً فنياً…" : "Write a technical comment…",
					className: `${s.input} flex-1`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: sending || errors.length > 0,
					className: s.buttonPrimary,
					children: [sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-3 w-3 shrink-0 animate-spin",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
						className: "h-3 w-3 shrink-0",
						"aria-hidden": "true"
					}), isAr ? "إرسال" : "Send"]
				}),
				sendError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					role: "alert",
					className: "w-full text-[10px] text-rose-400",
					children: isAr ? `لم يُرسل: ${sendError}` : `Not sent: ${sendError}`
				}) : null
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-1.5 flex flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `text-[10px] ${s.muted}`,
				children: isAr ? "للتعليق تحتاج بطاقة مهنية مؤكَّدة." : "Commenting needs a confirmed professional card."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => user ? onOpenProfile() : onOpenAccount("signin"),
				className: s.buttonSecondary,
				children: user ? isAr ? "بطاقتي" : "My card" : isAr ? "تسجيل الدخول" : "Sign in"
			})]
		})]
	});
};
//#endregion
export { NetworkFeedSection, NetworkFeedSection as default };
