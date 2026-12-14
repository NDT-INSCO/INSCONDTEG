const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/networkPlatformService-C53bBr1K.js","assets/index.esm-D2Q-HN6p.js","assets/rolldown-runtime-oLLnCvco.js","assets/config-cGOJsf7_.js","assets/types-BIkT06ZC.js","assets/firestoreClientService-CVM1-C-i.js","assets/index-CcEURx7E.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/preload-helper-B6u0oZm0.js","assets/book-ut-CMTpfA7F.js","assets/book-pt-D1ICQQlb.js","assets/book-mt-CA8ZhEbr.js","assets/book-rt-2UL1J7rl.js","assets/book-et-YuH-e2gL.js","assets/book-vt-PUXCzl5W.js","assets/book-materials-Bo9NuAsn.js","assets/book-intro-tBRgFCRz.js","assets/book-paut-tofd-DLpeQws-.js","assets/book-welding-codes-CgolofS_.js","assets/book-ae-lt-CJMvM2pM.js","assets/book-api-integrity-BcS_22yg.js","assets/book-coating-qaqc-BEzjfr_H.js","assets/index-BZUOzv7r.css","assets/bannerCanvas-Bqe1Sa2p.js","assets/profileMediaService-Bumc85lt.js","assets/networkIdentity-DUXaxgcZ.js","assets/mediaUploadError-B1x-ONtU.js"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as GitBranch } from "./git-branch-C1EFumaC.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { n as Pencil, t as Printer } from "./printer-DaNiHhDu.js";
import { t as Plus } from "./plus-CZjdWV3u.js";
import { t as Share2 } from "./share-2-DDkTnRtm.js";
import { t as UserCheck } from "./user-check-D3m-wSgB.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { An as Download, Bn as ChevronDown, G as useOptionalSiteAccount, Gt as Send, Hn as Camera, Ht as Sparkles, Lt as Trash2, Mt as Users, N as runCommunityAssist, Ot as X, Pt as UserPlus, Rn as ChevronRight, Un as Building2, Vn as Check, _ as RichMediaEmbed, bn as Globe, fn as MapPin, g as MarkdownCanvasRenderer, kn as ExternalLink, pn as Mail, q as useTheme, wn as FileText } from "./index-CcEURx7E.js";
import { i as bannerSpecFor, r as bannerPaletteFor, s as initialsOf, t as NETWORK_MEDIA_LIMITS, u as isSafeImageUrl } from "./networkIdentity-DUXaxgcZ.js";
import { S as BadgeCheck, _ as parseCvEntries, b as networkSurface, f as buildOrgTree, s as ORG_HIERARCHY_LEVELS, t as AiGeneratedBadge, u as buildCompanyCvHtml, v as roleLabelForKey } from "./NetworkPortal-Bx_8E94x.js";
//#region src/components/network/NetworkCompaniesSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var COMPANY_POST_METHODS = [
	"GENERAL",
	"RT",
	"UT",
	"PAUT",
	"TOFD",
	"MT",
	"PT",
	"VT",
	"ET",
	"PWHT",
	"AR"
];
var COMPANY_POST_TYPES = [
	{
		id: "discussion",
		ar: "تحديث مؤسسي / خبر شركة",
		en: "Company news & milestone"
	},
	{
		id: "technical_case",
		ar: "دراسة حالة ومشروع منفّذ",
		en: "Project showcase / Case study"
	},
	{
		id: "equipment_review",
		ar: "اعتماد تقنية / معدة جديدة",
		en: "New equipment / capability"
	},
	{
		id: "job_tender",
		ar: "إعلان توظيف أو مناقصة",
		en: "Hiring / Tender notice"
	}
];
var NetworkCompaniesSection = ({ language, selectedCompanyId, onOpenAccount, onOpenProfile, onOpenCompanyPortal, onSelectCompany, onOpenMember }) => {
	const isAr = language === "ar";
	const { isLight } = useTheme();
	const s = networkSurface(isLight);
	const account = useOptionalSiteAccount();
	const serviceReady = account?.available ?? false;
	const uid = account?.user?.uid ?? null;
	const verified = account?.verified ?? false;
	const [companies, setCompanies] = (0, import_react.useState)([]);
	const [card, setCard] = (0, import_react.useState)(null);
	const [directory, setDirectory] = (0, import_react.useState)([]);
	const [follows, setFollows] = (0, import_react.useState)([]);
	const [myAffiliations, setMyAffiliations] = (0, import_react.useState)([]);
	const [activeCompanyId, setActiveCompanyId] = (0, import_react.useState)(selectedCompanyId ?? null);
	const [companyTab, setCompanyTab] = (0, import_react.useState)("posts");
	const [departments, setDepartments] = (0, import_react.useState)([]);
	const [affiliations, setAffiliations] = (0, import_react.useState)([]);
	const [companyPosts, setCompanyPosts] = (0, import_react.useState)([]);
	const [postsLoading, setPostsLoading] = (0, import_react.useState)(false);
	const [selectedDeptId, setSelectedDeptId] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [createCompanyOpen, setCreateCompanyOpen] = (0, import_react.useState)(false);
	const [copiedCompanyLink, setCopiedCompanyLink] = (0, import_react.useState)(false);
	const [compName, setCompName] = (0, import_react.useState)("");
	const [compNameAr, setCompNameAr] = (0, import_react.useState)("");
	const [compIndustry, setCompIndustry] = (0, import_react.useState)("NDT & Engineering Inspection");
	const [compHq, setCompHq] = (0, import_react.useState)("");
	const [compBranches, setCompBranches] = (0, import_react.useState)("");
	const [compWebsite, setCompWebsite] = (0, import_react.useState)("");
	const [compEmail, setCompEmail] = (0, import_react.useState)("");
	const [compServices, setCompServices] = (0, import_react.useState)("RT, UT, PAUT, MT, PT, PWHT");
	const [compSpecs, setCompSpecs] = (0, import_react.useState)("");
	const [compProjects, setCompProjects] = (0, import_react.useState)("");
	const [compLogoUrl, setCompLogoUrl] = (0, import_react.useState)("");
	const [compCoverUrl, setCompCoverUrl] = (0, import_react.useState)("");
	const [compDesc, setCompDesc] = (0, import_react.useState)("");
	const [savingComp, setSavingComp] = (0, import_react.useState)(false);
	const [editCompanyOpen, setEditCompanyOpen] = (0, import_react.useState)(false);
	const [editName, setEditName] = (0, import_react.useState)("");
	const [editNameAr, setEditNameAr] = (0, import_react.useState)("");
	const [editIndustry, setEditIndustry] = (0, import_react.useState)("");
	const [editHq, setEditHq] = (0, import_react.useState)("");
	const [editBranches, setEditBranches] = (0, import_react.useState)("");
	const [editWebsite, setEditWebsite] = (0, import_react.useState)("");
	const [editEmail, setEditEmail] = (0, import_react.useState)("");
	const [editServices, setEditServices] = (0, import_react.useState)("");
	const [editSpecs, setEditSpecs] = (0, import_react.useState)("");
	const [editProjects, setEditProjects] = (0, import_react.useState)("");
	const [editLogoUrl, setEditLogoUrl] = (0, import_react.useState)("");
	const [editCoverUrl, setEditCoverUrl] = (0, import_react.useState)("");
	const [editDesc, setEditDesc] = (0, import_react.useState)("");
	const [savingEditComp, setSavingEditComp] = (0, import_react.useState)(false);
	const [bannerStatus, setBannerStatus] = (0, import_react.useState)(null);
	const [postType, setPostType] = (0, import_react.useState)("discussion");
	const [postMethod, setPostMethod] = (0, import_react.useState)("GENERAL");
	const [postTitle, setPostTitle] = (0, import_react.useState)("");
	const [postBody, setPostBody] = (0, import_react.useState)("");
	const [postTags, setPostTags] = (0, import_react.useState)("");
	const [postMediaUrl, setPostMediaUrl] = (0, import_react.useState)("");
	const [postLinkUrl, setPostLinkUrl] = (0, import_react.useState)("");
	const [postAiBusy, setPostAiBusy] = (0, import_react.useState)(false);
	const [postAiUsed, setPostAiUsed] = (0, import_react.useState)(false);
	const [publishingPost, setPublishingPost] = (0, import_react.useState)(false);
	const [postNotice, setPostNotice] = (0, import_react.useState)(null);
	const [deptFormOpen, setDeptFormOpen] = (0, import_react.useState)(false);
	const [deptName, setDeptName] = (0, import_react.useState)("");
	const [deptRoleKey, setDeptRoleKey] = (0, import_react.useState)("department_manager");
	const [deptCustomRole, setDeptCustomRole] = (0, import_react.useState)("");
	const [deptParentId, setDeptParentId] = (0, import_react.useState)("");
	const [deptManagerName, setDeptManagerName] = (0, import_react.useState)("");
	const [deptSpecialties, setDeptSpecialties] = (0, import_react.useState)("");
	const [deptServices, setDeptServices] = (0, import_react.useState)("");
	const [deptProjects, setDeptProjects] = (0, import_react.useState)("");
	const [deptOverview, setDeptOverview] = (0, import_react.useState)("");
	const [savingDept, setSavingDept] = (0, import_react.useState)(false);
	const [inviteUid, setInviteUid] = (0, import_react.useState)("");
	const [inviteRoleTitle, setInviteRoleTitle] = (0, import_react.useState)("NDT Level II Inspector");
	const [inviteDeptId, setInviteDeptId] = (0, import_react.useState)("");
	const [inviting, setInviting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (selectedCompanyId) setActiveCompanyId(selectedCompanyId);
	}, [selectedCompanyId]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady) {
			setLoading(false);
			return;
		}
		let active = true;
		const unsubs = [];
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityCompanies((list) => {
				if (!active) return;
				setCompanies(list);
				setLoading(false);
				if (!activeCompanyId && list.length > 0) setActiveCompanyId(list[0].id);
			}, (err) => {
				if (active) {
					setError(err.message);
					setLoading(false);
				}
			}));
			if (uid) unsubs.push(api.subscribeMyFollows(uid, (list) => {
				if (active) setFollows(list);
			}, () => {}));
		}), __vite__mapDeps([0,1,2,3,4]));
		__vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v).then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityWorkspaces(false, (list) => {
				if (active) setDirectory(list);
			}, () => {}));
			if (uid) unsubs.push(api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {}));
		}), __vite__mapDeps([5,2,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,1,3,4]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [serviceReady, uid]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !uid || companies.length === 0) return;
		let active = true;
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then(async (api) => {
			const rows = await api.fetchUserAffiliationsAcrossCompanies(uid, companies.map((c) => c.id));
			if (active) setMyAffiliations(rows);
		}), __vite__mapDeps([0,1,2,3,4]));
		return () => {
			active = false;
		};
	}, [
		companies,
		serviceReady,
		uid
	]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !activeCompanyId) {
			setDepartments([]);
			setAffiliations([]);
			setCompanyPosts([]);
			setPostsLoading(false);
			return;
		}
		let active = true;
		const unsubs = [];
		setPostsLoading(true);
		__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCompanyDepartments(activeCompanyId, (list) => {
				if (active) {
					setDepartments(list);
					if (list.length > 0 && !selectedDeptId) setSelectedDeptId(list[0].id);
				}
			}, () => {}));
			unsubs.push(api.subscribeCompanyAffiliations(activeCompanyId, (list) => {
				if (active) setAffiliations(list);
			}, () => {}));
			if (typeof api.subscribeCompanyPublicPosts === "function") unsubs.push(api.subscribeCompanyPublicPosts(activeCompanyId, (list) => {
				if (active) {
					setCompanyPosts(list);
					setPostsLoading(false);
				}
			}, () => {
				if (active) setPostsLoading(false);
			}));
			else setPostsLoading(false);
		}), __vite__mapDeps([0,1,2,3,4]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [activeCompanyId, serviceReady]);
	const activeCompany = (0, import_react.useMemo)(() => companies.find((c) => c.id === activeCompanyId) ?? null, [activeCompanyId, companies]);
	(0, import_react.useEffect)(() => {
		if (!activeCompany) return;
		setEditName(activeCompany.name);
		setEditNameAr(activeCompany.nameAr ?? "");
		setEditIndustry(activeCompany.industry);
		setEditHq(activeCompany.headquarters ?? "");
		setEditBranches(activeCompany.branches ?? "");
		setEditWebsite(activeCompany.website ?? "");
		setEditEmail(activeCompany.contactEmail ?? "");
		setEditServices(activeCompany.services.join(", "));
		setEditSpecs((activeCompany.specializations ?? []).join(", "));
		setEditProjects(activeCompany.projectsSummary ?? "");
		setEditLogoUrl(activeCompany.logoURL ?? "");
		setEditCoverUrl(activeCompany.coverURL ?? "");
		setEditDesc(activeCompany.description);
		setBannerStatus(null);
	}, [activeCompany]);
	const isCompanyOwner = Boolean(uid && activeCompany && activeCompany.ownerUid === uid);
	const isAcceptedTeamMember = Boolean(uid && activeCompany && affiliations.some((a) => a.employeeUid === uid && a.status === "accepted"));
	const canWrite = Boolean(uid && verified && card);
	const canPublishForCompany = Boolean(canWrite && (isCompanyOwner || isAcceptedTeamMember));
	const orgTree = (0, import_react.useMemo)(() => buildOrgTree(departments), [departments]);
	const selectedDept = (0, import_react.useMemo)(() => departments.find((d) => d.id === selectedDeptId) ?? null, [departments, selectedDeptId]);
	const confirmedRoster = (0, import_react.useMemo)(() => affiliations.filter((a) => a.status === "accepted"), [affiliations]);
	const companyProjectEntries = (0, import_react.useMemo)(() => parseCvEntries(activeCompany?.projectsSummary), [activeCompany?.projectsSummary]);
	const isFollowingCompany = (0, import_react.useCallback)((companyId) => follows.some((f) => f.targetType === "company" && f.targetId === companyId), [follows]);
	const createCompany = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || compName.trim().length < 2 || compDesc.trim().length < 5) return;
		if (compLogoUrl.trim() && !isSafeImageUrl(compLogoUrl)) {
			setError(isAr ? "رابط الشعار يجب أن يبدأ بـ https://" : "Logo URL must start with https://");
			return;
		}
		if (compCoverUrl.trim() && !isSafeImageUrl(compCoverUrl)) {
			setError(isAr ? "رابط البانر يجب أن يبدأ بـ https://" : "Cover banner URL must start with https://");
			return;
		}
		setSavingComp(true);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]));
			const created = await api.createCommunityCompany(user, {
				name: compName.trim(),
				nameAr: compNameAr.trim() || void 0,
				industry: compIndustry.trim() || "NDT & Quality Engineering",
				headquarters: compHq.trim() || void 0,
				branches: compBranches.trim() || void 0,
				website: compWebsite.trim() || void 0,
				contactEmail: compEmail.trim() || void 0,
				services: compServices.split(/[,،]+/).map((x) => x.trim()).filter(Boolean),
				specializations: compSpecs.split(/[,،]+/).map((x) => x.trim()).filter(Boolean),
				projectsSummary: compProjects.trim() || void 0,
				logoURL: compLogoUrl.trim() || void 0,
				coverURL: compCoverUrl.trim() || void 0,
				description: compDesc.trim()
			});
			await api.upsertCompanyDepartment(created.id, null, {
				name: isAr ? "الإدارة التنفيذية" : "Executive Leadership",
				levelOrder: 1,
				roleTitle: "Managing Director",
				managerName: card?.displayName,
				managerUid: user.uid,
				overview: compDesc.trim().slice(0, 300),
				services: compServices.split(/[,،]+/).map((x) => x.trim()).filter(Boolean)
			});
			setCompName("");
			setCompNameAr("");
			setCompHq("");
			setCompBranches("");
			setCompWebsite("");
			setCompEmail("");
			setCompSpecs("");
			setCompProjects("");
			setCompLogoUrl("");
			setCompCoverUrl("");
			setCompDesc("");
			setCreateCompanyOpen(false);
			setActiveCompanyId(created.id);
			setCompanyTab("posts");
			onSelectCompany?.(created.id);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setSavingComp(false);
		}
	}, [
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
		onSelectCompany
	]);
	const saveCompanyEdits = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		if (!activeCompany || !isCompanyOwner) return;
		if (editLogoUrl.trim() && !isSafeImageUrl(editLogoUrl)) {
			setError(isAr ? "رابط الشعار يجب أن يبدأ بـ https://" : "Logo URL must start with https://");
			return;
		}
		if (editCoverUrl.trim() && !isSafeImageUrl(editCoverUrl)) {
			setError(isAr ? "رابط البانر يجب أن يبدأ بـ https://" : "Cover banner URL must start with https://");
			return;
		}
		setSavingEditComp(true);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]));
			const nextServices = editServices.split(/[,،]+/).map((x) => x.trim()).filter(Boolean);
			const nextSpecs = editSpecs.split(/[,،]+/).map((x) => x.trim()).filter(Boolean);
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
				description: editDesc.trim() || activeCompany.description
			});
			setCompanies((prev) => prev.map((c) => c.id === activeCompany.id ? {
				...c,
				name: editName.trim() || c.name,
				nameAr: editNameAr.trim() || void 0,
				industry: editIndustry.trim() || c.industry,
				headquarters: editHq.trim() || void 0,
				branches: editBranches.trim() || void 0,
				website: editWebsite.trim() || void 0,
				contactEmail: editEmail.trim() || void 0,
				services: nextServices,
				specializations: nextSpecs,
				projectsSummary: editProjects.trim() || void 0,
				logoURL: editLogoUrl.trim() || void 0,
				coverURL: editCoverUrl.trim() || void 0,
				description: editDesc.trim() || c.description
			} : c));
			setEditCompanyOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setSavingEditComp(false);
		}
	}, [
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
		isCompanyOwner
	]);
	const handleGenerateCompanyBanner = (0, import_react.useCallback)(async () => {
		if (!activeCompany || !account?.user) return;
		setBannerStatus(null);
		const spec = bannerSpecFor({
			displayName: isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name,
			headline: activeCompany.industry,
			organizationName: activeCompany.headquarters || "INSCO Verified Network",
			sector: activeCompany.industry
		}, language);
		const { renderBannerBlob } = await __vitePreload(async () => {
			const { renderBannerBlob } = await import("./bannerCanvas-Bqe1Sa2p.js").then((n) => n.t);
			return { renderBannerBlob };
		}, __vite__mapDeps([26,2]));
		const blob = await renderBannerBlob(spec);
		if (!blob) {
			setBannerStatus(isAr ? "هذا المتصفح لا يدعم رسم البانر — يمكنك لصق رابط بانر https:// مباشرة." : "This environment cannot render a canvas image — paste an https:// banner URL instead.");
			return;
		}
		const mediaApi = await __vitePreload(() => import("./profileMediaService-Bumc85lt.js").then((n) => n.t), __vite__mapDeps([27,2,11,1,3,28,29]));
		if (mediaApi.isMediaUploadAvailable()) try {
			const file = new File([blob], `company-${activeCompany.id}-banner.jpg`, { type: "image/jpeg" });
			const url = await mediaApi.uploadProfileImage(account.user, "banner", file);
			setEditCoverUrl(url);
			setBannerStatus(isAr ? "تم رفع بانر الشركة — اضغط «حفظ تعديلات الشركة» لتثبيته." : "Company banner uploaded — click Save to apply.");
			return;
		} catch (err) {
			setBannerStatus(err instanceof Error ? err.message : String(err));
			return;
		}
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${activeCompany.name.replace(/[^\w-]+/g, "_")}_banner.jpg`;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
		setBannerStatus(isAr ? "تم تنزيل البانر المصمّم — ارفعه أو الصق رابط https:// في حقل الغلاف." : "Banner downloaded — host it and paste the https:// link in Cover Banner URL.");
	}, [
		account?.user,
		activeCompany,
		isAr,
		language
	]);
	const handleExportCompanyCv = (0, import_react.useCallback)(() => {
		if (!activeCompany) return;
		const html = buildCompanyCvHtml(activeCompany, departments, affiliations, language);
		const blob = new Blob([html], { type: "text/html;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = `${(activeCompany.name || "company").replace(/[^\w\u0600-\u06FF-]+/g, "_")}_corporate_cv.html`;
		document.body.appendChild(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(url), 1e3);
	}, [
		activeCompany,
		affiliations,
		departments,
		language
	]);
	const handlePrintCompanyCv = (0, import_react.useCallback)(() => {
		setCompanyTab("cv");
		if (typeof window !== "undefined" && typeof window.print === "function") setTimeout(() => window.print(), 120);
	}, []);
	const handleCopyCompanyLink = (0, import_react.useCallback)(async () => {
		if (!activeCompany) return;
		const url = `${window.location.origin}${window.location.pathname}#network/companies/${activeCompany.id}`;
		try {
			await navigator.clipboard.writeText(url);
			setCopiedCompanyLink(true);
			setTimeout(() => setCopiedCompanyLink(false), 2e3);
		} catch {}
	}, [activeCompany]);
	const handleCompanyAiAssist = (0, import_react.useCallback)(async () => {
		if (postAiBusy || !activeCompany) return;
		const seed = postBody.trim() || postTitle.trim() || (isAr ? `تحديث مهني ومشاريع ${activeCompany.nameAr || activeCompany.name} في ${activeCompany.industry}` : `Engineering update from ${activeCompany.name} in ${activeCompany.industry}`);
		setPostAiBusy(true);
		setPostNotice(null);
		try {
			const res = await runCommunityAssist({
				action: "draft_from_topic",
				language,
				ndtMethod: postMethod,
				title: postTitle.trim() || void 0,
				body: seed
			});
			if (res.title) setPostTitle(res.title);
			if (res.body) setPostBody(res.body);
			if (res.tags?.length) setPostTags(res.tags.join(", "));
			setPostAiUsed(true);
		} catch (err) {
			setPostNotice(err instanceof Error ? err.message : String(err));
		} finally {
			setPostAiBusy(false);
		}
	}, [
		activeCompany,
		isAr,
		language,
		postAiBusy,
		postBody,
		postMethod,
		postTitle,
		postType
	]);
	const publishCompanyPost = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !card || !activeCompany || !canPublishForCompany) return;
		if (postTitle.trim().length < 3 || postBody.trim().length < 5) return;
		setPublishingPost(true);
		setPostNotice(null);
		const cleanTags = postTags.split(/[,،]+/).map((t) => t.replace(/^#/, "").trim()).filter(Boolean).slice(0, 8);
		const displayOrg = isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name;
		try {
			const created = await (await __vitePreload(() => import("./firestoreClientService-CVM1-C-i.js").then((n) => n.v), __vite__mapDeps([5,2,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,1,3,4]))).createCommunityPost(user, {
				authorName: card.displayName,
				authorHeadline: card.headline,
				authorOrg: displayOrg,
				authorCompanyCode: card.companyCode,
				postType,
				postFormat: "company_update",
				categoryTag: "company_update",
				companyId: activeCompany.id,
				companyName: displayOrg,
				ndtMethod: postMethod,
				title: postTitle.trim(),
				body: postBody.trim(),
				...cleanTags.length > 0 ? { tags: cleanTags } : {},
				...postMediaUrl.trim().startsWith("https://") ? { mediaUrl: postMediaUrl.trim() } : {},
				...postLinkUrl.trim().startsWith("https://") ? { linkUrl: postLinkUrl.trim() } : {},
				...postAiUsed ? { isAiAssisted: true } : {},
				visibility: "public"
			});
			setCompanyPosts((prev) => prev.some((p) => p.id === created.id) ? prev : [created, ...prev]);
			setPostTitle("");
			setPostBody("");
			setPostTags("");
			setPostMediaUrl("");
			setPostLinkUrl("");
			setPostAiUsed(false);
			setPostNotice(isAr ? "تم نشر تحديث الشركة بنجاح." : "Company update published.");
		} catch (err) {
			setPostNotice(err instanceof Error ? err.message : String(err));
		} finally {
			setPublishingPost(false);
		}
	}, [
		account?.user,
		activeCompany,
		canPublishForCompany,
		card,
		isAr,
		postAiUsed,
		postBody,
		postLinkUrl,
		postMediaUrl,
		postMethod,
		postTags,
		postTitle,
		postType
	]);
	const addDepartment = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		if (!activeCompany || deptName.trim().length < 2) return;
		setSavingDept(true);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]));
			const levelPreset = ORG_HIERARCHY_LEVELS.find((l) => l.key === deptRoleKey);
			const roleTitle = deptRoleKey === "custom" && deptCustomRole.trim() ? deptCustomRole.trim() : levelPreset?.en ?? "Department Manager";
			const levelOrder = levelPreset?.levelOrder ?? 3;
			const createdId = await api.upsertCompanyDepartment(activeCompany.id, null, {
				name: deptName.trim(),
				parentDepartmentId: deptParentId || void 0,
				levelOrder,
				roleTitle,
				managerName: deptManagerName.trim() || void 0,
				specialties: deptSpecialties.split(/[,،]+/).map((x) => x.trim()).filter(Boolean),
				services: deptServices.split(/[,،]+/).map((x) => x.trim()).filter(Boolean),
				activeProjects: deptProjects.split(/[,،]+/).map((x) => x.trim()).filter(Boolean),
				overview: deptOverview.trim() || void 0
			});
			setSelectedDeptId(createdId);
			setDeptName("");
			setDeptManagerName("");
			setDeptSpecialties("");
			setDeptServices("");
			setDeptProjects("");
			setDeptOverview("");
			setDeptFormOpen(false);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setSavingDept(false);
		}
	}, [
		activeCompany,
		deptCustomRole,
		deptManagerName,
		deptName,
		deptOverview,
		deptParentId,
		deptProjects,
		deptRoleKey,
		deptServices,
		deptSpecialties
	]);
	const sendAffiliationInvite = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || !activeCompany || !inviteUid) return;
		const member = directory.find((m) => m.uid === inviteUid);
		if (!member) return;
		const dept = departments.find((d) => d.id === inviteDeptId);
		setInviting(true);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]));
			await api.inviteCompanyAffiliation(user, {
				companyId: activeCompany.id,
				companyName: activeCompany.name,
				employeeUid: member.uid,
				employeeName: member.displayName,
				roleTitle: inviteRoleTitle.trim() || "Inspector",
				departmentId: dept?.id,
				departmentName: dept?.name
			});
			await api.createCommunityNotification(user, {
				recipientUid: member.uid,
				actorName: card?.displayName ?? activeCompany.name,
				category: "verification",
				title: isAr ? `دعوة انتماء مؤسسي من ${activeCompany.name}` : `Company affiliation invite from ${activeCompany.name}`,
				body: inviteRoleTitle.trim(),
				linkSection: "companies",
				linkEntryId: activeCompany.id
			});
			setInviteUid("");
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setInviting(false);
		}
	}, [
		account?.user,
		activeCompany,
		card?.displayName,
		departments,
		directory,
		inviteDeptId,
		inviteRoleTitle,
		inviteUid,
		isAr
	]);
	const answerInvite = (0, import_react.useCallback)(async (aff, decision) => {
		if (!uid) return;
		setError(null);
		try {
			await (await __vitePreload(() => import("./networkPlatformService-C53bBr1K.js"), __vite__mapDeps([0,1,2,3,4]))).respondCompanyAffiliation(aff.companyId, uid, decision);
			setMyAffiliations((prev) => prev.map((row) => row.id === aff.id ? {
				...row,
				status: decision
			} : row));
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		}
	}, [uid]);
	const renderTreeNodes = (nodes, depth = 0) => nodes.map((node) => {
		const active = node.department.id === selectedDeptId;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: depth > 0 ? "ms-4 mt-1.5 border-s border-violet-500/30 ps-3" : "mt-1.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setSelectedDeptId(node.department.id),
				"data-testid": `org-node-${node.department.id}`,
				className: `flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-start transition cursor-pointer ${active ? "border-violet-500 bg-violet-500/15" : isLight ? "border-slate-200 bg-slate-50 hover:border-violet-400" : "border-[#232345] bg-[#0b0b18] hover:border-violet-400/50"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded bg-violet-500/20 px-1.5 py-0.5 text-[9px] font-bold text-violet-400",
							children: [
								"L",
								node.department.levelOrder,
								" · ",
								roleLabelForKey(node.department.roleKey, isAr)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `truncate text-xs font-bold ${s.heading}`,
							children: node.department.name
						})]
					}), node.department.managerName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: `mt-0.5 text-[10px] ${s.subtext}`,
						children: [isAr ? "المسؤول: " : "Lead: ", node.department.managerName]
					}) : null]
				}), node.children.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: "h-3.5 w-3.5 shrink-0 text-violet-400",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
					className: "h-3.5 w-3.5 shrink-0 text-slate-500",
					"aria-hidden": "true"
				})]
			}), node.children.length > 0 ? renderTreeNodes(node.children, depth + 1) : null]
		}, node.department.id);
	});
	const pendingMyInvites = myAffiliations.filter((a) => a.status === "invited");
	const activePalette = activeCompany ? bannerPaletteFor(activeCompany.industry) : bannerPaletteFor("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "network-section-companies",
		className: "min-w-0 space-y-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `${s.card} p-3`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: `flex items-center gap-2 text-base font-bold ${s.heading}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
							className: "h-4 w-4 shrink-0 text-violet-400",
							"aria-hidden": "true"
						}), isAr ? "صفحات الشركات، السير المؤسسية، والهياكل التنظيمية" : "Company Pages, Corporate CVs & Org Charts"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-0.5 text-[11px] ${s.subtext}`,
						children: isAr ? "صفحات احترافية للشركات ببانر وشعار، سيرة مؤسسية كاملة (CV)، إمكانية النشر، وهيكل تنظيمي تفاعلي." : "LinkedIn-style company pages with cover banners, logos, full corporate CVs, company publishing, and interactive org charts."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenCompanyPortal,
							className: s.buttonSecondary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
								className: "h-3.5 w-3.5 shrink-0 text-cyan-400",
								"aria-hidden": "true"
							}), isAr ? "بوابة الشركة الرسمية" : "Official INSCO Portal"]
						}), canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setCreateCompanyOpen((v) => !v),
							"data-testid": "network-company-create-toggle",
							className: s.buttonPrimary,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), createCompanyOpen ? isAr ? "إلغاء" : "Cancel" : isAr ? "تسجيل صفحة شركة" : "Create company page"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => uid ? onOpenProfile() : onOpenAccount("signin"),
							className: s.buttonSecondary,
							children: uid ? isAr ? "أكمل بطاقتك لإنشاء شركة" : "Complete profile to add org" : isAr ? "سجّل الدخول لإنشاء شركة" : "Sign in to add company"
						})]
					})]
				})
			}),
			pendingMyInvites.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-affiliation-invites",
				className: "rounded-xl border border-amber-500/40 bg-amber-500/10 p-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-1.5 text-xs font-bold text-amber-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
						className: "h-4 w-4 shrink-0",
						"aria-hidden": "true"
					}), isAr ? `دعوات انتماء وظيفي بانتظار موافقتك (${pendingMyInvites.length})` : `Pending company affiliation invites requiring your explicit consent (${pendingMyInvites.length})`]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 space-y-1.5",
					children: pendingMyInvites.map((inv) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `${s.subCard} flex flex-wrap items-center justify-between gap-2 p-2`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: `text-xs font-bold ${s.heading}`,
								children: inv.companyName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: `text-[10px] ${s.subtext}`,
								children: [inv.roleTitle, inv.departmentName ? ` · ${inv.departmentName}` : ""]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `affiliation-accept-${inv.companyId}`,
								onClick: () => void answerInvite(inv, "accepted"),
								className: "inline-flex items-center gap-1 rounded-md bg-emerald-600 px-2.5 py-1 text-[10px] font-bold text-white cursor-pointer hover:bg-emerald-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "موافقة وانضمام" : "Accept & join"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": `affiliation-decline-${inv.companyId}`,
								onClick: () => void answerInvite(inv, "declined"),
								className: s.buttonSecondary,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
									className: "h-3 w-3 shrink-0",
									"aria-hidden": "true"
								}), isAr ? "رفض" : "Decline"]
							})]
						})]
					}, inv.id))
				})]
			}) : null,
			createCompanyOpen && canWrite ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: createCompany,
				className: `${s.card} space-y-2.5 p-3`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: `text-xs font-bold ${s.heading}`,
						children: isAr ? "إنشاء صفحة شركة / مؤسسة هندسية" : "Create Company / Organization Page"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compName,
								onChange: (e) => setCompName(e.target.value),
								required: true,
								placeholder: isAr ? "اسم الشركة (بالإنجليزية) *" : "Company name (EN) *",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compNameAr,
								onChange: (e) => setCompNameAr(e.target.value),
								placeholder: isAr ? "اسم الشركة (بالعربية)…" : "Company name (AR)…",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compIndustry,
								onChange: (e) => setCompIndustry(e.target.value),
								required: true,
								placeholder: isAr ? "النشاط الهندسي *" : "Industry / Sector *",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compHq,
								onChange: (e) => setCompHq(e.target.value),
								placeholder: isAr ? "المقر الرئيسي (مثال: القاهرة / الجبيل)" : "Headquarters",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compWebsite,
								onChange: (e) => setCompWebsite(e.target.value),
								dir: "ltr",
								placeholder: isAr ? "الموقع الإلكتروني (https://…)" : "Website (https://…)",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compEmail,
								onChange: (e) => setCompEmail(e.target.value),
								dir: "ltr",
								placeholder: isAr ? "بريد التواصل المؤسسي" : "Contact email",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compLogoUrl,
								onChange: (e) => setCompLogoUrl(e.target.value),
								dir: "ltr",
								placeholder: isAr ? "رابط شعار الشركة (https://…)" : "Company logo URL (https://…)",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compCoverUrl,
								onChange: (e) => setCompCoverUrl(e.target.value),
								dir: "ltr",
								placeholder: isAr ? "رابط بانر الغلاف (https://…)" : "Cover banner URL (https://…)",
								className: s.input
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-2 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: compServices,
							onChange: (e) => setCompServices(e.target.value),
							placeholder: isAr ? "الخدمات (RT, UT, PAUT, PWHT…)" : "Services (RT, UT, PAUT, PWHT…)",
							className: s.input
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: compSpecs,
							onChange: (e) => setCompSpecs(e.target.value),
							placeholder: isAr ? "الاعتمادات والتخصصات (ISO 17025, ISO 9001…)" : "Accreditations & specializations…",
							className: s.input
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: compBranches,
						onChange: (e) => setCompBranches(e.target.value),
						placeholder: isAr ? "الفروع ونطاق التغطية الجغرافي…" : "Branches & regional coverage…",
						className: s.input
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: compProjects,
						onChange: (e) => setCompProjects(e.target.value),
						rows: 2,
						placeholder: isAr ? "سجل المشاريع الكبرى (مثال: فحص خطوط الغاز | أرامكو | 2023)" : "Projects track record (e.g. Pipeline NDT | Client | 2023)",
						className: `${s.input} resize-y`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: compDesc,
						onChange: (e) => setCompDesc(e.target.value),
						rows: 3,
						required: true,
						placeholder: isAr ? "نبذة عن القدرات الفنية، المعامل، والاعتمادات…" : "Company overview, capabilities, and accreditations…",
						className: `${s.input} resize-y`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: savingComp,
							className: s.buttonPrimary,
							children: [savingComp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
								className: "h-3.5 w-3.5 shrink-0 animate-spin",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "h-3.5 w-3.5 shrink-0",
								"aria-hidden": "true"
							}), isAr ? "حفظ وإنشاء الصفحة" : "Create company page"]
						})
					})
				]
			}) : null,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-rose-500/40 bg-rose-500/10 p-2 text-xs text-rose-400",
				children: error
			}) : null,
			!serviceReady || loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `${s.card} p-4 text-xs ${s.subtext}`,
				children: loading && serviceReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-4 w-4 shrink-0 animate-spin",
						"aria-hidden": "true"
					}), isAr ? "جارٍ تحميل الشركات والهياكل التنظيمية…" : "Loading companies & org charts…"]
				}) : isAr ? "دليل الشركات والهياكل التنظيمية يعمل مع قاعدة البيانات الحية." : "Companies and org charts require Firestore configuration."
			}) : companies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				"data-testid": "network-companies-empty",
				className: `${s.card} p-6 text-center`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
						className: `mx-auto h-6 w-6 shrink-0 ${s.muted}`,
						"aria-hidden": "true"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-2 text-xs font-bold ${s.heading}`,
						children: isAr ? "لا توجد صفحات شركات منشورة بعد" : "No published company pages yet"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-1 text-[11px] ${s.subtext}`,
						children: isAr ? "أنشئ أول صفحة لشركتك لعرض الغلاف والشعار والـ CV المؤسسي وبناء الهيكل التنظيمي." : "Register the first company page to showcase its banner, logo, corporate CV, posts, and org chart."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: companies.map((comp) => {
						const selected = comp.id === activeCompanyId;
						const palette = bannerPaletteFor(comp.industry);
						const title = isAr && comp.nameAr ? comp.nameAr : comp.name;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setActiveCompanyId(comp.id);
								setSelectedDeptId(null);
								setEditCompanyOpen(false);
								onSelectCompany?.(comp.id);
							},
							"data-testid": `network-company-card-${comp.id}`,
							className: `w-full rounded-xl border p-2.5 text-start transition cursor-pointer ${selected ? "border-violet-500 bg-violet-500/10" : isLight ? "border-slate-200 bg-white hover:border-violet-400" : "border-[#232345] bg-[#0f0f22] hover:border-violet-400/50"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [comp.logoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: comp.logoURL,
									alt: title,
									className: "h-10 w-10 shrink-0 rounded-lg border border-violet-500/30 object-cover"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/30 text-xs font-black",
									style: {
										background: palette.to,
										color: palette.ink
									},
									children: initialsOf(title)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: `truncate text-xs font-bold ${s.heading}`,
												children: title
											}), comp.verificationStatus === "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
												className: "h-4 w-4 shrink-0 text-emerald-400",
												"aria-hidden": "true"
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-0.5 truncate text-[10px] ${s.subtext}`,
											children: comp.industry
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: `mt-1 text-[9px] tabular-nums ${s.muted}`,
											children: [
												comp.headquarters ? `${comp.headquarters} · ` : "",
												comp.followersCount,
												" ",
												isAr ? "متابع" : "followers"
											]
										})
									]
								})]
							})
						}, comp.id);
					})
				}), activeCompany ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "network-company-page",
					className: "min-w-0 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: `overflow-hidden ${s.card}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative max-h-56 w-full overflow-hidden",
								style: { aspectRatio: `${NETWORK_MEDIA_LIMITS.bannerWidth} / ${NETWORK_MEDIA_LIMITS.bannerHeight}` },
								children: [
									activeCompany.coverURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: activeCompany.coverURL,
										alt: isAr ? "بانر الشركة" : "Company cover banner",
										"data-testid": "network-company-banner",
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										"data-testid": "network-company-banner-placeholder",
										className: "flex h-full w-full items-center justify-center",
										style: { background: `linear-gradient(135deg, ${activePalette.from}, ${activePalette.to})` },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-bold tracking-wide",
											style: { color: activePalette.accent },
											children: isAr ? "صفحة شركة على شبكة إنسكو" : "INSCO Engineering Company Page"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" }),
									isCompanyOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setCompanyTab("cv");
											setEditCompanyOpen(true);
										},
										"data-testid": "network-company-edit-toggle",
										className: "absolute end-3 top-3 inline-flex items-center gap-1 rounded-lg border border-white/30 bg-black/55 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm transition cursor-pointer hover:bg-black/75",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, {
											className: "h-3.5 w-3.5 shrink-0",
											"aria-hidden": "true"
										}), isAr ? "تعديل الغلاف والشعار والـ CV" : "Edit banner, logo & CV"]
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "px-4 pb-2 pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col gap-3 md:flex-row md:items-end md:justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "-mt-12 shrink-0 sm:-mt-14",
											children: activeCompany.logoURL ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: activeCompany.logoURL,
												alt: activeCompany.name,
												"data-testid": "network-company-logo",
												className: `h-20 w-20 shrink-0 rounded-2xl border-4 object-cover shadow-xl sm:h-24 sm:w-24 ${isLight ? "border-white bg-white" : "border-[#111128] bg-[#111128]"}`
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												"data-testid": "network-company-logo-placeholder",
												className: `flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 text-xl font-black shadow-xl sm:h-24 sm:w-24 ${isLight ? "border-white" : "border-[#111128]"}`,
												style: {
													background: activePalette.to,
													color: activePalette.ink
												},
												children: initialsOf(isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name)
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 pb-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: `text-lg font-black sm:text-xl ${s.heading}`,
														children: isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `rounded border px-1.5 py-0.5 text-[9px] font-bold ${activeCompany.verificationStatus === "verified" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : "border-amber-500/40 bg-amber-500/10 text-amber-400"}`,
														children: activeCompany.verificationStatus === "verified" ? isAr ? "مؤسسة موثقة" : "Organization Verified" : isAr ? "تحت المراجعة" : "Pending Review"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `mt-0.5 text-xs ${s.subtext}`,
													children: activeCompany.industry
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[10px] ${s.muted}`,
													children: [
														activeCompany.headquarters ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: activeCompany.headquarters }) : null,
														activeCompany.headquarters ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }) : null,
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono tabular-nums",
															children: [
																activeCompany.followersCount,
																" ",
																isAr ? "متابع" : "followers"
															]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono tabular-nums",
															children: [
																confirmedRoster.length,
																" ",
																isAr ? "عضو فريق معتمد" : "team members"
															]
														})
													]
												})
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5 pb-1",
										children: [
											uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => account?.user ? api.toggleFollow(account.user, "company", activeCompany.id, activeCompany.name) : void 0), __vite__mapDeps([0,1,2,3,4]));
												},
												className: isFollowingCompany(activeCompany.id) ? s.buttonSecondary : s.buttonPrimary,
												children: isFollowingCompany(activeCompany.id) ? isAr ? "متابَع" : "Following" : isAr ? "متابعة الشركة" : "Follow"
											}) : null,
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleExportCompanyCv,
												"data-testid": "network-company-export-cv",
												className: s.buttonSecondary,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), isAr ? "تصدير CV الشركة" : "Export Company CV"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handlePrintCompanyCv,
												className: s.buttonSecondary,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), isAr ? "طباعة PDF" : "Print"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => void handleCopyCompanyLink(),
												className: s.buttonSecondary,
												children: [copiedCompanyLink ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
													className: "h-3.5 w-3.5 shrink-0 text-emerald-400",
													"aria-hidden": "true"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), copiedCompanyLink ? isAr ? "تم النسخ" : "Copied" : isAr ? "نسخ الرابط" : "Share"]
											}),
											activeCompany.website ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: activeCompany.website,
												target: "_blank",
												rel: "noopener noreferrer",
												className: s.buttonSecondary,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
													className: "h-3.5 w-3.5 shrink-0 text-sky-400",
													"aria-hidden": "true"
												}), isAr ? "الموقع" : "Website"]
											}) : null
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "tablist",
									"data-testid": "network-company-tabs",
									className: `mt-3 flex min-w-0 flex-wrap gap-1 border-t pt-2 ${s.divider}`,
									children: [
										{
											id: "posts",
											ar: `المنشورات والتحديثات (${companyPosts.length})`,
											en: `Posts & Updates (${companyPosts.length})`
										},
										{
											id: "cv",
											ar: "نبذة والـ CV المؤسسي الكامل",
											en: "About & Full Company CV"
										},
										{
											id: "people",
											ar: `الهيكل التنظيمي والفريق (${departments.length})`,
											en: `Org Chart & People (${departments.length})`
										}
									].map((t) => {
										const active = companyTab === t.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											role: "tab",
											"aria-selected": active,
											"data-testid": `network-company-tab-${t.id}`,
											onClick: () => setCompanyTab(t.id),
											className: `min-w-0 rounded-lg px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${active ? isLight ? "bg-violet-600 text-white" : "bg-violet-500/25 text-violet-200 ring-1 ring-violet-400/50" : `${s.subtext} hover:bg-violet-500/10`}`,
											children: isAr ? t.ar : t.en
										}, t.id);
									})
								})]
							})]
						}),
						companyTab === "posts" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `${s.card} space-y-2 p-3`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
										children: activeCompany.description
									}), activeCompany.services.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex flex-wrap gap-1.5",
										children: activeCompany.services.map((srv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: s.chip,
											children: srv
										}, srv))
									}) : null]
								}),
								canPublishForCompany ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
									onSubmit: publishCompanyPost,
									"data-testid": "network-company-post-composer",
									className: `${s.card} space-y-2.5 p-3`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
												className: `flex items-center gap-1.5 text-xs font-black ${s.heading}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
													className: "h-3.5 w-3.5 shrink-0 text-violet-400",
													"aria-hidden": "true"
												}), isAr ? `نشر تحديث أو مشروع باسم ${activeCompany.nameAr || activeCompany.name}` : `Publish an update as ${activeCompany.name}`]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: postAiBusy,
												onClick: () => void handleCompanyAiAssist(),
												className: "inline-flex items-center gap-1 rounded border border-cyan-500/40 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-400 transition hover:border-cyan-400 cursor-pointer disabled:opacity-50",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
													className: "h-3 w-3 shrink-0",
													"aria-hidden": "true"
												}), postAiBusy ? isAr ? "جارٍ الصياغة…" : "Drafting…" : isAr ? "صياغة بـ AI" : "AI Draft"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2 sm:grid-cols-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: postType,
												onChange: (e) => setPostType(e.target.value),
												"aria-label": isAr ? "نوع تحديث الشركة" : "Company post type",
												className: s.input,
												children: COMPANY_POST_TYPES.map((pt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: pt.id,
													children: isAr ? pt.ar : pt.en
												}, pt.id))
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												value: postMethod,
												onChange: (e) => setPostMethod(e.target.value),
												"aria-label": isAr ? "التخصص الهندسي" : "NDT method",
												className: s.input,
												children: COMPANY_POST_METHODS.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: m,
													children: m
												}, m))
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: postTitle,
											onChange: (e) => setPostTitle(e.target.value),
											required: true,
											minLength: 3,
											maxLength: 180,
											placeholder: isAr ? "عنوان الخبر أو المشروع أو الإعلان…" : "Company update headline…",
											className: s.input
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											value: postBody,
											onChange: (e) => setPostBody(e.target.value),
											rows: 3,
											required: true,
											minLength: 5,
											maxLength: 3e3,
											placeholder: isAr ? "تفاصيل الخبر، المشروع المنجز، أو إعلان الشركة…" : "Share company news, project milestones, or announcements…",
											className: `${s.input} resize-y`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2 sm:grid-cols-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: postTags,
													onChange: (e) => setPostTags(e.target.value),
													placeholder: isAr ? "وسوم: NDT, ISO17025" : "Tags: NDT, ISO17025",
													className: s.input
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: postMediaUrl,
													onChange: (e) => setPostMediaUrl(e.target.value),
													dir: "ltr",
													placeholder: isAr ? "رابط صورة أو فيديو (HTTPS)" : "Image or video URL (HTTPS)",
													className: s.input
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													value: postLinkUrl,
													onChange: (e) => setPostLinkUrl(e.target.value),
													dir: "ltr",
													placeholder: isAr ? "رابط مرجعي (https://…)" : "External URL (https://…)",
													className: s.input
												})
											]
										}),
										postNotice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											role: "status",
											className: "text-[10px] font-bold text-emerald-400",
											children: postNotice
										}) : null,
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex justify-end",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: publishingPost || postTitle.trim().length < 3 || postBody.trim().length < 5,
												className: s.buttonPrimary,
												children: [publishingPost ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
													className: "h-3.5 w-3.5 shrink-0 animate-spin",
													"aria-hidden": "true"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), isAr ? "نشر تحديث الشركة" : "Publish company update"]
											})
										})
									]
								}) : null,
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `${s.card} p-3`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: `text-xs font-black ${s.heading}`,
											children: isAr ? "منشورات الشركة" : "Company Updates"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-mono text-[10px] tabular-nums ${s.muted}`,
											children: companyPosts.length
										})]
									}), postsLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										role: "status",
										className: `mt-2 flex items-center gap-2 text-[10px] ${s.subtext}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
											className: "h-3.5 w-3.5 shrink-0 animate-spin",
											"aria-hidden": "true"
										}), isAr ? "جارٍ تحميل منشورات الشركة…" : "Loading company updates…"]
									}) : companyPosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										"data-testid": "network-company-posts-empty",
										className: `mt-2 text-[11px] ${s.muted}`,
										children: isAr ? "لم تنشر الشركة أي تحديثات بعد. عند النشر ستظهر هنا وفي ساحة الشبكة العامة." : "No company updates published yet. Published posts appear here and in the main feed."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										"data-testid": "network-company-posts",
										className: "mt-2.5 space-y-2.5",
										children: companyPosts.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											"data-testid": "network-company-post",
											className: `${s.subCard} p-3`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: `text-xs font-bold ${s.heading}`,
															children: post.companyName || activeCompany.name
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
															className: `text-[10px] ${s.muted}`,
															children: [
																isAr ? "بقلم: " : "By ",
																onOpenMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => onOpenMember(post.authorUid),
																	className: "font-bold text-violet-400 hover:underline cursor-pointer",
																	children: post.authorName
																}) : post.authorName,
																post.authorHeadline ? ` · ${post.authorHeadline}` : ""
															]
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: s.chip,
															children: post.ndtMethod
														}), post.isAiAssisted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AiGeneratedBadge, {
															language,
															isLight
														}) : null]
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: `mt-2 text-xs font-bold ${s.heading}`,
													children: post.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: `mt-1 text-[11px] leading-relaxed ${s.subtext}`,
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarkdownCanvasRenderer, {
														content: post.body,
														isAr
													})
												}),
												post.mediaUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RichMediaEmbed, {
													url: post.mediaUrl,
													alt: post.title,
													isAr,
													className: "mt-2"
												}) : null,
												post.linkUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: post.linkUrl,
													target: "_blank",
													rel: "noopener noreferrer nofollow",
													className: "mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-violet-400 hover:underline",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
														className: "h-3 w-3 shrink-0",
														"aria-hidden": "true"
													}), post.linkUrl]
												}) : null,
												post.tags && post.tags.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-2 flex flex-wrap gap-1",
													children: post.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: s.chip,
														children: ["#", tag]
													}, tag))
												}) : null
											]
										}, post.id))
									})]
								})
							]
						}) : null,
						companyTab === "cv" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "network-company-cv",
							className: "space-y-3",
							children: [isCompanyOwner && editCompanyOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: saveCompanyEdits,
								"data-testid": "network-company-edit-form",
								className: `${s.card} space-y-2.5 p-3`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: `text-xs font-black ${s.heading}`,
											children: isAr ? "تعديل بيانات الشركة والغلاف والشعار والـ CV" : "Edit Company Profile, Media & Corporate CV"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => void handleGenerateCompanyBanner(),
											"data-testid": "network-company-generate-banner",
											className: s.buttonSecondary,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
												className: "h-3.5 w-3.5 shrink-0 text-violet-400",
												"aria-hidden": "true"
											}), isAr ? "توليد بانر للشركة" : "Generate Company Banner"]
										})]
									}),
									bannerStatus ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "status",
										className: "text-[10px] font-bold text-amber-400",
										children: bannerStatus
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2 sm:grid-cols-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editName,
												onChange: (e) => setEditName(e.target.value),
												required: true,
												placeholder: isAr ? "اسم الشركة (EN)" : "Company name (EN)",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editNameAr,
												onChange: (e) => setEditNameAr(e.target.value),
												placeholder: isAr ? "اسم الشركة (AR)" : "Company name (AR)",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editIndustry,
												onChange: (e) => setEditIndustry(e.target.value),
												required: true,
												placeholder: isAr ? "النشاط" : "Industry",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editHq,
												onChange: (e) => setEditHq(e.target.value),
												placeholder: isAr ? "المقر الرئيسي" : "Headquarters",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editWebsite,
												onChange: (e) => setEditWebsite(e.target.value),
												dir: "ltr",
												placeholder: isAr ? "الموقع الإلكتروني" : "Website URL",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editEmail,
												onChange: (e) => setEditEmail(e.target.value),
												dir: "ltr",
												placeholder: isAr ? "البريد المؤسسي" : "Contact email",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editLogoUrl,
												onChange: (e) => setEditLogoUrl(e.target.value),
												dir: "ltr",
												placeholder: isAr ? "رابط الشعار (https://…)" : "Logo URL (https://…)",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: editCoverUrl,
												onChange: (e) => setEditCoverUrl(e.target.value),
												dir: "ltr",
												placeholder: isAr ? "رابط بانر الغلاف (https://…)" : "Cover Banner URL (https://…)",
												className: s.input
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-2 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: editServices,
											onChange: (e) => setEditServices(e.target.value),
											placeholder: isAr ? "الخدمات مفصولة بفاصلة…" : "Services comma-separated…",
											className: s.input
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: editSpecs,
											onChange: (e) => setEditSpecs(e.target.value),
											placeholder: isAr ? "الاعتمادات والتخصصات…" : "Accreditations & specializations…",
											className: s.input
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: editBranches,
										onChange: (e) => setEditBranches(e.target.value),
										placeholder: isAr ? "الفروع ونطاق التغطية…" : "Branches & regional coverage…",
										className: s.input
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: editProjects,
										onChange: (e) => setEditProjects(e.target.value),
										rows: 3,
										placeholder: isAr ? "المشاريع (سطر لكل مشروع: المشروع | العميل | الفترة | الموقع | النطاق)" : "Projects (one per line: Project | Client | Period | Location | Scope)",
										className: `${s.input} resize-y`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: editDesc,
										onChange: (e) => setEditDesc(e.target.value),
										rows: 3,
										required: true,
										placeholder: isAr ? "الوصف المؤسسي الكامل…" : "Full corporate overview…",
										className: `${s.input} resize-y`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap justify-end gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setEditCompanyOpen(false),
											className: s.buttonSecondary,
											children: isAr ? "إلغاء" : "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "submit",
											disabled: savingEditComp,
											className: s.buttonPrimary,
											children: [savingEditComp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
												className: "h-3.5 w-3.5 shrink-0 animate-spin",
												"aria-hidden": "true"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
												className: "h-3.5 w-3.5 shrink-0",
												"aria-hidden": "true"
											}), isAr ? "حفظ تعديلات الشركة" : "Save company changes"]
										})]
									})
								]
							}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.card} space-y-4 p-4 sm:p-5`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-start justify-between gap-2 border-b pb-3 border-violet-500/20",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: `flex items-center gap-1.5 text-sm font-black ${s.heading}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
												className: "h-4 w-4 shrink-0 text-violet-400",
												"aria-hidden": "true"
											}), isAr ? "الملف والسيرة المؤسسية الكاملة (Company CV)" : "Full Corporate Profile & Capabilities CV"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-0.5 text-[11px] ${s.subtext}`,
											children: [
												activeCompany.name,
												activeCompany.nameAr,
												activeCompany.industry,
												activeCompany.headquarters
											].filter(Boolean).join(" · ")
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-1.5",
											children: [isCompanyOwner && !editCompanyOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setEditCompanyOpen(true),
												className: s.buttonSecondary,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), isAr ? "تعديل الـ CV والوسائط" : "Edit CV & media"]
											}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: handleExportCompanyCv,
												className: s.buttonPrimary,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), isAr ? "تنزيل CV الشركة" : "Download Company CV"]
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: `${s.subCard} p-3`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: `text-[11px] font-black text-violet-400`,
											children: isAr ? "نبذة عن المؤسسة ونطاق العمل" : "Corporate Overview"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `mt-1 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
											children: activeCompany.description
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `${s.subCard} space-y-1.5 p-3`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: `text-[11px] font-black ${s.heading}`,
													children: isAr ? "المقر والفروع والتواصل" : "Headquarters, Branches & Contact"
												}),
												activeCompany.headquarters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `flex items-center gap-1.5 text-[11px] ${s.subtext}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
														className: "h-3.5 w-3.5 shrink-0 text-violet-400",
														"aria-hidden": "true"
													}), activeCompany.headquarters]
												}) : null,
												activeCompany.branches ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `text-[11px] ${s.subtext}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isAr ? "الفروع: " : "Branches: " }), activeCompany.branches]
												}) : null,
												activeCompany.contactEmail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `flex items-center gap-1.5 text-[11px] ${s.subtext}`,
													dir: "ltr",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
														className: "h-3.5 w-3.5 shrink-0 text-sky-400",
														"aria-hidden": "true"
													}), activeCompany.contactEmail]
												}) : null,
												activeCompany.website ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: activeCompany.website,
													target: "_blank",
													rel: "noopener noreferrer",
													className: "inline-flex items-center gap-1 text-[11px] font-bold text-violet-400 hover:underline",
													dir: "ltr",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
														className: "h-3.5 w-3.5 shrink-0",
														"aria-hidden": "true"
													}), activeCompany.website]
												}) : null
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `${s.subCard} space-y-2 p-3`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
													className: `text-[11px] font-black ${s.heading}`,
													children: isAr ? "الخدمات والاعتمادات الفنية" : "Core Services & Accreditations"
												}),
												activeCompany.services.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1",
													children: activeCompany.services.map((srv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: s.chip,
														children: srv
													}, srv))
												}) : null,
												activeCompany.specializations && activeCompany.specializations.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "flex flex-wrap gap-1",
													children: activeCompany.specializations.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400",
														children: sp
													}, sp))
												}) : null
											]
										})]
									}),
									companyProjectEntries.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
											className: `text-xs font-black ${s.heading}`,
											children: isAr ? "سجل المشاريع الكبرى والخبرة المؤسسية" : "Corporate Projects Track Record"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "space-y-2 border-s-2 border-violet-500/30 ps-3",
											children: companyProjectEntries.map((proj, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `${s.subCard} p-3`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-xs font-bold ${s.heading}`,
														children: proj.title
													}),
													[
														proj.subtitle,
														proj.period,
														proj.location
													].filter(Boolean).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `mt-0.5 text-[11px] ${s.subtext}`,
														children: [
															proj.subtitle,
															proj.period,
															proj.location
														].filter(Boolean).join(" · ")
													}) : null,
													proj.details ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `mt-1 whitespace-pre-wrap text-[11px] ${s.subtext}`,
														children: proj.details
													}) : null
												]
											}, `${proj.title}-${idx}`))
										})]
									}) : null,
									departments.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
												className: `text-xs font-black ${s.heading}`,
												children: isAr ? "ملخص الأقسام والقيادات" : "Departments & Leadership Summary"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setCompanyTab("people"),
												className: "text-[10px] font-bold text-violet-400 hover:underline cursor-pointer",
												children: isAr ? "عرض الشجرة التنظيمية كاملة" : "Open full org chart"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3",
											children: departments.map((dept) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `${s.subCard} p-2.5`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-[10px] font-bold text-violet-400",
														children: [
															"L",
															dept.levelOrder,
															" · ",
															dept.roleTitle
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-xs font-bold ${s.heading}`,
														children: dept.name
													}),
													dept.managerName ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-[10px] ${s.subtext}`,
														children: dept.managerName
													}) : null
												]
											}, dept.id))
										})]
									}) : null
								]
							})]
						}) : null,
						companyTab === "people" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.card} p-3`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GitBranch, {
												className: "h-4 w-4 shrink-0 text-violet-400",
												"aria-hidden": "true"
											}), isAr ? "الهيكل التنظيمي والأقسام التفاعلي" : "Interactive Org Chart & Departments"]
										}), isCompanyOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setDeptFormOpen((v) => !v),
											"data-testid": "network-org-add-dept",
											className: s.buttonSecondary,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
												className: "h-3.5 w-3.5 shrink-0",
												"aria-hidden": "true"
											}), isAr ? "إضافة قسم / وحدة" : "Add department"]
										}) : null]
									}),
									isCompanyOwner && deptFormOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: addDepartment,
										className: `${s.subCard} mt-2.5 space-y-2 p-2.5`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-2 sm:grid-cols-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: deptName,
														onChange: (e) => setDeptName(e.target.value),
														required: true,
														placeholder: isAr ? "اسم القسم (مثال: قسم فحص PAUT)" : "Department name (e.g. PAUT Operations)",
														className: s.input
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
														value: deptRoleKey,
														onChange: (e) => setDeptRoleKey(e.target.value),
														className: s.input,
														"aria-label": isAr ? "المستوى الوظيفي" : "Hierarchy level",
														children: ORG_HIERARCHY_LEVELS.map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
															value: lvl.key,
															children: [
																"L",
																lvl.levelOrder,
																" — ",
																isAr ? lvl.ar : lvl.en
															]
														}, lvl.key))
													}),
													deptRoleKey === "custom" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: deptCustomRole,
														onChange: (e) => setDeptCustomRole(e.target.value),
														placeholder: isAr ? "اسم المستوى المخصص…" : "Custom role title…",
														className: s.input
													}) : null,
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														value: deptParentId,
														onChange: (e) => setDeptParentId(e.target.value),
														className: s.input,
														"aria-label": isAr ? "يتبع لقسم" : "Reports to parent department",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "",
															children: isAr ? "مستوى رئيسي (جذر الهيكل)" : "Top level (root)"
														}), departments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
															value: d.id,
															children: [
																d.name,
																" (",
																d.roleTitle,
																")"
															]
														}, d.id))]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: deptManagerName,
														onChange: (e) => setDeptManagerName(e.target.value),
														placeholder: isAr ? "اسم مدير القسم / القائد…" : "Department manager name…",
														className: s.input
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid gap-2 sm:grid-cols-3",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: deptSpecialties,
														onChange: (e) => setDeptSpecialties(e.target.value),
														placeholder: isAr ? "تخصصات القسم…" : "Specialties…",
														className: s.input
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: deptServices,
														onChange: (e) => setDeptServices(e.target.value),
														placeholder: isAr ? "الخدمات المقدمة…" : "Services…",
														className: s.input
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														value: deptProjects,
														onChange: (e) => setDeptProjects(e.target.value),
														placeholder: isAr ? "المشاريع النشطة…" : "Active projects…",
														className: s.input
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
												value: deptOverview,
												onChange: (e) => setDeptOverview(e.target.value),
												rows: 2,
												placeholder: isAr ? "ملخص مهام القسم…" : "Department scope & responsibilities…",
												className: `${s.input} resize-none`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex justify-end",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "submit",
													disabled: savingDept,
													className: s.buttonPrimary,
													children: [savingDept ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
														className: "h-3.5 w-3.5 shrink-0 animate-spin",
														"aria-hidden": "true"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
														className: "h-3.5 w-3.5 shrink-0",
														"aria-hidden": "true"
													}), isAr ? "حفظ القسم" : "Save department"]
												})
											})
										]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 grid gap-3 md:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: orgTree.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: `text-[11px] ${s.subtext}`,
											children: isAr ? "لم تُضف أقسام بعد في هذه الشركة." : "No departments added yet."
										}) : renderTreeNodes(orgTree) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: selectedDept ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											"data-testid": "network-dept-detail",
											className: `${s.subCard} space-y-2 p-3`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[10px] font-bold text-violet-400",
														children: [
															"L",
															selectedDept.levelOrder,
															" · ",
															selectedDept.roleTitle
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
														className: `text-sm font-bold ${s.heading}`,
														children: selectedDept.name
													})] }), isCompanyOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															__vitePreload(() => import("./networkPlatformService-C53bBr1K.js").then((api) => api.deleteCompanyDepartment(activeCompany.id, selectedDept.id)), __vite__mapDeps([0,1,2,3,4]));
															setSelectedDeptId(null);
														},
														title: isAr ? "حذف القسم" : "Delete department",
														className: "rounded border border-rose-500/40 p-1 text-rose-400 hover:bg-rose-500/10 cursor-pointer",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
															className: "h-3 w-3 shrink-0",
															"aria-hidden": "true"
														})
													}) : null]
												}),
												selectedDept.managerName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `text-[11px] ${s.subtext}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
														className: s.heading,
														children: isAr ? "المسؤول: " : "Manager: "
													}), selectedDept.managerName]
												}) : null,
												selectedDept.overview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[11px] leading-relaxed ${s.subtext}`,
													children: selectedDept.overview
												}) : null,
												selectedDept.specialties && selectedDept.specialties.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[10px] font-bold ${s.heading}`,
													children: isAr ? "التخصصات" : "Specialties"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 flex flex-wrap gap-1",
													children: selectedDept.specialties.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: s.chip,
														children: sp
													}, sp))
												})] }) : null,
												selectedDept.services && selectedDept.services.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[10px] font-bold ${s.heading}`,
													children: isAr ? "الخدمات" : "Services"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 flex flex-wrap gap-1",
													children: selectedDept.services.map((sv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: s.chip,
														children: sv
													}, sv))
												})] }) : null,
												selectedDept.activeProjects && selectedDept.activeProjects.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[10px] font-bold ${s.heading}`,
													children: isAr ? "المشاريع النشطة" : "Active Projects"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 flex flex-wrap gap-1",
													children: selectedDept.activeProjects.map((pr) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: s.chip,
														children: pr
													}, pr))
												})] }) : null,
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `text-[10px] font-bold ${s.heading}`,
													children: isAr ? "أعضاء القسم المؤكّدون" : "Confirmed Department Team"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-1 space-y-1",
													children: affiliations.filter((a) => a.status === "accepted" && (!a.departmentId || a.departmentId === selectedDept.id)).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: `text-[10px] ${s.muted}`,
														children: isAr ? "لا يوجد موظفون معتمدون بعد في هذا القسم." : "No accepted employees in this unit yet."
													}) : affiliations.filter((a) => a.status === "accepted" && (!a.departmentId || a.departmentId === selectedDept.id)).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between text-[10px]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: s.heading,
															children: a.employeeName
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: s.subtext,
															children: a.roleTitle
														})]
													}, a.id))
												})] })
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `${s.subCard} p-4 text-center text-[11px] ${s.subtext}`,
											children: isAr ? "اختر أي وحدة في الشجرة لعرض بياناتها ومشاريعها وفريقها." : "Select any node in the org chart to view its scope, projects, and team."
										}) })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `${s.card} p-3`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
										className: `flex items-center gap-1.5 text-xs font-bold ${s.heading}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
											className: "h-4 w-4 shrink-0 text-violet-400",
											"aria-hidden": "true"
										}), isAr ? "فريق الشركة ودعوات الانتماء الرسمي" : "Company Roster & Employee Affiliation Consent"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `mt-0.5 text-[10px] ${s.subtext}`,
										children: isAr ? "لا يُربط أي مهندس بملف شركة بدون موافقته المباشرة على الدعوة." : "Members only appear on a company roster after explicitly accepting an employer invitation."
									}),
									isCompanyOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: sendAffiliationInvite,
										className: "mt-2.5 grid gap-2 sm:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: inviteUid,
												onChange: (e) => setInviteUid(e.target.value),
												required: true,
												className: s.input,
												"aria-label": isAr ? "اختر مهندساً لدعوته" : "Select member to invite",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: isAr ? "اختر مهندساً من الشبكة…" : "Pick a member…"
												}), directory.filter((m) => m.uid !== uid).map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: m.uid,
													children: [
														m.displayName,
														" (",
														m.headline || m.organizationName,
														")"
													]
												}, m.uid))]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: inviteDeptId,
												onChange: (e) => setInviteDeptId(e.target.value),
												className: s.input,
												"aria-label": isAr ? "القسم" : "Department",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: isAr ? "القسم (اختياري)" : "Department (optional)"
												}), departments.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: d.id,
													children: d.name
												}, d.id))]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												value: inviteRoleTitle,
												onChange: (e) => setInviteRoleTitle(e.target.value),
												placeholder: isAr ? "المسمى الوظيفي" : "Role title",
												className: s.input
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "submit",
												disabled: inviting || !inviteUid,
												className: s.buttonPrimary,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
													className: "h-3.5 w-3.5 shrink-0",
													"aria-hidden": "true"
												}), isAr ? "إرسال دعوة موافقة" : "Send invite"]
											})
										]
									}) : null,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2.5 grid gap-2 sm:grid-cols-2",
										children: affiliations.map((aff) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `${s.subCard} flex items-center justify-between gap-2 p-2`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [onOpenMember ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => onOpenMember(aff.employeeUid),
													className: `truncate text-xs font-bold hover:text-violet-400 hover:underline cursor-pointer ${s.heading}`,
													children: aff.employeeName
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `truncate text-xs font-bold ${s.heading}`,
													children: aff.employeeName
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: `truncate text-[10px] ${s.subtext}`,
													children: [aff.roleTitle, aff.departmentName ? ` · ${aff.departmentName}` : ""]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-bold ${aff.status === "accepted" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : aff.status === "invited" ? "border-amber-500/40 bg-amber-500/10 text-amber-400" : "border-slate-500/40 bg-slate-500/10 text-slate-400"}`,
												children: aff.status === "accepted" ? isAr ? "موافق وعضو" : "Accepted" : aff.status === "invited" ? isAr ? "بانتظار الموافقة" : "Invited" : aff.status === "declined" ? isAr ? "مرفوضة" : "Declined" : isAr ? "مُزال" : "Removed"
											})]
										}, aff.id))
									})
								]
							})]
						}) : null
					]
				}) : null]
			})
		]
	});
};
//#endregion
export { NetworkCompaniesSection, NetworkCompaniesSection as default };
