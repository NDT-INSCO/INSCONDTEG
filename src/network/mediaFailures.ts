/**
 * What a failed image upload actually means.
 *
 * Three different problems reach the browser as one rejected promise: the rules
 * were never deployed to the bucket in use (`storage/unauthorized`), the bucket does
 * not exist in this project (`storage/unknown`), or the network gave up. Reporting
 * all three as “check your connection” sends a member to look for a problem that is
 * not on their side — which is exactly what happened to the profile banner.
 *
 * Pure on purpose: the wording is the contract, and it is tested without Firebase.
 */
export type MediaErrorCode = 'unavailable' | 'invalid' | 'denied' | 'network' | 'quota';

export interface MediaFailure {
  code: MediaErrorCode;
  ar: string;
  en: string;
}

export function mediaFailureFromCode(rawCode: string): MediaFailure {
  const code = (rawCode || '').toLowerCase();
  if (code.includes('unauthorized') || code.includes('permission') || code.includes('forbidden')) {
    return {
      code: 'denied',
      ar: 'قواعد التخزين رفضت هذا الرفع — غالباً لأن قواعد storage.rules غير منشورة على نفس حزمة التخزين التي يكتب إليها الموقع. استخدم «لصق رابط» أو «توليد بانر» مؤقتاً، وأرسل هذه الرسالة للدعم.',
      en: 'The storage rules refused this upload — usually because storage.rules is not deployed to the bucket this site writes to. Use “paste a link” or “generate a banner” meanwhile, and send this message to support.',
    };
  }
  if (code.includes('unknown') || code.includes('not-found') || code.includes('404') || code.includes('bucket')) {
    return {
      code: 'unavailable',
      ar: 'حزمة التخزين نفسها غير متاحة لهذا المشروع. تحتاج تفعيل التخزين في Firebase Console — لن نُوهمك بأن الرفع تم.',
      en: 'The storage bucket itself is not available for this project. Storage must be enabled in the Firebase Console — we will not pretend the upload worked.',
    };
  }
  if (code.includes('quota')) {
    return {
      code: 'quota',
      ar: 'انتهت حصة التخزين. استخدم صورة أصغر أو رابطاً خارجياً https مؤقتاً.',
      en: 'The storage quota is exhausted. Use a smaller image, or an external https link for now.',
    };
  }
  if (
    code.includes('retry-limit') ||
    code.includes('canceled') ||
    code.includes('cancelled') ||
    code.includes('network') ||
    code.includes('cors')
  ) {
    return {
      code: 'network',
      ar: 'تعذّر إكمال الرفع عبر الشبكة. تحقّق من الاتصال ثم أعد المحاولة.',
      en: 'The upload could not complete over the network. Check your connection and try again.',
    };
  }
  return {
    code: 'network',
    ar: `تعذّر الرفع${code ? ` (${code})` : ''}. أعد المحاولة، وإن تكرّر فأرسل هذه الرسالة للدعم.`,
    en: `The upload failed${code ? ` (${code})` : ''}. Try again, and send this message to support if it repeats.`,
  };
}
