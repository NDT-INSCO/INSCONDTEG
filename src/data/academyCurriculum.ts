import { EngineeringDiscipline } from '../types';
import { conventionalNdtDiscipline } from './curriculum/disciplines/conventionalNdt';
import { ndtAdvancedLevels } from './curriculum/levels/ndtAdvancedLevels';
import { weldingLevels } from './curriculum/levels/weldingLevels';
import { pwhtLevels } from './curriculum/levels/pwhtLevels';
import { apiLevels } from './curriculum/levels/apiLevels';
import { coatingLevels } from './curriculum/levels/coatingLevels';
import { qaqcLevels } from './curriculum/levels/qaqcLevels';
import { assetIntegrityLevels } from './curriculum/levels/assetIntegrityLevels';
import { applySpecialtyTeachingExpansion } from './curriculum/enrichment/specialtyTeachingExpansion';

const BASE_ENGINEERING_DISCIPLINES: EngineeringDiscipline[] = [
  conventionalNdtDiscipline,
  {
    id: 'ndt_advanced',
    titleAr: 'الفحص المتقدم (Advanced NDT)',
    titleEn: 'Advanced NDT (ET, PAUT, TOFD, AE, LT)',
    category: 'ndt_advanced',
    badgeColor: 'cyan',
    overviewAr: 'تقنيات الفحص المتقدمة التي تعتمد على إشارات إلكترونية ومعالجة رقمية (PAUT/TFM، TOFD، ET/PEC، AE، LT، و IRT/LRUT).',
    overviewEn: 'Advanced inspection techniques relying on electronic arrays, diffraction, electromagnetic induction, and multi-channel digital evaluation.',
    keyTechniques: ['PAUT / TFM', 'TOFD', 'ET / PEC', 'AE', 'LT / IRT'],
    globalAccreditations: ['ASNT SNT-TC-1A', 'ISO 9712', 'PCN PAUT/TOFD'],
    targetIndustries: ['Power Generation', 'Oil & Gas', 'Aerospace', 'Offshore'],
    levels: ndtAdvancedLevels,
  },
  {
    id: 'welding_inspection',
    titleAr: 'فحص وهندسة اللحام (Welding Inspection)',
    titleEn: 'Welding Inspection & Engineering',
    category: 'welding',
    badgeColor: 'orange',
    overviewAr: 'فحص عمليات اللحام وتأهيل WPS/PQR، ميتالورجيا قابلية اللحام CEV/Pcm، وتصميم الوصلات غير المتماثلة وتحقيقات التشققات.',
    overviewEn: 'Welding inspection, WPS/PQR qualification, CEV/Pcm weldability metallurgy, DMW/cladding engineering, and fracture forensics.',
    keyTechniques: ['VT Weld', 'WPS / PQR', 'CEV / FN', 'DMW / Overlay'],
    globalAccreditations: ['AWS CWI / SCWI', 'CSWIP 3.1 / 3.2', 'IIW IWE'],
    targetIndustries: ['Construction', 'Pipelines', 'Pressure Vessels', 'Shipbuilding'],
    levels: weldingLevels,
  },
  {
    id: 'pwht_metallurgy',
    titleAr: 'المعالجة الحرارية وعلم المعادن (PWHT/Metallurgy)',
    titleEn: 'PWHT & Applied Metallurgy',
    category: 'pwht',
    badgeColor: 'red',
    overviewAr: 'المعالجة الحرارية بعد اللحام، تصميم النطاقات الحرارية WRC-452، فحص الصلادة والـ PMI والنسخ الميتالوجرافي، وبدائل Temper Bead.',
    overviewEn: 'Post-weld heat treatment, AWS D10.10 / WRC-452 thermal band design, field replication & PMI, temper bead exemptions, and embrittlement control.',
    keyTechniques: ['PWHT', 'WRC-452', 'Hardness / PMI', 'Temper Bead'],
    globalAccreditations: ['ASNT / Industry PWHT L1-L3', 'API RP 934 / NBIC'],
    targetIndustries: ['Refineries', 'Power Plants', 'Petrochemicals'],
    levels: pwhtLevels,
  },
  {
    id: 'api_inspection',
    titleAr: 'فحص API والمعدات الثابتة والأنابيب',
    titleEn: 'API Static Equipment, Piping & RBI Inspection',
    category: 'api',
    badgeColor: 'emerald',
    overviewAr: 'فحص وتقييم المعدات والأنابيب والخزانات وفق API 510/570/653، تشخيص آليات التلف API 571، تقييم FFS، وإدارة مخاطر API 581/584.',
    overviewEn: 'In-service vessel, piping, and tank integrity per API 510/570/653, API 571 damage mechanisms, FFS PCC-2 repairs, and API 581/584 RBI/IOW programs.',
    keyTechniques: ['API 510', 'API 570', 'API 653', 'RBI / NII'],
    globalAccreditations: ['API 510', 'API 570', 'API 653', 'API 580'],
    targetIndustries: ['Refineries', 'Chemical Plants', 'Tank Farms'],
    levels: apiLevels,
  },
  {
    id: 'coating_corrosion',
    titleAr: 'الدهانات والتآكل والحماية الكاثودية (Coating/Corrosion)',
    titleEn: 'Protective Coatings, Cathodic Protection & Failure Forensics',
    category: 'coating',
    badgeColor: 'yellow',
    overviewAr: 'تحضير الأسطح وفحص DFT/Holiday، تآزر الحماية الكاثودية CP، مواصفات النظم القاسية NORSOK/TSA/PFP، والتحقيق الجنائي FTIR/SEM.',
    overviewEn: 'Surface preparation, SSPC-PA 2 / NACE SP0188, CP compatibility, NORSOK M-501 TSA/PFP spec design, and forensic failure diagnostics.',
    keyTechniques: ['SSPC-PA 2', 'Holiday / Pull-Off', 'CP / FBE', 'TSA / PFP'],
    globalAccreditations: ['AMPP CIP Level 1-3', 'BGas-CSWIP', 'AMPP CP2'],
    targetIndustries: ['Marine', 'Offshore', 'Pipelines', 'Infrastructure'],
    levels: coatingLevels,
  },
  {
    id: 'qa_qc',
    titleAr: 'ضمان الجودة وضبط الجودة (QA/QC)',
    titleEn: 'Quality Assurance, Control & Auditing',
    category: 'quality',
    badgeColor: 'violet',
    overviewAr: 'خطط ITP ونظام شهادات EN 10204، تدقيق الموردين ISO 19011/17020، الضبط الإحصائي SPC/الارتياب، وحوكمة COPQ والتنازلات الهندسية.',
    overviewEn: 'ITP/MTR traceability, ISO 19011/17020 vendor auditing, Cp/Cpk SPC & GUM uncertainty, ISO 3834/17025 lab systems, and concession arbitration.',
    keyTechniques: ['ITP / EN 10204', 'ISO 19011 / 17020', 'SPC / Uncertainty', 'COPQ / CAPA'],
    globalAccreditations: ['ISO 9001 Lead Auditor', 'ISO/IEC 17025', 'ASQ CQE'],
    targetIndustries: ['EPC Megaprojects', 'Fabrication Yards', 'Testing Labs'],
    levels: qaqcLevels,
  },
  {
    id: 'asset_integrity_rope',
    titleAr: 'سلامة الأصول والوصول بالحبال (Asset Integrity & IRATA)',
    titleEn: 'Asset Integrity, Fracture Mechanics & Rope Access',
    category: 'integrity',
    badgeColor: 'teal',
    overviewAr: 'التفتيش المبني على المخاطر، حسابات خطوط الأنابيب B31G/ILI، ميكانيكا الكسر FAD و Life Extension، وقيادة عمليات الوصول بالحبال IRATA L1–L3.',
    overviewEn: 'Risk-based asset management, Modified B31G & ILI verification, API 579 Part 9 FAD fracture mechanics, life extension, and IRATA L1–L3 rope NDT governance.',
    keyTechniques: ['RBI / FAD', 'B31G / ILI', 'Life Extension', 'IRATA L1-L3'],
    globalAccreditations: ['API 580', 'IRATA Level 1-3', 'BS 7910 ECA'],
    targetIndustries: ['Offshore', 'Transmission Pipelines', 'Refining', 'Renewables'],
    levels: assetIntegrityLevels,
  },
];

// Apply the second teaching layer after the original course-specific patches are assembled.
export const ENGINEERING_DISCIPLINES: EngineeringDiscipline[] = BASE_ENGINEERING_DISCIPLINES.map((discipline) => ({
  ...discipline,
  levels: discipline.levels.map((level) => ({
    ...level,
    modules: applySpecialtyTeachingExpansion(level.modules),
  })),
}));

export interface WorkshopLab {
  id: string;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export const WORKSHOP_LABS: WorkshopLab[] = [
  { id: 'ut_lab', titleAr: 'مختبر UT', titleEn: 'UT Lab', descriptionAr: 'محاكاة A-scan', descriptionEn: 'A-scan simulation' },
  { id: 'pt_mt_darkroom', titleAr: 'غرفة PT/MT المظلمة', titleEn: 'PT/MT Darkroom', descriptionAr: 'محاكاة فحص السطح', descriptionEn: 'Surface inspection simulation' },
  { id: 'rt_illuminator', titleAr: 'مصدر RT', titleEn: 'RT Source', descriptionAr: 'محاكاة التصوير الإشعاعي', descriptionEn: 'Radiography simulation' },
  { id: 'weld_inspector_gauge', titleAr: 'مقاييس اللحام', titleEn: 'Weld Gauges', descriptionAr: 'أدوات قياس الوصلة', descriptionEn: 'Joint measurement tools' },
  { id: 'api_vessel_life', titleAr: 'عمر الوعاء', titleEn: 'Vessel Life', descriptionAr: 'حسابات API', descriptionEn: 'API calculations' },
];