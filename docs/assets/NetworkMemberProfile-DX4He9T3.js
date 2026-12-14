const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/communityReputationService-CaSZ5tRK.js","assets/index.esm-D2Q-HN6p.js","assets/rolldown-runtime-oLLnCvco.js","assets/config-cGOJsf7_.js","assets/networkProfileForm-EnZHmSkS.js","assets/networkIdentity-DUXaxgcZ.js","assets/firestoreClientService-CVM1-C-i.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/types-BIkT06ZC.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as createLucideIcon } from "./createLucideIcon-Cyy1bEkm.js";
import { t as Briefcase } from "./briefcase-Dv_sjYzX.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { t as Flag } from "./flag-QznPmX9a.js";
import { t as Linkedin } from "./linkedin-DZZtgKUO.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as Lock } from "./lock-Bn00vS2Q.js";
import { n as Pencil, t as Printer } from "./printer-DaNiHhDu.js";
import { t as Plus } from "./plus-CZjdWV3u.js";
import { t as Share2 } from "./share-2-DDkTnRtm.js";
import { t as ShieldCheck } from "./shield-check-BseoenC-.js";
import { t as UserCheck } from "./user-check-D3m-wSgB.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { An as Download, G as useOptionalSiteAccount, Gt as Send, Hn as Camera, Ht as Sparkles, Lt as Trash2, Mt as Users, N as runCommunityAssist, Nt as UserRound, Pt as UserPlus, Qn as ArrowLeft, Un as Building2, Vn as Check, _ as RichMediaEmbed, bn as Globe, fn as MapPin, g as MarkdownCanvasRenderer, kn as ExternalLink, on as MessageSquare, pn as Mail, q as useTheme, vn as Image, wn as FileText, xn as GraduationCap } from "./index-CcEURx7E.js";
import { C as skillLabel, S as skillById, T as validateRecommendation, f as NETWORK_SKILL_LIMITS, g as countEndorsements, h as canManageRecommendation, l as EMPTY_RECOMMENDATION, m as canEndorse, p as RECOMMENDATION_RELATIONS, t as NETWORK_AVAILABILITY, u as NETWORK_SKILLS, v as endorsersOf, x as relationLabel, y as parseSkills } from "./networkProfileForm-EnZHmSkS.js";
import { g as publicPageAccess, r as bannerPaletteFor, s as initialsOf, t as NETWORK_MEDIA_LIMITS, v as visibilityById } from "./networkIdentity-DUXaxgcZ.js";
import { r as readAccountAcademyProgress } from "./academyAccountProgress-mT_56yJq.js";
import { S as BadgeCheck, _ as parseCvEntries, a as CAREER_ROLES, b as networkSurface, c as PROFILE_LANGUAGES, d as buildMemberCvHtml, l as RELATED_ENGINEERING_FIELDS, m as computeVerificationTrackState, n as ReputationScorePill, p as computeMemberReputationSummary, r as VerificationTrackBadges, t as AiGeneratedBadge } from "./NetworkPortal-Bx_8E94x.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var MessageSquareQuote = createLucideIcon("message-square-quote", [
	["path", {
		d: "M14 14a2 2 0 0 0 2-2V8h-2",
		key: "1r06pg"
	}],
	["path", {
		d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
		key: "18887p"
	}],
	["path", {
		d: "M8 14a2 2 0 0 0 2-2V8H8",
		key: "1jzu5j"
	}]
]);
//#endregion
//#region src/components/network/NetworkReputation.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var smallButtonFor = (isLight) => isLight ? "inline-flex items-center gap-1 rounded-full border border-violet-300 bg-violet-50 px-1.5 py-0.5 text-[9px] font-bold text-violet-700 transition hover:border-violet-500 disabled:opacity-50" : "inline-flex items-center gap-1 rounded-full border border-violet-500/40 bg-violet-500/10 px-1.5 py-0.5 text-[9px] font-bold text-violet-200 transition hover:border-violet-400 disabled:opacity-50";
var shortDate$1 = (value, isAr) => {
	const raw = value;
	const date = raw && typeof raw === "object" && typeof raw.toDate === "function" ? raw.toDate() : typeof raw === "string" || typeof raw === "number" ? new Date(raw) : null;
	if (!date || Number.isNaN(date.getTime())) return "";
	return date.toLocaleDateString(isAr ? "ar-EG" : "en-GB", {
		year: "numeric",
		month: "short"
	});
};
/**
* Declared skills, with endorsement counts computed from documents.
*
* The heading says "تزكيات زملاء" and never "موثّق": an endorsement is a colleague's
* word, and this site grants no verification badge through it.
*/
var NetworkSkillsPanel = ({ profile, language, self = false, onOpenProfile }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const chip = `inline-flex min-w-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] ${isLight ? "border border-slate-200 bg-slate-50 text-slate-800" : "border border-[#2a2a4d] bg-[#0b0b18] text-slate-200"}`;
	const smallButton = smallButtonFor(isLight);
	const account = useOptionalSiteAccount();
	const viewerUid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const declared = (0, import_react.useMemo)(() => parseSkills(profile.skills), [profile.skills]);
	const [rows, setRows] = (0, import_react.useState)([]);
	const [mine, setMine] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [failure, setFailure] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!verified) {
			setRows([]);
			setLoading(false);
			return;
		}
		let alive = true;
		let unsubscribe;
		(async () => {
			try {
				const api = await __vitePreload(() => import("./communityReputationService-CaSZ5tRK.js"), __vite__mapDeps([0,1,2,3,4,5]));
				unsubscribe = api.subscribeEndorsements(profile.uid, (next) => {
					if (!alive) return;
					setRows(next);
					setLoading(false);
				}, (error) => {
					if (!alive) return;
					setFailure(error.message);
					setLoading(false);
				});
				if (viewerUid && viewerUid !== profile.uid) {
					const own = await api.loadMyEndorsements(viewerUid, profile.uid);
					if (alive) setMine(own);
				}
			} catch {
				if (alive) setLoading(false);
			}
		})();
		return () => {
			alive = false;
			unsubscribe?.();
		};
	}, [
		profile.uid,
		verified,
		viewerUid
	]);
	const counts = (0, import_react.useMemo)(() => countEndorsements(rows), [rows]);
	const endorse = (0, import_react.useCallback)(async (skillId) => {
		const user = account?.user;
		if (!user) return;
		setBusy(skillId);
		setFailure(null);
		try {
			const api = await __vitePreload(() => import("./communityReputationService-CaSZ5tRK.js"), __vite__mapDeps([0,1,2,3,4,5]));
			const myName = await api.loadMyDisplayName(user.uid) || user.displayName || "";
			await api.endorseSkill(user, {
				uid: profile.uid,
				skillId
			}, myName);
		} catch (error) {
			setFailure(error instanceof Error ? error.message : String(error));
		} finally {
			setBusy(null);
		}
	}, [account?.user, profile.uid]);
	if (declared.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-skills-empty",
		className: `${s.card} p-3`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `text-[10px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم يُعلن أي مهارة بعد." : "No skills declared yet."
		}), self && onOpenProfile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpenProfile,
			className: `${smallButton} mt-2`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
				className: "h-3 w-3 shrink-0",
				"aria-hidden": "true"
			}), isAr ? "أعلن مهاراتك من ملفك" : "Declare skills on your profile"]
		}) : null]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-skills-panel",
		className: `${s.card} p-3`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `text-[11px] font-bold ${s.heading}`,
						children: isAr ? "المهارات" : "Skills"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `rounded px-1 text-[8px] font-bold ${isLight ? "bg-amber-50 text-amber-800" : "bg-amber-500/10 text-amber-300"}`,
						children: isAr ? "تزكيات زملاء — ليست شهادة" : "peer endorsements — not certification"
					}),
					!verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"data-testid": "network-skills-signin",
						className: `text-[9px] ${s.muted}`,
						children: isAr ? "سجّل الدخول لرؤية التزكيات." : "Sign in to see endorsements."
					}) : null
				]
			}),
			loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				className: `mt-1.5 flex items-center gap-2 text-[10px] ${s.subtext}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "h-3.5 w-3.5 shrink-0 animate-spin",
					"aria-hidden": "true"
				}), isAr ? "جارٍ تحميل التزكيات…" : "Loading endorsements…"]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-testid": "network-skills-list",
				className: "mt-1.5 flex flex-wrap gap-1.5",
				children: declared.map((skillId) => {
					const skill = skillById(skillId);
					const label = skill ? skillLabel(skill, isAr) : skillId;
					const count = counts[skillId] ?? 0;
					const gate = canEndorse({
						viewerUid,
						viewerVerified: verified,
						toUid: profile.uid,
						skillId,
						targetSkills: declared,
						existing: rows
					});
					const already = mine[skillId] === true;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						"data-testid": "network-skill-chip",
						className: chip,
						title: label,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "max-w-[190px] truncate",
								children: label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"data-testid": "network-skill-endorsements",
								className: `rounded-full px-1 text-[9px] font-bold ${isLight ? "bg-violet-100 text-violet-800" : "bg-violet-500/15 text-violet-200"}`,
								title: count === 0 ? isAr ? "لا تزكيات بعد" : "No endorsements yet" : `${endorsersOf(rows, skillId).slice(0, 6).join(" · ")}`,
								children: count
							}),
							!self && verified ? already ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-0.5 text-[8px] font-bold ${isLight ? "text-emerald-700" : "text-emerald-300"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
									className: "h-2.5 w-2.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "زكّيتها" : "endorsed"]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "network-skill-endorse",
								disabled: !gate.allowed || busy === skillId,
								title: isAr ? gate.reasonAr ?? "زكّي هذه المهارة" : gate.reasonEn ?? "Endorse this skill",
								onClick: () => void endorse(skillId),
								className: smallButton,
								children: [busy === skillId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-2.5 w-2.5 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
									className: "h-2.5 w-2.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "زكِّ" : "Endorse"]
							}) : null
						]
					}, skillId);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1.5 text-[9px] leading-relaxed text-slate-500",
				children: isAr ? `العدد محسوب من تزكيات الأعضاء المؤكَّدين (حتى ${NETWORK_SKILL_LIMITS.maxSkills} مهارة للعضو). لا يُمنح أي شارة تحقّق من التزكية.` : `Counts are computed from confirmed members' endorsements (up to ${NETWORK_SKILL_LIMITS.maxSkills} skills each). An endorsement grants no verification badge.`
			}),
			failure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-1.5 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-200",
				children: failure
			}) : null
		]
	});
};
/**
* Written recommendations. Readable by confirmed members (the rules decide that,
* the panel only reports it), one per pair, editable by its author.
*/
var NetworkRecommendationsPanel = ({ profile, language, self = false }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const smallButton = smallButtonFor(isLight);
	const account = useOptionalSiteAccount();
	const viewerUid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const [rows, setRows] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [draft, setDraft] = (0, import_react.useState)(EMPTY_RECOMMENDATION);
	const [editing, setEditing] = (0, import_react.useState)(false);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [failure, setFailure] = (0, import_react.useState)(null);
	const [errors, setErrors] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!verified) {
			setLoading(false);
			return;
		}
		let alive = true;
		let unsubscribe;
		(async () => {
			try {
				unsubscribe = (await __vitePreload(() => import("./communityReputationService-CaSZ5tRK.js"), __vite__mapDeps([0,1,2,3,4,5]))).subscribeRecommendations(profile.uid, (next) => {
					if (!alive) return;
					setRows(next);
					setLoading(false);
				}, (error) => {
					if (!alive) return;
					setFailure(error.message);
					setLoading(false);
				});
			} catch {
				if (alive) setLoading(false);
			}
		})();
		return () => {
			alive = false;
			unsubscribe?.();
		};
	}, [profile.uid, verified]);
	const mineRow = rows.find((row) => row.fromUid === viewerUid) ?? null;
	const blocked = validateRecommendation(draft).length > 0;
	(0, import_react.useEffect)(() => {
		if (mineRow && !editing) setDraft({
			relation: mineRow.relation,
			body: mineRow.body
		});
	}, [mineRow?.id, editing]);
	const submit = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		const user = account?.user;
		if (!user) return;
		const nextErrors = validateRecommendation(draft);
		setErrors(nextErrors);
		if (nextErrors.length > 0) return;
		setSaving(true);
		setFailure(null);
		try {
			const api = await __vitePreload(() => import("./communityReputationService-CaSZ5tRK.js"), __vite__mapDeps([0,1,2,3,4,5]));
			const myName = await api.loadMyDisplayName(user.uid) || user.displayName || "";
			await api.writeRecommendation(user, {
				uid: profile.uid,
				displayName: profile.displayName
			}, myName, {
				relation: draft.relation,
				body: draft.body.trim()
			}, { exists: Boolean(mineRow) });
			setEditing(false);
		} catch (error) {
			setFailure(error instanceof Error ? error.message : String(error));
		} finally {
			setSaving(false);
		}
	}, [
		account?.user,
		draft,
		mineRow,
		profile.displayName,
		profile.uid
	]);
	const remove = (0, import_react.useCallback)(async (row) => {
		setFailure(null);
		try {
			await (await __vitePreload(() => import("./communityReputationService-CaSZ5tRK.js"), __vite__mapDeps([0,1,2,3,4,5]))).deleteRecommendation(row.id);
		} catch (error) {
			setFailure(error instanceof Error ? error.message : String(error));
		}
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-recommendations-panel",
		className: `${s.card} p-3`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-1.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareQuote, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `text-[11px] font-bold ${s.heading}`,
						children: isAr ? "توصيات مكتوبة" : "Written recommendations"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[9px] ${s.muted}`,
						children: isAr ? "من عضو إلى عضو — الكلمة لكاتبها" : "Member to member — the words belong to their author"
					})
				]
			}),
			!verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-testid": "network-recommendations-signin",
				className: `mt-1.5 text-[10px] leading-relaxed ${s.muted}`,
				children: isAr ? "التوصيات تُقرأ للأعضاء المؤكَّدين فقط — هذا قرار القواعد، لا إخفاء واجهة." : "Recommendations are readable by confirmed members only — that is the rules, not a hidden button."
			}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				className: `mt-1.5 flex items-center gap-2 text-[10px] ${s.subtext}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "h-3.5 w-3.5 shrink-0 animate-spin",
					"aria-hidden": "true"
				}), isAr ? "جارٍ تحميل التوصيات…" : "Loading recommendations…"]
			}) : rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-testid": "network-recommendations-empty",
				className: `mt-1.5 text-[10px] leading-relaxed ${s.muted}`,
				children: isAr ? "لا توصيات بعد." : "No recommendations yet."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-testid": "network-recommendations-list",
				className: "mt-1.5 space-y-2",
				children: rows.map((row) => {
					const manageable = canManageRecommendation(row, viewerUid);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						"data-testid": "network-recommendation",
						className: `min-w-0 ${s.subCard} p-2`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[10px] font-bold ${s.heading}`,
									children: row.fromName
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.chip,
									children: relationLabel(row.relation, isAr)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[9px] ${s.muted}`,
									children: shortDate$1(row.createdAt, isAr)
								}),
								manageable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "ms-auto flex items-center gap-1",
									children: [row.fromUid === viewerUid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": "network-recommendation-edit",
										onClick: () => {
											setEditing(true);
											setDraft({
												relation: row.relation,
												body: row.body
											});
										},
										className: "text-[9px] font-bold text-violet-400 underline decoration-dotted",
										children: isAr ? "تعديل" : "Edit"
									}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"data-testid": "network-recommendation-delete",
										onClick: () => void remove(row),
										title: isAr ? "حذف التوصية" : "Delete recommendation",
										className: "text-[9px] font-bold text-rose-400",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										})
									})]
								}) : null
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 whitespace-pre-wrap text-[10px] leading-relaxed ${s.subtext}`,
							children: row.body
						})]
					}, row.id);
				})
			}),
			verified && !self ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				"data-testid": "network-recommendation-form",
				className: `mt-2 min-w-0 ${s.subCard} p-2`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
								className: `h-3 w-3 shrink-0 ${s.subtext}`,
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: `text-[9px] font-bold ${s.subtext}`,
								htmlFor: "recommendation-relation",
								children: isAr ? "علاقتك به" : "Your relation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "recommendation-relation",
								value: draft.relation,
								onChange: (event) => setDraft((current) => ({
									...current,
									relation: event.target.value
								})),
								className: `${s.input} w-auto px-1.5 py-0.5 text-[10px]`,
								children: RECOMMENDATION_RELATIONS.map((relation) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: relation.id,
									children: isAr ? relation.ar : relation.en
								}, relation.id))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: draft.body,
						onChange: (event) => {
							setDraft((current) => ({
								...current,
								body: event.target.value
							}));
							setErrors(validateRecommendation({
								...draft,
								body: event.target.value
							}));
						},
						rows: 3,
						maxLength: NETWORK_SKILL_LIMITS.recommendationMax + 40,
						placeholder: isAr ? "مثال: عملنا معاً في فحص لحامات خط ١٢ بوصة، وكان مسؤولاً عن تقييم العيوب بدقة…" : "Example: we worked together on the 12-inch line, and he sized the defects precisely…",
						className: `${s.input} mt-1.5 text-[10px]`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1.5 flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: saving || blocked,
								"data-testid": "network-recommendation-submit",
								className: smallButton,
								children: [saving ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : null, mineRow ? isAr ? "احفظ التعديل" : "Save changes" : isAr ? "أضف توصية" : "Add recommendation"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-[9px] ${s.muted}`,
								children: [
									draft.body.trim().length,
									"/",
									NETWORK_SKILL_LIMITS.recommendationMax
								]
							}),
							errors.length > 0 && draft.body.trim().length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								role: "alert",
								"data-testid": "network-recommendation-error",
								className: "text-[9px] text-rose-400",
								children: isAr ? errors[0].ar : errors[0].en
							}) : null
						]
					})
				]
			}) : null,
			failure ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-1.5 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-200",
				children: failure
			}) : null
		]
	});
};
//#endregion
//#region src/components/network/NetworkMemberProfile.tsx
var WALL_NDT_METHODS = [
	"GENERAL",
	"RT",
	"UT",
	"PAUT",
	"TOFD",
	"MT",
	"PT",
	"VT",
	"ET",
	"PWHT",
	"AR"
];
var WALL_POST_TYPES = [
	{
		id: "discussion",
		format: "standard",
		ar: "منشور مهني / خبرة ميدانية",
		en: "Professional insight / Update"
	},
	{
		id: "technical_case",
		format: "case_study",
		ar: "دراسة حالة / سؤال فني",
		en: "Technical case / Q&A"
	},
	{
		id: "discussion",
		format: "article",
		ar: "مقال هندسي مطوّل",
		en: "Long-form technical article"
	},
	{
		id: "equipment_review",
		format: "standard",
		ar: "تقييم معدات فحص",
		en: "Equipment review"
	},
	{
		id: "job_tender",
		format: "standard",
		ar: "فرصة أو مناقصة",
		en: "Opportunity / tender"
	}
];
var millis = (value) => {
	if (value && typeof value === "object" && "toMillis" in value) {
		const fn = value.toMillis;
		if (typeof fn === "function") try {
			return fn();
		} catch {
			return 0;
		}
	}
	return 0;
};
var shortDate = (value, isAr) => {
	const at = millis(value);
	if (!at) return isAr ? "الآن" : "now";
	try {
		return new Date(at).toLocaleDateString(isAr ? "ar-EG" : "en-GB", {
			day: "numeric",
			month: "short",
			year: "numeric"
		});
	} catch {
		return new Date(at).toISOString().slice(0, 10);
	}
};
var availabilityLabel = (id, isAr) => {
	const found = NETWORK_AVAILABILITY.find((item) => item.id === id);
	return found ? isAr ? found.ar : found.en : null;
};
/**
* `#network/people/<uid>` — Facebook-style personal engineering page with cover banner,
* overlapping profile avatar, navigation bar, two-column timeline + wall composer,
* INSCO site-direction tools, and direct Messenger + Internal Email entry points.
*/
var NetworkMemberProfile = ({ uid, language, onOpenAccount, onOpenProfile, onOpenDirectory, onOpenMember, onOpenMessage, onOpenEmail, onOpenVerify, onOpenAcademy, onOpenCompany, slowAfterMs = 8e3 }) => {
	const account = useOptionalSiteAccount();
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [slow, setSlow] = (0, import_react.useState)(false);
	const [denied, setDenied] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [postsLoading, setPostsLoading] = (0, import_react.useState)(true);
	const [directoryMembers, setDirectoryMembers] = (0, import_react.useState)([]);
	const [myConnections, setMyConnections] = (0, import_react.useState)([]);
	const [tab, setTab] = (0, import_react.useState)("posts");
	const [following, setFollowing] = (0, import_react.useState)(false);
	const [togglingFollow, setTogglingFollow] = (0, import_react.useState)(false);
	const [copiedLink, setCopiedLink] = (0, import_react.useState)(false);
	const [reportOpen, setReportOpen] = (0, import_react.useState)(false);
	const [reportReason, setReportReason] = (0, import_react.useState)("");
	const [reportStatus, setReportStatus] = (0, import_react.useState)(null);
	const [wallType, setWallType] = (0, import_react.useState)("discussion");
	const [wallFormat, setWallFormat] = (0, import_react.useState)("standard");
	const [wallMethod, setWallMethod] = (0, import_react.useState)("GENERAL");
	const [wallTitle, setWallTitle] = (0, import_react.useState)("");
	const [wallBody, setWallBody] = (0, import_react.useState)("");
	const [wallTags, setWallTags] = (0, import_react.useState)("");
	const [wallSnippet, setWallSnippet] = (0, import_react.useState)("");
	const [wallLinkUrl, setWallLinkUrl] = (0, import_react.useState)("");
	const [wallMediaUrl, setWallMediaUrl] = (0, import_react.useState)("");
	const [wallExtrasOpen, setWallExtrasOpen] = (0, import_react.useState)(false);
	const [wallAiBusy, setWallAiBusy] = (0, import_react.useState)(false);
	const [wallAiUsed, setWallAiUsed] = (0, import_react.useState)(false);
	const [wallVisibility, setWallVisibility] = (0, import_react.useState)("public");
	const [wallPosting, setWallPosting] = (0, import_react.useState)(false);
	const [wallNotice, setWallNotice] = (0, import_react.useState)(null);
	const serviceReady = account?.available ?? false;
	const myUid = account?.user?.uid ?? null;
	const signedIn = Boolean(myUid);
	const verified = account?.verified ?? false;
	const isMine = myUid === uid;
	(0, import_react.useEffect)(() => {
		setProfile(null);
		setDenied(false);
		setError(null);
		setPosts([]);
		setPostsLoading(true);
		setSlow(false);
		setTab("posts");
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		setLoading(true);
		const timer = setTimeout(() => {
			if (active) setSlow(true);
		}, slowAfterMs);
		(async () => {
			try {
				const found = await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([6,2,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,1,3,27]))).getCommunityWorkspace(uid);
				if (!active) return;
				setProfile(found);
			} catch (failure) {
				if (!active) return;
				const code = failure?.code;
				if (typeof code === "string" && code.includes("permission")) setDenied(true);
				else setError(failure instanceof Error ? failure.message : String(failure));
			} finally {
				if (active) {
					setLoading(false);
					setSlow(false);
					clearTimeout(timer);
				}
			}
		})();
		return () => {
			active = false;
			clearTimeout(timer);
		};
	}, [
		uid,
		serviceReady,
		slowAfterMs,
		signedIn,
		verified
	]);
	const access = (0, import_react.useMemo)(() => publicPageAccess(profile, {
		signedIn,
		verified
	}), [
		profile,
		signedIn,
		verified
	]);
	const visible = access.state === "ok";
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !visible) {
			setPostsLoading(false);
			return;
		}
		let active = true;
		const unsubs = [];
		setPostsLoading(true);
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeAuthorPublicPosts(uid, (next) => {
				if (!active) return;
				setPosts(next);
				setPostsLoading(false);
			}, () => {
				if (active) setPostsLoading(false);
			}));
			if (typeof api.subscribeCommunityWorkspaces === "function") unsubs.push(api.subscribeCommunityWorkspaces(false, (list) => {
				if (active) setDirectoryMembers(list);
			}, () => {}));
			if (myUid && typeof api.subscribeMyConnections === "function") unsubs.push(api.subscribeMyConnections(myUid, (list) => {
				if (active) setMyConnections(list);
			}, () => {}));
		}), __vite__mapDeps([6,2,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,1,3,27]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [
		uid,
		myUid,
		serviceReady,
		visible
	]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !myUid || isMine) {
			setFollowing(false);
			return;
		}
		let active = true;
		let stop;
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active || !api.subscribeMyFollows) return;
			stop = api.subscribeMyFollows(myUid, (list) => {
				if (!active) return;
				setFollowing(list.some((f) => f.targetType === "member" && f.targetId === uid));
			});
		}), __vite__mapDeps([28,1,2,3,27])).catch(() => {});
		return () => {
			active = false;
			stop?.();
		};
	}, [
		serviceReady,
		myUid,
		uid,
		isMine
	]);
	const copyLink = (0, import_react.useCallback)(async () => {
		const url = `${window.location.origin}${window.location.pathname}#network/people/${uid}`;
		try {
			await navigator.clipboard.writeText(url);
			setCopiedLink(true);
			setTimeout(() => setCopiedLink(false), 2e3);
		} catch {}
	}, [uid]);
	const handleToggleFollow = (0, import_react.useCallback)(async () => {
		const user = account?.user;
		if (!user || !profile || isMine || togglingFollow) return;
		setTogglingFollow(true);
		try {
			const nextState = await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([28,1,2,3,27]))).toggleFollow(user, "member", uid, profile.displayName);
			setFollowing(nextState);
		} catch {} finally {
			setTogglingFollow(false);
		}
	}, [
		account?.user,
		profile,
		isMine,
		togglingFollow,
		uid
	]);
	const handleExportCv = (0, import_react.useCallback)(() => {
		if (!profile) return;
		const html = buildMemberCvHtml(profile, language, computeVerificationTrackState(profile));
		const blob = new Blob([html], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${(profile.displayName || "insco-member").replace(/[^\w\u0600-\u06FF-]+/g, "_")}_cv.html`;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	}, [language, profile]);
	const handlePrintCv = (0, import_react.useCallback)(() => {
		setTab("cv");
		if (typeof window !== "undefined" && typeof window.print === "function") setTimeout(() => window.print(), 120);
	}, []);
	const handleWallAiAssist = (0, import_react.useCallback)(async (mode) => {
		if (wallAiBusy) return;
		const seed = wallBody.trim() || wallTitle.trim() || (isAr ? "تحديث ميداني في الفحص غير الإتلافي" : "NDT inspection field note");
		setWallAiBusy(true);
		setWallNotice(null);
		try {
			const res = await runCommunityAssist({
				action: mode,
				language,
				ndtMethod: wallMethod,
				title: wallTitle.trim() || void 0,
				body: seed
			});
			if (res.title) setWallTitle(res.title);
			if (res.body) setWallBody(res.body);
			if (res.tags?.length) setWallTags(res.tags.join(", "));
			if (res.technicalSnippet && !wallSnippet.trim()) setWallSnippet(res.technicalSnippet);
			setWallAiUsed(true);
		} catch (err) {
			setWallNotice(err instanceof Error ? err.message : String(err));
		} finally {
			setWallAiBusy(false);
		}
	}, [
		isAr,
		language,
		wallAiBusy,
		wallBody,
		wallMethod,
		wallTitle,
		wallType
	]);
	const handlePublishWallPost = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !profile || !isMine || !verified) return;
		if (wallTitle.trim().length < 3 || wallBody.trim().length < 5) return;
		setWallPosting(true);
		setWallNotice(null);
		const parsedTags = wallTags.split(/[,،]+/).map((t) => t.replace(/^#/, "").trim()).filter(Boolean).slice(0, 8);
		try {
			await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([6,2,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,1,3,27]))).createCommunityPost(user, {
				authorName: profile.displayName,
				authorHeadline: profile.headline,
				authorOrg: profile.organizationName,
				authorCompanyCode: profile.companyCode,
				postType: wallType,
				postFormat: wallFormat,
				ndtMethod: wallMethod,
				title: wallTitle.trim(),
				body: wallBody.trim(),
				...parsedTags.length > 0 ? { tags: parsedTags } : {},
				...wallSnippet.trim() ? { technicalSnippet: wallSnippet.trim() } : {},
				...wallLinkUrl.trim().startsWith("https://") ? { linkUrl: wallLinkUrl.trim() } : {},
				mediaUrl: wallMediaUrl.trim().startsWith("https://") ? wallMediaUrl.trim() : void 0,
				...wallAiUsed ? { isAiAssisted: true } : {},
				visibility: wallVisibility
			});
			setWallTitle("");
			setWallBody("");
			setWallTags("");
			setWallSnippet("");
			setWallLinkUrl("");
			setWallMediaUrl("");
			setWallAiUsed(false);
			setWallNotice(wallVisibility === "public" ? isAr ? "تم نشر المنشور على صفحتك المهنية." : "Published to your professional page." : isAr ? "تم نشر المنشور للأعضاء المؤكَّدين." : "Published for confirmed members.");
		} catch (err) {
			setWallNotice(err instanceof Error ? err.message : String(err));
		} finally {
			setWallPosting(false);
		}
	}, [
		account?.user,
		isAr,
		isMine,
		profile,
		verified,
		wallAiUsed,
		wallBody,
		wallFormat,
		wallLinkUrl,
		wallMediaUrl,
		wallMethod,
		wallSnippet,
		wallTags,
		wallTitle,
		wallType,
		wallVisibility
	]);
	const handleSubmitReport = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !profile || !reportReason.trim()) return;
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([28,1,2,3,27]))).submitModerationReport(user, {
				reporterName: account?.user?.displayName || user.uid,
				targetType: "user",
				targetId: uid,
				targetTitle: profile.displayName,
				reason: reportReason.trim()
			});
			setReportReason("");
			setReportOpen(false);
			setReportStatus(isAr ? "تم إرسال البلاغ للمراجعة." : "Report submitted for moderation review.");
		} catch {
			setReportStatus(isAr ? "تعذّر إرسال البلاغ." : "Could not send report.");
		}
	}, [
		account?.user,
		isAr,
		profile,
		reportReason,
		uid
	]);
	const connectedPeerUids = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const c of myConnections) if (c.status === "connected") set.add(c.fromUid === uid ? c.toUid : c.fromUid);
		return set;
	}, [myConnections, uid]);
	const networkPeers = (0, import_react.useMemo)(() => {
		return [...directoryMembers.filter((m) => m.uid !== uid)].sort((a, b) => {
			const aConn = connectedPeerUids.has(a.uid) ? 1 : 0;
			return (connectedPeerUids.has(b.uid) ? 1 : 0) - aConn;
		});
	}, [
		connectedPeerUids,
		directoryMembers,
		uid
	]);
	const galleryMedia = (0, import_react.useMemo)(() => {
		const items = [];
		if (profile?.bannerURL) items.push({
			id: "profile-banner",
			url: profile.bannerURL,
			label: isAr ? "صورة الغلاف (البانر)" : "Cover banner",
			kind: "banner"
		});
		if (profile?.photoURL) items.push({
			id: "profile-photo",
			url: profile.photoURL,
			label: isAr ? "الصورة الشخصية" : "Profile photo",
			kind: "avatar"
		});
		for (const p of posts) if (p.mediaUrl) items.push({
			id: `post-${p.id}`,
			url: p.mediaUrl,
			label: p.title,
			kind: "post"
		});
		return items;
	}, [
		isAr,
		posts,
		profile?.bannerURL,
		profile?.photoURL
	]);
	const expEntries = (0, import_react.useMemo)(() => parseCvEntries(profile?.experienceSummary), [profile?.experienceSummary]);
	const eduEntries = (0, import_react.useMemo)(() => parseCvEntries(profile?.educationSummary), [profile?.educationSummary]);
	const projEntries = (0, import_react.useMemo)(() => parseCvEntries(profile?.projectsSummary), [profile?.projectsSummary]);
	const skillTags = (0, import_react.useMemo)(() => parseSkills(profile?.skills).map((id) => NETWORK_SKILLS.find((item) => item.id === id) ?? {
		id,
		ar: id,
		en: id,
		group: "ndt"
	}), [profile?.skills]);
	const trackState = (0, import_react.useMemo)(() => computeVerificationTrackState(profile), [profile]);
	if (!serviceReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-member-unavailable",
		className: `${s.card} p-4`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0 text-violet-400",
				"aria-hidden": "true"
			}), isAr ? "الصفحة غير متاحة في هذه النسخة" : "This page is not available in this build"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم يُهيَّأ اتصال Firebase، فلا يمكن قراءة بطاقة حقيقية — ولن نعرض بطاقة تجريبية بدلاً منها." : "Firebase is not initialised, so no real card can be read — and we will not show a trial card instead."
		})]
	});
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"data-testid": "network-member-loading",
		className: `${s.card} p-4`,
		children: slow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-xs font-bold text-amber-400",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0",
				"aria-hidden": "true"
			}), isAr ? "الاتصال بالتخزين بطيء أو محجوب" : "The store is slow or blocked"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم تصل البطاقة بعد — هذه ليست صفحة فارغة، بل اتصال لم يكتمل." : "The card has not arrived yet — this is not an empty page, but an unfinished connection."
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			role: "status",
			className: `flex items-center gap-2 text-[11px] ${s.subtext}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "h-4 w-4 shrink-0 animate-spin",
				"aria-hidden": "true"
			}), isAr ? "جارٍ تحميل البطاقة…" : "Loading the card…"]
		})
	});
	const deadEnd = (testId, title, body, action) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": testId,
		className: `mx-auto max-w-xl ${s.card} p-5 text-center`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
				className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-2 text-sm font-bold ${s.heading}`,
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mx-auto mt-1.5 max-w-md text-[11px] leading-relaxed ${s.subtext}`,
				children: body
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap items-center justify-center gap-2",
				children: action
			})
		]
	});
	const backButton = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: onOpenDirectory,
		className: s.buttonSecondary,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
			className: "h-3.5 w-3.5 shrink-0",
			"aria-hidden": "true"
		}), isAr ? "دليل الأعضاء" : "Member directory"]
	});
	if (error) return deadEnd("network-member-error", isAr ? "تعذّر تحميل الصفحة" : "The page could not be loaded", isAr ? `لم نتمكن من قراءة البطاقة: ${error}` : `The card could not be read: ${error}`, backButton);
	if (denied || access.state === "private") return deadEnd("network-member-private", isAr ? "هذه الصفحة للأعضاء المؤكَّدين" : "This page is for confirmed members", isAr ? "صاحب البطاقة اختار أن تكون صفحته للمسجّلين المؤكَّدين، وقواعد الحماية تمنع قراءتها قبل ذلك — ليس إخفاءً لزر، بل منعاً فعلياً." : "The member chose to keep this page for confirmed members, and the security rules refuse it before that — an actual refusal, not a hidden button.", signedIn ? account?.verified ? backButton : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onOpenAccount("account"),
		className: "inline-flex items-center gap-1 rounded-lg bg-amber-400/90 px-3 py-1.5 text-[11px] font-bold text-slate-950 transition cursor-pointer hover:bg-amber-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
			className: "h-3.5 w-3.5 shrink-0",
			"aria-hidden": "true"
		}), isAr ? "أكّد بريدك" : "Confirm your email"]
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => onOpenAccount("signin"),
		className: s.buttonPrimary,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
			className: "h-3.5 w-3.5 shrink-0",
			"aria-hidden": "true"
		}), isAr ? "تسجيل الدخول" : "Sign in"]
	}));
	if (access.state === "missing") return deadEnd("network-member-missing", isAr ? "لا توجد بطاقة بهذا الرابط" : "No card at this link", isAr ? "قد يكون الرابط قديماً أو أن العضو لم ينشئ بطاقته بعد. لا نعرض بطاقة بديلة." : "The link may be old, or the member has not created a card yet. We do not show a substitute card.", backButton);
	if (access.state === "not-published" || !profile) return deadEnd("network-member-not-published", isAr ? "البطاقة غير منشورة" : "This card is not published", isAr ? "العضو أخفى بطاقته من الدليل مؤقتاً. لا شيء لعرضه حتى يعيد نشرها." : "The member has temporarily hidden the card from the directory. There is nothing to show until it is published again.", backButton);
	const palette = bannerPaletteFor(profile.sector ?? "");
	const availability = availabilityLabel(profile.availabilityStatus, isAr);
	const membersOnly = visibilityById(profile.profileVisibility) === "members";
	const reputationSummary = computeMemberReputationSummary({
		postsCount: posts.length,
		acceptedAnswersCount: 0,
		endorsementsCount: profile.endorsementsCount ?? 0
	});
	const careerRole = CAREER_ROLES.find((r) => r.id === profile.professionalRole);
	const relatedFieldsList = (Array.isArray(profile.relatedFields) ? profile.relatedFields : typeof profile.relatedFields === "string" && profile.relatedFields ? String(profile.relatedFields).split(",").map((v) => v.trim()).filter(Boolean) : []).map((id) => RELATED_ENGINEERING_FIELDS.find((f) => f.id === id) ?? {
		id,
		ar: id,
		en: id
	});
	const languagesList = (Array.isArray(profile.languages) ? profile.languages : typeof profile.languages === "string" && profile.languages ? String(profile.languages).split(",").map((v) => v.trim()).filter(Boolean) : []).map((id) => PROFILE_LANGUAGES.find((l) => l.id === id) ?? {
		id,
		ar: id,
		en: id
	});
	const academySession = isMine ? readAccountAcademyProgress() : null;
	const canMessage = !isMine && profile.messagePolicy !== "none" && Boolean(onOpenMessage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-member-live",
		className: "mx-auto min-w-0 max-w-5xl space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: `overflow-hidden ${s.card}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative max-h-64 w-full overflow-hidden",
					style: { aspectRatio: `${NETWORK_MEDIA_LIMITS.bannerWidth} / ${NETWORK_MEDIA_LIMITS.bannerHeight}` },
					children: [
						profile.bannerURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: profile.bannerURL,
							alt: isAr ? "بانر العضو" : "Member banner",
							"data-testid": "network-member-banner",
							className: "h-full w-full object-cover",
							loading: "lazy"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-testid": "network-member-banner-placeholder",
							className: "flex h-full w-full items-center justify-center",
							style: { background: `linear-gradient(135deg, ${palette.from}, ${palette.to})` },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] font-bold tracking-wide",
								style: { color: palette.accent },
								children: isAr ? "لا بانر بعد" : "No banner yet"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" }),
						isMine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenProfile,
							className: "absolute end-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/30 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition cursor-pointer hover:bg-black/75",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "تعديل الغلاف والبطاقة" : "Edit cover & profile"]
						}) : null
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "px-4 pb-2 pt-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex min-w-0 flex-col gap-3 md:flex-row md:items-end md:justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "relative -mt-12 shrink-0 sm:-mt-16",
									children: profile.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: profile.photoURL,
										alt: profile.displayName,
										"data-testid": "network-member-photo",
										className: `h-24 w-24 shrink-0 rounded-full border-4 object-cover shadow-xl sm:h-28 sm:w-28 ${isLight ? "border-white bg-white" : "border-[#111128] bg-[#111128]"}`,
										loading: "lazy"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-testid": "network-member-photo-placeholder",
										className: `flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 text-xl font-black shadow-xl sm:h-28 sm:w-28 ${isLight ? "border-white" : "border-[#111128]"}`,
										style: {
											background: palette.to,
											color: palette.ink
										},
										children: initialsOf(profile.displayName)
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 pb-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
												"data-testid": "network-member-name",
												className: `text-lg font-black leading-snug sm:text-xl ${s.heading}`,
												children: profile.displayName
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTrackBadges, {
												profile,
												language,
												isLight
											})]
										}),
										profile.headline ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-0.5 text-xs font-medium leading-relaxed ${s.subtext}`,
											children: profile.headline
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: `mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] ${s.muted}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `font-bold ${s.heading}`,
													children: profile.organizationName
												}),
												profile.city ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["· ", profile.city] }) : null,
												typeof profile.yearsExperience === "number" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "tabular-nums",
													children: ["· ", isAr ? `${profile.yearsExperience} سنة خبرة` : `${profile.yearsExperience} yrs exp`]
												}) : null,
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono text-[10px] tabular-nums",
													children: [
														"· ",
														profile.followersCount ?? 0,
														" ",
														isAr ? "متابع" : "followers"
													]
												})
											]
										}),
										careerRole ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-[11px] font-bold text-violet-400",
											children: isAr ? careerRole.ar : careerRole.en
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1.5 flex flex-wrap items-center gap-1.5",
											children: [
												availability ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400",
													children: availability
												}) : null,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: s.chip,
													children: profile.sector
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReputationScorePill, {
													summary: reputationSummary,
													language,
													isLight
												}),
												membersOnly ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 text-[9px] font-bold text-amber-300",
													children: isAr ? "للأعضاء المؤكَّدين" : "Confirmed members"
												}) : null
											]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5 pb-1",
								children: [
									!isMine && signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleToggleFollow(),
										disabled: togglingFollow,
										"data-testid": "network-member-follow",
										className: following ? s.buttonPrimary : s.buttonSecondary,
										children: [following ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), following ? isAr ? "متابَع" : "Following" : isAr ? "متابعة" : "Follow"]
									}) : null,
									canMessage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => signedIn ? onOpenMessage?.(uid) : onOpenAccount("signin"),
										"data-testid": "network-member-message",
										className: s.buttonPrimary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "مراسلة" : "Message"]
									}) : null,
									!isMine && onOpenEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => signedIn ? onOpenEmail(uid) : onOpenAccount("signin"),
										"data-testid": "network-member-email",
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "h-3.5 w-3.5 shrink-0 text-sky-400",
											"aria-hidden": "true"
										}), isAr ? "بريد داخلي" : "Platform Mail"]
									}) : null,
									isMine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: onOpenProfile,
											"data-testid": "network-member-edit",
											className: s.buttonPrimary,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
												className: "h-3.5 w-3.5 shrink-0",
												"aria-hidden": "true"
											}), isAr ? "تعديل السيرة والبطاقة" : "Edit CV & profile"]
										}),
										onOpenEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => onOpenEmail(),
											"data-testid": "network-member-open-inbox",
											className: s.buttonSecondary,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
												className: "h-3.5 w-3.5 shrink-0 text-sky-400",
												"aria-hidden": "true"
											}), isAr ? "صندوق البريد" : "Inbox"]
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void copyLink(),
											className: s.buttonSecondary,
											children: [copiedLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
												"aria-hidden": "true"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
												className: "h-3.5 w-3.5 shrink-0",
												"aria-hidden": "true"
											}), copiedLink ? isAr ? "تم النسخ" : "Copied" : isAr ? "نسخ الرابط" : "Copy link"]
										})
									] }) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handleExportCv,
										"data-testid": "network-member-export-cv",
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "تصدير CV" : "Export CV"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: handlePrintCv,
										className: s.buttonSecondary,
										title: isAr ? "عرض وطباعة السيرة كـ PDF" : "View & print CV as PDF",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "طباعة PDF" : "Print CV"]
									}),
									profile.linkedInUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: profile.linkedInUrl,
										target: "_blank",
										rel: "noopener noreferrer nofollow",
										"data-testid": "network-member-linkedin",
										className: "inline-flex items-center gap-1 rounded-lg border border-sky-500/50 bg-sky-500/10 px-2.5 py-1.5 text-[11px] font-bold text-sky-400 transition hover:border-sky-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), "LinkedIn"]
									}) : null,
									!isMine && signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setReportOpen((v) => !v),
										className: s.buttonSecondary,
										title: isAr ? "إبلاغ" : "Report",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
											className: "h-3.5 w-3.5 shrink-0 text-amber-400",
											"aria-hidden": "true"
										})
									}) : null
								]
							})]
						}),
						reportStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 rounded border border-emerald-500/40 bg-emerald-500/10 px-2 py-1 text-[10px] text-emerald-400",
							children: reportStatus
						}) : null,
						reportOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSubmitReport,
							className: `mt-2 ${s.subCard} flex flex-wrap items-center gap-2 p-2`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: reportReason,
								onChange: (e) => setReportReason(e.target.value),
								placeholder: isAr ? "سبب الإبلاغ للإدارة…" : "Reason for moderation review…",
								className: `${s.input} flex-1`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: s.buttonPrimary,
								children: isAr ? "إرسال البلاغ" : "Submit report"
							})]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							"data-testid": "network-member-tabs",
							role: "tablist",
							className: `mt-3 flex min-w-0 flex-wrap gap-1 border-t pt-2 ${s.divider}`,
							children: [
								{
									id: "posts",
									ar: "المنشورات واليوميات",
									en: "Posts & Activity"
								},
								{
									id: "cv",
									ar: "السيرة الذاتية الكاملة (CV)",
									en: "Full CV & Experience"
								},
								{
									id: "about",
									ar: "نبذة وتفاصيل",
									en: "About"
								},
								{
									id: "friends",
									ar: "الشبكة والزملاء",
									en: "Connections"
								},
								{
									id: "photos",
									ar: "المعرض الهندسي",
									en: "Media"
								},
								{
									id: "skills",
									ar: "المهارات والتزكيات",
									en: "Skills & endorsements"
								},
								{
									id: "recommendations",
									ar: "التوصيات",
									en: "Recommendations"
								}
							].map((entry) => {
								const active = tab === entry.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "tab",
									"aria-selected": active,
									"data-testid": `network-member-tab-${entry.id}`,
									onClick: () => setTab(entry.id),
									className: `min-w-0 rounded-lg px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${active ? isLight ? "bg-violet-600 text-white" : "bg-violet-500/25 text-violet-200 ring-1 ring-violet-400/50" : `${s.subtext} hover:bg-violet-500/10`}`,
									children: isAr ? entry.ar : entry.en
								}, entry.id);
							})
						})
					]
				})]
			}),
			tab === "posts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-w-0 gap-3 lg:grid-cols-[310px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "min-w-0 space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.card} space-y-2.5 p-3`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: `text-xs font-black ${s.heading}`,
								children: isAr ? "نبذة تعريفية (Intro)" : "Intro"
							}),
							profile.bio ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `whitespace-pre-wrap text-[11px] leading-relaxed ${s.subtext}`,
								children: profile.bio
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: `space-y-1.5 border-t pt-2 text-[11px] ${s.divider} ${s.subtext}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
											className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.organizationName })]
									}),
									profile.city ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.city })]
									}) : null,
									typeof profile.yearsExperience === "number" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
											className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? `${profile.yearsExperience} سنة خبرة` : `${profile.yearsExperience} yrs` })]
									}) : null,
									typeof profile.followersCount === "number" || posts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
											className: "mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-[10px] tabular-nums",
											children: isAr ? `${posts.length} منشور · ${profile.followersCount ?? 0} متابع` : `${posts.length} posts · ${profile.followersCount ?? 0} followers`
										})]
									}) : null
								]
							}),
							profile.specialtyTrades ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.subCard} p-2`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-[9px] font-bold ${s.muted}`,
									children: isAr ? "التخصصات وطرق الفحص" : "Specialities"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-0.5 whitespace-pre-wrap text-[10px] leading-relaxed ${s.subtext}`,
									children: profile.specialtyTrades
								})]
							}) : null,
							profile.certifications ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.subCard} p-2`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `flex flex-wrap items-center gap-1 text-[9px] font-bold ${s.muted}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "شهادات معلنة" : "Declared certificates" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-amber-500/15 px-1 text-[8px] font-bold text-amber-400",
										children: isAr ? "غير مُتحقَّق منها" : "not verified"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-0.5 whitespace-pre-wrap text-[10px] leading-relaxed ${s.subtext}`,
									children: profile.certifications
								})]
							}) : null,
							relatedFieldsList.length > 0 || languagesList.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-1 pt-1",
								children: [relatedFieldsList.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.chip,
									children: isAr ? field.ar : field.en
								}, field.id)), languagesList.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] text-emerald-400",
									children: isAr ? lang.ar : lang.en
								}, lang.id))]
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"data-testid": "network-member-site-tools",
						className: `${s.card} space-y-2 p-3`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: `flex items-center gap-1.5 text-xs font-black ${s.heading}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
									"aria-hidden": "true"
								}), isAr ? "أدوات توجهات منصة إنسكو" : "INSCO Platform Direction Tools"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[10px] leading-relaxed ${s.subtext}`,
								children: isAr ? "وصول مباشر لأدوات الفحص الهندسي، الأكاديمية، مسارات التوثيق الثلاثة، والتواصل الرسمي." : "Direct integration across NDT inspection, Academy milestones, 3-track verification, and member communication."
							}),
							profile.shareAcademyProgress ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-amber-500/30 bg-amber-500/10 p-2 text-[10px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 font-bold text-amber-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "مشاركة إنجاز الأكاديمية (اختياري)" : "Opted-in Academy Achievements"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-0.5 ${s.subtext}`,
									children: academySession && academySession.modules.size > 0 ? isAr ? `وحدات منجزة في الحساب: ${academySession.modules.size}` : `Completed Academy modules in account: ${academySession.modules.size}` : isAr ? "فعّل العضو عرض تقدمه في أكاديمية إنسكو على بطاقته العامة." : "Member opted in to highlight their INSCO Academy study milestones."
								})]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [
									onOpenVerify ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenVerify,
										className: `${s.buttonSecondary} w-full justify-start`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
											className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
											"aria-hidden": "true"
										}), isAr ? "مسار توثيق الهوية والشهادات" : "Verification & Credentials Hub"]
									}) : null,
									onOpenEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => isMine ? onOpenEmail() : onOpenEmail(uid),
										className: `${s.buttonSecondary} w-full justify-start`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "h-3.5 w-3.5 shrink-0 text-sky-400",
											"aria-hidden": "true"
										}), isMine ? isAr ? "البريد الإلكتروني الداخلي (صندوقي)" : "Internal Engineering Mail" : isAr ? "إرسال بريد إلكتروني بالمنصة" : "Send Internal Platform Email"]
									}) : null,
									onOpenAcademy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenAcademy,
										className: `${s.buttonSecondary} w-full justify-start`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
											className: "h-3.5 w-3.5 shrink-0 text-amber-400",
											"aria-hidden": "true"
										}), isAr ? "أكاديمية إنسكو للتدريب" : "INSCO Academy"]
									}) : null,
									onOpenCompany ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onOpenCompany,
										className: `${s.buttonSecondary} w-full justify-start`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
											className: "h-3.5 w-3.5 shrink-0 text-cyan-400",
											"aria-hidden": "true"
										}), isAr ? "بوابة الشركات والتفتيش" : "Company & Inspection Portal"]
									}) : null
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-3",
					children: [isMine && signedIn && verified ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handlePublishWallPost,
						"data-testid": "network-member-wall-composer",
						className: `${s.card} space-y-2.5 p-3`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: `flex items-center gap-1.5 text-xs font-black ${s.heading}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
										className: "h-3.5 w-3.5 shrink-0 text-violet-400",
										"aria-hidden": "true"
									}), isAr ? "ابدأ منشوراً أو مقالاً مهنياً على صفحتك" : "Start a professional post or article"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: wallAiBusy,
										onClick: () => void handleWallAiAssist("draft_from_topic"),
										className: "inline-flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-400 transition hover:border-cyan-400 cursor-pointer disabled:opacity-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), wallAiBusy ? isAr ? "صياغة…" : "Drafting…" : isAr ? "مساعدة AI" : "AI Draft"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: wallVisibility,
										onChange: (e) => setWallVisibility(e.target.value),
										"aria-label": isAr ? "خصوصية المنشور" : "Post visibility",
										className: `${s.input} w-auto`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "public",
											children: isAr ? "عام للجميع" : "Public"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "members_only",
											children: isAr ? "للأعضاء المؤكَّدين" : "Confirmed members"
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: `${wallType}:${wallFormat}`,
									onChange: (e) => {
										const [t, fmt] = e.target.value.split(":");
										setWallType(t);
										setWallFormat(fmt || "standard");
									},
									"aria-label": isAr ? "نوع المنشور" : "Post type",
									className: s.input,
									children: WALL_POST_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: `${t.id}:${t.format}`,
										children: isAr ? t.ar : t.en
									}, `${t.id}:${t.format}`))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									value: wallMethod,
									onChange: (e) => setWallMethod(e.target.value),
									"aria-label": isAr ? "طريقة الفحص" : "NDT method",
									className: s.input,
									children: WALL_NDT_METHODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: m,
										children: m
									}, m))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: wallTitle,
								onChange: (e) => setWallTitle(e.target.value),
								maxLength: 180,
								required: true,
								minLength: 3,
								placeholder: isAr ? "عنوان المنشور أو المقال أو دراسة الحالة…" : "Headline of your post, article, or field insight…",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: wallBody,
								onChange: (e) => setWallBody(e.target.value),
								rows: 3,
								maxLength: 3e3,
								required: true,
								minLength: 5,
								placeholder: isAr ? "شارك خلاصة خبرتك، نتائج فحص، أو مقالاً هندسياً مع شبكتك…" : "Share an engineering insight, case study, or career milestone…",
								className: `${s.input} resize-none`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: wallMediaUrl,
										onChange: (e) => setWallMediaUrl(e.target.value),
										dir: "ltr",
										maxLength: 500,
										placeholder: isAr ? "رابط صورة أو فيديو (HTTPS) اختياري" : "Optional image or video link (HTTPS)",
										className: `${s.input} flex-1`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setWallExtrasOpen((v) => !v),
										className: s.buttonSecondary,
										children: wallExtrasOpen ? isAr ? "إخفاء الإضافات" : "Less" : isAr ? "+ وسوم ورابط" : "+ Tags & link"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: wallPosting || wallTitle.trim().length < 3 || wallBody.trim().length < 5,
										className: s.buttonPrimary,
										children: [wallPosting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-3.5 w-3.5 shrink-0 animate-spin",
											"aria-hidden": "true"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "نشر على الحائط" : "Post to wall"]
									})
								]
							}),
							wallExtrasOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-2 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: wallTags,
										onChange: (e) => setWallTags(e.target.value),
										maxLength: 140,
										placeholder: isAr ? "وسوم: PAUT, ASME-V" : "Tags: PAUT, ASME-V",
										className: s.input
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: wallSnippet,
										onChange: (e) => setWallSnippet(e.target.value),
										maxLength: 240,
										placeholder: isAr ? "بارامترات تقنية (اختياري)" : "Technical snippet (optional)",
										className: s.input
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: wallLinkUrl,
										onChange: (e) => setWallLinkUrl(e.target.value),
										dir: "ltr",
										maxLength: 500,
										placeholder: isAr ? "رابط مرجع أو PDF (https://…)" : "Reference / PDF link (https://…)",
										className: s.input
									})
								]
							}) : null,
							wallNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								className: "text-[10px] font-bold text-emerald-400",
								children: wallNotice
							}) : null
						]
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.card} p-3`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: `text-xs font-black ${s.heading}`,
								children: isAr ? "منشورات علنية" : "Public posts"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `font-mono text-[10px] tabular-nums ${s.muted}`,
								children: posts.length
							})]
						}), postsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "status",
							className: `mt-2 flex items-center gap-2 text-[10px] ${s.subtext}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-3.5 w-3.5 shrink-0 animate-spin",
								"aria-hidden": "true"
							}), isAr ? "جارٍ تحميل المنشورات…" : "Loading posts…"]
						}) : posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							"data-testid": "network-member-posts-empty",
							className: `mt-2 text-[10px] leading-relaxed ${s.muted}`,
							children: isAr ? "لا منشورات علنية بعد. المنشورات المخصّصة للأعضاء لا تظهر هنا — لا لغيرهم ولا هنا." : "No public posts yet. Members-only posts do not appear here — for anyone."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							"data-testid": "network-member-posts",
							className: "mt-2.5 space-y-2.5",
							children: posts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								"data-testid": "network-member-post",
								className: `min-w-0 ${s.subCard} p-3`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex min-w-0 items-center gap-2",
											children: [profile.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: profile.photoURL,
												alt: "",
												className: "h-7 w-7 shrink-0 rounded-full object-cover"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
												style: {
													background: palette.to,
													color: palette.ink
												},
												children: initialsOf(profile.displayName)
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `truncate text-[11px] font-bold ${s.heading}`,
													children: profile.displayName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[9px] ${s.muted}`,
													children: [profile.headline || profile.organizationName, shortDate(post.createdAt, isAr)].filter(Boolean).join(" · ")
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: s.chip,
													children: post.ndtMethod
												}),
												post.companyName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: s.chip,
													children: post.companyName
												}) : null,
												post.isAiAssisted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
													language,
													isLight
												}) : null
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
										className: `mt-2 text-xs font-bold leading-snug ${s.heading}`,
										children: post.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
											content: post.body,
											isAr
										})
									}),
									post.technicalSnippet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `mt-2 rounded border px-2.5 py-1.5 text-[10px] ${isLight ? "border-slate-200 bg-slate-100 text-slate-800" : "border-[#232345] bg-[#0b0b18] text-emerald-300"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
											content: post.technicalSnippet,
											isAr
										})
									}) : null,
									post.mediaUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMediaEmbed, {
										url: post.mediaUrl,
										alt: post.title,
										isAr,
										className: "mt-2"
									}) : null,
									post.linkUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: post.linkUrl,
										target: "_blank",
										rel: "noopener noreferrer nofollow",
										className: "mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-violet-400 hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), post.linkUrl]
									}) : null,
									post.tags && post.tags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 flex flex-wrap gap-1",
										children: post.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: s.chip,
											children: ["#", tag]
										}, tag))
									}) : null
								]
							}, post.id))
						})]
					})]
				})]
			}) : null,
			tab === "cv" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-member-cv",
				className: `${s.card} space-y-4 p-4 sm:p-5`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-start justify-between gap-3 border-b pb-3 border-violet-500/20",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: `flex items-center gap-2 text-base font-black ${s.heading}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
								className: "h-4 w-4 shrink-0 text-violet-400",
								"aria-hidden": "true"
							}), isAr ? "السيرة الذاتية المهنية الكاملة (CV)" : "Full Engineering Curriculum Vitae"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-0.5 text-[11px] ${s.subtext}`,
							children: [
								profile.displayName,
								profile.headline || (careerRole ? isAr ? careerRole.ar : careerRole.en : ""),
								profile.organizationName,
								profile.city,
								typeof profile.yearsExperience === "number" ? isAr ? `${profile.yearsExperience} سنة خبرة` : `${profile.yearsExperience} yrs experience` : ""
							].filter(Boolean).join(" · ")
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								isMine ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: onOpenProfile,
									className: s.buttonSecondary,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "تحديث بنود الـ CV" : "Edit CV entries"]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handlePrintCv,
									className: s.buttonSecondary,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "طباعة / PDF" : "Print / PDF"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleExportCv,
									className: s.buttonPrimary,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "تنزيل السيرة HTML" : "Download HTML CV"]
								})
							]
						})]
					}),
					profile.bio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: `${s.subCard} p-3`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: `text-[11px] font-black uppercase tracking-wider text-violet-400`,
							children: isAr ? "الملخص المهني" : "Executive Summary"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1.5 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
							children: profile.bio
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: `flex items-center gap-1.5 text-xs font-black ${s.heading}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
								className: "h-3.5 w-3.5 shrink-0 text-violet-400",
								"aria-hidden": "true"
							}), isAr ? "الخبرة العملية والمناصب" : "Work Experience"]
						}), expEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[11px] ${s.muted}`,
							children: isAr ? "لم تُضف بنود خبرة عملية بعد." : "No work experience entries added yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2 border-s-2 border-violet-500/30 ps-3",
							children: expEntries.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.subCard} p-3`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `text-xs font-bold ${s.heading}`,
										children: item.title
									}),
									[
										item.subtitle,
										item.period,
										item.location
									].filter(Boolean).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `mt-0.5 text-[11px] font-medium ${s.subtext}`,
										children: [
											item.subtitle,
											item.period,
											item.location
										].filter(Boolean).join(" · ")
									}) : null,
									item.details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `mt-1 whitespace-pre-wrap text-[11px] leading-relaxed ${s.subtext}`,
										children: item.details
									}) : null
								]
							}, `${item.title}-${idx}`))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: `flex items-center gap-1.5 text-xs font-black ${s.heading}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
									className: "h-3.5 w-3.5 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}), isAr ? "التعليم والتأهيل الأكاديمي" : "Education & Training"]
							}), eduEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[11px] ${s.muted}`,
								children: isAr ? "لم تُضف مؤهلات دراسية بعد." : "No education entries added yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: eduEntries.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `${s.subCard} p-3`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-xs font-bold ${s.heading}`,
											children: item.title
										}),
										[
											item.subtitle,
											item.period,
											item.location
										].filter(Boolean).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-0.5 text-[11px] ${s.subtext}`,
											children: [
												item.subtitle,
												item.period,
												item.location
											].filter(Boolean).join(" · ")
										}) : null,
										item.details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-1 whitespace-pre-wrap text-[11px] ${s.subtext}`,
											children: item.details
										}) : null
									]
								}, `${item.title}-${idx}`))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: `flex items-center gap-1.5 text-xs font-black ${s.heading}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
									className: "h-3.5 w-3.5 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}), isAr ? "أبرز المشاريع الميدانية" : "Field Projects Portfolio"]
							}), projEntries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-[11px] ${s.muted}`,
								children: isAr ? "لم تُضف مشاريع ميدانية بعد." : "No field projects listed yet."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2",
								children: projEntries.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `${s.subCard} p-3`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-xs font-bold ${s.heading}`,
											children: item.title
										}),
										[
											item.subtitle,
											item.period,
											item.location
										].filter(Boolean).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-0.5 text-[11px] ${s.subtext}`,
											children: [
												item.subtitle,
												item.period,
												item.location
											].filter(Boolean).join(" · ")
										}) : null,
										item.details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-1 whitespace-pre-wrap text-[11px] ${s.subtext}`,
											children: item.details
										}) : null
									]
								}, `${item.title}-${idx}`))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-3 md:grid-cols-2",
						children: [profile.specialtyTrades ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: `${s.subCard} p-3`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: `text-[11px] font-black ${s.heading}`,
								children: isAr ? "التخصصات وطرق الفحص" : "NDT Methods & Specialities"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
								children: profile.specialtyTrades
							})]
						}) : null, profile.certifications ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: `${s.subCard} p-3`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
									className: `text-[11px] font-black ${s.heading}`,
									children: isAr ? "الشهادات والاعتمادات المعلنة" : "Declared Certifications"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `rounded border px-1.5 py-0.5 text-[9px] font-bold ${trackState.credential ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : "border-amber-500/40 bg-amber-500/10 text-amber-400"}`,
									children: trackState.credential ? isAr ? "مُراجَعة وموثقة" : "Credential Verified" : isAr ? "إقرار ذاتي غير موثّق" : "Self-declared (unverified)"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
								children: profile.certifications
							})]
						}) : null]
					}),
					skillTags.length > 0 || relatedFieldsList.length > 0 || languagesList.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: `${s.subCard} space-y-2 p-3`,
						children: [
							skillTags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: `text-[11px] font-black ${s.heading}`,
								children: isAr ? "المهارات الفنية" : "Technical Skills"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1.5 flex flex-wrap gap-1.5",
								children: skillTags.map((sk) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.chip,
									children: isAr ? sk.ar : sk.en
								}, sk.id))
							})] }) : null,
							relatedFieldsList.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: `text-[11px] font-black ${s.heading}`,
								children: isAr ? "المجالات الهندسية المرتبطة" : "Engineering Disciplines"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1 flex flex-wrap gap-1.5",
								children: relatedFieldsList.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: s.chip,
									children: isAr ? field.ar : field.en
								}, field.id))
							})] }) : null,
							languagesList.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `text-[11px] font-bold ${s.heading}`,
									children: isAr ? "اللغات:" : "Languages:"
								}), languagesList.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400",
									children: isAr ? lang.ar : lang.en
								}, lang.id))]
							}) : null
						]
					}) : null
				]
			}) : null,
			tab === "about" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-member-about",
				className: `${s.card} space-y-3 p-4`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `text-sm font-black ${s.heading}`,
						children: isAr ? "الملف الهندسي التفصيلي" : "Detailed Engineering Profile"
					}),
					profile.bio ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.subCard} p-3`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[10px] font-bold ${s.muted}`,
							children: isAr ? "النبذة الشخصية" : "Biography"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
							children: profile.bio
						})]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid min-w-0 gap-2.5 sm:grid-cols-2",
						children: [
							profile.experienceSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-w-0 ${s.subCard} p-3 sm:col-span-2`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: `text-[10px] font-bold ${s.muted}`,
									children: isAr ? "الخبرة العملية والمناصب" : "Work Experience"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
									children: profile.experienceSummary
								})]
							}) : null,
							profile.educationSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-w-0 ${s.subCard} p-3`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: `text-[10px] font-bold ${s.muted}`,
									children: isAr ? "التعليم والتأهيل الأكاديمي" : "Education"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
									children: profile.educationSummary
								})]
							}) : null,
							profile.projectsSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-w-0 ${s.subCard} p-3`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: `text-[10px] font-bold ${s.muted}`,
									children: isAr ? "المشاريع الميدانية" : "Field projects"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
									children: profile.projectsSummary
								})]
							}) : null,
							profile.specialtyTrades ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-w-0 ${s.subCard} p-3`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: `text-[10px] font-bold ${s.muted}`,
									children: isAr ? "التخصصات" : "Specialities"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
									children: profile.specialtyTrades
								})]
							}) : null,
							profile.certifications ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-w-0 ${s.subCard} p-3`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
									className: `flex items-center gap-1.5 text-[10px] font-bold ${s.muted}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "شهادات معلنة" : "Declared certificates" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded bg-amber-500/15 px-1 text-[9px] font-bold text-amber-400",
										children: isAr ? "غير مُتحقَّق منها" : "not verified"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
									children: profile.certifications
								})]
							}) : null
						]
					}),
					languagesList.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
								className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[10px] font-bold ${s.muted}`,
								children: isAr ? "لغات العمل:" : "Languages:"
							}),
							languagesList.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400",
								children: isAr ? lang.ar : lang.en
							}, lang.id))
						]
					}) : null
				]
			}) : null,
			tab === "friends" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-member-friends",
				className: `${s.card} space-y-3 p-4`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: `flex items-center gap-1.5 text-sm font-black ${s.heading}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
							className: "h-4 w-4 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), isAr ? "الشبكة والزملاء في المنصة" : "Network & Engineering Colleagues"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `font-mono text-[10px] tabular-nums ${s.muted}`,
						children: networkPeers.length
					})]
				}), networkPeers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-xs ${s.subtext}`,
					children: isAr ? "لا يوجد أعضاء منشورون آخرون في الشبكة حتى الآن." : "No other published members in the directory yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3",
					children: networkPeers.slice(0, 18).map((peer) => {
						const isConnected = connectedPeerUids.has(peer.uid);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: `${s.subCard} flex flex-col justify-between gap-2 p-3`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-center gap-2.5",
								children: [peer.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: peer.photoURL,
									alt: "",
									className: "h-10 w-10 shrink-0 rounded-full object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-xs font-bold text-violet-400",
									children: initialsOf(peer.displayName)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [onOpenMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => onOpenMember(peer.uid),
											className: `truncate text-start text-xs font-bold hover:text-violet-400 hover:underline cursor-pointer ${s.heading}`,
											children: peer.displayName
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `truncate text-xs font-bold ${s.heading}`,
											children: peer.displayName
										}), isConnected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 rounded bg-emerald-500/15 px-1 text-[8px] font-bold text-emerald-400",
											children: isAr ? "متصل" : "Connected"
										}) : null]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `truncate text-[10px] ${s.subtext}`,
										children: peer.headline || peer.organizationName
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									onOpenMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onOpenMember(peer.uid),
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "الصفحة" : "Profile"]
									}) : null,
									onOpenMessage && peer.messagePolicy !== "none" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => signedIn ? onOpenMessage(peer.uid) : onOpenAccount("signin"),
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
											className: "h-3 w-3 shrink-0 text-violet-400",
											"aria-hidden": "true"
										}), isAr ? "ماسنجر" : "Chat"]
									}) : null,
									onOpenEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => signedIn ? onOpenEmail(peer.uid) : onOpenAccount("signin"),
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "h-3 w-3 shrink-0 text-sky-400",
											"aria-hidden": "true"
										}), isAr ? "بريد" : "Mail"]
									}) : null
								]
							})]
						}, peer.uid);
					})
				})]
			}) : null,
			tab === "photos" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-member-photos",
				className: `${s.card} space-y-3 p-4`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: `flex items-center gap-1.5 text-sm font-black ${s.heading}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
						className: "h-4 w-4 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}), isAr ? "الصور والوسائط الهندسية" : "Engineering Photos & Media"]
				}), galleryMedia.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-xs ${s.subtext}`,
					children: isAr ? "لم يضف العضو صوراً أو وسائط ميدانية بعد." : "No photos or field media uploaded yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: galleryMedia.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: `overflow-hidden ${s.subCard}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.url,
							alt: item.label,
							loading: "lazy",
							className: "h-44 w-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
							className: `truncate px-2.5 py-1.5 text-[10px] font-bold ${s.subtext}`,
							children: item.label
						})]
					}, item.id))
				})]
			}) : null,
			tab === "skills" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkSkillsPanel, {
				profile,
				language,
				self: isMine,
				onOpenProfile
			}) : null,
			tab === "recommendations" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkRecommendationsPanel, {
				profile,
				language,
				self: isMine
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [backButton, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-[9px] ${s.muted}`,
					children: isAr ? "الصفحة تُقرأ من بطاقتك المهنية نفسها — لا نسخة ثانية." : "This page reads your one professional card — there is no second copy."
				})]
			})
		]
	});
};
//#endregion
export { NetworkMemberProfile, NetworkMemberProfile as default };
