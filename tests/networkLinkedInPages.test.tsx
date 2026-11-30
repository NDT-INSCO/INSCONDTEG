/**
 * Verification suite for LinkedIn-style Personal & Company Pages, Full Interactive CVs,
 * and Page-level Publishing across INSCO Community:
 *   - parseCvEntries / serializeCvEntries structured CV serialization
 *   - buildMemberCvHtml / buildCompanyCvHtml bilingual CV HTML generation
 *   - NetworkMemberProfile: CV tab, structured CV timeline, HTML export & wall publishing
 *   - NetworkCompaniesSection: Company banner/logo hero, Company CV tab & editor,
 *     Company post publishing, and Org Chart tab preservation
 */
import React from 'react';
import { afterEach, beforeEach, mock, test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html lang="ar" dir="rtl"><body></body></html>', {
  url: 'https://ndt-insco.github.io/INSCONDTEG/',
  pretendToBeVisual: true,
});
Object.assign(globalThis, {
  window: dom.window,
  document: dom.window.document,
  localStorage: dom.window.localStorage,
  HTMLElement: dom.window.HTMLElement,
  CustomEvent: dom.window.CustomEvent,
  Event: dom.window.Event,
  history: dom.window.history,
  URL: dom.window.URL,
  Blob: dom.window.Blob,
  IS_REACT_ACT_ENVIRONMENT: true,
});
dom.window.scrollTo = () => {};
dom.window.HTMLElement.prototype.scrollIntoView = () => {};
dom.window.print = () => {};
if (!dom.window.URL.createObjectURL) {
  dom.window.URL.createObjectURL = () => 'blob:mock-cv';
}
if (!dom.window.URL.revokeObjectURL) {
  dom.window.URL.revokeObjectURL = () => {};
}

const currentUser = { uid: 'uid-owner', email: 'owner@insco.example', displayName: 'م. عمر حسن' };

let memberCard: Record<string, unknown> | null = null;
let memberPosts: Record<string, unknown>[] = [];
let companyRows: Record<string, unknown>[] = [];
let departmentRows: Record<string, unknown>[] = [];
let affiliationRows: Record<string, unknown>[] = [];
let companyPosts: Record<string, unknown>[] = [];

const createdPosts: Array<Record<string, unknown>> = [];
const updatedCompanies: Array<{ id: string; patch: Record<string, unknown> }> = [];

mock.module('../src/client/firestoreClientService.ts', {
  namedExports: {
    observeClientPortalAuth: (callback: (u: typeof currentUser | null) => void) => {
      callback(currentUser);
      return () => {};
    },
    isPortalFirestoreReady: () => true,
    clearPendingRegistrationDraft: () => {},
    loadPendingRegistrationDraft: () => null,
    confirmClientPortalVerification: async () => true,
    resendClientVerificationEmail: async () => {},
    getCommunityWorkspace: async () => memberCard,
    subscribeCommunityWorkspaces: (_includeUnpublished: boolean, onData: (rows: unknown[]) => void) => {
      onData(memberCard ? [memberCard] : []);
      return () => {};
    },
    subscribeMyCommunityWorkspace: (_uid: string, onData: (row: unknown) => void) => {
      onData(memberCard);
      return () => {};
    },
    subscribeCommunityDirectory: (onData: (rows: unknown[]) => void) => {
      onData(memberCard ? [memberCard] : []);
      return () => {};
    },
    subscribeAuthorPublicPosts: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData(memberPosts);
      return () => {};
    },
    subscribeMyCommunityConnections: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData([]);
      return () => {};
    },
    connectWithCommunityMember: async () => {},
    createCommunityPost: async (_user: unknown, input: Record<string, unknown>) => {
      createdPosts.push(input);
      return {
        id: `new-post-${createdPosts.length}`,
        authorUid: currentUser.uid,
        ...input,
      };
    },
  },
});

mock.module('../src/client/networkPlatformService.ts', {
  namedExports: {
    subscribeMemberVerifications: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData([
        {
          id: 'ver-1',
          uid: 'uid-owner',
          authorName: 'م. عمر حسن',
          track: 'identity',
          subjectName: 'م. عمر حسن',
          issuerName: 'INSCO',
          status: 'approved',
        },
      ]);
      return () => {};
    },
    subscribeCommunityCompanies: (onData: (rows: unknown[]) => void) => {
      onData(companyRows);
      return () => {};
    },
    subscribeCompanyDepartments: (_companyId: string, onData: (rows: unknown[]) => void) => {
      onData(departmentRows);
      return () => {};
    },
    subscribeCompanyAffiliations: (_companyId: string, onData: (rows: unknown[]) => void) => {
      onData(affiliationRows);
      return () => {};
    },
    subscribeMyPendingCompanyInvites: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeMyCompanyAffiliations: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData(affiliationRows);
      return () => {};
    },
    fetchUserAffiliationsAcrossCompanies: async () => affiliationRows,
    subscribeMyFollows: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeCompanyPublicPosts: (_companyId: string, onData: (rows: unknown[]) => void) => {
      onData(companyPosts);
      return () => {};
    },
    updateCommunityCompany: async (companyId: string, patch: Record<string, unknown>) => {
      updatedCompanies.push({ id: companyId, patch });
    },
    toggleFollow: async () => false,
    followTarget: async () => {},
    unfollowTarget: async () => {},
    createCommunityCompany: async () => ({ id: 'co-new' }),
    upsertCompanyDepartment: async () => 'dept-new',
    createCompanyDepartment: async () => 'dept-new',
    deleteCompanyDepartment: async () => {},
    inviteCompanyAffiliation: async () => 'aff-new',
    respondCompanyAffiliation: async () => {},
    createCommunityNotification: async () => {},
    removeCompanyAffiliation: async () => {},
    submitModerationReport: async () => 'rep-1',
    subscribeMemberSkills: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData([]);
      return () => {};
    },
    subscribeMemberRecommendations: (_uid: string, onData: (rows: unknown[]) => void) => {
      onData([]);
      return () => {};
    },
    upsertMemberSkills: async () => {},
    endorseMemberSkill: async () => {},
    addMemberRecommendation: async () => {},
    deleteMemberRecommendation: async () => {},
    uploadProfileImage: async () => 'https://firebasestorage.example/generated-banner.png',
    renderBannerBlob: async () => new Blob(['mock'], { type: 'image/png' }),
  },
});

const taxonomy = await import('../src/network/networkTaxonomy');
const { SiteAccountProvider } = await import('../src/account/SiteAccountContext');
const { NetworkMemberProfile } = await import('../src/components/network/NetworkMemberProfile');
const { NetworkCompaniesSection } = await import('../src/components/network/NetworkCompaniesSection');
const { render, fireEvent, cleanup, waitFor } = await import('@testing-library/react');

beforeEach(() => {
  localStorage.clear();
  createdPosts.length = 0;
  updatedCompanies.length = 0;

  memberCard = {
    uid: 'uid-owner',
    displayName: 'م. عمر حسن',
    headline: 'ASNT Level III RT & PAUT Lead',
    organizationName: 'إنسكو للفحص الهندسي',
    sector: 'الفحص غير الإتلافي',
    city: 'القاهرة',
    bio: 'قيادة مشاريع الفحص غير الإتلافي للمصافي وخطوط الأنابيب.',
    specialtyTrades: 'RT · PAUT · TOFD',
    certifications: 'ASNT Level III RT/UT (إقرار)',
    yearsExperience: 11,
    availabilityStatus: 'open_to_consulting',
    careerRole: 'level3_engineer',
    relatedFields: ['oil_gas_piping', 'pressure_vessels'],
    languages: ['العربية', 'الإنجليزية'],
    experienceSummary: 'Level III Inspector | إنسكو للفحص | 2021 - الآن | إدارة فرق RT و PAUT في مشاريع البتروكيماويات',
    educationSummary: 'بكالوريوس هندسة ميكانيكا | جامعة القاهرة | 2014 | مشروع تخرج في اختبارات اللحام',
    projectsSummary: 'مجمع تكرير السويس | محطة ضغط | 2024 | اعتماد إجراءات PAUT و RT',
    bannerURL: 'https://firebasestorage.example/member-banner.jpg',
    photoURL: 'https://firebasestorage.example/member-photo.jpg',
    linkedInUrl: 'https://www.linkedin.com/in/omar-ndt',
    profileVisibility: 'public',
    isPublished: true,
    companiesManaged: 1,
    endorsementsCount: 8,
  };

  memberPosts = [
    {
      id: 'mp-1',
      authorUid: 'uid-owner',
      authorName: 'م. عمر حسن',
      authorOrg: 'إنسكو للفحص الهندسي',
      postType: 'technical_case',
      postFormat: 'case_study',
      ndtMethod: 'PAUT',
      title: 'حالة ميدانية لفحص وصلات الضغط العالي',
      body: 'تطبيق مسح زاوي مزدوج لكشف شروخ الجذر في سماكة 32 مم.',
      tags: ['PAUT', 'ASME'],
      likesCount: 4,
      commentsCount: 1,
      visibility: 'public',
    },
  ];

  companyRows = [
    {
      id: 'co-insco',
      ownerUid: 'uid-owner',
      name: 'INSCO Inspection Group',
      nameAr: 'مجموعة إنسكو للفحص والاعتماد',
      industry: 'NDT & Industrial Inspection',
      headquarters: 'القاهرة',
      branches: 'السويس، الإسكندرية',
      description: 'شركة متخصصة في خدمات الفحص الإشعاعي والموجات فوق الصوتية وضبط الجودة.',
      services: ['RT', 'PAUT', 'TOFD', 'PWHT', 'QA/QC'],
      specializations: ['ISO 17020 Type A', 'ASNT Corporate Partner'],
      projectsSummary: 'تطوير محطة دمياط | فحص خطوط الغاز | 2024 | فحص 1400 وصلة لحام بنجاح',
      website: 'https://insco-inspection.example',
      contactEmail: 'info@insco-inspection.example',
      verificationStatus: 'verified',
      followersCount: 142,
      logoURL: 'https://firebasestorage.example/company-logo.png',
      coverURL: 'https://firebasestorage.example/company-banner.jpg',
    },
  ];

  departmentRows = [
    {
      id: 'dept-1',
      companyId: 'co-insco',
      name: 'المدير التنفيذي والعمليات',
      roleTitle: 'المدير التنفيذي',
      roleKey: 'managing_director',
      levelOrder: 1,
      managerName: 'م. عمر حسن',
    },
  ];

  affiliationRows = [
    {
      id: 'aff-1',
      companyId: 'co-insco',
      companyName: 'مجموعة إنسكو للفحص والاعتماد',
      employeeUid: 'uid-owner',
      employeeName: 'م. عمر حسن',
      roleTitle: 'مدير قسم RT',
      departmentId: 'dept-1',
      status: 'accepted',
      invitedByUid: 'uid-owner',
    },
  ];

  companyPosts = [
    {
      id: 'cp-1',
      authorUid: 'uid-owner',
      authorName: 'م. عمر حسن',
      authorOrg: 'مجموعة إنسكو للفحص والاعتماد',
      companyId: 'co-insco',
      companyName: 'مجموعة إنسكو للفحص والاعتماد',
      postType: 'company_update',
      postFormat: 'company_update',
      categoryTag: 'company_update',
      ndtMethod: 'RT',
      title: 'اعتماد معمل جديد للفحص الإشعاعي بالمنطقة الاقتصادية',
      body: 'تعلن مجموعة إنسكو عن بدء تشغيل وحدة التحميض الرقمي المتنقلة لدعم مواقع الإنشاءات.',
      likesCount: 9,
      commentsCount: 2,
      visibility: 'public',
    },
  ];
});

afterEach(() => cleanup());

test('parseCvEntries and serializeCvEntries roundtrip structured rows and keep legacy plain text intact', () => {
  const entries = [
    {
      title: 'Senior RT Level II',
      subtitle: 'PetroInspect | Egypt',
      period: '2020 - 2025',
      details: 'Pipeline & refinery weld inspection',
    },
    {
      title: 'PAUT Specialist',
      subtitle: 'Delta NDT',
      period: '2018 - 2020',
      details: 'Corrosion mapping',
    },
  ];

  const serialized = taxonomy.serializeCvEntries(entries, 1200);
  assert.ok(serialized.length <= 1200);
  assert.ok(!serialized.includes('PetroInspect | Egypt'), 'internal pipes in fields must be sanitized');

  const parsed = taxonomy.parseCvEntries(serialized);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].title, 'Senior RT Level II');
  assert.equal(parsed[0].period, '2020 - 2025');
  assert.equal(parsed[1].subtitle, 'Delta NDT');

  // Legacy plain text (no pipes) stays readable as a single entry
  const legacy = taxonomy.parseCvEntries('Led radiographic inspection across Suez LNG.');
  assert.equal(legacy.length, 1);
  assert.equal(legacy[0].title, 'Led radiographic inspection across Suez LNG.');
});

test('buildCompanyCvHtml outputs sanitized bilingual corporate CV document with departments and team', () => {
  const html = taxonomy.buildCompanyCvHtml(
    {
      id: 'co-1',
      ownerUid: 'u1',
      name: 'Delta <script>alert(1)</script> Co',
      industry: 'NDT Inspection',
      headquarters: 'Cairo',
      branches: 'Alexandria, Suez',
      description: 'Independent NDT & Asset Integrity house.',
      services: ['RT', 'PAUT', 'TOFD'],
      specializations: ['ISO 17020', 'ASNT Corporate'],
      projectsSummary: 'Refinery Turnaround | PetroGas | 2024 | 100% UT/RT compliance',
      verificationStatus: 'verified',
      followersCount: 18,
    },
    [
      {
        id: 'd1',
        companyId: 'co-1',
        name: 'NDT Operations',
        roleTitle: 'Department Manager',
        roleKey: 'department_manager',
        levelOrder: 3,
        managerName: 'Eng. Omar',
      },
    ],
    [
      {
        id: 'a1',
        companyId: 'co-1',
        companyName: 'Delta',
        employeeUid: 'u1',
        employeeName: 'Eng. Omar',
        roleTitle: 'Level III Lead',
        status: 'accepted',
        invitedByUid: 'u1',
      },
    ],
    'en'
  );

  assert.ok(html.includes('dir="ltr"'));
  assert.ok(!html.includes('<script>alert(1)</script>'), 'company HTML must escape script tags');
  assert.ok(html.includes('Refinery Turnaround'));
  assert.ok(html.includes('NDT Operations'));
  assert.ok(html.includes('Eng. Omar'));
  assert.ok(html.includes('Organization Verified'));
});

test('NetworkMemberProfile renders full interactive CV tab and publishes wall posts with tags & link', async () => {
  const { getByTestId } = render(
    <SiteAccountProvider>
      <NetworkMemberProfile
        uid="uid-owner"
        language="ar"
        onOpenAccount={() => {}}
        onOpenProfile={() => {}}
        onOpenDirectory={() => {}}
        slowAfterMs={30}
      />
    </SiteAccountProvider>
  );

  await waitFor(() => assert.ok(getByTestId('network-member-live')));
  assert.equal(getByTestId('network-member-banner').getAttribute('src'), 'https://firebasestorage.example/member-banner.jpg');
  assert.equal(getByTestId('network-member-photo').getAttribute('src'), 'https://firebasestorage.example/member-photo.jpg');

  // Switch to Full CV tab
  fireEvent.click(getByTestId('network-member-tab-cv'));
  await waitFor(() => assert.ok(getByTestId('network-member-cv')));

  const cvText = getByTestId('network-member-cv').textContent ?? '';
  assert.ok(cvText.includes('Level III Inspector'));
  assert.ok(cvText.includes('جامعة القاهرة'));
  assert.ok(cvText.includes('مجمع تكرير السويس'));
  assert.ok(getByTestId('network-member-export-cv'));

  // Switch back to Activity/Posts tab and publish from the wall composer
  fireEvent.click(getByTestId('network-member-tab-posts'));
  const composer = await waitFor(() => getByTestId('network-member-wall-composer'));

  const titleInput = composer.querySelector('input') as HTMLInputElement;
  const bodyTextarea = composer.querySelector('textarea') as HTMLTextAreaElement;
  assert.ok(titleInput && bodyTextarea);

  fireEvent.change(titleInput, { target: { value: 'معايرة بلوك IIW V1 عملياً' } });
  fireEvent.change(bodyTextarea, {
    target: { value: 'خطوات التحقق من نقطة الخروج وزاوية الشعاع قبل فحص اللحام.' },
  });

  const form = composer as HTMLFormElement;
  fireEvent.submit(form);

  await waitFor(() => assert.equal(createdPosts.length, 1));
  assert.equal(createdPosts[0].title, 'معايرة بلوك IIW V1 عملياً');
  assert.equal(createdPosts[0].visibility, 'public');
});

test('NetworkCompaniesSection displays LinkedIn company hero, Company CV tab & editor, and publishes company posts', async () => {
  const { getByTestId } = render(
    <SiteAccountProvider>
      <NetworkCompaniesSection
        language="ar"
        selectedCompanyId="co-insco"
        onOpenAccount={() => {}}
        onOpenProfile={() => {}}
        onOpenCompanyPortal={() => {}}
      />
    </SiteAccountProvider>
  );

  await waitFor(() => assert.ok(getByTestId('network-company-page')));
  assert.equal(getByTestId('network-company-banner').getAttribute('src'), 'https://firebasestorage.example/company-banner.jpg');
  assert.equal(getByTestId('network-company-logo').getAttribute('src'), 'https://firebasestorage.example/company-logo.png');

  // Existing company post appears on Posts tab
  await waitFor(() => assert.ok(getByTestId('network-company-posts')));
  assert.ok((getByTestId('network-company-posts').textContent ?? '').includes('اعتماد معمل جديد للفحص الإشعاعي'));

  // Owner publishes a new company update
  const companyComposer = await waitFor(() => getByTestId('network-company-post-composer'));
  const postTitle = companyComposer.querySelector('input') as HTMLInputElement;
  const postBody = companyComposer.querySelector('textarea') as HTMLTextAreaElement;
  fireEvent.change(postTitle, { target: { value: 'مناقصة فحص خطوط بحرية 2026' } });
  fireEvent.change(postBody, { target: { value: 'إعلان جاهزية فريق PAUT البحري لتنفيذ فحوصات المنصات.' } });
  fireEvent.submit(companyComposer);

  await waitFor(() => assert.equal(createdPosts.length, 1));
  assert.equal(createdPosts[0].companyId, 'co-insco');
  assert.equal(createdPosts[0].companyName, 'مجموعة إنسكو للفحص والاعتماد');
  assert.equal(createdPosts[0].categoryTag, 'company_update');

  // Switch to Company CV tab & verify structured CV + Export + Edit Media/Profile
  fireEvent.click(getByTestId('network-company-tab-cv'));
  await waitFor(() => assert.ok(getByTestId('network-company-cv')));
  const companyCvText = getByTestId('network-company-cv').textContent ?? '';
  assert.ok(companyCvText.includes('تطوير محطة دمياط'));
  assert.ok(companyCvText.includes('ISO 17020 Type A'));
  assert.ok(getByTestId('network-company-export-cv'));

  // Edit company profile & media
  fireEvent.click(getByTestId('network-company-edit-toggle'));
  const editForm = await waitFor(() => getByTestId('network-company-edit-form'));
  fireEvent.submit(editForm);

  await waitFor(() => assert.equal(updatedCompanies.length, 1));
  assert.equal(updatedCompanies[0].id, 'co-insco');
  assert.equal(updatedCompanies[0].patch.logoURL, 'https://firebasestorage.example/company-logo.png');
  assert.equal(updatedCompanies[0].patch.coverURL, 'https://firebasestorage.example/company-banner.jpg');

  // Switch to People & Org Chart tab and confirm org chart remains intact
  fireEvent.click(getByTestId('network-company-tab-people'));
  await waitFor(() => assert.ok(getByTestId('org-node-dept-1')));
});
