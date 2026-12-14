import { t as MediaUploadError } from "./mediaUploadError-B1x-ONtU.js";
import { n as fitsInlineBudget, r as inlinePlanFor } from "./profileMediaService-Bumc85lt.js";
//#region src/client/profileMediaInline.ts
/**
* Publishing a member's photo without any storage bucket.
*
* The free Firebase plan cannot provision Storage (the console says so: «Storage
* requires a billing account (Blaze)»), so an upload needs somewhere else to go.
* The document already has to hold the picture's address; here it holds the picture.
*
* The re-encode is done in the browser, before anything leaves the device, and it is
* a *ladder* rather than one guess: each attempt is drawn at the plan's size, encoded
* to WebP (JPEG as a fallback for browsers that will not encode WebP), and measured
* against the exact character budget the rules enforce. The first attempt that fits
* wins; if none fits, the member is told the real reason instead of being handed a
* broken `<img>`.
*
* Split from `mediaBudget.ts` on purpose: the sizes and the budget arithmetic are
* pure and tested, this file only talks to a canvas.
*/
async function decode(file) {
	if (typeof document === "undefined") return null;
	if (typeof createImageBitmap === "function") try {
		const bitmap = await createImageBitmap(file);
		return {
			source: bitmap,
			width: bitmap.width,
			height: bitmap.height,
			release: () => bitmap.close()
		};
	} catch {}
	const url = URL.createObjectURL(file);
	try {
		const image = await new Promise((resolve) => {
			const element = new Image();
			element.onload = () => resolve(element);
			element.onerror = () => resolve(null);
			element.src = url;
		});
		if (!image) {
			URL.revokeObjectURL(url);
			return null;
		}
		return {
			source: image,
			width: image.naturalWidth || image.width,
			height: image.naturalHeight || image.height,
			release: () => URL.revokeObjectURL(url)
		};
	} catch {
		URL.revokeObjectURL(url);
		return null;
	}
}
/**
* Draw `source` filling a `width × height` canvas, cropping the overflow.
*
* Cover, not contain: a 4:3 phone photo squeezed into a 1200×400 banner would be a
* strip of someone's chin. Cropping keeps the subject at its real proportions.
*/
function drawCover(context, source, sourceWidth, sourceHeight, width, height) {
	if (sourceWidth <= 0 || sourceHeight <= 0) return;
	const scale = Math.max(width / sourceWidth, height / sourceHeight);
	const drawWidth = Math.max(1, Math.round(sourceWidth * scale));
	const drawHeight = Math.max(1, Math.round(sourceHeight * scale));
	const offsetX = Math.round((width - drawWidth) / 2);
	const offsetY = Math.round((height - drawHeight) / 2);
	context.fillStyle = "#0b0f1a";
	context.fillRect(0, 0, width, height);
	context.drawImage(source, offsetX, offsetY, drawWidth, drawHeight);
}
function encode(canvas, type, quality) {
	return new Promise((resolve) => {
		if (typeof canvas.toBlob !== "function") {
			resolve(null);
			return;
		}
		canvas.toBlob((blob) => resolve(blob), type, quality);
	});
}
function toDataUrl(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : "");
		reader.onerror = () => reject(reader.error ?? /* @__PURE__ */ new Error("read failed"));
		reader.readAsDataURL(blob);
	});
}
/**
* Re-encode `file` to a data URL that fits the card's inline budget.
*
* Throws `MediaUploadError('invalid')` when the picture cannot be read at all, and
* the same code with the “too large for the card” wording when every rung of the
* ladder is still over budget — the member can then pick a smaller file or paste a
* link, which is an action, unlike “upload failed”.
*/
async function compressToInlineDataUrl(file, kind) {
	const plan = inlinePlanFor(kind);
	const decoded = await decode(file);
	if (!decoded) throw new MediaUploadError("invalid", "تعذّر قراءة الصورة في هذا المتصفح. جرّب صورة بصيغة JPG أو PNG.", "This browser could not read the image. Try a JPG or PNG file.");
	try {
		for (let attempt = 0; attempt < plan.attempts.length; attempt += 1) {
			const step = plan.attempts[attempt];
			const canvas = document.createElement("canvas");
			canvas.width = step.width;
			canvas.height = step.height;
			const context = canvas.getContext("2d");
			if (!context) break;
			drawCover(context, decoded.source, decoded.width, decoded.height, step.width, step.height);
			const blob = await encode(canvas, step.type, step.quality);
			if (!blob || blob.size === 0) continue;
			const dataUrl = await toDataUrl(blob);
			if (dataUrl === "" || !fitsInlineBudget(dataUrl, kind)) continue;
			return {
				dataUrl,
				width: step.width,
				height: step.height,
				chars: dataUrl.length,
				type: blob.type || step.type,
				attempt
			};
		}
	} finally {
		decoded.release();
	}
	throw new MediaUploadError("invalid", "الصورة كبيرة جداً لتُحفظ مع بطاقتك حتى بعد ضغطها. اختر صورة أبسط أو أبعادها أصغر، أو الصق رابط https للصورة.", "The image is still too large for your card after compression. Choose a simpler or smaller image, or paste an https link to it.");
}
//#endregion
export { compressToInlineDataUrl };
