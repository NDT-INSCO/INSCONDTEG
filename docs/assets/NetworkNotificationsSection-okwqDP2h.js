const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/networkPlatformService-C53bBr1K.js","assets/index.esm-D2Q-HN6p.js","assets/rolldown-runtime-oLLnCvco.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { T as require_react, o as require_jsx_runtime } from "./academy-academic-gei_EsxR.js";
import { Lt as useTheme } from "./academy-experiments-CsOE8Mh1.js";
import { F as __vitePreload, Y as LoaderCircle } from "./academy-rt-labs-BcaWQK_k.js";
import { z as Bell } from "./academy-virtuallab-KmUHJQAH.js";
import { t as CheckCheck } from "./check-check-B_lY2L_z.js";
import { t as CircleAlert } from "./circle-alert-I6hKoyWe.js";
import { t as SlidersHorizontal } from "./sliders-horizontal-C_WYtKfP.js";
import { u as isNetworkSectionId, z as useOptionalSiteAccount } from "./index-vdxpwKJz.js";
import { b as networkSurface } from "./NetworkPortal-jC4cXUZ8.js";
//#region src/components/network/NetworkNotificationsSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var PREF_LABELS = [
	{
		key: "connections",
		ar: "طلبات الاتصال والمتابعة",
		en: "Connections & followers"
	},
	{
		key: "comments",
		ar: "التعليقات والردود والإجابات",
		en: "Comments, replies & Q&A answers"
	},
	{
		key: "groups",
		ar: "نشاط المجموعات الهندسية",
		en: "Engineering groups activity"
	},
	{
		key: "jobs",
		ar: "تحديثات الوظائف وطلبات التقديم",
		en: "Jobs & application updates"
	},
	{
		key: "messages",
		ar: "الرسائل المباشرة الجديدة",
		en: "Incoming direct messages"
	},
	{
		key: "events",
		ar: "الفعاليات وتذكير الحضور",
		en: "Events & registration updates"
	},
	{
		key: "academy",
		ar: "ربط الأكاديمية والتوصيات",
		en: "Academy course links & updates"
	},
	{
		key: "weeklyDigest",
		ar: "ملخص أسبوعي لأهم النقاشات",
		en: "Weekly technical digest"
	}
];
var NetworkNotificationsSection = ({ language, onOpenAccount, onOpenSection }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const account = useOptionalSiteAccount();
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const [items, setItems] = (0, import_react.useState)([]);
	const [prefs, setPrefs] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [savingPrefs, setSavingPrefs] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !uid) {
			setLoading(false);
			return;
		}
		let active = true;
		const unsubs = [];
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeMyNotifications(uid, (list) => {
				if (!active) return;
				setItems(list);
				setLoading(false);
			}, () => {
				if (active) setLoading(false);
			}));
			unsubs.push(api.subscribeNotificationPrefs(uid, (next) => {
				if (active) setPrefs(next);
			}, () => {}));
		}), __vite__mapDeps([0,1,2,3,4]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [serviceReady, uid]);
	const markRead = (0, import_react.useCallback)(async (notif) => {
		const api = await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]));
		if (!notif.isRead) await api.markNotificationRead(notif.id, true).catch(() => {});
		if (notif.linkSection && isNetworkSectionId(notif.linkSection)) onOpenSection(notif.linkSection, notif.linkEntryId);
	}, [onOpenSection]);
	const markAllRead = (0, import_react.useCallback)(async () => {
		await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]))).markAllNotificationsRead(items).catch(() => {});
	}, [items]);
	const togglePref = (0, import_react.useCallback)(async (key) => {
		const user = account?.user;
		if (!user || !prefs) return;
		setSavingPrefs(true);
		try {
			const next = {
				connections: prefs.connections,
				comments: prefs.comments,
				groups: prefs.groups,
				jobs: prefs.jobs,
				messages: prefs.messages,
				events: prefs.events,
				academy: prefs.academy,
				weeklyDigest: prefs.weeklyDigest,
				[key]: !prefs[key]
			};
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]))).saveNotificationPrefs(user, next);
		} finally {
			setSavingPrefs(false);
		}
	}, [account?.user, prefs]);
	const unreadCount = items.filter((i) => !i.isRead).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-section-notifications",
		className: "min-w-0 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${s.card} flex flex-wrap items-center justify-between gap-2 p-3`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: `flex items-center gap-2 text-base font-bold ${s.heading}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
					className: "h-4 w-4 shrink-0 text-violet-400",
					"aria-hidden": "true"
				}), isAr ? "الإشعارات والتنبيهات المهنية" : "Notifications & Activity Alerts"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-0.5 text-[11px] ${s.subtext}`,
				children: isAr ? `${unreadCount} غير مقروءة — تحكّم كامل في قنوات التنبيه.` : `${unreadCount} unread — live alerts with full preference controls.`
			})] }), uid && unreadCount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => void markAllRead(),
				className: s.buttonSecondary,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckCheck, {
					className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
					"aria-hidden": "true"
				}), isAr ? "تحديد الكل كمقروء" : "Mark all read"]
			}) : null]
		}), !serviceReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${s.card} p-4 text-xs ${s.subtext}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					className: "mb-1 inline h-4 w-4 shrink-0 text-amber-400",
					"aria-hidden": "true"
				}),
				" ",
				isAr ? "الإشعارات متاحة عند تفعيل قاعدة البيانات." : "Notifications require active database configuration."
			]
		}) : !uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `${s.card} p-4`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `text-xs ${s.subtext}`,
				children: isAr ? "سجّل الدخول لعرض إشعاراتك وضبط تفضيلات التنبيه." : "Sign in to view your notifications and manage preferences."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => onOpenAccount("signin"),
				className: `${s.buttonPrimary} mt-2.5`,
				children: isAr ? "تسجيل الدخول" : "Sign in"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `${s.card} p-3`,
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: `flex items-center gap-2 text-xs ${s.subtext}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 shrink-0 animate-spin",
						"aria-hidden": "true"
					}), isAr ? "جارٍ تحميل الإشعارات…" : "Loading notifications…"]
				}) : items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-notifications-empty",
					className: "py-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {
							className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-2 text-xs font-bold ${s.heading}`,
							children: isAr ? "لا توجد إشعارات حالياً" : "No notifications yet"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-[11px] ${s.subtext}`,
							children: isAr ? "ستظهر هنا إشعارات التعليقات وطلبات العمل والاتصال والرسائل فوراً." : "Comments, job application updates, connections, and DMs appear here in real time."
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-2",
					children: items.map((notif) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void markRead(notif),
						className: `w-full rounded-lg border p-2.5 text-start transition cursor-pointer ${notif.isRead ? s.subCard : "border-violet-500/50 bg-violet-500/10"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-xs font-bold ${s.heading}`,
								children: notif.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: s.chip,
								children: notif.category
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-1 text-[11px] ${s.subtext}`,
							children: notif.body
						})]
					}) }, notif.id))
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: `${s.card} space-y-2 p-3`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {
						className: "h-3.5 w-3.5 shrink-0 text-violet-400",
						"aria-hidden": "true"
					}), isAr ? "إعدادات الإشعارات" : "Notification preferences"]
				}), prefs ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-1.5",
					children: PREF_LABELS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: `${s.subCard} flex cursor-pointer items-center justify-between gap-2 px-2.5 py-2`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-[11px] ${s.heading}`,
							children: isAr ? item.ar : item.en
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							disabled: savingPrefs,
							checked: Boolean(prefs[item.key]),
							onChange: () => void togglePref(item.key),
							className: "h-3.5 w-3.5 accent-violet-500"
						})]
					}, item.key))
				}) : null]
			})]
		})]
	});
};
//#endregion
export { NetworkNotificationsSection, NetworkNotificationsSection as default };
