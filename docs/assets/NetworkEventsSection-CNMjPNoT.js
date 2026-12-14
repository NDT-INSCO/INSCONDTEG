const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/networkPlatformService-C53bBr1K.js","assets/index.esm-D2Q-HN6p.js","assets/rolldown-runtime-oLLnCvco.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/firestoreClientService-CVM1-C-i.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as Plus } from "./plus-CZjdWV3u.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { G as useOptionalSiteAccount, Mt as Users, Vn as Check, fn as MapPin, q as useTheme, xn as GraduationCap } from "./index-CcEURx7E.js";
import { b as networkSurface, i as ACADEMY_LINKABLE_COURSES, x as CalendarDays } from "./NetworkPortal-Bx_8E94x.js";
//#region src/components/network/NetworkEventsSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var EVENT_TYPES = [
	{
		id: "webinar",
		ar: "ندوة عبر الإنترنت",
		en: "Webinar"
	},
	{
		id: "workshop",
		ar: "ورشة تطبيقية",
		en: "Workshop"
	},
	{
		id: "conference",
		ar: "مؤتمر فني",
		en: "Conference"
	},
	{
		id: "seminar",
		ar: "سمينار تخصصي",
		en: "Seminar"
	},
	{
		id: "training",
		ar: "جلسة تدريبية",
		en: "Training Session"
	},
	{
		id: "career_fair",
		ar: "ملتقى توظيف",
		en: "Career Fair"
	},
	{
		id: "networking",
		ar: "تواصل مهني",
		en: "Networking Meetup"
	}
];
var NetworkEventsSection = ({ language, onOpenAccount, onOpenProfile, onOpenAcademy }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const account = useOptionalSiteAccount();
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const [events, setEvents] = (0, import_react.useState)([]);
	const [card, setCard] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [myRegs, setMyRegs] = (0, import_react.useState)({});
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [createOpen, setCreateOpen] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [eventType, setEventType] = (0, import_react.useState)("webinar");
	const [dateIso, setDateIso] = (0, import_react.useState)("");
	const [venueOrLink, setVenueOrLink] = (0, import_react.useState)("");
	const [capacity, setCapacity] = (0, import_react.useState)("120");
	const [speakers, setSpeakers] = (0, import_react.useState)("");
	const [description, setDescription] = (0, import_react.useState)("");
	const [academyCourseId, setAcademyCourseId] = (0, import_react.useState)("");
	const [creating, setCreating] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		let stopEvents;
		let stopCard;
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			stopEvents = api.subscribeCommunityEvents((list) => {
				if (!active) return;
				setEvents(list);
				setLoading(false);
			}, (err) => {
				if (!active) return;
				setError(err.message);
				setLoading(false);
			});
		}), __vite__mapDeps([0,1,2,3,4]));
		if (uid) __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stopCard = api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {});
		}), __vite__mapDeps([5,2,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,1,3,4]));
		return () => {
			active = false;
			stopEvents?.();
			stopCard?.();
		};
	}, [serviceReady, uid]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !uid || events.length === 0) return;
		let active = true;
		const unsubs = [];
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			for (const ev of events.slice(0, 20)) unsubs.push(api.subscribeEventRegistrations(ev.id, (regs) => {
				if (!active) return;
				const mine = regs.find((r) => r.uid === uid);
				setMyRegs((prev) => ({
					...prev,
					[ev.id]: mine?.status ?? "cancelled"
				}));
			}, () => {}));
		}), __vite__mapDeps([0,1,2,3,4]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [
		events,
		serviceReady,
		uid
	]);
	const createEvent = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !card || title.trim().length < 3 || description.trim().length < 5) return;
		setCreating(true);
		setError(null);
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]))).createCommunityEvent(user, {
				organizerName: card.displayName,
				organizerOrg: card.organizationName,
				eventType,
				title: title.trim(),
				description: description.trim(),
				speakers: speakers.split(/[,،\n]+/).map((v) => v.trim()).filter(Boolean),
				dateIso: dateIso.trim() || (/* @__PURE__ */ new Date()).toISOString().slice(0, 16),
				venueOrLink: venueOrLink.trim() || "Online / INSCO Live",
				capacity: Number.parseInt(capacity, 10) || 100,
				academyCourseId: academyCourseId || void 0
			});
			setTitle("");
			setDescription("");
			setVenueOrLink("");
			setSpeakers("");
			setDateIso("");
			setCreateOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setCreating(false);
		}
	}, [
		academyCourseId,
		account?.user,
		capacity,
		card,
		dateIso,
		description,
		eventType,
		speakers,
		title,
		venueOrLink
	]);
	const toggleRsvp = (0, import_react.useCallback)(async (ev) => {
		const user = account?.user;
		if (!user || !card) return;
		setBusyId(ev.id);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]));
			const currentlyRegistered = myRegs[ev.id] === "registered";
			await api.rsvpCommunityEvent(user, ev.id, card.displayName, !currentlyRegistered);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setBusyId(null);
		}
	}, [
		account?.user,
		card,
		myRegs
	]);
	const canOrganize = Boolean(uid && verified && card);
	const upcomingCount = (0, import_react.useMemo)(() => events.filter((e) => e.status === "upcoming").length, [events]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-section-events",
		className: "min-w-0 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `${s.card} p-3`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: `flex items-center gap-2 text-base font-bold ${s.heading}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
							className: "h-4 w-4 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), isAr ? "الفعاليات والندوات والورش" : "Engineering Events, Webinars & Workshops"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-0.5 text-[11px] ${s.subtext}`,
						children: isAr ? `فعاليات حية بسعة مسجلة وتأكيد حضور مباشر (${upcomingCount} قادمة).` : `Live engineering webinars, code seminars, and site workshops (${upcomingCount} upcoming).`
					})] }), canOrganize ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setCreateOpen((v) => !v),
						"data-testid": "network-event-create-toggle",
						className: s.buttonPrimary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), createOpen ? isAr ? "إلغاء" : "Cancel" : isAr ? "إضافة فعالية" : "Host an event"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => uid ? onOpenProfile() : onOpenAccount("signin"),
						className: s.buttonSecondary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), uid ? isAr ? "أنشئ بطاقتك لتنظيم فعالية" : "Complete profile to host" : isAr ? "سجّل الدخول لتنظيم فعالية" : "Sign in to host"]
					})]
				})
			}),
			createOpen && canOrganize ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: createEvent,
				className: `${s.card} space-y-2.5 p-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `text-xs font-bold ${s.heading}`,
						children: isAr ? "إنشاء فعالية هندسية جديدة" : "Create Engineering Event"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: eventType,
								onChange: (e) => setEventType(e.target.value),
								className: s.input,
								"aria-label": isAr ? "نوع الفعالية" : "Event type",
								children: EVENT_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: t.id,
									children: isAr ? t.ar : t.en
								}, t.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "datetime-local",
								value: dateIso,
								onChange: (e) => setDateIso(e.target.value),
								className: s.input,
								"aria-label": isAr ? "تاريخ الفعالية" : "Date & time"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 5e3,
								value: capacity,
								onChange: (e) => setCapacity(e.target.value),
								placeholder: isAr ? "السعة القصوى" : "Max capacity",
								className: s.input
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						maxLength: 180,
						required: true,
						placeholder: isAr ? "عنوان الندوة أو الورشة…" : "Event title…",
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: venueOrLink,
							onChange: (e) => setVenueOrLink(e.target.value),
							maxLength: 300,
							placeholder: isAr ? "المكان أو رابط الحضور…" : "Venue or online meeting link…",
							className: s.input
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: speakers,
							onChange: (e) => setSpeakers(e.target.value),
							placeholder: isAr ? "المتحدثون (مفصول بفاصلة)…" : "Speakers (comma separated)…",
							className: s.input
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: academyCourseId,
						onChange: (e) => setAcademyCourseId(e.target.value),
						className: s.input,
						"aria-label": isAr ? "ربط بدورة أكاديمية" : "Link Academy course",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "",
							children: isAr ? "ربط بدورة أكاديمية (اختياري)" : "Link Academy course (optional)"
						}), ACADEMY_LINKABLE_COURSES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: c.id,
							children: isAr ? c.ar : c.en
						}, c.id))]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: description,
						onChange: (e) => setDescription(e.target.value),
						rows: 3,
						maxLength: 2e3,
						required: true,
						placeholder: isAr ? "محاور الفعالية والجمهور المستهدف…" : "Agenda, topics covered, and target engineers…",
						className: `${s.input} resize-y`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: creating,
							className: s.buttonPrimary,
							children: [creating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-3.5 w-3.5 shrink-0 animate-spin",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "نشر الفعالية" : "Publish event"]
						})
					})
				]
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-rose-500/40 bg-rose-500/10 p-2 text-xs text-rose-400",
				children: error
			}) : null,
			!serviceReady || loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `${s.card} p-4 text-xs ${s.subtext}`,
				children: loading && serviceReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 shrink-0 animate-spin",
						"aria-hidden": "true"
					}), isAr ? "جارٍ تحميل الفعاليات…" : "Loading events…"]
				}) : isAr ? "سجل الفعاليات يتفعل مع قاعدة البيانات الحية." : "Live events require Firestore configuration."
			}) : events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-events-empty",
				className: `${s.card} p-6 text-center`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, {
						className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 text-xs font-bold ${s.heading}`,
						children: isAr ? "لا توجد فعاليات مجدولة حالياً" : "No scheduled events yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[11px] ${s.subtext}`,
						children: isAr ? "يمكن لأي مهندس أو مؤسسة مؤكدة إضافة ندوة تقنية أو ورشة فحص غير إتلافي هنا." : "Verified members and companies can organize workshops, webinars, or site clinics here."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: events.map((ev) => {
					const typeMeta = EVENT_TYPES.find((t) => t.id === ev.eventType);
					const registered = myRegs[ev.id] === "registered";
					const full = ev.attendeesCount >= ev.capacity && !registered;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						"data-testid": "network-event-card",
						className: `${s.card} flex flex-col justify-between p-3`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: s.chip,
											children: typeMeta ? isAr ? typeMeta.ar : typeMeta.en : ev.eventType
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: s.chip,
											children: ev.dateIso.replace("T", " ")
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: s.chip,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
													className: "me-1 inline h-3 w-3 shrink-0",
													"aria-hidden": "true"
												}),
												ev.attendeesCount,
												"/",
												ev.capacity
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: `text-sm font-bold ${s.heading}`,
									children: ev.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-[10px] ${s.subtext}`,
									children: [
										ev.organizerName,
										" · ",
										ev.organizerOrg
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `flex items-center gap-1 text-[10px] ${s.subtext}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
										className: "h-3 w-3 shrink-0 text-violet-400",
										"aria-hidden": "true"
									}), ev.venueOrLink]
								}),
								ev.speakers && ev.speakers.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-[10px] ${s.subtext}`,
									children: [isAr ? "المتحدثون: " : "Speakers: ", ev.speakers.join(" · ")]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `whitespace-pre-wrap text-[11px] leading-relaxed ${s.subtext}`,
									children: ev.description
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2 ${s.divider}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: canOrganize ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: busyId === ev.id || full || ev.status !== "upcoming",
									onClick: () => void toggleRsvp(ev),
									"data-testid": "network-event-rsvp",
									className: registered ? s.buttonSecondary : s.buttonPrimary,
									children: [busyId === ev.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-3.5 w-3.5 shrink-0 animate-spin",
										"aria-hidden": "true"
									}) : registered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
										className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
										"aria-hidden": "true"
									}) : null, registered ? isAr ? "مسجَّل — إلغاء الحضور" : "Registered — Cancel" : full ? isAr ? "اكتمل العدد" : "Full capacity" : isAr ? "تأكيد الحضور" : "Register RSVP"]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => uid ? onOpenProfile() : onOpenAccount("signin"),
									className: s.buttonSecondary,
									children: uid ? isAr ? "أكمل بطاقتك للتسجيل" : "Complete profile to RSVP" : isAr ? "سجّل الدخول للتسجيل" : "Sign in to RSVP"
								})
							}), ev.academyCourseId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAcademy,
								className: "inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 hover:underline cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "مادة الأكاديمية المرتبطة" : "Related Academy lesson"]
							}) : null]
						})]
					}, ev.id);
				})
			})
		]
	});
};
//#endregion
export { NetworkEventsSection, NetworkEventsSection as default };
