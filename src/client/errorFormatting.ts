function firebaseErrorCode(err: unknown): string | undefined {
  return (err as { code?: string } | null)?.code;
}

export function resolvePortalErrorCode(err: unknown): string {
  const direct = firebaseErrorCode(err);
  if (typeof direct === 'string' && direct.trim()) {
    return direct.trim().toLowerCase().replace(/^firestore\//, '');
  }
  const msg = err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  const lower = msg.toLowerCase();
  if (lower.includes('permission-denied') || lower.includes('insufficient permissions')) return 'permission-denied';
  if (lower.includes('unauthenticated') || lower.includes('not authenticated') || lower.includes('client session changed')) {
    return 'unauthenticated';
  }
  if (lower.includes('already-exists') || lower.includes('already exists')) return 'already-exists';
  if (lower.includes('not-found') || lower.includes('not found')) return 'not-found';
  if (lower.includes('invalid-argument') || lower.includes('invalid company code')) return 'invalid-argument';
  if (lower.includes('failed-precondition')) return 'failed-precondition';
  if (lower.includes('resource-exhausted') || lower.includes('quota')) return 'resource-exhausted';
  if (lower.includes('deadline-exceeded') || lower.includes('timeout')) return 'deadline-exceeded';
  if (lower.includes('unavailable') || lower.includes('offline') || lower.includes('network')) return 'unavailable';
  return 'unknown';
}

export function formatClientProfileError(err: unknown, language: 'ar' | 'en'): string {
  const isAr = language === 'ar';
  switch (resolvePortalErrorCode(err)) {
    case 'unauthenticated':
      return isAr ? 'سجّل الدخول مرة أخرى ثم أعد المحاولة.' : 'Sign in again and retry.';
    case 'permission-denied':
      return isAr
        ? 'قاعدة البيانات رفضت العملية. تأكّد من تفعيل حسابك وصلاحيات الوصول، وتواصل مع دعم إنسكو إذا استمرت المشكلة.'
        : 'The database denied the operation. Check that your account is verified and permitted, or contact INSCO support.';
    case 'already-exists':
      return isAr
        ? 'هذا الكود أو السجل مسجل بالفعل. اختر كوداً آخر ثم أعد المحاولة.'
        : 'This code or record already exists. Choose a different value and retry.';
    case 'not-found':
      return isAr
        ? 'السجل المطلوب غير موجود أو تم حذفه.'
        : 'The requested record could not be found or was removed.';
    case 'invalid-argument':
      return isAr
        ? 'بعض البيانات المدخلة غير صالحة. راجع الحقول ثم أعد المحاولة.'
        : 'Some provided details are invalid. Review the fields and try again.';
    case 'failed-precondition':
      return isAr
        ? 'تعذّر إتمام العملية بسبب حالة حالية للسجل أو فهرس غير مكتمل.'
        : 'Operation blocked by record precondition or missing index.';
    case 'resource-exhausted':
      return isAr
        ? 'تم الوصول إلى حد العمليات المسموح مؤقتاً. انتظر قليلاً ثم أعد المحاولة.'
        : 'Service capacity limit reached temporarily. Please wait a moment and retry.';
    case 'unavailable':
    case 'deadline-exceeded':
      return isAr
        ? 'تعذّر الاتصال بقاعدة البيانات. تحقق من الإنترنت ثم أعد المحاولة.'
        : 'Could not reach the database. Check your internet connection and retry.';
    default:
      return isAr ? 'تعذّر إتمام العملية. أعد المحاولة.' : 'Could not complete the operation. Try again.';
  }
}
