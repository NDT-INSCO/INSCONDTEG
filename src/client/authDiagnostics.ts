/**
 * Why can't this site sign anyone in?
 *
 * The reader gets a code and a translated sentence, but the *cause* lives in the
 * Firebase project, which the page cannot inspect. There is one question the browser can
 * still ask safely: send the public API key a deliberately wrong sign-in and read what
 * the provider answers. That answer distinguishes the four states that look identical on
 * screen:
 *
 *   OPERATION_NOT_ALLOWED            → the Email/Password provider is switched off
 *   API_KEY_HTTP_REFERRER_BLOCKED    → the key is restricted to other addresses
 *   CONFIGURATION_NOT_FOUND          → the key belongs to a different project
 *   EMAIL_NOT_FOUND / INVALID_*      → the provider is on and the key is accepted
 *
 * Nothing secret is sent: the API key is already in the page bundle by design, the
 * address is a fixed placeholder and the password is a constant. No reader data is
 * involved, and the call only happens when someone presses the button that asks for it.
 */
import firebaseConfig from '../../firebase-applet-config.json';

export type AuthSetupVerdict =
  | 'ok'
  | 'provider_disabled'
  | 'api_key_blocked'
  | 'project_unknown'
  | 'unreachable'
  | 'unexpected';

export interface AuthSetupProbe {
  verdict: AuthSetupVerdict;
  /** The provider's own code, when it gave one. Short, for a support ticket. */
  code?: string;
  project: string;
  host: string;
  checkedAt: string;
}

/** The address the probe uses. `.invalid` is reserved, so it can never reach a person. */
const PROBE_EMAIL = 'sign-in-check@insco.invalid';
const PROBE_PASSWORD = 'not-a-password';

/** Codes that mean the provider answered and refused the credentials — i.e. all is well. */
const HEALTHY_CODES = new Set([
  'EMAIL_NOT_FOUND',
  'INVALID_LOGIN_CREDENTIALS',
  'INVALID_PASSWORD',
  'INVALID_EMAIL',
]);

function classify(raw: string): AuthSetupVerdict {
  if (HEALTHY_CODES.has(raw)) return 'ok';
  if (raw === 'OPERATION_NOT_ALLOWED' || raw === 'ADMIN_ONLY_OPERATION') return 'provider_disabled';
  if (
    raw === 'API_KEY_HTTP_REFERRER_BLOCKED' ||
    raw === 'API_KEY_SERVICE_BLOCKED' ||
    raw === 'API_KEY_INVALID' ||
    raw === 'API_KEY_EXPIRED' ||
    raw === 'FORBIDDEN'
  ) {
    return 'api_key_blocked';
  }
  if (raw === 'CONFIGURATION_NOT_FOUND' || raw === 'PROJECT_NOT_FOUND' || raw === 'PROJECT_NUMBER_MISMATCH') {
    return 'project_unknown';
  }
  return 'unexpected';
}

function safeCode(value: unknown): string | undefined {
  return typeof value === 'string' && /^[A-Z_]{3,60}$/.test(value) ? value : undefined;
}

export async function probeAuthSetup(
  options: { fetchImpl?: typeof fetch; timeoutMs?: number } = {}
): Promise<AuthSetupProbe> {
  const project = String(firebaseConfig?.projectId ?? '');
  const host = typeof window !== 'undefined' ? window.location?.hostname ?? '' : '';
  const checkedAt = new Date().toISOString();
  const apiKey = String(firebaseConfig?.apiKey ?? '');
  const base: Omit<AuthSetupProbe, 'verdict'> = { project, host, checkedAt };
  if (!apiKey) return { ...base, verdict: 'project_unknown' };

  const fetchImpl = options.fetchImpl ?? (typeof fetch === 'function' ? fetch : null);
  if (!fetchImpl) return { ...base, verdict: 'unreachable' };

  const controller = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), options.timeoutMs ?? 8000) : null;
  try {
    const response = await fetchImpl(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: PROBE_EMAIL, password: PROBE_PASSWORD, returnSecureToken: false }),
        signal: controller?.signal,
      }
    );
    const body = (await response.json().catch(() => null)) as
      | { error?: { message?: unknown } }
      | null;
    const code = safeCode(body?.error?.message);
    if (!code) return { ...base, verdict: 'unexpected' };
    return { ...base, verdict: classify(code), code };
  } catch {
    // Offline, blocked by an extension, or timed out: the page cannot tell, and must
    // not pretend the project is misconfigured.
    return { ...base, verdict: 'unreachable' };
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/** The verdict as one sentence a reader can act on, plus where the switch lives. */
export function authSetupMessage(probe: AuthSetupProbe, language: 'ar' | 'en'): string {
  const isAr = language === 'ar';
  switch (probe.verdict) {
    case 'ok':
      return isAr
        ? 'إعداد المشروع سليم: مزوّد البريد وكلمة المرور يعمل والمفتاح مقبول. المشكلة في بيانات الدخول نفسها — استخدم «نسيت كلمة المرور؟».'
        : 'The project setup is fine: the email/password provider answers and the key is accepted. The problem is the credentials themselves — use “Forgot password?”.';
    case 'provider_disabled':
      return isAr
        ? 'مشروع Firebase هذا لم يُفعّل فيه تسجيل الدخول بالبريد وكلمة المرور. فعّله من Authentication → Sign-in method → Email/Password → Enable.'
        : 'Email/password sign-in is not enabled for this Firebase project. Enable it in Authentication → Sign-in method → Email/Password.';
    case 'api_key_blocked':
      return isAr
        ? 'مفتاح الموقع مقبول للمشروع لكنه مقيّد بعناوين أخرى. أضف هذا النطاق إلى قيود المفتاح في Google Cloud → APIs & Services → Credentials → HTTP referrers.'
        : 'The site key is valid for the project but restricted to other addresses. Add this host under the key’s HTTP referrers in Google Cloud → APIs & Services → Credentials.';
    case 'project_unknown':
      return isAr
        ? 'مفتاح الموقع لا يخصّ المشروع المكتوب في الإعداد. راجع firebase-applet-config.json مع دعم إنسكو.'
        : 'The site key does not belong to the configured project. Check firebase-applet-config.json with INSCO support.';
    case 'unreachable':
      return isAr
        ? 'تعذّر الوصول إلى خدمة الدخول لإجراء الفحص. تحقّق من الشبكة أو من مانع الإعلانات ثم أعد المحاولة.'
        : 'The sign-in service could not be reached for the check. Check the network or an ad blocker and retry.';
    default:
      return isAr
        ? 'الخدمة ردّت برمز غير معروف. أرسل هذا الرمز للدعم مع اسم المشروع.'
        : 'The service answered with an unrecognised code. Send it to support with the project name.';
  }
}
