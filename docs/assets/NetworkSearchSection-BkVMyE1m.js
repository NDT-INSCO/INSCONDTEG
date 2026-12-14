const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firestoreClientService-CVM1-C-i.js","assets/rolldown-runtime-oLLnCvco.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/communityGroupsService-DCthuGVS.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as Briefcase } from "./briefcase-Dv_sjYzX.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { G as useOptionalSiteAccount, Jn as BookOpen, Kt as Search, Mt as Users, Nt as UserRound, Un as Building2, q as useTheme } from "./index-CcEURx7E.js";
import { b as networkSurface, o as NDT_METHOD_TAXONOMY, x as CalendarDays } from "./NetworkPortal-Bx_8E94x.js";
//#region src/components/network/NetworkSearchSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NetworkSearchSection = ({ language, onOpenSection }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const serviceReady = useOptionalSiteAccount()?.available ?? false;
	const [queryText, setQueryText] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("all");
	const [methodChip, setMethodChip] = (0, import_react.useState)("ALL");
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [people, setPeople] = (0, import_react.useState)([]);
	const [companies, setCompanies] = (0, import_react.useState)([]);
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [groups, setGroups] = (0, import_react.useState)([]);
	const [jobs, setJobs] = (0, import_react.useState)([]);
	const [events, setEvents] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		const unsubs = [];
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityWorkspaces(false, (list) => active && setPeople(list), () => {}));
			unsubs.push(api.subscribeCommunityPosts(false, (list) => {
				if (!active) return;
				setPosts(list);
				setLoading(false);
			}, () => active && setLoading(false)));
			unsubs.push(api.subscribeCommunityOpportunities((list) => active && setJobs(list), () => {}));
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		__vitePreload(() => import("./communityGroupsService-DCthuGVS.js").then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityGroups((list) => active && setGroups(list), () => {}));
		}), __vite__mapDeps([25,22,1,23]));
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityCompanies((list) => active && setCompanies(list), () => {}));
			unsubs.push(api.subscribeCommunityEvents((list) => active && setEvents(list), () => {}));
		}), __vite__mapDeps([26,22,1,23,24]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [serviceReady]);
	const needle = queryText.trim().toLowerCase();
	const methodMatch = (hay) => methodChip === "ALL" || hay.toUpperCase().includes(methodChip);
	const filteredPeople = (0, import_react.useMemo)(() => people.filter((p) => {
		const hay = `${p.displayName} ${p.headline ?? ""} ${p.organizationName} ${p.specialtyTrades} ${p.city ?? ""}`;
		if (!methodMatch(hay)) return false;
		return !needle || hay.toLowerCase().includes(needle);
	}), [
		people,
		needle,
		methodChip
	]);
	const filteredCompanies = (0, import_react.useMemo)(() => companies.filter((c) => {
		const hay = `${c.name} ${c.nameAr ?? ""} ${c.industry} ${c.description} ${c.services.join(" ")}`;
		if (!methodMatch(hay)) return false;
		return !needle || hay.toLowerCase().includes(needle);
	}), [
		companies,
		needle,
		methodChip
	]);
	const filteredPosts = (0, import_react.useMemo)(() => posts.filter((p) => {
		if (methodChip !== "ALL" && p.ndtMethod !== methodChip) return false;
		const hay = `${p.title} ${p.body} ${p.authorName} ${(p.tags ?? []).join(" ")}`;
		return !needle || hay.toLowerCase().includes(needle);
	}), [
		posts,
		needle,
		methodChip
	]);
	const filteredArticles = (0, import_react.useMemo)(() => filteredPosts.filter((p) => p.categoryTag === "article" || p.categoryTag === "case_study" || p.postFormat === "article"), [filteredPosts]);
	const filteredGroups = (0, import_react.useMemo)(() => groups.filter((g) => {
		const hay = `${g.name} ${g.description} ${g.ownerName}`;
		if (!methodMatch(hay)) return false;
		return !needle || hay.toLowerCase().includes(needle);
	}), [
		groups,
		needle,
		methodChip
	]);
	const filteredJobs = (0, import_react.useMemo)(() => jobs.filter((j) => {
		const hay = `${j.title} ${j.location} ${j.authorOrg} ${j.requirements} ${j.methods.join(" ")}`;
		if (!methodMatch(hay)) return false;
		return !needle || hay.toLowerCase().includes(needle);
	}), [
		jobs,
		needle,
		methodChip
	]);
	const filteredEvents = (0, import_react.useMemo)(() => events.filter((ev) => {
		const hay = `${ev.title} ${ev.description} ${ev.organizerOrg} ${ev.venueOrLink}`;
		if (!methodMatch(hay)) return false;
		return !needle || hay.toLowerCase().includes(needle);
	}), [
		events,
		needle,
		methodChip
	]);
	const categories = [
		{
			id: "all",
			ar: "الكل",
			en: "All",
			count: filteredPeople.length + filteredCompanies.length + filteredPosts.length + filteredGroups.length + filteredJobs.length + filteredEvents.length
		},
		{
			id: "people",
			ar: "الخبراء",
			en: "People",
			count: filteredPeople.length
		},
		{
			id: "companies",
			ar: "المؤسسات",
			en: "Companies",
			count: filteredCompanies.length
		},
		{
			id: "posts",
			ar: "المنشورات",
			en: "Posts",
			count: filteredPosts.length
		},
		{
			id: "articles",
			ar: "المقالات",
			en: "Articles",
			count: filteredArticles.length
		},
		{
			id: "groups",
			ar: "المجموعات",
			en: "Groups",
			count: filteredGroups.length
		},
		{
			id: "jobs",
			ar: "الفرص",
			en: "Jobs",
			count: filteredJobs.length
		},
		{
			id: "events",
			ar: "الفعاليات",
			en: "Events",
			count: filteredEvents.length
		}
	];
	const show = (cat) => category === "all" || category === cat;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-section-search",
		className: "min-w-0 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${s.card} space-y-2.5 p-3`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: `flex items-center gap-2 text-base font-bold ${s.heading}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
						className: "h-4 w-4 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}), isAr ? "البحث الموحّد في مجتمع إنسكو" : "Unified INSCO Network Search"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: queryText,
					onChange: (e) => setQueryText(e.target.value),
					"aria-label": isAr ? "ابحث في جميع أقسام الشبكة" : "Search across all network entities",
					placeholder: isAr ? "ابحث عن مهندس، شركة، طريقة فحص (PAUT, RT, UT)، وظيفة، أو فعالية…" : "Search engineers, companies, NDT methods (PAUT, RT, UT), jobs, or events…",
					className: s.input
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-1.5",
					children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCategory(c.id),
						className: `rounded-lg px-2.5 py-1 text-[10px] font-bold transition cursor-pointer ${category === c.id ? s.navActive : s.navInactive}`,
						children: [
							isAr ? c.ar : c.en,
							" (",
							c.count,
							")"
						]
					}, c.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMethodChip("ALL"),
						className: `rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${methodChip === "ALL" ? s.navActive : s.chip}`,
						children: isAr ? "كل الطرق" : "All NDT"
					}), NDT_METHOD_TAXONOMY.filter((m) => m.id !== "GENERAL").map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setMethodChip(m.id),
						className: `rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${methodChip === m.id ? s.navActive : s.chip}`,
						children: m.code
					}, m.id))]
				})
			]
		}), !serviceReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${s.card} p-4 text-xs ${s.subtext}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					className: "mb-1 inline h-4 w-4 shrink-0 text-amber-400",
					"aria-hidden": "true"
				}),
				" ",
				isAr ? "البحث المباشر يعمل عند تفعيل اتصال قاعدة البيانات." : "Live cross-entity search requires database setup."
			]
		}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: `flex items-center gap-2 p-4 text-xs ${s.subtext}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "h-4 w-4 shrink-0 animate-spin",
				"aria-hidden": "true"
			}), isAr ? "جارٍ فهرسة السجلات الحية…" : "Indexing live community records…"]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [
				show("people") && filteredPeople.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "المهندسون والخبراء" : "People & Experts",
					surface: s,
					children: filteredPeople.slice(0, 8).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("people", p.uid),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: p.displayName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: [
								p.headline || p.organizationName,
								" · ",
								p.specialtyTrades
							]
						})]
					}, p.uid))
				}) : null,
				show("companies") && filteredCompanies.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "المؤسسات والشركات" : "Companies & Organisations",
					surface: s,
					children: filteredCompanies.slice(0, 8).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("companies", c.id),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: isAr && c.nameAr ? c.nameAr : c.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: [
								c.industry,
								" · ",
								c.headquarters ?? ""
							]
						})]
					}, c.id))
				}) : null,
				show("posts") && filteredPosts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "المنشورات والنقاشات" : "Posts & Q&A",
					surface: s,
					children: filteredPosts.slice(0, 8).map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("feed", post.id),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: post.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: [
								post.authorName,
								" · ",
								post.ndtMethod
							]
						})]
					}, post.id))
				}) : null,
				show("articles") && filteredArticles.length > 0 && category === "articles" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "المقالات ودراسات الحالة" : "Articles & Case Studies",
					surface: s,
					children: filteredArticles.slice(0, 8).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("articles", a.id),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: a.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: [
								a.authorName,
								" · ",
								a.ndtMethod
							]
						})]
					}, a.id))
				}) : null,
				show("groups") && filteredGroups.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "المجموعات الهندسية" : "Engineering Groups",
					surface: s,
					children: filteredGroups.slice(0, 8).map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("groups", g.id),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: g.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: g.description
						})]
					}, g.id))
				}) : null,
				show("jobs") && filteredJobs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Briefcase, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "الوظائف والفرص" : "Jobs & Opportunities",
					surface: s,
					children: filteredJobs.slice(0, 8).map((j) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("jobs", j.id),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: j.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: [
								j.authorOrg,
								" · ",
								j.location
							]
						})]
					}, j.id))
				}) : null,
				show("events") && filteredEvents.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultBlock, {
					icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}),
					title: isAr ? "الفعاليات" : "Events",
					surface: s,
					children: filteredEvents.slice(0, 8).map((ev) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenSection("events", ev.id),
						className: `${s.subCard} w-full p-2 text-start transition cursor-pointer hover:border-violet-400`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs font-bold ${s.heading}`,
							children: ev.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: `text-[10px] ${s.subtext}`,
							children: [
								ev.organizerOrg,
								" · ",
								ev.dateIso
							]
						})]
					}, ev.id))
				}) : null
			]
		})]
	});
};
var ResultBlock = ({ icon, title, surface, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: `${surface.card} space-y-2 p-3`,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
		className: `flex items-center gap-1.5 text-xs font-bold ${surface.heading}`,
		children: [icon, title]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid gap-2 sm:grid-cols-2",
		children
	})]
});
//#endregion
export { NetworkSearchSection, NetworkSearchSection as default };
