const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/networkPlatformService-6LsXco14.js","assets/index.esm-T7XjjJ2p.js","assets/rolldown-runtime-oLLnCvco.js","assets/config-DD0nZkwK.js","assets/types-BIkT06ZC.js","assets/firestoreClientService-vF8UbnSh.js","assets/index-CMoazI1e.js","assets/jsx-runtime-CJAQq89J.js","assets/createLucideIcon-Cyy1bEkm.js","assets/shield-check-BseoenC-.js","assets/publicUrl-Caz80cHM.js","assets/staticPages-uuoHXphr.js","assets/preload-helper-B6u0oZm0.js","assets/index-DZyBtXxz.css"])))=>i.map(i=>d[i]);
import { a as __toESM } from "./rolldown-runtime-oLLnCvco.js";
import { n as require_react, t as require_jsx_runtime } from "./jsx-runtime-CJAQq89J.js";
import { t as BadgeCheck } from "./badge-check-7HegoM0z.js";
import { t as GitBranch } from "./git-branch-C1EFumaC.js";
import { t as LoaderCircle } from "./loader-circle-BuW2oL63.js";
import { t as Plus } from "./plus-CZjdWV3u.js";
import { t as UserCheck } from "./user-check-D3m-wSgB.js";
import { t as __vitePreload } from "./preload-helper-B6u0oZm0.js";
import { An as Check, Dn as ChevronRight, Et as UserPlus, Mn as Building2, V as useTheme, bt as X, dn as Globe, kn as ChevronDown, kt as Trash2, rn as MapPin, wt as Users, z as useOptionalSiteAccount } from "./index-CMoazI1e.js";
import { c as buildOrgTree, i as ORG_HIERARCHY_LEVELS, p as roleLabelForKey } from "./networkTaxonomy-BXrpruOe.js";
import { i as networkSurface } from "./NetworkPortal-DVygO707.js";
//#region src/components/network/NetworkCompaniesSection.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var NetworkCompaniesSection = ({ language, selectedCompanyId, onOpenAccount, onOpenProfile, onOpenCompanyPortal, onSelectCompany }) => {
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
	const [departments, setDepartments] = (0, import_react.useState)([]);
	const [affiliations, setAffiliations] = (0, import_react.useState)([]);
	const [selectedDeptId, setSelectedDeptId] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [error, setError] = (0, import_react.useState)(null);
	const [createCompanyOpen, setCreateCompanyOpen] = (0, import_react.useState)(false);
	const [compName, setCompName] = (0, import_react.useState)("");
	const [compNameAr, setCompNameAr] = (0, import_react.useState)("");
	const [compIndustry, setCompIndustry] = (0, import_react.useState)("NDT & Engineering Inspection");
	const [compHq, setCompHq] = (0, import_react.useState)("");
	const [compServices, setCompServices] = (0, import_react.useState)("RT, UT, PAUT, MT, PT, PWHT");
	const [compDesc, setCompDesc] = (0, import_react.useState)("");
	const [savingComp, setSavingComp] = (0, import_react.useState)(false);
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
		__vitePreload(() => import("./networkPlatformService-6LsXco14.js").then((api) => {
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
		__vitePreload(() => import("./firestoreClientService-vF8UbnSh.js").then((n) => n.g).then((api) => {
			if (!active) return;
			unsubs.push(api.subscribeCommunityWorkspaces(false, (list) => {
				if (active) setDirectory(list);
			}, () => {}));
			if (uid) unsubs.push(api.subscribeMyCommunityWorkspace(uid, (next) => {
				if (active) setCard(next);
			}, () => {}));
		}), __vite__mapDeps([5,2,6,7,8,9,10,11,12,13,1,3,4]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [serviceReady, uid]);
	(0, import_react.useEffect)(() => {
		if (!serviceReady || !uid || companies.length === 0) return;
		let active = true;
		__vitePreload(() => import("./networkPlatformService-6LsXco14.js").then(async (api) => {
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
			return;
		}
		let active = true;
		const unsubs = [];
		__vitePreload(() => import("./networkPlatformService-6LsXco14.js").then((api) => {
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
		}), __vite__mapDeps([0,1,2,3,4]));
		return () => {
			active = false;
			unsubs.forEach((u) => u());
		};
	}, [activeCompanyId, serviceReady]);
	const activeCompany = (0, import_react.useMemo)(() => companies.find((c) => c.id === activeCompanyId) ?? null, [activeCompanyId, companies]);
	const isCompanyOwner = Boolean(uid && activeCompany && activeCompany.ownerUid === uid);
	const canWrite = Boolean(uid && verified && card);
	const orgTree = (0, import_react.useMemo)(() => buildOrgTree(departments), [departments]);
	const selectedDept = (0, import_react.useMemo)(() => departments.find((d) => d.id === selectedDeptId) ?? null, [departments, selectedDeptId]);
	const isFollowingCompany = (0, import_react.useCallback)((companyId) => follows.some((f) => f.targetType === "company" && f.targetId === companyId), [follows]);
	const createCompany = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		const user = account?.user;
		if (!user || compName.trim().length < 2 || compDesc.trim().length < 5) return;
		setSavingComp(true);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-6LsXco14.js"), __vite__mapDeps([0,1,2,3,4]));
			const created = await api.createCommunityCompany(user, {
				name: compName.trim(),
				nameAr: compNameAr.trim() || void 0,
				industry: compIndustry.trim() || "NDT & Quality Engineering",
				headquarters: compHq.trim() || void 0,
				services: compServices.split(/[,،]+/).map((x) => x.trim()).filter(Boolean),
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
			setCompDesc("");
			setCreateCompanyOpen(false);
			setActiveCompanyId(created.id);
			onSelectCompany?.(created.id);
		} catch (err) {
			setError(err instanceof Error ? err.message : String(err));
		} finally {
			setSavingComp(false);
		}
	}, [
		account?.user,
		card?.displayName,
		compDesc,
		compHq,
		compIndustry,
		compName,
		compNameAr,
		compServices,
		isAr,
		onSelectCompany
	]);
	const addDepartment = (0, import_react.useCallback)(async (e) => {
		e.preventDefault();
		if (!activeCompany || deptName.trim().length < 2) return;
		setSavingDept(true);
		setError(null);
		try {
			const api = await __vitePreload(() => import("./networkPlatformService-6LsXco14.js"), __vite__mapDeps([0,1,2,3,4]));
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
			const api = await __vitePreload(() => import("./networkPlatformService-6LsXco14.js"), __vite__mapDeps([0,1,2,3,4]));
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
			await (await __vitePreload(() => import("./networkPlatformService-6LsXco14.js"), __vite__mapDeps([0,1,2,3,4]))).respondCompanyAffiliation(aff.companyId, uid, decision);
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
						}), isAr ? "الشركات والهياكل التنظيمية التفاعلية" : "Companies & Interactive Org Charts"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: `mt-0.5 text-[11px] ${s.subtext}`,
						children: isAr ? "صفحات الشركات الهندسية، الهيكل الإداري والفني لكل قسم، وانضمام الموظفين بموافقتهم الصريحة." : "Engineering company profiles, interactive multi-level department trees, and explicit employee affiliation consent."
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
								placeholder: isAr ? "اسم الشركة (بالإنجليزية)…" : "Company name (EN)…",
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
								placeholder: isAr ? "النشاط الهندسي" : "Industry / Sector",
								className: s.input
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: compHq,
								onChange: (e) => setCompHq(e.target.value),
								placeholder: isAr ? "المقر الرئيسي (مثال: القاهرة / الجبيل)" : "Headquarters",
								className: s.input
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: compServices,
						onChange: (e) => setCompServices(e.target.value),
						placeholder: isAr ? "الخدمات (RT, UT, PAUT, PWHT…)" : "Services (RT, UT, PAUT, PWHT…)",
						className: s.input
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
						children: isAr ? "أنشئ أول صفحة لشركتك لبناء الهيكل الإداري والفني ودعوة المهندسين." : "Register the first company page to build its interactive org chart and invite verified engineers."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid min-w-0 gap-3 lg:grid-cols-[minmax(0,270px)_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2",
					children: companies.map((comp) => {
						const selected = comp.id === activeCompanyId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setActiveCompanyId(comp.id);
								setSelectedDeptId(null);
								onSelectCompany?.(comp.id);
							},
							"data-testid": `network-company-card-${comp.id}`,
							className: `w-full rounded-xl border p-2.5 text-start transition cursor-pointer ${selected ? "border-violet-500 bg-violet-500/10" : isLight ? "border-slate-200 bg-white hover:border-violet-400" : "border-[#232345] bg-[#0f0f22] hover:border-violet-400/50"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: `text-xs font-bold ${s.heading}`,
										children: isAr && comp.nameAr ? comp.nameAr : comp.name
									}), comp.verificationStatus === "verified" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
										className: "h-4 w-4 shrink-0 text-emerald-400",
										"aria-hidden": "true"
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-0.5 text-[10px] ${s.subtext}`,
									children: comp.industry
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 flex flex-wrap items-center gap-1",
									children: [comp.headquarters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: s.chip,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
											className: "me-0.5 inline h-2.5 w-2.5 shrink-0",
											"aria-hidden": "true"
										}), comp.headquarters]
									}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: s.chip,
										children: [
											comp.followersCount,
											" ",
											isAr ? "متابع" : "followers"
										]
									})]
								})
							]
						}, comp.id);
					})
				}), activeCompany ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `${s.card} p-3`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: `text-base font-bold ${s.heading}`,
											children: isAr && activeCompany.nameAr ? activeCompany.nameAr : activeCompany.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `rounded border px-1.5 py-0.5 text-[9px] font-bold ${activeCompany.verificationStatus === "verified" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : "border-amber-500/40 bg-amber-500/10 text-amber-400"}`,
											children: activeCompany.verificationStatus === "verified" ? isAr ? "مؤسسة موثقة" : "Organization Verified" : isAr ? "تحت المراجعة" : "Pending Review"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: `mt-0.5 text-[11px] ${s.subtext}`,
										children: activeCompany.industry
									})] }), uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											__vitePreload(() => import("./networkPlatformService-6LsXco14.js").then((api) => account?.user ? api.toggleFollow(account.user, "company", activeCompany.id, activeCompany.name) : void 0), __vite__mapDeps([0,1,2,3,4]));
										},
										className: isFollowingCompany(activeCompany.id) ? s.buttonSecondary : s.buttonPrimary,
										children: isFollowingCompany(activeCompany.id) ? isAr ? "متابَع" : "Following" : isAr ? "متابعة الشركة" : "Follow company"
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-2 whitespace-pre-wrap text-xs leading-relaxed ${s.subtext}`,
									children: activeCompany.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex flex-wrap gap-1.5",
									children: [activeCompany.services.map((srv) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: s.chip,
										children: srv
									}, srv)), activeCompany.website ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: activeCompany.website,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 text-[10px] font-bold text-violet-400 hover:underline",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										}), activeCompany.website]
									}) : null]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
														__vitePreload(() => import("./networkPlatformService-6LsXco14.js").then((api) => api.deleteCompanyDepartment(activeCompany.id, selectedDept.id)), __vite__mapDeps([0,1,2,3,4]));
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
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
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
						})
					]
				}) : null]
			})
		]
	});
};
//#endregion
export { NetworkCompaniesSection, NetworkCompaniesSection as default };
