//#region src/network/networkIdentity.ts
/** Mirrors `storage.rules`. */
var NETWORK_MEDIA_LIMITS = {
	photoMaxBytes: 2097152,
	bannerMaxBytes: 4194304,
	/** Storage also checks the content type; this is the same list. */
	acceptedTypes: [
		"image/jpeg",
		"image/png",
		"image/webp"
	],
	bannerWidth: 1200,
	bannerHeight: 400,
	photoWidth: 512,
	photoHeight: 512,
	/** A URL stored on the card (Firestore field) must stay well under the rules' cap. */
	urlMax: 500,
	/**
	* The smallest copy we can keep *inside* the profile document, for projects with
	* no billing account: Firebase Storage refuses to provision a bucket on the free
	* Spark plan, so an https-only field would leave members with no picture at all.
	*
	* These are character counts of the stored `data:image/...;base64,` string, not
	* bytes — base64 costs four characters per three bytes, so 72 000 characters is
	* about 54 KB of WebP. `firestore.rules` (`isMediaRef`) enforces the same two
	* numbers, and `tests/mediaBudget.test.ts` fails if the pair ever drifts.
	*/
	inlinePhotoMaxChars: 4e4,
	inlineBannerMaxChars: 72e3
};
/**
* Who may open `#network/people/<uid>`.
*
* `public`  — anyone with the link, signed in or not (the card is PII-free by design).
* `members` — only a signed-in member with a confirmed email, enforced by the rules,
*             not by hiding a button.
*/
var NETWORK_PROFILE_VISIBILITY = [{
	id: "public",
	ar: "عامة بالرابط",
	en: "Public link",
	hintAr: "أي زائر يفتح الرابط يرى بطاقتك المهنية. لا يُعرض بريدك ولا هاتفك إطلاقاً.",
	hintEn: "Anyone with the link sees your professional card. Your email and phone are never shown."
}, {
	id: "members",
	ar: "للأعضاء المؤكَّدين",
	en: "Confirmed members",
	hintAr: "القواعد تمنع فتح الصفحة قبل تسجيل الدخول وتأكيد البريد. تبقى في الدليل بالاسم فقط.",
	hintEn: "The rules refuse the page until sign-in and email confirmation. You still appear in the directory by name."
}];
function visibilityById(id) {
	return id === "members" ? "members" : "public";
}
var looksLikeHttpUrl = (value) => {
	const trimmed = value.trim();
	if (trimmed === "" || trimmed.length > NETWORK_MEDIA_LIMITS.urlMax) return false;
	return /^https:\/\/[^\s]+$/i.test(trimmed);
};
/**
* A photo or banner URL. HTTPS only: the site itself is served over HTTPS, and an
* `http://` image would be blocked as mixed content — promising a picture that
* cannot load is worse than asking for a proper link.
*/
function isSafeImageUrl(value) {
	return looksLikeHttpUrl(value);
}
/**
* `data:image/webp;base64,…` — a picture carried by the document itself.
*
* Only the three types the upload accepts, only base64, and nothing before or after
* the payload: a browser treats a malformed data URL as a broken image, and a value
* that smuggles `data:text/html` into an `<img src>` is a habit worth refusing here
* rather than trusting every consumer to be careful.
*/
var INLINE_MEDIA_PATTERN = /^data:image\/(webp|jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/;
function isInlineMediaValue(value) {
	return INLINE_MEDIA_PATTERN.test(value.trim());
}
/** The stored character budget for one picture, mirrored by `firestore.rules`. */
function inlineMediaMaxChars(kind) {
	return kind === "photo" ? NETWORK_MEDIA_LIMITS.inlinePhotoMaxChars : NETWORK_MEDIA_LIMITS.inlineBannerMaxChars;
}
/**
* Why a photo/banner value cannot be stored — or `null` when it can.
*
* Two shapes are accepted, and both must also survive the rules:
*
* - `https://…` under 500 characters — an external link;
* - `data:image/…;base64,…` within the inline budget — the picture stored with the
*   card, which is the only way to publish an upload without a billing account.
*/
function mediaValueProblem(value, kind) {
	const trimmed = value.trim();
	if (trimmed === "") return null;
	if (trimmed.startsWith("data:")) {
		if (!isInlineMediaValue(trimmed)) return "bad_inline";
		if (trimmed.length > inlineMediaMaxChars(kind)) return "inline_too_large";
		return null;
	}
	if (trimmed.length > NETWORK_MEDIA_LIMITS.urlMax) return "too_long";
	return /^https:\/\/[^\s]+$/i.test(trimmed) ? null : "scheme";
}
function mediaValueProblemMessage(problem, isAr, kind) {
	const what = kind === "photo" ? isAr ? "الصورة" : "The photo" : isAr ? "البانر" : "The banner";
	switch (problem) {
		case "scheme": return isAr ? `${what} يجب أن تكون رابطاً يبدأ بـ https:// أو صورة مرفوعة تُحفظ مع بطاقتك.` : `${what} must be an https:// link, or an uploaded image kept with your card.`;
		case "too_long": return isAr ? "الرابط أطول من المسموح." : "The link is longer than allowed.";
		case "bad_inline": return isAr ? `${what} المرفقة تالفة. ارفعها من جديد (WebP أو JPG أو PNG).` : `The uploaded ${kind} is malformed. Upload it again (WebP, JPG or PNG).`;
		case "inline_too_large": return isAr ? `${what} أكبر من الحد الذي يمكن حفظه مع البطاقة (${Math.round(inlineMediaMaxChars(kind) / 1e3)} ألف حرف). اختر صورة أصغر أو الصق رابط https.` : `The uploaded ${kind} exceeds what can be stored with the card (${Math.round(inlineMediaMaxChars(kind) / 1e3)} thousand characters). Choose a smaller image, or paste an https link.`;
	}
}
/**
* The «LinkedIn» button points at the member's own profile there. We accept only a
* LinkedIn host, so the button can never be quietly repurposed as a redirect to
* somewhere else on a page that carries INSCO's name.
*/
function inspectLinkedInUrl(value) {
	const trimmed = value.trim();
	if (trimmed === "") return null;
	if (trimmed.length > NETWORK_MEDIA_LIMITS.urlMax) return "too_long";
	if (!/^https:\/\//i.test(trimmed)) return "scheme";
	let host;
	try {
		host = new URL(trimmed).hostname.toLowerCase();
	} catch {
		return "scheme";
	}
	return [
		"linkedin.com",
		"www.linkedin.com",
		"lnkd.in",
		"www.lnkd.in"
	].includes(host) || host.endsWith(".linkedin.com") ? null : "host";
}
function normaliseLinkedInUrl(value) {
	const trimmed = value.trim();
	if (trimmed === "") return "";
	if (/^(www\.)?(linkedin\.com|lnkd\.in)\//i.test(trimmed)) return `https://${trimmed}`;
	return trimmed;
}
function linkedInProblemMessage(problem, isAr) {
	switch (problem) {
		case "empty": return isAr ? "اكتب رابط ملفك على LinkedIn أو اتركه فارغاً." : "Enter your LinkedIn URL, or leave it empty.";
		case "scheme": return isAr ? "الرابط يجب أن يبدأ بـ https:// (مثال: https://www.linkedin.com/in/your-name)." : "The link must start with https:// (e.g. https://www.linkedin.com/in/your-name).";
		case "host": return isAr ? "هذا ليس رابط LinkedIn. نقبل linkedin.com أو lnkd.in فقط." : "That is not a LinkedIn link. Only linkedin.com or lnkd.in are accepted.";
		case "too_long": return isAr ? "الرابط أطول من المسموح." : "The link is longer than allowed.";
	}
}
/**
* Validate a picked file before a single byte leaves the device.
*
* The same two checks exist in `storage.rules`; doing them here as well turns a
* rejected upload into an instant explanation instead of a network error.
*/
function validateMediaFile(file, kind) {
	const maxBytes = kind === "photo" ? NETWORK_MEDIA_LIMITS.photoMaxBytes : NETWORK_MEDIA_LIMITS.bannerMaxBytes;
	const maxMb = Math.round(maxBytes / 1048576);
	if (!NETWORK_MEDIA_LIMITS.acceptedTypes.includes(file.type)) return {
		ar: "الصيغة غير مدعومة. المقبول: JPG أو PNG أو WebP.",
		en: "Unsupported format. Accepted: JPG, PNG or WebP."
	};
	if (file.size > maxBytes) return {
		ar: `الحجم أكبر من ${maxMb} ميجابايت. صغّر الصورة ثم أعد المحاولة.`,
		en: `The file is larger than ${maxMb} MB. Shrink it and try again.`
	};
	if (file.size === 0) return {
		ar: "الملف فارغ.",
		en: "The file is empty."
	};
	return null;
}
function extensionForMime(type) {
	if (type === "image/png") return "png";
	if (type === "image/webp") return "webp";
	return "jpg";
}
/** Where a member's media lives in the bucket; mirrored by `storage.rules`. */
function mediaPath(uid, kind, extension) {
	return `community_profiles/${uid}/${kind}-${Date.now()}.${extension}`;
}
var PALETTES = {
	"الفحص غير الإتلافي": {
		from: "#120b2e",
		to: "#3b1d7a",
		accent: "#a78bfa",
		ink: "#f5f3ff"
	},
	"المعالجة الحرارية": {
		from: "#2a0f0b",
		to: "#7c2d12",
		accent: "#fdba74",
		ink: "#fff7ed"
	},
	"فحص اللحام": {
		from: "#0b1f2a",
		to: "#155e75",
		accent: "#67e8f9",
		ink: "#ecfeff"
	},
	"ضمان وضبط الجودة": {
		from: "#0b2416",
		to: "#166534",
		accent: "#86efac",
		ink: "#f0fdf4"
	},
	"التآكل والمواد": {
		from: "#241a06",
		to: "#854d0e",
		accent: "#fde047",
		ink: "#fefce8"
	},
	"خطوط الأنابيب": {
		from: "#101a2c",
		to: "#1e3a8a",
		accent: "#93c5fd",
		ink: "#eff6ff"
	},
	"السلامة الصناعية": {
		from: "#2a0a14",
		to: "#9f1239",
		accent: "#fda4af",
		ink: "#fff1f2"
	},
	"مقاولات وصيانة صناعية": {
		from: "#171717",
		to: "#3f3f46",
		accent: "#d4d4d8",
		ink: "#fafafa"
	},
	"تعليم وتدريب هندسي": {
		from: "#14103a",
		to: "#4338ca",
		accent: "#c7d2fe",
		ink: "#eef2ff"
	}
};
var FALLBACK_PALETTE = {
	from: "#120b2e",
	to: "#3b1d7a",
	accent: "#a78bfa",
	ink: "#f5f3ff"
};
function bannerPaletteFor(sector) {
	return PALETTES[sector] ?? FALLBACK_PALETTE;
}
/** Up to two initials, so an avatar never has to be an empty circle. */
function initialsOf(name) {
	const words = name.trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return "؟";
	return `${Array.from(words[0])[0] ?? ""}${words.length > 1 ? Array.from(words[words.length - 1])[0] ?? "" : ""}`.toUpperCase();
}
/** Greedy wrap on spaces; a single over-long word is left intact rather than cut. */
function wrapBannerText(text, maxChars, maxLines) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	const lines = [];
	let current = "";
	for (const word of words) {
		const candidate = current === "" ? word : `${current} ${word}`;
		if (Array.from(candidate).length <= maxChars || current === "") current = candidate;
		else {
			lines.push(current);
			current = word;
		}
		if (lines.length === maxLines) break;
	}
	if (lines.length < maxLines && current !== "") lines.push(current);
	return lines;
}
/**
* Turn a card into a banner that says something true.
*
* The generated banner is built from the member's own card only — name, headline,
* organisation, sector, city. It never adds a certification, a badge or a title the
* member has not entered.
*/
function bannerSpecFor(source, language = "ar") {
	const isAr = language === "ar";
	const headline = (source.headline ?? "").trim();
	const meta = [source.organizationName, source.city].map((part) => (part ?? "").trim()).filter(Boolean).join(" · ");
	return {
		width: NETWORK_MEDIA_LIMITS.bannerWidth,
		height: NETWORK_MEDIA_LIMITS.bannerHeight,
		palette: bannerPaletteFor((source.sector ?? "").trim()),
		name: (source.displayName ?? "").trim(),
		headlineLines: headline === "" ? [] : wrapBannerText(headline, isAr ? 46 : 62, 2),
		metaLine: meta,
		initials: initialsOf(source.displayName ?? ""),
		brand: isAr ? "الشبكة الهندسية · إنسكو" : "INSCO Engineering Network",
		rtl: isAr
	};
}
/** The smallest useful check before drawing: a banner without a name is anonymous. */
function canGenerateBanner(source) {
	return (source.displayName ?? "").trim().length >= 2;
}
/**
* Decide what a visitor may see, mirroring the rules.
*
* `profile` is `null` when the document could not be read at all — the rules refuse
* a members-only card to a signed-out reader, and Firestore reports that as a
* permission error, which the caller turns into `private` rather than `missing`.
*/
function publicPageAccess(profile, viewer) {
	if (!profile) return { state: "missing" };
	if (!profile.isPublished) return { state: "not-published" };
	if (visibilityById(profile.profileVisibility) === "members" && !(viewer.signedIn && viewer.verified)) return { state: "private" };
	return { state: "ok" };
}
//#endregion
export { validateMediaFile as _, canGenerateBanner as a, inlineMediaMaxChars as c, linkedInProblemMessage as d, mediaPath as f, publicPageAccess as g, normaliseLinkedInUrl as h, bannerSpecFor as i, inspectLinkedInUrl as l, mediaValueProblemMessage as m, NETWORK_PROFILE_VISIBILITY as n, extensionForMime as o, mediaValueProblem as p, bannerPaletteFor as r, initialsOf as s, NETWORK_MEDIA_LIMITS as t, isSafeImageUrl as u, visibilityById as v };
