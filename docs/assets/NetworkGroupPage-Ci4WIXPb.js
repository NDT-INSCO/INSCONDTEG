const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/communityGroupsService-DCthuGVS.js","assets/index.esm-D2Q-HN6p.js","assets/rolldown-runtime-oLLnCvco.js","assets/config-cGOJsf7_.js","assets/firestoreClientService-CVM1-C-i.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/types-BIkT06ZC.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { _ as Clock3, a as NETWORK_GROUP_POST_POLICIES, c as draftFromGroup, f as postPolicyById, g as validateGroupPostDraft, h as validateGroupDraft, i as NETWORK_GROUP_LIMITS, l as groupAccess, m as toGroupPostInput, n as EMPTY_GROUP_POST_DRAFT, o as approvedMemberCount, p as toGroupInput, r as NETWORK_GROUP_JOIN_POLICIES, s as describeGroupFailure, t as EMPTY_GROUP_DRAFT, u as joinPolicyById } from "./networkGroupsForm-ZuOQumZk.js";
import { t as FolderOpen } from "./folder-open-D1wS67ic.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as Lock } from "./lock-Bn00vS2Q.js";
import { t as Plus } from "./plus-CZjdWV3u.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { G as useOptionalSiteAccount, Gt as Send, Ht as Sparkles, Lt as Trash2, Mt as Users, N as runCommunityAssist, Ot as X, Pt as UserPlus, Qn as ArrowLeft, Vn as Check, Wt as Settings2, g as MarkdownCanvasRenderer, kn as ExternalLink, q as useTheme } from "./index-CcEURx7E.js";
import { b as networkSurface, t as AiGeneratedBadge, x as CalendarDays } from "./NetworkPortal-Bx_8E94x.js";
//#region src/components/network/NetworkGroupPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var shortDate = (value, isAr) => {
	const at = value && typeof value === "object" && "toMillis" in value ? value.toMillis?.() ?? 0 : 0;
	if (!at) return isAr ? "الآن" : "now";
	try {
		return new Date(at).toLocaleDateString(isAr ? "ar-EG" : "en-GB", {
			day: "numeric",
			month: "short"
		});
	} catch {
		return new Date(at).toISOString().slice(0, 10);
	}
};
/**
* `#network/groups/<groupId>` — one group with posts, resources/events library, and INSCO Community AI summary.
*/
var NetworkGroupPage = ({ groupId, language, onOpenAccount, onOpenProfile, onBack, slowAfterMs = 8e3 }) => {
	const account = useOptionalSiteAccount();
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [group, setGroup] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [slow, setSlow] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [card, setCard] = (0, import_react.useState)(null);
	const [members, setMembers] = (0, import_react.useState)([]);
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [postsState, setPostsState] = (0, import_react.useState)("idle");
	const [resources, setResources] = (0, import_react.useState)([]);
	const [subTab, setSubTab] = (0, import_react.useState)("posts");
	const [resKind, setResKind] = (0, import_react.useState)("document");
	const [resTitle, setResTitle] = (0, import_react.useState)("");
	const [resDesc, setResDesc] = (0, import_react.useState)("");
	const [resUrl, setResUrl] = (0, import_react.useState)("");
	const [resDate, setResDate] = (0, import_react.useState)("");
	const [savingResource, setSavingResource] = (0, import_react.useState)(false);
	const [aiSummary, setAiSummary] = (0, import_react.useState)(null);
	const [summarizing, setSummarizing] = (0, import_react.useState)(false);
	const [aiError, setAiError] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(EMPTY_GROUP_POST_DRAFT);
	const [posting, setPosting] = (0, import_react.useState)(false);
	const [actionError, setActionError] = (0, import_react.useState)(null);
	const [joining, setJoining] = (0, import_react.useState)(false);
	const [answering, setAnswering] = (0, import_react.useState)(null);
	const [settings, setSettings] = (0, import_react.useState)(EMPTY_GROUP_DRAFT);
	const [settingsOpen, setSettingsOpen] = (0, import_react.useState)(false);
	const [savingSettings, setSavingSettings] = (0, import_react.useState)(false);
	const [directory, setDirectory] = (0, import_react.useState)([]);
	const [inviting, setInviting] = (0, import_react.useState)(null);
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const membership = (0, import_react.useMemo)(() => members.find((member) => member.uid === uid) ?? null, [members, uid]);
	const access = (0, import_react.useMemo)(() => group ? groupAccess(group, uid, membership) : null, [
		group,
		uid,
		membership
	]);
	(0, import_react.useEffect)(() => {
		setGroup(null);
		setMembers([]);
		setPosts([]);
		setResources([]);
		setPostsState("idle");
		setError(null);
		setSlow(false);
		setAiSummary(null);
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		setLoading(true);
		const timer = setTimeout(() => {
			if (active) setSlow(true);
		}, slowAfterMs);
		__vitePreload(() => import("./communityGroupsService-DCthuGVS.js").then((api) => {
			if (!active) return;
			api.subscribeCommunityGroup(groupId, (next) => {
				if (!active) return;
				setGroup(next);
				setLoading(false);
				setSlow(false);
				if (next) setSettings(draftFromGroup(next));
			}, (nextError) => {
				if (!active) return;
				setError(nextError.message);
				setLoading(false);
				setSlow(false);
			});
			if (uid) {
				api.subscribeGroupMembers(groupId, (next) => {
					if (active) setMembers(next);
				}, () => {});
				__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((service) => {
					if (!active) return;
					service.subscribeMyCommunityWorkspace(uid, (next) => {
						if (active) setCard(next);
					}, () => {});
				}), __vite__mapDeps([4,2,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,1,3,25]));
			}
		}), __vite__mapDeps([0,1,2,3]));
		return () => {
			active = false;
			clearTimeout(timer);
		};
	}, [
		groupId,
		serviceReady,
		uid,
		slowAfterMs
	]);
	const canReadPosts = access?.canReadPosts ?? false;
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !canReadPosts) {
			setPosts([]);
			setResources([]);
			setPostsState(access && !canReadPosts ? "refused" : "idle");
			return;
		}
		let active = true;
		let stopPosts;
		let stopResources;
		setPostsState("loading");
		__vitePreload(() => import("./communityGroupsService-DCthuGVS.js").then((api) => {
			if (!active) return;
			stopPosts = api.subscribeGroupPosts(groupId, (next) => {
				if (!active) return;
				setPosts(next);
				setPostsState("ready");
			}, () => {
				if (active) setPostsState("refused");
			});
		}), __vite__mapDeps([0,1,2,3]));
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active || typeof api.subscribeGroupResources !== "function") return;
			stopResources = api.subscribeGroupResources(groupId, (next) => {
				if (active) setResources(next);
			}, () => {});
		}), __vite__mapDeps([26,1,2,3,25]));
		return () => {
			active = false;
			stopPosts?.();
			stopResources?.();
		};
	}, [
		groupId,
		serviceReady,
		canReadPosts,
		access
	]);
	(0, import_react.useEffect)(() => {
		if (!access?.isOwner || group?.joinPolicy !== "invite") {
			setDirectory([]);
			return;
		}
		let active = true;
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			api.subscribeCommunityWorkspaces(false, (next) => {
				if (active) setDirectory(next);
			}, () => {});
		}), __vite__mapDeps([4,2,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,1,3,25]));
		return () => {
			active = false;
		};
	}, [access?.isOwner, group?.joinPolicy]);
	const join = (0, import_react.useCallback)(async () => {
		const user = account?.user;
		if (!group || !user || !card) return;
		setJoining(true);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./communityGroupsService-DCthuGVS.js"), __vite__mapDeps([0,1,2,3]))).joinCommunityGroup(group, user, card.displayName);
		} catch (failure) {
			const message = failure instanceof Error ? failure.message : String(failure);
			setActionError(message === "invite-only" ? isAr ? "هذا الجروب بالدعوة فقط — يضيفك المالك." : "This group is invitation-only — its owner adds members." : describeGroupFailure(failure, isAr));
		} finally {
			setJoining(false);
		}
	}, [
		account?.user,
		card,
		group,
		isAr
	]);
	const post = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		const user = account?.user;
		if (!group || !user || !card) return;
		if (validateGroupPostDraft(draft).length > 0) return;
		setPosting(true);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./communityGroupsService-DCthuGVS.js"), __vite__mapDeps([0,1,2,3]))).createGroupPost(user, group.id, {
				displayName: card.displayName,
				headline: card.headline
			}, toGroupPostInput(draft));
			setDraft(EMPTY_GROUP_POST_DRAFT);
		} catch (failure) {
			setActionError(describeGroupFailure(failure, isAr));
		} finally {
			setPosting(false);
		}
	}, [
		account?.user,
		card,
		draft,
		group,
		isAr
	]);
	const createResource = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		const user = account?.user;
		if (!group || !user || !card || resTitle.trim().length < 3 || resDesc.trim().length < 5) return;
		setSavingResource(true);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([26,1,2,3,25]))).addGroupResource(user, group.id, {
				authorName: card.displayName,
				kind: resKind,
				title: resTitle.trim(),
				description: resDesc.trim(),
				url: resUrl.trim() || void 0,
				eventDateIso: resKind === "event" ? resDate.trim() || void 0 : void 0
			});
			setResTitle("");
			setResDesc("");
			setResUrl("");
			setResDate("");
		} catch (failure) {
			setActionError(describeGroupFailure(failure, isAr));
		} finally {
			setSavingResource(false);
		}
	}, [
		account?.user,
		card,
		group,
		isAr,
		resDate,
		resDesc,
		resKind,
		resTitle,
		resUrl
	]);
	const summarizeGroup = (0, import_react.useCallback)(async () => {
		if (!group || posts.length === 0) return;
		setSummarizing(true);
		setAiError(null);
		try {
			const digest = posts.slice(0, 6).map((p) => `${p.authorName}: ${p.title ? `${p.title} — ` : ""}${p.body}`).join("\n\n");
			const res = await runCommunityAssist({
				action: "summarize_post",
				language: isAr ? "ar" : "en",
				ndtMethod: "GENERAL",
				title: group.name,
				body: digest
			});
			setAiSummary((res.body ?? res.reply ?? "").trim());
		} catch (failure) {
			setAiError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setSummarizing(false);
		}
	}, [
		group,
		isAr,
		posts
	]);
	const answer = (0, import_react.useCallback)(async (target, decision) => {
		if (!group) return;
		setAnswering(target.uid);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./communityGroupsService-DCthuGVS.js"), __vite__mapDeps([0,1,2,3]))).answerGroupRequest(group.id, target.uid, decision);
		} catch (failure) {
			setActionError(describeGroupFailure(failure, isAr));
		} finally {
			setAnswering(null);
		}
	}, [group, isAr]);
	const saveSettings = (0, import_react.useCallback)(async () => {
		if (!group || validateGroupDraft(settings).length > 0) return;
		setSavingSettings(true);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./communityGroupsService-DCthuGVS.js"), __vite__mapDeps([0,1,2,3]))).updateCommunityGroupSettings(group.id, toGroupInput(settings));
			setSettingsOpen(false);
		} catch (failure) {
			setActionError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setSavingSettings(false);
		}
	}, [group, settings]);
	const invite = (0, import_react.useCallback)(async (target) => {
		if (!group) return;
		setInviting(target.uid);
		setActionError(null);
		try {
			await (await __vitePreload(() => import("./communityGroupsService-DCthuGVS.js"), __vite__mapDeps([0,1,2,3]))).inviteToCommunityGroup(group.id, {
				uid: target.uid,
				displayName: target.displayName
			});
		} catch (failure) {
			setActionError(describeGroupFailure(failure, isAr));
		} finally {
			setInviting(null);
		}
	}, [group, isAr]);
	const back = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onBack,
		className: s.buttonSecondary,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
			className: "h-3.5 w-3.5 shrink-0",
			"aria-hidden": "true"
		}), isAr ? "كل الجروبات" : "All groups"]
	});
	if (!serviceReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-group-unavailable",
		className: `${s.card} p-4`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0 text-violet-400",
				"aria-hidden": "true"
			}), isAr ? "الجروبات غير متاحة في هذه النسخة" : "Groups are not available in this build"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1.5 text-[11px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم يُهيَّأ اتصال Firebase، فلا جروب حقيقياً لقراءته." : "Firebase is not initialised, so there is no real group to read."
		})]
	});
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-testid": "network-group-loading",
		className: `${s.card} p-4`,
		children: slow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-xs font-bold text-amber-500",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0",
				"aria-hidden": "true"
			}), isAr ? "الاتصال بطيء أو محجوب" : "The connection is slow or blocked"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1 text-[10px] ${s.subtext}`,
			children: isAr ? "لم يصل الجروب بعد — ليست صفحة فارغة." : "The group has not arrived yet — this is not an empty page."
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			role: "status",
			className: `flex items-center gap-2 text-[11px] ${s.subtext}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "h-4 w-4 shrink-0 animate-spin",
				"aria-hidden": "true"
			}), isAr ? "جارٍ تحميل الجروب…" : "Loading the group…"]
		})
	});
	if (error || !group) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-group-missing",
		className: `${s.card} mx-auto max-w-xl p-5 text-center`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
				className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-2 text-sm font-bold ${s.heading}`,
				children: isAr ? "لا يوجد جروب بهذا الرابط" : "No group at this link"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mx-auto mt-1.5 max-w-md text-[11px] leading-relaxed ${s.subtext}`,
				children: error ? isAr ? `تعذّر تحميله: ${error}` : `It could not be loaded: ${error}` : isAr ? "ربما حُذف، أو أن الرابط قديم. لا نعرض جروباً بديلاً." : "It may have been deleted, or the link is old. We do not show a substitute group."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3",
				children: back
			})
		]
	});
	const joinPolicy = joinPolicyById(group.joinPolicy);
	const postPolicy = postPolicyById(group.postPolicy);
	const approved = approvedMemberCount(members);
	const pending = members.filter((member) => member.status === "pending");
	const postErrors = validateGroupPostDraft(draft);
	const settingsErrors = validateGroupDraft(settings);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-group-live",
		className: "mx-auto min-w-0 max-w-3xl space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									"data-testid": "network-group-name",
									className: `text-base font-bold leading-snug ${s.heading}`,
									children: group.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
									children: group.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-1 text-[10px] ${s.muted}`,
									children: [isAr ? `المالك: ${group.ownerName}` : `Owner: ${group.ownerName}`, access?.canReadPosts ? ` · ${isAr ? `${approved} عضو` : `${approved} members`}` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex flex-wrap gap-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: s.chip,
											children: isAr ? joinPolicy.ar : joinPolicy.en
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: s.chip,
											children: isAr ? postPolicy.ar : postPolicy.en
										}),
										access?.isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-violet-500/40 bg-violet-500/10 px-1.5 py-0.5 text-[9px] font-bold text-violet-400",
											children: isAr ? "أنت المالك" : "You own this group"
										}) : access?.state === "member" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-500",
											children: isAr ? "عضو" : "Member"
										}) : access?.state === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-bold text-amber-500",
											children: isAr ? "طلبك قيد المراجعة" : "Your request is pending"
										}) : null
									]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [access?.isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSettingsOpen((open) => !open),
								"data-testid": "network-group-settings-toggle",
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings2, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "إعدادات الجروب" : "Group settings"]
							}) : null, back]
						})]
					}),
					actionError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-2 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-400",
						children: actionError
					}) : null,
					access?.isOwner && settingsOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "network-group-settings",
						className: "mt-2 rounded-lg border border-violet-500/30 bg-violet-500/5 p-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid min-w-0 gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: settings.name,
									onChange: (event) => setSettings((current) => ({
										...current,
										name: event.target.value
									})),
									maxLength: NETWORK_GROUP_LIMITS.nameMax,
									className: s.input,
									"aria-label": isAr ? "اسم الجروب" : "Group name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: settings.description,
									onChange: (event) => setSettings((current) => ({
										...current,
										description: event.target.value
									})),
									maxLength: NETWORK_GROUP_LIMITS.descriptionMax,
									rows: 2,
									className: `${s.input} resize-none`,
									"aria-label": isAr ? "وصف الجروب" : "Group description"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid min-w-0 gap-2 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: settings.joinPolicy,
										onChange: (event) => setSettings((current) => ({
											...current,
											joinPolicy: event.target.value
										})),
										className: s.input,
										"aria-label": isAr ? "سياسة الانضمام" : "Join policy",
										children: NETWORK_GROUP_JOIN_POLICIES.map((policy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: policy.id,
											children: isAr ? policy.ar : policy.en
										}, policy.id))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: settings.postPolicy,
										onChange: (event) => setSettings((current) => ({
											...current,
											postPolicy: event.target.value
										})),
										className: s.input,
										"aria-label": isAr ? "سياسة النشر" : "Post policy",
										children: NETWORK_GROUP_POST_POLICIES.map((policy) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: policy.id,
											children: isAr ? policy.ar : policy.en
										}, policy.id))
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void saveSettings(),
								disabled: savingSettings || settingsErrors.length > 0,
								"data-testid": "network-group-settings-save",
								className: s.buttonPrimary,
								children: [savingSettings ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "حفظ السياسات" : "Save policies"]
							}), settingsErrors.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[9px] text-rose-400",
								children: isAr ? settingsErrors[0].ar : settingsErrors[0].en
							}) : null]
						})]
					}) : null
				]
			}),
			access?.isOwner && pending.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-group-requests",
				className: "rounded-xl border border-amber-500/30 bg-amber-500/5 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-[11px] font-bold text-amber-500",
					children: isAr ? `طلبات انضمام (${pending.length})` : `Join requests (${pending.length})`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-1.5 space-y-1.5",
					children: pending.map((request) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `${s.subCard} flex min-w-0 flex-wrap items-center justify-between gap-1.5 px-2 py-1`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `min-w-0 truncate text-[10px] ${s.heading}`,
							children: request.displayName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void answer(request, "approved"),
								disabled: answering === request.uid,
								"data-testid": "network-group-approve",
								className: "inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-500 transition cursor-pointer hover:border-emerald-300 disabled:opacity-50",
								children: [answering === request.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-2.5 w-2.5 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "h-2.5 w-2.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "قبول" : "Approve"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void answer(request, "rejected"),
								disabled: answering === request.uid,
								"data-testid": "network-group-reject",
								className: "inline-flex items-center gap-1 rounded border border-rose-500/40 bg-rose-500/10 px-1.5 py-0.5 text-[9px] font-bold text-rose-400 transition cursor-pointer hover:border-rose-300 disabled:opacity-50",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
									className: "h-2.5 w-2.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "رفض" : "Reject"]
							})]
						})]
					}, request.uid))
				})]
			}) : null,
			access?.isOwner && group.joinPolicy === "invite" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-group-invite",
				className: `${s.card} p-3`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}), isAr ? "أضف عضواً من دليل الأعضاء" : "Add a member from the directory"]
				}), directory.filter((member) => !members.some((row) => row.uid === member.uid)).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `mt-1 text-[10px] ${s.muted}`,
					children: isAr ? "لا أعضاء متاحين للإضافة الآن." : "No members available to add right now."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-1.5 space-y-1",
					children: directory.filter((member) => !members.some((row) => row.uid === member.uid)).slice(0, 8).map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: `${s.subCard} flex min-w-0 flex-wrap items-center justify-between gap-1.5 px-2 py-1`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `min-w-0 truncate text-[10px] ${s.heading}`,
							children: [
								member.displayName,
								" · ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.muted,
									children: member.organizationName
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => void invite(member),
							disabled: inviting === member.uid,
							className: "inline-flex items-center gap-1 rounded border border-violet-400/50 bg-violet-500/10 px-1.5 py-0.5 text-[9px] font-bold text-violet-400 transition cursor-pointer hover:border-violet-300 disabled:opacity-50",
							children: [inviting === member.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-2.5 w-2.5 shrink-0 animate-spin",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "h-2.5 w-2.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "إضافة" : "Add"]
						})]
					}, member.uid))
				})]
			}) : null,
			!access?.canReadPosts ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-group-gate",
				className: `${s.card} p-4 text-center`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
						className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 text-sm font-bold ${s.heading}`,
						children: access?.state === "pending" ? isAr ? "طلبك قيد المراجعة" : "Your request is pending" : access?.state === "rejected" ? isAr ? "رُفض طلبك" : "Your request was rejected" : isAr ? "منشورات الجروب للأعضاء" : "This feed is for members"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mx-auto mt-1.5 max-w-md text-[11px] leading-relaxed ${s.subtext}`,
						children: access?.state === "pending" ? isAr ? "المالك لم يبتّ في طلبك بعد — لا نشر ولا قراءة قبل الموافقة، وهذا ما تفرضه القواعد." : "The owner has not answered yet — no reading or posting before approval, as the rules require." : access?.state === "rejected" ? isAr ? "قرار المالك نهائي في هذه الجلسة. يمكنك مراسلته من دليل الأعضاء." : "The owner’s decision stands for now. You can reach them from the directory." : access?.joinIntent === "invite-only" ? isAr ? "هذا الجروب بالدعوة فقط — يضيفك المالك بنفسه." : "This group is invitation-only — its owner adds members." : isAr ? "تغذية الجروب لا تُقرأ قبل الموافقة، حتى لا يبدو الجروب فارغاً وهو ليس كذلك." : "A group feed is not readable before approval, so a group never looks empty when it is not."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex flex-wrap items-center justify-center gap-2",
						children: [
							access && access.state === "none" && access.joinIntent !== "invite-only" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void join(),
								disabled: !uid || !verified || !card || joining,
								title: !uid ? isAr ? "سجّل الدخول للانضمام" : "Sign in to join" : !verified ? isAr ? "أكّد بريدك أولاً" : "Confirm your email first" : !card ? isAr ? "أنشئ بطاقتك أولاً" : "Create your card first" : void 0,
								"data-testid": "network-group-join-page",
								className: `inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${uid && verified && card ? "bg-violet-600 text-white cursor-pointer hover:bg-violet-500" : "border border-slate-500/30 opacity-60 cursor-not-allowed"}`,
								children: [joining ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3.5 w-3.5 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : access.joinIntent === "request" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), access.joinIntent === "request" ? isAr ? "طلب انضمام" : "Request to join" : isAr ? "انضمام" : "Join"]
							}) : null,
							!uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onOpenAccount("signin"),
								className: s.buttonSecondary,
								children: isAr ? "تسجيل الدخول" : "Sign in"
							}) : null,
							uid && !verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => onOpenAccount("account"),
								className: "rounded-lg border border-amber-400/50 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-500 transition cursor-pointer hover:border-amber-300",
								children: isAr ? "أكّد بريدك" : "Confirm your email"
							}) : null,
							uid && verified && !card ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onOpenProfile,
								className: s.buttonPrimary,
								children: isAr ? "أنشئ بطاقتك" : "Create your card"
							}) : null
						]
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${s.card} flex flex-wrap items-center gap-2 p-2`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSubTab("posts"),
							className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${subTab === "posts" ? s.navActive : s.navInactive}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? `المناقشات (${posts.length})` : `Discussions (${posts.length})`]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSubTab("resources"),
							"data-testid": "network-group-tab-resources",
							className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${subTab === "resources" ? s.navActive : s.navInactive}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? `المكتبة والفعاليات (${resources.length})` : `Resources & Events (${resources.length})`]
						}),
						posts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "network-group-ai-summary-btn",
							onClick: () => void summarizeGroup(),
							disabled: summarizing,
							className: `${s.buttonSecondary} ms-auto border-fuchsia-500/40 text-fuchsia-400`,
							children: [summarizing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-3 w-3 shrink-0 animate-spin",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "h-3 w-3 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "ملخص المناقشات بالذكاء الاصطناعي" : "AI Thread Summary"]
						}) : null
					]
				}),
				aiError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "rounded border border-rose-500/40 bg-rose-500/10 px-2.5 py-1.5 text-[10px] text-rose-400",
					children: aiError
				}) : null,
				aiSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-group-ai-summary",
					className: `${s.card} space-y-1.5 border-fuchsia-500/30 p-3`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
							language,
							isLight
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAiSummary(null),
							className: `text-[10px] font-bold cursor-pointer ${s.muted}`,
							children: isAr ? "إغلاق" : "Dismiss"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `text-[11px] leading-relaxed ${s.subtext}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
							content: aiSummary,
							isAr
						})
					})]
				}) : null,
				subTab === "posts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [access?.canPost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: post,
					className: `${s.card} min-w-0 p-3`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
									className: "h-3.5 w-3.5 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}),
								isAr ? `انشر في ${group.name}` : `Post in ${group.name}`,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `ms-auto text-[9px] font-normal ${s.muted}`,
									children: isAr ? `باسم ${card?.displayName}` : `as ${card?.displayName}`
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft.title,
							onChange: (event) => setDraft((current) => ({
								...current,
								title: event.target.value
							})),
							maxLength: NETWORK_GROUP_LIMITS.titleMax,
							className: `${s.input} mt-2`,
							"aria-label": isAr ? "عنوان المنشور (اختياري)" : "Post title (optional)",
							placeholder: isAr ? "عنوان (اختياري)" : "Title (optional)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: draft.body,
							onChange: (event) => setDraft((current) => ({
								...current,
								body: event.target.value
							})),
							maxLength: NETWORK_GROUP_LIMITS.bodyMax,
							rows: 3,
							className: `${s.input} mt-1.5 resize-none`,
							"aria-label": isAr ? "نص المنشور" : "Post body",
							placeholder: isAr ? "شارك ما تعلمته في الموقع…" : "Share what you learned on site…"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1.5 flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: posting || postErrors.length > 0,
									"data-testid": "network-group-post-submit",
									className: s.buttonPrimary,
									children: [posting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-3.5 w-3.5 shrink-0 animate-spin",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "نشر" : "Post"]
								}),
								postErrors.length > 0 && draft.body !== "" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[9px] text-rose-400",
									children: isAr ? postErrors[0].ar : postErrors[0].en
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: `ms-auto text-[9px] ${s.muted}`,
									children: [
										draft.body.length,
										"/",
										NETWORK_GROUP_LIMITS.bodyMax
									]
								})
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					"data-testid": "network-group-post-blocked",
					className: `${s.card} p-3 text-[10px] leading-relaxed ${s.subtext}`,
					children: isAr ? access?.postBlockedAr : access?.postBlockedEn
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${s.card} p-3`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
							className: "h-3.5 w-3.5 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), isAr ? "منشورات الجروب" : "Group posts"]
					}), postsState === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "status",
						className: `mt-1.5 flex items-center gap-2 text-[10px] ${s.subtext}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "h-3.5 w-3.5 shrink-0 animate-spin",
							"aria-hidden": "true"
						}), isAr ? "جارٍ تحميل المنشورات…" : "Loading posts…"]
					}) : posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						"data-testid": "network-group-posts-empty",
						className: `mt-1.5 text-[10px] leading-relaxed ${s.muted}`,
						children: isAr ? "لا منشورات بعد. أول منشور حقيقي يظهر هنا — لا شيء يُملأ به الفراغ." : "No posts yet. The first real post appears here — nothing is used to fill the gap."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						"data-testid": "network-group-posts",
						className: "mt-1.5 space-y-2",
						children: posts.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							"data-testid": "network-group-post",
							className: `${s.subCard} min-w-0 p-2`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[10px] font-bold ${s.heading}`,
											children: entry.authorName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `text-[9px] ${s.muted}`,
											children: shortDate(entry.createdAt, isAr)
										}),
										entry.authorUid === uid || access?.isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												__vitePreload(() => import("./communityGroupsService-DCthuGVS.js").then((api) => api.deleteGroupPost(group.id, entry.id)), __vite__mapDeps([0,1,2,3]));
											},
											title: isAr ? "حذف المنشور" : "Delete the post",
											className: "ms-auto inline-flex items-center gap-0.5 rounded border border-slate-500/30 px-1 py-0.5 text-[9px] text-slate-500 transition cursor-pointer hover:border-rose-400/50 hover:text-rose-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												className: "h-2.5 w-2.5 shrink-0",
												"aria-hidden": "true"
											}), isAr ? "حذف" : "Delete"]
										}) : null
									]
								}),
								entry.title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: `mt-0.5 text-[11px] font-bold ${s.heading}`,
									children: entry.title
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `mt-0.5 text-[10px] leading-relaxed ${s.subtext}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
										content: entry.body,
										isAr
									})
								})
							]
						}, entry.id))
					})]
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-group-resources",
					className: "space-y-3",
					children: [access?.canPost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: createResource,
						className: `${s.card} space-y-2 p-3`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
									className: "h-3.5 w-3.5 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}), isAr ? "أضف مورداً أو فعالية للجروب" : "Add a group resource or event"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: resKind,
									onChange: (e) => setResKind(e.target.value),
									className: s.input,
									"aria-label": isAr ? "نوع المورد" : "Resource kind",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "document",
											children: isAr ? "مستند / إجراء تقني" : "Technical Document"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "announcement",
											children: isAr ? "إعلان داخلي" : "Announcement"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "event",
											children: isAr ? "اجتماع / ورشة للجروب" : "Group Event"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: resTitle,
									onChange: (e) => setResTitle(e.target.value),
									placeholder: isAr ? "العنوان..." : "Title...",
									className: s.input
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								value: resDesc,
								onChange: (e) => setResDesc(e.target.value),
								placeholder: isAr ? "وصف مختصر أو ملاحظات للأعضاء..." : "Short description or notes...",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: resUrl,
									onChange: (e) => setResUrl(e.target.value),
									placeholder: isAr ? "رابط مرجعي (اختياري)" : "Reference link (optional)",
									className: s.input
								}), resKind === "event" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "date",
									value: resDate,
									onChange: (e) => setResDate(e.target.value),
									className: s.input
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: savingResource || resTitle.trim().length < 3 || resDesc.trim().length < 5,
								className: s.buttonPrimary,
								children: [savingResource ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "إضافة للمكتبة" : "Add to library"]
							})
						]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.card} space-y-2 p-3`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: `text-[11px] font-bold ${s.heading}`,
							children: isAr ? "مكتبة الجروب المشتركة" : "Shared Group Library"
						}), resources.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[10px] ${s.muted}`,
							children: isAr ? "لا توجد مستندات أو فعاليات مضافة في هذا الجروب بعد." : "No shared documents or group events added yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2",
							children: resources.map((res) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: `${s.subCard} space-y-1 p-2.5`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: s.chip,
												children: res.kind === "event" ? isAr ? "فعالية" : "Event" : res.kind === "announcement" ? isAr ? "إعلان" : "Notice" : isAr ? "مستند" : "Document"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `text-xs font-bold ${s.heading}`,
												children: res.title
											}),
											res.eventDateIso ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-[10px] text-amber-500",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
													className: "h-3 w-3 shrink-0",
													"aria-hidden": "true"
												}), res.eventDateIso]
											}) : null,
											res.authorUid === uid || access?.isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => api.deleteGroupResource(group.id, res.id)), __vite__mapDeps([26,1,2,3,25]));
												},
												className: "ms-auto text-[10px] text-rose-400 cursor-pointer hover:underline",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
													className: "h-3 w-3 shrink-0",
													"aria-hidden": "true"
												})
											}) : null
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-[10px] leading-relaxed ${s.subtext}`,
										children: res.description
									}),
									res.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: res.url,
										target: "_blank",
										rel: "noreferrer",
										className: "inline-flex items-center gap-1 text-[10px] font-bold text-violet-400 hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), res.url]
									}) : null
								]
							}, res.id))
						})]
					})]
				})
			] })
		]
	});
};
//#endregion
export { NetworkGroupPage, NetworkGroupPage as default };
