import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  Building2,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Pencil,
  Plus,
  Printer,
  Send,
  Share2,
  Sparkles,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import type { Language } from '../../types';
import type {
  CommunityCompany,
  CommunityCompanyAffiliation,
  CommunityCompanyDepartment,
  CommunityFollow,
  CommunityNdtMethod,
  CommunityPost,
  CommunityPostType,
  CommunityWorkspaceProfile,
  OrgHierarchyRoleKey,
} from '../../client/types';
import { useOptionalSiteAccount } from '../../account/SiteAccountContext';
import { useTheme } from '../../utils/themeStore';
import { networkSurface } from './networkTheme';
import { AiGeneratedBadge } from './NetworkBadges';
import { MarkdownCanvasRenderer } from '../ai/MarkdownCanvasRenderer';
import { RichMediaEmbed } from '../content/RichMediaEmbed';
import { runCommunityAssist } from '../../ai/agentsClient';
import { formatClientProfileError } from '../../client/errorFormatting';
import { MediaUploadError } from '../../client/mediaUploadError';
import { normalizeHttpsUrl } from '../../network/networkFeedForm';
import {
  ORG_HIERARCHY_LEVELS,
  buildCompanyCvHtml,
  buildOrgTree,
  parseCvEntries,
  roleLabelForKey,
  type OrgDepartmentNode,
} from '../../network/networkTaxonomy';
import {
  NETWORK_MEDIA_LIMITS,
  bannerPaletteFor,
  bannerSpecFor,
  initialsOf,
  isSafeImageUrl,
} from '../../network/networkIdentity';

interface NetworkCompaniesSectionProps {
  language: Language;
  selectedCompanyId?: string;
  onOpenAccount: (panel: 'signin' | 'account') => void;
  onOpenProfile: () => void;
  onOpenCompanyPortal: () => void;
  onSelectCompany?: (companyId: string | undefined) => void;
  onOpenMember?: (uid: string) => void;
}

type CompanyTab = 'posts' | 'cv' | 'people';

const COMPANY_POST_METHODS: CommunityNdtMethod[] = [
  'GENERAL',
  'RT',
  'UT',
  'PAUT',
  'TOFD',
  'MT',
  'PT',
  'VT',
  'ET',
  'PWHT',
  'AR',
];

const COMPANY_POST_TYPES: { id: CommunityPostType; ar: string; en: string }[] = [
  { id: 'discussion', ar: 'تحديث مؤسسي / خبر شركة', en: 'Company news & milestone' },
  { id: 'technical_case', ar: 'دراسة حالة ومشروع منفّذ', en: 'Project showcase / Case study' },
  { id: 'equipment_review', ar: 'اعتماد تقنية / معدة جديدة', en: 'New equipment / capability' },
  { id: 'job_tender', ar: 'إعلان توظيف أو مناقصة', en: 'Hiring / Tender notice' },
];

export const NetworkCompaniesSection: React.FC<NetworkCompaniesSectionProps> = ({
  language,
  selectedCompanyId,
  onOpenAccount,
  onOpenProfile,
  onOpenCompanyPortal,
  onSelectCompany,
  onOpenMember,
}) => {
  const isAr = language === 'ar';
  const { isLight } = useTheme();
  const s = networkSurface(isLight);
  const account = useOptionalSiteAccount();

  const serviceReady = account?.available ?? false;
  const uid = account?.user?.uid ?? null;
  const verified = account?.verified ?? false;

  const [companies, setCompanies] = useState<CommunityCompany[]>([]);
  const [card, setCard] = useState<CommunityWorkspaceProfile | null>(null);
  const [directory, setDirectory] = useState<CommunityWorkspaceProfile[]>([]);
  const [follows, setFollows] = useState<CommunityFollow[]>([]);
  const [myAffiliations, setMyAffiliations] = useState<CommunityCompanyAffiliation[]>([]);
  const [activeCompanyId, setActiveCompanyId] = useState<string | null>(selectedCompanyId ?? null);
  const [companyTab, setCompanyTab] = useState<CompanyTab>('posts');
  const [departments, setDepartments] = useState<CommunityCompanyDepartment[]>([]);
  const [affiliations, setAffiliations] = useState<CommunityCompanyAffiliation[]>([]);
  const [companyPosts, setCompanyPosts] = useState<CommunityPost[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [selectedDeptId, setSelectedDeptId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [createCompanyOpen, setCreateCompanyOpen] = useState(false);
  const [copiedCompanyLink, setCopiedCompanyLink] = useState(false);

  // Create company form
  const [compName, setCompName] = useState('');
  const [compNameAr, setCompNameAr] = useState('');
  const [compIndustry, setCompIndustry] = useState('NDT & Engineering Inspection');
  const [compHq, setCompHq] = useState('');
  const [compBranches, setCompBranches] = useState('');
  const [compWebsite, setCompWebsite] = useState('');
  const [compEmail, setCompEmail] = useState('');
  const [compServices, setCompServices] = useState('RT, UT, PAUT, MT, PT, PWHT');
  const [compSpecs, setCompSpecs] = useState('');
  const [compProjects, setCompProjects] = useState('');
  const [compLogoUrl, setCompLogoUrl] = useState('');
  const [compCoverUrl, setCompCoverUrl] = useState('');
  const [compDesc, setCompDesc] = useState('');
  const [savingComp, setSavingComp] = useState(false);

  // Edit active company profile & media
  const [editCompanyOpen, setEditCompanyOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editNameAr, setEditNameAr] = useState('');
  const [editIndustry, setEditIndustry] = useState('');
  const [editHq, setEditHq] = useState('');
  const [editBranches, setEditBranches] = useState('');
  const [editWebsite, setEditWebsite] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editServices, setEditServices] = useState('');
  const [editSpecs, setEditSpecs] = useState('');
  const [editProjects, setEditProjects] = useState('');
  const [editLogoUrl, setEditLogoUrl] = useState('');
  const [editCoverUrl, setEditCoverUrl] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [savingEditComp, setSavingEditComp] = useState(false);
  const [bannerStatus, setBannerStatus] = useState<string | null>(null);

  // Company post publisher
  const [postType, setPostType] = useState<CommunityPostType>('discussion');
  const [postMethod, setPostMethod] = useState<CommunityNdtMethod>('GENERAL');
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [postTags, setPostTags] = useState('');
  const [postMediaUrl, setPostMediaUrl] = useState('');
  const [postLinkUrl, setPostLinkUrl] = useState('');
  const [postAiBusy, setPostAiBusy] = useState(false);
  const [postAiUsed, setPostAiUsed] = useState(false);
  const [publishingPost, setPublishingPost] = useState(false);
  const [postNotice, setPostNotice] = useState<string | null>(null);

  // Department builder form
  const [deptFormOpen, setDeptFormOpen] = useState(false);
  const [deptName, setDeptName] = useState('');
  const [deptRoleKey, setDeptRoleKey] = useState<OrgHierarchyRoleKey>('department_manager');
  const [deptCustomRole, setDeptCustomRole] = useState('');
  const [deptParentId, setDeptParentId] = useState('');
  const [deptManagerName, setDeptManagerName] = useState('');
  const [deptSpecialties, setDeptSpecialties] = useState('');
  const [deptServices, setDeptServices] = useState('');
  const [deptProjects, setDeptProjects] = useState('');
  const [deptOverview, setDeptOverview] = useState('');
  const [savingDept, setSavingDept] = useState(false);

  // Affiliation invite form
  const [inviteUid, setInviteUid] = useState('');
  const [inviteRoleTitle, setInviteRoleTitle] = useState('NDT Level II Inspector');
  const [inviteDeptId, setInviteDeptId] = useState('');
  const [inviting, setInviting] = useState(false);

  useEffect(() => {
    if (selectedCompanyId) setActiveCompanyId(selectedCompanyId);
  }, [selectedCompanyId]);

  useEffect(() => {
    if (!serviceReady) {
      setLoading(false);
      return;
    }
    let active = true;
    const unsubs: Array<() => void> = [];

    void import('../../client/networkPlatformService').then(api => {
      if (!active) return;
      unsubs.push(
        api.subscribeCommunityCompanies(
          list => {
            if (!active) return;
            setCompanies(list);
            setLoading(false);
            if (!activeCompanyId && list.length > 0) {
              setActiveCompanyId(list[0].id);
            }
          },
          err => {
            if (active) {
              setError(err.message);
              setLoading(false);
            }
          }
        )
      );
      if (uid) {
        unsubs.push(
          api.subscribeMyFollows(
            uid,
            list => {
              if (active) setFollows(list);
            },
            () => {}
          )
        );
      }
    });

    void import('../../client/firestoreClientService').then(api => {
      if (!active) return;
      unsubs.push(
        api.subscribeCommunityWorkspaces(
          false,
          list => {
            if (active) setDirectory(list);
          },
          () => {}
        )
      );
      if (uid) {
        unsubs.push(
          api.subscribeMyCommunityWorkspace(
            uid,
            next => {
              if (active) setCard(next);
            },
            () => {}
          )
        );
      }
    });

    return () => {
      active = false;
      unsubs.forEach(u => u());
    };
  }, [serviceReady, uid]);

  // Fetch my pending affiliation invites across known companies
  useEffect(() => {
    if (!serviceReady || !uid || companies.length === 0) return;
    let active = true;
    void import('../../client/networkPlatformService').then(async api => {
      const rows = await api.fetchUserAffiliationsAcrossCompanies(
        uid,
        companies.map(c => c.id)
      );
      if (active) setMyAffiliations(rows);
    });
    return () => {
      active = false;
    };
  }, [companies, serviceReady, uid]);

  // Subscribe active company departments, affiliations, and public company posts
  useEffect(() => {
    if (!serviceReady || !activeCompanyId) {
      setDepartments([]);
      setAffiliations([]);
      setCompanyPosts([]);
      setPostsLoading(false);
      return;
    }
    let active = true;
    const unsubs: Array<() => void> = [];
    setPostsLoading(true);
    void import('../../client/networkPlatformService').then(api => {
      if (!active) return;
      unsubs.push(
        api.subscribeCompanyDepartments(
          activeCompanyId,
          list => {
            if (active) {
              setDepartments(list);
              if (list.length > 0 && !selectedDeptId) setSelectedDeptId(list[0].id);
            }
          },
          () => {}
        )
      );
      unsubs.push(
        api.subscribeCompanyAffiliations(
          activeCompanyId,
          list => {
            if (active) setAffiliations(list);
          },
          () => {}
        )
      );
      if (typeof api.subscribeCompanyPublicPosts === 'function') {
        unsubs.push(
          api.subscribeCompanyPublicPosts(
            activeCompanyId,
            list => {
              if (active) {
                setCompanyPosts(list);
                setPostsLoading(false);
              }
            },
            () => {
              if (active) setPostsLoading(false);
            }
          )
        );
      } else {
        setPostsLoading(false);
      }
    });
    return () => {
      active = false;
      unsubs.forEach(u => u());
    };
  }, [activeCompanyId, serviceReady]);

  const activeCompany = useMemo(
    () => companies.find(c => c.id === activeCompanyId) ?? null,
    [activeCompanyId, companies]
  );

  // Sync edit form defaults when toggling edit panel or switching company
  useEffect(() => {
    if (!activeCompany) return;
    setEditName(activeCompany.name);
    setEditNameAr(activeCompany.nameAr ?? '');
    setEditIndustry(activeCompany.industry);
    setEditHq(activeCompany.headquarters ?? '');
    setEditBranches(activeCompany.branches ?? '');
    setEditWebsite(activeCompany.website ?? '');
    setEditEmail(activeCompany.contactEmail ?? '');
    setEditServices(activeCompany.services.join(', '));
    setEditSpecs((activeCompany.specializations ?? []).join(', '));
    setEditProjects(activeCompany.projectsSummary ?? '');
    setEditLogoUrl(activeCompany.logoURL ?? '');
    setEditCoverUrl(activeCompany.coverURL ?? '');
    setEditDesc(activeCompany.description);
    setBannerStatus(null);
  }, [activeCompany]);

  const isCompanyOwner = Boolean(uid && activeCompany && activeCompany.ownerUid === uid);
  const isAcceptedTeamMember = Boolean(
    uid && activeCompany && affiliations.some(a => a.employeeUid === uid && a.status === 'accepted')
  );
  const canWrite = Boolean(uid && verified && card);
  const canPublishForCompany = Boolean(canWrite && (isCompanyOwner || isAcceptedTeamMember));

  const orgTree = useMemo(() => buildOrgTree(departments), [departments]);
  const selectedDept = useMemo(
    () => departments.find(d => d.id === selectedDeptId) ?? null,
    [departments, selectedDeptId]
  );
  const confirmedRoster = useMemo(
    () => affiliations.filter(a => a.status === 'accepted'),
    [affiliations]
  );
  const companyProjectEntries = useMemo(
    () => parseCvEntries(activeCompany?.projectsSummary),
    [activeCompany?.projectsSummary]
  );

  const isFollowingCompany = useCallback(
    (companyId: string) =>
      follows.some(f => f.targetType === 'company' && f.targetId === companyId),
    [follows]
  );

  const createCompany = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const user = account?.user;
      if (!user || compName.trim().length < 2 || compDesc.trim().length < 5) return;
      if (compLogoUrl.trim() && !isSafeImageUrl(compLogoUrl)) {
        setError(isAr ? 'رابط الشعار يجب أن يبدأ بـ https://' : 'Logo URL must start with https://');
        return;
      }
      if (compCoverUrl.trim() && !isSafeImageUrl(compCoverUrl)) {
        setError(isAr ? 'رابط البانر يجب أن يبدأ بـ https://' : 'Cover banner URL must start with https://');
        return;
      }
      setSavingComp(true);
      setError(null);
      try {
        const api = await import('../../client/networkPlatformService');
        const created = await api.createCommunityCompany(user, {
          name: compName.trim(),
          nameAr: compNameAr.trim() || undefined,
          industry: compIndustry.trim() || 'NDT & Quality Engineering',
          headquarters: compHq.trim() || undefined,
          branches: compBranches.trim() || undefined,
          website: compWebsite.trim() || undefined,
          contactEmail: compEmail.trim() || undefined,
          services: compServices.split(/[,،]+/).map(x => x.trim()).filter(Boolean),
          specializations: compSpecs.split(/[,،]+/).map(x => x.trim()).filter(Boolean),
          projectsSummary: compProjects.trim() || undefined,
          logoURL: compLogoUrl.trim() || undefined,
          coverURL: compCoverUrl.trim() || undefined,
          description: compDesc.trim(),
        });
        await api.upsertCompanyDepartment(created.id, null, {
          name: isAr ? 'الإدارة التنفيذية' : 'Executive Leadership',
          levelOrder: 1,
          roleTitle: 'Managing Director',
          managerName: card?.displayName,
          managerUid: user.uid,
          overview: compDesc.trim().slice(0, 300),
          services: compServices.split(/[,،]+/).map(x => x.trim()).filter(Boolean),
        });
        setCompName('');
        setCompNameAr('');
        setCompHq('');
        setCompBranches('');
        setCompWebsite('');
        setCompEmail('');
        setCompSpecs('');
        setCompProjects('');
        setCompLogoUrl('');
        setCompCoverUrl('');
        setCompDesc('');
        setCreateCompanyOpen(false);
        setActiveCompanyId(created.id);
        setCompanyTab('posts');
        onSelectCompany?.(created.id);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setSavingComp(false);
      }
    },
    [
      account?.user,
      card?.displayName,
      compBranches,
      compCoverUrl,
      compDesc,
      compEmail,
      compHq,
      compIndustry,
      compLogoUrl,
      compName,
      compNameAr,
      compProjects,
      compServices,
      compSpecs,
      compWebsite,
      isAr,
      onSelectCompany,
    ]
  );

  const saveCompanyEdits = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!activeCompany || !isCompanyOwner) return;
      if (editLogoUrl.trim() && !isSafeImageUrl(editLogoUrl)) {
        setError(isAr ? 'رابط الشعار يجب أن يبدأ بـ https://' : 'Logo URL must start with https://');
        return;
      }
      if (editCoverUrl.trim() && !isSafeImageUrl(editCoverUrl)) {
        setError(isAr ? 'رابط البانر يجب أن يبدأ بـ https://' : 'Cover banner URL must start with https://');
        return;
      }
      setSavingEditComp(true);
      setError(null);
      try {
        const api = await import('../../client/networkPlatformService');
        const nextServices = editServices.split(/[,،]+/).map(x => x.trim()).filter(Boolean);
        const nextSpecs = editSpecs.split(/[,،]+/).map(x => x.trim()).filter(Boolean);
        await api.updateCommunityCompany(activeCompany.id, {
          name: editName.trim() || activeCompany.name,
          nameAr: editNameAr.trim(),
          industry: editIndustry.trim() || activeCompany.industry,
          headquarters: editHq.trim(),
          branches: editBranches.trim(),
          website: editWebsite.trim(),
          contactEmail: editEmail.trim(),
          services: nextServices,
          specializations: nextSpecs,
          projectsSummary: editProjects.trim(),
          logoURL: editLogoUrl.trim(),
          coverURL: editCoverUrl.trim(),
          description: editDesc.trim() || activeCompany.description,
        });
        setCompanies(prev =>
          prev.map(c =>
            c.id === activeCompany.id
              ? {
                  ...c,
                  name: editName.trim() || c.name,
                  nameAr: editNameAr.trim() || undefined,
                  industry: editIndustry.trim() || c.industry,
                  headquarters: editHq.trim() || undefined,
                  branches: editBranches.trim() || undefined,
                  website: editWebsite.trim() || undefined,
                  contactEmail: editEmail.trim() || undefined,
                  services: nextServices,
                  specializations: nextSpecs,
                  projectsSummary: editProjects.trim() || undefined,
                  logoURL: editLogoUrl.trim() || undefined,
                  coverURL: editCoverUrl.trim() || undefined,
                  description: editDesc.trim() || c.description,
                }
              : c
          )
        );
        setEditCompanyOpen(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setSavingEditComp(false);
      }
    },
    [
      activeCompany,
      editBranches,
      editCoverUrl,
      editDesc,
      editEmail,
      editHq,
      editIndustry,
      editLogoUrl,
      editName,
      editNameAr,
      editProjects,
      editServices,
      editSpecs,
      editWebsite,
      isAr,
      isCompanyOwner,
    ]
  );

  const handleGenerateCompanyBanner = useCallback(async () => {
    if (!activeCompany || !account?.user) return;
    setBannerStatus(null);
    const spec = bannerSpecFor(
      {
        displayName: isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name,
        headline: activeCompany.industry,
        organizationName: activeCompany.headquarters || 'INSCO Verified Network',
        sector: activeCompany.industry,
      },
      language
    );
    const { renderBannerBlob } = await import('../../network/bannerCanvas');
    const blob = await renderBannerBlob(spec);
    if (!blob) {
      setBannerStatus(
        isAr
          ? 'هذا المتصفح لا يدعم رسم البانر — يمكنك لصق رابط بانر https:// مباشرة.'
          : 'This environment cannot render a canvas image — paste an https:// banner URL instead.'
      );
      return;
    }
    const mediaApi = await import('../../client/profileMediaService');
    if (mediaApi.isMediaUploadAvailable()) {
      try {
        const file = new File([blob], `company-${activeCompany.id}-banner.jpg`, { type: 'image/jpeg' });
        const url = await mediaApi.uploadProfileImage(account.user, 'banner', file);
        setEditCoverUrl(url);
        setBannerStatus(
          isAr ? 'تم رفع بانر الشركة — اضغط «حفظ تعديلات الشركة» لتثبيته.' : 'Company banner uploaded — click Save to apply.'
        );
        return;
      } catch (err) {
        const msg =
          err instanceof MediaUploadError
            ? isAr ? err.ar : err.en
            : formatClientProfileError(err, language);
        setBannerStatus(msg);
        return;
      }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeCompany.name.replace(/[^\w-]+/g, '_')}_banner.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setBannerStatus(
      isAr
        ? 'تم تنزيل البانر المصمّم — ارفعه أو الصق رابط https:// في حقل الغلاف.'
        : 'Banner downloaded — host it and paste the https:// link in Cover Banner URL.'
    );
  }, [account?.user, activeCompany, isAr, language]);

  const handleExportCompanyCv = useCallback(() => {
    if (!activeCompany) return;
    const html = buildCompanyCvHtml(activeCompany, departments, affiliations, language);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(activeCompany.name || 'company').replace(/[^\w\u0600-\u06FF-]+/g, '_')}_corporate_cv.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [activeCompany, affiliations, departments, language]);

  const handlePrintCompanyCv = useCallback(() => {
    setCompanyTab('cv');
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      setTimeout(() => window.print(), 120);
    }
  }, []);

  const handleCopyCompanyLink = useCallback(async () => {
    if (!activeCompany) return;
    const url = `${window.location.origin}${window.location.pathname}#network/companies/${activeCompany.id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedCompanyLink(true);
      setTimeout(() => setCopiedCompanyLink(false), 2000);
    } catch {
      /* ignore */
    }
  }, [activeCompany]);

  const handleCompanyAiAssist = useCallback(async () => {
    if (postAiBusy || !activeCompany) return;
    const seed =
      postBody.trim() ||
      postTitle.trim() ||
      (isAr
        ? `تحديث مهني ومشاريع ${activeCompany.nameAr || activeCompany.name} في ${activeCompany.industry}`
        : `Engineering update from ${activeCompany.name} in ${activeCompany.industry}`);
    setPostAiBusy(true);
    setPostNotice(null);
    try {
      const res = await runCommunityAssist({
        action: 'draft_from_topic',
        language,
        ndtMethod: postMethod,
        title: postTitle.trim() || undefined,
        body: seed,
      });
      if (res.title) setPostTitle(res.title);
      if (res.body) setPostBody(res.body);
      if (res.tags?.length) setPostTags(res.tags.join(', '));
      setPostAiUsed(true);
    } catch (err) {
      setPostNotice(err instanceof Error ? err.message : String(err));
    } finally {
      setPostAiBusy(false);
    }
  }, [activeCompany, isAr, language, postAiBusy, postBody, postMethod, postTitle, postType]);

  const publishCompanyPost = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const user = account?.user;
      if (!user || !card || !activeCompany || !canPublishForCompany) return;
      if (postTitle.trim().length < 3 || postBody.trim().length < 5) return;
      const rawMediaUrl = postMediaUrl.trim();
      const safeMediaUrl = rawMediaUrl ? normalizeHttpsUrl(rawMediaUrl) : null;
      if (rawMediaUrl && !safeMediaUrl) {
        setPostNotice(
          isAr
            ? 'رابط الصورة أو الفيديو يجب أن يبدأ بـ https:// وألا يتجاوز 500 حرف.'
            : 'Media link must start with https:// and be at most 500 characters.'
        );
        return;
      }
      const rawLinkUrl = postLinkUrl.trim();
      const safeLinkUrl = rawLinkUrl ? normalizeHttpsUrl(rawLinkUrl) : null;
      if (rawLinkUrl && !safeLinkUrl) {
        setPostNotice(
          isAr
            ? 'الرابط المرفق يجب أن يبدأ بـ https:// وألا يتجاوز 500 حرف.'
            : 'Reference link must start with https:// and be at most 500 characters.'
        );
        return;
      }
      setPublishingPost(true);
      setPostNotice(null);
      const cleanTags = postTags
        .split(/[,،]+/)
        .map(t => t.replace(/^#/, '').trim())
        .filter(Boolean)
        .slice(0, 6);
      const displayOrg = isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name;
      try {
        const api = await import('../../client/firestoreClientService');
        const created = await api.createCommunityPost(user, {
          authorName: card.displayName,
          authorHeadline: card.headline,
          authorOrg: displayOrg,
          authorCompanyCode: card.companyCode,
          postType,
          postFormat: 'company_update',
          categoryTag: 'company_update',
          companyId: activeCompany.id,
          companyName: displayOrg,
          ndtMethod: postMethod,
          title: postTitle.trim(),
          body: postBody.trim(),
          ...(cleanTags.length > 0 ? { tags: cleanTags } : {}),
          ...(safeMediaUrl ? { mediaUrl: safeMediaUrl } : {}),
          ...(safeLinkUrl ? { linkUrl: safeLinkUrl } : {}),
          ...(postAiUsed ? { isAiAssisted: true } : {}),
          visibility: 'public',
        });
        setCompanyPosts(prev => (prev.some(p => p.id === created.id) ? prev : [created, ...prev]));
        setPostTitle('');
        setPostBody('');
        setPostTags('');
        setPostMediaUrl('');
        setPostLinkUrl('');
        setPostAiUsed(false);
        setPostNotice(isAr ? 'تم نشر تحديث الشركة بنجاح.' : 'Company update published.');
      } catch (err) {
        setPostNotice(formatClientProfileError(err, language));
      } finally {
        setPublishingPost(false);
      }
    },
    [
      account?.user,
      activeCompany,
      canPublishForCompany,
      card,
      isAr,
      language,
      postAiUsed,
      postBody,
      postLinkUrl,
      postMediaUrl,
      postMethod,
      postTags,
      postTitle,
      postType,
    ]
  );

  const addDepartment = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!activeCompany || deptName.trim().length < 2) return;
      setSavingDept(true);
      setError(null);
      try {
        const api = await import('../../client/networkPlatformService');
        const levelPreset = ORG_HIERARCHY_LEVELS.find(l => l.key === deptRoleKey);
        const roleTitle =
          deptRoleKey === 'custom' && deptCustomRole.trim()
            ? deptCustomRole.trim()
            : levelPreset?.en ?? 'Department Manager';
        const levelOrder = levelPreset?.levelOrder ?? 3;
        const createdId = await api.upsertCompanyDepartment(activeCompany.id, null, {
          name: deptName.trim(),
          parentDepartmentId: deptParentId || undefined,
          levelOrder,
          roleTitle,
          managerName: deptManagerName.trim() || undefined,
          specialties: deptSpecialties.split(/[,،]+/).map(x => x.trim()).filter(Boolean),
          services: deptServices.split(/[,،]+/).map(x => x.trim()).filter(Boolean),
          activeProjects: deptProjects.split(/[,،]+/).map(x => x.trim()).filter(Boolean),
          overview: deptOverview.trim() || undefined,
        });
        setSelectedDeptId(createdId);
        setDeptName('');
        setDeptManagerName('');
        setDeptSpecialties('');
        setDeptServices('');
        setDeptProjects('');
        setDeptOverview('');
        setDeptFormOpen(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setSavingDept(false);
      }
    },
    [activeCompany, deptCustomRole, deptManagerName, deptName, deptOverview, deptParentId, deptProjects, deptRoleKey, deptServices, deptSpecialties]
  );

  const sendAffiliationInvite = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      const user = account?.user;
      if (!user || !activeCompany || !inviteUid) return;
      const member = directory.find(m => m.uid === inviteUid);
      if (!member) return;
      const dept = departments.find(d => d.id === inviteDeptId);
      setInviting(true);
      setError(null);
      try {
        const api = await import('../../client/networkPlatformService');
        await api.inviteCompanyAffiliation(user, {
          companyId: activeCompany.id,
          companyName: activeCompany.name,
          employeeUid: member.uid,
          employeeName: member.displayName,
          roleTitle: inviteRoleTitle.trim() || 'Inspector',
          departmentId: dept?.id,
          departmentName: dept?.name,
        });
        await api.createCommunityNotification(user, {
          recipientUid: member.uid,
          actorName: card?.displayName ?? activeCompany.name,
          category: 'verification',
          title: isAr ? `دعوة انتماء مؤسسي من ${activeCompany.name}` : `Company affiliation invite from ${activeCompany.name}`,
          body: inviteRoleTitle.trim(),
          linkSection: 'companies',
          linkEntryId: activeCompany.id,
        });
        setInviteUid('');
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setInviting(false);
      }
    },
    [account?.user, activeCompany, card?.displayName, departments, directory, inviteDeptId, inviteRoleTitle, inviteUid, isAr]
  );

  const answerInvite = useCallback(
    async (aff: CommunityCompanyAffiliation, decision: 'accepted' | 'declined') => {
      if (!uid) return;
      setError(null);
      try {
        const api = await import('../../client/networkPlatformService');
        await api.respondCompanyAffiliation(aff.companyId, uid, decision);
        setMyAffiliations(prev =>
          prev.map(row => (row.id === aff.id ? { ...row, status: decision } : row))
        );
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      }
    },
    [uid]
  );

  const renderTreeNodes = (nodes: OrgDepartmentNode[], depth = 0): React.ReactNode =>
    nodes.map(node => {
      const active = node.department.id === selectedDeptId;
      return (
        <div key={node.department.id} className={depth > 0 ? 'ms-4 mt-1.5 border-s border-violet-500/30 ps-3' : 'mt-1.5'}>
          <button
            type="button"
            onClick={() => setSelectedDeptId(node.department.id)}
            data-testid={`org-node-${node.department.id}`}
            className={`flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-start transition cursor-pointer ${
              active
                ? 'border-violet-500 bg-violet-500/15'
                : isLight
                  ? 'border-slate-200 bg-slate-50 hover:border-violet-400'
                  : 'border-[#232345] bg-[#0b0b18] hover:border-violet-400/50'
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[9px] font-bold text-violet-400">
                  L{node.department.levelOrder} · {roleLabelForKey(node.department.roleKey, isAr)}
                </span>
                <span className={`truncate text-xs font-bold ${s.heading}`}>{node.department.name}</span>
              </div>
              {node.department.managerName ? (
                <p className={`mt-0.5 text-[10px] ${s.subtext}`}>
                  {isAr ? 'المسؤول: ' : 'Lead: '}
                  {node.department.managerName}
                </p>
              ) : null}
            </div>
            {node.children.length > 0 ? (
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-500" aria-hidden="true" />
            )}
          </button>
          {node.children.length > 0 ? renderTreeNodes(node.children, depth + 1) : null}
        </div>
      );
    });

  const pendingMyInvites = myAffiliations.filter(a => a.status === 'invited');
  const activePalette = activeCompany ? bannerPaletteFor(activeCompany.industry) : bannerPaletteFor('');

  return (
    <div data-testid="network-section-companies" className="min-w-0 space-y-3">
      <div className={`${s.card} p-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className={`flex items-center gap-2 text-base font-bold ${s.heading}`}>
              <Building2 className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
              {isAr ? 'صفحات الشركات، السير المؤسسية، والهياكل التنظيمية' : 'Company Pages, Corporate CVs & Org Charts'}
            </h2>
            <p className={`mt-0.5 text-[11px] ${s.subtext}`}>
              {isAr
                ? 'صفحات احترافية للشركات ببانر وشعار، سيرة مؤسسية كاملة (CV)، إمكانية النشر، وهيكل تنظيمي تفاعلي.'
                : 'LinkedIn-style company pages with cover banners, logos, full corporate CVs, company publishing, and interactive org charts.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={onOpenCompanyPortal} className={s.buttonSecondary}>
              <Building2 className="h-3.5 w-3.5 shrink-0 text-cyan-400" aria-hidden="true" />
              {isAr ? 'بوابة الشركة الرسمية' : 'Official INSCO Portal'}
            </button>
            {canWrite ? (
              <button
                type="button"
                onClick={() => setCreateCompanyOpen(v => !v)}
                data-testid="network-company-create-toggle"
                className={s.buttonPrimary}
              >
                <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {createCompanyOpen
                  ? isAr ? 'إلغاء' : 'Cancel'
                  : isAr ? 'تسجيل صفحة شركة' : 'Create company page'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => (uid ? onOpenProfile() : onOpenAccount('signin'))}
                className={s.buttonSecondary}
              >
                {uid
                  ? isAr ? 'أكمل بطاقتك لإنشاء شركة' : 'Complete profile to add org'
                  : isAr ? 'سجّل الدخول لإنشاء شركة' : 'Sign in to add company'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Explicit Employee Affiliation Consent Inbox */}
      {pendingMyInvites.length > 0 ? (
        <div data-testid="network-affiliation-invites" className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3">
          <h3 className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            {isAr
              ? `دعوات انتماء وظيفي بانتظار موافقتك (${pendingMyInvites.length})`
              : `Pending company affiliation invites requiring your explicit consent (${pendingMyInvites.length})`}
          </h3>
          <div className="mt-2 space-y-1.5">
            {pendingMyInvites.map(inv => (
              <div key={inv.id} className={`${s.subCard} flex flex-wrap items-center justify-between gap-2 p-2`}>
                <div className="min-w-0">
                  <p className={`text-xs font-bold ${s.heading}`}>{inv.companyName}</p>
                  <p className={`text-[10px] ${s.subtext}`}>
                    {inv.roleTitle}
                    {inv.departmentName ? ` · ${inv.departmentName}` : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    data-testid={`affiliation-accept-${inv.companyId}`}
                    onClick={() => void answerInvite(inv, 'accepted')}
                    className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer hover:bg-emerald-500"
                  >
                    <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {isAr ? 'موافقة وانضمام' : 'Accept & join'}
                  </button>
                  <button
                    type="button"
                    data-testid={`affiliation-decline-${inv.companyId}`}
                    onClick={() => void answerInvite(inv, 'declined')}
                    className={s.buttonSecondary}
                  >
                    <X className="h-3 w-3 shrink-0" aria-hidden="true" />
                    {isAr ? 'رفض' : 'Decline'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {createCompanyOpen && canWrite ? (
        <form onSubmit={createCompany} className={`${s.card} space-y-2.5 p-3`}>
          <h3 className={`text-xs font-bold ${s.heading}`}>
            {isAr ? 'إنشاء صفحة شركة / مؤسسة هندسية' : 'Create Company / Organization Page'}
          </h3>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              value={compName}
              onChange={e => setCompName(e.target.value)}
              required
              placeholder={isAr ? 'اسم الشركة (بالإنجليزية) *' : 'Company name (EN) *'}
              className={s.input}
            />
            <input
              value={compNameAr}
              onChange={e => setCompNameAr(e.target.value)}
              placeholder={isAr ? 'اسم الشركة (بالعربية)…' : 'Company name (AR)…'}
              className={s.input}
            />
            <input
              value={compIndustry}
              onChange={e => setCompIndustry(e.target.value)}
              required
              placeholder={isAr ? 'النشاط الهندسي *' : 'Industry / Sector *'}
              className={s.input}
            />
            <input
              value={compHq}
              onChange={e => setCompHq(e.target.value)}
              placeholder={isAr ? 'المقر الرئيسي (مثال: القاهرة / الجبيل)' : 'Headquarters'}
              className={s.input}
            />
            <input
              value={compWebsite}
              onChange={e => setCompWebsite(e.target.value)}
              dir="ltr"
              placeholder={isAr ? 'الموقع الإلكتروني (https://…)' : 'Website (https://…)'}
              className={s.input}
            />
            <input
              value={compEmail}
              onChange={e => setCompEmail(e.target.value)}
              dir="ltr"
              placeholder={isAr ? 'بريد التواصل المؤسسي' : 'Contact email'}
              className={s.input}
            />
            <input
              value={compLogoUrl}
              onChange={e => setCompLogoUrl(e.target.value)}
              dir="ltr"
              placeholder={isAr ? 'رابط شعار الشركة (https://…)' : 'Company logo URL (https://…)'}
              className={s.input}
            />
            <input
              value={compCoverUrl}
              onChange={e => setCompCoverUrl(e.target.value)}
              dir="ltr"
              placeholder={isAr ? 'رابط بانر الغلاف (https://…)' : 'Cover banner URL (https://…)'}
              className={s.input}
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              value={compServices}
              onChange={e => setCompServices(e.target.value)}
              placeholder={isAr ? 'الخدمات (RT, UT, PAUT, PWHT…)': 'Services (RT, UT, PAUT, PWHT…)'}
              className={s.input}
            />
            <input
              value={compSpecs}
              onChange={e => setCompSpecs(e.target.value)}
              placeholder={isAr ? 'الاعتمادات والتخصصات (ISO 17025, ISO 9001…)' : 'Accreditations & specializations…'}
              className={s.input}
            />
          </div>
          <input
            value={compBranches}
            onChange={e => setCompBranches(e.target.value)}
            placeholder={isAr ? 'الفروع ونطاق التغطية الجغرافي…' : 'Branches & regional coverage…'}
            className={s.input}
          />
          <textarea
            value={compProjects}
            onChange={e => setCompProjects(e.target.value)}
            rows={2}
            placeholder={isAr ? 'سجل المشاريع الكبرى (مثال: فحص خطوط الغاز | أرامكو | 2023)' : 'Projects track record (e.g. Pipeline NDT | Client | 2023)'}
            className={`${s.input} resize-y`}
          />
          <textarea
            value={compDesc}
            onChange={e => setCompDesc(e.target.value)}
            rows={3}
            required
            placeholder={isAr ? 'نبذة عن القدرات الفنية، المعامل، والاعتمادات…' : 'Company overview, capabilities, and accreditations…'}
            className={`${s.input} resize-y`}
          />
          <div className="flex justify-end">
            <button type="submit" disabled={savingComp} className={s.buttonPrimary}>
              {savingComp ? <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" /> : <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              {isAr ? 'حفظ وإنشاء الصفحة' : 'Create company page'}
            </button>
          </div>
        </form>
      ) : null}

      {error ? (
        <p role="alert" className="rounded-lg border border-rose-500/40 bg-rose-500/10 p-2 text-xs text-rose-400">
          {error}
        </p>
      ) : null}

      {!serviceReady || loading ? (
        <div className={`${s.card} p-4 text-xs ${s.subtext}`}>
          {loading && serviceReady ? (
            <span className="flex items-center gap-2">
              <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
              {isAr ? 'جارٍ تحميل الشركات والهياكل التنظيمية…' : 'Loading companies & org charts…'}
            </span>
          ) : isAr ? (
            'دليل الشركات والهياكل التنظيمية يعمل مع قاعدة البيانات الحية.'
          ) : (
            'Companies and org charts require Firestore configuration.'
          )}
        </div>
      ) : companies.length === 0 ? (
        <div data-testid="network-companies-empty" className={`${s.card} p-6 text-center`}>
          <Building2 className={`mx-auto h-6 w-6 shrink-0 ${s.muted}`} aria-hidden="true" />
          <p className={`mt-2 text-xs font-bold ${s.heading}`}>
            {isAr ? 'لا توجد صفحات شركات منشورة بعد' : 'No published company pages yet'}
          </p>
          <p className={`mt-1 text-[11px] ${s.subtext}`}>
            {isAr
              ? 'أنشئ أول صفحة لشركتك لعرض الغلاف والشعار والـ CV المؤسسي وبناء الهيكل التنظيمي.'
              : 'Register the first company page to showcase its banner, logo, corporate CV, posts, and org chart.'}
          </p>
        </div>
      ) : (
        <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
          {/* Companies list column */}
          <div className="space-y-2">
            {companies.map(comp => {
              const selected = comp.id === activeCompanyId;
              const palette = bannerPaletteFor(comp.industry);
              const title = isAr && comp.nameAr ? comp.nameAr : comp.name;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => {
                    setActiveCompanyId(comp.id);
                    setSelectedDeptId(null);
                    setEditCompanyOpen(false);
                    onSelectCompany?.(comp.id);
                  }}
                  data-testid={`network-company-card-${comp.id}`}
                  className={`w-full rounded-xl border p-2.5 text-start transition cursor-pointer ${
                    selected
                      ? 'border-violet-500 bg-violet-500/10'
                      : isLight
                        ? 'border-slate-200 bg-white hover:border-violet-400'
                        : 'border-[#232345] bg-[#0f0f22] hover:border-violet-400/50'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {comp.logoURL ? (
                      <img
                        src={comp.logoURL}
                        alt={title}
                        className="h-10 w-10 shrink-0 rounded-lg border border-violet-500/30 object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 text-xs font-black"
                        style={{ background: palette.to, color: palette.ink }}
                      >
                        {initialsOf(title)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-1">
                        <h3 className={`truncate text-xs font-bold ${s.heading}`}>{title}</h3>
                        {comp.verificationStatus === 'verified' ? (
                          <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                        ) : null}
                      </div>
                      <p className={`mt-0.5 truncate text-[10px] ${s.subtext}`}>{comp.industry}</p>
                      <p className={`mt-1 text-[9px] tabular-nums ${s.muted}`}>
                        {comp.headquarters ? `${comp.headquarters} · ` : ''}
                        {comp.followersCount} {isAr ? 'متابع' : 'followers'}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Company LinkedIn Page */}
          {activeCompany ? (
            <div data-testid="network-company-page" className="min-w-0 space-y-3">
              {/* LinkedIn Company Hero: Cover Banner + Overlapping Logo + Action Bar + Tabs */}
              <section className={`overflow-hidden ${s.card}`}>
                <div
                  className="relative max-h-56 w-full overflow-hidden"
                  style={{ aspectRatio: `${NETWORK_MEDIA_LIMITS.bannerWidth} / ${NETWORK_MEDIA_LIMITS.bannerHeight}` }}
                >
                  {activeCompany.coverURL ? (
                    <img
                      src={activeCompany.coverURL}
                      alt={isAr ? 'بانر الشركة' : 'Company cover banner'}
                      data-testid="network-company-banner"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div
                      data-testid="network-company-banner-placeholder"
                      className="flex h-full w-full items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${activePalette.from}, ${activePalette.to})` }}
                    >
                      <span className="text-[11px] font-bold tracking-wide" style={{ color: activePalette.accent }}>
                        {isAr ? 'صفحة شركة على شبكة إنسكو' : 'INSCO Engineering Company Page'}
                      </span>
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  {isCompanyOwner ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCompanyTab('cv');
                        setEditCompanyOpen(true);
                      }}
                      data-testid="network-company-edit-toggle"
                      className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/30 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition cursor-pointer hover:bg-black/75"
                    >
                      <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      {isAr ? 'تعديل الغلاف والشعار والـ CV' : 'Edit banner, logo & CV'}
                    </button>
                  ) : null}
                </div>

                <div className="px-4 pb-2 pt-2">
                  <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end">
                      {/* Overlapping Square-Rounded Company Logo */}
                      <div className="-mt-12 shrink-0 sm:-mt-14">
                        {activeCompany.logoURL ? (
                          <img
                            src={activeCompany.logoURL}
                            alt={activeCompany.name}
                            data-testid="network-company-logo"
                            className={`h-20 w-20 shrink-0 rounded-2xl border-4 object-cover shadow-xl sm:h-24 sm:w-24 ${
                              isLight ? 'border-white bg-white' : 'border-[#111128] bg-[#111128]'
                            }`}
                          />
                        ) : (
                          <div
                            data-testid="network-company-logo-placeholder"
                            className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 text-xl font-black shadow-xl sm:h-24 sm:w-24 ${
                              isLight ? 'border-white' : 'border-[#111128]'
                            }`}
                            style={{ background: activePalette.to, color: activePalette.ink }}
                          >
                            {initialsOf(isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name)}
                          </div>
                        )}
                      </div>

                      <div className="min-w-0 pb-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className={`text-lg font-black sm:text-xl ${s.heading}`}>
                            {isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name}
                          </h3>
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[9px] font-bold ${
                              activeCompany.verificationStatus === 'verified'
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                                : 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                            }`}
                          >
                            {activeCompany.verificationStatus === 'verified'
                              ? isAr ? 'مؤسسة موثقة' : 'Organization Verified'
                              : isAr ? 'تحت المراجعة' : 'Pending Review'}
                          </span>
                        </div>
                        <p className={`mt-0.5 text-xs ${s.subtext}`}>{activeCompany.industry}</p>
                        <p className={`mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[10px] ${s.muted}`}>
                          {activeCompany.headquarters ? <span>{activeCompany.headquarters}</span> : null}
                          {activeCompany.headquarters ? <span>·</span> : null}
                          <span className="font-mono tabular-nums">
                            {activeCompany.followersCount} {isAr ? 'متابع' : 'followers'}
                          </span>
                          <span>·</span>
                          <span className="font-mono tabular-nums">
                            {confirmedRoster.length} {isAr ? 'عضو فريق معتمد' : 'team members'}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* LinkedIn Company Action Strip */}
                    <div className="flex flex-wrap items-center gap-1.5 pb-1">
                      {uid ? (
                        <button
                          type="button"
                          onClick={() => {
                            void import('../../client/networkPlatformService').then(api =>
                              account?.user
                                ? api.toggleFollow(account.user, 'company', activeCompany.id, activeCompany.name)
                                : undefined
                            );
                          }}
                          className={isFollowingCompany(activeCompany.id) ? s.buttonSecondary : s.buttonPrimary}
                        >
                          {isFollowingCompany(activeCompany.id)
                            ? isAr ? 'متابَع' : 'Following'
                            : isAr ? 'متابعة الشركة' : 'Follow'}
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={handleExportCompanyCv}
                        data-testid="network-company-export-cv"
                        className={s.buttonSecondary}
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {isAr ? 'تصدير CV الشركة' : 'Export Company CV'}
                      </button>

                      <button
                        type="button"
                        onClick={handlePrintCompanyCv}
                        className={s.buttonSecondary}
                      >
                        <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {isAr ? 'طباعة PDF' : 'Print'}
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleCopyCompanyLink()}
                        className={s.buttonSecondary}
                      >
                        {copiedCompanyLink ? <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" /> : <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                        {copiedCompanyLink ? (isAr ? 'تم النسخ' : 'Copied') : isAr ? 'نسخ الرابط' : 'Share'}
                      </button>

                      {activeCompany.website ? (
                        <a
                          href={activeCompany.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={s.buttonSecondary}
                        >
                          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                          {isAr ? 'الموقع' : 'Website'}
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* LinkedIn Company Navigation Tabs */}
                  <div
                    role="tablist"
                    data-testid="network-company-tabs"
                    className={`mt-3 flex min-w-0 flex-wrap gap-1 border-t pt-2 ${s.divider}`}
                  >
                    {(
                      [
                        { id: 'posts', ar: `المنشورات والتحديثات (${companyPosts.length})`, en: `Posts & Updates (${companyPosts.length})` },
                        { id: 'cv', ar: 'نبذة والـ CV المؤسسي الكامل', en: 'About & Full Company CV' },
                        { id: 'people', ar: `الهيكل التنظيمي والفريق (${departments.length})`, en: `Org Chart & People (${departments.length})` },
                      ] as const
                    ).map(t => {
                      const active = companyTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          data-testid={`network-company-tab-${t.id}`}
                          onClick={() => setCompanyTab(t.id)}
                          className={`min-w-0 rounded-lg px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                            active
                              ? isLight
                                ? 'bg-violet-600 text-white'
                                : 'bg-violet-500/25 text-violet-200 ring-1 ring-violet-400/50'
                              : `${s.subtext} hover:bg-violet-500/10`
                          }`}
                        >
                          {isAr ? t.ar : t.en}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* COMPANY TAB 1: Updates & Publishing */}
              {companyTab === 'posts' ? (
                <div className="space-y-3">
                  {/* Brief Company Highlights Card above feed */}
                  <div className={`${s.card} space-y-2 p-3`}>
                    <p className={`whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`}>
                      {activeCompany.description}
                    </p>
                    {activeCompany.services.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {activeCompany.services.map(srv => (
                          <span key={srv} className={s.chip}>{srv}</span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* Company Post Publisher (Owner or Accepted Team Member) */}
                  {canPublishForCompany ? (
                    <form
                      onSubmit={publishCompanyPost}
                      data-testid="network-company-post-composer"
                      className={`${s.card} space-y-2.5 p-3`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className={`flex items-center gap-1.5 text-xs font-black ${s.heading}`}>
                          <Pencil className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
                          {isAr
                            ? `نشر تحديث أو مشروع باسم ${activeCompany.nameAr || activeCompany.name}`
                            : `Publish an update as ${activeCompany.name}`}
                        </h4>
                        <button
                          type="button"
                          disabled={postAiBusy}
                          onClick={() => void handleCompanyAiAssist()}
                          className="inline-flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-400 transition hover:border-cyan-400 cursor-pointer disabled:opacity-50"
                        >
                          <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
                          {postAiBusy ? (isAr ? 'جارٍ الصياغة…' : 'Drafting…') : isAr ? 'صياغة بـ AI' : 'AI Draft'}
                        </button>
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <select
                          value={postType}
                          onChange={e => setPostType(e.target.value as CommunityPostType)}
                          aria-label={isAr ? 'نوع تحديث الشركة' : 'Company post type'}
                          className={s.input}
                        >
                          {COMPANY_POST_TYPES.map(pt => (
                            <option key={pt.id} value={pt.id}>
                              {isAr ? pt.ar : pt.en}
                            </option>
                          ))}
                        </select>
                        <select
                          value={postMethod}
                          onChange={e => setPostMethod(e.target.value as CommunityNdtMethod)}
                          aria-label={isAr ? 'التخصص الهندسي' : 'NDT method'}
                          className={s.input}
                        >
                          {COMPANY_POST_METHODS.map(m => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>

                      <input
                        value={postTitle}
                        onChange={e => setPostTitle(e.target.value)}
                        required
                        minLength={3}
                        maxLength={180}
                        placeholder={isAr ? 'عنوان الخبر أو المشروع أو الإعلان…' : 'Company update headline…'}
                        className={s.input}
                      />
                      <textarea
                        value={postBody}
                        onChange={e => setPostBody(e.target.value)}
                        rows={3}
                        required
                        minLength={5}
                        maxLength={3000}
                        placeholder={isAr ? 'تفاصيل الخبر، المشروع المنجز، أو إعلان الشركة…' : 'Share company news, project milestones, or announcements…'}
                        className={`${s.input} resize-y`}
                      />
                      <div className="grid gap-2 sm:grid-cols-3">
                        <input
                          value={postTags}
                          onChange={e => setPostTags(e.target.value)}
                          placeholder={isAr ? 'وسوم: NDT, ISO17025' : 'Tags: NDT, ISO17025'}
                          className={s.input}
                        />
                        <input
                          value={postMediaUrl}
                          onChange={e => setPostMediaUrl(e.target.value)}
                          dir="ltr"
                          placeholder={isAr ? 'رابط صورة أو فيديو (HTTPS)' : 'Image or video URL (HTTPS)'}
                          className={s.input}
                        />
                        <input
                          value={postLinkUrl}
                          onChange={e => setPostLinkUrl(e.target.value)}
                          dir="ltr"
                          placeholder={isAr ? 'رابط مرجعي (https://…)' : 'External URL (https://…)'}
                          className={s.input}
                        />
                      </div>

                      {postNotice ? (
                        <p role="status" className="text-[10px] font-bold text-emerald-400">
                          {postNotice}
                        </p>
                      ) : null}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={publishingPost || postTitle.trim().length < 3 || postBody.trim().length < 5}
                          className={s.buttonPrimary}
                        >
                          {publishingPost ? <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" /> : <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                          {isAr ? 'نشر تحديث الشركة' : 'Publish company update'}
                        </button>
                      </div>
                    </form>
                  ) : null}

                  {/* Live Company Feed */}
                  <div className={`${s.card} p-3`}>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className={`text-xs font-black ${s.heading}`}>
                        {isAr ? 'منشورات الشركة' : 'Company Updates'}
                      </h4>
                      <span className={`font-mono text-[10px] tabular-nums ${s.muted}`}>
                        {companyPosts.length}
                      </span>
                    </div>

                    {postsLoading ? (
                      <p role="status" className={`mt-2 flex items-center gap-2 text-[10px] ${s.subtext}`}>
                        <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                        {isAr ? 'جارٍ تحميل منشورات الشركة…' : 'Loading company updates…'}
                      </p>
                    ) : companyPosts.length === 0 ? (
                      <p data-testid="network-company-posts-empty" className={`mt-2 text-[11px] ${s.muted}`}>
                        {isAr
                          ? 'لم تنشر الشركة أي تحديثات بعد. عند النشر ستظهر هنا وفي ساحة الشبكة العامة.'
                          : 'No company updates published yet. Published posts appear here and in the main feed.'}
                      </p>
                    ) : (
                      <ul data-testid="network-company-posts" className="mt-2.5 space-y-2.5">
                        {companyPosts.map(post => (
                          <li key={post.id} data-testid="network-company-post" className={`${s.subCard} p-3`}>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="min-w-0">
                                <p className={`text-xs font-bold ${s.heading}`}>{post.companyName || activeCompany.name}</p>
                                <p className={`text-[10px] ${s.muted}`}>
                                  {isAr ? 'بقلم: ' : 'By '}
                                  {onOpenMember ? (
                                    <button
                                      type="button"
                                      onClick={() => onOpenMember(post.authorUid)}
                                      className="font-bold text-violet-400 hover:underline cursor-pointer"
                                    >
                                      {post.authorName}
                                    </button>
                                  ) : (
                                    post.authorName
                                  )}
                                  {post.authorHeadline ? ` · ${post.authorHeadline}` : ''}
                                </p>
                              </div>
                              <div className="flex flex-wrap items-center gap-1">
                                <span className={s.chip}>{post.ndtMethod}</span>
                                {post.isAiAssisted ? <AiGeneratedBadge language={language} isLight={isLight} /> : null}
                              </div>
                            </div>
                            <h5 className={`mt-2 text-xs font-bold ${s.heading}`}>{post.title}</h5>
                            <div className={`mt-1 text-[11px] leading-relaxed ${s.subtext}`}>
                              <MarkdownCanvasRenderer content={post.body} isAr={isAr} />
                            </div>
                            {post.mediaUrl ? <RichMediaEmbed url={post.mediaUrl} alt={post.title} isAr={isAr} className="mt-2" /> : null}
                            {post.linkUrl ? (
                              <a
                                href={post.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer nofollow"
                                className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-violet-400 hover:underline"
                              >
                                <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                                {post.linkUrl}
                              </a>
                            ) : null}
                            {post.tags && post.tags.length > 0 ? (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {post.tags.map(tag => (
                                  <span key={tag} className={s.chip}>
                                    #{tag}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ) : null}

              {/* COMPANY TAB 2: Full Corporate CV + Owner Editor */}
              {companyTab === 'cv' ? (
                <div data-testid="network-company-cv" className="space-y-3">
                  {isCompanyOwner && editCompanyOpen ? (
                    <form
                      onSubmit={saveCompanyEdits}
                      data-testid="network-company-edit-form"
                      className={`${s.card} space-y-2.5 p-3`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className={`text-xs font-black ${s.heading}`}>
                          {isAr ? 'تعديل بيانات الشركة والغلاف والشعار والـ CV' : 'Edit Company Profile, Media & Corporate CV'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => void handleGenerateCompanyBanner()}
                          data-testid="network-company-generate-banner"
                          className={s.buttonSecondary}
                        >
                          <Sparkles className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
                          {isAr ? 'توليد بانر للشركة' : 'Generate Company Banner'}
                        </button>
                      </div>

                      {bannerStatus ? (
                        <p role="status" className="text-[10px] font-bold text-amber-400">
                          {bannerStatus}
                        </p>
                      ) : null}

                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                          required
                          placeholder={isAr ? 'اسم الشركة (EN)' : 'Company name (EN)'}
                          className={s.input}
                        />
                        <input
                          value={editNameAr}
                          onChange={e => setEditNameAr(e.target.value)}
                          placeholder={isAr ? 'اسم الشركة (AR)' : 'Company name (AR)'}
                          className={s.input}
                        />
                        <input
                          value={editIndustry}
                          onChange={e => setEditIndustry(e.target.value)}
                          required
                          placeholder={isAr ? 'النشاط' : 'Industry'}
                          className={s.input}
                        />
                        <input
                          value={editHq}
                          onChange={e => setEditHq(e.target.value)}
                          placeholder={isAr ? 'المقر الرئيسي' : 'Headquarters'}
                          className={s.input}
                        />
                        <input
                          value={editWebsite}
                          onChange={e => setEditWebsite(e.target.value)}
                          dir="ltr"
                          placeholder={isAr ? 'الموقع الإلكتروني' : 'Website URL'}
                          className={s.input}
                        />
                        <input
                          value={editEmail}
                          onChange={e => setEditEmail(e.target.value)}
                          dir="ltr"
                          placeholder={isAr ? 'البريد المؤسسي' : 'Contact email'}
                          className={s.input}
                        />
                        <input
                          value={editLogoUrl}
                          onChange={e => setEditLogoUrl(e.target.value)}
                          dir="ltr"
                          placeholder={isAr ? 'رابط الشعار (https://…)' : 'Logo URL (https://…)'}
                          className={s.input}
                        />
                        <input
                          value={editCoverUrl}
                          onChange={e => setEditCoverUrl(e.target.value)}
                          dir="ltr"
                          placeholder={isAr ? 'رابط بانر الغلاف (https://…)' : 'Cover Banner URL (https://…)'}
                          className={s.input}
                        />
                      </div>

                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          value={editServices}
                          onChange={e => setEditServices(e.target.value)}
                          placeholder={isAr ? 'الخدمات مفصولة بفاصلة…' : 'Services comma-separated…'}
                          className={s.input}
                        />
                        <input
                          value={editSpecs}
                          onChange={e => setEditSpecs(e.target.value)}
                          placeholder={isAr ? 'الاعتمادات والتخصصات…' : 'Accreditations & specializations…'}
                          className={s.input}
                        />
                      </div>
                      <input
                        value={editBranches}
                        onChange={e => setEditBranches(e.target.value)}
                        placeholder={isAr ? 'الفروع ونطاق التغطية…' : 'Branches & regional coverage…'}
                        className={s.input}
                      />
                      <textarea
                        value={editProjects}
                        onChange={e => setEditProjects(e.target.value)}
                        rows={3}
                        placeholder={isAr ? 'المشاريع (سطر لكل مشروع: المشروع | العميل | الفترة | الموقع | النطاق)' : 'Projects (one per line: Project | Client | Period | Location | Scope)'}
                        className={`${s.input} resize-y`}
                      />
                      <textarea
                        value={editDesc}
                        onChange={e => setEditDesc(e.target.value)}
                        rows={3}
                        required
                        placeholder={isAr ? 'الوصف المؤسسي الكامل…' : 'Full corporate overview…'}
                        className={`${s.input} resize-y`}
                      />

                      <div className="flex flex-wrap justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditCompanyOpen(false)}
                          className={s.buttonSecondary}
                        >
                          {isAr ? 'إلغاء' : 'Cancel'}
                        </button>
                        <button type="submit" disabled={savingEditComp} className={s.buttonPrimary}>
                          {savingEditComp ? <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" /> : <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                          {isAr ? 'حفظ تعديلات الشركة' : 'Save company changes'}
                        </button>
                      </div>
                    </form>
                  ) : null}

                  <div className={`${s.card} space-y-4 p-4 sm:p-5`}>
                    <div className="flex flex-wrap items-start justify-between gap-2 border-b pb-3 border-violet-500/20">
                      <div>
                        <h4 className={`flex items-center gap-1.5 text-sm font-black ${s.heading}`}>
                          <FileText className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                          {isAr ? 'الملف والسيرة المؤسسية الكاملة (Company CV)' : 'Full Corporate Profile & Capabilities CV'}
                        </h4>
                        <p className={`mt-0.5 text-[11px] ${s.subtext}`}>
                          {[activeCompany.name, activeCompany.nameAr, activeCompany.industry, activeCompany.headquarters]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {isCompanyOwner && !editCompanyOpen ? (
                          <button
                            type="button"
                            onClick={() => setEditCompanyOpen(true)}
                            className={s.buttonSecondary}
                          >
                            <Pencil className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {isAr ? 'تعديل الـ CV والوسائط' : 'Edit CV & media'}
                          </button>
                        ) : null}
                        <button type="button" onClick={handleExportCompanyCv} className={s.buttonPrimary}>
                          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {isAr ? 'تنزيل CV الشركة' : 'Download Company CV'}
                        </button>
                      </div>
                    </div>

                    <section className={`${s.subCard} p-3`}>
                      <h5 className={`text-[11px] font-black text-violet-400`}>
                        {isAr ? 'نبذة عن المؤسسة ونطاق العمل' : 'Corporate Overview'}
                      </h5>
                      <p className={`mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`}>
                        {activeCompany.description}
                      </p>
                    </section>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className={`${s.subCard} space-y-1.5 p-3`}>
                        <h5 className={`text-[11px] font-black ${s.heading}`}>
                          {isAr ? 'المقر والفروع والتواصل' : 'Headquarters, Branches & Contact'}
                        </h5>
                        {activeCompany.headquarters ? (
                          <p className={`flex items-center gap-1.5 text-[11px] ${s.subtext}`}>
                            <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" aria-hidden="true" />
                            {activeCompany.headquarters}
                          </p>
                        ) : null}
                        {activeCompany.branches ? (
                          <p className={`text-[11px] ${s.subtext}`}>
                            <strong>{isAr ? 'الفروع: ' : 'Branches: '}</strong>
                            {activeCompany.branches}
                          </p>
                        ) : null}
                        {activeCompany.contactEmail ? (
                          <p className={`flex items-center gap-1.5 text-[11px] ${s.subtext}`} dir="ltr">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-sky-400" aria-hidden="true" />
                            {activeCompany.contactEmail}
                          </p>
                        ) : null}
                        {activeCompany.website ? (
                          <a
                            href={activeCompany.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-400 hover:underline"
                            dir="ltr"
                          >
                            <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {activeCompany.website}
                          </a>
                        ) : null}
                      </div>

                      <div className={`${s.subCard} space-y-2 p-3`}>
                        <h5 className={`text-[11px] font-black ${s.heading}`}>
                          {isAr ? 'الخدمات والاعتمادات الفنية' : 'Core Services & Accreditations'}
                        </h5>
                        {activeCompany.services.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {activeCompany.services.map(srv => (
                              <span key={srv} className={s.chip}>{srv}</span>
                            ))}
                          </div>
                        ) : null}
                        {activeCompany.specializations && activeCompany.specializations.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {activeCompany.specializations.map(sp => (
                              <span
                                key={sp}
                                className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400"
                              >
                                {sp}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    {companyProjectEntries.length > 0 ? (
                      <section className="space-y-2">
                        <h5 className={`text-xs font-black ${s.heading}`}>
                          {isAr ? 'سجل المشاريع الكبرى والخبرة المؤسسية' : 'Corporate Projects Track Record'}
                        </h5>
                        <div className="space-y-2 border-s-2 border-violet-500/30 ps-3">
                          {companyProjectEntries.map((proj, idx) => (
                            <div key={`${proj.title}-${idx}`} className={`${s.subCard} p-3`}>
                              <p className={`text-xs font-bold ${s.heading}`}>{proj.title}</p>
                              {[proj.subtitle, proj.period, proj.location].filter(Boolean).length > 0 ? (
                                <p className={`mt-0.5 text-[11px] ${s.subtext}`}>
                                  {[proj.subtitle, proj.period, proj.location].filter(Boolean).join(' · ')}
                                </p>
                              ) : null}
                              {proj.details ? (
                                <p className={`mt-1 whitespace-pre-wrap text-[11px] ${s.subtext}`}>{proj.details}</p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </section>
                    ) : null}

                    {departments.length > 0 ? (
                      <section className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h5 className={`text-xs font-black ${s.heading}`}>
                            {isAr ? 'ملخص الأقسام والقيادات' : 'Departments & Leadership Summary'}
                          </h5>
                          <button
                            type="button"
                            onClick={() => setCompanyTab('people')}
                            className="text-[10px] font-bold text-violet-400 hover:underline cursor-pointer"
                          >
                            {isAr ? 'عرض الشجرة التنظيمية كاملة' : 'Open full org chart'}
                          </button>
                        </div>
                        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                          {departments.map(dept => (
                            <div key={dept.id} className={`${s.subCard} p-2.5`}>
                              <p className="text-[10px] font-bold text-violet-400">
                                L{dept.levelOrder} · {dept.roleTitle}
                              </p>
                              <p className={`text-xs font-bold ${s.heading}`}>{dept.name}</p>
                              {dept.managerName ? (
                                <p className={`text-[10px] ${s.subtext}`}>{dept.managerName}</p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </section>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {/* COMPANY TAB 3: Interactive Org Chart & Employee Roster */}
              {companyTab === 'people' ? (
                <div className="space-y-3">
                  {/* Interactive Org Chart & Department Builder */}
                  <div className={`${s.card} p-3`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className={`flex items-center gap-1.5 text-xs font-bold ${s.heading}`}>
                        <GitBranch className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                        {isAr ? 'الهيكل التنظيمي والأقسام التفاعلي' : 'Interactive Org Chart & Departments'}
                      </h4>
                      {isCompanyOwner ? (
                        <button
                          type="button"
                          onClick={() => setDeptFormOpen(v => !v)}
                          data-testid="network-org-add-dept"
                          className={s.buttonSecondary}
                        >
                          <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {isAr ? 'إضافة قسم / وحدة' : 'Add department'}
                        </button>
                      ) : null}
                    </div>

                    {isCompanyOwner && deptFormOpen ? (
                      <form onSubmit={addDepartment} className={`${s.subCard} mt-2.5 space-y-2 p-2.5`}>
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            value={deptName}
                            onChange={e => setDeptName(e.target.value)}
                            required
                            placeholder={isAr ? 'اسم القسم (مثال: قسم فحص PAUT)' : 'Department name (e.g. PAUT Operations)'}
                            className={s.input}
                          />
                          <select
                            value={deptRoleKey}
                            onChange={e => setDeptRoleKey(e.target.value as OrgHierarchyRoleKey)}
                            className={s.input}
                            aria-label={isAr ? 'المستوى الوظيفي' : 'Hierarchy level'}
                          >
                            {ORG_HIERARCHY_LEVELS.map(lvl => (
                              <option key={lvl.key} value={lvl.key}>
                                L{lvl.levelOrder} — {isAr ? lvl.ar : lvl.en}
                              </option>
                            ))}
                          </select>
                          {deptRoleKey === 'custom' ? (
                            <input
                              value={deptCustomRole}
                              onChange={e => setDeptCustomRole(e.target.value)}
                              placeholder={isAr ? 'اسم المستوى المخصص…' : 'Custom role title…'}
                              className={s.input}
                            />
                          ) : null}
                          <select
                            value={deptParentId}
                            onChange={e => setDeptParentId(e.target.value)}
                            className={s.input}
                            aria-label={isAr ? 'يتبع لقسم' : 'Reports to parent department'}
                          >
                            <option value="">{isAr ? 'مستوى رئيسي (جذر الهيكل)' : 'Top level (root)'}</option>
                            {departments.map(d => (
                              <option key={d.id} value={d.id}>
                                {d.name} ({d.roleTitle})
                              </option>
                            ))}
                          </select>
                          <input
                            value={deptManagerName}
                            onChange={e => setDeptManagerName(e.target.value)}
                            placeholder={isAr ? 'اسم مدير القسم / القائد…' : 'Department manager name…'}
                            className={s.input}
                          />
                        </div>
                        <div className="grid gap-2 sm:grid-cols-3">
                          <input
                            value={deptSpecialties}
                            onChange={e => setDeptSpecialties(e.target.value)}
                            placeholder={isAr ? 'تخصصات القسم…' : 'Specialties…'}
                            className={s.input}
                          />
                          <input
                            value={deptServices}
                            onChange={e => setDeptServices(e.target.value)}
                            placeholder={isAr ? 'الخدمات المقدمة…' : 'Services…'}
                            className={s.input}
                          />
                          <input
                            value={deptProjects}
                            onChange={e => setDeptProjects(e.target.value)}
                            placeholder={isAr ? 'المشاريع النشطة…' : 'Active projects…'}
                            className={s.input}
                          />
                        </div>
                        <textarea
                          value={deptOverview}
                          onChange={e => setDeptOverview(e.target.value)}
                          rows={2}
                          placeholder={isAr ? 'ملخص مهام القسم…' : 'Department scope & responsibilities…'}
                          className={`${s.input} resize-none`}
                        />
                        <div className="flex justify-end">
                          <button type="submit" disabled={savingDept} className={s.buttonPrimary}>
                            {savingDept ? <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" /> : <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                            {isAr ? 'حفظ القسم' : 'Save department'}
                          </button>
                        </div>
                      </form>
                    ) : null}

                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      <div>
                        {orgTree.length === 0 ? (
                          <p className={`text-[11px] ${s.subtext}`}>
                            {isAr ? 'لم تُضف أقسام بعد في هذه الشركة.' : 'No departments added yet.'}
                          </p>
                        ) : (
                          renderTreeNodes(orgTree)
                        )}
                      </div>

                      <div>
                        {selectedDept ? (
                          <div data-testid="network-dept-detail" className={`${s.subCard} space-y-2 p-3`}>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[10px] font-bold text-violet-400">
                                  L{selectedDept.levelOrder} · {selectedDept.roleTitle}
                                </span>
                                <h5 className={`text-sm font-bold ${s.heading}`}>{selectedDept.name}</h5>
                              </div>
                              {isCompanyOwner ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    void import('../../client/networkPlatformService').then(api =>
                                      api.deleteCompanyDepartment(activeCompany.id, selectedDept.id)
                                    );
                                    setSelectedDeptId(null);
                                  }}
                                  title={isAr ? 'حذف القسم' : 'Delete department'}
                                  className="rounded border border-rose-500/40 p-1 text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                                >
                                  <Trash2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                                </button>
                              ) : null}
                            </div>
                            {selectedDept.managerName ? (
                              <p className={`text-[11px] ${s.subtext}`}>
                                <strong className={s.heading}>{isAr ? 'المسؤول: ' : 'Manager: '}</strong>
                                {selectedDept.managerName}
                              </p>
                            ) : null}
                            {selectedDept.overview ? (
                              <p className={`text-[11px] leading-relaxed ${s.subtext}`}>{selectedDept.overview}</p>
                            ) : null}
                            {selectedDept.specialties && selectedDept.specialties.length > 0 ? (
                              <div>
                                <p className={`text-[10px] font-bold ${s.heading}`}>{isAr ? 'التخصصات' : 'Specialties'}</p>
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {selectedDept.specialties.map(sp => (
                                    <span key={sp} className={s.chip}>{sp}</span>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                            {selectedDept.services && selectedDept.services.length > 0 ? (
                              <div>
                                <p className={`text-[10px] font-bold ${s.heading}`}>{isAr ? 'الخدمات' : 'Services'}</p>
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {selectedDept.services.map(sv => (
                                    <span key={sv} className={s.chip}>{sv}</span>
                                  ))}
                                </div>
                              </div>
                            ) : null}
                            {selectedDept.activeProjects && selectedDept.activeProjects.length > 0 ? (
                              <div>
                                <p className={`text-[10px] font-bold ${s.heading}`}>{isAr ? 'المشاريع النشطة' : 'Active Projects'}</p>
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {selectedDept.activeProjects.map(pr => (
                                    <span key={pr} className={s.chip}>{pr}</span>
                                  ))}
                                </div>
                              </div>
                            ) : null}

                            <div>
                              <p className={`text-[10px] font-bold ${s.heading}`}>
                                {isAr ? 'أعضاء القسم المؤكّدون' : 'Confirmed Department Team'}
                              </p>
                              <div className="mt-1 space-y-1">
                                {affiliations.filter(
                                  a => a.status === 'accepted' && (!a.departmentId || a.departmentId === selectedDept.id)
                                ).length === 0 ? (
                                  <p className={`text-[10px] ${s.muted}`}>
                                    {isAr ? 'لا يوجد موظفون معتمدون بعد في هذا القسم.' : 'No accepted employees in this unit yet.'}
                                  </p>
                                ) : (
                                  affiliations
                                    .filter(a => a.status === 'accepted' && (!a.departmentId || a.departmentId === selectedDept.id))
                                    .map(a => (
                                      <div key={a.id} className="flex items-center justify-between text-[10px]">
                                        <span className={s.heading}>{a.employeeName}</span>
                                        <span className={s.subtext}>{a.roleTitle}</span>
                                      </div>
                                    ))
                                )}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className={`${s.subCard} p-4 text-center text-[11px] ${s.subtext}`}>
                            {isAr
                              ? 'اختر أي وحدة في الشجرة لعرض بياناتها ومشاريعها وفريقها.'
                              : 'Select any node in the org chart to view its scope, projects, and team.'}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Employee Affiliation & Explicit Consent Panel */}
                  <div className={`${s.card} p-3`}>
                    <h4 className={`flex items-center gap-1.5 text-xs font-bold ${s.heading}`}>
                      <Users className="h-4 w-4 shrink-0 text-violet-400" aria-hidden="true" />
                      {isAr ? 'فريق الشركة ودعوات الانتماء الرسمي' : 'Company Roster & Employee Affiliation Consent'}
                    </h4>
                    <p className={`mt-0.5 text-[10px] ${s.subtext}`}>
                      {isAr
                        ? 'لا يُربط أي مهندس بملف شركة بدون موافقته المباشرة على الدعوة.'
                        : 'Members only appear on a company roster after explicitly accepting an employer invitation.'}
                    </p>

                    {isCompanyOwner ? (
                      <form onSubmit={sendAffiliationInvite} className="mt-2.5 grid gap-2 sm:grid-cols-4">
                        <select
                          value={inviteUid}
                          onChange={e => setInviteUid(e.target.value)}
                          required
                          className={s.input}
                          aria-label={isAr ? 'اختر مهندساً لدعوته' : 'Select member to invite'}
                        >
                          <option value="">{isAr ? 'اختر مهندساً من الشبكة…' : 'Pick a member…'}</option>
                          {directory
                            .filter(m => m.uid !== uid)
                            .map(m => (
                              <option key={m.uid} value={m.uid}>
                                {m.displayName} ({m.headline || m.organizationName})
                              </option>
                            ))}
                        </select>
                        <select
                          value={inviteDeptId}
                          onChange={e => setInviteDeptId(e.target.value)}
                          className={s.input}
                          aria-label={isAr ? 'القسم' : 'Department'}
                        >
                          <option value="">{isAr ? 'القسم (اختياري)' : 'Department (optional)'}</option>
                          {departments.map(d => (
                            <option key={d.id} value={d.id}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                        <input
                          value={inviteRoleTitle}
                          onChange={e => setInviteRoleTitle(e.target.value)}
                          placeholder={isAr ? 'المسمى الوظيفي' : 'Role title'}
                          className={s.input}
                        />
                        <button type="submit" disabled={inviting || !inviteUid} className={s.buttonPrimary}>
                          <UserPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {isAr ? 'إرسال دعوة موافقة' : 'Send invite'}
                        </button>
                      </form>
                    ) : null}

                    <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                      {affiliations.map(aff => (
                        <div key={aff.id} className={`${s.subCard} flex items-center justify-between gap-2 p-2`}>
                          <div className="min-w-0">
                            {onOpenMember ? (
                              <button
                                type="button"
                                onClick={() => onOpenMember(aff.employeeUid)}
                                className={`truncate text-xs font-bold hover:text-violet-400 hover:underline cursor-pointer ${s.heading}`}
                              >
                                {aff.employeeName}
                              </button>
                            ) : (
                              <p className={`truncate text-xs font-bold ${s.heading}`}>{aff.employeeName}</p>
                            )}
                            <p className={`truncate text-[10px] ${s.subtext}`}>
                              {aff.roleTitle}
                              {aff.departmentName ? ` · ${aff.departmentName}` : ''}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold ${
                              aff.status === 'accepted'
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                                : aff.status === 'invited'
                                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                                  : 'border-slate-500/40 bg-slate-500/10 text-slate-400'
                            }`}
                          >
                            {aff.status === 'accepted'
                              ? isAr ? 'موافق وعضو' : 'Accepted'
                              : aff.status === 'invited'
                                ? isAr ? 'بانتظار الموافقة' : 'Invited'
                                : aff.status === 'declined'
                                  ? isAr ? 'مرفوضة' : 'Declined'
                                  : isAr ? 'مُزال' : 'Removed'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default NetworkCompaniesSection;
