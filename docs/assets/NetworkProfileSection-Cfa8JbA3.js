const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/profileMediaService-CRUe4bVu.js","assets/rolldown-runtime-oLLnCvco.js","assets/academy-rt-labs-V_d3eA7I.js","assets/academy-academic-gei_EsxR.js","assets/academy-experiments-CsOE8Mh1.js","assets/index.esm-D2Q-HN6p.js","assets/config-cGOJsf7_.js","assets/networkIdentity-DUXaxgcZ.js","assets/mediaUploadError-B1x-ONtU.js","assets/firestoreClientService-DWH5hggZ.js","assets/index-CFq37_xo.js","assets/academy-virtuallab-Clh3ovt0.js","assets/publicUrl-Caz80cHM.js","assets/academy-curriculum-3_bKun-w.js","assets/academy-library-B2ClOxTU.js","assets/index-BCuQaGjs.css","assets/types-BIkT06ZC.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { T as require_react, l as ShieldCheck, o as require_jsx_runtime, w as createLucideIcon } from "./academy-academic-gei_EsxR.js";
import { Kt as Sparkles, Lt as useTheme, Xt as Plus, _n as Camera, cn as Download } from "./academy-experiments-CsOE8Mh1.js";
import { B as Trash2, F as __vitePreload, U as Save, Y as LoaderCircle, tt as FileText } from "./academy-rt-labs-V_d3eA7I.js";
import { t as CircleAlert } from "./circle-alert-I6hKoyWe.js";
import { t as Linkedin } from "./linkedin-DUtfCOeC.js";
import { t as Upload } from "./upload-BgCjl7lZ.js";
import { Ct as MessageSquare, Dt as Mail, Pt as ExternalLink, Rt as Building2, ct as UserRound, kt as LogIn, z as useOptionalSiteAccount } from "./index-CFq37_xo.js";
import { a as draftFromProfile, c as validateNetworkProfileDraft, d as NETWORK_SKILL_GROUPS, f as NETWORK_SKILL_LIMITS, i as describeProfileSaveFailure, n as NETWORK_PROFILE_LIMITS, o as networkProfileCompleteness, r as NETWORK_SECTORS, s as toWorkspaceWrite, t as NETWORK_AVAILABILITY, u as NETWORK_SKILLS, w as toggleSkill, y as parseSkills } from "./networkProfileForm-EnZHmSkS.js";
import { a as canGenerateBanner, i as bannerSpecFor, n as NETWORK_PROFILE_VISIBILITY, r as bannerPaletteFor, s as initialsOf, t as NETWORK_MEDIA_LIMITS } from "./networkIdentity-DUXaxgcZ.js";
import { t as MediaUploadError } from "./mediaUploadError-B1x-ONtU.js";
import { S as BadgeCheck, _ as parseCvEntries, a as CAREER_ROLES, b as networkSurface, c as PROFILE_LANGUAGES, d as buildMemberCvHtml, l as RELATED_ENGINEERING_FIELDS, m as computeVerificationTrackState, r as VerificationTrackBadges, y as serializeCvEntries } from "./NetworkPortal-Cqy4MdJC.js";
import { n as renderBannerBlob } from "./bannerCanvas-Bqe1Sa2p.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ImagePlus = createLucideIcon("image-plus", [
	["path", {
		d: "M16 5h6",
		key: "1vod17"
	}],
	["path", {
		d: "M19 2v6",
		key: "4bpg5p"
	}],
	["path", {
		d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5",
		key: "1ue2ih"
	}],
	["path", {
		d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",
		key: "1xmnt7"
	}],
	["circle", {
		cx: "9",
		cy: "9",
		r: "2",
		key: "af1f0g"
	}]
]);
//#endregion
//#region src/components/network/NetworkIdentityFields.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
/**
* Photo, banner, LinkedIn and audience — the parts of the card that build the
* Facebook-style public engineering page.
*/
var NetworkIdentityFields = ({ language, draft, user, uploadEnabled, errors, onChange, onBusyChange }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [status, setStatus] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(null);
	const [downloadUrl, setDownloadUrl] = (0, import_react.useState)(null);
	/**
	* A generated banner that could not be uploaded still has to be visible: it is the
	* member's own work, not a failed attempt to be hidden. The local preview is what
	* they see, and the status line says plainly that it is on this device only.
	*/
	const [localPreview, setLocalPreview] = (0, import_react.useState)(null);
	const [availability, setAvailability] = (0, import_react.useState)(null);
	const photoInput = (0, import_react.useRef)(null);
	const bannerInput = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let active = true;
		__vitePreload(() => import("./profileMediaService-CRUe4bVu.js").then((n) => n.t).then((api) => {
			if (active) {
				const next = api.describeMediaAvailability();
				setAvailability({
					configured: next.configured,
					bucket: next.bucket,
					mode: next.mode
				});
			}
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8])).catch(() => {});
		return () => {
			active = false;
		};
	}, []);
	(0, import_react.useEffect)(() => () => {
		if (downloadUrl) URL.revokeObjectURL(downloadUrl);
	}, [downloadUrl]);
	const bannerSrc = localPreview ?? (draft.bannerURL || null);
	const upload = (0, import_react.useCallback)(async (kind, file) => {
		if (!user) {
			setStatus({
				tone: "error",
				text: isAr ? "سجّل الدخول أولاً." : "Sign in first."
			});
			return;
		}
		setBusy(kind);
		onBusyChange?.(true);
		setStatus({
			tone: "busy",
			text: isAr ? "جارٍ الرفع…" : "Uploading…"
		});
		try {
			const url = await (await __vitePreload(() => import("./profileMediaService-CRUe4bVu.js").then((n) => n.t), __vite__mapDeps([0,1,2,3,4,5,6,7,8]))).uploadProfileImage(user, kind, file);
			onChange(kind === "photo" ? "photoURL" : "bannerURL", url);
			if (kind === "banner") setLocalPreview(null);
			setStatus({
				tone: "ok",
				text: isAr ? "تم الرفع — احفظ البطاقة لتثبيت الصورة." : "Uploaded — save the card to keep it."
			});
		} catch (error) {
			const message = error instanceof MediaUploadError ? isAr ? error.ar : error.en : isAr ? "تعذّر الرفع." : "Upload failed.";
			setStatus({
				tone: "error",
				text: message
			});
		} finally {
			setBusy(null);
			onBusyChange?.(false);
		}
	}, [
		isAr,
		onChange,
		onBusyChange,
		user
	]);
	const generate = (0, import_react.useCallback)(async () => {
		if (!canGenerateBanner(draft)) {
			setStatus({
				tone: "error",
				text: isAr ? "اكتب اسمك أولاً ليُبنى البانر عليه." : "Enter your name first; the banner is built from it."
			});
			return;
		}
		setBusy("generate");
		onBusyChange?.(true);
		setStatus({
			tone: "busy",
			text: isAr ? "جارٍ توليد البانر…" : "Generating the banner…"
		});
		try {
			const blob = await renderBannerBlob(bannerSpecFor(draft, isAr ? "ar" : "en"));
			if (!blob) {
				setStatus({
					tone: "error",
					text: isAr ? "هذا المتصفح لا يدعم رسم الصور. ارفع بانراً جاهزاً بدلاً منه." : "This browser cannot draw images. Upload a ready banner instead."
				});
				return;
			}
			const objectUrl = URL.createObjectURL(blob);
			setLocalPreview(objectUrl);
			setDownloadUrl(objectUrl);
			if (!user) {
				setStatus({
					tone: "warn",
					text: isAr ? "تم توليد البانر ويظهر هنا كمعاينة على جهازك فقط — سجّل الدخول ليُحفظ مع بطاقتك. يمكنك تنزيله الآن." : "The banner was generated and is shown here as a preview on your device only — sign in to keep it with your card. You can download it now."
				});
				return;
			}
			const api = await __vitePreload(() => import("./profileMediaService-CRUe4bVu.js").then((n) => n.t), __vite__mapDeps([0,1,2,3,4,5,6,7,8]));
			const file = new File([blob], "banner.jpg", { type: "image/jpeg" });
			try {
				onChange("bannerURL", await api.uploadProfileImage(user, "banner", file));
				setLocalPreview(null);
				setStatus({
					tone: "ok",
					text: isAr ? "وُلِّد البانر ورُفع. اضغط «حفظ التعديلات» ليظهر لكل الزوار." : "Banner generated and uploaded. Press “Save changes” so visitors see it."
				});
			} catch (error) {
				const reason = error instanceof MediaUploadError ? isAr ? error.ar : error.en : isAr ? "تعذّر الرفع." : "The upload failed.";
				setStatus({
					tone: "warn",
					text: isAr ? `تم توليد البانر، لكن رفعه لم ينجح: ${reason} البانر ظاهر هنا كمعاينة على جهازك فقط، ويمكنك تنزيله.` : `The banner was generated, but uploading it failed: ${reason} It is shown here as a preview on your device only, and you can download it.`
				});
			}
		} catch (error) {
			const message = error instanceof MediaUploadError ? isAr ? error.ar : error.en : isAr ? "تعذّر التوليد." : "Generation failed.";
			setStatus({
				tone: "error",
				text: message
			});
		} finally {
			setBusy(null);
			onBusyChange?.(false);
		}
	}, [
		draft,
		isAr,
		onChange,
		onBusyChange,
		user
	]);
	const remove = (kind) => {
		onChange(kind === "photo" ? "photoURL" : "bannerURL", "");
		if (kind === "banner") {
			setLocalPreview(null);
			setDownloadUrl(null);
		}
		setStatus({
			tone: "ok",
			text: isAr ? "أُزيلت الصورة من البطاقة — اضغط «حفظ التعديلات» ليُحذف الحفظ القديم من حسابك." : "Removed from the card — press “Save changes” so the stored copy is deleted too."
		});
	};
	const pickFile = (kind) => (event) => {
		const file = event.target.files?.[0];
		event.target.value = "";
		if (file) upload(kind, file);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "np-identity-section",
		"data-testid": "network-identity-fields",
		className: `min-w-0 ${s.subCard} p-3`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
				className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
					className: "h-3.5 w-3.5 shrink-0 text-violet-400",
					"aria-hidden": "true"
				}), isAr ? "هويتك على صفحتك العامة (البانر والصورة)" : "Your public-page identity (Banner & Photo)"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `block text-[10px] font-bold ${s.subtext}`,
						children: isAr ? "البانر (صورة الغلاف)" : "Banner (Cover Photo)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: `relative mt-1 overflow-hidden rounded-lg border ${s.divider}`,
						style: { aspectRatio: `${NETWORK_MEDIA_LIMITS.bannerWidth} / ${NETWORK_MEDIA_LIMITS.bannerHeight}` },
						children: bannerSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: bannerSrc,
							alt: isAr ? "بانر الملف" : "Profile banner",
							"data-testid": "network-identity-banner",
							className: "h-full w-full object-cover",
							loading: "lazy"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-full w-full items-center justify-center bg-gradient-to-br from-[#120b2e] via-[#241a4d] to-[#3b1d7a]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2 text-[10px] text-violet-200/85",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-violet-400/60 text-[10px] font-bold text-violet-100",
									children: initialsOf(draft.displayName)
								}), isAr ? "لا بانر بعد — ولّد واحداً أو ارفع صورة" : "No banner yet — generate one or upload an image"]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-1.5 flex flex-wrap items-center gap-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => bannerInput.current?.click(),
								disabled: busy !== null,
								className: `${s.buttonSecondary} disabled:cursor-not-allowed disabled:opacity-60`,
								children: [busy === "banner" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "رفع بانر" : "Upload a banner"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => void generate(),
								disabled: busy !== null,
								"data-testid": "network-generate-banner",
								className: "inline-flex items-center gap-1 rounded-lg border border-violet-400/50 bg-violet-500/10 px-2.5 py-1 text-[10px] font-bold text-violet-400 transition cursor-pointer hover:border-violet-300 disabled:cursor-not-allowed disabled:opacity-60",
								children: [busy === "generate" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "توليد بانر احترافي" : "Generate a banner"]
							}),
							bannerSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => remove("banner"),
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "إزالة" : "Remove"]
							}) : null,
							downloadUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: downloadUrl,
								download: "insco-banner.jpg",
								"data-testid": "network-banner-download",
								className: "inline-flex items-center gap-1 rounded-md border border-emerald-400/50 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400",
								children: isAr ? "تنزيل البانر" : "Download the banner"
							}) : null
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: bannerInput,
						type: "file",
						accept: NETWORK_MEDIA_LIMITS.acceptedTypes.join(","),
						onChange: pickFile("banner"),
						className: "hidden",
						"aria-hidden": "true",
						tabIndex: -1
					}),
					errors.get("bannerURL") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "mt-1 text-[10px] text-rose-400",
						children: errors.get("bannerURL")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2.5 grid min-w-0 gap-2 sm:grid-cols-[auto_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative",
							children: draft.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: draft.photoURL,
								alt: isAr ? "صورتك الشخصية" : "Your photo",
								"data-testid": "network-identity-photo",
								className: "h-14 w-14 shrink-0 rounded-full border-2 border-violet-400/60 object-cover",
								loading: "lazy"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-violet-500/40 text-[13px] font-bold ${s.muted}`,
								children: initialsOf(draft.displayName)
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => photoInput.current?.click(),
								disabled: busy !== null,
								className: `${s.buttonSecondary} disabled:cursor-not-allowed disabled:opacity-60`,
								children: [busy === "photo" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									className: "h-3 w-3 shrink-0 animate-spin",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "صورة شخصية" : "Profile photo"]
							}), draft.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => remove("photo"),
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "إزالة" : "Remove"]
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: photoInput,
							type: "file",
							accept: NETWORK_MEDIA_LIMITS.acceptedTypes.join(","),
							onChange: pickFile("photo"),
							className: "hidden",
							"aria-hidden": "true",
							tabIndex: -1
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `flex items-center gap-1 text-[10px] font-bold ${s.subtext}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {
								className: "h-3 w-3 shrink-0 text-sky-400",
								"aria-hidden": "true"
							}), isAr ? "رابط LinkedIn (اختياري)" : "LinkedIn URL (optional)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: draft.linkedInUrl,
							onChange: (event) => onChange("linkedInUrl", event.target.value),
							maxLength: NETWORK_MEDIA_LIMITS.urlMax,
							dir: "ltr",
							className: `${s.input} mt-0.5`,
							placeholder: "https://www.linkedin.com/in/your-name",
							"aria-label": isAr ? "رابط LinkedIn" : "LinkedIn URL"
						}),
						errors.get("linkedInUrl") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "mt-0.5 text-[10px] text-rose-400",
							children: errors.get("linkedInUrl")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-0.5 text-[9px] ${s.muted}`,
							children: isAr ? "يظهر كزر على صفحتك العامة — نقبل linkedin.com فقط." : "Shown as a button on your page — LinkedIn hosts only."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: `mt-2 ${s.subCard} px-2 py-1.5`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
					className: `cursor-pointer text-[10px] font-bold ${s.subtext}`,
					children: isAr ? "أو الصق رابط صورة جاهز" : "Or paste an image link"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1.5 grid min-w-0 gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "np-photo-url",
							value: draft.photoURL,
							onChange: (event) => onChange("photoURL", event.target.value),
							dir: "ltr",
							className: s.input,
							placeholder: "https://…/photo.jpg",
							"aria-label": isAr ? "رابط الصورة الشخصية" : "Photo URL"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "np-banner-url",
							value: draft.bannerURL,
							onChange: (event) => onChange("bannerURL", event.target.value),
							dir: "ltr",
							className: s.input,
							placeholder: "https://…/banner.jpg",
							"aria-label": isAr ? "رابط البانر" : "Banner URL"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-[9px] leading-relaxed ${s.muted}`,
							children: isAr ? `روابط https فقط، وألا تتجاوز ${NETWORK_MEDIA_LIMITS.urlMax} حرفاً — القواعد ترفض غير ذلك.` : `HTTPS links only, at most ${NETWORK_MEDIA_LIMITS.urlMax} characters — the rules reject anything else.`
						}),
						errors.get("photoURL") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							"data-testid": "network-photo-url-error",
							className: "text-[10px] text-rose-400",
							children: errors.get("photoURL")
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-2.5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: `text-[10px] font-bold ${s.subtext}`,
						children: isAr ? "من يرى صفحتك العامة؟" : "Who can open your page?"
					}),
					errors.get("profileVisibility") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						"data-testid": "network-visibility-error",
						className: "mb-1 text-[10px] text-rose-400",
						children: errors.get("profileVisibility")
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-1 grid min-w-0 gap-1 sm:grid-cols-2",
						children: NETWORK_PROFILE_VISIBILITY.map((option) => {
							const checked = draft.profileVisibility === option.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: `flex min-w-0 cursor-pointer items-start gap-1.5 rounded-lg border p-1.5 text-[10px] leading-relaxed transition ${checked ? isLight ? "border-violet-500 bg-violet-50 text-slate-900" : "border-violet-400/60 bg-violet-500/10 text-slate-200" : `${s.subCard} ${s.subtext} hover:border-violet-400/40`}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: `np-visibility-${option.id}`,
									type: "radio",
									name: "np-visibility",
									value: option.id,
									checked,
									onChange: () => onChange("profileVisibility", option.id),
									className: "mt-0.5 h-3 w-3 shrink-0 accent-violet-500",
									"data-testid": `network-visibility-${option.id}`
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-bold",
										children: isAr ? option.ar : option.en
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `block text-[9px] ${s.muted}`,
										children: isAr ? option.hintAr : option.hintEn
									})]
								})]
							}, option.id);
						})
					})
				]
			}),
			localPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-testid": "network-banner-local-only",
				className: "mt-1.5 flex items-start gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[9px] leading-relaxed text-amber-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					className: "mt-0.5 h-3 w-3 shrink-0",
					"aria-hidden": "true"
				}), isAr ? "معاينة على جهازك فقط — هذا البانر لم يُنشر بعد، ولن يراه الزوار حتى يُرفع أو يُلصق رابطه." : "A preview on your device only — this banner is not published yet; visitors will not see it until it is uploaded or linked."]
			}) : null,
			!uploadEnabled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				"data-testid": "network-media-inline-note",
				className: "mt-2 flex items-start gap-1 rounded border border-sky-500/30 bg-sky-500/10 px-2 py-1 text-[9px] leading-relaxed text-sky-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
					className: "mt-0.5 h-3 w-3 shrink-0",
					"aria-hidden": "true"
				}), isAr ? "صورتك تُضغط في متصفحك وتُحفظ مع بطاقتك — بلا خدمة مدفوعة وبلا رابط خارجي. اضغط «حفظ التعديلات» لتظهر للزوار." : "Your picture is compressed in this browser and kept with your card — no paid service, no external link. Press “Save changes” to publish it."]
			}) : null,
			availability ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				"data-testid": "network-media-diagnostics",
				className: `mt-1 text-[9px] leading-relaxed ${s.muted}`,
				dir: "ltr",
				children: `media: ${availability.mode} · storage: ${availability.configured ? "configured" : "not configured"}${availability.bucket ? ` · ${availability.bucket}` : ""}`
			}) : null,
			status ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: status.tone === "error" ? "alert" : "status",
				"data-testid": "network-identity-status",
				className: `mt-2 text-[10px] leading-relaxed ${status.tone === "error" ? "text-rose-400" : status.tone === "ok" ? "text-emerald-400" : status.tone === "warn" ? "text-amber-300" : s.muted}`,
				children: status.text
			}) : null
		]
	});
};
//#endregion
//#region src/network/profileSaveBlockers.ts
/** Field key → the `id` the form gives that control. */
var PROFILE_FIELD_ANCHORS = {
	displayName: "np-name",
	organizationName: "np-org",
	headline: "np-headline",
	professionalRole: "np-role",
	sector: "np-sector",
	city: "np-city",
	yearsExperience: "np-years",
	specialtyTrades: "np-specialties",
	certifications: "np-certs",
	availabilityStatus: "np-availability",
	messagePolicy: "np-msg-policy",
	bio: "np-bio",
	photoURL: "np-photo-url",
	bannerURL: "np-banner-url",
	linkedInUrl: "np-linkedin",
	profileVisibility: "np-visibility-public"
};
var PROFILE_FIELD_LABELS = {
	displayName: {
		ar: "الاسم الكامل",
		en: "Full name"
	},
	organizationName: {
		ar: "جهة العمل",
		en: "Employer"
	},
	headline: {
		ar: "المسمّى المختصر",
		en: "Headline"
	},
	professionalRole: {
		ar: "الدور المهني",
		en: "Professional role"
	},
	sector: {
		ar: "القطاع",
		en: "Sector"
	},
	city: {
		ar: "المدينة",
		en: "City"
	},
	yearsExperience: {
		ar: "سنوات الخبرة",
		en: "Years of experience"
	},
	specialtyTrades: {
		ar: "التخصصات",
		en: "Specialties"
	},
	certifications: {
		ar: "الشهادات",
		en: "Certifications"
	},
	availabilityStatus: {
		ar: "حالة التفرّغ",
		en: "Availability"
	},
	messagePolicy: {
		ar: "سياسة الرسائل",
		en: "Message policy"
	},
	bio: {
		ar: "النبذة",
		en: "Bio"
	},
	photoURL: {
		ar: "الصورة الشخصية",
		en: "Profile photo"
	},
	bannerURL: {
		ar: "البانر",
		en: "Banner"
	},
	linkedInUrl: {
		ar: "رابط LinkedIn",
		en: "LinkedIn URL"
	},
	profileVisibility: {
		ar: "من يرى الصفحة",
		en: "Who can open the page"
	}
};
function fieldLabel(field, isAr) {
	const labels = PROFILE_FIELD_LABELS[field];
	if (labels) return isAr ? labels.ar : labels.en;
	return field;
}
/**
* `limit` keeps the status line to a sentence: the rest are counted, not listed, so
* the panel does not grow to a wall of red on an almost-empty card.
*/
function saveBlockers(errors, isAr, limit = 3) {
	const seen = /* @__PURE__ */ new Set();
	const unique = [];
	for (const error of errors) {
		if (seen.has(error.field)) continue;
		seen.add(error.field);
		unique.push(error);
	}
	const items = unique.slice(0, Math.max(1, limit)).map((error) => ({
		field: error.field,
		label: fieldLabel(error.field, isAr),
		message: isAr ? error.ar : error.en,
		anchor: PROFILE_FIELD_ANCHORS[error.field] ?? ""
	}));
	return {
		count: unique.length,
		items,
		title: isAr ? `لم يُحفظ شيء بعد: ${unique.length} ${unique.length === 1 ? "حقل يحتاج تصحيحاً" : "حقول تحتاج تصحيحاً"}.` : `Nothing was saved yet: ${unique.length} ${unique.length === 1 ? "field needs" : "fields need"} fixing.`,
		hint: isAr ? "اضغط على اسم الحقل للانتقال إليه. لا يُحفظ أي تغيير حتى تصحّ كل الحقول." : "Tap a field name to jump to it. No change is saved until every field is valid."
	};
}
//#endregion
//#region src/components/network/NetworkProfileSection.tsx
/**
* `#network/profile` — live Facebook-style header preview + complete professional card editor.
*/
var NetworkProfileSection = ({ language, onOpenAccount, loadTimeoutMs = 1e4, onOpenPublicPage, onOpenMessages, onOpenVerify }) => {
	const account = useOptionalSiteAccount();
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const [profile, setProfile] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [profileLoaded, setProfileLoaded] = (0, import_react.useState)(false);
	/**
	* The listener never delivered a card: the member must still be able to work.
	*
	* Without this the fieldset stayed disabled forever — a page where nothing can be
	* typed and nothing explained why, because `loading` never turned false when the
	* snapshot never arrived.
	*/
	const [cardUnread, setCardUnread] = (0, import_react.useState)(false);
	const [loadAttempt, setLoadAttempt] = (0, import_react.useState)(0);
	const editRevision = (0, import_react.useRef)(0);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [draft, setDraft] = (0, import_react.useState)(() => draftFromProfile(null));
	const [touched, setTouched] = (0, import_react.useState)(false);
	/**
	* The snapshot listener is created once, so a `touched` captured in its closure
	* would stay `false` forever and every remote echo would overwrite what the
	* member is still typing. The ref is the value the listener reads.
	*/
	const touchedRef = (0, import_react.useRef)(false);
	const [skillLimitHit, setSkillLimitHit] = (0, import_react.useState)(false);
	const selectedSkills = parseSkills(draft.skills);
	const [save, setSave] = (0, import_react.useState)({ status: "idle" });
	const [uploadEnabled, setUploadEnabled] = (0, import_react.useState)(false);
	const [mediaBusy, setMediaBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		__vitePreload(() => import("./profileMediaService-CRUe4bVu.js").then((n) => n.t).then((api) => {
			if (active) setUploadEnabled(api.isMediaUploadAvailable());
		}), __vite__mapDeps([0,1,2,3,4,5,6,7,8]));
		return () => {
			active = false;
		};
	}, []);
	const uid = account?.user?.uid ?? null;
	const currentUid = (0, import_react.useRef)(uid);
	currentUid.current = uid;
	const signedIn = Boolean(uid);
	const verified = account?.verified ?? false;
	const serviceReady = account?.available ?? false;
	(0, import_react.useEffect)(() => {
		setProfile(null);
		setDraft(draftFromProfile(null));
		setTouched(false);
		touchedRef.current = false;
		setSave({ status: "idle" });
		setMediaBusy(false);
		setLoadError(null);
		setProfileLoaded(false);
		editRevision.current = 0;
	}, [uid]);
	(0, import_react.useEffect)(() => {
		if (!uid || !serviceReady) return;
		let active = true;
		let settled = false;
		setProfileLoaded(false);
		setCardUnread(false);
		setLoadError(null);
		setLoading(true);
		let stop;
		__vitePreload(() => import("./firestoreClientService-DWH5hggZ.js").then((n) => n.v).then((api) => {
			if (!active) return;
			stop = api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (!active) return;
				settled = true;
				setProfile(next);
				setProfileLoaded(true);
				setCardUnread(false);
				setLoadError(null);
				setDraft((current) => touchedRef.current ? current : draftFromProfile(next));
				setLoading(false);
			}, (error) => {
				if (!active) return;
				settled = true;
				setCardUnread(true);
				setLoadError(error.message);
				setProfileLoaded(false);
				setLoading(false);
			});
		}), __vite__mapDeps([9,1,10,3,4,2,11,12,13,14,15,5,6,16])).catch((error) => {
			if (!active) return;
			settled = true;
			setCardUnread(true);
			setLoadError(error instanceof Error ? error.message : String(error));
			setProfileLoaded(false);
			setLoading(false);
		});
		/**
		* The watchdog. Firestore can stay silent on a blocked or very slow network —
		* `onSnapshot` reports nothing until it reaches a server — and a silent
		* listener used to mean a permanently disabled form. After `loadTimeoutMs` the
		* page stops waiting, says so, and hands the form back.
		*/
		const watchdog = setTimeout(() => {
			if (!active || settled) return;
			setCardUnread(true);
			setLoadError(isAr ? "لم تصل بطاقتك المحفوظة خلال ١٠ ثوانٍ — قد تكون الشبكة بطيئة أو تحجب Firestore." : "Your stored card did not arrive within 10 seconds — the network may be slow, or Firestore is blocked.");
			setLoading(false);
		}, loadTimeoutMs);
		return () => {
			active = false;
			clearTimeout(watchdog);
			stop?.();
		};
	}, [
		uid,
		serviceReady,
		loadAttempt
	]);
	const errors = (0, import_react.useMemo)(() => validateNetworkProfileDraft(draft), [draft]);
	const errorsByField = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const error of errors) if (!map.has(error.field)) map.set(error.field, isAr ? error.ar : error.en);
		return map;
	}, [errors, isAr]);
	const completeness = (0, import_react.useMemo)(() => networkProfileCompleteness(draft), [draft]);
	/**
	* A blocked save must never be a dead button. The reasons are computed on every
	* keystroke, so the line under the button is always the truth of this moment — not
	* a count that only appeared after the member had already typed something.
	*/
	const blockers = (0, import_react.useMemo)(() => saveBlockers(errors, isAr), [errors, isAr]);
	const jumpToField = (0, import_react.useCallback)((anchor) => {
		if (anchor === "") return;
		const target = typeof document === "undefined" ? null : document.getElementById(anchor);
		if (!target) return;
		target.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
		const focusable = target;
		if (typeof focusable.focus === "function") focusable.focus({ preventScroll: true });
	}, []);
	const update = (0, import_react.useCallback)((key, value) => {
		touchedRef.current = true;
		editRevision.current += 1;
		setTouched(true);
		setSave((current) => current.status === "saved" || current.status === "error" ? { status: "idle" } : current);
		setDraft((current) => ({
			...current,
			[key]: value
		}));
	}, []);
	const toggleField = (0, import_react.useCallback)((fieldId) => {
		const current = draft.relatedFields;
		if (current.includes(fieldId)) update("relatedFields", current.filter((id) => id !== fieldId));
		else if (current.length < 8) update("relatedFields", [...current, fieldId]);
	}, [draft.relatedFields, update]);
	const toggleLanguageChoice = (0, import_react.useCallback)((langId) => {
		const current = draft.languages;
		if (current.includes(langId)) update("languages", current.filter((id) => id !== langId));
		else if (current.length < 6) update("languages", [...current, langId]);
	}, [draft.languages, update]);
	const exportCv = (0, import_react.useCallback)(() => {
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
	const submit = (0, import_react.useCallback)(async (event) => {
		event.preventDefault();
		setTouched(true);
		const user = account?.user;
		if (!user) {
			setSave({
				status: "error",
				message: isAr ? "سجّل الدخول أولاً، ثم أعد المحاولة — لم يُحفظ أي تغيير." : "Sign in first, then try again — nothing was saved."
			});
			return;
		}
		if (loading || !profileLoaded && !cardUnread) {
			setSave({
				status: "error",
				message: isAr ? "بطاقتك لم تُحمَّل بعد — انتظر انتهاء التحميل، أو أعد تحميل الصفحة. لم يُحفظ أي تغيير." : "Your card has not loaded yet — wait for it, or reload the page. Nothing was saved."
			});
			return;
		}
		if (mediaBusy) {
			setSave({
				status: "error",
				message: isAr ? "انتظر انتهاء تجهيز الصورة ثم اضغط الحفظ — لم يُحفظ أي تغيير بعد." : "Wait for the image to finish processing, then save — nothing was saved yet."
			});
			return;
		}
		const submittedRevision = editRevision.current;
		if (errors.length > 0) {
			setSave({
				status: "error",
				message: blockers.title
			});
			jumpToField(blockers.items[0]?.anchor ?? "");
			return;
		}
		setSave({ status: "saving" });
		try {
			const api = await __vitePreload(() => import("./firestoreClientService-DWH5hggZ.js").then((n) => n.v), __vite__mapDeps([9,1,10,3,4,2,11,12,13,14,15,5,6,16]));
			/**
			* When the card could not be read, `profile` is null — and a create would
			* replace a document that already exists. The write is therefore an update
			* in that state: it can only add or change what the member typed.
			*/
			const saveOptions = cardUnread && !profileLoaded ? { updateOnly: true } : void 0;
			await api.upsertCommunityWorkspace(user, toWorkspaceWrite(draft, profile), profile, saveOptions);
			/**
			* Hand the form back to the live document: the next snapshot re-reads what
			* the database actually stored, which is how a member sees that a cleared
			* field really is gone instead of trusting a green label.
			*/
			if (currentUid.current !== user.uid) return;
			if (editRevision.current === submittedRevision) {
				touchedRef.current = false;
				setTouched(false);
				setSave({ status: "saved" });
			} else setSave({ status: "changed" });
		} catch (error) {
			if (currentUid.current !== user.uid) return;
			setSave({
				status: "error",
				message: describeProfileSaveFailure(error, isAr).message
			});
		}
	}, [
		account?.user,
		blockers,
		draft,
		errors.length,
		isAr,
		jumpToField,
		profile,
		profileLoaded,
		loading,
		loadError,
		mediaBusy,
		cardUnread
	]);
	if (!serviceReady) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Notice, {
		tone: "neutral",
		testId: "network-profile-service-unavailable",
		isAr,
		isLight,
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
			className: "h-4 w-4 shrink-0",
			"aria-hidden": "true"
		}),
		titleAr: "التسجيل غير متاح في هذه النسخة",
		titleEn: "Accounts are not available in this build",
		bodyAr: "لم يُهيَّأ اتصال Firebase هنا، لذلك لا يمكن إنشاء ملف مهني حقيقي. لن نعرض لك ملفاً وهمياً بدلاً منه.",
		bodyEn: "Firebase is not initialised here, so no real professional card can be created. We will not show you a fake one instead."
	});
	if (!account?.ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-profile-checking",
		className: `${s.card} p-3`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			role: "status",
			className: `flex items-center gap-2 text-[11px] ${s.subtext}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
				className: "h-4 w-4 shrink-0 animate-spin",
				"aria-hidden": "true"
			}), isAr ? "جارٍ التحقق من جلسة حسابك…" : "Checking your account session…"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-1.5 text-[10px] leading-relaxed ${s.muted}`,
			children: isAr ? "إذا استمر هذا، أعد تحميل الصفحة أو تحقق من اتصالك — لن نعرض بطاقة بالنيابة عنك." : "If this persists, reload the page or check your connection — we will not show a card on your behalf."
		})]
	});
	if (!signedIn) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-profile-signed-out",
		className: `${s.card} p-4`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
					className: "h-4 w-4 shrink-0 text-violet-400",
					"aria-hidden": "true"
				}), isAr ? "ملفك المهني يبدأ بحساب" : "Your professional card starts with an account"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
				children: isAr ? "الشبكة تستخدم حساب إنسكو الموحّد نفسه — لا حساب ثانٍ للشبكة. سجّل الدخول ثم املأ بطاقتك: المسمّى، التخصص، سنوات الخبرة، والشهادات كإقرار غير موثّق حتى تُراجَع." : "The network uses the same unified INSCO account — no second account. Sign in, then fill your card: headline, discipline, years of experience, and certificates as an unverified claim until reviewed."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onOpenAccount("signin"),
				className: `mt-3 ${s.buttonPrimary}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
					className: "h-3.5 w-3.5 shrink-0",
					"aria-hidden": "true"
				}), isAr ? "تسجيل الدخول / إنشاء حساب" : "Sign in / create account"]
			})
		]
	});
	if (!verified) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-profile-unverified",
		className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2 text-sm font-bold text-amber-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
					className: "h-4 w-4 shrink-0",
					"aria-hidden": "true"
				}), isAr ? "أكّد بريدك أولاً" : "Confirm your email first"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
				children: isAr ? "قواعد الحماية لا تسمح بحفظ البطاقة قبل تأكيد البريد — لتظل الشبكة لأشخاص يمكن الوصول إليهم فعلاً. التأكيد يتم من «حسابي»." : "The security rules refuse to save a card before the email is confirmed, so the network stays reachable. Confirmation happens in “My account”."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onOpenAccount("account"),
				className: "mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-300 transition cursor-pointer hover:border-amber-300",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
					className: "h-3.5 w-3.5 shrink-0",
					"aria-hidden": "true"
				}), isAr ? "فتح حسابي" : "Open my account"]
			})
		]
	});
	const livePalette = bannerPaletteFor(draft.sector ?? "");
	const availabilityPreview = NETWORK_AVAILABILITY.find((a) => a.id === draft.availabilityStatus);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-profile-live",
		className: "min-w-0 space-y-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"data-testid": "network-profile-fb-preview",
			className: `overflow-hidden ${s.card}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative max-h-52 w-full overflow-hidden",
				style: { aspectRatio: `${NETWORK_MEDIA_LIMITS.bannerWidth} / ${NETWORK_MEDIA_LIMITS.bannerHeight}` },
				children: [
					draft.bannerURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: draft.bannerURL,
						alt: isAr ? "معاينة البانر الشخصي" : "Personal cover preview",
						className: "h-full w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-full w-full items-center justify-center",
						style: { background: `linear-gradient(135deg, ${livePalette.from}, ${livePalette.to})` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-bold tracking-wide",
							style: { color: livePalette.accent },
							children: isAr ? "أضف بانر الغلاف من قسم الهوية بالأسفل" : "Add your cover banner in Identity below"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#np-identity-section",
						className: "absolute end-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/25 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition hover:bg-black/75",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "تخصيص الغلاف والصورة" : "Customize cover & photo"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative px-4 pb-3 pt-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-end gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "-mt-12 shrink-0 sm:-mt-14",
							children: draft.photoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: draft.photoURL,
								alt: draft.displayName || "Avatar",
								className: `h-20 w-20 shrink-0 rounded-full border-4 object-cover shadow-lg sm:h-24 sm:w-24 ${isLight ? "border-white bg-white" : "border-[#111128] bg-[#111128]"}`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 text-lg font-black shadow-lg sm:h-24 sm:w-24 ${isLight ? "border-white" : "border-[#111128]"}`,
								style: {
									background: livePalette.to,
									color: livePalette.ink
								},
								children: initialsOf(draft.displayName)
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: `truncate text-base font-black sm:text-lg ${s.heading}`,
										children: draft.displayName || (isAr ? "اسمك المهني" : "Your professional name")
									}), profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerificationTrackBadges, {
										profile,
										language,
										isLight
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `truncate text-xs ${s.subtext}`,
									children: draft.headline || draft.organizationName || (isAr ? "أضف مسمّاك المهني وتخصصاتك" : "Add your engineering headline")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex flex-wrap items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: s.chip,
											children: draft.sector
										}),
										availabilityPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400",
											children: isAr ? availabilityPreview.ar : availabilityPreview.en
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded border border-violet-500/40 bg-violet-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-violet-400 tabular-nums",
											children: isAr ? `اكتمال ${completeness.percent}%` : `${completeness.percent}% complete`
										})
									]
								})
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							uid && onOpenPublicPage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenPublicPage(uid),
								"data-testid": "network-profile-open-fb-page",
								className: s.buttonPrimary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
									className: "h-3.5 w-3.5 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "عرض صفحتي المهنية والـ CV" : "View my LinkedIn-style page"]
							}) : null,
							onOpenMessages ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenMessages(),
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
									className: "h-3.5 w-3.5 shrink-0 text-violet-400",
									"aria-hidden": "true"
								}), isAr ? "الماسنجر" : "Messenger"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => onOpenMessages("mail"),
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "h-3.5 w-3.5 shrink-0 text-sky-400",
									"aria-hidden": "true"
								}), isAr ? "البريد الداخلي" : "Platform Mail"]
							})] }) : null,
							onOpenVerify ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenVerify,
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
									"aria-hidden": "true"
								}), isAr ? "توثيق الشهادات" : "Verify tracks"]
							}) : null
						]
					})]
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: `${s.card} min-w-0 p-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-2 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
								className: "h-4 w-4 shrink-0 text-violet-400",
								"aria-hidden": "true"
							}), profile ? isAr ? "تحديث بطاقتك المهنية" : "Update your professional card" : isAr ? "إنشاء بطاقتك المهنية" : "Create your professional card"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [profile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: exportCv,
								"data-testid": "network-profile-export-cv",
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "تصدير السيرة HTML" : "Export HTML CV"]
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `text-[10px] ${s.muted}`,
								children: isAr ? `اكتمال البطاقة ${completeness.percent}%` : `Card completeness ${completeness.percent}%`
							})]
						})]
					}),
					loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alert",
						"data-testid": "network-profile-load-error",
						className: "mb-2 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] leading-relaxed text-rose-300",
						children: [
							isAr ? `تعذّرت قراءة بطاقتك المحفوظة: ${loadError}` : `Your stored card could not be read: ${loadError}`,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setLoadAttempt((value) => value + 1),
								className: "ms-2 underline",
								children: isAr ? "إعادة المحاولة" : "Retry"
							}),
							cardUnread ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-1 block text-amber-300",
								children: isAr ? "الحقول ظاهرة فارغة لأنها لم تُقرأ لا لأنها فاضية. يمكنك الكتابة والحفظ: سيُحدَّث ما تكتبه فقط، ولن تُمحى الحقول التي تتركها فارغة." : "The fields are empty because they were not read, not because your card is empty. You can type and save: only what you write is updated, and fields you leave empty are not erased."
							}) : null
						]
					}) : null,
					loading && !loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "status",
						className: `mb-2 text-[10px] ${s.muted}`,
						children: isAr ? "جارٍ تحميل البطاقة قبل السماح بالتعديل والحفظ…" : "Loading your card before editing and saving…"
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						disabled: loading || !profileLoaded && !cardUnread,
						className: "min-w-0 border-0 p-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid min-w-0 gap-2 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "الاسم الكامل" : "Full name",
										error: errorsByField.get("displayName"),
										htmlFor: "np-name",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-name",
											className: s.input,
											value: draft.displayName,
											onChange: (event) => update("displayName", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.displayNameMax,
											autoComplete: "name"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "جهة العمل (أو «مستقل»)" : "Employer (or “Independent”)",
										error: errorsByField.get("organizationName"),
										htmlFor: "np-org",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-org",
											className: s.input,
											value: draft.organizationName,
											onChange: (event) => update("organizationName", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.organizationMax,
											autoComplete: "organization"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "المسمّى المهني" : "Professional headline",
										error: errorsByField.get("headline"),
										htmlFor: "np-headline",
										className: "sm:col-span-2",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-headline",
											className: s.input,
											value: draft.headline,
											onChange: (event) => update("headline", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.headlineMax,
											placeholder: isAr ? "مثال: مفتش PAUT/TOFD — المستوى II" : "e.g. PAUT/TOFD inspector — Level II"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "الدور الوظيفي القياسي" : "Career Role",
										htmlFor: "np-role",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "np-role",
											className: s.input,
											value: draft.professionalRole,
											onChange: (event) => update("professionalRole", event.target.value),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "",
												children: isAr ? "اختر الدور المهني…" : "Select career role…"
											}), CAREER_ROLES.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: role.id,
												children: isAr ? role.ar : role.en
											}, role.id))]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "القطاع" : "Sector",
										error: errorsByField.get("sector"),
										htmlFor: "np-sector",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											id: "np-sector",
											className: s.input,
											value: draft.sector,
											onChange: (event) => update("sector", event.target.value),
											children: NETWORK_SECTORS.map((sector) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: sector,
												children: sector
											}, sector))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "المدينة" : "City",
										error: errorsByField.get("city"),
										htmlFor: "np-city",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-city",
											className: s.input,
											value: draft.city,
											onChange: (event) => update("city", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.cityMax
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "سنوات الخبرة" : "Years of experience",
										error: errorsByField.get("yearsExperience"),
										htmlFor: "np-years",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-years",
											className: s.input,
											inputMode: "numeric",
											value: draft.yearsExperience,
											onChange: (event) => update("yearsExperience", event.target.value.replace(/[^\d]/g, "")),
											maxLength: 2
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "التخصصات والطرق" : "Specialities and methods",
										error: errorsByField.get("specialtyTrades"),
										htmlFor: "np-specialties",
										className: "sm:col-span-2",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-specialties",
											className: s.input,
											value: draft.specialtyTrades,
											onChange: (event) => update("specialtyTrades", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.specialtyMax,
											placeholder: isAr ? "UT · PAUT/TOFD · RT · فحص لحام" : "UT · PAUT/TOFD · RT · weld inspection"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "الشهادات (إقرار غير موثّق)" : "Certifications (an unverified claim)",
										error: errorsByField.get("certifications"),
										htmlFor: "np-certs",
										className: "sm:col-span-2",
										isLight,
										hint: isAr ? "تُعرض كإقرار منك، ولا تُوسم «مُتحقَّقة» قبل مراجعة جهة الإصدار." : "Shown as your claim, never badged “verified” before the issuer is checked.",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "np-certs",
											className: s.input,
											value: draft.certifications,
											onChange: (event) => update("certifications", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.certificationsMax,
											placeholder: "ASNT UT II · ISO 9712 RT II"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "حالة التفرّغ" : "Availability",
										error: errorsByField.get("availabilityStatus"),
										htmlFor: "np-availability",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											id: "np-availability",
											className: s.input,
											value: draft.availabilityStatus,
											onChange: (event) => update("availabilityStatus", event.target.value),
											children: NETWORK_AVAILABILITY.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: item.id,
												children: isAr ? item.ar : item.en
											}, item.id))
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "سياسة الرسائل المباشرة" : "Direct message policy",
										htmlFor: "np-msg-policy",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											id: "np-msg-policy",
											className: s.input,
											value: draft.messagePolicy,
											onChange: (event) => update("messagePolicy", event.target.value),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "everyone",
													children: isAr ? "الجميع" : "Everyone"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "connections",
													children: isAr ? "اتصالاتي فقط" : "Connections only"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "none",
													children: isAr ? "عدم استقبال رسائل" : "Do not accept messages"
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Labelled, {
										label: isAr ? "نبذة" : "Bio",
										error: errorsByField.get("bio"),
										htmlFor: "np-bio",
										className: "sm:col-span-2",
										isLight,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											id: "np-bio",
											className: `${s.input} resize-none`,
											rows: 3,
											value: draft.bio,
											onChange: (event) => update("bio", event.target.value),
											maxLength: NETWORK_PROFILE_LIMITS.bioMax
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CvStructuredField, {
										idPrefix: "np-exp",
										label: isAr ? "الخبرة العملية والمناصب (سيرة ذاتية منظمة)" : "Experience Timeline (Structured CV)",
										value: draft.experienceSummary,
										maxLength: 1200,
										isAr,
										isLight,
										titlePlaceholder: isAr ? "المسمى الوظيفي (مثال: Senior PAUT Inspector)" : "Role title (e.g. Senior PAUT Inspector)",
										subtitlePlaceholder: isAr ? "الشركة / المؤسسة" : "Company / Employer",
										periodPlaceholder: isAr ? "الفترة (مثال: 2021 - الآن)" : "Period (e.g. 2021 - Present)",
										locationPlaceholder: isAr ? "المدينة / الدولة" : "Location",
										detailsPlaceholder: isAr ? "أبرز المسؤوليات والإنجازات…" : "Key scope & achievements…",
										textPlaceholder: isAr ? "أبرز الأدوار والمشاريع السابقة…" : "Key roles, oil & gas shutdowns, QA audits…",
										onChange: (val) => update("experienceSummary", val)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CvStructuredField, {
										idPrefix: "np-edu",
										label: isAr ? "التعليم والتأهيل الأكاديمي" : "Education & Training",
										value: draft.educationSummary,
										maxLength: 600,
										isAr,
										isLight,
										titlePlaceholder: isAr ? "الدرجة / البرنامج التدريبي" : "Degree / Program",
										subtitlePlaceholder: isAr ? "الجامعة / المعهد" : "University / Institute",
										periodPlaceholder: isAr ? "السنة / الفترة" : "Period",
										locationPlaceholder: isAr ? "المكان" : "Location",
										detailsPlaceholder: isAr ? "التخصص أو التقدير…" : "Specialization / honors…",
										textPlaceholder: isAr ? "الدرجة العلمية / الدورات المرجعية…" : "Degree, NDT training school…",
										onChange: (val) => update("educationSummary", val)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CvStructuredField, {
										idPrefix: "np-proj",
										label: isAr ? "أبرز المشاريع الميدانية" : "Field Projects Portfolio",
										value: draft.projectsSummary,
										maxLength: 800,
										isAr,
										isLight,
										titlePlaceholder: isAr ? "اسم المشروع" : "Project name",
										subtitlePlaceholder: isAr ? "العميل / المنشأة" : "Client / Facility",
										periodPlaceholder: isAr ? "السنة / المدة" : "Period",
										locationPlaceholder: isAr ? "الموقع" : "Site / Location",
										detailsPlaceholder: isAr ? "نطاق الفحص أو الإنجاز…" : "Inspection scope / deliverables…",
										textPlaceholder: isAr ? "مشاريع الفحص والاختبارات…" : "Key pipeline, refinery or vessel projects…",
										onChange: (val) => update("projectsSummary", val)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `block text-[10px] font-bold ${s.subtext}`,
											children: isAr ? "مجالات هندسية مرتبطة (حتى 8)" : "Related engineering fields (up to 8)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 flex flex-wrap gap-1",
											children: RELATED_ENGINEERING_FIELDS.map((field) => {
												const active = draft.relatedFields.includes(field.id);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-pressed": active,
													onClick: () => toggleField(field.id),
													className: `rounded-full border px-2 py-0.5 text-[10px] transition cursor-pointer ${active ? "border-violet-400 bg-violet-500/20 font-bold text-violet-300" : isLight ? "border-slate-300 bg-slate-50 text-slate-700 hover:border-violet-400" : "border-[#2b2b52] bg-[#0f0f22] text-slate-300 hover:border-violet-400/50"}`,
													children: isAr ? field.ar : field.en
												}, field.id);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `block text-[10px] font-bold ${s.subtext}`,
											children: isAr ? "لغات العمل" : "Working languages"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-1 flex flex-wrap gap-1",
											children: PROFILE_LANGUAGES.map((lang) => {
												const active = draft.languages.includes(lang.id);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"aria-pressed": active,
													onClick: () => toggleLanguageChoice(lang.id),
													className: `rounded-full border px-2 py-0.5 text-[10px] transition cursor-pointer ${active ? "border-emerald-400 bg-emerald-500/20 font-bold text-emerald-300" : isLight ? "border-slate-300 bg-slate-50 text-slate-700 hover:border-violet-400" : "border-[#2b2b52] bg-[#0f0f22] text-slate-300 hover:border-violet-400/50"}`,
													children: isAr ? lang.ar : lang.en
												}, lang.id);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 sm:col-span-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mb-1 flex flex-wrap items-center justify-between gap-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[11px] font-bold ${s.heading}`,
													children: isAr ? "المهارات" : "Skills"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `text-[10px] ${s.muted}`,
													children: isAr ? `${selectedSkills.length}/${NETWORK_SKILL_LIMITS.maxSkills} — تزكيات الزملاء لا تُعدّ شهادات` : `${selectedSkills.length}/${NETWORK_SKILL_LIMITS.maxSkills} — peer endorsements, not certificates`
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `mb-1.5 text-[10px] leading-relaxed ${s.muted}`,
												children: isAr ? "اختر من القائمة المغلقة حتى يجدك بقية الأعضاء بنفس المفردات. المهارة إقرار منك، والتزكية رأي زميل — ولا واحدة منهما شهادة موثّقة." : "Pick from the closed list so members can find you with the same vocabulary. A skill is your claim, an endorsement is a colleague’s word — neither is a verified certificate."
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "min-w-0 space-y-1.5",
												children: NETWORK_SKILL_GROUPS.map((group) => {
													const groupSkills = NETWORK_SKILLS.filter((skill) => skill.group === group.id);
													if (groupSkills.length === 0) return null;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: `mb-1 text-[10px] font-bold ${s.subtext}`,
															children: isAr ? group.ar : group.en
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
															className: "flex min-w-0 flex-wrap gap-1",
															children: groupSkills.map((skill) => {
																const active = selectedSkills.includes(skill.id);
																return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	"data-testid": `np-skill-${skill.id}`,
																	"aria-pressed": active,
																	onClick: () => {
																		const next = toggleSkill(draft.skills, skill.id);
																		update("skills", next.value);
																		setSkillLimitHit(next.rejected === "limit");
																	},
																	className: `min-w-0 rounded-full border px-2 py-0.5 text-[10px] transition ${active ? "border-violet-400/60 bg-violet-500/20 text-violet-300" : isLight ? "border-slate-300 bg-slate-50 text-slate-700 hover:border-violet-400" : "border-[#2b2b52] bg-[#0f0f22] text-slate-300 hover:border-violet-400/40 hover:text-violet-100"}`,
																	children: isAr ? skill.ar : skill.en
																}, skill.id);
															})
														})]
													}, group.id);
												})
											}),
											skillLimitHit ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												role: "status",
												className: "mt-1 text-[10px] text-amber-400",
												children: isAr ? `الحد ${NETWORK_SKILL_LIMITS.maxSkills} مهارة — أزل واحدة قبل الإضافة.` : `The limit is ${NETWORK_SKILL_LIMITS.maxSkills} skills — remove one first.`
											}) : null
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NetworkIdentityFields, {
									language,
									draft,
									user: account?.user ?? null,
									uploadEnabled,
									errors: errorsByField,
									onChange: update,
									onBusyChange: setMediaBusy
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: `flex items-center gap-2 text-[11px] ${s.subtext}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: draft.isPublished,
										onChange: (event) => update("isPublished", event.target.checked),
										className: "h-3.5 w-3.5 shrink-0 accent-violet-500"
									}), isAr ? "إظهار البطاقة في دليل الأعضاء (يمكن إخفاؤها في أي وقت)" : "Show this card in the member directory (you can hide it any time)"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: `flex items-center gap-2 text-[11px] ${s.subtext}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: draft.shareAcademyProgress,
										onChange: (event) => update("shareAcademyProgress", event.target.checked),
										className: "h-3.5 w-3.5 shrink-0 accent-violet-500"
									}), isAr ? "إظهار ملخص إنجازي في الأكاديمية اختيارياً في صفحتي العامة" : "Opt in to share my INSCO Academy learning milestones on my public profile"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "submit",
										disabled: loading || !profileLoaded && !cardUnread || mediaBusy || save.status === "saving",
										"aria-describedby": errors.length > 0 ? "network-save-blockers" : void 0,
										className: s.buttonPrimary,
										children: [save.status === "saving" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-3.5 w-3.5 shrink-0 animate-spin",
											"aria-hidden": "true"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), profile ? isAr ? "حفظ التعديلات" : "Save changes" : isAr ? "إنشاء البطاقة" : "Create the card"]
									}),
									mediaBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										role: "status",
										className: "text-[10px] text-amber-400",
										children: isAr ? "انتظر انتهاء تجهيز الصورة قبل حفظ البطاقة." : "Wait for the image to finish processing before saving."
									}) : null,
									errors.length === 0 || !profileLoaded ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										id: "network-save-blockers",
										"data-testid": "network-save-blockers",
										role: "alert",
										className: "min-w-0 basis-full rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1.5 text-[10px] leading-relaxed text-amber-300",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold",
												children: blockers.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
												className: "mt-1 space-y-0.5",
												children: [blockers.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
													className: "flex flex-wrap items-baseline gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => jumpToField(item.anchor),
														className: "min-w-0 font-bold text-amber-200 underline decoration-dotted underline-offset-2",
														children: item.label
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "min-w-0",
														children: `— ${item.message}`
													})]
												}, item.field)), blockers.count > blockers.items.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isAr ? `و${blockers.count - blockers.items.length} غيرها.` : `and ${blockers.count - blockers.items.length} more.` }) : null]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 opacity-80",
												children: blockers.hint
											})
										]
									}),
									save.status === "saved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										role: "status",
										className: "text-[10px] font-bold text-emerald-400",
										children: isAr ? "تم الحفظ في حسابك." : "Saved to your account."
									}) : null,
									save.status === "changed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										role: "status",
										className: "text-[10px] text-amber-400",
										children: isAr ? "حُفظت النسخة السابقة. لديك تعديلات أحدث لم تُحفظ؛ اضغط حفظ مرة أخرى." : "The previous version was saved. You have newer unsaved edits; save again."
									}) : null,
									save.status === "error" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										role: "alert",
										className: "text-[10px] text-rose-400",
										children: save.message
									}) : null
								]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `${s.card} p-3`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: `flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
							className: "h-3.5 w-3.5 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), isAr ? "حالة البطاقة" : "Card status"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: `mt-1.5 space-y-1 text-[10px] ${s.subtext}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: isAr ? `منشورة: ${draft.isPublished ? "نعم" : "لا"}` : `Published: ${draft.isPublished ? "yes" : "no"}` }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: loading ? isAr ? "جارٍ التحميل…" : "Loading…" : isAr ? "مزامنة مع حسابك" : "Synced with your account" }),
							completeness.missingAr.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: s.muted,
								children: isAr ? `ناقص: ${completeness.missingAr.join(" · ")}` : `Missing: ${completeness.missingEn.join(" · ")}`
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "text-emerald-400",
								children: isAr ? "البطاقة مكتملة." : "The card is complete."
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-[10px] leading-relaxed text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-1 flex items-center gap-1.5 text-[11px] font-bold text-emerald-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
							className: "h-3.5 w-3.5 shrink-0",
							"aria-hidden": "true"
						}), isAr ? "الفرق الذي لا نخلطه" : "The difference we do not blur"]
					}), isAr ? "إقرارك بالشهادة شيء، والتحقق منها شيء آخر: لا شارة «مؤهل مُتحقَّق» تظهر من هنا، بل من مراجعة يدوية لجهة الإصدار في مسار التوثيق." : "Your claim is one thing, verification another: no “credential verified” badge appears from this form, only from a manual check with the issuer in the verification track."]
				})]
			})]
		})]
	});
};
var Labelled = ({ label, htmlFor, error, hint, className = "", isLight = false, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: `min-w-0 ${className}`,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor,
			className: `block text-[10px] font-bold ${isLight ? "text-slate-700" : "text-slate-400"}`,
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-0.5",
			children
		}),
		error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-0.5 text-[10px] text-rose-400",
			children: error
		}) : hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: `mt-0.5 text-[10px] ${isLight ? "text-slate-500" : "text-slate-500"}`,
			children: hint
		}) : null
	]
});
var Notice = ({ tone, testId, isAr = true, isLight = false, icon, titleAr, titleEn, bodyAr, bodyEn }) => {
	const s = networkSurface(isLight);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": testId,
		className: tone === "warning" ? "rounded-xl border border-amber-500/30 bg-amber-500/10 p-4" : `${s.card} p-4`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex items-center gap-2 text-sm font-bold ${s.heading}`,
				children: [icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0",
					children: isAr ? titleAr : titleEn
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`,
				children: isAr ? bodyAr : bodyEn
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: isAr ? bodyEn : bodyAr
			})
		]
	});
};
var CvStructuredField = ({ idPrefix, label, value, maxLength, isAr, isLight, titlePlaceholder, subtitlePlaceholder, periodPlaceholder, locationPlaceholder, detailsPlaceholder, textPlaceholder, onChange }) => {
	const s = networkSurface(isLight);
	const [rawMode, setRawMode] = (0, import_react.useState)(false);
	const [adding, setAdding] = (0, import_react.useState)(false);
	const [newItem, setNewItem] = (0, import_react.useState)({
		title: "",
		subtitle: "",
		period: "",
		location: "",
		details: ""
	});
	const entries = (0, import_react.useMemo)(() => parseCvEntries(value), [value]);
	const appendEntry = () => {
		if (!newItem.title.trim()) return;
		onChange(serializeCvEntries([...entries, newItem], maxLength));
		setNewItem({
			title: "",
			subtitle: "",
			period: "",
			location: "",
			details: ""
		});
		setAdding(false);
	};
	const removeEntry = (idx) => {
		const remaining = entries.filter((_, i) => i !== idx);
		onChange(serializeCvEntries(remaining, maxLength));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `${s.subCard} min-w-0 space-y-2 p-2.5 sm:col-span-2`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					htmlFor: `${idPrefix}-raw`,
					className: `flex items-center gap-1.5 text-[10px] font-bold ${s.heading}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
							className: "h-3.5 w-3.5 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `font-mono text-[9px] tabular-nums ${s.muted}`,
							children: [
								value.length,
								"/",
								maxLength
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							setRawMode(false);
							setAdding((v) => !v);
						},
						"data-testid": `${idPrefix}-add-toggle`,
						className: "inline-flex items-center gap-1 rounded border border-violet-500/40 bg-violet-500/10 px-2 py-0.5 text-[10px] font-bold text-violet-300 transition cursor-pointer hover:border-violet-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						}), adding ? isAr ? "إلغاء" : "Cancel" : isAr ? "إضافة بند CV" : "Add CV item"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setRawMode((v) => !v),
						className: `text-[10px] font-bold underline cursor-pointer ${s.muted}`,
						children: rawMode ? isAr ? "عرض كبطاقات" : "Cards view" : isAr ? "تحرير نص حر" : "Plain text"
					})]
				})]
			}),
			adding && !rawMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/5 p-2 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newItem.title,
						onChange: (e) => setNewItem((prev) => ({
							...prev,
							title: e.target.value
						})),
						placeholder: titlePlaceholder,
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newItem.subtitle ?? "",
						onChange: (e) => setNewItem((prev) => ({
							...prev,
							subtitle: e.target.value
						})),
						placeholder: subtitlePlaceholder,
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newItem.period ?? "",
						onChange: (e) => setNewItem((prev) => ({
							...prev,
							period: e.target.value
						})),
						placeholder: periodPlaceholder,
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newItem.location ?? "",
						onChange: (e) => setNewItem((prev) => ({
							...prev,
							location: e.target.value
						})),
						placeholder: locationPlaceholder,
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: newItem.details ?? "",
						onChange: (e) => setNewItem((prev) => ({
							...prev,
							details: e.target.value
						})),
						placeholder: detailsPlaceholder,
						className: `${s.input} sm:col-span-2`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end sm:col-span-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: appendEntry,
							disabled: !newItem.title.trim(),
							"data-testid": `${idPrefix}-add-save`,
							className: s.buttonPrimary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "إدراج في السيرة الذاتية" : "Add to CV"]
						})
					})
				]
			}) : null,
			rawMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: `${idPrefix}-raw`,
				className: `${s.input} resize-y`,
				rows: 3,
				value,
				onChange: (event) => onChange(event.target.value),
				maxLength,
				placeholder: textPlaceholder
			}) : entries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-1.5",
				children: entries.map((entry, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: `flex items-start justify-between gap-2 rounded-lg border px-2.5 py-1.5 ${isLight ? "border-slate-200 bg-white" : "border-[#232345] bg-[#0b0b18]"}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `truncate text-[11px] font-bold ${s.heading}`,
								children: entry.title
							}),
							[
								entry.subtitle,
								entry.period,
								entry.location
							].filter(Boolean).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `truncate text-[10px] ${s.subtext}`,
								children: [
									entry.subtitle,
									entry.period,
									entry.location
								].filter(Boolean).join(" · ")
							}) : null,
							entry.details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `mt-0.5 text-[10px] ${s.muted}`,
								children: entry.details
							}) : null
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => removeEntry(idx),
						title: isAr ? "حذف البند" : "Remove item",
						className: "rounded p-1 text-rose-400 transition hover:bg-rose-500/10 cursor-pointer shrink-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						})
					})]
				}, `${entry.title}-${idx}`))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				id: `${idPrefix}-raw`,
				className: `${s.input} resize-none`,
				rows: 2,
				value,
				onChange: (event) => {
					setRawMode(true);
					onChange(event.target.value);
				},
				maxLength,
				placeholder: textPlaceholder
			})
		]
	});
};
//#endregion
export { NetworkProfileSection, NetworkProfileSection as default };
