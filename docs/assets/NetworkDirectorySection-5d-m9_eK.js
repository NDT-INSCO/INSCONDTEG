const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firestoreClientService-CVM1-C-i.js","assets/rolldown-runtime-oLLnCvco.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as ShieldCheck } from "./shield-check-BseoenC-.js";
import { t as UserCheck } from "./user-check-D3m-wSgB.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { G as useOptionalSiteAccount, Kt as Search, Mt as Users, Nt as UserRound, Pt as UserPlus, Vn as Check, fn as MapPin, on as MessageSquare, pn as Mail, q as useTheme } from "./index-CcEURx7E.js";
import { r as NETWORK_SECTORS, t as NETWORK_AVAILABILITY } from "./networkProfileForm-EnZHmSkS.js";
import { a as CAREER_ROLES, b as networkSurface, o as NDT_METHOD_TAXONOMY, r as VerificationTrackBadges } from "./NetworkPortal-Bx_8E94x.js";
//#region src/components/network/NetworkDirectorySection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var availabilityLabel = (id, isAr) => {
	const found = NETWORK_AVAILABILITY.find((item) => item.id === id);
	if (!found) return null;
	return isAr ? found.ar : found.en;
};
/**
* `#network/people` — the real member directory with verification filters, follow, connect, and DM launch.
*/
var NetworkDirectorySection = ({ language, onOpenAccount, onOpenProfile, onOpenMember, onOpenMessage, onOpenEmail, slowAfterMs = 8e3 }) => {
	const account = useOptionalSiteAccount();
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [members, setMembers] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [slow, setSlow] = (0, import_react.useState)(false);
	const [attempt, setAttempt] = (0, import_react.useState)(0);
	const [term, setTerm] = (0, import_react.useState)("");
	const [sectorFilter, setSectorFilter] = (0, import_react.useState)("");
	const [methodFilter, setMethodFilter] = (0, import_react.useState)("");
	const [roleFilter, setRoleFilter] = (0, import_react.useState)("");
	const [verifiedOnly, setVerifiedOnly] = (0, import_react.useState)(false);
	const serviceReady = account?.available ?? false;
	const signedIn = Boolean(account?.user?.uid);
	const verified = account?.verified ?? false;
	const myUid = account?.user?.uid ?? null;
	const [connections, setConnections] = (0, import_react.useState)([]);
	const [followedUids, setFollowedUids] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [myCard, setMyCard] = (0, import_react.useState)(null);
	const [connecting, setConnecting] = (0, import_react.useState)(null);
	const [followingUid, setFollowingUid] = (0, import_react.useState)(null);
	const [connectError, setConnectError] = (0, import_react.useState)(null);
	const connectedUids = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const connection of connections) if (connection.status === "connected") set.add(connection.toUid);
		return set;
	}, [connections]);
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
			stop = api.subscribeCommunityWorkspaces(false, (next) => {
				if (!active) return;
				setMembers(next);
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
		attempt,
		slowAfterMs
	]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !myUid) {
			setConnections([]);
			setFollowedUids(/* @__PURE__ */ new Set());
			setMyCard(null);
			return;
		}
		let active = true;
		let stopConnections;
		let stopCard;
		let stopFollows;
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stopConnections = api.subscribeMyConnections(myUid, (next) => {
				if (active) setConnections(next);
			}, () => {});
			stopCard = api.subscribeMyCommunityWorkspace(myUid, (next) => {
				if (active) setMyCard(next);
			}, () => {});
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active || !api.subscribeMyFollows) return;
			stopFollows = api.subscribeMyFollows(myUid, (rows) => {
				if (active) setFollowedUids(new Set(rows.filter((r) => r.targetType === "member").map((r) => r.targetId)));
			});
		}), __vite__mapDeps([25,22,1,23,24])).catch(() => {});
		return () => {
			active = false;
			stopConnections?.();
			stopCard?.();
			stopFollows?.();
		};
	}, [serviceReady, myUid]);
	const connect = (0, import_react.useCallback)(async (target) => {
		const user = account?.user;
		if (!user || !myCard || connecting) return;
		setConnecting(target.uid);
		setConnectError(null);
		try {
			await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]))).connectWithCommunityMember(user, myCard.displayName, {
				uid: target.uid,
				displayName: target.displayName
			});
		} catch (failure) {
			setConnectError(failure instanceof Error ? failure.message : String(failure));
		} finally {
			setConnecting(null);
		}
	}, [
		account?.user,
		connecting,
		myCard
	]);
	const toggleFollowMember = (0, import_react.useCallback)(async (target) => {
		const user = account?.user;
		if (!user || followingUid) return;
		setFollowingUid(target.uid);
		try {
			const next = await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).toggleFollow(user, "member", target.uid, target.displayName);
			setFollowedUids((prev) => {
				const updated = new Set(prev);
				if (next) updated.add(target.uid);
				else updated.delete(target.uid);
				return updated;
			});
		} catch {} finally {
			setFollowingUid(null);
		}
	}, [account?.user, followingUid]);
	if (!serviceReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-directory-unavailable",
		className: `${s.card} p-4`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
				className: "h-4 w-4 shrink-0 text-violet-400",
				"aria-hidden": "true"
			}), isAr ? "دليل الأعضاء غير متاح في هذه النسخة" : "The member directory is not available in this build"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
			children: isAr ? "لم يُهيَّأ اتصال Firebase، لذلك لا يوجد أعضاء حقيقيون لعرضهم — ولن نعرض أسماء وهمية بدلاً منهم." : "Firebase is not initialised, so there are no real members to show — and we will not show invented names instead."
		})]
	});
	const needle = term.trim().toLowerCase();
	const visible = members.filter((member) => {
		if (sectorFilter && member.sector !== sectorFilter) return false;
		if (roleFilter && member.professionalRole !== roleFilter) return false;
		if (methodFilter) {
			if (!`${member.specialtyTrades ?? ""} ${member.headline ?? ""}`.toUpperCase().includes(methodFilter.toUpperCase())) return false;
		}
		if (verifiedOnly && !member.identityVerified && !member.organizationVerified && !member.credentialVerified) return false;
		if (!needle) return true;
		return [
			member.displayName,
			member.headline,
			member.organizationName,
			member.sector,
			member.city,
			member.specialtyTrades
		].filter(Boolean).some((value) => String(value).toLowerCase().includes(needle));
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-directory-live",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-2.5 space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `flex min-w-0 flex-1 items-center gap-1.5 ${s.subCard} px-2 py-1.5`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "h-3.5 w-3.5 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: term,
							onChange: (event) => setTerm(event.target.value),
							"aria-label": isAr ? "البحث في الأعضاء" : "Search members",
							placeholder: isAr ? "ابحث بالاسم أو التخصص أو المدينة…" : "Search by name, discipline or city…",
							className: `min-w-0 flex-1 bg-transparent text-[11px] focus:outline-none ${s.heading}`
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex shrink-0 flex-wrap items-center gap-2",
						children: signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenProfile,
							className: s.buttonPrimary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "بطاقتي" : "My card"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAccount,
							className: s.buttonSecondary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "أضف بطاقتك" : "Add your card"]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid min-w-0 gap-1.5 sm:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: sectorFilter,
							onChange: (e) => setSectorFilter(e.target.value),
							"aria-label": isAr ? "تصفية بالقطاع" : "Filter by sector",
							className: s.input,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: isAr ? "كل القطاعات" : "All sectors"
							}), NETWORK_SECTORS.map((sec) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: sec,
								children: sec
							}, sec))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: methodFilter,
							onChange: (e) => setMethodFilter(e.target.value),
							"aria-label": isAr ? "تصفية بطريقة الفحص" : "Filter by NDT method",
							className: s.input,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: isAr ? "كل طرق الفحص" : "All NDT methods"
							}), NDT_METHOD_TAXONOMY.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: m.id,
								children: isAr ? m.ar : m.en
							}, m.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: roleFilter,
							onChange: (e) => setRoleFilter(e.target.value),
							"aria-label": isAr ? "تصفية بالدور الوظيفي" : "Filter by career role",
							className: s.input,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: isAr ? "كل الأدوار الوظيفية" : "All career roles"
							}), CAREER_ROLES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: r.id,
								children: isAr ? r.ar : r.en
							}, r.id))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: `flex items-center gap-2 ${s.subCard} px-2.5 py-1.5 text-[10px] font-bold ${s.subtext}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: verifiedOnly,
								onChange: (e) => setVerifiedOnly(e.target.checked),
								className: "h-3.5 w-3.5 shrink-0 accent-violet-500"
							}), isAr ? "الموثَّقون فقط" : "Verified track only"]
						})
					]
				})]
			}),
			connectError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mb-2 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-300",
				children: connectError
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mb-2 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] text-rose-300",
				children: isAr ? `تعذّر تحميل الدليل: ${error}` : `Could not load the directory: ${error}`
			}) : null,
			loading && slow ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-directory-slow",
				className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-xs font-bold text-amber-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
							className: "h-4 w-4 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "الاتصال بالتخزين بطيء أو محجوب" : "The store is slow or blocked"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
						children: isAr ? "لم يصل أي عضو بعد. هذا ليس دليلاً فارغاً — بل اتصال لم يكتمل. أعد المحاولة، أو تحقق من اتصالك بالشبكة." : "No member has arrived yet. This is not an empty directory — it is an unfinished connection. Retry, or check your network."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setError(null);
							setAttempt((current) => current + 1);
						},
						className: "mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-400/10 px-2.5 py-1 text-[11px] font-bold text-amber-300 transition cursor-pointer hover:border-amber-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "إعادة المحاولة" : "Retry"]
					})
				]
			}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				role: "status",
				className: `flex items-center gap-2 p-3 text-[11px] ${s.subtext}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "h-4 w-4 shrink-0 animate-spin",
					"aria-hidden": "true"
				}), isAr ? "جارٍ تحميل الأعضاء…" : "Loading members…"]
			}) : visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-directory-empty",
				className: `${s.subCard} border-dashed p-6 text-center`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
						className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 text-xs font-bold ${s.heading}`,
						children: needle || sectorFilter || methodFilter || roleFilter || verifiedOnly ? isAr ? "لا نتائج مطابقة" : "No matching members" : isAr ? "لا يوجد أعضاء منشورون بعد" : "No published members yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mx-auto mt-1 max-w-md text-[10px] leading-relaxed ${s.muted}`,
						children: needle || sectorFilter || methodFilter || roleFilter || verifiedOnly ? isAr ? "جرّب تعديل الفلاتر أو البحث بكلمة أخرى." : "Try adjusting the filters or search keyword." : isAr ? "الدليل يعرض البطاقات المنشورة فقط. أول بطاقة حقيقية تظهر هنا بمجرد حفظها وتأكيد البريد." : "The directory shows published cards only. The first real card appears here as soon as it is saved and the email is confirmed."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				"data-testid": "network-directory-list",
				className: "grid min-w-0 gap-2.5 sm:grid-cols-2 xl:grid-cols-3",
				children: visible.map((member) => {
					const availability = availabilityLabel(member.availabilityStatus, isAr);
					const isMe = member.uid === myUid;
					const isFollowing = followedUids.has(member.uid);
					const blocksDms = member.messagePolicy === "none";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						"data-testid": "network-member-card",
						className: `${s.card} min-w-0 p-3`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-start gap-2",
								children: [member.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: member.photoURL,
									alt: "",
									"data-testid": "network-member-card-photo",
									className: "h-9 w-9 shrink-0 rounded-full border border-violet-500/30 object-cover",
									loading: "lazy"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10 text-xs font-bold text-violet-400",
									children: (member.displayName ?? "?").trim().charAt(0)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex min-w-0 items-center gap-1.5",
											children: [onOpenMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => onOpenMember(member.uid),
												"data-testid": "network-member-open",
												title: isAr ? "افتتح الصفحة العامة" : "Open the public page",
												className: `min-w-0 truncate text-start text-xs font-bold underline-offset-2 transition cursor-pointer hover:text-violet-400 hover:underline ${s.heading}`,
												children: member.displayName
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `min-w-0 truncate text-xs font-bold ${s.heading}`,
												children: member.displayName
											}), isMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "shrink-0 rounded border border-violet-500/40 bg-violet-500/10 px-1 text-[9px] font-bold text-violet-300",
												children: isAr ? "بطاقتك" : "You"
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `min-w-0 truncate text-[10px] ${s.subtext}`,
											children: member.headline || member.organizationName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `min-w-0 truncate text-[10px] ${s.muted}`,
											children: member.organizationName
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTrackBadges, {
									profile: member,
									language,
									isLight
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex flex-wrap items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: s.chip,
										children: member.sector
									}),
									member.city ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `inline-flex items-center gap-0.5 ${s.chip}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											className: "h-2.5 w-2.5 shrink-0",
											"aria-hidden": "true"
										}), member.city]
									}) : null,
									typeof member.yearsExperience === "number" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: s.chip,
										children: isAr ? `${member.yearsExperience} سنة` : `${member.yearsExperience} yrs`
									}) : null,
									availability ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] text-emerald-300",
										children: availability
									}) : null
								]
							}),
							member.specialtyTrades ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `mt-1.5 line-clamp-2 text-[10px] leading-relaxed ${s.subtext}`,
								children: member.specialtyTrades
							}) : null,
							member.certifications ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `mt-1.5 flex items-start gap-1 ${s.subCard} px-1.5 py-1 text-[9px] leading-relaxed ${s.subtext}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: `mt-0.5 h-2.5 w-2.5 shrink-0 ${s.muted}`,
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [isAr ? "شهادات معلنة (غير مُتحقَّق منها): " : "Declared certifications (not verified): ", member.certifications]
								})]
							}) : null,
							!isMe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2 flex flex-wrap items-center gap-1.5",
								children: [
									connectedUids.has(member.uid) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										"data-testid": "network-connected-chip",
										className: "inline-flex items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "في شبكتك" : "In your network"]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void connect({
											uid: member.uid,
											displayName: member.displayName
										}),
										disabled: !signedIn || !verified || !myCard || connecting === member.uid,
										"aria-disabled": !signedIn || !verified || !myCard || connecting === member.uid,
										title: !signedIn ? isAr ? "سجّل الدخول لإضافة العضو إلى شبكتك" : "Sign in to add this member" : !verified ? isAr ? "أكّد بريدك أولاً" : "Confirm your email first" : !myCard ? isAr ? "أنشئ بطاقتك المهنية أولاً — الطلب يحمل اسمك" : "Create your card first — the request carries your name" : isAr ? "إضافة العضو إلى شبكتك" : "Add this member to your network",
										"data-testid": "network-connect",
										className: `inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-bold transition ${signedIn && verified && myCard ? "border-violet-400/50 bg-violet-500/10 text-violet-300 cursor-pointer hover:border-violet-300" : `${s.buttonSecondary} opacity-60 cursor-not-allowed`}`,
										children: [connecting === member.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-3 w-3 shrink-0 animate-spin",
											"aria-hidden": "true"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "أضف إلى شبكتي" : "Add to my network"]
									}),
									signedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void toggleFollowMember(member),
										disabled: followingUid === member.uid,
										className: isFollowing ? s.buttonPrimary : s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isFollowing ? isAr ? "متابَع" : "Following" : isAr ? "متابعة" : "Follow"]
									}) : null,
									!blocksDms ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											if (!signedIn) onOpenAccount();
											else onOpenMessage?.(member.uid);
										},
										"data-testid": "network-directory-message",
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "ماسنجر" : "Message"]
									}) : null,
									onOpenEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											if (!signedIn) onOpenAccount();
											else onOpenEmail(member.uid);
										},
										"data-testid": "network-directory-email",
										className: s.buttonSecondary,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
											className: "h-3 w-3 shrink-0 text-sky-400",
											"aria-hidden": "true"
										}), isAr ? "بريد" : "Email"]
									}) : null
								]
							}) : null
						]
					}, member.uid);
				})
			})
		]
	});
};
//#endregion
export { NetworkDirectorySection, NetworkDirectorySection as default };
