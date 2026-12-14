/**
 * Regression suite for Client Portal inspection bug fixes:
 * - Safe, localized Firestore & hardware error formatting (zero raw JSON / stack leaks)
 * - ClientCompaniesSection error banner visibility when modal is closed, coordinate/geofence validation, optimistic create handoff
 * - ClientRequestsSection async account sync, busy guard, duplicate company check, & admin action error handling
 * - ClientCompanyDossier cross-tab error banner, Escape/backdrop modal dismissal, & inline delete confirmation dialog
 * - EmployeeTimeClockPortal live <video>.srcObject binding on mount, camera stop, & DOMException mapping
 * - CommunityWorkspacesHub error handling on member connect & AI announcement publish
 * - ClientPortal optimistic company dossier resolution & clean loading distinction
 */
import React from 'react';
import { afterEach, beforeEach, mock, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="en" dir="ltr"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/',
  pretendToBeVisual: true,
});

Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  sessionStorage: dom.window.sessionStorage,
  HTMLElement: dom.window.HTMLElement,
  HTMLVideoElement: dom.window.HTMLVideoElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  KeyboardEvent: dom.window.KeyboardEvent,
  history: dom.window.history,
  IS_REACT_ACT_ENVIRONMENT: true,
});
dom.window.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};

let currentUser: any = {
  uid: 'user-1',
  email: 'client@example.test',
  emailVerified: true,
  displayName: 'Client Inspector',
  providerData: [{ providerId: 'password' }],
};
let isAdminMock = false;
let companiesListener: ((rows: any[]) => void) | null = null;
let requestsListener: ((rows: any[]) => void) | null = null;
let seedArchiveImpl: (uid: string, existing: any[]) => Promise<number> = async () => 0;
let createCompanyImpl: (uid: string, input: any) => Promise<any> = async (_uid, input) => ({
  id: 'comp_created_1',
  ...input,
  createdByUid: 'user-1',
  employeesCount: 0,
  reportsCount: 0,
});
let adminUpdateRequestImpl: (reqId: string, patch: any) => Promise<void> = async () => {};
let updateCompanyImpl: (companyId: string, patch: any) => Promise<void> = async () => {};
let createEmployeeImpl: (uid: string, company: any, input: any) => Promise<any> = async (_uid, company, input) => ({
  id: 'emp_new_1',
  companyId: company.id,
  companyCode: company.companyCode,
  fullName: input.fullName,
  roleTitle: input.roleTitle,
  badgeCode: input.badgeCode,
  faceEnrolled: Boolean(input.faceEnrolled),
  onlineStatus: 'active',
  createdByUid: 'user-1',
});
let deleteReportImpl: (companyId: string, reportId: string) => Promise<void> = async () => {};
let connectMemberImpl: (...args: any[]) => Promise<void> = async () => {};
let createPostImpl: (...args: any[]) => Promise<any> = async () => ({ id: 'post_1' });

const realService = await import('../src/client/firestoreClientService');

mock.module('../src/client/firestoreClientService.ts', {
  namedExports: {
    ...realService,
    isPortalFirestoreReady: () => true,
    isVerifiedAdminUser: () => isAdminMock,
    isVerifiedPortalUser: (u: any) => Boolean(u?.emailVerified),
    observeClientPortalAuth: (cb: (u: any) => void) => {
      cb(currentUser);
      return () => {};
    },
    confirmClientPortalVerification: async () => Boolean(currentUser?.emailVerified),
    loadPendingRegistrationDraft: () => null,
    clearPendingRegistrationDraft: () => {},
    resendClientVerificationEmail: async () => {},
    signOutClientPortal: async () => {},
    subscribeMyClientAccount: (_uid: string, onData: (acc: any) => void) => {
      onData({
        uid: currentUser?.uid || 'user-1',
        fullName: 'Client Inspector',
        email: 'client@example.test',
        phone: '+201001234567',
        organizationName: 'Delta Inspection',
        requestedCompanyCode: 'INS-CO-0900',
        approvalStatus: 'approved',
        role: isAdminMock ? 'admin' : 'client',
      });
      return () => {};
    },
    subscribeCompanies: (_uid: string, _isAdmin: boolean, onData: (rows: any[]) => void) => {
      companiesListener = onData;
      return () => {
        companiesListener = null;
      };
    },
    subscribeClientRequests: (_uid: string, _isAdmin: boolean, onData: (rows: any[]) => void) => {
      requestsListener = onData;
      onData([]);
      return () => {
        requestsListener = null;
      };
    },
    subscribeCompanyReports: (_cid: string, _uid: string, _isAdmin: boolean, onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeCompanyEmployees: (_cid: string, _uid: string, _isAdmin: boolean, onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeCompanyAttendance: (_cid: string, _uid: string, _isAdmin: boolean, onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeMyCommunityWorkspace: (_uid: string, onData: (p: any) => void) => {
      onData(null);
      return () => {};
    },
    subscribeCommunityWorkspaces: (_isAdmin: boolean, onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeCommunityPosts: (_isAdmin: boolean, onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeCommunityOpportunities: (onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeMyConnections: (_uid: string, onData: (rows: any[]) => void) => {
      onData([]);
      return () => {};
    },
    initializeStarterCompaniesArchive: (uid: string, existing: any[]) => seedArchiveImpl(uid, existing),
    createCompanyWithUniqueCode: (uid: string, input: any) => createCompanyImpl(uid, input),
    adminUpdateClientRequest: (reqId: string, patch: any) => adminUpdateRequestImpl(reqId, patch),
    updateCompanyRecord: (cid: string, patch: any) => updateCompanyImpl(cid, patch),
    createCompanyEmployee: (uid: string, company: any, input: any) => createEmployeeImpl(uid, company, input),
    deleteCompanyReport: (cid: string, rid: string) => deleteReportImpl(cid, rid),
    connectWithCommunityMember: (...args: any[]) => connectMemberImpl(...args),
    createCommunityPost: (...args: any[]) => createPostImpl(...args),
  },
});

const realAgentsClient = await import('../src/ai/agentsClient');

mock.module('../src/ai/agentsClient.ts', {
  namedExports: {
    ...realAgentsClient,
    runCommunityAssist: async () => ({ reply: 'ok' }),
    runSiteManagerAgent: async () => ({
      healthStatus: 'GREEN',
      summary: 'Operations healthy',
      priorityActions: [],
      announcementDraft: {
        title: 'Safety Notice',
        body: 'Follow site PPE and RT perimeter rules.',
        ndtMethod: 'RT',
      },
    }),
  },
});

const { formatClientProfileError } = await import('../src/client/errorFormatting');
const { ClientCompaniesSection } = await import('../src/components/client/ClientCompaniesSection');
const { ClientRequestsSection } = await import('../src/components/client/ClientRequestsSection');
const { ClientCompanyDossier } = await import('../src/components/client/ClientCompanyDossier');
const { EmployeeTimeClockPortal } = await import('../src/components/client/EmployeeTimeClockPortal');
const { CommunityWorkspacesHub } = await import('../src/components/client/CommunityWorkspacesHub');
const { ClientPortal } = await import('../src/components/client/ClientPortal');
const { SiteAccountProvider } = await import('../src/account/SiteAccountContext');
const { render, fireEvent, cleanup, waitFor, within } = await import('@testing-library/react');

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  isAdminMock = false;
  currentUser = {
    uid: 'user-1',
    email: 'client@example.test',
    emailVerified: true,
    displayName: 'Client Inspector',
    providerData: [{ providerId: 'password' }],
  };
  companiesListener = null;
  requestsListener = null;
  seedArchiveImpl = async () => 0;
  createCompanyImpl = async (_uid, input) => ({
    id: 'comp_created_1',
    ...input,
    createdByUid: 'user-1',
    employeesCount: 0,
    reportsCount: 0,
  });
  adminUpdateRequestImpl = async () => {};
  updateCompanyImpl = async () => {};
  createEmployeeImpl = async (_uid, company, input) => ({
    id: 'emp_new_1',
    companyId: company.id,
    companyCode: company.companyCode,
    fullName: input.fullName,
    roleTitle: input.roleTitle,
    badgeCode: input.badgeCode,
    faceEnrolled: Boolean(input.faceEnrolled),
    onlineStatus: 'active',
    createdByUid: 'user-1',
  });
  deleteReportImpl = async () => {};
  connectMemberImpl = async () => {};
  createPostImpl = async () => ({ id: 'post_1' });
});

afterEach(() => {
  cleanup();
});

test('formatClientProfileError maps Firestore codes & safe keywords without leaking raw JSON/prefixes', () => {
  const rawLeak = Object.assign(new Error('{"error":"Firestore write failed (permission-denied)","path":"companies/1"}'), {
    code: 'permission-denied',
  });
  const enMsg = formatClientProfileError(rawLeak, 'en');
  const arMsg = formatClientProfileError(rawLeak, 'ar');
  assert.doesNotMatch(enMsg, /\{|"error"|companies\/1|Firestore write failed/);
  assert.doesNotMatch(arMsg, /\{|"error"|companies\/1|Firestore write failed/);
  assert.match(enMsg, /denied|verified/i);
  assert.match(arMsg, /رفضت|صلاحيات/);

  assert.match(formatClientProfileError(new Error('Invalid company code format'), 'en'), /invalid/i);
  assert.match(formatClientProfileError(Object.assign(new Error('dup'), { code: 'already-exists' }), 'ar'), /مسجل بالفعل/);
  assert.match(formatClientProfileError(Object.assign(new Error('missing'), { code: 'not-found' }), 'en'), /not be found/i);
  assert.match(formatClientProfileError(Object.assign(new Error('quota'), { code: 'resource-exhausted' }), 'en'), /capacity limit/i);
});

test('ClientCompaniesSection surfaces seed errors with modal closed, validates coordinates/radius, and hands off optimistic company', async () => {
  seedArchiveImpl = async () => {
    throw Object.assign(new Error('Firestore create failed (permission-denied)'), { code: 'permission-denied' });
  };

  const opened: Array<{ id: string; company?: any }> = [];
  let createCalls = 0;
  createCompanyImpl = async (_uid, input) => {
    createCalls++;
    return { id: 'comp_opt_99', ...input, createdByUid: 'user-1', employeesCount: 0, reportsCount: 0 };
  };

  const ui = render(
    <ClientCompaniesSection
      language="en"
      currentUid="user-1"
      isAdmin={true}
      companies={[]}
      reportsByCompany={{}}
      onOpenCompanyDossier={(id, co) => opened.push({ id, company: co })}
    />
  );

  // Trigger seed archive failure while create modal is closed
  fireEvent.click(ui.getByRole('button', { name: /Initialize 3 Sample Coded Companies/i }));
  const alert = await ui.findByRole('alert');
  assert.match(alert.textContent || '', /denied/i);
  assert.doesNotMatch(alert.textContent || '', /Firestore create failed/);
  fireEvent.click(within(alert).getByRole('button', { name: /Dismiss/i }));
  assert.equal(ui.queryByRole('alert'), null);

  // Open create modal & test invalid latitude validation
  fireEvent.click(ui.getByRole('button', { name: /Add & Code Company/i }));
  fireEvent.change(ui.getByLabelText(/Company Name \(Arabic\) \*/i), { target: { value: 'شركة الاختبار' } });
  fireEvent.change(ui.getByLabelText(/Company Name \(English\) \*/i), { target: { value: 'Test Inspection Co' } });
  const latInput = ui.getByLabelText(/Project Latitude/i) as HTMLInputElement;
  fireEvent.change(latInput, { target: { value: '125' } });
  fireEvent.click(ui.getByRole('button', { name: /Save & Assign Code/i }));

  const coordAlert = await ui.findByRole('alert');
  assert.match(coordAlert.textContent || '', /Latitude must be between -90 and 90/i);
  assert.equal(createCalls, 0);

  // Fix coordinates, test invalid radius
  fireEvent.change(latInput, { target: { value: '30.05' } });
  const radiusInput = ui.getByLabelText(/Geofence Radius/i) as HTMLInputElement;
  fireEvent.change(radiusInput, { target: { value: '10' } });
  fireEvent.submit(radiusInput.closest('form')!);
  assert.match((await ui.findByRole('alert')).textContent || '', /Geofence radius must be between/i);
  assert.equal(createCalls, 0);

  // Fix radius and submit successfully
  fireEvent.change(radiusInput, { target: { value: '600' } });
  fireEvent.click(ui.getByRole('button', { name: /Save & Assign Code/i }));

  await waitFor(() => assert.equal(opened.length, 1));
  assert.equal(opened[0].id, 'comp_opt_99');
  assert.equal(opened[0].company?.nameEn, 'Test Inspection Co');
});

test('ClientRequestsSection syncs async account profile defaults and handles admin errors without unhandled rejections', async () => {
  adminUpdateRequestImpl = async () => {
    throw Object.assign(new Error('Firestore update failed (permission-denied)'), { code: 'permission-denied' });
  };
  let createCalls = 0;
  createCompanyImpl = async (_uid, input) => {
    createCalls++;
    return { id: 'comp_promo', ...input };
  };

  const reqRow = {
    id: 'req_1',
    requestCode: 'REQ-2026-AB12',
    companyName: 'Suez Oil',
    companyCode: 'INS-CO-0101',
    contactName: 'Eng. Karim',
    phone: '+201012345678',
    submittedByUid: 'client-9',
    submittedByEmail: 'karim@suezoil.test',
    serviceMethods: ['RT'],
    projectLocation: 'Suez',
    urgency: 'normal' as const,
    scopeSummary: 'RT pipeline welds',
    status: 'new' as const,
  };

  const existingCompany = {
    id: 'comp_existing_1',
    companyCode: 'INS-CO-0101',
    nameAr: 'السويس للبترول',
    nameEn: 'Suez Oil',
    archiveCategory: 'active_testing' as const,
    hasActiveTestingDossier: true,
    sector: 'Oil & Gas',
    createdByUid: 'admin-1',
    employeesCount: 0,
    reportsCount: 0,
  };

  const promoted: Array<{ id: string; co?: any }> = [];
  const ui = render(
    <ClientRequestsSection
      language="en"
      user={{ uid: 'admin-1', email: 'admin@example.test', displayName: null } as any}
      account={null}
      isAdmin={true}
      requests={[reqRow]}
      companies={[existingCompany]}
      onCompanyCreatedFromRequest={(id, co) => promoted.push({ id, co })}
    />
  );

  // Delayed account arrives asynchronously and hydrates empty fields
  ui.rerender(
    <ClientRequestsSection
      language="en"
      user={{ uid: 'admin-1', email: 'admin@example.test', displayName: null } as any}
      account={{
        uid: 'admin-1',
        fullName: 'Tarek Hassan',
        email: 'admin@example.test',
        phone: '+201099988877',
        organizationName: 'INSCO Client Co',
        requestedCompanyCode: 'INS-CO-0555',
        approvalStatus: 'approved',
        role: 'admin',
      }}
      isAdmin={true}
      requests={[reqRow]}
      companies={[existingCompany]}
      onCompanyCreatedFromRequest={(id, co) => promoted.push({ id, co })}
    />
  );

  await waitFor(() => {
    assert.equal((ui.getByLabelText(/Company Name \*/i) as HTMLInputElement).value, 'INSCO Client Co');
  });

  // Trigger failing admin review save & verify alert surfaces without raw error leaks
  fireEvent.click(ui.getByRole('button', { name: /Update Status/i }));
  fireEvent.click(ui.getByRole('button', { name: 'Save' }));
  const alert = await ui.findByRole('alert');
  assert.match(alert.textContent || '', /denied/i);
  assert.doesNotMatch(alert.textContent || '', /Firestore update failed/);

  // Exit inline edit mode, then promote request whose companyCode matches existingCompany -> should not call createCompanyImpl
  fireEvent.click(ui.getByRole('button', { name: /Cancel request edit/i }));
  fireEvent.click(ui.getByRole('button', { name: /Code Company & Open Dossier/i }));
  await waitFor(() => assert.match((ui.getByRole('alert')).textContent || '', /denied/i));
  assert.equal(createCalls, 0);
});

test('ClientCompanyDossier confirms report deletion via alertdialog, closes preview on Escape, and shows cross-tab errors', async () => {
  updateCompanyImpl = async () => {
    throw Object.assign(new Error('Firestore update failed (permission-denied)'), { code: 'permission-denied' });
  };
  let deletedIds: string[] = [];
  deleteReportImpl = async (_cid, rid) => {
    deletedIds.push(rid);
  };

  const company = {
    id: 'comp_1',
    companyCode: 'INS-CO-0101',
    nameAr: 'بتروجت',
    nameEn: 'Petrojet',
    archiveCategory: 'active_testing' as const,
    hasActiveTestingDossier: true,
    sector: 'Oil & Gas',
    createdByUid: 'user-1',
    employeesCount: 0,
    reportsCount: 1,
  };
  const report = {
    id: 'rep_1',
    companyId: 'comp_1',
    companyCode: 'INS-CO-0101',
    reportNumber: 'INS-CO-0101-UT-2026-001',
    title: 'Pipeline UT Report',
    method: 'UT' as const,
    projectName: 'Suez Line A',
    inspectionDate: '2026-04-01',
    inspectorName: 'Eng. Ali',
    templateKey: 'ut_weld_v1' as const,
    verdict: 'accepted' as const,
    status: 'issued' as const,
    archiveSource: 'new_entry' as const,
    notes: 'Clean weld',
    technicalData: {},
  };

  const ui = render(
    <ClientCompanyDossier
      language="en"
      currentUid="user-1"
      isAdmin={true}
      company={company}
      reports={[report]}
      onBackToArchive={() => {}}
    />
  );

  // Open report preview via Dossier view and verify Escape closes it
  fireEvent.click(ui.getByRole('button', { name: /Preview report INS-CO-0101-UT-2026-001/i }));
  assert.ok(ui.getByRole('dialog'));
  fireEvent.keyDown(window, { key: 'Escape' });
  await waitFor(() => assert.equal(ui.queryByRole('dialog'), null));

  // Switch to Profile tab and trigger profile error -> visible even on non-builder tab!
  fireEvent.click(ui.getByRole('tab', { name: /Company Profile & Scope/i }));
  fireEvent.click(ui.getByRole('button', { name: /Save Dossier Profile/i }));
  const errBanner = await ui.findByRole('alert');
  assert.match(errBanner.textContent || '', /denied/i);

  // Switch back to archive -> stale formError is cleared
  fireEvent.click(ui.getByRole('tab', { name: /Reports Archive/i }));
  assert.equal(ui.queryByRole('alert'), null);

  // Click Delete -> must ask via alertdialog first, not delete immediately
  fireEvent.click(ui.getByRole('button', { name: /Delete report INS-CO-0101-UT-2026-001/i }));
  assert.equal(deletedIds.length, 0);
  const confirmDialog = ui.getByRole('alertdialog');
  assert.match(confirmDialog.textContent || '', /INS-CO-0101-UT-2026-001/);

  // Confirm deletion
  fireEvent.click(within(confirmDialog).getByRole('button', { name: /Confirm Delete/i }));
  await waitFor(() => assert.deepEqual(deletedIds, ['rep_1']));
});

test('EmployeeTimeClockPortal binds MediaStream to mounted <video>, cleans up on Close, and maps camera NotAllowedError cleanly', async () => {
  let stoppedCount = 0;
  const fakeStream = {
    getTracks: () => [{ stop: () => { stoppedCount++; } }],
  } as unknown as MediaStream;

  let denyCamera = false;
  Object.defineProperty(globalThis.navigator, 'mediaDevices', {
    configurable: true,
    value: {
      getUserMedia: async () => {
        if (denyCamera) {
          const err = new Error('Permission denied by user');
          (err as any).name = 'NotAllowedError';
          throw err;
        }
        return fakeStream;
      },
    },
  });

  const company = {
    id: 'comp_1',
    companyCode: 'INS-CO-0101',
    nameAr: 'بتروجت',
    nameEn: 'Petrojet',
    archiveCategory: 'active_testing' as const,
    hasActiveTestingDossier: true,
    sector: 'Oil & Gas',
    siteLat: 31.5453,
    siteLng: 31.0872,
    geofenceRadiusMeters: 500,
    createdByUid: 'user-1',
    employeesCount: 1,
    reportsCount: 0,
  };
  const emp = {
    id: 'emp_1',
    companyId: 'comp_1',
    companyCode: 'INS-CO-0101',
    fullName: 'Mazen Adel',
    roleTitle: 'RT Inspector',
    badgeCode: 'EMP-101',
    faceEnrolled: true,
    onlineStatus: 'active' as const,
    createdByUid: 'user-1',
  };

  const ui = render(
    <EmployeeTimeClockPortal
      language="en"
      currentUid="user-1"
      companies={[company]}
      selectedCompanyId="comp_1"
      employees={[emp]}
      attendanceLogs={[]}
    />
  );

  // Open camera -> <video> mounts asynchronously with cameraActive=true and effect attaches srcObject!
  fireEvent.click(ui.getByRole('button', { name: /Open Camera/i }));
  await waitFor(() => {
    const video = document.querySelector('video') as HTMLVideoElement | null;
    assert.ok(video);
    assert.equal(video.srcObject, fakeStream);
  });

  // Close camera -> stops tracks and unmounts <video>
  fireEvent.click(ui.getByRole('button', { name: 'Close' }));
  await waitFor(() => {
    assert.equal(document.querySelector('video'), null);
    assert.equal(stoppedCount, 1);
  });

  // Camera permission denied -> clean friendly message without raw error text
  denyCamera = true;
  fireEvent.click(ui.getByRole('button', { name: /Open Camera/i }));
  await waitFor(() => {
    assert.ok(ui.getByText(/Camera permission was denied/i));
  });
});

test('CommunityWorkspacesHub catches connect and announcement publish errors cleanly without unhandled rejections', async () => {
  connectMemberImpl = async () => {
    throw Object.assign(new Error('Firestore write failed (permission-denied)'), { code: 'permission-denied' });
  };
  createPostImpl = async () => {
    throw Object.assign(new Error('Firestore create failed (unavailable)'), { code: 'unavailable' });
  };

  const member = {
    uid: 'peer-2',
    displayName: 'Nadia Sami',
    headline: 'PAUT Level III',
    organizationName: 'Gulf NDT',
    sector: 'NDT',
    city: 'Alexandria',
    companiesManaged: 1,
    isPublished: true,
    endorsementsCount: 3,
  };

  const ui = render(
    <CommunityWorkspacesHub
      language="en"
      user={{ uid: 'admin-1', displayName: 'Admin Eng' } as any}
      account={null}
      myProfile={null}
      directoryProfiles={[member]}
      companies={[]}
      isAdmin={true}
      onOpenCompanies={() => {}}
      onOpenTimeClock={() => {}}
    />
  );

  // Connect from right-rail Suggested Peers on Feed tab -> alert surfaces without unhandled rejection
  fireEvent.click(ui.getByRole('button', { name: 'Connect' }));
  const connectAlert = await ui.findByRole('alert');
  assert.match(connectAlert.textContent || '', /denied/i);
  assert.doesNotMatch(connectAlert.textContent || '', /Firestore write failed/);

  // Draft announcement and trigger publish failure -> managerError alert surfaces cleanly
  fireEvent.click(ui.getByRole('button', { name: /Draft Notice/i }));
  const publishBtn = await ui.findByRole('button', { name: /Publish Pinned AI Announcement/i });
  fireEvent.click(publishBtn);
  const alerts = await ui.findAllByRole('alert');
  assert.ok(alerts.some(a => /connection|internet|database/i.test(a.textContent || '')));
});

test('ClientPortal resolves optimistically created company dossier without flashing unavailable during snapshot delay', async () => {
  createCompanyImpl = async (_uid, input) => ({
    id: 'comp_opt_portal',
    ...input,
    createdByUid: 'user-1',
    employeesCount: 0,
    reportsCount: 0,
  });

  const ControlledPortal: React.FC = () => {
    const [sec, setSec] = React.useState<any>('companies');
    const [cid, setCid] = React.useState<string | undefined>(undefined);
    return (
      <SiteAccountProvider>
        <ClientPortal
          language="en"
          section={sec}
          companyId={cid}
          onNavigateSection={(nextSec, nextCid) => {
            setSec(nextSec);
            setCid(nextCid);
          }}
          onOpenCompanyPortal={() => {}}
        />
      </SiteAccountProvider>
    );
  };

  const ui = render(<ControlledPortal />);

  // Snapshot emits empty companies initially
  await waitFor(() => assert.ok(companiesListener));
  companiesListener!([]);

  // Create new company from inside ClientPortal
  const addBtn = await ui.findByRole('button', { name: /Add & Code Company/i });
  fireEvent.click(addBtn);
  fireEvent.change(ui.getByLabelText(/Company Name \(Arabic\) \*/i), { target: { value: 'شركة سريعة' } });
  fireEvent.change(ui.getByLabelText(/Company Name \(English\) \*/i), { target: { value: 'Instant Dossier Co' } });
  fireEvent.click(ui.getByRole('button', { name: /Save & Assign Code/i }));

  // Even BEFORE Firestore companiesListener delivers the new snapshot, ClientCompanyDossier opens immediately!
  await waitFor(() => {
    assert.ok(ui.getByTestId('company-dossier-view'));
    assert.ok(ui.getByText('Instant Dossier Co'));
  });
  assert.equal(ui.queryByText(/Company Dossier Unavailable/i), null);
});
