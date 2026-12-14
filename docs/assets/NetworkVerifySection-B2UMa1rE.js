const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/firestoreClientService-CVM1-C-i.js","assets/rolldown-runtime-oLLnCvco.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/networkPlatformService-C53bBr1K.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as CircleAlert } from "./circle-alert-BqP2ljBW.js";
import { t as Flag } from "./flag-QznPmX9a.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as ShieldCheck } from "./shield-check-BseoenC-.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { G as useOptionalSiteAccount, Gt as Send, Ot as X, Un as Building2, Vn as Check, q as useTheme } from "./index-CcEURx7E.js";
import { C as isVerifiedAdminUser } from "./firestoreClientService-CVM1-C-i.js";
import { S as BadgeCheck, b as networkSurface, r as VerificationTrackBadges } from "./NetworkPortal-Bx_8E94x.js";
//#region src/components/network/NetworkVerifySection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NetworkVerifySection = ({ language, onOpenAccount, onOpenProfile }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const account = useOptionalSiteAccount();
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verifiedEmail = account?.verified ?? false;
	const isAdmin = isVerifiedAdminUser(account?.user ?? null);
	const [card, setCard] = (0, import_react.useState)(null);
	const [companies, setCompanies] = (0, import_react.useState)([]);
	const [myRequests, setMyRequests] = (0, import_react.useState)([]);
	const [adminRequests, setAdminRequests] = (0, import_react.useState)([]);
	const [adminReports, setAdminReports] = (0, import_react.useState)([]);
	const [track, setTrack] = (0, import_react.useState)("identity");
	const [subjectTitle, setSubjectTitle] = (0, import_react.useState)("");
	const [issuerOrCompany, setIssuerOrCompany] = (0, import_react.useState)("");
	const [companyId, setCompanyId] = (0, import_react.useState)("");
	const [evidenceNote, setEvidenceNote] = (0, import_react.useState)("");
	const [evidenceUrl, setEvidenceUrl] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [submittedOk, setSubmittedOk] = (0, import_react.useState)(false);
	const [reportTargetTitle, setReportTargetTitle] = (0, import_react.useState)("");
	const [reportReason, setReportReason] = (0, import_react.useState)("");
	const [reportOk, setReportOk] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!serviceReady) return;
		let active = true;
		const unsubs = [];
		if (uid) __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {}));
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24]));
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityCompanies((list) => active && setCompanies(list), () => {}));
			if (uid) unsubs.push(api.subscribeMyVerifications(uid, (rows) => active && setMyRequests(rows), () => {}));
			if (isAdmin) {
				unsubs.push(api.subscribeAllVerificationsAdmin((rows) => active && setAdminRequests(rows), () => {}));
				unsubs.push(api.subscribeModerationReportsAdmin((rows) => active && setAdminReports(rows), () => {}));
			}
		}), __vite__mapDeps([25,22,1,23,24]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [
		isAdmin,
		serviceReady,
		uid
	]);
	const submitRequest = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !card || subjectTitle.trim().length < 3 || evidenceNote.trim().length < 5) return;
		setSubmitting(true);
		setError(null);
		setSubmittedOk(false);
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).submitVerificationRequest(user, {
				memberName: card.displayName,
				track,
				subjectTitle: subjectTitle.trim(),
				issuerOrCompany: issuerOrCompany.trim() || card.organizationName,
				evidenceNote: evidenceNote.trim(),
				...evidenceUrl.trim().startsWith("https://") ? { evidenceUrl: evidenceUrl.trim() } : {},
				...track === "organization" && companyId ? { companyId } : {}
			});
			setSubjectTitle("");
			setIssuerOrCompany("");
			setEvidenceNote("");
			setEvidenceUrl("");
			setSubmittedOk(true);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setSubmitting(false);
		}
	}, [
		account?.user,
		card,
		companyId,
		evidenceNote,
		evidenceUrl,
		issuerOrCompany,
		subjectTitle,
		track
	]);
	const handleReview = (0, import_react.useCallback)(async (verif, status) => {
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).reviewVerificationAdmin(verif, status);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		}
	}, []);
	const handleReportStatus = (0, import_react.useCallback)(async (reportId, status) => {
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).updateModerationReportStatus(reportId, status);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		}
	}, []);
	const submitGeneralReport = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !card || reportTargetTitle.trim().length < 3 || reportReason.trim().length < 5) return;
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([25,22,1,23,24]))).submitModerationReport(user, {
				reporterName: card.displayName,
				targetType: "user",
				targetId: "community-moderation",
				targetTitle: reportTargetTitle.trim(),
				reason: reportReason.trim()
			});
			setReportTargetTitle("");
			setReportReason("");
			setReportOk(true);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		}
	}, [
		account?.user,
		card,
		reportReason,
		reportTargetTitle
	]);
	const canSubmit = Boolean(uid && verifiedEmail && card);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-section-verify",
		className: "min-w-0 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: `flex items-center gap-2 text-base font-bold ${s.heading}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							className: "h-4 w-4 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), isAr ? "التحقق المهني والحوكمة — 3 مسارات مستقلة" : "INSCO Verification & Governance — 3 Independent Tracks"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
						children: isAr ? "لا تُمنح أي شارة تلقائياً ولا بواسطة الذكاء الاصطناعي. كل مسار يبدأ بحالة قيد المراجعة ويُعتمد من فريق التحقق بعد مراجعة المستندات." : "No badge is ever granted automatically or by AI. Every request starts as pending and is reviewed by INSCO governance."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 grid gap-2.5 md:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.subCard} p-2.5`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs font-bold text-cyan-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "التحقق من الهوية" : "Identity Verification"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
									children: isAr ? "يطابق الاسم الحقيقي والهوية المهنية بالوثائق الرسمية." : "Matches full name and identity against official documentation."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.subCard} p-2.5`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs font-bold text-violet-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "التحقق من المؤسسة" : "Organization Verification"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
									children: isAr ? "يتحقق من صفة الشركة أو المختبر الهندسي ومسؤول الصفحة." : "Verifies corporate/lab registration and official page ownership."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.subCard} p-2.5`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-xs font-bold text-emerald-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}), isAr ? "التحقق من المؤهل" : "Credential Verification"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-1 text-[10px] leading-relaxed ${s.subtext}`,
									children: isAr ? "مراجعة شهادات ASNT / ISO 9712 / PCN / CSWIP لدى جهة الإصدار." : "Reviews ASNT, ISO 9712, PCN, and CSWIP certificates with issuer records."
								})]
							})
						]
					}),
					card ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `mt-3 flex flex-wrap items-center gap-2 border-t pt-2.5 ${s.divider}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[11px] font-bold ${s.heading}`,
								children: isAr ? "شاراتك الحالية:" : "Your current badges:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTrackBadges, {
								profile: card,
								language,
								isLight
							}),
							!card.identityVerified && !card.organizationVerified && !card.credentialVerified ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[10px] ${s.subtext}`,
								children: isAr ? "لا توجد شارات معتمدة بعد." : "No verified tracks approved yet."
							}) : null
						]
					}) : null
				]
			}),
			!serviceReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-4 text-xs ${s.subtext}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
						className: "mb-1 inline h-4 w-4 shrink-0 text-amber-400",
						"aria-hidden": "true"
					}),
					" ",
					isAr ? "تقديم طلبات التحقق يعمل عند تفعيل اتصال قاعدة البيانات." : "Verification requests require active database setup."
				]
			}) : !canSubmit ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `${s.card} p-4`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: `text-xs ${s.subtext}`,
					children: !uid ? isAr ? "سجّل الدخول لرفع طلب تحقق لهويتك أو شهادتك." : "Sign in to submit an identity, organization, or credential verification request." : !verifiedEmail ? isAr ? "أكّد بريدك أولاً قبل إرسال طلب التحقق." : "Confirm your email before submitting a verification request." : isAr ? "أنشئ بطاقتك المهنية أولاً لربط الطلب بملفك." : "Create your professional card first to link verification."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2.5 flex flex-wrap gap-2",
					children: !uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenAccount("signin"),
						className: s.buttonPrimary,
						children: isAr ? "تسجيل الدخول" : "Sign in"
					}) : !verifiedEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onOpenAccount("account"),
						className: s.buttonPrimary,
						children: isAr ? "تأكيد البريد" : "Confirm email"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onOpenProfile,
						className: s.buttonPrimary,
						children: isAr ? "إنشاء بطاقتي" : "Create my card"
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submitRequest,
					className: `${s.card} space-y-2.5 p-3`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: `text-xs font-bold ${s.heading}`,
							children: isAr ? "تقديم طلب تحقق جديد" : "Submit Verification Request"
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] text-rose-400",
							children: error
						}) : null,
						submittedOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "text-[10px] font-bold text-emerald-400",
							children: isAr ? "تم تسجيل طلبك بحالة «قيد المراجعة»." : "Request logged with status: pending."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: track,
							onChange: (e) => setTrack(e.target.value),
							className: s.input,
							"aria-label": isAr ? "مسار التحقق" : "Verification track",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "identity",
									children: isAr ? "التحقق من الهوية" : "Identity Track"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "organization",
									children: isAr ? "التحقق من المؤسسة" : "Organization Track"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "credential",
									children: isAr ? "التحقق من المؤهل / الشهادة" : "Credential Track"
								})
							]
						}),
						track === "organization" && companies.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: companyId,
							onChange: (e) => setCompanyId(e.target.value),
							className: s.input,
							"aria-label": isAr ? "الشركة المرتبطة" : "Associated company",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								children: isAr ? "اختر صفحة المؤسسة (اختياري)" : "Select organisation page (optional)"
							}), companies.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.id,
								children: isAr && c.nameAr ? c.nameAr : c.name
							}, c.id))]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: subjectTitle,
							onChange: (e) => setSubjectTitle(e.target.value),
							required: true,
							placeholder: track === "credential" ? isAr ? "مثال: ASNT NDT Level III — UT & RT" : "e.g. ASNT NDT Level III — UT & RT" : track === "organization" ? isAr ? "اسم المؤسسة والسجل التجاري" : "Company name & registration title" : isAr ? "الاسم الكامل المطابق للهوية" : "Full legal name for identity check",
							className: s.input
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: issuerOrCompany,
							onChange: (e) => setIssuerOrCompany(e.target.value),
							placeholder: isAr ? "جهة الإصدار أو الشركة (ASNT, PCN, TWI…)" : "Issuing body or company (ASNT, PCN, TWI…)",
							className: s.input
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: evidenceNote,
							onChange: (e) => setEvidenceNote(e.target.value),
							required: true,
							rows: 3,
							placeholder: isAr ? "رقم الشهادة / رابط التحقق لدى الجهة المانحة / ملاحظات المراجعة…" : "Certificate ID, issuer verification reference, or audit note…",
							className: `${s.input} resize-none`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: evidenceUrl,
							onChange: (e) => setEvidenceUrl(e.target.value),
							placeholder: "https://... (optional verification link)",
							className: s.input
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: submitting || subjectTitle.trim().length < 3 || evidenceNote.trim().length < 5,
							"data-testid": "network-verify-submit",
							className: s.buttonPrimary,
							children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-3.5 w-3.5 shrink-0 animate-spin",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "إرسال للمراجعة" : "Submit for review"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.card} p-3`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: `text-xs font-bold ${s.heading}`,
							children: isAr ? `طلباتي السابقة (${myRequests.length})` : `My Verification Requests (${myRequests.length})`
						}), myRequests.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-2 text-[11px] ${s.subtext}`,
							children: isAr ? "لم ترسل أي طلب تحقق بعد." : "You have not submitted any verification requests yet."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-2 space-y-1.5",
							children: myRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: `${s.subCard} p-2`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-bold ${s.heading}`,
										children: req.subjectTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `rounded px-1.5 py-0.5 text-[9px] font-bold ${req.status === "approved" ? "bg-emerald-500/15 text-emerald-400" : req.status === "rejected" ? "bg-rose-500/15 text-rose-400" : "bg-amber-500/15 text-amber-400"}`,
										children: req.status
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-0.5 text-[10px] ${s.subtext}`,
									children: [
										req.track,
										" · ",
										req.issuerOrCompany
									]
								})]
							}, req.id))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submitGeneralReport,
						className: `${s.card} space-y-2 p-3`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
									className: "h-3.5 w-3.5 shrink-0 text-amber-400",
									"aria-hidden": "true"
								}), isAr ? "إبلاغ عن محتوى أو انتحال صفة" : "Report Content or Impersonation"]
							}),
							reportOk ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-emerald-400",
								children: isAr ? "تم استلام البلاغ وسيراجعه الفريق." : "Report submitted to governance."
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: reportTargetTitle,
								onChange: (e) => setReportTargetTitle(e.target.value),
								required: true,
								placeholder: isAr ? "اسم الحساب أو المنشور المعني" : "Account or post subject",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								value: reportReason,
								onChange: (e) => setReportReason(e.target.value),
								required: true,
								rows: 2,
								placeholder: isAr ? "سبب البلاغ…" : "Reason for moderation review…",
								className: `${s.input} resize-none`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "إرسال بلاغ" : "Submit report"]
							})
						]
					})]
				})]
			}),
			isAdmin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-verify-admin",
				className: `${s.card} space-y-3 border-violet-500/40 p-3`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-1.5 text-xs font-bold text-violet-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							className: "h-4 w-4 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "لوحة حوكمة المسؤول: مراجعة طلبات التحقق والبلاغات" : "Admin Governance: Verification Queue & Moderation"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: s.chip,
						children: isAr ? `${adminRequests.length} طلب · ${adminReports.length} بلاغ` : `${adminRequests.length} requests · ${adminReports.length} reports`
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 md:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[11px] font-bold ${s.heading}`,
							children: isAr ? "طابور طلبات التحقق" : "Verification Queue"
						}), adminRequests.map((req) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `${s.subCard} space-y-1.5 p-2`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `text-xs font-bold ${s.heading}`,
										children: [
											req.memberName,
											" — ",
											req.subjectTitle
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: s.chip,
										children: [
											req.track,
											" · ",
											req.status
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-[10px] ${s.subtext}`,
									children: [
										req.issuerOrCompany,
										" · ",
										req.evidenceNote
									]
								}),
								req.status === "pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleReview(req, "approved"),
										className: "inline-flex items-center gap-1 rounded border border-emerald-500/50 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "اعتماد" : "Approve"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => void handleReview(req, "rejected"),
										className: "inline-flex items-center gap-1 rounded border border-rose-500/50 bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-400 cursor-pointer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "رفض" : "Reject"]
									})]
								}) : null
							]
						}, req.id))]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[11px] font-bold ${s.heading}`,
							children: isAr ? "بلاغات الإشراف" : "Moderation Reports"
						}), adminReports.map((rep) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `${s.subCard} space-y-1.5 p-2`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs font-bold ${s.heading}`,
										children: rep.targetTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: s.chip,
										children: [
											rep.targetType,
											" · ",
											rep.status
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `text-[10px] ${s.subtext}`,
									children: [
										rep.reporterName,
										": ",
										rep.reason
									]
								}),
								rep.status === "open" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleReportStatus(rep.id, "action_taken"),
										className: s.buttonSecondary,
										children: isAr ? "تم اتخاذ إجراء" : "Action taken"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleReportStatus(rep.id, "dismissed"),
										className: s.buttonSecondary,
										children: isAr ? "إغلاق البلاغ" : "Dismiss"
									})]
								}) : null
							]
						}, rep.id))]
					})]
				})]
			}) : null
		]
	});
};
//#endregion
export { NetworkVerifySection, NetworkVerifySection as default };
