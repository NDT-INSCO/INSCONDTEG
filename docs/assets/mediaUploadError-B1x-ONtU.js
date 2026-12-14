//#region src/network/mediaFailures.ts
function mediaFailureFromCode(rawCode) {
	const code = (rawCode || "").toLowerCase();
	if (code.includes("unauthorized") || code.includes("permission") || code.includes("forbidden")) return {
		code: "denied",
		ar: "قواعد التخزين رفضت هذا الرفع — غالباً لأن قواعد storage.rules غير منشورة على نفس حزمة التخزين التي يكتب إليها الموقع. استخدم «لصق رابط» أو «توليد بانر» مؤقتاً، وأرسل هذه الرسالة للدعم.",
		en: "The storage rules refused this upload — usually because storage.rules is not deployed to the bucket this site writes to. Use “paste a link” or “generate a banner” meanwhile, and send this message to support."
	};
	if (code.includes("unknown") || code.includes("not-found") || code.includes("404") || code.includes("bucket")) return {
		code: "unavailable",
		ar: "حزمة التخزين نفسها غير متاحة لهذا المشروع. تحتاج تفعيل التخزين في Firebase Console — لن نُوهمك بأن الرفع تم.",
		en: "The storage bucket itself is not available for this project. Storage must be enabled in the Firebase Console — we will not pretend the upload worked."
	};
	if (code.includes("quota")) return {
		code: "quota",
		ar: "انتهت حصة التخزين. استخدم صورة أصغر أو رابطاً خارجياً https مؤقتاً.",
		en: "The storage quota is exhausted. Use a smaller image, or an external https link for now."
	};
	if (code.includes("retry-limit") || code.includes("canceled") || code.includes("cancelled") || code.includes("network") || code.includes("cors")) return {
		code: "network",
		ar: "تعذّر إكمال الرفع عبر الشبكة. تحقّق من الاتصال ثم أعد المحاولة.",
		en: "The upload could not complete over the network. Check your connection and try again."
	};
	return {
		code: "network",
		ar: `تعذّر الرفع${code ? ` (${code})` : ""}. أعد المحاولة، وإن تكرّر فأرسل هذه الرسالة للدعم.`,
		en: `The upload failed${code ? ` (${code})` : ""}. Try again, and send this message to support if it repeats.`
	};
}
//#endregion
//#region src/client/mediaUploadError.ts
/**
* The one error a failed photo upload raises, in its own module.
*
* It lives alone so the inline (no-bucket) path can throw it without importing the
* service that calls the inline path — a cycle that would turn a rejected upload
* into a module-initialisation error.
*
* The message is bilingual because it is shown verbatim to the member: the code is
* for the support line, the two sentences are for the person holding the phone.
*/
var MediaUploadError = class extends Error {
	code;
	ar;
	en;
	constructor(code, ar, en) {
		super(`${code}: ${en}`);
		this.name = "MediaUploadError";
		this.code = code;
		this.ar = ar;
		this.en = en;
	}
};
/** A failed bucket upload, described by the storage error code rather than guessed. */
function fromStorageError(error) {
	const raw = error?.code;
	const failure = mediaFailureFromCode(typeof raw === "string" ? raw : "");
	return new MediaUploadError(failure.code, failure.ar, failure.en);
}
//#endregion
export { fromStorageError as n, mediaFailureFromCode as r, MediaUploadError as t };
