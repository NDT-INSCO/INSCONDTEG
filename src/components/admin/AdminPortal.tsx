import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BrainCircuit, CircuitBoard, Fingerprint, FlaskConical, Globe2, Inbox, LayoutDashboard, LogOut, Megaphone, RotateCw, ShieldCheck } from 'lucide-react';
import { AdminApiError, adminClient as sameOriginClient, createAdminClient } from '../../admin/client';
import { AdminConnection, useAdminClient } from '../../admin/connection';
import type { DashboardData, QuoteStatus } from '../../admin/contract';
import { factorySnapshot } from '../../admin/factory';
import { signInWithPasskey } from '../../admin/passkeyClient';
import { pagesAdminOrigin } from '../../admin/pages';
import { adminPortalLink } from '../../admin/public';
import type { Language } from '../../types';
import { isStaticPages } from '../../utils/staticPages';
import { AdminAnnouncement } from './AdminAnnouncement';
import { AdminAgents } from './AdminAgents';
import { AdminLogin, type LoginPhase } from './AdminLogin';
import { AdminNotebooksPanel } from './AdminNotebooksPanel';
import { AdminOverview } from './AdminOverview';
import { AdminPasskeys } from './AdminPasskeys';
import { AdminQuotes } from './AdminQuotes';
import { AdminBrand, AdminLoading, AdminMessage, BackIcon, adminError, shortDate } from './AdminUi';

const AdminFactory = lazy(() => import('./AdminFactory'));

type GateState = {
  kind: Exclude<LoginPhase, 'static' | 'embedded'>;
  notice?: 'expired' | 'logout' | 'local_logout';
  problem?: unknown;
  recheckSession?: boolean;
} | { kind: 'ready'; initial: DashboardData };
interface PortalProps { language: Language; onBack: () => void; onToggleLanguage: () => void }

const hasErrorCode = (error: unknown, code: string) => error instanceof AdminApiError && error.code === code;
const checkFailure = (problem: unknown, recheckSession = false): GateState => ({
  kind: hasErrorCode(problem, 'not_configured') ? 'disabled' : 'offline',
  problem,
  recheckSession,
});

export default function AdminPortal(props: PortalProps) {
  const pages = pagesAdminOrigin();
  const client = useMemo(() => pages ? createAdminClient(pages) : sameOriginClient, [pages]);
  return <AdminConnection.Provider value={client}>
    <AdminGate {...props} pages={Boolean(pages)} />
  </AdminConnection.Provider>;
}

function AdminGate({ pages, ...props }: PortalProps & { pages: boolean }) {
  const adminClient = useAdminClient();
  const [gate, setGate] = useState<GateState>({ kind: 'checking' });
  const linkedPortal = adminPortalLink();
  const staticSite = isStaticPages() && !pages;
  const embedded = pages && typeof window !== 'undefined' && window.top !== window;
  const checking = gate.kind === 'checking';
  const rechecking = checking && gate.recheckSession === true;

  useEffect(() => {
    if (!checking || staticSite || embedded || linkedPortal) return;
    const controller = new AbortController();
    const { signal } = controller;
    void adminClient.dashboard(signal).then(initial => {
      if (!signal.aborted) setGate({ kind: 'ready', initial });
    }).catch(error => {
      if (!signal.aborted) setGate(hasErrorCode(error, 'signed_out') ? { kind: 'login' } : checkFailure(error, rechecking));
    });
    return () => controller.abort();
  }, [adminClient, checking, rechecking, linkedPortal, staticSite, embedded]);

  useEffect(() => {
    if (!pages) return;
    // A restored document must not retain the workspace or a bearer in BFCache.
    const clear = () => adminClient.clearSession();
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) setGate({ kind: 'login', notice: 'expired' });
    };
    window.addEventListener('pagehide', clear);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('pagehide', clear);
      window.removeEventListener('pageshow', restore);
      clear();
    };
  }, [adminClient, pages]);

  const onSessionError = useCallback((error: unknown) => {
    if (hasErrorCode(error, 'signed_out')) {
      adminClient.clearSession();
      setGate({ kind: 'login', notice: 'expired' });
      return true;
    }
    if (hasErrorCode(error, 'not_configured')) {
      adminClient.clearSession();
      setGate(checkFailure(error));
      return true;
    }
    return false;
  }, [adminClient]);

  async function login(authenticate: () => Promise<void>, signal: AbortSignal) {
    try {
      await authenticate();
    } catch (error) {
      if (signal.aborted) return;
      if (!onSessionError(error)) throw error;
      return;
    }
    if (signal.aborted) return;
    try {
      const initial = await adminClient.dashboard(signal);
      if (!signal.aborted) setGate({ kind: 'ready', initial });
    } catch (error) {
      if (signal.aborted) return;
      if (hasErrorCode(error, 'signed_out')) throw new AdminApiError(pages ? 'session_unrecognised' : 'cookies_blocked');
      // The credential request completed. Retry the protected read, not the password or passkey.
      setGate(checkFailure(error, true));
    }
  }

  async function logout() {
    try {
      await adminClient.logout();
      setGate({ kind: 'login', notice: 'logout' });
    } catch (error) {
      if (!pages) throw error;
      // Remove the in-memory grant and private UI even if storage is unreachable.
      adminClient.clearSession();
      setGate({ kind: 'login', notice: 'local_logout' });
    }
  }

  if (gate.kind === 'ready' && !staticSite && !embedded && !linkedPortal) {
    return <AdminWorkspace {...props} initial={gate.initial} onSessionError={onSessionError} onLogout={logout} />;
  }
  const screen = gate.kind === 'ready' ? null : gate;
  return <AdminLogin {...props}
    phase={embedded ? 'embedded' : staticSite ? 'static' : screen?.kind ?? 'checking'} notice={screen?.notice}
    linkedPortal={linkedPortal} problem={screen?.problem} recheckSession={screen?.recheckSession} pages={pages}
    onLogin={(password, signal) => login(() => adminClient.login(password, signal), signal)}
    onPasskeyLogin={signal => login(() => signInWithPasskey(adminClient, signal), signal)}
    onRetry={() => setGate({ kind: 'checking', recheckSession: screen?.recheckSession })} />;
}

const VIEWS = [
  { id: 'overview', icon: LayoutDashboard, ar: 'نظرة عامة', en: 'Overview' },
  { id: 'factory', icon: CircuitBoard, ar: 'مصنع البرمجيات', en: 'Software Factory' },
  { id: 'agents', icon: BrainCircuit, ar: 'وكلاء الذكاء الاصطناعي', en: 'AI Agents' },
  { id: 'notebooks', icon: FlaskConical, ar: 'معمل النوتبوكس', en: 'Notebooks lab' },
  { id: 'quotes', icon: Inbox, ar: 'صندوق الطلبات', en: 'Quote requests' },
  { id: 'announcement', icon: Megaphone, ar: 'إعلانات الموقع', en: 'Announcements' },
  { id: 'passkeys', icon: Fingerprint, ar: 'مفاتيح المرور', en: 'Passkeys' },
] as const;
type ViewId = (typeof VIEWS)[number]['id'];

function AdminWorkspace({ language, initial, onBack, onToggleLanguage, onSessionError, onLogout }: PortalProps & {
  initial: DashboardData;
  onSessionError: (error: unknown) => boolean;
  onLogout: () => Promise<void>;
}) {
  const adminClient = useAdminClient();
  const ar = language === 'ar';
  const [data, setData] = useState(initial);
  const [active, setActive] = useState<ViewId>('overview');
  const [factoryVisited, setFactoryVisited] = useState(false);
  const [agentsVisited, setAgentsVisited] = useState(false);
  const [initialStatus, setInitialStatus] = useState<QuoteStatus | ''>('');
  const [reference, setReference] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // The expiry and snapshot are from the same server clock. A fast phone clock
    // must not immediately sign out a valid session; the API still enforces expiry.
    const remaining = Math.max(0, data.sessionExpiresAt - Date.parse(data.updatedAt));
    const timer = window.setTimeout(() => onSessionError(new AdminApiError('signed_out')), remaining);
    return () => window.clearTimeout(timer);
  }, [data.sessionExpiresAt, data.updatedAt, onSessionError]);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [active, reference]);

  async function refresh() {
    if (refreshing || signingOut) return;
    setRefreshing(true);
    setError(null);
    try {
      setData(await adminClient.dashboard());
    } catch (cause) {
      if (!onSessionError(cause)) setError(cause);
    } finally {
      setRefreshing(false);
    }
  }

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    setError(null);
    try {
      await onLogout();
    } catch (cause) {
      if (!onSessionError(cause)) setError(cause);
    } finally {
      setSigningOut(false);
    }
  }

  function navigate(view: ViewId, status: QuoteStatus | '' = '', quote: string | null = null) {
    setActive(view);
    if (view === 'factory') setFactoryVisited(true);
    if (view === 'agents') setAgentsVisited(true);
    setInitialStatus(status);
    setReference(quote);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function selectQuote(quote: string | null) {
    setReference(quote);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  return (
    <div className="ad-theme ad-workspace">
      <aside className="ad-sidebar">
        <AdminBrand language={language} />
        <p className="ad-sidebar-label">{ar ? 'مساحة العمل' : 'WORKSPACE'}</p>
        <nav className="ad-sidebar-nav" aria-label={ar ? 'أقسام الإدارة' : 'Admin sections'}>
          {VIEWS.map(({ icon: Icon, id, ...label }) => (
            <button key={id} type="button" className="ad-nav-button" aria-current={active === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={19} aria-hidden="true" /><span>{label[language]}</span></button>
          ))}
        </nav>
        <div className="ad-sidebar-bottom">
          <div className="ad-private"><ShieldCheck size={17} aria-hidden="true" />{ar ? 'جلسة إدارة محمية' : 'Private admin session'}</div>
          <button type="button" className="ad-nav-button" onClick={onBack}><BackIcon /><span>{ar ? 'العودة للموقع' : 'Back to site'}</span></button>
          <button type="button" className="ad-nav-button ad-logout" disabled={signingOut} onClick={() => void signOut()}><LogOut size={17} aria-hidden="true" className="ad-directional" /><span>{signingOut ? (ar ? 'جارٍ الخروج…' : 'Signing out…') : (ar ? 'تسجيل الخروج' : 'Sign out')}</span></button>
        </div>
      </aside>
      <main className="ad-workspace-content">
        <header className="ad-topbar">
          <div>
            <span className="ad-topbar-label">{ar ? 'بوابة إدارة إنسكو' : 'INSCO ADMIN'}</span>
            <h1 ref={heading} tabIndex={-1}>{reference ? (ar ? 'بيانات الطلب' : 'Request details') : VIEWS.find(view => view.id === active)![language]}</h1>
          </div>
          <div className="ad-topbar-actions">
            {(active === 'overview' || active === 'factory') && <>
              <small>{ar ? 'آخر تحديث:' : 'Updated:'} <time dateTime={data.updatedAt}>{shortDate(data.updatedAt, language, { timeStyle: 'short' })}</time></small>
              <button type="button" className="ad-icon-button" disabled={refreshing} onClick={() => void refresh()} aria-label={ar ? 'تحديث الملخص' : 'Refresh overview'} title={ar ? 'تحديث الملخص' : 'Refresh overview'}><RotateCw size={17} aria-hidden="true" className={refreshing ? 'ad-spin' : ''} /></button>
            </>}
            <button type="button" className="ad-icon-button" onClick={onToggleLanguage} aria-label={ar ? 'Switch to English' : 'التحويل إلى العربية'} title={ar ? 'English' : 'العربية'}><Globe2 size={17} aria-hidden="true" /><span lang={ar ? 'en' : 'ar'}>{ar ? 'EN' : 'ع'}</span></button>
          </div>
        </header>
        <div className="ad-workspace-body" aria-busy={refreshing}>
          {error != null && <AdminMessage>{adminError(error, language)}</AdminMessage>}
          {active === 'overview' && <AdminOverview language={language} data={data} onInbox={status => navigate('quotes', status)} onQuote={quote => navigate('quotes', '', quote)} onAnnouncement={() => navigate('announcement')} />}
          {active === 'quotes' && <AdminQuotes language={language} initialStatus={initialStatus} reference={reference} onOpen={selectQuote} onSessionError={onSessionError} onUpdate={() => void refresh()} />}
          {active === 'announcement' && <AdminAnnouncement language={language} initial={data.announcement} onSessionError={onSessionError} onSaved={announcement => setData(current => ({ ...current, announcement }))} />}
          {active === 'passkeys' && <AdminPasskeys language={language} onSessionError={onSessionError} />}
          {agentsVisited && <div hidden={active !== 'agents'}><AdminAgents language={language} active={active === 'agents'} /></div>}
          {active === 'notebooks' && <AdminNotebooksPanel language={language} />}
          {factoryVisited && <div hidden={active !== 'factory'}>
            <Suspense fallback={<AdminLoading language={language} />}>
              <AdminFactory language={language} snapshot={factorySnapshot(data)} aiConfigured={data.services.factoryAiConfigured === true}
                active={active === 'factory' && !signingOut} onSessionError={onSessionError} />
            </Suspense>
          </div>}
        </div>
        <footer className="ad-workspace-footer"><span>© 2026 INSCO</span><span>{ar ? 'مركز عمليات الموقع' : 'Site operations workspace'}</span></footer>
      </main>
    </div>
  );
}
