import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  inMemoryPersistence,
  onAuthStateChanged,
  RecaptchaVerifier,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  signInWithPopup,
  signOut,
  type ConfirmationResult,
  type IdTokenResult,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
import {
  ADMIN_BOOTSTRAP_EMAIL,
  auth,
  db,
  handleFirestoreError,
  isFirebaseConfigured,
  OperationType,
} from '../firebase/config';
import {
  BLUEPRINT_LIMITS,
  clampStr,
  generateNextCompanyCode,
  generateRequestCode,
  sanitizeReportNumber,
  sanitizeUpperCode,
  type ArchiveCategory,
  type AttendanceEventType,
  type AttendanceLog,
  type ClientAccount,
  type ClientApprovalStatus,
  type ClientAuthMethod,
  type ClientRegistrationDraftInput,
  type ClientRequest,
  type ClientRequestStatus,
  type CommunityAvailabilityStatus,
  type CommunityConnection,
  type CommunityNdtMethod,
  type CommunityOpportunity,
  type CommunityOpportunityType,
  type CommunityPost,
  type CommunityPostComment,
  type CommunityPostReaction,
  type CommunityPostType,
  type CommunityReactionType,
  type CommunityWorkspaceProfile,
  type CompanyEmployee,
  type CompanyInspectionReport,
  type CompanyRecord,
  type EmployeeOnlineStatus,
  type NdtReportMethod,
  type ReportStatus,
  type ReportVerdict,
  type RequestUrgency,
  type TechnicalDataPayload,
  type VerificationMethod,
} from './types';
import { evaluateGeofence, resolveSiteCoordinates } from './geofencing';

export function isVerifiedAdminUser(user: User | null): boolean {
  if (!user) return false;
  return Boolean(
    user.emailVerified &&
      user.email?.toLowerCase() === ADMIN_BOOTSTRAP_EMAIL.toLowerCase()
  );
}

export function isVerifiedPortalUser(user: User | null): boolean {
  if (!user) return false;
  if (user.emailVerified) return true;
  return Boolean(
    user.phoneNumber &&
      user.providerData?.some(p => p.providerId === 'phone')
  );
}

export function detectUserAuthMethod(user: User | null): ClientAuthMethod {
  const providers = user?.providerData?.map(p => p.providerId) ?? [];
  if (providers.includes('phone')) return 'phone';
  if (providers.includes('password')) return 'email';
  return 'google';
}

export function normalizePhoneDigits(value: string): string {
  // Accept Arabic and Eastern Arabic numerals in contact/OTP phone inputs.
  return value.replace(/[٠-٩۰-۹]/g, digit => String(digit.charCodeAt(0) & 0xf));
}

export function normalizeE164Phone(raw: string): string {
  const trimmed = normalizePhoneDigits(raw).trim().replace(/[\s\-()]/g, '');
  if (!trimmed) return '';
  if (trimmed.startsWith('+')) return trimmed;
  if (trimmed.startsWith('00')) return `+${trimmed.slice(2)}`;
  // Egyptian mobile shorthand e.g. 010xxxxxxxx -> +2010xxxxxxxx
  if (/^01[0125]\d{8}$/.test(trimmed)) return `+2${trimmed}`;
  return `+${trimmed}`;
}

function firebaseErrorCode(err: unknown): string | undefined {
  return (err as { code?: string } | null)?.code;
}

const SAFE_ERROR_CODE = /^[a-zA-Z0-9._/-]{1,120}$/;

/** The host the reader is on, when there is a document to ask. */
function currentHost(): string {
  try {
    return (typeof window !== 'undefined' && window.location?.hostname) || '';
  } catch {
    return '';
  }
}

/**
 * The error code, printable.
 *
 * The SDK sometimes appends a sentence to the code itself —
 * `auth/api-key-not-valid.-please-pass-a-valid-api-key.` — which is unusable in a
 * support ticket. Only recognised characters survive, and the sentence is cut off at
 * the end of the first path segment, so what is shown is `auth/api-key-not-valid`.
 *
 * This is the code alone, never the error message: Firebase messages can carry the
 * address the reader typed, and that does not belong on screen.
 */
export function firebaseAuthErrorCode(err: unknown): string | null {
  const raw = firebaseErrorCode(err);
  if (typeof raw !== 'string' || !SAFE_ERROR_CODE.test(raw)) return null;
  const segment = /^((?:auth|firestore|storage)\/[a-z0-9-]+)/i.exec(raw);
  return segment ? segment[1] : raw.slice(0, 60);
}

export function formatFirebaseAuthError(err: unknown, language: 'ar' | 'en'): string {
  const isAr = language === 'ar';
  switch (firebaseAuthErrorCode(err) ?? firebaseErrorCode(err)) {
    case 'auth/operation-not-allowed':
    case 'auth/admin-restricted-operation':
      // Both sign-in and sign-up fail together when this switch is off, so the message
      // has to say which switch it is and where it lives — "not enabled" alone sends
      // the reader to support for a setting only the project owner can change.
      return isAr
        ? 'تسجيل الدخول بالبريد وكلمة المرور مغلق في إعدادات مشروع Firebase (Authentication → Sign-in method → Email/Password). فعّله من لوحة Firebase ثم أعد المحاولة، أو ادخل بحساب Google.'
        : 'Email/password sign-in is switched off for the Firebase project (Authentication → Sign-in method → Email/Password). Turn it on in the Firebase console, or sign in with Google.';
    case 'auth/app-not-authorized':
    case 'auth/configuration-not-found':
      return isAr
        ? 'إعداد Firebase لا يطابق هذا الموقع. راجع مفتاح المشروع واسم نطاق قاعدة البيانات مع دعم إنسكو.'
        : 'The Firebase configuration does not match this site. Check the project key and database name with INSCO support.';
    case 'auth/unauthorized-domain': {
      const host = currentHost();
      return isAr
        ? `هذا العنوان (${host || 'الموقع الحالي'}) غير مضاف إلى Authentication → Settings → Authorized domains في مشروع Firebase. أضفه من لوحة Firebase ثم أعد المحاولة.`
        : `This address (${host || 'the current site'}) is not listed under Firebase Authentication → Settings → Authorized domains. Add it in the Firebase console and retry.`;
    }
    case 'auth/email-already-in-use':
      return isAr
        ? 'هذا البريد مسجّل بالفعل. اختر «تسجيل الدخول»، أو استخدم «نسيت كلمة المرور؟».'
        : 'This email is already registered. Sign in or use “Forgot password?”.';
    case 'auth/account-exists-with-different-credential':
      return isAr
        ? 'استخدم طريقة تسجيل الدخول التي أنشأت بها الحساب أول مرة.'
        : 'Use the sign-in method you originally used to create your account.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
    case 'auth/invalid-login-credentials':
    case 'auth/user-not-found':
      return isAr
        ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يمكنك طلب رابط لإعادة تعيين كلمة المرور.'
        : 'Incorrect email or password. You can request a password reset link.';
    case 'auth/invalid-email':
      return isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return isAr
        ? 'كلمة المرور لا تستوفي شروط الحساب. اختر كلمة مرور أطول تجمع بين الأحرف والأرقام والرموز.'
        : 'The password does not meet the account requirements. Use a longer password with letters, numbers and symbols.';
    case 'auth/user-token-expired':
    case 'auth/invalid-user-token':
      return isAr
        ? 'انتهت صلاحية الجلسة. سجّل الخروج ثم ادخل مرة أخرى.'
        : 'Your session has expired. Sign out and sign in again.';
    case 'auth/user-disabled':
      return isAr ? 'الحساب غير متاح. تواصل مع دعم إنسكو.' : 'This account is unavailable. Contact INSCO support.';
    case 'auth/invalid-phone-number':
      return isAr
        ? 'صيغة رقم الهاتف غير صحيحة. اكتبه بالصيغة الدولية مثل +2010XXXXXXXX.'
        : 'Invalid phone number format. Use international format, e.g. +2010XXXXXXXX.';
    case 'auth/invalid-verification-code':
    case 'auth/code-expired':
      return isAr
        ? 'رمز التحقق غير صحيح أو انتهت صلاحيته. اطلب رمزاً جديداً.'
        : 'Invalid or expired SMS verification code. Request a new code.';
    case 'auth/billing-not-enabled':
      return isAr
        ? 'رسائل التحقق غير متاحة حالياً. استخدم البريد الإلكتروني أو حساب Google.'
        : 'SMS verification is currently unavailable. Use email or Google sign-in.';
    case 'auth/too-many-requests':
      return isAr
        ? 'محاولات كثيرة. انتظر بضع دقائق ثم أعد المحاولة.'
        : 'Too many attempts. Wait a few minutes and try again.';
    case 'auth/api-key-not-valid':
    case 'auth/invalid-api-key':
      // The usual cause is not a wrong key but a *restricted* one: the browser key in
      // Google Cloud is limited to certain HTTP referrers, and this site's host is not
      // one of them. Every auth call fails, which looks like "the site is broken".
      return isAr
        ? 'المفتاح العام لخدمة Firebase غير صالح أو مقيّد بنطاقات لا تشمل هذا الموقع. أضف عنوان الموقع إلى قيود المفتاح في Google Cloud (APIs & Services → Credentials → HTTP referrers) ثم أعد المحاولة.'
        : 'The public Firebase key is invalid or restricted to other addresses. Add this site to the key’s HTTP referrers in Google Cloud (APIs & Services → Credentials) and retry.';
    case 'auth/internal-error':
      return isAr
        ? 'خدمة الدخول أعادت خطأً داخلياً. أعد المحاولة بعد قليل، ولو تكرر أرسل رمز الخطأ للدعم.'
        : 'The sign-in service returned an internal error. Retry shortly; if it repeats, send the error code to support.';
    case 'auth/quota-exceeded':
      return isAr
        ? 'تم تجاوز حصة مشروع Firebase اليوم. حاول لاحقاً أو تواصل مع الدعم.'
        : 'The Firebase project quota is exhausted for today. Try later or contact support.';
    case 'auth/app-deleted':
      return isAr
        ? 'مشروع Firebase المرتبط بهذا الموقع لم يعد موجوداً. تواصل مع دعم إنسكو.'
        : 'The Firebase project behind this site no longer exists. Contact INSCO support.';
    case 'auth/argument-error':
    case 'auth/invalid-app-credential':
    case 'auth/missing-app-credential':
    case 'auth/captcha-check-failed':
      return isAr
        ? 'تعذّر التحقق الأمني من الطلب. أعد تحميل الصفحة وجرّب، أو استخدم البريد وكلمة المرور بدل رمز الهاتف.'
        : 'The security check for this request failed. Reload the page and retry, or use email and password instead of the SMS code.';
    case 'auth/timeout':
      return isAr
        ? 'انتهت مدة الاتصال بخدمة الدخول. تحقّق من الشبكة ثم أعد المحاولة.'
        : 'The sign-in service timed out. Check your connection and retry.';
    case 'auth/multi-factor-auth-required':
      return isAr
        ? 'هذا الحساب يحتاج خطوة تحقّق ثانية. تواصل مع دعم إنسكو لإتمامها.'
        : 'This account requires a second verification step. Contact INSCO support to complete it.';
    case 'auth/unauthorized-continue-uri':
    case 'auth/invalid-continue-uri':
      return isAr
        ? 'عنوان العودة غير مسجّل في مشروع Firebase. أضفه في Authentication → Settings → Authorized domains.'
        : 'The return address is not registered with the Firebase project. Add it under Authentication → Settings → Authorized domains.';
    case 'auth/network-request-failed':
      return isAr
        ? 'تعذّر الاتصال بخدمة تسجيل الدخول. تحقق من الإنترنت وحاول مرة أخرى.'
        : 'Could not reach the sign-in service. Check your connection and try again.';
    case 'auth/web-storage-unsupported':
      return isAr
        ? 'المتصفح يمنع حفظ جلسة الدخول. اسمح بتخزين بيانات الموقع أو جرّب متصفحاً آخر.'
        : 'The browser blocked session storage. Allow site storage or try another browser.';
    case 'auth/popup-blocked':
      return isAr
        ? 'المتصفح حظر نافذة دخول Google. اسمح بالنوافذ المنبثقة ثم حاول مجدداً.'
        : 'The browser blocked Google sign-in. Allow popups and try again.';
    case 'auth/popup-closed-by-user':
      return isAr
        ? 'أُغلقت نافذة تسجيل الدخول بحساب Google قبل الإتمام.'
        : 'The Google sign-in window was closed before completing.';
    default:
      return isAr
        ? 'تعذّر إتمام العملية. حاول مرة أخرى، أو تواصل مع دعم إنسكو إذا استمرت المشكلة.'
        : 'Could not complete the operation. Try again or contact INSCO support if it persists.';
  }
}

/**
 * How the current session is being kept, when it is not what the reader asked for.
 *
 * `null` means "exactly as requested". Anything else is worth telling the reader: a
 * browser that refuses storage still lets them in, but only for this tab.
 */
let sessionPersistenceNotice: 'denied' | 'memory' | null = null;

export function clientSessionPersistence(): 'denied' | 'memory' | null {
  return sessionPersistenceNotice;
}

/**
 * Sign in even when the browser refuses to store the session.
 *
 * This used to be a hard failure: `setPersistence` threw, and the whole sign-in or
 * sign-up died with "your browser blocked storage" — which is the normal state in
 * private windows, in-app browsers (WhatsApp/Instagram/Facebook) and Safari with
 * cookies blocked. Refusing to store a session is not a reason to refuse the login:
 * fall back to the other browser store, then to memory, and let the reader work in
 * this tab. Only if even memory fails is there nothing left to do.
 */
async function prepareClientSession(rememberMe: boolean) {
  if (!auth) throw new Error('Firebase Auth is not initialized');
  const wanted = rememberMe ? browserLocalPersistence : browserSessionPersistence;
  const fallbacks = rememberMe
    ? [browserSessionPersistence, inMemoryPersistence]
    : [browserLocalPersistence, inMemoryPersistence];
  sessionPersistenceNotice = null;
  let index = 0;
  for (const persistence of [wanted, ...fallbacks]) {
    try {
      await setPersistence(auth, persistence);
      sessionPersistenceNotice = index === 0 ? null : index === 1 ? 'denied' : 'memory';
      return auth;
    } catch {
      index += 1;
    }
  }
  throw Object.assign(new Error('Could not set browser session persistence'), { code: 'auth/web-storage-unsupported' });
}

export async function signInClientPortalWithGoogle(rememberMe?: boolean): Promise<User> {
  // The corporate QR entry point shares this helper and has no session toggle.
  const clientAuth = rememberMe === undefined ? auth : await prepareClientSession(rememberMe);
  if (!clientAuth) throw new Error('Firebase Auth is not initialized');
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(clientAuth, provider);
  return cred.user;
}

export async function signUpClientPortalWithEmail(
  email: string,
  password: string,
  rememberMe: boolean
): Promise<User> {
  const clientAuth = await prepareClientSession(rememberMe);
  // Account creation signs the user in. Email delivery and saving the draft
  // must report their own outcomes rather than treating it as a failed signup.
  const cred = await createUserWithEmailAndPassword(clientAuth, email.trim(), password);
  return cred.user;
}

export async function signInClientPortalWithEmail(
  email: string,
  password: string,
  rememberMe: boolean
): Promise<User> {
  const clientAuth = await prepareClientSession(rememberMe);
  const cred = await signInWithEmailAndPassword(clientAuth, email.trim(), password);
  return cred.user;
}

export async function confirmClientPortalVerification(user: User, refresh = false): Promise<boolean> {
  if (refresh) await user.reload();
  if (!isVerifiedPortalUser(user)) return false;

  // Firestore authorizes using ID token claims, not the mutable User object.
  const isVerifiedToken = ({ claims, signInProvider }: IdTokenResult) =>
    claims.email_verified === true || (
      signInProvider === 'phone' && typeof claims.phone_number === 'string' && claims.phone_number.length >= 5
    );
  if (!refresh && isVerifiedToken(await user.getIdTokenResult())) return true;
  return isVerifiedToken(await user.getIdTokenResult(true));
}

export async function resendClientVerificationEmail(user: User): Promise<void> {
  await sendEmailVerification(user);
}

export async function sendClientPasswordReset(email: string): Promise<void> {
  if (!auth) throw new Error('Firebase Auth is not initialized');
  try {
    await sendPasswordResetEmail(auth, email.trim());
  } catch (err) {
    // Give the same response for unknown or disabled accounts, even if the
    // Firebase project has not enabled email enumeration protection.
    if (!['auth/user-not-found', 'auth/user-disabled'].includes(firebaseErrorCode(err) ?? '')) throw err;
  }
}

export async function sendClientPhoneOtp(
  rawPhone: string,
  recaptchaContainerId: string,
  rememberMe: boolean
): Promise<ConfirmationResult> {
  const e164Phone = normalizeE164Phone(rawPhone);
  if (!/^\+[1-9]\d{7,14}$/.test(e164Phone)) {
    throw Object.assign(new Error('Invalid phone number'), { code: 'auth/invalid-phone-number' });
  }
  const clientAuth = await prepareClientSession(rememberMe);
  const verifier = new RecaptchaVerifier(clientAuth, recaptchaContainerId, {
    size: 'invisible',
  });
  try {
    return await signInWithPhoneNumber(clientAuth, e164Phone, verifier);
  } finally {
    try {
      verifier.clear();
    } catch {
      // Ignore cleanup error
    }
  }
}

export async function signOutClientPortal(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}

export function observeClientPortalAuth(
  callback: (user: User | null) => void
): Unsubscribe {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export function isPortalFirestoreReady(): boolean {
  return Boolean(isFirebaseConfigured && db && auth);
}

/* -------------------------------------------------------------------------- */
/* 1. Client Registration & Accounts                                          */
/* -------------------------------------------------------------------------- */

const LEGACY_REG_DRAFT_KEY_PREFIX = 'insco_pending_client_reg_v1_';
let pendingRegistration: { uid: string; draft: ClientRegistrationDraftInput } | null = null;

export function isCurrentClientUser(uid: string): boolean {
  return auth?.currentUser?.uid === uid;
}

// Persist only profile fields. Never serialize form credentials or tokens.
function pickRegistrationDraft(value: unknown): ClientRegistrationDraftInput | null {
  if (!value || typeof value !== 'object') return null;
  const source = value as Record<string, unknown>;
  const { fullName, phone, organizationName } = source;
  if (typeof fullName !== 'string' || typeof phone !== 'string' || typeof organizationName !== 'string') return null;
  const draft: ClientRegistrationDraftInput = { fullName, phone, organizationName };
  const optionalFields = [
    'personalEmail', 'jobTitle', 'nationalId', 'secondaryPhone', 'personalAddress',
    'organizationNameEn', 'sector', 'commercialRegNo', 'taxCardNo', 'companyPhone',
    'companyEmail', 'website', 'companyAddress', 'cityGovernorate', 'activeScope', 'requestedCompanyCode',
  ] as const;
  for (const field of optionalFields) {
    const val = source[field];
    if (typeof val === 'string') draft[field] = val;
  }
  if (typeof source.autoCreateCompanyWorkspace === 'boolean') {
    draft.autoCreateCompanyWorkspace = source.autoCreateCompanyWorkspace;
  }
  return draft;
}

export function savePendingRegistrationDraft(uid: string, draft: ClientRegistrationDraftInput): boolean {
  if (!isCurrentClientUser(uid)) return false;
  const safe = pickRegistrationDraft(draft);
  if (!safe) return false;
  pendingRegistration = { uid, draft: safe };
  return true;
}

export function loadPendingRegistrationDraft(uid: string): ClientRegistrationDraftInput | null {
  if (!isCurrentClientUser(uid)) return null;
  if (pendingRegistration?.uid === uid) return pendingRegistration.draft;
  // Recover a legacy draft for its signed-in owner once, without keeping a
  // plaintext copy on disk. New drafts never go to browser storage.
  try {
    const key = `${LEGACY_REG_DRAFT_KEY_PREFIX}${uid}`;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    localStorage.removeItem(key);
    const draft = pickRegistrationDraft(JSON.parse(raw));
    if (!draft) return null;
    pendingRegistration = { uid, draft };
    return draft;
  } catch {
    return null;
  }
}

export function clearPendingRegistrationDraft(uid: string): void {
  if (pendingRegistration?.uid === uid) pendingRegistration = null;
}

export type ClientProfileSaveResult = 'created' | 'updated' | 'existing';

import { formatClientProfileError } from './errorFormatting';
export { formatClientProfileError };

function requireCurrentClient(user: User): void {
  if (!isCurrentClientUser(user.uid)) {
    throw Object.assign(new Error('Client session changed'), { code: 'unauthenticated' });
  }
}

export async function saveClientRegistration(
  user: User,
  input: ClientRegistrationDraftInput,
  { createOnly = false } = {}
): Promise<ClientProfileSaveResult> {
  if (!db) throw new Error('Firestore not initialized');
  requireCurrentClient(user);
  const docRef = doc(db, 'client_accounts', user.uid);
  const reqCode = sanitizeUpperCode(input.requestedCompanyCode ?? '');
  const resolvedEmail = clampStr(input.personalEmail, 160) || clampStr(user.email ?? undefined, 160)
    || `${user.uid.slice(0, 12)}@phone.insco.local`;
  const resolvedPhone = clampStr(input.phone, 40) || clampStr(user.phoneNumber ?? undefined, 40);

  const extendedFields = {
    fullName: clampStr(input.fullName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
    email: resolvedEmail,
    phone: resolvedPhone,
    organizationName: clampStr(input.organizationName, 160),
    requestedCompanyCode: reqCode,
    sector: clampStr(input.sector, 80),
    jobTitle: clampStr(input.jobTitle, 120),
    nationalId: clampStr(input.nationalId, 40),
    secondaryPhone: clampStr(input.secondaryPhone, 40),
    personalAddress: clampStr(input.personalAddress, 240),
    organizationNameEn: clampStr(input.organizationNameEn, 180),
    commercialRegNo: clampStr(input.commercialRegNo, 64),
    taxCardNo: clampStr(input.taxCardNo, 64),
    companyPhone: clampStr(input.companyPhone, 40),
    companyEmail: clampStr(input.companyEmail, 160),
    website: clampStr(input.website, 200),
    companyAddress: clampStr(input.companyAddress, 240),
    cityGovernorate: clampStr(input.cityGovernorate, 100),
    activeScope: clampStr(input.activeScope, 1000),
  };

  // Use the server record, not a possibly stale snapshot, to decide between
  // create and update. Automatic onboarding must not overwrite any existing
  // profile, including one saved in another tab during the verification flow.
  return runTransaction(db, async transaction => {
    const snapshot = await transaction.get(docRef);
    requireCurrentClient(user);
    if (snapshot.exists()) {
      if (createOnly) return 'existing';
      transaction.update(docRef, { ...extendedFields, updatedAt: serverTimestamp() });
      return 'updated';
    }
    const isAdmin = isVerifiedAdminUser(user);
    transaction.set(docRef, {
      uid: user.uid,
      ...extendedFields,
      authMethod: detectUserAuthMethod(user),
      assignedCompanyId: '',
      assignedCompanyCode: '',
      role: isAdmin ? 'admin' : 'client',
      approvalStatus: isAdmin ? 'approved' : 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return 'created';
  });
}

export async function createInitialCompanyFromRegistration(
  user: User,
  draft: ClientRegistrationDraftInput
): Promise<CompanyRecord> {
  requireCurrentClient(user);
  return createCompanyWithUniqueCode(user.uid, {
    nameAr: draft.organizationName.trim(),
    nameEn: (draft.organizationNameEn || draft.organizationName).trim(),
    archiveCategory: 'new_onboarding',
    hasActiveTestingDossier: true,
    sector: draft.sector?.trim() || 'Industrial & Contracting',
    commercialRegNo: draft.commercialRegNo?.trim(),
    // Company dossiers may later be reassigned. Only copy explicitly
    // provided company contacts, never the registrant’s personal details.
    contactEmail: draft.companyEmail?.trim(),
    contactPhone: draft.companyPhone?.trim(),
    projectLocation: (draft.cityGovernorate || draft.companyAddress || '').trim(),
    activeScope: draft.activeScope?.trim(),
    legacySinceYear: String(new Date().getFullYear()),
    assignedClientUid: user.uid,
  });
}

export function subscribeMyClientAccount(
  uid: string,
  onData: (account: ClientAccount | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData(null);
    return () => {};
  }
  return onSnapshot(
    doc(db, 'client_accounts', uid),
    { includeMetadataChanges: true },
    snap => {
      if (!isCurrentClientUser(uid) || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      onData(snap.exists() ? (snap.data() as ClientAccount) : null);
    },
    onError
  );
}

export async function adminApproveAndLinkClientAccount(params: {
  clientUid: string;
  approvalStatus: ClientApprovalStatus;
  company: CompanyRecord | null;
}): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `client_accounts/${params.clientUid}`;
  const batch = writeBatch(db);

  batch.update(doc(db, 'client_accounts', params.clientUid), {
    approvalStatus: params.approvalStatus,
    assignedCompanyId: params.company?.id ?? '',
    assignedCompanyCode: params.company?.companyCode ?? '',
    updatedAt: serverTimestamp(),
  });

  try {
    if (params.company) {
      batch.update(doc(db, 'companies', params.company.id), {
        assignedClientUid: params.clientUid,
        updatedAt: serverTimestamp(),
      });
      // Sync existing reports inside this company so client list queries see them
      const reportsSnap = await getDocs(
        collection(db, 'companies', params.company.id, 'reports')
      );
      for (const rDoc of reportsSnap.docs) {
        batch.update(rDoc.ref, {
          assignedClientUid: params.clientUid,
          updatedAt: serverTimestamp(),
        });
      }
    }

    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

/* -------------------------------------------------------------------------- */
/* 2. Client Requests Intake                                                  */
/* -------------------------------------------------------------------------- */

export async function createClientRequest(
  user: User,
  input: {
    companyName: string;
    companyCode?: string;
    contactName: string;
    phone: string;
    serviceMethods: string[];
    projectLocation: string;
    urgency: RequestUrgency;
    scopeSummary: string;
  }
): Promise<string> {
  if (!db) throw new Error('Firestore not initialized');
  const path = 'client_requests';
  const requestCode = generateRequestCode();
  const cleanMethods = input.serviceMethods
    .map(m => clampStr(m, 32))
    .filter(Boolean)
    .slice(0, BLUEPRINT_LIMITS.MAX_METHODS_PER_REQUEST);

  try {
    await addDoc(collection(db, 'client_requests'), {
      requestCode,
      submittedByUid: user.uid,
      submittedByEmail: clampStr(user.email || 'client@insco.local', 160),
      companyName: clampStr(input.companyName, 160),
      companyCode: sanitizeUpperCode(input.companyCode ?? ''),
      contactName: clampStr(input.contactName, 120),
      phone: clampStr(input.phone, 40),
      serviceMethods: cleanMethods.length > 0 ? cleanMethods : ['NDT'],
      projectLocation: clampStr(input.projectLocation, 180),
      urgency: input.urgency,
      scopeSummary: clampStr(input.scopeSummary, BLUEPRINT_LIMITS.REQUEST_SCOPE_MAX),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return requestCode;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function adminUpdateClientRequest(
  requestId: string,
  updates: {
    status: ClientRequestStatus;
    adminNotes?: string;
    companyCode?: string;
  }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `client_requests/${requestId}`;
  try {
    await updateDoc(doc(db, 'client_requests', requestId), {
      status: updates.status,
      adminNotes: clampStr(updates.adminNotes, BLUEPRINT_LIMITS.ADMIN_NOTES_MAX),
      companyCode: sanitizeUpperCode(updates.companyCode ?? ''),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeClientRequests(
  uid: string,
  isAdmin: boolean,
  onData: (requests: ClientRequest[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'client_requests';
  const q = isAdmin
    ? query(collection(db, 'client_requests'), orderBy('createdAt', 'desc'))
    : query(collection(db, 'client_requests'), where('submittedByUid', '==', uid));

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    snap => {
      if (!isCurrentClientUser(uid) || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      const requests = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<ClientRequest, 'id'>),
      }));
      if (!isAdmin) requests.sort((a, b) => createdAtMs(b.createdAt) - createdAtMs(a.createdAt));
      onData(requests);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Companies Archive (Unique Company Code + Active Testing Flag)           */
/* -------------------------------------------------------------------------- */

export async function createCompanyWithUniqueCode(
  creatorUid: string,
  input: {
    companyCode?: string;
    nameAr: string;
    nameEn: string;
    archiveCategory: ArchiveCategory;
    hasActiveTestingDossier: boolean;
    sector: string;
    commercialRegNo?: string;
    contactPerson?: string;
    contactEmail?: string;
    contactPhone?: string;
    projectLocation?: string;
    activeScope?: string;
    legacySinceYear?: string;
    assignedClientUid?: string;
    siteLat?: number;
    siteLng?: number;
    geofenceRadiusMeters?: number;
  }
): Promise<CompanyRecord> {
  if (!db) throw new Error('Firestore not initialized');
  const companyRef = doc(collection(db, 'companies'));
  // The private archive cannot list everyone else's codes. Derive a code
  // for self-service onboarding from the unique document ID instead.
  const companyCode = sanitizeUpperCode(input.companyCode ?? `INS-CO-${companyRef.id}`);
  if (
    companyCode.length < BLUEPRINT_LIMITS.COMPANY_CODE_MIN ||
    !BLUEPRINT_LIMITS.COMPANY_CODE_REGEX.test(companyCode)
  ) {
    throw Object.assign(new Error('Invalid company code format'), { code: 'invalid-argument' });
  }

  const codeRef = doc(db, 'company_codes', companyCode);
  const path = `companies/${companyRef.id}`;

  const siteCoords = resolveSiteCoordinates({
    siteLat: input.siteLat,
    siteLng: input.siteLng,
    geofenceRadiusMeters: input.geofenceRadiusMeters,
    projectLocation: input.projectLocation,
  });

  const payload = {
    companyCode,
    nameAr: clampStr(input.nameAr, BLUEPRINT_LIMITS.NAME_MAX),
    nameEn: clampStr(input.nameEn, BLUEPRINT_LIMITS.NAME_MAX),
    archiveCategory: input.archiveCategory,
    hasActiveTestingDossier: input.hasActiveTestingDossier,
    sector: clampStr(input.sector, 100),
    commercialRegNo: clampStr(input.commercialRegNo, 64),
    contactPerson: clampStr(input.contactPerson, 120),
    contactEmail: clampStr(input.contactEmail, 160),
    contactPhone: clampStr(input.contactPhone, 40),
    projectLocation: clampStr(input.projectLocation, 180),
    activeScope: clampStr(input.activeScope, BLUEPRINT_LIMITS.SCOPE_MAX),
    assignedClientUid: clampStr(input.assignedClientUid ?? creatorUid, 128),
    legacySinceYear: clampStr(input.legacySinceYear, 16),
    reportsCount: 0,
    siteLat: siteCoords.lat,
    siteLng: siteCoords.lng,
    geofenceRadiusMeters: siteCoords.geofenceRadiusMeters,
    createdByUid: creatorUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const batch = writeBatch(db);
  batch.set(companyRef, payload);
  batch.set(codeRef, {
    companyCode,
    companyId: companyRef.id,
    createdByUid: creatorUid,
    createdAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }

  return {
    id: companyRef.id,
    ...payload,
  };
}

export async function updateCompanyRecord(
  companyId: string,
  updates: Partial<
    Pick<
      CompanyRecord,
      | 'nameAr'
      | 'nameEn'
      | 'archiveCategory'
      | 'hasActiveTestingDossier'
      | 'sector'
      | 'commercialRegNo'
      | 'contactPerson'
      | 'contactEmail'
      | 'contactPhone'
      | 'projectLocation'
      | 'activeScope'
      | 'legacySinceYear'
      | 'siteLat'
      | 'siteLng'
      | 'geofenceRadiusMeters'
    >
  >
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `companies/${companyId}`;
  try {
    await updateDoc(doc(db, 'companies', companyId), {
      ...(updates.nameAr !== undefined && { nameAr: clampStr(updates.nameAr, 180) }),
      ...(updates.nameEn !== undefined && { nameEn: clampStr(updates.nameEn, 180) }),
      ...(updates.archiveCategory !== undefined && { archiveCategory: updates.archiveCategory }),
      ...(updates.hasActiveTestingDossier !== undefined && {
        hasActiveTestingDossier: updates.hasActiveTestingDossier,
      }),
      ...(updates.sector !== undefined && { sector: clampStr(updates.sector, 100) }),
      ...(updates.commercialRegNo !== undefined && {
        commercialRegNo: clampStr(updates.commercialRegNo, 64),
      }),
      ...(updates.contactPerson !== undefined && {
        contactPerson: clampStr(updates.contactPerson, 120),
      }),
      ...(updates.contactEmail !== undefined && {
        contactEmail: clampStr(updates.contactEmail, 160),
      }),
      ...(updates.contactPhone !== undefined && {
        contactPhone: clampStr(updates.contactPhone, 40),
      }),
      ...(updates.projectLocation !== undefined && {
        projectLocation: clampStr(updates.projectLocation, 180),
      }),
      ...(updates.activeScope !== undefined && {
        activeScope: clampStr(updates.activeScope, BLUEPRINT_LIMITS.SCOPE_MAX),
      }),
      ...(updates.legacySinceYear !== undefined && {
        legacySinceYear: clampStr(updates.legacySinceYear, 16),
      }),
      ...(typeof updates.siteLat === 'number' && Number.isFinite(updates.siteLat) && {
        siteLat: Math.max(-90, Math.min(90, updates.siteLat)),
      }),
      ...(typeof updates.siteLng === 'number' && Number.isFinite(updates.siteLng) && {
        siteLng: Math.max(-180, Math.min(180, updates.siteLng)),
      }),
      ...(typeof updates.geofenceRadiusMeters === 'number' &&
        Number.isFinite(updates.geofenceRadiusMeters) && {
          geofenceRadiusMeters: Math.max(
            BLUEPRINT_LIMITS.MIN_GEOFENCE_RADIUS_M,
            Math.min(BLUEPRINT_LIMITS.MAX_GEOFENCE_RADIUS_M, Math.round(updates.geofenceRadiusMeters))
          ),
        }),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeCompanies(
  uid: string,
  isAdmin: boolean,
  onData: (companies: CompanyRecord[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'companies';
  const q = isAdmin
    ? query(collection(db, 'companies'), orderBy('companyCode', 'asc'))
    : query(collection(db, 'companies'), where('assignedClientUid', '==', uid));

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    snap => {
      if (!isCurrentClientUser(uid) || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<CompanyRecord, 'id'>),
      }));
      list.sort((a, b) => a.companyCode.localeCompare(b.companyCode));
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Dedicated Company File / Dossier: Inspection Reports                    */
/* -------------------------------------------------------------------------- */

function sanitizeTechnicalData(raw: TechnicalDataPayload): TechnicalDataPayload {
  const result: TechnicalDataPayload = {};
  let count = 0;
  for (const [k, v] of Object.entries(raw)) {
    if (count >= BLUEPRINT_LIMITS.MAX_TECH_FIELDS) break;
    if (v === undefined || v === null || v === '') continue;
    if (k === 'customFields' && Array.isArray(v)) {
      result.customFields = v
        .filter(r => r && typeof r.label === 'string' && r.label.trim().length > 0)
        .slice(0, 15)
        .map(r => ({
          label: clampStr(r.label, 80),
          value: clampStr(String(r.value ?? ''), 160),
          unit: clampStr(r.unit ?? '', 24),
        }));
      count += 1;
    } else if (typeof v === 'string') {
      result[clampStr(k, 64)] = clampStr(v, 300);
      count += 1;
    } else if (typeof v === 'number' || typeof v === 'boolean') {
      result[clampStr(k, 64)] = v;
      count += 1;
    }
  }
  return result;
}

export async function createCompanyReport(
  adminUid: string,
  company: CompanyRecord,
  input: {
    reportNumber: string;
    templateKey: string;
    method: NdtReportMethod;
    isLegacyArchive: boolean;
    projectName: string;
    clientPoNumber?: string;
    componentOrJointId: string;
    materialSpec?: string;
    thicknessMm?: string;
    codeStandard: string;
    inspectorName: string;
    inspectionDate: string;
    verdict: ReportVerdict;
    status: ReportStatus;
    technicalData: TechnicalDataPayload;
    notes?: string;
  }
): Promise<string> {
  if (!db) throw new Error('Firestore not initialized');
  const reportRef = doc(collection(db, 'companies', company.id, 'reports'));
  const path = `companies/${company.id}/reports/${reportRef.id}`;
  const cleanNumber = sanitizeReportNumber(input.reportNumber);

  const batch = writeBatch(db);
  batch.set(reportRef, {
    companyId: company.id,
    companyCode: company.companyCode,
    assignedClientUid: company.assignedClientUid || '',
    reportNumber: cleanNumber,
    templateKey: clampStr(input.templateKey, 64) || 'custom_template_v1',
    method: input.method,
    isLegacyArchive: input.isLegacyArchive,
    projectName: clampStr(input.projectName, 180),
    clientPoNumber: clampStr(input.clientPoNumber, 80),
    componentOrJointId: clampStr(input.componentOrJointId, 160),
    materialSpec: clampStr(input.materialSpec, 100),
    thicknessMm: clampStr(input.thicknessMm, 40),
    codeStandard: clampStr(input.codeStandard, 120),
    inspectorName: clampStr(input.inspectorName, 120),
    inspectionDate: clampStr(input.inspectionDate, 20),
    verdict: input.verdict,
    status: input.status,
    technicalData: sanitizeTechnicalData(input.technicalData),
    notes: clampStr(input.notes, BLUEPRINT_LIMITS.NOTES_MAX),
    createdByUid: adminUid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  batch.update(doc(db, 'companies', company.id), {
    reportsCount: increment(1),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
    return reportRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function updateCompanyReportStatus(
  companyId: string,
  reportId: string,
  updates: {
    status: ReportStatus;
    verdict: ReportVerdict;
    notes?: string;
  }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `companies/${companyId}/reports/${reportId}`;
  try {
    await updateDoc(doc(db, 'companies', companyId, 'reports', reportId), {
      status: updates.status,
      verdict: updates.verdict,
      ...(updates.notes !== undefined && {
        notes: clampStr(updates.notes, BLUEPRINT_LIMITS.NOTES_MAX),
      }),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteCompanyReport(
  companyId: string,
  reportId: string
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `companies/${companyId}/reports/${reportId}`;
  const batch = writeBatch(db);
  batch.delete(doc(db, 'companies', companyId, 'reports', reportId));
  batch.update(doc(db, 'companies', companyId), {
    reportsCount: increment(-1),
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeCompanyReports(
  companyId: string,
  uid: string,
  isAdmin: boolean,
  onData: (reports: CompanyInspectionReport[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = `companies/${companyId}/reports`;
  const q = isAdmin
    ? query(collection(db, 'companies', companyId, 'reports'), orderBy('inspectionDate', 'desc'))
    : query(
        collection(db, 'companies', companyId, 'reports'),
        where('assignedClientUid', '==', uid)
      );

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    snap => {
      if (!isCurrentClientUser(uid) || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<CompanyInspectionReport, 'id'>),
      }));
      list.sort((a, b) =>
        (b.inspectionDate || '').localeCompare(a.inspectionDate || '')
      );
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Optional Admin Initial Archive Starter                                  */
/* -------------------------------------------------------------------------- */

export async function initializeStarterCompaniesArchive(
  adminUid: string,
  existingCompanies: readonly CompanyRecord[]
): Promise<number> {
  if (existingCompanies.length > 0) return 0;

  const starterDefinitions = [
    {
      code: generateNextCompanyCode([]),
      nameAr: 'سيمنس للطاقة - مشروع محطة كهرباء البرلس 4800 ميجاوات',
      nameEn: 'Siemens Energy — Burullus 4800 MW Power Plant',
      archiveCategory: 'active_testing' as ArchiveCategory,
      hasActiveTestingDossier: true,
      sector: 'Power Generation & Energy',
      commercialRegNo: 'CR-EG-4800-SM',
      contactPerson: 'QA/QC Lead Engineer',
      contactEmail: 'qa-burullus@client.example',
      contactPhone: '+20 100 000 0101',
      projectLocation: 'Kafr El-Sheikh / Burullus, Egypt',
      activeScope: 'HP/LP Steam Piping PAUT, Gamma RT, 65kW PWHT Cycles & Hardness Testing',
      legacySinceYear: '2017',
    },
    {
      code: 'INS-CO-0102',
      nameAr: 'أوراسكوم للإنشاءات - قطاع البنية الصناعية والطاقة',
      nameEn: 'Orascom Construction — Industrial & Power Division',
      archiveCategory: 'active_testing' as ArchiveCategory,
      hasActiveTestingDossier: true,
      sector: 'EPC & Heavy Contracting',
      commercialRegNo: 'CR-EG-2204-OR',
      contactPerson: 'Senior Welding & NDT Coordinator',
      contactEmail: 'ndt-coord@client.example',
      contactPhone: '+20 100 000 0102',
      projectLocation: 'New Administrative Capital & Suez, Egypt',
      activeScope: 'Structural & Process Piping UT/RT, MT/PT Surface Inspection & Hydrostatic Witness',
      legacySinceYear: '2015',
    },
    {
      code: 'INS-CO-0103',
      nameAr: 'بترومسيلة للاستكشاف والإنتاج - أرشيف عقود سابقة',
      nameEn: 'PetroMasila Exploration & Production — Legacy Archive',
      archiveCategory: 'legacy_archive' as ArchiveCategory,
      hasActiveTestingDossier: false,
      sector: 'Oil & Gas Upstream',
      commercialRegNo: 'CR-YE-1409-PM',
      contactPerson: 'Field Integrity Department',
      contactEmail: 'integrity@client.example',
      contactPhone: '+967 00 000 103',
      projectLocation: 'Hadhramaut Sector 14, Yemen',
      activeScope: 'Archived RT/UT Tank & Pipeline Inspection Dossiers & PWHT Charts (2014–2019)',
      legacySinceYear: '2014',
    },
  ];

  let created = 0;
  for (const item of starterDefinitions) {
    const company = await createCompanyWithUniqueCode(adminUid, {
      companyCode: item.code,
      nameAr: item.nameAr,
      nameEn: item.nameEn,
      archiveCategory: item.archiveCategory,
      hasActiveTestingDossier: item.hasActiveTestingDossier,
      sector: item.sector,
      commercialRegNo: item.commercialRegNo,
      contactPerson: item.contactPerson,
      contactEmail: item.contactEmail,
      contactPhone: item.contactPhone,
      projectLocation: item.projectLocation,
      activeScope: item.activeScope,
      legacySinceYear: item.legacySinceYear,
      assignedClientUid: '',
    });

    if (item.hasActiveTestingDossier) {
      await createCompanyReport(adminUid, company, {
        reportNumber: `${company.companyCode}-RT-2026-001`,
        templateKey: 'rt_weld_v1',
        method: 'RT',
        isLegacyArchive: true,
        projectName: item.nameEn,
        clientPoNumber: 'PO-2025-8841',
        componentOrJointId: 'LINE-MS-104-W12',
        materialSpec: 'ASTM A335 P91',
        thicknessMm: '32',
        codeStandard: 'ASME B31.1 / Sec V Art. 2',
        inspectorName: 'INSCO NDT Level III Lead',
        inspectionDate: '2026-01-15',
        verdict: 'ACCEPT',
        status: 'archived',
        technicalData: {
          radiationSource: 'Ir-192',
          sourceActivityCi: '44',
          sfdMm: '650',
          technique: 'DWSI',
          filmClass: 'AGFA D7',
          iqiType: 'ASTM 1C',
          filmDensity: '2.65',
          discontinuityNotes: 'No rejectable indications observed.',
        },
        notes: 'Legacy archived dossier baseline record.',
      });
    }
    created += 1;
  }

  return created;
}

/* -------------------------------------------------------------------------- */
/* 6. Workforce Management, Live Map Coordinates & Attendance Timeline        */
/* -------------------------------------------------------------------------- */

export async function createCompanyEmployee(
  actorUid: string,
  company: CompanyRecord,
  input: {
    fullName: string;
    roleTitle: string;
    badgeCode: string;
    phone?: string;
    workerUid?: string;
    faceEnrolled?: boolean;
    faceDigest?: string;
    lastLat?: number;
    lastLng?: number;
  }
): Promise<CompanyEmployee> {
  if (!db) throw new Error('Firestore not initialized');
  const empRef = doc(collection(db, 'companies', company.id, 'employees'));
  const path = `companies/${company.id}/employees/${empRef.id}`;
  const cleanBadge = sanitizeUpperCode(input.badgeCode) || 'EMP-101';
  const ownerUid = company.assignedClientUid || actorUid;

  const payload: Omit<CompanyEmployee, 'id'> = {
    companyId: company.id,
    companyCode: company.companyCode,
    ownerUid,
    workerUid: clampStr(input.workerUid, 128),
    fullName: clampStr(input.fullName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
    roleTitle: clampStr(input.roleTitle, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
    badgeCode: cleanBadge.slice(0, 40),
    phone: clampStr(input.phone, 40),
    faceEnrolled: Boolean(input.faceEnrolled),
    faceDigest: clampStr(input.faceDigest, 128),
    ...(typeof input.lastLat === 'number' && Number.isFinite(input.lastLat) && {
      lastLat: input.lastLat,
    }),
    ...(typeof input.lastLng === 'number' && Number.isFinite(input.lastLng) && {
      lastLng: input.lastLng,
    }),
    lastSeenAt: new Date().toISOString(),
    onlineStatus: 'off_duty',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(empRef, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }

  return {
    id: empRef.id,
    ...payload,
  };
}

export async function updateEmployeeLiveLocation(
  companyId: string,
  employeeId: string,
  coords: {
    lat: number;
    lng: number;
    onlineStatus?: EmployeeOnlineStatus;
    faceEnrolled?: boolean;
    faceDigest?: string;
  }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `companies/${companyId}/employees/${employeeId}`;
  try {
    await updateDoc(doc(db, 'companies', companyId, 'employees', employeeId), {
      lastLat: Math.max(-90, Math.min(90, coords.lat)),
      lastLng: Math.max(-180, Math.min(180, coords.lng)),
      lastSeenAt: new Date().toISOString(),
      ...(coords.onlineStatus !== undefined && { onlineStatus: coords.onlineStatus }),
      ...(coords.faceEnrolled !== undefined && { faceEnrolled: coords.faceEnrolled }),
      ...(coords.faceDigest !== undefined && { faceDigest: clampStr(coords.faceDigest, 128) }),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeCompanyEmployees(
  companyId: string,
  uid: string,
  isAdmin: boolean,
  onData: (employees: CompanyEmployee[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = `companies/${companyId}/employees`;
  const q = isAdmin
    ? query(collection(db, 'companies', companyId, 'employees'), orderBy('badgeCode', 'asc'))
    : query(
        collection(db, 'companies', companyId, 'employees'),
        where('ownerUid', '==', uid)
      );

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    snap => {
      if (!isCurrentClientUser(uid) || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<CompanyEmployee, 'id'>),
      }));
      list.sort((a, b) => a.badgeCode.localeCompare(b.badgeCode));
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function recordEmployeeAttendance(params: {
  actorUid: string;
  company: CompanyRecord;
  employee: CompanyEmployee;
  eventType: AttendanceEventType;
  lat: number;
  lng: number;
  accuracyMeters?: number;
  faceVerified: boolean;
  faceSnapshotHash?: string;
  verificationMethod: VerificationMethod;
  deviceLabel?: string;
  notes?: string;
}): Promise<AttendanceLog> {
  if (!db) throw new Error('Firestore not initialized');
  const logRef = doc(collection(db, 'companies', params.company.id, 'attendance'));
  const path = `companies/${params.company.id}/attendance/${logRef.id}`;

  const site = resolveSiteCoordinates(params.company);
  const evaluation = evaluateGeofence({
    workerLat: params.lat,
    workerLng: params.lng,
    siteLat: site.lat,
    siteLng: site.lng,
    radiusMeters: site.geofenceRadiusMeters,
  });

  const timestampIso = new Date().toISOString();
  const nextStatus: EmployeeOnlineStatus =
    evaluation.status === 'outside_geofence' && params.eventType === 'check_in'
      ? 'alert'
      : params.eventType === 'check_in'
        ? 'on_site'
        : 'off_duty';

  const logPayload: Omit<AttendanceLog, 'id'> = {
    companyId: params.company.id,
    companyCode: params.company.companyCode,
    ownerUid: params.company.assignedClientUid || params.actorUid,
    employeeId: params.employee.id,
    employeeName: clampStr(params.employee.fullName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
    workerUid: params.actorUid,
    eventType: params.eventType,
    lat: Math.max(-90, Math.min(90, params.lat)),
    lng: Math.max(-180, Math.min(180, params.lng)),
    ...(typeof params.accuracyMeters === 'number' &&
      Number.isFinite(params.accuracyMeters) && {
        accuracyMeters: Math.max(0, Math.min(50_000, Math.round(params.accuracyMeters))),
      }),
    distanceFromSiteMeters: evaluation.distanceMeters,
    geofenceRadiusMeters: evaluation.radiusMeters,
    geofenceStatus: evaluation.status,
    faceVerified: Boolean(params.faceVerified),
    ...(params.faceSnapshotHash && {
      faceSnapshotHash: clampStr(params.faceSnapshotHash, 128),
    }),
    verificationMethod: params.verificationMethod,
    ...(params.deviceLabel && { deviceLabel: clampStr(params.deviceLabel, 120) }),
    ...(params.notes && { notes: clampStr(params.notes, 500) }),
    timestampIso,
    createdAt: serverTimestamp(),
  };

  const batch = writeBatch(db);
  batch.set(logRef, logPayload);
  batch.update(doc(db, 'companies', params.company.id, 'employees', params.employee.id), {
    lastLat: logPayload.lat,
    lastLng: logPayload.lng,
    lastSeenAt: timestampIso,
    onlineStatus: nextStatus,
    ...(params.faceVerified &&
      params.faceSnapshotHash && {
        faceEnrolled: true,
        faceDigest: clampStr(params.faceSnapshotHash, 128),
      }),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }

  return {
    id: logRef.id,
    ...logPayload,
  };
}

export function subscribeCompanyAttendance(
  companyId: string,
  uid: string,
  isAdmin: boolean,
  onData: (logs: AttendanceLog[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = `companies/${companyId}/attendance`;
  const q = isAdmin
    ? query(collection(db, 'companies', companyId, 'attendance'), orderBy('timestampIso', 'desc'))
    : query(
        collection(db, 'companies', companyId, 'attendance'),
        where('ownerUid', '==', uid)
      );

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    snap => {
      if (!isCurrentClientUser(uid) || snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<AttendanceLog, 'id'>),
      }));
      list.sort((a, b) => (b.timestampIso || '').localeCompare(a.timestampIso || ''));
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Multi-User Community Workspace Directory (PII-Free)                     */
/* -------------------------------------------------------------------------- */

/**
 * The `deleteField()` sentinels this module produced, so a create can drop them
 * without inspecting Firebase internals.
 */
const DELETE_SENTINELS = new WeakSet<object>();

const isDeleteSentinel = (value: unknown): boolean =>
  typeof value === 'object' && value !== null && DELETE_SENTINELS.has(value as object);

export async function upsertCommunityWorkspace(
  user: User,
  input: {
    displayName: string;
    organizationName: string;
    sector: string;
    city?: string | null;
    companyCode?: string;
    specialtyTrades?: string | null;
    bio?: string | null;
    companiesManaged: number;
    isPublished: boolean;
    headline?: string | null;
    certifications?: string | null;
    yearsExperience?: number | null;
    availabilityStatus?: CommunityAvailabilityStatus;
    photoURL?: string | null;
    bannerURL?: string | null;
    linkedInUrl?: string | null;
    profileVisibility?: 'public' | 'members';
    skills?: string;
    professionalRole?: string | null;
    relatedFields?: string[] | string | null;
    languages?: string[] | string | null;
    experienceSummary?: string | null;
    educationSummary?: string | null;
    projectsSummary?: string | null;
    shareAcademyProgress?: boolean;
    messagePolicy?: 'everyone' | 'connections' | 'none';
  },
  existing: CommunityWorkspaceProfile | null,
  /**
   * `updateOnly` is for the member whose card could not be read (a slow or blocked
   * listener): `setDoc` on a document that already exists would replace it — wiping
   * counters and every field the form did not have — and the rules would refuse the
   * write anyway because `createdAt` cannot be re-written. `updateDoc` touches only
   * the keys the member actually filled, so editing over an unread card is safe.
   */
  options?: { updateOnly?: boolean }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_workspaces/${user.uid}`;
  const docRef = doc(db, 'community_workspaces', user.uid);

  const relatedFieldsStr = Array.isArray(input.relatedFields)
    ? input.relatedFields.join(',')
    : typeof input.relatedFields === 'string'
      ? input.relatedFields
      : input.relatedFields === null
        ? null
        : undefined;
  const languagesStr = Array.isArray(input.languages)
    ? input.languages.join(',')
    : typeof input.languages === 'string'
      ? input.languages
      : input.languages === null
        ? null
        : undefined;

  /**
   * `null` = “delete this field”, not “store null”. A member who removes a banner
   * or empties a text box must see the change survive a reload; leaving the key out
   * of an `update` silently keeps the old value. `deleteField()` is the only way an
   * update can express that, and a create simply drops the key.
   */
  const clearField = (): unknown => {
    const sentinel = deleteField();
    DELETE_SENTINELS.add(sentinel as unknown as object);
    return sentinel;
  };
  const clearable = <T>(value: T | null | undefined, writer: (next: T) => unknown): unknown | undefined => {
    if (value === null) return clearField();
    if (value === undefined) return undefined;
    const written = writer(value);
    return written === undefined ? undefined : written;
  };
  const withField = (key: string, value: unknown): Record<string, unknown> =>
    value === undefined ? {} : { [key]: value };

  const sharedFields = {
    displayName: clampStr(input.displayName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
    organizationName: clampStr(input.organizationName, 160),
    sector: clampStr(input.sector, 100),
    city: input.city === null ? clearField() : clampStr(input.city, 100),
    companyCode: sanitizeUpperCode(input.companyCode ?? ''),
    specialtyTrades:
      input.specialtyTrades === null ? clearField() : clampStr(input.specialtyTrades, 300),
    bio: input.bio === null ? clearField() : clampStr(input.bio, 600),
    companiesManaged: Math.max(0, Math.min(10_000, Math.round(input.companiesManaged))),
    isPublished: Boolean(input.isPublished),
    ...withField(
      'headline',
      clearable(input.headline, next => clampStr(next, BLUEPRINT_LIMITS.COMMUNITY_HEADLINE_MAX))
    ),
    ...withField(
      'certifications',
      clearable(input.certifications, next => clampStr(next, BLUEPRINT_LIMITS.COMMUNITY_CERTS_MAX))
    ),
    ...withField(
      'yearsExperience',
      clearable(input.yearsExperience, next =>
        Number.isFinite(next) ? Math.max(0, Math.min(70, Math.round(next))) : undefined
      )
    ),
    ...(input.availabilityStatus !== undefined && {
      availabilityStatus: input.availabilityStatus,
    }),
    // Identity fields for the public page. `profileVisibility` is always written so
    // the member's choice is explicit, while the others are omitted when empty — an
    // empty string would be a value the rules then have to police.
    ...(input.profileVisibility !== undefined && { profileVisibility: input.profileVisibility }),
    ...withField('photoURL', clearable(input.photoURL, next => next)),
    ...withField('bannerURL', clearable(input.bannerURL, next => next)),
    ...withField('linkedInUrl', clearable(input.linkedInUrl, next => next)),
    // Declared skills. Sanitised here as a second line of defence: only the
    // characters the rules regex allows survive, and a dangling comma is dropped.
    ...(input.skills !== undefined && {
      skills: String(input.skills)
        .toLowerCase()
        .replace(/[^a-z0-9_,]/g, '')
        .replace(/,+/g, ',')
        .replace(/^,|,$/g, '')
        .slice(0, 700)
        .replace(/,+$/, ''),
    }),
    ...withField(
      'professionalRole',
      clearable(input.professionalRole, next => clampStr(next, 60))
    ),
    ...withField('relatedFields', clearable(relatedFieldsStr, next => clampStr(next, 400))),
    ...withField('languages', clearable(languagesStr, next => clampStr(next, 200))),
    ...withField(
      'experienceSummary',
      clearable(input.experienceSummary, next => clampStr(next, 1200))
    ),
    ...withField(
      'educationSummary',
      clearable(input.educationSummary, next => clampStr(next, 600))
    ),
    ...withField(
      'projectsSummary',
      clearable(input.projectsSummary, next => clampStr(next, 800))
    ),
    ...(input.shareAcademyProgress !== undefined
      ? { shareAcademyProgress: Boolean(input.shareAcademyProgress) }
      : {}),
    ...(input.messagePolicy !== undefined ? { messagePolicy: input.messagePolicy } : {}),
    updatedAt: serverTimestamp(),
  };

  /**
   * A `deleteField()` sentinel in a create would be written as a field value the
   * rules cannot type-check, so a new card drops those keys instead.
   */
  const createdFields = Object.fromEntries(
    Object.entries(sharedFields).filter(([, value]) => value !== undefined && !isDeleteSentinel(value))
  );

  try {
    if (existing) {
      await updateDoc(docRef, sharedFields);
    } else if (options?.updateOnly) {
      await updateDoc(docRef, sharedFields);
    } else {
      await setDoc(docRef, {
        uid: user.uid,
        ...createdFields,
        followersCount: 0,
        endorsementsCount: 0,
        createdAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, existing || options?.updateOnly ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function endorseMemberWorkspace(targetUid: string): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_workspaces/${targetUid}`;
  try {
    await updateDoc(doc(db, 'community_workspaces', targetUid), {
      endorsementsCount: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeMyCommunityWorkspace(
  uid: string,
  onData: (profile: CommunityWorkspaceProfile | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData(null);
    return () => {};
  }
  const path = `community_workspaces/${uid}`;
  return onSnapshot(
    doc(db, 'community_workspaces', uid),
    snap => {
      onData(snap.exists() ? (snap.data() as CommunityWorkspaceProfile) : null);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.GET, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/**
 * Read one member's card for the public page.
 *
 * A one-shot `getDoc` rather than a listener: a visitor's page does not need live
 * updates, and a `get` is what `firestore.rules` gates for `profileVisibility`.
 */
export async function getCommunityWorkspace(uid: string): Promise<CommunityWorkspaceProfile | null> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_workspaces/${uid}`;
  try {
    const snapshot = await getDoc(doc(db, 'community_workspaces', uid));
    return snapshot.exists() ? (snapshot.data() as CommunityWorkspaceProfile) : null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
  }
}

/**
 * A member's own public posts, for their public page.
 *
 * The query is constrained to `visibility == 'public'`, which is exactly what the
 * list rule can prove for a signed-out reader — so the page works without a session
 * and never leaks a members-only post into it.
 */
export function subscribeAuthorPublicPosts(
  authorUid: string,
  onData: (posts: CommunityPost[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'community_posts';
  const q = query(
    collection(db, 'community_posts'),
    where('authorUid', '==', authorUid),
    where('visibility', '==', 'public'),
    limit(30)
  );
  return onSnapshot(
    q,
    snap => {
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<CommunityPost, 'id'>),
      }));
      list.sort((a, b) => createdAtMs(b.createdAt) - createdAtMs(a.createdAt));
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeCommunityWorkspaces(
  isAdmin: boolean,
  onData: (profiles: CommunityWorkspaceProfile[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'community_workspaces';
  const q = isAdmin
    ? query(collection(db, 'community_workspaces'), orderBy('updatedAt', 'desc'))
    : query(collection(db, 'community_workspaces'), where('isPublished', '==', true));

  return onSnapshot(
    q,
    snap => {
      const list = snap.docs.map(d => d.data() as CommunityWorkspaceProfile);
      list.sort((a, b) => a.organizationName.localeCompare(b.organizationName));
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/* -------------------------------------------------------------------------- */
/* 8. INSCO Community Social Feed, Comments, Reactions & Opportunities        */
/* -------------------------------------------------------------------------- */

export async function createCommunityPost(
  user: User,
  input: {
    authorName: string;
    authorHeadline?: string;
    authorOrg: string;
    authorCompanyCode?: string;
    postType: CommunityPostType;
    ndtMethod: CommunityNdtMethod;
    title: string;
    body: string;
    tags?: string[];
    technicalSnippet?: string;
    aiSummary?: string;
    visibility?: 'public' | 'members_only';
    isPinnedAnnouncement?: boolean;
    postFormat?: string;
    categoryTag?: string;
    pollOptions?: string[];
    mediaUrl?: string;
    documentUrl?: string;
    externalLink?: string;
    linkUrl?: string;
    academyCourseId?: string;
    academyLessonTitle?: string;
    academyCourseTitle?: string;
    companyId?: string;
    companyName?: string;
    groupId?: string;
    aiGenerated?: boolean;
    isAiAssisted?: boolean;
  }
): Promise<CommunityPost> {
  if (!db) throw new Error('Firestore not initialized');
  const postRef = doc(collection(db, 'community_posts'));
  const path = `community_posts/${postRef.id}`;

  const cleanTags = (input.tags ?? [])
    .map(t => clampStr(t.replace(/^#/, ''), 32))
    .filter(Boolean)
    .slice(0, BLUEPRINT_LIMITS.COMMUNITY_MAX_TAGS);

  const allowPinned = isVerifiedAdminUser(user) && Boolean(input.isPinnedAnnouncement);

  const formatMap: Record<string, string> = {
    standard: 'general',
    question: 'question',
    case_study: 'case_study',
    poll: 'poll',
    article: 'article',
    academy_share: 'academy',
    company_update: 'company_update',
    event_share: 'event',
  };
  const allowedCategoryTags = new Set([
    'general',
    'article',
    'question',
    'case_study',
    'media',
    'poll',
    'job',
    'company_update',
    'academy',
    'event',
  ]);
  const rawCategoryTag =
    input.categoryTag ?? (input.postFormat ? formatMap[input.postFormat] : undefined);
  const resolvedCategoryTag =
    rawCategoryTag && allowedCategoryTags.has(rawCategoryTag) ? rawCategoryTag : undefined;
  const normalizePostHttpsUrl = (value?: string): string | undefined => {
    if (!value) return undefined;
    const clean = value.trim().replace(/^https:\/\//i, 'https://');
    if (!/^https:\/\/[^\s]+$/.test(clean) || clean.length > 500) return undefined;
    return clean;
  };
  const resolvedMediaUrl = normalizePostHttpsUrl(input.mediaUrl);
  const resolvedDocumentUrl = normalizePostHttpsUrl(input.documentUrl);
  const resolvedLinkUrl = normalizePostHttpsUrl(input.linkUrl ?? input.externalLink);
  const resolvedCourseTitle = input.academyCourseTitle ?? input.academyLessonTitle;

  const cleanAuthorName = clampStr(input.authorName, BLUEPRINT_LIMITS.SHORT_NAME_MAX);
  const cleanAuthorOrg = clampStr(input.authorOrg, 160);
  const cleanTitle = clampStr(input.title, BLUEPRINT_LIMITS.COMMUNITY_POST_TITLE_MAX);
  const cleanBody = clampStr(input.body, BLUEPRINT_LIMITS.COMMUNITY_POST_BODY_MAX);
  const cleanCompanyCode = input.authorCompanyCode ? sanitizeUpperCode(input.authorCompanyCode) : '';

  if (cleanAuthorName.length < 2 || cleanAuthorOrg.length < 2 || cleanTitle.length < 3 || cleanBody.length < 5) {
    const err = new Error('invalid-argument: community post fields do not meet minimum length');
    (err as { code?: string }).code = 'invalid-argument';
    throw err;
  }

  const payload: Omit<CommunityPost, 'id'> = {
    authorUid: user.uid,
    authorName: cleanAuthorName,
    ...(input.authorHeadline && {
      authorHeadline: clampStr(input.authorHeadline, BLUEPRINT_LIMITS.COMMUNITY_HEADLINE_MAX),
    }),
    authorOrg: cleanAuthorOrg,
    ...(cleanCompanyCode && {
      authorCompanyCode: cleanCompanyCode,
    }),
    postType: input.postType,
    ndtMethod: input.ndtMethod,
    title: cleanTitle,
    body: cleanBody,
    ...(cleanTags.length > 0 && { tags: cleanTags }),
    ...(input.technicalSnippet && {
      technicalSnippet: clampStr(input.technicalSnippet, BLUEPRINT_LIMITS.COMMUNITY_SNIPPET_MAX),
    }),
    ...(input.aiSummary && {
      aiSummary: clampStr(input.aiSummary, BLUEPRINT_LIMITS.COMMUNITY_AI_SUMMARY_MAX),
    }),
    ...(resolvedCategoryTag && {
      categoryTag: resolvedCategoryTag as CommunityPost['categoryTag'],
    }),
    ...(resolvedMediaUrl && { mediaUrl: resolvedMediaUrl }),
    ...(resolvedDocumentUrl && { documentUrl: resolvedDocumentUrl }),
    ...(resolvedLinkUrl && { linkUrl: resolvedLinkUrl }),
    ...(input.academyCourseId && {
      academyCourseId: clampStr(input.academyCourseId, 80),
    }),
    ...(resolvedCourseTitle && {
      academyCourseTitle: clampStr(resolvedCourseTitle, 180),
    }),
    ...(Array.isArray(input.pollOptions) && input.pollOptions.length >= 2 && {
      pollOptions: input.pollOptions.map(o => clampStr(o, 120)).filter(Boolean).slice(0, 6),
    }),
    ...(input.companyId && { companyId: clampStr(input.companyId, 128) }),
    ...(input.companyName && { companyName: clampStr(input.companyName, 160) }),
    ...(input.groupId && { groupId: clampStr(input.groupId, 128) }),
    ...((input.isAiAssisted || input.aiGenerated) && { isAiAssisted: true }),
    likesCount: 0,
    commentsCount: 0,
    visibility: input.visibility ?? 'public',
    aiModerationStatus: 'approved',
    isPinnedAnnouncement: allowPinned,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(postRef, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }

  return { id: postRef.id, ...payload };
}

export async function updateCommunityPostModeration(
  postId: string,
  updates: {
    aiModerationStatus?: 'approved' | 'flagged';
    isPinnedAnnouncement?: boolean;
    aiSummary?: string;
  }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_posts/${postId}`;
  try {
    await updateDoc(doc(db, 'community_posts', postId), {
      ...(updates.aiModerationStatus !== undefined && {
        aiModerationStatus: updates.aiModerationStatus,
      }),
      ...(updates.isPinnedAnnouncement !== undefined && {
        isPinnedAnnouncement: updates.isPinnedAnnouncement,
      }),
      ...(updates.aiSummary !== undefined && {
        aiSummary: clampStr(updates.aiSummary, BLUEPRINT_LIMITS.COMMUNITY_AI_SUMMARY_MAX),
      }),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function deleteCommunityPost(postId: string): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_posts/${postId}`;
  try {
    await deleteDoc(doc(db, 'community_posts', postId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

function createdAtMs(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as { toMillis: () => number }).toMillis === 'function') {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return 0;
}

export function subscribeCommunityPosts(
  isAdmin: boolean,
  onData: (posts: CommunityPost[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'community_posts';
  // An unordered limit selects documents by ID before the client sorts them,
  // so it can omit newly published posts. Read all public posts as an interim
  // fix; replace with indexed, cursor-based pagination as the feed grows.
  const q = isAdmin
    ? query(collection(db, 'community_posts'), orderBy('createdAt', 'desc'), limit(60))
    : query(collection(db, 'community_posts'), where('visibility', '==', 'public'));

  return onSnapshot(
    q,
    snap => {
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<CommunityPost, 'id'>),
      }));
      list.sort((a, b) => {
        if (a.isPinnedAnnouncement !== b.isPinnedAnnouncement) {
          return a.isPinnedAnnouncement ? -1 : 1;
        }
        return createdAtMs(b.createdAt) - createdAtMs(a.createdAt);
      });
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

/**
 * Read one member's own reaction to one post.
 *
 * This is the read that makes a reaction safe to toggle: without it, a second tap
 * cannot know whether it should add a like or remove one, and the stored counter
 * would drift away from the reaction documents that are supposed to define it.
 * The rules already allow reading a single reaction by its exact path.
 */
export async function getCommunityPostReaction(
  postId: string,
  uid: string
): Promise<CommunityPostReaction | null> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_posts/${postId}/reactions/${uid}`;
  try {
    const snapshot = await getDoc(doc(db, 'community_posts', postId, 'reactions', uid));
    return snapshot.exists() ? (snapshot.data() as CommunityPostReaction) : null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, path);
    return null;
  }
}

const ALLOWED_REACTION_TYPES = new Set<CommunityReactionType>([
  'like',
  'insightful',
  'verified',
  'celebrate',
]);

export async function setCommunityPostReaction(
  user: User,
  postId: string,
  reactionType: CommunityReactionType,
  existingReaction: CommunityPostReaction | null,
  currentLikesCount?: number
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  if (!ALLOWED_REACTION_TYPES.has(reactionType)) {
    const err = new Error('invalid-argument: unsupported reaction type');
    (err as { code?: string }).code = 'invalid-argument';
    throw err;
  }
  const path = `community_posts/${postId}/reactions/${user.uid}`;
  const postRef = doc(db, 'community_posts', postId);
  const reactRef = doc(db, 'community_posts', postId, 'reactions', user.uid);
  const batch = writeBatch(db);

  if (existingReaction && existingReaction.reactionType === reactionType) {
    batch.delete(reactRef);
    if (currentLikesCount === undefined || currentLikesCount > 0) {
      batch.update(postRef, {
        likesCount: increment(-1),
        updatedAt: serverTimestamp(),
      });
    }
  } else if (existingReaction) {
    batch.update(reactRef, {
      reactionType,
      updatedAt: serverTimestamp(),
    });
  } else {
    batch.set(reactRef, {
      postId,
      uid: user.uid,
      reactionType,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.update(postRef, {
      likesCount: increment(1),
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribePostReactions(
  postId: string,
  onData: (reactions: CommunityPostReaction[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = `community_posts/${postId}/reactions`;
  return onSnapshot(
    collection(db, 'community_posts', postId, 'reactions'),
    snap => {
      onData(snap.docs.map(d => d.data() as CommunityPostReaction));
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function addCommunityPostComment(
  user: User,
  postId: string,
  input: {
    authorName: string;
    authorHeadline?: string;
    body: string;
    parentCommentId?: string;
    isAiAssisted?: boolean;
  }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const cleanAuthorName = clampStr(input.authorName, BLUEPRINT_LIMITS.SHORT_NAME_MAX);
  const cleanBody = clampStr(input.body, BLUEPRINT_LIMITS.COMMUNITY_COMMENT_MAX);
  const cleanHeadline = clampStr(input.authorHeadline, BLUEPRINT_LIMITS.COMMUNITY_HEADLINE_MAX);
  const cleanParentId = clampStr(input.parentCommentId, 128);
  if (cleanAuthorName.length < 2 || cleanBody.length < 1) {
    const err = new Error('invalid-argument: comment fields do not meet minimum length');
    (err as { code?: string }).code = 'invalid-argument';
    throw err;
  }
  const commentRef = doc(collection(db, 'community_posts', postId, 'comments'));
  const path = `community_posts/${postId}/comments/${commentRef.id}`;
  const batch = writeBatch(db);

  batch.set(commentRef, {
    postId,
    authorUid: user.uid,
    authorName: cleanAuthorName,
    ...(cleanHeadline && { authorHeadline: cleanHeadline }),
    ...(cleanParentId && { parentCommentId: cleanParentId }),
    body: cleanBody,
    isAiAssisted: Boolean(input.isAiAssisted),
    createdAt: serverTimestamp(),
  });
  batch.update(doc(db, 'community_posts', postId), {
    commentsCount: increment(1),
    updatedAt: serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export function subscribePostComments(
  postId: string,
  onData: (comments: CommunityPostComment[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = `community_posts/${postId}/comments`;
  return onSnapshot(
    query(collection(db, 'community_posts', postId, 'comments'), orderBy('createdAt', 'asc')),
    snap => {
      onData(
        snap.docs.map(d => ({
          id: d.id,
          ...(d.data() as Omit<CommunityPostComment, 'id'>),
        }))
      );
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function connectWithCommunityMember(
  user: User,
  fromName: string,
  target: { uid: string; displayName: string }
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  if (user.uid === target.uid) return;
  const connId = `${user.uid}_${target.uid}`;
  const path = `community_connections/${connId}`;
  try {
    await setDoc(doc(db, 'community_connections', connId), {
      fromUid: user.uid,
      toUid: target.uid,
      fromName: clampStr(fromName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
      toName: clampStr(target.displayName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
      status: 'connected',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export function subscribeMyConnections(
  uid: string,
  onData: (connections: CommunityConnection[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'community_connections';
  const q = query(collection(db, 'community_connections'), where('fromUid', '==', uid));
  return onSnapshot(
    q,
    snap => {
      onData(
        snap.docs.map(d => ({
          id: d.id,
          ...(d.data() as Omit<CommunityConnection, 'id'>),
        }))
      );
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function createCommunityOpportunity(
  user: User,
  input: {
    authorName: string;
    authorOrg: string;
    companyCode?: string;
    opportunityType: CommunityOpportunityType;
    employmentType?: string;
    experienceLevel?: string;
    salaryRange?: string;
    title: string;
    location: string;
    methods: string[];
    requirements: string;
  }
): Promise<CommunityOpportunity> {
  if (!db) throw new Error('Firestore not initialized');
  const oppRef = doc(collection(db, 'community_opportunities'));
  const path = `community_opportunities/${oppRef.id}`;
  const cleanMethods = input.methods
    .map(m => clampStr(m, 32))
    .filter(Boolean)
    .slice(0, 8);
  const methods = cleanMethods.length > 0 ? cleanMethods : ['GENERAL'];

  const payload: Omit<CommunityOpportunity, 'id'> = {
    authorUid: user.uid,
    authorName: clampStr(input.authorName, BLUEPRINT_LIMITS.SHORT_NAME_MAX),
    authorOrg: clampStr(input.authorOrg, 160),
    ...(input.companyCode && { companyCode: sanitizeUpperCode(input.companyCode) }),
    opportunityType: input.opportunityType,
    ...(input.employmentType && { employmentType: input.employmentType as CommunityOpportunity['employmentType'] }),
    ...(input.experienceLevel && { experienceLevel: clampStr(input.experienceLevel, 80) as CommunityOpportunity['experienceLevel'] }),
    ...(input.salaryRange && { salaryRange: clampStr(input.salaryRange, 80) }),
    title: clampStr(input.title, 180),
    location: clampStr(input.location, 140),
    methods,
    requirements: clampStr(input.requirements, 1500),
    status: 'open',
    visibility: 'public',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(oppRef, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }

  return { id: oppRef.id, ...payload };
}

export async function updateCommunityOpportunityStatus(
  opportunityId: string,
  status: 'open' | 'closed'
): Promise<void> {
  if (!db) throw new Error('Firestore not initialized');
  const path = `community_opportunities/${opportunityId}`;
  try {
    await updateDoc(doc(db, 'community_opportunities', opportunityId), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export function subscribeCommunityOpportunities(
  onData: (opportunities: CommunityOpportunity[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!db) {
    onData([]);
    return () => {};
  }
  const path = 'community_opportunities';
  const q = query(
    collection(db, 'community_opportunities'),
    where('visibility', '==', 'public'),
    limit(40)
  );
  return onSnapshot(
    q,
    snap => {
      const list = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as Omit<CommunityOpportunity, 'id'>),
      }));
      list.sort((a, b) => createdAtMs(b.createdAt) - createdAtMs(a.createdAt));
      onData(list);
    },
    err => {
      try {
        handleFirestoreError(err, OperationType.LIST, path);
      } catch (wrapped) {
        onError?.(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}


