import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Building2,
  Camera,
  CircleAlert,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  LogIn,
  Mail,
  MessageSquare,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  UserRound,
} from 'lucide-react';
import type { Language } from '../../types';
import { NetworkIdentityFields } from './NetworkIdentityFields';
import type { CommunityWorkspaceProfile } from '../../client/types';
import { useOptionalSiteAccount } from '../../account/SiteAccountContext';
import { useTheme } from '../../utils/themeStore';
import { networkSurface } from './networkTheme';
import { VerificationTrackBadges } from './NetworkBadges';
import { bannerPaletteFor, initialsOf, NETWORK_MEDIA_LIMITS } from '../../network/networkIdentity';
import {
  CAREER_ROLES,
  PROFILE_LANGUAGES,
  RELATED_ENGINEERING_FIELDS,
  buildMemberCvHtml,
  computeVerificationTrackState,
  parseCvEntries,
  serializeCvEntries,
  type CvTimelineEntry,
} from '../../network/networkTaxonomy';
import {
  NETWORK_AVAILABILITY,
  NETWORK_PROFILE_LIMITS,
  NETWORK_SECTORS,
  describeProfileSaveFailure,
  draftFromProfile,
  networkProfileCompleteness,
  toWorkspaceWrite,
  validateNetworkProfileDraft,
  type NetworkProfileDraft,
  type NetworkProfileField,
} from '../../network/networkProfileForm';
import {
  NETWORK_SKILLS,
  NETWORK_SKILL_GROUPS,
  NETWORK_SKILL_LIMITS,
  parseSkills,
  toggleSkill,
} from '../../network/networkSkills';
import { saveBlockers } from '../../network/profileSaveBlockers';

type SaveState =
  | { status: 'idle' }
  | { status: 'saving' }
  | { status: 'saved' }
  | { status: 'changed' }
  | { status: 'error'; message: string };

interface NetworkProfileSectionProps {
  language: Language;
  /** Opens the site account dialog at the panel the current state needs. */
  onOpenAccount: (panel: 'signin' | 'account') => void;
  /** Opens the Facebook-style public personal page (`#network/people/<uid>`). */
  onOpenPublicPage?: (uid: string) => void;
  /** Opens Messenger or Internal Email (`messages` or `mail`). */
  onOpenMessages?: (modeOrTarget?: string) => void;
  /** Opens 3-track verification hub (`#network/verify`). */
  onOpenVerify?: () => void;
  /**
   * How long the card may stay unread before the page stops waiting. Exposed so a
   * test can prove the escape works without spending ten seconds doing it.
   */
  loadTimeoutMs?: number;
}

/**
 * `#network/profile` — live Facebook-style header preview + complete professional card editor.
 */
export const NetworkProfileSection: React.FC<NetworkProfileSectionProps> = ({
  language,
  onOpenAccount,
  loadTimeoutMs = 10_000,
  onOpenPublicPage,
  onOpenMessages,
  onOpenVerify,
}) => {
  const account = useOptionalSiteAccount();
  const isAr = language === 'ar';
  const { isLight } = useTheme();
  const s = networkSurface(isLight);

  const [profile, setProfile] = useState<CommunityWorkspaceProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [profileLoaded, setProfileLoaded] = useState(false);
  /**
   * The listener never delivered a card: the member must still be able to work.
   *
   * Without this the fieldset stayed disabled forever — a page where nothing can be
   * typed and nothing explained why, because `loading` never turned false when the
   * snapshot never arrived.
   */
  const [cardUnread, setCardUnread] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const editRevision = useRef(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [draft, setDraft] = useState<NetworkProfileDraft>(() => draftFromProfile(null));
  const [touched, setTouched] = useState(false);
  /**
   * The snapshot listener is created once, so a `touched` captured in its closure
   * would stay `false` forever and every remote echo would overwrite what the
   * member is still typing. The ref is the value the listener reads.
   */
  const touchedRef = useRef(false);
  const [skillLimitHit, setSkillLimitHit] = useState(false);
  const selectedSkills = parseSkills(draft.skills);
  const [save, setSave] = useState<SaveState>({ status: 'idle' });
  const [uploadEnabled, setUploadEnabled] = useState(false);
  const [mediaBusy, setMediaBusy] = useState(false);

  useEffect(() => {
    let active = true;
    void import('../../client/profileMediaService').then(api => {
      if (active) setUploadEnabled(api.isMediaUploadAvailable());
    });
    return () => {
      active = false;
    };
  }, []);

  const uid = account?.user?.uid ?? null;
  const currentUid = useRef(uid);
  currentUid.current = uid;
  const signedIn = Boolean(uid);
  const verified = account?.verified ?? false;
  const serviceReady = account?.available ?? false;

  useEffect(() => {
    setProfile(null);
    setDraft(draftFromProfile(null));
    setTouched(false);
    touchedRef.current = false;
    setSave({ status: 'idle' });
    setMediaBusy(false);
    setLoadError(null);
    setProfileLoaded(false);
    editRevision.current = 0;
  }, [uid]);

  useEffect(() => {
    if (!uid || !serviceReady) return;

    let active = true;
    let settled = false;
    setProfileLoaded(false);
    setCardUnread(false);
    setLoadError(null);
    setLoading(true);
    let stop: (() => void) | undefined;
    void import('../../client/firestoreClientService').then(api => {
      if (!active) return;
      stop = api.subscribeMyCommunityWorkspace(
        uid,
        next => {
          if (!active) return;
          settled = true;
          setProfile(next);
          setProfileLoaded(true);
          setCardUnread(false);
          setLoadError(null);
          setDraft(current => (touchedRef.current ? current : draftFromProfile(next)));
          setLoading(false);
        },
        error => {
          if (!active) return;
          settled = true;
          setCardUnread(true);
          setLoadError(error.message);
          setProfileLoaded(false);
          setLoading(false);
        }
      );
    }).catch(error => {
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
      setLoadError(
        isAr
          ? 'لم تصل بطاقتك المحفوظة خلال ١٠ ثوانٍ — قد تكون الشبكة بطيئة أو تحجب Firestore.'
          : 'Your stored card did not arrive within 10 seconds — the network may be slow, or Firestore is blocked.'
      );
      setLoading(false);
    }, loadTimeoutMs);

    return () => {
      active = false;
      clearTimeout(watchdog);
      stop?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid, serviceReady, loadAttempt]);

  const errors = useMemo(() => validateNetworkProfileDraft(draft), [draft]);
  const errorsByField = useMemo(() => {
    const map = new Map<NetworkProfileField, string>();
    for (const error of errors) if (!map.has(error.field)) map.set(error.field, isAr ? error.ar : error.en);
    return map;
  }, [errors, isAr]);
  const completeness = useMemo(() => networkProfileCompleteness(draft), [draft]);
  /**
   * A blocked save must never be a dead button. The reasons are computed on every
   * keystroke, so the line under the button is always the truth of this moment — not
   * a count that only appeared after the member had already typed something.
   */
  const blockers = useMemo(() => saveBlockers(errors, isAr), [errors, isAr]);

  const jumpToField = useCallback((anchor: string) => {
    if (anchor === '') return;
    const target = typeof document === 'undefined' ? null : document.getElementById(anchor);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const focusable = target as HTMLElement & { focus?: () => void };
    if (typeof focusable.focus === 'function') focusable.focus({ preventScroll: true });
  }, []);

  const update = useCallback(<K extends keyof NetworkProfileDraft>(key: K, value: NetworkProfileDraft[K]) => {
    touchedRef.current = true;
    editRevision.current += 1;
    setTouched(true);
    setSave(current => (current.status === 'saved' || current.status === 'error' ? { status: 'idle' } : current));
    setDraft(current => ({ ...current, [key]: value }));
  }, []);

  const toggleField = useCallback(
    (fieldId: string) => {
      const current = draft.relatedFields;
      if (current.includes(fieldId)) {
        update(
          'relatedFields',
          current.filter(id => id !== fieldId)
        );
      } else if (current.length < 8) {
        update('relatedFields', [...current, fieldId]);
      }
    },
    [draft.relatedFields, update]
  );

  const toggleLanguageChoice = useCallback(
    (langId: string) => {
      const current = draft.languages;
      if (current.includes(langId)) {
        update(
          'languages',
          current.filter(id => id !== langId)
        );
      } else if (current.length < 6) {
        update('languages', [...current, langId]);
      }
    },
    [draft.languages, update]
  );

  const exportCv = useCallback(() => {
    if (!profile) return;
    const html = buildMemberCvHtml(profile, language, computeVerificationTrackState(profile));
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(profile.displayName || 'insco-member').replace(/[^\w\u0600-\u06FF-]+/g, '_')}_cv.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [language, profile]);

  const submit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      setTouched(true);
      const user = account?.user;
      if (!user) {
        setSave({
          status: 'error',
          message: isAr ? 'سجّل الدخول أولاً، ثم أعد المحاولة — لم يُحفظ أي تغيير.' : 'Sign in first, then try again — nothing was saved.',
        });
        return;
      }
      // Every gate that stops a save says why. A disabled button with no sentence
      // beside it is the failure this screen was reported for.
      if (loading || (!profileLoaded && !cardUnread)) {
        setSave({
          status: 'error',
          message: isAr
            ? 'بطاقتك لم تُحمَّل بعد — انتظر انتهاء التحميل، أو أعد تحميل الصفحة. لم يُحفظ أي تغيير.'
            : 'Your card has not loaded yet — wait for it, or reload the page. Nothing was saved.',
        });
        return;
      }
      if (mediaBusy) {
        setSave({
          status: 'error',
          message: isAr
            ? 'انتظر انتهاء تجهيز الصورة ثم اضغط الحفظ — لم يُحفظ أي تغيير بعد.'
            : 'Wait for the image to finish processing, then save — nothing was saved yet.',
        });
        return;
      }
      const submittedRevision = editRevision.current;
      if (errors.length > 0) {
        // Explain, then take the member to the first field that stops the save.
        setSave({ status: 'error', message: blockers.title });
        jumpToField(blockers.items[0]?.anchor ?? '');
        return;
      }
      setSave({ status: 'saving' });
      try {
        const api = await import('../../client/firestoreClientService');
        /**
         * When the card could not be read, `profile` is null — and a create would
         * replace a document that already exists. The write is therefore an update
         * in that state: it can only add or change what the member typed.
         */
        const saveOptions = cardUnread && !profileLoaded ? { updateOnly: true } : undefined;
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
          setSave({ status: 'saved' });
        } else {
          // Edits made while the write was pending have not been saved yet.
          setSave({ status: 'changed' });
        }
      } catch (error) {
        if (currentUid.current !== user.uid) return;
        setSave({ status: 'error', message: describeProfileSaveFailure(error, isAr).message });
      }
    },
    [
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
      cardUnread,
    ]
  );

  /* ----------------------------- not-ready states ---------------------------- */

  if (!serviceReady) {
    return (
      <Notice
        tone="neutral"
        testId="network-profile-service-unavailable"
        isAr={isAr}
        isLight={isLight}
        icon={<CircleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />}
        titleAr="التسجيل غير متاح في هذه النسخة"
        titleEn="Accounts are not available in this build"
        bodyAr="لم يُهيَّأ اتصال Firebase هنا، لذلك لا يمكن إنشاء ملف مهني حقيقي. لن نعرض لك ملفاً وهمياً بدلاً منه."
        bodyEn="Firebase is not initialised here, so no real professional card can be created. We will not show you a fake one instead."
      />
    );
  }

  if (!account?.ready) {
    return (
      <div data-testid="network-profile-checking" className={`${s.card} p-3`}>
        <p role="status" className={`flex items-center gap-2 text-[11px] ${s.subtext}`}>
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
          {isAr ? 'جارٍ التحقق من جلسة حسابك…' : 'Checking your account session…'}
        </p>
        <p className={`mt-1.5 text-[10px] leading-relaxed ${s.muted}`}>
          {isAr
            ? 'إذا استمر هذا، أعد تحميل الصفحة أو تحقق من اتصالك — لن نعرض بطاقة بالنيابة عنك.'
            : 'If this persists, reload the page or check your connection — we will not show a card on your behalf.'}
        </p>
      </div>
    );
  }

  if (!signedIn) {
    return (
      <div data-testid="network-profile-signed-out" className={`${s.card} p-4`}>
        <div className={`flex items-center gap-2 text-sm font-bold ${s.heading}`}>
          <UserRound className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
          {isAr ? 'ملفك المهني يبدأ بحساب' : 'Your professional card starts with an account'}
        </div>
        <p className={`mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`}>
          {isAr
            ? 'الشبكة تستخدم حساب إنسكو الموحّد نفسه — لا حساب ثانٍ للشبكة. سجّل الدخول ثم املأ بطاقتك: المسمّى، التخصص، سنوات الخبرة، والشهادات كإقرار غير موثّق حتى تُراجَع.'
            : 'The network uses the same unified INSCO account — no second account. Sign in, then fill your card: headline, discipline, years of experience, and certificates as an unverified claim until reviewed.'}
        </p>
        <button
          type="button"
          onClick={() => onOpenAccount('signin')}
          className={`mt-3 ${s.buttonPrimary}`}
        >
          <LogIn className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {isAr ? 'تسجيل الدخول / إنشاء حساب' : 'Sign in / create account'}
        </button>
      </div>
    );
  }

  if (!verified) {
    return (
      <div
        data-testid="network-profile-unverified"
        className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4"
      >
        <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          {isAr ? 'أكّد بريدك أولاً' : 'Confirm your email first'}
        </div>
        <p className={`mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`}>
          {isAr
            ? 'قواعد الحماية لا تسمح بحفظ البطاقة قبل تأكيد البريد — لتظل الشبكة لأشخاص يمكن الوصول إليهم فعلاً. التأكيد يتم من «حسابي».'
            : 'The security rules refuse to save a card before the email is confirmed, so the network stays reachable. Confirmation happens in “My account”.'}
        </p>
        <button
          type="button"
          onClick={() => onOpenAccount('account')}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-400/10 px-3 py-1.5 text-[11px] font-bold text-amber-300 transition cursor-pointer hover:border-amber-300"
        >
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {isAr ? 'فتح حسابي' : 'Open my account'}
        </button>
      </div>
    );
  }

  /* ------------------------------- the card -------------------------------- */

  const livePalette = bannerPaletteFor(draft.sector ?? '');
  const availabilityPreview = NETWORK_AVAILABILITY.find(a => a.id === draft.availabilityStatus);

  return (
    <div data-testid="network-profile-live" className="min-w-0 space-y-3">
      {/* Live Facebook-Style Personal Profile Preview + Site-Direction Action Strip */}
      <section data-testid="network-profile-fb-preview" className={`overflow-hidden ${s.card}`}>
        <div
          className="relative max-h-52 w-full overflow-hidden"
          style={{ aspectRatio: `${NETWORK_MEDIA_LIMITS.bannerWidth} / ${NETWORK_MEDIA_LIMITS.bannerHeight}` }}
        >
          {draft.bannerURL ? (
            <img
              src={draft.bannerURL}
              alt={isAr ? 'معاينة البانر الشخصي' : 'Personal cover preview'}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className="flex h-full w-full items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${livePalette.from}, ${livePalette.to})` }}
            >
              <span className="text-[11px] font-bold tracking-wide" style={{ color: livePalette.accent }}>
                {isAr ? 'أضف بانر الغلاف من قسم الهوية بالأسفل' : 'Add your cover banner in Identity below'}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <a
            href="#np-identity-section"
            className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/25 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition hover:bg-black/75"
          >
            <Camera className="h-3 w-3 shrink-0" aria-hidden="true" />
            {isAr ? 'تخصيص الغلاف والصورة' : 'Customize cover & photo'}
          </a>
        </div>

        <div className="relative px-4 pb-3 pt-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex min-w-0 items-end gap-3">
              <div className="-mt-12 shrink-0 sm:-mt-14">
                {draft.photoURL ? (
                  <img
                    src={draft.photoURL}
                    alt={draft.displayName || 'Avatar'}
                    className={`h-20 w-20 shrink-0 rounded-full border-4 object-cover shadow-lg sm:h-24 sm:w-24 ${
                      isLight ? 'border-white bg-white' : 'border-[#111128] bg-[#111128]'
                    }`}
                  />
                ) : (
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-4 text-lg font-black shadow-lg sm:h-24 sm:w-24 ${
                      isLight ? 'border-white' : 'border-[#111128]'
                    }`}
                    style={{ background: livePalette.to, color: livePalette.ink }}
                  >
                    {initialsOf(draft.displayName)}
                  </div>
                )}
              </div>
              <div className="min-w-0 pt-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h2 className={`truncate text-base font-black sm:text-lg ${s.heading}`}>
                    {draft.displayName || (isAr ? 'اسمك المهني' : 'Your professional name')}
                  </h2>
                  {profile ? <VerificationTrackBadges profile={profile} language={language} isLight={isLight} /> : null}
                </div>
                <p className={`truncate text-xs ${s.subtext}`}>
                  {draft.headline || draft.organizationName || (isAr ? 'أضف مسمّاك المهني وتخصصاتك' : 'Add your engineering headline')}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className={s.chip}>{draft.sector}</span>
                  {availabilityPreview ? (
                    <span className="rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 text-[9px] font-bold text-emerald-400">
                      {isAr ? availabilityPreview.ar : availabilityPreview.en}
                    </span>
                  ) : null}
                  <span className="rounded border border-violet-500/40 bg-violet-500/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-violet-400 tabular-nums">
                    {isAr ? `اكتمال ${completeness.percent}%` : `${completeness.percent}% complete`}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {uid && onOpenPublicPage ? (
                <button
                  type="button"
                  onClick={() => onOpenPublicPage(uid)}
                  data-testid="network-profile-open-fb-page"
                  className={s.buttonPrimary}
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {isAr ? 'عرض صفحتي المهنية والـ CV' : 'View my LinkedIn-style page'}
                </button>
              ) : null}
              {onOpenMessages ? (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenMessages()}
                    className={s.buttonSecondary}
                  >
                    <MessageSquare className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
                    {isAr ? 'الماسنجر' : 'Messenger'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenMessages('mail')}
                    className={s.buttonSecondary}
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                    {isAr ? 'البريد الداخلي' : 'Platform Mail'}
                  </button>
                </>
              ) : null}
              {onOpenVerify ? (
                <button
                  type="button"
                  onClick={onOpenVerify}
                  className={s.buttonSecondary}
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                  {isAr ? 'توثيق الشهادات' : 'Verify tracks'}
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,300px)]">
      <form onSubmit={submit} className={`${s.card} min-w-0 p-3`}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className={`flex items-center gap-1.5 text-xs font-bold ${s.heading}`}>
            <UserRound className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
            {profile
              ? isAr
                ? 'تحديث بطاقتك المهنية'
                : 'Update your professional card'
              : isAr
                ? 'إنشاء بطاقتك المهنية'
                : 'Create your professional card'}
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            {profile ? (
              <button
                type="button"
                onClick={exportCv}
                data-testid="network-profile-export-cv"
                className={s.buttonSecondary}
              >
                <Download className="h-3 w-3 shrink-0" aria-hidden="true" />
                {isAr ? 'تصدير السيرة HTML' : 'Export HTML CV'}
              </button>
            ) : null}
            <span className={`text-[10px] ${s.muted}`}>
              {isAr ? `اكتمال البطاقة ${completeness.percent}%` : `Card completeness ${completeness.percent}%`}
            </span>
          </div>
        </div>

        {loadError ? (
          <div
            role="alert"
            data-testid="network-profile-load-error"
            className="mb-2 rounded border border-rose-500/40 bg-rose-500/10 px-2 py-1 text-[10px] leading-relaxed text-rose-300"
          >
            {isAr ? `تعذّرت قراءة بطاقتك المحفوظة: ${loadError}` : `Your stored card could not be read: ${loadError}`}
            <button
              type="button"
              onClick={() => setLoadAttempt(value => value + 1)}
              className="ms-2 underline"
            >
              {isAr ? 'إعادة المحاولة' : 'Retry'}
            </button>
            {cardUnread ? (
              <span className="mt-1 block text-amber-300">
                {isAr
                  ? 'الحقول ظاهرة فارغة لأنها لم تُقرأ لا لأنها فاضية. يمكنك الكتابة والحفظ: سيُحدَّث ما تكتبه فقط، ولن تُمحى الحقول التي تتركها فارغة.'
                  : 'The fields are empty because they were not read, not because your card is empty. You can type and save: only what you write is updated, and fields you leave empty are not erased.'}
              </span>
            ) : null}
          </div>
        ) : null}

        {loading && !loadError ? <p role="status" className={`mb-2 text-[10px] ${s.muted}`}>{isAr ? 'جارٍ تحميل البطاقة قبل السماح بالتعديل والحفظ…' : 'Loading your card before editing and saving…'}</p> : null}
        <fieldset disabled={loading || (!profileLoaded && !cardUnread)} className="min-w-0 border-0 p-0">
        <div className="grid min-w-0 gap-2 sm:grid-cols-2">
          <Labelled label={isAr ? 'الاسم الكامل' : 'Full name'} error={errorsByField.get('displayName')} htmlFor="np-name" isLight={isLight}>
            <input
              id="np-name"
              className={s.input}
              value={draft.displayName}
              onChange={event => update('displayName', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.displayNameMax}
              autoComplete="name"
            />
          </Labelled>

          <Labelled
            label={isAr ? 'جهة العمل (أو «مستقل»)' : 'Employer (or “Independent”)'}
            error={errorsByField.get('organizationName')}
            htmlFor="np-org"
            isLight={isLight}
          >
            <input
              id="np-org"
              className={s.input}
              value={draft.organizationName}
              onChange={event => update('organizationName', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.organizationMax}
              autoComplete="organization"
            />
          </Labelled>

          <Labelled
            label={isAr ? 'المسمّى المهني' : 'Professional headline'}
            error={errorsByField.get('headline')}
            htmlFor="np-headline"
            className="sm:col-span-2"
            isLight={isLight}
          >
            <input
              id="np-headline"
              className={s.input}
              value={draft.headline}
              onChange={event => update('headline', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.headlineMax}
              placeholder={isAr ? 'مثال: مفتش PAUT/TOFD — المستوى II' : 'e.g. PAUT/TOFD inspector — Level II'}
            />
          </Labelled>

          <Labelled label={isAr ? 'الدور الوظيفي القياسي' : 'Career Role'} htmlFor="np-role" isLight={isLight}>
            <select
              id="np-role"
              className={s.input}
              value={draft.professionalRole}
              onChange={event => update('professionalRole', event.target.value)}
            >
              <option value="">{isAr ? 'اختر الدور المهني…' : 'Select career role…'}</option>
              {CAREER_ROLES.map(role => (
                <option key={role.id} value={role.id}>
                  {isAr ? role.ar : role.en}
                </option>
              ))}
            </select>
          </Labelled>

          <Labelled label={isAr ? 'القطاع' : 'Sector'} error={errorsByField.get('sector')} htmlFor="np-sector" isLight={isLight}>
            <select
              id="np-sector"
              className={s.input}
              value={draft.sector}
              onChange={event => update('sector', event.target.value)}
            >
              {NETWORK_SECTORS.map(sector => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </Labelled>

          <Labelled label={isAr ? 'المدينة' : 'City'} error={errorsByField.get('city')} htmlFor="np-city" isLight={isLight}>
            <input
              id="np-city"
              className={s.input}
              value={draft.city}
              onChange={event => update('city', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.cityMax}
            />
          </Labelled>

          <Labelled
            label={isAr ? 'سنوات الخبرة' : 'Years of experience'}
            error={errorsByField.get('yearsExperience')}
            htmlFor="np-years"
            isLight={isLight}
          >
            <input
              id="np-years"
              className={s.input}
              inputMode="numeric"
              value={draft.yearsExperience}
              onChange={event => update('yearsExperience', event.target.value.replace(/[^\d]/g, ''))}
              maxLength={2}
            />
          </Labelled>

          <Labelled
            label={isAr ? 'التخصصات والطرق' : 'Specialities and methods'}
            error={errorsByField.get('specialtyTrades')}
            htmlFor="np-specialties"
            className="sm:col-span-2"
            isLight={isLight}
          >
            <input
              id="np-specialties"
              className={s.input}
              value={draft.specialtyTrades}
              onChange={event => update('specialtyTrades', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.specialtyMax}
              placeholder={isAr ? 'UT · PAUT/TOFD · RT · فحص لحام' : 'UT · PAUT/TOFD · RT · weld inspection'}
            />
          </Labelled>

          <Labelled
            label={isAr ? 'الشهادات (إقرار غير موثّق)' : 'Certifications (an unverified claim)'}
            error={errorsByField.get('certifications')}
            htmlFor="np-certs"
            className="sm:col-span-2"
            isLight={isLight}
            hint={
              isAr
                ? 'تُعرض كإقرار منك، ولا تُوسم «مُتحقَّقة» قبل مراجعة جهة الإصدار.'
                : 'Shown as your claim, never badged “verified” before the issuer is checked.'
            }
          >
            <input
              id="np-certs"
              className={s.input}
              value={draft.certifications}
              onChange={event => update('certifications', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.certificationsMax}
              placeholder="ASNT UT II · ISO 9712 RT II"
            />
          </Labelled>

          <Labelled
            label={isAr ? 'حالة التفرّغ' : 'Availability'}
            error={errorsByField.get('availabilityStatus')}
            htmlFor="np-availability"
            isLight={isLight}
          >
            <select
              id="np-availability"
              className={s.input}
              value={draft.availabilityStatus}
              onChange={event =>
                update('availabilityStatus', event.target.value as NetworkProfileDraft['availabilityStatus'])
              }
            >
              {NETWORK_AVAILABILITY.map(item => (
                <option key={item.id} value={item.id}>
                  {isAr ? item.ar : item.en}
                </option>
              ))}
            </select>
          </Labelled>

          <Labelled
            label={isAr ? 'سياسة الرسائل المباشرة' : 'Direct message policy'}
            htmlFor="np-msg-policy"
            isLight={isLight}
          >
            <select
              id="np-msg-policy"
              className={s.input}
              value={draft.messagePolicy}
              onChange={event =>
                update('messagePolicy', event.target.value as NetworkProfileDraft['messagePolicy'])
              }
            >
              <option value="everyone">{isAr ? 'الجميع' : 'Everyone'}</option>
              <option value="connections">{isAr ? 'اتصالاتي فقط' : 'Connections only'}</option>
              <option value="none">{isAr ? 'عدم استقبال رسائل' : 'Do not accept messages'}</option>
            </select>
          </Labelled>

          <Labelled
            label={isAr ? 'نبذة' : 'Bio'}
            error={errorsByField.get('bio')}
            htmlFor="np-bio"
            className="sm:col-span-2"
            isLight={isLight}
          >
            <textarea
              id="np-bio"
              className={`${s.input} resize-none`}
              rows={3}
              value={draft.bio}
              onChange={event => update('bio', event.target.value)}
              maxLength={NETWORK_PROFILE_LIMITS.bioMax}
            />
          </Labelled>

          <CvStructuredField
            idPrefix="np-exp"
            label={isAr ? 'الخبرة العملية والمناصب (سيرة ذاتية منظمة)' : 'Experience Timeline (Structured CV)'}
            value={draft.experienceSummary}
            maxLength={1200}
            isAr={isAr}
            isLight={isLight}
            titlePlaceholder={isAr ? 'المسمى الوظيفي (مثال: Senior PAUT Inspector)' : 'Role title (e.g. Senior PAUT Inspector)'}
            subtitlePlaceholder={isAr ? 'الشركة / المؤسسة' : 'Company / Employer'}
            periodPlaceholder={isAr ? 'الفترة (مثال: 2021 - الآن)' : 'Period (e.g. 2021 - Present)'}
            locationPlaceholder={isAr ? 'المدينة / الدولة' : 'Location'}
            detailsPlaceholder={isAr ? 'أبرز المسؤوليات والإنجازات…' : 'Key scope & achievements…'}
            textPlaceholder={isAr ? 'أبرز الأدوار والمشاريع السابقة…' : 'Key roles, oil & gas shutdowns, QA audits…'}
            onChange={val => update('experienceSummary', val)}
          />

          <CvStructuredField
            idPrefix="np-edu"
            label={isAr ? 'التعليم والتأهيل الأكاديمي' : 'Education & Training'}
            value={draft.educationSummary}
            maxLength={600}
            isAr={isAr}
            isLight={isLight}
            titlePlaceholder={isAr ? 'الدرجة / البرنامج التدريبي' : 'Degree / Program'}
            subtitlePlaceholder={isAr ? 'الجامعة / المعهد' : 'University / Institute'}
            periodPlaceholder={isAr ? 'السنة / الفترة' : 'Period'}
            locationPlaceholder={isAr ? 'المكان' : 'Location'}
            detailsPlaceholder={isAr ? 'التخصص أو التقدير…' : 'Specialization / honors…'}
            textPlaceholder={isAr ? 'الدرجة العلمية / الدورات المرجعية…' : 'Degree, NDT training school…'}
            onChange={val => update('educationSummary', val)}
          />

          <CvStructuredField
            idPrefix="np-proj"
            label={isAr ? 'أبرز المشاريع الميدانية' : 'Field Projects Portfolio'}
            value={draft.projectsSummary}
            maxLength={800}
            isAr={isAr}
            isLight={isLight}
            titlePlaceholder={isAr ? 'اسم المشروع' : 'Project name'}
            subtitlePlaceholder={isAr ? 'العميل / المنشأة' : 'Client / Facility'}
            periodPlaceholder={isAr ? 'السنة / المدة' : 'Period'}
            locationPlaceholder={isAr ? 'الموقع' : 'Site / Location'}
            detailsPlaceholder={isAr ? 'نطاق الفحص أو الإنجاز…' : 'Inspection scope / deliverables…'}
            textPlaceholder={isAr ? 'مشاريع الفحص والاختبارات…' : 'Key pipeline, refinery or vessel projects…'}
            onChange={val => update('projectsSummary', val)}
          />

          {/* Related engineering fields */}
          <div className="min-w-0 sm:col-span-2">
            <span className={`block text-[10px] font-bold ${s.subtext}`}>
              {isAr ? 'مجالات هندسية مرتبطة (حتى 8)' : 'Related engineering fields (up to 8)'}
            </span>
            <div className="mt-1 flex flex-wrap gap-1">
              {RELATED_ENGINEERING_FIELDS.map(field => {
                const active = draft.relatedFields.includes(field.id);
                return (
                  <button
                    key={field.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleField(field.id)}
                    className={`rounded-full border px-2 py-0.5 text-[10px] transition cursor-pointer ${
                      active
                        ? 'border-violet-400 bg-violet-500/20 font-bold text-violet-300'
                        : isLight
                          ? 'border-slate-300 bg-slate-50 text-slate-700 hover:border-violet-400'
                          : 'border-[#2b2b52] bg-[#0f0f22] text-slate-300 hover:border-violet-400/50'
                    }`}
                  >
                    {isAr ? field.ar : field.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Languages */}
          <div className="min-w-0 sm:col-span-2">
            <span className={`block text-[10px] font-bold ${s.subtext}`}>
              {isAr ? 'لغات العمل' : 'Working languages'}
            </span>
            <div className="mt-1 flex flex-wrap gap-1">
              {PROFILE_LANGUAGES.map(lang => {
                const active = draft.languages.includes(lang.id);
                return (
                  <button
                    key={lang.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleLanguageChoice(lang.id)}
                    className={`rounded-full border px-2 py-0.5 text-[10px] transition cursor-pointer ${
                      active
                        ? 'border-emerald-400 bg-emerald-500/20 font-bold text-emerald-300'
                        : isLight
                          ? 'border-slate-300 bg-slate-50 text-slate-700 hover:border-violet-400'
                          : 'border-[#2b2b52] bg-[#0f0f22] text-slate-300 hover:border-violet-400/50'
                    }`}
                  >
                    {isAr ? lang.ar : lang.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Skills */}
          <div className="min-w-0 sm:col-span-2">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-1">
              <span className={`text-[11px] font-bold ${s.heading}`}>
                {isAr ? 'المهارات' : 'Skills'}
              </span>
              <span className={`text-[10px] ${s.muted}`}>
                {isAr
                  ? `${selectedSkills.length}/${NETWORK_SKILL_LIMITS.maxSkills} — تزكيات الزملاء لا تُعدّ شهادات`
                  : `${selectedSkills.length}/${NETWORK_SKILL_LIMITS.maxSkills} — peer endorsements, not certificates`}
              </span>
            </div>
            <p className={`mb-1.5 text-[10px] leading-relaxed ${s.muted}`}>
              {isAr
                ? 'اختر من القائمة المغلقة حتى يجدك بقية الأعضاء بنفس المفردات. المهارة إقرار منك، والتزكية رأي زميل — ولا واحدة منهما شهادة موثّقة.'
                : 'Pick from the closed list so members can find you with the same vocabulary. A skill is your claim, an endorsement is a colleague’s word — neither is a verified certificate.'}
            </p>
            <div className="min-w-0 space-y-1.5">
              {NETWORK_SKILL_GROUPS.map(group => {
                const groupSkills = NETWORK_SKILLS.filter(skill => skill.group === group.id);
                if (groupSkills.length === 0) return null;
                return (
                  <div key={group.id} className="min-w-0">
                    <p className={`mb-1 text-[10px] font-bold ${s.subtext}`}>{isAr ? group.ar : group.en}</p>
                    <div className="flex min-w-0 flex-wrap gap-1">
                      {groupSkills.map(skill => {
                        const active = selectedSkills.includes(skill.id);
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            data-testid={`np-skill-${skill.id}`}
                            aria-pressed={active}
                            onClick={() => {
                              const next = toggleSkill(draft.skills, skill.id);
                              update('skills', next.value);
                              setSkillLimitHit(next.rejected === 'limit');
                            }}
                            className={`min-w-0 rounded-full border px-2 py-0.5 text-[10px] transition ${
                              active
                                ? 'border-violet-400/60 bg-violet-500/20 text-violet-300'
                                : isLight
                                  ? 'border-slate-300 bg-slate-50 text-slate-700 hover:border-violet-400'
                                  : 'border-[#2b2b52] bg-[#0f0f22] text-slate-300 hover:border-violet-400/40 hover:text-violet-100'
                            }`}
                          >
                            {isAr ? skill.ar : skill.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            {skillLimitHit ? (
              <p role="status" className="mt-1 text-[10px] text-amber-400">
                {isAr
                  ? `الحد ${NETWORK_SKILL_LIMITS.maxSkills} مهارة — أزل واحدة قبل الإضافة.`
                  : `The limit is ${NETWORK_SKILL_LIMITS.maxSkills} skills — remove one first.`}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-2.5">
          <NetworkIdentityFields
            language={language}
            draft={draft}
            user={account?.user ?? null}
            uploadEnabled={uploadEnabled}
            errors={errorsByField}
            onChange={update}
            onBusyChange={setMediaBusy}
          />
        </div>

        <div className="mt-2.5 space-y-1.5">
          <label className={`flex items-center gap-2 text-[11px] ${s.subtext}`}>
            <input
              type="checkbox"
              checked={draft.isPublished}
              onChange={event => update('isPublished', event.target.checked)}
              className="h-3.5 w-3.5 shrink-0 accent-violet-500"
            />
            {isAr
              ? 'إظهار البطاقة في دليل الأعضاء (يمكن إخفاؤها في أي وقت)'
              : 'Show this card in the member directory (you can hide it any time)'}
          </label>
          <label className={`flex items-center gap-2 text-[11px] ${s.subtext}`}>
            <input
              type="checkbox"
              checked={draft.shareAcademyProgress}
              onChange={event => update('shareAcademyProgress', event.target.checked)}
              className="h-3.5 w-3.5 shrink-0 accent-violet-500"
            />
            {isAr
              ? 'إظهار ملخص إنجازي في الأكاديمية اختيارياً في صفحتي العامة'
              : 'Opt in to share my INSCO Academy learning milestones on my public profile'}
          </label>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <button
            type="submit"
            disabled={loading || (!profileLoaded && !cardUnread) || mediaBusy || save.status === 'saving'}
            aria-describedby={errors.length > 0 ? 'network-save-blockers' : undefined}
            className={s.buttonPrimary}
          >
            {save.status === 'saving' ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            {profile ? (isAr ? 'حفظ التعديلات' : 'Save changes') : isAr ? 'إنشاء البطاقة' : 'Create the card'}
          </button>

          {mediaBusy ? <span role="status" className="text-[10px] text-amber-400">{isAr ? 'انتظر انتهاء تجهيز الصورة قبل حفظ البطاقة.' : 'Wait for the image to finish processing before saving.'}</span> : null}
          {errors.length === 0 || !profileLoaded ? null : (
            <div
              id="network-save-blockers"
              data-testid="network-save-blockers"
              role="alert"
              className="min-w-0 basis-full rounded border border-amber-500/40 bg-amber-500/10 px-2 py-1.5 text-[10px] leading-relaxed text-amber-300"
            >
              <p className="font-bold">{blockers.title}</p>
              <ul className="mt-1 space-y-0.5">
                {blockers.items.map(item => (
                  <li key={item.field} className="flex flex-wrap items-baseline gap-1">
                    <button
                      type="button"
                      onClick={() => jumpToField(item.anchor)}
                      className="min-w-0 font-bold text-amber-200 underline decoration-dotted underline-offset-2"
                    >
                      {item.label}
                    </button>
                    <span className="min-w-0">{`— ${item.message}`}</span>
                  </li>
                ))}
                {blockers.count > blockers.items.length ? (
                  <li>{isAr ? `و${blockers.count - blockers.items.length} غيرها.` : `and ${blockers.count - blockers.items.length} more.`}</li>
                ) : null}
              </ul>
              <p className="mt-1 opacity-80">{blockers.hint}</p>
            </div>
          )}
          {save.status === 'saved' ? (
            <span role="status" className="text-[10px] font-bold text-emerald-400">
              {isAr ? 'تم الحفظ في حسابك.' : 'Saved to your account.'}
            </span>
          ) : null}
          {save.status === 'changed' ? (
            <span role="status" className="text-[10px] text-amber-400">
              {isAr ? 'حُفظت النسخة السابقة. لديك تعديلات أحدث لم تُحفظ؛ اضغط حفظ مرة أخرى.' : 'The previous version was saved. You have newer unsaved edits; save again.'}
            </span>
          ) : null}
          {save.status === 'error' ? (
            <span role="alert" className="text-[10px] text-rose-400">
              {save.message}
            </span>
          ) : null}
        </div>
        </fieldset>
      </form>

      <div className="min-w-0 space-y-3">
        <div className={`${s.card} p-3`}>
          <h4 className={`flex items-center gap-1.5 text-[11px] font-bold ${s.heading}`}>
            <Building2 className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
            {isAr ? 'حالة البطاقة' : 'Card status'}
          </h4>
          <ul className={`mt-1.5 space-y-1 text-[10px] ${s.subtext}`}>
            <li>{isAr ? `منشورة: ${draft.isPublished ? 'نعم' : 'لا'}` : `Published: ${draft.isPublished ? 'yes' : 'no'}`}</li>
            <li>{loading ? (isAr ? 'جارٍ التحميل…' : 'Loading…') : isAr ? 'مزامنة مع حسابك' : 'Synced with your account'}</li>
            {completeness.missingAr.length > 0 ? (
              <li className={s.muted}>
                {isAr
                  ? `ناقص: ${completeness.missingAr.join(' · ')}`
                  : `Missing: ${completeness.missingEn.join(' · ')}`}
              </li>
            ) : (
              <li className="text-emerald-400">{isAr ? 'البطاقة مكتملة.' : 'The card is complete.'}</li>
            )}
          </ul>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-[10px] leading-relaxed text-emerald-300">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-emerald-200">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {isAr ? 'الفرق الذي لا نخلطه' : 'The difference we do not blur'}
          </div>
          {isAr
            ? 'إقرارك بالشهادة شيء، والتحقق منها شيء آخر: لا شارة «مؤهل مُتحقَّق» تظهر من هنا، بل من مراجعة يدوية لجهة الإصدار في مسار التوثيق.'
            : 'Your claim is one thing, verification another: no “credential verified” badge appears from this form, only from a manual check with the issuer in the verification track.'}
        </div>
      </div>
      </div>
    </div>
  );
};

const Labelled: React.FC<{
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  className?: string;
  isLight?: boolean;
  children: React.ReactNode;
}> = ({ label, htmlFor, error, hint, className = '', isLight = false, children }) => (
  <div className={`min-w-0 ${className}`}>
    <label htmlFor={htmlFor} className={`block text-[10px] font-bold ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>
      {label}
    </label>
    <div className="mt-0.5">{children}</div>
    {error ? (
      <p className="mt-0.5 text-[10px] text-rose-400">{error}</p>
    ) : hint ? (
      <p className={`mt-0.5 text-[10px] ${isLight ? 'text-slate-500' : 'text-slate-500'}`}>{hint}</p>
    ) : null}
  </div>
);

const Notice: React.FC<{
  tone: 'neutral' | 'warning';
  testId: string;
  isAr?: boolean;
  isLight?: boolean;
  icon: React.ReactNode;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
}> = ({ tone, testId, isAr = true, isLight = false, icon, titleAr, titleEn, bodyAr, bodyEn }) => {
  const s = networkSurface(isLight);
  return (
    <div
      data-testid={testId}
      className={
        tone === 'warning'
          ? 'rounded-xl border border-amber-500/30 bg-amber-500/10 p-4'
          : `${s.card} p-4`
      }
    >
      <div className={`flex items-center gap-2 text-sm font-bold ${s.heading}`}>
        {icon}
        <span className="min-w-0">{isAr ? titleAr : titleEn}</span>
      </div>
      <p className={`mt-1.5 max-w-2xl text-[11px] leading-relaxed ${s.subtext}`}>
        {isAr ? bodyAr : bodyEn}
      </p>
      <span className="sr-only">{isAr ? bodyEn : bodyAr}</span>
    </div>
  );
};

const CvStructuredField: React.FC<{
  idPrefix: string;
  label: string;
  value: string;
  maxLength: number;
  isAr: boolean;
  isLight: boolean;
  titlePlaceholder: string;
  subtitlePlaceholder: string;
  periodPlaceholder: string;
  locationPlaceholder: string;
  detailsPlaceholder: string;
  textPlaceholder: string;
  onChange: (next: string) => void;
}> = ({
  idPrefix,
  label,
  value,
  maxLength,
  isAr,
  isLight,
  titlePlaceholder,
  subtitlePlaceholder,
  periodPlaceholder,
  locationPlaceholder,
  detailsPlaceholder,
  textPlaceholder,
  onChange,
}) => {
  const s = networkSurface(isLight);
  const [rawMode, setRawMode] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newItem, setNewItem] = useState<CvTimelineEntry>({
    title: '',
    subtitle: '',
    period: '',
    location: '',
    details: '',
  });
  const entries = useMemo(() => parseCvEntries(value), [value]);

  const appendEntry = () => {
    if (!newItem.title.trim()) return;
    const next = serializeCvEntries([...entries, newItem], maxLength);
    onChange(next);
    setNewItem({ title: '', subtitle: '', period: '', location: '', details: '' });
    setAdding(false);
  };

  const removeEntry = (idx: number) => {
    const remaining = entries.filter((_, i) => i !== idx);
    onChange(serializeCvEntries(remaining, maxLength));
  };

  return (
    <div className={`${s.subCard} min-w-0 space-y-2 p-2.5 sm:col-span-2`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={`${idPrefix}-raw`} className={`flex items-center gap-1.5 text-[10px] font-bold ${s.heading}`}>
          <FileText className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
          <span>{label}</span>
          <span className={`font-mono text-[9px] tabular-nums ${s.muted}`}>
            {value.length}/{maxLength}
          </span>
        </label>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setRawMode(false);
              setAdding(v => !v);
            }}
            data-testid={`${idPrefix}-add-toggle`}
            className="inline-flex items-center gap-1 rounded border border-violet-500/40 bg-violet-500/10 px-2 py-0.5 text-[10px] font-bold text-violet-300 transition cursor-pointer hover:border-violet-400"
          >
            <Plus className="h-3 w-3 shrink-0" aria-hidden="true" />
            {adding ? (isAr ? 'إلغاء' : 'Cancel') : isAr ? 'إضافة بند CV' : 'Add CV item'}
          </button>
          <button
            type="button"
            onClick={() => setRawMode(v => !v)}
            className={`text-[10px] font-bold underline cursor-pointer ${s.muted}`}
          >
            {rawMode ? (isAr ? 'عرض كبطاقات' : 'Cards view') : isAr ? 'تحرير نص حر' : 'Plain text'}
          </button>
        </div>
      </div>

      {adding && !rawMode ? (
        <div className="grid gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/5 p-2 sm:grid-cols-2">
          <input
            value={newItem.title}
            onChange={e => setNewItem(prev => ({ ...prev, title: e.target.value }))}
            placeholder={titlePlaceholder}
            className={s.input}
          />
          <input
            value={newItem.subtitle ?? ''}
            onChange={e => setNewItem(prev => ({ ...prev, subtitle: e.target.value }))}
            placeholder={subtitlePlaceholder}
            className={s.input}
          />
          <input
            value={newItem.period ?? ''}
            onChange={e => setNewItem(prev => ({ ...prev, period: e.target.value }))}
            placeholder={periodPlaceholder}
            className={s.input}
          />
          <input
            value={newItem.location ?? ''}
            onChange={e => setNewItem(prev => ({ ...prev, location: e.target.value }))}
            placeholder={locationPlaceholder}
            className={s.input}
          />
          <input
            value={newItem.details ?? ''}
            onChange={e => setNewItem(prev => ({ ...prev, details: e.target.value }))}
            placeholder={detailsPlaceholder}
            className={`${s.input} sm:col-span-2`}
          />
          <div className="flex justify-end sm:col-span-2">
            <button
              type="button"
              onClick={appendEntry}
              disabled={!newItem.title.trim()}
              data-testid={`${idPrefix}-add-save`}
              className={s.buttonPrimary}
            >
              <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {isAr ? 'إدراج في السيرة الذاتية' : 'Add to CV'}
            </button>
          </div>
        </div>
      ) : null}

      {rawMode ? (
        <textarea
          id={`${idPrefix}-raw`}
          className={`${s.input} resize-y`}
          rows={3}
          value={value}
          onChange={event => onChange(event.target.value)}
          maxLength={maxLength}
          placeholder={textPlaceholder}
        />
      ) : entries.length > 0 ? (
        <ul className="space-y-1.5">
          {entries.map((entry, idx) => (
            <li
              key={`${entry.title}-${idx}`}
              className={`flex items-start justify-between gap-2 rounded-lg border px-2.5 py-1.5 ${
                isLight ? 'border-slate-200 bg-white' : 'border-[#232345] bg-[#0b0b18]'
              }`}
            >
              <div className="min-w-0">
                <p className={`truncate text-[11px] font-bold ${s.heading}`}>{entry.title}</p>
                {[entry.subtitle, entry.period, entry.location].filter(Boolean).length > 0 ? (
                  <p className={`truncate text-[10px] ${s.subtext}`}>
                    {[entry.subtitle, entry.period, entry.location].filter(Boolean).join(' · ')}
                  </p>
                ) : null}
                {entry.details ? (
                  <p className={`mt-0.5 text-[10px] ${s.muted}`}>{entry.details}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => removeEntry(idx)}
                title={isAr ? 'حذف البند' : 'Remove item'}
                className="rounded p-1 text-rose-400 transition hover:bg-rose-500/10 cursor-pointer shrink-0"
              >
                <Trash2 className="h-3 w-3 shrink-0" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <textarea
          id={`${idPrefix}-raw`}
          className={`${s.input} resize-none`}
          rows={2}
          value={value}
          onChange={event => {
            // Keep the editor mounted while typing the first free-text entry.
            setRawMode(true);
            onChange(event.target.value);
          }}
          maxLength={maxLength}
          placeholder={textPlaceholder}
        />
      )}
    </div>
  );
};

export default NetworkProfileSection;
