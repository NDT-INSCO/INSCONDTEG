const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firestoreClientService-DWH5hggZ.js","assets/rolldown-runtime-oLLnCvco.js","assets/index-CFq37_xo.js","assets/academy-academic-gei_EsxR.js","assets/academy-experiments-CsOE8Mh1.js","assets/academy-rt-labs-V_d3eA7I.js","assets/academy-virtuallab-Clh3ovt0.js","assets/publicUrl-Caz80cHM.js","assets/academy-curriculum-3_bKun-w.js","assets/academy-library-B2ClOxTU.js","assets/index-BCuQaGjs.css","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { T as require_react, m as GraduationCap, o as require_jsx_runtime } from "./academy-academic-gei_EsxR.js";
import { Kt as Sparkles, Lt as useTheme, yn as BookOpen } from "./academy-experiments-CsOE8Mh1.js";
import { F as __vitePreload, Y as LoaderCircle } from "./academy-rt-labs-V_d3eA7I.js";
import { t as CircleAlert } from "./circle-alert-I6hKoyWe.js";
import { t as Heart } from "./heart-DUgCcO90.js";
import { N as runCommunityAssist, Pt as ExternalLink, g as MarkdownCanvasRenderer, ht as Send, yt as PenLine, z as useOptionalSiteAccount } from "./index-CFq37_xo.js";
import { b as networkSurface, i as ACADEMY_LINKABLE_COURSES, o as NDT_METHOD_TAXONOMY, t as AiGeneratedBadge } from "./NetworkPortal-Cqy4MdJC.js";
//#region src/components/network/NetworkArticlesSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NetworkArticlesSection = ({ language, onOpenAccount, onOpenProfile, onOpenAcademy }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const account = useOptionalSiteAccount();
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [card, setCard] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [methodFilter, setMethodFilter] = (0, import_react.useState)("ALL");
	const [search, setSearch] = (0, import_react.useState)("");
	const [composerOpen, setComposerOpen] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [ndtMethod, setNdtMethod] = (0, import_react.useState)("PAUT");
	const [kind, setKind] = (0, import_react.useState)("article");
	const [academyCourseId, setAcademyCourseId] = (0, import_react.useState)("");
	const [linkUrl, setLinkUrl] = (0, import_react.useState)("");
	const [tagsText, setTagsText] = (0, import_react.useState)("");
	const [aiAssisted, setAiAssisted] = (0, import_react.useState)(false);
	const [aiLoading, setAiLoading] = (0, import_react.useState)(false);
	const [aiError, setAiError] = (0, import_react.useState)(null);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [submitError, setSubmitError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		let stopPosts;
		let stopCard;
		__vitePreload(() => import("./firestoreClientService-DWH5hggZ.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stopPosts = api.subscribeCommunityPosts(false, (list) => {
				if (!active) return;
				setPosts(list);
				setLoading(false);
			}, () => {
				if (active) setLoading(false);
			});
			if (uid) stopCard = api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {});
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]));
		return () => {
			active = false;
			stopPosts?.();
			stopCard?.();
		};
	}, [serviceReady, uid]);
	const articles = (0, import_react.useMemo)(() => {
		const q = search.trim().toLowerCase();
		return posts.filter((p) => {
			if (!(p.categoryTag === "article" || p.categoryTag === "case_study" || p.postFormat === "article" || p.postFormat === "case_study" || p.postType === "technical_case")) return false;
			if (methodFilter !== "ALL" && p.ndtMethod !== methodFilter) return false;
			if (!q) return true;
			return `${p.title} ${p.body} ${p.authorName} ${(p.tags ?? []).join(" ")}`.toLowerCase().includes(q);
		});
	}, [
		posts,
		methodFilter,
		search
	]);
	const runAiHelper = (0, import_react.useCallback)(async (action) => {
		const seed = body.trim() || title.trim();
		if (seed.length < 3) return;
		setAiLoading(true);
		setAiError(null);
		try {
			const res = await runCommunityAssist({
				action,
				language: isAr ? "ar" : "en",
				ndtMethod,
				title: title.trim() || void 0,
				body: seed
			});
			const generated = (res.body ?? res.reply ?? "").trim();
			if (action === "draft_from_topic") {
				if (!title.trim() && res.title) setTitle(res.title.slice(0, 180));
				setBody(generated.slice(0, 3e3));
			} else if (action === "enhance_post") setBody(generated.slice(0, 3e3));
			else setBody((prev) => `${prev.trim()}\n\n---\n${generated}`.slice(0, 3e3));
			setAiAssisted(true);
		} catch (err) {
			setAiError(err instanceof Error ? err.message : String(err));
		} finally {
			setAiLoading(false);
		}
	}, [
		body,
		isAr,
		ndtMethod,
		title
	]);
	const publishArticle = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !card || title.trim().length < 3 || body.trim().length < 5) return;
		setSubmitting(true);
		setSubmitError(null);
		try {
			const api = await __vitePreload(() => import("./firestoreClientService-DWH5hggZ.js").then((n) => n.v), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13]));
			const course = ACADEMY_LINKABLE_COURSES.find((c) => c.id === academyCourseId);
			const tags = tagsText.split(/[,،#\n]+/).map((t) => t.trim()).filter(Boolean).slice(0, 6);
			await api.createCommunityPost(user, {
				authorName: card.displayName,
				authorOrg: card.organizationName,
				...card.headline ? { authorHeadline: card.headline } : {},
				...card.companyCode ? { authorCompanyCode: card.companyCode } : {},
				postType: "technical_case",
				categoryTag: kind,
				ndtMethod,
				title: title.trim(),
				body: body.trim(),
				tags,
				...linkUrl.trim().startsWith("https://") ? { linkUrl: linkUrl.trim() } : {},
				...course ? {
					academyCourseId: course.id,
					academyCourseTitle: isAr ? course.ar : course.en
				} : {},
				isAiAssisted: aiAssisted,
				visibility: "public",
				isPinnedAnnouncement: false
			});
			setTitle("");
			setBody("");
			setLinkUrl("");
			setTagsText("");
			setAcademyCourseId("");
			setAiAssisted(false);
			setComposerOpen(false);
		} catch (err) {
			setSubmitError(err instanceof Error ? err.message : String(err));
		} finally {
			setSubmitting(false);
		}
	}, [
		academyCourseId,
		account?.user,
		aiAssisted,
		body,
		card,
		isAr,
		kind,
		linkUrl,
		ndtMethod,
		tagsText,
		title
	]);
	const canPublish = Boolean(uid && verified && card);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-section-articles",
		className: "min-w-0 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-3`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: `flex items-center gap-2 text-base font-bold ${s.heading}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								className: "h-4 w-4 shrink-0 text-violet-400",
								"aria-hidden": "true"
							}), isAr ? "المقالات الفنية ودراسات الحالة" : "Technical Articles & Case Studies"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-0.5 text-[11px] ${s.subtext}`,
							children: isAr ? "شروح ميدانية ومراجعات أكواد الفحص غير الإتلافي مرتبطة بدورات الأكاديمية." : "Field notes, NDT code interpretations, and failure case studies linked with INSCO Academy."
						})]
					}), canPublish ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setComposerOpen((v) => !v),
						"data-testid": "network-article-compose-toggle",
						className: s.buttonPrimary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), composerOpen ? isAr ? "إغلاق المحرر" : "Close editor" : isAr ? "كتابة مقال فني" : "Write technical article"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => uid ? onOpenProfile() : onOpenAccount("signin"),
						className: s.buttonSecondary,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), uid ? isAr ? "أكمل بطاقتك للكتابة" : "Complete profile to write" : isAr ? "سجّل الدخول للكتابة" : "Sign in to write"]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex min-w-0 flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: search,
						onChange: (e) => setSearch(e.target.value),
						"aria-label": isAr ? "بحث في المقالات" : "Search articles",
						placeholder: isAr ? "ابحث بالعنوان أو الكود أو الكاتب…" : "Search title, code, or author…",
						className: `${s.input} sm:max-w-xs`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: methodFilter,
						onChange: (e) => setMethodFilter(e.target.value),
						"aria-label": isAr ? "تصفية بالتخصص" : "Filter by NDT method",
						className: `${s.input} sm:w-48`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "ALL",
							children: isAr ? "كل تخصصات NDT" : "All NDT methods"
						}), NDT_METHOD_TAXONOMY.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: m.id,
							children: isAr ? m.ar : m.en
						}, m.id))]
					})]
				})]
			}),
			composerOpen && canPublish ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: publishArticle,
				className: `${s.card} space-y-2.5 p-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `text-xs font-bold ${s.heading}`,
							children: isAr ? "محرر المقالات ودراسات الحالة" : "Article & Case Study Editor"
						}), aiAssisted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
							language,
							isLight
						}) : null]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: kind,
								onChange: (e) => setKind(e.target.value),
								className: s.input,
								"aria-label": isAr ? "التصنيف" : "Category",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "article",
									children: isAr ? "مقال فني" : "Technical Article"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "case_study",
									children: isAr ? "دراسة حالة ميدانية" : "Field Case Study"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: ndtMethod,
								onChange: (e) => setNdtMethod(e.target.value),
								className: s.input,
								"aria-label": isAr ? "طريقة الفحص" : "NDT Method",
								children: NDT_METHOD_TAXONOMY.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: m.id,
									children: isAr ? m.ar : m.en
								}, m.id))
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
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						maxLength: 180,
						required: true,
						placeholder: isAr ? "عنوان المقال أو دراسة الحالة…" : "Article or case study title…",
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: body,
						onChange: (e) => setBody(e.target.value),
						rows: 5,
						maxLength: 3e3,
						required: true,
						placeholder: isAr ? "اكتب التحليل الهندسي، خطوات المعايرة، الكود المرجعي، والنتائج…" : "Write the engineering analysis, calibration setup, reference code, and findings…",
						className: `${s.input} resize-y`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: tagsText,
							onChange: (e) => setTagsText(e.target.value),
							placeholder: isAr ? "وسوم: ASME-V, PAUT, P91" : "Tags: ASME-V, PAUT, P91",
							className: s.input
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: linkUrl,
							onChange: (e) => setLinkUrl(e.target.value),
							placeholder: "https://... (optional technical reference)",
							className: s.input
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.subCard} flex flex-wrap items-center gap-1.5 p-2`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-[10px] font-bold text-fuchsia-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "مساعد INSCO للكتابة:" : "INSCO Community AI:"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: aiLoading || title.trim().length < 3 && body.trim().length < 3,
								onClick: () => void runAiHelper("draft_from_topic"),
								className: s.buttonSecondary,
								children: [aiLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : null, isAr ? "صياغة مسودة" : "Draft article"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: aiLoading || body.trim().length < 5,
								onClick: () => void runAiHelper("enhance_post"),
								className: s.buttonSecondary,
								children: isAr ? "تحسين الأسلوب" : "Enhance clarity"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: aiLoading || body.trim().length < 5,
								onClick: () => void runAiHelper("code_check"),
								className: s.buttonSecondary,
								children: isAr ? "فحص مرجعي للكود" : "Code & technical check"
							}),
							aiError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] text-rose-400",
								children: aiError
							}) : null
						]
					}),
					submitError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] text-rose-400",
						children: submitError
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || title.trim().length < 3 || body.trim().length < 5,
							className: s.buttonPrimary,
							children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-3.5 w-3.5 shrink-0 animate-spin",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "نشر المقال" : "Publish article"]
						})
					})
				]
			}) : null,
			!serviceReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-4 text-xs ${s.subtext}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						className: "mb-1 inline h-4 w-4 shrink-0 text-amber-400",
						"aria-hidden": "true"
					}),
					" ",
					isAr ? "المقالات متاحة عند تفعيل اتصال قاعدة البيانات." : "Articles require active database configuration."
				]
			}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: `flex items-center gap-2 p-4 text-xs ${s.subtext}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "h-4 w-4 shrink-0 animate-spin",
					"aria-hidden": "true"
				}), isAr ? "جارٍ تحميل المقالات…" : "Loading articles…"]
			}) : articles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-articles-empty",
				className: `${s.card} p-6 text-center`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
						className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 text-xs font-bold ${s.heading}`,
						children: isAr ? "لا توجد مقالات منشورة مطابقة للبحث بعد" : "No published articles match this filter yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[11px] ${s.subtext}`,
						children: isAr ? "كن أول من يوثق دراسة حالة أو شرحاً هندسياً حقيقياً لمجتمع إنسكو." : "Be the first member to publish a technical case study or code guide."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-3 md:grid-cols-2",
				children: articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					"data-testid": "network-article-card",
					className: `${s.card} flex flex-col justify-between p-3`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: s.chip,
										children: article.ndtMethod
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: s.chip,
										children: article.categoryTag === "case_study" ? isAr ? "دراسة حالة" : "Case Study" : isAr ? "مقال فني" : "Article"
									}),
									article.isAiAssisted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
										language,
										isLight
									}) : null
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: `text-sm font-bold leading-snug ${s.heading}`,
								children: article.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `text-[10px] ${s.subtext}`,
								children: [
									article.authorName,
									" · ",
									article.authorOrg
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `text-[11px] leading-relaxed ${s.subtext}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
									content: article.body,
									isAr
								})
							}),
							article.tags && article.tags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1 pt-1",
								children: article.tags.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: s.chip,
									children: ["#", t]
								}, t))
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2 ${s.divider}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-[10px]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `inline-flex items-center gap-1 ${s.subtext}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
									className: "h-3 w-3 shrink-0 text-rose-400",
									"aria-hidden": "true"
								}), article.likesCount]
							}), article.academyCourseId ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAcademy,
								className: "inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-400 cursor-pointer hover:border-amber-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), article.academyCourseTitle || (isAr ? "دورة الأكاديمية" : "Academy course")]
							}) : null]
						}), article.linkUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: article.linkUrl,
							target: "_blank",
							rel: "noopener noreferrer nofollow",
							className: "inline-flex items-center gap-1 text-[10px] font-bold text-violet-400 hover:underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								className: "h-3 w-3 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "مرجع" : "Reference"]
						}) : null]
					})]
				}, article.id))
			})
		]
	});
};
//#endregion
export { NetworkArticlesSection, NetworkArticlesSection as default };
